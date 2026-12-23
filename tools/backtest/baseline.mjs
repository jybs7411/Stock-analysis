// 지금 앱의 조언(규칙 엔진·전망 엔진)이 과거에 얼마나 맞았는지. 사용: node baseline.mjs <데이터> <시작> <끝>
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import os from 'node:os';
import { open, stock, fwd, engines, HZ } from './lib.mjs';
if (isMainThread) {
  const [, , DIR, A, B] = process.argv, M = open(DIR), T = [...M.mem.keys()], n = Math.max(2, Math.min(14, os.cpus().length - 4)), all = [];
  await Promise.all(Array.from({ length: n }, (_, w) => new Promise((ok, no) => { const k = new Worker(new URL(import.meta.url), { workerData: { DIR, A, B, T: T.filter((_, i) => i % n === w) } }); k.on('message', m => { for (const x of m) all.push(x); }); k.on('error', no); k.on('exit', ok); })));
  // 행: [엔진, 판정, h, 오름, SPY 이김, 초과수익, 날짜번호]
  const G = {}; for (const [e, v, h, u, b, x] of all) { const g = G[e + '|' + h] = G[e + '|' + h] || {}; for (const k of [v, '기준선']) { const o = g[k] = g[k] || [0, 0, 0, 0]; o[0]++; o[1] += u; o[2] += b; o[3] += x; } }
  for (const k of Object.keys(G).sort()) for (const v of Object.keys(G[k]).sort()) { const o = G[k][v]; console.log(k.padEnd(12), v.padEnd(8), String(o[0]).padStart(7), '오름', (o[1] / o[0] * 100).toFixed(1), 'SPY이김', (o[2] / o[0] * 100).toFixed(1), '평균초과', (o[3] / o[0] * 100).toFixed(2)); }
} else {
  const { DIR, A, B, T } = workerData, M = open(DIR), W = engines(), spy = stock(M, 'SPY'), a = M.at(A), b = M.at(B), out = [];
  T.forEach((t, ti) => {
    const s = stock(M, t); if (!s) return; const c = s.bars.map(x => x.close);
    const g = new Float64Array(c.length), d = new Float64Array(c.length); let gg = 0, dd = 0; for (let i = 1; i < c.length; i++) { const x = c[i] - c[i - 1]; if (i <= 14) { gg += Math.max(x, 0) / 14; dd += Math.max(-x, 0) / 14; } else { gg = (gg * 13 + Math.max(x, 0)) / 14; dd = (dd * 13 + Math.max(-x, 0)) / 14; } g[i] = gg; d[i] = dd; }
    const sma = (i, p) => { let q = 0; for (let j = i - p + 1; j <= i; j++) q += c[j]; return q / p; };
    for (let k = a + (ti % 10); k < b; k += 10) {
      const i = s.pos[k]; if (i < 260 || !s.member(k)) continue; const p = c[i]; let tr = 0; for (let j = i - 13; j <= i; j++) tr += Math.max(s.bars[j].high - s.bars[j].low, Math.abs(s.bars[j].high - c[j - 1]), Math.abs(s.bars[j].low - c[j - 1])) / 14;
      const e = { price: p, rsi: d[i] ? 100 - 100 / (1 + g[i] / d[i]) : 100, sma20Pct: (p / sma(i, 20) - 1) * 100, sma50Pct: (p / sma(i, 50) - 1) * 100, sma200Pct: (p / sma(i, 200) - 1) * 100, perf3m: (p / c[i - 63] - 1) * 100, atrPct: tr / p * 100, hist: s.bars.slice(i - 259, i + 1) };
      const r = W.RuleEngine.forEntry(e, {}), F = (k - a) % 130 < 10 ? W.Forecast.run(s.bars.slice(Math.max(0, i - 1259), i + 1)) : null;
      for (const h of HZ) { const y = fwd(M, s, i, h), z = fwd(M, spy, spy.pos[k], h); if (y === null || z === null || k + h >= b) continue; const row = [h, +(y > 0), +(y > z), y - z, k]; out.push(['규칙', r.v, ...row]); const q = F && F.ok && F.horizons[h]; if (q && q.ok) out.push(['전망', q.pUp >= .6 ? '확률60+' : q.pUp >= .5 ? '50~60' : '50미만', ...row]); }
    }
  }); parentPort.postMessage(out);
}
