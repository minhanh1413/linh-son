#!/bin/sh
set -eu
mkdir -p dist/assets/frames
cp index.html realm-preview.html animation-preview.html relic-preview.html test.html dist/
cp -R js css dist/
cp -R assets/audio assets/fonts assets/sprites dist/assets/
for name in hero/01-01 hero/03-08 azure/01-01 tigers/02-03 jade/06-01 jade/06-02 jade/06-03 jade/06-04 jade/06-05 jade/06-06;do
 mkdir -p "dist/assets/frames/${name%/*}"
 cp "assets/frames/$name.png" "dist/assets/frames/$name.png"
done
