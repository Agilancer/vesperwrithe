// The Gallery of Mirrors scenery, FLOOR builder (sf_), all `at: 'floor'`, back layer. Straker is 64 px tall; 1 m is about 37 px.
// SILVER, BLACK and GLASS (docs/briefs/art-mirrors.md): mirror plates foxed and clouded, black lacquer, silver leaf tarnished in the
// hollows, violet-black velvet, matte crape for a death no one mourned, and the silverers' and glaziers' plain working gear. Every mirror
// shows the place's rule: a dim, inverted, cooler ghost (a darker band high in the plate, the room's piers hanging from it), never a copy
// of him. No flames (every candle here is out or gone: a low flame would be the game's candle). No faces, no figures, no lettering.
// ROSTER (33 pieces, parts a..d; key, size w x h, what). Each part's painters carry the full description above them.
//  a  sf_glass_frame      46 x 72  three unframed plates leant on a glazier's A-frame, one star-cracked, corded to the posts
//  a  sf_glass_rollers    62 x 36  an overmantel glass in its silver frame lying on a dolly of iron-shod rollers, a rope sling, a pinch bar
//  a  sf_crape_chair      30 x 52  a lacquer chair seen from the side, crape over the crest, across the seat and over its front edge
//  a  sf_frame_stack      58 x 60  a crested silver frame, a lacquer frame with a broken corner, an oval frame; the snapped corner at their foot
//  a  sf_plate_crate      48 x 40  a slatted crate of plates in straw, a stencilled goblet, its lid leant on its end, a jemmy
//  a  sf_muffled_bell     38 x 60  the gallery bell on a lacquer standard with a swan-neck arm, muffled in crape
//  a  sf_glass_dome       24 x 52  silver-leaf roses under a bell jar on a turned pedestal
//  a  sf_glazier_bench    62 x 46  the cutting bench: a plate under a straightedge, panes in a slotted block, offcuts
//  a  sf_shard_sweep      40 x 56  broken mirror swept into a heap, a broom leant over it, a dustpan
//  a  sf_mirror_stove     32 x 88  a box stove with an oblong mirror tile in its crown (cracked by the heat, sooted), the flue to a thimble
//  b  sf_hand_mirrors     38 x 46  a lacquer side table: a hand mirror on its easel, one face down, a brush; a glove on the shelf
//  b  sf_silverer_stand   34 x 44  the silverer's stand: leaf cushion, parchment wind screen, tip, burnishers, a book of leaf
//  b  sf_silver_urn       28 x 44  a lidded silver urn on a square foot, crape at its neck
//  b  sf_footstool        30 x 16  a lacquer footstool, buttoned violet-black velvet
//  b  sf_crystal_ball     22 x 44  a dull ball in a silver claw tripod on a black stone block
//  b  sf_cold_brazier     32 x 50  an athénienne: a deep silver bowl on three tall legs, a ring stretcher, cold ash, a poker
//  b  sf_broken_baluster  46 x 32  a silvered-stone baluster snapped through the vase: the stump on its plinth, the top lying by it
//  b  sf_chandelier_arm   54 x 22  a silver S-scroll arm snapped from its socket, its pan and empty cup, clusters of drops
//  b  sf_rolled_carpet    62 x 28  a runner rolled and corded, its fringe out, a short rug leant on its end
//  c  sf_mirror_screen    54 x 72  a four-leaf screen, each leaf its own value, butt hinges, bun feet, crape over one plate
//  c  sf_lacquer_commode  48 x 40  a bombé commode japanned with a silver branch, a tray and folded crape on it
//  c  sf_drop_tray        40 x 30  a butler's tray on crossed legs with crystal drops sorted in it
//  c  sf_fallen_sconce    42 x 26  a sconce torn down with its plaster: the arched glass leant on the lump, one branch bent, one snapped
//  c  sf_velvet_bench     58 x 26  a backless banquette, buttoned velvet, bolster ends seen end-on
//  c  sf_bare_torchere    22 x 68  a tall silver torchère on a tripod, its cups empty
//  c  sf_stepladder       36 x 80  the polishers' library steps: platform and rail, a cloth over a tread, a whiting pail hooked on
//  c  sf_sheeted_frames   52 x 50  three frames under a corded dust sheet, a silver corner and its glass bared
//  d  sf_ewer_basin       34 x 34  a silver ewer stood in a wide basin of dark water, a towel over the rim
//  d  sf_scrying_bowl     44 x 32  a wide black stone bowl on a fat foot, the water level and black
//  d  sf_wreath_easel     34 x 62  a dried bay wreath with a crape bow on a lacquer easel
//  d  sf_crape_bolts      52 x 52  three rolls of crape end-on on a cutting trestle, a length spilling over its edge to the floor, a rule
//  d  sf_mercury_flasks   40 x 30  two iron quicksilver flasks standing, one unstoppered, its plug on the floor; a ladle
//  d  sf_lantern_down     36 x 48  a hexagonal hall lantern let down on blocks for cleaning, mirror-backed, cold; its chain coiled
import * as LK from './_large_kit.mjs';
import { mk, item, shape, cy, cH, bx, ba, box, post, beam, rod, curve, cord, ring, mirror, crack, frame, tarnish, drape, straw, shard,
  on, off, run, grid, down, upc, H, cl, idx, lerp, Shape, render, Img,
  OL, DP, GL, MS, SK, ST, MB, IR, WD, BK, VV, MO, SV, LQ, CR, MR, LN, DL, HS, HI, ZH, HR, RB, RG, FB, DT, SH, RU } from './_scenery_kit.mjs';

