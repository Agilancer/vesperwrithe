// Keep scenery, part B: ten wall pieces (peg, rack and plaque things a hall hangs on its stone).
// Roster of the whole library (B..E; the first ten are in _scenery_a.mjs):
//  B wall: hawk_glove (falconer's glove and hood on a peg rail), horn_baldric (ivory horn on a strap), clarion_pennon (trumpet with its pennon),
//          boar_plaque (boar's head on an oak shield), charter_rack (pigeonholes of rolled charters), key_hook (keys on a board),
//          arms_plaque (painted arms on a shield), horned_helm_peg (horned helm on a bracket shelf), lute_hook (lute on a hook), gargoyle_corbel
//  C wall+ceil: bell_pull, wall_torch(flame), oil_lamp(flame, ceil), bell_lamp(flame, ceil), herb_rack(ceil), birdcage(ceil), pennon_cord(ceil), smoked_hams(ceil), game_pole(ceil), copper_pans(ceil)
//  D floor: hearth_set(flame), log_basket(front), dog_bowl(front), footstool(front), quill_stand, wax_stove(flame), spit_wheel, napery_rail, rod_stand, boots_fire(front)
//  E floor: gauntlet_stand, dice_table, horn_rack, sideboard_bits, chafing_dish(flame), saddle_trestle, chopping_block, cauldron_tripod(flame), harp_stand, water_pail
import { GS, Img, Shape, render, stamp, sphere, chainV, cord, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, DP, BR, HL, GB, BN, HR, FS, OL, done, bx, cy, cH, ba, fl, mk, paint, postV, beamH, rod, ln, ringF, cloth, bellS, bellMark, peg, tassel, nail, hoop, turned, block, planks, rivets, woven, oak } from './_scenery_kit.mjs';
import { tube, tubeL, hookI, key } from './_scenery_k2.mjs';

// a falconer's gauntlet and a red leather hood, each on its own peg of an oak rail
function hawkGlove() {
  const img = new Img(30, 48), sh = new Shape(30, 48);
  sh.rect(0, 0, 30, 4, 1);
  sh.poly([[3, 9], [15, 9], [16, 21], [14, 22], [14, 31], [13, 38], [4, 38], [3, 31], [3, 22], [2, 21]], 2);       // cuff, then the hand
  sh.poly([[14, 23], [18, 27], [18, 32], [14, 31]], 3);                                                            // the thumb
  sh.ell(22, 15, 4.2, 5, 4); sh.poly([[18, 17], [14, 20], [18, 21]], 4);
  render(img, sh, { 1: bx(Wd, 3), 2: cH(Lt, 3), 3: cH(Lt, 4), 4: ba(Lt, 2) });
  img.hline(3, 15, 9, Lt[5]); for (let x = 3; x < 16; x += 2) img.px(x, 11, Lt[1]); for (let x = 3; x < 15; x += 2) img.px(x, 20, Lt[5]); img.hline(3, 15, 21, G[2]);
  for (let x = 4; x < 14; x += 3) img.vline(x, 32, 37, Lt[1]); img.hline(4, 13, 37, Lt[1]);                       // the finger seams
  for (const x0 of [0, 27]) { block(img, x0, 0, 3, 10, I, 3); img.hline(x0, x0 + 2, 0, I[5]); img.px(x0 + 1, 7, I[5]); img.px(x0 + 2, 8, I[1]); }   // two iron wall brackets
  cord(img, 8, 4, 8, 9, Lt, 2); cord(img, 22, 4, 22, 9, Lt, 2);
  img.px(8, 4, I[5]); img.px(22, 4, I[5]); img.px(9, 5, I[1]);
  img.vline(22, 8, 10, Lt[3]); for (let y = 6; y < 9; y++) img.px(21 + (y & 1), y, CP[3]); img.hline(19, 25, 17, CP[2]); img.hline(19, 24, 18, CP[3]); img.px(22, 14, DP[0]); img.px(23, 15, G[3]); 
  cord(img, 17, 27, 11, 43, Lt, 2, 1); cord(img, 18, 28, 20, 45, Lt, 2, -1);                                      // the jesses
  return done(img);
}

