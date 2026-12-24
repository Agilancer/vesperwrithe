// The Wood Wraith, made again (24 December 2026), on the engine the beasts of the wood are made on (lycans/_beast.mjs). What is left of
// somebody the trees kept: a long green face with two leaves for ears and a pair of pale horns that turn out and up, white slits of eyes,
// a beard of moss, bare ribs, and one arm a good deal longer than it should be, with a hand of bone at the end of it. He wears a cloak of
// leaves laid like slates, and out of its hem hang six strands of ivy, run as cords through every clip: he has no feet, he hangs in the air.
import { V, clamp, hash, rad, frameOf, axes, ik3, scaled, skinAt, ell, cone, Pic, rim, settle, ink, claws, INK, Img } from '../lycans/_beast.mjs';
import { pose as mix2, springs, clamp2 } from '../lycans/_anim.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, ENV } = PAL;
const LEAF = [BE.leaf[0], ENV.grass[1], ENV.grass[2], ENV.grass[3], ENV.grass[4], ENV.grass[5], BE.leaf[6], BE.leaf[7]], SKIN = [BE.leaf[0], BE.leaf[2], BE.leaf[3], BE.leaf[4], BE.leaf[5], BE.leaf[6]];
const BONE = [BE.tusk[0], BE.tusk[1], BE.tusk[2], BE.tusk[3], BE.quill[5]], BONEF = [BE.wolf[2], BE.tusk[0], BE.tusk[1], BE.tusk[2], BE.tusk[2]], EYE = [BE.leaf[7], BE.quill[5]], MAW = [BE.tar[0], ENV.grass[2], BE.leaf[6], BE.leaf[7]];
const BARK = [BE.root[0], BE.root[0], BE.root[1], BE.root[2], BE.root[3], BE.root[4], ENV.grass[3], ENV.grass[4]];   // his cloak when it is shut: green gone to bark
const HK = 1.3;   // his head is a size up on the rest of him
const CUT = [0.02, 0.22, 0.46, 0.76, 1.0], W = 260, H = 176, OX = 120, OY = 150;
// b: the middle of the chest [x, height]; yaw, cp: turned to the eye, leaning on; hd hy hr: the face below level, turned, tilted; jaw: open; ear: laid
// back; aN aF: the wrist from the shoulder [forward, up, out, then which way the elbow goes]; hN hF: the hand [its slope below level, spread, curl];
// cl: the cloak [how far it stands off him, how far it is drawn round him 0..1]; sw: what the air does to it (sprung)
export function solve(p) {
  const che = frameOf([p.b[0], -p.b[1] - 4, 0], p.yaw, p.cp), nk = che.at(3, 11.4, 0), head = scaled(frameOf(V.add(nk, [1.4 - (p.sink || 0) * 0.3, -4.6 + (p.sink || 0), 0]), p.yaw + (p.hy || 0), p.hd, [0, 0, 0], p.hr || 0), HK), S = { p, che, nk, head };
  const arm = (a, h, s) => { const top = che.at(1.4, 7.6, 8.4 * s), w = V.add(top, [a[0], -a[1], a[2] ?? 4 * s]), k = ik3(top, w, s > 0 ? 15.4 : 13, s > 0 ? 17.4 : 13.6, a[3] !== undefined ? [a[3], a[4], 0.3 * s] : [-0.6, 0.8, 0.35 * s]); return { top, elb: k.mid, wri: k.end, h, s }; };
  S.aN = arm(p.aN, p.hN, 1); S.aF = arm(p.aF, p.hF, -1);
  const sw = p.sw || 0, wr = p.cl[1], o = p.cl[0]; S.c0 = che.at(-2.6 + wr * 3.4, 8, -1 + wr * 2.4); S.c1 = V.add(che.at(-5.4 + wr * 5.6 - o * 0.4, -15.4, -1.4 + wr * 3), [-sw * 7, Math.abs(sw) * -1.6, 0]); S.r0 = 7.6 + wr * 1.6; S.r1 = 9.4 + o - wr * 1.4;
  // where the ivy hangs from: round the hem, the near ones last
  const d = V.unit(V.sub(S.c1, S.c0)); S.hem = [[-0.95, -0.2], [-0.3, -0.9], [0.55, -0.7], [-0.72, 0.62], [0.1, 0.98], [0.84, 0.35]].map(([x, z]) => { const cy = Math.cos(p.yaw * rad), r = S.r1 * 0.94; return V.add(V.add(S.c1, [x * r * cy, 0, z * r * 0.8]), d, 1.5 + (z > 0 ? 1.6 : 0)); });
  return S;
}
function trunk(S) {
  const { che } = S, b = S.p.br || 0;
  return [ell(che.at(3.4, 1.6, 1.6), [6.6 + b * 0.5, 9.4, 7 + b * 0.4], che, 0), ell(che.at(1.6, 8, 0), [5.4, 3.6, 8.8], che, 2), cone(che.at(2, -5, 1.4), che.at(-0.6, -17, 0.6), 4.4, 2.2, 4), cone(che.at(2, 9, 0), S.nk, 3.6, 3, 2)];
}
// the head, along the face from the poll (a), up off the brow (b), out to the near side (r): a long narrow mask of green wood
function skull(h) {
  const E = (a, b, r, rs, k, o) => ell(h.at(a, b, r), V.mul(rs, HK), h, k, o), O = [E(1.4, 3, 0, [6.6, 6, 5.6], 0)];
  for (const s of [1, -1]) O.push(E(7.2, 3.2, 2.7 * s, [2.7, 1.5, 2.7], 0.6, { v: 0.14 }), E(5.8, -1.7, 3.5 * s, [2.9, 2.7, 2], 0.8, { v: 0.06 }));   // the shelf of the brow, the cheekbone
  O.push(cone(h.at(7.4, 1.6, 0), h.at(9.4, -2.8, 0), 1.5 * HK, 1.9 * HK, 0.8)); return O;                                                          // the nose, a knot
}
// the jaw is let down, not swung: a long hollow under the cheekbones, as deep as he is loud
const jawOf = (S) => { const h = S.head, o = (S.p.jaw || 0) / 50, at = (a, b, r) => h.at(a - o * 0.8 * (-b / 6), b - o * 7.4 * clamp((-b - 1) / 4), r); return { at, o, O: [cone(at(1.6, -2.6, 2.6), at(6.4, -6.4, 0.9), 2.5, 2.1, 0), cone(at(1.6, -2.6, -2.6), at(6.4, -6.4, -0.9), 2.5, 2.1, 1.6), ...(o > 0.3 ? [1, -1].map((s) => cone(h.at(3.4, -2.4, 4 * s), at(3.6, -5, 2.8 * s), 1.7, 1.5, 0.6)) : [])] }; };
function armOf(a, far) { const d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wri, a.elb)), o = V.unit(V.sub(a.elb, V.mix(a.top, a.wri))), k = far ? 0.9 : 1; return [ell(a.top, [3.8 * k, 3.8 * k, 3.6 * k], axes([0, 0, 0], [1, 0, 0], [0, -1, 0], [0, 0, 1]), 0), cone(a.top, V.add(a.elb, d1, -2), 3.1 * k, 2.3 * k, 2), cone(V.add(a.elb, d1, -2), V.add(a.elb, d2, 2), 2.8 * k, 2.9 * k, 1.4), cone(V.add(a.elb, d2, 1), a.wri, 2.7 * k, 1.9 * k, 1.2), cone(V.add(a.elb, o, 1), V.add(V.add(a.elb, o, 5.4), d1, 2.4), 1.7 * k, 0.5, 0.8)]; }   // the last: a dead twig at the elbow
function handOf(a, S, far) {
  const [sl, sp, cu] = a.h, z = far ? 0.86 : 1.1, f = frameOf(a.wri, S.p.yaw * 0.5, sl), O = [cone(a.wri, f.at(3 * z, 0, 0), 2 * z, 2.6 * z, 0), ell(f.at(4 * z, 0, 0), [3.4 * z, 2.7 * z, 3.6 * z], f, 1)], N = [];
  for (const [i, l] of [[-1.5, 0.94], [-0.5, 1.1], [0.5, 1.06], [1.5, 0.9]]) { const an = i * 15 * sp, c1 = an + cu * 26, c2 = an + cu * 74, D = (t) => V.unit(f.dirOf(Math.cos(t * rad), -Math.sin(t * rad), -i * 0.16)), k0 = f.at(6 * z, -i * 1.5 * z, -i * 1.2), k1 = V.add(k0, D(c1), 5.2 * l * z), k2 = V.add(k1, D(c2), 5.8 * l * z); N.push([k0, k1, k2]); }
  { const k0 = f.at(2.4 * z, -2 * z, 2 * a.s), k1 = f.at(4.6 * z, -5.4 * z, 2.6 * a.s), k2 = f.at(7.6 * z, -7 * z, 2.4 * a.s); N.push([k0, k1, k2]); }
  return { O, N };
}

