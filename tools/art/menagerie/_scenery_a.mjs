// The Menagerie scenery, FLOOR builder (sf_), all `at: 'floor'`, back layer. Straker is 64 px tall; 1 m is about 37 px.
// Lamp flames only at 70+ over the floor (a small flame low over the floor is the game's candle). No chests (a lidded box with a lock on
// the floor is the game's chest), no gold or bright red on a low edge (pickups, hazards), no skulls. Every beast is gone: only what they
// left (claw furrows in sets of three or four, gnawed rims and corners, straw, dung). Red paint is the show's dull red (carpet 1..3) and
// stays off the bottom 12 px.
// ROSTER (33 pieces, parts a..d; key, title, opaque size w x h, what it is)
//  a  sf_feed_tubs      feed tubs                    42 x 27  a lugged half-tub heaped with turnips and mangolds, its rim gnawed; a small
//                                                             tub of oats with a scoop: the morning feed set out
//  a  sf_bran_barrow    the bran barrow              51 x 36  an oak barrow on an iron-tyred spoked wheel, its tray heaped with bran, a
//                                                             wooden shovel stuck in it
//  a  sf_hay_trusses    hay trusses                  49 x 31  three trusses cut from the rick, bound with twisted hay bands, stacked two
//                                                             and one
//  a  sf_tine_rack      the fork stand               31 x 82  an oak box on skids with a rail: a hay rake, a pitchfork and a dung fork
//                                                             stood in it heads up
//  a  sf_water_yoke     a keeper's water yoke        53 x 42  a carved shoulder yoke resting on two wall pegs, chains straight down from its
//                                                             ends to the bails of two hooped pails on the floor (one dry, one full), a puddle
//  a  sf_tamer_chair    the tamer's chair            25 x 41  a plain ladder-back chair (seat 18) raked by claws, a split slat, a leg
//                                                             mended with a cord lashing: the tamer's shield
//  a  sf_hutch_cage     a cage for small beasts      43 x 39  an oak hutch on a low stand: a boarded sleeping box with a gnawed round door,
//                                                             a barred run, its door hanging open on strap hinges
//  a  sf_dung_cart      the muck cart                67 x 46  a tip cart on one great wheel, propped level on a leg, heaped with dung and
//                                                             straw, a muck fork driven in
//  a  sf_ring_drum      the ring's bass drum         30 x 40  the show band's rope-tensioned bass drum on its stand (the red kept 15 off
//                                                             the floor), striped hoops, leather tugs, the beater on it
//  b  sf_kerb_post      a padded kerb post           17 x 38  a squared ring post in a gritstone socket, slant-striped above 14, a sacking
//                                                             bumper stuffed with straw lashed round it
//  b  sf_show_ball      a performing ball            33 x 31  a great leather ball of gored panels (the bears' trick), a claw rip sewn up,
//                                                             chocked by a wedge
//  b  sf_tent_stakes    the big-top's stakes         50 x 36  a roped stack of oak stakes, heads mushroomed over iron rings, one split; the
//                                                             hooped sledge stood on its head, leant on them
//  b  sf_loft_ladder    the hayloft ladder           19 x 100 a tapered ladder of riven rungs leant to the wall, one rung snapped, straw
//                                                             caught on its rungs
//  b  sf_gnawed_beam    a gnawed beam end            60 x 19  a fallen square timber off a cage, its end gnawed to a point, one rake of
//                                                             claws down its face, an iron strap twisted off it
//  b  sf_salt_lick      a salt lick                  19 x 36  a block of rock salt in an iron cradle on a post, licked into a smooth hollow
//                                                             on the beasts' side
//  b  sf_seed_sack      a sack of seed               27 x 27  an open sack, its mouth rolled down, heaped with seed for the aviary, a tin
//                                                             scoop in it
//  b  sf_fish_pail      a fish pail                  23 x 25  a coopered pail, a herring over the rim and a tail up out of it: the seals'
//                                                             and the pelicans' feed
//  c  sf_horn_stand     the ring horn on its stand   46 x 52  a long brass horn on a turned tripod, a dull red pennon with an ochre device
//                                                             hung from it
//  c  sf_beast_crate    a beast crate                40 x 28  a slatted travelling crate on skids, its top slat broken, iron corners,
//                                                             breathing holes, a lion stencilled on it
//  c  sf_lamp_post      the keeper's lamp post       15 x 94  an iron lamp post in a gritstone base, a lantern under a bell-shaped hood,
//                                                             lit (flame at ~78)
//  c  sf_bird_bath      a bird bath                  29 x 33  a gritstone basin on a baluster, water level in it, lime droppings on the rim
//  c  sf_nest_boxes     the dove post                28 x 74  a post with three nesting boxes stepped up it, round doors, perches, straw at
//                                                             their mouths
//  c  sf_sawdust_bin    a sawdust bin                31 x 38  a tall open bin of boards, sawdust heaped in it, a shovel in it (open, no
//                                                             lid, no lock)
//  c  sf_tether_post    the bear's tether post       24 x 54  a stout oak post in a stone footing, an iron cap, a ring and slack chain,
//                                                             raked by claws; the bear's dented bowl at its foot
//  c  sf_chain_stake    a stake and chain            46 x 15  an iron stake driven into a sole stone, a heavy chain run out from its ring,
//                                                             an open shackle
//  d  sf_hoof_box       the farrier's tote box       32 x 25  an open oak tote, tall ends and a handle bar, a rasp, a hoof pick, a dandy
//                                                             brush, a curry comb; a shoe leant on it
//  d  sf_groom_bench    the grooming bench           58 x 24  a heavy low bench (17) with brushes, a comb and a folded cloth, a bucket
//                                                             under it
//  d  sf_ring_roller    the ring roller              58 x 32  a gritstone roller seen on its end in its frame, a scraper board, a long draw
//                                                             handle: how the ring sand is levelled
//  d  sf_snake_basket   the charmer's basket         33 x 29  a round coiled basket, its lid pushed up askew from inside, the shed skin out
//                                                             of the gap, the gourd pipe at its foot
//  d  sf_chaff_cutter   the chaff cutter             56 x 44  a box trough on four legs with a lever knife at its mouth, hay fed into it
//                                                             and chaff fallen under it
//  d  sf_caparison      the elephant's caparison     52 x 62  a tall clothes-horse with the show cloth hung over its rail, gilt border and
//                                                             lozenge, fringe and tassels, clawed
//  d  sf_see_saw        the performing see-saw       64 x 23  a painted plank on a fulcrum block, one end down, scuffed by paws
//  d  sf_scratch_post   the cats' scratching post    26 x 68  a barked log stood in a gritstone collar, its bark torn to strips by claws at
//                                                             the height a great cat reaches
import { mk, item, shape, cy, cH, bx, ba, fl, timber, boards, nail, pole, stick, staves, hoop, wheel, rope, cord, link, chainPath, stalks, truss, heap,
  claws, gnaw, strap, ring, grit, water, paint, over, under, shift, on, grid, H, cl, T, up, dn, cylTone, E,
  OK, WD, I, HL, LS, DP, CP, CPP, GD, BZ, GR, RED, OCH, SW, RU, DT, RB, GB, FC, BT, LE, GV, WT, MS, EA, BK, ST } from './_scenery_kit.mjs';
