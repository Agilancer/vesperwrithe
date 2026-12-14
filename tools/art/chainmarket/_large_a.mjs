// Chainmarket large A: the money-changer's counter set, the barred-shutter shop at curfew, the chain gate, the curfew bell frame.
//  lg_money_changer 176x116 (flames) | lg_shutter_shop 204x128 (flames) | lg_chain_gate 196x140 (flames) | lg_curfew_bell 156x156 (flames)
import { mk, lg, box, cylV, cylH, bar, rod, oak, lime, rim, frame, mouth, slab, wall, doorway, eave, crowStep, shutterWall, fascia, litPane, padlock, hasp, verd, rust, chalk, chainSag, chainDrop, chainPath, link, lamp, hooded, pan, weight, balance, canvas, blob, wheel, sackP, barrelP, crateP, brassBall,
  H, idx, cl, cylTone, ST, HL, DP, I, WD, BK, EA, GR, WX, BZ, VG, GO, SK, CP, LM, FL, MS } from './_large_kit.mjs';

// a great padlock: brass body 12 x 11 with a boss, an iron shackle 8 wide, a keyhole
function bigLock(img, cx, y) { for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) { const e = j === 0 || i === 0 || i === 7; if (e && !(j === 0 && (i === 0 || i === 7)) && !(j === 0 && i > 0 && i < 7 && false)) img.px(cx - 4 + i, y + j, I[j < 2 ? 5 : i === 7 ? 4 : 3]); }
  for (let j = 0; j < 11; j++) for (let i = 0; i < 12; i++) { const c = BZ[j === 0 ? 6 : i === 11 ? 5 : j === 10 ? 2 : i === 0 ? 2 : j === 1 ? 5 : 3 + (i > 7 && j < 5 ? 1 : 0)]; img.px(cx - 6 + i, y + 6 + j, c); }
  for (let j = 0; j < 3; j++) img.px(cx - 1, y + 9 + j, DP[0]); img.px(cx, y + 9, DP[0]); img.px(cx - 1, y + 12, DP[0]); verd(img, cx - 5, y + 12, 3); }

