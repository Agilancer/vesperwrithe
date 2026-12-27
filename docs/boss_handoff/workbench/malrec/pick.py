# pick.py <film.png> <out.png> <tick,tick,...> [cols] : frames of a film (5 ticks each unless EV), side by side
import sys,os
from PIL import Image
i=Image.open(sys.argv[1]); W,H=480,270; ev=int(os.environ.get('EV','5')); T=[int(t) for t in sys.argv[3].split(',')]; C=int(sys.argv[4]) if len(sys.argv)>4 else 3
R=(len(T)+C-1)//C; o=Image.new('RGB',(W*C,H*R))
for k,t in enumerate(T):
    n=t//ev-1; c,r=n%4,n//4; o.paste(i.crop((c*W,r*H,c*W+W,r*H+H)),((k%C)*W,(k//C)*H))
o.save(sys.argv[2])
