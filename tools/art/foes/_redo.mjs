// A kind of an old family remade from scratch: tools/art/foes/redo/<family>/<kind>.mjs paints every clip of that one
// kind itself, into a pack of its own (foe_rd_<kind>, loaded when the kind is first met), and what the family's own
// painter made for it is taken out of the family's sheet.
//   export function bakeKind() -> { clips: { idle: { frames: [Frame | { img, ox, oy }], dur: [..] | n, loop, ...anything
//       its own controller reads (ev, pt, hit, cl, fl) }, ... }, shots: { name: [frames] } }
// Its frames are named rd_<kind>_<clip>_<i>, its missiles rd_<kind>_s_<name>_<i>; its controller is src/foes/redo/<kind>.js.
// Called by tools/bake_packs.mjs for every foe family, after the family's polish (a remade kind is left as painted).
import fs from 'node:fs';
import * as palette from '../palette.mjs';
import { Atlas, C } from '../px.mjs';

const colors = new Set(); (function add(o) { if (typeof o === 'number') colors.add(o); else if (o && typeof o === 'object') Object.values(o).forEach(add); })(palette);
// the folk's heads (folk/heads.mjs) have an eye white and a tooth of their own, off the ramps: here they are the nearest master colour, never ink (a face lost its eye to that)
const FACE = new Map([[C('#f4f0ff'), palette.ARMS.silver[4]], [C('#f2e6d0'), palette.FOES_BEASTS.eye[3]]]);
export const redoKinds = (family) => { const d = new URL(`./redo/${family}/`, import.meta.url); return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).map((f) => f.slice(0, -4)) : []; };
// `pick`: the kinds to paint, when not the whole family
export async function applyRedo(r, family, only, pick) {
  const done = [];
  for (const kind of redoKinds(family)) {
    if (pick && !pick.includes(kind)) continue;
    let out; try { out = await (await import(new URL(`./redo/${family}/${kind}.mjs`, import.meta.url))).bakeKind(); }
    catch (e) { if (only === kind) throw e; console.warn(`  redo ${kind} did not bake (${e.message.split('\n')[0]}): the family's own art stands for it`); continue; }
    // what only this kind used of the family's sheet goes
    const mine = new Set(), others = new Set();
    for (const [k, clips] of Object.entries(r.meta.kinds)) for (const c of Object.values(clips || {})) for (const n of (c && c.frames) || []) (k === kind ? mine : others).add(n);
    r.atlas.items = r.atlas.items.filter((it) => !mine.has(it.name) || others.has(it.name));
    const clean = (img) => { for (let i = 0; i < img.d.length; i++) if (img.d[i] && !colors.has(img.d[i])) img.d[i] = FACE.get(img.d[i]) || palette.INK; return img; };
    const own = new Atlas(1536), put = (name, f) => { const img = f.img.d ? f.img : f.img.img; if (!img.bounds()) throw new Error(`${kind} ${name}: an empty frame`); own.add(name, clean(img), { ox: f.ox, oy: f.oy }); return name; };
    const kinds = { _relief: false };
    for (const [name, c] of Object.entries(out.clips)) { const { frames, dur, ...rest } = c; kinds[name] = { frames: frames.map((f, i) => put(`rd_${kind}_${name}_${i}`, f)), dur: Array.isArray(dur) ? dur : frames.map(() => dur), loop: !!c.loop, ...rest }; }
    for (const [name, fr] of Object.entries(out.shots || {})) fr.forEach((f, i) => put(`rd_${kind}_s_${name}_${i}`, f));
    delete r.meta.kinds[kind]; done.push({ kind, name: 'foe_rd_' + kind, atlas: own, meta: { kinds: { [kind]: kinds } } });
  }
  return done;
}
