# zoom.sh <out> <zoom> <x0,y0,x1,y1 in game px> clip:frame ... : a close look at a part
cd /home/user/vesperwrithe; export NODE_PATH="$(npm root -g)"; o=$1; z=$2; b=$3; shift 3; n=$#; node shots/cortege/look.mjs $o $z $n "$@" | tail -1; python3 - "$o" "$z" "$b" "$n" <<'P'
import sys
from PIL import Image
o,z,b,n=sys.argv[1],int(sys.argv[2]),[int(v) for v in sys.argv[3].split(',')],int(sys.argv[4]); i=Image.open(o); w=i.width//n; W=(b[2]-b[0])*z; O=Image.new('RGB',(W*n,(b[3]-b[1])*z))
for k in range(n): O.paste(i.crop((k*w+b[0]*z,b[1]*z,k*w+b[2]*z,b[3]*z)),(k*W,0))
O.save(o); print(i.size,O.size)
P
