// Dukes’ Row • The Duke in effigy
// Painted with the atelier (panels/_atelier.mjs) in passes: silhouette, structure, secondary forms, light, material, age,
// detail, clean-up; built the way the Row's own library is built (tools/art/dukesrow/_bgobj_kit.mjs, docs/DUKESROW_ART.md):
// honey STUCCO with painted quoins, CREAM dressings (cornices, architraves, pilasters, keystones), VERMICULATED rustication,
// dull gilt (gold 1-3, one gold 4 glint at most, never gold 5), lead in the livery's blue-grey, plum velvet, clipped yew and
// box, warm light only in one dim window. The Duke's own: his arms (a small key under a coronet, kept clear of the Gilded
// Key he picks up), his periwig, his gilt half-mask and his great shears. A little neglected: moss in the gilt, damp at the
// foot, rain runs, a stray sprig. No letters, no numerals, no stars. One light: the moon, upper right. Nothing within 72 px
// of the floor makes a lit level edge longer than 48 px, and nothing stands on the walk: the topiary is raised on its own
// pedestals and the bays' sills are over his head.
//   shrine  the Duke in effigy: his lead statue in robes of state, his hands on the grounded shears, in a shell-headed
//           niche; a stucco aedicule of fluted cream pilasters with gilt capitals under a segmental pediment carrying his
//           arms in a laurel; either side a vermiculated pedestal with a spiral of clipped yew in a lead Versailles box
//   bayA    a Venetian window of the piano nobile: an arched light between two narrow ones, plum curtains and a dim warm
//           room behind the middle sashes, the side lights dark; the sill over his head on consoles, a panelled apron
//   bayB    a shell-headed niche over his head with a lead campana urn and a clipped ball of box in it
//   pier    a garden gate-pier of vermiculated rustication crowned with a stone pineapple
//   stdA    the Duke's achievement on a lozenge board: his arms (the key on a grey shield) under the coronet in a
//           laurel of dull gilt, in a black moulded frame with a dull gilt fillet, hung on a cord from a hook
//   stdB    his livery: grey silk bordered in dull gilt, the coronet over the small key, a scalloped foot with a bullion
//           fringe and corner tassels, on a rod with pineapple finials
import { cell, cloth, sculpt, despeckle, audit, ix, ON, Img, ENV as E, hash, fbm, lerp, clamp } from './_atelier.mjs';
import { PHOBOS as P, ZOMBIE as Z } from '../palette.mjs';

const LS = E.lampstone, CR = E.creamH, GD = E.gold, ST = E.stone, CP = E.carpetPool, LF = E.leaf, GR = E.grass, GG = E.glassG, FS = E.firestone, HL = E.hall, IR = E.iron, BK = E.bark, EA = E.earth;
const DR = [LS[1], LS[2], BK[4], CR[0], CR[1], CR[2]];                         // dressings: cream over the honey darks (the Row's own)
const STU = [LS[1], LS[2], Z.fleshC[1], LS[3], EA[5], LS[4], LS[5]];          // stucco: the honey face LS 3 (#5a3d32) with its weathered patches a half-step under,
                                                                                // LS 2 (#3a262a) only for damp and the shadows cornices cast
const GILT = [GD[0], GD[1], GD[2], GD[2]];                                     // dull gilt, never over gold 2 in the room (gold 3 only as the one glint)
const GILT4 = [GD[0], GD[1], GD[2], GD[3]];                                    // the livery's rod keeps its own (stdB is approved as it stands)
const LEAD = [ST[1], ST[2], ST[3], ST[4], ST[5]];                              // lead, the livery's grey
const YEW = [LF[0], LF[1], LF[2], LF[3], GR[3], GR[4]], BOX = [LF[1], GR[1], GR[2], GR[3], GR[4], GR[5]];
const PLUM = [CP[0], CP[1], CP[2], CP[3], CP[4]];
const RP = P.rope, INKS = HL[0], LX = 0.612, LY = -0.791;                      // the moon's way across the wall: up and to the right
const at = (R, t) => R[clamp(Math.round(t), 0, R.length - 1)];
const WH = new Map(); for (const R of [STU, DR, LEAD, GILT, YEW, BOX, PLUM, HL, IR, GG, FS, RP]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };   // a colour stepped along its own material
function shadeOn(img, fn, k = 1, box) { const [x0, y0, x1, y1] = box || [0, 0, img.w, img.h]; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = img.get(x, y); if (c >>> 24 && fn(x, y)) img.px(x, y, lit(c, -k)); } }

