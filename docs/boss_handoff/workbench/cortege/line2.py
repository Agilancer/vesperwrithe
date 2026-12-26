# the old one and the new on one ground line out of the baked atlases, 1x and 4x: python3 shots/cortege/line2.py <out prefix>
import json,sys
from PIL import Image
from math import *
D=json.load(open('assets/art.json'))['atlases']; ONE,TWO=D['boss_procession_19'],D['boss_procession_19_two']; I1=Image.open('assets/packs/boss_procession_19.png').convert('RGBA'); I2=Image.open('assets/packs/boss_procession_19_two.png').convert('RGBA')
def clip(D,k): return [v for v in D['kinds'].values()][0][k]
def fr(O,D,I,n,x,y):
    f=D['frames'][n]; O.alpha_composite(I.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])),(x-f['ox'],y-f['oy']))
def put(O,D,I,k,i,x,y):
    c=clip(D,k)
    for n in [c['frames'][i]]+((c.get('more') or [[]]*99)[i] or []): fr(O,D,I,n,x,y)
    return c
N1=Image.new('RGBA',(420,260)); X,Y=200,230; MEN=json.loads(sys.argv[2]) if len(sys.argv)>2 else [[2,-47,1],[1,4,1],[0,54,1],[3,-66,-1],[3,-18,-1],[3,32,-1]]
for t,f,r in sorted(MEN,key=lambda m:m[2]):
    if r<0: put(N1,ONE,I1,'m3hold',0,X+f,Y-3)
c=put(N1,ONE,I1,'bier3',0,X,Y)
for t,f,r in MEN:
    if r>0: put(N1,ONE,I1,'m%dhold'%t,0,X+f,Y)
h=c['hook'][0]
for k in range(5): N1.paste((20,13,31,255),(X+h[0]-2,Y+h[1]+k*5-1,X+h[0]+2,Y+h[1]+k*5+4)); N1.paste((255,228,154,255) if k%2==0 else (193,139,74,255),(X+h[0]-1,Y+h[1]+k*5,X+h[0]+1,Y+h[1]+k*5+3))
fr(N1,ONE,I1,'censer_0',X+h[0],Y+h[1]+36)
N2=Image.new('RGBA',(320,260)); put(N2,TWO,I2,'idle',0,150,230)
A=Image.open('assets/packs/foe_procession_19.png').convert('RGBA'); S=Image.open('shots/straker.png').convert('RGBA')
P=[S,A.crop((475,395,632,506)),A.crop((153,163,262,277)),N1,N2]; P=[p.crop(p.getbbox()) for p in P]
w=sum(p.width+14 for p in P)+10; h=max(p.height for p in P)+20; O=Image.new('RGBA',(w,h),(52,48,78,255)); x=8
for p in P: O.alpha_composite(p,(x,h-8-p.height)); x+=p.width+14
O=O.convert('RGB'); O.save(sys.argv[1]+'1.png'); O.resize((w*4,h*4),0).save(sys.argv[1]+'4.png'); print(O.size)
