#!/bin/bash
# the part of section 8 that needs the game served. bash shots/serve_for.sh bash shots/gate_game.sh <kinds>
cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; export PORT=8475; D=shots/measure/s8; mkdir -p $D
(node tools/check_rooms.mjs game > $D/rooms_game.txt 2>&1 & node tools/check_rooms.mjs editor > $D/rooms_editor.txt 2>&1 & node tools/mem_walk.mjs all 2 > $D/mem.txt 2>&1 & (timeout 400 node tools/check_foe_nav.mjs $1 > $D/nav.txt 2>&1; echo "exit $?" >> $D/nav.txt) & wait)
for f in rooms_game rooms_editor mem nav; do echo "== $f"; tail -n 3 $D/$f.txt | cut -c1-300; done
