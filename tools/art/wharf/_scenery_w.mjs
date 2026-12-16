// The Drowned Wharf scenery: WALL pieces (this part), CEILING pieces (_scenery_x) and FRONT-layer pieces (_scenery_y). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_net_pegs      Net drying on pegs         64x56 [36]  a tanned seine hung over three pegs: bunched at the pegs, open mesh swags between, cork floats, lead sinkers
//  sw_ship_lantern  Ship's lantern on a bracket 30x40 [70] a bronze globe lantern on a forged scroll bracket, flame at ~80 (flames): the wharf's warm light
//  sw_mooring_ring  Mooring ring and parted line 24x40 [18] a ringbolt plate, a heavy ring with barnacles and weed, a parted hawser end hitched to it
//  sw_davit_block   Davit with block and fall   46x62 [28] an iron davit in two collars on a tarred post, a strapped block, the fall belayed on a cleat, a hook
//  sw_name_board    A wreck's name board        70x18 [84] a carved bow name board with cable mouldings and worn raised letters, one end broken, spiked up
//  sw_oilskins      Oilskins on pegs            50x46 [38] an oiled smock, a sou'wester and tarred sea boots hung on a peg rail
//  sw_fish_string   A string of fish            26x39 [36] three mackerel and a codling through the gills on a withy rod slung from a spike
//  sw_green_pennant The guard's pennant         56x60 [80] a forest-green swallow-tail on an ash staff in an iron wall socket, hanging limp and wet
//  sw_cleat_hank    Cleat with a stowed line    29x30 [30] a cast-iron horn cleat on an oak pad, a line made fast in figure-eights, the rest stowed over it in a coil
//  sw_tide_board    Tide-table board            32x42 [52] a weathered board under a drip-cap: moon-phase row, ruled columns of worn figures (illegible)
//  sw_rope_fender   Rope fender                 18x46 [30] a coach-whipped rope fender on a short chain from a ringbolt, rubbed pale where hulls ground it
// ceiling (sc_, hung from the top row)
//  sc_net_swag      Net hung in a swag          70x52  a net slung between two hooks, cork floats on the head-rope, a dead fish and weed caught in the belly
//  sc_block_tackle  Block and tackle            30x92  a chain to a double block, four falls to a single block and a cargo hook, the hauling part slack
//  sc_hang_lantern  Hung lanthorn               18x58  a pierced-tin lanthorn with horn panes on a tarred rope from a hook (flames)
//  sc_eel_pole      Eels drying on a pole       64x52  a bleached spar slung on two ropes, eels hung over it in pairs by twine at the head
//  sc_rope_hanks    Rope hanks on a hook        34x72  a chain to an S-hook holding a seized hawser hank and a smaller gasket coil of line
//  sc_cargo_sling   Cargo sling                 40x82  a rope cargo net gathered on a hook under a swivel, two salt sacks bulging in it
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall)
//  sx_wrack_mound   Wrack mound                 44x14  bladderwrack and kelp heaped wet, bladders and a kelp stipe, a shell in it
//  sx_rope_end      Hawser end                  50x10  a parted hawser lying in a lazy S, whipped, its strands unlaid into a frayed brush
//  sx_shells_stones Shells and stones           36x9   shingle stones with mussel halves, an oyster, a whelk and a cockle
//  sx_crate_corner  Smashed fish crate          34x24  a slatted fish crate broken open, a post and splintered slats, herring tails spilling
//  sx_chain_loop    Mooring chain loop          46x14  a rusted stud-link mooring chain thrown in a loop, a bow shackle, weed in a link
import { mk, item, lift, over, Shape, render, board, tar, bleached, pole, bar, block, bolt, rustRun, rustSpot, ring, link, chain, hookR, path, rope, twine, fray, whip, cork,
  sinker, mesh, barnacles, wrack, salt, shade, H, idx, cl, OL, BK, WD, CL, I, LF, GR, WT, MS, MO, EA, FL, ST, BZ, LS, DP, RG, RB, BN, FS, RU, DT } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_net_pegs
