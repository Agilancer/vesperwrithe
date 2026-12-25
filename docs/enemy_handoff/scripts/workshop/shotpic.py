# the missiles of kinds, frame by frame: python3 shots/shotpic.py <out> <scale> kind ...
import json,sys
from PIL import Image
A=json.load(open('assets/art.json'))['atlases']; k=int(sys.argv[2]); R=[]
for kind in sys.argv[3:]:
    a=A['foe_rd_'+kind]; F=a['frames']; p=a['src']; im=Image.open(p if p.startswith('assets') else 'assets/'+p).convert('RGBA'); R.append([im.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])).resize((f['w']*k,f['h']*k),0) for n,f in sorted(F.items()) if '_s_' in n])
W=max(sum(c.width+12 for c in r) for r in R)+12; H=sum(max(c.height for c in r)+12 for r in R)+12; o=Image.new('RGB',(W,H),(61,52,82)); y=12
for r in R:
    h=max(c.height for c in r); x=12
    for c in r: o.paste(c,(x,y+h-c.height),c); x+=c.width+12
    y+=h+12
o.save(sys.argv[1]); print(o.size)
