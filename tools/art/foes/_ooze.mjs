// The oozes' second pass (20 December 2026): the cellar slime, the ink blot, quicksilver, the bubbling ooze and the acid
// jelly, drawn with the craft (_craft.mjs) on the rigs and clips slimes.mjs already had. Each body is an outline through
// control points in its own space (x forward, y down, the floor on y = 0) that the pose pushes about (squash, the crown's
// lag, a lean into the rush), raised into a lit form by model(), then the hand-pixelled parts: eyes, mouths, glints,
// what floats inside. Painter space and pose words are slimes.mjs's; the clips, their timing and their hit frames are
// unchanged.
import { C, clamp, lerp } from './_wild.mjs';
import { FOES_BEASTS as P, ZOMBIE } from '../palette.mjs';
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
  const U = (u, v) => [u * w + cx * Math.max(0, -v) * 1.1, v * H];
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
      fn: (x, y, s, f) => (heart && heart.a(x, y) && f.d > 1.4 && floor - y > 2 ? Math.min(s, 2) : s) });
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
// whose tip sweeps back like the flick of a pen, three pale slits across the hood for eyes. It reads by its gloss: a
// moon rim down the lit side and a hard window on the hood. Pose: rear (0 a pool .. 1 a column), fling (-1 drawn back
// .. 1 whipped forward), air (balled up in a hop), spread (dying: a stain)
const PALE = P.silk;
export function drawInk(F, p) {
  const R = P.ink, rr = p.rear || 0, fl = p.fling || 0, air = p.air || 0, sp = p.spread || 0, T = (q) => F.P(q);
  const pool = (13 + sp * 11) * (1 - air * 0.55), hgt = (10 + rr * 18 - air * 3) * (1 - sp * 0.85), up = air ? 3 : 0;
  const hc = [fl * 8 - rr * 2.5, -hgt - up], rh = (5.2 - Math.abs(fl) * 0.6) * (1 - sp * 0.5), W = [PALE[3], R[5]];
  F.part((L) => {
    // the pool: a flat lobed puddle, lit along its far rim
    const pm = air > 0.5 ? null : shape(L, [[-pool, 0.8], [-pool * 0.92, -1.4], [-pool * 0.6, -2.2], [-pool * 0.2, -2.8 - rr * 0.6], [pool * 0.25, -2.6], [pool * 0.66, -2.1], [pool * 0.95, -1.2], [pool * 1.02, 0.8]].map(T));
    // the column: thick at the pool, a neck, the hood; its spine bends back for the throw and whips through
    const sp0 = [-1, 0.5 - up], sp1 = [-1 + fl * 1.5 - rr * 0.6, -hgt * 0.38 - up], sp2 = [fl * 4.5 - rr * 2, -hgt * 0.72 - up];
    const col = sp < 0.9 ? shape(L, taper([[...sp0, 7.2 * (1 - sp * 0.5)], [...sp1, 4.8], [...sp2, 3.4], [hc[0], hc[1] + rh * 0.4, 3.2]]).map(T), false) : null;
    // the hood: round in front, its tip swept back and up like a pen's flick (it lags the whip)
    const lag = -fl * 1.6, hood = sp < 0.9 ? shape(L, [[rh, 0], [rh * 0.78, rh * 0.74], [0, rh * 0.95], [-rh * 0.8, rh * 0.55], [-rh * 1.05, -rh * 0.15], [-rh * 1.5 + lag, -rh * 0.95], [-rh * 1.05 + lag * 0.6, -rh * 1.3], [-rh * 0.2, -rh * 1.1], [rh * 0.68, -rh * 0.78]].map(([x, y]) => T([hc[0] + x, hc[1] + y]))) : null;
    const parts = [pm, col, hood].filter(Boolean); if (!parts.length) return;
    const m = union(...parts), floor = Math.round(F.P([0, -0.5])[1]);
    const res = model(L, m, R, { floor: air > 0.5 ? undefined : floor, depth: 0.8, lo: 0, hi: 3, gamma: 1.3, rim: 2, rimW: 1.2, blur: 1 });
    // the gloss: a run of light down the lit side of the column, a window on the hood
    if (col) for (let t = 0.25; t <= 0.8; t += 0.18) { const q = [lerp(sp0[0], sp2[0], t) + (5.6 - t * 3.6) * 0.62, lerp(sp0[1], sp2[1], t) - 0.4], g = R0(T(q)); if (m.a(g[0], g[1]) && m.a(g[0] + 1, g[1])) { L.px(g[0], g[1], R[5]); L.px(g[0], g[1] - 1, R[4]); } }
    if (hood) stamp(L, ['.ww', 'wr.'], { w: W[0], r: R[5] }, T([hc[0] + rh * 0.3, hc[1] - rh * 0.6]), [1, 1], { only: (x, y) => m.a(x, y) });
    // the eyes: three pale slits across the hood, the middle one taller
    if (hood && sp < 0.6) for (let i = 0; i < 3; i++) { const q = R0(T([hc[0] - 1.6 + i * 2.2, hc[1] + 0.6 - (i === 1 ? 0.8 : 0)])); for (let k = 0; k < (i === 1 ? 3 : 2); k++) if (m.a(q[0], q[1] + k)) L.px(q[0], q[1] + k, PALE[i === 1 ? 3 : 2]); }
    if (pm) for (const [x0, x1] of [[-pool * 0.7, -pool * 0.45], [pool * 0.35, pool * 0.6]]) trace(L, [T([x0, -2]), T([x1, -2.2])], R[4], { only: (x, y) => m.a(x, y) && res.f.d(x, y) < 1.6 && !m.a(x, y - 1) });
    despeckle(L, { keep: (c) => c === PALE[3] || c === PALE[2] || c === W[0] });
  });
  // ink flung from the hood as it whips through: drops in a fan, each a drop with a glint
  if (fl > 0.3 && sp < 0.6) F.part((L) => { for (let i = 0; i < 4; i++) { const a = (110 - i * 30) * Math.PI / 180, q = R0(T([hc[0] + Math.sin(a) * (9 + fl * 4), hc[1] + Math.cos(a) * (9 + fl * 4)])); L.rect(q[0], q[1], 2, 2, R[2]); L.px(q[0] + 1, q[1], R[4]); } });
}

