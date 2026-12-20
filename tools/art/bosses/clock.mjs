import {clockwork} from './_relics.mjs';
// The Pendulum Knight, the boss of the Clock Tower (src/bosses/clock.js). Atlas boss_clock.
// A clockwork knight in blued steel trimmed with brass, a clock's dial for a breastplate (its hands keep the fight's
// time), a finial on its helm, and for a weapon a pendulum: a long brass rod with a heavy bob honed to an edge at the
// far end, swung the way a pendulum swings - low arcs through the floor in front of it, or lifted and dropped.
// About 130 px to the finial; Straker is 54.
// Pieces: the knight in every pose (each rasterised from a posed skeleton, the pendulum drawn at its angle in the pose,
// nothing rotated or scaled), the gears it throws (each turn of them drawn, not rotated), the bob of the tower's great
// pendulums, and the tower's wall gears turning.
// Faces right; feet on y = 0; units are pixels.
import { Img, C, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len, LIGHT, ikp, blend, ease } from '../rig.mjs';
import { ENV, BOSSES_3 as B } from '../palette.mjs';

const ID = 'clock';
const BS = B.brass, EN = B.enamel, BL = B.blued, IR = ENV.iron;
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
const perp = (u) => [-u[1], u[0]];
const R_ = (q) => [Math.round(q[0]), Math.round(q[1])];
// run down (its death): the steel loses its blue toward iron
let RD = 0; const D_ = (R) => (RD ? R.map((c, i) => R[Math.max(0, i - RD)]) : R);

function orb(L, c, rx, ry, R, o = {}) {
  L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return tone(R, (u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2] + 0.28) / 1.3 + (o.bias || 0)); });
}
// a steel plate strip with a brass edge along its lit side
const steel = (bias = 0, trim = true) => (s, u, x, y, nx, ny) => { const k = nx * LIGHT[0] + ny * LIGHT[1], toward = s * Math.sign(k || 1) > 0.78; if (trim && toward) return BS[4]; return tone(D_(BL), lit(s, nx, ny) + bias); };
// a gear: n teeth, radius r, turned by a (radians), the hub and spokes; each turn rasterised afresh
function gear(L, c, r, n, a, R, o = {}) {
  const r0 = r - 3;
  for (let y = Math.floor(c[1] - r - 1); y <= c[1] + r + 1; y++) for (let x = Math.floor(c[0] - r - 1); x <= c[0] + r + 1; x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], d = Math.hypot(dx, dy), t = Math.atan2(dy, dx) - a, tooth = ((t / (Math.PI * 2)) * n % 1 + 1) % 1 < 0.45;
    if (d > (tooth ? r : r0)) continue;
    const hub = d < r * 0.28, rim = d > r0 - 3, spoke = [0, 1, 2, 3, 4, 5].some((k) => { const ang = a + (k * Math.PI) / 3, ux = Math.cos(ang), uy = Math.sin(ang), along = dx * ux + dy * uy, across = Math.abs(-dx * uy + dy * ux); return along > 0 && across < 1.6; });
    if (!hub && !rim && !spoke) { if (o.solid) L.px(x, y, R[1]); continue; }
    const v = (-dx * LIGHT[0] - dy * LIGHT[1]) / (d || 1); let i = rim && d > r0 ? 3 : 2; if (v > 0.3) i++; if (v < -0.4) i--; if (hub && d < 2) i = 1;
    L.px(x, y, R[clamp(i + (o.bias || 0), 0, R.length - 1)]);
  }
}

