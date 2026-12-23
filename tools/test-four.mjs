// 네 지표(mod-four) 검사: node --test tools/test-four.mjs — 백테스트가 쓴 값과 같은지, 앞날을 보지 않는지, 화면 말이 맞는지
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), html = fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8').replace(/\r\n/g, '\n'), src = /<script id="mod-four">([\s\S]*?)<\/script>/.exec(html)[1], w = {}; new Function('window', src)(w); const F = w.FourCheck, G = JSON.parse(fs.readFileSync(path.join(here, 'four-golden.json'), 'utf8'));
const bars = g => g.c.map((c, i) => ({ date: String(i), close: c, volume: g.v[i] })), near = (a, b) => assert.ok(Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(b)), `${a} ${b}`);
test('지표 값과 맞음이 백테스트 코드와 같다', () => {
  let n = 0; for (const g of G) { const b = bars(g); g.i.forEach((i, k) => { const x = F.read(b, i); Object.keys(g.val).forEach(q => near(x[q], g.val[q][k])); for (const d of [1, -1]) for (const m of ['break', 'bounce']) { assert.deepEqual(Object.values(F.fit(x, d, m).v), g.fit[d + m][k], `${d}${m} ${i}`); n++; } }); } assert.ok(n > 1000);
});
test("'하락 추세 속 과열'이 켜진 날이 백테스트와 같고 닷새까지만 알린다", () => {
  let n = 0; for (const g of G) { const b = bars(g); for (const i of g.hot) { n++; for (const k of [0, 1, 5, 6]) { if (i + k >= b.length || g.hot.some(z => z > i && z <= i + k)) continue; const q = F.hot(b.slice(0, i + k + 1)); assert.equal(q.date, String(i)); assert.equal(q.ago, k); assert.equal(q.fresh, k <= 5); } if (i > 200 && !g.hot.includes(i - 1)) assert.notEqual((F.hot(b.slice(0, i)) || {}).date, String(i)); } } assert.ok(n >= 5, `신호 ${n}`);
});
test('뒤의 봉을 잘라도 값이 같다', () => { const b = bars(G[0]); for (const i of [260, 431, 650]) assert.deepEqual(F.read(b.slice(0, i + 1)), F.read(b, i)); });
test('상태는 위아래 대칭이고 과열·과매도는 어느 쪽에도 세지 않는다', () => {
  const x = { c: 110, prev: 108, s50: 100, s200: 90, rsi: 60, hist: 1, hist1: .5, vr: 160 }, y = { c: 80, prev: 82, s50: 90, s200: 100, rsi: 40, hist: -1, hist1: -.5, vr: 160 }; assert.equal(F.state(x).lv, 'up2'); assert.equal(F.state(y).lv, 'dn2'); assert.equal(F.state({ ...x, rsi: 75 }).v.rsi, 0); assert.equal(F.state({ ...y, rsi: 25 }).v.rsi, 0); assert.equal(F.state({ ...x, vr: 149 }).v.vol, 0); assert.equal(F.state({ ...x, hist: -1, vr: 100 }).lv, 'mix'); assert.equal(F.state({ ...x, vr: null }).v.vol, 0);
  assert.ok(F.fit(x, 1, 'break').all && F.fit(y, -1, 'break').all); assert.equal(F.fit({ ...x, vr: null }, 1, 'break').v.vol, false);
});
test('봉이 모자라면 말하지 않는다', () => { const b = bars(G[0]); assert.equal(F.read(b.slice(0, 199)), null); assert.equal(F.hot(b.slice(0, 150)), null); assert.equal(F.read([]), null); assert.equal(F.hot(null), null); });
test('화면은 매수 판정을 만들지 않고, Claude 에는 네 지표만 넘긴다', () => {
  const cut = (a, b) => { const i = html.indexOf(a); assert.ok(i > 0, a); return html.slice(i, html.indexOf(b, i)); }, sum = cut('function fourSummaryHtml', 'function renderTechPanel'), facts = cut('function facts(', 'const cur = sym'), pk = cut('function packet(', 'function chartPng'), ch = cut('chart({ sym }) {', 'async macro()');
  assert.doesNotMatch(sum, /매수|(?<!과)매도/); assert.match(sum, /같은 날 비슷한 종목은/); assert.match(sum, /LinesUI\.closed/); [facts, pk].forEach(t => assert.doesNotMatch(t, /bollinger|볼린저|smaSeries\(cl, 20|\[20, 50/)); assert.doesNotMatch(ch, /전략 판정|boardJson/); assert.match(ch, /\$\{FOUR\}/); assert.match(cut('opinion({ sym }) {', 'async macrofit'), /\$\{FOUR\}/);
});