// 1 plates on a glazier's A-frame: the near end of each A is seen edge-on as a post on its skid; a ridge pole, a rail behind, a ledge
//   with a felt-topped lip; three unframed plates leant on it, back to front, each casting its shadow down-left on the one behind, each
//   with its ground edge catching the moon along the top; the back plate's corner chipped, the middle one star-cracked (a reject)
const glassFrame = () => mk(46, 72, (img) => {
  const yb = 71;
  box(img, 1, yb - 3, 7, 4, DL, 1); box(img, 38, yb - 3, 7, 4, DL, 1);                                      // skids, end-on
  post(img, 3, 5, 3, yb - 8, DL, 2, { seed: 2 }); post(img, 40, 5, 3, yb - 8, DL, 2, { seed: 5 });
  beam(img, 4, 30, 38, 2, DL, 0, { end: false });                                                            // the rail behind
  beam(img, 2, yb - 11, 42, 4, DL, 1, { seed: 4 });                                                          // the ledge
  // the plates: [x, y, w, h, seed, band]
  const P = [[10, 12, 26, 45, 4, 0.16], [7, 23, 19, 34, 9, 0.24], [24, 33, 14, 24, 13, 0.1]];
  P.forEach(([x, y, w, h, s, band], k) => {
    if (k) { for (let j = y + 1; j <= y + h; j++) on(img, x - 1, j, OL); for (let i = x - 1; i < x + w - 1; i++) on(img, i, y + h, OL); }   // the shadow it casts
    mirror(img, x, y, w, h, { seed: s, band, fox: k === 0 ? 0.6 : 0.4, gshift: k * 2, dim: k === 0 });
    for (let i = x; i < x + w; i++) img.px(i, y, (i - x) % 7 === 5 ? MR[4] : MR[5]);                        // the ground edge, lit
    for (let j = y + 1; j < y + h; j++) img.px(x + w - 1, j, MR[4]);
  });
  for (const [x, y] of [[35, 12], [34, 12], [35, 13]]) img.px(x, y, 0); img.px(33, 12, MR[6]); img.px(34, 13, MR[6]); img.px(35, 14, MR[4]);   // the chipped corner
  crack(img, 13, 43, [[-80, 12], [-25, 8], [35, 9], [118, 10], [192, 6], [250, 6]], (x, y) => x > 7 && x < 25 && y > 23 && y < 57);
  // the cord round the posts, holding the plates to the frame
  cord(img, 5, 20, 40, 20, RB, 1, 1.6); for (const x of [4, 41]) { img.px(x, 19, RB[2]); img.px(x, 21, RB[1]); }
  // the ridge pole over the post heads, and the lip of the ledge in front of the plates' feet, felt on its top
  beam(img, 1, 2, 44, 3, DL, 2, { seed: 7 });
  box(img, 4, yb - 14, 38, 4, DL, 1, { hi: 0 }); for (let i = 4; i < 42; i++) img.px(i, yb - 14, idx(VV, 1 + (i > 33 ? 1 : 0)));
  for (const [x, y] of [[2, yb - 3], [3, yb - 3], [40, yb - 3]]) img.px(x, y, DL[3]);
  return []; });

// 2 an overmantel glass moved on rollers: a long low silver-framed glass on its edge, packed with deal corner blocks, slung in a rope
//   knotted over its top, on a felt-padded dolly board riding three iron-shod rollers; a pinch bar under the board's end. Its face holds
//   the ghost; a crack runs in from the corner that took the knock on the move
const glassRollers = () => mk(62, 36, (img) => {
  const yb = 35, fx = 3, fy = 3, fw = 54, fh = 23;
  // the rollers, end-on: dark oak discs with an iron tyre, lit on the upper right, a pin hole
  for (const cx of [11, 30, 49]) { ring(img, cx + 0.5, yb - 2.5, 3.5, 3.5, 1, IR, 3, { bead: false }); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(cx + i, yb - 3 + j, idx(DL, 1 + (i + -j > 1 ? 1 : i - j < -2 ? -1 : 0))); img.px(cx, yb - 3, DP[0]); }
  // the dolly board, felt on its top
  beam(img, 1, fy + fh, 58, 4, DL, 1, { seed: 3 }); for (let i = 2; i < 58; i++) img.px(i, fy + fh, idx(VV, 1 + (i > 44 ? 1 : 0)));
  // the glass in its silver frame
  frame(img, fx, fy, fw, fh, 4, SV, 3, { corners: true }); tarnish(img, fx, fy, fw, fh, 4, 9, 0.5);
  mirror(img, fx + 4, fy + 4, fw - 8, fh - 8, { seed: 21, band: 0.22, pitch: 13, fox: 0.55, gx: 0.62, slope: 1.6 });
  crack(img, fx + 6, fy + 5, [[20, 9], [60, 8], [95, 6]], (x, y) => x >= fx + 4 && x < fx + fw - 4 && y >= fy + 4 && y < fy + fh - 4);
  // the packing: deal corner blocks over the four corners
  for (const [x, y, fxs, fys] of [[fx - 1, fy - 1, 0, 0], [fx + fw - 6, fy - 1, 1, 0], [fx - 1, fy + fh - 6, 0, 1], [fx + fw - 6, fy + fh - 6, 1, 1]]) {
    box(img, x, y, 7, 3, DL, 2); box(img, fxs ? x + 4 : x, y, 3, 7, DL, 2); if (fys) { box(img, x, y + 4, 7, 3, DL, 1); } }
  // the rope sling: up the left end, over the top in a bight, knotted, down the right end
  for (const x of [16, 44]) { for (let j = fy - 1; j < fy + fh; j++) img.px(x, j, idx(RB, 1 + ((j >> 1) % 2))); img.px(x + 1, fy - 1, RB[3]); }
  cord(img, 16, fy - 1, 44, fy - 1, RB, 2, 0); grid(img, 29, fy - 2, ['abba', '.ab.'], { a: RB[2], b: RB[3] });
  // the pinch bar under the board's right end
  rod(img, 50, yb, 61, yb - 6, IR, 3, 2);
  return []; });

