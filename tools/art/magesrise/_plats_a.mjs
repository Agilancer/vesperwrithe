// Mages' Rise ledges (18): thirteen held up at the wall or by the ward, five slung on iron chains (ENV.iron). Keys mrp_.
// ROSTER
//  A (held)   mrp_loggia_balcony    the loggia's balustrade: a pale coping on turned balusters (open between), a bottom rail on corbels
//             mrp_corbel_gallery    a tower's gallery slab on a corbel table: a three-course corbel under every tile, a rune in each
//             mrp_wardstone_lintel  a deep ward-stone lintel with runes cut along it, its ends on stepped corbels from the wall
//             mrp_ablaq_string      an ablaq string course: a pale coping over joggled pale and dark blocks, on ablaq corbels
//             mrp_crystal_ledge     a dark rock mass cut flat on top, crystal prisms breaking out of its face pointing up and out
//             mrp_glyph_console     a shelf on frontal consoles, each with a column of cut glyphs and a scroll at its foot
//  B (held)   mrp_interlace_cap     the coping of a pierced interlace screen (open behind the straps), its sill on corbels
//             mrp_stair_landing     a thick landing slab, its ends carried on quadrant arches sprung from corbels at the wall
//             mrp_bay_roof          a college window bay's roof: lead flat with its rolls, a cornice of blocks, a glyph frieze, corbels
//             mrp_buttress_offset   a corbelled buttress offset: a slate-hung cap over courses stepping in to a blunt corbel
//             mrp_reading_balcony   an oak reading balcony: boarded floor, a brass rail on the fascia, wrought scroll brackets
//             mrp_hover_stone_a     a thick dressed ward-stone on one continuous violet ward-ring seen edge-on, touching its underside
//             mrp_hover_stone_b     a thin slab over a deep square keel, girt by a violet ring that passes round the keel, a rune alight
//  C (chains) mrp_chain_bell_gallery an oak walk on an iron frame, small ward-bells hung along its bar
//             mrp_chain_orb_gantry  an iron-decked oak beam strapped with iron, a caged frosted orb lamp hung at its middle
//             mrp_chain_gate_bar    a great iron-banded oak drop-bar, the Duke's ochre chain wound round it, his padlock at the middle
//             mrp_chain_lectern     a hung reading platform: a flat oak deck, a slanted book-rest box hung on two straps under it
//             mrp_chain_cradle      a glyph-cutter's cradle: planks on a long bearer, iron stirrups, a chisel bucket on a hook
import { mk, fillR, rc, gl, idx, P, h3, legRole, top, bevel, bolt, nail, eyes, rune, spell, brace, block, corbel, console_,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, BK, MO, OL } from './_plats_kit.mjs';

export const ITEMS = [];
const cylB = (i, w) => { const u = (i + 0.5) / w; return u < 0.22 ? -1 : u < 0.45 ? -0.3 : u < 0.75 ? 0.3 : 0.9; };

// 1. the loggia's balustrade top: a pale coping (the walking line) with a small bed mould, two turned balusters to the tile (a cap
// block, a neck, a vase swelling low, a ring and a square plinth) with open air between them, a bottom rail they stand on, and under
// the ends and the middle (and under a lone tile) a three-course corbel from the wall, seated right under the rail, flat below
ITEMS.push(mk('mrp_loggia_balcony', 'Loggia balustrade: coping on turned balusters, rail on corbels', 37, OL, (img, n, W, T) => {
  const y = top(img, W, MB, [3.8, 3.4, 3], { sheen: 6 });
  fillR(img, 0, W, y, [2.8, 1.6], MB);
  const PROF = [6, 4, 2, 2, 2, 4, 4, 6, 6, 6, 4, 2, 4, 6, 6], RING = new Set([0, 1, 12, 13]);           // even widths: crisp both sides
  for (let x0 = 0; x0 < W; x0 += 16) for (const cx of [x0 + 4, x0 + 12]) PROF.forEach((w, j) => { const xs = cx - w / 2; for (let i = 0; i < w; i++) P(img, xs + i, y + 2 + j, MB, 2.8 + cylB(i, w) + (RING.has(j) ? 0.4 : 0) - (j === 14 || j === 1 ? 0.6 : 0)); });
  const ry = y + 2 + PROF.length; fillR(img, 0, W, ry, [3.8, 2.8, 2.6, 1.4], MB);
  T((x0, role) => { if (!legRole(role)) return; corbel(img, x0 + 8, ry + 4, role === 's' ? [14, 11, 8] : [12, 9, 6], 3, PL, 3); });
}));

