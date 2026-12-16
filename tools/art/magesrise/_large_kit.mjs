// Mages' Rise showpiece kit (large and extras): WARDS. Ward-stone (ENV.pool, blue-lit) and its violet-black ablaq partner (ENV.deep),
// glyphs cut in the stone with a faint violet lift in the cut (ENV.glassV 2..4, never a halo), brass ward-nails (ENV.gold 1..3) in
// constellations joined by etched lines, violet and blue crystal (glassV, glass, ice) breaking out of the Rise's rock, bronze ward-bells,
// the Duke's ochre padlocked chain (ZOMBIE.ragB, ENV.gold 0..1, dulled), royal-blue cloth (ENV.glass 1..3), slate (ENV.iron), cold blue fire.
// ONE light: the moon, upper right (tops +2, east faces +1, west faces and feet -1). Outline ink ENV.deep[0], selective.
// Master ramps only (ENV, ZOMBIE, HERO). A flame's hot core is returned in `flames`; fire is never baked as a glow on its surroundings.
// A piece never carries its own patch of wall: it is pasted onto whatever wall the room has.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp };
export const PL = E.pool, ST = E.stone, DP = E.deep, IR = E.iron, GD = E.gold, BZ = E.bronze, GV = E.glassV, GL = E.glass, IC = E.ice,
  WD = E.wood, BK = E.bark, MS = E.mist, MO = E.moon, WT = E.water, FL = E.flame, MB = E.marble;
export const RB = Z.ragB, RG = Z.rag, BN = Z.bone, SR = Z.shroud, DT = Z.dirt;
export const OL = DP[0];
export const H = (x, y, s = 0) => hash(x, y, s), cl = (v, a, b) => Math.max(a, Math.min(b, v));
// the Duke's ochre chain: dull ochre-brown links (0 deepest .. 4 the lit crown of a link)
export const OC = [RB[0], GD[0], RB[1], GD[1], RB[3]];
// dark-stained mage oak (benches, racks, frames): the wood ramp held low; WDK its deep end with bark
export const OK = [BK[0], WD[0], WD[1], WD[2], WD[3], WD[4]];

// a prop: fn(img) paints (keep 1 px free on every side for the outline) and may return a list of flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); for (const f of img._post || []) f(); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// ---------------------------------------------------------------- small strokes
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const line = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
export const lineO = (img, x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) over(img, Math.round(x0 + (x1 - x0) * s / n), Math.round(y0 + (y1 - y0) * s / n), c); };
// a polyline sampled finely: fn(x, y, t, s, nx, ny, dx, dy)
export function along(pts, fn, step = 0.5) { let s = 0; const L = []; for (let i = 0; i + 1 < pts.length; i++) L.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])); const tot = L.reduce((a, b) => a + b, 0) || 1;
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], l = L[i] || 1e-6, dx = (x1 - x0) / l, dy = (y1 - y0) / l; let nx = dy, ny = -dx; if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }
    for (let d = 0; d < l; d += step) fn(x0 + dx * d, y0 + dy * d, (s + d) / tot, s + d, nx, ny, dx, dy); s += l; } }
export const sag = (x0, y0, x1, y1, dip, n = 16) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([lerp(x0, x1, t), lerp(y0, y1, t) + 4 * dip * t * (1 - t)]); } return p; };

