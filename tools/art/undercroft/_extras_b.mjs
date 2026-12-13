// Undercroft extras, part B: twelve more decals (webs, soot, scorch, whitewash, rat-gnaw, straw, glass, tally).
import { Img, idx, hash, E, Z, blob, crack, strand, D, Mo, Lf, Bn, Gl } from './_extras_kit.mjs';
const S = E.stone, Dp = E.deep, Ea = E.earth, Gd = E.gold, H = E.hall;

// a cobweb in a corner at (0,0): radials to the far edge, rings sagging toward the corner; flip mirrors it for the other corner
function web(w, h, radials, rings, o = {}) {
  const im = new Img(w, h), X = (x) => (o.flip ? w - 1 - x : x), Y = (y) => (o.up ? y : y);
  const pts = radials.map(([ex, ey]) => [ex, ey]);
  for (const [ex, ey] of pts) strand(im, 0, 0, ex, ey, S[6], S[4]);
  for (const f of rings) for (let k = 0; k + 1 < pts.length; k++) {
    const ax = pts[k][0] * f, ay = pts[k][1] * f, bx = pts[k + 1][0] * f, by = pts[k + 1][1] * f, n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay)));
    for (let s = 0; s <= n; s++) { const t = s / n, sag = Math.sin(t * Math.PI) * 2.2 * f; const mx = (ax + bx) / 2, my = (ay + by) / 2, L = Math.hypot(mx, my) || 1;
      im.px(Math.round(ax + (bx - ax) * t - mx / L * sag), Math.round(ay + (by - ay) * t - my / L * sag), S[5]); } }
  if (o.flip) { const m = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) m.px(X(x), y, im.get(x, y)); return m; }
  return im;
}
const web_ul = () => web(30, 30, [[29, 2], [26, 14], [17, 24], [3, 29]], [0.35, 0.62, 0.9]);
const web_ur = () => { const im = web(36, 38, [[35, 1], [33, 12], [27, 22], [17, 32], [4, 37]], [0.28, 0.5, 0.74, 0.97], { flip: true });
  // a spider hanging on a thread from the web, legs bent
  for (let y = 12; y < 25; y++) im.px(12, y, S[5]); for (const [dx, dy] of [[-2, 1], [-2, 0], [2, 0], [2, 1]]) { im.px(12 + dx, 27 + dy, S[0]); }
  im.px(11, 26, S[1]); im.px(12, 26, S[1]); im.px(11, 27, S[0]); im.px(12, 27, S[0]); im.px(12, 28, S[1]); im.px(10, 25, S[0]); im.px(13, 25, S[0]); im.px(13, 29, S[0]); im.px(10, 29, S[0]);
  for (const [x, y] of [[26, 8], [27, 9], [21, 18]]) im.px(x, y, S[7]); return im; };
const web_sheet = () => { const im = new Img(44, 26);
  strand(im, 0, 0, 43, 0, S[6], S[4]);
  for (let x = 0; x < 44; x += 4) { const d = Math.round(2 + 20 * Math.sin((x / 43) * Math.PI) ** 1.3); strand(im, x, 0, Math.round(x + (21 - x) * 0.16), d, S[5], S[3]); }
  for (let y = 5; y < 24; y += 5) for (let x = 2; x < 42; x++) { const edge = 2 + 20 * Math.sin((x / 43) * Math.PI) ** 1.3; if (y < edge) { const ySag = y + Math.round(Math.sin((x % 8) / 8 * Math.PI) * 1.5); if (x % 8 < 7) im.px(x, ySag, S[5]); } }
  // a wrapped husk (a moth cocooned) hung in the web
  for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) { if ((i === 0 || i === 3) && (j === 0 || j === 6)) continue; im.px(20 + i, 12 + j, i === 3 ? S[7] : i === 0 ? S[4] : S[6]); }
  im.px(21, 14, S[3]); im.px(22, 16, S[3]); return im; };
const web_floor = () => { const im = new Img(30, 13);
  for (const [ex, ey] of [[29, 12], [24, 3], [14, 0], [4, 0]]) strand(im, 0, 12, ex, ey, S[5], S[3]);
  for (const f of [0.4, 0.7, 1]) for (let k = 0; k < 3; k++) { const P = [[29, 12], [24, 3], [14, 0], [4, 0]]; const ax = P[k][0] * f, ay = 12 - (12 - P[k][1]) * f, bx = P[k + 1][0] * f, by = 12 - (12 - P[k + 1][1]) * f; strand(im, Math.round(ax), Math.round(ay), Math.round(bx), Math.round(by), S[4]); }
  im.hline(2, 9, 12, S[3]); im.hline(14, 22, 12, S[3]); return im; };
