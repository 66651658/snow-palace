#!/bin/bash
# Rebuilds the hollow mountain: cave.sh [cell metres]
# (no -ffast-math: with it the shape came out wrong wherever a root of nothing was taken, and the lake was filled up to its brim)
set -e; cd "$(dirname "$0")/.."; W=.cache/work/cave; mkdir -p $W; node art/plan.mjs; clang -O3 -fno-math-errno -Wall -Wno-unused -o $W/cave art/cave.c; $W/cave $W/cave.raw ${1:-4}; gzip -9 -c $W/cave.raw > public/a/cave.bin; node art/sizes.mjs
