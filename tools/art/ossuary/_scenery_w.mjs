// The Ossuary Catacombs scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px as baked, [foot = lowest edge over the floor, as anchored], what)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_bone_niche     Bone-framed lamp niche     29x32 [66] a niche framed by the monks in bone (knuckle-end arch, vertebra keystone, bone-end jambs),
//                                                          a tufa sill, a clay lamp burning (flame ~75), soot over the crown
//  sw_lamp_arm       Bronze lamp on a wall arm  37x35 [70] a wrought arm on a bolted plate, a scroll brace, a two-nozzled bronze lamp on chains (flames ~78)
//  sw_ex_votos       Pilgrims' ex-votos         48x59 [34] a crutch, a tin heart, a painted tablet, a tin leg, a small bronze bell (the bell device), beads
//  sw_votive_cross   Pilgrims' cross            28x56 [26] a rough oak cross spiked to the tufa: a rag, a lead ampulla, a scallop, knife-cut crosses
//  sw_fresco_vine    Fresco fragment            55x41 [44] flaking plaster: border bands, a vine scroll, grapes and a dove in faded ochre and green earth
//  sw_closing_slab   Broken closing slab        54x26 [36] a marble loculus slab reset with iron cramps: an anchor and a fish cut in it, worn scratch letters
//  sw_bone_dial      The bone wheel             44x44 [38] a cartwheel of bone: a skull hub in a nave of vertebrae, eight long-bone spokes, a felloe of ribs
//  sw_hand_rope      The hand-rope              68x23 [30] a rope handrail on lead rosettes and eye rings, sagging, worn dark where hands slid along it
//  sw_bone_chalice   Chalice of bones           30x48 [42] a chalice built of bones (rib bowl, knuckle-end rim, vertebra stem, femur foot) on a tufa console
//  sw_fenestella     Martyr's grille window     30x40 [40] a moulded marble frame round a dark slot into a tomb, a bronze grille, pilgrims' cloth strips
//  sw_strigil_panel  Strigillated fragment      57x28 [46] a broken sarcophagus front reset as walling: S-flutes round a wreathed roundel, a pilaster
//  sw_linen_pegs     The sexton's linen         54x41 [40] an oak peg-rail on holdfasts: a winding sheet in deep folds over it, a hank of bands, a cord coil
//  sw_aumbry         Oil aumbry                 44x39 [42] an oak-framed cupboard in the tufa, its door open flat: oil flasks, a lamp-filler, wicks, a jug
// ceil (sc_, hung from the top row by an eye, hook, pulley or strapped bearer)
//  sc_smoke_bell     Lamp under a smoke bell    25x55      a bronze smoke bell on a chain (the bell device again), a two-nozzled lamp on three fine chains
//  sc_bone_corona    Corona of bones            49x56      a small bone chandelier side-on: a band of knuckle ends, thighbones and vertebrae, four lamp cups
//  sc_dove_lamp      Dove lamp                  27x48      a bronze lamp cast as a dove, hung level, the wick burning at its tail nozzle
//  sc_root_crack     Roots through the vault    41x44      a jagged soffit break, its lip lit, crumbs; three unequal roots to curled, forked tips
//  sc_incense_burner Incense burner             24x48      a clay burner on three cords from a ring: a pierced domed lid, a stamped bowl, a thread of smoke
//  sc_spoil_bucket   Spoil bucket               22x63      a pulley block, two rope falls, an iron-hooped stave bucket heaped with tufa spoil
//  sc_fossor_beam    The fossors' bearer        58x44      an oak beam on iron stirrups, hooks: a rope coil, a cold clay lamp, a withy basket
// front (sx_, layer 'front', on the walking line, at most 40 tall; no skull, nothing red, nothing like a pickup)
//  sx_tile_shards    Broken sealing tiles       46x11      angular tile shards on edge (dark fired core), one tipped up, mortar crust, grit
//  sx_lamp_sherds    Lamp sherds                31x7       half a clay lamp with its nozzle, a sherd, the handle, the oil spread level in a dark lens
//  sx_tufa_fall      Tufa fall                  48x18      a pick-tooled tufa block fallen on its side, two smaller, crumbs and grit
//  sx_bone_drift     Bone drift                 40x8       ribs, vertebrae, an arm bone and finger bones drifted from a burst niche
//  sx_slab_broken    Fallen slab                54x12      a closing slab broken in two, the short piece lying aslant (17 deg), worn strokes only
//  sx_plaster_flakes Fresco flakes              40x8       thin flat angular plaster flakes, faded ochre and green faces, white broken edges
//  sx_shoring_offcuts Shorers' offcuts          46x12      a squared oak prop length, a block on end (flat sawn end, two checks), a wedge, a nail
import { path as kitPath, lerp, mk, item, lift, over, block, bar, bolt, nail, rustRun, ring, link, chain, chainS, hook, rope, twine, pole, board, solid, segD, circD, ellD, longBone, knob, vertebra, spine,
  phalanx, skull, lucerna, flameStub, tufa, soot, shade, step, H, idx, cl, OL, TF, BO, CY, TC, FS, MB, PL, BZ, VG, I, WD, BK, DP, FL, MO, HL, LS, DT, FC, RB, RG, RU, BN, SR, CR, LM, ST, EA } from './_scenery_kit2.mjs';
