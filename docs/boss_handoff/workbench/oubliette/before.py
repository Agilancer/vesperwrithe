# the old Gaoler as he stands: one still at 3x, the room, and the picture of each move at 1x (numbers are the film's cells)
from PIL import Image, ImageDraw
D='shots/oubliette/'; W,H=640,360; C={}
def cell(n,i):
    im=C.setdefault(n,Image.open(D+f'old0/{n}.png').convert('RGB')); return im.crop((i%3*W,i//3*H,i%3*W+W,i//3*H+H))
def tag(d,x,y,t): d.rectangle((x,y,x+7*len(t)+8,y+15),fill='black'); d.text((x+4,y+2),t,fill='white')
big=cell('idle',2).crop((190,90,510,350)).resize((960,780),0); room=Image.open(D+'room.png').convert('RGB')
o=Image.new('RGB',(1920,780+8+3*300),(14,10,20)); d=ImageDraw.Draw(o); o.paste(big,(0,0)); o.paste(room.resize((960,300),0),(968,0)); tag(d,0,0,'the old Gaoler, 3x'); tag(d,968,0,'oubliette_91 lit, for the eye only (in play it is dark)')
for k,(n,i) in enumerate([('idle',2),('walk',6)]): o.paste(cell(n,i).crop((80,60,556,360)),(968+k*478,320)); tag(d,968+k*478,320,n+' (1x)')
P=[('flail',5),('flail',9),('hook',6),('hook',9),('cages',5),('cages',12),('grab',4),('grab',6),('smash',4),('vent',8),('death',8),('death',14)]
for k,(n,i) in enumerate(P): o.paste(cell(n,i).crop((80,64,560,360)),(k%4*480,788+k//4*300)); tag(d,k%4*480,788+k//4*300,f'{n} {i}')
o.save(D+'before.png'); print(o.size)
