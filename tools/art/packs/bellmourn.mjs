// Bellmourn's folk: two lazy atlases.
//   folk_smith: Homunculus's clips (tools/art/folk_smith_clips.mjs), each frame with its anchors (the scarf's knot,
//     the tongs' jaws, the bar, the hammer's head), plus the yard's moving things: the hammer at rest on the anvil, the
//     bellows in three breaths, and the steam: puffs of four sizes, each fading in four steps of a 2 x 2 block dither.
//   folk_town: the other townsfolk (tools/art/folk_people.mjs), idle / gesture / talk / walk.
// Frames are <who>_<clip>_<i>; the meta lists every clip's frames, ticks, events and loop. Identical frames are kept once.
// A clip in which one of them takes another off his feet lists `lift`, a frame at a time: how many px he is off the floor.
//
// Preview: node tools/art/packs/bellmourn.mjs out.png  (a contact sheet of every frame)
import { Img, Atlas, C, clamp, hash } from '../px.mjs';
import { frameOf } from '../folk/body.mjs';
import { SMITH, hammer } from '../folk_smith.mjs';
import { CLIPS } from '../folk_smith_clips.mjs';
import { PEOPLE } from '../folk_people.mjs';
import { ENV as E, HERO as H } from '../palette.mjs';

export function bakeWho(atlas, id, spec, clips, size) {
  const seen = new Map(), out = {};
  for (const [cn, cl] of Object.entries(clips)) {
    const names = [], dur = [], ev = [];
    cl.frames.forEach((fr, i) => {
      const { F } = frameOf(spec, fr.pose, size), key = Array.from(F.img.d).join(',') + JSON.stringify(F.anchors || {});
      let name = seen.get(key);
      if (!name) { name = `${id}_${cn}_${i}`; seen.set(key, name); const a = F.anchors || {}; const m = { ox: F.ox, oy: F.oy }; for (const k of ['jaw', 'bar', 'hammer', 'hand', 'scarf', 'glow', 'head']) if (a[k]) m[k] = a[k]; atlas.add(name, F.img, m); }
      names.push(name); dur.push(fr.t); ev.push(fr.ev || 0);
    });
    out[cn] = { frames: names, dur, loop: cl.loop, move: cl.move || 0, ...(ev.some(Boolean) ? { ev } : {}), ...(cl.frames.some((f) => f.lift) ? { lift: cl.frames.map((f) => f.lift || 0) } : {}) };
  }
  return out;
}

// a puff of steam: three overlapping rounds, lit from above; it fades by dropping 2 x 2 blocks in a fixed order
function puff(r, stage, seed) {
  const s = Math.ceil(r * 2 + 4), img = new Img(s, s), c = s / 2, R = E.cloud;
  const blobs = [[c, c, r], [c - r * 0.55, c + r * 0.25, r * 0.66], [c + r * 0.5, c + r * 0.3, r * 0.7], [c + r * 0.1, c - r * 0.45, r * 0.62]];
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    let inside = false, top = 0; for (const [bx, by, br] of blobs) { const d = Math.hypot(x + 0.5 - bx, y + 0.5 - by); if (d <= br) { inside = true; top = Math.max(top, (by - (y + 0.5)) / br); } }
    if (!inside) continue;
    const blk = hash((x >> 1) + seed * 7, y >> 1, 91), cut = [1, 0.7, 0.42, 0.2][stage];
    if (blk > cut) continue;
    img.px(x, y, top > 0.45 ? R[5] : top > -0.1 ? R[4] : R[3]);
  }
  return img;
}

export function bakePack() {
  const sa = new Atlas(1024), smith = bakeWho(sa, 'homunculus', SMITH, CLIPS, [144, 128, 64, 108]);
  // the hammer resting on the anvil's heel, the handle out towards him (origin = under the head)
  { const { F } = frameOf({ draw: (V) => hammer(V, [-17, -5.4], 90, 0, { face: 1 }) }, { g: {} }, [48, 24, 24, 12]); sa.add('hammer_rest', F.img, { ox: F.ox, oy: F.oy }); }
  // bellows: a leather wedge between two boards, the nozzle to the right; three breaths (origin = the nozzle's tip)
  for (let i = 0; i < 3; i++) {
    const img = new Img(28, 16), gap = [7, 5, 3][i], L = H.leather, W = E.wood;
    for (let x = 0; x < 22; x++) { const h = Math.round((gap * (22 - x)) / 22) + 1, y0 = 8 - Math.ceil(h / 2);
      img.px(x, y0 - 1, W[4]); img.px(x, y0 + h, W[2]); for (let y = y0; y < y0 + h; y++) img.px(x, y, (x >> 2) & 1 ? L[2] : y < 8 ? L[3] : L[1]); }
    img.rect(0, 8 - Math.ceil(gap / 2) - 3, 2, 2, W[3]);
    img.rect(22, 7, 5, 2, E.iron[3]); img.px(26, 7, E.iron[4]);
    sa.add(`bellows_${i}`, img, { ox: 27, oy: 8 });
  }
  const steam = [];
  [3, 5, 7, 10].forEach((r, si) => { for (let st = 0; st < 4; st++) { const n = `steam_${si}_${st}`; const im = puff(r, st, si * 4 + st); sa.add(n, im, { ox: im.w >> 1, oy: im.h >> 1 }); steam.push(n); } });
  const ta = new Atlas(1024), town = {};
  for (const [id, S] of Object.entries(PEOPLE)) town[id] = bakeWho(ta, id, S, S.clips, [128, 128, 56, 108]);
  return [
    { name: 'folk_smith', atlas: sa, meta: { who: { homunculus: smith } } },
    { name: 'folk_town', atlas: ta, meta: { who: town } },
  ];
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const [a, b] = bakePack(), out = process.argv[2] || 'folk.png';
  for (const [p, nm] of [[a, 'smith'], [b, 'town']]) { const r = p.atlas.build(); r.img.save(out.replace('.png', `_${nm}.png`), 2); console.log(nm, r.img.w, r.img.h, Object.keys(r.frames).length); }
}
