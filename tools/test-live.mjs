// 실행: node --test test-live.mjs — 네트워크를 쓰지 않는다(시계·타이머·소켓을 넣어 준다)
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
globalThis.window = {}; (0, eval)(/<script id="mod-live">([\s\S]*?)<\/script>/.exec(fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8'))[1]); const L = window.Live._;
const FX = JSON.parse(fs.readFileSync(new URL('./live-perp-fixture.json', import.meta.url))), LIST = L.perpList(FX);
// 2026-12-24에 실제로 받은 메시지
const CAP = { eur: 'CghFVVJVU0Q9WBXeAok/GMC9/p/VaCoDQ0NZMA44AUVh+Y0+ZQD8QTvYAQj1AgD8QTv9AmH5jT4=', krw: 'CgVLUlc9WBWFo6ZEGIC9lp/VaCoDQ0NZMA44AUUQxJC+ZQDsccDYAQj1AgDsccD9AhDEkL4=', nvda: 'CgROVkRBFdejDEMY0Iv/n9VoKgNOTVMwCDgCRfXKVr9lAFKYv9gBBPUCABQuvv0CpED3vQ==',
  btc: 'CgdCVEMtVVNEFekJPUcYkM3+n9VoIgNVU0QqA0NDQzApOAFFwJdKQEiAgPyw6QFVxLBCR13XOTdHZSCduUR9eJg3R7ABgID8sOkB2AEE4AGAgPyw6QHoAYCA/LDpAfIBA0JUQ4ECAAAAYHIyc0GJAgAAcqGmW2xC9QIgnblE/QLAl0pA' };
const enc = f => { const o = [], vi = n => { while (n > 127) { o.push(n % 128 + 128); n = Math.floor(n / 128); } o.push(n); }; f.forEach(([k, w, v]) => { vi(k * 8 + w); if (w === 0) vi(v); else if (w === 5) o.push(...new Uint8Array(new Float32Array([v]).buffer)); else { const b = new TextEncoder().encode(v); vi(b.length); o.push(...b); } }); return btoa(String.fromCharCode(...o)); };
const T0 = 1798149000000;
function world({ fetch } = {}) {
  let t = T0, id = 0; const tm = new Map(), socks = [], ev = {}, store = {}, doc = { hidden: false, addEventListener: (k, f) => { ev[k] = f; } };
  class WS { constructor(u) { this.url = u; this.readyState = 0; this.sent = []; socks.push(this); } send(m) { this.sent.push(JSON.parse(m)); } close() { this.readyState = 3; this.closed = true; } open() { this.readyState = 1; this.onopen(); } msg(o) { this.onmessage && this.onmessage({ data: JSON.stringify(o) }); } die() { this.readyState = 3; this.onclose && this.onclose({}); } }
  const E = { now: () => t, random: () => 0, setTimeout: (f, ms) => { tm.set(++id, { at: t + ms, f }); return id; }, clearTimeout: i => tm.delete(i), WebSocket: WS, doc, win: { addEventListener: (k, f) => { ev[k] = f; } }, fetch, storage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } } };
  const run = ms => { const end = t + ms; for (;;) { const n = [...tm].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!n) break; tm.delete(n[0]); t = Math.max(t, n[1].at); n[1].f(); } t = end; };
  return { A: L.make(E), E, socks, run, store, ev, live: () => socks.filter(s => !s.closed && s.readyState < 3), hide: h => { doc.hidden = h; ev.visibilitychange(); }, timers: () => tm.size };
}
const SPOT = { kind: 'spot', symbol: 'BTCUSDT', base: 'BTC', quote: 'USDT' }, PERP = { kind: 'perp', symbol: 'AAPLUSDT', base: 'AAPL', quote: 'USDT' };
const D = (p = 100) => ({ stream: 'btcusdt@depth20@1000ms', data: { lastUpdateId: 1, bids: [[String(p), '2.0'], [String(p - 1), '1.0']], asks: [[String(p + 1), '3.0'], [String(p + 2), '0.5']] } });
const TR = (id, m, q = '0.5') => ({ stream: 'x@trade', data: { e: 'trade', t: id, p: '100.5', q, T: T0, m } });