// ================================================================ the Row's materials
// stucco over [x0, x1) x [y0, y1): a flat honey face with a few broad trowelled patches a half-step either way (never
// speckle), the damp risen at its foot (o.damp rows), kept to o.in(x, y)
function stucco(img, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 3, b = o.b ?? 3, damp = o.damp ?? 0;
  // the damp: a tide-line `damp` rows up, level in lengths of 11-17 px that sit a row up or down from each other (no long level
  // edge), under it the wall a step dark (#3a262a), the last rows darker; over it here and there a capillary run creeping a few
  // rows higher, 2 px wide, never a ragged hill line
  const run = (x) => { const k = Math.floor(x / 2); return hash(k, 7, sd) < 0.06 ? 2 + Math.floor(hash(k, 8, sd) * 5) : 0; };
  const tide = (x) => { const k = Math.floor((x + sd * 5) / 14); return k % 2 ? 1 : hash(k, 9, sd) < 0.5 ? 0 : -1; };
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (o.in && !o.in(x, y)) continue;
    let t = b; const n = fbm(x / 44, y / 17, sd, 3), m = fbm(x / 12, y / 6, sd + 5, 2);
    if (n > 0.68 && m > 0.3) t -= 1;
    if (damp && (y >= y1 - damp - tide(x) || y >= y1 - damp - run(x))) t = y >= y1 - 3 ? b - 3 : b - 2;
    img.px(x, y, at(STU, t)); }
}
// painted quoins up an edge of stucco: flat cream paint in long and short blocks running in from x (side 1: east, -1:
// west), the painted joints a step dark, the paint flaked away in places (no relief, no lit edge)
function quoins(img, x, y0, y1, side, o = {}) {
  const qh = o.qh ?? 11, L = o.long ?? 12, S = o.short ?? 8, sd = o.seed ?? 6, rows = Math.floor((y1 - y0) / qh);
  // where the paint has gone: three or four larger losses at the arris (a ragged bite from the edge in), the rest clean
  const lost = new Set(); for (let k = 0; lost.size < Math.min(4, Math.max(3, rows >> 2)) && k < 40; k++) lost.add(1 + Math.floor(hash(k, 3, sd) * Math.max(1, rows - 1)));
  const loss = (row, i, ry, len) => { if (!lost.has(row)) return false; const a = 2 + Math.floor(hash(row, 4, sd) * 3), b = 3 + Math.floor(hash(row, 5, sd) * 4), y0r = 1 + Math.floor(hash(row, 6, sd) * Math.max(1, qh - b - 1));
    return ry >= y0r && ry < y0r + b && i < a + (ry === y0r || ry === y0r + b - 1 ? -1 : 0); };
  for (let y = y0; y < y1; y++) { const d = y1 - 1 - y, row = Math.floor(d / qh), ry = qh - 1 - (d - row * qh), len = row & 1 ? S : L;
    for (let i = 0; i < len; i++) { const xx = x + side * i, c = img.get(xx, y); if (!(c >>> 24)) continue;
      if (ry === 0 || i === len - 1) { img.px(xx, y, lit(c, -1)); continue; }
      if (loss(row, i, ry, len)) continue;
      img.px(xx, y, CR[1]); } }
}
// vermiculated rustication over [x0, x1) x [y0, y1): big blocks ch tall (o.quoin: long and short in turn, the short ones
// set in 3 px a side), deep V-joints (the upper and east chamfers lit, the lower and west dark), a smooth drafted margin
// round each face, and the face sunk and worm-tracked the way the Row's large pieces are (dukesrow/_large_kit.mjs): a
// labyrinth, the zero set of a few warped cosines of one short wavelength in random directions, so dense that it reads as
// a worn texture and never as marks; each channel's lower lip takes the moon, the face is in shade under the margin, and
// lone pixels are cleaned away. Returns the course tops
function vermic(img, x0, y0, x1, y1, o = {}) {
  const ch = o.ch ?? 28, mg = o.margin ?? 4, sd = o.seed ?? 2, b = o.b ?? 2.6, kk = (2 * Math.PI) / (o.lam ?? 3.6), tops = [], W = x1 - x0, H = y1 - y0;
  const ws = []; for (let q = 0; q < 5; q++) ws.push([Math.cos(hash(q, sd, 1) * Math.PI), Math.sin(hash(q, sd, 1) * Math.PI), hash(q, sd, 2) * 6.28]);
  const f = (i, j) => { const wx = i + 1.6 * Math.sin(j * 0.45 + sd), wy = j + 1.6 * Math.sin(i * 0.4 + sd * 2); let v = 0; for (const [a, c, p] of ws) v += Math.cos(kk * (wx * a + wy * c) + p); return v; };
  const G = new Uint8Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) G[j * W + i] = f(i, j) < 0 ? 1 : 0;
  for (let pass = 0; pass < 2; pass++) for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = G[j * W + i]; let n = 0;
    for (const [a, c] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (a >= 0 && c >= 0 && a < W && c < H && G[c * W + a] === v) n++; if (n === 0) G[j * W + i] = 1 - v; }
  const g = (x, y) => (x < x0 || y < y0 || x >= x1 || y >= y1 ? 0 : G[(y - y0) * W + x - x0]);
  for (let y = y0; y < y1; y++) { const d = y1 - 1 - y, row = Math.floor(d / ch), ry = ch - 1 - (d - row * ch), inset = o.quoin && row & 1 ? 3 : 0, xa = x0 + inset, w = W - 2 * inset;
    if (ry === 0) tops.push(y);
    const bb = b - (hash(row, 1, sd) < 0.25 ? 0.8 : 0), fb = bb - 0.4;   // now and then a block a step darker with the weather
    for (let x = xa; x < xa + w; x++) { const lu = x - xa; let t = bb + 0.6;
      if (ry === ch - 1 || y === y1 - 1) t = bb - 2.2; else if (ry === ch - 2) t = bb - 1.2; else if (ry === 0) t = bb + 0.6; else if (ry === 1) t = bb;
      else if (lu === 0) t = bb - 1.4; else if (lu === 1) t = bb - 0.8; else if (lu === w - 1) t = bb + 1.4; else if (lu === w - 2) t = bb + 0.9;
      else if (lu >= mg && lu < w - mg && ry >= mg && ry < ch - mg) { const c = g(x, y);
        t = c ? fb - 1 : g(x, y - 1) ? fb + 1 : fb; if (lu === mg || ry === mg) t = Math.min(t, fb - 0.6); if (!c && lu === w - mg - 1) t += 0.6; }
      img.px(x, y, at(LS, t)); } }
  return tops;
}
// clipped yew or box in mask M: lit by how far the moon reaches in from the upper right, shaded toward the lower left, the
// top edge lit; inside, broad lumps of growth and single leaves caught by the moon on a jittered scatter (never in rows),
// each with its shadow under-left; the clipping marks in short paired dashes
function clipped(img, M, R, o = {}) {
  const bb = M.bounds(); if (!bb) return; const b = o.b ?? 2.4, sd = o.seed ?? 3, ins = (x, y) => M.a(x, y);
  for (let y = bb.y; y < bb.y + bb.h; y++) for (let x = bb.x; x < bb.x + bb.w; x++) { if (!ins(x, y)) continue;
    let ul = 0; for (let k = 1; k <= 4; k++) { if (!ins(x + k, y - k)) break; ul = k; } let sh = 0; for (let k = 1; k <= 3; k++) { if (!ins(x - k, y + k)) break; sh = k; }
    let t = b + (ul === 0 ? 2.1 : ul === 1 ? 1.2 : ul <= 3 ? 0.5 : 0) - (sh === 0 ? 1.2 : sh === 1 ? 0.6 : 0);
    if (!ins(x, y - 1)) t = Math.max(t, b + 1.4);
    if (ul > 1 && sh > 0) { const nm = fbm(x / 9, y / 5, sd + 5, 2); t += nm < 0.36 ? -0.8 : 0;
      const gy = Math.floor(y / 4), gx = Math.floor((x + (gy % 3) * 2) / 5); if (hash(gx, gy, sd) > (o.marks ?? 0.45)) { const jx = gx * 5 - (gy % 3) * 2 + 1 + Math.floor(hash(gx, gy, sd + 1) * 3), jy = gy * 4 + Math.floor(hash(gx, gy, sd + 2) * 2), dx = x - jx, dy = y - jy;
        if ((dx === 0 || dx === 1) && dy === 0) t = b + 1.3; else if (dx === -1 && dy === 1) t = b - 1; } }
    img.px(x, y, at(R, t)); }
}
// a lathe-turned body about x = cx from row y0 to y1, radius rOf(y): each pixel lit by the true normal of the surface of
// revolution in hard bands; col(x, y, band, u, v) gives its colour (band -2..2, u -1..1 across, v 0..1 down)
function lathe(img, cx, y0, y1, rOf, col) {
  const r = (y) => (y < y0 || y > y1 ? 0 : Math.max(0, rOf(y + 0.5)));
  for (let y = y0; y <= y1; y++) { const R = r(y); if (R < 0.5) continue; const dr = (r(y + 1) - r(y - 1)) / 2;
    for (let x = Math.round(cx - R); x < Math.round(cx + R); x++) { const u = clamp((x + 0.5 - cx) / R, -0.999, 0.999), nz = Math.sqrt(1 - u * u), l = (u * 0.48 + dr * 0.62 + nz * 0.62) / Math.hypot(u, dr, nz);
      const band = l > 0.86 ? 2 : l > 0.58 ? 1 : l > 0.2 ? 0 : l > -0.2 ? -1 : -2, c = col(x, y, band, u, (y - y0) / Math.max(1, y1 - y0)); if (c) img.px(x, y, c); } }
}
// a shell-headed niche: its head a scallop of convex ribs fanned from the hinge at (cx, ys), each lit on the flank that
// looks at the moon, the furrows between dark and deeper toward the hinge, the scalloped lip catching the light; its back
// below painted plum, in the shade of its head and of the east jamb; an architrave of cream fasciae round it lit where they
// look at the moon; a plain keystone. Returns inside(x, y) (> 0 inside)
function shellNiche(img, cx, ys, r, foot, o = {}) {
  const n = o.ribs ?? 13, A = 7;
  const inN = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - ys; return y >= foot ? -99 : dy < 0 ? r - Math.hypot(dx, dy) : r - Math.abs(dx); };
  for (let y = ys - r - A - 1; y < foot; y++) for (let x = cx - r - A - 1; x <= cx + r + A; x++) { const d = inN(x, y);
    if (d > 0) {
      if (y < ys) { const dx = x + 0.5 - cx, dy = y + 0.5 - ys, dd = Math.hypot(dx, dy), th = Math.atan2(dx, -dy), f = (th + Math.PI / 2) / Math.PI * n, q = f - Math.floor(f);
        // the hood is CONCAVE: its west half faces the moon (base 3), its east half a step down (base 2); each rib's crest and
        // moonward flank at the base, its other flank a step under, the furrows two under; deep in the hollow by the hinge the
        // ribs die into shade; a 2 px shadow under the archivolt, the lip scalloped into it one lobe per rib
        const bs = dx < 0 ? 3 : 2, moonward = dx < 0 ? q < 0.5 : q > 0.5, dent = 2 * (1 - Math.sin(q * Math.PI));
        let t = q < 0.14 || q > 0.86 ? bs - 2 : moonward ? bs : bs - 1;
        if (dd < r * 0.3) t = bs - 2; else if (dd < r * 0.46) t = Math.min(t, bs - 1);
        if (dd > r - 2 - dent) t = 1;
        img.px(x, y, DR[clamp(t, 0, 4)]); }
      else { const east = x + 0.5 > cx; img.px(x, y, PLUM[(east && d < 7) || y < ys + 7 ? 0 : 1]); }
      continue; }
    if (d > -A) { const q = -d, dx = x + 0.5 - cx, dy = y + 0.5 - ys, l = Math.hypot(dx, dy) || 1, nx = dy < 0 ? dx / l : Math.sign(dx), ny = dy < 0 ? dy / l : 0, Lo = nx * LX + ny * LY;
      img.px(x, y, DR[q < 1.5 ? 1 : q < 3 ? (Lo > 0.2 ? 4 : 2) : q < 5 ? 3 : q < 6 ? (Lo > 0.2 ? 4 : 3) : 2]); } }
  const ky = ys - r - A - 2; for (let y = ky; y < ky + 12; y++) for (let x = cx - 4; x < cx + 4; x++) img.px(x, y, DR[x >= cx + 2 ? 4 : x === cx - 4 ? 2 : 3]);
  return inN;
}
// a cornice band from x0 to x1 at row y: rows of the profile (tone on DR, or 'g' a gilt fillet, or 'd' dentils), the ends
// returned (the east end lit), the top jointed every J px so no lit line runs unbroken; its shadow on the wall under it
function band(img, x0, x1, y, prof, o = {}) {
  const J = o.joint ?? 36, sd = o.seed ?? 5;
  prof.forEach((p, j) => { for (let x = x0; x < x1; x++) { let c;
      if (p === 'g') c = fbm(x / 5, y + j, sd, 2) > 0.62 ? GILT[1] : GILT[2];
      else if (p === 'd') { const lx = (x - x0) % 5; c = lx < 3 ? DR[lx === 2 ? 4 : 3] : DR[1]; }
      else { let t = Math.min(p, 3); if (x === x0) t = Math.min(t, 2); if (x >= x1 - 2 && p >= 3 && j > 0) t = 4; if (j === 0 && x > x0 + 2 && (x - x0 + (o.jo ?? 0)) % J === 0) t = 1; c = DR[clamp(t, 0, 5)]; }
      img.px(x, y + j, c); } });
  if (o.shadow !== false) shadeOn(img, (x, yy) => yy - (y + prof.length) < (o.sh ?? 2) && x >= x0 && x < x1, 2, [x0, y + prof.length, x1, y + prof.length + (o.sh ?? 2)]);
  return y + prof.length;
}

// a segmental pediment whose chord runs x0..x1 on row yb, rising `rise`: its raking cornice a moulding 8 px deep (lit where it
// looks at the moon, never on the flat of its crown), a stucco tympanum inside with the cornice's shadow on its west side
function segPediment(img, x0, x1, yb, rise, sd = 13) {
  const cx = (x0 + x1) / 2, hc = (x1 - x0) / 2, pr = (hc * hc + rise * rise) / (2 * rise), pcy = yb - rise + pr;
  for (let y = yb - rise - 1; y < yb; y++) for (let x = Math.floor(x0) - 1; x <= x1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - pcy); if (d > pr) continue;
    const rim = pr - d, Lo = ((x + 0.5 - cx) * LX + (y + 0.5 - pcy) * LY) / d, crown = Math.abs(x + 0.5 - cx) < hc * 0.2;
    if (rim >= 8) { const n = fbm(x / 44, y / 17, sd, 3); img.px(x, y, at(STU, (n > 0.62 ? 2 : 3) - (rim < 11 && x < cx ? 2 : 0))); continue; }
    img.px(x, y, DR[rim < 2 ? (Lo > 0.3 && !crown ? 4 : 3) : rim < 3 ? 2 : rim < 5 ? (Lo > 0.25 && !crown ? 4 : 3) : rim < 6 ? 1 : rim < 7 ? 3 : 1]); }
  return { cx, pr, pcy };
}

