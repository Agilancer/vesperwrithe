// Cinder Quarter prop kit (scenery and large). The look: soot-black CLINKER brick in even courses with ash-grey mortar and a few vitrified blisters,
// cast slag blocks, charred beams and surviving oak, ribbed cast iron and rusted wrought iron, ash and coal. One light, upper right, cold and smoke-dimmed
// (moon rim on right edges and tops only, ST 3 to 4). Heat is never baked: furnace mouths are dark red-brown inside and the piece returns `flames` points.
// Master ramps only (ENV), stains and chips in runs of 2 to 4 px, never single-pixel noise.
import { Img, Shape, outline, idx, hash, cylTone, E, block } from '../deco/_brush.mjs';
export { Img, Shape, idx, hash, cylTone, E };
export const DP = E.deep, EA = E.earth, BK = E.bark, I = E.iron, WD = E.wood, ST = E.stone, CL = E.cloud, HL = E.hall, WT = E.water, MS = E.mist,
  FL = E.flame, CP = E.carpet, SK = E.sky, BZ = E.bronze;
export const OL = DP[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// a prop: fn(img) paints (leave 1 px free at left, right and top for the outline) and may return a list of flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const item = (k, title, at, paint, layer) => ({ k, title, at, paint, ...(layer ? { layer } : {}) });
// a wall item that must hang with its lowest edge `foot` px over the floor (the default mount is 48): the baker crops transparent rows, so the anchor
// carries the lift. anchor = [centre x, h + (foot - 48)]
export function lifted(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
export const box = (img, x, y, w, h, R, b, o = {}) => block(img, x, y, w, h, R, b, o);
export function cylV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0) t += 1; if (j === h - 1) t -= 1; if (o.grain && H(i, (j + (o.seed ?? 0)) >> 3, 4) > 0.84) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
export function cylH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.75 ? 0 : v < 0.92 ? -1 : -2); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain && H(i >> 3, j, 6) > 0.85 ? -1 : 0))); } return img; }
// a flat iron bar: lit on top (horizontal) or on its right (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }
// a straight rod between two points, w thick, lit on its upper right
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) img.px(flat ? x : x + i, flat ? y + i : y, idx(R, b + (i === 0 && w > 1 ? 1 : i === w - 1 && w > 1 ? -1 : 0) * (flat ? 1 : -1))); } }
export const rim = (img, x, y, w, h, top = true, right = true) => { if (top) for (let i = 0; i < w; i++) img.px(x + i, y, ST[4]); if (right) for (let j = top ? 1 : 0; j < h; j++) img.px(x + w - 1, y + j, ST[3]); };
// ---------------------------------------------------------------- clinker brick
// soot-black clinker brick: courses ch tall, bricks bw wide in running bond, three close earth values, ash-grey mortar, the odd vitrified blister
export function bricks(img, x, y, w, h, o = {}) { const ch = o.ch ?? 7, bw = o.bw ?? 15, seed = o.seed ?? 1, R = o.R || EA, b = o.b ?? 2, M = o.M || BK, mb = o.mb ?? 3;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy), off = (r % 2) * (bw >> 1) + Math.floor(H(r, seed, 1) * 3);
    for (let k = -1, xx = x - off; xx < x + w; k++, xx += bw) { const hh = H(k, r, seed), t0 = b + (hh < 0.3 ? -1 : hh > 0.72 ? 1 : 0);
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue;
        let c; if (j === rh - 1 && rh === ch || i === 0) c = idx(M, mb + (i === 0 && j === 0 ? 0 : 0)); else { let t = t0; if (j === 0) t += 1; if (i === bw - 1) t -= 0; c = idx(R, t); } img.px(X, Y, c); }
      if (hh > 0.8 && o.blister !== false) { const bx = xx + 3 + Math.floor(H(k, r, seed + 5) * (bw - 8)), by = yy + 2; if (bx + 2 < x + w && bx > x && by + 2 < y + h) { img.px(bx, by, DP[4]); img.px(bx + 1, by, DP[3]); img.px(bx, by + 1, DP[3]); img.px(bx + 1, by + 1, DP[2]); img.px(bx + 2, by + 1, DP[3]); } } } }
  if (o.rim !== false) rim(img, x, y, w, h, o.top !== false, true); return img; }
