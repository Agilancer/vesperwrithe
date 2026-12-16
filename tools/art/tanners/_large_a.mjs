// TANNERS' STEPS: LARGE SHOWPIECES (7) and EXTRAS (21), the LARGE builder's roster. Sizes in px (W x H); scale to Straker (64 tall).
// large (`lg_`, at floor, back layer; each a working thing in its yard, built the way the real one is built):
//  _large_a  lg_fleshing_beam   ~154x84   a 30-degree oak beam on a splayed trestle (head 38) with a big limed hide thrown over it, half scraped;
//                                         the stand's tool post (sill, brace, shoe) with the two-handled knife on two pins and the leather apron on a
//                                         peg, fleshings and hair under the beam, a leather bucket of lime-water, a heap of folded pelts
//  _large_a  lg_tanning_pits    ~226x74   three pits sunk in the yard in one dressed kerb (near coping 12, far rim 16), liquors level 2 under the
//                                         rim with a cool sheen: milky lime under a cleated plank with a pelt on it, a handler pit of soaking hides,
//                                         a strong pit crusted with spent bark; the liquor pump with its lead pipe, the pole-hook leant on it
//  _large_b  lg_dye_boiler      ~116x160  a copper set in a Flemish-bond brick setting (top 42): rolled copper rim crusted with verdigris, firebox
//                                         (mouth 18, door swung open, tan-cake fuel, ash pit, flames), a brick flue stack with a damper and bands,
//                                         a stirring paddle and a dye stick with a skein over the rim, steam, a stack of tan-cakes, a stone step
//  _large_b  lg_hide_frame      ~120x110  a tall oak stretching frame (posts in stone footings, pegged rails, knee braces) with a cow hide laced
//                                         into it on thongs, four corner windlass toggles, a slicker leant on a post
//  _large_c  lg_skein_gantry    ~180x124  sheerlegs gantry over a stone dye vat: a reel (tyred rim, six spokes, hub, rope drum, crank) at
//                                         60, a rope over two sheaves to a lift bar of skeins dipping into woad; dry madder and weld skeins above
//  _large_c  lg_watch_post      ~104x166  the Lantern Watch sentry box (96, tarred black boards, oxblood frames, iron studs, a bench inside) with
//                                         the alarm bell in a cote on its gable and the great lantern hung from an iron crook (lowest edge 96, flames)
//  _large_c  lg_currier_bench   ~196x76   a currier's shop: a slate-topped oak table (top 36) with a hide set out, slicker and dubbin pot; a perch
//                                         (pole at 64) with a hide hung for shaving and the moon knife on its post; a staking post; folded sides on a pallet
// extras (`ex_`), roster in _extras_a.mjs.
import { mk, lg, layer, overlay, rubble, kerb, timber, pole, rope, hide, run, bleed, soak, crust, tide, tint, shift, box, peg, nail, bolt, strap, hook, ring, roll,
  hl, vl, rc, over, H, cl, T, Shape, ST, LS, LM, BN, WD, BK, EA, I, DP, FC, GB, LE, BT, MD, MP, WO, PO, WE, GD, WT, MS, DT, RG, HR, CU, OL } from './_large_kit.mjs';

// a weep-hole in a terrace wall: a dark throat under a lintel slab, its lip furred with lime (pale crust along the sill and up the sides)
export function weep(img, x, y) { rc(img, x, y, 5, 3, DP[0]); vl(img, x + 4, y, 3, DP[1]); hl(img, x, y, 4, DP[0]); box(img, x - 1, y - 2, 7, 2, ST, 2, { hi: 1 });
  hl(img, x - 1, y + 3, 7, LM[1]); hl(img, x, y + 3, 4, LM[2]); img.px(x + 1, y + 3, LM[3]); img.px(x - 1, y + 2, LM[1]); img.px(x + 5, y + 2, LM[2]); img.px(x + 5, y + 1, LM[1]); }