// 3 the dead man's chair, seen from the side, black crape thrown over it (redrawn in round 1; its notes are in the painter)
const crapeChair = () => LK.mk(30, 52, (img) => { const { SV, LQ, CR, E, idx, drape, stamp } = LK, VVr = E.glassV, yb = 51, st = 30;
  // (round 1, LARGE builder: seen from the side, since from the front with its seat hidden it read as a cupboard) the dead man's chair: the
  // back's raked stile, a crest scroll and a silver finial; the seat, its velvet cushion and lacquer rail with a silver bead; a back leg
  // raked out behind, a cabriole front leg on a silver pad foot; black crape thrown over the crest, falling down the front of the back,
  // lying across the seat and falling over the seat's front edge, its tail hanging down behind
  for (let Y = 2; Y < yb; Y++) { const x = Y <= st + 4 ? 5 + Math.round((Y - 2) * 0.06) : 7 - Math.round((Y - st - 4) * 0.22), w = Y <= st + 4 ? 3 : 2 + (Y < 44 ? 1 : 0);
    for (let i = 0; i < w; i++) img.px(x + i, Y, idx(LQ, 3 + (i === w - 1 ? 2 : i === 0 ? -2 : 0))); }
  stamp(img, ['.ab.', 'acdb', '.ce.'], { a: SV[3], b: SV[6], c: SV[2], d: SV[5], e: SV[1] }, 4, 0);                               // the finial
  for (let X = 5; X <= 25; X++) { img.px(X, st + 1, LQ[X > 21 ? 7 : 6]); img.px(X, st + 2, LQ[3]); img.px(X, st + 3, LQ[2]); img.px(X, st + 4, SV[X > 20 ? 5 : 3]); img.px(X, st + 5, LQ[1]); }   // the seat rail
  for (let X = 7; X <= 25; X++) { img.px(X, st - 1, VVr[1]); img.px(X, st, VVr[0]); } img.px(26, st, VVr[0]);                     // the cushion
  // the front leg: knee out, ankle in, a pad foot turned out
  for (let Y = st + 6; Y < yb - 1; Y++) { const k = (Y - st - 6) / (yb - st - 7), off = Math.round(Math.sin(k * Math.PI * 0.9) * 2 * (k < 0.5 ? 1 : 0.6)) - (k > 0.75 ? 1 : 0);
    for (let i = 0; i < 3; i++) img.px(22 + off + i, Y, idx(LQ, 3 + (i === 2 ? 2 : i === 0 ? -2 : 0))); }
  stamp(img, ['abcc', '.ddd'], { a: SV[2], b: SV[4], c: SV[5], d: SV[2] }, 21, yb - 1);
  stamp(img, ['ab', 'cb'], { a: SV[2], b: SV[4], c: SV[1] }, 4, yb - 1);
  // the crape: over the crest and down the back's front, across the seat, over its front edge; the tail down behind the back
  drape(img, 0, 5, (X) => 1 + (5 - X) * 0.5, (X) => 41 + X * 0.8, [[5, 0, 5, 1]], CR, 3, { seed: 4 });
  drape(img, 6, 28, (X) => X < 11 ? 1 + (X - 6) * 0.8 : X < 26 ? st - 3 + (X > 18 ? 0 : 0) : st - 3 + (X - 25) * 1.5,
    (X) => X < 11 ? st - 1 : X < 24 ? st - 1 : st + 4 + (X - 23) * 2.2, [[7, 0, 3, 1.4], [25, st - 2, 4, 0.8]], CR, 3, { seed: 7 });
  return []; });

