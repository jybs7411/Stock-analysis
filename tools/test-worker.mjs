// Worker 의 순수 변환 함수 테스트 (네트워크 없음): node tools/test-worker.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mapSpark, mapSearch, mapQuote, mapFundamentals, parseStooqCsv, stooqToChart, parseFredCsv, mapEarningsDates } from '../worker/index.js';

test('mapSpark: 결측 종가를 건너뛰고 전일 종가를 계산한다', () => {
  const out = mapSpark({ AAPL: { timestamp: [1, 2, 3], close: [10, null, 12], fulldayPrice: 12, fulldayChange: 2 } });
  assert.deepEqual(out.AAPL.t, [1, 3]);
  assert.deepEqual(out.AAPL.c, [10, 12]);
  assert.equal(out.AAPL.prev, 10);
});

test('mapSpark: 잘못된 입력은 빈 객체', () => {
  assert.deepEqual(mapSpark(null), {});
  assert.deepEqual(mapSpark({ error: 'x' }), {});
});

test('mapSearch: 허용 유형만, 중복 제거', () => {
  const out = mapSearch({ quotes: [{ symbol: 'bas.de', quoteType: 'EQUITY' }, { symbol: 'BAS.DE', quoteType: 'EQUITY' }, { symbol: 'EURUSD=X', quoteType: 'CURRENCY' }] });
  assert.deepEqual(out.map(x => x.symbol), ['BAS.DE']);
});

test('mapQuote·mapFundamentals: 값이 없으면 null', () => {
  assert.equal(mapQuote({ symbol: 'X' }).price, null);
  const f = mapFundamentals('X', { financialData: { returnOnEquity: { raw: 0.1234 } } });
  assert.equal(f.roe, 12.3);
  assert.equal(f.pe, null);
});

test('parseStooqCsv → stooqToChart', () => {
  assert.equal(parseStooqCsv('<html>'), null);
  const rows = parseStooqCsv('Date,Open,High,Low,Close,Volume\n2026-01-02,1,2,0.5,1.5,100\n2026-01-05,1.5,3,1,2.5,200');
  assert.equal(rows.length, 2);
  const r = stooqToChart('X', rows, '1d').chart.result[0];
  assert.equal(r.meta.regularMarketPrice, 2.5);
  assert.equal(r.meta.previousClose, 1.5);
});

test('parseFredCsv: 결측(.)을 건너뛴다', () => {
  const s = parseFredCsv('observation_date,DGS10\n2026-01-02,4.1\n2026-01-03,.\n2026-01-05,4.3', 'DGS10');
  assert.equal(s.last, 4.3);
  assert.equal(s.prev, 4.1);
});

test('mapEarningsDates: 발표만 남기고 오래된 것부터, 다음 발표를 가린다', () => {
  const now = Date.parse('2026-12-25T00:00:00Z'), out = mapEarningsDates([
    { eventname: 'Q1 2027 Earnings Announcement', startdatetime: '2027-01-28T21:00:00.000Z', epsestimate: 2.9, epsactual: null, epssurprisepct: 0 },
    { eventname: 'Q4 2026  Earnings Call', startdatetime: '2026-11-02T22:00:00.000Z' }, { eventname: ' Annual Shareholders Meeting', startdatetime: '2026-02-27T17:00:00.000Z' },
    { eventname: null, startdatetime: '2026-11-02T21:30:00.000Z', epsestimate: 2, epsactual: 2.1, epssurprisepct: 5 }, { eventname: null, startdatetime: '2026-11-02T21:35:00.000Z', epsactual: 2.1 }, { startdatetime: 'x' }], now);
  assert.deepEqual(out.map(x => [x.act, x.surp, x.next]), [[2.1, 5, false], [null, null, true]]);
  assert.deepEqual(mapEarningsDates(null), []);
});