// 2. a tower's corbelled gallery: a ward-stone slab with a hollow-chamfered edge under it, and a corbel table: under every tile a
// three-course corbel, a rune cut in its middle course (each its own); the ends go down a fourth course
ITEMS.push(mk('mrp_corbel_gallery', 'Tower gallery on a corbel table, a rune on every corbel', 27, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4.6, 4, 3.6, 3.2]);
  fillR(img, 0, W, y, [3.2, 2.2], PL);
  // each corbel: three courses stepping in, flat below (a lone tile's is one broad block, flat-bottomed)
  T((x0, role, t) => { const end = role !== 'm' && role !== 'c', ws = role === 's' ? [14, 14, 13] : end ? [13, 11, 9, 7] : [12, 10, 8];
    ws.forEach((w, k) => { const xs = x0 + 8 - Math.floor(w / 2), last = k === ws.length - 1; for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { 
      let tt = 3.1 - k * 0.2 + (j === 0 ? 0.9 : 0); if (i === w - 1) tt += 0.7; else if (i === 0) tt -= 0.9; if (j === 3) tt -= 1; P(img, xs + i, y + 2 + k * 4 + j, PL, tt); } });
    rune(img, x0 + 7, y + 6, t * 3 + 1, PL, 2.9, { dead: (t % 4) === 2, glow: 2 }); });
}));

// 3. a ward-stone lintel on stepped corbels: a deep lintel with a rune cut every tile along its face (some dead, the ward gone out of
// them), its ends (and a lone tile) carried on three-course corbels built out of the wall, each course stepping in, flat below; a
// small two-course corbel under the middle of a long run
ITEMS.push(mk('mrp_wardstone_lintel', 'Ward-stone lintel on stepped corbels, runes along it', 31, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4.2, 3.6, 3.2, 3, 3, 2.9, 2.8, 2.6, 2.2]);
  T((x0, role, t) => { rune(img, x0 + 7, 5, t * 5 + 2, PL, 3, { dead: (t % 3) === 1 });
    if (role === 'w' || role === 'e' || role === 's') corbel(img, x0 + 8, y, role === 's' ? [14, 12, 9] : [13, 10, 7], 5, PL, 2.9);
    else if (role === 'c') corbel(img, x0 + 8, y, [8, 6], 3, PL, 2.9); });
}));

// 4. an ablaq string course: a pale coping (the walking line), then a course of blocks pale and dark by turns, their joints joggled
// (stepped half-way down so each block locks into the next), a small bed mould, and corbels of ablaq courses under the ends and middle
ITEMS.push(mk('mrp_ablaq_string', 'Ablaq string course: joggled pale and dark blocks on corbels', 25, OL, (img, n, W, T) => {
  const y = top(img, W, MB, [3.8, 3.2], { sheen: 6 });
  for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) { const jx = j < 4 ? x : x - 2, k = Math.floor(jx / 8) - (jx < 0 ? 1 : 0), u = ((jx % 8) + 8) % 8, pale = k % 2 === 0;
    let t = pale ? 3.2 : 1.6; if (u === 0) t = pale ? 2 : 0.6; else if (u === 7) t += 0.6; if (j === 0) t += pale ? 0.8 : 0.6; if (j === 7) t -= 0.8; if (j === 3 && (u === 0 || u === 1)) t = 0.6;
    if (x === 0) t -= 0.6; P(img, x, y + j, pale ? MB : PL, t); }
  fillR(img, 0, W, y + 8, [3, 1.6], MB);
  T((x0, role) => { if (!legRole(role)) return; (role === 's' ? [[14, MB, 3], [14, PL, 1.8], [13, MB, 2.8]] : [[10, MB, 3], [8, PL, 1.8], [6, MB, 2.8]]).forEach(([w, R, b], k) => { for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 ? 0.6 : 0); if (i === w - 1) t += 0.6; else if (i === 0) t -= 0.8; if (j === 2) t -= 0.7; P(img, x0 + 8 - Math.floor(w / 2) + i, y + 10 + k * 3 + j, R, t); } }); });
}));

// 5. a crystal ledge: a mass of the Rise's dark rock cut flat on top (the walking line: a 2 px lit bevel and its dark lip), its face
// broken in facets; out of its lower face crystal prisms break, pointing up and out (never down), ice and blue near the top, the
// violet only deep in the rock (nothing violet within 4 rows of the walk); under the ends the rock swells down into the wall; a lone
// tile is one block of it, flat below, with a prism breaking out of each side
const xtal = (img, x0, y0, L, w, ang, R, b, clip) => {                                                  // a prism rasterised at its own angle
  const ax = Math.sin(ang), ay = -Math.cos(ang), nx = -ay, ny = ax, hw = w / 2, tl = Math.max(2, w * 0.9);
  for (let y = Math.floor(y0 - L - 2); y <= y0 + 2; y++) for (let x = Math.floor(x0 - L - 2); x <= x0 + L + 2; x++) { if (clip && !clip(x, y)) continue;
    const dx = x + 0.5 - x0, dy = y + 0.5 - y0, s = dx * ax + dy * ay, t = dx * nx + dy * ny; if (s < 0 || s > L) continue; const lim = s > L - tl ? (hw * (L - s)) / tl : hw; if (Math.abs(t) > lim + 0.15) continue;
    const u = t / hw; let v = u > 0.34 ? b + 1 : u < -0.34 ? b - 1.1 : b; if (s > L - tl) v += 0.6; P(img, x, y, R, v); } };
