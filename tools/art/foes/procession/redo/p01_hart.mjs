// The Coffin Stag (Black Procession 1), made again from the first one (22 December 2026): a great slate-blue hart, a bare
// skull for a head, tall pale antlers, and between them, standing on its foot like a tower, the banded coffin he was given
// to carry; a small gold bell at his chest. He is a real stag now: a deep chest and a rutting stag's neck to bear that load,
// thin legs with a knee, a hock and a hoof, and antlers that branch as a red deer's do and have closed upon the box, with the
// bearers' own rope round it. What he is, is the weight: it leans, and he goes where it leans.
//
// Made as a solid under the engine's one lamp (_p12_beast.mjs says how): x right, y down, z to the eye, feet on
// y = 0. The coffin is a box looked at along the same line: its planks and bands are laid in its own space, so it may stand
// at any angle and never be a turned bitmap.
import { V, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, Pic, rim, settle, ink, INK, swipe } from './_p12_beast.mjs';
import * as PAL from '../../../palette.mjs';
import { grid } from '../../../px.mjs';
const { FOES_GARRISON: GA, FOES_DEAD: DE, FOES_BEASTS: BE, HERO, ENV, ZOMBIE } = PAL;
const ARM = [INK, ...PAL.PHOBOS.bone.slice(0, 5)];      // the arm out of the coffin: colder than the horns, or the hand is one more tine
export const HIDE = GA.black, BONE = [INK, DE.bone[1], DE.bone[2], DE.bone[3], DE.bone[4], DE.bone[5]], HORN = [DE.boneOld[1], DE.boneOld[2], GA.burnish[4], GA.burnish[5], DE.bone[4], DE.bone[5]];
const WOOD = GA.hide, GOLD = HERO.gold, ROPE = [DE.hemp[0], DE.hemp[2], DE.hemp[3], DE.hemp[4], DE.hemp[5], GA.burnish[6]], SOUL = DE.soul, HOOF = [DE.ebony[1], DE.ebony[2], GA.burnish[2], GA.burnish[3], GA.burnish[4], GA.burnish[5]], GEM = GA.wine, EMBER = BE.ember;
const W = 236, H = 190, OX = 104, OY = 172, CUT = [0.02, 0.17, 0.34, 0.56, 0.78, 0.97], CB = [0, 0.14, 0.33, 0.55, 0.82], CH = [0, 0.14, 0.32, 0.54, 0.8];
// set: the coffin put down before him, still tied: [x, y, z of its foot, its turn, how far down it is 0 .. 1]; slip: how far it has slid back on its foot;
// b: the middle of the barrel [x, height]; pitch: + the forehand down; yaw: turned to the eye; nk: the neck above level, nl its length; hd: the
// face below level; hy: its turn; jaw; rk: the antlers' lean back from upright when the face lies at 22 (they are the skull's own, so it only
// sets them); lag: how far the coffin lags its antlers, + back; by: its turn on its foot; bl, rp: how far the bell and the rope's loose end swing, + back; feet [x, lift, slope of the pastern (hind: of the cannon)]; br: breath; tl: the tail
export const IDLE = { b: [-8, 42], yaw: 17, pitch: 0, nk: 57, ny: 2, nl: 23, hd: 27, hy: 9, hr: 0, jaw: 3, lag: 5, br: 0.3, tl: 0, light: 1, by: 0, bl: 0, rp: 0,
  fN: [3, 0, 0], fF: [19, 0, 0], bN: [-34, 0, 78], bF: [-22, 0, 71] };
// the coffin about to come down on him: up on his haunches, the load dragged back over his withers and his face to the sky with it
export const REAR = { ...IDLE, b: [-10, 48], pitch: -38, nk: 64, ny: 2, nl: 24, hd: 0, hy: 10, jaw: 20, lag: 11, br: 1.2, tl: 1, light: 2,
  fN: [21, 30, 58], fF: [32, 37, 40], bN: [-27, 0, 60], bF: [-14, 0, 54] };
// a coffin come off his head: [x, y, z of its foot, turn, pitch, lean of its lid to the sky]
const lying = ([x, y, z, yaw, pitch, lean]) => { const f = frameOf([x, y, z], yaw, pitch), c = Math.cos(lean * rad), s = Math.sin(lean * rad); return axes([x, y, z], V.add(V.mul(f.F, c), f.N, s), f.U, V.add(V.mul(f.N, c), f.F, -s)); };
const F1 = 17.6, F2 = 17.2, B1 = 15.5, B2 = 18, B3 = 15.5;