// cast slag blocks: iron with glazed (deep violet) faces, courses ch tall, blocks bw wide
export function slagBlocks(img, x, y, w, h, o = {}) { const ch = o.ch ?? 10, bw = o.bw ?? 16, seed = o.seed ?? 1;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy), off = (r % 2) * (bw >> 1);
    for (let k = -1, xx = x - off; xx < x + w; k++, xx += bw) { const hh = H(k, r, seed), t0 = 2 + (hh < 0.3 ? -1 : hh > 0.7 ? 1 : 0), glaze = hh > 0.45;
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue;
        let c; if (j === rh - 1 || i === 0) c = BK[1]; else if (glaze && j > 1 && j < rh - 3 && i > 2 && i < bw - 3) c = DP[2 + (j < 4 && i > bw * 0.5 ? 2 : (i > bw * 0.6 ? 1 : 0))]; else c = idx(I, t0 + (j === 0 ? 1 : 0) - (i === 1 ? 1 : 0)); img.px(X, Y, c); } } }
  if (o.rim !== false) rim(img, x, y, w, h); return img; }
// charred planks, upright (vert) or laid (horizontal): burnt boards, black checks in runs of 3 to 5
export function charPlanks(img, x, y, w, h, o = {}) { const bw = o.bw ?? 7, seed = o.seed ?? 1, vert = o.vert !== false, R = o.R || BK, b = o.b ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, al = vert ? j : i, k = Math.floor(a / bw), p = a % bw; let t = b + (H(k, 3, seed) > 0.6 ? 1 : 0); if (p === bw - 1) t -= 1; else if (p === 0 && vert) t += 1; else if (p === 0) t += 1;
    const seg = Math.floor((al + H(k, 9, seed) * 40) / 5), q = H(k, seg, seed + 7); if (q > 0.86 && p > 0 && p < bw - 1) t -= 1; if (q < 0.1 && p > 1 && p < bw - 2) t += 1; img.px(x + i, y + j, idx(R, t)); }
  for (let k = 0; k * bw < (vert ? w : h); k++) { const n = 2 + Math.floor(H(k, 1, seed + 2) * 2); for (let c = 0; c < n; c++) { const pos = Math.floor(H(k, c, seed + 4) * ((vert ? h : w) - 7)), px = k * bw + 2 + Math.floor(H(k, c, seed + 6) * (bw - 5)), len = 3 + Math.floor(H(c, k, seed + 8) * 3);
      for (let s = 0; s < len; s++) { const X = vert ? x + px : x + pos + s, Y = vert ? y + pos + s : y + px; if (X < x + w && Y < y + h) img.px(X, Y, BK[0]); } } }
  if (o.rim !== false && vert) rim(img, x, y, w, h, true, true); return img; }
// surviving oak (cart beds, bench tops): E.wood, lit on top, grain runs
export function oak(img, x, y, w, h, b = 3, o = {}) { const bw = o.bw ?? 6, seed = o.seed ?? 1, vert = !!o.vert, R = o.R || WD;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, al = vert ? j : i, k = Math.floor(a / bw), p = a % bw; let t = b + (H(k, 3, seed) > 0.55 ? 0 : -1); if (p === bw - 1) t -= 2; else if (p === 0) t += 1; if (H(Math.floor(al / 6), k, seed + 2) > 0.86) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
// ribbed cast-iron plate: ribs every `sp`, lit on the right of each rib
export function ribbed(img, x, y, w, h, o = {}) { const sp = o.sp ?? 12, b = o.b ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = (i + (o.ph ?? 0)) % sp; let t = b; if (p === 0) t = b - 1; else if (p === 1) t = b + 1; else if (p === 2) t = b + 2; else if (p === 3) t = b + 1; else if (p === sp - 1) t = b - 1; if (j === 0) t += 1; img.px(x + i, y + j, idx(I, t)); }
  if (o.rim !== false) rim(img, x, y, w, h, true, true); }