const E_GR = E.grass;

// 1 feed tubs: a lugged half-tub heaped with turnips and mangolds (rim gnawed) and a small tub of oats with a scoop
// a root lying in a heap: a turnip (a round cream body with a purple shoulder and leaf stubs) or a mangold (a long ochre root)
const turnip = (img, cx, cy, r, kind, seed) => { for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r * (kind ? 1.5 : 1) - 1); x <= cx + r * (kind ? 1.5 : 1) + 1; x++) {
    const u = (x + 0.5 - cx) / (r * (kind ? 1.5 : 1)), v = (y + 0.5 - cy) / r; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.8, t = l > 0.45 ? 1 : l < -0.35 ? -1 : 0;
    if (kind) img.px(x, y, T(OCH, 2 + t)); else img.px(x, y, v < -0.15 + (u > 0 ? 0.1 : 0) ? T(CPP, 3 + t) : T(GB, 2 + Math.min(0, t) + (t > 0 && l > 0.7 ? 1 : 0))); }
  if (!kind) { img.px(Math.round(cx), Math.round(cy - r - 1), E_GR[3]); img.px(Math.round(cx) + 1, Math.round(cy - r - 2), E_GR[4]); img.px(Math.round(cx) - 1, Math.round(cy - r - 1), E_GR[2]); } };
const feedTubs = () => mk(43, 27, (img) => {
  const yb = 26, top = yb - 15;
  // the roots heaped over the rim first (the tub's rim is drawn over their foot)
  for (const [cx, cy, r, k] of [[6, top - 1, 2.6, 0], [11.5, top - 2, 2.8, 1], [17, top - 1.5, 2.7, 0], [9, top - 5, 2.5, 0], [14.5, top - 5.5, 2.6, 0], [20, top - 0.5, 2.4, 1]]) turnip(img, cx, cy, r, k);
  const rows = staves(img, 1, top, 23, 16, { b: 2, seed: 3, prof: (v) => (1 - v) * 1.2, hoops: [2, 11], rust: true, gnaw: [[17, 2]] });
  // lug staves: the end staves run up 4 px with a hand hole; lit on the right one
  for (const [x0, lit] of [[1, 0], [21, 1]]) { for (let j = 1; j <= 4; j++) for (let i = 0; i < 3; i++) img.px(x0 + i, top - j, T(OK, 2 + (i === 2 ? 1 : i === 0 ? -1 : 0) + lit + (j === 4 ? 1 : 0)));
    img.px(x0 + 1, top - 2, 0); img.px(x0 + 1, top - 3, 0); }
  // a wet slobber stain down the front from the gnawed bite, and the damp foot
  shift(img, 16, top + 4, 3, 7, -1, (x, y) => (x - 16) <= 2 - (y - top - 4) / 4 && H(x, y >> 1, 4) > 0.2);
  shift(img, 2, yb - 1, 21, 1, -1);
  // the small tub of oats: 13 wide, 11 tall, its oats heaped 2 over the rim; a scoop stuck in it
  const t2 = yb - 10;
  heap(img, 27, t2 + 1, 13, 3, OCH, 2, { cs: 2, seed: 9, gap: 0.08, prof: (u) => Math.sin(u * Math.PI) });
  staves(img, 26, t2, 15, 11, { b: 2, seed: 8, prof: (v) => (1 - v) * 0.8, hoops: [1, 7] });
  stick(img, 34, t2 - 1, 40, t2 - 9, 2, OK, 3); img.px(40, t2 - 10, T(OK, 4)); img.px(39, t2 - 10, T(OK, 3));
  for (let i = 0; i < 4; i++) img.px(31 + i, t2 - 1, T(I, 2 + (i > 1 ? 1 : 0)));
  // a few oats spilt on the floor before it
  for (const [x, y] of [[29, yb], [35, yb], [24, yb]]) { img.px(x, y, OCH[1]); img.px(x + 1, y, OCH[2]); }
});