const soot_smear = () => { const im = new Img(26, 38);
  // a flame-shaped fan of soot above a sconce: narrow at the foot, belly in the middle, a ragged tongue to the tip
  for (let y = 0; y < 38; y++) { const t = y / 37, hw = 2 + 9 * Math.sin(Math.PI * Math.pow(t, 0.7)) * (1 - t * 0.5) - (t < 0.15 ? 2 : 0); if (hw < 0.6) continue;
    for (let x = Math.round(13 - hw); x < Math.round(13 + hw); x++) { const u = Math.abs(x + 0.5 - 13) / hw; if (u > 0.7 && hash(x, y >> 1, 3) > 0.5) continue; im.px(x, y, u < 0.45 && t > 0.3 ? Dp[1] : Dp[2]); } }
  for (let y = 10; y < 30; y += 4) im.px(13 + ((y >> 2) % 2 ? 4 : -5), y, S[1]); return im; };
const scorch_floor = () => { const im = new Img(36, 9);
  blob(im, 18, 5, 17, 3.3, 8, [Dp[2], Dp[1], Dp[0], Dp[0]], { spread: 1.0 });
  for (const [x, y, w] of [[8, 4, 3], [22, 3, 2], [27, 6, 3], [14, 7, 2]]) im.hline(x, x + w - 1, y, S[3]);
  im.px(12, 2, Ea[3]); im.px(13, 2, Ea[2]); im.hline(19, 23, 6, Dp[0]); return im; };
const whitewash_flake = () => { const im = new Img(44, 34);
  // limewash lifting off brick: pale scabs round bare brick, curled flakes below
  const scab = (cx, cy, rx, ry, seed, bare) => { blob(im, cx, cy, rx, ry, seed, [S[4], S[5], S[5], S[5]], { spread: 1.0 }); if (bare) blob(im, cx + 1, cy + 1, rx * 0.62, ry * 0.6, seed + 3, [H[2], H[3], H[3]], { spread: 1.0 });
    for (let x = cx - rx; x < cx + rx; x++) for (let y = cy - ry - 2; y < cy + ry; y++) if (im.a(x, y) && !im.a(x, y - 1) && im.get(x, y) === idx(S, 5)) im.px(x, y, S[6]); };
  scab(12, 11, 11, 8, 2, true); scab(31, 20, 9, 7, 5, true); scab(35, 7, 5, 4, 8, false); scab(8, 26, 5, 4, 3, false);
  for (const [x, y] of [[21, 28], [26, 31], [3, 31]]) { im.hline(x, x + 3, y, S[6]); im.hline(x, x + 3, y + 1, S[5]); im.hline(x + 1, x + 4, y + 2, S[2]); }
  for (let x = 15; x < 22; x++) im.px(x, 14, H[1]); return im; };
const gnaw_corner = () => { const im = new Img(24, 22);
  // a rat hole at the foot of a wall: ragged arch, dark inside, dirt and brick-dust at the lip, pale gnaw scallops
  for (let y = 6; y < 20; y++) { const hw = y < 9 ? 2 + (y - 6) * 1.6 : 6; for (let x = 12 - Math.round(hw); x < 12 + Math.round(hw); x++) im.px(x, y, y < 8 ? S[0] : Dp[0]); }
  for (let x = 6; x < 18; x++) im.px(x, 20, Dp[1]);
  for (const [x, y] of [[6, 10], [6, 13], [7, 8], [17, 9], [18, 12], [17, 16]]) { im.px(x, y, S[5]); im.px(x + (x < 12 ? -1 : 1), y, S[4]); }
  for (const x of [5, 7, 9]) im.px(x, 7, S[5]); im.hline(9, 13, 5, S[5]); im.px(14, 6, S[4]);
  for (let x = 2; x < 22; x++) { const h = x < 5 || x > 18 ? 1 : 2; if (x % 3 !== 1) for (let j = 0; j < h; j++) im.px(x, 21 - j, Ea[x > 12 ? 4 : 3]); }
  for (const [x, y] of [[3, 17], [19, 18], [21, 19]]) { im.px(x, y, Dp[0]); im.px(x + 1, y, Dp[1]); }
  im.px(10, 15, E.bronze[0]); im.px(13, 17, E.bronze[0]); return im; };
