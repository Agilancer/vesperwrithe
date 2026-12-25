import sys, json; from PIL import Image, ImageDraw
TY=sys.argv[1] if len(sys.argv)>1 else '/tmp/ty'
a=json.load(open(TY+'/a.json')); k=a['k']; w,h,n=a['w'],a['h'],a['n']; cols=min(n,max(1,2300//(w*k))); rows=(n+cols-1)//cols
W=Image.new('RGB',(cols*w*k,rows*h*k),(44,28,48)); d=ImageDraw.Draw(W); s=Image.open('shots/straker.png').convert('RGBA'); y=-a['y0']
for i in range(n):
    im=Image.open(f'{TY}/{i}.png').convert('RGBA'); bg=Image.new('RGBA',(w,h),(52,34,54,255)); (ImageDraw.Draw(bg).rectangle([0,y,w,h],fill=(94,66,72,255)) if y<h else 0)
    if y<h: bg.alpha_composite(s,(w-s.width-4,y-s.height))
    bg.alpha_composite(im); W.paste(bg.resize((w*k,h*k),0).convert('RGB'),((i%cols)*w*k,(i//cols)*h*k)); d.text(((i%cols)*w*k+4,(i//cols)*h*k+4),a['names'][i],fill=(255,255,255))
W.save(a['out']); print(W.size)