// 2 the bran barrow: an oak barrow on a spoked wheel, its tray heaped with bran, a shovel stuck in it
const branBarrow = () => mk(53, 36, (img) => {
  const yb = 35, wx = 9, wy = yb - 7;
  // the bran first (the tray's sides are drawn over its foot)
  heap(img, 9, yb - 17, 25, 7, FC, 2, { cs: 2, seed: 4, gap: 0.1, prof: (u) => Math.pow(Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.95), 0.7), pick: (bh, q) => (q < 0.3 ? OCH : FC) });
  // the shovel: a broad wooden blade buried in the bran, its shaft up to the right with a T grip
  stick(img, 28, yb - 20, 39, yb - 33, 2, OK, 3, { grain: true }); for (let i = -2; i <= 2; i++) img.px(39 + i + 1, yb - 34 + (i < 0 ? 1 : 0), T(OK, 3 + (i > 0 ? 1 : 0)));
  // the tray: a box of two boards each side, its front (left) end raked out over the wheel
  const tt = yb - 18, tb = yb - 9;
  shape(img, (s) => { s.poly([[5, tt], [34, tt], [34, tb], [12, tb]], 1); }, { 1: bx(OK, 2, { hi: 2 }) });
  boards(img, 13, tt + 1, 21, tb - tt, { ws: [4, 5], seed: 6, b: 2 });
  for (let j = tt; j <= tb; j++) { const xl = Math.round(5 + (j - tt) * (7 / (tb - tt))); for (let i = xl; i < 13; i++) img.px(i, j, T(OK, 2 + (j === tt ? 2 : 0) - (i === xl ? 1 : 0) + ((j - tt) % 5 === 4 ? -2 : 0))); }
  for (let i = 5; i < 35; i++) img.px(i, tt, T(OK, 4)); for (let i = 6; i < 34; i += 1) if (H(i, 1, 3) < 0.2) img.px(i, tt, T(OK, 5));
  // iron corner straps on the tray, nailed
  for (let j = tt + 1; j < tb; j++) img.px(33, j, T(I, 3)), img.px(32, j, T(I, 2)); nail(img, 31, tt + 2); nail(img, 31, tb - 3);
  for (let j = tt + 2; j < tb; j++) { const x = Math.round(5 + (j - tt) * (7 / (tb - tt))) + 1; img.px(x, j, T(I, 2)); }
  under(img, 6, 33, tt + 1);
  // the rails: from the axle under the tray and out behind as handles, with a worn grip
  stick(img, wx, wy, 51, yb - 14, 3, OK, 2, { grain: true, tone: (s) => (s > 38 ? 1 : 0) });
  // the leg under the back of the tray, a brace to the rail, its foot
  timber(img, 30, tb, 3, yb - tb + 1, { b: 2, vert: true, seed: 2 }); stick(img, 31, yb - 3, 24, tb + 1, 2, OK, 1);
  for (let i = 29; i < 34; i++) img.px(i, yb, T(OK, 1));
  // the wheel: 14 across, iron tyre, eight spokes
  wheel(img, wx + 0.5, wy + 0.5, 7.4, { n: 8, b: 2 });
  // bran caught on the tray's lip and a little spilt on the floor
  for (const [x, y] of [[36, yb], [37, yb], [41, yb], [42, yb]]) img.px(x, y, FC[2]);
});

