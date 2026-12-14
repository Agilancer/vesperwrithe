// light fixtures, each { img, flames: [[x, y]] } (roster in _extras_a.mjs). Fire is never baked in: the game puts its flame at the point.
// Wall pieces carry an `anchor` (the baker crops transparent rows): anchor = [x, h + lift] sets the piece's foot `lift` px above the default mount (48).
import { D, Img, Shape, render, ST, DP, IR, WD, BK, EA, FL, CP, AS, DT, GL, hash, idx, hl, vl, rc, over, lineC, bricks, slag, slagCourse, bolt, rustRun, char, ribbed, done, CL, ring, chainV, chainS } from './_extras_kit.mjs';

// a caged lamp body: dark open interior, iron ribs (the flame is added by the game), a rim plate top and bottom
const cage = (img, x, y, w, h) => {
  rc(img, x, y, w, h, DP[0]); hl(img, x, y, w, DP[1]);
  for (let i = 0; i < w; i++) { const rib = i === 0 || i === w - 1 || i === Math.floor(w / 2); if (rib) vl(img, x + i, y, h, i > w / 2 - 1 ? IR[4] : IR[2]); }
  hl(img, x, y + Math.floor(h * 0.62), w, IR[2]); hl(img, x, y + Math.floor(h * 0.62) + 1, w, IR[4]);
  hl(img, x - 1, y - 1, w + 2, IR[4]); hl(img, x - 1, y + h, w + 2, IR[1]); hl(img, x - 1, y + h + 1, w + 2, IR[0]); };
// a conical iron hood over a cage of width w centred at cx, rising `h`
const hood = (img, cx, y, w, h) => { for (let j = 0; j < h; j++) { const hw = 2 + Math.round((w / 2 + 1 - 2) * j / (h - 1)); for (let x = cx - hw; x < cx + hw; x++) img.px(x, y + j, x >= cx ? (j > h - 3 ? IR[4] : IR[5]) : (j > h - 3 ? IR[2] : IR[3])); } };

// ---------------------------------------------------------------- wall_bracket_lamp: a back plate and a gusseted crane arm; a caged lamp hangs from a hook at its tip. Flame 96 over the floor.
const bracketLamp = () => {
  const W = 26, H = 40, img = new Img(W, H);
  rc(img, 0, 6, 5, 22, IR[2]); hl(img, 0, 6, 5, IR[4]); vl(img, 4, 7, 21, IR[3]); bolt(img, 1, 9); bolt(img, 1, 22);
  rc(img, 5, 8, 17, 3, IR[3]); hl(img, 5, 8, 17, IR[5]); hl(img, 5, 10, 17, IR[1]);
  for (let k = 0; k < 8; k++) { img.px(5 + k, 11 + Math.round(k * 1.4), IR[3]); img.px(5 + k, 12 + Math.round(k * 1.4), IR[1]); img.px(6 + k, 11 + Math.round(k * 1.4), IR[4]); }
  rc(img, 20, 11, 2, 3, IR[3]); ring(img, 20, 15, 2);
  cage(img, 15, 20, 10, 12); hood(img, 20, 15, 12, 5); vl(img, 20, 13, 3, IR[4]);
  rc(img, 17, 34, 6, 2, IR[3]); hl(img, 17, 34, 6, IR[4]); img.px(19, 36, IR[2]); img.px(20, 36, IR[3]);
  return { img: done(img), flames: [[20, 26]] }; };

// ---------------------------------------------------------------- fire_basket_stake: a ribbed iron fire basket (staves bowed out, three hoops, a coal-black cup) on an iron stake driven through a slag footing; flame at 68
const fireBasket = () => {
  const W = 26, H = 72, img = new Img(W, H), cx = 13;
  // footing and stake
  slag(img, 5, 62, 16, 10, { seed: 9 }); rc(img, 6, 59, 14, 3, DP[1]); hl(img, 6, 59, 14, ST[3]);
  for (let y = 26; y < 59; y++) { img.px(11, y, IR[1]); img.px(12, y, IR[2]); img.px(13, y, IR[3]); img.px(14, y, IR[2]); }
  rc(img, 10, 30, 5, 2, IR[3]); hl(img, 10, 30, 5, IR[4]); rc(img, 10, 50, 5, 2, IR[3]); hl(img, 10, 50, 5, IR[4]);
  // the basket: 18 wide at the rim, 16 tall, staves bowing in to a cup at the foot, three hoops, a socket collar
  const hw = (y) => { const t = (y - 4) / 17; return Math.max(2, Math.round(9 - 6 * t * t - 0.5 * t)); };
  for (let y = 4; y <= 21; y++) { const w = hw(y); for (let x = cx - w; x <= cx + w; x++) { const u = (x - (cx - w)) / (2 * w), st = Math.round(u * 6); const on = Math.abs(u * 6 - st) < 0.34;
      img.px(x, y, on ? (u > 0.55 ? IR[3] : u > 0.3 ? IR[2] : IR[1]) : (y > 7 ? (u > 0.5 ? BK[1] : DP[0]) : DP[1])); } }
  for (const y of [7, 13, 19]) { const w = hw(y) + 1; hl(img, cx - w, y, 2 * w + 1, IR[2]); hl(img, cx - w, y + 1, 2 * w + 1, IR[0]); img.px(cx + w, y, IR[3]); }
  rc(img, 9, 22, 9, 4, IR[2]); hl(img, 9, 22, 9, IR[4]); hl(img, 9, 25, 9, IR[0]);
  // the rim and the coal bed: a lip, black coke heaped above it, pale ash on the lit side; no flame baked
  hl(img, cx - 10, 3, 21, IR[3]); hl(img, cx - 10, 4, 21, IR[0]); rc(img, cx - 8, 1, 17, 2, DP[1]); hl(img, cx - 6, 0, 5, BK[2]); hl(img, cx + 2, 0, 5, DP[2]); hl(img, cx - 4, 1, 3, BK[3]); hl(img, cx + 3, 1, 4, AS[0]);
  rustRun(img, 8, 8, 9, 2, 6);
  return { img: done(img), flames: [[cx, 2]] }; };