// ================================================================ the Duke's arms
// a ducal coronet (a circlet and its strawberry leaves) and the key, as character grids, drawn small and dull
const CORONET = ['.#...#...#.', '###.###.###', '.#########.', '###########', '#.#.#.#.#.#', '###########'];
const KEY = ['.###.', '#...#', '#...#', '.###.', '..#..', '..#..', '..#..', '..#..', '..##.', '..#..', '..###'];
function stamp(img, G, x, y, R, o = {}) { G.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') { const top = !(G[j - 1] && G[j - 1][i] === '#') || row[i + 1] !== '#'; img.px(x + i, y + j, R[clamp((o.b ?? 1) + (top ? 1 : 0) - (j === G.length - 1 ? 1 : 0), 0, R.length - 1)]); } }); }
// a laurel of dull gilt round (cx, cy): a 1 px stem up each side on an ellipse (rx, ry) from the foot, `n` pairs of 2 x 3 leaves set
// along it (the long way along the stem, one leaf outside it and one inside), the stems crossed under the foot and tied there
function laurel(img, cx, cy, rx, ry, o = {}) {
  const n = o.n ?? 6, a1 = o.reach ?? 2.0, G = GILT;
  const pt = (s, a) => [cx + s * Math.sin(a) * rx, cy + Math.cos(a) * ry];   // a = 0 at the foot, rising up the side
  for (const s of [-1, 1]) {
    for (let y = Math.round(cy + ry) + 2; y >= Math.round(cy + Math.cos(a1) * ry); y--) { const c = clamp((y + 0.5 - cy) / ry, -1, 1), a = Math.acos(c); if (a < 0.12 || a > a1) continue; img.px(Math.round(cx + s * Math.sin(a) * rx - 0.5), y, G[1]); }
    for (let a = -0.3; a < 0.2; a += 0.05) { const [x, y] = pt(-s, a); img.px(Math.round(x - 0.5), Math.round(y), G[1]); }   // the stem's end crossing the other under the foot
    for (let k = 0; k < n; k++) { const a = 0.35 + (k / (n - 1)) * (a1 - 0.45), [x, y] = pt(s, a), tx = Math.cos(a) * s, ty = -Math.sin(a), vert = Math.abs(ty) > Math.abs(tx) * 0.8;
      for (const side of [1, -1]) { const nx = side * s * Math.cos(a), ny = side * Math.sin(a) * (rx / ry), L = Math.hypot(nx, ny) || 1, ox = Math.round(x - 0.5 + (nx / L) * 2), oy = Math.round(y + (ny / L) * 2) - (vert ? 1 : 0);
        const w = vert ? 2 : 3, h = vert ? 3 : 2, east = ox > cx;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const tip = vert ? j === 0 : (s > 0 ? i === w - 1 : i === 0); img.px(ox + i, oy + j, G[tip ? 1 : (east ? (i === w - 1 ? 2 : 1) : (i === w - 1 ? 1 : 0)) + (side > 0 ? 0 : 0)]); } } } }
  const fy = Math.round(cy + ry) + 1; img.rect(cx - 1, fy, 2, 2, G[1]); img.px(cx, fy, G[2]);   // the tie
}
// his arms in the pediment: an oval of the livery's grey with the key on it, a moulded frame of dull gilt, the coronet
// over it, a laurel of gilt leaves round its lower half
function arms(img, cx, cy) {
  const rx = 8, ry = 10;
  for (let y = cy - ry - 3; y <= cy + ry + 3; y++) for (let x = cx - rx - 3; x <= cx + rx + 3; x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = Math.hypot(dx, dy);
    if (d <= 1) { img.px(x, y, LEAD[1 + (dx > 0.35 && dy < 0.1 ? 1 : 0) - (dx < -0.55 ? 1 : 0)]); continue; }
    if (Math.hypot((x + 0.5 - cx) / (rx + 2.2), (y + 0.5 - cy) / (ry + 2.2)) <= 1) { const Lo = (dx * LX + dy * LY) / d; img.px(x, y, GILT[Lo > 0.35 ? 3 : Lo > -0.35 ? 2 : 1]); } }
  stamp(img, KEY, cx - 2, cy - 5, GILT, { b: 1 });
  stamp(img, CORONET, cx - 5, cy - ry - 9, GILT, { b: 1 });
  laurel(img, cx, cy, rx + 5, ry + 4, { n: 5, reach: 1.9 });
}

