// The werewolf's own body (tools/art/foes/lycans.mjs draws all three kinds with it). Beside the kit of _elements.mjs,
// whose biped() and kin() are left exactly as they are for the families that use them.
//
// What a wolf-man is made of, and a man is not: a hind leg that stands on its toes (thigh forward to the stifle, a long
// shank back to a raised hock, the long foot down to the pad), a deep chest tapering to a narrow waist under a hump of
// shoulder, arms that hang to the knee and end in clawed hands, a thick neck carried forward, the head of
// _lycan_heads.mjs, a brush of a tail, and fur that breaks the outline in clusters at the ruff, the spine, the elbows,
// the haunch and the tail. Every part is rasterised at the angle the frame needs from the one light, in hard bands of
// its master ramp, the far-side limbs a step darker, with separation lines; hands, feet, heads and ears are grids
// pixelled by hand and mirrored, never turned.
//
// A pose p (lengths in the lycan's own pixels: the kind's size K.z scales them):
//   hip [x, height]; lean (the loins, degrees forward of upright; 90 lies level); curl (the chest, further forward)
//   nk (the neck, degrees forward of upright); head 'level' | 'down' | 'up' | 'howl'; jaw 0 | 1; ears 'fwd' | 'back' | 'flat'
//   an / af [shoulder, elbow] (0 hangs down, 90 forward, 180 up, -90 back) or anT / afT [x, height, bend] a hand's place
//   hn / hf the hand: 'hang' | 'splay' | 'plant'
//   fn / ff [x, height, pitch] where the pad of a hind foot is (pitch 0: stood on; +: trailing, toes down; -: reaching)
//   tl [angle, bend] the tail (angle: 180 straight back, 90 straight down; bend per joint, + curls it up and over)
//   hack 0..2 the hackles; br 0..1 the chest filled with breath; sm the smear of a claw (see smear())
import { add, sub, vlerp, len, dir, ray, unit, ikp, clamp, lerp, band, INK, grid } from './_elements.mjs';
import { HEADS, EARS, EARMAP } from './_lycan_heads.mjs';

const I = (R, i) => R[clamp(i, 0, R.length - 1)];
// the lycan's own lengths
export const LEN = { lumbar: 10, chest: 15, neck: 6.5, ua: 13.5, fa: 14, th: 17, sh: 18, mt: 12, shDrop: 3.2, shN: -6.6, shF: 5.4, hipN: -1, hipF: 2.6 };

export function solve(K, p) {
  const z = K.z, L = K.L, P = (v) => [v[0] * z, -v[1] * z];
  const hip = P(p.hip), u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const waist = add(hip, u1, L.lumbar * z), neck = add(waist, u2, L.chest * z);
  const arm = (off, a, tgt) => { const sh = add(add(neck, u2, -L.shDrop * z), f2, off * z);
    if (tgt) { const r = ikp(sh, P(tgt), L.ua * z, L.fa * z, tgt[2] ?? 1); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), L.ua * z); return { sh, el, hand: add(el, dir(a[0] + a[1]), L.fa * z) }; };
  const leg = (off, f) => { const root = add(hip, f1, off * z), phi = -115 + (f[2] || 0), r = ikp(root, add(P(f), ray(phi), L.mt * z), L.th * z, L.sh * z, -1);
    return { root, knee: r.mid, hock: r.end, pad: add(r.end, ray(phi), -L.mt * z), pitch: f[2] || 0, air: f[1] > 0.7 }; };
  const nb = add(add(neck, u2, -1 * z), f2, 1.5 * z), nd = dir(180 - (p.nk ?? 50)), headAt = add(add(nb, nd, L.neck * z), [(p.hx || 0) * z, -(p.hy || 0) * z]);
  return { z, hip, waist, neck, u1, u2, f1, f2, nb, nd, headAt, armN: arm(L.shN, p.an || [10, 20], p.anT), armF: arm(L.shF, p.af || [30, 20], p.afT), legN: leg(L.hipN, p.fn), legF: leg(L.hipF, p.ff) };
}

