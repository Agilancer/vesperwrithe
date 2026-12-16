// The Drowned Wharf, FLOOR scenery (26 pieces, all at: 'floor', back layer; parts _scenery_a.._d.mjs, kit _scenery_kit.mjs).
// ROSTER (key, title, size w x h, what and why). Heights against Straker (64): 1 m is about 37 px.
//  a  sf_iron_bitts      cast-iron twin bollard        46 x 27  a pair of cast bitts on an oak sill, rope polish on the necks, a level tide line, barnacles
//  a  sf_oak_bollard     oak bollard with a rope wrap  32 x 32  a squat oak mooring post, bleached cap, tarred below, three round turns and the standing part run off
//  a  sf_hawser_coil     hawser coil                   41 x 15  four layers of laid hemp hawser faked down flat, its spliced eye and thimble over the top
//  a  sf_anchor          stocked anchor                48 x 59  an oak-stocked iron anchor, its crown and lower arms bedded in a silt mound, arrowhead palms, weed
//  a  sf_grapnel         grapnel and its line          45 x 25  a four-armed grapnel standing on its arms, its line coiled beside it
//  a  sf_crab_pots       crab pots                     50 x 36  netted creels on oak runners, two side-on stacked and one end-on, eyes, weights, a cork float
//  a  sf_eel_trap        eel trap of slats             63 x 21  a long tapering trap of bleached slats on iron hoops, lying on its belly, its tail bunged, wrack on it
//  b  sf_fish_swills     swills of herring and eels    50 x 21  two oak-spelk swills (wide-strip baskets), one heaped with herring, one with eels over the rim
//  b  sf_herring_barrel  open salt-herring barrel      25 x 35  a herring cask on hazel hoops, salt heaped over the brim, a wooden scoop, brine and salt bloom
//  b  sf_sea_chest       sea chest, open               38 x 28  a tarred sailor's chest stood open, canted sides, the ship painted inside its lid, a lanyard, beckets
//  b  sf_ballast_barrow  ballast hand-barrow           70 x 22  a stretcher barrow of deal on an ash pole, heaped with river shingle for a barge's ballast
//  b  sf_boathooks       boat-hook and gaff            70 x 58  a boat-hook and a gaff resting in a forked crutch post, a heaving line on its peg, butts on the ground
//  b  sf_harpoon_rack    harpoons in a rack            32 x 85  three harpoons stood points UP in a notched rack over the tub their line is coiled in
//  c  sf_tar_kettle      tar kettle over a fire        37 x 41  an iron tar pot on a trivet over a driftwood fire (flame at ~8 over the floor), tar drips, a mop
//  c  sf_caulk_bench     caulker's bench               57 x 30  a low oak bench (seat 24) with a rack of caulking irons, a long-headed mallet, oakum
//  c  sf_rope_jack       rope-maker's hook wheel       65 x 53  a ropewalk's spinning wheel in its frame with a crank, the band to three whirl hooks, yarn
//  c  sf_gut_table       gutting table                 66 x 44  a trestle table at belt height (top 36), a split cod, a knife, herring heads, a gut tub underneath
//  c  sf_salt_sacks      salt sacks                    46 x 30  jute sacks of salt: one stood open with a scoop in it, two lying tied, one split and running salt
//  c  sf_sunk_cart       mud-sunk cart                 72 x 45  a hand cart tipped back and sunk to its hub in black silt, its shaft in the air, a tide line on it
//  c  sf_oar_rack        oars and sculls in a rack     40 x 109 a tarred rack of oars (103) and sculls, squared blades tipped in tar, one stood handle-up
//  d  sf_rudder          barge rudder and tiller       55 x 84  a barge's rudder leant up: oak blade tarred below, iron straps and pintles, its tiller raked up, copper heel
//  d  sf_cork_floats     a seine heaped with its floats 47 x 14 a tanned net heaped in two lumps, its cork line across it, lead sinkers, a keg float
//  d  sf_guard_lantern   guard's lantern post          28 x 94  a tarred spar with a caged ship's lantern on a bracket (flame at ~76), forest-green rag
//  d  sf_cask_buoy       cask buoy on chocks           37 x 27  a hooped cask buoy hauled out on chocks, half tar, half lime, fouled below its line, chain
//  d  sf_net_horse       net-mending horse             56 x 42  a pole on two sawbucks with a tanned net thrown over it, a hole being mended, the slack heaped
//  d  sf_quay_pump       quay pump and its trough      50 x 58  a bored oak pump-stock bound in iron, lever raised, a spout over a stone trough, a tin cup on a chain
// Light: the moon, upper right. Outline: night-water ink (ENV.water[0]).
import { mk, item, Shape, render, box, cyl, cylH, flat, beam, post, sheen, rope, whip, limb, arcBar, strap, bolt, rustRun, rustBloom, barnacle, barnacles, tide,
  weed, salt, tarDrip, silt, siltBed, mesh, ROPE, TARL, BLE, lay, up, dn, idx, cylTone, H, cl, lerp, tp, BK, WD, IR, EA, LF, GR, WT, MS, CD, ST, DP, RU, RG, RB, BN, FS, DT, GB } from './_scenery_kit.mjs';


