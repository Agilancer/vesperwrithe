import {clockwork} from './_relics.mjs';
// The Forge Tyrant, the boss of the Foundry (src/bosses/foundry.js). Atlas boss_foundry.
// A giant in blackened plate with a furnace for a heart: the grate in its breastplate shows the fire inside, its seams
// and rivets glow at a dull red heat, its bucket helm has a slit of molten light for eyes and a short flue on its crown,
// and it swings a two-handed forge hammer whose striking face is red hot. About 150 px to the crown; Straker is 54.
// Pieces: the giant in every pose (each rasterised from a posed skeleton, the hammer drawn at its angle in the pose,
// nothing rotated or scaled), the ripple of fire a slam sends along the floor, its embers at eight headings, the slag
// they leave, the floor vents (cold, glowing) and the fire that bursts out of them.
// Faces right; feet on y = 0; units are pixels.
import { Img, C, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len, LIGHT, ikp, blend, ease } from '../rig.mjs';
import { ENV, BOSSES_3 as B } from '../palette.mjs';

const ID = 'foundry';
const PL = B.plate, HT = B.heat, MO = B.molten, SO = B.soot, FL = ENV.flame, IR = ENV.iron;
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
const perp = (u) => [-u[1], u[0]];
const R_ = (q) => [Math.round(q[0]), Math.round(q[1])];
// cooling (its death): the heat ramps step down toward soot
let CO = 0; const H_ = (R) => (CO ? R.map((c, i) => (i - CO >= 0 ? R[i - CO] : SO[Math.min(SO.length - 1, Math.max(0, i))])) : R);

function orb(L, c, rx, ry, R, o = {}) {
  L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return tone(R, (u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2] + 0.28) / 1.3 + (o.bias || 0)); });
}
// a plate: a banded strip with a hot seam down its shadow edge
const plate = (bias = 0, seam = true) => (s, u, x, y, nx, ny) => { const k = nx * LIGHT[0] + ny * LIGHT[1], away = s * Math.sign(k || 1) < -0.82; if (seam && away) return H_(HT)[1]; return tone(PL, lit(s, nx, ny) + bias); };
function rivet(L, q, hot) { const p = R_(q); L.px(p[0], p[1], hot ? H_(HT)[3] : PL[5]); L.px(p[0] + 1, p[1] + 1, hot ? H_(HT)[1] : PL[1]); }

// ------------------------------------------------------------------------------------------------ the skeleton
// pose: lean (deg forward), crouch 0..1, fN fF feet [x, lift], hg the lower hand on the haft, ha the haft's heading
// (dir(): 0 down, 90 forward, 180 up), grate 0..2 (the furnace door: shut, glowing, thrown open), visor 0..2, smoke
const BASE = { lean: 4, crouch: 0, fN: [14, 0], fF: [-16, 0], hg: [20, -72], ha: 33, grate: 0.6, visor: 1, sway: 0, head: 0, drop: 0 };
const HAFT = 86;
function solve(p) {
  const H = [p.sway, -62 + p.crouch * 16], u = dir(180 - p.lean), f = perp(u);
  const C = add(H, u, 30), N = add(H, u, 52), hu = dir(180 - p.lean - p.head), hf = perp(hu), HD = add(N, hu, 14);
  const SN = add(add(C, u, 16), f, 5), SF = add(add(C, u, 17), f, -15);
  const leg = (ft, s) => { const foot = [ft[0], -ft[1]], hip = add(H, f, s), ank = add(foot, [-3, -7]), r = ikp(hip, ank, 32, 30, -1); return { hip, knee: r.mid, ank: r.end, foot }; };
  const hu2 = dir(p.ha), lo = p.hg, up = add(lo, hu2, 22);
  const arm = (sh, hand) => { const r = ikp(sh, hand, 30, 29, 1); return { sh, el: r.mid, hand: r.end }; };
  return { H, u, f, C, N, hu, hf, HD, SN, SF, lN: leg(p.fN, 6), lF: leg(p.fF, -8), aN: arm(SN, lo), aF: arm(SF, up), hu2, lo, up, butt: add(lo, hu2, -12), head: add(lo, hu2, HAFT - 14) };
}