// 4 empty frames leant together: a crested silver frame at the back, a black lacquer frame with a silver fillet before it (its top left
//   corner snapped off, the raw wood showing in the break), an oval silver frame in front; every opening is open (the wall behind shows
//   through), each frame casts its shadow down-left onto the one behind; the broken corner lies at their foot
const frameStack = () => mk(58, 60, (img) => {
  const yb = 59, shadow = (fn) => { const s = new Img(img.w, img.h); fn(s); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (s.a(x, y)) { for (const [a, b] of [[-1, 1], [-1, 0], [0, 1]]) if (!s.a(x + a, y + b) && img.a(x + a, y + b)) img.px(x + a, y + b, down(img.get(x + a, y + b), 2)); } for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (s.a(x, y)) img.px(x, y, s.get(x, y)); };
  // the back frame: silver, 5 wide, a shell crest and carved corners
  const bx0 = 2, by0 = 8, bw = 36, bh = yb - 8 + 1;
  frame(img, bx0, by0, bw, bh, 5, SV, 3, { corners: true }); tarnish(img, bx0, by0, bw, bh, 5, 3, 0.55);
  const cr = new Shape(img.w, img.h); cr.ell(bx0 + 18, by0 - 1, 5.5, 5, 1); cr.rect(bx0 + 11, by0 - 1, 15, 2, 1);
  for (let y = 0; y < by0 + 1; y++) for (let x = 0; x < img.w; x++) if (cr.get(x, y) && !img.a(x, y)) { const u = (x - (bx0 + 18)) / 5.5; img.px(x, y, idx(SV, 3 + (y === by0 - 6 || u > 0.35 ? 1 : u < -0.4 ? -1 : 0) + ((Math.round(Math.atan2(y - by0 + 1, x - bx0 - 18) * 3) % 2) ? 0 : -1))); }
  // the lacquer frame, 4 wide with a silver fillet at the sight edge, its top left corner broken away
  const mx = 23, my = 27, mw = 27, mh = yb - 27 + 1;
  shadow((s) => { frame(s, mx, my, mw, mh, 4, LQ, 2, { fillet: SV, fb: 3 }); for (let j = 0; j < 7; j++) for (let i = 0; i < 7 - j; i++) s.px(mx + i, my + j, 0); });
  for (const [x, y] of [[mx + 6, my], [mx + 5, my + 1], [mx + 4, my + 2], [mx + 3, my + 3], [mx + 2, my + 4], [mx + 1, my + 5], [mx, my + 6]]) img.px(x, y, (x + y) % 2 ? DL[2] : DL[3]);
  for (const [x, y] of [[mx + 7, my], [mx, my + 7]]) img.px(x, y, DL[1]);
  // the oval in front: silver, a beaded ring
  shadow((s) => ring(s, 12.5, 46.5, 10, 13, 3, SV, 3));
  // the snapped corner, lying on the floor as an L: lacquer outside, splintered at both ends
  box(img, 46, yb - 2, 10, 3, LQ, 2); box(img, 53, yb - 6, 3, 5, LQ, 2); img.px(46, yb - 1, DL[3]); img.px(53, yb - 6, DL[3]); img.px(54, yb - 6, DL[2]);
  for (const x of [47, 50]) img.px(x, yb - 2, SV[3]);
  return []; });

// 5 a crate of plates in straw: an open crate of deal slats with gaps (straw and the dark inside show between), corner battens, a bottom
//   rail; plates standing on edge above its rim with straw packed between, their ground edges catching the light; a goblet stencilled on
//   the side for glass; the lid leant on its end, a cleated panel with its nails standing out; an iron jemmy leant against it; straw spilt
const plateCrate = () => mk(48, 40, (img) => {
  const yb = 39, cx0 = 2, cx1 = 36, top = 16;
  // the plates first (they stand inside, behind the near side): tops proud of the rim, the front plate lowest
  const P = [[6, 5, 13, 6], [11, 8, 15, 11], [19, 3, 13, 15], [26, 9, 9, 21]];
  P.forEach(([x, y, w, s], k) => { mirror(img, x, y, w, top - y + 2, { seed: s, band: 0.45, fox: 0.3, ghost: false, gshift: k * 3 - 2, glen: 1 });
    for (let i = x; i < x + w; i++) img.px(i, y, (i - x) % 6 === 4 ? MR[4] : MR[5]); for (let j = y + 1; j < top + 2; j++) { img.px(x + w - 1, j, MR[4]); on(img, x - 1, j, OL); } });
  straw(img, cx0 + 1, cx1, top - 1, top + 1, 4); straw(img, cx0 + 2, cx1 - 2, top - 2, top, 11);
  // the near side: four slats with gaps, straw and the dark showing through
  for (let j = top; j <= yb; j++) for (let i = cx0; i <= cx1; i++) { const lane = (j - top) % 6, slat = lane < 4; const st = H(i >> 1, Math.floor((j - top) / 6), 21) + (lane === 5 ? 0.15 : -0.1); img.px(i, j, slat ? idx(DL, 1 + (lane === 0 ? 1 : lane === 3 ? -1 : 0)) : (st > 0.72 ? RB[2] : st > 0.58 ? RB[1] : lane === 4 ? DP[0] : DP[1])); }
  for (let j = top; j <= yb; j++) { const lane = (j - top) % 6; if (lane > 0 && lane < 3) for (let i = cx0 + 3; i < cx1 - 2; i++) if (H(Math.floor(i / 5), j, 8) < 0.16) img.px(i, j, DL[0]); }
  post(img, cx0, top, 3, yb - top + 1, DL, 2, { seed: 3 }); post(img, cx1 - 2, top, 3, yb - top + 1, DL, 2, { seed: 6 });
  beam(img, cx0, yb - 3, cx1 - cx0 + 1, 4, DL, 1, { seed: 9 });
  for (const [x, y] of [[cx0 + 1, top + 1], [cx0 + 1, top + 13], [cx1 - 1, top + 1], [cx1 - 1, top + 13], [cx0 + 1, yb - 2], [cx1 - 1, yb - 2]]) img.px(x, y, IR[4]);
  // the stencilled goblet (glass: handle with care) on the second slat, off to the right, the paint dull and worn through in places
  grid(img, 23, top + 6, ['xxxxx', '.xxx.', '..x..', '.xxx.'], { x: FB[2] }); img.px(24, top + 6, DL[1]); img.px(26, top + 6, DL[2]);
  // the lid leant on the crate's end: three boards and a cleat across, two nails standing out of its top end
  for (let j = 7; j <= yb; j++) { const x = 37 + Math.round((yb - j) * 0.17); for (let i = 0; i < 5; i++) img.px(x + i, j, idx(DL, 1 + (i === 4 ? 1 : i === 0 ? -1 : 0) + (i === 2 ? -1 : 0))); }
  for (const yy of [12, 33]) { const x = 37 + Math.round((yb - yy) * 0.17); for (let i = -1; i < 6; i++) { img.px(x + i, yy, DL[3]); img.px(x + i, yy + 1, DL[1]); } }
  for (const [x, y] of [[41, 6], [42, 5], [42, 4], [43, 6], [44, 5]]) img.px(x, y, IR[3]); img.px(42, 3, IR[4]);
  // the jemmy leant on the crate side, its claw over the rim
  rod(img, 7, yb, 11, top - 2, IR, 3, 2); grid(img, 10, top - 4, ['ab.', '.ac', '..c'], { a: IR[4], b: IR[3], c: IR[2] });
  // straw spilt at the foot
  straw(img, 0, 10, yb - 1, yb, 7); straw(img, 28, 37, yb - 1, yb, 9);
  return []; });

