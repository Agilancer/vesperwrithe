// light fixtures, each { img, flames: [[x, y]] } (fire is never baked in: the game puts its flame at the point).
// Wall pieces carry an `anchor` (the baker crops transparent rows): anchor = [x, h + lift] sets the piece's foot `lift` px above the default mount (48).
import { D, Img, ST, DP, IR, WD, BK, EA, FL, LM, MD, RP, SV, hash, idx, hl, vl, rc, over, lineC, nail, nails, timber, lashing, ropeH, ropeV, band, moss, done } from './_extras_kit.mjs';

// a tin lantern: rolled cap, a ring, a glazed body of four small panes (dark glass; the game's flame lights it), a drip rim and foot. cx centre, y top of the ring
const lantern = (img, cx, y, w = 9, h = 12, hood = false) => {
  const x0 = cx - Math.floor(w / 2);
  vl(img, cx, y, 3, IR[4]); img.px(cx - 1, y, IR[3]); img.px(cx + 1, y, IR[3]);                                // ring
  const cy0 = y + 3;
  if (hood) { for (let k = 0; k < 5; k++) rc(img, cx - 2 - k, cy0 + k, 5 + 2 * k, 1, k > 2 ? IR[3] : IR[2]); for (let k = 0; k < 5; k++) img.px(cx + 2 + k, cy0 + k, IR[5]); hl(img, cx - 6, cy0 + 5, 13, IR[1]); }
  else { rc(img, x0 - 1, cy0, w + 2, 2, IR[3]); hl(img, x0 - 1, cy0, w + 2, IR[5]); rc(img, x0, cy0 - 1, w, 1, IR[4]); }
  const by = cy0 + (hood ? 6 : 2);
  rc(img, x0, by, w, h - (hood ? 6 : 2) - 2, DP[0]); rc(img, x0 + 1, by + 1, w - 2, h - (hood ? 6 : 2) - 4, DP[1]);
  vl(img, x0, by, h - (hood ? 6 : 2) - 2, IR[2]); vl(img, x0 + w - 1, by, h - (hood ? 6 : 2) - 2, IR[4]); vl(img, cx, by, h - (hood ? 6 : 2) - 2, IR[2]);
  hl(img, x0 + 1, by + 1, 2, ST[3]);
  const fy = cy0 + h - 2; rc(img, x0 - 1, fy, w + 2, 2, IR[2]); hl(img, x0 - 1, fy, w + 2, IR[4]); hl(img, x0 - 1, fy + 1, w + 2, IR[0]);
  return fy + 2; };

// ---------------------------------------------------------------- lantern_on_post: a squared timber stake with an iron crook; a hooded tin lantern hangs from it. Lowest edge 93 over the floor.
const lanternPost = () => {
  const W = 30, H = 128, img = new Img(W, H);
  timber(img, 4, 14, 6, 108, { seed: 2, b: 2 });
  // crook: strap from the post head arching out right and ending in a hook
  rc(img, 3, 10, 8, 5, SV[3]); hl(img, 3, 10, 8, SV[5]);
  for (let x = 8; x < 22; x++) { const dy = x < 14 ? 0 : x < 18 ? 1 : 2; rc(img, x, 8 + dy, 1, 2, x % 6 === 0 ? IR[5] : IR[3]); }
  rc(img, 20, 10, 2, 3, IR[3]); img.px(21, 10, IR[5]);
  band(img, 4, 30, 6, 2); band(img, 4, 80, 6, 2); nail(img, 6, 50);
  const bot = lantern(img, 21, 12, 9, 17, true);
  // iron foot-spike driven in a stone footing
  rc(img, 1, 120, 12, 8, LM[2]); hl(img, 1, 120, 12, LM[4]); vl(img, 12, 121, 7, LM[3]); hl(img, 2, 124, 8, LM[1]); hl(img, 1, 127, 12, LM[0]); rc(img, 5, 116, 4, 4, IR[2]);
  return { img: done(img), flames: [[21, 26]] }; };

