// The oozes' second pass (20 December 2026): the cellar slime, the ink blot, quicksilver, the bubbling ooze and the acid
// jelly, drawn with the craft (_craft.mjs) on the rigs and clips slimes.mjs already had. Each body is an outline through
// control points in its own space (x forward, y down, the floor on y = 0) that the pose pushes about (squash, the crown's
// lag, a lean into the rush), raised into a lit form by model(), then the hand-pixelled parts: eyes, mouths, glints,
// what floats inside. Painter space and pose words are slimes.mjs's; the clips, their timing and their hit frames are
// unchanged.
import { C, clamp, lerp } from './_wild.mjs';
import { FOES_BEASTS as P, ZOMBIE, GORE } from '../palette.mjs';
import { model, shape, stamp, despeckle, union, minus, meet, trace, spline, taper, turn, inflate, lit, L2 } from './_craft.mjs';

const keepGlint = (W) => (c) => W.includes(c);
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];

// ------------------------------------------------------------------------------------------------ the cellar slime
// A dome of green gel that slumps forward toward what it means to eat: a skirt where it spreads on the flags, the crown
// a little ahead of its middle and lagging the squash, a dark dense heart low at the back with a rat's bone in it, the
// eyes and a crease of a mouth set high on the front. Three sizes (it splits): sz 0, 1, 2; the smaller ones lose the
// heart and keep the face. Pose: sz, sq (+ squashed, - stretched), air (in flight), lean (the crown's lag, + forward),
// mouth (0 shut .. 1 agape), eye ('open' | 'mean' | 'shut', or shut: 1), spread (the skirt splashed wide on a landing),
// drip (drops hanging from it in the air), melt (dying: the heart sinks, the gel goes flat)
const SR = [6, 9, 13];
const EYES = {
  2: { open: ['kw', 'kk', 'kk'], meanF: ['k.', 'kk', 'kk'], meanN: ['.k', 'kk', 'kk'], shut: ['..', 'kk'] },
  1: { open: ['kw', 'kk'], meanF: ['k.', 'kk'], meanN: ['.k', 'kk'], shut: ['..', 'kk'] },
  0: { open: ['k', 'k'], meanF: ['k', 'k'], meanN: ['k', 'k'], shut: ['.', 'k'] },
};
export function drawSlime(F, p) {
  const R = P.slime, sz = p.sz, r = SR[sz], sq = p.sq || 0, air = p.air || 0, ln = p.lean || 0, sp = p.spread || 0, mt = p.melt || 0;
  const w = r * (1 + sq * 0.36 - air * 0.22), H = r * 1.6 * (1 - sq * 0.42 + air * 0.32), cx = ln * r * 0.22, flying = air > 0.3;
  const foot = w * (1.08 + sq * 0.12 + sp * 0.32), lift = flying ? 1 + air : 0;
  // the outline: a drop slumped forward. Front foot, the steep front face, the crown ahead of the middle, the long
  // back slope, the back foot (a skirt spread on the flags); in the air a drop with its tip trailing under it
  // in flight the stretched drop tips along its arc (its crown leading); on the floor it stands
  const U = flying ? (u, v) => turn([u * w + cx * Math.max(0, -v) * 1.1, v * H], [0, -H * 0.5], air * 16) : (u, v) => [u * w + cx * Math.max(0, -v) * 1.1, v * H];
  const pts = flying
    ? [U(0.3, -lift / H), U(0.92, -0.3), U(0.84, -0.66), U(0.46, -0.93), U(0.0, -1), U(-0.5, -0.9), U(-0.88, -0.58), U(-0.74, -0.22), U(-0.25, (-lift + 0.4) / H)]
    : [[foot, 0.8], U(1.0, -0.22), U(0.88, -0.58), U(0.54, -0.9), U(0.1, -1.0), U(-0.36, -0.96), U(-0.8, -0.68), U(-1.0, -0.3), [-foot * 1.02, 0.8], [0, 1.4]];
  const T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  F.part((L) => {
    const m = shape(L, pts.map(T));
    // the heart: denser gel, low and toward the back, sinking as it dies
    const hc = [-w * 0.24 + cx * 0.3, -H * (0.36 - mt * 0.2)], hx = w * 0.42, hy = H * 0.26;
    const heart = sz ? meet(shape(L, [[1, 0], [0.5, -0.9], [-0.4, -1], [-1, -0.2], [-0.6, 0.8], [0.4, 0.9]].map(([u, v]) => T([hc[0] + u * hx, hc[1] + v * hy]))), m) : null;
    // the gel: lit from the front above, the light it lets through glowing along its foot just over the flags, the
    // dense heart darker inside it
    const glow = (x, y, t, f) => { const up = floor - y; if (!flying && up <= 2 && f.d >= 0.9) return Math.max(t, 3 + (up === 1 ? 0.6 : 0) + (sz ? 0 : -0.6)); return t; };
    const res = model(L, m, R, { floor: flying ? undefined : floor, depth: 1, lo: 1, hi: 5, gamma: 1.15, ao: [H * 0.55, 0.45], blur: 2, rim: 1, rimW: 1.1, tone: glow,
      fn: (x, y, s, f) => (heart && heart.a(x, y) && f.d > 1.4 && floor - y > 2 ? s - 1 : s) });
    // the bubbles that rise through it
    const inner = (x, y) => m.a(x, y) && res.f.d(x, y) > 1.5 && !(heart && heart.a(x, y) && sz === 1);
    if (sz === 2) for (const [bx, by] of [[w * 0.12 - (p.ph || 0) * 0.5, -H * 0.22 - (p.ph || 0) * 2], [-w * 0.52, -H * 0.6]]) stamp(L, ['wb', 'bb'], { w: R[6], b: R[4] }, T([bx + cx * 0.4, by]), [0, 0], { only: inner });
    else if (sz === 1) stamp(L, ['wb', 'bb'], { w: R[6], b: R[4] }, T([-w * 0.34, -H * 0.56]), [0, 0], { only: inner });
    // the face, high on the front: the far eye nearer the middle, the near eye toward the edge; a mouth only when it opens
    const e = EYES[sz], shut = p.shut || p.eye === 'shut', mean = p.eye === 'mean', k = R[0];
    const ey = -H * (0.62 - mt * 0.25), e1 = T([w * 0.2 + cx * 0.85, ey + (sz ? 0.6 : 0)]), e2 = T([w * 0.6 + cx * 0.7, ey]);
    stamp(L, shut ? e.shut : mean ? e.meanF : e.open, { k, w: R[7] }, e1, [0, 0], { only: (x, y) => m.a(x, y) });
    stamp(L, shut ? e.shut : mean ? e.meanN : e.open, { k, w: R[7] }, e2, [0, 0], { only: (x, y) => m.a(x, y) });
    const mo = p.mouth || 0, my = -H * (0.38 - mt * 0.15), mx0 = w * 0.2 + cx * 0.6, mx1 = w * 0.72 + cx * 0.5;
    if (sz && mo > 0.25) {   // agape: a dark hole under the eyes, a lit lower lip
      const mh = Math.max(1, Math.round(mo * (sz === 2 ? 3 : 2))), a = R0(T([mx0, my])), b = R0(T([mx1, my]));
      for (let y = 0; y < mh; y++) for (let x = a[0] + (y ? 1 : 0); x <= b[0] - (y ? 1 : 0); x++) if (m.a(x, a[1] + y)) L.px(x, a[1] + y, R[0]);
      for (let x = a[0] + 1; x <= b[0] - 1; x++) if (m.a(x, a[1] + mh)) L.px(x, a[1] + mh, R[5]);
    }
    // the wet glint where the dome turns most to the light: a curved window, never a speck
    if (res.peak) {
      const g = res.peak;
      if (sz === 2) stamp(L, ['..ww', '.ww.', 'wh..'], { w: R[7], h: R[6] }, g, [2, 1], { only: (x, y) => m.a(x, y) });
      else if (sz === 1) stamp(L, ['.ww', 'wh.'], { w: R[7], h: R[6] }, g, [1, 1], { only: (x, y) => m.a(x, y) });
      else stamp(L, ['ww'], { w: R[7] }, g, [1, 0], { only: (x, y) => m.a(x, y) });
    }
    despeckle(L, { keep: (c) => c === R[7] || c === R[0] });
  });
  // drops: hanging from it in the air, flung out at the floor on a landing
  if (p.drip && flying && sz) F.part((L) => { for (const [dx, l] of [[-w * 0.2, 2 + Math.round(p.drip * 2)], [w * 0.16, 1 + Math.round(p.drip)]]) { const q = R0(T([dx, -lift + 0.6])); for (let i = 0; i < l; i++) { L.px(q[0], q[1] + i, R[i < l - 1 ? 4 : 3]); if (i < l - 1) L.px(q[0] + 1, q[1] + i, R[3]); } } });
  if (sp > 0.3 && !flying) F.part((L) => { for (const s of [-1, 1]) { const q = R0(T([s * (foot + 2 + sp * 3), -1])); L.px(q[0], q[1], R[4]); L.px(q[0] + s, q[1], R[3]); if (sp > 0.7) { L.px(q[0] + s * 3, q[1] - 1, R[4]); L.px(q[0] + s * 4, q[1] - 1, R[3]); } } });
}
export function slimeAnims(fadeOut) {
  const A = {};
  for (const sz of [0, 1, 2]) Object.assign(A, {
    ['idle' + sz]: { loop: true, frames: [[12, { sz, sq: 0, ph: 0 }], [8, { sz, sq: 0.1, lean: 0.35, ph: 0.5 }], [12, { sz, sq: 0, lean: 0.1, ph: 1 }], [8, { sz, sq: -0.08, lean: -0.25, ph: 0.5 }]] },
    // it sinks into itself and glares (the tell), holds with its mouth coming open, and springs crown first
    ['crouch' + sz]: { loop: false, frames: [[5, { sz, sq: 0.3, lean: -0.4, eye: 'mean' }], [7, { sz, sq: 0.55, lean: -0.75, eye: 'mean', mouth: 0.5 }], [3, { sz, sq: -0.3, lean: 0.7, eye: 'mean', mouth: 1 }]] },
    ['air' + sz]: { loop: true, frames: [[6, { sz, air: 1, lean: 0.35, mouth: 0.9, drip: 1 }], [6, { sz, air: 0.8, sq: -0.1, lean: 0.15, mouth: 0.6, drip: 0.5 }]] },
    ['land' + sz]: { loop: false, frames: [[3, { sz, sq: 0.7, spread: 1, lean: 0.6, eye: 'shut' }], [4, { sz, sq: 0.25, spread: 0.4, lean: -0.3 }], [4, { sz, sq: -0.1, lean: 0.15 }]] },
    ['hurt' + sz]: { loop: false, frames: [[3, { sz, sq: 0.5, lean: -0.7, shut: 1, mouth: 0.5 }], [5, { sz, sq: -0.15, lean: 0.35, shut: 1 }]] },
    ['death' + sz]: { loop: false, frames: [[4, { sz, sq: 0.8, lean: -0.4, shut: 1, mouth: 0.6 }], [6, { sz, sq: 1.3, spread: 0.5, shut: 1, melt: 0.6 }], ...fadeOut({ sz, sq: 1.5, spread: 0.6, shut: 1, melt: 1 })] },
    ['jump' + sz]: { loop: false, frames: [[6, { sz, sq: 0.55, lean: -0.6, eye: 'mean' }], [6, { sz, air: 1, sq: -0.25, hoist: 3 + sz, lean: 0.45, mouth: 0.8, drip: 1 }], [6, { sz, air: 0.8, sq: -0.1, hoist: 1, lean: 0.2, mouth: 0.4, drip: 0.5 }]] },
  });
  return A;
}

