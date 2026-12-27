cd /home/user/vesperwrithe; export NODE_PATH="$(npm root -g)" PORT=8470; node tools/bake_rooms.mjs spire_9n 2>&1 | grep -i "fail\|warn\|error"; node tools/overview.mjs spire_9n $1 1 0 | tail -1
python3 - $1 $2 <<'P'
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB'); W=Image.new('RGB',(1500,1450))
W.paste(im.crop((36,150,200,260)).resize((656,440),0),(0,0)); W.paste(im.crop((424,150,588,260)).resize((656,440),0),(670,0))
W.paste(im.crop((694,150,858,260)).resize((656,440),0),(0,450)); W.paste(im.crop((1096,140,1228,290)).resize((528,600),0),(670,450))
W.paste(im.crop((200,300,424,400)).resize((896,400),0),(0,1050)); W.paste(im.crop((20,300,170,400)).resize((600,400),0),(900,1050))
W.save(sys.argv[2])
P
