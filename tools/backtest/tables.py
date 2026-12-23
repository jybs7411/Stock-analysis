# 화면에 싣는 '실제로 그랬던 비율' 표를 만든다. 묶음·문턱값은 엔진 그대로이고 VIX 16·25 구간은 봉인 구간을 연 뒤에 나눈 참고용 구분이다. 사용: python tables.py <데이터> <이름>
import sys, json, numpy as np
D, name = sys.argv[1:3]; J = json.load(open(f'{D}/{name}.json')); C = J['cols']; X = np.fromfile(f'{D}/{name}.bin', dtype='f4').reshape(-1, len(C)); c = lambda n: X[:, C.index(n)].astype(float); k = c('k').astype(int); cal = json.load(open(f'{D}/px/SPY.json'))['d']; yr = np.array([int(d[:4]) for d in cal])[k]
P = lambda v: round(float(v.mean()) * 100, 1) if len(v) else None
def grp(t, ok, m): y = [P(t[ok & m & (yr == a)]) for a in np.unique(yr[ok & m]) if (ok & m & (yr == a)).sum() > 200]; return dict(n=int((ok & m).sum()), hit=P(t[ok & m]), lo=min(y), hi=max(y)) if y else None
R = {'전체': yr > 0, 'SPY 200일선 위': c('spyD200') > 0, 'SPY 200일선 아래': c('spyD200') <= 0, 'VIX<16': c('vix') < 16, 'VIX16~25': (c('vix') >= 16) & (c('vix') < 25), 'VIX25+': c('vix') >= 25}
def tiers(q, v, hit, hi, lo):
    ok = np.isfinite(v); t = hit(v); p = c(q); print(f'== {q} 문턱 {lo}/{hi}')
    for r, z in R.items(): print(f'  {r:16s} 전체 {P(t[ok & z])}  높음 {grp(t, ok & z, p >= hi)}  보통 {grp(t, ok & z, (p < hi) & (p > lo))}  낮음 {grp(t, ok & z, p <= lo)}')
tiers('pr_dn10_63', c('lo63'), lambda v: v <= -.1, .45, .25); tiers('pr_dn5_21', c('lo21'), lambda v: v <= -.05, .6, .4); tiers('pr_up10_63', c('hi63'), lambda v: v >= .1, .6, .4)
y, s = c('y252'), c('s252'); ok = np.isfinite(y) & np.isfinite(s); p = c('pu252')
for r, z in R.items(): print(f'[12개월] {r:16s} 전체 {P(y[ok & z] > 0)} ' + ' '.join(f'{n} {P(y[ok & z & m] > 0)}' for n, m in (('안정', p >= .72), ('보통', (p < .72) & (p >= .63)), ('출렁', p < .63))) + f' SPY {P(s[ok & z] > 0)}')
