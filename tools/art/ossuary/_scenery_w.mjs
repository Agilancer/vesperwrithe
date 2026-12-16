// The Ossuary Catacombs scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_bone_niche    Bone-framed lamp niche    26x38 [66] a lamp niche cut in the tufa that the monks framed in bone: an arch of knuckle ends round a
//                                                         vertebra keystone, jambs of stacked bone ends, a tufa sill; a clay lamp burns in it (flames ~76),
//                                                         soot licked up over the crown
//  sw_lamp_arm      Bronze lamp on a wall arm 36x46 [62] a wrought arm leaded into a tufa block, a bronze lamp hung from its tip on three chains to a
//                                                         ring, two nozzles burning (flames ~80), a drip pan under it
//  sw_ex_votos      Pilgrims' ex-votos        46x50 [44] thank-offerings on nails in the tufa: a healed man's crutch, a beaten tin heart, a pair of lead
//                                                         eyes on a card, a small painted tablet, a little bronze bell (the bell device), a knotted cord
//  sw_votive_cross  Pilgrims' cross           32x60 [30] a rough oak cross pegged into a crack in the tufa, hung with what pilgrims leave: cord rosaries,
//                                                         a lead ampulla on a thong, a rag tied round the arm, a scallop on a string
//  sw_fresco_vine   Fresco fragment           60x44 [44] a patch of flaking plaster on the tufa with a vine scroll and a dove pecking at the grapes in
//                                                         faded ochre, green earth and dusty red, its border bands, flakes gone to the tufa
//  sw_closing_slab  Broken closing slab       52x24 [34] the marble slab that sealed a loculus, broken and set back with iron cramps: an anchor and a fish
//                                                         cut in it, worn lettering rubbed with faded red, the mortar round it
//  sw_bone_dial     The bone dial             44x44 [50] the monks' memento-mori clock: a dial ring of vertebrae on a mortar ground, its hours marked with
//                                                         finger bones, one hand of a long bone on a sacrum boss, a pendant of vertebrae
// (the rest of the roster: _scenery_x for the other wall pieces, _scenery_y ceiling, _scenery_z front)
import { mk, item, lift, over, block, bar, bolt, nail, rustRun, ring, link, chain, chainS, hook, rope, twine, pole, board, solid, segD, circD, ellD, longBone, knob, vertebra, spine,
  phalanx, skull, lucerna, flameStub, tufa, soot, shade, step, H, idx, cl, OL, TF, BO, CY, TC, FS, MB, PL, BZ, VG, I, WD, BK, DP, FL, MO, HL, LS, DT, FC, RB, RG, RU, BN, SR, CR, LM, ST, EA } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_bone_niche
