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
//   py whole pixels the body is lifted (a breath); gl the tell's glint ('n' 'f' 'b' the claws, 'e' the eye)
//   hack 0..2 the hackles; br 0..1 the chest filled with breath; sm the smear of a claw (see smear())
import { add, sub, vlerp, len, dir, ray, unit, ikp, clamp, lerp, band, INK, grid } from './_elements.mjs';
import { Img } from '../px.mjs';
import { GORE } from '../palette.mjs';
import { HEADS, EARS, EARMAP } from './_lycan_heads.mjs';

const I = (R, i) => R[clamp(i, 0, R.length - 1)];
// the lycan's own lengths
export const LEN = { lumbar: 10, chest: 15, neck: 6.5, ua: 13.5, fa: 14, th: 17, sh: 18, mt: 12, shDrop: 3.2, shN: -6.6, shF: 5.4, hipN: -1, hipF: 2.6 };

export function solve(K, p) {
  const z = K.z, L = K.L, P = (v) => [v[0] * z, -v[1] * z];
  const h0 = P(p.hip), hip = [Math.round(h0[0]), Math.round(h0[1]) - (p.py || 0)], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const waist = add(hip, u1, L.lumbar * z), neck = add(waist, u2, L.chest * z);
  const arm = (off, a, tgt) => { const sh = add(add(neck, u2, -L.shDrop * z), f2, off * z);
    if (tgt) { const r = ikp(sh, P(tgt), L.ua * z, L.fa * z, tgt[2] ?? 1); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), L.ua * z); return { sh, el, hand: add(el, dir(a[0] + a[1]), L.fa * z) }; };
  const leg = (off, f) => { const root = add(hip, f1, off * z), phi = -115 + (f[2] || 0), r = ikp(root, add(P(f), ray(phi), L.mt * z), L.th * z, L.sh * z, -1);
    return { root, knee: r.mid, hock: r.end, pad: add(r.end, ray(phi), -L.mt * z), pitch: f[2] || 0, air: f[1] > 0.7 }; };
  const nb = add(add(neck, u2, -1 * z), f2, 1.5 * z), nd = dir(180 - (p.nk ?? 50)), headAt = add(add(nb, nd, L.neck * z), [(p.hx || 0) * z, -(p.hy || 0) * z]);
  return { z, hip, waist, neck, u1, u2, f1, f2, nb, nd, headAt, armN: arm(L.shN, p.an || [10, 20], p.anT), armF: arm(L.shF, p.af || [30, 20], p.afT), legN: leg(L.hipN, p.fn), legF: leg(L.hipF, p.ff) };
}