// 3 hay trusses: two below, one across them, bound with twisted hay bands
const hayTrusses = () => mk(49, 35, (img) => {
  const yb = 34;
  // a hay band: a rope of twisted hay 3 px wide drawn tight round the truss (it pinches the outline a px top and foot), the twist as
  // a lit diagonal every 3 rows over a shaded core
  const band = (x, y, h) => { for (let j = -1; j <= h; j++) for (let i = 0; i < 3; i++) { const ph = ((j - i) % 3 + 3) % 3; img.px(x + i, y + j, T(SW, (ph === 0 ? 3 : ph === 1 ? 2 : 1) + (i === 2 && ph === 0 ? 1 : 0) - (j === h ? 1 : 0))); }
    img.px(x - 1, y, 0); img.px(x + 3, y, 0); };
  const one = (x, y, w, h, seed, bands) => { truss(img, x, y, w, h, { b: 2, seed }); for (const f of bands) band(x + Math.round(w * f), y, h); };
  one(3, yb - 13, 21, 13, 3, [0.2, 0.68]);
  one(25, yb - 12, 21, 12, 7, [0.24, 0.7]);
  // the seam between the lower two, in shade
  for (let j = yb - 11; j <= yb; j++) { on(img, 24, j, SW[0]); on(img, 25, j, SW[1]); }
  // the top truss, and the contact shadow it throws on the tops of the lower two
  one(10, yb - 26, 26, 13, 11, [0.16, 0.72]);
  under(img, 10, 35, yb - 13, 2, 1);
  // a fallen wisp at the foot, a little hay pulled from the top truss
  stalks(img, 2, yb, 44, 1, 8, { seed: 6, b: 2, lean: 0.05, spread: 0.2 });
});

// 4 the fork stand: an oak box on skids with a notched rail at the hip; a hay rake, a pitchfork and a dung fork stood in it heads up,
// leaning back to the left against the rail
const tineRack = () => mk(31, 86, (img) => {
  const yb = 85, rail = yb - 30;
  // hay rake: an ash shaft, a head bar with seven pegged teeth up, a bow brace each side
  stick(img, 12, yb - 8, 8, yb - 71, 2, OK, 3, { grain: true, seed: 2 });
  for (let i = 0; i < 15; i++) { img.px(1 + i, yb - 72, T(OK, 3 + (i > 11 ? 1 : 0))); img.px(1 + i, yb - 71, T(OK, 2 - (i === 0 ? 1 : 0))); }
  for (let k = 0; k < 7; k++) { const x = 2 + k * 2; for (let j = 1; j <= 4; j++) img.px(x, yb - 72 - j, T(OK, 3 + (j === 4 ? 1 : 0))); }
  cord(img, 2, yb - 70, 8, yb - 63, OK, 2, 0); cord(img, 15, yb - 70, 9, yb - 63, OK, 3, 0);
  // pitchfork: a long shaft, an iron ferrule, two curved tines
  stick(img, 18, yb - 8, 16, yb - 63, 2, OK, 3, { grain: true, seed: 5 });
  for (let j = 0; j < 4; j++) { img.px(15, yb - 64 - j, I[2]); img.px(16, yb - 64 - j, I[3]); img.px(17, yb - 64 - j, I[2]); }
  for (let j = 0; j < 13; j++) { const sp = j < 4 ? j * 0.85 : 3.4 + (j - 4) * 0.1; img.px(Math.round(16 - sp), yb - 68 - j, T(I, j > 9 ? 3 : 2)); img.px(Math.round(16 + sp), yb - 68 - j, T(I, j > 9 ? 4 : 3)); }
  // dung fork: a shorter shaft, a strapped head of four flat tines
  stick(img, 24, yb - 8, 24, yb - 51, 2, OK, 2, { grain: true, seed: 8 });
  for (let i = 0; i < 8; i++) { img.px(20 + i, yb - 53, T(I, 2 + (i > 5 ? 1 : 0))); img.px(20 + i, yb - 52, T(I, 1)); }
  for (const x of [20, 22, 25, 27]) for (let j = 1; j <= 9; j++) { img.px(x, yb - 53 - j, T(I, 2 + (j > 6 ? 1 : 0) + (x === 27 ? 1 : 0))); }
  for (let j = 51; j < 55; j++) { img.px(24, yb - j, T(I, 2)); img.px(25, yb - j, T(I, 3)); }
  // the rail at the hip: two posts out of the box, a notched bar; the shafts lie in its notches
  timber(img, 2, rail, 3, yb - 12 - rail, { b: 2, seed: 4, vert: true }); timber(img, 26, rail, 3, yb - 12 - rail, { b: 2, seed: 9, vert: true });
  timber(img, 1, rail - 1, 29, 3, { b: 2, seed: 7, hi: 2, checks: 1 }); under(img, 2, 28, rail + 2);
  for (const [x, c] of [[10, 3], [17, 3], [24, 2]]) { img.px(x - 1, rail - 1, 0); img.px(x, rail - 1, T(OK, c + 1)); img.px(x + 1, rail - 1, T(OK, c)); img.px(x + 2, rail - 1, 0); img.px(x, rail, T(OK, c)); img.px(x + 1, rail, T(OK, c)); }
  // the box: two boards lying, a lit top edge, iron corners, on two skids; claw furrows on its front where a beast reached out of a cage
  boards(img, 1, yb - 12, 29, 9, { ws: [4, 5], seed: 3, b: 2, nails: [1, 26] });
  for (let i = 1; i < 30; i++) img.px(i, yb - 12, T(OK, 4)); under(img, 2, 28, yb - 11);
  strap(img, 1, yb - 11, 2, 8, { b: 2 }); strap(img, 28, yb - 11, 2, 8, { b: 2 });
  timber(img, 2, yb - 2, 7, 3, { b: 1, seed: 2 }); timber(img, 22, yb - 2, 7, 3, { b: 1, seed: 3 });
  claws(img, 13, yb - 10, 4, 6, 7, { n: 3, gap: 2 });
  // the butts of the shafts over the box's top edge, in the box's shade
  for (const x of [12, 18, 24]) { img.px(x, yb - 13, T(OK, 2)); img.px(x + 1, yb - 13, T(OK, 3)); }
});