// three pegs in a tarred rail; the head-rope sags between them; the net is gathered into a lumpy hanging bunch under each peg (meshes crowded, back
// layers dark between them) and hangs in open mesh swags between; cork floats on the head-rope, lead sinkers along the foot
const netPegs = () => { const W = 66, Hh = 58, pegs = [10, 33, 56], sag = [11, 8], deep = 53;
  const yH = (x) => { if (x < pegs[0] || x > pegs[2]) return null; const s = x < pegs[1] ? 0 : 1, x0 = pegs[s], x1 = pegs[s + 1], t = (x - x0) / (x1 - x0); return 5 + sag[s] * Math.sin(Math.PI * t); };
  const yF = (x) => { const s = x < pegs[1] ? 0 : 1, x0 = pegs[s], x1 = pegs[s + 1], t = (x - x0) / (x1 - x0); return deep - (s ? 14 : 19) * Math.pow(Math.sin(Math.PI * t), 0.7) + (s ? 1 : 0); };
  // a bunch: its half-width (lumpy, broad where it drapes off the peg) and its sway
  const hwB = (p, y) => { const v = (y - 5) / (deep - 5); return 2.6 + (1 - v) * 2.2 + Math.sin(y / 3.1 + p * 1.7) * 0.9 + Math.sin(y / 7.3 + p) * 0.7; };
  const sway = (p, y) => Math.sin((y - 5) / 15 + p * 2.1) * 1.6 * ((y - 5) / 48);
  const lenB = [deep - 3, deep + 1, deep - 6];
  return mk(W, Hh, (img) => {
    tar(img, 2, 1, 62, 5, { seed: 4 }); for (const x of [4, 22, 44]) bolt(img, x, 2, I, 2);
    // the bunches: crowded meshes (a fine lattice of strands), dark back layers between them, rounded across, the lit crest to the east
    pegs.forEach((px, p) => { const len = lenB[p];
      for (let y = 6; y < len; y++) { const hw = hwB(p, y), cx = px + sway(p, y), x0 = cx - hw, rolls = 3; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - x0) / (2 * hw + 1);
          // the gathered net falls in three rolls; each is rounded, its meshes crowded on their own slant; dark creases between the rolls
          const ru = u * rolls + Math.sin(y / 5 + p) * 0.25, r = Math.min(rolls - 1, Math.floor(ru)), f = ru - r, m = mesh(x + r * 2 + p, y + r * 3, 3, r === 1 ? 1.1 : 1.6);
          let t = (u > 0.66 ? 2 : u > 0.33 ? 1 : 0) + (f > 0.55 ? 1 : 0); if (f < 0.16 || f > 0.92) t = r === rolls - 1 ? 1 : 0; else if (m === 0) t -= 1; else if (m === 3) t += 1;
          img.px(x, y, RG[cl(t, 0, 3)]); } }
      // the bunch's foot splits into two or three hanging tails of mesh, each with its sinker
      const fx = px + sway(p, len); [[-2, 3 + p % 2], [0, 6 - p], [2, 2 + p]].forEach(([dx, l], j) => { if (l < 1) return; const X = Math.round(fx + dx); for (let y = len; y < len + l; y++) { img.px(X, y, RG[1]); img.px(X + 1, y, RG[(y + j) % 3 ? 2 : 1]); } sinker(img, X - 1 + (j % 2), len + l); }); });
    // the head-rope over the pegs (2 px), its ends led down as tails
    rope(img, [[2, 29], [3, 16], [5, 7], [9, 4], [10, 4.5]], { w: 2, R: RG, b: 2 }); fray(img, 2, 30, 0, 1, RG, 1);
    for (let s = 0; s < 2; s++) { const x0 = pegs[s], x1 = pegs[s + 1], pts = []; for (let k = 0; k <= 8; k++) { const x = x0 + (x1 - x0) * k / 8; pts.push([x, yH(x) - 0.5]); } rope(img, pts, { w: 2, R: RG, b: 2 }); }
    rope(img, [[56, 4.5], [59, 5], [62, 10], [63, 20], [62, 25]], { w: 2, R: RG, b: 2 }); fray(img, 62, 26, 0, 1, RG, 1);
    // the pegs: turned oak ends standing proud of the rail, the rope over them
    pegs.forEach((px) => { block(img, px - 2, 1, 5, 4, RB, 2, { hi: 1 }); img.px(px + 2, 1, RB[3]); img.px(px - 2, 4, RB[0]); img.px(px - 1, 2, RB[1]); img.px(px, 2, RB[1]); });
    // cork floats threaded on the spans: pale bark ovals, 6 x 4, the rope running through
    for (const x of [16, 24, 39, 47]) { const y = Math.round(yH(x)) - 2; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { if ((j === 0 || j === 3) && (i === 0 || i === 5)) continue; img.px(x - 3 + i, y + j, RB[cl((j === 0 ? 3 : j === 3 ? 1 : 2) + (i >= 4 && j > 0 && j < 3 ? 1 : i === 0 ? -1 : 0), 0, 3)]); } img.px(x + 1, y, RG[4]); img.px(x + 2, y, RG[4]); img.px(x - 2, y + 2, RB[1]); img.px(x - 1, y + 2, RB[1]); }
    return [];
  }, (img) => {
    // the open mesh between the bunches, painted after the outline so the holes stay clear: diamonds hanging long, folds in three tones
    for (let x = 0; x < W; x++) { const yh = yH(x); if (yh === null) continue; const yf = yF(x); let near = 99, pn = 0; for (const [k, p] of pegs.entries()) if (Math.abs(x - p) < near) { near = Math.abs(x - p); pn = k; } if (near < hwB(pn, 20) + 1) continue;
      const fold = Math.sin(x * 2 * Math.PI / 7.5 + 0.6), torn = x > 41 && x < 46;
      for (let y = Math.ceil(yh + 2); y <= yf; y++) { const v = y - yh, m = mesh(x, v, 5, 1.75); let c = 0;
        if (torn && v > 5 && v < 14) { if (m && (x === 42 || x === 45) && v > 8) c = RG[1]; else continue; }
        if (m === 3) c = RG[fold > 0.2 ? 4 : 3]; else if (m === 1) c = RG[fold > 0.3 ? 3 : 2]; else if (m === 2) c = RG[fold < -0.3 ? 1 : 2]; else if (fold < -0.75) c = RG[0];
        if (y > yf - 1) c = RG[1]; if (c) img.px(x, y, c); }
      if ((x % 6) === 2 && yf > yh + 6) sinker(img, x - 1, Math.round(yf)); }
    wrack(img, 48, 30, 10, 3, { amp: 0.8 }); wrack(img, 51, 29, 7, 5, { amp: 0.6 });
  }); };