// a round-headed lamp niche cut in the tufa: the monks lined its head with an arch of long-bone knuckle ends set radially in dark mortar round a
// vertebra keystone, built its jambs of bone ends stacked in courses, and gave it a tufa sill on a little corbel; a clay lamp burns on the sill, its
// soot black in the head of the niche and licked up over the crown of the arch
const boneNiche = () => mk(30, 38, (img) => { const cx = 15, cy = 16, rin = 6.5, rk = 9.2, rout = 11.6, yS = 29;
  // the frame's bed of dark mortar (the arch ring and the jambs), the recess inside it: soot-black in its head, a lesser dark low down
  const ring = (x, y) => { const X = x + 0.5, Y = y + 0.5, d = Math.hypot(X - cx, Y - cy), ax = Math.abs(X - cx); return Y <= cy ? d <= rout && d >= rin : ax <= rout && ax >= rin && Y <= yS; };
  for (let y = 3; y <= yS; y++) for (let x = 2; x <= 28; x++) if (ring(x, y)) img.px(x, y, DT[1]);
  const hole = (x, y) => { const X = x + 0.5, Y = y + 0.5; return (Y <= cy ? Math.hypot(X - cx, Y - cy) < rin : Math.abs(X - cx) < rin) && Y <= yS; };
  for (let y = 8; y <= yS; y++) for (let x = 8; x <= 22; x++) if (hole(x, y)) { const X = x + 0.5, edge = Math.abs(X - cx) > rin - 1.6; img.px(x, y, y < cy - 1 || edge ? DP[0] : DP[1]); }
  // the knuckle ends round the arch, set radially at an even pitch, the keystone a vertebra; the jambs one end over another in courses
  const N = 7; for (let k = 0; k < N; k++) { if (k === 3) continue; const a = Math.PI + (k + 0.5) / N * Math.PI; knob(img, cx + Math.cos(a) * rk, cy + Math.sin(a) * rk, 2.05, { b: k < 2 ? 2 : 3 }); }
  vertebra(img, cx - 3, cy - rout - 0.6, 1, { b: 3 });
  for (let c = 0; c < 3; c++) { const y = cy + 2.4 + c * 4.0; knob(img, cx - rk, y, 2.0, { b: 2 }); knob(img, cx + rk, y, 2.0, { b: 3 }); }
  // finger bones in the joints of the arch, set like pins between the ends
  for (const k of [1, 2, 4, 5]) { const a = Math.PI + k / N * Math.PI, X = Math.round(cx + Math.cos(a) * (rout - 0.6)), Y = Math.round(cy + Math.sin(a) * (rout - 0.6)); img.px(X, Y, BO[k > 3 ? 4 : 3]); }
  // the tufa sill: a slab across the foot of the niche, its arris worn round and lit toward the east, a chip off its west corner, its face darker;
  // the lamp's oil has soaked into it under the lamp and run down its face
  for (let x = 2; x <= 28; x++) for (let j = 1; j <= 3; j++) { if (x <= 3 && j === 1) continue; let c = j === 1 ? TF[x > cx + 5 ? 5 : x > 6 ? 4 : 3] : j === 2 ? TF[3] : TF[2]; if (x === 28 && j > 1) c = TF[j === 2 ? 4 : 3]; img.px(x, yS + j, c); }
  for (const [x, y] of [[8, 2], [9, 2], [22, 3], [23, 3]]) img.px(x, yS + y, TF[2]);
  for (const [x, y] of [[cx, 1], [cx + 1, 1], [cx + 2, 1], [cx + 3, 1], [cx + 1, 2], [cx + 2, 2], [cx + 2, 3]]) img.px(x, yS + y, y === 1 ? TF[3] : TF[1]);
  // soot: black in the head of the niche and licked up out over the keystone
  soot(img, cx + 0.5, cy - rin + 1, 5, 9, { seed: 2 });
  // the lamp on the sill, its nozzle into the middle of the niche, its handle to the east
  const w = lucerna(img, cx - 2, yS - 4, { b: 3, small: true, west: true });
  return [w]; });

