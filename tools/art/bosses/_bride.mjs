// The Siege Bride: the figure (tools/art/bosses/procession_37.mjs bakes her). Skipped by tools/bake_packs.mjs.
//
// WHO SHE IS: she was promised the city. She came for it on the day, with her whole train, and the gate was shut; she has been laying siege to it in her wedding dress ever since. The dress is a
// siege tower: three drums of hide and lath, one out of the top of another, with battlements where another gown has lace, and loops to shoot from with a light in some of them, and the arrows of
// eleven garrisons still in it. Army boots. A breastplate laced up behind. A crown made like a town wall, as they give to the first one over it, and orange blossom that was fresh once. A veil to
// the floor and a good way along it. She did her eyes herself that morning, and has been crying in the rain since. No ring.
// Her bouquet is five maces and some roses, tied up with a ribbon. She keeps her harpoons on her back, under the veil.
//
// HOW SHE IS MADE: solid masses on a skeleton (_solid.mjs), the gown and the veil as sheets (_seer_cloth.mjs), the face and the crown set by hand. Space: x right, y down, z toward the eye, the
// floor at y = 0, facing +x. A part's own space is [f, u, r]: ahead, up, out to her near side.
import { Img, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, hand } from './_figure.mjs';
import { sheet } from './_seer_cloth.mjs';

export const W = 460, H = 300, OX = 220, OY = 250;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round, atan2, sqrt } = Math;
const B2 = PAL.BOSSES_2, B4 = PAL.BOSSES_4, EN = PAL.ENV, HR = PAL.HERO, AR = PAL.ARMS, FK = PAL.FOLK, PH = PAL.PHOBOS;
export const num = (c) => (typeof c === 'number' ? c : parseInt('ff' + c.slice(5, 7) + c.slice(3, 5) + c.slice(1, 3), 16) >>> 0);
export const GOWN = B2.vellum, VEIL = AR.silver, STEEL = B2.plate, SKIN = B4.velSkin, HAIR = FK.black, ROSE = PH.blood, SILK = AR.crimson, OAK = EN.wood, IRON = EN.iron, GOLD = EN.gold, LAMP = EN.flame, BOOT = EN.wood, GLOVE = B2.vellum, HOSE = FK.cream;
export const CV = [0.13, 0.27, 0.42, 0.57, 0.72, 0.9], CS = [0.1, 0.2, 0.32, 0.45, 0.6, 0.77, 0.94], CG = [0.16, 0.34, 0.54, 0.76, 0.94], CI = [0.14, 0.32, 0.54, 0.76, 0.94], CW = [0.14, 0.32, 0.52, 0.72, 0.9], C5 = [0.16, 0.36, 0.58, 0.82], CL = [0.12, 0.26, 0.42, 0.58, 0.74, 0.9];
export const mod = (a, n) => ((a % n) + n) % n;

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw; lean (her loins, fore +), bend (how much further her back goes), twist; hy hd hr: her face's turn, nod and roll; face: her mouth and her eyes (see FACE); breath
// fN fF: the feet [x, lift, z]; tN tF toes turned out; kN kF the foot tipped (toes down)
// hN hF: her hands [x, height, z]; eN eF where the elbows go; cN cF how far shut; dN nN dF nF: the way a hand points and its palm looks (left out: on along the arm)
// sway [x, z]: how far the foot of the gown is behind her; tip [fore, side]: the gown tilted whole, degrees; hitch: how far the fore edge of it is held up; puff: how far it is blown out;
// drop: how far it is let down in on itself (a tower's stages go down one into another); up: how far she has gathered it up, the lower stages over the upper; air: how high it is off the floor, all of it (she has jumped)
// vl: the veil's middle line, [x, height] from her crown to its end (worked out by the clips; hung plumb when it is left out); vw how wide it is
// lit: the lamps behind her loops: 1 as they always are, 0 out, 3 the lowest tier's all blazing, 2 the middle one's (it is about to shoot)
// gr: the painted groom, held: { o: [x, height, z] of the middle of him, a: how far he is tipped toward where she faces (degrees), y: his own turn, t: tipped on his face }; hl: a harpoon in her near hand, [degrees up from ahead, out to the eye, how far of it is
// behind the hand]; over: how far her veil is drawn down over her face; rg: a ring in her hand ('N', 'F'); soot: she has been blown up
// bq: the bouquet, 1 in her near fist, 2 in her far; bd: the way it points, degrees up from ahead, and out to the eye; hp: harpoons on her back; two: from half her life, no gown to speak of
export const BASE = { hip: [0, 82], yaw: 32, lean: 1, bend: 3, twist: 0, hy: -6, hd: 2, hr: 0, face: 'set', eye: '', breath: 0, fN: [-2, 0, 12], fF: [24, 0, -10], tN: 10, tF: -8, kN: 0, kF: 0,
  hN: [27, 87, 30], hF: [33, 82, -4], eN: [-0.8, -0.5, 0.7], eF: [-0.7, -0.6, -0.6], cN: 0.8, cF: 0.7, dN: null, nN: null, dF: null, nF: null,
  sway: [0, 0], tip: [0, 0], hitch: 0, puff: 0, drop: 0, up: 0, air: 0, vl: null, vw: 1, bq: 1, bd: [74, 0], hp: 2, two: 0, lit: 1, gr: null, hl: null, over: 0, rg: '', soot: 0, cw: [0, 0], sl: null };
