// 매도 규칙 비교: 같은 매수를 규칙마다 다르게 팔고, 판 뒤 남은 기간은 SPY / 같은 종목군 균등 묶음 / 현금에 둔 것으로 252일을 맞춰 비교한다.
// SPY 로 옮기면 '종목군이 SPY 보다 더 오른 만큼' 일찍 파는 규칙이 손해로 보이므로, 균등 묶음 값과 '처음부터 덜 사기(SPY 와 섞기)'를 함께 본다. 최대 낙폭은 판 값과 그 뒤 SPY 기간까지 252일 전체로 잰다.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import os from 'node:os'; import fs from 'node:fs'; 
import { open, stock, engines, COST } from './lib.mjs';
const H = 252;
// 규칙: stop 고정 손절(비율 또는 변동성 배수), tgt 목표, tr 추적 손절(ATR 배수), be 1R 본전, ma 이동평균 이탈, time 제자리 손절
const R = { '그냥 보유': {}, '손절 -8%': { stop: .08 }, '손절 -15%': { stop: .15 }, '손절 -25%': { stop: .25 }, '-8% / +20%(오닐)': { stop: .08, tgt: .2 }, '-20% / +10%': { stop: .2, tgt: .1 }, '목표 +20%만': { tgt: .2 }, '목표 +50%만': { tgt: .5 },
  '추적 3ATR': { tr: 3 }, '추적 5ATR': { tr: 5 }, '추적 8ATR': { tr: 8 }, '추적 12ATR': { tr: 12 }, '50일선 이탈': { ma: 50 }, '200일선 이탈': { ma: 200 }, '200일선 3% 이탈': { ma: 200, buf: .03 }, '200일선+시장약세': { ma: 200, mkt: 1 }, '시장 200일선': { spy: 1 },
  '변동성 손절 1.5σ': { sg: 1.5 }, '변동성 손절 2.5σ': { sg: 2.5 }, '엔진 지키기': { en: 'guard' }, '엔진 균형': { en: 'balance' }, '엔진 길게': { en: 'long' }, '60%만 사기(+SPY)': { mix: .6 }, '35%만 사기(+SPY)': { mix: .35 }, '80%만 사기(+SPY)': { mix: .8 }, '앱 현재(중기)': { init: 3, tr: 3, be: 1, ma: 50, ap: 1 }, '앱 현재(장기)': { init: 4, tr: 4, be: 1 } };