// ------------------------------------------------------------ sw_lamp_arm
// a wrought arm on a bolted wall plate, a scroll brace under it, its tip turned up in a knob; from a hook at the tip a ring, and from the ring three
// chains to a cast bronze lamp of two nozzles (a bilychnis: a round body with a dished top, a leaf-shaped handle plate standing up behind), both
// nozzles burning; verdigris in its creases, a crust of old oil under the nozzles
const lampArm = () => mk(38, 40, (img) => { const tx = 27;
  // the wall plate and its bolts, rust bleeding from the lower one
  block(img, 1, 2, 4, 22, I, 2, { hi: 1 }); bolt(img, 2, 4, I, 3); bolt(img, 2, 19, I, 3); rustRun(img, 2, 21, 4, 1);
  // the arm: out from the plate, its tip curled up into a knob; the scroll brace from the plate's foot up under the arm
  rope(img, [[4, 8], [12, 8], [20, 7.6], [tx, 7], [30.5, 5.5], [31.5, 3], [30, 1.8], [28.6, 3]], { w: 2, R: I, b: 3, lay: 99 });
  rope(img, [[4, 21], [8, 18], [12, 14], [16, 10.5], [20, 8.5]], { w: 2, R: I, b: 2, lay: 99 }); rope(img, [[8, 18], [6.4, 15.5], [8, 13.5], [10, 14.5], [9.4, 16]], { w: 1, R: I, b: 3, lay: 99 });
  // a collar where the brace meets the arm
  for (let j = 6; j <= 10; j++) { img.px(19, j, I[2]); img.px(20, j, I[4]); }
  // the hook at the tip and the ring on it
  hook(img, tx - 1, 9, 2, { R: I, b: 3, left: true }); ring(img, tx - 1.5, 15.2, 0.7, 1.9, BZ, 3);
  // the lamp: a round bronze body (a dished top with a raised rim round the filling hole), two nozzles out to either side with their tips turned
  // up, a loop on each nozzle and one at the back for the chains
  const ly = 30, lx0 = tx - 10, lx1 = tx + 8, mx = tx - 1;
  solid(img, (X, Y) => ellD(X, Y, mx + 0.5, ly + 0.6, 5.2, 3.3), BZ, 3, { box: [mx - 7, ly - 4, mx + 7, ly + 5], hw: 2.6, crown: 0.8 });
  for (const f of [-1, 1]) { const x0 = f < 0 ? mx - 5 : mx + 5; for (let k = 0; k < 5; k++) { const x = x0 + f * k; img.px(x, ly - 1, BZ[f > 0 ? 5 : 4]); img.px(x, ly, BZ[k === 4 ? 2 : f > 0 ? 3 : 2]); if (k < 2) img.px(x, ly + 1, BZ[1]); }
    img.px(x0 + f * 4, ly - 2, BZ[f > 0 ? 5 : 3]); img.px(x0 + f * 1, ly - 2, BZ[2]); }
  // the dished top: its rim, the dark filling hole, a moulded ring round the body's waist
  for (let x = mx - 3; x <= mx + 3; x++) img.px(x, ly - 3, BZ[x > mx ? 5 : 4]); img.px(mx, ly - 2, BZ[1]); img.px(mx + 1, ly - 2, BZ[2]);
  for (let x = mx - 4; x <= mx + 5; x++) over(img, x, ly + 1, BZ[x > mx + 1 ? 3 : 2]);
  // verdigris in the creases, old oil crusted under the nozzles
  for (const [x, y] of [[mx - 3, ly + 2], [mx - 2, ly + 2], [mx - 3, ly + 3]]) over(img, x, y, VG[1]);
  for (const x of [lx0 + 1, lx0 + 2, lx1 - 2, lx1 - 1]) over(img, x, ly, BZ[1]);
  const fw = [mx - 9, ly - 3], fe = [mx + 9, ly - 3];
  return [fw, fe]; }, (img) => {
  // after the outline: the three chains as fine links from the ring (two to the nozzle loops, the middle one to the loop at the back), the flames
  const tx = 27, mx = tx - 1, ly = 30, top = [tx - 1.5, 17];
  for (const [x1, y1, b] of [[mx - 6, ly - 2, 4], [mx + 6, ly - 2, 5], [mx, ly - 4, 3]]) { const n = Math.max(2, Math.round(Math.hypot(x1 - top[0], y1 - top[1]))); for (let i = 0; i <= n; i++) { const t = i / n; img.px(Math.round(top[0] + (x1 - top[0]) * t), Math.round(top[1] + (y1 - top[1]) * t), BZ[(i % 2) ? b - 2 : b]); } }
  flameStub(img, mx - 9, ly - 3); flameStub(img, mx + 9, ly - 3);
  });

