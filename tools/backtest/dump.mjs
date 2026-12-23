// 엔진(index.html 의 mod-advisor)이 과거 각 시점에 낸 값과 그 뒤 실제 결과를 표로 뽑는다. 사용: node dump.mjs <데이터> <시작> <끝> <출력이름>
// 결과가 <끝> 뒤에 확정되는 표본은 결측(NaN). 5거래일마다 한 번, 그날 S&P 500 에 있던 종목만.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import os from 'node:os'; import fs from 'node:fs'; import path from 'node:path'; 
import { open, stock, fwd, engines, HZ } from './lib.mjs';
const PH = [21, 63, 126], F = ['vol', 'atr', 'rvol', 'volR', 'd200', 'r12', 'rs12', 'hi52', 'spyD200', 'spyDd', 'spyVol'];
if (isMainThread) {
  const [, , DIR, A, B, OUT] = process.argv, M = open(DIR), T = [...M.mem.keys()], n = Math.max(2, Math.min(12, os.cpus().length - 6)), parts = []; let cols;
  await Promise.all(Array.from({ length: n }, (_, w) => new Promise((ok, no) => { const k = new Worker(new URL(import.meta.url), { workerData: { DIR, A, B, T: T.map((t, i) => [t, i]).filter(x => x[1] % n === w) } }); k.on('message', m => { parts.push(Buffer.from(m.buf)); cols = m.cols; }); k.on('error', no); k.on('exit', ok); })));
  fs.writeFileSync(path.join(DIR, OUT + '.bin'), Buffer.concat(parts)); fs.writeFileSync(path.join(DIR, OUT + '.json'), JSON.stringify({ cols, tickers: T })); console.log('행', Buffer.concat(parts).length / 4 / cols.length, '열', cols.length);
} else {
  const { DIR, A, B, T } = workerData, M = open(DIR), Ad = engines(['mod-advisor']).Advisor, C = Ad.CFG, spy = stock(M, 'SPY'), S = Ad.roll(spy.bars), a = M.at(A), b = M.at(B), rows = [], U = Object.keys(C.up), K = Object.keys(C.risk), L = Ad.LENS.slice(0, 9);
  const cols = ['tk', 'k', ...F, 'vix', ...L.map(x => 'L_' + x), ...HZ.map(h => 'y' + h), ...HZ.map(h => 's' + h), ...PH.flatMap(h => ['lo' + h, 'hi' + h]), ...U.map(h => 'pu' + h), ...K.map(x => 'pr_' + x)];
  // 매수(다음 날 시가) 뒤 h거래일 동안의 최저·최고. 도중에 상장폐지되면 있는 봉까지만 본다
  const ext = (s, i, h) => { if (s.ci[i] + h >= b || i + 1 >= s.bars.length) return [NaN, NaN]; const e = s.bars[i + 1].open; let lo = 1e9, hi = 0; for (let j = i + 1; j < s.bars.length && s.ci[j] <= s.ci[i] + h; j++) { lo = Math.min(lo, s.bars[j].low); hi = Math.max(hi, s.bars[j].high); } return [lo / e - 1, hi / e - 1]; };
  for (const [t, ti] of T) { const s = stock(M, t); if (!s) continue; const D = Ad.roll(s.bars);
    for (let k = a + (ti % 5); k < b; k += 5) { const i = s.pos[k]; if (i < 0 || !s.member(k)) continue; const si = spy.pos[k], f = Ad.features(D, S, i, si); if (!f) continue; const v = M.vix[k], l = Ad.lenses(D, f, i, v, null);
      rows.push(ti, k, ...F.map(q => f[q]), v ?? NaN, ...L.map(q => l[q] ?? NaN), ...HZ.map(h => k + h < b ? fwd(M, s, i, h) ?? NaN : NaN), ...HZ.map(h => k + h < b ? fwd(M, spy, si, h) ?? NaN : NaN), ...PH.flatMap(h => ext(s, i, h)), ...U.map(h => Ad.upProb(f, h)), ...K.map(q => Ad.riskProb(f, q))); } }
  const buf = Float32Array.from(rows).buffer; parentPort.postMessage({ buf, cols }, [buf]);
}
