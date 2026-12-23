// Lord Straker at home, for the scenes: reading, walking with a book, with a spade, asleep, and got out of bed. Keyed on his own
// body (tools/art/straker/), so his head, his coat and his build are the hero's, never drawn again. What the game does for him in
// play is laid on here by hand: the two tails of his scarf (indoors they lie down his back), and what he holds.
//
// Every frame's origin is on the floor under him, but the bed's, whose origin is the left post's foot of a bed `LEN` px long (the
// lodge's: tools/art/town_lodge.mjs bed), so that a frame laid on the bed's own place lies in it.
import { Img, C, clamp, lerp, grid } from './px.mjs';
import { HERO as H, ENV as E, FOLK as F, INK } from './palette.mjs';
import { drawHero } from './straker/figure.mjs';
import { Vol } from './straker/raster.mjs';
import { Town } from './town_light.mjs';

import { peel, prepAnim } from './straker/moves.mjs';
import { ANK } from './straker/figure.mjs';
const { sin, cos, abs, max, min, floor, round, PI, hypot } = Math, SC = H.scarf;

// ---------------------------------------------------------------- his scarf's tails, down his back and still
// from the knot (its anchor), each a strip that hangs; `lean` the way his back slopes, `sway` for a man walking
function tails(im, ox, oy, k, o = {}) {
  const T = new Img(im.w, im.h); for (const [n, L, dx, s] of [[0, o.L ?? 27, -1.6, 0], [1, (o.L ?? 27) - 6, 1.2, 1]]) { let x = k[0] + ox + dx * 0.5, y = k[1] + oy; for (let j = 0; j < L; j++) { const u = j / L; x += (o.back ?? -0.16) * (1 - u) + (o.sway || 0) * sin(u * 2.6 + s) * 0.22 + dx * 0.03; y += 1; const w = 3 + (u > 0.25 && u < 0.9 ? 1 : 0); for (let i = 0; i < w; i++) { const c = i === 0 ? 1 - s : i === w - 1 ? 3 - s : 2 - s; T.px(round(x) + i - 1, round(y), SC[clamp(c, 0, 4)]); } if (j === L - 1 || j === L - 3) for (let i = 0; i < w; i += 2) T.px(round(x) + i - 1, round(y) + 1, SC[1]); } }
  // (ink round it where it meets the air)
  const O = new Img(im.w, im.h); for (let y = 1; y < im.h - 1; y++) for (let x = 1; x < im.w - 1; x++) { if (T.get(x, y)) O.px(x, y, T.get(x, y)); else if (T.get(x - 1, y) || T.get(x + 1, y) || T.get(x, y - 1) || T.get(x, y + 1)) O.px(x, y, INK); }
  if (o.over) { const R = Img.from(im); for (let i = 0; i < R.d.length; i++) if (O.d[i] && (T.d[i] || !R.d[i])) R.d[i] = O.d[i]; return R; }
  O.blit(im, 0, 0); return O;
}
// ---------------------------------------------------------------- a book, open, held up before him: its covers to us, its leaves to his face
const BK = { C: H.leather[4], c: H.leather[3], k: H.leather[1], g: H.gold[2], p: F.cream[4], q: F.cream[3], n: F.cream[2], o: INK };
const BOOKS = {
  up: grid(['.oooo......', 'oppqcoo....', 'oppqcCCoo..', 'oppqcCCCco.', '.opqcCgCco.', '.opqcCCCco.', '.opqcCgCco.', '..oqcCCCco.', '..oqkcCCco.', '...okkccco.', '....oookko.', '.......oo..'], BK),
  turn: grid(['.ooooo.....', 'opppqqoo...', 'opnqcccoo..', 'opppqCCCco.', '.oppqqCCco.', '.opqcqqCco.', '.opqcCgqco.', '..oqcCCCco.', '..oqkcCCco.', '...okkccco.', '....oookko.', '.......oo..'], BK),
};
const lay = (F0, im, name, dx = 0, dy = 0) => { const b = BOOKS[name], h = F0.anchors.hand; im.blit(b, F0.ox + h[0] - 4 + dx, F0.oy + h[1] - 9 + dy); };
// a hand's few pixels over what it holds
const grip = (F0, im, h, up = 0) => { const G = H.glove, x = F0.ox + h[0], y = F0.oy + h[1] + up; for (const [i, j, c] of [[0, 0, 3], [1, 0, 2], [0, 1, 2], [1, 1, 2], [2, 1, 1], [0, 2, 1], [1, 2, 1]]) im.px(x + i, y + j, G[c]); };

