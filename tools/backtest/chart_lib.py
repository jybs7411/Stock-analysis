# 3차 검증 공용: 교과서 차트 신호를 앱(TA)과 같은 식으로 계산하고, 시장 하나를 '종목 x 거래일' 표로 읽는다. 규약: project-docs/ADVISOR_PROTOCOL_3.md
import os, json, numpy as np, pandas as pd; from numba import njit; from joblib import Parallel, delayed
np.seterr(all='ignore')
def roll(x, p, f='mean'): return getattr(pd.Series(x).rolling(p), f)().to_numpy()
def lag(x, p): o = np.full(len(x), np.nan); o[p:] = x[:-p]; return o
@njit(cache=True)
def rma(v, p):
    o = np.full(len(v), np.nan); s = 0.; k = 0; q = np.nan
    for i in range(len(v)):
        if np.isnan(v[i]): continue
        if np.isnan(q):
            s += v[i]; k += 1
            if k == p: q = s / p; o[i] = q
        else: q = (q * (p - 1) + v[i]) / p; o[i] = q
    return o
@njit(cache=True)
def ema(v, p):
    o = np.full(len(v), np.nan); s = 0.; k = 0; q = np.nan; a = 2 / (p + 1)
    for i in range(len(v)):
        if np.isnan(v[i]): continue
        if np.isnan(q):
            s += v[i]; k += 1
            if k == p: q = s / p; o[i] = q
        else: q = v[i] * a + q * (1 - a); o[i] = q
    return o
@njit(cache=True)
def supertrend(h, l, c, atr, m):
    n = len(c); D = np.zeros(n); fu = fl = np.nan; d = 1
    for i in range(n):
        if np.isnan(atr[i]): continue
        mid = (h[i] + l[i]) / 2; bu = mid + m * atr[i]; bl = mid - m * atr[i]; pc = c[i - 1] if i else c[i]
        if np.isnan(fu) or bu < fu or pc > fu: fu = bu
        if np.isnan(fl) or bl > fl or pc < fl: fl = bl
        if d == 1 and c[i] < fl: d = -1
        elif d == -1 and c[i] > fu: d = 1
        D[i] = d
    return D
@njit(cache=True)
def psar(h, l, c, st=.02, mx=.2):
    n = len(c); D = np.zeros(n); up = c[1] >= c[0]; ep = max(h[0], h[1]) if up else min(l[0], l[1]); s = min(l[0], l[1]) if up else max(h[0], h[1]); af = st; D[1] = 1 if up else -1
    for i in range(2, n):
        s = s + af * (ep - s)
        if up:
            s = min(s, l[i - 1], l[i - 2])
            if l[i] < s: up = False; s = ep; ep = l[i]; af = st
            elif h[i] > ep: ep = h[i]; af = min(af + st, mx)
        else:
            s = max(s, h[i - 1], h[i - 2])
            if h[i] > s: up = True; s = ep; ep = h[i]; af = st
            elif l[i] < ep: ep = l[i]; af = min(af + st, mx)
        D[i] = 1 if up else -1
    return D
@njit(cache=True)
def shapes(h, l, c, rsi, W=5):
    # 다이버전스와 쌍바닥/쌍봉. 피벗은 오른쪽 5봉이 지나야 확정되므로 확정된 날에만 신호를 낸다
    n = len(c); bd = np.zeros(n, np.bool_); sd = np.zeros(n, np.bool_); wb = np.zeros(n, np.bool_); mt = np.zeros(n, np.bool_); pl = ph = -1; nb = nt = 0.; ub = ut = -1
    for i in range(2 * W, n):
        q = i - W; isl = True; ish = True
        for j in range(q - W, q + W + 1):
            if l[j] < l[q] or (l[j] == l[q] and j < q): isl = False
            if h[j] > h[q] or (h[j] == h[q] and j < q): ish = False
        if isl:
            if pl >= 0 and 5 <= q - pl <= 60:
                if l[q] < l[pl] and rsi[q] > rsi[pl] and rsi[pl] < 40: bd[i] = True
                if q - pl >= 10 and abs(l[q] / l[pl] - 1) < .03:
                    m = h[pl:q + 1].max()
                    if m > max(l[q], l[pl]) * 1.05: nb = m; ub = i + 40
            pl = q
        if ish:
            if ph >= 0 and 5 <= q - ph <= 60:
                if h[q] > h[ph] and rsi[q] < rsi[ph] and rsi[ph] > 60: sd[i] = True
                if q - ph >= 10 and abs(h[q] / h[ph] - 1) < .03:
                    m = l[ph:q + 1].min()
                    if m < min(h[q], h[ph]) * .95: nt = m; ut = i + 40
            ph = q
        if i <= ub and c[i] > nb: wb[i] = True; ub = -1
        if i <= ut and c[i] < nt: mt[i] = True; ut = -1
    return bd, sd, wb, mt
