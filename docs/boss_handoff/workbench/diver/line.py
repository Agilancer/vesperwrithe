# python3 shots/diver/line.py <look.mjs at 1x, 2 columns: idle:0 idle2:0> <still.mjs at 1x: "{}"> : the old lord, him, him after half his life, and Straker, on one ground line, at 1x and 3x -> line1.png, line3.png
import sys, json; from PIL import Image
BG=(52,48,78); a=json.load(open('assets/art.json'))['atlases']['foe_procession_38']; F=a['frames']; f=F['idle_0'] if 'idle_0' in F else F[next(n for n in F if 'idle' in n)]
old=Image.open('assets/packs/foe_procession_38.png').convert('RGBA').crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])); old=old.crop(old.getbbox())
def bbox(i):
    m=Image.new('L',i.size); m.putdata([0 if (p==BG or p==i.getpixel((1,i.height-6))) else 255 for p in i.getdata()]); return m.getbbox()
q=Image.open(sys.argv[1]).convert('RGB'); w=q.width//2; L=[]
for c in (0,1):
    i=q.crop((c*w,13,c*w+w,q.height)); g=next(y for y in range(i.height-1,0,-1) if i.getpixel((1,y))!=BG); i=i.crop((0,0,w,g)); L.append(i.crop(bbox(i)))
s=Image.open(sys.argv[2]).convert('RGB'); s=s.crop((s.width-44,0,s.width,s.height)); g=max(y for y in range(s.height) if any(s.getpixel((x,y))==(20,13,31) for x in range(44))); s=s.crop((0,0,44,g+1)); L.append(s.crop(bbox(s)))
H=max(i.height for i in L+[old])+14; W=sum(i.width+28 for i in L+[old])+4; o=Image.new('RGB',(W,H),BG); x=16; o.paste(old,(x,H-7-old.height),old); x+=old.width+28
for i in L: o.paste(i,(x,H-7-i.height)); x+=i.width+28
o.save('shots/diver/line1.png'); o.resize((o.width*3,o.height*3),0).save('shots/diver/line3.png'); print(o.size)
