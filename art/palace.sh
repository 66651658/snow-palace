#!/bin/bash
# Rebuilds the palace: palace.sh [part ...]   (all parts when none is named)
cd "$(dirname "$0")/.."; W=.cache/work/palace; mkdir -p $W; B=/Applications/Blender.app/Contents/MacOS/Blender; L=("$@"); [ $# = 0 ] && { L=(great pavilion gallery pagoda middle side gate stairs); L+=("${L[@]/%/_far}"); }
printf '%s\n' "${L[@]}" | xargs -P 4 -I{} sh -c "$B -b --factory-startup --python art/palace.py -- $W {} 2>&1 | grep -E 'PART|DONE|Error|error|line' "; $B -b --factory-startup --python art/palace.py -- $W pack public/a 2>&1 | grep -E 'PACK|Error|line'; node art/sizes.mjs; ls -la public/a/palace.bin
