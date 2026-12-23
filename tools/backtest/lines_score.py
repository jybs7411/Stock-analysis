# 4차 채점: 엔진(AutoLines)이 낸 신호를 A) 방향 B) 진입·손절·목표 계획 C) 손절 자리 D) 선에 닿은 뒤 로 채점한다. 사용: python lines_score.py <시장.npz> <신호.json> <시장 이름> <결과.json>
# 비교 종목: 같은 날 × 변동성(63일) 칸 × 최근 5일 움직임(ATR 배수) 칸. 4종목이 안 되면 변동성 칸만 맞춘다
import sys, json, time, numpy as np; from numba import njit, prange
MAXD, NP, COST = 63, 12, .0005
@njit(cache=True)
def trade(O, H, L, C, s, d, last, st, tg):
    # d+1 시가에 사서 손절·목표·63일 중 먼저 오는 것에 판다. 같은 날 둘 다 닿으면 손절. 돌려주는 값: R, 수익률, 결과(1 목표, 0 손절, 2 기한), 보유일
    e = O[s, d + 1]; end = min(d + 1 + MAXD, last[s]); px = C[s, end]; k = 2; j = end
    for t in range(d + 1, end + 1):
        if L[s, t] <= st: px = min(O[s, t], st) if t > d + 1 else st; k = 0; j = t; break
        if H[s, t] >= tg: px = max(O[s, t], tg) if t > d + 1 else tg; k = 1; j = t; break
    g = px * (1 - COST) / (e * (1 + COST)) - 1
    return g * e / (e - st), g, k, j - d
@njit(parallel=True, cache=True)
def plans(O, H, L, C, atr, last, bad, S, K, stop, target, mx, mn, A0, A1, ao, sa, B0, B1, bo, sb):
    n = len(S); R = np.full((n, 10), np.nan); T = O.shape[1]
    for q in prange(n):
        s, d = S[q], K[q]
        if d + 2 >= T or d + 1 > last[s] or bad[s, min(d + MAXD + 2, T)] - bad[s, d + 1] > 0: continue
        e = O[s, d + 1]; a = atr[s, d]
        if not (a > 0) or e < mn[q] or e >= target[q] or e > mx[q]: R[q, 9] = 1; continue
        r, g, k, j = trade(O, H, L, C, s, d, last, stop[q], target[q]); x, y = (e - stop[q]) / a, (target[q] - e) / a; z = np.uint64(88172645463325252 + q * 7919)
        for lv in range(2):
            od = ao if lv == 0 else bo; p0 = A0[sa[q]] if lv == 0 else B0[sb[q]]; m = (A1[sa[q]] if lv == 0 else B1[sb[q]]) - p0; t = 0; sr = sg = sh = 0.
            for _ in range(NP * 4):
                if t >= NP or m < 5: break
                z ^= z << np.uint64(13); z ^= z >> np.uint64(7); z ^= z << np.uint64(17); w = od[p0 + int(z % np.uint64(m))]
                if w == s or d + 1 > last[w] or not (atr[w, d] > 0) or bad[w, min(d + MAXD + 2, T)] - bad[w, d + 1] > 0: continue
                f = O[w, d + 1]; ps = f - x * atr[w, d]
                if ps <= 0: continue
                r2, g2, k2, j2 = trade(O, H, L, C, w, d, last, ps, f + y * atr[w, d]); sr += r2; sg += g2; sh += 1. if k2 == 1 else 0.; t += 1
            if t >= 4: R[q] = np.array([r, sr / t, g, sg / t, 1. if k == 1 else 0., sh / t, x, y, j * 1., 0.]); break
    return R