export function draw(p) {
  const hd = p.part && p.part.fall && !p.only ? draw({ ...p, part: undefined, heap: undefined, only: 1, raw: 1 }) : null, body = !p.only && !p.gone, face = !p.gone && !hd || p.only;
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => G.push({ name, solids, R: SKIN, cuts: CUT, ...o }), up = axes([0, 0, 0], [1, 0, 0], [0, -1, 0], [0, 0, 1]), far = -0.2;
  if (p.mask) { S.head = scaled(frameOf([p.mask[0], -p.mask[1], 26], 24, p.mask[2], [0, 0, 0], p.mask[3]), HK); }
  const h2 = S.head;
  if (body) {
    const Cd = V.unit(V.sub(S.c1, S.c0)); add('cloak', [cone(S.c0, S.c1, S.r0, S.r1, 0), ell(V.add(S.c0, Cd, 1), [S.r0 * 0.96, 6.6, 9.6], S.che, 3)], { R: p.cl[1] > 0.6 ? BARK : LEAF, cuts: [0.02, 0.2, 0.42, 0.72, 1.0], facet: up, hard: 0.4, dv: -0.14, keep: (P) => { if (V.dot(V.sub(P, S.c1), Cd) >= 2) return false; if (p.cl[1] > 0.5) return true; const q = S.che.inv(P); return q[0] < 1.8 || q[1] < -11 - q[0] * 0.4; } });
    if (p.cl[1] < 0.8) add('trunk', trunk(S), { facet: () => S.che, hard: 0.5, dv: -0.12, mat: (P) => { const c = S.che.inv(P); if (c[0] < 0.6 || c[1] > 6.4 || c[1] < -7) return {}; const u = c[1] + (c[0] - 4) * 0.5, k = ((u % 4) + 4) % 4; return k < 1.9 ? { R: BONE, cuts: [0.2, 0.44, 0.78, 1.2], dv: 0.02 } : { dv: -0.34 }; } });
    for (const [a, f] of [[S.aF, 1], [S.aN, 0]]) { const w = handOf(a, S, f); a.hand = w; if (p.cl[1] > 0.8) continue; add('arm' + f, armOf(a, f), { dv: f ? far : 0.03, facet: (P, q) => (q.t === 1 ? axes([0, 0, 0], V.unit(V.cross([0, 0, 1], V.unit(q.d))), V.mul(V.unit(q.d), -1), [0, 0, 1]) : S.che), hard: 0.45, eps: 0.5 }); add('hand' + f, w.O, { R: f ? BONEF : BONE, cuts: [0.14, 0.38, 0.7, 1.1], eps: 0.4, ao: 0.3 }); }
  }
  if (face || p.mask) {
    const J = jawOf(S); S.jaw = J; add('jaw', J.O, { dv: -0.06, eps: 0.5 }); if ((p.jaw || 0) > 8) add('gullet', [cone(h2.at(6, -3, 0.6), J.at(5.6, -5.2, 0.6), 3, 2.6, 0)], { R: MAW, mat: (P) => { const [, b, r] = h2.inv(P), m = -4.4 - J.o * 3.4, q = Math.hypot((b - m) / (1.4 + J.o * 2.6), r / 2.6); return { i: J.o > 0.5 && b < m - 0.9 - J.o * 2 && Math.abs(r) < 1.9 && q < 1.5 ? (Math.abs(r) < 0.8 ? 3 : 2) : 0 }; }, noShadow: true, noSeam: true });
    add('head', skull(h2), { facet: h2, hard: 0.6, eps: 0.5, dv: 0.05, selfSeam: 3, mat: (P) => { const [a, b, r] = h2.inv(P); return a > 6 && Math.abs(b - 0.6) < 1.6 && Math.abs(r) > 1.2 ? { dv: -0.42 } : {}; } });
  }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.5), L = Q.bake(); Q.keep = new Set(); ribs(L, Q);
  if (body) dress(L, Q, S, p, face); if (p.mask) heap(L, Q, p.heap, 0); if (p.only || p.mask) { ears(L, Q, S, p); horns(L, Q, S, p); eyes(L, Q, S, { shut: 1, ...p }); }
  if (p.part) comeApart(L, Q, p.part); if (p.heap) heap(L, Q, p.heap, p.mask ? 1 : 2); if (hd) { for (let i = 0; i < hd.L.d.length; i++) if (hd.L.d[i]) { L.d[i] = hd.L.d[i]; Q.keep.delete(i); } for (const i of hd.Q.keep) Q.keep.add(i); }
  if (p.raw) return { L, Q };
  rim(L, BE.batFur[1], { floor: 1e9, max: 200, keep: Q.keep }); for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0;
  settle(L, Q.keep); ink(L); for (const m of p.smear || []) claws(L, Q, m); if (p.loose) loose(L, Q, p.loose);
  return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// a rib shows as a rib or not at all: no chips of bone between a leaf and an arm