// hard bands round a base step: a core line of shadow, the shadow, the body, the lit side, the crest
// (the edges of the bands are broken into clumps three pixels long: fur, not plate)
const tone = (R, i, o = {}) => (s, u, t) => { t += (o.b || 0) + (o.flat ? 0 : (((Math.floor(u / 3) + Math.floor((s + 1) * 2.5)) & 1) - 0.5) * 0.13); return I(R, t < (o.core ?? 0.1) ? i - 2 : t < (o.lo ?? 0.34) ? i - 1 : t < (o.hi ?? 0.6) ? i : t < (o.top ?? 0.85) ? i + 1 : i + 2); };

// ---- hands and feet: H h d the lit, middle and shaded hide; c C the claws; P the bare leather of the palm and pads.
// Drawn pointing level (r), down (d) and on the diagonal (dr); the other five ways are mirror images.
const HANDS = {
  hang: { r: ['..HHh.....', '.HHhhhh.c.', 'HHhhhhhcC.', 'Hhhhhhh...', 'hhhPPhdcC.', 'hhPPPdd...', '.dddd.cC..'], d: ['..HHhd.', '.HHhhdd', 'HHhhPdd', 'HhhPPdd', 'hhhPPd.', 'hc.hc.c', '.C..C.C'], dr: ['..HHh....', '.HHhhh...', 'HHhhhhh.c', 'HhhhhPhcC', '.hhhPPd..', '..hdddhcC', '...c.c...', '...C.C...'] },
  // the claws spread for the blow
  splay: { r: ['.......cC..', '..HHh.c....', '.HHhhhh.cCC', 'HHhhhhhc...', 'HhhhPPh.cCC', 'hhhPPdhc...', '.hdddd.c...', '........cC.'], d: ['...HHh...', '..HHhhd..', '.HHhhPdd.', '.HhhPPdd.', '..hhPdd..', '.c.hc.dc.', 'c..c..c.c', 'C..C..C.C'], dr: ['..HHh.....', '.HHhhh..cC', 'HHhhhhhc..', 'HhhhhPh.c.', '.hhhPPdc.C', '..hddd.c.C', '..c.c..C..', '..C..C....'] },
  // set down on the ground to run on: the knuckles up, the fingers forward (never turned)
  plant: { r: ['..HHh......', '.HHhhhh....', 'HHhhhhhhh..', 'hhhhhdhhdhc', 'PPPP.PP.PPC'] },
};
const FEET = {
  flat: ['...Hhh......', '..Hhhhhh....', '.HhhhhhhHh..', 'Hhhhhdhhhdh.', 'hhhhdhhhdhcC', 'dPPPdPPPdP.C'],
  hang: ['.Hh..', 'Hhhh.', 'Hhhh.', 'hhhd.', 'hhdd.', 'hdhd.', 'c.c.c', 'C.C..'],
  diag: ['.Hh.....', 'Hhhhh...', 'hhhhhh..', '.dhhhhh.', '..ddhhdc', '....dc.C', '.....C..'],
  reach: ['.......cC', '....hhhc.', '..Hhhhhh.', 'Hhhhhhd..', 'hhhddd...', 'ddd......'] };
const FOOTAT = { flat: [3, 6], hang: [1, 1], diag: [1, 1], reach: [2, 4] };
const flipRows = (rows, fx, fy) => { const w = Math.max(...rows.map((z) => z.length)); let r = rows.map((q) => (fx ? [...q.padEnd(w, '.')].reverse().join('') : q)); if (fy) r = r.reverse().map((q) => q.replace(/[Hd]/g, (c) => (c === 'H' ? 'd' : 'H'))); return r; };
const GC = new Map();
const cached = (key, make) => { let im = GC.get(key); if (!im) GC.set(key, (im = make())); return im; };
const skinPal = (K, far) => { const R = K.R, n = K.si + 2, f = far ? 1 : 0, CL = K.CLAW; return { H: I(R, n - f), h: I(R, n - 1 - f), d: I(R, n - 2 - f), P: I(R, 1), c: I(CL, CL.length - 3 - f), C: I(CL, CL.length - 2 - f) }; };
function handImg(K, shape, u, far) {
  const o = shape === 'plant' ? 0 : ((Math.round((Math.atan2(u[1], u[0]) * 180) / Math.PI / 45) % 8) + 8) % 8;
  return cached(`h${K.id}${shape}${o}${far}`, () => { const H = (K.hands || HANDS)[shape]; return grid(shape === 'plant' ? H.r : [H.r, H.dr, H.d, flipRows(H.dr, 1, 0), flipRows(H.r, 1, 0), flipRows(H.dr, 1, 1), flipRows(H.d, 0, 1), flipRows(H.dr, 0, 1)][o], skinPal(K, far)); });
}
const footImg = (K, shape, far) => cached(`f${K.id}${shape}${far}`, () => grid((K.feet || FEET)[shape], skinPal(K, far)));

