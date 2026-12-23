# 5차 화면용 숫자(판정 아님): ① 네 지표 머리 판정 뒤 한 달 ② '하락 추세 속 과열' 뒤 한 달. 2019~2026년. 사용: python few_head.py <표 폴더> <출력.json> us_dev MID CA AU IN HK …
import sys, os, json, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lines_score import split, rest, ym; from lines_verdict import blocks, ci
from few_ship_lib import new
CD, OUT = sys.argv[1:3]; res = {}
for S in sys.argv[3:]:
    Z = np.load(f'{CD}/{S}.npz', allow_pickle=True); M = {k: Z[k] for k in Z.files if k != 'votes'}; n, T = M['C'].shape; cal = M['cal'].astype(str); yr = np.array([int(d[:4]) for d in cal]); st = max(str(M['start']), '2000-01-01' if S == 'us_design' or S.startswith('RANDOM') else '2019-01-01'); ok = M['ok'].astype(bool) & np.isfinite(M['v63']) & np.isfinite(M['atr']) & np.isfinite(M['s200']) & np.isfinite(M['hist1']) & (cal >= st)[None]
    C, O, atr = (M[k].astype('f8') for k in ('C', 'O', 'atr')); mv = np.full((n, T), np.nan); mv[:, 5:] = (C[:, 5:] - C[:, :-5]) / atr[:, 5:]; ok &= np.isfinite(mv); q = 5 if np.median(ok.sum(0)[ok.sum(0) > 0]) >= 300 else 3; day = np.arange(T)[None]; vb = split(M['v63'], ok, q); mb = np.full((n, T), -1)
    for i in range(q): u = vb == i; mb = np.where(u, split(mv, u, q), mb)
    b1, b2 = np.where(ok, day * q + vb, -1), np.where(ok, day * q * q + vb * q + mb, -1); last = M['last'].astype('i8'); cb = np.cumsum(np.c_[np.zeros(n), M['bad']], 1); A, E0 = C * M['F'], O * M['F']; h = 21; R = np.full((n, T), np.nan); R[:, :T - h] = A[:, h:] / E0[:, 1:T - h + 1] - 1; R[~ok | (day + 1 > last[:, None])] = np.nan; R[:, :T - h][(cb[:, h + 1:] - cb[:, 1:T - h + 1]) > 0] = np.nan; f = np.isfinite(R); U = (R > 0).astype(float)
    p = rest(U, b2, f, T * q * q); p = np.where(np.isfinite(p), p, rest(U, b1, f, T * q)); pc = np.c_[np.full(n, np.nan), C[:, :-1]]; s5, s2, r, hi, vr = (M[k] for k in ('s50', 's200', 'rsi', 'hist', 'vr'))
    v = [np.where((C > s5) & (s5 > s2), 1, np.where((C < s5) & (s5 < s2), -1, 0)), np.where((r >= 50) & (r < 70), 1, np.where((r > 30) & (r < 50), -1, 0)), np.sign(np.nan_to_num(hi)).astype(int), np.where(vr >= 150, np.sign(np.nan_to_num(C - pc)), 0).astype(int)]; up = sum((x > 0).astype(int) for x in v); dn = sum((x < 0).astype(int) for x in v)
    def rec(e, down=False):
        z = e & f & np.isfinite(p); a, b = U[z], p[z]; a, b = (1 - a, 1 - b) if down else (a, b); d = np.nonzero(z)[1]; y = ym((a - b) * 100, yr[d]); m, w = ci(blocks({k: tuple(x) for k, x in y.items()}), .025) if len(y) > 2 else (float('nan'),) * 2; return dict(n=int(z.sum()), share=float(z.sum() / (f & np.isfinite(p)).sum() * 100), rate=float(a.mean() * 100), base=float(b.mean() * 100), m=float(m), w=float(w), years=y)
    lvl = {'오르는 쪽 뚜렷': (up >= 3) & (dn == 0), '오르는 쪽 우세': (up - dn >= 2) & ~((up >= 3) & (dn == 0)), '엇갈림': abs(up - dn) < 2, '내리는 쪽 우세': (dn - up >= 2) & ~((dn >= 3) & (up == 0)), '내리는 쪽 뚜렷': (dn >= 3) & (up == 0)}; res[S] = {k: rec(e, k.startswith('내리는')) for k, e in lvl.items()}; res[S]['하락 추세 속 과열'] = rec(new((C < s2) & (r > 70), np.isfinite(r), n, T), True)
    print(S, *(f"\n   {k}: {x['n']:,}번 {x['share']:.1f}% | {x['rate']:.1f} 대 {x['base']:.1f} ({x['rate'] - x['base']:+.2f}, 해마다 {x['m']:+.2f}±{x['w']:.2f})" for k, x in res[S].items()), flush=True)
json.dump(res, open(OUT, 'w', encoding='utf8'), ensure_ascii=False)
