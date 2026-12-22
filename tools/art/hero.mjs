// The hero: Straker ("Lord Straker"). This file holds what is in his hands and what the game is handed: the road's own
// weapons, the smears, the boxes a blow lands in, and the bake. He himself is in tools/art/straker/:
//   figure.mjs   a keyed pose solved into a skeleton with depth, and that skeleton drawn (raster.mjs turns forms into pixels)
//   heads.mjs    his head from five angles and his gloved hands, pixelled by hand
//   cloth.mjs    the skirts of his coat, hung and worked out as cloth at the bake
//   moves.mjs    every movement he makes, keyed; blows.mjs every blow, standing, kneeling and in the air
// Faces right; feet on y = 0; units are pixels. The scarf's wrap is painted here, its tails are simulated in the game.
import { lands, landing } from '../../src/landing.js';
import { Img, C, clamp, lerp, Atlas, sheet } from './px.mjs';
import { Frame, ribbon, add, sub, len, LIGHT, band } from './rig.mjs';
import { HERO as P, INK, ENV as ENVP } from './palette.mjs';
import { WEAPONS as ARMS } from '../../src/arms.js';
import { solve, drawHero, CLOTH, STAND_H, HIP_K } from './straker/figure.mjs';
import { FACES } from './straker/heads.mjs';
import { buildAnims, prepAnim, dressAnim, A, RAW, ORIG, ANGLES, snapA } from './straker/moves.mjs';
import { supplemental, decorate } from './stride.mjs';
export { solve, drawHero, CLOTH, STAND_H, HIP_K, buildAnims, prepAnim, A, RAW, ORIG, ANGLES, snapA };
export const S = 1;
const rb = ribbon, mixv = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], rad = (d) => (d * Math.PI) / 180;