// 5 a keeper's water yoke, hung up between rounds: the carved shoulder yoke (a round neck notch cut up into its middle, thick over the shoulders, the
// arms tapering as they curve down) rests on two turned pegs in the wall; a chain from a staple near each end straight down to the bail of a hooped
// pail standing on the floor under it, one dry, one full; slop down the full one and a level puddle at its foot
const waterYoke = () => mk(53, 42, (img) => {
  const yb = 41, pt = yb - 14, pc = 26.5, yc = 6;
  const pail = (x, seed, wet) => { const ph = wet ? 15 : 13, py = yb - ph + 1; staves(img, x, py, 14, ph, { b: 2, seed, prof: (v) => v * (wet ? 1.5 : 1), hoops: wet ? [1, 10] : [2, 8], rust: wet });
    // the bail: an iron hoop from ears at the rim's ends arched up over the rim
    for (let a = 0; a <= 40; a++) { const t = a / 40, X = Math.round(x + 0.5 + t * 13), Y = Math.round(py - 1 - Math.sin(t * Math.PI) * (wet ? 4 : 6)); img.px(X, Y, T(I, 2 + (t > 0.45 ? 1 : 0))); }
    for (const ex of [x, x + 13]) { img.px(ex, py + 1, I[3]); img.px(ex, py + 2, I[2]); }
    if (wet) for (const [sx, len] of [[x + 3, 9], [x + 4, 12], [x + 10, 7]]) for (let j = 0; j < len; j++) { const X = sx + (j > len * 0.6 ? 1 : 0); on(img, X, pt + 3 + j, dn(img.get(X, pt + 3 + j), 1)); } };
  pail(0, 4, false); pail(39, 9, true);
  // the puddle at the wet pail's foot: lying level on the floor row, one sheen row broken in runs
  for (let i = 31; i < 53; i++) if (!img.a(i, yb)) img.px(i, yb, i % 5 === 1 || i % 7 === 3 ? MS[1] : WT[2]);
  const cyAt = (u) => yc + Math.pow(Math.abs(u - 0.5) * 2, 2) * 7, thAt = (u) => { const a = Math.abs(u - 0.5) * 2; return a < 0.25 ? 7 : 7 - (a - 0.25) / 0.75 * 4; };
  // the yoke
  shape(img, (sh) => { const topE = [], botE = []; for (let k = 0; k <= 50; k++) { const u = k / 50, x = 1.5 + k, c = cyAt(u), th = thAt(u); topE.push([x, c - th / 2]); botE.push([x, c + th / 2]); }
    sh.poly([...topE, ...botE.reverse()], 1); }, { 1: bx(OK, 2, { hi: 2 }) });
  for (let x = 17; x < 37; x++) on(img, x, Math.round(cyAt((x - 1.5) / 50) - 3.5) + 1, T(OK, 4));
  // the neck notch: a round hollow cut up into its underside, its walls shaded (lit on the east wall, dark on the west)
  const ny = yc + 3.6, rx = 4.3, ry = 3.4;
  for (let y = yc - 1; y <= yc + 5; y++) for (let x = 21; x <= 32; x++) { const d = Math.hypot((x + 0.5 - pc) / rx, (y + 0.5 - ny) / ry); if (d < 1) img.px(x, y, 0); else if (d < 1.3 && img.a(x, y)) img.px(x, y, T(OK, x < pc ? 1 : 3)); }
  // the two turned pegs in the wall it rests on, under the shoulders: their end grain shows under it
  for (const px of [17, 35]) { const top = Math.round(cyAt((px + 0.5 - 1.5) / 50) + thAt((px + 0.5 - 1.5) / 50) / 2);
    for (const [dx, dy, t] of [[-1, 0, 2], [0, 0, 4], [1, 0, 4], [2, 0, 3], [-1, 1, 1], [0, 1, 3], [1, 1, 3], [2, 1, 2]]) img.px(px + dx, top + dy, T(OK, t)); }
  // the staples under the arms near their ends, and the chains hanging straight down to a hook through each bail's crown
  for (const [ex, crown] of [[7, yb - 13 - 6], [45, yb - 15 - 4]]) { const ey = Math.round(cyAt((ex + 0.5 - 1.5) / 50) + thAt((ex + 0.5 - 1.5) / 50) / 2);
    img.px(ex - 1, ey, I[2]); img.px(ex + 1, ey, I[3]); img.px(ex, ey + 1, I[2]); img.px(ex - 1, ey + 1, I[1]); img.px(ex + 1, ey + 1, I[3]);
    chainPath(img, [[ex, ey + 2], [ex, crown - 2]], { s: 4, b: 2 });
    img.px(ex, crown - 2, I[3]); img.px(ex + 1, crown - 1, I[3]); img.px(ex, crown, I[2]); }
});