// ---------------------------------------------------------------- furnace_mouth_plate: a furnace's arched mouth framed in clinker brick and a cast lintel plate, a slag apron at the foot; dark red-brown inside (the game's flame glows it). 56 x 58
const furnaceMouth = () => {
  const W = 58, H = 58, img = new Img(W, H), cx = 29;
  bricks(img, 1, 0, 56, 52, { L: 14, seed: 6, base: 0, blister: 0.12 });
  // the mouth: an arch 36 wide, 40 tall, springing at y 20, a rise of 12
  for (let y = 10; y < 52; y++) for (let x = 11; x < 47; x++) { const dx = (x + 0.5 - cx) / 18, top = y < 22 ? 22 - 12 * Math.sqrt(Math.max(0, 1 - dx * dx)) : 0; if (y + 0.5 < top) continue;
    const dep = Math.min(x - 11, 46 - x) / 18;
    const c = y < 16 ? DP[0] : EA[0]; img.px(x, y, c); }
  // arch ring of firebrick header rows round the mouth
  for (let y = 5; y < 24; y++) for (let x = 7; x < 51; x++) { const dx = (x + 0.5 - cx) / 18, ex = (x + 0.5 - cx) / 22, inner = 22 - 12 * Math.sqrt(Math.max(0, 1 - dx * dx)), outer = 18 - 13 * Math.sqrt(Math.max(0, 1 - ex * ex));
    if (y + 0.5 >= outer && y + 0.5 < inner && Math.abs(dx) < 1.25 && (y < 22 || Math.abs(dx) > 1)) { const k = Math.floor(Math.atan2(x + 0.5 - cx, 30 - y) / 0.2); img.px(x, y, hash(k, 4, 2) > 0.5 ? EA[3] : EA[4]); } }
  // hot spots left behind the dark: two dim groups, never bright
  rc(img, 23, 40, 3, 2, CP[1]); rc(img, 29, 45, 4, 2, CP[1]); img.px(30, 45, CP[2]); rc(img, 36, 46, 3, 2, CP[1]);
  // the cast lintel plate across the head and a spreader bar, with nuts at the ends
  rc(img, 0, 0, 58, 5, IR[3]); hl(img, 0, 0, 58, IR[5]); hl(img, 0, 4, 58, IR[0]); bolt(img, 2, 1); bolt(img, 54, 1); vl(img, 57, 1, 4, IR[4]);
  // cast jamb plates and a slag sill apron projecting at the foot
  rc(img, 0, 5, 4, 47, IR[2]); vl(img, 3, 5, 47, IR[4]); vl(img, 0, 5, 47, IR[1]); rc(img, 54, 5, 4, 47, IR[2]); vl(img, 57, 5, 47, IR[4]); vl(img, 54, 5, 47, IR[1]);
  slagCourse(img, 0, 52, 58, 6, 15, 5);
  for (let y = 5; y < 50; y += 11) { hl(img, 1, y + 3, 2, IR[4]); hl(img, 55, y + 3, 2, IR[4]); }
  // soot above the mouth
  for (let x = 12; x < 46; x++) { const n = 2 + (hash(x >> 1, 3, 5) > 0.5 ? 1 : 0); for (let j = 0; j < n; j++) over(img, x, 6 - j + 5, BK[1]); }
  return { img: done(img), flames: [[cx, 40]] }; };