// ------------------------------------------------------------------------------------------------ the ink blot
// Spilled ink that will not stay spilled: a glossy black pool, and out of it a column that rears into a hooded drop
// whose tip sweeps back like the flick of a pen, three pale slits across the hood for eyes. The pool gives its ink to
// the column as it rears (and takes it back), and it creeps rather than slides: its back edge holds the floor while its
// front flows on, then draws up after it. It reads by its gloss: a cold blue rim down the lit side and a hard blue window
// on the hood (the only pale thing on it is its eyes). Pose: rear (0 a pool .. 1 a column), fling (-1 drawn back .. 1
// whipped forward), tip (the hood's flick: + forward, - trailing), back / front (the pool's edges, px), air (balled up
// in a hop), spread (dying: a stain), drops (the ink leaving the hood on the throw)
const PALE = P.silk;
export function drawInk(F, p) {
  const R = P.ink, rr = p.rear || 0, fl = p.fling || 0, air = p.air || 0, sp = p.spread || 0, T = (q) => F.P(q);
  const give = rr * 0.42, pb = (p.back ?? -13) * (1 - give) - sp * 11, pf = (p.front ?? 13) * (1 - give) + sp * 11;   // the pool gives its ink to the column
  const hgt = (10 + rr * 18 - air * 3) * (1 - sp * 0.85), up = air ? 3 : 0;
  const hc = [fl * 8 - rr * 2.5, -hgt - up], rh = (5.2 - Math.abs(fl) * 0.6) * (1 - sp * 0.5);
  F.part((L) => {
    // the pool: a flat lobed puddle, lit along its far rim
    const pm = air > 0.5 ? null : shape(L, [[pb, 0.8], [pb * 0.92, -1.4], [pb * 0.6, -2.2], [pb * 0.2, -2.8 - rr * 0.6], [pf * 0.25, -2.6], [pf * 0.66, -2.1], [pf * 0.95, -1.2], [pf * 1.02, 0.8]].map(T));
    // the column: thick at the pool, a neck, the hood; its spine bends back for the throw and whips through
    const sp0 = [-1, 0.5 - up], sp1 = [-1 + fl * 1.5 - rr * 0.6, -hgt * 0.38 - up], sp2 = [fl * 4.5 - rr * 2, -hgt * 0.72 - up];
    // on the floor the column stands in its pool; in the air its underside rounds into a drop with a tail of ink
    const flying = air > 0.5, foot = flying ? [[-1.6, 3.2 - up, 0.5], [-1.2, 1.0 - up, 1.6], [-1, -1.6 - up, 3.4]] : [[...sp0, 7.2 * (1 - sp * 0.5)]];
    const col = sp < 0.9 ? shape(L, taper([...foot, [...sp1, flying ? 4.0 : 4.8], [...sp2, 3.4], [hc[0], hc[1] + rh * 0.4, 3.2]]).map(T), false) : null;
    // the hood: round in front, its tip swept back and up like a pen's flick; it trails the whip and overshoots after it
    const lag = (p.tip ?? -fl) * 1.8, hood = sp < 0.9 ? shape(L, [[rh, 0], [rh * 0.78, rh * 0.74], [0, rh * 0.95], [-rh * 0.8, rh * 0.55], [-rh * 1.05, -rh * 0.15], [-rh * 1.5 + lag, -rh * 0.95], [-rh * 1.05 + lag * 0.6, -rh * 1.3], [-rh * 0.2, -rh * 1.1], [rh * 0.68, -rh * 0.78]].map(([x, y]) => T([hc[0] + x, hc[1] + y]))) : null;
    const parts = [pm, col, hood].filter(Boolean); if (!parts.length) return;
    const m = union(...parts), floor = Math.round(F.P([0, -0.5])[1]);
    const res = model(L, m, R, { floor: air > 0.5 ? undefined : floor, depth: 0.8, lo: 0, hi: 3, gamma: 1.3, rim: 2, rimW: 1.2, blur: 1 });
    // the gloss: a run of light down the lit side of the column, a cold window on the hood
    if (col && !flying) for (let t = 0.25; t <= 0.8; t += 0.18) { const q = [lerp(sp0[0], sp2[0], t) + (5.6 - t * 3.6) * 0.62, lerp(sp0[1], sp2[1], t) - 0.4], g = R0(T(q)); if (m.a(g[0], g[1]) && m.a(g[0] + 1, g[1])) { L.px(g[0], g[1], R[5]); L.px(g[0], g[1] - 1, R[4]); } }
    if (hood) stamp(L, ['.ww', 'wr.'], { w: R[5], r: R[4] }, T([hc[0] + rh * 0.3, hc[1] - rh * 0.6]), [1, 1], { only: (x, y) => m.a(x, y) });
    // the eyes: three pale slits across the hood, the middle one taller
    if (hood && sp < 0.6) for (let i = 0; i < 3; i++) { const q = R0(T([hc[0] - 1.6 + i * 2.2, hc[1] + 0.6 - (i === 1 ? 0.8 : 0)])); for (let k = 0; k < (i === 1 ? 3 : 2); k++) if (m.a(q[0], q[1] + k)) L.px(q[0], q[1] + k, PALE[i === 1 ? 3 : 2]); }
    if (pm) for (const [x0, x1] of [[pb * 0.7, pb * 0.45], [pf * 0.35, pf * 0.6]]) trace(L, [T([x0, -2]), T([x1, -2.2])], R[4], { only: (x, y) => m.a(x, y) && res.f.d(x, y) < 1.6 && !m.a(x, y - 1) });
    despeckle(L, { keep: (c) => c === PALE[3] || c === PALE[2] || c === R[5] });
  });
  // the ink leaving the hood on the throw (that frame only; the game's own gobs fly after it): a fan smear of drops
  if (p.drops && sp < 0.6) F.part((L) => { for (let i = 0; i < 4; i++) { const a = (110 - i * 30) * Math.PI / 180, q = R0(T([hc[0] + Math.sin(a) * 9, hc[1] + Math.cos(a) * 9])); L.rect(q[0], q[1], 2, 2, R[2]); L.px(q[0] + 1, q[1], R[4]); } });
}

