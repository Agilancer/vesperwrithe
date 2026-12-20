import {bench,chimera} from './_relics.mjs';
// The Chimera, the boss of the Menagerie (src/bosses/menagerie.js). Atlas boss_menagerie.
// The thing the keepers bred and could not hold: a lion's forequarters in a black mane, a goat's shaggy haunches on
// cloven hooves, a second head - a ram-horned goat that breathes fire - rising out of its back, and for a tail a viper
// as long as the beast. An iron collar still rings the lion's neck, its chain snapped three links down.
// About 200 px nose to tail-root and 150 px to the top of the tail; Straker is 54.
// Pieces: the beast in every pose (each rasterised from a posed skeleton, nothing rotated or scaled), its fire at sixteen
// headings, the burning patch a fireball leaves, and the stones its charge shakes from the vault.
// Faces right; feet on y = 0; units are pixels.
import { Img, C, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len, LIGHT, ikp, blend, ease } from '../rig.mjs';
import { ENV, BOSSES_3 as B } from '../palette.mjs';

const ID = 'menagerie';
const HI = B.hide, MN = B.mane, WO = B.wool, HO = B.horn, SC = B.scale, BE = B.belly, IR = ENV.iron, FL = ENV.flame, ST = ENV.stone, BLD = ENV.blood;
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
const perp = (u) => [-u[1], u[0]];
const rp = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const R_ = (q) => [Math.round(q[0]), Math.round(q[1])];
// a dying beast's colours step down its ramps
let WD = 0; const W = (R) => (WD ? R.map((c, i) => R[Math.max(0, i - WD)]) : R);

function orb(L, c, rx, ry, R, o = {}) {
  L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)); let t = (u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2] + 0.28) / 1.3 + (o.bias || 0); if (o.fur && ((x * 5 + (y >> 1) * 7 + (x >> 2)) % 17 === 0) && t > 0.35) t -= 0.16; return tone(R, t); });   // fur: short strokes, two rows long
}
// a lock of hair / wool: a tapered curved ribbon, its root fat, its tip blunt
function lock(L, a, u, l, w, R, bias = 0, curl = 0, tip = 2.4) {
  const m = add(add(a, u, l * 0.55), perp(u), curl * 0.5), e = add(add(a, u, l), perp(u), curl);
  ribbon(L, [a, m, e], [w, w * 0.78, tip], (s, uu, x, y, nx, ny) => tone(R, lit(s, nx, ny) + bias - (Math.abs(s) > 0.7 && uu > l * 0.3 ? 0.12 : 0)));
}

// ------------------------------------------------------------------------------------------------ the skeleton
// pose: bx / by body offset (by + = lower), pitch (deg, + = front down), fN fF hN hF the four feet [x, lift],
// hd lion head nod (+ = down), jaw 0..1, mane bristle 0..1, gn goat neck angle (dir()), gh goat muzzle angle, gj goat jaw,
// glow 0..2 (fire in the goat's throat), tl tail segment angles (4, dir()), tj viper jaw, claw (fore claws out)
const BASE = { bx: 0, by: 0, pitch: 0, fN: [50, 0], fF: [40, 0], hN: [-38, 0], hF: [-50, 0], hd: 0, jaw: 0, mane: 0, gn: 160, gh: 112, gj: 0, glow: 0, tl: [235, 190, 145, 118], tj: 0, claw: 0, eye: 1 };
const TSEG = [34, 34, 32, 28];
function solve(p) {
  const O = [p.bx, -62 + p.by], at = (v) => add(O, rp(v, p.pitch));
  const H = at([-40, 2]), S = at([36, 0]), M = at([-4, -3]);
  const SJ = at([42, 12]), HJ = at([-40, 10]);
  // forelegs: shoulder - elbow (back) - wrist - paw
  const fore = (f) => { const paw = [f[0], -f[1]], wr = add(paw, [-1, -9]), r = ikp(SJ, wr, 28, 25, 1); return { sh: SJ, el: r.mid, wr: r.end, paw }; };
  // hind legs: hip - stifle (forward) - hock - cannon - hoof
  const hind = (h) => { const hoof = [h[0], -h[1]], hock = add(hoof, [-8, -18]), r = ikp(HJ, hock, 26, 22, -1); return { hip: HJ, st: r.mid, hock: r.end, hoof }; };
  const NB = at([50, -16]);   // the base of the lion's neck, deep in the mane
  const hu = rp(rp([0, -1], p.pitch), p.hd), hf = perp(hu);   // hf: forward along the lion's face
  const HC = add(add(NB, rp([20, -14], p.pitch * 0.4)), rp([3, 0], p.hd));
  const GB = at([-12, -22]), gnu = dir(p.gn), GH = add(GB, gnu, 32), gu = dir(p.gh);
  const TR = at([-60, -8]); const tail = [TR]; for (let i = 0; i < 4; i++) tail.push(add(tail[i], dir(p.tl[i] - (i ? 0 : p.pitch)), TSEG[i]));
  return { O, H, S, M, SJ, HJ, NB, HC, hu, hf, GB, GH, gu, gnu, tail, at, fN: fore(p.fN), fF: fore(p.fF), hN: hind(p.hN), hF: hind(p.hF) };
}

