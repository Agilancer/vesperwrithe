// Castle Approach large B: the toll bar, the gibbet and the broken supply cart (roster in _large_a.mjs). Every mechanism works: the bar turns on a
// pin in an iron fork against an iron basket of basalt stones and is pulled down by a chain; the gibbet's chain runs over two sheaves to a winch
// drum held by a pawl; the cart's front wheel has come off its arm and the bed has nosed down onto the axle stump.
import { mk, lg, Img, Shape, idx, E, Z, FB, ST, DP, I, WD, BK, CP, HM, RB, BAS, CYC, H, cl, hl, vl, rc, over, shift, shade,
  prism, cyclo, rockFace, timber, strap, rivet, rod, chain, chainLine, rope, pulley, hook, flameHorns, thorn, scree, wheel, sack, spill, stone, incise, tilted,
  bolt, coil } from './_large_kit.mjs';

// ---------------------------------------------------------------- 5 the toll bar
const tollBar = () => mk(198, 80, (img) => {
  const FY = 79, top = FY - 58, PX = 31, PY = FY - 40, TX = 186, TY = FY - 36;
  // the pier: unmortared polygonal blocks, battered a little, a rock-faced cap and a gabled crown stone with the mark cut in it
  const inside = (x, y) => { const b = Math.round((y - top) / 22); return x >= 19 - b && x <= 42 + b && y >= top && y <= FY; };
  cyclo(img, 15, top, 32, 59, { cs: 15, sy: 0.75, seed: 31, inside });
  rockFace(img, 16, top - 6, 30, 6, { seed: 3 });
  for (let y = top - 13; y < top - 6; y++) { const hw = (y - (top - 13)) * 1.9 + 2; for (let x = Math.round(31 - hw); x < Math.round(31 + hw); x++) img.px(x, y, CYC[x >= Math.round(31 + hw) - 1 ? 5 : x > 31 ? 4 : 3]); }
  { const m = flameHorns(new Img(img.w, img.h), 31, top - 7, 6, () => {}); incise(img, (x, y) => !!m.get(x, y) && y < top - 6, CYC, 4); }
  // the rest post at the far end: a squared oak post, the bar's tip in an iron crutch, locked down by a staple and padlock
  timber(img, 178, TY + 2, 7, FY - TY - 1, { seed: 8, vert: true }); strap(img, 178, FY - 12, 7); stone(img, 175, FY - 4, 13, 5, { seed: 6 });
  for (let y = TY - 6; y <= TY + 3; y++) { img.px(177, y, I[2]); img.px(185, y, I[4]); } hl(img, 177, TY + 3, 9, I[3]);
  // the bar: oak, the short arm bare, the long arm banded blood red and black, tapering to its tip; it passes in front of the pier
  const yOf = (x) => PY + (x - PX) * (TY - PY) / (TX - PX), thick = (x) => x < PX ? 6 : Math.round(6 - 3 * (x - PX) / (TX - PX));
  for (let x = 3; x <= TX; x++) { const yc = yOf(x), th = thick(x), y0 = Math.round(yc - th / 2); const band = x > PX + 6 ? Math.floor((x - PX - 6) / 11) % 2 : -1;
    for (let j = 0; j < th; j++) { const lit = j === 0, dark = j === th - 1; let c;
      if (band < 0) c = lit ? WD[4] : dark ? WD[1] : WD[(x >> 3) % 3 === 0 && j === 2 ? 2 : 3];
      else if (band === 0) c = lit ? CP[4] : dark ? CP[1] : CP[2 + (j === 1 ? 1 : 0)]; else c = lit ? DP[4] : dark ? DP[0] : DP[1 + (j === 1 ? 1 : 0)];
      if (band >= 0 && H(x >> 1, j, 5) > 0.9) c = WD[3]; img.px(x, y0 + j, c); } }
  for (let y = TY - 4; y <= TY + 1; y++) img.px(181, y, I[3]);
  for (let y = TY - 2; y <= TY + 2; y++) { img.px(180, y, I[2]); img.px(182, y, I[4]); } rc(img, 179, TY + 3, 5, 4, I[2]); hl(img, 179, TY + 3, 5, I[4]); img.px(181, TY + 5, DP[0]); vl(img, 183, TY + 4, 3, I[3]);
  // the fork on the pier: two iron cheeks bolted into the blocks, the pivot pin through the bar
  for (let y = PY - 8; y <= PY + 7; y++) for (let x = PX - 4; x <= PX + 4; x++) img.px(x, y, x === PX + 4 ? I[4] : x === PX - 4 ? I[1] : y === PY - 8 ? I[4] : I[2]);
  for (const y of [PY - 6, PY + 5]) { img.px(PX - 2, y, I[4]); img.px(PX + 2, y, I[4]); } rivet(img, PX - 1, PY - 1);
  // the counterweight: an iron basket of basalt stones hung from the short arm on two straps; the pull chain at the very end with a hand ring
  for (const x of [8, 20]) { for (let y = PY + 3; y < PY + 9; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); } }
  scree(img, 7, PY + 23, 16, 14, { seed: 9, cs: 4, prof: () => 1 });
  for (let x = 6; x <= 23; x += 4) for (let y = PY + 9; y <= PY + 23; y++) img.px(x, y, I[x > 18 ? 4 : 2]); for (const y of [PY + 9, PY + 16, PY + 23]) for (let x = 6; x <= 24; x++) img.px(x, y, I[y === PY + 9 ? 4 : 2]);
  chain(img, 3, PY + 1, FY - 20, { s: 6 }); for (const [dx, dy] of [[-2, 0], [-2, 1], [-1, 2], [0, 2], [1, 1], [1, 0], [0, -1], [-1, -1]]) img.px(3 + dx, FY - 17 + dy, I[dx > 0 ? 4 : 2]);
  // the toll sign: a red board hung under the bar on two rings, the horns painted on it
  for (const x of [96, 116]) { const y = Math.round(yOf(x)) + 2; img.px(x, y, I[3]); img.px(x, y + 1, I[4]); img.px(x - 1, y + 2, I[2]); img.px(x + 1, y + 2, I[3]); }
  const sy0 = Math.round(yOf(106)) + 5; for (let y = sy0; y < sy0 + 12; y++) for (let x = 92; x < 121; x++) { const e = y === sy0 || x === 92 || x === 120 || y === sy0 + 11; img.px(x, y, e ? (y === sy0 ? WD[4] : x === 120 ? WD[3] : WD[1]) : CP[x > 116 ? 3 : 2]); }
  flameHorns(img, 106, sy0 + 9, 7, (x, y) => img.px(x, y, DP[0]));
  // the keeper's toll box on a basalt stub by the pier, standing open (its lid thrown back on its hinges, the box empty) and chained to the
  // stub by a staple, so it reads as an iron-bound box left open and never as a chest to be opened
  prism(img, 50, FY - 17, 15, 18, { seed: 17, joints: [], top: 'flat', foot: false });
  rc(img, 51, FY - 24, 13, 7, I[2]); hl(img, 51, FY - 24, 13, DP[0]); hl(img, 52, FY - 23, 11, I[1]); vl(img, 63, FY - 23, 6, I[3]); vl(img, 51, FY - 23, 6, I[1]);
  for (const x of [54, 60]) vl(img, x, FY - 23, 6, I[3]); hl(img, 51, FY - 18, 13, I[1]);
  for (let j = 0; j < 9; j++) { const x = 51 - Math.round(j * 0.45), y = FY - 25 - j; img.px(x, y, I[2]); img.px(x + 1, y, I[3]); img.px(x + 2, y, j > 6 ? I[4] : I[3]); if (j % 4 === 1) img.px(x + 1, y, I[4]); }
  img.px(51, FY - 24, I[4]); img.px(52, FY - 24, I[3]);
  for (let j = 0; j < 3; j++) { img.px(64 + (j & 1), FY - 20 + j * 2, I[3]); img.px(64 + (j & 1), FY - 19 + j * 2, I[2]); } img.px(64, FY - 14, I[4]); img.px(65, FY - 14, I[3]);
  scree(img, 10, FY + 1, 40, 3, { seed: 12, cs: 4 });
});

