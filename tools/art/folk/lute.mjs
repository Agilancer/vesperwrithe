// CORIN LARK'S LUTE (tools/art/castle_people.mjs): painted a pixel at a time from what a lute is, at the one slope (two along, one up) on
// which its edges and its strings step evenly. A pear of a soundboard in pale spruce, bound in dark wood; under it the bowl, built up of
// ribs; a carved rose, a bridge, the strings unbroken from bridge to nut; a black neck with its frets; and the pegbox, bent sharply back at
// the nut, which is what makes it a lute and nothing else. `held` is as he plays it, its face to us; `slung` is as it hangs down his back,
// seen from its side: the flat of the board against him and the bowl standing out behind.
import { Img } from '../px.mjs';
import { ARMS as A, ENV as E } from '../palette.mjs';

const W = E.wood, GOLD = E.gold, S5 = Math.sqrt(5), ax = [2 / S5, -1 / S5], nx = [1 / S5, 2 / S5];   // along it, tail to nut; across it, toward the floor
const BOARD = E.lampstone.slice(4), RIB = [W[1], W[2], W[3], W[4]], IV = A.ivory;
const half = (u) => (u < 0 || u > 21 ? 0 : u < 7.4 ? 7.6 * Math.sqrt(Math.max(0, 1 - ((7.4 - u) / 7.4) ** 2)) ** 0.92 : 1.7 + 5.9 * Math.cos(((u - 7.4) / 13.6) * Math.PI * 0.5) ** 1.05);   // half its width, u px from the tail

export const ROSE = 12.4, NUT = 31;
// the lute as he plays it: { im, at: [x, y] the middle of the rose in the picture, on(u, s): where a place on it lies from there }
export const held = (() => {
  const im = new Img(48, 40), ox = 7, oy = 28, P = (u, s) => [ox + ax[0] * u + nx[0] * s, oy + ax[1] * u + nx[1] * s];
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const d = [x + 0.5 - ox, y + 0.5 - oy], u = d[0] * ax[0] + d[1] * ax[1], s = d[0] * nx[0] + d[1] * nx[1], w = half(u);
    // the bowl, under and behind the board: ribs of light wood and dark, each running from the tail to the neck
    const ub = u + 0.5, wb = half(ub) * 0.98 + 3.2 * Math.min(1, half(ub) / 6); if (ub > 0.3 && ub < 19.5 && s > 0 && s < wb) { const t = (s - w) / Math.max(1, wb - w); im.px(x, y, t > 0.74 ? RIB[0] : t > 0.36 ? RIB[2] : RIB[1]); }
    if (w && Math.abs(s) < w) { const e = w - Math.abs(s); im.px(x, y, e < 0.95 || u < 0.9 ? W[1] : s < -w * 0.36 + (u - 8) * 0.1 ? BOARD[3] : s < w * 0.46 ? BOARD[2] : BOARD[1]); } }
  // the neck: ebony, over the board as far as the rose's edge, and its frets
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const d = [x + 0.5 - ox, y + 0.5 - oy], u = d[0] * ax[0] + d[1] * ax[1], s = d[0] * nx[0] + d[1] * nx[1]; if (u > 18 && u < NUT && Math.abs(s) < 2.05) im.px(x, y, s > 1 ? A.ebony[0] : A.ebony[2]); }
  const dot = (u, s, c) => { const [x, y] = P(u, s); im.px(Math.floor(x), Math.floor(y), c); };
  // the rose
  const [rx, ry] = P(ROSE, 0).map(Math.floor); ['..ggg..', '.gkbkg.', 'gkbkbkg', 'gbkbkbd', 'gkbkbkd', '.gkbkd.', '..ddd..'].forEach((r, j) => [...r].forEach((c, i) => { const q = { g: GOLD[1], d: W[2], k: W[0], b: W[3] }[c]; if (q) im.px(rx - 3 + i, ry - 3 + j, q); }));
  // the bridge, square to the strings, and the strings from it to the nut: two across, one up, all the way
  for (let s = -3.4; s <= 3.4; s += 0.4) { dot(4.6, s, W[1]); dot(5.3, s, W[2]); }
  const [bx, by] = P(5.6, 0).map(Math.floor); for (const v of [-2, 1]) for (let i = 0; i < 25; i++) { const x = bx + i, y = by + v - ((i + 1) >> 1), d = [x + 0.5 - ox, y + 0.5 - oy], u = d[0] * ax[0] + d[1] * ax[1]; if (u < NUT) im.px(x, y, u > 19 || Math.hypot(u - ROSE, d[0] * nx[0] + d[1] * nx[1]) < 3 ? IV[2] : IV[4]); }
  for (const u of [22, 25, 28]) { const [x, y] = P(u, 0).map(Math.floor); im.px(x, y - 1, GOLD[2]); im.px(x, y, GOLD[2]); }
  // the nut, and the pegbox bent back from it, with its pegs
  const [kx, ky] = P(NUT, 0).map(Math.floor); ['.........', '..WWw....', '..dWWpp..', 'pp.WWw...', '...dWWpp.', '.pp.WWw..', '....dWWw.', '.....WWii', '.....dii.', '......i..'].forEach((r, j) => [...r].forEach((c, i) => { const q = { p: IV[3], W: W[4], w: W[3], d: W[1], i: IV[4] }[c]; if (q) im.px(kx - 7 + i, ky - 8 + j, q); }));
  return { im, at: [rx, ry], on: (u, s = 0) => { const [x, y] = P(u, s); return [x - rx, y - ry]; } };
})();
// and as it goes on his back when he walks: { im, at } at: the tail's end, against him
export const slung = (() => {
  const im = new Img(24, 44), x0 = 17, y1 = 41, lean = (u) => -Math.floor(u / 6);
  for (let u = 0; u < 31; u++) { const w = u < 20 ? half(u + 0.5) * 0.98 : 0, y = y1 - u, x = x0 + lean(u);
    if (u < 20) { const n = Math.max(1, Math.round(w)); for (let i = 1; i <= n; i++) { const t = i / n; im.px(x - i, y, i === n || u < 1 ? W[1] : t > 0.72 ? W[3] : t > 0.6 ? W[1] : t > 0.36 ? W[4] : t > 0.24 ? W[2] : W[3]); } im.px(x, y, BOARD[u > 1 ? 2 : 0]); im.px(x + 1, y, W[1]); }
    else { im.px(x - 1, y, A.ebony[1]); im.px(x, y, A.ebony[3]); im.px(x + 1, y, IV[2]); if (u === 23 || u === 26 || u === 29) im.px(x + 1, y, GOLD[2]); } }
  const kx = x0 + lean(30), ky = y1 - 31; ['.p...p....', '.p...p....', 'WWWWWWWWi.', 'dwwwwwwwWi', '..p...p...', '..p...p...'].forEach((r, j) => [...r].forEach((c, i) => { const q = { p: IV[3], W: W[4], w: W[3], d: W[1], i: IV[4] }[c]; if (q) im.px(kx - 8 + i, ky - 2 + j, q); }));
  return { im, at: [x0, y1] };
})();
