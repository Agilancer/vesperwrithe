// What goes with the Plague Rook and is not himself: his rooks (up, diving, sat), what he throws off when he tears his coat
// away (the coat in the air and in a heap, the hat turning over), the crook as it falls out of his hand, loose feathers,
// slates broken off the ridge, dust off a stilt. Every angle is modelled again; nothing here is a turned or scaled picture.
// Skipped by tools/bake_packs.mjs.
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, stage, rad } from './_solid.mjs';
import { rim, settle, noise } from './_figure.mjs';
import { P, build, feather, plumage, plain, BLUE, VIOL, BONE, CBONE, COAT, CCOAT, CF, EYE, STEP, hat, crook } from './_rook.mjs';
const { sin, cos, PI } = Math, ASH = PAL.PHOBOS.ash, SL = PAL.ARMS.slate || PAL.ENV.iron;
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(1).seams(o.seam ?? 1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (o.rim !== false) rim(L, STEP); if (o.floor) clipBelow(L, OY + 1); F.finish(); settle(L, o.keep); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row);

// ---------------------------------------------------------------- a rook: black, blue and violet, a bare grey beak
// up: the wings' lift in degrees; pitch: the way it points, down; fold: the wings laid back; legs: out
const FR = (pitch) => frameOf([0, 0, 0], 18, pitch);
function bird(up, pitch, o = {}) {
  const fr = FR(pitch), a = (f, u, r = 0) => fr.at(f, u, r), G = [], add = (name, solids, mat, x = {}) => G.push({ name, solids, mat, eps: 0.45, ...x }), sheen = (R, dv = 0) => (q, n, v) => { const [f, u] = fr.inv(q); return { R, v: v + dv + (noise(f * 0.4, u * 0.4, 3) - 0.5) * 0.2, cuts: CF }; };
  const T = []; for (let i = 0; i < 5; i++) T.push(feather(a(-7, 0.5, (i - 2) * 0.9), V.add(V.mul(fr.F, -1), fr.N, (i - 2) * 0.16), fr.U, 12, 4.4, { i, th: 1 })); add('tail', T, plumage(T, -0.04), { selfSeam: 0.8 });
  add('body', [ell(a(-1, 0), [9, 5.2, 4.8], fr, 0), cone(a(4, 1), a(9, 3.6), 4.4, 3.5, 3)], sheen(BLUE));
  add('head', [ell(a(10.6, 4.4), [4.6, 4, 3.8], fr, 0)], sheen(VIOL, 0.06)); add('beak', [cone(a(12.6, 4.2), a(20.4, 2.4), 2.3, 0.5, 0)], plain(BONE, CBONE, 0.02)); if (o.caw) add('beak2', [cone(a(12.6, 2.6), a(18.6, -0.8), 1.5, 0.4, 0)], plain(BONE, CBONE, -0.14));
  add('eye', [ell(a(12, 5.6, 3.1), [1.2, 1.2, 0.9], fr, 0)], (q, n, v) => ({ R: EYE, v, i: 3, fix: 1 }), { noShadow: true, eps: 0.3 });
  if (o.legs) { for (const r of [-1.8, 1.8]) { const k = [a(-1, -4, r)[0], a(-1, -4, r)[1], r], e = [k[0] + 1, o.legs, r]; add('leg' + r, [cone(k, e, 1, 0.7, 0), cone(e, [e[0] + 4.6, e[1], r], 0.8, 0.5, 0), cone(e, [e[0] - 2.4, e[1], r], 0.7, 0.4, 0)], plain(COAT, CCOAT, 0.06)); } }
  for (const s of [-1, 1]) { const g = (up + (s < 0 ? 8 : 0)) * rad, Q = [], o0 = a(3, 2, s * 3.4), out = V.unit(V.add(V.add(V.mul(fr.U, sin(g)), fr.N, s * cos(g) * 0.8), fr.F, o.fold ? -0.5 : -0.12)), L = o.fold ? 9 : 12, el = V.add(o0, out, L), tip = V.add(el, V.unit(V.add(out, fr.F, o.fold ? -1.4 : -0.5)), o.fold ? 9 : 11), nr = V.unit(V.cross(out, fr.F));
    if (o.shut) { for (let i = 0; i < 5; i++) Q.push(feather(a(4 - i * 0.6, 2.6 - i * 0.5, s * (4.4 - i * 0.2)), V.add(V.mul(fr.F, -1), fr.U, -0.14 - i * 0.06), V.add(fr.N, [0, 0, 0], 1), 19 - i * 2, 4.8, { i: i + 2, th: 1 })); }
    else { for (let i = 0; i < 6; i++) { const t = i / 5; Q.push(feather(V.mix(el, tip, t), V.add(V.mul(fr.F, -1), out, lerp(0.05, o.fold ? 0.1 : 1.1, t)), nr, lerp(13, 17, t), 4.2, { i, th: 0.9 })); } for (let i = 0; i < 4; i++) Q.push(feather(V.mix(o0, el, i / 3.4), V.add(V.mul(fr.F, -1), out, 0.05), nr, 13, 4.6, { i: i + 7, th: 0.9 })); for (let i = 0; i < 4; i++) Q.push(feather(V.add(V.mix(o0, tip, i / 4), nr, 0), V.add(V.mul(fr.F, -1), out, 0.3), nr, 7, 4, { i: i + 12, th: 1.6 })); }
    add('wing' + s, Q, plumage(Q, s < 0 ? -0.12 : 0), { selfSeam: 0.7 }); }
  return G;
}
function rooks(pk) {
  [[58, 0], [16, 4], [-34, 6], [-6, 2]].forEach(([u, p], i) => put(pk, 'rook' + i, cast(80, 80, 40, 42, bird(u, p, { caw: i === 0 }), { keep: new Set([typeof EYE[3] === "number" ? EYE[3] : C(EYE[3])]) }), 'rook'));
  // a dive, at three slopes; its wings laid back and hardly moving
  [24, 52, 78].forEach((p, i) => { for (const j of [0, 1]) put(pk, `dive${i}${j}`, cast(80, 80, 40, 42, bird(j ? 26 : 38, p, { fold: 1 }), {}), 'dive'); });
  // sat: looking, and asleep on it (its feet on the picture's own nought)
  [[-14, {}], [6, {}], [-30, { caw: 1 }]].forEach(([p, o], i) => put(pk, 'sit' + i, cast(60, 50, 30, 40, bird(0, p, { shut: 1, legs: 11, ...o }).map((g) => shift(g, -11)), { floor: 0 }), 'sit'));
}
const mv = (q, dy) => (q.t === 1 ? { ...q, a: [q.a[0], q.a[1] + dy, q.a[2]], c: [q.c[0], q.c[1] + dy, q.c[2]] } : { ...q, c: [q.c[0], q.c[1] + dy, q.c[2]], ...(q.fe ? { fe: { ...q.fe, root: [q.fe.root[0], q.fe.root[1] + dy, q.fe.root[2]] } } : {}) });
const shift = (g, dy) => ({ ...g, solids: g.solids.map((q) => mv(q, dy)), mat: (q, n, v) => g.mat([q[0], q[1] - dy, q[2]], n, v), keep: g.keep && ((x, y, z) => g.keep(x, y - dy, z)) });

