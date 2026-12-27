# bash shots/diver/sheets.sh <film dir> <out dir> : the critics' sheets, cut from the films
F=$1; O=$(realpath -m $2); mkdir -p $O; cd $F; c() { python3 /home/user/vesperwrithe/shots/cortege/cat.py "$@" > /dev/null; }
c $O/wake_1x.png 6 wake:0-47/2; c $O/walk_turn_1x.png 6 walk:0-11 turn:0-8; c $O/walk2_turn2_1x.png 6 walk2:0-11 turn2:0-8
c $O/anchor_1x.png 6 anchor:2-16,18-44/3; c $O/bell_missed_1x.png 6 bell:2-16,18-47/3; c $O/bell_caught_1x.png 6 caught:0-39/2
CW=480 c $O/ram_1x.png 5 ram:4-65/2; CW=600 c $O/ring_1x.png 4 ring:2-59/3; c $O/balloon_flop_1x.png 6 guard:0-56/2; CW=480 c $O/balloon_popped_1x.png 5 pop:0-59/2; c $O/burst_1x.png 6 out:2-47/2
c $O/lash_1x.png 6 lash:0-41; c $O/clapper_1x.png 6 clap:0-20,22-47/3; CW=600 c $O/drains_1x.png 4 drains:1-90/4; CW=480 c $O/three_bells_1x.png 5 cups:0-20/2,22-60/2,62-109/8; CW=480 c $O/right_bell_1x.png 5 found:44-99/2; CW=480 c $O/wrong_bell_1x.png 5 wrong:44-90/2; c $O/death_1x.png 6 death:0-59/2