// ---------------------------------------------------------------- dressed stone
// blocks in courses: rows = [{ h, R, b, bw?, J? }] repeated down the face (ablaq: a pale pool course, then a violet-black deep course).
// Each block: a lit top arris (+2 pale, +1 dark), a lit east arris (+1), a dark joint on its west and foot; chips (2..3 px) knocked off a
// few corners, a lit lower lip under each. o.cyl shades the whole face round (a drum or column). o.east = false leaves the east edge unlit.
export function courses(img, x, y, w, h, rows, o = {}) { const seed = o.seed ?? 1; let yy = y, r = 0;
  while (yy < y + h) { const C = rows[r % rows.length], ch = Math.min(C.h, y + h - yy), bw = C.bw ?? o.bw ?? 18, R = C.R, J = C.J ?? R[1], off = (r % 2) * (bw >> 1) + Math.floor(H(r, seed, 1) * 4);
    for (let k = -1, xx = x - off; xx < x + w; k++, xx += bw) { const hv = H(k, r, seed + 3), t0 = C.b + (hv < 0.28 ? -1 : hv > 0.9 ? 1 : 0), dark = C.dark ?? (R === DP);
      for (let j = 0; j < ch; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue;
        let t = t0; if (o.cyl) t += cylTone((X - x + 0.5) / w);
        if (j === ch - 1 && ch === C.h && o.joints !== false) { img.px(X, Y, J); continue; }
        if (i === 0 && !o.cyl && o.joints !== false && bw < w + 2) { img.px(X, Y, J); continue; }
        if (j === 0) t += dark ? 1 : 2; else if (i === bw - 1 && !o.cyl) t += 1;
        img.px(X, Y, idx(R, t)); }
      // a chip off the top-east corner of some blocks: two dark steps with a lit lip under them
      if (!o.cyl && ch >= 5 && H(k, r, seed + 7) > 0.72) { const cx = Math.min(x + w - 3, xx + bw - 4), cy = yy; if (cx > x + 1) { over(img, cx, cy, idx(R, t0 - 1)); over(img, cx + 1, cy, idx(R, t0 - 1)); over(img, cx + 2, cy, idx(R, t0 - 1)); over(img, cx + 1, cy + 1, idx(R, t0 - 1)); over(img, cx + 2, cy + 1, idx(R, t0)); over(img, cx, cy + 1, idx(R, t0 + 1)); } }
      if (!o.cyl && ch >= 6 && H(k, r, seed + 9) > 0.8) { const cx = xx + 1, cy = yy + ch - 3; if (cx > x && cx < x + w - 3) { over(img, cx, cy, idx(R, t0 - 1)); over(img, cx + 1, cy, idx(R, t0 - 1)); over(img, cx, cy + 1, idx(R, t0 - 1)); } } }
    yy += C.h; r++; }
  if (o.east !== false && !o.cyl) for (let j = 0; j < h; j++) if (img.a(x + w - 1, y + j)) { const c = img.get(x + w - 1, y + j); img.px(x + w - 1, y + j, up1(c)); } }
// the two ablaq courses: a pale ward-stone course and a violet-black one
export const PALE = (h = 7, b = 4, bw = 18) => ({ h, R: PL, b, bw, J: PL[2] });
export const DARK = (h = 5, b = 2, bw = 22) => ({ h, R: DP, b, bw, J: DP[0], dark: true });
export const ABLAQ = (hp = 7, hd = 5) => [PALE(hp), DARK(hd)];
// lift a colour one step on its own ramp (for edges)
const RMAP = new Map(); for (const R of [PL, ST, DP, IR, GD, BZ, GV, GL, IC, WD, BK, RB, MB]) R.forEach((c, i) => { if (!RMAP.has(c)) RMAP.set(c, [R, i]); });
export const up1 = (c, d = 1) => { const e = RMAP.get(c); return e ? idx(e[0], e[1] + d) : c; };
export const dn1 = (c, d = 1) => up1(c, -d);
// a drum (a round thing seen side-on): banded across its width, lit top row, dark foot row
export function drum(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0 && o.top !== false) t += o.hi ?? 1; else if (j === h - 1 && o.foot !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
// a box block: top +2, east +1, foot -1, west -1
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1 && j > 0) t -= 1; else if (i === 0 && j > 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
// a turned profile about cx: prof(y) -> half-width (or 0) for y in [y0, y1); banded round, lit top edges where it widens
export function lathe(img, cx, y0, y1, prof, R, b, o = {}) { for (let y = y0; y < y1; y++) { const hw = prof(y); if (!hw) continue; const hwp = prof(y - 1) || 0, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
  for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = b + cylTone(u) + (o.tone ? o.tone(x, y, u) : 0); if (hwp < hw - 0.6 && (x < cx - hwp - 0.5 || x >= cx + hwp + 0.5)) t += 1; if (y === y0) t += 1; img.px(x, y, idx(R, t)); } } }