@njit(cache=True)
def fib(o, h, l, c, N=60):
    n = len(c); b = np.zeros(n, np.bool_); s = np.zeros(n, np.bool_); x = np.full(n, np.nan)
    for i in range(2 * N, n):
        a = i - N + 1; p = a + np.argmax(h[a:i + 1]); H = h[p]; L = l[p - N + 1:p + 1].min()
        if i - p >= 5 and H / L > 1.1:
            z = H - .618 * (H - L)
            if l[i] <= z and c[i] > z and c[i] > o[i]: b[i] = True
        p = a + np.argmin(l[a:i + 1]); L = l[p]; H = h[p - N + 1:p + 1].max()
        if i - p >= 5 and H / L > 1.1:
            z = L + .618 * (H - L)
            if h[i] >= z and c[i] < z and c[i] < o[i]: s[i] = True
        L = l[a:i + 1].min(); H = h[a:i + 1].max(); x[i] = L + 1.618 * (H - L)
    return b, s, x
@njit(cache=True)
def mad(x, m, p):
    o = np.full(len(x), np.nan)
    for i in range(p - 1, len(x)):
        s = 0.
        for j in range(i - p + 1, i + 1): s += abs(x[j] - m[i])
        o[i] = s / p
    return o
@njit(cache=True)
def carry(x):
    q = np.nan
    for i in range(len(x)):
        if np.isfinite(x[i]): q = x[i]
        else: x[i] = q
    return x
