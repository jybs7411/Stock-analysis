// 가격 사다리(mod-ladder)의 순수 함수 검사: node --test test-ladder.mjs
// 차례·묶기·접기·거리·막대가 맞는지, 앱 자료가 없거나 어긋나도 조용히 빼는지 본다. index.html 에 넣은 뒤에는 <script id="mod-ladder"> 에서 읽는다
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url)), src = /<script id="mod-ladder">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(dir, '..', 'index.html'), 'utf8'))[1];
const G = ['currentAnalysisData', 'analysisInputs', 'SYM_BAR', 'ruleForSym', 'localStorage'];
function load(app = {}) { const w = { ...app.window }; new Function('window', ...G, src)(w, ...G.map(k => app[k])); return w.PriceLadder; }
const P = load(), it = (v, t = 'x' + v, x = {}) => ({ v, k: t, t, s: 's', ...x }), rows = m => m.rows.filter(r => r.type === 'row'), near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);

test('높은 값부터 서고 현재가가 가운데 있다', () => {
  const m = P.build({ price: 100, items: [it(95), it(110), it(103), it(90)] });
  assert.deepEqual(m.rows.map(r => r.type === 'now' ? 'now' : r.v), [110, 103, 'now', 95, 90]); near(rows(m)[0].dist, 10); near(rows(m)[3].dist, -10); assert.deepEqual(m.near, { up: 2, dn: 2 });
});
test('0.25% 안쪽은 묶되, 이어서 번지거나 현재가를 건너뛰어 묶지 않는다', () => {
  const m = P.build({ price: 100, items: [it(110), it(110.2), it(110.4), it(100.1), it(99.9)] });
  assert.deepEqual(rows(m).map(r => r.labels.map(x => x.v)), [[110.4], [110, 110.2], [100.1], [99.9]]);
});
test('묶은 줄의 값은 실제로 있는 값이다: 내 가격 먼저, 없으면 현재가에 가까운 값', () => {
  const a = rows(P.build({ price: 100, items: [it(95), it(95.1), it(94.95, '내 값', { strong: true })] }))[0]; assert.equal(a.v, 94.95); assert.equal(a.labels.length, 3); assert.equal(a.labels[0].t, '내 값'); assert.ok(a.strong);
  assert.equal(rows(P.build({ price: 100, items: [it(95), it(95.1)] }))[0].v, 95.1);
});
test('먼 가격은 접지만 위아래로 가까운 세 줄은 남긴다', () => {
  const items = [120, 130, 140, 150, 160, 101, 60, 70].map(v => it(v)), m = P.build({ price: 100, items });
  assert.deepEqual(m.rows.map(r => r.type === 'far' ? `${r.side}${r.n}` : r.type === 'now' ? 'now' : r.v), ['up3', 130, 120, 101, 'now', 70, 60]); assert.deepEqual(m.far, { up: 3, dn: 0 });
  const o = P.build({ price: 100, items, open: { up: true } }); assert.deepEqual(o.rows.map(r => r.type === 'far' ? 'fold' : r.type === 'now' ? 'now' : r.v), [160, 150, 140, 'fold', 130, 120, 101, 'now', 70, 60]);
  assert.equal(P.build({ price: 100, items, max: 70 }).far.up, 0);
  assert.equal(P.build({ price: 100, items: [...items, it(170, '내 값', { strong: true })] }).rows[0].my, true);
});
test('막대는 위아래가 같은 자를 쓰고 0~1이다', () => {
  const m = P.build({ price: 100, items: [it(110), it(95)] }); near(rows(m)[0].pos, 1); near(rows(m)[1].pos, .5);
  assert.ok(rows(P.build({ price: 100, items: [it(100.5)] }))[0].pos < .2, '가까운 가격만 있을 때 막대가 꽉 차지 않는다');
  for (const r of rows(P.build({ price: 7, items: Array.from({ length: 60 }, (_, i) => it(1 + i * .37)), open: { up: true, dn: true } }))) assert.ok(r.pos >= 0 && r.pos <= 1);
});
test('현재가와 같은 값은 현재가 줄에 붙는다', () => { const m = P.build({ price: 100, items: [it(100, '전일 종가')] }); assert.equal(rows(m).length, 0); assert.equal(m.rows[0].labels[0].t, '전일 종가'); });
test('현재가가 이미 넘은 최고·최저값은 뺀다', () => { assert.deepEqual(rows(P.build({ price: 100, items: [it(99, 'h', { edge: 'hi' }), it(101, 'l', { edge: 'lo' }), it(102, 'h2', { edge: 'hi' })] })).map(r => r.v), [102]); });
test('빈 값·이상한 값에도 멈추지 않는다', () => {
  for (const price of [null, undefined, '', 0, -1, NaN, 'abc', Infinity]) assert.equal(P.build({ price, items: [it(1)] }).ok, false); assert.equal(P.build().ok, false);
  const m = P.build({ price: '100', items: [null, {}, it(NaN), it(0), it(-5), it('99'), { v: 98 }, it(97), it(97)] }); assert.deepEqual(rows(m).map(r => r.v), [97]); assert.equal(rows(m)[0].labels.length, 1);
  assert.deepEqual(P.build({ price: 5 }).rows.map(r => r.type), ['now']);
});
test('입력을 고치지 않는다', () => { const items = Object.freeze([it(95), it(110)].map(Object.freeze)); P.build({ price: 100, items }); assert.deepEqual(items.map(x => x.v), [95, 110]); });

