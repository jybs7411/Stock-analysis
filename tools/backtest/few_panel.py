# 5차 표: 4차 표(chart_lib)에 지표 값과 지표표 18표(투표)를 붙이고 엔진에 줄 봉을 쓴다. 사용: python few_panel.py <자료 폴더> <출력 폴더> us_design MID CA AU IN HK RANDOM1 …
import sys, os, json, time, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chart_lib as Q
VOTES = ['정배열', '골든크로스', '20/50 교차', 'ADX·DI', '슈퍼트렌드', '파라볼릭 SAR', '일목 구름', 'MACD', 'ROC', 'CMF', 'OBV', '거래량', 'RSI', '스토캐스틱', 'CCI', '윌리엄스 %R', 'MFI', '볼린저 %B']   # 앞 12개는 추세를 따르고 뒤 6개는 과열을 거스른다
def extra(o, h, l, c, v):
    I = Q.indicators(o, h, l, c, v); S, _ = Q.signals(o, h, l, c, v, I); sg = lambda k: S[k][0].astype('i1') - S[k][1].astype('i1'); new = lambda k, w: (np.nan_to_num(Q.roll(Q.events(S[k][0]).astype(float), w, 'max')) - np.nan_to_num(Q.roll(Q.events(S[k][1]).astype(float), w, 'max'))).astype('i1')
    V = [sg('정배열'), new('골든크로스 50/200', 31), new('20/50 교차', 11)] + [sg(k) for k in ('ADX·DI', '슈퍼트렌드', '파라볼릭 SAR', '일목 구름', 'MACD 교차', 'ROC 0선', 'CMF', 'OBV', '거래량 급증')] + [(a.astype('i1') - b.astype('i1')) for a, b in ((I['rsi'] < 30, I['rsi'] > 70), (I['k'] < 20, I['k'] > 80), (I['cci'] < -100, I['cci'] > 100), (I['wr'] < -80, I['wr'] > -20), (I['mfi'] < 20, I['mfi'] > 80), (I['pb'] < .05, I['pb'] > .95))]
    return dict(s20=I['s'][20], s50=I['s'][50], s200=I['s'][200], rsi=I['rsi'], rsi2=I['rsi2'], hist=I['hist'], hist1=Q.lag(I['hist'], 1), vr=I['vr'], pb=I['pb']), np.array(V, 'i1')
def job(D, src, cal, cut):
    try: x = json.load(open(src)) if isinstance(src, str) else src
    except Exception: return None
    R = Q.one(x, cal, cut) if x else None
    if R is None: return None
    d, o, h, l, c, v, f = Q.clean(x, cut); p = np.searchsorted(cal, d); inn = (p < len(cal)) & (cal[np.minimum(p, len(cal) - 1)] == d); p = p[inn]; E, V = extra(o, h, l, c, v)
    for k, a in E.items(): z = np.full(len(cal), np.nan, 'f4'); z[p] = a[inn]; R[k] = z
    z = np.zeros((len(V), len(cal)), 'i1'); z[:, p] = V[:, inn]; R['votes'] = z; return R
if __name__ == '__main__':
    import few_panel as me; Q.job = me.job; D, OUT = sys.argv[1:3]
    for S in sys.argv[3:]:
        t = time.time(); M = Q.random_market(int(S[6:])) if S.startswith('RANDOM') else Q.load(D, S); np.savez(f'{OUT}/{S}.npz', **{k: v for k, v in M.items() if k not in ('bb', 'sb', 'lo20', 'hi60', 'fx')}); n, T = M['C'].shape
        with open(f'{OUT}/{S}.bars', 'wb') as f: np.array([n, T], 'i4').tofile(f); [M[k].astype('f4').tofile(f) for k in 'OHLC']; np.isfinite(M['atr']).astype('u1').tofile(f)
        ok = M['ok'].astype(bool) & (M['cal'].astype(str) >= M['start'])[None]; print(S, n, T, '쓰는 종목·날 %.2fM' % (ok.sum() / 1e6), '하루 종목(중앙값) %d' % np.median(ok.sum(0)[ok.sum(0) > 0]), '%.0f초' % (time.time() - t), flush=True)
