// node shots/bride/still.mjs <out.png> <zoom> "{pose}" ... : poses painted with no bake, on four cores, Straker beside them
import { BASE as THRONE, W, H, OX, OY } from '../../tools/art/bosses/_bride.mjs'; import { paintAll } from '../../tools/art/bosses/_figure.mjs'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [out, z = '1', ...L] = process.argv.slice(2), Q = L.map((s) => ({ ...THRONE, ...(0, eval)('(' + s + ')') })), t0 = Date.now();
const f = fs.existsSync('tools/art/bosses/_sitter.mjs') ? '_bride' : '_bride', R = await paintAll(new URL(`../../tools/art/bosses/${f}.mjs`, import.meta.url).href, Q); fs.writeFileSync('/tmp/th.raw', Buffer.concat(R.map((r) => { const I = Object.values(r.layers)[0]; return Buffer.from(I.d.buffer, I.d.byteOffset, I.d.byteLength); })));
execFileSync('python3', ['-c', `from PIL import Image
W,H,OX,OY=${W},${H},${OX},${OY}; d=open('/tmp/th.raw','rb').read(); P=[Image.frombytes('RGBA',(W,H),d[i*W*H*4:(i+1)*W*H*4]) for i in range(${Q.length})]
s=Image.open('shots/straker.png').convert('RGBA'); s=s.crop(s.getbbox()); C=[]
for p in P: b=p.getbbox(); C.append(p.crop((b[0],b[1],b[2],OY+1)))
w=sum(c.width+12 for c in C)+s.width+16; h=max(c.height for c in C)+14; o=Image.new('RGBA',(w,h),(52,48,78,255)); x=6
for c in C: o.alpha_composite(c,(x,h-6-c.height)); x+=c.width+12
o.alpha_composite(s,(x,h-6-s.height)); o.resize((o.width*${z},o.height*${z}),0).convert('RGB').save('${out}'); print(o.size)`], { stdio: 'inherit' }); console.log(Date.now() - t0, 'ms'); process.exit(0);
