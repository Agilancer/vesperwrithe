// Tanners' Steps ledge kit: the Keep's plats kit (mk, slab, fillR, rc, gl ...) plus the quarter's own bits: lampstone and stone
// courses cut per tile, oak boards seen along their length, joist ends in end grain, iron straps and eyes, dye soaked into a face.
// The walking row (y 0) is always quiet stone, oak, lead or brick, lit (never a dye, never gold or red); undersides are blunt and
// square; nothing points down; the light is upper right (top rows and east edges lit, west edges and feet dark).
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, idx, hash, E, Z, HP } from '../keep/_plats_kit.mjs';
export const LS = E.lampstone, ST = E.stone, WD = E.wood, EA = E.earth, BK = E.bark, IR = E.iron, LM = E.limeH, HL = E.hall, DP = E.deep, SK = E.sky;
export const CP = E.carpet, CPP = E.carpetPool, GL = E.glass, PO = E.pool, GD = E.gold, GR = E.grass;
export const BN = Z.bone, FC = Z.fleshC, GM = Z.gambeson, RB = Z.ragB, DT = Z.dirt, LT = HP.leather, CU = HP.rust, VG = HP.verdigris;
export const OL = EA[0];
// dyes as four values, darkest first (soaked into a face they keep its value band); madder is carpetPool (carpet is the blood ramp)
export const MADDER = [CPP[0], CPP[1], CPP[2], CPP[3]], WOAD = [GL[0], PO[1], GL[1], PO[3]], WELD = [GD[0], RB[1], GD[1], RB[2]], LIQUOR = [EA[1], WD[1], WD[2], WD[3]];
export { mk, slab, fillR, rc, idx, hash, E, Z, HP };

const lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
// a pixel soaked with a dye: keeps its value band, takes the dye's hue (bias: whole steps darker - or lighter +)
export function soak(img, x, y, D, bias = 0, cut = [30, 52, 80]) { if (!img.in(x, y) || !(img.get(x, y) >>> 24)) return; const L = lum(img.get(x, y)); let k = 0; while (k < cut.length && L >= cut[k]) k++; k = Math.max(0, Math.min(D.length - 1, Math.round((k * (D.length - 1)) / cut.length) + bias)); img.px(x, y, D[k]); }
// a run of dye down a face from (x, y0): w wide at the top, narrowing, a darker core, ragged at its sides (fixed by its seed)
export function run(img, x, y0, len, w, D, sd = 1) { for (let j = 0; j < len; j++) { const hw = Math.max(0.5, (w / 2) * (1 - (j / len) * 0.55) + (hash(x, j >> 1, sd) - 0.5) * 0.9); for (let i = -Math.ceil(hw); i < Math.ceil(hw); i++) if (Math.abs(i + 0.5) <= hw + 0.01) soak(img, x + i, y0 + j, D, Math.abs(i + 0.5) < hw * 0.45 ? -1 : 0); } }
// step a pixel along whatever ramp R it is on (d > 0 lighter)
export function step(img, R, x, y, d) { if (!img.in(x, y)) return; const i = R.indexOf(img.get(x, y)); if (i >= 0) img.px(x, y, R[Math.max(0, Math.min(R.length - 1, i + d))]); }