// ------------------------------------------------------------------------------------------------ quicksilver
// A heavy bead of living mercury, mirror-bright: it does not wet the flags, so its foot is pulled in under its widest
// girth; it reflects the vault's dark over its crown, a bright line of the far wall across its middle and the floor
// below, and a white window where the light falls. One dark bead of an eye leans the way it runs. Pose: lean
// (stretched forward in the rush, beads shed behind), sq, bead (one small bead)
const MIRROR = (R, f, x, y, ry) => {   // which band of the room a pixel of chrome reflects (view straight on)
  const n = f.n(x, y), r = 2 * n[2] * n[1] + 0.45 * n[0] * n[0];   // the reflected ray's height: < 0 up into the vault, > 0 down to the floor (seen from a little above, the far wall's line bows down round the sides)
  if (f.d(x, y) < 1.1 && n[0] * L2[0] + n[1] * L2[1] > 0.3) return 5;
  return r < -0.62 ? 1 : r < -0.28 ? 2 : r < -0.02 ? 4 : r < 0.12 ? 5 : r < 0.3 ? 3 : r < 0.4 ? 4 : r < 0.62 ? 3 : 2;   // the floor's lit edge: one bowed line in the lower half
};
export function drawMerc(F, p) {
  const R = P.mercury, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  if (p.bead) {
    const s = p.sq || 0, w = 4 + s, h = 7 - s * 2;
    F.part((L) => { const m = shape(L, [[0.5 * w, 0.3], [w, -h * 0.45], [0.55 * w, -h * 0.92], [-0.4 * w, -h], [-w, -h * 0.5], [-0.55 * w, 0.3]].map(T)); const f = inflate(m, {}); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, R[MIRROR(R, f, x, y)]); stamp(L, ['ww'], { w: R[6] }, T([w * 0.2, -h * 0.78]), [0, 0], { only: (x, y) => m.a(x, y) }); });
    return;
  }
  // lean: stretched forward in the rush (the tail drawn out thin); shear: the crown carried ahead of the foot (+, piling
  // forward as it stops) or held back behind it (-, gathering for the rush)
  const ln = p.lean || 0, sq = p.sq || 0, sh = p.shear || 0, air = !!p.hoist, tail = Math.max(0, ln), back = Math.max(0, -ln);
  const w = 10.5 + tail * 4 + sq * 3 - back * 1.5, H = 15 - tail * 3 - sq * 4 + back * 1.5;
  const U = (u, v) => [u * w * (u > 0 ? 1 + tail * 0.08 - back * 0.12 : 1 + tail * 0.5 + back * 0.15) + sh * w * 0.42 * Math.max(0, -v), v * H];
  F.part((L) => {
    // a round bead, its foot pulled in under its girth (in the air, round underneath too)
    const foot = air ? [U(0.4, 0.0), U(0.0, 0.08), U(-0.4, 0.0)] : [U(0.5, 0.06), U(-0.5, 0.06)];
    // a drop leaning forward: the crown over the front of it, the eye under the crown, the back sloping away to the foot
    const pts = [foot[0], U(0.92, -0.22), U(1.0, -0.5), U(0.82, -0.82), U(0.46, -0.98), U(0.12, -1.0), U(-0.3, -0.9), U(-0.7 - tail * 0.25, -0.66 + tail * 0.12), U(-0.96 - tail * 0.2, -0.38 + tail * 0.16), U(-0.92, -0.16), ...foot.slice(1)];
    const m = shape(L, pts.map(T)), f = inflate(m, { depth: 1 });
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, R[MIRROR(R, f, x, y) - (!air && y >= floor - 1 ? 1 : 0)]);
    // the window where the light falls, and its reflection's second glint on the lower front
    let best = -1, pk = null; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y) && f.d(x, y) >= 1.5) { const v = lit(f.n(x, y)); if (v > best) { best = v; pk = [x, y]; } }
    if (pk) stamp(L, ['.www', 'ww..'], { w: R[6] }, pk, [2, 1], { only: (x, y) => m.a(x, y) });
    stamp(L, ['ww'], { w: R[5] }, T(U(0.55, -0.24)), [0, 0], { only: (x, y) => m.a(x, y) && f.d(x, y) > 1 });
    // the eye: one dark bead leaning the way it runs, a glint in it
    const e = R0(T(U(0.58 + ln * 0.2, -0.64))); stamp(L, ['kw', 'kk'], { k: R[0], w: R[5] }, e, [0, 0], { only: (x, y) => m.a(x, y) });
    despeckle(L, { keep: (c) => c === R[6] || c === R[0] || c === R[5] });
  });
}