export const P = (o) => ({ ...BASE, ...o });
export const UPA = 25, FOA = 26, THI = 40, SHI = 38, AH = 8;

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean), ch = frameOf(pel.at(1, 17, 0), p.yaw + p.twist, p.lean + p.bend), hd = frameOf(ch.at(2, 27, 0), p.yaw + p.twist * 0.5 + p.hy, p.hd, [0, 0, 0], p.hr), b = p.breath * 0.6;
  const sN = ch.at(-1, 12 + b, 14.5), sF = ch.at(-1, 12 + b, -14.5), arm = (top, h, e) => { const w = [h[0], -h[1], h[2]], k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)), off: V.len(V.sub(k.end, w)) }; };
  const leg = (f, s, t, k) => { const top = pel.at(0, -4, s * 8), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s * 0.3]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + t, k) }; };
  return { p, pel, ch, hd, sN, sF, aN: arm(sN, p.hN, p.eN), aF: arm(sF, p.hF, p.eF), lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([-0.42, -0.62, 1.6]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const iron = (dv = 0, sp = 0.26) => (q, n, v) => ({ R: IRON, v: v * 0.86 + dv + glint(n, 22) * sp, cuts: CI });
const plate = (dv = 0, sp = 0.3) => (q, n, v) => ({ R: STEEL, v: v * 0.92 + dv + glint(n, 16) * sp, cuts: CS });
const linen = (dv = 0) => (q, n, v) => ({ R: GOWN, v: v + dv, cuts: CV });

// ---------------------------------------------------------------- the gown: three stages of a tower
// a stage: how high its foot and its head are (of 78, from the floor to her waist), how wide there, how many panels go round it
const STAGE = [{ y0: 56, y1: 78, r0: 29, r1: 12.5, n: 12, top: 0 }, { y0: 34, y1: 59, r0: 38.5, r1: 33, n: 14, top: 7 }, { y0: 12, y1: 37, r0: 51, r1: 44, n: 18, top: 7 }];
const NA = 108;
// where a point of it is: h its height (0 the floor, 78 her waist), g round from ahead, r out from the middle
export function gownAt(S) {
  const { p, pel } = S, w = pel.at(0, 0, 0), wh = -w[1] - p.air, K = lerp(wh / 82, 1, min(1, p.drop * 4)), yw = p.yaw * rad;
  return (h, g, r) => {
    const t = clamp(1 - h / 80), s = t ** 1.4, hh = h * (K < 1 ? 1 - (1 - K) * (h / 80) * 1.24 : K), up = p.hitch * max(0, cos(g)) ** 1.2 * t * 1.15, x = r * (1 + p.puff * t * 0.24) * cos(g), z = r * (1 + p.puff * t * 0.24) * sin(g), a = p.tip[0] * rad * s, c = p.tip[1] * rad * s;
    const X = x * cos(yw) - z * sin(yw), Z = x * sin(yw) + z * cos(yw); return [w[0] + X + p.sway[0] * s - p.lean * 0.1 * t + up * 0.24, -(hh + up + p.air) + Z * 0.12 * (0.3 + t) + X * sin(a) + Z * sin(c) * 0.6, w[2] + Z + p.sway[1] * s]; };
}
function gown(Q, S, mk) {
  const { p } = S, at0 = gownAt(S), o = { W, H, OX, OY };
  STAGE.forEach((T, k) => { const low = p.drop * [40, 17, 0][k] - p.up * [0, 17, 35][k], at = (h, g, q) => { const v = at0(h, g, q); v[1] += low; return v; }; if (k === 0 && p.drop > 0.7) return;
    const D = [], VV = 14; for (let a = 0; a <= NA; a++) { const g = (a / NA) * 2 * PI, C = []; for (let b = 0; b <= VV; b++) { const v = b / VV, y = lerp(T.y1 + T.top, T.y0, v), u = clamp((T.y1 - y) / (T.y1 - T.y0)), f = cos(g * T.n) * (0.3 + 1.1 * u); C.push(at(y, g, lerp(T.r1, T.r0, u ** (k ? 0.9 : 0.72)) + f + (T.top ? 3.4 * clamp((y - T.y1 + 6.4) / 2.6) : 0))); } D.push(C); }
    const tall = T.y1 + T.top - T.y0, cren = T.top / tall;
    sheet(Q, 'gown' + k, D, (s, l) => {
      const h = T.y1 + T.top - s.v * tall, u = clamp((T.y1 - h) / (T.y1 - T.y0)), pn = mod(s.u * T.n * 1 + 0.5, 1) - 0.5, id = floor(mod(s.u * T.n + 0.5, T.n)), wd = 2 * PI * lerp(T.r1, T.r0, u) / T.n, e = pn * wd, mud = k === 2 ? clamp((13 - h + 5 * noise(s.u * 40, h * 0.12, 3)) / 16) : 0;
      if (s.in) return { R: GOWN, v: 0, i: h > T.y1 - 1 && T.top ? 1 : 0, fix: 1 };
      const gg = s.u * 2 * PI, sx = cos(gg + p.yaw * rad), round3 = sx > 0.3 ? 0.13 + (sx > 0.62 ? 0.14 : 0) + (sx > 0.86 ? 0.13 : 0) : 0, mf = mod(s.u * T.n + 0.25, 1), mr = sin(gg + p.yaw * rad) > 0 ? mf : 0.56 - mf;
      if (T.top && h > T.y1 - 0.2) return { R: GOWN, v: (h > T.y1 + T.top - 1.7 ? 0.99 : l * 0.8 + 0.02) - round3 * 0.8 - (mr < 0.13 ? 0.42 : 0), cuts: CV };   // (a merlon: the light on its head, and its far side in the dark)
      if (T.top && h > T.y1 - 4.4) { const nail = abs(pn) < 0.1 && abs(h - T.y1 + 2.3) < 0.9; return nail ? { R: IRON, v: 0, i: 5, fix: 1 } : { R: OAK, v: l + (h > T.y1 - 1.5 ? 0.12 : h < T.y1 - 3.4 ? -0.2 : 0), cuts: CW }; }   // the hoop it hangs on
      if (h < T.y0 + 3.2) { const d = mod(s.u * T.n * 2, 1) - 0.5, x = hypot(d * wd * 0.5, h - T.y0 - 1.6); return { R: k === 2 ? GOWN : GOWN, v: l + (x < 1.1 ? -0.5 : h > T.y0 + 2.4 ? -0.22 : 0.08) - mud * 0.42 - round3 - (k < 2 ? 0.3 : 0), cuts: CV }; }   // lace along the foot
      // a loop to shoot from, every other panel, with a light behind some of them
      if (k && id % 2 === (k & 1)) { const ly = h - (T.y0 + T.y1) / 2 - 0.5, a = abs(e); if ((a < 1.05 && abs(ly) < 6) || (a < 3 && abs(ly - 0.6) < 1.05)) return p.lit === k + 1 ? { R: LAMP, v: 0, i: abs(ly) < 4 ? 5 : 4, fix: 1 } : p.lit === 1 && mod(id * 7 + k * 3, 5) < 3 ? { R: LAMP, v: 0, i: abs(ly) < 3 ? 3 : 2, fix: 1 } : { R: GOWN, v: 0, i: 0, fix: 1 }; if ((a < 2.6 && abs(ly) < 7.6) || (a < 4.6 && abs(ly - 0.6) < 2.6)) return { R: GOLD, v: l - 0.06 + (ly > 0 ? 0.1 : -0.12), cuts: CG }; }
      const se = wd / 2 - abs(e), seam = se < 0.8 ? 0.42 : se < 2.6 && mod(h + (id & 1) * 2, 4.4) < 1.2 ? -0.16 : 0, under = T.y1 - (T.top ? 4.4 : 0) - h, foot = h - T.y0 - 3.2, dark = (T.top && under < 4.2 + noise(s.u * 30, k, 2) ? 0.36 : 0) + (k < 2 && foot < 5 ? 0.26 : 0) + round3, tear = k ? min(...ARROWS.map(([ah, ag, ar]) => (abs(ah - h) > 9 ? 99 : hypot(ah - h, (mod(gg - ag + PI, 2 * PI) - PI) * ar)))) : 99;
      if (tear < 2.2) return { R: B4.sable, v: 0.1, cuts: CL }; if (tear < 4.6 + 1.6 * noise(s.u * 90, h * 0.5, 6)) return { R: B4.sable, v: l * 0.7 + 0.1, cuts: CL };   // (scorched, and split, where a bolt went in)
      const st = noise(s.u * T.n * 1.3 + k * 9, h * 0.07, 5 + k); if (st > 0.8 && k) return { R: B4.sable, v: l * 0.9 + 0.1, cuts: CL };   // (a patch where a fire-pot went home)
      return { R: GOWN, v: l * 1.02 - dark - seam - mud * 0.42 + (noise(s.u * 26, h * 0.1, 8) - 0.5) * 0.08, cuts: CV }; },
    { ...o, cast: 0.14, selfSeam: 9, cut: (u, v) => T.top && v < cren * 0.92 && mod(u * T.n + 0.25, 1) > 0.56 });
  });
  mk.waist = S.pel.at(0, 0, 0); mk.slit2 = at0(24.5, 0, 48); mk.slit1 = at0(47, 0, 37);
}
// the arrows of eleven garrisons: [stage height, round, how far out, tilt]
const ARROWS = [[24, -0.62, 48, 0.9], [47, -0.3, 36, 0.5], [30, 0.5, 47, 1.3], [66, 2.1, 20, 0.9]];
function arrows(S, add) {
  if (S.p.drop) return; const at0 = gownAt(S); ARROWS.forEach(([h, g, r, t], i) => { const low = S.p.up * (h < 34 ? 35 : h < 56 ? 17 : 0), at = (x, y, z) => { const v = at0(x, y, z); v[1] -= low; return v; }, a = at(h, g, r - 1), b = at(h + 9 * t, g + 0.06, r + 15), D = V.unit(V.sub(b, a)); add('arrow' + i, [cone(a, b, 0.9, 0.9, 0)], (q, n, v) => ({ R: OAK, v: 0, i: v > 0.45 ? 4 : 2, fix: 1 }), { eps: 0.4, noShadow: true });
    add('fletch' + i, [box(V.add(b, D, -3), [3.4, 2, 0.7], frameOf([0, 0, 0], atan2(D[2], D[0]) / rad, atan2(D[1], hypot(D[0], D[2])) / rad), 0.4)], (q, n, v) => ({ R: ROSE, v: 0, i: v > 0.45 ? 3 : 2, fix: 1 }), { eps: 0.4, noShadow: true }); });
}

// ---------------------------------------------------------------- what was under it: hoops of ash wood and tapes, and some of the hide yet
const HOOP = [[68, 17], [51, 31], [33, 42], [15, 50]];
function cage(Q, S, add) {
  const at0 = gownAt(S), at = (h, g, q) => at0(h + S.p.up * 35 * clamp((68 - h) / 53), g, q), n = 26, ring = (h, r) => Array.from({ length: n }, (_, i) => cone(at(h, i / n * 2 * PI, r), at(h, (i + 1) / n * 2 * PI, r), 1.5, 1.5, 0)); void Q;
  HOOP.forEach(([h, r], i) => add('hoop' + i, ring(h, r), (q, nn, v) => ({ R: OAK, v: v + (q[2] < 0 ? -0.2 : 0.12), cuts: CW }), { eps: 0.4, noShadow: true, flat: true }));
  const T = []; for (let i = 0; i < 8; i++) { const g = (i + 0.4) / 8 * 2 * PI; let a = at(78, g, 12); for (const [h, r] of HOOP) { const b = at(h, g, r); T.push(cone(a, b, 1, 1, 0)); a = b; } } add('tapes', T, (q, nn, v) => ({ R: OAK, v: v + (q[2] < 0 ? -0.34 : -0.12), cuts: CW }), { eps: 0.4, noShadow: true, flat: true });
}
const RAGS = [[-0.5, 0.1, 68, 40, 3], [1.75, 2.5, 66, 26, 7], [3.1, 4.1, 67, 40, 11], [2.3, 3.0, 51, 22, 5], [5.2, 5.9, 66, 40, 2]];
function rags(Q, S) {
  const at0 = gownAt(S), at = (h, g, q) => at0(h + S.p.up * 35 * clamp((68 - h) / 53), g, q); RAGS.forEach(([g0, g1, h0, h1, sd], k) => { const rOf = (h) => { for (let i = 0; i + 1 < HOOP.length; i++) if (h >= HOOP[i + 1][0]) return lerp(HOOP[i + 1][1], HOOP[i][1], (h - HOOP[i + 1][0]) / (HOOP[i][0] - HOOP[i + 1][0])); return 50; }, D = []; for (let a = 0; a <= 16; a++) { const C = []; for (let b = 0; b <= 12; b++) { const h = lerp(h0, h1, b / 12); C.push(at(h, lerp(g0, g1, a / 16), rOf(h) + 1.6 + sin(a * 1.1 + sd) * b * 0.12)); } D.push(C); }
    sheet(Q, 'rag' + k, D, (s, l) => { const burnt = clamp((s.v - 0.42 - 0.3 * noise(s.u * 5, 0, sd)) * 4); return { R: burnt > 0.55 ? B4.sable : GOWN, v: l - burnt * 0.24 - (s.in ? 0.24 : 0), cuts: burnt > 0.55 ? CL : CV }; }, { W, H, OX, OY, cast: 0.1, selfSeam: 9, cut: (u, v) => v > 0.45 + 0.55 * noise(u * 5.4, 0, sd + 3) }); });
}

// ---------------------------------------------------------------- her boots, and what is above them
function legs(S, add, G0) {
  const { p } = S; for (const [L, id, far] of [[S.lF, 'F', 1], [S.lN, 'N', 0]]) { const dv = far ? (p.two ? -0.36 : -0.24) : 0.04, f = L.fr;
    if (p.two) { const tl = V.unit(V.sub(L.kn, L.top)), q2 = V.mix(L.top, L.kn, 0.66); add('drawers' + id, [ell(V.mix(L.top, L.kn, 0.2), [12.4, 12, 12.4], S.pel, 0), cone(V.mix(L.top, L.kn, 0.2), q2, 11.8, 9.6, 4), cone(q2, V.mix(L.top, L.kn, 0.86), 7.4, 10.4, 1)], (q, n, v) => { const d = V.dot(V.sub(q, q2), tl); return abs(d) < 1.8 ? { R: ROSE, v: v + dv, cuts: C5.concat(0.95) } : { R: GOWN, v: v + dv + (d > 2 ? (mod(q[0] * 0.6 + q[2] * 0.4, 3.4) < 1.2 ? -0.2 : 0.08) : (mod(q[0] * 0.3 + q[2] * 0.6, 7) < 1.2 ? -0.12 : 0.02)), cuts: CV }; }, { selfSeam: 3 }); }
    add('leg' + id, [cone(L.top, L.kn, 9, 6.4, 0), cone(L.kn, L.an, 6.6, 5, 2)], (q, n, v) => { const d = V.dot(V.sub(q, L.kn), V.unit(V.sub(L.an, L.kn))); return d > -8 ? (mod(d, 7) < 3.4 ? { R: ROSE, v: v + dv, cuts: C5.concat(0.95) } : { R: HOSE, v: v + dv, cuts: C5 }) : { R: GOWN, v: v + dv, cuts: CV }; }, p.two ? {} : { keep: (x, y) => y > -(13 + p.hitch * 0.9 + p.up * 42 + p.air) });
    if (p.drop > 0.5) G0.pop();
    add('boot' + id, [cone(V.mix(L.kn, L.an, 0.62), f.at(0, 1), 7.4, 6.4, 0), ell(f.at(1, -2), [7.4, 5.8, 6], f, 2), ell(f.at(9, -3.6), [7.6, 4.6, 6], f, 3), box(f.at(5, -6.6), [11, 1.6, 5.6], f, 0.8, 0)], (q, n, v) => { const [a, u] = f.inv(q); if (u < -5.6) return { R: IRON, v: 0, i: mod(a, 3) < 1.4 ? 4 : 1, fix: 1 }; if (abs(mod(u, 5) - 2.5) < 0.8 && a > 3 && u > 0) return { R: HOSE, v: 0, i: 3, fix: 1 }; return { R: BOOT, v: v + dv + 0.08 + glint(n, 12) * 0.24, cuts: CW }; }); }
  void p;
}

// ---------------------------------------------------------------- her body: a breastplate over the gown's bodice, a sash, a ruff
function body(S, add, mk) {
  const { ch, pel } = S, c = (f, u, r = 0) => ch.at(f, u, r), b = S.p.breath * 0.4;
  add('waist', [cone(pel.at(0, -3), ch.at(0, 2), 12.6, 10.6, 0), ell(pel.at(0, -5), [14.4, 5, 15], pel, 4)], (q, n, v) => { const [, u, r] = pel.inv(q); if (u > -1.4 && u < 5.4) return { R: ROSE, v: v + 0.04 + (mod(u + r * 0.1, 2.6) < 0.8 ? -0.2 : 0), cuts: C5.concat(0.96) }; return { R: GOWN, v: v - 0.04 + (mod(atan2(r, 8) * 9, 1) < 0.2 ? -0.16 : 0), cuts: CV }; }, { selfSeam: 4 });
  add('plate', [ell(c(0.5, 9), [11.6 + b, 10.6, 13.4], ch, 0), cone(c(6.2, 9.6, -5.4), c(6.2, 9.6, 5.4), 7 + b, 7 + b, 5), cone(c(-1, 0), c(0, 7), 10.4, 12, 4)], (q, n, v) => { const [f, u, r] = ch.inv(q), m = plate(0.02, 0.4)(q, n, v);
    if (abs(r) < 0.9 && f > 0) return { ...m, d: 1 }; if (abs(abs(r) - 10.6 + (u - 9) * 0.16) < 0.9 && f > 0) return { R: GOLD, v, cuts: CG }; const e = u - 15.4 - 0.05 * r * r; if (f > 0 && abs(e) < 1.2) return { R: GOLD, v: v + 0.06, cuts: CG }; if (f > 0 && u < 1.6 && u > -0.4) return { R: GOLD, v, cuts: CG }; if (f > 0 && e > 1.2) return { R: SKIN, v: v + 0.06, cuts: C5.concat(0.97) }; return m; }, { selfSeam: 4 });
  // a rose, where a man would have a medal
  add('rose', [ell(c(12.6, 13.6, 7.4), [2.8, 3.4, 3.4], ch, 0)], (q, n, v) => { const [, u, r] = V.sub(ch.inv(q), [0, 13.6, 7.4]), a = atan2(u, r), d = hypot(u, r); return { R: ROSE, v: v + 0.1 + (abs(mod(d - a * 0.4, 1.9) - 0.9) < 0.4 ? -0.34 : 0.1), cuts: C5.concat(0.96) }; }, { eps: 0.35 });
  // the collar, stood up like a wall
  { const nk = c(0.6, 21.4), O = []; for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI, q = V.add(V.add(nk, ch.F, 7.4 * cos(a)), ch.N, 7.4 * sin(a)); if (cos(a) > 0.72) continue; O.push(cone(q, V.add(V.add(q, ch.U, i & 1 ? 6.6 : 3.4), V.unit(V.sub(q, nk)), 2.4), 1.7, 1.4, 1.2)); } add('collar', O, linen(0.06), { eps: 0.5 }); }
  add('neck', [cone(c(0.6, 15), S.hd.at(-1.4, -4), 5.6, 4.8, 0)], (q, n, v) => ({ R: SKIN, v: v - 0.08, cuts: C5.concat(0.97) }), { cast: 0.24 });
  mk.chest = c(8, 9); mk.neck = c(0, 21);
}
// an arm: a great slashed puff at the shoulder, the lower sleeve tight, a long glove with an iron cuff to it
function arm(S, A, id, far, add, mk) {
  const { p, ch } = S, dv = far ? -0.12 : 0.03, up = V.unit(V.sub(A.el, A.top)), pf = frameOf(V.add(A.top, up, 5), 0, 0), D = p['d' + id] ? V.unit([p['d' + id][0], -p['d' + id][1], p['d' + id][2] || 0]) : A.d, Q = p['n' + id] ? V.unit([p['n' + id][0], -p['n' + id][1], p['n' + id][2] || 0]) : V.unit(V.cross(D, V.unit(V.cross([0, 0, 1], D)))), N = V.unit(V.sub(Q, V.mul(D, V.dot(Q, D))));
  add('sleeve' + id, [cone(V.add(A.top, up, 6), A.el, 7, 5, 0), cone(A.el, V.mix(A.el, A.wr, 0.5), 5.2, 4.8, 1)], linen(dv - 0.02));
  add('puff' + id, [ell(pf.o, [10.6, 10, 10.2], ch, 0)], (q, n, v) => { const d = V.sub(q, pf.o), a = V.dot(d, up), w = mod(atan2(V.dot(d, ch.N), V.dot(d, ch.F)) * 5 / PI + 0.3, 1); return w < 0.24 && abs(a) < 7.4 ? { R: ROSE, v: v + dv, cuts: C5.concat(0.96) } : { R: GOWN, v: v + dv + (w < 0.32 || w > 0.93 ? -0.16 : 0.04), cuts: CV }; }, { eps: 0.6 });
  add('band' + id, [cone(V.add(A.top, up, 13), V.add(A.top, up, 16.6), 7.6, 7.2, 0)], (q, n, v) => ({ R: ROSE, v: v + dv, cuts: C5.concat(0.96) }), { eps: 0.5 });
  { const a = V.mix(A.el, A.wr, 0.4), dd = (q) => V.dot(V.sub(q, a), A.d); add('cuff' + id, [cone(a, V.mix(A.el, A.wr, 0.9), 6.4, 4.6, 0)], (q, n, v) => { const t = dd(q); return t < 0.4 ? { R: GOLD, v: v + dv, cuts: CG } : { ...plate(dv + 0.02, 0.4)(q, n, v), d: abs(mod(t, 4.6) - 2.3) < 0.5 ? -1 : 0 }; }, { keep: (x, y, z) => dd([x, y, z]) > -1.4, eps: 0.5 }); }
  const c = p['c' + id]; add('hand' + id, hand(A.wr, D, N, c, 0.78, { thin: 1 }), (q, n, v) => ({ R: far ? SKIN : GLOVE, v: v + dv + 0.08, cuts: far ? C5.concat(0.97) : CV }), { eps: 0.4, selfSeam: 1.4 });
  const X = V.unit(V.cross(D, N)), pt = (d, s, n) => V.add(V.add(V.add(A.wr, D, d * 0.78), X, s * 0.78), N, n * 0.78); (mk.cuts ||= []).push(...[-3, 0, 3].map((s) => { const b = pt(8, s, -1), a1 = (12 + 76 * c) * rad, a2 = (22 + 165 * c) * rad, d1 = V.add(V.mul(D, cos(a1)), N, sin(a1)), d2 = V.add(V.mul(D, cos(a2)), N, sin(a2)), m = V.add(b, d1, 6), e = V.add(m, d2, 4.4); return Object.assign([b, m, e], { far }); }));
  mk['hand' + id] = V.add(A.wr, D, 8);
}
// ---------------------------------------------------------------- the bouquet: five maces, and some roses, and a bow
export function bouquet(S, add, mk) {
  const { p } = S; if (!p.bq) return; const o = mk[p.bq === 1 ? 'handN' : 'handF'], a = p.bd[0] * rad, z = (p.bd[1] || 0) * rad, D = V.unit([cos(a) * cos(z), -sin(a) * cos(z), sin(z)]), Z0 = V.unit(V.sub([0, 0, 1], V.mul(D, D[2]))), X = V.unit(V.cross(D, Z0)), at = (d, x = 0, y = 0) => V.add(V.add(V.add(o, D, d), X, x), Z0, y), fr = { F: D, U: X, N: Z0 };
  const HEADS = [[29, 0, 9], [31, -15, 1], [29, 15, 2], [43, -8.6, -4], [42, 9.4, -3]];
  add('stems', HEADS.map(([d, x, y]) => cone(at(-2, x * 0.1, y * 0.1), at(d, x, y), 1.5, 1.5, 0)), (q, n, v) => ({ R: OAK, v: v + 0.06, cuts: CW }), { eps: 0.4 });
  // (the ends of them under her fist: five in a tight bundle, green and brown by turns, no two alike in length)
  [[-4.8, -13], [-2.4, -16], [0, -14], [2.4, -17], [4.8, -14]].forEach(([x, d], i) => add('stalk' + i, [cone(at(-1, x * 0.7, 0), at(d, x, (i & 1) * 0.4), 1.25, 1.15, 0)], (q, n, v) => { const u = V.dot(V.sub(q, o), D); return u < d + 0.6 ? { R: OAK, v: 0.8, cuts: CW } : { R: i & 1 ? OAK : EN.grass, v: (i & 1 ? 0.24 : 0.3) + v * 0.3, cuts: CW }; }, { eps: 0.3 }));
  add('leaves', [[17, -14, 3], [17, 14, 4], [15, 0, 9], [33, -12, -2], [33, 13, 0]].map(([d, x, y]) => ell(at(d, x, y), [5.4, 3.2, 2.2], frameOf([0, 0, 0], 0, -p.bd[0] + x * 3), 0)), (q, n, v) => ({ R: B2.liquor, v: v * 0.8, cuts: [0.2, 0.44, 0.7] }), { eps: 0.4 });
  HEADS.forEach(([d, x, y], i) => { const c = at(d, x, y), O = [ell(c, [6.2, 6.2, 6.2], fr, 0)]; for (const [f, u, r] of [[1, 0, 0], [0.2, 1, 0], [0.2, -1, 0], [0.1, 0, 1], [0.7, 0.7, 0.3], [0.7, -0.7, 0.3], [-0.6, 0.6, 0.5], [-0.6, -0.6, 0.5], [0.6, 0, 0.8]]) { const e = V.unit(V.add(V.add(V.mul(D, f), X, u), Z0, r)); O.push(cone(V.add(c, e, 5), V.add(c, e, 10.4), 2.1, 0.5, 0)); } add('mace' + i, O, iron(i > 2 ? 0.06 : 0.2, 0.8), { eps: 0.4, selfSeam: 1.6 }); });
  add('roses', [[20, -8, 9], [20, 8, 9], [37, 0, 5], [22, 19, 1], [22, -19, 0]].map(([d, x, y]) => ell(at(d, x, y), [3.9, 3.9, 3.9], fr, 0)), (q, n, v) => { const e = V.sub(q, o), u = V.dot(e, D), x = V.dot(e, X); return { R: ROSE, v: v + 0.06 + (abs(mod(hypot(mod(u, 7) - 3.5, mod(x, 7) - 3.5) * 1.1, 2) - 1) < 0.4 ? -0.24 : 0.06), cuts: C5.concat(0.94) }; }, { eps: 0.4, selfSeam: 1.6 });
  // the ribbon round them, a bow, and two ends that hang
  add('ribbon', [cone(at(8), at(12), 4.2, 4.8, 0)], (q, n, v) => ({ R: SILK, v: v + 0.1, cuts: C5.concat(0.94) }), { eps: 0.4 });
  add('bow', [ell(at(10.4, -4.4, 5.4), [2.4, 4, 1.4], fr, 0), ell(at(10.4, 4.4, 5.4), [2.4, 4, 1.4], fr, 0), ell(at(10.4, 0, 6.4), [1.8, 1.6, 1.4], fr, 0), cone(at(9, -1, 6), V.add(at(9, -4, 7), [0, 1, 0], 15), 1.1, 1.6, 0), cone(at(9, 1, 6), V.add(at(9, 1, 7), [0, 1, 0], 10), 1.1, 1.6, 0)], (q, n, v) => ({ R: SILK, v: v + 0.16, cuts: C5.concat(0.94) }), { eps: 0.4, selfSeam: 1 });
  mk.bq = at(34); mk.bqTip = at(52);
}
// a harpoon in her near hand, and what is tied to it
function inHand(S, add, mk) {
  const { p } = S; if (!p.hl) return; const [a0, z0 = 0, back = 34] = p.hl, a = a0 * rad, z = z0 * rad, D = V.unit([cos(a) * cos(z), -sin(a) * cos(z), sin(z)]), o = mk.handN, A = V.add(o, D, -back), B = V.add(o, D, 84 - back), X = V.unit(V.cross(D, [0, 0, 1]));
  add('spear', [cone(A, B, 1.8, 1.8, 0)], (q, n, v) => { const d = V.dot(V.sub(q, A), D); return { R: d < 3 || abs(d - 8) < 1.4 ? IRON : OAK, v: v + 0.1, cuts: d < 3 || abs(d - 8) < 1.4 ? CI : CW }; }, { eps: 0.4 }); add('spearhead', [cone(B, V.add(B, D, 19), 3.6, 0.5, 0), cone(V.add(B, D, 8), V.add(V.add(B, D, -4), X, 7), 1.8, 0.5, 0), cone(V.add(B, D, 8), V.add(V.add(B, D, -4), X, -7), 1.8, 0.5, 0)], iron(0.24, 0.8), { eps: 0.4 }); mk.hpTip = V.add(B, D, 19); mk.hpEnd = A;
}
// one of her stockings, with a stone in the toe of it: sl [degrees round, how high its end is over the hand, how long, 1: it goes round at her side and not over her head]
function stocking(S, add, mk) {
  const { p } = S; if (!p.sl) return; const [a0, up, len, side] = p.sl, a = a0 * rad, o = mk.handN, E = V.add(o, side ? [cos(a) * len, -sin(a) * len, 4] : [cos(a) * len, -up, sin(a) * len * 0.8]), M = V.add(V.mix(o, E, 0.5), [0, up > 0 ? 4 : 3, 0]), n = 7, O = [], at = (t) => V.add(V.add(V.mul(o, (1 - t) ** 2), M, 2 * t * (1 - t)), E, t * t); for (let i = 0; i < n; i++) O.push(cone(at(i / n), at((i + 1) / n), 2 + i * 0.16, 2.1 + i * 0.16, 0.6)); O.push(ell(E, [8, 7.4, 7.6], frameOf([0, 0, 0], 0, 0), 2));
  add('stocking', O, (q, nn, v) => { const d = V.len(V.sub(q, o)); return mod(d, 6.4) < 3.2 ? { R: ROSE, v: v + 0.06, cuts: C5.concat(0.95) } : { R: HOSE, v: v + 0.06, cuts: C5 }; }, { eps: 0.4 }); mk.slEnd = E;
}
// the painted groom: a board as they put up at a fair, with a hole to put your face through. Nobody has. t: [across, up] of a spot on him, from the middle of his foot
export const GRW = 19, GRH = 92;
export function groomSkin(x, y, v, back) {
  const X = abs(x), hole = hypot(x, (y - 69) * 0.92), K = FK.black, B = EN.glass;
  if (back) return X > 15 || y < 4 || y > 88 || abs(y - 22) < 3 || abs(y - 58) < 3 ? { R: OAK, v: v + 0.12, cuts: CW } : { R: OAK, v: v - 0.1 - (mod(x + 3, 9) < 1 ? 0.24 : 0), cuts: CW };
  if (hole < 10.6) return { R: OAK, v: v - 0.02, cuts: CW };
  if (y > 78) { if (y < 81) return { R: ROSE, v: v + 0.1, cuts: C5.concat(0.95) }; return { R: K, v: v + 0.16 - (x > 6 ? 0.12 : 0), cuts: [0.2, 0.42, 0.66, 0.9] }; }   // his hat
  if (y > 58) { if (hole < 13.2 && y > 66) return { R: K, v: v - 0.1, cuts: [0.2, 0.42, 0.66, 0.9] }; if (y < 63 && X < 13) return { R: GOWN, v: v + 0.1 - (mod(x + 1, 4) < 1.2 ? 0.3 : 0), cuts: CV }; return { R: B, v: v - 0.2, cuts: C5.concat(0.94) }; }   // a ruff; and a painted sky behind him
  if (y < 6) return { R: B2.liquor, v: v * 0.8, cuts: [0.2, 0.44, 0.7] }; if (y < 28) { if (X < 1.2) return { R: B, v: v - 0.2, cuts: C5.concat(0.94) }; if (X < 9) return y < 11 ? { R: K, v: v + 0.1, cuts: [0.2, 0.42, 0.66, 0.9] } : { R: HOSE, v: v - (X > 6.4 ? 0.2 : 0), cuts: C5 }; return { R: B, v: v - 0.2, cuts: C5.concat(0.94) }; }
  if (X < 14.4 - (y > 40 ? 0 : (40 - y) * 0.16)) { if (X < 1 && mod(y, 5) < 2.4) return { R: GOLD, v: v + 0.1, cuts: CG }; if (X > 9.4 && X < 10.6 && y < 54) return { R: ROSE, v: v - 0.3, cuts: C5.concat(0.95) }; if (hypot(x - 5, y - 50) < 2.6) return { R: ROSE, v: v + 0.12, cuts: C5.concat(0.95) }; if (abs(y - 35) < 3 && X < 5) return { R: B4.velSkin, v: v + 0.06, cuts: C5.concat(0.97) }; return { R: ROSE, v: v - 0.12, cuts: C5.concat(0.95) }; }
  return { R: B, v: v - 0.2, cuts: C5.concat(0.94) };
}
export function groomAt(add, o, a, yw, tl = 0, name = 'groom') {
  const f0 = frameOf([0, 0, 0], yw, tl), c0 = cos(a * rad), s0 = sin(a * rad), up = V.add(V.mul(f0.U, c0), f0.N, -s0), F = f0.F, N = V.add(V.mul(f0.N, c0), f0.U, s0), at = (x, y, z = 0) => V.add(V.add(V.add(o, N, x), up, y - GRH / 2), F, z), sk = (q) => { const d = V.sub(q, o); return [V.dot(d, N), V.dot(d, up) + GRH / 2, V.dot(d, F)]; }, flip = 1;
  const top = (x) => (abs(x) < 13 ? GRH : GRH - 13), inside = (x, y) => abs(x) < GRW && y > 0 && y < top(x) && hypot(x, (y - 69) * 0.92) > 8.2;
  add(name, [box(at(0, GRH / 2), [2, GRH / 2, GRW], { F, U: up, N }, 0.4, 0)], (q, n, v) => { const [x, y, z] = sk(q), f = V.dot(n, F); return abs(f) < 0.6 ? { R: OAK, v: v + 0.1, cuts: CW } : groomSkin(x * flip, y, v, f < 0); }, { eps: 0.4, keep: (x, y, z) => { const [a1, b1] = sk([x, y, z]); return inside(a1, b1); }, through: true });
  add(name + 'foot', [cone(at(-13, 1, 0), at(-13, 1, -9), 1.6, 1.4, 0), cone(at(13, 1, 0), at(13, 1, -9), 1.6, 1.4, 0)], (q, n, v) => ({ R: OAK, v, cuts: CW }), { eps: 0.4 }); return { at };
}
// the harpoons on her back, under the veil
function quiver(S, add) { if (!S.p.hp) return; const c = (f, u, r) => S.ch.at(f, u, r); for (let i = 0; i < S.p.hp; i++) { const r = -4 + i * 6, a = c(-9, -14, r * 0.6), b = c(-27 - i * 13, 38 - i * 5, r), D = V.unit(V.sub(b, a)), X = V.unit(V.cross(D, [0, 0, 1])); add('shaft' + i, [cone(a, b, 1.7, 1.7, 0)], (q, n, v) => ({ R: OAK, v: v + 0.1, cuts: CW }), { eps: 0.4 }); add('barb' + i, [cone(b, V.add(b, D, 17), 3.4, 0.5, 0), cone(V.add(b, D, 7), V.add(V.add(b, D, -4), X, 6.6), 1.7, 0.5, 0), cone(V.add(b, D, 7), V.add(V.add(b, D, -4), X, -6.6), 1.7, 0.5, 0)], iron(0.24, 0.8), { eps: 0.4 }); } }

// ---------------------------------------------------------------- the veil: a sheet down a line of points, wrapped about her shoulders
export const VN = 14;
export const plumb = (S, tail = 84) => { const a = S.hd.at(-9, 13), h = -a[1], g = gownAt(S), b = S.pel.at(-17, 6, 0), e = g(8, PI, 56), m = g(34, PI, 47), n = g(58, PI, 37), L = [[a[0], h], [a[0] - 9, h - 9], [a[0] - 14, h - 26], [b[0] - 3, -b[1] + 14], [b[0] - 5, -b[1] - 4], [n[0], -n[1]], [m[0], -m[1]], [e[0], 9], [e[0] - 9, 2.5]]; for (let i = 1; i < 6; i++) L.push([e[0] - 9 - i * tail / 5, 2]); return L; };
const spl = (P, t) => { const n = P.length - 1, i = clamp(floor(t), 0, n - 1), k = t - i, g = (j) => P[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k)); };
function veil(Q, S, mk) {
  const { p, hd, ch } = S, L = p.vl || plumb(S), UU = 30, VV = 60, D = [], nz = hd.N, yw = ch.N, tk = clamp((p.yaw - 32) / 58) * PI / 2, ck = cos(tk), sk = sin(tk);
  for (let a = 0; a <= UU; a++) { const u = a / UU * 2 - 1, C = []; for (let b = 0; b <= VV; b++) { const v = b / VV, q = spl(L, v * (L.length - 1)), wd = (9.4 + 12 * min(1, v * 4.4) + 34 * clamp((v - 0.2) / 0.4)) * p.vw * (v > 0.6 ? 1 - (v - 0.6) * 0.9 : 1), N = V.unit(V.mix(nz, yw, min(1, v * 4))), f = (1.2 + 2.2 * min(1, v * 2)) * sin(u * 8 + v * 1.4) * min(1, v * 4);
      const q2 = spl(L, min(L.length - 1.001, v * (L.length - 1) + 0.06)), q1 = spl(L, max(0, v * (L.length - 1) - 0.06)), tx = q2[0] - q1[0], ty = q2[1] - q1[1], tl = hypot(tx, ty) || 1, n2 = [-ty / tl, tx / tl], g = u * 1.12, wr = (1 - cos(g)) * wd * 1.05, lie = max(clamp((9 - q[1]) / 6) * clamp(-tx / tl * 1.6 - 0.2), clamp((19 - q[1]) / 7) * (q[3] || 0));
      const up = [q[0] + n2[0] * wr * ck + (N[0] * ck - sk) * sin(g) * wd + f * 0.7, -(q[1] + n2[1] * wr) + N[1] * sin(g) * wd, sin(g) * wd * 1.02 * ck + wr * sk + (q[2] || 0)], dn = [q[0] + f, -(q[1] * 0.72 * (0.45 + 0.55 * (1 - abs(u))) * (q[3] || 0) + 0.6 + (1 - u) * 3.6 * (1.5 - v * 0.9) + 1.5 * (1 + sin(v * 34 + u * 2.6))), u * wd]; C.push(V.mix(up, dn, lie)); } D.push(C); }
  sheet(Q, 'veil', D, (s, l) => { const u = abs(s.u * 2 - 1), ed = min((1 - u) * 26, (1 - s.v) * 150), x = s.v * 150, w = sin((s.u * 2 - 1) * 8 + s.v * 1.4), fd = mod(s.u * 5.2 + 0.24 * sin(s.v * 5.2 + s.u * 3), 1); const dirt = clamp((s.v - 0.72) * 2.2) * 0.3;
    if (S.p.soot && s.v > 0.9 - 0.05 * sin(s.u * 21)) return { R: B4.sable, v: l * 0.7, cuts: CL };   // (burnt at the end of it)
    if (ed < 1.3) return { R: s.in && S.p.two ? STEEL : VEIL, v: s.in ? (S.p.two ? 0.5 : 0.36) : l + 0.12 - dirt, cuts: CS }; if (ed < 4.6) { const g = hypot(mod(x, 5) - 2.5, ed - 1.4); return { R: s.in && S.p.two ? STEEL : VEIL, v: s.in ? (S.p.two ? 0.4 : 0.24) : l + (g < 2 ? 0.1 : -0.34) - dirt, cuts: CS }; }
    if (s.in) return { R: S.p.two ? STEEL : VEIL, v: S.p.two ? 0.3 + l * 0.16 - (fd < 0.2 ? 0.14 : 0) : max(0.24, l * 0.7) - (fd < 0.16 ? 0.12 : 0), cuts: CS };
    return { R: VEIL, v: l * 0.9 + 0.06 + (w > 0.8 ? 0.06 : 0) - (fd < 0.16 ? 0.3 : fd < 0.34 ? 0.13 : 0) * clamp(s.v * 9) - dirt + (s.in ? -0.46 : 0), cuts: CS }; }, { W, H, OX, OY, cast: 0.1, selfSeam: 5, flip: 1 });
  mk.veil = L;
}

