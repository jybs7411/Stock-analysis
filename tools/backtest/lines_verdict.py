# 4차 판정. 사용: python lines_verdict.py <고르는 결과.json> [us_dev KR JP EU US_OLD 순서로 확인 결과.json]
# 드문 모양은 30번이 찰 때까지 이어진 해를 묶는다. 구간은 묶음 평균의 t구간. A·B·D 묶음마다 본페로니
import sys, json, numpy as np; from scipy.stats import t as Tq
J = lambda f: json.load(open(f, encoding='utf8')); MIN, WIDE = 30, .10
def blocks(years, i=1, a=0):
    o, n, s = [], 0, 0.
    for y in sorted(years, key=int):
        if int(y) < a or years[y][i] is None: continue
        n += years[y][0]; s += years[y][0] * years[y][i]
        if n >= MIN: o.append(s / n); n, s = 0, 0.
    return o
def ci(x, al=.05):
    x = np.array(x, float); n = len(x); return (float(x.mean()) if n else np.nan, np.inf) if n < 5 else (float(x.mean()), float(x.std(ddof=1) / np.sqrt(n) * Tq.ppf(1 - al / 2, n - 1)))
def tests(j):
    A = {f'{k}|{sd}': v['21'] for k, q in j['A'].items() if k != 'plain' for sd, v in q.items() if '21' in v}; return dict(A=A, B={k: v for k, v in j['B'].items() if k != 'plain'}, D={k: v for k, v in j['D'].items() if '(' not in k})
def main():
    fs = [f for f in sys.argv[1:] if f[0] != '-']; D = J(fs[0]); V = [J(f) for f in fs[1:]]; T = tests(D)
    for fam, X in T.items():
        k = len(X); rows = []
        for nm, e in X.items():
            m, w = ci(blocks(e['years']), .05 / k); rows.append((nm, e['n'], m, w, m - w > 0, m + w < 0))
        print(f"[{D['set']}] {fam}: 통과 {sum(r[4] for r in rows)}/{k}, 반대로 뚜렷 {sum(r[5] for r in rows)}")
        for nm, n, m, w, p, q in sorted(rows, key=lambda r: -r[2]):
            if not (p or q or '-v' in sys.argv): continue
            line = f"   {'통과' if p else '반대' if q else '셀 수 없음' if fam == 'B' and w > WIDE else '차이 없음'} {nm} n={n} {m:+.3f}±{w:.3f}"
            if V:
                E = [tests(v)[fam].get(nm) for v in V]; ms = []; P = {}
                for i, e in enumerate(E):
                    if not e: ms.append(np.nan); continue
                    a = 0 if i == 4 else 2019; ys = {y: v for y, v in e['years'].items() if int(y) >= a}; n1 = sum(v[0] for v in ys.values()); ms.append(sum(v[0] * v[1] for v in ys.values()) / max(n1, 1))
                    if i < 4:
                        for y, v in ys.items(): z = P.setdefault(y, [0, 0.]); z[1] = (z[0] * z[1] + v[0] * v[1]) / (z[0] + v[0]); z[0] += v[0]
                b1 = ci(blocks(P)); b2 = ci(blocks(E[4]['years'])) if E[4] else (np.nan, np.inf); good = sum(x > 0 for x in ms) >= 4 and b1[0] > b1[1] and b2[0] > b2[1]; line += ' | ' + ' '.join('%+.2f' % x for x in ms) + ' | 2019~ %+.2f±%.2f 옛 %+.2f±%.2f' % (*b1, *b2) + (' → 확인' if good else '')
            print(line)
    for fam in ('A', 'B'):
        p = D[fam].get('plain')
        if p: print('   기준(20일 돌파)', fam, {s: '%+.2f±%.2f' % ci(blocks(v['21']['years'])) for s, v in p.items()} if fam == 'A' else '%+.3f±%.3f' % ci(blocks(p['years'])))
if __name__ == '__main__': main()
