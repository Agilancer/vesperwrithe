// The Bone-witch (the magi of Phobos): the hook-nosed hedge-witch of the old atlas, in her horned circlet, a dead giant's ribs
// for a mantle and a great thigh bone in her fist. The figure and every key of her are in _bonewitch.mjs; this lays them out as
// the clips her controller knows (src/foes/redo/bonewitch.js), and paints what she throws and raises:
//   skull  the curse off the bone's end, a skull in green fire (2)
//   jaw    the knuckle bones under him: they lie, knit, gape and snap (4)
//   cage   the giant's ribs up round her: coming up (0), whole (1), one struck out (2), two struck out (3), fallen loose (4)
import { ramped } from './_ramps.mjs';
import { Img, INK, R, PAL } from '../_kit.mjs';
import { bakeClips, rag, stamp, mk, key } from '../rogues/_men.mjs';
import { BONE, K, NECRO, clips, paint } from './_bonewitch.mjs';
const PH = PAL.PHOBOS;
const curve = (pts) => { const o = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; for (let k = 0; k < 5; k++) { const t = k / 5; o.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t))); } } o.push(pts[pts.length - 1]); return o; };
// a long bone bowed through its points, w0 thick at the root and w1 at its point
const bow = (im, x0, y0, pts, w0, w1, tone = [3, 4, 5]) => { const l = curve(pts).map(([x, y]) => [x0 + x, y0 + y]); rag(im, l, l.map((_, i) => w0 + ((w1 - w0) * i) / (l.length - 1)), BONE, tone, [1]); };
const layer = (im, fn) => { const L = new Img(im.w, im.h); fn(L); L.outline(INK); im.blit(L, 0, 0); };
const SKULL = mk(`
    ..34444..
    .3444555.
    344455555
    344455555
    34kk45kk5
    34kgk5kgk
    .34k45kk4
    ..344k54.
    ..3k4k4k.
    ..334343.`, { ...key({ 12345: [BONE, 1] }), k: NECRO[0], g: NECRO[4] }, [4, 5]);
