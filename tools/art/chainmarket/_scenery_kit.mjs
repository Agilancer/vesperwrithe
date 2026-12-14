// Chainmarket prop kit (scenery and large). The look: warm-grey dressed limestone (stone and hall ramps alternated by course), dark counting-house
// oak, dull iron, DULL brass (bronze, never gold), canvas in dull dyes with scalloped valances. One light, upper right: tops +, east faces +,
// west faces and feet -. Chains are drawn link by link. Master ramps only, no lone-pixel noise (stains and chips in runs of 2 to 4).
import { Img, Shape, render, outline, chainV, chainS, cord, block, idx, hash, cylTone, flame, E, up, dn } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, chainV, chainS, cord, block, idx, hash, cylTone, flame, E, up, dn };
export const ST = E.stone, HL = E.hall, DP = E.deep, I = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, CP = E.carpet, SK = E.sky, GR = E.grass, LF = E.leaf,
  FL = E.flame, GO = E.gold, WX = E.wax, MS = E.mist, BZ = E.bronze, VG = E.verdigris, MO = E.moon, CL = E.cloud, WT = E.water, GL = E.glass;
export const OL = ST[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// warm-grey limestone: k picks the stone ramp (cold) or the hall ramp (warm); alternate courses and blocks mix them
// the warm limestone ramp: taupe from the bark ramp, lit with the wax ramp's grey; alternated with the cold stone ramp so the wall reads warm grey
export const WR = [ST[0], ST[1], BK[2], BK[3], BK[4], WX[0], WX[0], WX[1]];
export const LM = (t, k = 0) => ST[cl(Math.round(t), 0, 7)];   // one limestone family: the cold stone ramp, three close values per wall
export const done = (img, o) => outline(img, OL, o);
// a prop: paint fn(img) -> optional flame list; { img, flames } when it returns an array
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); done(img, o); return Array.isArray(r) ? { img, flames: r } : img; }
// a wall prop lifted by transparent padding so that its visible foot stands `pad` px above the default mount (48 over the floor)
export function mkWall(w, h, pad, fn, o) { const a = new Img(w, h); const r = fn(a); done(a, o); const img = new Img(w, h + pad); img.blit(a, 0, 0); return Array.isArray(r) ? { img, flames: r } : img; }
export const item = (k, title, at, paint, layer) => ({ k, title, at, paint, ...(layer ? { layer } : {}) });

// ---------------------------------------------------------------- primitives
// lit box: top +hi, east +1, west -1, foot -1
export const box = (img, x, y, w, h, R, b, o = {}) => block(img, x, y, w, h, R, b, o);
// upright cylinder (post, drum, keg), banded across its width
export function cylV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0) t += 1; if (j === h - 1) t -= 1; if (o.grain && H(i, (j + (o.seed ?? 0)) >> 3, 4) > 0.84) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// horizontal cylinder (beam, rail, log), banded across its height
export function cylH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.75 ? 0 : v < 0.92 ? -1 : -2); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain && H(i >> 3, j, 5) > 0.88 ? -1 : 0))); } return img; }
// a thin iron bar (vertical when taller than wide)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a straight rod between two points, w wide, lit on its right
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1; for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, b + (w > 1 ? (i === w - 1 ? 1 : i === 0 ? -1 : 0) : 0))); } return img; }
// dressed limestone: courses ch tall, blocks bw.. wide, lit top arris, dark joints. o.pins puts 2x2 brass studs at block corners
export function lime(img, x, y, w, h, o = {}) { const ch = o.ch ?? 10, b = o.b ?? 4, seed = o.seed ?? 1, bw = o.bw ?? 22;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy); let xx = x - Math.floor(H(r, seed, 1) * bw);
    while (xx < x + w) { const w2 = bw + Math.floor(H(xx, r, seed) * 8), k = 0, base = b + (H(xx, r, seed + 3) > 0.78 ? 1 : H(xx, r, seed + 3) < 0.18 ? -1 : 0);
      for (let j = 0; j < rh; j++) for (let i = 0; i < w2; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue; let t = base; if (j === 0) t += 1; if (i === w2 - 1) t -= 2; else if (i === 0) t -= 1; if (j === rh - 1) t -= 2; img.px(X, Y, LM(t, k)); }
      if (o.pins && H(xx, r, seed + 11) > 0.45) { const px = xx + 3, py = yy + 3; for (const [a, c] of [[0, 0], [w2 - 7, 0]]) if (px + a >= x && px + a + 1 < x + w && py + 1 < y + h) for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) img.px(px + a + i, py + j, BZ[j === 0 && i === 1 ? 5 : j === 0 ? 4 : 3]); }
      xx += w2; } }
  return img; }
