// 포트폴리오 엔진 테스트: node tools/test-portfolio.mjs
//  index.html 의 <script id="mod-portfolio"> 를 vm 에서 실행해(브라우저 없이) 장부 → 추이·비교·위험 계산을 손으로 풀 수 있는 입력으로 검사한다.
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = process.env.PORTFOLIO_SRC ? fs.readFileSync(process.env.PORTFOLIO_SRC, 'utf8')
  : (/<script id="mod-portfolio">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8')) || [])[1];
if (!src) { console.error('mod-portfolio 스크립트를 찾지 못했습니다'); process.exit(1); }
const box = { window: {}, console };
vm.createContext(box); vm.runInContext(src, box);
const PF = box.window.Portfolio;
const plain = o => JSON.parse(JSON.stringify(o));
const close = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${a} ≠ ${b}`);
const last = a => a[a.length - 1];

// 평일만 있는 날짜 n개
function days(start, n) { const out = []; let t = Date.parse(start + 'T00:00:00Z'); while (out.length < n) { const d = new Date(t); if (d.getUTCDay() % 6) out.push(d.toISOString().slice(0, 10)); t += 864e5; } return out; }
const D = days('2025-01-06', 10);
const ser = (d, c) => ({ d, c });
const B = (sym, date, qty, price) => ({ sym, date, side: 'buy', qty, price });
const S = (sym, date, qty, price) => ({ sym, date, side: 'sell', qty, price });
const base = (trades, series, extra = {}) => PF.curve({ trades, series, cur: Object.fromEntries(Object.keys(series).map(s => [s, 'USD'])), usd: {}, base: 'USD', benchCur: 'USD', ...extra });

test('빈 장부·일봉 없는 종목은 빈 결과', () => {
  assert.equal(base([], {}).d.length, 0);
  const r = base([B('X', D[0], 1, 10)], {});
  assert.equal(r.d.length, 0); assert.equal(r.skip.X, 'nohist');
});

test('S&P 500 만 샀다면 비교 차이는 0', () => {
  const spy = ser(D, [100, 101, 99, 103, 105, 104, 108, 110, 109, 112]);
  const r = base([B('SPY', D[0], 3, 100), B('SPY', D[4], 2, 105), S('SPY', D[6], 1, 108)], { SPY: spy }, { bench: spy });
  r.pnl.forEach((v, i) => close(v, r.bpnl[i]));
  r.twr.forEach((v, i) => close(v, r.btwr[i]));
  close(last(r.twr), 1.12);
});

test('매수는 수익이 아니다: 두 번째 매수로 손익·수익률이 튀지 않는다', () => {
  const x = ser(D, D.map(() => 50));
  const r = base([B('X', D[0], 1, 50), B('X', D[3], 100, 50)], { X: x });
  r.pnl.forEach(v => close(v, 0)); r.twr.forEach(v => close(v, 1));
  close(last(r.value), 5050); close(last(r.cost), 5050);
});

test('일부 매도 → 전량 매도 → 재매수', () => {
  const x = ser(D, [10, 12, 14, 16, 18, 20, 20, 10, 11, 12]);
  const r = base([B('X', D[0], 10, 10), S('X', D[2], 5, 14), S('X', D[5], 5, 20), B('X', D[7], 4, 10)], { X: x });
  close(r.pnl[5], 5 * 4 + 5 * 10);       // 실현 20 + 50
  close(r.value[6], 0); close(r.cost[6], 0); close(r.pnl[6], 70);
  close(last(r.pnl), 70 + 4 * 2);
  close(last(r.twr), 2 * 1.2);           // 10→20 뒤 쉬고 10→12
});

test('판 비율만큼 비교 대상도 판다', () => {
  const x = ser(D, D.map(() => 10)), b = ser(D, [100, 100, 200, 200, 200, 200, 200, 200, 200, 400]);
  const r = base([B('X', D[0], 10, 10), S('X', D[2], 5, 10)], { X: x }, { bench: b });
  // 100달러 = 지수 1주. 200일 때 절반 매도 → 100 실현, 남은 0.5주 × 400 = 200
  close(r.bySym.X.bpnl, 100 + 200 - 100); close(r.bySym.X.pnl, 0);
});

test('주말 거래는 다음 거래일에 반영되고 거래일 앞에는 값이 없다', () => {
  const x = ser(D, D.map((_, i) => 100 + i)), sat = '2025-01-11';
  const r = base([B('X', sat, 1, 104)], { X: x });
  assert.equal(r.d[0], '2025-01-13'); close(r.value[0], 105); close(r.pnl[0], 1);
});

test('통화 두 개: 환율 변동이 손익에 들어가고, 휴장일은 직전 종가를 잇는다', () => {
  const us = ser(D, D.map(() => 100)), kr = ser(D.filter((_, i) => i !== 4), D.filter((_, i) => i !== 4).map(() => 1000));
  const usd = { KRW: ser(D, D.map((_, i) => i < 5 ? 1000 : 1250)) };
  const r = PF.curve({ trades: [B('U', D[0], 1, 100), B('K', D[0], 100, 1000)], series: { U: us, K: kr }, cur: { U: 'USD', K: 'KRW' }, usd, base: 'KRW' });
  assert.equal(r.d.length, D.length);
  close(r.value[4], 200000); close(last(r.value), 225000); close(r.bySym.K.pnl, 0); close(r.bySym.U.pnl, 25000);
  const u = PF.curve({ trades: [B('K', D[0], 100, 1000)], series: { K: kr }, cur: { K: 'KRW' }, usd, base: 'USD' });
  close(last(u.value), 80); close(last(u.pnl), -20);
});

test('모르는 통화는 계산에서 빼고 이유를 남긴다', () => {
  const r = PF.curve({ trades: [B('A', D[0], 1, 10)], series: { A: ser(D, D.map(() => 10)) }, cur: { A: 'CHF' }, usd: {}, base: 'USD' });
  assert.equal(r.skip.A, 'fx'); assert.equal(r.d.length, 0);
});

test('실시간 가격은 오늘 하루에만 쓰인다', () => {
  const x = ser(D, D.map(() => 10));
  const r = base([B('X', D[0], 1, 10)], { X: x }, { live: { X: 13 }, today: D[9] });
  close(r.value[8], 10); close(last(r.value), 13);
  const r2 = base([B('X', D[0], 1, 10)], { X: x }, { live: { X: 13 }, today: '2025-01-20' });
  assert.equal(last(r2.d), '2025-01-20'); close(last(r2.value), 13);
});

test('액면분할: 알려진 분할은 그 전 거래에만 적용하고 장부는 그대로 둔다', () => {
  const x = ser(D, D.map(() => 12)), t = [B('N', D[0], 1, 120), B('N', D[6], 5, 12)];
  const a = PF.adjustTrades(t, { N: x }, { N: [{ d: D[5], r: 10 }] });
  close(a.trades[0].qty, 10); close(a.trades[0].price, 12); close(a.trades[1].qty, 5);
  assert.equal(a.notes.length, 1); assert.equal(a.notes[0].src, 'event'); assert.equal(t[0].qty, 1);
  close(last(base(a.trades, { N: x }).pnl), 0);
});

test('액면분할: 증권사가 이미 반영한 거래에는 다시 적용하지 않는다', () => {
  const a = PF.adjustTrades([B('N', D[0], 10, 12.1)], { N: ser(D, D.map(() => 12)) }, { N: [{ d: D[5], r: 10 }] });
  assert.equal(a.notes.length, 0); close(a.trades[0].qty, 10);
});

test('액면분할 정보가 없으면 가격 비율로 추정하고, 설명되지 않으면 표시한다', () => {
  const s = { N: ser(D, D.map(() => 12)), M: ser(D, D.map(() => 12)), O: ser(D, D.map(() => 12)) };
  const a = PF.adjustTrades([B('N', D[0], 1, 121), B('M', D[0], 1, 43), B('O', D[0], 1, 13)], s);
  assert.deepEqual(plain(a.notes.map(n => [n.sym, n.f, n.src])), [['N', 10, 'guess']]);
  assert.deepEqual(plain(a.bad), { M: 'price' });
});

// 난수 일봉
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const gs = r => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
const L = days('2023-01-02', 700), r0 = rng(7), mk = L.map(() => gs(r0) * 0.01);
const walk = f => { let v = 100; return ser(L, L.map((_, i) => v *= 1 + f(i))); };
const bench = walk(i => mk[i]), dbl = walk(i => 2 * mk[i]), r1 = rng(9), indA = walk(() => gs(r1) * 0.01), indB = walk(() => gs(r1) * 0.01);
const U = { usd: {}, base: 'USD', bench, benchCur: 'USD', cur: { A: 'USD', B: 'USD', C: 'USD' } };

test('위험: 지수 자체는 베타 1, 두 배로 움직이면 2 — 위험 기여 합은 1', () => {
  const r = PF.risk({ ...U, pos: { A: 100, B: 100 }, series: { A: bench, B: dbl } });
  close(r.items[0].beta, 1, 1e-6); close(r.items[1].beta, 2, 0.03); close(r.beta, 1.5, 0.03);
  close(r.items.reduce((a, x) => a + x.rc, 0), 1); assert.ok(r.items[1].rc > 0.6);
  assert.ok(r.bets < 1.05, '완전히 같이 움직이면 실질 1종목'); close(r.vol, 0.015 * Math.sqrt(252), 0.15);
});

test('위험: 서로 무관한 두 종목은 실질 2종목에 가깝다', () => {
  const r = PF.risk({ ...U, pos: { A: 100, B: 100 }, series: { A: indA, B: indB } });
  assert.ok(r.bets > 1.75 && r.bets < 2.3, String(r.bets)); assert.ok(Math.abs(r.corr[0][1]) < 0.2);
});

test('위험: 일봉이 짧은 종목은 빼고 알린다', () => {
  const r = PF.risk({ ...U, pos: { A: 100, C: 50 }, series: { A: bench, C: ser(L.slice(-20), L.slice(-20).map(() => 5)) } });
  assert.deepEqual(plain(r.miss), ['C']); close(r.cover, 2 / 3);
  assert.equal(PF.risk({ ...U, pos: { C: 1 }, series: {} }).ok, false);
});

test('과거 재현: 지수만 들고 있으면 지수와 같다', () => {
  const r = PF.replay({ ...U, pos: { A: 100 }, series: { A: bench } });
  close(r.me.dd.r, r.bench.dd.r); close(r.me.day.r, Math.min(...mk.slice(1)), 1e-6); assert.ok(r.me.month.r <= r.me.day.r);
});

test('비중 바꾸기: 총액 유지, 나머지는 같은 비율', () => {
  const p = PF.reweight({ A: 60, B: 30, C: 10 }, 'A', 0.2);
  close(p.A, 20); close(p.B, 60); close(p.C, 20);
  const q = PF.reweight({ A: 75, B: 25 }, 'N', 0.1);
  close(q.N, 10); close(q.A, 67.5); close(q.B, 22.5);
});

test('오늘 움직임: 시장 몫 + 종목 몫 = 오늘 손익', () => {
  const a = PF.attribute([{ sym: 'A', prev: 1000, day: 30, beta: 1.5 }, { sym: 'B', prev: 1000, day: -5, beta: 0.5 }], 1);
  close(a.market, 20); close(a.own, 5); close(a.pct, 1.25);
  assert.equal(PF.attribute([{ sym: 'A', prev: 1, day: 1, beta: null }], 1).market, null);
});

test('배당: 배당락일 전날까지 들고 있던 수량만', () => {
  const r = PF.dividends({ trades: [B('A', D[2], 10, 1), S('A', D[5], 10, 1)], divs: { A: [{ d: D[2], a: 1 }, { d: D[4], a: 0.5 }, { d: D[7], a: 1 }] }, cur: { A: 'USD' }, usd: {}, base: 'USD' });
  close(r.total, 5); assert.deepEqual(plain(r.byYear), { 2025: 5 });
});

test('트리맵: 면적이 값에 비례하고 겹치지 않는다', () => {
  const t = PF.treemap([{ value: 6 }, { value: 3 }, { value: 1 }, { value: 0 }], 200, 100);
  assert.equal(t.length, 3); t.forEach(x => close(x.w * x.h, x.item.value * 2000));
  close(t.reduce((a, x) => a + x.w * x.h, 0), 20000);
  t.forEach(x => assert.ok(x.x >= -1e-9 && x.y >= -1e-9 && x.x + x.w <= 200 + 1e-6 && x.y + x.h <= 100 + 1e-6));
});

test('최근 1년 배당: 365일 안의 것만 더한다', () => {
  const divs = [{ d: '2025-12-20', a: 9 }, { d: '2025-12-29', a: 1 }, { d: '2026-03-30', a: 2 }, { d: '2026-12-22', a: 3 }, { d: '2026-12-30', a: 7 }];
  assert.equal(PF.trailing(divs, '2026-12-22'), 6);
  assert.equal(PF.trailing([], '2026-12-22'), 0);
});