const skull = () => [0, 1].map((v) => { const im = new Img(30, 18); const T = v ? [[13, 1], [6, 3], [9, 6], [1, 8], [8, 10], [4, 14], [13, 16]] : [[13, 1], [4, 2], [8, 6], [2, 11], [8, 11], [6, 15], [13, 16]]; im.poly(T.map(([x, y]) => [x + 3, y]), NECRO[2]); im.poly(T.map(([x, y]) => [x + 6 + (x < 9 ? 1 : 0), 8.5 + (y - 8.5) * 0.7]), NECRO[3]); im.poly(T.map(([x, y]) => [x + 9, 8.5 + (y - 8.5) * 0.45]), NECRO[4]); layer(im, (L) => stamp(L, SKULL, [20, 9])); return { img: im, ox: 19, oy: 9 }; });
const bit = (L, x, y, v) => { const C = [BONE[5], BONE[4], BONE[3]]; if (v) { L.rect(x, y - 2, 2, 1, C[0]); L.px(x + 1, y - 1, C[1]); L.px(x + 2, y, C[1]); L.rect(x + 2, y + 1, 2, 1, C[2]); L.px(x + 3, y, C[0]); } else { L.rect(x, y - 1, 1, 1, C[0]); L.rect(x, y + 1, 1, 1, C[2]); L.rect(x + 1, y, 3, 1, C[1]); L.px(x + 1, y, C[0]); L.rect(x + 4, y - 1, 1, 1, C[0]); L.rect(x + 4, y + 1, 1, 1, C[2]); } };
const tooth = (L, x, y, dx, dy) => { L.poly([[x, y - 2], [x + dx, y + dy], [x, y + 2]], BONE[4]); L.line(R(x), R(y - 1), R(x + dx * 0.7), R(y + dy * 0.7 - 1), BONE[5]); };
const jaw = () => {
  const make = (h, fn) => { const im = new Img(48, h + 6); fn(im, 24, h + 3); return { img: im, ox: 24, oy: h + 3 }; };
  return [
    make(8, (im, x, y) => layer(im, (L) => { bit(L, x - 16, y - 2, 0); bit(L, x - 8, y - 3, 1); bit(L, x - 2, y - 2, 0); bit(L, x + 5, y - 2, 1); bit(L, x + 11, y - 2, 0); bit(L, x - 5, y - 5, 0); })),
    make(16, (im, x, y) => { layer(im, (L) => { bow(L, x, y, [[-3, -1.6], [-10, -2.4], [-16, -6], [-17, -10]], 1.8, 1.2); for (const [a, b] of [[-9, -4], [-13, -7]]) tooth(L, x + a, y + b, 1.5, -4); }); layer(im, (L) => { bow(L, x, y, [[2, -1.6], [9, -2.6], [15, -5], [17, -8]], 1.8, 1.2); for (const [a, b] of [[7, -4], [12, -6]]) tooth(L, x + a, y + b, -1.5, -4); bit(L, x - 2, y - 2, 0); }); }),
    make(30, (im, x, y) => { layer(im, (L) => { for (const [a, b] of [[-13, -8], [-16, -13], [-18, -18.5], [-18, -24]]) tooth(L, x + a, y + b, 6, -2); bow(L, x, y, [[-1, -1.6], [-10, -3.4], [-17, -11], [-19, -20], [-17, -28]], 2.6, 1.3); }); layer(im, (L) => { for (const [a, b] of [[12, -7], [16, -12], [18, -17], [18, -22]]) tooth(L, x + a, y + b, -6, -2); bow(L, x, y, [[1, -1.6], [10, -3], [17, -10], [19, -18], [18, -26]], 2.6, 1.3); }); }),
    make(26, (im, x, y) => {
      im.poly([[-2, -2], [8, -4], [11, -11], [8, -18], [-1, -22], [-9, -18], [-12, -11], [-8, -4]].map(([a, b]) => [x + a, y + b]), PH.black[1]); const fang = (a, b, w) => { im.poly([[x + a, y + b - 2], [x + a + w, y + b], [x + a, y + b + 2]], BONE[4]); im.line(x + a, y + b - 1, R(x + a + w * 0.6), y + b - 1, BONE[5]); };
      for (const [a, b, w] of [[-9, -17, 9], [-11, -12, 12], [-10, -7, 11]]) fang(a, b, w); for (const [a, b, w] of [[8, -15, -10], [10, -9, -11], [6, -5, -6]]) { fang(a, b, w); im.line(x + a, y + b + 2, x + a + w, y + b, INK); }
      layer(im, (L) => bow(L, x, y, [[2, -1.6], [9, -3], [13, -10], [10, -18], [3, -23]], 2.2, 0.8)); layer(im, (L) => bow(L, x, y, [[-2, -1.6], [-10, -3], [-14, -11], [-10.6, -20], [-2, -25]], 2.2, 0.8)); }),
  ];
};
// the giant's ribs, roots in the floor: the two behind her stand over her crown, points together, two tones down; the two before her
// end under her chin, so that her face, her horns and the raised claw are always clear. No two of a height, left or right
const RIBS = [[[-9, -1], [-17, -16], [-20, -38], [-13, -57], [0, -67]], [[-17, -1], [-26, -11], [-28, -25], [-22, -39]], null, [[9, -1], [17, -15], [20, -36], [15, -53], [4, -61]], [[17, -1], [26, -11], [28, -23], [23, -36]]], FAR = [0, 3], NEAR = [1, 4];
const cage = () => {
  const W = 70, Y = 72, make = (fn) => { const im = new Img(W, Y + 4); fn(im, W / 2, Y); return { img: im, ox: W / 2, oy: Y }; }, knob = (L, x, y) => { L.rect(x - 3, y - 3, 6, 3, BONE[3]); L.rect(x - 2, y - 4, 4, 2, BONE[4]); }, cut = (pts, h) => pts.map(([x, y]) => [x * (0.8 + 0.2 * h), y * h]);
  const ribs = (order, skip, h = 1) => (im, x, y) => { for (const i of order) { if (skip.includes(i)) { layer(im, (L) => { const [a, b] = RIBS[i]; bow(L, x, y, [a, [(a[0] + b[0]) / 2, -9], [b[0], -15]], 2.4, 1.8, order === FAR ? [1, 2, 3] : [3, 4, 5]); }); continue; } layer(im, (L) => bow(L, x, y, cut(RIBS[i], h), 2.8, 0.6, order === FAR ? [1, 2, 3] : [3, 4, 5])); } layer(im, (L) => { for (const i of order) knob(L, x + RIBS[i][0][0], y + 1); }); };
  const set = (o) => [make(ribs(o, [], 0.52)), make(ribs(o, [])), make(ribs(o, [4])), make(ribs(o, [4, 0]))];
  return { back: set(FAR), front: [...set(NEAR), make((im, x, y) => { layer(im, (L) => bow(L, x, y, [[-30, -2], [-20, -6], [-8, -6.6], [2, -2]], 1.6, 0.9, [2, 3, 4])); layer(im, (L) => bow(L, x, y, [[30, -2.4], [20, -7], [10, -7], [1, -3]], 1.8, 0.9)); layer(im, (L) => bow(L, x, y, [[-17, -1.6], [-9, -3.6], [4, -4], [14, -1.6]], 1.6, 0.9)); layer(im, (L) => { for (const a of [-24, -12, 9, 19]) knob(L, x + a, y + 1); }); })] };
};
export function bakeKind() { const c = cage(); return ramped({ clips: bakeClips(K, paint, clips), shots: { skull: skull(), jaw: jaw(), cage: c.front, cageb: c.back } }); }