// ---------------------------------------------------------------- weapons
// Each weapon is rasterised straight onto the grid at every allowed angle, grip at the origin. u runs hilt to tip,
// n is the back of the blade (the cutting edge is on the other side). k scales the design (used for the menu icons).
const STL = P.steel, GD = P.gold, IR = P.iron, E_WOOD = ENVP.wood;
function blade(L, h, u, n, o) {
  const pts = [], ws = [], N = 12;
  for (let i = 0; i <= N; i++) { const t = i / N, d = lerp(o.from, o.to, t), rem = o.to - d; pts.push(add(add(h, u, d), n, (o.curve || 0) * t * t)); ws.push(rem < o.tip ? lerp(o.point ?? 0.9, o.w, rem / o.tip) : o.w); }
  rb(L, pts, ws, (s, uu, x, y, nx, ny) => {
    if (o.single) { if (s > 0.25) return STL[4]; if (o.fuller && s < -0.05 && s > -0.6 && uu < o.fuller) return STL[1]; return s < -0.55 ? STL[2] : STL[3]; }
    if (o.fuller && Math.abs(s) < 0.24 && uu < o.fuller) return STL[1];
    const lit = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return lit > 0.1 ? STL[4] : lit < -0.1 ? STL[o.dark ?? 2] : STL[3];
  }, { flat: true });
}
const bar = (L, a, b, w, R, i = 2) => rb(L, [a, b], [w, w], band(R, i, { hi: 0.2, lo: 0.2 }), { flat: true });
const knob = (L, c, r, R, i = 2) => L.ellipse(c[0], c[1], r, r, (x, y, a, b) => R[clamp(i + (a * 0.5 - b * 0.7 > 0.3 ? 1 : a * 0.5 - b * 0.7 < -0.45 ? -1 : 0), 0, R.length - 1)]);
export const WEAPONS = {
  // plain road steel: brass cross, worn leather, a nick in the edge
  shortsword: { cls: 'slash', reach: 33, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.6 * k), add(h, u, 2.4 * k), 2 * k, P.leather, 3); knob(L, add(h, u, -3.8 * k), 1.5 * k, GD, 2);
    blade(L, h, u, n, { from: 3.2 * k, to: 33 * k, w: 3.3 * k, tip: 6 * k }); bar(L, add(add(h, u, 2.8 * k), n, -3.8 * k), add(add(h, u, 2.8 * k), n, 3.8 * k), 1.9 * k, GD, 2);
    L.px(...add(add(h, u, 19 * k), n, -1.6 * k), STL[1]); } },
  // the gallery sabre: a curved single edge with a dark fuller and a brass D-guard over the knuckles
  saber: { cls: 'slash', reach: 39, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.6 * k), add(h, u, 2.2 * k), 2 * k, P.leather, 2);
    blade(L, h, u, n, { from: 3 * k, to: 39 * k, w: 3 * k, tip: 8 * k, curve: 5.2 * k, single: true, fuller: 24 * k, point: 0.7 });
    const g0 = add(add(h, u, 2.8 * k), n, 1.6 * k), g1 = add(add(h, u, 2.8 * k), n, -3.4 * k), g2 = add(add(h, u, -0.6 * k), n, -4.2 * k), g3 = add(add(h, u, -3.4 * k), n, -1.4 * k);
    rb(L, [g0, g1, g2, g3], [1.8 * k, 1.8 * k, 1.5 * k, 1.5 * k], band(GD, 2, { hi: 0.2, lo: 0.2 }), { flat: true }); knob(L, add(h, u, -3.4 * k), 1.3 * k, GD, 3); } },
  // the mourner's mace: black iron flanges on an oxblood haft, two cold highlights and a bloom of rust
  mace: { cls: 'slash', anim: 'crush', reach: 34, head: 29, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -3 * k), add(h, u, 26 * k), 2 * k, P.leather, 3); knob(L, add(h, u, -3.6 * k), 1.3 * k, IR, 3); bar(L, add(h, u, 24.4 * k), add(h, u, 25.8 * k), 3 * k, IR, 3);
    const c = add(h, u, 29 * k);
    for (const a of [0, 60, 120, 180, 240, 300]) { const r = rad(a), d = [u[0] * Math.cos(r) - u[1] * Math.sin(r), u[1] * Math.cos(r) + u[0] * Math.sin(r)], lit = d[0] * LIGHT[0] + d[1] * LIGHT[1]; rb(L, [add(c, d, 1.5 * k), add(c, d, 4.6 * k)], [3 * k, 2 * k], () => IR[lit > 0.35 ? 3 : lit > -0.2 ? 2 : 1], { flat: true }); if (lit > 0.5) L.px(...add(c, d, 4.2 * k), IR[4]); }
    L.ellipse(c[0], c[1], 2.7 * k, 2.7 * k, (x, y, a, b) => IR[a * 0.5 - b * 0.7 > 0.25 ? 2 : 1]); L.px(c[0] + 0.8 * k, c[1] - 1.2 * k, IR[4]); L.px(c[0] - 1.4 * k, c[1] + 1.4 * k, P.rust[1]); L.px(c[0] - 0.4 * k, c[1] + 2.2 * k, P.rust[0]);
    bar(L, add(h, u, 33.4 * k), add(h, u, 34.6 * k), 1.6 * k, IR, 3); } },
  // the vesper rapier: a needle of a blade behind a gilt cup, straight quillons and a knuckle bow
  rapier: { cls: 'thrust', reach: 45, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.6 * k), add(h, u, 2 * k), 1.8 * k, IR, 2); knob(L, add(h, u, -3.8 * k), 1.5 * k, GD, 3);
    blade(L, h, u, n, { from: 3.6 * k, to: 45 * k, w: 1.9 * k, tip: 13 * k, point: 0.8 });
    bar(L, add(add(h, u, 1.9 * k), n, -4.6 * k), add(add(h, u, 1.9 * k), n, 4.6 * k), 1.2 * k, GD, 2);
    rb(L, [add(add(h, u, 2.4 * k), n, -3.2 * k), add(add(h, u, -1 * k), n, -4 * k), add(add(h, u, -3.6 * k), n, -1.2 * k)], [1.2 * k, 1.2 * k, 1.2 * k], band(GD, 2, { hi: 0.2, lo: 0.2 }), { flat: true });
    rb(L, [add(add(h, u, 3 * k), n, -3.4 * k), add(h, u, 4.4 * k), add(add(h, u, 3 * k), n, 3.4 * k)], [2.2 * k, 3.4 * k, 2.2 * k], (s, uu, x, y, nx, ny) => GD[s > 0.2 ? 4 : s < -0.5 ? 2 : 3], { flat: true }); } },
  // the undercroft claymore: a long grip in oxblood leather, down-swept iron quillons, a blunt ricasso, a fuller
  claymore: { cls: 'heavy', reach: 56, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -7 * k), add(h, u, 2.4 * k), 2.3 * k, P.leather, 3); for (let d = -5.5; d < 2; d += 2.5) L.px(...add(h, u, d * k), P.leather[1]); knob(L, add(h, u, -8.4 * k), 2 * k, IR, 3);
    blade(L, h, u, n, { from: 3 * k, to: 9 * k, w: 3 * k, tip: 0.01, dark: 1 }); blade(L, h, u, n, { from: 8.6 * k, to: 56 * k, w: 5 * k, tip: 9 * k, fuller: 29 * k });
    for (const s of [-1, 1]) { const e = add(add(h, u, 5.6 * k), n, s * 6 * k); rb(L, [add(add(h, u, 2.8 * k), n, s * 0.6 * k), e], [2.4 * k, 1.8 * k], band(IR, 3, { hi: 0.2, lo: 0.2 }), { flat: true }); knob(L, e, 1.3 * k, IR, 3); }
    L.px(...add(h, u, 2.8 * k), IR[4]); } },
  // the gravedigger's bodkin: a narrow spike on a green-bronze hilt
  dagger: { cls: 'stab', reach: 21, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.4 * k), add(h, u, 1.8 * k), 1.9 * k, P.leather, 2); knob(L, add(h, u, -3.3 * k), 1.4 * k, P.verdigris, 1);
    blade(L, h, u, n, { from: 2.6 * k, to: 21 * k, w: 2.8 * k, tip: 12 * k, point: 0.6 }); bar(L, add(add(h, u, 2.2 * k), n, -2.6 * k), add(add(h, u, 2.2 * k), n, 2.6 * k), 1.7 * k, P.verdigris, 1); } },
  // whips: only the stock is rigid; the lash is painted per frame by the bake (see `lash`)
  lash: { cls: 'whip', reach: 6, lash: { len: 64, R: P.leather, a: 4, b: 2 }, draw: (L, h, u) => { bar(L, add(h, u, -2.6), add(h, u, 4), 2, P.leather, 3); knob(L, add(h, u, -3.6), 1.4, GD, 2); } },
  thornchain: { cls: 'whip', reach: 6, lash: { len: 70, R: IR, a: 4, b: 2, barb: 1 }, draw: (L, h, u) => { bar(L, add(h, u, -2.6), add(h, u, 4), 2.2, P.leather, 2); knob(L, add(h, u, -3.6), 1.5, IR, 3); } },
  scourge: { cls: 'whip', reach: 6, lash: { len: 76, R: GD, a: 3, b: 1, bob: 1 }, draw: (L, h, u) => { bar(L, add(h, u, -2.6), add(h, u, 4.4), 2.2, P.lining, 2); knob(L, add(h, u, -3.8), 1.6, GD, 3); } },
  // boomerangs, as they sit in the hand before the throw
  crossblade: { cls: 'throw', reach: 7, draw: (L, h, u, n) => { const c = add(h, u, 4); bar(L, add(c, u, -5), add(c, u, 5), 2, STL, 3); bar(L, add(c, n, -5), add(c, n, 5), 2, STL, 2); knob(L, c, 1.6, GD, 2); } },
  ravenwing: { cls: 'throw', reach: 8, draw: (L, h, u, n) => { const c = add(h, u, 3); bar(L, c, add(add(c, u, 6), n, 2), 2.4, IR, 3); bar(L, c, add(add(c, u, -3), n, 6), 2.4, IR, 2); L.px(...add(add(c, u, 6), n, 2), STL[3]); } },
  // pistols: a short barrel on a curved stock, the lock on top
  flintlock: { cls: 'shoot', reach: 9, draw: (L, h, u, n) => { bar(L, add(h, n, -3), add(h, u, 1), 2.4, E_WOOD, 3); bar(L, add(h, u, 1), add(h, u, 9.5), 2, IR, 3); knob(L, add(add(h, u, 2), n, 1.6), 1.1, GD, 2); } },
  twinbore: { cls: 'shoot', reach: 10, draw: (L, h, u, n) => { bar(L, add(h, n, -3.4), add(h, u, 1), 2.6, E_WOOD, 2); bar(L, add(add(h, u, 1), n, 0.9), add(add(h, u, 10.5), n, 0.9), 1.6, STL, 2); bar(L, add(add(h, u, 1), n, -0.9), add(add(h, u, 10.5), n, -0.9), 1.6, IR, 3); knob(L, add(add(h, u, 2), n, 2), 1.1, GD, 3); } },
};
// a weapon as an image with its grip at (ox, oy). gloved = lay the knuckles of the sword hand over the grip.
export function weaponImg(id, ai, o = {}) {
  const F = new Frame(144, 144, 72, 72), a = ANGLES[ai], u = a.u, n = [u[1], -u[0]], h = [F.ox + 0.5, F.oy + 0.5], k = o.k || 1;
  F.part((L) => { WEAPONS[id].draw(L, h, u, n, k); if (o.gloved !== false) { const G = P.glove; for (const [s, c] of [[1.3, G[3]], [0.3, G[3]], [-0.7, G[2]], [-1.7, G[1]]]) L.px(...add(add(h, n, s), u, 0.2), c); L.px(...add(add(h, n, 0.4), u, 1.2), G[2]); L.px(...add(add(h, n, 0.4), u, -0.9), G[2]); } });
  F.finish({ selout: false });
  return F;
}