// ------------------------------------------------------------------------------------------------ quicksilver
// A heavy bead of living mercury, mirror-bright: it does not wet the flags, so its foot is pulled in under its widest
// girth; it reflects the vault's dark over its crown, a bright line of the far wall across its middle and the floor
// below, and a white window where the light falls. One dark bead of an eye leans the way it runs. Pose: lean
// (stretched forward in the rush, beads shed behind), sq, bead (one small bead)
const MIRROR = (R, f, x, y, ry) => {   // which band of the room a pixel of chrome reflects (view straight on)
  const n = f.n(x, y), r = 2 * n[2] * n[1];   // the reflected ray's height: < 0 up into the vault, > 0 down to the floor
  if (f.d(x, y) < 1.1 && n[0] * L2[0] + n[1] * L2[1] > 0.3) return 5;
  return r < -0.62 ? 1 : r < -0.28 ? 2 : r < -0.02 ? 4 : r < 0.12 ? 5 : r < 0.5 ? 3 : 2;
};
export function drawMerc(F, p) {
  const R = P.mercury, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  if (p.bead) {
    const s = p.sq || 0, w = 4 + s, h = 7 - s * 2;
    F.part((L) => { const m = shape(L, [[0.5 * w, 0.3], [w, -h * 0.45], [0.55 * w, -h * 0.92], [-0.4 * w, -h], [-w, -h * 0.5], [-0.55 * w, 0.3]].map(T)); const f = inflate(m, {}); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, R[MIRROR(R, f, x, y)]); stamp(L, ['ww'], { w: R[6] }, T([w * 0.2, -h * 0.78]), [0, 0], { only: (x, y) => m.a(x, y) }); });
    return;
  }
  const ln = p.lean || 0, sq = p.sq || 0, w = 11 + ln * 4 + sq * 3, H = 15 - ln * 3 - sq * 4, tail = Math.max(0, ln);
  const U = (u, v) => [u * w, v * H];
  F.part((L) => {
    // beads it sheds behind it in the rush
    if (tail > 0.2) for (let i = 1; i <= 3; i++) { const c = [-w - 2 - i * 5 * tail, -2.4], r = 2.6 - i * 0.5; const m = shape(L, [[c[0] + r, c[1] + r * 0.8], [c[0] + r, c[1] - r * 0.4], [c[0], c[1] - r], [c[0] - r, c[1] - r * 0.3], [c[0] - r * 0.8, c[1] + r * 0.8]].map(T)); const f = inflate(m, {}); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, R[MIRROR(R, f, x, y)]); }
  });
  F.part((L) => {
    const pts = [U(0.5, 0.06), U(0.93, -0.2), U(1.0, -0.44), U(0.84, -0.78), U(0.4, -1), U(-0.3, -0.98), U(-0.82 - tail * 0.2, -0.72), U(-1.0 - tail * 0.45, -0.36 + tail * 0.1), U(-0.86 - tail * 0.6, -0.12), U(-0.48, 0.06)];
    const m = shape(L, pts.map(T)), f = inflate(m, { depth: 0.95 });
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, R[MIRROR(R, f, x, y) - (y >= floor - 1 ? 1 : 0)]);
    // the window where the light falls, and its reflection's second glint on the lower front
    let best = -1, pk = null; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y) && f.d(x, y) >= 1.5) { const v = lit(f.n(x, y)); if (v > best) { best = v; pk = [x, y]; } }
    if (pk) stamp(L, ['.www', 'ww..'], { w: R[6] }, pk, [2, 1], { only: (x, y) => m.a(x, y) });
    stamp(L, ['ww'], { w: R[5] }, T(U(0.55, -0.22)), [0, 0], { only: (x, y) => m.a(x, y) && f.d(x, y) > 1 });
    // the eye: one dark bead leaning the way it runs, a glint in it
    const e = R0(T(U(0.5 + ln * 0.2, -0.6))); stamp(L, ['kw', 'kk'], { k: R[0], w: R[5] }, e, [0, 0], { only: (x, y) => m.a(x, y) });
    despeckle(L, { keep: (c) => c === R[6] || c === R[0] || c === R[5] });
  });
}