const moneyChanger = () => { const fl = []; const img = mk(176, 116, (img) => {
  wall(img, 0, 10, 176, 106, { seed: 2, pins: true }); eave(img, 0, 0, 176, 10);
  // the counting window: surround, a lit pane, a fine grille of brass and iron bars
  frame(img, 20, 40, 56, 40, 7, 12, { dark: true }); litPane(img, 24, 44, 48, 32);
  for (let x = 24; x < 72; x += 4) for (let j = 44; j < 76; j++) { img.px(x, j, x % 8 === 0 ? BZ[3] : I[3]); img.px(x + 1, j, x % 8 === 0 ? BZ[5] : I[4]); }
  bar(img, 24, 52, 48, 2, 3); bar(img, 24, 64, 48, 2, 3); for (let x = 24; x < 72; x += 12) { img.px(x, 52, I[5]); img.px(x, 64, I[5]); }
  // the stone counter, 36 over the floor: a slab projecting both sides, a panelled front with a keyed cupboard
  box(img, 12, 80, 72, 5, ST, 5, { hi: 2 }); for (let i = 14; i < 82; i += 16) img.px(i, 84, ST[2]);
  oak(img, 14, 85, 68, 31, 2, { vert: true, bw: 17, seed: 3 }); box(img, 14, 85, 68, 2, WD, 4, { hi: 1 }); box(img, 13, 112, 70, 4, ST, 3, { hi: 1 });
  for (const x of [14, 31, 65, 80]) bar(img, x, 87, 2, 25, 3); box(img, 36, 92, 24, 18, WD, 3, { hi: 1 }); box(img, 44, 99, 8, 5, BZ, 4, { hi: 1 }); img.px(48, 101, DP[0]); img.px(48, 102, DP[0]);
  for (const y of [94, 106]) bar(img, 36, y, 24, 2, 3);
  // on the counter: a brass balance with a few iron weights, a coin tray (a few dull coins), a ledger and ink
  balance(img, 34, 70, 11, 6, { pw: 9, tilt: 1 }); box(img, 31, 76, 6, 4, BZ, 3, { hi: 1 }); weight(img, 52, 80, 5, 4); weight(img, 58, 80, 4, 3);
  box(img, 64, 77, 16, 3, WD, 3, { hi: 1 }); for (const [x, c] of [[66, 2], [69, 3], [72, 2], [75, 3]]) { img.px(x, 76, GO[c]); img.px(x + 1, 76, GO[c === 3 ? 2 : 1]); }
  box(img, 16, 77, 10, 3, WX, 1, { hi: 1 }); for (let i = 17; i < 25; i += 3) img.px(i, 78, BK[3]); box(img, 6, 76, 4, 4, BK, 3, { hi: 1 }); rod(img, 8, 75, 11, 70, WX, 2, 1);
  // a brass dish let into the sill and a brass sign over the window
  pan(img, 50, 82, 12, 2);
  // the lamp on an iron bracket, flame about 96 over the floor
  box(img, 92, 10, 4, 24, I, 3, { hi: 1 }); rod(img, 94, 14, 108, 14, I, 3, 2); rod(img, 95, 30, 106, 15, I, 3, 2); fl.push(lamp(img, 108, 15, 10, 17));
  // right: a brass plaque, a strongbox with a padlock and a smaller one on it, a limestone pier at the end
  box(img, 120, 44, 24, 18, BZ, 3, { hi: 2 }); for (let j = 46; j < 60; j++) for (let i = 122; i < 142; i++) img.px(i, j, BZ[j === 46 ? 4 : 3]);
  for (let j = 0; j < 7; j++) { const hw = j < 1 ? 1 : 2 + (j > 5 ? 1 : 0); for (let i = 132 - hw; i < 132 + hw; i++) img.px(i, 48 + j, BZ[i >= 132 ? 6 : 5]); } for (let i = 125; i < 139; i++) img.px(i, 57, BZ[i < 132 ? 5 : 6]);
  for (const [x, y] of [[121, 45], [141, 45], [121, 59], [141, 59]]) img.px(x, y, BZ[6]); verd(img, 123, 56, 3);
  box(img, 124, 98, 26, 18, WD, 3, { hi: 2 }); for (const x of [127, 144]) bar(img, x, 98, 4, 18, 3); box(img, 124, 98, 26, 2, I, 3, { hi: 1 }); box(img, 124, 114, 26, 2, I, 2); box(img, 134, 104, 6, 7, BZ, 3, { hi: 1 }); padlock(img, 134, 98, 6);
  box(img, 129, 84, 17, 14, WD, 4, { hi: 2 }); for (const x of [131, 142]) bar(img, x, 84, 3, 14, 3); box(img, 129, 84, 17, 2, I, 3, { hi: 1 });
  lime(img, 160, 10, 16, 106, { ch: 14, b: 5, bw: 16, seed: 9 }); for (let j = 0; j < 106; j++) img.px(160, 10 + j, ST[2]); box(img, 158, 10, 18, 4, ST, 5, { hi: 2 });
  lime(img, 0, 10, 12, 106, { ch: 14, b: 5, bw: 12, seed: 10 }); box(img, 0, 10, 14, 4, ST, 5, { hi: 2 });
  rust(img, 130, 100, 5);
  }); return { img, flames: fl }; };

