# 3차 검증 판정: 연도별 값의 t구간. 사용: python chart_verdict.py <고르는 결과.json> [확인 결과.json ...]
import sys, json, numpy as np; from scipy.stats import t as Tq
J = lambda f: json.load(open(f, encoding='utf8'))
def ci(x, alpha=.05):
    x = np.array(x, float); n = len(x)
    if n < 4: return np.nan, np.inf
    return x.mean(), x.std(ddof=1) / np.sqrt(n) * Tq.ppf(1 - alpha / 2, n - 1)
def yrs(d, i, a=0, b=9999): return {int(y): v[i] for y, v in d['years'].items() if a <= int(y) <= b and np.isfinite(v[i])}
def passA(e, k): m, w = ci(list(yrs(e, 1).values()), .05 / k); r = np.mean(list(yrs(e, 2).values()) or [np.nan]); return m, w, r, bool(m - w > 0 and r > 0)
def passB(e, k):
    q = [ci(list(yrs(e, i).values()), .05 / k) for i in (1, 3, 4)]; return q, bool(q[0][0] - q[0][1] > 0), bool(q[1][0] - q[1][1] > 0 and q[2][0] - q[2][1] > 0 and q[0][0] > -.5)
def design(j, show=True):
    A = [(nm, sd, j['A'][nm][sd]['21']) for nm in j['A'] for sd in ('매수', '매도')]; ka = len(A); ra = sorted([(nm, sd, e, *passA(e, ka)) for nm, sd, e in A if len(e['years']) >= 4], key=lambda z: -z[3]); B = {n: e for n, e in j['B'].items() if not n.startswith('단순')}; kb = len(B); rb = sorted([(n, e, *passB(e, kb)) for n, e in B.items()], key=lambda z: -z[2][0][0])
    if show: print(f"[{j['set']}] A 통과 {sum(z[-1] for z in ra)}/{ka} · B 시점 통과 {sum(z[3] for z in rb)}/{kb} · B 위험 통과 {sum(z[4] for z in rb)}/{kb}")
    return ra, rb
if __name__ == '__main__':
    for f in sys.argv[1:]:
        ra, rb = design(J(f))
        for z in ra:
            if z[-1] or '-v' in sys.argv: print('  A', z[0], z[1], 'n', z[2]['n'], '적중 %.1f 차이 %+.2f±%.2f 수익차 %+.2f' % (z[2]['hit'], z[3], z[4], z[5]))
        for z in rb:
            if z[3] or z[4]: print('  B', z[0], '시점' * z[3], '위험' * z[4], ' '.join('%+.2f±%.2f' % q for q in z[2]))