// ------------------------------------------------------------ sw_ship_lantern
// a forged arm on a wall plate with a scroll brace; a bronze ship's lantern hangs from its hook: bail, vent cap, dome, glass globe in guard wires, fount
const shipLantern = () => mk(32, 44, (img) => {
  block(img, 1, 3, 5, 24, I, 2, { hi: 1 }); bolt(img, 2, 5, I, 3); bolt(img, 2, 22, I, 3);
  bar(img, 5, 5, 20, 2, 3); img.px(25, 5, I[4]); img.px(25, 6, I[3]); img.px(26, 6, I[4]); img.px(26, 7, I[3]);           // the arm, its end turned down
  // the scroll brace: a bar from low on the plate curling up under the arm, ending in a little spiral
  rope(img, [[6, 22], [9, 17], [13, 12], [17, 9], [20, 8]], { w: 2, R: I, b: 3, lay: 99 });
  rope(img, [[9, 17], [8, 14], [9, 12], [11, 13]], { w: 1, R: I, b: 4, lay: 99 });
  // hook and bail
  for (let j = 8; j < 11; j++) { img.px(24, j, I[2]); img.px(25, j, I[4]); } img.px(24, 11, I[3]); img.px(23, 11, I[3]); img.px(22, 10, I[2]);
  ring(img, 22, 12.5, 1.2, 2.6, BZ, 3);
  const cx = 22;
  // vent cap and dome
  block(img, cx - 2, 15, 5, 2, BZ, 3, { hi: 1 }); for (let i = -3; i <= 3; i++) img.px(cx + i, 17, BZ[i > 0 ? 5 : 3]);
  for (let j = 0; j < 4; j++) { const hw = 3 + j * 0.9; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1); img.px(x, 18 + j, idx(BZ, 3 + (u > 0.72 ? 2 : u > 0.5 ? 1 : u < 0.2 ? -2 : 0) - (j === 3 ? 0 : 0))); } }
  for (let x = cx - 3; x <= cx + 2; x += 2) { img.px(x, 19, BZ[1]); }                                                    // vent slots in the dome
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, 22, BZ[x > cx + 1 ? 6 : 4]); img.px(x, 23, BZ[x > cx + 2 ? 4 : 2]); }
  // the glass globe (warm inside, sooted at its top), guard wires before it, a moon glint on its east side
  for (let j = 0; j < 12; j++) { const hw = 5 + (j > 1 && j < 10 ? 1 : 0); for (let x = cx - hw; x <= cx + hw; x++) { const dx = Math.abs(x - cx), dy = j - 6;
      let c = dy < -3 ? BK[1] : (dx <= 1 && dy >= -2 && dy <= 3) ? LS[5] : (dx <= 3 && dy > -3 && dy < 5) ? LS[4] : LS[2]; if (x === cx - hw) c = LS[1]; if (j === 2 && dx > 1) c = BK[2]; img.px(x, 24 + j, c); } }
  for (const gx of [cx - 4, cx, cx + 4]) for (let j = 0; j < 12; j++) img.px(gx, 24 + j, gx > cx ? BZ[4] : gx === cx ? BZ[3] : BZ[2]);
  for (let j = 3; j < 9; j++) if (j !== 5) img.px(cx + 5, 24 + j, CL[4]);
  // the flame on its wick, lit under the guard
  img.px(cx - 1, 31, FL[2]); img.px(cx + 1, 31, FL[2]); img.px(cx - 1, 30, FL[3]); img.px(cx + 1, 30, FL[3]); img.px(cx + 1, 29, FL[4]);
  // rim, fount and foot
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, 36, BZ[x > cx + 2 ? 6 : 4]); img.px(x, 37, BZ[x > cx + 2 ? 3 : 1]); }
  for (let j = 0; j < 4; j++) { const hw = 5 - (j === 3 ? 1 : 0); for (let x = cx - hw; x <= cx + hw; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1); img.px(x, 38 + j, idx(BZ, 3 + (u > 0.75 ? 1 : u > 0.5 ? 0 : u < 0.2 ? -2 : -1) - (j === 3 ? 1 : 0))); } }
  img.px(cx + 2, 39, BZ[5]); img.px(cx + 3, 39, BZ[5]);
  rustSpot(img, 2, 13); rustRun(img, 3, 9, 6, 1);
  return [[cx, 31]]; });

// ------------------------------------------------------------ sw_mooring_ring
// a ringbolt plate spiked into the quay, a heavy ring hanging from its eye, a parted hawser still hitched to it; barnacles and weed where the tide reaches
const mooringRing = () => mk(26, 44, (img) => {
  block(img, 6, 1, 14, 9, I, 2, { hi: 1 }); for (const [x, y] of [[7, 2], [17, 2], [7, 7], [17, 7]]) bolt(img, x, y, I, 3);
  rustRun(img, 12, 6, 4, 1); rustRun(img, 14, 7, 3, 1);
  block(img, 11, 9, 4, 3, I, 2, { hi: 1 }); img.px(12, 10, I[0]); img.px(13, 10, I[0]);                                  // the eye lug
  ring(img, 13, 19.5, 5.2, 8.4, I, 2);
  // the tide's mark on the ring: the lower half slimed and crusted
  shade(img, 4, 22, 18, 7, 1); barnacles(img, 9, 26, 3, 4, { spread: 5, vspread: 1 }); over(img, 17, 25, FS[2]); over(img, 18, 24, FS[2]); over(img, 18, 25, FS[1]);
  // the parted hawser: two turns round the ring's foot, two half hitches on its standing part, the rest hanging to a frayed end
  rope(img, [[10, 24], [10.5, 27], [12, 29.5]], { w: 3, R: RG, b: 2 }); rope(img, [[14, 24.5], [14.5, 27.5], [15.5, 30]], { w: 3, R: RG, b: 2 });
  rope(img, [[12, 28], [14, 32], [15, 34]], { w: 4, R: RG, b: 2 }); for (const y of [31, 34]) { for (let i = 0; i < 5; i++) img.px(12 + i, y, RG[i > 2 ? 3 : 1]); }
  rope(img, [[14.5, 34], [15, 37], [14, 40], [13, 42]], { w: 4, R: RG, b: 2 }); whip(img, 11, 40, 4); fray(img, 13, 42, -0.3, 1, RG, 2);
  wrack(img, 18, 27, 9, 2, { amp: 0.7 });
  return []; });

