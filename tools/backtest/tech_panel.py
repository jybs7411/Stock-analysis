# 2차 검증 표본표: 일봉(종목+그 시장 지수)만으로 기술적 지표와 그 뒤 결과를 만든다. 지표는 그날 종가까지만, 결과는 다음 날 시가부터.
# 사용: python tech_panel.py <데이터> us_design|us_dev|KR|JP|EU|US_OLD [--check]   --check 는 결과를 계산하지 않고 자료 상태만 센다
import os; os.environ['OMP_NUM_THREADS'] = '1'
import sys, json, numpy as np, pandas as pd; from joblib import Parallel, delayed
UPS, DNS = [.05, .10, .15, .20, .30], [.05, .07, .10, .15, .20]; HS = (21, 63, 252)
VOLF = ['v5', 'v21', 'v63', 'v252', 'pk21', 'atr14', 'm21', 'm63', 'm252', 'r21', 'hi52', 'mdd']
DIRF = ['r5', 'r21', 'r63', 'r126', 'r252', 'mom', 'd20', 'd50', 'd150', 'd200', 's50', 's200', 'macd', 'macdh', 'adx', 'di', 'rsi2', 'rsi14', 'bbp', 'bbw', 'stoch', 'mfi', 'obv', 'vr5', 'upv', 'hi52', 'lo52', 'don55', 'sinceHi', 'lv63', 'rvol', 'volR', 'body3', 'shadow3', 'gap', 'mr21', 'mr63', 'mr252', 'md200', 'mrsi', 'rs63', 'rs252']
FEAT = list(dict.fromkeys(VOLF + DIRF)); OUT = [f'{a}{h}' for h in (21, 63) for a in ('lo', 'hi', 'rv')] + [f'y{h}' for h in HS] + [f'tu{i}' for i in range(5)] + [f'td{i}' for i in range(5)]
np.seterr(all='ignore'); COLS = ['tk', 'day', *FEAT, *OUT]
def roll(x, p, f='mean'): return getattr(pd.Series(x).rolling(p), f)().to_numpy()
def wild(x, p): return pd.Series(x).ewm(alpha=1 / p, adjust=False).mean().to_numpy()
def ema(x, p): return pd.Series(x).ewm(span=p, adjust=False).mean().to_numpy()
def lag(x, p): o = np.full(len(x), np.nan); o[p:] = x[:-p]; return o
def rsi(c, p): d = np.diff(c, prepend=c[0]); u, w = wild(np.maximum(d, 0), p), wild(np.maximum(-d, 0), p); return np.where(u + w > 0, 100 * u / np.maximum(u + w, 1e-12), 50)
def vol(r, p): return np.sqrt(roll(r * r, p) * 252)
def index_feats(c):
    r = np.log(c / lag(c, 1)); r[0] = 0; return dict(m21=np.log(vol(r, 21)), m63=np.log(vol(r, 63)), m252=np.log(vol(r, 252)), mdd=np.log(c / roll(c, 252, 'max')), mr21=np.log(c / lag(c, 21)), mr63=np.log(c / lag(c, 63)), mr252=np.log(c / lag(c, 252)), md200=np.log(c / roll(c, 200)), mrsi=rsi(c, 14), mv63=vol(r, 63))
