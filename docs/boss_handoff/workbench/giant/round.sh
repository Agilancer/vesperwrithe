# bash shots/giant/round.sh <film dir> : every film with its boxes, the whole screens, the lines, the rooms: all a critic is shown
cd /home/user/vesperwrithe; export NODE_PATH="$(npm root -g)" PORT=8470; D=$1; C=shots/giant/cr
bash shots/mv.sh procession_39 $D 8470 "wake,idle,walk,turn,kick" "goose,pat,marbles" "guard,pop,fall" "kick2,goose2,pat2" | tail -1
bash shots/mv.sh procession_39 $D 8470 "rock,scissors" "paper,sneeze,ignored" "see,guard2,found" "death" | tail -1; bash shots/mv.sh procession_39 $D 8470 "death3" | tail -1
bash shots/giant/sheets.sh $D $C
node shots/giant/views.mjs $C/views_1.png 640 360 0 2 "kick:1:wait:20:110" "goose:1:snapHold:10:120" "guard:1:thumpHold:16:50" "wall:1:haul:62:150"
node shots/giant/views.mjs $C/views_2.png 640 360 0 2 "game:2:show:16:70" "sneeze:2:itch:70:120" "see:2:aloft:30:60" "guard:2:boo:8:140"
node shots/giant/views.mjs $C/phone.png 844 390 1 2 "kick:1:kickHold:4:110" "pat:2:patHold:20:20" "game:2:show:10:40" "see:2:aloft:30:60" "wall:1:haul:40:60" "sneeze:2:choo:9:120"
python3 shots/giant/line.py $C
python3 - <<'P'
from PIL import Image
a,b=[Image.open('shots/giant/r_%s.png'%n).convert('RGB') for n in ('old','new')]; print(a.size,b.size); o=Image.new('RGB',(a.width,a.height+b.height+8),(230,60,60)); o.paste(a,(0,0)); o.paste(b,(0,a.height+8)); o.save('shots/giant/cr/room_ba.png')
P
node shots/giant/kill.mjs "kick:hop:2 goose:chew:2 pat:lie:2 game:lose:2 sneeze:daze:2 see:aloft:2 see:lift:2 see:closeWind:2 guard:daze:2 guard:hid:2 kick:bootOn:2 see:held:2 pat:rise:2"