const shutterShop = () => { const fl = []; const img = mk(204, 128, (img) => {
  wall(img, 0, 12, 204, 116, { seed: 6 }); eave(img, 0, 0, 204, 12);
  // the whole front shut for the curfew: a fascia (indigo, painted name bars), four barred plank leaves with straps, a hasp and padlock on each pair, a stone sill
  fascia(img, 12, 16, 78, 17, SK, 3, { len: 48 }); shutterWall(img, 14, 38, 76, 80, 4, { seed: 1 });
  box(img, 6, 36, 8, 84, ST, 4, { hi: 1 }); box(img, 90, 36, 8, 84, ST, 3, { hi: 1 }); rim(img, 90, 36, 8, 84, false, true);
  // the door: dressed frame round a 42 x 72 opening, stoop steps outside the jambs
  doorway(img, 138, 128, { w: 42, h: 72 });
  // price board on the wall between the shop and the door, a hooded lantern on a bracket (flame about 96) right of the door
  box(img, 103, 66, 20, 28, WD, 3, { hi: 2 }); for (let j = 69; j < 91; j++) for (let i = 106; i < 120; i++) img.px(i, j, DP[j < 71 ? 2 : 4]); chalk(img, 106, 72, 14, 5, 3, WX[1]); for (let i = 108; i < 117; i++) img.px(i, 86, WX[0]);
  box(img, 196, 16, 4, 22, I, 3, { hi: 1 }); rod(img, 196, 20, 186, 20, I, 3, 2); rod(img, 196, 34, 188, 21, I, 3, 1); fl.push(hooded(img, 184, 16, 14));
  // a barrel against the wall at the far left and a lashed bale
  rust(img, 30, 100, 6);
  }); return { img, flames: fl }; };

const chainGate = () => { const fl = []; const img = mk(198, 142, (img) => {
  const FY = 142, cx = 99;
  wall(img, 0, 36, 198, 106, { seed: 11, bw: 26 }); eave(img, 0, 36, 198, 10);
  // the central gable block rising over the arch, stepped, with a brass boss
  crowStep(img, 46, 36, 106, 4); for (let i = 46; i < 152; i++) { }
  // piers either side of the arch
  lime(img, 60, 46, 16, 96, { ch: 16, b: 5, bw: 16, seed: 20 }); lime(img, 122, 46, 16, 96, { ch: 16, b: 4, bw: 16, seed: 21 });
  // the arch: dark opening 44 wide, springing 50 up, radius 22; a voussoir ring 7 wide with a keystone
  const R0 = 22, cy = FY - 50;
  for (let y = FY - 72; y < FY; y++) for (let x = cx - R0; x < cx + R0; x++) { const dx = x + 0.5 - cx; let inside; if (y + 0.5 >= cy) inside = Math.abs(dx) <= R0; else inside = Math.hypot(dx, y + 0.5 - cy) <= R0; if (!inside) continue; const dd = y + 0.5 < cy ? Math.hypot(dx, y + 0.5 - cy) : 0; img.px(x, y, DP[dd > R0 - 3 || (y < FY - 69 && false) ? 0 : (dx < -R0 + 4 ? 2 : dx > R0 - 4 ? 0 : 1)]); }
  for (let y = cy - R0 - 8; y <= cy; y++) for (let x = cx - R0 - 8; x <= cx + R0 + 8; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d < R0 || d > R0 + 7 || y > cy) continue; const a = Math.atan2(cy - y, x + 0.5 - cx), seg = Math.floor(a / (Math.PI / 9)), edge = Math.abs(((a / (Math.PI / 9)) % 1 + 1) % 1) < 0.1; img.px(x, y, edge ? ST[2] : LM(4 + (a > 1.1 ? 0 : a < 0.9 ? 0 : 0) + (x > cx ? 1 : 0), seg % 2)); }
  box(img, cx - 5, cy - R0 - 8, 10, 10, ST, 5, { hi: 2 }); for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const d = Math.hypot(i - 2, j - 2); if (d < 2.4) img.px(cx - 2 + i, cy - R0 - 6 + j, BZ[i > 2 && j < 3 ? 6 : i > 2 ? 5 : 4]); }
  for (const x of [cx - R0 - 4, cx + R0 - 2]) box(img, x - 4, cy - 3, 12, 5, ST, 5, { hi: 2 });                       // the impost blocks
  // the posterns: frames for 42 x 72 openings (no stoop: they open on the flags)
  doorway(img, 12, FY, { w: 42, h: 72, stoop: false }); doorway(img, 144, FY, { w: 42, h: 72, stoop: false });
  // the three chains across the arch: iron staples in each jamb, each strand a swag drawn link by link; a great padlock joins them to a drop at the middle
  for (const [yy, sag, x0, x1] of [[FY - 30, 6, 78, 120], [FY - 50, 6, 78, 120], [FY - 68, 4, 84, 114]]) { chainSag(img, x0, yy, x1, yy, sag, { s: 7, sp: 5 }); for (const x of [x0 - 1, x1]) { box(img, x - 1, yy - 2, 4, 5, I, 4, { hi: 1 }); } }
  chainDrop(img, cx, FY - 66, FY - 38, { s: 6, sp: 4.5 }); bigLock(img, cx, FY - 52);
  // the lintel chain: a heavy festoon at about 96 over the floor strung between two eyes in the piers, over the arch
  for (const x of [66, 128]) { for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2.5, j - 2.5); if (d > 1.4 && d < 3.1) img.px(x + i, 52 + j, I[i > 3 && j < 3 ? 5 : 3]); } }
  chainSag(img, 69, 55, 131, 55, 6, { s: 8, sp: 6 });
  // a brass guild boss on the gable, a hooded lantern on the right pier's bracket (flame about 96)
  box(img, 91, 8, 16, 14, BZ, 3, { hi: 2 }); for (let j = 0; j < 6; j++) { const hw = j < 1 ? 1 : 2 + (j > 4 ? 1 : 0); for (let i = 99 - hw; i < 99 + hw; i++) img.px(i, 10 + j, BZ[i >= 99 ? 6 : 5]); }
  box(img, 138, 48, 4, 20, I, 3, { hi: 1 }); rod(img, 140, 52, 152, 52, I, 3, 2); rod(img, 140, 64, 150, 53, I, 3, 1); fl.push(hooded(img, 153, 44, 14));
  rust(img, 70, 80, 8); rust(img, 126, 90, 7);
  }); return { img, flames: fl }; };

