// The doors: leaves the game turns in 3D on their hinges (src/doors.js), and the frames they hang in. The joiner's shop is
// tools/art/doors/kit.mjs; what each door is, tools/art/doors/leaves*.mjs; what it hangs in, tools/art/doors/frames*.mjs.
//
// A leaf is one relief, D px wide and H px tall, THE HINGE AT u = 0. Everything the game needs is read off that one relief, so
// the shut door, the swinging one and the open one are the same door:
//   <key>_face_<band>   what turns to us as it opens; three light bands (0 deep shade, 1 shade, 2 as painted)
//   <key>_edge_<band>   its free edge, T px thick, in the stuff the leaf is made of at that row, and the lock in it
//   <key>_shut          the shut door: the edge, with whatever stands off its two faces standing off it. A flat 2D picture
//   <key>_pins          the plates on the jamb that its hinges turn on (they stand still while it swings)
//   meta.models[key]    its heights, px by px, in runs: the game builds the solid leaf from them
//   frame_<name>        a doorway: jamb, capital, lintel and crown, and the dark way through (x = 0 the end wall's face); .._low the
//                       same with the low crown it has under a ceiling (LOW in tools/art/doors/frames.mjs)
// A leaf that bears Velscour's V is baked twice (<key>~...): the second is for the other end of a room, where the
// game turns the picture about, and his V must not be turned (docs/HERALDRY.md).
//
//   node tools/art/door.mjs <out.png> [kind ...]     the doors at 1x and 4x: shut and open in their frames, and the bare leaf
import { Img, Atlas } from './px.mjs';
import { KINDS, GEN, STAND, standOf, leafKey, barsOf } from '../../src/doorkinds.js';
import { Piece, REACH, IR, hash, vnoise, clamp } from './doors/kit.mjs';
import { LEAVES } from './doors/leaves.mjs';
import { FRAMES, LOW } from './doors/frames.mjs';
const { max, min, round, floor, hypot } = Math;
export const FRAME = { W: 44, H: 158 };          // a doorway's picture: x from the end wall's face, its foot at the bottom