// corrugated sheet iron, vertical corrugations sw wide
export function corrug(img, x, y, w, h, o = {}) { const sw = o.sw ?? 6, b = o.b ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = i % sw, t = [b - 1, b, b + 1, b + 2, b + 1, b][p % 6]; img.px(x + i, y + j, idx(I, t + (j === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); } }
// rust: runs of 2 to 3 px down a face (only over iron, drawn over existing pixels)
export function rust(img, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.55 ? 1 : 0), Y = y + j; if (img.a(X, Y)) img.px(X, Y, j % 5 === 4 ? EA[4] : (i === 0 ? WD[2] : EA[5])); } }
// soot: a darker streak (deep) over existing pixels
export function soot(img, x, y, w, h, c = DP[1]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (img.a(x + i, y + j) && H((x + i) >> 1, (y + j) >> 1, 77) > 0.42 + 0.3 * (j / h)) img.px(x + i, y + j, c); }
// a heap of lumps: Voronoi cells of size cs, profile prof(u) -> 0..1 height. R/b the ramp and base tone; o.glaze puts glazed lumps in deep violet; o.rimc moon tops
export function heap(img, x, yb, w, h, R, b, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 1, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.75));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bx = 0, by = 0, bh = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const cx = gx + a, cy = gy + c, ox = (cx + H(cx, cy, seed)) * cs, oy = (cy + H(cx, cy, seed + 1)) * cs, d = Math.hypot(px - ox, py - oy) / cs; if (d < d1) { d2 = d1; d1 = d; bx = ox; by = oy; bh = H(cx, cy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bx, by, bh }; };
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(i + 100, Y + 100), lx = (i + 100 - c.bx) / cs, ly = (Y + 100 - c.by) / cs; let tn = b + (c.bh < 0.28 ? -1 : c.bh > 0.72 ? 1 : 0);
      const lit = lx * 0.6 - ly * 0.8; if (lit > 0.4) tn += 1; else if (lit < -0.45) tn -= 1; if (c.d2 - c.d1 < 0.22) tn -= 1; if (j < 2) tn += (o.softTop ? 0 : 1);
      let col = idx(R, tn); if (o.glaze && c.bh > 0.8 && c.d1 < 0.55) col = DP[cl(2 + (lit > 0.3 ? 2 : lit > -0.2 ? 1 : 0), 0, 5)]; img.px(X, Y, col); } if (o.rimc && t > 2) img.px(x + i, yb - t, o.rimc); } }
// one ash-grey drift: a stepped curve, w wide, h tall at its peak, lit top a step lighter
export function drift(img, x, yb, w, h, o = {}) { const peak = o.peak ?? 0.4;
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, f = u < peak ? Math.sin((u / peak) * Math.PI / 2) : Math.cos(((u - peak) / (1 - peak)) * Math.PI / 2), t = Math.max(1, Math.round(h * Math.pow(f, 0.9) * 0.5) * 2 / 2 + (o.step ? 0 : 0));
    for (let j = 0; j < t; j++) { let tn = 3 + (j === 0 ? 1 : 0) + (i > w * 0.55 && j < 3 ? 0 : 0) - (j > t - 2 && t > 3 ? 1 : 0); if (((i >> 2) + (j >> 1)) % 7 === 0 && j > 1) tn -= 1; img.px(x + i, yb - t + j, idx(BK, tn)); } } }
// ---------------------------------------------------------------- vessels and containers
// a charred stave barrel, bulged, banded with rusty iron hoops (hoops = y offsets); R/b the stave ramp
export function barrel(img, cx, y, w, h, o = {}) { const R = o.R || BK, b = o.b ?? 2, hoops = o.hoops || [2, Math.round(h * 0.3), Math.round(h * 0.66), h - 4];
  for (let j = 0; j < h; j++) { const t = (j + 0.5) / h, hw = (w / 2) * (0.9 + 0.1 * Math.sin(t * Math.PI)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if ((x - x0) % 5 === 0 && x > x0 + 1 && x < x1 - 2) tn -= 1; if (j < 2) tn += 1; if (j === h - 1) tn -= 1; if (H(x >> 1, j >> 2, (o.seed ?? 0) + 3) > 0.88) tn -= 1; img.px(x, y + j, idx(R, tn)); } }
  for (const hy of hoops) for (let j = 0; j < 2; j++) { const t = (hy + j + 0.5) / h, hw = (w / 2) * (0.9 + 0.1 * Math.sin(t * Math.PI)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + hy + j, idx(I, 2 + (j === 0 ? 1 : 0) + cylTone(u) * 0.7)); } } }