// ------------------------------------------------------------ sw_ex_votos
// thank-offerings hung on nails driven into the tufa by pilgrims who were answered: a healed man's crutch (two rails from a padded crutch-head
// down to one shaft and an iron ferrule, a hand-grip between them), a beaten tin heart on a ribbon, a little painted tablet of the miracle (a sick
// man abed, the saint's halo over him, faded), a tin leg, a small bronze bell on a cord (the castle's device), a knotted prayer cord
const exVotos = () => mk(48, 56, (img) => {
  // the crutch: the head pad wrapped in old leather, two rails converging to the shaft, the hand-grip, the ferrule; a thong over a nail
  const cx = 8; for (let x = cx - 5; x <= cx + 5; x++) { img.px(x, 5, x > cx + 2 ? RG[4] : RG[3]); img.px(x, 6, RG[2]); img.px(x, 7, x === cx - 5 ? RG[0] : RG[1]); }
  for (const x of [cx - 3, cx, cx + 3]) img.px(x, 6, RG[1]);
  for (let y = 8; y <= 34; y++) { const t = (y - 8) / 26, dx = Math.round(4 * (1 - t)); if (dx >= 1) { img.px(cx - dx, y, WD[2]); img.px(cx - dx + 1, y, WD[3]); img.px(cx + dx, y, WD[3]); img.px(cx + dx + 1, y, WD[4]); } else { img.px(cx, y, WD[3]); img.px(cx + 1, y, WD[4]); } }
  for (let y = 35; y <= 45; y++) { img.px(cx, y, WD[3]); img.px(cx + 1, y, y % 6 === 2 ? WD[3] : WD[4]); }
  for (let x = cx - 3; x <= cx + 4; x++) { img.px(x, 20, x > cx + 1 ? WD[4] : WD[3]); img.px(x, 21, WD[2]); }
  for (let y = 46; y <= 48; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[y === 46 ? 4 : 3]); }
  rope(img, [[cx - 4, 5], [cx - 2, 2.4], [cx, 1.6], [cx + 2, 2.4], [cx + 4, 5]], { w: 1, R: RG, b: 2, lay: 99 }); nail(img, cx, 1);
  // the tin heart on a ribbon from a nail: a raised rim, its belly beaten in a soft swell, a pricked cross on it, lit to the upper right
  const hx = 22, hy = 12, heart = (X, Y) => Math.min(circD(X, Y, hx - 2.2, hy - 1.2, 2.9), circD(X, Y, hx + 2.6, hy - 1.2, 2.9), Math.max(Y - hy - 5.2, Math.abs(X - hx - 0.2) - (hy + 5.4 - Y) * 0.82, hy - 1.4 - Y));
  solid(img, heart, I, 3, { box: [hx - 6, hy - 5, hx + 7, hy + 7], hw: 1.8, crown: 0.75 });
  for (const [x, y] of [[hx, hy - 1], [hx, hy], [hx, hy + 1], [hx, hy + 2], [hx - 1, hy], [hx + 1, hy]]) over(img, x, y, I[2]);
  rope(img, [[hx - 0.5, hy - 3], [hx - 1.5, hy - 7], [hx, hy - 9.2], [hx + 1.5, hy - 7], [hx + 0.5, hy - 3]], { w: 1, R: HL, b: 4, lay: 99 }); nail(img, hx, hy - 10);
  // the painted tablet: a dark frame, the miracle on it in faded colour (the bed and its red cover, a pale head on the pillow, an ochre halo above)
  const px = 30, py = 20; for (let y = py; y < py + 12; y++) for (let x = px; x < px + 14; x++) { const fr = y === py || x === px || y === py + 11 || x === px + 13; img.px(x, y, fr ? (y === py || x === px + 13 ? BK[4] : BK[2]) : y < py + 6 ? ST[1] : ST[2]); }
  for (let x = px + 2; x <= px + 11; x++) { img.px(x, py + 7, HL[5]); img.px(x, py + 8, HL[4]); img.px(x, py + 9, BK[3]); }
  for (const [x, y] of [[px + 2, py + 6], [px + 3, py + 6], [px + 2, py + 5]]) img.px(x, y, CR[2]);
  for (const [x, y] of [[px + 9, py + 2], [px + 10, py + 2], [px + 8, py + 3], [px + 11, py + 3], [px + 9, py + 4], [px + 10, py + 4]]) img.px(x, y, RB[3]);
  img.px(px + 9, py + 3, CR[1]); img.px(px + 10, py + 3, CR[2]); for (let y = py + 5; y <= py + 6; y++) { img.px(px + 9, y, PL[3]); img.px(px + 10, y, PL[4]); }
  for (const [x, y] of [[px + 4, py + 3], [px + 5, py + 3], [px + 12, py + 9]]) img.px(x, y, ST[2]);
  nail(img, px + 6, py - 2); twine(img, [[px + 1, py], [px + 7, py - 1.6], [px + 12, py]], RG, 2);
  // the tin leg on a nail: thigh to foot, the knee and the heel shaped, lit east
  const lx = 43; for (let y = 4; y <= 16; y++) { const hw = y < 9 ? 1.6 : y < 11 ? 1.2 : 1.0, x0 = Math.round(lx - hw), x1 = Math.round(lx + hw - 0.01); for (let x = x0; x <= x1; x++) img.px(x, y, I[x === x1 ? 4 : x === x0 ? 2 : 3]); }
  for (let x = lx - 1; x <= lx + 3; x++) { img.px(x, 17, I[x > lx + 1 ? 4 : 3]); img.px(x, 18, I[2]); } img.px(lx - 1, 9, I[2]); nail(img, lx - 1, 2);
  // the little bronze bell on a cord from its nail: crown loop, waist, flared lip, the clapper's tip under it
  const bx = 22, by = 33; twine(img, [[bx, by - 9], [bx, by - 2]], RG, 2); nail(img, bx - 1, by - 11);
  for (let j = 0; j < 7; j++) { const hw = j < 1 ? 1 : j < 3 ? 2 : j < 5 ? 2.5 : 3.5; for (let x = Math.round(bx - hw); x <= Math.round(bx + hw - 0.01); x++) { const u = (x + 0.5 - (bx - hw)) / (2 * hw); img.px(x, by - 1 + j, BZ[j === 6 ? (u > 0.6 ? 5 : 4) : u > 0.72 ? 5 : u > 0.45 ? 4 : u < 0.2 ? 2 : 3]); } }
  img.px(bx, by + 6, BZ[1]); img.px(bx, by + 7, BZ[3]); for (const [x, y] of [[bx - 2, by + 3], [bx - 1, by + 4]]) img.px(x, y, VG[1]);
  // a pilgrim's string of wooden beads hung in a loop from its nail, a little bone cross on its tail
  const kx = 37; nail(img, kx - 1, 34); twine(img, [[kx - 0.5, 36], [kx - 2.5, 40], [kx - 2, 44], [kx, 46], [kx + 2, 44], [kx + 2.5, 40], [kx + 0.5, 36]], RB, 1);
  for (const [x, y] of [[kx - 3, 39], [kx - 3, 42], [kx - 1, 45], [kx + 2, 43], [kx + 2, 40]]) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[4]); img.px(x, y + 1, WD[2]); img.px(x + 1, y + 1, WD[3]); }
  twine(img, [[kx, 47], [kx, 49]], RB, 1); for (let y = 49; y <= 53; y++) img.px(kx, y, BO[y === 50 ? 4 : 3]); img.px(kx - 1, 50, BO[3]); img.px(kx + 1, 50, BO[4]);
  return []; });