// ---------------------------------------------------------------- glyphs: the Rise's ward script (angular staves, hooks and rings; no letters)
export const GLYPHS = [
  ['#...#', '.#.#.', '..#..', '..#..', '..#..', '.#.#.', '#...#'],
  ['..#..', '.#.#.', '#...#', '..#..', '..#..', '..#..', '.###.'],
  ['#.#.#', '.###.', '..#..', '..#..', '.###.', '#.#.#', '..#..'],
  ['..#..', '.#.#.', '#...#', '.#.#.', '..#..', '..#..', '..#..'],
  ['#....', '##...', '#.#..', '#..#.', '#.#..', '##...', '#....'],
  ['#.#.#', '#.#.#', '.###.', '..#..', '..#..', '.#.#.', '#...#'],
  ['##.##', '#...#', '..#..', '.###.', '..#..', '#...#', '##.##'],
  ['..#..', '.#.#.', '#.#.#', '..#..', '#.#.#', '.#.#.', '..#..'],
  ['..#..', '.###.', '..#..', '#.#.#', '.###.', '..#..', '..#..'],
  ['#...#', '.#.#.', '#.#.#', '.#.#.', '..#..', '.#.#.', '..#..'],
];
export const RUNES = [['#.#', '.#.', '.#.', '#.#', '...'], ['.#.', '#.#', '.#.', '.#.', '.#.'], ['#..', '##.', '#.#', '#..', '#..'], ['###', '.#.', '.#.', '#.#', '...'], ['#.#', '###', '.#.', '.#.', '.#.'], ['.##', '.#.', '##.', '.#.', '.#.'], ['#..', '#.#', '###', '..#', '..#'], ['.#.', '.#.', '###', '.#.', '#.#']];
// cut a glyph into painted stone at (x, y): cut pixels take `c` (o.glow: the ward-violet lift; hot pixels a step more), the lip under a cut
// catches the light (+1 of the stone under it). o.R/o.b name the stone to light the lip with.
export function cutGlyph(img, x, y, rows, o = {}) { const glow = o.glow, c = o.c ?? (glow ? GV[glow] : DP[1]), seed = o.seed ?? 1;
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { if (r[i] !== '#' || !img.a(x + i, y + j)) continue; const hot = glow && H(x + i, y + j, seed) < (o.hotP ?? 0.16);
    img.px(x + i, y + j, hot ? idx(GV, glow + 1) : c); const below = rows[j + 1]; if ((!below || below[i] !== '#') && img.a(x + i, y + j + 1) && o.lip !== false) { const u = img.get(x + i, y + j + 1); if (u !== c) img.px(x + i, y + j + 1, up1(u)); } } }); }
// a column of glyphs down a face (5 x 7 or the small 3 x 5 runes), gap px between
export function glyphColumn(img, x, y, n, o = {}) { const set = o.small ? RUNES : GLYPHS, gh = set[0].length + (o.gap ?? 2); for (let k = 0; k < n; k++) cutGlyph(img, x, y + k * gh, set[((o.start ?? 0) + k * (o.step ?? 3)) % set.length], { ...o, seed: (o.seed ?? 1) + k }); }
export function glyphRow(img, x, y, n, o = {}) { const set = o.small ? RUNES : GLYPHS, gw = set[0][0].length + (o.gap ?? 2); for (let k = 0; k < n; k++) cutGlyph(img, x + k * gw, y, set[((o.start ?? 0) + k * (o.step ?? 3)) % set.length], { ...o, seed: (o.seed ?? 1) + k }); }

// ---------------------------------------------------------------- brass ward-nails and their constellations
// a nail head 2 x 2 lit upper right (o.big: a 3 x 3 boss)
export function nail(img, x, y, o = {}) { if (o.big) { rc(img, x, y, 3, 3, GD[2]); img.px(x + 2, y, GD[4]); img.px(x + 1, y, GD[3]); img.px(x + 2, y + 1, GD[3]); img.px(x, y + 2, GD[1]); img.px(x + 1, y + 2, GD[1]); return; }
  img.px(x, y, GD[2]); img.px(x + 1, y, GD[3]); img.px(x, y + 1, GD[1]); img.px(x + 1, y + 1, GD[2]); }
// nails joined by etched lines (the line cut a step under the stone, never over a nail)
export function constellation(img, pts, o = {}) { const ec = o.etch ?? DP[1]; for (let k = 0; k + 1 < pts.length; k++) { if (o.skip && o.skip.includes(k)) continue; const [x0, y0] = pts[k], [x1, y1] = pts[k + 1]; lineO(img, x0 + 1, y0 + 1, x1 + 1, y1 + 1, ec); }
  for (const [x, y] of pts) nail(img, x, y, o); }

