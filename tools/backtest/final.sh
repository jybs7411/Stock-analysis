#!/usr/bin/env bash
# 검증 한 벌을 한 번에 돌려 파일로 남긴다: bash final.sh <데이터> <시작> <끝> <이름> <결과폴더>
# 봉인 구간(2019-01-01 ~)은 엔진을 확정한 뒤 한 번만 연다. project-docs/ADVISOR_PROTOCOL.md
set -eu; export PYTHONUTF8=1; H="$(cd "$(dirname "$0")" && pwd)"; D="$1"; O="$5"; mkdir -p "$O"
node "$H/dump.mjs" "$D" "$2" "$3" "$4" | tee "$O/dump.txt"
python3 "$H/report.py" "$D" "$4" --json "$O/report.json" > "$O/report.txt" &
P1=$!; node "$H/exits.mjs" "$D" "$2" "$3" all "$O/exits.json" > "$O/exits.txt" &
P2=$!; (python3 "$H/fund.py" "$D" "$4" > "$O/fund.txt" && python3 "$H/fundcheck.py" "$D" "$4" --json "$O/fund.json" >> "$O/fund.txt") &
P3=$!; wait $P1; wait $P2; wait $P3; ls -la "$O"
