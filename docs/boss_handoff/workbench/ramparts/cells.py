# python3 shots/ramparts/cells.py <new0|new1> <film> <w,h> <i,i,i|a-b[:step]> <crop x0,y0,x1,y1|-> <cols> <zoom>  -> shots/ramparts/z_<film>.png
from PIL import Image; import sys
k,n,wh,ix,cr,cols,z=sys.argv[1:8]; w,h=map(int,wh.split(',')); cols=int(cols); z=int(z); I=[]
for p in ix.split(','):
    if '-' in p: a,b=p.split('-'); b,s=(b.split(':')+['1'])[:2]; I+=list(range(int(a),int(b)+1,int(s)))
    else: I.append(int(p))
im=Image.open(f'shots/ramparts/{k}/{n}.png').convert('RGB'); per=im.size[0]//w; C=[im.crop(((i%per)*w,(i//per)*h,(i%per)*w+w,(i//per)*h+h)) for i in I]
if cr!='-': C=[c.crop(tuple(map(int,cr.split(',')))) for c in C]
W,H=C[0].size; o=Image.new('RGB',(cols*(W*z+4),-(-len(C)//cols)*(H*z+4)),'white')
for i,c in enumerate(C): o.paste(c.resize((W*z,H*z),0),(i%cols*(W*z+4),i//cols*(H*z+4)))
o.save(f'shots/ramparts/z_{n}.png'); print(o.size)
