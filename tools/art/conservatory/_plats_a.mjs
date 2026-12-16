// Thorn Conservatory ledges (18): thirteen held up at the wall, five slung on iron chains (ENV.iron). Keys cvp_.
// ROSTER
//  A (held, iron and glass)
//    cvp_gallery_scroll     the glasshouse gallery: a white-painted cast-iron deck, its fascia pierced with roundels, on S-scroll brackets
//    cvp_pipe_catwalk       an iron grating laid over the two hot-water mains, the pipes carried in saddle chairs bolted to the wall
//    cvp_wardian_top        a long Wardian case: its iron top rail, fogged panes with ferns inside, a timber tray, on angle brackets
//    cvp_gutter_walk        a black cast-iron ogee box gutter, moss at its joints and rust weeping, on its fascia and cast quadrants
//    cvp_cistern_rim        a panelled cast-iron rain cistern (bolted flanges, raised panels), on pierced cast cantilevers
//    cvp_lattice_girder     a white-painted riveted lattice girder of the roof, open between its diagonals, on cast quadrants
//  B (held, masonry, timber and rock)
//    cvp_flue_top           the top of a brick flue: a terracotta coping over sooty 8 px courses, a soot door, stepped brick corbels
//    cvp_kerb_coping        a raised bed's kerb: a terracotta rope-top over a frieze of sunk lozenge blocks, on brick corbels
//    cvp_slate_shelf        a thick slate propagating shelf, its edge laminated and chipped, on a black iron bearer and cast quadrants
//    cvp_staging_top        slatted timber staging: a weathered front rail, the slat ends, a bearer, on white-painted knee braces
//    cvp_potting_bench      a potting bench: a zinc-nosed thick top, a drawer in every bay with a ring pull, on timber knee braces
//    cvp_fernery_shelf      a pulhamite rock shelf: cement strata cut flat on top, hart's-tongue ferns breaking out of its face
//    cvp_briar_beam         an old timber beam bound by a black-red briar cane (hooked thorns up and sideways only), on iron braces
//  C (chains)
//    cvp_chain_planter_trough  a riveted galvanised trough, zinc bloom and rust, its ends raked
//    cvp_chain_slatted_cradle  a hanging slatted shelf for pots near the glass, iron straps wrapped under its bearer
//    cvp_chain_blind_roller    a shade-blind box, its paint peeling, the canvas blind rolled up under it in iron end plates
//    cvp_chain_glazier_plank   a glazier's scaffold board, hoop-iron bound, spattered with paint and putty, on two cleats
//    cvp_chain_glass_crate     a crate of new panes: slats with the green glass edges and straw showing between, corner posts
import { mk, fillR, rc, gl, idx, P, h3, per, legRole, band, walk, painted, bare, timber, rivet, strut, bracket, pipe,
  LF, GR, VG, BN, FB, IR, RU, WD, MI, OL, flaky, ironPaint } from './_plats_kit.mjs';

export const ITEMS = [];
const ip = (img, x, y, u, seed, amt = 0.12, vert = false) => { const [R, t] = ironPaint(u, flaky(per(x), y, seed, amt, vert)); P(img, x, y, R, t); };

// 1. the gallery: a white-painted cast deck (walking line BN), a beaded fascia pierced with roundels every 8 px (dark eyes, their lower
// west rims lit), a foot flange, and under the ends, the middle and a lone tile an S-scroll bracket of the same painted iron
ITEMS.push(mk('cvp_gallery_scroll', 'Cast-iron gallery: pierced fascia on S-scroll brackets', 30, OL, (img, n, W, T) => {
  walk(img, W, BN, 1.4, BN, 0.4);
  for (let x = 0; x < W; x++) for (let j = 3; j < 12; j++) { const u = j === 3 || j === 9 ? 1 : j === 10 ? -0.2 : j === 11 ? -1 : x === W - 1 ? 1 : x === 0 ? -1 : 0; ip(img, x, j, u, 31); }
  for (let x = 0; x < W; x++) { const k = per(x) % 8; if (j8(k)) for (let j = 5; j <= 7; j++) { const edge = (k === 2 || k === 5) && (j === 5 || j === 7); if (!edge) img.px(x, j, OL); } }
  for (let x = 0; x < W; x++) { const k = per(x) % 8; if (k === 2) P(img, x, 7, BN, 1); if (k === 3 || k === 4) P(img, x, 8, BN, 1); }
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 12, 18, role, painted(33, 0.1), 'scroll'); });
}));
function j8(k) { return k >= 2 && k <= 5; }