// ------------------------------------------------------------------------------------------------ the bubbling ooze
// A squat heap of foul suds, darker than any lamp: its skin crowded with bubbles in clusters, each a little dome lit on
// its upper front like the heap itself (a bright cap toward the light, its middle a step lighter than the skin, a
// shadow under it on the back), some of them standing proud of its outline; a ringed vent on its crown out of which it
// swells a bubble of its film on a neck and lets it go. Pose: bub (0..1), sq, ph, hoist (in the air: round underneath)
const SUD5 = ['.hhl.', 'hiill', 'diiih', 'diiih', '.ddd.'], SUD4 = ['.hh.', 'hiih', 'diih', '.dd.'];
export function drawBubbler(F, p) {
  const R = P.bubble, sq = p.sq || 0, b = p.bub || 0, ph = p.ph || 0, w = 14 + sq * 3, H = 16 - sq * 4, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]), air = !!p.hoist;
  const U = (u, v) => [u * w, v * H], vent = U(0.4, -0.98 - b * 0.06);
  // the cells of foam that stand proud of the crown, riding up with ph
  const proud = [[-0.24, -0.9, 3.1], [-0.66, -0.72, 2.6]].map(([u, v, r], i) => [u, v - ((ph * 0.1 + i * 0.3) % 1) * 0.03, r]);
  const cell = (u, v, r) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return T([u * w + Math.cos(a) * r, v * H + Math.sin(a) * r * 0.9]); });
  F.part((L) => {
    // liquid under the foam: a heap that slumps into a skirt on the flags like the slime's, a crater raised on its crown
    const base = air ? [U(0.9, 0.0), U(0.4, 0.08), U(-0.4, 0.08), U(-0.92, 0.0)] : [[w * 1.16, 0.8], [0, 1.4], [-w * 1.18, 0.8]];
    const top = [U(1.04, -0.16), U(0.84, -0.66), U(0.6, -0.86), U(0.56, -1.04 - b * 0.06), U(0.48, -1.08 - b * 0.06), U(0.3, -1.06 - b * 0.06), U(0.22, -0.94), U(-0.1, -0.92), U(-0.5, -0.84), U(-0.86, -0.56), U(-1.06, -0.14)];
    let m = shape(L, (air ? [U(0.9, 0.0), ...top, U(-0.92, 0.0), U(-0.4, 0.08), U(0.4, 0.08)] : [base[0], ...top, base[2], base[1]]).map(T));
    for (const [u, v, r] of proud) m = union(m, shape(L, cell(u, v, r), false));
    // the skin: mid blue under the foam, a step lighter only toward the light; the light let through glowing along the foot
    const glow = (x, y, t, f) => { const upx = floor - y; if (!air && upx <= 1 && f.d >= 0.9) return Math.max(t, 2.4); return t; };
    const res = model(L, m, R, { floor: air ? undefined : floor, depth: 0.85, lo: 0, hi: 2, gamma: 1.2, rim: 1, rimW: 1.1, blur: 2, ao: air ? undefined : [H * 0.45, 0.35], tone: glow });
    // the suds on the skin: each a dome lit on its upper front, its middle a step lighter than the skin; only the two
    // largest catch a white glint, the rest a pale one
    const big = { h: R[3], l: R[5], i: R[2], d: R[0] }, small = { h: R[3], l: R[4], i: R[2], d: R[0] };
    const spots = [[0.64, -0.46, SUD5, big], [-0.02, -0.5, SUD4, small], [-0.5, -0.34, SUD5, big], [0.3, -0.18, SUD4, small]];
    spots.forEach(([u, v, g, pal], i) => stamp(L, g, pal, T(U(u + Math.sin(ph + i * 1.7) * 0.03, v - ((ph * 0.16 + i * 0.37) % 1) * 0.08)), [2, 2], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 1.1 }));
    for (const [u, v, r] of proud) stamp(L, ['.hh', 'hih', 'iih'], small, T([u * w + r * 0.05, v * H - r * 0.65]), [1, 1], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.6 });
    // the vent: a dark throat inside the crater's lit lip
    const vq = R0(T(vent)), open = 1 + Math.round(b * 1.4);
    for (let x = -2; x <= 1; x++) for (let y = 0; y < open; y++) if (m.a(vq[0] + x, vq[1] + y + 1)) L.px(vq[0] + x, vq[1] + y + 1, R[0]);
    for (let x = -2; x <= 1; x++) if (m.a(vq[0] + x, vq[1])) L.px(vq[0] + x, vq[1], R[x >= 0 ? 4 : 3]);
    // one wet window on the heap where the light falls
    if (res.peak) stamp(L, ['.ww', 'wh.'], { w: R[5], h: R[4] }, res.peak, [1, 1], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 1 });
    despeckle(L, { keep: (c) => c === R[5] || c === R[0] || c === R[4] });
  });
  // the bubble swelling out of the vent, painted as the shot it lets go (filmBubble): full grown it is the shot, where
  // the shot starts (8 px ahead of the feet, 26 up); its neck of film widens from the vent and opens into its skin
  if (b > 0.05) F.part((L) => {
    const r = 2 + b * 4, q = add2(vent, [b * (BUB_AT[0] - vent[0]), -r - lerp(1.2, -BUB_AT[1] - r + vent[1], b * b)]), c = T(q), v0 = T(add2(vent, [0, 1]));
    const top = [c[0] - 0.2, c[1] + r * 0.6], mid = [lerp(v0[0], top[0], 0.5), lerp(v0[1], top[1], 0.5)];
    // a trumpet of film from the vent, running on into the bubble so its skin is open over it
    const neck = shape(L, taper([[...v0, 1.9], [...mid, lerp(1.9, r * 0.66, 0.3)], [...top, r * 0.66], [c[0] - 0.1, c[1], r * 0.66]], 3), false);
    filmBubble(L, c, r, r, R, neck);
  });
}
const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
// where the bubbler's shot is let go (src/foes/slimes.js: e.x + 8 forward, e.y - 26)
const BUB_AT = [8, -26];
// A bubble of the ooze's film, as it swells out of the vent and as the shot it lets go (slimes.mjs, bubble_0..3): a
// flat film (R[1]) inside a pale skin a pixel or so thick (R[4] over its crown, R[3] round the rest: the shot flies
// unmirrored, so the skin is lit the same from either side), so only its outer edge takes the ink; a 2x2 glint inside
// the skin at the upper right, a pixel of film between them; the light let through gathered in a crescent (R[3]) inside
// the lower left, a pixel of film between it and the skin. neck: an optional mask of film it stands on, whose sides run
// on into the skin (the skin is open where the neck comes in)
export function filmBubble(L, c, rx, ry, R, neck = null) {
  const inO = (x, y) => { const u = (x + 0.5 - c[0]) / rx, v = (y + 0.5 - c[1]) / ry; return u * u + v * v <= 1; };
  const N = (x, y) => !!neck && neck.a(x, y), M = (x, y) => inO(x, y) || N(x, y);
  const inside = (x, y) => N(x, y) && N(x - 1, y) && N(x + 1, y) && N(x, y - 1) && N(x, y + 1);
  if (neck) for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
    if (!N(x, y) || inO(x, y)) continue;
    const edge = !M(x - 1, y) || !M(x + 1, y) || !M(x, y - 1) || !M(x, y + 1);
    L.px(x, y, edge ? R[3] : R[1]);
  }
  const big = Math.min(rx, ry) >= 4.5;
  L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => {
    const rho = Math.hypot(u, v), a = Math.atan2(v, u), rr = (rx * ry) / Math.hypot(ry * Math.cos(a), rx * Math.sin(a)), dfe = (1 - rho) * rr;   // px from the edge
    if (dfe < 1.3 && !inside(x, y)) return v < -0.62 ? R[4] : R[3];
    if (big && dfe >= 2.7 && dfe < 3.7 && (v - u) / Math.max(rho, 1e-6) > 1) return R[3];   // the crescent, within 45 degrees of the lower left
    return R[1];
  });
  const g = [Math.round(c[0] + Math.max(0.5, Math.min(rx, ry) * 0.17)) - 1, Math.round(c[1] - ry * 0.67) + 1];
  for (const [dx, dy] of [[0, 0], [1, 0], [1, 1]]) L.px(g[0] + dx, g[1] + dy, R[5]);
}