// ---------------------------------------------------------------- crystal: a hexagonal prism with a pointed termination, rasterised on its axis
// from the base (bx, by) along angle `ang` (radians from straight up, + leans east) for length L, width w, termination length tl.
// Faces as hard bands: the west face dark, the front face mid, the east face lit; the termination in three facets (west dark, middle
// lit, east brightest) meeting at the apex; a glint in runs on the east arris; growth striations across the prism faces; a phantom (a ghost
// termination inside). R is a 6-step ramp: CV violet (lavender lights), CB blue, IC ice. o.taper narrows it toward the shoulder.
export const CV = [E.glassV[0], E.glassV[1], E.glassV[2], Z.shroud[2], Z.shroud[3], Z.shroud[4]];
export const CB = [E.glass[0], E.glass[1], E.glass[2], E.ice[4], E.ice[5], E.ice[6]];
export function crystal(img, bx, by, ang, L, w, o = {}) { const R = o.R || CV, b = o.b ?? 2, tl = o.tl ?? Math.max(3, w * 0.9), dx = Math.sin(ang), dy = -Math.cos(ang), nx = -dy, ny = dx, hw0 = w / 2, seed = o.seed ?? 1, tap = o.taper ?? 1;
  const x0 = Math.floor(Math.min(bx, bx + dx * L) - w - 2), x1 = Math.ceil(Math.max(bx, bx + dx * L) + w + 2), y0 = Math.floor(Math.min(by, by + dy * L) - w - 2), y1 = Math.ceil(Math.max(by, by + dy * L) + w + 2);
  const sh = L - tl, hwAt = (a) => hw0 * (1 - (1 - tap) * Math.min(1, Math.max(0, a / Math.max(1, sh))));
  const stri = []; if (o.stri) for (let a = 4 + Math.floor(H(1, seed, 41) * 4); a < sh - 3; a += 5 + Math.floor(H(a, seed, 42) * 6)) stri.push(a);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + 0.5 - bx, py = y + 0.5 - by, a = px * dx + py * dy, c = px * nx + py * ny; if (a < -0.5 || a > L) continue;
    const hs = hwAt(Math.min(a, sh)), ap = o.apex ?? 0, lim = a < sh ? hs : hs * (L - a) / tl, cc = a < sh ? c : c - ap * hs * (a - sh) / tl; if (Math.abs(cc) > lim) continue; const u = (c + hs) / (2 * hs), term = a >= sh;
    let t; if (term) { const f = cc / Math.max(0.5, lim); t = f > 0.34 ? b + 2 : f > -0.3 ? b + 1 : b - 1; if (Math.abs(f - 0.34) < 0.5 / Math.max(1, lim) * 2 && lim > 2) t = b + 2; }
    else { t = u > 0.7 ? b + 1 : u > 0.26 ? b : b - 1; if (u > 0.7 && u < 0.8 && H(Math.floor(a / 3), 1, seed) > 0.4) t = b + 2;
      if (w >= 7 && Math.abs(u - 0.47) < 0.5 / (2 * hs) && H(Math.floor(a / 5), 2, seed) > 0.5) t = b + 1;                  // an internal reflection in long runs
      if (w >= 7 && u > 0.26 && u < 0.36 && H(Math.floor(a / 4), 3, seed) > 0.55) t = b - 1;                                // a dark core near the west face
      if (stri.some((s2) => Math.abs(a - s2) < 0.5) && u > 0.72 && u < 0.97) t -= 1; }
    if (o.phantom !== false && L > 12 && !term) { const pa = sh - (o.ph ?? Math.max(4, L * 0.22)), ptl = tl * 0.62, plim = hs * 0.62 * (pa + ptl - a) / ptl; if (a > pa && a < pa + ptl && Math.abs(Math.abs(c) - plim) < 0.55 && u > 0.2 && u < 0.86) t += 1; }
    if (a < 1.2 && o.foot !== false) t -= 1;
    img.px(x, y, idx(R, t)); } }
// a cluster of crystals breaking out of rock at the foot line yb: list of [dx, len, w, ang, R?]
export function cluster(img, cx, yb, list, o = {}) { list.forEach(([dx, L, w, ang, R], k) => crystal(img, cx + dx, yb, ang, L, w, { R: R || o.R || CV, b: o.b ?? 2, seed: k + (o.seed ?? 1), stri: L > 14 })); }
// rough Rise rock at the foot of a cluster: a lump of the stone ramp, lit on its upper-east, a few fracture lines
export function rock(img, x, yb, w, h, o = {}) { const seed = o.seed ?? 1, R = o.R || ST, b = o.b ?? 2;
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, th = Math.max(1, Math.round(h * Math.pow(Math.sin(u * Math.PI), 0.6) * (0.8 + 0.4 * H(i >> 2, seed, 3)))); for (let j = 0; j < th; j++) { const Y = yb - j; let t = b; if (j === th - 1) t += u > 0.45 ? 2 : 1; else if (j === th - 2 && u > 0.5) t += 1; if (j === 0) t -= 1; if (H(i >> 1, (Y >> 2), seed + 5) > 0.84) t -= 1; img.px(x + i, Y, idx(R, t)); } } }