SIG = ['골든크로스 50/200', '20/50 교차', '20일선', '50일선', '200일선', '정배열', 'MACD 교차', 'MACD 0선', 'ADX·DI', '슈퍼트렌드', '파라볼릭 SAR', '일목 구름', '전환선/기준선', 'ROC 0선', 'RSI 30/70 진입', 'RSI 30/70 되돌림', 'RSI 50선', '스토캐스틱', 'CCI', '윌리엄스 %R', 'MFI', '볼린저 %B', 'CMF', 'OBV', '거래량 급증', '스퀴즈 돌파', '20일 돌파', '55일 돌파', '52주 신고가', 'RSI 다이버전스', '쌍바닥/쌍봉', '장악형', '망치형/유성형', '피보나치 61.8', '눌림목', '추세+RSI', '추세+RSI2', '과열 합의', '추세 합의', '지표표 순점수']
SEEN = {'50일선', '200일선', '55일 돌파', '52주 신고가', '추세+RSI2'}; CANDLE = {'장악형', '망치형/유성형'}
def indicators(o, h, l, c, v):
    n = len(c); p1 = lag(c, 1); I = {}; I['s'] = {p: roll(c, p) for p in (20, 50, 200)}; tr = np.maximum(h - l, np.maximum(abs(h - p1), abs(l - p1))); tr[0] = h[0] - l[0]; I['atr14'] = rma(tr, 14); d = c - p1; u, w = rma(np.maximum(d, 0), 14), rma(np.maximum(-d, 0), 14); I['rsi'] = np.where(w == 0, 100, 100 - 100 / (1 + u / w)); I['rsi'][np.isnan(u)] = np.nan
    u, w = rma(np.maximum(d, 0), 2), rma(np.maximum(-d, 0), 2); I['rsi2'] = np.where(w == 0, 100, 100 - 100 / (1 + u / w)); m = ema(c, 12) - ema(c, 26); I['macd'], I['hist'] = m, m - ema(m, 9)
    up, dn = h - lag(h, 1), lag(l, 1) - l; pdm = np.where((up > dn) & (up > 0), up, 0.); mdm = np.where((dn > up) & (dn > 0), dn, 0.); pdm[0] = mdm[0] = np.nan; t2 = tr.copy(); t2[0] = np.nan; a = rma(t2, 14); I['pdi'], I['mdi'] = 100 * rma(pdm, 14) / a, 100 * rma(mdm, 14) / a; q = I['pdi'] + I['mdi']; I['adx'] = rma(np.where(q == 0, 0, 100 * abs(I['pdi'] - I['mdi']) / q), 14)
    I['st'], I['ps'] = supertrend(h, l, c, rma(tr, 10), 3.), psar(h, l, c); mid = lambda p: (roll(h, p, 'max') + roll(l, p, 'min')) / 2; I['ten'], I['kij'] = mid(9), mid(26); I['sa'], I['sb'] = lag((I['ten'] + I['kij']) / 2, 26), lag(mid(52), 26)
    I['roc'] = c / lag(c, 12) - 1; hh, ll = roll(h, 14, 'max'), roll(l, 14, 'min'); raw = carry(np.where(hh > ll, 100 * (c - ll) / (hh - ll), np.nan)); I['k'] = roll(raw, 3); I['d'] = roll(I['k'], 3); I['wr'] = np.where(hh > ll, -100 * (hh - c) / (hh - ll), np.nan)
    tp = (h + l + c) / 3; ma = roll(tp, 20); md = mad(tp, ma, 20); I['cci'] = np.where(md == 0, 0, (tp - ma) / (.015 * md)); dt = np.diff(tp, prepend=tp[0]); P, N = roll(np.where(dt > 0, tp * v, 0.), 14, 'sum'), roll(np.where(dt < 0, tp * v, 0.), 14, 'sum'); P, N = np.maximum(P, 0), np.maximum(N, 0); tot = P + N; I['mfi'] = np.where(tot > 0, 100 * P / tot, np.nan)
    mv = np.where(h > l, ((c - l) - (h - c)) / np.where(h > l, h - l, 1), 0) * v; vs = roll(v, 20, 'sum'); I['cmf'] = np.where(vs > 0, roll(mv, 20, 'sum') / vs, 0); I['obv'] = np.cumsum(np.sign(np.nan_to_num(d)) * v); sd = roll((c - 0.), 20, 'std') * np.sqrt(19 / 20); b = I['s'][20]; I['bu'], I['bl'] = b + 2 * sd, b - 2 * sd; I['pb'] = np.where(sd > 0, (c - I['bl']) / (4 * sd), np.nan); I['bw'] = 4 * sd / b
    av = lag(roll(v, 20), 1); I['vr'] = np.where(av > 0, 100 * v / av, np.nan); return I
