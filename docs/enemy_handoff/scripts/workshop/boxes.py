# every striking clip key by key with its boxes: python3 shots/boxes.py <out> <scale> <width> kind ...   green the body, red the blow, cyan where a shot leaves, gold the origin
import sys, os; sys.path.insert(0,'shots'); import audit as a, re; BARE=os.environ.get('BARE')   # BARE=1: every clip, no boxes
from PIL import Image, ImageDraw
out,s,W=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); lines=[]
for k in sys.argv[4:]:
    k,_,only=k.partition(':'); only=only and only.split(',')
    at=a.A['foe_rd_'+k]; C=at['kinds'][k]
    for c,v in C.items():
        if not isinstance(v,dict) or not v.get('frames'): continue
        hit=v.get('hit') or {}; ev=v.get('ev') or {}
        if only and c not in only: continue
        if not BARE and not only and not(hit or ev or re.match('walk|move|run|hurt|death|guard',c)): continue
        fr=[a.frame(at,n) for n in v['frames']]; d=v['dur'] if isinstance(v['dur'],list) else [v['dur']]*len(fr); hb=[b for b in hit.values() if b and not isinstance(b[0],list)]
        L=max([f[1] for f in fr]+[-b[0] for b in hb])+2; R=max([f[0].shape[1]-f[1] for f in fr]+[b[0]+b[2] for b in hb])+2; U=max([f[2] for f in fr]+[-b[1] for b in hb])+8; D=max([f[0].shape[0]-f[2] for f in fr]+[b[1]+b[3] for b in hb]+[0])+10; cw=L+R; per=max(1,(W-4)//cw); rows=-(-len(fr)//per); H1=U+D; im=Image.new('RGB',(cw*min(per,len(fr))+4,H1*rows),(43,40,64)); dr=ImageDraw.Draw(im)
        for r in range(rows): dr.line([0,U+r*H1,im.width,U+r*H1],fill=(74,68,102))
        U0=U
        for i,f in enumerate(fr):
            U=U0+(i//per)*H1; x=(i%per)*cw+L; p=Image.fromarray(f[0]); im.paste(p,(x-f[1],U-f[2]),p); b=(v.get('body') or [None]*99)[i]
            if not BARE and b and b[2]>0 and c!='death': dr.rectangle([x+b[0],U+b[1],x+b[0]+b[2]-1,U+b[1]+b[3]-1],outline=(64,224,128))
            h=None if BARE else hit.get(str(i)); 
            for h in ([h] if h and not isinstance(h[0],list) else h or []): dr.rectangle([x+h[0],U+h[1],x+h[0]+h[2]-1,U+h[1]+h[3]-1],outline=(255,48,96))
            q=(v.get('pt') or {}).get(str(i))
            if not BARE and q and str(i) in ev: dr.line([x+q[0]-3,U+q[1],x+q[0]+3,U+q[1]],fill=(64,224,255)); dr.line([x+q[0],U+q[1]-3,x+q[0],U+q[1]+3],fill=(64,224,255))
            dr.line([x,U-1,x,U+2],fill=(247,213,100)); dr.text(((i%per)*cw+1,U+D-10),f'{i}:{d[i]}',fill=(170,160,190))
        t=v.get('tell'); dr.text((1,-1),f"{k} {c}"+(f" held {t[2]} at {t[0]}" if isinstance(t,list) and len(t)>2 and t[2] else f" warned {t}" if t else ''),fill=(247,213,100)); lines.append(im)
pg=[];x=y=h=0
for im in lines:
    if x+im.width>W and x: x=0; y+=h+2; h=0
    pg.append((x,y,im)); x+=im.width+4; h=max(h,im.height)
P=Image.new('RGB',(max(W,max(x+i.width for x,_,i in pg)),y+h),(24,20,36))
for x,y,i in pg: P.paste(i,(x,y))
P.resize((P.width*s,P.height*s),0).save(out); print(out,P.width*s,P.height*s)
