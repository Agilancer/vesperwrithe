// The folk of Bellmourn: a small character rig shared by every townsman, after the hero's (tools/art/hero.mjs).
// A body is posed as a skeleton and each part is rasterised straight onto the grid at the angle it needs, in hard
// bands from the one light (upper front), with separation lines on the shadow side and a selective outline. Heads and
// hands are pixelled by hand as character grids. Nothing is rotated or scaled as a bitmap.
//
// Units are pixels; x right (the way he faces), y down, feet on y = 0. A character spec (tools/art/folk.mjs) gives the
// body's proportions, its ramps, the head grids and what it wears; a pose gives the joints:
//   hip [x, height], lean (deg, + forward), sy (shoulder lift), br (breath 0..1),
//   an / af: near / far arm [upper angle, bend] (deg, 0 = hanging, + = forward), or hn / hf: hand targets from the shoulder,
//   fn / ff: near / far foot [x, ankle height, pitch], hd: head nod (deg, + = down), face: 'n' | 'blink' | 'talk' | ...,
//   handN / handF: hand shapes, holdN / holdF: what each hand holds { k, a (deg, 0 = along the forearm), ... }.
import { Img, grid, clamp, lerp } from './px.mjs';
import { Frame, ribbon, dir, add, sub, vlerp, len, ikp, band, clipBelow } from './rig.mjs';
import { INK } from './palette.mjs';

export const rb = ribbon, rnd = Math.round;
export const dot = (L, q, c) => { L.px(Math.floor(q[0]), Math.floor(q[1]), c); };
const pk = (keys, u) => { if (u <= keys[0][0]) return keys[0].slice(1); for (let i = 0; i + 1 < keys.length; i++) { const a = keys[i], b = keys[i + 1]; if (u <= b[0]) { const t = (u - a[0]) / (b[0] - a[0]); return a.slice(1).map((v, k) => lerp(v, b[k + 1], t)); } } return keys[keys.length - 1].slice(1); };
export const profileAt = pk;