// ------------------------------------------------------------------------------------------------ the bubbling ooze
// A squat heap of foul suds, darker than any lamp: its skin crowded with bubbles in clusters (each a lit cap and a dark
// underside), a ringed vent on its crown out of which it swells a bubble and lets it go. Pose: bub (0..1), sq, ph
export function drawBubbler(F, p) {
  const R = P.bubble, sq = p.sq || 0, b = p.bub || 0, ph = p.ph || 0, w = 14 + sq * 3, H = 16 - sq * 4, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  const U = (u, v) => [u * w, v * H], vent = U(0.4, -0.98 - b * 0.06);
  F.part((L) => {
    // a heap with a crater raised on its crown toward the front: the vent's lip stands proud of the line of the back
    const pts = [[w * 1.06, 0.8], U(1.0, -0.3), U(0.84, -0.66), U(0.6, -0.86), U(0.56, -1.04 - b * 0.06), U(0.48, -1.08 - b * 0.06), U(0.3, -1.06 - b * 0.06), U(0.22, -0.94), U(-0.1, -0.92), U(-0.5, -0.84), U(-0.86, -0.56), U(-1.04, -0.2), [-w * 1.08, 0.8], [0, 1.4]];
    const m = shape(L, pts.map(T));
    const res = model(L, m, R, { floor, depth: 0.85, lo: 0, hi: 3, gamma: 1.15, rim: 1, rimW: 1.1, blur: 2, ao: [H * 0.45, 0.4], contact: 1 });
    // the suds: bubbles in clusters that ride up its skin with ph, each a lit arc over a dark one round a clear middle
    const B4 = ['.ll.', 'l..d', 'l..d', '.dd.'], B3 = ['.l.', 'l.d', '.d.'], pal = { l: R[4], d: R[0] };
    const spots = [[0.66, -0.5, B4], [0.88, -0.3, B3], [-0.08, -0.62, B4], [0.18, -0.4, B3], [-0.52, -0.5, B4], [-0.3, -0.3, B3], [-0.8, -0.26, B3], [0.42, -0.2, B3]];
    spots.forEach(([u, v, g], i) => stamp(L, g, pal, T(U(u + Math.sin(ph + i * 1.7) * 0.03, v - ((ph * 0.16 + i * 0.37) % 1) * 0.08)), [1, 1], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 1.1 }));
    // the vent: a dark throat inside the crater's lit lip
    const vq = R0(T(vent)), open = 1 + Math.round(b * 1.4);
    for (let x = -2; x <= 1; x++) for (let y = 0; y < open; y++) if (m.a(vq[0] + x, vq[1] + y + 1)) L.px(vq[0] + x, vq[1] + y + 1, R[0]);
    for (let x = -2; x <= 1; x++) if (m.a(vq[0] + x, vq[1])) L.px(vq[0] + x, vq[1], R[4]);
    // the wet window where the light falls
    if (res.peak) stamp(L, ['.ww', 'wh.'], { w: R[5], h: R[4] }, res.peak, [1, 1], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 1 });
    despeckle(L, { keep: (c) => c === R[4] || c === R[0] || c === R[5] });
  });
  // the bubble swelling out of the vent: a ring with the dark seen through it and a glint
  if (b > 0.05) F.part((L) => { const q = add2(vent, [b * 2, -2 - b * 6]), r = 2 + b * 4.4, c = T(q); L.ellipse(c[0], c[1], r, r, (x, y, u, v) => { const d = u * u + v * v; return d > 0.62 ? R[(u + v) < -0.5 ? 4 : 3] : ((((x >> 1) + y) & 1) === 0 ? R[1] : 0); }); stamp(L, ['ww', 'w.'], { w: R[5] }, [c[0] + r * 0.1, c[1] - r * 0.6], [0, 0]); });
}
const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];