import { ZOMBIE as ZZ, ENV as EE } from '../palette.mjs';
const Z_FLESH = ZZ.flesh, E_CPOOL = EE.carpetPool, E_SH = ZZ.fleshB;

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
// Each hangs from its own forged nail (a 2 px head standing proud, ringed dark) by a pale cord, thong or ribbon pulled taut by its weight in a V
// or a single drop, so every one is visibly held: nothing sits on the bare rock.
const pin = (img, x, y) => { nail(img, x, y); img.px(x + 1, y + 2, I[1]); };
const hang = (img, pts, R = RG, b = 3) => twine(img, pts, R, b);
const exVotos = () => mk(50, 60, (img) => {
  // the crutch: the head pad wrapped in old leather, two rails converging to the shaft, the hand-grip, the ferrule; a thong from the pad's ends
  // up over its nail
  const cx = 8, py = 8; for (let x = cx - 5; x <= cx + 5; x++) { img.px(x, py, x > cx + 2 ? RG[4] : RG[3]); img.px(x, py + 1, RG[2]); img.px(x, py + 2, x === cx - 5 ? RG[0] : RG[1]); }
  for (const x of [cx - 3, cx, cx + 3]) img.px(x, py + 1, RG[1]);
  for (let y = py + 3; y <= py + 29; y++) { const t = (y - py - 3) / 26, dx = Math.round(4 * (1 - t)); if (dx >= 1) { img.px(cx - dx, y, WD[2]); img.px(cx - dx + 1, y, WD[3]); img.px(cx + dx, y, WD[3]); img.px(cx + dx + 1, y, WD[4]); } else { img.px(cx, y, WD[3]); img.px(cx + 1, y, WD[4]); } }
  for (let y = py + 30; y <= py + 40; y++) { img.px(cx, y, WD[3]); img.px(cx + 1, y, y % 6 === 2 ? WD[3] : WD[4]); }
  for (let x = cx - 3; x <= cx + 4; x++) { img.px(x, py + 15, x > cx + 1 ? WD[4] : WD[3]); img.px(x, py + 16, WD[2]); }
  for (let y = py + 41; y <= py + 43; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[y === py + 41 ? 4 : 3]); }
  hang(img, [[cx - 5, py], [cx - 0.5, 3]]); hang(img, [[cx + 5, py], [cx + 0.5, 3]]); pin(img, cx - 1, 1);
  // the tin heart on a ribbon hung from its nail: a raised rim, its belly beaten in a soft swell, a pricked cross on it, lit to the upper right
  const hx = 22, hy = 14, heart = (X, Y) => Math.min(circD(X, Y, hx - 2.2, hy - 1.2, 2.9), circD(X, Y, hx + 2.6, hy - 1.2, 2.9), Math.max(Y - hy - 5.2, Math.abs(X - hx - 0.2) - (hy + 5.4 - Y) * 0.82, hy - 1.4 - Y));
  solid(img, heart, I, 3, { box: [hx - 6, hy - 5, hx + 7, hy + 7], hw: 1.8, crown: 0.75 });
  for (const [x, y] of [[hx, hy - 1], [hx, hy], [hx, hy + 1], [hx, hy + 2], [hx - 1, hy], [hx + 1, hy]]) over(img, x, y, I[2]);
  hang(img, [[hx - 1.5, hy - 3], [hx, 3]], HL, 4); hang(img, [[hx + 1.5, hy - 3], [hx + 0.5, 3]], HL, 4); pin(img, hx - 1, 1);
  // the tin leg on a cord from its nail: thigh to foot, the knee and the heel shaped, lit east
  const lx = 43, ly = 9; for (let y = ly; y <= ly + 12; y++) { const hw = y < ly + 5 ? 1.6 : y < ly + 7 ? 1.2 : 1.0, x0 = Math.round(lx - hw), x1 = Math.round(lx + hw - 0.01); for (let x = x0; x <= x1; x++) img.px(x, y, I[x === x1 ? 4 : x === x0 ? 2 : 3]); }
  for (let x = lx - 1; x <= lx + 3; x++) { img.px(x, ly + 13, I[x > lx + 1 ? 4 : 3]); img.px(x, ly + 14, I[2]); } img.px(lx - 1, ly + 5, I[2]);
  hang(img, [[lx, ly - 1], [lx, 3]]); pin(img, lx - 1, 1);
  // the painted tablet on a cord in a V to its nail: a dark frame, the miracle on it in faded colour (the bed and its red cover, a pale head on
  // the pillow, an ochre halo above)
  const px = 29, pY = 28; for (let y = pY; y < pY + 12; y++) for (let x = px; x < px + 14; x++) { const fr = y === pY || x === px || y === pY + 11 || x === px + 13; img.px(x, y, fr ? (y === pY || x === px + 13 ? BK[4] : BK[2]) : y < pY + 6 ? ST[1] : ST[2]); }
  for (let x = px + 2; x <= px + 11; x++) { img.px(x, pY + 7, HL[5]); img.px(x, pY + 8, HL[4]); img.px(x, pY + 9, BK[3]); }
  for (const [x, y] of [[px + 2, pY + 6], [px + 3, pY + 6], [px + 2, pY + 5]]) img.px(x, y, CR[2]);
  for (const [x, y] of [[px + 9, pY + 2], [px + 10, pY + 2], [px + 8, pY + 3], [px + 11, pY + 3], [px + 9, pY + 4], [px + 10, pY + 4]]) img.px(x, y, RB[3]);
  img.px(px + 9, pY + 3, CR[1]); img.px(px + 10, pY + 3, CR[2]); for (let y = pY + 5; y <= pY + 6; y++) { img.px(px + 9, y, PL[3]); img.px(px + 10, y, PL[4]); }
  for (const [x, y] of [[px + 4, pY + 3], [px + 5, pY + 3], [px + 12, pY + 9]]) img.px(x, y, ST[2]);
  hang(img, [[px + 1, pY], [px + 6.5, pY - 6]]); hang(img, [[px + 12, pY], [px + 7.5, pY - 6]]); pin(img, px + 6, pY - 8);
  // the little bronze bell on a cord from its nail: crown loop, waist, flared lip, the clapper's tip under it
  const bx = 21, by = 34; hang(img, [[bx, by - 9], [bx, by - 2]]); pin(img, bx - 1, by - 11);
  for (let j = 0; j < 7; j++) { const hw = j < 1 ? 1 : j < 3 ? 2 : j < 5 ? 2.5 : 3.5; for (let x = Math.round(bx - hw); x <= Math.round(bx + hw - 0.01); x++) { const u = (x + 0.5 - (bx - hw)) / (2 * hw); img.px(x, by - 1 + j, BZ[j === 6 ? (u > 0.6 ? 5 : 4) : u > 0.72 ? 5 : u > 0.45 ? 4 : u < 0.2 ? 2 : 3]); } }
  img.px(bx, by + 6, BZ[1]); img.px(bx, by + 7, BZ[3]); for (const [x, y] of [[bx - 2, by + 3], [bx - 1, by + 4]]) img.px(x, y, VG[1]);
  // a pilgrim's string of wooden beads hung in a loop from its nail, a little bone cross on its tail
  const kx = 37, ky = 44; pin(img, kx - 1, ky); hang(img, [[kx - 0.5, ky + 2], [kx - 2.5, ky + 6], [kx - 2, ky + 10], [kx, ky + 12], [kx + 2, ky + 10], [kx + 2.5, ky + 6], [kx + 0.5, ky + 2]], RB, 2);
  for (const [x, y] of [[kx - 3, ky + 5], [kx - 3, ky + 8], [kx - 1, ky + 11], [kx + 2, ky + 9], [kx + 2, ky + 6]]) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[4]); img.px(x, y + 1, WD[2]); img.px(x + 1, y + 1, WD[3]); }
  twine(img, [[kx, ky + 13], [kx, ky + 14]], RB, 2); for (let y = ky + 14; y <= ky + 18; y++) img.px(kx, y, BO[y === ky + 15 ? 4 : 3]); img.px(kx - 1, ky + 15, BO[3]); img.px(kx + 1, ky + 15, BO[4]);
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