// ------------------------------------------------------------------------------------------------ the parts
function foreLeg(L, T, g, leg, far, p) {
  const b = far ? -0.2 : 0, R = W(HI);
  ribbon(L, [T(leg.sh), T(leg.el)], [25, 17], cyl(R, { bias: b }));
  ribbon(L, [T(leg.el), T(leg.wr)], [16, 12], cyl(R, { bias: b }));
  // the paw: a broad pad, toes, the claws hooked out when it strikes
  const pw = T(add(leg.paw, [4, -5])); orb(L, pw, 10.5, 6, R, { bias: b + 0.05 });
  const pad=bench(L,pw);
  for(const x of [-2,3,8]){
    pad.line(MN[0],x-2,4,x-2,1,x,-2,x+2,-2);
    pad.line(R[far?2:4],x-1,1,x,-1,x+2,-1,x+3,1);
    pad.line(MN[1],x+2,3,x+2,5);
    pad.line(HO[3],x+1,3,x+1,4);
  }
  if (p.claw) for (let k = 0; k < 3; k++) { const tx = Math.round(pw[0] + 3 + k * 3.5), ty = Math.round(pw[1] + 3); L.px(tx + 1, ty, HO[4]); L.px(tx + 2, ty + 1, HO[3]); L.px(tx + 2, ty + 2, HO[2]); }
}
function hindLeg(L, T, g, leg, far, p) {
  const b = far ? -0.2 : 0, R = W(WO), Rh = W(HO);
  // the shaggy thigh, the fringe hanging off the back of it
  ribbon(L, [T(leg.hip), T(leg.st)], [27, 17], cyl(R, { bias: b }));
  const u = unit(leg.hip, leg.st); for (let k = 0; k < 3; k++) lock(L, T(add(add(leg.hip, u, 8 + k * 6), [-9, 2])), [-0.45, 0.9], 7 + (k % 2) * 2, 7, R, b - 0.08, -2, 3.4);
  ribbon(L, [T(leg.st), T(leg.hock)], [13, 9], cyl(R, { bias: b - 0.04 }));
  // the bare cannon and the cloven hoof
  ribbon(L, [T(leg.hock), T(add(leg.hoof, [1, -4]))], [8, 7], cyl(Rh, { bias: b - 0.12 }));
  const hf = T(leg.hoof); L.fill(hf[0] - 3, hf[1] - 5, hf[0] + 6, hf[1] - 1, (x, y) => (x === hf[0] + 2 ? HO[0] : y < hf[1] - 3 ? HO[2 + (b ? -1 : 0)] : HO[1]));
}
function lionHead(L, T, g, p) {
  const c = T(g.HC), hu = g.hu, hf = g.hf, R = W(HI), jaw = p.jaw, Q = (a, b) => add(add(c, hf, a), hu, b);
  // the ear, small, mostly under the mane
  orb(L, Q(-8, 10), 4, 3.6, R, { bias: -0.06 }); { const q = R_(Q(-7.5, 10)); L.rect(q[0] - 1, q[1], 2, 2, MN[2]); }
  // the lower jaw, swung down when it roars, and the mouth behind it
  const jd = rp(hf, 42 * jaw), j0 = Q(0, -6);
  if (jaw > 0.05) {
    const th = Q(12, -7 - jaw * 5); L.ellipse(th[0], th[1], 10, 3 + jaw * 7, BLD[1]); L.ellipse(th[0] - 1, th[1] + 1, 6, 1 + jaw * 3, BLD[0]);
    for (let k = 0; k < 3; k++) { const q = R_(Q(12 + k * 3.4, -4.6)); L.px(q[0], q[1] + 1, WO[4]); L.px(q[0], q[1] + 2, WO[3]); }
    const f = R_(Q(19.5, -4.6)); L.px(f[0], f[1] + 1, WO[4]); L.px(f[0], f[1] + 2, WO[4]); L.px(f[0], f[1] + 3, WO[3]);
  }
  ribbon(L, [j0, add(j0, jd, 13), add(j0, jd, 21)], [11, 9, 6.5], cyl(R, { bias: -0.12 }));
  if (jaw > 0.3) for (let k = 0; k < 2; k++) { const q = R_(add(add(j0, jd, 13 + k * 3), rp(jd, -90), 3)); L.px(q[0], q[1], WO[4]); L.px(q[0], q[1] - 1, WO[3]); }
  // the skull; the long square muzzle off a straight bridge; the whisker pad
  orb(L, Q(-2, 1), 15, 12.5, R, { fur: true });
  ribbon(L, [Q(2, 0), Q(13, -0.5), Q(23, -1)], [21, 17, 14], cyl(R, { bias: 0.02 }), { flat: true });
  orb(L, Q(17, -3.5), 7, 4.5, R, { bias: 0.1 });
  // the heavy brow and the eye deep under it, burning gold
  ribbon(L, [Q(-4, 7), Q(3, 6.2), Q(8, 4.6)], [3.6, 3.4, 2.4], () => R[4]);
  { const ey = R_(Q(4, 2.2)); L.rect(ey[0] - 2, ey[1] - 1, 6, 3, MN[0]); if (p.eye) { L.rect(ey[0], ey[1] - 1, 3, 2, B.pollen[p.eye > 1 ? 3 : 2]); L.rect(ey[0] - 1, ey[1] - 1, 1, 2, B.pollen[1]); L.px(ey[0] + 1, ey[1], MN[0]); } }
  // the bridge of the nose catching the light, the nose pad, the dark line of the lip, the whisker pits
  for (let t = 0; t < 12; t++) { const q = R_(Q(9 + t, 7 - t * 0.12)); L.px(q[0], q[1], R[4]); }
  { const ns = R_(Q(23, 4)); L.rect(ns[0] - 2, ns[1], 4, 3, MN[1]); L.px(ns[0] - 1, ns[1], MN[3]); L.px(ns[0] + 1, ns[1] + 3, MN[1]); }
  for (let t = 0; t < 13; t++) { const q = R_(Q(12 + t * 0.9, -5.5 - (t > 9 ? (t - 9) * 0.4 : 0))); L.px(q[0], q[1], MN[1]); }
  const lip=bench(L,c,Math.atan2(hf[1],hf[0]));
  lip.fill(MN[0],19,-4,24,-4,23,-1,21,0);
  lip.line(HO[4],18,-5,21,-5);
  lip.fill(WO[4],15,5,19,5,17,9+p.jaw*2);
  lip.line(HO[2],15,5,16,8);
  for (const [a, b] of [[15, -1.5], [17.5, -2.5], [14, -3.4], [18, -4]]) { const q = R_(Q(a, b)); L.px(q[0], q[1], R[2]); }
}
// the mane: a great dark mass framing the face, locks all round its rim; the back half before the body, the ruff after
function mane(L, T, g, p, back) {
  const c = T(add(g.NB, [4, -8])), R = W(MN), m = p.mane;
  if (back) {
    orb(L, c, 27 + m * 2, 33 + m * 2, R, { bias: 0.04 });
    const n = 17;
    for (let i = 0; i < n; i++) {   // locks round the rim, from over the crown, back over the shoulders, down under the chest
      const a = 195 + (i / (n - 1)) * 215, u = dir(a), l = 11 + (i % 3) * 3 + m * 6;
      lock(L, add(c, [u[0] * 22, u[1] * 28]), rp(u, 24), l, 11, R, i % 2 ? -0.06 : 0.04, i % 2 ? 3 : -3, 3);
    }
  } else {
    // locks falling over the crown behind the ear, and the ruff under the jaw down the chest
        for (let i = 0; i < 5; i++) { const a = 14 + i * 13, u = dir(a); lock(L, add(add(c, [2, 12]), [u[0] * 8, u[1] * 8]), rp(u, -12), 13 + (i % 2) * 4 + m * 4, 10, R, 0.05, -3, 3); }
  }
}
function collar(L, T, g, p) {
  // an iron collar round the throat, riveted, its chain snapped three links down
  const c = T(add(g.NB, [20, 6])), u = rp([1, -0.45], p.pitch * 0.5);
  ribbon(L, [add(c, u, -8), add(add(c, u, 0), [0, 1.5]), add(c, u, 8)], [6, 6, 6], cyl(IR, { bias: 0.08 }));
  for (const t of [-5, 0, 5]) { const q = R_(add(add(c, u, t), [0, t === 0 ? 0.5 : 0])); L.px(q[0], q[1] - 1, IR[5] ?? IR[4]); }
  let q = add(c, [0, 3]);
  for (let k = 0; k < 3; k++) { const e = add(q, [p.chainX || 0, 4]); if (k % 2) L.rect(Math.round(e[0]), Math.round(q[1]) + 1, 2, 5, IR[3]); else L.ellipse(e[0] + 1, e[1] - 0.5, 2.6, 3.2, (x, y, uu, vv) => (uu * uu + vv * vv > 0.3 ? IR[uu < 0 ? 3 : 2] : 0)); q = add(e, [0, 1]); }
}
function goat(L, T, g, p) {
  const R = W(WO), gb = T(g.GB), gh = T(g.GH), gu = g.gu, gn = perp(gu);   // gn: from the muzzle line toward the jaw side
  // the neck, thick and shaggy, out of the back
  ribbon(L, [gb, add(gb, g.gnu, 16), gh], [24, 18, 15], (s, u, x, y, nx, ny) => tone(R, lit(s, nx, ny) - 0.04 - ((Math.floor(u * 0.5 + s * 3) % 3) === 0 && s < 0 ? 0.12 : 0)));
  // the long face, the jaw hung open when it breathes
  const mz = add(gh, gu, 23), sg = gu[0] >= 0 ? 1 : -1, jw = rp(gu, (p.gj * 26 + 5) * sg);
  if (p.gj > 0.05 || p.glow) { const th = add(add(gh, gu, 13), gn, 2); L.ellipse(th[0], th[1], 7, 3 + p.gj * 3, p.glow ? FL[Math.min(4, 2 + Math.round(p.glow))] : BLD[1]); }
  ribbon(L, [add(gh, gu, 3), add(gh, jw, 18)], [8, 5], cyl(R, { bias: -0.1 }));
  for (let k = 0; k < 3; k++) lock(L, add(gh, jw, 9 + k * 3.4), rp(jw, 75 * sg), 8 + k * 1.5, 4, R, -0.06, -1.5, 2);   // the beard
  ribbon(L, [add(gh, gu, -3), add(gh, gu, 11), mz], [17, 13, 9], cyl(R, { bias: 0.04 }));
  const ns = R_(add(mz, gu, 1.5)); L.px(ns[0], ns[1], WO[0]); L.px(ns[0] - sg, ns[1], WO[1]);
  // the eye: a level bar of a pupil in yellow
  const ey = R_(add(add(gh, gu, 7), gn, -2.6)); L.rect(ey[0] - 2, ey[1] - 1, 5, 3, R[0]); L.rect(ey[0] - 1, ey[1] - 1, 3, 2, B.pollen[p.glow ? 3 : 2]); L.px(ey[0] - 1, ey[1] - 1, B.pollen[1]); L.rect(ey[0] - 1, ey[1], 3, 1, WO[0]);
  // the ram's horn: a ridged spiral from the poll, back and down round the ear
  const hc = add(add(gh, gu, -5), gn, -2), back = gu.map((v) => -v), pts = [], ws = [];
  for (let i = 0; i <= 18; i++) { const t = i / 18, a = (-150 + t * 290) * sg, r = 11 - t * 6.5; pts.push(add(hc, rp(back, a), r)); ws.push(10 - t * 6.5); }
  ribbon(L, pts, ws, (s, u, x, y, nx, ny) => tone(HO, lit(s, nx, ny) + (Math.floor(u * 0.7) % 3 === 0 ? -0.2 : 0)));
  if (p.glow) for (let k = 0; k < 3; k++) { const q = R_(add(mz, gu, 2 + k * 2)); L.px(q[0], q[1] + (k % 2), FL[3 + (k === 0 ? 1 : 0)]); }
}
function tail(L, T, g, p) {
  const pts = g.tail.map(T), R = W(SC);
  // the viper's body: scaled, belly scutes along its underside, chevrons down its back
  ribbon(L, pts, [17, 13, 11, 9.5, 8.5], (s, u, x, y, nx, ny) => { const t = lit(s, nx, ny); if (s * (nx * LIGHT[0] + ny * LIGHT[1] >= 0 ? -1 : 1) > 0.5) return tone(W(BE), t + 0.1 - (Math.floor(u) % 4 === 0 ? 0.2 : 0)); return tone(R, t - ((Math.floor(u + Math.abs(s) * 4) % 7) < 2 ? 0.17 : 0)); });
  // the head: a flat wedge, the jaw dropped when it gapes
  const e = pts[4], hu = unit(g.tail[3], g.tail[4]), hn = perp(hu), up = hn[1] < 0 || (hn[1] === 0 && hn[0] < 0) ? hn : hn.map((v) => -v);
  const jaw = rp(hu, 32 * p.tj * (up === hn ? -1 : 1));
  if (p.tj > 0.05) {
    L.ellipse(...add(add(e, hu, 7), up, -1), 5, 3, BLD[1]);
    const f1 = R_(add(add(e, hu, 12), up, -1)); L.px(f1[0], f1[1], WO[4]); L.px(f1[0] - Math.round(up[0]), f1[1] - Math.round(up[1]), WO[3]);
    ribbon(L, [add(e, hu, 1), add(add(e, jaw, 13), up, -1)], [6, 3], cyl(R, { bias: -0.06 }));
  }
  const pt = (a, b) => add(add(e, hu, a), up, b);
  L.poly([pt(-3, -5), pt(-1, 7), pt(9, 6), pt(16, 1), pt(15, -2), pt(2, -5)], R[2]);
  L.poly([pt(-1, 2), pt(1, 7), pt(9, 6), pt(15, 1), pt(9, 2)], R[4]);
  for (const [a, b] of [[2, 5], [6, 4], [10, 3]]) { const q = R_(pt(a, b)); L.px(q[0], q[1], R[5]); }
  const ey = R_(pt(7, 2.5)); L.px(ey[0], ey[1], B.pollen[3]); L.px(ey[0] + Math.round(hu[0]), ey[1] + Math.round(hu[1]), B.pollen[2]);
  const ns = R_(pt(14.5, 0)); L.px(ns[0], ns[1], R[0]);
}
function body(L, T, g, p) {
  const R = W(HI), at = g.at;
  // the goat haunch, shaggy; the lion's barrel tucked up at the belly; the deep chest and the hump of the shoulders
  orb(L, T(add(g.H, [-2, -1])), 25, 25, W(WO), { fur: true, bias: -0.1 });
  for (let k = 0; k < 4; k++) lock(L, T(add(g.H, [-14 + k * 7, 17 + (k % 2) * 2])), [0.15 * (k - 1.5), 1], 6 + (k % 2) * 3, 8, W(WO), -0.08, k % 2 ? 1.5 : -1.5, 3.6);
  ribbon(L, [T(at([-26, -2])), T(g.M), T(at([24, 2]))], [42, 35, 52], cyl(R));
  orb(L, T(at([30, 8])), 23, 26, R, { fur: true, bias: -0.03 });
  for (let k = 0; k < 3; k++) { const q = T(at([-8 + k * 7, 2])); for (let j = 0; j < 7; j++) L.px(Math.round(q[0] + j * 0.3), Math.round(q[1] + j), R[2]); }
}