// ---------------------------------------------------------------- hands
// Bare or gloved hands in a few shapes, drawn pointing down, level and on the diagonal; the other ways are mirror
// images, never rotations. H h d = lit, mid, shaded.
const HANDS = {
  fist: { d: ['.Hh.', 'Hhhd', 'hhdd', '.dd.'], r: ['.HH.', 'Hhhh', 'hhdd', '.dd.'], dr: ['.Hh.', 'Hhhh', 'hhdd', '.dd.'] },
  open: { d: ['Hhd', 'Hhd', 'hhd', 'hhd', '.d.'], r: ['HHHh.', 'hhhhd', 'ddd..'], dr: ['Hh..', 'hHh.', '.hhd', '..dd'] },
  palm: { d: ['HHh', 'Hhh', 'hhd', 'h.d', 'h..'], r: ['HHHhh', 'hhhhd', '.dd..'], dr: ['HH..', 'hHh.', 'hhhd', '..dd'] },   // flat, fingers together, held up to show
  big: { d: ['.HHh.', 'HHhhd', 'hhhdd', '.hdd.'], r: ['.HHh.', 'HHhhh', 'hhhdd', '.ddd.'], dr: ['.HHh.', 'HHhhh', 'hhhdd', '.hdd.'] },   // the smith's great fist
};
HANDS.grip = HANDS.fist;
const flipRows = (rows, fx, fy) => { let r = rows.map((s) => (fx ? [...s].reverse().join('') : s)); if (fy) r = r.reverse().map((s) => s.replace(/[Hd]/g, (c) => (c === 'H' ? 'd' : 'H'))); return r; };
export function handImg(shape, ux, uy, far, R) {
  const a = (Math.atan2(uy, ux) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, H = HANDS[shape] || HANDS.fist;
  const rows = [flipRows(H.r, 0, 0), flipRows(H.dr, 0, 0), H.d, flipRows(H.dr, 1, 0), flipRows(H.r, 1, 0), flipRows(H.dr, 1, 1), flipRows(H.d, 0, 1), flipRows(H.dr, 0, 1)][o];
  const n = R.length, top = n - 1;   // lit, mid, shade from the top of the ramp
  const c = (i) => R[Math.max(0, i)];
  return grid(rows, far ? { H: c(top - 2), h: c(top - 3), d: c(top - 4) } : { H: c(top - 1), h: c(top - 2), d: c(top - 3) });
}

// ---------------------------------------------------------------- the skeleton
// The folk stand on the hero's own skeleton (tools/art/hero.mjs): the same torso, arms and legs to the half pixel, the
// same three-quarter view (the near shoulder back, the far shoulder forward of the spine), so a townsman beside Lord
// Straker is a man of the same make. B.k thickens the limbs for a heavy build; B.wd widens the trunk.
export const B0 = { torso: 17, ua: 8.5, fa: 7.5, th: 15, sh: 14.5, ank: 3, shN: 4.6, shF: 5.2, shDrop: 2.4, wd: 0, k: 1 };
export const STAND = 31.5;
const footNeed = (p) => { const r = (p * Math.PI) / 180, s = Math.sin(r), c = Math.cos(r); return Math.max(-2.6 * s + 3 * c, 6.2 * s + 3 * c, 1.4 * c + 6.4 * s); };
export function solve(p, B) {
  const hip = [p.hip[0], -p.hip[1]], up = dir(180 - (p.lean || 0)), fr = [-up[1], up[0]], sy = p.sy || 0, tw = p.tw || 0, op = p.open || 0;
  const neck = add(hip, up, B.torso), bend = (f) => (p.heroIK ? (f ? -1 : 1) : f);   // heroIK: elN / elF are the hero's flip flags
  const shN = add(add(neck, up, -B.shDrop + sy), fr, -B.shN - tw * 1.6 - op * 0.8), shF = add(add(neck, up, -B.shDrop - 0.2 + sy * 0.7), fr, B.shF + tw * 1.4 + op * 1.5);
  const floor = (q, m = 1.6) => (p.air ? q : [q[0], Math.min(q[1], -m)]);
  const arm = (sh, a, tgt, bend) => {
    if (tgt) { const r = ikp(sh, add(sh, tgt), B.ua, B.fa, bend ?? 1); return { sh, el: floor(r.mid), hand: floor(r.end) }; }
    const el = floor(add(sh, dir(a[0]), B.ua)), hand = floor(add(el, dir(a[0] + a[1]), B.fa)); return { sh, el, hand };
  };
  const armN = arm(shN, p.an || [-8, 12], p.hnA ? sub(p.hnA, shN) : p.hn, bend(p.elN));
  const armF = p.both ? arm(shF, null, sub(add(armN.hand, p.both), shF), bend(p.elF)) : arm(shF, p.af || [9, 14], p.hfA ? sub(p.hfA, shF) : p.hf, bend(p.elF));
  const leg = (root, f, kb) => { const pitch = f[2] || 0, h = p.air ? f[1] : Math.max(f[1], footNeed(pitch)), r = ikp(root, [f[0], -h], B.th, B.sh, kb ?? -1); return { root, knee: floor(r.mid, 2.4), ankle: r.end, pitch }; };
  return { hip, up, fr, neck, tw, armN, armF, legN: leg(add(hip, fr, 0.8), p.fn || [6.5, B.ank, 0], p.kn), legF: leg(add(hip, fr, -0.6), p.ff || [-6, B.ank, 0], p.kf) };
}

// a point in the body's own frame: u up the spine from the hip, v towards the chest
export const bodyPt = (g, u, v) => add(add(g.hip, g.up, u), g.fr, v);
// fill the body's own space: fn(u, v) -> colour or 0
export function bodyFill(L, F, g, box, fn) {
  const c0 = F.P(bodyPt(g, (box[0] + box[1]) / 2, 0)), r = Math.max(box[1] - box[0], 24) / 2 + 12;
  L.fill(c0[0] - r, c0[1] - r, c0[0] + r, c0[1] + r, (x, y) => {
    const w = [x + 0.5 - F.ox - g.hip[0], y + 0.5 - F.oy - g.hip[1]], u = w[0] * g.up[0] + w[1] * g.up[1], v = w[0] * g.fr[0] + w[1] * g.fr[1];
    if (u < box[0] || u > box[1]) return 0; return fn(u, v);
  });
}
const ix = (R, i) => R[clamp(i, 0, R.length - 1)];

// ---------------------------------------------------------------- parts
// leg: the hero's leg. o: { R (trouser ramp), boot (ramp), kind: 'tall' (a boot to the knee with a turned cuff, the
// hero's) | 'short' (an ankle boot under the trouser) | 'shoe', ti / bi (the near leg's step on each ramp), k, buckle }
export function drawLeg(L, T, g, far, o) {
  const TR = o.R, BT = o.boot, k = o.k || 1, d = sub(g.ankle, g.knee), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1;
  const ti = (o.ti ?? 2) - (far ? 1 : 0), bi = (o.bi ?? 3) - (far ? 1 : 0), kind = o.kind || 'tall';
  rb(L, [T(g.root), T(vlerp(g.root, g.knee, 0.45)), T(g.knee)], [7.2 * k, 6.4 * k, 5.2 * k], band(TR, clamp(ti, 0, TR.length - 1), { hi: 0.45, lo: 0.4 }));
  const at = (t, back = 0) => T(add(vlerp(g.knee, g.ankle, t), n, bk * back));
  const mark = (t, col, from, to) => { for (let s = from; s <= to; s += 0.5) dot(L, T(add(vlerp(g.knee, g.ankle, t), n, s)), col); };
  if (kind === 'tall') {
    rb(L, [at(-0.04), at(0.14, 0.2), at(0.4, 0.7), at(0.78, 0.2), at(1)], [5.8 * k, 6 * k, 5.4 * k, 4 * k, 3.8 * k], band(BT, clamp(bi, 0, BT.length - 1), { hi: 0.42, lo: 0.36 }));
  } else {
    rb(L, [at(0), at(0.4, 0.5), at(1)], [5.2 * k, 5 * k, 4.2 * k], band(TR, clamp(ti, 0, TR.length - 1), { hi: 0.45, lo: 0.4 }));
    if (kind === 'short') rb(L, [at(0.62), at(0.8, 0.2), at(1)], [4.8 * k, 4.4 * k, 4 * k], band(BT, clamp(bi, 0, BT.length - 1), { hi: 0.42, lo: 0.36 }));
  }
  const a = (g.pitch * Math.PI) / 180, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => T(add(add(g.ankle, fa, x), fb, y));
  L.poly([Q(-2.4, -1.2), Q(2.2, -1.4), Q(6.4, 1.3), Q(6.6, 3), Q(-2.7, 3)], (x, y) => { const w = sub([x + 0.5, y + 0.5], T(g.ankle)), lx = w[0] * fa[0] + w[1] * fa[1], ly = w[0] * fb[0] + w[1] * fb[1]; return ly > 2 ? ix(BT, bi - 2) : lx > 3 && ly < 1.9 ? ix(BT, bi + 1) : ix(BT, bi); });
  if (kind === 'tall') { mark(0.02, ix(BT, bi + 1), -3 * k, 3 * k); mark(0.13, ix(BT, bi - 1), -3 * k, 3 * k); mark(0.8, ix(BT, bi - 1), -2, 2); if (!far && o.buckle) dot(L, T(add(vlerp(g.knee, g.ankle, 0.8), n, -bk * 1.2)), o.buckle); }
  if (kind === 'short') mark(0.62, ix(BT, bi + 1), -2.4 * k, 2.4 * k);
  if (!far) dot(L, T(add(g.knee, n, -bk * 1.5)), ix(TR, ti + 1));
}

// arm: the hero's arm. A full shoulder tapering to the elbow, the forearm to a cuff, a hand-pixelled hand.
// o: { S (sleeve ramp), si (the near arm's step), skin, sleeve: 'full' | 'rolled' (bare forearm) | 'wide' (a robe's bell
// sleeve), cuff (ramp), shape, glove (ramp), k, stud (a cuff button's colour) }
export function drawArm(L, T, g, far, o) {
  const d = sub(g.hand, g.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]], S = o.S, k = o.k || 1;
  const si = clamp((o.si ?? 2) - (far ? 1 : 0), 0, S.length - 2), sh = band(S, si, far ? { hi: 0.55, lo: 0.3 } : { hi: 0.6, lo: 0.34 });
  const w = far ? [5 * k, 4.6 * k, 3.8 * k, 3.2 * k] : [6.6 * k, 5.4 * k, 4.2 * k, 3.4 * k];
  rb(L, [T(add(g.sh, [0, 0.3])), T(vlerp(g.sh, g.el, 0.4)), T(g.el)], [w[0], w[1], w[2]], sh);
  if (o.sleeve === 'wide') {   // a robe's bell sleeve: it widens to the wrist and hangs below the forearm
    L.poly([T(add(g.el, n, -w[2] / 2)), T(add(g.el, n, w[2] / 2)), T(add(add(g.hand, u, -1.4), n, w[3] / 2 + 2)), T(add(add(add(g.hand, u, -1.6), n, -w[3] / 2 - 2.2), [0, 2.6])), T(add(add(g.hand, u, -3), n, -w[3] / 2 - 1.4))], (x, y) => {
      const q = sub([x + 0.5, y + 0.5], T(g.el)), s = (q[0] * n[0] + q[1] * n[1]) / (w[3] + 2), lit = n[1] < 0 ? s > 0.35 : s < -0.35; return ix(S, si + (lit ? 1 : 0) - (s * (n[1] < 0 ? 1 : -1) < -0.55 ? 1 : 0)); });
    if (o.cuff) { const c = o.cuff; for (let s = -w[3] / 2 - 2; s <= w[3] / 2 + 2; s += 0.5) dot(L, T(add(add(g.hand, u, -1.6), n, s)), ix(c, far ? 2 : 3)); }
  } else if (o.sleeve === 'rolled') {
    const K = o.skin; rb(L, [T(g.el), T(add(g.hand, u, -1.4))], [w[2] - 0.2, w[3]], band(K, clamp(K.length - (far ? 4 : 3), 0, K.length - 2), far ? { hi: 0.55, lo: 0.3 } : { hi: 0.6, lo: 0.34 }));
    const c = o.cuff || S; for (let s = -w[2] / 2 - 0.4; s <= w[2] / 2 + 0.4; s += 0.5) { dot(L, T(add(add(g.el, u, 0.2), n, s)), ix(c, si + 1)); dot(L, T(add(add(g.el, u, 1.2), n, s)), ix(c, si - 1)); }
  } else {
    rb(L, [T(g.el), T(add(g.hand, u, -2.2))], [w[2], w[3]], sh);
    if (o.cuff) { const c = o.cuff, ci = clamp(c.length - (far ? 3 : 2), 0, c.length - 2); rb(L, [T(add(g.hand, u, -2.4)), T(add(g.hand, u, -0.6))], [w[3] + 0.8 + (far ? 0 : 0.4), w[3] + 0.8 + (far ? 0 : 0.4)], band(c, ci, { hi: 0.3, lo: 0.3 }), { flat: true }); }
  }
  const shape = o.shape || 'fist', hi = handImg(shape, u[0], u[1], far, o.glove || o.skin), hc = T(add(g.hand, u, shape === 'open' || shape === 'palm' ? 1.6 : 1.2));
  L.blit(hi, rnd(hc[0] - hi.w / 2), rnd(hc[1] - hi.h / 2));
  if (!far) { dot(L, T(add(g.sh, [0.5, -2.2])), ix(S, si + 2)); dot(L, T(add(g.sh, [1.5, -1.6])), ix(S, si + 1)); if (o.stud) dot(L, T(add(add(g.hand, u, -3.4), n, 1.2)), o.stud); }
}