// the lit edge of a stone face: a moon rim down the right, on top rows
export function rim(img, x, y, w, h, top = true, right = true) { if (top) for (let i = 0; i < w; i++) { img.px(x + i, y, ST[6]); img.px(x + i, y + 1, ST[5]); } if (right) for (let j = 0; j < h; j++) img.px(x + w - 1, y + j, ST[5]); }
// dressed jambs and lintel round an opening (x, y, w, h = the opening); flat head; optional dark fill
export function frame(img, x, y, w, h, jw = 7, lh = 12, o = {}) { lime(img, x - jw, y - lh, jw, h + lh, { ch: 12, b: 4, seed: 3, bw: jw }); lime(img, x + w, y - lh, jw, h + lh, { ch: 12, b: 4, seed: 4, bw: jw }); lime(img, x - jw, y - lh, w + jw * 2, lh, { ch: lh, b: 5, seed: 5, bw: 26 });
  for (let i = x - jw; i < x + w + jw; i++) { img.px(i, y - lh, ST[6]); img.px(i, y - lh + 1, ST[5]); } for (let j = y - lh; j < y + h; j++) { img.px(x + w + jw - 1, j, ST[5]); }
  if (o.dark !== false) mouth(img, x, y, w, h); }
// a dark opening: lit east face of the left reveal, shadowed west face of the right, a dark head
export function mouth(img, x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = DP[1]; if (i < 2) c = DP[3]; else if (i < 4) c = DP[2]; else if (i >= w - 3) c = DP[0]; if (j < 3) c = DP[0]; else if (j < 6 && i > 3) c = DP[0]; img.px(x + i, y + j, c); } }
// dark counting-house oak boards, vertical (o.vert) or horizontal planks
export function oak(img, x, y, w, h, b = 3, o = {}) { const bw = o.bw ?? 6, seed = o.seed ?? 1, R = o.R || WD;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = o.vert ? i : j, al = o.vert ? j : i, k = Math.floor(a / bw), p = a % bw; let t = b + (H(k, 3, seed) > 0.55 ? 0 : -1); if (p === bw - 1) t -= 2; else if (p === 0) t += 1; if (H(Math.floor((al + H(k, 9, seed) * 11) / 9), k, seed + 2) > 0.84) t -= 1; if (!o.vert && i === w - 1) t += 1; if (o.vert && j === 0) t += 1; img.px(x + i, y + j, idx(R, t)); } return img; }
export const planksH = (img, x, y, w, h, o = {}) => oak(img, x, y, w, h, o.b ?? 3, { bw: o.bh ?? 5, seed: o.seed, R: o.R });
export const boards = (img, x, y, w, h, o = {}) => oak(img, x, y, w, h, o.b ?? 3, { bw: o.bw ?? 6, vert: true, seed: o.seed, R: o.R });
// a blob lit from the upper right (sacks, loaves, bales): ellipse with banded tone
export function blob(img, cx, cy, rx, ry, R, b, o = {}) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.8; img.px(x, y, idx(R, b + (l > 0.55 ? 2 : l > 0.15 ? 1 : l > -0.35 ? 0 : -1))); } return img; }
// a stave barrel, bulged, banded, iron hoops (o.hoops = y offsets); chalk mark optional
export function barrelP(img, cx, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, hoops = o.hoops || [3, Math.round(h * 0.32), Math.round(h * 0.64), h - 5];
  for (let j = 0; j < h; j++) { const t = (j + 0.5) / h, hw = (w / 2) * (0.88 + 0.12 * Math.sin(t * Math.PI)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if ((x - x0) % 6 === 0 && x > x0 + 1 && x < x1 - 2) tn -= 1; if (j < 2) tn += 1; if (j === h - 1) tn -= 1; img.px(x, y + j, idx(R, tn)); } }
  for (const hy of hoops) for (let j = 0; j < 2; j++) { const t = (hy + j + 0.5) / h, hw = (w / 2) * (0.88 + 0.12 * Math.sin(t * Math.PI)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + hy + j, idx(I, 2 + (j === 0 ? 1 : 0) + (u > 0.62 ? 1 : u < 0.2 ? -1 : 0))); } }
  return img; }
