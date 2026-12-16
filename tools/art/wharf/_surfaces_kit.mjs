// Drowned Wharf surface kit: painting on a square torus S (64 or 128), master ramps only (ENV / ZOMBIE / HERO), one light from
// the upper right (tops +, east faces +, west faces and feet -), hard bands, texture in 2..4 px clusters placed where water, tar and
// hands put them. The wharf is WATER-WORKED TIMBER and TIDE: tarred, caulked, clenched, lashed, salted, barnacled, weeded, silted.
// Everything here wraps both ways (P() writes modulo S). Floors keep row 0 as the lit walking crust and let the tile's last row be
// the same crust (so the vertical wrap falls INSIDE a lit band); ceilings keep their soffit on the last rows.
import { P, G, rect, line, lift, field, mkI, wrap, hash, idx, E, Z, HP, Img, tone } from '../lab/_surfaces_kit.mjs';
export { P, G, rect, line, lift, field, mkI, wrap, hash, idx, E, Z, HP, Img, tone };

// the wharf's ramps (docs/briefs/art-wharf.md: Palette)
export const TAR = E.bark, WD = E.wood, BL = Z.ragB, RG = Z.rag, LF = E.leaf, GR = E.grass, SL = Z.flesh, BN = Z.bone, EA = E.earth,
  DT = Z.dirt, WA = E.water, MI = E.mist, MO = E.moon, CL = E.cloud, IR = E.iron, RU = Z.rust, ST = E.stone, CU = HP.verdigris, DP = E.deep,
  GM = Z.gambeson, LM = E.limeH, HL = E.hall, FC = Z.fleshC;
export const T = (im, x, y, R, t) => P(im, x, y, idx(R, t));
// a character grid on the torus: '.' leaves the pixel; pal maps a letter to a colour
export const glyph = (im, x, y, rows, pal) => rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } });
// a value in [0,1) from integer coordinates (stable per piece)
export const h3 = (a, b, s) => hash(a, b, s);

// ---------------------------------------------------------------- timber
// grain along a horizontal board: dark streaks 5..18 long, never single pixels, with an occasional knot (a ring of 3 x 2)
export function grainH(im, x0, y0, w, h, R, b, seed, o = {}) {
  const n = o.n ?? Math.max(1, Math.round((w * h) / 70));
  for (let k = 0; k < n; k++) {
    const gy = y0 + 1 + Math.floor(h3(k, 1, seed) * Math.max(1, h - 2)), gx = x0 + Math.floor(h3(k, 2, seed) * w), len = 5 + Math.floor(h3(k, 3, seed) * 13);
    const d = h3(k, 4, seed) < 0.7 ? -0.8 : 0.6;
    for (let i = 0; i < len; i++) { const xx = gx + i; if (o.clip && (xx < x0 || xx >= x0 + w)) continue; T(im, xx, gy + (i > len * 0.6 && h3(k, 5, seed) < 0.4 ? 1 : 0), R, b + d); }
  }
  if (o.knot && w > 12 && h > 5) { const kx = x0 + 3 + Math.floor(h3(9, 9, seed) * (w - 7)), ky = y0 + 1 + Math.floor(h3(9, 8, seed) * (h - 4));
    glyph(im, kx, ky, '.ab.|cdde|.ff.', { a: idx(R, b - 0.6), b: idx(R, b - 0.6), c: idx(R, b - 0.8), d: idx(R, b - 1.8), e: idx(R, b + 0.6), f: idx(R, b - 0.6) }); }
}
// grain along an upright member (a post or a frame): the same, turned
export function grainV(im, x0, y0, w, h, R, b, seed, o = {}) {
  const n = o.n ?? Math.max(1, Math.round((w * h) / 70));
  for (let k = 0; k < n; k++) {
    const gx = x0 + 1 + Math.floor(h3(k, 1, seed) * Math.max(1, w - 2)), gy = y0 + Math.floor(h3(k, 2, seed) * h), len = 5 + Math.floor(h3(k, 3, seed) * 13), d = h3(k, 4, seed) < 0.7 ? -0.8 : 0.6;
    for (let j = 0; j < len; j++) { const yy = gy + j; if (o.clip && (yy < y0 || yy >= y0 + h)) continue; T(im, gx + (j > len * 0.6 && h3(k, 5, seed) < 0.4 ? 1 : 0), yy, R, b + d); }
  }
}
// a 2 x 2 clench-nail head (iron, rusting): lit upper right
export function clench(im, x, y, rusty = false) {
  if (rusty) glyph(im, x, y, 'ab|cd', { a: RU[1], b: RU[3], c: RU[0], d: RU[1] });
  else glyph(im, x, y, 'ab|cd', { a: IR[2], b: IR[4], c: IR[1], d: IR[2] });
}
// a treenail (oak peg) end, 2 x 2, a shade lighter than the face it is driven through
export function trenail(im, x, y, R, b) { glyph(im, x, y, 'ab|cd', { a: idx(R, b + 0.6), b: idx(R, b + 1.4), c: idx(R, b - 0.6), d: idx(R, b + 0.4) }); }
// an iron bolt with a square washer, 4 x 4
export function washer(im, x, y, R = IR) { glyph(im, x, y, 'abbc|deec|dfgc|hhhi', { a: R[2], b: R[3], c: R[4], d: R[1], e: R[2], f: R[3], g: R[4], h: R[0], i: R[1] }); }
// a rust run 2 wide, down from (x, y)
export function rustRun(im, x, y, len) { for (let j = 0; j < len; j++) { T(im, x, y + j, RU, j < len - 3 ? 1 : 0.4); if (j < len - 2) T(im, x + 1, y + j, RU, j < 3 ? 2 : 1); } }
// a tar run: glossy black bead hanging from a seam, a moon point on its east edge near the top
export function tarRun(im, x, y, len) { for (let j = 0; j < len; j++) { T(im, x, y + j, TAR, 0); if (j < len - 1) T(im, x + 1, y + j, TAR, j === 1 ? 4 : 0.6); } T(im, x, y + len, TAR, 0); T(im, x + 1, y + len, TAR, 0); }