// 6 the gallery bell, muffled: a silver bell (waisted, flared, the castle's device) hung from the hook of a swan-neck arm on a lacquer
//   standard with silver collars, a vase knop and a finial, on three scroll feet; its clapper bound in crape, a crape bow at the arm
const muffledBell = () => mk(38, 60, (img) => {
  const yb = 59, cx = 11;
  // the feet: two scrolls splayed to the sides and one toward us, each ending on a silver pad
  curve(img, [[cx, yb - 9], [cx - 4, yb - 5], [cx - 7, yb - 2], [cx - 9, yb - 1]], LQ, 2, 2); curve(img, [[cx + 2, yb - 9], [cx + 6, yb - 5], [cx + 9, yb - 2], [cx + 11, yb - 1]], LQ, 2, 2);
  rod(img, cx, yb - 8, cx, yb - 1, LQ, 2, 3);
  for (const x of [cx - 10, cx, cx + 10]) grid(img, x, yb, ['abc'], { a: SV[2], b: SV[3], c: SV[4] });
  // the standard: a lacquer shaft with silver collars and a vase knop
  shape(img, (s) => { s.rect(cx - 1, 9, 4, yb - 17, 1); s.turn(cx + 1, [[yb - 13, 2.5], [yb - 11, 4], [yb - 9, 3]], 1); s.turn(cx + 1, [[34, 2], [37, 4], [42, 3.5], [44, 2]], 1); }, { 1: cy(LQ, 2) });
  for (const y of [yb - 14, 33, 45, 19]) shape(img, (s) => s.rect(cx - 2, y, 6, 2, 1), { 1: cy(SV, 3) });
  shape(img, (s) => s.turn(cx + 1, [[2, 1], [3, 2], [5, 2.5], [7, 1.5], [9, 2.5]], 1), { 1: cy(SV, 3) });
  // the swan-neck arm, rising off the shaft and curling over to the hook
  curve(img, [[cx + 2, 15], [cx + 7, 10], [cx + 12, 8], [cx + 17, 9], [cx + 19, 12], [cx + 18.5, 15]], LQ, 2, 2);
  grid(img, cx + 17, 15, ['ab', 'a.', 'cb'], { a: SV[3], b: SV[4], c: SV[2] });
  // the bell: a crown loop, a shoulder, a waist, the sound-bow flaring to a thick lip; raised bands at the shoulder and the lip
  const bxc = cx + 18.5, X = Math.floor(bxc);
  shape(img, (s) => s.turn(bxc, [[18, 2], [19, 3.5], [21, 4.5], [24, 4.5], [27, 5], [30, 6.5], [32, 7.5], [33, 8]], 1), { 1: cy(SV, 3) });
  for (let i = -5; i <= 4; i++) on(img, X + i, 21, idx(SV, i > 1 ? 4 : 2)); for (let i = -8; i <= 7; i++) on(img, X + i, 31, idx(SV, i > 2 ? 5 : i < -4 ? 2 : 4));
  for (let i = -7; i <= 7; i++) on(img, X + i, 33, idx(SV, i > 3 ? 3 : 1));                                  // the lip's under edge in shade
  for (const [x, y] of [[-3, 23], [-2, 24], [-3, 26], [-4, 27], [-5, 29], [-4, 29]]) on(img, X + x, y, SV[1]);   // tarnish in the waist
  img.px(X + 2, 23, SV[5]); img.px(X + 3, 24, SV[5]); img.px(X + 3, 25, SV[4]);                           // the glint on the shoulder
  // the crape muffle round the clapper, hanging under the lip, its tie end below
  grid(img, X - 2, 34, ['abba', 'abcb', '.bb.', '..a.', '..b.'], { a: CR[1], b: CR[2], c: CR[4] });
  // the crape bow at the arm's root: two loops, two short tails
  grid(img, cx + 1, 11, ['ab.ab', 'bcdcb', '.aba.', '.a.b.', 'a...b'], { a: CR[2], b: CR[3], c: CR[4], d: CR[5] });
  return []; });