def split(v, ok, q):   # 날마다 q 등분
    w = np.where(ok, v, np.inf); rk = np.argsort(np.argsort(w, 0, kind='stable'), 0, kind='stable'); return np.where(ok, np.minimum(rk * q // np.maximum(ok.sum(0), 1), q - 1), -1)
def lists(b, L):
    ds, rs = np.nonzero(b.T >= 0); lab = b[rs, ds]; o = np.argsort(lab, kind='stable'); c = np.bincount(lab, minlength=L); p = np.r_[0, np.cumsum(c)[:-1]]; return p, p + c, rs[o].astype('i8')
def rest(Z, b, f, L):  # 자기를 뺀 같은 칸 평균과 수
    k = b[f]; z = Z[f].astype(float); s = np.bincount(k, z, minlength=L); c = np.bincount(k, minlength=L); m = np.full(Z.shape, np.nan); m[f] = np.where(c[k] > 4, (s[k] - z) / np.maximum(c[k] - 1, 1), np.nan); return m
def ym(v, yy): return {int(q): [int((yy == q).sum()), float(v[yy == q].mean())] for q in np.unique(yy)}
def main():
    F, EV, NAME, OUT = sys.argv[1:5]; t0 = time.time(); Z = np.load(F, allow_pickle=True); M = {k: Z[k] for k in Z.files}; n, T = M['C'].shape; M.setdefault('bad', np.zeros((n, T))); M.setdefault('last', np.full(n, T - 1)); M.setdefault('F', np.ones((n, T), 'f4')); cal = M['cal'].astype(str); yr = np.array([int(d[:4]) for d in cal]); start = str(M.get('start', '2000')); J = json.load(open(EV))
    ok = M['ok'].astype(bool) & np.isfinite(M['v63']) & np.isfinite(M['atr']) & (cal >= start)[None]; f8 = lambda x: M[x].astype('f8'); O, H, Lo, C, atr = (f8(x) for x in ('O', 'H', 'L', 'C', 'atr')); mv = np.full((n, T), np.nan); mv[:, 5:] = (C[:, 5:] - C[:, :-5]) / atr[:, 5:]; ok &= np.isfinite(mv); q = 5 if np.median(ok.sum(0)[ok.sum(0) > 0]) >= 300 else 3; day = np.arange(T)[None]
    vb = split(M['v63'], ok, q); mb = np.full((n, T), -1)
    for i in range(q): u = vb == i; mb = np.where(u, split(mv, u, q), mb)
    b1 = np.where(ok, day * q + vb, -1); b2 = np.where(ok, day * q * q + vb * q + mb, -1); last = M['last'].astype('i8'); cb = np.cumsum(np.c_[np.zeros(n), M['bad']], 1); A, E0 = C * M['F'], O * M['F']; Pe = {}
    for h in (5, 21, 63):
        R = np.full((n, T), np.nan); R[:, :T - h] = A[:, h:] / E0[:, np.minimum(np.arange(T - h) + 1, T - 1)] - 1; R[~ok | (day + 1 > last[:, None])] = np.nan; R[:, :T - h][(cb[:, h + 1:] - cb[:, 1:T - h + 1]) > 0] = np.nan; f = np.isfinite(R); U = (R > 0).astype(float); o = []
        for X in (U, R): p = rest(X, b2, f, T * q * q); o.append(X - np.where(np.isfinite(p), p, rest(X, b1, f, T * q)))
        Pe[h] = (U, R, *o)
    # 신호 + 기준선 'plain'(그날 종가가 앞 20일 고가를 넘음 / 저가를 깸. 선도 모양도 없다)
    EVs = J['ev']; r = np.array([e[0] for e in EVs]); d = np.array([e[1] for e in EVs]); nm = np.array([e[2] for e in EVs]); g = np.array([e[3] for e in EVs]); num = np.array([[np.nan if x is None else x for x in e[4:10]] if len(e) > 4 else [np.nan] * 6 for e in EVs], float); all_n = len(r)
    ca = np.cumsum(np.c_[np.zeros(n), np.nan_to_num(atr)], 1); a = np.full((n, T), np.nan); a[:, 126:] = (ca[:, 127:] - ca[:, 1:-126]) / 126; W = np.lib.stride_tricks.sliding_window_view
    for sg, X in ((1, H), (-1, -Lo)):
        top = np.full((n, T), np.nan); top[:, 20:] = W(X, 20, 1)[:, :-1].max(-1); hit = ok & (C * sg > top + .25 * a); c = np.cumsum(np.c_[np.zeros(n), hit], 1); prev = np.zeros((n, T)); prev[:, 10:] = c[:, 10:-1] - c[:, :-11]; s, k = np.nonzero(hit & (prev == 0)); s, k = s[k > 30], k[k > 30]; t = top[s, k]; w = a[s, k]; lo = np.full((n, T), np.nan); lo[:, 9:] = W(Lo, 10, 1).min(-1)
        tr = t + .25 * w; st = np.minimum(lo[s, k - 1] - .25 * w, t - .75 * w) if sg > 0 else np.full(len(s), np.nan); tg = tr + 2 * (tr - st); r, d, nm, g = np.r_[r, s], np.r_[d, k], np.r_[nm, np.full(len(s), 'plain')], np.r_[g, np.full(len(s), sg)]; num = np.r_[num, np.c_[tr, st, st, tg, np.minimum(tr + 1.5 * w, np.maximum(tr + .5 * w, (tg + st) / 2)), w]]
    keep = ok[r, d]; r, d, nm, g, num = r[keep], d[keep], nm[keep], g[keep], num[keep]; y = yr[d]; WA, B, CC = {}, {}, {}
    for k in np.unique(nm):
        for sd, sg in (('매수', 1), ('매도', -1)):
            for h in (5, 21, 63):
                q0 = (nm == k) & (g == sg); U, Rr, eu, er = (x[r[q0], d[q0]] for x in Pe[h]); f = np.isfinite(eu)
                if f.sum() < 30: continue
                aa, bb = ym(eu[f] * sg * 100, y[q0][f]), ym(er[f] * sg * 100, y[q0][f]); WA.setdefault(str(k), {}).setdefault(sd, {})[str(h)] = dict(n=int(f.sum()), up=float(U[f].mean() * 100), up0=float((U[f] - eu[f]).mean() * 100), ret=float(Rr[f].mean() * 100), diff=float(eu[f].mean() * sg * 100), years={c: [aa[c][0], aa[c][1], bb[c][1]] for c in aa})
    A0, A1, ao = lists(b2, T * q * q); B0, B1, bo = lists(b1, T * q); z = (g > 0) & np.isfinite(num[:, 0]); s, k, m, na, yy = r[z].astype('i8'), d[z].astype('i8'), num[z], nm[z], y[z]; R = {}
    for w, c in (('main', 1), ('alt', 2)): R[w] = plans(O, H, Lo, C, atr, last, cb, s, k, m[:, c], m[:, 3], m[:, 4], m[:, c] + .5 * m[:, 5], A0, A1, ao, b2[s, k], B0, B1, bo, b1[s, k])
    for x in np.unique(na):
        u = na == x; X = R['main'][u]; f = np.isfinite(X[:, 0]); X = X[f]; Y = yy[u][f]
        if len(X) < 30: continue
        D, G = X[:, 0] - X[:, 1], (X[:, 2] - X[:, 3]) * 100; aa, bb = ym(D, Y), ym(G, Y); B[str(x)] = dict(n=len(X), skip=float((R['main'][u][:, 9] == 1).mean() * 100), R=float(X[:, 0].mean()), R0=float(X[:, 1].mean()), ret=float(X[:, 2].mean() * 100), ret0=float(X[:, 3].mean() * 100), hit=float(X[:, 4].mean() * 100), hit0=float(X[:, 5].mean() * 100), win=float((X[:, 2] > 0).mean() * 100), sl=float(np.median(X[:, 6])), tp=float(np.median(X[:, 7])), days=float(X[:, 8].mean()), big=float(np.abs(X[:, 0]).max()), years={c: [aa[c][0], aa[c][1], bb[c][1]] for c in aa})
        a1, a2 = R['main'][u], R['alt'][u]; f = np.isfinite(a1[:, 0]) & np.isfinite(a2[:, 0])
        if x != 'plain' and f.sum() >= 30: D = (a1[f, 0] - a1[f, 1]) - (a2[f, 0] - a2[f, 1]); CC[str(x)] = dict(n=int(f.sum()), main=float((a1[f, 0] - a1[f, 1]).mean()), alt=float((a2[f, 0] - a2[f, 1]).mean()), years=ym(D, yy[u][f]))
    # D: 가짜 선은 지지/저항과 다가온 속도(5일 움직임 6등분)를 진짜 선에 맞춰 무게를 준다
    DD = {}; lt = J['lt']; lt = [x for x in lt if ok[x[0], x[4]]]; a = np.array([[x[0], x[2], x[3], x[4], x[5], x[6], x[7]] for x in lt], float); kd = np.array([x[1] for x in lt]); Y = yr[a[:, 3].astype(int)]
    for k in ('tl', 'lv'):
        for sg, sd in ((1, '지지'), (-1, '저항')):
            for tag, cond in (('', np.ones(len(a), bool)), (' (뚫리지 않은 날만)', a[:, 6] == 1)):
                z = (kd == k) & (a[:, 1] == sg) & cond; ys = {}; H1 = H2 = N = 0.; ed = np.quantile(a[z & (a[:, 2] == 0), 5], [1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6]); cell = np.searchsorted(ed, a[:, 5])
                for c in np.unique(Y):
                    re, fa = z & (Y == c) & (a[:, 2] == 0), z & (Y == c) & (a[:, 2] != 0); nr = np.bincount(cell[re], minlength=6); nf = np.bincount(cell[fa], minlength=6); g1 = (nr > 0) & (nf > 0)
                    if nr[g1].sum() < 20: continue
                    p1 = np.bincount(cell[re], a[re, 4], minlength=6)[g1].sum() / nr[g1].sum(); p2 = (np.bincount(cell[fa], a[fa, 4], minlength=6)[g1] / nf[g1] * nr[g1]).sum() / nr[g1].sum(); w = nr[g1].sum(); ys[int(c)] = [int(w), float(p1 - p2) * 100]; H1 += p1 * w; H2 += p2 * w; N += w
                if N: DD[('추세선 ' if k == 'tl' else '수평선 ') + sd + tag] = dict(n=int(N), hit=float(H1 / N * 100), hit0=float(H2 / N * 100), years=ys)
    json.dump(dict(set=NAME, A=WA, B=B, C=CC, D=DD), open(OUT, 'w', encoding='utf8'), ensure_ascii=False); print(NAME, '신호 %d (편입·기간 밖 %.0f%% 뺌)' % (len(r), 100 * (1 - keep[:all_n].mean())), '계획', len(s), '칸', q, '%.0f초' % (time.time() - t0))
if __name__ == '__main__': main()
