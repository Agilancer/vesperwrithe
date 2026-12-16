// Mages' Rise ledges, part C: the five slung on iron chains (roster: _plats_a.mjs). Each is made fast to its chains by eye plates at
// x 2 and W - 6 just under the walking line; whatever hangs under one is round or blunt, never a point.
import { mk, fillR, rc, gl, idx, P, h3, legRole, top, bolt, eyes, rune, brace, block,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, BK, OL, E, Z } from './_plats_kit.mjs';
const CL = E.cloud;

export const ITEMS = [];
// a small bronze ward-bell side-on on its hanger: crown, shoulder, waist, flared lip, the clapper's ball showing under the mouth
const bellS = (img, cx, y, w, h) => { gl(img, cx - 1, y, 'ab|c.', { a: idx(IR, 2), b: idx(IR, 3.2), c: idx(IR, 1.2) });
  for (let j = 0; j < h; j++) { const v = j / (h - 1), half = (w / 2) * (v < 0.25 ? 0.55 + v * 1.4 : v < 0.75 ? 0.9 + (v - 0.25) * 0.1 : 0.95 + (v - 0.75) * 0.3), x0 = Math.round(cx - half), x1 = Math.round(cx + half) - 1;
    for (let x = x0; x <= x1; x++) { const u = (x + 0.5 - cx) / half; P(img, x, y + 2 + j, BZ, j === h - 1 ? 1.4 : 2.8 + (u > 0.45 ? 1.2 : u > 0 ? 0.4 : u < -0.55 ? -1.2 : -0.3) + (j === 0 ? 0.3 : 0)); } }
  gl(img, cx - 1, y + 2 + h, 'ab', { a: idx(IR, 1.2), b: idx(IR, 2.6) }); };

// 14. a bell gallery on chains: an oak walk catching the cold light, its boards' edge, an iron frame under it, and from the frame's bar
// a small bronze ward-bell to the tile, no two alike in size
ITEMS.push(mk('mrp_chain_bell_gallery', 'Oak walk on an iron frame, ward-bells hung from its bar', 24, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, CL, 4.2); P(img, x, 1, WD, 3.2); P(img, x, 2, DP, 0.7); for (let j = 3; j < 5; j++) P(img, x, j, WD, j === 4 ? 1.4 : 2.4 - (x % 16 === 7 && x < W - 1 ? 1.2 : 0)); P(img, x, 5, DP, 0.6); }
  fillR(img, 0, W, 6, [3.2, 2.4, 1.2], IR);
  T((x0) => bolt(img, x0 + 12, 6, IR, 2.6));
  T((x0, role, t) => { if (role === 's') return; const w = [8, 6, 7, 6, 8][t % 5], h = w - 1 + (t % 2); bellS(img, x0 + 8 - (t % 3 === 1 ? 2 : 0), 9, w, h); });
  eyes(img, W, 1);
}, { chain: true }));

// 15. a gantry on chains: an iron plate deck (cool, the walking line) on one squared oak beam, strapped round with flat iron at every
// tile (two bolts through each strap), and at the middle of the run a ward-orb lamp hung under the beam: a link, an iron cap, a dull
// frosted orb (violet-white, brightest a little up and east) held in a cage of an equator band and two curved ribs, a knop under
const SH = Z.shroud;                                                                                 // the frosted orb's violet-white
ITEMS.push(mk('mrp_chain_orb_gantry', 'Iron-decked oak gantry beam, a caged frosted orb lamp hung at its middle', 31, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, IR, 4.6); P(img, x, 1, IR, 3.6); P(img, x, 2, DP, 0.7); P(img, x, 3, IR, 2.4); P(img, x, 4, DP, 0.5); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) P(img, x, 5 + j, WD, j === 0 ? 3 : j === 7 ? 1 : j === 6 ? 1.6 : 2.2 - (x === 0 ? 0.8 : 0) + (x === W - 1 ? 0.6 : 0));
  T((x0, role, t) => { for (let i = 0; i < 5; i++) P(img, x0 + 1 + ((t * 5) % 4) + i, 7 + (t % 3), WD, 1.4);                                   // a check in the oak
    for (let j = 4; j < 13; j++) { P(img, x0 + 10, j, IR, 1.4); P(img, x0 + 11, j, IR, j === 4 ? 3.6 : j === 12 ? 1.6 : 2.6); P(img, x0 + 12, j, IR, j === 4 ? 4 : j === 12 ? 2 : 3.2); }   // the strap, round the beam
    bolt(img, x0 + 11, 6, IR, 2.8); bolt(img, x0 + 11, 10, IR, 2.8); });
  T((x0, role) => { if (role !== 'c') return; const cx = x0 + 8;                                       // centred: the orb and its outline stay in its own frame
    gl(img, cx - 1, 13, 'ab|c.|.a', { a: idx(IR, 2.4), b: idx(IR, 3.4), c: idx(IR, 1.2) });                                                         // the link
    gl(img, cx - 3, 16, '.abbc.|dbbbbe', { a: idx(IR, 2.4), b: idx(IR, 3), c: idx(IR, 3.8), d: idx(IR, 1.4), e: idx(IR, 2.6) });                  // the cap
    const oy = 23.5, R = 5.6;
    for (let y = 17; y < 30; y++) for (let x = cx - 6; x < cx + 6; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - oy, d = Math.hypot(dx, dy); if (d > R) continue; const c = Math.hypot(dx - 1.4, dy + 1.4), m = 0.6 * Math.sqrt(Math.max(0, R * R - dy * dy));
      let col = idx(SH, c < 2.2 ? 3 : d > R - 1 ? (dx - dy > 0 ? 2 : 1) : 2);
      if (Math.abs(Math.abs(dx) - m) < 0.5 && Math.abs(dy) < R - 1.2) col = idx(IR, dx > 0 ? 3 : 1.8);                                             // the cage's two ribs
      if (y === 23) col = idx(IR, dx > 2 ? 3.6 : 2.6); else if (y === 24) col = idx(IR, 1.6);                                                          // its equator band
      img.px(x, y, col); }
    gl(img, cx - 1, 29, 'ab|.c', { a: idx(IR, 1.6), b: idx(IR, 3), c: idx(IR, 2) }); });                                                              // the knop
  eyes(img, W, 1);
}, { chain: true }));