// ---------------------------------------------------------------- tide life
// barnacles seen side-on: a little volcano of plates, lit east, the dark mouth on top. s = 3 (2 x 3 wide), 4, 5
const BARN = {
  3: '.a.|bcd',
  4: '.ae.|bfcd|bbcd',
  5: '.aee.|bfgcd|bbccd',
};
export function barnacle(im, x, y, s = 4, b = 2) {
  glyph(im, x, y, BARN[s], { a: idx(BN, b + 0.6), e: idx(BN, b + 1.2), b: idx(BN, b - 1), c: idx(BN, b), d: idx(BN, b + 1), f: idx(BN, b - 1.6), g: idx(BN, b - 1.6) });
}
// a mussel hanging from its byssus: a blue-black shell, umbo up, the pearly lip on its east edge. v = 0..2 picks the size
const MUS = ['.a.|abc|abc|dbc|.d.', '.aa.|abbc|abbc|abbc|dbbc|.dd.', '.a..|abc.|abbc|abbc|dbbc|.dbc|..d.'];
export function mussel(im, x, y, v = 0, lit = 0) {
  glyph(im, x, y, MUS[v % 3], { a: idx(WA, 1 + lit), b: idx(WA, 0), c: lit > 0.5 ? idx(CL, 4) : idx(CL, 3), d: idx(DP, 1) });
}
// an oyster shell lying in section: a rough flat crescent w x h, lit top, dark underside, a growth ridge
export function oyster(im, x, y, w, h, seed, b = 2) {
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, th = Math.max(1, Math.round(h * Math.sin(Math.PI * Math.min(1, u * 1.15)) + (h3(i >> 1, 3, seed) < 0.3 ? -1 : 0))), lift0 = Math.round((1 - Math.sin(Math.PI * u)) * (h3(1, 2, seed) < 0.5 ? 1 : 0));
    for (let j = 0; j < th; j++) { const yy = y + lift0 + j; let t = b; if (j === 0) t += 1.1; else if (j === th - 1) t -= 1.2; if (i === w - 1) t += 0.6; if (j > 0 && j < th - 1 && (i + seed) % 4 === 0) t -= 0.6; T(im, x + i, yy, BN, t); } }
}
// a weed strand hanging from (x, y): 2 px wide at the root tapering to 1, swaying; R the ramp, b the base tone
export function strand(im, x, y, len, R, b, seed, o = {}) {
  const sway = o.sway ?? 1.6, ph = h3(seed, 7, 3) * 6.28;
  for (let j = 0; j < len; j++) { const sx = Math.round(Math.sin(j * 0.22 + ph) * sway * Math.min(1, j / 6)), w = j < len * 0.65 ? 2 : 1;
    for (let i = 0; i < w; i++) T(im, x + sx + i, y + j, R, b + (i === w - 1 && w > 1 ? 0.8 : 0) - (j > len - 3 ? 0.8 : 0)); }
}