def stock_feats(o, h, l, c, v):
    p1 = lag(c, 1); p1[0] = c[0]; r = np.log(c / p1); tr = np.maximum(h - l, np.maximum(abs(h - p1), abs(l - p1))); atr = roll(tr, 14); F = {}
    for p in (5, 21, 63, 252): F[f'v{p}'] = np.log(np.maximum(vol(r, p), .01))
    F['pk21'] = np.log(np.maximum(np.sqrt(roll(np.log(h / l) ** 2, 21) / (4 * np.log(2)) * 252), .01)); F['atr14'] = np.log(np.maximum(atr / c, 1e-4))
    for p in (5, 21, 63, 126, 252): F[f'r{p}'] = np.log(c / lag(c, p))
    F['mom'] = F['r252'] - F['r21']; hh, ll = roll(h, 252, 'max'), roll(l, 252, 'min'); F['hi52'] = np.log(c / hh); F['lo52'] = np.log(c / ll); s = {p: roll(c, p) for p in (20, 50, 150, 200)}
    for p in s: F[f'd{p}'] = np.log(c / s[p])
    F['s50'] = np.log(s[50] / lag(s[50], 21)); F['s200'] = np.log(s[200] / lag(s[200], 21)); m = ema(c, 12) - ema(c, 26); F['macd'] = m / atr; F['macdh'] = (m - ema(m, 9)) / atr
    up, dn = h - lag(h, 1), lag(l, 1) - l; pd_, md = np.where((up > dn) & (up > 0), up, 0.), np.where((dn > up) & (dn > 0), dn, 0.); w = np.maximum(wild(tr, 14), 1e-12); a, b = 100 * wild(pd_, 14) / w, 100 * wild(md, 14) / w; F['di'] = a - b; F['adx'] = wild(100 * abs(a - b) / np.maximum(a + b, 1e-9), 14)
    F['rsi2'], F['rsi14'] = rsi(c, 2), rsi(c, 14); sd = roll(c, 20, 'std'); F['bbp'] = (c - s[20]) / np.maximum(2 * sd, 1e-9); F['bbw'] = np.log(np.maximum(4 * sd / s[20], 1e-4)); lo14, hi14 = roll(l, 14, 'min'), roll(h, 14, 'max'); F['stoch'] = roll((c - lo14) / np.maximum(hi14 - lo14, 1e-9), 3)
    tp = (h + l + c) / 3; dt = np.diff(tp, prepend=tp[0]); mf = tp * v; F['mfi'] = roll(np.where(dt > 0, mf, 0.), 14) / np.maximum(roll(mf, 14), 1e-9); av = np.maximum(roll(v, 63), 1e-9); F['obv'] = roll(np.sign(r) * v, 63) / av; F['vr5'] = np.log(np.maximum(roll(v, 5), 1) / np.maximum(av, 1)); F['upv'] = roll(np.where(r > 0, v, 0.), 21) / np.maximum(roll(v, 21), 1e-9)
    d55h, d55l = roll(h, 55, 'max'), roll(l, 55, 'min'); F['don55'] = (c - d55l) / np.maximum(d55h - d55l, 1e-9); F['sinceHi'] = pd.Series(h).rolling(252).apply(lambda q: len(q) - 1 - q.argmax(), raw=True).to_numpy() / 252
    F['lv63'] = F['v63']; F['volR'] = np.log(np.maximum(vol(r, 20), .01)) - np.log(np.maximum(vol(r, 120), .01)); rg = np.maximum(h - l, 1e-9); F['body3'] = roll((c - o) / rg, 3); F['shadow3'] = roll((np.minimum(o, c) - l) / rg, 3); F['gap'] = np.log(o / p1) / np.maximum(atr / c, 1e-4); return F
