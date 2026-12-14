// Gallowswood background-object kit: trees are painted as masks (the parallax kit's Shape) in full material, cabins, mills, bridges and
// stones directly in pixels. Flat side-on, light from the upper right, master ramps only. Units are px at Straker's scale (64 tall):
// doorway 72 x 42, ground storey 88..96, window 24 x 30 with its sill at 40, log courses 26, plank 14 x 7.
import { Img, rng } from '../px.mjs';
import { outline } from '../deco/_brush.mjs';
import { Shape, vn, hash, at, cl, E, Sk, Cd, Mi, Dp, Gr, Lf, Bk, Wd, Ea, St, Wt, Gl, Mo, Fl, Gd, Hl, Wx, Vd, Ir, clump, trunk, roots, limb, oak, snag, fir, birch, willow, stump, fallen, reeds } from './_parallax_kit.mjs';
export { Img, rng, Shape, vn, hash, at, cl, E, Sk, Cd, Mi, Dp, Gr, Lf, Bk, Wd, Ea, St, Wt, Gl, Mo, Fl, Gd, Hl, Wx, Vd, Ir, clump, trunk, roots, limb, oak, snag, fir, birch, willow, stump, fallen, reeds };

// ---- the ramps know their colours so a pixel can be lifted or sunk a step --------------------------------------------------------
const WH = new Map(); for (const R of [Sk, Cd, Mi, Dp, Gr, Lf, Bk, Wd, Ea, St, Wt, Gl, Mo, Fl, Gd, Hl, Wx, Vd, Ir]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const shade = (T, x0, y0, x1, y1, d = 1) => { for (let y = Math.max(0, y0 | 0); y < Math.min(T.h, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(T.w, x1 | 0); x++) { const c = T.d[y * T.w + x]; if (c >>> 24) T.d[y * T.w + x] = lit(c, d); } };

// ---- an object: paint on a canvas, crop to the bounds, add the dark edge. fn(T, W, H) draws; push to T.flames for lights ---------------
export function mk(W, H, fn) { const T = new Img(W, H); T.flames = []; fn(T, W, H); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, Lf[0]);
  const f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]); return f.length ? { img: c, flames: f } : c; }

// ---- palettes for masks --------------------------------------------------------------------------------------------------------------
export const BARK = { s: Bk[0], b: Bk[2], m: Bk[3], h: Bk[4], tex: 'bark' };
export const BARK2 = { s: Bk[1], b: Bk[3], m: Bk[4], h: St[4], tex: 'bark' };       // dead, silvered wood
export const LEAF = { s: Lf[1], b: Lf[2], m: Lf[3], h: Gr[3], tex: 'leaf' };
export const BIRCH = { s: Cd[3], b: Cd[4], m: Cd[4], h: Cd[5], tex: 'birch' };
export const CUTW = { s: Wd[1], b: Wd[2], m: Wd[3], h: Wd[4], tex: 'plain' };
export const ROCKP = { s: St[1], b: St[2], m: St[3], h: St[5], tex: 'plain' };
export const EARTH = { s: Ea[1], b: Ea[2], m: Ea[3], h: Ea[4], tex: 'plain' };
export const PALS = [null, LEAF, BARK, BIRCH, CUTW, ROCKP, EARTH];
// patches of moss on the upper faces of what is painted (kind 2 or 5 pixels with sky above them or a noisy cap)
export function moss(T, S, th = 0.5, kinds = [2, 5], seed = 6, rim = true) { for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { const k = S.m[y * S.w + x]; if (!kinds.includes(k)) continue; const top = !S.get(x, y - 1) || !S.get(x, y - 2) || !S.get(x, y - 3);
    if (top && vn(x, y, 8, seed) > th) T.px(x, y, !S.get(x, y - 1) ? Gr[3] : Gr[2]); else if (vn(x, y, 6, seed + 3) > th + 0.28 && S.get(x - 1, y) && S.get(x, y - 1)) T.px(x, y, Gr[1]); } }
export function lichen(T, S, th = 0.7, kinds = [5], seed = 4) { for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { if (!kinds.includes(S.m[y * S.w + x])) continue; if (vn(x, y, 6, seed) > th && S.get(x + 1, y) && S.get(x, y + 1)) T.px(x, y, x % 7 < 3 ? Vd[2] : Vd[1]); } }