// ---------------------------------------------------------------- 6 the gibbet
const gibbet = () => mk(100, 180, (img) => {
  const FY = 179, AY = FY - 170, CX = 80;
  // the arm and its brace, the post standing in a cairn
  timber(img, 20, AY - 2, 8, FY - 10 - (AY - 2), { seed: 3, vert: true });
  for (const y of [AY + 20, FY - 70, FY - 40]) strap(img, 20, y, 8);
  timber(img, 18, AY, 74, 6, { seed: 6, b: 2 }); img.px(91, AY + 2, WD[2]);
  rod(img, 28, FY - 132, 56, AY + 6, WD, 2, 4); rivet(img, 29, FY - 130); rivet(img, 52, AY + 4);
  // two sheaves: one under the arm's end, one by the post; the chain runs from the cage over the end sheave, along the arm, over the post sheave
  // and down to the winch
  pulley(img, CX, AY + 13, 4); pulley(img, 34, AY + 13, 4);
  chainLine(img, 38, AY + 10, 76, AY + 10, { b: 3 });
  chain(img, CX - 4, AY + 13, FY - 141, { s: 6 }); chain(img, 30, AY + 13, FY - 70, { s: 6 });
  // the winch on the post: a drum end-on with ratchet teeth, a crank and grip, a pawl dropped into the teeth
  const wx = 34, wy = FY - 62; rc(img, 27, wy - 7, 4, 14, I[2]); vl(img, 30, wy - 7, 14, I[4]);
  for (let y = wy - 6; y <= wy + 6; y++) for (let x = wx - 6; x <= wx + 6; x++) { const d = Math.hypot(x + 0.5 - wx - 0.5, y + 0.5 - wy - 0.5), a = Math.atan2(y - wy, x - wx); if (d > 6.2) continue; const tooth = d > 5 && Math.floor((a + Math.PI) / (Math.PI * 2) * 14) % 2 === 0;
    if (d > 5 && !tooth) continue; img.px(x, y, d < 1.5 ? I[5] : d > 4.2 ? I[(x - wx) - (y - wy) > 2 ? 4 : 2] : d > 3 ? RB[2] : I[3]); }
  rod(img, wx, wy, wx + 9, wy + 9, I, 3, 2); for (let j = 0; j < 5; j++) { img.px(wx + 10, wy + 8 + j, WD[2]); img.px(wx + 11, wy + 8 + j, WD[4]); }
  rod(img, 31, wy - 12, 34, wy - 7, I, 3, 2); img.px(30, wy - 13, I[4]);
  // Velscour's notice nailed to the post: a red board with the horns
  for (let y = FY - 104; y < FY - 92; y++) for (let x = 16; x < 33; x++) { const e = y === FY - 104 || x === 16 || x === 32 || y === FY - 93; img.px(x, y, e ? (y === FY - 104 ? WD[4] : x === 32 ? WD[3] : WD[1]) : CP[x > 28 ? 3 : 2]); }
  flameHorns(img, 24, FY - 95, 7, (x, y) => img.px(x, y, DP[0])); img.px(18, FY - 102, I[4]); img.px(30, FY - 102, I[4]);
  // the cage: a ring, a domed head, shoulders, a body of flat straps and hoops, foot at 90 over the road; empty, the door's padlock hanging open
  const cTop = FY - 140, cBot = FY - 90, prof = (j) => { const v = j / (cBot - cTop); return v < 0.04 ? 2 : v < 0.2 ? 4 + 3 * Math.sin((v - 0.04) / 0.16 * Math.PI / 2) : v < 0.26 ? 6 : v < 0.36 ? 6 + (v - 0.26) * 50 : 11 - (v - 0.36) * 4.5; };
  for (let y = cTop - 3; y < cTop; y++) { img.px(CX - 1, y, I[3]); img.px(CX + 1, y, I[4]); } img.px(CX, cTop - 3, I[4]);
  const hoops = [cTop + 1, cTop + 8, cTop + 13, cTop + 19, cTop + 30, cTop + 41, cBot];
  for (let y = cTop; y <= cBot; y++) { const hw = prof(y - cTop), xl = Math.round(CX - hw), xr = Math.round(CX + hw);
    img.px(xl, y, I[2]); img.px(xl + 1, y, I[3]); img.px(xr - 1, y, I[3]); img.px(xr, y, I[4]);
    if (hw > 5) for (const f of [-0.45, 0, 0.45]) { const x = Math.round(CX + f * hw); img.px(x, y, I[f > 0 ? 4 : 3]); img.px(x + 1, y, I[f > 0 ? 3 : 2]); }
    if (hw > 6) for (const f of [-0.22, 0.22]) img.px(Math.round(CX + f * hw), y, I[1]); }
  for (const hy of hoops) { const hw = prof(hy - cTop); for (let x = Math.round(CX - hw); x <= Math.round(CX + hw); x++) { img.px(x, hy, I[x > CX ? 4 : 3]); if (hy !== cBot) img.px(x, hy + 1, I[1]); } }
  for (let x = Math.round(CX - prof(cBot - cTop)); x <= Math.round(CX + prof(cBot - cTop)); x++) img.px(x, cBot + 1, I[1]);
  rc(img, CX + 6, cTop + 31, 3, 3, I[3]); img.px(CX + 7, cTop + 31, I[5]); img.px(CX + 8, cTop + 29, I[3]); img.px(CX + 8, cTop + 30, I[3]);
  for (let j = 0; j < 4; j++) img.px(CX - 3 + j, cBot - 1, I[2]);
  // the cairn round the foot, mixed basalt and warm block, a black thorn out of it
  scree(img, 3, FY + 1, 46, 14, { seed: 4, cs: 7, warm: true, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.55) });
  thorn(img, 46, FY - 6, 24, { seed: 8, stems: 3 });
});