// 6 the tamer's chair: a plain ladder-back chair (seat 18) raked by claws, a split slat, a leg lashed where it split
const tamerChair = () => mk(25, 41, (img) => {
  const yb = 40, seat = yb - 18;
  timber(img, 3, yb - 38, 3, 21, { b: 2, seed: 2, vert: true }); timber(img, 18, yb - 38, 3, 21, { b: 2, seed: 5, vert: true, wear: [0, 6] });
  for (const [y, hh, bow] of [[yb - 36, 4, 1], [yb - 30, 3, 0], [yb - 25, 3, 0]]) for (let i = 6; i < 18; i++) { const dy = bow ? -Math.round(Math.sin((i - 6) / 11 * Math.PI)) : 0; for (let j = 0; j < hh; j++) img.px(i, y + j + dy, T(OK, 2 + (j === 0 ? 2 : j === hh - 1 ? -1 : 0) + (i === 17 ? 1 : 0))); under(img, i, i, y + hh + dy, 1, 1); }
  // the middle slat split and dropped at its left end
  for (let i = 6; i < 10; i++) { img.px(i, yb - 30, 0); img.px(i, yb - 29, i < 8 ? 0 : T(OK, 3)); img.px(i, yb - 28, T(OK, i < 8 ? 3 : 1)); img.px(i, yb - 27, T(OK, 1)); }
  for (const x of [3, 18]) { img.px(x, yb - 39, T(OK, 2)); img.px(x + 1, yb - 39, T(OK, 3)); img.px(x + 2, yb - 39, T(OK, 4)); img.px(x + 1, yb - 40, T(OK, 3)); }
  // the seat: the plank's lit front edge over its rail
  for (let i = 1; i < 24; i++) img.px(i, seat, T(OK, 4)); for (let i = 1; i < 24; i++) img.px(i, seat + 1, T(OK, 2 + (i > 21 ? 1 : 0)));
  timber(img, 2, seat + 2, 21, 3, { b: 2, seed: 3, hi: 1 }); under(img, 3, 21, seat + 5);
  const leg = (x, seed) => { timber(img, x, seat + 5, 3, yb - seat - 4, { b: 2, seed, vert: true, top: false }); for (const y of [seat + 9, seat + 14]) { img.px(x, y, T(OK, 1)); img.px(x + 1, y, T(OK, 3)); img.px(x + 2, y, T(OK, 3)); } };
  leg(2, 4); leg(19, 6);
  for (let i = 5; i < 19; i++) { img.px(i, yb - 6, T(OK, 3 + (i > 15 ? 1 : 0))); img.px(i, yb - 5, T(OK, 1)); }
  // the left leg split and lashed with three turns of cord
  for (let j = yb - 13; j < yb - 6; j++) img.px(3, j, T(OK, 0)); for (let k = 0; k < 3; k++) { for (let i = 1; i < 6; i++) img.px(i, yb - 12 + k * 2, T(RB, 2 + (i > 3 ? 1 : 0))); img.px(1, yb - 11 + k * 2, T(RB, 1)); }
  claws(img, 8, yb - 38, 3, 9, 13, { n: 3, gap: 3, seed: 2 }); claws(img, 12, seat + 1, 2, 4, 4, { n: 4, gap: 2 });
  claws(img, 20, seat + 7, 0, 6, 6, { n: 2, gap: 1 });
});