ITEMS.push(mk('mrp_crystal_ledge', 'Crystal ledge: flat-cut rock, prisms breaking out up and outward', 30, OL, (img, n, W, T) => {
  const RT = 13;                                                                                     // the rock's usual underside
  T((x0, role, t) => {
    // the rock: one slanting fracture across each tile, the facet east of it turned to the moon, the one west of it in shade; the
    // underside lumpy; under an end it swells down into the wall; a lone tile flat below
    const fx0 = x0 + 4 + ((t * 7) % 8), sl = t % 2 ? 0.45 : -0.35;
    for (let i = 0; i < 16; i++) { const x = x0 + i, v = (i + 0.5) / 16, se = (q) => Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(q)) ** 2));
      let bot = RT; if (role === 'w') bot = RT + Math.round(12 * se(v * 1.15)); else if (role === 'e') bot = RT + Math.round(12 * se((1 - v) * 1.15)); else if (role === 's') bot = RT + 4;
      for (let y = 3; y < bot; y++) { const fxy = fx0 + Math.round(sl * (y - 3)); let tt = x > fxy ? 2.6 : 1.9; if (x === fxy && y > 3) tt = 0.8; else if (x === fxy + 1 && y > 3) tt = 3.2;
        if (y === 3) tt += 0.6; if (y === bot - 1) tt = 0.9; else if (y === bot - 2) tt -= 0.5; P(img, x, y, PL, tt); } }
    // the prisms: rooted low in the rock, pointing up and out (west tiles lean west, east tiles east, the middle both ways)
    const inT = (x) => x >= x0 && x < x0 + 16, clip = (x, y) => inT(x) && y >= 5 && y < img.h && (img.d[y * img.w + x] >>> 24) !== 0;   // only out of the rock's face
    const set = role === 'w' ? [[x0 + 6, 20, 12, 4, -0.5, IC, 2.4], [x0 + 11, 13, 7, 4, -0.2, GB, 2.4]] : role === 'e' ? [[x0 + 9, 20, 12, 4, 0.5, IC, 2.4], [x0 + 4, 13, 7, 4, 0.2, GB, 2.4]]
      : role === 's' ? [[x0 + 5, 16, 10, 4, -0.5, IC, 2.4], [x0 + 11, 16, 10, 4, 0.5, GB, 2.4]]
      : [[x0 + 6 + (t % 3), 12, 8, 4, t % 2 ? 0.45 : -0.45, t % 2 ? GB : IC, 2.4], [x0 + 10 - (t % 2), 12, 5, 3, t % 2 ? -0.3 : 0.35, GV, 2]];
    for (const [rx, ry, L, w, a, R, b] of set) { const RR = R === GV && ry - L < 9 ? GB : R; xtal(img, rx, ry, L, w, a, RR, b, (x, y) => clip(x, y) && (RR !== GV || y > 8)); } });
  bevel(img, W, PL, 5, PL, 4);
}));

// 6. a glyph console shelf: a ward-stone shelf with a bed mould, on frontal consoles under the ends and middle: each a head block,
// a tapering shaft with two glyphs cut down it (the grooves faintly alight), and a scroll curled at its foot; a lone tile sits on one
// broad flat block cut with two glyphs
ITEMS.push(mk('mrp_glyph_console', 'Shelf on glyph-cut consoles with scrolled feet', 31, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4.2, 3.6, 3]);
  fillR(img, 0, W, y, [3.4, 2], PL);
  T((x0, role, t) => { if (!legRole(role)) return; const cx = x0 + 8, y0 = y + 2;
    if (role === 's') { block(img, x0 + 1, y0, 14, 8, PL, 2.8); rune(img, x0 + 3, y0 + 1, t + 3, PL, 2.8, { glow: 1.8 }); rune(img, x0 + 10, y0 + 1, t + 4, PL, 2.8, { glow: 1.8 }); return; }
    for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) P(img, cx - 6 + i, y0 + j, PL, j === 0 ? 3.8 : 2.6 + (i === 11 ? 0.6 : i === 0 ? -0.8 : 0));
    for (let j = 0; j < 13; j++) { const w = 9 - Math.round(j * 0.25), xs = cx - Math.floor(w / 2); for (let i = 0; i < w; i++) P(img, xs + i, y0 + 2 + j, PL, 2.9 + (i === w - 1 ? 0.8 : i === 0 ? -0.9 : 0)); }
    rune(img, cx - 2, y0 + 3, t * 2 + 3, PL, 2.9, { glow: 1.8 }); rune(img, cx - 2, y0 + 9, t * 2 + 4, PL, 2.9, { glow: 1.8 });
    const sy = y0 + 17; for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) { const r = Math.hypot(i, j * 1.1); if (r > 3.9) continue; P(img, cx + i, sy + j, PL, r > 2.9 ? (i - j > 0 ? 3.8 : 1.8) : r > 1.5 ? 2.8 : 1.2); }
    P(img, cx, sy, PL, 3.4); P(img, cx + 1, sy - 1, PL, 1); });
}));
