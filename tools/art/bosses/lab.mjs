// The boss of the Alchemist's Laboratory: THE HOMUNCULUS CHOIR. The alchemist's great work, left running: a cucurbit
// of green glass as broad as a cart, its liquor lit from within, three homunculi curled in it on their cords, and on
// its neck a brass alembic helm whose long beak ends in a horn. It stands on three jointed brass legs like a retort
// stand that learned to walk. The three sing through the horn: a note that runs along the floor, a spit of the liquor
// in a lob, and when the glass cracks, a chorus that rises in pillars out of the boards.
//
// The body is baked in keyed poses; the legs are a puppet the game sets each tick (thigh and shin at 32 headings each,
// drawn from the planted foot up, so the foot is always on the boards), with knee, hip and foot pieces.
import { Img, C, clamp, hash } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len } from '../rig.mjs';
import { BOSSES_2 as B2, ENV, GORE } from '../palette.mjs';
import { tone, lit3, ballShade, construct, Pack, sheetMain, unit } from './stacks.mjs';

const LQ = B2.liquor, HM = B2.homun, VS = B2.vessel, BR = ENV.bronze, VG = ENV.verdigris, LN = B2.lens, BL = B2.blind, VOID = C('#0a0c10');
const BRF = [BR[0], BR[0], BR[1], BR[2], BR[3], BR[4]];   // the far leg: the same brass a step and more into the dark
export const THIGH = 58, SHIN = 66, NA = 32;              // leg lengths, and how many headings each segment is drawn at
export const HIPS = { front: [34, 24], back: [-34, 24], mid: [4, 30] };   // sockets on the collar, from the belly's centre (facing right)
export const RB = 46, RV = 41;                            // the belly's half width and half height