// a cluster of fur standing off a surface: a wedge from q, l long along d, w wide at its root
function tuft(k, q, d, l, w, R, i) { const t = [-d[1], d[0]]; k.poly([add(q, t, -w / 2), add(q, d, l), add(q, t, w / 2)], R, { i, rim: false }); }
const blit = (k, im, q, ax, ay) => { const p = k.P(q); k.L.blit(im, Math.round(p[0]) - ax, Math.round(p[1]) - ay); };
const norm = (v) => { const l = len(v) || 1; return [v[0] / l, v[1] / l]; };
// the side of a limb that faces away from the light (behind, or under)
const shady = (d) => { const n = [-d[1], d[0]]; return n[0] * 0.48 - n[1] * 0.62 < 0 ? n : [-n[0], -n[1]]; };

// the coat of a part: its bands, and (the whelp) patches of the pelt it is growing out of
const coat = (K, i, b) => { const f = tone(K.R, i, { b }), P = K.patch; if (!P) return f; const g = tone(P, i, { b }); return (s, u, t) => (((Math.floor(u / 5) * 3 + Math.floor((s + 1) * 1.6)) % 4) === 0 ? g(s, u, t) : f(s, u, t)); };
function leg(k, K, l, far, p) {
  const z = K.z, R = K.R, i = K.si, b = far ? -0.24 : 0, lw = K.lw || 1, sep = R[0], th = unit(l.root, l.knee), bk = shady(th), sk = unit(l.knee, l.hock), bs = shady(sk), f4 = coat(K, i, b), ti = i - (far ? 2 : 1);
  k.part(() => {
    // fur first, so only the ends show past the limb: down the back of the shank, the point of the hock, the haunch
    if (!K.sleek) { for (const [t, sz] of [[0.3, 3.2], [0.62, 2.8]]) tuft(k, add(vlerp(l.knee, l.hock, t), bs, 2.6 * z * lw), norm(add(bs, sk, 0.8)), sz * z, 4 * z, R, ti);
      tuft(k, add(l.hock, bs, 1.4 * z), norm(add(bs, sk, -0.3)), 4 * z, 4 * z, R, ti);
      for (const [t, sz] of [[0.06, 4.6], [0.28, 4.6], [0.5, 4], [0.74, 3.2]]) tuft(k, add(vlerp(l.root, l.knee, t), bk, lerp(6, 3.2, t) * z * lw), norm(add(bk, th, 0.7)), sz * z, 5 * z, R, ti); }
    k.tube([l.knee, vlerp(l.knee, l.hock, 0.34), l.hock], [7 * z * lw, 7.6 * z * lw, 4.4 * z * lw], R, { fn: f4 });
    k.tube([l.hock, l.pad], [4.8 * z * lw, 4.2 * z * lw], R, { fn: f4 });
    const sh = l.air ? (l.pitch > 34 ? 'hang' : l.pitch < -24 ? 'reach' : 'diag') : 'flat', im = footImg(K, sh, far ? 1 : 0), A = K.footAt || FOOTAT; blit(k, im, l.pad, A[sh][0], A[sh][1]);
    k.tube([l.root, vlerp(l.root, l.knee, 0.42), l.knee], [14.5 * z * lw, 12 * z * lw, 7.2 * z * lw], R, { fn: f4 });
    // the stifle's own tuft over the joint, and the shadow under the thigh's muscle
    if (!K.sleek) tuft(k, add(l.knee, bs, 1 * z), norm(add(bs, sk, 1)), 3.4 * z, 4 * z, R, i - 1);
  }, { sep });
}

