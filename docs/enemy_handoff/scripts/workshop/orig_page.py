# every key of a kind, clips wrapped into a page: python3 shots/orig_page.py <root> <out> <scale> <page width px> kind[:clip,clip] ...
import json,sys
from PIL import Image,ImageDraw
root,out,S,PW=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); AR=json.load(open(root+'/assets/art.json',encoding='utf8'))['atlases']; rows=[]
for a in sys.argv[5:]:
    k,_,cl=a.partition(':'); A=[x for n,x in AR.items() if not n.startswith('carnage') and k in (x.get('kinds') or {})][-1]; im=Image.open(root+'/assets/'+A['src']).convert('RGBA'); K=A['kinds'][k]; cur=[]; w=8; first=True
    for c in (cl.split(',') if cl else [c for c,v in K.items() if isinstance(v,dict) and v.get('frames')]):
        fs=[A['frames'][n] for n in K[c]['frames']]; t=sum(f['w']+6 for f in fs)
        if cur and (w+t)*S>PW: rows.append((im,cur)); cur=[]; w=8
        cur+=[((k+' ' if first else '')+c if i==0 else '',f) for i,f in enumerate(fs)]; w+=t; first=False
    rows.append((im,cur))
W=max(sum(f['w']+6 for _,f in F) for _,F in rows)+8; H=[max(f['oy'] for _,f in F)+max(max(f['h']-f['oy'],0) for _,f in F)+12 for _,F in rows]
o=Image.new('RGB',(W*S,sum(H)*S),(60,52,82)); d=ImageDraw.Draw(o); y=0
for (im,F),h in zip(rows,H):
    x=4; dn=max(max(f['h']-f['oy'],0) for _,f in F); g=y+h-dn-3; d.rectangle((0,g*S,W*S,g*S),fill=(110,100,140))
    for c,f in F:
        t=im.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])).resize((f['w']*S,f['h']*S),0); o.paste(t,(x*S,(g-f['oy'])*S),t)
        if c: d.text((x*S,y*S),c,fill=(240,230,200))
        x+=f['w']+6
    y+=h
o.save(out); print(o.size)
