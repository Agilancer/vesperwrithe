// Mages' Rise ledges (18): thirteen held up at the wall or by the ward, five slung on iron chains (ENV.iron). Keys mrp_.
// ROSTER
//  A (held)   mrp_loggia_balcony    the loggia's balustrade: a pale coping on turned balusters (open between), a bottom rail on corbels
//             mrp_corbel_gallery    a tower's gallery slab on a corbel table: a three-course corbel under every tile, a rune in each
//             mrp_wardstone_lintel  a deep ward-stone lintel with runes cut along it, bridging two bearing stones built into the wall
//             mrp_ablaq_string      an ablaq string course: a pale coping over joggled pale and dark blocks, on ablaq corbels
//             mrp_crystal_ledge     a crystal mass cleaved flat on top, its prisms packed upright, grown out of a lump of rock
//             mrp_glyph_console     a shelf on frontal consoles, each with a column of cut glyphs and a scroll at its foot
//  B (held)   mrp_interlace_cap     the coping of a pierced interlace screen (open behind the straps), its sill on corbels
//             mrp_stair_landing     a thick landing slab, its ends carried on quadrant arches sprung from corbels at the wall
//             mrp_bay_roof          a college window bay's roof: lead flat with its rolls, a cornice of blocks, a glyph frieze, corbels
//             mrp_buttress_offset   a corbelled buttress offset: a slate-hung cap over courses stepping in to a blunt corbel
//             mrp_reading_balcony   an oak reading balcony: boarded floor, a brass rail on the fascia, wrought scroll brackets
//             mrp_hover_stone_a     a thick dressed ward-stone held over a violet ward-ring seen edge-on, runes riding the ring
//             mrp_hover_stone_b     a thin slab over a deep square keel, girt by a violet ring that passes round the keel, a rune alight
//  C (chains) mrp_chain_bell_gallery an oak walk on an iron frame, small ward-bells hung along its bar
//             mrp_chain_orb_gantry  an iron lattice gantry, a ward-orb lamp hung at its middle
//             mrp_chain_gate_bar    a great iron-banded oak drop-bar, the Duke's ochre chain wound round it, his padlock at the middle
//             mrp_chain_lectern     a hung reading platform: a round oak floor on a shallow turned bowl, a flattened boss under it
//             mrp_chain_cradle      a glyph-cutter's cradle: planks on a long bearer, iron stirrups, a chisel bucket on a hook
import { mk, fillR, rc, gl, idx, P, h3, legRole, top, bevel, bolt, nail, eyes, rune, spell, brace, block, corbel, console_,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, BK, MO, OL } from './_plats_kit.mjs';

export const ITEMS = [];
const cylB = (i, w) => { const u = (i + 0.5) / w; return u < 0.22 ? -1 : u < 0.45 ? -0.3 : u < 0.75 ? 0.3 : 0.9; };

