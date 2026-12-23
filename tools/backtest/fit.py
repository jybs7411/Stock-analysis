# 설계 구간(2000~2018)만으로 계수를 맞춰 index.html 의 mod-advisor CFG 에 써넣는다. 봉인 구간 파일은 읽지 않는다.
import sys, json, re, os, numpy as np
from sklearn.linear_model import LogisticRegression
D = sys.argv[1]; J = json.load(open(f'{D}/design.json')); C = J['cols']; X = np.fromfile(f'{D}/design.bin', dtype='f4').reshape(-1, len(C)); c = lambda n: X[:, C.index(n)].astype(float)
def lr(F, t):
    ok = np.isfinite(t); F, t = F[ok], t[ok] > 0; m, s = F.mean(0), F.std(0); w = LogisticRegression(C=300 / len(t)).fit((F - m) / s, t); b = w.coef_[0] / s; return [round(float(w.intercept_[0] - (b * m).sum()), 4)] + [round(float(q), 4) for q in b]
R = np.clip(c('rvol'), -.5, 1.8)[:, None]; K = np.c_[np.clip(np.log(c('vol')), -2.5, .5), np.clip(np.log(c('atr')), -4.8, -2.3), np.clip(c('volR'), .4, 2.2)]
nan = lambda v, z: np.where(np.isfinite(v), z.astype(float), np.nan)
up = {str(h): lr(R, nan(c(f'y{h}'), c(f'y{h}') > 0)) for h in (63, 126, 252)}
risk = {f'dn{p}_{h}': lr(K, nan(c(f'lo{h}'), c(f'lo{h}') <= -p / 100)) for p, h in ((5, 21), (10, 21), (10, 63), (20, 63), (20, 126))} | {f'up{p}_{h}': lr(K, nan(c(f'hi{h}'), c(f'hi{h}') >= p / 100)) for p, h in ((10, 63), (20, 126))}
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'index.html'); s = open(p, encoding='utf8').read(); js = lambda d: json.dumps(d).replace('"', "'") if False else '{ ' + ', '.join(f"{k if not k[0].isdigit() else k}: [{', '.join(map(str, v))}]" for k, v in d.items()) + ' }'
s = re.sub(r'/\*UP\*/.*?/\*/UP\*/', lambda _: '/*UP*/' + js(up) + '/*/UP*/', s); s = re.sub(r'/\*RISK\*/.*?/\*/RISK\*/', lambda _: '/*RISK*/' + js(risk) + '/*/RISK*/', s); open(p, 'w', encoding='utf8', newline='\n').write(s); print(up); print(risk)
