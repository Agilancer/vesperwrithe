// The Throne Without a King, made again: the chair (tools/art/bosses/procession_20.mjs bakes it; who is put in it is _sitter.mjs). Skipped by tools/bake_packs.mjs.
//
// WHAT IT IS: the great chair of nine dynasties. It is gilt oak and red velvet, and its arms and its feet were carved for it as arms and hands, in silver, because a king's
// chair should have something to hold him with. Nine kings sat in it, one after another, and each was carried out of it; it has kept their crowns, on its two posts, and the
// velvet has kept the shape of them. After the ninth nobody came. So it got up. It is very old, and very well mannered, and it wants somebody to sit down.
//
// HOW IT IS MADE: solid masses (_solid.mjs), lit once. c is the chair's own space: f ahead, u up from the under side of the seat, r out to the near side. It has four hands for feet, set
// on the floor where the pose puts them, and two long arms from the shoulders of its back, that lie along its own armrests when it has nothing to do.
// Space: x right, y down, z toward the eye, the floor at y = 0, facing +x.
import { Img, C, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, hand, settle, stepUp, rim } from './_figure.mjs';

export const W = 480, H = 350, OX = 220, OY = 310;
export const Pic = stage(W, H, OX, OY), num = (c) => (typeof c === 'number' ? c : C(c));
const { sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math;
const { ENV: EN, PHOBOS: PH, BOSSES_2: B2, FOES_GARRISON: GA, FOLK: FK, FOES_DEAD: FD } = PAL;
export const OAK = GA.hide, GOLD = EN.gold, VELVET = EN.carpet, SILVER = PH.plate, SOUL = FD.soul, IVORY = B2.ossein, INK = OUTLINE, NIGHT = [INK, FK.black[1], FK.black[2]], IRON = EN.iron;
export const CO = [0.12, 0.28, 0.46, 0.66, 0.9], CG = [0.15, 0.35, 0.58, 0.79, 0.98], CP = [0.1, 0.26, 0.5, 0.8, 1.04], CS = [0.03, 0.14, 0.3, 0.5, 0.71, 0.93], CB = [0.08, 0.2, 0.34, 0.5, 0.68, 0.86, 1.02];

// x: where the middle of the seat is; h: the under side of the seat over the floor; yaw (0 side on, 90 its face to the eye); pitch: its fore end down; roll: its head toward the eye (so the seat is seen)
// legs: fn bn ff bf (fore and hind, near and far): the palm on the floor, [x, lift, z, slope]; hN hF: a wrist [x, height, z], or null (along the armrest); dN dF: the way that hand points; nN nF: the way its palm looks; cN cF: how far it is shut
// eN eF: the way the elbow goes; posts: how many crowns are on them [near, far]; maw: how far the seat is open, degrees; sw: the sword of state: 1 on its back, 0 not there, or [which way it points, 0 ahead, 90 up] in the near hand
export const THRONE = { w: 'throne', x: 0, h: 46, yaw: 38, pitch: 0, roll: 11, fn: [52, 0, 36], bn: [-56, 0, 30], ff: [66, 0, -22], bf: [-34, 0, -34], hN: null, hF: null, dN: null, dF: null, nN: null, nF: null, cN: null, cF: null, eN: null, eF: null, posts: [4, 4], maw: 0, sw: 1, sit: null, eyes: 1, look: 0, held: null, gift: null };
const SEAT = { f: 30, r: 27, u: 12, cu: 23 }, BACK = { f: -33, t: 4, r: 27, sh: 92, top: 120 }, ARM = { u: 43, r: 30 }, UA = 56, FA = 57, TH = 37, SH = 39;
const slab = (c, [f0, f1], [u0, u1], [r0, r1], e = 0.4, k = 0) => box(c.at((f0 + f1) / 2, (u0 + u1) / 2, (r0 + r1) / 2), [(f1 - f0) / 2, (u1 - u0) / 2, (r1 - r0) / 2], c, e, k);
const half = (c, o, n) => { const F = V.unit(V.cross(n, abs(V.dot(n, c.N)) > 0.9 ? c.F : c.N)), N = V.cross(F, n); return box(V.add(o, n, 60), [160, 60, 160], { F, U: n, N }, 0.2, 0); };   // (all that lies beyond a plane)
const dirOf = (c, f, u, r) => V.unit(V.add(V.add(V.mul(c.F, f), c.U, u), c.N, r));
const mod = (a, n) => ((a % n) + n) % n;

export function solveThrone(p) {
  const c = frameOf([p.x, -p.h, 0], p.yaw, p.pitch, [0, 0, 0], p.roll), leg = (g, f, r) => { const top = c.at(f, 3, r), wr = [g[0], -(12 + g[1]), g[2]], out = V.unit(V.sub(wr, [top[0], wr[1], top[2]])), q = ik3(top, wr, TH, SH, [out[0], -1.1, out[2]]); return { top, elb: q.mid, wr: q.end, out, sl: g[3] || 0, up: g[1] }; };
  const arm = (h, s, e) => { const top = c.at(BACK.f - 1, 86, s * 33), g = h ? [h[0], -h[1], h[2] ?? s * 34] : c.at(23, ARM.u + 9.5, s * ARM.r), q = ik3(top, g, UA, FA, e || V.add(V.add(V.mul(c.F, -0.85), c.N, s * 0.5), c.U, h ? -0.4 : -0.2)); return { top, elb: q.mid, wr: q.end, s, rest: !h, lies: !h || !!p[s > 0 ? 'lN' : 'lF'] }; };
  return { p, c, fn: leg(p.fn, 23, 22), bn: leg(p.bn, -25, 22), ff: leg(p.ff, 23, -22), bf: leg(p.bf, -25, -22), aN: arm(p.hN, 1, p.eN), aF: arm(p.hF, -1, p.eF) };
}
// a crown of one of the nine, about the axis U through o: no two alike
export const crownRing = (fr, o, k, r = 9) => { const O = [], n = [8, 6, 8, 5, 7, 8, 6, 9, 5][k % 9], hi = [9, 6, 7, 11, 5, 8, 10, 6, 8][k % 9], at = (a, q, h) => V.add(V.add(V.add(o, fr.F, cos(a) * q), fr.N, sin(a) * q), fr.U, h); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + k, b = ((i + 1) / n) * 2 * PI + k; O.push(cone(at(a, r, 0), at(b, r, 0), 1.9, 1.9, 0.3), cone(at(a, r + 0.3, 1), at(a, r + 1.8, k % 3 === 1 ? hi * (i % 2 ? 0.6 : 1) : hi), 1.7, 0.7, 0.6)); if (k % 2 === 0) O.push(ell(at(a, r + 2, hi + 0.8), [1.4, 1.4, 1.4], fr, 0)); } return O; };

