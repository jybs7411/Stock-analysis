# 2차 규약(ADVISOR_PROTOCOL_2.md)의 주장 1~8을 채점한다. 사용: python tech_score.py <데이터> <계수.json> us_dev|KR|JP|EU|US_OLD <저장.json> [시작해 끝해]
import sys, json, os, numpy as np; from scipy import stats
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from tech_model import *
def score(D, PF, S, A0=0, B0=9999):
    A = json.load(open(PF)); P = A['vol']; X = np.load(f'{D}/tech_{S}.npy'); yr = 1900 + X[:, 1].astype(int) // 10000; X = X[(yr >= A0) & (yr <= B0)]; day = X[:, 1].astype(int); yr = 1900 + day // 10000; G = np.unique(day, return_inverse=True)[1]; R = {'표본': len(X), '종목': len(np.unique(X[:, 0])), '해': [int(yr.min()), int(yr.max())]}
    def yearly(v, m, wide=1.):  # 연도별 평균의 평균, 95% t구간 반폭(반올림하지 않음), 양수인 해, 해 수, 전체 평균
        Y = np.array([v[m & (yr == y)].mean() for y in np.unique(yr[m]) if (m & (yr == y)).sum() > 100]); return [float(Y.mean()), float(Y.std(ddof=1) / len(Y) ** .5 * stats.t.ppf(.975, len(Y) - 1)) * wide, int((Y > 0).sum()), len(Y), float(v[m].mean())] if len(Y) > 2 else [0., 9., 0, len(Y), 0.]
    def gmean(v, k, g): n = g.max() + 1; return (np.bincount(g[k], v[k], n) / np.maximum(np.bincount(g[k], minlength=n), 1))[g]
    win = lambda q: q[0] - q[1] > 0 and q[4] > 0; pc = lambda v: round(float(v) * 100, 1); sh = lambda q: f'{q[0]*100:+.2f}±{q[1]*100:.2f} ({q[2]}/{q[3]}년, 전체 {q[4]*100:+.2f})'
    y = np.log1p(col(X, 'y63')); k = np.isfinite(y); s = sigma(X, P, 63); l, u = s * P['band'][0], s * P['band'][2]; v = np.exp(col(X, 'v63')) * .5; nl, nu = v * P['naive'][0], v * P['naive'][1]; g = yearly(ascore(y, nl, nu) - ascore(y, l, u), k); c = ((y >= l) & (y <= u))[k].mean(); byr = [pc(((y >= l) & (y <= u))[k & (yr == q)].mean()) for q in np.unique(yr[k])]
    R['1 범위'] = dict(안=pc(c), 단순=pc(((y >= nl) & (y <= nu))[k].mean()), 점수차=sh(g), 해마다=[min(byr), max(byr)], 통과=bool(.65 <= c <= .75 and win(g)))
    for i, q in ((2, 'dn10_63'), (3, 'up10_63'), (4, 'dn5_21')):
        t, p, w = truth(X, q), touch(X, P, *TASK[q]), v1(X, q); k = np.isfinite(t); m = k & (abs(p - .5) >= .1); r = ((p > .5) == t).astype(float)
        if not m.any(): R[f'{i} {q}'] = dict(통과=False)
        else:
            one = t[m].mean() >= .5; g = yearly(r - (t if one else 1 - t), m); m1 = k & (abs(w - .5) >= .1); byr = {int(a): pc(r[m & (yr == a)].mean()) for a in np.unique(yr[m])}
            R[f'{i} {q}'] = dict(맞힘=pc(r[m].mean()), 한쪽답=pc(max(t[m].mean(), 1 - t[m].mean())), 확신=pc(m.sum() / k.sum()), 차이=sh(g), 해마다=[min(byr.values()), max(byr.values())], 전체비율=pc(t[k].mean()), 일차=pc(((w > .5) == t)[m1].mean()), 통과=bool(r[m].mean() >= .65 and win(g) and m.sum() / k.sum() >= .3))
        g = yearly((w - t) ** 2 - (p - t) ** 2, k); R[f'5 2차대1차 {q}'] = dict(브라이어=[round(float(((p - t)[k] ** 2).mean()), 4), round(float(((w - t)[k] ** 2).mean()), 4)], 차이=sh(g), 통과=bool(win(g)))
    E, allok = [], True
    for a, b in ((.1, .1), (.2, .1), (.15, .07), (.3, .15)):
        tu, td = col(X, f'tu{UPS.index(a)}'), col(X, f'td{DNS.index(b)}'); k = np.isfinite(tu); t = (tu < td).astype(float); p = first(X, P, a, b)[0]; z = np.array_split(np.flatnonzero(k)[np.argsort(p[k])], 10); e = float(np.mean([abs(p[q].mean() - t[q].mean()) for q in z])); b0 = t[k].mean(); br = float(((p - t)[k] ** 2).mean()); allok &= bool(e <= .05 and br < b0 * (1 - b0)); E.append(dict(쌍=f'+{a*100:.0f}/-{b*100:.0f}', 목표먼저=pc(b0), 손절먼저=pc((td <= tu)[k & (td < 999)].sum() / k.sum()), 오차=pc(e), 브라이어=[round(br, 4), round(float(b0 * (1 - b0)), 4)]))
    R['6 계산기'] = dict(쌍=E, 통과=allok)
    t, p = truth(X, 'dn10_63'), touch(X, P, 'dn', .1, 63); k = np.isfinite(t); d = t - gmean(np.nan_to_num(t), k, G); H, L = k & (p >= .45), k & (p <= .25); a, b = yearly(d, H), yearly(-d, L); w = v1(X, 'dn10_63'); H1, L1 = k & (w >= .45), k & (w <= .25); a1, b1 = yearly(d, H1), yearly(-d, L1)
    R['7 등급'] = dict(높음=[pc(t[H].mean()), pc((t - d)[H].mean())], 낮음=[pc(t[L].mean()), pc((t - d)[L].mean())], 높음차이=sh(a), 낮음차이=sh(b), 통과=bool(win(a) and win(b)))
    R['7-1 등급(1차 엔진)'] = dict(높음=[pc(t[H1].mean()), pc((t - d)[H1].mean())], 낮음=[pc(t[L1].mean()), pc((t - d)[L1].mean())], 높음차이=sh(a1), 낮음차이=sh(b1), 통과=bool(win(a1) and win(b1)))
    y = col(X, 'y252'); k = np.isfinite(y); t = (y > 0).astype(float); p = direction(X, A['dir']); d = t - gmean(t, k, G); U, L = k & (p >= A['dir']['hi']), k & (p <= A['dir']['lo'])
    v = col(X, 'v63'); o = np.lexsort((v, G)); rk = np.empty(len(v)); cnt = np.bincount(G); st = np.r_[0, np.cumsum(cnt)[:-1]]; rk[o] = (np.arange(len(v)) - st[G[o]]) / cnt[G[o]]; dv = t - gmean(t, k, G * 10 + np.minimum((rk * 10).astype(int), 9))  # 같은 날 변동성이 비슷한 10분의 1끼리 비교
    a, b, a2, b2 = yearly(d, U, 1.25), yearly(-d, L, 1.25), yearly(dv, U, 1.25), yearly(-dv, L, 1.25); f = lambda m, s: [pc(s(t)[m].mean()), pc(s(t - d)[m].mean()), pc(m.sum() / k.sum())] if m.any() else None
    R['8 방향'] = dict(오름신호=f(U, lambda z: z), 오름차이=sh(a), 오름_변동성맞춤=sh(a2), 내림신호=f(L, lambda z: 1 - z), 내림차이=sh(b), 내림_변동성맞춤=sh(b2), 통과=bool(win(a) and win(a2) and U.sum() / k.sum() >= .05 and t[U].mean() >= .6), 내림통과=bool(win(b) and win(b2) and L.sum() / k.sum() >= .05 and 1 - t[L].mean() > .5))
    return R
if __name__ == '__main__':  # 마지막 두 인자: 시작 해, 끝 해
    Y = [int(q) for q in sys.argv[5:7]]; R = score(sys.argv[1], sys.argv[2], sys.argv[3], *Y); print('==', sys.argv[3], *Y, *(f'\n{k}: {v}' for k, v in R.items())); json.dump(R, open(sys.argv[4], 'w', encoding='utf8'), ensure_ascii=False, indent=1)
