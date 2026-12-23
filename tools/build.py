#!/usr/bin/env python3
"""index.html(소스) → docs/ (폰에서 설치·사용하기 좋은 배포본) 만들기.

 - Tailwind CDN(브라우저에서 매번 계산) 대신 미리 빌드한 app.css 사용
 - FontAwesome 을 docs/fa/ 에 함께 넣어 자체 제공
 - manifest·서비스 워커·아이콘 복사 (홈 화면 설치, 앱 껍데기 오프라인)
사용: cd tools && npm install && python3 build.py   (index.html 을 고칠 때마다 다시 실행 후 docs/ 를 커밋)
"""
import hashlib, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, 'tools')
OUT = os.path.join(ROOT, 'docs')
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

# 1) CSS 빌드
os.makedirs(OUT, exist_ok=True)
css_path = os.path.join(OUT, 'app.css')
tw = os.path.join(TOOLS, 'node_modules', '.bin', 'tailwindcss.cmd' if os.name == 'nt' else 'tailwindcss')
if not os.path.exists(tw):
    sys.exit('먼저 tools 폴더에서 npm install 을 실행하세요.')
subprocess.run([tw, '-c', 'tailwind.config.js', '-i', 'in.css', '-o', css_path, '--minify'], cwd=TOOLS, check=True, stderr=subprocess.DEVNULL)

# 2) FontAwesome (woff2 만)
fa_src = os.path.join(TOOLS, 'node_modules', '@fortawesome', 'fontawesome-free')
fa_out = os.path.join(OUT, 'fa')
shutil.rmtree(fa_out, ignore_errors=True)
os.makedirs(os.path.join(fa_out, 'css'))
os.makedirs(os.path.join(fa_out, 'webfonts'))
shutil.copy(os.path.join(fa_src, 'css', 'all.min.css'), os.path.join(fa_out, 'css'))
for f in os.listdir(os.path.join(fa_src, 'webfonts')):
    if f.endswith('.woff2'):
        shutil.copy(os.path.join(fa_src, 'webfonts', f), os.path.join(fa_out, 'webfonts'))

# 3) index.html 변환
html = src
n0 = len(html)
# 주소에 내용 해시를 붙인다: 새 화면이 서비스 워커에 저장된 옛 CSS·번역을 쓰지 않게 (배포 직후 첫 화면이 섞이는 문제)
digest = lambda p: hashlib.sha1(open(p, 'rb').read()).hexdigest()[:10]
css_v = digest(css_path)
html = html.replace('<script src="https://cdn.tailwindcss.com"></script>', f'<link rel="stylesheet" href="app.css?v={css_v}">')
i18n_tag = '''<script src="i18n/' + L + '.js">'''
assert html.count(i18n_tag) == 1
i18n_v = hashlib.sha1(''.join(digest(os.path.join(ROOT, 'i18n', l + '.js')) for l in ('en', 'de')).encode()).hexdigest()[:10]
html = html.replace(i18n_tag, i18n_tag.replace('.js">', f'.js?v={i18n_v}">'))
html, k = re.subn(r'\s*<script>\s*tailwind\.config = \{.*?\n  </script>', '', html, count=1, flags=re.S)
assert k == 1, 'tailwind.config 블록을 찾지 못했습니다'
fa_cdn = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
assert fa_cdn in html
html = html.replace(fa_cdn, 'fa/css/all.min.css')
assert 'cdn.tailwindcss.com' not in html
# 차트 라이브러리: ui.js 가 core.js 를 상대 주소로 읽으므로 폴더 이름에 해시를 붙인다
fc_src = os.path.join(ROOT, 'vendor', 'funnest')
fc_dir = 'vendor/funnest-' + hashlib.sha1((digest(os.path.join(fc_src, 'core.js')) + digest(os.path.join(fc_src, 'ui.js'))).encode()).hexdigest()[:10]
assert html.count("'vendor/funnest/") == 2
html = html.replace("'vendor/funnest/", f"'{fc_dir}/")
shutil.rmtree(os.path.join(OUT, 'vendor'), ignore_errors=True)
shutil.copytree(fc_src, os.path.join(OUT, *fc_dir.split('/')))
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(html)

# 4) PWA 파일
shutil.copy(os.path.join(ROOT, 'pwa', 'manifest.webmanifest'), OUT)
shutil.rmtree(os.path.join(OUT, 'icons'), ignore_errors=True)
shutil.copytree(os.path.join(ROOT, 'pwa', 'icons'), os.path.join(OUT, 'icons'))
# PC의 Claude 연결 프로그램: 앱의 'Claude 연결' 안내가 이 주소에서 내려받는다
os.makedirs(os.path.join(OUT, 'pc'), exist_ok=True)
shutil.copy(os.path.join(ROOT, 'pc', 'claude-link.mjs'), os.path.join(OUT, 'pc'))
# 번역 사전(i18n/en.js, de.js) 복사 — 선택한 언어일 때만 앱이 읽는다
shutil.rmtree(os.path.join(OUT, 'i18n'), ignore_errors=True)
os.makedirs(os.path.join(OUT, 'i18n'))
for lang in ('en', 'de'):
    src_js = os.path.join(ROOT, 'i18n', lang + '.js')
    if os.path.exists(src_js):
        shutil.copy(src_js, os.path.join(OUT, 'i18n', lang + '.js'))
h = hashlib.sha1()
for p in [os.path.join(OUT, 'index.html'), css_path] + sorted(os.path.join(OUT, 'i18n', f) for f in os.listdir(os.path.join(OUT, 'i18n'))):
    h.update(open(p, 'rb').read())
sw = open(os.path.join(ROOT, 'pwa', 'sw.js'), encoding='utf-8').read().replace('__BUILD__', h.hexdigest()[:10]).replace('__CSS__', css_v).replace('__FC__', fc_dir)
open(os.path.join(OUT, 'sw.js'), 'w', encoding='utf-8').write(sw)
# 켜 둔 앱이 새 버전을 알아채는 데 쓴다 (index.html 의 mod-update)
ver = re.search(r"const APP_VERSION = '(\d+\.\d+\.\d+)'", src).group(1)
open(os.path.join(OUT, 'version.json'), 'w', encoding='utf-8').write('{"version":"%s"}\n' % ver)
open(os.path.join(OUT, '.nojekyll'), 'w').write('')  # GitHub Pages 가 파일을 가공하지 않게

size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(OUT) for f in fs)
print(f'docs/ 생성 완료: app.css {os.path.getsize(css_path)//1024}KB, index.html {os.path.getsize(os.path.join(OUT,"index.html"))//1024}KB, 전체 {size//1024}KB')
