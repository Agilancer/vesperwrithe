cd /home/user/vesperwrithe; node tools/bake_rooms.mjs mirrors_5o 2>&1 | tail -1; node tools/overview.mjs mirrors_5o shots/work/mal/r1.png 1 0 2>&1 | tail -1; python3 -c "
from PIL import Image
i=Image.open('/home/user/vesperwrithe/shots/work/mal/r1.png'); i.crop((1260,0,1920,400)).resize((1980,1200),0).save('/home/user/vesperwrithe/shots/work/mal/r1c.png')"
