// Mages' Rise surface kit: painting on a square torus S (64 or 128), master ramps only (ENV / ZOMBIE / HERO), one light from the
// upper right (tops +, east faces +, west faces and feet -), hard bands, texture in 2..4 px clusters. The Rise is WARDS: ward-stone
// cut with glyphs whose grooves glow a faint cold violet (a 1..2 step lift in the cut, never a halo), brass ward-nails, interlace,
// ward-bells, crystal breaking out of the rock, and the Duke's dull ochre padlocked chains. Everything wraps both ways (P() writes
// modulo S). Floors keep row 0 as the lit walking crust and their last row a lit arris (the vertical wrap falls inside a lit line);
// ceilings keep their soffit on the last rows (the game shows a floor's top 32 rows and a ceiling's bottom 32 rows).
import { P, G, rect, line, lift, field, mkI, wrap, hash, idx, E, Z, HP, Img, tone, disc, ring, blot, settle } from '../lab/_surfaces_kit.mjs';
export { P, G, rect, line, lift, field, mkI, wrap, hash, idx, E, Z, HP, Img, tone, disc, ring, blot, settle };

// the Rise's ramps (docs/briefs/art-magesrise.md: Palette)
export const PL = E.pool, ST = E.stone, DP = E.deep, IR = E.iron, AU = E.gold, BZ = E.bronze, GV = E.glassV, GB = E.glass, IC = E.ice,
  OC = Z.ragB, MO = E.moon, CL = E.cloud, WD = E.wood, BK = E.bark, SK = E.sky, MI = E.mist, MB = E.marble, BN = Z.bone, SH = Z.shroud;
export const T = (im, x, y, R, t) => P(im, x, y, idx(R, t));
export const h3 = (a, b, s) => hash(a, b, s);
// a character grid on the torus: '.' leaves the pixel; pal maps a letter to a colour
export const glyph = (im, x, y, rows, pal) => rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } });
// roll a finished torus picture by (dx, dy) so its seam falls where the design is quiet
export function roll(im, dx, dy) { const S = im.w, o = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) o.d[y * S + x] = im.d[wrap(y - dy, S) * S + wrap(x - dx, S)]; return o; }

// ---------------------------------------------------------------- the ward script
// The Rise's own runes: a stave with branches, hooks and a closed ward-knot, never a Latin letter. 5 x 7 and 3 x 5.
export const RUNES = [
  '..#..|.#.#.|#.#.#|..#..|..#..|.###.|..#..',
  '#...#|.#.#.|..#..|.#.#.|#.#.#|..#..|..#..',
  '.###.|#...#|#.#.#|..#..|..#..|..#..|.###.',
  '..#..|..#..|#####|..#..|.#.#.|#...#|..#..',
  '#.#.#|#.#.#|.###.|..#..|..#..|.#...|#....',
  '..##.|..#.#|..##.|..#..|#.#..|.##..|..#..',
  '..#..|.###.|#.#.#|..#..|#.#.#|.###.|..#..',
  '#....|##...|#.#..|#..#.|#.#..|##...|#....',
  '..#..|.#.#.|..#..|#####|..#..|.#.#.|..#..',
  '###..|..#..|..#..|..###|..#..|..#..|###..',
  '..#..|#.#..|.##..|..#..|..##.|..#.#|..#..',
  '.#.#.|.#.#.|..#..|..#..|.###.|#.#.#|..#..',
];
export const RUNES_S = ['..#|.#.|##.|.#.|.##', '#.#|.#.|.#.|##.|..#', '.##|.#.|##.|.#.|.#.', '.#.|##.|.##|##.|.#.', '#.#|.#.|#.#|.#.|.#.', '.#.|#.#|.#.|#.#|.#.', '.#.|#.#|.#.|.#.|###', '#.#|.#.|###|.#.|#.#'];
// cut a rune into stone: the groove takes `groove` (a colour or fn(i, j)), the lip under each groove pixel catches the light (+lipUp)
export function cut(im, x, y, rows, groove, o = {}) {
  const cells = [], R = rows.split('|'); const isG = (i, j) => j >= 0 && j < R.length && i >= 0 && i < R[j].length && R[j][i] === '#';
  R.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') cells.push([i, j]); });
  if (o.lip !== false) for (const [i, j] of cells) { if (!isG(i, j + 1)) lift(im, x + i, y + j + 1, o.lipUp ?? 1); }
  for (const [i, j] of cells) P(im, x + i, y + j, typeof groove === 'function' ? groove(i, j) : groove);
  return cells;
}
// a ward glyph glowing faintly in its cut: the stave in glassV `b`, its two end rows a step down (the glow is in the groove, thin)
export const wardCut = (im, x, y, rune, b = 2, o = {}) => { const n = rune.split('|').length; return cut(im, x, y, rune, (i, j) => idx(GV, b - ((j === 0 || j === n - 1) && !o.even ? 0.6 : 0)), o); };
// a dead (unlit) glyph: a dark groove
export const deadCut = (im, x, y, rune, R = DP, b = 1, o = {}) => cut(im, x, y, rune, idx(R, b), o);
// an etched line between two points: a 1 px groove with its lit lower lip (for constellations and ward lines)
export function etch(im, x0, y0, x1, y1, c, lipUp = 1) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const pts = [];
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy, x = x0, y = y0;
  for (;;) { pts.push([x, y]); if (x === x1 && y === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x += sx; } if (e2 <= dx) { e += dx; y += sy; } }
  const on = new Set(pts.map(([a, b]) => wrap(a, im.w) + ',' + wrap(b, im.w)));
  if (lipUp) for (const [a, b] of pts) if (!on.has(wrap(a, im.w) + ',' + wrap(b + 1, im.w))) lift(im, a, b + 1, lipUp);
  for (const [a, b] of pts) P(im, a, b, c);
  return pts;
}

