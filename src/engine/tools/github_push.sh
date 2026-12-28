#!/usr/bin/env bash
# Push a finished build to GitHub for a fast parallel render (engine v3). Run from the studio root:
#   bash src/engine/tools/github_push.sh <video-id> <name-kebab> <owner/repo> [lite|full]
# Only after the user said "render" AND agreed to upload to that repo (a public repo makes the voice, mix and code public).
# Needs out/<short>_mix.wav from sfx_dump.ts + mix_sfx.py, where <short> is the voice folder (public/<short>/voice.wav).
# Makes branch render-<name> with the code, voice, mix, metadata.txt, render.json and the workflow; the workflow writes
# unduhan-<name> with <name>.zip (video + metadata), final_check.txt and qa_sheet.jpg.
set -euo pipefail
V="${1:?video id, e.g. 03_kepiting}"; NAME="${2:?name-kebab}"; REPO="${3:?owner/repo}"; LOOK="${4:-lite}"
P="$(pwd)"; T="$(mktemp -d)"
VOICE=$(grep -o "voice: *'[^']*'" "src/videos/$V/set.tsx" | sed "s/voice: *'//; s/'//")        # e.g. kepiting/voice.wav
SHORT="${VOICE%%/*}"; MIX="out/${SHORT}_mix.wav"
TOTAL=$(grep -o 'OLD_TOTAL = [0-9]*' "src/videos/$V/timeline.ts" | grep -o '[0-9]*$')
META="src/videos/$V/metadata.txt"   # title, description, tags, hashtags (YT Shorts, IG Reels, FB Reels) - written before the render
for f in package.json tsconfig.json remotion.config.ts src "public/$VOICE" "$MIX" "$META"; do [ -e "$P/$f" ] || { echo "missing: $f"; exit 1; }; done
mkdir -p "$T/.github/workflows" "$T/public" "$T/render"
cp -r package.json tsconfig.json remotion.config.ts src "$T/"; [ -f package-lock.json ] && cp package-lock.json "$T/"
cp -r public/sfx "$T/public/" 2>/dev/null || true; mkdir -p "$T/public/$SHORT"; cp -r "public/$SHORT/." "$T/public/$SHORT/"
cp "$MIX" "$T/render/mix.wav"; cp "$META" "$T/render/metadata.txt"; cp "$(dirname "$0")/../../../github/render.yml" "$T/.github/workflows/render.yml"
SCALE="${SCALE:-0.6666667}"   # output size: 0.6666667 = 720x1280 (the user's default since 2026-12-16), 1 = 1080x1920
printf '{"video":"%s","name":"%s","total_frames":%s,"voice":"public/%s","look":"%s","scale":%s}\n' "$V" "$NAME" "$TOTAL" "$VOICE" "$LOOK" "$SCALE" > "$T/render.json"
cd "$T"; git init -q; git config user.name "ricks-clips"; git config user.email "ricks-clips@users.noreply.github.com"
git checkout -q -b "render-$NAME"; git add -A; git commit -qm "Render $NAME" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
URL="https://github.com/$REPO"; [[ "$REPO" == /* ]] && URL="$REPO"     # a local path is for a dry test
git push -f "$URL" "render-$NAME" 2>&1 | tail -3
echo "Pushed. Watch: bash src/engine/tools/github_wait.sh $NAME $REPO ; result branch: unduhan-$NAME"