// drawn down over her face, at the last: from the crown, over the brow and the end of the nose, and plumb from the lips to her breast. It is thin stuff: what is under it is seen through it. Set by hand, over the head that has been
// stamped: V is the veil's ramp; the folds hang from what holds it out (the crown, the brow, the nose, the chin); a row of holes and a scalloped edge along the foot of it
const VLL = (j) => (j < 1 ? 5 : j < 3 ? 4 : j < 15 ? 3 : j < 20 ? 4 : max(1, 4 - round((j - 20) * 0.24))), VLR = (j) => (j < 9 ? 21 : j < 11 ? 22 : j < 13 ? 23 : 24 + (j > 24 ? 1 : 0));
function faceVeil(L, k, x, y, dx, F) {
  const n = round(1 + k * 36), SC = [2, 1, 0, 0, 1, 2], put = (i, j, d, c) => { const X = x + i + d, Y = y + 1 + j; if (X >= 0 && Y >= 0 && X < L.w && Y < L.h) L.d[Y * L.w + X] = num(c); };
  for (let j = 0; j < n; j++) { const a = VLL(j), b = VLR(j), d = dx(min(j, 21)); for (let i = a; i <= b; i++) {
    const u = (i - a) / (b - a), hem = n - 1 - j - (2 - SC[(i + 60) % 6]) - (n > 30 ? round(2 * (1 - u)) : 0); if (hem < 0) continue;
    // the cloth: four folds from the crown to the hem, each a dark line with a lit one before it, whatever lies under them
    const w = b - a, g = [0.14, 0.36, 0.6, 0.86].map((q) => a + q * w), q = g.findIndex((v) => abs(i - v) < 0.5), r = g.findIndex((v) => abs(i - 1 - v) < 0.5); let c = VEIL[u < 0.3 ? 2 : 3];
    // what is under it, a step down: her face mauve, her hair and the lash of a shut eye through it, her lips a little darker. Below the chin nothing but cloth
    const o = (F.G[j + 1] || [])[i] || '.', skin = j < 19 && /[asmlLhkPQTNwieMR]/.test(o); if (j < 19 && /[1234]/.test(o)) c = VEIL[1]; if (skin) c = /[as]/.test(o) ? SKIN[2] : /[lLh]/.test(o) ? SKIN[4] : SKIN[3]; if (skin && /[MR]/.test(o)) c = ROSE[2]; if (skin && /[PQ]/.test(o)) c = SKIN[3]; if (j < 19 && /[Kr]/.test(o)) c = /K/.test(o) ? VEIL[0] : SKIN[2];
    if (q >= 0 && !(skin && /[KMR]/.test(o)) && !/K/.test(o)) c = VEIL[skin || u < 0.4 ? 1 : 2]; else if (r >= 0 && !/[KMR]/.test(skin || /K/.test(o) ? o : '.')) c = VEIL[skin && r < 2 ? 3 : 4];
    if (i === b) c = VEIL[4]; if (hem < 1) c = VEIL[4]; else if (hem < 2) c = VEIL[1]; else if (hem < 3) c = VEIL[3]; put(i, j, d, c); } }
}

