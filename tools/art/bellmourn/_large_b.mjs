// Bellmourn large B: the east gatehouse, the market cross, the merchant's stone-and-oak house, the baker's shopfront.
//  gatehouse_arch 230x222 | market_cross 112x152 | merchant_house 172x216 | baker_shopfront 164x150
import { Img, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, GO, done, slab, rod, bell, lantern, curl, boards, barrel, plaster, post, rail, strut, framed, roofFill, ridgeCap, eaveShade, gableMask, barge, litWindow, doorway, step, chimney, blocks, corbel, bellBoard, ell, cartWheel, chainV, ball, band, wicker } from './_large_kit.mjs';

function gatehouse() { const W = 230, H = 222, img = new Img(W, H), F = H, cx = 115;
  const tw = 66, bx0 = 66, bx1 = 164;
  // two towers and the gate block between, all in town ashlar in 10 px courses
  blocks(img, 0, 24, tw, F - 24, { ch: 10, b: 4, seed: 41, lichen: 5 }); blocks(img, W - tw, 24, tw, F - 24, { ch: 10, b: 4, seed: 42, lichen: 5 });
  blocks(img, bx0, 70, bx1 - bx0, F - 70, { ch: 10, b: 5, seed: 43, lichen: 3 });
  // east face of each tower lit, west face dark: a vertical quoin strip
  for (const x0 of [0, W - tw]) for (let y = 24; y < F; y++) { for (let i = 0; i < 4; i++) img.px(x0 + i, y, ST[(Math.floor(y / 10) % 2 ? 3 : 2)]); for (let i = 0; i < 3; i++) img.px(x0 + tw - 1 - i, y, ST[(Math.floor(y / 10) % 2 ? 6 : 5)]); }
  // battlements: merlons 14 tall, 14 wide, on a corbelled course; the towers rise to 24
  for (const x0 of [0, W - tw]) { for (let x = x0; x < x0 + tw; x++) { img.px(x, 24, ST[2]); img.px(x, 25, ST[1]); } for (let k = 0; k < 5; k++) { const mx = x0 + 2 + k * 13; for (let y = 8; y < 24; y++) for (let x = mx; x < mx + 8; x++) img.px(x, y, ST[(y === 8 ? 7 : x > mx + 5 ? 6 : x < mx + 1 ? 3 : 5) - (y > 20 ? 1 : 0)]); for (let x = mx; x < mx + 8; x++) img.px(x, 23, ST[2]); }
    for (let x = x0; x < x0 + tw; x++) { img.px(x, 26, ST[7]); img.px(x, 27, ST[5]); img.px(x, 28, ST[2]); } }
  // the gate block top: a wall walk between the towers with its own parapet and merlons
  for (let k = 0; k < 4; k++) { const mx = bx0 + 6 + k * 24; for (let y = 54; y < 70; y++) for (let x = mx; x < mx + 14; x++) img.px(x, y, ST[(y === 54 ? 7 : x > mx + 10 ? 6 : x < mx + 2 ? 3 : 5) - (y > 66 ? 1 : 0)]); }
  for (let x = bx0 - 2; x < bx1 + 2; x++) { img.px(x, 70, ST[7]); img.px(x, 71, ST[5]); img.px(x, 72, ST[2]); img.px(x, 73, DP[2]); }
  for (let x = bx0; x < bx1; x++) { img.px(x, 69, ST[2]); }
  // machicolations: a row of corbels under the walk with dark slots between
  for (let k = 0; k < 8; k++) { const mx = bx0 + 3 + k * 12; for (let j = 0; j < 8; j++) for (let x = mx; x < mx + 5; x++) img.px(x, 74 + j, ST[(j < 2 ? 5 : 4) + (x > mx + 2 ? 1 : 0) - (j > 5 ? 1 : 0)]); for (let j = 0; j < 8; j++) for (let x = mx + 5; x < mx + 12; x++) if (x < bx1 - 1) img.px(x, 74 + j, DP[j < 4 ? 1 : 0]); }
  // the arch: passage 72 wide, 100 high at the crown; a ring of voussoirs, deep jambs, the portcullis slot and its grooves
  const r = 36, acx = cx, top = F - 104, spring = top + r;
  const inArch = (X, Y, rr) => Y >= spring ? Math.abs(X + 0.5 - acx) < rr : Math.hypot(X + 0.5 - acx, Y + 0.5 - spring) < rr;
  for (let Y = top - 16; Y < F; Y++) for (let X = bx0; X < bx1; X++) { if (inArch(X, Y, r)) { img.px(X, Y, DP[Y < spring - 8 ? 1 : 0]); continue; }
    if (inArch(X, Y, r + 12)) { let t; if (Y >= spring) { const left = X + 0.5 < acx, c = Math.floor((Y - spring) / 10); t = 4 + (c % 2 ? 0 : 1) + (left ? -1 : 1); if ((Y - spring) % 10 === 9) t = 2; if ((left ? X === acx - r - 12 : X === acx + r + 11)) t = 2; if ((Y - spring) % 10 === 0) t += 1; }
      else { const a = Math.atan2(Y + 0.5 - spring, X + 0.5 - acx), bin = Math.floor((a + Math.PI) / (Math.PI / 12)), fr = (a + Math.PI) / (Math.PI / 12) - bin, d = Math.hypot(X + 0.5 - acx, Y + 0.5 - spring); t = 4 + (bin % 2 ? 0 : -1) + (a > -Math.PI / 2 ? 1 : 0); if (fr < 0.1) t = 2; if (d > r + 11) t = 2; if (d < r + 1.2) t -= 1; }
      img.px(X, Y, idx(ST, t)); } }
  // keystone with a carved bell
  for (let y = top - 14; y < top - 2; y++) for (let x = acx - 6; x < acx + 7; x++) img.px(x, y, ST[x > acx + 3 ? 6 : x < acx - 4 ? 3 : 5]); for (let x = acx - 6; x < acx + 7; x++) { img.px(x, top - 14, ST[7]); img.px(x, top - 3, ST[2]); }
  const BELL = ['..xx..', '.xxxx.', '.xxxx.', 'xxxxxx', 'xxxxxx']; BELL.forEach((row, j) => { for (let i = 0; i < 6; i++) if (row[i] === 'x') img.px(acx - 3 + i, top - 12 + j * 2, ST[1]), img.px(acx - 3 + i, top - 11 + j * 2, ST[1]); });
  // the reveal: the dark passage with a lighter far end, the portcullis slot as a vertical groove each side and a black slit at the crown
  for (let Y = spring - 6; Y < F; Y++) { const g = acx - r + 6, g2 = acx + r - 8; img.px(g, Y, DP[0]); img.px(g + 1, Y, DP[0]); img.px(g + 2, Y, ST[1]); img.px(g2, Y, DP[0]); img.px(g2 + 1, Y, DP[0]); img.px(g2 - 1, Y, ST[1]); }
  for (let X = acx - r + 6; X < acx + r - 6; X++) { img.px(X, top + 6, DP[0]); img.px(X, top + 7, DP[0]); }
  for (let X = acx - r; X < acx + r; X++) img.px(X, F - 1, WD[1]);
  for (let Y = F - 6; Y < F; Y++) for (let X = acx - r; X < acx + r; X++) img.px(X, Y, ST[Y === F - 6 ? 4 : 2]);
  // arrow slits and a guard-room window in each tower
  for (const x0 of [0, W - tw]) { for (const y of [48, 100]) for (let j = 0; j < 20; j++) for (let i = 0; i < 4; i++) img.px(x0 + 30 + i, y + j, DP[j < 3 ? 1 : 0]); for (const y of [48, 100]) { for (let i = -1; i < 5; i++) { img.px(x0 + 30 + i, y - 1, ST[6]); img.px(x0 + 30 + i, y + 20, ST[2]); } for (let j = 0; j < 20; j++) { img.px(x0 + 29, y + j, ST[2]); img.px(x0 + 34, y + j, ST[6]); } }
    for (let j = 0; j < 14; j++) for (let i = 0; i < 9; i++) img.px(x0 + 28 + i, 140 + j, FL[j < 4 ? 3 : j < 10 ? 2 : 1]); for (let j = 0; j < 14; j++) { img.px(x0 + 32, 140 + j, WD[2]); } for (let i = 0; i < 9; i++) { img.px(x0 + 28 + i, 146, WD[2]); img.px(x0 + 28 + i, 139, ST[6]); img.px(x0 + 28 + i, 154, ST[5]); img.px(x0 + 28 + i, 155, ST[2]); } for (let j = 0; j < 14; j++) { img.px(x0 + 27, 140 + j, ST[2]); img.px(x0 + 37, 140 + j, ST[6]); } }
  // a banner on the right tower: blue field and a bronze bell, hung from a pole
  for (let y = 0; y < 26; y++) { img.px(W - 20, y, WD[3]); img.px(W - 19, y, WD[5]); } for (let j = 0; j < 22; j++) for (let x = W - 40; x < W - 20; x++) img.px(x, 2 + j - (j > 17 ? Math.round((x - (W - 40)) * 0.2) : 0), GL[(j < 2 ? 3 : 2) + (x > W - 24 ? 1 : 0)]);
  bell(img, W - 30, 7, 9, 10, BZ, 4);
  // lanterns on iron brackets at the jambs, flames at about 80 over the floor
  const f1 = lantern(img, bx0 + 5, F - 94, 9, 15), f2 = lantern(img, bx1 - 14, F - 94, 9, 15);
  for (const x of [bx0 + 9, bx1 - 10]) for (let y = F - 79; y < F - 72; y++) img.px(x, y, I[3]);
  return { img: done(img), flames: [f1, f2] }; }