// ------------------------------------------------------------------------------------------------ the skeleton
// pose: lean, crouch, fN fF feet [x, lift], hg the lower hand on the rod, ha the rod's heading (dir(): 0 = bob down),
// one (the far hand off the rod, reaching to ft), clock (the dial's time, 0..1), head (nod)
const BASE = { lean: 2, crouch: 0, fN: [12, 0], fF: [-12, 0], hg: [14, -70], ha: 10, clock: 0.1, head: 0, sway: 0, one: 0, ft: [-20, -60], eye: 1 };
const ROD = 84;
function solve(p) {
  const H = [p.sway, -58 + p.crouch * 14], u = dir(180 - p.lean), f = perp(u);
  const C = add(H, u, 26), N = add(H, u, 46), hu = dir(180 - p.lean - p.head), hf = perp(hu), HD = add(N, hu, 11);
  const SN = add(add(C, u, 14), f, -1), SF = add(add(C, u, 15), f, -11);
  const leg = (ft, s) => { const foot = [ft[0], -ft[1]], hip = add(H, f, s), ank = add(foot, [-2, -6]), r = ikp(hip, ank, 30, 28, -1); return { hip, knee: r.mid, ank: r.end, foot }; };
  const ru = dir(p.ha), lo = p.hg, up = add(lo, ru, -18);    // the rod: the upper hand toward its top, the bob at its foot
  const arm = (sh, hand) => { const r = ikp(sh, hand, 25, 24, 1); return { sh, el: r.mid, hand: r.end }; };
  return { H, u, f, C, N, hu, hf, HD, SN, SF, lN: leg(p.fN, 5), lF: leg(p.fF, -6), aN: arm(SN, lo), aF: arm(SF, p.one ? p.ft : up), ru, lo, up, top: add(lo, ru, -28), bob: add(lo, ru, ROD - 28) };
}

// ------------------------------------------------------------------------------------------------ the parts
function leg(L, T, l, far) {
  const b = far ? -0.2 : 0;
  ribbon(L, [T(l.hip), T(l.knee)], [16, 13], steel(b));
  ribbon(L, [T(l.knee), T(l.ank)], [13, 10], steel(b));
  orb(L, T(l.knee), 6, 6, BS, { bias: b });
  const a = T(l.ank), ft = T(l.foot); L.poly([[a[0] - 6, a[1] - 2], [a[0] + 4, a[1] - 3], [ft[0] + 13, ft[1] - 3], [ft[0] + 14, ft[1]], [a[0] - 7, ft[1]]], tone(D_(BL), 0.45 + b));
  L.hline(Math.round(a[0] - 6), Math.round(ft[0] + 13), Math.round(ft[1]) - 3, BS[far ? 2 : 3]);
}
function arm(L, T, a, far) {
  const b = far ? -0.2 : 0;
  ribbon(L, [T(a.sh), T(a.el)], [13, 11], steel(b));
  ribbon(L, [T(a.el), T(a.hand)], [11, 9], steel(b));
  orb(L, T(a.el), 5, 5, BS, { bias: b });
  orb(L, T(a.hand), 5.5, 5, D_(BL), { bias: b - 0.05 });
}
function pauldron(L, T, sh, u, f, far) { const c = add(sh, u, 3); orb(L, T(c), 11, 9, D_(BL), { bias: far ? -0.2 : 0.04 }); const q = T(add(c, u, -6)); L.hline(Math.round(q[0] - 9), Math.round(q[0] + 9), Math.round(q[1]), BS[far ? 2 : 4]); }
function pendulum(L, T, g, p) {
  // the rod: brass, a finial at its top, the bob at its foot honed to a blued edge
  ribbon(L, [T(g.top), T(g.bob)], [4, 4], cyl(BS));
  orb(L, T(g.top), 4, 4, BS, { bias: 0.08 });
  const c = T(g.bob); orb(L, c, 15, 15, D_(BL), { bias: 0.1 }); orb(L, c, 12, 12, BS, { bias: 0.04 }); orb(L, c, 5, 5, BS, { bias: -0.12 });
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, q = R_([c[0] + Math.cos(a) * 8.5, c[1] + Math.sin(a) * 8.5]); L.px(q[0], q[1], BS[1]); }
}
function torso(L, T, g, p) {
  for (let k = 0; k < 2; k++) { const a = add(g.H, g.u, 4 - k * 6); ribbon(L, [T(add(a, g.f, -15 + k)), T(add(a, g.f, 15 - k))], [7, 7], steel(-0.05 * k)); }
  orb(L, T(add(g.C, g.u, 2)), 19, 22, D_(BL), { bias: 0.04 });
  // the dial on its breast: a brass bezel, white enamel, twelve marks, two black hands
  const c = T(add(add(g.C, g.u, 5), g.f, 8)), R = 11;
  L.ellipse(c[0], c[1], R + 2, R + 2, BS[4]); L.ellipse(c[0] + 0.6, c[1] + 0.6, R + 1, R + 1, BS[2]);
  orb(L, c, R, R, EN, { bias: 0.12 });
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, q = R_([c[0] + Math.sin(a) * (R - 2), c[1] - Math.cos(a) * (R - 2)]); L.px(q[0], q[1], k % 3 ? EN[1] : BL[1]); }
  const hand = (t, l, w) => { const a = t * Math.PI * 2; for (let s = 0; s < l; s += 0.5) { const q = R_([c[0] + Math.sin(a) * s, c[1] - Math.cos(a) * s]); L.px(q[0], q[1], BL[0]); if (w > 1) L.px(q[0] + 1, q[1], BL[0]); } };
  hand(p.clock, 8, 1); hand(p.clock / 12 + 0.3, 5.5, 2); L.px(Math.round(c[0]), Math.round(c[1]), BS[5]);
}
function helm(L, T, g, p) {
  const c = g.HD, hu = g.hu, hf = g.hf;
  ribbon(L, [T(add(g.N, hu, -5)), T(add(g.N, hu, 3))], [14, 13], steel(-0.04, false));
  orb(L, T(c), 11, 12, D_(BL), { bias: 0.05 });
  // the visor: a grille of brass bars over a dark slot, an amber light behind
  for (let y = -3; y <= 3; y++) for (let x = 2; x <= 10; x++) { const q = R_(T(add(add(c, hf, x), hu, y))); L.px(q[0], q[1], x % 3 === 0 ? BS[3] : p.eye ? (y === 0 ? BS[6] : BS[1]) : BL[0]); }
  // the finial on its crown, and a brass band round the helm
  ribbon(L, [T(add(c, hu, 10)), T(add(c, hu, 22))], [4, 1.5], cyl(BS)); orb(L, T(add(c, hu, 14)), 3, 3, BS, { bias: 0.1 });
  const a = R_(T(add(add(c, hu, 5), hf, -10))), b2 = R_(T(add(add(c, hu, 5), hf, 10))); L.hline(a[0], b2[0], a[1], BS[4]);
}

