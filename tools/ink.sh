#!/bin/sh
set -eu
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
for name in tiles ui;do
 clang tools/$name.c -framework CoreGraphics -framework ImageIO -framework CoreFoundation -o "$out/$name"
done
for item in spirits2:4 beasts:4 lords:4 ink:6 vandu:8; do
 name=${item%:*}
 "$out/tiles" "assets/source/$name.png" "${item#*:}" "assets/sprites/$name.png"
done
sips -c 128 128 --cropOffset 0 0 assets/sprites/vandu.png --out assets/sprites/avatar.png
"$out/ui"
