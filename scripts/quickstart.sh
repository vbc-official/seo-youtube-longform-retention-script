#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="318"
SKILL_SLUG="seo-youtube-longform-retention-script"
REPO_URL="https://github.com/vbc-official/seo-youtube-longform-retention-script.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Video Topic & Target Runtime" "Core subject, target length (for example, 8-12 minutes), and viewer skill level."
  printf '  - %s: %s\n' "Title & Thumbnail Concept" "Working title (<= 55 chars) and visual thumbnail premise so the intro matches expectations."
  printf '  - %s: %s\n' "Key Chapters & Proof" "3-5 main teaching points, demos, benchmarks, or stories to cover."
  printf '  - %s: %s\n' "Conversion / Channel Goal" "Desired viewer action (next video binge, lead magnet, SaaS trial, or newsletter)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] 3 Title + Thumbnail concept pairs with packaging rationale."
  printf '%s\n' "2. [ ] Full retention-structured script with timecoded Intro, Chapters, Open-Loop Bridges, and Outro."
  printf '%s\n' "3. [ ] Embedded `[B-ROLL]`, `[DEMO]`, and `[GRAPHIC]` editor cues."
  printf '%s\n' "4. [ ] YouTube chapters list and pinned-comment CTA copy."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
