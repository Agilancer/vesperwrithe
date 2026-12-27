from PIL import Image
A=Image.open('assets/packs/foe_procession_37.png').convert('RGBA')
# first frame: cut by empty columns/rows
w0,h0=A.size; a=A.crop((0,0,400,400)); al=a.split()[3]
import sys
def cols(im): 
    p=im.load(); return [any(p[x,y] for y in range(im.height)) for x in range(im.width)]
b=al.crop((0,0,400,150)); c=cols(b); x0=c.index(True); x1=x0
while x1<len(c) and c[x1]: x1+=1
d=al.crop((x0,0,x1,400)).rotate(90,expand=True); c=cols(d.transpose(Image.FLIP_LEFT_RIGHT)) if 0 else [any(al.crop((x0,y,x1,y+1)).getdata()) for y in range(400)]
y0=c.index(True); y1=y0
while y1<len(c) and c[y1]: y1+=1
o=A.crop((x0,y0,x1,y1)); print(o.size)
n=Image.open(sys.argv[1]).convert('RGBA'); q=n.load()
for y in range(n.height):
    for x in range(n.width):
        if q[x,y][:3]==(52,48,78): q[x,y]=(0,0,0,0)
P=[o,n.crop(n.getbbox())]
w=sum(p.width+14 for p in P)+10; h=max(p.height for p in P)+14; O=Image.new('RGBA',(w,h),(52,48,78,255)); x=8
for p in P: O.alpha_composite(p,(x,h-6-p.height)); x+=p.width+14
O=O.convert('RGB'); O.save('shots/bride/line1.png'); O.resize((w*4,h*4),0).save('shots/bride/line4.png'); print(O.size)