const out = {};
const keep = (name, im, ox, oy, d) => { const b = im.bounds(); (out[name] ||= []).push({ img: im.crop(b.x, b.y, b.w, b.h), ox: ox - b.x, oy: oy - b.y, d }); };
function run(name, frames, o, fn) { const A = prepAnim(frames, o); A.frames.forEach((p, i) => { const F0 = drawHero(p); let im = fn ? fn(F0, p, i) : F0.img; keep(name, im, F0.ox, F0.oy, p.d); }); if (o && o.loop) out[name].loop = true; if (o && o.move) out[name].move = o.move; }
export function home() {
  for (const k of Object.keys(out)) delete out[k];
  // ---- in his chair (its seat 24 px over the floor), the book up; a leaf turned
  const sat = (o) => ({ hip: [0, 24.4], lean: -9, yaw: 34, yawP: 20, fn: [13, ANK, 0], ff: [17, ANK, 0], hn: [12.4, 5.4], hf: [13.6, 5], handN: 'fist', handF: 'fist', hd: 16, cw: 0, fl: 0, ...o });
  const book = (b, dy = 0) => (F0, p) => { const im = tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, { L: 15, back: -0.05 }); lay(F0, im, p.leaf ? 'turn' : 'up', 3, -2 + dy); grip(F0, im, F0.anchors.hand); return im; };
  run('read', [{ d: 50, ...sat() }, { d: 44, ...sat({ br: 1, sy: 1 }) }, { d: 5, ...sat({ leaf: 1, hf: [14.6, 3.6] }) }, { d: 5, ...sat({ leaf: 1, hf: [11.6, 2.8] }) }, { d: 5, face: 'blink', ...sat({}) }], { loop: true, coat: { pre: 0 } }, book());
  // he hears it: the book comes down, his head comes up
  run('listen', [{ d: 6, ...sat({ hd: 4, hn: [12.4, 8], hf: [13.4, 8] }) }, { d: 60, ...sat({ hd: 0, lean: -5, hn: [12, 11], hf: [13, 11] }) }], { coat: { pre: 0 } }, book());
  // ---- the road, with the book: a slow walk, his eyes never off the page; and the sword in the other hand, when it is wanted
  const X = [2, 1, 0, -1, -2, -1.15, 0.35, 1.5], LIFT = [0, 0, 0, 0, 0, 3.2, 4.6, 1.8], PITCH = [-15, 0, 0, 0, 24, 40, 12, -13], UP = [-0.9, -0.5, 0.7, 0.4, -0.9, -0.5, 0.7, 0.4];
  const foot = (i) => { i &= 7; const x = 1 + X[i] * 4; return i === 4 ? peel(x, PITCH[i]) : [x, ANK + LIFT[i], PITCH[i]]; }, step = (i, o = {}) => { const c = cos((i / 8) * PI * 2); return { hip: [0, 30.7 + UP[i & 7] * 0.8], lean: 3, yaw: 34 + c * 5, yawP: 22 - c * 6, fn: foot(i), ff: foot(i + 4), hf: [12.6, 5 - UP[(i + 7) & 7] * 0.5], handF: 'fist', an: [-14 - c * 15, 26 - c * 6], hd: 14, cw: 9 + c * 3, fl: 0.4, ...o }; };
  const walkBook = (F0, p, i) => { const im = tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, { L: 29, back: -0.3, sway: sin((i / 8) * PI * 2) }), h = F0.anchors.handF || [0, 0]; const b = BOOKS[p.leaf ? 'turn' : 'up']; const J = new Img(im.w, im.h); J.blit(b, F0.ox + h[0] - 2, F0.oy + h[1] - 10); J.blit(im, 0, 0); for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const c = b.get(x, y); if (c && x > 0) J.px(F0.ox + h[0] - 2 + x, F0.oy + h[1] - 10 + y, c); } grip(F0, J, h, 0); return J; };
  run('stroll', Array.from({ length: 8 }, (_, i) => ({ d: 6, ...step(i) })), { loop: true, move: 4 / 6, coat: { rip: 1 } }, walkBook);
  run('walk', Array.from({ length: 8 }, (_, i) => ({ d: 6, ...step(i, { hf: undefined, af: [16 + cos((i / 8) * PI * 2) * 15, 30], hd: 3 }) })), { loop: true, move: 4 / 6, coat: { rip: 1 } }, (F0, p, i) => tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, { L: 29, back: -0.3, sway: sin((i / 8) * PI * 2) }));
  const st = (b) => ({ hip: [0, 31.5], lean: 1, yaw: 38, yawP: 22, fn: [-5, ANK, 0], ff: [6, ANK, 0], an: [-10, 22], af: [12, 24], cw: 0, fl: 0, sy: b, br: b });
  run('stand', [{ d: 34, ...st(0) }, { d: 30, ...st(1) }, { d: 5, face: 'blink', ...st(0) }], { loop: true, coat: { rip: 0 } }, (F0) => tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, { L: 30 }));
  // (the cut: three frames of the same walk, the near arm across and back, his sword in it; a crescent where it went)
  const cut = (F0, p, i) => { const J = walkBook(F0, p, i + 2), h = F0.anchors.hand, a = [-2.35, -0.12, 0.75][i], I = E.iron, x0 = F0.ox + h[0] + 1, y0 = F0.oy + h[1]; if (i === 1) for (let r = 15; r < 33; r++) for (let q = 0; q < 90; q++) { const b = a - (q / 90) * 1.9, w = (1 - q / 90) * 12; if (abs(r - 26) > w * 0.55) continue; const x = round(x0 + cos(b) * r), y = round(y0 + sin(b) * r); if (!J.get(x, y)) J.px(x, y, I[q < 26 ? 6 : q < 58 ? 5 : 3] ?? I[I.length - 1]); }
    for (let r = -5; r < 28; r++) for (let w = -2; w <= 2; w++) { const x = round(x0 + cos(a) * r - sin(a) * w), y = round(y0 + sin(a) * r + cos(a) * w); if (abs(w) === 2) { if (r > 2 && !J.get(x, y)) J.px(x, y, INK); continue; } J.px(x, y, r < 1 ? H.leather[2] : r < 3 ? H.gold[3] : r > 26 && w ? INK : I[w < 0 ? 6 : w ? 3 : 5] ?? I[I.length - 1]); } for (let w = -4; w <= 4; w++) J.px(round(x0 + cos(a) * 2 - sin(a) * w), round(y0 + sin(a) * 2 + cos(a) * w), H.gold[2]); return J; };
  run('swat', [{ d: 5, ...step(2, { an: [-96, 60], handN: 'fist', yaw: 48, w: 150 }) }, { d: 4, ...step(3, { hn: [16, 0], handN: 'fist', yaw: 6, w: 10 }) }, { d: 9, ...step(4, { hn: [12, 13], handN: 'fist', yaw: 4, w: -50 }) }], { coat: { pre: 9 } }, cut);
  // ---- the spade
  const SP = (F0, im, a, b, back) => { const L = new Img(im.w, im.h), W = E.wood, I = E.iron, n = round(hypot(b[0] - a[0], b[1] - a[1])), q = (t) => [round(lerp(a[0], b[0], t)) + F0.ox, round(lerp(a[1], b[1], t)) + F0.oy]; for (let k = 0; k <= n; k++) { const [x, y] = q(k / n); L.px(x, y, W[4]); L.px(x + 1, y, W[3]); L.px(x - 1, y, INK); L.px(x + 2, y, INK); } const [tx, ty] = q(0); for (let i = -3; i <= 4; i++) { L.px(tx + i, ty - 1, W[5]); L.px(tx + i, ty, W[3]); L.px(tx + i, ty - 2, INK); }
    const [bx, by] = q(1), dx = (b[0] - a[0]) / n, dy = (b[1] - a[1]) / n; for (let k = -1; k < 11; k++) for (let s = -4; s <= 4; s++) { const w = k < 0 ? 3 : k > 8 ? 2.4 : 3.4; if (abs(s) > w + 1) continue; const x = round(bx + dx * k - dy * s), y = round(by + dy * k + dx * s); if (y >= F0.oy) continue; L.px(x, y, abs(s) > w || k > 9 ? INK : I[s > 1 ? 5 : s > -2 ? 4 : 3]); } if (back) { L.blit(im, 0, 0); return L; } im.blit(L, 0, 0); return im; };
  const lean2 = (b) => ({ hip: [-1, 30.6], lean: 7, yaw: 30, fn: [-6, ANK, 0], ff: [6, ANK, 0], hn: [12, 7 - b], hf: [12.6, 7.6 - b], handN: 'fist', handF: 'fist', hd: 16, cw: 2, fl: 0, sy: b, br: b });
  run('spade', [{ d: 40, ...lean2(0) }, { d: 40, ...lean2(1) }], { loop: true, coat: { rip: 0.4 } }, (F0) => { const h = F0.anchors.hand, im = SP(F0, tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, { L: 30 }), [h[0] + 2, h[1] - 1], [h[0] + 4, -7], false); grip(F0, im, [h[0] + 1, h[1] - 2]); return im; });
  const dig = (o) => ({ yaw: 24, handN: 'fist', handF: 'fist', cw: 6, fl: 0, hd: 6, ...o });
  run('dig', [{ d: 12, ...dig({ hip: [0, 27], lean: 34, fn: [-9, ANK, 0], ff: [10, ANK, 0], hn: [9, 13], hf: [15, 15] }) }, { d: 7, ...dig({ hip: [1, 25.4], lean: 42, fn: peel(-9, 14), ff: [10, ANK, 0], hn: [10, 14], hf: [16, 15] }) }, { d: 9, ...dig({ hip: [-1, 29], lean: 14, fn: [-8, ANK, 0], ff: [9, ANK, 0], hn: [6, 12], hf: [15, 8] }) }, { d: 8, ...dig({ hip: [-2, 30], lean: -2, yaw: 46, fn: [-8, ANK, 0], ff: [9, ANK, 0], hn: [-4, 12], hf: [6, 8] }) }], { loop: true, coat: { rip: 1 } }, (F0, p, i) => { const a = F0.anchors.hand, b = F0.anchors.handF, dx = b[0] - a[0], dy = b[1] - a[1], l = hypot(dx, dy) || 1, R = i < 2 ? 21 : 20; return SP(F0, tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, { L: 24, back: -0.2 }), [a[0] - dx / l * 3, a[1] - dy / l * 3], [b[0] + (dx / l) * R * 0.8, b[1] + (dy / l) * R * 0.8], true); });
  bedFrames(); return out;
}
// ---------------------------------------------------------------- the bed. X0: the left post's foot; the linen's top is 31 px up, the coverlet from 44 on
export const LEN = 90; const TOP = 31;
const SILK = { R: F.ochre, b: 2.1, amp: 2.9, tex: 'cloth' }, LIN = { R: F.cream, b: 2.5, amp: 2.3, tex: 'cloth' };
// the coverlet with a man under it. rise(a): how high it stands over the linen, a px from the bed's left post; from: where it is turned down
function cover(from, rise) {
  const w = LEN, h = 84, P = { W: w, H: h, FLY: h, back: new Img(w, h), tiles: new Img(w, h), front: new Img(w, h), lamps: [{ x: -14, y: h - 32, z: 17, r: 62, k: 1.05 }], moon: 0.62 }, K = new Town(P, 0, 0, w, h), f = h, hem = (a) => f - 6 - (floor((a - 44) / 9) % 2 ? 1 : 0), top = (a) => f - TOP - 1 - rise(a);
  K.field([from, 0, w - 3, f], (a, b) => a >= from && a < w - 3 && b >= top(a) && b < hem(a), (a, b) => 9 + 1.7 * sin((a - 44) * 0.4 + (b - f) * 0.05) * clamp((b - f + 28) / 8) + 5 * sin(clamp((b - top(a)) / 13) * PI * 0.5) - (b < top(a) + 3 ? (top(a) + 3 - b) * 0.9 : 0), SILK, { t: (a, b) => { const q = hem(a), v = b - top(a); return b > q - 3 ? 0.8 : b > q - 5 ? -1.2 : v < 1 ? 0.6 : (abs(((a - 44 + 60) % 12) - 6) + abs(((b - f + 60) % 10) - 5) < 2.4 ? -0.8 : 0); } });
  // the sheet turned down over its edge
  K.field([from - 3, 0, from + 9, f - 14], (a, b) => a >= from - 3 + (b % 7 > 4 ? 1 : 0) && a < from + 8 - (b % 5 > 3 ? 1 : 0) && b >= top(from + 2) - 1 && b < f - 17, () => 15, LIN, { t: (a) => (a > from + 5 ? -0.7 : 0.1) }); K.put('back', { tidy: false }); return P.back;
}
function bedFrames() {
  const put = (name, d, pose, x, cov, o = {}) => { const im = new Img(150, 130), OX = 20, OY = 120; if (pose) { const p = prepAnim([{ d, air: true, cw: 0, fl: 0, handN: 'open', handF: 'open', ...pose }], { coat: { pre: 0 } }).frames[0], F0 = drawHero(p); let J = o.tail ? tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, o.tail) : F0.img; im.blit(J, OX + x - F0.ox, OY - F0.oy + (o.dy || 0)); if (!o.whole) for (let yy = OY - TOP + 1; yy < 130; yy++) for (let xx = 0; xx < 150; xx++) im.d[yy * im.w + xx] = 0;
      if (o.under) for (let yy = OY - TOP - 15; yy < 130; yy++) for (let xx = OX + o.under; xx < 150; xx++) im.d[yy * im.w + xx] = 0; }   // (what is under the coverlet)
    if (cov) im.blit(cov, OX, OY - 84); keep(name, im, OX, OY, d); };
  const lie = (o) => ({ hip: [0, (TOP + 4) / (34 / 31.5)], lean: -90, yaw: 68, headK: 'lie', fn: [31, TOP + 5, -70], ff: [31, TOP + 6, -70], an: [100, 10], af: [96, 6], ...o });
  const man = (b) => (a) => { const chest = 13 * Math.exp(-(((a - 45) / 13) ** 2)), legs = 7.5 * clamp((a - 30) / 14) * clamp((92 - a) / 8), toes = 3.6 * Math.exp(-(((a - 79) / 4.6) ** 2)); return max(chest + b * 0.9 * Math.exp(-(((a - 43) / 11) ** 2)), legs) + toes; };
  put('bed_sleep', 62, lie({ face: 'blink' }), 45, cover(34, man(0)), { under: 40 }); put('bed_sleep', 62, lie({ face: 'blink' }), 45, cover(34, man(1.2)), { under: 40 });
  put('bed_wake', 60, lie({ face: 'n' }), 45, cover(34, man(0)), { under: 40 });
  const flat = (k) => (a) => 7 * clamp((a - 46) / 8) * clamp((92 - a) / 10) + 4.4 * Math.exp(-(((a - 79) / 4.6) ** 2)) + k * Math.exp(-(((a - 52) / 7) ** 2));
  const up = (o) => ({ hip: [0, (TOP + 3) / (34 / 31.5)], yaw: 44, yawP: 30, fn: [30, TOP + 4, -60], ff: [30, TOP + 5, -60], ...o });
  put('bed_up', 5, up({ lean: -46, hn: [-6, 13], hf: [4, 13], face: 'n', headK: 'level' }), 47, cover(50, flat(3)), { under: 56,});
  put('bed_up', 60, up({ lean: -4, hn: [6, 12], hf: [11, 11], face: 'n', sy: 1 }), 47, cover(50, flat(4)), { under: 56, tail: { L: 13, back: -0.1 } });
  put('bed_sit', 50, up({ lean: 4, hn: [8, 12], hf: [13, 11], face: 'n' }), 47, cover(50, flat(4)), { under: 56, tail: { L: 13, back: -0.1 } });
  put('bed_sit', 6, up({ lean: 4, hn: [8, 12], hf: [13, 11], face: 'blink' }), 47, cover(50, flat(4)), { under: 56, tail: { L: 13, back: -0.1 } });
  put('bed_look', 60, up({ lean: 26, hd: -2, hn: [13, 13], hf: [14, 11], face: 'n' }), 47, cover(50, flat(4)), { under: 56, tail: { L: 15, back: 0.1 } });   // over the edge of it, for a boot
  put('bed_throw', 7, up({ lean: -14, yaw: 66, an: [-148, -22], hf: [13, 7], handN: 'fist', handF: 'splay', face: 'atk' }), 47, cover(50, flat(4)), { under: 56, tail: { L: 13, back: -0.1 } });
  put('bed_throw', 24, up({ lean: 16, yaw: 8, hn: [17, 0], handN: 'splay', af: [-20, 40], face: 'atk' }), 47, cover(50, flat(4)), { under: 56, tail: { L: 13, back: -0.3 } });
  // on the edge of it, his boots on the boards, and up
  const edge = { hip: [0, 30], lean: 14, yaw: 46, yawP: 34, fn: [2, ANK, 0], ff: [9, ANK, 0], hn: [-5, 13], hf: [9, 12], hd: 6, cw: -4 };
  run('bed_edge', [{ d: 40, ...edge }], { coat: { pre: 0 } }, (F0) => tails(F0.img, F0.ox, F0.oy, F0.anchors.scarf, { L: 24, back: -0.1 }));
}
// ---------------------------------------------------------------- his boot, in the air: eight ways up, each drawn
export function boots() {
  const O = {}, B = H.leather; for (let i = 0; i < 8; i++) { const V = new Vol(30, 30, 15, 15), a = (i / 8) * PI * 2, R = ([x, y]) => [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)], q = (p, z = 0) => [...R(p), z], sh = (k) => (s) => { const v = s.nx * 0.45 - s.ny * 0.62 + s.nz * 0.4; return B[clamp(k + (v > 0.55 ? 1 : v < 0.02 ? -1 : 0), 0, 4)]; };
    V.tube([q([-3, -9]), q([-3, 0]), q([-2.6, 3])], [3.4, 3, 3.1], (s) => (s.q < 0.16 ? B[1] : sh(3)(s)), 1, { flat0: true }); V.tube([q([-2.6, 3.4], 0.5), q([2.6, 4], 0.5), q([5.6, 4.4], 0.5)], [3, 2.7, 2.1], sh(3), 1); V.tube([q([-5, 6.4], 1), q([7, 6.8], 1)], [0.9, 0.9], () => B[0], 2);
    const r = V.resolve().img, o = new Img(30, 30); for (let y = 0; y < 30; y++) for (let x = 0; x < 30; x++) { const c = r.get(x, y); if (c) o.px(x, y, c); else if (r.get(x - 1, y) || r.get(x + 1, y) || r.get(x, y - 1) || r.get(x, y + 1)) o.px(x, y, INK); } O['boot_' + i] = { img: o, ox: 15, oy: 15 }; }
  return O;
}
