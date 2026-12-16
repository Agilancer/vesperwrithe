// The Drowned Wharf's showpiece kit (large and extras): water-worked timber and tide. Tarred oak black-brown with a thin moon sheen on
// its top edges, bleached spars, hemp rope with a visible lay, stud chain in alternating flat and edge links, cast and wrought iron
// (rust only in runs), barnacles in 2..4 px cones, weed in 2 px ribbons, silt, level water with level glints.
// ONE light: the moon, upper right (tops +2, east faces +1, west faces and feet -1). Outline ink: ENV.water[0], selective.
// Master ramps only (ENV, ZOMBIE, HERO). Fire is never baked as a glow; a flame's hot core is returned in `flames`.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp } from '../deco/_brush.mjs';
import { LIGHT } from '../rig.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp };
export const BK = E.bark, WD = E.wood, CL = E.cloud, IR = E.iron, WT = E.water, MS = E.mist, MO = E.moon, LF = E.leaf, GR = E.grass, EA = E.earth,
  ST = E.stone, DP = E.deep, BZ = E.bronze, FL = E.flame, SK = E.sky, GD = E.gold;
export const RB = Z.ragB, RG = Z.rag, BN = Z.bone, FS = Z.flesh, DT = Z.dirt, RU = Z.rust, VG = HP.verdigris;
export const OL = WT[0];
export const H = (x, y, s = 0) => hash(x, y, s), cl = (v, a, b) => Math.max(a, Math.min(b, v));
// TAR: tarred timber, 0 deepest .. 4 the lit east face; 5 and 6 are the wet sheen (moon on tar) for top edges only
export const TAR = [BK[0], BK[1], WD[1], BK[3], BK[4], CL[3], CL[4]];
// OAK: weathered, hand-worn oak (bars, rails, tillers): the wood ramp; BLE: bleached spar and pile tops (ragB into pale wood)
export const OAK = WD, BLE = [RB[0], RB[1], RB[2], RB[3], WD[4], WD[5]];
// QS: quay stone, cold and tide-greened low down (stone ramp); CI: cast iron (iron ramp)
export const QS = ST, CI = IR;

// a prop: fn(img) paints (keep 1 px free at left, right and top for the outline) and may return a list of flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// ---------------------------------------------------------------- small strokes
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const line = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
// a polyline sampled finely: fn(x, y, t, s, nx, ny) for every half pixel along it (s = distance, (nx, ny) the unit normal, pointing "up" or right)
export function along(pts, fn, step = 0.5) { let s = 0; const L = []; for (let i = 0; i + 1 < pts.length; i++) L.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])); const tot = L.reduce((a, b) => a + b, 0);
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], l = L[i] || 1e-6, dx = (x1 - x0) / l, dy = (y1 - y0) / l; let nx = dy, ny = -dx; if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }
    for (let d = 0; d < l; d += step) fn(x0 + dx * d, y0 + dy * d, (s + d) / tot, s + d, nx, ny, dx, dy); s += l; } }
// a sagging span between two points (a catenary-ish parabola), as a list of points
export const sag = (x0, y0, x1, y1, dip, n = 16) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([lerp(x0, x1, t), lerp(y0, y1, t) + 4 * dip * t * (1 - t)]); } return p; };

// ---------------------------------------------------------------- timber
// a squared timber, w x h: grain runs along its length (vert = upright). R a ramp, b the body tone. Lit: top +2 (or the sheen of tar), east +1,
// west and foot -1. Checks (splits) in 3..7 px runs along the grain, a lip lit under each. o.sheen paints the wet-tar moon line on top.
export function timber(img, x, y, w, h, R = TAR, b = 3, o = {}) { const vert = o.vert ?? h > w, seed = o.seed ?? 1, sheen = o.sheen ?? R === TAR;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const al = vert ? j : i, ac = vert ? i : j, n = vert ? w : h; let t = b;
    const g = H(ac, Math.floor((al + H(ac, 7, seed) * 9) / 6), seed); if (g < 0.2) t -= 1; else if (g > 0.9 && ac > 0 && ac < n - 1) t += 1;
    if (vert) { if (i === w - 1 && w > 2) t = Math.max(t, b) + 1; else if (i === 0 && w > 2) t = Math.min(t, b) - 1; if (j === h - 1 && o.foot !== false) t -= 1; }
    else { if (j === h - 1 && h > 2) t = Math.min(t, b) - 1; if (i === w - 1 && o.east !== false) t += 1; else if (i === 0 && o.west !== false) t -= 1; }
    img.px(x + i, y + j, idx(R, t)); }
  // the top: tar takes a wet moon line in runs, broken where the timber is chafed; other timber gets +2
  if (o.top !== false) for (let i = 0; i < w; i++) { const r = H(i >> 2, seed, 5); img.px(x + i, y, sheen ? (r < 0.18 ? idx(R, b + 1) : r > 0.72 && i > 1 ? R[6] ?? idx(R, b + 3) : R[5] ?? idx(R, b + 2)) : idx(R, b + 2)); }
  // checks
  const nC = o.checks ?? Math.round((vert ? h : w) / 14);
  for (let k = 0; k < nC; k++) { const len = 3 + Math.floor(H(k, seed, 31) * 5), n = vert ? w : h; if (n < 4) break; const ac = 1 + Math.floor(H(k, seed, 32) * (n - 3)), al = 1 + Math.floor(H(k, seed, 33) * Math.max(1, (vert ? h : w) - len - 2));
    for (let s = 0; s < len; s++) { if (vert) { img.px(x + ac, y + al + s, R[0]); if (s > 0 && s < len - 1) img.px(x + ac + 1, y + al + s, idx(R, b + 1)); } else { img.px(x + al + s, y + ac, R[0]); if (s > 0 && s < len - 1) img.px(x + al + s, y + ac + 1, idx(R, b + 1)); } } }
  return img; }
