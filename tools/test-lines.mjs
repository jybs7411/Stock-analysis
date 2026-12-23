// 자동 작도 엔진(mod-lines) 검사: node --test tools/test-lines.mjs
// 앞날을 보지 않는지, 위아래가 대칭인지, 아는 모양을 찾는지, 성적을 매긴 코드 그대로인지 본다
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const html = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html'), 'utf8').replace(/\r\n/g, '\n'), src = /<script id="mod-lines">([\s\S]*?)<\/script>/.exec(html)[1], w = {}; new Function('window', src)(w); const A = w.AutoLines;
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
function walk(seed, n = 900, vol = .02) { const r = rng(seed), b = []; let c = 100; for (let i = 0; i < n; i++) { const o = c * (1 + (r() - .5) * vol * .6); let h = o, l = o; c = o; for (let k = 0; k < 8; k++) { c *= 1 + (r() - .4995) * vol; h = Math.max(h, c); l = Math.min(l, c); } b.push({ open: o, high: h, low: l, close: c }); } return b; }
// 꺾이는 점을 잇는 봉. pts: [봉, 가격]
function path2(pts, seed = 5, noise = .15) { const r = rng(seed), b = []; let p = pts[0][1]; for (let k = 1; k < pts.length; k++) { const [i0, v0] = pts[k - 1], [i1, v1] = pts[k]; for (let i = i0 + 1; i <= i1; i++) { const c = v0 + (v1 - v0) * (i - i0) / (i1 - i0) + (i === i1 ? 0 : (r() - .5) * noise), o = p; b.push({ open: o, close: c, high: Math.max(o, c) + .25, low: Math.min(o, c) - .25 }); p = c; } } return b; }
const id = e => [e.kind, e.dir, e.j, e.trig, e.stop, e.target, e.max].join(), scan = b => A.scan(A.prep(b), 261, b.length - 1);

