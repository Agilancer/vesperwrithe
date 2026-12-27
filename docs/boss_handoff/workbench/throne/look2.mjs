// node shots/throne/look2.mjs <out.png> <zoom> <cols> "clip:frame:heroFrame:dx:dy" ... : him in the seat, between the chair and its near side (dx dy off the seat's anchor; his own origin is his feet)
import { W, H, OX, OY } from '../../tools/art/bosses/_throne.mjs'; import { clips } from '../../tools/art/bosses/_throne_clips.mjs'; import { paintAll } from '../../tools/art/bosses/_figure.mjs'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [out, z = '3', cols = '4', ...L] = process.argv.slice(2), C0 = clips(), C = { ...C0.one, ...C0.two }, N = [], Q = [];
for (const s of L) { const [c, f, h, dx = 0, dy = 0] = s.split(':'), q = C[c]; N.push([`${c} ${f} ${h}`, h, +dx, +dy]); Q.push(q.p[+f], { ...q.p[+f], front: true }); }
const R = await paintAll(new URL('../../tools/art/bosses/_sitter.mjs', import.meta.url).href, Q); fs.writeFileSync('/tmp/look2.raw', Buffer.concat(R.map((r) => { const I = Object.values(r.layers)[0]; return Buffer.from(I.d.buffer, I.d.byteOffset, I.d.byteLength); }))); fs.writeFileSync('/tmp/look2.json', JSON.stringify(N.map((n, i) => [...n, R[i * 2].at.seat, R[i * 2].at.handN])));
execFileSync('python3', ['-c', `import json
from PIL import Image,ImageDraw
W,H,OX,OY=${W},${H},${OX},${OY}; N=json.load(open('/tmp/look2.json')); d=open('/tmp/look2.raw','rb').read(); P=[Image.frombytes('RGBA',(W,H),d[i*W*H*4:(i+1)*W*H*4]) for i in range(len(N)*2)]
a=json.load(open('assets/art.json'))['atlases']['hero']; S=Image.open('assets/'+a['src']).convert('RGBA'); O=[]
for i,(n,h,dx,dy,seat,hn) in enumerate(N):
  I=Image.new('RGBA',(W,H),(52,48,78,255)); I.alpha_composite(P[i*2])
  if h!='-':
    r=a['frames'][h]; print(n,seat,hn); I.alpha_composite(S.crop((r['x'],r['y'],r['x']+r['w'],r['y']+r['h'])),(int(OX+seat[0]+dx-r['ox']),int(OY+seat[1]+dy-r['oy'])))
  I.alpha_composite(P[i*2+1]); O.append(I)
x0,y0,x1,y1=OX-110,OY-190,OX+150,OY+6; w,h=x1-x0,y1-y0; c=min(${cols},len(O)); r=-(-len(O)//c); z=${z}; o=Image.new('RGBA',(c*w,r*h))
for i,p in enumerate(O): o.paste(p.crop((x0,y0,x1,y1)),(i%c*w,i//c*h))
o=o.resize((o.width*z,o.height*z),0); g=ImageDraw.Draw(o)
for i,n in enumerate(N): g.text((i%c*w*z+3,i//c*h*z+1),n[0],fill='white')
o.convert('RGB').save('${out}'); print(o.size)`], { stdio: 'inherit' }); process.exit(0);