// ---------------------------------------------------------------- 1 cast-iron twin bollard (bitts)
const ironBitts = () => mk(46, 27, (img) => {
  beam(img, 1, 23, 44, 4, BK, 2, { wet: true, seed: 3 });                                        // the tarred oak sill it is bolted to
  for (const x of [1, 43]) for (let j = 24; j < 27; j++) { img.px(x, j, BK[j === 25 ? 1 : 2]); img.px(x + 1, j, BK[3]); }   // end grain
  const sh = new Shape(46, 27); sh.rect(3, 20, 40, 3, 1);
  const prof = [[1, 4], [2, 6], [4, 6.5], [5, 5], [6, 4.5], [11, 4.5], [12, 5], [19, 5.5], [20, 7]];
  sh.turn(13, prof, 2); sh.turn(32, prof, 3);
  render(img, sh, { 1: box(IR, 2, { hi: 2 }), 2: cyl(IR, 2), 3: cyl(IR, 2) });
  for (const cx of [13, 32]) {
    // rope polish: the necks worn to bright iron in a band, scored by the hawsers
    for (let y = 6; y <= 11; y++) for (let x = cx - 4; x < cx + 4; x++) { if (!img.a(x, y)) continue; const u = (x - cx + 4) / 8; if (u > 0.25 && u < 0.9) img.px(x, y, up(img.get(x, y), (y === 8 || y === 10) && u > 0.4 ? 2 : 1)); }
    for (let x = cx - 3; x < cx + 3; x++) img.px(x, 6, IR[1]);                                    // the shadow under the lip
    rustRun(img, cx - 3, 7, 9, 1, cx); rustRun(img, cx + 1, 13, 6, 1, cx + 3); rustBloom(img, cx - 5, 12, 10, 8, 0.28, cx);
    for (let x = cx - 5; x <= cx + 5; x++) if (H(x, cx, 5) > 0.55) img.px(x, 4, RU[1]);          // rust under the head's lip
  }
  for (const x of [5, 22, 40]) { img.px(x, 20, IR[4]); img.px(x + 1, 20, IR[3]); img.px(x, 21, IR[1]); img.px(x + 1, 21, IR[1]); }   // bolt heads
  tide(img, 0, 45, 16, 26, 7, 0.5);                                                                  // the river stood here: a level line, slime under it
  for (const cx of [13, 32]) { barnacle(img, cx - 6, 18); barnacle(img, cx - 3, 18, 1); barnacle(img, cx + 3, 17); } barnacle(img, 22, 19, 1);
});

