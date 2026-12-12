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
  return grid(rows, far ? { H: R[top - 2], h: R[top - 3], d: R[top - 4] } : { H: R[top - 1], h: R[top - 2], d: R[top - 3] });
}

// ---------------------------------------------------------------- the skeleton
export function solve(p, B) {
  const hip = [p.hip[0], -p.hip[1]], up = dir(180 - (p.lean || 0)), fr = [-up[1], up[0]], sy = p.sy || 0;
  const neck = add(hip, up, B.torso);
  const shN = add(add(neck, up, -B.shDrop + sy), fr, -B.shN), shF = add(add(neck, up, -B.shDrop - 0.3 + sy * 0.7), fr, B.shF);
  const floor = (q, m = 1.6) => (p.air ? q : [q[0], Math.min(q[1], -m)]);
  const arm = (sh, a, tgt, bend) => {
    if (tgt) { const r = ikp(sh, add(sh, tgt), B.ua, B.fa, bend ?? 1); return { sh, el: floor(r.mid), hand: floor(r.end) }; }
    const el = floor(add(sh, dir(a[0]), B.ua)), hand = floor(add(el, dir(a[0] + a[1]), B.fa)); return { sh, el, hand };
  };
  const armN = arm(shN, p.an || [0, 10], p.hnA ? sub(p.hnA, shN) : p.hn, p.elN), armF = arm(shF, p.af || [0, 10], p.hfA ? sub(p.hfA, shF) : p.hf, p.elF);
  const leg = (root, f, kb) => { const r = ikp(root, [f[0], -Math.max(f[1], B.ank)], B.th, B.sh, kb ?? -1); return { root, knee: floor(r.mid, 2.4), ankle: r.end, pitch: f[2] || 0 }; };
  return { hip, up, fr, neck, armN, armF, legN: leg(add(hip, fr, B.hipN ?? 0.8), p.fn || [5, B.ank, 0], p.kn), legF: leg(add(hip, fr, B.hipF ?? -0.8), p.ff || [-5, B.ank, 0], p.kf) };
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

// ---------------------------------------------------------------- parts
// leg: trouser from hip to knee to ankle, a boot over the shin, a foot. o: { R (trouser), boot (ramp), bootTop (0..1 of the
// shin where the boot starts), w [thigh, knee, ankle] }
export function drawLeg(L, T, g, far, o) {
  const TR = o.R, BT = o.boot, d = sub(g.ankle, g.knee), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1, w = o.w || [7, 6, 5];
  const ti = far ? (o.ti ?? 1) : (o.ti ?? 1) + 1;
  rb(L, [T(g.root), T(vlerp(g.root, g.knee, 0.5)), T(g.knee)], [w[0], (w[0] + w[1]) / 2, w[1]], band(TR, Math.min(TR.length - 2, ti), { hi: 0.45, lo: 0.4 }));
  const at = (t, back = 0) => T(add(vlerp(g.knee, g.ankle, t), n, bk * back)), bt = o.bootTop ?? 0.45;
  rb(L, [at(0), at(0.45, 0.4), at(1)], [w[1], w[1] - 0.4, w[2]], band(TR, Math.min(TR.length - 2, ti), { hi: 0.45, lo: 0.4 }));
  const bi = far ? (o.bi ?? 1) : (o.bi ?? 1) + 1;
  rb(L, [at(bt - 0.04), at((bt + 1) / 2, 0.3), at(1)], [w[2] + 1.2, w[2] + 0.8, w[2] - 0.2], band(BT, bi, { hi: 0.42, lo: 0.36 }));
  const a = (g.pitch * Math.PI) / 180, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => T(add(add(g.ankle, fa, x), fb, y)), fl = o.foot || 6.4;
  L.poly([Q(-2.6, -1.4), Q(2.2, -1.6), Q(fl, 1.2), Q(fl + 0.4, 3), Q(-2.8, 3)], (x, y) => { const q = sub([x + 0.5, y + 0.5], T(g.ankle)), lx = q[0] * fa[0] + q[1] * fa[1], ly = q[0] * fb[0] + q[1] * fb[1]; return ly > 2 ? BT[Math.max(0, bi - 1)] : lx > 2.6 && ly < 1.9 ? BT[Math.min(BT.length - 1, bi + 1)] : BT[bi]; });
  const top = at(bt - 0.04); for (let s = -2.5; s <= 2.5; s += 0.5) dot(L, [top[0] + n[0] * s, top[1] + n[1] * s], BT[Math.min(BT.length - 1, bi + 1)]);
}

// arm: sleeve from the shoulder (to the elbow, or the wrist), bare or sleeved forearm, the hand.
// o: { S (sleeve ramp), skin, sleeve: 'full' | 'rolled' | 'wide', cuff (ramp), w [shoulder, elbow, wrist], shape, glove (ramp) }
export function drawArm(L, T, g, far, o) {
  const d = sub(g.hand, g.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]], S = o.S, w = o.w || [6, 5, 4];
  const si = far ? (o.si ?? 1) : (o.si ?? 1) + 1, sh = band(S, Math.min(S.length - 2, si), far ? { hi: 0.55, lo: 0.3 } : { hi: 0.6, lo: 0.34 });
  rb(L, [T(add(g.sh, [0, 0.3])), T(vlerp(g.sh, g.el, 0.45)), T(g.el)], [w[0], (w[0] + w[1]) / 2, w[1]], sh);
  const fore = o.sleeve === 'rolled' ? o.skin : S, fi = o.sleeve === 'rolled' ? (far ? 2 : 3) : si;
  if (o.sleeve === 'wide') {   // a robe's bell sleeve: it widens to the wrist and hangs below the forearm
    const hang = [0, 2.2];
    L.poly([T(add(g.el, n, -w[1] / 2)), T(add(g.el, n, w[1] / 2)), T(add(add(g.hand, u, -1.4), n, w[2] / 2 + 2)), T(add(add(add(g.hand, u, -1.6), n, -w[2] / 2 - 2.2), hang)), T(add(add(g.hand, u, -3), n, -w[2] / 2 - 1.4))], (x, y) => {
      const q = sub([x + 0.5, y + 0.5], T(g.el)), s = (q[0] * n[0] + q[1] * n[1]) / (w[2] + 2), lit = n[1] < 0 ? s > 0.35 : s < -0.35; return S[Math.min(S.length - 1, si + (lit ? 1 : 0)) - (s * (n[1] < 0 ? 1 : -1) < -0.55 ? 1 : 0)]; });
  } else rb(L, [T(g.el), T(add(g.hand, u, -2))], [w[1], w[2]], band(fore, Math.min(fore.length - 2, fi), far ? { hi: 0.55, lo: 0.3 } : { hi: 0.6, lo: 0.34 }));
  if (o.sleeve === 'rolled') { const c = o.cuff || S; for (let s = -w[1] / 2 - 0.3; s <= w[1] / 2 + 0.3; s += 0.5) { dot(L, T(add(add(g.el, u, 0.4), n, s)), c[Math.min(c.length - 1, si + 1)]); dot(L, T(add(add(g.el, u, 1.3), n, s)), c[Math.max(0, si - 1)]); } }
  if (o.cuff && o.sleeve !== 'rolled') rb(L, [T(add(g.hand, u, -3)), T(add(g.hand, u, -1.4))], [w[2] + 0.8, w[2] + 0.8], band(o.cuff, Math.min(o.cuff.length - 2, si), { hi: 0.3, lo: 0.3 }), { flat: true });
  const hi = handImg(o.shape || 'fist', u[0], u[1], far, o.glove || o.skin), hc = T(add(g.hand, u, 1.2));
  L.blit(hi, rnd(hc[0] - hi.w / 2), rnd(hc[1] - hi.h / 2));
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
// A head is a grid facing right with a pivot (the neck point). Legends map characters to colours; faces repaint a few.
export function headSet(rows, legend, faces, pivot) {
  const out = {}; for (const [k, map] of Object.entries(faces)) out[k] = grid(rows, { ...legend, ...map });
  return { img: out, pivot };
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