// ------------------------------------------------------------------------------------------------ the acid jelly
// A bell of blue jelly adrift in the damp: its crown lit, its frilled rim brighter where the membrane thins, four acid
// gonads seen through it, two frilled oral arms under it and long tendrils that trail its pulse a beat behind. Over him
// it clenches and acid beads at the arms' tips. Pose: pulse (0 open .. 1 clenched), sway, drip, dead (deflated)
export function drawJelly(F, p) {
  const R = P.jelly, A = P.acid, pl = p.pulse || 0, sw = p.sway || 0, dead = p.dead || 0, T = (q) => F.P(q);
  const bw = 13 - pl * 4 + dead * 4, bh = 9 + pl * 4 - dead * 5, bc = [0, -30 + pl * 2 + dead * 22], rimY = bh * 0.22;
  // the tendrils first (behind): five threads from the lappets, lit, swaying a beat behind the bell; dead, they lie
  F.part((L) => {
    for (let i = 0; i < 5; i++) {
      const x0 = (i - 2) * bw * 0.42, len = (17 + ((i * 7) % 3) * 4) * (1 - dead * 0.5), pts = [];
      for (let j = 0; j <= 6; j++) { const t = j / 6; pts.push([bc[0] + x0 + Math.sin(t * 2.4 + i * 1.7 + sw) * (0.6 + t * 2.6) - pl * t * 2.4 * Math.sign(x0 || 1) + dead * t * (i - 2) * 3, bc[1] + rimY + t * len * (1 - dead * 0.7)]); }
      const s = spline(pts, false, 3); for (let k = 0; k + 1 < s.length; k++) trace(L, [T(s[k]), T(s[k + 1])], k < s.length * 0.5 ? R[5] : R[4]);
    }
  });
  // the oral arms: two frilled ribbons from under the crown, lagging the pulse
  F.part((L) => {
    for (const side of [-1, 1]) {
      const base = [bc[0] + side * 2, bc[1] + rimY - 1], pts = []; for (let j = 0; j <= 4; j++) { const t = j / 4; pts.push([base[0] + side * (1 + t * 1.5) + Math.sin(t * 3 + sw + side) * 1.6 - pl * side * t * 1.5, base[1] + t * (11 - dead * 5) + pl * t * 2, 2.2 - t * 1.4]); }
      const m = shape(L, taper(pts).map(T), false); model(L, m, A, { lo: 1, hi: 4, depth: 0.6, blur: 0 });
      for (let j = 1; j < 4; j++) { const q = R0(T([pts[j][0] + (j & 1 ? 1.4 : -1.4), pts[j][1]])); if (!m.a(q[0], q[1])) L.px(q[0], q[1], A[3]); }   // the frill: a lobe off the edge
      if (p.drip) { const q = R0(T([pts[4][0], pts[4][1] + 2])); L.rect(q[0], q[1], 2, 2, A[5]); L.px(q[0], q[1] + 2, A[4]); L.px(q[0] + 1, q[1], A[6]); }
    }
  });
  // the bell: a dome, its rim cut in lappets; the membrane thins and brightens toward the rim
  F.part((L) => {
    const pts = [[bw, rimY], [bw * 0.94, -bh * 0.38], [bw * 0.64, -bh * 0.88], [0, -bh], [-bw * 0.64, -bh * 0.88], [-bw * 0.94, -bh * 0.38], [-bw, rimY]];
    for (let i = 0; i <= 6; i++) pts.push([-bw + (i / 6) * bw * 2, rimY + (i & 1 ? 1.8 : 0.2) - Math.abs(i / 3 - 1) * 0.6]);
    const m = shape(L, pts.map(([x, y]) => T([bc[0] + x, bc[1] + y])));
    const rimRow = Math.round(T([0, bc[1] + rimY - 2])[1]);
    model(L, m, R, { depth: 0.8, lo: 1, hi: 4, gamma: 1.1, rim: 1, rimW: 1.1, blur: 1, fn: (x, y, s) => (y >= rimRow ? s + 1 : s) });
    // the gonads: four acid horseshoes seen through the crown (three face us), dimmed by the jelly over them
    for (const [gx, gy] of [[-bw * 0.42, -bh * 0.46], [0, -bh * 0.62], [bw * 0.42, -bh * 0.46]]) stamp(L, ['.aa.', 'a..a', 'b..b'], { a: A[4], b: A[3] }, T([bc[0] + gx, bc[1] + gy]), [2, 1], { only: (x, y) => m.a(x, y) });
    stamp(L, ['.ww', 'wh.'], { w: R[6], h: R[5] }, T([bc[0] + bw * 0.36, bc[1] - bh * 0.78]), [1, 1], { only: (x, y) => m.a(x, y) });
    despeckle(L, { keep: (c) => c === R[6] || c === A[4] || c === A[3] });
  }, { sep: R[0] });
}