// ------------------------------------------------------------------------------------------------ the acid jelly
// A bell of blue jelly adrift in the damp: thick and dark at its crown, the membrane thinning and brightening toward its
// edge, the rim cut in deep scalloped lappets; four acid gonads (three face us) and the roots of the two frilled oral
// arms seen through it, the arms hanging under it in bright acid, and five tendrils that trail the pulse a beat behind:
// they follow the bell's PREVIOUS shape (flared while it clenches, bunched as it opens), their wave running down them.
// Over him it clenches and acid beads at the arms' tips; struck dead it falls, the tendrils streaming above it.
// Pose: pulse (0 open .. 1 clenched), prev (the pulse a frame ago), sway (radians), drip, dead (deflated), fall
const GONAD = ['.aab', 'aaa.'];
export function drawJelly(F, p) {
  const R = P.jelly, A = P.acid, pl = p.pulse || 0, pv = p.prev ?? pl, sw = p.sway || 0, dead = p.dead || 0, fall = p.fall || 0, T = (q) => F.P(q);
  const bw = 13 - pl * 4 + dead * 4, bh = 9 + pl * 4 - dead * 5, bc = [0, -30 + pl * 2 + dead * 22], rimY = bh * 0.22;
  // the tendrils first (behind): five threads from the lappets, lit; their wave runs down them (-sw); falling, they stream up
  F.part((L) => {
    for (let i = 0; i < 5; i++) {
      const x0 = (i - 2) * bw * 0.42, len = (17 + ((i * 7) % 3) * 4) * (1 - dead * 0.5), pts = [], up = fall ? -1 : 1;
      for (let j = 0; j <= 6; j++) { const t = j / 6; pts.push([bc[0] + x0 + Math.sin(t * 2.4 + i * 1.7 - sw) * (0.6 + t * 2.6) + (0.3 - pv) * t * 3.2 * Math.sign(x0 || (i - 2) || 1) + dead * t * (i - 2) * 3, bc[1] + (fall ? -bh * 0.6 : rimY) + up * t * len * (1 - dead * 0.7) * (fall ? 0.8 : 1)]); }
      const s = spline(pts, false, 3); for (let k = 0; k + 1 < s.length; k++) trace(L, [T(s[k]), T(s[k + 1])], k < s.length * 0.5 ? R[5] : R[4]);
    }
  });
  // the oral arms: two frilled ribbons of acid from under the crown, lagging the pulse
  const arms = [];
  for (const side of [-1, 1]) { const base = [bc[0] + side * 2, bc[1] - bh * (fall ? 0.6 : 0.3)], pts = [], dir = fall ? -1 : 1; for (let j = 0; j <= 5; j++) { const t = j / 5; pts.push([base[0] + side * (1 + t * 1.5) + Math.sin(t * 3 - sw + side) * 1.6 + (0.3 - pv) * side * t * 1.5, base[1] + dir * t * (14 - dead * 5) * (fall ? 0.8 : 1) + pl * t * 2 * dir, 2.2 - t * 1.4]); } arms.push(pts); }
  F.part((L) => {
    for (const [si, pts] of arms.entries()) {
      const m = shape(L, taper(pts).map(T), false); model(L, m, A, { lo: 3, hi: 5, depth: 0.6, blur: 0, rim: 1 });
      for (let j = 2; j < 5; j++) { const q = R0(T([pts[j][0] + (j & 1 ? 1.4 : -1.4), pts[j][1]])); if (!m.a(q[0], q[1])) { L.px(q[0], q[1], A[4]); L.px(q[0], q[1] + 1, A[3]); } }   // the frill: a lobe off the edge
      if (p.drip) { const q = R0(T([pts[5][0], pts[5][1] + 2])); L.rect(q[0], q[1], 2, 2, A[5]); L.px(q[0], q[1] + 2, A[4]); L.px(q[0] + 1, q[1], A[6]); }
    }
  });
  // the bell: a dome, its rim cut in deep lappets; dark where it is thick, brightening as the membrane thins to its edge
  F.part((L) => {
    const pts = [[bw, rimY], [bw * 0.94, -bh * 0.38], [bw * 0.64, -bh * 0.88], [0, -bh], [-bw * 0.64, -bh * 0.88], [-bw * 0.94, -bh * 0.38], [-bw, rimY]];
    for (let i = 0; i <= 8; i++) pts.push([-bw + (i / 8) * bw * 2, rimY + (i & 1 ? 3.0 : 0) - Math.abs(i / 4 - 1) * 0.8]);
    const m = shape(L, pts.map(([x, y]) => T([bc[0] + x, bc[1] + y])));
    const res = model(L, m, R, { depth: 0.8, lo: 1, hi: 3, gamma: 1.1, rim: 1, rimW: 1.1, blur: 1, tone: (x, y, t, f) => t + (f.d < 1.6 ? 1.6 : f.d < 3 ? 0.8 : 0) });
    // what is seen through it: the gonads
    for (const [gx, gy] of [[-bw * 0.44, -bh * 0.44], [0, -bh * 0.62], [bw * 0.44, -bh * 0.44]]) stamp(L, GONAD, { a: A[4], b: A[5] }, T([bc[0] + gx, bc[1] + gy]), [2, 1], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.8 });   // the gonads: acid kidneys seen through the crown
    stamp(L, ['.ww', 'wh.'], { w: R[6], h: R[5] }, T([bc[0] + bw * 0.36, bc[1] - bh * 0.78]), [1, 1], { only: (x, y) => m.a(x, y) });
    despeckle(L, { keep: (c) => c === R[6] || c === A[4] || c === A[5] || c === A[2] });
  }, { sep: R[0] });
}