// 7 silver flowers under a glass dome: a bell jar on an ebony base with a silver bead, a posy of silver-leaf roses and leaves on wire
//   stems inside (one step dimmer for the glass), the dome's edges lit right and dark left, a vertical sheen, a dark band arching
//   through it (the room, inverted); on a turned lacquer pedestal with a dish top
const glassDome = () => mk(24, 52, (img) => {
  const yb = 51, cx = 11.5;
  // the pedestal: a plinth, a turned stem with knops, a dish top
  box(img, 4, yb - 3, 16, 4, LQ, 2); for (let i = 5; i < 19; i += 2) img.px(i, yb - 3, SV[3]);
  shape(img, (s) => { s.turn(cx, [[30, 1.5], [33, 2.5], [35, 1.5], [40, 1.5], [42, 3], [44, 2], [47, 3.5]], 1); }, { 1: cy(LQ, 2) });
  shape(img, (s) => s.turn(cx, [[27, 9], [29, 8], [30, 3]], 1), { 1: cy(LQ, 2) });
  // the ebony base of the dome with its silver bead
  shape(img, (s) => s.turn(cx, [[23, 8.5], [26, 8.5]], 1), { 1: cy(LQ, 1) }); for (let i = -8; i < 9; i++) img.px(Math.floor(cx) + i, 23, idx(SV, i > 3 ? 4 : i < -4 ? 2 : 3));
  // the dome: dark inside (the night behind the glass), its wall a ring lit right
  const d = new Shape(img.w, img.h); d.turn(cx, [[2, 3], [3, 5], [5, 7], [8, 8], [22, 8]], 1);
  for (let y = 0; y < 23; y++) for (let x = 0; x < img.w; x++) if (d.get(x, y)) img.px(x, y, y > 17 ? DP[2] : DP[3]);
  // the posy: wire stems, leaves, five roses (dimmed a step under the glass)
  for (const [x0, y0, x1, y1] of [[11, 22, 8, 11], [11, 22, 11, 8], [12, 22, 15, 10], [11, 22, 6, 15], [12, 22, 17, 15]]) rod(img, x0, y0, x1, y1, SV, 2, 1);
  for (const [x, y, k] of [[7, 14, 0], [15, 12, 1], [9, 17, 1], [14, 17, 0], [13, 20, 1], [8, 20, 0]]) grid(img, x, y, k ? ['ab', '.b'] : ['ba', 'b.'], { a: SV[4], b: SV[3] });
  for (const [x, y] of [[7, 9], [10, 6], [14, 8], [5, 13], [16, 13]]) grid(img, x, y, ['.ab', 'acb', 'bbd'], { a: SV[4], b: SV[3], c: SV[5], d: SV[2] });
  grid(img, 9, 19, ['abba', '.bb.'], { a: CR[3], b: CR[4] });                                              // a crape ribbon round the stems
  // the glass: the wall's edge (left dark, right lit), the shoulder's lit arc, a sheen down the right, the inverted dark band
  for (let y = 0; y < 23; y++) { let a = -1, b = -1; for (let x = 0; x < img.w; x++) if (d.get(x, y)) { if (a < 0) a = x; b = x; } if (a < 0) continue;
    img.px(a, y, GL[1]); img.px(b, y, y < 6 ? MR[5] : MS[2]); if (y > 4 && y < 19 && y % 7 !== 3) img.px(b - 2, y, y < 10 ? MR[5] : MS[2]); }
  for (let x = 0; x < img.w; x++) { let t = -1; for (let y = 0; y < 23; y++) if (d.get(x, y)) { t = y; break; } if (t >= 0) img.px(x, t, x > cx + 1 ? MR[5] : x > cx - 3 ? MS[2] : MS[1]); }
  for (let x = 0; x < img.w; x++) for (let y = 0; y < 23; y++) if (d.get(x, y) && Math.abs(y - (6 + Math.pow((x - cx) / 6, 2) * 3)) < 0.6 && !d.get(x - 1, y) === false && d.get(x + 1, y)) img.px(x, y, GL[1]);
  return []; });