function arm(k, K, a, far, p, g) {
  const z = K.z, R = K.R, i = K.si, b = far ? -0.24 : 0, aw = (K.aw || 1) * z, sep = R[0], u = unit(a.sh, a.el), d = unit(a.el, a.hand), bu = shady(u), bk = shady(d), f4 = coat(K, i, b), ti = i - (far ? 2 : 1);
  const shape = (far ? p.hf : p.hn) || 'hang';
  k.part(() => {
    if (!K.sleek) { tuft(k, add(a.el, norm(sub(u, d)), 1.6 * aw), norm(sub(u, d)), 5 * aw, 5.4 * aw, R, ti);   // the point of the elbow
      for (const t of [0.3, 0.62]) tuft(k, add(vlerp(a.sh, a.el, t), bu, 3.6 * aw), norm(add(bu, u, 0.9)), 3.4 * aw, 4.4 * aw, R, ti);
      for (const t of [0.16, 0.4, 0.64]) tuft(k, add(vlerp(a.el, a.hand, t), bk, 3 * aw), norm(add(bk, d, 0.9)), 3.8 * aw, 4.4 * aw, R, ti); }   // the long hair off the back of the forearm
    k.tube([a.sh, vlerp(a.sh, a.el, 0.4), a.el], [(far ? 9 : 11.5) * aw, (far ? 8 : 9.4) * aw, 6.6 * aw], R, { fn: f4 });
    k.tube([a.el, vlerp(a.el, a.hand, 0.34), add(a.hand, d, -1)], [6.6 * aw, 8 * aw, 5 * aw], R, { fn: f4 });
    if (!K.sleek) tuft(k, add(a.el, bk, 0.6 * aw), norm(add(bk, d, 1.2)), 3.6 * aw, 4.4 * aw, R, i - 1);   // a lock over the elbow, so the joint is fur and no seam
    if (K.cuff && !far) cuff(k, K, a, d, p);
    const im = handImg(K, shape, d, far ? 1 : 0);
    if (shape === 'plant') blit(k, im, a.hand, 3, 3); else { const c = k.P(add(a.hand, d, 3.4 * (K.handK ?? 1))); k.L.blit(im, Math.round(c[0] - im.w / 2), Math.round(c[1] - im.h / 2)); }
    // the ruff of the shoulder lies over the top of the arm
    if (!far && !K.sleek && !K.MN) for (const [x, y, l] of [[-4, -3.6, 4.4], [-0.5, -4.4, 5], [3, -3.6, 4.2]]) tuft(k, add(a.sh, [x * aw, y * aw]), norm([-0.35, 1]), l * aw, 4.6 * aw, R, i - 1 + (x === -0.5 ? 1 : 0));
  }, { sep, sepAll: !far && shape !== 'plant' });
  if (!far && K.MN && g) k.part(() => cape(k, K, g, p), { sep: K.MN[0] });
}
// what is left of his breeches: a cord at the waist (drawn with the trunk) and two ragged tabs hanging from it
function tabs(k, K, g, p) {
  const z = K.z, RG = K.RAG, sw = (p.sw || 0) * z;
  for (const [off, w, l, i] of [[4.6, 6.5, 10, 2], [-5.4, 5.5, 8, 1]]) { const q = add(add(g.hip, g.u1, 3.4 * z), g.f1, off * z), x = q[0], y = q[1], W = w * z, L = l * z;
    k.poly([[x - W / 2, y], [x + W / 2, y], [x + W / 2 + sw, y + L], [x + W / 6 + sw, y + L * 0.72], [x - W / 6 + sw, y + L * 1.08], [x - W / 2 + sw, y + L * 0.8]], RG, { i, up: 1, down: 1 }); }
}

// the trunk: rump and loins to the narrow waist; over them the deep chest; over that the hump of the shoulders
function spine(K, g, p) { const z = K.z, w = K.wide || 1, br = (p.br || 0) * 1.5;
  return { pts: [add(g.hip, g.u1, -4 * z), g.hip, add(g.waist, g.f1, 0.6 * z), add(add(g.waist, g.u2, 8 * z), g.f2, (2 + br * 0.5) * z), add(g.neck, g.f2, 0.5 * z)], ws: [10 * z, 12.4 * z, (K.waist ?? 9) * z, (21 + br) * z * w, 16.5 * z * w] }; }
