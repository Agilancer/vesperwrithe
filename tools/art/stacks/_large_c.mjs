// Stacks large, part C: orrery, scroll wall with ladder, periodical rack, librarian's counter.
import { Img, Shape, render, idx, hash, E, Z, HP, I, CP, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, bookRow, flatStack, bookcase, brassH, candleIn, cord, chainS, chainV, ladder, sphere } from './_scenery_kit.mjs';

const ball = (img, x, y, r, R, b) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i + 0.3, j + 0.3); if (d > r + 0.3) continue; const l = (i - j) / (d * 1.41 + 0.01) * Math.min(1, d / r + 0.2); img.px(x + i, y + j, idx(R, b + (l > 0.55 ? 2 : l > 0.15 ? 1 : l > -0.4 ? 0 : -1))); } };
function orrery() { const W = 156, H = 168, img = new Img(W, H), sh = new Shape(W, H), cx = 78;
  // an oak drum of gears on three turned feet, a brass top plate, and a crank on the right
  sh.turn(cx, [[122, 40], [126, 42], [146, 42], [150, 38], [152, 30]], 1); sh.rect(26, 152, 20, 4, 2); sh.poly([[36, 150], [28, 164], [26, 168], [38, 168], [42, 150]], 3); sh.poly([[120, 150], [128, 164], [130, 168], [118, 168], [114, 150]], 3); sh.poly([[70, 152], [66, 166], [66, 168], [90, 168], [86, 152]], 3);
  render(img, sh, { 1: cy(OAK, 3), 2: bx(OAK, 3), 3: cy(OAK, 3) });
  block(img, 22, 117, 112, 5, BRS, 4, { hi: 2 }); img.hline(22, 133, 117, BRS[6]); for (let x = 26; x < 132; x += 4) img.px(x, 119, BRS[2]);
  for (let x = 38; x < 120; x += 10) { img.vline(x, 128, 144, OAK[4 + (x % 20 ? 0 : 0)]); } img.hline(40, 116, 134, OAK[1]);
  // visible gear windows in the drum: two brass wheels meshing
  ringF(img, cx - 10, 136, 9, BRS, 4, 2); ringF(img, cx + 12, 136, 7, BRS, 4, 2); for (const [gx, gr] of [[cx - 10, 7], [cx + 12, 5]]) for (let a = 0; a < 6; a++) { rod(img, gx, 136, Math.round(gx + Math.cos(a * 1.05) * gr), Math.round(136 + Math.sin(a * 1.05) * gr), BRS, 3, 1); }
  rod(img, 126, 138, 142, 138, BRS, 4, 3); ringF(img, 144, 138, 5, BRS, 5, 2); img.rect(143, 146, 3, 8, OAK[3]);
  // the central spindle rising to the sun; arms at six heights carrying the planets; a zodiac band on three pillars
  for (let y = 34; y < 117; y++) { img.px(cx - 1, y, BRS[3]); img.px(cx, y, BRS[5]); img.px(cx + 1, y, BRS[4]); }
  ball(img, cx, 30, 9, E.gold, 2); ball(img, cx, 30, 6, BRS, 5); img.px(cx + 2, 27, E.gold[4]); for (let a = 0; a < 8; a++) { const ang = a * Math.PI / 4; img.px(Math.round(cx + Math.cos(ang) * 12), Math.round(30 + Math.sin(ang) * 12), BRS[4]); }
  const planets = [[106, -1, 22, E.stone, 3, 3], [96, 1, 32, E.gold, 2, 4], [84, -1, 44, E.sky, 4, 4], [72, 1, 54, E.carpet, 3, 3], [56, -1, 64, E.hall, 4, 7], [46, 1, 70, E.hall, 3, 5]];
  for (const [y, side, len, R, b, r] of planets) { const x1 = cx + side * len; rod(img, cx, y, x1, y, BRS, 4, 2); img.rect(cx - 3, y - 2, 7, 5, BRS[4]); img.hline(cx - 3, cx + 3, y - 2, BRS[6]); img.vline(x1, y + 1, y + 6 - 6 + 2, BRS[3]);
    ball(img, x1, y - r + 1, r, R, b); }
  // Earth's moon on a little arm, Jupiter's two moons, Saturn's ring edge-on
  rod(img, cx - 44, 84 - 3, cx - 44, 76, BRS, 3, 1); ball(img, cx - 44, 73, 2, E.stone, 4); ball(img, cx - 70 + 0, 56 - 12 + 0, 0, E.stone, 4);
  ball(img, cx - 56 - 11, 40, 2, E.stone, 4); ball(img, cx - 56 + 10, 44, 1, E.stone, 4); img.px(cx - 56 + 12, 50, E.stone[4]);
  img.hline(cx + 46 - 11, cx + 46 + 11, 46 - 5 + 2, E.gold[2]); img.hline(cx + 46 - 11, cx + 46 + 11, 46 - 4 + 2, E.gold[1]); img.hline(cx + 46 - 8, cx + 46 + 8, 46 - 6 + 2, E.gold[3]);
  img.hline(cx - 56 - 3, cx - 56 + 3, 56 - 5, E.earth[3]); img.hline(cx - 56 - 4, cx - 56 + 4, 56 - 6, E.earth[2]);
  for (const x of [26, 128]) { img.vline(x, 98, 116, BRS[3]); img.vline(x + 1, 98, 116, BRS[5]); } img.hline(24, 131, 96, BRS[5]); img.hline(24, 131, 97, BRS[4]); img.hline(24, 131, 98, BRS[2]); for (let x = 26; x < 130; x += 6) img.px(x, 97, BRS[6]);
  return { img: done(img) }; }

