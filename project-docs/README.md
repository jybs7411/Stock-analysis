# 프로젝트 문서 (PentAnalyst × 주식 데스크)

두 앱을 함께 발전시키기 위한 **공용 컨텍스트**입니다. 새 세션은 이 파일(요약)부터 읽고, 필요한 문서만 더 엽니다.

## 한 장 요약 (2026-12-25 기준, 앱 v1.102.0)
- **PentAnalyst**(이 저장소, `index.html` + Cloudflare Worker): 데이터 수집·계산·표시·저장. 결정론적이고 항상 켜져 있음.
- **이 PC의 Claude**(v1.94.0~, 기본): 웹 리서치, 비정형 정보 해석, 규칙 신호에 대한 의견, 차트 이미지 해석. 앱이 PC 연결 프로그램 `pc/claude-link.mjs`를 통해 설치된 Claude CLI를 직접 부른다. 상세는 ARCHITECTURE의 'PC의 Claude 연결'.
- **주식 데스크**(Claude 아티팩트): 예전 방식. 쓸모 있는 기능은 앱으로 옮겼고 새 기능은 여기에 만들지 않는다.
- **브릿지**(예전 방식, Google Drive 폴더 `주식데스크-브릿지`. PC의 Claude를 연결하면 자동 시세 보내기를 멈춘다): 앱 → 데스크는 시세·일봉 파일, 데스크 → 앱은 분석 파일.
- 판별 기준: **"코드로 짤 수 있으면 앱의 계산, 없으면 Claude의 일."**
- 규칙 점수·판정은 앱 `RuleEngine` 한 곳에서 계산해 `rule`로 내보낸다(R-1·R-2 완료). 데스크·스케줄은 이를 쓰기만 하고, Claude 의견은 `opinion`으로 따로 표시한다.
- 스케줄은 매 실행 뒤 `claude_status.json`(heartbeat)을 쓰고 앱이 읽어 멈춤을 경고한다(R-8). 분석 파일은 최신 10개만 남긴다.
- v1.86.0: 일봉 기반 전망 엔진(`mod-forecast`, 워크포워드 검증 포함)과 예측 아레나(`mod-game`, 예측 채점·퀘스트·레벨)가 앱에 추가됨. 상세는 ARCHITECTURE 맨 아래.
- v1.91.0: 포트폴리오 분석(`mod-portfolio`, 추이·지수 비교·위험)과 오늘 화면, 빠른 이동(Ctrl+K)이 추가됨. 상세는 ARCHITECTURE 맨 아래.
- v1.92.0: 화면 전체를 새로 설계함(왼쪽 메뉴, 종목 '요약' 탭, 구역 탭). 상세는 ARCHITECTURE 의 '화면 구조 UI v3'.
- v1.97.0: 검증된 조언(`mod-advisor`)을 추가함. 26년 백테스트의 규약과 결과는 [ADVISOR_PROTOCOL.md](ADVISOR_PROTOCOL.md).
- v1.98.0: 차트 자료만 쓴 2차 검증([ADVISOR_PROTOCOL_2.md](ADVISOR_PROTOCOL_2.md)). 한국·일본·유럽 대형주의 위험 등급과 미국 종목의 3개월 가격 범위를 추가함.
- v1.98.0: 차트 기법 40가지와 지표 매도 규칙 134개 검증([ADVISOR_PROTOCOL_3.md](ADVISOR_PROTOCOL_3.md)). 통과한 과열 매도 신호(과열 지표 6개 중 4개)와 기법별 성적표를 추가함.
- v1.99.0: 차트 판정과 Claude 판독을 지표 네 개로 줄이고(`mod-four`), 새 시장 다섯 곳에서 확인된 '하락 추세 속 과열' 경고를 넣음. 자동 작도의 적중률을 높이는 방법은 찾지 못함([ADVISOR_PROTOCOL_5.md](ADVISOR_PROTOCOL_5.md)).
- v1.98.0: 자동 작도(`mod-lines`)를 차트에 추가함. 추세선·모양·진입·손절·목표를 그리고 모양별 과거 성적을 붙임. 여러 시장에서 확인된 모양은 없었음([ADVISOR_PROTOCOL_4.md](ADVISOR_PROTOCOL_4.md)).
- v1.95.0: 모의투자를 새로 만듦(`mod-sim-engine`·`mod-sim`: 여러 계좌, 자동 매도선, 복기, 성과, 과거 연습). 상세는 ARCHITECTURE 의 '모의투자'.
- v1.102.0: 큰 화면용 종목 보드와 두 칸 배치, 실시간 시세·호가(`mod-live`), Funnest Charts의 나머지 기능을 넣음. 주식 호가는 바이낸스 선물 호가이며 실제 주식 호가가 아니다. 상세는 ARCHITECTURE.
- v1.103.0: 차트에 겹친 거래량, 실적·배당·분할, 매물대, 예상 범위, 내 평단 표시를 넣음(`mod-marks`). 과거 실적일은 Worker 재배포 뒤에 나온다.
- v1.104.0: 평행 채널을 여러 줄·피보나치 비율로 그릴 수 있게 하고 그림 도구 9가지를 더함(`mod-fchart`의 `drawingDefs`).
- 남은 일: ROADMAP 참고(R-4 잔여: 프로필·실적 서프라이즈·뉴스는 아직 Twelve Data).

## 문서 목록
| 파일 | 내용 | 갱신 시점 |
|---|---|---|
| [PRINCIPLES.md](PRINCIPLES.md) | 원칙·역할 경계 | 거의 안 바뀜 (바꾸면 DECISIONS에 기록) |
| [ARCHITECTURE.md](ARCHITECTURE.md) | 두 앱·브릿지의 구조와 메커니즘, 장단점 | 구조가 바뀔 때 |
| [DECISIONS.md](DECISIONS.md) | 결정 기록 (날짜·결정·이유) | 결정할 때마다 한 줄 추가 |
| [ROADMAP.md](ROADMAP.md) | 개선 후보·우선순위·상태 | 작업 시작·완료 때 |
| [KNOWN_GAPS.md](KNOWN_GAPS.md) | 아직 읽지 못했거나 미검증인 부분 | 확인할 때마다 |

## 운영 규칙
1. 작업을 마칠 때 **ARCHITECTURE / DECISIONS / ROADMAP** 중 바뀐 것을 같은 커밋에서 갱신한다.
2. 줄 번호를 적지 않는다. 함수·모듈(`<script id=...>`) 이름으로만 가리킨다.
3. 문서와 코드가 어긋나면 **코드가 맞다.** 어긋남을 발견하면 문서를 고치고 DECISIONS에 남긴다.
4. 이 폴더는 이 저장소가 원본이다. 데스크 아티팩트와 claude.ai 프로젝트에는 사본을 두지 말고 "원칙 요약 + 이 폴더 위치"만 적는다.
5. 데스크(아티팩트) 쪽 사실은 아티팩트에서 직접 확인한 것만 적는다. 확인 못 한 것은 KNOWN_GAPS로.