// 앱 자료 모으기: 가짜 앱 상태로
const DAY = 86400, now = Math.floor(Date.now() / 1000 / DAY) * DAY, H = Array.from({ length: 260 }, (_, i) => ({ t: now - (259 - i) * DAY, date: new Date((now - (259 - i) * DAY) * 1000).toISOString().slice(0, 10), open: 100, high: 102, low: 98, close: 100 }));
H[259].close = 500;   // 진행 중인 봉
const app = (x = {}) => ({ currentAnalysisData: { ticker: 'AAA', price: '101.00', history: H, high52: 130, low52: 80, targetAvg: 999 }, analysisInputs: { upperTicker: 'AAA', market: { currency: 'USD' }, fundamentals: { targetMin: 90, targetAvg: 120, targetMax: 150, numAnalysts: 7 } }, SYM_BAR: { quotes: {} },
  ruleForSym: () => ({ v: 'hold', lv: { support: 97, buy: 97.97, stop: 0, sell: 116 } }), localStorage: { getItem: () => JSON.stringify({ items: { AAA: { alerts: [{ type: 'priceAbove', value: 125, enabled: true }, { type: 'priceBelow', value: 85, enabled: false }, { type: 'rsiAbove', value: 70, enabled: true }] } } }) },
  window: { LinesUI: { closed: h => h.slice(0, -1) }, PF: { model: () => ({ rows: [{ sym: 'AAA', avg: 93 }], A: { bad: {} } }) }, watchSymbols: () => [{ sym: 'AAA', buy: null, stop: 88, goal: null }] }, ...x });
const get = (a, ctx) => Object.fromEntries(load(a).items(ctx).map(x => [x.k, x]));
test('앱에 있는 값을 그대로 모은다', () => {
  const g = get(app()); assert.equal(g.ma20.v, 100, '진행 중인 봉은 평균에 넣지 않는다'); assert.equal(g.ma200.v, 100); assert.equal(g.support.v, 97); assert.equal(g.ruleBuy.t, '규칙 매수가'); assert.equal(g.ruleStop, undefined, '0인 손절가는 뺀다');
  assert.equal(g.tgAvg.v, 120, 'AI 가 채운 목표가는 쓰지 않는다'); assert.equal(g.tgAvg.s, '애널리스트 7명'); assert.equal(g.avg.v, 93); assert.equal(g.alert.v, 125); assert.equal(g.planStop.v, 88); assert.equal(g.sell, undefined); assert.equal(g.prev.v, 100); assert.equal(g.hi52.v, 130);
  for (const x of load(app()).items()) assert.ok(x.s && x.t, '모든 값에 출처가 있다');
});
test('규칙이 사지 않는 구간으로 보면 규칙 매수가를 적지 않는다', () => { const g = get(app({ ruleForSym: () => ({ v: 'avoid', lv: { support: 97, buy: 98, stop: 90, sell: 110 } }) })); assert.equal(g.ruleBuy, undefined); assert.equal(g.support.v, 97); });
test('종목 바의 시세를 먼저 쓰고, 오늘 새로 쓴 최고가가 52주 최고가 된다', () => {
  const g = get(app({ SYM_BAR: { quotes: { AAA: { t: 1, q: { price: 134, prevClose: 129, open: 131, high: 135, low: 128, high52: 131, low52: 79, time: Math.floor(Date.now() / 1000), currency: 'USD' } } } } })); assert.equal(g.high.v, 135); assert.equal(g.high.t, '오늘 고가'); assert.equal(g.prev.v, 129); assert.equal(g.hi52.v, 135); assert.equal(g.lo52.v, 79);
  const o = get(app({ SYM_BAR: { quotes: { AAA: { t: 1, q: { price: 134, prevClose: 129, high: 135, low: 128, time: Math.floor(Date.now() / 1000) - 3 * DAY } } } } })); assert.equal(o.high.t, '최근 장 고가'); assert.equal(o.prev.t, '그 전날 종가');
});
test('다른 종목의 분석 자료는 섞이지 않고, 내 값은 뺄 수 있다', () => {
  const g = get(app({ ruleForSym: () => null }), { sym: 'BBB' }); assert.deepEqual(Object.keys(g), []);
  const n = get(app(), { mine: false, sellLine: 95 }); for (const k of ['avg', 'alert', 'planStop', 'sell']) assert.equal(n[k], undefined); assert.ok(n.ma20);
  assert.equal(get(app(), { sellLine: { line: 95 } }).sell.v, 95);
});
test('장부 매수가가 시세와 어긋나면 빼고, 앱 자료가 하나도 없어도 멈추지 않는다', () => {
  const a = app(); a.window.PF.model = () => ({ rows: [{ sym: 'AAA', avg: 93 }], A: { bad: { AAA: 'price' } } }); assert.equal(get(a).avg, undefined);
  assert.deepEqual(load().items(), []); assert.deepEqual(load({ currentAnalysisData: { ticker: 'AAA', price: '', history: [] } }).items(), []);
});