// 16. a great drop-bar slung on chains: an oak bar banded with iron every tile, the Duke's dull ochre chain wound round it in a
// long spiral (never on the walking line), and at the middle of the run his padlock hanging from the chain
ITEMS.push(mk('mrp_chain_gate_bar', 'Iron-banded oak drop-bar, the Duke\'s ochre chain wound round it, padlocked', 26, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, CL, 4); P(img, x, 1, WD, 3.4); P(img, x, 2, DP, 0.7); for (let j = 3; j < 12; j++) P(img, x, j, WD, j === 3 ? 2.6 : j > 9 ? 1.4 : 2.2); P(img, x, 12, WD, 0.8); }
  T((x0, role, t) => { for (let i = 0; i < 7; i++) P(img, x0 + 4 + ((t * 3) % 6) + i, 5 + (t % 3), WD, 1.4); for (let i = 0; i < 4; i++) P(img, x0 + 9 - ((t * 5) % 7) + i, 8, WD, 3);
    for (let j = 1; j < 13; j++) { P(img, x0 + 1, j, IR, 1.6); P(img, x0 + 2, j, IR, 3); P(img, x0 + 3, j, IR, j === 1 ? 4 : 2.4); } bolt(img, x0 + 2, 4, IR, 3); bolt(img, x0 + 2, 9, IR, 3);
    // the ochre chain: one turn to the tile, crossing the face from the top down to the east (the near side of the turn)
    for (let k = 0; k < 5; k++) { const lx = x0 + 5 + k * 2, ly = 2 + k * 2; if (k % 2 === 0) gl(img, lx, ly, 'ab.|c.d|.ee', { a: idx(OC, 2.6), b: idx(OC, 3.4), c: idx(OC, 1.4), d: idx(OC, 2.6), e: idx(OC, 1) }); else gl(img, lx, ly, 'ab|cd', { a: idx(OC, 2), b: idx(OC, 3), c: idx(OC, 1), d: idx(OC, 2) }); } });
  T((x0, role) => { if (role !== 'c') return; const cx = x0 + 8;
    gl(img, cx - 1, 13, 'ab|c.|.a', { a: idx(OC, 2.4), b: idx(OC, 3.2), c: idx(OC, 1.2) });
    gl(img, cx - 2, 16, '.ab.|c..d|c..d', { a: idx(IR, 3), b: idx(IR, 4), c: idx(IR, 2), d: idx(IR, 3.6) });
    gl(img, cx - 3, 19, 'abbbbc|deeeef|deghef|deehef|iiiiij', { a: idx(OC, 2), b: idx(OC, 3), c: idx(AU, 1.4), d: idx(OC, 1), e: idx(OC, 2.2), f: idx(OC, 3), g: idx(DP, 0), h: idx(DP, 1), i: idx(OC, 0.6), j: idx(OC, 1.4) }); });
  eyes(img, W, 1);
}, { chain: true }));

