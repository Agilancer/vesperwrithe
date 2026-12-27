from PIL import Image
S='/tmp'
A=Image.open('assets/packs/foe_procession_20.png').convert('RGBA'); o1=A.crop((0,0,150,170)); o2=A.crop((163,172,320,337)); o1=A.crop((453,0,606,170))
n=Image.open('/tmp/n1.png').convert('RGBA'); q=n.load()
for y in range(n.height):
    for x in range(n.width):
        if q[x,y][:3]==(52,48,78): q[x,y]=(0,0,0,0)
P=[o1.crop(o1.getbbox()),o2.crop(o2.getbbox()),n.crop(n.getbbox())]
w=sum(p.width+14 for p in P)+10; h=max(p.height for p in P)+14; O=Image.new('RGBA',(w,h),(52,48,78,255)); x=8
for p in P: O.alpha_composite(p,(x,h-6-p.height)); x+=p.width+14
O=O.convert('RGB'); O.save('shots/throne/line1.png'); O.resize((w*2,h*2),0).save('shots/throne/line2.png'); print(O.size)