// hard bands round a base step: a core line of shadow, the shadow, the body, the lit side, the crest. The edges of
// the bands are cut on the slant into locks five pixels long, in the bone's own space, so they ride with the limb.
const frac = (v) => v - Math.floor(v);
const tone = (R, i, o = {}) => (s, u, t) => { t += (o.b || 0) + (o.flat ? 0 : (frac(u / (o.p || 5) + s * 0.55) - 0.5) * 0.21); const d = t < (o.core ?? 0.14) ? -2 : t < (o.lo ?? 0.4) ? -1 : t < (o.hi ?? 0.69) ? 0 : t < (o.top ?? 0.92) ? 1 : 2; return I(R, i + Math.min(d, o.max ?? 2)); };
// a lock of fur: a tapered, sagging tongue from q along d, lit along its upper edge, dark under it
function lock(k, q, d, l, w, R, i, o = {}) {
  const sag = o.sag ?? 0.28, tip = add(add(q, d, l), [0, l * sag]), m = add(add(q, d, l * 0.5), [0, l * sag * 0.3]);
  k.tube([q, m, tip], [w, w * 0.62, 0.6], R, { fn: (s, u, t) => I(R, i + (t > (o.hi ?? 0.6) ? 1 : t < (o.lo ?? 0.28) ? -1 : 0)) });
}
// ---- hands and feet: H h d the lit, middle and shaded hide; c C the claws; P the bare leather of the palm and pads.
// Drawn pointing level (r), down (d) and on the diagonal (dr); the other five ways are mirror images.
const HANDS = {
  hang: { r: ['..HHHh....', '.HHhhhhhcC', 'HHhhhhh...', 'Hhhhhhhhcc', 'hhhhdhh..C', 'hhdPPddhc.', '.dddd...C.'],
    d: ['..HHhd..', '.HHhhdd.', 'HHhhhhdd', 'Hhhhhhdd', 'HhhdhhPd', 'hh.hd.hd', 'c..c..c.', 'C..C..C.'],
    dr: ['..HHh.....', '.HHhhh....', 'HHhhhhh.c.', 'Hhhhhhhh.C', '.hhhhPh...', '..hdPPdhc.', '...dd.h..C', '....c..c..', '....C..C..'] },
  // the claws spread for the blow
  splay: { r: ['.......ccC..', '..HHh.c.....', '.HHhhhh.ccCC', 'HHhhhhhc....', 'HhhhhPPhccCC', 'hhhhPPdc....', '.hhddd.cc...', '..dd....ccC.'],
    d: ['...HHhd...', '..HHhhdd..', '.HHhhhPdd.', '.HhhhPPdd.', '.hhhhPddd.', 'c.hc.hc.dc', 'c..c..c..c', 'C..c..c..C', '...C..C...'],
    dr: ['..HHh......', '.HHhhh..ccC', 'HHhhhhhc...', 'HhhhhPhh.c.', '.hhhPPdc.cC', '..hdddh.c..', '..c.dc..cC.', '..c..c.....', '..C..cC....'] },
  // set down on the ground to run on: the knuckles up, the fingers forward (never turned)
  plant: { r: ['..HHh......', '.HHhhhh....', 'HHhhhhhhh..', 'hhhhhdhhdhc', 'PPPP.PP.PPC'] },
};
const FEET = {
  flat: ['...Hhh......', '..Hhhhhh....', '.HhhhhhhHh..', 'Hhhhhdhhhdh.', 'hhhhdhhhdhcC', 'dPPPdPPPdP.C'],
  hang: ['.Hh..', 'Hhhh.', 'Hhhh.', 'hhhd.', 'hhdd.', 'hdhd.', 'c.c.c', 'C.C..'],
  diag: ['.Hh.....', 'Hhhhh...', 'hhhhhh..', '.dhhhhh.', '..ddhhdc', '....dc.C', '.....C..'],
  reach: ['.......cC', '....hhhc.', '..Hhhhhh.', 'Hhhhhhd..', 'hhhddd...', 'ddd......'] };
// the whelp's: a young thing's paws, still big for it, but a quarter of a grown hand
export const PUPHANDS = { hang: { r: ['Hhh.', 'hhdc', '.d.c'], d: ['Hhd', 'hhd', 'c.c'], dr: ['Hh..', 'hhdc', '.dc.'] }, splay: { r: ['.h.c', 'Hhhc', 'hdc.'], d: ['Hhd', 'hhd', 'c.c', 'c.c'], dr: ['Hh.c', 'hhd.', '.dc.', 'c...'] }, plant: { r: ['.Hhh.', 'hdhdc'] } };
export const PUPFEET = { flat: ['.Hh..', 'hhhdc'], hang: ['Hh', 'hd', 'c.'], diag: ['Hh.', '.hd', '..c'], reach: ['..hc', 'Hhd.'] };
export const PUPFOOTAT = { flat: [1, 2], hang: [0, 0], diag: [0, 0], reach: [1, 1] };
const FOOTAT = { flat: [3, 6], hang: [1, 1], diag: [1, 1], reach: [2, 4] };
const flipRows = (rows, fx, fy) => { const w = Math.max(...rows.map((z) => z.length)); let r = rows.map((q) => (fx ? [...q.padEnd(w, '.')].reverse().join('') : q)); if (fy) r = r.reverse().map((q) => q.replace(/[Hd]/g, (c) => (c === 'H' ? 'd' : 'H'))); return r; };
const GC = new Map();
const cached = (key, make) => { let im = GC.get(key); if (!im) GC.set(key, (im = make())); return im; };
const skinPal = (K, far) => { const R = K.R, n = K.si + 2, f = far ? 1 : 0, CL = K.CLAW; return { H: I(R, n - f), h: I(R, n - 1 - f), d: I(R, n - 2 - f), P: I(R, 1), c: I(CL, CL.length - 2 - f), C: I(CL, CL.length - 1 - f) }; };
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

