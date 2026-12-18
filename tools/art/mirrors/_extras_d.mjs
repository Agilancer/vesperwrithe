// The Gallery of Mirrors, LARGE builder: EXTRAS part d, the lights (roster in _extras_a.mjs). Each paints its small cold flames and
// returns their cores; the engine lays the light. Flames stand 70..95 px over the floor.
import { ex, archMask, inset, mould, PROF, tarnish, glass, cupCandle, drop, turned, rod, box, rc, hl, vl, stamp, idx, H, lerp,
  SV, LQ, GL, MO, STL, WX, I, FL } from './_extras_kit.mjs';

// a silver arm: a quadratic curve from a to c bending toward b, two px thick, its upper px lit
function arm(img, a, b, c, o = {}) { const n = 40; for (let s = 0; s <= n; s++) { const t = s / n, X = Math.round((1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0]), Y = Math.round((1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]);
  img.px(X, Y, SV[o.hi ?? 5]); img.px(X, Y + 1, SV[o.lo ?? 2]); } }

// ---------------------------------------------------------------- a mirror sconce (wall; its foot 48 over the floor, flames 73..74)
const mirrorSconce = (img) => {
  const pl = [4, 1, 22, 30];
  mould(img, archMask(...pl, 7, 'round'), pl, PROF.bead, SV, 3, { wear: tarnish(71) });
  glass(img, inset(...pl, 7, 4, 'round'), pl, { win: [0.2, 0.25, 0.3, 0.45], floor: 0.78, cornice: false, glints: [[0.66, 0.42, 4]], fox: 0.7, seed: 72 });
  // a shell cresting over the arch, its flutes fanning
  stamp(img, ['..abcb..', '.adbebd.', 'adbebdbd'], { a: SV[2], b: SV[4], c: SV[7], d: SV[3], e: SV[6] }, 11, 0);
  // the boss under the plate, a scrolled bracket from it, the two arms curling out and up to their pans
  stamp(img, ['.abba.', 'acddeb', 'acdeeb', '.accb.', '..ab..', '..a...'], { a: SV[2], b: SV[5], c: SV[3], d: SV[4], e: SV[6] }, 12, 31);
  arm(img, [13, 34], [4, 37], [5, 30]); arm(img, [17, 34], [27, 38], [24, 31]);
  const f = [cupCandle(img, 5, 29, 3, { pan: 6 }), cupCandle(img, 24, 30, 5, { pan: 6 })];
  drop(img, 23, 32, 2); drop(img, 4, 31, 0);
  return f.filter(Boolean);
};

// ---------------------------------------------------------------- a glazed hall lantern on a lacquer rod (ceiling)
const crystalLantern = (img) => {
  const cx = 13;
  turned(img, cx, [[0, 6.5], [1, 6.5], [2, 5], [3, 2.5]], SV, 3);                                        // the ceiling rose
  rod(img, cx - 1, 3, 21, 2, LQ, 3, [[11, 2]]); for (let Y = 11; Y < 13; Y++) { img.px(cx - 2, Y, SV[2]); img.px(cx + 1, Y, SV[6]); }
  turned(img, cx, [[22, 2], [24, 4], [26, 7], [28, 9], [29, 9]], SV, 3);                                // the smoke bell
  // the body: a hexagon seen on its corner: a front pane, two side panes foreshortened, silver bars, a crown band and a foot band
  const y0 = 30, y1 = 57, panes = [[cx - 9, 4, 1], [cx - 4, 8, 3], [cx + 5, 4, 4]];
  for (const [x, w, b] of panes) for (let Y = y0; Y < y1; Y++) for (let i = 0; i < w; i++) img.px(x + i, Y, idx(GL, b + (Y === y0 ? -1 : 0)));
  for (const [x, c] of [[cx - 10, SV[2]], [cx - 5, SV[4]], [cx + 4, SV[6]], [cx + 9, SV[5]]]) vl(img, x, y0 - 1, y1 - y0 + 2, c);
  hl(img, cx - 10, y0 - 2, 20, SV[5]); hl(img, cx - 10, y0 - 1, 20, SV[3]); hl(img, cx - 10, y1, 20, SV[4]); hl(img, cx - 10, y1 + 1, 20, SV[2]);
  // through the front pane: the candle on its socket, lit; a crack across the right-hand pane; a glint of moon down the left one
  rc(img, cx - 2, 51, 4, 2, SV[4]); hl(img, cx - 2, 51, 4, SV[6]); for (let Y = 45; Y < 51; Y++) { img.px(cx - 1, Y, WX[0]); img.px(cx, Y, WX[1]); }
  img.px(cx, 44, idx(I, 1)); img.px(cx, 43, FL[2]); img.px(cx, 42, FL[4]); img.px(cx - 1, 42, FL[2]); img.px(cx, 41, FL[3]); img.px(cx, 40, FL[2]);
  for (const [X, Y] of [[cx + 5, 38], [cx + 6, 39], [cx + 6, 40], [cx + 7, 41], [cx + 8, 43]]) img.px(X, Y, GL[0]);
  for (let k = 0; k < 5; k++) img.px(cx - 9 + (k >> 1), 33 + k, GL[5]);
  // under it: a turned silver finial, a long drop, and a short strand of drops off each corner, each strand its own
  turned(img, cx, [[59, 7], [60, 5], [62, 2], [64, 3], [66, 1.5]], SV, 3);
  drop(img, cx - 1, 67, 1, { hot: true });
  let y = y1 + 2; for (const k of [2, 0]) y += drop(img, cx - 11, y, k); y = y1 + 2; for (const k of [0, 1, 2]) y += drop(img, cx + 8, y, k);
  return [[cx, 42]];
};

