// Dukes' Row ledges (18): thirteen held up from below or from the wall, five slung on chains (ENV.iron with gilt). Keys drp_.
// ROSTER
//  A (held)   drp_balustrade         a terrace balustrade's top rail on vase balusters and dies, a plinth, scroll consoles under it
//             drp_wall_coping        a garden wall's honey coping on a tile creasing, narrow brick, kneeler stones with a ball at the ends
//             drp_hedge_planter      a flat-clipped yew in a long stone planter with sunk panels, on consoles
//             drp_balcony            a honey slab on acanthus consoles, a gilded wrought-iron apron between them, its foot straight
//             drp_pergola_beam       an oak pergola beam with jasmine over its face, wrought-iron scroll brackets
//             drp_gazebo_cornice     a green-painted gazebo cornice: corona, bed mould, a key-fret frieze, small brackets
//  B (held)   drp_stair_landing      a cantilevered landing: moulded nosing, a panelled fascia, a coved soffit, stepped corbels
//             drp_coach_eave         a coach-house eave: slates, a lead roll, the grey-painted fascia, an iron gutter, carved eave brackets
//             drp_string_course      a honey stucco string course with a gilt fillet below the walk, plain console blocks
//             drp_orangery_cornice   the orangery's cornice: corona, bed mould, a triglyph frieze (no guttae), the architrave
//             drp_fountain_basin     a long wall-fountain basin with a gadrooned face, a dull gilt shell, scroll consoles
//             drp_pleached_box       a clipped lime box on its iron training frame, iron wall brackets
//             drp_sundial_terrace    a terrace coping over ashlar with a vertical sundial (hour lines, no numerals), corbels
//  C (chains) drp_chain_swing        a garden swing seat: an oak seat with iron straps and a carved apron
//             drp_chain_gallery      a hung walk of oak on iron hangers with flat-bottomed lanterns, unlit, under it
//             drp_chain_light_gantry an iron lattice girder with lampion cups on its face, dim
//             drp_chain_sedan        a sedan chair's base box: plum panels in gilt mouldings, its poles through iron staples
//             drp_chain_gate_bar     an iron-bound oak gate bar, a dull gilt padlock at the middle only
import { mk, fillR, rc, gl, idx, P, h3, legRole, edge, band, corbel, console_, ironBracket, clippedBox, bolt,
  LS, CR, LM, AU, IR, ST, LF, GR, BK, WD, FS, FC, VG, CU, DP, OL } from './_plats_kit.mjs';

export const ITEMS = [];
const cylT = (i, w) => { const u = (i + 0.5) / w; return u < 0.2 ? -1 : u < 0.45 ? -0.3 : u < 0.75 ? 0.4 : 0.9; };
// the support under a tile: scroll consoles at the ends and middle, a flat-bottomed corbel block under a lone tile
function supports(img, x0, role, y0, h, R, b, o = {}) {
  if (role === 's') { const k = Math.min(3, Math.max(2, Math.floor(h / 4))); corbel(img, x0 + 8, y0, 14, k, Math.floor(h / k), 1, R, b); return; }
  if (role === 'w') console_(img, x0 + 2, y0, h, 1, R, b, o); else if (role === 'e') console_(img, x0 + 13, y0, h, -1, R, b, o);
  else { const oc = { ...o, wt: Math.min(o.wt ?? 9, 7), wb: Math.min(o.wb ?? 4, 4) }; console_(img, x0 + 8, y0, h, 1, R, b, oc); console_(img, x0 + 7, y0, h, -1, R, b, oc); }
}