// ---------------------------------------------------------------- a leaf
export function leafOf(kind, D, H, o = {}) {
  const make = (sh) => { const P = new Piece(D, H, 0, 0, sh); LEAVES[kind](P, D, H, { flip: o.flip }); return P; };
  const face = [], P2 = make(0); for (const sh of [-2, -1]) face.push(make(sh).light()); face.push(P2.light());
  const T = KINDS[kind].T, h = calm(P2.heights(), D, H), I = face[2];
  let lost = 0; for (let i = 0; i < h.length; i++) { if (!I.d[i]) { if (P2.K.m[i]) lost++; h[i] = 0; } else if (!h[i]) h[i] = 3; }   // (lost: stuff was laid there and came out with no colour: a painter's sum went wrong)
  // the free edge: at every row, the stuff of whatever stands farthest out there
  const K = P2.K, edge = [-2, -1, 0].map((sh) => { const E = new Img(T, H); let last = null; for (let y = 0; y < H; y++) { let u = D - 1; while (u >= 0 && !h[y * D + u]) u--; if (u < 0) { last = null; continue; } const q = y * D + u, mt = K.mats[K.m[q]] || { R: IR, b: 2 }, R = mt.R, top = mt !== last, far = u < D - 3 ? -0.6 : 0; last = mt; const nx = y + 1 < H ? K.mats[K.m[(y + 1) * D + u]] : null;
    for (let x = 0; x < T; x++) { const g = mt.tex === 'wood' ? (vnoise(x / 1.2, y / 15, 31) - 0.5) * 1.7 : (vnoise(x / 3, y / 5, 33) - 0.5) * 0.9, lit = x === T - 1 ? min(1.2, R.length - 2.4 - mt.b) : x === 0 ? -1.2 : 0; E.px(x, y, R[clamp(round(mt.b + g + lit + far + (top ? 0.9 : 0) - (nx && nx !== mt ? 0.9 : 0) + sh), 0, R.length - 1)]); } }
    if (P2.seam) for (let y = 2; y < H - 2; y++) { const c = T >> 1, m = K.mats[K.m[y * D + D - 1]] || { R: IR, b: 2 }; E.px(c, y, m.R[clamp(round(m.b) - 1 + sh, 0, m.R.length - 1)]); if (y % 14 === 6) { E.px(c + 1, y, m.R[clamp(round(m.b) + 1 + sh, 0, m.R.length - 1)]); E.px(c, y, m.R[0]); } }   // two plates pinned together
    const L = P2.lock; if (L) { const R = L.R || IR, t = R.length - 1, w = min(T - 2, 4), x0 = floor((T - w) / 2), c = (i) => R[clamp(i + sh, 0, t)]; for (let y = 0; y < 11; y++) for (let x = 0; x < w; x++) E.px(x0 + x, L.y - 5 + y, c(y === 0 || x === w - 1 ? t - 1 : y === 10 || x === 0 ? 1 : t - 2)); for (let y = 0; y < 4; y++) for (let x = 0; x < w - 1; x++) E.px(x0 + x + (w > 3 ? 1 : 0), L.y - 2 + y, c(y === 0 ? t : y === 3 ? 0 : t - 1)); }
    return E; });
  // shut: what stands off either face is seen past the edge, the nearest to us of whatever reaches so far; painted by the
  // rules the solid is dressed by (src/doors.js), so nothing changes colour as it begins to swing
  const S = new Img(T + 2 * REACH, H), g = h.slice(); for (const i of barsOf(D, H, (i) => !h[i])) g[i] = 1; const at = (u, y) => (u < 0 || u >= D ? 0 : g[y * D + u]);
  for (let y = 0; y < H; y++) { for (let x = 0; x < T; x++) S.px(REACH + x, y, edge[2].get(x, y)); for (let k = 1; k <= REACH; k++) { let u = D - 1; while (u >= 0 && at(u, y) < k + 3) u--; if (u < 0) continue; const a = at(u, y), end = !at(u + 1, y), deep = a - 3 > k ? 1 : 0, v = end && at(u - 1, y) >= a ? u - 1 : u, dark = end && u < D - 4;
    S.px(REACH + T - 1 + k, y, face[dark ? 0 : 2 - deep].get(v, y)); S.px(REACH - k, y, face[dark ? 0 : 1 - deep].get(v, y)); } }   // (its outer skin in the light, what is under that a step into the shade)
  // the pintles on the jamb: a plate, its two nails, and the knuckle the barrel sits on
  const pins = new Img(7, H); for (const { y, h: n, R } of P2.pins) { const t = R.length - 1, a = y - 1, b = y + n + 1; for (let j = a; j < b; j++) for (let x = 0; x < 6; x++) pins.px(x, j, R[j === a ? t - 1 : j === b - 1 || x === 0 ? 0 : x === 5 ? t - 2 : max(1, t - 3)]); for (const j of [a + 1, b - 3]) { pins.px(2, j, R[t]); pins.px(2, j + 1, R[0]); } pins.px(6, y, R[t - 1]); for (let j = y + 1; j < y + n; j++) pins.px(6, j, R[j % 3 ? t - 2 : 1]); }
  return { face, edge, shut: S, pins, h, T, D, H, lost, P: P2 };
}
// heights with their crumbs taken out: a px that stands alone goes with what is round it
function calm(h, D, H) { const o = h.slice(); for (let y = 0; y < H; y++) for (let x = 0; x < D; x++) { const q = y * D + x, c = h[q]; if (!c) continue; const n = [x ? h[q - 1] : 0, x < D - 1 ? h[q + 1] : 0, y ? h[q - D] : 0, y < H - 1 ? h[q + D] : 0].filter(Boolean); if (n.length < 3 || n.some((v) => v === c)) continue; n.sort(); o[q] = n[n.length >> 1]; } return o; }
// the heights as the game reads them: for every row, runs of [how many, how high], a letter each
export function packed(h, D, H) { let s = ''; for (let y = 0; y < H; y++) { let x = 0; while (x < D) { const v = h[y * D + x]; let n = 1; while (x + n < D && h[y * D + x + n] === v) n++; s += String.fromCharCode(64 + n) + v; x += n; } } return s; }