def signals(o, h, l, c, v, I=None):
    # 신호마다 (매수 조건, 매도 조건). '새로 켜진 날'은 events() 에서 만든다
    I = I or indicators(o, h, l, c, v); s20, s50, s200 = (I['s'][p] for p in (20, 50, 200)); r = I['rsi']; p1 = lag(c, 1); S = {}; two = lambda a, b: (a > b, a < b); top, bot = np.fmax(I['sa'], I['sb']), np.fmin(I['sa'], I['sb']); A, B = (c > s20) & (s20 > s50) & (s50 > s200), (c < s20) & (s20 < s50) & (s50 < s200)
    S['골든크로스 50/200'], S['20/50 교차'] = two(s50, s200), two(s20, s50); S['20일선'], S['50일선'], S['200일선'] = two(c, s20), two(c, s50), two(c, s200); S['정배열'] = A, B; S['MACD 교차'], S['MACD 0선'] = two(I['hist'], 0), two(I['macd'], 0)
    S['ADX·DI'] = (I['adx'] >= 20) & (I['pdi'] > I['mdi']), (I['adx'] >= 20) & (I['pdi'] < I['mdi']); S['슈퍼트렌드'], S['파라볼릭 SAR'] = two(I['st'], 0), two(I['ps'], 0); S['일목 구름'] = c > top, c < bot; S['전환선/기준선'], S['ROC 0선'] = two(I['ten'], I['kij']), two(I['roc'], 0)
    S['RSI 30/70 진입'] = r < 30, r > 70; S['RSI 30/70 되돌림'] = (r > 30) & (lag(r, 1) <= 30), (r < 70) & (lag(r, 1) >= 70); S['RSI 50선'] = two(r, 50); k, d = I['k'], I['d']; S['스토캐스틱'] = (k > d) & (lag(k, 1) <= lag(d, 1)) & (k < 20), (k < d) & (lag(k, 1) >= lag(d, 1)) & (k > 80)
    os_ = [r < 30, k < 20, I['cci'] < -100, I['wr'] < -80, I['mfi'] < 20, I['pb'] < .05]; ob = [r > 70, k > 80, I['cci'] > 100, I['wr'] > -20, I['mfi'] > 80, I['pb'] > .95]; S['CCI'], S['윌리엄스 %R'], S['MFI'], S['볼린저 %B'] = (os_[2], ob[2]), (os_[3], ob[3]), (os_[4], ob[4]), (os_[5], ob[5])
    S['CMF'] = I['cmf'] > .05, I['cmf'] < -.05; ou, pu = I['obv'] > lag(I['obv'], 20), c > lag(c, 20); S['OBV'] = ou & pu, ~ou & ~pu; S['거래량 급증'] = (I['vr'] >= 150) & (c >= p1), (I['vr'] >= 150) & (c < p1); q = roll(I['bw'], 126, 'min'); sq = pd.Series(I['bw']).rolling(126).quantile(.2).to_numpy(); was = roll((I['bw'] <= sq).astype(float), 5, 'max') > 0; S['스퀴즈 돌파'] = was & (c > I['bu']), was & (c < I['bl'])
    for nm, p in (('20일 돌파', 20), ('55일 돌파', 55), ('52주 신고가', 252)): S[nm] = c > lag(roll(h, p, 'max'), 1), c < lag(roll(l, p, 'min'), 1)
    bd, sd, wb, mt = shapes(h, l, c, np.nan_to_num(r, nan=50.)); S['RSI 다이버전스'], S['쌍바닥/쌍봉'] = (bd, sd), (wb, mt); o1 = lag(o, 1); S['장악형'] = (c > o) & (p1 < o1) & (c >= o1) & (o <= p1) & (c < s20), (c < o) & (p1 > o1) & (c <= o1) & (o >= p1) & (c > s20)
    rg, bo = np.maximum(h - l, 1e-12), abs(c - o); lo, hi = np.minimum(o, c) - l, h - np.maximum(o, c); S['망치형/유성형'] = (lo >= 2 * bo) & (lo > .6 * rg) & (hi < .15 * rg) & (c < s20), (hi >= 2 * bo) & (hi > .6 * rg) & (lo < .15 * rg) & (c > s20); fb, fs, fx = fib(o, h, l, c); S['피보나치 61.8'] = fb, fs
    S['눌림목'] = (s20 > s50) & (s50 > s200) & (l <= s20) & (c > s20), (s20 < s50) & (s50 < s200) & (h >= s20) & (c < s20); S['추세+RSI'] = (c > s200) & (r < 30), (c < s200) & (r > 70); S['추세+RSI2'] = (c > s200) & (I['rsi2'] < 10), (c < s200) & (I['rsi2'] > 90)
    S['과열 합의'] = sum(x.astype(int) for x in os_) >= 4, sum(x.astype(int) for x in ob) >= 4; T = [(A, B), S['MACD 교차'], S['슈퍼트렌드'], S['파라볼릭 SAR'], S['일목 구름']]; S['추세 합의'] = np.logical_and.reduce([x[0] for x in T]), np.logical_and.reduce([x[1] for x in T])
    sg = lambda nm: S[nm][0].astype(int) - S[nm][1].astype(int); z = lambda a, b: a.astype(int) - b.astype(int); fresh = lambda nm, w: roll(events(S[nm][0]).astype(float), w, 'max') - roll(events(S[nm][1]).astype(float), w, 'max')
    net = sg('정배열') + np.nan_to_num(fresh('골든크로스 50/200', 31)) + np.nan_to_num(fresh('20/50 교차', 11)) + sum(sg(q) for q in ('ADX·DI', '슈퍼트렌드', '파라볼릭 SAR', '일목 구름', 'MACD 교차', 'ROC 0선', 'CMF', 'OBV', '거래량 급증')) + sum(z(a, b) for a, b in zip(os_, ob)); S['지표표 순점수'] = net >= 8, net <= -8
    return S, dict(lo20=roll(l, 20, 'min'), hi60=roll(h, 60, 'max'), fx=fx, atr=I['atr14'])