// 2. the pipe catwalk: an iron grating (the bar tops lit, a dark slot every 4 px), an angle bearer, then the two hot-water mains run
// under it with their socket collars, rust on their bellies; under the ends, the middle and a lone tile a saddle frame bolted to the
// wall: two straps cupping the pipes and a flat foot bar
ITEMS.push(mk('cvp_pipe_catwalk', 'Iron grating over the hot-water mains, on saddle chairs', 27, OL, (img, n, W, T) => {
  walk(img, W, IR, 4, IR, 3);
  band(img, W, 3, [[IR, 2.6], [IR, 2], [IR, 1.6], [IR, 1.2]], { fn: (x, j) => (per(x) % 4 === 3 ? -9 : 0) });
  band(img, W, 7, [[IR, 3.2], [IR, 1.4]]);
  pipe(img, W, 11, 5, { cx: 5, rust: 7 }); pipe(img, W, 18, 5, { cx: 11, rust: 9, b: 1.8 });
  T((x0, role) => { if (!legRole(role)) return; const pt = bare(1.8);
    for (const sx of [x0 + 2, x0 + 11]) for (let y = 9; y < 25; y++) for (let i = 0; i < 3; i++) { const [R, t] = pt(i === 0 ? -1 : i === 2 ? 1 : 0); P(img, sx + i, y, R, t); }
    for (const py of [10, 17]) for (let x = x0 + 2; x <= x0 + 13; x++) P(img, x, py, IR, 2.6);
    for (let x = x0 + 2; x <= x0 + 13; x++) { P(img, x, 24, IR, 2.4); P(img, x, 25, IR, 1); }
    rivet(img, x0 + 3, 12, IR, 2); rivet(img, x0 + 12, 19, IR, 2); });
}));

// 3. the Wardian case: its painted iron top rail (the walking line), a frieze rail, a band of fogged panes between painted bars
// (fog thick at the top, a sheen streak, condensation runs), ferns standing up inside each pane, a glazing sill, a timber tray, and
// angle brackets under the ends and middle
ITEMS.push(mk('cvp_wardian_top', 'Wardian case top: fogged panes with ferns, on angle brackets', 34, OL, (img, n, W, T) => {
  walk(img, W, BN, 1.4, BN, 0.4);
  for (let x = 0; x < W; x++) { ip(img, x, 3, 0, 41); ip(img, x, 4, -1, 41); }
  for (let x = 0; x < W; x++) for (let y = 5; y < 19; y++) { const k = per(x), fog = y < 9 ? 1 : y < 11 ? 0.5 : 0;
    let R = LF, t = 1.2 + fog * 1.4 + (h3(k >> 1, y >> 2, 5) < 0.25 ? 0.6 : 0); if (fog > 0.6) { R = GR; t = 1.2 + (h3(k >> 1, y >> 1, 6) < 0.3 ? 0.6 : 0); }
    if ((k === 9 || k === 10) && y - 5 === (k - 9) * 3 + 2 + ((y - 5) % 1)) { R = GR; t = 2.4; }
    P(img, x, y, R, t); }
  for (let x = 0; x < W; x++) { const k = per(x); for (let y = 5; y < 19; y++) { const s = (k + 19 - y) % 16; if (s === 0 || s === 1) P(img, x, y, GR, y < 10 ? 2.4 : 1.8); } }
  T((x0, role, t) => { const sd = t * 7 + 3;                                                     // ferns inside, standing up
    for (let f = 0; f < 3; f++) { const fx = x0 + 3 + f * 4 + (h3(t, f, sd) < 0.5 ? 0 : 1), hgt = 5 + Math.floor(h3(f, t, sd + 1) * 5), lean = f === 2 ? 1 : f === 0 ? -1 : 0;
      for (let j = 0; j < hgt; j++) { const y = 17 - j, x = fx + (j > hgt * 0.6 ? lean : 0); P(img, x, y, GR, 2.4); if (j % 2 === 1 && j < hgt - 1) { P(img, x - 1, y, GR, 1.6); P(img, x + 1, y - 1, GR, 2.8); } } }
    for (const rx of [x0 + 5, x0 + 12]) { const L = 3 + Math.floor(h3(rx, t, 9) * 4); for (let j = 0; j < L; j++) P(img, rx, 9 + j, GR, 2.8); P(img, rx, 9 + L, VG, 2); } });
  for (let x = 0; x < W; x++) { const k = per(x); if (k === 15 || k === 0) for (let y = 5; y < 19; y++) ip(img, x, y, k === 0 ? 1 : -1, 42, 0.14, true); }
  for (let x = 0; x < W; x++) { ip(img, x, 19, 1, 43); ip(img, x, 20, -1, 43); }
  band(img, W, 21, [[WD, 2.6], [WD, 2], [WD, 1.8], [WD, 1.2]], { fn: (x, j) => (j === 1 && per(x) % 16 > 10 ? -0.6 : 0), joint: true });
  for (let x = 0; x < W; x++) img.px(x, 25, OL);
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 26, 8, role, painted(44, 0.1), 'brace'); });
}));