// 1. the loggia's balustrade top: a pale coping (the walking line) with a small bed mould, two turned balusters to the tile with open
// air between them, a bottom rail they stand on, and under the ends and the middle a two-course corbel from the wall (a lone tile
// rests flat on its rail)
ITEMS.push(mk('mrp_loggia_balcony', 'Loggia balustrade: coping on turned balusters, rail on corbels', 31, OL, (img, n, W, T) => {
  const y = top(img, W, MB, [3.8, 3.4, 3], { sheen: 6 });
  fillR(img, 0, W, y, [2.8, 1.6], MB);
  const PROF = [5, 3, 2, 3, 4, 5, 5, 5, 5, 4, 3, 2, 3, 5, 5];
  for (let x0 = 0; x0 < W; x0 += 16) for (const cx of [x0 + 4, x0 + 12]) PROF.forEach((w, j) => { const xs = Math.round(cx - w / 2); for (let i = 0; i < w; i++) P(img, xs + i, y + 2 + j, MB, 2.8 + cylB(i, w) + (j === 0 || j === 13 ? 0.4 : 0) - (j === 14 ? 0.6 : 0)); });
  const ry = y + 2 + PROF.length; fillR(img, 0, W, ry, [3.8, 2.8, 2.6, 1.4], MB);
  T((x0, role) => { if (!legRole(role) || role === 's') return; corbel(img, x0 + 8, ry + 4, [12, 8], 2, PL, 3); });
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

// 3. a ward-stone lintel bridging two bearing stones: a deep lintel with a rune cut every tile along its face (some dead, the ward gone
// out of them), its ends on square bearing stones built into the wall, each with its own glyph and a chamfered outer foot; a small
// console under the middle of a long run
ITEMS.push(mk('mrp_wardstone_lintel', 'Ward-stone lintel on two bearing stones, runes along it', 31, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4.2, 3.6, 3.2, 3, 3, 2.9, 2.8, 2.6, 2.2]);
  T((x0, role, t) => { rune(img, x0 + 7, 5, t * 5 + 2, PL, 3, { dead: (t % 3) === 1 });
    if (role === 'w' || role === 'e' || role === 's') { const bx = role === 'e' ? x0 + 2 : role === 'w' ? x0 + 1 : x0 + 2, bw = 13;
      for (let j = 0; j < 16; j++) { const cut = j > 11 ? j - 11 : 0; for (let i = 0; i < bw; i++) { const outer = role === 'w' ? i < cut : role === 'e' ? i >= bw - cut : false; if (outer) continue;
        let tt = 2.7; if (j === 0) tt = 3.6; else if (j === 15) tt = 1.4; if (i === bw - 1 || (role === 'e' && i === bw - 1 - cut)) tt += 0.7; else if (i === 0 || (role === 'w' && i === cut)) tt -= 0.9; P(img, bx + i, y + j, PL, tt); } }
      rune(img, bx + 5, y + 5, t * 2 + 6, PL, 2.7, { dead: role === 'e' }); }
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

// 5. a crystal ledge: a crystal mass cleaved flat on top (the walking line, cool), the prisms under the cleavage packed upright,
// each 4..7 px across with a dark west facet, a face and a lit east facet; their feet are bedded in a lump of dark rock, rounded
// below, that swells into a round boss under the ends where it grows out of the wall; at each end a prism breaks out sideways and up
ITEMS.push(mk('mrp_crystal_ledge', 'Crystal mass cleaved flat, packed prisms, grown out of rock', 31, OL, (img, n, W, T) => {
  const RS = [[IC, 1.8], [GB, 1.6], [IC, 2.2], [GV, 1.4], [GB, 1.9], [IC, 2]];
  T((x0, role, t) => { const ws = [[6, 5, 5], [5, 7, 4], [7, 4, 5], [4, 6, 6]][t % 4];
    let x = x0; ws.forEach((w, k) => { const [R, b] = RS[(t * 3 + k) % RS.length], d = 8 + ((t + k * 2) % 3);
      for (let i = 0; i < w; i++) for (let j = 3; j < 3 + d; j++) { let tt = b + (i === w - 1 ? 1.1 : i === w - 2 ? 0.5 : i === 0 ? -1.1 : 0); if (j === 3) tt += 0.6; P(img, x + i, j, R, tt); }
      x += w; });
    // the rock: a lumpy band under the feet of the prisms; under an end it swells into a round boss against the wall (largest at the
    // wall side, easing off along the run), under the middle a slight swell
    for (let i = 0; i < 16; i++) { const v = (i + 0.5) / 16; let add = 0;
      const se = (q) => Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(q)), 3)), 0.5);
      if (role === 'w') add = 10 * se(v); else if (role === 'e') add = 10 * se(1 - v); else if (role === 's') add = 6 * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs((v - 0.5) * 2.1)), 6)), 0.5); else if (role === 'c') add = 2 * se((v - 0.5) * 2);
      const bot = 16 + (i % 16 >= 6 && i % 16 <= 10 && role !== 's' ? 1 : 0) + Math.round(add), tp = 10 + ((i + t * 5) % 7 === 0 ? -1 : (i + t * 3) % 5 === 0 ? 1 : 0);
      for (let yy = tp; yy < bot; yy++) { let tt = 1.6 + (yy === tp ? 1 : yy === tp + 1 ? 0.5 : 0) + (h3((x0 + i) >> 2, yy >> 2, 61) < 0.3 ? 0.3 : 0); if (yy === bot - 1) tt = 0.9; P(img, x0 + i, yy, PL, tt); } }
    if (role === 'w' || role === 's') for (let s = 0; s < 6; s++) { P(img, x0 + 1 - s, 9 - Math.round(s * 0.7), GV, 2.4); P(img, x0 + 2 - s, 9 - Math.round(s * 0.7), GV, 3); P(img, x0 + 1 - s, 10 - Math.round(s * 0.7), GV, 1.2); }
    if (role === 'e' || role === 's') for (let s = 0; s < 6; s++) { P(img, x0 + 14 + s, 9 - Math.round(s * 0.7), IC, 2); P(img, x0 + 15 + s, 9 - Math.round(s * 0.7), IC, 3.4); P(img, x0 + 14 + s, 10 - Math.round(s * 0.7), IC, 1.4); } });
  bevel(img, W, IC, 5.2, IC, 4.2);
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