// ---------------------------------------------------------------- hanging_lamp: a tin lamp on a short chain from an iron eye in a joist end, a drip pan below
const hangLamp = () => {
  const W = 24, H = 52, img = new Img(W, H);
  rc(img, 2, 0, 20, 6, SV[2]); hl(img, 2, 0, 20, SV[4]); hl(img, 2, 5, 20, SV[0]); vl(img, 21, 1, 5, SV[5]); hl(img, 6, 2, 6, SV[1]);                 // the joist end
  rc(img, 11, 6, 2, 3, IR[3]); img.px(11, 8, IR[1]);                                                                                              // the eye
  for (let y = 9, k = 0; y < 20; y += 2, k++) { img.px(12, y, k % 2 ? IR[2] : IR[4]); img.px(12, y + 1, IR[3]); img.px(11 + (k % 2), y, IR[1]); }
  // the lamp: a bowl-and-glass lantern, hooded
  lantern(img, 12, 20, 9, 22, true);
  rc(img, 5, 44, 15, 2, IR[2]); hl(img, 5, 44, 15, IR[4]); hl(img, 6, 46, 13, IR[0]); rc(img, 10, 42, 5, 2, IR[3]);                             // drip pan
  return { img: done(img), flames: [[12, 36]] }; };

// ---------------------------------------------------------------- wall_bracket_lamp: a board back plate, an iron crane arm with a brace, a tin lamp on a hook. Lowest edge 92 over the floor, flame about 102 (anchor lifted 44).
const bracketLamp = () => {
  const W = 26, H = 38, img = new Img(W, H);
  rc(img, 0, 2, 6, 22, SV[2]); hl(img, 0, 2, 6, SV[4]); vl(img, 5, 3, 21, SV[5]); vl(img, 0, 3, 21, SV[1]); nail(img, 1, 5); nail(img, 1, 20);
  rc(img, 6, 4, 16, 2, IR[3]); hl(img, 6, 4, 16, IR[5]); hl(img, 6, 5, 16, IR[1]);
  for (let k = 0; k < 8; k++) { img.px(6 + k, 7 + k, IR[3]); img.px(7 + k, 7 + k, IR[1]); }
  rc(img, 20, 6, 2, 3, IR[3]);
  lantern(img, 21, 8, 9, 22, false);
  return { img: done(img), flames: [[21, 22]] }; };

