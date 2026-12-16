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
import { mk, lg, layer, overlay, rubble, kerb, timber, pole, rope, hide, run, soak, crust, tide, tint, shift, box, peg, nail, bolt, strap, hook, ring, roll,
  hl, vl, rc, over, H, cl, T, Shape, ST, LS, LM, BN, WD, BK, EA, I, DP, FC, GB, LE, BT, MD, MP, WO, PO, WE, GD, WT, MS, DT, RG, HR, CU, OL } from './_large_kit.mjs';

// ---------------------------------------------------------------- 1. the fleshing beam
const fleshingBeam = () => mk(156, 80, (img) => {
  const F = 79;
  // the terrace wall behind, stepping down at x 96: mixed rubble, dressed coping, a weep-hole bleeding madder, another bleeding woad
  rubble(img, 2, 10, 96, F - 9, { seed: 11, ch: 7, sw: 11 }); rubble(img, 96, 26, 34, F - 25, { seed: 12 });
  kerb(img, 1, 5, 98, 5, { L: 25, seed: 3 }); kerb(img, 95, 21, 36, 5, { L: 18, seed: 4, off: 6 });
  for (let j = 10; j < 26; j++) img.px(97, j, ST[4]);
  const weep = (x, y) => { rc(img, x, y, 5, 4, DP[0]); hl(img, x, y, 5, OL); box(img, x - 2, y + 4, 9, 2, ST, 3, { hi: 2 }); };
  weep(36, 34); run(img, 37, 40, F - 41, MD, { w: 3, d: -1, seed: 4 }); soak(img, 38, 38, 3, 3, MD, -1, 2);
  weep(110, 44); run(img, 111, 50, F - 51, WO, { w: 2, d: -1, seed: 6 });
  crust(img, 18, F - 4, 12, 5, 3); crust(img, 124, F - 3, 6, 4, 8);
  // a leather apron on a peg, its strap over it; stained dark at the hem, lime splashed
  nail(img, 17, 18); rope(img, 13, 24, 17, 19, LE, 2); rope(img, 22, 24, 18, 19, LE, 3);
  const ap = layer(img); hide(ap, [[12, 24], [23, 24], [24, 31], [27, 33], [28, 50], [24, 53], [17, 54], [11, 52], [9, 33], [12, 31]], BT, 2, { seed: 5, tone: (x, y) => (Math.sin(x * 0.9) > 0.55 ? 1 : Math.sin(x * 0.9) < -0.6 ? -1 : 0) + (y > 47 ? -1 : 0) });
  for (const [x, y] of [[13, 44], [14, 45], [22, 41], [23, 41]]) ap.px(x, y, GB[2]); overlay(img, ap);
  // the two-handled fleshing knife resting on two iron pins: a bowed blade, honed lower edge, oak handles with ferrules
  const kn = layer(img); for (let x = 54; x < 74; x++) { const y = 20 + Math.round(1.6 * Math.sin(Math.PI * (x - 54) / 19)); kn.px(x, y, I[4]); kn.px(x, y + 1, I[3]); kn.px(x, y + 2, I[5]); }
  pole(kn, 46, 19, 54, 20, 3, WD, 3, { cap: true }); pole(kn, 74, 20, 82, 19, 3, WD, 3, { cap: true }); vl(kn, 53, 19, 3, I[3]); vl(kn, 74, 19, 3, I[3]);
  overlay(img, kn); for (const x of [49, 78]) { img.px(x, 23, I[4]); img.px(x + 1, 23, I[2]); }
  // ---- the beam set, in front of the wall
  const fg = layer(img);
  box(fg, 26, F - 3, 14, 4, ST, 3, { hi: 2 });                                             // the stone shoe the beam's foot rests on
  pole(fg, 77, F - 30, 92, F, 4, WD, 1, { grain: true, seed: 3 }); pole(fg, 79, F - 30, 70, F, 4, WD, 2, { grain: true, seed: 4 });   // the splayed trestle
  timber(fg, 72, F - 12, 17, 3, WD, 2, { seed: 9 }); peg(fg, 73, F - 11, WD, 3); peg(fg, 86, F - 11, WD, 3);
  pole(fg, 34, F - 6, 84, F - 34, 10, WD, 2, { grain: true, seed: 7 });                    // the beam: an oak half-log, its head 38 over the floor
  // the limed hide thrown over the beam's upper half, falling over its head; scraped clean (pale) above, still fleshy below
  const cy = (x) => F - 6 - (x - 34) * 0.56;
  const pts = []; for (let x = 50; x <= 84; x += 4) pts.push([x, cy(x) - 6.5]);
  pts.push([87, F - 41], [90, F - 38], [92, F - 33], [93, F - 26], [94, F - 18], [96, F - 12], [95, F - 7], [92, F - 8], [91, F - 13], [88, F - 14], [84, F - 12], [81, F - 15],
    [78, F - 11], [76, F - 6], [73, F - 7], [72, F - 13], [68, F - 15], [63, F - 13], [58, F - 14], [54, F - 12], [50, F - 14], [47, F - 17], [47, F - 20]);
  const fold = (x) => Math.sin(x * 0.62 + 0.8);
  const msk = hide(fg, pts, GB, 3, { seed: 2, tone: (x, y) => { const top = cy(x) - 6.5; if (y < top + 3 && x < 86) return 1; if (y < cy(x) + 5 && x < 86) return 0; return fold(x) > 0.5 ? 1 : fold(x) < -0.55 ? -1 : 0; } });
  for (let y = 0; y < fg.h; y++) for (let x = 0; x < 70; x++) if (msk.get(x, y) && x < 64 + Math.round(3 * Math.sin(y * 0.5))) tint(fg, x, y, FC, -1);   // unscraped flesh side
  for (const [x0, len] of [[56, 7], [66, 9], [74, 6]]) for (let s = 0; s < len; s++) { const x = x0 + s; fg.px(x, Math.round(cy(x) - 5), GB[4]); }   // knife strokes down the beam
  for (const [x, y] of [[52, F - 19], [53, F - 19], [57, F - 22], [60, F - 16], [61, F - 16]]) fg.px(x, y, MP[1]);                                     // flesh left on
  for (let x = 47; x < 96; x++) for (let y = F - 20; y < F; y++) if (msk.get(x, y) && !msk.get(x, y + 1) && fg.a(x, y + 1)) fg.px(x, y + 1, GB[0]);   // hem's shadow line
  // fleshings and hair under the beam: lumps and hanks in 2..4 px groups
  for (const [x, y, w, h, R, b] of [[42, F - 3, 5, 3, FC, 2], [47, F - 2, 4, 2, MP, 1], [51, F - 3, 4, 3, FC, 1], [55, F - 2, 3, 2, FC, 2], [44, F - 1, 3, 1, MP, 1]]) { box(fg, x, y, w, h, R, b, { hi: 1 }); }
  for (const [x, w] of [[39, 4], [58, 5], [62, 3]]) { hl(fg, x, F, w, HR[1]); hl(fg, x + 1, F - 1, w - 2, HR[2]); }
  // a stitched leather bucket of lime-water with a rope handle
  for (let j = 0; j < 15; j++) { const hw = 6.5 - j * 0.08; for (let x = Math.round(103.5 - hw); x < Math.round(103.5 + hw); x++) { const u = (x + 0.5 - (103.5 - hw)) / (2 * hw); fg.px(x, F - 14 + j, T(LE, 3 + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > 12 ? 1 : 0))); } }
  hl(fg, 97, F - 15, 14, LE[4]); hl(fg, 98, F - 16, 12, BN[2]); hl(fg, 100, F - 16, 4, BN[3]); for (let j = F - 12; j < F; j += 2) fg.px(106, j, GB[1]); vl(fg, 105, F - 13, 13, LE[1]);
  rope(fg, 97, F - 15, 110, F - 15, WE, 2, -7);
  // a stack of folded limed pelts on two battens, the fold toward the light
  timber(fg, 120, F - 2, 30, 3, WD, 1, { seed: 3 });
  const pelt = (x, y, w, b, s) => { for (let j = 0; j < 5; j++) for (let i = 0; i < w; i++) { const e = i > w - 3 ? (j === 0 || j === 4 ? -9 : 0) : 0; if (e < -5) continue; let t = b + (j === 0 ? 1 : j === 4 ? -1 : 0) + (i > w - 3 ? 1 : 0); if (i < 3 && H(j, s, 2) > 0.5) continue; fg.px(x + i, y + j, T(GB, t)); } };
  pelt(119, F - 7, 31, 2, 1); pelt(121, F - 12, 28, 3, 2); pelt(118, F - 17, 30, 2, 3);
  for (const [x, y] of [[118, F - 14], [119, F - 13], [118, F - 12]]) fg.px(x, y, GB[1]);    // a shank hanging off the top pelt
  overlay(img, fg);
  return []; });