// ------------------------------------------------------------------------------------------------ the frame
export function drawChimera(pose, o = {}) {
  const p = { ...BASE, ...pose }, F = new Frame(360, 220, 226, 204), g = solve(p), T = (q) => F.P(q);
  WD = Math.round(p.wither || 0);
  const sep = (R) => ({ sep: R[0], sepAll: true });
  F.part((L) => tail(L, T, g, p), sep(SC));
  F.part((L) => hindLeg(L, T, g, g.hF, true, p), sep(WO));
  F.part((L) => foreLeg(L, T, g, g.fF, true, p), sep(HI));
  F.part((L) => goat(L, T, g, p), sep(WO));
  F.part((L) => mane(L, T, g, p, true), sep(MN));
  F.part((L) => body(L, T, g, p), sep(HI));
  F.part((L) => hindLeg(L, T, g, g.hN, false, p), sep(WO));
  F.part((L) => foreLeg(L, T, g, g.fN, false, p), sep(HI));
  F.part((L) => lionHead(L, T, g, p), sep(HI));
  F.part((L) => mane(L, T, g, p, false), sep(MN));
  F.part((L) => collar(L, T, g, p), sep(IR));
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (o.dissolve) { const d = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 9) * 0.4 < d) F.img.px(x, y, 0); }
  if(!o.dissolve) chimera(F,g,p,W(MN));
  F.finish();
  WD = 0;
  F.anchors = { gm: R_(add(g.GH, g.gu, 22)), gd: [Math.round(g.gu[0] * 100) / 100, Math.round(g.gu[1] * 100) / 100], sh: R_(add(g.tail[4], unit(g.tail[3], g.tail[4]), 9)) };
  return F;
}

