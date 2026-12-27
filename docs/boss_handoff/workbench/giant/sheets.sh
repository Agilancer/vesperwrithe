# bash shots/giant/sheets.sh <film dir> <out dir> : the critics' sheets, cut from the films
F=$1; O=$(realpath -m $2); mkdir -p $O; cd $F; c() { python3 /home/user/vesperwrithe/shots/giant/cat.py "$@" > /dev/null; }
c $O/wake_1x.png 5 wake:0-29; c $O/idle_walk_turn_1x.png 5 idle:0-7 walk:0-11 turn:0-8; c $O/kick_1x.png 5 kick:2-13,14-44/3
c $O/goose_1x.png 5 goose:1-16/3,17-24,26-46/2,48-59/3; c $O/pat_1x.png 5 pat:1-13/3,14-20,22-60/3; c $O/marbles_1x.png 5 marbles:1-68/2; c $O/fist_left_1x.png 5 guard:3-48/2; c $O/fist_struck_1x.png 5 pop:6-47/2
c $O/wall_falls_1x.png 5 fall:3-62/2; c $O/kick2_goose2_1x.png 5 kick2:0-24/2 goose2:2-40/3; c $O/pat2_1x.png 5 pat2:2-46/3
c $O/game_rock_1x.png 5 rock:2-59/2; c $O/game_scissors_1x.png 5 scissors:16-59/2; c $O/game_paper_1x.png 5 paper:16-59/2; c $O/sneeze_1x.png 5 sneeze:2-44/2
c $O/let_me_see_1x.png 5 see:2-76/3; c $O/ignored_1x.png 5 ignored:3-62/2; c $O/hides_1x.png 5 guard2:2-52/2; c $O/found_1x.png 5 found:3-44/2; c $O/death_1x.png 5 death:0-53/2
c $O/death_from_the_face_1x.png 5 death3:14-95/3
