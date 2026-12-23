// 백테스트 공용: 데이터를 SPY 거래일 달력에 맞춰 읽고, 앱(index.html)의 엔진을 그대로 불러온다.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
import { RENAME, SKIP, RECYCLED } from './names.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
export const HZ = [21, 63, 126, 252], COST = 0.0005;
const rd = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
export function csv(f) { const L = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/), p = s => { const o = []; let q = 0, c = ''; for (const ch of s) { if (ch === '"') q ^= 1; else if (ch === ',' && !q) { o.push(c); c = ''; } else c += ch; } o.push(c); return o; }, h = p(L[0]); return L.slice(1).map(l => Object.fromEntries(p(l).map((v, i) => [h[i], v]))); }
const ya = t => t.replace(/\./g, '-');
export function open(DIR) {
  const px = t => rd(path.join(DIR, 'px', t.replace('^', '_') + '.json')), spy = px('SPY'), cal = spy.d, ix = new Map(cal.map((d, i) => [d, i]));
  const onCal = t => { const x = px(t), o = new Array(cal.length).fill(null); if (x) { x.d.forEach((d, i) => { const k = ix.get(d); if (k !== undefined) o[k] = x.c[i]; }); for (let i = 1; i < o.length; i++) if (o[i] === null) o[i] = o[i - 1]; } return o; };
  const at = d => { let a = 0, b = cal.length; while (a < b) { const m = (a + b) >> 1; if (cal[m] < d) a = m + 1; else b = m; } return a; };
  // 편입 구간: 같은 주가로 이어지는 옛 티커는 합친다
  const mem = new Map(), rows = [];
  for (const r of csv(path.join(DIR, 'intervals.csv'))) {
    if (r.end_date && r.end_date < '2000-01-01') continue;
    let t = ya(r.ticker); if (RECYCLED.has(r.ticker) && r.end_date) { rows.push([r.ticker, '(없음)', at(r.start_date), at(r.end_date)]); continue; } if (RENAME[r.ticker] && !SKIP.has(r.ticker)) t = ya(RENAME[r.ticker]);
    if (!mem.has(t)) mem.set(t, []); const iv = [at(r.start_date), r.end_date ? at(r.end_date) : cal.length]; mem.get(t).push(iv); rows.push([r.ticker, t, ...iv]);
  }
  return { DIR, px, cal, ix, at, onCal, mem, rows, spy, vix: onCal('^VIX'), tnx: onCal('^TNX'), irx: onCal('^IRX') };
}
// 종목 하나: bars(분할 반영 가격, 앱과 같음) + 배당 반영 시가·종가 + 달력 위치. 중간에 끊긴 이름 재사용을 막으려고 60일 넘게 빈 곳에서 자른다.
export function stock(M, t) {
  const x = M.px(t); if (!x) return null; const bars = [], ci = [], ao = [], ac = [];
  x.d.forEach((d, i) => { const k = M.ix.get(d); if (k === undefined) return; bars.push({ date: d, open: x.o[i], high: x.h[i], low: x.l[i], close: x.c[i], volume: x.v[i] }); ci.push(k); const a = x.a[i] / x.c[i]; ao.push(x.o[i] * a); ac.push(x.a[i]); });
  if (bars.length < 300) return null; const pos = new Int32Array(M.cal.length).fill(-1); ci.forEach((k, i) => pos[k] = i);
  return { t, bars, ci, ao, ac, pos, member: k => (M.mem.get(t) || []).some(v => k >= v[0] && k < v[1]) };
}
// k일 종가 신호 → 다음 거래일 시가 매수 → h 거래일 뒤 종가(달력 기준). 그 전에 상장폐지되면 마지막 종가로 끝낸다. 자료가 아직 없으면 null.
export function fwd(M, s, i, h) {
  const k = s.ci[i], ke = k + h; if (ke >= M.cal.length || i + 1 >= s.bars.length) return null;
  let e = s.pos[ke]; if (e < 0) { for (let q = ke; q > k; q--) if (s.pos[q] >= 0) { e = s.pos[q]; break; } } if (e < 0) return null;
  return s.ac[e] * (1 - COST) / (s.ao[i + 1] * (1 + COST)) - 1;
}
export function engines(names = ['mod-rules', 'mod-forecast'], extra = []) {
  const html = fs.readFileSync(path.join(here, '..', '..', 'index.html'), 'utf8'), box = { window: {}, console, localStorage: { getItem: () => null, setItem() { } }, document: { addEventListener() { } }, setTimeout };
  vm.createContext(box); for (const f of extra) vm.runInContext(fs.readFileSync(f, 'utf8'), box);
  for (const id of names) { const m = new RegExp(`<script id="${id}"[^>]*>([\\s\\S]*?)</script>`).exec(html); vm.runInContext(m[1], box); } return box.window;
}