// ------------------------------------------------------------ sw_davit_block
// a tarred oak post bolted to the wall; an iron davit turns in two collars on it; a strapped block hangs from its eye; the fall is belayed on a cleat
const davitBlock = () => mk(46, 64, (img) => {
  tar(img, 2, 2, 8, 61, { vert: true, seed: 7 }); for (let i = 2; i < 10; i++) img.px(i, 2, i > 6 ? CL[3] : BK[3]); for (const y of [8, 30, 56]) bolt(img, 4, y, I, 2);
  // the davit: a round bar up from its heel, curving over into the arm
  for (let y = 15; y < 59; y++) { img.px(12, y, I[2]); img.px(13, y, I[3]); img.px(14, y, I[4]); }
  const arc = []; for (let k = 0; k <= 12; k++) { const a = Math.PI - k / 12 * Math.PI / 2; arc.push([22 + Math.cos(a) * 9, 15 - Math.sin(a) * 9]); } rope(img, [...arc, [30, 6], [37, 6]], { w: 3, R: I, b: 3, lay: 99 });
  ring(img, 38, 7, 1.3, 3, I, 3);
  // its collars and heel shoe, strapped to the post
  for (const y of [18, 46]) { block(img, 6, y, 11, 3, I, 2, { hi: 1 }); bolt(img, 6, y, I, 3); }
  block(img, 10, 58, 7, 3, I, 2, { hi: 1 });
  // the block: a shackle, an elm shell bound in an iron strap, the sheave pin
  img.px(38, 10, I[3]); img.px(39, 10, I[4]); img.px(38, 11, I[2]); img.px(39, 11, I[3]);
  for (let j = 0; j < 11; j++) { const hw = j < 2 || j > 8 ? 3 : 4; for (let x = 38 - hw; x <= 38 + hw; x++) { const u = (x - (38 - hw) + 0.5) / (2 * hw + 1); img.px(x, 12 + j, idx(RB, 2 + (u > 0.7 ? 1 : u < 0.25 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 10 ? 1 : 0))); } }
  for (let j = 0; j < 11; j++) { img.px(38, 12 + j, I[j < 2 ? 4 : 3]); } bolt(img, 37, 16, I, 3); img.px(36, 21, RB[0]); img.px(40, 21, RB[1]);
  // the fall: one part down to the cleat on the post, the other hanging to a hook
  rope(img, [[35, 22], [28, 29], [20, 35], [12, 40]], { w: 2, R: RG, b: 2 });
  rope(img, [[41, 22], [41.5, 32], [41, 44], [41, 52]], { w: 2, R: RG, b: 2 }); whip(img, 40, 52, 3); hookR(img, 40, 54, 3, I, 3);
  // the cleat (oak, two horns) and the line belayed on it in figure-eights, its tail hanging in a bight
  block(img, 1, 38, 11, 3, WD, 2, { hi: 2 }); img.px(1, 38, WD[3]); img.px(11, 38, WD[5]); block(img, 5, 41, 3, 2, WD, 1, { hi: 0 });
  rope(img, [[3, 37], [6, 39.5], [9, 42]], { w: 2, R: RG, b: 3 }); rope(img, [[3, 42], [6, 39.5], [9, 37]], { w: 2, R: RG, b: 2 });
  rope(img, [[4, 43], [3, 47], [4, 51], [7, 52], [8, 48], [7.5, 44]], { w: 2, R: RG, b: 1 });
  rustRun(img, 13, 21, 7, 1); rustRun(img, 13, 49, 6, 1); rustSpot(img, 31, 5);
  return []; });

// ------------------------------------------------------------ sw_name_board
// a bow name board off a wreck: carved cable mouldings top and bottom, a volute at the whole end, raised letters with the paint worn off them,
// the other end broken away along a split; two spikes hold it, rust bleeding from them; barnacles and a weed strand at the broken foot
const GLY = { P: ['111.', '1..1', '1..1', '111.', '1...', '1...', '1...'], A: ['.11.', '1..1', '1..1', '1111', '1..1', '1..1', '1..1'], T: ['111', '.1.', '.1.', '.1.', '.1.', '.1.', '.1.'],
  I: ['1', '1', '1', '1', '1', '1', '1'], E: ['111', '1..', '1..', '11.', '1..', '1..', '111'], N: ['1..1', '11.1', '11.1', '1.11', '1.11', '1..1', '1..1'], C: ['.11', '1..', '1..', '1..', '1..', '1..', '.11'] };
const nameBoard = () => mk(70, 20, (img) => {
  const x0 = 2, x1 = 65, y0 = 4, y1 = 15, brk = (y) => 61 + Math.round(Math.abs(Math.sin(y * 1.9)) * 3) + (y > 9 ? 2 : 0);      // the broken end, ragged
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (x > brk(y)) continue; let t = 2; const g = H(Math.floor((x + H(y, 2, 9) * 11) / 6), y, 5); if (g > 0.82) t -= 1; if (y === y0 + 2) t += 1; if (y === y1 - 2) t -= 1; img.px(x, y, BK[cl(t, 0, 4)]); }
  // cable mouldings: a carved twist, notches on a slant, lit tops
  for (const [yy, lit] of [[y0, true], [y1 - 1, false]]) for (let x = x0 + 9; x <= x1; x++) { if (x > brk(yy) || x > brk(yy + 1)) continue; const ph = (x + (lit ? 0 : 1)) % 3; img.px(x, yy, ph === 2 ? BK[1] : lit ? (ph === 0 ? RB[2] : WD[3]) : WD[2]); img.px(x, yy + 1, ph === 1 ? BK[1] : lit ? WD[2] : (ph === 0 ? WD[3] : WD[1])); }
  // the volute at the whole end: a carved spiral boss
  for (let y = y0 - 1; y <= y1 + 1; y++) for (let x = x0 - 1; x <= x0 + 10; x++) { const dx = x + 0.5 - (x0 + 5), dy = y + 0.5 - (y0 + 6), d = Math.hypot(dx, dy); if (d > 6.4) continue; const a = Math.atan2(dy, dx), sp = (d - (a + Math.PI) / (2 * Math.PI) * 2.2) % 2.2, groove = sp < 0.7 && d > 1.2;
    const l = (dx * 0.6 - dy * 0.8) / 6.4; img.px(x, y, groove ? BK[0] : idx(WD, 2 + (l > 0.35 ? 2 : l > 0 ? 1 : l < -0.4 ? -1 : 0))); }
  // raised letters, the paint gone: bare wood tops lit, a shadow cut to the lower left. PATIENCE, the last letters lost with the end
  let lx = 13; for (const ch of 'PATIENCE') { const g = GLY[ch], gw = g[0].length; for (let j = 0; j < 7; j++) for (let i = 0; i < gw; i++) { if (g[j][i] !== '1') continue; const X = lx + i, Y = y0 + 3 + j; if (X > brk(Y) - 1) continue;
      const worn = H(X >> 1, Y >> 1, 21) > 0.86; img.px(X, Y, worn ? WD[2] : (j === 0 || g[j - 1][i] !== '1') ? RB[3] : (i === gw - 1 || g[j][i + 1] !== '1') ? WD[4] : WD[3]);
      if (!(g[j + 1] && g[j + 1][i] === '1') && X - 1 >= x0) img.px(X - 1, Y + 1, BK[0]); } lx += gw + 2; }
  // the split along the grain from the broken end, and the splinters
  for (let x = 50; x <= brk(10); x++) img.px(x, 10 + (x > 58 ? 1 : 0), BK[0]); img.px(brk(6) + 1, 6, RB[2]); img.px(brk(7) + 1, 7, RB[1]); img.px(brk(12) + 1, 12, RB[2]);
  // two spikes, square heads, rust bled down the board
  for (const sx of [10, 54]) { block(img, sx, 8, 3, 3, I, 2, { hi: 1 }); rustRun(img, sx, 11, 4, 2); }
  barnacles(img, 30, 14, 3, 6, { spread: 8, vspread: 1 }); barnacles(img, 43, 15, 2, 2, { spread: 4, vspread: 1 }); salt(img, 20, 12, 18, 3, 4, 0.2);
  wrack(img, brk(15) - 3, 16, 4, 4, { amp: 0.4 });
  return []; });

