// Claude 차트 판독 자료(mod-chartread) 검사: node --test tools/test-chartread.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), html = fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8').replace(/\r\n/g, '\n'), src = /<script id="mod-chartread">([\s\S]*?)<\/script>/.exec(html)[1], w = {}; new Function('window', src)(w); const R = w.ChartRead;
const id = t => t, at = (d, i, log) => Object.fromEntries(R.lines(d, id, log).map(l => [l.name, +l.at(i).toFixed(6)])), pts = (...a) => a.map(([t, p]) => ({ t, p }));
const day = i => new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), bar = (i, o, h, l, c) => ({ date: day(i), open: o, high: h, low: l, close: c, volume: 1 });

test('채널: 안쪽·위·아래 줄이 같은 간격이고 뒤집어 그어도 이름이 맞다', () => {
  const o = { inner: 1, above: 1, below: 1 }, want = { 윗변: 120, 아랫변: 110, 가운데: 115, '위로 1번째': 130, '아래로 1번째': 100 };
  assert.deepEqual(at({ type: 'channel', pts: pts([0, 100], [10, 110], [5, 115]), style: { options: o } }, 10), want);
  assert.deepEqual(at({ type: 'channel', pts: pts([0, 110], [10, 120], [5, 105]), style: { options: o } }, 10), want);
  assert.equal(Object.keys(at({ type: 'channel', pts: pts([0, 1], [1, 1], [0, 2]), style: { options: { middle: false } } }, 1)).length, 2);
});
test('피보나치: 되돌림·확장·채널의 비율과 끈 줄', () => {
  assert.equal(at({ type: 'fib', pts: pts([0, 100], [10, 200]), style: {} }, 20)['0.618'], 138.2); assert.equal(at({ type: 'fib', pts: pts([0, 100], [10, 200]), style: { options: { reverse: true } } }, 20)['0.618'], 161.8);
  assert.equal(at({ type: 'fibext', pts: pts([0, 100], [10, 150], [15, 120]) }, 20)['1.618'], 200.9);
  assert.deepEqual(at({ type: 'fibchannel', pts: pts([0, 100], [10, 110], [5, 115]), style: { levels: [{ value: 0 }, { value: .5, on: false }, { value: 2 }] } }, 10), { 0: 110, 2: 130 });
});
test('피치포크 가운데 선은 두 점의 가운데를 지나고, 로그 눈금의 추세선은 로그에서 곧다', () => {
  const p = at({ type: 'pitchfork', pts: pts([0, 100], [10, 120], [10, 100]) }, 10); assert.equal(p.가운데, 110); assert.equal(p['1(위)'], 120); assert.equal(p['1(아래)'], 100);
  assert.equal(at({ type: 'trend', pts: pts([0, 100], [10, 400]) }, 5, true)[''], 200); assert.equal(at({ type: 'trend', pts: pts([0, 100], [10, 400]) }, 5)[''], 250);
});
test('닿은 횟수: 이어진 봉은 한 번, 종가가 넘어가면 따로 센다', () => {
  const h = [bar(0, 105, 106, 104, 105), bar(1, 104, 105, 100, 103), bar(2, 103, 104, 100.1, 103), bar(3, 103, 108, 103, 107), bar(4, 107, 108, 106, 107), bar(5, 107, 107, 105, 106), bar(6, 104, 105, 100, 104), bar(7, 103, 103, 95, 96), bar(8, 96, 99.9, 95, 97)], atr = h.map(() => 2);
  assert.deepEqual(R.touches(h, atr, () => 100, 0, 8), { up: 2, down: 1, cross: 1 }); assert.deepEqual(R.touches(h, atr, () => 100, 7, 8), { up: 0, down: 1, cross: 1 });
});
test('글·매매 계획·평단처럼 선이 아닌 그림은 보내지 않는다', () => {
  const h = Array.from({ length: 40 }, (_, i) => bar(i, 100, 101, 99, 100)), D = [{ type: 'text', pts: pts([1, 90]), style: { text: '비밀 메모' } }, { type: 'plan', pts: pts([1, 90], [2, 95], [3, 80]) }, { type: 'regress', pts: pts([1, 90], [9, 95]) }, { type: 'hline', pts: pts([5, 95]), style: { text: '비밀 메모' } }, { type: 'trend', pts: pts([1, 90], [9, 95]), style: { hidden: true } }];
  const r = R.read(D, h, h.map(() => 2), id, false), s = R.linesText(r, '일봉'); assert.equal(r.items.length, 1); assert.match(s, /수평선/); assert.doesNotMatch(s, /비밀/); assert.equal(R.linesText(R.read([], h, h.map(() => 2), id), '일봉'), '');
});
test('앞날에 찍은 점과 뒤집힌 순서에서도 멈추지 않는다', () => {
  const h = Array.from({ length: 40 }, (_, i) => bar(i, 100, 101, 99, 100)), r = R.read([{ type: 'trend', pts: pts([60, 120], [10, 95]) }], h, h.map(() => 2), id, false).items[0]; assert.equal(r.to, null); assert.equal(r.bars, 0); assert.deepEqual(r.lines[0].after, { up: 0, down: 0, cross: 0 });
});
test('주봉은 월요일, 월봉은 달로 묶는다', () => {
  const h = Array.from({ length: 40 }, (_, i) => bar(i, i, i + 2, i - 2, i + 1)), W = R.group(h, 'W'), M = R.group(h, 'M'); assert.equal(W[1].date, '2026-01-05'); assert.equal(W[1].open, 4); assert.equal(W[1].close, 11); assert.equal(W[1].high, 12); assert.equal(W[1].low, 2); assert.equal(W[1].volume, 7); assert.equal(M.length, 2); assert.equal(M[0].close, 31);
});
