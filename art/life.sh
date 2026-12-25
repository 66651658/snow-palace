#!/bin/bash
# Rebuilds what lives in the mountain: life.sh [part ...]
cd "$(dirname "$0")/.."; W=.cache/work/life; mkdir -p $W; B=/Applications/Blender.app/Contents/MacOS/Blender; L=("$@"); [ $# = 0 ] && L=(spray bells bat monkey snake hand loot fruit)
[ "$1" = pack ] || printf '%s\n' "${L[@]}" | xargs -P 4 -I{} sh -c "$B -b --factory-startup --python art/life.py -- $W {} 2>&1 < /dev/null | grep -E 'THING|Error|error:|line [0-9]'"; $B -b --factory-startup --python art/life.py -- $W pack public/a 2>&1 < /dev/null | grep -E 'PACK|Error|line'; node art/sizes.mjs; ls -la public/a/life.bin
