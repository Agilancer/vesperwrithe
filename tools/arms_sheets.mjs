// Contact sheets of the arms, for looking at them and for the critics:  node tools/arms_sheets.mjs <out dir> [which] [scale]
//   which: a kind (sword, colossal, flask ...), a weapon id, 'named' (the signature arms), 'oath' (the sworn blades in hand), 'new' (the second forging),
//          'aff:<affliction>' or 'all' (every kind, one sheet each). Default 'named'.
// Each cell: the weapon held level as the hero's swing carries it out, the same at the upright diagonal, its icon at 1:1,
// and for a thrown arm the frames it flies in. A <name>.json beside each sheet lists the cells (id, name, kind,
// affliction, art, x, y, w, h) so a caption can be laid on (the sheets carry no text: the game's font lives in the browser).
import fs from 'node:fs';
import { Img, C } from './art/px.mjs';
import { Frame } from './art/rig.mjs';
import { WEAPONS, TYPE_IDS } from '../src/arms.js';
import { weaponFrame, iconImg } from './art/packs/arms.mjs';
import { flyFrame, flyCount, flyBox } from './art/arms_parts.mjs';

const [out = '/tmp/out/arms', which = 'named', sc = '3'] = process.argv.slice(2), S = +sc;
fs.mkdirSync(out, { recursive: true });
const BG = C('#2b2840'), BG2 = C('#34314c');
const groups = which === 'all' ? TYPE_IDS.map((t) => [t, (w) => w.type === t]) : [[which.replace(':', '_'), which === 'named' ? (w) => w.sig && !w.oath : which === 'oath' ? (w) => !!w.oath : which === 'new' ? (w) => w.forged === 2 : which.startsWith('aff:') ? (w) => w.aff === which.slice(4) : WEAPONS[which] ? (w, id) => id === which : (w) => w.type === which]];
for (const [name, ok] of groups) {
  const ids = Object.keys(WEAPONS).filter((id) => ok(WEAPONS[id], id)); if (!ids.length) { console.log('no arms for', name); continue; }
  const cells = ids.map((id) => {
    const w = WEAPONS[id], held = w.anim === 'bow' ? weaponFrame(id, 0) : weaponFrame(id, 0), diag = weaponFrame(id, 5), ic = iconImg(id);
    const bh = held.img.bounds(), bd = diag.img.bounds(), fly = [];
    if (w.cls === 'throw' && !w.legacy) { const [fw, fh, fx, fy] = flyBox(w); for (let k = 0; k < flyCount(w); k++) { const F = new Frame(fw, fh, fx, fy); F.part((L) => flyFrame(L, w, [fx + 0.5, fy + 0.5], k)); F.finish({ selout: false }); const b = F.img.bounds(); if (b) fly.push(F.img.crop(b.x, b.y, b.w, b.h)); } }
    const H = held.img.crop(bh.x, bh.y, bh.w, bh.h), D = diag.img.crop(bd.x, bd.y, bd.w, bd.h);
    const flyW = fly.reduce((t, f) => t + f.w + 3, 0), w0 = Math.max(H.w + 24, D.w + 24 + Math.max(0, flyW - D.w), 70), h0 = H.h + D.h + 18;
    return { id, w, H, D, ic, fly, cw: w0, ch: Math.max(h0, 40) };
  });
  const cols = Math.max(1, Math.min(6, Math.floor(1400 / Math.max(...cells.map((c) => c.cw))))), cw = Math.max(...cells.map((c) => c.cw)), ch = Math.max(...cells.map((c) => c.ch)) + 12;
  const rows = Math.ceil(cells.length / cols), img = new Img(cols * cw, rows * ch), meta = [];
  cells.forEach((c, i) => {
    const x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch; img.rect(x0, y0, cw, ch, (i + Math.floor(i / cols)) % 2 ? BG2 : BG);
    img.blit(c.H, x0 + 4, y0 + 12); img.blit(c.D, x0 + 4, y0 + 16 + c.H.h); img.blit(c.ic, x0 + cw - 20, y0 + 12);
    let fx = x0 + 10 + c.D.w; for (const f of c.fly) { img.blit(f, fx, y0 + 16 + c.H.h + Math.max(0, (c.D.h - f.h) >> 1)); fx += f.w + 3; }
    meta.push({ id: c.id, name: c.w.name, kind: c.w.type, aff: c.w.aff || null, tech: c.w.tech || null, tier: c.w.tier, rare: !!c.w.rare, x: x0 * S, y: y0 * S, w: cw * S, h: ch * S });
  });
  const up = new Img(img.w * S, img.h * S); for (let y = 0; y < up.h; y++) for (let x = 0; x < up.w; x++) up.d[y * up.w + x] = img.d[Math.floor(y / S) * img.w + Math.floor(x / S)];
  up.save(`${out}/${name}.png`); fs.writeFileSync(`${out}/${name}.json`, JSON.stringify(meta));
  console.log(name, ids.length, 'arms ->', `${out}/${name}.png`);
}
