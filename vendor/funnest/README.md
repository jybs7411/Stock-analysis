# Funnest Charts (차트 그리기 라이브러리)

- `core.js` = `@funnest/charts` 0.12.7, `ui.js` = `@funnest/charts-ui` 0.12.7 의 배포본(npm `dist/index.js`). Apache-2.0, `LICENSE`·`NOTICE` 참고.
- 바꾼 곳은 하나: `ui.js` 의 `from "@funnest/charts"` 를 `from "./core.js"` 로 고쳤다(번들러 없이 `import()` 로 읽기 위해).
- `funnest.js` 는 두 파일을 일반 스크립트 하나로 묶은 생성물이다(`node tools/vendor-funnest.mjs`). 파일로 직접 연 앱(`file://`)에서도 읽히도록 앱은 이 파일만 읽는다. `core.js`·`ui.js` 를 바꾸면 다시 만든다.
- 표시 의무: 차트마다 왼쪽 아래 Funnest 로고(`attribution: true`)를 켜 둔다. 끄면 차트 옆에 "Charts by Funnest"와 https://charts.funnest.xyz/ 링크를 직접 보여야 한다.
- 버전을 올릴 때: 두 파일을 같이 바꾸고 위 한 줄을 다시 고친 뒤, `mod-fchart` 가 쓰는 공개되지 않은 부분(`timeScale`, `indexToTime`, `autoScale`, `resetHistory`, `paneWeights`, `invalidate`)이 그대로인지 확인한다.
