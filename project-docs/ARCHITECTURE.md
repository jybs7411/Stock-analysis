# 구조 (2026-10-29 기준, 앱 v1.74.0)

> 줄 번호 없음. 함수·모듈명으로 찾는다. 읽지 못한 부분은 KNOWN_GAPS.md.

## 1. PentAnalyst
**배포**: `index.html` 단일 파일(약 27.5k줄, `<script id="mod-*">` 모듈) + Cloudflare Worker `stock-analysis`(`worker/index.js`, `docs/` 정적 서빙 + `/api/*`). 인증/저장은 `GAUTH`/`GSYNC`(Drive `pentanalyst_sync.json` 하나, 컬렉션 삭제는 툼스톤). 다국어 ko/en/de.

**Worker 데이터 계층**
- 소스: Yahoo(주) → Stooq/Finnhub(폴백), FRED, Fear&Greed.
- 라우트: spark, quotes, chart, fundamentals, deep, revisions, calendar, fred, feargreed, finnhub.
- Yahoo crumb 30분 캐시. 응답 캐시는 `X-Cache: HIT/MISS/STALE`, 소스 실패 시 최대 24시간 된 stale 캐시 반환.

**계산 계층**
- 차트/지표: 프로 차트(지표 27종, 드로잉, 스윙 프리셋 5종).
- `mod-signals`: `taSignalsLite`(관심종목·스크리너 칩), `taVetCheck`, `taSignalBacktest`.
- 스크리너: `SCREENER_MASTER_DATA`(약 412 티커), 큐(`enqueueScreener` → `pumpScreener`, 동시 8, `applyLiveToEntry`), 필터 50개/프리셋 12개, 점수 `scoreOf`(퀄리티·밸류·모멘텀).
- 그 외: 밸류에이션 계산기, 불단왕(`mod-bdw`), 전일 복기(`mod-prevday`), 환율, 시장·매크로(`mod-market`), 멀티차트, 관심종목(`mod-watch`).

**AI 계층 (Gemini)**
- `callGemini` 호출 지점 13곳. 그라운딩은 유료 키에서만.
- `executeAnalysis` → `composeAnalysis`(템플릿 전문가 문구, AI 아님; `buildVerifiedDataText`로 지표 주입) + `fetchGeminiGroundingAnalysis`(5 전문가 프롬프트).

**브릿지 모듈 `mod-bridge`**
- 폴더 `주식데스크-브릿지`.
- 읽기: 최신 `claude_analysis_YYYYMMDD-HHMM.json`(TEST 제외) → `validate` → 'Claude 분석' 탭(`macroCard`/`screensCard`/`pullbackCard`/`alertsCard`, 표시 전용). 허용 HTML `<b><i><br>`만, 링크 http(s)만.
- 쓰기(같은 파일 id로 PATCH, `drive.file`): `pentanalyst_quotes.json`(경량, `LIVE_EVERY_MS` 30분) / `pentanalyst_quotes_detail.json`(종가 63, OHLCV 130, 관심종목 400, `DETAIL_EVERY_MS` 3시간). 스크리너 일봉 재활용, 없는 종목만 `fetchSpark`. 장 상태 `usOpenNow`로 전송 판단.
- 관심종목 내보내기에 memo/thesis/qty/entry/buy/stop/target/group이 포함됨 (→ ROADMAP R-5).

**규칙 엔진 `mod-rules` (v1.75.0~)**: `window.RuleEngine` — 순수 함수(`score`/`levels`/`verdict`/`evaluate`/`pullbackAction`/`daysUntil`), 임계값은 `CFG` 한 곳. 기존 Python 규칙(`features.py score`·`insight.py verdict`)과 동작이 같게 이식했고, `tools/gen-rules-golden.py`(Python 원문을 oracle로 포함) → `tools/rules-golden.json` → `node tools/test-rules.mjs`로 대조한다. v1.76.0부터 브릿지 `quotes-detail`의 종목별 `rule` 필드로 내보낸다(아래 4. 스키마). 판정은 buy/hold/avoid(매수 금지); 'sell'(비중 축소 검토)은 화면에서 보유 종목에만. v1.77.0부터 'Claude 분석' 탭 카드에 출처 배지('규칙 신호 · 앱 계산' / 'Claude 리서치')를 붙이고, 보유 종목의 avoid/sell은 '비중 축소 검토'로 표시한다(`heldSet`, 화면 전용). v1.78.0부터 브릿지 내보내기 전에 `fillEarnings`가 매수 후보 종목의 실적일을 `fetchDeep`으로 채운다(캐시 `pentanalyst_bridge_earn_v1`, 동기화 제외). 스케줄 스크립트(`bridge/scripts`의 features/insight)는 상세 파일의 `rule`을 우선 사용하고, 없는 종목만 예전 Python 계산으로 대체한다.

## 2. 주식 데스크 (Claude 아티팩트, 약 607KB 단일 HTML)
URL: claude.ai/artifact/QFtKAXr7iBT1q8LGJJDw61. 런타임: `window.claude.use('db'|'mcp'|'sample'|'user'|'downloads')`.