// ---------------------------------------------------------------- 2 oak bollard with a rope wrap
const oakBollard = () => mk(38, 32, (img) => {
  const x = 8, w = 13;
  post(img, x, 5, w, 27, BK, 2, { seed: 4 });                                                         // tarred oak
  for (const [y, l] of [[21, 4], [27, 2]]) for (let j = 0; j < l; j++) img.px(x + w - 4, y + j, CD[j === 0 || j === l - 1 ? 3 : 4]);   // a wet glint down the lit side
  const sh = new Shape(38, 32); sh.turn(x + w / 2, [[1, 3.5], [2, 5.5], [3, 6.5], [5, 6.5]], 1); render(img, sh, { 1: cyl(BLE, 1) });   // the bleached, rounded top
  for (let i = 0; i < w; i++) { img.px(x + i, 6, idx(IR, 2 + cylTone((i + 0.5) / w))); img.px(x + i, 7, idx(IR, 1 + cylTone((i + 0.5) / w))); }   // an iron band
  rustRun(img, x + 3, 7, 1, 1, 3);
  // the rope-worn waist: the tar worn through to bare oak, scored round
  for (let y = 9; y <= 10; y++) { img.px(x, y, 0); img.px(x + w - 1, y, 0); for (let i = 1; i < w - 1; i++) img.px(x + i, y, idx(BLE, 1 + Math.round(cylTone((i + 0.5) / w)) + (y === 9 ? 1 : -1))); }
  // three round turns, sloping a pixel across the post and bulging past its sides
  for (let k = 0; k < 3; k++) { const y = 11 + k * 3; rope(img, [[x - 1, y + 1.4], [x + w, y + 0.4]], ROPE, 2, 3); }
  // the end tucked under the top turn and hanging down the front, whipped
  rope(img, [[x + 4, 12], [x + 4.5, 16], [x + 4, 21]], ROPE, 2, 2, { curve: true }); whip(img, x + 3, 21, 2, true, 2);
  // the standing part leaves the lowest turn on the right, drops to the floor and lies along it to a whipped end
  rope(img, [[x + w - 1, 18], [x + w + 3, 21], [x + w + 5, 26], [x + w + 8, 30], [x + w + 15, 30]], ROPE, 2, 3, { curve: true }); whip(img, x + w + 14, 29, 3, false, 2);
  tide(img, x, x + w - 1, 24, 31, 5, 0.4); barnacles(img, x + 1, 25, w - 2, 5, 5, 6); barnacle(img, x + 1, 28);
});

// ---------------------------------------------------------------- 3 hawser coil
const hawserCoil = () => mk(46, 15, (img) => {
  const cx = 21, foot = 14, rw = 3;
  for (let L = 0; L < 4; L++) { const y0 = foot - rw * (L + 1) + 1, r = 19.5 - (L === 3 ? 2 : 0) - (L % 2) * 0.5, ox = cx + (L % 2 ? 1 : 0) - (L === 3 ? 1 : 0);
    for (let x = Math.floor(ox - r); x <= Math.ceil(ox + r); x++) { const u = (x + 0.5 - ox) / r; if (Math.abs(u) >= 1) continue; const s = r * Math.asin(u) + L * 2, edge = Math.abs(u) > 0.94;
      for (let c = 0; c < rw; c++) { if (edge && c !== 1) continue; let t = 2 + lay(s, c); if (u < -0.7) t -= 1; else if (u > 0.3 && u < 0.72 && c === 0) t += 1; img.px(x, y0 + c, idx(ROPE, t)); } } }
  // the end comes over the top and its spliced eye hangs down the front round an iron thimble
  rope(img, [[26, 2], [29, 1.5], [31, 4]], ROPE, 2, 3, { curve: true });
  for (let k = 0; k < 3; k++) for (let c = 0; c < 4; c++) img.px(30 + c, 5 + k, idx(ROPE, 2 + lay(k * 1.4, c, 4)));             // the splice, fat with tucks
  const eye = []; for (let a = 0; a <= 24; a++) { const A = -Math.PI / 2 + (a / 24) * Math.PI * 2, rx = 3.4, ry = 3.6; eye.push([31.5 + Math.cos(A) * rx * (A > 0 && A < Math.PI ? 1 : 0.75), 11 + Math.sin(A) * ry]); }
  rope(img, eye, ROPE, 2, 2);
  for (const [X, Y, t] of [[30, 9, 4], [31, 9, 4], [32, 9, 5], [33, 9, 4], [29, 10, 2], [34, 10, 4], [29, 11, 2], [34, 11, 3], [30, 12, 2], [33, 12, 3], [31, 13, 2], [32, 13, 2]]) img.px(X, Y, IR[t]);
});