// ================================================================ the Duke
// the Duke in effigy, cast in lead a head and a half over life (102 px: Straker is 64) in robes of state: his mantle falling
// from his shoulders behind him in deep folds; a long coat with great cuffs over a long waistcoat; breeches, stockings,
// buckled shoes; his full-bottomed periwig; the gilt half-mask across his eyes; both hands on the bows of his great shears,
// grounded a little open before him. Built part over part, back to front (each nearer part lays a dark line along the older
// work beside it, on the side away from the moon). Units are his own (68 tall), scaled 1.5
function duke(cx, F) {
  const W = 320, H = 288, L = new Img(W, H), s = 1.5, X = (a) => cx + a * s, Y = (b) => F - b * s;
  const poly = (pts) => { const m = new Img(W, H); m.poly(pts.map(([a, b]) => [X(a), Y(b)]), ON); return m; };
  const ell = (a, b, rx, ry) => { const m = new Img(W, H); m.ellipse(X(a), Y(b), rx * s, ry * s, ON); return m; };
  const seg = (a0, b0, a1, b1, w) => { const m = new Img(W, H), x0 = X(a0), y0 = Y(b0), x1 = X(a1), y1 = Y(b1), hw = (w * s) / 2, ex = x1 - x0, ey = y1 - y0, e2 = ex * ex + ey * ey || 1;
    for (let y = Math.floor(Math.min(y0, y1) - hw - 1); y <= Math.max(y0, y1) + hw + 1; y++) for (let x = Math.floor(Math.min(x0, x1) - hw - 1); x <= Math.max(x0, x1) + hw + 1; x++) {
      const px = x + 0.5 - x0, py = y + 0.5 - y0, t = clamp((px * ex + py * ey) / e2), qx = px - ex * t, qy = py - ey * t; if (qx * qx + qy * qy <= hw * hw) m.px(x, y, ON); }
    return m; };
  const union = (...ms) => { const m = new Img(W, H); for (const k of ms) for (let i = 0; i < m.d.length; i++) if (k.d[i] >>> 24) m.d[i] = ON; return m; };
  const part = (m, o, R = LEAD) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!m.a(x, y) && L.a(x, y) && (m.a(x + 1, y) || m.a(x, y - 1))) L.px(x, y, R[0]); sculpt(L, m, R, o); return m; };
  const cast = { bevel: 3, base: 0.5, contrast: 0.56 }, cloth = { bevel: 4, base: 0.46, contrast: 0.5 };
  // the mantle of state gathered behind his west shoulder: it hangs down his back and spreads only on the west, where it falls
  // in deep folds to the pedestal (below his elbow, so the plum of the niche shows through the angle of his arm)
  const hwM = (v) => lerp(7, 15, clamp((40 - v) / 40));
  part(poly([[-11, 50], [-5, 50], [-5, 40], [-6, 20], [-4.2, 0.2], [-8, 1.2], [-12.6, 0.2], [-16.6, 1.4], [-20.2, 0.3], [-19.8, 4], [-18.6, 12], [-19, 15],
    [-17, 24], [-14.4, 31], [-11.6, 34], [-11.2, 42]]),
    { bevel: 5, base: 0.4, contrast: 0.5, fn: (x, y, v) => { const vv = (F - y) / s, dx = (x + 0.5 - cx) / s, u = (dx + 5) / hwM(vv); return v + 0.18 * Math.sin(u * Math.PI * 2.6 + 0.4) * clamp((36 - vv) / 10); } });
  // legs in white stockings (calves, knees), buckled shoes turned out, breeches to the knee
  part(poly([[-7.6, 2], [-3.6, 2], [-3.2, 9], [-3, 13], [-3.4, 19.5], [-8.4, 19.5], [-8.8, 14], [-8.2, 9]]), { ...cast, base: 0.5 });
  part(poly([[3.8, 2], [7.8, 2], [8.4, 9], [9, 14], [8.6, 19.5], [3.4, 19.5], [3.2, 13], [3.4, 9]]), { ...cast, base: 0.64 });
  part(poly([[-11, 0], [-3, 0], [-3, 2.4], [-8, 2.6]]), { ...cast, bevel: 2, base: 0.4 });
  part(poly([[3, 0], [12, 0], [10.5, 2.6], [4, 2.4]]), { ...cast, bevel: 2, base: 0.52 });
  part(poly([[-9, 18], [9, 18], [9.4, 27], [-9.4, 27]]), { ...cloth, base: 0.44 });
  // the long waistcoat; the coat open over it, square at the shoulder (three px past the wig's lappets), its stiffened skirts flared to the knee
  part(poly([[-3.4, 49], [3.4, 49], [4, 30], [2.6, 26.5], [-2.6, 26.5], [-4, 30]]), { ...cloth, base: 0.54 });
  part(union(poly([[-11, 50], [-3, 50], [-3.6, 36], [-6.6, 18.5], [-15.5, 18.5], [-13.6, 27], [-10, 36], [-10.6, 44]]), poly([[-13.2, 51.4], [-3, 51.4], [-3, 47], [-13.6, 46.6]])), { ...cloth, bevel: 5, base: 0.42 });
  part(union(poly([[11, 50], [3, 50], [3.6, 36], [6.6, 18.5], [15.5, 18.5], [13.6, 27], [10, 36], [10.6, 44]]), poly([[13.2, 51.4], [3, 51.4], [3, 47], [13.6, 46.6]])), { ...cloth, bevel: 5, base: 0.54 });
  // the west fist on his hip, the elbow out (the angle of the arm open to the niche's plum); the east arm down to the shears' handles
  part(seg(-10, 47, -19.5, 39, 7), { ...cloth, base: 0.42 }); part(seg(-19.5, 39, -13.5, 33.6, 6), { ...cloth, base: 0.4 });
  part(poly([[-17.8, 38.6], [-13.8, 33.4], [-10.8, 35.6], [-14.6, 40.8]]), { ...cloth, bevel: 2, base: 0.5 }); part(ell(-11, 33.4, 2, 2), { ...cast, bevel: 2, base: 0.56 });
  part(seg(10.2, 47, 13.6, 37.5, 7), { ...cloth, base: 0.56 }); part(seg(13.6, 37.5, 15.8, 32, 6), { ...cloth, base: 0.58 });
  part(poly([[12.4, 36], [17.8, 35.4], [17.6, 31], [13.6, 31.4]]), { ...cloth, bevel: 2, base: 0.62 });
  // the jabot of lace, the neck, the face turned a little to the moon
  part(poly([[-2.6, 53], [2.6, 53], [3.2, 48.5], [1.6, 44.6], [-1.6, 44.6], [-3.2, 48.5]]), { ...cast, bevel: 2, base: 0.64 });
  part(poly([[-1.6, 53.6], [1.6, 53.6], [1.4, 51.4], [-1.4, 51.4]]), { ...cast, bevel: 1, base: 0.5 });
  const face = ell(0.3, 57.8, 3.5, 5); part(face, { ...cast, bevel: 3, base: 0.56, dome: 0.25 });
  // the full-bottomed periwig: its crown, the curls framing the face, the lappets on his shoulders and breast
  const wig = union(ell(0, 63.4, 7.8, 4.8), ell(-3.4, 66.4, 4.2, 2.6), ell(3.6, 66.6, 4, 2.4),
    poly([[-4.2, 61], [-8, 64.5], [-10.4, 59], [-10.4, 51], [-9.2, 46], [-5, 45.2], [-3, 50], [-3.4, 56]]),
    poly([[4.4, 61], [8.2, 64.5], [10.2, 59], [10, 52.5], [8.6, 49.4], [4.6, 50.4], [3.4, 56]]));
  const fc = ell(0.3, 57.4, 3.2, 4.6); for (let i = 0; i < wig.d.length; i++) if (fc.d[i] >>> 24) wig.d[i] = 0;
  part(wig, { bevel: 3, base: 0.44, contrast: 0.5 });
  for (let y = Math.round(Y(68)); y < Math.round(Y(45)); y++) for (let x = cx - 18; x < cx + 18; x++) { if (!wig.a(x, y)) continue;   // ringlets: columns of curls, each a lit crown over a drilled shadow
    const col = Math.floor((x - cx + 60) / 3), ph = (y + col * 2) % 5, sub = (x - cx + 60) % 3, c = L.get(x, y);
    if (ph === 0 && sub !== 2) L.px(x, y, lit(c, 1)); else if ((ph === 3 || ph === 4) && sub === 0) L.px(x, y, lit(c, -1)); else if (sub === 2 && ph === 4) L.px(x, y, lit(c, -1)); }
  // the east fist, over the shears' handles
  const fx = Math.round(X(16.4)), fy = Math.round(Y(29.8));
  // neglect: a rain run down the wig and coat
  for (let y = Math.round(Y(64)); y < Math.round(Y(24)); y++) { const x = Math.round(X(-6.4)), c = L.get(x, y); if (c >>> 24 && LEAD.includes(c) && hash(x, y >> 2, 5) < 0.8) L.px(x, y, lit(c, -1)); }
  // the great shears grounded at his east side, CLOSED (as Ormolu's own): two gilt handles splayed in a V out of his fist, closing
  // to 1 px each just over a 3 x 3 gilt boss (the rivet), and under it the two blades shut into one wedge, 4 px at the rivet to a
  // 1 px point on the die: the back dark gilt to the west, the cutting edge lit to the east, a dark seam where the blades meet
  // over their first half; a third handle, two thirds blade
  { const hy0 = fy - 9, ry = hy0 + 21, gy = F - 1, nh = ry - hy0;
    for (let y = hy0; y < ry; y++) { const q = (y - hy0) / nh;
      if (q >= 0.8) { L.px(fx - 1, y, GILT[1]); L.px(fx, y, IR[0]); L.px(fx + 1, y, GILT[2]); continue; }
      const xw = Math.round(lerp(fx - 3, fx - 2, q / 0.8)), xe = Math.round(lerp(fx + 2, fx + 1, q / 0.8));
      L.px(xw, y, GILT[0]); L.px(xw + 1, y, GILT[1]); L.px(xe, y, GILT[1]); L.px(xe + 1, y, GILT[2]); }
    for (let j = 0; j < 3; j++) for (let i = -1; i <= 1; i++) L.px(fx + i, ry + j, GILT[j === 2 ? (i === 1 ? 1 : 0) : i === -1 ? 1 : 2]);   // the rivet's boss
    for (let y = ry + 3, k = 0; y <= gy; y++, k++) { const q = k / (gy - ry - 3), w = q < 0.27 ? 4 : q < 0.55 ? 3 : q < 0.82 ? 2 : 1, x0 = w === 4 ? fx - 1 : fx;
      const cols = w === 4 ? [GILT[0], GILT[1], IR[0], GILT[2]] : w === 3 ? [GILT[0], IR[0], GILT[2]] : w === 2 ? [GILT[1], GILT[2]] : [GILT[2]];
      cols.forEach((c, i) => L.px(x0 + i, y, c)); } }
  part(ell(16.4, 29.8, 2.2, 2), { ...cast, bevel: 2, base: 0.66 });
  despeckle(L);
  // the detail, after the clean-up: the gilt half-mask (a peaked brow, two dark eye holes, its east tip lit), the nose's shade,
  // the mouth set hard, the lit chin; the waistcoat's buttons; moss
  const my = Math.round(Y(60.2)), xa = Math.round(X(-3.6)), xb = Math.round(X(3.8));
  L.px(cx - 1, my - 1, GILT[1]); L.px(cx, my - 1, GILT[2]);
  for (let x = xa; x <= xb; x++) { L.px(x, my, x < cx - 2 ? GILT[1] : GILT[2]); L.px(x, my + 1, x > cx + 1 ? GILT[2] : GILT[1]); if (x > xa && x < xb) L.px(x, my + 2, x < cx - 1 ? GILT[0] : GILT[1]); }
  L.glint = [xb + 1, my];                                                                    // the shrine's one glint, on the mask's east tip (set after the clean-up)
  for (const ex of [Math.round(X(-1.8)) - 1, Math.round(X(1.9))]) for (const dy of [1, 2]) { L.px(ex, my + dy, ST[0]); L.px(ex + 1, my + dy, ST[0]); }   // 2 x 2 eyeholes
  L.px(cx, my + 3, ST[2]); L.px(cx + 1, my + 3, ST[4]); L.hline(cx - 2, cx + 1, Math.round(Y(55.2)), ST[1]); L.px(cx + 1, Math.round(Y(54)), ST[4]);
  for (let v = 46; v > 37; v -= 3.2) { const y = Math.round(Y(v)); L.px(cx, y, ST[5]); L.px(cx, y + 1, ST[2]); }
  for (const [a, b] of [[-11.8, 50.4], [11.2, 50.8]]) { const x = Math.round(X(a)), y = Math.round(Y(b)); L.px(x, y, GR[2]); L.px(x + 1, y, GR[3]); L.px(x, y + 1, GR[1]); }
  L.outline(LEAD[0]);
  return L;
}

