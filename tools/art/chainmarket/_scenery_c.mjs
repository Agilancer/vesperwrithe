// Chainmarket scenery C (floor): carts, rope-off, chain goods, the counting table and desk.
//  sc_hand_cart 72x62 | sc_barrow 72x40 | sc_spare_wheel 60x36 | sc_rope_off 72x44 | sc_chain_heap 34x16
//  sc_chain_rack 46x62 | sc_padlock_stand 40x56 | sc_birdcage_post 26x70 | sc_counting_table 58x54 | sc_clerk_desk 58x52
import { mk, item, box, cylV, cylH, bar, rod, oak, blob, sackP, barrelP, crateP, padlock, hasp, verd, rust, chalk, slab, rows, chainDrop, chainSag, chainPath, link, wheel, pan, weight,
  H, idx, cylTone, ST, DP, I, WD, BK, EA, GR, LF, WX, BZ, VG, GO, SK, CP, LM, cl } from './_scenery_kit.mjs';

const handCart = () => mk(72, 64, (img) => {
  // a hand cart: plank bed at 30 over the floor, low side boards, two long shafts forward (right), a prop leg behind, one spoked wheel 30 across; two small casks strapped on
  rod(img, 36, 31, 69, 36, WD, 3, 3); rod(img, 36, 34, 69, 39, WD, 2, 2);                                  // the shafts
  box(img, 3, 28, 52, 6, WD, 4, { hi: 2 }); oak(img, 4, 34, 50, 3, 2, { bw: 3 }); box(img, 3, 22, 3, 7, WD, 3); box(img, 51, 22, 4, 7, WD, 3); box(img, 3, 22, 52, 2, WD, 4, { hi: 1 });  // bed and boards
  for (const x of [14, 36]) { box(img, x, 22, 2, 6, WD, 3); }
  rod(img, 5, 36, 3, 63, WD, 3, 3); box(img, 0, 61, 8, 3, WD, 2, { hi: 1 });                               // the prop leg
  wheel(img, 29, 46, 15, { rt: 3, n: 8, rot: 0.3 });
  box(img, 12, 37, 36, 3, I, 3, { hi: 1 });                                                                // the axle bar under the bed
  barrelP(img, 18, 2, 17, 21, { b: 3, hoops: [2, 9, 15, 19] }); barrelP(img, 38, 4, 17, 19, { b: 2, hoops: [2, 8, 13, 17] });
  for (let i = 8; i < 50; i += 1) img.px(i, 14 + (i > 27 ? 2 : 0), BK[3]);                                   // lashing across
  chalk(img, 12, 9, 8, 1, 6);
});

const barrow = () => mk(72, 42, (img) => {
  // a merchant's barrow: a shallow tray at 24 over the floor on two long handles, a front wheel, two splayed legs behind; a load of corded cloth bundles
  rod(img, 2, 22, 62, 28, WD, 3, 3); rod(img, 2, 25, 60, 31, WD, 2, 2);                                      // handles running to the wheel fork
  box(img, 18, 20, 36, 5, WD, 4, { hi: 2 }); box(img, 18, 14, 3, 7, WD, 3); box(img, 52, 14, 3, 7, WD, 3); box(img, 18, 14, 37, 2, WD, 4, { hi: 1 });
  rod(img, 20, 26, 14, 41, WD, 3, 2); rod(img, 34, 26, 40, 41, WD, 3, 2);                                    // legs
  wheel(img, 60, 31, 10, { rt: 2, n: 6, rot: 0.5 }); rod(img, 54, 29, 60, 31, I, 4, 2);
  for (let k = 0; k < 3; k++) { const x = 22 + k * 10; box(img, x, 6, 9, 9, k === 1 ? SK : WX, k === 1 ? 3 : 0, { hi: 1 }); for (let j = 6; j < 15; j++) img.px(x + 4, j, BK[3]); for (let i = 0; i < 9; i++) img.px(x + i, 10, BK[3]); }
  box(img, 26, 0, 10, 7, WX, 1, { hi: 1 }); for (let j = 0; j < 7; j++) img.px(31, j, BK[3]);
});