// ------------------------------------------------------------ sw_oilskins
// a tarred peg rail: an oiled smock hung by its neck loop, a black sou'wester by its tie, a pair of tarred sea boots by their pull loops
const oilskins = () => mk(58, 46, (img) => {
  tar(img, 1, 1, 56, 4, { seed: 9 }); for (const x of [3, 38]) bolt(img, x, 2, I, 2);
  const sheen = (x, y, n = 2) => { for (let j = 0; j < n; j++) over(img, x, y + j, BN[1]); };
  // the smock: hood bunched under the peg, sloping shoulders, sleeves hanging clear of the body, stiff creases, a flared uneven hem
  const sx = 11;
  for (let y = 4; y < 9; y++) { const hw = y < 6 ? 3 : 4; for (let x = sx - hw; x <= sx + hw; x++) img.px(x, y, RB[cl(1 + (x > sx + 1 ? 1 : 0) + (y === 4 ? 1 : 0) - ((x + y) % 4 === 0 ? 1 : 0), 0, 3)]); }
  for (let y = 8; y < 41; y++) { const v = (y - 8) / 32, sh = y < 12 ? 4 + (y - 8) * 1.1 : 7 + v * 1.4, hem = y > 37 ? ((Math.floor((sx * 7 + y) / 1) % 3) === 0 ? 0 : 0) : 0; void hem;
    const x0 = Math.round(sx - sh), x1 = Math.round(sx + sh);
    for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0 + 1), cr = Math.sin(u * Math.PI * 3.6 - 0.3 + (y > 30 ? (y - 30) * 0.06 : 0));
      if (y > 38 && ((x * 5) % 7) < (y - 38) * 2) continue;
      let t = 2 + (cr > 0.6 ? 1 : cr < -0.62 ? -1 : 0) + (u > 0.86 ? 1 : 0) - (u < 0.12 ? 1 : 0); if (y > 37) t -= 1; img.px(x, y, RB[cl(t, 0, 3)]); } }
  // sleeves: tubes from the shoulder, a dark seam where each meets the body, cuffs turned back
  for (let y = 11; y < 31; y++) { const v = (y - 11) / 20, lx = Math.round(sx - 9.5 - v * 1.6), rx = Math.round(sx + 7.5 + v * 1.6);
    for (let i = 0; i < 4; i++) { img.px(lx + i, y, RB[cl((i === 0 ? 0 : i === 3 ? 1 : 1) + (y > 28 ? 1 : 0), 0, 3)]); img.px(rx + i, y, RB[cl((i === 0 ? 1 : i === 3 ? 3 : 2) + (y > 28 ? 1 : 0), 0, 3)]); }
    img.px(lx + 4, y, RB[0]); img.px(rx - 1, y, RB[0]); }
  for (let i = 0; i < 5; i++) { img.px(Math.round(sx - 11.1) + i, 31, RB[1]); img.px(Math.round(sx + 9.1) + i, 31, RB[2]); }
  sheen(sx + 3, 15, 3); sheen(sx + 4, 24, 3); sheen(sx - 2, 20, 2); sheen(sx + 11, 14, 3); sheen(sx + 6, 34, 2);
  block(img, sx - 5, 25, 4, 5, BK, 1, { hi: 1 });                                                                          // a tarred patch
  twine(img, [[sx - 2, 5], [sx - 1, 2.5], [sx + 1, 2.5], [sx + 2, 5]], RG, 3);
  // the sou'wester, hung by its tie: a rounded crown, the broad back flap hanging down and away, a short front brim turned up
  { const sh = new Shape(58, 46), hx = 34;
    sh.ell(hx, 12.5, 4.2, 4, 1).rect(hx - 4, 12, 9, 3, 1);                                                                  // crown
    sh.poly([[hx - 4, 13], [hx - 7, 15], [hx - 9.5, 20], [hx - 8.5, 23], [hx - 6, 22], [hx - 4, 18], [hx - 1, 15.5]], 2);    // back flap
    sh.poly([[hx + 3, 14], [hx + 7, 13], [hx + 8, 14.5], [hx + 4, 16]], 3);                                                // front brim
    render(img, sh, { 1: { R: RB, b: 2, mode: 'cyl' }, 2: { R: RB, b: 2, mode: 'box', hi: 1, lf: 1, rt: 0 }, 3: { R: RB, b: 2, mode: 'box', hi: 1 } });
    for (let x = hx - 4; x <= hx + 4; x++) img.px(x, 15, RB[1]); for (let k = 0; k < 5; k++) img.px(hx - 5 - Math.round(k * 0.6), 17 + k, RB[1]);   // band and the flap's stitched seam
    sheen(hx + 2, 10, 2); twine(img, [[hx - 3, 13], [hx - 2, 5], [hx, 3], [hx + 2, 5], [hx + 3, 13]], RG, 2); }
  // the sea boots, a pair hung by their pull loops; the near one in front and lower, toes to the right
  const boot = (bx, by, d) => { const T = (t) => BK[cl(t - d, 0, 4)];
    for (let y = 3; y < 19; y++) for (let x = 0; x < 6; x++) img.px(bx + x, by + y, T(2 + (x === 5 ? 1 : x === 0 ? -1 : 0)));
    for (let y = 0; y < 4; y++) for (let x = -1; x < 7; x++) img.px(bx + x, by + y, WD[cl((y === 0 ? 3 : 2) + (x > 4 ? 1 : x < 0 ? -1 : 0) - d, 0, 5)]);              // the turned-down top
    for (let y = 19; y < 24; y++) for (let x = 0; x < 11; x++) { if (y < 21 && x > 6 + (y - 19) * 2) continue; if (y === 23 && x === 10) continue; img.px(bx + x, by + y, T(2 + (y === 19 || (x > 6 && y === 21) ? 1 : 0))); }
    for (let x = 0; x < 11; x++) img.px(bx + x, by + 23, WD[1]); for (let x = 0; x < 3; x++) img.px(bx + x, by + 22, WD[1]);
    if (!d) { for (let y = 6; y < 9; y++) img.px(bx + 4, by + y, CL[3]); for (let y = 12; y < 14; y++) img.px(bx + 4, by + y, CL[3]); img.px(bx + 8, by + 21, CL[3]); img.px(bx + 9, by + 22, CL[3]); } };
  boot(46, 6, 1); boot(41, 9, 0); twine(img, [[43, 9], [44, 5], [47, 3], [49, 6]], RG, 2);
  pegsAt(img, [11, 34, 46], 1);
  return []; });