// a round pole (a pile, a spar, a mast): banded across its width, grain in runs, lit east; o.R its ramp
export function pole(img, x, y, w, h, R = TAR, b = 2, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let t = b + cylTone(u); if (H(i, Math.floor((j + H(i, 3, seed) * 11) / 7), seed) < 0.14 && u > 0.15 && u < 0.85) t -= 1; if (j === h - 1 && o.foot !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.top) for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, b + 2 + (i > w * 0.5 ? 1 : 0))); return img; }
// a squared timber between two points (a raking jib, a brace): w thick, shaded across its width (the upper side lit, the tar sheen on its
// top edge), grain in runs along it. o.cap = false leaves the ends square-cut without the end-grain shade.
export function beam(img, x0, y0, x1, y1, w, R = TAR, b = 3, o = {}) { const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L, nx = dy, ny = -dx, seed = o.seed ?? 1, sheen = o.sheen ?? R === TAR;
  const up = ny < 0 || (ny === 0 && nx > 0) ? 1 : -1;                                      // which side of the axis faces up
  for (let y = Math.floor(Math.min(y0, y1) - w); y <= Math.ceil(Math.max(y0, y1) + w); y++) for (let x = Math.floor(Math.min(x0, x1) - w); x <= Math.ceil(Math.max(x0, x1) + w); x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0, al = px * dx + py * dy, ac = (px * nx + py * ny) * up; if (al < 0 || al > L || Math.abs(ac) > w / 2) continue;
    const v = (ac + w / 2) / w; let t = b + (v > 0.82 ? 1 : v < 0.25 ? -1 : 0);                 // v: 0 the under side .. 1 the upper side
    if (H(Math.floor(ac + w), Math.floor((al + H(Math.floor(ac + w), 3, seed) * 9) / 6), seed) < 0.18 && v > 0.2 && v < 0.8) t -= 1;
    let c = idx(R, t); if (v > 0.82 && sheen && Math.abs(dx) > 0.3) c = H(Math.floor(al / 4), 1, seed) > 0.7 ? R[6] ?? c : R[5] ?? c; if (al > L - 1.2 && o.cap !== false) c = idx(R, t - 1);
    img.px(x, y, c); } }
// a horizontal round spar
export function spar(img, x, y, w, h, R = TAR, b = 2, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, tv = v < 0.25 ? 2 : v < 0.5 ? 1 : v < 0.8 ? 0 : -1; for (let i = 0; i < w; i++) { let t = b + tv; if (H(Math.floor((i + H(j, 3, seed) * 11) / 7), j, seed) < 0.14 && v > 0.25 && v < 0.85) t -= 1; if (i === w - 1 && o.east !== false) t += 1; img.px(x + i, y + j, idx(R, t)); } } return img; }

// ---------------------------------------------------------------- iron
// a bolt head 2 x 2, lit upper right; a nut (3 x 3) with o.nut
export function bolt(img, x, y, o = {}) { if (o.nut) { rc(img, x, y, 3, 3, IR[2]); hl(img, x, y, 3, IR[4]); vl(img, x + 2, y, 3, IR[3]); img.px(x + 2, y, IR[5]); img.px(x, y + 2, IR[1]); return; }
  img.px(x, y, IR[4]); img.px(x + 1, y, IR[5]); img.px(x, y + 1, IR[2]); img.px(x + 1, y + 1, IR[3]); if (o.rust) { img.px(x, y + 2, RU[1]); img.px(x + 1, y + 2, RU[2]); img.px(x + 1, y + 3, RU[1]); } }