function scrollWallLadder() { const W = 164, H = 206, img = new Img(W, H), cols = 10, rows = 12, cw = 14, rh = 15, x0 = 10, y0 = 14;
  block(img, 4, 4, 156, 10, OAK, 4, { hi: 2 }); img.hline(4, 159, 4, OAK[5]); block(img, 6, 14, 152, 184, OAK, 3, { hi: 1 }); block(img, 2, 198, 160, 8, OAK, 3, { hi: 1 });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + c * cw, y = y0 + r * rh, k = hash(r, c, 9);
    img.rect(x, y, cw - 1, rh - 1, OAK[0]); img.hline(x, x + cw - 2, y, OAK[1]); img.vline(x + cw - 2, y, y + rh - 2, OAK[1]);
    const n = k < 0.15 ? 0 : k < 0.5 ? 1 : k < 0.85 ? 2 : 3;
    const spot = n === 1 ? [[6, 7]] : n === 2 ? [[4, 7], [9, 7]] : n === 3 ? [[3, 10], [8, 10], [6, 4]] : [];
    for (const [dx, dy] of spot) { const sx = x + dx, sy = y + dy, rr = 3; for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const d = Math.hypot(i, j); if (d <= rr + 0.3) img.px(sx + i, sy + j, d < 1 ? E.earth[2] : d < 1.9 ? E.wax[1] : d < 2.5 ? E.wax[0] : (i - j) > 2 ? E.wax[2] : E.wax[1]); } if (hash(dx, r, c) > 0.8) { img.hline(sx - 3, sx + 3, sy + 4, E.carpet[3]); } } }
  // brass rails with label cards between every three rows, and ring pulls for sliding frames
  for (let r = 3; r < rows; r += 3) { const y = y0 + r * rh - 2; img.hline(8, 157, y, BRS[6]); img.hline(8, 157, y + 1, BRS[4]); img.hline(8, 157, y + 2, BRS[2]); for (let c = 0; c < cols; c += 2) { img.rect(x0 + c * cw + 4, y, 7, 3, E.wax[1]); img.hline(x0 + c * cw + 5, x0 + c * cw + 9, y + 1, E.earth[3]); } }
  // the leaning ladder: oak rails, rungs every 15, iron shoes, its top resting under a brass hook at the cornice
  const lean = 8; ladder(img, 112, 204, 26, 196, lean, 15, OAK, 4); for (const dx of [0, 23]) { img.rect(112 + dx - 1, 204, 5, 3, I[2]); img.hline(112 + dx - 1, 112 + dx + 3, 204, I[4]); }
  for (const dx of [1, 24]) { const xx = 112 + dx + lean; img.rect(xx, 6, 3, 7, I[3]); img.vline(xx + 2, 6, 12, I[5]); img.px(xx + 1, 5, BRS[6]); }
  return { img: done(img) }; }