// ---- ground: a rooted foot, litter and moss, 3 to 6 px clumps ------------------------------------------------------------------------
export function foot(T, x0, x1, yb, o = {}) { const sd = o.seed ?? 3, h = o.h ?? 6;
  for (let x = Math.round(x0); x < x1; x++) { const edge = Math.min(x - x0, x1 - x) / 10, top = yb - h + Math.round((1 - Math.min(1, edge)) * 4) + Math.round((vn(x, 0, 16, sd) - 0.5) * 3);
    for (let y = top; y < yb; y++) { const q = vn(x, y, 6, sd + 2), c = y === top ? (q > 0.5 ? Gr[3] : Gr[2]) : y < top + 2 ? (q > 0.55 ? Gr[2] : Ea[3]) : q > 0.7 ? Gr[1] : q < 0.25 ? Ea[1] : Ea[2]; if (!(T.get(x, y) >>> 24) || o.over) T.px(x, y, c); } } }
// small tufts of grass at the foot
export function tufts(T, x0, x1, yb, n = 8, sd = 2) { const R = rng(sd); for (let i = 0; i < n; i++) { const x = Math.round(x0 + R() * (x1 - x0)), h = 5 + Math.floor(R() * 6); for (let j = 0; j < h; j++) { T.px(x, yb - 4 - j, Gr[2 + (j > h * 0.6 ? 1 : 0)]); T.px(x + 1, yb - 4 - j + 2, Gr[2]); } } }

// ---- timber ---------------------------------------------------------------------------------------------------------------------------
// a wall of log courses ch tall, bottom yb; corner log ends stand out by pr on alternate courses and show as round ends on the rest
export function logWall(T, x0, yb, w, h, o = {}) { const ch = o.ch ?? 26, pr = o.pr ?? 7, sd = o.seed ?? 3, x1 = x0 + w, n = Math.ceil(h / ch);
  for (let c = 0; c < n; c++) { const y1 = yb - c * ch, y0 = Math.max(yb - h, y1 - ch), ext = c % 2 === 0 ? pr : 0, base = 2.2 + (hash(c, 1, sd) - 0.5) * 0.7;
    for (let y = y0; y < y1; y++) { const r = y - (y1 - ch), prof = r < 1 ? 0.2 : r < 3 ? 3.3 : r < 5 ? 2.9 : r < ch - 9 ? 2.35 : r < ch - 5 ? 1.7 : r < ch - 1 ? 1.1 : 0.2;
      for (let x = x0 - ext; x < x1 + ext; x++) { let t = prof + (base - 2.2);
        if (x >= x1 - 3) t += 0.7; else if (x < x0 + 3) t -= 0.5; if (ext && (x < x0 - ext + 2 || x >= x1 + ext - 2)) t -= 0.9; if (ext && ((x < x0 - ext + 3 || x >= x1 + ext - 3) && (r < 3 || r > ch - 5))) continue;
        if (r > 4 && r < ch - 6) { const g = hash(Math.floor((x + c * 17) / 8), Math.floor(r / 4), sd); if (g < 0.2) t -= 0.7; else if (g > 0.93) t += 0.6; }
        if ((r === 0 || r === ch - 1) && prof < 0.5) { T.px(x, y, hash(Math.floor(x / 5), c, sd + 1) < 0.45 ? Gr[1] : Ea[1]); continue; }
        T.px(x, y, at(Wd, t)); } }
    if (!ext) for (const ex of [x0, x1]) { const cy = y1 - ch / 2, rr = (ch - 4) / 2; for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > rr) continue; T.px(Math.round(ex + i), Math.round(cy + j), d > rr - 2 ? Wd[1] : d > rr * 0.55 ? (d % 3 < 1 ? Wd[3] : Wd[2]) : d > 2 ? Wd[3] : Wd[2]); } } } }
// vertical planks pw wide with dark gaps, grain clusters
export function plankWall(T, x0, y0, x1, y1, o = {}) { const pw = o.pw ?? 12, sd = o.seed ?? 5, b = o.b ?? 2.1;
  for (let x = x0; x < x1; x++) { const k = Math.floor((x - x0) / pw), lx = (x - x0) % pw, hv = hash(k, 1, sd); for (let y = y0; y < y1; y++) { let t = b + (hv < 0.3 ? -0.5 : hv > 0.75 ? 0.5 : 0);
    if (lx === 0) t = 0.4; else if (lx === 1) t = b + 0.9; else if (lx === pw - 1) t -= 0.6; else if (hash(Math.floor(x / 2), Math.floor((y + k * 9) / 6), sd) < 0.14) t -= 0.7; if (x >= x1 - 3) t += 0.5; if ((y - y0) % 52 === 0 && lx > 1) t -= 0.6; T.px(x, y, at(o.R ?? Wd, t)); } } }