// ------------------------------------------------------------ sw_votive_cross
// a rough oak cross a pilgrim band set up in the gallery: adzed upright and arms, pegged to the tufa with two iron spikes, the wood grey and split
// with age; on it what pilgrims leave: a strip of rag knotted round the west arm, a lead ampulla of lamp-oil on a thong from the east arm, a
// scallop shell on a cord at the crossing; little crosses cut into the upright by many knives
const votiveCross = () => mk(32, 58, (img) => { const ux = 15, ay = 13;
  // the upright and the arms: adzed oak, grain along, a lit east (upright) and top (arms) arris, the end grain dark, a split up the foot
  board(img, ux, 2, 4, 54, RB, 2, { vert: true, seed: 3 }); board(img, 3, ay, 26, 4, RB, 2, { seed: 5, ends: false });
  for (let j = 0; j < 4; j++) { img.px(3, ay + j, RB[0]); img.px(28, ay + j, RB[j === 0 ? 3 : 2]); }
  for (let i = 0; i < 4; i++) img.px(ux + i, 2, RB[i === 3 ? 3 : 2]);
  for (let y = 44; y <= 54; y++) img.px(ux + 2, y, RB[0]);
  for (let x = 9; x <= 13; x++) img.px(x, ay + 2, x % 2 ? RB[1] : RB[2]);
  // the knife-cut crosses on the upright
  for (const [x, y] of [[ux + 1, 24], [ux + 1, 31], [ux + 2, 38]]) { img.px(x, y, RB[0]); img.px(x, y + 1, RB[0]); img.px(x, y + 2, RB[0]); img.px(x - 1, y + 1, RB[0]); img.px(x + 1, y + 1, RB[0]); }
  // the iron spikes: heads on the upright under the arms and near the foot
  for (const y of [19, 49]) { bolt(img, ux + 1, y, I, 3); rustRun(img, ux + 1, y + 2, 3, 1); }
  // the rag knotted round the west arm, its two ends hanging, the knot on top
  for (let j = 0; j < 4; j++) { img.px(6, ay + j, HL[j === 0 ? 4 : 3]); img.px(7, ay + j, HL[j === 0 ? 5 : 4]); }
  img.px(6, ay - 1, HL[4]); img.px(7, ay - 1, HL[5]); img.px(8, ay - 1, HL[4]);
  rope(img, [[6, ay + 4], [5.5, ay + 8], [5, ay + 12], [5.6, ay + 15]], { w: 2, R: HL, b: 3, lay: 99 }); rope(img, [[8, ay + 4], [8.5, ay + 7], [9.4, ay + 10]], { w: 1, R: HL, b: 4, lay: 99 });
  // the ampulla of lead hung from the east arm by a thong: a flat round flask, a neck and two little handles, a stamped ring on its face
  const ax = 25, ay2 = ay + 13; twine(img, [[ax - 1, ay + 4], [ax - 1.5, ay + 7], [ax - 1, ay2 - 4]], RG, 2); twine(img, [[ax + 1, ay + 4], [ax + 1.5, ay + 7], [ax + 1, ay2 - 4]], RG, 2);
  solid(img, (X, Y) => circD(X, Y, ax + 0.5, ay2 + 2.5, 3.4), I, 2, { box: [ax - 4, ay2 - 2, ax + 5, ay2 + 7], hw: 2, crown: 0.8 });
  for (let j = -3; j <= -1; j++) { img.px(ax, ay2 + j, I[2]); img.px(ax + 1, ay2 + j, I[3]); } img.px(ax - 1, ay2 - 2, I[2]); img.px(ax + 2, ay2 - 2, I[3]);
  ring(img, ax + 0.5, ay2 + 2.5, 1.2, 2.0, I, 1);
  // the scallop on a cord from the crossing: fluted fan of a shell, its hinge ears, hanging over the upright
  twine(img, [[ux + 2, ay + 4], [ux + 2.5, ay + 7]], RG, 2);
  for (let j = 0; j < 5; j++) { const hw = 1 + j * 0.7; for (let x = Math.round(ux + 2.5 - hw); x <= Math.round(ux + 2.5 + hw - 0.01); x++) { const rib = (x - ux) % 2 === 0; img.px(x, ay + 8 + j, BO[j === 4 ? (rib ? 3 : 4) : rib ? 2 : x > ux + 2 ? 4 : 3]); } }
  img.px(ux + 1, ay + 8, BO[3]); img.px(ux + 4, ay + 8, BO[4]);
  return []; });

