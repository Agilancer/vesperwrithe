// Kinds painted on the garrison's plate rig (tools/art/foes/_plate.mjs; one file each, `PLATE.<id> = kind()`) in a family
// the Phobos rig bakes (tools/art/foes/_phobos.mjs: the lords, the city's dead, the soldiery, the cutpurses, the magi).
// They bake into that family's atlas through the garrison's bakeFamily, and their clips are put in the family's form:
// events are objects ({ tell: 1 }, { shake: 1 }...), a missile's point is `rel` (the frame option `rel: [x, y]`), the
// walk's pace is `speed` (root motion `adv` may be used to plant the feet, but is not kept), and there is no `pt`.
import { bakeFamily } from './_garrison.mjs';

// the family's own defs, without the kinds now painted on the plate rig; one that still throws the family's own missile
// (`shots`) keeps only that, in its place, so the missile bakes as it always has and the kinds keep their order
export const unplated = (DEFS, PLATE) => Object.fromEntries(Object.entries(DEFS).flatMap(([id, K]) => (!PLATE[id] ? [[id, K]] : K.shots ? [[id, { ...K, anims: () => ({}) }]] : [])));

export function bakePlated(prefix, PLATE, atlas, meta) {
  if (!Object.keys(PLATE).length) return;
  const r = bakeFamily(prefix, PLATE, atlas);
  for (const [id, clips] of Object.entries(r.meta.kinds)) {
    const anims = PLATE[id].anims();
    for (const [name, m] of Object.entries(clips)) {
      if (name.startsWith('_')) continue;   // (a kind's settings for the finishing passes)
      delete m.pt; delete m.adv; if (!m.speed) delete m.speed;
      anims[name].frames.forEach((fr, i) => { if (fr.rel) (m.rel || (m.rel = {}))[i] = fr.rel; });
    }
    meta.kinds[id] = clips;
  }
}

// A family that keeps its clips in its own form (the elements' frost, deep and demons: `hit` as a frame or a list of
// frames, one `box`, `at` the points a missile or a splash leaves from): a plate-rig kind's clip gives that form itself,
// `meta: { ... }` beside its frames, and it is copied as it stands; the garrison's own fields (hit, ev, pt, adv, speed)
// are dropped, so the clip carries only its frames, their durations, whether it loops, and what `meta` says. A kind's
// finishing-pass setting (`meta.kinds[id]._polish`, set by its `extra` as the garrison's kinds do) is kept.
export function bakePlatedAs(prefix, PLATE, atlas, meta) {
  if (!Object.keys(PLATE).length) return;
  const r = bakeFamily(prefix, PLATE, atlas);
  for (const [id, clips] of Object.entries(r.meta.kinds)) {
    const anims = PLATE[id].anims(), out = (meta.kinds[id] = {});
    for (const [name, m] of Object.entries(clips)) if (name.startsWith('_')) out[name] = m; else out[name] = { frames: m.frames, dur: m.dur, loop: m.loop, ...(anims[name].meta || {}) };
  }
}

// Getting about, for a kind on the plate rig: `jump` in three drawn frames ([0] gathered low, [1] rising with the legs
// tucked, [2] falling with the feet reaching for the floor) and `land` in two (the squash, the recovery), from its
// idle's first pose (its guard), so the weapon keeps its grip. Wrap a kind's anims: `R.kindOf(traversal(anims, o))`.
// o.k: how far the body gives (a man in full plate 0.6 barely leaves the floor), o.arms: hand targets swing that much
// more for balance, o.tune(name, i, pose) -> pose for a kind's own touches. A kind's own jump or land is kept.
import { f } from './_garrison.mjs';
export function traversal(anims, o = {}) {
  return () => {
    const A = anims(); if (!A.idle || (A.jump && A.land)) return A;
    const s = A.idle.frames[0].p, k = o.k ?? 1, ar = o.arms ?? 1, h = s.hip, ln = s.lean || 0, cu = s.curl || 0, fn = s.fn || [6, 0, 0], ff = s.ff || [-6, 0, 0];
    // everything set by height off the floor rides with the hip
    const ride = (dy, hx = 0, hy = 0) => { const q = {}; for (const key of ['anT', 'afT', 'ball']) if (s[key]) q[key] = [s[key][0] + hx, s[key][1] + dy + hy]; return q; };
    const at = (x, dy, d) => ({ ...s, hip: [h[0] + x, h[1] + dy], ...d });
    const tune = (name, i, p) => (o.tune ? o.tune(name, i, p) : p);
    const crouch = at(-1, -7 * k, { lean: ln + 12 * k, curl: cu + 2, fn: [fn[0] + 1, 0, 0], ff: [ff[0] - 1, 0, 16], ht: (s.ht || 0) + 3, ...ride(-7 * k, -1 * ar, -1 * ar) });
    const rise = at(1, 1 * k, { lean: ln + 5 * k, curl: cu, fn: [fn[0] + 3, 9 * k, 10], ff: [ff[0] - 2, 5 * k, 24], ht: (s.ht || 0) - 3, air: 1, ...ride(1 * k, 1 * ar, 2 * ar) });
    const fall = at(0, 0.5 * k, { lean: ln - 3 * k, curl: cu - 1, fn: [fn[0] + 4, 2.5 * k, 18], ff: [ff[0] - 3, 6 * k, 22], ht: s.ht || 0, air: 1, ...ride(0.5 * k, 1 * ar, 3 * ar) });
    const squash = at(1, -8 * k, { lean: ln + 14 * k, curl: cu + 3, fn: [fn[0] + 2, 0, 0], ff: [ff[0] - 2, 0, 16], ht: (s.ht || 0) + 4, ...ride(-8 * k, 1 * ar, -1 * ar) });
    const rec = at(0.5, -3 * k, { lean: ln + 5 * k, curl: cu + 1, ...ride(-3 * k) });
    if (!A.jump) A.jump = { loop: false, frames: [f(6, tune('jump', 0, crouch)), f(8, tune('jump', 1, rise)), f(8, tune('jump', 2, fall))] };
    if (!A.land) A.land = { loop: false, frames: [f(4, tune('land', 0, squash)), f(6, tune('land', 1, rec))] };
    return A;
  };
}

// the clips a kind got for getting about and its new kit poses are polished with it but do not weigh in on its tones
// (tools/art/foes/_polish.mjs `skip`), so its older frames bake exactly as they did
export const NEWCLIPS = ['jump', 'land', 'hopthrust', 'gbreak'];
export function keepTone(meta, names = NEWCLIPS) { for (const [id, k] of Object.entries(meta.kinds)) if (!id.startsWith('_') && k._polish !== false) k._polish = { ...(k._polish || {}), skip: names }; }