function periodicalRack() { const W = 134, H = 156, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(4, 14, 8, 142, 1); sh.rect(86, 14, 8, 142, 1); sh.rect(2, 10, 94, 6, 2); sh.rect(2, 148, 94, 8, 3); sh.rect(8, 6, 82, 4, 2);
  render(img, sh, { 1: cy(OAK, 3), 2: bx(OAK, 4), 3: bx(OAK, 3) });
  // a crest on the top rail: a small bell between two books
  for (let j = -4; j <= 6; j++) for (let i = -4; i <= 4; i++) { const hw = j < 0 ? 2 + (j + 4) * 0.5 : 4 + (j > 4 ? 1 : 0); if (Math.abs(i) <= hw && j >= -4) img.px(49 + i, 3 + j - 3, BRS[3 + (i > 1 ? 2 : i < -1 ? -1 : 1) + (j === 6 ? -1 : 0)]); }
  // four sloping tiers: a back board, a ledge lip; journals lean on the board, their covers fanned and each a different colour with a title band and a plate
  for (let t = 0; t < 4; t++) { const y = 20 + t * 32; img.rect(12, y, 74, 26, OAK[0]); img.hline(12, 85, y, OAK[1]);
    for (let k = 0; k < 7; k++) { const x = 13 + k * 10 + (t % 2) * 1, set = BKS[(hash(t, k, 3) * BKS.length) | 0], w = 10; for (let j = 0; j < 22; j++) for (let i = 0; i < w - 1; i++) img.px(x + i, y + 3 + j, idx(set[0], set[1] + (i === 0 ? -1 : i === w - 2 ? 1 : 0) + (j < 1 ? 1 : 0))); img.rect(x + 1, y + 6, w - 3, 3, E.wax[hash(t, k, 4) > 0.5 ? 1 : 2]); img.hline(x + 2, x + w - 4, y + 7, E.earth[3]);
      const mark = hash(t, k, 5); if (mark > 0.5) { img.rect(x + 2, y + 12, 5, 5, E.wax[0]); img.rect(x + 3, y + 13, 3, 3, idx(set[0], set[1] + 2)); } else { for (let q = 12; q < 20; q += 3) img.hline(x + 1, x + w - 4, y + q, E.wax[0]); } }
    block(img, 10, y + 21, 78, 6, OAK, 4, { hi: 2 }); img.hline(10, 87, y + 21, OAK[5]); img.rect(40, y + 22, 18, 3, BRS[4]); img.hline(40, 57, y + 22, BRS[6]); img.rect(42, y + 23, 14, 1, E.wax[1]); }
  // a hanger rail beside it: three newspapers folded over wooden rods, hung from a bracket on chains
  block(img, 100, 8, 30, 5, OAK, 4); chainV(img, 104, 13, 24, I); chainV(img, 126, 13, 24, I); rod(img, 102, 24, 128, 24, OAK, 3, 3);
  for (let k = 0; k < 3; k++) { const x = 102 + k * 9; for (let j = 0; j < 100 - k * 8; j++) for (let i = 0; i < 8; i++) img.px(x + i, 26 + j, i === 3 || i === 4 ? E.wax[0] : E.wax[j < 1 ? 2 : (hash(i >> 1, j >> 2, k) > 0.85 ? 0 : 1)]); for (let y = 30; y < 118 - k * 8; y += 3) { img.hline(x + 1, x + 2, y, E.earth[3]); img.hline(x + 5, x + 6, y + 1, E.earth[3]); } }
  img.rect(112, 8, 3, 3, BRS[4]); return { img: done(img) }; }