function ribs(L, Q) {
  const seen = new Set(), on = (i) => { const g = Q.groups[Q.g[i]] || Q.groups[Q.g[i] - 1]; return g && g.name === 'trunk' && BONE.includes(L.d[i]); };
  for (let i = 0; i < L.d.length; i++) { if (seen.has(i) || !on(i)) continue; const C = [i]; seen.add(i); for (let k = 0; k < C.length; k++) for (const d of [1, -1, W, -W]) { const n = C[k] + d; if (!seen.has(n) && on(n)) { seen.add(n); C.push(n); } } if (C.length < 8) for (const k of C) L.d[k] = SKIN[1]; }
}
// one leaf: a wedge with a lit half and a stalk; d its way, tone its step on the ramp
function leaf(L, Q, P, d, len, w, b, o = {}) {
  const R = o.R || LEAF, t = clamp(b, 1, 6), u = V.unit([d[0], d[1], 0]), was = o.rib && L.d.slice(); Q.lock(L, P, d[0], d[1], len, w, R, t, { up: 2, line: 1, root: 0.1, ...o });
  if (was) for (let i = 2.5; i < len * 0.62; i += 0.5) { const k = Math.floor(P[1] + u[1] * i + OY) * W + Math.floor(P[0] + u[0] * i + OX); if (L.d[k] && L.d[k] !== was[k]) L.d[k] = R[clamp(t + (t < 3 ? 1 : -1), 1, 7)]; }   // the rib of it
}
// the ivy: a cord of six joints with a leaf at each, this side and that; the last a long one
function ivy(L, Q, P, far, i0) {
  for (let i = P.length - 2; i >= 0; i--) { const a = P[i], b = P[i + 1], d = V.unit([b[0] - a[0], b[1] - a[1], 0]), sd = (i + i0) & 1 ? 1 : -1, t = i / (P.length - 1), n = [-d[1] * sd, d[0] * sd], last = i === P.length - 2;
    leaf(L, Q, [a[0], a[1], a[2]], [d[0] + n[0] * (last ? 0.06 : 0.32), d[1] + n[1] * (last ? 0.06 : 0.32)], last ? 6.4 : 9.4 - t * 2, last ? 3.4 : 7 - t * 3, (far ? 1 : 2) + (!far && i > 0 && !last && hash(i, i0, 3) > 0.6 ? 1 : 0), { curl: (hash(i, i0, 5) - 0.5) * 0.5 }); }
}
function dress(L, Q, S, p, face) {
  const { che, head: h } = S, J = (i, k) => hash(i, k, 11) - 0.5, wr = p.cl[1], grp = (n) => Q.groups.find((g) => g && g.name === n), ck = grp('cloak'), d = V.unit(V.sub(S.c1, S.c0)), set = [], sw = p.sw || 0;
  const tone = (n) => { const l = n[0] * 0.48 - n[1] * 0.62 + n[2] * 0.62; return l > 0.85 ? 2 : l > 0.4 ? 1 : l > 0 ? 0 : -1; };
  if (p.ivy) p.ivy.forEach((P, i) => ivy(L, Q, P, i < 3, i));
  // the cloak: rows from the hem up, each leaf between two of the row under it. Where it is open the chest shows
  const rows = 5, len = V.len(V.sub(S.c1, S.c0)); for (let r = rows - 1; r >= 0; r--) { const c = V.add(S.c0, d, -4.4 + r * (len + 4) / (rows - 1) + 0), nA = 6;
    for (let j = 0; j < nA; j++) { const t = (j + (r & 1) * 0.5) * 34 - 18, dr = [-Math.cos(t * rad), 0, Math.sin(t * rad)]; if (wr < 0.5 && t > (r < 3 ? 82 : 110 + r * 6)) continue; const { s, n } = skinAt(ck, c, dr); if (n[2] < -0.35) continue;
      const out = n[0] * (r === rows - 1 ? 0.75 : 0.3) - sw * 0.3; set.push([V.add(s, d, J(j + 3, r + 5) * 3.4), [d[0] + out + J(r, j) * 0.42, d[1], 0], 14 + J(j, r) * 3, 7.8 + J(r + 9, j) * 1.4, 3 + tone(n), 1.6 + (rows - r) * 0.7]); } }
  for (const [s, dd, l, w, b, u] of set) leaf(L, Q, s, dd, l, w, b, { up: u, curl: J(Math.round(l * 9), 3) * 0.7, line: b > 2 ? 2 : 0, rib: b > 3, ...(wr > 0.6 ? { R: BARK } : {}) });
  // the ruff at his neck: five leaves that stand out from under his jaw
  if (wr < 0.8) for (const [f, u, r, dx, dy, l, b] of [[-3, 11, -3, -1, -0.1, 10, 3], [-2.6, 10.4, 5, -0.9, 0.35, 11, 4], [-0.6, 9.8, 8, -0.5, 0.75, 10.6, 5], [2.2, 9.6, 8, -0.05, 1, 9, 5]]) leaf(L, Q, che.at(f, u, r), [dx, dy], l, 7, b, { up: 5 });
  // leaves on the shoulder of the long arm
  if (wr < 0.8) { const a = S.aN, v = V.unit(V.sub(a.elb, a.top)); leaf(L, Q, V.add(a.top, [-1.4, -2.6, 3]), [v[0] - 0.5, v[1] + 0.2], 10, 6.6, 5, { up: 4 }); leaf(L, Q, V.add(a.top, [1, -2.8, 3.4]), [v[0] + 0.2, v[1] + 0.2], 9, 6, 5, { up: 5 }); }
  const J2 = S.jaw, dn = [-(p.sw || 0) * 0.8 + (p.beard || 0), 1];
  if (wr < 0.8 && face) for (const [a, b, r, l, w, t] of [[2.6, -3.6, 3, 6, 4.4, 3], [7.4, -6, 0, 7, 4, 3], [5, -5.4, 2, 7, 4.4, 4], [6.8, -6.4, 1.2, 9, 4.6, 5]]) Q.lock(L, J2.at(a, b, r), dn[0] + (a - 5) * 0.05, dn[1], l, w, LEAF, t, { up: 6, line: 1, root: 0, curl: (p.sw || 0) * -0.5 });
  if (face) { ears(L, Q, S, p); horns(L, Q, S, p); eyes(L, Q, S, p); }
  if (wr < 0.8) for (const [a, f] of [[S.aF, 1], [S.aN, 0]]) for (const q of a.hand.N) Q.spike(L, q, f ? 2.3 : 2.9, f ? BONEF : BONE, { base: f ? 2 : 3, up: 3 });
}
function ears(L, Q, S, p) {
  const h = S.head, e = p.ear || 0; for (const [s, l] of [[-1, 17], [1, 20]]) { const P = s < 0 ? h.at(5.2, 6, -4) : h.at(-2.4, 5, 4), a = s < 0 ? h.dirOf(0.62 - e * 0.55, 1 - e * 0.2, -0.2) : h.dirOf(-0.78 - e * 0.8, 1 - e * 0.55, 0.2); leaf(L, Q, [P[0], P[1], P[2] - (s < 0 ? 9 : 3)], a, p.sink ? l - 4 : l, p.sink ? 7 : 8.4, (s < 0 ? 3 : 4) - (p.sink ? 2 : 0), { up: s < 0 ? 1 : 3, R: LEAF, root: 0.04, curl: s < 0 ? 0.2 : -0.18 });
    const n = l - 5; for (let i = 3; i < n; i++) { const X = Math.floor(P[0] + a[0] * i + OX), Y = Math.floor(P[1] + a[1] * i + OY), k = Y * W + X; if (L.d[k]) { L.d[k] = LEAF[s < 0 ? 2 : p.sink ? 3 : 6]; Q.keep.add(k); } } }
}
// the horns: from the brow out and up, and curled back over the foot of the ear
function horns(L, Q, S, p) { const h = S.head; for (const s of [-1, 1]) Q.spike(L, [h.at(3, 6.4, 2.8 * s), h.at(6.2, 9, 4.6 * s), h.at(5.4, 12.6, 6.4 * s), h.at(1.8, 14.2, 7.2 * s), h.at(-1.4, 12.6, 7.4 * s)], s < 0 ? 3.4 : 4.2, s < 0 ? BONEF : BONE, { base: s < 0 ? 2 : 3, up: s < 0 ? 0 : 6 }); }
function eyes(L, Q, S, p) {
  const h = S.head, px = (x, y, c) => { const k = (y + OY) * W + x + OX; if (L.d[k]) { L.d[k] = c; Q.keep.add(k); } }, sh = p.shut || 0;
  if (p.sink) return;   // sunk in his cloak: not a line of a face
  for (const s of [-1, 1]) { const q = h.at(7.4, 0.9, 3 * s), F = h.N[2] * s; if (s < 0 && h.F[2] < 0.12) continue; const x = Math.floor(q[0]), y = Math.floor(q[1]), n = s > 0 ? 4 : 3; for (let i = -1; i <= n; i++) { px(x + i - 1, y - 1, SKIN[0]); px(x + i - 1, y + 1, SKIN[0]); px(x + i - 1, y, SKIN[0]); } if (sh) continue; for (let i = 0; i < n; i++) px(x + i - 1, y, i ? EYE[1] : EYE[0]); if (p.wide) for (let i = 0; i < n; i++) px(x + i - 1, y + 1, EYE[0]); }
}
// ---------------------------------------------------------------- he comes apart: whole leaves at a time, off the hem first, round and away
// k 0..1 how much of him has gone; way: which way they go; seed
const cellOf = (x, y) => { let m = 1e9, b = [0, 0]; const cx = Math.floor(x / 7), cy = Math.floor(y / 7); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const u = cx + i, v = cy + j, d = (u * 7 + hash(u, v, 1) * 7 - x) ** 2 + (v * 7 + hash(u, v, 2) * 7 - y) ** 2; if (d < m) { m = d; b = [u, v]; } } return b; };
function comeApart(L, Q, { k, fall = 0, way = -1 }) {
  const off = new Map(), x0 = OX; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!L.d[i]) continue; const [u, v] = cellOf(x, y), g = hash(u, v, 4) * 0.55 + 0.45 * clamp((OY - v * 7) / 74); const gone = g < k * 1.08; if (gone) { L.d[i] = 0; Q.g[i] = 0; Q.z[i] = -1e6; Q.keep.delete(i); off.set(u + ',' + v, [u, v, g]); } }
  for (const [u, v, g] of off.values()) { const age = clamp((k - g) * 1.5), r = hash(u, v, 6); if (r < 0.36 || age > 0.62 + r * 0.3) continue; const a = r * 9 + age * 3.4 * way, x = u * 7 + 3 - x0, y = v * 7 + 3 - OY; const P = fall ? [x + Math.sin(a) * 6 * age, Math.min(-3, y + age * age * 90), 30] : [x + way * age * 40 * (0.5 + r) + Math.cos(a) * 9 * age, y - Math.sin(a) * 12 * age - age * 22, 30]; leaf(L, Q, P, [Math.cos(a * 1.7), Math.sin(a * 1.7)], 7 - age * 1.6, 4.8 - age, 3 + Math.floor(r * 3), { root: 0 }); }
}
// leaves loose in the air about him: [x, y, way, step]
function loose(L, Q, T) { for (const [x, y, a, b, l = 8] of T) { const q = new Pic(W, H, OX, OY), im = new Img(W, H); q.keep = new Set(); q.lock(im, [x, y, 40], Math.cos(a), Math.sin(a), l, l * 0.68, LEAF, b, { root: 0, up: 0 }); ink(im); for (let i = 0; i < im.d.length; i++) if (im.d[i] && !L.d[i] && Math.floor(i / W) < OY) L.d[i] = im.d[i]; } }
// what is left of him: a drift of leaves, some of them lit, and his mask on it. part 0 the back of it, 1 the front, 2 all
function heap(L, Q, k, part) {
  const N = Math.round(34 * k); for (let i = 0; i < N; i++) { if (part < 2 && (i > N * 0.62) !== !!part) continue; const t = hash(i, 1, 9), x = (t - 0.5) * 50 * (0.6 + k * 0.4) - 1, u = i / N, y = -9 * k * (1 - u) * Math.max(0, 1 - (x / 27) ** 2) - 2.4, a = (x < 0 ? Math.PI - 0.15 : 0.15) + (hash(i, 3, 9) - 0.5) * 1.3; leaf(L, Q, [x, y, 18 + i * 0.5], [Math.cos(a), Math.sin(a) * 0.55 + 0.1], 10.5, 7, 2 + Math.round(u * 2 + hash(i, 4, 9) * 1.4), { up: 1, line: 0, rib: hash(i, 5, 9) > 0.5 }); }
}