// menu and pickup icons: every weapon laid on the same diagonal and scaled to the same span, so they sit on one grid
const SPAN = { shortsword: 37, saber: 46.5, mace: 39.5, rapier: 49, claymore: 64.5, dagger: 24.6 };
for (const id of Object.keys(SPAN)) WEAPONS[id].icon = () => { const F = weaponImg(id, 5, { k: clamp(23.5 / SPAN[id], 0.5, 1.35), gloved: false }), b = F.img.bounds(); return { img: F.img, ox: b.x - 1, oy: b.y + b.h + 1 }; };

// ---- smears: what the eye is given instead of the blade on the one frame it moves too fast to draw
export const TR = P.smear; const dseg = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1, t = clamp(((px - a[0]) * dx + (py - a[1]) * dy) / l2); return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t); };
function sweepPath(T, h0, h1, a0, a1, reach, sq = 1, N = 40) { const pts = []; for (let s = 0; s <= N; s++) { const t = s / N, a = rad(lerp(a0, a1, t)), h = mixv(h0, h1, Math.min(1, t * 1.15)), u = [Math.cos(a), -Math.sin(a) * sq]; pts.push({ t, h: T(h), u, tip: T(add(h, u, reach)) }); } return pts; }
// A crescent of light in four hard tones, cut like the arc a brush leaves. Round the sweep it swells from nothing to its
// fullest three quarters of the way and closes on the blade; across it, a white rim on the outside (where the point went),
// a pale band and the blue body. It is laid in strokes that follow the arc, and each stroke starts later the nearer it is
// to the hand, so the back of the smear frays into long tapering wisps instead of stopping. `solid(x, y)` is told every
// pixel of the part that is whole (the tail is not): that part, and the blade, are where the blow lands (the hit box is
// their bounds).
const TAIL = 0.3, WISP = [0, 0.05, -0.02, 0.09, 0.02, 0.12, 0.0, 0.08, 0.04, 0.13, 0.03, 0.1];
function crescent(img, path, reach, o = {}) {
  const N = path.length - 1, T0 = reach * (o.thick ?? 0.38), th = (t) => 0.8 + T0 * Math.pow(Math.sin((Math.min(1, t / 0.78) * Math.PI) / 2), 1.7) * (t > 0.78 ? 1 - (t - 0.78) * 1.5 : 1), inner = path.map((p) => add(p.tip, p.u, -th(p.t))), last = path[N], solid = o.solid || (() => {}), cells = new Map();
  img.poly([...path.map((p) => p.tip), ...inner.slice().reverse()], (x, y) => {
    const px = x + 0.5, py = y + 0.5; let best = 0, bd = Infinity; for (let s = 0; s <= N; s++) { const d = dseg(px, py, inner[s], path[s].tip); if (d < bd) { bd = d; best = s; } }
    const p = path[best], t = p.t, dout = Math.hypot(px - p.tip[0], py - p.tip[1]), lane = Math.floor(dout / 2), f = dout / T0, from = 0.06 + 0.62 * Math.pow(clamp(f), 0.8) + WISP[lane % WISP.length];
    if (t < from) return 0;
    if (lane % 3 === 2 && t < from + 0.26 && t < 0.8) return 0;                      // a gap between two strokes, closing as they near the blade
    if (t >= TAIL) solid(x, y);
    const fresh = t - from;                                                          // how long this stroke has been going: its first length is its thin dark end
    if (dout < 1.8) return TR[t > 0.34 ? 3 : t > 0.2 ? 2 : 1];                       // the rim: where the point went
    if (fresh < 0.07) return TR[0];
    if (f < 0.26) return TR[t > 0.52 ? 2 : 1];
    if (f < 0.6) return TR[t > 0.88 ? 2 : fresh > 0.16 ? 1 : 0];
    return TR[t > 0.84 ? 1 : 0];
  });
  // two hairs of light thrown off the outside of the arc, behind the blade
  for (const [t0, t1, off] of [[0.44, 0.62, 2.6], [0.66, 0.8, 4]]) { let q0 = null; for (const p of path) if (p.t >= t0 && p.t <= t1) { const q = add(p.tip, p.u, off); if (q0) rb(img, [q0, q], [0.9, 0.9], () => TR[1], { flat: true }); q0 = q; } }
  // the blade on this frame: a bare white streak, no hilt detail
  rb(img, [add(last.h, last.u, 3), add(last.tip, last.u, -0.5)], [2, 1.6], (s_, u_, x, y) => { solid(x, y); return TR[3]; }, { flat: true });
  rb(img, [add(last.h, last.u, 1), add(last.h, last.u, 3)], [2, 2], () => TR[2], { flat: true });
}
// what is left of it on the next two frames: the rim and two inner strokes, burning back towards the blade, then its last scraps
const remnant = (img, path, reach, stage) => {
  for (const [off, t0, t1, c] of stage === 1 ? [[0.8, 0.42, 1, 1], [2.6, 0.62, 1, 1], [reach * 0.13, 0.56, 0.94, 0], [reach * 0.23, 0.7, 0.97, 0]] : [[0.8, 0.7, 0.98, 0], [reach * 0.13, 0.82, 0.97, 0]]) {
    let q0 = null; for (const p of path) { if (p.t < t0 || p.t > t1) continue; const q = add(p.tip, p.u, -off), e = (p.t - t0) / (t1 - t0), w = Math.min(1.7, 0.7 + e * 1.8) * (e > 0.9 ? 0.7 : 1); if (q0 && !(stage === 2 && Math.floor(p.t * 26) % 3 === 0)) rb(img, [q0, q], [w, w], () => TR[c + (stage === 1 && off < 1 && e > 0.5 ? 1 : 0)], { flat: true }); q0 = q; } }
};
// the mace: a round-headed comet, white at the head, its tail in strokes that run out one after another
function comet(img, path, head, solid = () => {}) {
  const N = path.length - 1, c = path.map((p) => add(p.h, p.u, head)), r = (t) => 0.6 + 3.6 * Math.pow(t, 0.8), end = c[N], b = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
  for (const q of c) { b.x0 = Math.min(b.x0, q[0] - 6); b.y0 = Math.min(b.y0, q[1] - 6); b.x1 = Math.max(b.x1, q[0] + 6); b.y1 = Math.max(b.y1, q[1] + 6); }
  img.fill(b.x0, b.y0, b.x1, b.y1, (x, y) => {
    const px = x + 0.5, py = y + 0.5, de = Math.hypot(px - end[0], py - end[1]); if (de < 4.6) solid(x, y); if (de < 3) return TR[3]; if (de < 4.6) return TR[2];
    let best = -1, bm = 1; for (let s = 0; s <= N; s++) { const m = Math.hypot(px - c[s][0], py - c[s][1]) / r(path[s].t); if (m < bm) { bm = m; best = s; } }
    if (best < 0) return 0; const t = path[best].t, side = (px - c[best][0]) * path[best].u[0] + (py - c[best][1]) * path[best].u[1], v = side / r(t);   // -1 inside the arc .. 1 outside it
    const from = v > 0.45 ? 0.08 : v > -0.1 ? 0.34 : v > -0.55 ? 0.2 : 0.46; if (t < from) return 0;
    if (t >= TAIL) solid(x, y);
    if (v > 0.45) return TR[t > 0.5 ? 3 : t > 0.24 ? 2 : 1];
    if (v > -0.1) return TR[t > 0.74 ? 3 : t > 0.5 ? 2 : 1];
    return TR[t > 0.82 ? 2 : t > 0.5 ? 1 : 0];
  });
  rb(img, [add(path[N].h, path[N].u, 2), add(end, path[N].u, -3)], [1.4, 1.4], () => TR[1], { flat: true });
}
// thrust and stab: a needle along the line of the blade, from the fist to just past the point. A white core its whole
// length inside a pale edge, the blue only at the fist end where it breaks into a dither; two short streaks beside it,
// and at the point a gleam drawn out along the thrust (longer for a stab: the whole blow is that one flash).
function spike(img, p0, p1, o = {}) {
  const d = sub(p1, p0), l = len(d) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], hw = (e) => lerp(o.w ?? 2, 0.5, Math.pow(e, 0.8));
  const poly = []; for (let i = 0; i <= 8; i++) poly.push(add(add(p0, u, (l * i) / 8), n, hw(i / 8))); for (let i = 8; i >= 0; i--) poly.push(add(add(p0, u, (l * i) / 8), n, -hw(i / 8)));
  img.poly(poly, (x, y) => { const w = sub([x + 0.5, y + 0.5], p0), e = (w[0] * u[0] + w[1] * u[1]) / l, s = Math.abs(w[0] * n[0] + w[1] * n[1]); if (e < 0.12 && ((x + y) & 1)) return 0; return s < 0.62 ? TR[e > 0.22 ? 3 : 2] : TR[e > 0.5 ? 2 : e > 0.2 ? 1 : 0]; });
  for (const [e, off, ln, c] of [[0.1, 3, 0.22, 0], [0.3, -3, 0.26, 1], [0.56, 3, 0.12, 1]]) rb(img, [add(add(p0, u, l * e), n, off), add(add(p0, u, l * (e + ln)), n, off)], [1, 1], () => TR[c], { flat: true });
  const g = o.gleam ?? 3, c = [Math.floor(p1[0]), Math.floor(p1[1])];
  for (let k = -g; k <= g + 2; k++) img.px(c[0] + k, c[1], Math.abs(k) < g ? TR[3] : TR[2]);
  for (let k = -2; k <= 2; k++) if (k) img.px(c[0], c[1] + k, Math.abs(k) < 2 ? TR[3] : TR[2]);
  for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) img.px(c[0] + i, c[1] + j, TR[2]);
}
// the glint a blade catches as it settles: a small four-pointed star
function glint(img, c) { const cx = Math.floor(c[0]), cy = Math.floor(c[1]); for (let k = -3; k <= 3; k++) { const col = TR[Math.abs(k) < 2 ? 3 : 2]; img.px(cx + k, cy, col); img.px(cx, cy + k, col); } for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) img.px(cx + i, cy + j, TR[1]); }
function flash(img, c, r) { const cx = Math.floor(c[0]), cy = Math.floor(c[1]); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const m = Math.abs(x) + Math.abs(y); if (m <= r) img.px(cx + x, cy + y, m < r ? TR[3] : TR[2]); } }

