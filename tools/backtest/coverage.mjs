// 연도별로 '그날 S&P 500 에 있던 종목 중 주가를 구한 비율'을 잰다 (생존 편향의 크기)
import { open } from './lib.mjs';
const M = open(process.argv[2]), have = new Map(), Y = {}, miss = {};
for (const [old, t, a, b] of M.rows) { if (!have.has(t)) { const x = M.px(t); have.set(t, x ? new Set(x.d) : null); } const s = have.get(t);
  for (let k = Math.max(a, 0); k < b; k += 21) { const y = M.cal[k].slice(0, 4), o = Y[y] = Y[y] || [0, 0]; o[1]++; if (s && s.has(M.cal[k])) o[0]++; else miss[old] = (miss[old] || 0) + 1; } }
for (const y in Y) if (y >= '2000') console.log(y, Y[y][1] / 12 | 0, (Y[y][0] / Y[y][1] * 100).toFixed(1) + '%');
console.log(Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 90).map(x => x.join(':')).join(' '));