def rows(D, src, m, t, ti, pick, cut, check):
    try: x = json.load(open(src))
    except Exception: return None
    if not x: return None
    d = np.array(x['d']); o, h, l, c, v = (np.array(x[q], float) for q in 'ohlcv'); keep = np.ones(len(c), bool)
    if cut: keep &= ~((v == 0) & (h == l))
    keep &= (o > 0) & (l > 0); d, o, h, l, c, v = (q[keep] for q in (d, o, h, l, c, v)); fixed = 0
    if cut and len(c) > 1:  # 한 칸만 틀린 시가·고가·저가(펜스/파운드, 분할 누락)를 고친다. 종가는 건드리지 않는다
        p1 = np.r_[c[0], c[:-1]]; f = lambda a, b: np.maximum(a / b, b / a); w = (f(o, c) > 1.6) & (f(o, p1) > 1.6); o = np.where(w, c, o); wh = h > 1.6 * np.maximum(np.maximum(o, c), p1); wl = l < np.minimum(np.minimum(o, c), p1) / 1.6; h = np.where(wh, np.maximum(o, c), h); l = np.where(wl, np.minimum(o, c), l); fixed = int((w | wh | wl).sum())
    h = np.maximum(h, np.maximum(o, c)); l = np.minimum(l, np.minimum(o, c)); n = len(c)
    if n < 400: return None
    I = IDX[m]; pos = np.searchsorted(I['d'], d, side='right') - 1; r = c / np.r_[c[0], c[:-1]]; bad = np.where(cut, (r > 1.6) | (r < .4), False).astype(float); badPast = roll(bad, 260, 'sum') > 0; flat = roll((h == l).astype(float), 63) > .2
    i = pick(t, d, ti); i = i[(i >= 260) & (pos[i] >= 252)]
    if check: ii = i; return dict(t=t, first=d[0], n=len(ii), bad=int(badPast[ii].sum()), flat=int(flat[ii].sum()), fixed=fixed, noopen=float((o[ii] == c[ii]).mean()) if len(ii) else 0, yr=[(int(d[j][:4]), bool(flat[j]), bool(o[j] == c[j])) for j in ii])
    F = stock_feats(o, h, l, c, v); G = {q: w[np.maximum(pos, 0)] for q, w in I['f'].items()}; F |= {q: G[q] for q in ('m21', 'm63', 'm252', 'mdd', 'mr21', 'mr63', 'mr252', 'md200', 'mrsi')}; F['rvol'] = F['v63'] - np.log(G['mv63']); F['rs63'] = F['r63'] - G['mr63']; F['rs252'] = F['r252'] - G['mr252']
    i = i[~badPast[i] & ~flat[i]]; i = i[i + 22 < n]; R = np.full((len(i), len(COLS)), np.nan, 'f4'); R[:, 0] = ti; R[:, 1] = [int(q.replace('-', '')) - 19000000 for q in d[i]]
    for q, f in enumerate(FEAT): R[:, 2 + q] = F[f][i]
    end = LIM.get(m + MODE, '9999'); O = {q: k + 2 + len(FEAT) for k, q in enumerate(OUT)}; cb = np.concatenate([[0], np.cumsum(bad)]); lr = np.diff(np.log(c), prepend=np.log(c[0])) ** 2; cr = np.concatenate([[0], np.cumsum(lr)])
    for q, j in enumerate(i):
        e = o[j + 1]
        for H in HS:
            if j + H >= n or d[j + H] > end: continue
            if cb[j + H + 1] - cb[j + 1] > 0:
                LOST[H] = LOST.get(H, 0) + 1
                if not os.environ.get('KEEP_JUMP'): continue
            R[q, O[f'y{H}']] = c[j + H] / e - 1
            if H == 252: continue
            z0 = int(MODE == '_old' and o[j + 1] == c[j + 1]); hs, ls = h[j + 1 + z0:j + H + 1], l[j + 1 + z0:j + H + 1];  # 옛 미국 봉에 시가가 없으면 그날 종가에 산 것이라 그날 고저는 보지 않는다
            R[q, O[f'lo{H}']] = ls.min() / e - 1; R[q, O[f'hi{H}']] = hs.max() / e - 1; R[q, O[f'rv{H}']] = np.log(max(np.sqrt((cr[j + H + 1] - cr[j + 1]) / H * 252), .02))
            if H == 63:
                for z, u in enumerate(UPS): w = np.flatnonzero(hs >= e * (1 + u)); R[q, O[f'tu{z}']] = w[0] if len(w) else 999
                for z, u in enumerate(DNS): w = np.flatnonzero(ls <= e * (1 - u)); R[q, O[f'td{z}']] = w[0] if len(w) else 999
    if cut and LOST: print('결과창 급변 제외', t, dict(LOST)); LOST.clear()
    return R