// ================================================================ the shrine: the Duke in effigy
// a fluted cream pilaster at px from y0 (its capital's abacus) to y1 (the foot of its base): the capital gilt, two rows of
// acanthus with the volutes curling out at the corners under a cream abacus, a gilt astragal; the shaft fluted (each flute
// lit on its west wall, dark on its east), the flutes stopped short of capital and base; an attic base of two tori
function pilaster(img, px, y0, y1) {
  const hw = 7, cap = 17, bse = 8, G = (t) => GILT[clamp(t, 0, 3)];
  for (let i = -hw - 3; i < hw + 3; i++) { img.px(px + i, y0, DR[1]); img.px(px + i, y0 + 1, DR[i >= hw ? 4 : 3]); img.px(px + i, y0 + 2, DR[i >= hw + 1 ? 3 : 2]); }   // the abacus under the architrave's shadow
  for (let i = -hw - 1; i < hw + 1; i++) img.px(px + i, y0 + 3, DR[1]);                                                                   // its soffit
  // two rows of acanthus, the lower in front of the upper and half a leaf along: each leaf's tip curled out over a dark
  // hollow, its rib and its east half catching the moon, a dark groove between it and the next
  const leaves = (jt, jb, c0) => { for (let j = jt; j <= jb; j++) for (let i = -hw; i < hw; i++) { const k = Math.round((i - c0) / 5), dx = i - (c0 + k * 5), dj = j - jt; let t;
      if (dj === 0) { if (Math.abs(dx) > 1) continue; t = dx + 2; }
      else if (dj === 1) t = dx === 0 || dx === 1 ? 1 : 0;
      else t = dx === -2 ? 0 : dx === -1 ? 1 : dx === 0 ? 2 : dx === 1 ? (dj < 4 ? 3 : 2) : 1;
      img.px(px + i, y0 + j, G(t - (j === jb ? 1 : 0))); } };
  leaves(4, 12, -5); leaves(9, 15, -8);
  for (const s of [-1, 1]) { const vx = px + (s < 0 ? -hw - 3 : hw - 1);   // the volutes: rings curled under the abacus's corners
    for (const [i, j, t] of [[1, 4, 2], [2, 4, s > 0 ? 3 : 2], [0, 5, 1], [3, 5, 2], [0, 6, 1], [2, 6, 0], [3, 6, 1], [1, 7, 1], [2, 7, 0]]) img.px(vx + i, y0 + j, G(t)); }
  for (let i = -hw; i < hw; i++) img.px(px + i, y0 + 16, G(i >= hw - 3 ? 2 : 1));                                                       // the astragal
  for (let y = y0 + cap; y < y1 - bse; y++) for (let i = -hw; i < hw; i++) { const k = i + hw, stop = y < y0 + cap + 5 || y > y1 - bse - 6; let t = 3;
    if (k === 0) t = 2; else if (k === 2 * hw - 1) t = 4; else if (!stop && k % 4 === 1) t = 4; else if (!stop && k % 4 === 2) t = 1;
    img.px(px + i, y, DR[t]); }
  [[2, 3], [1, 1], [2, 3], [3, 2]].reduce((y, [h, t], n) => { for (let j = 0; j < h; j++) for (let i = -hw - 2; i < hw + 2; i++) img.px(px + i, y + j, DR[n === 1 ? 1 : i >= hw ? 4 : (j === 0 && n !== 3 ? 3 : t)]); return y + h; }, y1 - bse);
}
// the Duke's pedestal: a cream die with a sunk panel (nothing on it), as wide as all that stands on it (his mantle's hem, his
// shoes, the shears' points: 64 px), a moulded cap and a base, all a step under the niche's architrave; no level row in the lit
// tone (its top is 74 px over the floor), the light on its east returns
function pedestal(img, cx, F, base) {
  const hw = 32, W = 2 * hw;
  for (let y = F; y < base; y++) for (let x = cx - hw; x < cx + hw; x++) { const j = y - F, i = x - (cx - hw); let t;
    if (j < 2) t = 3; else if (j < 4) t = i >= W - 2 ? 3 : 2; else if (j < 7) t = i >= W - 3 ? 4 : 3;   // the cap's top unlit to its end (no speck of light beside the shears' point)
    else if (j >= base - F - 6) t = j === base - F - 6 ? 2 : j === base - F - 1 && i < W / 2 ? 1 : i >= W - 3 ? 3 : 2;   // its foot's west half in its own shadow
    else { const pin = i > 9 && i < W - 10 && j > 10 && j < base - F - 11; t = pin ? (i === 10 || j === 11 ? 1 : (i === W - 11 ? 3 : 2)) : (i === 0 ? 2 : i >= W - 2 ? 4 : 3); }
    img.px(x, y, DR[t]); }
}
// a spiral of clipped yew the way the Row's own is clipped (sf_spiral_caisse): a stack of bulging buns, each tier set a little to
// the other side of the one under it (the spiral), drawn from the top down so every tier shows its crest lit by the moon and its
// underside in shade over the crest of the next; inside, tight clusters of leaves (2-3 px) lit or shaded with the tier, no dashes
function yew(img, cx, yb, w, h, nT, sd) {
  const th = h / nT;
  for (let k = nT - 1; k >= 0; k--) { const q = (k + 0.5) / nT, yc = yb - (k + 0.5) * th, hw = (w / 2) * (1 - q * 0.78) + 1.5, off = (k % 2 ? 1 : -1) * Math.min(2, hw * 0.18), M = new Img(img.w, img.h);
    M.ellipse(cx + off, yc, hw, th * 0.72, ON); clipped(img, M, YEW, { seed: sd + k, b: 2.2, marks: 2 });
    const bb = M.bounds(); if (!bb) continue;
    for (let gy = bb.y + 1; gy < bb.y + bb.h - 1; gy += 3) for (let gx = bb.x + 1; gx < bb.x + bb.w - 1; gx += 3) { const x = gx + Math.floor(hash(gx, gy, sd) * 2), y = gy + Math.floor(hash(gy, gx, sd + 1) * 2);
      if (hash(x, y, sd + 2) < 0.45 || !M.a(x, y) || !M.a(x + 1, y) || !M.a(x, y + 1) || !M.a(x - 1, y) || !M.a(x, y - 1)) continue;
      const c = img.get(x, y), [, ci] = WH.get(c) || [0, 2], d = ci >= 3 ? 1 : ci <= 1 ? -1 : (hash(x, y, sd + 3) < 0.5 ? 1 : -1);
      for (const [i, j] of [[0, 0], [1, 0], [0, 1]]) img.px(x + i, y + j, at(YEW, ci + d)); } }
}
// a lead Versailles box with its foot at (cx, yb): boarded panels between corner posts, two dull gilt bands, a ball on each
// post, livery grey
function caisse(img, cx, yb, w, h) {
  const x0 = Math.round(cx - w / 2), x1 = x0 + w, y0 = yb - h;
  for (let y = y0; y < yb - 2; y++) for (let x = x0; x < x1; x++) { const lx = x - x0, post = lx < 3 || lx >= w - 3; let t = post ? (lx === w - 1 || lx === 2 ? 3 : lx === 0 ? 1 : 2) : ((lx - 3) % 4 === 0 ? 1 : 2); if (y === y0) t += 1; img.px(x, y, LEAD[clamp(t, 0, 4)]); }
  for (const gy of [y0 + 3, yb - 6]) for (let x = x0 + 3; x < x1 - 3; x++) img.px(x, gy, x >= x1 - 6 ? GILT[2] : GILT[1]);
  for (const fx of [x0, x1 - 3]) { img.rect(fx, yb - 2, 3, 2, LEAD[0]); img.rect(fx, y0 - 3, 3, 3, GILT[1]); img.px(fx + 2, y0 - 3, GILT[2]); img.px(fx + 1, y0 - 3, GILT[2]); img.px(fx, y0 - 1, GILT[0]); }
}
// a wing of the shrine: a vermiculated pedestal on a dark plinth, a cream cap, a lead box on it, a spiral of clipped yew
function wing(img, wx, floor, seed) {
  for (let y = floor - 18; y < floor; y++) for (let x = wx - 18; x < wx + 18; x++) img.px(x, y, at(STU, y === floor - 18 || (x - wx + 18) % 18 === 0 ? 0 : 1));   // the plinth, dark (never a step)
  vermic(img, wx - 16, floor - 78, wx + 16, floor - 18, { ch: 30, quoin: true, seed: 20 + seed });
  band(img, wx - 19, wx + 19, floor - 88, [4, 3, 1, 3, 3, 2, 1, 3, 2, 1], { joint: 99, sh: 2 });
  caisse(img, wx, floor - 88, 24, 20);
  yew(img, wx, floor - 108, 26, 74, 6, 7 + seed * 11);
}
function shrine(img) {
  const cx = 160, base = 262, floor = 288, ys = 148, nr = 46, F = 214;
  // ---------------------------------------------------------------- 1-2. silhouette and structure: the aedicule's wall, the niche
  stucco(img, 64, 72, 256, base, { seed: 7, damp: 6 });   // from the entablature down: over it only the pediment, whose raking cornice is the skyline
  quoins(img, 64, 92, base, 1, { seed: 3 }); quoins(img, 255, 92, base, -1, { seed: 4 });
  const inN = shellNiche(img, cx, ys, nr, base, { ribs: 13 });
  // ---------------------------------------------------------------- 3. the Duke on his pedestal, his shadow on the niche's back
  pedestal(img, cx, F, base);
  const D = duke(cx, F);
  shadeOn(img, (x, y) => !D.a(x, y) && D.a(x + 5, y - 7) && inN(x, y) > 0, 1, [cx - 50, ys - 50, cx + 50, base]);
  img.blit(D, 0, 0);
  // ---------------------------------------------------------------- 4. the order: fluted pilasters with gilt capitals, the entablature, the segmental pediment
  const ey = band(img, 58, 262, 72, [4, 3, 3, 1, 'd', 'd', 2, 1], { joint: 34, jo: 7, sh: 0 });
  stucco(img, 60, ey, 260, ey + 6, { seed: 12 }); for (let x = 60; x < 260; x++) { if ((x >= 101 && x < 106) || (x >= 203 && x < 210)) continue; img.px(x, ey + 2, GILT[1]); }   // the frieze and its gilt fillet (held dull: never brighter than a ledge), whole but for two worn gaps
  band(img, 60, 260, ey + 6, [1, 3, 3, 1, 3, 2], { joint: 40, jo: 19, sh: 3 });
  for (const s of [-1, 1]) pilaster(img, cx + s * 72, 92, base);
  const { pcy, pr } = segPediment(img, cx - 89.8, cx + 89.8, 72, 48);
  for (let y = 24; y < 72; y++) for (const x0 of [74, 112, 150, 188, 226]) { const d = Math.hypot(x0 + 0.5 - cx, y + 0.5 - pcy); if (d <= pr && d > pr - 2) img.px(x0, y, DR[1]); }   // the raking cornice jointed
  arms(img, cx, 54);
  // ---------------------------------------------------------------- 5. the wings: topiary raised on vermiculated pedestals, clear of the walk
  wing(img, cx - 128, floor, 1); wing(img, cx + 128, floor, 2);
  // ---------------------------------------------------------------- 6. the plinth course the aedicule stands on: dark, jointed, no lit nosing
  for (let y = base; y < floor; y++) for (let x = 60; x < 260; x++) { const j = y - base, k = x - 60; img.px(x, y, at(STU, j === floor - base - 1 || (k + (j > 12 ? 17 : 0)) % 34 === 0 || j === 12 ? 0 : 1)); }
  // ---------------------------------------------------------------- 7. age: rain runs from the cornice down the stucco, damp in the plinth
  for (const [x, y, len] of [[70, 92, 40], [246, 92, 26], [104, 92, 18], [208, 92, 30]]) for (let j = 0; j < len; j++) for (let i = 0; i < (j < len / 2 ? 2 : 1); i++) { const X = x + i + Math.round(Math.sin(j * 0.3) * 0.6), Y = y + j, c = img.get(X, Y); if (STU.includes(c) && hash(X >> 1, Y >> 2, 9) < 0.85) img.px(X, Y, lit(c, -1)); }
  done(img, 'dukesrow shrine', (im) => {
    im.px(D.glint[0], D.glint[1], GD[3]);
    for (const [x, y] of [[cx - 78, 98], [cx + 75, 100]]) { im.px(x, y, GR[2]); im.px(x + 1, y, GR[3]); im.px(x, y + 1, GR[2]); }   // moss in the capitals' gilt
    for (const [x, y, dir] of [[cx - 135, 150, -1], [cx + 133, 164, 1]]) for (let k = 0; k < 4; k++) im.px(x + dir * k, y - (k >> 1), YEW[k > 1 ? 4 : 3]);   // a sprig each, unclipped
  });
}