// an ivory hunting horn (an oliphant) slung on a leather baldric from one peg, silver mounts, a tassel at the bell
function hornBaldric() {
  const img = new Img(38, 46);
  const strapL = (x0, y0, x1, y1) => { rod(img, x0, y0, x1, y1, Lt, 3, 2); };
  strapL(18, 4, 8, 29); strapL(19, 4, 29, 25);
  const pts = tube(img, [3, 26], [18, 48], [34, 20], 1.4, 5, BN, 3, 1.5);
  for (const t of [0.04, 0.33, 0.62, 0.97]) { const [cx, cy, r] = pts[Math.round(t * 60)]; for (let j = -Math.ceil(r); j <= Math.ceil(r); j++) for (let i = -Math.ceil(r); i <= Math.ceil(r); i++) if (Math.hypot(i, j) <= r + 0.3 && Math.abs(i * 0.7 + j * 0.7) < 1.2) img.px(Math.round(cx + i), Math.round(cy + j), S[(i - j) > 0 ? 4 : 2]); }
  for (const [x, y] of [[8, 29], [29, 25]]) { ringF(img, x, y + 1, 2.5, S, 4, 1); }
  ringF(img, 18.5, 3, 3, Wd, 3, 2); img.px(18, 3, Wd[1]); img.px(19, 3, Wd[1]); img.px(18, 2, Wd[5]); img.px(18, 5, I[4]); img.px(19, 5, I[2]);   // a turned wooden peg in the wall, the straps looped over it
  tassel(img, 33, 31, CP, 5);
  img.px(36, 21, S[5]); img.px(35, 18, BN[0]);
  return done(img);
}

// a herald's clarion hung on two cords with its pennon of the bell on its lower side
function clarionPennon() {
  const img = new Img(64, 44);
  const y0 = 12;
  tubeL(img, 2, y0, 46, y0, (t) => 1.3, BR, 4);
  tubeL(img, 46, y0, 61, y0, (t) => 1.3 + 3.4 * Math.pow(t, 2.2), BR, 4);
  for (const [x, r] of [[3, 2], [24, 2.6], [44, 2.2]]) { sphere(img, x, y0, r, BR, 4); }
  for (const x of [11, 30, 47]) { img.vline(x, y0 - 2, y0 + 1, BR[6]); img.px(x + 1, y0 - 1, BR[2]); }
  img.vline(61, y0 - 4, y0 + 4, BR[6]);
  // two cords up to iron hooks
  for (const x of [13, 38]) { cord(img, x, 3, x, y0 - 2, CP, 2); hookI(img, x - 1, 0, I); }
  // the pennon: a swallow-tailed cloth hung from the tube by loops, the bell in gilt, a fringe
  for (const x of [20, 25, 30, 35]) img.px(x, y0 + 2, CP[2]);
  cloth(img, 19, y0 + 2, 18, 28, CP, 3, { tails: 'swallow', trim: G, ph: 2, per: 8 });
  bellMark(img, 28, y0 + 8, G, 3);
  tassel(img, 6, y0 + 2, CP, 4); tassel(img, 58, y0 + 5, CP, 4);
  return done(img);
}