function marketCross() { const W = 112, H = 152, img = new Img(W, H), F = H, cx = 56;
  // three low steps (6 px risers, decor), a plinth block with four carved panels, a tapering shaft, a capital and a cross head with a bell
  for (let k = 0; k < 3; k++) { const hw = 50 - k * 8, y = F - (k + 1) * 6; for (let j = 0; j < 6; j++) for (let x = cx - hw; x < cx + hw; x++) { let t = 4 + (j === 0 ? 3 : j === 5 ? -2 : 0) + (x > cx + hw - 4 ? 1 : 0) + (x < cx - hw + 2 ? -1 : 0) + (hash(x >> 3, k, 3) > 0.85 && j > 0 ? 1 : 0); img.px(x, y + j, idx(ST, t)); } for (let x = cx - hw + 6; x < cx + hw - 6; x += 14) for (let j = 1; j < 5; j++) img.px(x, y + j, ST[2]); }
  const py = F - 18 - 30, ph = 30, pw = 32;
  for (let j = 0; j < ph; j++) for (let x = cx - pw / 2; x < cx + pw / 2; x++) { let t = 5 + (j < 2 ? 2 : 0) + (x > cx + pw / 2 - 4 ? 1 : 0) - (x < cx - pw / 2 + 3 ? 1 : 0) - (j > ph - 3 ? 1 : 0); img.px(x, py + j, idx(ST, t)); }
  for (const px of [cx - 12, cx + 2]) for (let j = 5; j < ph - 5; j++) for (let i = 0; i < 9; i++) { const e = i === 0 || i === 8 || j === 5 || j === ph - 6; img.px(px + i, py + j, ST[e ? (i === 8 || j === 5 ? 6 : 2) : 3]); }
  for (let x = cx - pw / 2 - 3; x < cx + pw / 2 + 3; x++) { img.px(x, py - 3, ST[7]); img.px(x, py - 2, ST[6]); img.px(x, py - 1, ST[5]); img.px(x, py, ST[2]); } for (let x = cx - pw / 2 - 2; x < cx + pw / 2 + 2; x++) { img.px(x, py + ph, ST[2]); img.px(x, py + ph + 1, ST[1]); }
  // a carved bell on the front panel
  const BELL = ['..xx..', '.xxxx.', '.xxxx.', 'xxxxxx', 'xxxxxx']; BELL.forEach((row, j) => { for (let i = 0; i < 6; i++) if (row[i] === 'x') { img.px(cx - 10 + i, py + 9 + j * 2, ST[1]); img.px(cx - 10 + i, py + 10 + j * 2, ST[1]); } });
  // the shaft: tapering octagonal, banded across its width, 62 px
  const sy0 = py - 4 - 62, sh = 62;
  for (let j = 0; j < sh; j++) { const hw = 6.5 - j * 0 + (1 - j / sh) * -1.5 + 1.5, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); img.px(x, sy0 + j + 4, idx(ST, 4 + cylTone(u) + (hash(j >> 3, 1, 2) > 0.9 ? -1 : 0))); } }
  for (let j = 0; j < 4; j++) for (let x = cx - 9; x < cx + 9; x++) img.px(x, sy0 + 62 + 4 + j - 4 + 0 - 0, 0);
  for (let x = cx - 10; x < cx + 10; x++) { img.px(x, py - 8, ST[6]); img.px(x, py - 7, ST[4]); img.px(x, py - 6, ST[2]); }
  for (const y of [sy0 + 22, sy0 + 40]) for (let x = cx - 8; x < cx + 8; x++) { img.px(x, y, ST[x > cx ? 6 : 3]); img.px(x, y + 1, ST[2]); }
  // the capital and the cross head: a Latin cross with a ball boss at the crossing
  for (let j = 0; j < 8; j++) { const hw = 6 + j * 0.8; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, sy0 - 4 + j, idx(ST, 4 + (j === 0 ? 3 : 0) + (x > cx ? 1 : -1) - (j > 6 ? 1 : 0))); }
  for (let y = 0; y < 28; y++) for (let x = cx - 3; x < cx + 3; x++) { const yy = sy0 - 38 + y + 4 - 4; img.px(x, sy0 - 28 + y - 4, ST[x > cx + 1 ? 6 : x < cx - 1 ? 3 : 5]); }
  for (let y = sy0 - 22; y < sy0 - 15; y++) for (let x = cx - 12; x < cx + 12; x++) img.px(x, y, ST[y === sy0 - 22 ? 7 : x > cx + 8 ? 6 : x < cx - 8 ? 3 : 5]);
  for (let y = sy0 - 28; y < sy0 - 15; y++) { img.px(cx - 2, y, ST[4]); }
  ball(img, cx, sy0 - 19, 5, ST, 5);
  for (let k = -3; k <= 3; k++) { img.px(cx - 12 + 0, sy0 - 21 + (k > 0 ? 0 : 0), ST[6]); }
  return done(img); }

