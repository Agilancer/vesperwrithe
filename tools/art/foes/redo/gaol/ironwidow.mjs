// The Iron Widow (the Gaol), remade from scratch. A walking iron maiden: a riveted black-iron casket cast in the shape
// of a veiled woman, a serene iron face weeping rust, two iron straps about her, stubby clawed feet, and a front that
// swings wide on rows of bright spikes and a red-lit hollow. She faces right, her feet on y = 0. She is one rigid
// casting drawn in a frame of its own (it leans and hops; nothing is turned as a picture); the chains off her
// shoulders are cloth the game hangs on her (src/foes/redo/ironwidow.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, smear, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';

const K = { w: 9, h: 52 };
const { FOES_GARRISON: G, ENV } = PAL;
const IRON = ENV.iron, RUST = G.copper, STEEL = G.steel, RED = G.motley, FIRE = ENV.flame, DUSTC = [ENV.bark[3], ENV.bark[4], ENV.iron[3]];
const GLOW = new Set([RED[4], FIRE[2], FIRE[3]]);

// her face, cast in the iron (pivot: its chin): shut eyes, a small mouth, rust run from the eyes
const FACE = grid(`
  ..5665..
  .566665.
  .5m66m5.
  .5mm6mm.
  .56r66r.
  .566r65.
  .5666r5.
  ..5mm5..
  ..5665..
  ...55...`, { 5: STEEL[4], 6: STEEL[6], m: IRON[0], r: RUST[3] });

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
const SHELL = [[3, -9.8], [9, -11], [18, -9.4], [26, -7.4], [33, -8.8], [38, -9.6], [45, -7.4], [50, -3.4], [51.4, 1], [48.6, 5.4], [43, 7], [39.6, 6], [33, 8.6], [26, 7.2], [18, 9.2], [9, 10.4], [3, 8.8]];
// a foot: a stub of iron with three claws (frame px)
function foot(L, q, far) { const I = far ? dim(IRON, 1) : IRON; sculpt(L, [add(q, [-3, -5]), add(q, [3, -5]), add(q, [5, -1]), add(q, [5, 0]), add(q, [-4, 0])], I, { bevel: 1.4, base: 0.5, contrast: 0.6 }); for (const dx of [1, 4, 7]) L.poly([add(q, [dx - 1.4, -2]), add(q, [dx + 1.6, 0]), add(q, [dx - 1.4, 0])], I[4]); }