test('해독: 받아 둔 메시지', () => {
  const b = L.toQuote(L.decode(CAP.btc), 5); assert.deepEqual([b.sym, b.price, b.time, b.hours, b.dayVolume, b.high, b.low, b.open, b.currency, b.change, b.changePct, b.at], ['BTC-USD', 48393.91, 1798148445000, 'reg', 31324078080, 49840.77, 46905.84, 47000.47, 'USD', 1484.91, 3.165512, 5]);
  const n = L.toQuote(L.decode(CAP.nvda), 1); assert.equal(n.sym, 'NVDA'); assert.equal(n.price, 140.64); assert.equal(n.hours, 'post'); assert.equal(n.high, null); assert.equal(n.dayVolume, null); assert.equal(n.currency, null); assert.ok(n.change < 0);
  assert.equal(L.toQuote(L.decode(CAP.krw), 1).price, 1333.11); assert.equal(L.toQuote(L.decode(CAP.eur), 1).sym, 'EURUSD=X');
});
test('해독: 0이라 빠진 칸, 모르는 칸, 잘린 자료', () => {
  const f = [[1, 2, 'AAPL'], [2, 5, 345.5], [3, 0, T0 * 2], [6, 0, 8], [99, 2, 'zz']], q = L.toQuote(L.decode(enc(f)), 1); assert.deepEqual([q.hours, q.change, q.changePct, q.time], ['pre', 0, 0, T0]);
  assert.equal(L.toQuote(L.decode(enc(f.map(x => x[0] === 6 ? [6, 0, 41] : x))), 1).hours, null); assert.equal(L.toQuote(L.decode(enc([...f, [7, 0, 3]])), 1).hours, 'over');
  assert.equal(L.decode(CAP.btc.slice(0, 40)), null); assert.equal(L.decode('%%'), null); assert.equal(L.toQuote(L.decode(enc([[1, 2, 'A']])), 1), null);
});
test('종목 짝: 확실한 것만', () => {
  const m = s => (L.matchPerp(s, LIST) || {}).symbol || null, eq = (o) => Object.entries(o).forEach(([k, v]) => assert.equal(m(k), v, k));
  eq({ AAPL: 'AAPLUSDT', NVDA: 'NVDAUSDT', 'BRK-B': 'BRKBUSDT', BB: 'BBXUSDT', STX: 'STXXUSDT', NFLX: 'NFLXUSDT', '005930.KS': 'SAMSUNGUSDT', '000660.KS': 'SKHYNIXUSDT', '005380.KS': 'HYUNDAIUSDT', '009150.KS': 'SAMSUNGEMUSDT', '042700.KS': 'HANMIUSDT', '066570.KS': 'LGELECTRONICSUSDT', '035420.KS': 'NAVERUSDT', '069500.KS': 'KODEX200USDT' });
  eq({ JD: null, BYD: null, BBX: null, STXX: null, BRKB: null, 'BRK-A': null, HANMI: null, NAVER: null, SAMSUNG: null, '005930.KQ': null, '128940.KS': null, '^GSPC': null, 'KRW=X': null, 'GC=F': null, BTC: null, OPENAI: null, ANTHROPIC: null, TSMC: null, constructor: null, 'AAPL.MX': null });
  assert.equal(L.matchPerp('AAPL', [...LIST, ['AAPL2USDT', 'AAPL', 'U']]), null, '둘이면 고르지 않는다'); assert.equal(L.matchPerp('CVX', [['CVXUSDT', 'CVX', 'U']]), null);
  const c = { 'BTC-USD': 'BTC', 'ETH-USD': 'ETH', 'UNI7083-USD': 'UNI', 'SUI20947-USD': 'SUI', '1INCH-USD': '1INCH', 'BANANAS31-USD': 'BANANAS31', 'SUI-USD': null, 'ARB-USD': null, 'TON-USD': null, 'BTC-EUR': null, 'BTC=F': null, AAPL: null }; for (const k in c) assert.equal(L.spotBase(k), c[k], k);
});
test('호가: 현물·선물 모양, 체결 방향, 중복, 60개, 5분 합계', () => {
  const s = L.bookNew(T0); assert.equal(L.bookTake(s, D(), T0), 'book'); assert.deepEqual(s.bids[0], [100, 2]); assert.deepEqual(s.asks[0], [101, 3]);
  L.bookTake(s, { data: { e: 'depthUpdate', b: [['9', '1'], ['10', '1'], ['8', '0']], a: [['12', '1'], ['11', '1']] } }, T0); assert.deepEqual([s.bids, s.asks], [[[10, 1], [9, 1]], [[11, 1], [12, 1]]]);
  assert.equal(L.bookTake(s, TR(1, true), T0), 'trade'); assert.equal(L.bookTake(s, TR(1, true), T0), null); L.bookTake(s, { data: { e: 'aggTrade', a: 2, p: '1', q: '2', T: T0, m: false } }, T0 + 1000);
  let v = L.bookView(s, SPOT, T0 + 1000); assert.deepEqual([v.buyVol, v.sellVol, v.trades[0].buy, v.trades[1].buy, v.since], [2, .5, true, false, T0]);
  v = L.bookView(s, SPOT, T0 + 300500); assert.deepEqual([v.buyVol, v.sellVol, v.since], [2, 0, T0 + 500]);
  for (let i = 3; i < 2003; i++) L.bookTake(s, TR(i, false, '1'), T0 + i * 1000); assert.equal(s.trades.length, 60); assert.equal(s.trades[0].id, 2002); assert.equal(s.sum.length, 300); assert.equal(L.bookView(s, SPOT, T0 + 2002000).buyVol, 300);
  L.bookTake(s, { data: { e: '24hrTicker', c: '5', p: '-1', P: '-2', h: '6', l: '4', v: '9' } }, T0); assert.deepEqual(s.tick, { last: 5, change: -1, changePct: -2, high: 6, low: 4, vol: 9 });
  assert.equal(L.bookTake(s, { result: null, id: 1 }, T0), null); assert.equal(L.bookTake(s, null, T0), null);
});
test('시세: 연결 하나, 참조 세기, 마지막 값, 해제', () => {
  const w = world(), a = [], b = [], states = []; w.A.onState(s => states.push(s.yahoo)); const offA = w.A.quotes(['BTC-USD', 'NVDA'], q => a.push(q)); assert.equal(w.socks.length, 1); assert.equal(w.A.state().yahoo, 'connecting');
  const y = w.socks[0]; y.open(); assert.deepEqual(y.sent, [{ subscribe: ['BTC-USD', 'NVDA'] }]); assert.equal(w.A.state().yahoo, 'live'); y.msg({ type: 'pricing', message: CAP.btc }); assert.equal(a.length, 1); assert.equal(w.A.last('BTC-USD').price, 48393.91); assert.equal(w.A.last('NVDA'), null);
  const offB = w.A.quotes(['BTC-USD', 'KRW=X'], q => b.push(q)); assert.equal(b.length, 0, '바로가 아니라 다음 차례에'); w.run(0); assert.equal(b.length, 1); assert.deepEqual(y.sent[1], { subscribe: ['KRW=X'] });
  const offC = w.A.quotes(['BTC-USD'], () => assert.fail('해제 뒤 호출')); offC(); w.run(0);
  offA(); offA(); w.run(2000); assert.deepEqual(y.sent[2], { unsubscribe: ['NVDA'] }); offB(); w.run(1000); assert.equal(w.live().length, 1); w.run(1000); assert.equal(w.live().length, 0); assert.equal(w.A.state().yahoo, 'off'); assert.deepEqual(states, ['connecting', 'live', 'off']); assert.equal(w.timers(), 0);
});
test('시세: 끊기면 1·2·4초 뒤 다시 잇고 전부 다시 구독', () => {
  const w = world(); w.A.quotes(['BTC-USD'], () => {}); w.A.quotes(['NVDA'], () => { throw new Error('화면 오류'); }); w.socks[0].open(); w.socks[0].die(); assert.equal(w.A.state().yahoo, 'lost'); w.run(999); assert.equal(w.socks.length, 1); w.run(1); assert.equal(w.socks.length, 2); assert.equal(w.A.state().yahoo, 'lost');
  w.socks[1].die(); w.run(1999); assert.equal(w.socks.length, 2); w.run(1); assert.equal(w.socks.length, 3); w.socks[2].open(); assert.deepEqual(w.socks[2].sent[0], { subscribe: ['BTC-USD', 'NVDA'] }); const warn = console.warn; console.warn = () => {}; w.socks[2].msg({ type: 'pricing', message: CAP.nvda }); console.warn = warn; assert.equal(w.A.last('NVDA').price, 140.64);
  for (let i = 0; i < 9; i++) { w.socks.at(-1).die(); const n = w.socks.length; w.run(30000); assert.ok(w.socks.length > n); } w.ev.offline(); assert.equal(w.A.state().yahoo, 'lost'); const n = w.socks.length; w.ev.online(); assert.equal(w.socks.length, n + 1);
});
test('시세: 100종목이 넘으면 연결을 나누고 빈칸을 다시 쓴다', () => {
  const w = world(), many = Array.from({ length: 130 }, (_, i) => 'S' + i), off = w.A.quotes(many, () => {}); assert.equal(w.socks.length, 2); w.socks.forEach(s => s.open()); assert.deepEqual(w.socks.map(s => s.sent[0].subscribe.length), [100, 30]);
  w.A.quotes(['S5', 'S120'], () => {}); off(); w.run(2000); assert.equal(w.live().length, 2); w.A.quotes(['NEW'], () => {}); assert.deepEqual(w.socks[0].sent.at(-1), { subscribe: ['NEW'] });
  const z = world(); z.A.quotes(Array.from({ length: 900 }, (_, i) => 'S' + i), () => {}); assert.equal(z.socks.length, 5);
});
test('호가: connecting → live → stale → lost, 새 자료가 오면 live', () => {
  const w = world(), g = []; const off = w.A.book(SPOT, b => g.push(b)); w.run(0); assert.equal(g[0].state, 'connecting'); const s = w.socks[0]; assert.equal(s.url, 'wss://stream.binance.com:9443/stream?streams=btcusdt@depth20@1000ms/btcusdt@trade/btcusdt@ticker'); s.open(); s.msg(D()); assert.equal(g.at(-1).state, 'live'); assert.equal(w.A.state().book, 'live');
  w.run(9000); s.msg(D(101)); w.run(9999); assert.equal(g.at(-1).state, 'live'); s.msg(TR(1, false)); w.run(1); assert.equal(g.at(-1).state, 'stale', '체결은 호가 시계를 되돌리지 않는다'); assert.equal(g.at(-1).time, T0 + 9000); w.run(19999); assert.equal(g.at(-1).state, 'stale'); w.run(1); assert.equal(g.at(-1).state, 'lost'); assert.equal(w.A.state().book, 'lost');
  assert.ok(s.closed); w.run(1000); const s2 = w.socks[1]; s2.open(); assert.equal(g.at(-1).state, 'lost'); s2.msg(D(102)); assert.equal(g.at(-1).state, 'live'); assert.equal(g.at(-1).bids[0][0], 102); s2.die(); assert.equal(g.at(-1).state, 'lost'); off(); w.run(2000); assert.equal(w.live().length, 0); assert.equal(w.A.state().book, 'off'); assert.equal(w.timers(), 0);
});
test('호가: 처음부터 조용하면 30초 뒤 lost', () => { const w = world(), g = []; w.A.book(SPOT, b => g.push(b.state)); w.socks[0].open(); w.run(29999); assert.deepEqual(g, ['connecting']); w.run(1); assert.equal(g.at(-1), 'lost'); });
test('호가: 1초에 다섯 번까지, 마지막 값은 꼭 전달', () => {
  const w = world(), g = []; w.A.book(SPOT, b => g.push(b)); w.socks[0].open(); w.socks[0].msg(D()); w.run(300); g.length = 0; for (let i = 1; i <= 100; i++) { w.run(10); w.socks[0].msg(D(100 + i)); } assert.ok(g.length <= 5, '받은 횟수 ' + g.length); w.run(200); assert.equal(g.at(-1).bids[0][0], 200);
});
test('선물: 연결 둘, 체결 연결만 끊기면 호가는 그대로이고 합계는 새로', () => {
  const w = world(), g = []; const o1 = w.A.book(PERP, b => g.push(b)), o2 = w.A.book({ ...PERP }, () => {}); assert.deepEqual(w.socks.map(s => s.url), ['wss://fstream.binance.com/public/stream?streams=aaplusdt@depth20@500ms', 'wss://fstream.binance.com/market/stream?streams=aaplusdt@aggTrade/aaplusdt@ticker']);
  const [d, m] = w.socks; d.open(); m.open(); d.msg({ data: { e: 'depthUpdate', b: [['9', '1']], a: [['10', '1']] } }); m.msg({ data: { e: 'aggTrade', a: 7, p: '9', q: '4', T: 1, m: false } }); w.run(200); assert.equal(g.at(-1).buyVol, 4); m.die(); assert.equal(g.at(-1).state, 'live'); w.run(1000); w.socks[2].open(); d.msg({ data: { b: [['9', '1']], a: [['10', '1']] } }); w.run(200); assert.equal(g.at(-1).buyVol, 0); assert.equal(g.at(-1).since, T0 + 1200); assert.equal(g.at(-1).trades.length, 1);
  o1(); w.run(3000); assert.equal(w.live().length, 2); o2(); w.run(1000); w.A.book(PERP, () => {}); w.run(5000); assert.equal(w.live().length, 2, '금방 다시 보면 끊지 않는다'); w.A.book({ kind: 'x', symbol: 'a/b' }, () => assert.fail())();
});
const tick = () => new Promise(r => setImmediate(r)), REST = (w, o) => async u => { o.urls.push(u); if (o.bad) throw new Error('x'); return { ok: true, status: 200, json: async () => u.includes('/ticker/24hr') ? { lastPrice: '9.5', priceChange: '1', priceChangePercent: '2', highPrice: '10', lowPrice: '8', volume: '7' } : { lastUpdateId: 5, bids: [[String(o.p), '1']], asks: [[String(o.p + 1), '1']] } }; };
const go = async (w, ms) => { for (let i = 0; i < ms; i += 500) { w.run(500); await tick(); } };
test('조용한 호가: 연결은 말이 없어도 지금 호가를 물어 live로 두고, 바뀐 것을 못 들었으면 새로 잇는다', async () => {
  const o = { urls: [], p: 100 }, w = world({ fetch: REST(null, o) }), g = [], off = w.A.book(PERP, b => g.push(b)); w.socks[0].open(); w.socks[1].open(); await go(w, 500);
  assert.equal(g.at(-1).state, 'live'); assert.equal(g.at(-1).bids[0][0], 100); assert.equal(g.at(-1).tick.last, 9.5); assert.deepEqual(o.urls.map(u => u.split('/v1/')[1]), ['ticker/24hr?symbol=AAPLUSDT', 'depth?limit=20&symbol=AAPLUSDT']);
  await go(w, 120000); assert.ok(g.every(b => b.state === 'live' || b.state === 'connecting')); assert.equal(w.socks.length, 2, '멀쩡하면 다시 잇지 않는다'); assert.ok(o.urls.length < 20);
  o.p = 200; await go(w, 7500); assert.equal(g.at(-1).bids[0][0], 200); w.socks[0].msg({ data: { b: [['200', '1']], a: [['201', '1']] } }); await go(w, 5000); assert.equal(w.socks.length, 2, '스트림이 곧 따라오면 그대로');
  o.p = 300; await go(w, 12000); assert.equal(w.socks.length, 4, '스트림이 놓치면 죽은 연결로 본다'); w.socks[2].open(); w.socks[3].open(); await go(w, 500); assert.equal(g.at(-1).state, 'live');
  const n = o.urls.length; for (let i = 0; i < 40; i++) { w.socks[2].msg(D(300 + i)); await go(w, 500); } assert.equal(o.urls.length, n, '스트림이 말하면 묻지 않는다');
  off(); await go(w, 3000); assert.equal(w.live().length, 0); assert.equal(w.timers(), 0);
});
test('조용한 호가: 다시 이은 연결도 말이 없으면 계속 다시 해 보고, 조회가 되면 돌아온다', async () => {
  const o = { urls: [], p: 100, bad: true }, w = world({ fetch: REST(null, o) }), g = []; w.A.book(SPOT, b => g.push(b.state)); w.socks[0].open(); await go(w, 31000); assert.equal(g.at(-1), 'lost'); await go(w, 1500); assert.equal(w.socks.length, 2); w.socks[1].open(); await go(w, 1000); assert.equal(g.at(-1), 'lost'); o.bad = false; await go(w, 8000); assert.equal(g.at(-1), 'live');
});
test('조용한 호가: 잠깐 숨겼다 돌아와도 끊겼다고 하지 않는다', async () => {
  const o = { urls: [], p: 100 }, w = world({ fetch: REST(null, o) }), g = []; w.A.book(PERP, b => g.push(b.state)); w.socks[0].open(); w.socks[1].open(); await go(w, 1000); w.hide(true); g.length = 0; await go(w, 45000); assert.equal(g.length, 0); w.hide(false); assert.equal(g[0], 'live'); assert.equal(w.socks.length, 2);
});
test('선물: 체결 연결이 끊기면 다시 이어지기 전에도 합계를 비운다', () => {
  const w = world(), g = []; w.A.book(PERP, b => g.push(b)); const [d, m] = w.socks; d.open(); m.open(); d.msg({ data: { b: [['9', '1']], a: [['10', '1']] } }); m.msg({ data: { e: 'aggTrade', a: 7, p: '9', q: '4', T: 1, m: false } }); w.run(200); assert.equal(g.at(-1).buyVol, 4); m.die(); w.run(200); assert.equal(g.at(-1).buyVol, 0); assert.equal(g.at(-1).state, 'live');
});
test('숨김: 60초 뒤 닫고, 보이면 다시 잇는다. 숨은 동안 알리지 않는다', () => {
  const w = world(), g = [], q = []; w.A.book(SPOT, b => g.push(b)); w.A.quotes(['BTC-USD'], x => q.push(x)); w.socks.forEach(s => s.open()); w.socks[0].msg(D()); w.run(300); const n = g.length;
  w.hide(true); w.socks[0].msg(D(150)); w.socks[1].msg({ type: 'pricing', message: CAP.btc }); w.run(5000); assert.equal(g.length, n); assert.equal(q.length, 0); w.hide(false); assert.equal(g.at(-1).bids[0][0], 150); assert.equal(q.length, 1); assert.equal(w.socks.length, 2);
  w.hide(true); for (let i = 0; i < 11; i++) { w.run(5000); w.socks[0].msg(D()); } w.run(4999); assert.equal(w.live().length, 2); w.run(1); assert.equal(w.live().length, 0); assert.deepEqual(w.A.state(), { yahoo: 'off', book: 'off' }); w.run(600000); assert.equal(w.socks.length, 2, '쉬는 동안 다시 잇지 않는다');
  w.hide(false); assert.equal(w.live().length, 2); assert.equal(g.at(-1).state, 'connecting'); assert.equal(g.at(-1).bids.length, 0); w.live().forEach(s => s.open()); w.live()[0].url.includes('binance') ? w.live()[0].msg(D(7)) : w.live()[1].msg(D(7)); assert.equal(g.at(-1).state, 'live');
});
test('호가 찾기: 하루 기억, 통신 오류는 기억하지 않음', async () => {
  let n = 0, bad = false; const res = (o, ok = true) => ({ ok, status: ok ? 200 : 400, json: async () => o });
  const w = world({ fetch: async u => { n++; if (bad) throw new Error('x'); return u.includes('fapi') ? res(FX) : u.includes('BTCUSDT') ? res({ symbols: [{ symbol: 'BTCUSDT', status: 'TRADING', baseAsset: 'BTC' }] }) : u.includes('XRPUSDT') ? res({ symbols: [{ symbol: 'XRPUSDT', status: 'BREAK', baseAsset: 'XRP' }] }) : res({ code: -1121 }, false); } });
  assert.deepEqual(await w.A.bookSource('BTC-USD'), SPOT); await w.A.bookSource('BTC-USD'); assert.equal(n, 1); assert.equal(await w.A.bookSource('XRP-USD'), null); assert.equal(await w.A.bookSource('ETH-USD'), null); await w.A.bookSource('ETH-USD'); assert.equal(n, 3);
  assert.equal(await w.A.bookSource('^GSPC'), null); assert.equal(await w.A.bookSource(undefined), null); assert.equal(n, 3, '짝이 있을 수 없으면 묻지 않는다');
  bad = true; await assert.rejects(w.A.bookSource('AAPL')); await assert.rejects(w.A.bookSource('SOL-USD'), '모르는 것을 없다고 하지 않는다'); bad = false; assert.deepEqual((await Promise.all(['AAPL', '005930.KS', 'JD'].map(w.A.bookSource))).map(x => x && x.symbol), ['AAPLUSDT', 'SAMSUNGUSDT', null]); assert.equal(n, 6, '목록은 한 번만');
  assert.ok(w.store.pentanalyst_sync_live_perp.length < 2000); w.run(864e5); await w.A.bookSource('NVDA'); assert.equal(n, 7);
});
