#!/usr/bin/env bash
# Comma-separated logic files a PR must leave without surviving mutants: every changed
# source file plus the source file behind every changed test. What only draws, plays or
# wires the page (main, the dial and trail drawings, microphone, siren, clock) stays out.
set -euo pipefail
base="$1"
# A deleted test counts too: removing it can leave its source with surviving mutants.
git diff --name-only --diff-filter=AMRD "$base"...HEAD -- src |
  while read -r f; do
    case "$f" in
      */__tests__/*.test.ts)
        dir="${f%/__tests__/*}"
        name="$(basename "$f" .test.ts)"
        [ -f "$dir/$name.ts" ] && echo "$dir/$name.ts"
        ;;
      *) [ -f "$f" ] && echo "$f" ;;
    esac
  done |
  grep -E '^src/.*\.ts$' |
  grep -vE '\.d\.ts$|/__tests__/|/ports/|^src/apps/web/(main|gauge|trail)\.ts$|/infrastructure/(WebAudioMicrophone|OscillatorSiren|SystemClock)\.ts$' |
  sort -u | paste -sd, -
