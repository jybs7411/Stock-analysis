# 기술적 지표만으로 방향(오를지) 예측: 미국 2000~2018 연도별 워크포워드. 선형식 / 나무 모델 비교. 사용: python tech_dir.py <데이터>
import os; os.environ['OMP_NUM_THREADS'] = '1'
import sys, warnings, numpy as np; warnings.filterwarnings('ignore'); from joblib import Parallel, delayed; from scipy import stats
from sklearn.linear_model import LogisticRegression; from sklearn.ensemble import HistGradientBoostingClassifier; sys.path.insert(0, os.path.dirname(__file__)); from tech_panel import COLS, DIRF
D = sys.argv[1]; X = np.load(f'{D}/tech_us_design.npy'); ix = {c: i for i, c in enumerate(COLS)}; day = X[:, 1].astype(int); yr = 1900 + day // 10000; G = np.unique(day, return_inverse=True)[1]
OWN = [f for f in DIRF if not f.startswith('m') or f in ('mom', 'macd', 'macdh', 'mfi')]; SETS = {'전체': DIRF, '종목만': OWN, '추세': ['mom', 'd50', 'd200', 's200', 'macd', 'adx', 'di', 'hi52', 'rs252'], '되돌림': ['r5', 'r21', 'rsi2', 'rsi14', 'bbp', 'stoch', 'mfi', 'd20'], '거래량': ['mfi', 'obv', 'vr5', 'upv', 'r21'], '변동성': ['lv63', 'rvol', 'volR', 'bbw']}
def dm(v, ok): return (np.bincount(G[ok], v[ok], G.max() + 1) / np.maximum(np.bincount(G[ok], minlength=G.max() + 1), 1))[G]
def yearly(v, m): Y = np.array([v[m & (yr == y)].mean() * 100 for y in np.unique(yr[m]) if (m & (yr == y)).sum() > 100]); return f'{Y.mean():+.1f}±{Y.std(ddof=1)/len(Y)**.5*stats.t.ppf(.975,len(Y)-1):.1f} ({(Y>0).sum()}/{len(Y)})' if len(Y) > 2 else '-'
def run(h, sn, kind):
    y = X[:, ix[f'y{h}']]; ok = np.isfinite(y); t = (y > 0).astype(float); F = np.nan_to_num(X[:, [ix[c] for c in SETS[sn]]], posinf=0, neginf=0); P = np.full(len(y), np.nan); T = P.copy(); L = P.copy(); days = np.unique(day); gap = {d: days[max(0, np.searchsorted(days, d) - h - 3)] for d in [days[np.searchsorted(days, 19000000 * 0 + (Y - 1900) * 10000)] for Y in range(2006, 2019)]}
    for Y in range(2006, 2019):
        te = ok & (yr == Y)
        if not te.any(): continue
        tr = np.flatnonzero(ok & (day <= gap[days[np.searchsorted(days, (Y - 1900) * 10000)]]))[::3]; lo, hi = np.percentile(F[tr], [.5, 99.5], axis=0); a = np.clip(F[tr], lo, hi); m, s = a.mean(0), a.std(0) + 1e-9
        M = LogisticRegression(C=.01).fit((a - m) / s, t[tr]) if kind == '선형' else HistGradientBoostingClassifier(max_iter=120, max_depth=4, learning_rate=.05, min_samples_leaf=800, l2_regularization=50, random_state=1).fit((a - m) / s, t[tr])
        P[te] = M.predict_proba((np.clip(F[te], lo, hi) - m) / s)[:, 1]; q = M.predict_proba((a - m) / s)[:, 1]; T[te] = np.percentile(q, 85); L[te] = np.percentile(q, 15)
    k = np.isfinite(P); d = t - dm(t, k); r = []
    for n, m in (('오름신호', k & (P >= T)), ('내림신호', k & (P <= L))): r.append(f'{n} {m.sum()/k.sum()*100:4.1f}% 적중 {(t[m].mean() if n[0]=="오" else 1-t[m].mean())*100:.1f} (같은날 {(dm(t,k)[m].mean() if n[0]=="오" else 1-dm(t,k)[m].mean())*100:.1f}) 차이 {yearly(d, m)}')
    pr = P - dm(np.where(k, P, 0), k); a = np.array([t[k & (pr >= np.percentile(pr[k], 80))].mean(), t[k & (pr <= np.percentile(pr[k], 20))].mean()]) * 100
    return f'{h:3d}일 {sn:4s} {kind} 기준 {t[k].mean()*100:.1f} 전체정확도 {((P>.5)==t)[k].mean()*100:.1f} | ' + ' | '.join(r) + f' | 같은날 상위20% {a[0]:.1f} 하위20% {a[1]:.1f}'
for r in Parallel(n_jobs=10)(delayed(run)(h, s, k) for h in (21, 63, 252) for s in SETS for k in ('선형', '나무')): print(r)
