# 3차 검증 채점: A) 차트 신호 하나하나  B) 지표 익절·손절. 사용: python chart_test.py <데이터> us_design|us_dev|KR|JP|EU|US_OLD|RANDOM[:씨앗] <결과.json>
import sys, os, json, time, numpy as np; from numba import njit, prange
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from chart_lib import *
H, STEP, CST = 252, int(os.environ.get('STEP', 21)), .0005; HZ = (5, 21, 63)
bit = lambda *n: int(sum(1 << SIG.index(q) for q in n)); GRID = (.03, .05, .08, .12, .16, .2, .25, .3, .4)
# 규칙: 이름 -> (이익일 때 파는 신호, 손실일 때 파는 신호, 손절 종류, 값, 목표 종류, 값). 손절 1=20일 저점 2=ATR배 3=비율 4=ATR추적, 목표 1=60일 고점 2=피보 1.618 3=R배
RULES = {}
for s in SIG: RULES[s + ' · 익절만'], RULES[s + ' · 손절만'], RULES[s + ' · 둘 다'] = (bit(s), 0, 0, 0, 0, 0), (0, bit(s), 0, 0, 0, 0), (bit(s), bit(s), 0, 0, 0, 0)
RULES |= {'20일 저점 손절': (0, 0, 1, 0, 0, 0), '2ATR 손절': (0, 0, 2, 2, 0, 0), '60일 고점 익절': (0, 0, 0, 0, 1, 0), '피보나치 1.618 익절': (0, 0, 0, 0, 2, 0), '저점 손절 + 2R 익절': (0, 0, 1, 0, 3, 2), '저점 손절 + 3R 익절': (0, 0, 1, 0, 3, 3), '저점 손절 + 60일 고점 익절': (0, 0, 1, 0, 1, 0), '2ATR 손절 + 3R 익절': (0, 0, 2, 2, 3, 3), '3ATR 추적': (0, 0, 4, 3, 0, 0),
  '과열 합의 익절 + 추세 합의 손절': (bit('과열 합의'), bit('추세 합의'), 0, 0, 0, 0), 'RSI 되돌림 익절 + 200일선 손절': (bit('RSI 30/70 되돌림'), bit('200일선'), 0, 0, 0, 0), '볼린저 익절 + 저점 손절': (bit('볼린저 %B'), 0, 1, 0, 0, 0), 'MACD 익절 + 2ATR 손절': (bit('MACD 교차'), 0, 2, 2, 0, 0), '슈퍼트렌드 익절 + 저점 손절': (bit('슈퍼트렌드'), 0, 1, 0, 0, 0)}
NR = len(RULES); RULES |= {f'단순 손절 -{int(g * 100)}%': (0, 0, 3, g, 0, 0) for g in GRID}
@njit(parallel=True, cache=True)
def simulate(S, K, O, Hi, L, C, F, sb, lo20, hi60, fx, atr, last, P, pm, lm, st, sp, tt, tp, skip0):
    n, m = len(S), len(pm); V = np.empty((m, n), 'f4'); X = np.empty((m, n), 'i4'); G = np.empty((m, n), 'f4'); Q = np.empty((m, n), 'u1')
    for q in prange(n):
        s, i = S[q], K[q]; kE = i + 252; end = min(kE, last[s]); e = O[s, i + 1]; ae = e * F[s, i + 1] * 1.0005; at = atr[s, i]
        for r in range(m):
            stop = 0.; tgt = 1e30
            if st[r] == 1: stop = lo20[s, i] if lo20[s, i] < e * .995 else e - 2 * at
            elif st[r] == 2: stop = e - sp[r] * at
            elif st[r] == 3: stop = e * (1 - sp[r])
            if tt[r] == 1: tgt = hi60[s, i] if hi60[s, i] > e * 1.01 else 1e30
            elif tt[r] == 2: tgt = fx[s, i] if fx[s, i] > e * 1.01 else 1e30
            elif tt[r] == 3: tgt = e + tp[r] * (e - stop)
            px = -1.; kx = end; pend = False; intr = 0; hh = 0.
            for j in range(i + 1, end + 1):
                if pend: px = O[s, j]; kx = j; break
                if not (skip0 and j == i + 1 and O[s, j] == C[s, j]):
                    if stop > 0 and L[s, j] <= stop: px = min(O[s, j], stop); kx = j; intr = 1; break
                    if Hi[s, j] >= tgt: px = max(O[s, j], tgt); kx = j; intr = 1; break
                b = sb[s, j]; c = C[s, j]
                if b and ((c > e and b & pm[r]) or (c <= e and b & lm[r])): pend = True
                if st[r] == 4: hh = max(hh, c); stop = max(stop, hh - sp[r] * atr[s, j]) if atr[s, j] == atr[s, j] else stop
            sold = px > 0
            if not sold: px = C[s, end]
            g = px * F[s, kx] * .9995 / ae; G[r, q] = g - 1; X[r, q] = kx if sold else kE; Q[r, q] = (2 if intr else 1) if sold else 0
            V[r, q] = (g * P[kE] / P[kx] * .9995 / 1.0005 if kx < kE else g) - 1
    return V, X, G, Q
