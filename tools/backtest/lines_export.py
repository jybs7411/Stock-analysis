# 시장 하나를 chart_lib(고정)로 읽어 캐시하고, 엔진에 줄 봉을 이진 파일로 쓴다. 사용: python lines_export.py <자료 폴더> <출력 폴더> us_design us_dev KR JP EU US_OLD RANDOM1
import sys, os, time, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
if __name__=='__main__':
    from chart_lib import *
    D,OUT=sys.argv[1],sys.argv[2]
    for S in sys.argv[3:]:
        t=time.time(); M=random_market(int(S[7:])) if S.startswith('RANDOM') else load(D,S); nm=S.replace(':','')
        np.savez(f'{OUT}/{nm}.npz',**{k:v for k,v in M.items() if k not in('bb','sb','lo20','hi60','fx')}); n,T=M['C'].shape
        m=np.isfinite(M['atr'])
        with open(f'{OUT}/{nm}.bars','wb') as f: np.array([n,T],'i4').tofile(f); [M[k].astype('f4').tofile(f) for k in 'OHLC']; m.astype('u1').tofile(f)
        print(S,n,T,'%.0f초'%(time.time()-t),flush=True)