// a boar's head, tusked, on a shield-shaped oak plaque
function boarPlaque() {
  const img = new Img(38, 44), sh = new Shape(38, 44);
  sh.poly([[3, 0], [35, 0], [36, 22], [30, 36], [19, 43], [8, 36], [2, 22]], 1);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  for (let y = 4; y < 38; y++) for (let x = 5; x < 34; x++) if (sh.get(x, y) && (hash(x >> 2, y >> 3, 3) > 0.8)) img.px(x, y, Wd[2]);
  img.hline(4, 34, 1, Wd[5]);
  const g = new Shape(38, 44);
  g.poly([[8, 22], [11, 17], [17, 13], [27, 11], [33, 15], [34, 28], [30, 36], [18, 38], [13, 33], [8, 27]], 1);       // the head
  g.poly([[23, 4], [29, 10], [30, 15], [20, 13]], 2);                                                                  // the ear
  g.ell(10, 24, 3, 4, 3);                                                                                              // the snout
  render(img, g, { 1: ba(Ea, 3), 2: cH(Ea, 2), 3: ba(FS, 2) });
  for (let x = 12; x < 32; x += 3) { img.px(x, 13 - (x % 2) , Ea[5]); img.px(x + 1, 12 - (x % 2), Ea[1]); } // bristles
  for (let y = 17; y < 34; y += 4) { img.px(28, y, Ea[5]); img.px(27, y + 1, Ea[4]); img.px(30, y + 2, Ea[1]); }
  img.px(13, 19, DP[0]); img.px(14, 19, DP[0]); img.px(14, 18, W[2]);                                                   // the eye
  img.px(8, 22, DP[0]); img.px(8, 24, DP[0]);                                                                           // the nostrils
  // the tusk from the lower jaw, curling up, and a tongue's pink under the lip
  tube(img, [12, 31], [8, 29], [10, 24], 1.5, 0.4, BN, 4, 1);
  img.hline(11, 17, 31, DP[0]); img.hline(12, 16, 32, FS[2]);
  return done(img);
}

// a case of pigeonholes with the realm's charters rolled and ribboned, two seals hanging
function charterRack() {
  const img = new Img(46, 36), sh = new Shape(46, 36);
  sh.rect(0, 0, 46, 36, 1);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  const cols = [3, 18, 32], rows = [3, 19];
  for (const y of rows) for (const x of cols) { for (let j = 0; j < 13; j++) for (let i = 0; i < 12; i++) img.px(x + i, y + j, j < 2 ? Wd[0] : i < 1 ? Wd[0] : Wd[1]); img.hline(x, x + 11, y + 12, Wd[5]); }
  const roll = (cx, cyy, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > r + 0.4) continue; const l = (i - j) / (d * 1.41 + 0.01); img.px(cx + i, cyy + j, d < 1 ? W[0] : idx(W, l > 0.3 ? 4 : l > -0.3 ? 3 : 2)); } img.px(cx + r - 1, cyy - r + 1, W[5]); };
  roll(8, 14, 3); roll(5, 14, 2); roll(22, 15, 3); roll(25, 12, 2); roll(36, 15, 3); roll(40, 14, 2);
  roll(9, 29, 3); roll(6, 30, 2); roll(38, 30, 3);
  for (const [x, y] of [[8, 14], [22, 15], [9, 29]]) { img.hline(x - 3, x + 3, y + 4, CP[3]); }   // the ribbons about them
  // two seals hanging on ribbons over the lower edge of the case
  for (const [x, y] of [[15, 3], [30, 3]]) { img.vline(x, y, y + 13, CP[2]); img.vline(x + 1, y, y + 13, CP[3]); }
  for (const [x, y] of [[14, 33], [29, 33]]) { sphere(img, x + 1, y, 2.5, CP, 3); img.px(x + 1, y, CP[1]); }
  return done(img);
}

// a board of iron hooks with the castle's keys, a gaoler's great key and a bunch on a ring
function keyHook() {
  const img = new Img(34, 38), sh = new Shape(34, 38);
  sh.rect(0, 0, 34, 6, 1); sh.rect(2, 6, 30, 2, 2);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2) });
  for (let x = 2; x < 32; x += 6) img.px(x, 2, I[5]);
  for (const x of [5, 12, 19, 26]) hookI(img, x, 3, I);
  key(img, 5, 10, 8, I, 4, 2);                  // a small iron key
  key(img, 12, 10, 18, I, 3, 3);                // the great key
  // a bunch on a ring
  ringF(img, 19, 14, 3, I, 4, 1); key(img, 18, 15, 7, BR, 4, 1); key(img, 21, 16, 5, BR, 3, 1); key(img, 16, 16, 9, I, 3, 1);
  key(img, 26, 10, 11, BR, 4, 2);
  return done(img);
}

