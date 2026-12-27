cd /home/user/vesperwrithe; export NODE_PATH="$(npm root -g)" PORT=8470; node tools/bake_rooms.mjs ramparts_7v 2>&1 | grep -iv "^$" | tail -5; node tools/overview.mjs ramparts_7v $1 1 0 | tail -1
python3 - $1 $2 <<'P'
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB'); W=Image.new('RGB',(1500,1500)); print(im.size)
W.paste(im.crop((10,80,510,250)).resize((1500,510),0),(0,0)); W.paste(im.crop((500,30,1000,250)).resize((1500,660),0),(0,515))
W.save(sys.argv[2])
P