// a crate of boards: framed, with a diagonal brace
export function crateP(img, x, y, w, h, o = {}) { const b = o.b ?? 3; oak(img, x, y, w, h, b, { bw: o.bh ?? 5, seed: o.seed ?? 2 });
  for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) { img.px(x + i, y + j, idx(WD, b + (i === 2 ? 0 : -1) - (j === h - 1 ? 1 : 0))); img.px(x + w - 1 - i, y + j, idx(WD, b + (i === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); }
  for (let i = 3; i < w - 3; i++) img.px(x + i, y, idx(WD, b + 2));
  const L = Math.min(w - 8, h - 4); for (let k = 0; k < L; k++) { const X = x + 4 + Math.round(k * (w - 8) / L), Y = y + h - 3 - Math.round(k * (h - 5) / L); img.px(X, Y, idx(WD, b - 1)); img.px(X + 1, Y, idx(WD, b + 1)); }
  if (o.band) for (const bx of [x + 3, x + w - 6]) bar(img, bx, y, 3, h, 3); return img; }
// a sack: slumped lump, tied neck, folds (tone b of ramp R)
export function sackP(img, cx, yb, w, h, R = WX, b = 0, o = {}) { const sh = new Shape(w + 4, h + 2), ox = Math.round(cx - (w + 4) / 2), oy = yb - h - 1;
  sh.poly([[2, h + 1], [0, h * 0.62], [w * 0.22, h * 0.28], [w * 0.36, h * 0.2], [w * 0.38, 1], [w * 0.62 + 4, 1], [w * 0.64 + 4, h * 0.2], [w * 0.78 + 4, h * 0.3], [w + 4, h * 0.62], [w + 2, h + 1]], 1);
  const m = (x, y) => sh.get(x, y) === 1;
  for (let y = 0; y < h + 2; y++) for (let x = 0; x < w + 4; x++) { if (!m(x, y)) continue; let u = 0; while (u < 3 && m(x, y - 1 - u)) u++; let r = 0; while (r < 3 && m(x + 1 + r, y)) r++; let l = 0; while (l < 3 && m(x - 1 - l, y)) l++; let d = 0; while (d < 3 && m(x, y + 1 + d)) d++;
    let t = b + 1 + (u < 1 ? 1 : 0) + (r < 1 ? 1 : 0) - (l < 1 ? 1 : 0) - (d < 1 ? 1 : 0); if (((x + (y >> 2)) % 7 === 3) && u > 2 && y > h * 0.4) t -= 1; img.px(ox + x, oy + y, idx(R, t)); }
  const ny = oy + Math.round(h * 0.26); for (let x = Math.round(cx - w * 0.14); x < Math.round(cx + w * 0.16); x++) img.px(x, ny, BK[3]);
  return img; }
// ---------------------------------------------------------------- chain, link by link
// one link centred (cx, cy): face-on is an open ring, edge-on a bar; dir 'h' or 'v' is its long axis; s long
export function link(img, cx, cy, dir, face, s = 6, R = I, b = 3) {
  if (face) { const L = s, W = Math.max(3, Math.round(s * 0.62)), w = dir === 'h' ? L : W, h = dir === 'h' ? W : L, x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h / 2);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = j === 0 || j === h - 1 || i === 0 || i === w - 1; if (!e) continue; if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 ? 1 : i === w - 1 ? 1 : j === h - 1 ? -1 : 0))); } }
  else { const bw = dir === 'h' ? s - 1 : 2, bh = dir === 'h' ? 2 : s - 1, bx = Math.round(cx - bw / 2), by = Math.round(cy - bh / 2);
    for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) img.px(bx + i, by + j, idx(R, b + (dir === 'h' ? (j === 0 ? 1 : -1) : (i === 1 ? 1 : -1)))); } }