// 8 the glazier's cutting bench: a deal bench (top 34) on four legs (two seen) with a stretcher and a shelf; a plate laid flat on it
//   (its edge a bright line), a straightedge on the plate, cut panes standing in a slotted block at the right end, an iron pot of cutting
//   oil with the diamond in it; a box of offcut strips on the shelf; a snapped offcut on the floor
const glazierBench = () => mk(62, 46, (img) => {
  const yb = 45, ty = yb - 34;
  // legs and the stretcher with its shelf boards
  post(img, 4, ty + 4, 4, yb - ty - 3, DL, 1, { seed: 3 }); post(img, 53, ty + 4, 4, yb - ty - 3, DL, 1, { seed: 6 });
  beam(img, 4, yb - 10, 53, 3, DL, 1, { seed: 8 });
  // the box of offcut strips on the shelf
  [[12, 3, 11], [15, 5, 7], [19, 2, 13], [22, 4, 9], [27, 3, 5]].forEach(([x, w, h], k) => { mirror(img, x, yb - 12 - h, w, h, { ghost: false, fox: 0, bevel: false, seed: k, glen: 1 }); for (let i = 0; i < w; i++) img.px(x + i, yb - 12 - h, MR[5 - (i === 0 ? 1 : 0)]); img.px(x - 1, yb - 11 - h, OL); });
  shard(img, [[29, yb - 16], [33, yb - 25], [35, yb - 23], [32, yb - 16]], 4);
  box(img, 11, yb - 16, 22, 6, DL, 2, { hi: 1 }); for (let i = 12; i < 32; i += 6) img.px(i, yb - 14, IR[2]);
  // the top: a thick board, scored and worn pale where the plates slide, an apron under it
  beam(img, 1, ty, 59, 4, DL, 2, { seed: 4 }); for (let i = 18; i < 42; i++) if (H(i, 1, 6) > 0.6) img.px(i, ty, DL[4]);
  box(img, 7, ty + 4, 46, 3, DL, 1, { hi: 0 });
  // the plate laid on the top: its edge seen side-on, a lit line over a darker one, overhanging the near end a little
  for (let i = 10; i < 48; i++) { img.px(i, ty - 2, (i > 38 && i < 43) || i === 30 ? MR[5] : MR[4]); img.px(i, ty - 1, MR[2]); }
  // the straightedge laid on the plate
  beam(img, 14, ty - 4, 30, 2, DL, 3, { end: false, grain: false });
  // the slotted block and the cut panes standing in it, different heights, faces dim
  box(img, 47, ty - 3, 12, 3, DL, 2);
  [[48, 14, 4], [50, 9, 6], [55, 11, 3]].forEach(([x, h, w], k) => { mirror(img, x, ty - 3 - h, w, h, { ghost: false, fox: 0.3, seed: 20 + k, glen: 1, gx: 0.3, slope: 0.4 }); for (let i = 0; i < w; i++) img.px(x + i, ty - 3 - h, MR[5]); for (let j = ty - 2 - h; j < ty - 3; j++) { img.px(x + w - 1, j, MR[4]); on(img, x - 1, j, OL); } });
  // the oil pot with the cutter's handle standing in it
  shape(img, (s) => s.turn(6.5, [[ty - 5, 2.5], [ty - 4, 3], [ty, 3]], 1), { 1: cy(IR, 2) }); rod(img, 7, ty - 5, 8, ty - 10, DL, 3, 1); img.px(8, ty - 11, IR[3]);
  // a snapped offcut on the floor before the bench
  shard(img, [[34, yb + 0.5], [37, yb - 3], [43, yb - 2], [44, yb + 0.5]], 3); shard(img, [[45, yb + 0.5], [47, yb - 2], [50, yb + 0.5]], 5);
  return []; });

// 9 swept mirror shards: a heap of broken mirror swept to the wall (shards of every size, silvered faces with a dim stripe, lit top edges,
//   dark gaps between), a few big pieces standing up out of it; a brush broom leant on the wall over it; a dustpan with more in it
const shardSweep = () => mk(40, 56, (img) => {
  const yb = 55;
  // the broom: a turned handle leant on the wall, the stock, the bristles splayed on the floor
  rod(img, 26, 2, 25, yb - 11, DL, 2, 2); img.px(26, 1, DL[3]); img.px(27, 1, DL[2]);
  box(img, 20, yb - 11, 12, 3, DL, 2);
  for (let i = 0; i < 13; i++) { const x0 = 20.5 + i * 0.85, x1 = 18 + i * 1.2; for (let j = 0; j < 8; j++) img.px(Math.round(lerp(x0, x1, j / 7)), yb - 8 + j, idx(BK, 2 + ((i + (j > 5 ? 1 : 0)) % 3 === 0 ? 1 : 0) - (j === 7 ? 1 : 0))); }
  // the heap: flat pieces lying in a low drift against the wall, a few big ones leant up out of it, the smallest in front
  const S = [[[1, yb - 3], [6, yb - 12], [9, yb - 11], [7, yb - 3]], [[8, yb - 2], [12, yb - 14], [15, yb - 13], [14, yb - 3]], [[14, yb - 2], [18, yb - 9], [20, yb - 4]],
    [[0.5, yb], [3, yb - 5], [11, yb - 6], [13, yb - 3], [12, yb]], [[9, yb], [12, yb - 4], [19, yb - 5], [21, yb]], [[3, yb], [5, yb - 2], [9, yb - 3], [10, yb]],
    [[13, yb], [16, yb - 2], [18, yb]], [[17, yb], [19, yb - 3], [23, yb - 2], [24, yb]], [[5, yb], [6, yb - 1], [8, yb]]];
  S.forEach((p, k) => { const sh0 = new Shape(img.w, img.h); sh0.poly(p, 1); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh0.get(x, y) && !sh0.get(x - 1, y + 1)) on(img, x - 1, y + 1, OL); shard(img, p, k + 2, { b: k < 3 ? 3 : 4 }); });
  // the dustpan: an iron pan on its back edge, its loop handle up, shards in it
  for (let i = 0; i < 10; i++) { img.px(29 + i, yb, idx(IR, 2 + (i > 6 ? 1 : 0))); img.px(29 + i, yb - 1, IR[1]); }
  for (let j = 0; j < 7; j++) { img.px(37, yb - 1 - j, IR[3]); img.px(38, yb - 1 - j, IR[2]); } grid(img, 36, yb - 11, ['.ab.', 'a..b', 'a..b'], { a: IR[3], b: IR[2] });
  shard(img, [[30, yb - 1], [32, yb - 4], [34, yb - 1]], 9); shard(img, [[33, yb - 1], [35, yb - 5], [36.5, yb - 1]], 11);
  return []; });

