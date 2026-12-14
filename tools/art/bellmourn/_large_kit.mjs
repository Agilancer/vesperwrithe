// Bellmourn's showpiece kit: lime plaster with oak framing, slate and clay tile roofs, lit windows, doorways (frames only, never a leaf),
// town ashlar, chimneys. Flat side-on facades (stage flats). One light from the upper right, master ramps only.
export * from './_scenery_kit.mjs';
import { Img, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, GO, done, slab, rod, bell, lantern, curl, boards, barrel } from './_scenery_kit.mjs';

const ell = (img, cx, cy0, rx, ry, fn) => { for (let y = Math.floor(cy0 - ry); y <= Math.ceil(cy0 + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry; if (u * u + v * v <= 1 && img.a(x, y)) fn(x, y, u, v); } };

// lime-washed plaster over rubble: patches of lighter and darker wash, a damp base, a few peeled spots showing brick
export function plaster(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, b = o.b ?? 6;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(PL, b));
  const n = Math.max(1, Math.floor(w * h / 650));
  for (let k = 0; k < n; k++) { const cx = x + hash(k, seed, 1) * w, cy0 = y + hash(k, seed, 2) * h, rx = 6 + hash(k, seed, 3) * 9, ry = 3 + hash(k, seed, 4) * 4, t = hash(k, seed, 5) > 0.5 ? 1 : -1;
    ell(img, cx, cy0, rx, ry, (X, Y) => { if (X >= x && X < x + w && Y >= y && Y < y + h) img.px(X, Y, idx(PL, b + t)); }); }
  const nb = Math.floor(w * h / 4200);
  for (let k = 0; k < nb; k++) { const cx = x + 8 + hash(k, seed, 7) * (w - 16), cy0 = y + 8 + hash(k, seed, 8) * (h - 24), rx = 4 + hash(k, seed, 9) * 3, ry = 3 + hash(k, seed, 10) * 2;
    ell(img, cx, cy0, rx, ry, (X, Y, u, v) => { if (X < x || X >= x + w || Y < y || Y >= y + h) return; const edge = u * u + v * v > 0.6; img.px(X, Y, edge ? idx(PL, b + (v < 0 ? 2 : -1)) : (Math.floor((Y - cy0 + 9) / 3) % 2 ? EA[3] : EA[4])); }); }
  for (let j = h - 7; j < h; j++) for (let i = 0; i < w; i++) if (j >= 0) img.px(x + i, y + j, idx(PL, b - (j > h - 4 ? 2 : 1)));
  if (!o.noEdge) for (let j = 0; j < h; j++) { img.px(x + w - 1, y + j, idx(PL, b + 1)); img.px(x + w - 2, y + j, idx(PL, b + 1)); img.px(x, y + j, idx(PL, b - 1)); }
  return img; }

// oak timber: a post (vertical) or rail (horizontal) of thickness t, banded, lit top / east, grain broken by a dark seam
export function post(img, x, y, t, len, b = 3) { for (let j = 0; j < len; j++) for (let i = 0; i < t; i++) { let tn = b + (i === 0 ? -1 : i >= t - 1 ? 1 : 0) - (i === t - 2 && t > 3 ? 0 : 0); if (j === 0) tn += 1; if (hash(j >> 3, x, 4) > 0.9 && i === 1) tn -= 1; img.px(x + i, y + j, idx(WD, tn)); } }
export function rail(img, x, y, len, t, b = 3) { for (let j = 0; j < t; j++) for (let i = 0; i < len; i++) { let tn = b + (j === 0 ? 1 : j >= t - 1 ? -1 : 0); if (hash(i >> 3, y, 5) > 0.92 && j === 1) tn -= 1; if (i === len - 1) tn += 0; img.px(x + i, y + j, idx(WD, tn)); } }
export function strut(img, x0, y0, x1, y1, t = 3, b = 3) { rod(img, x0, y0, x1, y1, WD, b, t); }
// a timber-framed panel: plaster infill with posts, rails and diagonal braces
export function framed(img, x, y, w, h, o = {}) { const t = o.t ?? 4, seed = o.seed ?? 1; plaster(img, x, y, w, h, { seed, b: o.b ?? 6, noEdge: true });
  const posts = o.posts || [0, w - t]; for (const px of posts) post(img, x + px, y, t, h, o.pb ?? 3);
  const rails = o.rails || [0, h - t]; for (const ry of rails) rail(img, x, y + ry, w, t, o.pb ?? 3);
  for (const [a, b2, c, d] of o.braces || []) strut(img, x + a, y + b2, x + c, y + d, 3, o.pb ?? 3);
  return img; }