export function throne(p) {
  const S = solveThrone(p), { c } = S, G = [], mk = {}, add = (name, solids, R, cuts, o = {}) => G.push({ name, solids, eps: 0.5, ao: 0.42, cast: 0.16, ...o, mat: o.mat || ((q, n, v) => ({ R, v: v + (o.dv || 0), cuts })) });
  const oak = (d = 0) => (q, n, v) => { const [f, u, r] = c.inv(q), s = abs(V.dot(n, c.N)) > 0.5; return { R: OAK, v: v + d + (noise(s ? f * 0.1 : r * 0.12, u * 0.7, 3) - 0.5) * 0.2, cuts: CO }; };

  // ---- a limb of silver: plain and round, a gilt band at the joint and the wrist, and long hands
  const limb = (a, far, k) => { const dv = far ? -0.15 : 0.02, d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wr, a.elb)), id = a.id, L1 = V.len(V.sub(a.elb, a.top)), L2 = V.len(V.sub(a.wr, a.elb)), Y = V.unit(V.sub([0, 0.2, 1], V.mul(d1, V.dot([0, 0.2, 1], d1)))), Xx = V.cross(d1, Y), at1 = (t, x = 0) => V.add(V.add(a.top, d1, L1 * t), Xx, x), Y2 = V.unit(V.sub([0, 0.2, 1], V.mul(d2, V.dot([0, 0.2, 1], d2)))), X2 = V.cross(d2, Y2), at2 = (t, x = 0) => V.add(V.add(a.elb, d2, L2 * t), X2, x);
    // (above the joint a swell of muscle before and behind, as it was carved; a gilt vine winds down it; a gilt cap on the elbow, and a bracer cut in points)
    const vine = (o, d, X, L, r) => (q, v) => { const p0 = V.sub(q, o), t = V.dot(p0, d), x = V.dot(p0, X) / r, w = Math.sin(t * 0.3 + (id.charCodeAt(0) & 3)) * 0.72; return t > 9 && t < L - 9 && abs(x - w) < 0.2 ? { R: GOLD, v: v + dv + 0.02, cuts: CG } : null; }, v1 = vine(a.top, d1, Xx, L1, 6.4 * k);
    add('up' + id, [cone(a.top, at1(0.3), 5.4 * k, 6.2 * k, 0), cone(at1(0.18, 2.2 * k), at1(0.62, 1.8 * k), 4.6 * k, 4.4 * k, 3), cone(at1(0.24, -2.4 * k), at1(0.56, -1.8 * k), 4 * k, 3.8 * k, 3), cone(at1(0.5), a.elb, 5.2 * k, 3.9 * k, 3)], SILVER, CS, { mat: (q, n, v) => v1(q, v) || { R: SILVER, v: v + dv, cuts: CS } });
    add('fore' + id, [cone(a.elb, at2(0.24, 1), 4.2 * k, 5.6 * k, 0), cone(at2(0.22, -1), at2(0.5), 5 * k, 4.4 * k, 2), cone(at2(0.4), a.wr, 4.4 * k, 3 * k, 3)], SILVER, CS, { mat: (q, n, v) => { const p0 = V.sub(q, a.elb), t = V.dot(p0, d2), x = V.dot(p0, X2), e = L2 - t; if (e < 13 + 3.4 * cos(x * 1.15) && e > -4) { const r0 = 13 + 3.4 * cos(x * 1.15) - e; return { R: GOLD, v: v + dv + (r0 < 1.2 ? 0.14 : r0 < 2.4 ? -0.26 : abs(e - 3) < 0.9 ? -0.24 : 0.02), cuts: CG }; } return { R: SILVER, v: v + dv, cuts: CS }; } });
    add('elb' + id, [ell(V.add(a.elb, V.unit(V.sub(d1, d2)), 1.2), [5.6 * k, 5.6 * k, 5.6 * k], c, 0)], GOLD, CG, { mat: (q, n, v) => { const w = V.sub(q, a.elb), t = V.dot(V.unit(w), V.unit(V.sub(d1, d2))); return { R: GOLD, v: v + dv + 0.02 + (t > 0.72 ? 0.12 : t > 0.6 ? -0.26 : 0), cuts: CG }; } }); };
  // a hand it stands on: the wrist up, the palm arched, the fingers spread and their ends on the floor
  const foot = (a, id, far) => { a.id = id; limb(a, far, 1); const k = 1.06, O = a.out, Z = [-O[2], 0, O[0]], sl = a.sl, lift = a.up, fr = { F: O, U: [0, -1, 0], N: Z }, w = a.wr, at = (d, y, x) => V.add(V.add([w[0], w[1] + (y - 0) * -1, w[2]], O, d), Z, x), base = -w[1] - lift, tipY = (t) => 1.6 - base + t, S0 = [ell(at(4.4, -2.4, 0), [6 * k, 3.2 * k, 5.4 * k], { F: V.unit([O[0], 0.42, O[2]]), U: V.unit([O[0] * 0.42, -1, O[2] * 0.42]), N: Z }, 0), cone(w, at(4, -2, 0), 3.4, 3.6, 2)]; void fr; const D = lift ? min(1, lift / 14) : 0, cuts = [];
    const cl = (o, d1, d2, l1, l2, r) => { const m = V.add(o, d1, l1), e = V.add(m, d2, l2); S0.push(cone(o, m, r, r * 0.94, 0), cone(m, e, r * 0.94, r * 0.66, 0)); cuts.push([o, m, e]); };
    for (let i = 0; i < 4; i++) { const g = (i - 1.5) * 0.34, dir = V.unit(V.add(V.mul(O, cos(g)), Z, sin(g))), o = at(8.4 - abs(i - 1.5) * 0.7, -3.4, (i - 1.5) * 3.2), l1 = [7.4, 8.4, 8, 6.6][i] * k, m = V.add(V.add(o, dir, l1 * 0.94), [0, -1, 0], l1 * (0.26 - D * 0.7)), e = V.add(m, dir, 4.6 - D * 3); e[1] = D ? m[1] + 8 : -1.7; S0.push(cone(o, m, 2.25 * k, 2.1 * k, 0), cone(m, e, 2.1 * k, 1.35 * k, 0)); cuts.push([o, m, e]); }
    { const o = at(1, -3, 4.4), m = V.add(at(4, -5, 9), [0, 0, 0]), e = at(8.6, -6, 11.6); e[1] = D ? m[1] + 5 : -1.7; S0.push(cone(o, m, 2.7 * k, 2.3 * k, 0), cone(m, e, 2.2 * k, 1.5 * k, 0)); } void tipY; void cl; void sl;
    add('hand' + id, S0, SILVER, CS, { dv: far ? -0.12 : 0.05, eps: 0.42, selfSeam: 1.2, ao: 0.3 }); (mk.cuts ||= []).push(...cuts.slice(0, 3).map((q, i) => q.map((o, j) => V.mix(o, cuts[i + 1][j], 0.5)))); mk[id] = a.wr; };
  foot(S.ff, 'ff', 1); foot(S.bf, 'bf', 1);

  // ---- its back: gabled, crocketed, a worn velvet panel before and oak behind
  const B = BACK, slope = (B.top - B.sh) / B.r, gab = (k) => [half(c, c.at(B.f, B.top + k, 0), dirOf(c, 0, 1, slope)), half(c, c.at(B.f, B.top + k, 0), dirOf(c, 0, 1, -slope))], edge = (u, r) => (B.top - abs(r) * slope - u) / hypot(1, slope);
  const front = (q, n, v) => { const [f, u, r] = c.inv(q), F = V.dot(n, c.F); if (F < 0.45) { if (F < -0.45) return rear(q, n, v); return { R: GOLD, v: v - 0.04, cuts: CG }; }
    const e = min(edge(u, r), B.r - abs(r)); if (e < 4.6) return { R: GOLD, v: v + (e < 1 ? -0.1 : e > 3.6 ? -0.3 : e > 2 && e < 3 ? 0.16 : 0.04), cuts: CG };
    // where they sat: the nap is gone, in the shape of a man with his head up; and buttons all over the rest of it
    const head = hypot(r, (u - 74) * 0.92) < 10.4, sh = u < 64 && hypot(r / 18, (u - 38) / 27) < 1; if (head || sh) { const g = head ? 10.4 - hypot(r, (u - 74) * 0.92) : 18 * (1 - hypot(r / 18, (u - 38) / 27)); return { R: VELVET, v, i: g < 1.6 ? 1 : noise(r * 0.24, u * 0.1, 9) > 0.62 ? 1 : 0, fix: 1 }; }
    const a = mod(r + (u - 2) * 0.72 + 9, 18) - 9, b = mod(r - (u - 2) * 0.72 + 9, 18) - 9; if (hypot(a, b) < 2.1) return { R: GOLD, v, i: 4, fix: 1 }; if (min(abs(a), abs(b)) < 0.9) return { R: VELVET, v, i: 1, fix: 1 }; return { R: VELVET, v, i: a * b < 0 && a > 0 && min(a, -b) < 4 ? 3 : 2, fix: 1 }; };
  const rear = (q, n, v) => { const [, u, r] = c.inv(q), e = min(edge(u, r), B.r - abs(r)); if (e < 3.4) return { R: GOLD, v: v + (e > 2.4 ? -0.26 : 0), cuts: CG };
    if (u > 40 && u < 84) { const sx = r, sy = u - 62, in1 = sy > -6 ? abs(sx) < 15 : hypot(sx, (sy + 6) * 0.95) < 15 && true; const w = sy > -4 ? 15 : 15 * Math.sqrt(max(0, 1 - ((sy + 4) / 17) ** 2)); void in1; if (sy < 15 && abs(sx) < w) { const ed = min(15 - sy, w - abs(sx)); if (ed < 2) return { R: GOLD, v: v + 0.04, cuts: CG }; const cr = CREST[floor(12 - sy)]?.[floor(sx + 9)]; return cr === 'g' ? { R: GOLD, v, i: 3, fix: 1 } : cr === 'o' ? { R: GOLD, v, i: 1, fix: 1 } : { R: VELVET, v: v - 0.02, cuts: CP }; } }
    const y = u - 6, x = mod(r + 24.3, 9.72) - 4.86; if (y > 0 && y < 28 && abs(r) < 24.3) { const a = y < 20 ? abs(x) < 3.4 : hypot(x, (y - 20) * 0.7) < 3.4; if (a) return { R: OAK, v, i: 0, fix: 1 }; if (y < 20 ? abs(x) < 4.4 : hypot(x, (y - 20) * 0.7) < 4.4) return { R: GOLD, v, i: 1, fix: 1 }; }
    return oak(0.02)(q, n, v); };
  add('back', [slab(c, [B.f - B.t, B.f + B.t], [-3, B.top + 4], [-B.r, B.r], 1)], OAK, CO, { holes: gab(0), mat: front });
  { const O = [], at = (r) => c.at(B.f, B.top - abs(r) * slope + 1, r); for (const r of [-23, -15.4, -7.8, 7.8, 15.4, 23]) O.push(cone(at(r), V.add(at(r), dirOf(c, 0, 1, Math.sign(r) * 0.7), 4.4), 2.6, 1.7, 0.5), ell(V.add(at(r), dirOf(c, 0, 1, Math.sign(r) * 1.1), 5.4), [2.4, 2, 2.4], c, 0.6)); O.push(cone(c.at(B.f, B.top - 3, 0), c.at(B.f, B.top + 9, 0), 4, 1.8, 0.5), ell(c.at(B.f, B.top + 9, 0), [4.6, 2, 4.6], c, 0.4), cone(c.at(B.f, B.top + 10, 0), c.at(B.f, B.top + 19, 0), 3, 0.6, 0.4)); add('crockets', O, GOLD, CG, { dv: 0.05 }); }
  // ---- the two posts, and the crowns of the nine on them
  for (const s of [-1, 1]) { const r = s * 28.4, f = B.f, O = [cone(c.at(f, -4, r), c.at(f, 96, r), 3.7, 3.5, 0)]; for (const u of [2, 24, 28, 60, 64, 94]) O.push(ell(c.at(f, u, r), [5, 1.9, 5], c, 0.5)); O.push(cone(c.at(f, 96, r), c.at(f, 128, r), 2.2, 1.4, 0), cone(c.at(f, 127, r), c.at(f, 137, r), 2.4, 0.5, 0)); add('post' + s, O, GOLD, CG, { dv: s < 0 ? -0.12 : 0.02 });
    let k = 0; const P = STACK[s > 0 ? 0 : 1].slice(0, p.posts[s > 0 ? 0 : 1]); for (const n of P) { (mk.stack ||= []).push([c.at(f, 100 + k, r), n, s < 0]); k += CROWNS[n].length - 1; } mk['post' + (s > 0 ? 'N' : 'F')] = c.at(f, 100 + k, r); }
  // ---- the sword of state, slung behind it
  if (p.sw) { const a = c.at(-43, 16, -10), b = c.at(-45, 124, 26); swordS(add, V.mix(a, b, 0), V.unit(V.sub(b, a)), V.len(V.sub(b, a)), p.sw === 1 ? 1 : 2); mk.hilt = b; }

  // ---- the far armrest, the seat, the cushion
  const rest = (s) => { const r = s * ARM.r, u = ARM.u, dv = s < 0 ? -0.14 : 0.03, O = [cone(c.at(-29, u, r), c.at(25, u - 1, r), 3.3, 3.3, 0), ell(c.at(28, u - 2, r), [6, 6, 4], c, 1), cone(c.at(26, 6, r - s * 2), c.at(26, u - 4, r), 3.1, 2.7, 0)]; for (const h of [9, 14, 30]) O.push(ell(c.at(26, h, r - s * 1.6), [4.6, 1.7, 4.6], c, 0.5)); add('rest' + s, O, GOLD, CG, { dv, mat: (q, n, v) => { const [f, y] = c.inv(q); if (f > 22 && y > u - 9) { const d = hypot(f - 28, y - u + 2); if (d < 1.6 || (d > 3 && d < 4.2)) return { R: GOLD, v: v + dv - 0.24, cuts: CG }; } return { R: GOLD, v: v + dv, cuts: CG }; } });
    add('pad' + s, [box(c.at(-4, u + 3.6, r), [18, 2.8, 4.6], c, 2.2, 0)], VELVET, CP, { dv: dv + 0.06 }); const P = []; for (const f of [-17, -5, 7]) P.push(cone(c.at(f, 11, r - s * 2), c.at(f, u - 2, r - s * 0.6), 1.4, 1.4, 0), ell(c.at(f, 25, r - s * 1.4), [2.4, 2.2, 2.4], c, 0.4)); add('rail' + s, P, GOLD, CG, { dv: dv - 0.06 }); };
  rest(-1); const F = SEAT.f, Rr = SEAT.r, U = SEAT.u;
  // (the seat opens: the frame of it drops at the fore end like a jaw, the cushion tips back with whoever is on it, and there are teeth: the old ivory pegs that held it together)
  const lo = p.maw ? frameOf(c.at(-F, U - 1, 0), p.yaw, p.pitch + p.maw * 0.72, [-F, U - 1, 0], p.roll) : c, hi = p.maw ? frameOf(c.at(-F, U, 0), p.yaw, p.pitch - p.maw * 0.28, [-F, U, 0], p.roll) : c; mk.hi = hi.at(0, 0, 0); S.hi = hi;
  const apron = (q, n, v) => { const [f, u, r] = lo.inv(q), s = abs(V.dot(n, c.N)) > 0.5, x = s ? f : r, L = s ? F : Rr; if (abs(V.dot(n, lo.U)) > 0.6) return p.maw ? { R: VELVET, v: v - 0.3, cuts: CP } : oak(-0.1)(q, n, v); if (u > U - 2.4 || u < 1.8) return { R: GOLD, v: v + (u > U - 2.4 && u < U - 1.6 ? -0.24 : 0.03), cuts: CG }; if (abs(abs(x) - L + 3) < 3) return { R: GOLD, v: v + 0.02, cuts: CG }; const w = mod(x + 40.5, 9) - 4.5, d = abs(w) + abs(u - 6.4) * 1.05; if (d < 3.4) return { R: GOLD, v, i: d < 1.2 ? 4 : w + (u - 6.4) > 0 ? 3 : 2, fix: 1 }; return oak(-0.06)(q, n, v); };
  add('seat', [slab(lo, [-F - 1, F], [0, U], [-Rr, Rr], 0.8)], OAK, CO, { mat: apron, holes: p.maw ? [slab(lo, [-F, F - 5], [5, U + 9], [-Rr + 4, Rr - 4], 1)] : undefined });
  if (p.maw) { const T = [], g = p.maw / 26, tooth = (fr, f, r, h, w) => { const o = fr.at(f, U - (h > 0 ? 1 : -0.6), r); T.push(cone(o, V.add(o, fr.U, h), w, 0.5, 0)); }; void g;
    add('throat', [slab(c, [-F + 2, F - 9], [2, U + 2], [-Rr + 3, Rr - 3], 1)], NIGHT, [9], { mat: (q) => { const [f, u] = c.inv(q); return f > F - 14 && u < 7 ? { R: VELVET, i: 0 } : { R: NIGHT, i: 0 }; }, noShadow: true, keep: (x, y, z) => { const a = lo.inv([x, y, z]), b = hi.inv([x, y, z]); return a[1] > 4 && b[1] < U + 1; } });
    for (let i = -3; i <= 3; i++) { tooth(lo, F - 2, i * 7.4, [8, 6.4, 9][mod(i, 3)], 2.5); if (i < 3) tooth(hi, F - 3, i * 7.4 + 3.7, -[6.4, 8.4, 7][mod(i, 3)], 2.4); } for (let i = 0; i < 6; i++) { tooth(lo, F - 9 - i * 8, Rr - 2, [6, 8, 5][i % 3], 2.3); tooth(hi, F - 13 - i * 8, Rr - 2.4, -[7, 5, 6][i % 3], 2.2); }
    add('teeth', T, IVORY, CB, { dv: 0.16, ao: 0.2, eps: 0.4 }); add('board', [slab(hi, [-F, F - 1], [U - 0.6, U + 2.2], [-Rr + 0.6, Rr - 0.6], 0.6)], GOLD, CG, { dv: -0.02 }); }
  // (carved below it, a gilt apron of points)
  { const O = []; for (let i = -2; i <= 2; i++) { O.push(cone(lo.at(F - 1, 1, i * 10.6), lo.at(F - 1, -3.4, i * 10.6), 3, 0.8, 0.8)); O.push(cone(lo.at(i * 11.4, 1, Rr - 1), lo.at(i * 11.4, -3.4, Rr - 1), 3, 0.8, 0.8)); } add('points', O, GOLD, CG, { dv: -0.08 }); }
  const dent = (f, r) => 4.6 * Math.exp(-((f + 3) ** 2 / 200 + r * r / 240));
  add('cushion', [box(hi.at(0.5, (U + SEAT.cu) / 2, 0), [F - 2, (SEAT.cu - U) / 2, Rr - 1.6], hi, 4.4, 0)], VELVET, CP, { bump: (x, y, z) => { const [f, u, r] = hi.inv([x, y, z]); return u > 15 ? dent(f, r) * clamp((u - 15) / 3) : 0; }, mat: (q, n, v) => { const [f, u, r] = hi.inv(q), up = V.dot(n, hi.U); if (abs(u - 17.4) < 0.9 && up < 0.7) return { R: GOLD, v: v + 0.06, cuts: CG }; if (up > 0.6 && dent(f, r) > 2.6) return { R: VELVET, v: v - 0.4 + 0.1 * noise(f * 0.2, r * 0.2, 5), cuts: CP }; return { R: VELVET, v: v - 0.04, cuts: CP }; } });
  { const O = []; for (const s of [-1, 1]) { const a = hi.at(F - 1, 16.6, s * (Rr - 3)); O.push(ell(a, [2.6, 2.6, 2.6], c, 0), cone(V.add(a, [0, 1.6, 0]), V.add(a, [0.4, 10, 0.6]), 1.5, 2.6, 0.6)); } add('tassel', O, GOLD, CG, { dv: 0.08, mat: (q, n, v) => ({ R: GOLD, v: v + 0.06 + (mod(q[0], 2) < 0.8 ? -0.2 : 0), cuts: CG }) }); }
  if (p.sit && sitter) sitter(p, S, hi, add, mk);
  rest(1);
  foot(S.bn, 'bn', 0); foot(S.fn, 'fn', 0);

  // ---- its own two arms
  const arm = (a, id, far) => { a.id = id; limb(a, far, 0.96); const H0 = V.unit(V.sub(a.wr, a.elb)), D = a.rest ? dirOf(c, 0.8, -0.62, 0) : p['d' + id] ? V.unit(p['d' + id]) : H0, Q = p['n' + id] ? V.unit(p['n' + id]) : a.rest ? dirOf(c, -0.62, -0.8, 0) : V.unit(V.cross(D, V.unit(V.cross([0, 0, 1], D)))), N = V.unit(V.sub(Q, V.mul(D, V.dot(Q, D)))); add('hand' + id, hand(a.wr, D, N, p['c' + id] ?? 0.34, 1.02, { thin: 0.9, long: 1.3 }), SILVER, CS, { dv: far ? -0.08 : 0.08, eps: 0.42, selfSeam: 1.2, ao: 0.3 }); (mk.cuts ||= []).push(...cutsOf(a.wr, D, N, p['c' + id] ?? 0.34, 1.02)); mk['hand' + id] = V.add(a.wr, D, 9);
    add('pauldron' + id, [ell(a.top, [9, 8.4, 9], c, 0), ell(V.add(a.top, c.U, 5), [7, 4, 7], c, 1)], GOLD, CG, { dv: far ? -0.14 : 0.04, mat: (q, n, v) => { const [, u] = c.inv(q), w = mod(u, 4); return { R: GOLD, v: v + (far ? -0.14 : 0.04) + (w < 0.9 ? -0.24 : 0), cuts: CG }; } }); };
  arm(S.aF, 'F', 1);
  if (Array.isArray(p.sw)) { const [a, z = 0, back = 12] = p.sw, D = V.unit([cos(a * rad) * cos(z * rad), -sin(a * rad) * cos(z * rad), sin(z * rad)]), g = V.add(S.aN.wr, V.unit(V.sub(S.aN.wr, S.aN.elb)), 7); swordS(add, V.add(g, D, 104 - back), V.mul(D, -1), 104, 0); mk.tip = V.add(g, D, 104 - back); }
  arm(S.aN, 'N', 0);
  if (p.eyes) mk.eyes0 = [-4, 4].map((r) => c.at(B.f + B.t + 0.5, 75 + (p.look || 0), r));
  if (p.held !== undefined && p.held !== null) (mk.stack ||= []).push([V.add(mk.handN, [4, -1, 40]), p.held, false]); if (p.gift !== undefined && p.gift !== null) (mk.stack ||= []).push([V.add(S.hi.at(12, SEAT.cu, -11), [0, 1, 30]), p.gift, false]);
  mk.lip = lo.at(F, U - 1, 0); mk.seat = c.at(0, SEAT.cu - 3, 0); mk.top = c.at(B.f, B.top + 14, 0); mk.head = c.at(B.f + 6, 74, 0);
  return { S, G, mk };
}
// between finger and finger, from the knuckles to the ends of them
const cutsOf = (w, D, N, c, k) => { const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), a1 = (12 + 76 * c) * rad, a2 = (22 + 165 * c) * rad; return [-3, 0, 3].map((s) => { const b = at(9.4, s, 0), d1 = V.add(V.mul(D, cos(a1)), N, sin(a1)), d2 = V.add(V.mul(D, cos(a2)), N, sin(a2)), m = V.add(b, d1, 7.8 * k), e = V.add(m, d2, 6 * k); return [b, m, e]; }); };
const cutHand = (L, Q, C) => { const K = num(SILVER[1]); for (const c of C) for (let i = 0; i + 1 < c.length; i++) { const [a, b] = [c[i], c[i + 1]], n = max(1, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]))); for (let j = 0; j <= n; j++) { const t = j / n, x = floor(lerp(a[0], b[0], t)) + OX, y = floor(lerp(a[1], b[1], t)) + OY, k = y * W + x; if (x > 0 && y > 0 && x < W && y < H && Q.g[k] && Q.z[k] < lerp(a[2], b[2], t) + 4.6 && Q.R[k] === SILVER) L.d[k] = K; } } };
// the crowns of the nine, set by hand: no two alike. They stand on one another on the two posts, the first of them lowest
export const CROWNS = [
  ['..y......y......o..', '.yhy....yhy....ogo.', '..g......g......o..', 'y.gg....ggo....oo.o', 'gg.gg..ggggo..oo.oo', '.gggggggggggoooooo.', '.kkkkkkkkkkkkkkkkk.', '.gRrgggBbggggoRooo.', '.ggggggggggggooooo.'],
  ['.h..h..h..g..g..o..', '.g..g..g..g..o..o..', '.ggggggggggggoooo..', '.kgkkgkkgkkgkkokko.', '.ggggggggggggooooo.'],
  ['S.......S.......E..', 'SS.....SSE.....EE..', 'SSS...SSSEE...EEE..', '.SSSS.SSSEE.EEEE...', '.SSSSSSSSEEEEEEEE..', '.nnnnnnnnnnnnnnnn..', '.SSBbSSSSEEBEEEEE..'],
  ['.........y.........', '........yhy........', '....ggg..g..ooo....', '..gg...ggggo...oo..', '.gg.....ggo.....oo.', '.gg.....ggo.....oo.', '.ggggggggggggooooo.', '.kkkkkkkkkkkkkkkkk.', '.gVvgggRrggggoVooo.', '.ggggggggggggooooo.'],
  ['..y...y...y...o....', '..gg.ggg.ggo.oo....', '..gggggggggooooo...', '..kkkkkkkkkkkkkk...', '..gggRrggggooooo...'],
];
export const CRC = { y: GOLD[4], h: GOLD[5], g: GOLD[3], o: GOLD[2], k: GOLD[0], S: SILVER[5], E: SILVER[4], n: SILVER[2], R: PH.blood[2], r: PH.blood[4], B: EN.glass[2], b: EN.glass[4], V: SOUL[1], v: SOUL[3] }, CRD = { y: GOLD[3], h: GOLD[4], g: GOLD[2], o: GOLD[1], k: GOLD[0], S: SILVER[4], E: SILVER[3], n: SILVER[1], R: PH.blood[1], r: PH.blood[2], B: EN.glass[1], b: EN.glass[2], V: SOUL[0], v: SOUL[1] };
export const STACK = [[1, 4, 2, 0], [0, 1, 4, 3]];
export const stamp = (L, x, y, M, K, ok) => M.forEach((l, j) => [...l].forEach((c, i) => { if (c === '.') return; const X = round(x) + i, Y = round(y) + j; if (X >= 0 && Y >= 0 && X < L.w && Y < L.h && (!ok || ok(X, Y))) L.d[Y * L.w + X] = num(K[c]); }));
const stackAt = (L, Q, S) => { for (const [o, n, far] of S) { const M = CROWNS[n]; stamp(L, o[0] + OX - 9, o[1] + OY - M.length, M, far ? CRD : CRC, (X, Y) => { const k = Y * W + X; return !Q.g[k] || Q.z[k] < o[2] + 9; }); } };
let sitter = null; export const useSitter = (f) => { sitter = f; };
const CREST = ['..................', '........gg........', '.......gggo.......', '..g.....go.....g..', '.ggo...gggo...ggo.', '..go..ggggo..ggo..', '..ggo.ggggo.gggo..', '..gggggggggggggo..', '...ggggggggggoo...', '...ooooooooooo....', '...gggggggggoo....', '...ooooooooooo....', '..................'];
// the sword of state: longer than a man, blunt at the point as a sword of mercy is, never meant to be used. T its point, D from the point to the hilt; sheath: in its scabbard of red velvet
export function swordS(add, T, D, len, sheath) {
  const Z = V.unit(V.sub([0, 0, 1], V.mul(D, D[2]))), X = V.unit(V.cross(D, Z)), at = (d, x = 0, z = 0) => V.add(V.add(V.add(T, D, d), X, x), Z, z), fr = { F: D, U: X, N: Z }, g = len - 24, q0 = (q) => V.dot(V.sub(q, T), D), q1 = (q) => V.dot(V.sub(q, T), X);
  if (sheath) add('scabbard', [box(at(g / 2), [g / 2, 4.6, 2.2], fr, 1.4, 0)], VELVET, CP, { mat: (q, n, v) => { const d = q0(q); return d < 7 || abs(d - g * 0.5) < 2 || d > g - 5 ? { R: GOLD, v, cuts: CG } : { R: VELVET, v: v - 0.2, cuts: CP }; } });
  else add('blade', [box(at(g / 2 + 1), [g / 2 - 1, 4.2, 1.2], fr, 0.8, 0), ell(at(2), [2.4, 4, 1.2], fr, 0)], SILVER, CS, { ao: 0.16, cast: 0.05, mat: (q, n, v) => { const x = q1(q), d = q0(q); if (d > g - 26 && abs(x) < 1.5 && mod(d, 5) < 3) return { R: GOLD, v, i: 3, fix: 1 }; return { R: SILVER, v, i: abs(x) < 0.9 ? 3 : x < 0 ? 6 : 5, fix: 1 }; } });
  if (sheath !== 2) add('hilt', [cone(at(g + 1, -13), at(g + 1, 13), 2, 2, 0), ell(at(g + 1, -14), [2.8, 2.8, 2.8], fr, 0), ell(at(g + 1, 14), [2.8, 2.8, 2.8], fr, 0), cone(at(g), at(len - 4), 2, 1.8, 0.5), ell(at(len - 2), [4, 4, 3.4], fr, 0)], GOLD, CG, { dv: 0.06, mat: (q, n, v) => { const d = q0(q); return d > g + 4 && d < len - 6 ? { R: VELVET, v: v + 0.06 + (mod(d, 3) < 1 ? -0.2 : 0), cuts: CP } : { R: GOLD, v: v + 0.06, cuts: CG }; } });
}