// fire: a ball of flame and its tail, at sixteen headings (k * 22.5 deg from +x, clockwise on screen)
function drawFire(k, big) {
  const s = big ? 1.4 : 1, F = new Frame(48, 48, 24, 24), u = [Math.cos((k * Math.PI) / 8), Math.sin((k * Math.PI) / 8)], n = perp(u), c = F.P([0, 0]);
  F.part((L) => {
    const pts = [add(c, u, -15 * s), add(add(c, u, -9 * s), n, 1.5), add(c, u, -3 * s), add(c, u, 2 * s)];
    ribbon(L, pts, [1.5, 5 * s, 8 * s, 9 * s], (ss, uu) => FL[clamp(Math.floor(1 + uu / (5 * s) - Math.abs(ss) * 1.5), 0, 4)]);
    L.ellipse(...add(c, u, 1 * s), 3.2 * s, 3.2 * s, FL[4]); L.ellipse(...add(c, u, 1.5 * s), 1.6 * s, 1.6 * s, FL[5]);
    for (const sd of [-1, 1]) { const q = R_(add(add(c, u, -7 * s), n, sd * 4 * s)); L.px(q[0], q[1], FL[2]); L.px(q[0] - Math.round(u[0]), q[1] - Math.round(u[1]), FL[1]); }
  });
  return F;
}
// a patch of burning straw where a fireball fell (three flickers)
function drawPatch(k) {
  const F = new Frame(44, 30, 22, 26);
  F.part((L) => {
    for (let x = -16; x <= 16; x++) { const ht = Math.max(0, Math.round((1 - (x / 17) ** 2) * (5 + 4 * Math.abs(Math.sin(x * 0.7 + k * 2.1))))); for (let y = 0; y < ht; y++) L.px(F.ox + x, F.oy - 1 - y, FL[clamp(Math.floor(3 - (y / ht) * 3 + (k + x) % 2 * 0.5), 0, 4)]); }
    for (let x = -14; x <= 14; x += 4) L.px(F.ox + x + (k % 2), F.oy - 1, FL[4]);
    for (let x = -18; x <= 18; x++) L.px(F.ox + x, F.oy, ENV.stone[0]);
  });
  return F;
}
// stones shaken out of the vault by a charge
function drawRock(k) {
  const F = new Frame(24, 24, 12, 12), r = [6, 5, 7][k], c = F.P([0, 0]);
  F.part((L) => { L.poly([[c[0] - r, c[1] + 1], [c[0] - r + 2, c[1] - r + 1], [c[0] + 2, c[1] - r], [c[0] + r, c[1] - 1], [c[0] + r - 1, c[1] + r - 1], [c[0] - 2, c[1] + r]], ST[2]); L.poly([[c[0] - r + 2, c[1] - r + 2], [c[0] + 2, c[1] - r + 1], [c[0] + r - 1, c[1] - 1], [c[0], c[1]]], ST[4]); L.px(c[0] + 1, c[1] + 2, ST[1]); L.px(c[0] + 2, c[1] + 3, ST[1]); });
  F.finish(); return F;
}

