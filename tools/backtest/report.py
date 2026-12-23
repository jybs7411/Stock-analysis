# 검증 보고: 엔진 출력(dump)을 규약(ADVISOR_PROTOCOL.md)대로 채점한다. 사용: python report.py <데이터> <이름> [--json 저장경로]
import sys, json, numpy as np
from scipy import stats
D, name = sys.argv[1], sys.argv[2]; J = json.load(open(f'{D}/{name}.json')); C = J['cols']; X = np.fromfile(f'{D}/{name}.bin', dtype='f4').reshape(-1, len(C)); c = lambda n: X[:, C.index(n)].astype(float)
k = X[:, 1].astype(int); cal = json.load(open(f'{D}/px/SPY.json'))['d']; yr = np.array([int(d[:4]) for d in cal])[k]; N = k.max() + 1; out = {}
day = lambda v, m: (np.bincount(k[m], v[m], N) / np.maximum(np.bincount(k[m], minlength=N), 1))
def ci(v, m, block):  # 날짜 블록 부트스트랩 95%
    b = (k[m] - k.min()) // block; a, n = np.bincount(b, v[m]), np.bincount(b); r = np.random.default_rng(7); I = r.integers(0, len(a), (1000, len(a))); q = a[I].sum(1) / np.maximum(n[I].sum(1), 1); return [round(float(x) * 100, 1) for x in np.percentile(q, [2.5, 97.5])]
P = lambda x: round(float(x) * 100, 1)
def yearly(v, m):  # 진입 연도별 평균의 평균 ± 95% t구간
    Y = np.array([v[m & (yr == y)].mean() * 100 for y in np.unique(yr[m]) if (m & (yr == y)).sum() > 100]); return [round(float(Y.mean()), 1), round(float(Y.std(ddof=1) / len(Y) ** .5 * stats.t.ppf(.975, len(Y) - 1)), 1) if len(Y) > 2 else None, len(Y)]
def line(v, m, ok, h, tag):
    d = day(v, ok)[k]; q = dict(n=int(m.sum()), share=P(m.sum() / ok.sum()), hit=P(v[m].mean()), base=P(d[m].mean()), lift=P((v - d)[m].mean()), ci=ci(v - d, m, max(h, 21)), hitCi=ci(v, m, max(h, 21))); Y = np.array([(v - d)[m & (yr == y)].mean() * 100 for y in np.unique(yr[m]) if (m & (yr == y)).sum() > 100]); e = Y.std(ddof=1) / len(Y) ** .5 * stats.t.ppf(.975, len(Y) - 1) if len(Y) > 2 else None; q['yMean'], q['yErr'] = round(float(Y.mean()), 1) if len(Y) else None, None if e is None else round(float(e), 1); q['years'] = f'{sum(x > 0 for x in Y)}/{len(Y)}'
    print(f"  {tag:22s} 비중 {q['share']:5.1f}%  적중 {q['hit']:.1f} {q['hitCi']}  같은날 기준 {q['base']:.1f}  차이 {q['lift']:+.1f} {q['ci']}  연평균 {q['yMean']}±{q['yErr']}  이긴 해 {q['years']}"); return q