export function solve(p) {
  const fr = frameOf([p.b[0], -p.b[1], 0], p.yaw, p.pitch), nb = fr.at(16, 5), neck = frameOf(nb, p.yaw + p.ny, -p.nk), poll = neck.at(p.nl, 1), hy = p.yaw + p.ny + p.hy;
  const head = frameOf(poll, hy, p.hd, [0, 0, 0], p.hr), jaw = frameOf(head.at(2.5, -4), hy, p.hd + p.jaw, [2.5, -4, 0], p.hr);
  const crown = head.at(2.6, 5.4), rack = frameOf(crown, hy + 20, p.hd - 27 - 5), up_ = frameOf(rack.at(-0.6, 1.2), p.yaw + p.ny + 5 + (p.by || 0), p.hd - 27 - 4 - p.lag), on = frameOf(up_.at(0, -(p.slip || 0)), p.yaw + p.ny + 5 + (p.by || 0), p.hd - 27 - 4 - p.lag);
  const gp = p.set, box = p.box ? lying(p.box) : p.set ? frameOf(V.mix(on.at(0, 0), gp.slice(0, 3), gp[4]), lerp(p.yaw + p.ny + 5 + (p.by || 0), gp[3], gp[4]), (p.hd - 27 - 4 - p.lag) * (1 - gp[4])) : on;
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad);
  const fore = (f, s) => { const top = fr.at(12.5, -4, 6.4 * s), an = [f[0] - 1.6 * Math.cos((f[2] || 0) * rad), -5 - f[1], 6 * s * cy + (f[0] - p.b[0]) * sy * 0.4], k = ik3(top, an, F1, F2, [1, -0.1, 0.2]); return { top, knee: k.mid, fet: k.end, s, fore: 1, tilt: f[2] || 0 }; };
  const hind = (f, s) => { const top = fr.at(-17.5, 1, 6 * s), fet = [f[0] - 1.6, -5 - f[1], 6 * s * cy + (f[0] - p.b[0]) * sy * 0.4], hock = V.add(fet, [-Math.cos(f[2] * rad) * B3 * cy, -Math.sin(f[2] * rad) * B3, -Math.cos(f[2] * rad) * B3 * sy]), k = ik3(top, hock, B1, B2, [1, 0.1, sy * 0.6 + s * 0.1]); return { top, stif: k.mid, hock: k.end, fet: V.add(k.end, V.sub(fet, hock)), s, tilt: 0 }; };
  return { p, fr, neck, poll, head, jaw, rack, box, fN: fore(p.fN, 1), fF: fore(p.fF, -1), bN: hind(p.bN, 1), bF: hind(p.bF, -1) };
}

function trunk(S) {
  const { fr, neck, p } = S, b = p.br, O = [], E = (f, u, r, rs, k, o) => O.push(ell(fr.at(f, u, r), rs, fr, k, o)), T = (a, c, ra, rb, k) => O.push(cone(a, c, ra, rb, k));
  E(8, -1.6, 0, [14.4, 12 + b, 9.2 + b], 0); E(15, -3.8, 0, [8.2, 10, 7.2], 4);                                    // the cage, deep between the forelegs; the brisket
  T(fr.at(2, 1.2), fr.at(-14, 3.4), 8, 6.2, 5); E(-18, 2.4, 0, [9.2, 7.6, 7.4], 4); E(-22.4, 1.4, 0, [5, 5.8, 5.6], 3);         // the loins, tucked up; the croup; the buttock
  E(8, 9, 0, [9.6, 5, 5], 4); for (const s of [1, -1]) { E(11, 1, 6 * s, [6.4, 10, 4.6], 2.4); E(14, -7, 5.4 * s, [5, 6, 4], 2); }      // the withers; the blades of the shoulder and the arm under them
  T(fr.at(11, 5), neck.at(p.nl - 4, 0), 10.4, 5.4, 5); T(fr.at(17.4, 0), neck.at(p.nl - 7, -2.6), 6.6, 4.2, 4);                     // the neck, a rutting stag's: as deep at its root as he is
  return O;
}
function leg(l, S, far) {
  const O = [], k = far ? 1.04 : 1.08, c = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk)), hf = V.unit([1, 0, S.fr.F[2]]), dn = [0, 1, 0];
  if (l.fore) { const d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.fet, l.knee));
    c(l.top, V.add(l.knee, d1, -4), 5, 2, 0); c(V.add(V.add(l.top, d1, 3), hf, -2.4), V.add(l.knee, d1, -9), 3.4, 1.7, 2);      // the forearm and its flexor
    c(V.add(V.add(l.knee, d1, -1.6), hf, 0.5), V.add(V.add(l.knee, d2, 1), hf, 0.4), 2.7, 2.5, 1.2); c(V.add(l.knee, d2, 1.6), V.add(l.fet, d2, -2), 2, 1.85, 1.2); }  // the knee, the cannon
  else { const d1 = V.unit(V.sub(l.stif, l.top)), d2 = V.unit(V.sub(l.hock, l.stif)), d3 = V.unit(V.sub(l.fet, l.hock)), bk = V.mul(hf, -1);
    c(V.add(l.top, bk, 1), V.add(l.stif, d1, -3), 7.4, 4.2, 0); c(V.add(l.top, bk, 4), V.add(V.add(l.stif, bk, 4.6), d1, 1), 4.6, 2, 2.4); c(V.add(l.stif, d1, -3), l.stif, 4.2, 3.6, 2);   // the thigh in two masses, the stifle
    c(l.stif, V.add(l.hock, d2, -5), 3.9, 1.8, 2.4); c(V.add(V.add(l.stif, d2, 3), bk, 1.8), V.add(l.hock, d2, -8), 3.2, 1.3, 2);           // the gaskin, the cord behind it
    c(V.add(l.stif, d2, 6), l.hock, 2.6, 2.1, 1.6); c(V.add(l.hock, bk, 2), V.add(l.hock, d3, 1.6), 1.6, 1.9, 1.4); c(l.hock, V.add(l.fet, d3, -2), 2.3, 1.35, 1.6); }                        // the point of the hock, the cannon
  O.push(ell(l.fet, [2.3 * k, 2 * k, 2.2 * k], S.fr, 0.8)); return O;
}
// the hoof on its short pastern: two hard toes and the cleft between them
function hoofS(l, S) { const f = (l.hf = frameOf(l.fet, S.p.yaw * 0.8, l.tilt)); return [cone(f.at(0.3, -0.4), f.at(1.5, -2.2), 1.7, 1.9, 0), ...[1, -1].map((s) => cone(f.at(1.3, -2.2, 1.2 * s), f.at(3, -3.7, 1.4 * s), 2.1, 1.7, 0.6)), cone(f.at(1.2, -2.6), f.at(0.2, -3.6), 1.9, 1.6, 0.8)]; }
// the skull, along the face from the poll: a long deer's skull, bare
function skull(h) {
  const O = [], E = (a, b, r, rs, k) => O.push(ell(h.at(a, b, r), rs, h, k)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra, rb, k));
  E(2.8, 0.4, 0, [6.4, 5.6, 5.2], 0); T([7.5, 0.4, 0], [23, -2.4, 0], 3.7, 1.7, 2); T([10, -2, 0], [18, -3.2, 0], 2.6, 1.7, 1.6);
  for (const s of [1, -1]) { E(6.4, 2.4, 4 * s, [3.8, 1.7, 1.8], 0.8); T([2.6, -2.8, 4.4 * s], [10.6, -2.2, 3.4 * s], 1.6, 1.5, 0.6); T([1, 4, 3 * s], [1.6, 6.8, 3.8 * s], 2.4, 2.2, 0.8); }  // the ridge over the eye, the bar of the cheek, the seat of the horn
  return O;
}
const jawS = (j) => [1, -1].flatMap((s) => [cone(j.at(1.5, -4.6, 3 * s), j.at(5, -6.4, 2.6 * s), 2.3, 2.1, 0.6), cone(j.at(5, -6.6, 2.6 * s), j.at(19.6, -5, 0.7 * s), 2, 1.1, 0.6)]);
// an antler, from its burr: [f, u, r] in the rack's own space. The beam back and out and round; brow and bez tines before, a third
// that has closed over the coffin's edge, three points at the top
const BEAM = [[0, 0, 3], [-2, 4, 9], [-3, 10, 17], [-2, 19, 23], [0, 29, 25.6], [3, 39, 24]];
const TINES = [[[-1, 2, 6], [5, 4, 9], [10, 10, 11]], [[-3, 9, 16], [1.4, 13, 20.6], [5, 20, 23]], [[-2, 19, 23], [-6, 24, 28.4], [-7.4, 32, 31]], [[0, 28, 25.6], [4.4, 32, 28.6], [8, 39, 29]]];
function antler(S, s) {
  const O = [], A = (q) => S.rack.at(q[0], q[1], q[2] * s), run = (P, w0, w1, n, k0) => { let a = A(crv(P, 0)); for (let i = 1; i <= n; i++) { const t = i / n, b = A(crv(P, t * (P.length - 1))); O.push(cone(a, b, lerp(w0, w1, (i - 1) / n), lerp(w0, w1, t), i === 1 ? k0 : 0.8)); a = b; } };
  run(BEAM, 2.05, 0.78, 14, 0); O.push(ell(A([0, 0.4, 3.2]), [3, 1.3, 3], S.rack, 0.6)); for (const T of TINES) run(T, 1.3, 0.6, 6, 0.9); return O;
}

