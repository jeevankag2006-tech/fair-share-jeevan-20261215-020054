#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node check.mjs
if [ -s demo/FairShare-Demo.mp4 ]; then
  python3 - <<'PY'
from pathlib import Path
p=Path('README.md'); s=p.read_text(); p.write_text('\n'.join('**Screen recording:** [Watch the Android app demo](demo/FairShare-Demo.mp4)' if line.startswith('**Screen recording:**') else line for line in s.splitlines())+'\n')
PY
fi
gh auth status
if [ ! -d .git ]; then git init -b main; fi
git add .
if ! git diff --cached --quiet; then git commit -m 'Complete Fair Share bill splitter and project documentation'; fi
if git remote get-url origin >/dev/null 2>&1; then
  git push -u origin main
else
  gh repo create "fair-share-jeevan-$(date +%Y%m%d-%H%M%S)" --public --source=. --remote=origin --push --description 'Workora Task 2 | React Native bill splitter with accurate paisa arithmetic'
fi
printf '\n===== SUBMISSION LINK =====\n'
gh repo view --json url -q .url
