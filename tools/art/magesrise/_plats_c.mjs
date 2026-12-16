// Mages' Rise ledges, part C: the five slung on iron chains (roster: _plats_a.mjs). Each is made fast to its chains by eye plates at
// x 2 and W - 6 just under the walking line; whatever hangs under one is round or blunt, never a point.
import { mk, fillR, rc, gl, idx, P, h3, legRole, top, bolt, eyes, rune, brace, block,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, BK, OL, E } from './_plats_kit.mjs';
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

// 15. an iron lattice gantry on chains: a plate deck (cool, the walking line), a girder under it of two chords and a Warren web (open
// in every triangle), and at the middle of the run a ward-orb lamp hung under the girder: two links, an iron cap, a glass ball faintly
// violet inside with a cold glint
ITEMS.push(mk('mrp_chain_orb_gantry', 'Iron lattice gantry, a ward-orb lamp hung at its middle', 30, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, IR, 4.6); P(img, x, 1, IR, 3.6); P(img, x, 2, DP, 0.7); P(img, x, 3, IR, 2.4); P(img, x, 4, DP, 0.5); }
  fillR(img, 0, W, 5, [3.2, 2], IR); fillR(img, 0, W, 13, [3, 1.4], IR);
  T((x0) => { for (let s = 0; s <= 6; s++) { const yy = 7 + s; for (const [x, d] of [[x0 + 1 + s, 0], [x0 + 14 - s, 1]]) { P(img, x, yy, IR, d ? 3.4 : 2); P(img, x + (d ? -1 : 1), yy, IR, d ? 2.2 : 3); } }
    for (let yy = 7; yy < 13; yy++) { P(img, x0 + 7, yy, IR, 2); P(img, x0 + 8, yy, IR, 3.2); } bolt(img, x0 + 7, 5, IR, 2.8); });
  T((x0, role) => { if (role !== 'c') return; const cx = x0 + 8;
    gl(img, cx - 1, 15, 'ab|c.|.a|.b', { a: idx(IR, 2.4), b: idx(IR, 3.4), c: idx(IR, 1.2) });
    gl(img, cx - 3, 19, '.abbc.|dbbbbe', { a: idx(IR, 2.4), b: idx(IR, 3.2), c: idx(IR, 4), d: idx(IR, 1.4), e: idx(IR, 3) });
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const r = Math.hypot(i + 0.5, j + 0.5); if (r > 4.4) continue; const l = (i + 0.5) * 0.6 - (j + 0.5) * 0.6;
      P(img, cx + i, 25 + j, GV, r > 3.5 ? (l > 0.5 ? 2 : 0.6) : r < 1.6 ? 2.6 : 1.2 + (l < -1 ? -0.4 : 0)); }
    gl(img, cx + 1, 22, 'ab|b.', { a: idx(IC, 4), b: idx(IC, 3) }); });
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

// 17. a hung reading platform: a round oak floor (its edge turned and beaded), seen edge-on, the cold light on its top; under the middle
// of the run a shallow turned bowl that carries it, with a flattened boss under it (a lone tile: a shorter bowl, flat under); its
// ends eased round under
ITEMS.push(mk('mrp_chain_lectern', 'Hung reading platform: turned oak floor on a bowl with a rounded boss', 24, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, CL, 4.2); P(img, x, 1, WD, 3.4); P(img, x, 2, DP, 0.7); for (let j = 3; j < 6; j++) P(img, x, j, WD, j === 3 ? 2.6 : j === 5 ? 1.2 : 2.2); }
  for (let x = 1; x < W - 1; x++) { const u = x % 4; P(img, x, 6, BK, u === 1 ? 3.8 : u === 2 ? 3 : 2); P(img, x, 7, BK, 1.4); }
  for (let x = 2; x < W - 2; x++) { P(img, x, 8, WD, 2); P(img, x, 9, WD, 1); }
  for (const [x, y] of [[0, 4], [0, 5], [1, 5], [W - 1, 4], [W - 1, 5], [W - 2, 5]]) img.px(x, y, 0);
  T((x0, role) => { if (role !== 'c' && role !== 's') return; const cx = x0 + 8;
    // the bowl: shallow, turned (a groove round it), broad and flat under; then a flattened knob, the boss
    const lone = role === 's', rows = lone ? [7, 7, 6.8, 6.5, 6.1] : [7, 7, 6.8, 6.5, 6.1, 5.6, 5, 4.4];
    for (let j = 0; j < rows.length; j++) { const half = rows[j]; for (let i = Math.round(cx - half); i < Math.round(cx + half); i++) { const u = (i + 0.5 - cx) / half; P(img, i, 10 + j, WD, (j === rows.length - 1 ? 1.2 : 2.2) + (u > 0.45 ? 1.1 : u > 0 ? 0.3 : u < -0.55 ? -1 : -0.3) + (j === 3 ? -0.6 : 0)); } }
    if (!lone) for (let j = 0; j < 3; j++) { const half = [3, 3.5, 3][j]; for (let i = Math.round(cx - half); i < Math.round(cx + half); i++) { const u = (i + 0.5 - cx) / half; P(img, i, 18 + j, WD, (j === 0 ? 2.6 : j === 2 ? 1.2 : 2.2) + (u > 0.3 ? 1 : u < -0.4 ? -0.8 : 0)); } } });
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
