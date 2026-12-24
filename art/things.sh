#!/bin/bash
# Rebuilds the statues and other things: things.sh [part ...]
cd "$(dirname "$0")/.."; W=.cache/work/things; mkdir -p $W; B=/Applications/Blender.app/Contents/MacOS/Blender; L=("$@"); [ $# = 0 ] && L=(king birds guardian horse figure1 figure2 slave gate small gold)
printf '%s\n' "${L[@]}" | xargs -P 4 -I{} sh -c "$B -b --factory-startup --python art/things.py -- $W {} 2>&1 < /dev/null | grep -E 'THING|Error|error|line '"; $B -b --factory-startup --python art/things.py -- $W pack public/a 2>&1 < /dev/null | grep -E 'PACK|Error|line'; node art/sizes.mjs; ls -la public/a/things.bin