// ---------------------------------------------------------------- bronze ward-bells
// a bell seen side-on: crown (canons), shoulder, waist with a cast glyph band, sound-bow, flared lip. Lit upper right, banded round.
export function bell(img, cx, y, h, o = {}) { const R = o.R || BZ, b = o.b ?? 3, w = o.w ?? Math.round(h * 0.98);
  const prof = (v) => { const hw = w / 2; return v < 0.1 ? hw * (0.5 + v * 1.6) : v < 0.68 ? hw * (0.66 + (v - 0.1) * 0.24) : hw * (0.8 + Math.pow((v - 0.68) / 0.32, 1.7) * 0.2); };
  const band = Math.round(h * 0.34), bow = Math.round(h * 0.8);
  for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, hw = prof(v), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - x0) / (x1 - x0); let t = b + cylTone(u); if (j === 0) t += 1; if (j === h - 1) t -= 1; else if (j === h - 2) t += 1;
      if (o.band !== false && (j === band || j === band + 4)) t -= 1; if (j === bow) t -= 1; if (j === bow + 1) t += 1; img.px(x, y + j, idx(R, t)); } }
  // a cast glyph band between two fillets: tiny raised runes, lit on their east
  if (o.band !== false && h >= 14) { const hw = prof((band + 2.5) / h); for (let x = Math.round(cx - hw) + 2; x < Math.round(cx + hw) - 2; x += 3) { if (H(x, y, 3) < 0.25) continue; over(img, x, y + band + 2, idx(R, b + 2)); over(img, x, y + band + 1, idx(R, b + 1)); over(img, x + 1, y + band + 3, idx(R, b - 1)); } }
  // canons: a loop on the crown
  for (let i = -2; i <= 2; i++) img.px(cx + i, y - 2, R[i > 0 ? 5 : 4]); img.px(cx - 2, y - 1, R[3]); img.px(cx + 2, y - 1, R[5]); img.px(cx - 1, y - 1, R[1]); img.px(cx + 1, y - 1, R[2]);
  if (o.clapper) { rc(img, cx - 1, y + h, 3, 2, IR[2]); img.px(cx + 1, y + h, IR[4]); } }

// ---------------------------------------------------------------- chain: flat links and edge links alternate along a polyline
// A flat link is a 5 x 3 ring (its eye shows what is behind it unless o.hole is a colour), an edge link a 3 px bar; a dark separation
// pixel under each link on its shadow side. o.clip(x, y) keeps the chain to where it is in sight (a chain wrapping round a stone).
export function chain(img, pts, o = {}) { const p = o.p ?? 3, R = o.R || IR, b = o.b ?? 3, hole = o.hole ?? null, clip = o.clip || (() => true); let last = -99, k = 0;
  const put = (x, y, c) => { if (clip(x, y)) img.px(x, y, c); };
  along(pts, (x, y, t, s, nx, ny, dx, dy) => { if (s - last < p) return; last = s; const flat = k++ % 2 === 0, horiz = Math.abs(dx) >= Math.abs(dy), X = Math.round(x), Y = Math.round(y);
    if (flat) { const pix = horiz ? [[-2, 0, 0], [-1, -1, 1], [0, -1, 2], [1, -1, 2], [2, 0, 1], [-1, 1, -1], [0, 1, -1], [1, 1, 0]] : [[0, -2, 1], [-1, -1, -1], [1, -1, 1], [-1, 0, -1], [1, 0, 2], [-1, 1, -1], [1, 1, 0], [0, 2, -1]];
      for (const [i, j, d] of pix) put(X + i, Y + j, idx(R, b + d)); if (hole) put(X, Y, hole); if (o.sep !== false) { if (horiz) { put(X - 1, Y + 2, R[0]); put(X, Y + 2, R[0]); } else put(X - 2, Y, R[0]); } }
    else { const pix = horiz ? [[-1, 0, 1], [0, 0, 2], [1, 0, 0]] : [[0, -1, 1], [0, 0, 2], [0, 1, 0]]; for (const [i, j, d] of pix) put(X + i, Y + j, idx(R, b + d)); if (o.sep !== false) { if (horiz) put(X, Y + 1, R[0]); else put(X - 1, Y, R[0]); } } }, 0.25); }
