export NODE_PATH="$(npm root -g)" PORT=8470; D=shots/work/chk; mkdir -p $D; A=$1; rm -f $D/LONG
r() { n=$1; shift; timeout 2400 "$@" > $D/$n.log 2>&1; echo "$n exit $?: $(tail -1 $D/$n.log | cut -c1-200)" >> $D/LONG; }
r rooms_game node tools/check_rooms.mjs game &
r rooms_ed node tools/check_rooms.mjs editor &
r mem node tools/mem_walk.mjs all 2 &
(for s in "960 540 0" "844 390 1" "1920 1080 0"; do r fight_${s%% *} node shots/fight3.mjs $A $s shots/fight_${A}_${s%% *}; done) &
wait
cat $D/LONG