// a leather bucket: stitched side seam, rolled rim, rope bail; its foot on yb, centre cx; `top` the liquid's colour pair
export function leatherBucket(img, cx, yb, h = 15, top = [BN[2], BN[3]]) { for (let j = 0; j < h; j++) { const hw = 6.5 - j * 0.08; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, yb - h + 1 + j, T(LE, 3 + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > h - 3 ? 1 : 0))); } }
  hl(img, cx - 7, yb - h, 14, LE[4]); hl(img, cx - 6, yb - h - 1, 12, top[0]); hl(img, cx - 4, yb - h - 1, 4, top[1]); for (let j = yb - h + 3; j < yb; j += 2) img.px(cx + 2, j, GB[1]); vl(img, cx + 1, yb - h + 2, h - 2, LE[1]);
  rope(img, cx - 7, yb - h, cx + 6, yb - h, WE, 2, -7); }

// ---------------------------------------------------------------- 1. the fleshing beam
const fleshingBeam = () => mk(156, 84, (img) => {
  const F = 83;
  // the beam stand's tool post: black oak on a stone pad at the head of a sill that runs to the shoe the beam's foot butts against, braced
  // to the sill; the two-handled knife hangs on two pins down its face, the leather apron on a peg under it
  for (const [x, y, w, c] of [[9, F - 2, 12, LS[3]], [10, F - 3, 10, LS[4]], [9, F, 12, LS[1]], [8, F - 1, 14, LS[2]]]) hl(img, x, y, w, c);
  img.px(19, F - 3, LS[5]); img.px(20, F - 2, LS[4]);
  timber(img, 11, F - 80, 8, 77, WD, 1, { vert: true, seed: 8, checks: 3, wet: 5 });
  for (let i = 0; i < 8; i++) img.px(11 + i, F - 81, i < 1 || i > 6 ? 0 : WD[3]);
  timber(img, 19, F - 3, 22, 3, WD, 2, { seed: 10, end: true }); peg(img, 21, F - 2, WD, 2);
  pole(img, 19, F - 24, 31, F - 3, 3, WD, 2, { grain: true, seed: 11 }); peg(img, 28, F - 3, WD, 3);
  box(img, 36, F - 6, 6, 3, WD, 2, { hi: 1 });
  // the knife: leather-bound grips with iron ferrules, the long bowed blade, its honed edge catching the moon; hung on two pins
  pole(img, 22, F - 79, 22, F - 73, 3, BT, 3, { cap: true }); pole(img, 22, F - 53, 22, F - 47, 3, BT, 3, { cap: true });
  hl(img, 21, F - 72, 3, I[4]); hl(img, 21, F - 54, 3, I[4]);
  for (let y = F - 71; y < F - 54; y++) { const x = 22 + Math.round(2 * Math.sin(Math.PI * (y - (F - 71)) / 17)); img.px(x - 1, y, I[2]); img.px(x, y, I[3]); img.px(x + 1, y, I[4]); img.px(x + 2, y, I[5]); }
  for (const y of [F - 73, F - 55]) { hl(img, 19, y, 2, I[3]); img.px(19, y + 1, I[1]); }
  // the apron on its peg by the neck strap: a long bib apron to the knee, its waist ties hanging; wet dark at the hem, splashed with lime
  pole(img, 17, F - 44, 22, F - 44, 2, WD, 3, { cap: true });
  const ap = layer(img);
  rope(ap, 12, F - 38, 18, F - 44, LE, 2); rope(ap, 19, F - 38, 19, F - 44, LE, 3);
  hide(ap, [[12, F - 38], [19, F - 38], [20, F - 31], [22, F - 30], [23, F - 10], [21, F - 8], [10, F - 8], [8, F - 10], [9, F - 30], [11, F - 31]], BT, 2, { seed: 5, mottle: false,
    tone: (x, y) => (y < F - 36 ? 1 : 0) + (y > F - 30 ? (Math.sin(x * 0.8 + 1) > 0.55 ? 1 : Math.sin(x * 0.8 + 1) < -0.6 ? -1 : 0) : 0) + (y > F - 12 ? -1 : 0) });
  hl(ap, 10, F - 31, 11, BT[1]);
  rope(ap, 9, F - 30, 6, F - 21, LE, 2); rope(ap, 22, F - 30, 25, F - 22, LE, 3);
  for (const [x, y] of [[13, F - 20], [14, F - 20], [14, F - 19], [18, F - 34], [19, F - 34], [10, F - 13], [11, F - 13]]) ap.px(x, y, GB[2]);
  overlay(img, ap);
  // ---- the beam set
  const fg = layer(img);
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
// three pits sunk in the yard, one dressed kerb round them: the near coping 12 over the floor, the far rim 16, the liquors lying level 2 px
// under the far rim with a cool sheen on them; stone partitions between the pits. A cleated plank across the lime pit at kerb height with a
// limed pelt folded on it, hides soaking in the handler pit (their folds breaking the surface), spent bark crusting the strong pit; the
// liquor pump at the end draws through a lead pipe, the pole-hook leant on it
const tanningPits = () => mk(230, 74, (img) => {
  const F = 73, rim = F - 16, liq = F - 15, near = F - 12;
  const pits = [[12, 68], [76, 132], [140, 196]], piers = [4, 68, 132, 196];
  // the far rim (the far kerb's coping seen over the liquor) and the liquors, level
  for (let x = 4; x < 204; x++) img.px(x, rim, H(x >> 3, 1, 7) > 0.3 ? ST[4] : ST[3]);
  const liqs = [[BN, 1, BN[2]], [WD, 1, ST[4]], [EA, 1, ST[3]]];
  pits.forEach(([x0, x1], k) => { const [R, t, sh] = liqs[k]; for (let x = x0; x < x1; x++) { img.px(x, liq, H(x >> 2, k, 5) > 0.22 ? sh : T(R, t + 1)); img.px(x, liq + 1, T(R, t + (H(x >> 3, k, 2) > 0.7 ? 1 : 0))); img.px(x, liq + 2, T(R, t - 1)); } });
  for (const [x, w] of [[18, 3], [33, 4], [52, 3]]) hl(img, x, liq, w, BN[3]);
  // spent bark crusting the strong pit: flat chunks floating level, a few riding up on one another
  for (let x = 141; x < 195; x++) { const c = H(x >> 2, 3, 9); if (c > 0.3) img.px(x, liq, c > 0.75 ? WD[3] : WD[2]); if (c > 0.82 && x % 4 === 1) { img.px(x, liq - 1, WD[3]); img.px(x + 1, liq - 1, WD[2]); } }
  // the near kerb: a dressed coping over mixed rubble, the partitions' stones rising through the liquor to the far rim
  kerb(img, 3, near, 202, 4, { L: 26, seed: 6, b: 3 });
  rubble(img, 4, near + 4, 200, F - near - 3, { seed: 21, ch: 5, sw: 12, b: 2 });
  for (const px of piers) { box(img, px, rim, 8, near - rim, ST, 3, { hi: 2 }); vl(img, px + 7, rim + 1, near - rim - 1, ST[4]); vl(img, px, near, 4, ST[1]); }
  for (const [x, R] of [[24, LM], [92, WD], [118, WD], [164, EA]]) soak(img, x, near + 7, 7, 2.5, R, 0, x, 0.45);
  crust(img, 34, F - 2, 11, 2, 5, LM, 1);
  // hides soaking in the handler pit: two long, low, uneven edges of tan hide breaking the surface, wet and dark below, lit along the top
  for (const [x0, w, b, s] of [[79, 27, 2, 1], [110, 17, 3, 2]]) for (let i = 0; i < w; i++) { const h = Math.max(0, Math.min(2, Math.round(0.6 + 1.4 * Math.sin(Math.PI * (i + 0.5) / w) + (H(i >> 2, s, 6) - 0.5) * 1.4)));
    for (let j = 0; j < h; j++) img.px(x0 + i, liq - j, T(FC, b + (j === h - 1 ? 1 : 0))); img.px(x0 + i, liq + 1, T(FC, b - 1)); img.px(x0 + i, liq + 2, WD[0]); }
  const f2 = layer(img);
  // the cleated plank across the lime pit, from the end partition to the next, with a limed pelt folded on it
  timber(f2, 5, rim - 3, 70, 3, WD, 3, { seed: 4, end: true }); for (const x of [10, 64]) box(f2, x, rim, 3, 2, WD, 2, { hi: 1 });
  const pelt = [[26, rim - 3], [27, rim - 6], [31, rim - 8], [38, rim - 9], [44, rim - 8], [48, rim - 6], [49, rim - 3], [47, rim + 1], [45, rim + 3], [43, rim + 1], [43, rim - 3]];
  const pm = hide(f2, pelt, GB, 1, { seed: 3, mottle: false, tone: (x, y) => (y < rim - 7 ? 1 : 0) + (x > 44 ? 1 : 0) });
  for (let i = 0; i < 14; i++) { const x = 30 + i, y = rim - 5 + Math.round(Math.sin(i / 14 * Math.PI) * -1); if (pm.get(x, y)) { f2.px(x, y, GB[0]); f2.px(x, y - 1, GB[2]); } }
  // the liquor pump: an oak trunk banded with iron, a lead suction pipe out and down over the end partition into the strong pit, an iron
  // lever on its fork, a spout with a leather bucket stood under it
  timber(f2, 210, F - 56, 9, 57, WD, 2, { seed: 12, checks: 2, vert: true }); box(f2, 208, F - 59, 13, 4, WD, 3, { hi: 2 }); box(f2, 209, F, 11, 1, ST, 3);
  for (const y of [F - 50, F - 30, F - 8]) strap(f2, 209, y, 11, 2);
  pole(f2, 210, F - 22, 191, F - 22, 3, I, 2, { cap: true }); pole(f2, 191, F - 22, 191, liq + 1, 3, I, 2, { cap: true }); strap(f2, 189, rim - 2, 5, 2, { nails: false });
  box(f2, 212, F - 63, 3, 5, I, 3, { hi: 1 }); pole(f2, 213, F - 62, 196, F - 71, 2, I, 3); pole(f2, 196, F - 71, 192, F - 71, 3, WD, 3, { cap: true }); vl(f2, 216, F - 64, 6, I[3]);
  pole(f2, 219, F - 26, 226, F - 24, 4, WD, 3, { cap: true }); rc(f2, 225, F - 23, 2, 2, WD[1]); leatherBucket(f2, 222, F, 12, [WD[1], WD[2]]);
  // the pole-hook leant on the pump, its foot down in the strong pit: an iron hook and spike at its head
  pole(f2, 178, liq + 1, 207, F - 54, 3, WD, 3, { grain: true, seed: 5 });
  const hx = 207, hy = F - 54; for (const [x, y, c] of [[hx, hy - 1, I[3]], [hx, hy - 2, I[4]], [hx + 1, hy - 3, I[4]], [hx + 1, hy - 4, I[5]], [hx, hy - 5, I[4]], [hx - 1, hy - 5, I[3]], [hx - 2, hy - 4, I[3]], [hx - 2, hy - 3, I[2]]]) f2.px(x, y, c);
  overlay(img, f2);
  return []; });

export const ITEMS = [
  lg('lg_fleshing_beam', 'The fleshing beam: an oak half-log at 30 degrees on a splayed trestle (head 38 over the floor) with a big limed hide thrown over it, scraped pale at the top and still fleshy below; the two-handled knife on two pins and a leather apron on the terrace wall behind (mixed rubble, dressed coping, weep-holes bleeding madder and woad), fleshings and hair under the beam, a leather bucket of lime-water, a stack of folded pelts', 'floor', fleshingBeam),
  lg('lg_tanning_pits', 'Three tanning pits sunk in the yard in one dressed kerb (near coping 12, far rim 16 over the floor), the liquors level just under the rim with a cool sheen: milky lime under a cleated plank with a limed pelt folded on it, hides soaking in the handler pit with their folds breaking the surface, spent bark crusting the strong pit; an iron-banded oak liquor pump at the end draws through a lead pipe, the pole-hook leant on it, a bucket under its spout', 'floor', tanningPits),
];
