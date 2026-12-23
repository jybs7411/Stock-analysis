# 5차 견고성·화면용 숫자(판정 아님). 사용: python few_ship.py <표 폴더> <결과 폴더> <출력.json>
import sys, os, json, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lines_score import split, rest, ym, plans, lists; from lines_verdict import blocks, ci; from few_verdict import pool; from few_ship_lib import new
CD, OD, OUT = sys.argv[1:4]; SETS = ['us_design', 'MID', 'CA', 'AU', 'IN', 'HK']; NEW = SETS[1:]; RND = [f'RANDOM{i}' for i in range(1, 6)]; B = {}; res = {}
for S in SETS + RND:
    Z = np.load(f'{CD}/{S}.npz', allow_pickle=True); M = {k: Z[k] for k in Z.files if k != 'votes'}; n, T = M['C'].shape; yr = np.array([int(d[:4]) for d in M['cal'].astype(str)]); ok = M['ok'].astype(bool) & np.isfinite(M['v63']) & np.isfinite(M['atr']) & np.isfinite(M['s200']) & np.isfinite(M['hist1']) & (M['cal'].astype(str) >= str(M['start']))[None]; C, O, atr = (M[k].astype('f8') for k in ('C', 'O', 'atr')); mv = np.full((n, T), np.nan); mv[:, 5:] = (C[:, 5:] - C[:, :-5]) / atr[:, 5:]; ok &= np.isfinite(mv); q = 5 if np.median(ok.sum(0)[ok.sum(0) > 0]) >= 300 else 3; day = np.arange(T)[None]; vb = split(M['v63'], ok, q); mb = np.full((n, T), -1)
    for i in range(q): u = vb == i; mb = np.where(u, split(mv, u, q), mb)
    b1, b2 = np.where(ok, day * q + vb, -1), np.where(ok, day * q * q + vb * q + mb, -1); last = M['last'].astype('i8'); cb = np.cumsum(np.c_[np.zeros(n), M['bad']], 1); A, E0 = C * M['F'], O * M['F']; v = np.isfinite(M['rsi']); lowok = ok & (C < M['s200']); b3 = np.where(lowok, day * 3 + split(M['v63'], lowok, 3), -1); G = {}
    ma = {p: np.array([np.convolve(np.nan_to_num(c), np.ones(p) / p)[:T] for c in C]) for p in (150, 250)}
    for h in (5, 21, 63):
        for dl in ((0, 1, 5) if h == 21 else (0,)):
            R = np.full((n, T), np.nan); e = 1 + dl; R[:, :T - h - dl] = A[:, h + dl:] / E0[:, e:T - h + 1] - 1; R[~ok | (day + e > last[:, None])] = np.nan; R[:, :T - h - dl][(cb[:, h + dl + 1:] - cb[:, 1:T - h - dl + 1]) > 0] = np.nan; f = np.isfinite(R); Dn = (R < 0).astype(float)
            def df(X, own=False): p = rest(X, b2, f, T * q * q); p = np.where(np.isfinite(p), p, rest(X, b1, f, T * q)) if not own else rest(X, b3, f & lowok, T * 3); return p
            pd, pr = df(Dn), df(R); G[h, dl] = (R, Dn, pd, pr, df(Dn, True) if (h, dl) == (21, 0) else None)
    def rec(e, k, own=False):
        R, Dn, pd, pr, po = G[k]; pd = po if own else pd; z = e & ok & np.isfinite(R) & np.isfinite(pd); r, d = np.nonzero(z); y = yr[d]; a = (Dn[z] - pd[z]) * 100; g = (R[z] - pr[z]) * 100; g = np.where(np.isfinite(g), g, 0); return dict(n=int(z.sum()), stocks=int(len(np.unique(r))), days=int(len(np.unique(d))), down=float(Dn[z].mean() * 100), base=float(pd[z].mean() * 100), ret=float(R[z].mean() * 100), retbase=float(pr[z][np.isfinite(pr[z])].mean() * 100), diff=float(a.mean()), years=ym(a, y), ry=ym(g, y))
    lo = C < M['s200']; r = M['rsi']; e = new(lo & (r > 70), v, n, T); W = {'기본 21일': rec(e, (21, 0)), '5일': rec(e, (5, 0)), '63일': rec(e, (63, 0)), '하루 늦게': rec(e, (21, 1)), '닷새 늦게': rec(e, (21, 5)), '200일선 아래끼리': rec(e, (21, 0), True), 'RSI 65': rec(new(lo & (r > 65), v, n, T), (21, 0)), 'RSI 75': rec(new(lo & (r > 75), v, n, T), (21, 0)), '150일선': rec(new((C < ma[150]) & (r > 70), v, n, T), (21, 0)), '250일선': rec(new((C < ma[250]) & (r > 70), v, n, T), (21, 0)), 'RSI 70 만(200일선 위)': rec(new((C > M['s200']) & (r > 70), v, n, T), (21, 0)), '20봉에 한 번만': None}
    e1 = e.copy(); lastd = np.full(n, -99)
    for d in np.flatnonzero(e.any(0)): w = e[:, d]; keep = w & (d - lastd > 20); e1[:, d] = keep; lastd[keep] = d
    W['20봉에 한 번만'] = rec(e1, (21, 0)); res[S] = W
json.dump(res, open(OUT, 'w', encoding='utf8'), ensure_ascii=False)
for k in res['MID']:
    X = [res[s][k] for s in SETS]; P = [ci(blocks(pool([res[s][k] for s in NEW], *w)), .025) for w in ((2019, 2026), (2001, 2018))]; ry = [ci(blocks(pool([dict(years=res[s][k]['ry']) for s in NEW], *w)), .025) for w in ((2019, 2026), (2001, 2018))]; rn = [res[s][k]['diff'] for s in RND]
    print(f"{k:16s} " + ' '.join(f"{x['diff']:+.1f}" for x in X) + ' | 2019~ %+.1f±%.1f ~2018 %+.1f±%.1f' % (*P[0], *P[1]) + ' | 수익 %+.2f±%.2f / %+.2f±%.2f' % (*ry[0], *ry[1]) + ' | 무작위 ' + ' '.join('%+.1f' % x for x in rn))
for s in SETS: x = res[s]['기본 21일']; print(s, {k: (round(v, 1) if isinstance(v, float) else v) for k, v in x.items() if k not in ('years', 'ry')})
P = pool([res[s]['기본 21일'] for s in NEW], 2001, 2026); print('해마다', {y: (P[y][0], round(P[y][1], 1)) for y in sorted(P)})
R = [json.load(open(f'{OD}/r_{s}.json', encoding='utf8')) for s in SETS]
print('F 돌파: 적게−많이(R), 새 시장 덩어리'); [print('  ', k, ' '.join('%+.3f' % (r['F'][k]['few'] - r['F'][k]['many']) for r in R), *('%+.3f±%.3f' % ci(blocks(pool([r['F'][k] for r in R[1:]], *w))) for w in ((2019, 2026), (2001, 2018)))) for k in R[0]['F'] if '돌파' in k]
print('넷−열여덟(상위·하위 20% 차이, %p)', ' '.join('%s %+.2f/%+.2f' % (r['set'], r['curve4'][0], r['curve']['18'][0]) for r in R), '| 추세12·과열6', ' '.join('%+.2f/%+.2f' % (r['trend12'][0], r['hot6'][0]) for r in R))
