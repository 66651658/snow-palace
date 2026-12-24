#!/bin/bash
# Rebuilds what fills the rooms: more.sh [part ...]
cd "$(dirname "$0")/.."; W=.cache/work/more; mkdir -p $W; B=/Applications/Blender.app/Contents/MacOS/Blender; L=("$@"); [ $# = 0 ] && L=(monster cosmic vessels boshan gong reliefs soldier1 soldier2 pillar lamps tree sitter odds nine scolo)
[ "$1" = pack ] || printf '%s\n' "${L[@]}" | xargs -P 3 -I{} sh -c "$B -b --factory-startup --python art/more.py -- $W {} 2>&1 < /dev/null | grep -E 'THING|Error|error:|line [0-9]'"; $B -b --factory-startup --python art/more.py -- $W pack public/a 2>&1 < /dev/null | grep -E 'PACK|Error|line'; node art/sizes.mjs; ls -la public/a/more.bin