// roof tiles in courses inside the mask: kind 'slate' | 'clay' | 'thatch'. ch = course height, tw = tile width
export function roofFill(img, x, y, w, h, kind, mask, seed = 1) { const ch = kind === 'slate' ? 5 : kind === 'clay' ? 6 : 5, tw = kind === 'slate' ? 7 : kind === 'clay' ? 8 : 6;
  for (let j = 0; j < h; j++) { const c = Math.floor(j / ch), jy = j - c * ch; for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (mask && !mask(X, Y)) continue; const off = (c % 2) * (tw >> 1), k = Math.floor((i + off) / tw), jx = (i + off) - k * tw, n = hash(k, c, seed);
      let t, c0;
      if (kind === 'slate') { t = 3 + (n > 0.7 ? 1 : n < 0.25 ? -1 : 0) + (jy === ch - 1 ? 1 : jy === 0 ? -1 : 0); if (jx === 0) t -= 1; c0 = idx(ST, t); if (jy === ch - 1 && jx > 1 && jx < tw - 1 && n > 0.85) c0 = E.glass[2]; if (jy === 0) c0 = idx(DP, 3 - (jx === 0 ? 1 : 0)); if (jy === 0 && jx > 0 && hash(k, c, 3) > 0.7) c0 = idx(ST, 2); }
      else if (kind === 'clay') { const curve = jx < 2 ? -1 : jx < 5 ? 0 : 1; t = 4 + (n > 0.7 ? 1 : n < 0.25 ? -1 : 0) + curve + (jy === ch - 1 ? 1 : jy < 2 ? -1 : 0); c0 = idx(EA, Math.min(5, t)); if (jy === ch - 1 && jx > 2 && n > 0.5) c0 = idx(PL, 3); if (jy === 0) c0 = idx(EA, 1 + (jx > 4 ? 1 : 0)); }
      else { t = 3 + ((i * 3 + j * 2 + c) % 7 < 2 ? -1 : (i + c * 5) % 9 < 3 ? 1 : 0) + (jy === 0 ? -1 : 0); c0 = idx(WD, Math.min(5, t + (n > 0.8 ? 1 : 0))); if (jy === ch - 1) c0 = idx(WD, 2 + (i % 4 < 2 ? 1 : 0)); }
      img.px(X, Y, c0); } } }
// a ridge/eave edge: a lit row along the top of a roof band, a dark shadow row under the eave
export function ridgeCap(img, x, y, w, R = ST, b = 5) { for (let i = 0; i < w; i++) { img.px(x + i, y, idx(R, b + 1)); img.px(x + i, y + 1, idx(R, b)); img.px(x + i, y + 2, idx(R, b - 2)); } }
export function eaveShade(img, x, y, w, o = {}) { for (let i = 0; i < w; i++) { img.px(x + i, y, idx(WD, 2)); img.px(x + i, y + 1, idx(WD, 1)); img.px(x + i, y + 2, idx(DP, 1)); img.px(x + i, y + 3, idx(DP, 2)); } }
// a gable end (triangle) filled by fn(img, mask); returns the mask
export const gableMask = (cx, baseY, halfW, rise) => (X, Y) => { const t = (baseY - Y) / rise; return Y <= baseY && t >= 0 && Math.abs(X + 0.5 - cx) <= halfW * (1 - t); };
// a barge board along both rakes of a gable
export function barge(img, cx, baseY, halfW, rise, t = 3, b = 4) { for (let s = -1; s <= 1; s += 2) for (let k = 0; k <= halfW * 2; k++) { const dx = k * 0.5, X = Math.round(cx + s * dx), top = Math.round(baseY - rise * (1 - dx / halfW)); if (dx > halfW) break; for (let j = 0; j < t; j++) img.px(X, top + j, idx(WD, b + (j === 0 ? 1 : j === t - 1 ? -1 : 0))); } }