// ---------------------------------------------------------------- 4 stocked anchor, stood on its crown against the wall
const anchor = () => mk(48, 60, (img) => {
  const ox = 23.5, oy = 59, th = 0.05, c = Math.cos(th), s = Math.sin(th), T = (lx, ly) => [ox + lx * c - ly * s, oy + lx * s + ly * c];
  const L = (a, b2, w0, w1, R, bb, o) => { const [x0, y0] = T(...a), [x1, y1] = T(...b2); limb(img, x0, y0, x1, y1, w0, w1, R, bb, o); };
  // the ring through the shank's eye
  { const [rx, ry] = T(0, -51); arcBar(img, rx, ry, 4.6, -Math.PI, Math.PI, 2.2, 2.2, IR, 2); }
  L([0, -6], [0, -46], 5.5, 4, IR, 2); L([0, -46], [0, -45], 6, 6, IR, 2);                      // the shank and its eye
  // the arms and palms
  const ar = (a, r) => T(Math.cos(a) * r, -30 + Math.sin(a) * r), D = Math.PI / 180;
  for (const sg of [1, -1]) { const A = (d) => (sg > 0 ? d : 180 - d) * D;
    for (let k = 0; k < 10; k++) { const a0 = 90 - (90 - 24) * (k / 10), a1 = 90 - (90 - 24) * ((k + 1) / 10), [x0, y0] = ar(A(a0), 26), [x1, y1] = ar(A(a1), 26); limb(img, x0, y0, x1, y1, lerp(5.5, 3.2, k / 10), lerp(5.5, 3.2, (k + 1) / 10), IR, 2); }
    const sh = new Shape(48, 60); sh.poly([ar(A(16), 26.5), ar(A(37), 32.5), ar(A(43), 27.5), ar(A(45), 26), ar(A(43), 24.5), ar(A(37), 19.5)], 1);
    render(img, sh, { 1: flat(IR, 2, { tone: (px, py) => { const [cx0, cy0] = ar(A(33), 26); const d = (px - cx0) * 0.6 - (py - cy0) * 0.8; return d > 2.5 ? 1 : d < -2.5 ? -1 : 0; } }) });
    for (let k = 0; k < 6; k++) { const [x, y] = ar(A(lerp(20, 40, k / 6)), 26); img.px(Math.round(x), Math.round(y), IR[sg > 0 ? 3 : 1]); } }
  const [kx, ky] = T(0, -4); limb(img, kx - 1, ky, kx + 1, ky, 7, 7, IR, 2);                       // the crown
  // the oak stock, foreshortened (the anchor stands turned to us), thick at the middle, hooped
  for (let i = -15; i <= 15; i++) { const hw = 3 - Math.abs(i) / 15 * 1.3; for (let j = -Math.round(hw); j < Math.round(hw); j++) { const [x, y] = T(i, -42 + j); let t = 2 + (j === -Math.round(hw) ? 2 : j === Math.round(hw) - 1 ? -1 : 0); if (H(i >> 2, j, 7) > 0.8 && j > -Math.round(hw)) t -= 1; if (i === 15) t += 1; if (i === -15) t -= 1; tp(img, Math.round(x), Math.round(y), WD, t); } }
  for (const i of [-12, -5, 4, 11]) for (let j = -3; j < 3; j++) { const [x, y] = T(i, -42 + j); const hw = 3 - Math.abs(i) / 15 * 1.3; if (j < -Math.round(hw) || j >= Math.round(hw)) continue; tp(img, Math.round(x), Math.round(y), IR, j === -Math.round(hw) ? 4 : 2); }
  { const [x, y] = T(0, -44); img.px(Math.round(x) - 1, Math.round(y), IR[4]); img.px(Math.round(x), Math.round(y), IR[3]); }
  // the river's marks: rust, mud on the palms and crown, barnacles, a weed strand off the left palm
  rustBloom(img, 0, 6, 48, 52, 0.13, 4); rustRun(img, 23, 22, 10, 1, 2); rustRun(img, 25, 30, 7, 1, 5);
  silt(img, 0, 36, 48, 24, 0.55, 3);
  { const [x, y] = T(0, -9); barnacle(img, Math.round(x) - 2, Math.round(y)); barnacle(img, Math.round(x) + 1, Math.round(y) + 3, 1); }
  { const [x, y] = T(-22, -12); weed(img, Math.round(x) - 1, Math.round(x) + 3, Math.round(y) + 2, 6, 3, false); }
  // the crown and the lower arms bedded in a mound of black river silt: it stands because the mud holds it
  siltBed(img, 6, 59, 37, 8, 4);
  for (const [x, y] of [[13, 55], [30, 54], [36, 56]]) { img.px(x, y, EA[1]); img.px(x + 1, y, EA[1]); }                       // wet hollows where the mud settled
});