// 1. a terrace balustrade: the top rail (its lit bevel the walk), vase balusters two to a tile, a solid die over each support with a
// sunk panel, the plinth they stand on, scroll consoles under the plinth carrying it off the wall
ITEMS.push(mk('drp_balustrade', 'Grey stone terrace balustrade: rail, vase balusters, dies, plinth on consoles', 46, OL, (img, n, W, T) => {
  edge(img, W, ST, 6, 5, ST, 2.4);
  band(img, 0, W, 3, [[ST, 4.6], [ST, 4], [ST, 4], [ST, 2.6]]);
  band(img, 0, W, 31, [[ST, 5], [ST, 4.4], [ST, 4], [ST, 4], [ST, 3.4], [ST, 2.6]]);
  const prof = [3, 3, 2, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 2, 2, 1, 1, 1, 2, 3, 3, 3, 3];
  T((x0, role) => {
    if (legRole(role) && role !== 's') { for (let y = 7; y < 31; y++) for (let i = 0; i < 12; i++) { const pan = i > 2 && i < 9 && y > 10 && y < 27; P(img, x0 + 2 + i, y, ST, pan ? (i === 3 || y === 11 ? 2.6 : i === 8 ? 4.6 : 3.6) : i === 11 ? 4.8 : i === 0 ? 3 : 4); } }
    else for (const bx of [x0 + 1, x0 + 9]) prof.forEach((hw, j) => { const w = hw * 2; for (let i = 0; i < w; i++) P(img, bx + 3 - hw + i, 7 + j, ST, 4 + cylT(i, w) + (j === 0 ? 0.6 : 0)); });
    if (legRole(role)) supports(img, x0, role, 37, 9, ST, 4, { wt: 8, wb: 4 });
  });
}));

// 2. a garden-wall coping: the honey coping (its bevel the walk), a creasing of two thin tile courses under it, four courses of narrow
// brick, a flat stone plinth course under them, stepped stone corbels carrying the plinth off the wall; at each end a kneeler stone with a
// ball worked on its face
ITEMS.push(mk('drp_wall_coping', 'Garden-wall coping, tile creasing, narrow brick, a stone plinth course on corbels', 44, OL, (img, n, W, T) => {
  edge(img, W, LS, 6, 5, LS, 2);
  band(img, 0, W, 3, [[LS, 4], [LS, 4], [LS, 3]]);
  band(img, 0, W, 6, [[FS, 3], [FS, 2], [CR, 0], [FS, 3], [FS, 2]], (x, j) => (j !== 2 && x % 6 === 5 ? -1 : 0));
  for (let y = 11; y < 27; y++) { const c = Math.floor((y - 11) / 4), j = (y - 11) % 4, hdr = c % 4 === 3, len = hdr ? 4 : 8, off = hdr ? 2 : (c % 2) * 4;
    for (let x = 0; x < W; x++) { const u = ((x + off) % len + len) % len, k = Math.floor((x + off) / len); if (j === 3 || u === len - 1) { P(img, x, y, CR, 0); continue; }
      const tint = h3(k, c, 3) < 0.25 ? -0.5 : h3(k, c, 3) > 0.8 ? 0.4 : 0; P(img, x, y, FS, 2.6 + tint + (hdr ? -0.3 : 0) + (j === 0 ? 0.5 : 0) + (u === len - 2 ? 0.3 : 0)); } }
  band(img, 0, W, 27, [[LS, 5], [LS, 4], [LS, 3.6], [LS, 3.2], [LS, 2]]);
  T((x0, role) => {
    if (legRole(role)) corbel(img, x0 + 8, 32, 14, 3, 4, 1, LS, 3.6);
    // kneelers: a squared stone at the run's end, its face carrying a ball worked in relief
    const kn = (kx) => { for (let y = 3; y < 18; y++) for (let i = 0; i < 6; i++) P(img, kx + i, y, LS, y === 3 ? 5.6 : i === 5 ? 5 : i === 0 ? 3.6 : y === 17 ? 3 : 4.4);
      for (let yy = -2; yy <= 2; yy++) for (let xx = -2; xx <= 2; xx++) { const d = Math.hypot(xx, yy); if (d > 2.5) continue; P(img, kx + 3 + xx, 10 + yy, LS, d > 1.8 ? (xx - yy > 0 ? 5.4 : 3) : xx - yy > 0 ? 6.2 : 5); } P(img, kx + 1, 13, LS, 2.6); P(img, kx + 2, 13, LS, 2.6); P(img, kx + 3, 13, LS, 3); };
    if (role === 'w' || role === 's') kn(x0); if (role === 'e' || role === 's') kn(x0 + 10);
  });
}));

