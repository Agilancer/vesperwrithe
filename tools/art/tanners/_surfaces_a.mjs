// Tanners' Steps surfaces (SURF builder). ROSTER (22: walls 10, floors 7, ceilings 5, no stairs). Sizes are torus squares.
//  A walls of stone and render
//   tn_terrace_rubble   128 wall  terrace retaining rubble in rough courses, weep-holes each bleeding its own dye run (madder, woad, weld)
//   tn_dye_render       128 wall  lime render over rubble: a dull splash band at vat height, drip curtains from the terrace above, bare patches
//   tn_liquor_pit       128 wall  a tan pit's side of tall upright slabs, iron cramps, LEVEL tide rings of tan liquor with bark scum
//   tn_stepped_buttress 128 wall  retaining wall whose buttresses step down with the stair, flat side-on, weathered caps, dye under each cap
//   tn_waste_pipes      128 wall  thin-bedded stone threaded by salt-glazed stoneware pipes and a lead gutter, stained where joints leak
//  B walls of timber, hide and wool
//   tn_loft_louvres     128 wall  drying-loft louvres: angled boards between oak posts, dark gaps with hides glimpsed behind
//   tn_pegged_hides     128 wall  stretched hides pegged flat on boards, every one its own shape, the edge scalloped between pegs
//   tn_skein_racks      128 wall  skeins (twisted hanks) on poles in dull madder, woad, weld and undyed, on iron brackets
//   tn_tanbark_stack    128 wall  oak bark slabs stacked to dry: curled crescents, rough grey outer bark, tan inner face
//   tn_watch_planking   128 wall  Watch-house planking tarred black, oxblood-painted posts and rails, iron studs at every crossing
//  C floors (the ground in section: row 0 is the walked top, lit; depth 2 shows rows 0..31)
//   tn_step_flags       128 floor thick tread flags of the Steps, worn nosings dished at the joints, old treads buried in courses under
//   tn_tanbark_mulch     64 floor spent tanbark: a loose lit crust of chips over pressed bark beds
//   tn_pit_flags        128 floor pit-side flags crusted white with lime, a drain notch cut in the top, lime weeping down the bed
//   tn_trodden_clay      64 floor trodden clay: a hard crust with boot dips, bark flecks and clotted hair in the beds under
//   tn_duckboards       128 floor duckboards on cross battens over a mud gutter with a level skin of liquor
//   tn_dye_setts        128 floor setts of the dye yard, their joints stained dull, the stain soaking down into the sand bed
//   tn_salt_flags       128 floor the hide-floor: flags under a skin of wet salt, brine-dark where it pools
//  D ceilings (the soffit seen side-on; the engine shows the BOTTOM rows, the mock the top: every one repeats on 32 rows)
//   tn_ceil_loft_hides  128 ceil  drying-loft rafters with hides folded over the poles
//   tn_ceil_skein_poles 128 ceil  roof boards and purlins, skein poles on hangers with short hanks looped over them
//   tn_ceil_louvre_roof 128 ceil  the louvred ridge from below: slanting slats with night sky between, on rafters
//   tn_ceil_steam_vault 128 ceil  a dye cellar's stone vault, damp-dark, streaked pale where the boiler steam condenses
//   tn_ceil_watch_beams 128 ceil  Watch-house joists (ends seen in a row) under boards, chamfers painted oxblood, lantern hooks
import { settle, P, G, idx, hash, lift, soak, mkI, rect, line, fit, field, rubbleMap, paintCells, cellMap, cid, cset, pit, dyeRun, blot, box, stud, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, DT, RB, CP, GL, MADDER, WOAD, WELD, LIQUOR, MADDER_P, MADDER_O, WOAD_O, WELD_O, LIQUOR_O, CU, VG } from './_surfaces_kit.mjs';