// ------------------------------------------------------------ sw_fresco_vine
// what is left of a painted panel on the plaster of a gallery wall: a red border band with a green inner line, a vine scroll (an olive-brown stem
// curling across, three-lobed leaves in green earth, dusky purple grapes) and a dove perched on the stem pecking at a bunch; the paint faded and
// rubbed, the plaster flaked off in islands so the room's own wall shows through, its broken edges lit where they face the light, grime at its foot
const frescoVine = () => mk(62, 46, (img) => { const W = 62, Hh = 46, X0 = 3, Y0 = 3, X1 = 58, Y1 = 42;
  // the plaster island: the panel's rectangle eaten back from its edges along a slow wavering line and holed by a few big flakes, the breaks clean
  // (a smooth field, then a pass that drops lone pixels and fills pinholes)
  const vn = (t, sd) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return lerp(H(i, 1, sd), H(i + 1, 1, sd), u); };
  const keep0 = (x, y) => { const X = x + 0.5, Y = y + 0.5, eT = Y - Y0 - vn(X / 5, 51) * 5, eB = Y1 - Y - vn(X / 6, 52) * 6, eL = X - X0 - vn(Y / 5, 53) * 6, eR = X1 - X - vn(Y / 4, 54) * 7;
    if (Math.min(eT, eB, eL, eR) < 0) return false;
    for (const [hx, hy, r, sd] of [[51, 9, 5.2, 1], [14, 35, 5.6, 2], [31, 39, 4.0, 3], [57, 33, 4, 4], [6, 9, 3.6, 5], [33, 7, 2.6, 6]]) { const a = Math.atan2(Y - hy, X - hx), rr = r * (1 + 0.22 * Math.sin(a * 3 + sd) + 0.12 * Math.sin(a * 5 + sd * 2)); if (Math.hypot(X - hx, (Y - hy) * 1.15) < rr) return false; }
    return true; };
  const M = new Uint8Array(W * Hh); for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) M[y * W + x] = keep0(x, y) ? 1 : 0;
  const nb = (x, y) => { let n = 0; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < W && Y < Hh && M[Y * W + X]) n++; } return n; };
  for (let pass = 0; pass < 2; pass++) for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const n = nb(x, y); if (M[y * W + x] && n <= 1) M[y * W + x] = 0; else if (!M[y * W + x] && n >= 3) M[y * W + x] = 1; }
  const P = (x, y) => x >= 0 && y >= 0 && x < W && y < Hh && M[y * W + x] === 1;
  const ground = (x, y) => { const g = (x - 6) / 50 - Math.abs(y - 18) / 40 + (vn(x / 4 + y / 9, 56) - 0.5) * 0.35 + (vn(y / 3, 57) - 0.5) * 0.18; let c = g > 0.12 ? PL[3] : PL[2]; if (y > Y1 - 9 && vn(x / 3, 55) > 0.5 - (y - (Y1 - 9)) * 0.09) c = PL[1]; else if (y > Y1 - 12 && c === PL[3]) c = PL[2]; return c; };
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) if (P(x, y)) img.px(x, y, ground(x, y));
  // the border band (dusty red) and its green inner line, 4 px in from the panel's edge
  const band = (x, y) => { const e = Math.min(x - X0, X1 - x, y - Y0, Y1 - y); return e === 3 || e === 4 ? 'r' : e === 6 ? 'g' : null; };
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!P(x, y)) continue; const k = band(x, y); if (!k) continue; if (H(x >> 2, y >> 1, 47) > 0.86) continue; img.px(x, y, k === 'r' ? (H(x >> 3, y, 48) > 0.75 ? HL[3] : HL[4]) : VG[1]); }
  // the vine: a stem rising from the panel's foot and scrolling across it, curling into a spiral at each end, tendrils, leaves and bunches along it
  const pp = (x, y, c) => { if (P(x, y)) img.px(x, y, c); };
  const strokes = [[[[9, 38], [11, 31], [15, 26], [22, 23], [29, 24], [35, 28], [41, 28], [46, 23], [48, 17], [46, 13], [43, 13.5], [42.5, 16], [44.5, 17]], 2],
    [[[15, 26], [13, 21], [14, 16], [17, 14], [19.5, 15.5], [18.5, 18], [16.5, 17.5]], 1], [[[35, 28], [36, 33], [39, 35], [41, 34]], 1], [[[29, 24], [30, 20], [32.5, 19.5]], 1]];
  for (const [pts, w] of strokes) for (const [x, y] of kitPath(pts, 0.3)) { pp(Math.round(x), Math.round(y), RG[3]); if (w > 1) pp(Math.round(x), Math.round(y) + 1, RG[2]); }
  const leaf = (x, y, f) => { const L = ['.g.g.', 'gGgGg', '.gGG.', '..Gg.', '..k..']; L.forEach((r, j) => { for (let i = 0; i < 5; i++) { const ch = r[i]; if (ch === '.') continue; pp(x + (f ? 4 - i : i), y + j, ch === 'G' ? E_FL[3] : ch === 'g' ? E_FL[2] : RG[2]); } }); };
  for (const [x, y, f] of [[5, 27, 0], [22, 17, 1], [37, 22, 0], [50, 23, 1], [27, 26, 1], [9, 15, 0]]) leaf(x, y, f);
  // a bunch: round grapes packed in a tapering cluster, each lit on its upper right, the gaps between them dark
  const bunch = (x, y, rows) => { const G = []; rows.forEach((n, j) => { for (let k = 0; k < n; k++) G.push([x + (k - (n - 1) / 2) * 2.3, y + j * 2.1]); });
    solid(img, (X, Y) => { let d = 9; for (const [gx, gy] of G) d = Math.min(d, circD(X, Y, gx, gy, 1.25)); return d; }, E_CP, 1, { box: [x - 8, y - 2, x + 8, y + rows.length * 2.1 + 2], hw: 1.2, crown: 0.95, only: (X, Y) => P(X, Y) }); };
  bunch(41, 29, [3, 4, 3, 2, 1]); bunch(17, 26, [3, 2, 2, 1]); bunch(48, 24, [2, 3, 2, 1]);
  // the dove on the stem, head down to the bunch below: a pale body and breast, the folded wing a darker tone with its flight feathers, a tail of
  // three feathers, a dark eye, a short beak, dull pink feet gripping the stem
  const D = ['....hH.......', '...khHh......', '..pwhHhbbB...', '...wwbbBBBBb.', '....wwwfffBtt', '.....wwwfffttt', '......ee..tt.'];
  const dx = 23, dy = 13, T = { h: LM[1], H: LM[2], k: DP[0], p: RU[2], b: LM[1], B: LM[2], w: LM[0], f: E_SH[1], t: E_SH[1], e: HL[4] };
  D.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch !== '.') pp(dx + i, dy + j, T[ch]); } });
  // faded: the paint rubbed back to the ground in 2 px clusters over the whole panel
  for (let y = 0; y < Hh; y += 2) for (let x = 0; x < W; x += 2) if (H(x, y, 49) > 0.86) for (const [i, j] of [[0, 0], [1, 0], [0, 1]]) { const X = x + i, Y = y + j; if (P(X, Y)) img.px(X, Y, ground(X, Y)); }
  // the broken edges of the plaster: a lit lip where the break faces the light (up and east), a darker lip where it faces away
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!P(x, y)) continue; const up = !P(x, y - 1), rt = !P(x + 1, y), dn = !P(x, y + 1), lf = !P(x - 1, y); if (up && rt) img.px(x, y, PL[4]); else if (up || rt) img.px(x, y, PL[3]); else if (dn || lf) img.px(x, y, PL[1]); }
  return []; });
