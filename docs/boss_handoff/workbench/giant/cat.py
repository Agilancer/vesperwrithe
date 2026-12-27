import sys
from PIL import Image
# cat.py out cols name:a-b,... : picks frames (index from 0) of 400xCH film cells into a sheet
import os
CW=int(os.environ.get("CW","480")); CH=int(os.environ.get("CH","250")); o,c=sys.argv[1],int(sys.argv[2]); L=[]
for q in sys.argv[3:]:
    n,r=q.split(':'); i=Image.open(n+'.png').convert('RGB')
    for t in r.split(','):
        a,_,b=t.partition('-'); s=1
        if '/' in b: b,s=b.split('/'); s=int(s)
        for k in range(int(a),int(b or a)+1,s):
            NC=i.width//CW; x,y=(k%NC)*CW,(k//NC)*CH
            if y<i.height: L.append(i.crop((x,y,x+CW,y+CH)))
W=Image.new('RGB',(CW*c,CH*((len(L)+c-1)//c)))
for k,p in enumerate(L): W.paste(p,((k%c)*CW,(k//c)*CH))
W.save(o); print(len(L),W.size)
