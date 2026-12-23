# 2차 엔진(기술적 분석만): 변동성 예측 하나에서 가격 범위·닿을 확률·먼저 닿는 쪽을 만들고, 12개월 방향은 작은 나무 모델로 낸다.
# 사용: python tech_model.py <데이터> wf       연도별 워크포워드로 후보 비교
#       python tech_model.py <데이터> fit <저장.json>   2000~2018 로 최종 계수 맞추기
import os; os.environ['OMP_NUM_THREADS'] = '1'
import sys, json, warnings, numpy as np; warnings.filterwarnings('ignore'); from joblib import Parallel, delayed
from sklearn.linear_model import LogisticRegression; from sklearn.ensemble import HistGradientBoostingClassifier
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from tech_panel import COLS, DIRF, UPS, DNS
ix = {c: i for i, c in enumerate(COLS)}; YR = {21: 21 / 252, 63: .25}; QS = np.linspace(0, 1, 61)
VS = {'A': ['v21', 'v63'], 'B': ['v5', 'v21', 'v63', 'v252', 'pk21', 'atr14'], 'C': ['v5', 'v21', 'v63', 'v252', 'pk21', 'atr14', 'm21', 'm63', 'm252'], 'D': ['v5', 'v21', 'v63', 'v252', 'pk21', 'atr14', 'm21', 'm63', 'm252', 'r21', 'hi52', 'mdd']}
OWN = [f for f in DIRF if not f.startswith('m') or f in ('mom', 'macd', 'macdh', 'mfi')]
sig = lambda z: 1 / (1 + np.exp(-z)); col = lambda X, n: X[:, ix[n]].astype(float)
def design(X, vs, clip): return np.clip(np.nan_to_num(X[:, [ix[c] for c in vs]].astype(float)), clip[0], clip[1])
def bf(a, b): a, b = np.log(np.clip(a, .05, 8)), np.log(np.clip(b, .05, 8)); return np.stack([a, b, a * a, b * b, a * b], -1)
def fit_vol(X, vs):
    P = {'vs': vs, 'h': {}}
    for h in (21, 63):
        t = col(X, f'rv{h}'); ok = np.isfinite(t); F = X[ok][:, [ix[c] for c in vs]].astype(float); clip = np.percentile(np.nan_to_num(F), [.5, 99.5], axis=0); A = np.c_[np.ones(ok.sum()), np.clip(np.nan_to_num(F), *clip)]; w = np.linalg.solve(A.T @ A + np.diag([0] + [50.] * len(vs)), A.T @ t[ok]); s = np.exp(A @ w) * YR[h] ** .5
        P['h'][h] = dict(clip=clip.tolist(), w=w.tolist(), dn=np.quantile(-np.log1p(np.maximum(col(X, f'lo{h}')[ok], -.99)) / s, QS).tolist(), up=np.quantile(np.log1p(col(X, f'hi{h}')[ok]) / s, QS).tolist())
        if h == 63:
            y = np.log1p(col(X, 'y63')[ok]) / s; P['band'] = np.quantile(y, [.15, .5, .85]).tolist(); v = np.exp(col(X, 'v63')[ok]) * .5; P['naive'] = np.quantile(np.log1p(col(X, 'y63')[ok]) / v, [.15, .85]).tolist()
            j = np.flatnonzero(ok)[::7]; sj = s[::7]; FA, U, L = [], [], []
            for a, u in enumerate(UPS):
                for b, d in enumerate(DNS): tu, td = X[j, ix[f'tu{a}']], X[j, ix[f'td{b}']]; FA.append(bf(np.log1p(u) / sj, -np.log1p(-d) / sj)); U.append(tu < td); L.append((td <= tu) & (td < 999))
            FA = np.concatenate(FA); P['first'] = [[float(m.intercept_[0]), *map(float, m.coef_[0])] for m in (LogisticRegression(C=1e3).fit(FA, np.concatenate(z)) for z in (U, L))]
    return P
