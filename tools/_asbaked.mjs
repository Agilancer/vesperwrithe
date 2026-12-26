// The foes' sheets as the real bake makes them today (tools/bake_packs.mjs, finish and all), beside the ones the game ships. For the checks: a check that
// painted a sheet by itself missed whatever the bake does to it afterwards (the polish, the kinds remade into packs of their own, the engraving), and
// said "rebake" of sheets that were right.
//   asBaked('foe_wake') -> Map of pack name -> { now, shipped }, each { img, frames, kinds, lazy, src }
//   samePack(name, pack, keep) -> the faults: every clip and every picture of the kinds of that sheet which are still painted there must be the
//       same in both, pixel for pixel. A kind remade since lives in foe_rd_<kind>; the shipped sheet may still hold its old drawings
//       (one kind baked alone leaves its family's sheet as it is), and they are not looked at
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { bakePacks } from './bake_packs.mjs';
import { readPng } from './art/arealib/png.mjs';

export async function asBaked(filter) {
  const ship = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases, data = { atlases: {} }, out = fs.mkdtempSync(path.join(os.tmpdir(), 'asbaked-')), say = console.log, made = new Map();
  console.log = () => {};
  try { await bakePacks(data, out, filter); for (const [name, a] of Object.entries(data.atlases)) made.set(name, { now: { ...JSON.parse(JSON.stringify(a)), img: readPng(`${out}/${a.src}`) }, shipped: ship[name] && { ...ship[name], img: readPng('assets/' + ship[name].src) } }); }
  finally { console.log = say; fs.rmSync(out, { recursive: true, force: true }); }
  return made;
}
export function samePack(name, { now, shipped }) {
  const bad = [], S = JSON.stringify; if (!shipped) return [name + ' is not shipped: bake it']; let left = 0;
  for (const [id, clips] of Object.entries(now.kinds || {})) {
    if (S(clips) !== S((shipped.kinds || {})[id])) { bad.push(`${id}: its clips are not as baked`); continue; }
    for (const key of new Set(Object.values(clips || {}).flatMap((c) => (c && c.frames) || []))) { left++; const a = now.frames[key], b = shipped.frames[key]; if (!a || !b || a.w !== b.w || a.h !== b.h || a.ox !== b.ox || a.oy !== b.oy) { bad.push(key + ': its frame is not as baked'); continue; }
      let d = 0; for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) if ((now.img.get(a.x + x, a.y + y) >>> 0) !== (shipped.img.get(b.x + x, b.y + y) >>> 0)) d++; if (d) bad.push(`${key}: ${d} pixels are not as baked`); } }
  if (Object.keys(now.kinds || {}).length && !left) bad.push(name + ': no picture was compared'); return bad.map((q) => `rebake ${name}: ${q}`);
}