// ------------------------------------------------------------------------------------------------ the body
const BASE = { lvl: -16, ph: 0, mouth: [0, 0, 0], press: 0, glow: 0, ba: 96, swell: 0, bub: 0, sq: 0, arms: 0, drift: 0 };
// a homunculus: a big soft head, dark sockets, a curled body on a cord; s = size, m = mouth (0 shut, 1 open, 2 a scream)
function homunculus(L, T, at, s, m, p, k) {
  const c = T(at), hx = c[0], hy = c[1] - 6 * s, shade = (bias) => ballShade(HM, { bias: bias - 0.08 });
  // body curled under the head, the limbs tucked (or the hands up on the glass when they press to it)
  L.ellipse(hx - 1 * s, hy + 9 * s, 4.6 * s, 5.4 * s, shade(-0.12));
  ribbon(L, [[hx - 3 * s, hy + 12 * s], [hx + 2 * s, hy + 14 * s], [hx + 4 * s, hy + 11 * s]], [2.6 * s, 2.4 * s, 2 * s], cyl(HM, { bias: -0.1 }));
  const up = p.arms || (p.press && k === 1);
  ribbon(L, up ? [[hx + 1 * s, hy + 7 * s], [hx + 6 * s, hy + 3 * s], [hx + 8 * s, hy - 2 * s]] : [[hx + 1 * s, hy + 7 * s], [hx + 4 * s, hy + 9 * s], [hx + 5 * s, hy + 6 * s]], [2.2 * s, 2 * s, 1.8 * s], cyl(HM));
  L.ellipse(hx, hy, 6.4 * s, 6 * s, shade(0));
  L.ellipse(hx - 1.2 * s, hy - 2.4 * s, 4.4 * s, 3 * s, shade(0.12));            // the soft crown
  // sockets and the pin of light in each, a mouth
  const ey = Math.round(hy + 0.4 * s), ex = Math.round(hx + 1.4 * s), g = p.glow ? LN[p.glow > 1 ? 4 : 3] : HM[2];
  for (const dx of [0, Math.round(3.4 * s)]) { L.rect(ex + dx - 1, ey - 1, 2, 2, HM[0]); L.px(ex + dx, ey - 1, g); }
  const my = Math.round(hy + 3.6 * s), mx = ex + Math.round(1.6 * s);
  if (m === 0) L.rect(mx - 1, my, 3, 1, HM[1]); else if (m === 1) L.rect(mx - 1, my - 1, 2, 2, VOID); else { L.rect(mx - 1, my - 1, 3, 3, VOID); L.px(mx, my + 2, VOID); }
}
export function drawBody(pose) {
  const p = { ...BASE, ...pose }, F = new Frame(184, 210, 76, 128), T = (q) => F.P(q), lvl = p.lvl;
  // the collar's far side and the third socket behind the glass
  F.part((L) => { const q = T([HIPS.mid[0], HIPS.mid[1] - 6]); L.ellipse(q[0], q[1], 7, 6, ballShade(BRF)); });
  // the belly: liquor below its line (lit from within, darker toward the glass), the empty upper glass dark
  F.part((L) => {
    const c = T([0, 0]);
    L.ellipse(c[0], c[1], RB, RV, (x, y, u, v) => {
      const yy = y + 0.5 - c[1], m = Math.hypot(u, v), wave = Math.sin((x - c[0]) * 0.22 + p.ph) * 1.4 * (1 + p.sq);
      if (yy > lvl + wave) { const deep = (yy - lvl) / (RV - lvl + 1), v0 = 0.72 - m * 0.5 - deep * 0.18 + Math.sin(x * 0.4 + y * 0.3 + p.ph) * 0.03 + (p.glow ? 0.08 : 0);
        return yy < lvl + wave + 1.2 ? LQ[5] : tone(LQ, v0); }
      return m > 0.86 ? VS[1] : VS[0];
    });
  });
  // the three on their cords, behind the front of the glass
  F.part((L) => {
    const cords = [[-21, 4], [2, 14], [23, 0]];
    for (const [i, [x, y]] of cords.entries()) { const d = Math.sin(p.ph + i * 2.1) * 1.4 + p.drift * (i - 1) * 2, at = [x + (p.press && i === 2 ? 10 : 0), y + d - (p.press ? 3 : 0)];
      const top = T([2, lvl]), nav = T([at[0] - 1, at[1] + 2]); L.line(Math.round(top[0]), Math.round(top[1]), Math.round(nav[0]), Math.round(nav[1]), LQ[1]); L.line(Math.round(top[0]) + 1, Math.round(top[1]), Math.round(nav[0]) + 1, Math.round(nav[1]), LQ[2]);
      homunculus(L, T, at, i === 1 ? 1.75 : 1.5, p.mouth[i], p, i); }
    // bubbles going up through the liquor
    for (let i = 0; i < p.bub * 7; i++) { const b = T([-30 + hash(i, 4) * 60, lvl + 4 + ((hash(i, 9) * 30 + p.ph * 9) % (RV - lvl - 6))]); L.ellipse(b[0], b[1], 1.6, 1.6, (x, y, u, v) => (u * u + v * v > 0.4 ? LQ[6] : 0)); }
  }, { sep: LQ[1] });
  // the front of the glass: a rim and the window of light on its shoulder; the brass collar round the middle
  F.part((L) => {
    const c = T([0, 0]);
    L.ellipse(c[0], c[1], RB, RV, (x, y, u, v) => { const m = Math.hypot(u, v);
      if (m > 0.93) return u > 0.2 && v < 0 ? VS[4] : m > 0.97 ? VS[2] : VS[3];
      const sx = u - 0.42, sy = v + 0.5; if (sx * sx * 3 + sy * sy * 9 < 0.1 && Math.abs(u - 0.42 + v * 0.4) > 0.03) return sx * sx * 3 + sy * sy * 9 < 0.04 ? VS[5] : VS[4];
      if (u < -0.5 && v > 0.2 && m > 0.82) return VS[2];
      return 0; });
    // the collar: a brass band round the waist of the glass, riveted, with its two near sockets
    ribbon(L, [T([-RB - 1, 14]), T([-RB * 0.5, 22]), T([0, 24]), T([RB * 0.5, 22]), T([RB + 1, 14])], [6, 6, 6, 6, 6], cyl(BR, { bias: 0.05 }), { flat: true });
    for (let i = -4; i <= 4; i++) { const q = T([i * 10, 22 - Math.abs(i) * 1.2 + (Math.abs(i) > 3 ? -3 : 0)]); L.px(Math.round(q[0]), Math.round(q[1]), BR[6]); }
    for (const h of [HIPS.front, HIPS.back]) { const q = T(h); L.ellipse(q[0], q[1], 7, 6.4, ballShade(BR)); L.ellipse(q[0] + 1, q[1] - 2, 2.4, 1.6, () => BR[6]); }
  }, { sep: VS[0] });
  // the neck of the glass and the brass helm on it; the beak, and the horn at its end
  F.part((L) => {
    ribbon(L, [T([2, -RV + 6]), T([2, -RV - 12])], [26, 18], cyl(VS, { bias: -0.16 }));
    ribbon(L, [T([2, -RV - 10]), T([2, -RV - 14])], [22, 22], cyl(BR));
    const hc = T([2, -RV - 24]); L.ellipse(hc[0], hc[1], 17, 13, ballShade(BR, { bias: 0.04 })); L.rect(Math.round(hc[0]) - 17, Math.round(hc[1]) + 9, 35, 3, BR[2]); L.rect(Math.round(hc[0]) - 16, Math.round(hc[1]) + 9, 33, 1, BR[4]);
    const kn = T([2, -RV - 39]); L.ellipse(kn[0], kn[1], 3, 3, ballShade(BR)); ribbon(L, [T([2, -RV - 36]), T([2, -RV - 31])], [3, 5], cyl(BR));
    // verdigris weeping down from the seams
    for (const [x, y, h] of [[-8, -RV - 20, 6], [10, -RV - 18, 4], [-2, -RV - 14, 3]]) { const q = T([x, y]); L.rect(Math.round(q[0]), Math.round(q[1]), 2, h, VG[1]); L.px(Math.round(q[0]), Math.round(q[1]), VG[2]); }
  }, { sep: VS[0] });
  F.part((L) => {
    const root = [14, -RV - 24], a = dir(p.ba), bend = dir(p.ba - 18), mid = add(root, a, 26), end = add(mid, bend, 22 + p.swell * 2);
    ribbon(L, [T(root), T(mid), T(end)], [8, 6 + p.swell * 3, 5 + p.swell * 2], cyl(BR, { bias: 0.02 }));
    // the horn: a flared bell along the beak's last heading
    const u = unit(mid, end), n = [-u[1], u[0]], w0 = 5, w1 = 17, ln = 14;
    L.poly([T(add(end, n, w0 / 2)), T(add(add(end, u, ln), n, w1 / 2)), T(add(add(end, u, ln), n, -w1 / 2)), T(add(end, n, -w0 / 2))], (x, y) => { const q = [x + 0.5 - F.ox, y + 0.5 - F.oy], s = (q[0] - end[0]) * n[0] + (q[1] - end[1]) * n[1]; return tone(BR, 0.55 + s * 0.05 * -Math.sign(n[1] || 1)); });
    const mo = add(end, u, ln); ribbon(L, [T(add(mo, n, 8.6)), T(add(mo, n, -8.6))], [3.4, 3.4], () => (p.glow ? LN[p.glow > 1 ? 4 : 3] : BR[1]), { flat: true });
    if (p.glow > 1) ribbon(L, [T(add(add(mo, u, 2), n, 6)), T(add(add(mo, u, 2), n, -6))], [2, 2], () => LN[3], { flat: true });
  }, { sep: VS[0] });
  F.finish();
  F.anchors = { mouth: (() => { const a = dir(p.ba), mid = add([14, -RV - 24], a, 26), end = add(mid, dir(p.ba - 18), 22 + p.swell * 2); return add(end, unit(mid, end), 16); })() };
  return F;
}
// the cracks of the second phase and of the death, laid over the body at the same origin
function crack(level) {
  const F = new Frame(184, 210, 76, 128), T = (q) => F.P(q);
  F.part((L) => {
    const lines = [[[-20, -30], [-12, -18], [-16, -6], [-8, 4]], [[-12, -18], [-2, -22], [8, -16]], [[-16, -6], [-28, 0], [-34, 8]]];
    if (level > 1) lines.push([[8, -16], [18, -4], [14, 10], [22, 22]], [[-8, 4], [0, 14], [-6, 26]], [[18, -4], [30, -8], [38, 2]], [[-28, 0], [-36, -14]]);
    for (const ln of lines) for (let i = 0; i + 1 < ln.length; i++) { const a = T(ln[i]), b = T(ln[i + 1]); L.line(Math.round(a[0]), Math.round(a[1]) + 1, Math.round(b[0]), Math.round(b[1]) + 1, VS[0]); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), VS[5]); }
    const s = T([-20, -30]); L.rect(Math.round(s[0]) - 1, Math.round(s[1]) - 1, 3, 3, VS[5]);
  });
  return F;
}
// ------------------------------------------------------------------------------------------------ the legs
// a segment drawn from its root along the heading (dir() degrees: 0 down, 90 forward), brass tube with a riveted band
function segment(l, w0, w1, deg, R) {
  const F = new Frame(2 * l + 24, 2 * l + 24, l + 12, l + 12), a = [0, 0], b = dir(deg).map((v) => v * l);
  F.part((L) => { ribbon(L, [F.P(a), F.P(b)], [w0, w1], cyl(R, { bias: 0.04 }));
    const m = F.P(add(a, dir(deg), l * 0.5)), n = [-dir(deg)[1], dir(deg)[0]];
    ribbon(L, [[m[0] - n[0] * (w0 / 2 + 1), m[1] - n[1] * (w0 / 2 + 1)], [m[0] + n[0] * (w0 / 2 + 1), m[1] + n[1] * (w0 / 2 + 1)]], [3, 3], (s) => (s > 0 ? R[R.length - 2] : R[2]), { flat: true }); });
  F.finish(); return F;
}
function joint(r, R) { const F = new Frame(2 * r + 6, 2 * r + 6, r + 3, r + 3); F.part((L) => { L.ellipse(F.ox, F.oy, r, r, ballShade(R)); L.px(F.ox + 1, F.oy - Math.round(r * 0.5), R[R.length - 1]); }); F.finish(); return F; }
// the foot: a brass clamp with three claws splayed on the boards (origin at the ankle, the claws' tips on y = 10), or lifted (claws hanging)
function foot(up, R) {
  const F = new Frame(44, 26, 22, 8);
  F.part((L) => { L.ellipse(F.ox, F.oy, 5, 4, ballShade(R));
    const toes = up ? [[-10, 13], [2, 15], [12, 12]] : [[-15, 10], [1, 10], [15, 10]];
    for (const [x, y] of toes) ribbon(L, [F.P([0, 2]), F.P([x * 0.6, y * 0.6]), F.P([x, y])], [5, 4, 2], cyl(R)); });
  F.finish(); return F;
}
// ------------------------------------------------------------------------------------------------ what it throws
// a glob of liquor in flight at each of 16 headings: a bright head and a tail drawn out behind
function glob(deg) {
  const F = new Frame(30, 30, 15, 15), u = dir(deg);
  F.part((L) => construct(L, [15, 15], 13, 0, (x, y) => { const s = x * u[0] + y * u[1], t = x * -u[1] + y * u[0], r = s > 0 ? 4 : 4 + s * 0.42; if (s < -9 || Math.abs(t) > r || s * s + t * t > 22 && s > 0) return 0;
    return s > 1.4 && t < 0 ? LQ[6] : s > -2 ? LQ[5] : s > -6 ? LQ[4] : LQ[3]; }));
  F.finish({ selout: false }); return F;
}
// a puddle of it burning on the boards (origin at its middle, on the surface)
function puddle(k) { const w = [16, 22, 12][k], img = new Img(2 * w + 4, 8); img.ellipse(w + 2, 5, w, 3.2, (x, y, u, v) => (v < -0.4 ? LQ[5] : Math.hypot(u, v) > 0.8 ? LQ[3] : LQ[4]));
  for (let i = 0; i < 3; i++) { const x = 4 + Math.floor(hash(k, i) * (2 * w - 6)); img.rect(x, 2, 2, 2, LQ[6]); } img.outline(LQ[1]); return img; }
