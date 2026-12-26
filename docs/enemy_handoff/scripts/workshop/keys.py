# chosen keys off painters, in rows: python3 shots/keys.py out.png scale family kind:clip.key,... kind:...     (a kind to a row, drawn side by side on several cores)
import json,sys,subprocess
from PIL import Image,ImageDraw
out,S,fam,*ks=sys.argv[1:]; S=int(S); J=[(k,f'/tmp/keys_{i}.json') for i,k in enumerate(ks)]; P=[subprocess.Popen(['node','shots/gate.mjs',j,fam,k]) for k,j in J]
for p in P:
    if p.wait(): sys.exit('a painter failed')
rows=[]
for k,j in J:
    r=[]
    for q in json.load(open(j)): im=Image.open(q['p']).convert('RGBA'); r.append((im,q['oy']))
    rows.append(r)
W=max(sum(i.width+8 for i,_ in r) for r in rows); H=[max(o for _,o in r)+max(i.height-o for i,o in r)+8 for r in rows]; o=Image.new('RGB',(W*S,sum(H)*S),(70,60,92)); d=ImageDraw.Draw(o); y=0
for r,h in zip(rows,H):
    f=max(q for _,q in r)+4; x=3; d.line([(0,(y+f)*S),(W*S,(y+f)*S)],fill=(110,98,140))
    for i,q in r: z=i.resize((i.width*S,i.height*S),0); o.paste(z,(x*S,(y+f-q)*S),z); x+=i.width+8
    y+=h
o.save(out); print(o.size)
