cd /home/user/vesperwrithe/shots/malrec/f3; O=../cr3; c() { python3 ../cat.py "$@" > /dev/null; }
c $O/whirl_ducked_1x.png 4 ducked:20-71/2; c $O/king_duel_1x.png 4 duel:0-19,20-47/2; c $O/king_sea_1x.png 4 sea:44-95/2; c $O/king_curtain_1x.png 4 guard:16-107/3; c $O/king_curtain_out_1x.png 4 guard:76-107/1
c $O/man_moon_1x.png 4 guard2:4-60/2; c $O/man_moon_struck_1x.png 4 moonfall:20-60/2; c $O/man_bow_refused_1x.png 4 bow:0-40/2; c $O/man_head_1x.png 4 head:1-83/2; c $O/man_duet_1x.png 4 duet:2-92/3
python3 - <<'P'
from PIL import Image
S='/home/user/vesperwrithe/shots/'
i=Image.open(S+'work/mal/r1.png').convert('RGB'); i.crop((1260,0,1920,400)).resize((1980,1200),0).save(S+'malrec/cr3/room_3x.png')
def cells(n,L,crop,k):
    f=Image.open(S+f'malrec/f3/{n}.png').convert('RGB'); o=[]
    for c in L:
        x,y=(c%4)*480,(c//4)*270; o.append(f.crop((x+crop[0],y+crop[1],x+crop[2],y+crop[3])).resize(((crop[2]-crop[0])*k,(crop[3]-crop[1])*k),0))
    return o
A=cells('guard',[18,21,23,28],(150,90,330,270),4); W=Image.new('RGB',(1440,1440)); [W.paste(a,((i%2)*720,(i//2)*720)) for i,a in enumerate(A)]; W.save(S+'malrec/cr3/curtain_4x.png')
B=cells('sea',[50,60],(20,60,260,270),4); W=Image.new('RGB',(1920,840)); [W.paste(a,(i*960,0)) for i,a in enumerate(B)]; W.save(S+'malrec/cr3/swan_4x.png')
P
