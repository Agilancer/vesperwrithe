# the critics' sheets of the Hound: python3 shots/hound/sheets.py <film dir> <box dir> [group ...] -> shots/hound/cr/
from PIL import Image, ImageDraw
import sys
D='shots/hound/'; O=D+'cr/'; F,B=sys.argv[1:3]; C={}
WIDE=set('stickduck walk bounds fetch light break stick jam jamL bounds2'.split())
def cell(k,n,i,b=None):
    w=640 if n in WIDE else 480; h=300; im=C.setdefault((k,n),Image.open(f'{k}/{n}.png').convert('RGB')); per=1920//w; x,y=i%per*w,i//per*h
    if y+h>im.height: raise SystemExit(f'{n} has no cell {i}')
    c=im.crop((x,y,x+w,y+h)); return c.crop(b) if b else c
def sheet(cells,cols,out):
    W=max(c.width for c,_ in cells); H=max(c.height for c,_ in cells); o=Image.new('RGB',(cols*(W+6),-(-len(cells)//cols)*(H+6)),'white'); d=ImageDraw.Draw(o)
    for i,(c,l) in enumerate(cells):
        X,Y=i%cols*(W+6),i//cols*(H+6); o.paste(c,(X,Y)); d.rectangle((X,Y,X+7*len(l)+6,Y+13),fill='black'); d.text((X+3,Y+1),l,fill='white')
    o.save(O+out); print(out,o.size)
def pick(n,ns,lab='',x=0,w=0,k=None):
    W=640 if n in WIDE else 480; w=w or min(W-x,480); return [(cell(k or F,n,i,(x,34,x+w,300)),f'{lab or n} {i}') for i in ns]
def strip(g,out,cols=4): sheet([q for p in g for q in p],cols,out)
A=sys.argv[3:]; on=lambda k: not A or k in A
if on('walk'): strip([pick('walk',range(12),'walk (6 ticks)',60,560),pick('turn',[0,2,3,4,5,6,7,9],'turn (3)'),pick('idle2',[1,4],'from half his life')],'walk_turn_1x.png')
if on('bite'): strip([pick('bite',[0,2,4,6,7,8,9,10,11,12,14,18],'bite (4)'),pick('shake',[0,2,4,6,8,10,11,12,13,14,16,19],'shake (4)')],'bite_shake_1x.png')
if on('bounds'): strip([pick('bounds',[0,3,5,7,8,9,10,11,12,13,14,16,18,20,22,24,26,28],'bounds (6)',0,640),pick('bounds2',[8,10,12,14,16,18],'bounds late (6)',0,640)],'bounds_1x.png',3)
if on('toll'): strip([pick('toll',[0,2,4,7,10,13,16,18,20,22,24,26,28,30,34,38],'toll (4)')],'toll_1x.png')
if on('fetch'): strip([pick('fetch',[2,5,6,7,8,9,10,11,12,13,15,17,19,21,23,25,26,27,28,30,34,40,46,52,54,55,56,58],'fetch (6)',100,480)],'fetch_1x.png')
if on('light'): strip([pick('light',[0,2,4,6,8,10,11,12,13,14,16,18,20,22,24,26,28,32],'light (7)',0,640)],'light_1x.png',3)
if on('guard'): strip([pick('howl',[0,1,3,5,7,9,11,14],'howl (6)'),pick('curl',[0,1,2,4,7,10,13,15],'curl, his guard (6)'),pick('curlbroken',[1,4,7,8,9,10,12,15],'guard broken (5)')],'howl_guard_1x.png')
if on('break'): strip([pick('break',[0,2,3,4,5,6,7,8,9,10,11,12,14,16,18,19,20,21,22,23,24,28,34,37],'half his life (5)',0,640)],'break_1x.png',3)
if on('stick'): strip([pick('stick',[13,15,18,21,22,23,24,25,26,28,31,33,35,37,38,39,40,41,42,43,44,46,48,50,52,54,55],'steeple (5)',60,480)],'steeple_1x.png',4)
if on('jam'): strip([pick('jam',[7,9,12,15,16,17,18,19,22,26,32,36],'jam right (6)',0,640),pick('jamL',[7,9,12,14,15,16,17,20],'jam left (6)',0,640)],'jam_1x.png',3)
if on('crash'): strip([pick('crash',[0,1,2,3,6,9,11,12,13,14,15,17,19,21,22],'crash (4)'),pick('death',[0,3,5,7,8,9,10,12,14,17,22,26,29,35],'death (8)')],'crash_death_1x.png')
if on('box'): strip([pick(n,v,n,60 if n in WIDE else 0,480,B) for n,v in (('bite',[4,8,9,10]),('shake',[4,10,12,14]),('toll',[10,18,22]),('light',[8,12,16,20]),('bounds',[7,9,10,12,16]),('crash',[8,12,13,14]),('stick',[15,21,22,23,24]),('jam',[17,18]))],'boxes_1x.png')

if on('clear'): strip([pick('biteduck',[4,8,9,10,11,12],'he ducks the bite, unhelped (4)'),pick('tolljump',[14,16,17,18,19,20,21,23],'he jumps the bell, unhelped (4)'),pick('stickduck',[19,20,21,22,23,24],'the steeple, unhelped (5)',60,480)],'clear_1x.png')

if on('line'):
    old='shots/hound/old4'
    def oc(n,i,b): im=C.setdefault((old,n),Image.open(f'{old}/{n}.png').convert('RGB')); h=im.height; H=330 if n!='fight' or 1 else 300; x,y=i%4*480,i//4*H; return im.crop((x+b[0],y+b[1],x+b[2],y+b[3]))
    strip([[(oc('idle',1,(0,64,480,330)),'OLD'),(oc('idleL',1,(0,64,480,330)),'OLD, mirrored')],pick('idle',[1],'NEW'),pick('idleL',[1],'NEW, mirrored')],'line_1x.png',2)
    big=lambda im: im.resize((im.width*4,im.height*4),0)
    strip([[(big(oc('idle',1,(70,100,340,320))),'OLD 4x'),(big(cell(F,'idle',1,(60,40,330,290))),'NEW 4x')]],'line_4x.png',2)
    strip([[(oc('fight',i,(0,64,480,330)),f'OLD fight {i}') for i in (2,5,8,11,14,17,20,23,26,29,32,35)]],'old_1x.png',4)
if on('views'):
    v=[Image.open(f'shots/hound/{n}.png').convert('RGB') for n in ('v3','v4','v1','v0')]
    strip([list(zip(v,('NEW room, the lord at its left','NEW room, the lord in the middle','NEW room, from its left end','OLD room and OLD lord')))],'views_2x.png',2)
    strip([list(zip([Image.open(f'shots/hound/p{i}.png').convert('RGB') for i in (1,2,5,6,3,4)],('phone, he stands','phone, bite held','phone, the bell let down','phone, the light, before it burns','phone, bounding','phone, the steeple held high')))],'phone_2x.png',2)