// ---------------------------------------------------------------- brass and iron
// a brass ward-nail head driven flush: s = 2 (2 x 2) or 3 (a domed 4 x 4 with its moon point), duller by `dull` steps
export function stud(im, x, y, s = 2, dull = 0) {
  if (s === 2) glyph(im, x, y, 'ab|cd', { a: idx(AU, 2 - dull), b: idx(AU, 3 - dull), c: idx(BZ, 1), d: idx(AU, 1.6 - dull) });
  else glyph(im, x, y, '.ab.|cdef|gdhi|.jj.', { a: idx(AU, 2 - dull), b: idx(AU, 2.4 - dull), c: idx(AU, 1 - dull), d: idx(AU, 2 - dull), e: idx(AU, 3.4 - dull), f: idx(AU, 2.4 - dull), g: idx(BZ, 1.4), h: idx(AU, 2.4 - dull), i: idx(AU, 1.6 - dull), j: idx(BZ, 1) });
}
// an iron staple / ring-bolt plate 4 x 4 with a dark eye
export function eyePlate(im, x, y, R = IR) { glyph(im, x, y, 'abbc|deec|dfgc|hhhi', { a: idx(R, 2), b: idx(R, 3), c: idx(R, 4), d: idx(R, 1), e: idx(R, 0), f: idx(R, 0), g: idx(R, 1), h: idx(R, 1), i: idx(R, 2) }); }