function torso(k, K, g, p) {
  const z = K.z, R = K.R, BL = K.BL || R, si = K.si, S = spine(K, g, p), RG = K.RAG, u0 = 4 * z, sep = R[0], f4 = coat(K, si, 0), w = K.wide || 1, tri = (v) => Math.abs(((v % 1) + 1) % 1 - 0.5) * 2;
  k.part(() => k.tube([S.pts[0], S.pts[1], S.pts[2], add(S.pts[2], g.u2, 4 * z)], [S.ws[0], S.ws[1], S.ws[2], S.ws[2] + 1.5 * z], R, { fn: (s, u, t) => {
    if (RG && u < u0 + 4.6 * z) return u > u0 + 3.2 * z ? I(RG, s > 0.3 ? 3 : 2) : tone(RG, 1, { b: 0.12 })(s, u, t);   // the waist of his breeches, a cord round it
    return f4(s, u, t - 0.12); } }), { sep });
  // the chest, with the pale fur of the breast, its edge broken into tufts
  const c0 = add(S.pts[2], g.u2, 1.5 * z), fb = tone(BL, K.bi ?? si, { b: 0.1 });
  k.part(() => k.tube([c0, S.pts[3], S.pts[4]], [S.ws[2] + 1 * z, S.ws[3], S.ws[4]], R, { fn: (s, u, t) => (s > 0.34 + tri(u / (3.6 * z)) * 0.3 && u > 1.5 * z && u < 15 * z ? fb(s, u, t) : f4(s, u, t)) }), { sep });
  k.part(() => { const c = add(add(g.neck, g.u2, -4 * z), g.f2, -4.6 * z * w), a = Math.atan2(g.u2[1], g.u2[0]) * (180 / Math.PI);
    k.ball(c, 8 * z * w, 6.2 * z, R, { a, fn: (uu, v, t) => f4(0, 0, t) }); }, { sep });
}
// the hackles: clusters standing off the nape and the spine, up when p.hack; K.mane makes a mane of them
function hackles(k, K, g, p) {
  const z = K.z, R = K.R, S = spine(K, g, p), hk = (p.hack || 0) + (K.hackle || 0), M = K.mane || 0;
  const row = (a, b, wa, wb, n, f, ln) => { for (let j = 0; j < n; j++) { const t = (j + 0.5) / n, q = vlerp(a, b, t), d = unit(a, b), bk = [d[1], -d[0]], w = lerp(wa, wb, t) / 2, base = add(q, bk, w - 1.6 * z), tip = norm(add(bk, [-d[0] * (0.9 - hk * 0.3), -d[1] * (0.9 - hk * 0.3)]));
    tuft(k, base, tip, (ln + hk * 2.6 * f(t)) * z, 5.4 * z, R, K.si - 1 + (j & 1)); } };
  row(S.pts[2], S.pts[3], S.ws[2], S.ws[3], 2, (t) => 0.5 + t * 0.3, 1.6 + M);
  row(S.pts[3], S.pts[4], S.ws[3] + 3 * z, S.ws[4] + 10 * z, 3, () => 1, 4.2 + M * 2.4);
  row(g.nb, g.headAt, 14 * z, 11 * z, 2, () => 1.2, 4.6 + M * 2.6);
}
function tail(k, K, g, p) {
  const z = K.z * (K.tailK || 1), R = K.R, t0 = p.tl || [128, 6], ta = (!p.nt && K.tlAdd) || [0, 0, 0], tl = [t0[0] + ta[0], t0[1] + ta[1], (t0[2] || 0) + ta[2]], pts = [add(add(g.hip, g.u1, -2 * K.z), g.f1, -4.4 * K.z)]; let a = tl[0], j = 0;
  for (const l of [4, 5, 5.5, 5.5, 5, 4.5]) { pts.push(add(pts[pts.length - 1], ray(a), l * z)); a += tl[1] + (tl[2] || 0) * j++; }
  // the brush: the long hairs of the underside hang off it in clusters
  for (const [j2, t, s] of [[1, 0.3, 2.4], [1, 0.9, 3], [2, 0.5, 3.8], [3, 0.2, 3.8], [3, 0.8, 3.4], [4, 0.5, 3], [5, 0.2, 2.2]]) { const d = unit(pts[j2], pts[j2 + 1]), un = shady(d); tuft(k, add(vlerp(pts[j2], pts[j2 + 1], t), un, 2.2 * z), norm(add(un, d)), s * z, 4.6 * z, R, K.si - 2); }
  const f4 = tone(R, K.si - 1, { hi: 0.74 }), T = K.tailTip;
  k.tube(pts, [4.4, 6.4, 7.8, 8.2, 7.2, 5, 1.6].map((w) => w * z), R, { fn: (s, u, t) => (T && u > 22 * z ? tone(T, 1)(s, u, t) : f4(s, u, t)) });
}
// the Moonhowler's mane: a collar of long pale hair wrapped from the breast up round the neck, over the hump and down
// the back, its edge in clusters; a cape of it over the near shoulder; it stands when the hackles do
function mane(k, K, g, p) {
  const z = K.z, M = K.MN, w = K.wide || 1, hk = p.hack || 0, mi = K.mi ?? M.length - 3, bN = [g.nd[1], -g.nd[0]], b2 = [-g.f2[0], -g.f2[1]], dn = [-g.u2[0], -g.u2[1]], lift = hk * 0.3;
  const T = (q, d, l, wd, j) => tuft(k, q, norm(d), l * z, wd * z, M, mi - 1 + (j % 3 === 1 ? 1 : j % 3 === 2 ? -1 : 0));
  const hump = add(add(g.neck, g.u2, -3.6 * z), g.f2, -5 * z * w), nape = add(vlerp(g.nb, g.headAt, 0.55), bN, 4.6 * z), throat = add(add(g.nb, g.u2, -0.5 * z), g.f2, 3.4 * z), breast = add(add(g.nb, g.u2, -7.5 * z), g.f2, 4.6 * z), back = add(add(hump, g.u2, -8 * z), b2, 1.6 * z * w);
  // the edge first, so the collar lies over the roots: down the back, off the nape, the beard down the breast
  [[-9.5, 7], [-6, 8.5], [-2.5, 8.5], [1, 7.5]].forEach(([u, l], j) => T(add(add(hump, g.u2, u * z), b2, 3.4 * z * w), add(add(b2, dn, 1.15 - lift * 2), [0, 0.3]), l + hk * 2.2, 6.4, j));
  [[0.2, 7], [0.65, 7.5], [1.1, 6]].forEach(([t, l], j) => T(add(vlerp(g.nb, g.headAt, t), bN, 6.4 * z), add(add(bN, g.nd, -(0.85 - lift * 2)), [0, 0.2]), l + hk * 2.6, 6.2, j + 1));
  [[1, 6], [-2.5, 7.5], [-6, 7.5], [-9.5, 5.5]].forEach(([u, l], j) => T(add(add(g.nb, g.u2, u * z), g.f2, 5 * z), add(add(g.f2, dn, 1.7), [0, 0.5]), l, 5.8, j));
  const f = tone(M, mi - 1, { lo: 0.3 });
  k.tube([breast, throat, nape, hump, back], [6 * z, 10 * z, 12.5 * z, 12 * z * w, 6 * z], M, { fn: f });
}
function cape(k, K, g, p) {   // over the top of the near shoulder
  const z = K.z, M = K.MN, mi = K.mi ?? M.length - 3, sh = g.armN.sh, hk = p.hack || 0;
  [[-5.5, -4.5, 6.5], [-2.5, -5.5, 8.5], [1, -5.5, 8], [4, -4.5, 6]].forEach(([x, y, l], j) => tuft(k, add(sh, [x * z, y * z]), norm([-0.3 + j * 0.14, 1]), (l + hk) * z, 6 * z, M, mi - 1 + (j % 3 === 1 ? 1 : j % 3 === 2 ? -1 : 0)));
}
// a broken manacle on the near wrist, three links of its chain still hanging from it (p.ch: how far they swing, degrees)
const RING = ['.II.', 'I..i', 'I..i', '.ii.'], EDGE = ['I', 'I', 'i'], LINKS = [RING, EDGE, RING, EDGE, RING, EDGE, ['.I..', 'I...', 'I..i']];
function cuff(k, K, a, d, p) {
  const z = K.z, IR = K.cuff, n = IR.length, pal = K._lp || (K._lp = { I: IR[n - 1], i: IR[n - 3] }), c0 = add(a.hand, d, -6.4 * z), c1 = add(a.hand, d, -2.2 * z);
  k.tube([c0, c1], [8.4 * z, 8 * z], IR, { flat: true, fn: (s, u, t) => I(IR, t < 0.3 ? n - 4 : t < 0.62 ? n - 3 : t < 0.86 ? n - 2 : n - 1) });
  const under = shady(d), dn = under[1] > 0 ? under : [0, 1]; let q = add(vlerp(c0, c1, 0.5), norm(add(dn, [0, 0.6])), 4.6 * z);
  // each link swings a little further than the one it hangs from (p.ch: the last link's angle off the plumb)
  LINKS.forEach((L, j) => { k.grid(L, pal, [L[0].length >> 1, 0], q); q = add(q, ray(90 + (p.ch || 0) * ((j + 1) / LINKS.length)), L.length - 0.5); });
}
function head(k, K, g, p) {
  const z = K.z, R = K.R, HS = K.heads || HEADS, pitch = p.head || 'level', H = HS[pitch] || HS.level, rows = (p.jaw && H.open) || H.shut, ed = (EARMAP[pitch] || EARMAP.level)[p.ears || 'fwd'], ES = K.ears || EARS, E = ES[ed];
  // the neck: thick, carried forward, paler down the throat
  k.part(() => k.tube([add(g.nb, g.nd, -2.5 * z), add(g.headAt, g.nd, -1 * z)], [(K.neckW ?? 13.5) * z, (K.neckW ?? 13.5) * 0.8 * (H.neck ?? 1) * z], R, { fn: (s, u, t) => (s > 0.4 ? tone(K.BL || R, K.bi ?? K.si, { b: 0.14 })(s, u, t) : tone(R, K.si)(s, u, t)) }), { sep: R[0] });
  if (K.MN) k.part(() => mane(k, K, g, p), { sep: K.MN[1] });
  const q = g.headAt, at = (o) => add(q, [o[0] - H.pivot[0], o[1] - H.pivot[1]]);
  k.part(() => { k.grid(E.f, K.palF, E.fat, at(H.earF)); k.grid(rows, K.pal, H.pivot, q); k.grid((K.earN && K.earN[ed]) || E.n, K.pal, K.earAt ? K.earAt(E.at) : E.at, at(H.earN)); if (K.headOver) K.headOver(k, g, p, at, pitch); }, { sep: R[0] });
}
// the track a claw leaves: sm = { c: [x, height] (the middle of the swing), r, a: [from, to] (ray degrees), ky (the
// arc flattened: seen from the side a rake across the body is a shallow loop) }
function smear(k, K, p) { const z = K.z, s = p.sm, n = 7, pts = [], ws = []; for (let j = 0; j <= n; j++) { const a = (lerp(s.a[0], s.a[1], j / n) * Math.PI) / 180; pts.push([s.c[0] * z + Math.cos(a) * s.r * z, -s.c[1] * z + Math.sin(a) * s.r * z * (s.ky ?? 1)]); ws.push(lerp(0.6, s.w ?? 5, j / n) * z); } k.smear(pts, ws); }

export function wolfman(k, K, p) {
  const g = solve(K, p), sep = K.R[0];
  k.part(() => tail(k, K, g, p), { sep });
  k.part(() => hackles(k, K, g, p), { sep });
  arm(k, K, g.armF, true, p);
  leg(k, K, g.legF, true, p);
  torso(k, K, g, p);
  leg(k, K, g.legN, false, p);
  if (K.RAG) k.part(() => tabs(k, K, g, p), { sep: K.RAG[0] });
  head(k, K, g, p);
  arm(k, K, g.armN, false, p, g);
  if (p.sm) k.part(() => smear(k, K, p));
  return g;
}