// 17. a hung reading platform: a flat oak deck (the cold light on its top, a beaded edge under it), and under the middle of the run
// (or a lone tile) a slanted book-rest: a small oak desk box, flat below, its lid sloping down to the east with a lip to stop the
// book, hung from the deck on two iron straps bolted to its sides
ITEMS.push(mk('mrp_chain_lectern', 'Hung reading platform: flat oak deck, a slanted book-rest on two straps', 24, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, CL, 4.2); P(img, x, 1, WD, 3.4); P(img, x, 2, DP, 0.7); for (let j = 3; j < 6; j++) P(img, x, j, WD, j === 3 ? 2.6 : j === 5 ? 1.2 : 2.2 - (x % 16 === 15 && x < W - 1 ? 1 : 0)); }
  for (let x = 0; x < W; x++) { const u = x % 4; P(img, x, 6, BK, u === 1 ? 3.6 : u === 2 ? 3 : 2); P(img, x, 7, BK, 1.2); }
  T((x0, role) => { if (role !== 'c' && role !== 's') return; const xa = x0 + 2, xb = x0 + 13;
    for (const sx of [xa, xb]) for (let y = 8; y < 22; y++) { P(img, sx, y, IR, sx === xb ? 3.2 : 1.8); }                                     // the two straps
    // the desk box: a sloping lid (high at the west, low at the east), its lip, a plain front, flat below
    for (let x = xa + 1; x < xb; x++) { const i = x - xa - 1, lid = 12 + Math.round(i * 0.35);
      P(img, x, lid, CL, 3.6); P(img, x, lid + 1, WD, 3);
      for (let y = lid + 2; y < 22; y++) P(img, x, y, WD, y === 21 ? 1.2 : y === lid + 2 ? 1.6 : 2.2 + (x === xb - 1 ? 0.6 : 0)); }
    for (let y = 14; y < 17; y++) P(img, xb - 1, y, BK, y === 14 ? 3.4 : 2.4);                                                                     // the book stop at the low end
    for (const sx of [xa, xb]) bolt(img, sx - (sx === xa ? 0 : 1), 18, IR, 2.6); });
  eyes(img, W, 1);
}, { chain: true }));

// 18. a glyph-cutter's cradle on chains: a deck of planks (butted at their own places) on one long squared bearer, an iron stirrup
// strap round both at every tile, and from the bearer at the middle a wooden bucket on a hook, iron-hooped, the handles of the cutter's chisels standing in it
ITEMS.push(mk('mrp_chain_cradle', 'Glyph-cutter\'s cradle: planks on a bearer, iron stirrups, a chisel bucket on a hook', 26, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, CL, 3.8); P(img, x, 1, WD, 3); P(img, x, 2, DP, 0.7); P(img, x, 3, WD, 1.8); P(img, x, 4, DP, 0.4); }
  // the bearer: one long squared timber under the planks; at every tile an iron stirrup strap round deck and bearer, bolted
  for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) P(img, x, 5 + j, WD, j === 0 ? 3 : j === 3 ? 1 : 2.2 - (x === 0 ? 0.8 : 0) + (x === W - 1 ? 0.6 : 0));
  T((x0, role, t) => { const bx = x0 + 2 + ((t * 7) % 9); P(img, bx, 1, WD, 1.2); P(img, bx, 2, WD, 1); P(img, bx, 3, WD, 0.8); P(img, bx + 1, 2, WD, 3.2);
    for (let i = 0; i < 6; i++) P(img, x0 + 3 + ((t * 5) % 7) + i, 6 + (t % 2), WD, 1.4);
    const sx = x0 + 12; for (let j = 1; j < 9; j++) { P(img, sx, j, IR, 1.6); P(img, sx + 1, j, IR, j === 1 ? 4 : 3); } P(img, sx - 1, 8, IR, 1.2); P(img, sx + 2, 8, IR, 2); bolt(img, sx, 6, IR, 3.2); });
  T((x0, role) => { if (role !== 'c') return; const cx = x0 + 8;
    gl(img, cx - 1, 9, '.a|b.|.c|ca|.a', { a: idx(IR, 3), b: idx(IR, 2), c: idx(IR, 1.6) });
    for (const [dx, h, R, b] of [[-2, 4, WD, 3], [0, 5, BK, 3.6], [2, 3, WD, 2.6]]) for (let j = 0; j < h; j++) P(img, cx + dx, 18 - h + j, R, b - (j === h - 1 ? 0.8 : 0));
    for (let j = 0; j < 7; j++) { const half = 4 - (j > 4 ? 1 : 0); for (let i = -half; i < half; i++) { let tt = 2.2 + (i >= half - 2 ? 0.8 : i < -half + 2 ? -0.8 : 0); if (j === 0) tt = 3; if (j === 6) tt = 1; P(img, cx + i, 17 + j, j === 1 || j === 5 ? IR : WD, j === 1 || j === 5 ? tt + 0.4 : tt); } } });
  eyes(img, W, 1);
}, { chain: true }));
