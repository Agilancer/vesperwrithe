# a few keys of each kind as it stands in the game: python docs/enemy_handoff/scripts/kinds_row.py <checkout> <out.png> <kind> ...
# <checkout> . is what stands now; ../foes-base (a worktree of e9c2786) is the original game
import json, sys
from PIL import Image, ImageDraw
root,out=sys.argv[1:3]; AR=json.load(open(root+'/assets/art.json',encoding='utf8'))['atlases']; rows=[]
for a in sys.argv[3:]:
    k=a.split(':')[0]; A=[x for n,x in AR.items() if not n.startswith('carnage') and k in (x.get('kinds') or {})]
    if not A: print('no',k); continue
    A=A[-1]; im=Image.open(root+'/assets/'+A['src']).convert('RGBA'); K=A['kinds'][k]; fr=A['frames']; cl=[c for c,v in K.items() if isinstance(v,dict) and v.get('frames')]; print(k,A['src'],{c:len(K[c]['frames']) for c in cl})
    F=[]
    for c in cl:
        ids=K[c]['frames']; pick=[0] if c in('idle','jump','land') else ([len(ids)-1] if c=='death' else [len(ids)//3, len(ids)*3//5])
        if c in ('walk','march','hurt'): pick=[len(ids)//2]
        F+= [(c,fr[ids[i]]) for i in pick]
    rows.append((k,im,F[:11]))
H=[max(f['oy'] for _,f in F)+16 for _,_,F in rows]; W=max(sum(f['w']+10 for _,f in F) for *_,F in rows)+10
S=Image.new('RGB',(W,sum(H)),(60,52,82)); d=ImageDraw.Draw(S); y=0
for (k,im,F),h in zip(rows,H):
    x=6; d.text((2,y),k,fill=(240,230,200)); y+=h
    for c,f in F:
        g=im.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])); S.paste(g,(x,y-4-f['oy']),g); x+=f['w']+10
S.resize((W*2,S.height*2),0).save(out); print(S.size)