// 10 a stove with a mirror crown: a black-leaded box stove on paw feet on a stone hearth; a fire door with the castle's bell cast on it,
//   an ash drawer, a polished steel gallery round the hob; a crown with an oblong mirror tile (crazed from a corner by the heat, sooted over its top), a
//   dentil cornice, an urn finial; the flue rising in jointed lengths to a thimble on the wall. Cold: the vents dark, ash at the drawer
const mirrorStove = () => mk(32, 88, (img) => {
  const yb = 87, I = HI;
  box(img, 1, yb - 3, 30, 4, ST, 2);                                                                         // the hearth stone
  for (const x of [5, 21]) grid(img, x, yb - 8, ['.ab.', '.ab.', 'abbc', 'abbc', 'dddd'], { a: I[1], b: I[2], c: I[3], d: I[0] });   // paw feet
  // the firebox: cast iron with a raised border, the fire door arched, a bell cast on it, hinge pins, a steel latch
  box(img, 3, 56, 26, 23, I, 1, { hi: 1 }); for (let j = 58; j < 77; j++) { img.px(5, j, I[2]); img.px(26, j, I[2]); } for (let i = 5; i < 27; i++) { img.px(i, 58, I[2]); img.px(i, 77, I[0]); }
  const door = new Shape(img.w, img.h); door.rect(9, 64, 14, 11, 1); door.ell(16, 64, 7, 4, 1); render(img, door, { 1: bx(I, 1, { hi: 1 }) });
  grid(img, 12, 62, ['....a....', '...aab...', '..abbbc..', '..abbbc..', '..abbbc..', '.abbbbbc.', 'abbbbbbbc', '....d....'], { a: I[2], b: I[1], c: I[3], d: I[3] });
  for (let i = 11; i < 22; i += 2) { img.px(i, 72, DP[0]); img.px(i, 73, DP[0]); }                          // the draught vents, dark: cold
  for (const y of [65, 71]) { img.px(8, y, I[3]); img.px(8, y + 1, I[2]); } grid(img, 23, 67, ['ab', 'cb'], { a: HS[3], b: HS[2], c: HS[1] });
  box(img, 10, 76, 12, 3, I, 1, { hi: 0 }); img.px(15, 77, HS[2]); img.px(16, 77, HS[3]);                    // the ash drawer
  for (const [x, y] of [[9, 79], [10, 79], [22, 79]]) img.px(x, y, LN[0]);                                  // ash spilt on the hearth
  // the hob: a slab with a lit top, a polished steel gallery on little posts
  box(img, 1, 53, 30, 3, I, 2, { hi: 1 });
  for (let i = 2; i < 30; i++) img.px(i, 49, i > 20 ? HS[3] : HS[2]); for (const x of [2, 9, 16, 23, 29]) { img.px(x, 50, HS[1]); img.px(x, 51, HS[1]); img.px(x, 52, HS[0]); }
  // the crown: a base moulding, a panel with the oval mirror tile in a cast frame, a dentil cornice
  box(img, 6, 49, 20, 4, I, 1, { hi: 1 }); box(img, 7, 36, 18, 13, I, 1, { hi: 0 });
  box(img, 9, 37, 15, 11, I, 2, { hi: 1 }); for (let j = 38; j < 47; j++) img.px(10, j, I[1]);                   // the tile's cast frame, oblong
  mirror(img, 11, 39, 11, 7, { seed: 6, fox: 0.6, ghost: false });
  for (const [x, y] of [[12, 45], [13, 44], [14, 44], [15, 43], [16, 43], [17, 42]]) img.px(x, y, DP[0]);                // a crack from its corner, from the heat
  for (const [x, y] of [[12, 39], [13, 39], [14, 39], [15, 39], [16, 39], [13, 40], [14, 40]]) on(img, x, y, DP[1]);   // soot over the tile's top
  box(img, 5, 32, 22, 4, I, 1, { hi: 1 }); for (let i = 6; i < 26; i += 2) img.px(i, 34, I[0]);
  // the urn finial
  shape(img, (s) => s.turn(11, [[24, 1], [25, 2], [27, 3], [29, 2.5], [30, 1.5], [31, 3]], 1), { 1: cy(I, 2) });
  // the flue: jointed lengths up to the thimble on the wall (a flanged collar seen face-on), lit on its right
  for (let j = 7; j < 32; j++) for (let i = 0; i < 5; i++) img.px(19 + i, j, idx(I, 1 + (i === 3 ? 2 : i === 4 ? 1 : i === 0 ? -1 : 0) + ((j - 7) % 9 === 0 ? 1 : 0)));
  ring(img, 21.5, 5, 4.5, 4.5, 2, I, 2, { bead: false }); for (let j = 2; j < 8; j++) for (let i = 19; i < 24; i++) if (Math.hypot(i + 0.5 - 21.5, j + 0.5 - 5) < 2.6) img.px(i, j, DP[0]);
  // soot up the wall face of the flue joints, and a rust bloom where condensate ran from a joint
  for (const [x, y] of [[20, 16], [20, 17], [21, 17], [20, 25], [20, 26]]) img.px(x, y, RU[0]);
  return []; });

export const ITEMS = [
  item('sf_glass_frame', 'plates on a glazier\'s A-frame', glassFrame),
  item('sf_glass_rollers', 'an overmantel glass moved on rollers', glassRollers),
  item('sf_crape_chair', 'the dead man\'s chair under crape', crapeChair),
  item('sf_frame_stack', 'empty frames leant together', frameStack),
  item('sf_plate_crate', 'a crate of mirror plates in straw', plateCrate),
  item('sf_muffled_bell', 'the gallery bell, muffled', muffledBell),
  item('sf_glass_dome', 'silver flowers under a glass dome', glassDome),
  item('sf_glazier_bench', 'the glazier\'s cutting bench', glazierBench),
  item('sf_shard_sweep', 'swept mirror shards and a broom', shardSweep),
  item('sf_mirror_stove', 'a stove with a mirror crown', mirrorStove),
];