// ---------------------------------------------------------------- 5 grapnel standing on its arms, its line coiled
const qbar = (img, P0, P1, P2, w0, w1, R, b, n = 8) => { const q = (t) => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
  for (let k = 0; k < n; k++) { const [x0, y0] = q(k / n), [x1, y1] = q((k + 1) / n); limb(img, x0, y0, x1, y1, lerp(w0, w1, k / n), lerp(w0, w1, (k + 1) / n), R, b); } };
const grapnel = () => mk(46, 25, (img) => {
  // the line: bent to the ring with a round turn, down to the floor and coiled on it
  rope(img, [[16, 4], [21, 6], [25, 12], [27, 18], [29, 22]], ROPE, 2, 2, { curve: true });
  for (let L = 0; L < 3; L++) { const y0 = 23 - L * 2, r = 7.5 - L * 0.7, ox = 36.5 + (L % 2 ? -0.5 : 0);
    for (let x = Math.floor(ox - r); x <= Math.ceil(ox + r); x++) { const u = (x + 0.5 - ox) / r; if (Math.abs(u) >= 1) continue; const e = Math.abs(u) > 0.9;
      for (let c = 0; c < 2; c++) { if (e && c === 0) continue; let t = 2 + lay(r * Math.asin(u) + L, c, 2) - (u < -0.7 ? 1 : 0); img.px(x, y0 + c, idx(ROPE, t)); } } }
  arcBar(img, 13.5, 4, 2.9, -Math.PI, Math.PI, 1.8, 1.8, IR, 2);                                   // the ring
  limb(img, 13.5, 6.5, 13.5, 15, 3, 3.6, IR, 2);                                                     // the shank
  qbar(img, [12.5, 14.5], [5, 13.5], [2.5, 23], 3.4, 2.2, IR, 2); limb(img, 2.5, 23, 1.5, 20.5, 2, 1.2, IR, 2);     // the left arm, its bill
  qbar(img, [14.5, 14.5], [22, 13.5], [24.5, 23], 3.4, 2.2, IR, 2); limb(img, 24.5, 23, 25.5, 20.5, 2, 1.2, IR, 3); // the right arm
  limb(img, 13.5, 16, 15, 23, 3.4, 2.4, IR, 3);                                                      // the near arm, coming at us
  limb(img, 12.5, 15, 14.5, 15, 4.6, 4.6, IR, 2);                                                    // the crown
  for (const [x, y] of [[15, 3], [15, 5]]) img.px(x, y, ROPE[3]);                                     // the turn on the ring
  rustBloom(img, 1, 6, 26, 18, 0.18, 9); silt(img, 1, 20, 26, 5, 0.5, 2);
});

