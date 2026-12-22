// The Sworn Arms (src/famkin.js): the weapons that fly at his shoulder as familiars, each painted from its own parts by the
// arms painter (tools/art/arms_parts.mjs) at every one of the hero's forty angles, rasterised fresh at each (never a bitmap
// turned), with no hand on the grip. The origin of every frame is the middle of the weapon, so it turns about its balance.
//
//   famarms   frames a_<id>_<angle> (angle: the index into ANGLES of tools/art/hero.mjs), icon_<id> (16 x 16)
//             meta { len: { id: grip to point in px } }
//
// Preview: node tools/art/packs/famarms.mjs [out.png] [scale]
import { Img, Atlas, sheet, C } from '../px.mjs';
import { Frame } from '../rig.mjs';
import { ANGLES } from '../hero.mjs';
import { drawArm } from '../arms_parts.mjs';
import { SWORN_IDS, armOf, armLen } from '../../../src/famkin.js';

export function armFrame(id, ai, k = 1) {
  const w = armOf(id), F = new Frame(200, 200, 100, 100), u = ANGLES[ai].u, n = [u[1], -u[0]], h = [F.ox + 0.5, F.oy + 0.5], q = Math.min(1, 0.5 + k * w.k * 0.62);
  F.part((L) => drawArm(L, w, h, u, n, k * w.k, k < 1 ? q : Math.max(1, Math.min(1.5, w.k))));   // (a blade scaled up to be seen flying is thickened with it, never left a hair's width)
  F.finish({ selout: false });
  const half = (armLen(id) * k) / 2;
  return { img: F.img, ox: Math.round(F.ox + u[0] * half), oy: Math.round(F.oy + u[1] * half) };
}
// the icon: the arm on the rising diagonal, made smaller part by part until it fits
function iconImg(id, cell = 16) {
  let k = 1, f = null;
  for (let pass = 0; pass < 5; pass++) { f = armFrame(id, 5, k); const b = f.img.bounds(); if (b.w <= cell && b.h <= cell) break; k *= Math.min(cell / b.w, cell / b.h) * 0.97; }
  const b = f.img.bounds(), img = new Img(cell, cell); img.blit(f.img.crop(b.x, b.y, b.w, b.h), Math.floor((cell - b.w) / 2), Math.floor((cell - b.h) / 2)); return img;
}
export function bakePack() {
  const atlas = new Atlas(1536), meta = { len: {} };   // (well inside the 2048 px a phone will take)
  for (const id of SWORN_IDS) {
    meta.len[id] = armLen(id);
    for (let ai = 0; ai < ANGLES.length; ai++) { const f = armFrame(id, ai); atlas.add(`a_${id}_${ai}`, f.img, { ox: f.ox, oy: f.oy }); }
    atlas.add(`icon_${id}`, iconImg(id), { ox: 0, oy: 0 });
  }
  return [{ name: 'famarms', atlas, meta }];
}

if (process.argv[1] && /packs[\\/]famarms\.mjs$/.test(process.argv[1])) {
  const out = process.argv[2] || '/tmp/out/famarms.png', sc = +(process.argv[3] || 2), cells = [];
  for (const id of SWORN_IDS) { for (const ai of [0, 3, 5, 8, 10, 15, 20, 25, 30, 35]) { const f = armFrame(id, ai); cells.push({ img: f.img, ox: f.ox, oy: f.oy }); } const ic = iconImg(id); cells.push({ img: ic, ox: 8, oy: 8 }); }
  sheet(cells, { cols: 11, cell: [84, 84], origin: [42, 42], bg: ['#14173a', '#321c30'] }).save(out, sc);
  console.log('famarms', SWORN_IDS.length, '->', out);
}
