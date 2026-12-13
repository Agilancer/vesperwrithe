// bgobj batch C: the grand stair, shot, the bombard, the ingot gantry, the war-bell frame, the chandelier of swords.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, OL } from './_bgobj_kit.mjs';
const Bz = E.bronze;

// the grand stair: twelve steps under a red runner, balusters on both flanks, the landing's arched door and its banners
function grandStair() {
  const W = 390, H = 310, img = new Img(W, H), N = 12, sh = 18, y0 = H;
  bricks(img, 118, 6, 272, 84, St, 2, { bw: 24, bh: 12, seed: 8 }); bar(img, 112, 6, 278, 6, 6, St, 4, { ext: 0 });
  const door = roundIn(195, 52, 34); fillIn(img, (x, y) => y >= 24 && y < 84 && door(x, y), (x, y) => idx(Dp, 1 + (y > 70 ? 1 : 0) + (x > 205 ? 0 : 0)));
  for (let a = Math.PI; a <= 2 * Math.PI; a += 0.015) { for (let r = 34; r < 40; r++) img.px(Math.round(195 + Math.cos(a) * r), Math.round(52 + Math.sin(a) * r), idx(St, r > 37 ? 4 : 3)); }
  bigBell(img, 195, 4, 14, G, 3); cloth(img, 128, 14, 22, 56, CP, 2, { shape: swallow, fold: 5 }); cloth(img, 240, 14, 22, 56, CP, 2, { shape: swallow, fold: 5, seed: 5 });
  for (let i = 0; i < N; i++) { const x0 = i * 12, x1 = W - i * 12, yt = y0 - sh * (i + 1), yb = y0 - sh * i;
    for (let y = yt; y < yb; y++) for (let x = x0; x < x1; x++) { let t = y - yt < 4 ? 4.6 : 2 - (y - yt > 12 ? 0.6 : 0);
      if (y - yt < 4) { if (y === yt) t += 0.8; if (x > x1 - 14) t += 0.4; } else { if ((x + i * 17) % 30 === 0) t -= 1; if (hash(x >> 3, i, 3) > 0.9) t += 0.6; } if (x === x0) t -= 1; img.px(x, y, idx(St, t)); }
    const cx0 = 195 - 34, cx1 = 195 + 34; for (let y = yt; y < yb; y++) for (let x = cx0; x < cx1; x++) img.px(x, y, idx(CP, y - yt < 4 ? 3.2 : 1.6 + (x > cx1 - 7 ? 0.6 : 0) + (x < cx0 + 4 ? -0.6 : 0)));
    for (let y = yt; y < yb; y++) { img.px(cx0, y, G[2]); img.px(cx1 - 1, y, G[3]); } }
  // the balustrades along both flanks
  for (const side of [-1, 1]) { const xa = side < 0 ? 4 : W - 4, xb = side < 0 ? 128 : W - 128, ya = y0 - 40, yb = y0 - sh * N - 20;
    const yAt = (x) => ya + ((x - xa) / (xb - xa)) * (yb - ya);
    for (let k = 1; k < 12; k++) { const x = Math.round(xa + ((xb - xa) * k) / 12), yt = Math.round(yAt(x)); const yB = Math.round(yt + 34 + (k % 2 ? 0 : 0)); bar(img, x, yt + 3, x, yt + 30, 5, St, 3.6, { ext: 0 }); bar(img, x, yt + 14, x, yt + 20, 7, St, 3, { ext: 0 }); }
    bar(img, xa, ya + 30, xb, yb + 30, 6, St, 3, { ext: 1 }); bar(img, xa, ya, xb, yb, 9, St, 4, { ext: 1 });
    for (const [nx, ny] of [[xa, ya], [xb, yb]]) { bar(img, nx, ny + 26, nx, ny - 2, 11, St, 3, { ext: 0 }); bar(img, nx, ny - 2, nx, ny - 6, 13, St, 4, { ext: 0 }); sphere(img, nx, ny - 12, 7, St, 4); } }
  return done(img, 1);
}
// shot for the engines: a pyramid of stone, a pyramid of iron, great stone balls in a cradle
function shotPyramids() {
  const W = 300, H = 160, img = new Img(W, H);
  const pyr = (cx, yb, n, r, R, b) => { for (let row = 0; row < n; row++) for (let k = 0; k < n - row; k++) { const x = cx - ((n - row - 1) * r) + k * 2 * r, y = yb - r - row * r * 1.72; sphere(img, x, y, r, R, b + (hash(k, row, 3) > 0.7 ? 0.4 : 0)); } };
  planks(img, 6, 140, 116, 14, Wd, 2, { bh: 7, seed: 3 }); bar(img, 8, 140, 120, 140, 3, Wd, 4); pyr(64, 140, 6, 9, St, 3.4);
  planks(img, 132, 142, 88, 12, Wd, 2, { bh: 6, seed: 4 }); pyr(176, 142, 5, 9, I, 3); for (let i = 0; i < 12; i++) { img.px(150 + i * 6, 142, Wd[3]); }
  // the cradle of great stones
  bar(img, 232, 150, 232, 90, 8, Wd, 2, { grain: 1 }); bar(img, 296, 150, 296, 90, 8, Wd, 3, { grain: 1 }); bar(img, 228, 150, 300, 150, 8, Wd, 2, { grain: 1 }); sphere(img, 250, 134, 14, St, 3); sphere(img, 278, 134, 14, St, 3.4); sphere(img, 264, 108, 14, St, 3.2);
  bar(img, 228, 118, 300, 118, 5, Wd, 3, { grain: 1 }); bar(img, 232, 100, 296, 100, 3, I, 3); rivets(img, [[236, 116], [292, 116], [236, 146], [292, 146]]);
  bar(img, 218, 154, 218, 132, 3, Rg, 2); for (let i = 0; i < 4; i++) img.px(214 + (i % 2) * 8, 134 + i * 4, Rg[1]);
  return done(img, 1);
}
// a pre-gunpowder bombard: hooped staves on a baulk of oak, a stone ball and the wedge beside it
function bombard() {
  const W = 310, H = 172, img = new Img(W, H);
  bar(img, 22, 130, 280, 112, 18, Wd, 2, { grain: 1, seed: 7 }); bar(img, 30, 148, 270, 134, 6, Wd, 1);
  bar(img, 34, 124, 34, 150, 10, Wd, 2); bar(img, 250, 114, 250, 148, 10, Wd, 3);
  const a = Math.atan2(-16, 220), ux = Math.cos(a), uy = Math.sin(a);
  bar(img, 54, 100, 284, 74, 28, I, 3, { ext: 0, grain: 1, gl: 3, seed: 2 }); bar(img, 30, 104, 66, 100, 22, I, 2, { ext: 0 });
  for (let t = 66; t < 280; t += 18) { const x = 54 + (t - 54) * 0.99, y = 100 - (t - 54) * 0.113; bar(img, x - 1, y - 13.5, x + 1, y + 13.5, 4, I, 4, { ext: 0 }); }
  bar(img, 280, 62, 292, 60, 36, I, 3, { ext: 0 }); bar(img, 286, 80, 288, 44, 4, I, 4, { ext: 0 }); rivets(img, [[278, 56], [278, 84]]);
  bar(img, 40, 96, 40, 106, 3, I, 1, { ext: 0 }); img.px(46, 93, I[1]);
  wheel(img, 66, 150, 20, Wd, 2, { n: 8, shod: true, sp: 3 }); wheel(img, 232, 150, 22, Wd, 2, { n: 8, shod: true, ph: 0.2, sp: 3 });
  bar(img, 200, 122, 232, 104, 14, Wd, 3, { grain: 1 }); sphere(img, 118, 156, 13, St, 3); sphere(img, 146, 160, 10, St, 3.4); img.poly([[8, 162], [40, 162], [34, 154]], Wd[3]); bar(img, 8, 164, 40, 164, 3, Wd, 2, { ext: 0 });
  cord(img, 66, 150, 232, 150, Rg, 1, 1);
  return done(img, 1);
}
// a gantry over the casting floor, a chain-block on its beam, an ingot glowing in the tongs
function gantry() {
  const W = 320, H = 345, img = new Img(W, H);
  bar(img, 24, 340, 296, 340, 10, Wd, 2, { grain: 1 }); bar(img, 40, 50, 40, 338, 16, Wd, 2, { grain: 1, seed: 3 }); bar(img, 280, 50, 280, 338, 16, Wd, 3, { grain: 1, seed: 4 });
  bar(img, 40, 300, 84, 244, 8, Wd, 2, { grain: 1 }); bar(img, 280, 300, 236, 244, 8, Wd, 3, { grain: 1 }); bar(img, 40, 108, 84, 60, 8, Wd, 2); bar(img, 280, 108, 236, 60, 8, Wd, 3);
  bar(img, 14, 40, 306, 40, 20, Wd, 3, { grain: 1, seed: 9, rings: 23 }); for (const x of [40, 280]) { bar(img, x - 14, 40, x + 14, 40, 22, I, 2, { ext: 0 }); rivets(img, [[x - 9, 36], [x + 9, 36], [x - 9, 46], [x + 9, 46]]); } bar(img, 10, 50, 310, 50, 4, I, 2, { ext: 0 });
  const tx = 176; bar(img, tx - 16, 58, tx + 16, 58, 6, I, 3, { ext: 0 }); wheel(img, tx - 12, 67, 7, I, 3, { n: 6, rim: 2, sp: 1, hub: 3 }); wheel(img, tx + 12, 67, 7, I, 3, { n: 6, rim: 2, sp: 1, hub: 3, ph: 0.5 });
  bar(img, tx - 14, 68, tx - 14, 100, 6, Wd, 3, { grain: 1 }); bar(img, tx + 14, 68, tx + 14, 100, 6, Wd, 3, { grain: 1 }); bar(img, tx - 16, 96, tx + 16, 96, 10, I, 2, { ext: 0 }); ring(img, tx, 108, 7, 11, I, 4);
  chainV(img, tx, 118, 176); ring(img, tx, 182, 4, 7, I, 4);
  bar(img, tx - 30, 196, tx + 30, 196, 4, I, 3, { ext: 0 }); bar(img, tx - 28, 198, tx - 4, 216, 5, I, 3, { ext: 0 }); bar(img, tx + 28, 198, tx + 4, 216, 5, I, 3, { ext: 0 }); bar(img, tx, 188, tx - 28, 196, 3, I, 3, { ext: 0 }); bar(img, tx, 188, tx + 28, 196, 3, I, 3, { ext: 0 });
  img.rect(tx - 34, 216, 68, 20, FL[2]); for (let y = 216; y < 236; y++) for (let x = tx - 34; x < tx + 34; x++) img.px(x, y, idx(FL, y < 219 ? 4 : y < 226 ? 3 : y < 232 ? 2 : 1) - 0 === FL[1] && x < tx - 20 ? FL[0] : idx(FL, y < 219 ? 4 : y < 226 ? 3 : y < 232 ? 2 : 1));
  bar(img, tx - 14, 234, tx - 30, 236, 3, I, 2, { ext: 0 });
  const wx = 70, wy = 190; wheel(img, wx, wy, 22, Wd, 2, { n: 6, hub: 6, sp: 3 }); bar(img, wx, wy, wx - 18, wy + 16, 4, I, 3); sphere(img, wx - 18, wy + 16, 4, I, 3); chainS(img, 56, 160, tx - 30, 118, I, 3);
  planks(img, 120, 292, 150, 50, Wd, 1, { bh: 10, seed: 3 }); bricks(img, 130, 300, 262, 342, St, 2, { bw: 22, bh: 11, seed: 3 }); bar(img, 126, 300, 266, 300, 6, I, 3, { ext: 0 }); img.rect(150, 286, 110, 14, I[1]); bar(img, 148, 286, 262, 286, 4, I, 3, { ext: 0 });
  glow(img, tx, 226, 130, 120, 3); glow(img, tx, 226, 70, 60, 2);
  return done(img, 1);
}
// the war-bell in its timber frame: yoke, wheel, rope and the Company's crest cast round its waist
function warBell() {
  const W = 250, H = 310, img = new Img(W, H);
  bar(img, 40, 304, 40, 60, 18, Wd, 2, { grain: 1, seed: 5 }); bar(img, 210, 304, 210, 60, 18, Wd, 3, { grain: 1, seed: 6 }); bar(img, 14, 304, 236, 304, 12, Wd, 2, { grain: 1 });
  bar(img, 40, 290, 78, 250, 8, Wd, 2); bar(img, 210, 290, 172, 250, 8, Wd, 3); bar(img, 40, 110, 66, 70, 8, Wd, 2); bar(img, 210, 110, 184, 70, 8, Wd, 3);
  img.poly([[14, 62], [125, 2], [236, 62], [236, 74], [14, 74]], idx(Wd, 2)); for (let x = 20; x < 232; x += 8) { const yt = 62 - (125 - Math.abs(x - 125)) * 0 - Math.round((1 - Math.abs(x - 125) / 111) * 58); for (let y = Math.max(0, yt + 2); y < 66; y += 6) { img.px(x, y + ((x >> 3) % 2) * 3, Wd[x > 125 ? 3 : 1]); img.px(x + 1, y + ((x >> 3) % 2) * 3, Wd[x > 125 ? 4 : 1]); } }
  bar(img, 14, 62, 236, 62, 6, Wd, 3, { grain: 1 }); bar(img, 24, 80, 226, 80, 14, Wd, 2, { grain: 1, seed: 8, rings: 31 }); bar(img, 22, 80, 40, 80, 18, I, 2, { ext: 0 }); bar(img, 210, 80, 228, 80, 18, I, 2, { ext: 0 });
  bar(img, 125, 88, 125, 100, 10, I, 3, { ext: 0 }); rivets(img, [[110, 80], [140, 80]]);
  bigBell(img, 125, 96, 150, Bz, 3.6); for (let x = 70; x < 181; x++) { for (const y of [214, 218]) if (img.a(x, y)) img.px(x, y, idx(Bz, x > 130 ? 4.6 : 2.4)); }
  bellG(img, 125, 170, G, 3); const bp = [[100, 160], [150, 160]]; ring(img, 125, 175, 2, 3, Bz, 5);
  sphere(img, 125, 250, 6, I, 3); bar(img, 125, 232, 125, 244, 3, I, 2, { ext: 0 });
  wheel(img, 76, 130, 28, Wd, 2, { n: 6, hub: 6, sp: 3, shod: true }); bar(img, 76, 130, 125, 100, 5, Wd, 2); cord(img, 52, 152, 52, 300, Rg, 2.4, 0); cord(img, 56, 150, 58, 300, Rg, 2, 0); for (let y = 160; y < 298; y += 4) { img.px(52, y, Rg[1]); }
  bricks(img, 20, 286, 232, 310, St, 2, { bw: 26, bh: 12, seed: 4 }); bar(img, 20, 286, 232, 286, 5, St, 4, { ext: 0 });
  return done(img, 1);
}
// a chandelier of swords and candles: an iron crown, candles on it, blades hung below, the great sword at the heart
function chandelier() {
  const W = 280, H = 290, cx = 140, img = new Img(W, H), ry = 14, rx = 118, ry0 = 130;
  chainV(img, cx, 0, 62); bar(img, cx, 62, cx, 78, 8, I, 3, { ext: 0 }); sphere(img, cx, 84, 9, I, 3);
  const arcPts = []; for (let t = 0; t < 360; t++) { const a = (t * Math.PI) / 180, x = Math.round(cx + Math.cos(a) * rx), y = Math.round(ry0 + Math.sin(a) * ry); arcPts.push([x, y, Math.sin(a) > 0]); }
  for (const [x, y, front] of arcPts) if (!front) for (let j = 0; j < 4; j++) img.px(x, y - 2 + j, I[j === 0 ? 3 : 2]);
  for (const k of [-1, 1]) { bar(img, cx, 90, cx + k * 112, ry0 - 4, 4, I, 3, { ext: 0 }); } bar(img, cx, 90, cx, ry0 + 4, 4, I, 3, { ext: 0 });
  // candles on the ring (the far ones first), then the near edge of the ring
  const cs = [-104, -88, -70, -52, -34, -16, 16, 34, 52, 70, 88, 104], candle = (dx, i) => { const back = i % 2 === 0, yy = ry0 + Math.round(Math.sqrt(Math.max(0, 1 - (dx / rx) ** 2)) * ry * (back ? -1 : 1)), h = 12 + ((i * 5) % 9), x = cx + dx;
    bar(img, x, yy - 1, x, yy - 4, 5, I, 3, { ext: 0 }); for (let j = 0; j < h; j++) { img.px(x - 1, yy - 4 - j, WX[1]); img.px(x, yy - 4 - j, WX[2]); } img.px(x - 1, yy - 4 - h, WX[2]); flame(img, x, yy - 5 - h, 8, FL); };
  cs.forEach((dx, i) => { if (i % 2 === 0) candle(dx, i); });
  for (const [x, y, front] of arcPts) if (front) for (let j = 0; j < 5; j++) img.px(x, y - 2 + j, I[j === 0 ? 4 : j > 3 ? 1 : 3]);
  cs.forEach((dx, i) => { if (i % 2 === 1) candle(dx, i); });
  for (const [x, y, front] of arcPts) if (front) for (let j = 4; j < 5; j++) img.px(x, y - 2 + j, I[1]);
  // the blades hung from the ring
  const sw = (x, y, len, ang) => { const ux = Math.sin(ang), uy = Math.cos(ang); bar(img, x, y, x + ux * 10, y + uy * 10, 3, Lt, 2, { ext: 0 }); sphere(img, x - ux * 3, y - uy * 3, 3, G, 3); bar(img, x + ux * 10 - uy * 7, y + uy * 10 + ux * 7, x + ux * 10 + uy * 7, y + uy * 10 - ux * 7, 3, G, 3, { ext: 0 }); bar(img, x + ux * 12, y + uy * 12, x + ux * (12 + len), y + uy * (12 + len), 6, S, 2.2, { ext: 0 }); bar(img, x + ux * 14 + 0.5, y + uy * 14, x + ux * (10 + len) + 0.5, y + uy * (10 + len), 1, S, 1.2, { ext: 0 }); };
  for (let i = -4; i <= 4; i++) { const x = cx + i * 25; sw(x, ry0 + 8 + Math.round(Math.abs(i) * 0), 70 + (4 - Math.abs(i)) * 14, -i * 0.04); }
  sw(cx, 96, 150, 0);
  return done(img, 1);
}
export const C = [
  { k: 'grandstair', title: 'Grand staircase to the landing arch', paint: grandStair },
  { k: 'shotpyramids', title: 'Pyramids of stone and iron shot', paint: shotPyramids },
  { k: 'bombard', title: 'Bombard on its oak baulk', paint: bombard },
  { k: 'ingotgantry', title: 'Gantry lifting a glowing ingot', paint: gantry },
  { k: 'warbell', title: 'War-bell in its timber frame', paint: warBell },
  { k: 'swordchandelier', title: 'Chandelier of swords and candles', paint: chandelier },
];
