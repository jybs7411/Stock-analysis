# 3차 통과 규칙(과열 합의 매도)의 견고성과 화면에 적을 숫자. 판정이 아니라 설명용이다. 사용: python chart_ship.py <데이터> <자료> <결과.json>
from chart_test import *
STY = {'guard': (.15, 5), 'balance': (.25, 8), 'long': (.4, 0)}
if os.environ.get('STY'): STY = json.loads(os.environ['STY'])
@njit(parallel=True, cache=True)
def run(S, K, O, L, C, F, ev, atr, last, P, stop, tr, use, delay, cost):
    n = len(S); V = np.empty(n); G = np.empty(n); X = np.empty(n, 'i8'); Q = np.zeros(n, 'i8')
    for q in prange(n):
        s, i = S[q], K[q]; kE = i + 252; end = min(kE, last[s]); e = O[s, i + 1]; ae = e * F[s, i + 1] * (1 + cost); st = e * (1 - stop) if stop > 0 else 0.; hh = 0.; due = -1; px = -1.; kx = end
        for j in range(i + 1, end + 1):
            if due >= 0 and j >= due: px = O[s, j]; kx = j; Q[q] = 1; break
            if st > 0 and L[s, j] <= st: px = min(O[s, j], st); kx = j; Q[q] = 2; break
            c = C[s, j]
            if use and due < 0 and ev[s, j]: due = j + 1 + delay
            if tr > 0: hh = max(hh, c); st = max(st, hh - tr * atr[s, j])
        sold = px > 0
        if not sold: px = C[s, end]
        g = px * F[s, kx] * (1 - cost) / ae; G[q] = g - 1; X[q] = kx if sold else kE; V[q] = (g * P[kE] / P[kx] * (1 - cost) / (1 + cost) if kx < kE else g) - 1
    return V, G, X, Q
@njit(parallel=True, cache=True)
def rnd(X, S, K, O, F, C, last, P, order, start, cnt, grp, cost, N=40):
    n = len(X); V = np.empty(n); G = np.empty(n); W = np.empty(n)
    for q in prange(n):
        x = np.uint64(1234567 + q * 7919 + 1); s, i = S[q], K[q]; ae = O[s, i + 1] * F[s, i + 1] * (1 + cost); v = gg = w = 0.; kE = i + 252; end = min(kE, last[s])
        for _ in range(N):
            x ^= x << np.uint64(13); x ^= x >> np.uint64(7); x ^= x << np.uint64(17); z = order[start[grp[q]] + int(x % np.uint64(cnt[grp[q]]))]; k = i + X[z] - K[z]
            if k >= kE or k > last[s]: g = C[s, end] * F[s, end] * (1 - cost) / ae; t = g * (P[kE] / P[end] * (1 - cost) / (1 + cost) if end < kE else 1.)
            else: g = O[s, k] * F[s, k] * (1 - cost) / ae; t = g * P[kE] / P[k] * (1 - cost) / (1 + cost)
            v += t - 1; gg += g - 1; w += g > 1
        V[q], G[q], W[q] = v / N, gg / N, w / N
    return V, G, W
if __name__ == '__main__':
    D, S, OUT = sys.argv[1:4]; M = load(D, S); cal = M['cal']; n, T = M['C'].shape; yr = np.array([int(d[:4]) for d in cal]); a0 = '2019-01-01' if S in ('KR', 'JP', 'EU') else M['start']; Pe, vb, ok = peers(M); ok &= (cal >= a0)[None]
    A = M['C'] * M['F']; r = A[:, 1:] / A[:, :-1] - 1; w = M['ok'][:, :-1].astype(bool) & (M['last'][:, None] >= np.arange(1, T)) & np.isfinite(r) & (M['bad'][:, 1:] == 0); P = np.r_[1, np.cumprod(1 + np.where(w, r, 0).sum(0) / np.maximum(w.sum(0), 1))]; cb = np.cumsum(np.c_[np.zeros(n), M['bad']], 1)
    s, k = np.nonzero(ok[:, :T - H]); q = ((k + s) % STEP == 0) & (k + 1 <= M['last'][s]); s, k = s[q], k[q]; q = (cb[s, k + H + 1] - cb[s, k + 1] == 0) & np.isfinite(M['atr'][s, k]); s, k = s[q].astype('i8'), k[q].astype('i8'); last = M['last'].astype('i8'); mo = np.array([int(d[:4]) * 12 + int(d[5:7]) for d in cal])[k]; g = np.unique(mo * 5 + vb[s, k] * 5 // M['bins'], return_inverse=True)[1]; order = np.argsort(g, kind='stable'); cnt = np.bincount(g); start = np.r_[0, np.cumsum(cnt)[:-1]]
    ev = (M['sb'] >> np.uint64(SIG.index('과열 합의'))) & np.uint64(1) == 1; y = yr[k]; ys = [q for q in np.unique(y) if (y == q).sum() >= 200]; tail = lambda v: np.mean([np.sort(v[y == q])[:max(1, int(np.ceil((y == q).sum() * .05)))].mean() for q in ys]) * 100; R = {}
    def go(nm, stop, tr, use, delay=0, cost=CST):
        V, G, X, Q = run(s, k, M['O'], M['L'], M['C'], M['F'], ev, M['atr'], last, P, stop, tr, use, delay, cost); a, b, c = rnd(X, s, k, M['O'], M['F'], M['C'], last, P, order, start, cnt, g, cost); z = Q == 1; f = []
        for h in (5, 21): U = Pe[h][0]; u = U[s[z], np.maximum(X[z] - 1, 0)] if z.any() else np.array([np.nan]); f.append(float(np.nanmean(1 - u) * 100) if np.isfinite(u).any() else None)
        R[nm] = dict(days=float((X - k).mean()), sig=float(z.mean() * 100), stopped=float((Q == 2).mean() * 100), win=float((G > 0).mean() * 100), rwin=float(c.mean() * 100), avgw=float(G[G > 0].mean() * 100), avgl=float(G[G <= 0].mean() * 100), trade=float(G.mean() * 100), rtrade=float(b.mean() * 100), mean=float(V.mean() * 100), tail=float(tail(V)), fell5=f[0], fell21=f[1], sigwin=float((G[z] > 0).mean() * 100) if z.any() else None, years={int(q): float((V - a)[y == q].mean() * 100) for q in ys})
    go('보유', 0, 0, False); go('과열', 0, 0, True); go('과열 하루늦게', 0, 0, True, 1); go('과열 5일늦게', 0, 0, True, 5); go('과열 비용0.25%', 0, 0, True, 0, .0025)
    for m, (a, b) in STY.items(): go('선 ' + m, a, b, False); go('선+과열 ' + m, a, b, True)
    json.dump(R, open(OUT, 'w', encoding='utf8'), ensure_ascii=False)