def events(x): x = np.asarray(x, bool); return x & ~np.r_[True, x[:-1]]
def clean(x, cut):
    d = np.array(x['d']); o, h, l, c, v = (np.array(x[q], float) for q in 'ohlcv'); f = np.array(x['a'], float) / c if 'a' in x else np.ones(len(c)); k = (o > 0) & (l > 0) & (c > 0)
    if cut: k &= ~((v == 0) & (h == l))
    d, o, h, l, c, v, f = (q[k] for q in (d, o, h, l, c, v, f))
    if cut and len(c) > 1: p1 = np.r_[c[0], c[:-1]]; g = lambda a, b: np.maximum(a / b, b / a); o = np.where((g(o, c) > 1.6) & (g(o, p1) > 1.6), c, o); wh = h > 1.6 * np.maximum(np.maximum(o, c), p1); wl = l < np.minimum(np.minimum(o, c), p1) / 1.6; h, l = np.where(wh, np.maximum(o, c), h), np.where(wl, np.minimum(o, c), l)
    return d, o, np.maximum(h, np.maximum(o, c)), np.minimum(l, np.minimum(o, c)), c, np.nan_to_num(v), f
def one(x, cal, cut):
    d, o, h, l, c, v, f = clean(x, cut); n = len(c)
    if n < 330: return None
    S, L = signals(o, h, l, c, v); ok = np.arange(n) >= 260; r = np.log(c / np.r_[c[0], c[:-1]]); v63 = np.sqrt(roll(r * r, 63) * 252); bad = np.zeros(n)
    if cut: q = np.exp(r); bad = ((q > 1.6) | (q < .4)).astype(float); ok &= ~(roll(bad, 260, 'sum') > 0) & ~(roll((h == l).astype(float), 63) > .2)
    p = np.searchsorted(cal, d); inn = (p < len(cal)) & (cal[np.minimum(p, len(cal) - 1)] == d); p = p[inn]; T = len(cal); R = {}
    def put(a, fill=np.nan, t='f4'): z = np.full(T, fill, t); z[p] = a[inn]; return z
    bb = np.zeros(n, 'u8'); sb = np.zeros(n, 'u8')
    for i, nm in enumerate(SIG): bb |= events(S[nm][0]).astype('u8') << np.uint64(i); sb |= events(S[nm][1]).astype('u8') << np.uint64(i)
    C = pd.Series(put(c)).ffill().to_numpy('f4'); R = dict(C=C, F=pd.Series(put(f)).ffill().to_numpy('f4'), v63=put(v63), ok=put(ok, 0, 'u1'), bad=put(bad, 0, 'u1'), bb=put(bb, 0, 'u8'), sb=put(sb, 0, 'u8'), last=np.int32(p[-1]) if len(p) else np.int32(-1), **{k: put(w) for k, w in L.items()})
    for k, w in (('O', o), ('H', h), ('L', l)): z = put(w); R[k] = np.where(np.isfinite(z), z, C).astype('f4')
    return R
def job(D, src, cal, cut):
    try: x = json.load(open(src)) if isinstance(src, str) else src
    except Exception: return None
    return one(x, cal, cut) if x else None