// ------------------------------------------------------------------------------------------------ the parts
function leg(L, T, l, far) {
  const b = far ? -0.18 : 0;
  ribbon(L, [T(l.hip), T(l.knee)], [24, 18], plate(b));
  ribbon(L, [T(l.knee), T(l.ank)], [17, 14], plate(b));
  orb(L, T(l.knee), 9, 8, PL, { bias: b + 0.06 }); rivet(L, T(add(l.knee, [2, -2])), true);
  // the sabaton: a long armoured foot, lames across it
  const a = T(l.ank), ft = T(l.foot); L.poly([[a[0] - 9, a[1] - 3], [a[0] + 6, a[1] - 4], [ft[0] + 18, ft[1] - 4], [ft[0] + 20, ft[1]], [a[0] - 10, ft[1]]], tone(PL, 0.45 + b));
  L.poly([[a[0] - 8, a[1] - 3], [a[0] + 6, a[1] - 4], [ft[0] + 18, ft[1] - 4], [ft[0] + 12, ft[1] - 3]], tone(PL, 0.7 + b));
  for (let k = 0; k < 3; k++) L.vline(a[0] + 2 + k * 5, a[1] - 3, ft[1] - 1, PL[1]);
}
function arm(L, T, a, far) {
  const b = far ? -0.2 : 0;
  ribbon(L, [T(a.sh), T(a.el)], [17, 14], plate(b));
  ribbon(L, [T(a.el), T(a.hand)], [15, 12], plate(b));
  orb(L, T(a.el), 7, 7, PL, { bias: b + 0.05 });
  orb(L, T(a.hand), 7.5, 6.5, PL, { bias: b - 0.04 });   // the gauntlet round the haft
  const k = T(a.hand); L.hline(Math.round(k[0] - 4), Math.round(k[0] + 3), Math.round(k[1]) - 1, PL[1]);
}
function pauldron(L, T, sh, u, f, far) { const c = add(add(sh, u, 4), f, far ? -2 : 1); orb(L, T(c), 15, 12, PL, { bias: far ? -0.2 : 0.02 }); for (let k = 0; k < 3; k++) { const q = T(add(add(c, u, 7 - k * 5), f, -12 + k)); L.hline(Math.round(q[0]), Math.round(q[0] + 18), Math.round(q[1]), H_(HT)[1]); } rivet(L, T(add(c, u, 5)), true); }
function hammer(L, T, g, p) {
  // the haft: black iron, wound with a grip
  ribbon(L, [T(g.butt), T(g.head)], [6, 6], (s, u, x, y, nx, ny) => tone(IR, lit(s, nx, ny) - (Math.floor(u) % 6 < 2 && u < 40 ? 0.2 : 0)));
  // the head: a great block across the haft, its striking face red hot
  const c = g.head, hu = g.hu2, hn = perp(hu), P = (a, b) => T(add(add(c, hu, a), hn, b));
  L.poly([P(-11, -18), P(11, -18), P(11, 18), P(-11, 18)], PL[2]);
  L.poly([P(-11, -18), P(11, -18), P(11, -6), P(-11, -6)].map((q) => q), tone(PL, 0.62));
  for (const s of [-1, 1]) { L.poly([P(-11, 12 * s), P(11, 12 * s), P(11, 18 * s), P(-11, 18 * s)], H_(HT)[3]); L.poly([P(-11, 15.5 * s), P(11, 15.5 * s), P(11, 18 * s), P(-11, 18 * s)], H_(MO)[1]); }   // both striking faces, red hot
  for (const a of [-7, 0, 7]) rivet(L, P(a, -8), false);
  const band = [P(-12, -2), P(12, -2), P(12, 2), P(-12, 2)]; L.poly(band, PL[1]);
}
function torso(L, T, g, p) {
  // the fauld: hoops of plate over the hips
  for (let k = 0; k < 3; k++) { const a = add(g.H, g.u, 6 - k * 6); ribbon(L, [T(add(a, g.f, -22 + k)), T(add(a, g.f, 22 - k))], [9, 9], plate(-0.05 * k)); }
  // the barrel of the breastplate
  orb(L, T(add(g.C, g.u, 2)), 29, 30, PL, { bias: 0.02 });
  for (const t of [-20, -8, 4]) { const q = T(add(add(g.C, g.u, t), g.f, -4)); L.hline(Math.round(q[0] - 22), Math.round(q[0] + 10), Math.round(q[1]), PL[1]); }
  // the furnace: a grate on the breast, fire behind the bars, the door's frame glowing
  const c = add(add(g.C, g.u, 6), g.f, 12), gw = 10, gh = 13, open = p.grate;
  for (let y = -gh; y <= gh; y++) for (let x = -gw; x <= gw; x++) {
    const q = T(add(add(c, g.f, x), g.u, -y)), frame = Math.abs(x) >= gw - 1 || Math.abs(y) >= gh - 1, bar = !frame && open < 1.6 && (x + gw) % 5 === 2;
    const fire = H_(MO)[clamp(Math.round(open * 1.4 + 1.2 - Math.abs(y) / gh * 1.6 - Math.abs(x) / gw * 0.8), 0, 4)];
    L.px(Math.round(q[0]), Math.round(q[1]), frame ? H_(HT)[open > 0.5 ? 3 : 2] : bar ? PL[1] : fire);
  }
  for (const [x, y] of [[-gw, -gh], [gw, -gh], [-gw, gh], [gw, gh]]) rivet(L, T(add(add(c, g.f, x), g.u, -y)), true);
}
function helm(L, T, g, p) {
  const c = g.HD, hu = g.hu, hf = g.hf;
  // the gorget, the bucket of the helm, the flue on its crown
  ribbon(L, [T(add(g.N, hu, -6)), T(add(g.N, hu, 4))], [24, 22], plate(-0.04));
  ribbon(L, [T(add(c, hu, -12)), T(add(c, hu, 12))], [27, 24], plate(0.02), { flat: true });
  ribbon(L, [T(add(add(c, hu, 12), hf, -4)), T(add(add(c, hu, 20), hf, -5))], [8, 7], plate(-0.06, false), { flat: true });
  const top = T(add(add(c, hu, 20), hf, -5)); L.hline(Math.round(top[0] - 4), Math.round(top[0] + 3), Math.round(top[1]), H_(HT)[2]);
  // the slit: molten light across the front of the bucket
  for (let x = -2; x <= 13; x++) for (let y = -1; y <= 1; y++) { const q = R_(T(add(add(c, hf, x), hu, 2 + y))); if (x > 11 && y !== 0) continue; L.px(q[0], q[1], p.visor > 0 ? H_(MO)[clamp(Math.round(p.visor * 1.5 + (y === 0 ? 1.5 : 0) - (x < 2 ? 1 : 0)), 0, 4)] : PL[0]); }
  for (const t of [-8, 8]) rivet(L, T(add(add(c, hu, t), hf, 9)), true);
  L.hline(...(() => { const a = R_(T(add(add(c, hu, -9), hf, -12))), b = R_(T(add(add(c, hu, -9), hf, 12))); return [a[0], b[0], a[1], PL[1]]; })());
}

