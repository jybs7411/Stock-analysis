// 백테스트용 데이터 받기: S&P 500 편입 이력 → 종목별 일봉(Yahoo), 시장 지표, 재무 공시(SEC companyfacts, 공시일 포함)
// 사용: node tools/backtest/fetch-data.mjs <데이터 폴더> prices|facts     이미 받은 파일은 건너뛴다. 저장소 안에 데이터를 두지 않는다.
import fs from 'node:fs'; import path from 'node:path'; import { RENAME, SKIP } from './names.mjs';
const [, , DIR, WHAT = 'prices'] = process.argv;
if (!DIR) { console.error('데이터 폴더를 지정하세요'); process.exit(1); }
const csv = f => { const L = fs.readFileSync(path.join(DIR, f), 'utf8').trim().split(/\r?\n/); const p = s => { const o = []; let q = 0, c = ''; for (const ch of s) { if (ch === '"') q ^= 1; else if (ch === ',' && !q) { o.push(c); c = ''; } else c += ch; } o.push(c); return o; }; const h = p(L[0]); return L.slice(1).map(l => Object.fromEntries(p(l).map((v, i) => [h[i], v]))); };
export const MACRO = ['SPY', '^GSPC', '^VIX', '^TNX', '^IRX', 'HYG', 'LQD', 'IEF', 'RSP'];
const ya = t => t.replace(/\./g, '-');
const fname = t => t.replace('^', '_');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function pool(items, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const x = items[i++]; await fn(x); } })); }
async function get(url, ua) { for (let k = 0; k < 4; k++) { try { const r = await fetch(url, { headers: { 'User-Agent': ua }, signal: AbortSignal.timeout(30000) }); if (r.status === 404 || r.status === 400) return null; if (r.ok) return await r.json(); } catch { } await sleep(1500 * (k + 1)); } return undefined; }

if (WHAT === 'prices') {
  const out = path.join(DIR, 'px'); fs.mkdirSync(out, { recursive: true });
  const need = new Set(MACRO);
  for (const r of csv('intervals.csv')) if (!r.end_date || r.end_date >= '2000-01-01') { need.add(ya(r.ticker)); if (RENAME[r.ticker] && !SKIP.has(r.ticker)) need.add(ya(RENAME[r.ticker])); }
  const todo = [...need].filter(t => !fs.existsSync(path.join(out, fname(t) + '.json')));
  let ok = 0, none = 0, err = 0;
  await pool(todo, 8, async t => {
    const j = await get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(t)}?period1=852076800&period2=1798100000&interval=1d&events=div%2Csplit`, 'Mozilla/5.0');
    const x = j?.chart?.result?.[0], q = x?.indicators?.quote?.[0], a = x?.indicators?.adjclose?.[0]?.adjclose;
    if (j === undefined) { err++; return; }
    if (!x?.timestamp || !q) { none++; fs.writeFileSync(path.join(out, fname(t) + '.json'), 'null'); return; }
    const o = { d: [], o: [], h: [], l: [], c: [], a: [], v: [] };
    x.timestamp.forEach((ts, i) => { if (!(q.close[i] > 0)) return; const c = q.close[i]; o.d.push(new Date((ts + x.meta.gmtoffset) * 1000).toISOString().slice(0, 10)); o.o.push(q.open[i] > 0 ? q.open[i] : c); o.h.push(Math.max(q.high[i] || c, c)); o.l.push(q.low[i] > 0 ? Math.min(q.low[i], c) : c); o.c.push(c); o.a.push(a?.[i] > 0 ? a[i] : c); o.v.push(q.volume[i] || 0); });
    fs.writeFileSync(path.join(out, fname(t) + '.json'), JSON.stringify(o)); ok++;
  });
  console.log({ need: need.size, todo: todo.length, ok, none, err });
} else if (WHAT === 'splits') { // 공시 주식 수를 분할 반영 주가와 맞추기 위한 분할 이력
  const o = {}; await pool(csv('current.csv').map(r => ya(r.Symbol)), 8, async t => { const j = await get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(t)}?period1=1199145600&period2=1798100000&interval=3mo&events=split`, 'Mozilla/5.0'); o[t] = Object.values(j?.chart?.result?.[0]?.events?.splits || {}).map(x => [new Date(x.date * 1000).toISOString().slice(0, 10), x.numerator / x.denominator]); });
  fs.writeFileSync(path.join(DIR, 'splits.json'), JSON.stringify(o)); console.log({ n: Object.keys(o).length, split: Object.values(o).filter(x => x.length).length });
} else {
  const out = path.join(DIR, 'facts'); fs.mkdirSync(out, { recursive: true });
  const TAGS = ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax', 'RevenueFromContractWithCustomerIncludingAssessedTax', 'SalesRevenueNet', 'RevenuesNetOfInterestExpense', 'NetIncomeLoss', 'ProfitLoss', 'EarningsPerShareDiluted', 'StockholdersEquity', 'StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest', 'Assets', 'NetCashProvidedByUsedInOperatingActivities', 'NetCashProvidedByUsedInOperatingActivitiesContinuingOperations', 'PaymentsToAcquirePropertyPlantAndEquipment', 'PaymentsToAcquireProductiveAssets', 'LongTermDebt', 'LongTermDebtNoncurrent', 'LongTermDebtCurrent', 'DebtCurrent', 'ShortTermBorrowings', 'OperatingIncomeLoss', 'GrossProfit', 'WeightedAverageNumberOfDilutedSharesOutstanding', 'AssetsCurrent', 'LiabilitiesCurrent'];
  const list = csv('current.csv').map(r => [ya(r.Symbol), r.CIK]).filter(([t]) => !fs.existsSync(path.join(out, t + '.json')));
  let ok = 0, bad = 0;
  await pool(list, 4, async ([t, cik]) => {
    const j = await get(`https://data.sec.gov/api/xbrl/companyfacts/CIK${String(cik).padStart(10, '0')}.json`, 'research-client/1.0');
    await sleep(600); // SEC 허용치(초당 10회)보다 충분히 낮게
    if (!j?.facts?.['us-gaap']) { bad++; if (j === null) fs.writeFileSync(path.join(out, t + '.json'), 'null'); return; }
    const g = j.facts['us-gaap'], o = {};
    for (const k of TAGS) { const u = g[k]?.units; if (!u) continue; const key = Object.keys(u)[0]; o[k] = u[key].filter(e => /^10-[KQ]/.test(e.form)).map(e => [e.start || null, e.end, e.val, e.filed]); }
    fs.writeFileSync(path.join(out, t + '.json'), JSON.stringify(o)); ok++;
  });
  console.log({ todo: list.length, ok, bad });
}