// ================================================================ bay A: a Venetian window of the piano nobile
// floor row 255 (rows 256.. are its footing); the sill over his head (77 px)
function windowBay(img) {
  const cx = 80, floor = 256, sill = 178, spring = 96, cr = 16, sideTop = 106;
  stucco(img, 18, 46, 142, floor - 22, { seed: 21, damp: 12 });
  quoins(img, 18, 54, floor - 22, 1, { seed: 5, long: 11, short: 7 }); quoins(img, 141, 54, floor - 22, -1, { seed: 6, long: 11, short: 7 });
  band(img, 14, 146, 46, [4, 3, 1, 'd', 2, 1], { joint: 33, jo: 9, sh: 2 });                         // the crowning cornice, jointed
  segPediment(img, 17, 143, 46, 20, 21);                                                              // crowned by a segmental pediment, never a shelf
  // ---------------------------------------------------------------- the glass: the middle light warm behind plum curtains, the side lights dark
  const inMid = (x, y) => x >= cx - cr && x < cx + cr && y < sill && (y >= spring || Math.hypot(x + 0.5 - cx, y + 0.5 - spring) < cr);
  const inSide = (x, y) => y >= sideTop && y < sill && ((x >= 36 && x < 56) || (x >= 104 && x < 124));
  for (let y = spring - cr; y < sill; y++) for (let x = 30; x < 130; x++) {
    if (inMid(x, y)) { const u = (x + 0.5 - cx) / cr, v = (y - spring) / (sill - spring), cur = y >= spring && Math.abs(u) > 0.6 - 0.22 * Math.sin(clamp(v * 1.3) * Math.PI / 2) * (v > 0.55 ? 1 : 0.4);
      let c; if (cur) { const f = Math.sin((Math.abs(u) * 7 + v * 0.5) * Math.PI); c = PLUM[clamp(1 + (f > 0.3 ? 1 : 0) + (u > 0 ? 1 : 0) - (v > 0.85 ? 1 : 0), 0, 3)]; }
      else { const g = Math.hypot(u * 1.3, (y - (spring + 18)) / 30); c = g < 0.3 ? GG[1] : g < 0.72 ? GG[0] : FS[2]; if (y < spring) c = y < spring - 8 ? HL[1] : FS[2]; }
      img.px(x, y, c); }
    else if (inSide(x, y)) { const east = x >= 104, i = east ? x - 104 : x - 36, j = y - sideTop; img.px(x, y, (east && j < 26 && i > 9) ? ST[2] : HL[j < 8 ? 1 : 2]); } }
  // the glazing bars: painted cream, two tones; the fanlight's radiating bars
  for (let y = spring - cr; y < sill; y++) for (let x = 30; x < 130; x++) { const m = inMid(x, y), sd = inSide(x, y); if (!m && !sd) continue;
    let bar = false, litb = false, lvl = false;
    if (m && y >= spring) { const i = x - (cx - cr), j = y - spring; bar = i % 11 === 10 || i % 11 === 0 && i > 0 || j % 14 === 0 || j === 41 || j === 40; litb = i % 11 === 0 || j % 14 === 0; lvl = !(i % 11 === 0 && i > 0) && j % 14 === 0; }
    else if (m) { const dx = x + 0.5 - cx, dy = spring - y - 0.5; bar = Math.hypot(dx, dy) < 2.2;   // a small hub and three radiating bars, 1 px
      for (let k = 1; k < 4 && !bar; k++) { const a = (k * Math.PI) / 4, along = dx * Math.cos(a) + dy * Math.sin(a), across = -dx * Math.sin(a) + dy * Math.cos(a); if (along > 0 && Math.abs(across) < 0.5) bar = true; } litb = x > cx; }
    else { const i = (x >= 104 ? x - 104 : x - 36), j = y - sideTop; bar = i === 9 || i === 10 || j % 14 === 0 || j === 35 || j === 36; litb = i === 10 || j % 14 === 0; lvl = i !== 10 && j % 14 === 0; }
    if (bar) img.px(x, y, DR[litb ? (lvl ? 3 : 4) : 2]); }   // the lit side of an upright bar DR[4]; a level bar's top never over DR[3]
  // ---------------------------------------------------------------- the frame: jambs, two little columns, the entablatures over the side lights, the archivolt, the keystone
  for (let y = sideTop - 12; y < sill; y++) for (const [x0, w] of [[30, 6], [124, 6]]) for (let i = 0; i < w; i++) img.px(x0 + i, y, DR[x0 < cx ? (i === 0 ? 2 : i >= 4 ? 4 : 3) : (i === 0 || i === 1 ? 2 : i === w - 1 ? 4 : 3)]);
  for (const x0 of [56, 96]) { for (let y = spring + 6; y < sill; y++) for (let i = 0; i < 8; i++) img.px(x0 + i, y, DR[i === 0 ? 2 : i >= 6 ? 4 : i === 1 ? 2 : 3]);
    for (let y = spring + 2; y < spring + 6; y++) for (let i = -1; i < 9; i++) img.px(x0 + i, y, y === spring + 2 ? GILT[i > 5 ? 3 : 2] : y === spring + 5 ? GILT[0] : GILT[i > 4 ? 2 : 1]); }   // their small gilt capitals
  for (const [x0, x1] of [[28, 64], [96, 132]]) band(img, x0, x1, spring - 4, [4, 3, 1, 3, 3, 2, 1, 3, 3, 1], { joint: 99, shadow: false });
  for (let y = spring - cr - 7; y < spring - 4; y++) for (let x = cx - cr - 7; x < cx + cr + 7; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - spring); if (d < cr || d >= cr + 7) continue;
    const q = d - cr, Lo = ((x + 0.5 - cx) * LX + (y + 0.5 - spring) * LY) / d, vk = Math.floor((Math.atan2(spring - y - 0.5, x + 0.5 - cx) / Math.PI) * 9);
    let t = q < 1 ? 1 : q < 2.5 ? (Lo > 0.2 ? 4 : 3) : q < 5.5 ? 3 : (Lo > 0.25 ? 4 : 2); if (Math.abs((Math.atan2(spring - y - 0.5, x + 0.5 - cx) / Math.PI) * 9 - Math.round((Math.atan2(spring - y - 0.5, x + 0.5 - cx) / Math.PI) * 9)) < 0.07 && q > 1) t = 1;
    img.px(x, y, DR[t]); void vk; }
  for (let y = spring - cr - 8; y < spring - cr; y++) for (let x = cx - 3; x < cx + 3; x++) img.px(x, y, DR[x >= cx + 1 ? 4 : x === cx - 3 ? 2 : 3]);   // the keystone, plain, set in the archivolt (6 x 8)
  // ---------------------------------------------------------------- the sill on consoles (over his head), the apron's two sunk panels, the plinth
  for (let y = sill; y < sill + 4; y++) for (let x = 26; x < 134; x++) img.px(x, y, DR[y === sill ? ((x - 26) % 36 === 35 ? 1 : x >= 132 ? 4 : 3) : y === sill + 3 ? 1 : x >= 132 ? 4 : 3]);
  for (const kx of [32, 124]) for (let y = sill + 4; y < sill + 12; y++) for (let i = 0; i < 5 - ((y - sill - 4) >> 2); i++) img.px(kx + i, y, DR[i === 4 - ((y - sill - 4) >> 2) ? 4 : y === sill + 11 ? 1 : 3]);
  shadeOn(img, (x, y) => y < sill + 6 && STU.includes(img.get(x, y)), 1, [26, sill + 4, 134, sill + 6]);
  for (const px0 of [40, 84]) for (let y = sill + 18; y < sill + 48; y++) for (let x = px0; x < px0 + 36; x++) { const i = x - px0, j = y - (sill + 18);
    const c = img.get(x, y); if (!(c >>> 24)) continue; if (i === 0 || (j === 29 && i < 22)) img.px(x, y, lit(c, 1)); else if (j === 0 || i === 35 || j === 29) img.px(x, y, lit(c, -1)); else if (i === 1 || j === 1) img.px(x, y, lit(c, -1)); }
  for (let y = floor - 22; y < 288; y++) for (let x = 18; x < 142; x++) img.px(x, y, at(STU, y === floor - 22 || (x - 18 + (y > floor ? 15 : 0)) % 31 === 0 ? 0 : 1));
  done(img, 'dukesrow bayA', (im) => { im.px(41, sill + 30, GR[2]); im.px(42, sill + 30, GR[3]); im.px(41, sill + 31, GR[2]); });
}