pu = c('pu252'); good, poor = pu >= .72, pu < .63; pr = c('pr_dn10_63'); hiR, loR = pr >= .45, pr <= .25
for h in (63, 126, 252):
    y, s = c(f'y{h}'), c(f's{h}'); ok = np.isfinite(y) & np.isfinite(s); up, bt = (y > 0).astype(float), (y > s).astype(float); print(f'[방향 {h}일] 표본 {ok.sum()}  전체 오름 {P(up[ok].mean())}  SPY이김 {P(bt[ok].mean())}  SPY 자체 오름 {P((s[ok]>0).mean())}')
    o = out[f'h{h}'] = {'n': int(ok.sum()), 'up': P(up[ok].mean()), 'beat': P(bt[ok].mean())}
    for t, m in (('calm', good), ('mid', ~good & ~poor), ('wild', poor)): o[t] = line(up, ok & m, ok, h, f'{t} 오름'); o[t]['beat'] = line(bt, ok & m, ok, h, f'{t} SPY이김')['hit']; o[t]['avg'] = P(y[ok & m].mean()); o[t]['spyUp'] = P((s[ok & m] > 0).mean()); o[t]['byYear'] = {int(a): P(up[ok & m & (yr == a)].mean()) for a in np.unique(yr[ok & m])}; o[t]['p5'] = P(np.percentile(y[ok & m], 5)); print(f"     평균수익 {o[t]['avg']}  하위5% {o[t]['p5']}  같은날 SPY 오름 {o[t]['spyUp']}  해마다 {o[t]['byYear']}")
    p = c(f'pu{h}')[ok]; u = up[ok]; print('  예상→실제', ' '.join(f'{P(p[z].mean())}→{P(u[z].mean())}' for z in np.array_split(np.argsort(p), 5)))
    for rg, z in (('시장 상승추세', c('spyD200') > 0), ('시장 하락추세', c('spyD200') <= 0)): 
        if (ok & good & z).sum() > 300: o['calm_' + ('up' if '상승' in rg else 'down')] = line(up, ok & good & z, ok & z, h, 'calm·' + rg)
for q in [x[3:] for x in C if x.startswith('pr_')]:
    d, h = q.split('_'); h = int(h); th = int(d[2:]) / 100; v = c(('lo' if d[:2] == 'dn' else 'hi') + str(h)); ok = np.isfinite(v); t = (v <= -th if d[:2] == 'dn' else v >= th).astype(float); p = c('pr_' + q); z = [a for a in np.array_split(np.flatnonzero(ok)[np.argsort(p[ok])], 5)]; o = np.argsort(p[ok]); r = np.empty(len(o)); r[o] = np.arange(len(o)); tt = t[ok]; auc = (r[tt == 1].mean() - (tt.sum() - 1) / 2) / (len(tt) - tt.sum()); b = tt.mean()
    call = ok & ((p >= .6) | (p <= .4)); acc = ((p > .5) == (t > .5)); out[q] = dict(base=P(b), gapYear=yearly((acc.astype(float) - (1 - t)), call), auc=round(float(auc), 3), skill=P(1 - ((p[ok] - tt) ** 2).mean() / ((b - tt) ** 2).mean()), acc=P(acc[ok].mean()), always=P(max(b, 1 - b)), accCall=P(acc[call].mean()), noCall=P(1 - t[call].mean()), accYear={int(a): P(acc[call & (yr == a)].mean()) for a in np.unique(yr[call])}, realYear={int(a): [P(p[ok & (yr == a)].mean()), P(t[ok & (yr == a)].mean())] for a in np.unique(yr[ok])}, callShare=P(call.sum() / ok.sum()), bins=[[P(p[a].mean()), P(t[a].mean())] for a in z])
    print(f'[위험 {q}] {out[q]}')
v = c('lo63'); ok = np.isfinite(v); t = (v <= -.1).astype(float)
for n, m in (('high', hiR), ('low', loR)): out['risk_' + n] = line(t, ok & m, ok, 63, f'위험 {n}: −10% 닿음')
L = {}
for x in [q for q in C if q.startswith('L_')]:
    for s in (1, -1):
        for h in (63, 252):
            y, z = c(f'y{h}'), c(f's{h}'); ok = np.isfinite(y) & np.isfinite(z); m = ok & (c(x) == s)
            if m.sum() > 1000: L[f'{x[2:]}|{s}|{h}'] = line((y > 0).astype(float), m, ok, h, f'{x[2:]} {s:+d} {h}일') | {'beat': P((y > z)[m].mean())}
out['lens'] = L
if '--json' in sys.argv: json.dump(out, open(sys.argv[sys.argv.index('--json') + 1], 'w', encoding='utf8'), ensure_ascii=False, indent=1, allow_nan=False)
