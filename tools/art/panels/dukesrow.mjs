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
import { PHOBOS as P } from '../palette.mjs';

const LS = E.lampstone, CR = E.creamH, GD = E.gold, ST = E.stone, CP = E.carpetPool, LF = E.leaf, GR = E.grass, GG = E.glassG, FS = E.firestone, HL = E.hall, IR = E.iron, BK = E.bark, EA = E.earth;
const DR = [LS[1], LS[2], BK[4], CR[0], CR[1], CR[2]];                         // dressings: cream over the honey darks (the Row's own)
const STU = [LS[1], LS[2], EA[4], LS[3], EA[5], LS[4], LS[5]];                 // stucco: honey, with earth half-steps for its weather
const GILT = [GD[0], GD[1], GD[2], GD[3]];                                     // dull gilt (gold 4 only as the one glint)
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
  const sd = o.seed ?? 3, b = o.b ?? 1, damp = o.damp ?? 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (o.in && !o.in(x, y)) continue;
    let t = b; const n = fbm(x / 44, y / 17, sd, 3), m = fbm(x / 12, y / 6, sd + 5, 2);
    if (n > 0.66 && m > 0.5) t -= 1; else if (n < 0.3 && m < 0.44) t += 1;
    if (damp && y > y1 - damp - Math.round(fbm(x / 9, 3, sd + 2, 2) * damp * 0.7)) t -= y > y1 - 4 ? 2 : 1;
    img.px(x, y, at(STU, t)); }
}
// painted quoins up an edge of stucco: flat cream paint in long and short blocks running in from x (side 1: east, -1:
// west), the painted joints a step dark, the paint flaked away in places (no relief, no lit edge)
function quoins(img, x, y0, y1, side, o = {}) {
  const qh = o.qh ?? 11, L = o.long ?? 12, S = o.short ?? 8, sd = o.seed ?? 6;
  for (let y = y0; y < y1; y++) { const d = y1 - 1 - y, row = Math.floor(d / qh), ry = qh - 1 - (d - row * qh), len = row & 1 ? S : L;
    for (let i = 0; i < len; i++) { const xx = x + side * i, c = img.get(xx, y); if (!(c >>> 24)) continue;
      if (ry === 0 || i === len - 1) { img.px(xx, y, lit(c, -1)); continue; }
      if (fbm((xx + row * 13) / 3, y / 2.5, sd, 2) > (o.flake ?? 0.64)) continue;
      img.px(xx, y, CR[0]); } }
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
      if (ry === ch - 1 || y === y1 - 1) t = bb - 2.2; else if (ry === ch - 2) t = bb - 1.2; else if (ry === 0) t = bb + 1.4; else if (ry === 1) t = bb + 0.9;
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
      if (y < ys) { const dx = x + 0.5 - cx, dy = y + 0.5 - ys, dd = Math.hypot(dx, dy), th = Math.atan2(dx, -dy), f = (th + Math.PI / 2) / Math.PI * n, q = f - Math.floor(f), tl = Math.cos(th) * LX + Math.sin(th) * LY;
        let t = 3 + (q < 0.16 || q > 0.9 ? -2 : q > 0.55 ? (tl > 0.05 ? 1 : -1) : q < 0.4 ? (tl < -0.05 ? 1 : -1) : 0);
        if (dd < r * 0.26) t = 1; else if (dd < r * 0.42) t -= 1;
        if (dd > r - 2.2 && q > 0.2 && q < 0.85) t += 1;
        img.px(x, y, DR[clamp(t, 0, 4)]); }
      else { const east = x + 0.5 > cx; img.px(x, y, PLUM[(east && d < 7) || y < ys + 7 ? 0 : 1]); }
      continue; }
    if (d > -A) { const q = -d, dx = x + 0.5 - cx, dy = y + 0.5 - ys, l = Math.hypot(dx, dy) || 1, nx = dy < 0 ? dx / l : Math.sign(dx), ny = dy < 0 ? dy / l : 0, Lo = nx * LX + ny * LY;
      img.px(x, y, DR[q < 1.5 ? 1 : q < 3 ? (Lo > 0.2 ? 4 : 2) : q < 5 ? 3 : q < 6 ? (Lo > 0.2 ? 4 : 3) : 2]); } }
  const ky = ys - r - A - 2; for (let y = ky; y < ky + 12; y++) for (let x = cx - 4; x < cx + 4; x++) img.px(x, y, DR[y === ky ? 4 : x >= cx + 2 ? 4 : x === cx - 4 ? 2 : 3]);
  return inN;
}
// a cornice band from x0 to x1 at row y: rows of the profile (tone on DR, or 'g' a gilt fillet, or 'd' dentils), the ends
// returned (the east end lit), the top jointed every J px so no lit line runs unbroken; its shadow on the wall under it
function band(img, x0, x1, y, prof, o = {}) {
  const J = o.joint ?? 36, sd = o.seed ?? 5;
  prof.forEach((p, j) => { for (let x = x0; x < x1; x++) { let c;
      if (p === 'g') c = fbm(x / 5, y + j, sd, 2) > 0.62 ? GILT[1] : (x % 13 === 5 ? GILT[3] : GILT[2]);
      else if (p === 'd') { const lx = (x - x0) % 5; c = lx < 3 ? DR[lx === 2 ? 4 : 3] : DR[1]; }
      else { let t = p; if (x === x0) t = Math.min(t, 2); if (x === x1 - 1) t = Math.max(t, 4); if (j === 0 && x > x0 + 2 && (x - x0 + (o.jo ?? 0)) % J === 0) t = 1; c = DR[clamp(t, 0, 5)]; }
      img.px(x, y + j, c); } });
  if (o.shadow !== false) shadeOn(img, (x, yy) => yy - (y + prof.length) < (o.sh ?? 2) && x >= x0 && x < x1, 1, [x0, y + prof.length, x1, y + prof.length + (o.sh ?? 2)]);
  return y + prof.length;
}