// the coat of a limb: the kind's ramp, a far limb a whole step down and never glinting
const coat = (K, far, o = {}) => tone(K.R, K.si - (far ? 1 : 0), { max: far ? 0 : 1, b: far ? -0.1 : 0, ...o });
function leg(k, K, l, far, p) {
  const z = K.z, R = K.R, i = K.si - (far ? 1 : 0), lw = K.lw || 1, sep = R[0], th = unit(l.root, l.knee), bk = shady(th), sk = unit(l.knee, l.hock), bs = shady(sk), f4 = coat(K, far), ti = i - 1;
  k.part(() => {
    // fur first, so only the ends show past the limb: the breeches down the back of the thigh, the feather of the shank, the point of the hock
    if (!K.sleek) { for (const [t, sz] of [[0.14, 5.4], [0.4, 5], [0.66, 4]]) lock(k, add(vlerp(l.root, l.knee, t), bk, lerp(5.6, 3, t) * z * lw), norm(add(bk, th, 0.9)), sz * z, 4.6 * z, R, ti, { sag: 0.2 });
      for (const [t, sz] of [[0.34, 3.6], [0.66, 3.2]]) lock(k, add(vlerp(l.knee, l.hock, t), bs, 2.4 * z * lw), norm(add(bs, sk, 1)), sz * z, 3.6 * z, R, ti, { sag: 0.15 });
      lock(k, add(l.hock, bs, 1.2 * z), norm(add(bs, sk, 0.2)), 4 * z, 3.8 * z, R, ti, { sag: 0.1 }); }
    // the shank: the gaskin's muscle high on it, a thin cannon down to the hock; then the long foot
    k.tube([l.knee, vlerp(l.knee, l.hock, 0.3), vlerp(l.knee, l.hock, 0.7), l.hock], [6.6 * z * lw, 7.8 * z * lw, 4.8 * z * lw, 4.2 * z * lw], R, { fn: f4 });
    k.tube([l.hock, l.pad], [4.6 * z * lw, 4 * z * lw], R, { fn: coat(K, far, { b: far ? -0.16 : -0.06 }) });
    const sh = l.air ? (l.pitch > 34 ? 'hang' : l.pitch < -24 ? 'reach' : 'diag') : 'flat', im = footImg(K, sh, far ? 1 : 0), A = K.footAt || FOOTAT; blit(k, im, l.pad, A[sh][0], A[sh][1]);
    // the haunch: a slab of muscle, widest just under the hip, drawn in to the stifle
    k.tube([l.root, vlerp(l.root, l.knee, 0.36), vlerp(l.root, l.knee, 0.74), l.knee], [13.6 * z * lw, 13 * z * lw, 8.6 * z * lw, 6.6 * z * lw], R, { fn: f4 });
    if (!K.sleek) lock(k, add(l.knee, bs, 0.6 * z), norm(add(bs, sk, 1.3)), 3.4 * z, 3.6 * z, R, i - 1, { sag: 0.1 });
  }, { sep });
}

