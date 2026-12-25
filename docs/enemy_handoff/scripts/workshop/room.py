# keys of any kinds beside Straker over real rooms: python3 shots/room.py <out> <scale> <width> kind:clip.key,clip.key... [old/kind:...]   floor at one line, 1:1
import os,sys; sys.path.insert(0,'shots'); import audit as a, numpy as np, json
from PIL import Image, ImageDraw
out,s,W=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); B=[Image.open(f'shots/measure/back_{k}.png').convert('RGB') for k in (os.environ.get('BACK') or 'hall,library').split(',')]
OLD=None
def old():
    global OLD
    if OLD is None: OLD=json.load(open('../foes-base/assets/art.json'))['atlases']
    return OLD
def pic(at,n,root='.'):
    f=at['frames'][n]; key=root+at['src']
    if key not in a.S: a.S[key]=np.array(Image.open(root+'/assets/'+at['src']).convert('RGBA'))
    return Image.fromarray(a.S[key][f['y']:f['y']+f['h'],f['x']:f['x']+f['w']]),f['ox'],f['oy']
H=a.A['hero']; hero=pic(H,'idle_0')
cells=[]
for arg in sys.argv[4:]:
    k,_,cs=arg.partition(':'); o=k.startswith('old/'); k=k[4:] if o else k
    if o: at=next(x for n,x in old().items() if n.startswith('foe_') and k in (x.get('kinds') or {}))
    else: at=a.A['foe_rd_'+k]
    row=[('STRAKER',hero,0)]
    if not cs and not o:   # what it was, and what it is, facing the other way
        w=next((x for n,x in old().items() if n.startswith('foe_') and k in (x.get('kinds') or {})),None)
        if w: v=w['kinds'][k]; c=next(c for c in ('idle','walk','fly','move',*v) if isinstance(v.get(c),dict) and v[c].get('frames')); row.append(('WAS',pic(w,v[c]['frames'][0],'../foes-base'),0))
    if not cs:   # its chief keys by themselves: standing, a stride, each blow's held warning and its first live key, guard, hurt, lying dead
        C=at['kinds'][k]; q=[c+'.0' for c in C if c.startswith('idle')][:1]+[c+'.2' for c in('walk','move') if c in C][:1]
        for c,v in C.items():
            if not isinstance(v,dict) or c in('hurt','jolt','death','idle','walk') : continue
            L=sorted([int(i) for i in (v.get('hit') or {})]+[int(i) for i in (v.get('ev') or {})])
            if L and L[0]>0: q+=[f"{c}.{v['tell'][0] if v.get('tell') and len(v['tell'])>2 and v['tell'][2]>0 else L[0]-1}",f'{c}.{L[0]}']
            elif L: q+=[f'{c}.0']
        cs=','.join(q[:1]+[q[0]+'<']*bool(q)+q[1:]+[c for c in('guard.1','hurt.0','death.99') if c.split('.')[0] in C])
    for c in cs.split(','):
        flip=c.endswith('<'); c=c.rstrip('<'); n,_,i=c.partition('.'); v=at['kinds'][k].get(n)
        if not v: continue
        i=min(int(i or 0),len(v['frames'])-1); row.append((f'{n} {i}',pic(at,v['frames'][i],'../foes-base' if o else '.'),flip))
    cells.append((('OLD ' if o else '')+k,row))
lines=[];x=0;cur=[]
for name,row in cells:
    w=sum(p.width+7 for _,(p,_,_),_ in row)+10
    if x+w>W and cur: lines.append(cur); cur=[]; x=0
    cur.append((x,name,row)); x+=w
if cur: lines.append(cur)
hs=[]
for l in lines: hs.append((max(q[1][2] for _,_,r in l for q in r)+12, max(max(q[1][0].height-q[1][2] for _,_,r in l for q in r),0)+12))
Ht=sum((u+d)*len(B) for u,d in hs); im=Image.new('RGB',(W,Ht)); d=ImageDraw.Draw(im); y=0
for l,(u,dn) in zip(lines,hs):
    for b in B:
        h=u+dn; fl=112; top=fl-u
        im.paste((20,13,31),(0,y,W,y+h)); src=b.crop((0,max(0,top),min(W,1400),min(130,fl+dn))); im.paste(src,(0,y+max(0,-top)))
        for x0,name,row in l:
            x=x0+4
            for t,(p,ox,oy),flip in row:
                q=p.transpose(0) if flip else p; im.paste(q,(x,y+u-oy),q); d.text((x,y+u+1),t.split()[0][:6]+(t.split()[1] if ' ' in t else ''),fill=(232,224,240)); x+=p.width+7
            d.text((x0+4,y),name,fill=(247,213,100))
        y+=h
im.resize((W*s,Ht*s),0).save(out); print(W*s,Ht*s)