// one course of blocks across a tile, x0..x0+15, rows y0..y0+h-1: `cuts` are the joints (tile-local x of each block's first
// column); a block that runs over the tile's edge is drawn in the course's base tone, so any frame meets any other.
// tones: a block's tone by its index; R ramp, MR/m mortar; o.west / o.east close the course at a run's end.
export function course(img, x0, y0, h, cuts, o = {}) {
  const R = o.R || LS, b = o.b ?? 3, tn = o.tones || [], MR = o.MR || EA, m = o.m ?? 1.2, top = o.top ?? 0.9, foot = o.foot ?? -0.9;
  const cs = [...cuts].sort((p, q) => p - q), starts = o.west ? [0, ...cs.filter((c) => c > 0)] : cs;
  for (let i = 0; i < 16; i++) {
    let k = -1; for (let q = 0; q < starts.length; q++) if (i >= starts[q]) k = q;
    const first = starts.includes(i), nextCut = starts.find((c) => c > i), last = nextCut !== undefined ? nextCut - 1 === i : o.east && i === 15;
    const edgeBlock = k < 0 || (nextCut === undefined && !o.east);
    const t0 = edgeBlock ? b : b + (tn[k] ?? 0), RR = (!edgeBlock && o.Rs && o.Rs[k]) || R;
    for (let j = 0; j < h; j++) { let c;
      const start = starts.includes(i - 1) || (o.west && i === 0), corner = o.rough && (start || last) && (j === 0 || j === h - 2);
      if ((first && !(o.west && i === 0) && j < h - 1) || corner) c = idx(MR, m + (corner && j === 0 ? 0.4 : 0));
      else if (j === h - 1) c = idx(MR, m - 0.2);
      else { let t = t0 + (j === 0 ? top : j === h - 2 ? foot : 0) + (last ? 0.7 : 0) + (o.west && i === 0 ? -0.8 : 0) + (o.mark ? o.mark(i, j, k) : 0) + (o.rough && j > 0 && j < h - 2 && hash((i + 1) >> 1, j >> 1, k * 7 + (o.seed || 0)) < 0.2 ? -0.5 : 0); c = idx(RR, t); }
      img.px(x0 + i, y0 + j, c); }
  }
}
// an oak board seen along its length, rows y0..y0+h-1 over x0..x1: lit top, dark foot, a grain line or two; butt joints at `butts`
export function board(img, x0, x1, y0, h, o = {}) {
  const R = o.R || WD, b = o.b ?? 3, sd = o.seed || 1, butts = o.butts || [];
  for (let x = x0; x < x1; x++) for (let j = 0; j < h; j++) {
    let t = b + (j === 0 ? 1 : j === h - 1 ? -1.2 : 0); const g = hash(Math.floor(x / 5), j, sd);
    if (j > 0 && j < h - 1 && g < 0.16) t -= 0.6; if (o.west && x === x0) t -= 0.8; if (o.east && x === x1 - 1 && j > 0) t += 0.6;
    if (butts.includes(x % 16) && j > 0) t -= 1.6; if (butts.includes((x + 15) % 16) && j > 0 && j < h - 1) t += 0.5;
    img.px(x, y0 + j, idx(R, t)); }
}
// a sawn timber's end, w x h at (x, y): a lit top and east, a dark west and foot, a check from the heart (no rings: not a log)
export function endGrain(img, x, y, w, h, o = {}) {
  const R = o.R || WD, b = o.b ?? 2.6, cx = (w - 1) / 2 + 0.3, cy = (h - 1) / 2 + 0.6;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.7 : 0) - (i === 0 ? 0.8 : 0) - (j === h - 1 ? 1 : 0);
    const r = Math.hypot((i - cx) / (w / 2), (j - cy) / (h / 2)); if (o.ring && i > 0 && j > 0 && i < w - 1 && j < h - 1 && Math.abs(r - 0.55) < 0.12) t -= 0.5; img.px(x + i, y + j, idx(R, t)); }
  if (o.check !== false) for (let j = Math.round(cy); j < h - 1; j++) img.px(x + Math.round(cx) - (j > cy + 2 ? 1 : 0), y + j, idx(R, b - 1.4));
}
// an upright, w wide, rows y0..y1-1: dark west, lit east
export const upright = (img, x, y0, y1, w = 3, b = 3, R = IR) => { for (let i = 0; i < w; i++) { const t = w === 1 ? b : i === 0 ? b - 1 : i === w - 1 ? b + 1 : b; for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, t)); } };
// a nail or bolt head 2 x 1, lit right
export const nail = (img, x, y, b = 3.4, R = IR) => { img.px(x, y, idx(R, b - 1.4)); img.px(x + 1, y, idx(R, b + 0.8)); };
// an iron strap across rows y..y+h-1, w wide, a nail head in it
export function strap(img, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(IR, (o.b ?? 2) + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.6 : 0) - (i === 0 ? 0.6 : 0))); if (o.nail !== false) nail(img, x + Math.floor(w / 2) - 1, y + Math.floor(h / 2), 3.6); }
// the iron eye plates a chain runs into: a plate 4 x 4 with a dark eye, at x 2..5 and W-6..W-3, just under the walking row
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); img.px(x + 2, y + 2, IR[2]); } }
// a diagonal member from (x0, y0) to (x1, y1), t thick
export function brace(img, x0, y0, x1, y1, t = 2, R = WD, b = 2.6) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < t; k++) img.px(x + k, y, idx(R, b + (k === t - 1 ? 0.8 : k === 0 ? -0.7 : 0))); } }
// a faint joint every 16 on the top rows of a slab
export const jt = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);
// a bolt head 2 x 2 in iron 2..3, lit on its upper right
export const bolt = (img, x, y) => { img.px(x, y, IR[2]); img.px(x + 1, y, IR[3]); img.px(x, y + 1, IR[2]); img.px(x + 1, y + 1, IR[2]); };
// a raking bracket where a run meets the wall at its end: a plate on the wall (3 wide, two bolts), and a strut raking up from the
// plate's foot to the underside of the ledge `reach` px out. east: the wall is at the run's east end. y0 is the ledge's underside.
export function rake(img, x0, y0, east, o = {}) {
  const R = o.R || WD, b = o.b ?? 2.4, H = o.h ?? 12, reach = o.reach ?? 11, wx = east ? x0 + 13 : x0;
  for (let y = y0; y < y0 + H; y++) for (let i = 0; i < 3; i++) img.px(wx + i, y, idx(R, b + (i === 2 ? 0.8 : i === 0 ? -0.8 : 0) - (y === y0 + H - 1 ? 0.8 : 0)));
  bolt(img, wx + 1, y0 + 2); bolt(img, wx, y0 + H - 5);
  const fx = east ? wx - 1 : wx + 3, tx = east ? wx - reach : wx + reach, n = H - 3;
  for (let k = 0; k <= n; k++) { const y = y0 + H - 3 - k, x = Math.round(fx + ((tx - fx) * k) / n); for (let q = 0; q < 3; q++) img.px(x + (east ? -q : q), y, idx(R, b + (q === 0 ? 0.6 : q === 2 ? -0.7 : 0) + (k === 0 ? -0.4 : 0))); }
}