export const ITEMS = [
  lift(item('sw_bone_niche', 'A lamp niche cut in the tufa and framed by the monks in bone: an arch of long-bone knuckle ends in dark mortar round a vertebra keystone, jambs of bone ends in staggered courses, a tufa sill on a corbel; a clay lamp burns on the sill (flames), soot licked up over the crown', 'wall', boneNiche), 66),
  lift(item('sw_lamp_arm', 'A bronze lamp on a wall arm: a wrought arm on a bolted plate with a scroll brace and a knobbed tip, a ring on its hook, three chains to a cast bronze lamp of two nozzles with a leaf handle, both burning (flames); verdigris, old oil', 'wall', lampArm), 70),
  lift(item('sw_ex_votos', 'Pilgrims\' ex-votos on nails in the tufa: a healed man\'s crutch with a padded head, two rails to one shaft and an iron ferrule, a beaten tin heart on a ribbon, a little painted tablet of the miracle, a tin leg, a small bronze bell on a cord (the bell device), a knotted prayer cord', 'wall', exVotos), 34),
  lift(item('sw_votive_cross', 'A pilgrims\' cross: a rough oak cross pegged to the tufa with two iron spikes, grey and split with age, knife-cut crosses on its upright, a rag knotted round one arm, a lead ampulla of lamp-oil on a thong from the other, a scallop shell on a cord at the crossing', 'wall', votiveCross), 26),
];
