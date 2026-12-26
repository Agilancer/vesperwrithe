// keys straight off painters, for the gate: node shots/gate.mjs out.json kind:clip.key,...   writes PNGs and their feet
import fs from 'node:fs'; const [out, fam, ...args] = process.argv.slice(2), R = [];
for (const a of args) { const [k, l] = a.split(':'), W = l.split(',').map((q) => q.split('.')), K = (await import(`../tools/art/foes/redo/${fam}/${k}.mjs`)).bakeKind([...new Set(W.map((q) => q[0]))]).clips;
  for (const [c, i] of W) { const f = K[c].frames[+i || 0], b = f.img.bounds(), p = `shots/tmp/g_${k}_${c}_${+i || 0}.png`; f.img.crop(b.x, b.y, b.w, b.h).save(p); R.push({ k, c, i: +i || 0, p, ox: f.ox - b.x, oy: f.oy - b.y }); } }
fs.writeFileSync(out, JSON.stringify(R));