// ================================================================ bay B: a shell-headed niche with a campana urn and a ball of box
function nicheBay(img) {
  const cx = 80, floor = 256, ys = 92, nr = 27, nb = 176;
  stucco(img, 28, 40, 132, floor - 22, { seed: 11, damp: 12 });
  quoins(img, 28, 50, floor - 22, 1, { seed: 8, long: 10, short: 7 }); quoins(img, 131, 50, floor - 22, -1, { seed: 9, long: 10, short: 7 });
  band(img, 24, 136, 40, [4, 3, 1, 3, 2, 1], { joint: 37, jo: 5, sh: 2 });
  // crowned by a low blocking course carrying two stone balls on their plinths (never a shelf)
  for (let y = 31; y < 40; y++) for (let x = 30; x < 130; x++) img.px(x, y, y === 31 ? at(STU, 2) : y === 39 ? DR[1] : x >= 128 ? at(STU, 4) : at(STU, 3));
  for (let y = 33; y < 38; y++) for (let x = 46; x < 114; x++) if (y === 33 || x === 113) img.px(x, y, at(STU, 2)); else if (x === 46) img.px(x, y, at(STU, 4));   // a sunk panel in its face (a wall, not a lid)
  for (const bx of [38, 122]) { for (let y = 25; y < 31; y++) for (let x = bx - 6; x < bx + 6; x++) img.px(x, y, DR[y === 30 ? 1 : x >= bx + 4 ? 4 : x === bx - 6 ? 2 : 3]);
    lathe(img, bx, 12, 24, (y) => Math.sqrt(Math.max(0, 42 - (y - 18.5) ** 2)), (x, y, band) => DR[clamp(2 + band, 1, 4)]); img.rect(bx - 2, 24, 4, 1, DR[1]); }
  const inN = shellNiche(img, cx, ys, nr, nb, { ribs: 11 });
  // the urn: a lead campana on a square foot, gadrooned under its waist, its lip turned out, two little scroll handles
  const uy0 = 132, uy1 = nb, rOf = (y) => { const v = (y - uy0) / (uy1 - uy0); if (v < 0.07) return 17; if (v < 0.12) return 15; if (v < 0.44) return 15 - (v - 0.12) * 4; if (v < 0.48) return 13.2; if (v < 0.7) return 13 - Math.pow((v - 0.48) / 0.22, 1.6) * 8.5; if (v < 0.8) return 3.8; if (v < 0.86) return 6.5; return 8.5; };
  shadeOn(img, (x, y) => inN(x, y) > 0 && y - 7 >= uy0 && y - 7 <= uy1 && Math.abs(x + 0.5 - cx + 5) < rOf(y - 7), 1, [cx - 30, uy0, cx + 30, nb]);
  // the box, clipped to a ball, sat in the urn's mouth; its shadow on the niche's back
  const M = new Img(160, 288); M.ellipse(cx, uy0 - 11, 14, 13, ON);
  shadeOn(img, (x, y) => inN(x, y) > 0 && !M.a(x, y) && M.a(x + 5, y - 7), 1, [cx - 30, uy0 - 30, cx + 30, uy0 + 10]);
  clipped(img, M, BOX, { seed: 4, b: 2.2, marks: 0.4 });
  lathe(img, cx, uy0, uy1 - 1, rOf, (x, y, band, u, v) => { let t = 2 + band; if (v > 0.5 && v < 0.7 && ((x - cx + 40) % 3 === 0)) t -= 1; if (Math.abs(v - 0.48) < 0.02 || (v > 0.07 && v < 0.1)) t = 1; if (v < 0.04) t = u > 0.5 ? 3 : 2; else if (v >= 0.1 && v < 0.125 && u <= 0.55) t = Math.min(t, 2); return LEAD[clamp(t, 0, 4)]; });   // the lip and the body under its neck: no level top over DR[3]
  for (const s of [-1, 1]) for (const [i, j, k] of [[0, 0, 3], [1, 0, 2], [1, 1, 1], [1, 2, 2], [0, 3, 1], [1, 3, 2]]) img.px(cx + s * (14 + i) - (s < 0 ? 1 : 0), uy0 + 9 + j, LEAD[s > 0 ? k + 1 : k]);   // the handles
  // the sill (over his head) on two consoles, a sunk panel under it, the plinth
  for (let y = nb; y < nb + 4; y++) for (let x = cx - nr - 8; x < cx + nr + 8; x++) img.px(x, y, DR[y === nb + 3 ? 1 : x >= cx + nr + 6 ? 4 : y === nb ? 3 : 2]);
  for (const kx of [cx - nr - 4, cx + nr]) for (let y = nb + 4; y < nb + 12; y++) for (let i = 0; i < 5 - ((y - nb - 4) >> 2); i++) img.px(kx + i, y, DR[i === 4 - ((y - nb - 4) >> 2) ? 4 : y === nb + 11 ? 1 : 3]);
  shadeOn(img, (x, y) => STU.includes(img.get(x, y)), 1, [cx - nr - 8, nb + 4, cx + nr + 8, nb + 6]);
  for (let y = nb + 20; y < nb + 52; y++) for (let x = cx - 21; x < cx + 21; x++) { const i = x - (cx - 21), j = y - (nb + 20), c = img.get(x, y); if (!(c >>> 24)) continue;
    if (i === 0 || (j === 31 && i < 26)) img.px(x, y, lit(c, 1)); else if (j === 0 || i === 41 || j === 31 || i === 1 || j === 1) img.px(x, y, lit(c, -1)); }
  for (let y = floor - 22; y < 288; y++) for (let x = 28; x < 132; x++) img.px(x, y, at(STU, y === floor - 22 || (x - 28 + (y > floor ? 13 : 0)) % 26 === 0 ? 0 : 1));
  done(img, 'dukesrow bayB', (im) => { for (const [x, y] of [[cx + 9, uy0 - 21], [cx - 13, uy0 - 6]]) for (let k = 0; k < 3; k++) im.px(x + (x > cx ? k : -k), y - (k >> 1), BOX[k ? 4 : 3]); });   // two sprigs grown out of the clipping
}

// ================================================================ the pier: a garden gate-pier crowned with a stone pineapple
function pier(img) {
  const cx = 32, base = 288;
  for (let y = base - 24; y < base; y++) for (let x = cx - 23; x < cx + 23; x++) img.px(x, y, at(STU, y === base - 24 || (x - cx + 23) % 23 === 0 ? 0 : 1));   // the plinth, dark (never a step)
  vermic(img, cx - 20, 96, cx + 20, base - 24, { ch: 28, quoin: true, seed: 31 });
  for (let y = 200; y < base - 24; y++) for (let x = cx - 20; x < cx + 20; x++) { const c = img.get(x, y); if (c >>> 24) img.px(x, y, lit(c, -1)); }   // a step down behind his lane, so he stands clear of it
  // the cap: a cornice over a frieze and a cushion, cream
  band(img, cx - 25, cx + 25, 76, [4, 3, 3, 1, 3, 2, 1], { joint: 99, sh: 0 });
  for (let y = 83; y < 96; y++) { const j = y - 83, hw = j < 3 ? 22 : j < 9 ? 21 : 22; for (let x = cx - hw; x < cx + hw; x++) img.px(x, y, DR[j === 0 ? 1 : j === 12 ? 1 : j === 11 ? (x >= cx + hw - 3 ? 4 : 3) : x >= cx + hw - 2 ? 4 : x === cx - hw ? 2 : 3]); }
  shadeOn(img, (x, y) => true, 1, [cx - 20, 96, cx + 20, 98]);
  // the pineapple on its plinth (after the Row's pier cap): a gadrooned cup, an egg of 4 px lozenge scales parted by dark joints, each
  // scale lit along its upper-right edge, the egg rounded by the moon from the east; a crown of five broad leaves curling out
  for (let y = 64; y < 76; y++) for (let x = cx - 10; x < cx + 10; x++) img.px(x, y, DR[y === 64 ? (x >= cx + 7 ? 4 : 3) : y === 75 ? 1 : x >= cx + 8 ? 4 : x === cx - 10 ? 2 : 3]);
  lathe(img, cx, 56, 63, (y) => (y < 60 ? 9 - (y - 56) * 0.8 : y < 62 ? 5.5 : 7), (x, y, band) => { const g = (x - cx + 40) % 3, t = y >= 62 ? 3 + (band > 0 ? 1 : band < -1 ? -1 : 0) : y >= 60 ? 1 : 2 + (band > 0 ? 1 : 0) + (g === 1 ? 1 : 0); return DR[clamp(t, 1, 4)]; });
  const fy = 45, frx = 10.5, fry = 12.5;
  for (let y = 32; y < 58; y++) for (let x = cx - 11; x < cx + 11; x++) { const u = (x + 0.5 - cx) / frx, v = (y + 0.5 - fy) / fry; if (u * u + v * v > 1) continue;
    const a = (((x + y + 1) % 5) + 5) % 5, b = (((x - y + 2) % 5) + 5) % 5, lit = u > -0.35 && v < 0.55;
    let t = u < -0.7 || v > 0.8 ? 2 : 3; if (a === 0 || b === 0) t = u > 0.5 && v < 0.3 ? 2 : 1; else if (b === 4 && a > 1) t = lit ? 4 : 3; else if (a === 4 && b < 3) t = 2; else if (u < -0.35) t = 2;
    img.px(x, y, DR[t]); }
  // the crown: five broad leaves from the top of the egg, widest a third along, curling out and over at the tips
  for (const [x0, len, ang, curl] of [[cx, 12, -1.57, 0], [cx - 3, 10, -2.0, -0.07], [cx + 3, 10, -1.14, 0.07], [cx - 5, 9, -2.5, -0.16], [cx + 5, 9, -0.64, 0.16]]) {
    const pts = []; let x = x0, y = 35, a = ang; for (let s = 0; s <= len; s += 0.25) { pts.push([x, y, s / len, a]); x += Math.cos(a) * 0.25; y += Math.sin(a) * 0.25; a += curl * 0.25 * (1 + s * 0.3); }
    const east = Math.cos(ang) > 0.2, mid = curl === 0;
    for (let py = 18; py < 38; py++) for (let px = cx - 18; px < cx + 18; px++) { let best = 9, side = 0;
      for (const [qx, qy, f, qa] of pts) { const d = Math.hypot(px + 0.5 - qx, py + 0.5 - qy), w = 2.3 * Math.sin(Math.PI * Math.min(1, 0.12 + f * 0.95)) ** 0.6; if (d < w && d - w < best) { best = d - w; side = -Math.sin(qa) * (px + 0.5 - qx) + Math.cos(qa) * (py + 0.5 - qy); } }
      if (best > 0) continue; const up = side < 0; img.px(px, py, DR[(east || mid) ? (up ? 4 : 3) : (up ? 3 : 2)]); } }
  done(img, 'dukesrow pier', (im) => { for (const [x, y] of [[cx - 15, 91], [cx + 9, 141]]) { im.px(x, y, GR[2]); im.px(x + 1, y, GR[3]); im.px(x, y + 1, GR[1]); } });
}