const blades = (im, list, c0, c1) => { for (const [x0, y0, x1, y1] of list) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const t = s / n; im.px(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), s % 3 === 2 ? c1 : c0); } } };
const straw_scatter = () => { const im = new Img(48, 10);
  blades(im, [[2, 8, 11, 5], [5, 9, 16, 8], [10, 7, 17, 3], [14, 9, 23, 6], [19, 8, 27, 9], [22, 5, 30, 2], [26, 9, 36, 7], [30, 6, 38, 8], [34, 3, 42, 5], [38, 9, 46, 6], [8, 3, 14, 1], [27, 5, 33, 4]], Gd[2], Gd[3]);
  for (const [x, y] of [[11, 5], [23, 6], [36, 7], [46, 6]]) im.px(x, y, Gd[1]); for (const [x, y] of [[5, 9], [20, 8], [40, 8]]) im.px(x, y + 1 > 9 ? 9 : y + 1, Gd[1]); return im; };
const straw_wisp = () => { const im = new Img(18, 9);
  blades(im, [[1, 7, 9, 3], [3, 8, 11, 2], [5, 8, 13, 4], [7, 7, 15, 6], [9, 8, 17, 7]], Gd[2], Gd[3]);
  im.hline(8, 9, 5, Ea[3]); im.px(8, 6, Ea[2]); im.px(9, 6, Ea[3]); return im; };
const glass_glints = () => { const im = new Img(30, 9);
  const shard = (pts, base) => { im.poly(pts, (x, y) => (y < pts[0][1] + 1 ? Mo[4] : base)); };
  shard([[2, 6], [8, 3], [6, 7]], Mo[3]); shard([[11, 7], [14, 3], [17, 7]], Mo[2]); shard([[20, 4], [26, 3], [24, 7]], Mo[3]); shard([[5, 8], [9, 7], [10, 9]], Mo[2]);
  shard([[17, 8], [21, 7], [20, 9]], Mo[2]);
  for (const [x, y] of [[13, 4], [8, 3], [24, 3], [4, 6]]) im.px(x, y, S[7]); for (const [x, y] of [[2, 7], [11, 8], [24, 8]]) im.px(x, y, Lf[2]);
  // a bottle neck and lip lying among the shards
  for (let i = 0; i < 6; i++) { im.px(23 + i, 5 + (i > 3 ? 0 : 0), i === 5 ? Mo[2] : Mo[3]); } im.px(28, 4, Mo[4]); im.px(28, 6, Mo[2]); return im; };
const tally_chalk = () => { const im = new Img(30, 20), ch = S[6], ch2 = S[7];
  const grp = (x, y, n, tilt) => { for (let i = 0; i < Math.min(n, 4); i++) im.line(x + i * 3, y, x + i * 3 + tilt, y + 7, i === 1 ? ch2 : ch); if (n >= 5) im.line(x - 2, y + 6, x + 11, y + 1, ch2); };
  grp(3, 2, 5, 1); grp(18, 3, 5, 0); grp(4, 12, 4, 1); grp(18, 13, 2, 1);
  im.hline(2, 26, 10, S[3]); im.hline(3, 9, 11, S[2]); im.px(14, 11, S[3]); im.px(22, 9, S[3]); im.px(27, 15, S[3]); im.px(28, 16, S[2]); return im; };

export const ITEMS = [
  D('web_ul', 'Cobweb, upper left corner', 'wall', web_ul),
  D('web_ur', 'Cobweb with a hanging spider, upper right', 'wall', web_ur),
  D('web_sheet', 'Web sheet slung under a joist with a husk', 'wall', web_sheet),
  D('web_floor', 'Dusty web in a floor corner', 'floor', web_floor),
  D('soot_smear', 'Candle soot on the wall', 'wall', soot_smear),
  D('scorch_floor', 'Scorched flags and ash', 'floor', scorch_floor),
  D('whitewash_flake', 'Limewash flaking off brick', 'wall', whitewash_flake),
  D('gnaw_corner', 'Rat hole gnawed at the wall foot', 'floor', gnaw_corner),
  D('straw_scatter', 'Loose straw scattered', 'floor', straw_scatter),
  D('straw_wisp', 'A wisp of straw', 'floor', straw_wisp),
  D('glass_glints', 'Broken green bottle glass', 'floor', glass_glints),
  D('tally_chalk', 'Chalked tally of casks', 'wall', tally_chalk),
];