const await_path = (pts) => kitPath(pts, 0.3);
const E_FL = Z_FLESH, E_CP = E_CPOOL;

// worn lettering: runs of narrow cut strokes (full height, upper, lower) in words of uneven length, some strokes worn away; it reads as an
// inscription gone past reading, never as glyphs or a row of even dashes. ink(x, y) paints one cut pixel
const scrawl = (x, y, w, h, seed, ink) => { let cx = x, wl = 3 + Math.floor(H(x, y, seed) * 4), last = '';
  while (cx < x + w) { if (wl <= 0) { cx += 2; wl = 2 + Math.floor(H(cx, y, seed + 1) * 5); last = ''; continue; }
    const r = H(cx, y, seed + 2); let k = r < 0.5 ? 'f' : r < 0.75 ? 'u' : 'l'; if (k === last && k !== 'f') k = 'f';
    const y0 = k === 'l' ? 1 : 0, y1 = k === 'u' ? h - 2 : h - 1; if (H(cx, y >> 1, seed + 3) < 0.88) for (let j = y0; j <= y1; j++) ink(cx, y + j, j === y1);
    last = k; cx += H(cx, 9, seed) > 0.75 ? 3 : 2; wl--; } };
// ------------------------------------------------------------ sw_closing_slab
// the marble slab that sealed a loculus: broken across, its two halves set back in fresh mortar and held with two iron cramps over the break (their
// rust run down the face); an anchor and a fish cut at its ends, two lines of worn lettering between them with the old red rubbed into some strokes,
// a corner lost and stopped with mortar; the mortar bed round it
const closingSlab = () => mk(54, 26, (img) => { const x0 = 3, x1 = 50, y0 = 3, y1 = 22, crack = (y) => 27 + Math.round((y - y0) * 0.28 + Math.sin(y * 1.3) * 0.8);
  // the mortar bed: a ragged fillet round the slab
  for (let y = y0 - 2; y <= y1 + 2; y++) for (let x = x0 - 2; x <= x1 + 2; x++) { const e = Math.min(x - x0 + 2, x1 + 2 - x, y - y0 + 2, y1 + 2 - y); if (e < 0) continue; if (e < 1 && H(x >> 1, y >> 1, 61) > 0.55) continue; img.px(x, y, y > y1 ? TF[2] : DT[2]); }
  // the slab: grey marble, a lit top arris and east end, a dark foot, faint veins, the east half sunk a pixel where it was reset
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const east = x > crack(y), Y = y - (east ? 0 : 0); if (east && y === y0) { img.px(x, y, DT[2]); continue; }
    let c = MB[2]; if (y === y0 || (east && y === y0 + 1)) c = MB[x > 38 ? 4 : 3]; else if (x === x1) c = MB[3]; else if (y === y1) c = MB[1]; else if (x === x0) c = MB[1];
    else { const vy = y0 + 16 - (x - x0) * 0.3 + Math.sin(x / 4.5) * 1.6, v = Math.abs(y + 0.5 - vy); if (v < 0.6 && H(x >> 2, 1, 62) > 0.28) c = MB[3]; else if (v < 1.4 && v >= 0.6 && H(x >> 1, y, 63) > 0.7) c = MB[3]; else if (y > y1 - 3 && H(x >> 2, y, 64) > 0.55) c = MB[1]; }
    img.px(x, y, c); }
  // the corner lost at the top west, stopped with mortar
  for (let y = y0; y <= y0 + 4; y++) for (let x = x0; x <= x0 + 6 - (y - y0) * 1.3; x++) img.px(x, y, y === y0 ? TF[3] : DT[2]);
  // the break: a dark crack, a lit lip on its west side, a chip out of the top
  for (let y = y0; y <= y1; y++) { const c = crack(y); img.px(c, y, OL); img.px(c - 1, y, MB[y % 3 ? 3 : 2]); }
  for (const [x, y] of [[crack(y0) - 1, y0], [crack(y0) - 2, y0], [crack(y0) + 1, y0 + 1]]) img.px(x, y, DT[2]);
  // the cut work: the groove dark, its lower lip lit (the light from above), the old red rubbed into some strokes
  const cut = (x, y, lip, red) => { img.px(x, y, red ? HL[3] : MB[0]); if (lip && !img.get(x, y + 1) !== MB[0]) over(img, x, y + 1, MB[3]); };
  // an anchor at the west end: ring, shank, stock, the curved arms with their flukes
  const ax = 10; for (let y = 8; y <= 17; y++) cut(ax, y, y === 17, false); for (let x = ax - 2; x <= ax + 2; x++) cut(x, 9, true, false); img.px(ax, 6, MB[0]); img.px(ax - 1, 7, MB[0]); img.px(ax + 1, 7, MB[0]);
  for (const [x, y] of [[ax - 4, 14], [ax - 4, 15], [ax - 3, 16], [ax - 2, 17], [ax - 1, 17], [ax + 1, 17], [ax + 2, 17], [ax + 3, 16], [ax + 4, 15], [ax + 4, 14]]) cut(x, y, true, false);
  for (const [x, y] of [[ax - 5, 13], [ax + 5, 13]]) cut(x, y, false, false);
  // a fish at the east end, swimming west: body, eye, tail fin
  const fx = 42; for (const [x, y] of [[fx - 4, 12], [fx - 3, 11], [fx - 2, 10], [fx - 1, 10], [fx, 10], [fx + 1, 11], [fx + 2, 12], [fx + 3, 13], [fx + 4, 12], [fx + 4, 14], [fx + 2, 13], [fx + 1, 14], [fx, 15], [fx - 1, 15], [fx - 2, 15], [fx - 3, 14]]) cut(x, y, y >= 13, false);
  img.px(fx - 2, 12, MB[0]); for (const [x, y] of [[fx + 5, 11], [fx + 5, 15]]) cut(x, y, false, false);
  // two lines of worn lettering between them
  scrawl(16, 7, 21, 4, 71, (x, y, last) => { if (crack(y) === x || crack(y) - 1 === x) return; img.px(x, y, H(x >> 2, 3, 72) > 0.55 ? HL[3] : MB[0]); if (last) over(img, x, y + 1, MB[3]); });
  scrawl(18, 14, 15, 4, 73, (x, y, last) => { if (crack(y) === x || crack(y) - 1 === x) return; img.px(x, y, H(x >> 2, 4, 74) > 0.6 ? HL[3] : MB[0]); if (last) over(img, x, y + 1, MB[3]); });
  // the cramps: flat iron bars over the break, their ends turned down into leaded holes; rust run down from them
  for (const cy of [6, 18]) { const c = crack(cy); bar(img, c - 3, cy, 8, 2, 3); img.px(c - 4, cy, I[2]); img.px(c - 4, cy + 1, I[1]); img.px(c + 5, cy, I[2]); img.px(c + 5, cy + 1, I[1]); rustRun(img, c, cy + 2, cy > 10 ? 3 : 6, 2); }
  return []; });