// rubble masonry: courses of unequal blocks 12..20 wide, 8..12 tall; b the base tone of the stone ramp
export function stoneWork(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? St, b = o.b ?? 3, sd = o.seed ?? 6; let y = y1, r = 0;
  while (y > y0) { const h = 8 + Math.floor(hash(r, 1, sd) * 5), yt = Math.max(y0, y - h); let x = x0 - Math.floor(hash(r, 2, sd) * 9), k = 0;
    while (x < x1) { const w = 12 + Math.floor(hash(r, k + 3, sd) * 9), hv = hash(r, k + 40, sd);
      for (let yy = yt; yy < y; yy++) for (let xx = Math.max(x, x0); xx < Math.min(x + w, x1); xx++) { const ry = yy - yt, lx = xx - x; let t = b + (hv < 0.25 ? -0.7 : hv > 0.75 ? 0.7 : 0) + (vn(xx, yy, 8, sd) > 0.8 ? 0.4 : 0);
        if (ry === y - yt - 1 || lx === 0) t = b - 1.9; else if (ry === 0) t = b + 0.9; else if (lx === w - 1) t = b - 0.8; else if (ry === 1 && lx > 1) t += 0.3; if (xx >= x1 - 3 && t > b - 1.5) t += 0.5;
        if (o.moss && ry < 3 && vn(xx, yy, 6, sd + 5) > 0.62) { T.px(xx, yy, Gr[2]); continue; } T.px(xx, yy, at(R, t)); } x += w; k++; } y = yt; r++; } }
// a gable roof: triangle from the eave (yE) to the ridge, overhanging the wall by ov; kind turf | shingle | thatch | plank
export function roof(T, cx, yE, hw, rise, o = {}) { const k = o.kind ?? 'shingle', ov = o.ov ?? 12, sd = o.seed ?? 4, xl = cx - hw - ov, xr = cx + hw + ov, th = 7;
  for (let y = yE - rise; y < yE + th; y++) { const f = (y - (yE - rise)) / rise, half = Math.min(hw + ov, (hw + ov) * Math.min(1, f));
    for (let x = Math.floor(cx - half); x < Math.ceil(cx + half); x++) { const right = x >= cx, u = (x - cx) / (hw + ov); let c;
      if (y >= yE) { const e = y - yE; c = at(Wd, e === 0 ? 1.4 : e < th - 1 ? 0.8 : 0.3); if (x > xr - 4) c = at(Wd, 1.8); T.px(x, y, c); continue; }
      const row = Math.floor((yE - y) / 6), ry = (yE - y) % 6, off = row % 2 ? 4 : 0, sx = Math.floor((x + off + 100) / 8), lx = (x + off + 100) % 8, hv = hash(sx, row, sd), cool = right ? 0.55 : -0.35;
      if (k === 'shingle') { let t = 1.9 + cool + (hv < 0.25 ? -0.6 : hv > 0.8 ? 0.5 : 0); if (ry === 0) t -= 1.1; else if (ry === 5) t += 0.5; if (lx === 0) t -= 0.8; if (vn(x, y, 6, sd + 2) > 0.74 && ry > 2) c = Gr[1 + (right ? 1 : 0)]; else c = at(Wd, t); if (ry === 1 && c === Wd[0]) c = Wd[1]; }
      else if (k === 'turf') { const q = vn(x, y, 6, sd), q2 = vn(x, y, 12, sd + 1); let t = 2.2 + cool * 1.0 + (q > 0.62 ? 0.8 : q < 0.3 ? -0.8 : 0) + (q2 > 0.7 ? 0.5 : 0); if (ry === 0 && (x + row) % 5 > 1) t -= 0.7; c = at(Gr, t); }
      else if (k === 'thatch') { const g = hash(Math.floor(x / 3), Math.floor((yE - y) / 4), sd); let t = 3.1 + cool * 0.8 + (g < 0.22 ? -0.8 : g > 0.85 ? 0.7 : 0); if ((yE - y) % 9 === 0) t -= 1.1; c = at(Wd, t); }
      else c = at(Wd, 2 + cool + ((x - cx) % 12 === 0 ? 1.2 : 0));
      if (x === Math.floor(cx + half) - 1 || x === Math.floor(cx - half)) c = at(Wd, x === Math.floor(cx - half) ? 0.6 : 3.4); T.px(x, y, c); } }
  if (k === 'turf') for (let x = xl; x < xr; x += 3) { const f = Math.abs(x - cx) / (hw + ov), yy = Math.round(yE - rise * (1 - f)); if (x % 2) for (let j = 0; j < 5 + (hash(x, 3, sd) < 0.4 ? 3 : 0); j++) { if (x > cx - (hw + ov) + 3) T.px(x, yE + 6 + j - 3, j < 3 ? Gr[1] : Ea[2]); } }
  shade(T, cx - hw, yE + th, cx + hw, yE + th + 7, 1.4); }