// 7 a cage for small beasts: an oak hutch on a low stand, a boarded sleeping box with a gnawed round door, a barred run with a barred door
// on strap hinges, its hasp hanging loose: unlatched and empty
const hutchCage = () => mk(43, 40, (img) => {
  const yb = 39, ft = yb - 12, top = yb - 37;
  timber(img, 2, ft, 39, 3, { b: 2, seed: 4, hi: 2 }); timber(img, 4, ft + 3, 3, 9, { b: 2, seed: 2, vert: true, top: false }); timber(img, 35, ft + 3, 3, 9, { b: 2, seed: 7, vert: true, top: false });
  timber(img, 7, yb - 4, 28, 2, { b: 1, seed: 3, hi: 1 }); under(img, 3, 39, ft + 3);
  // the run's inside: the dark back boards seen between the bars, straw on its floor, a water dish
  for (let j = top + 3; j < ft; j++) for (let i = 16; i < 39; i++) img.px(i, j, T(HL, 1 + (H(i >> 2, j >> 3, 3) > 0.62 ? 1 : 0) + ((i - 16) % 7 === 6 ? -1 : 0)));
  stalks(img, 16, ft - 1, 21, 2, 16, { seed: 4, b: 1, spread: 0.5 }); for (let i = 22; i < 27; i++) { img.px(i, ft - 2, T(I, i > 24 ? 3 : 2)); img.px(i, ft - 1, I[1]); }
  // the sleeping box: upright boards, a round door with a gnawed rim
  boards(img, 2, top + 3, 13, ft - top - 3, { vert: true, ws: [4, 5, 4], seed: 5, b: 2 });
  for (let j = 0; j < 9; j++) for (let i = 0; i < 8; i++) { const u = (i + 0.5 - 4) / 4, v = (j + 0.5 - 4.5) / 4.5, r = u * u + v * v; if (r < 1 + (j < 3 && i > 4 ? 0.3 : 0) + (j > 6 && i < 3 ? 0.4 : 0)) img.px(5 + i, top + 10 + j, T(HL, r > 0.6 && i > 4 ? 2 : 0)); }
  for (const [x, y] of [[4, top + 13], [4, top + 14], [8, top + 19], [9, top + 19], [13, top + 15]]) on(img, x, y, T(OK, 4));
  // the run's frame: posts, the top rail and the sill; bars of black iron (2 px, 4 apart) up to the doorway
  timber(img, 15, top + 3, 3, ft - top - 3, { b: 2, seed: 6, vert: true }); timber(img, 38, top + 3, 3, ft - top - 3, { b: 2, seed: 8, vert: true });
  for (let x = 20; x < 25; x += 4) for (let j = top + 6; j < ft - 1; j++) { img.px(x, j, I[2]); img.px(x + 1, j, T(I, 3 + (j === top + 6 ? 1 : 0))); }
  timber(img, 15, top + 3, 26, 3, { b: 2, seed: 9, hi: 2 }); timber(img, 15, ft - 2, 26, 2, { b: 2, seed: 2, hi: 1 });
  // the door: a barred panel in its own frame within the run, two strap hinges at its left, its hasp hanging loose off the staple
  for (let j = top + 7; j < ft - 2; j++) { img.px(27, j, T(OK, 1)); img.px(28, j, T(OK, 3)); img.px(36, j, T(OK, 3)); img.px(37, j, T(OK, 2)); }
  for (let i = 27; i < 38; i++) { img.px(i, top + 7, T(OK, 4)); img.px(i, ft - 3, T(OK, 2)); }
  for (let x = 30; x < 36; x += 3) for (let j = top + 8; j < ft - 3; j++) { img.px(x, j, I[2]); img.px(x + 1, j, T(I, 3 + (j === top + 8 ? 1 : 0))); }
  for (const y of [top + 9, ft - 6]) for (let i = 25; i < 30; i++) img.px(i, y, T(I, 2 + (i === 29 ? 1 : 0)));
  for (const [x, y, c] of [[38, top + 15, 3], [39, top + 15, 4], [38, top + 16, 2], [38, top + 17, 3], [38, top + 18, 3], [38, top + 19, 2]]) img.px(x, y, I[c]);
  // the roof: boards with a lit edge and a small overhang, a contact shadow under it
  timber(img, 1, top, 41, 3, { b: 2, seed: 11, hi: 2, checks: 2 }); under(img, 2, 40, top + 3);
  claws(img, 9, top + 21, 1, 5, 5, { n: 3, gap: 2 });
});

// 8 the muck cart: a tip cart on one great wheel, propped level on a leg, heaped with dung and straw, a muck fork in the heap
const dungCart = () => mk(69, 46, (img) => {
  const yb = 45, wx = 24, wy = yb - 12, bt = yb - 31, bb = yb - 15;
  heap(img, 8, bt + 2, 36, 9, DT, 2, { cs: 4, seed: 7, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.55) * (0.9 + 0.1 * Math.sin(u * 13)), pick: (bh, q) => (q < 0.3 ? SW : DT) });
  stalks(img, 9, bt - 1, 33, 7, 18, { seed: 3, b: 3, spread: 1.4, clip: (x, y) => img.a(x, y + 1) || img.a(x, y) });
  stick(img, 30, bt - 2, 17, bt - 15, 2, OK, 3, { grain: true });
  for (let i = 0; i < 3; i++) img.px(15 - i, bt - 16 - i, T(OK, 3)), img.px(16 - i, bt - 16 - i, T(OK, 4));
  for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) img.px(30 + k * 2, bt - 1 + j, T(I, 2 + (j === 0 ? 1 : 0)));
  boards(img, 6, bt, 40, bb - bt, { ws: [5, 5, 6], seed: 4, b: 2, nails: [2, 37] });
  for (let i = 6; i < 46; i++) img.px(i, bt, T(OK, 4)); under(img, 7, 45, bt + 1);
  strap(img, 6, bt + 1, 2, bb - bt - 1, { b: 2 }); strap(img, 44, bt + 1, 2, bb - bt - 1, { b: 2, rust: [[45, bt + 6, 3]] });
  for (let j = bt - 2; j < bb + 1; j++) { img.px(3, j, T(OK, 1)); img.px(4, j, T(OK, 3)); img.px(5, j, T(OK, 2)); } img.px(4, bt - 3, T(I, 4)); img.px(4, bt + 4, I[3]); img.px(3, bt + 4, I[2]);
  timber(img, 4, bb, 64, 3, { b: 2, seed: 5, hi: 1, checks: 1 }); under(img, 4, 66, bb + 3, 1, 1);
  timber(img, 62, bb + 3, 3, yb - bb - 2, { b: 2, seed: 3, vert: true, top: false }); for (let i = 60; i < 67; i++) img.px(i, yb, T(OK, 1));
  img.px(67, bb - 1, T(OK, 3)); img.px(67, bb, T(OK, 4));
  shift(img, 6, bb - 5, 12, 5, -1, (x, y) => H(x >> 1, y, 8) > 0.5 - (y - (bb - 5)) * 0.08);
  wheel(img, wx + 0.5, wy + 0.5, 12.2, { n: 12, b: 2 });
});

