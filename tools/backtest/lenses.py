# 렌즈(유명 기법)별 설계 구간 성적: 적중률은 같은 표본의 기준선과 나란히
import sys, json, numpy as np
D, name = sys.argv[1], sys.argv[2]
J = json.load(open(f'{D}/{name}.json')); C = J['cols']; X = np.fromfile(f'{D}/{name}.bin', dtype='f4').reshape(-1, len(C)); ix = {c: i for i, c in enumerate(C)}
k = X[:, 1].astype(int)
def boot(num, den, block, n=400, seed=1):
    # 날짜별 합계를 block 거래일씩 묶어 재표집 → 비율의 95% 구간
    b = (k_ - k_.min()) // block; a = np.bincount(b, num); d = np.bincount(b, den); r = np.random.default_rng(seed); m = len(a); I = r.integers(0, m, (n, m)); q = a[I].sum(1) / np.maximum(d[I].sum(1), 1); return np.percentile(q, [2.5, 97.5])
for h in (21, 63, 126, 252):
    y = X[:, ix[f'y{h}']]; s = X[:, ix[f's{h}']]; ok = np.isfinite(y) & np.isfinite(s); up = y > 0; bt = y > s
    print(f'== {h}일  표본 {ok.sum()}  기준선 오름 {up[ok].mean()*100:.1f}  SPY이김 {bt[ok].mean()*100:.1f}  평균초과 {(y-s)[ok].mean()*100:.2f}')
    for c in C:
        if not c.startswith('L_'): continue
        for v in (1, -1):
            m = ok & (X[:, ix[c]] == v)
            if m.sum() < 500: continue
            k_ = k[m]; lo, hi = boot(bt[m].astype(float), np.ones(m.sum()), max(h, 21))
            print(f'  {c[2:]:10s} {v:+d} 비율 {m.sum()/ok.sum()*100:5.1f}%  오름 {up[m].mean()*100:.1f}  SPY이김 {bt[m].mean()*100:.1f} [{lo*100:.1f}~{hi*100:.1f}]  평균초과 {(y-s)[m].mean()*100:.2f}')