// a chain along a polyline of points, links alternating face-on and edge-on, spaced sp apart along it
export function chainPath(img, pts, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 1.5, R = o.R || I, b = o.b ?? 3; const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const tot = cum[cum.length - 1];
  for (let k = 0, d = 0; d <= tot + 0.01; k++, d += sp) { let i = 1; while (i < pts.length - 1 && cum[i] < d) i++; const a0 = pts[i - 1], a1 = pts[i], L = cum[i] - cum[i - 1] || 1, t = (d - cum[i - 1]) / L, x = a0[0] + (a1[0] - a0[0]) * t, y = a0[1] + (a1[1] - a0[1]) * t;
    const j0 = pts[Math.max(0, i - 2)], j1 = pts[Math.min(pts.length - 1, i + 1)], dx = j1[0] - j0[0], dy = j1[1] - j0[1]; link(img, x, y, Math.abs(dx) >= Math.abs(dy) * 1.2 ? 'h' : 'v', (k + (o.k0 ?? 0)) % 2 === 0, s, R, b); } }
// a hanging curve from (x0, y0) to (x1, y1) sagging sag below the straight line: polyline points
export function sagPts(x0, y0, x1, y1, sag, n = 24) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)]); } return p; }
export const chainSag = (img, x0, y0, x1, y1, sag, o) => chainPath(img, sagPts(x0, y0, x1, y1, sag), o);
export const chainDrop = (img, x, y0, y1, o = {}) => chainPath(img, [[x, y0], [x, y1]], o);
// ---------------------------------------------------------------- brass and iron goods
// a padlock: brass body 6 x 6, iron shackle above; (x, y) is its top-left; w body width (6 or 8)
export function padlock(img, x, y, w = 6) { const sh = w - 2, sx = x + 1; for (let j = 0; j < 4; j++) for (let i = 0; i < sh; i++) { const e = j === 0 || i === 0 || i === sh - 1; if (e && !(j === 0 && (i === 0 || i === sh - 1))) img.px(sx + i, y + j, I[j === 0 ? 5 : i === sh - 1 ? 4 : 3]); }
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + 4 + j, BZ[j === 0 ? 5 : i === w - 1 ? 4 : j === w - 1 ? 2 : i === 0 ? 2 : 3]);
  img.px(x + (w >> 1), y + 6, DP[0]); img.px(x + (w >> 1), y + 7, DP[0]); if (w > 6) { img.px(x + (w >> 1) - 1, y + 6, DP[0]); img.px(x + (w >> 1) - 1, y + 7, DP[0]); } return img; }
// a hasp plate with a staple
export function hasp(img, x, y, w = 10, h = 4) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, I[j === 0 ? 4 : i === w - 1 ? 4 : j === h - 1 ? 2 : 3]); img.px(x + 1, y + 1, I[1]); img.px(x + w - 2, y + 1, I[1]); }
// verdigris streak on brass: runs of 2 to 3 px
export function verd(img, x, y, len) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.6 ? 1 : 0); if (img.a(X, y + j)) { img.px(X, y + j, VG[j % 4 === 3 ? 1 : 2]); if (img.a(X + 1, y + j) && j % 3 !== 2) img.px(X + 1, y + j, VG[1]); } } }
// rust streak on iron
export function rust(img, x, y, len) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.55 ? 1 : 0); if (img.a(X, y + j)) { img.px(X, y + j, EA[j % 5 === 4 ? 3 : 4]); if (j % 3 !== 2 && img.a(X + 1, y + j)) img.px(X + 1, y + j, EA[3]); } } }
// an iron weight: a truncated cone with a ring handle; (cx, yb) foot centre, bw base width, bh body height
export function weight(img, cx, yb, bw, bh, R = I, b = 3) { const top = Math.max(3, Math.round(bw * 0.62));
  for (let j = 0; j < bh; j++) { const t = j / (bh - 1), w = Math.round(top + (bw - top) * t), x0 = Math.round(cx - w / 2); for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; img.px(x0 + i, yb - bh + j, idx(R, b + (u > 0.66 ? 1 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === bh - 1 ? 1 : 0))); } }
  const hw = Math.max(3, Math.round(top * 0.7)); for (let i = 0; i < hw; i++) { img.px(Math.round(cx - hw / 2) + i, yb - bh - 2, idx(R, b + 1)); } img.px(Math.round(cx - hw / 2), yb - bh - 1, idx(R, b - 1)); img.px(Math.round(cx - hw / 2) + hw - 1, yb - bh - 1, idx(R, b)); }
