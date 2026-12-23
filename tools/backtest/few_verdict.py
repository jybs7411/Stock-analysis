# 5차 판정. 사용: python few_verdict.py <고르는 결과.json> [새 시장 결과.json …] [-v]
import sys, os, json, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lines_verdict import blocks, ci
J = lambda f: json.load(open(f, encoding='utf8'))
def pool(E, a, b):   # 해마다 여러 시장을 신호 수로 가중 평균
    P = {}
    for e in E:
        for y, v in (e or {}).get('years', {}).items():
            if a <= int(y) <= b and v[1] is not None: z = P.setdefault(y, [0, 0.]); z[1] = (z[0] * z[1] + v[0] * v[1]) / max(z[0] + v[0], 1); z[0] += v[0]
    return P
def sides(e): return {k: e[k] for k in ('a', 'b') if e.get(k)} if 'a' in e else {'': e}
def confirm(V, fam, nm, al):
    s, good = '', True
    for k in sides(V[0][fam][nm]):
        E = [sides(v[fam][nm]).get(k) for v in V]; ms = [e['diff'] if e and e.get('diff') is not None else np.nan for e in E]; B = [ci(blocks(pool(E, *w)), al) for w in ((2019, 2026), (2001, 2018))]; g = sum(m > 0 for m in ms) >= 4 and all(m > w for m, w in B); good &= g; s += f" |{k} " + ' '.join('%+.2f' % m for m in ms) + ' · 2019~ %+.3f±%.3f · ~2018 %+.3f±%.3f' % (*B[0], *B[1])
    return s, good
def main():
    fs = [f for f in sys.argv[1:] if f[0] != '-']; D = J(fs[0]); V = [J(f) for f in fs[1:]]; verb = '-v' in sys.argv; total = 0
    for fam in 'PNL':
        X = {k: v for k, v in D[fam].items() if k != '모든 선'}; K = len(X); print(f"[{D['set']}] {fam} ({K}개)")
        for nm, e in X.items():
            o = {k: (*ci(blocks(x['years']), .05 / K), x['n']) for k, x in sides(e).items()}; good = all(m > w for m, w, _ in o.values()); total += good; line = f"  {'통과' if good else '  - '} {nm:22s}" + ''.join(f" {k} {m:+.3f}±{w:.3f}(n={n})" for k, (m, w, n) in o.items()) + (f" 남김 {e['keep']:.0f}%" if 'keep' in e else ''); q = e.get('a') or e; line += f" 적중 {q['hit']:.1f}/{q['hit0']:.1f}" if 'hit' in q else f" 내림 {q['down']:.1f}%" if q.get('down') else ''
            if V and (good or verb): s, g = confirm(V, fam, nm, .05); line += s + (' → 확인' if g and good else '')
            if good or verb or not V: print(line)
    print('고르기 통과', total)
    for nm, e in D['W'].items(): print('  W', nm, '고르는 자료 %+.2f±%.2f (n=%d)' % (*ci(blocks(e['a']['years'])), e['a']['n']), *( (lambda s, g: (s, '→ 확인' if g else '→ 실패'))(*confirm([{'W': {nm: {'a': v['W'][nm]['a']}}} for v in V], 'W', nm, .025)) if V else ()))
    for v in [D, *V]:
        print(f"[{v['set']}] F 같은 비율만 남겼을 때(비슷한 종목과의 R 차이): " + ' · '.join(f"{k.split()[0]}{k.split()[-1]} 적게 {e['few']:+.3f} 많이 {e['many']:+.3f} 하나 {e['one']:+.3f}" for k, e in v['F'].items())); print('   모양 없이 21일 %p: ' + ' · '.join(f"{k.split()[0]} 적게 {e['few']:+.2f} 많이 {e['many']:+.2f} (차이 {ci(blocks(e['years']))[0]:+.2f}±{ci(blocks(e['years']))[1]:.2f})" for k, e in v['F0'].items())); print('   지표 수 곡선(상위−하위 20%, %p): ' + ' '.join(f"{k}:{c[0]:+.2f}(±{c[1]:.2f})" for k, c in v['curve'].items()), '| 넷(이평2·RSI50·MACD) %+.2f 추세12 %+.2f 과열6 %+.2f' % (v['curve4'][0], v['trend12'][0], v['hot6'][0]))
if __name__ == '__main__': main()