// ================================================================ the hangings
// the rod: iron, a dull gilt pineapple at each end (the Row's finial), resting in two hooks driven into the wall over it
function rod(img, cx, ry) {
  for (let x = cx - 41; x <= cx + 41; x++) for (let j = 0; j < 3; j++) img.px(x, ry - 1 + j, IR[j === 0 ? 4 : j === 1 ? 3 : 1]);
  for (const s of [-1, 1]) { const x0 = cx + s * 44;
    for (let j = -3; j <= 4; j++) for (let i = -3; i <= 3; i++) { const dx = (i + 0.5) / 3, dy = (j - 0.5) / 4.2; if (dx * dx + dy * dy > 1) continue;
      const Lo = dx * LX * 1.2 + dy * LY, k = ((i + 3 + (j & 1)) >> 1) + j * 2; img.px(x0 + i, ry + j, GILT4[clamp((Lo > 0.45 ? 3 : Lo > -0.15 ? 2 : 1) - (k % 3 === 0 && Lo < 0.45 ? 1 : 0), 0, 3)]); }
    for (const [i, h, c] of [[-1, 3, GILT4[1]], [0, 4, GILT4[2]], [1, 3, GILT4[2]]]) for (let j = 0; j < h; j++) img.px(x0 + i, ry - 4 - j, c); img.px(x0, ry - 8, GILT4[3]); }
  for (const s of [-1, 1]) { const x = cx + s * 33;
    img.rect(x - 2, ry - 9, 5, 2, IR[2]); img.px(x + 2, ry - 9, IR[4]); img.px(x, ry - 9, IR[4]);
    for (let y = ry - 7; y < ry - 1; y++) { img.px(x, y, IR[3]); img.px(x + 1, y, IR[2]); }
    for (const [i, j, c] of [[-2, 0, IR[3]], [-2, 1, IR[2]], [-2, 2, IR[2]], [-1, 3, IR[2]], [0, 3, IR[3]], [1, 3, IR[3]], [2, 2, IR[4]], [2, 1, IR[3]]]) img.px(x + i, ry - 1 + j, c); }
}
// his livery, made the way the Row's own banner is (dukesrow/_scenery_w.mjs, sw_livery_banner): grey silk in broad soft
// folds hung by its sleeve from the rod, a gold border band down both sides and round a foot of three scallops, a bullion
// fringe under them and a tassel at each corner; the coronet over the small key ~60 px down (under the band the HUD covers)
// painted on the silk, so it takes the folds; a damp tide over the foot
function standB(img) {
  const cx = 48, ry = 10, hw = 31, n = 24, yF = 162, sc = 3, top = [], hem = [];
  const hemAt = (x) => { const k = clamp((x + 0.5 - (cx - hw)) / (2 * hw), 0, 0.9999) * sc, f = k - Math.floor(k); return yF + Math.round(Math.sin(f * Math.PI) * 7); };
  for (let k = 0; k <= n; k++) { const x = cx - hw + (k / n) * 2 * hw; top.push([x, ry + 1]); hem.push([x, yF + Math.sin(((k * sc) / n % 1) * Math.PI) * 7 + 1]); }
  const field = [ST[1], ST[2], ST[3], ST[4], ST[5]], tide = [ST[1], ST[1], ST[2], ST[3], ST[4]], gilt = [GD[0], GD[1], GD[2], GD[3]], dev = [GD[1], GD[2], GD[2]];
  const dye = (u, v, x, y) => { if (u < 0.05 || u > 0.95 || y < ry + 3 || y > hemAt(x) - 4) return gilt;
    const C = CORONET[y - 60], K = KEY[y - 70]; if (C && x >= cx - 5 && x < cx + 6 && C[x - cx + 5] === '#') return dev; if (K && x >= cx - 2 && x < cx + 3 && K[x - cx + 2] === '#') return dev;
    return y > hemAt(x) - 15 ? tide : field; };
  const Fo = 4.5, m = cloth(img, top, hem, dye, { folds: Fo, depth: 0.5, base: 0.42, lean: 0.08, seed: 4, sway: 0.07, turn: 0.12, fall: 0.08 });
  const wave = (u, v) => Math.sin((u * Fo + v * 0.08 + Math.sin(v * 5 + u * 3) * 0.07) * Math.PI * 2);
  for (let y = ry + 8; y < yF - 2; y++) { const v = (y - ry - 1) / (yF - ry); for (const s of [-1, 1]) { let x = s < 0 ? 0 : img.w - 1; while (x >= 0 && x < img.w && !m.a(x, y)) x -= s; if (x < 0 || x >= img.w) continue; const w = wave(s < 0 ? 0 : 1, v);
      if (w > 0.5) { img.px(x + s, y, img.get(x, y)); m.px(x + s, y, ON); } else if (w < -0.6) { img.px(x, y, 0); m.px(x, y, 0); } } }
  // the bullion fringe: twisted cords under the scallops, the twist two pixels wide, the moon on the east ones
  for (let x = cx - hw; x < cx + hw; x++) { let y0 = yF + 10; while (y0 > yF - 2 && !m.a(x, y0 - 1)) y0--;
    for (let j = 0; j < 4; j++) { const tw = ((x + j) >> 1) & 1; img.px(x, y0 + j, j === 3 ? GILT[0] : GILT[tw ? 1 : x > cx + 12 ? 3 : 2]); } }
  // a tassel at each corner: a knop, then its threads
  for (const s of [-1, 1]) { const x = s < 0 ? cx - hw - 1 : cx + hw - 1; let y0 = yF - 2; while (y0 < yF + 10 && m.a(x + (s < 0 ? 1 : 0), y0)) y0++;
    for (const [i, j, t] of [[0, 0, 2], [1, 0, s > 0 ? 3 : 2], [0, 1, 1], [1, 1, 2], [-1, 1, 1], [2, 1, s > 0 ? 2 : 1], [0, 2, 1], [1, 2, 1]]) img.px(x + i, y0 + 1 + j, GILT[t]);
    for (let j = 4; j < 12; j++) for (let i = -1; i <= 2; i++) if (!(j > 9 && (i === -1 || i === 2))) img.px(x + i, y0 + j, GILT[j === 11 || i === -1 ? 0 : i === 2 && s > 0 ? 2 : 1]); }
  rod(img, cx, ry);
  done(img, 'dukesrow stdB', null, { foot: true });
}
// the Duke's achievement: a lozenge board in a black moulded frame with a dull gilt fillet; on its black field his arms (the
// key on a grey shield) under the coronet, a laurel of dull gilt round it; hung by a cord from a hook in the wall
function standA(img) {
  const cx = 48, cy = 84, R = 44;
  for (let y = 0; y < 202; y++) for (let x = 0; x < 96; x++) { const d = Math.abs(x + 0.5 - cx) + Math.abs(y + 0.5 - cy); if (d > R) continue; const q = R - d, ne = x + 0.5 >= cx && y + 0.5 < cy, sw = x + 0.5 < cx && y + 0.5 >= cy, nw = x + 0.5 < cx && y + 0.5 < cy;
    let c; if (q < 1.5) c = HL[ne ? 4 : nw ? 2 : 1]; else if (q < 3.5) c = HL[ne ? 3 : sw ? 0 : 2]; else if (q < 4.5) c = GILT[ne ? 2 : 1]; else if (q < 5.5) c = HL[0];
    else c = HL[1];
    img.px(x, y, c); }
  // a laurel of dull gilt round the shield's foot and sides, its leaves paired up the stems, crossed and tied at the foot
  laurel(img, cx, cy - 3, 16, 17, { n: 6, reach: 2.1 });
  const sx = cx, sy = cy - 4; for (let y = sy - 12; y < sy + 16; y++) for (let x = sx - 11; x < sx + 11; x++) { const dy = y - (sy - 12), hw = dy < 15 ? 11 : 11 - (dy - 15) * 0.85; if (Math.abs(x + 0.5 - sx) > hw) continue; const e = Math.abs(x + 0.5 - sx) > hw - 1.5 || dy === 0;
    img.px(x, y, e ? GILT[x > sx ? 2 : 1] : LEAD[2 + (x > sx + 4 ? 1 : 0) - (x < sx - 6 ? 1 : 0)]); }
  stamp(img, KEY, sx - 2, sy - 7, GILT, { b: 1 });
  stamp(img, CORONET, sx - 5, sy - 21, GILT, { b: 1 });
  for (const s of [-1, 1]) { const ya = 6, yb = cy - R + 12; for (let y = ya; y <= yb; y++) { const t = (y - ya) / (yb - ya); img.px(Math.round(lerp(cx, cx + s * 12, t)), y, RP[(y >> 1) % 2 ? 3 : 2]); } }   // the cord, one pixel a row
  for (const [i, j, c] of [[-2, 2, IR[2]], [-1, 2, IR[3]], [0, 2, IR[3]], [1, 2, IR[4]], [2, 2, IR[2]], [0, 3, IR[3]], [0, 4, IR[3]], [-1, 5, IR[2]], [1, 5, IR[4]]]) img.px(cx + i, j, c);   // the hook
  done(img, 'dukesrow stdA', (im) => { im.px(sx + 6, sy - 20, GD[3]); });
}

// the last passes of a cell: no orphan pixels; then the one-pixel detail (glints, gilt points, sprigs); then the line of ink
// round the whole piece (not along its foot where it meets the floor)
function done(img, name, detail, o = {}) {
  despeckle(img, { keep: o.keep });
  if (detail) detail(img);
  const a = audit(img);
  img.outline(INKS, { only: (x, y) => y < img.h - 1 || o.foot });
  if (a.off || a.soft) console.log(`  ${name}: ${a.off} px off the ramps ${a.offs.join(' ')}, ${a.soft} soft`);
  return a;
}

export default function panel({ N }) {
  cell(N, 'shrine', shrine); cell(N, 'bayA', windowBay); cell(N, 'bayB', nicheBay); cell(N, 'pier', pier); cell(N, 'stdA', standA); cell(N, 'stdB', standB);
}
panel.atelier = true;