// ------------------------------------------------------------------------------------------------ the frame
export function drawTyrant(pose, o = {}) {
  const p = { ...BASE, ...pose }, F = new Frame(320, 300, 160, 270), g = solve(p), T = (q) => F.P(q);
  CO = Math.round(p.cool || 0);
  const sep = { sep: PL[0], sepAll: true };
  if (!p.drop) { F.part((L) => arm(L, T, g.aF, true), sep); }
  F.part((L) => pauldron(L, T, g.SF, g.u, g.f, true), sep);
  F.part((L) => leg(L, T, g.lF, true), sep);
  if (p.hammerBack) F.part((L) => hammer(L, T, g, p), sep);
  F.part((L) => torso(L, T, g, p), sep);
  F.part((L) => leg(L, T, g.lN, false), sep);
  F.part((L) => helm(L, T, g, p), sep);
  if (!p.hammerBack && !p.dropped) F.part((L) => hammer(L, T, g, p), sep);
  if (p.dropped) F.part((L) => hammer(L, T, { ...g, butt: [-60, -5], head: [10, -18], hu2: [1, 0.02] }, p), sep);
  F.part((L) => pauldron(L, T, g.SN, g.u, g.f, false), sep);
  F.part((L) => arm(L, T, g.aN, false), sep);
  if (p.drop) F.part((L) => arm(L, T, g.aF, true), sep);
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (o.dissolve) { const d = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 3) * 0.4 < d) F.img.px(x, y, 0); }
  if(!o.dissolve) clockwork(F,g,p,true);
  F.finish();
  CO = 0;
  F.anchors = { hh: R_(g.head), gr: R_(add(add(g.C, g.u, 6), g.f, 14)) };   // the hammer head, the furnace grate
  return F;
}

