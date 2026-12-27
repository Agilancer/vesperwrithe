# bash shots/malrec/sheets.sh <film dir> <out dir> : the critics' sheets, cut from the films
F=$1; O=$(realpath -m $2); mkdir -p $O; cd $F; c() { python3 /home/user/vesperwrithe/shots/malrec/cat.py "$@" > /dev/null; }
c $O/wake_1x.png 4 wake:0-29/2; c $O/king_idle_walk_turn_1x.png 4 idle:0-7/2 walk:0-11 turn:0-8; c $O/king_duel_1x.png 4 duel:0-19,20-47/2; c $O/king_wire_1x.png 4 wire:4-67/2; c $O/king_limelight_1x.png 4 drop:4-83/3; c $O/king_sea_1x.png 4 sea:8-95/3
c $O/king_curtain_1x.png 4 guard:8-83/2; c $O/king_curtain_struck_1x.png 4 found:18-58/1; c $O/strings_go_1x.png 4 fall:3-90/3
c $O/man_idle_walk_turn_1x.png 4 idle2:0-7/2 walk2:0-11 turn2:0-8; c $O/man_head_1x.png 4 head:1-83/2; c $O/man_harp_1x.png 4 harp:1-80/3; c $O/man_bow_refused_1x.png 4 bow:0-55/2; c $O/man_bow_given_1x.png 4 bowed:0-50/2
c $O/man_duet_1x.png 4 duet:2-92/3; c $O/man_moon_1x.png 4 guard2:0-48/2; c $O/man_moon_struck_1x.png 4 moonfall:8-60/2; c $O/death_1x.png 4 death:0-53/2; CH=330 c $O/old_1x.png 4 old/idle:0-3 old/fight:0-59/3