// ------------------------------------------------------------ sw_bone_dial
// the bone wheel (the key kept from the dial it replaced): the monks' wheel of the dead laid on the wall, as a cartwheel is built: a skull for
// its hub, a ring of vertebrae round the skull for the nave, eight spokes of long bones (thighbones and arm bones by turns, their knuckle ends
// out), and a felloe of curved ribs laid end to end round them, each spoke's knuckle bedded on it. No hand, no pendulum, no hours: a wheel.
const boneDial = () => mk(46, 46, (img) => { const cx = 22.5, cy = 22.5, RR = 19.5;
  // the felloe: eight ribs, each an arc between two spokes, bowed a little proud of the circle, lit on their upper-right run
  for (let k = 0; k < 8; k++) { const a0 = (k / 8) * Math.PI * 2 + 0.12, a1 = ((k + 1) / 8) * Math.PI * 2 - 0.12, pts = [];
    for (let t = 0; t <= 6; t++) { const a = a0 + (a1 - a0) * t / 6, r = RR + Math.sin(Math.PI * t / 6) * 0.9; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    const am = (a0 + a1) / 2, lit = Math.cos(am) * 0.6 - Math.sin(am) * 0.8; rope(img, pts, { w: 2, R: BO, b: lit > 0.3 ? 3 : lit < -0.4 ? 2 : 3, lay: 99 }); }
  // the spokes: thighbones and arm bones by turns from the nave out to the felloe, the big knuckle out on the rim
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 - Math.PI / 2, ux = Math.cos(a), uy = Math.sin(a), femur = k % 2 === 0, r1 = femur ? RR + 0.5 : RR - 0.5;
    longBone(img, cx + ux * 8.2, cy + uy * 8.2, cx + ux * r1, cy + uy * r1, { w: femur ? 2.2 : 1.7, kind: femur ? 'femur' : 'arm', b: uy < 0.2 || ux > 0.3 ? 3 : 2, side: k % 4 < 2 ? 1 : -1 }); }
  // the nave: small vertebrae round the skull, set radially
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + 0.3, x = cx + Math.cos(a) * 7.4, y = cy + Math.sin(a) * 7.4; solid(img, (X, Y) => circD(X, Y, x, y, 1.7), BO, Math.sin(a) > 0.4 ? 2 : 3, { box: [x - 3, y - 3, x + 3, y + 3], hw: 1.3, crown: 0.8 }); }
  for (let k = 0; k < 10; k++) { const a = ((k + 0.5) / 10) * Math.PI * 2 + 0.3; over(img, Math.round(cx + Math.cos(a) * 7.4 - 0.5), Math.round(cy + Math.sin(a) * 7.4 - 0.5), BO[1]); }
  // the hub: a skull set facing out of the wheel
  skull(img, Math.round(cx - 4.5), Math.round(cy - 5), { b: 3 });
  return []; });

