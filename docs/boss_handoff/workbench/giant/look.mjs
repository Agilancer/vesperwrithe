// node shots/giant/look.mjs <out.png> <zoom> <cols> "clip" | "clip:0,2" ... : poses painted with no bake, on four cores
import { W, H, OX, OY } from '../../tools/art/bosses/_giant.mjs'; import { clips } from '../../tools/art/bosses/_giant_clips.mjs'; import { paintAll } from '../../tools/art/bosses/_figure.mjs'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [out, z = '1', cols = '8', ...L] = process.argv.slice(2), C0 = clips(), C = { ...C0.one, ...Object.fromEntries(Object.entries(C0.two).map(([k, v]) => [C0.one[k] ? k + '2' : k, v])) }, N = [], Q = [], t0 = Date.now();
for (const s of L) { const [c, f] = s.split(':'), q = C[c]; if (!q) throw new Error('no ' + c); for (const i of f ? f.split(',').map(Number) : q.p.map((_, i) => i)) { N.push(`${c} ${i} (${q.d[i]})${(Object.entries(q.key).filter(([, v]) => v === i).map(([a]) => ' ' + a)[0] || '')}`); Q.push(q.p[i]); } }
const R = await paintAll(new URL('../../tools/art/bosses/_giant.mjs', import.meta.url).href, Q); fs.writeFileSync('/tmp/gtlook.raw', Buffer.concat(R.map((r) => { const I = r.layers.body, A = r.layers.arm; for (let k = 0; k < I.d.length; k++) if (!I.d[k]) I.d[k] = A.d[k]; return Buffer.from(I.d.buffer, I.d.byteOffset, I.d.byteLength); }))); fs.writeFileSync('/tmp/gtlook.json', JSON.stringify(N));
execFileSync('python3', ['-c', `import json
from PIL import Image,ImageDraw
W,H,OX,OY=${W},${H},${OX},${OY}; N=json.load(open('/tmp/gtlook.json')); d=open('/tmp/gtlook.raw','rb').read(); P=[Image.frombytes('RGBA',(W,H),d[i*W*H*4:(i+1)*W*H*4]) for i in range(len(N))]; B=[p.getbbox() for p in P]
x0=min(b[0] for b in B)-3; x1=max(b[2] for b in B)+3; y0=min(b[1] for b in B)-10; y1=max(OY+6,max(b[3] for b in B)+2); w,h=x1-x0,y1-y0; c=min(${cols},len(P)); r=-(-len(P)//c); z=${z}; o=Image.new('RGBA',(c*w,r*h),(52,48,78,255)); g=ImageDraw.Draw(o)
for i,p in enumerate(P): X,Y=i%c*w,i//c*h; g.line((X,Y+OY-y0,X+w,Y+OY-y0),fill=(96,92,120,255)); o.alpha_composite(p.crop((x0,y0,x1,y1)),(X,Y))
o=o.resize((o.width*z,o.height*z),0); g=ImageDraw.Draw(o)
for i,n in enumerate(N): g.text((i%c*w*z+3,i//c*h*z+1),n,fill='white')
o.convert('RGB').save('${out}'); print(o.size)`], { stdio: 'inherit' }); console.log(Q.length, 'in', Date.now() - t0, 'ms'); process.exit(0);
