cd /home/user/vesperwrithe; export NODE_PATH="$(npm root -g)" PORT=8470; node tools/bake_rooms.mjs aqueduct_2w 2>&1 | tail -3 | cut -c1-500 && node tools/overview.mjs aqueduct_2w shots/diver/r1.png 1 0 2>&1 | tail -1; python3 -c "
from PIL import Image
i=Image.open('shots/diver/r1.png').convert('RGB'); i.crop((0,0,640,400)).resize((1920,1200),0).save('shots/diver/r1z.png')"
