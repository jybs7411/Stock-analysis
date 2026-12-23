# 2차 검증 자료: 한국·일본·유럽 대형주와 1978년부터의 미국 일봉(Yahoo). 명단은 위키백과의 현재 지수 구성. 사용: python fetch-world.py <데이터>
import sys, json, re, os, time, urllib.request, urllib.parse; from concurrent.futures import ThreadPoolExecutor
D = sys.argv[1]; W = f'{D}/world'; os.makedirs(W, exist_ok=True)
def get(u, n=4):
    for k in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 research-client/1.0'}), timeout=30).read().decode()
        except urllib.error.HTTPError as e:
            if e.code in (400, 404): return None
        except Exception: pass
        time.sleep(1.5 * (k + 1))
def wiki(p, lang='en'): j = json.loads(get(f'https://{lang}.wikipedia.org/w/api.php?action=parse&format=json&redirects=1&prop=text&page=' + urllib.parse.quote(p)) or '{}'); return j.get('parse', {}).get('text', {}).get('*', '')
def cells(h): return [re.sub(r'<[^>]+>|&#\d+;|&nbsp;', '', c).strip() for c in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', h, re.S)]
SRC = {'KR': [('KOSPI 200', r'^\d{5}0$', '.KS', '^KS11'), ], 'JP': [('Nikkei 225', r'^\d{3}[0-9A]$', '.T', '^N225')],
       'EU': [('DAX', r'^[A-Z0-9]{2,5}\.DE$', '', '^GDAXI'), ('CAC 40', r'^[A-Z0-9]{1,5}\.PA$', '', '^FCHI'), ('FTSE 100 Index', r'^[A-Z][A-Z.]{1,4}$', '.L', '^FTSE'), ('AEX index', r'^[A-Z]{2,5}$', '.AS', '^AEX'), ('Swiss Market Index', r'^[A-Z]{3,5}$', '.SW', '^SSMI'), ('IBEX 35', r'^[A-Z]{2,5}\.MC$', '', '^IBEX')]}
if not os.path.exists(f'{D}/world.json'):
    L = {}
    for m, S in SRC.items():
        for p, rx, suf, ix in S:
            h = wiki(p); links = re.findall(r'TYO\s*:\s*(\d{3}[0-9A])\b', re.sub(r'<[^>]+>|&#160;|&nbsp;', ' ', h)) if m == 'JP' else []
            T = {t.rstrip('.').replace('.', '-') + suf if suf else t for t in (links if m == 'JP' else cells(h)) if re.match(rx, t) and t != '-FTSE'}
            print(m, p, len(h), len(T), sorted(T)[:6]); [L.setdefault(t, [m, ix]) for t in T]
    json.dump(L, open(f'{D}/world.json', 'w'))
L = json.load(open(f'{D}/world.json')); I = sorted({v[1] for v in L.values()})
US = [f[:-5] for f in os.listdir(f'{D}/px') if f.endswith('.json')] if '--us' in sys.argv else []; US += ['_GSPC'] * (bool(US) and '_GSPC' not in US)
def one(a):
    t, out, p1 = a; f = f'{W}/{out}.json'
    if os.path.exists(f): return 'have'
    s = get(f'https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(t)}?period1={p1}&period2=1798100000&interval=1d&events=div%2Csplit'); x = ((json.loads(s) if s else {}).get('chart', {}).get('result') or [None])[0]
    if not x or not x.get('timestamp'): return 'none ' + t
    q = x['indicators']['quote'][0]; off = x['meta']['gmtoffset']; o = {z: [] for z in 'dohlcv'}
    for i, ts in enumerate(x['timestamp']):
        c = q['close'][i]
        if not c or c <= 0: continue
        o['d'].append(time.strftime('%Y-%m-%d', time.gmtime(ts + off))); o['c'].append(c); o['o'].append(q['open'][i] or c); o['h'].append(max(q['high'][i] or c, c)); o['l'].append(min(q['low'][i] or c, c)); o['v'].append(q['volume'][i] or 0)
    json.dump(o, open(f, 'w')); return 'ok'
J = [(t, t.replace('^', '_'), 852076800) for t in list(L) + I] + [(t.replace('_', '^'), 'US_' + t, 252460800) for t in US]
from collections import Counter; r = list(ThreadPoolExecutor(8).map(one, J)); print(Counter(x.split()[0] for x in r)); print([x[5:] for x in r if x.startswith('none')][:60])
