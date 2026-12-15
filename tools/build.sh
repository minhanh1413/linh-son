set -eu
clang tools/atlas.c -framework CoreGraphics -framework ImageIO -framework CoreFoundation -o /tmp/linhAtlas
for pair in hero:han-white azure:han-blue spirits:99ba demons:9d9d dolls:941f tigers:ae0e magic:f152 jade:jade; do
 name=${pair%:*}
 mkdir -p assets/frames/$name
 /tmp/linhAtlas assets/source/${pair#*:}.png $name
done
cp assets/frames/jade/01-02.png assets/sprites/icon-9.png
cp assets/frames/magic/02-02.png assets/sprites/icon-10.png
cp assets/frames/tigers/01-01.png assets/sprites/icon-11.png