// a stone chimney stack from yb up to yTop, w wide, with a capped top and a flue
export function chimney(T, x, yTop, yb, w = 16) { stoneWork(T, x, yTop, x + w, yb, { b: 3, seed: 9 }); for (let i = -1; i < w + 1; i++) { T.px(x + i, yTop - 1, St[5]); T.px(x + i, yTop - 2, St[4]); T.px(x + i, yTop - 3, St[3]); } T.rect(x + 4, yTop - 4, w - 8, 3, Lf[0]); }
// a plank door in a timber frame: opening 42 x 72 with the foot at yb; kind shut | ajar | open (dark)
export function doorway(T, cx, yb, o = {}) { const w = 42, h = 72, x0 = Math.round(cx - w / 2), j = 7, k = o.kind ?? 'shut', sd = o.seed ?? 2;
  for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, Lf[0]);
  if (k !== 'open') { const lw = k === 'ajar' ? 12 : w; for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + lw; x++) { const lx = (x - x0) % 8, pl = Math.floor((x - x0) / 8); let t = 1.9 + (hash(pl, 1, sd) - 0.5) * 0.6; if (lx === 0) t = 0.5; else if (lx === 1) t += 0.9; else if (lx === 7) t -= 0.5; if (hash(Math.floor(x / 2), Math.floor(y / 6), sd) < 0.12) t -= 0.6; if (x >= x0 + lw - 3) t += 0.4; T.px(x, y, at(Wd, t)); }
    for (const sy of [yb - 56, yb - 16]) { for (let x = x0; x < x0 + (k === 'ajar' ? 12 : 30); x++) for (let q = 0; q < 4; q++) T.px(x, sy + q, at(Ir, q === 0 ? 3.6 : q === 3 ? 1.4 : 2.4)); for (let q = 0; q < 6; q++) for (let i = 0; i < 4; i++) T.px(x0 + i, sy - 1 + q, Ir[3]); }
    if (k === 'shut') { for (let q = 0; q < 4; q++) for (let i = 0; i < 4; i++) if (Math.hypot(i - 1.5, q - 1.5) < 2.1) T.px(x0 + w - 9 + i, yb - 36 + q, Ir[q < 2 ? 4 : 2]); } }
  for (let y = yb - h - 10; y < yb; y++) { for (let i = 0; i < j; i++) { const t = 2.2 + (i === 0 ? -0.8 : i === j - 1 ? 0.6 : 0) + (hash(i, y >> 3, 7) < 0.15 ? -0.5 : 0); T.px(x0 - j + i, y, at(Wd, t)); T.px(x0 + w + i, y, at(Wd, i === j - 1 ? 3.6 : i === 0 ? 1.6 : 2.7)); } }
  for (let j2 = 0; j2 < 10; j2++) for (let x = x0 - j - 5; x < x0 + w + j + 5; x++) { const r = j2; if ((x < x0 - j + 1 || x >= x0 + w + j - 1) && (r < 2 || r > 7)) continue; T.px(x, yb - h - 10 + j2, at(Wd, r === 0 ? 3.4 : r < 3 ? 2.8 : r > 7 ? 1.2 : 2.2)); }
  if (o.stone !== false) for (let y = yb - 5; y < yb; y++) for (let x = x0 - j - 4; x < x0 + w + j + 4; x++) T.px(x, y, at(St, y === yb - 5 ? 4.4 : 2.4 + (vn(x, y, 6, 4) > 0.6 ? 0.6 : 0))); }