// ------------------------------------------------------------------------------------------------ the rot carpet
// A mat of grey-green rot the size of a hearth rug, alive: a velvet nap on its back, dark wet rot under it, and pin
// mould standing out of it in clumps, pale spore heads on hair-fine stalks. It creeps by a ripple run from its tail to
// its front edge. Near him the front of the mat stands up off the flags like a hood, its wet underside showing with the
// threads of the hyphae hanging from it, the spore stalks fanned out along its crest, and it pitches forward and breaks
// over him like a wave, spores bursting off it. Drawn with the craft: a centre line integrated from the heading along
// it (flat, then bent up into the hood and curled over at the lip), a taper round it, modelled, the nap, the rot, the
// stalks along the outside of the curve. Pose: rise (0..1), crash (0..1: the hood thrown down forward), ph (the
// crawl's ripple, radians), dead (0..1: shrivelled flat)
// the raised front, as control points from the fold: lying flat, risen into the curling wave (the back slope, the crest,
// the lip pitched forward and hooked back under it), and thrown down forward over him
const MOLD = {
  flat: [[0, 0], [5, 0], [10, 0], [14, 0], [18, 0], [21, 0], [23.5, 0], [25.5, 0]],
  wave: [[0, 0], [2, -8], [4.5, -17], [8, -25], [13, -29.5], [18, -28], [20.5, -22.5], [18.5, -17.5]],
  down: [[0, 0], [5, -5], [11, -8], [18, -8], [25, -6], [31, -4], [35, -2.5], [38, -2]],
};
function moldSpine(p) {
  const rs = p.rise || 0, cr = p.crash || 0, ph = p.ph || 0, dead = p.dead || 0, x0 = -22 + rs * 3, fold = -6 + rs * 1.5;
  // dead, it lies flat where it was thrown (the down pose pressed to the floor)
  const ctl = MOLD.flat.map((q, i) => { const a = [lerp(q[0], MOLD.wave[i][0], rs), lerp(q[1], MOLD.wave[i][1], rs)]; return [fold + lerp(a[0], MOLD.down[i][0], cr), lerp(a[1], MOLD.down[i][1], cr) * (1 - dead * 0.85)]; });
  const line = spline([[x0, 0], [lerp(x0, fold, 0.5), 0], ...ctl], false, 8);
  // resampled every 2 px along it
  const out = []; let acc = 0, total = 0; const seg = []; for (let i = 0; i + 1 < line.length; i++) { const l = Math.hypot(line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]); seg.push(l); total += l; }
  const n = Math.max(8, Math.round(total / 2)), up = rs * (1 - cr);
  for (let k = 0, i = 0; k <= n; k++) {
    const want = (k / n) * total; while (i < seg.length - 1 && acc + seg[i] < want) { acc += seg[i]; i++; }
    const f = seg[i] ? (want - acc) / seg[i] : 0, q = [lerp(line[i][0], line[i + 1][0], f), lerp(line[i][1], line[i + 1][1], f)], t = k / n;
    const lump = 1 + Math.sin(k * 1.9 + 0.6) * 0.16 + Math.sin(k * 0.7) * 0.1;   // uneven: thick where the rot is deep
    const onFloor = q[1] > -1.5, wv = Math.max(0, (q[0] - fold) / 30);       // how far out along the raised front
    const hw = (t < 0.08 ? 1.6 + t * 16 : (3.1 + up * 1.6 * Math.sin(Math.min(1, wv * 1.3) * Math.PI * 0.9) - (t > 0.88 ? (t - 0.88) * 16 * (0.45 + up * 0.55) : 0)) * lump) * (1 - dead * 0.4);
    // the crawl's ripple: a hump that runs from the tail to the front along the part that lies on the floor
    const hump = onFloor ? Math.max(0, Math.cos(t * 6.28 * 1.4 - ph)) ** 3 * 1.6 * (1 - up) : 0;
    out.push([q[0], Math.min(q[1], 0) - (onFloor ? hw : 0) - hump, Math.max(0.6, hw)]);
  }
  return out;
}
export function drawMold(F, p) {
  const R = P.mold, G = P.gill, T = (q) => F.P(q), rs = p.rise || 0, cr = p.crash || 0, dead = p.dead || 0, ph = p.ph || 0, floor = Math.round(F.P([0, -0.5])[1]);
  const N = moldSpine(p), up = rs * (1 - cr);
  // the threads of the hyphae hanging from the underside of the hood: single pale strands, spaced, none at the lip
  if (up > 0.35) F.part((L) => {
    for (let i = Math.round(N.length * 0.4); i < N.length - 4; i += 3) {
      const a = N[i], b = N[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = dy / l, ny = -dx / l;   // the under side of the curve
      const q = [a[0] + nx * a[2] * 0.7, a[1] + ny * a[2] * 0.7]; if (q[1] > -5 || ny < -0.2) continue;
      const len = Math.min(-q[1] - 2, 3 + ((i * 7) % 5) + up * 3), sw = Math.sin(ph + i) * 0.8;
      trace(L, [T(q), T([q[0] + sw, q[1] + len * 0.5]), T([q[0] + sw * 1.6, q[1] + len])], G[(i & 1) ? 3 : 2]);
    }
  });
  F.part((L) => {
    const m = shape(L, taper(N, 3).map(T), false);
    const res = model(L, m, R, { floor, depth: 0.7, lo: 1, hi: 5, gamma: 1.1, rim: 1, rimW: 1.1, blur: 1, ao: [3, 0.4], amb: 0.25,
      // raised, the hood keeps the mat's light on its outer curve and crest: only inside the curl is it dark
      tone: (x, y, t) => t - dead * 1.2 + (up > 0.2 && y < floor - 5 ? up * 0.22 : 0) });
    // the rot: darker wet patches in the body, and the nap: the velvet catching the light in short tufts along the top
    for (let i = 2; i < N.length - 1; i += 2) {
      const a = N[i], b = N[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;   // the outer (upper) side
      const top = [a[0] - nx * a[2] * 0.55, a[1] - ny * a[2] * 0.55], low = [a[0] + nx * a[2] * 0.3, a[1] + ny * a[2] * 0.3];
      if ((i * 5) % 7 < 3) stamp(L, ['kk', '.k'], { k: R[2] }, T(low), [0, 0], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 1.2 });
      if ((i * 3) % 5 !== 1) trace(L, [T(top), T([top[0] + dx / l * 1.6, top[1] + dy / l * 1.6])], R[dead ? 4 : 6 - (i & 1)], { only: (x, y) => m.a(x, y) && res.f.d(x, y) < 1.6 && res.f.d(x, y) > 0.4 });
    }
    despeckle(L, { keep: (c) => c === R[6] });
  });
  // the pin mould: clumps of stalks standing out from the back of the mat, a pale spore head on each; on the hood they
  // fan out along its crest; thrown down, they lie back; dead, they droop and their heads go dark
  F.part((L) => {
    const clumps = [0.12, 0.16, 0.32, 0.46, 0.5, 0.66, 0.8, 0.84].map((f) => Math.round(f * (N.length - 1)));
    clumps.forEach((i, j) => {
      if (i >= N.length - 1) return; const a = N[i], b = N[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
      const base = [a[0] - nx * a[2] * 0.8, a[1] - ny * a[2] * 0.8], h = (3 + ((j * 5) % 3)) * (1 - dead * 0.4), sway = Math.sin(ph + j * 1.3) * 0.5 - cr * 1.6 + (dead ? 1.4 : 0);
      const tip = [base[0] - nx * h + dx / l * sway, base[1] - ny * h + dy / l * sway + (dead ? 1.5 : 0)];
      trace(L, [T(base), T(tip)], dead ? R[2] : R[4]);
      stamp(L, j % 3 === 1 ? ['h', 'c'] : ['hh', 'cs'], { h: G[dead ? 2 : 4], c: G[dead ? 1 : 3], s: G[dead ? 0 : 2] }, T(tip), [0, 1]);
    });
  }, { sep: R[0] });
  // the spores burst off it as it breaks
  if (cr > 0.3 && cr < 1 && rs > 0.9 && !dead && !p.hoist) F.part((L) => { const tip = N[N.length - 1]; for (let k = 0; k < 6; k++) { const a = (200 + k * 32) * Math.PI / 180, r = 4 + k % 3 * 2.5 + cr * 4, q = R0(T([tip[0] + Math.cos(a) * r, Math.min(-1, tip[1] + Math.sin(a) * r * 0.7)])); L.rect(q[0], q[1], 2, 1 + (k & 1), G[3 + (k & 1)]); } });
}

// ------------------------------------------------------------------------------------------------ the gazing ooze
// A heap of jaundiced bile that has swallowed the eyes of the dead and kept them: they hang in it, seen through the
// gel and dimmed by it, each turned its own way, and one great eye has come up through the front of the heap, wet,
// veined, held in a lid of gel. That eye rolls to fix him (aim 0 level, 1 up a little, 2 up steeply), kindles, its iris
// burning brighter and the gel round it lighting, and looses a bolt of bile; the heap rocks back with it. Drawn with the
// craft: a slumped outline cut by the floor, modelled in the bile ramp with light let through along its foot; the eyes
// in it are hand-pixelled, the great eye a modelled ball with an iris laid on it toward where it looks.
// Pose: aim (0..2), glow (0..1), blink, ph (the drift of the eyes in it, and its breathing), melt (dying), lean (+
// forward: the walk's slump), recoil (the bolt's kick)
const SMALLEYE = [
  { g: ['.ww.', 'wwik', 'wwkk', '.ww.'], a: [2, 2] },
  { g: ['.ww.', 'kiww', 'kkww', '.ww.'], a: [2, 2] },
  { g: ['.ww.', 'wiiw', 'wkkw', '.ww.'], a: [2, 2] },
];
export function drawGaze(F, p) {
  const R = P.bile, E = P.eye, I = P.iris, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  const aim = p.aim || 0, gw = p.glow || 0, mt = p.melt || 0, ph = p.ph || 0, ln = (p.lean || 0) - (p.recoil || 0) * 0.6 - aim * 0.12, br = Math.sin(ph) * 0.04;
  const w = 15 * (1 + mt * 0.45 + br), H = 21 * (1 - mt * 0.55 - br), cx = ln * 3, air = !!p.hoist;
  const U = (u, v) => [u * w + cx * Math.max(0, -v), v * H];
  // the great eye's place: high on the front, sinking as it melts
  const ec = U(0.5 + ln * 0.05, -0.74 + mt * 0.4), er = 5.6 * (1 - mt * 0.35);   // high in the front lobe, where the bolt leaves (12, -16 - aim * 3)
  F.part((L) => {
    // a slumped heap: the front lobe that holds the great eye, a sag, a lower lobe behind, a skirt spread on the flags,
    // a drip run down the front
    const top = [U(1.0, -0.3), U(1.02, -0.5), U(0.86, -0.82), U(0.5, -1.0), U(0.18, -0.92), U(0.0, -0.78), U(-0.24, -0.8), U(-0.58, -0.74), U(-0.86, -0.52), U(-1.02, -0.22)];
    // in the air its foot comes off the flags: the base drawn in and rounded underneath (most on the rise), hanging a drip
    const k = air ? (p.hoist >= 2 ? 0.74 : 0.88) : 1, low = (p.hoist || 0) - 0.6;
    const pts = air ? [U(1.04 * k, -0.14), ...top, U(-1.06 * k, -0.1), [-w * 0.62 * k, low - 1.4], [-w * 0.2, low - 0.2], [0, low], [w * 0.24, low - 0.2], [w * 0.62 * k, low - 1.4]]
      : [[w * 1.18, 0.8], U(1.12, -0.12), ...top, U(-1.16, -0.06), [-w * 1.2, 0.8], [0, 1.4]];
    const m = shape(L, pts.map(T));
    const glowAt = T(ec), glowR = er + 3 + gw * 3;
    const res = model(L, m, R, { floor, depth: 0.85, lo: 0.4, hi: 3.4, gamma: 1.15, rim: 1, rimW: 1.1, blur: 2, ao: [H * 0.4, 0.4], amb: 0.22,
      // a band a step lighter along its lit shoulder, a tone darker into the slumped skirt; the light let through the gel
      // along its foot, and round the great eye as it kindles
      tone: (x, y, t, f) => { const up = floor - y; let s = t; if (f.d >= 1 && f.d < 3.4 && up > H * 0.62 && x > T([-w * 0.3, 0])[0]) s = Math.max(s, t + 1); else if (up > 2 && up < H * 0.3 && f.d >= 1.2) s = Math.min(s, t - 0.9); if (up <= 2 && f.d >= 0.9) s = Math.max(s, 3.2); const d = Math.hypot(x + 0.5 - glowAt[0], y + 0.5 - glowAt[1]); if (gw > 0.1 && d < glowR) s = Math.max(s, 2 + gw * 2.6 * (1 - d / glowR)); return s; } });
    const inner = (x, y) => m.a(x, y) && res.f.d(x, y) > 1.6;
    // the eyes it has swallowed, hanging in it and drifting, dimmed by the gel over them
    const drift = [[-0.5, -0.5], [-0.1, -0.3], [-0.62, -0.24], [0.05, -0.72]];
    drift.forEach(([u, v], i) => { if (i === 3 && mt > 0.3) return; const e = SMALLEYE[i % 3], q = T(U(u + Math.sin(ph + i * 2) * 0.03, v + Math.cos(ph * 0.7 + i) * 0.03 + mt * 0.2)); stamp(L, e.g, { w: E[i === 3 ? 1 : 2], i: I[1], k: R[0] }, q, e.a, { only: inner }); });
    // a wet streak down the upper front shoulder, lit, so the gel reads wet and not as a flat paste
    trace(L, [T(U(0.62, -0.92)), T(U(0.84, -0.78)), T(U(0.96, -0.58)), T(U(0.98, -0.42))], R[4], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.9 && Math.hypot(x - glowAt[0], y - glowAt[1]) > er + 1 });
    trace(L, [T(U(0.7, -0.88)), T(U(0.86, -0.74))], R[5], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.9 && Math.hypot(x - glowAt[0], y - glowAt[1]) > er + 1 });
    // in the air a drip hangs from its underside
    if (air) stamp(L, ['dd', 'dd', 'D.', 'D.'], { d: R[2], D: R[3] }, T([w * 0.18, low - 3.6]), [0, 0]);   // it ends on the feet's line: no tick of it through the floor
    // a sheen on the gel where the light falls
    if (res.peak) stamp(L, ['.hh', 'hw.'], { h: R[5], w: R[4] }, res.peak, [1, 1], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 1 && Math.hypot(x - glowAt[0], y - glowAt[1]) > er + 1 });
    despeckle(L, { keep: (c) => c === R[5] || c === R[4] || c === I[1] || c === R[0] });
  });
  // the great eye: a wet white ball held in a lid of gel, veined, its iris turned toward where it looks
  F.part((L) => {
    const c = T(ec), rr = er, m = shape(L, Array.from({ length: 12 }, (_, i) => [c[0] + Math.cos(i * Math.PI / 6) * rr, c[1] + Math.sin(i * Math.PI / 6) * rr * 0.96]));
    const shut = p.blink ? 1 : 0;
    if (shut) {   // the gel closes over it: a lid with a dark seam across
      model(L, m, R, { depth: 0.8, lo: 2, hi: 4, blur: 0, rim: 1 });
      trace(L, [[c[0] - rr + 1, c[1] + 0.5], [c[0] + rr - 1, c[1] + 0.5]], R[1], { only: (x, y) => m.a(x, y) });
    } else {
      const res = model(L, m, E, { depth: 1, lo: 0, hi: 3, gamma: 0.85, blur: 1, amb: 0.35 });
      // the iris: a disc pushed toward where it looks, flattened as it turns off the front; the pupil; burning with glow
      const a = (aim * 32 + 8) * Math.PI / 180, off = rr * 0.42, ic = [c[0] + Math.cos(a) * off, c[1] - Math.sin(a) * off], irx = 3.1 - Math.cos(a) * 0.5, iry = 3.1 - Math.sin(a) * 0.6;
      const lit2 = Math.min(4, 1 + Math.round(gw * 3));
      L.ellipse(ic[0], ic[1], irx, iry, (x, y, u, v) => (m.a(x, y) ? (u * u + v * v > 0.55 ? I[Math.max(0, lit2 - 1)] : (u + v < -0.3 ? I[Math.min(4, lit2 + 1)] : I[lit2])) : 0));
      stamp(L, gw > 0.8 ? ['k', 'k', 'k'] : ['kk', 'kk'], { k: P.spider[0] }, [ic[0] - 0.4, ic[1] - (gw > 0.8 ? 1.2 : 0.8)], [0, 0], { only: (x, y) => m.a(x, y) });
      // red veins in from the rim on the shadowed side
      for (const [a0, l0] of [[205, 2.2], [150, 2]]) { const u = a0 * Math.PI / 180, q0 = [c[0] + Math.cos(u) * (rr - 0.6), c[1] + Math.sin(u) * (rr - 0.6)], q1 = [c[0] + Math.cos(u + 0.25) * (rr - l0), c[1] + Math.sin(u + 0.25) * (rr - l0)]; trace(L, [q0, q1], GORE_RED, { only: (x, y) => m.a(x, y) && L.get(x, y) !== I[lit2] }); }
      // the wet glint
      stamp(L, ['hh', 'h.'], { h: E[3] }, [c[0] + rr * 0.2, c[1] - rr * 0.62], [0, 0], { only: (x, y) => m.a(x, y) });
      despeckle(L, { keep: (c2) => c2 === E[3] || c2 === GORE_RED || c2 === P.spider[0] || I.includes(c2) });
    }
    // kindled, a ring of light runs round it in the gel
    if (gw >= 0.7 && !shut) { const ring = (r0, a0, a1, cc) => trace(L, Array.from({ length: 9 }, (_, i) => { const u = (a0 + (a1 - a0) * i / 8) * Math.PI / 180; return [c[0] + Math.cos(u) * r0, c[1] + Math.sin(u) * r0]; }), cc); ring(rr + 1.8, 180, 360, I[4]); ring(rr + 1.8, 0, 180, I[3]); }
    // the lid of gel round it: a lit lip over the top, a shadowed one under
    trace(L, Array.from({ length: 7 }, (_, i) => { const u = (200 + i * 23) * Math.PI / 180; return [c[0] + Math.cos(u) * (rr + 0.8), c[1] + Math.sin(u) * (rr + 0.8)]; }), R[5]);
    trace(L, Array.from({ length: 5 }, (_, i) => { const u = (30 + i * 30) * Math.PI / 180; return [c[0] + Math.cos(u) * (rr + 0.6), c[1] + Math.sin(u) * (rr + 0.6)]; }), R[2]);
  }, { sep: R[1] });
}
const GORE_RED = GORE.blood[2];

