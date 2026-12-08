// 브라우저 스모크 테스트: docs/ 를 띄워 모든 탭을 열고 자바스크립트 오류가 없는지 본다.
// 사용: python3 build.py 후 node smoke.mjs   (로컬에 설치된 Edge 를 쓰려면 SMOKE_CHANNEL=msedge)
// 외부 요청(시세 프록시·Google 등)은 모두 빈 응답으로 막으므로 데이터 값은 검사하지 않는다.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..', 'docs');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html';
  const file = path.join(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});
const errors = [];
let fail = 0;
try {
  const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 1280, height: 900 } });
  await context.route(url => !url.href.startsWith(base), route => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{}' }));
  const page = await context.newPage();
  let where = '첫 화면';
  page.on('pageerror', e => errors.push(`[${where}] ${e.message}`));
  await page.goto(base + '/index.html', { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  const tabs = await page.evaluate(() => Object.keys(APP_TABS));
  for (const tab of tabs) {
    where = tab;
    await page.evaluate(t => switchAppTab(t), tab);
    await page.waitForTimeout(600);
  }
  console.log(`탭 ${tabs.length}개 열기 완료 · 오류 ${errors.length}건`);
  errors.forEach(e => console.error('✗ ' + e));
  fail = errors.length || !tabs.length ? 1 : 0;
} finally {
  await browser.close();
  server.close();
}
process.exit(fail);