// ================================================================ the Duke's arms
// a ducal coronet (a circlet and its strawberry leaves) and the key, as character grids, drawn small and dull
const CORONET = ['.#...#...#.', '###.###.###', '.#########.', '###########', '#.#.#.#.#.#', '###########'];
const KEY = ['.###.', '#...#', '#...#', '.###.', '..#..', '..#..', '..#..', '..#..', '..##.', '..#..', '..###'];
function stamp(img, G, x, y, R, o = {}) { G.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') { const top = !(G[j - 1] && G[j - 1][i] === '#') || row[i + 1] !== '#'; img.px(x + i, y + j, R[clamp((o.b ?? 1) + (top ? 1 : 0) - (j === G.length - 1 ? 1 : 0), 0, R.length - 1)]); } }); }
// his arms in the pediment: an oval of the livery's grey with the key on it, a moulded frame of dull gilt, the coronet
// over it, a laurel of gilt leaves round its lower half
function arms(img, cx, cy) {
  const rx = 8, ry = 10;
  for (let y = cy - ry - 3; y <= cy + ry + 3; y++) for (let x = cx - rx - 3; x <= cx + rx + 3; x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = Math.hypot(dx, dy);
    if (d <= 1) { img.px(x, y, LEAD[1 + (dx > 0.35 && dy < 0.1 ? 1 : 0) - (dx < -0.55 ? 1 : 0)]); continue; }
    if (Math.hypot((x + 0.5 - cx) / (rx + 2.2), (y + 0.5 - cy) / (ry + 2.2)) <= 1) { const Lo = (dx * LX + dy * LY) / d; img.px(x, y, GILT[Lo > 0.35 ? 3 : Lo > -0.35 ? 2 : 1]); } }
  stamp(img, KEY, cx - 2, cy - 5, GILT, { b: 1 });
  stamp(img, CORONET, cx - 5, cy - ry - 9, GILT, { b: 1 });
  for (const s of [-1, 1]) { const pts = []; for (let k = 0; k <= 12; k++) { const a = Math.PI / 2 + s * (0.25 + k * 0.105); pts.push([cx + Math.cos(a) * (rx + 4.6) * (s > 0 ? 1 : 1), cy + Math.sin(a) * (ry + 4.2)]); }
    pts.forEach(([x, y], k) => { img.px(Math.round(x), Math.round(y), GILT[1]); if (k % 2 === 0 && k > 0) { const ox = Math.round(x + s * 1.4), oy = Math.round(y + 0.8); img.px(ox, oy, GILT[s > 0 ? 3 : 2]); img.px(ox + s, oy, GILT[2]); img.px(ox, oy + 1, GILT[1]); } }); }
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
  // the mantle of state, behind him: deep folds fanning from the shoulders to the pedestal
  const hwM = (v) => lerp(11, 21, clamp((49 - v) / 48));
  part(poly([[-10.5, 49.5], [10.5, 49.5], [13.8, 40], [16.2, 29], [15.8, 25.5], [18.2, 15], [17.9, 11.5], [20.4, 3], [20.6, 0.4], [16.4, 1.4], [12.6, 0.2],
    [-12.8, 0.2], [-16.8, 1.5], [-21.6, 0.4], [-21, 4], [-18.6, 13], [-19, 16.5], [-16.6, 27], [-17, 30.5], [-14, 40]]),
    { bevel: 5, base: 0.4, contrast: 0.5, fn: (x, y, v) => { const vv = (F - y) / s, dx = (x + 0.5 - cx) / s, u = dx / hwM(vv);
      return v + 0.17 * Math.sin(u * Math.PI * 4.5 + 0.6) * clamp((46 - vv) / 10) - (vv < 19 && Math.abs(dx) < 9.5 ? 0.2 : 0); } });   // deep in shade between his legs
  // legs in stockings (calves, knees), buckled shoes turned out, breeches to the knee
  part(poly([[-6.9, 2], [-3.2, 2], [-2.9, 8.5], [-2.8, 13], [-3.2, 19.5], [-7.6, 19.5], [-8.2, 14], [-7.6, 8.5]]), { ...cast, base: 0.5 });
  part(poly([[3.2, 2], [6.9, 2], [7.6, 8.5], [8.2, 14], [7.6, 19.5], [3.2, 19.5], [2.8, 13], [2.9, 8.5]]), { ...cast, base: 0.62 });
  part(poly([[-8.6, 0], [-2.6, 0], [-2.6, 2.3], [-6.8, 2.7]]), { ...cast, bevel: 2, base: 0.4 });
  part(poly([[2.6, 0], [8.6, 0], [6.8, 2.7], [2.6, 2.3]]), { ...cast, bevel: 2, base: 0.5 });
  part(poly([[-8.6, 18.4], [8.6, 18.4], [9.2, 26], [-9.2, 26]]), { ...cloth, base: 0.44 });
  // the long waistcoat; the coat open over it, square at the shoulder, its stiffened skirts flared to the knee
  part(poly([[-3.6, 49], [3.6, 49], [4.2, 30], [2.8, 25.5], [-2.8, 25.5], [-4.2, 30]]), { ...cloth, base: 0.54 });
  part(poly([[-10.8, 50], [-3.2, 50], [-3.8, 36], [-6.6, 18.4], [-15.2, 18.4], [-13.4, 27], [-10.2, 36], [-10.8, 44]]), { ...cloth, bevel: 5, base: 0.42 });
  part(poly([[10.8, 50], [3.2, 50], [3.8, 36], [6.6, 18.4], [15.2, 18.4], [13.4, 27], [10.2, 36], [10.8, 44]]), { ...cloth, bevel: 5, base: 0.52 });
  // the great shears, grounded before him a little open: two long blades in a narrow V from the pivot under his hands to
  // the pedestal, gilt (two blades and two ring bows: shears, never a sword)
  part(poly([[-1.5, 29], [0, 29], [-2.7, 0.4], [-3.5, 0.4]]), { bevel: 1, base: 0.44, contrast: 0.7 }, GILT);
  part(poly([[0, 29], [1.5, 29], [3.5, 0.4], [2.7, 0.4]]), { bevel: 1, base: 0.6, contrast: 0.7 }, GILT);
  // his arms down his sides and brought in to the bows before him, great turned-back cuffs at the wrists
  part(seg(-10.6, 47.6, -12.4, 37.6, 6.4), { ...cloth, base: 0.4 });
  part(seg(10.6, 47.6, 12.4, 37.6, 6.4), { ...cloth, base: 0.54 });
  part(seg(-12.4, 37.6, -5.4, 32.8, 5.6), { ...cloth, base: 0.42 });
  part(seg(12.4, 37.6, 5.4, 32.8, 5.6), { ...cloth, base: 0.56 });
  part(seg(-8.4, 35.4, -5.2, 33, 7.4), { ...cloth, bevel: 2, base: 0.5 });
  part(seg(8.4, 35.4, 5.2, 33, 7.4), { ...cloth, bevel: 2, base: 0.6 });
  // the shanks up through his hands to the two ring bows over them; the hands closed on the shanks (the east one over the west)
  const bows = union(ell(-2.5, 37.2, 2.2, 2.2), ell(2.5, 37.2, 2.2, 2.2), poly([[-1.2, 35.4], [1.2, 35.4], [0.8, 30], [-0.8, 30]])), holes = union(ell(-2.5, 37.2, 0.95, 0.95), ell(2.5, 37.2, 0.95, 0.95));
  for (let i = 0; i < bows.d.length; i++) if (holes.d[i] >>> 24) bows.d[i] = 0;
  part(bows, { bevel: 1, base: 0.5, contrast: 0.7 }, GILT);
  part(ell(-1.9, 31.8, 2.4, 2.1), { ...cast, bevel: 2, base: 0.56 });
  part(ell(2.0, 32.2, 2.4, 2.1), { ...cast, bevel: 2, base: 0.64 });
  // the jabot of lace, the neck, the face turned a little to the moon
  part(poly([[-2.6, 53], [2.6, 53], [3.2, 48.5], [1.6, 44.6], [-1.6, 44.6], [-3.2, 48.5]]), { ...cast, bevel: 2, base: 0.64 });
  part(poly([[-1.6, 53.6], [1.6, 53.6], [1.4, 51.4], [-1.4, 51.4]]), { ...cast, bevel: 1, base: 0.5 });
  const face = ell(0.3, 57.8, 3.5, 5); part(face, { ...cast, bevel: 3, base: 0.56, dome: 0.25 });
  // the full-bottomed periwig: its crown, the curls framing the face, the lappets on his shoulders and breast
  const wig = union(ell(0, 63.4, 7.8, 4.8), ell(-3.4, 66.4, 4.2, 2.6), ell(3.6, 66.6, 4, 2.4),
    poly([[-4.2, 61], [-8, 64.5], [-10.4, 59], [-10.8, 51], [-9.4, 46], [-5, 45.2], [-3, 50], [-3.4, 56]]),
    poly([[4.4, 61], [8.2, 64.5], [10.2, 59], [10, 52.5], [8.6, 49.4], [4.6, 50.4], [3.4, 56]]));
  const fc = ell(0.3, 57.4, 3.2, 4.6); for (let i = 0; i < wig.d.length; i++) if (fc.d[i] >>> 24) wig.d[i] = 0;
  part(wig, { bevel: 3, base: 0.44, contrast: 0.5 });
  for (let y = Math.round(Y(68)); y < Math.round(Y(45)); y++) for (let x = cx - 18; x < cx + 18; x++) { if (!wig.a(x, y)) continue;   // ringlets: columns of curls, each a lit crown over a drilled shadow
    const col = Math.floor((x - cx + 60) / 3), ph = (y + col * 2) % 5, sub = (x - cx + 60) % 3, c = L.get(x, y);
    if (ph === 0 && sub !== 2) L.px(x, y, lit(c, 1)); else if ((ph === 3 || ph === 4) && sub === 0) L.px(x, y, lit(c, -1)); else if (sub === 2 && ph === 4) L.px(x, y, lit(c, -1)); }
  // neglect: a rain run down the wig and coat, a little moss on his shoulders
  for (let y = Math.round(Y(64)); y < Math.round(Y(24)); y++) { const x = Math.round(X(-6.4)), c = L.get(x, y); if (c >>> 24 && LEAD.includes(c) && hash(x, y >> 2, 5) < 0.8) L.px(x, y, lit(c, -1)); }
  despeckle(L);
  // the detail, after the clean-up: the gilt half-mask across his eyes (its eye holes dark, its east tip catching the moon),
  // the nose's shade, the mouth set hard, the lit chin; the waistcoat's buttons; the pivot of the shears; moss
  const my = Math.round(Y(60.2)); for (let x = Math.round(X(-3.4)); x <= Math.round(X(3.6)); x++) { L.px(x, my, GD[2]); L.px(x, my + 1, x > cx + 1 ? GD[2] : GD[1]); }
  L.px(Math.round(X(3.6)) + 1, my, GD[3]); L.px(Math.round(X(-1.5)), my + 1, ST[0]); L.px(Math.round(X(1.9)), my + 1, ST[0]); L.px(Math.round(X(-1.5)) + 1, my + 1, ST[0]); L.px(Math.round(X(1.9)) + 1, my + 1, ST[0]);
  L.px(cx, my + 2, ST[2]); L.px(cx, my + 3, ST[2]); L.px(cx + 1, my + 3, ST[4]); L.hline(cx - 2, cx + 1, Math.round(Y(55.2)), ST[1]); L.px(cx + 1, Math.round(Y(54)), ST[4]);
  for (let v = 46; v > 37; v -= 3.2) { const y = Math.round(Y(v)); L.px(cx, y, ST[5]); L.px(cx, y + 1, ST[2]); }
  L.px(cx, Math.round(Y(29)), GD[3]); L.px(cx - 1, Math.round(Y(29)), GD[0]);                // the pivot
  for (const [a, b] of [[-11.4, 49.6], [10.8, 50.2]]) { const x = Math.round(X(a)), y = Math.round(Y(b)); L.px(x, y, GR[2]); L.px(x + 1, y, GR[3]); L.px(x, y + 1, GR[1]); }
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
  for (let i = -hw; i < hw; i++) img.px(px + i, y0 + 16, G(i >= hw - 4 ? 3 : 2));                                                       // the astragal
  for (let y = y0 + cap; y < y1 - bse; y++) for (let i = -hw; i < hw; i++) { const k = i + hw, stop = y < y0 + cap + 5 || y > y1 - bse - 6; let t = 3;
    if (k === 0) t = 2; else if (k === 2 * hw - 1) t = 4; else if (!stop && k % 4 === 1) t = 4; else if (!stop && k % 4 === 2) t = 1;
    img.px(px + i, y, DR[t]); }
  [[2, 3], [1, 1], [2, 3], [3, 2]].reduce((y, [h, t], n) => { for (let j = 0; j < h; j++) for (let i = -hw - 2; i < hw + 2; i++) img.px(px + i, y + j, DR[n === 1 ? 1 : (j === 0 && n !== 3 ? 4 : i >= hw ? 4 : t)]); return y + h; }, y1 - bse);
}
// the Duke's pedestal: a cream die with a sunk panel (nothing on it), a moulded cap 40 px across (never a ledge: its lit top
// is 73 px over the floor) and a base, all a step under the niche's architrave
function pedestal(img, cx, F, base) {
  for (let y = F; y < base; y++) for (let x = cx - 20; x < cx + 20; x++) { const j = y - F, i = x - (cx - 20); let t;
    if (j < 2) t = j === 0 ? (i > 2 ? 4 : 3) : 3; else if (j < 4) t = 1; else if (j < 7) t = i >= 37 ? 4 : 3;
    else if (j >= base - F - 6) t = j === base - F - 6 ? 2 : i >= 37 ? 3 : 2;
    else { const pin = i > 6 && i < 33 && j > 10 && j < base - F - 11; t = pin ? (i === 7 || j === 11 ? 1 : (i === 32 ? 3 : 2)) : (i === 0 ? 2 : i >= 38 ? 4 : 3); }
    img.px(x, y, DR[t]); }
}
// a spiral of clipped yew in mask form: a cone cut by a helical groove into a corkscrew of `turns` bands
function spiralMask(cx, yb, w, h, turns) {
  const m = new Img(320, 288), g = new Img(320, 288);
  for (let y = Math.floor(yb - h); y < yb; y++) { const q = (yb - y) / h, hw = (w / 2) * (1 - q * 0.86) + 1;
    for (let x = Math.floor(cx - hw); x <= cx + hw; x++) { const u = (x + 0.5 - cx) / hw; if (Math.abs(u) > 1) continue; const ph = q * turns + Math.asin(clamp(u, -1, 1)) / Math.PI * 0.5;
      if ((((ph % 1) + 1) % 1) < 0.16 && q > 0.05 && q < 0.93) g.px(x, y, ON); else m.px(x, y, ON); } }
  return [m, g];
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
  const [m, g] = spiralMask(wx, floor - 108, 24, 74, 3.6);
  for (let y = 0; y < 288; y++) for (let x = 0; x < 320; x++) if (g.a(x, y)) img.px(x, y, YEW[0]);       // the groove, cut deep to the stem
  clipped(img, m, YEW, { seed: 7 + seed, b: 2.2 });
  for (let y = floor - 108 - 74; y < floor - 108; y++) { const x = wx + (y % 7 === 0 ? 1 : 0); if (g.a(x, y)) img.px(x, y, BK[2]); }   // the stem, seen in the groove
}
function shrine(img) {
  const cx = 160, base = 262, floor = 288, ys = 148, nr = 46, F = 214;
  // ---------------------------------------------------------------- 1-2. silhouette and structure: the aedicule's wall, the niche
  stucco(img, 64, 40, 256, base, { seed: 7, damp: 14 });
  quoins(img, 64, 92, base, 1, { seed: 3 }); quoins(img, 255, 92, base, -1, { seed: 4 });
  const inN = shellNiche(img, cx, ys, nr, base, { ribs: 13 });
  // ---------------------------------------------------------------- 3. the Duke on his pedestal, his shadow on the niche's back
  pedestal(img, cx, F, base);
  const D = duke(cx, F);
  shadeOn(img, (x, y) => !D.a(x, y) && D.a(x + 5, y - 7) && inN(x, y) > 0, 1, [cx - 50, ys - 50, cx + 50, base]);
  img.blit(D, 0, 0);
  // ---------------------------------------------------------------- 4. the order: fluted pilasters with gilt capitals, the entablature, the segmental pediment
  const ey = band(img, 58, 262, 72, [4, 3, 3, 1, 'd', 'd', 2, 1], { joint: 34, jo: 7, sh: 0 });
  stucco(img, 60, ey, 260, ey + 6, { seed: 12 }); for (let x = 60; x < 260; x++) img.px(x, ey + 2, x % 13 === 5 ? GILT[3] : fbm(x / 5, 9, 3, 2) > 0.6 ? GILT[1] : GILT[2]);   // the frieze and its gilt fillet
  band(img, 60, 260, ey + 6, [1, 3, 3, 1, 3, 2], { joint: 40, jo: 19, sh: 3 });
  for (const s of [-1, 1]) pilaster(img, cx + s * 72, 92, base);
  const pcy = 132, pr = 108;
  for (let y = 24; y < 72; y++) for (let x = 54; x < 266; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - pcy); if (d > pr) continue;
    const rim = pr - d, Lo = ((x + 0.5 - cx) * LX + (y + 0.5 - pcy) * LY) / d;
    if (rim >= 8) { const n = fbm(x / 44, y / 17, 13, 3); img.px(x, y, at(STU, (n > 0.62 ? 1 : 2) - (rim < 11 && x < cx ? 1 : 0))); continue; }   // the tympanum, the raking cornice's shadow on its west side
    img.px(x, y, DR[rim < 2 ? (Lo > 0.3 ? 4 : 3) : rim < 3 ? 2 : rim < 5 ? (Lo > 0.25 ? 4 : 3) : rim < 6 ? 1 : rim < 7 ? 3 : 1]); }
  for (let y = 24; y < 72; y++) for (const x0 of [74, 112, 150, 188, 226]) { const d = Math.hypot(x0 + 0.5 - cx, y + 0.5 - pcy); if (d <= pr && d > pr - 2) img.px(x0, y, DR[1]); }   // the raking cornice jointed
  arms(img, cx, 54);
  // ---------------------------------------------------------------- 5. the wings: topiary raised on vermiculated pedestals, clear of the walk
  wing(img, cx - 128, floor, 1); wing(img, cx + 128, floor, 2);
  // ---------------------------------------------------------------- 6. the plinth course the aedicule stands on: dark, jointed, no lit nosing
  for (let y = base; y < floor; y++) for (let x = 60; x < 260; x++) { const j = y - base, k = x - 60; img.px(x, y, at(STU, j === floor - base - 1 || (k + (j > 12 ? 17 : 0)) % 34 === 0 || j === 12 ? 0 : 1)); }
  // ---------------------------------------------------------------- 7. age: rain runs from the cornice down the stucco, damp in the plinth
  for (const [x, y, len] of [[70, 92, 40], [246, 92, 26], [104, 92, 18], [208, 92, 30]]) for (let j = 0; j < len; j++) for (let i = 0; i < (j < len / 2 ? 2 : 1); i++) { const X = x + i + Math.round(Math.sin(j * 0.3) * 0.6), Y = y + j, c = img.get(X, Y); if (STU.includes(c) && hash(X >> 1, Y >> 2, 9) < 0.85) img.px(X, Y, lit(c, -1)); }
  done(img, 'dukesrow shrine', (im) => {
    for (const [x, y] of [[cx - 78, 98], [cx + 75, 100], [cx - 11, 60], [cx + 120, 106]]) { im.px(x, y, GR[2]); im.px(x + 1, y, GR[3]); im.px(x, y + 1, GR[2]); }   // moss in the gilt and on the yew's crown
    im.px(cx + 4, 37, GD[4]);                                                                // the one glint, on the coronet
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
    let bar = false, litb = false;
    if (m && y >= spring) { const i = x - (cx - cr), j = y - spring; bar = i % 11 === 10 || i % 11 === 0 && i > 0 || j % 14 === 0 || j === 41 || j === 40; litb = i % 11 === 0 || j % 14 === 0; }
    else if (m) { const th = Math.atan2(x + 0.5 - cx, spring - y - 0.5), k = th / (Math.PI / 4); bar = Math.abs(k - Math.round(k)) < 0.09 * cr / Math.max(3, Math.hypot(x + 0.5 - cx, spring - y - 0.5)) * 3.2 || Math.hypot(x + 0.5 - cx, y + 0.5 - spring) < 4; litb = x > cx; }
    else { const i = (x >= 104 ? x - 104 : x - 36), j = y - sideTop; bar = i === 9 || i === 10 || j % 14 === 0 || j === 35 || j === 36; litb = i === 10 || j % 14 === 0; }
    if (bar) img.px(x, y, DR[litb ? 4 : 2]); }
  // ---------------------------------------------------------------- the frame: jambs, two little columns, the entablatures over the side lights, the archivolt, the keystone
  for (let y = sideTop - 12; y < sill; y++) for (const [x0, w] of [[30, 6], [124, 6]]) for (let i = 0; i < w; i++) img.px(x0 + i, y, DR[i === 0 ? 2 : i === w - 1 ? (x0 > cx ? 4 : 3) : i === 1 ? (x0 > cx ? 2 : 4) : 3]);
  for (const x0 of [56, 96]) { for (let y = spring + 6; y < sill; y++) for (let i = 0; i < 8; i++) img.px(x0 + i, y, DR[i === 0 ? 2 : i >= 6 ? 4 : i === 1 ? 2 : 3]);
    for (let y = spring + 2; y < spring + 6; y++) for (let i = -1; i < 9; i++) img.px(x0 + i, y, y === spring + 2 ? GILT[i > 5 ? 3 : 2] : y === spring + 5 ? GILT[0] : GILT[i > 4 ? 2 : 1]); }   // their small gilt capitals
  for (const [x0, x1] of [[28, 64], [96, 132]]) band(img, x0, x1, spring - 4, [4, 3, 1, 3, 3, 2, 1, 3, 3, 1], { joint: 99, shadow: false });
  for (let y = spring - cr - 7; y < spring - 4; y++) for (let x = cx - cr - 7; x < cx + cr + 7; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - spring); if (d < cr || d >= cr + 7) continue;
    const q = d - cr, Lo = ((x + 0.5 - cx) * LX + (y + 0.5 - spring) * LY) / d, vk = Math.floor((Math.atan2(spring - y - 0.5, x + 0.5 - cx) / Math.PI) * 9);
    let t = q < 1 ? 1 : q < 2.5 ? (Lo > 0.2 ? 4 : 3) : q < 5.5 ? 3 : (Lo > 0.25 ? 4 : 2); if (Math.abs((Math.atan2(spring - y - 0.5, x + 0.5 - cx) / Math.PI) * 9 - Math.round((Math.atan2(spring - y - 0.5, x + 0.5 - cx) / Math.PI) * 9)) < 0.07 && q > 1) t = 1;
    img.px(x, y, DR[t]); void vk; }
  for (let y = spring - cr - 10; y < spring - cr + 2; y++) for (let x = cx - 4; x < cx + 4; x++) img.px(x, y, DR[y === spring - cr - 10 ? 4 : x >= cx + 2 ? 4 : x === cx - 4 ? 2 : 3]);   // the keystone, plain
  // ---------------------------------------------------------------- the sill on consoles (over his head), the apron's two sunk panels, the plinth
  for (let y = sill; y < sill + 4; y++) for (let x = 26; x < 134; x++) img.px(x, y, DR[y === sill ? ((x - 26) % 36 === 35 ? 1 : 4) : y === sill + 3 ? 1 : x >= 132 ? 4 : 3]);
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
  const inN = shellNiche(img, cx, ys, nr, nb, { ribs: 11 });
  // the urn: a lead campana on a square foot, gadrooned under its waist, its lip turned out, two little scroll handles
  const uy0 = 132, uy1 = nb, rOf = (y) => { const v = (y - uy0) / (uy1 - uy0); if (v < 0.07) return 17; if (v < 0.12) return 15; if (v < 0.44) return 15 - (v - 0.12) * 4; if (v < 0.48) return 13.2; if (v < 0.7) return 13 - Math.pow((v - 0.48) / 0.22, 1.6) * 8.5; if (v < 0.8) return 3.8; if (v < 0.86) return 6.5; return 8.5; };
  shadeOn(img, (x, y) => inN(x, y) > 0 && y + 7 >= uy0 && y + 7 <= uy1 && Math.abs(x + 0.5 - cx - 5) < rOf(y + 7), 1, [cx - 30, uy0, cx + 30, nb]);
  // the box, clipped to a ball, sat in the urn's mouth; its shadow on the niche's back
  const M = new Img(160, 288); M.ellipse(cx, uy0 - 11, 14, 13, ON);
  shadeOn(img, (x, y) => inN(x, y) > 0 && !M.a(x, y) && M.a(x + 5, y - 7), 1, [cx - 30, uy0 - 30, cx + 30, uy0 + 10]);
  clipped(img, M, BOX, { seed: 4, b: 2.2, marks: 0.4 });
  lathe(img, cx, uy0, uy1 - 1, rOf, (x, y, band, u, v) => { let t = 2 + band; if (v > 0.5 && v < 0.7 && ((x - cx + 40) % 3 === 0)) t -= 1; if (Math.abs(v - 0.48) < 0.02 || (v > 0.07 && v < 0.1)) t = 1; if (v < 0.04) t = Math.max(t, 3); return LEAD[clamp(t, 0, 4)]; });
  for (const s of [-1, 1]) for (const [i, j, k] of [[0, 0, 3], [1, 0, 2], [1, 1, 1], [1, 2, 2], [0, 3, 1], [1, 3, 2]]) img.px(cx + s * (14 + i) - (s < 0 ? 1 : 0), uy0 + 9 + j, LEAD[s > 0 ? k + 1 : k]);   // the handles
  // the sill (over his head) on two consoles, a sunk panel under it, the plinth
  for (let y = nb; y < nb + 4; y++) for (let x = cx - nr - 8; x < cx + nr + 8; x++) img.px(x, y, DR[y === nb ? 4 : y === nb + 3 ? 1 : x >= cx + nr + 6 ? 4 : 3]);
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
  // the cap: a cornice over a frieze and a cushion, cream
  band(img, cx - 25, cx + 25, 76, [4, 3, 3, 1, 3, 2, 1], { joint: 99, sh: 0 });
  for (let y = 83; y < 96; y++) { const j = y - 83, hw = j < 3 ? 22 : j < 9 ? 21 : 22; for (let x = cx - hw; x < cx + hw; x++) img.px(x, y, DR[j === 0 ? 1 : j === 12 ? 1 : j === 11 ? (x >= cx + hw - 3 ? 4 : 3) : x >= cx + hw - 2 ? 4 : x === cx - hw ? 2 : 3]); }
  shadeOn(img, (x, y) => true, 1, [cx - 20, 96, cx + 20, 98]);
  // the pineapple on its plinth: a turned body of scales, each lit on its upper-right edge, a crown of stiff leaves
  for (let y = 64; y < 76; y++) for (let x = cx - 10; x < cx + 10; x++) img.px(x, y, DR[y === 64 ? 4 : y === 75 ? 1 : x >= cx + 8 ? 4 : x === cx - 10 ? 2 : 3]);
  lathe(img, cx, 32, 63, (y) => { const v = (y - 32) / 31; return v > 0.92 ? 5 : 10.5 * Math.sin(Math.min(1, v * 1.08 + 0.1) * Math.PI) ** 0.75; }, (x, y, band) => {
    const a = (x - cx + 64) + (y - 32) * 1.5, b = (x - cx + 64) - (y - 32) * 1.5, ia = ((a % 6) + 6) % 6, ib = ((b % 6) + 6) % 6;
    let t = 3 + Math.max(-2, band); if (ia < 1 || ib < 1) t -= 1; else if (ia > 4.4 && ib > 1.5 && ib < 4) t += 1; return DR[clamp(t, 0, 4)]; });
  for (const [a, len] of [[-1.57, 24], [-1.92, 20], [-1.22, 20], [-2.3, 14], [-0.85, 14], [-2.7, 9], [-0.45, 9]]) for (let k = 0; k < len; k++) {
    const x = cx + Math.cos(a) * k * (0.6 + (k / len) * 0.4), y = 35 + Math.sin(a) * k, w = k < len * 0.6 ? 2 : 1, east = Math.cos(a) > 0.2;
    for (let i = 0; i < w; i++) img.px(Math.round(x) + i, Math.round(y), DR[i === w - 1 ? (east || a === -1.57 ? 4 : 3) : 2]); }
  done(img, 'dukesrow pier', (im) => { for (const [x, y] of [[cx - 15, 91], [cx + 9, 141]]) { im.px(x, y, GR[2]); im.px(x + 1, y, GR[3]); im.px(x, y + 1, GR[1]); } });
}