- **저장소**: `Store`(db 우선, 로컬 폴백). DB 컬렉션: alerts/watch·latest·log, screens/*, snap/latest, macro/brief, insight/latest·ev·hist-YYYYMMDD, bridge/state, bridge/scripts, data/users/<uid>.
- **데이터**: `APPQ`(앱 브릿지 데이터) → `td()`가 앱 데이터 우선, 없으면 Twelve Data MCP. `callRaw` 큐/재시도. Twelve Data 한도 분당 8 크레딧 → 분석 탭 `stg()`로 호출 시차. 통계만 `APPQ.fundStats` 폴백, 목표가·회사정보·실적·뉴스는 Twelve Data 의존.
- **분석 탭 계산**: `tech()`(SMA/EMA/MACD/RSI/볼린저/ATR/ADX/스토캐스틱/OBV/스윙/52주/MDD/변동성) → `techSignals`(11개, 가중 추세3·MACD2·RSI1.5·6개월1.5…) + `fundSignals`(밸류2·수익성1.5·성장2·건전성1·애널리스트1.5·서프라이즈1) → 총점 = 0.55×기술 + 0.45×펀더멘털 → `verdict`(≥70 매력적, ≥58 관심, ≥45 중립, ≥35 주의, 그 외 회피). `scenarios`: 63일 시계, 변동성 기반 가격, 확률 = 0.30±0.15×tilt (공식).
- **Claude 호출(`sample`)**: 분석 탭 AI 버튼(수동), 차트 이미지 분석(`askClaude`, 7섹션), 매크로×종목(`mb-apply`).
- **프로 차트**: 앱 차트 엔진 이식(약 3.5k줄).
- **스케줄 작업**(Claude Code 원격 루틴):
  - 06:17 화~토 — 스냅샷 갱신
  - 매시 :13 — 대기 중 스크리너 처리(웹 검색)
  - 07:03, 14:45(베를린) — 알림 스캔(푸시)
  - 07:35, 15:05 — 분석 파일 생성(푸시/메일 끔)

## 3. 분석 파일 파이프라인
```
bridge/scripts(DB) → features.py (Drive 시세로 지표·점수)
→ ev.json 갱신 (WebSearch/WebFetch, 회당 ≤25종목: 실적일·이벤트)
→ insight.py (규칙 verdict + 주간 검증) → build_analysis.py (analysis@1 + contentKey)
→ Drive create_file (타임스탬프 새 파일) → bridge/state 갱신
```
- Drive 커넥터는 신규 생성만 가능(덮어쓰기 불가) → 파일 누적.
- **규칙 점수(`features.py score`)**: 200일선 ±2, 50일선 ±1, 3개월 수익률>0 +1, RSI≥75 −2/≥70 −1/≤30(200일선 위) +1, 20일선 이격≤−4%(200일선 위) +2, 0<PEG<1.5 +1, PER>45 −1, 컨센서스 매수 +1/매도 −1. 지지/매수/손절/목표: support=max(SMA20/50/200, 20·60일 저점 중 현재가×0.995 아래), buy=support×1.01, stop=support−1.5×ATR, sell=min(52주 고점, 현재가×1.15).
- **verdict(`insight.py`)**: 점수≤−2 sell; ≥4 & RSI<70이면 (실적 0~3일 내 hold) / (≥5 & 지지까지 ≤4% buy) / 그 외 hold('추격 보류'). 
- **주간 검증**: buy는 변화>0 적중, sell은 변화<0 적중, hold는 |변화|<4% 적중. 벤치마크·손절/목표 도달 미반영.
- Claude가 실제로 넣는 것: 실적일, "why" 문장, 매크로 한 줄.

## 4. 스키마
- `claude-bridge/quotes@1`: name, price, prev, chgPct, asOf, currency, 관심종목 항목.
- `claude-bridge/quotes-detail@1`: closes(63), ohlcv(130; 관심종목·기술·펀더멘털·섹터 400). v1.76.0부터 선택 필드 `rule`: `{cv:규칙버전, v:buy|hold|avoid, r:이유코드, sc:점수, p:[[항목id,점수]…], lv:{support,buy,stop,sell}|null, f:[플래그], m:[결측 입력], d:실적까지 일수|null, pb:눌림목 처리|null}` (보유·수량·메모는 포함하지 않음).
- `claude-bridge/analysis@1`: macro, screens, pullbacks, alerts (모두 선택), contentKey, generatedAt.
  - `alerts.results[]`의 선택 필드 `opinion:{stance:agree|counter|hold, why}` (v1.79.0~): 앱 규칙 신호에 대한 Claude 의견. 판정(`verdict`)은 바꾸지 않고 앱 'Claude 분석' 탭에 칩으로만 표시. 빌더(`build_analysis.py`)는 필드를 그대로 통과시킨다.
- 스키마 변경 시 앱 CLAUDE.md와 데스크 양쪽을 함께 갱신한다.

## 5. 점수 체계 현황 (핵심 문제)
| # | 위치 | 방식 |
|---|---|---|
| ① | 앱 `scoreOf` | 퀄리티·밸류·모멘텀 (스크리너) |
| ② | 데스크 분석 탭 | 지표 11 + 펀더 6 가중평균 → 5단계 |
| ③ | 스케줄 Python | 정수 가점제 → buy/hold/sell, 앱에 "Claude 판정"으로 표시 |

## 6. 장단점 요약
**장점**: 브릿지 방향 분리·버전화·선택 필드, 앱 쪽 방어(이스케이프·같은 id 덮어쓰기·최소 스코프), 앱 데이터 우선·일봉 재활용, 앱 폴백 체인, 데스크 무인 자동화, 차트 이미지·매크로 해석·웹 스크리너는 Claude 고유.
**단점**: 판정 3중화·라벨 혼동 / 데스크의 지표·차트·저널 중복 / Twelve Data 잔여 의존 / 앱 Gemini 얕음(템플릿+무그라운딩) / 메모·수량 등 불필요한 개인정보 내보내기 / 분석 파일 누적·무음 실패 / 적중 검증 부재(`taSignalBacktest` 미연결) / 시나리오 확률 오해 소지.

## 추가 (2026-10-30)
- `quotes-detail@1`의 `fund.ext`(선택, 관심·분석 종목만): `{ts, fwdPe, pe, peg, pm, om, roe, rg, eg, de, cr, tAvg, tMin, tMax, sector, industry}`. 비율은 % 단위, `de`는 Yahoo 방식(150=150%). 데스크가 Twelve Data 통계·목표가 대신 사용.
- 판정 기록 `insight/hist-YYYYMMDD.items[sym]`: `{v,p,sc,at,b,lv}` — `b`=기록 시점 SPY 가격, `lv`={buy,stop,sell}. 주간 복기가 SPY 대비 초과수익과 가격대 도달에 쓴다.

### 상태 파일 `claude_status.json` (`claude-bridge/status@1`)
- 위치: 브릿지 폴더. 스케줄이 매 실행 끝에 덮어쓴다(없으면 생성, 정리 대상 아님). 필드: `lastCheckAt`(ISO UTC), `result`(한 줄, 200자 이내).
- 앱: `fetchLatestAnalysis`가 함께 읽어 `ST.status`로 보관, `statusNote()`가 표시. `schedStale`이 Berlin 시간 기준 평일 30시간·주말/월요일 08시 전 80시간 초과 시 경고.

## 전망 엔진 · 예측 아레나 (2026-11-13, 앱 v1.86.0)
**전망 엔진 `mod-forecast`**: `window.Forecast` — 순수 함수(`run`/`regime`/`scoreCall`), 임계값은 `CFG` 한 곳. 입력은 일봉뿐(5년).
- 변동성: 일간 로그수익률 EWMA 분산을 장기 분산 쪽으로 되돌려 h일 변동성을 만든다.
- 분포: 과거 h일 수익률을 그때의 예상 변동성으로 나눈 표준화 잔차의 경험 분포(정규 가정 없음)를 지금 변동성으로 키운다.
- 중심: 과거 평균을 그대로 잇지 않는다. 시장 장기 평균과 종목 평균(상·하한)을 반반 + 유사 국면 기울기 × `w`.
- 유사 국면(k-최근접): 200·50일선 이격, 63·21일 수익률, RSI, 변동성 비율, 1년 고점 대비 낙폭이 가장 가까운 과거 날들.
- 워크포워드 검증(각 시점은 그날까지의 데이터만 사용): 50%·80% 구간 적중률, 방향 Brier 점수를 '과거 상승 비율' 기준선과 비교. 구간이 좁았으면 폭을 넓힌다(`kappa`). `w` 는 유사 국면이 실제로 도움이 된 만큼만(0~1) — 도움이 안 됐으면 0 이라 방향 확률은 기준선에 머문다.
- 결과: 기간(5·21·63거래일)별 분위수·가격, 상승 확률, 검증 수치, 콘(부채꼴), 국면(추세 × 변동성 + 같은 국면의 과거 성적).
- 테스트: `node tools/test-forecast.mjs` (미래 참조 없음, 무작위 걸음에서 예측력 없음, 추세 지속형에서 기준선 초과, 구간 적중률, 결정론).
- 한계: 가격·거래량 외 정보 없음. 종목 하나의 몇 년이라 표본이 작다. 실제 시세로 한 대규모 검증은 아직 없다(KNOWN_GAPS).

**표시 `mod-forecast-ui`**: 종목 분석 탭 '확률 전망' 카드(`forecastRender`). 방향 예측력이 확인되지 않으면 그렇게 적고 범위를 앞세운다. 시장 국면은 SPY 5년 일봉으로 같은 함수(`Forecast.regime`)를 돌린다. `forecastFor(sym)` 은 아레나용.

**예측 아레나 `mod-game`**: `window.GAME`, 탭 `arena`(모의투자 허브), 저장 `pentanalyst_game_v1`.
- 예측: 종목·기간(5/21거래일)·방향·확신도를 잠그면 그 순간의 엔진 확률·기준선도 함께 저장, h거래일 뒤 종가로 채점(Brier → 0~100점). 수정·삭제 없음.
- 성적표: 나 / 전망 엔진 / 기준선 / 동전 — 엔진의 실전(표본 외) 성적 기록을 겸한다.
- 경험치: 지급 내역(`grants`, 키 `날짜|종류|id`)의 합. 접속·일일 퀘스트 3개·예측·배지에만 준다(매매 횟수·수익에는 주지 않음). 100일 넘은 내역은 달별 합계(`arch`)로 접는다.
- 동기화: `GSYNC` `MERGERS.pentanalyst_game_v1` 이 지급 내역·예측·배지를 항목 단위로 합친다.
- 동기화 안정화(v1.87.0): `GSYNC` Drive 호출은 429/5xx/네트워크 오류를 백오프 재시도(`dfetch`), 실패 시 자동 재시도(30초~10분)·온라인 복귀 시 재개, 손상된 원격 파일·더 새 스키마(`v>2`)는 덮어쓰지 않음, 탭 간 `navigator.locks` 잠금, 변경 디바운스에 5분 최대 대기, 수정 시각 폴링(3분·탭 복귀)으로 다른 기기 변경 자동 수신, 최근 동기화 기록(`pentanalyst_sync_log_v1`, 동기화 제외).
- 멀티 디바이스 동기화(v1.88.0): 쓰기 직전 수정 시각을 다시 확인해 다른 기기가 먼저 저장했으면 재병합(최대 3회), 올리기만 한 기기도 클라우드가 앞서면 받아옴, 받은 키 중 화면 갱신 핸들러(`HOT`)가 없는 키가 있으면 시작·수동 동기화는 자동 새로고침, 사용 중 폴링으로 받은 경우는 `frozen`으로 옛 메모리 덮어쓰기를 막고 배너로 새로고침 안내(탭 숨김 시 자동 새로고침). 기기 목록은 페이로드 `devices`에 기록. 테마·시작 탭·패널 배치 등 기기별 설정은 `EXCLUDE`. 헤더 불빛 클릭 → `GSYNC.openPanel()`에서 탭별(데이터 묶음 `GROUPS`) 동기화 상태·기기·기록 확인.
- 동기화 안내(v1.96.1): 로그인이 만료됐거나 로그아웃 상태인데 관심종목·모의투자가 비어 있으면 `GSYNC`의 `nudge`가 동기화 버튼이 있는 띠를 띄운다. 닫았거나 맞춰 본 뒤에도 똑같이 비어 있으면 다시 띄우지 않는다(`pentanalyst_sync_nudge`, 동기화 제외). 시작할 때 `navigator.storage.persist()`로 저장 데이터 보존을 요청한다(Firefox 제외).
- 이벤트: `switchAppTab`·`executeAnalysis`·전망 카드가 `GAME.emit` 을 부른다.

**화면 스킨(NX)**: 메인 `<style>` 끝의 `NX 스킨` 블록. 색 규칙은 어두운 테마에만, `.nx-*` 부품은 공통(밝은 테마 덮어쓰기 포함).

## 검사·저장·차트 (2026-12-08, 앱 v1.89.0)
- CI(`.github/workflows/ci.yml`): `tools/check-syntax.mjs` · `test-rules.mjs` · `test-forecast.mjs` · `test-worker.mjs` · `build.py` · `smoke.mjs`(빌드본의 모든 탭 열기, 외부 요청은 빈 응답).
- 리비전 스냅샷(`pentanalyst_rev_snap_v1`)은 IndexedDB `pentanalyst`/`kv` 에 저장(불가하면 localStorage). 동기화 대상 키는 IndexedDB 로 옮기지 않는다.
- 차트: 퍼센트 스케일(화면 첫 봉 대비, 로그와 배타), 최신 봉 이동 버튼, 구간 고가·저가 표시, Ctrl+Z(그림), Alt+H/V(커서 위치 수평·수직선), Alt+T/F(추세선·피보나치 도구). 차트 영역 안의 버튼은 `chOnDown` 의 제외 목록에 넣어야 클릭된다.

## 화면 구조 UI v3 (2026-12-22, 앱 v1.92.0)

- **메뉴**(`APP_HUBS` 하나에서 생성): 홈(`today`) / 내 주식(`holdings`·`watch`) / 종목 분석(`analysis`·`bdw`·`prevday`·`multi`) / 종목 찾기(`screener`·`revision`) / 시장(`market`·`fx`·`calendar`) / 연습·도구(`sim`·`arena`·`bdwtools`) / Claude 분석(`claude`). 탭 id 는 바뀌지 않았다.
- **메뉴 모양**은 `html[data-nav]` 가 정한다: 폭 1280px 이상은 왼쪽 메뉴(`#sideNav`, 접을 수 있음 `sideToggle()`), 640~1279px 는 아이콘 메뉴, 639px 이하는 아래 탭바. 왼쪽 메뉴 아래에는 보유·관심종목 목록(`#sideMine`)이 시세와 함께 항상 보인다.
- **위 줄**(`#appBar`): 뒤로가기 · 화면 이름 · 종목 검색(비어 있으면 최근 본 종목) · 미국장 시계 · `⋯`.
- **종목 화면**: `#symBar`(종목·가격·규칙 신호·관심·거래 기록·모의 주문) 아래 7개 탭 `window.StockTabs`(`mod-quick`): 요약·차트·재무·실적·뉴스·수급·적정가·전망·전문가 의견·매매 도구(불단왕·전일 복기·멀티 차트·수량 계산). 분석 화면 안의 구역은 `#view-analysis[data-pane]` 로 가린다. `.hidden` 은 '자료 없음' 뜻이라 탭 전환에 쓰지 않는다.
- **요약 탭**(`mod-overview`, `#ovRoot`): 규칙 판정과 근거, 가격 흐름, 다섯 가지 점검, 좋은 점·조심할 점, 핵심 숫자, 일정, 애널리스트 목표가, 뉴스. 이미 받아 둔 자료를 읽기만 한다. 판정은 `ruleForSym(sym)` 하나를 종목 줄과 함께 쓴다.
- **구역 탭**(`window.SecTabs`, `mod-quick`): 긴 화면(보유종목·시장·환율·실적 전망·불단왕·전일 복기·계산기)을 `SECS` 표의 선택자로 나눈다. 모듈이 다시 그려도 CSS 라 유지된다. 다른 구역의 입력칸으로 보낼 때는 먼저 `SecTabs.reveal(el)`(종목 화면은 `StockTabs.go`)을 부른다.
- **홈**(`#view-today`, `mod-portfolio-ui`): 내 자산 → 살펴볼 종목(`attention`) → 지수 → 내 주식 지도·일정. '살펴볼 종목'은 저장한 가격·알림, 매도 점검(`HoldingsUI.checks`), 7일 안의 실적, 관심종목의 규칙 매수 조건을 모으기만 하고 새로 판단하지 않는다.
- **넓은 화면**(v1.100.0): `wide-boot`가 본문(`#appMain`)의 실제 폭을 재서 `body[data-wide]`에 단계를 적는다(1400px부터 `1`, 1900px부터 `1 2`, 2800px부터 `1 2 3`). 옆 패널을 열면 단계도 내려간다. CSS는 `[data-wide~="2"]`처럼 쓰고, JS는 `wideLevel()`과 `wide-changed` 이벤트를 쓴다. 본문 최대 폭은 `--page-w` 하나다. 글줄을 늘리지 말고 열을 늘린다: 홈·요약 3열, 차트는 옆에 자동 작도·Claude 카드, 모의투자는 보유 종목과 기다리는 주문을 나란히. 차트를 담은 요소의 조상에는 `container-type`을 쓰지 않는다(전체 화면이 깨진다).
  - **종목 화면의 한눈에 보기 보드 `mod-board`**(`window.Board`, v1.102.0): 종목 화면의 폭이 2000px 이상이고 높이가 720px 이상이면 `#view-analysis[data-bd="3"]`(차트 | 시세·호가·가격 사다리 | 판단 근거), 1500px부터 `"2"`(오른쪽 칸을 '판단 근거 / 호가·가격'으로 바꿔 봄), 그 밖에는 예전 탭이다. 페이지는 스크롤하지 않고 칸마다 스크롤한다. 아래 자료 칸은 높이를 끌어서 바꾸고, 4분할부터는 저절로 접힌다. 화면 요소는 옮기지 않고 CSS 격자로 배치한다(예외: `#bdMid`는 보드가 꺼지면 차트 바로 아래로 간다).
  - **두 칸 배치**(v1.102.0, `mod-quick`의 `SPLIT`): 폭 단계 2부터 내 주식·시장·환율·불단왕·전일 복기는 왼쪽에 목록·지도·차트를 늘 두고 구역 탭은 오른쪽 칸만 바꾼다(`#view-X[data-split]`).
  - **고른 종목 칸 `mod-peek`**(`window.Peek`, v1.102.0): 폭 단계 2부터 내 주식·관심종목·종목 찾기·실적 전망에서 줄을 누르면 화면을 옮기지 않고 오른쪽에 차트(`FChart.mini`)·규칙 판정·가격 사다리·핵심 숫자를 보여 준다. ↑↓로 넘기고 Enter나 두 번 누르기로 종목 화면을 연다. 새 판단은 만들지 않는다.
- **스크리너**: 찾는 방법 고르기(`#scrQuick`, 프리셋) → 결과. 세부 조건·도우미·종목 추가는 `scrDrawer` 로 펼친다.
- **스타일 층**: `<style id="ui2">` 가 토큰(`--ui-*`)과 공통 부품을 정한다. 강조색 1개(파랑) + 상승/하락, 경고·별표만 노랑. 새 화면은 `.pf-card`·`.pf-btn`·`.pf-seg` 를 쓴다. 색을 새로 쓰면 `tools/gen-light-theme.py` 를 다시 돌린다.

## 포트폴리오 분석 · 오늘 화면 · 빠른 이동 (2026-12-22, 앱 v1.91.0)

- `mod-portfolio`(`window.Portfolio`): 순수 함수 엔진(DOM·네트워크 금지, 임계값은 `CFG` 한 곳). 장부 거래와 일봉·환율로 날짜별 평가금액·누적 손익·시간가중수익률, 같은 날 같은 돈으로 지수를 샀을 때의 결과, 변동성·베타·위험 기여도·상관·실질 종목 수, 지금 구성의 과거 최악 구간, 비중 변경 비교, 배당, 분할 보정, 지도 배치를 계산한다. 검사: `node tools/test-portfolio.mjs`.
- `mod-portfolio-ui`(`window.PF`): 데이터 수집과 화면. 보유종목 탭의 `#pfTop`(합계·추이·비교)과 `#pfMore`(위험·비중 바꿔 보기·배당 등), 오늘 탭 전체(`#view-today`, v1.90.0의 오늘 요약을 대체)를 그린다. 갱신되면 `pf-changed` 이벤트를 낸다.
- `mod-quick`: 빠른 이동(Ctrl+K, `#qkDlg`), 종목 화면 탭 `StockTabs`·구역 탭 `SecTabs`·왼쪽 메뉴의 내 종목 목록, '내 보유' 줄(`#pfMine`).
- `mod-update`(`window.AppUpdate`): 켜 둔 앱이 새 버전을 알아챈다. 10분 간격(보이는 동안)으로 배포본의 `version.json`(`build.py`가 `APP_VERSION`으로 생성)과 비교 → 알림 → 누르면 새 서비스 워커를 받고 다시 연다. `app.css`·번역 파일 주소에는 `build.py`가 내용 해시를 붙여 새 화면에 옛 파일이 섞이지 않게 한다.
- 데이터: 기준 통화·비교 지수는 `pentanalyst_pf_prefs_v1`(동기화 대상). 일봉·종목 정보 캐시는 IndexedDB `pentanalyst`/`kv`의 `pf_hist_v1`·`pf_info_v1`(동기화 제외).
- 한계: 배당·수수료·세금은 내 손익과 지수 양쪽 모두에서 뺀다. 위험 값은 과거 일봉 기준이며 예측이 아니다. 일봉이나 환율이 없는 종목은 계산에서 빼고 화면에 이름을 표시한다.
- Worker `/api/chart`는 배당·분할 이벤트를 함께 요청한다(`events=div,split`). 재배포 전에는 '지금까지 받은 배당'이 안내 문구로 대신되고, 분할은 거래 가격과 그날 시세의 차이로 추정한다.
- 분할 전 거래는 화면에서만 보정한다. 장부는 사용자가 '장부에도 반영'을 눌렀을 때만 `Ledger.applySplits`가 바꾸며 거래에 `adj` 시각을 남긴다. 동기화 병합은 `adj`가 더 최신인 거래를 쓴다.
- 시작 탭 기본값은 '오늘'이다(새로고침 시 마지막 탭 복원과 '시장' 시작 설정은 그대로).

## PC의 Claude 연결 (v1.94.0~)
`앱(mod-claude) → http://127.0.0.1 → pc/claude-link.mjs → claude -p → 답을 앱이 저장·표시`

**연결 프로그램 `pc/claude-link.mjs`** (Node 18+, 의존성 없음)
- 명령: 인자 없음(서버) / `install`(`~/.pentanalyst`에 복사 + 시작 프로그램 바로가기) / `uninstall` / `status`. `build.py`가 배포본 `pc/`에 복사하고, 앱의 설치 안내가 그 주소에서 내려받는다.
- 실행: `claude -p --safe-mode`, 세션 저장 안 함, 프롬프트는 표준 입력. 도구는 `read` 작업이면 없음, `web` 작업이면 WebSearch·WebFetch만. 자식 프로세스에서 `CLAUDE*`·`ANTHROPIC*` 환경 변수를 뺀다(구독 대신 API 요금이 나가지 않게).
- 접근 제한: 127.0.0.1에만 열림, `Host`·`Origin` 확인, 윈도우 확인 창(기본 버튼 '아니요')에서 허용한 주소만 토큰 발급. 파일에는 해시만 두고, 같은 주소라도 브라우저마다 따로 허용한다(최근 5개). 시험은 `node --test tools/test-link.mjs`.
- 포트: 38917 → 41873 → 45391 중 비어 있는 첫 번째. 앱도 세 개를 모두 찾아본다(`PORTS`가 두 파일에서 같아야 함).
- API: `GET /health`, `POST /pair`, `POST /unpair`, `POST /jobs {task, prompt, image?, deep?}`, `GET /jobs/:id?from=`, `DELETE /jobs/:id`. 한 번에 하나씩 실행하고 나머지는 줄을 선다(최대 8개).

**앱 `mod-claude`** — `window.ClaudeLink`(연결·`ask`), `window.ClaudeDesk`(화면)
- 작업은 `BUILD[종류]`(자료를 묶어 프롬프트를 만듦)와 `DONE[종류]`(답을 검사해 저장) 한 쌍이다: `opinion` 규칙 신호 의견, `macrofit` 거시 영향(거시 자료가 없으면 `macro`를 먼저 받음), `news` 뉴스·실적 조사, `chart` 차트 판독, `macro` 거시 브리핑, `scan` 관심종목 살펴보기, `screen` 종목 찾기, `pull` 눌림목 해설.
- 차트 판독 자료: 화면 이미지(`chSnapCanvas`, 매매일지 표시는 끄고 찍음), 네 지표(`facts`: 이동평균 50·200, RSI, MACD, 거래량. ATR·52주·수익률은 가격 크기용), 레벨 지도(0.3 ATR 안에서 겹치는 가격을 묶음), 스윙, 최근 40봉.
  - v1.105.0: 이미지는 한 장(`sheet`)으로, 위에 지금 화면, 아래에 그 화면에 없는 월·주·일봉을 붙인다(연결 프로그램은 그대로). 사용자가 그은 추세선·연장선·채널·피보나치·피치포크·수평선·박스는 `mod-chartread`(`window.ChartRead`, 순수 함수)가 선별 가격과 닿은 횟수로 바꾼다. 횟수는 전체와 마지막 점을 찍은 뒤를 나눠 센다. 글·매매 계획·평단과 셈하는 그림(회귀 채널·구간 매물대·VWAP)은 보내지 않는다. 주봉 26개·월봉 24개의 시고저종도 함께 보낸다. 시험은 `node --test tools/test-chartread.mjs`.
- `macro`·`scan`·`screen`은 JSON으로 받는다. `scan`의 판정·가격대는 답이 아니라 앱 규칙 값을 넣고, `screen`의 티커는 `fetchQuotes`로 확인해 시세가 없으면 뺀다.
- Claude 없이 계산하는 것: 눌림목 후보, 지난 5거래일 되돌아보기(5일 전 일봉까지만으로 규칙을 다시 계산).
- 저장: 결과 `pentanalyst_ai_v1`(GSYNC `MERGERS`에서 항목별 최신), 조건 `pentanalyst_ai_cond`. 토큰·작업 번호·자동 실행 설정은 `pentanalyst_bridge_*`(동기화 제외). 새로 고쳐도 진행 중인 작업을 이어받는다.
- 전문가 의견·질문·5인 토론은 `askAi`를 쓴다(연결돼 있으면 Claude, 아니면 Gemini). 자동 실행과 시장 브리핑은 `callGemini` 그대로.
- 화면 카드(거시·종목 찾기·관심종목)는 `mod-bridge`의 부품을 `window.BRIDGE_CARDS`로 함께 쓴다. 드라이브로 받은 옛 자료는 Claude 화면 맨 아래에 접혀 있다.
- 한계: PC가 켜져 있고 앱이 열려 있을 때만 새로 받는다. https 화면에서는 브라우저의 로컬 네트워크 접근 허용이 필요하다(Edge·Chrome).
## 모의투자 (2026-12-22, 앱 v1.95.0)
`시세(mod-sim) → 끝난 봉·분할·배당 → SimEngine.settle → 사실만 저장 → rebuild 로 다시 계산해 표시`

**엔진 `mod-sim-engine`** (`window.SimEngine`) — 순수 함수(DOM·네트워크·저장소·현재 시각을 쓰지 않음), 임계값은 `CFG` 한 곳. 검사: `node --test tools/test-sim.mjs`.
- **사실만 저장한다**: 주문(체결가·수수료·세금 포함), 자동 매도선(손절선·목표선·추적 손절)을 정한 기록, 분할·배당, 복기. 현금·보유 수량·거래 묶음은 `rebuild(A)`가 매번 계산하므로 두 기기의 기록을 항목 단위로 합쳐도 잔고가 어긋나지 않는다.
- **체결**: 장이 열려 있고 바로 체결되는 주문만 현재가로 체결한다. 지정가·자동 매도선·개장 예약은 끝난 봉(5분봉, 27일이 넘으면 60분봉)으로만 확인한다. 한 봉은 시가 → 저가 → 고가 → 종가로 보고, 손절과 목표가 같은 봉에서 닿으면 손절로 처리한다. 갭이 나면 손절은 시가에 판다.
- **분할·배당**: 장부는 그날 실제 거래된 가격 단위다. 정규장이 열리기 1분 전(`preOpen`, 미국 서머타임 반영)에 반영해 그 전에 정한 주문·선도 새 단위로 바꾼다. 개장 뒤에도 전날 시세를 보고 정했다면 그 시세의 시각을 `pt`로 남겨 단위를 맞춘다.
- **수량**: `size`가 '잃어도 되는 금액 ÷ 손절에 팔렸을 때 주당 실제 손실(수수료·세금·밀림 포함)'로 정하고 비중 한도·현금 한도를 함께 본다. `breaches`는 내 규칙을 어기는지 알리기만 하고 주문을 막지 않는다.
- **합치기**(`merge`): 순서를 바꿔도 결과가 같다. 다른 기기에서 자동 매도선이 먼저 바뀌었으면 옛 선으로 판 기록은 계산에서 뺀다. 시작 금액은 첫 주문에 적힌 값(`st`, 몇 번째 초기화 뒤인지 `sr`)이 우선이고, 주문이 없으면 가장 늦게 바꾼 값(`sm`)이다. 지운 계좌는 문서 안의 `del`로 전파한다.
- **통계**: 0주에서 0주까지를 거래 하나로 센다. 거래 수가 모자라면 평균·구간·판단을 내지 않는다(`nCI`·`nJudge`·`nGroup`). 습관은 횟수만 세고 좋다·나쁘다를 말하지 않는다.

**화면 `mod-sim`** (`window.SIM_UI`) — 저장·시세·화면. 탭 `sim`(계좌 / 주문 / 복기 / 성과 / 과거 연습)과 `mod-dock` 옆 패널의 주문. 보유 종목과 기다리는 주문은 통화와 상관없이 모두 보여 주고, 통화 선택은 합계와 순서에만 쓴다(v1.100.0).
- **저장**: `pentanalyst_sim_v2`(계좌 최대 5개, `MERGERS`가 `SimEngine.merge`를 부름), `pentanalyst_sim_replays_v1`(과거 연습 기록 최근 200판, `COLLS`). 이 기기에만: `pentanalyst_sim_ui`·`sim_chk`(어디까지 확인했는지·추적 손절의 고점)·`sim_replay_cur`·`sim_bad`(읽지 못한 원본). 예전 `pentanalyst_sim_v1`은 읽어서 옮기기만 하고 지우거나 고치지 않는다.
- **쓰기**는 `commit(fn)` 하나로 한다: 다시 읽기 → 바꾸기 → 저장·확인. 그래서 GSYNC의 `frozen` 동안에도 이 두 키는 쓸 수 있게 예외로 두었다.
- **체결 확인**(`settleAll`): 종목마다 5분에 한 번(미뤄진 종목은 90초), 동시에 3종목, 선이나 주문이 걸린 종목부터. 보유 종목이 아니어도 판 뒤 10일 동안은 하루 한 번 늦은 배당을 확인한다. 앱을 닫아 두었으면 다시 열 때 그 사이를 봉으로 되짚는다.
- **미루기**: 분할·배당 정보가 없는 대체 시세, 서로 다른 단위의 자료, 하룻밤 30% 넘는 설명 없는 갭이면 자동 체결을 미루고 화면에 알린다.
- **과거 연습**: 지난 일봉을 하루씩 넘긴다. 그날 종가를 보고 주문하고 다음 날 시가에 체결된다. 끝나면 그냥 보유했을 때, 규칙 신호를 따랐을 때와 비교한다.
- **Claude 복기**(`mod-claude`의 `simreview`): 사용자가 누를 때만 실행한다. `reviewData`가 끝난 거래의 수익률·보유일·청산 방법과 통계만 보낸다.
- **한계**: 원화·달러 종목만 된다. 아직 끝나지 않은 5분봉에서 옛 손절선에 닿았다가 회복한 사이에 선을 바꾸면 그 닿음을 잡지 못한다. 설명 없는 30% 갭이 난 날의 자동 체결은 다음 날 새 일봉을 받은 뒤에 한다. 봉으로 확인하므로 실제 호가·체결량은 반영하지 않는다.

## 검증된 조언 (v1.97.0)
- `mod-advisor`(`window.Advisor`): 순수 함수 엔진. 일봉과 SPY로 시장 대비 변동성, 3개월 ±10%에 닿을 위험 등급, 유명 투자법 12가지의 의견, 비중 한도, 파는 선을 계산한다. 계수는 `CFG`, 봉인 구간에서 실제로 그랬던 비율은 `BT`.
- `mod-advisor-ui`(`window.AdvisorUI`): 종목 요약 탭의 카드(`#ovAdvice`). 넓은 화면에서는 가운데 열, 좁은 화면에서는 가격 흐름 아래에 둔다(v1.100.0). 결론·핵심 비율·파는 선·비중 한도만 보이고 나머지는 '자세히'에 접는다. 파는 선에 닿음, 새로 켜진 과열 매도 신호, 하락 추세 속 과열, 'S&P 500 밖' 표시는 접지 않는다. 시세를 직접 받아(`parse`) 끝난 봉만 넣는다. 장중 봉이나 고가·저가가 없는 시세(`fetchSpark`)를 넣으면 위험이 낮게 나온다. 미국 주식만 판단하고 S&P 500 밖은 '참고만'으로 표시한다. S&P 500 명단은 2026-12 기준으로 코드에 들어 있다.
- 화면에는 예상 확률이 아니라 등급별 과거 비율을 적는다. 확률의 수준은 해마다 크게 어긋나고 등급 순서만 유지됐기 때문이다.
- 규칙 엔진(`RuleEngine`)의 판정은 그대로 두되 '자리 설명'으로 낮추고, 요약 탭에 검증 결과를 함께 적는다. 브릿지로 내보내는 `rule`은 바뀌지 않는다.
- 검증: `tools/backtest/`(자료 받기 → `dump` → `report`·`exits`·`fundcheck`), 규약과 결과는 `ADVISOR_PROTOCOL.md`, 회귀 검사는 `tools/test-advisor.mjs`.
- 2차(v1.98.0): `Advisor.range3m`(미국 종목의 3개월 가격 범위), `Advisor.WORLD`(한국·일본·유럽 등급별 비율), `Advisor.clean`(해외 시세 정리). 해외 종목은 접미사로 시장 지수를 고르고(`MKT`) `worldHtml`로 그린다. 검증은 `tools/backtest/fetch-world.py` → `tech_panel.py` → `tech_model.py` → `tech_score.py`(방향 후보 비교는 `tech_dir.py`), 규약과 결과는 `ADVISOR_PROTOCOL_2.md`.
- 3차(v1.98.0): `Advisor.heat`(과열 매도 신호, 해외 포함), `EXIT`·`EXIT_MIX`(시장별 기록), `SIGREC`(차트 기법 40가지 성적). 화면은 `heatHtml`·`recHtml`. 검증은 `tools/backtest/chart_lib.py`(지표·신호) → `chart_test.py`(채점, `RANDOM:n`은 무작위 시장) → `chart_verdict.py`·`chart_confirm.py`(판정) → `chart_ship.py`(화면 숫자), 규약과 결과는 `ADVISOR_PROTOCOL_3.md`.
- 4차(v1.98.0) 자동 작도: `mod-lines`(`window.AutoLines`, 순수 함수)가 끝난 봉에서 추세·추세선·수평선·모양 12가지를 찾고(추세선·수평선의 지지와 돌파 4가지를 더해 신호 16가지) 진입·손절·목표를 계산한다. `read(bars)` → `{s: 상태, wait: 기다리는 계획, recent: 최근 10봉에 발동한 신호}`. 백테스트가 `index.html`에서 이 블록을 꺼내 그대로 돌리므로 바꾸면 성적이 무효가 된다.
- **차트 화면 `mod-fchart`**(`window.FChart`, v1.101.0): Funnest Charts(`vendor/funnest/`, Apache-2.0)로 그린다. 앱의 차트 상태(`CH`: 봉·지표·프리셋·그림)가 원본이고, 라이브러리는 그리기와 조작만 맡는다.
- **차트 표시 `mod-marks`**(`window.ChartMarks`, v1.103.0): `chDrawBehind`·`chDrawFront`가 부르는 덧그림이다. 겹친 거래량, 실적(E)·배당(D)·분할(S), 보이는 구간 매물대, 예상 범위(`Forecast.run`의 콘 그대로, 일봉만), 내 평단·매매(장부를 분할에 맞춰 다시 셈), 52주 고저. 켜고 끈 상태는 `pentanalyst_chart_look.marks`에 기본값과 다른 것만 저장한다.
  - 거래량을 겹치면 `volume` 지표를 라이브러리 목록과 보조 칸 수에서 뺀다(지표 자체는 `CH.studies`에 남는다). 벽돌형 봉에서는 따로 칸을 쓴다.
  - 숨기는 조건: Claude용 그림에는 거래량만 남긴다. 저장용 그림에는 평단·매매를 뺀다. 다시 보기 중에는 다음 실적·예상 범위·평단을 숨긴다. 모의투자 화면에는 평단·매매를 두지 않는다.
  - 실적 발표일은 Worker `/api/earnings-dates?symbol=`(Yahoo `sp_earnings`)에서 받는다. 재배포 전에는 과거 발표일 없이 `deep.earnings.nextDate`만 쓴다. 배당·분할은 `parseYahooChart`가 `history.ev`에 붙인다.
  - 인스턴스마다 `CH.fc`. `chDraw` → `FChart.sync`가 봉·지표·그림·보기 구간(`fcView`)을 맞춘다. 화면에서 바꾼 것은 `pullStudies`·`pullDrawings`가 앱 상태로 되돌려 적는다. 차트를 다른 화면으로 옮길 때 보던 구간은 `fcKeep`이 지킨다.
  - 지표는 앱의 계산을 `pa_<id>`로 등록해 그대로 쓴다. 프리셋 신호·자동 작도·모의투자 선·일지는 `chDrawBehind`/`chDrawFront`를 라이브러리의 덧그림 자리에서 부른다(좌표는 `geometry`가 맞춘다).
  - 그림은 예전 저장 형식에 `style`만 더했다. 연장선은 그 안의 `extendLeft`/`extendRight`이고, 오른쪽 클릭 메뉴가 '앞/뒤'를 시간 순서로 바꿔 적는다.
  - v1.102.0: 라이브러리의 차트 종류 14가지, 직접 정하는 봉 주기, 종목 비교, 다시 보기, 상위 봉 지표, 글·붓·화살표·매매 계획 그림, 오른쪽 클릭 알림·모의 주문, 움직이는 주문선, 분할 차트 함께 이동을 앱에 연결했다. 봉은 `feed`가 종목·주기별로 따로 받는다(앱 상태를 바꾸지 않음). 다시 보기 중에는 지표를 그때까지의 봉으로 다시 계산하고 오늘 값으로 만든 칸을 가린다. Claude로 보내는 그림(`snap(I, true)`)에서는 직접 쓴 글·그림에 붙인 글·매매 계획 상자·알림선·주문선·장외 가격을 뺀다. 지표 칸 높이·비교 종목·설정은 이 기기에 저장한다. 앱이 읽는 파일은 `funnest.js` 하나다(`tools/vendor-funnest.mjs`가 만듦).
  - 라이브러리를 못 읽으면 예전 그리기(`chOld()`)로 돌아간다. 밝은 화면은 CSS 반전 대신 `flip`으로 앱의 색을 바꾼다. 도구 설정은 `pa-fc` 키에 두고 동기화하지 않는다.
  - v1.104.0 그림 도구: 정의는 모두 `drawingDefs`에 있다. 평행 채널(`channel`)은 `inner`·`above`·`below` 줄 수를 옵션으로 갖고, 피보나치 채널(`fibchannel`)과는 `recast`로 종류만 바꾼다(점·옵션은 그대로). 피보나치 계열·피치포크·회귀 채널의 줄은 라이브러리의 `levels`(값·색·글·켜기)로 고친다. 회귀 채널(`regress`)·구간 매물대(`vprange`)는 두 점 사이의 봉으로 셈하므로 벽돌형 봉에서는 그리지 않고, 다시 보기에서는 그때까지의 봉만 쓰며, Claude용 그림에서는 뺀다. 예전 그리기(`chOld()`)에서는 새 종류가 보이지 않지만 저장은 남는다.
  - 왼쪽 아래 로고는 라이선스 표시라 끄지 않는다. 배포본에는 `build.py`가 `vendor/funnest-<해시>/`로 복사하고 서비스 워커가 미리 저장한다.
- **실시간 자료 `mod-live`**(`window.Live`, v1.102.0): 브라우저가 바로 받는다(Worker를 거치지 않음, 키 없음). 데이터만 넘기고 그리지 않는다.
  - 시세: Yahoo 스트림(호가 없음). `mod-live-ui`가 1초에 한 번 머리글·왼쪽 메뉴·고른 종목 칸·차트의 **마지막 봉**에만 반영한다. 엔진·판정·저장에는 끝난 봉만 들어가고, 장외 가격은 봉에 넣지 않고 점선으로만 그린다. 새 봉이 시작되면 체결값으로 봉을 지어내지 않고 다시 받는다(61초부터 두 배씩 늦춤). 며칠·몇 주씩 묶은 봉은 실시간으로 움직이지 않으며, 그 마지막 봉은 자동 작도에 넣지 않는다.
  - 호가·체결: 코인은 바이낸스 현물, 미국·한국 주식은 **바이낸스 무기한 선물**이다. 실제 거래소의 주식 호가가 아니므로 화면(`mod-book`)에 늘 그렇게 적고, 선물 가격을 주식 가격으로 쓰지 않는다. 계약이 없는 종목은 호가 칸이 '없음'을 말한다. 이름이 겹치는 코인·주식을 막으려고 `mod-live`에 확인한 목록을 두었다(2026-12-24 기준).
  - 10초 동안 소식이 없으면 흐리게, 30초면 숫자를 지운다. 조용한 종목은 REST로 한 번 더 확인한다. 화면을 60초 넘게 숨기면 연결을 닫는다.
  - 볼륨 풋프린트는 코인의 분봉에서만, 화면을 연 뒤에 체결된 양만으로 그린다. 지난 양을 지어내지 않는다.
- **가격 사다리 `mod-ladder`**(`window.PriceLadder`, v1.102.0): 앱이 이미 계산한 가격(규칙 가격대·이동평균·52주·애널리스트·파는 선·평단·계획·알림)을 현재가 기준으로 줄 세운다. 평단·계획이 들어 있으므로 Claude나 내보내기에 넘기지 않는다.
- `mod-lines-ui`(`window.LinesUI`): `chDrawBase`가 `draw`를, `chMainScale`이 `range`를, `chRebuildDataset`이 `render`(카드 `#chLines`)를 부른다. 사용자 그림(`CH.drawings`)과 섞지 않는다. 끝나지 않은 봉은 `done(C)`가 뺀다: `parseYahooChart`가 남긴 `history.session`(장 시작·끝·마지막 체결 시각)·`history.off`와 `gotAt`으로 가리고, Yahoo가 주·월·분봉 뒤에 하나 더 붙이는 실시간 행도 같은 기간으로 묶어 뺀다(`tools/test-lines.mjs`가 지킨다). 켜짐은 기기마다(`pentanalyst_ch_lines`, 동기화 제외), 나눠 보는 작은 차트는 따로 켠다. 모의투자 화면과 Claude에 보내는 차트 이미지에는 그리지 않는다. 성적 `REC`는 `tools/backtest/round4/result_us_dev.json`에서 뽑은 값이다.
- 5차(v1.99.0) 네 지표: `mod-four`(`window.FourCheck`, 순수 함수)가 끝난 일봉에서 `read`(값) · `state`(지금 상태) · `fit`(자동 작도 신호와 맞는지) · `hot`('하락 추세 속 과열')을 낸다. 차트 탭의 머리 판정(`fourSummaryHtml`), 자동 작도 카드의 '지표 확인', 요약 탭의 경고(`coldHtml`), Claude 자료(`facts`)가 함께 쓴다. 끝난 봉은 `LinesUI.closed(일봉 배열)`로 거른다. 거래량은 오늘을 뺀 앞 20일 평균에 대한 %다.