// ---------------------------------------------------------------- pole_lantern: a charred timber pole in a slag socket carrying an iron crook; a caged lantern hangs from its tip (lowest edge 90, flame 98)
const poleLantern = () => {
  const W = 26, H = 126, img = new Img(W, H);
  char(img, 4, 4, 6, 106, { vert: true, seed: 5 });
  for (const y of [10, 64]) { rc(img, 3, y, 8, 3, IR[3]); hl(img, 3, y, 8, IR[5]); hl(img, 3, y + 2, 8, IR[1]); }
  rc(img, 10, 2, 12, 3, IR[3]); hl(img, 10, 2, 12, IR[5]); hl(img, 10, 4, 12, IR[1]);
  for (let k = 0; k < 4; k++) { img.px(10 + k, 5 + k, IR[3]); img.px(11 + k, 5 + k, IR[4]); }
  rc(img, 3, 0, 8, 4, IR[2]); hl(img, 3, 0, 8, IR[4]);
  rc(img, 20, 5, 2, 3, IR[3]); ring(img, 21, 10, 2);
  hood(img, 21, 13, 10, 4); cage(img, 16, 19, 10, 13);
  rc(img, 18, 34, 6, 2, IR[3]); hl(img, 18, 34, 6, IR[4]); img.px(20, 36, IR[2]);
  slag(img, 0, 110, 14, 8, { seed: 3 }); slag(img, 0, 118, 14, 8, { seed: 8 });
  rustRun(img, 4, 66, 9, 2, 4);
  return { img: done(img), flames: [[21, 25]] }; };

// ---------------------------------------------------------------- hanging_cage_lamp (ceil): an eye in a beam, a chain with a drag-hook, a caged lamp under a hood with a drip pan; low edge at 56 hung
const hangingLamp = () => {
  const W = 22, H = 58, img = new Img(W, H), cx = 11;
  rc(img, 3, 0, 16, 4, BK[3]); hl(img, 3, 0, 16, BK[4]); hl(img, 3, 3, 16, DP[0]); rc(img, 9, 4, 4, 3, IR[3]); hl(img, 9, 4, 4, IR[5]); bolt(img, 10, 0);
  chainV(img, cx, 7, 22, IR); rc(img, 9, 22, 4, 3, IR[3]); hl(img, 9, 22, 4, IR[5]);
  hood(img, cx, 25, 16, 7); hl(img, 3, 32, 16, IR[4]); hl(img, 3, 33, 16, IR[1]);
  cage(img, 6, 34, 10, 14);
  rc(img, 4, 50, 14, 2, IR[3]); hl(img, 4, 50, 14, IR[4]); hl(img, 5, 52, 12, IR[1]); rc(img, 9, 53, 4, 3, IR[2]); img.px(10, 56, IR[3]);
  return { img: done(img), flames: [[cx, 42]] }; };

// ---------------------------------------------------------------- ember_window_pane: the dim ember pane behind three bars in a window opening 26 x 34 (sits in a barred or half-bricked window surround)
const emberPane = () => {
  const img = new Img(26, 34);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 26; x++) { const d = Math.hypot((x - 12) / 13, (y - 22) / 15);
    img.px(x, y, d < 0.22 ? CP[2] : d < 0.55 ? CP[1] : CP[0]); }
  rc(img, 10, 22, 4, 3, FL[0]); hl(img, 0, 0, 26, DP[0]); hl(img, 0, 1, 26, DP[0]); hl(img, 0, 2, 26, EA[0]);
  // a cross-brace of the inner frame and the dark of a stack standing against the pane
  rc(img, 17, 10, 4, 24, EA[0]); rc(img, 3, 26, 5, 8, EA[0]);
  // three bars, 3 wide, gaps 4,5,4,4
  let x = 4; for (const g of [5, 4, 4]) { vl(img, x, 0, 34, IR[2]); vl(img, x + 1, 0, 34, IR[3]); vl(img, x + 2, 0, 34, IR[4]); x += 3 + g; }
  hl(img, 0, 16, 26, IR[2]); hl(img, 0, 17, 26, IR[4]);
  return { img, flames: [[12, 22]] }; };

export const ITEMS_E = [
  D('ex_wall_bracket_lamp', 'Caged lamp hung from a gusseted iron crane on a back plate (flame at 96 at the default mount, lifted)', 'wall', 26, 40, bracketLamp, { anchor: [13, 40 + 38] }),
  D('ex_fire_basket_stake', 'Ribbed iron fire basket on an iron stake through a slag footing (flame at 68)', 'floor', 26, 72, fireBasket),
  D('ex_furnace_mouth_plate', 'Furnace mouth: arched, framed in clinker brick and cast plates, a slag apron; dark inside, flame glows it', 'wall', 58, 58, furnaceMouth, { anchor: [29, 58 - 44] }),
  D('ex_pole_lantern', 'Caged lantern on the iron crook of a charred pole in a slag socket (lowest edge 90, flame 101 over the floor)', 'floor', 26, 126, poleLantern),
  D('ex_hanging_cage_lamp', 'Caged lamp under a hood on a chain from a beam eye, a drip pan below', 'ceil', 22, 58, hangingLamp),
  D('ex_ember_window_pane', 'Dim ember pane behind three iron bars, for a window opening 26 x 34', 'wall', 26, 34, emberPane, { anchor: [13, 34 + 38] }),
];
