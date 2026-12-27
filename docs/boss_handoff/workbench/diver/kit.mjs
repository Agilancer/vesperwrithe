// node shots/diver/kit.mjs <prefix> <out.png> [zoom] : loose pieces of the kit whose names begin so, side by side
import { kit } from '../../tools/art/bosses/_diver_kit.mjs'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [pre, out, z = '4'] = process.argv.slice(2), P = []; kit({ put: (n, I) => { if (n.startsWith(pre)) P.push(I); } }); fs.writeFileSync('/tmp/dv_kit.raw', Buffer.concat(P.map((I) => Buffer.from(I.d.buffer, I.d.byteOffset, I.d.byteLength))));
execFileSync('python3', ['-c', `from PIL import Image
S=${JSON.stringify(P.map((I) => [I.w, I.h]))}; d=open('/tmp/dv_kit.raw','rb').read(); W=max(s[0] for s in S); H=max(s[1] for s in S); c=min(${process.argv[5] || 8},len(S)); o=Image.new('RGBA',(W*c,H*-(-len(S)//c)),(42,28,48,255)); p=0
for i,(w,h) in enumerate(S): o.alpha_composite(Image.frombytes('RGBA',(w,h),d[p:p+w*h*4]),(i%c*W,i//c*H)); p+=w*h*4
o.resize((o.width*${z},o.height*${z}),0).convert('RGB').save('${out}')`]);