// ---------------------------------------------------------------- 6 crab pots
function potSide(img, x, yb, w, h, seed) {
  // oak base runner, the netted body on three hoops, a soft eye in the middle panel, a stone weight seen through the mesh
  beam(img, x, yb - 2, w, 3, WD, 2, { seed });
  const top = yb - 2 - h, inside = (px, py) => px > x && px < x + w - 1 && py > top && py < yb - 2 && !((px === x + 1 || px === x + w - 2) && py === top + 1);
  for (let py = top + 1; py < yb - 2; py++) for (let px = x + 1; px < x + w - 1; px++) if (inside(px, py)) img.px(px, py, (py > yb - 7 ? BK[1] : DP[0]));
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if (!(j === 0 && (i === 0 || i === 7))) img.px(x + Math.round(w / 2) - 6 + i, yb - 3 - j, idx(ST, 2 + (j === 2 ? 1 : 0) + (i > 4 ? 1 : 0) - (j === 0 ? 1 : 0)));   // the stone
  mesh(img, inside, x, top, x + w, yb - 3, RB, 2, { p: 4 });
  // the eye: a ring of rope in the middle panel, the funnel dark within
  const ex = x + Math.round(w / 2), ey = top + Math.round(h * 0.45);
  for (let a = 0; a < 48; a++) { const A = (a / 48) * Math.PI * 2, X = Math.round(ex + Math.cos(A) * 3.5), Y = Math.round(ey + Math.sin(A) * 3); img.px(X, Y, idx(RB, 2 + (Math.sin(A) < -0.2 ? 1 : 0) + (Math.cos(A) > 0.4 ? 1 : 0) - (Math.sin(A) > 0.5 ? 1 : 0))); }
  for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) < 3) img.px(ex + i, ey + j, DP[0]);
  // the hoops (edge-on: three bent sticks) and the top stringer
  for (const hx of [x, x + Math.round(w / 2) - 1 + (w % 2 ? 0 : 0) - 6, x + w - 2]) for (let py = top + 1; py < yb - 2; py++) { img.px(hx, py, WD[2]); img.px(hx + 1, py, WD[3]); }
  for (let px = x; px < x + w; px++) { img.px(px, top, WD[px === x ? 3 : 4]); img.px(px, top + 1, WD[2]); }
  sheen(img, x + 2, top, w - 4, seed);
}
const crabPots = () => mk(50, 36, (img) => {
  potSide(img, 1, 35, 28, 14, 3);
  // the end-on pot beside it: a D of bent oak on its base, netted, its end eye
  { const x = 32, yb = 35, w = 17, h = 16, cx = x + w / 2; beam(img, x, yb - 2, w, 3, WD, 2, { seed: 9 });
    const ins = (px, py) => { const u = (px + 0.5 - cx) / (w / 2 - 1.5), v = (py + 0.5 - (yb - 3)) / (h - 2); return py < yb - 2 && u * u + v * v < 1; };
    for (let py = yb - 2 - h; py < yb - 2; py++) for (let px = x; px < x + w; px++) if (ins(px, py)) img.px(px, py, py > yb - 7 ? BK[1] : DP[0]);
    mesh(img, ins, x, yb - 2 - h, x + w, yb - 3, RB, 2, { p: 4 });
    for (let a = 0; a <= 64; a++) { const A = Math.PI + (a / 64) * Math.PI, X = Math.round(cx - 0.5 + Math.cos(A) * (w / 2 - 1)), Y = Math.round(yb - 3 + Math.sin(A) * (h - 1)); img.px(X, Y, WD[Math.cos(A) > 0.2 ? 4 : Math.cos(A) < -0.5 ? 2 : 3]); img.px(X + (Math.cos(A) < 0 ? 1 : -1), Y + 1, WD[2]); }
    const ex = Math.round(cx), ey = yb - 10; for (let a = 0; a < 40; a++) { const A = (a / 40) * Math.PI * 2; img.px(Math.round(ex + Math.cos(A) * 3), Math.round(ey + Math.sin(A) * 2.6), idx(RB, 2 + (Math.sin(A) < -0.3 ? 1 : 0))); }
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) img.px(ex + i, ey + j, DP[0]); }
  potSide(img, 5, 19, 26, 13, 6);                                                                     // the upper pot, sat on the lower
  // a rope becket on the upper pot, its cork float tied on beside; weed caught low in the mesh
  rope(img, [[13, 4], [14, 1.5], [17, 1], [19, 4]], ROPE, 2, 2, { curve: true });
  rope(img, [[22, 4], [24, 2.5]], ROPE, 2, 1);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) if (!((i === 0 || i === 5) && (j === 0 || j === 3))) img.px(24 + i, j, idx(DT, 3 + (i > 3 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0) - (i === 0 ? 1 : 0)));
  weed(img, 3, 9, 33, 2, 2, false);
});