function arm(k, K, a, far, p, g) {
  const z = K.z, R = K.R, i = K.si - (far ? 1 : 0), aw = (K.aw || 1) * z, sep = R[0], u = unit(a.sh, a.el), d = unit(a.el, a.hand), bu = shady(u), bk = shady(d), f4 = coat(K, far), ti = i - 1;
  const shape = (far ? p.hf : p.hn) || 'hang';
  k.part(() => {
    if (!K.sleek) { lock(k, add(a.el, norm(sub(u, d)), 1 * aw), norm(add(sub(u, d), bk, 0.6)), 5.4 * aw, 4.6 * aw, R, ti, { sag: 0.12 });   // the point of the elbow
      lock(k, add(vlerp(a.sh, a.el, 0.62), bu, 3 * aw), norm(add(bu, u, 1)), 3.2 * aw, 4 * aw, R, ti, { sag: 0.15 });
      lock(k, add(vlerp(a.el, a.hand, 0.22), bk, 2.4 * aw), norm(add(bk, d, 1.2)), 4.2 * aw, 4 * aw, R, ti, { sag: 0.15 }); }   // one lock off the back of the forearm
    // the upper arm from the cap of the shoulder, drawn in to the elbow; the forearm lean, to a narrow wrist
    k.tube([a.sh, vlerp(a.sh, a.el, 0.3), vlerp(a.sh, a.el, 0.72), a.el], [(far ? 9 : 11.4) * aw, (far ? 8.4 : 9.8) * aw, (far ? 6.4 : 7) * aw, 5.8 * aw], R, { fn: f4 });
    k.tube([a.el, vlerp(a.el, a.hand, 0.28), vlerp(a.el, a.hand, 0.74), add(a.hand, d, -1)], [6 * aw, 7 * aw, 4.8 * aw, 3.8 * aw], R, { fn: f4 });
    if (K.cuff && !far) cuff(k, K, a, d, p);
    const im = handImg(K, shape, d, far ? 1 : 0);
    if (shape === 'plant') blit(k, im, a.hand, ...(K.plantAt || [3, 3])); else { const c = k.P(add(a.hand, d, 3.4 * (K.handK ?? 1))); k.L.blit(im, Math.round(c[0] - im.w / 2), Math.round(c[1] - im.h / 2)); }
  }, { sep: (!far && p.armRim && K.rim) || sep, sepAll: !far && shape !== 'plant' });   // armRim: a moonlit edge parts the near arm from the chest
  // the mantle of the shoulder lies over the top of the near arm
  if (!far && g && !K.pup) cape(k, K, g, p);
}
// the trunk: rump and loins to the narrow waist; over them the deep chest; over that the hump of the shoulders.
// Three coats on it: the dark saddle down the back, the flank, the pale breast and belly.
function spine(K, g, p) { const z = K.z, w = (K.wide || 1) * (p.head === 'howl' ? 0.84 : 1), br = (p.br || 0) * 1.5;
  return { pts: [add(g.hip, g.u1, -4 * z), g.hip, add(g.waist, g.f1, 0.2 * z), add(add(g.waist, g.u2, 8 * z), g.f2, (2 + br * 0.5) * z), add(g.neck, g.f2, 0.5 * z)], ws: [10 * z, 12.6 * z, (K.waist ?? 8.6) * z, (21 + br) * z * w, 16.5 * z * w] }; }
