# the critics' sheets of the Gaoler: python3 shots/oubliette/sheets.py [group ...] -> shots/oubliette/cr/
from PIL import Image, ImageDraw
import sys, os, math
D='shots/oubliette/'; O=D+'cr/'; os.makedirs(O,exist_ok=True); C={}
WIDE=set('bite grab lock knock jam snag smash furnace cage2'.split()); 
def cell(k,n,i,b=None):
    w,h=(640,360) if k=='old0' else (640 if n in WIDE else 560,380); im=C.setdefault((k,n),Image.open(f'{D}{k}/{n}.png').convert('RGB')); per=3 if w>560 else 4
    x,y=i%per*w,i//per*h
    if y+h>im.height: raise SystemExit(f'{n} has no cell {i}')
    c=im.crop((x,y,x+w,y+h)); return c.crop(b) if b else c
def sheet(cells,z,cols,out,lab=None):
    W,H=cells[0].size; o=Image.new('RGB',(cols*(W*z+6),-(-len(cells)//cols)*(H*z+6)),'white'); d=ImageDraw.Draw(o)
    for i,c in enumerate(cells):
        X,Y=i%cols*(W*z+6),i//cols*(H*z+6); o.paste(c.resize((W*z,H*z),0),(X,Y))
        if lab: d.rectangle((X,Y,X+7*len(lab[i])+6,Y+13),fill='black'); d.text((X+3,Y+1),lab[i],fill='white')
    o.save(O+out); print(out,o.size)
def pick(n,ns,lab='',x=60,w=440,h=280,k='n0'):
    W,H=(640,360) if k=='old0' else (640 if n in WIDE else 560,380); return [(cell(k,n,i,(x,H-h,x+w,H)),f'{lab or n} {i}') for i in ns]
def strip(g,out,cols,z=1): c=[q for p in g for q in p]; sheet([a for a,_ in c],z,cols,out,[l for _,l in c])
A=sys.argv[1:]; on=lambda k: not A or k in A
if on('line'):
    strip([pick('idle',[3],'OLD',80,440,280,'old0'),pick('idleL',[2],'OLD, mirrored',100,440,280,'old0'),pick('idle',[3],'NEW',30),pick('idleL',[1],'NEW, mirrored',90)],'line_1x.png',2)
    strip([[(cell('old0','idle',3,(120,90,370,350)),'OLD 4x'),(cell('n0','idle',3,(50,130,300,380)),'NEW 4x'),(cell('n0','hook',5,(20,130,270,380)),'NEW 4x, the hook held'),(cell('n0','idle2',3,(50,130,300,380)),'NEW 4x, from half his life')]],'line_4x.png',2,4)
if on('walk'):
    strip([pick('walk',range(12),'walk (9 ticks)',20),pick('turn',range(8),'turn (3 ticks)',60)],'walk_turn_1x.png',4)
if on('blows'):
    strip([pick('flail',[0,2,4,6,8,10,12,14,16,17,18,19,20,22,24,27],'flail (4 ticks)',30,480,370)],'flail_1x.png',4)
    strip([pick('hook',[0,2,4,6,8,9,10,11,12,14,16,18,20,22],'hook (4 ticks)',30,480,270)],'hook_1x.png',4)
    strip([pick('grab',[0,3,6,7,8,9,10,11,12,13,14,15,16,17,18,20],'grab (4 ticks)',60,480,280)],'grab_1x.png',4)
    strip([pick('cages',[0,2,4,6,9,12,14,16,18,19,20,24],'cages (6 ticks)',40,480,370)],'cages_1x.png',4)
if on('lock'):
    strip([pick('lock',[0,2,5,9,13,17,20,21,22,23,24,26,28,30,32,34,36,38],'lock-up (8 ticks)',60,520,370)],'lock_1x.png',3)
    strip([pick('jam',[2,8,14,18,22,24,25,26,28,30,33,36,39,41,42,43,44,45],'led onto himself (7)',60,480,370)],'jam_1x.png',3)
    strip([pick('snag',[4,6,7,8,9,11,12,13,14,17,20,26,30,33,34,35,36,37],'the snag (6 ticks)',60,520,370)],'snag_1x.png',3)
    strip([pick('guard',[0,1,2,3,5,7],'guard (5 ticks)',30,440,280),pick('broken',[1,3,4,5,6,8],'guard broken (5)',30,440,280)],'guard_1x.png',4)
if on('big'):
    strip([pick('smash',[0,2,3,4,5,6,8,10,14,17,20,24],'half his life (4)',60,480,370)],'smash_1x.png',4)
    strip([pick('furnace',[0,2,4,6,7,9,10,12,14,16,18,20,22,24,26,28],'furnace (5 ticks)',60,480,250)],'furnace_1x.png',4)
    strip([pick('intro',[0,4,7,9,11,13,15,18],'woken (5 ticks)',30,440,280),pick('death',[0,2,3,4,6,8,10,13,14,15,17,20,28,34,40,56],'death (7 ticks)',30,440,280)],'wake_death_1x.png',4)
if on('box'):
    strip([pick('flail',[6,8,14,16,18,19],'flail',30,480,370,'m2'),pick('hook',[10,12],'hook',30,480,370,'m2'),pick('bite',[14],'hook bites',60,480,370,'m2'),pick('cages',[13,16,18],'cages',40,480,370,'m2'),pick('grab',[8,9],'grab',60,480,370,'m2'),pick('furnace',[12,16],'coals',60,480,370,'m2'),pick('walk',[2],'walk',30,480,370,'n0'),pick('jam',[28,42],'jam',60,480,370,'m2'),pick('snag',[18,22],'snag',60,480,370,'m2'),pick('smash',[8,12],'smash',60,480,370,'m2'),pick('guard',[5],'guard',30,480,370,'m2'),pick('lock',[26],'lock',60,480,370,'m2')],'boxes_1x.png',4)
if on('old'):
    strip([pick('flail',[2,5,8,9],'OLD flail',80,480,300,'old0'),pick('hook',[3,6,8,11],'OLD hook',80,480,300,'old0'),pick('cages',[2,5,8,12],'OLD cages',80,480,300,'old0'),pick('grab',[2,4,6,8],'OLD grab',80,480,300,'old0'),pick('death',[3,6,9,14],'OLD death',80,480,300,'old0')],'old_1x.png',4)