// 4. the box gutter: black cast iron in an ogee (a lit roll at its top, the hollow dark, a lit lower roll), a socket at every joint
// with moss packed in its foot and rust weeping, the painted fascia board it is screwed to (white paint flaking off the grain), and a
// cast quadrant, pierced, under the ends and the middle
ITEMS.push(mk('cvp_gutter_walk', 'Ogee box gutter on its fascia, cast quadrants under', 25, OL, (img, n, W, T) => {
  walk(img, W, IR, 4, IR, 3);
  const OG = [3, 2.6, 1.8, 1, 0.8, 1.4, 2.4, 1.8, 1];
  band(img, W, 3, OG.map((t) => [IR, t]), { fn: (x, j) => { const k = per(x); return k === 0 ? 0.8 : k === 1 ? 0.4 : k === 15 ? -0.9 : 0; } });
  for (let x = 0; x < W; x++) { const k = per(x); if (k >= 2 && k <= 4) for (let j = 7; j < 12; j++) if (j - 7 < 5 - (k - 2) * 2) P(img, x, j, RU, j < 9 ? 1.2 : 0.6); if (k === 14 || k === 15) { P(img, x, 10, GR, k === 15 ? 1.4 : 2); P(img, x, 11, GR, 1.2); if (k === 15) P(img, x, 9, GR, 2.2); } }
  for (let x = 0; x < W; x++) for (let j = 12; j < 17; j++) { const st = flaky(per(x), j, 51, 0.5, false), u = j === 12 ? 1 : j === 16 ? -1 : 0;
    if (st === 0) { const [R, t] = ironPaint(u, 0); P(img, x, j, R, t - (j > 13 ? 0.6 : 0)); } else P(img, x, j, WD, 1.6 + u * 0.6 + (per(x) % 7 === 3 ? -0.6 : 0)); }
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 17, 8, role, bare(1.8), 'quad'); });
}));

// 5. the rain cistern: a rolled rim (the walking line) and its flange, then bolted panels of black cast iron, a joint flange at every
// tile with its bolts, a raised panel in each with rust weeping from its top bolt and green slime down from the rim in one bay; a
// foot flange, and pierced cast cantilevers under the ends and the middle
ITEMS.push(mk('cvp_cistern_rim', 'Panelled cast-iron cistern on pierced cantilevers', 36, OL, (img, n, W, T) => {
  walk(img, W, IR, 4, IR, 3);
  band(img, W, 3, [[IR, 3], [IR, 1.4]]);
  for (let x = 0; x < W; x++) for (let y = 5; y < 25; y++) { const k = per(x);
    let t = k === 15 ? -9 : k === 14 ? 3 : k === 13 ? 1.6 : k === 0 ? 2.2 : k === 1 ? 2.8 : 1.6;
    if (k >= 3 && k <= 11 && y >= 8 && y <= 21) t = y === 8 || k === 11 ? 2.8 : y === 21 || k === 3 ? 0.8 : 1.8;
    if (t < 0) img.px(x, y, OL); else P(img, x, y, IR, t); }
  for (let x = 0; x < W; x++) if (per(x) === 14 || per(x) === 0) for (const y of [6, 12, 18, 23]) { P(img, x, y, IR, 4); P(img, x, y + 1, IR, 1.4); }
  T((x0, role, t) => { const wx = x0 + 5 + (t % 3) * 2; for (let j = 0; j < 9; j++) { P(img, wx, 10 + j, RU, j < 4 ? 1.4 : 0.8); if (j > 1 && j < 6) P(img, wx + 1, 10 + j, RU, 0.6); } rivet(img, wx, 8, IR, 3);
    if (t % 4 === 1) for (let j = 0; j < 12; j++) { P(img, x0 + 9, 5 + j, GR, j < 5 ? 1.6 : 1); if (j < 7) P(img, x0 + 10, 5 + j, VG, 0.6); } });
  band(img, W, 25, [[IR, 2.8], [IR, 1.2]]);
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 27, 9, role, bare(1.8), 'quad'); });
}));

// 6. the lattice girder: a painted top chord (the walking line) with a riveted flange, a Warren lattice of flat bars, open between
// (the wall shows through), rivets at its nodes, a bottom chord, and cast quadrants under the ends and the middle
ITEMS.push(mk('cvp_lattice_girder', 'Riveted lattice girder, open between its diagonals', 26, OL, (img, n, W, T) => {
  walk(img, W, BN, 1.4, BN, 0.4);
  for (let x = 0; x < W; x++) { ip(img, x, 3, 0, 61); ip(img, x, 4, -1, 61); if (per(x) % 8 === 4) rivet(img, x, 3, BN, 0.6); }
  const pt = painted(62, 0.1);
  for (let x = 0; x < W; x++) { const k = per(x), d = k < 8 ? k : 16 - k;                       // a V every 16: down from 0 to 8, up to 16
    for (let y = 5; y < 15; y++) { const yy = 5 + Math.round(d * 9 / 8); if (y === yy || y === yy + 1 || (k === 0 && y < 15) || (k === 15 && y < 15)) { const [R, t] = pt(y === yy ? 0.7 : -0.6, x, y); P(img, x, y, R, t); } } }
  for (let x = 0; x < W; x++) { ip(img, x, 15, 1, 63); ip(img, x, 16, 0, 63); ip(img, x, 17, -1, 63); if (per(x) === 8 || per(x) === 0) rivet(img, x, 15, BN, 0.6); }
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 18, 8, role, painted(64, 0.1), 'quad'); });
}));