// ------------------------------------------------------------------------------------------------ animation
const P_ = (o) => ({ ...BASE, ...o });
function seq(keys, o = {}) { const frames = []; for (const [d, p, x] of keys) frames.push({ d, p: P_(p), ...(x || {}) }); return { frames, loop: !!o.loop }; }
const tween = (a, b, n, d, e = 'io') => Array.from({ length: n }, (_, i) => [d, blend(P_(a), P_(b), ease[e]((i + 1) / (n + 1)))]);
// a gait: foot x = base - amp cos(t + off), lifted while it swings forward
const gait = (t, amp, lift, run) => {
  const ft = (base, off) => { const a = t + off; return [base - amp * Math.cos(a), Math.max(0, Math.sin(a)) * lift]; };
  return run ? { fN: ft(56, 0), fF: ft(48, 0.6), hN: ft(-36, Math.PI), hF: ft(-46, Math.PI + 0.6) } : { fN: ft(50, 0), fF: ft(40, Math.PI), hN: ft(-38, Math.PI * 0.5), hF: ft(-50, Math.PI * 1.5) };
};
export function chimeraAnims() {
  const A = {};
  const idle = (i) => { const t = (i / 4) * Math.PI * 2; return { by: Math.sin(t) * 1.2, gn: 160 + Math.sin(t - 1) * 5, gh: 112 + Math.sin(t) * 6, hd: Math.sin(t - 0.5) * 3, tl: [235 + Math.sin(t) * 4, 190 + Math.sin(t - 0.7) * 8, 145 + Math.sin(t - 1.4) * 10, 118 + Math.sin(t - 2) * 12], chainX: Math.round(Math.sin(t) * 1) }; };
  A.idle = seq(Array.from({ length: 4 }, (_, i) => [14, idle(i)]), { loop: true });
  const rest = idle(0);
  A.walk = seq(Array.from({ length: 6 }, (_, i) => { const t = (i / 6) * Math.PI * 2; return [7, { ...gait(t, 11, 7), by: Math.abs(Math.sin(t)) * -1.5, pitch: Math.sin(t * 2) * 1, gn: 158 + Math.sin(t) * 4, hd: Math.sin(t) * 2, tl: [232, 188 + Math.sin(t) * 6, 145 + Math.sin(t - 0.8) * 8, 118 + Math.sin(t - 1.6) * 10] }]; }), { loop: true });
  // the pounce: it sinks on its haunches with its tail lashing (the tell), springs, flies, lands
  const crouch = { by: 18, pitch: 6, fN: [66, 0], fF: [56, 0], hN: [-40, 0], hF: [-50, 0], hd: 8, jaw: 0.3, mane: 0.6, gn: 170, gh: 100, eye: 2, claw: 1, tl: [250, 220, 175, 140] };
  A.crouch = seq([[6, { ...crouch, by: 8, pitch: 3, jaw: 0.1 }]]);
  A.crouchHold = seq([[5, crouch], [5, { ...crouch, by: 17, pitch: 5, tl: [245, 200, 150, 120], jaw: 0.4 }]], { loop: true });
  const fly = { by: -10, pitch: -10, fN: [92, 30], fF: [84, 22], hN: [-80, 16], hF: [-88, 10], hd: -6, jaw: 0.9, mane: 1, gn: 175, gh: 120, claw: 1, eye: 2, tl: [270, 255, 230, 200] };
  A.leap = seq([[4, { ...fly, pitch: -16, fN: [80, 40], fF: [72, 34], hN: [-60, 0], hF: [-70, 0] }], [8, fly], [8, { ...fly, pitch: 8, fN: [96, 6], fF: [88, 2], hN: [-74, 22], hF: [-80, 18], jaw: 1 }]]);
  A.land = seq([[6, { ...crouch, by: 22, pitch: 10, fN: [70, 0], fF: [62, 0], jaw: 0.6, mane: 0.8 }], [8, { ...crouch, by: 12, pitch: 4, jaw: 0.3, claw: 0 }]]);
  // fire: the goat rears its head back with fire showing in its throat (the tell), then spits forward and down
  const rear = { gn: 200, gh: 160, gj: 0.4, glow: 1, by: 2, pitch: -3, hd: -4, tl: [235, 195, 150, 120] };
  A.breathWind = seq([[4, { gn: 175, gh: 135, gj: 0.2, glow: 0 }], [4, { ...rear, glow: 1 }]]);
  A.breathHold = seq([[4, rear], [4, { ...rear, glow: 2, gj: 0.5 }]], { loop: true });
  const spit = { gn: 125, gh: 92, gj: 1, glow: 2, by: -2, pitch: 2, hd: 2 };
  A.breath = seq([[3, { ...spit, gn: 140, gh: 105 }], [10, spit], [8, { gn: 150, gh: 108, gj: 0.4 }]]);
  // the sweep (from half life): the goat hoses fire from the floor in front up over its head and back
  A.sweep = seq([62, 92, 122, 150].map((a) => [7, { gn: 120 + (a - 60) * 0.5, gh: a, gj: 1, glow: 2, pitch: 2 - (a - 60) * 0.06, by: -1 }]));
  // the viper guards its back: it coils forward over the shoulders, gaping, with its head turned back (the tell), then
  // strikes out behind the beast, low (jump or duck it) or high at the ledges
  const coil = { tl: [200, 150, 125, 215], tj: 1, by: 3, pitch: -2, gn: 175, hd: -4 };
  A.tailWind = seq([[5, { tl: [220, 175, 140, 165], tj: 0.3 }], [5, coil]]);
  A.tailHold = seq([[4, coil], [4, { ...coil, tl: [205, 156, 130, 222] }]], { loop: true });
  A.tailLo = seq([[3, { tl: [230, 232, 245, 255], tj: 1, pitch: -3 }], [10, { tl: [250, 275, 300, 290], tj: 0.8, pitch: -5, by: 2 }], [8, { tl: [240, 242, 232, 222], tj: 0.2 }], [6, rest]]);
  A.tailHi = seq([[3, { tl: [218, 222, 236, 242], tj: 1, pitch: -3 }], [10, { tl: [235, 245, 255, 250], tj: 0.8, pitch: -4 }], [8, { tl: [228, 210, 185, 165], tj: 0.2 }], [6, rest]]);
  // the charge (from half life): it paws the floor, lowers both heads, gallops the length of the hall, skids
  const paw = { by: 8, pitch: 8, hd: 14, gn: 130, gh: 95, mane: 0.6, eye: 2, tl: [250, 215, 180, 150] };
  A.paw = seq([[6, { ...paw, fN: [72, 10] }], [6, { ...paw, fN: [52, 0] }]], { loop: true });
  A.run = seq(Array.from({ length: 4 }, (_, i) => { const t = (i / 4) * Math.PI * 2; return [4, { ...gait(t, 22, 12, true), by: 6 + Math.sin(t) * 3, pitch: 8 + Math.cos(t) * 3, hd: 16, gn: 120, gh: 92, mane: 0.8, eye: 2, jaw: 0.3, tl: [265, 250, 240, 230] }]; }), { loop: true });
  A.skid = seq([[6, { by: 10, pitch: -6, fN: [84, 0], fF: [78, 0], hN: [-34, 0], hF: [-44, 0], hd: 4, gn: 175, jaw: 0.6, mane: 1, tl: [230, 200, 170, 150] }], [8, { by: 6, pitch: -2, fN: [70, 0], fF: [60, 0], hd: 0, jaw: 0.2, mane: 0.4 }]]);
  // the roar at half life: it rears, both heads cry out, the mane stands
  const roar = { by: -6, pitch: -14, fN: [64, 8], fF: [56, 4], hN: [-48, 0], hF: [-58, 0], hd: -20, jaw: 1, mane: 1, gn: 195, gh: 150, gj: 1, glow: 1, eye: 2, tj: 1, tl: [220, 170, 150, 160] };
  A.roar = seq([[6, { ...roar, by: 0, pitch: -6, jaw: 0.5, mane: 0.5, gj: 0.4, glow: 0 }], [30, roar], [8, { ...roar, by: -4, pitch: -10, jaw: 0.8 }], [8, rest]]);
  A.hurt = seq([[8, { by: 4, pitch: -4, hd: -10, jaw: 0.6, gn: 185, gh: 140, eye: 2, tl: [240, 200, 160, 130] }], [4, rest]]);
  // the death: it staggers, the forelegs fold, it goes down on its side of the floor, the heads drop, and it fades
  const down = { by: 40, pitch: 6, fN: [82, 0], fF: [74, 0], hN: [-30, 0], hF: [-38, 0], hd: 30, jaw: 0.4, mane: 0, gn: 110, gh: 70, gj: 0.4, eye: 0, tl: [270, 275, 280, 285], wither: 1 };
  A.death = seq([
    [8, { by: 2, pitch: -8, hd: -20, jaw: 1, mane: 1, gn: 200, gh: 150, gj: 1, eye: 2, tj: 1, tl: [220, 170, 150, 170] }],
    [10, { by: 18, pitch: 14, fN: [76, 0], fF: [70, 0], hd: 16, jaw: 0.5, gn: 150, gh: 100, eye: 1, tl: [250, 230, 210, 200] }],
    [12, { ...down, by: 30, pitch: 10, wither: 0 }],
    [20, down],
    [8, { ...down, wither: 2 }, { o: { dissolve: 0.3 } }],
    [8, { ...down, wither: 2 }, { o: { dissolve: 0.55 } }],
    [8, { ...down, wither: 3 }, { o: { dissolve: 0.8 } }],
  ]);
  return A;
}

// ------------------------------------------------------------------------------------------------ bake
export function bake() {
  const atlas = new Atlas(1280), A = chimeraAnims(), kinds = { [ID]: {} }, seen = new Map(); let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (kinds[ID][name] = { frames: [], dur: an.frames.map((f) => f.d), loop: an.loop }), anc = [];
    for (const fr of an.frames) {
      const key = JSON.stringify([fr.p, fr.o || 0]); let hit = seen.get(key);
      if (!hit) { const F = drawChimera(fr.p, fr.o || {}), k = `c_${n++}`; atlas.add(k, F.img, { ox: F.ox, oy: F.oy }); hit = { k, a: F.anchors }; seen.set(key, hit); }
      m.frames.push(hit.k); anc.push(hit.a);
    }
    m.gm = anc.map((a) => a.gm); m.gd = anc.map((a) => a.gd); m.sh = anc.map((a) => a.sh);   // the goat's mouth and its heading, the viper's head
  }
  for (let i = 0; i < 16; i++) { const F = drawFire(i); atlas.add(`fire_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 3; i++) { const F = drawPatch(i); atlas.add(`patch_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 3; i++) { const F = drawRock(i); atlas.add(`rock_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  return { atlas, meta: { kinds } };
}