// ================================================================ the hangings
// the rod: iron, a dull gilt pineapple at each end (the Row's finial), resting in two hooks driven into the wall over it
function rod(img, cx, ry) {
  for (let x = cx - 41; x <= cx + 41; x++) for (let j = 0; j < 3; j++) img.px(x, ry - 1 + j, IR[j === 0 ? 4 : j === 1 ? 3 : 1]);
  for (const s of [-1, 1]) { const x0 = cx + s * 44;
    for (let j = -3; j <= 4; j++) for (let i = -3; i <= 3; i++) { const dx = (i + 0.5) / 3, dy = (j - 0.5) / 4.2; if (dx * dx + dy * dy > 1) continue;
      const Lo = dx * LX * 1.2 + dy * LY, k = ((i + 3 + (j & 1)) >> 1) + j * 2; img.px(x0 + i, ry + j, GILT[clamp((Lo > 0.45 ? 3 : Lo > -0.15 ? 2 : 1) - (k % 3 === 0 && Lo < 0.45 ? 1 : 0), 0, 3)]); }
    for (const [i, h, c] of [[-1, 3, GILT[1]], [0, 4, GILT[2]], [1, 3, GILT[2]]]) for (let j = 0; j < h; j++) img.px(x0 + i, ry - 4 - j, c); img.px(x0, ry - 8, GILT[3]); }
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
    else { const sheen = (x - cx) * 0.7 - (y - cy) * 0.7; c = HL[sheen > 8 && sheen < 20 ? 2 : 1]; }
    img.px(x, y, c); }
  // a laurel of dull gilt round the shield's foot and sides, its leaves paired up the stems, the moon on the east ones
  for (const s of [-1, 1]) { for (let k = 0; k <= 15; k++) { const a = Math.PI / 2 + s * (0.2 + k * 0.1), x = cx + Math.cos(a) * 16, y = cy - 3 + Math.sin(a) * 17;
      img.px(Math.round(x), Math.round(y), GILT[1]); if (k % 2 === 1) { const ox = Math.round(x + s * 1.5), oy = Math.round(y + 0.6); img.px(ox, oy, GILT[s > 0 ? 3 : 2]); img.px(ox + s, oy, GILT[2]); img.px(ox, oy + 1, GILT[1]); img.px(Math.round(x - s * 1.4), Math.round(y - 0.4), GILT[1]); } } }
  const sx = cx, sy = cy - 4; for (let y = sy - 12; y < sy + 16; y++) for (let x = sx - 11; x < sx + 11; x++) { const dy = y - (sy - 12), hw = dy < 15 ? 11 : 11 - (dy - 15) * 0.85; if (Math.abs(x + 0.5 - sx) > hw) continue; const e = Math.abs(x + 0.5 - sx) > hw - 1.5 || dy === 0;
    img.px(x, y, e ? GILT[x > sx ? 2 : 1] : LEAD[2 + (x > sx + 4 ? 1 : 0) - (x < sx - 6 ? 1 : 0)]); }
  stamp(img, KEY, sx - 2, sy - 7, GILT, { b: 1 });
  stamp(img, CORONET, sx - 5, sy - 21, GILT, { b: 1 });
  for (const s of [-1, 1]) for (let k = 0; k <= 34; k++) { const t = k / 34, x = Math.round(lerp(cx + s * 12, cx, t)), y = Math.round(lerp(cy - R + 12, 6, t)); img.px(x, y, RP[(k >> 1) % 2 ? 3 : 2]); }   // the cord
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