// 9 the ring's bass drum set down on its head: a dull red shell under hemp cords laced in a zigzag, leather tugs, hoops striped red and
// ochre, a strip of brass tacks down its seam, the felt beater laid on its top
const ringDrum = () => mk(34, 41, (img) => {
  const yb = 40, x0 = 4, w = 26, ht = yb - 33, hb = yb - 15;
  // its stand: a ring of oak on four splayed legs, the back pair in shadow, a stretcher low between them; the paint kept a man's knee off the floor
  for (const [xa, xb, t] of [[x0 + 6, x0 + 5, 1], [x0 + w - 7, x0 + w - 6, 1], [x0 + 2, x0, 2], [x0 + w - 3, x0 + w - 1, 3]]) stick(img, xa, hb + 5, xb, yb, 2, OK, t);
  for (let i = x0 + 1; i < x0 + w - 1; i++) { img.px(i, yb - 4, T(OK, 2 + (i > x0 + w - 6 ? 1 : 0))); img.px(i, yb - 3, T(OK, 1)); }
  for (let i = x0 - 1; i <= x0 + w; i++) { img.px(i, hb + 4, T(OK, 3 + (i > x0 + w - 5 ? 1 : 0))); img.px(i, hb + 5, T(OK, 1 + (i > x0 + w - 5 ? 1 : 0))); }
  shape(img, (s) => { s.rect(x0, ht + 3, w, hb - ht - 3, 1); }, { 1: cy(RED, 2, { hi: 0, lo: 0 }) });
  // the cords, 2 px hemp, laced hoop to hoop; their lit side to the right
  const P = []; for (let k = 0; k <= 8; k++) P.push([x0 + k * (w - 2) / 8, k % 2 ? hb - 1 : ht + 3]);
  for (let k = 0; k + 1 < P.length; k++) { cord(img, P[k][0], P[k][1], P[k + 1][0], P[k + 1][1], RB, 1, 0); cord(img, P[k][0] + 1, P[k][1], P[k + 1][0] + 1, P[k + 1][1], RB, 2 + (P[k][0] > x0 + w * 0.6 ? 1 : 0), 0); }
  // the leather tugs drawn down each pair of cords near the foot
  for (let k = 1; k < P.length; k += 2) { const tx = Math.round(P[k][0]), ty = hb - 6; grid(img, tx - 1, ty, ['abc', 'abc'], { a: LE[2], b: LE[3], c: LE[4] }); }
  // the hoops, 3 rows each and a px proud of the shell: the top one painted in slanting stripes, the foot one bare oak, scuffed
  for (const [hy, foot] of [[ht, 0], [hb, 1]]) for (let j = 0; j < (foot ? 4 : 3); j++) for (let i = -1; i <= w; i++) { const u = (i + 1.5) / (w + 2), stripe = Math.floor((i + j + 40) / 3) % 2; let t = 2 + Math.round(cylTone(u) * 0.6) + (j === 0 ? 1 : j >= 2 ? -1 : 0) - foot;
    img.px(x0 + i, hy + j, T(foot ? OK : stripe ? OCH : RED, t)); }
  under(img, x0, x0 + w - 1, ht + 3, 1, 1);
  // the beater laid across the top head: a turned stick, its felt head over the right rim
  for (let i = 6; i < 26; i++) { img.px(i, ht - 2, T(OK, 3 + (i > 20 ? 1 : 0))); img.px(i, ht - 1, T(OK, 2)); }
  grid(img, 25, ht - 5, ['.ab.', 'abcc', 'abbc', '.aa.'], { a: GB[0], b: GB[1], c: GB[2] });
});

export const ITEMS = [
  item('sf_feed_tubs', 'feed tubs: a gnawed half-tub of roots, a tub of oats', feedTubs),
  item('sf_bran_barrow', 'the bran barrow', branBarrow),
  item('sf_hay_trusses', 'hay trusses bound with hay bands', hayTrusses),
  item('sf_tine_rack', 'the fork stand: rake, pitchfork, dung fork', tineRack),
  item('sf_water_yoke', "a keeper's water yoke on two pails", waterYoke),
  item('sf_tamer_chair', "the tamer's chair, clawed", tamerChair),
  item('sf_hutch_cage', 'a cage for small beasts on its stand, empty', hutchCage),
  item('sf_dung_cart', 'the muck cart', dungCart),
  item('sf_ring_drum', "the ring's bass drum on its stand", ringDrum),
];
