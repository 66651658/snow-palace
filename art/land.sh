#!/bin/bash
# Rebuilds the mountains (the ending only needs the far ones): land.sh <work dir with land/, dem/> <python with numpy and pillow>
set -e; cd "$(dirname "$0")"; clang -O3 -ffast-math -o "$1/land/land" land.c
for n in ${3:-far}; do ( cd "$1/land"; ./land $n . ../dem/meili.f32; cd - >/dev/null; "$2" pack.py "$1" ../public/a $n ) & done; wait
