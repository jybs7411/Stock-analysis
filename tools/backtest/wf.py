# 설계 구간 워크포워드: 해마다 그 전 자료로만 맞추고(예측 기간만큼 비움) 그 해를 예측한다. 여러 변형을 같은 자로 비교.
import os; os.environ['OMP_NUM_THREADS'] = '1'
import sys, json, warnings, numpy as np; warnings.filterwarnings('ignore')
from joblib import Parallel, delayed
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier
D = sys.argv[1]; J = json.load(open(f'{D}/design.json')); C = J['cols']; X = np.fromfile(f'{D}/design.bin', dtype='f4').reshape(-1, len(C)); ix = {c: i for i, c in enumerate(C)}
k = X[:, 1].astype(int); cal = json.load(open(f'{D}/px/SPY.json'))['d']; yr = np.array([int(cal[i][:4]) for i in range(len(cal))])[k]
col = lambda n: X[:, ix[n]]
V = {
 'trend': ['d200', 'x50_200', 'slope200', 'm12_1', 'hi52'],
 'risk': ['vol63', 'atr', 'volR'],
 'stock': ['d200', 'slope200', 'm12_1', 'hi52', 'vol63', 'volR', 'rsi2', 'm1', 'rs12'],
 'macro': ['spyD200', 'spyM12', 'spyHi52', 'vix', 'vixR', 'term'],
}
V['risk+macro'] = V['risk'] + V['macro']; V['all'] = V['stock'] + V['macro']; V['lens'] = [c for c in C if c.startswith('L_')]; V['lens+macro'] = V['lens'] + V['macro']
def Z(tr, te):
    lo, hi = np.percentile(tr, [1, 99], axis=0); a = np.clip(tr, lo, hi); m, s = a.mean(0), a.std(0) + 1e-9; return (a - m) / s, (np.clip(te, lo, hi) - m) / s
def run(h, name, target, kind):
    y, s = col(f'y{h}'), col(f's{h}'); ok = np.isfinite(y) & np.isfinite(s); t = (y > 0) if target == 'up' else (y > s); F = X[:, [ix[c] for c in V[name]]]; P = np.full(len(y), np.nan); B = P.copy()
    for Y in range(2006, 2019):
        te = ok & (yr == Y)
        if not te.any(): continue
        tr = np.flatnonzero(ok & (k + h < k[te].min())); B[te] = t[tr].mean(); tr = tr[::3]; a, b = Z(F[tr], F[te])
        m = LogisticRegression(C=100 / len(tr), max_iter=200) if kind == 'lr' else HistGradientBoostingClassifier(max_depth=3, max_iter=60, learning_rate=.05, min_samples_leaf=2000)
        P[te] = m.fit(a, t[tr]).predict_proba(b)[:, 1]
    q = np.isfinite(P); p, u, b = P[q], t[q], B[q]; sk = 1 - ((p - u) ** 2).mean() / ((b - u) ** 2).mean(); r = [f'{target:4s} {h:3d} {name:11s} {kind:3s} 기준 {u.mean()*100:.1f} 스킬 {sk*100:+.2f}%']
    o = np.argsort(-p); n = len(p); r.append('상위10/30 %.1f/%.1f 하위30/10 %.1f/%.1f' % tuple(u[z].mean() * 100 for z in (o[:n//10], o[:n*3//10], o[-n*3//10:], o[-n//10:])))
    for c in (.6, .65, .7, .75): z = p >= c; r.append(f'≥{c}: {u[z].mean()*100:.1f}({z.mean()*100:.0f}%)' if z.sum() > 300 else f'≥{c}: -')
    return ' | '.join(r)
jobs = [(h, n, tg, 'lr') for tg in ('up', 'beat') for h in (21, 63, 126, 252) for n in V] + [(h, 'all', tg, 'gb') for tg in ('up', 'beat') for h in (63, 252)]
for r in Parallel(n_jobs=12)(delayed(run)(*j) for j in jobs): print(r)
print('시험한 변형', len(jobs))