LOST = {}
np.seterr(all='ignore'); IDX, LIM, MODE = {}, {'US_design': '2018-12-31', 'US_dev': '2026-12-22', 'US_old': '1999-12-31'}, ''
def load_idx(key, f): x = json.load(open(f)); IDX[key] = dict(d=np.array(x['d']), f=index_feats(np.array(x['c'], float)))
def job(D, a, set_, picks):
    global MODE; m, t, ti, src = a; MODE = {'us_design': '_design', 'us_dev': '_dev', 'US_OLD': '_old'}.get(set_, '')
    if m not in IDX: load_idx(m, f'{D}/px/SPY.json' if set_.startswith('us_') else f'{D}/world/US__GSPC.json' if set_ == 'US_OLD' else f'{D}/world/{m.replace("^", "_")}.json')
    if set_.startswith('us_'): pick = lambda t, d, ti: np.flatnonzero(np.isin(d, picks))
    else:
        A, B = ('1980-01-01', '1999-12-31') if set_ == 'US_OLD' else ('2001-01-01', '2026-12-22'); days = (np.array(json.load(open(f'{D}/world/^FCHI.json'.replace('^', '_')))['d']) if set_ == 'EU' else IDX[m]['d'])[::5]; pick = lambda t, d, ti: np.flatnonzero(np.isin(d, days) & (d >= A) & (d <= B))
    return rows(D, src, m, t, ti, pick, not set_.startswith('us_'), '--check' in sys.argv)
def main():
    D, S = sys.argv[1], sys.argv[2]
    if S.startswith('us_'):
        n = 'design' if S == 'us_design' else 'holdout'; J = json.load(open(f'{D}/{n}.json')); X = np.fromfile(f'{D}/{n}.bin', 'f4').reshape(-1, len(J['cols'])); cal = np.array(json.load(open(f'{D}/px/SPY.json'))['d']); A = []
        for ti in np.unique(X[:, 0].astype(int)): t = J['tickers'][ti]; A.append((('US', t, int(ti), f'{D}/px/{t}.json'), cal[X[X[:, 0] == ti, 1].astype(int)]))
    elif S == 'US_OLD': sys.path.insert(0, os.path.dirname(__file__)); L = sorted(f for f in os.listdir(f'{D}/world') if f.startswith('US_') and not f.startswith('US__')); rec = set(open(f'{D}/recycled.txt').read().split()) if os.path.exists(f'{D}/recycled.txt') else set(); etf = {'SPY', 'HYG', 'LQD', 'IEF', 'RSP'}; A = [(('US', f[3:-5], i, f'{D}/world/{f}'), None) for i, f in enumerate(L) if f[3:-5] not in etf | rec]
    else: L = json.load(open(f'{D}/world.json')); A = [((v[1], t, i, f'{D}/world/{t.replace("^", "_")}.json'), None) for i, (t, v) in enumerate(sorted(L.items())) if v[0] == S and t != 'IAG.MC']
    R = [r for r in Parallel(n_jobs=10)(delayed(job)(D, a, S, p) for a, p in A) if r is not None]
    if '--check' in sys.argv:
        n = sum(r['n'] for r in R); print(S, '종목', len(R), '/', len(A), '표본', n, '급변 제외 %.2f%%' % (100 * sum(r['bad'] for r in R) / n), '고가=저가 많음 %.2f%%' % (100 * sum(r['flat'] for r in R) / n), '고친 봉', sum(r['fixed'] for r in R)); Y = pd.DataFrame([y for r in R for y in r['yr']], columns=['y', 'flat', 'noopen']).groupby('y').agg(n=('flat', 'size'), flat=('flat', 'mean'), noopen=('noopen', 'mean')); print(Y.round(2).T.to_string()); return
    R = np.vstack(R); np.save(f"{D}/tech_{S}{'_jump' if os.environ.get('KEEP_JUMP') else ''}.npy", R); print(S, R.shape)
if __name__ == '__main__': main()