// ---------------------------------------------------------------- the coffin: a box in its own space, u up it from its foot, w across, d out to the eye
const BX = [[-5.4, 0], [5.4, 0], [9.8, 30], [6.2, 42], [-6.2, 42], [-9.8, 30]], BD = 5;      // its outline (foot down), half its depth
const inHex = (w, u) => { let m = 1e9; for (let i = 0; i < 6; i++) { const [ax, ay] = BX[i], [bx, by] = BX[(i + 1) % 6], l = Math.hypot(bx - ax, by - ay); m = Math.min(m, ((bx - ax) * (u - ay) - (by - ay) * (w - ax)) / l); } return m; };   // how far inside its outline
const ROPES = [3, 7.4], BANDS = [13.4, 34.4], ax = (b) => ({ w: b.F, u: b.U, d: b.N });
function coffinGroup(S) { const b = S.box, q = (w, u) => b.at(w, u, 0); return { name: 'coffin', noCast: true, R: WOOD, cuts: [0.1, 0.3, 0.52, 0.76, 1], solids: [cone(q(0, 5), q(0, 30), 5.4, 8.6, 1), cone(q(0, 30), q(0, 37), 8.6, 6, 1), cone(q(-3, 28), q(3, 28), 6.6, 6.6, 1)], b }; }
function castBox(Q, S, light) {
  const b = S.box, id = Q.groups.length, g = coffinGroup(S), c = g.solids; Q.groups.push(g); g.id = id; g.b = { x0: Math.min(...c.map((s) => s.c[0] - s.R)) - 2, x1: Math.max(...c.map((s) => s.c[0] + s.R)) + 2, y0: Math.min(...c.map((s) => s.c[1] - s.R)) - 2, y1: Math.max(...c.map((s) => s.c[1] + s.R)) + 2, z0: -30, z1: 30 };
  const faces = [{ n: b.N, o: b.at(0, 0, BD), hit: (w, u) => inHex(w, u) > 0, lid: 1 }];
  for (let i = 0; i < 6; i++) { const [w0, u0] = BX[i], [w1, u1] = BX[(i + 1) % 6], l = Math.hypot(w1 - w0, u1 - u0), e = [(u1 - u0) / l, -(w1 - w0) / l], n = V.add(V.mul(b.F, e[0]), b.U, e[1]); faces.push({ n, o: b.at(w0, u0, 0), hit: (w, u, d) => { const t = ((w - w0) * (w1 - w0) + (u - u0) * (u1 - u0)) / l; return t >= -0.2 && t <= l + 0.2 && Math.abs(d) <= BD; }, side: i, l, w0, u0, dir: [(w1 - w0) / l, (u1 - u0) / l] }); }
  const P = BX.flatMap(([w, u]) => [b.at(w, u, BD), b.at(w, u, -BD)]), x0 = Math.floor(Math.min(...P.map((q) => q[0])) + OX), x1 = Math.ceil(Math.max(...P.map((q) => q[0])) + OX), y0 = Math.floor(Math.min(...P.map((q) => q[1])) + OY), y1 = Math.ceil(Math.max(...P.map((q) => q[1])) + OY), lum = (n) => Math.max(0, V.dot(n, LIGHT_));
  const cell = new Map(); g.cell = cell;
  for (let Y = Math.max(0, y0); Y <= Math.min(H - 1, y1); Y++) for (let X = Math.max(0, x0); X <= Math.min(W - 1, x1); X++) for (const f of faces) {
    if (f.n[2] < 0.04) continue; const x = X + 0.5 - OX, y = Y + 0.5 - OY, z = f.o[2] - (f.n[0] * (x - f.o[0]) + f.n[1] * (y - f.o[1])) / f.n[2], [w, u, d] = b.inv([x, y, z]); if (!f.hit(w, u, d)) continue;
    const k = Y * W + X; if (Q.z[k] >= z) continue; Q.z[k] = z; Q.g[k] = id; Q.n[k] = f.n; Q.s[k] = c[0]; cell.set(k, [f, w, u, d]);
  }
  g.mat = (p, n, v) => { const X = Math.floor(p[0] + OX), Y = Math.floor(p[1] + OY), q = cell.get(Y * W + X); if (!q) return {}; return { ...wood(...q, v, lum(q[0].n), light), fix: 1 }; };
}
const LIGHT_ = V.unit([0.48, -0.62, 0.62]);
// what lies at a point of it. v: how the lamp and the shadows leave it (0.3 dark, 0.75 full light)
let p0 = {};   // (the pose being drawn)
function wood(f, w, u, d, v, l, light) {
  const st = (R, i) => ({ R, i: clamp(Math.round(i), 0, R.length - 1) }), sh = v < 0.33 ? -1 : 0;
  for (const r of ROPES) { const q = u - r; if (p0.box) break; if (q >= -0.9 && q < 3) { const t = Math.floor(clamp(q, 0, 2.9)), a = (((f.lid ? w : d + 9) + q * 1.1) % 4 + 8) % 4; return q < 0 ? st(ROPE, 0) : st(ROPE, (a < 1 ? 2 : [3, 4, 5][t]) - (f.lid ? 0 : 1)); } }
  if (!f.lid) {   // the side of the box: the lid's own edge, the seam with a little cold light in it, a plank and the bands going round
    const e = BD - d; if (e < 1.5) return st(WOOD, 5 + sh); if (e < 2.6) { const m = light > 1 ? 13 : 5, q = Math.abs(u - 25); return light && q < m ? st(SOUL, (q < m * 0.45 ? 2 : 1) + (light > 1 ? 1 : 0)) : st(WOOD, 0); }
    for (const b of BANDS) if (Math.abs(u - b) < 1.1) return st(GOLD, u > b ? 2 : 1); return st(WOOD, (e > 6 ? 1 : 2) + (f.side === 3 ? 2 : f.side === 2 ? 1 : 0) + sh); }
  const e = inHex(w, u), t = e < 1.5 ? 0 : e < 2.5 ? 1 : 2, up = w > 0 ? 1 : 0;
  if (t === 0) return st(WOOD, (u > 30 || w > 0 ? 5 : 4) + sh);                                          // the raised moulding, lit
  for (const b of BANDS) { const q = u - b; if (Math.abs(q) < 1.25) return st(GOLD, (q > 0 ? 4 : 2) + (w > 3 && q > 0 ? 0 : 0) - (w < -5 ? 1 : 0) + sh); if (q <= -1.25 && q > -2.3) return st(WOOD, 0); }
  if (t === 1) return st(WOOD, w < 0 || u > 38 ? 1 : 3);                                                   // the cove inside it
  // the cross: gold on the lid, a dark line under it, the red stone where its arms meet
  const X = Math.abs(w + 0.2), cv = X < 1.15 && u > 16.6 && u < 31.6, ch = Math.abs(u - 25.6) < 1.15 && X < 5.2; if (Math.hypot(w + 0.2, u - 25.6) < 2.1) return st(GEM, w > -0.2 && u > 25.6 ? 4 : w > -1 && u > 24.6 ? 3 : 2);
  if (cv || ch) return st(GOLD, (ch && !cv ? (u > 25.6 ? 4 : 2) : w > -0.2 ? 4 : 2) + sh); if ((X < 2.3 && u > 15.6 && u < 31.6) || (u - 25.6 < 0 && u - 25.6 > -2.3 && X < 5.8)) return st(WOOD, 1);
  // the boards: three down it, each a tone of its own, the joint between them dark, the grain in long marks
  const j = w < -3.4 ? 0 : w > 3.2 ? 2 : 1, jt = Math.min(Math.abs(w + 3.4), Math.abs(w - 3.2)); if (jt < 0.5) return st(WOOD, 2);
  const g = hash(Math.floor(u / 6 + j * 1.7), Math.floor((w + 20) * 0.9), 4); return st(WOOD, [3, 4, 4][j] + (g > 0.8 ? 1 : g < 0.24 ? -1 : 0) + sh);
}

