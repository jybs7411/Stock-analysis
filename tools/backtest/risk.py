# 위험 예측(설계 구간 워크포워드): 급락·큰 상승·먼저 닿는 쪽·변동성 순위
import os; os.environ['OMP_NUM_THREADS'] = '1'
import sys, json, warnings, numpy as np; warnings.filterwarnings('ignore')
from joblib import Parallel, delayed
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
D = sys.argv[1]; J = json.load(open(f'{D}/design.json')); C = J['cols']; X = np.fromfile(f'{D}/design.bin', dtype='f4').reshape(-1, len(C)); ix = {c: i for i, c in enumerate(C)}; col = lambda n: X[:, ix[n]]
k = X[:, 1].astype(int); cal = json.load(open(f'{D}/px/SPY.json'))['d']; yr = np.array([int(d[:4]) for d in cal])[k]
def med(v):  # 같은 날 종목들의 중앙값보다 큰가
    o = np.full(len(v), np.nan); s = np.argsort(k, kind='stable'); b = np.flatnonzero(np.diff(k[s])) + 1
    for g in np.split(s, b):
        z = v[g]; f = np.isfinite(z)
        if f.sum() > 20: o[g[f]] = z[f] > np.median(z[f])
    return o
def thr(v, t, s): return np.where(np.isfinite(v), (v <= t if s < 0 else v >= t).astype(float), np.nan)
T = {f'하락{int(-t*100)}%_{h}': (h, thr(col(f'lo{h}'), t, -1)) for h, t in ((21, -.05), (21, -.1), (63, -.1), (63, -.15), (63, -.2), (126, -.2))}
T |= {f'상승{int(t*100)}%_{h}': (h, thr(col(f'hi{h}'), t, 1)) for h, t in ((63, .1), (126, .2))}
T |= {f'변동성순위_{h}': (h, med(col(f'rv{h}'))) for h in (21, 63, 126)}
T |= {f'위먼저_{h}': (h, np.where(np.isfinite(col(f'ft{h}')) & (col(f'ft{h}') != 0), (col(f'ft{h}') > 0).astype(float), np.nan)) for h in (21, 63)}
V = {'vol': ['vol63', 'atr', 'volR'], 'vol+vix': ['vol63', 'atr', 'volR', 'vix', 'vixR', 'spyVol'], 'full': ['vol63', 'atr', 'volR', 'vix', 'vixR', 'spyVol', 'spyHi52', 'd200', 'hi52', 'm1']}
def feat(n):
    F = X[:, [ix[c] for c in V[n]]].copy()
    for i, c in enumerate(V[n]):
        if c in ('vol63', 'atr', 'vix', 'spyVol'): F[:, i] = np.log(np.maximum(F[:, i], 1e-4))
    return F
def run(tn, vn):
    h, t = T[tn]; ok = np.isfinite(t); F = feat(vn); P = np.full(len(t), np.nan); B = P.copy()
    for Y in range(2006, 2019):
        te = ok & (yr == Y)
        if not te.any(): continue
        tr = np.flatnonzero(ok & (k + h < k[te].min())); B[te] = t[tr].mean(); tr = tr[::3]; lo, hi = np.percentile(F[tr], [.5, 99.5], axis=0); a = np.clip(F[tr], lo, hi); m, s = a.mean(0), a.std(0)
        P[te] = LogisticRegression(C=300 / len(tr)).fit((a - m) / s, t[tr]).predict_proba((np.clip(F[te], lo, hi) - m) / s)[:, 1]
    q = np.isfinite(P); p, u, b = P[q], t[q], B[q]; o = np.argsort(-p); n = len(p); call = np.abs(p - .5) >= .1
    dec = ' '.join(f'{p[o[a:b_]].mean()*100:.0f}→{u[o[a:b_]].mean()*100:.0f}' for a, b_ in [(i * n // 5, (i + 1) * n // 5) for i in range(5)])
    acc = ((p > .5) == u); return f'{tn:12s} {vn:8s} 기준 {u.mean()*100:.1f} AUC {roc_auc_score(u, p):.3f} 스킬 {(1-((p-u)**2).mean()/((b-u)**2).mean())*100:+.1f}% 정확도 {acc.mean()*100:.1f}(항상한쪽 {max(u.mean(),1-u.mean())*100:.1f}) 확신시 {acc[call].mean()*100:.1f}({call.mean()*100:.0f}%) | 5분위 예상→실제 {dec}'
for r in Parallel(n_jobs=10)(delayed(run)(a, b) for a in T for b in V): print(r)