// a brass pan (dish) seen from the side: a shallow bowl, w wide, lit on its right; (cx, y) is its top
export function pan(img, cx, y, w, d = 3) { for (let j = 0; j < d; j++) { const hw = (w / 2) * (1 - 0.55 * (j / d) * (j / d)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + j, BZ[j === 0 ? (u > 0.55 ? 6 : 5) : j === d - 1 ? 2 : u > 0.65 ? 5 : u < 0.2 ? 2 : 4]); } } }
// a brass beam balance: beam over a pivot at (cx, cy), half-length hl, pans hung from cords by `drop` below the beam ends
export function balance(img, cx, cy, hl, drop, o = {}) { const t = o.tilt ?? 0;
  for (let x = -hl; x <= hl; x++) { img.px(cx + x, cy + Math.round(t * x / hl), BZ[x > 0 ? 5 : 3]); img.px(cx + x, cy + 1 + Math.round(t * x / hl), BZ[x > 0 ? 4 : 2]); }
  for (let j = 0; j < 3; j++) img.px(cx, cy - 1 - j, BZ[4]); img.px(cx, cy - 4, BZ[6]); img.px(cx + 1, cy - 3, BZ[5]);
  for (const s of [-1, 1]) { const ex = cx + s * hl, ey = cy + 1 + Math.round(t * s), pw = o.pw ?? 9; rod(img, ex, ey, ex - Math.round(pw / 2.5), ey + drop, I, 3, 1); rod(img, ex, ey, ex + Math.round(pw / 2.5), ey + drop, I, 3, 1); pan(img, ex, ey + drop, pw, 3); } }
// a tin-and-brass lantern body (hooded: a tin cap); returns the flame point. cx centre, y top, w wide
export function lamp(img, cx, y, w = 9, h = 15, o = {}) { const x0 = cx - (w >> 1), x1 = x0 + w - 1, g0 = y + 5, g1 = y + h - 4;
  for (let j = 0; j < 4; j++) for (let x = x0 + (3 - j > 2 ? 2 : 3 - j); x <= x1 - (3 - j > 2 ? 2 : 3 - j); x++) img.px(x, y + j, BZ[j === 0 ? 6 : x > cx ? 5 : 3]); img.px(cx, y - 1, BZ[4]); img.px(cx, y - 2, BZ[3]);
  for (let x = x0; x <= x1; x++) img.px(x, y + 4, BZ[x > cx ? 4 : 2]);
  for (let j = g0; j <= g1; j++) for (let x = x0; x <= x1; x++) { if (x === x0 || x === x1) { img.px(x, j, BZ[x === x1 ? 4 : 2]); continue; } const d = Math.abs(x - cx) * 0.9 + Math.abs(j - (g0 + g1) / 2) * 0.55; img.px(x, j, o.dim ? FL[d < 1.6 ? 2 : 1] : GO[d < 1.3 ? 3 : d < 2.8 ? 2 : 1]); }
  for (let x = x0; x <= x1; x++) { img.px(x, g1 + 1, BZ[x > cx ? 4 : 2]); img.px(x, g1 + 2, BZ[1]); }
  return [cx, Math.round((g0 + g1) / 2)]; }
// a hooded lamp: a tin hood over the flame, open below; returns the flame point
export function hooded(img, cx, y, w = 12) { const x0 = cx - (w >> 1);
  for (let j = 0; j < 6; j++) { const hw = Math.round((w / 2) * (0.45 + 0.55 * (j / 5))), a = cx - hw, c = cx + hw; for (let x = a; x < c; x++) img.px(x, y + j, I[j === 0 ? 5 : x >= c - 2 ? 4 : x < a + 2 ? 2 : 3]); }
  for (let x = x0; x < x0 + w; x++) img.px(x, y + 6, I[x > cx ? 4 : 2]);
  for (let j = 7; j < 11; j++) for (let x = x0 + 2; x < x0 + w - 2; x++) { const d = Math.abs(x - cx) + (j - 8) * 0.8; img.px(x, y + j, d < 1.5 ? FL[3] : d < 3 ? FL[2] : FL[1]); }
  for (let x = x0 + 1; x < x0 + w - 1; x++) img.px(x, y + 11, I[x > cx ? 4 : 2]);
  return [cx, y + 8]; }