// ---------------------------------------------------------------- the whole of him
export function draw(p) {
  p0 = p;
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => G.push({ name, solids, eps: 0.6, ...o }), limb = (q) => { const d = V.unit(q.t === 1 ? q.d : [0, 1, 0]); return axes([0, 0, 0], V.unit(V.cross([0, 0, 1], d)), V.mul(d, -1), [0, 0, 1]); }, fc = (P, q) => (q.t === 1 ? limb(q) : S.fr);
  for (const [n, far] of [['bF', 1], ['fF', 1], ['bN', 0], ['fN', 0]]) add(n, leg(S[n], S, far), { R: HIDE, cuts: CUT, dv: far ? -0.26 : -0.04, facet: fc, hard: 0.45, fur: far ? null : [10, 3.4, 0.05], cast: far ? 0.2 : 0.1, ao: 0.42 });
  for (const [n, far] of [['bF', 1], ['fF', 1], ['bN', 0], ['fN', 0]]) add(n + 'h', hoofS(S[n], S), { R: HOOF, cuts: [0.02, 0.2, 0.4, 0.62, 0.9], dv: far ? -0.22 : 0, eps: 0.4, ao: 0.3, mat: (P) => { const [a, b, r] = S[n].hf.inv(P); return { dv: b > -2.2 ? 0.2 : Math.abs(r) < 0.5 ? -0.3 : 0 }; } });
  add('trunk', trunk(S), { R: HIDE, cuts: CUT, dv: -0.06, facet: S.fr, hard: 0.42, eps: 0.8, fur: [11, 3.8, 0.05], cast: 0.1, ao: 0.4, selfSeam: 5, mat: (P) => { const [f, u, r] = S.fr.inv(P); let dv = 0;
    if (f < -4 && f > -12 && u < -1) dv -= 0.08; return { dv }; } });                                                                                                             // the hollow of the flank
  add('hornF', antler(S, -1), { R: HORN, cuts: CH, dv: -0.1, ao: 0.2, eps: 0.4 });
  add('jaw', jawS(S.jaw), { R: BONE, cuts: CB, dv: -0.16, eps: 0.4 });
  add('head', skull(h), { R: BONE, cuts: CB, facet: h, hard: 0.5, eps: 0.4, ao: 0.4, mat: (P) => { const [a, b] = h.inv(P); return { dv: a > 9 && b < -1.6 ? -0.1 : 0.05 }; } });
  add('hornN', antler(S, 1), { R: HORN, cuts: CH, dv: 0.02, ao: 0.2, eps: 0.4 });
  const Q = new Pic(W, H, OX, OY).cast(G); castBox(Q, S, p.light);
  { const A = []; if (p.arm) { if (typeof p.arm === 'function') S.p = { ...p, arm: p.arm(S) }; A.push({ name: 'arm', solids: armS(S), ...(S.p.arm[3] > 1 ? { dv: 0.3, cast: 0, ao: 0.25, selfSeam: 0.8 } : {}) }); } for (const g of A) Q.cast([{ R: ARM, cuts: [0.06, 0.24, 0.46, 0.7, 0.98], dv: 0, eps: 0.4, ao: 0.4, cast: 0.1, selfSeam: 0.9, ...g }]); }
  Q.shade().broad(1, 1).tidy(2).seams(1.5); const L = Q.bake(); Q.keep ??= new Set();
  ribs(L, Q, S); hair(L, Q, S); face(L, Q, S); bell(L, Q, S); ropes(L, Q, S);
  moon(L, Q); rim(L, HIDE[5], { floor: OY, max: 200, keep: new Set([...Q.keep, ...[...Q.g.keys()].filter((k) => Q.g[k] > 0 && /F/.test(Q.groups[Q.g[k]].name)), ...Q.groups.find((g) => g && g.name === 'coffin').cell.keys()]) }); for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; settle(L, Q.keep); { const lid = new Set(Q.groups.find((g) => g && g.name === 'coffin').cell.keys()); for (const w of p.way || []) swipe(L, Q, w, lid); } ink(L); L.d.fill(0, OY * W);      // (nothing that streams behind him is drawn across the lid)
  return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// his ribs, showing through the hide of a flank fallen in: a dark line and the light on the bone before it
function ribs(L, Q, S) {
  const g = Q.groups.find((q) => q && q.name === 'trunk'), { fr } = S, at = (f, a) => skinAt(g, fr.at(f, 0, 0), V.add(V.mul(fr.U, Math.cos(a * rad)), fr.N, Math.sin(a * rad))).s, set = (P, d) => { const done = new Set(); for (const c of P) { const [X, Y] = Q.at(c), k = Y * W + X, j = HIDE.indexOf(L.d[k]); if (Q.g[k] !== g.id || done.has(k) || j < 0) continue; done.add(k); L.d[k] = HIDE[clamp(j + d, 0, 5)]; Q.keep.add(k); } };
  for (let i = 0; i < 4; i++) { const P = []; for (let a = 62; a <= 128; a += 1.5) P.push(at(5.6 - i * 4.3 - Math.sin(((a - 62) / 66) * Math.PI) * 1.6 + (a - 95) * 0.03, a)); set(P, -2); set(P.slice(4, -8).map((c) => V.add(c, [1, 0, 0])), 1); }
}
// a line of the night's light along the top of him: the crest, the back, the croup
function moon(L, Q) { const ok = new Set(HIDE), D = L.d.slice(); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!ok.has(D[k]) || Q.keep.has(k) || D[k - W] || y > OY - 22) continue; const i = HIDE.indexOf(D[k]); L.d[k] = HIDE[Math.min(6, Math.max(i + 1, 5))]; if (i > 2 && ok.has(D[k + W])) L.d[k + W] = HIDE[Math.min(5, i + 1)]; } }
// the long hair: down the crest, the great ruff of the throat, the hem where the hide ends at the bare skull, the scut
function hair(L, Q, S) {
  const { fr, neck, head: h, p } = S, tr = Q.groups.find((g) => g && g.name === 'trunk'), J = (i, k) => hash(i, k, 11) - 0.5, set = [], lit = (n) => { const l = V.dot(n, LIGHT_); return l > 0.72 ? 1 : l > 0.2 ? 0 : -1; };
  let id_ = 0; const lay = (c, d, flow, len, w, b, o = {}) => { id_++; const { s, n } = skinAt(tr, c, d); if (n[2] < (o.back ?? -0.25)) return; set.push([s, V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * 0.8), n, o.lift ?? 0.12)), len, w, b + lit(n), o, id_]); };
  const dir = (fm, t) => V.add(V.mul(fm.U, Math.cos(t * rad)), fm.N, Math.sin(t * rad)), bk = V.mul(neck.F, -1), dn = [0, 1, 0];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) lay(neck.at(p.nl - 4 - i * 5.2, -1), dir(neck, 4 + j * 34 + (i & 1) * 12), V.add(V.mul(bk, 1.3), dn, 0.3 + j * 0.3), 10 + J(i, j) * 3, 5.2, 3, { up: 3 - j, line: 2, lift: j ? 0.1 : 0.34 });     // the crest
  for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) lay(neck.at(p.nl - 5.5 - i * 4.8 - j * 2, -2), V.add(V.mul(neck.U, -1), neck.N, j ? 0.95 : 0.25), V.add(dn, bk, 0.4 - j * 0.1), 11 + (i % 3) * 2.4 - j * 1.5, 5.8, j ? 3 : 2 + (i & 1), { up: 4 - j, line: 1, lift: 0.3 - j * 0.15, back: -0.6, root: 0.1 });     // the ruff of the throat
  for (let i = 0; i < 4; i++) lay(fr.at(12 - i * 4.4, 4), dir(fr, 2 + (i & 1) * 30), V.add(V.mul(fr.F, -1), dn, 0.12 + (i & 1) * 0.3), 11 + J(i, 30) * 3, 5, 4, { up: 3, line: 1, lift: 0.45, back: -0.6 });                                                                                   // over the withers
  for (const q of set.sort((a, b) => b[0][1] - a[0][1])) Q.lock(L, q[0], q[1][0], q[1][1], q[2], q[3], HIDE, clamp(q[4], 1, 5), { curl: J(q[6], 71) * 0.6, ...q[5] });
  { const r = fr.at(-26, 6), u = p.tl * 0.5; Q.lock(L, V.add(r, [2, 2, -2]), -0.95, -0.1 - u, 10, 6.4, HIDE, 2, { up: -2, line: 0, curl: -0.4 }); Q.lock(L, V.add(r, [1.6, 0.6, 0]), -0.8, -0.72 - u, 11, 5.6, HIDE, 4, { up: 1, line: 1, curl: 0.5 }); }     // the scut, up
  for (const [n, far] of [['bN', 0], ['bF', 1]]) { const l = S[n], d = V.unit(V.sub(l.hock, l.stif)); Q.lock(L, V.add(l.hock, V.mul(fr.F, -1), 1.4), -0.1, 1, 4.4, 2.2, HIDE, far ? 1 : 3, { up: 1, line: 0 }); if (!far) Q.lock(L, V.add(V.mix(l.top, l.stif, 0.55), V.mul(fr.F, -1), 6.4), 0, 1, 8, 4.4, HIDE, 2, { up: 0, line: 0 }); }
}
function face(L, Q, S) {
  const h = S.head, j = S.jaw, keep = Q.keep, id = Q.groups.find((g) => g && g.name === 'head').id, jid = Q.groups.find((g) => g && g.name === 'jaw').id, seen = (X, Y) => Q.g[Y * W + X] === id, px = (X, Y, c) => { const k = Y * W + X; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; };
  // the corner of his mouth, dark, when it is open: the jaw hangs from the skull and not in front of it
  if (S.p.jaw > 7) for (let u = 4; u <= 11.5; u += 0.4) { const a = h.at(u, -3.4, 2), c = j.at(u, -6.4, 2), n = Math.ceil(Math.hypot(a[0] - c[0], a[1] - c[1]) * 2); for (let i = 0; i <= n; i++) { const X = Math.round(a[0] + (c[0] - a[0]) * i / n) + OX, Y = Math.round(a[1] + (c[1] - a[1]) * i / n) + OY; if (!L.d[Y * W + X] || L.d[Y * W + X] === INK) px(X, Y, u < 8 ? INK : BONE[0]); } }
  const over = (P, r, R0) => { const n = V.unit(h.N); for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const [X, Y] = Q.at(V.add(P, [x, y, 0])), q = h.inv([X + 0.5 - OX, Y + 0.5 - OY, P[2]]), c = h.inv(P), u = (q[0] - c[0]) / r[0], v = (q[1] - c[1]) / r[1], d = Math.hypot(u, v); if (d < 1 && Q.g[Y * W + X] === id) px(X, Y, R0(d, u, v)); } };
  over(h.at(6.8, 0.1, 4), [3.2, 2.5], (d, u, v) => (d > 0.72 && v < -0.2 ? BONE[1] : INK)); { const [X, Y] = Q.at(h.at(7.4, -0.1, 4)); for (const [x, y, c] of [[0, 0, 3], [1, 0, 5], [0, 1, 2]]) if (seen(X + x, Y + y)) px(X + x, Y + y, EMBER[c]); }      // the socket and what looks out of it
  over(h.at(20, -0.7, 1.4), [2.6, 0.9], () => BONE[1]);                                                                                                                                    // the hole of the nose
  for (let i = 0; i < 4; i++) { const [X, Y] = Q.at(h.at(9.4 + i * 1.9, -4.6, 2.4)); if (!seen(X, Y) && !seen(X, Y - 1)) continue; for (const [y, c] of [[0, 4], [1, 2]]) { const g = Q.g[(Y + y) * W + X]; if (g === id || g === jid || !(g > 0)) px(X, Y + y, BONE[c]); } }                                                                    // the cheek teeth
  for (let t = 0; t < 7; t++) { const [X, Y] = Q.at(h.at(9.5 + t * 1.1, -1.9 - t * 0.12, 3)); if (Q.g[Y * W + X] === id && t < 5) px(X, Y, BONE[2]); }
}
// the bearers' rope, wound twice round the foot of the box (wood() lays it there): its turns go out to the roots of both antlers; and
// what is left of it hangs from the knot, over his mane
function ropes(L, Q, S) {
  if (S.p.box) return; const R = (q, s) => S.rack.at(q[0], q[1], q[2] * s), b = S.box, put = (X, Y, z, c, up = 2.5) => { const k = Y * W + X; if (Q.g[k] > 0 && Q.z[k] > z + up) return; L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) Q.g[k] = -1; Q.z[k] = Math.max(Q.z[k], z); };
  const line = (P) => { const T = new Map(); for (let i = 0; i <= 160; i++) { const c = crv(P, (i / 160) * (P.length - 1)), [X, Y] = Q.at(c); if (!T.has(X)) T.set(X, [Y, c[2]]); } for (const [X, [Y, z]] of T) { put(X, Y - 2, z, INK); put(X, Y + 2, z, INK); } for (const [X, [Y, z]] of T) for (const r of [-1, 0, 1]) put(X, Y + r, z, ((X - r) % 5 + 5) % 5 === 0 ? ROPE[2] : ROPE[[5, 4, 3][r + 1]]); };
  for (const [u, a] of [[4.5, 1], [8.9, 1.6]]) { const hw = lerp(5.4, 9.8, u / 30), off = S.p.set ? S.p.set[4] : 0; if (off && a === 1) continue; const A = R(crv(BEAM, a), 1), B = b.at(-hw - 0.2, u, BD), C = b.at(hw + 0.2, u, -BD), D = R(crv(BEAM, a), -1), sag = (p, q) => off ? [p, V.add(V.mix(p, q, 0.55), [0, 9 * off, 0]), q] : [p, q]; line(sag(A, B)); line(sag(C, D)); }
  const n = 22, len = 16, P = []; let [x, y] = S.knot = b.at(-6.2, 3.4, BD); for (let i = 0; i <= n; i++) { P.push([x, y]); const a = (S.p.rp * (0.45 + 0.75 * (i / n)) + 3 * Math.sin(i * 0.5)) * rad; x -= Math.sin(a) * len / n; y += Math.cos(a) * len / n; }
  const set = (X, Y, c) => { if (Y < OY) put(X, Y, 40, c, 99); }, done = new Set(), at = (q) => [Math.floor(q[0] + OX), Math.floor(q[1] + OY)]; for (const q of P) { const [X, Y] = at(q); for (const [i, j] of [[-1, 0], [2, 0], [0, 1], [1, 1], [0, -1], [1, -1]]) set(X + i, Y + j, INK); }
  P.forEach((q, i) => { const [X, Y] = at(q); if (done.has(X + Y * W)) return; done.add(X + Y * W); const t = Math.floor(i * len / n) % 4; set(X, Y, ROPE[t === 0 ? 2 : 4]); set(X + 1, Y, ROPE[t === 1 ? 3 : 5]); });
  { const [X, Y] = at(P[n]); for (const [i, j, c] of [[-1, 0, 3], [2, 0, 4], [-1, 1, 4], [0, 1, 3], [1, 1, 5], [2, 1, 3], [-2, 2, 3], [0, 2, 4], [2, 2, 4]]) set(X + i, Y + j, ROPE[c]); const [U, T] = at(P[0]); for (const [i, j, c] of [[-1, -1, 4], [0, -1, 5], [1, -1, 5], [2, -1, 4], [-1, 0, 3], [0, 0, 4], [1, 0, 5], [2, 0, 5], [-1, 1, 2], [0, 1, 3], [1, 1, 4], [2, 1, 3]]) set(U + i, T + j, ROPE[c]); for (const [i, j] of [[-2, -1], [-2, 0], [-2, 1], [3, -1], [3, 0], [3, 1], [-1, 2], [2, 2]]) set(U + i, T + j, INK); }   // the frayed end; the knot
}
const BPAL = { k: GOLD[0], a: GOLD[0], b: GOLD[1], c: GOLD[2], d: GOLD[3], e: GOLD[4] };
// the bell plumb, swung behind him and swung before him: each drawn for itself. [its grid, where it hangs from]
const BELLS = [[grid(`
...kk...
..kbck..
..bccb..
.kbccek.
.abcdek.
.abcdeb.
kabcddek
accddeee
kkaabbck
...kk...`, BPAL), 4], [grid(`
......kk.
.....kbck
....kbcck
...kbccek
...abcdek
..kabcdek
.kabcddek
.accdddek
kaabcdek.
.kkkabk..
...kkk...`, BPAL), 7], [grid(`
.kk......
kbck.....
kbcck....
kbccek...
kabcdek..
kabcdek..
kabcddek.
.kaccddek
.kkabccee
...kkabbk
....kkk..`, BPAL), 1]];
// the bell on its strap round the root of the neck
function bell(L, Q, S) {
  const { neck, p } = S, tr = Q.groups.find((g) => g && g.name === 'trunk'), pt = []; for (let t = 28; t <= 186; t += 3) { const q = t * rad, { s, n } = skinAt(tr, neck.at(5.6 - Math.sin(Math.max(0, q - 0.5)) * 3, -1), V.add(V.mul(neck.U, Math.cos(q)), neck.N, Math.sin(q))); if (n[2] > -0.1) pt.push([s, n]); }
  const up = (k, z) => !(Q.g[k] > 0 && Q.g[k] !== tr.id && Q.z[k] > z + 1); let last = null, i = 0; for (const [s, n] of pt) { const [X, Y] = Q.at(s); if (last && last[0] === X && last[1] === Y) continue; last = [X, Y]; i++; const l = V.dot(n, LIGHT_); for (const d of [0, 1]) { const k = Y * W + X + d; if (Y >= OY || !up(k, s[2])) continue; L.d[k] = d ? GOLD[l > 0.3 ? 3 : 1] : GOLD[l > 0.3 ? 2 : 1]; if (i % 5 === 0) L.d[k] = GOLD[l > 0 ? 4 : 2]; Q.keep.add(k); } }
  const e = pt[pt.length - 1][0], [X, Y] = Q.at(e), [B, ox] = BELLS[p.bl > 14 ? 1 : p.bl < -14 ? 2 : 0], sh = Math.min(0, OY - (Y - 1 + B.h)); S.bell = [X - OX, Y - OY]; for (let y = 0; y < B.h; y++) for (let x = 0; x < B.w; x++) if (B.d[y * B.w + x]) { const k = (Y - 1 + y + sh) * W + X - ox + x; if (!up(k, e[2])) continue; L.d[k] = B.d[y * B.w + x]; Q.keep.add(k); if (!Q.g[k]) Q.g[k] = -1; }
}
// the hand out of the coffin: a long bare arm from the seam of the lid, or only its fingers over the edge of it. p.arm: [x, y of its grasp, how far it
// has closed, how wide its fingers are spread]
function armS(S) {
  const [x, y, cl, sp = 1] = S.p.arm, a = S.box.at(7.6, 25, 0), e = [x, y, 6], l = V.len(V.sub(e, a)), l2 = Math.min(33, l * 0.62 + 6), k = ik3(a, e, clamp(l * 1.05 - l2, 5, 33), l2, [0.2, -1, 0.3]), d = V.unit(V.sub(k.end, k.mid)), O = [], up = V.unit(V.cross([0, 0, 1], d)), f = axes(k.end, d, V.mul(up, up[1] > 0 ? -1 : 1), [0, 0, 1]);
  O.push(cone(a, V.mix(a, k.mid, 0.86), 2.3, 1.7, 0), ell(k.mid, [2.5, 2.5, 2.4], S.fr, 1), cone(V.add(k.mid, f.U, 0.9), V.add(k.end, f.U, 0.6), 1.5, 1.2, 0.4), cone(V.add(k.mid, f.U, -1.1), V.add(k.end, f.U, -0.8), 1.3, 1.1, 0.3), ell(f.at(2.4, 0), [3.4, 2.7, 2.2], f, 0.8));
  const nail = [], up1 = sp > 1 ? 1.12 : 1; for (const [r, l0, g0] of [[2.4, 7, 26], [0.9, 8.4, 9], [-0.7, 8, -8], [-2.2, 6.6, -26]]) { const l = l0 * up1; const q = f.at(5, r * (0.6 + sp * 0.4)), D = (g) => f.dirOf(Math.cos(g * rad), Math.sin(g * rad)), m = V.add(q, D(g0 * sp * (1 - cl * 0.6)), l * 0.55), t = V.add(m, D(g0 * sp * (1 - cl) - (sp > 1 ? 8 : 30) - cl * 60), l * 0.55); O.push(cone(q, m, 1.15 * up1, 1 * up1, 0.2), cone(m, t, 1 * up1, 0.8, 0.2)); nail.push(t); }
  { const q = f.at(1, -2), m = f.at(3.4, -5), t = f.at(6.6 - cl * 1.4, -6.4 + cl * 2); O.push(cone(q, m, 1.2, 1, 0.3), cone(m, t, 1, 0.7, 0.2)); } S.hand = f.at(7, 0); return O;
}