function pegsAt(img, xs, y) { for (const px of xs) { block(img, px - 1, y, 3, 3, RB, 2, { hi: 1 }); img.px(px - 1, y + 2, RB[0]); } }

// ------------------------------------------------------------ sw_fish_string
// fish hung head-up through the gills on a withy rod, slung from an iron spike: three mackerel and a codling
// the fish are drawn pixel by pixel, head up, back to the left and the belly to the light: mackerel (barred blue back, silver flank) and a codling (mottled olive back, pale lateral line, chin barbel, square tail)
const MACK = ['..mS.', '.meSw', '.mmSw', '.mgSw', '.gSSw', '.BBSw', '.mBSw', 'fmmSw', 'fBBSs', '.mBSs', '.mmSs', '.BBS.', '.mBs.', '..ms.', '..ms.', '..g..', '.g.g.', '.g.g.'];
const COD = ['...Rb..', '..RRbw.', '..Rebwc', '.rRRbw.', '.rRRbww', '.ggRlbw', '.rgglbw', 'frKRlbw', 'frKRlbw', '.rRRlbw', '.rRKlbw', 'frRKlbw', 'frRRlb.', '.KrRlb.', '.KrRlb.', 'frRRl..', '.rRRb..', '..rRb..', '..rRb..', '..rRb..', '..rR...', '..gg...', '.gRRg..', '.gRRg..', '.g..g..'];
const FISHC = { m: MS[1], B: ST[1], S: ST[5], s: ST[4], w: ST[6], g: ST[2], f: ST[3], e: OL };
const CODC = { r: RB[1], R: RB[2], K: RB[0], l: BN[3], b: BN[2], w: ST[6], c: RB[2], g: RB[0], f: RB[1], e: OL };
const fishAt = (img, x, y, rows, C) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.') img.px(x + i, y + j, C[ch]); }));
const fishString = () => mk(26, 40, (img) => {
  block(img, 11, 1, 4, 4, I, 2, { hi: 1 }); img.px(14, 2, I[5]);
  twine(img, [[12, 5], [8, 7], [3, 10]], RG, 2); twine(img, [[13, 5], [18, 7], [23, 10]], RG, 2);
  // a withy rod through the gills: three mackerel (40 cm, 18 px) and a codling (60 cm, 25 px) hanging head up under it
  fishAt(img, 0, 13, MACK, FISHC); fishAt(img, 15, 14, MACK, FISHC); fishAt(img, 20, 13, MACK, FISHC);
  fishAt(img, 7, 13, COD, CODC);
  pole(img, 1, 11, 25, 11, 2, RB, 2);
  for (const [x, y] of [[2, 13], [10, 13], [17, 14], [22, 13]]) { img.px(x, y - 1, RG[3]); img.px(x, y, RG[2]); }   // the withy through each gill
  return []; });

