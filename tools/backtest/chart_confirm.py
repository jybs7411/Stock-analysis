# 3차 확인: 부호 4/5곳 이상 + 두 덩어리(2019~2026 네 시장의 해마다 평균, 옛 미국) 모두 95% 구간이 0을 넘을 것. 사용: python chart_confirm.py <결과 폴더, 예: round3> [-v]
import sys; from chart_verdict import *
O = sys.argv[1]; N = ['us_dev', 'KR', 'JP', 'EU', 'US_OLD']; R = {s: J(f'{O}/result_{s}.json') for s in ['us_design', *N]}; a0 = lambda s: 0 if s == 'US_OLD' else 2019
def check(get, i):
    y = {s: yrs(get(R[s]), i, a0(s)) for s in N}; m = {s: np.mean(list(y[s].values())) if y[s] else np.nan for s in N}; al = sorted(set().union(*[y[s] for s in N[:4]])); b1 = ci([np.mean([y[s][q] for s in N[:4] if q in y[s]]) for q in al]); b2 = ci(list(y['US_OLD'].values()))
    return m, b1, b2, bool(sum(v > 0 for v in m.values()) >= 4 and b1[0] > b1[1] and b2[0] > b2[1])
line = lambda c: ' '.join('%s %+.2f' % q for q in c[0].items()) + ' | 2019~ %+.2f±%.2f | 옛미국 %+.2f±%.2f | %s' % (*c[1], *c[2], '확인 통과' if c[3] else '실패')
if __name__ == '__main__':
    ra, rb = design(R['us_design']); pa = [z for z in ra if z[-1]]; pb = [z for z in rb if z[3] or z[4]]; print('— 고른 것의 판정 —')
    for z in pa: print('A', z[0], z[1], line(check(lambda j: j['A'][z[0]][z[1]]['21'], 1)))
    for z in pb: print('B', z[0], line(check(lambda j: j['B'][z[0]], 1)))
    if '-v' in sys.argv:
        print('— 참고: 고르기에서 떨어졌지만 두 덩어리 모두 0을 넘은 것 —')
        for z in ra:
            c = check(lambda j: j['A'][z[0]][z[1]]['21'], 1)
            if c[3] and not z[-1]: print('A', z[0], z[1], line(c))
        for z in rb:
            c = check(lambda j: j['B'][z[0]], 1)
            if c[3] and not z[3]: print('B', z[0], line(c))