// a plank crate: framed, with a diagonal brace
export function crate(img, x, y, w, h, o = {}) { const b = o.b ?? 3, R = o.R || WD; oak(img, x, y, w, h, b, { bw: o.bh ?? 5, seed: o.seed ?? 2, R });
  for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) { img.px(x + i, y + j, idx(R, b + (i === 2 ? 0 : -1) - (j === h - 1 ? 1 : 0))); img.px(x + w - 1 - i, y + j, idx(R, b + (i === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); }
  for (let i = 3; i < w - 3; i++) img.px(x + i, y, idx(R, b + 2)); const L = Math.min(w - 8, h - 4); for (let k = 0; k < L; k++) { const X = x + 4 + Math.round(k * (w - 8) / L), Y = y + h - 3 - Math.round(k * (h - 5) / L); img.px(X, Y, idx(R, b - 1)); img.px(X + 1, Y, idx(R, b + 1)); } }
// a sack slumped on the ground: tied neck, vertical folds. cx centre, yb foot
export function sack(img, cx, yb, w, h, R, b, o = {}) { const sh = new Shape(w + 4, h + 2), ox = Math.round(cx - (w + 4) / 2), oy = yb - h - 1;
  sh.poly([[2, h + 1], [0, h * 0.62], [w * 0.22, h * 0.28], [w * 0.36, h * 0.2], [w * 0.38, 1], [w * 0.62 + 4, 1], [w * 0.64 + 4, h * 0.2], [w * 0.78 + 4, h * 0.3], [w + 4, h * 0.62], [w + 2, h + 1]], 1);
  const m = (x, y) => sh.get(x, y) === 1;
  for (let y = 0; y < h + 2; y++) for (let x = 0; x < w + 4; x++) { if (!m(x, y)) continue; let u = 0; while (u < 3 && m(x, y - 1 - u)) u++; let r = 0; while (r < 3 && m(x + 1 + r, y)) r++; let l = 0; while (l < 3 && m(x - 1 - l, y)) l++; let d = 0; while (d < 2 && m(x, y + 1 + d)) d++;
    let t = b + 1 + (u < 1 ? 1 : 0) + (r < 1 ? 1 : 0) - (l < 1 ? 1 : 0) - (d < 1 ? 1 : 0); if (((x + (y >> 2)) % 7 === 3) && u > 2 && y > h * 0.4) t -= 1; img.px(ox + x, oy + y, idx(R, t)); }
  const ny = oy + Math.round(h * 0.26); for (let x = Math.round(cx - w * 0.14); x < Math.round(cx + w * 0.16); x++) img.px(x, ny, o.tie || BK[1]); }
// a spoked wheel side-on, solid iron tyre: r outer radius, n spokes
export function wheel(img, cx, cy, r, o = {}) { const rt = o.rt ?? 3, n = o.n ?? 8, R = o.R || WD, b = o.b ?? 2, hub = o.hub ?? Math.max(3, Math.round(r / 4)), lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
  if (!o.solid) { for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + 0.2, x1 = cx + Math.cos(a) * (r - rt), y1 = cy + Math.sin(a) * (r - rt); img.line(cx, cy, x1, y1, idx(R, b - 1)); img.line(cx + 1, cy, x1 + 1, y1, idx(R, b)); } }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = lit(x, y);
    if (d >= r - 1.4) img.px(x, y, I[cl(2 + (l > r * 0.4 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0), 0, 5)]);
    else if (d >= r - rt) img.px(x, y, o.solid ? idx(I, 2 + (l > 0 ? 1 : 0)) : idx(R, b + (l > r * 0.4 ? 1 : l < -r * 0.4 ? -1 : 0)));
    else if (o.solid && d > hub) img.px(x, y, idx(I, 2 + (l > r * 0.3 ? 1 : l < -r * 0.3 ? -1 : 0))); }
  for (let y = Math.floor(cy - hub); y <= Math.ceil(cy + hub); y++) for (let x = Math.floor(cx - hub); x <= Math.ceil(cx + hub); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > hub) continue; const l = lit(x, y); img.px(x, y, d < hub * 0.4 ? I[0] : I[cl(2 + (l > 0 ? 2 : 0), 0, 5)]); } }