// a flat iron strap across a timber, w x h, lit on its top row (horizontal) or east column (upright), bolts every `bp`
export function strap(img, x, y, w, h, o = {}) { const vert = h > w, b = o.b ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (vert) { if (i === w - 1) t += 1; else if (i === 0) t -= 1; } else { if (j === 0) t += 2; else if (j === h - 1) t -= 1; } if (i === w - 1 && !vert && o.east !== false) t += 1; img.px(x + i, y + j, idx(IR, t)); }
  if (o.bp) { if (vert) for (let j = 2; j < h - 2; j += o.bp) { img.px(x + (w >> 1), y + j, IR[5]); img.px(x + (w >> 1), y + j + 1, IR[1]); } else for (let i = 2; i < w - 2; i += o.bp) { img.px(x + i, y + (h >> 1), IR[5]); img.px(x + i + 1, y + (h >> 1), IR[1]); } }
  if (o.rust) for (const [rx, ry, rl] of o.rust) for (let s = 0; s < rl; s++) { img.px(x + rx, y + ry + s, RU[s < rl - 1 ? 2 : 1]); if (s < rl - 2) img.px(x + rx + 1, y + ry + s, RU[1]); } }
// a rust weep: a 2 px wide run down from (x, y) over painted pixels, darkening as it goes
export function weep(img, x, y, len, o = {}) { let ox = 0; for (let j = 0; j < len; j++) { if (j > 2 && H(j >> 1, x, 7) > 0.82) ox += H(j, x, 2) > 0.5 ? 1 : -1; const f = j / len; for (let i = 0; i < (f < 0.7 ? 2 : 1); i++) if (img.a(x + ox + i, y + j)) img.px(x + ox + i, y + j, f < 0.2 && o.hot ? RU[2] : f < 0.55 ? RU[1] : RU[0]); } }

// ---------------------------------------------------------------- gearing, seen face on (shafts point at the viewer)
// a spur gear: pitch radius r, n teeth 2 px deep, a rim, spokes (o.spokes, 0 = a solid web with o.holes lightening holes), a hub and the shaft end.
// Cast iron, flat face; the outer rim and teeth lit on the upper right, the inner edge of the rim lit lower left (it faces up-right into the hole).
export function gear(img, cx, cy, r, n, o = {}) { const td = o.td ?? 2, rimW = o.rim ?? 3, sp = o.spokes ?? 6, hubR = o.hub ?? Math.max(2.5, r * 0.28), b = o.b ?? 2, R = o.R || IR, ph = o.phase ?? 0, sw = o.sw ?? 1.6;
  const L = [0.6, -0.8];
  for (let y = Math.floor(cy - r - td - 1); y <= Math.ceil(cy + r + td + 1); y++) for (let x = Math.floor(cx - r - td - 1); x <= Math.ceil(cx + r + td + 1); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), nx = dx / (d || 1), ny = dy / (d || 1), lo = nx * L[0] + ny * L[1];
    const f = (((a / (Math.PI * 2)) * n + ph) % 1 + 1) % 1, tw = d > r + td * 0.5 ? 0.34 : 0.5, tooth = f < tw;
    if (d > r + td || (d > r && !tooth)) continue;
    let t;
    if (d > r - 1) t = o.lit ? (lo > 0.5 ? 5 : lo > 0.05 ? 4 : lo < -0.6 ? b - 1 : b) : b + (lo > 0.55 ? 2 : lo > 0.05 ? 1 : lo < -0.6 ? -1 : 0);   // the outer edge and teeth
    else if (d > r - rimW) { t = b + (d < r - rimW + 1 ? (-lo > 0.5 ? 1 : lo > 0.5 ? -1 : 0) : (o.lit && lo > 0.35 ? 1 : 0)); }       // the rim face; its inner edge
    else if (d < hubR) { t = d < hubR - 1 ? b + 1 : b + (lo > 0.3 ? 2 : lo < -0.4 ? -1 : 0); }               // the boss
    else { let web = false; if (sp) { for (let k = 0; k < sp; k++) { const sa = (k / sp) * Math.PI * 2 + (o.sa ?? 0.3), px = Math.cos(sa), py = Math.sin(sa), along = dx * px + dy * py, across = Math.abs(-dx * py + dy * px); if (along > 0 && across < sw + d * 0.04) { web = true; t = b + (-dx * py + dy * px < -0.4 ? 1 : 0); break; } } }
      else { web = true; t = b - 1; if (o.holes) for (let k = 0; k < o.holes; k++) { const ha = (k / o.holes) * Math.PI * 2 + 0.4, hx = cx + Math.cos(ha) * (hubR + r - rimW) / 2, hy = cy + Math.sin(ha) * (hubR + r - rimW) / 2, hd = Math.hypot(x + 0.5 - hx, y + 0.5 - hy), hr = (r - rimW - hubR) * 0.32; if (hd < hr) { web = !!o.holeC; t = null; if (o.holeC) img.px(x, y, o.holeC); } else if (hd < hr + 1) { const hl2 = ((x + 0.5 - hx) * L[0] + (y + 0.5 - hy) * L[1]) / hd; t = b - 1 + (hl2 < -0.4 ? 1 : hl2 > 0.4 ? -1 : 0); } } }
      if (!web) { if (o.holeC) img.px(x, y, o.holeC); continue; } if (t === null) continue; }
    img.px(x, y, idx(R, t)); }
  // the shaft end: a square with a lit corner, or a key
  const s = Math.max(1, Math.round(hubR * 0.6)); rc(img, Math.round(cx - s / 2), Math.round(cy - s / 2), s, s, R[1]); img.px(Math.round(cx - s / 2) + s - 1, Math.round(cy - s / 2), R[4]);
  return img; }
