from PIL import Image, ImageDraw
import sys, os
sys.path.insert(0,'shots/ramparts'); import ba
D='shots/ramparts/'; O=D+'cr/'; os.makedirs(O,exist_ok=True)
def sheet(cells,z,cols,out,lab=None):
    W,H=cells[0].size; o=Image.new('RGB',(cols*(W*z+6),-(-len(cells)//cols)*(H*z+6)),'white'); d=ImageDraw.Draw(o)
    for i,c in enumerate(cells):
        X,Y=i%cols*(W*z+6),i//cols*(H*z+6); o.paste(c.resize((W*z,H*z),0),(X,Y))
        if lab: d.rectangle((X,Y,X+7*len(lab[i])+6,Y+13),fill='black'); d.text((X+3,Y+1),lab[i],fill='white')
    o.save(O+out); print(out,o.size)
# pick(film, cells, label, x0, width, height kept above the foot of the cell)
def pick(n,ns,lab='',x=60,w=460,h=290,k='new0'):
    W,H=(640,360) if k=='old0' else ba.SZ.get(n,(560,330)); h=min(h,H); return [(ba.cell(k,n,i,(x,H-h,x+w,H)),f'{lab or n} {i}') for i in ns]
def strip(g,out,cols,z=1): C=[c for q in g for c in q]; sheet([c for c,_ in C],z,cols,out,[l for _,l in C])
A=sys.argv[1:]; on=lambda k: not A or k in A
if on('line'):
    strip([pick('idle',[3],'OLD, left of Straker',60,500,300,'old0'),pick('idleL',[2],'OLD, mirrored',80,500,300,'old0'),pick('idle',[3],'NEW, left of Straker',30,500,300),pick('idleL',[1],'NEW, mirrored',30,500,300)],'line_1x.png',2)
    c=[(ba.cell('old0','idle',3,(100,80,360,310)),'OLD 4x'),(ba.cell('new0','idle',3,(170,70,430,300)),'NEW 4x, fore'),(ba.cell('new0','idle',3,(20,100,280,330)),'NEW 4x, hind'),(ba.cell('new0','stoop',19,(120,60,380,290)),'NEW 4x, in the stoop')]; strip([c],'line_4x.png',2,4)
    c=[(ba.cell('new0','loom',25,(170,70,430,300)),'NEW 4x, over the wall'),(ba.cell('new0','loom',34,(170,70,430,300)),'NEW 4x, its fire'),(ba.cell('new0','hook',30,(120,60,380,290)),'NEW 4x, a hook struck'),(ba.cell('new0','stoop',22,(150,80,410,310)),'NEW 4x, talons fast')]; strip([c],'front_4x.png',2,4)
if on('ground'):
    strip([pick('walk',range(16),'walk (6 ticks)',20,480,250),pick('turn',range(8),'turn (4)',20,480,250)],'walk_turn_1x.png',4)
    strip([pick('strike',[0,2,4,6,8,10,11,12,13,14,17,20],'beak (3 ticks)',20,480,250)],'beak_1x.png',4)
    strip([pick('rake',[0,3,6,9,13,14,15,17,18,19,20,21,22,23,24,26],'hook (3 ticks)',20,480,300)],'hook_1x.png',4)
    strip([pick('tail',[0,2,4,7,9,10,11,12,14,16,18,21],'tail (3 ticks)',20,480,280)],'tail_1x.png',4)
    strip([pick('guard',[0,1,2,3,4,5,6,7],'wing screen',20,480,280)],'guard_1x.png',4)
if on('air'):
    strip([pick('leap',[0,2,4,6,8,10,12,14],'up (5 ticks)',0,480,330),pick('settle',[4,6,8,9,10,11,12,14],'down (5)',0,480,330)],'up_down_1x.png',4)
    strip([pick('stoop',[4,10,14,15,16,17,18,19,20,21,22,23,25,27,29,32],'stoop (4 ticks)',20,480,330)],'stoop_1x.png',4)
    strip([pick('stoop2',[8,12,14,16,18,20,22,24,26,28,32,38,42,46,48,52],'stoop, late (5)',60,480,330)],'stoop_late_1x.png',4)
    strip([pick('breath',[4,8,12,16,18,20,22,24,27,30,33,37],'breath (5 ticks)',100,480,330)],'breath_1x.png',4)
    strip([pick('strafe',[8,14,20,23,26,29,32,35,37,40,43,46,49,52,55,58],'strafe (6 ticks)',0,480,330)],'strafe_1x.png',4)
    strip([pick('choke',[20,24,25,26,27,28,29,30,31,32,33,35,40,46],'throat struck (5)',160,480,330)],'choke_1x.png',4)
    strip([pick('loom',[8,14,19,21,23,24,25,27,28,29,30,31,33,35,37,41],'over the wall (6)',60,480,300)],'loom_1x.png',4)
    strip([pick('hook',[23,26,28,29,30,31,32,33,34,35,36,37,40,44],'a hook struck (6)',60,480,300)],'loom_struck_1x.png',4)
if on('big'):
    strip([pick('intro',[0,3,6,9,12,15,17,20],'asleep and woken (6)',20,480,330),pick('roar',[2,4,6,8,10,12,14,18],'half its life (5)',20,480,330)],'wake_roar_1x.png',4)
    strip([pick('death',[0,4,5,6,7,8,12,24],'death on the stones',20,480,280)],'death_1x.png',4); strip([pick('deathair',[4,5,6,7,8,9,10,11,12,14,24,38],'death in the air',20,480,330)],'death_air_1x.png',4)
if on('box'):
    strip([pick('strike',[11,12,13,15],'beak',60,480,250,'new1'),pick('rake',[14,15,19,21],'hook',60,480,250,'new1'),pick('tail',[10,11],'tail',20,480,250,'new1'),pick('stoop',[16,17,18,19],'stoop',60,480,250,'new1'),pick('breath',[20,24],'breath',100,480,250,'new1'),pick('loom',[23,31,33,36],'over the wall',60,480,300,'new1'),pick('strafe',[33,36,39,43],'strafe',60,480,250,'new1')],'boxes_1x.png',4)
if on('view'):
    L=['idle_30','strike_28','rake_40','tail_32','stoop_50','stoop_66','breath_110','strafe_240','loom_130','loom_170','roar_70','guard_20']
    sheet([Image.open(f'{D}D_{n}.png').convert('RGB').resize((640,360),0) for n in L],1,3,'views_1x.png',['640x360 view: '+n.split('_')[0] for n in L]); sheet([Image.open(f'{D}P_{n}.png').convert('RGB').resize((422,195),0) for n in L],2,2,'phone_2x.png',['phone: '+n.split('_')[0] for n in L])
if on('old'):
    strip([pick('swoop',[2,5,8,11],'OLD swoop',20,480,300,'old0'),pick('breath',[2,5,8,11],'OLD breath',20,480,300,'old0'),pick('stamp',[2,4,6,8],'OLD stamp',20,480,300,'old0'),pick('strafe',[2,5,8,11],'OLD strafe',20,480,300,'old0'),pick('death',[2,5,8,11],'OLD death',20,480,300,'old0')],'old_1x.png',4)