// ---------------------------------------------------------------- what he tears off
const COATS = /^(back|belt|buckle|skirts|mantle|sleeve|epaul|tails|cuff)/;
function thrown(pk) {
  const empty = (p) => build(P(p)).G.filter((g) => COATS.test(g.name));
  [{ hip: [0, 60], lean: -30, bend: 10, fan: 1.3, hN: [-70, 130, 50], hF: [60, 150, -40], crook: 0, sag: 10 }, { hip: [0, 60], lean: -74, bend: 16, fan: 1.1, hN: [-110, 60, 50], hF: [-20, 150, -40], crook: 0, sag: -20 }, { hip: [10, 40], lean: -120, bend: 10, fan: 0.9, hN: [-90, 10, 50], hF: [-60, 60, -40], crook: 0, sag: -30 }].forEach((p, i) => put(pk, 'coatfly' + i, cast(300, 260, 160, 200, empty(p)), 'coat'));
  put(pk, 'coatlie', cast(300, 120, 170, 90, empty({ hip: [16, -4], lean: -96, bend: -6, twist: 30, fan: 0.4, hN: [-84, 4, 58], hF: [-40, 6, -50], crook: 0, sag: -26 }), { floor: 1 }), 'coat');
  // the hat, over and over, and where it comes to rest
  const at = (hr, hd, roll) => { const h = frameOf([0, 0, 0], 26, hd, [0, 0, 0], roll), HS = 1.2, S = { hd: { ...h, at: (f, u, r = 0) => h.at(f * HS, (u - 20) * HS, r * HS), inv: (q) => { const v = V.mul(h.inv(q), 1 / HS); return [v[0], v[1] + 20, v[2]]; } }, p: { yaw: 26, twist: 0, hy: 0, lean: hd, bend: 0, hd: 0, hr: roll, wing: 0 } }, G = []; void hr;
    // (its own axes are taken again from the pose: hat() turns by lean + bend + hd - 5 about the head's own)
    hat(S, (name, solids, mat, x = {}) => G.push({ name, solids, mat, ...x })); return G; };
  [[0, -20, 6], [0, -100, 20], [0, 165, -10], [0, 80, 10]].forEach(([a, d, r], i) => put(pk, 'hat' + i, cast(150, 150, 75, 75, at(a, d, r)), 'hat'));
  put(pk, 'hatlie', cast(150, 90, 75, 60, at(0, -8, 26).map((g) => shift(g, -8)), { floor: 1 }), 'hat');
  // the crook, let go: from standing to lying, about its own foot (the picture's nought)
  [-76, -64, -46, -28, -12, 0].forEach((ca, i) => { const a = ca * rad, u = [cos(a), sin(a), 0], fl = i === 5, G = [], mk = {}, o = [u[0] * 179, -(179 * Math.abs(sin(a)) + i), 0], c1 = V.unit(V.add([1, 0, 0], u, -u[0])), S = { g0: o, u, HK: fl ? [0, 0, 1] : c1, HN: fl ? [0, 1, 0] : V.cross(u, c1), p: { sl: 0, sag: 0, flat: fl ? 1 : 0 } }; crook(S, (name, solids, mat, x = {}) => G.push({ name, solids, mat, ...x }), mk);
    put(pk, 'crook' + i, cast(420, 330, 40, 316, G, { floor: 1 }), 'crook'); });
}
// ---------------------------------------------------------------- small stuff
function small(pk) {
  // a feather coming down: four ways it may lie on the air, and two kinds
  for (const [k, R] of [['a', BLUE], ['b', VIOL]]) [[10, 0.2], [58, 0.9], [150, 0.5], [102, 0.1]].forEach(([g, z], i) => { const D = (k) => { const a = (g + k) * rad; return [cos(a), sin(a), 0.2]; }, d = D(0), e = D(34), up = V.unit([sin(g * rad) * z, -cos(g * rad) * z, 1]), m = [d[0] * 1.5, d[1] * 1.5, 0], q = [feather([-d[0] * 6, -d[1] * 6, 0], d, up, 9, 3.6, { i: 1, R, th: 0.8, dv: 0.04 }), feather(m, e, up, 8.5, 2.8, { i: 1, R, th: 0.8, dv: 0.1 }), cone([-d[0] * 11, -d[1] * 11 + 1, 0], [-d[0] * 5, -d[1] * 5, 0], 0.5, 0.6, 0)]; put(pk, `plume${k}${i}`, cast(40, 40, 20, 20, [{ name: 'q', solids: q, mat: (p, n, v) => plumage(q.slice(0, 2), 0.06)(p, n, v), eps: 0.4 }], { rim: false }), 'plume'); });
  // slates, broken
  for (let i = 0; i < 6; i++) { const fr = frameOf([0, 0, 0], [20, 60, 110, 40, 80, 140][i], [10, 50, -30, 70, -60, 20][i], [0, 0, 0], i * 50), s = 3.4 + (i % 3) * 1.6; put(pk, 'slate' + i, cast(40, 40, 20, 20, [{ name: 's', solids: [box([0, 0, 0], [s * 1.3, s, 1.4], fr, 0.6, 0)], mat: plain(PAL.ENV.stone, [0.16, 0.34, 0.54, 0.74, 0.9]), eps: 0.4 }], { rim: false }), 'slate'); }
  // dust off the points: low, both ways, breaking up as it goes
  for (let k = 0; k < 4; k++) { const O = []; for (let i = 0; i < 9; i++) { const s = i & 1 ? 1 : -1, t = (i >> 1) / 4, x = s * (8 + t * [14, 26, 38, 46][k]), r = [5.4, 7, 6, 3.4][k] * (1 - t * 0.34) * (0.7 + hash(i, k, 3) * 0.5); if (k > 1 && hash(i, k, 7) < 0.2 * k) continue; O.push(ell([x, -r * (0.7 + [0, 0.2, 0.5, 1][k]) - hash(i, 5) * [2, 5, 8, 11][k], (hash(i, 9) - 0.5) * 12], [r * 1.3, r * 0.86, r], frameOf([0, 0, 0], 0, 0), 4)); } put(pk, 'dust' + k, cast(130, 50, 65, 44, [{ name: 'd', solids: O, mat: plain(ASH, [0.1, 0.24, 0.42, 0.62, 0.84], 0.02), eps: 0.6 }], { floor: 1, rim: false }), 'dust'); }
}
export function kit(pk) { rooks(pk); thrown(pk); small(pk); void SL; void clamp; void Img; void PI; }