// ------------------------------------------------------------------------------------------------ the frame
export function drawKnight(pose, o = {}) {
  const p = { ...BASE, ...pose }, F = new Frame(300, 250, 150, 220), g = solve(p), T = (q) => F.P(q);
  RD = Math.round(p.run || 0);
  const sep = { sep: BL[0], sepAll: true };
  F.part((L) => arm(L, T, g.aF, true), sep);
  F.part((L) => pauldron(L, T, g.SF, g.u, g.f, true), sep);
  F.part((L) => leg(L, T, g.lF, true), sep);
  if (p.back) F.part((L) => pendulum(L, T, g, p), sep);
  F.part((L) => torso(L, T, g, p), sep);
  F.part((L) => leg(L, T, g.lN, false), sep);
  F.part((L) => helm(L, T, g, p), sep);
  if (!p.back && !p.fallen) F.part((L) => pendulum(L, T, g, p), sep);
  if (p.fallen) F.part((L) => pendulum(L, T, { ...g, top: [-50, -4], bob: [40, -15] }, p), sep);
  F.part((L) => pauldron(L, T, g.SN, g.u, g.f, false), sep);
  if (!p.fallen) F.part((L) => arm(L, T, g.aN, false), sep);
  if (p.gearIn) F.part((L) => gear(L, T(g.aF.hand), 9, 10, 0, BS), sep);
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (o.dissolve) { const d = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 4) * 0.4 < d) F.img.px(x, y, 0); }
  if(!o.dissolve) clockwork(F,g,p,false);
  F.finish();
  RD = 0;
  F.anchors = { bob: R_(g.bob), fh: R_(g.aF.hand) };
  return F;
}
// a thrown gear, at each sixth of a tooth's turn
function drawGear(k) { const F = new Frame(28, 28, 14, 14); F.part((L) => gear(L, F.P([0, 0]), 10, 10, (k / 6) * ((Math.PI * 2) / 10), BS)); F.finish(); return F; }
// a wall gear of the tower turning (six steps of a tooth)
function drawWallGear(k) { const F = new Frame(76, 76, 38, 38); F.part((L) => gear(L, F.P([0, 0]), 34, 16, (k / 6) * ((Math.PI * 2) / 16), BS, { bias: -1, solid: false })); F.finish({ color: BS[0] }); return F; }
// the bob of a great pendulum, and the pivot it hangs from
function drawBob() { const F = new Frame(48, 48, 24, 24); F.part((L) => { const c = F.P([0, 0]); orb(L, c, 18, 18, BS, { bias: 0.02 }); orb(L, c, 13, 13, BS, { bias: 0.1 }); orb(L, c, 5, 5, BS, { bias: -0.15 }); for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, q = R_([c[0] + Math.cos(a) * 15.5, c[1] + Math.sin(a) * 15.5]); L.px(q[0], q[1], BS[2]); } }); F.finish(); return F; }
function drawPivot() { const F = new Frame(32, 24, 16, 8); F.part((L) => { L.rect(F.ox - 12, F.oy - 6, 24, 6, IR[2]); L.rect(F.ox - 12, F.oy - 6, 24, 2, IR[3]); orb(L, F.P([0, 2]), 5, 5, BS); }); F.finish(); return F; }