// the lash of a whip on one frame: a smoothed line from the hand through the keyed points, two pixels thick inside an
// ink edge, never below the floor; on the crack frame a small star at the tip
export function lashCells(h, pose, len, floorY) {
  let pts = [[h[0], h[1]], ...pose.lash.map(([x, y]) => [h[0] + x * len, Math.min(pose.air ? 1e9 : floorY, h[1] + y * len)])];
  for (let k = 0; k < 2; k++) { const q = [pts[0]]; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(pts[pts.length - 1]); pts = q; }
  const cells = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let k = 0; k < n; k++) cells.push([Math.floor(a[0] + ((b[0] - a[0]) * k) / n), Math.floor(a[1] + ((b[1] - a[1]) * k) / n)]); }
  return cells;
}
function lashOn(img, h, pose, W, floorY) {
  let pts = [[h[0], h[1]], ...pose.lash.map(([x, y]) => [h[0] + x * W.len, Math.min(pose.air ? 1e9 : floorY, h[1] + y * W.len)])];
  for (let k = 0; k < 2; k++) { const q = [pts[0]]; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(pts[pts.length - 1]); pts = q; }
  const cells = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let k = 0; k < n; k++) cells.push([Math.floor(a[0] + ((b[0] - a[0]) * k) / n), Math.floor(a[1] + ((b[1] - a[1]) * k) / n)]); }
  for (const [x, y] of cells) for (let j = -1; j <= 2; j++) for (let i = -1; i <= 1; i++) img.px(x + i, y + j, INK);
  cells.forEach(([x, y], k) => { img.px(x, y, W.R[W.a]); img.px(x, y + 1, W.R[W.b]); if (W.barb && k % 7 === 5) { img.px(x, y - 1, W.R[W.a + 1] || W.R[W.a]); img.px(x, y + 2, W.R[W.b]); } });
  const [tx, ty] = cells[cells.length - 1];
  if (W.bob) for (let j = -1; j <= 2; j++) for (let i = -1; i <= 2; i++) img.px(tx + i, ty + j, (i === -1 || i === 2) && (j === -1 || j === 2) ? 0 : i + j < 1 ? W.R[4] : W.R[2]);
  if (pose.crack) for (const [i, j, c] of [[2, 0, 3], [3, 0, 3], [4, 0, 2], [1, -2, 2], [2, -3, 1], [1, 2, 2], [2, 3, 1], [5, 0, 1], [0, 0, 3]]) img.px(tx + i, ty + j, TR[c]);
}
// A whip at the snap (`streak`): for those two ticks the lash is not seen, only the light it leaves: a white core its
// whole length inside a pale edge, thickest in the middle and tapering to the stock, and a burst at the tip where it cracks.
// Laid over the lash by the arms packs (cells = lashCells()).
export function lashStreak(img, cells) {
  const N = cells.length - 1;
  cells.forEach(([x, y], k) => { const t = k / N; if (t < 0.1) return; if (t < 0.24) { if ((x + y) & 1) img.px(x, y, TR[1]); return; }
    img.px(x, y, TR[3]); img.px(x, y + 1, TR[t > 0.4 ? 3 : 2]); if (t > 0.34) { img.px(x, y - 1, TR[t > 0.6 ? 2 : 1]); img.px(x, y + 2, TR[t > 0.6 ? 2 : 1]); } });
  const [tx, ty] = cells[N];
  for (let k = -6; k <= 6; k++) { const c = TR[Math.abs(k) < 3 ? 3 : Math.abs(k) < 5 ? 2 : 1]; img.px(tx + k, ty, c); img.px(tx + k, ty + 1, c); if (Math.abs(k) < 5) { img.px(tx, ty + k, c); img.px(tx + 1, ty + k, c); } }
  for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let k = 1; k <= 3; k++) img.px(tx + (i > 0 ? 1 : 0) + i * k, ty + (j > 0 ? 1 : 0) + j * k, TR[k < 3 ? 2 : 1]);
}
// a blow lands from his own breast outward: the arm and the shaft strike what stands against him, not the far end alone
export const fromArm = (b, x = 14) => (b && b[0] > x ? [x, b[1], b[2] + b[0] - x, b[3]] : b);
export const boxOf = (img, F, pad = 0) => { const b = img.bounds(); return b ? [b.x - F.ox - pad, b.y - F.oy - pad, b.w + pad * 2, b.h + pad * 2] : null; };
const union = (a, b) => { if (!a) return b; if (!b) return a; const x0 = Math.min(a[0], b[0]), y0 = Math.min(a[1], b[1]); return [x0, y0, Math.max(a[0] + a[2], b[0] + b[2]) - x0, Math.max(a[1] + a[3], b[1] + b[3]) - y0]; };
// the weapon angle for a blade of this reach: the keyed angle, or the nearest allowed angle that keeps the point off the floor
// (pad: how far over the floor the point must stay. Heads are wider than blades: floorPad() below.)
export function floorSafe(pose, hand, reach, pad = 1) {
  if (pose.air || hand[1] + ANGLES[pose.wi].u[1] * reach <= -pad) return pose.wi;
  let b = pose.wi, bd = 999; ANGLES.forEach((a, i) => { if (hand[1] + a.u[1] * reach > -pad) return; const d = Math.abs(((ANGLES[pose.wi].deg - a.deg + 540) % 360) - 180); if (d < bd) { bd = d; b = i; } }); return b;
}
// `wb` in an attack's anim: the frames on which the weapon is hauled round behind his back, and is drawn before he is.
// The frames of every attack with the striking hand, the far hand and the angle the weapon is held at for a short,
// medium and long reach (34 / 45 / 56). The arms packs (tools/art/packs/arms.mjs) draw each weapon at just these angles.
export const ATTACK = /^(slash|crush|thrust|heavy|stab|whip|throw|shoot|bow)_/;
let ATK = null;
// A mace, a hammer or an axe carries a head some 5 px round its line: those swings keep it that far off the stone. Of
// the great weapons a sword may bring its point right down to the floor, but a great axe or great hammer (HEADED) has
// a head as wide again, so the heavy swing has a second list of angles for them (`wh` in the atlas, `angH` here).
export const HEADED = new Set(['greataxe', 'greathammer']);
export const floorPad = (name, type) => (/^crush_/.test(name) ? 9 : /^heavy_/.test(name) && HEADED.has(type) ? 15 : 1);
const atkFrame = (pose, F, name) => { const hand = F.anchors.hand, hid = pose.smear || pose.gone; return { pose, F: { ox: F.ox, oy: F.oy, w: F.w, h: F.h }, hand, handF: F.anchors.handF, ang: [34, 45, 56].map((r) => (hid ? -1 : floorSafe(pose, hand, r, floorPad(name)))), angH: /^heavy_/.test(name) ? (hid ? -1 : floorSafe(pose, hand, 60, floorPad(name, 'greataxe'))) : undefined }; };
export function attackFrames() {
  if (ATK) return ATK; ATK = {};
  for (const [name, an] of Object.entries(buildAnims())) if (ATTACK.test(name)) ATK[name] = an.frames.map((pose) => atkFrame(pose, drawHero(pose), name));
  return ATK;
}
// Smears and hit boxes come in trail sets: one per way of swinging and length of reach (src/arms.js tsetOf), shared by
// every weapon that swings so. The weapons themselves are drawn in the arms packs, not here.
// His six flourishes (tools/art/stride.mjs) are drawn on a sheet of their own, hero_moves: a lazy atlas the game fetches
// when it wants one (src/player.js accent(): until it is in, the stock pose plays). Their anims stay in the hero's
// table with `pack` naming the sheet their frames are on. Both sheets stay at most 2048 px on a side.
export const MOVES = ['doubleJump', 'silverToss', 'bellguard', 'gallowsHeel', 'murderStep', 'vesperOath'], MOVES_PACK = 'hero_moves';
export function bakeHero() {
  const stock = buildAnims(), AN = { ...stock, ...supplemental(stock, HIP_K, solve, dressAnim) }, atlas = new Atlas(2048), moves = new Atlas(2048), anims = {}, preview = [], tsets = {}, drawn = {}; ATK = {};
  for (const [name, an] of Object.entries(AN)) {
    const out = (anims[name] = { frames: [], dur: an.dur, loop: !!an.loop, sc: [], sh: [], hd: [], wa: [], wm: [], wl: [], ey: [] }); drawn[name] = [];
        const sheet = MOVES.includes(name) ? moves : atlas; if (sheet === moves) out.pack = MOVES_PACK;
    if (ATTACK.test(name)) ATK[name] = [];
    an.frames.forEach((pose, i) => {
      const F = drawHero(pose), key = `${name}_${i}`;
      if (pose.effect) decorate(F, pose, solve(pose), stock, HIP_K, solve);
      sheet.add(key, F.img, { ox: F.ox, oy: F.oy });
      const hand = F.anchors.hand;
      out.frames.push(key); out.sc.push(F.anchors.scarf); out.sh.push(F.anchors.sh); out.hd.push([Math.floor(hand[0]), Math.floor(hand[1])]); for (const [k, reach] of [['wa', 34], ['wm', 45], ['wl', 56]]) out[k].push(pose.smear || pose.gone || !ATTACK.test(name) ? -1 : floorSafe(pose, hand, reach, floorPad(name))); if (/^heavy_/.test(name)) (out.wh = out.wh || []).push(pose.smear || pose.gone ? -1 : floorSafe(pose, hand, 60, floorPad(name, 'greataxe'))); out.ey.push(pose.face === 'n' ? F.anchors.eye : null); if (pose.behind) (out.wb = out.wb || {})[i] = 1;
      if (pose.bow || pose.hfOut) { (out.hf = out.hf || []).push([Math.floor(F.anchors.handF[0]), Math.floor(F.anchors.handF[1])]); }
      if (ATTACK.test(name)) ATK[name].push(atkFrame(pose, F, name));
      drawn[name].push({ F, pose, hand }); preview.push({ img: F.img, ox: F.ox, oy: F.oy, name, i, pose, F });
    });
  }
  // the blink: two pixels laid over the eye by the game at random
  { const b = new Img(2, 1); b.px(0, 0, FACES.blink.w); b.px(1, 0, FACES.blink.e); atlas.add('blink', b, { ox: 0, oy: 0 }); }
  const sets = new Map(); for (const w of Object.values(ARMS)) if (w.tset && !sets.has(w.tset)) sets.set(w.tset, w);
  for (const [tk, wp] of [...sets].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
    const out = (tsets[tk] = { trails: {}, hit: {} });
    for (const st of ['stand', 'crouch', 'air']) {
      const name = `${wp.anim}_${st}`, D = drawn[name]; out.trails[name] = {}; out.hit[name] = {};
      const lastHit = D.reduce((m, f, i) => (f.pose.hit ? i : m), -1);
      D.forEach(({ F, pose, hand }, i) => {
        const T = (q) => [q[0] + F.ox, q[1] + F.oy], hc = [Math.floor(hand[0]) + 0.5, Math.floor(hand[1]) + 0.5], down = lands(name, i), u = ANGLES[down ? landing(hc[1], (ai) => ANGLES[ai].u[1] * wp.reach + 6, floorSafe(pose, hand, 34, 9)) : floorSafe(pose, hand, wp.reach > 45 ? 56 : wp.reach > 34 ? 45 : 34, floorPad(name))].u, tip = add(hc, u, wp.reach), thr = wp.anim === 'thrust' || wp.anim === 'stab';
        const wbox = [Math.min(hc[0], tip[0]) - 3, Math.min(hc[1], tip[1]) - 3, Math.abs(tip[0] - hc[0]) + 6, Math.abs(tip[1] - hc[1]) + 6].map(Math.round);
        if (down) wbox[3] = -wbox[1];   // its head is on the floor, so the blow reaches the floor
        if (!thr && wbox[3] < 16) { wbox[1] = Math.round(wbox[1] + wbox[3] / 2 - 8); wbox[3] = 16; } // a swung blade held level still strikes a band, not a line
        let img = null, hot = null;   // hot: the part of a smear that is whole (not its dithered tail): the blow lands there and nowhere else
        if (pose.smear) {
          img = new Img(F.w, F.h); hot = new Img(F.w, F.h); const prev = D[i - 1] || D[i], h0 = [Math.floor(prev.hand[0]) + 0.5, Math.floor(prev.hand[1]) + 0.5], solid = (x, y) => hot.px(x, y, TR[3]);
          if (thr) { const n = [-u[1], u[0]]; spike(img, T(add(hc, u, -1)), T(add(hc, u, wp.reach + 3)), { w: wp.anim === 'stab' ? 1.7 : 2.1, gleam: wp.anim === 'stab' ? 4 : 3 });   // from inside the fist: a needle never runs back through his own body, nor floats ahead of his knuckles
            rb(img, [T(add(add(hc, u, 2.2), n, -3.2)), T(add(add(hc, u, 2.2), n, 3.2))], [2, 2], () => TR[2], { flat: true }); hot = img; }                                    // and a bar of light where the guard is
          else { const [a0, a1] = Array.isArray(pose.smear) ? pose.smear : [prev.pose.w, pose.w], path = sweepPath(T, h0, hc, a0, a1, wp.reach, pose.sweep || 1); if (wp.head) comet(img, path, wp.head, solid); else crescent(img, path, wp.reach, { thick: wp.cls === 'heavy' ? 0.36 : 0.4, solid }); }
        } else if (pose.rem && i >= 2 && D[i - 1].pose.smear) {   // a remnant only follows a smear
          img = new Img(F.w, F.h); const pp = D[i - 1], p0 = D[i - 2], h0 = [Math.floor(p0.hand[0]) + 0.5, Math.floor(p0.hand[1]) + 0.5], h1 = [Math.floor(pp.hand[0]) + 0.5, Math.floor(pp.hand[1]) + 0.5];
          if (thr) { flash(img, T(add(hc, u, wp.reach + 1)), 1); const a = T(add(hc, u, 4)), b = T(add(hc, u, wp.reach - 4)); for (let x = Math.floor(a[0]); x < b[0]; x += 2) img.px(x, Math.floor(a[1]) + 2, TR[0]); }
          else { const [a0, a1] = Array.isArray(pp.pose.smear) ? pp.pose.smear : [p0.pose.w, pp.pose.w], path = sweepPath(T, h0, h1, a0, a1, wp.head || wp.reach, pp.pose.sweep || 1); remnant(img, path, wp.head || wp.reach, 1); }
        } else if (pose.rem === 2 && !thr && i >= 3 && D[i - 2].pose.smear) {   // and its last scraps a frame later
          img = new Img(F.w, F.h); const pp = D[i - 2], p0 = D[i - 3], a0 = Array.isArray(pp.pose.smear) ? pp.pose.smear : [p0.pose.w, pp.pose.w], hh = (q) => [Math.floor(q.hand[0]) + 0.5, Math.floor(q.hand[1]) + 0.5]; remnant(img, sweepPath(T, hh(p0), hh(pp), a0[0], a0[1], wp.head || wp.reach, pp.pose.sweep || 1), wp.head || wp.reach, 2);
        } else if (wp.anim === 'slash' && i === lastHit + 1 && !pose.smear) {   // the settle: the blade catches the light once, near its point
          img = new Img(F.w, F.h); glint(img, T(add(hc, u, wp.reach * 0.8)));
        }
        if (img && img.bounds()) { const key = `t_${tk}_${st}_${i}`; atlas.add(key, img, { ox: F.ox, oy: F.oy }); out.trails[name][i] = key; }
        if (pose.hit) { const b = fromArm(pose.smear && hot && hot.bounds() ? boxOf(hot, F) : wbox); if (wp.cls !== 'heavy' && b[0] < 2) { b[2] += b[0] - 2; b[0] = 2; } out.hit[name][i] = b; }   // (nor does a one-handed cut strike the air behind his back)
      });
    }
  }
  // the cloth map as a picture laid out exactly like the built atlas (frame for frame, pixel for pixel)
  const clothMap = (built) => { const im = new Img(built.img.w, built.img.h);
    for (const p of preview) { const f = built.frames[`${p.name}_${p.i}`]; if (!f) continue; const dx = p.ox - f.ox, dy = p.oy - f.oy, w = p.F.w;   // (the frames on this sheet)
      for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) { const c = p.F.cloth[(y + dy) * w + x + dx]; if (c && built.img.d[(f.y + y) * built.img.w + f.x + x] >>> 24) im.d[(f.y + y) * im.w + f.x + x] = c; } }
    return im; };
  return { atlas, moves, anims, tsets, preview, clothMap };
}
// Bake both sheets into data.atlases (assets/art.json) and out/sprites: each picture an indexed PNG (a hundred-odd
// colours), each beside its cloth map (RGBA: its channels are numbers, not colours, and stay exact).
export function writeHero(data, out = 'assets') {
  const h = bakeHero(), built = {};
  for (const [name, atlas, extra] of [['hero', h.atlas, { anims: h.anims, tsets: h.tsets }], [MOVES_PACK, h.moves, { lazy: true }]]) {
    const b = (built[name] = atlas.build()); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(`${name} is ${b.img.w} x ${b.img.h}: keep every image at most 2048 px on a side`);
    b.img.saveIndexed(`${out}/sprites/${name}.png`); h.clothMap(b).save(`${out}/sprites/${name}_cloth.png`);
    data.atlases[name] = { src: `sprites/${name}.png`, frames: b.frames, ...extra, cloth: `sprites/${name}_cloth.png` };
    console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  }
  return { ...h, built };
}

