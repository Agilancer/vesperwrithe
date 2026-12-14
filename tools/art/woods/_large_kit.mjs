// Kit for the Gallowswood's showpieces: log walls with notched corners, fieldstone, shingle and turf roofs, split-log palisade, canvas, water.
import { Shape } from './_scenery_kit.mjs';
export * from './_scenery_kit.mjs';
import { Img, idx, H, LF, GR, BK, WD, EA, ST, WX, I, FL, HL, WA, GL, MS, CL, lump, logH, limb, rope, mossCrown, mossSide, foot, disc, board, post, cylTone, shelfF, clump, rock } from './_scenery_kit.mjs';

// fill a polygon with a colour function fn(x, y) -> colour (or 0 to leave empty)
export function fillPoly(img, pts, fn) { const sh = new Shape(img.w, img.h); sh.poly(pts, 1); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh.get(x, y) === 1) { const c = fn(x, y); if (c) img.px(x, y, c); } return sh; }
// a rough fieldstone wall: courses of ch, blocks 14..26 wide, lit tops and east edges, dark joints
export function stoneWall(img, x, y, w, h, o = {}) { const ch = o.ch ?? 11, b = o.b ?? 3, seed = o.seed ?? 1, R = o.R || ST;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy); let xx = x - Math.floor(H(r, seed, 1) * 12);
    while (xx < x + w) { const bw = 14 + Math.floor(H(xx, r, seed) * 12), base = b + (H(xx, r, seed + 3) > 0.72 ? 1 : H(xx, r, seed + 3) < 0.22 ? -1 : 0);
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue; let t = base; if (j === 0) t += 2; else if (j === 1) t += 1; if (i === bw - 1) t -= 2; else if (i === 0) t -= 2; if (j === rh - 1) t -= 2; else if (j === rh - 2) t -= 1; if (i === bw - 2 && j > 1) t += 0; if (j > 1 && i > 1 && H(X >> 1, Y >> 1, seed + 5) > 0.9) t -= 1; img.px(X, Y, idx(R, t)); }
      xx += bw; } }
  return img; }
// a log wall: horizontal logs d thick, notched corners (ends overshoot by 5, alternate courses), chinking between
export function logWall(img, x, y, w, h, o = {}) { const d = o.d ?? 24, seed = o.seed ?? 1, n = Math.ceil(h / d);
  for (let k = 0; k < n; k++) { const yy = y + k * d, dd = Math.min(d, y + h - yy), ov = 5, sh = (k % 2) * 3;
    logH(img, x - ov + sh, yy, w + ov * 2 - sh * 2, dd, { b: o.b ?? 2, seed: seed + k * 5, endL: 'cut', endR: 'cut' });
    for (let X = x - ov + sh; X < x + w + ov - sh; X++) { img.px(X, yy + dd - 1, BK[0]); if (H(X >> 2, k, seed) > 0.55) img.px(X, yy + dd - 2, EA[1]); }
    for (const X of [x + 6, x + w - 7]) { for (let j = 3; j < dd - 3; j++) img.px(X, yy + j, BK[0]); } // the notch seen end-on
    for (let X = x - ov + sh + 3; X < x + w + ov - sh - 3; X += 3) { if (H(X, k, seed + 4) > 0.8) img.px(X, yy + dd, EA[3]); } }
  return img; }
