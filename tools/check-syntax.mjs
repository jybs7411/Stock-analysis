// index.html 의 인라인 스크립트 문법 검사: node tools/check-syntax.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'acorn';

const here = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/g;
let m, n = 0, fail = 0;
while ((m = re.exec(html))) {
  const attrs = m[1] || '';
  if (/\bsrc=/.test(attrs) || /type="(?!text\/javascript|module)/.test(attrs) || !m[2].trim()) continue;
  n++;
  const line = html.slice(0, m.index).split('\n').length;
  try { parse(m[2], { ecmaVersion: 'latest', sourceType: /type="module"/.test(attrs) ? 'module' : 'script' }); }
  catch (e) { fail++; console.error(`✗ index.html:${line + (e.loc ? e.loc.line - 1 : 0)} ${e.message}`); }
}
console.log(`인라인 스크립트 ${n}개 검사 · 실패 ${fail}건`);
process.exit(fail || !n ? 1 : 0);