// canvas in a dull dye: stripes `sw` wide alternating two dyes, fold shading, a lit top; scalloped valance of `sc` px when o.sc
export function canvas(img, x, y, w, h, A, ab, B, bb, o = {}) { const sw = o.sw ?? 6, sc = o.sc ?? 0, per = o.per ?? 9;
  for (let i = 0; i < w; i++) { const s = Math.floor((i + (o.ph ?? 0)) / sw) % 2, R = s ? B : A, b0 = s ? bb : ab, f = (i + (o.ph ?? 0)) % per, ft = f < 2 ? 1 : f < 5 ? 0 : -1;
    const cut = sc ? Math.round(sc * (0.5 + 0.5 * Math.cos(((i % (sc * 2 + 2)) / (sc * 2 + 2)) * Math.PI * 2 + Math.PI))) : 0, hh = h - sc + cut;
    for (let j = 0; j < hh; j++) { let t = b0 + ft + (j === 0 ? 1 : 0); if (sc && j >= hh - 2) t -= 1; if (i === w - 1) t += 0; img.px(x + i, y + j, idx(R, t)); } } }
// flagstone strip under a floor prop: used by the large pieces
export function flags(img, x, y, w, h = 5, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 3 - (j === h - 1 ? 1 : 0) + (j === 0 ? 1 : 0); if ((i + (o.ph ?? 12)) % 28 === 0) t = 1; if (j === 2 && (i + (o.ph ?? 12)) % 40 > 8 && (i + (o.ph ?? 12)) % 40 < 11) t = 2; img.px(x + i, y + j, LM(t, 1 + (((i + 12) / 28) | 0))); } }
// chalk bars: price strokes as short light runs in rows (x, y, w, rows)
export function chalk(img, x, y, w, rows, seed = 1, c = WX[1]) { for (let r = 0; r < rows; r++) { let xx = x + 1 + Math.floor(H(r, seed, 2) * 3); while (xx < x + w - 3) { const l = 2 + Math.floor(H(xx, r, seed) * 4); for (let i = 0; i < l && xx + i < x + w - 1; i++) img.px(xx + i, y + r * 3, c); xx += l + 2 + Math.floor(H(xx, r, seed + 1) * 3); } } }
// a stone mounting step or kerb: lit top, shaded foot
export const slab = (img, x, y, w, h, b = 4, k = 0) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 ? 2 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : 0) - (i === 0 ? 1 : 0); if (j === 0 && i === w - 1) t = b + 2; img.px(x + i, y + j, LM(t, k + (j > 0 ? 0 : 0))); } };
export const rows = (img, x, y, rs, pal) => { rs.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined && r[i] !== '.') img.px(x + i, y + j, c); } }); return img; };
// a spoked cart wheel side-on: oak felloe ring of thickness rt, iron tyre, n spokes, iron-banded hub; r outer radius
export function wheel(img, cx, cy, r, o = {}) { const rt = o.rt ?? 3, n = o.n ?? 8, R = o.R || WD, b = o.b ?? 3, hub = o.hub ?? Math.max(3, Math.round(r / 4.2));
  const lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - rt) continue; const l = lit(x, y); img.px(x, y, idx(R, b + (l > r * 0.5 ? 1 : l < -r * 0.5 ? -1 : 0))); }
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.2), x1 = cx + Math.cos(a) * (r - rt), y1 = cy + Math.sin(a) * (r - rt), top = Math.sin(a) < 0 && Math.cos(a) > -0.3; img.line(cx, cy, x1, y1, idx(R, b - 1 + (top ? 1 : 0))); if (r > 12) img.line(cx + 1, cy, x1 + 1, y1, idx(R, b - 1)); }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - 1.3) continue; const l = lit(x, y); img.px(x, y, I[cl(2 + (l > r * 0.4 ? 2 : l < -r * 0.4 ? -1 : 1), 0, 5)]); }
  for (let y = Math.floor(cy - hub); y <= Math.ceil(cy + hub); y++) for (let x = Math.floor(cx - hub); x <= Math.ceil(cx + hub); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > hub) continue; const l = lit(x, y); img.px(x, y, d < hub * 0.42 ? I[1] : idx(WD, 3 + (l > hub * 0.4 ? 1 : l < -hub * 0.4 ? -1 : 0))); }
  for (let a = 0; a < 16; a++) { const t = a / 16 * Math.PI * 2; img.px(Math.round(cx + Math.cos(t) * hub), Math.round(cy + Math.sin(t) * hub), I[Math.cos(t) - Math.sin(t) > 0.3 ? 4 : 2]); }
  return img; }

