# faces close to: python3 shots/faces.py out scale half kind:clip:key,key:x:y ...   (x:y = the middle of the face from the origin, y negative for up)
import sys; sys.path.insert(0,'shots')
import json
from PIL import Image
art=json.load(open('assets/art.json'))['atlases']
out,sc,hf=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); cells=[]
for q in sys.argv[4:]:
    k,c,ns,x,y=q.split(':'); a=art['foe_rd_'+k]; im=Image.open('assets/'+a['src']).convert('RGBA'); cl=a['kinds'][k][c]
    for n in ns.split(','):
        f=a['frames'][cl['frames'][int(n)]]; W=2*hf; t=Image.new('RGBA',(W,W),(58,48,78,255)); X=f['x']+f['ox']+int(x)-hf; Y=f['y']+f['oy']+int(y)-hf
        g=im.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])); t.alpha_composite(g,(max(0,f['x']-X),max(0,f['y']-Y)),(max(0,X-f['x']),max(0,Y-f['y']))); cells.append(t.resize((W*sc,W*sc),0))
per=max(1,1900//(2*hf*sc+6)); R=-(-len(cells)//per); S=Image.new('RGB',(per*(2*hf*sc+6),R*(2*hf*sc+6)))
for i,c in enumerate(cells): S.paste(c.convert('RGB'),((i%per)*(2*hf*sc+6),(i//per)*(2*hf*sc+6)))
S.save(out); print(S.size)