// a window w x h at (x, y) top-left: frame, four panes, open shutters; lit panes are warm and flagged as a flame point
export function win(T, x, y, w = 24, h = 30, o = {}) { const lit_ = o.lit ?? false, fw = 3;
  for (let j = -fw; j < h + fw; j++) for (let i = -fw; i < w + fw; i++) { const inside = i >= 0 && i < w && j >= 0 && j < h; if (inside) { const mx = Math.abs(i - w / 2 + 0.5) < 1.2 || Math.abs(j - h / 2 + 0.5) < 1.2; const q = (i + j) % 11 === 0;
      T.px(x + i, y + j, mx ? Wd[1] : lit_ ? at(Gd, j < h / 2 ? 3.2 : 2.4 - (i < w / 2 ? 0 : -0.5) + (q ? 0.4 : 0)) : at(Dp, 0.6 + (i > w / 2 ? 0.8 : 0) + (j < 4 ? 0.8 : 0))); }
    else T.px(x + i, y + j, at(Wd, j < 0 ? 3.2 : j >= h ? 1.2 : i < 0 ? 1.4 : 2.9)); }
  if (o.sill !== false) for (let i = -fw - 3; i < w + fw + 3; i++) { T.px(x + i, y + h + fw, at(Wd, 3.2)); T.px(x + i, y + h + fw + 1, at(Wd, 1.5)); T.px(x + i, y + h + fw + 2, at(Wd, 0.8)); }
  if (o.shutters) for (const s of [-1, 1]) { const sw = 11, sx = s < 0 ? x - fw - sw : x + w + fw; for (let j = -fw; j < h + fw; j++) for (let i = 0; i < sw; i++) { const sl = i % 4 === 0 || j % 14 === 0; T.px(sx + i, y + j, at(Wd, sl ? 0.9 : 1.8 + (i > sw - 4 ? 0.7 : 0) + (s < 0 && i < 2 ? -0.5 : 0))); } }
  if (lit_) T.flames.push([x + Math.round(w / 2), y + Math.round(h / 2)]); }
// a hanging lantern body (iron, a lit glass) with its centre at (cx, cy): 9 wide, 16 tall
export function lantern(T, cx, cy, o = {}) { for (let j = -8; j < 8; j++) for (let i = -4; i <= 4; i++) { const cap = j < -5 || j > 5; T.px(cx + i, cy + j, cap ? at(Ir, 2.4 + (i > 1 ? 1 : 0)) : Math.abs(i) === 4 ? at(Ir, i > 0 ? 3 : 1.4) : at(Gd, j < 0 ? 3.4 : 2.6)); } for (let i = -2; i <= 2; i++) { T.px(cx + i, cy - 9, Ir[3]); } T.px(cx, cy - 10, Ir[3]); T.px(cx, cy - 11, Ir[2]); T.flames.push([cx, cy]); }
// an iron-and-wood wheel, side-on: rim, spokes, hub; paddles when o.paddles
export function wheelDisc(T, cx, cy, R, o = {}) { const rt = o.rim ?? 5, sp = o.spokes ?? 8, hub = o.hub ?? 7, pad = o.paddles ?? 0, R0 = Wd, sd = o.seed ?? 3;
  for (let y = -R - pad; y <= R + pad; y++) for (let x = -R - pad; x <= R + pad; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= R && d > R - rt) T.px(cx + x, cy + y, at(R0, (x + y < -R * 0.4 ? 3.4 : x + y > R * 0.5 ? 1.6 : 2.5) + (d > R - 1.2 ? 0.6 : d < R - rt + 1.2 ? -0.7 : 0))); }
  for (let k = 0; k < sp; k++) { const a = (k * Math.PI * 2) / sp + (o.rot ?? 0.2), ex = Math.cos(a), ey = Math.sin(a); for (let t = hub; t < R - rt + 1; t += 0.5) for (let q = -1.6; q <= 1.6; q += 0.5) { const px = cx + ex * t - ey * q, py = cy + ey * t + ex * q; T.px(Math.round(px), Math.round(py), at(R0, 2.3 + (q > 0.5 ? 0.9 : q < -0.5 ? -0.8 : 0))); } }
  if (pad) for (let k = 0; k < (o.nPad ?? 16); k++) { const a = (k * Math.PI * 2) / (o.nPad ?? 16), ex = Math.cos(a), ey = Math.sin(a), hw = 4.5;
    for (let t = R - 2; t < R + pad; t += 0.5) for (let q = -hw; q <= hw; q += 0.5) { const px = cx + ex * t - ey * q, py = cy + ey * t + ex * q; T.px(Math.round(px), Math.round(py), at(R0, 1.7 + (t > R + pad - 2 ? 1.1 : 0) + (q > hw - 1.5 ? 0.9 : q < -hw + 1.5 ? -0.8 : 0) + (ex + ey > 0.2 ? -0.5 : 0.3))); } }
  for (let y = -hub; y <= hub; y++) for (let x = -hub; x <= hub; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= hub) T.px(cx + x, cy + y, d > hub - 1.5 ? Ir[1] : d < 2.4 ? Ir[4] : at(Ir, 2.6 + (x + y < 0 ? 1 : -0.4))); } }