const curfewBell = () => { const fl = []; const img = mk(156, 156, (img) => {
  const FY = 156;
  // footings, two oak posts, a crossbeam with iron straps, outward braces
  for (const x of [18, 114]) { lime(img, x, FY - 12, 28, 12, { ch: 12, b: 4, bw: 14, seed: x }); box(img, x - 1, FY - 13, 30, 3, ST, 5, { hi: 2 }); }
  for (const x of [24, 120]) { cylV(img, x, 24, 13, 120, WD, 3, { grain: true, seed: x }); box(img, x - 1, 136, 15, 4, I, 3, { hi: 1 }); }
  cylH(img, 6, 10, 144, 16, WD, 3, { grain: true, seed: 2 }); for (const x of [26, 122]) { bar(img, x, 10, 4, 16, 3); bar(img, x + 7, 10, 3, 16, 3); }
  rod(img, 24, 66, 10, 26, WD, 3, 4); rod(img, 132, 66, 146, 26, WD, 3, 4); rod(img, 25, 70, 12, 28, WD, 2, 2); rod(img, 133, 70, 146, 28, WD, 4, 2);
  // the headstock under the beam: an oak stock on two iron gudgeons, the bell hung from it by two straps; the ringing wheel at its right end
  box(img, 56, 26, 44, 6, WD, 4, { hi: 1 }); for (const x of [60, 94]) bar(img, x, 26, 3, 8, 3); box(img, 50, 26, 8, 5, I, 4, { hi: 1 }); box(img, 100, 26, 8, 5, I, 4, { hi: 1 });
  // the bell: 36 tall, lip 90 over the floor, banded across its width, a waist, an inscription ring, green at the crown
  for (let j = 0; j < 36; j++) { const t = j / 35, hw = 6 + 12.5 * Math.pow(t, 1.8) + (j > 32 ? 1.2 : 0) + (j > 28 ? 0.4 : 0); for (let i = Math.round(78 - hw); i < Math.round(78 + hw); i++) { const u = (i + 0.5 - (78 - hw)) / (2 * hw); let tn = 3 + cylTone(u) * 1; if (j > 31 && j < 34) tn += 1; if (j === 35) tn -= 2; if (j > 25 && j < 28) tn -= 1; img.px(i, 32 + j, BZ[cl(tn, 0, 6)]); } }
  for (let i = 62; i < 94; i += 3) { img.px(i, 26 + 32 - 1 + 0, BZ[2]); }
  for (let i = 62; i < 95; i++) if (img.a(i, 58)) img.px(i, 58, BZ[3]); for (let i = 66; i < 91; i += 5) { img.px(i, 60, BZ[5]); img.px(i + 1, 60, BZ[4]); }
  verd(img, 75, 34, 8); verd(img, 82, 40, 6); verd(img, 70, 50, 9);
  // the ringing wheel: a half-wheel of oak at the headstock end, the rope in its groove falling to a cleat on the right post, tied off in a neat coil
  wheel(img, 108, 42, 14, { rt: 3, n: 8, rot: 0.2 }); for (let j = 0; j < 22; j++) { img.px(121 + 0, 42 + j, BK[3]); img.px(122, 42 + j, BK[2]); }
  box(img, 120, 66, 10, 3, I, 4, { hi: 1 }); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const d = Math.hypot(i - 4, j - 4); if (d < 4.4 && d > 2) img.px(119 + i, 63 + j - 2, BK[2 + ((i + j) % 3 ? 1 : 0)]); }
  // a bench between the posts, 20 high, with a lit lamp on an arm from the left post (flame about 96)
  box(img, 42, 136, 66, 5, WD, 4, { hi: 2 }); for (const x of [46, 100]) box(img, x, 141, 5, 15, WD, 3); box(img, 46, 148, 58, 3, WD, 2); for (const x of [50, 62, 74, 86]) img.px(x, 138, WD[2]);
  box(img, 37, 44, 4, 6, I, 3, { hi: 1 }); rod(img, 37, 46, 50, 46, I, 3, 2); rod(img, 37, 54, 47, 47, I, 3, 1); fl.push(lamp(img, 52, 47, 10, 17));
  // a brass plate on the left post and a stack of the ringers' log-sticks leaning by the bench
  box(img, 26, 96, 9, 12, BZ, 3, { hi: 2 }); for (let j = 0; j < 4; j++) { img.px(30, 99 + j, BZ[5]); } verd(img, 28, 104, 3);
  rust(img, 28, 40, 6);
  }); return { img, flames: fl }; };