// the household's arms, painted per pale gules and sable with a gilt bell, in a gilt-edged oak frame, hung from a nail by a ring
function armsPlaque() {
  const img = new Img(30, 40), sh = new Shape(30, 40);
  const shape = [[2, 6], [28, 6], [28, 21], [25, 30], [15, 39], [5, 30], [2, 21]];
  sh.poly(shape, 1);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  const f = new Shape(30, 40); f.poly([[5, 9], [25, 9], [25, 21], [22, 28], [15, 35], [8, 28], [5, 21]], 1); f.poly([[15, 9], [25, 9], [25, 21], [22, 28], [15, 35]], 2);
  render(img, f, { 1: cH(CP, 3, { tone: (x) => (x % 8 === 3 ? -1 : x % 8 === 6 ? 1 : 0) }), 2: cH(I, 3) });
  for (let y = 9; y < 35; y++) for (let x = 5; x < 26; x++) if (f.get(x, y) && (!f.get(x - 1, y) || !f.get(x + 1, y) || !f.get(x, y - 1) || !f.get(x, y + 1))) img.px(x, y, G[x > 14 ? 3 : 2]);
  bellG(img, 15, 14, G, 3);
  img.vline(15, 10, 14, G[2]);
  ringF(img, 15, 3, 2.5, I, 4, 1); img.px(15, 0, I[5]);
  return done(img);
}
import { bellG } from './_scenery_kit.mjs';

// a horned great helm on a bracketed oak shelf, its slit and breaths facing out
function hornedHelm() {
  const img = new Img(30, 30), sh = new Shape(30, 30);
  sh.rect(1, 22, 28, 3, 1); sh.poly([[4, 25], [9, 25], [4, 30]], 2); sh.poly([[26, 25], [21, 25], [26, 30]], 2);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2) });
  const h = new Shape(30, 30); h.poly([[9, 8], [20, 8], [21, 11], [21, 21], [8, 21], [8, 11]], 1); render(img, h, { 1: cy(S, 3, { hi: 2 }) });
  img.hline(8, 21, 15, S[1]); img.hline(10, 19, 12, DP[0]); img.hline(10, 19, 13, DP[0]); img.vline(14, 8, 21, S[4]); img.vline(15, 8, 21, S[2]);
  for (const [x, y] of [[17, 16], [17, 18], [18, 17], [18, 19], [11, 17], [11, 19]]) img.px(x, y, DP[0]);
  img.hline(8, 21, 21, S[1]);
  tube(img, [9, 10], [3, 9], [4, 1], 1.8, 0.5, BN, 3, 1.2); tube(img, [20, 10], [26, 9], [25, 1], 1.8, 0.5, BN, 3, 1.2);
  img.px(8, 9, S[3]); img.px(21, 9, S[4]);
  return done(img);
}