// a ladder up to y0 from yb at x: rails 4 wide, rungs every 14
export function ladder(T, x, y0, yb, w = 26) { for (let y = y0; y < yb; y++) for (let i = 0; i < 4; i++) { T.px(x + i, y, at(Wd, i === 0 ? 1.6 : i === 3 ? 3.2 : 2.4)); T.px(x + w - 4 + i, y, at(Wd, i === 0 ? 1.6 : i === 3 ? 3.2 : 2.4)); } for (let y = yb - 12; y > y0 + 4; y -= 14) for (let i = 4; i < w - 4; i++) for (let q = 0; q < 4; q++) T.px(x + i, y + q, at(Wd, q === 0 ? 3.4 : q === 3 ? 1.2 : 2.4)); }
// banded water seen from the side: surface row, glints, darker below
export function waterBand(T, x0, x1, y0, y1, o = {}) { const sd = o.seed ?? 4; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const t = (y - y0) / Math.max(1, y1 - y0); let v = 3.1 - t * 2.1 + (vn(x, y * 3, 16, sd) - 0.5) * 0.5; if (y === y0) v = 3.6; T.px(x, y, at(Wt, v)); }
  const R = rng(sd * 5 + 1); for (let y = y0 + 2; y < y1; y += 3) { const L = 4 + Math.floor(R() * 10); for (let k = 0; k < Math.ceil((x1 - x0) / 60); k++) { const x = x0 + Math.floor(R() * (x1 - x0 - L)); for (let i = 0; i < L; i++) T.px(x + i, y, at(Gl, 2.6 + (R() < 0.3 ? 1 : 0))); } } }

// cut away everything outside the mask S inside a box (so a rectangle of masonry can be given a broken, shaped outline)
export function keep(T, S, x0, y0, x1, y1) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (!S.get(x, y)) T.px(x, y, 0); }
// a pile of split logs: ends in rows, r rows of c, each end 12 across
export function logPile(T, x0, yb, c = 4, r = 2) { const d = 12; for (let j = 0; j < r; j++) for (let i = 0; i < c - (j % 2); i++) { const cx = x0 + 6 + i * d + (j % 2 ? 6 : 0), cy = yb - 6 - j * (d - 2); for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const q = Math.hypot(x + 0.5, y + 0.5); if (q > 6) continue; T.px(cx + x, cy + y, q > 5 ? Wd[1] : q > 3 ? at(Wd, 2.6 + (x > 0 ? 0.4 : 0)) : q > 1.2 ? Wd[3] : Wd[4]); } } }
// radial voussoir joints on a ring (arch): pixels already stone, between radius r0..r1 about (cx, cy), above cy
export function voussoirs(T, cx, cy, r0, r1, n = 11) { for (let y = cy - r1; y <= cy; y++) for (let x = cx - r1; x <= cx + r1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d < r0 || d > r1) continue; const a = Math.atan2(cy - y, x - cx), k = Math.floor((a / Math.PI) * n); const ed = Math.abs(((a / Math.PI) * n) % 1); T.px(x, y, ed < 0.06 || ed > 0.96 ? St[1] : at(St, 3.2 + (k % 2 ? 0.5 : -0.2) + (x > cx + r0 * 0.3 ? 0.4 : 0) + (d > r1 - 1.5 ? 0.6 : 0))); } }
export const GRASSP = { s: Lf[2], b: Gr[1], m: Gr[2], h: Gr[3], tex: 'leaf' };