// the note along the floor: a crescent of sound, three rings, pulsing (origin at its foot)
function wave(k) {
  const img = new Img(28, 40), R = [BL[1], BL[2], BL[3], BL[4]];
  for (let r = 0; r < 3; r++) { const rad = 8 + r * 5 + k; for (let y = -16; y <= 16; y++) { const x = Math.round(Math.sqrt(Math.max(0, rad * rad - y * y * 0.55)) - 6), xx = 4 + x; for (let w = 0; w < 2; w++) img.px(xx + w, 36 + y - 16, R[clamp(3 - r - (Math.abs(y) > 12 ? 1 : 0), 0, 3)]); } }
  img.outline(BL[0]); return img;
}
// the chorus: a pillar of rings going up out of the boards (0 rising, 1 and 2 full, 3 going), and the mark that comes first
function pillar(k) {
  const h = [60, 200, 200, 200][k], img = new Img(34, 206);
  for (let y = 0; y < h; y += 2) { const yy = 204 - y, core = k === 3 ? (y % 8 < 2) : true; if (core) img.rect(15, yy, 4, 2, y % 12 < 6 ? BL[4] : BL[3]); }
  for (let j = 0; j < h; j += 14) { const yy = 204 - j - (k === 2 ? 7 : 0); if (k === 3 && j % 28) continue; img.ellipse(17, yy, 14 - (j % 28 === 0 ? 0 : 2), 3, (x, y, u, v) => (u * u + v * v > 0.45 ? (v < 0 ? BL[3] : BL[2]) : 0)); }
  img.outline(BL[0]); return img;
}
function mark(k) { const img = new Img(40, 10); img.ellipse(20, 5, 17, 3.6, (x, y, u, v) => { const m = u * u + v * v; return m > 0.5 ? (k ? BL[3] : BL[2]) : m > 0.2 && k ? BL[1] : 0; }); img.outline(BL[0]); return img; }
// a shard of the vessel at 8 turns, and a homunculus fallen out of it: curled, sprawled, melting, a stain
function shard(deg) { const F = new Frame(20, 20, 10, 10), u = dir(deg); F.part((L) => construct(L, [10, 10], 9, 0, (x, y) => { const s = x * u[0] + y * u[1], t = x * -u[1] + y * u[0]; if (s < -5 || s > 6 || Math.abs(t) > (6 - s) * 0.45) return 0; return t < -0.6 ? VS[5] : t < 1 ? VS[3] : VS[2]; })); F.finish({ selout: false }); return F; }
function fallen(k) {
  const F = new Frame(40, 30, 20, 26), T = (q) => F.P(q);
  F.part((L) => {
    if (k === 3) { L.ellipse(F.ox, F.oy - 1, 13, 2.6, (x, y, u, v) => (v < -0.3 ? HM[2] : LQ[3])); return; }
    if (k === 0) { L.ellipse(F.ox, F.oy - 9, 7, 7, ballShade(HM)); L.ellipse(F.ox - 4, F.oy - 4, 6, 4.4, ballShade(HM, { bias: -0.1 })); L.rect(F.ox + 1, F.oy - 10, 2, 2, HM[0]); L.rect(F.ox + 4, F.oy - 10, 2, 2, HM[0]); return; }
    const melt = k === 2 ? 2 : 0;
    L.ellipse(F.ox - 6, F.oy - 3 + melt * 0.5, 7, 4 - melt * 0.6, ballShade(HM, { bias: -0.1 - melt * 0.08 }));
    L.ellipse(F.ox + 6, F.oy - 5 + melt, 6.6, 5.6 - melt, ballShade(HM, { bias: -melt * 0.08 }));
    ribbon(L, [T([-2, -2]), T([-10, -1]), T([-15, 0])], [2.4, 2, 1.6], cyl(HM));
    L.rect(F.ox + 6, F.oy - 6 + melt, 2, 2, HM[0]); L.rect(F.ox + 9, F.oy - 6 + melt, 2, 2, HM[0]);
    if (melt) L.ellipse(F.ox, F.oy - 1, 15, 2, (x, y, u, v) => (v < -0.2 ? LQ[4] : LQ[3]));
  });
  F.finish(); return F;
}
// what is left: the helm on its side in a ring of broken glass and the collar
function wreck() {
  const F = new Frame(120, 46, 60, 40), T = (q) => F.P(q);
  F.part((L) => { ribbon(L, [T([-44, -2]), T([-20, -8]), T([10, -9]), T([40, -3])], [5, 6, 6, 5], cyl(BR, { bias: -0.05 }), { flat: true });
    for (let i = 0; i < 9; i++) { const x = -48 + i * 11 + hash(i, 2) * 4, h = 3 + Math.floor(hash(i, 5) * 8); L.poly([T([x, 0]), T([x + 3, -h]), T([x + 6, 0])], () => (i & 1 ? VS[3] : VS[2])); } });
  F.part((L) => { const c = T([-6, -14]); L.ellipse(c[0], c[1], 15, 12, ballShade(BR)); ribbon(L, [T([6, -20]), T([26, -26]), T([34, -16])], [7, 6, 5], cyl(BR)); L.ellipse(c[0] - 13, c[1] + 2, 4, 9, () => BR[1]); }, { sep: BR[0] });
  F.part((L) => L.ellipse(F.ox + 4, F.oy - 1, 30, 2.6, (x, y, u, v) => (v < -0.2 ? LQ[4] : LQ[2]))); F.finish(); return F;
}

