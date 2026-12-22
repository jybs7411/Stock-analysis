// 모의투자 엔진 테스트: node --test tools/test-sim.mjs
//  index.html 의 <script id="mod-sim-engine"> 를 vm 에서 실행해(브라우저 없이) 체결 순서·분할·배당·예약금·R·곡선·합치기·연습을 손으로 풀 수 있는 입력으로 검사한다.
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = process.env.SIM_SRC ? fs.readFileSync(process.env.SIM_SRC, 'utf8')
  : (/<script id="mod-sim-engine">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8')) || [])[1];
if (!src) { console.error('mod-sim-engine 스크립트를 찾지 못했습니다'); process.exit(1); }
const box = { window: {}, console }; vm.createContext(box); vm.runInContext(src, box);
const E = box.window.SimEngine;
const plain = o => JSON.parse(JSON.stringify(o));
const close = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${a} ≠ ${b}`);

const H = 36e5, M = 6e4, ms = s => Date.parse(s);
const T0 = ms('2026-03-02T15:00:00Z');      // 월요일 뉴욕 10:00
const free = (o = {}) => E.fresh({ id: 'a', start: { KRW: 1e7, USD: 10000 }, fee: { USD: 0, KRW: 0 }, tax: { USD: 0, KRW: 0 }, slip: { USD: 0, KRW: 0 }, divTax: { USD: 15, KRW: 15.4 }, ...o });
let seq = 0;
const mk = (o = {}) => { const A = free(o); return { A, W: E.rebuild(A), chk: {} }; };
const q = (price, time = T0, state = 'REGULAR') => ({ price, time, state });
const put = (X, p, Q, now) => E.place(X.A, X.W, { id: 'o' + (++seq), sym: 'AAA', name: 'AAA', cur: 'USD', side: 'buy', type: 'market', ...p }, Q, now ?? Q.time);
const bar = (s, o, h, l, c, len = 5 * M) => ({ s, e: s + len, date: new Date(s - 5 * H).toISOString().slice(0, 10), o, h, l, c });
const run = (X, bars, x = {}) => { const r = E.settle(X.A, X.W, 'AAA', { known: true, splits: [], divs: [], daily: [], today: bars.length ? bars[bars.length - 1].date : '2026-03-02', bars, ...x }, { chk: X.chk }); X.W = r.W; return r; };
const own = X => E.held(X.W, 'AAA');
const same = X => { const R = E.rebuild(X.A); close(R.cash.USD, X.W.cash.USD, 1e-9); close(E.held(R, 'AAA'), own(X), 1e-9); assert.equal(R.bad.length, 0); assert.equal(R.trips.length, X.W.trips.length); };
const N = T0 + 5 * M;                        // 주문 뒤 처음 시작하는 봉
const bought = (g, px = 100, qty = 10) => { const X = mk(); assert.ok(put(X, { qty, g }, q(px)).filled); return X; };
const lastSell = X => X.A.orders.filter(o => o.side === 'sell' && o.status === 'filled').pop();

test('시장가: 장중이면 바로, 닫혀 있거나 오래된 시세면 다음 개장 시가', () => {
  const X = mk(); assert.ok(put(X, { qty: 5 }, q(100)).filled); assert.equal(own(X), 5); close(X.W.cash.USD, 9500);
  for (const Q of [q(100, T0, 'CLOSED'), q(100, T0, null), q(100, T0 - 2 * H)]) {
    const Y = mk(), r = put(Y, { qty: 5 }, Q, T0); assert.equal(r.filled, false); assert.equal(own(Y), 0);
    run(Y, [bar(N, 103, 105, 101, 104)]); assert.equal(own(Y), 5); assert.equal(Y.A.orders[0].price, 103); same(Y);
  }
});

test('갭: 손절은 시가에, 목표는 시가에 판다', () => {
  let X = bought({ stop: 90, target: 110 }); run(X, [bar(N, 85, 88, 84, 86)]); assert.equal(lastSell(X).price, 85); assert.equal(lastSell(X).why, 'stop'); same(X);
  X = bought({ stop: 90, target: 110 }); run(X, [bar(N, 114, 116, 113, 115)]); assert.equal(lastSell(X).price, 114); assert.equal(lastSell(X).why, 'target'); same(X);
});

test('같은 봉에서 손절·목표가 모두 닿으면 손절로 처리하고 표시한다', () => {
  const X = bought({ stop: 95, target: 110 }); run(X, [bar(N, 100, 112, 94, 100)]); assert.equal(lastSell(X).price, 95); assert.equal(lastSell(X).amb, 1); same(X);
});

test('봉 안에서 지정가로 산 주식: 손절은 확실, 목표는 종가가 넘었을 때만', () => {
  const go = (h, l, c) => { const X = mk(); assert.equal(put(X, { qty: 10, type: 'limit', limit: 98, g: { stop: 95, target: 105 } }, q(100)).filled, false); run(X, [bar(N, 100, h, l, c)]); same(X); return X; };
  let X = go(106, 97, 101); assert.equal(own(X), 10);
  X = go(106, 97, 105.5); assert.equal(own(X), 0); assert.equal(lastSell(X).price, 105);
  X = go(106, 94, 101); assert.equal(lastSell(X).price, 95); assert.equal(X.A.orders[0].price, 98);
});

test('역지정 매수: 진입 뒤 손절은 손절선 값으로(진입 전 시가를 쓰지 않는다)', () => {
  const go = c => { const X = mk(); put(X, { qty: 10, type: 'stop', trig: 105, g: { stop: 100 } }, q(98)); run(X, [bar(N, 98, 107, 97, c)]); same(X); return lastSell(X); };
  assert.equal(go(106).price, 100); assert.equal(go(106).amb, 1); assert.equal(go(99).price, 100); assert.equal(go(99).amb, undefined);
});

test('기다리던 매수와 손절이 한 봉에서: 비싼 값부터 차례로', () => {
  const X = bought({ stop: 90 }); put(X, { qty: 5, type: 'limit', limit: 92 }, q(100, T0 + 1)); run(X, [bar(N, 100, 101, 89, 91)]);
  assert.equal(own(X), 0); assert.equal(lastSell(X).qty, 15); assert.equal(lastSell(X).price, 90); same(X);
});

test('추적 손절: 직전까지의 고점으로 먼저 보고, 고점을 올린 뒤 종가를 본다', () => {
  let X = bought({ trail: 10 }); run(X, [bar(N, 101, 130, 100, 110)]); assert.equal(lastSell(X).price, 117); assert.equal(lastSell(X).why, 'trail');
  X = bought({ trail: 10 }); run(X, [bar(N, 101, 130, 100, 120)]); assert.equal(own(X), 10); assert.equal(X.W.pos.AAA.guard.hi, 130);
  run(X, [bar(N, 101, 130, 100, 120), bar(N + 5 * M, 120, 121, 116, 118)]); assert.equal(lastSell(X).price, 117); same(X);
});

test('봉 중간에 넣은 주문은 종가로만 확인한다', () => {
  const at = ms('2026-03-02T15:07:00Z'), b = c => [bar(ms('2026-03-02T15:05:00Z'), 102, 103, 99, c)];
  let X = mk(); put(X, { qty: 1, type: 'limit', limit: 100 }, q(102, at)); run(X, b(101)); assert.equal(own(X), 0);
  X = mk(); put(X, { qty: 1, type: 'limit', limit: 100 }, q(102, at)); run(X, b(99.5)); assert.equal(X.A.orders[0].price, 100);
});

test('5분봉까지 본 뒤 1시간봉으로 이어 보면 이미 본 구간을 다시 쓰지 않는다', () => {
  const X = bought({ stop: 90 }), t = ms('2026-03-03T14:30:00Z'); X.chk[X.W.pos.AAA.guard.id] = { t: t + 35 * M }; run(X, [bar(t, 95, 96, 88, 94, 60 * M)]); assert.equal(own(X), 10); run(X, [bar(t + 60 * M, 94, 95, 89, 92, 60 * M)]); assert.equal(lastSell(X).price, 90);
});

test('절반 목표는 한 번만, 1주면 전부', () => {
  let X = bought({ stop: 90, target: 110, tq: 0.5 }, 100, 3); run(X, [bar(N, 105, 111, 104, 110), bar(N + 5 * M, 111, 112, 110, 112)]); assert.equal(own(X), 2); assert.equal(X.A.orders.filter(o => o.side === 'sell').length, 1);
  run(X, [bar(N + 10 * M, 100, 101, 88, 89)]); assert.equal(own(X), 0); same(X);
  X = bought({ target: 110, tq: 0.5 }, 100, 1); run(X, [bar(N, 105, 111, 104, 110)]); assert.equal(own(X), 0);
});

test('예약금: 시가를 모르는 매수는 5% 여유를 잡고, 넘치면 수량을 줄인다', () => {
  const X = mk({ start: { USD: 1000 } }), C = q(100, T0, 'CLOSED'); assert.equal(put(X, { qty: 9 }, C).ok, true); close(E.reserved(X.A, 'USD'), 945.01);
  assert.equal(put(X, { qty: 1 }, C).err, 'cash'); run(X, [bar(N, 115, 116, 114, 115)]);
  assert.equal(own(X), 8); close(X.W.cash.USD, 80); assert.equal(X.A.orders[0].q0, 9); assert.ok(X.W.cash.USD >= 0); same(X);
});

test('시가가 이미 손절선 아래면 사지 않는다', () => {
  const X = mk(); put(X, { qty: 5, g: { stop: 95 } }, q(100, T0, 'CLOSED')); run(X, [bar(N, 94, 96, 93, 95)]); assert.equal(own(X), 0); assert.equal(X.A.orders[0].status, 'rejected'); assert.equal(X.A.orders[0].rsn, 'gapStop'); assert.equal(E.reserved(X.A, 'USD'), 0);
});

test('당일 주문: 그날이 지나면 만료, 휴장일은 봉이 없어 저절로 건너뛴다', () => {
  let X = mk(); put(X, { qty: 1, type: 'limit', limit: 90, tif: 'day' }, q(100)); run(X, [bar(N, 100, 101, 99, 100), bar(ms('2026-03-03T14:30:00Z'), 88, 89, 87, 88)]); assert.equal(X.A.orders[0].status, 'expired'); assert.equal(own(X), 0);
  X = mk(); const eve = ms('2026-11-26T01:00:00Z'); put(X, { qty: 1, type: 'limit', limit: 90, tif: 'day' }, q(100, eve - 4 * H, 'CLOSED'), eve);
  run(X, [bar(ms('2026-11-27T14:30:00Z'), 100, 101, 99, 100)]); assert.equal(X.A.orders[0].status, 'open'); assert.equal(X.A.orders[0].bd, '2026-11-27');
  run(X, [], { today: '2026-11-27', closed: '2026-11-27' }); assert.equal(X.A.orders[0].status, 'expired');
});

test('분할: 분할 전 봉(소급 조정된 값)이 손절을 잘못 건드리지 않는다', () => {
  const X = bought({ stop: 90 }), wed = '2026-03-04', cash = X.W.cash.USD;
  run(X, [bar(ms('2026-03-03T14:30:00Z'), 51, 52, 49, 50), bar(ms('2026-03-04T14:30:00Z'), 50, 51, 49, 50)], { splits: [{ d: wed, r: 2 }], daily: [{ d: wed, o: 50, c: 50 }], today: wed });
  assert.equal(own(X), 20); const g = X.W.pos.AAA; assert.equal(g.guard.stop, 45); assert.equal(g.lots[0].s0, 45); close(X.W.cash.USD, cash); same(X);
  run(X, [bar(ms('2026-03-05T14:30:00Z'), 46, 47, 44, 45)], { splits: [{ d: wed, r: 2 }], today: '2026-03-05' }); assert.equal(own(X), 0); assert.equal(lastSell(X).price, 45); assert.equal(X.A.log.length, 1); same(X);
});

test('분할 단주는 현금으로, 기다리던 주문도 새 단위로', () => {
  const X = bought(null, 10, 15), day = '2026-03-04'; put(X, { qty: 20, type: 'limit', limit: 8 }, q(10, T0 + 1));
  run(X, [bar(ms('2026-03-04T14:30:00Z'), 100, 101, 95, 100)], { splits: [{ d: day, r: 0.1 }], daily: [{ d: day, o: 100, c: 100 }], today: day });
  assert.equal(own(X), 1); close(X.W.cash.USD, 10000 - 150 + 50); const L = E.live(X.A, X.A.orders[1]); assert.equal(L.qty, 2); close(L.limit, 80); same(X);
});

test('배당: 뒤에 분할이 있어도 받은 돈은 맞고, 두 번 더하지 않는다', () => {
  const X = bought(null), x = { divs: [{ d: '2026-03-05', a: 0.5 }], splits: [{ d: '2026-03-09', r: 2 }], today: '2026-03-10', daily: [{ d: '2026-03-09', o: 50, c: 50 }] }, c = X.W.cash.USD;
  run(X, [], x); close(X.W.cash.USD, c + 8.5); assert.equal(own(X), 20); run(X, [], x); close(X.W.cash.USD, c + 8.5); same(X);
});

test('분할 정보를 모르는 자료(대체 시세)로는 계좌를 건드리지 않는다', () => {
  const X = bought({ stop: 90 }), before = E.canon(X.A); const r = run(X, [bar(N, 50, 51, 49, 50)], { known: false }); assert.equal(r.hold, true); assert.equal(E.canon(X.A), before);
  run(X, [{ ...bar(N, 50, 51, 49, 50), o: null }]); assert.equal(E.canon(X.A), before);
});

test('두 번 정산해도 같고, 확인 기록을 잃어도 같은 결과가 나온다', () => {
  const bars = [bar(N, 100, 104, 97, 103), bar(N + 5 * M, 103, 112, 102, 111), bar(N + 10 * M, 111, 111, 99, 100)];
  const X = bought({ stop: 95, target: 120, trail: 8 }); run(X, bars); const once = E.canon(X.A); run(X, bars); assert.equal(E.canon(X.A), once); X.chk = {}; run(X, bars); assert.equal(E.canon(X.A), once); same(X);
});

test('R: 산 순간의 손절로 고정하고, 0주에서 0주까지를 한 거래로 센다', () => {
  const X = bought({ stop: 90 }); put(X, { qty: 10, g: { stop: 115, mode: 'replace' } }, q(120, T0 + M)); put(X, { side: 'sell', qty: 5 }, q(130, T0 + 2 * M)); assert.equal(E.stats(X.W, 'USD').n, 0);
  put(X, { side: 'sell', qty: 15 }, q(130, T0 + 3 * M)); const R = E.rebuild(X.A), s = E.stats(R, 'USD'); assert.equal(s.n, 1); assert.equal(s.sells, 2); close(R.trips[0].r, 400 / 150);
  const Y = bought({ stop: 90 }); E.setGuard(Y.A, Y.W, 'AAA', { stop: 80 }, 'g1', q(95, T0 + M), T0 + M); run(Y, [bar(N, 85, 86, 79, 80)]); const t = E.rebuild(Y.A).trips[0]; assert.equal(t.low, 1); close(t.r, -2);
});

test('수수료·세금·슬리피지가 있어도 계획한 손절은 정확히 −1R', () => {
  const A = E.fresh({ id: 'a' }), X = { A, W: E.rebuild(A), chk: {} }, z = E.size(A, X.W, { sym: 'AAA', cur: 'USD', entry: 100, stop: 90, eq: 10000, mode: 'risk', value: 1 });
  assert.equal(z.by, 'risk'); assert.ok(z.lossPct <= 1 && z.lossPct > 0.85); put(X, { qty: z.qty, g: { stop: 90 } }, q(100)); run(X, [bar(N, 95, 96, 89, 90)]); const t = E.rebuild(A).trips[0]; close(t.r, -1, 0.01); close(-t.pnl / 100, z.lossPct, 0.02);
});

test('수량: 비중 한도와 현금 한도 중 먼저 걸리는 것', () => {
  const X = mk(), s = o => E.size(X.A, X.W, { sym: 'AAA', cur: 'USD', entry: 100, eq: 10000, mode: 'risk', value: 1, ...o }); let z = s({ stop: 98 }); assert.equal(z.by, 'pos'); assert.equal(z.qty, 20); z = s({ stop: 80 }); assert.equal(z.by, 'risk'); assert.equal(z.qty, 5);
  X.A.rules.maxPosPct = 0; z = s({ stop: 99.5 }); assert.equal(z.by, 'cash'); assert.equal(z.qty, 100); assert.equal(s({ stop: null }), null);
  const b = E.breaches({ ...X.A, rules: { riskPct: 1, maxPosPct: 20, needStop: true } }, X.W, { side: 'buy', sym: 'AAA', qty: 30, stop: null, sz: s({ stop: null, mode: 'qty', value: 30 }) }); assert.deepEqual(plain(b.map(x => x.id)), ['noStop', 'pos']);
});

test('추가 매수: 기본은 지금 손절선을 그대로 쓴다', () => {
  const X = bought({ stop: 90 }); put(X, { qty: 5, g: { stop: 80, mode: 'keep' } }, q(100, T0 + M)); assert.equal(X.W.pos.AAA.guard.stop, 90); assert.equal(X.W.pos.AAA.lots[1].s0, 90); assert.equal(X.W.trips[0].low, 0);
  put(X, { qty: 5, g: { stop: 80, mode: 'replace' } }, q(100, T0 + 2 * M)); assert.equal(X.W.pos.AAA.guard.stop, 80); assert.equal(X.W.trips[0].low, 1); same(X);
});

test('곡선의 마지막 값은 지금 계좌와 같고, 지수 비교는 전날 비중을 쓴다', () => {
  const D = ['2026-03-02', '2026-03-03', '2026-03-04', '2026-03-05'], X = bought(null, 100, 50); put(X, { side: 'sell', qty: 20 }, q(110, ms('2026-03-04T15:00:00Z')));
  const c = E.curve(X.A, 'USD', { AAA: { d: D, o: [100, 100, 110, 110], c: [100, 105, 110, 120] } }, { d: D, o: [50, 50, 55, 55], c: [50, 55, 55, 60.5] }, { AAA: 121, '@bench': 60.5 }, '2026-03-05');
  assert.deepEqual(plain(c.d), D); close(c.eq[3], X.W.cash.USD + 30 * 121); close(c.full[3], 10000 * 1.1 * 1.1); close(c.same[1], 10000 * (1 + 0.5 * 0.1)); close(c.eq[1], 5000 + 50 * 105);
  assert.equal(E.curve(free(), 'USD', {}, null, {}, '2026-03-05').d.length, 0);
});

test('통계: 표본이 적거나 결과가 모두 같으면 구간을 말하지 않는다', () => {
  const mkT = rs => ({ trips: rs.map((r, i) => ({ id: 't' + i, open: false, cur: 'USD', pnl: r, pct: r, r, days: 1, tag: 'x', sells: [1] })), fees: {}, divs: {} });
  let s = E.stats(mkT(Array(12).fill(-1)), 'USD'); assert.equal(s.rCI, null); assert.equal(s.verdict, 'few'); s = E.stats(mkT([1, 1.1, 0.9, 1]), 'USD'); assert.equal(s.rCI, null);
  s = E.stats(mkT(Array.from({ length: 40 }, (_, i) => i % 2 ? 1.1 : -1)), 'USD'); assert.equal(s.verdict, 'chance'); close(s.winCI[0], 35.2, 0.01); assert.equal(E.stats(mkT([]), 'USD').winRate, null);
});

// ---------- 합치기 ----------
const store = (...a) => E.pack({ v: 2, accts: a, del: {} });
test('합치기: 순서·반복에 상관없이 같은 글자', () => {
  const X = bought({ stop: 90 }), A = plain(X.A), B = plain(X.A), C = plain(X.A); const p = (Z, id, qty, t) => { const W = E.rebuild(Z); E.place(Z, W, { id, sym: 'BBB', name: 'BBB', cur: 'USD', side: 'buy', type: 'market', qty }, q(20, t), t); };
  p(A, 'pa', 3, T0 + M); p(B, 'pb', 4, T0 + 2 * M); C.orders[0].tag = '돌파'; C.orders[0].em = T0 + 9 * M; B.name = '눌림'; B.mod = 5; C.name = '돌파'; C.mod = 5;
  const a = store(A), b = store(B), c = store(C), m = E.merge; assert.equal(m(a, b), m(b, a)); assert.equal(m(a, a), a); assert.equal(m(m(a, b), c), m(a, m(b, c))); assert.equal(m(m(a, b), b), m(a, b));
  const r = JSON.parse(m(m(a, b), c)).accts[0]; assert.equal(r.orders.length, 3); assert.equal(r.orders.find(o => o.id === A.orders[0].id).tag, '돌파'); assert.equal(E.rebuild(r).bad.length, 0);
});
test('합치기: 두 기기가 같은 봉을 정산하면 한 번만 팔린다', () => {
  const X = bought({ stop: 90 }), Y = { A: plain(X.A), chk: {} }; Y.W = E.rebuild(Y.A); const b = [bar(N, 100, 101, 89, 90)]; run(X, b); run(Y, b); const r = JSON.parse(E.merge(store(X.A), store(Y.A))).accts[0]; assert.equal(r.orders.length, 2); assert.equal(E.rebuild(r).bad.length, 0);
});
test('합치기: 같은 현금을 두 번 쓰면 나중 것이 빠지고 표시된다', () => {
  const A = free({ start: { USD: 1000 } }), B = plain(A), p = (Z, id, t) => E.place(Z, E.rebuild(Z), { id, sym: 'AAA', name: 'A', cur: 'USD', side: 'buy', type: 'market', qty: 8 }, q(100, t), t); p(A, 'a', T0); p(B, 'b', T0 + M);
  const W = E.rebuild(JSON.parse(E.merge(store(A), store(B))).accts[0]); assert.deepEqual(plain(W.bad), ['b']); close(W.cash.USD, 200);
});
test('합치기: 지운 계좌는 늦은 자동 체결이 있어도 되살아나지 않는다, 깨진 자료는 버린다', () => {
  const X = bought({ stop: 90 }), a = store(X.A); run(X, [bar(N, 100, 101, 89, 90)]); const d = E.pack({ v: 2, accts: [], del: { a: T0 } }); assert.equal(JSON.parse(E.merge(store(X.A), d)).accts.length, 0);
  assert.equal(E.merge('{bad', a), a); assert.equal(E.merge(a, '{"v":2}'), a); assert.equal(E.merge(a, '{"v":3,"z":1}'), '{"v":3,"z":1}');
});

test('옛 기록 옮기기: 현금·수량이 같고 어느 기기에서나 같은 결과', () => {
  const v1 = { v: 1, created: 1, start: { KRW: 1e8, USD: 1e5 }, cash: { KRW: 1e8, USD: 1e5 - 1001 + 548.9 - 0 }, cfg: { fee: { KRW: 0.015, USD: 0.1 }, tax: { KRW: 0.18, USD: 0 } }, lots: {}, snaps: [{ t: T0 + H, eq: {} }], closed: [],
    orders: [{ id: 11, sym: 'AAA', name: 'A', cur: 'USD', side: 'buy', type: 'market', qty: 10, limit: null, tag: '돌파', memo: 'm', status: 'filled', t0: T0, t1: T0, price: 100, fee: 1, tax: 0 }, { id: 12, sym: 'AAA', name: 'A', cur: 'USD', side: 'sell', type: 'market', qty: 5, limit: null, tag: '기타', status: 'filled', t0: T0 + M, t1: T0 + M, price: 109.89, fee: 0.55, tax: 0 }, { id: 13, sym: 'AAA', name: 'A', cur: 'USD', side: 'buy', type: 'limit', qty: 1, limit: 90, tag: '', status: 'open', t0: T0 + 2 * M }] };
  const A = E.fromV1(JSON.stringify(v1)), W = E.rebuild(A); close(W.cash.USD, v1.cash.USD, 1e-7); assert.equal(E.held(W, 'AAA'), 5); assert.equal(W.trips[0].tag, '돌파'); assert.equal(A.orders[2].t0, T0 + H); assert.equal(A.cfg.tax.KRW, 0.18); assert.equal(E.canon(A), E.canon(E.fromV1(v1)));
  const later = plain(v1); later.orders.push({ ...v1.orders[0], id: 14, t0: T0 + 3 * H, t1: T0 + 3 * H, qty: 2 }); const m = E.mergeAcct(A, E.fromV1(later)); assert.equal(m.orders.length, 4); assert.equal(E.toReview(A, W, T0 + 9 * H).length, 0); assert.equal(E.fromV1('{}'), null);
});

// ---------- 무작위 ----------
function rng(s) { return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
test('무작위 거래 300판: 현금·수량이 음수가 되지 않고 다시 계산해도 같다', () => {
  for (let k = 0; k < 300; k++) {
    const r = rng(k + 1), A = E.fresh({ id: 'a', start: { USD: 5000 } }), X = { A, W: E.rebuild(A), chk: {} }; let p = 50 + r() * 100, t = ms('2026-03-02T14:30:00Z'), sp = [], dv = [];
    for (let d = 0; d < 6; d++) {
      const day = new Date(t - 5 * H).toISOString().slice(0, 10), bars = [];
      if (d === 3 && r() < 0.5) { const f = r() < 0.5 ? 2 : 0.1; sp.push({ d: day, r: f }); p /= f; } if (d === 2 && r() < 0.5) dv.push({ d: day, a: 0.4 });
      const adj = x => x;   // 봉은 그날 단위로 만들고, 분할 전 봉은 아래에서 소급 조정하지 않는다(정산을 날마다 하므로)
      for (let i = 0; i < 6; i++) {
        const s = t + i * 5 * M, o = p * (1 + (r() - 0.5) * 0.04), c = o * (1 + (r() - 0.5) * 0.08), h = Math.max(o, c) * (1 + r() * 0.03), l = Math.min(o, c) * (1 - r() * 0.03); bars.push({ s, e: s + 5 * M, date: day, o: adj(o), h, l, c }); p = c;
        const z = run(X, bars, { splits: sp, divs: dv, daily: [{ d: day, o: bars[0].o, c }], today: day }); assert.equal(z.hold, false);
        if (r() < 0.6) { const side = r() < 0.6 ? 'buy' : 'sell', ty = ['market', 'limit', 'stop'][Math.floor(r() * 3)], v = p * (1 + (r() - 0.5) * 0.06); put(X, { side, type: ty, qty: 1 + Math.floor(r() * 12), limit: v, trig: v, tif: r() < 0.4 ? 'day' : 'gtc', g: side === 'buy' && r() < 0.6 ? { stop: p * (0.9 + r() * 0.05), target: r() < 0.5 ? p * 1.08 : null, tq: r() < 0.5 ? 0.5 : 1, trail: r() < 0.3 ? 5 : null, mode: r() < 0.5 ? 'replace' : 'keep' } : null }, q(p, s + 5 * M, r() < 0.8 ? 'REGULAR' : 'CLOSED')); }
        assert.ok(X.W.cash.USD >= -0.02, `현금 ${X.W.cash.USD} (판 ${k})`); assert.ok(own(X) >= 0); assert.ok(E.reserved(A, 'USD') <= X.W.cash.USD + 0.05, `예약 ${E.reserved(A, 'USD')} > ${X.W.cash.USD} (판 ${k})`); same(X);
      }
      t += 864e5;
    }
    const m = E.merge(store(A), store(plain(A))); assert.equal(m, store(A));
  }
});

// ---------- 연습 ----------
const walk = (n, seed) => { const r = rng(seed); let p = 100; return Array.from({ length: n }, () => { const o = p * (1 + (r() - 0.5) * 0.02), c = o * (1 + (r() - 0.48) * 0.04), b = { o, h: Math.max(o, c) * 1.01, l: Math.min(o, c) * 0.99, c }; p = c; return b; }); };
test('연습: 다음 날 시가에 체결되고, 뒤의 봉을 바꿔도 앞의 결과가 같다', () => {
  const bars = walk(80, 7), R = E.replayNew({ i0: 20, n: 30 }); E.replayOrder(R, { side: 'buy', qty: 10, g: { stop: bars[20].c * 0.8 } }, bars[20]); const out = E.replayStep(R, bars[21]); assert.equal(out.length, 1); close(R.A.orders[0].price, bars[21].o, 0.002); assert.equal(E.held(R.W, E.RS), 10);
  const rule = b => i => ({ buy: b[i].c > b[i - 5].c, stop: b[i].c * 0.95, target: b[i].c * 1.1 }), a = E.replayRule({ bars, i0: 20, n: 30 }, rule(bars), 1), alt = bars.slice(0, 51).concat(walk(29, 99)), b = E.replayRule({ bars: alt, i0: 20, n: 30 }, rule(alt), 1); assert.deepEqual(plain(a), plain(b)); assert.ok(a.trades > 0);
  { const o = { bars, i0: 20, n: 30 }, U = E.replayNew(o); E.replayOrder(U, { side: 'buy', qty: E.replayMax(U, bars[20], 1) }, bars[20]); while (U.i < U.end) E.replayStep(U, bars[U.i + 1]); close(E.replayHold(o), (E.replayEq(U, bars[50]) / U.A.start.USD - 1) * 100); }   // '전부' 사서 둔 사용자와 '그냥 보유'가 같다
  assert.equal(E.replayRule({ bars, i0: 20, n: 30 }, () => null).trades, 0);
});

// ---------- 검토에서 찾은 문제 ----------
const one = A => JSON.stringify({ v: 2, accts: [A], del: {} }), join = (A, B) => { const m = E.merge(one(A), one(B)); assert.equal(m, E.merge(one(B), one(A)), '합치는 순서'); return E.parse(m).accts[0]; };
const fork = X => { const A = plain(X.A); return { A, W: E.rebuild(A), chk: plain(X.chk) }; };
test('합치기: 다른 기기에서 없애거나 바꾼 선으로 판 자동 매도는 빼고, 그대로 둔 선의 것은 인정한다', () => {
  const drop = bar(N + H, 95, 96, 85, 86), sell = X => { const Y = fork(X); run(Y, [drop]); assert.equal(own(Y), 0); return Y; };
  const set = (X, g) => { const Y = fork(X); assert.ok(E.setGuard(Y.A, Y.W, 'AAA', g, 'g' + (++seq), q(100, N), N).ok); return Y; };
  const X = bought({ stop: 90 });
  let m = join(sell(X).A, fork(X).A), w = E.rebuild(m); assert.equal(E.held(w, 'AAA'), 0); assert.equal(w.bad.length, 0);
  for (const g of [{}, { stop: 80 }, { stop: 92 }]) { m = join(sell(X).A, set(X, g).A); w = E.rebuild(m); assert.equal(E.held(w, 'AAA'), 10, JSON.stringify(g)); assert.equal(w.bad.length, 1); }
  // 한쪽은 직접 팔고 다시 샀다 → 옛 선의 자동 매도가 새 주식을 팔지 않는다
  const Z = fork(X); put(Z, { side: 'sell', qty: 10 }, q(101, T0 + 6 * M)); put(Z, { qty: 4, g: { stop: 70 } }, q(99, T0 + 7 * M)); w = E.rebuild(join(sell(X).A, Z.A)); assert.equal(E.held(w, 'AAA'), 4);
  // 한쪽이 같은 선을 두고 더 샀다 → 손절은 그때 가진 전부를 판다
  const Y = fork(X); put(Y, { qty: 5 }, q(99, T0 + 7 * M)); w = E.rebuild(join(sell(X).A, Y.A)); assert.equal(E.held(w, 'AAA'), 0); assert.equal(w.bad.length, 0);
  // 목표에서 절반을 판 뒤의 손절
  const V = bought({ stop: 90, target: 110, tq: 0.5 }), U = fork(V); run(U, [bar(N, 105, 111, 104, 108), bar(N + 5 * M, 95, 96, 85, 86)]); w = E.rebuild(join(U.A, V.A)); assert.equal(E.held(w, 'AAA'), 0); assert.equal(w.bad.length, 0);
});
test('더 사려고 걸어 둔 지정가: 그사이 다 팔렸으면 함께 적어 둔 선을 쓴다', () => {
  const X = bought({ stop: 90 }); put(X, { qty: 5, type: 'limit', limit: 95, g: { stop: 90, mode: 'keep' } }, q(100, T0 + 6 * M));
  put(X, { side: 'sell', qty: 10 }, q(101, T0 + 7 * M)); run(X, [bar(N + 10 * M, 96, 97, 94, 96)]); assert.equal(own(X), 5); assert.equal(E.lineS(X.W.pos.AAA.guard), 90); run(X, [bar(N + 20 * M, 91, 92, 89, 90)]); assert.equal(own(X), 0); same(X);
  const Y = bought({ stop: 92 }); put(Y, { qty: 5, type: 'limit', limit: 95, g: { stop: 90, mode: 'keep' } }, q(100, T0 + 6 * M)); run(Y, [bar(N + 10 * M, 96, 97, 94, 96)]); assert.equal(own(Y), 15); assert.equal(E.lineS(Y.W.pos.AAA.guard), 92);
});
test('예약 매수: 잡아 둔 돈이 모자라도 남는 현금이 있으면 그만큼 산다', () => { const X = mk(); put(X, { qty: 5 }, q(100, T0, 'CLOSED')); run(X, [bar(N, 130, 131, 129, 130)]); assert.equal(own(X), 5); assert.equal(X.A.orders[0].q0, undefined); same(X); });
test('초기화 뒤 늦은 시세로 산 주식: 자동 매도가 합칠 때 사라지지 않는다', () => {
  const reset = T0 + 10 * M, X = mk(); X.A.resetAt = X.A.mod = reset; put(X, { qty: 10, g: { stop: 90 } }, q(100, T0), reset + M); run(X, [bar(N, 95, 96, 85, 86)]); assert.equal(own(X), 0);
  const m = join(X.A, plain(X.A)); assert.equal(m.orders.length, 2); assert.equal(E.held(E.rebuild(m), 'AAA'), 0);
});
test('시작 금액: 다른 기기가 거래한 뒤에 바꿔도 거래한 쪽의 값을 쓴다', () => {
  const X = mk(), Y = fork(X); put(X, { qty: 50 }, q(100)); Y.A.start = { KRW: 1e6, USD: 1000 }; Y.A.mod = T0 + H; let m = join(X.A, Y.A); assert.equal(m.start.USD, 10000); assert.equal(E.rebuild(m).bad.length, 0);
  Y.A.mod = T0 - H; X.A.orders = []; X.A.mod = T0 - 2 * H; m = join(X.A, Y.A); assert.equal(m.start.USD, 1000);
});
test('시각 순서: 취소나 다른 통화의 주문은 이 종목의 체결 시각을 밀지 않는다', () => {
  const X = mk(), late = T0 + 20 * M; put(X, { qty: 1, type: 'limit', limit: 50 }, q(100, T0), late); E.cancel(X.A, X.A.orders[0].id, late); const r = put(X, { qty: 1, sym: 'AAA' }, q(100, T0 + M), late); assert.equal(r.o.t1, T0 + M);
});
test('추적 손절: 살 때·바꿀 때 실제로 걸려 있던 선을 남겨 다시 계산해도 R 과 내림 횟수가 같다', () => {
  const X = bought({ trail: 10 }); run(X, [bar(N, 100, 150, 100, 149)]); close(E.lineS(X.W.pos.AAA.guard), 135); put(X, { qty: 10 }, q(150, N + 10 * M)); close(X.W.trips[0].risk, 10 * 10 + 10 * 15);
  close(E.rebuild(X.A).trips[0].risk, X.W.trips[0].risk); assert.ok(E.setGuard(X.A, X.W, 'AAA', { stop: 120 }, 'gx', q(150, N + 11 * M), N + 11 * M).ok); assert.equal(X.W.trips[0].low, 1); assert.equal(E.rebuild(X.A).trips[0].low, 1);
});
test('추적 손절의 고점: 다른 기기가 먼저 반영한 분할만큼 나눠 쓴다', () => {
  const X = bought({ trail: 10 }); run(X, [bar(N, 100, 150, 100, 149)]); const Y = fork(X), wed = '2026-03-04'; run(Y, [], { splits: [{ d: wed, r: 2 }], today: wed }); assert.equal(own(Y), 20);
  const w = E.rebuild(plain(Y.A), X.chk); close(E.lineS(w.pos.AAA.guard), 67.5); close(E.lineS(E.rebuild(plain(Y.A), Y.chk).pos.AAA.guard), 67.5);
});
test('다른 기기가 먼저 반영한 분할: 아직 못 본 분할 전 봉을 새 단위로 읽는다', () => {
  const X = bought({ stop: 90, trail: 10 }), wed = '2026-03-04', ev = { splits: [{ d: wed, r: 2 }], today: wed }, Y = fork(X); run(Y, [], ev); X.A = plain(Y.A); X.W = E.rebuild(X.A, X.chk);
  run(X, [bar(N, 50, 55, 50, 55), bar(ms('2026-03-04T14:30:00Z'), 55, 55.5, 54.5, 55)], ev); assert.equal(own(X), 20); close(E.lineS(X.W.pos.AAA.guard), 55.5 * 0.9); run(X, [bar(ms('2026-03-04T15:30:00Z'), 50, 51, 49, 49.5)], ev); assert.equal(own(X), 0); same(X);
});
test('오늘 손익: 오늘 판 종목과 수수료까지 전날 총자산에서 잰다', () => {
  const tue = ms('2026-03-03T15:00:00Z'), X = mk({ fee: { USD: 0.1, KRW: 0 } }); put(X, { qty: 10 }, q(100)); const eq0 = 10000 - 1 - 1000 + 10 * 110; put(X, { side: 'sell', qty: 10 }, q(120, tue));
  close(E.dayOpen(X.A, 'USD', '2026-03-03', () => 110), eq0); assert.equal(E.dayOpen(X.A, 'USD', '2026-03-03', () => null), null); close(E.dayOpen(X.A, 'USD', '2026-03-02', () => null), 10000);
});
test('두 자료의 어긋남: 분할은 앞의 모든 날을 같은 비율로 어긋나게 한다', () => {
  assert.ok(E.skewed([2, 2, 1, 1], 1)); assert.ok(E.skewed([0.8, 0.8, 0.8], 3)); assert.ok(E.skewed([1.25, 1, 1], 0)); assert.ok(E.skewed([2], 1));
  assert.ok(!E.skewed([1, 1.033, 1, 1.036, 1], 0)); assert.ok(!E.skewed([1.04, 1, 1], 0)); assert.ok(!E.skewed([2, 2, 1, 1], 2)); assert.ok(!E.skewed([1, 1, 1], 0)); assert.ok(!E.skewed([], 0));
});
test('병합 뒤 1주가 안 되는 기다리던 주문은 체결하지 않는다', () => {
  const wed = '2026-03-04', ev = { splits: [{ d: wed, r: 0.1 }], today: wed }, X = mk(); put(X, { id: 'o1', type: 'limit', qty: 5, limit: 95, g: { stop: 80 } }, q(100, T0)); run(X, [bar(ms('2026-03-04T14:30:00Z'), 900, 960, 900, 940)], ev);
  const o = X.A.orders.find(x => x.id === 'o1'); assert.equal(o.status, 'rejected'); assert.equal(o.rsn, 'small'); assert.equal(X.W.pos.AAA, undefined); same(X);
});
test('늦게 확인한 체결은 그 시각에 있던 돈만 쓴다: 종목을 확인한 순서와 상관없이 같다', () => {
  const go = first => {
    const X = mk(); put(X, { id: 'b1', sym: 'BBB', qty: 88, g: { stop: 95 } }, q(100, T0)); const wait = q(100, T0 + 3 * H, 'CLOSED'); put(X, { id: 'a1', sym: 'AAA', qty: 10 }, wait);
    const K = T0 + 4 * H, S = { BBB: [bar(K, 100, 100, 100, 100), bar(K + 5 * M, 96, 96, 93, 94)], AAA: [bar(K, 125, 126, 124, 125), bar(K + 5 * M, 125, 126, 124, 125)] };
    for (const s of first) { const r = E.settle(X.A, X.W, s, { known: true, splits: [], divs: [], daily: [], bars: S[s], today: '2026-03-03', closed: null }, { chk: X.chk, iv: '5m' }); X.W = r.W; }
    const W = E.rebuild(X.A, X.chk); assert.deepEqual(plain(W.bad), []); close(W.cash.USD, X.W.cash.USD); return [E.held(W, 'AAA'), Math.round(W.cash.USD * 100)];
  };
  const r = go(['BBB', 'AAA']); assert.deepEqual(r, go(['AAA', 'BBB'])); assert.ok(r[0] > 0 && r[0] < 10, String(r));
});
test('초기화 뒤 정한 시작 금액은 옛 상태에서 낸 다른 기기의 첫 주문에 밀리지 않는다', () => {
  const pc = free({ start: { USD: 10000 } }), ph = plain(pc); pc.resetAt = pc.mod = T0 + M; pc.start.USD = 50000; pc.sm = pc.mod = T0 + 2 * M;
  const p = (Z, id, qty, t) => E.place(Z, E.rebuild(Z), { id, sym: 'AAA', name: 'A', cur: 'USD', side: 'buy', type: 'market', qty }, q(100, t), t); p(ph, 'y', 1, T0 + 3 * M); p(pc, 'x', 300, T0 + 4 * M);
  for (const m of [E.mergeAcct(pc, ph), E.mergeAcct(ph, pc)]) { assert.equal(m.start.USD, 50000); assert.equal(E.held(E.rebuild(m), 'AAA'), 301); }
  const a = free({ start: { USD: 10000 } }), b = plain(a), c = plain(a); a.resetAt = a.mod = 100; b.name = 'n'; b.mod = 300; c.resetAt = 100; c.start.USD = 50000; c.mod = c.sm = 200;
  assert.equal(E.mergeAcct(E.mergeAcct(a, b), c).start.USD, 50000); assert.equal(E.mergeAcct(a, E.mergeAcct(b, c)).start.USD, 50000); assert.equal(E.canon(E.mergeAcct(a, a)), E.canon(a));
});
test('다른 기기가 반영한 분할 뒤, 전날 봉만 확인해도 추적 고점이 두 번 나뉘지 않는다', () => {
  const X = bought({ stop: 50, trail: 10 }), wed = '2026-03-04', ev = { splits: [{ d: wed, r: 2 }], today: wed }; run(X, [bar(N, 50, 60, 50, 60)], ev); close(X.W.pos.AAA.guard.hi, 60);
  const W = E.rebuild(X.A, X.chk); close(W.pos.AAA.guard.hi, 60); const Y = { A: plain(X.A), chk: {} }; Y.W = E.rebuild(Y.A, Y.chk); run(Y, [bar(N, 50, 60, 50, 60)], ev); close(E.rebuild(Y.A, Y.chk).pos.AAA.guard.hi, 60);
});
test('분할 날 개장 전에 정한 선도 새 단위로 바뀐다 (서머타임 포함)', () => {
  for (const [d, op] of [['2026-03-04', '14:30'], ['2026-07-15', '13:30']]) {
    const t0 = ms(`${d}T${op}:00Z`), X = mk({}, t0 - 26 * H); put(X, { id: 'o1', qty: 10, g: { stop: 80 } }, q(100, t0 - 23 * H)); const c = q(100, t0 - 17 * H, 'CLOSED'), r = E.setGuard(X.A, X.W, 'AAA', { stop: 93 }, 'g1', c, t0 - 20 * M); assert.ok(r.ok);
    run(X, [bar(t0, 50, 51, 49, 50)], { splits: [{ d, r: 2 }], today: d }); assert.equal(own(X), 20, d); close(E.lineS(X.W.pos.AAA.guard), 46.5);
  }
});
test('분할 날 개장 전에 처음 낸 주문도 새 단위로 바뀐다', () => {
  const wed = '2026-03-04', t0 = ms('2026-03-04T14:30:00Z'), Q = q(100, t0 - 17 * H, 'CLOSED');
  for (const [r, o, n, g] of [[0.1, 1000, 2, null], [2, 50, 40, { stop: 90 }]]) {
    const X = mk(); put(X, { id: 'o1', qty: 20, g }, Q, t0 - 2 * H); run(X, [bar(t0, o, o * 1.01, o * 0.99, o)], { splits: [{ d: wed, r }], today: wed }); assert.equal(own(X), n, 'r' + r); if (g) close(E.lineS(X.W.pos.AAA.guard), 45); same(X);
  }
});
test('개장 직후 전날 시세를 보고 정한 선·주문은 전날의 단위다', () => {
  const wed = '2026-03-04', t0 = ms('2026-03-04T14:30:00Z'), Q = q(100, t0 - 17.5 * H, 'REGULAR'), ev = { splits: [{ d: wed, r: 2 }], today: wed }, b = [bar(t0, 50, 51, 49, 50), bar(t0 + 10 * M, 50, 51, 49, 50)];
  let X = bought({ stop: 80 }); assert.ok(E.setGuard(X.A, X.W, 'AAA', { stop: 90, trail: 5 }, 'g1', Q, t0 + 5 * M).ok); run(X, b, ev); assert.equal(own(X), 20); close(X.W.pos.AAA.guard.stop, 45); close(E.lineS(X.W.pos.AAA.guard), 0.95 * 51); assert.equal(X.W.pos.AAA.trip.low, 0); same(X);
  X = mk(); put(X, { id: 'o1', qty: 20, g: { stop: 90 } }, Q, t0 + 5 * M); run(X, b, ev); assert.equal(own(X), 40); close(E.lineS(X.W.pos.AAA.guard), 45); same(X);
  X = bought({ stop: 95 }); assert.ok(E.setGuard(X.A, X.W, 'AAA', { stop: 96 }, 'g1', q(100, T0 + H), T0 + H).ok); assert.equal(X.A.guards[0].pt, undefined);
});
test('다른 기기가 돈을 쓴 뒤에는, 미리 잡아 둔 금액이라도 남은 만큼만 산다', () => {
  for (const at of [15, 45]) {
    const A = free({ start: { USD: 1000 } }), X = { A, W: E.rebuild(A), chk: {} }; put(X, { id: 'b1', sym: 'BBB', type: 'limit', qty: 10, limit: 90 }, q(100, T0)); const B = plain(free({ start: { USD: 1000 } })), Y = { A: B, W: E.rebuild(B), chk: {} }; put(Y, { id: 'a1', qty: 9 }, q(100, T0 + 30 * M));
    const m = E.mergeAcct(X.A, Y.A), r = E.settle(m, E.rebuild(m), 'BBB', { known: true, splits: [], divs: [], daily: [], today: '2026-03-02', bars: [bar(T0 + at * M, 91, 92, 89, 90)] }, { chk: {} }), W = E.rebuild(m); assert.equal(E.held(W, 'AAA'), 9); assert.equal(E.held(W, 'BBB'), 1); assert.deepEqual(plain(W.bad), []); close(W.cash.USD, r.W.cash.USD);
  }
});
test('0주가 된 매도 주문이 같은 봉의 목표 매도를 막지 않는다', () => {
  const wed = '2026-03-04', X = bought({ stop: 9, target: 12 }, 10, 100); put(X, { id: 's1', side: 'sell', type: 'limit', qty: 5, limit: 11 }, q(10, T0 + M)); run(X, [bar(ms('2026-03-04T14:30:00Z'), 100, 125, 100, 100)], { splits: [{ d: wed, r: 0.1 }], today: wed });
  assert.equal(X.A.orders.find(o => o.id === 's1').rsn, 'small'); assert.equal(own(X), 0); assert.equal(lastSell(X).why, 'target'); same(X);
});
test('바꾸기에 값이 없으면 선을 없애고, 100% 이상의 추적 손절은 받지 않는다', () => {
  const X = bought({ stop: 95 }); assert.equal(put(X, { id: 'o9', qty: 1, g: { mode: 'replace' } }, q(100, T0 + M)).ok, true); assert.equal(X.W.pos.AAA.guard, null); assert.equal(X.W.pos.AAA.trip.noStop, true); same(X);
  assert.equal(E.setGuard(X.A, X.W, 'AAA', { trail: 150 }, 'g9', q(100, T0 + H), T0 + H).err, 'trail'); assert.equal(put(X, { id: 'o8', qty: 1, g: { trail: 100 } }, q(100, T0 + M)).err, 'trail');
});
test('습관: closed 면 보유 중인 거래를 세지 않는다', () => { const X = bought(null); assert.equal(E.habits(X.W, 'USD', X.A).length, 1); assert.equal(E.habits(X.W, 'USD', X.A, true).length, 0); });
