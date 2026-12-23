# 재무 기반 의견(버핏·그레이엄·그린블라트)과 '우량+안정' 조합을 채점한다. 먼저 fund.py 를 돌려야 한다. 기준은 엔진 lenses() 와 같다.
# 자료는 지금 S&P 500 에 있는 회사만(SEC 재무 자료의 한계) → 절대 비율은 부풀려져 있고, '같은 날 같은 자료의 전체'와의 차이만 의미가 있다.
import sys, json, numpy as np
from scipy import stats
D, name = sys.argv[1:3]; J = json.load(open(f'{D}/{name}.json')); C = J['cols']; X = np.fromfile(f'{D}/{name}.bin', dtype='f4').reshape(-1, len(C)).astype(float); c = lambda n: X[:, C.index(n)]
F = np.load(f'{D}/{name}_fund.npy').astype(float); N = json.load(open(f'{D}/fund_names.json')); f = lambda n: F[:, N.index(n)]; cal = json.load(open(f'{D}/px/SPY.json'))['d']; k = c('k').astype(int); yr = np.array([int(d[:4]) for d in cal])[k]
np.seterr(all='ignore'); pe, pb = 1 / f('ey'), 1 / f('by'); roe, de, roa = f('roe') * 100, f('de') * 100, f('roa') * 100; have = np.isfinite(roe) & np.isfinite(de)
S = {'buffett +1': (roe >= 15) & (de < 100), 'buffett -1': (roe < 5) | (de > 300), 'graham +1': (pe > 0) & (pe <= 15) & (pe * pb <= 22.5), 'graham -1': pe > 40, 'greenblatt +1': (f('ey') >= .06) & (roa >= 8), 'greenblatt -1': (f('ey') < .025) | (roa < 1), 'quality+calm': (roe >= 15) & (de < 100) & (c('pu252') >= .72), 'calm만': c('pu252') >= .72}
out = {}
for h in (63, 252):
    y, s = c(f'y{h}'), c(f's{h}'); ok = have & np.isfinite(y) & np.isfinite(s); up, bt = (y > 0) * 1., (y > s) * 1.; n = k.max() + 1; day = lambda v: (np.bincount(k[ok], v[ok], n) / np.maximum(np.bincount(k[ok], minlength=n), 1))[k]; du, db = day(up), day(bt); print(f'[{h}일] {ok.sum()}행 {yr[ok].min()}~{yr[ok].max()} 오름 {up[ok].mean()*100:.1f} SPY이김 {bt[ok].mean()*100:.1f}')
    for q, m in S.items():
        m = m & ok
        if m.sum() < 500: continue
        Y = [((up - du)[m & (yr == a)].mean() * 100, (bt - db)[m & (yr == a)].mean() * 100) for a in np.unique(yr[m]) if (m & (yr == a)).sum() > 50]; A = np.array(Y); t = lambda v: v.std(ddof=1) / len(v) ** .5 * stats.t.ppf(.975, len(v) - 1)
        o = out[f'{q}|{h}'] = dict(share=m.sum() / ok.sum() * 100, up=up[m].mean() * 100, upLift=(up - du)[m].mean() * 100, upY=A[:, 0].mean(), upE=t(A[:, 0]), beat=bt[m].mean() * 100, beatLift=(bt - db)[m].mean() * 100, bY=A[:, 1].mean(), bE=t(A[:, 1]), yrs=f'{(A[:,0]>0).sum()}/{len(A)}'); o = {a: b if isinstance(b, str) else round(float(b), 1) for a, b in o.items()}; out[f'{q}|{h}'] = o
        print(f"  {q:14s} 비중 {o['share']:5.1f} 오름 {o['up']} (차이 {o['upLift']:+}, 연평균 {o['upY']:+}±{o['upE']}, {o['yrs']}) SPY이김 {o['beat']} ({o['beatLift']:+}, {o['bY']:+}±{o['bE']})")
if '--json' in sys.argv: json.dump(out, open(sys.argv[-1], 'w'), indent=1)