// ---------------------------------------------------------------- painted
const STEP = stepUp([SILVER, OAK, GOLD, VELVET, SOUL]);
export function finish(G, o = {}) { const Q = new Pic().cast(G); if (o.sheets) o.sheets(Q); Q.shade().tidy(2).seams(o.seam ?? 1.6); const L = new Img(W, H); Q.bake(L); rim(L, STEP); if (o.hand) o.hand(L, Q); for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0; settle(L, o.keep); if (o.post) o.post(L, Q); L.outline(OUTLINE); for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; for (const [pts, w, T] of o.smear || []) sweep(L, pts, w, T || TRAIL); return { L, Q }; }
const TRAIL = [SILVER[3], SILVER[4], SILVER[5], SILVER[6]];
// the way a thing came: thin at its beginning, w at its head, hard tones, only where the picture is empty; pts [x, height]
function sweep(L, P, w, T) { const n = P.length - 1, D = new Map(), m = 260, g = (j) => P[clamp(j, 0, n)]; for (let i = 0; i <= m; i++) { const t = i / m, k = min(n - 1, floor(t * n)), u = t * n - k, [a, b, c, d] = [g(k - 1), g(k), g(k + 1), g(k + 2)], q = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u), x = q(0), y = -q(1), R = w / 2 * t ** 0.8 * min(1, (1 - t) * 10 + 0.5); for (let b2 = -4; b2 <= 4; b2++) for (let a2 = -4; a2 <= 4; a2++) if (hypot(a2, b2) <= max(0.5, R)) D.set((floor(y + OY) + b2) * W + floor(x + OX) + a2, t > 0.74 ? 3 : t > 0.48 ? 2 : t > 0.2 ? 1 : 0); } for (const [k, i] of D) if (k >= 0 && k < OY * W && !L.d[k]) L.d[k] = num(T[i]); }
export function paint(p) { const { G, mk } = throne(p), { L } = finish(G, { smear: p.smear, hand: (L, Q) => { stackAt(L, Q, [...(mk.stack || [])].sort((a, b) => a[0][2] - b[0][2])); cutHand(L, Q, mk.cuts || []); }, post: (L, Q) => { if (mk.eyes0) for (const q of mk.eyes0) { const x = floor(q[0]) + OX, y = floor(q[1]) + OY; for (let i = 0; i < 2; i++) for (let j = 0; j < (p.eyes > 1 ? 2 : 1); j++) { const k = (y + j) * W + x + i; if (Q.R[k] === VELVET && Q.z[k] < q[2] + 4) L.d[k] = num(p.eyes > 1 && j === 0 ? SOUL[5] : SOUL[3 + i * 0]); } } if (mk.hand) mk.hand(L, Q); } }), at = {}; for (const [k, q] of Object.entries(mk)) if (Array.isArray(q) && k !== 'cuts' && k !== 'stack' && k !== 'eyes0' && k !== 'eyes' && k !== 'tails') at[k] = [round(q[0]), round(q[1])]; return { layers: { body: L }, at }; }
void lerp; void atan2; void IVORY; void CB; void IRON;