// a ripple of fire running along the floor from a slam (four frames)
function drawWave(k) {
  const F = new Frame(44, 40, 22, 36), h = [14, 24, 20, 12][k];
  F.part((L) => { for (let x = -16; x <= 16; x++) { const t = Math.abs(x) / 16, hh = Math.round(h * (1 - t * t) * (0.8 + 0.2 * Math.sin(x * 1.3 + k))); for (let y = 0; y < hh; y++) L.px(F.ox + x, F.oy - y, FL[clamp(Math.floor(4 - (y / hh) * 4 + (x + k) % 2 * 0.5 - t), 0, 4)]); } });
  return F;
}
// an ember: a gob of molten slag with a short tail, at eight headings
function drawEmber(k) {
  const F = new Frame(24, 24, 12, 12), u = [Math.cos((k * Math.PI) / 4), Math.sin((k * Math.PI) / 4)], c = F.P([0, 0]);
  F.part((L) => { ribbon(L, [add(c, u, -8), add(c, u, -3), add(c, u, 1)], [1.5, 4, 6], (s, uu) => MO[clamp(Math.floor(uu / 3), 0, 3)]); L.ellipse(c[0] + u[0], c[1] + u[1], 3, 3, MO[3]); L.ellipse(c[0] + u[0] * 1.5, c[1] + u[1] * 1.5, 1.5, 1.5, MO[4]); });
  F.finish({ color: HT[0] }); return F;
}
// slag cooling on the floor (three states)
function drawSlag(k) {
  const F = new Frame(40, 16, 20, 12);
  F.part((L) => { L.ellipse(F.ox, F.oy - 1, 14, 3, MO[2 - Math.min(2, k)]); L.ellipse(F.ox - 2, F.oy - 2, 8, 1.6, MO[3 - Math.min(2, k)]); for (const x of [-9, 4, 10]) L.px(F.ox + x, F.oy - 3, HT[3]); });
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish({ color: HT[0] }); return F;
}
// a vent in the floor: an iron grate, cold or glowing with what is coming up under it
function drawVent(k) {
  const F = new Frame(44, 12, 22, 10);
  F.part((L) => { for (let x = -16; x <= 16; x++) { const bar = (x + 16) % 4 === 0 || Math.abs(x) === 16; for (let y = -3; y <= 0; y++) L.px(F.ox + x, F.oy + y, bar ? (y === -3 ? IR[3] : IR[2]) : k ? MO[clamp(2 + y + (x % 3 === 0 ? 1 : 0), 0, 4)] : IR[0]); } });
  return F;
}
// the fire out of a vent: a column that roars up, stands and gutters (four frames)
function drawPlume(k) {
  const F = new Frame(48, 120, 24, 116), h = [50, 96, 104, 60][k], w = [9, 12, 12, 8][k];
  F.part((L) => { for (let y = 0; y < h; y++) { const t = y / h, ww = Math.round(w * (1 - t * 0.55) + Math.sin(y * 0.4 + k * 2) * 2); for (let x = -ww; x <= ww; x++) { const e = Math.abs(x) / (ww + 0.5); L.px(F.ox + x, F.oy - y, FL[clamp(Math.floor(5 - e * 3 - t * 2.2 + ((x + y) % 2) * 0.4), 0, 5)]); } } });
  return F;
}