// ------------------------------------------------------------------------------------------------ animation
const P_ = (o) => ({ ...BASE, ...o });
function seq(keys, o = {}) { const frames = []; for (const [d, p, x] of keys) frames.push({ d, p: P_(p), ...(x || {}) }); return { frames, loop: !!o.loop }; }
export function knightAnims() {
  const A = {};
  // at rest it holds the pendulum out before it and lets it swing, a little, ticking; the dial's hand steps on
  const rest = (i) => ({ lean: 2, hg: [26, -70], ha: [-6, 0, 6, 0][i], clock: i * 0.02, sway: [0, 0.5, 0, -0.5][i], one: 1, ft: [-4, -64] });
  A.idle = seq([0, 1, 2, 3].map((i) => [10, rest(i)]), { loop: true });
  A.walk = seq(Array.from({ length: 4 }, (_, i) => { const t = (i / 4) * Math.PI * 2, a = Math.cos(t); return [8, { lean: 6, crouch: 0.05 + Math.abs(Math.sin(t)) * 0.06, fN: [10 + a * 12, Math.max(0, Math.sin(t)) * 7], fF: [-10 - a * 12, Math.max(0, -Math.sin(t)) * 7], hg: [28, -68], ha: -8 + a * 6, clock: 0.1, one: 1, ft: [-6 - a * 4, -64] }]; }), { loop: true });
  // the low arc: the pendulum drawn back behind its heels (the tell, held), then swung through the floor in front
  const back = { lean: -6, crouch: 0.3, hg: [-6, -64], ha: -58, fN: [16, 0], fF: [-18, 0], clock: 0.25 };
  A.sweepWind = seq([[6, { lean: -2, crouch: 0.15, hg: [6, -68], ha: -30, clock: 0.2 }], [6, back]]);
  A.sweepHold = seq([[5, back], [5, { ...back, ha: -62 }]], { loop: true });
  A.sweep = seq([[3, { lean: 4, crouch: 0.35, hg: [8, -60], ha: -10, clock: 0.3 }], [4, { lean: 12, crouch: 0.4, hg: [22, -58], ha: 28, clock: 0.32 }], [4, { lean: 14, crouch: 0.35, hg: [30, -62], ha: 62, clock: 0.34 }], [10, { lean: 10, crouch: 0.25, hg: [28, -72], ha: 96, clock: 0.36 }], [8, rest(0)]]);
  // the drop: the pendulum lifted up over its helm (the tell, held while it ticks), then dropped on the floor before it
  const lift = { lean: -8, crouch: 0.1, hg: [6, -128], ha: 196, fN: [14, 0], fF: [-16, 0], head: -6, clock: 0.5 };
  A.chopWind = seq([[6, { lean: -2, hg: [14, -104], ha: 150, clock: 0.45 }], [6, lift]]);
  A.chopHold = seq([[6, lift], [6, { ...lift, ha: 200, clock: 0.52 }]], { loop: true });
  const drop = { lean: 26, crouch: 0.5, hg: [40, -56], ha: 62, fN: [22, 0], fF: [-20, 0], head: 6, clock: 0.6 };
  A.chop = seq([[3, { lean: 10, crouch: 0.2, hg: [30, -100], ha: 120, clock: 0.55 }], [14, drop], [8, { ...drop, lean: 16, crouch: 0.3 }], [6, rest(0)]]);
  // the escapement: it stands stock still a beat, then jerks forward a step with the bob thrust before it
  const set = { lean: 0, crouch: 0.2, hg: [6, -70], ha: 60, fN: [14, 0], fF: [-14, 0], clock: 0.7 };
  A.tickSet = seq([[8, set]]);
  A.tickGo = seq([[3, { lean: 16, crouch: 0.3, hg: [34, -66], ha: 88, fN: [26, 0], fF: [-20, 0], clock: 0.72 }], [9, { lean: 18, crouch: 0.32, hg: [40, -66], ha: 90, fN: [28, 0], fF: [-18, 0], clock: 0.74 }]]);
  // the gears: its free hand goes back with a gear in it, then lobs it
  A.throwWind = seq([[6, { lean: -4, hg: [16, -74], ha: 0, one: 1, ft: [-34, -84], gearIn: 1, clock: 0.8 }], [8, { lean: -8, hg: [14, -74], ha: -4, one: 1, ft: [-38, -98], gearIn: 1, clock: 0.82 }]]);
  A.throw = seq([[4, { lean: 10, hg: [18, -72], ha: 4, one: 1, ft: [30, -104], clock: 0.84 }], [10, { lean: 8, hg: [18, -72], ha: 4, one: 1, ft: [36, -84], clock: 0.86 }], [6, rest(0)]]);
  // half life: its spring is wound tight; it holds the pendulum high and the hands of its dial race
  const wind = { lean: -10, hg: [10, -120], ha: 180, head: -10, fN: [14, 0], fF: [-16, 0] };
  A.roar = seq([0, 0.17, 0.33, 0.5, 0.67, 0.83, 0].map((c, i) => [i === 6 ? 10 : 7, { ...wind, clock: c, eye: i % 2 ? 1 : 0, sway: i % 2 ? 1 : -1 }]));
  A.hurt = seq([[6, { lean: -8, crouch: 0.1, head: -10, hg: [12, -80], ha: -20, clock: 0.9 }], [4, rest(0)]]);
  // its death: its spring breaks; the dial's hands spin, it drops the pendulum, sinks, and comes apart
  const sag = { lean: 20, crouch: 1, fN: [24, 0], fF: [-26, 0], head: 30, hg: [30, -30], ha: 30, fallen: 1, eye: 0 };
  A.death = seq([
    [8, { lean: -12, head: -20, hg: [10, -110], ha: 170, clock: 0.3 }], [8, { lean: -10, head: -14, hg: [10, -100], ha: 150, clock: 0.7 }],
    [10, { lean: 6, crouch: 0.5, head: 10, hg: [24, -50], ha: 60, clock: 0.1, fallen: 1 }],
    [16, { ...sag, clock: 0.95 }], [12, { ...sag, run: 1, clock: 0.95 }], [10, { ...sag, run: 2, lean: 30, clock: 0.95 }],
    [8, { ...sag, run: 2, lean: 30 }, { o: { dissolve: 0.3 } }], [8, { ...sag, run: 3, lean: 30 }, { o: { dissolve: 0.55 } }], [8, { ...sag, run: 3, lean: 30 }, { o: { dissolve: 0.8 } }],
  ]);
  return A;
}

