# 5차 채점(규약 project-docs/ADVISOR_PROTOCOL_5.md): 자동 작도 신호를 많이 쓰는 지표 3~4개로 걸렀을 때. 사용: python few_score.py <표.npz> <few-scan 결과.json> <시장 이름> <결과.json> [배운 식.json]  (us_design 이면 배운 식을 만들어 쓰고, 다른 시장이면 읽는다)
import sys, os, json, time, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lines_score import plans, split, lists, rest, ym
from few_panel import VOTES
SETS = {'K1 이평+RSI+MACD': 'ma rsi macd', 'K2 이평+MACD+거래량': 'ma macd vol', 'K3 이평+RSI+거래량': 'ma rsi vol', 'K4 이평+RSI+MACD+거래량': 'ma rsi macd vol', 'K5 볼린저+RSI+MACD': 'bb rsi macd'}
def checks(M, C, brk, sg):   # 지표마다 '맞음'. 하락은 뒤집는다
    s20, s50, s200, r, h, h1, v = (M[k] for k in ('s20', 's50', 's200', 'rsi', 'hist', 'hist1', 'vr')); g = lambda a, b: a > b if sg > 0 else a < b; r = r if sg > 0 else 100 - r
    if brk: return dict(ma=g(C, s50) & g(s50, s200), rsi=(r >= 50) & (r < 70), macd=g(h, 0), vol=v >= 150, bb=g(C, s20))
    return dict(ma=g(s50, s200), rsi=r < 50, macd=g(h, h1), vol=v >= 100, bb=g(s20, C))