// ---------------------------------------------------------------- a doorway
// the arch every room was baked with (mason.mjs doorway), leaf 72 tall: (x, y) from the wall's face and the leaf's head
export const oldArch = (x, y) => (y >= 0 ? x < 23 || (x < 25 && (y >= 58 || y < 6)) : y >= -9 ? x < 28 : hypot(x + 0.5, y + 9.5) < 22);
export function frameOf(name, o = {}) { const H = o.H || GEN.H, P = new Piece(FRAME.W, FRAME.H); FRAMES[name](P, H, { jamb: standOf(name), low: o.low }); const I = P.light(), t = FRAME.H - H;
  for (let y = 0; y < I.h; y++) { if (I.a(1, y) && I.a(0, y)) I.px(0, y, I.get(1, y)); if (STAND[name]) continue; for (let x = 0; x < 28; x++) if (y >= t - (o.low ? min(31, 10 + o.low) : 31) && oldArch(x, y - t) && !I.a(x, y)) { I.px(x, y, P.dark[0]); if (o.miss) o.miss.push([x, y - t]); } }   // it goes on past the wall, so no line is drawn there; and none of the old arch looks out from behind it
  return I; }

export function bakeDoors(leaves, atlas = new Atlas(1024)) {
  const models = {}, done = new Set(), frames = new Set();
  for (const l of leaves) { const key = leafKey(l), f = l.frame && `${l.frame}_${l.H}`;
    if (!done.has(key)) { done.add(key); for (const flip of LEAVES[l.kind].mark ? [0, 1] : [0]) { const L = leafOf(l.kind, l.D, l.H, { flip }), k = key + (flip ? '~' : ''); L.face.forEach((im, i) => atlas.add(`${k}_face_${i}`, whole(im), {})); if (flip) continue; L.edge.forEach((im, i) => atlas.add(`${k}_edge_${i}`, whole(im), {})); atlas.add(`${k}_shut`, whole(L.shut), {}); atlas.add(`${k}_pins`, whole(L.pins), {}); models[key] = packed(L.h, l.D, l.H); } }
    if (f && !frames.has(f)) { frames.add(f); atlas.add(`frame_${f}`, frameOf(l.frame, { H: l.H }), { ox: 0, oy: FRAME.H }); if (LOW[l.frame]) atlas.add(`frame_${f}_low`, frameOf(l.frame, { H: l.H, low: LOW[l.frame] }), { ox: 0, oy: FRAME.H }); } }
  return { atlas, meta: { reach: REACH, models } };
}
// (the atlas crops a picture to its pixels: these are laid by their corners, so their corners are kept)
function whole(im) { im.bounds = () => ({ x: 0, y: 0, w: im.w, h: im.h }); im.crop = () => im; return im; }

// ---------------------------------------------------------------- a sheet to look at
if (process.argv[1] && process.argv[1].endsWith('door.mjs')) {
  const kinds = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(KINDS), out = process.argv[2] || 'doors.png', CW = 150, CH = kinds.includes('gate') ? 160 : 132, per = min(4, kinds.length), n4 = Math.ceil(kinds.length / per);
  const one = new Img(per * CW, n4 * CH).rect(0, 0, per * CW, n4 * CH, 0xff3a2c2e);
  kinds.forEach((kind, i) => { const x0 = (i % per) * CW, y0 = floor(i / per) * CH, D = GEN.D, H = kind === 'gate' ? 110 : GEN.H, L = leafOf(kind, D, H), name = kind, fy = y0 + CH - 4; for (let x = x0; x < x0 + CW - 4; x++) for (let y = fy; y < fy + 3; y++) one.px(x, y, 0xff241a1c);
    const F = FRAMES[name] ? frameOf(name, { H }) : null, J = standOf(kind); if (F) { one.blit(F, x0, fy - FRAME.H); one.blit(F, x0 + 62, fy - FRAME.H); }
    one.blit(L.pins, x0 + J - 6, fy - H); one.blit(L.pins, x0 + 62 + J - 6, fy - H); one.blit(L.shut, x0 + J - REACH, fy - H); one.blit(L.face[2], x0 + 62 + J, fy - H); one.blit(L.face[0], x0 + 122, fy - H); });
  for (const k of kinds) { const miss = []; frameOf(k, { miss }); if (miss.length > 12) console.log(k, 'leaves', miss.length, 'px of the old arch to be filled, from', JSON.stringify(miss[0]), 'to', JSON.stringify(miss[miss.length - 1])); }
  const S = 4, big = new Img(one.w * S, one.h * S); for (let y = 0; y < big.h; y++) for (let x = 0; x < big.w; x++) big.d[y * big.w + x] = one.d[floor(y / S) * one.w + floor(x / S)]; big.save(out); one.save(out.replace(/\.png$/, '_1x.png')); console.log('wrote', out, big.w, 'x', big.h);
}