// The torso: the hero's trunk in three-quarter view, in its own space (u up the spine from the hip, v towards the
// chest). The back and the front run straight from the belt to square shoulders, the chest is one flat plane facing the
// light. B.wd widens it (a smith, a man in plate), B.belly rounds the front under the ribs.
// S.torso(c) colours a cell: c = { u, v, back, front, e (where the near front of a coat overlaps the far), p }.
export const edgeAt = (u, tw = 0, op = 0) => lerp(2.5, 1.5, clamp((u - 5) / 11)) + tw * 1.1 - op * 1.5;
export function drawTorso(L, F, g, p, S) {
  const tw = g.tw, br = p.br || 0, op = p.open || 0, wd = S.B.wd || 0, belly = S.B.belly || 0;
  bodyFill(L, F, g, [-1.6, 17.6], (u, v) => {
    const sh = 6.2 + tw * 0.8 + br * 0.4 + op * 1.1 + wd;
    const back = (u < 4 ? -5 : u < 11 ? lerp(-5, -6, (u - 4) / 7) : u < 13 ? lerp(-6, -6.8 - tw * 0.6, (u - 11) / 2) : u < 15.6 ? -6.8 - tw * 0.6 : lerp(-6.8 - tw * 0.6, -3.6, (u - 15.6) / 2)) - (u < 15.6 ? wd : wd * clamp((17.6 - u) / 2));
    const front = (u < 4 ? 4.4 : u < 13 ? lerp(4.4, 5.4 + br * 0.4 + op * 0.6, (u - 4) / 9) : u < 15.8 ? lerp(5.4 + br * 0.4 + op * 0.6, sh - wd, (u - 13) / 2.8) : lerp(sh - wd, 4, (u - 15.8) / 1.8)) + (u < 15.8 ? wd : wd * clamp((17.6 - u) / 1.8)) + belly * Math.max(0, 1 - ((u - 6) / 6) ** 2);
    if (v < back || v > front) return 0;
    return S.torso({ u, v, back, front, e: edgeAt(u, tw, op), p, tw });
  });
}
// the hero's coat planes on any ramp: the far front one flat lit plane with the shoulder's crest above it, the near
// front's lit edge and its even band, the shadow down the back. b = the body tone's step on the ramp.
export function planes(R, c, b = 1) {
  const { u, v, back, front, e } = c;
  if (u >= 5 && v >= e) return ix(R, u > 15.9 ? b + 2 : u > 13.6 && v > front - 1.4 ? b + 2 : v > front - 0.9 && u < 13.6 ? b : b + 1);
  if (u >= 5.6 && v > e - 1.1) return ix(R, b + 2);
  if (u > 16.1) return ix(R, b + 2);
  if (v < back + 1.7 || (u < 3.2 && v < -1)) return ix(R, b - 1);
  if (u >= 5.6 && v > e - 2.6) return ix(R, b + 1);
  return ix(R, b);
}
// a belt at the hero's height on the trunk, with a buckle at the front: returns a colour, or 0 outside it
export const belt = (c, R, buckle) => (c.u >= 3.2 && c.u < 5 ? (buckle && c.v > 1.4 + c.tw && c.v < 3.2 + c.tw ? buckle[c.u > 4 ? 3 : 2] : ix(R, c.v < c.back + 1.6 ? 1 : c.u > 4.2 ? 3 : 2)) : 0);
// a scarf or neckcloth: one close turn round the neck and the knot behind it, as the hero's (drawWrap in hero.mjs)
export function drawWrap(L, F, g, R, o = {}) {
  const nk = add(g.neck, g.up, 0.6), kn = add(add(nk, g.fr, -5.4), g.up, 1.2), T = (q) => F.P(q), c0 = T(nk), n = R.length;
  L.fill(c0[0] - 9, c0[1] - 8, c0[0] + 9, c0[1] + 8, (x, y) => {
    const w = [x + 0.5 - F.ox - nk[0], y + 0.5 - F.oy - nk[1]], u = w[0] * g.up[0] + w[1] * g.up[1], v = w[0] * g.fr[0] + w[1] * g.fr[1];
    if (v < -3.8 || v > 4.4) return 0;
    let top = 3 - 0.12 * (v + 4), bot = -0.4 - 0.12 * (v + 4);
    if (v < -3) { const k = (-3 - v) * 0.9; top -= k; bot += k; } if (v > 3.4) { const k = (v - 3.4) * 1.2; top -= k; bot += k * 0.6; }
    if (u > top || u < bot) return 0;
    const t = (u - bot) / (top - bot);
    return t > 0.72 ? R[n - 2] : t < 0.28 ? R[n - 4] : R[n - 3];
  });
  if (o.knot !== false) { const k = T(add(kn, g.fr, 0.8)); L.ellipse(k[0], k[1], 1.9, 2.1, (x, y, a, b) => R[b < -0.3 ? n - 2 : b > 0.4 ? n - 4 : n - 3]); }
  dot(L, T(add(add(nk, g.fr, 2.2), g.up, 2.4)), R[n - 1]);
  return kn;
}