const spareWheel = () => mk(62, 38, (img) => {
  // a spare cart wheel stood on its rim against a wedge chock, and a bare oak axle beam with iron stubs lying on two blocks beside it
  wheel(img, 17, 19, 17, { rt: 4, n: 10, rot: 0.12 }); box(img, 24, 32, 8, 6, WD, 2); rod(img, 25, 37, 33, 31, WD, 2, 1);
  box(img, 34, 32, 6, 5, ST, 3, { hi: 2 }); box(img, 54, 32, 6, 5, ST, 3, { hi: 2 });
  cylH(img, 35, 28, 24, 5, WD, 3, { grain: true }); box(img, 30, 29, 6, 3, I, 3, { hi: 1 }); box(img, 57, 29, 5, 3, I, 3, { hi: 1 });
  rust(img, 59, 29, 3);
});

const ropeOff = () => mk(72, 46, (img) => {
  // two turned oak posts 42 high with brass caps and iron eyes, a chain sagging between them at 26 to 30
  for (const x of [3, 62]) { cylV(img, x, 6, 7, 40, WD, 3, { grain: true }); box(img, x - 1, 40, 9, 6, WD, 3, { hi: 2 }); for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { const d = Math.hypot(i - 3, j - 2.5); if (d < 3.4) img.px(x + i, 1 + j, BZ[d < 1.4 && i > 3 ? 6 : i > 3 ? 5 : i < 2 ? 3 : 4]); } box(img, x + 2, 11, 4, 2, I, 4); }
  chainSag(img, 8, 14, 63, 14, 7, { s: 7, sp: 5 });
});

const chainHeap = () => mk(36, 18, (img) => {
  // chain heaped on the flags: links in rows, face and edge on, crossing at all angles
  const L = (x, y, d, f) => link(img, x, y, d, f, 6, I, 3);
  [4, 9, 14, 19, 24, 29].forEach((x, k) => L(x, 14, k % 2 ? 'v' : 'h', k % 3 !== 0)); [6, 12, 18, 24, 30].forEach((x, k) => L(x, 11, k % 2 ? 'h' : 'v', k % 2 === 0));
  [9, 15, 21, 27].forEach((x, k) => L(x, 7, k % 2 ? 'v' : 'h', k !== 1)); [13, 19, 24].forEach((x, k) => L(x, 4, k % 2 ? 'h' : 'v', true)); L(18, 1, 'h', true);
  for (let x = 2; x < 34; x++) if (img.a(x, 16) === 0) { /* a shadow row under */ img.px(x, 17, I[0]); }
});

const chainRack = () => mk(48, 62, (img) => {
  // the chain seller's rack: two oak posts and a hook rail at 58; lengths of chain hang from iron hooks, each ending in a hook or ring; a measuring ell scored on the left post
  for (const x of [1, 41]) { box(img, x, 8, 6, 54, WD, 3); } box(img, 0, 4, 48, 5, WD, 4, { hi: 2 }); box(img, 0, 56, 48, 4, WD, 2);
  for (let i = 2; i < 6; i++) { img.px(2, 14 + i * 7, WX[2]); img.px(3, 14 + i * 7, WX[1]); } for (let i = 0; i < 6; i++) img.px(3, 14 + i * 7 + 3, WX[1]);
  [[11, 26], [17, 36], [23, 22], [29, 40], [35, 30]].forEach(([x, len], k) => { for (let j = 0; j < 3; j++) img.px(x, 9 + j, I[4]); chainDrop(img, x, 12, 12 + len, { s: k % 2 ? 7 : 6, sp: k % 2 ? 5 : 4.5 }); for (let j = 0; j < 4; j++) { img.px(x - 1 + (j > 1 ? 2 : 0), 12 + len + j, I[3]); } });
  rust(img, 6, 12, 4);
});