// a roof edge seen end-on along a slope: thickness th, courses of shingle/turf along it; fn(t along 0..1, k across 0..th-1, x, y) -> colour
export function slopeBand(img, x0, y0, x1, y1, th, fn) { const pts = [[x0, y0], [x1, y1], [x1, y1 + th], [x0, y0 + th]]; const L = Math.hypot(x1 - x0, y1 - y0);
  fillPoly(img, pts, (x, y) => { const t = Math.max(0, Math.min(1, ((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / (L * L))), yl = y0 + (y1 - y0) * ((x - x0) / (x1 - x0)); return fn(t, y - yl, x, y); }); }
// a shingled gable roof as two edge bands meeting at the peak, with overhang; returns nothing; xl..xr is the wall, eave y, peak y
export function shingleGable(img, xl, xr, yEave, peak, o = {}) { const ov = o.ov ?? 10, th = o.th ?? 9, xm = (xl + xr) / 2, R = o.R || WD, b = o.b ?? 2;
  const fn = (left) => (t, k, x, y) => { const row = Math.floor((left ? t : 1 - t) * (Math.hypot(xm - xl + ov, yEave - peak) / 5)); let tn = b + (k < 2 ? 2 : k < 4 ? 1 : k > th - 3 ? -2 : 0); if (row % 2 && k > 3) tn -= 1; if (H(Math.floor((left ? t : 1 - t) * 40), k >> 1, o.seed ?? 3) > 0.84) tn -= 1; return idx(R, tn + (left ? -1 : 1)); };
  slopeBand(img, xl - ov, yEave + 3, xm, peak, th, fn(true)); slopeBand(img, xm, peak, xr + ov, yEave + 3, th, fn(false));
  for (let k = 0; k < th + 3; k++) img.px(Math.round(xm), peak + k - 1, idx(R, b + 1)); }
// a turf roof: sods heaped on the slope, grass fringe along the top and the lower edge
export function turfGable(img, xl, xr, yEave, peak, o = {}) { const ov = o.ov ?? 10, th = o.th ?? 11, xm = (xl + xr) / 2;
  const fn = (t, k, x, y) => (k < 3 ? GR[k === 0 ? 4 : 3 + (H(x >> 1, y, 2) > 0.5 ? 0 : -1)] : k < th - 2 ? EA[k === 3 ? 3 : 2 + (H(x >> 2, k, 4) > 0.7 ? 1 : 0)] : EA[1]);
  slopeBand(img, xl - ov, yEave + 3, xm, peak, th, fn); slopeBand(img, xm, peak, xr + ov, yEave + 3, th, fn);
  for (let k = 0; k < 4; k++) for (let x = Math.round(xm) - 3; x < Math.round(xm) + 3; x++) img.px(x, peak - 1 - k + 2, GR[4 - (k > 1 ? 1 : 0)]); }
// vertical-boarded gable infill between the eaves and the peak
export function boardGable(img, xl, xr, yEave, peak, o = {}) { const xm = (xl + xr) / 2, bs = o.bs ?? 6;
  fillPoly(img, [[xl, yEave], [xm, peak + 2], [xr, yEave]], (x, y) => { const k = Math.floor((x - xl) / bs), p = (x - xl) % bs; let t = (o.b ?? 3) + (H(k, 3, o.seed ?? 1) > 0.5 ? 0 : 1) - 1; if (p === 0) t -= 2; else if (p === 1) t += 1; if (H(k, Math.floor((y + H(k, 9, 1) * 9) / 11), 5) > 0.84) t -= 1; return idx(o.R || WD, t); }); }
// a split-log palisade stake: half-round, adzed to a point, banded across, width w, top y, foot yb
export function stake(img, x, yTop, yb, w, seed = 1, R = BK, b = 3) { for (let y = yTop; y < yb; y++) { const tp = Math.max(0, 11 - (y - yTop)), hw = (w / 2) * (tp > 0 ? Math.max(0.2, 1 - tp / 11) : 1), x0 = Math.round(x + w / 2 - hw), x1 = Math.round(x + w / 2 + hw);
    for (let X = x0; X < x1; X++) { const u = (X + 0.5 - (x + w / 2 - hw)) / (2 * hw); let t = b + cylTone(u); if (H(X, Math.floor((y + H(x, seed, 2) * 7) / 9), seed) > 0.86) t -= 1; if (y < yTop + 11 && X > x + w / 2) t += 1; img.px(X, y, idx(R, t)); } }
  for (let y = yTop + 12; y < yb; y += 17) img.px(x + (w >> 1), y, R[0]); }
// water seen from the side: surface line with glints, banded depth. x0..x1, top y, depth h
export function waterBand(img, x0, x1, y, h, seed = 1) { for (let x = x0; x < x1; x++) for (let j = 0; j < h; j++) { let c = j === 0 ? WA[3] : j < 3 ? WA[2] : j < h * 0.5 ? WA[2 - (((x >> 3) + j) % 5 === 0 ? 1 : 0)] : WA[1 - (j > h * 0.8 ? 1 : 0) + (((x >> 2) + j) % 7 === 0 ? 1 : 0)]; img.px(x, y + j, c); }
  for (let k = 0; k < (x1 - x0) / 11; k++) { const gx = x0 + Math.floor(H(k, seed, 5) * (x1 - x0 - 6)), gy = y + 1 + Math.floor(H(k, seed, 6) * Math.min(h - 2, 6)); for (let i = 0; i < 3 + (k % 3); i++) img.px(gx + i, gy, i % 4 === 1 ? GL[4] : GL[3]); } }
// canvas (poachers' tent): greyed hall tones; fn builds folds across x
export const CANV = [HL[2], HL[3], HL[4], HL[5], ST[5]];