// ---------------------------------------------------------------- 7 the broken supply cart
const cart = () => mk(200, 74, (img) => {
  const FY = 73, ang = 0.137, c = Math.cos(ang), s = Math.sin(ang), ox = 12, oy = FY - 45, BW = 132, BH = 16, at = (u, v) => [ox + u * c - v * s, oy + u * s + v * c];
  // the shaft lies on the road where it fell; behind everything
  for (let x = 140; x < 197; x++) { img.px(x, FY - 2, WD[3]); img.px(x, FY - 1, WD[1]); } hl(img, 192, FY - 3, 4, I[3]);
  // the load: a lashed cask stands at the high end, sacks have slid down to the low end and out over the front board
  { const cx = 34, base = Math.round(at(22, 13)[1]); for (let j = 0; j < 34; j++) { const v = j / 33, hw = 9 + Math.sin(v * Math.PI) * 1.6; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = 2 + (u > 0.6 ? 1 : 0) + (u > 0.82 ? 1 : 0) - (u < 0.2 ? 1 : 0); if ((x - Math.round(cx - hw)) % 4 === 0) t -= 1; if (j < 2) t += 1; img.px(x, base - 34 + j, idx(WD, t)); } }
    for (const hy of [2, 8, 25, 31]) for (let x = cx - 10; x < cx + 10; x++) img.px(x, base - 34 + hy, I[x > cx + 3 ? 4 : 2]); for (let x = cx - 7; x < cx + 7; x++) img.px(x, base - 35, WD[x > cx ? 5 : 4]); }
  sack(img, 24, Math.round(at(14, 0)[1]) - 31, 16, 12, { seed: 3 });
  sack(img, 88, Math.round(at(76, 2)[1]), 18, 15, { seed: 5 }); sack(img, 106, Math.round(at(94, 2)[1]), 17, 13, { seed: 7 }); sack(img, 123, Math.round(at(111, 2)[1]), 24, 9, { lie: true, seed: 9 });
  for (let k = 0; k < 7; k++) { const u = 52 + k * 2; const [x, y] = at(u, 0); for (let j = 0; j < 9; j++) img.px(Math.round(x) + (j > 6 ? 1 : 0), Math.round(y) - 9 + j, j < 3 ? CP[j === 0 ? 3 : 2] : WD[4]); } { const [x, y] = at(51, -4); hl(img, Math.round(x), Math.round(y), 15, RB[2]); }
  // the bed's near side: three boards, stakes with iron straps, a heavy bottom rail; rasterised at its slope
  tilted(img, ox, oy - 7 * c, ang, BW, BH + 7, (u, v) => { const vv = v - 7, stake = u % 30 < 4 && u < BW - 2; if (vv < 0) return stake && u > 0 ? (u % 30 === 3 ? WD[3] : WD[2]) : 0;
    if (stake) return vv === 4 || vv === 11 ? (u % 30 === 3 ? I[4] : I[2]) : (u % 30 === 3 ? WD[3] : u % 30 === 0 ? WD[1] : WD[2]);
    if (vv >= 13) return vv === 13 ? WD[2] : WD[1]; const lane = vv % 5; if (lane === 4) return WD[0]; if (lane === 0) return WD[4]; return (H(u >> 3, vv, 7) > 0.85) ? WD[2] : WD[3]; });
  { const [x, y] = at(BW - 1, 0); for (let j = -2; j < 17; j++) { img.px(Math.round(x), Math.round(y) + j, I[3]); img.px(Math.round(x) - 1, Math.round(y) + j, I[2]); } }
  // the front axle stump on a stone, its iron arm bare; the linchpin on the road
  stone(img, 132, FY - 6, 16, 6, { seed: 5 }); rc(img, 134, FY - 13, 8, 7, WD[2]); hl(img, 134, FY - 13, 8, WD[4]); vl(img, 141, FY - 12, 6, WD[3]); rc(img, 142, FY - 11, 5, 3, I[3]); hl(img, 142, FY - 11, 5, I[4]);
  hl(img, 152, FY - 1, 4, I[3]); img.px(156, FY - 2, I[4]); img.px(156, FY - 1, I[2]);
  // the rear wheel still on, chocked with a wedge of basalt on the downhill side
  wheel(img, 34, FY - 20, 20, { n: 12, rot: 0.1 });
  stone(img, 52, FY - 7, 9, 7, { R: BAS, b: 3, seed: 2, pts: [[52, FY], [56, FY - 7], [61, FY - 2], [61, FY]] });
  // the shed wheel stood against a boulder, two spokes snapped; the sacks out on the road, one split and spilling meal toward the bed
  stone(img, 178, FY - 18, 19, 18, { seed: 9 });
  wheel(img, 174, FY - 20, 20, { n: 12, rot: 0.3, broken: [2, 7] });
  sack(img, 152, FY, 16, 17, { seed: 11 }); sack(img, 160, FY, 22, 9, { lie: true, seed: 13 });
  spill(img, 126, FY + 1, 16, 4, { seed: 3 });
  scree(img, 60, FY + 1, 30, 2, { seed: 2, cs: 4 });
});

export const ITEMS = [
  lg('lg_toll_bar', 'A counterweighted toll bar: a battered cyclopean pier with an iron fork and the pivot pin, the bar banded blood red and black, an iron basket of basalt stones on the short arm and a pull chain, its tip locked in an iron crutch on a post, a red toll board hung from it, the keeper\'s toll box standing open and chained on a basalt stub', 'floor', tollBar),
  lg('lg_gibbet_cage', 'An empty gibbet: a banded post in a cairn with a braced arm, a sheave at the arm\'s end and one by the post, the chain run down to a winch drum with its crank and pawl, Velscour\'s red notice nailed up, a strap cage hung with its foot 90 over the road', 'floor', gibbet),
  lg('lg_broken_cart', 'A broken supply cart on the switchback: the front wheel shed and stood against a boulder (two spokes snapped), the bed nosed down onto the axle stump, sacks slid out (one split and spilling), a lashed cask, a bundle of red-fletched bolts, the shaft on the road, the rear wheel chocked', 'floor', cart),
];
