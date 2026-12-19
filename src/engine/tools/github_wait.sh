#!/usr/bin/env bash
# Watch a GitHub render (one call <= ~9 min; repeat until DONE or FAILED). On DONE, fetches the result branch, unzips
# <name>.zip (video + metadata) and makes the phone copy "<name> (ringan).mp4" locally (it is never pushed to GitHub):
#   bash src/engine/tools/github_wait.sh <name-kebab> <owner/repo> [dest-dir]
# Uses gh when it is logged in, otherwise the public API with curl (public repo).
NAME="${1:?name}"; REPO="${2:?owner/repo}"; DEST="${3:-out/github_$NAME}"
st() { gh api "repos/$REPO/actions/runs?branch=render-$NAME&per_page=1" -q '.workflow_runs[0] | "\(.status) \(.conclusion) \(.id) \(.html_url)"' 2>/dev/null \
  || curl -s "https://api.github.com/repos/$REPO/actions/runs?branch=render-$NAME&per_page=1" | python3 -c "import sys,json; r=(json.load(sys.stdin).get('workflow_runs') or [{}])[0]; print(r.get('status'), r.get('conclusion'), r.get('id'), r.get('html_url'))"; }
for i in $(seq 1 18); do
  R=$(st)
  case "$R" in
    completed\ success*) echo "DONE $R"; rm -rf "$DEST"; git clone -q --depth 1 --branch "unduhan-$NAME" "https://github.com/$REPO" "$DEST" || exit 1
      (cd "$DEST" && unzip -o -q "$NAME.zip" && ffmpeg -v error -y -i "$NAME.mp4" -vf scale=720:1280 -c:v libx264 -crf 27 -preset medium -c:a aac -b:a 128k -movflags +faststart "$NAME (ringan).mp4" && ffmpeg -v error -i "$NAME (ringan).mp4" -f null - && echo "phone copy OK (decodes to the end)")
      ls -la "$DEST"; echo "download: https://github.com/$REPO/raw/unduhan-$NAME/$NAME.zip"; exit 0;;
    completed*) echo "FAILED $R (look at the failed job's log on that page)"; exit 1;;
  esac
  sleep 30
done; echo "STILL RUNNING: $R"