@njit(parallel=True, cache=True)
def borrowed(X, S, K, O, F, C, last, P, base, order, start, cnt, grp, N=20):
    # 같은 달·비슷한 변동성의 다른 거래에서 보유 기간만 빌려 와 '아무 때나' 판 값
    m, n = X.shape; R = np.empty((m, n), 'f4')
    for r in prange(m):
        x = np.uint64(88172645463325252 + r * 7919)
        for q in range(n):
            a, c, s, i = start[grp[q]], cnt[grp[q]], S[q], K[q]; ae = O[s, i + 1] * F[s, i + 1] * 1.0005; t = 0.; kE = i + 252
            for _ in range(N):
                x ^= x << np.uint64(13); x ^= x >> np.uint64(7); x ^= x << np.uint64(17); z = order[a + int(x % np.uint64(c))]; k = i + X[r, z] - K[z]
                if k >= kE or k > last[s]: t += base[q]
                else: t += O[s, k] * F[s, k] * .9995 / ae * P[kE] / P[k] * .9995 / 1.0005 - 1
            R[r, q] = t / N
    return R
def peers(M):
    # 같은 날·비슷한 변동성 종목(자기 제외)과의 차이. 돌려주는 값: 기간 -> (오름 여부, 수익, 오름 비율 차이, 수익 차이)
    ok, v = M['ok'].astype(bool), M['v63']; n, T = ok.shape; ok = ok & np.isfinite(v); A, E = M['C'] * M['F'], M['O'] * M['F']; last = M['last'][:, None]; day = np.arange(T)[None]; b = np.full((n, T), -1, 'i2'); w = np.where(ok, v, np.inf); rk = np.argsort(np.argsort(w, 0), 0); cnt = ok.sum(0); b = np.where(ok, np.minimum(rk * M['bins'] // np.maximum(cnt, 1), M['bins'] - 1), -1); cb = np.cumsum(np.c_[np.zeros(n), M['bad']], 1); out = {}
    for h in HZ:
        R = np.full((n, T), np.nan, 'f4'); R[:, :T - h] = A[:, h:] / E[:, np.minimum(np.arange(T - h) + 1, T - 1)] - 1; R[~ok | (day + 1 > last)] = np.nan; R[:, :T - h][(cb[:, h + 1:] - cb[:, 1:T - h + 1]) > 0] = np.nan; U = np.where(np.isfinite(R), (R > 0).astype('f4'), np.nan); f = np.isfinite(R); k = np.where(f, b + day * M['bins'], 0).ravel(); L = T * M['bins']; fr = f.ravel(); num = np.bincount(k[fr], minlength=L); res = []
        for Z in (U, R): s = np.bincount(k[fr], Z.ravel()[fr].astype(float), minlength=L); d = num[k] - 1; res.append(np.where(fr & (d >= 4), Z.ravel() - (s[k] - np.nan_to_num(Z.ravel())) / np.maximum(d, 1), np.nan).reshape(n, T).astype('f4'))
        out[h] = (U, R, *res)
    return out, b, ok
def main():
    D, S, OUT = sys.argv[1:4]; t0 = time.time(); M = random_market(int(S[7:] or 1)) if S.startswith('RANDOM') else load(D, S); cal = M['cal']; n, T = M['C'].shape; yr = np.array([int(d[:4]) for d in cal]); print(S, '종목', n, '거래일', T, '읽기 %.0f초' % (time.time() - t0), flush=True); t0 = time.time(); live = cal >= M['start']
    Pe, vb, ok = peers(M); ok &= live[None]; W = {}; Y = np.broadcast_to(yr, (n, T))
    for h in HZ:
        U, R, eu, er = Pe[h]; good = np.isfinite(eu) & live[None]; y0 = yr.min(); m = yr.max() - y0 + 1
        for side, B in (('매수', M['bb']), ('매도', M['sb'])):
            sg = 1 if side == '매수' else -1; si, di = np.nonzero(good & (B > 0)); bb = B[si, di]; e1, e2, u, r, yy = eu[si, di] * sg, er[si, di] * sg, U[si, di], R[si, di], yr[di] - y0
            for i, nm in enumerate(SIG):
                q = (bb >> np.uint64(i)) & np.uint64(1) == 1; c = np.bincount(yy[q], minlength=m); a = lambda z: np.bincount(yy[q], z[q].astype(float), minlength=m); s1, s2 = a(e1), a(e2); hit = (u[q] if sg > 0 else 1 - u[q]); W.setdefault(nm, {}).setdefault(side, {})[h] = dict(n=int(c.sum()), hit=float(hit.mean() * 100) if len(hit) else None, ex=float(e1[q].mean() * 100) if len(hit) else None, years={int(y0 + k): [int(c[k]), s1[k] / c[k] * 100, s2[k] / c[k] * 100] for k in range(m) if c[k] >= 30})
    print('신호 %.0f초' % (time.time() - t0), flush=True); t0 = time.time()
    A = M['C'] * M['F']; r = A[:, 1:] / A[:, :-1] - 1; w = M['ok'][:, :-1].astype(bool) & (M['last'][:, None] >= np.arange(1, T)) & np.isfinite(r) & (M['bad'][:, 1:] == 0); dr = np.where(w, r, 0).sum(0) / np.maximum(w.sum(0), 1); P = np.r_[1, np.cumprod(1 + dr)]; cb = np.cumsum(np.c_[np.zeros(n), M['bad']], 1)
    s, k = np.nonzero(ok[:, :max(T - H, 0)]); q = ((k + s) % STEP == 0) & (k + 1 <= M['last'][s]); s, k = s[q], k[q]; q = (cb[s, k + H + 1] - cb[s, k + 1] == 0) & np.isfinite(M['atr'][s, k]); s, k = s[q].astype('i8'), k[q].astype('i8')
    Z = list(RULES.values()); col = lambda i, t: np.array([z[i] for z in Z], t); V, X, G, Q = simulate(s, k, M['O'], M['H'], M['L'], M['C'], M['F'], M['sb'], M['lo20'], M['hi60'], M['fx'], M['atr'], M['last'].astype('i8'), P, col(0, 'u8'), col(1, 'u8'), col(2, 'i8'), col(3, 'f8'), col(4, 'i8'), col(5, 'f8'), S == 'US_OLD')
    kE = np.minimum(k + H, M['last'][s]); base = A[s, kE] * .9995 / (M['O'][s, k + 1] * M['F'][s, k + 1] * 1.0005) - 1; dead = k + H > M['last'][s]; hold = np.where(dead, (1 + base) * P[k + H] / P[kE] * .9995 / 1.0005 - 1, base).astype('f4'); pool = P[k + H] / P[k + 1] * .999 - 1
    month = np.array([int(d[:4]) * 12 + int(d[5:7]) for d in cal])[k]; g = np.unique(month * 5 + vb[s, k] * 5 // M['bins'], return_inverse=True)[1]; order = np.argsort(g, kind='stable'); cnt = np.bincount(g); start = np.r_[0, np.cumsum(cnt)[:-1]]; Rn = borrowed(X, s, k, M['O'], M['F'], M['C'], M['last'].astype('i8'), P, hold, order, start, cnt, g)
    y = yr[k]; ys = np.unique(y); ys = [int(q) for q in ys if (y == q).sum() >= 200]; ix = {q: np.flatnonzero(y == q) for q in ys}; tail = lambda v: float(np.sort(v)[:max(1, int(np.ceil(len(v) * .05)))].mean() * 100); E, names = {}, list(RULES); days = (X - k[None]).mean(1); gd = days[NR:]; gt = {q: [tail(V[NR + j][ix[q]]) for j in range(len(GRID))] for q in ys}; eu21, U21 = Pe[21][2], Pe[21][0]
    for i, nm in enumerate(names):
        v = V[i]; f = min(1, days[i] / H); mix = f * hold + (1 - f) * pool; sold = Q[i] > 0; sd = np.maximum(X[i] - (Q[i] == 1), 0)[sold]; ss = s[sold]; e = eu21[ss, np.minimum(sd, T - 1)]; u = U21[ss, np.minimum(sd, T - 1)]; fin = np.isfinite(e); gn = G[i]
        o = np.argsort(gd); E[nm] = dict(days=float(days[i]), sold=float(sold.mean() * 100), win=float((gn > 0).mean() * 100), soldwin=float((gn[sold] > 0).mean() * 100) if sold.any() else None, avgw=float(gn[gn > 0].mean() * 100), avgl=float(gn[gn <= 0].mean() * 100), mean=float(v.mean() * 100), rnd=float(Rn[i].mean() * 100), tail=float(np.mean([tail(v[ix[q]]) for q in ys])), fell=float((1 - u[fin]).mean() * 100) if fin.any() else None, fellx=float(-e[fin].mean() * 100) if fin.any() else None,
          years={q: [len(ix[q]), float((v - Rn[i])[ix[q]].mean() * 100), float((v - hold)[ix[q]].mean() * 100), tail(v[ix[q]]) - float(np.interp(days[i], gd[o], np.array(gt[q])[o])), tail(v[ix[q]]) - tail(mix[ix[q]]), tail(v[ix[q]]) - tail(hold[ix[q]])] for q in ys})
    json.dump(dict(set=S, n=int(len(s)), stocks=int(n), hold=dict(win=float((hold > 0).mean() * 100), mean=float(hold.mean() * 100), tail=float(np.mean([tail(hold[ix[q]]) for q in ys]))), pool=float(pool.mean() * 100), A=W, B=E), open(OUT, 'w', encoding='utf8'), ensure_ascii=False); print(S, '산 횟수', len(s), '매도 규칙', NR, '%.0f초' % (time.time() - t0))
if __name__ == '__main__': main()
