# 5차 새 자료: 앞선 차수에서 한 번도 열지 않은 시장. 명단은 위키백과의 현재 구성, 봉은 Yahoo. 사용: python fetch-fresh.py <이번 데이터> <앞선 데이터(겹치는 종목을 뺀다)>
import sys, os, re, json, time, io, urllib.request, urllib.parse; from concurrent.futures import ThreadPoolExecutor; from collections import Counter
import pandas as pd
D, OLD = sys.argv[1:3]; W = f'{D}/world'; os.makedirs(W, exist_ok=True)
def get(u, n=4):
    for k in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 research-client/1.0'}), timeout=30).read().decode()
        except urllib.error.HTTPError as e:
            if e.code in (400, 404): return None
        except Exception: pass
        time.sleep(1.5 * (k + 1))
def wiki(p): return json.loads(get('https://en.wikipedia.org/w/api.php?action=parse&format=json&redirects=1&prop=text&page=' + urllib.parse.quote(p)) or '{}').get('parse', {}).get('text', {}).get('*', '')
def col(p, names, least):   # 이름이 맞는 열이 있는 첫 표(뒤의 긴 표는 편입·제외 이력이라 쓰면 안 된다)
    best = []
    for t in pd.read_html(io.StringIO(wiki(p)), flavor='lxml'):
        if all(isinstance(x, int) for x in t.columns): t.columns = [str(x) for x in t.iloc[0]]; t = t.iloc[1:]   # 제목 줄이 첫 행인 표
        c = {str(x[-1] if isinstance(x, tuple) else x).strip().lower(): x for x in t.columns}
        for n in names:
            if n in c and len(t) >= least and not best: best = [str(v).strip() for v in t[c[n]]]
    return best
if not os.path.exists(f'{D}/world.json'):
    used = {f[:-5] for f in os.listdir(f'{OLD}/px')} | {f[3:-5] for f in os.listdir(f'{OLD}/world') if f.startswith('US_')}; L = {}
    dash = lambda t: t.replace('.', '-')
    G = {'MID': [dash(t) for t in col('List of S&P 400 companies', ['symbol', 'ticker symbol', 'ticker'], 300) if dash(t) not in used and t not in used],
         'CA': [dash(t) + '.TO' for t in col('S&P/TSX Composite Index', ['ticker', 'symbol'], 150)], 'AU': [t + '.AX' for t in col('S&P/ASX 200', ['code', 'asx code', 'symbol'], 150)],
         'IN': [t + '.NS' for t in col('NIFTY 500', ['symbol', 'ticker'], 300)], 'HK': [m.zfill(4) + '.HK' for t in col('Hang Seng Index', ['ticker', 'symbol', 'code'], 40) for m in re.findall(r'(\d{1,4})$', t)]}
    ix = dict(MID='^GSPC', CA='^GSPTSE', AU='^AXJO', IN='^NSEI', HK='^HSI')
    for m, T in G.items(): print(m, len(T), T[:6]); [L.setdefault(t, [m, ix[m]]) for t in T if re.match(r'^[A-Z0-9&\-.]+$', t)]
    json.dump(L, open(f'{D}/world.json', 'w'))
    if '--list' in sys.argv: raise SystemExit
L = json.load(open(f'{D}/world.json')); I = sorted({v[1] for v in L.values()})
def one(t):
    f = f"{W}/{t.replace('^', '_')}.json"
    if os.path.exists(f): return 'have'
    s = get(f'https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(t)}?period1=852076800&period2=1798100000&interval=1d&events=div%2Csplit'); x = ((json.loads(s) if s else {}).get('chart', {}).get('result') or [None])[0]
    if not x or not x.get('timestamp'): return 'none ' + t
    q = x['indicators']['quote'][0]; off = x['meta']['gmtoffset']; o = {z: [] for z in 'dohlcv'}
    for i, ts in enumerate(x['timestamp']):
        c = q['close'][i]
        if not c or c <= 0: continue
        o['d'].append(time.strftime('%Y-%m-%d', time.gmtime(ts + off))); o['c'].append(c); o['o'].append(q['open'][i] or c); o['h'].append(max(q['high'][i] or c, c)); o['l'].append(min(q['low'][i] or c, c)); o['v'].append(q['volume'][i] or 0)
    json.dump(o, open(f, 'w')); return 'ok'
r = list(ThreadPoolExecutor(8).map(one, I + list(L))); print(Counter(x.split()[0] for x in r)); print([x[5:] for x in r if x.startswith('none')][:60])