// ------------------------------------------------------------------------------------------------ poses (ticks)
export const CHOIR = {
  idle: [[14, { ph: 0 }], [14, { ph: 1.6, drift: 0.5 }], [14, { ph: 3.1 }], [14, { ph: 4.7, drift: -0.5 }]],
  // TELL for the note: the three press to the glass with their mouths wide, the horn swings down at the boards and kindles
  sing: [[8, { ph: 1, press: 1, mouth: [1, 1, 1], ba: 70, glow: 1 }], [8, { ph: 2, press: 1, mouth: [2, 1, 2], ba: 60, glow: 1, sq: 0.5 }], [8, { ph: 3, press: 1, mouth: [2, 2, 2], ba: 56, glow: 2, sq: 1 }]],
  song: [[5, { ph: 3.4, press: 1, mouth: [2, 2, 2], ba: 54, glow: 2, sq: 1 }], [5, { ph: 4.4, press: 1, mouth: [2, 2, 1], ba: 58, glow: 1, sq: 0.6 }]],
  // TELL for the spit: the liquor boils, the beak lifts and swells, the three point up the way it will go
  spit: [[8, { bub: 1, ba: 110, swell: 1, mouth: [1, 0, 1] }], [8, { bub: 2, ba: 124, swell: 2, mouth: [1, 1, 1], arms: 1, ph: 1 }], [10, { bub: 3, ba: 130, swell: 3, mouth: [2, 1, 2], arms: 1, ph: 2, glow: 1 }]],
  spat: [[6, { bub: 1, ba: 122, swell: 0, mouth: [2, 2, 2], sq: 1, ph: 3 }], [10, { ba: 110, mouth: [1, 1, 1], ph: 4 }]],
  // the stamp: the body sinks as the leg comes down (the legs are the puppet's; this is the three bracing)
  brace: [[10, { lvl: -20, sq: 1, mouth: [2, 2, 2], drift: 1, ph: 2 }], [30, { lvl: -14, sq: 0.6, mouth: [1, 1, 1], ph: 3 }]],
  // phase two: the glass cracks and they shriek; TELL for the chorus: arms up, eyes lit
  shriek: [[6, { mouth: [2, 2, 2], press: 1, glow: 2, sq: 1, ph: 1 }], [6, { mouth: [2, 2, 2], press: 1, glow: 2, sq: 1, ph: 3, drift: 1 }]],
  chorus: [[10, { mouth: [1, 2, 1], arms: 1, glow: 1, ph: 1 }], [10, { mouth: [2, 2, 2], arms: 1, glow: 2, ph: 2, sq: 0.6 }]],
  hurt: [[4, { sq: 1, drift: 1, mouth: [2, 1, 2], ph: 2 }], [8, { sq: 0.5, mouth: [1, 0, 1] }]],
  death: [[8, { sq: 1, mouth: [2, 2, 2], glow: 2, press: 1, ph: 1 }], [8, { sq: 1, mouth: [2, 2, 2], glow: 1, press: 1, ph: 2, drift: 1 }], [12, { sq: 1.4, mouth: [2, 2, 2], press: 1, ph: 3, lvl: -8 }]],
};