// the Duke's ochre chain (heavier links)
export const dukeChain = (img, pts, o = {}) => chain(img, pts, { R: OC, b: 2, p: 3.5, ...o });
// a padlock: a shackle loop over a body with a keyhole; s = 1 (7 x 9) or 2 (10 x 13); ochre-brass, dulled
export function padlock(img, x, y, s = 1) { const w = s > 1 ? 10 : 7, bh = s > 1 ? 8 : 5, sh = s > 1 ? 5 : 4;
  for (let j = 0; j < sh; j++) { const r = j === 0; for (const i of [1, w - 2]) img.px(x + i, y + j, IR[i > 2 ? 4 : 2]); if (r) for (let i = 2; i < w - 2; i++) img.px(x + i, y, IR[i > w / 2 ? 4 : 3]); }
  if (s > 1) { img.px(x + 2, y + 1, IR[1]); img.px(x + w - 3, y + 1, IR[1]); }
  for (let j = 0; j < bh; j++) for (let i = 0; i < w; i++) { if ((j === bh - 1) && (i === 0 || i === w - 1)) continue; let t = 2; if (j === 0) t = 4; else if (i === w - 1) t = 3; else if (i === 0 || j === bh - 1) t = 1; img.px(x + i, y + sh + j, OC[t]); }
  const kx = x + (w >> 1) - (s > 1 ? 1 : 0), ky = y + sh + (s > 1 ? 2 : 1); img.px(kx, ky, DP[0]); img.px(kx, ky + 1, DP[0]); if (s > 1) { img.px(kx, ky + 2, DP[0]); img.px(kx + 1, ky + 1, RB[3]); } }

// ---------------------------------------------------------------- cold blue fire (kept dim): separate licking tongues of the glass ramp's low
// steps over a bed of fuel, each swelling at the root, wavering and drawn out to a curled point; only a 2 px core touches the ice ramp. Fire
// carries no outline: it is painted after the outline (img._post), so it reads as light, not as a cut crystal. Returns the hot core [x, y].
// The fire's own body only: nothing round it is lit by it.
export function blueFire(img, cx, yb, h, w, o = {}) { const seed = o.seed ?? 1, n = o.tongues ?? 4, mid = Math.floor((n - 1) / 2);
  const T = []; for (let k = 0; k < n; k++) { const f = n === 1 ? 0 : k / (n - 1) - 0.5, tall = k === mid ? 1 : 0.45 + 0.35 * H(k, seed, 2);
    T.push({ x: cx + f * w * 0.86 + (H(k, seed, 5) - 0.5) * 1.5, th: Math.max(4, Math.round(h * tall)), tw: k === mid ? 2.8 : 1.7 + H(k, seed, 3) * 0.9,
      lean: f * 2.2 + (H(k, seed, 4) - 0.5) * 1.6, ph: H(k, seed, 6) * 6.28, main: k === mid }); }
  T.sort((p, q) => q.th - p.th);                                                 // tall tongues behind, short ones in front
  const paint = () => { for (const t of T) for (let j = 0; j < t.th; j++) { const v = j / t.th, hw = t.tw * (v < 0.28 ? 0.8 + v * 0.7 : Math.pow((1 - v) / 0.72, 1.15)),
      ox = t.lean * v * v + Math.sin(v * 5 + t.ph) * 0.9 * v;
    for (let x = Math.round(t.x + ox - hw); x <= Math.round(t.x + ox + hw - 0.01); x++) { const u = Math.abs(x + 0.5 - t.x - ox) / Math.max(0.5, hw);
      const c = u > 0.66 || v > 0.7 ? GL[1] : (u < 0.34 && v < 0.5 && t.main) || (u < 0.3 && v < 0.3) ? GL[3] : GL[2]; img.px(x, yb - j, c); } }
    for (const t of T.slice(0, 2)) { const x = Math.round(t.x + t.lean + Math.sin(5 + t.ph) * 0.9), y = yb - t.th - 2 - Math.round(H(t.th, seed, 7) * 2); img.px(x, y, GL[1]); img.px(x, y - 1, GL[1]); }
    const c0 = Math.round(cx); img.px(c0, yb, IC[4]); img.px(c0, yb - 1, IC[4]); img.px(c0 - 1, yb, GL[3]); img.px(c0 + 1, yb, GL[3]); };
  (img._post ||= []).push(paint);
  return [Math.round(cx), yb - Math.round(h * 0.3)]; }
