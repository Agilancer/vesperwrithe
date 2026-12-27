// node shots/giant/faces.mjs <out.png> <zoom> <cols> <set: FACES|EYES|PEEPS|HANG|BACK> [names,...]
import * as G from '../../tools/art/bosses/_giant_face.mjs'; import { paintAll } from '../../tools/art/bosses/_figure.mjs'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [out, z, cols, set, nm] = process.argv.slice(2), t = Date.now(), S = set === 'HANG' ? Object.fromEntries(G.HANG.map((p, i) => ['hang' + i, p])) : set === 'BACK' ? { back: G.BACK } : G[set], N = nm ? nm.split(',') : Object.keys(S), R = await paintAll(new URL('../../tools/art/bosses/_giant_face.mjs', import.meta.url).href, N.map((n) => S[n]));
fs.writeFileSync('/tmp/gff.raw', Buffer.concat(R.map((r) => { const I = r.layers.body; return Buffer.from(I.d.buffer, I.d.byteOffset, I.d.byteLength); })));
execFileSync('python3', ['-c', `from PIL import Image,ImageDraw
W,H=${G.W},${G.H}; N='${N.join(',')}'.split(','); d=open('/tmp/gff.raw','rb').read(); P=[Image.frombytes('RGBA',(W,H),d[i*W*H*4:(i+1)*W*H*4]) for i in range(len(N))]; B=[p.getbbox() for p in P]
x0=min(b[0] for b in B)-2; x1=max(b[2] for b in B)+2; y0=min(b[1] for b in B)-10; y1=max(b[3] for b in B)+2; w,h=x1-x0,y1-y0; c=min(${cols},len(P)); r=-(-len(P)//c); o=Image.new('RGBA',(c*w,r*h),(31,22,39,255))
for i,p in enumerate(P): o.alpha_composite(p.crop((x0,y0,x1,y1)),(i%c*w,i//c*h))
o=o.resize((o.width*${z},o.height*${z}),0); g=ImageDraw.Draw(o)
for i,n in enumerate(N): g.text((i%c*w*${z}+3,i//c*h*${z}+1),n,fill='white')
o.convert('RGB').save('${out}'); print(o.size)`], { stdio: 'inherit' }); console.log(Date.now() - t, 'ms'); process.exit(0);
