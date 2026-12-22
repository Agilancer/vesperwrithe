// Lays the Gravewalker and the Mourner into the risen dead's sheet (tools/art/zombie.mjs, atlas `zombie`): the clips the
// engine's updateZombies plays (src/enemies.js), the moves src/foes.js technique() picks from, and the pieces src/fx.js
// throws. Their painters' pixels are left as painted (`_relief: false`: tools/art/foes/_relief.mjs does not engrave them).
import { bayer, hash, grid } from '../../../px.mjs';
import { Frame, blend, add } from '../../../rig.mjs';
import { stage } from '../_kit.mjs';
import { Z, BLOOD, steps } from './_dead.mjs';
import * as walker from './walker.mjs';
import * as mourner from './mourner.mjs';
export const DEAD = { walker, mourner };

const STATE = { death: { pierced: 1 }, death_nohead: { noHead: 1 }, death_noarm: { noNear: 1 } };
export function drawDead(kind, p, o = {}, name = 'pose', j = 0) {
  const M = DEAD[kind], F = M.paint(stage({ ...M.K, n: 7 }, { name, j }), { j }, p, o).F;
  if (o.dissolve) for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 3) * 0.4 < o.dissolve) F.img.px(x, y, 0);
  return F;
}
export function bakeDead(atlas, meta, techniques, preview, kind, CHUNKS) {
  const M = DEAD[kind], seen = new Map(), K = (meta[kind] = { _relief: false }), T = (techniques[kind] = { _relief: false }); let n = 0;
  const frame = (p, o, name, j, key) => { const id = JSON.stringify([p, o]); let hit = seen.get(id); if (!hit) { const F = drawDead(kind, p, o, name, j); key ??= `z_${kind}_${n++}`; atlas.add(key, F.img, { ox: F.ox, oy: F.oy }); hit = { key, F }; seen.set(id, hit); } preview.push({ img: hit.F.img, ox: hit.F.ox, oy: hit.F.oy, kind, anim: name }); return hit; };
  for (const [name, keys] of Object.entries(M.clips)) {
    const loop = M.meta.loops.includes(name), fr = name === 'walk' ? steps(keys, blend, 2) : keys, m = (K[name] = { frames: [], dur: fr.map((q) => q.dur), loop });
    if (fr.some((q) => q.adv)) m.adv = fr.map((q) => q.adv || 0);
    Object.assign(m, M.meta[name]); if (name.startsWith('death')) { m.spurt = []; Object.assign(m, M.meta.death); }
    fr.forEach((q, j) => { const { key, F } = frame(q.p, { ...STATE[name], ...q.o }, name, j); m.frames.push(key);
      if (m.spurt) { const g = F.g, s = name === 'death_noarm' ? g.armN.sh : name === 'death' ? g.at() : add(g.neck, g.u2, 1); m.spurt.push([Math.round(s[0]), Math.round(s[1]), +g.u2[0].toFixed(2), +g.u2[1].toFixed(2)]); } });
    if (m.adv) m.speed = +(m.adv.reduce((s, v) => s + v, 0) / m.dur.reduce((s, v) => s + v, 0)).toFixed(4);
  }
  for (const [name, t] of Object.entries(M.techs)) T[name] = { frames: t.frames.map((p, j) => frame(p, {}, name, j).key), dur: t.dur, hit: t.hit, loop: false };
  // the pieces
  const G = (K.gibs = {}), done = (F, name, i, at) => { F.finish({ selout: false }); const [ox, oy] = at ? at(F.img) : [F.ox, F.oy], key = `g_${kind}_${name}_${i}`; atlas.add(key, F.img, { ox, oy }); preview.push({ img: F.img, ox, oy, kind, anim: 'gibs' }); return key; };
  const lying = (img) => { const b = img.bounds(); return [b.x + (b.w >> 1), b.y + b.h]; }, mid = (img) => { const b = img.bounds(); return [b.x + (b.w >> 1), b.y + (b.h >> 1)]; };
  for (const name of ['arm', 'leg', 'torso']) { const at = (r, rest) => { const F = new Frame(80, 80, 40, 40), u = [Math.cos(r), Math.sin(r)], v = [-u[1], u[0]]; F.part((L) => M.gib[name](L, u, v, (a, b) => F.P([u[0] * a + v[0] * b, u[1] * a + v[1] * b]), rest)); return F; };
    const frames = []; for (let a = 0; a < 8; a++) frames.push(done(at((a / 8) * Math.PI * 2, false), name, a)); G[name] = { frames, rest: done(at(0, true), name, 'rest', lying) }; }
  { const frames = []; for (let a = 0; a < 8; a++) { const F = new Frame(44, 44, 22, 22); F.part((L) => M.gib.head(L, [22, 22], a * 45)); frames.push(done(F, 'head', a)); } const F = new Frame(44, 44, 22, 22); F.part((L) => M.gib.rest(L, [22, 26])); G.head = { frames, rest: done(F, 'head', 'rest', lying) }; }
  const cp = { ...M.gib.pal, X: BLOOD[3], Y: BLOOD[2], z: Z.rot[0], t: Z.bone[2], T: Z.bone[3], p: Z.gut[1], P: Z.gut[2], Q: Z.gut[3] };
  G.chunks = Object.entries(CHUNKS).map(([name, src]) => { const one = (i, flip, at) => { const im = grid(src[i], cp), F = new Frame(20, 20, 6, 6); F.part((L) => L.blit(im, 6, 6, { flip })); return [F, at]; };
    return { name, frames: [[0, false], [1, false], [0, true], [1, true]].map(([i, flip], k) => done(...one(i, flip).slice(0, 1), name, k, mid)), rest: done(one(2, false)[0], name, 'rest', lying) }; });
}
