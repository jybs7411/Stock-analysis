# SEC 공시로 '그날 알 수 있었던' 재무 지표를 만든다: 공시일(filed) 다음 날부터만 쓴다. 출력: <이름>_fund.npy (행 = dump 표와 같은 순서)
import sys, json, os, bisect, numpy as np
from datetime import date
from joblib import Parallel, delayed
D, name = sys.argv[1], sys.argv[2]; J = json.load(open(f'{D}/{name}.json')); C = J['cols']; X = np.fromfile(f'{D}/{name}.bin', dtype='f4').reshape(-1, len(C)); cal = json.load(open(f'{D}/px/SPY.json'))['d']; SP = json.load(open(f'{D}/splits.json'))
NAMES = ['ey', 'fcfy', 'sy', 'by', 'roe', 'roa', 'npm', 'opm', 'gpa', 'de', 'revg', 'epsg', 'accr', 'dil', 'fscore']
days = lambda a, b: (date.fromisoformat(b) - date.fromisoformat(a)).days
def first(L):  # 같은 기간은 처음 공시된 값만 (나중 정정값을 과거에 쓰지 않게)
    o = {}
    for s, e, v, f in L or []:
        q = (s, e)
        if q not in o or f < o[q][1]: o[q] = (v, f)
    return o
def ttm(o):  # {기간끝: (최근 4분기 합, 공시일)}
    r = {}; an = {}; ytd = {}
    for (s, e), (v, f) in o.items():
        if not s: continue
        n = days(s, e)
        if 350 <= n <= 380: an[e] = (v, f, s); r[e] = (v, f)
        elif 80 <= n <= 285: ytd.setdefault(e, []).append((s, n, v, f))
    for e, L in ytd.items():
        s, n, v, f = max(L, key=lambda q: q[1])
        A = [(ae, a) for ae, a in an.items() if 0 <= days(ae, s) <= 5]
        if not A: continue
        ae, a = A[0]
        for pe, PL in ytd.items():
            if 355 <= days(pe, e) <= 376:
                m = [q for q in PL if abs(q[1] - n) <= 6 and abs(days(q[0], a[2])) <= 6]
                if m: r.setdefault(e, (a[0] + v - m[0][2], max(f, a[1], m[0][3])))
    return r
def one(ti, t, ks, px):
    out = np.full((len(ks), len(NAMES)), np.nan, 'f4'); F = json.load(open(f'{D}/facts/{t}.json')) if os.path.exists(f'{D}/facts/{t}.json') else None
    if not F: return ti, out
    def flow(*tags):
        r = {}
        for g in tags:
            for e, v in ttm(first(F.get(g))).items(): r.setdefault(e, v)
        return r
    def stock(*tags):
        r = {}
        for g in tags:
            for (s, e), v in first(F.get(g)).items():
                if not s: r.setdefault(e, v)
        return r
    ni = flow('NetIncomeLoss', 'ProfitLoss'); rev = flow('RevenueFromContractWithCustomerExcludingAssessedTax', 'Revenues', 'SalesRevenueNet', 'RevenuesNetOfInterestExpense', 'RevenueFromContractWithCustomerIncludingAssessedTax'); cfo = flow('NetCashProvidedByUsedInOperatingActivities', 'NetCashProvidedByUsedInOperatingActivitiesContinuingOperations'); cx = flow('PaymentsToAcquirePropertyPlantAndEquipment', 'PaymentsToAcquireProductiveAssets'); op = flow('OperatingIncomeLoss'); gp = flow('GrossProfit')
    eq = stock('StockholdersEquity', 'StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest'); at = stock('Assets'); dn = stock('LongTermDebtNoncurrent', 'LongTermDebt'); dc = stock('LongTermDebtCurrent', 'DebtCurrent', 'ShortTermBorrowings')
    sh = {}
    for (s, e), v in first(F.get('WeightedAverageNumberOfDilutedSharesOutstanding')).items():
        if s and days(s, e) < 100 or e not in sh: sh[e] = v
    ends = sorted(set(ni) & set(eq)); 
    if not ends: return ti, out
    avail = [(max(x[e][1] for x in (ni, rev, cfo, eq, at) if e in x), e) for e in ends]; sp = SP.get(t, [])
    np.seterr(all='ignore'); f8 = np.float64; get = lambda d, e: f8(d[e][0]) if e in d else f8('nan')
    def prev(d, e):
        c = [q for q in d if 350 <= days(q, e) <= 380]; return f8(d[c[0]][0]) if c else f8('nan')
    for j, k in enumerate(ks):
        now = cal[k]; ok = [e for f, e in avail if f < now]
        if not ok: continue
        e = ok[-1]
        if days(e, now) > 200: continue
        n, r, c, a, q = get(ni, e), get(rev, e), get(cfo, e), get(at, e), get(eq, e); s = get(sh, e); fd = [f for f, x in avail if x == e][0]
        for d_, m in sp:
            if d_ > fd: s = s * m
        mc = s * px[j]
        if not (3e8 < mc < 1e13): mc = np.nan
        cap = get(cx, e); fcf = c - (0 if np.isnan(cap) else cap); d = np.nansum([get(dn, e), get(dc, e)]); g = get(gp, e); p = lambda D_: prev(D_, e); s0 = p(sh)
        for d_, m in sp:
            if d_ > fd: s0 = s0 * m
            elif d_ > min(x for x in [fd] if True): pass
        if q <= 0: qq = np.nan
        else: qq = q
        roa = n / a; roa0 = p(ni) / p(at); fs = np.array([n > 0, c > 0, roa > roa0, c > n, r / a > p(rev) / p(at), n / r > p(ni) / p(rev), d / a <= (np.nansum([p(dn), p(dc)]) / p(at) if not np.isnan(p(at)) else np.nan)], float)
        pn = p(ni); out[j] = [n / mc, fcf / mc, r / mc, qq / mc, n / qq, roa, n / r if r > 0 else np.nan, get(op, e) / r if r > 0 else np.nan, g / a, d / qq, r / p(rev) - 1, (n - pn) / abs(pn) if pn else np.nan, (n - c) / a, s / s0 - 1, fs.sum()]
    return ti, out
tk = X[:, 0].astype(int); k = X[:, 1].astype(int); res = np.full((len(X), len(NAMES)), np.nan, 'f4'); jobs = []
for ti, t in enumerate(J['tickers']):
    w = np.flatnonzero(tk == ti)
    if len(w) and os.path.exists(f'{D}/facts/{t}.json') and k[w].max() > 2520:
        p = json.load(open(f'{D}/px/{t}.json')); m = dict(zip(p['d'], p['c'])); jobs.append((w, ti, t, k[w], [m.get(cal[i], np.nan) for i in k[w]]))
np.seterr(all='ignore')
for (w, *_), (ti, o) in zip(jobs, Parallel(n_jobs=12)(delayed(one)(*j[1:]) for j in jobs)): res[w] = o
np.save(f'{D}/{name}_fund.npy', res); json.dump(NAMES, open(f'{D}/fund_names.json', 'w'))
yr = np.array([int(d[:4]) for d in cal])[k]
print('채움 비율', {int(y): round(float(np.isfinite(res[yr == y, 4]).mean()), 2) for y in range(2009, yr.max() + 1)}); print({n: [round(float(q), 3) for q in np.nanpercentile(res[:, i], [5, 50, 95])] for i, n in enumerate(NAMES)})