// a pawl (an iron dog) pivoted at (px, py), its tip at (tx, ty); o.tail adds a short weighted tail beyond the pivot
export function pawl(img, px, py, tx, ty, o = {}) { const L = Math.hypot(tx - px, ty - py), dx = (tx - px) / L, dy = (ty - py) / L;
  for (let s = 0; s <= L; s += 0.4) { const w = lerp(3, 1.6, s / L), x = px + dx * s, y = py + dy * s; for (let k = -w / 2; k <= w / 2; k += 0.5) { const X = Math.round(x - dy * k), Y = Math.round(y + dx * k); img.px(X, Y, IR[k < -0.4 ? 4 : k > 0.4 ? 1 : 3]); } }
  if (o.tail) { for (let s = 0; s < o.tail; s += 0.4) { const x = px - dx * s, y = py - dy * s; img.px(Math.round(x), Math.round(y), IR[3]); img.px(Math.round(x), Math.round(y) + 1, IR[1]); } const ex = Math.round(px - dx * o.tail), ey = Math.round(py - dy * o.tail); rc(img, ex - 1, ey - 1, 3, 3, IR[2]); hl(img, ex - 1, ey - 1, 3, IR[4]); img.px(ex + 1, ey - 1, IR[5]); }
  rc(img, Math.round(px) - 1, Math.round(py) - 1, 3, 3, IR[3]); img.px(Math.round(px) + 1, Math.round(py) - 1, IR[5]); img.px(Math.round(px), Math.round(py), IR[1]); img.px(Math.round(px) - 1, Math.round(py) + 1, IR[1]); }
// a crank: an iron arm from the boss at (cx, cy) at angle `ang` (radians, 0 = east, positive = down), `len` long, to a turned oak grip seen
// end-on (it points at the viewer): a 5 px knob with an iron ferrule ring. Returns the grip's centre.
export function crank(img, cx, cy, ang, len, o = {}) { const dx = Math.cos(ang), dy = Math.sin(ang);
  for (let s = 0; s <= len; s += 0.4) { const w = lerp(4, 2.4, s / len), x = cx + dx * s, y = cy + dy * s; for (let k = -w / 2; k <= w / 2; k += 0.5) { const X = Math.round(x - dy * k), Y = Math.round(y + dx * k), up = (-dy * k) * 0.6 + (dx * k) * -0.8; img.px(X, Y, IR[up > 0.6 ? 4 : up < -0.6 ? 1 : 3]); } }
  rc(img, Math.round(cx) - 2, Math.round(cy) - 2, 4, 4, IR[3]); hl(img, Math.round(cx) - 2, Math.round(cy) - 2, 4, IR[4]); img.px(Math.round(cx) + 1, Math.round(cy) - 2, IR[5]); img.px(Math.round(cx) - 1, Math.round(cy), IR[1]);
  const gx = Math.round(cx + dx * len), gy = Math.round(cy + dy * len);
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const d = Math.hypot(x, y); if (d > 3.2) continue; const l = x * 0.6 - y * 0.8; img.px(gx + x, gy + y, d > 2.3 ? IR[l > 1 ? 4 : l < -1 ? 1 : 2] : BLE[l > 0.8 ? 4 : l > -0.8 ? 3 : 2]); }
  img.px(gx, gy, BLE[1]); return [gx, gy]; }
