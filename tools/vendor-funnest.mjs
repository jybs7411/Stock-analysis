// vendor/funnest/{core,ui}.js(모듈) → vendor/funnest/funnest.js(일반 스크립트, window.FunnestCharts = { core, ui }).
// index.html 을 파일로 직접 열면(file://) 브라우저가 모듈을 막으므로 앱은 이 파일만 읽는다. 두 원본을 바꿨을 때만 다시 실행한다: node tools/vendor-funnest.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const D = new URL('../vendor/funnest/', import.meta.url), read = f => fs.readFileSync(new URL(f, D), 'utf8').replace(/\r\n/g, '\n');
const names = s => s.split(',').map(x => x.trim()).filter(Boolean).map(x => x.split(/\s+as\s+/));
const EX = /^export \{([^}]*)\};?\s*$/m, IM = /^import \{([^}]*)\} from "\.\/core\.js";$/gm;
function wrap(src) {
  const ins = []; src = src.replace(IM, (_, l) => { ins.push(...names(l)); return ''; }); let out = null; src = src.replace(EX, (_, l) => { out = names(l); return ''; });
  if (!out || /^(import|export)\b/m.test(src)) throw new Error('모르는 import/export 형식이 남아 있습니다');
  const seen = new Set(), use = ins.filter(([a, b = a]) => !seen.has(b) && seen.add(b));
  return `(function () {\n${use.length ? `const { ${use.map(([a, b]) => b ? `${a}: ${b}` : a).join(', ')} } = core;\n` : ''}${src}\nreturn { ${out.map(([a, b]) => b ? `${b}: ${a}` : a).join(', ')} };\n})()`;
}
const code = `// 생성물: tools/vendor-funnest.mjs 가 core.js·ui.js 로 만든다. Funnest Charts, Apache-2.0 (LICENSE·NOTICE)\n(function () {\n'use strict';\nconst core = ${wrap(read('core.js'))};\nconst ui = ${wrap(read('ui.js'))};\nwindow.FunnestCharts = { core, ui };\n})();\n`;
new vm.Script(code); fs.writeFileSync(new URL('funnest.js', D), code); console.log(`funnest.js ${Math.round(code.length / 1024)}KB`);
