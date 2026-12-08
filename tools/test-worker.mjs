// Worker 의 순수 변환 함수 테스트 (네트워크 없음): node tools/test-worker.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mapSpark, mapSearch, mapQuote, mapFundamentals, parseStooqCsv, stooqToChart, parseFredCsv } from '../worker/index.js';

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