// ---------------------------------------------------------------- her face, set by hand in Straker's columns at her own size: the brow over, the eye deep under it, the nose out of the outline, the
// mouth two below. What makes her herself is what is on it: a dark head of hair dragged back under the crown, rouge, and black that has run.
// a s m l L h skin; 1..4 hair; r brow; K the black about her eyes, k where it has run; w i e the eye; P Q rouge; M R her lips, N the dark of her mouth, T teeth
const FACE0 = `
.......1222221..........
.....12233332221........
....1233443322211.......
...12344332211sslll.....
...1234332211smmlllL....
..12343322sasmmmllLLL...
..1234321asmmmllllLLL...
..123321asmmrrmmmmlLL...
..12321asmmrrrrrmrrrl...
..12321asmmmKKKKKmlLL...
..1221ssasmKKwwieKmlL...
..1221smasmmKwwieKmlLL..
..1221ssasmmkKKKkmmllLL.
..12321saasmmkmkmmmlmLLL
..12321asmPPmkmkmmmmssL.
...1221asmPQPkmkmmmsas..
...12321asPPPkmmmMMMs...
....1221asmmmkmMRRMM....
....1221.asmmmmmMMMs....
.....121.aassmmmmmms....
......1..aaassmmmmll....
.........saaassmmml.....
.........ssmaaaasa......
.........smmmsaa........`.trim().split('\n');
const EYES = { '': null, shut: ['KKKKKm', 'mmmmmm', 'KmmmKm', 'kKKKkm'], wide: ['KKKKKm', 'KwwwwK', 'KwweeK', 'kKwwKm'], glad: ['mKKKmm', 'KmmmKm', 'mmmmmm', 'kPPPkm'], down: ['mmmmmm', 'KKKKKK', 'mKwieK', 'kKKKkm'] };   // at column 12, row 9
const MOUTHS = { set: null, shout: ['MMMMM', 'NTTTM', 'NNNNM', 'MRRRM'], gasp: ['mMMMm', 'MNNNM', 'MNNNM', 'mMRMm'], glad: ['mmmmM', 'MTTTM', 'mMRMm', 'mmmmm'], sad: ['mMMMm', 'MRRMM', 'Mmmms', 'mmmmm'], kiss: ['mmmMM', 'mmMRR', 'mmmMM', 'mmmms'] };   // at column 15, row 16
export const CROWN = [
  '.yy..yy..yyo.oo..oo.',
  '.yg..gg..ggo.oo..oo.',
  '.ggggggggggooooooo..',
  '.gkggkkggkkgokkoko..',
  '.gkggkkggkkgokkoko..',
  '.ggggggggggooooooo..',
  '..bBwbBwBbwBbwBb....',
  '.BwBbBwbBwbBwbBwB...'];