// a lute hung by a loop of cord from an iron hook: ribbed pear-shaped bowl, rose, bridge, bent-back pegbox
function luteHook() {
  const img = new Img(24, 46), sh = new Shape(24, 46);
  sh.ell(11, 31, 8.5, 11, 1); sh.rect(10, 11, 3, 13, 2); sh.poly([[9, 4], [14, 4], [15, 11], [8, 11]], 3); sh.poly([[9, 3], [14, 3], [16, 0], [12, 1]], 3);
  render(img, sh, { 1: cy(Wd, 3, { tone: (x) => (x % 3 === 0 ? -1 : x % 3 === 2 ? 1 : 0) }), 2: cy(Wd, 2), 3: bx(Wd, 3) });
  for (let y = 22; y < 42; y++) for (let x = 3; x < 20; x++) if (sh.get(x, y) === 1 && y < 28 && x > 7 && x < 15) { }
  sh.ell(11, 29, 3, 3, 9);
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d <= 3) img.px(11 + i, 29 + j, d > 2.2 ? Wd[0] : d > 1.2 ? DP[1] : DP[0]); }
  img.px(12, 28, Wd[3]); img.px(10, 30, Wd[3]); img.hline(8, 14, 37, Wd[0]); img.hline(8, 14, 36, Wd[5]);
  for (const x of [10, 11, 12]) img.vline(x, 12, 36, x === 11 ? S[2] : S[1]);
  img.px(8, 6, I[4]); img.px(15, 7, I[4]); img.px(8, 9, I[4]); img.px(15, 10, I[4]);
  cord(img, 12, 3, 17, 1, CP, 2); cord(img, 17, 1, 17, 0, CP, 2);
  return done(img);
}

// a stone gargoyle corbel jutting from the wall: a grotesque in profile whose crown takes the slab above
function gargoyleCorbel() {
  const img = new Img(36, 34), sh = new Shape(36, 34);
  sh.rect(0, 0, 8, 34, 1);
  sh.rect(5, 2, 31, 5, 2);                                                                       // the slab it carries
  sh.poly([[8, 7], [30, 7], [31, 10], [26, 13], [34, 17], [34, 20], [30, 21], [25, 20], [28, 25], [23, 28], [14, 29], [8, 32]], 3);  // neck and head
  sh.poly([[22, 7], [27, 7], [30, 1], [25, 3]], 3);
  render(img, sh, { 1: bx(HL, 3), 2: bx(St, 3, { hi: 1 }), 3: cH(St, 3) });
  for (let y = 4; y < 32; y += 8) img.hline(0, 7, y, HL[1]);
  img.hline(5, 35, 6, St[1]);
  img.px(24, 11, DP[0]); img.px(25, 11, DP[0]); img.px(23, 10, St[5]); img.hline(21, 26, 9, St[5]);        // the eye under the brow
  img.px(33, 18, St[5]); img.px(31, 19, St[5]); img.px(28, 18, DP[0]); img.hline(27, 33, 19, DP[0]); img.px(32, 17, St[5]);   // fangs, the open mouth
  img.px(30, 22, St[5]); img.hline(15, 22, 24, St[2]); img.hline(11, 17, 28, St[1]);
  for (let x = 10; x < 20; x += 3) img.px(x, 14, St[2]);
  return done(img);
}

export const ITEMS = [
  { k: 'hawk_glove', title: 'Falconer\'s glove and hood on a peg rail', at: 'wall', paint: hawkGlove },
  { k: 'horn_baldric', title: 'Ivory hunting horn on its baldric', at: 'wall', paint: hornBaldric },
  { k: 'clarion_pennon', title: 'Herald\'s clarion with its pennon', at: 'wall', paint: clarionPennon },
  { k: 'boar_plaque', title: 'Boar\'s head on an oak shield', at: 'wall', paint: boarPlaque },
  { k: 'charter_rack', title: 'Pigeonholes of rolled charters', at: 'wall', paint: charterRack },
  { k: 'key_hook', title: 'Key board with iron hooks', at: 'wall', paint: keyHook },
  { k: 'arms_plaque', title: 'Painted arms of the household', at: 'wall', paint: armsPlaque },
  { k: 'horned_helm_peg', title: 'Horned helm on a bracket shelf', at: 'wall', paint: hornedHelm },
  { k: 'lute_hook', title: 'Lute hung on a hook', at: 'wall', paint: luteHook },
  { k: 'gargoyle_corbel', title: 'Gargoyle corbel', at: 'wall', paint: gargoyleCorbel },
];
