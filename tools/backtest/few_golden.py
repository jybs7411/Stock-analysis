# mod-four 가 백테스트와 같은 값을 내는지 볼 골든: 무작위 시장 종목의 봉과, 채점에 쓴 코드가 낸 지표·맞음·상태·신호. 사용: python few_golden.py <출력.json>
import sys, os, json, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chart_lib as Q; from few_panel import extra; from few_score import checks; from few_ship_lib import new
rg = np.random.default_rng(5); out = []
for s in range(8):
    n = 700; r = rg.normal(0, .02, n) + np.repeat(rg.normal(0, .003, n // 50), 50); c = np.round(50 * np.exp(np.cumsum(r)), 2); o = np.round(c * np.exp(rg.normal(0, .006, n)), 2); h = np.round(np.maximum(o, c) * (1 + abs(rg.normal(0, .006, n))), 2); l = np.round(np.minimum(o, c) * (1 - abs(rg.normal(0, .006, n))), 2); v = np.round(1e6 * np.exp(rg.normal(0, .5, n)))
    E, _ = extra(o, h, l, c, v); M = {k: a[None].astype(float) for k, a in E.items()}; C = c[None]; T = n; I = [int(i) for i in np.linspace(210, n - 1, 40)]; F = {f'{d}{m}': checks(M, C, m == 'break', d) for d in (1, -1) for m in ('break', 'bounce')}
    e = new((C < M['s200']) & (M['rsi'] > 70), np.isfinite(M['rsi']), 1, T)[0]; out.append(dict(c=c.tolist(), v=v.tolist(), i=I, val={k: [float(M[k][0, i]) for i in I] for k in ('s50', 's200', 'rsi', 'hist', 'hist1', 'vr')}, fit={k: [[bool(f[a][0, i]) for a in ('ma', 'rsi', 'macd', 'vol')] for i in I] for k, f in F.items()}, hot=[int(x) for x in np.flatnonzero(e)]))
json.dump(out, open(sys.argv[1], 'w')); print('종목', len(out), '신호', sum(len(x['hot']) for x in out))
