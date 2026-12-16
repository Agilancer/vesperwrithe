// TANNERS' STEPS: LARGE SHOWPIECES (7) and EXTRAS (21), the LARGE builder's roster. Sizes in px (W x H); scale to Straker (64 tall).
// large (`lg_`, at floor, back layer; each a working thing in its yard, built the way the real one is built):
//  _large_a  lg_fleshing_beam   ~154x76   a 30-degree oak beam on a splayed trestle (head 38) with a big limed hide thrown over it, half scraped;
//                                         the two-handled knife on pegs and a leather apron on the terrace wall behind (rubble, coping, a weep-hole
//                                         bleeding madder), fleshings and hair under the beam, a leather bucket of lime-water, a stack of folded pelts
//  _large_a  lg_tanning_pits    ~220x98   three pits in one dressed kerb (coping 14 over the floor): milky lime, a handler pit with three wet hides
//                                         on a pole lifted on forked props, a strong-liquor pit under a bark crust; a cleated plank across, a hook
//                                         post with the pole-hook standing in its staples, liquor slopped down the kerb face, spent bark at its foot
//  _large_b  lg_dye_boiler      ~116x160  a copper set in a Flemish-bond brick setting (top 42): rolled copper rim crusted with verdigris, firebox
//                                         (mouth 18, door swung open, tan-cake fuel, ash pit, flames), a brick flue stack with a damper and bands,
//                                         a stirring paddle and a dye stick with a skein over the rim, steam, a stack of tan-cakes, a stone step
//  _large_b  lg_hide_frame      ~120x110  a tall oak stretching frame (posts in stone footings, pegged rails, knee braces) with a cow hide laced
//                                         into it on thongs, four corner windlass toggles, a slicker leant on a post
//  _large_c  lg_skein_gantry    ~180x124  sheerlegs gantry over a stone dye vat: a reel (drum, flanges, spokes, axle, crank, ratchet and pawl) at
//                                         60, a rope over two sheaves to a lift bar of skeins dipping into woad; dry madder and weld skeins above
//  _large_c  lg_watch_post      ~104x166  the Lantern Watch sentry box (96, tarred black boards, oxblood frames, iron studs, a bench inside) with
//                                         the alarm bell in a cote on its gable and the great lantern hung from an iron crook (lowest edge 96, flames)
//  _large_c  lg_currier_bench   ~196x76   a currier's shop: a slate-topped oak table (top 36) with a hide set out, slicker and dubbin pot; a perch
//                                         (pole at 64) with a hide hung for shaving and the moon knife on its post; a staking post; rolled leather
// extras (`ex_`), roster in _extras_a.mjs.
import { mk, lg, layer, overlay, rubble, kerb, timber, pole, rope, hide, run, bleed, soak, crust, tide, tint, shift, box, peg, nail, bolt, strap, hook, ring, roll,
  hl, vl, rc, over, H, cl, T, Shape, ST, LS, LM, BN, WD, BK, EA, I, DP, FC, GB, LE, BT, MD, MP, WO, PO, WE, GD, WT, MS, DT, RG, HR, CU, OL } from './_large_kit.mjs';

// a weep-hole in a terrace wall: a dark square throat under a lintel slab, a lip stone under it
export function weep(img, x, y) { rc(img, x, y, 5, 4, DP[0]); hl(img, x, y, 5, OL); vl(img, x + 4, y + 1, 3, DP[1]); box(img, x - 1, y - 2, 7, 2, ST, 2, { hi: 1 }); hl(img, x, y + 4, 5, ST[1]); }
// a leather bucket: stitched side seam, rolled rim, rope bail; its foot on yb, centre cx; `top` the liquid's colour pair
export function leatherBucket(img, cx, yb, h = 15, top = [BN[2], BN[3]]) { for (let j = 0; j < h; j++) { const hw = 6.5 - j * 0.08; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, yb - h + 1 + j, T(LE, 3 + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > h - 3 ? 1 : 0))); } }
  hl(img, cx - 7, yb - h, 14, LE[4]); hl(img, cx - 6, yb - h - 1, 12, top[0]); hl(img, cx - 4, yb - h - 1, 4, top[1]); for (let j = yb - h + 3; j < yb; j += 2) img.px(cx + 2, j, GB[1]); vl(img, cx + 1, yb - h + 2, h - 2, LE[1]);
  rope(img, cx - 7, yb - h, cx + 6, yb - h, WE, 2, -7); }