const FC = { a: SKIN[1], s: SKIN[2], m: SKIN[3], l: SKIN[4], L: SKIN[5], h: SKIN[5], 1: HAIR[0], 2: HAIR[2], 3: HAIR[3], 4: HAIR[4], r: HAIR[1], K: HAIR[0], k: B4.velHair[1], w: PAL.HERO.steel[4], i: EN.glass[3], e: HAIR[0], P: ROSE[4], Q: ROSE[4], M: ROSE[2], R: ROSE[4], N: HAIR[0], T: HOSE[4], y: GOLD[4], g: GOLD[3], o: GOLD[2], O: GOLD[1], b: GOWN[5], B: B2.liquor[3] };
FC.k = SKIN[1]; const CRF = { ...FC, k: GOLD[0], w: GOWN[6], b: GOWN[5], B: B2.liquor[2], y: GOLD[5] };
const HOLD = (n) => (n > 12 ? 'down' : n < -12 ? 'up' : 'level');
export function faceOf(eye, mouth, hold = 'level') {
  const G = FACE0.map((l) => [...l.padEnd(24, '.')]), lay = (M, x, y) => M && M.forEach((l, j) => [...l].forEach((c, i) => { G[y + j][x + i] = c; })); lay(EYES[eye], 12, 9); lay(MOUTHS[mouth], 15, 16);
  if (hold === 'level') return { G, dx: () => 0, cr: [0, 0] };
  const d = hold === 'down' ? 1 : -1, R = G.filter((_, j) => j !== (d > 0 ? 19 : 4)); return { G: R, dx: (j) => round(d * (11 - j) * 0.24), cr: [d * 2, d > 0 ? 1 : 0] };
}
export const stamp = (L, x, y, M, K, ok) => M.forEach((l, j) => [...l].forEach((c, i) => { if (c === '.') return; const X = round(x) + i, Y = round(y) + j; if (X >= 0 && Y >= 0 && X < L.w && Y < L.h && (!ok || ok(X, Y))) L.d[Y * L.w + X] = num(K[c] || '#ff00ff'); }));
const headAt = (S, mk) => (L, Q) => {
  const { hd, p } = S, F = faceOf(p.eye, p.face, HOLD(p.hd)), o = hd.at(0, 4), x = round(o[0]) + OX - 11, y = round(o[1]) + OY - 11, z = o[2], ok = (X, Y) => { const k = Y * W + X, g = Q.groups[Q.g[k]]; return !Q.g[k] || (g && /^(veil|hair|neck|collar|gown0)/.test(g.name)) || Q.z[k] < z + 7; };
  F.G.forEach((l, j) => stamp(L, x + F.dx(j), y + j + (HOLD(p.hd) === 'down' ? 1 : 0), [l.join('')], FC, ok)); if (p.over) faceVeil(L, p.over, x, y + (HOLD(p.hd) === 'down' ? 1 : 0), F.dx, F); const c = [x + 3 + (HOLD(p.hd) === 'level' ? 0 : F.dx(0)) + p.cw[0], y - 6 + (HOLD(p.hd) === 'down' ? 1 : 0) + p.cw[1]]; stamp(L, c[0], c[1], CROWN, CRF, ok); mk.crownAt = c;
};

