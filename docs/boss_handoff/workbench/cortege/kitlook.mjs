// node shots/cortege/kitlook.mjs <out.raw prefix> <regex> : the loose pieces, painted with no bake
import { kit } from '../../tools/art/bosses/_cortege_kit.mjs'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [out, re = '.', z = '3', cols = '6'] = process.argv.slice(2), L = [], pk = { put: (n, I, ox, oy) => { if (new RegExp(re).test(n)) L.push([n, I, ox, oy]); }, atlas: {}, kinds: {} }; kit(pk);
fs.writeFileSync('/tmp/kit.raw', Buffer.concat(L.map(([, I]) => Buffer.from(I.d.buffer, I.d.byteOffset, I.d.byteLength)))); fs.writeFileSync('/tmp/kit.json', JSON.stringify(L.map(([n, I, x, y]) => [n, I.w, I.h, x, y])));
execFileSync('python3', ['-c', `import json
from PIL import Image,ImageDraw
N=json.load(open('/tmp/kit.json')); d=open('/tmp/kit.raw','rb').read(); w=max(n[1] for n in N); h=max(n[2] for n in N)+8; c=min(${cols},len(N)); r=-(-len(N)//c); o=Image.new('RGBA',(c*w,r*h),(52,48,78,255)); p=0
for i,(n,a,b,x,y) in enumerate(N): I=Image.frombytes('RGBA',(a,b),d[p:p+a*b*4]); p+=a*b*4; o.alpha_composite(I,(i%c*w,i//c*h+8))
o=o.resize((o.width*${z},o.height*${z}),0); g=ImageDraw.Draw(o)
for i,n in enumerate(N): g.text((i%c*w*${z}+3,i//c*h*${z}+1),n[0],fill='white')
o.convert('RGB').save('${out}'); print(o.size)`], { stdio: 'inherit' });