// a toothed rack bar standing upright: x left edge, from y0 (top) to y1, w wide; teeth on the east (o.side = 1) or west face, pitch p
export function rack(img, x, y0, y1, w = 5, o = {}) { const side = o.side ?? 1, p = o.p ?? 4;
  for (let y = y0; y < y1; y++) { for (let i = 0; i < w; i++) img.px(x + i, y, IR[i === w - 1 ? 4 : i === 0 ? 1 : i === w - 2 ? 3 : 2]);
    const k = (y - y0) % p, tx = side > 0 ? x + w : x - 2; if (k < 2) { img.px(tx, y, IR[k === 0 ? 5 : 3]); img.px(tx + 1, y, IR[k === 0 ? 4 : 2]); } }
  if (o.rust) for (const ry of o.rust) weep(img, x + 1, ry, 6); }

// ---------------------------------------------------------------- rope, chain and net
// hemp rope along a polyline, w = 2 (a hawser, the lay shows as light and dark twists) or 1 (a line, a lashing)
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RG, b = o.b ?? 2;
  along(pts, (x, y, t, s, nx, ny) => { const k = Math.floor(s / 1.5);
    if (w === 1) { img.px(Math.round(x), Math.round(y), R[cl(b + (k % 2 ? 0 : 1), 0, R.length - 1)]); return; }
    for (let q = 0; q < w; q++) { const X = Math.round(x + nx * (q - (w - 1) / 2) * -1), Y = Math.round(y + ny * (q - (w - 1) / 2) * -1), ph = (k + q) % 3; img.px(X, Y, R[cl(b + (ph === 0 ? 1 : ph === 1 ? 0 : -1) + (q === 0 ? 1 : 0), 0, R.length - 1)]); } }, 0.35); }
// lashing: n tight turns of line round a pole or a joint, centred at (x, y) across a timber `w` wide (upright pole: turns are short level dashes)
export function lash(img, x, y, w, n = 3, o = {}) { const R = o.R || RG; for (let k = 0; k < n; k++) for (let i = -1; i <= w; i++) img.px(x + i, y + k * 2, R[i === w ? 4 : i < 1 ? 2 : 3]); for (let k = 0; k < n - 1; k++) for (let i = 0; i < w; i++) img.px(x + i, y + k * 2 + 1, R[1]); }
// stud-link chain along a polyline: flat links (a ring with a hole) and edge links (a bar) alternate every `p` px
export function chain(img, pts, o = {}) { const p = o.p ?? 3, b = o.b ?? 3, hole = o.hole === undefined ? TAR[0] : o.hole; let last = -99, k = 0;
  along(pts, (x, y, t, s, nx, ny, dx, dy) => { if (s - last < p) return; last = s; const flat = k++ % 2 === 0, horiz = Math.abs(dx) >= Math.abs(dy), X = Math.round(x), Y = Math.round(y);
    if (flat) { const pix = horiz ? [[-2, 0, 0], [-1, -1, 1], [0, -1, 2], [1, -1, 1], [2, 0, 0], [-1, 1, -1], [0, 1, -1], [1, 1, -1]] : [[0, -2, 1], [-1, -1, -1], [1, -1, 1], [-1, 0, -1], [1, 0, 2], [-1, 1, -1], [1, 1, 0], [0, 2, -1]];
      for (const [i, j, d] of pix) img.px(X + i, Y + j, IR[cl(b + d, 0, 5)]); if (hole) for (let q = -1; q <= 1; q++) img.px(X + (horiz ? q : 0), Y + (horiz ? 0 : q), hole); }
    else { const pix = horiz ? [[-1, 0, 1], [0, 0, 2], [1, 0, 0]] : [[0, -1, 1], [0, 0, 2], [0, 1, 0]]; for (const [i, j, d] of pix) img.px(X + i, Y + j, IR[cl(b + d, 0, 5)]); } }, 0.25);
  if (o.rust) for (const [rx, ry] of o.rust) { over(img, rx, ry, RU[2]); over(img, rx + 1, ry, RU[1]); } }
// net: a sagging knot lattice of line (three tones), cells `c` px; fn(x, y) says where the net hangs (true inside); floats on the head rope
export function net(img, x0, y0, w, h, inside, o = {}) { const c = o.c ?? 4, R = o.R || RB, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j; if (!inside(i, j)) continue; const sagx = Math.round(Math.sin((i / Math.max(1, w)) * Math.PI) * (o.sag ?? 0)),
      yy = j - sagx, onH = ((yy % c) + c) % c === 0, onV = ((i + (Math.floor(yy / c) % 2) * (c >> 1)) % c) === 0;
    if (onH && onV) img.px(x, y, R[3]); else if (onH) img.px(x, y, R[(i + Math.floor(yy / c)) % 3 === 0 ? 1 : 2]); else if (onV && (yy % c) === 1) img.px(x, y, R[2]); else if (onV) img.px(x, y, R[1]); } }