// ---------------------------------------------------------------- stone and silt
// a rounded water-worn stone, rx x ry, lit from the upper right in three bands; wet = a moon glint cluster on its shoulder
export function pebble(im, cx, cy, rx, ry, R, b, o = {}) {
  for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
    const u = (x + 0.5) / (rx + 0.5), v = (y + 0.5) / (ry + 0.5), d = u * u + v * v; if (d > 1) continue;
    const l = u * 0.55 - v * 0.8; let t = b + (l > 0.45 ? 1 : l > -0.05 ? 0 : l > -0.55 ? -1 : -1.6);
    if (d > 0.72 && v > 0.2) t -= 0.6;
    T(im, cx + x, cy + y, R, t);
  }
  if (o.wet && rx >= 2) { const gx = cx + Math.max(0, Math.round(rx * 0.3)), gy = cy - ry + (ry > 2 ? 1 : 0); P(im, gx, gy, idx(MO, o.wet > 1 ? 1 : 0)); P(im, gx + 1, gy, idx(CL, 5)); if (rx >= 4) P(im, gx - 1, gy, idx(CL, 4)); }
}
// a level glint: a thin moon line on standing water or wet tar, broken into dashes (never single pixels)
export function glint(im, x, y, len, seed, R = CL, t = 4) {
  let i = 0; while (i < len) { const on = 3 + Math.floor(h3(i, 1, seed) * 6), off = 2 + Math.floor(h3(i, 2, seed) * 5); for (let k = 0; k < on && i + k < len; k++) T(im, x + i + k, y, R, t); i += on + off; }
}

// ---------------------------------------------------------------- rope and iron
// a laid hemp rope running horizontally, 3 px thick: the strands show as a diagonal lay (lit upper right)
export function ropeH(im, x, y, len, R = RG, b = 2.4) {
  for (let i = 0; i < len; i++) { const k = (i + 3) % 3;
    T(im, x + i, y, R, b + (k === 0 ? 1.2 : k === 1 ? 0.4 : -0.4)); T(im, x + i, y + 1, R, b + (k === 2 ? 1 : k === 0 ? -0.2 : 0)); T(im, x + i, y + 2, R, b - 1.2 + (k === 1 ? 0.5 : 0)); }
}
// a lashing of n turns round an upright w wide: diagonal turns lit on their upper side
export function lashing(im, x, y, w, n, R = RG, b = 2.4) {
  for (let t = 0; t < n; t++) for (let i = -1; i <= w; i++) { const yy = y + t * 3 + Math.round(i * 0.25); T(im, x + i, yy, R, b + 1 + (i >= w - 2 ? 0.4 : 0) - (i < 1 ? 0.8 : 0)); T(im, x + i, yy + 1, R, b - 0.2 - (i < 1 ? 0.8 : 0)); T(im, x + i, yy + 2, R, b - 1.4); }
}
// a horizontal chain of oval links (side links 5 x 3, end-on links 4 x 1)
export function chainH(im, x, y, len, R = IR, b = 3) {
  for (let i = 0; i < len; i += 7) {
    glyph(im, x + i, y, '.ab..|c..d.|.ee..', { a: idx(R, b + 0.6), b: idx(R, b + 1.2), c: idx(R, b - 0.6), d: idx(R, b + 0.6), e: idx(R, b - 1) });
    glyph(im, x + i + 4, y + 1, 'abc', { a: idx(R, b - 0.4), b: idx(R, b + 0.8), c: idx(R, b + 0.2) });
  }
}
// a plain cylinder band index for an upright of width w (the castle's cylTone: dark west, lit east, falling off at the rim)
export const cyl = (i, w) => { const u = (i + 0.5) / w; return u < 0.12 ? -1.6 : u < 0.3 ? -0.8 : u < 0.58 ? 0 : u < 0.82 ? 0.8 : u < 0.93 ? 1.4 : 0.2; };
// a horizontal cylinder (a spar or a rope seen side-on) rows tone: lit near the top, dark under
export const cylH = (j, h) => { const v = (j + 0.5) / h; return v < 0.14 ? 0.4 : v < 0.38 ? 1.2 : v < 0.62 ? 0.4 : v < 0.84 ? -0.5 : -1.4; };
// roll a finished torus picture by (dx, dy): the seam then falls where the design is quiet (a rolled torus is the same texture)
export function roll(im, dx, dy) { const S = im.w, o = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) o.d[y * S + x] = im.d[wrap(y - dy, S) * S + wrap(x - dx, S)]; return o; }