def feats(M, C, atr, r, d, t, ln): a = atr[r, d]; g = lambda k: M[k][r, d].astype(float); c = C[r, d]; X = np.c_[(c - g('s50')) / a, (g('s50') - g('s200')) / a, g('rsi') / 10, (g('rsi') / 10 - 5) ** 2, g('hist') / a, np.log(np.clip(g('vr'), 10, 1000) / 100), g('pb'), np.where(np.isfinite(t), t, 2), np.log(np.maximum(ln, 5))]; return np.where(np.isfinite(X), X, 0)
def ridge(X, y, lam=50.): lo, hi = np.percentile(X, [1, 99], axis=0); Z = np.clip(X, lo, hi); m, s = Z.mean(0), Z.std(0) + 1e-9; Z = (Z - m) / s; w = np.linalg.solve(Z.T @ Z + lam * np.eye(Z.shape[1]), Z.T @ (y - y.mean())); return [q.tolist() for q in (lo, hi, m, s, w)]
def pred(m, X): lo, hi, a, s, w = map(np.array, m); return (np.clip(X, lo, hi) - a) / s @ w
def pk(D, Y, **k): D = np.asarray(D, float); return dict(n=int(len(D)), diff=float(D.mean()) if len(D) else None, years=ym(D, Y), **k)
def main():
    F, EV, NAME, OUT = sys.argv[1:5]; LP = sys.argv[5] if len(sys.argv) > 5 else None; t0 = time.time(); Z = np.load(F, allow_pickle=True); M = {k: Z[k] for k in Z.files}; n, T = M['C'].shape; cal = M['cal'].astype(str); yr = np.array([int(d[:4]) for d in cal]); J = json.load(open(EV)); rg = np.random.default_rng(5)
    ok = M['ok'].astype(bool) & np.isfinite(M['v63']) & np.isfinite(M['atr']) & np.isfinite(M['s200']) & np.isfinite(M['hist1']) & (cal >= str(M['start']))[None]; O, H, Lo, C, atr = (M[k].astype('f8') for k in ('O', 'H', 'L', 'C', 'atr')); mv = np.full((n, T), np.nan); mv[:, 5:] = (C[:, 5:] - C[:, :-5]) / atr[:, 5:]; ok &= np.isfinite(mv)
    q = 5 if np.median(ok.sum(0)[ok.sum(0) > 0]) >= 300 else 3; day = np.arange(T)[None]; vb = split(M['v63'], ok, q); v3 = split(M['v63'], ok, 3); mb = np.full((n, T), -1)
    for i in range(q): u = vb == i; mb = np.where(u, split(mv, u, q), mb)
    b1 = np.where(ok, day * q + vb, -1); b2 = np.where(ok, day * q * q + vb * q + mb, -1); last = M['last'].astype('i8'); cb = np.cumsum(np.c_[np.zeros(n), M['bad']], 1); La, Lb = lists(b2, T * q * q), lists(b1, T * q)
    h = 21; A, E0 = C * M['F'], O * M['F']; R21 = np.full((n, T), np.nan); R21[:, :T - h] = A[:, h:] / E0[:, 1:T - h + 1] - 1; R21[~ok | (day + 1 > last[:, None])] = np.nan; R21[:, :T - h][(cb[:, h + 1:] - cb[:, 1:T - h + 1]) > 0] = np.nan; f21 = np.isfinite(R21); U = (R21 > 0).astype(float); p = rest(U, b2, f21, T * q * q); EU = U - np.where(np.isfinite(p), p, rest(U, b1, f21, T * q)); EV1 = U - rest(U, b1, f21, T * q)
    ev = [e for e in J['ev'] if ok[e[0], e[1]]]; r, d, g, br = (np.array([e[i] for e in ev]) for i in (0, 1, 3, 10)); num = np.array([[np.nan if x is None else x for x in e[4:10]] for e in ev], float); tt = np.array([np.nan if e[11] is None else e[11] for e in ev], float); ln = np.array([e[12] for e in ev], float); y = yr[d]; net = M['votes'].sum(1).astype(float); res = dict(set=NAME, P={}, N={}, L={}, W={}, F={}, all={})
    up = (g > 0) & np.isfinite(num[:, 0]); s, k, m = r[up].astype('i8'), d[up].astype('i8'), num[up]; yy, bu = y[up], br[up] == 1; arg = (m[:, 1], m[:, 3], m[:, 4], m[:, 1] + .5 * m[:, 5]); ra = plans(O, H, Lo, C, atr, last, cb, s, k, *arg, La[0], La[1], La[2], b2[s, k], Lb[0], Lb[1], Lb[2], b1[s, k]); D = ra[:, 0] - ra[:, 1]; fa = np.isfinite(D)
    def show(z, X): return dict(hit=float(X[z, 4].mean() * 100), hit0=float(X[z, 5].mean() * 100), win=float((X[z, 2] > 0).mean() * 100), R=float(X[z, 0].mean()), R0=float(X[z, 1].mean()), up=float(X[z, 2].mean() * 100), sl=float(np.median(X[z, 6])), tp=float(np.median(X[z, 7])))
    X = feats(M, C, atr, s, k, tt[up], ln[up]); learn = {} if NAME == 'us_design' or not LP else json.load(open(LP))
    for bk, mode in ((True, '돌파'), (False, '반등')):
        w = bu == bk; z0 = w & fa; res['all'][mode] = pk(D[z0], yy[z0], **show(z0, ra)); cu, cd = checks(M, C, bk, 1), checks(M, C, bk, -1); nt = net[s, k] + rg.random(len(s)) * .5; g200 = (C[s, k] / M['s200'][s, k] - 1)
        for nm, S in SETS.items():
            st = np.logical_and.reduce([cu[a] for a in S.split()]) & ok; on = st[s, k] & w; z = on & fa; lab = np.where(st, day * 3 + v3, -1); l1 = np.where(st, day, -1); P1, P2 = lists(lab, T * 3), lists(l1, T); i = np.flatnonzero(on); rb = plans(O, H, Lo, C, atr, last, cb, s[i], k[i], *(a[i] for a in arg), P1[0], P1[1], P1[2], lab[s[i], k[i]], P2[0], P2[1], P2[2], l1[s[i], k[i]]); fb = np.isfinite(rb[:, 0]); Db = rb[fb, 0] - rb[fb, 1]
            res['P'][f'{nm} {mode}'] = dict(keep=float(on.sum() / max(w.sum(), 1) * 100), a=pk(D[z], yy[z], **(show(z, ra) if z.any() else {})), b=pk(Db, yy[i][fb]))
            if z.sum() > 50:   # F: 같은 비율만 남기고 순점수·200일선 거리로 거르기, 그리고 '걸러진 것'과의 차이
                c = int(z.sum()); idx = np.flatnonzero(z0); o1 = np.zeros(len(s), bool); o1[idx[np.argsort(-nt[idx])[:c]]] = 1; o2 = np.zeros(len(s), bool); o2[idx[np.argsort(-g200[idx])[:c]]] = 1; G = lambda q: {int(a): [int((yy[q] == a).sum()), float(D[q][yy[q] == a].mean())] for a in np.unique(yy[q])}; ga, gn = G(z), G(o1); off = z0 & ~z
                res['F'][f'{nm} {mode}'] = dict(n=c, few=float(D[z].mean()), many=float(D[o1].mean()), one=float(D[o2].mean()), off=float(D[off].mean()), hit=[float(ra[q0, 4].mean() * 100) for q0 in (z, o1, o2)], years={a: [min(ga[a][0], gn[a][0]), ga[a][1] - gn[a][1]] for a in ga if a in gn})
            sd = np.logical_and.reduce([cd[a] for a in S.split()]) & ok; e = (g < 0) & ((br == 1) == bk) & sd[r, d] & f21[r, d]; fz = f21 & sd; ld = np.where(sd, day * 3 + v3, -1); pb = rest(U, ld, fz, T * 3); pb = np.where(np.isfinite(pb), pb, rest(U, np.where(sd, day, -1), fz, T)); db = -(U - pb)[r[e], d[e]] * 100; f = np.isfinite(db); da = -EU[r[e], d[e]] * 100; f2 = np.isfinite(da); res['N'][f'{nm} {"이탈" if bk else "저항"}'] = dict(a=pk(da[f2], y[e][f2], down=float((1 - U[r[e], d[e]]).mean() * 100) if e.any() else None), b=pk(db[f], y[e][f]))
        nm = f'배운 점수 상위 25% {mode}'; i = np.flatnonzero(z0); yc = np.clip(D[i], -3, 3)
        if NAME == 'us_design' or not LP: sc = np.full(len(i), np.nan); [sc.__setitem__(yy[i] == a, pred(ridge(X[i][yy[i] != a], yc[yy[i] != a]), X[i][yy[i] == a])) for a in np.unique(yy[i])]; learn[mode] = dict(m=ridge(X[i], yc), cut=float(np.percentile(sc, 75)))
        else: sc = pred(learn[mode]['m'], X[i])
        z = i[sc >= learn[mode]['cut']]; res['P'][nm] = dict(keep=float(len(z) / max(len(i), 1) * 100), a=pk(D[z], yy[z], **(show(z, ra) if len(z) else {})), b=None)
    # L 선의 품질: 진짜 선과 가짜 선(같은 조건). 칸 = 종류 × 지지/저항 × 다가온 속도 6등분
    lt = [x for x in J['lt'] if ok[x[0], x[4]]]; a = np.array([[x[0], x[1] == 'tl', *x[2:]] for x in lt], float); rr, dd = a[:, 0].astype(int), a[:, 4].astype(int); real = a[:, 3] == 0; Y = yr[dd]; m5, m2 = M['s50'][rr, dd], M['s200'][rr, dd]; val, wd = a[:, 10], a[:, 11]; ed = np.quantile(a[real, 6], np.arange(1, 6) / 6); cell = (a[:, 1] * 12 + (a[:, 2] > 0) * 6 + np.searchsorted(ed, a[:, 6])).astype(int)
    for nm, c in {'모든 선': np.ones(len(a), bool), '닿음 5번 이상': a[:, 8] >= 5, '63봉 이상 이어진 선': a[:, 9] >= 63, '이동평균과 겹친 선': (abs(val - m5) <= .5 * wd) | (abs(val - m2) <= .5 * wd), '큰 추세와 같은 쪽': np.where(a[:, 2] > 0, m5 > m2, m5 < m2)}.items():
        ys = {}; N = h1 = h2 = 0.
        for yv in np.unique(Y):
            re, fa_ = c & real & (Y == yv), c & ~real & (Y == yv); nr, nf = np.bincount(cell[re], minlength=24), np.bincount(cell[fa_], minlength=24); g1 = (nr > 0) & (nf > 0); w = nr[g1].sum()
            if w < 5: continue
            p1 = np.bincount(cell[re], a[re, 5], 24)[g1].sum() / w; p2 = (np.bincount(cell[fa_], a[fa_, 5], 24)[g1] / nf[g1] * nr[g1]).sum() / w; ys[int(yv)] = [int(w), float(p1 - p2) * 100]; N += w; h1 += p1 * w; h2 += p2 * w
        res['L'][nm] = dict(n=int(N), hit=h1 / max(N, 1) * 100, hit0=h2 / max(N, 1) * 100, diff=(h1 - h2) / max(N, 1) * 100, years=ys)
    # W 3차 후보: 새로 켜진 날(쉬는 날은 앞 상태를 이어 간다)
    for nm, x in {'추세+RSI 매도': M['rsi'] > 70, '추세+RSI2 매도': M['rsi2'] > 90}.items():
        v = np.isfinite(M['rsi']); x = x & (C < M['s200']); ix = np.where(v, np.arange(T)[None], 0); np.maximum.accumulate(ix, 1, out=ix); x = np.take_along_axis(x, ix, 1); e = x & ~np.c_[np.ones((n, 1), bool), x[:, :-1]] & ok & np.isfinite(EU); rs, ds = np.nonzero(e); res['W'][nm] = dict(a=pk(-EU[rs, ds] * 100, yr[ds], down=float((1 - U[rs, ds]).mean() * 100) if len(rs) else None), vol=pk((-EV1[rs, ds] * 100)[np.isfinite(EV1[rs, ds])], yr[ds][np.isfinite(EV1[rs, ds])]))
    # 모양 없이 모든 종목(5거래일마다): 같은 날 같은 수만큼 순점수로 고른 것과 견줌 + 지표 수 곡선
    dz = np.arange(0, T, 5); K = ok[:, dz] & np.isfinite(EU[:, dz]); eu = np.where(K, EU[:, dz] * 100, 0); Yd = yr[dz]; nd = K.sum(0); noise = rg.random((n, len(dz))); full = nd >= 30; cu = checks(M, C, True, 1); rank = lambda S: np.argsort(np.argsort(np.where(K, -(S + noise * .5), np.inf), 0, kind='stable'), 0, kind='stable')
    def yv(top): c = top.sum(0); v = (top * eu).sum(0); return {int(a): [int(c[Yd == a].sum()), float(v[Yd == a].sum() / max(c[Yd == a].sum(), 1))] for a in np.unique(Yd) if c[Yd == a].sum() >= 30}
    rk = rank(net[:, dz]); res['F0'] = {}
    for nm, S in SETS.items(): st = np.logical_and.reduce([cu[a][:, dz] for a in S.split()]) & K; a1, a2 = yv(st), yv((rk < st.sum(0)[None]) & K); w = lambda a: sum(x[0] * x[1] for x in a.values()) / max(sum(x[0] for x in a.values()), 1); res['F0'][nm] = dict(n=int(st.sum()), few=w(a1), many=w(a2), years={c: [a1[c][0], a1[c][1] - a2[c][1]] for c in a1 if c in a2}, fy=a1, my=a2)
    V = M['votes'][:, :, dz].astype('f4'); cur = {}; k5 = np.maximum(nd // 5, 1)[None]
    def spread(S): q0 = rank(S); t, b = (q0 < k5) & K & full, (q0 >= nd[None] - k5) & K & full; a1, a2 = yv(t), yv(b); return float(np.mean([a1[c][1] - a2[c][1] for c in a1 if c in a2])), float(np.mean([v[1] for v in a1.values()]))
    for kk in (1, 2, 3, 4, 6, 9, 12, 18): v = np.array([spread(V[:, rg.choice(18, kk, False)].sum(1)) for _ in range(1 if kk == 18 else 18 if kk < 3 else 24)]); cur[kk] = [float(v[:, 0].mean()), float(v[:, 0].std()), float(v[:, 1].mean())]
    pop = sum((np.where(a[:, dz], 1, 0) - np.where(b[:, dz], 1, 0)) for a, b in ((C > M['s50'], C < M['s50']), (M['s50'] > M['s200'], M['s50'] < M['s200']), (M['rsi'] >= 50, M['rsi'] < 50), (M['hist'] > 0, M['hist'] < 0))).astype('f4'); res['curve'] = cur; res['curve4'] = spread(pop); res['trend12'] = spread(V[:, :12].sum(1)); res['hot6'] = spread(V[:, 12:].sum(1))
    if NAME == 'us_design' and LP: json.dump(learn, open(LP, 'w'))
    json.dump(res, open(OUT, 'w', encoding='utf8'), ensure_ascii=False); print(NAME, '신호', len(ev), '상승 계획', int(fa.sum()), '%.0f초' % (time.time() - t0))
if __name__ == '__main__': main()