export function bake() {
  const P = new Pack('lab');
  for (const [name, keys] of Object.entries(CHOIR)) P.anim(name, keys.map(([dur, pose]) => ({ dur, key: JSON.stringify(pose), make: () => drawBody(pose) })), name === 'idle' || name === 'song');
  P.put('crack_1', crack(1), 'cracks'); P.put('crack_2', crack(2), 'cracks');
  for (const [nm, R] of [['', BR], ['F', BRF]]) {
    P.angles('thigh' + nm, NA, (d) => segment(THIGH, 10, 8, d, R), 'thigh' + nm); P.angles('shin' + nm, NA, (d) => segment(SHIN, 8, 6, d, R), 'shin' + nm);
    P.put('knee' + nm, joint(6, R), 'joints'); P.put('hip' + nm, joint(7, R), 'joints'); P.put('foot' + nm, foot(false, R), 'joints'); P.put('footUp' + nm, foot(true, R), 'joints');
  }
  P.angles('glob', 16, (d) => glob(d), 'glob');
  for (let k = 0; k < 3; k++) { const img = puddle(k); P.put('pud_' + k, img, 'puddles', img.w >> 1, 5); }
  for (let k = 0; k < 3; k++) P.put('wave_' + k, wave(k), 'note', 6, 36);
  for (let k = 0; k < 4; k++) P.put('pillar_' + k, pillar(k), 'chorus', 17, 205);
  for (let k = 0; k < 2; k++) P.put('mark_' + k, mark(k), 'chorus', 20, 6);
  P.angles('shard', 8, (d) => shard(d), 'shards');
  for (let k = 0; k < 4; k++) P.put('hom_' + k, fallen(k), 'fallen');
  P.put('wreck', wreck(), 'fallen');
  P.info('mouth', { spit: drawBody(CHOIR.spat[0][1]).anchors.mouth.map(Math.round), song: drawBody(CHOIR.song[0][1]).anchors.mouth.map(Math.round) });
  return P.done();
}
sheetMain(import.meta.url, bake, 'The Homunculus Choir');
