# 상대 변동성 중심의 방향 모델 비교(설계 구간 워크포워드, 2차)
import os; os.environ['OMP_NUM_THREADS'] = '1'
import sys, json, numpy as np
from joblib import Parallel, delayed
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
D = sys.argv[1]; J = json.load(open(f'{D}/design.json')); C = J['cols']; X = np.fromfile(f'{D}/design.bin', dtype='f4').reshape(-1, len(C)); ix = {c: i for i, c in enumerate(C)}
k = X[:, 1].astype(int); cal = json.load(open(f'{D}/px/SPY.json'))['d']; yr = np.array([int(d[:4]) for d in cal])[k]
V = {'rvol': ['rvol'], 'rvol+추세': ['rvol', 'd200', 'm12_1'], 'rvol+고점': ['rvol', 'hi52'], 'rvol+공포': ['rvol', 'L_templeton'], 'rvol+시장낙폭': ['rvol', 'spyHi52'], 'rvol+눌림': ['rvol', 'L_connors']}
def run(h, n):
    y = X[:, ix[f'y{h}']]; ok = np.isfinite(y); t = y > 0; F = X[:, [ix[c] for c in V[n]]]; P = np.full(len(y), np.nan); B = P.copy(); U = P.copy()
    d = np.bincount(k[ok], t[ok], minlength=k.max() + 1) / np.maximum(np.bincount(k[ok], minlength=k.max() + 1), 1)
    for Y in range(2006, 2019):
        te = ok & (yr == Y)
        if not te.any(): continue
        tr = np.flatnonzero(ok & (k + h < k[te].min()))[::3]; B[te] = t[tr].mean(); m, s = F[tr].mean(0), F[tr].std(0); P[te] = LogisticRegression(C=300 / len(tr)).fit((F[tr] - m) / s, t[tr]).predict_proba((F[te] - m) / s)[:, 1]
    q = np.isfinite(P); p, u, b, dd = P[q], t[q], B[q], d[k[q]]; r = [f'{h:3d} {n:9s} 기준 {u.mean()*100:.1f} AUC {roc_auc_score(u, p):.3f} 스킬 {(1-((p-u)**2).mean()/((b-u)**2).mean())*100:+.2f}%']
    for c in (.5, .55, .6, .65, .7, .75, .8): z = (p >= c) & (p < c + .05); r.append(f'{int(c*100)}~: {u[z].mean()*100:.0f}/{dd[z].mean()*100:.0f}({z.mean()*100:.0f}%)' if z.sum() > 500 else f'{int(c*100)}~: -')
    return ' | '.join(r)
print('확률 구간: 실제 오른 비율/같은 날 전체 비율(표본 비중)')
for r in Parallel(n_jobs=10)(delayed(run)(h, n) for h in (63, 126, 252) for n in V): print(r)
