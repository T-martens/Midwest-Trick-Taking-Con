#!/usr/bin/env bash
# Launch, check and stop a private dev server for verification, and screenshot it with headless Chrome.
# Usage: site.sh launch | doctor | shot <name> <width> <height> [#anchor] | stop
set -euo pipefail
ROOT=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
PORT=${VERIFY_PORT:-3100}
URL="http://localhost:$PORT"
RUN="$ROOT/.verify/run"       # pid, log and Chrome profile of the instance this script started
OUT="$ROOT/.verify/evidence"  # proof artifacts; stop never deletes them
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p "$RUN" "$OUT"

ours() { [ -f "$RUN/pid" ] && kill -0 "$(cat "$RUN/pid")" 2>/dev/null; }

case "${1:-}" in
launch)
  if ours; then echo "already running: pid $(cat "$RUN/pid") at $URL"; exit 0; fi
  if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null; then
    echo "port $PORT is in use by a process this script did not start; set VERIFY_PORT"; exit 1
  fi
  cd "$ROOT"
  nohup node_modules/.bin/webpack serve --mode development --port "$PORT" --no-open >"$RUN/server.log" 2>&1 &
  echo $! >"$RUN/pid"
  for _ in $(seq 1 90); do
    grep -q 'compiled successfully' "$RUN/server.log" && { echo "ready: $URL (pid $(cat "$RUN/pid"))"; exit 0; }
    grep -qE 'compiled with [0-9]+ error' "$RUN/server.log" && { echo "build failed:"; tail -30 "$RUN/server.log"; exit 1; }
    ours || { echo "server exited:"; tail -30 "$RUN/server.log"; exit 1; }
    sleep 1
  done
  echo "not ready after 90s:"; tail -30 "$RUN/server.log"; exit 1
  ;;
doctor)
  ok=1
  ours && echo "ok   process: pid $(cat "$RUN/pid")" || { echo "FAIL process: no instance started by this script"; ok=0; }
  owner=$(lsof -nP -t -iTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | head -1 || true)
  [ -n "$owner" ] && [ "$owner" = "$(cat "$RUN/pid" 2>/dev/null)" ] \
    && echo "ok   port $PORT owned by our pid" || { echo "FAIL port $PORT owner: ${owner:-nobody}"; ok=0; }
  html=$(curl -fsS "$URL/" 2>/dev/null || true)
  echo "$html" | grep -q 'id="root"' && echo "ok   page serves #root" || { echo "FAIL page: no #root at $URL/"; ok=0; }
  js=$(echo "$html" | grep -oE 'src="[^"]+\.js"' | head -1 | cut -d'"' -f2)
  [ -n "$js" ] && curl -fsS -o /dev/null "$URL/${js#/}" && echo "ok   bundle $js" || { echo "FAIL bundle not served"; ok=0; }
  grep -qE 'compiled with [0-9]+ error' "$RUN/server.log" 2>/dev/null && { echo "FAIL last compile had errors"; ok=0; }
  echo "info source: $(git -C "$ROOT" rev-parse --short HEAD)$(git -C "$ROOT" diff --quiet || echo ' +uncommitted')"
  [ $ok = 1 ] && echo "doctor: healthy" || { echo "doctor: unhealthy"; exit 1; }
  ;;
shot)
  name=${2:?name}; w=${3:?width}; h=${4:?height}; anchor=${5:-}
  # Headless Chrome will not lay out a window narrower than ~500px, so the page renders in an
  # iframe of exact size, centred in a wider window; sips then centre-crops back to w x h.
  win=$(( w >= 800 ? w : 800 + w % 2 ))
  printf '<body style="margin:0 0 0 %spx"><iframe src="%s/%s" style="border:0;display:block;width:%spx;height:%spx"></iframe>' \
    "$(( (win - w) / 2 ))" "$URL" "$anchor" "$w" "$h" >"$RUN/frame.html"
  rm -f "$OUT/$name.png"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$RUN/chrome" \
    --window-size="$win,$h" --virtual-time-budget=5000 \
    --screenshot="$OUT/$name.png" "file://$RUN/frame.html" >/dev/null 2>&1
  [ -s "$OUT/$name.png" ] || { echo "screenshot failed"; exit 1; }
  sips -c "$h" "$w" "$OUT/$name.png" >/dev/null
  echo "$OUT/$name.png"
  ;;
stop)
  if ours; then kill "$(cat "$RUN/pid")"; echo "stopped pid $(cat "$RUN/pid")"; else echo "nothing to stop"; fi
  rm -rf "$RUN"
  echo "evidence kept in $OUT"
  ;;
*) sed -n 3p "$0"; exit 2 ;;
esac
