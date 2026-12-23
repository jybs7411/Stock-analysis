    // ===== 조언 엔진 — window.Advisor =====
    // 일봉·SPY(와 있으면 VIX·재무)로 '오를 확률 · 크게 빠질 확률 · 유명 기법들의 의견 · 비중 · 팔 가격'을 계산하는 순수 함수 모음(DOM·네트워크·저장소·현재 시각을 쓰지 않는다).
    // 문구는 만들지 않는다(id·숫자만). 계수·임계값은 CFG 한 곳. 검증 규약과 결과: project-docs/ADVISOR_PROTOCOL.md, 백테스트: tools/backtest/ (이 코드를 그대로 불러 쓴다).
    // 백테스트가 알려 준 것: ① 방향을 가르는 힘은 '시장 대비 변동성' 하나뿐이었다 ② 급락 위험은 잘 맞는다 ③ 파는 시점은 평균 수익을 바꾸지 못하고(판 돈을 비슷한 종목에 다시 넣으면 어떤 규칙이든 같다) 큰 손실의 크기만 줄인다. 그래서 확률은 이 둘에서만 만들고, 나머지 기법은 과거 성적과 함께 '의견'으로만 보여 준다.
    (function () {
      const num = v => typeof v === 'number' && Number.isFinite(v);
      const CFG = Object.freeze({
        version: 1, minBars: 260,
        // 로지스틱 계수 [절편, 기울기…] — 2000~2018 자료로만 맞춤 (tools/backtest/fit.py)
        up: /*UP*/{ 63: [0.5779, -0.2299], 126: [0.793, -0.3187], 252: [1.1315, -0.5581] }/*/UP*/,          // 입력: rvol = ln(63일 변동성 / SPY 63일 변동성)
        risk: /*RISK*/{ dn5_21: [4.287, 0.551, 0.9432, -0.2949], dn10_21: [4.4368, 0.6458, 1.3153, -0.3451], dn10_63: [3.8233, 0.634, 0.8779, -0.2665], dn20_63: [4.0829, 0.6554, 1.3463, -0.3046], dn20_126: [3.9687, 0.5725, 1.1535, -0.2835], up10_63: [4.5374, 0.4027, 0.9831, -0.4146], up20_126: [4.1969, 0.6492, 0.922, -0.6073] }/*/RISK*/,    // 입력: ln(63일 변동성), ln(ATR14/가격), 20일/120일 변동성 비율
        clip: { rvol: [-0.5, 1.8], lvol: [-2.5, 0.5], latr: [-4.8, -2.3], volR: [0.4, 2.2] },
        good: 0.72, poor: 0.63,        // 12개월 확률로 나눈 묶음: 안정 / 출렁. 확률 숫자 자체는 해마다 크게 어긋나므로 화면에는 묶음의 과거 비율을 쓴다
        riskHi: 0.45, riskLo: 0.25,    // 3개월 안 −10% 확률: 높음 / 낮음
        styles: Object.freeze({ guard: Object.freeze({ stop: 0.15, atr: 8 }), balance: Object.freeze({ stop: 0.25, atr: 12 }), long: Object.freeze({ stop: 0.35, atr: null }) }),
        lossBudget: 0.01, maxWeight: 0.15
      });
      const clip = (v, r) => v < r[0] ? r[0] : v > r[1] ? r[1] : v, sig = z => 1 / (1 + Math.exp(-z));
      const LENS = ['faber', 'dual', 'minervini', 'weinstein', 'turtle', 'connors', 'high52', 'lowvol', 'templeton', 'buffett', 'graham', 'greenblatt'];

      function roll(bars) {
        const n = bars.length, c = new Float64Array(n), h = new Float64Array(n), l = new Float64Array(n), P = new Float64Array(n + 1), R2 = new Float64Array(n + 1), T = new Float64Array(n + 1);
        for (let i = 0; i < n; i++) {
          c[i] = bars[i].close; h[i] = num(bars[i].high) ? bars[i].high : c[i]; l[i] = num(bars[i].low) ? bars[i].low : c[i]; P[i + 1] = P[i] + c[i];
          const r = i ? Math.log(c[i] / c[i - 1]) : 0; R2[i + 1] = R2[i] + r * r; T[i + 1] = T[i] + (i ? Math.max(h[i] - l[i], Math.abs(h[i] - c[i - 1]), Math.abs(l[i] - c[i - 1])) : h[i] - l[i]);
        }
        const avg = (A, i, p) => (A[i + 1] - A[i + 1 - p]) / p;
        const ext = (a, p, s) => { const o = new Float64Array(n), q = []; let z = 0; for (let i = 0; i < n; i++) { while (q.length > z && s * a[q[q.length - 1]] <= s * a[i]) q.pop(); q.push(i); if (q[z] <= i - p) z++; o[i] = a[q[z]]; } return o; };
        const rsi2 = new Float64Array(n).fill(50); { let g = 0, d = 0; for (let i = 1; i < n; i++) { const x = c[i] - c[i - 1]; g = (g + Math.max(x, 0)) / 2; d = (d + Math.max(-x, 0)) / 2; if (i > 10) rsi2[i] = d === 0 ? (g === 0 ? 50 : 100) : 100 - 100 / (1 + g / d); } }
        return { n, c, sma: (i, p) => avg(P, i, p), vol: (i, p) => Math.sqrt(avg(R2, i, p) * 252), atr: (i, p) => avg(T, i, p), hh: ext(h, 252, 1), ll: ext(l, 252, -1), hc55: ext(c, 55, 1), lc20: ext(c, 20, -1), rsi2 };
      }
      // i: 종목의 봉, si: 같은 날 SPY 의 봉
      function features(D, S, i, si) {
        if (i < CFG.minBars - 1 || si < 252) return null; const p = D.c[i], v = D.vol(i, 63), sv = S.vol(si, 63), v120 = D.vol(i, 120), atr = D.atr(i, 14) / p; if (!(v > 0.02) || !(sv > 0) || !(v120 > 0) || !(atr > 0)) return null;
        const r = k => p / D.c[i - k] - 1, sr = k => S.c[si] / S.c[si - k] - 1;
        return { vol: v, atr, rvol: Math.log(v / sv), volR: D.vol(i, 20) / v120, d200: p / D.sma(i, 200) - 1, slope200: D.sma(i, 200) / D.sma(i - 21, 200) - 1, r12: r(252), rs12: r(252) - sr(252), hi52: p / D.hh[i] - 1, lo52: p / D.ll[i] - 1, rsi2: D.rsi2[i], spyD200: S.c[si] / S.sma(si, 200) - 1, spyDd: S.c[si] / S.hh[si] - 1, spyVol: sv };
      }
      const upProb = (f, h, cfg) => { const b = (cfg || CFG).up[h]; return b ? sig(b[0] + b[1] * clip(f.rvol, CFG.clip.rvol)) : null; };
      const riskProb = (f, id, cfg) => { const b = (cfg || CFG).risk[id]; return b ? sig(b[0] + b[1] * clip(Math.log(f.vol), CFG.clip.lvol) + b[2] * clip(Math.log(f.atr), CFG.clip.latr) + b[3] * clip(f.volR, CFG.clip.volR)) : null; };
      // 유명 기법의 의견: 1 찬성 · −1 반대 · 0 중립 · null 자료 없음. vix: 그날 VIX(없으면 null), fund: { pe, pb, roePct, dePct, roaPct }
      function lenses(D, f, i, vix, fund) {
        const p = D.c[i], s50 = D.sma(i, 50), s150 = D.sma(i, 150), s200 = D.sma(i, 200), up150 = s150 > D.sma(i - 21, 150); let hi = false; for (let j = i - 4; j <= i; j++) if (D.c[j] >= D.hc55[j]) hi = true;
        const mv = [p > s150 && p > s200, s150 > s200, f.slope200 > 0, s50 > s150, p > s50, f.lo52 >= .3, f.hi52 >= -.25, f.rs12 > 0].filter(Boolean).length, q = fund || {}, ey = num(q.pe) && q.pe > 0 ? 1 / q.pe : null;
        return {
          faber: p > D.sma(i, 210) ? 1 : -1, dual: f.r12 > 0 && f.rs12 > 0 ? 1 : f.r12 < 0 ? -1 : 0, minervini: mv === 8 ? 1 : mv <= 3 ? -1 : 0, weinstein: p > s150 && up150 ? 1 : p < s150 && !up150 ? -1 : 0,
          turtle: p <= D.lc20[i] ? -1 : hi ? 1 : 0, connors: p > s200 && f.rsi2 < 10 ? 1 : p < s200 && f.rsi2 > 90 ? -1 : 0, high52: f.hi52 >= -.05 ? 1 : f.hi52 < -.3 ? -1 : 0, lowvol: f.rvol < Math.log(1.4) ? 1 : f.rvol > Math.log(2.5) ? -1 : 0,
          templeton: !num(vix) ? null : f.spyDd <= -.2 && vix >= 30 ? 1 : 0,
          buffett: !num(q.roePct) || !num(q.dePct) ? null : q.roePct >= 15 && q.dePct < 100 ? 1 : q.roePct < 5 || q.dePct > 300 ? -1 : 0,
          graham: !num(q.pe) || !num(q.pb) ? null : q.pe > 0 && q.pe <= 15 && q.pe * q.pb <= 22.5 ? 1 : q.pe > 40 ? -1 : 0,
          greenblatt: ey === null || !num(q.roaPct) ? null : ey >= .06 && q.roaPct >= 8 ? 1 : ey < .025 || q.roaPct < 1 ? -1 : 0
        };
      }
      // 묶음: calm(시장만큼 차분) / wild(시장보다 훨씬 출렁) / mid — '더 자주 오르는가'이지 '더 많이 버는가'가 아니다. risk: high / low / mid
      const call = p => !num(p) ? null : p >= CFG.good ? 'calm' : p < CFG.poor ? 'wild' : 'mid', riskTier = p => !num(p) ? null : p >= CFG.riskHi ? 'high' : p <= CFG.riskLo ? 'low' : 'mid';
      // 팔 가격: 처음엔 매수가 −stop%, 오른 뒤에는 '매수 후 최고 종가 − atr×ATR' 이 더 높으면 그 값. 한 번 올라간 선은 내려오지 않는다. prev: 지금까지의 선(없으면 null)
      function sellLine(entry, hiClose, atr, style, prev) {
        const s = CFG.styles[style] || CFG.styles.balance, base = entry * (1 - s.stop), tr = s.atr && num(atr) && hiClose > entry ? hiClose - s.atr * atr : -Infinity, v = Math.max(base, tr, num(prev) ? prev : -Infinity);
        return { line: v, from: v > base ? 'trail' : 'stop' };
      }
      // 보유 점검: bars 는 끝난 일봉 전체(분할 반영), entry 도 분할 반영 값이어야 한다. 산 날의 저가는 산 시각을 몰라 보지 않는다. entryDate 가 없으면 추적선을 만들 수 없어 손절선만 쓴다
      function holding(bars, entry, entryDate, style) {
        const h = (bars || []).filter(b => b && num(b.close) && b.close > 0); if (h.length < 30 || !(entry > 0)) return null; const D = roll(h), n = h.length - 1, a = entryDate ? h.findIndex(b => b.date >= entryDate) : -1;
        const cut = entryDate && a === 0 && h[0].date > entryDate; let hc = -Infinity, L = sellLine(entry, 0, null, style, null), hit = null; // cut: 산 날이 받아 온 일봉보다 앞섬
        if (a >= 0) for (let j = a; j <= n; j++) { if (hit === null && j > a && num(h[j].low) && h[j].low <= L.line) hit = h[j].date; hc = Math.max(hc, h[j].close); if (j >= 13) L = sellLine(entry, hc, D.atr(j, 14), style, L.line); }
        const p = h[n].close; return { price: p, line: L.line, from: L.from, below: p <= L.line, hit, gapPct: (L.line / p - 1) * 100, pnlPct: (p / entry - 1) * 100, hiClose: a >= 0 ? hc : null, noDate: !entryDate, pending: !!entryDate && a < 0, cut: !!cut };
      }
      // 비중: 손절선에서 팔리면 계좌의 budget 만큼 잃도록(선을 건너뛰어 열리면 1.5배쯤까지 커질 수 있다). 변동성이 커서 평소에도 손절선까지 흔들리는 종목은 더 줄인다
      function weight(f, style, budget) { const s = CFG.styles[style] || CFG.styles.balance, loss = Math.max(s.stop, f.vol * Math.sqrt(.25) * 1.65); return Math.min(CFG.maxWeight, (num(budget) ? budget : CFG.lossBudget) / loss); }

      // 한 번에: hist·spy 는 일봉 [{date,high,low,close}] 오래된 것 → 최신. opts: { vix, fund, style, budget }
      function evaluate(hist, spy, opts) {
        opts = opts || {}; const ok = b => b && num(b.close) && b.close > 0 && b.date, real = a => a.slice(-CFG.minBars).every(b => num(b.high) && num(b.low) && b.low > 0 && b.high >= b.low), h = (hist || []).filter(ok), s = (spy || []).filter(ok), i = h.length - 1; if (i < CFG.minBars - 1) return { ok: false, reason: 'short', bars: h.length }; if (!real(h)) return { ok: false, reason: 'range' }; // 고가·저가가 없는 시세(종가만)로는 위험이 절반으로 보인다
        let si = s.length - 1; while (si >= 0 && s[si].date > h[i].date) si--; if (si < 252) return { ok: false, reason: 'spy' };
        if ((Date.parse(h[i].date) - Date.parse(s[si].date)) / 864e5 > 7) return { ok: false, reason: 'spy' };
        const D = roll(h), S = roll(s), f = features(D, S, i, si); if (!f) return { ok: false, reason: 'flat' };
        const up = {}, risk = {}; Object.keys(CFG.up).forEach(k => { up[k] = upProb(f, k); }); Object.keys(CFG.risk).forEach(k => { risk[k] = riskProb(f, k); });
        const style = CFG.styles[opts.style] ? opts.style : 'balance', c = call(up[252]);
        return { ok: true, cv: CFG.version, asOf: h[i].date, price: D.c[i], f, up, risk, call: c, risk3m: riskTier(risk.dn10_63), lens: lenses(D, f, i, opts.vix, opts.fund), market: { trend: f.spyD200 > 0 ? 'up' : 'down', dd: f.spyDd, vol: f.spyVol, vix: num(opts.vix) ? opts.vix : null, fear: f.spyDd <= -.2 && num(opts.vix) && opts.vix >= 30 }, weight: weight(f, style, opts.budget), plan: { style, line: sellLine(D.c[i], 0, null, style, null).line } };
      }
      window.Advisor = Object.freeze({ CFG, LENS, roll, features, upProb, riskProb, lenses, call, riskTier, sellLine, holding, weight, evaluate });
    })();