// a lit window of small leaded panes: outer frame x,y,w,h; cols x rows panes; warm light or night glass. Optional shutters (colour ramp R) each half the width
export function litWindow(img, x, y, w, h, o = {}) { const cols = o.cols ?? 2, rows = o.rows ?? 3, lit = o.lit !== false, fr = o.fr ?? 2;
  if (o.shutters) { const sw = o.sw ?? (w >> 1); for (const s of [-1, 1]) { const x0 = s < 0 ? x - sw - 1 : x + w + 1; for (let j = 0; j < h; j++) for (let i = 0; i < sw; i++) { const plank = Math.floor(i / 4); let t = (plank % 2 ? 2 : 3) + (i % 4 === 3 ? -1 : 0) + (j === 0 ? 1 : 0) + (i === sw - 1 ? 1 : 0); img.px(x0 + i, y + j, idx(o.shutters, t)); }
      for (const yy of [3, h - 5]) for (let i = 0; i < sw; i++) { img.px(x0 + i, y + yy, I[i > sw / 2 ? 4 : 3]); img.px(x0 + i, y + yy + 1, I[1]); } } }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const edge = i < fr || j < fr || i >= w - fr || j >= h - fr; img.px(x + i, y + j, idx(WD, edge ? (j < 1 || i >= w - 1 ? 4 : 3) - (i === 0 || j >= h - 1 ? 1 : 0) : 2)); }
  const iw = w - fr * 2, ih = h - fr * 2, pw = iw / cols, ph = ih / rows;
  for (let j = 0; j < ih; j++) for (let i = 0; i < iw; i++) { const gx = Math.floor(i / pw), gy = Math.floor(j / ph), lx = i - Math.round(gx * pw), ly = j - Math.round(gy * ph); const bar = lx === 0 && gx > 0 || ly === 0 && gy > 0; let c;
    if (bar) c = idx(WD, 2); else if (lit) { const v = j / ih; c = idx(FL, v < 0.25 ? 3 : v < 0.7 ? 2 : 1); if (lx >= pw - 3 && ly < 3) c = idx(FL, 4); if (lx < 1) c = idx(FL, 1); if (o.curtain && (i < 3 || i >= iw - 3)) c = idx(PL, i < 3 ? 2 : 3); }
    else { const v = j / ih; c = idx(GL, v < 0.3 ? 2 : 1); if (lx >= pw - 3 && ly < 3) c = idx(GL, 4); }
    img.px(x + fr + i, y + fr + j, c); }
  if (o.sill !== false) { for (let i = -2; i < w + 2; i++) { img.px(x + i, y + h, idx(ST, i >= w - 1 ? 6 : 5)); img.px(x + i, y + h + 1, idx(ST, 4)); img.px(x + i, y + h + 2, idx(ST, 2)); } }
  if (o.lintel) { for (let i = -2; i < w + 2; i++) { img.px(x + i, y - 3, idx(WD, 4)); img.px(x + i, y - 2, idx(WD, 3)); img.px(x + i, y - 1, idx(WD, 1)); } } }
// a doorway cut through a wall: frame x..x+w (outer), opening width ow, jambs timber or stone, lintel of height lt, interior sliver (dark, or warm if lit)
export function doorway(img, x, yTop, w, h, o = {}) { const jt = o.jt ?? 6, lt = o.lt ?? 8, ow = w - jt * 2, stone = o.stone, R = stone ? ST : WD, b = stone ? 4 : 3;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const inJamb = i < jt || i >= w - jt, inLintel = j < lt; if (!inJamb && !inLintel) continue; let t = b + (i === 0 ? -1 : i === w - 1 ? 1 : 0) + (j === 0 ? 1 : 0) + (inJamb && i === jt - 1 ? -1 : 0) + (inLintel && j === lt - 1 ? -1 : 0) + (inJamb && i === w - jt ? -1 : 0);
    if (stone && inJamb && (j % 10 === 9 || (Math.floor(j / 10) % 2 ? i % 3 === 2 : false))) t -= 1; img.px(x + i, yTop + j, idx(R, t)); }
  for (let j = lt; j < h; j++) for (let i = jt; i < w - jt; i++) { const v = (j - lt) / (h - lt); let c = o.warm ? idx(v < 0.2 ? PL : v < 0.8 ? PL : EA, v < 0.2 ? 1 : v < 0.8 ? 2 : 2) : idx(DP, v < 0.15 ? 0 : 1); if (o.warm) c = idx(FL, v < 0.3 ? 0 : v < 0.7 ? 1 : 0); if (!o.warm && j >= h - 3) c = idx(WD, 1); if (o.warm && j >= h - 3) c = idx(WD, 1); img.px(x + i, yTop + j, c); }
  for (let j = lt; j < h; j++) { img.px(x + jt, yTop + j, idx(DP, 0)); img.px(x + w - jt - 1, yTop + j, idx(DP, 0)); }
  return { ox: x + jt, ow, floor: yTop + h }; }