// ------------------------------------------------------------------------------------------------ animation
const P_ = (o) => ({ ...BASE, ...o });
function seq(keys, o = {}) { const frames = []; for (const [d, p, x] of keys) frames.push({ d, p: P_(p), ...(x || {}) }); return { frames, loop: !!o.loop }; }
export function tyrantAnims() {
  const A = {};
  // at rest the hammer's head stands on the floor before it, both hands on the haft; the furnace breathes
  const rest = (i) => { const t = (i / 4) * Math.PI * 2; return { lean: 4 + Math.sin(t) * 1.5, crouch: 0.05 + Math.sin(t) * 0.04, grate: 0.6 + Math.sin(t) * 0.3, visor: 1, hg: [20, -72 + Math.sin(t) * 1.5], ha: 33 }; };
  A.idle = seq(Array.from({ length: 4 }, (_, i) => [12, rest(i)]), { loop: true });
  // the walk: a heavy tread, the hammer dragged at its side, head scraping the floor
  A.walk = seq(Array.from({ length: 4 }, (_, i) => { const t = (i / 4) * Math.PI * 2, a = Math.cos(t), b = Math.max(0, Math.sin(t)), c = Math.max(0, -Math.sin(t)); return [9, { lean: 8, crouch: 0.08 + Math.abs(Math.sin(t)) * 0.06, sway: a * 2, fN: [10 + a * 14, b * 8], fF: [-12 - a * 14, c * 8], hg: [28, -64], ha: 55, grate: 0.6 }]; }), { loop: true });
  // the slam: the hammer goes up over its head (the tell, held), then down on the floor before it
  const up = { lean: -10, crouch: 0.1, hg: [0, -146], ha: 205, grate: 1, visor: 2, head: -8, fN: [18, 0], fF: [-22, 0] };
  A.slamWind = seq([[6, { lean: 0, hg: [14, -110], ha: 150, grate: 0.8 }], [8, up]]);
  A.slamHold = seq([[5, up], [5, { ...up, lean: -12, hg: [-2, -150], grate: 1.3 }]], { loop: true });
  const down = { lean: 34, crouch: 0.6, hg: [48, -36], ha: 72, grate: 1.2, visor: 2, head: 6, fN: [26, 0], fF: [-26, 0] };
  A.slam = seq([[3, { lean: 12, crouch: 0.2, hg: [40, -120], ha: 130, grate: 1.2, visor: 2 }], [16, down], [8, { ...down, lean: 22, crouch: 0.4, grate: 0.8 }], [8, { lean: 10, crouch: 0.15, hg: [30, -66], ha: 50 }]]);
  // the sweep: the hammer drawn back low behind it (the tell, held), then swung through at a man's knees
  const back = { lean: -4, crouch: 0.35, hg: [-24, -54], ha: 262, grate: 0.9, visor: 2, head: -2, fN: [22, 0], fF: [-24, 0], hammerBack: 1 };
  A.sweepWind = seq([[6, { lean: 2, crouch: 0.2, hg: [0, -64], ha: 200, hammerBack: 1 }], [8, back]]);
  A.sweepHold = seq([[5, back], [5, { ...back, crouch: 0.4, hg: [-26, -52] }]], { loop: true });
  const thru = { lean: 22, crouch: 0.5, hg: [44, -28], ha: 96, grate: 1, visor: 2, fN: [24, 0], fF: [-22, 0] };
  A.sweep = seq([[3, { ...thru, lean: 6, hg: [10, -46], ha: 150, hammerBack: 1 }], [10, thru], [6, { lean: 14, crouch: 0.3, hg: [30, -60], ha: 40 }], [8, { lean: 8, crouch: 0.15, hg: [24, -68], ha: 36 }]]);
  // the furnace: it throws its arms wide and its head back as the grate flares (the tell), then belches embers
  const wide = { lean: -14, crouch: 0.15, hg: [-4, -96], ha: 150, grate: 1.6, visor: 2, head: -16, fN: [18, 0], fF: [-20, 0] };
  A.belchWind = seq([[6, { lean: -6, hg: [6, -86], ha: 120, grate: 1.1, head: -8 }], [8, wide]]);
  A.belchHold = seq([[4, wide], [4, { ...wide, grate: 2, lean: -16 }]], { loop: true });
  const spew = { lean: 16, crouch: 0.2, hg: [8, -80], ha: 140, grate: 2, visor: 2, head: 8 };
  A.belch = seq([[3, { ...spew, lean: 6 }], [16, spew], [8, { lean: 8, hg: [18, -74], ha: 50, grate: 1 }]]);
  // the roar at half life: the hammer slammed down by its feet, both fists up, the furnace roaring
  const roar = { lean: -12, crouch: 0.1, hg: [6, -84], ha: 28, grate: 2, visor: 2, head: -18, fN: [20, 0], fF: [-22, 0] };
  A.roar = seq([[6, { ...roar, lean: -4, grate: 1.4 }], [36, roar], [8, rest(0)]]);
  A.hurt = seq([[6, { lean: -6, crouch: 0.15, head: -10, grate: 1.4, visor: 2, hg: [16, -78], ha: 40 }], [4, rest(0)]]);
  // its death: the hammer falls, it sinks to its knees, its fire goes out, and it settles into a heap of cold iron
  const kneel = { lean: 22, crouch: 1, fN: [30, 0], fF: [-34, 0], hg: [40, -30], ha: 30, grate: 0.6, visor: 0.4, head: 26, dropped: 1, drop: 1 };
  A.death = seq([
    [10, { lean: -10, crouch: 0.2, head: -20, grate: 2, visor: 2, hg: [10, -90], ha: 120 }],
    [10, { lean: 6, crouch: 0.5, head: 0, grate: 1.6, visor: 1.5, hg: [30, -50], ha: 60, dropped: 1 }],
    [16, { ...kneel, grate: 1.2, visor: 1 }],
    [14, { ...kneel, cool: 1 }],
    [12, { ...kneel, lean: 34, cool: 2, grate: 0, visor: 0 }],
    [8, { ...kneel, lean: 34, cool: 3, grate: 0, visor: 0 }, { o: { dissolve: 0.3 } }],
    [8, { ...kneel, lean: 34, cool: 3, grate: 0, visor: 0 }, { o: { dissolve: 0.55 } }],
    [8, { ...kneel, lean: 34, cool: 3, grate: 0, visor: 0 }, { o: { dissolve: 0.8 } }],
  ]);
  return A;
}