const padlockStand = () => mk(42, 58, (img) => {
  // a padlock board on a stand: a slanted display board on two legs and a brace, padlocks hung in rows on pegs
  for (const x of [3, 33]) box(img, x, 22, 4, 36, WD, 3); box(img, 4, 44, 32, 3, WD, 3, { hi: 1 }); box(img, 0, 55, 10, 3, WD, 2); box(img, 30, 55, 10, 3, WD, 2);
  oak(img, 1, 6, 38, 36, 2, { vert: true, bw: 9, seed: 6 }); box(img, 0, 5, 40, 2, WD, 4, { hi: 1 }); box(img, 0, 41, 40, 2, WD, 2);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 4 + c * 9 - (c > 2 ? 0 : 0), y = 8 + r * 11; padlock(img, x + (r % 2), y, 6); }
  for (const y of [8, 19, 30]) for (let x = 3; x < 38; x += 9) img.px(x + (y > 10 && y < 20 ? 1 : 0), y - 1, I[4]);
});

const birdcagePost = () => mk(34, 72, (img) => {
  // a hanging birdcage on a post: turned oak post 60 high on a stone foot, an iron arm with a hook, a domed wire cage with a perch and a seed cup (the cage empty)
  box(img, 2, 66, 16, 6, ST, 4, { hi: 2 }); cylV(img, 7, 10, 5, 56, WD, 3, { grain: true }); box(img, 6, 9, 7, 3, WD, 4, { hi: 1 });
  rod(img, 9, 8, 23, 8, I, 3, 2); rod(img, 9, 20, 19, 9, I, 3, 2); chainDrop(img, 24, 10, 15, { s: 4, sp: 2.5 });
  const cx = 24, top = 15; for (let j = 0; j < 4; j++) { const hw = 3 + j * 1.4; for (let i = Math.round(cx - hw); i < Math.round(cx + hw); i++) img.px(i, top + j, I[i > cx ? 4 : 2]); }
  for (let j = 4; j < 26; j++) for (let i = -7; i <= 7; i += 3) { img.px(cx + i, top + j, I[i > 3 ? 4 : i < -3 ? 2 : 3]); }
  for (let i = -8; i <= 8; i++) { img.px(cx + i, top + 4, I[i > 0 ? 5 : 3]); img.px(cx + i, top + 26, I[i > 0 ? 4 : 2]); img.px(cx + i, top + 27, I[1]); }
  rod(img, cx - 7, top + 17, cx + 7, top + 17, WD, 4, 1); box(img, cx + 3, top + 20, 4, 3, BZ, 3);
});

const countingTable = () => mk(60, 56, (img) => {
  // a counting table, top at 36: heavy oak top, four turned legs, a drawer with a brass pull; on it an open ledger, a brass dish with a few dull coins, an inkwell and quill, a tray of iron weights
  box(img, 0, 36, 60, 5, WD, 4, { hi: 2 }); oak(img, 3, 41, 54, 5, 2, { bw: 5 }); box(img, 20, 41, 20, 5, WD, 3); box(img, 27, 43, 6, 2, BZ, 4);
  for (const x of [3, 52]) { cylV(img, x, 41, 5, 15, WD, 3); } box(img, 3, 52, 54, 2, WD, 3, { hi: 1 });
  // the open ledger: two pages with ruled lines on a lectern-less table
  box(img, 6, 33, 18, 3, WX, 1, { hi: 1 }); for (let i = 7; i < 23; i += 4) img.px(i, 34, BK[2]); for (let i = 7; i < 15; i++) img.px(i, 31, WX[1]); for (let j = 28; j < 33; j++) { img.px(15, j, BK[3]); }
  for (let j = 28; j < 34; j++) for (let i = 6; i < 15; i++) if (j > 29) img.px(i, j, WX[j === 30 ? 2 : 1]); for (let j = 28; j < 34; j++) for (let i = 16; i < 24; i++) if (j > 29) img.px(i, j, WX[j === 30 ? 2 : 1]);
  for (let i = 7; i < 14; i += 3) img.px(i, 32, BK[3]); for (let i = 17; i < 23; i += 3) img.px(i, 32, BK[3]);
  pan(img, 36, 33, 10, 3); img.px(33, 32, GO[2]); img.px(34, 32, GO[3]); img.px(37, 32, GO[2]);
  box(img, 46, 32, 4, 4, BK, 3, { hi: 1 }); rod(img, 49, 31, 52, 26, WX, 1, 1); rod(img, 50, 30, 53, 25, WX, 2, 1);
  weight(img, 54, 36, 5, 4); weight(img, 41, 36, 4, 3);
});