// 그날 S&P 500 에 있던(가격이 있는) 종목을 똑같이 나눠 담고 매일 다시 맞춘 지수
function poolIndex(M) { const n = M.cal.length, sum = new Float64Array(n), cnt = new Float64Array(n), P = new Float64Array(n).fill(1); for (const t of M.mem.keys()) { const s = stock(M, t); if (s) for (let i = 1; i < s.ci.length; i++) { const k = s.ci[i]; if (s.member(k) && s.ci[i - 1] === k - 1) { sum[k] += s.ac[i] / s.ac[i - 1] - 1; cnt[k]++; } } } for (let k = 1; k < n; k++) P[k] = P[k - 1] * (1 + (cnt[k] ? sum[k] / cnt[k] : 0)); return P; }
if (isMainThread) {
  const [, , DIR, A, B, F = 'all', JS] = process.argv, M = open(DIR), T = [...M.mem.keys()], n = Math.max(2, Math.min(12, os.cpus().length - 6)), all = {}, pool = poolIndex(M);
  await Promise.all(Array.from({ length: n }, (_, w) => new Promise((ok, no) => { const k = new Worker(new URL(import.meta.url), { workerData: { pool, DIR, A, B, F, T: T.map((t, i) => [t, i]).filter((_, i) => i % n === w) } }); k.on('message', m => { for (const r in m) (all[r] = all[r] || []).push(...m[r]); }); k.on('error', no); k.on('exit', ok); })));
  const p = v => (v * 100).toFixed(1).padStart(6); console.log(A, B, F, '매수', all['그냥 보유'].length);
  for (const r in all) { const x = all[r], m = f => x.reduce((a, b) => a + f(b), 0) / x.length, q = x.map(v => v[0]).sort((a, b) => a - b), c = Math.ceil(q.length * .05);
    console.log(r.padEnd(14), '종목승률', p(m(v => +(v[2] > 0))), '252일(→SPY)평균', p(m(v => v[0])), '(→균등묶음)', p(m(v => v[5])), '중앙', p(q[q.length >> 1]), '(→현금)', p(m(v => v[1])), '하위5%평균', p(q.slice(0, c).reduce((a, b) => a + b, 0) / c), '-30%이하', p(m(v => +(v[0] <= -.3))), '최대낙폭평균(252일)', p(m(v => v[4])), '보유일', m(v => v[3]).toFixed(0)); }
  // 진입 연도별 하위 5% 평균과 규칙끼리의 차이(연평균 ± 95% t구간)
  const T95 = [0, 12.71, 4.30, 3.18, 2.78, 2.57, 2.45, 2.36, 2.31, 2.26, 2.23, 2.20, 2.18, 2.16, 2.14, 2.13, 2.12, 2.11, 2.10, 2.09, 2.09], tail = x => { const q = x.map(v => v[0]).sort((a, b) => a - b), c = Math.ceil(q.length * .05); return q.slice(0, c).reduce((a, b) => a + b, 0) / c * 100; }, mean = x => x.reduce((a, b) => a + b[0], 0) / x.length * 100, out = { rules: {}, pairs: {} };
  for (const r in all) { const x = all[r], m = i => x.reduce((a, b) => a + b[i], 0) / x.length * 100; out.rules[r] = { n: x.length, win: x.filter(v => v[2] > 0).length / x.length * 100, spy: m(0), cash: m(1), pool: m(5), tail: tail(x), dd: m(4), days: m(3) / 100, b30: x.filter(v => v[0] <= -.3).length / x.length * 100 }; }
  const yrs = [...new Set(all['그냥 보유'].map(v => v[6]))].sort(), pair = (a, b, f) => { const d = yrs.map(y => f(all[a].filter(v => v[6] === y)) - f(all[b].filter(v => v[6] === y))), u = d.reduce((p, q) => p + q, 0) / d.length, sd = Math.sqrt(d.reduce((p, q) => p + (q - u) ** 2, 0) / (d.length - 1)); return { mean: u, err: sd / Math.sqrt(d.length) * T95[d.length - 1], years: Object.fromEntries(yrs.map((y, i) => [y, +d[i].toFixed(1)])) }; };
  for (const [a, b] of [['엔진 균형', '그냥 보유'], ['엔진 균형', '60%만 사기(+SPY)'], ['엔진 지키기', '35%만 사기(+SPY)'], ['엔진 길게', '80%만 사기(+SPY)']]) { const t = pair(a, b, tail), v = pair(a, b, mean); out.pairs[`${a} − ${b}`] = { tail: t, mean: v }; console.log(`[연도별] ${a} − ${b}: 하위5% ${t.mean.toFixed(1)}±${t.err.toFixed(1)}  평균 ${v.mean.toFixed(1)}±${v.err.toFixed(1)}`); }
  if (JS) fs.writeFileSync(JS, JSON.stringify(out, null, 1));
} else {
  const { DIR, A, B, T, F, pool } = workerData, M = open(DIR), Ad = engines(['mod-advisor']).Advisor, spy = stock(M, 'SPY'), S = Ad.roll(spy.bars), a = M.at(A), b = M.at(B), out = Object.fromEntries(Object.keys(R).map(r => [r, []]));
  for (const [t, ti] of T) { const s = stock(M, t); if (!s) continue; const D = Ad.roll(s.bars);
    for (let k = a + ti % 42; k + H < b; k += 42) { const i = s.pos[k]; if (i < 260 || !s.member(k) || i + 1 >= s.bars.length) continue; const up = D.c[i] > D.sma(i, 200); if (F === 'up' && !up) continue; if (F === 'dn' && up) continue;
      const i0 = i + 1, e = s.bars[i0].open, ae = s.ao[i0] * (1 + COST), sg = D.vol(i, 63) / Math.sqrt(4), atr0 = D.atr(i, 14); let iE = i0; const kE = k + H; for (let j = i0; j < s.bars.length && s.ci[j] <= kE; j++) iE = j;
      for (const r in R) { const o = R[r]; let st = o.stop ? e * (1 - o.stop) : o.sg ? e * (1 - o.sg * sg) : o.init ? Math.max(e - o.init * atr0, e * .5) : 0; const s0 = st; if (o.en) st = Ad.sellLine(e, 0, null, o.en, null).line; let hh = 0, xi = iE, px = null, sell = false, dd = 0, pk = ae;
        for (let j = i0; j <= iE; j++) { const x = s.bars[j]; if (sell) { xi = j; px = x.open; break; }
          if (st && x.low <= st) { xi = j; px = Math.min(x.open, st); break; } if (o.tgt && x.high >= e * (1 + o.tgt)) { xi = j; px = Math.max(x.open, e * (1 + o.tgt)); break; }
          pk = Math.max(pk, s.ac[j]); dd = Math.min(dd, s.ac[j] / pk - 1);
          if (o.tr) { hh = Math.max(hh, x.close); if (!o.init || hh > e) st = Math.max(st, hh - o.tr * D.atr(j, 14)); } if (o.en) { hh = Math.max(hh, x.close); st = Ad.sellLine(e, hh, D.atr(j, 14), o.en, st).line; } if (o.be && x.close >= 2 * e - s0) st = Math.max(st, e);
          if (o.ma && (!o.mkt || S.c[s.ci[j]] < S.sma(s.ci[j], 200))) { const m = D.sma(j, o.ma) * (1 - (o.buf || 0)); if (x.close < m) { let u = 0; for (let q = j - 10; q < j; q++) if (D.c[q] > D.sma(q, o.ma)) u++; if (u >= 5 || (!o.ap && j > i0 && s.bars[j - 1].close >= D.sma(j - 1, o.ma) * (1 - (o.buf || 0)))) sell = true; } }
          if (o.spy && S.c[s.ci[j]] < S.sma(s.ci[j], 200)) sell = true; }
        const g = (px === null ? s.ac[xi] : px * s.ac[xi] / s.bars[xi].close) * (1 - COST) / ae, kx = s.ci[xi], sw = px === null && s.ci[xi] >= kE ? 1 : (1 - COST) / (1 + COST), rest = spy.ac[kE] / spy.ac[kx] * sw;
        if (o.mix) { const w = o.mix, b0 = spy.ao[s.ci[i0]] * (1 + COST); let v = 1, pk2 = 1, d2 = 0; for (let j = i0; j <= iE; j++) { v = w * s.ac[j] / ae + (1 - w) * spy.ac[s.ci[j]] / b0; pk2 = Math.max(pk2, v); d2 = Math.min(d2, v / pk2 - 1); } v *= 1 - COST; out[r].push([v - 1, v - 1, v - 1, xi - i0, d2, v - 1, +M.cal[k].slice(0, 4)]); continue; }
        let v = g * ae; dd = Math.min(dd, v / pk - 1); for (let q = kx + 1; q <= kE; q++) { const z = v * sw * spy.ac[q] / spy.ac[kx]; pk = Math.max(pk, z); dd = Math.min(dd, z / pk - 1); }
        out[r].push([g * rest - 1, g - 1, g - 1, xi - i0, dd, g * sw * pool[kE] / pool[kx] - 1, +M.cal[k].slice(0, 4)]); } } }
  parentPort.postMessage(out);
}