END = '2026-12-22'
def load(D, S):
    J = lambda f: json.load(open(f)); here = f'{D}/world/'
    if S in ('us_design', 'us_dev'):
        n = 'design' if S == 'us_design' else 'holdout'; tk = J(f'{D}/{n}.json'); X = np.fromfile(f'{D}/{n}.bin', 'f4').reshape(-1, len(tk['cols'])); full = np.array(J(f'{D}/px/SPY.json')['d']); end = '2018-12-31' if S == 'us_design' else END; cal = full[full <= end]; ids = np.unique(X[:, 0].astype(int)); src = [f'{D}/px/{tk["tickers"][i]}.json' for i in ids]; cut = False; bins = 10
    elif S == 'US_OLD': cal = np.array(J(here + 'US__GSPC.json')['d']); cal = cal[cal <= '1999-12-31']; rec = set(open(f'{D}/recycled.txt').read().split()); src = [here + f for f in sorted(os.listdir(here)) if f.startswith('US_') and not f.startswith('US__') and f[3:-5] not in rec | {'SPY', 'HYG', 'LQD', 'IEF', 'RSP'}]; cut = True; bins = 10
    else: L = sorted((t, v) for t, v in J(f'{D}/world.json').items() if v[0] == S and t != 'IAG.MC'); idx = '^FCHI' if S == 'EU' else L[0][1][1]; cal = np.array(J(here + idx.replace('^', '_') + '.json')['d']); cal = cal[cal <= END]; src = [f'{here}{t.replace("^", "_")}.json' for t, _ in L]; cut = True; bins = 5
    R = Parallel(n_jobs=12)(delayed(job)(D, s, cal, cut) for s in src); keep = [i for i, r in enumerate(R) if r is not None]
    if S in ('us_design', 'us_dev'):  # 편입된 날만: 5거래일마다 저장된 편입일에서 다음 저장일 전까지
        for i in keep: m = np.zeros(len(cal), 'u1'); k = X[X[:, 0] == ids[i], 1].astype(int); [m.__setitem__(slice(q, q + 5), 1) for q in k if q < len(cal)]; R[i]['ok'] &= m
    M = {k: np.stack([R[i][k] for i in keep]) for k in R[keep[0]]}; M.update(cal=cal, bins=bins, start={'us_design': '2000-01-01', 'us_dev': '2019-01-01', 'US_OLD': '1980-01-01'}.get(S, '2001-01-01')); return M
def random_market(seed=1, n=400, T=4800):
    # 무작위 걸음 시장: 공통 움직임 + 종목별 변동성(천천히 바뀜), 하루를 8조각으로 만들고 조각 사이의 고가·저가는 브라운 다리로 이어(건너뛴 손절가에 팔리는 헛이득을 막는다). 신호에 실력이 있을 수 없는 자료
    g = np.random.default_rng(seed); cal = np.array(pd.bdate_range('2000-01-03', periods=T).strftime('%Y-%m-%d')); com = g.standard_normal((T, 8)) * .009 / np.sqrt(8); X = []
    for i in range(n): sv = np.exp(np.cumsum(g.normal(0, .02, T)) * .6); sv = np.clip(sv / np.median(sv), .5, 2.2) * g.uniform(.008, .025); be = g.uniform(.6, 1.4); s2 = ((be * .009) ** 2 + sv ** 2)[:, None] / 8; e = com * be + g.standard_normal((T, 8)) * sv[:, None] / np.sqrt(8) + 4e-5 - s2 / 2; q = np.r_[0, np.cumsum(e.ravel())]; a, b = q[:-1].reshape(T, 8), q[1:].reshape(T, 8); w = lambda: np.sqrt((b - a) ** 2 - 2 * s2 * np.log(g.uniform(1e-12, 1, (T, 8)))); hi, lo = ((a + b + w()) / 2).max(1), ((a + b - w()) / 2).min(1); p = 50 * np.exp(b); X.append(dict(d=cal, o=50 * np.exp(a[:, 0]), h=50 * np.exp(hi), l=50 * np.exp(lo), c=p[:, -1], v=np.exp(g.normal(14, .5, T))))
    R = Parallel(n_jobs=12)(delayed(job)('', x, cal, False) for x in X); M = {k: np.stack([r[k] for r in R]) for k in R[0]}; M.update(cal=cal, bins=10, start='2000-01-01'); return M