// a bed of fuel: lumps of dark coal and spent crystal with violet embers in 2 px clusters
export function embers(img, x, yb, w, h, o = {}) { const seed = o.seed ?? 1; for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, th = Math.max(1, Math.round(h * Math.pow(Math.sin(u * Math.PI), 0.5))); for (let j = 0; j < th; j++) { const Y = yb - j, lump = H(i >> 1, Y >> 1, seed); img.px(x + i, Y, j === th - 1 ? (lump > 0.5 ? DP[3] : DP[2]) : lump > 0.7 ? DP[2] : DP[1]); } }
  for (let k = 0; k < Math.max(2, w / 5); k++) { const ex = x + 1 + Math.floor(H(k, seed, 4) * (w - 3)), ey = yb - Math.floor(H(k, seed, 5) * Math.max(1, h - 2)); over(img, ex, ey, GV[3]); over(img, ex + 1, ey, GV[2]); } }

// ---------------------------------------------------------------- oak, iron
// a squared oak timber, grain along its length, lit top +2 (or east +1 when upright), checks in short runs
export function oak(img, x, y, w, h, b = 3, o = {}) { const R = o.R || OK, vert = o.vert ?? h > w, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const al = vert ? j : i, ac = vert ? i : j, n = vert ? w : h; let t = b; const g = H(ac, Math.floor((al + H(ac, 7, seed) * 9) / 6), seed); if (g < 0.2) t -= 1;
    if (vert) { if (i === w - 1 && w > 2) t += 1; else if (i === 0 && w > 2) t -= 1; if (j === 0 && o.top !== false) t += 1; } else { if (j === 0 && o.top !== false) t += 2; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && o.east !== false) t += 1; }
    img.px(x + i, y + j, idx(R, t)); }
  const nC = o.checks ?? Math.round((vert ? h : w) / 16); for (let k = 0; k < nC; k++) { const len = 3 + Math.floor(H(k, seed, 31) * 4), n = vert ? w : h; if (n < 4) break; const ac = 1 + Math.floor(H(k, seed, 32) * (n - 3)), al = 1 + Math.floor(H(k, seed, 33) * Math.max(1, (vert ? h : w) - len - 2));
    for (let s = 0; s < len; s++) { if (vert) img.px(x + ac, y + al + s, R[0]); else img.px(x + al + s, y + ac, R[0]); } } }
// an oak member between two points (a brace, a rake), w thick, the upper side lit
export function beam(img, x0, y0, x1, y1, w, b = 3, o = {}) { const R = o.R || OK, L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L, nx = dy, ny = -dx, upS = ny < 0 || (ny === 0 && nx > 0) ? 1 : -1;
  for (let y = Math.floor(Math.min(y0, y1) - w); y <= Math.ceil(Math.max(y0, y1) + w); y++) for (let x = Math.floor(Math.min(x0, x1) - w); x <= Math.ceil(Math.max(x0, x1) + w); x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0, al = px * dx + py * dy, ac = (px * nx + py * ny) * upS; if (al < 0 || al > L || Math.abs(ac) > w / 2) continue;
    const v = (ac + w / 2) / w; img.px(x, y, idx(R, b + (v > 0.75 ? 1 : v < 0.3 ? -1 : 0))); } }
// an iron rod between two points, w 1..2, the upper/east pixel lit
export function rod(img, x0, y0, x1, y1, w = 2, o = {}) { const R = o.R || IR, b = o.b ?? 3; along([[x0, y0], [x1, y1]], (x, y, t, s, nx, ny) => { for (let q = 0; q < w; q++) img.px(Math.round(x + nx * (q - (w - 1) / 2) * -1), Math.round(y + ny * (q - (w - 1) / 2) * -1), idx(R, b + (w > 1 ? (q === 0 ? 1 : -1) : 0))); }, 0.3); }
// a flat iron strap; bolts every bp (lit head, dark foot)
export function strap(img, x, y, w, h, o = {}) { const vert = h > w, b = o.b ?? 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (vert) { if (i === w - 1) t += 1; else if (i === 0) t -= 1; } else { if (j === 0) t += 2; else if (j === h - 1) t -= 1; if (i === w - 1) t += 1; } img.px(x + i, y + j, idx(IR, t)); }
  if (o.bp) { if (vert) for (let j = 2; j < h - 1; j += o.bp) { img.px(x + (w >> 1), y + j, IR[5]); img.px(x + (w >> 1), y + j + 1, IR[1]); } else for (let i = 2; i < w - 1; i += o.bp) { img.px(x + i, y + (h >> 1), IR[5]); img.px(x + i + 1, y + (h >> 1), IR[1]); } } }