// ---------------------------------------------------------------- 1. the fleshing beam
const fleshingBeam = () => mk(156, 80, (img) => {
  const F = 79;
  // the terrace wall behind, stepping down at x 96: mixed rubble, dressed coping, weep-holes bleeding madder and woad, lime bloom at the foot
  rubble(img, 2, 10, 96, F - 9, { seed: 11 }); rubble(img, 96, 26, 34, F - 25, { seed: 12 });
  kerb(img, 1, 5, 98, 5, { L: 25, seed: 3, b: 3 }); kerb(img, 95, 21, 36, 5, { L: 18, seed: 4, off: 6, b: 3 });
  for (let j = 10; j < 26; j++) img.px(97, j, ST[3]);
  weep(img, 36, 34); bleed(img, 38, 38, F - 39, MP, { seed: 4, fan: 3.5, max: 3, strands: [[0, 1, 2], [-3, 0.45, 1], [2, 0.7, 1], [4, 0.3, 1]] }); bleed(img, 38, 38, 9, MD, { seed: 5, fan: 2, d: -1, strands: [[0, 1, 1]] });
  weep(img, 110, 42); bleed(img, 112, 46, F - 48, PO, { seed: 6, fan: 2.5, max: 3, strands: [[0, 1, 2], [2, 0.6, 1], [-2, 0.35, 1]] });
  crust(img, 16, F - 2, 13, 3, 3); crust(img, 124, F - 1, 6, 2, 8);
  // a leather apron hung on a nail by its neck strap: bib, waist ties, a pocket; wet dark at the hem, splashed with lime
  nail(img, 17, 17); rope(img, 12, 26, 17, 18, LE, 2); rope(img, 22, 26, 18, 18, LE, 3);
  const ap = layer(img);
  hide(ap, [[12, 26], [22, 26], [23, 35], [26, 36], [27, 55], [24, 57], [11, 57], [8, 55], [9, 36], [11, 35]], BT, 2, { seed: 5, mottle: false,
    tone: (x, y) => (y < 29 ? 1 : 0) + (y > 36 ? (Math.sin(x * 0.95 + 1) > 0.5 ? 1 : Math.sin(x * 0.95 + 1) < -0.55 ? -1 : 0) : 0) + (y > 52 ? -1 : 0) });
  hl(ap, 13, 40, 8, BT[1]); vl(ap, 13, 40, 6, BT[1]); vl(ap, 20, 40, 6, BT[3]); hl(ap, 13, 46, 8, BT[1]);
  rope(ap, 9, 36, 7, 45, LE, 2); rope(ap, 26, 36, 28, 44, LE, 3);
  for (const [x, y] of [[14, 49], [15, 49], [15, 50], [22, 33], [23, 33], [10, 53], [11, 53]]) ap.px(x, y, GB[2]);
  overlay(img, ap);
  // the two-handled fleshing knife on two iron pins: a long bowed blade with a honed edge, oak handles with ferrules
  const kn = layer(img);
  for (let x = 53; x < 74; x++) { const y = 19 + Math.round(1.8 * Math.sin(Math.PI * (x - 53) / 20)); kn.px(x, y, I[4]); kn.px(x, y + 1, I[3]); kn.px(x, y + 2, I[2]); kn.px(x, y + 3, I[5]); }
  pole(kn, 44, 20.5, 53, 20.5, 3, WD, 3, { cap: true }); pole(kn, 74, 20.5, 83, 20.5, 3, WD, 3, { cap: true }); vl(kn, 52, 19, 3, I[4]); vl(kn, 74, 19, 3, I[4]);
  overlay(img, kn); for (const x of [48, 79]) bolt(img, x, 23);
  // ---- the beam set, in front of the wall
  const fg = layer(img);
  box(fg, 26, F - 3, 14, 4, ST, 3, { hi: 2 });                                             // the stone shoe the beam's foot rests against
  pole(fg, 77, F - 30, 92, F, 4, WD, 1, { grain: true, seed: 3 }); pole(fg, 79, F - 30, 70, F, 4, WD, 2, { grain: true, seed: 4 });   // the splayed trestle
  timber(fg, 72, F - 12, 17, 3, WD, 2, { seed: 9 }); peg(fg, 73, F - 11, WD, 3); peg(fg, 86, F - 11, WD, 3);
  pole(fg, 34, F - 6, 84, F - 34, 10, WD, 2, { grain: true, seed: 7 });                    // the beam: an oak half-log, its head 38 over the floor
  // the limed hide thrown over the beam's upper half, falling over its head: scraped pale above, still fleshy (pinker, darker) below
  const cy = (x) => F - 6 - (x - 34) * 0.56;
  const pts = [[54, cy(54) - 6]]; for (let x = 58; x <= 84; x += 4) pts.push([x, cy(x) - 6.5]);
  pts.push([86, F - 40.5], [88.5, F - 39.5], [90.5, F - 37], [91.5, F - 33], [92, F - 27], [93.5, F - 21], [95, F - 16], [94, F - 13], [91, F - 13], [90, F - 9], [91, F - 4], [89, F - 2], [87, F - 4], [87, F - 10], [85, F - 15],
    [81, F - 17], [77, F - 16], [73, F - 18], [70, F - 15], [69, F - 8], [67, F - 5], [65, F - 7], [66, F - 14], [64, F - 17], [60, F - 15], [56, F - 16], [53, F - 18]);
  const fold = (x) => Math.sin(x * 0.7 + 0.8);
  const msk = hide(fg, pts, FC, 2, { seed: 2, veins: 4, mottle: false, tone: (x, y) => { const top = cy(x) - 6.5, f = fold(x); if (x < 88 && y < top + 1) return 1; if (x < 88 && y < cy(x) + 2) return 0; if (x < 88 && y < cy(x) + 5) return -1;
    if (x >= 86 && y < F - 37) return x > 88 ? 0 : 1; if ((x >= 87 && x <= 91 && y > F - 13) || (x >= 65 && x <= 70 && y > F - 15)) return y > F - 4 ? -1 : 0; return (f > 0.45 ? 0 : f < -0.45 ? -2 : -1) + (x > 91 ? 1 : 0); } });
  for (let y = 0; y < fg.h; y++) for (let x = 0; x < 70; x++) if (msk.get(x, y) && x < 64 + Math.round(2 * Math.sin(y * 0.5)) && !(x >= 65 && y > F - 15)) shift(fg, x, y, -1);   // unscraped: darker, still fleshy
  for (const [x0, len] of [[66, 8], [75, 7]]) for (let s = 0; s < len; s++) { const x = x0 + s; fg.px(x, Math.round(cy(x) - 5), FC[3]); }                // knife strokes down the beam
  for (const [x, y] of [[57, F - 22], [58, F - 22], [61, F - 24], [62, F - 24], [59, F - 17], [60, F - 17], [60, F - 16]]) fg.px(x, y, MP[1]);       // flesh left on
  for (let x = 47; x < 96; x++) for (let y = F - 30; y < F; y++) if (msk.get(x, y) && !msk.get(x, y + 1)) { fg.px(x, y, FC[1]); }                    // the hide's thick edge
  // fleshings and hair under the beam (glue-stock): dull pink-brown lumps and dark hanks
  for (const [x, y, w, h, R, b] of [[41, F - 3, 5, 3, FC, 1], [46, F - 2, 4, 2, MP, 0], [50, F - 3, 4, 3, FC, 1], [54, F - 2, 3, 2, MP, 1], [44, F - 1, 3, 1, FC, 0]]) box(fg, x, y, w, h, R, b, { hi: 1 });
  for (const [x, w] of [[37, 4], [57, 5], [62, 3]]) { hl(fg, x, F, w, HR[1]); hl(fg, x + 1, F - 1, w - 2, HR[2]); }
  leatherBucket(fg, 104, F);
  // a heap of limed pelts waiting for the beam, folded over one another on two battens: the folded edges as dark creases, a shank hanging
  for (const x of [121, 143]) box(fg, x, F - 2, 5, 3, WD, 1, { hi: 1 });
  const heap = [[117, F - 2], [118, F - 6], [121, F - 9], [125, F - 10], [128, F - 13], [134, F - 14], [139, F - 12], [143, F - 11], [147, F - 8], [149, F - 5], [148, F - 2]];
  const hm = hide(fg, heap, GB, 1, { seed: 7, mottle: false, tone: (x, y) => (y < F - 11 ? 1 : 0) + (x > 144 ? 1 : 0) + (y > F - 4 ? -1 : 0) });
  for (const [x0, y0, len, d] of [[120, F - 6, 9, 0], [133, F - 5, 11, 1], [126, F - 9, 8, -1], [138, F - 10, 7, 1], [129, F - 12, 5, 0]]) for (let i = 0; i < len; i++) { const x = x0 + i, y = y0 + Math.round(Math.sin(i / len * Math.PI) * d); if (hm.get(x, y) && hm.get(x, y - 1)) { fg.px(x, y, GB[0]); fg.px(x, y - 1, GB[3]); } }
  hide(fg, [[116, F - 7], [119, F - 6], [119, F - 2], [117, F], [115, F - 2]], GB, 1, { mottle: false });
  overlay(img, fg);
  return []; });