// ---------------------------------------------------------------- the Duke's chain (dull ochre) and padlock
// one link at (x, y) seen flat (k even: an open oval) or edge-on (k odd: a short bar); s (dy/dx) tips it to the chain's run
function link(im, x, y, k, s, R, b) {
  const pal = { a: idx(R, b + 0.6), b: idx(R, b + 1.2), c: idx(R, b - 0.6), d: idx(R, b + 0.6), e: idx(R, b - 1) };
  if (k % 2 === 0) {
    if (Math.abs(s) < 0.5) glyph(im, x - 2, y - 1, '.ab.|c..d|.ee.', pal);
    else if (Math.abs(s) < 2) glyph(im, x - 2, y - 2, s > 0 ? '.ab..|c..d.|.c..d|..ee.' : '..ab.|.c..d|c..d.|.ee..', pal);
    else glyph(im, x - 1, y - 2, '.b.|c.d|c.d|.e.', pal);
  } else {
    const q = { a: idx(R, b - 0.4), b: idx(R, b + 0.8), c: idx(R, b + 0.2) };
    if (Math.abs(s) < 0.5) glyph(im, x - 1, y, 'abc', q);
    else if (Math.abs(s) < 2) glyph(im, x - 1, y - 1, s > 0 ? 'a..|.b.|..c' : '..a|.b.|c..', q);
    else glyph(im, x, y - 1, 'a|b|c', q);
  }
}
// a heavy link (the Duke's gate chain): flat, an open oval 6 x 4; edge-on, a bar 4 x 2; tipped to the chain's run
function heavy(im, x, y, k, s, R, b) {
  const pal = { a: idx(R, b + 0.6), b: idx(R, b + 1.3), c: idx(R, b + 0.4), d: idx(R, b - 0.6), e: idx(R, b + 0.8), f: idx(R, b - 1.2), g: idx(R, b - 0.2) };
  if (k % 2 === 0) {
    if (Math.abs(s) < 0.5) glyph(im, x - 3, y - 2, '.abbc.|d....e|d....e|.ffff.', pal);
    else if (Math.abs(s) < 2) glyph(im, x - 3, y - 3, s > 0 ? '.ab...|d..c..|.d..e.|..d..e|...ff.' : '...bc.|..c..e|.a..e.|d..e..|.ff...', pal);
    else glyph(im, x - 2, y - 3, '.bc.|d..e|d..e|d..e|.ff.', pal);
  } else {
    if (Math.abs(s) < 0.5) glyph(im, x - 2, y - 1, 'abbc|gffg', pal);
    else if (Math.abs(s) < 2) glyph(im, x - 2, y - 2, s > 0 ? 'ab..|gbc.|.gfc|..gf' : '..bc|.bcf|abf.|gf..', pal);
    else glyph(im, x - 1, y - 2, 'bc|bc|gf|gf', pal);
  }
}
// a chain hung in a swag from (x0, y0) to (x1, y1), sagging `sag` px at its middle (a parabola: a short chain is close to one)
export function swag(im, x0, y0, x1, y1, sag, o = {}) {
  const R = o.R || OC, b = o.b ?? 2, pitch = o.pitch ?? (o.heavy ? 4.6 : 3.2), L = o.heavy ? heavy : link, yAt = (x) => { const u = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * u + 4 * sag * u * (1 - u); };
  let k = 0, x = x0; const pts = [];
  while (x <= x1) { const y = yAt(x), s = (yAt(x + 0.5) - yAt(x - 0.5)); pts.push([Math.round(x), Math.round(y), k, s]); x += Math.max(0.6, pitch / Math.sqrt(1 + s * s)); k++; }
  for (const [px, py, kk, s] of pts) if (kk % 2) L(im, px, py, kk, s, R, b);
  for (const [px, py, kk, s] of pts) if (!(kk % 2)) L(im, px, py, kk, s, R, b);
  return pts;
}
// a chain hanging straight down from (x, y) for len px (a loose end)
export function chainDown(im, x, y, len, o = {}) { const R = o.R || OC, b = o.b ?? 2; for (let j = 0, k = 0; j < len; j += o.heavy ? 4 : 3, k++) (o.heavy ? heavy : link)(im, x, y + j, k, 99, R, b); }
// the Duke's padlock: a dull ochre-brass body 6 x 6 under an iron shackle, a dark keyhole, lit upper right
export function padlock(im, x, y, o = {}) {
  glyph(im, x + 1, y, '.ab.|c..d|c..d', { a: idx(IR, 3), b: idx(IR, 4), c: idx(IR, 2), d: idx(IR, 3.6) });
  glyph(im, x, y + 3, 'abbbbc|deeeef|deghef|deehef|deeeef|iiiiij', { a: idx(OC, 2), b: idx(OC, 3), c: idx(AU, 1.4), d: idx(OC, 1), e: idx(OC, o.b ?? 2.2), f: idx(OC, 3), g: idx(DP, 0), h: idx(DP, 1), i: idx(OC, 0.6), j: idx(OC, 1.4) });
}

// ---------------------------------------------------------------- crystal
// a crystal prism rasterised at its own angle (nothing is a turned bitmap): root (x0, y0), axis angle `ang` (0 = straight up, +
// leans east), length L, width w; three long facets (west dark, face, east lit), a lit ridge, a pyramid tip. o.clip(x, y) -> false skips.
export function prism(im, x0, y0, L, w, ang, R, b, o = {}) {
  const ax = Math.sin(ang), ay = -Math.cos(ang), nx = -ay, ny = ax, tl = Math.max(2, w * (o.tip ?? 0.9)), hw = w / 2, out = [];
  const xs = [x0, x0 + ax * L - nx * hw, x0 + ax * L + nx * hw, x0 - nx * hw, x0 + nx * hw], ys = [y0, y0 + ay * L - ny * hw, y0 + ay * L + ny * hw, y0 - ny * hw, y0 + ny * hw];
  for (let y = Math.floor(Math.min(...ys)) - 1; y <= Math.ceil(Math.max(...ys)) + 1; y++) for (let x = Math.floor(Math.min(...xs)) - 1; x <= Math.ceil(Math.max(...xs)) + 1; x++) {
    const dx = x + 0.5 - x0, dy = y + 0.5 - y0, s = dx * ax + dy * ay, t = dx * nx + dy * ny;
    if (s < (o.s0 ?? 0) || s > L) continue; const lim = s > L - tl ? hw * (L - s) / tl : hw; if (Math.abs(t) > lim + 0.15) continue;
    if (o.clip && !o.clip(x, y)) continue;
    const u = t / hw, inTip = s > L - tl; let v;
    if (u > 0.34) v = b + 1; else if (u < -0.34) v = b - 1.2; else v = b;
    if (inTip) v += (u > -0.1 ? 1 : 0.3);
    if (u < -0.8) v -= 0.6;                                                                          // the dark west arris
    if (u > 0.15 && u <= 0.5 && s > L * 0.3 && !inTip) v = b + 2;                                    // the lit ridge between face and east facet
    T(im, x, y, R, v); out.push([x, y]);
  }
  return out;
}
// a cluster of prisms breaking out at a point: n prisms fanning between angles a0..a1, lengths and widths jittered by seed
export function cluster(im, x, y, n, L, w, a0, a1, R, b, seed, o = {}) {
  const order = []; for (let k = 0; k < n; k++) order.push(k); order.sort((p, q) => Math.abs(q - (n - 1) / 2) - Math.abs(p - (n - 1) / 2));   // the middle one last, in front
  for (const k of order) { const a = n === 1 ? (a0 + a1) / 2 : a0 + ((a1 - a0) * k) / (n - 1) + (h3(k, 1, seed) - 0.5) * 0.16, l = L * (0.55 + 0.45 * h3(k, 2, seed)) * (k === Math.floor(n / 2) ? 1.15 : 1),
      ww = Math.max(2, Math.round(w * (0.75 + 0.4 * h3(k, 3, seed)))), RR = o.ramps ? o.ramps[k % o.ramps.length] : R, bb = o.bs ? o.bs[k % o.bs.length] : b;
    prism(im, x + Math.round((h3(k, 4, seed) - 0.5) * 3), y, l, ww, a, RR, bb, o); }
}