test('성적을 매긴 엔진 그대로다(바꾸면 ADVISOR_PROTOCOL_4.md 를 다시 해야 한다)', () => {
  assert.equal(createHash('sha256').update(src.trim()).digest('hex').slice(0, 16), 'fdeca687e6f74b35');
});
test('뒤의 봉을 잘라도 앞의 신호가 같고, 끝부분만 훑어도 같다', () => {
  for (const s of [11, 12, 13, 14]) { const b = walk(s), all = scan(b); assert.ok(all.length > 5); for (const z of [430, 611, 777]) { const cut = b.slice(0, z), S = A.prep(cut); assert.deepEqual(A.scan(S, 261, z - 1).map(id), all.filter(e => e.j < z).map(id)); assert.deepEqual(A.scan(S, z - 12, z - 1).map(id), all.filter(e => e.j >= z - 12 && e.j < z).map(id)); } }
});
test('가격을 뒤집으면 신호도 뒤집힌다', () => {
  const swap = { ascTri: 'descTri', descTri: 'ascTri', riseWedge: 'fallWedge', fallWedge: 'riseWedge', upCh: 'downCh', downCh: 'upCh' };
  for (const s of [21, 22, 23]) { const b = walk(s), f = x => 1024 - x, m = b.map(x => ({ open: f(x.open), high: f(x.low), low: f(x.high), close: f(x.close) })), k = (e, z) => `${z ? swap[e.kind] || e.kind : e.kind}|${z ? -e.dir : e.dir}|${e.j}`, no = e => e.kind !== 'cup'; assert.deepEqual(scan(b).filter(no).map(e => k(e)).sort(), scan(m).filter(no).map(e => k(e, true)).sort()); }
});
test('계획의 가격 차례가 맞고 목표가 0 아래로 가지 않는다', () => {
  let n = 0; for (let s = 31; s < 40; s++) for (const e of scan(walk(s, 900, .035))) { if (e.kind === 'trend') continue; n++; assert.ok([e.trig, e.stop, e.max, e.rr].every(Number.isFinite)); if (e.dir > 0) assert.ok(e.stop < e.trig && e.trig < e.max && e.max < e.target); else assert.ok(e.stop > e.trig && (e.target === null || (e.target > 0 && e.target < e.trig))); } assert.ok(n > 100);
});
test('쌍바닥을 찾고, 넘기 전에는 기다리고, 넘으면 발동한다', () => {
  const pts = [[0, 100], [200, 130], [240, 110], [258, 118], [276, 110.2], [292, 117]], b = path2(pts), r = A.read(b), u = r.wait.find(x => x.kind === 'double' && x.dir > 0); assert.ok(u, '기다리는 쌍바닥'); assert.ok(u.trig > 118 && u.trig < 120 && u.stop < 110); assert.ok(!r.recent.some(x => x.kind === 'double'));
  const r2 = A.read(path2([...pts, [295, 121]])); assert.ok(r2.recent.some(x => x.kind === 'double' && x.dir > 0), '발동');
});
test('모양이 없는 곧은 상승에서는 모양을 만들어 내지 않는다', () => {
  const r = A.read(path2([[0, 100], [320, 180]], 9, .05)); assert.ok(r); assert.equal(r.s.pair, null); assert.equal(r.s.bull.length + r.s.bear.length, 0);
});
test('손절과 목표에 같은 날 닿으면 손절, 손절선 바로 위에서 시작하면 사지 않는다', () => {
  const b = walk(41, 300), S = A.prep(b), n = 300, e = { dir: 1, j: n - 3, a: 2, stop: 50, target: 60, max: 58 }, set = (k, o, h, l, c) => { S.up.o[k] = o; S.up.h[k] = h; S.up.l[k] = l; S.up.c[k] = c; };
  set(n - 2, 55, 61, 49, 55); assert.equal(A.follow(S, e, n - 1).st, 'stop'); set(n - 2, 50.5, 52, 50.2, 51); assert.equal(A.follow(S, e, n - 1).st, 'skip'); set(n - 2, 55, 61, 54, 60); assert.equal(A.follow(S, e, n - 1).st, 'hit'); assert.equal(A.follow(S, { ...e, j: n - 1 }, n - 1).st, 'new');
});
test('봉이 모자라거나 고가·저가가 비면 아무것도 말하지 않는다', () => {
  assert.equal(A.read(walk(1, 100)), null); assert.equal(A.read(walk(1, 400).map((x, i) => i % 10 ? x : { ...x, high: null })), null); assert.equal(A.read(null), null); assert.equal(A.read(walk(1, 200)).full, false); assert.equal(A.read(walk(1, 400)).full, true);
});