const clerkDesk = () => mk(60, 56, (img) => {
  // a clerk's standing desk: a boxed cabinet body with a sloped top (44 high at the back, 38 at the front), a ledger and quill on the slope; beside it a tall stool (seat 28) with a rung
  oak(img, 2, 20, 32, 36, 2, { bw: 8, vert: true, seed: 4 }); box(img, 1, 18, 34, 3, WD, 3, { hi: 1 }); box(img, 1, 52, 34, 4, WD, 2, { hi: 1 });
  box(img, 6, 28, 12, 14, WD, 3); box(img, 20, 28, 12, 14, WD, 3); box(img, 11, 33, 2, 3, BZ, 4); box(img, 25, 33, 2, 3, BZ, 4);      // two panelled doors with pulls
  img.poly([[0, 17], [36, 10], [36, 14], [0, 21]], (x, y) => WD[y < 15 ? 5 : 4]);                                                   // the slope
  box(img, 34, 8, 3, 6, WD, 4, { hi: 1 });
  img.poly([[6, 15], [18, 13], [18, 15], [6, 17]], WX[1]); img.poly([[7, 14], [17, 12], [17, 13], [7, 15]], WX[2]);
  for (let i = 8; i < 16; i += 3) img.px(i, 14 - (i > 12 ? 1 : 0), BK[3]);
  rod(img, 24, 12, 29, 6, WX, 2, 1); box(img, 29, 9, 3, 3, BK, 3);
  // the stool
  box(img, 42, 28, 16, 4, WD, 4, { hi: 2 }); for (const x of [44, 53]) rod(img, x, 32, x + (x < 48 ? -2 : 2), 55, WD, 3, 3); box(img, 44, 44, 12, 2, WD, 3, { hi: 1 });
});

export const ITEMS = [
  item('sc_hand_cart', 'Hand cart: plank bed 30 over the floor with low sideboards, two long shafts forward, a prop leg, one spoked iron-tyred wheel 30 across, two small casks lashed on', 'floor', handCart),
  item('sc_barrow', 'Merchant\'s barrow: shallow tray at 24 on two long handles, a front wheel, two legs behind, a load of corded cloth bundles', 'floor', barrow),
  item('sc_spare_wheel', 'A spare spoked cart wheel stood on its rim against a chock, and a bare oak axle beam with iron stubs lying on two stone blocks', 'floor', spareWheel),
  item('sc_rope_off', 'Rope-off: two turned oak posts 42 high with brass caps and iron eyes, a chain sagging between them at about 28', 'floor', ropeOff),
  item('sc_chain_heap', 'Chain heaped on the flags, links face and edge on', 'floor', chainHeap),
  item('sc_chain_rack', 'Chain seller\'s rack: two oak posts and a hook rail, five lengths of chain hung from hooks, an ell scored on a post', 'floor', chainRack),
  item('sc_padlock_stand', 'Padlock board on a stand: a peg board on two legs with twelve brass padlocks hung in rows', 'floor', padlockStand),
  item('sc_birdcage_post', 'Hanging birdcage (empty) on an oak post and stone foot: iron arm and hook, domed wire cage, perch and seed cup', 'floor', birdcagePost),
  item('sc_counting_table', 'Counting table (top at 36): drawer with a brass pull, an open ledger, a brass dish with a few dull coins, inkwell and quill, iron weights', 'floor', countingTable),
  item('sc_clerk_desk', 'Clerk\'s standing desk with a sloped top, ledger and quill, an ink-pot, and a tall stool beside it', 'floor', clerkDesk),
];