// ------------------------------------------------------------ sw_hand_rope
// the hand-line down a stair: a thick tarred hemp rope run through two forged eye-staples leaded into the tufa (a lead collar round each), sagging
// between them, polished dark where a thousand hands have slid down it; tied off round the west eye with a hitch and a whipped tail, and run on
// through the east eye to hang in a short bight with a whipped end
const handRope = () => mk(72, 26, (img) => { const e0 = 6, e1 = 62, ey = 5;
  // the staples' lead collars and the eyes
  for (const x of [e0, e1]) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) <= 3) img.px(x + i, ey + j, I[j === -2 || i === 2 ? 2 : j === 2 || i === -2 ? 0 : 1]); img.px(x, ey, I[3]); img.px(x + 1, ey, I[4]); ring(img, x + 0.5, ey + 4.2, 1.2, 2.7, I, 3); }
  // the rope: from the west eye down in its sag to the east eye, three px thick, laid strands; the middle worn smooth and dark with a sheen
  const sag = (x) => ey + 4 + Math.sin(Math.PI * (x - e0) / (e1 - e0)) * 9;
  const pts = []; for (let x = e0 + 1; x <= e1; x += 4) pts.push([x, sag(x)]);
  rope(img, pts, { w: 3, R: RG, b: 2, lay: 4 });
  for (let x = 24; x <= 46; x++) { const y = Math.round(sag(x)); if (H(x >> 2, 1, 81) > 0.25) { img.px(x, y - 1, RG[1]); img.px(x, y, RG[1]); img.px(x, y + 1, RG[0]); } if ((x >> 1) % 3 !== 0) img.px(x, y - 1, RG[3]); }
  // the hitch round the west eye and its whipped tail
  rope(img, [[e0 + 2, ey + 4], [e0 - 1, ey + 6], [e0 - 2, ey + 10], [e0 - 1.4, ey + 14]], { w: 2, R: RG, b: 2, lay: 3 });
  for (let i = 0; i < 2; i++) { img.px(e0 - 2 + i, ey + 13, RB[3]); img.px(e0 - 2 + i, ey + 14, RB[2]); }
  rope(img, [[e0 - 1, ey + 3], [e0 + 1.5, ey + 6], [e0 + 3, ey + 4]], { w: 2, R: RG, b: 3, lay: 3 });
  // on through the east eye: a short bight hanging, the whipped end
  rope(img, [[e1 + 1, ey + 4], [e1 + 4, ey + 8], [e1 + 5, ey + 13], [e1 + 3.5, ey + 17], [e1 + 1.6, ey + 15]], { w: 2, R: RG, b: 2, lay: 3 });
  for (let i = 0; i < 2; i++) { img.px(e1 + 1 + i, ey + 14, RB[3]); img.px(e1 + 1 + i, ey + 15, RB[2]); }
  return []; });