// a skirt, robe or apron panel hanging from the body: top edge [u, vBack, vFront] in body space, hem [x0, x1, y] in
// frame space (y up from the feet, so 2 is just off the floor); shaded in vertical bands, folds as darker wedges.
export function panel(L, T, g, top, hem, R, o = {}) {
  const [tu, tv0, tv1] = top, a = bodyPt(g, tu, tv0), b = bodyPt(g, tu, tv1), base = o.base ?? 2, folds = o.folds || [];
  const pts = [a, b, [hem[1], -hem[2]], [hem[0], -hem[2]]];
  if (o.mid) pts.splice(2, 0, o.mid);
  L.poly(pts.map(T), (x, y) => {
    const fy = y + 0.5 - T([0, 0])[1], yy = -fy, t = clamp((a[1] + b[1]) / 2 === -hem[2] ? 0 : (-yy - (a[1] + b[1]) / 2) / (-hem[2] - (a[1] + b[1]) / 2)), x0 = lerp(a[0], hem[0], t), x1 = lerp(b[0], hem[1], t);
    const s = ((x + 0.5 - T([0, 0])[0]) - x0) / Math.max(1, x1 - x0);   // 0 at the back edge, 1 at the front
    for (const [f0, f1, wd, c] of folds) { if (Math.abs(s - lerp(f0, f1, t)) < wd * (0.4 + t)) return R[clamp(base + c, 0, R.length - 1)]; }
    if (o.hemBand && -yy - (-hem[2]) > -o.hemBand) return o.hemBand2 ? o.hemBand2[(Math.floor(x) & 1) + 1] : R[clamp(base - 1, 0, R.length - 1)];
    return R[clamp(base + (s > (o.lit ?? 0.72) ? 1 : s < (o.dark ?? 0.18) ? -1 : 0), 0, R.length - 1)];
  });
}