// ---------------------------------------------------------------- the ivy, run as cords: six joints each, light, held back by the air, a slow draught through them
const NODES = 6, LINK = 4.2;
function cords(get, N, runs, marks, settleFirst) {
  const n = 6, K = Array.from({ length: n }, () => ({ P: null, O: null })), out = new Map(); let clock = 0;
  const tick = (hem, dx, dy) => { clock++; for (let c = 0; c < n; c++) { const k = K[c], h = hem[c], len = LINK * [0.95, 0.66, 0.42, 1, 0.66, 0.36][c]; if (!k.P) { k.P = Array.from({ length: NODES }, (_, i) => [h[0], h[1] + i * len]); k.O = k.P.map((q) => [...q]); }
    const { P, O } = k; for (let i = 1; i < NODES; i++) { const q = P[i], o = O[i], vx = (q[0] - o[0]) * 0.86, vy = (q[1] - o[1]) * 0.86; O[i] = [q[0], q[1]]; P[i] = [q[0] + vx - 0.035 - dx * 0.34 + Math.sin(clock * TAU2 + c * 1.9 - i * 0.7) * 0.05 * i, q[1] + vy + 0.12 + dy * 0.2]; }
    for (let r = 0; r < 14; r++) { P[0] = [h[0], h[1]]; for (let i = 0; i + 1 < NODES; i++) { const a = P[i], b = P[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 0.01, d = (l - len) / l, wa = i ? 0.5 : 0, wb = i ? 0.5 : 1; a[0] += ex * d * wa; a[1] += ey * d * wa; b[0] -= ex * d * wb; b[1] -= ey * d * wb; } } } };
  let TAU2 = (2 * Math.PI) / 48; if (settleFirst) for (let t = 0; t < 96; t++) { const g = get(-1); tick(g.hem, 0, 0); }
  for (let r = 0; r < runs; r++) for (let t = 0; t < N; t++) { const g = get(t); tick(g.hem, g.dx, g.dy); if (r === runs - 1 && marks.has(t)) out.set(t, K.map((k, c) => k.P.map((q) => [q[0], q[1], g.hem[c][2] - 2]))); }
  return out;
}

// ---------------------------------------------------------------- how he moves: he does not walk, he is let down and drawn up
export const IDLE = { b: [-2, 42], yaw: 30, cp: 8, hd: 10, hy: -2, hr: 0, jaw: 0, ear: 0.1, br: 0, aN: [21, -20, 8, -0.9, 0.6], aF: [1, -23, -7], hN: [6, 0.9, 0.3], hF: [74, 0.8, 0.4], cl: [1, 0], sw: 0 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o });
const SPR = { K: { s: [0.05, 0.2], b: [0.07, 0.24] }, hang: (n, o, v) => ({ s: [clamp2(v * 0.55, -1, 1.2), (n.cp - o.cp) * 0.01], b: [clamp2(-v * 0.3, -0.8, 0.8), (n.hd - o.hd) * -0.01] }), put: (p, s) => ({ ...p, sw: (p.sw || 0) + s.s, beard: (p.beard || 0) + s.b }) };
// the wail: he draws it in, all of him, then it goes out of him
const DRAW = P({ b: [-6, 41.0], cp: 16, hd: 34, ear: 0.7, br: 1, aN: [10, -22, 9, -0.9, 0.5], aF: [15, -15, -3], hN: [-44, 2.4, 0.05], hF: [-24, 2.0, 0.1], cl: [-1, 0.2] });
const WAIL = P({ b: [1, 44.0], cp: -4, hd: -4, hy: 26, jaw: 46, wide: 1, ear: 0, br: 1.6, aN: [6, -20, 14, -0.8, 0.5], aF: [18, -14, -10], hN: [40, 1.8, 0.2], hF: [20, 1.8, 0.2], cl: [3.4, 0] });
const BACK = P({ b: [-6, 44.0], yaw: 42, cp: -4, hd: 8, hy: -14, jaw: 14, ear: 0.6, aN: [-17, 20, 9, -0.6, 0.4], aF: [20, -10, -5], hN: [-120, 1.3, 0.5], cl: [2, 0] });
const RAKE = P({ b: [6, 39.0], yaw: 18, cp: 26, hd: 18, jaw: 22, ear: 0.8, aN: [30, -10, 0, 0.1, 1], aF: [-2, -22, -6], hN: [30, 1.4, 0.35], hF: [80, 0.8, 0.6], cl: [2, 0] });
// the leaf-fall: both hands up into the air over him, and down
const LIFT = P({ b: [-2, 45.0], yaw: 30, cp: -8, hd: -12, hy: 10, jaw: 10, wide: 1, ear: 0, br: 1.2, aN: [-19, 26, 13, -0.9, -0.2], aF: [20, 25, -8, 0.6, -0.2], hN: [-78, 1.7, 0.3], hF: [-70, 1.7, 0.3], cl: [3, 0] });
const CAST = P({ b: [1, 40.0], yaw: 26, cp: 18, hd: 26, jaw: 20, ear: 0.8, aN: [24, -16, 8, -0.4, 0.9], aF: [24, -14, -8], hN: [54, 1.7, 0.2], hF: [50, 1.7, 0.2], cl: [2, 0] });
// the bole: the cloak drawn round him to the chin, and his face down in it: he might be a stump somebody hung up
const BOLE = P({ b: [-2, 39.0], yaw: 24, cp: 2, hd: 44, hy: 2, ear: 2.6, shut: 1, sink: 10, cl: [-1.4, 1], aN: [6, -8, 8], aF: [6, -8, -2] });
const ring = (n, t, r, y0, k = 1) => Array.from({ length: n }, (_, i) => { const a = t + (i / n) * Math.PI * 2; return [Math.cos(a) * r + 2, y0 + Math.sin(a) * r * 0.3 - (i & 1) * 5, a + 1.4 * k, 4 + (i % 3)]; });
const CLIPS = {
  idle: { loop: 1, keys: () => Array.from({ length: 8 }, (_, j) => { const a = (j / 8) * 2 * Math.PI, s = Math.sin(a), c = Math.sin(a - 0.9), d = Math.sin(a - 1.6); return [6, P({ b: [-2 + d * 0.4, 42.0 + s * 1.5], br: 0.4 + c * 0.5, hd: 12 - c * 2.4, cp: 8 + d * 1.6, aN: [21 + c, -20 + c * 2.4, 8, -0.9, 0.6], aF: [1 - d, -23 + d * 1.4, -7], hN: [6 - d * 9, 0.9 + s * 0.2, 0.34 - c * 0.12], hF: [74 - d * 8, 0.8, 0.4 + s * 0.1], ear: 0.1 + (j === 5 ? 0.25 : 0) })]; }) },
  move: { loop: 1, keys: () => Array.from({ length: 8 }, (_, j) => { const a = (j / 8) * 2 * Math.PI, s = Math.sin(a), c = Math.sin(a - 0.9), d = Math.sin(a - 1.6); return [5, P({ b: [0 + d * 0.5, 41.0 + s * 1.7], cp: 24 + d * 2, hd: 14 - c * 2, ear: 0.5 + c * 0.1, br: 0.3, aN: [25 + c * 2, -10 + c * 2.6, 6, -0.7, 0.8], aF: [-2 - d * 1.6, -22 + d * 2, -7], hN: [-4 - d * 10, 1.2, 0.26], hF: [70 - d * 8, 0.8, 0.5], cl: [1.6 + s * 0.6, 0] }), 5]; }) },
  start: { keys: () => [[5, mix2(I, P({ b: [0, 41.0], cp: 24, hd: 14, ear: 0.5, aN: [25, -10, 6, -0.7, 0.8], aF: [-2, -22, -7], hN: [-4, 1.2, 0.26], hF: [70, 0.8, 0.5], cl: [1.6, 0] }), 0.5), 2]] },
  turn: { spring: { from: -1 }, keys: () => [[4, P({ yaw: 74, hy: -8, cp: 6, aN: [8, -20, 10], aF: [-4, -20, -6], hN: [40, 0.8, 0.4], cl: [2, 0], sw: -0.3 })], [5, P({ yaw: 48, hy: -6, aN: [14, -19, 9] })]] },
  wail: { keys: () => [[6, mix2(I, DRAW, 0.6)], [10, DRAW], [10, P({ b: [-7, 40.0], hd: 38, br: 1.8, cl: [-1.6, 0.25] }, DRAW)], [4, P({ b: [3, 45.0], jaw: 50 }, WAIL)], [6, WAIL], [6, P({ jaw: 38, hr: 4, b: [0.6, 43.4] }, WAIL)], [6, P({ jaw: 46, hr: -3, b: [1, 44.0] }, WAIL)], [6, P({ jaw: 24, br: 0.6, b: [0, 42.6], cl: [2, 0] }, WAIL)], [8, mix2(WAIL, I, 0.7)]] },
  claw: { keys: () => [[6, mix2(I, BACK, 0.6)], [8, BACK], [7, P({ b: [-7.6, 44.4], jaw: 20, aN: [-19, 21, 9, -0.6, 0.4] }, BACK)], [4, P({ b: [9, 38.0] }, RAKE), 8, { sm: [['aN', 0.05, 13, undefined, 3, [1, 0]]] }], [5, RAKE, 2], [7, P({ b: [3, 39.0], aN: [8, -30, 9, -0.2, 1], hN: [84, 1.2, 0.5], jaw: 8, cp: 22 }, RAKE)], [8, mix2(RAKE, I, 0.65)]], hit: { 3: [6, -80, 50, 56], 4: [14, -62, 42, 48] } },
  rain: { keys: () => [[6, mix2(I, LIFT, 0.45)], [7, P({ b: [-2, 43.6] }, LIFT), 0, { lo: ring(4, 0.4, 13, -76) }], [7, P({ b: [-2, 45.6] }, LIFT), 0, { lo: ring(6, 1.5, 17, -82) }], [7, P({ hr: 4 }, LIFT), 0, { lo: ring(7, 2.6, 21, -86) }], [7, P({ b: [-2, 45.8], hr: -3, jaw: 16 }, LIFT), 0, { lo: ring(8, 3.7, 25, -90) }], [4, mix2(LIFT, CAST, 0.7)], [7, CAST], [9, P({ b: [0, 41.0], jaw: 8 }, CAST)], [8, mix2(CAST, I, 0.65)]] },
  bolein: { keys: () => [[4, mix2(P({ cl: [2, 0.3] }), BOLE, 0.4)], [4, P({ cl: [2.6, 0.9], hd: 34, ear: 1, sink: 6 }, BOLE), 0, { lo: [[17, -52, -0.6, 4], [22, -38, 0.5, 5], [-22, -46, 2.6, 4], [18, -22, 1.1, 4, 7]] }]] },
  bole: { loop: 1, keys: () => Array.from({ length: 4 }, (_, j) => [9, P({ b: [-2, 39.0 + Math.sin(j * Math.PI / 2) * 0.8], cl: [-1.4 + Math.sin(j * Math.PI / 2 - 0.8) * 0.5, 1] }, BOLE)]) },
  bolehit: { keys: () => [[3, P({ b: [-5, 39.0], cp: -8, cl: [-0.6, 1], hr: 5 }, BOLE), 0, { lo: [[16, -46, -0.5, 5], [20, -34, 0.4, 4], [15, -24, 1, 5]] }], [5, P({ b: [-3, 39.0], cp: -2, cl: [1.6, 1] }, BOLE), 0, { lo: [[23, -46, 0.4, 5, 7], [27, -26, 1.2, 4, 7], [19, -14, 1.5, 5, 7]] }]] },
  boleout: { keys: () => [[4, P({ cl: [4, 0.85], hd: 24, ear: 0.4, shut: 0 }, BOLE)], [5, P({ b: [-2, 43.0], cl: [4, 0], cp: -2, jaw: 10, aN: [14, -4, 14, -0.9, 0.4], aF: [18, -6, -10], hN: [-20, 1.8, 0.1], hF: [-20, 1.8, 0.1] })], [6, mix2(P({ cl: [2.4, 0] }), I, 0.5)]] },
  hurt: { keys: () => [[4, P({ b: [-7, 44.0], cp: -14, hd: -14, hr: 10, jaw: 30, wide: 1, ear: 0.9, aN: [22, 4, 12, -0.4, 0.9], aF: [25, -9, -8], hN: [-20, 1.8, 0.2], hF: [8, 1.8, 0.2], cl: [3, 0] }), -4, { lo: [[-16, -58, -2.4, 5], [-20, -44, 2.8, 4]] }], [6, P({ b: [-5, 41.0], cp: 10, hd: 26, hr: 5, jaw: 14, ear: 0.7, aN: [16, -14, 11], aF: [15, -14, -7] }), -2, { lo: [[-24, -52, 2.7, 5, 7], [-25, -32, 2.2, 4, 7]] }], [5, mix2(P({ b: [-3, 41.0], hd: 20 }), I, 0.6)]] },
  // he is not there: the leaves go off the way he was not looking
  out: { keys: () => [[4, P({ b: [-3, 43.0], cl: [3, 0], ear: 0.8, hd: 22, aN: [10, -12, 12], aF: [12, -14, -4] }), 0, { part: { k: 0.12 } }], [4, P({ b: [-3, 44.0], cl: [3.6, 0], ear: 1, hd: 26, aN: [6, -8, 12], aF: [10, -10, -4] }), 0, { part: { k: 0.4 } }], [4, P({ b: [-3, 45.0], cl: [4, 0], ear: 1, hd: 28, aN: [6, -6, 12], aF: [10, -8, -4] }), 0, { part: { k: 0.68 } }], [4, P({ b: [-3, 45.0], cl: [4, 0], ear: 1, hd: 28, aN: [6, -6, 12], aF: [10, -8, -4] }), 0, { part: { k: 0.92 } }], [4, P({ b: [-3, 45.0], cl: [4, 0], ear: 1, hd: 28 }), 0, { part: { k: 1.2 } }]] },
  back: { keys: () => { const B = P({ b: [-2, 44.0], cl: [4, 0], cp: 0, ear: 0.3, hd: 6, jaw: 12, wide: 1, aN: [16, 2, 12, -0.9, 0.3], aF: [18, -2, -8], hN: [-20, 1.7, 0.2], hF: [-10, 1.7, 0.2] }); return [[4, B, 0, { part: { k: 1.16, way: 1 } }], [4, B, 0, { part: { k: 0.86, way: 1 } }], [4, B, 0, { part: { k: 0.56, way: 1 } }], [4, B, 0, { part: { k: 0.26, way: 1 } }], [5, mix2(B, I, 0.4)]]; } },
  // and at the last he comes apart for good, and falls as leaves fall
  death: { hold: 1, keys: () => { const T = P({ b: [-6, 45.0], cp: -18, hd: -24, hr: 8, jaw: 46, wide: 1, ear: 0.8, aN: [17, 17, 12, -0.6, 0.6], aF: [25, 2, -8], hN: [-60, 1.9, 0.2], hF: [-20, 1.9, 0.2], cl: [4, 0] }), D = (k, y, h, o = {}) => P({ b: [-5, y], cp: 6, hd: 34, hr: 8, jaw: 20, ear: 0.9, aN: [14, -18, 10], aF: [12, -20, -6], hN: [60, 0.8, 0.6], hF: [70, 0.8, 0.6], cl: [2, 0], ...o });
    return [[5, T, -3], [6, P({ b: [-6, 44.0], jaw: 38 }, T), 0, { part: { k: 0.1, fall: 1 } }], [5, D(0, 38), 0, { part: { k: 0.3, fall: 1 } }], [5, D(0, 34), 0, { part: { k: 0.5, fall: 1 }, heap: 0.3 }], [5, D(0, 28, 0, { shut: 1, jaw: 8 }), 0, { part: { k: 0.7, fall: 1 }, heap: 0.6 }], [5, D(0, 20, 0, { shut: 1, jaw: 4 }), 0, { part: { k: 0.88, fall: 1 }, heap: 0.85 }], [8, P({ gone: 1 }), 0, { heap: 1, mask: [-3, 13, -8, 14] }], [30, P({ gone: 1 }), 0, { heap: 1, mask: [-3, 9, -22, 18] }]]; } },
};
// what is painted, for the blade to find: the box round him without cloak's edge, ears, horns or hands
function bodyOf(S) { const c = S.che, h = S.head, x0 = Math.min(c.o[0] - 11, S.c1[0] - 9), x1 = Math.max(c.o[0] + 11, h.at(8, 0)[0]), y0 = h.at(2, 9)[1], y1 = Math.max(S.c1[1] + 12, c.o[1] + 28); return [Math.round(x0), Math.round(y0), Math.round(x1 - x0), Math.round(Math.min(-3, y1) - y0)]; }
export function clipOf(name) {
  const c = CLIPS[name], src = c.keys(), n = src.length, out = { frames: [], dur: src.map((k) => k[0]), loop: !!c.loop, hold: !!c.hold, body: [] };
  const P2 = springs(src, { loop: !!c.loop, ...SPR, ...(c.spring || {}) }), at = []; let N = 0; for (let j = 0; j < n; j++) { at[j] = N + src[j][0] / 2; N += src[j][0]; }
  const poseAt = (u) => { let j = 0; while (j < n - 1 && at[j + 1] <= u) j++; const loop = !!c.loop, wrap = N - at[n - 1] + at[0]; if (u < at[0]) return loop ? solve(mix2(P2[n - 1], P2[0], (u + N - at[n - 1]) / wrap)) : solve(P2[0]); if (j === n - 1) return loop ? solve(mix2(P2[n - 1], P2[0], (u - at[n - 1]) / wrap)) : solve(P2[n - 1]); return solve(mix2(P2[j], P2[j + 1], (u - at[j]) / (at[j + 1] - at[j]))); };
  const goes = (u) => { let a = 0; for (const [d, , x = 0] of src) { if (u < a + d) return x / d; a += d; } return 0; };
  const SS = Array.from({ length: N }, (_, u) => poseAt(u + 0.5)), marks = new Set(at.map((v) => Math.floor(v))), first = solve(P2[0]), y = (u) => SS[clamp(u, 0, N - 1)].che.o[1];
  const IV = cords((t) => (t < 0 ? { hem: first.hem, dx: 0, dy: 0 } : { hem: SS[t].hem, dx: goes(t), dy: y(t - 1) - y(t) }), N, c.loop ? Math.ceil(240 / N) + 1 : 1, marks, !c.loop);
  src.forEach(([, , , o = {}], j) => { let p = P2[j]; if (o.sm) p = { ...p, smear: o.sm.map(([a, t0, bow = 0, from, w = 3, end = [0, 0]]) => { const T = []; for (let i = 0; i <= 10; i++) { const S = solve(mix2(P2[j - 1], p, t0 + (1 - t0) * (i / 10))), h = handOf(S[a], S, a === 'aF').N.slice(0, 4).map((q) => q[2]); T.push(V.mul(h.reduce((u, v) => V.add(u, v), [0, 0, 0]), 0.25)); } const A = T[0], B = T[10], d = V.unit([B[0] - A[0], B[1] - A[1], 0]); const pts = T.map((q, i) => { const k = Math.sin((i / 10) * Math.PI) * bow; return [q[0] + d[1] * k + end[0] * i / 10, q[1] - d[0] * k + end[1] * i / 10]; }); if (process.env.TIPS) console.log(name, j, pts.map((v) => v.map(Math.round).join(',')).join(' ')); return { pts, w, from, R: [LEAF[4], LEAF[5], LEAF[7], BONE[3]] }; }) };
    const d = draw({ ...p, ivy: IV.get(Math.floor(at[j])), part: o.part, heap: o.heap, mask: o.mask, loose: o.lo }); out.frames.push(d.F); out.body.push(bodyOf(d.S)); if (process.env.TIPS) console.log(name, j, 'body', out.body[j].join(',')); });
  if (c.hit) out.hit = c.hit; return out;
}
export const NAMES = Object.keys(CLIPS);
// the seed he shakes down: a winged key, as big as a hand, seen as it spins: broad, turning, edge on, turning back
function key(j) {
  const L = new Img(40, 40), q = new Pic(40, 40, 20, 20); q.keep = new Set(); const w = [1, 0.62, 0.16, 0.62][j], sd = j === 3 ? -1 : 1, up = [[sd * 0.86 * w, -1], [-sd * 0.5 * w, -1]];
  for (const [i, [dx, dy]] of up.entries()) leaf(L, q, [i ? -1 * sd : 1 * sd, 1, 0], [dx, dy], i ? 11 : 15, i ? 5 * Math.max(0.55, w) : 7.4 * Math.max(0.5, w), i ? 4 : 5, { up: i ? 0 : 2, rib: !i && w > 0.5, root: 0 });
  q.spike(L, [[0, -1, 9], [0, 4, 9], [0, 9, 9]], 5.4, BONE, { base: 2, up: 9 }); ink(L); return { img: L, ox: 20, oy: 20 };
}
export function bakeKind() { const only = process.env.CLIPS && process.env.CLIPS.split(','), clips = {}; for (const n of NAMES) if (!only || only.includes(n)) clips[n] = clipOf(n); return { clips, shots: { key: [0, 1, 2, 3].map(key) } }; }