// ---------------------------------------------------------------- fire_basket: a cage of bent iron ribs (not a grill: a deep open pot, ribs bowing out, three hoops) on a strapped timber post; pitch-wood billets heaped in it, unlit
const fireBasket = () => {
  const W = 34, H = 72, img = new Img(W, H), cx = 17;
  timber(img, 14, 28, 7, 40, { seed: 8, b: 2 });
  // the cage: 20 wide at the lip, narrowing to 8 at the cup, ribs 3 wide with dark gaps
  const hw = (y) => { const t = (y - 6) / 20, k = [[0, 8], [0.3, 9], [0.6, 8], [0.85, 6], [1, 4]]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return Math.round(k[i - 1][1] + (k[i][1] - k[i - 1][1]) * (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return 4; };
  for (let y = 6; y <= 26; y++) { const w = hw(y); for (let x = cx - w; x <= cx + w; x++) { const u = (x - (cx - w)) / (2 * w), st = Math.round(u * 5), on = Math.abs(u * 5 - st) < 0.3;
      img.px(x, y, on ? (u > 0.6 ? IR[4] : u > 0.3 ? IR[3] : IR[2]) : (u > 0.5 ? BK[2] : DP[0])); } }
  for (const y of [9, 16, 23]) { const w = hw(y) + 1; hl(img, cx - w, y, 2 * w + 1, IR[2]); hl(img, cx - w, y + 1, 2 * w + 1, IR[0]); img.px(cx + w, y, IR[4]); }
  rc(img, 11, 26, 13, 3, IR[3]); hl(img, 11, 26, 13, IR[5]); hl(img, 11, 28, 13, IR[0]);                                                      // the cup and socket
  // the lip ring and the heap of pitch-wood billets
  hl(img, cx - 9, 5, 19, IR[4]); hl(img, cx - 9, 6, 19, IR[0]); rc(img, cx - 8, 3, 17, 2, BK[1]);
  for (const [x, y, w] of [[10, 2, 6], [15, 1, 5], [19, 2, 5], [12, 3, 4]]) { rc(img, x, y, w, 2, BK[2]); hl(img, x, y, w, BK[4]); }
  band(img, 14, 38, 7, 2); band(img, 14, 56, 7, 2); lashing(img, 14, 46, 7, 3);
  // footing: three stones wedged round the post
  rc(img, 6, 64, 22, 8, LM[2]); hl(img, 6, 64, 22, LM[4]); vl(img, 27, 65, 7, LM[3]); hl(img, 7, 68, 14, LM[1]); hl(img, 6, 71, 22, LM[0]); rc(img, 10, 61, 14, 3, LM[1]); hl(img, 10, 61, 14, LM[3]);
  return { img: done(img), flames: [[cx, 2]] }; };

// ---------------------------------------------------------------- window_glow: the dim pane of a window, a rushlight burning in the room: a warm ember patch, a darker glazing cross, a rag at one side. 26 x 34
const glow = () => {
  const img = new Img(26, 34);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 26; x++) { const d = Math.hypot((x - 14) / 13, (y - 20) / 15); img.px(x, y, d < 0.2 ? WD[4] : d < 0.36 ? WD[3] : d < 0.6 ? WD[2] : d < 0.85 ? EA[2] : EA[1]); }
  // a pane cross and an old pane's cracks in the glazing lead
  rc(img, 12, 0, 2, 34, DP[0]); hl(img, 0, 15, 26, DP[0]); hl(img, 0, 16, 26, DP[1]);
  // the dark of a stool back and a pot shelf in the room against the light
  rc(img, 1, 22, 5, 12, EA[0]); rc(img, 18, 26, 8, 8, EA[0]); hl(img, 18, 26, 8, EA[1]);
  hl(img, 0, 0, 26, DP[0]); hl(img, 0, 1, 26, DP[1]);
  return { img, flames: [[14, 20]] }; };

// ---------------------------------------------------------------- rooftop_lamp: a mast with a hooded lamp hoisted up on a halyard: rope over a sheave at the head and down to a cleat on the mast. Lowest edge 92 over the floor.
const mastLamp = () => {
  const W = 28, H = 128, img = new Img(W, H);
  timber(img, 4, 10, 6, 108, { seed: 12, b: 2 });
  rc(img, 3, 4, 8, 7, SV[3]); hl(img, 3, 4, 8, SV[5]); rc(img, 5, 5, 4, 3, DP[0]);                                                           // the head with its sheave slot
  rc(img, 5, 1, 4, 3, IR[3]); hl(img, 5, 1, 4, IR[5]);
  // the halyard: from the sheave out to the right, down to the lamp's ring; the other part goes down the mast to a cleat
  vl(img, 11, 6, 3, RP[3]); hl(img, 10, 6, 4, RP[4]); vl(img, 14, 6, 14, RP[3]); vl(img, 15, 7, 12, RP[1]);
  vl(img, 3, 8, 70, RP[3]); vl(img, 2, 8, 70, RP[1]);
  rc(img, 0, 78, 9, 3, SV[3]); hl(img, 0, 78, 9, SV[5]); rc(img, 2, 80, 4, 4, RP[1]); hl(img, 2, 80, 4, RP[4]);
  lantern(img, 14, 19, 9, 17, true);
  band(img, 4, 46, 6, 2); band(img, 4, 98, 6, 2); lashing(img, 4, 66, 6, 3);
  rc(img, 1, 116, 14, 12, LM[2]); hl(img, 1, 116, 14, LM[4]); vl(img, 14, 117, 11, LM[3]); hl(img, 2, 121, 9, LM[1]); hl(img, 1, 127, 14, LM[0]); moss(img, 3, 125, 3, 1);
  return { img: done(img), flames: [[14, 33]] }; };

export const ITEMS_E = [
  D('ex_lantern_on_post', 'Hooded tin lantern hung from an iron crook on a timber stake in a stone footing (lowest edge 93 over the floor, flame at 98)', 'floor', 30, 128, lanternPost),
  D('ex_hanging_lamp', 'Tin lamp on a short chain from an iron eye in a joist end, a drip pan below', 'ceil', 24, 52, hangLamp),
  D('ex_wall_bracket_lamp', 'Tin lamp on a hook from an iron crane arm on a board back plate (lowest edge 92, flame about 102 at the default mount, lifted 44)', 'wall', 26, 38, bracketLamp, { anchor: [13, 38 + 44] }),
  D('ex_fire_basket', 'Deep cage of bent iron ribs on a strapped timber post in a stone footing, pitch-wood billets heaped in it (an open fire basket, not a grill)', 'floor', 34, 72, fireBasket),
  D('ex_window_glow', 'Dim rushlight pane for a window opening 26 x 34: an ember patch, a glazing cross, room shapes dark against it', 'wall', 26, 34, glow, { anchor: [13, 34 + 6] }),
  D('ex_rooftop_lamp', 'Roof mast with a hooded lamp hoisted on a halyard over a sheave, the rope belayed to a cleat (lowest edge 92 over the floor)', 'floor', 28, 128, mastLamp),
];