// ---------- 화면(mod-lines-ui) ----------
const pick = (a, b) => { const i = html.indexOf(a); return html.slice(i, html.indexOf(b, i)); }, el = { innerHTML: '' }, CH = { ticker: 'AAPL', interval: 'D', hist: [] }, tags = [], noop = () => {};
const box = { console, CH, CH_ALL: [CH], CHS: { host: null }, chX: i => i * 6, chPlotW: () => 900, cvBg: () => '#000', chDrawMarkers: noop, chFmtPrice: v => v.toFixed(2), fmtPx: v => '$' + v.toFixed(2), escapeHtml: x => String(x).replace(/[<>&"]/g, ''), chWith: (i, f) => f(), chDraw: noop, chSyncToolbar: noop, localStorage: { getItem: () => null, setItem: noop }, CSS: { escape: x => x },
  document: { getElementById: () => el, addEventListener: noop, createElement: () => ({}), head: { appendChild: noop }, querySelector: () => null } };
box.window = box; box.AutoLines = A; new Function('window', /<script id="mod-four">([\s\S]*?)<\/script>/.exec(html)[1])(box); const names = Object.keys(box); new Function(...names, pick('const CH_IV = {', 'const chIsIntra') + /<script id="mod-lines-ui">([\s\S]*?)<\/script>/.exec(html)[1])(...names.map(k => box[k])); const UI = box.LinesUI;
const T = s => Date.parse(s) / 1000, done = (iv, rows, got, session, off = -18000, gran) => { const h = rows.map(r => typeof r === 'string' ? { t: T(r), volume: 9, high: 2, low: 1 } : { t: T(r[0]), volume: 0, high: 1, low: 1 }); h.gotAt = T(got) * 1000; h.off = off; h.gran = gran; if (session) h.session = { start: T(session[0]), end: T(session[1]), at: T(session[2] || got) }; const d = UI.done({ interval: iv, hist: h }); return `${d.n}${d.open ? ' open' : ''}`; };
test('끝나지 않은 봉과 뒤에 붙는 실시간 행은 넣지 않는다', () => {
  const day = d => [`2026-12-${d}T14:30Z`, `2026-12-${d}T21:00Z`], W = ['2026-12-14T05:00Z', '2026-12-21T05:00Z'], M = ['2026-11-01T04:00Z', '2026-12-01T05:00Z'];
  assert.equal(done('D', [day(22)[0], '2026-12-23T18:00Z'], '2026-12-23T18:00Z', day(23)), '1 open', '장중'); assert.equal(done('D', [day(22)[0], day(23)[0]], '2026-12-23T22:00Z', [...day(23), '2026-12-23T21:00:01Z']), '2', '장 마감 뒤'); assert.equal(done('D', [day(22)[0], day(23)[0]], '2026-12-24T03:00Z', [...day(23), '2026-12-23T18:00Z']), '1 open', '장중에 저장된 값'); assert.equal(done('D', [day(22)[0], day(23)[0]], '2026-12-23T21:05Z', [...day(23), '2026-12-23T20:50Z']), '1 open', '늦게 오는 시세'); assert.equal(done('D', [day(22)[0], day(23)[0]], '2026-12-24T12:00Z', day(24)), '2', '다음 날 장 시작 전');
  assert.equal(done('D', [day(22)[0], day(23)[0]], '2026-12-23T16:00Z'), '1 open', '장 시간 모름'); assert.equal(done('D', [day(21)[0], day(22)[0]], '2026-12-23T16:00Z'), '2');
  assert.equal(done('W', [...W, '2026-12-23T18:00Z'], '2026-12-23T18:00Z', day(23)), '1 open', '주중'); assert.equal(done('W', W, '2026-12-23T18:00Z', day(23)), '1 open'); assert.equal(done('W', [...W, '2026-12-25T21:00Z'], '2026-12-25T21:30Z', day(25)), '2', '금요일 마감 뒤'); assert.equal(done('W', [...W, '2026-12-25T21:00Z'], '2026-12-26T12:00Z', day(25)), '2', '토요일'); assert.equal(done('W', [...W, '2026-12-25T21:00Z'], '2026-12-28T13:00Z', day(28)), '2', '다음 월요일'); assert.equal(done('W', W, '2026-12-26T12:00Z', ['2026-12-26T00:00Z', '2026-12-26T23:59Z'], 0), '1 open', '쉬지 않는 시장의 토요일');
  assert.equal(done('W', ['2026-12-13T15:00Z', '2026-12-20T15:00Z', '2026-12-23T06:30Z'], '2026-12-23T20:00Z', ['2026-12-23T00:00Z', '2026-12-23T06:30Z'], 32400), '1 open', '한국 주봉');
  assert.equal(done('M', [...M, '2026-12-31T20:59Z'], '2026-12-31T20:59Z', day(31)), '1 open', '월말 장중'); assert.equal(done('M', [...M, '2026-12-31T21:00Z'], '2027-01-01T15:00Z', day(31)), '2', '새 달');
  const Q = ['2026-09-01T04:00Z', '2026-12-01T05:00Z']; assert.equal(done('M', [...Q, '2027-01-05T18:00Z'], '2027-01-05T18:00Z', null, -18000, '3mo'), '1 open', '월봉 자리에 온 3개월봉'); assert.equal(done('M', [...Q, '2026-12-23T18:00Z'], '2026-12-23T18:00Z', null, -18000, '3mo'), '1 open'); assert.equal(done('M', [...Q, '2027-03-01T05:00Z'], '2027-03-02T18:00Z', null, -18000, '3mo'), '2 open'); assert.equal(done('M', [...W, '2026-12-23T18:00Z'], '2026-12-23T18:00Z', day(23), -18000, '1wk'), '1 open', '월봉 자리에 온 주봉');
  assert.equal(done('60m', ['2026-12-23T18:30Z', '2026-12-23T19:30Z', '2026-12-23T19:52Z'], '2026-12-23T19:52Z', day(23)), '1 open', '진행 중인 시간봉'); assert.equal(done('5m', ['2026-12-23T19:40Z', '2026-12-23T19:45Z', '2026-12-23T19:47Z'], '2026-12-23T19:47:30Z', day(23)), '1 open'); assert.equal(done('60m', ['2026-12-23T19:30Z', '2026-12-23T20:30Z', ['2026-12-23T21:00Z']], '2026-12-23T23:00Z', day(23)), '2', '마감 행은 봉이 아니다'); assert.equal(done('60m', ['2026-12-23T19:30Z', '2026-12-23T20:30Z'], '2026-12-23T23:00Z', day(23)), '2');
});
const line = g => g.innerHTML.replace(/<div class="al-tabs"[\s\S]*?<\/div>/, "").replace(/<details[\s\S]*?<\/details>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
test('카드의 말이 신호와 어긋나지 않는다', () => {
  const seen = {}, cv = new Proxy({ measureText: t => ({ width: t.length * 6 }), fillText: t => tags.push(t) }, { get: (o, k) => k in o ? o[k] : (...a) => a.forEach(v => { if (typeof v === 'number') assert.ok(Number.isFinite(v)); }), set: () => true });
  for (let s = 1; s <= 260; s++) { const b = walk(s * 7 + 3, 420, .012 + (s % 5) * .005); b.forEach((x, i) => { x.t = 1.7e9 + i * 86400; x.date = 'd' + i; x.volume = 1; }); b.gotAt = 3e12; b.session = { start: 2.9e9, end: 2.91e9 }; CH.hist = b; CH.dsKey = 'k' + s; tags.length = 0; UI.render(); UI.draw(cv, { yOf: v => v, pane: { y0: -1e9, y1: 1e9 } }, CH); const m = UI.model(CH), g = m.g[0], x = line(el), chart = tags.join(' '); assert.ok(!/NaN|undefined|null|Infinity/.test(x + chart), x); if (!g) continue;
    const e = g.fired, buy = e ? e.dir > 0 && e : g.up, sell = e ? e.dir < 0 && e : g.dn, last = b[b.length - 1].close, L = e && A.at(e.line, m.r.s.i), k = `${e ? e.now.st : 'wait'}${buy ? '+' : ''}${sell ? '-' : ''}${(e || buy || sell).mode}`; seen[k] = (seen[k] || 0) + 1;
    if (sell && sell.mode === 'bounce') { assert.ok(!/아래로 깨|아래로 끝나면/.test(x), x); assert.ok(!/무너/.test(chart), chart); }
    if (sell && !buy) assert.ok(!/너무 뛰어서|손절선에 닿음|목표에 닿음|이미 너무 올라/.test(x), x);
    if (buy && buy.mode === 'bounce') assert.ok(!/돌파선/.test(chart), chart);
    if (e && e.dir > 0 && ['new', 'live'].includes(e.now.st)) assert.equal(/선 아래로 내려와/.test(x), last < L, x);
    if (e && e.now.st === 'new' && buy && last > buy.max) assert.ok(/이하/.test(x) && !/마지막 종가\. /.test(x), x);
    if (e && !['double', 'hs'].includes(e.kind)) assert.ok(!/있어요\. 진입/.test(x) , x);
    assert.ok(!/고예요|\d이에요/.test(x), x); assert.ok(/미국 대형주 2019~2026년/.test(x) || !/비슷하게 움직이던 종목은/.test(x), x); }
  console.log(JSON.stringify(seen)); for (const k of ['new', 'live', 'stop', 'wait']) assert.ok(Object.keys(seen).some(z => z.startsWith(k)), k);
});