// preview: node tools/art/hero.mjs [anim prefix] [cols] [trail set] [bg]   (OUT=..., SC=3, HITS=1)
if (process.argv[1] && process.argv[1].endsWith('hero.mjs')) {
  const { preview, atlas, tsets } = bakeHero(), built = atlas.build();
  const only = process.argv[2] || '', cols = +(process.argv[3] || 8), ts = tsets[process.argv[4]], bg = process.argv[5];
  const fr = (k) => { const f = built.frames[k]; return [built.img.crop(f.x, f.y, f.w, f.h), f]; };
  const list = preview.filter((p) => p.name.startsWith(only)).map((p) => {
    const img = new Img(p.img.w + 80, p.img.h), ox = p.ox + 40; img.blit(p.img, 40, 0);
    const tk = ts && ts.trails[p.name] && ts.trails[p.name][p.i]; if (tk) { const [im, f] = fr(tk); img.blit(im, ox - f.ox, p.oy - f.oy); }
    if (process.env.HITS && ts && ts.hit[p.name] && ts.hit[p.name][p.i]) { const h = ts.hit[p.name][p.i]; for (let x = 0; x < h[2]; x++) { img.px(ox + h[0] + x, p.oy + h[1], C('#ff3060')); img.px(ox + h[0] + x, p.oy + h[1] + h[3] - 1, C('#ff3060')); } for (let y = 0; y < h[3]; y++) { img.px(ox + h[0], p.oy + h[1] + y, C('#ff3060')); img.px(ox + h[0] + h[2] - 1, p.oy + h[1] + y, C('#ff3060')); } }
    return { img, ox, oy: p.oy };
  });
  const cell = [+(process.env.CW || 112), +(process.env.CH || 92)];
  sheet(list, { cols, cell, origin: [+(process.env.OX || 46), cell[1] - 8], bg: bg === 'hall' ? ['#3a2030', '#4a2a3c'] : bg === 'night' ? ['#17152a', '#1f1d36'] : undefined }).save(process.env.OUT || '/tmp/out/hero_sheet.png', +(process.env.SC || 3));
  console.log('frames', preview.length, 'atlas', built.img.w, built.img.h, 'sprites', Object.keys(built.frames).length, 'trail sets', Object.keys(tsets).length);
}