function librarianCounter() { const W = 204, H = 132, img = new Img(W, H), sh = new Shape(W, H);
  // the counter: a long moulded top with a brass edge, a front of arched panels, a plinth; a brass-faced end post
  sh.rect(4, 88, 196, 8, 1); sh.rect(8, 96, 188, 30, 2); sh.rect(4, 126, 196, 6, 3);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3, { hi: 1 }), 3: bx(OAK, 3) });
  img.hline(4, 199, 88, BRS[6]); img.hline(4, 199, 89, BRS[4]); img.hline(5, 198, 95, OAK[1]); img.hline(4, 199, 126, OAK[5]);
  for (let k = 0; k < 9; k++) { const x = 12 + k * 20; img.rect(x, 100, 16, 22, OAK[0]); for (let j = 0; j < 22; j++) for (let i = 0; i < 16; i++) { const top = j < 5 ? Math.round(Math.max(0, 5 - Math.sqrt(Math.max(0, 8 * 8 - (i - 7.5) ** 2)) * 0.6)) : 0; if (j < top) continue; const edge = i === 0 || j === 21 ? 1 : i === 15 || j === top ? 5 : 3; img.px(x + i, 100 + j, OAK[edge === 1 ? 1 : edge === 5 ? 4 : 3]); } img.rect(x + 3, 106, 10, 12, OAK[2]); img.hline(x + 3, x + 12, 106, OAK[4]); }
  // the wicket: an iron and brass lattice cage over the left third, a pass-through window with a brass sill and a shut hinged shutter above
  const gx = 8, gw = 74, gy = 14; block(img, gx, gy, gw, 6, OAK, 4, { hi: 2 }); for (const x of [gx, gx + gw - 5]) { block(img, x, gy, 5, 76, OAK, 3, { hi: 1 }); }
  for (let y = gy + 6; y < 86; y++) for (let x = gx + 5; x < gx + gw - 5; x++) img.px(x, y, E.deep[1]);
  for (let y = gy + 6; y < 86; y++) for (let x = gx + 5; x < gx + gw - 5; x++) { const a = (x - gx + (y - gy)) % 9 === 0, b = (x - gx - (y - gy) + 400) % 9 === 0; if (a || b) img.px(x, y, (x + y) % 2 ? BRS[3] : BRS[4]); }
  block(img, gx + 5, 58, gw - 10, 4, BRS, 4, { hi: 2 }); img.hline(gx + 5, gx + gw - 6, 58, BRS[6]);
  block(img, gx + 14, 22, gw - 28, 28, OAK, 3, { hi: 1 }); img.rect(gx + 18, 26, gw - 36, 20, OAK[2]); img.hline(gx + 18, gx + gw - 19, 26, OAK[4]); img.rect(gx + gw / 2 - 3, 36, 6, 3, BRS[4]); img.hline(gx + gw / 2 - 3, gx + gw / 2 + 2, 36, BRS[6]);
  for (const y of [24, 48]) for (const x of [gx + 16, gx + gw - 18]) { img.px(x, y, BRS[6]); img.px(x + 1, y + 1, BRS[2]); }
  // on the counter: a brass service bell with a plunger, a ledger with quill and ink, a stack of returned books, a green-shaded lamp, a stamp and pad
  const bx2 = 106; for (let j = 0; j < 9; j++) { const hw = j < 2 ? 2 + j : 4 + j * 0.65; for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) if (Math.abs(i) <= hw) img.px(bx2 + i, 78 + j - 0, BRS[Math.max(1, Math.min(6, 4 + (i > hw * 0.4 ? 2 : i < -hw * 0.4 ? -1 : 1) - (j === 8 ? 1 : 0)))]); } img.rect(bx2 - 7, 85, 15, 3, BRS[3]); img.hline(bx2 - 7, bx2 + 7, 85, BRS[5]); img.vline(bx2, 73, 78, BRS[5]); img.px(bx2, 72, BRS[6]); img.px(bx2 - 1, 72, BRS[4]); img.px(bx2 + 1, 72, BRS[4]);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 34; i++) img.px(126 + i, 83 + j, j === 0 ? idx(CP, 3) : j === 4 ? idx(CP, 1) : E.wax[i % 33 === 0 ? 0 : 1]); img.hline(127, 158, 85, E.earth[3]);
  flatStack(img, 172, 88, 26, 4, 7, 5);
  rod(img, 147, 82, 150, 72, E.wax, 1, 1); img.rect(160, 80, 5, 3, I[2]); img.hline(160, 164, 80, I[5]);
  img.rect(176, 66, 4, 6, BRS[4]); // the lamp on its brass foot: a green shade, the flame inside
  img.rect(186, 70, 3, 18, BRS[4]); img.vline(188, 70, 87, BRS[6]); img.rect(182, 86, 11, 2, BRS[3]); const g = new Shape(W, H); g.turn(188, [[56, 3], [60, 6], [68, 9], [74, 12], [78, 13]], 1); render(img, g, { 1: { R: E.grass, b: 4, mode: 'cyl', hi: 1 } });
  for (let y = 64; y < 78; y++) for (let x = 178; x < 200; x++) if (img.a(x, y) && Math.abs(x - 188) < 3 + (y - 64) * 0.35) img.px(x, y, E.glassG[y > 73 ? 2 : 3]);
  img.rect(185, 53, 6, 4, BRS[4]); img.hline(185, 190, 53, BRS[6]);
  // a notice plaque on the counter's front
  img.rect(84, 110, 36, 8, BRS[4]); img.hline(84, 119, 110, BRS[6]); img.hline(88, 114, 114, BRS[1]); img.hline(92, 110, 116, BRS[2]);
  return { img: done(img), flames: [[188, 66]] }; }
export const ITEMS = [
  { k: 'orrery', title: 'Brass orrery: planets on arms around a sun, over an oak gear drum', at: 'floor', paint: orrery },
  { k: 'scroll_wall_ladder', title: 'Wall of one hundred and twenty scroll cubbies with a leaning ladder', at: 'floor', layer: 'back', paint: scrollWallLadder },
  { k: 'periodical_rack', title: 'Four-tier periodical rack with a newspaper hanger rail', at: 'floor', paint: periodicalRack },
  { k: 'librarian_counter', title: "Librarian's counter with a wicket cage, a bell and a green lamp", at: 'floor', paint: librarianCounter },
];