// ---------------------------------------------------------------- heads
// A head is a hand-pixelled grid facing right, on the hero's own skull (tools/art/hero.mjs HEADS.level: ten columns
// by eleven rows, the neck under column 10), with a pivot at the neck. Legends map characters to colours; faces
// repaint the eye and the mouth. Two more angles are cut from the same grid by sliding whole rows one pixel (the crown
// forward and the jaw back to nod, the other way to lift the chin): rows slide, nothing is rotated.
const slide = (rows, top, dx, jaw) => { const w = Math.max(...rows.map((r) => r.length)) + 2; return rows.map((r, i) => { const s = '.' + r.padEnd(w - 1, '.'), k = i <= top ? dx : i >= jaw ? -dx : 0; return k > 0 ? '.' + s.slice(0, -1) : k < 0 ? s.slice(1) + '.' : s; }); };
export function headSet(rows, legend, faces, pivot, o = {}) {
  const top = o.top ?? pivot[1] - 8, jaw = o.jaw ?? pivot[1] - 2, sets = { level: slide(rows, -1, 0, 99), down: slide(rows, top, 1, jaw), up: slide(rows, top, -1, jaw) }, out = {};
  for (const [a, rs] of Object.entries(sets)) { out[a] = {}; for (const [k, map] of Object.entries(faces)) out[a][k] = grid(rs, { ...legend, ...map }); }
  return { img: out.level, tilt: out, pivot: [pivot[0] + 1, pivot[1]] };
}
export const headFor = (hd) => (hd > 7 ? 'down' : hd < -6 ? 'up' : 'level');
// the neck: a short column of skin from under the jaw into the collar (the hero's is hidden by his scarf)
export function drawNeck(L, T, g, K, o = {}) {
  const n = K.length, w = o.w || 5, a = T(add(add(g.neck, g.up, -1.5), g.fr, 0.4)), b = T(add(add(g.neck, g.up, 4.6), g.fr, 0.8));
  rb(L, [a, b], [w + 0.6, w], (s) => (s < -0.3 ? K[n - 5] ?? K[0] : s > 0.5 ? K[n - 3] : K[n - 4]), { flat: true });
}

