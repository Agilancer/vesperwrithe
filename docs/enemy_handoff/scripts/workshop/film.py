import json,sys
from PIL import Image,ImageDraw
C=json.load(open('shots/tmp/film_'+sys.argv[2]+'.json')); W,H=300,(300 if max(abs(r['y']-r['py']) for _,r in C)>50 else 220); n=6; rows=(len(C)+n-1)//n; o=Image.new('RGB',(W*n,(H+14)*rows)); d=ImageDraw.Draw(o)
for i,(f,r) in enumerate(C):
    im=Image.open(f).convert('RGB'); k=2; mx,my=(r['x']+r['px'])/2*k,(r['y']+r['py'])/2*k-40; x0=int(max(0,min(im.width-W,mx-W/2))); y0=int(max(0,min(im.height-H,my-H/2))); x,y=(i%n)*W,(i//n)*(H+14); o.paste(im.crop((x0,y0,x0+W,y0+H)),(x,y+14)); d.text((x+3,y+1),f"{r['n']} {r['s']} {r.get('tm','')}",fill=(255,230,150))
o.save(sys.argv[1]); print(o.size)