// ------------------------------------------------------------------------------------------------ bake
export function bake() {
  const atlas = new Atlas(1024), A = tyrantAnims(), kinds = { [ID]: {} }, seen = new Map(); let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (kinds[ID][name] = { frames: [], dur: an.frames.map((f) => f.d), loop: an.loop }), anc = [];
    for (const fr of an.frames) {
      const key = JSON.stringify([fr.p, fr.o || 0]); let hit = seen.get(key);
      if (!hit) { const F = drawTyrant(fr.p, fr.o || {}), k = `t_${n++}`; atlas.add(k, F.img, { ox: F.ox, oy: F.oy }); hit = { k, a: F.anchors }; seen.set(key, hit); }
      m.frames.push(hit.k); anc.push(hit.a);
    }
    m.hh = anc.map((a) => a.hh); m.gr = anc.map((a) => a.gr);   // the hammer's head and the furnace grate, per frame
  }
  for (let i = 0; i < 4; i++) { const F = drawWave(i); atlas.add(`wave_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 8; i++) { const F = drawEmber(i); atlas.add(`ember_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 3; i++) { const F = drawSlag(i); atlas.add(`slag_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 2; i++) { const F = drawVent(i); atlas.add(`vent_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 4; i++) { const F = drawPlume(i); atlas.add(`plume_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  return { atlas, meta: { kinds } };
}