export const ITEMS = [
  lg('lg_money_changer', 'The money-changer\'s counter set: a limestone front with a lit counting window behind a fine brass and iron grille, a stone counter at 36 with a brass balance, iron weights, a tray of a few dull coins, a ledger and a dish at the sill, a keyed cupboard, a lamp on a bracket (flames), a plaque and two strongboxes', 'floor', moneyChanger),
  lg('lg_shutter_shop', 'A barred-shutter shop at curfew: indigo fascia board, four barred plank leaves with straps, hasps and padlocks, a slate price board, a door frame round a 42 x 72 opening with stoop steps outside the jambs, a hooded lantern on a bracket (flames)', 'floor', shutterShop),
  lg('lg_chain_gate', 'The chain gate: a crow-stepped limestone gate block with a round arch 44 x 72 closed by three swags of chain and a great padlock, a heavy lintel chain at 96, two postern frames for 42 x 72 openings, a brass boss and a hooded lantern (flames)', 'floor', chainGate),
  lg('lg_curfew_bell', 'The curfew bell frame at ground scale: two oak posts on limestone footings, a crossbeam with braces, a headstock with a bronze bell (lip at 90), the ringing wheel and rope tied off on a cleat, a bench and a lit lamp on an arm (flames)', 'floor', curfewBell),
];
