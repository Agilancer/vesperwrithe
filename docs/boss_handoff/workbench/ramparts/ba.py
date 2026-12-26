from PIL import Image, ImageDraw
D='shots/ramparts/'; SZ=dict(breath=(700,360),breath2=(700,360),leap=(600,360),roar=(600,360),intro=(600,360),deathair=(600,360),death=(600,330))
for n in 'stoop strafe choke loom hook settle stoop2 loom2'.split(): SZ[n]=(640,360)
C={}
def cell(k,n,i,b=None):
    w,h=(640,360) if k=='old0' else SZ.get(n,(560,330)); im=C.setdefault((k,n),Image.open(D+f'{k}/{n}.png').convert('RGB')); per=3 if w>560 else 4
    c=im.crop((i%per*w,i//per*h,i%per*w+w,i//per*h+h)); return c.crop(b) if b else c
def tag(d,x,y,t): d.rectangle((x,y,x+7*len(t)+8,y+16),fill='black'); d.text((x+4,y+3),t,fill='white')
if __name__=='__main__':
    z=4; w,h=1200,960; A=cell('old0','idle',3,(60,70,360,310)).resize((w,h),0); B=cell('new0','idle',3,(130,60,430,300)).resize((w,h),0)
    o=Image.new('RGB',(w*2+8,h+8+4*276),(14,10,20)); d=ImageDraw.Draw(o); o.paste(A,(0,0)); o.paste(B,(w+8,0)); tag(d,0,0,'BEFORE, 4x'); tag(d,w+8,0,'AFTER, 4x'); y=h+8
    rows=[('BEFORE, 1x',[('old0','swoop',10,0),('old0','breath',12,0),('old0','stamp',14,0),('old0','rain',12,0),('old0','grounded',8,0)]),('AFTER, 1x',[('new0','stoop',13,80),('new0','stoop',17,80),('new0','breath',22,150),('new0','strafe',50,20),('new0','loom',30,80)]),
      ('AFTER, 1x',[('new0','strike',11,40),('new0','rake',12,40),('new0','rake',14,40),('new0','tail',8,20),('new0','guard',3,40)]),('AFTER, 1x',[('new0','roar',12,60),('new0','leap',17,60),('new0','hook',29,80),('new0','hook',34,80),('new0','death',18,60)])]
    for lab,cs in rows:
        for j,(k,n,i,x) in enumerate(cs):
            W,H=(640,360) if k=='old0' else SZ.get(n,(560,330)); c=cell(k,n,i); x=min(x,W-476); o.paste(c.crop((x,H-270,x+476,H)),(j*482,y))
        tag(d,0,y,lab); y+=276
    o.save(D+'before_after_wyvern.png'); print(o.size)