// p: x, y (off the floor), lean, sq (squash: 1 tall .. 0.8), open (0 shut .. 1 wide), glow (0..3), feet [near dx, far dx], lit
const base = () => ({ x: 0, y: 0, lean: 0, sq: 1, open: 0, glow: 0, feet: [5, -4], fy: [0, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const J = joint(P([p.x, -4 - p.y]), 180 - p.lean, 2), A = (s, t) => J.at(s * p.sq, t * (2 - p.sq)), wA = (s, t) => W(A(s, t));
  st.part((L) => { foot(L, P([p.x + p.feet[1], -p.fy[1] - p.y]), true); });
  // ---- the door, swung out before her (drawn first when it is wide, so its inside shows past her)
  const o = p.open, hinge = [[6, 9], [38, 8]];
  const door = (L) => {
    const fw = o * 15, a0 = A(hinge[0][0], hinge[0][1]), a1 = A(hinge[1][0], hinge[1][1]), d = dir(90 - p.lean), b0 = add(a0, d, fw), b1 = add(a1, d, fw), u = dir(180 - p.lean);
    const m = sculpt(L, [a0, a1, add(b1, u, 2), add(b0, u, -2)], IRON, { bevel: 2, base: 0.44, contrast: 0.6 });
    for (let k = 1; k < 6; k++) for (const r of [0.3, 0.72]) { const q = mix(mix(a0, a1, k / 6), mix(b0, b1, k / 6), r); if (fw > 5) L.poly([add(q, u, 1.6), add(q, u, -1.6), add(q, [-(3 + o * 3), 0])], (x, y) => (y < q[1] ? STEEL[6] : STEEL[4])); }   // the spikes on its inside
    L.line(R(b0[0]), R(b0[1]), R(b1[0]), R(b1[1]), IRON[5]); return m;
  };
  // ---- the casket: one casting, hard-lit, two straps riveted about it
  st.part((L) => {
    const m = sculpt(L, SHELL.map(([s, t]) => A(s, t)), IRON, { bevel: 5, base: 0.6, contrast: 0.8, dome: 0.12, spec: 0.5 });
    for (let s = 8; s < 46; s++) { const q = A(s, s > 36 ? -8.6 : -9.4).map(R); for (const dx of [0, 1, 2]) if (m.a(q[0] + dx, q[1]) && !m.a(q[0] + dx - 1, q[1])) { L.px(q[0] + dx, q[1], STEEL[5]); break; } }
    for (let t = -6; t < 2; t++) { const q = A(50.4 - Math.abs(t + 1) * 0.3, t).map(R); for (const dy of [0, 1, 2]) if (m.a(q[0], q[1] + dy) && !m.a(q[0], q[1] + dy - 1)) { L.px(q[0], q[1] + dy, STEEL[6]); break; } }
    for (const s of [12, 31]) { L.poly([A(s - 1.6, -11), A(s + 1.6, -11), A(s + 1.6, 11), A(s - 1.6, 11)], (x, y) => (m.a(x, y) ? IRON[1] : 0)); for (const t of [-7, -3, 1, 5]) { const q = A(s, t).map(R); if (m.a(q[0], q[1])) { L.px(q[0], q[1], STEEL[6]); L.px(q[0] + 1, q[1] + 1, IRON[0]); } } const e0 = A(s + 1.6, -9).map(R), e1 = A(s + 1.6, 8).map(R); for (let k = 0; k <= 16; k++) { const x = R(e0[0] + ((e1[0] - e0[0]) * k) / 16), y = R(e0[1] + ((e1[1] - e0[1]) * k) / 16); if (m.a(x, y)) L.px(x, y, IRON[4]); } }
    for (const [s0, t, n] of [[40, -6, 14], [28, -8, 9], [22, 3, 12], [44, 0, 8]]) for (let k = 0; k < n; k++) { const q = A(s0 - k, t + ((k * 7) % 3 === 0 ? 0.6 : 0)).map(R); if (m.a(q[0], q[1]) && k % 5 !== 4) L.px(q[0], q[1], RUST[k < 3 ? 3 : 2]); }   // rust weeping down her
    for (const t of [-6, -2.6]) { const a = A(46, t).map(R), b = A(34, t - 2.4).map(R); L.line(a[0], a[1], b[0], b[1], IRON[1]); }   // the folds of the veil, cast in
    const gl = A(47, -5.4).map(R); L.rect(gl[0], gl[1], 2, 3, IRON[5]); const g2 = A(26, -8).map(R); L.rect(g2[0], g2[1], 1, 5, IRON[5]);
    st.stamp(L, FACE, [3, 9], wA(38, 5));
    if (o > 0.15) {   // the hollow: dark, red-lit, a row of spikes down its far side
      const h = [A(8, 3), A(36, 2.6), A(37, 8), A(7, 8.4)]; L.poly(h, (x, y) => (m.a(x, y) ? (p.glow > 1 ? RED[2] : RED[1]) : 0));
      if (p.glow) { const c = A(22, 5.6); L.poly([add(c, [-2, -9]), add(c, [2, -6]), add(c, [3, 6]), add(c, [-1, 9]), add(c, [-3, 2])], (x, y) => (m.a(x, y) ? (p.glow > 2 ? FIRE[2] : RED[3]) : 0)); if (p.glow > 2) L.rect(R(c[0]), R(c[1] - 3), 2, 6, FIRE[3]); }
      for (let k = 1; k < 6; k++) { const q = mix(h[0], h[1], k / 6); L.poly([add(q, [0, -1.4]), add(q, [0, 1.4]), add(q, [4, 0])], STEEL[5]); }
    } else { const a = A(6, 9).map(R), b = A(38, 8).map(R); L.line(a[0], a[1], b[0], b[1], IRON[0]); L.line(a[0] - 1, a[1], b[0] - 1, b[1], IRON[4]); }   // the seam of the door, shut
  }, { sep: IRON[0] });
  st.part(door, { sep: IRON[0] });
  st.part((L) => foot(L, P([p.x + p.feet[0], -p.fy[0] - p.y]), false), { sep: IRON[0] });
  if (p.clang) st.part((L) => { const q = P(wA(26, 12)).map(R); for (const [dx, dy] of [[2, -4], [5, -1], [3, 3], [7, -6], [8, 2]]) { L.px(q[0] + dx, q[1] + dy, FIRE[4]); L.px(q[0] + dx * 2, q[1] + dy * 2, FIRE[3]); } });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 9, [IRON[1], IRON[3], IRON[4], STEEL[6]], { side: -1 }));
  if (f.live) { st.hit(wA(6, 10), wA(38, 12 + o * 12), 8); }
  if (p.dust) st.part((L) => { puff(L, P([p.x - 12, -1]), 7, j, DUSTC); puff(L, P([p.x + 12, -1]), 7, j + 3, DUSTC); });
  st.aim(wA(22, 12));
  return st.done({ keep: (c) => GLOW.has(c), anch: { chA: wA(40, -9), chB: wA(42, -6), mid: wA(26, 0) } });
}
// fallen: the casket on its back, the door thrown open and off its lower hinge, the hollow dark
function heap(st, f, o) {
  const { P } = st, J = joint(P([-24, -9 - o.up]), 90 + o.tilt, 2);
  st.part((L) => { const a = J.at(8, -9), b = J.at(36, -9), u = [0, -1]; sculpt(L, [a, b, add(b, u, 12 * o.door), add(a, [3, -10 * o.door])], IRON, { bevel: 2, base: 0.44, contrast: 0.6 }); });
  st.part((L) => {
    const m = sculpt(L, SHELL.map(([s, t]) => J.at(s, -t)), IRON, { bevel: 5, base: 0.48, contrast: 0.8, dome: 0.12 });
    for (const s of [12, 31]) L.poly([J.at(s - 1.6, -11), J.at(s + 1.6, -11), J.at(s + 1.6, 11), J.at(s - 1.6, 11)], (x, y) => (m.a(x, y) ? IRON[1] : 0));
    L.poly([J.at(8, -3), J.at(36, -2.6), J.at(37, -8), J.at(7, -8.4)], (x, y) => (m.a(x, y) ? (o.glow ? RED[1] : IRON[0]) : 0)); for (let k = 1; k < 6; k++) { const q = mix(J.at(8, -3), J.at(36, -2.6), k / 6); L.poly([add(q, [-1.4, 0]), add(q, [1.4, 0]), add(q, [0, -4])], STEEL[5]); }
    for (let k = 0; k < 10; k++) { const q = J.at(44 - k, 6).map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], RUST[2]); }
  }, { sep: IRON[0] });
  if (o.dust) st.part((L) => { puff(L, P([-30, -1]), 8, f.j, DUSTC); puff(L, P([26, -1]), 8, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { chA: [14, -4], chB: [18, -3], mid: [0, -8] } });
}