// ---------------------------------------------------------------- 2. the tanning pits
const tanningPits = () => mk(230, 74, (img) => {
  const F = 73, top = F - 14, back = F - 37;
  const pits = [[12, 68], [76, 132], [140, 196]], piers = [4, 68, 132, 196];
  // the stone-lined back of the pits (wet, dark) with its coping, and the level tide rings the liquors left on it
  rubble(img, 4, back + 3, 200, top - back - 3, { seed: 31, ch: 6, sw: 13, b: 1 });
  kerb(img, 3, back, 202, 3, { L: 30, seed: 7, b: 2 });
  const rings = [[BN, [F - 21, F - 26, F - 31]], [WD, [F - 22, F - 28]], [EA, [F - 20, F - 24, F - 29]]];
  pits.forEach(([a, b], k) => { const [R, ys] = rings[k]; ys.forEach((y, n) => { for (let x = a; x < b; x++) { if (H(x >> 2, y, k) < 0.16 + n * 0.12) continue; if (k === 0) { img.px(x, y, n === 0 && H(x >> 1, y, 3) > 0.7 ? BN[1] : LM[1]); } else { tint(img, x, y, R, 0, 3); } tint(img, x, y + 1, EA, -1); } }); });
  crust(img, 30, F - 19, 10, 2, 11, LM, 1);
  // the piers between the pits: dressed blocks under a cap
  for (const px of piers) { for (const [y, h] of [[back - 3, 13], [back + 10, 13]]) box(img, px, y, 8, h, ST, 3, { hi: 1 }); box(img, px - 1, back - 5, 10, 3, ST, 4, { hi: 1 }); vl(img, px + 7, back - 2, top - back + 2, ST[4]); }
  // three wet hides hung over a pole laid on the two piers of the handler pit, going down into the liquor
  const fg = layer(img);
  pole(fg, 70, back - 6.5, 138, back - 6.5, 3, WD, 3, { grain: true, cap: true });
  // two hides thrown over the pole lengthwise to drain, the way a pelt is thrown over a rail: spine along the pole (the fold over it lit),
  // the neck end and the tail hanging off the ends, a foreleg and a hindleg hanging down narrow, the belly edge curving up between them.
  // Tanned brown in front, red-brown behind and turned the other way; drips off the shanks into the liquor
  const draped = (x0, w, R, b, s, m) => { const y0 = back - 8, X = (u) => m ? x0 + w - u : x0 + u;
    const rel = [[0, 0], [w, 0], [w + 1, 2], [w + 2, 8], [w + 4, 12], [w + 3, 14], [w + 1, 10], [w - 1, 12], [w - 2, 21], [w - 4, 21], [w - 6, 12], [w - 10, 11], [w / 2 + 2, 10],
      [w / 2 - 3, 11], [10, 12], [7, 13], [6, 20], [4, 20], [3, 12], [0, 11], [-2, 8], [-1, 2]];
    const pts = rel.map(([u, v]) => [X(u), y0 + v]);
    hide(fg, pts, R, b, { seed: s, mottle: true, veins: 2, tone: (x, y) => { const v = y - y0, u = m ? x0 + w - x : x - x0; return (v < 2 ? 1 : v === 2 ? -1 : 0) + (v > 13 ? -1 : 0) + (v > 3 && Math.abs(u - (w / 2 + 4) + (v - 3) * 0.6) < 1 ? -1 : 0); } });
    for (const u of [5, w - 3]) for (let j = 1; j <= 3; j++) fg.px(X(u), y0 + 20 + j, j === 3 ? WD[2] : T(R, b - 1)); };
  draped(104, 24, LE, 3, 2, true); draped(80, 26, BT, 3, 1, false);
  overlay(img, fg);
  // the liquors' level surfaces, the sliver seen over the front coping: milky lime with scum, tan liquor round the hides, strong liquor under bark
  const liq = [[BN, 1], [WD, 1], [EA, 1]];
  pits.forEach(([a, b], k) => { const [R, t] = liq[k]; for (let x = a; x < b; x++) { img.px(x, top - 2, T(R, t + 1)); img.px(x, top - 1, T(R, t)); } });
  for (const x of [16, 29, 41, 55]) hl(img, x, top - 2, 3 + (x % 2), BN[3]);
  for (const [x, w] of [[79, 3], [94, 4], [113, 3], [130, 2]]) hl(img, x, top - 2, w, WD[3]);
  for (let x = 141; x < 195; x += 4) { const w = 2 + (x % 3 === 0 ? 1 : 0); hl(img, x, top - 2, w, WD[2 + (x % 2)]); if (x % 3 === 1) img.px(x + 1, top - 3, WD[2]); }
  // the front kerb: rubble under a dressed coping, liquor slopped over it and down the face, lime crust round the lime pit
  rubble(img, 4, top + 5, 200, 9, { seed: 21, ch: 5, sw: 12, b: 2 });
  kerb(img, 3, top, 202, 5, { L: 26, seed: 6, b: 3 });
  for (const [x, R] of [[24, LM], [92, WD], [118, WD], [164, EA]]) soak(img, x, top + 7, 7, 2.5, R, 0, x, 0.45);
  crust(img, 34, top + 8, 10, 3, 5, LM, 1);
  const f2 = layer(img);
  // a cleated plank laid across the lime pit from the end pier to the next
  timber(f2, 7, top - 4, 66, 3, WD, 3, { seed: 4, end: true }); for (const x of [19, 37, 55]) box(f2, x, top - 6, 3, 2, WD, 3, { hi: 1 });
  // the pole-hook leant in the strong pit, its foot on the pit floor, resting on the back coping: an iron hook and spike at its head
  pole(f2, 150, top, 170, F - 70, 3, WD, 3, { grain: true, seed: 5 });
  const hx = 170, hy = F - 70; for (const [x, y, c] of [[hx - 1, hy - 1, I[3]], [hx, hy - 2, I[4]], [hx, hy - 3, I[4]], [hx + 1, hy - 4, I[5]], [hx + 1, hy - 5, I[4]], [hx + 2, hy - 2, I[3]], [hx + 3, hy - 1, I[3]], [hx + 4, hy - 1, I[3]], [hx + 5, hy - 2, I[3]], [hx + 5, hy - 3, I[4]], [hx + 4, hy - 4, I[2]]]) f2.px(x, y, c);
  // the liquor pump at the end: an oak trunk banded with iron, a lead suction pipe over the end pier into the strong pit, an iron lever on its
  // fork, a spout with a leather bucket hung under it
  timber(f2, 210, F - 56, 9, 57, WD, 2, { seed: 12, checks: 2, vert: true }); box(f2, 208, F - 59, 13, 4, WD, 3, { hi: 2 }); box(f2, 209, F, 11, 1, ST, 3);
  for (const y of [F - 50, F - 30, F - 8]) strap(f2, 209, y, 11, 2);
  pole(f2, 210, F - 22, 200, F - 22, 3, I, 2, { cap: true }); pole(f2, 200, F - 22, 200, back - 6, 3, I, 2, { cap: true }); pole(f2, 200, back - 6, 191, back - 6, 3, I, 2, { cap: true }); pole(f2, 191, back - 6, 191, top - 1, 3, I, 2);
  box(f2, 212, F - 63, 3, 5, I, 3, { hi: 1 }); pole(f2, 213, F - 62, 196, F - 71, 2, I, 3); pole(f2, 196, F - 71, 192, F - 71, 3, WD, 3, { cap: true }); vl(f2, 216, F - 64, 6, I[3]);
  pole(f2, 219, F - 26, 226, F - 24, 4, WD, 3, { cap: true }); rc(f2, 225, F - 23, 2, 2, WD[1]); leatherBucket(f2, 222, F, 12, [WD[1], WD[2]]);
  overlay(img, f2);
  return []; });

export const ITEMS = [
  lg('lg_fleshing_beam', 'The fleshing beam: an oak half-log at 30 degrees on a splayed trestle (head 38 over the floor) with a big limed hide thrown over it, scraped pale at the top and still fleshy below; the two-handled knife on two pins and a leather apron on the terrace wall behind (mixed rubble, dressed coping, weep-holes bleeding madder and woad), fleshings and hair under the beam, a leather bucket of lime-water, a stack of folded pelts', 'floor', fleshingBeam),
  lg('lg_tanning_pits', 'Three stone-lined tanning pits in one dressed kerb (coping 14 over the floor), their wet back lining ringed with the level tide marks of each liquor: milky lime under a cleated plank, a handler pit with two wet hides thrown lengthwise over a pole on its piers to drain, strong liquor under a crust of spent bark with the pole-hook leant in it; an iron-banded oak liquor pump at the end draws through a lead pipe, a bucket hung under its spout', 'floor', tanningPits),
];
