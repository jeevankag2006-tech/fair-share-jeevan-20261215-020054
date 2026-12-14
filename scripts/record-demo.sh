#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/Library/Android/sdk/platform-tools:$PATH"
command -v adb >/dev/null
command -v scrcpy >/dev/null || brew install scrcpy
adb get-state
mkdir -p demo
# The app must already be open, with its initial blank bill amount and two people.
# Use accessibility labels to locate fields and controls rather than fixed coordinates.
position() {
  adb shell uiautomator dump /sdcard/fairshare-ui.xml >/dev/null 2>&1 || true
  adb pull /sdcard/fairshare-ui.xml /tmp/fairshare-ui.xml >/dev/null 2>&1
  python3 - "$1" <<'PY'
import sys,re,xml.etree.ElementTree as E
label=sys.argv[1]
nodes=list(E.parse('/tmp/fairshare-ui.xml').iter('node'))
for n in sorted(nodes, key=lambda n: not n.get('class','').endswith('EditText')):
    if label in (n.get('text',''),n.get('content-desc','')):
        a,b,c,d=map(int,re.findall(r'\d+',n.get('bounds')))
        print((a+c)//2,(b+d)//2); break
else: sys.exit('Control not found: '+label)
PY
}
BILL=$(position 'Bill amount (₹)')
# Begin from the initial state; keyboard changes layout so find remaining controls after closing it.
scrcpy --no-audio --max-size=1080 --max-fps=30 --time-limit=30 --record=demo/FairShare-Demo.mp4 &
REC=$!
trap 'kill "$REC" 2>/dev/null || true' EXIT
sleep 3
adb shell input tap $BILL
adb shell input text 1200
sleep 2
adb shell input keyevent 4
sleep 2
PLUS=$(position 'One person more')
adb shell input tap $PLUS
sleep 2
adb shell input tap $PLUS
sleep 2
TIP=$(position '15%')
adb shell input tap $TIP
sleep 3
wait "$REC"
trap - EXIT
open demo/FairShare-Demo.mp4
printf '\nRecording saved. Review the video before publishing.\n'