// ------------------------------------------------------------------------------------------------ bake
export function bake() {
  const atlas = new Atlas(1024), A = knightAnims(), kinds = { [ID]: {} }, seen = new Map(); let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (kinds[ID][name] = { frames: [], dur: an.frames.map((f) => f.d), loop: an.loop }), anc = [];
    for (const fr of an.frames) {
      const key = JSON.stringify([fr.p, fr.o || 0]); let hit = seen.get(key);
      if (!hit) { const F = drawKnight(fr.p, fr.o || {}), k = `k_${n++}`; atlas.add(k, F.img, { ox: F.ox, oy: F.oy }); hit = { k, a: F.anchors }; seen.set(key, hit); }
      m.frames.push(hit.k); anc.push(hit.a);
    }
    m.bob = anc.map((a) => a.bob); m.fh = anc.map((a) => a.fh);   // the pendulum's bob and the free hand, per frame
  }
  for (let i = 0; i < 6; i++) { const F = drawGear(i); atlas.add(`gear_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 6; i++) { const F = drawWallGear(i); atlas.add(`wheel_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  { const F = drawBob(); atlas.add('bob', F.img, { ox: F.ox, oy: F.oy }); }
  { const F = drawPivot(); atlas.add('pivot', F.img, { ox: F.ox, oy: F.oy }); }
  return { atlas, meta: { kinds } };
}