// a diamond-mesh net (as nets hang): twine on both diagonals every `c` px, a knot where they cross; inside(i, j) bounds it; tanned red-brown
export function meshNet(img, x0, y0, w, h, inside, o = {}) { const c = o.c ?? 6, R = o.R || RG, b = o.b ?? 1;
  // an open diamond lattice: twine 1 px on the diagonals (the rising strand lit, the falling one a step down), a 2 px knot where they cross
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; const x = x0 + i, y = y0 + j, yy = j + Math.round((o.sag || 0) * Math.sin((i / Math.max(1, w)) * Math.PI)), a = ((i + yy) % c + c) % c, d = ((i - yy) % c + c) % c;
    if (a === 0 && d === 0) { img.px(x, y, R[b + 2]); if (inside(i + 1, j)) img.px(x + 1, y, R[b + 1]); } else if (a === 0) img.px(x, y, R[b + 1]); else if (d === 0 && !(((i - 1 + yy) % c + c) % c === 0 && ((i - 1 - yy) % c + c) % c === 0)) img.px(x, y, R[b]); } }
// tint: every painted pixel in a rect takes ramp R by its own lightness (joints stay dark, lit edges stay lit): stains, silt, paint
const LUM0 = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
export function tint(img, x, y, w, h, R, o = {}) { const cut = o.cut || [14, 26, 42, 64, 92, 130]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (o.only && !o.only(X, Y))) continue; const L = LUM0(img.get(X, Y)); let k = 0; while (k < cut.length && L >= cut[k]) k++; img.px(X, Y, R[cl(k + (o.off ?? 0), 0, R.length - 1)]); } }
// ---------------------------------------------------------------- the tide's marks
// barnacles in clusters over painted pixels: each cluster 3..5 cones (3 x 2 and 4 x 3) crowded together, a dark mouth on top, lit on the east
export function barnacles(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, n = o.n ?? Math.max(1, Math.round(w * h / 60));
  const SM = [[0, 0, 1], [1, 0, 0], [2, 0, 2], [0, 1, 0], [1, 1, 1], [2, 1, 2]], BG = [[1, 0, 1], [2, 0, 2], [0, 1, 1], [1, 1, 0], [2, 1, 0], [3, 1, 2], [0, 2, 0], [1, 2, 1], [2, 2, 1], [3, 2, 2]];
  for (let k = 0; k < n; k++) { const cx = x + Math.floor(H(k, seed, 1) * Math.max(1, w - 6)), cy = y + Math.floor(H(k, seed, 2) * Math.max(1, h - 3)), m = 3 + Math.floor(H(k, seed, 9) * 3);
    for (let q = 0; q < m; q++) { const bx = cx + Math.floor(H(k * 7 + q, seed, 3) * 7) - 1, by = cy + Math.floor(H(k * 7 + q, seed, 4) * 3) - 1, big = H(k * 7 + q, seed, 5) > 0.6;
      for (const [i, j, t] of big ? BG : SM) if (o.free || img.a(bx + i, by + j)) img.px(bx + i, by + j, BN[Math.max(0, t - (o.dim ? 1 : 0)) + (big && t === 2 && j === 0 && !o.dim ? 1 : 0)]); } } }
// weed hanging from a line y over x0..x1: ribbons 2 px wide, lengths up to `len`, kelp-dark with a lit east edge, slime-sheen tips
export function weed(img, x0, x1, y, len, o = {}) { const seed = o.seed ?? 1;
  for (let x = x0; x < x1; x += 2) { const r = H(x, seed, 4); if (r < (o.gap ?? 0.18)) continue; const L = Math.max(2, Math.round(len * (0.35 + 0.65 * H(x, seed, 5)))), drift = H(x, seed, 6) > 0.5 ? 1 : 0;
    for (let j = 0; j < L; j++) { const ox = j > L * 0.6 ? drift : 0, tip = j >= L - 2; img.px(x + ox, y + j, tip ? LF[1] : j < 2 ? LF[2] : LF[3]); img.px(x + 1 + ox, y + j, tip ? LF[2] : j % 5 === 2 ? FS[1] : GR[2]); } } }
