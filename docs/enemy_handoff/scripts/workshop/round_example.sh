#!/bin/bash
cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; D=${1:-shots/r32}; mkdir -p $D; 
K="${2:-procession_26 procession_29 procession_34 jawjack comet}"; date +%T
{ echo "python3 shots/room.py $D/rooms_a.png 2 900 procession_26 procession_29"; echo "python3 shots/room.py $D/rooms_b.png 2 900 procession_34 jawjack comet"
for k in $K; do echo "env BARE=1 python3 shots/boxes.py $D/clean_$k.png 3 620 $k"; echo "python3 shots/boxes.py $D/keys_$k.png 2 900 $k:$(node -e 'const a=JSON.parse(require("fs").readFileSync("assets/art.json")).atlases["foe_rd_'$k'"].kinds["'$k'"];console.log(Object.keys(a.anims||a).filter(n=>(a.anims||a)[n].frames).join())')"; done
echo "python3 shots/orig_page.py ../foes-base $D/before.png 2 900 $K"; echo "python3 shots/shotpic.py $D/shots.png 4 procession_26 procession_29 procession_34"; } | xargs -P 4 -I{} sh -c '{} > /dev/null 2>&1 || echo "FAILED {}"'
D=$D python3 - <<'P'
import glob,os; from PIL import Image
for f in sorted(glob.glob(os.environ['D']+'/*.png')): print(f, Image.open(f).size)
P