// a stone doorstep, a flat band, decor only (<= 8 px)
export function step(img, x, y, w, hh = 4) { for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(ST, 4 + (j === 0 ? 2 : j === hh - 1 ? -2 : 0) + (i === w - 1 ? 1 : 0) + (i < 1 ? -1 : 0))); }
// a chimney stack: stone courses, a corbelled cap, a clay pot
export function chimney(img, x, y, w, h, seed = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = Math.floor(j / 5), jy = j % 5, off = (c % 2) * 3; let t = 4 + (jy === 0 ? 1 : jy === 4 ? -1 : 0) + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + ((i + off) % 7 === 0 ? -1 : 0); img.px(x + i, y + 4 + j, idx(ST, t)); }
  for (let i = -1; i < w + 1; i++) { img.px(x + i, y + 1, idx(ST, i > w - 3 ? 6 : 5)); img.px(x + i, y + 2, idx(ST, 4)); img.px(x + i, y + 3, idx(ST, 2)); } for (let i = 0; i < w; i++) img.px(x + i, y, idx(ST, 6));
  for (let k = 0; k < 2; k++) { const px = x + 2 + k * (w - 8), pw = 5; for (let j = 0; j < 5; j++) for (let i = 0; i < pw; i++) img.px(px + i, y - 5 + j, idx(EA, 4 + (i > 2 ? 1 : i < 1 ? -1 : 0) - (j === 4 ? 1 : 0))); for (let i = -1; i <= pw; i++) img.px(px + i, y - 6, idx(EA, i > 2 ? 5 : 4)); } }
// town ashlar in courses of ch px: block lengths 12..22, lit top edge, dark joints, a slight tone per block; optional lichen
export function blocks(img, x, y, w, h, o = {}) { const ch = o.ch ?? 10, b = o.b ?? 4, seed = o.seed ?? 1;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * 14);
    while (xx < w) { const ww = 12 + Math.floor(hash(c + xx, seed, 4) * 10), tone = b + (hash(xx, c, seed) > 0.72 ? 1 : hash(xx, c, seed) < 0.22 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone; if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === ww - 1) t = tone - 1; img.px(x + X, y + yy + j, idx(o.R || ST, t)); }
      xx += ww; } }
  if (o.lichen) for (let k = 0; k < o.lichen; k++) { const cx = x + hash(k, seed, 11) * w, cy0 = y + hash(k, seed, 12) * h; ell(img, cx, cy0, 3 + hash(k, 3, 3) * 3, 2, (X, Y) => { if (img.a(X, Y) && Y % 2 === 0) img.px(X, Y, GR[2]); }); }
  return img; }
// a corbel / bracket: a stepped block under a jetty or hood, lit upper right
export function corbel(img, x, y, w, h) { for (let j = 0; j < h; j++) { const ww = Math.max(2, Math.round(w * (1 - j / (h + 1)))); for (let i = 0; i < ww; i++) img.px(x + i, y + j, idx(WD, 3 + (j === 0 ? 1 : 0) + (i === ww - 1 ? 1 : 0) - (i === 0 ? 1 : 0))); } }
// a hanging sign board with a bell, on its own chains (the sign is painted, lit by the moon)
export function bellBoard(img, x, y, w, h, o = {}) { slab(img, x, y, w, h, WD, 2, { hi: 1 }); for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) img.px(x + i, y + j, idx(o.field || GL, j < 5 ? 3 : 2 + (i > w - 6 ? 1 : 0)));
  const bw = Math.round(w * 0.42), bh = Math.round(h * 0.55); bell(img, x + (w >> 1), y + Math.round(h * 0.2), bw, bh, BZ, 5); for (let i = 0; i < 4; i++) img.px(x + (w >> 1) - 1 + i, y + Math.round(h * 0.2) + bh, BZ[3]); }
export const lantA = lantern;
export { ell };