const T = (v, j) => v[j];
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { p.lean = T([0, 1, 2, 1, 0, -1, -2, -1], j); p.open = T([0, 0, 0, 0.12, 0.12, 0, 0, 0], j); }
  else if (name === 'hop' || name === 'jump' || name === 'land') {
    const k = name === 'jump' ? [0, 2, 3][j] : name === 'land' ? [4, 5][j] : j;
    p.sq = T([0.86, 1.08, 1.04, 1, 0.84, 0.94], k); p.lean = T([6, 10, 4, -4, 2, 0], k); p.y = T([0, 2, 5, 3, 0, 0], k); p.fy = T([[0, 0], [0, 0], [0, 1], [1, 0], [0, 0], [0, 0]], k); p.feet = T([[5, -4], [4, -5], [7, -2], [8, 0], [6, -5], [5, -4]], k); p.dust = k === 4;
  } else if (name === 'clamp') {   // the door thrown wide on its spikes (held); a lunge, and it comes shut on him
    p.open = T([0.3, 0.7, 1, 1, 1, 0.5, 0, 0, 0, 0], j); p.glow = T([1, 2, 3, 3, 3, 2, 0, 0, 0, 0], j); p.lean = T([-2, -5, -8, -8, -6, 8, 12, 8, 3, 0], j); p.sq = T([1, 1, 1.02, 1.02, 0.94, 1.04, 0.92, 0.96, 1, 1], j); p.y = T([0, 0, 0, 0, 0, 3, 0, 0, 0, 0], j); p.clang = j === 6; p.dust = j === 6;
    if (j === 5) p.arc = [[10, -46], [20, -40], [24, -28], [24, -14]];
  } else if (name === 'volley') {   // the door wide, the light in her risen to white (held); the spikes go, and it swings to
    p.open = T([0.3, 0.7, 1, 1, 1, 1, 1, 0.9, 0.6, 0.3, 0, 0], j); p.glow = T([1, 2, 2, 3, 3, 3, 2, 2, 1, 1, 0, 0], j); p.lean = T([-2, -4, -6, -7, -7, 3, 2, 0, -1, 0, 0, 0], j); p.sq = T([1, 1, 1, 1.02, 1.02, 0.96, 0.98, 1, 1, 1, 1, 1], j);
  } else if (name === 'ring') { p.lean = T([-4, 3, -2, 0], j); p.clang = j < 2; }   // struck shut: she only rings
  else if (name === 'hurt') { p.lean = -T([6, 12, 8, 3], j); p.open = T([0.6, 0.8, 0.5, 0.2], j); p.glow = 1; p.x = -T([1, 3, 2, 0], j); }
  else if (name === 'death') { p.lean = T([-8, -4, 14, 40, 70], j); p.open = T([0.6, 1, 1, 1, 1], j); p.glow = T([2, 3, 2, 1, 1], j); p.x = T([0, 0, 2, 6, 10], j); p.y = T([0, 0, 0, 1, 2], j); p.sq = 1; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [{ up: 2, tilt: 6, door: 1, glow: 1, dust: 1 }, { up: 0, tilt: 0, door: 0.8, glow: 1 }, { up: 0, tilt: 0, door: 0.6 }, { up: 0, tilt: 0, door: 0.6 }, { up: 0, tilt: 0, door: 0.6 }];
function spike(v) { const im = new Img(14, 5); im.poly([[0, 0.6], [9, 1.2], [13, 2.5], [9, 3.8], [0, 4.4]], STEEL[4]); im.rect(1, 1, 9, 1, STEEL[6]); im.rect(0, 3, 6, 1, STEEL[2]); if (v) im.px(12, 2, STEEL[6]); im.outline(INK); return { img: im, ox: 7, oy: 2 }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 8, key, { loop: true }),
      hop: clip(K, 'hop', 6, [4, 3, 6, 6, 5, 5], key),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      clamp: clip(K, 'clamp', 10, [3, 4, 9, 9, 3, 3, 5, 6, 5, 4], key, { live: [5, 6] }),
      volley: clip(K, 'volley', 12, [3, 4, 5, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 5: 'spikes' } }),
      ring: clip(K, 'ring', 4, 3, key),
      hurt: clip(K, 'hurt', 4, 4, key),
      death: clip(K, 'death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, HEAPS[f.j - 5]))),
    },
    shots: { spike: [0, 1].map(spike) },
  };
}
