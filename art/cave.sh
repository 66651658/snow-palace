#!/bin/bash
# Rebuilds the hollow mountain: cave.sh [cell metres]
set -e; cd "$(dirname "$0")/.."; W=.cache/work/cave; mkdir -p $W; node art/plan.mjs; clang -O3 -ffast-math -Wall -Wno-unused -o $W/cave art/cave.c; $W/cave $W/cave.raw ${1:-4}; gzip -9 -c $W/cave.raw > public/a/cave.bin; node art/sizes.mjs
