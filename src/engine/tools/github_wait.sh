#!/usr/bin/env bash
# Watch a GitHub render (one call <= ~9 min; repeat until DONE or FAILED). On DONE, fetches the result:
#   bash src/engine/tools/github_wait.sh <name-kebab> <owner/repo> [dest-dir]
NAME="${1:?name}"; REPO="${2:?owner/repo}"; DEST="${3:-out/github_$NAME}"
for i in $(seq 1 18); do
  R=$(gh api "repos/$REPO/actions/runs?branch=render-$NAME&per_page=1" -q '.workflow_runs[0] | "\(.status) \(.conclusion) \(.id) \(.html_url)"' 2>/dev/null)
  case "$R" in
    completed\ success*) echo "DONE $R"; rm -rf "$DEST"; git clone -q --depth 1 --branch "unduhan-$NAME" "https://github.com/$REPO" "$DEST" && ls -la "$DEST"; exit 0;;
    completed*) echo "FAILED $R (look at the failed job's log on that page)"; exit 1;;
  esac
  sleep 30
done; echo "STILL RUNNING: $R"