// ---------------------------------------------------------------- 2. the tanning pits
const tanningPits = () => mk(222, 100, (img) => {
  const F = 99, x0 = 4, top = F - 14;
  const pits = [[12, 68], [76, 132], [140, 196]];
  // the back kerb of each pit and the level surface of its liquor, seen as the thin sliver over the front coping
  for (const [a, b] of pits) { box(img, a - 4, top - 4, b - a + 8, 2, ST, 2, { hi: 1 }); }
  const liq = [[BN, 2, 1], [WD, 1, 2], [EA, 2, 3]];
  pits.forEach(([a, b], k) => { const [R, t] = liq[k]; for (let x = a; x < b; x++) { img.px(x, top - 2, T(R, t + (H(x >> 2, k, 4) > 0.75 ? 1 : 0))); img.px(x, top - 1, T(R, t - 1)); } });
  for (let x = 12; x < 66; x += 7) { hl(img, x + (x % 3), top - 2, 3, BN[3]); }                                   // lime scum
  for (let x = 141; x < 195; x += 5) { const w = 2 + (x % 3); hl(img, x, top - 2, w, WD[3 + (x % 2)]); img.px(x + 1, top - 3, WD[2]); }   // a crust of spent bark
  // the kerb: rubble face under a dressed coping, end caps rounded
  rubble(img, x0, top + 5, 200, 9, { seed: 21, ch: 5, sw: 12, b: 3 });
  kerb(img, x0 - 1, top, 202, 5, { L: 26, seed: 6 });
  for (const xe of [x0 - 1, x0 + 200]) { img.px(xe, top + 5, 0); }
  // liquor and lime slopped over the coping and down the face; a crust line where the lime pit overflows
  for (const [x, len, R, d] of [[20, 9, BN, 0], [44, 7, BN, 0], [84, 10, WD, -1], [98, 6, WD, -1], [117, 9, WD, -1], [152, 8, EA, 0], [178, 10, EA, 0]]) run(img, x, top + 1, len, R, { w: 3, d, seed: x });
  crust(img, 30, top + 7, 12, 4, 5); crust(img, 60, top + 9, 7, 3, 6); for (const x of [100, 160]) tide(img, x, top + 8, 18, BN, x);
  // a cleated plank across the lime pit
  const fg = layer(img);
  timber(fg, 8, top - 4, 64, 3, WD, 3, { seed: 4, end: true }); for (const x of [18, 38, 58]) box(fg, x, top - 6, 3, 2, WD, 3, { hi: 1 });
  // the handler pit: three wet hides hung over a pole on two forked props standing on the kerb, dripping into the liquor
  for (const xp of [74, 134]) { pole(fg, xp, top, xp, top - 26, 3, WD, 2, { grain: true }); pole(fg, xp, top - 25, xp - 3, top - 30, 2, WD, 2); pole(fg, xp + 1, top - 25, xp + 4, top - 30, 2, WD, 3); }
  pole(fg, 70, top - 27, 138, top - 27, 3, WD, 3, { grain: true, cap: true });
  const hang = (xa, xb, R, b, s) => { const pts = [[xa, top - 27], [xa + 2, top - 30], [xb - 2, top - 30], [xb, top - 27], [xb + 1, top - 12], [xb - 2, top], [xa + 1, top], [xa - 1, top - 14]];
    hide(fg, pts, R, b, { seed: s, tone: (x, y) => (y < top - 26 ? 1 : 0) + (y > top - 9 ? -1 : 0) + (Math.sin(x * 0.8 + s) > 0.6 ? 1 : Math.sin(x * 0.8 + s) < -0.6 ? -1 : 0) }); };
  hang(80, 96, FC, 3, 1); hang(99, 113, LE, 4, 2); hang(116, 130, FC, 2, 3);
  // the hook post at the far end: an oak post in the kerb's end, two iron staples, the pole-hook standing in them
  timber(fg, 204, top - 50, 7, 64, WD, 2, { seed: 8, checks: 2, vert: true }); box(fg, 203, top - 52, 9, 3, WD, 3); for (const y of [top - 40, top - 14]) { strap(fg, 203, y, 9, 3); }
  pole(fg, 214, F, 214, F - 92, 3, WD, 3, { grain: true, seed: 5 });
  const hy = F - 92; for (const [x, y, c] of [[213, hy - 1, I[3]], [214, hy - 1, I[4]], [213, hy - 2, I[3]], [214, hy - 3, I[4]], [214, hy - 4, I[5]], [215, hy - 4, I[4]], [216, hy - 4, I[3]], [217, hy - 3, I[3]], [218, hy - 2, I[3]], [218, hy - 1, I[2]], [217, hy, I[2]], [213, hy - 5, I[4]], [213, hy - 6, I[5]], [213, hy - 7, I[4]]]) fg.px(x, y, c);
  for (let y = hy; y < hy + 4; y++) { fg.px(213, y, I[2]); fg.px(214, y, I[3]); fg.px(215, y, I[4]); }
  for (const y of [top - 40, top - 14]) { hl(fg, 212, y, 5, I[3]); hl(fg, 212, y + 1, 5, I[1]); fg.px(216, y, I[4]); }
  // spent bark spilled at the kerb's foot
  for (let i = 0; i < 30; i++) { const x = 152 + i, h = Math.round(3 * Math.sin(Math.PI * i / 30)); for (let j = 0; j < h; j++) fg.px(x, F - j, T(WD, 2 + (j === h - 1 ? 1 : 0) + (H(x >> 1, j, 3) > 0.7 ? 1 : H(x >> 1, j, 3) < 0.2 ? -1 : 0))); }
  overlay(img, fg);
  return []; });

export const ITEMS = [
  lg('lg_fleshing_beam', 'The fleshing beam: an oak half-log at 30 degrees on a splayed trestle (head 38 over the floor) with a big limed hide thrown over it, scraped pale at the top and still fleshy below; the two-handled knife on two pins and a leather apron on the terrace wall behind (mixed rubble, dressed coping, weep-holes bleeding madder and woad), fleshings and hair under the beam, a leather bucket of lime-water, a stack of folded pelts', 'floor', fleshingBeam),
  lg('lg_tanning_pits', 'Three tanning pits in one dressed kerb (coping 14 over the floor): milky lime, a handler pit with three wet hides hung over a pole on forked props, and strong liquor under a crust of spent bark; a cleated plank across, an oak hook post with the pole-hook standing in its staples, liquor slopped down the kerb face, spent bark at its foot', 'floor', tanningPits),
];