// tide-green: everything painted in the band takes the weed ramps in place of its own value (joints stay dark, lit edges stay lit), under a
// level tide line that is a hard edge; o.lite keeps one step more light
const LUM = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255), GREEN = [LF[0], LF[1], LF[2], LF[3], GR[2], GR[3], FS[2]];
export function tideGreen(img, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y)) continue; const L = LUM(img.get(X, Y)), k = L < 14 ? 0 : L < 24 ? 1 : L < 38 ? 2 : L < 58 ? 3 : L < 84 ? 4 : L < 120 ? 5 : 6; img.px(X, Y, GREEN[cl(k - 1 + (o.lite ? 1 : 0) - (j > h * 0.6 ? 1 : 0), 0, 6)]); } }
// level water: rows of the water ramp, level moon glints in short strokes (never noise), a lit skin on top
export function waterBand(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? WT[3] : j < 3 ? WT[2] : WT[1]);
  for (let s = 0; s < w; s += 9) { const gx = x + s + Math.floor(H(s, seed, 1) * 5), gl = 2 + Math.floor(H(s, seed, 2) * 5); for (let i = 0; i < gl && gx + i < x + w; i++) img.px(gx + i, y, i === 1 || i === 2 ? MO[0] : MS[2]); }
  for (let s = 4; s < w; s += 13) { const gx = x + s + Math.floor(H(s, seed, 3) * 6), j = 2 + Math.floor(H(s, seed, 4) * Math.max(1, h - 3)); for (let i = 0; i < 4 && gx + i < x + w; i++) img.px(gx + i, y + j, j < 3 ? MS[2] : MS[1]); } }
// a silt heap: black silt in level-ish bands, half-buried shells (2 px, bone) and an eel hole or two
export function silt(img, x, yb, w, h, o = {}) { const seed = o.seed ?? 1, prof = o.prof || ((u) => Math.sin(u * Math.PI) ** 0.7);
  for (let i = 0; i < w; i++) { const th = Math.max(1, Math.round(h * prof((i + 0.5) / w))); for (let j = 0; j < th; j++) { const Y = yb - th + j + 1, band = Math.floor((yb - Y) / 3); let c = j === 0 ? DT[3] : j === 1 ? DT[2] : H(i >> 2, band, seed) > 0.5 ? DT[1] : EA[2]; img.px(x + i, Y, c); } }
  for (let k = 0; k < Math.round(w / 9); k++) { const sx = x + 2 + Math.floor(H(k, seed, 7) * (w - 5)), th = Math.round(h * prof((sx - x + 0.5) / w)); if (th < 3) continue; const sy = yb - th + 1 + 1 + Math.floor(H(k, seed, 8) * Math.max(1, th - 2)); img.px(sx, sy, BN[2]); img.px(sx + 1, sy, BN[3]); img.px(sx, sy + 1, BN[1]); } }

// ---------------------------------------------------------------- stone
// quay stone: big dressed blocks (bw x ch) in courses, chisel-drafted margins, tide-green low down, iron dog-cramps across some joints
export function quay(img, x, y, w, h, o = {}) { const ch = o.ch ?? 14, bw = o.bw ?? 26, seed = o.seed ?? 1, b = o.b ?? 3, joints = [];
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy), off = (r % 2) * (bw >> 1) + Math.floor(H(r, seed, 1) * 5);
    for (let k = -1, xx = x - off; xx < x + w; k++, xx += bw) { const hh = H(k, r, seed), t0 = b + (hh < 0.3 ? -1 : 0); if (xx > x + 4 && xx < x + w - 5) joints.push([xx, yy, rh, r]);
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue; let t = t0;
        if (j === rh - 1 && rh === ch) { img.px(X, Y, ST[1]); continue; } if (i === 0) { img.px(X, Y, ST[1]); continue; }
        if (j === 0) t += 2; else if (j === 1 || i === bw - 1) t += 1; else if (i === 1 || j === rh - 2) t -= 0; else if (H((X >> 2) + k, (Y >> 1), seed + 9) > 0.86) t -= 1;
        img.px(X, Y, idx(ST, t)); } } }
  if (o.right !== false) for (let j = 0; j < h; j++) img.px(x + w - 1, y + j, ST[5]); return joints; }
// iron dog-bone cramps across some of a quay's upright joints (joints from quay()), near the top of their course; `pick` chooses which
export function crampJoints(img, joints, pick = (j, k) => k % 2 === 0) { joints.forEach((j, k) => { if (pick(j, k)) cramp(img, j[0] - 3, j[1] + 3, 7); }); }
// an oak fender: a tarred upright timber bolted to a stone face, iron straps top and foot, its east edge chafed pale where hulls bore on it
export function fender(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1; timber(img, x, y, w, h, TAR, 3, { seed, vert: true, checks: Math.max(1, Math.round(h / 20)) });
  for (const sy of o.straps || [y + 2, y + h - 5]) { strap(img, x - 1, sy, w + 2, 3, { b: 2 }); img.px(x + (w >> 1), sy + 1, IR[5]); img.px(x + (w >> 1), sy + 2, IR[1]); }
  if (o.chafe) { const [c0, c1] = o.chafe; for (let yy = c0; yy < c1; yy++) { if (!img.a(x + w - 1, yy) || (yy - c0) % 7 === 6) continue; img.px(x + w - 1, yy, RB[3]); img.px(x + w - 2, yy, RB[2]); } } }