// ---------------------------------------------------------------- a floor candelabrum of five lights (flames 81..93 over the floor)
const floorCandelabrum = (img) => {
  const cx = 18, yb = 99;
  // three scrolled feet: one to the left, one to the right, the third toward us, a ball under each
  arm(img, [cx - 2, 88], [cx - 12, 88], [cx - 14, 96]); arm(img, [cx + 2, 88], [cx + 12, 88], [cx + 14, 96]);
  for (const x of [cx - 15, cx + 13]) stamp(img, ['.ab.', 'acdb', 'acdb', '.aa.'], { a: SV[2], b: SV[6], c: SV[3], d: SV[5] }, x, yb - 3);
  turned(img, cx, [[86, 3], [89, 5], [92, 4], [95, 3], [96, 3.5], [99, 3.5]], SV, 3);
  // the stem: a baluster with knops of their own sizes, a drip-ring where the arms branch
  turned(img, cx, [[30, 2], [33, 3.5], [35, 2], [44, 1.5], [47, 3], [50, 4.5], [53, 3], [56, 1.5], [70, 1.5], [73, 2.5], [76, 4], [80, 5.5], [84, 4], [86, 3]], SV, 3);
  turned(img, cx, [[37, 5], [38, 5]], SV, 4);
  // the arms: a lower pair swept wide, an upper pair close in, the centre light highest; candles burnt to their own lengths
  arm(img, [cx - 1, 38], [cx - 15, 40], [cx - 14, 30]); arm(img, [cx + 1, 38], [cx + 15, 41], [cx + 14, 31]);
  arm(img, [cx - 1, 33], [cx - 9, 31], [cx - 7, 22]); arm(img, [cx + 1, 33], [cx + 8, 31], [cx + 7, 23]);
  vl(img, cx - 1, 20, 12, SV[3]); vl(img, cx, 20, 12, SV[5]);
  const f = [cupCandle(img, cx - 14, 28, 4), cupCandle(img, cx + 14, 29, 2, { lit: false }), cupCandle(img, cx - 7, 21, 5), cupCandle(img, cx + 7, 22, 3), cupCandle(img, cx, 18, 6, { pan: 8 })];
  drop(img, cx - 15, 30, 0); drop(img, cx + 3, 20, 2);
  return f.filter(Boolean);
};

export const ITEMS = [
  ex('ex_mirror_sconce', 'A mirror sconce: an arched glass in a silver bead frame under a shell, and from a boss beneath it two silver arms curling out and up to their pans, both candles lit, one burnt shorter than the other', 'wall', 30, 46, mirrorSconce),
  ex('ex_crystal_lantern', 'A glazed hall lantern hung on a lacquer rod under a smoke bell: a hexagon seen on its corner, silver bars, a candle lit inside on its socket, a crack across one pane, a long drop under its finial and a short strand off each corner', 'ceil', 26, 74, crystalLantern),
  ex('ex_floor_candelabrum', 'A floor candelabrum of five lights in silver: three scrolled feet on balls, a baluster stem with knops of their own sizes, a lower pair of arms swept wide and an upper pair close in, the candles burnt to their own lengths and one of them out', 'floor', 36, 100, floorCandelabrum),
];