function torso(k, K, g, p) {
  const z = K.z, R = K.R, BL = K.BL || R, SD = K.SD || R, si = K.si, sdi = K.sdi ?? si - 1, bi = K.bi ?? si, S = spine(K, g, p), sep = R[0], w = K.wide || 1, tri = (v) => Math.abs(frac(v) - 0.5) * 2;
  const howl = p.head === 'howl', fl = tone(R, si, howl ? { max: 0 } : {}), fs = tone(SD, sdi, { max: 1 }), fb = tone(BL, bi, { b: 0.06 }), fu = tone(BL, bi - 2, { b: -0.1, max: 1 }), fa = tone(R, si, { b: -0.16, max: 1 });
  // the loins: in the shadow of the chest, the belly drawn up
  k.part(() => k.tube([S.pts[0], S.pts[1], S.pts[2], add(S.pts[2], g.u2, 4 * z)], [S.ws[0], S.ws[1], S.ws[2], S.ws[2] + 1.5 * z], R, { fn: (s, u, t) => (s < -0.3 + tri(u / (4 * z)) * 0.24 + Math.max(0, 7 * z - u) * 0.09 / z ? fs(s, u, t) : s > 0.62 && u > 9 * z ? fu(s, u, t) : fa(s, u, t)) }), { sep });
  // the chest: the saddle over the withers, the breast's pale fur with its edge in locks
  const c0 = add(S.pts[2], g.u2, 1.5 * z);
  k.part(() => { const c = add(add(g.neck, g.u2, -4 * z), g.f2, -4.4 * z * w), a = Math.atan2(g.u2[1], g.u2[0]) * (180 / Math.PI);
    if (!K.pup && !howl) k.ball(c, 8.4 * z * w, 6.4 * z, SD, { a, fn: (uu, v, t) => fs(0, uu * 8 * z, t) });
    k.tube([c0, S.pts[3], S.pts[4]], [S.ws[2] + 1 * z, S.ws[3], S.ws[4]], R, { fn: (s, u, t) => (s < -0.22 + tri(u / (4.4 * z)) * 0.26 ? fs(s, u, t) : s > (p.head === 'howl' ? 9 : K.bibS ?? 0.4) + tri(u / (3.8 * z)) * 0.34 + Math.max(0, 6.5 * z - u) * 0.2 / z + Math.max(0, u - 12 * z) * 0.12 / z ? fb(s, u, t) : fl(s, u, t)) }); }, { sep });  // the ruff of the breast: three ragged locks down the front of the chest, so its lit round never shows as a plate
  if (!K.pup) [[13.5, 5.4, 0], [9.5, 6.6, -1], [5.5, 5, 0]].forEach(([u, l, di], j) => { const q = add(add(c0, g.u2, u * z), g.f2, (j === 1 ? 7.6 : 6.2) * z * w * (howl ? 1.25 : 1)); k.part(() => lock(k, q, norm(add(add(g.f2, g.u2, -1.5), [0, 0.5])), l * z, 5.6 * z, BL, bi + di - (K.MN ? 0 : 1), { sag: 0.1 }), { sep: BL[Math.max(0, bi - 3)] }); });
}
// the hackles: locks standing off the loins, the withers and the nape; they rise with p.hack
function hackles(k, K, g, p) {
  const z = K.z, R = K.SD || K.R, i = (K.sdi ?? K.si - 1), S = spine(K, g, p), hk = (p.hack || 0) + (K.hackle || 0);
  const row = (a, b, wa, wb, n, f, ln) => { for (let j = 0; j < n; j++) { const t = (j + 0.5) / n, q = vlerp(a, b, t), d = unit(a, b), bk = [d[1], -d[0]], w = lerp(wa, wb, t) / 2, base = add(q, bk, w - 2 * z), tip = norm(add(bk, [-d[0] * (1.1 - hk * 0.4), -d[1] * (1.1 - hk * 0.4)]));
    lock(k, base, tip, (ln + hk * 2.4 * f(t)) * z, 5 * z, R, i + (j & 1), { sag: 0.1 }); } };
  row(S.pts[1], S.pts[2], S.ws[1], S.ws[2], 2, () => 0.4, 2.4);
  row(S.pts[2], S.pts[3], S.ws[2], S.ws[3], 2, (t) => 0.5 + t * 0.3, 2.6);
  row(S.pts[3], S.pts[4], S.ws[3] + 3 * z, S.ws[4] + 9 * z, 3, () => 1, 4.4);
}
function tail(k, K, g, p) {
  const z = K.z * (K.tailK || 1), R = K.R, SD = K.SD || R, t0 = p.tl || [128, 6], ta = (!p.nt && K.tlAdd) || [0, 0, 0], tl = [t0[0] + ta[0], t0[1] + ta[1], (t0[2] || 0) + ta[2]], pts = [add(add(g.hip, g.u1, -2 * K.z), g.f1, -4.4 * K.z)]; let a = tl[0], j = 0;
  for (const l of [4, 5, 5.5, 5.5, 5, 4.5]) { pts.push(add(pts[pts.length - 1], ray(a), l * z)); a += tl[1] + (tl[2] || 0) * j++; }
  // the brush: the long hairs of the underside hang off it in locks
  for (const [j2, t, s] of [[1, 0.5, 3.4], [2, 0.5, 4.4], [3, 0.4, 4.6], [4, 0.3, 4], [5, 0.1, 3]]) { const d = unit(pts[j2], pts[j2 + 1]), un = shady(d); lock(k, add(vlerp(pts[j2], pts[j2 + 1], t), un, 2 * z), norm(add(un, d, 1.2)), s * z, 4.4 * z, R, K.si - 2, { sag: 0.1 }); }
  const tri = (v) => Math.abs(frac(v) - 0.5) * 2, f4 = tone(R, K.si - 1, { hi: 0.7 }), fs = tone(SD, K.sdi ?? K.si - 1, { max: 1 }), T = K.tailTip;
  k.tube(pts, [4.4, 6.6, 8, 8.4, 7.4, 5.2, 1.6].map((w) => w * z), R, { fn: (s, u, t) => (u > 23 * z ? (T ? tone(T, K.tti ?? 1)(s, u, t) : fs(s, u, t + 0.1)) : t > 0.5 + tri(u / (5 * z)) * 0.14 && u > 3 * z ? fs(s, u, t + 0.1) : f4(s, u, t)) });
}
// the mane: locks in two rows from the poll down the nape and over the withers, a ruff under the jaw and down the
// breast. It stands when the hackles do. K.MN its ramp (the saddle's when the kind has none), K.mane how long (1).
function mane(k, K, g, p) {
  const z = K.z, M = K.MN || K.SD || K.R, mi = K.mi ?? (K.sdi ?? K.si - 1), ml = K.mane ?? 1, hk = p.hack || 0, bN = [g.nd[1], -g.nd[0]], dn = [-g.u2[0], -g.u2[1]], b2 = [-g.f2[0], -g.f2[1]], w = K.wide || 1, nw = (K.neckW ?? 13.5) * z;
  const poll = add(g.headAt, bN, nw * 0.3), nape = add(g.nb, bN, nw * 0.46), wth = add(add(g.neck, g.u2, -3 * z), b2, 7.4 * z * w), back = add(add(g.neck, g.u2, -11 * z), b2, 8.6 * z * w);
  const path = (t) => (t < 0.4 ? vlerp(poll, nape, t / 0.4) : t < 0.75 ? vlerp(nape, wth, (t - 0.4) / 0.35) : vlerp(wth, back, (t - 0.75) / 0.25));
  // the spikes of its edge first (each its own lock, out and back off the crest), the mass of it over their roots,
  // then three short lit locks lying on the mass
  const row = (n, t0, t1, l, wd, di, inn, out, sep) => { for (let j = 0; j < n; j++) { const t = lerp(t0, t1, n > 1 ? j / (n - 1) : 0), q = path(t), tg = norm(sub(path(Math.min(1, t + 0.05)), path(Math.max(0, t - 0.05)))), o1 = [tg[1], -tg[0]], o2 = o1[0] <= 0 ? o1 : [-o1[0], -o1[1]];
    k.part(() => lock(k, add(q, o2, -inn * z), norm(add(tg, o2, out + hk * 0.5)), (l + hk * 1.8) * z * ml * (0.7 + 0.6 * tri2(j)), wd * z, M, mi + di, { sag: (ml > 1.2 ? -0.06 : 0.12) - hk * 0.06 }), { sep }); } };
  const long = ml > 1.2, soft = M[Math.max(0, mi - 2)];
  if (K.pup) { row(3, 0.2, 0.9, 5.4, 5, 0, 0.4, 0.9, soft); return; }
  row(long ? 5 : 6, long ? 0.16 : 0.06, long ? 0.84 : 1, long ? 6 : 6.4, long ? 7.4 : 5.6, long ? -1 : 0, long ? 2 : 0.6, long ? 1.05 : 0.85, soft);
  k.part(() => k.tube([add(poll, bN, -2.6 * z), add(nape, bN, -3 * z), add(wth, g.f2, 3.4 * z), add(back, g.f2, 4 * z)], [(long ? 4 : 5.5) * z, 7.5 * z, 8 * z, 5 * z], M, { fn: tone(M, mi, { max: 1 }) }), { sep: soft });
  row(3, long ? 0.3 : 0.2, long ? 0.9 : 0.8, long ? 4.4 : 5, long ? 6 : 4.6, 1, long ? 2.4 : 3.4, long ? 0.8 : 0.5, M[Math.max(0, mi - 1)]);
  // the ruff: off the angle of the jaw and down the throat
  const jaw = add(add(g.headAt, g.nd, -1.5 * z), bN, -nw * 0.36), thr = add(add(g.nb, g.u2, -4 * z), g.f2, 5.4 * z), B = K.BL || M, bi = K.bi ?? mi;
  for (const [t, l, dx] of [[0, 4.5, -0.1], [0.45, 7, -0.3], [0.9, 5, -0.55]]) k.part(() => lock(k, vlerp(jaw, thr, t), norm([dx, 1]), l * z * ml, 5 * z, K.MN ? M : B, K.MN ? mi : bi - 1, { sag: 0 }), { sep: (K.MN ? M : B)[1] });
}
const tri2 = (j) => [0.5, 1, 0.2, 0.8, 0.4][j % 5];
function cape(k, K, g, p) {   // over the top of the near shoulder
  const z = K.z, M = K.MN || K.SD || K.R, mi = K.mi ?? (K.sdi ?? K.si - 1), sh = g.armN.sh, hk = p.hack || 0, aw = (K.aw || 1) * z, ml = K.mane ?? 1;
  (K.MN ? [[-4.4, -4.8, 5], [-0.6, -5.6, 7.4], [3.2, -4.6, 4.4]] : [[-3.4, -5, 4.6], [0.6, -5.4, 5]]).forEach(([x, y, l], j) => k.part(() => lock(k, add(sh, [x * aw, y * aw]), norm([-0.5 + j * 0.1, 1]), (l + hk * 0.8) * aw, 5.4 * aw, M, mi + (j & 1), { sag: 0 }), { sep: M[Math.max(0, mi - 2)] }));
}
// a broken manacle on the near wrist, three links of its chain still hanging from it (p.ch: how far they swing, degrees)
const RING = ['.II.', 'I..i', 'I..i', '.ii.'], EDGE = ['I', 'I', 'i'], LINKS = [RING, EDGE, RING, EDGE, ['.I..', 'I...', 'I..i']];
function cuff(k, K, a, d, p) {
  const z = K.z, IR = K.cuff, n = IR.length, pal = K._lp || (K._lp = { I: IR[n - 1], i: IR[n - 3] }), c0 = add(a.hand, d, -6.4 * z), c1 = add(a.hand, d, -2.2 * z);
  k.tube([c0, c1], [9 * z, 8.6 * z], IR, { flat: true, fn: (s, u, t) => I(IR, u < 1.2 || u > 4.2 * z - 1 ? n - 4 : t < 0.34 ? n - 3 : t < 0.7 ? n - 2 : n - 1) });
  const under = shady(d), dn = under[1] > 0 ? under : [0, 1]; let q = add(vlerp(c0, c1, 0.5), norm(add(dn, [0, 0.6])), 4.6 * z);
  // each link swings a little further than the one it hangs from (p.ch: the last link's angle off the plumb)
  LINKS.forEach((L, j) => { k.grid(L, pal, [L[0].length >> 1, 0], q); q = add(q, ray(90 + (p.ch || 0) * ((j + 1) / LINKS.length)), L.length - 0.5); });
}
function head(k, K, g, p) {
  const z = K.z, R = K.R, HS = K.heads || HEADS, pitch = p.head || 'level', H = HS[pitch] || HS.level, rows = (p.jaw && H.open) || H.shut, ed = (EARMAP[pitch] || EARMAP.level)[p.ears || 'fwd'], ES = K.ears || EARS, E = ES[ed];
  // the neck: thick, carried forward, the saddle along its crest, paler down the throat
  const fs = tone(K.SD || R, K.sdi ?? K.si - 1, { max: 1 }), fb = tone(K.BL || R, K.bi ?? K.si, { b: 0.1 }), fl = tone(R, K.si);
  k.part(() => k.tube([add(g.nb, g.nd, -2.5 * z), add(g.headAt, g.nd, -1 * z)], [(K.neckW ?? 13.5) * z, (K.neckW ?? 13.5) * 0.8 * (H.neck ?? 1) * z], R, { fn: (s, u, t) => (s > 0.66 ? fb(s, u, t - 0.12) : s < -0.3 ? fs(s, u, t) : fl(s, u, t)) }), { sep: R[0] });
  mane(k, K, g, p);
  const q = g.headAt, at = (o) => add(q, [o[0] - H.pivot[0], o[1] - H.pivot[1]]);
  for (let y = 0; y < rows.length && !g.eye; y++) { const x = rows[y].indexOf('g'); if (x >= 0) g.eye = [Math.round(q[0]) + x - H.pivot[0], Math.round(q[1]) + y - H.pivot[1]]; }
  k.part(() => { k.grid(E.f, K.palF, E.fat, at(H.earF)); k.grid(rows, K.pal, H.pivot, q); k.grid((K.earN && K.earN[ed]) || E.n, K.pal, K.earAt ? K.earAt(E.at) : E.at, at(H.earN)); if (K.headOver) K.headOver(k, g, p, at, pitch); }, { sep: R[0] });
}
// the track a claw leaves: sm = { c: [x, height] (the middle of the swing), r, a: [from, to] (ray degrees), ky (the
// arc flattened: seen from the side a rake across the body is a shallow loop) }
function smear(k, K, p) { const z = K.z, s = p.sm, n = 8, pts = [], ws = []; let tot = 0; for (let j = 0; j <= n; j++) { const a = (lerp(s.a[0], s.a[1], j / n) * Math.PI) / 180; pts.push([s.c[0] * z + Math.cos(a) * s.r * z, -s.c[1] * z + Math.sin(a) * s.r * z * (s.ky ?? 1)]); ws.push(lerp(1.6, s.w ?? 5, j / n) * z); if (j) tot += len(sub(pts[j], pts[j - 1])); }
  const F = GORE.flash; k.tube(pts, ws, F, { fn: (sv, u) => { const t = u / tot, e = Math.abs(sv); return t > 0.7 ? (e < 0.55 ? F[3] : F[2]) : t > 0.36 ? (e < 0.5 ? F[2] : F[1]) : F[1]; } }); }