// ---------------------------------------------------------------- 7 eel trap of slats
const eelTrap = () => mk(64, 21, (img) => {
  const x0 = 2, len = 50, foot = 20, r = (x) => lerp(9, 3.6, Math.pow(cl((x - x0) / len, 0, 1), 0.9)), yc = (x) => foot - 0.5 - r(x), N = 5;
  for (let x = x0; x < x0 + len; x++) { const R0 = r(x), C = yc(x);
    for (let y = Math.floor(C - R0); y <= Math.ceil(C + R0); y++) { const v = (y + 0.5 - C) / R0; if (Math.abs(v) > 1) continue; const ph = Math.asin(v), k = (ph + Math.PI / 2) / (Math.PI / N) + 0.35, p = k - Math.floor(k);
      if (p > 0.66 && Math.abs(v) < 0.93) { img.px(x, y, v < 0.1 ? DP[0] : BK[1]); continue; }       // a gap: dark inside, the far slats dimly below
      let t = 2 + (v < -0.6 ? 2 : v < -0.1 ? 1 : v < 0.5 ? 0 : -1) + (p < 0.2 ? 1 : 0); if (H((x + Math.floor(k) * 9) >> 3, Math.floor(k), 6) > 0.93) t -= 1; img.px(x, y, idx(BLE, t)); } }
  // iron hoops, the mouth ring the heaviest; each stands a pixel proud of the slats
  for (const [hx, hw] of [[x0, 3], [x0 + 15, 2], [x0 + 30, 2], [x0 + 42, 2]]) { const R0 = r(hx) + 0.8, C = yc(hx); for (let y = Math.floor(C - R0); y <= Math.ceil(C + R0); y++) { const v = (y + 0.5 - C) / R0; if (Math.abs(v) > 1) continue; for (let i = 0; i < hw; i++) img.px(hx + i, y, idx(IR, 2 + (v < -0.55 ? 2 : v < 0 ? 1 : v > 0.6 ? -1 : 0) + (i === hw - 1 ? 1 : i === 0 ? -1 : 0))); } }
  rustRun(img, x0 + 15, 8, 5, 1, 2); rustRun(img, x0 + 30, 10, 4, 1, 3);
  // the tail: slats gathered and lashed with tarred twine, an oak bung, a loop of cord to hang it by
  const tx = x0 + len; for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) img.px(tx + i, foot - 7 + j, idx(TARL, 2 + lay(i, j % 3, 3) * 0 + ((i + j) % 2 === 0 ? 1 : -0) + (j === 0 ? 1 : j === 6 ? -1 : 0)));
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) img.px(tx + 5 + i, foot - 6 + j, idx(WD, 3 + (j === 0 ? 1 : 0) + (i === 3 ? 1 : 0) - (j === 4 ? 1 : 0) - (i === 0 ? 1 : 0)));
  rope(img, [[tx + 8, foot - 5], [tx + 11, foot - 8], [tx + 9, foot - 11], [tx + 6, foot - 9], [tx + 6, foot - 7]], ROPE, 2, 1, { curve: true });
  // wrack caught over its back, a skin of silt along its belly
  for (const [wx, L] of [[x0 + 18, 5], [x0 + 21, 3], [x0 + 33, 4]]) for (let j = 0; j < L; j++) { const y = Math.round(yc(wx) - r(wx)) + j; img.px(wx, y, j === L - 1 ? LF[2] : GR[2]); img.px(wx + 1, y, j === 0 ? GR[3] : LF[3]); }
  silt(img, x0, foot - 3, len, 3, 0.5, 5);
});

export const ITEMS = [
  item('sf_iron_bitts', 'cast-iron twin bollard', ironBitts),
  item('sf_oak_bollard', 'oak bollard with a rope wrap', oakBollard),
  item('sf_hawser_coil', 'hawser coil', hawserCoil),
  item('sf_anchor', 'stocked anchor', anchor),
  item('sf_grapnel', 'grapnel and its line', grapnel),
  item('sf_crab_pots', 'crab pots', crabPots),
  item('sf_eel_trap', 'eel trap of slats', eelTrap),
];