// ------------------------------------------------------------------------------------------------ the vault drip
// (set 3, 20 December 2026) A gob of the cellar's green gel that has crept up onto the vault and hangs there: a foot
// spread on the stone, a neck, and a heavy bead with two beady eyes turned down on whoever walks under it. It draws
// itself out (the neck thins to a thread, the bead swells and sinks), lets go as a teardrop with its thread whipping
// after it, bursts flat on the flags and gathers itself into a small leaning drop that keeps the pinched curl where it
// broke from its thread; that curl rides behind the crown as it creeps. It creeps the way a drop runs: the front pours
// forward and stops, the back draws in after it.
// Pose (hanging: the vault on y = 0, the body below): hang, len (0 a bead .. 1 drawn out), sway (the bead swung aside),
//   blink, bead (a drop of water gathering at its tip, 0..1), tear (letting go: the neck parts)
// (falling: its lowest point on y = 0) fall, wob (the thread's wave)
// (on the floor) fx, rx (its front and back edge on the flags), h (its height), lean (the crown's lag, + forward),
//   or flat (0 a drop .. 1 burst flat .. 1.2 a puddle), spl (droplets flung out), eye ('open' | 'shut' | 'mean'), curl
const DR = P.slime.slice(1);
const DEYE = { open: ['kw', 'kk'], shut: ['..', 'kk'], mean: ['k.', 'kk'] };
export function drawDrip(F, p) {
  const R = DR, T = (q) => F.P(q), eyes = (L, m, e1, e2, kind) => { for (const q of [e1, e2]) stamp(L, DEYE[kind] || DEYE.open, { k: R[0], w: R[6] }, T(q), [0, 0], { only: (x, y) => m.a(x, y) }); };
  if (p.hang) {
    const ln = p.len || 0, sw = p.sway || 0, by = 7 + ln * 15.5, br = 4.7 + ln * 1.1, nw = lerp(5.6, 1.3, Math.min(1, ln * 1.25)), fw = lerp(10, 6.6, ln), bot = by + br;
    const cx = (y) => sw * Math.pow(clamp(y / bot), 1.6);
    const half = (y) => { const foot = y < 3.2 ? nw + (fw - nw) * Math.pow(1 - y / 3.2, 2.2) : nw, d = (y - by) / br, bead = Math.abs(d) < 1 ? br * Math.sqrt(1 - d * d) : 0, tip = y > by ? 0 : nw; return Math.max(y > by ? bead : Math.max(foot, bead), y <= by ? Math.min(tip, foot) : 0); };
    F.part((L) => {
      const left = [], right = []; for (let y = 0; y <= bot + 0.01; y += 1.25) { const yy = Math.min(y, bot - 0.2), w = Math.max(0.5, half(yy)); left.push([cx(yy) - w, yy]); right.push([cx(yy) + w, yy]); }
      const m = shape(L, [[-fw, -0.6], ...left, [cx(bot), bot + 0.5], ...right.reverse(), [fw, -0.6]].map(T));
      const top = Math.round(T([0, 0])[1]);
      const res = model(L, m, R, { depth: 1, lo: 1, hi: 4, gamma: 1.1, blur: 2, rim: 1, rimW: 1.1, tone: (x, y, t) => (y - top < 2 ? t - 1.2 : y - top < 3 ? t - 0.5 : t) });
      for (let x = 0; x < L.w; x++) if (L.a(x, top - 1)) L.px(x, top - 1, 0);   // nothing above the vault's face
      // the glue it hangs by: two short roots of gel at the foot's ends
      for (const s of [-1, 1]) { const q = R0(T([s * (fw + 1.4), 0])); L.rect(q[0] - (s < 0 ? 1 : 0), q[1], 2, 1, R[2]); }
      const k = p.blink ? 'shut' : p.eye || 'open';
      eyes(L, m, [cx(by) - 1.4, by + 0.2], [cx(by) + 1.8, by - 0.4], k);
      stamp(L, ['.w', 'wh'], { w: R[6], h: R[5] }, T([cx(by) + br * 0.45, by - br * 0.55]), [0, 0], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.8 });
      if (ln > 0.3) trace(L, [T([cx(4) + 0.4, 3.4]), T([cx(by - br) + 0.4, by - br - 0.6])], R[5], { only: (x, y) => m.a(x, y) });   // the light down the thread
      despeckle(L, { keep: (c) => c === R[6] || c === R[0] || c === R[5] });
    });
    if (p.bead) F.part((L) => { const q = R0(T([cx(bot), bot + 0.4])), n = Math.round(1 + p.bead * 2); L.rect(q[0], q[1], 1, n, R[4]); L.rect(q[0], q[1] + n - 1, 2, 1, R[5]); });
    return;
  }
  if (p.fall) {   // a teardrop: the bead below, the thread it broke from whipping above it
    const wob = p.wob || 0, r = 6.4, cy = -7.6;
    F.part((L) => {
      const tail = [[0.4, cy - 4.4, 3.4], [wob * 0.6, cy - 8, 1.9], [-wob * 1.4, cy - 12.5, 1.2], [wob * 1.6, cy - 16.5, 0.6]];
      const pts = []; for (let a = 0; a < 360; a += 20) { const t = (a * Math.PI) / 180; pts.push([Math.cos(t) * r, cy - Math.sin(t) * r * (Math.sin(t) < 0 ? 1 : 0.86)]); }   // round underneath: a drop in the air
      const m = union(shape(L, pts.map(T)), shape(L, taper(tail.map(([x, y, w]) => [...T([x, y]), w]), 4), false));
      const res = model(L, m, R, { depth: 1, lo: 1, hi: 4, gamma: 1.1, blur: 2, rim: 1, rimW: 1.1 });
      eyes(L, m, [-0.8, cy + 0.6], [2.6, cy + 0.2], 'mean');
      stamp(L, ['.w', 'wh'], { w: R[6], h: R[5] }, T([2.6, cy - 3.4]), [0, 0], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.8 });
      despeckle(L, { keep: (c) => c === R[6] || c === R[0] || c === R[5] });
    });
    F.part((L) => { for (const [x, y] of [[-wob * 2 - 1, cy - 20.4], [wob * 1.2 + 2, cy - 24]]) { const q = R0(T([x, y])); L.rect(q[0], q[1], 2, 1, R[4]); L.px(q[0], q[1] + 1, R[3]); } });
    return;
  }
  const fl = p.flat || 0, fx = p.fx ?? 9 + fl * 6.4, rx = p.rx ?? -(9 + fl * 6.4), H = p.h ?? Math.max(2.6, 12.6 - fl * 8.6), ln = p.lean || 0, w = (fx - rx) / 2, mx = (fx + rx) / 2, cl = ln * w * 0.3;
  const U = (u, v) => [mx + u * w + cl * Math.max(0, -v) * 1.15, v * H], floor = Math.round(T([0, -0.5])[1]);
  F.part((L) => {
    const body = shape(L, [[fx * 1.06, 0.8], U(1.0, -0.2), U(0.9, -0.56), U(0.56, -0.9), U(0.1, -1.0), U(-0.36, -0.95), U(-0.8, -0.66), U(-1.0, -0.28), [rx * 1.08, 0.8], [mx, 1.4]].map(T));
    // the curl where it parted from its thread: on the back of the crown, lagging it
    const cq = U(-0.16, -0.98), curl = fl < 0.6 && p.curl !== 0 ? shape(L, taper([[cq[0], cq[1] + 1, 1.5], [cq[0] - 1.6 - ln * 1.2, cq[1] - 1.9, 1.1], [cq[0] - 3.6 - ln * 2.2, cq[1] - 2.3, 0.6], [cq[0] - 4.6 - ln * 2.6, cq[1] - 1.1, 0.4]].map(([x, y, k]) => [...T([x, y]), k]), 4), false) : null;
    const m = curl ? union(body, curl) : body;
    const glow = (x, y, t, f) => { const up = floor - y; return up <= 2 && f.d >= 0.9 ? Math.max(t, 2.6 + (up === 1 ? 0.6 : 0)) : t; };
    const res = model(L, m, R, { floor, depth: 1, lo: 1, hi: 4, gamma: 1.1, ao: [H * 0.5, 0.4], blur: 2, rim: 1, rimW: 1.1, tone: glow });
    const kind = p.eye || (fl > 0.9 ? 'shut' : 'open'), ey = -H * 0.6;
    if (H > 4.5) eyes(L, m, [mx + w * 0.16 + cl * 0.8, ey + 0.6], [mx + w * 0.56 + cl * 0.7, ey], kind);
    else { const q = R0(T([mx + w * 0.3, -2.2])); if (fl < 1.15) { L.rect(q[0], q[1], 2, 1, R[0]); L.rect(q[0] + 4, q[1], 2, 1, R[0]); } }
    if (res.peak && H > 6) stamp(L, ['.ww', 'wh.'], { w: R[6], h: R[5] }, res.peak, [1, 1], { only: (x, y) => m.a(x, y) });
    else if (H <= 6) { const q = R0(T([mx + w * 0.34, -H + 0.8])); stamp(L, ['ww'], { w: R[5] }, q, [0, 0], { only: (x, y) => m.a(x, y) }); }
    despeckle(L, { keep: (c) => c === R[6] || c === R[0] || c === R[5] });
  });
  // droplets flung out where it bursts on the flags
  if (p.spl) F.part((L) => { for (const s of [-1, 1]) { const d = 3 + p.spl * 4, q = R0(T([(s > 0 ? fx : rx) + s * d, -1 - (p.spl < 0.6 ? 3 : 0)])); L.rect(q[0], q[1], 2, 1, R[4]); L.rect(q[0], q[1] + 1, 2, 1, R[2]); if (p.spl > 0.7) { const q2 = R0(T([(s > 0 ? fx : rx) + s * (d + 4), -1])); L.rect(q2[0], q2[1], 2, 1, R[3]); } } });
}