// a weep-hole: the end of a fired-clay drain pipe built through the wall, seen end-on: a clay ring lit on its upper right, the bore
// black, a dark bed of mortar round it. Returns the y of the ring's lip, where its run spills from.
function weep(im, x, y, r = 3.6) {
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i + 0.5, j + 0.5) - 0.5;
    if (d > r + 1.2) continue;
    if (d > r) { P(im, x + i, y + j, idx(EA, 1)); continue; }
    if (d > r - 1.7) { const l = ((i + 0.5) - (j + 0.5)) / (r * 1.4); P(im, x + i, y + j, idx(DT, 2.6 + (l > 0.35 ? 1.2 : l > -0.2 ? 0.4 : -0.8))); }
    else P(im, x + i, y + j, idx(EA, j > 0 && i > 0 ? 0.6 : 0)); }
  return y + Math.round(r);
}
// lime bloom: a pale crust in 2..3 px clusters along a lip
function bloom(im, x, y, w, seed) { for (let i = 0; i < w; i += 2) { const q = hash(i, seed, 41); if (q < 0.4) continue; P(im, x + i, y, idx(BN, 1 + (q > 0.85 ? 0.6 : 0))); P(im, x + i + 1, y, idx(BN, 0.6)); if (q > 0.7) P(im, x + i + 1, y + 1, idx(BN, 0.4)); } }
// an old, broad stain under a hole: it has coloured the faces of the stones, but the lit lips stay the stone's own
// an old, broad stain under a hole: on every stone in its path it has dyed the lower part of the face (where the dye gathered
// before it dripped on), so the stain reads as stone after stone, each with a coloured foot; the lit lips stay the stone's own
function oldStain(im, M, x, y0, len, w, D) {
  for (let j = 0; j < len; j++) { const f = j / len, ww = Math.round(w * (1 - f * 0.4)) + (hash(j >> 2, x, 5) < 0.3 ? 1 : 0), cx = x + Math.round(Math.sin(j * 0.07 + x) * 1.5);
    if (f > 0.8 && hash(j >> 1, x, 6) < (f - 0.8) * 5) continue;
    for (let i = -(ww >> 1); i < ww - (ww >> 1); i++) { const X = cx + i, Y = y0 + j, k = cid(M, X, Y); if (k < 0) continue;
      let up = 0; while (up < 16 && cid(M, X, Y - up - 1) === k) up++; let dn = 0; while (dn < 16 && cid(M, X, Y + dn + 1) === k) dn++;
      const edge = Math.abs(i) >= (ww >> 1) - 1;
      if (up >= 1 && dn <= (edge ? 3 : 6 + ((k * 3) % 4))) soak(im, X, Y, D, dn === 0 ? -1 : 0); } }
}

export const ITEMS = [
  // 1. the signature wall: rubble of mixed warm sandstone and cold grit in rough courses; three weep-holes, each with its dye
  { k: 'tn_terrace_rubble', title: 'Terrace retaining rubble with dye bleeding from the weep-holes', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    const hs = [13, 11, 15, 12, 10, 14, 12, 16, 11, 14];
    const { M, stones } = rubbleMap(S, { hs, seed: 7, w: (n, q, r) => 10 + Math.floor(q * 22) + (r % 3 === 0 ? 4 : 0), pin: 0.3, drop: 0.45, round2: 0.4 });
    const look = (k) => { const q = hash(k, 1, 77), cool = hash(k, 2, 77) < 0.14; return { R: cool ? ST : LS, t: (cool ? [1.9, 2.3, 2.7] : [2.2, 2.7, 3.2])[q < 0.34 ? 0 : q < 0.7 ? 1 : 2] }; };
    paintCells(im, M, look, { J: [EA, 1], hi: 1.1, hi2: 0.5, lo: 1.1, lo2: 0.5, e: 0.6 });
    for (const s of stones) { const n = s.w > 12 ? Math.floor(hash(s.k, 4, 77) * 2.4) : 0; for (let c = 0; c < n; c++) if (s.h > 7) pit(im, s.x + 2 + Math.floor(hash(s.k, c, 78) * (s.w - 6)), s.y + 3 + Math.floor(hash(s.k, c, 79) * (s.h - 6)), -0.8, c + s.k); }
    // the holes: each at the foot of a course, cut through the rubble; an old broad stain under each, and the fresh run over it
    for (const [x, y, D, DO, len, w] of [[16, 22, MADDER, MADDER_O, 70, 8], [74, 58, WOAD, WOAD_O, 58, 7], [106, 98, WELD, WELD_O, 46, 6]]) {
      oldStain(im, M, x, y + 5, len + 14, w + 12, DO);
      const sy = weep(im, x, y);
      for (let j = 0; j < 2; j++) for (let i = -3 + j; i <= 3 - j; i++) soak(im, x + i, sy + j, D, -1);           // the lip it spills over
      dyeRun(im, x, sy + 2, len, w, D, { M, seed: x });
      bloom(im, x - 7, sy + 1, 4, x); bloom(im, x + 4, sy, 4, x + 1);                                            // lime crust either side of the spill
    }
    return settle(im);
  } },
];