// ---------------------------------------------------------------- chain, link by link (links 7 to 10 long on the big pieces)
export function link(img, cx, cy, face, s = 7, b = 3) { if (face) { const W = Math.max(3, Math.round(s * 0.5)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2); for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { if (!(j === 0 || j === s - 1 || i === 0 || i === W - 1)) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, I[cl(b + (j === 0 ? 1 : i === W - 1 ? 1 : i === 0 ? -1 : 0), 0, 5)]); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, I[b + 1]); img.px(Math.round(cx) - 1, y0 + j, I[b - 1]); } } }
export function chainDrop(img, x, y0, y1, o = {}) { const s = o.s ?? 7, sp = o.sp ?? s - 2; let k = 0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) link(img, x, y, k % 2 === 0, s, o.b ?? 3); }
// a hook hanging from (x, y): shank and a curl, 10 tall
export function hook(img, x, y, o = {}) { const b = o.b ?? 3; for (let j = 0; j < 5; j++) { img.px(x, y + j, I[b + 1]); img.px(x - 1, y + j, I[b - 1]); } img.px(x - 1, y + 5, I[b]); img.px(x - 2, y + 6, I[b]); img.px(x - 3, y + 6, I[b]); img.px(x - 4, y + 5, I[b - 1]); img.px(x - 4, y + 4, I[b - 1]); img.px(x - 1, y + 6, I[b - 1]); }
// ---------------------------------------------------------------- fire gear
// a ribbed iron fire basket (cup of ribs between hoops, a ring foot): cx centre, y top of the rim; returns the flame point. w wide at the rim
export function basket(img, cx, y, w = 16, h = 14) { const bw = Math.round(w * 0.6);
  for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = (bw + (w - bw) * (1 - t)) / 2, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), rib = (x - x0) % 3 === 0; img.px(x, y + j, rib ? I[3 + (u > 0.5 ? 1 : 0)] : (j % 2 === 0 || true ? DP[1] : DP[2])); } }
  for (const hy of [0, Math.round(h * 0.5), h - 2]) { const t = hy / (h - 1), hw = (bw + (w - bw) * (1 - t)) / 2; for (let j = 0; j < (hy === 0 ? 2 : 1); j++) for (let x = Math.round(cx - hw) - (hy === 0 ? 1 : 0); x < Math.round(cx + hw) + (hy === 0 ? 1 : 0); x++) img.px(x, y + hy + j, I[hy === 0 ? (j === 0 ? 5 : 3) : (x > cx ? 4 : 2)]); }
  for (let i = -2; i <= 2; i++) img.px(cx + i, y + h, I[i > 0 ? 4 : 2]);
  for (let i = -3; i <= 3; i += 3) { img.px(cx + i, y - 1, EA[1]); img.px(cx + i + 1, y - 1, CP[0]); img.px(cx + i, y - 2, EA[0]); }   // dull coals above the rim
  return [cx, y - 3]; }
// a caged lantern body: iron cap, four ribs, a base plate, a dim wick glow inside; cx centre, y top. returns the flame point
export function cage(img, cx, y, w = 10, h = 16) { const x0 = cx - (w >> 1), x1 = x0 + w - 1;
  for (let j = 0; j < 4; j++) for (let x = x0 + 3 - Math.min(3, j); x <= x1 - 3 + Math.min(3, j); x++) img.px(x, y + j, I[j === 0 ? 5 : x > cx ? 4 : 3]); img.px(cx, y - 1, I[4]); img.px(cx, y - 2, I[3]); img.px(cx - 1, y - 1, I[2]);
  for (let x = x0; x <= x1; x++) img.px(x, y + 4, I[x > cx ? 4 : 2]);
  for (let j = y + 5; j < y + h - 3; j++) for (let x = x0; x <= x1; x++) { const rib = x === x0 || x === x1 || x === cx - 1 || x === cx + 1 && w > 8; img.px(x, j, rib ? I[x >= cx ? 4 : 2] : (Math.abs(x - cx) < 2 && j > y + 8 && j < y + h - 6 ? CP[1] : EA[0])); }
  for (let x = x0; x <= x1; x++) { img.px(x, y + h - 3, I[x > cx ? 4 : 2]); img.px(x, y + h - 2, I[1]); }
  return [cx, y + Math.round(h / 2)]; }