// ------------------------------------------------------------ sw_green_pennant
// an ash staff in an iron wall socket, the Wharf guard's forest-green swallow-tail lashed along it, hanging limp and wet; a pale anchor at the hoist
const greenPennant = () => mk(58, 62, (img) => {
  block(img, 1, 34, 5, 18, I, 2, { hi: 1 }); bolt(img, 2, 36, I, 3); bolt(img, 2, 48, I, 3);
  pole(img, 5, 49, 52, 6, 3, RB, 2, { grain: true }); // the staff
  for (const [x, y] of [[4, 45], [7, 40]]) { block(img, x, y, 5, 3, I, 2, { hi: 1 }); }                                              // the socket straps
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(51 + i, 2 + j, I[cl(3 + (i > 1 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0), 0, 5)]);   // the ferrule knob
  // the cloth: its hoist along the staff from s 0.52 to 0.9, hanging and narrowing to two wet tails
  const sx = (t) => 5 + 47 * t, sy = (t) => 49 - 43 * t, ta = 0.5, tb = 0.9, bot = 58;
  for (let y = 0; y < 62; y++) { const xl = sx(ta) + (y - sy(ta)) * 0.08, top = (x) => sy(ta) + (x - sx(ta)) * (sy(tb) - sy(ta)) / (sx(tb) - sx(ta)) + 2, xr0 = sx(tb);
    const v = clamp01((y - sy(tb)) / (bot - sy(tb))), xr = xr0 - (xr0 - (xl + 7)) * Math.pow(v, 0.8); if (y < sy(tb)) continue;
    for (let x = Math.round(xl); x <= Math.round(xr); x++) { if (y < top(x)) continue; const u = (x - xl) / Math.max(1, xr - xl), fold = Math.sin(u * Math.PI * 3.3 - y / 10 + 0.4);
      const fork = y > bot - 7 && u > 0.36 && u < 0.62 - (y - bot + 7) * 0.02; if (fork) continue; if (y > bot - 7 && (u < 0.0 || u > 1)) continue; if (y > bot - 2 + (u > 0.5 ? 1 : 0)) continue;
      let t = 2 + (fold > 0.55 ? 1 : fold < -0.55 ? -1 : 0) + (u > 0.9 ? 1 : 0); if (fold > 0.88 && y < 44) t = 4; img.px(x, y, GR[cl(t, 0, 4)]); } }
  // a pale anchor painted at the hoist, half worn
  const ax = 27, ay = 30; for (let j = 0; j < 9; j++) img.px(ax, ay + j, RB[3]); for (let i = -2; i <= 2; i++) img.px(ax + i, ay + 1, RB[3]); img.px(ax, ay - 1, RB[2]); img.px(ax - 1, ay - 1, RB[2]); img.px(ax + 1, ay - 1, RB[2]);
  for (const [i, j] of [[-3, 6], [-3, 7], [-2, 8], [-1, 9], [1, 9], [2, 8], [3, 7], [3, 6]]) img.px(ax + i, ay + j, RB[2]); img.px(ax + 1, ay + 4, GR[2]); img.px(ax, ay + 5, GR[3]);
  // lashings round the staff at the hoist's ends
  for (const t of [ta + 0.03, tb - 0.02]) { const X = Math.round(sx(t)), Y = Math.round(sy(t)); for (let k = 0; k < 3; k++) { img.px(X - 1 + k, Y - 1 + k, RG[3]); img.px(X + k, Y - 1 + k, RG[2]); } }
  return []; });
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// ------------------------------------------------------------ sw_cleat_hank
// a halyard comes down from a lead block, is belayed on a cast-iron horn cleat on an oak pad in figure-eights, and its coil hangs over the cleat
const cleatHank = () => mk(30, 44, (img) => {
  tar(img, 8, 15, 12, 20, { vert: true, seed: 3 }); for (let i = 8; i < 20; i++) img.px(i, 15, i > 14 ? CL[3] : BK[3]); bolt(img, 9, 17, I, 2); bolt(img, 17, 17, I, 2); bolt(img, 9, 32, I, 2);
  // the cleat: two horns on a waist, iron, lit on top
  for (let x = 3; x <= 24; x++) { const horn = x < 9 || x > 18, th = horn ? (x < 6 || x > 21 ? 1 : 2) : 3; for (let j = 0; j < th; j++) img.px(x, 24 + (horn && th === 1 ? 1 : 0) + j, I[cl((j === 0 ? 4 : 2) + (x > 18 && j > 0 ? 1 : 0), 0, 5)]); }
  for (let y = 27; y < 30; y++) for (let x = 11; x <= 16; x++) img.px(x, y, I[x === 16 ? 3 : x === 11 ? 1 : 2]);
  // the figure-eights over the horns
  rope(img, [[17, 22], [14, 25], [10, 28]], { w: 2, R: RG, b: 3 }); rope(img, [[9, 22], [13, 25], [17, 28]], { w: 2, R: RG, b: 2 }); rope(img, [[19, 22.5], [16.5, 25.5], [14, 28]], { w: 2, R: RG, b: 3 });
  // the line's coil, stowed over the cleat: seven turns side by side in a wide flat hank, open in the middle, its neck bound with the last turns
  const loop = (w, hgt, dx, b) => { const cx = 14 + dx, top = 30, pts = []; for (let k = 0; k <= 28; k++) { const a = Math.PI / 2 + (k / 28) * Math.PI * 2, pinch = k < 3 || k > 25 ? 0.35 : 1; pts.push([cx + Math.cos(a) * w / 2 * pinch, top + hgt / 2 - Math.sin(a) * hgt / 2]); } rope(img, pts, { w: 2, R: RG, b }); };
  [[26, 13, -0.4, 1], [24, 12.5, 0.4, 2], [22, 12, 0, 2], [20, 11.5, -0.3, 3], [18, 11, 0.3, 2], [16, 10.5, 0, 3], [14, 10, 0.2, 2]].forEach(([w, h, dx, b]) => loop(w, h, dx, b));
  for (let y = 28; y < 33; y++) for (let x = 10; x <= 18; x++) { const t = (y + (x >> 1)) % 2 ? 2 : 3; img.px(x, y, RG[x > 16 ? t + 1 : x < 12 ? t - 1 : t]); }
  for (let x = 10; x <= 18; x++) img.px(x, 33, RG[1]);
  return []; });

// ------------------------------------------------------------ sw_tide_board
// a painted board under a little gable drip-cap: a row of moon phases, ruled columns of worn figures (illegible), a wave mark; salt and damp
const tideBoard = () => mk(34, 44, (img) => {
  // the cap: two short boards meeting in a low gable, tarred, sheen on the lit slope
  for (let x = 1; x <= 32; x++) { const yt = 1 + Math.round(Math.abs(x - 16.5) * 0.28); for (let j = 0; j < 3; j++) img.px(x, yt + j, BK[cl((j === 0 ? (x > 16 ? 4 : 3) : j === 2 ? 1 : 2), 0, 4)]); if (x > 17 && x % 5) img.px(x, yt, CL[3]); }
  // the board: painted dark umber, framed in tarred battens
  for (let y = 7; y < 42; y++) for (let x = 3; x <= 30; x++) { const fr = x < 5 || x > 28 || y < 9 || y > 39; let c = fr ? BK[(x > 28 ? 3 : x < 5 ? 1 : y < 9 ? 3 : 1)] : WD[(H(x >> 2, y >> 3, 3) > 0.8 ? 0 : 1)]; img.px(x, y, c); }
  // moon phases: new, crescent, half, gibbous, full (4 x 4 discs)
  [0, 1, 2, 3, 4].forEach((ph, k) => { const cx = 7 + k * 5; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if ((i === 0 || i === 3) && (j === 0 || j === 3)) continue; const lit = ph === 0 ? false : ph === 4 ? true : ph === 2 ? i >= 2 : ph === 1 ? i === 3 || (i === 2 && j > 0 && j < 3) : i >= 1; img.px(cx + i, 11 + j, lit ? BN[2] : WD[2]); } });
  for (let x = 6; x <= 27; x++) img.px(x, 16, RB[1]);
  // rows of worn figures (hours and fathoms), illegible: little 3 x 4 numerals, some lost to the damp, a ruled line under the heading
  const NUM = [['111', '1.1', '1.1', '111'], ['.1.', '11.', '.1.', '111'], ['11.', '..1', '.1.', '111'], ['111', '.11', '..1', '111'], ['1.1', '111', '..1', '..1'], ['111', '1..', '..1', '11.'], ['111', '..1', '.1.', '.1.']];
  for (let r = 0; r < 4; r++) { const y = 18 + r * 5; for (const [x0, n] of [[6, 2], [14, 1], [19, 2]]) for (let g = 0; g < n; g++) { const k = Math.floor(H(r, g + x0, 7) * NUM.length), lost = H(r, g + x0, 8) > 0.8, G = NUM[k], X = x0 + g * 4;
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) if (G[j][i] === '1' && !(lost && j > 1) && H(X + i >> 1, y + j, 13) > 0.18) img.px(X + i, y + j, j === 0 ? RB[2] : RB[1]); } }
  // the wave mark under the table
  for (let x = 7; x <= 26; x++) img.px(x, 39 - (Math.floor(x / 3) % 2), GR[2]);
  // damp: the lower third darkened, salt blooming
  shade(img, 5, 32, 24, 8, 1, (x, y) => H(x >> 2, 0, 9) > 0.3 || y > 35); salt(img, 6, 33, 20, 6, 8, 0.22);
  // the nails through the cap
  bolt(img, 8, 9, I, 2); bolt(img, 24, 9, I, 2); rustRun(img, 24, 11, 4, 1);
  return []; });

