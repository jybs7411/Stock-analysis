# 조건별 방향 적중률: 같은 날 표본의 기준선 대비, 해마다 얼마나 자주 이겼는지까지
import sys, json, numpy as np
D, name = sys.argv[1], sys.argv[2]; J = json.load(open(f'{D}/{name}.json')); C = J['cols']; X = np.fromfile(f'{D}/{name}.bin', dtype='f4').reshape(-1, len(C)); ix = {c: i for i, c in enumerate(C)}; c = lambda n: X[:, ix[n]]
Fu = np.load(f'{D}/{name}_fund.npy'); FN = json.load(open(f'{D}/fund_names.json')); f = lambda n: Fu[:, FN.index(n)]
k = X[:, 1].astype(int); S = json.load(open(f'{D}/px/SPY.json')); yr = np.array([int(d[:4]) for d in S['d']])[k]
lr = np.diff(np.log(S['c']), prepend=np.nan) ** 2; lr[0] = 0; cs = np.cumsum(lr); sv = np.sqrt((cs[k] - cs[k - 63]) / 63 * 252); rv = c('vol63') / sv
def rank(v):
    o = np.full(len(v), np.nan); s = np.argsort(k, kind='stable')
    for g in np.split(s, np.flatnonzero(np.diff(k[s])) + 1):
        z = np.isfinite(v[g]); n = z.sum()
        if n > 20: q = g[z]; o[q[np.argsort(v[q])]] = (np.arange(n) + .5) / n
    return o
R = {n: rank(f(n)) for n in FN}; rr = rank(rv); hasF = np.isfinite(f('roe'))
val = np.nanmean([R['ey'], R['fcfy'], R['sy']], 0); qual = np.nanmean([R['roa'], R['npm'], R['roe'], 1 - R['accr']], 0); gb = np.nanmean([R['ey'], R['roa']], 0)
K = {'저변동(순위 하위30)': rr < .3, '저변동 비율<1.3': rv < 1.3, '고변동 비율>2.5': rv > 2.5, '고변동(상위20)': rr > .8, '저변동+200일선위': (rv < 1.3) & (c('d200') > 0), '저변동+추세12m': (rv < 1.3) & (c('m12_1') > 0), '저변동+연고점근처': (rv < 1.3) & (c('hi52') > -.07), '저변동+200일선아래': (rv < 1.3) & (c('d200') < 0),
 'RSI2<10+200위': c('L_connors') > 0, '공포(VIX30·-20%)': c('L_templeton') > 0, '모멘텀상위20': rank(c('m12_1')) > .8, '모멘텀하위20': rank(c('m12_1')) < .2,
 'F그룹 전체': hasF, '가치 상위20': val > .75, '품질 상위': qual > .75, '품질 하위': qual < .25, '그린블라트 상위': gb > .75, '그린블라트 하위': gb < .25, '가치+품질': (val > .6) & (qual > .6), 'FCF수익률 상위20': R['fcfy'] > .8, '피오트로스키≥6': f('fscore') >= 6, '피오트로스키≤2': hasF & (f('fscore') <= 2), '주식수 감소>3%': f('dil') < -.03, '주식수 증가>3%': f('dil') > .03,
 '흑자·저부채·저변동': (f('roe') > .12) & (f('de') < 1) & (rv < 1.4), '품질+저변동+추세': (qual > .6) & (rv < 1.5) & (c('d200') > 0), '적자': f('ey') < 0, '비쌈(PER>45)': (f('ey') > 0) & (f('ey') < 1 / 45)}
for h in (63, 126, 252):
    y, s = c(f'y{h}'), c(f's{h}'); ok = np.isfinite(y); up = (y > 0).astype(float); bt = (y > s).astype(float)
    def dm(v, m):  # 날짜별 평균
        a = np.bincount(k[m], v[m], minlength=k.max() + 1); n = np.bincount(k[m], minlength=k.max() + 1); return a / np.maximum(n, 1)
    B0 = {False: (dm(up, ok), dm(bt, ok), dm(y, ok)), True: None}; B0[True] = (dm(up, ok & hasF), dm(bt, ok & hasF), dm(y, ok & hasF)); print(f'== {h}일')
    for n, m in K.items():
        m = ok & m; F = list(K).index(n) >= list(K).index('F그룹 전체'); u0, b0, y0 = B0[F]
        if m.sum() < 500: continue
        U = np.array([(up[m & (yr == Y)].mean() - u0[k[m & (yr == Y)]].mean(), bt[m & (yr == Y)].mean() - b0[k[m & (yr == Y)]].mean()) for Y in np.unique(yr[m]) if (m & (yr == Y)).sum() > 50])
        print(f'{n:14s} {m.sum()/(ok&hasF if F else ok).sum()*100:5.1f}% 오름 {up[m].mean()*100:.1f} (같은날 기준 {u0[k[m]].mean()*100:.1f}, {(up[m].mean()-u0[k[m]].mean())*100:+.1f}, 해 {(U[:,0]>0).sum()}/{len(U)}) SPY이김 {bt[m].mean()*100:.1f} ({(bt[m].mean()-b0[k[m]].mean())*100:+.1f}, 해 {(U[:,1]>0).sum()}/{len(U)}) 평균수익차 {(y[m]-y0[k[m]]).mean()*100:+.2f}')