export const ITEMS = [
  lift(item('sw_bone_niche', 'A lamp niche cut in the tufa and framed by the monks in bone: an arch of long-bone knuckle ends in dark mortar round a vertebra keystone, jambs of bone ends in staggered courses, a tufa sill on a corbel; a clay lamp burns on the sill (flames), soot licked up over the crown', 'wall', boneNiche), 66),
  lift(item('sw_lamp_arm', 'A bronze lamp on a wall arm: a wrought arm on a bolted plate with a scroll brace and a knobbed tip, a ring on its hook, three chains to a cast bronze lamp of two nozzles with a leaf handle, both burning (flames); verdigris, old oil', 'wall', lampArm), 70),
  lift(item('sw_ex_votos', 'Pilgrims\' ex-votos, each hung from its own forged nail by a pale cord, thong or ribbon: a healed man\'s crutch with a padded head, two rails to one shaft and an iron ferrule, a beaten tin heart on a ribbon, a little painted tablet of the miracle, a tin leg, a small bronze bell on a cord (the bell device), a knotted prayer cord', 'wall', exVotos), 34),
  lift(item('sw_votive_cross', 'A pilgrims\' cross: a rough oak cross pegged to the tufa with two iron spikes, grey and split with age, knife-cut crosses on its upright, a rag knotted round one arm, a lead ampulla of lamp-oil on a thong from the other, a scallop shell on a cord at the crossing', 'wall', votiveCross), 26),
  lift(item('sw_fresco_vine', 'A fresco fragment on flaking plaster: a dusty-red border band with a green inner line, a vine scroll with green-earth leaves and purple grapes, a dove perched on the stem pecking at a bunch; faded, rubbed, the plaster fallen away in islands, grimed at the foot', 'wall', frescoVine), 44),
  lift(item('sw_closing_slab', 'A broken closing slab of a loculus set back with two iron cramps over the break: an anchor and a fish cut at its ends, two lines of worn lettering with the old red rubbed into some strokes, a corner lost and stopped with mortar, its mortar bed round it', 'wall', closingSlab), 36),
  lift(item('sw_bone_dial', 'The bone wheel: the monks\' wheel of the dead laid on the wall as a cartwheel is built: a skull for its hub, a ring of vertebrae round it for the nave, eight spokes of thighbones and arm bones by turns with their knuckles out, a felloe of curved ribs laid end to end round them', 'wall', boneDial), 38),
  lift(item('sw_hand_rope', 'A stair hand-line: a thick hemp rope through two forged eye-staples leaded into the tufa, sagging between them, worn smooth and dark where hands slide, hitched round the west eye with a whipped tail, hanging in a bight past the east one', 'wall', handRope), 30),
];