// 3. a clipped yew in a planter: the yew's flat-clipped top the walk (a lit bevel, the cut's dark lip under it), its face in packed
// clumps, the honey planter with a moulded rim and a sunk panel to each tile, scroll consoles under it
ITEMS.push(mk('drp_hedge_planter', 'Clipped yew in a stone planter on consoles', 42, OL, (img, n, W, T) => {
  clippedBox(img, 0, 3, W, 11, 31, { c: { hi: GR[3], lit: GR[2], mid: LF[3], lo: LF[2], dk: LF[1] } });
  for (let x = 0; x < W; x++) { P(img, x, 0, GR, 5); P(img, x, 1, GR, x % 7 === 3 ? 4.6 : 5); P(img, x, 2, LF, 0.6); }
  band(img, 0, W, 14, [[LS, 5], [LS, 4.4], [LS, 2.4], [LS, 4], [LS, 4], [LS, 4], [LS, 4], [LS, 4], [LS, 4], [LS, 4], [LS, 4], [LS, 3], [LS, 3.4], [LS, 2]]);
  T((x0, role) => {
    for (let y = 18; y < 25; y++) for (let i = 2; i < 14; i++) P(img, x0 + i, y, LS, i === 2 || y === 18 ? 2.4 : i === 13 || y === 24 ? 4.8 : 3.4);
    if (legRole(role)) supports(img, x0, role, 28, 14, LS, 3.6, { wt: 9, wb: 4 });
  });
}));

// 4. a balcony: the honey slab (its bevel the walk, a moulded fascia), acanthus scroll consoles under it, and between them a wrought
// -iron apron (1 px uprights with gilt collars, paired C-scrolls between them), a straight iron bar its foot
ITEMS.push(mk('drp_balcony', 'Balcony slab on acanthus consoles, gilded iron apron', 36, OL, (img, n, W, T) => {
  edge(img, W, LS, 6, 5, LS, 2);
  band(img, 0, W, 3, [[LS, 4.4], [LS, 4], [LS, 3.6], [LS, 2.4], [LS, 1.4]]);
  T((x0, role) => {
    // the apron: a top and a bottom bar, 1 px uprights every 8, between each pair a pair of C-scrolls back to back, a 2 px gilt
    // collar on each upright at mid-height
    for (let x = x0; x < x0 + 16; x++) { P(img, x, 8, IR, 2.6); P(img, x, 9, IR, 1.2); P(img, x, 17, IR, 2.8); P(img, x, 18, IR, 1.2); }
    for (const bx of [x0, x0 + 8]) { for (let y = 10; y < 17; y++) P(img, bx, y, IR, 2.2); P(img, bx, 12, AU, 2); P(img, bx, 13, AU, 1.6);
      gl(img, bx + 1, 10, '.ab.ba.|a..a..a|...a...|...a...|a..a..a|.ab.ba.|.......', { a: idx(IR, 2.6), b: idx(IR, 1.6) }); }
    if (legRole(role)) supports(img, x0, role, 8, 28, LS, 3.6, { wt: 10, wb: 5 });
  });
}));