def sigma(X, P, h): q = P['h'][h] if h in P['h'] else P['h'][str(h)]; return np.exp(q['w'][0] + design(X, P['vs'], np.array(q['clip'])) @ np.array(q['w'][1:])) * YR[h] ** .5
def touch(X, P, kind, pct, h): q = P['h'][h] if h in P['h'] else P['h'][str(h)]; b = -np.log1p(-pct) if kind == 'dn' else np.log1p(pct); return 1 - np.interp(b / sigma(X, P, h), q[kind], QS)
def first(X, P, u, d): s = sigma(X, P, 63); F = bf(np.log1p(u) / s, -np.log1p(-d) / s); a, b = (sig(w[0] + F @ np.array(w[1:])) for w in P['first']); t = np.maximum(a + b, 1); return a / t, b / t
V1 = {'dn5_21': [4.287, .551, .9432, -.2949], 'dn10_63': [3.8233, .634, .8779, -.2665], 'up10_63': [4.5374, .4027, .9831, -.4146]}
def v1(X, q): b = V1[q]; return sig(b[0] + b[1] * np.clip(col(X, 'v63'), -2.5, .5) + b[2] * np.clip(col(X, 'atr14'), -4.8, -2.3) + b[3] * np.clip(np.exp(col(X, 'volR')), .4, 2.2))
TASK = {'dn5_21': ('dn', .05, 21), 'dn10_63': ('dn', .10, 63), 'up10_63': ('up', .10, 63)}
def truth(X, q): k, p, h = TASK[q]; v = col(X, ('lo' if k == 'dn' else 'hi') + str(h)); return np.where(np.isfinite(v), (v <= -p) if k == 'dn' else (v >= p), np.nan)
def fit_dir(X, depth=3, it=100):
    y = col(X, 'y252'); ok = np.flatnonzero(np.isfinite(y))[::3]; F = np.nan_to_num(X[ok][:, [ix[c] for c in OWN]].astype(float), posinf=0, neginf=0); clip = np.percentile(F, [.5, 99.5], axis=0); F = np.clip(F, *clip); M = HistGradientBoostingClassifier(max_iter=it, max_depth=depth, learning_rate=.06, min_samples_leaf=800, l2_regularization=50, random_state=1).fit(F, y[ok] > 0); p = M.predict_proba(F)[:, 1]
    T = [[[int(n['feature_idx']), round(float(n['num_threshold']), 6), int(n['left']), int(n['right'])] if not n['is_leaf'] else [-1, round(float(n['value']), 6)] for n in t[0].nodes] for t in M._predictors]; return dict(vs=OWN, clip=clip.tolist(), base=float(np.ravel(M._baseline_prediction)[0]), trees=T, hi=float(np.percentile(p, 85)), lo=float(np.percentile(p, 15)))
def direction(X, P):
    F = design(X, P['vs'], np.array(P['clip'])); F = np.where(np.isfinite(F), F, 0); z = np.full(len(X), P['base'])
    for t in P['trees']:
        n = np.zeros(len(X), int); f = np.array([a[0] for a in t]); th = np.array([a[1] for a in t]); lf = np.array([a[2] if a[0] >= 0 else i for i, a in enumerate(t)]); rt = np.array([a[3] if a[0] >= 0 else i for i, a in enumerate(t)])
        for _ in range(8): g = f[n]; go = F[np.arange(len(X)), np.maximum(g, 0)] <= th[n]; n = np.where(g < 0, n, np.where(go, lf[n], rt[n]))
        z += th[n]
    return sig(z)
def wf_vol(X, yr, day, n):
    o = {q: np.full(len(X), np.nan) for q in [*TASK, 'l', 'u', 'nl', 'nu']}; days = np.unique(day)
    for Y in range(2006, 2019):
        te = yr == Y; a = np.searchsorted(days, (Y - 1900) * 10000); P = fit_vol(X[day <= days[a - 66]][::2], VS[n]); Z = X[te]
        for q in TASK: o[q][te] = touch(Z, P, *TASK[q])
        s = sigma(Z, P, 63); v = np.exp(col(Z, 'v63')) * .5; o['l'][te], o['u'][te], o['nl'][te], o['nu'][te] = s * P['band'][0], s * P['band'][2], v * P['naive'][0], v * P['naive'][1]
    return n, o
def ascore(y, l, u): return (u - l) + 2 / .3 * (np.maximum(l - y, 0) + np.maximum(y - u, 0))
if __name__ == '__main__':
    D = sys.argv[1]; X = np.load(f'{D}/tech_us_design.npy'); day = X[:, 1].astype(int); yr = 1900 + day // 10000
    if sys.argv[2] == 'wf':
        for n, o in Parallel(n_jobs=4)(delayed(wf_vol)(X, yr, day, n) for n in VS):
            r = []
            for q in TASK: t, p = truth(X, q), o[q]; k = np.isfinite(t) & np.isfinite(p); c = k & (abs(p - .5) >= .1); w = v1(X, q); c1 = k & (abs(w - .5) >= .1); r.append(f'{q} 브라이어 {((p-t)[k]**2).mean():.4f} (1차 {((w-t)[k]**2).mean():.4f}) 확신 {((p>.5)==t)[c].mean()*100:.1f} [{c.sum()/k.sum()*100:.0f}%] 한쪽답 {max(t[c].mean(),1-t[c].mean())*100:.1f} (1차 {((w>.5)==t)[c1].mean()*100:.1f})')
            y = np.log1p(col(X, 'y63')); k = np.isfinite(y) & np.isfinite(o['l']); r.append(f"범위 안 {((y>=o['l'])&(y<=o['u']))[k].mean()*100:.1f}% 점수 {ascore(y,o['l'],o['u'])[k].mean():.4f} 단순 {((y>=o['nl'])&(y<=o['nu']))[k].mean()*100:.1f}% {ascore(y,o['nl'],o['nu'])[k].mean():.4f}"); print(n, '\n   ' + '\n   '.join(r))
    else:
        P = dict(vol=fit_vol(X, VS[sys.argv[4]]), dir=fit_dir(X)); json.dump(P, open(sys.argv[3], 'w')); print('저장', os.path.getsize(sys.argv[3]))