// where his fists strike the ground: shards of light thrown up, hard-edged
function burst(k, K, g) { const F = GORE.flash, z = K.z; for (const a of [g.armN, g.armF]) { const q = [a.hand[0] + 3 * z, 0]; [[-9, 9, 3], [-4, 17, 4], [2, 22, 4], [8, 14, 3], [13, 7, 3]].forEach(([x, h, w], j) => { k.poly([[q[0] + (x - w / 2) * z, 0], [q[0] + x * 1.5 * z, -h * z], [q[0] + (x + w / 2) * z, 0]], F, { i: j % 2 ? 2 : 1, rim: false }); }); k.poly([[q[0] - 2 * z, 0], [q[0] + 2 * z, -9 * z], [q[0] + 5 * z, 0]], F, { i: 3, rim: false }); } }

// the moon on him: where his back and crown end against the night, the topmost pixel of a dark coat takes the cold rim
function rim(k, K) { const im = k.F.img, c = K.rim, w = im.w, h = im.h, src = Img.from(im), lum = (v) => (v & 255) * 0.3 + ((v >> 8) & 255) * 0.59 + ((v >> 16) & 255) * 0.11;
  for (let y = 1; y < h; y++) for (let x = 1; x < w; x++) { const v = src.get(x, y); if (!(v >>> 24) || src.a(x, y - 1) || src.a(x - 1, y - 1) || lum(v) > (K.rimLum ?? 70) || ((x + (y >> 1)) % 9) > 5) continue; if (src.a(x - 1, y) && !src.a(x - 2, y) ) { im.px(x, y, c); continue; } if (src.a(x - 1, y) || src.a(x + 1, y)) im.px(x, y, c); } }