// ---------------------------------------------------------------- royal-blue cloth: folds in three tones falling from a line
// fills x0..x1 between yTop(x) and yBot(x); folds every `fp` px (a lit crest, a body, a dark trough), hem a step darker; R defaults to the glass ramp held low
export function cloth(img, x0, x1, yTop, yBot, o = {}) { const R = o.R || GL, b = o.b ?? 2, fp = o.fp ?? 5, seed = o.seed ?? 1;
  for (let x = x0; x < x1; x++) { const k = ((x - x0 + (o.ph ?? 0)) % fp + fp) % fp, t0 = k === fp - 2 ? b + 1 : k === 0 ? b - 1 : b; const ya = Math.round(yTop(x)), yb = Math.round(yBot(x));
    for (let y = ya; y <= yb; y++) { let t = t0; if (y === ya && o.topLit !== false) t = Math.max(t, b); if (y >= yb - 1) t -= 1; if (x === x1 - 1) t += 1; img.px(x, y, idx(R, cl(t, o.min ?? 1, o.max ?? 3))); } } }

// ---------------------------------------------------------------- a ward-lamp: a pierced bronze lantern (cap, finial ring, blue panes behind
// bars, a drip pan), lit dim from inside by its cold flame. Returns the flame's hot core.
export function wardLamp(img, cx, y, o = {}) { const w = o.w ?? 9, hw = w >> 1, gh = o.gh ?? 8;
  // ring and finial
  img.px(cx, y, BZ[4]); img.px(cx - 1, y + 1, BZ[3]); img.px(cx + 1, y + 1, BZ[5]); img.px(cx, y + 2, BZ[2]);
  // a domed cap in three steps
  for (let j = 0; j < 3; j++) for (let i = -1 - j; i <= 1 + j; i++) { const u = (i + 1 + j) / (3 + 2 * j); img.px(cx + i, y + 3 + j, BZ[cl(3 + (j === 0 ? 1 : 0) + (u > 0.66 ? 1 : u < 0.3 ? -1 : 0), 0, 6)]); }
  hl(img, cx - hw - 1, y + 6, w + 2, BZ[2]); img.px(cx + hw + 1, y + 6, BZ[4]); img.px(cx + hw, y + 6, BZ[4]);
  // the panes: cold glass, a dim flame inside
  const gy = y + 7; for (let j = 0; j < gh; j++) for (let i = -hw; i <= hw; i++) { const u = Math.abs(i) / hw, v = j / gh; let c = u > 0.66 ? GL[1] : v < 0.25 ? GL[1] : GL[2]; if (i === hw) c = MS[2]; if (i === -hw) c = BZ[1]; img.px(cx + i, gy + j, c); }
  if (!o.unlit) { const fy = gy + gh - 2; img.px(cx, fy, IC[4]); img.px(cx, fy - 1, IC[5]); img.px(cx, fy - 2, GL[3]); img.px(cx - 1, fy, GL[3]); img.px(cx + 1, fy, GL[3]); img.px(cx, fy + 1, BZ[2]); }
  for (const i of [-hw + 2, hw - 2]) for (let j = 0; j < gh; j++) img.px(cx + i, gy + j, BZ[i > 0 ? 3 : 1]);
  // the drip pan and a hanging knob
  hl(img, cx - hw - 1, gy + gh, w + 2, BZ[4]); hl(img, cx - hw, gy + gh + 1, w, BZ[2]); hl(img, cx - 1, gy + gh + 2, 3, BZ[1]);
  return [cx, gy + gh - 3]; }

// ---------------------------------------------------------------- a stepped round plinth (a drum seen side-on), steps from the floor up: [[w, h], ...]
export function steps(img, cx, yb, list, o = {}) { let y = yb; const R = o.R || PL, b = o.b ?? 3; list.forEach(([w, h], k) => { y -= h; const x = Math.round(cx - w / 2); drum(img, x, y, w, h, R, b - (k === 0 ? 1 : 0), { hi: 2 }); if (o.nose !== false) hl(img, x, y + h - 1, w, idx(R, b - 2)); }); return y; }
// a set finished sprite into a bigger picture; its flames join fl shifted
export function put(img, r, x, y, fl) { const im = r.img || r; img.blit(im, x, y); if (fl && r.flames) for (const [fx, fy] of r.flames) fl.push([fx + x, fy + y]); return im; }
