# python3 shots/hound/many.py <out> <zoom> <cols> "@clip:i" ... : several poses cut close, side by side
import sys,subprocess,concurrent.futures as cf
from PIL import Image
out,z,cols,L=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4:]
src=open('shots/hound/one.mjs').read()
def one(q):
    i,s=q; p=f'/tmp/hm{i}.png'; f=f'shots/hound/_o{i}.mjs'; open(f,'w').write(src.replace('/tmp/one.raw',f'/tmp/one{i}.raw')); r=subprocess.run(['node',f,p,s],capture_output=True,text=True)
    if r.returncode: print(s,r.stderr[-300:])
    return Image.open(p).convert('RGBA')
with cf.ThreadPoolExecutor(4) as e: P=list(e.map(one,enumerate(L)))
W=max(p.width for p in P);H=max(p.height for p in P); O=Image.new('RGBA',(cols*(W+6)*z,-(-len(P)//cols)*(H+6)*z),(60,64,110,255))
for i,p in enumerate(P): q=p.resize((p.width*z,p.height*z),0); O.alpha_composite(q,(i%cols*(W+6)*z,(i//cols*(H+6)+H-p.height)*z))
O.convert('RGB').save(out); print(O.size)
