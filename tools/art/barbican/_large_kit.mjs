// Kit for the Barbican's showpieces: wall faces of soot-dark ashlar, dark passage mouths, iron grids, great chain, stone stoops, tarred plank roof.
export * from './_scenery_kit.mjs';
import { Img, ash, box, cylV, cylH, bar, boards, planksH, wheel, rod, rust, soot, lantern, torchHead, coals, cloth, idx, cylTone, H, E, ST, DP, I, WD, BK, EA, WX, GO, CP, SK, FL, done, mk, item } from './_scenery_kit.mjs';

// a dark opening: DP fill, the lit east face of the left reveal (+), the shadowed west face of the right reveal (-), a dark head
export function mouth(img, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = DP[o.b ?? 1]; if (i < 2) c = DP[3]; else if (i < 4) c = DP[2]; else if (i >= w - 3) c = DP[0]; if (j < 3) c = DP[0]; else if (j < 6 && i > 3) c = DP[o.b === 2 ? 1 : 0]; img.px(x + i, y + j, c); } }
// ashlar wall with a lit top coping: cap rows (stone 5/4) on its top edge
export function wallFace(img, x, y, w, h, o = {}) { ash(img, x, y, w, h, { ch: o.ch ?? 10, b: o.b ?? 3, seed: o.seed ?? 1, bw: o.bw ?? 16, soot: o.soot, sootLen: o.sootLen });
  if (o.cap !== false) for (let i = 0; i < w; i++) { img.px(x + i, y, ST[5]); img.px(x + i, y + 1, ST[4]); img.px(x + i, y + 2, ST[3]); }
  for (let j = 0; j < h; j++) { img.px(x + w - 1, y + j, ST[2]); img.px(x, y + j, ST[4]); } }
// dressed stone jambs round an opening (x, y, w, h = the opening), jamb thickness jw, lintel lh; flat head
export function jambs(img, x, y, w, h, jw = 8, lh = 12, seed = 3) { ash(img, x - jw, y - lh, jw, h + lh, { ch: 12, b: 4, seed, bw: jw }); ash(img, x + w, y - lh, jw, h + lh, { ch: 12, b: 3, seed: seed + 1, bw: jw }); ash(img, x - jw, y - lh, w + jw * 2, lh, { ch: lh, b: 4, seed: seed + 2, bw: 22 });
  for (let i = x - jw; i < x + w + jw; i++) { img.px(i, y - lh, ST[5]); img.px(i, y - lh + 1, ST[4]); } for (let j = y - lh; j < y + h; j++) { img.px(x - jw, j, ST[5]); img.px(x + w + jw - 1, j, ST[2]); } }
// a portcullis grid seen flat: vertical bars bw wide every bs, cross-bars every cs, rivets at the crossings, shod teeth hanging teeth px
export function grid(img, x, y, w, h, o = {}) { const bs = o.bs ?? 15, bw = o.bw ?? 5, cs = o.cs ?? 20, teeth = o.teeth ?? 12, off = o.off ?? Math.round((w - (Math.floor((w - bw) / bs) * bs + bw)) / 2);
  const bars = []; for (let bx = x + off; bx + bw <= x + w; bx += bs) bars.push(bx);
  for (const bx of bars) { for (let j = 0; j < h; j++) { const fadeT = j >= h - teeth ? (j - (h - teeth)) / teeth : 0, ww = fadeT > 0 ? Math.max(1, Math.round(bw * (1 - fadeT))) : bw, ox = Math.round((bw - ww) / 2);
      for (let i = 0; i < ww; i++) img.px(bx + ox + i, y + j, I[Math.max(1, (i === 0 && ww > 2 ? 2 : i === ww - 1 ? 4 : 3) + (o.rusty && H(bx, j >> 3, 3) > 0.7 ? -1 : 0))]); } }
  const cb = []; for (let by = y + (o.c0 ?? 6); by < y + h - teeth - 2; by += cs) cb.push(by);
  for (const by of cb) { for (let i = 0; i < w; i++) { img.px(x + i, by, I[5]); img.px(x + i, by + 1, I[4]); img.px(x + i, by + 2, I[3]); img.px(x + i, by + 3, I[1]); }
    for (const bx of bars) { img.px(bx + 1, by + 1, I[5]); img.px(bx + bw - 2, by + 1, I[5]); } }
  // the foot rail
  const fy = y + h - teeth - 5; for (let i = 0; i < w; i++) { img.px(x + i, fy, I[5]); img.px(x + i, fy + 1, I[4]); img.px(x + i, fy + 2, I[3]); img.px(x + i, fy + 3, I[2]); img.px(x + i, fy + 4, I[1]); }
  return bars; }
// great chain, links face-on (a ring) and edge-on (a bar) alternately, s px a link
export function bigChain(img, x, y0, y1, s = 8, w = 6) { for (let y = y0, k = 0; y < y1; y += s - 2, k++) { if (k % 2 === 0) { for (let j = 0; j < s; j++) for (let i = 0; i < w; i++) { const edge = i < 2 || i >= w - 2 || j < 2 || j >= s - 2; if (!edge) continue; img.px(x - (w >> 1) + i, y + j, I[(j < 2 ? 5 : i >= w - 2 ? 4 : i < 2 ? 2 : 3)]); } } else { for (let j = 0; j < s; j++) for (let i = 0; i < 3; i++) img.px(x - 1 + i, y + j, I[i === 2 ? 4 : i === 0 ? 2 : 3]); } } }
// a tarred plank roof (flat or low-pitched, seen edge-on as a thick band): x, y, w, th
export function tarRoof(img, x, y, w, th, o = {}) { for (let j = 0; j < th; j++) for (let i = 0; i < w; i++) { let t = 2 + (j < 2 ? 2 : 0) + (j < 1 ? 1 : 0) - (j > th - 3 ? 2 : j > th - 5 ? 1 : 0) + (i === w - 1 ? 1 : 0); if ((i + ((j >> 2) * 5)) % 11 === 0 && j > 1) t -= 1; img.px(x + i, y + j, idx(BK, t)); }
  for (let i = 0; i < w; i += 1) if (i % 9 === 4) { img.px(x + i, y + th - 1, WD[1]); } }
// a stone step/stoop slab, x y w h (a lit top)
export const slab = (img, x, y, w, h, b = 3) => { box(img, x, y, w, h, ST, b, { hi: 2 }); for (let i = 5; i < w - 3; i += 14) { img.px(x + i, y + h - 1, ST[1]); } };
// flag floor strip at the foot of a piece: wheel grooves
export function flags(img, x, y, w, h = 5) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 3 - (j === h - 1 ? 1 : 0) + (j === 0 ? 1 : 0); if ((i + 12) % 24 === 0) t = 1; if (j === 2 && (i % 40 > 8 && i % 40 < 12)) t = 2; img.px(x + i, y + j, ST[t]); } }
// big spoked wheel in iron or oak seen end-on
export const bigWheel = (img, cx, cy, r, o = {}) => wheel(img, cx, cy, r, o);
export const lg = (k, title, at, paint) => item(k, title, at, paint);
export { mk };