// ------------------------------------------------------------ sw_rope_fender
// a coach-whipped rope fender on a short chain from a ringbolt: chevron rows of hitching, rounded across, rubbed pale where hulls ground it
const ropeFender = () => mk(20, 50, (img) => {
  block(img, 5, 1, 9, 5, I, 2, { hi: 1 }); bolt(img, 6, 2, I, 3); bolt(img, 11, 2, I, 3); ring(img, 9.5, 7.5, 0.8, 2.3, I, 3);
  chain(img, 9.5, 9, 20, { s: 5, sp: 3.5, ph: 1 });
  rope(img, [[7, 23], [7.5, 19.5], [9.5, 18.5], [11.5, 19.5], [12, 23]], { w: 2, R: RG, b: 2 });       // the becket through the last link
  const cx = 9.5, y0 = 22, y1 = 44;
  for (let y = y0; y <= y1; y++) { const e = Math.min(y - y0, y1 - y), hw = e === 0 ? 3 : e === 1 ? 4.5 : 5.5, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw) - 1;
    for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0 + 1), groove = (Math.abs(x + 0.5 - cx) * 1.0 + y) % 3 < 1; let t = 2 + (u > 0.72 ? 1 : u < 0.22 ? -1 : 0) + (e === 0 ? 1 : 0) - (y > y1 - 2 ? 1 : 0); if (groove) t -= 1;
      let c = RG[cl(t, 0, 4)]; if (u > 0.55 && y > 28 && y < 38 && !groove) c = RB[3]; img.px(x, y, c); } }
  shade(img, 3, y0, 14, 3, 1, (x, y) => (x + y) % 2 === 0 || y === y0); // a tarred crown
  // the core's tail out of the foot, frayed
  rope(img, [[9.5, 45], [9, 46.5]], { w: 2, R: RG, b: 2 }); fray(img, 9, 47, 0, 1, RG, 2);
  return []; });

export const ITEMS = [
  lift(item('sw_net_pegs', 'A tanned seine drying on three pegs in a tarred rail: gathered into a bunch under each peg, open mesh swags between, cork floats on the head-rope, lead sinkers on the foot, weed caught in it, a torn place', 'wall', netPegs), 36),
  lift(item('sw_ship_lantern', 'A bronze ship\'s lantern (vent cap, dome, glass globe in guard wires, fount) hung from a forged arm with a scroll brace on a wall plate; flame at ~80 (flames)', 'wall', shipLantern), 70),
  lift(item('sw_mooring_ring', 'A ringbolt plate spiked into the quay, a heavy iron ring slimed and barnacled below the tide mark, a parted hawser still hitched to it, weed', 'wall', mooringRing), 18),
  lift(item('sw_davit_block', 'A small iron davit turning in two collars on a tarred post: a strapped elm block at its eye, the fall belayed on an oak cleat, a hook on the other part', 'wall', davitBlock), 28),
  lift(item('sw_name_board', 'A wreck\'s carved bow name board, PATIENCE in raised letters worn to the wood, cable mouldings, a volute at one end and the other broken off along a split; two rusted spikes, barnacles, a weed strand', 'wall', nameBoard), 84),
  lift(item('sw_oilskins', 'Oilskins on a tarred peg rail: an oiled smock hung by its neck loop with stiff shining creases, a black sou\'wester by its tie, a pair of tarred sea boots by their pull loops', 'wall', oilskins), 38),
  lift(item('sw_fish_string', 'A string of fish through the gills on a withy rod, slung by a cord from an iron spike: three mackerel (18 px, 40 cm) with barred blue backs and a mottled codling (25 px, 60 cm)', 'wall', fishString), 36),
  lift(item('sw_green_pennant', 'The Wharf guard\'s forest-green swallow-tail lashed along an ash staff in an iron wall socket, hanging limp and wet, a pale anchor half worn off at the hoist', 'wall', greenPennant), 80),
  lift(item('sw_cleat_hank', 'A cast-iron horn cleat bolted to a tarred oak pad, a line made fast on it in figure-eights and the rest stowed over it in a wide flat coil', 'wall', cleatHank), 30),
  lift(item('sw_tide_board', 'A painted tide-table board under a little gable drip-cap: a row of moon phases, ruled columns of worn figures, a wave mark; damp and salt-bloomed at its foot', 'wall', tideBoard), 52),
  lift(item('sw_rope_fender', 'A coach-whipped rope fender on a short chain from a ringbolt, a tarred crown, rubbed pale where hulls ground it, its core\'s tail frayed', 'wall', ropeFender), 30),
];