// ---------------------------------------------------------------- one frame
// spec.draw(F, g, pose, T) lays the body; this wraps it: frame, solve, clip to the floor, outline.
export function frameOf(spec, pose, size = [96, 96, 48, 88]) {
  const F = new Frame(...size), g = solve(pose, spec.B), T = (q) => F.P(q);
  spec.draw(F, g, pose, T);
  if (!pose.air) clipBelow(F.img, F.oy);
  F.finish({ color: INK });
  return { F, g };
}

// ---------------------------------------------------------------- clips
// key poses held for a number of ticks, with in-betweens mixed from the keys around them
function mixV(a, b, t) {
  if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, t);
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.map((v, i) => mixV(v, b[i], t));
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) {
    const o = { ...(t < 0.5 ? a : b) }; for (const k of Object.keys(a)) if (k in b) o[k] = mixV(a[k], b[k], t); return o;
  }
  return t < 0.5 ? a : b;
}
export const mix = (a, b, t) => mixV(a, b, t);
const ease = (t) => t * t * (3 - 2 * t);


// a clip from keys: [pose, ticks, frames between (in-betweens to the next key), ev]
export function clip(keys, o = {}) {
  const out = [];
  keys.forEach(([pose, ticks, between = 0, ev], i) => {
    out.push({ pose, t: ticks, ev });
    const nx = keys[i + 1] || (o.loop ? keys[0] : null);
    if (nx && between) for (let k = 1; k <= between; k++) { const tt = ease(k / (between + 1)); out.push({ pose: mix(pose, nx[0], tt), t: o.tb || 3 }); }
  });
  return { frames: out, loop: !!o.loop, move: o.move || 0 };
}

