# the old enemies over the new ones: python3 shots/ba.py <spec.json> <out.png> [scale]   (spec: { kind: [NAME, [[clip, key|share] ...old], [[clip, key, label?] ...new]] })
import sys
import json
from PIL import Image, ImageDraw, ImageFont
P=json.load(open(sys.argv[1]))
f=ImageFont.load_default(size=11)
def frames(root,k,L):
    AR=json.load(open(root+'/assets/art.json',encoding='utf8'))['atlases']; A=[x for n,x in AR.items() if not n.startswith('carnage') and k in (x.get('kinds') or {})][-1]; im=Image.open(root+'/assets/'+A['src']).convert('RGBA'); out=[]
    for e in L:
        ids=A['kinds'][k][e[0]]['frames']; i=e[1]; i=int(i*len(ids)) if isinstance(i,float) else i; q=A['frames'][ids[i]]; out.append((im.crop((q['x'],q['y'],q['x']+q['w'],q['y']+q['h'])),q['oy'],e[2] if len(e)>2 else ''))
    return out
rows=[]
for k,(name,old,new) in P.items(): rows+=[(name+'  BEFORE',frames(__import__('os').environ.get('OLD','../foes-base'),k,old)),(name+'  AFTER',frames('.',k,new))]
W=max(sum(i.width+9 for i,_,_ in r) for _,r in rows)+12; H=[max(o for _,o,_ in r)+20 for _,r in rows]; B=[max(max(i.height-o,0) for i,o,_ in r) for _,r in rows]; H=[h+b for h,b in zip(H,B)]; S=int(sys.argv[3]) if len(sys.argv)>3 else 2
im=Image.new('RGB',(W*S,sum(H)*S+6),(60,52,82)); d=ImageDraw.Draw(im); y=0
for (n,r),h,b in zip(rows,H,B):
    if 'BEFORE' in n and y: d.rectangle((0,y*S,W*S,y*S+1),fill=(120,112,150))
    d.text((8,y*S+4),n,fill=(240,230,200),font=ImageFont.load_default(size=16)); x=6; y+=h
    for g,oy,lab in r:
        q=g.resize((g.width*S,g.height*S),0); im.paste(q,(x*S,(y-3-b-oy)*S),q)
        if lab: d.text((x*S+4,(y-h)*S+4),lab,fill=(255,200,90),font=ImageFont.load_default(size=16))
        x+=g.width+9
im.save(sys.argv[2],optimize=True); print(im.size)