function merchantHouse() { const W = 172, H = 216, img = new Img(W, H), F = H, cx = 86;
  // a stone ground storey, an oak-framed jettied upper storey, a steep tiled gable with a loading door and a hoist beam
  const gx0 = 10, gx1 = 162, ux0 = 2, ux1 = 170, gTop = F - 94, eave = F - 94 - 82, rise = 44;
  // gable first (roof tiles around, plaster inside)
  const roofM = gableMask(cx, eave + 2, 88, rise + 6);
  roofFill(img, 0, 0, W, eave + 4, 'clay', (X, Y) => gableMask(cx, eave + 4, 90, rise + 10)(X, Y + 0) && !gableMask(cx, eave + 2, 82, rise)(X, Y), 9);
  const gm = gableMask(cx, eave + 2, 82, rise);
  for (let y = 0; y < eave + 4; y++) for (let x = 0; x < W; x++) if (gm(x, y)) img.px(x, y, idx(PL, 6));
  barge(img, cx, eave + 2, 82, rise, 4, 4);
  // timbering in the gable and an attic loading door with a hoist beam
  post(img, cx - 2, 14, 5, eave - 12, 3); rail(img, ux0 + 8, eave - 3, ux1 - ux0 - 16, 5, 3); rail(img, cx - 40, eave - 22, 81, 4, 3);
  strut(img, cx - 40, eave - 3, cx - 24, eave - 21, 3, 3); strut(img, cx + 40, eave - 3, cx + 24, eave - 21, 3, 3);
  for (let j = 0; j < 22; j++) for (let x = cx - 9; x < cx + 9; x++) img.px(x, eave - 44 + j + 8, DP[j < 3 ? 1 : 0]); for (let x = cx - 11; x < cx + 11; x++) { img.px(x, eave - 36, WD[4]); img.px(x, eave - 35, WD[2]); } for (let y = eave - 36; y < eave - 14; y++) { img.px(cx - 11, y, WD[2]); img.px(cx + 10, y, WD[4]); }
  for (let x = cx - 2; x < cx + 36; x++) { img.px(x, 18, WD[5]); img.px(x, 19, WD[3]); img.px(x, 20, WD[1]); } for (let k = 0; k < 14; k++) { img.px(cx + 4 + k, 31 - k, WD[3]); } for (let y = 20; y < 28; y++) { img.px(cx + 34, y, I[3]); } img.px(cx + 33, 28, I[5]); img.px(cx + 34, 29, I[4]); img.px(cx + 35, 28, I[3]);
  ridgeCap(img, cx - 5, 6, 10, EA, 4);
  chimney(img, 20, 6, 16, 42, 7);
  // upper storey in oak and plaster, three windows
  framed(img, ux0, eave + 3, ux1 - ux0, 80 - 3, { seed: 5, b: 6, t: 5, posts: [0, 50, 117, ux1 - ux0 - 5], rails: [0, 36, 74], braces: [[5, 76, 19, 62], [55, 76, 43, 62], [117, 76, 105, 62], [ux1 - ux0 - 5, 76, ux1 - ux0 - 20, 62]] });
  litWindow(img, 18, eave + 12, 26, 36, { cols: 2, rows: 3, lit: true, lintel: true, shutters: E.glass, sw: 13 }); litWindow(img, 74, eave + 12, 24, 36, { cols: 2, rows: 3, lit: true, lintel: true }); litWindow(img, 132, eave + 12, 26, 36, { cols: 2, rows: 3, lit: false, lintel: true });
  rail(img, ux0 - 2, gTop - 8, ux1 - ux0 + 4, 7, 3); for (let x = ux0 - 2; x < ux1 + 2; x++) { img.px(x, gTop - 1, DP[1]); img.px(x, gTop, DP[2]); }
  for (const x of [ux0 + 3, 46, 120, ux1 - 12]) corbel(img, x, gTop, 9, 8);
  // the stone ground storey with an arched-head door and two small barred windows
  blocks(img, gx0, gTop + 1, gx1 - gx0, F - gTop - 1, { ch: 10, b: 4, seed: 51, lichen: 4 });
  for (let y = gTop + 1; y < F; y++) { for (let i = 0; i < 3; i++) { img.px(gx0 + i, y, ST[(Math.floor(y / 10) % 2 ? 6 : 5) - 0]); img.px(gx1 - 3 + i, y, ST[Math.floor(y / 10) % 2 ? 3 : 2]); } }
  const dw = 58, dx = cx - dw / 2;
  doorway(img, dx, F - 82, dw, 82, { jt: 7, lt: 10, stone: true });
  for (let j = 0; j < 3; j++) for (let x = dx - 4; x < dx + dw + 4; x++) img.px(x, F - 85 + j, ST[j === 0 ? 7 : j === 1 ? 5 : 2]);
  step(img, dx - 3, F - 4, dw + 6, 4);
  // a flat painted sign over the door: scales on a blue field
  for (let j = 0; j < 15; j++) for (let x = cx - 26; x < cx + 26; x++) img.px(x, F - 112 + j, j === 0 ? WD[4] : j === 14 ? WD[1] : (x === cx - 26 || x === cx + 25) ? WD[2] : GL[j < 3 ? 3 : 2 + (x > cx + 20 ? 1 : 0)]);
  for (let x = cx - 14; x < cx + 15; x++) img.px(x, F - 105, BZ[5]); img.px(cx, F - 106, BZ[6]); for (const sx of [cx - 12, cx + 12]) { for (let k = 0; k < 4; k++) { img.px(sx - 3 + k * 2, F - 103 + (k % 2), BZ[4]); } for (let x = sx - 4; x <= sx + 4; x++) img.px(x, F - 101, BZ[3]); }
  for (let y = F - 106; y < F - 100; y++) img.px(cx, y, BZ[4]);
  litWindow(img, 24, F - 66, 20, 26, { cols: 2, rows: 3, lit: true, lintel: false, sill: true }); litWindow(img, 128, F - 66, 20, 26, { cols: 2, rows: 3, lit: false, lintel: false });
  for (const wx of [24, 128]) for (const bx of [wx + 6, wx + 12]) for (let y = F - 66; y < F - 40; y++) { img.px(bx + (wx === 24 ? 0 : 0), y, I[2]); }
  return done(img); }