// a clay crucible: tapered pot, a rim, w wide, h tall; yb foot. clay = the hall ramp, smoked
export function crucible(img, cx, yb, w = 12, h = 15, o = {}) { const b = o.b ?? 3;
  for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = (w / 2) * (0.62 + 0.38 * Math.sin(Math.min(1, t * 1.6) * Math.PI / 2) * (t > 0.85 ? 0.85 : 1)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if (j > h - 3) tn -= 1; if (j === 1) tn += 1; img.px(x, yb - h + j, idx(HL, tn)); } }
  for (let x = Math.round(cx - w / 2) - 1; x < Math.round(cx + w / 2) + 1; x++) { img.px(x, yb - h, HL[x > cx ? 5 : 3]); img.px(x, yb - h + 1, HL[x > cx ? 4 : 2]); }
  for (let i = -Math.round(w / 2) + 3; i < w / 2 - 3; i++) img.px(cx + i, yb - h - 1, EA[0]);
  if (o.crack) { for (let j = 0; j < 4; j++) img.px(cx + 1 + (j >> 1), yb - h + 4 + j, HL[1]); } }
// tongs hanging by their reins from (x, y): two arms crossing at a rivet, jaws at the foot; len long
export function tongs(img, x, y, len = 26, o = {}) { const piv = y + Math.round(len * 0.42);
  for (let j = 0; j < len; j++) { const t = j - (piv - y), a = j < piv - y ? 2 : 1 + Math.min(3, Math.floor((j - (piv - y)) / 5)); const sp = j < piv - y ? Math.round(2 - (j / (piv - y)) * 1) + 0 : Math.max(0, 2 - Math.floor(t / 6)); void a;
    if (j < piv - y) { img.px(x - 2 + Math.floor(j * 2 / (piv - y)), y + j, I[3]); img.px(x + 1 - Math.floor(j * 2 / (piv - y)) + 1, y + j, I[4]); } else { const d = Math.floor((j - (piv - y)) / 4); img.px(x - d, y + j, I[3]); img.px(x + d + 1, y + j, I[4]); } }
  img.px(x, piv, I[5]); img.px(x + 1, piv, I[5]); }
// a long-handled ladle: a pole of length len from (x, y) going down, a bowl at the foot (bowl on the lit side)
export function ladle(img, x, y, len, o = {}) { for (let j = 0; j < len; j++) { img.px(x, y + j, WD[3]); img.px(x + 1, y + j, WD[4]); }
  // the bowl hangs off the foot of the handle toward the right: a round cup, lit rim, dark inside, rounded belly
  for (let j = 0; j < 7; j++) { const hw = j === 0 ? 5 : Math.sqrt(Math.max(0, 1 - (j / 7) ** 2)) * 5.4, x0 = Math.round(x + 4 - hw), x1 = Math.round(x + 4 + hw + 1); for (let i = x0; i < x1; i++) { const u = (i - x0) / Math.max(1, x1 - x0 - 1); img.px(i, y + len + j, j === 0 ? I[5] : j === 1 ? DP[2] : I[cl(2 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) - (j > 4 ? 1 : 0), 0, 5)]); } } }
// water in a vessel: level rows at y with a dull sheen run
export function water(img, x, y, w, h = 3, seed = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, WT[j === 0 ? 2 : 1]); for (let s = 0; s < w - 8; s += 14) { const sx = x + 3 + s + Math.floor(H(s, 1, seed) * 5); for (let i = 0; i < 5; i++) img.px(sx + i, y, MS[i === 2 ? 2 : 1]); img.px(sx + 1, y + 1, WT[2]); } }
// a small stacked clinker brick pile: n bricks per row
export function brickPile(img, x, yb, w, rows, seed = 1) { for (let r = 0; r < rows; r++) { const off = (r % 2) * 3, y = yb - (r + 1) * 4; for (let xx = x + off; xx + 8 <= x + w; xx += 9) { const hh = H(xx, r, seed); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(xx + i, y + j, EA[cl(2 + (hh > 0.6 ? 1 : hh < 0.3 ? -1 : 0) + (j === 0 ? 1 : 0) - (i === 0 ? 0 : 0), 0, 5)]); for (let j = 0; j < 4; j++) img.px(xx + 8, y + j, BK[2]); } } }

// step the tone of every opaque pixel in a rect down (d > 0) or up (d < 0) its own ramp: a hard band of smoke or of moon, never noise
const RAMPS = [EA, BK, I, WD, DP, ST, HL, CP], LOOK = new Map(); for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function shade(img, x, y, w, h, d = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!img.a(x + i, y + j)) continue; const e = LOOK.get(img.get(x + i, y + j)); if (e) img.px(x + i, y + j, idx(e[0], e[1] - d)); } }