// ---------------------------------------------------------------- painted
const STEP = stepUp([GOWN, VEIL, GOLD, IRON, ROSE, OAK, SKIN]), TRAIL = [STEEL[3], STEEL[4], STEEL[5], STEEL[6]];
// (four streaks, each its own length, none of them thicker than two pixels, in iron and not in white; the way w across is how far apart the points of it are)
const STREAK = [[-0.5, 0.42, 1, 1], [-0.16, 0.1, 0.94, 2], [0.18, 0.3, 1, 2], [0.5, 0.56, 0.9, 1]];
function sweep(L, P, w, T, over) {
  const n = P.length - 1; STREAK.forEach(([o, a, b, th], m) => { const N = 420; for (let i = 0; i <= N; i++) { const k = i / N, t = a + (b - a) * k, q = spl(P, t * n), q2 = spl(P, min(1, t + 0.01) * n), q1 = spl(P, max(0, t - 0.01) * n), tx = q2[0] - q1[0], ty = q2[1] - q1[1], l = hypot(tx, ty) || 1, c = T[k < 0.4 ? 0 : k < 0.72 ? 1 : 2 + (m & 1)], h = k > 0.36 && k < 0.95 ? th : 1, X0 = floor(q[0] - ty / l * o * w) + OX, Y0 = floor(-(q[1] + tx / l * o * w)) + OY;
    for (let d = 0; d < h; d++) { const X = X0 + (abs(ty) > abs(tx) ? d : 0), Y = Y0 + (abs(ty) > abs(tx) ? 0 : d), z = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= OY || (!over && L.d[z])) continue; L.d[z] = num(c); } } });
}
export const cutHand = (L, Q, C) => { for (const c of C) { const R = c.far ? SKIN : GLOVE; for (let i = 0; i + 1 < c.length; i++) { const [a, b] = [c[i], c[i + 1]], n = max(1, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]))); for (let j = 0; j <= n; j++) { const t = j / n, x = floor(lerp(a[0], b[0], t)) + OX, y = floor(lerp(a[1], b[1], t)) + OY, k = y * W + x; if (x > 0 && y > 0 && x < W && y < H && Q.g[k] && /^hand/.test(Q.groups[Q.g[k]].name) && Q.z[k] < lerp(a[2], b[2], t) + 4) L.d[k] = num(R[1]); } } } };
export const tipOf = (p) => { const { mk } = bride(p); return mk; };
export function bride(p) {
  const S = solve(p), G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.5, ao: 0.44, cast: 0.16, ...o });
  legs(S, add, G); body(S, add, mk); arm(S, S.aF, 'F', 1, add, mk); arm(S, S.aN, 'N', 0, add, mk); bouquet(S, add, mk); quiver(S, add); inHand(S, add, mk); stocking(S, add, mk); if (p.two) cage(null, S, add); else arrows(S, add); if (p.gr) groomAt(add, [p.gr.o[0], -p.gr.o[1], p.gr.o[2]], p.gr.a || 0, p.gr.y ?? 40, p.gr.t || 0);
  if (p.rg) { const w = mk['hand' + p.rg], O = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, b = (i + 1) / 12 * 2 * PI, q = (t) => V.add(w, [3.4 * cos(t), 1 + 1.2 * sin(t), 4.4 * sin(t)]); O.push(cone(q(a), q(b), 1.1, 1.1, 0)); } add('ring', O, iron(0.3, 0.8), { eps: 0.3 }); }
  const h = S.hd; add('hair', [ell(h.at(-6, 3), [8, 8, 8], h, 0), ell(h.at(-10, -3), [5.4, 5.4, 5.4], h, 2)], (q, n, v) => ({ R: HAIR, v: v + 0.06 + (mod(h.inv(q)[1] - h.inv(q)[0] * 0.4, 3) < 0.9 ? -0.16 : 0), cuts: [0.2, 0.4, 0.62, 0.86] }));
  return { S, G, mk, sheets: (Q) => { if (!p.two) gown(Q, S, mk); else rags(Q, S); veil(Q, S, mk); }, post: (L, Q) => { cutHand(L, Q, mk.cuts || []); headAt(S, mk)(L, Q); } };
}
export function finish(B, o = {}) {
  const Q = new Pic().cast(B.G); B.sheets(Q); Q.shade().tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); rim(L, STEP); for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0; settle(L); B.post(L, Q); L.outline(OUTLINE); for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; for (const [pts, w, T, over] of o.smear || []) sweep(L, pts, w, T || TRAIL, over); return { L, Q };
}
const KEYS = ['handN', 'handF', 'bq', 'bqTip', 'chest', 'waist', 'hpTip', 'hpEnd', 'slEnd', 'slit1', 'slit2'];
export function paint(p) { const B = bride({ ...BASE, ...p }), { L } = finish(B, { smear: p.smear }), at = {}; for (const k of KEYS) if (B.mk[k]) at[k] = [round(B.mk[k][0]), round(B.mk[k][1])]; const h = B.S.hd.at(0, 4); at.head = [round(h[0]), round(h[1])]; return { layers: { body: L }, at }; }
void sqrt; void SILK; void HR;