// a bale of cloth sewn in undyed canvas, corded with tarred rope; w x h at (x, y); a blue stencil mark
export function baleP(img, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const cut = (j < 2 && (i < 2 - j || i > w - 3 + j)) || (j > h - 3 && (i < j - (h - 3) || i > w - 1 - (j - (h - 3)))); if (cut) continue; const v = j < 2 ? 2 : j < h * 0.4 ? 1 : j < h - 3 ? 0 : -1; let t = v + (i > w - 4 ? 1 : i < 2 ? -1 : 0); if (((i + 3) % 13 < 2) && j > 3 && j < h - 3) t -= 1; img.px(x + i, y + j, WX[cl(t, 0, 2)]); }
  for (const cx of o.cx || [Math.round(w * 0.22), Math.round(w * 0.5), Math.round(w * 0.78)]) for (let j = 0; j < h; j++) if (img.a(x + cx, y + j)) { img.px(x + cx, y + j, BK[3]); img.px(x + cx + 1, y + j, BK[2]); }
  for (const cy of o.cy || [Math.round(h * 0.38), Math.round(h * 0.78)]) for (let i = 0; i < w; i++) if (img.a(x + i, y + cy)) { img.px(x + i, y + cy, BK[3]); img.px(x + i, y + cy + 1, BK[2]); }
  const mx = x + Math.round(w * 0.58), my = y + Math.round(h * 0.45); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) if (j === 0 || j === 2 || j === 4 || i === 0) img.px(mx + i, my + j, SK[4]); }

// a wall item whose visible foot must stand `pad` px above the default mount: the baker crops transparent rows, so the anchor carries the lift
export function padded(it, pad) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + pad] }; }
// a small relief device in bronze on a plate: scale, key, link or quill (about 12 x 9), centred (cx, cy)
export function device(img, cx, cy, kind) { const L = (x0, y0, x1, y1) => { img.line(cx + x0 + 1, cy + y0 + 1, cx + x1 + 1, cy + y1 + 1, BZ[1]); img.line(cx + x0, cy + y0, cx + x1, cy + y1, BZ[5]); };
  if (kind === 'scale') { L(-5, -1, 5, -1); L(0, -4, 0, 3); L(-5, -1, -6, 3); L(-5, -1, -4, 3); L(5, -1, 4, 3); L(5, -1, 6, 3); L(-6, 3, -3, 3); L(3, 3, 6, 3); L(-2, 3, 2, 3); }
  else if (kind === 'key') { L(-5, -2, -3, -2); L(-5, -2, -5, 0); L(-5, 0, -3, 0); L(-3, -2, -3, 0); L(-2, -1, 5, -1); L(4, -1, 4, 2); L(2, -1, 2, 1); }
  else if (kind === 'link') { L(-5, -2, -1, -2); L(-5, -2, -5, 1); L(-5, 1, -1, 1); L(-1, -2, -1, 1); L(-3, -1, 1, -1); L(-3, 2, 1, 2); L(1, -1, 1, 2); L(-3, -1, -3, 2); L(1, -1, 5, -1); L(5, -1, 5, 2); L(1, 2, 5, 2); }
  else { L(-4, 4, 4, -4); L(0, 0, -3, -1); L(1, -1, -2, -3); L(2, -2, -1, -4); L(-1, 1, -4, 1); } }