// 5. a pergola beam: oak (its lit bevel the walk), checks and grain along its face, jasmine trained over it with small white stars;
// oak knee braces under its ends and middle, from the beam's underside down to a wall plate ending in an iron scroll; a honey corbel
// under a lone length
ITEMS.push(mk('drp_pergola_beam', 'Oak pergola beam with jasmine on oak knee braces', 32, OL, (img, n, W, T) => {
  edge(img, W, WD, 4.4, 3.6, WD, 1.4);
  band(img, 0, W, 3, [[WD, 3], [WD, 2.8], [WD, 2.6], [WD, 2.6], [WD, 2.4], [WD, 2], [WD, 1]]);
  T((x0, role, t) => {
    const gx = x0 + 2 + Math.floor(h3(t, 1, 51) * 6); for (let i = 0; i < 6; i++) P(img, gx + i, 5 + (i > 2 ? 1 : 0), WD, 1.8);
    // the jasmine: a run of leaves along the face, stars in twos and threes
    for (let i = 0; i < 16; i += 3) { const lx = x0 + i, ly = 4 + Math.round(Math.sin((i + t * 16) * 0.4) * 1.5) + 2; gl(img, lx, ly, '.ab|cb.', { a: idx(GR, 3), b: idx(GR, 2), c: idx(LF, 2) }); }
    if (h3(t, 3, 52) < 0.7) gl(img, x0 + 4 + Math.floor(h3(t, 4, 52) * 7), 3, '.a.|aba', { a: idx(LM, 3), b: idx(LM, 2) });
    if (!legRole(role)) return;
    if (role === 's') { corbel(img, x0 + 8, 10, 14, 3, 4, 1, LS, 3.6); return; }
    // the knee: an oak wall plate down the wall (its foot curled into a scroll) and a brace from it up to the beam's underside
    // (the brace is kept inside its own tile: a run lays its tiles in many orders, so nothing may reach into the next one)
    const knee = (wx, dir, sl = 0.75) => { for (let y = 10; y < 27; y++) { P(img, wx, y, WD, dir > 0 ? 1.6 : 3); P(img, wx + dir, y, WD, 2.4); P(img, wx + dir * 2, y, WD, dir > 0 ? 3 : 1.6); }
      for (let s2 = 0; s2 <= 12; s2++) { const x = wx + dir * (3 + s2 * sl), y = Math.round(23 - s2); for (let k = 0; k < 2; k++) P(img, Math.round(x) + dir * k, y, WD, k ? 2 : 3); P(img, Math.round(x), y + 1, WD, 1.2); }
      gl(img, dir > 0 ? wx - 1 : wx - 2, 27, dir > 0 ? '.abb|a..c|.bc.' : 'bba.|c..a|.cb.', { a: idx(IR, 3), b: idx(IR, 2.4), c: idx(IR, 1.4) });
      bolt(img, dir > 0 ? wx : wx - 1, 13, IR, 2.6); };
    if (role === 'w') knee(x0 + 1, 1, 0.7); else if (role === 'e') knee(x0 + 14, -1, 0.7); else knee(x0 + 3, 1, 0.55);
  });
}));

// 6. a gazebo cornice in green-painted wood: the corona (its bevel the walk), a bed mould, a frieze of key fret, a fillet; small scroll
// brackets under it at the ends and middle
ITEMS.push(mk('drp_gazebo_cornice', 'Treillage-green gazebo cornice, key-fret frieze, small brackets', 30, OL, (img, n, W, T) => {
  edge(img, W, GR, 4, 3, LF, 1);
  band(img, 0, W, 3, [[LF, 3], [LF, 3], [LF, 2.6], [LF, 1], [GR, 3], [LF, 2.6], [LF, 1]]);
  // the key fret, one key to a tile: a pale band turned in a square spiral on the dark ground
  const KEY = ['aaaaaaaaaaaaaaaa', 'a..............a', 'a.aaaaaaaaaa...a', 'a.a........a...a', 'a.a.aaaaa..a...a', 'a.a.a...a..a...a', 'a...a......a...a', 'aaaaaaaaaaaaaaaa'];
  for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) { const c = KEY[y][x % 16]; P(img, x, 10 + y, c === 'a' ? GR : LF, c === 'a' ? (y === 0 ? 3 : 2.4) : 0.6); }
  band(img, 0, W, 18, [[GR, 3], [LF, 1]]);
  T((x0, role) => { if (legRole(role)) supports(img, x0, role, 20, 10, LF, 2.6, { wt: 6, wb: 3 }); });
}));
