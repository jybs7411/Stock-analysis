// 조언 엔진 테스트: node tools/test-advisor.mjs  (골든 다시 만들기: --write — 엔진을 일부러 바꿨을 때만)
//  1) 골든: 봉인 구간을 열 때 쓴 엔진의 출력과 소수점까지 같다(계수·문턱값이 몰래 바뀌지 않게).
//  2) 미래 참조 없음  3) 매도선은 내려오지 않는다  4) 자료가 모자라거나 고가·저가가 없으면 판단하지 않는다  5) 비중 한도
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import assert from 'node:assert/strict'; import test from 'node:test';
const here = path.dirname(fileURLToPath(import.meta.url)), G = path.join(here, 'advisor-golden.json');
const src = process.env.ADVISOR_SRC ? fs.readFileSync(process.env.ADVISOR_SRC, 'utf8') : /<script id="mod-advisor">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8'))[1];
const box = { window: {}, console }; vm.createContext(box); vm.runInContext(src, box); const A = box.window.Advisor, J = x => JSON.parse(JSON.stringify(x));
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function gen(seed, n, vol, mu) { const r = rng(seed), out = []; let p = 100; for (let i = 0; i < n; i++) { const o = p; p = Math.max(1, p * (1 + mu + vol * (r() + r() + r() - 1.5) * 2)); out.push({ date: new Date(Date.UTC(2020, 0, 1) + i * 864e5).toISOString().slice(0, 10), open: o, high: Math.max(o, p) * (1 + vol * r()), low: Math.min(o, p) * (1 - vol * r()), close: p, volume: 1e6 }); } return out; }
const spy = gen(1, 520, .008, .0004), CASES = [[2, .008, .0005], [3, .015, .0003], [4, .03, -.0005], [5, .05, .001], [6, .012, .002]].map(([s, v, m]) => gen(s, 520, v, m)), fund = { pe: 14, pb: 1.4, roePct: 18, dePct: 60, roaPct: 9 };
const snap = () => CASES.map((h, i) => { const e = J(A.evaluate(h, spy, { vix: 12 + i * 6, fund, style: ['guard', 'balance', 'long'][i % 3] })), H = J(A.holding(h, h[300].close, h[300].date, 'balance')); return { f: e.f, up: e.up, risk: e.risk, call: e.call, risk3m: e.risk3m, lens: e.lens, weight: e.weight, plan: e.plan, line: H.line, hit: H.hit }; });
if (process.argv.includes('--write')) { fs.writeFileSync(G, JSON.stringify(snap(), null, 1)); console.log('골든 저장'); process.exit(0); }
test('골든', () => assert.deepEqual(snap(), JSON.parse(fs.readFileSync(G, 'utf8'))));
test('미래 참조 없음', () => { const h = CASES[1], a = A.roll(h), S = A.roll(spy), h2 = h.map((b, i) => i > 400 ? { ...b, close: b.close * 3, high: b.high * 4, low: b.low * .2 } : b), b = A.roll(h2); assert.deepEqual(J(A.features(a, S, 400, 400)), J(A.features(b, S, 400, 400))); });
test('매도선은 내려오지 않고, 이익이 없으면 손절선이다', () => { let L = null; for (const [hi, atr] of [[100, 2], [140, 2], [140, 6], [150, 2]]) { const n = A.sellLine(100, hi, atr, 'balance', L); assert.ok(L === null || n.line >= L); L = n.line; } assert.equal(A.sellLine(100, 0, null, 'guard', null).line, 85); assert.equal(A.sellLine(100, 300, 2, 'long', null).line, 65); });
test('판단하지 않는 입력', () => { const h = CASES[0]; assert.equal(A.evaluate(h.slice(-200), spy).reason, 'short'); assert.equal(A.evaluate(h.map(b => ({ date: b.date, close: b.close })), spy).reason, 'range'); assert.equal(A.evaluate(h, spy.slice(0, 100)).reason, 'spy'); assert.equal(A.evaluate(h, spy.slice(0, 400)).reason, 'spy'); });
test('산 날이 비었거나 아직 봉이 없는 보유', () => { const h = CASES[0]; assert.equal(A.holding(h, 100, null, 'balance').noDate, true); const p = A.holding(h, 100, '2099-01-01', 'balance'); assert.equal(p.noDate, false); assert.equal(p.pending, true); assert.equal(p.line, 75); });
test('비중은 한도를 넘지 않고, 출렁일수록 작다', () => { const w = v => A.weight({ vol: v }, 'balance'); assert.ok(w(.1) <= A.CFG.maxWeight); assert.ok(w(.9) < w(.3)); });
test('추가 매수한 보유: 마지막으로 산 날부터 봐야 닿지 않은 선을 닿았다고 하지 않는다', () => {
  const bars = Array.from({ length: 300 }, (_, i) => { const p = 100 + i * .5; return { date: new Date(Date.UTC(2025, 0, 1) + i * 864e5).toISOString().slice(0, 10), open: p, high: p + 1, low: p - 1, close: p }; });
  assert.ok(A.holding(bars, 150, bars[0].date, 'balance').hit); assert.equal(A.holding(bars, 150, bars[200].date, 'balance').hit, null);
  const html = fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8'), pick = id => new RegExp(`<script id="${id}">([\\s\\S]*?)</script>`).exec(html)[1];
  assert.match(pick('mod-advisor-ui'), /date: b\[b\.length - 1\]/);
});
const walk = (n, v, seed) => { let p = 100, x = seed; const r = () => (x = (x * 16807) % 2147483647) / 2147483647 - .5; return Array.from({ length: n }, (_, i) => { const o = p; p *= Math.exp(v * r()); return { date: new Date(Date.UTC(2024, 0, 1) + i * 864e5).toISOString().slice(0, 10), open: o, high: Math.max(o, p) * (1 + v / 8), low: Math.min(o, p) * (1 - v / 8), close: p, volume: 1000 }; }); };
test('3개월 범위: 고정값과 같고, 출렁일수록 넓고, 앞날의 봉을 바꿔도 그대로다', () => {
  const S = walk(400, .02, 11), g = b => A.evaluate(b, S, {}).range, a = g(walk(400, .03, 7)), b = g(walk(400, .09, 7)); assert.ok(b.sigma > a.sigma * 1.5 && a.lo < a.hi);
  assert.ok(Math.abs(a.sigma - 0.08572902959843245) < 1e-9, String(a.sigma)); const w = walk(400, .03, 7), D = A.roll(w), T = A.roll(w.slice(0, 350)), R = A.roll(S); assert.equal(A.range3m(D, R, 349, 349).sigma, A.range3m(T, R, 349, 349).sigma); assert.equal(A.range3m(D, R, 200, 349), null);
});
test('해외 시세 정리: 틀린 저가를 고치고, 멈춘 봉을 빼고, 분할 누락이면 판단하지 않는다', () => {
  const w = walk(300, .02, 5), n = w.length, c = w.map(x => ({ ...x })); c[250].low = c[250].close / 100; assert.ok(A.clean(c)[250].low > c[250].close / 1.6);
  const h = w.map(x => ({ ...x })); Object.assign(h[200], { high: h[200].close, low: h[200].close, volume: 0 }); assert.equal(A.clean(h).length, n - 1); assert.equal(A.clean(w.map((x, i) => i < 280 ? x : { ...x, open: x.open / 5, high: x.high / 5, low: x.low / 5, close: x.close / 5 })), null);
});
test('과열 매도 신호: 급등하면 켜지고, 새로 켜진 날만 세고, 앞날의 봉을 잘라도 그대로이며, 고가·저가가 없으면 계산하지 않는다', () => {
  const w = walk(400, .03, 9), a = A.heat(w), b = A.heat(w.slice(0, 330)), cut = w[329].date; assert.deepEqual([...a.days.filter(d => d <= cut)], [...b.days]); assert.ok(a.days.length > 3 && a.n === a.on.length && a.hot === (a.n >= A.HEAT.need));
  let p = w[399].close; const up = [...w, ...Array.from({ length: 8 }, (_, i) => { const o = p; p *= 1.03; return { date: `2026-01-0${i + 1}`, open: o, high: p, low: o, close: p, volume: 5000 }; })], h = A.heat(up); assert.ok(h.hot && h.n >= 5 && h.last >= '2026-01-01' && !h.fresh); assert.equal(h.days.filter(d => d >= '2026-01-01').length, 1);
  assert.equal(A.heat(w.map(x => ({ ...x, high: null }))), null); assert.equal(A.heat(w.slice(0, 40)), null);
});
test('과열 매도 신호의 기록: 시장마다 값이 있고, 이긴 비율은 아무 때나 판 것보다 높고, 손실이 이익보다 크다는 사실을 숨기지 않는다', () => {
  for (const k of ['US', 'KR', 'JP', 'EU']) { const e = A.EXIT[k]; assert.ok(e.win > e.rwin && e.gain > 0 && -e.dn > e.up, k); } assert.equal(A.SIGREC.length, 40);
});