function bakerShopfront() { const W = 164, H = 150, img = new Img(W, H), F = H;
  // a single storey shop: stone plinth, green-painted plank dado, bay window with loaves, an awning, a door at the right, a tiled roof band over a painted fascia
  const x0 = 4, x1 = 160;
  roofFill(img, x0 - 4, 0, x1 - x0 + 8, 30, 'clay', null, 17); ridgeCap(img, x0 - 4, 0, x1 - x0 + 8, EA, 4); eaveShade(img, x0 - 4, 30, x1 - x0 + 8);
  chimney(img, 118, 0, 14, 28, 4);
  // fascia board: a long painted board with a bell and the baker's mark, between oak posts
  for (let j = 0; j < 22; j++) for (let x = x0; x < x1; x++) { let t = j < 2 ? 4 : j > 19 ? 1 : 2 + (x > x1 - 5 ? 1 : 0); img.px(x, 34 + j, idx(WD, t)); }
  for (let j = 3; j < 19; j++) for (let x = x0 + 4; x < x1 - 4; x++) img.px(x, 34 + j, GR[j < 5 ? 3 : 2]);
  // loaves and a wheat sheaf painted on the fascia
  for (const cxx of [34, 48, 62]) for (let j = 0; j < 9; j++) { const hw = 6 * Math.sqrt(1 - ((j - 9) / 9.5) ** 2); for (let x = Math.round(cxx - hw); x < Math.round(cxx + hw); x++) img.px(x, 38 + j + 2, WD[(j < 3 ? 5 : j < 6 ? 4 : 3)]); }
  for (let k = 0; k < 5; k++) for (let j = 0; j < 14; j++) { img.px(110 + k * 4 - Math.round(j * 0.2), 56 - 4 - j + 2, BZ[5 - (k % 2)]); }
  bell(img, 90, 38, 12, 13, BZ, 5);
  // the front wall: plaster over a tarred plinth, oak posts
  plaster(img, x0, 56, x1 - x0, F - 56, { seed: 9, b: 6, noEdge: true });
  for (const px of [x0, 82, 112, x1 - 5]) post(img, px, 56, 5, F - 56, 3);
  rail(img, x0, 56, x1 - x0, 5, 3);
  for (let x = x0; x < x1; x++) for (let y = F - 10; y < F; y++) img.px(x, y, ST[y === F - 10 ? 4 : y > F - 4 ? 1 : 2]);
  // the bay window: wide, lit, with shelves of loaves, a sill at 30
  const bx = 18, bw = 62, by = F - 76, bh = 44;
  litWindow(img, bx, by, bw, bh, { cols: 4, rows: 3, lit: true, lintel: true, curtain: false });
  // loaves on the shelf inside the window
  for (const [x, w2] of [[22, 8], [32, 7], [42, 9], [54, 7], [64, 8]]) for (let j = 0; j < 4; j++) for (let i = 0; i < w2 - (j === 0 ? 2 : 0); i++) img.px(x + i + (j === 0 ? 1 : 0), by + bh - 12 + j, WD[j < 1 ? 5 : j < 3 ? 4 : 3]);
  for (let x = bx + 2; x < bx + bw - 2; x++) { img.px(x, by + bh - 8, WD[3]); img.px(x, by + bh - 7, WD[1]); }
  // the awning: a striped canvas band projecting out over the window (valance edge at 92 over the floor), iron arms at the ends
  const ay = F - 112, ah = 22;
  for (let j = 0; j < ah; j++) for (let x = bx - 6; x < bx + bw + 6; x++) { const stripe = Math.floor((x - bx + 6) / 6) % 2; let c; if (j < ah - 6) c = stripe ? idx(CP, 2 + (j < 2 ? 1 : 0)) : idx(MB, 5 - (j > 12 ? 1 : 0)); else { const scallop = (x - bx + 6) % 6; if (j - (ah - 6) > 3 - Math.abs(scallop - 2.5) * 1.1) continue; c = stripe ? idx(CP, 2) : idx(MB, 4); } img.px(x, ay + j, c); }
  for (let x = bx - 6; x < bx + bw + 6; x++) { img.px(x, ay - 1, WD[3]); img.px(x, ay, WD[5]); }
  for (const x of [bx - 6, bx + bw + 4]) for (let y = ay; y < ay + ah + 2; y++) img.px(x, y, I[y < ay + 10 ? 4 : 3]);
  // the door at the right: frame only, oak, and a stoop stone
  doorway(img, 116, F - 80, 42, 80, { jt: 6, lt: 8, warm: false }); step(img, 113, F - 4, 48, 4);
  // a lantern hung on a short chain from the fascia, its flame about 80 over the floor
  for (let y = 57; y < 62; y++) { img.px(97, y, I[3]); img.px(98, y, I[4]); }
  const f = lantern(img, 97, 62, 9, 15);
  return { img: done(img), flames: [f] }; }

export const ITEMS = [
  { k: 'gatehouse_arch', title: 'East gatehouse: two crenellated towers and a machicolated gate block over a 72 px passage, portcullis grooves, bell keystone (frame only, no leaf)', at: 'floor', paint: gatehouse },
  { k: 'market_cross', title: 'Market cross: three low steps, a panelled plinth with a carved bell, tapering shaft, cross head with a boss', at: 'floor', paint: marketCross },
  { k: 'merchant_house', title: 'Merchant\'s house: stone ground storey with a segmental doorway, jettied oak-and-plaster storey, tiled gable with a loading door and hoist', at: 'floor', paint: merchantHouse },
  { k: 'baker_shopfront', title: 'Baker\'s shopfront: loaf-painted fascia, lit bay window of loaves, striped awning, door, bell sign on a bracket', at: 'floor', paint: bakerShopfront },
];