// an iron dog-cramp (dog-bone) let into a joint: w wide, at (x, y)
export function cramp(img, x, y, w = 8) { for (let i = 0; i < w; i++) { img.px(x + i, y, IR[3]); img.px(x + i, y + 1, IR[1]); } for (const e of [x - 1, x + w - 1]) { rc(img, e, y - 1, 2, 4, IR[2]); img.px(e + 1, y - 1, IR[4]); } weep(img, x + (w >> 1), y + 2, 5); }

// ---------------------------------------------------------------- a bronze bell seen side-on: crown loop, shoulder, waist, flared lip; clapper below
export function bell(img, cx, y, h, o = {}) { const R = o.R || BZ, b = o.b ?? 3, w = o.w ?? Math.round(h * 0.95);
  const prof = (v) => { const hw = w / 2; return v < 0.12 ? hw * (0.46 + v * 1.6) : v < 0.7 ? hw * (0.66 + (v - 0.12) * 0.26) : hw * (0.81 + Math.pow((v - 0.7) / 0.3, 1.6) * 0.19); };
  for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, hw = prof(v); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + cylTone(u); if (j === 0) t += 1; if (j >= h - 2) t += j === h - 1 ? -1 : 1; if (Math.abs(j - Math.round(h * 0.72)) < 1) t -= 1; img.px(x, y + j, idx(R, t)); } }
  // the crown loop (canon) on top, the clapper's ball just showing under the lip
  for (let i = -2; i <= 2; i++) { img.px(cx + i, y - 2, R[i > 0 ? 5 : 4]); } img.px(cx - 2, y - 1, R[3]); img.px(cx + 2, y - 1, R[5]);
  if (o.clapper !== false) { rc(img, cx - 1, y + h, 3, 2, IR[2]); img.px(cx + 1, y + h, IR[4]); } }

// ---------------------------------------------------------------- a ship's lantern: a tin-and-brass cylinder with a ring handle, a cone top
// with a vent cap, a ribbed glass chimney behind four guard wires, a drip pan; dim warm inside (flame ramp's low steps). Returns the flame core.
export function shipLantern(img, cx, y, o = {}) { const w = o.w ?? 9, hw = w >> 1, gh = o.gh ?? 7;
  // ring handle and vent cap
  for (const [i, j, c] of [[-1, 0, 3], [0, -1, 4], [1, 0, 5], [-2, 1, 2], [2, 1, 4]]) img.px(cx + i, y + j, IR[c]);
  rc(img, cx - 1, y + 2, 3, 2, BZ[3]); img.px(cx + 1, y + 2, BZ[5]);
  // cone top
  for (let j = 0; j < 3; j++) for (let i = -1 - j - 1; i <= 1 + j + 1; i++) { const u = (i + hw) / w; img.px(cx + i, y + 4 + j, BZ[cl(3 + (j === 0 ? 1 : 0) + (u > 0.65 ? 1 : u < 0.3 ? -1 : 0), 0, 6)]); }
  hl(img, cx - hw, y + 7, w, BZ[2]); hl(img, cx - hw + 1, y + 7, w - 2, BZ[4]);
  // the glass: a dim warm core (flame 0..2), the moon's highlight on the east edge of the glass, guard wires
  const gy = y + 8; for (let j = 0; j < gh; j++) for (let i = -hw; i <= hw; i++) { const u = Math.abs(i) / hw, v = j / gh; let c = u > 0.75 ? FL[0] : u > 0.4 ? FL[1] : v < 0.2 ? FL[1] : FL[2]; if (i === hw) c = GD[2]; if (i === -hw) c = BZ[1];
    if (o.unlit) { c = i === hw ? MS[1] : i === hw - 1 && j < gh - 2 ? WT[2] : i === -hw ? BZ[1] : u > 0.4 ? WT[1] : v > 0.6 ? WT[0] : WT[1]; } img.px(cx + i, gy + j, c); }
  if (o.unlit) { img.px(cx, gy + gh - 2, BK[1]); img.px(cx, gy + gh - 1, BK[0]); }
  for (const i of [-hw + 2, hw - 2]) for (let j = 0; j < gh; j++) img.px(cx + i, gy + j, IR[i > 0 ? 3 : 1]);
  hl(img, cx - hw, gy + (gh >> 1), w, IR[2]);
  // base and drip pan
  hl(img, cx - hw - 1, gy + gh, w + 2, BZ[4]); hl(img, cx - hw, gy + gh + 1, w, BZ[2]); hl(img, cx - hw + 2, gy + gh + 2, w - 4, BZ[1]);
  return [cx, gy + (gh >> 1) + 1]; }