// ---------------------------------------------------------------- a small bronze ward-bell, side-on
// its hook loop, crown, shoulder, waist, flared lip and the clapper ball under the mouth; w 6..12, h 7..12; lit upper right
export function bell(im, cx, top, w, h, o = {}) {
  const R = o.R || BZ, b = o.b ?? 3;
  glyph(im, cx - 1, top, 'ab|c.', { a: idx(IR, 2), b: idx(IR, 3), c: idx(IR, 1) });
  for (let j = 0; j < h; j++) { const v = j / (h - 1), half = (w / 2) * (v < 0.2 ? 0.5 + v * 1.5 : v < 0.72 ? 0.8 + (v - 0.2) * 0.12 : 0.86 + (v - 0.72) * 0.55);
    const x0 = Math.round(cx - half), x1 = Math.round(cx + half) - 1;
    for (let x = x0; x <= x1; x++) { const u = (x + 0.5 - cx) / half; let t = b + (u > 0.5 ? 1.2 : u > 0.1 ? 0.5 : u < -0.6 ? -1.3 : -0.3); if (j === 0) t += 0.3; if (j === h - 1) t = b - 1.6; if (o.band && j === Math.round(h * 0.6)) t -= 0.9; T(im, x, top + 2 + j, R, t); } }
  if (o.clapper !== false) glyph(im, cx - 1, top + 2 + h, 'ab', { a: idx(IR, 1), b: idx(IR, 3) });
}

// ---------------------------------------------------------------- masonry
// lay courses of blocks on the torus: hs the course heights (summing to S), len(j, n, v) -> the n-th block's length in course j;
// each block gets f(x, y, w, h, j, n, v) with v a stable value in [0,1)
export function courses(S, hs, len, f, seed = 1) {
  let y = 0; hs.forEach((h, j) => { let x = Math.floor(h3(j, 7, seed) * S), n = 0, done = 0;
    while (done < S) { let w = len(j, n, h3(n, j, seed)); if (done + w > S - 8) w = S - done; f(x, y, w, h, j, n, h3(n * 3 + 1, j * 5 + 2, seed)); x += w; done += w; n++; }
    y += h; });
}
// a dressed block: face tone b, lit top arris (+hi) and east arris (+e), dark foot, a 1 px joint (colour jt) on its west and top
export function block(im, x, y, w, h, R, b, o = {}) {
  const jt = o.jt ?? idx(R, b - 2), hi = o.hi ?? 1, e = o.e ?? 0.7;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c;
    if (i === 0 || j === 0) c = jt; else { let t = b + (o.t ? o.t(i, j) : 0); if (j === 1) t += hi; else if (j === h - 1) t -= 0.8; if (i === w - 1) t += e; else if (i === 1) t -= 0.4; c = idx(R, t); }
    P(im, x + i, y + j, c); }
}
// a chip off an arris: a 2..4 px bite of fresher, lighter stone with a dark under-edge, its top-east corner at (x, y)
export function chip(im, x, y, R, b, s = 3) { for (let j = 0; j < s - 1; j++) for (let i = 0; i < s - j; i++) T(im, x - i, y + j, R, b + 1); for (let i = 0; i < s - 1; i++) T(im, x - i, y + s - 1, R, b - 1); }
// the band tone of a cylinder seen side-on at u in [-1, 1] across it (east lit, falling off at the rim)
export const drumT = (u) => (u < -0.86 ? -1.8 : u < -0.5 ? -1 : u < -0.05 ? -0.3 : u < 0.45 ? 0.3 : u < 0.8 ? 1 : 0.4);