// the tell's glint: a hard four-pointed spark on the claws about to fall ('n' near hand, 'f' far, 'b' both) or in the eye ('e')
const SPARK = ['..w..', '..w..', 'wwWww', '..w..', '..w..'], SPARKS = ['.w.', 'wWw', '.w.'], SPAL = { w: GORE.flash[2], W: GORE.flash[3] };
function glint(k, K, g, p) {
  const at = (a) => add(a.hand, unit(a.el, a.hand), 7 * K.z * (K.handK ?? 1));
  if (p.gl === 'n' || p.gl === 'b') k.grid(SPARK, SPAL, [2, 2], at(g.armN));
  if (p.gl === 'f' || p.gl === 'b') k.grid(SPARKS, SPAL, [1, 1], at(g.armF));
  if (p.gl === 'e' && g.eye) k.grid(SPARKS, SPAL, [1, 1], g.eye);
}
export function wolfman(k, K, p) {
  const g = solve(K, p), sep = K.R[0];
  k.part(() => tail(k, K, g, p), { sep });
  k.part(() => hackles(k, K, g, p), { sep });
  arm(k, K, g.armF, true, p);
  leg(k, K, g.legF, true, p);
  torso(k, K, g, p);
  leg(k, K, g.legN, false, p);
  head(k, K, g, p);
  arm(k, K, g.armN, false, p, g);
  if (K.rim) rim(k, K);
  if (p.gl) k.part(() => glint(k, K, g, p));
  if (p.sm) k.part(() => smear(k, K, p));
  if (p.dust) k.part(() => burst(k, K, g));
  return g;
}
