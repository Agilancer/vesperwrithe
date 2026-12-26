# before and after, for the owner: the old Gaoler over the new one, move by move (numbers are the film's cells): python3 shots/oubliette/ba.py -> shots/oubliette/ba.png
import sys; sys.argv=['x','none']; exec(open('shots/oubliette/sheets.py').read())
def tag(d,x,y,t): d.rectangle((x,y,x+7*len(t)+8,y+15),fill='black'); d.text((x+4,y+2),t,fill='white')
def cut(k,n,i,x,w=480,h=300):
    c=cell(k,n,i); f=30 if k=='old0' else 60; return c.crop((x,c.height-h-(0 if k=='old0' else 30),x+w,c.height-(0 if k=='old0' else 30)))
R=[('OLD',[('old0','flail',9,80,'flail'),('old0','hook',6,80,'hook'),('old0','cages',12,80,'cages'),('old0','smash',4,80,'half his life')]),
   ('NEW',[('n0','flail',12,60,'flail'),('n0','hook',10,60,'hook'),('n0','cages',16,60,'cages'),('n0','smash',10,80,'half his life')]),
   ('NEW',[('n0','lock',22,80,'the lock-up (new)'),('n0','jam',28,80,'led onto his own head (new)'),('n0','guard',5,60,'his guard (new)'),('n0','furnace',12,80,'coals (new)')]),
   ('NEW',[('n0','grab',12,80,'the grab (tamed)'),('n0','snag',20,80,'the snag'),('n0','death',13,60,'the keys held out'),('n0','death',34,60,'and he stays')])]
o=Image.new('RGB',(1944,4*306),(14,10,20)); d=ImageDraw.Draw(o)
for r,(who,L) in enumerate(R):
    for c,(k,n,i,x,t) in enumerate(L): o.paste(cut(k,n,i,x),(c*486,r*306)); tag(d,c*486,r*306,f'{who}: {t}')
o.save(D+'ba.png'); print(o.size)
