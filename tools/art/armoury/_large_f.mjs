// Large scenery, batch F: what hangs from the ceiling.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, sphere, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain, bigBell } from './_large_kit.mjs';
import { tube, mailRings, breastplate, torchHead, haze, helmFront, greave, chainArc } from './_large_kit.mjs';
// an iron ring seen from the side: an ellipse band, front arc brighter
function ringE(img, cx, cy0, rx, ry, R = I, th = 3, b = 3) { for (let a = 0; a < Math.PI * 2; a += 0.01) { const x = cx + Math.cos(a) * rx, yb = cy0 + Math.sin(a) * ry, front = Math.sin(a) > 0; for (let t = 0; t < th; t++) img.px(Math.round(x), Math.round(yb) + t - 1, idx(R, b + (front ? 1 : -1) + (t === 0 ? 1 : t === th - 1 ? -1 : 0) + (Math.cos(a) > 0.5 ? 1 : 0))); } }
const crown = (img, cx, y) => { block(img, cx - 5, y, 10, 4, I, 4); sphere(img, cx, y + 6, 3, I, 4); };

function weightRig() { const w = 150, h = 176, img = new Img(w, h);
  beamH(img, 0, 0, w, 14, Wd, 3, { grain: (i, j) => ((i * 3 + j) % 17 === 0 ? -1 : 0) }); for (const x of [10, 70, 136]) strap(img, x, 0, 4, 16);
  // a great iron wheel on a bracket, two falls: a stone counterweight and a cage of shot
  block(img, 56, 14, 38, 8, I, 3); rod(img, 60, 22, 60, 36, I, 3, 4); rod(img, 90, 22, 90, 36, I, 3, 4);
  const wh = new Shape(w, h); wh.ring(75, 48, 18, 26, 1); wh.ring(75, 48, 0, 7, 2); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI; wh.line(75 - Math.cos(a) * 18, 48 - Math.sin(a) * 18, 75 + Math.cos(a) * 18, 48 + Math.sin(a) * 18, 3, 3); } render(img, wh, { 1: cy(I, 3), 2: ba(I, 4), 3: bx(I, 3) }); rivets(img, [[75, 24], [75, 72], [51, 48], [99, 48]]);
  chain(img, 50, 48, 104); chain(img, 100, 48, 84);
  block(img, 44, 104, 14, 6, I, 4); block(img, 30, 110, 42, 44, St, 3); ashlar(img, 31, 111, 40, 42, { seed: 61, ch: 10, bw: 20 }); block(img, 28, 108, 46, 4, I, 4); block(img, 28, 150, 46, 4, I, 3); rivets(img, [[32, 110], [66, 110]]);
  block(img, 94, 84, 14, 6, I, 4);
  // the shot in its cage: balls of 7 px, packed in rows of four
  const cg = new Shape(w, h); cg.rect(80, 90, 40, 4, 1); cg.rect(80, 134, 40, 4, 1); render(img, cg, { 1: bx(I, 3) });
  for (let r = 0; r < 6; r++) for (let i = 0; i < 4; i++) sphere(img, 87 + i * 8 + (r % 2) * 4, 130 - r * 7, 3.8, St, 4);
  for (const x of [82, 92, 102, 112, 118]) img.vline(x, 94, 133, I[3]);
  return done(img); }

function wheelChandelier() { const w = 96, h = 74, img = new Img(w, h), cx = 48, flames = [];
  // a cartwheel hung level, seen edge-on: its oak felloe a flat band, iron tyre under, hub boss below; twelve... nine candle arms rise from it, each with a drip-cup, a candle and a flame
  chain(img, cx, 0, 20); crown(img, cx, 18);
  for (const x1 of [8, 88]) { img.line(cx - 2, 30, x1, 52, I[3]); img.line(cx + 2, 30, x1, 52, I[2]); img.line(cx + 1, 30, x1 + 1, 52, I[1]); }
  chain(img, cx, 30, 50);
  const ry = 52; for (let x = 4; x < 92; x++) { const e = x < 7 || x > 88 ? 1 : 0; for (let j = 0; j < 6; j++) img.px(x, ry + j, idx(Wd, 3 + (j === 0 ? 2 : j === 1 ? 1 : j === 5 ? -1 : 0) + (x > 70 ? 1 : x < 24 ? -1 : 0) - e)); }
  for (let x = 4; x < 92; x++) { img.px(x, ry + 6, I[3 + (x > 70 ? 1 : 0)]); img.px(x, ry + 7, I[1]); } for (let x = 12; x < 90; x += 14) { img.px(x, ry + 6, I[5]); }
  block(img, cx - 6, ry + 4, 12, 9, I, 3); sphere(img, cx, ry + 15, 3.5, I, 4); block(img, cx - 3, ry - 3, 6, 4, I, 4);
  for (let i = 0; i < 9; i++) { const x = 10 + i * 9.5 | 0, stem = 3 + (i % 3) * 3, ch = 8 + (i % 2) * 2, top = ry - stem;
    for (let j = 0; j < stem; j++) { img.px(x, ry - 1 - j, I[2]); img.px(x + 1, ry - 1 - j, I[4]); }
    block(img, x - 2, top - 1, 6, 2, I, 4); img.hline(x - 3, x + 3, top - 2, I[5]); for (let j = 0; j < ch; j++) { img.px(x, top - 3 - j, W[1]); img.px(x + 1, top - 3 - j, W[2]); }
    img.px(x, top - 3 - ch, W[2]); img.px(x + 1, top - 4 - ch, I[1]); for (let j = 0; j < 3; j++) img.px(x + 2, top - 3 - j, W[1]);
    flame(img, x + 1, top - 4 - ch, 7, FL); flames.push([x + 1, top - 8 - ch]); }
  return { img: done(img), flames }; }

function hungBell() { const w = 80, h = 120, img = new Img(w, h), cx = 38;
  // a war-bell 44 wide on its yoke, chained up to a beam; a rope hangs to one side
  block(img, 4, 0, 72, 9, Wd, 4); for (const x of [8, 66]) strap(img, x, 0, 4, 11); chain(img, 22, 9, 24); chain(img, 54, 9, 24);
  block(img, 18, 24, 40, 7, Wd, 3); block(img, 28, 30, 20, 5, I, 3); rivets(img, [[31, 32], [43, 32]]);
  bigBell(img, cx, 35, 64, 22, BR, { b: 3 }); sphere(img, cx, 104, 4, I, 3); rod(img, cx, 84, cx, 100, I, 3, 2);
  for (let i = 0; i < 6; i++) { const a = i * 0.9, x = 28 + (i * 13) % 22, y = 56 + (i * 17) % 26; if (img.a(x, y) && img.a(x + 3, y)) { img.px(x, y, E.verdigris[2]); img.px(x + 1, y + 1, E.verdigris[1]); } }
  bellG(img, cx, 56, G, 3); for (let k = 0; k < 2; k++) img.hline(27, 49, 80 + k * 3, BR[5]);
  cord(img, 64, 26, 66, 110, Rp, 2, 2); cord(img, 65, 26, 67, 110, Rp, 3, 2); block(img, 62, 108, 8, 6, Wd, 4);
  return done(img); }

function cageSkeleton() { const w = 60, h = 132, img = new Img(w, h), cx = 30, BX = [Bn[0], Bn[1], Bn[2]];
  // an old gibbet cage, 44 wide: iron hoops and bars, a domed cap, a ring and chain; what is left of its man sits slumped inside, dimmed bone-grey
  chain(img, cx, 0, 24); sphere(img, cx, 26, 4, I, 4);
  const dome = new Shape(w, h); dome.turn(cx, [[28, 3], [32, 10], [38, 20], [44, 22]], 1); render(img, dome, { 1: cy(I, 3) });
  // the skeleton first (the bars cross in front of it)
  const bn = (x0, y0, x1, y1) => { rod(img, x0, y0, x1, y1, Bn, 0, 2); img.px(x0, y0, BX[1]); img.px(x1, y1, BX[1]); };
  block(img, 22, 100, 20, 6, I, 2);                                                          // the floor plate under it
  sphere(img, 22, 62, 5, Bn, 0); block(img, 19, 66, 8, 3, Bn, 0); img.px(19, 61, DP[0]); img.px(20, 61, DP[0]); img.px(24, 61, DP[0]); img.px(25, 61, DP[0]); img.px(22, 64, DP[0]); // the skull, drooped forward, the jaw
  for (let i = 0; i < 3; i++) img.px(20 + i * 2, 67, BX[0]);
  for (let j = 0; j < 22; j++) { const x = 30 + Math.round(Math.sin(j / 22 * 2.2) * -6), y = 68 + j; img.px(x, y, BX[0]); img.px(x + 1, y, BX[1]); }            // the spine, bowed forward
  for (let k = 0; k < 4; k++) { const y = 71 + k * 4, x = 29 - k + (k > 2 ? 2 : 0); img.hline(x - 4, x + 8 - (k > 2 ? 3 : 0), y, BX[1]); img.hline(x - 3, x + 7 - (k > 2 ? 3 : 0), y + 1, BX[0]); }
  block(img, 25, 90, 14, 5, Bn, 0);                                                          // the pelvis
  bn(24, 70, 28, 82); bn(28, 82, 22, 93);                                                    // near arm: shoulder, elbow, hand on the knee
  bn(32, 70, 36, 80); bn(36, 80, 42, 90);                                                    // far arm hanging
  bn(30, 94, 16, 96); bn(16, 96, 16, 110); block(img, 13, 110, 7, 3, Bn, 0);                  // thigh forward, shin down, foot
  bn(36, 94, 40, 108); block(img, 38, 108, 6, 3, Bn, 0);
  // the cage: bars bowed outward, three hoops, a floor ring and a door with a lock
  for (const x of [10, 17, 24, 31, 38, 45, 52]) for (let y = 46; y < 114; y++) { const bow = Math.sin((y - 46) / 68 * Math.PI) * (x < cx ? -1.6 : x > cx ? 1.6 : 0); img.px(x + Math.round(bow), y, I[x > 40 ? 4 : x < 24 ? 2 : 3]); }
  block(img, 8, 44, 46, 4, I, 4); block(img, 7, 76, 48, 3, I, 3); block(img, 8, 112, 46, 4, I, 3); block(img, 7, 116, 48, 3, I, 2); rivets(img, [[14, 45], [30, 45], [46, 45], [14, 113], [46, 113]]); block(img, 44, 74, 6, 7, I, 5); img.px(46, 77, DP[0]);
  return done(img); }

function hoistRig() { const w = 110, h = 132, img = new Img(w, h);
  // a beam, a fixed block hung from it, a movable block below, one chain reeved through both (the fall hangs free to a grip); the load on the hook is an iron-bound crate
  beamH(img, 0, 0, w, 12, Wd, 3, { grain: (i, j) => ((i * 3 + j) % 17 === 0 ? -1 : 0) }); for (const x of [12, 56, 98]) strap(img, x, 0, 4, 14);
  chain(img, 58, 12, 22);
  const F = [58, 36], M = [58, 80], rf = 10, rm = 6;
  const sheave = (c, r) => { const sh = new Shape(w, h); sh.ring(c[0], c[1], r - 3, r, 1); sh.ell(c[0], c[1], r - 3, r - 3, 2); sh.line(c[0] - r + 3, c[1], c[0] + r - 3, c[1], 3, 1); sh.line(c[0], c[1] - r + 3, c[0], c[1] + r - 3, 3, 1); sh.ell(c[0], c[1], 2, 2, 4); render(img, sh, { 1: cy(I, 4), 2: fl(I, 1), 3: bx(I, 3), 4: ba(I, 5) }); };
  block(img, 46, 22, 24, 4, I, 4); block(img, 54, 22, 8, 4, I, 5); block(img, 46, 26, 3, 22, I, 3); block(img, 67, 26, 3, 22, I, 3); block(img, 46, 47, 24, 3, I, 4); sheave(F, rf);
  block(img, 50, 70, 16, 3, I, 4); block(img, 50, 70, 3, 20, I, 3); block(img, 63, 70, 3, 20, I, 3); block(img, 50, 88, 16, 3, I, 4); sheave(M, rm);
  // the chain: fall off the right of the fixed sheave, over its top, down the left to the movable sheave, under it, up its right to an eye on the fixed block
  chainS(img, 70, 37, 81, 58); chainS(img, 81, 58, 81, 108); chainArc(img, F[0], F[1], rf + 1, 0, -Math.PI, I); chainS(img, 47, 36, 51, 80); chainArc(img, M[0], M[1], rm + 1, Math.PI, 0, I); chainS(img, 65, 80, 65, 50); block(img, 63, 49, 5, 3, I, 5);
  block(img, 78, 108, 6, 5, Wd, 4); sphere(img, 81, 115, 2.5, I, 4);
  // the hook under the movable block, two slings and the load
  rod(img, 58, 91, 58, 95, I, 3, 3); { const hk = new Shape(w, h); hk.ring(58, 101, 3, 6, 1, -0.2, Math.PI * 1.35); render(img, hk, { 1: cy(I, 4) }); }
  img.line(58, 106, 46, 114, I[3]); img.line(58, 106, 72, 114, I[2]); img.line(58, 107, 46, 115, I[1]); img.line(58, 107, 72, 115, I[1]);
  block(img, 44, 114, 30, 18, Wd, 3); oak(img, 45, 116, 28, 14, 3, { vert: false, bs: 5, seed: 5 }); block(img, 44, 114, 30, 3, Wd, 5); for (const x of [46, 62]) { block(img, x, 114, 4, 18, I, 3); rivets(img, [[x, 120], [x, 126]]); } block(img, 44, 128, 30, 4, I, 3);
  return done(img); }

function bannerBell() { const w = 64, h = 130, img = new Img(w, h);
  for (const x of [6, 56]) chain(img, x, 0, 10); block(img, 0, 10, w, 6, Wd, 4); sphere(img, 1, 13, 3.5, G, 4); sphere(img, w - 2, 13, 3.5, G, 4); for (const x of [10, 22, 34, 46]) { block(img, x, 8, 5, 12, E.glass, 3); img.vline(x, 9, 19, E.glass[1]); img.hline(x, x + 4, 19, G[2]); }
  cloth(img, 4, 16, 56, 112, E.glass, 3, { tails: "swallow", trim: G, sides: true, per: 9, sway: 2 });
  for (let y = 24; y < 28; y++) for (let x = 6; x < 50; x++) if (img.a(x, y)) img.px(x, y, G[2]);
  for (let k = 0; k < 3; k++) for (let x = 8; x < 56; x++) { const y = 34 + k * 12 + Math.round(Math.abs(x - 32) * 0.6); if (img.a(x, y) && y < 110) { img.px(x, y, G[3]); img.px(x, y + 1, G[3]); img.px(x, y + 2, G[2]); } }
  for (let i = 0; i < 4; i++) { img.hline(12 + i * 2, 52 - i * 2, 86 + i * 5, G[3 - (i & 1)]); } for (let i = 0; i < 5; i++) img.px(14 + i * 7, 80, G[3]);
  return done(img); }

function bannerPennons() { const w = 150, h = 96, img = new Img(w, h);
  beamH(img, 0, 0, w, 8, Wd, 3); for (const x of [10, 74, 138]) strap(img, x, 0, 4, 10);
  rod(img, 4, 12, 146, 12, Wd, 4, 3); for (const x of [10, 74, 138]) { img.vline(x, 8, 12, I[3]); }
  const P = [[CP, G], [E.glass, G], [Z.shroud, G], [E.leaf, G], [CP, W]];
  for (let k = 0; k < 5; k++) { const x = 10 + k * 27, len = 50 + (k * 13) % 36, [R, tr] = P[k]; cloth(img, x, 14, 20, len, R, 3, { tails: k % 2 ? 'swallow' : 'point', trim: tr, per: 6, sway: 1.5 + (k % 2) }); for (let y = 16; y < 18; y++) for (let xx = x; xx < x + 20; xx++) img.px(xx, y, tr[2]);
    if (k === 0 || k === 4) bellG(img, x + 10, 24, G, 3); else if (k === 2) { for (let j = 0; j < 14; j++) { img.px(x + 10, 24 + j, S[3]); img.px(x + 11, 24 + j, S[4]); } img.hline(x + 6, x + 15, 28, G[3]); } else sphere(img, x + 10, 30, 4, G, 4); }
  for (let k = 0; k < 5; k++) { const x = 20 + k * 27; for (let j = 0; j < 4; j++) img.px(x, 12 + j, G[3]); }
  return done(img); }

function swordRackChained() { const w = 148, h = 112, img = new Img(w, h);
  // two boards hung one under the other by chains; sheathed swords hang from pegs on them, grips up, scabbards down, chapes in brass
  const board = (y0, n, len, hilt) => { block(img, 4, y0, 140, 4, Wd, 5); oak(img, 6, y0 + 4, 136, 16, 2, { vert: true, bs: 8, seed: y0 }); block(img, 4, y0 + 18, 140, 4, Wd, 3);
    for (const x of [2, 142]) block(img, x, y0 - 1, 5, 25, I, 3); rivets(img, [[3, y0 + 3], [3, y0 + 17], [143, y0 + 3], [143, y0 + 17]]);
    for (let i = 0; i < n; i++) { const x = 16 + i * (n === 9 ? 14 : 15), gy = y0 + 6, top = hilt;
      // grip and pommel in front of the board, the guard, then the scabbard to its chape
      img.px(x, gy, G[3]); img.px(x + 1, gy, G[4]); for (let j = 1; j < 6; j++) { img.px(x, gy + j, Lt[2 + (j % 2)]); img.px(x + 1, gy + j, Lt[3 + (j % 2)]); }
      for (let k = -3; k <= 4; k++) { img.px(x + k, gy + 6, G[k > 0 ? 3 : 2]); img.px(x + k, gy + 7, G[1]); }
      for (let j = 8; j < len; j++) { const t = j > len - 5 ? 0 : 0; img.px(x - 1, gy + j, Lt[1]); img.px(x, gy + j, Lt[2 + (i % 2)]); img.px(x + 1, gy + j, Lt[3]); img.px(x + 2, gy + j, Lt[4]); }
      block(img, x - 1, gy + 8, 4, 3, G, 3); block(img, x - 1, gy + len - 3, 4, 4, G, 3);                       // the mouth locket and the chape
      block(img, x - 2, gy + 17, 6, 2, Lt, 4); }                                                              // a hanger strap round the scabbard
  };
  board(14, 9, 34, 0);
  // pegs: little iron hooks at the mouth of each scabbard
  for (let i = 0; i < 9; i++) { const x = 16 + i * 14; img.px(x - 2, 28, I[4]); img.px(x - 3, 28, I[3]); img.px(x - 3, 29, I[2]); }
  board(66, 8, 30, 0);
  for (let i = 0; i < 8; i++) { const x = 16 + i * 15; img.px(x - 2, 80, I[4]); img.px(x - 3, 80, I[3]); img.px(x - 3, 81, I[2]); }
  // the chains: ceiling to the top board, top board to the lower
  for (const x of [10, 138]) { chain(img, x, 0, 14); chain(img, x, 36, 66); }
  chain(img, 74, 0, 14);
  return done(img); }

function harnessRail() { const w = 172, h = 96, img = new Img(w, h);
  beamH(img, 0, 0, w, 8, Wd, 3); for (const x of [8, 84, 164]) strap(img, x, 0, 4, 10);
  // a saddle, side-on: pommel, cantle, seat, skirt with stitching, girth strap and buckle, a stirrup leather and iron; hung from the beam by two hooks
  const sx = 8, sy = 14; for (const x of [sx + 6, sx + 32]) { for (let j = 8; j < 18; j++) img.px(x, j, I[3]); img.px(x - 1, 18, I[2]); img.px(x + 1, 18, I[4]); }
  const sd = new Shape(w, h);
  sd.poly([[sx + 2, sy + 18], [sx + 3, sy + 9], [sx + 6, sy + 5], [sx + 11, sy + 7], [sx + 13, sy + 16]], 1);                  // the pommel arch
  sd.poly([[sx + 10, sy + 14], [sx + 18, sy + 17], [sx + 27, sy + 14], [sx + 27, sy + 21], [sx + 10, sy + 21]], 2);              // the seat, dished
  sd.poly([[sx + 26, sy + 15], [sx + 29, sy + 8], [sx + 34, sy + 6], [sx + 38, sy + 9], [sx + 36, sy + 20]], 1);               // the cantle, curling back
  sd.poly([[sx + 4, sy + 20], [sx + 34, sy + 20], [sx + 35, sy + 33], [sx + 30, sy + 40], [sx + 9, sy + 40], [sx + 3, sy + 32]], 3);   // the skirt
  render(img, sd, { 1: cy(Lt, 3, { hi: 1 }), 2: bx(Lt, 4, { hi: 1 }), 3: cy(Lt, 3) });
  for (let x = sx + 7; x < sx + 32; x += 3) img.px(x, sy + 37, Lt[1]); for (let y = sy + 24; y < sy + 36; y += 3) { img.px(sx + 6, y, Lt[1]); img.px(sx + 32, y, Lt[1]); }
  img.hline(sx + 4, sx + 34, sy + 20, Lt[0]); for (const [x, y] of [[sx + 6, sy + 9], [sx + 9, sy + 8]]) { img.px(x, y, G[3]); img.px(x + 1, y + 1, G[1]); }
  block(img, sx + 12, sy + 23, 10, 5, Lt, 4); img.hline(sx + 12, sx + 21, sy + 23, G[2]);                                           // the knee roll
  block(img, sx + 22, sy + 38, 4, 9, Lt, 3); block(img, sx + 20, sy + 44, 8, 4, I, 4); img.px(sx + 23, sy + 46, DP[0]);                   // the girth strap with its buckle
  block(img, sx + 7, sy + 38, 3, 8, Lt, 3); block(img, sx + 5, sy + 45, 7, 2, I, 4); block(img, sx + 5, sy + 47, 2, 5, I, 3); block(img, sx + 10, sy + 47, 2, 5, I, 3); block(img, sx + 5, sy + 52, 7, 2, I, 4);   // the stirrup leather and iron
  // a padded horse collar: a stuffed leather ring, a seam, the wooden hames over it with a brass knob, a hook ring
  const cxx = 80; { const cl = new Shape(w, h); cl.ell(cxx, 38, 14, 18, 1); cl.ell(cxx, 41, 7, 11, 2); render(img, cl, { 1: cy(Lt, 3, { hi: 1 }), 2: fl(DP, 1) }); }
  for (let j = 24; j < 56; j++) { if (img.a(cxx - 6, j) && img.get(cxx - 6, j) !== DP[1] && j % 2) img.px(cxx - 11, j, Lt[1]); }
  for (let y = 22; y < 58; y += 3) { const dx = Math.round(Math.sqrt(Math.max(0, 1 - ((y - 38) / 18) ** 2)) * 14); if (dx > 2) { img.px(cxx - dx + 1, y, Lt[1]); img.px(cxx + dx - 2, y, Lt[2]); } }
  rod(img, cxx - 11, 24, cxx - 2, 14, Wd, 3, 3); rod(img, cxx + 11, 24, cxx + 2, 14, Wd, 3, 3); sphere(img, cxx, 14, 3.5, BR, 4); for (let j = 8; j < 12; j++) img.px(cxx, j, I[3]); block(img, cxx - 14, 36, 4, 4, I, 3); block(img, cxx + 10, 36, 4, 4, I, 3);
  // a bridle: crown, browband, cheekpieces down to a steel bit with rings, a noseband, the reins looped below; hung on a peg
  const bx0 = 128, c2 = (x0, y0, x1, y1, sag = 0) => { cord(img, x0, y0, x1, y1, Lt, 3, sag); cord(img, x0 + 1, y0, x1 + 1, y1, Lt, 4, sag); };
  for (let j = 8; j < 14; j++) img.px(bx0, j, I[3]);
  c2(bx0 - 10, 18, bx0, 12); c2(bx0, 12, bx0 + 10, 18); c2(bx0 - 10, 18, bx0 - 12, 44); c2(bx0 + 10, 18, bx0 + 12, 44); c2(bx0 - 10, 25, bx0 + 9, 25, 3); c2(bx0 - 9, 35, bx0 + 8, 35, 3);
  for (let x = bx0 - 12; x <= bx0 + 12; x++) { img.px(x, 45, S[x > bx0 ? 3 : 2]); img.px(x, 46, S[1]); } { const rg = new Shape(w, h); rg.ring(bx0 - 14, 45, 1.5, 4, 1); rg.ring(bx0 + 14, 45, 1.5, 4, 1); render(img, rg, { 1: cy(S, 2) }); }
  c2(bx0 - 14, 49, bx0 - 6, 70, 4); c2(bx0 + 14, 49, bx0 + 8, 72, 4); c2(bx0 - 6, 70, bx0 + 8, 72, 5);
  // a pair of horseshoes on a nail: a U open at the foot, nail holes along it
  const hx = 160; for (let j = 8; j < 18; j++) img.px(hx, j, I[4]); for (const y of [26, 46]) { const hh = new Shape(w, h); hh.ring(hx, y, 3, 6.5, 1, -Math.PI, 0); hh.rect(hx - 6, y, 3, 6, 1); hh.rect(hx + 3, y, 3, 6, 1); render(img, hh, { 1: cy(I, 4) }); for (const [dx, dy] of [[-5, 1], [-4, -3], [4, -3], [5, 1]]) img.px(hx + dx, y + dy, DP[0]); }
  return done(img); }

function roundShield(img, cx, cy0, r, field, dev, o = {}) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; let c = idx(field, 3 + (x > r * 0.35 && y < -r * 0.2 ? 1 : x < -r * 0.5 ? -1 : 0)); if (d > r - 1.5) c = x + y > 0 ? I[2] : I[4];
    if (dev === 'cross' && (Math.abs(x) < r * 0.16 || Math.abs(y) < r * 0.16) && d < r - 1.5) c = G[3]; if (dev === 'bend' && Math.abs(x - y) < r * 0.2 && d < r - 1.5) c = G[3]; if (dev === 'chev' && Math.abs(Math.abs(x) - (y + r * 0.2)) < r * 0.16 && y > -r * 0.4 && d < r - 1.5) c = G[3]; if (dev === 'half' && x < 0 && d < r - 1.5) c = idx(CP, 3);
    img.px(Math.round(cx + x), Math.round(cy0 + y), c); } sphere(img, cx, cy0, Math.max(2, r * 0.28), I, 4); if (dev === 'bell') bellG(img, cx, Math.round(cy0 - r * 0.7), G, 3); }

function rafterGear() { const w = 220, h = 112, img = new Img(w, h);
  // a truss seen from below: tie beam, king post and braces; from it hang helms, a coil of rope, a spare wheel and a cold lantern, and a rack of spears stands point-up
  beamH(img, 0, 0, w, 12, Wd, 3, { grain: (i, j) => ((i * 2 + j * 3) % 19 === 0 ? -1 : 0) });
  for (const x of [14, 70, 120, 150, 206]) strap(img, x, 0, 4, 14);
  rod(img, 110, 12, 110, 44, Wd, 3, 8); block(img, 104, 42, 14, 5, Wd, 4); rod(img, 108, 18, 66, 4, Wd, 3, 5); rod(img, 114, 18, 146, 4, Wd, 3, 5);
  // two helms on hooks at different lengths, a coil of rope, the spare wheel
  for (const [x, ln] of [[22, 14], [42, 22]]) { chain(img, x, 12, 12 + ln); block(img, x - 2, 12 + ln, 5, 3, I, 4); helmFront(img, x, 15 + ln, { hw: 7 }); }
  { const cr = new Shape(w, h); for (let k = 0; k < 4; k++) cr.ring(66, 36 + k * 3, 8 - k * 0.5, 11 - k * 0.5, k % 2 ? 1 : 2); render(img, cr, { 1: cy(Rp, 3), 2: cy(Rp, 2) }); chain(img, 66, 12, 28); for (let k = 0; k < 6; k++) img.px(58 + k * 2, 48 + (k & 1), Rp[1]); }
  wheel(img, 92, 40, 17, { spokes: 8, rot: 0.2 }); for (let k = 0; k < 3; k++) img.px(92, 20 + k * 1, I[3]); chain(img, 92, 12, 21);
  // a lantern of cold iron: ring, domed cap, four posts, dark horn panes, a base; no flame, no glow
  { const lx = 130; chain(img, lx, 12, 36); sphere(img, lx, 38, 2.5, I, 4); block(img, lx - 5, 40, 11, 3, I, 5); const cp = new Shape(w, h); cp.poly([[lx - 5, 40], [lx + 6, 40], [lx + 3, 36], [lx - 2, 36]], 1); render(img, cp, { 1: bx(I, 3) });
    block(img, lx - 5, 43, 11, 14, DP, 1); for (const dx of [-5, 5]) block(img, lx + dx, 43, 2, 14, I, 3); block(img, lx - 1, 43, 2, 14, I, 2); block(img, lx - 6, 57, 13, 3, I, 4); img.vline(lx + 3, 45, 54, DP[3]); }
  // the spear rack, hung on chains from the beam: a socketed shelf at the bottom, a rail with loops higher up; spears point-up
  for (const x of [156, 204]) chain(img, x, 12, 98); block(img, 152, 96, 58, 5, Wd, 4); block(img, 152, 101, 58, 3, Wd, 2); block(img, 152, 58, 58, 3, Wd, 4); block(img, 150, 94, 4, 12, I, 3); block(img, 208, 94, 4, 12, I, 3);
  for (let i = 0; i < 6; i++) { const x = 160 + i * 9, top = 24 + (i % 3) * 3; for (let y = top + 9; y < 96; y++) { img.px(x, y, Wd[3]); img.px(x + 1, y, Wd[4]); }
    for (let j = 0; j < 9; j++) { const hw = j < 2 ? 0 : j < 6 ? 1 : 0; img.px(x, top + j, S[3]); img.px(x + 1, top + j, S[4]); if (hw) { img.px(x - 1, top + j, S[2]); img.px(x + 2, top + j, S[3]); } } img.px(x, top - 1, S[4]); img.px(x + 1, top - 1, S[4]); block(img, x - 1, 58, 4, 3, Lt, 3); block(img, x - 1, 93, 4, 3, I, 3); }
  return done(img); }

function hungBrazier() { const w = 84, h = 112, img = new Img(w, h), cx = 42, flames = [], oy = 8;
  chain(img, cx, 0, 12); crown(img, cx, 8);
  for (const x1 of [14, 70]) { img.line(cx - 2, 22, x1, 46 + oy, I[3]); img.line(cx + 2, 22, x1, 46 + oy, I[2]); img.line(cx + 1, 22, x1 + 1, 46 + oy, I[1]); } chain(img, cx, 22, 46 + oy);
  // an iron basket 56 wide: a bowl of bars with a heavy rim, a heap of red coals, flames over it
  const bw = new Shape(w, h); bw.turn(cx, [[48 + oy, 28], [52 + oy, 27], [62 + oy, 22], [72 + oy, 14], [78 + oy, 6]], 1); render(img, bw, { 1: cy(I, 3) });
  for (let y = 50 + oy; y < 78 + oy; y++) for (let x = 12; x < 72; x++) if (img.a(x, y) && ((x + 3) % 8 === 0)) img.px(x, y, I[1]); for (const y of [58 + oy, 66 + oy]) for (let x = 14; x < 70; x++) if (img.a(x, y)) img.px(x, y, I[2]);
  block(img, 12, 44 + oy, 60, 5, I, 4); for (let x = 16; x < 70; x += 10) rivets(img, [[x, 46 + oy]]);
  for (let x = 16; x < 68; x++) { img.px(x, 43 + oy, FL[0 + ((x >> 1) & 1)]); img.px(x, 42 + oy, FL[1 + ((x * 3) & 1)]); }
  for (const [fx, fh] of [[24, 10], [60, 11], [34, 15], [50, 15], [42, 21]]) flame(img, fx, 43 + oy, fh, FL); flames.push([42, 30 + oy], [28, 36 + oy], [56, 36 + oy]);
  chain(img, cx, 78 + oy, 90 + oy); sphere(img, cx, 94 + oy, 4, I, 4);
  return { img: done(img), flames }; }

function armourLine() { const w = 170, h = 66, img = new Img(w, h);
  beamH(img, 0, 0, w, 8, Wd, 3, { grain: (i, j) => ((i * 3 + j) % 17 === 0 ? -1 : 0) }); for (const x of [10, 84, 158]) strap(img, x, 0, 4, 10);
  // pieces of a harness hung from iron hooks along the beam, each at its own length: breastplate, helm, pauldrons, gorget, greaves, shield
  const hook = (x, y1) => { for (let j = 8; j < y1; j++) img.px(x, j, I[3]); img.px(x - 1, y1, I[2]); img.px(x + 1, y1, I[4]); };
  hook(20, 18); img.line(20, 18, 13, 25, I[3]); img.line(20, 18, 27, 25, I[3]); breastplate(img, 20, 24, 26, 30);
  hook(48, 14); helmFront(img, 48, 15, { hw: 7 }); block(img, 46, 12, 5, 4, I, 4);
  hook(74, 14); for (const dx of [-8, 8]) { const sh = new Shape(w, h); sh.poly([[74 + dx - 6, 18], [74 + dx + 6, 18], [74 + dx + 7, 30], [74 + dx - 7, 30]], 1); sh.ell(74 + dx, 18, 6, 4, 2); render(img, sh, { 1: cy(S, 2), 2: ba(S, 3) }); for (const yy of [23, 27]) img.hline(74 + dx - 6, 74 + dx + 6, yy, S[1]); } block(img, 70, 12, 9, 3, Lt, 3);
  hook(102, 14); { const g = new Shape(w, h); g.poly([[94, 16], [110, 16], [112, 22], [92, 22]], 1); g.poly([[92, 22], [112, 22], [115, 28], [89, 28]], 2); g.poly([[89, 28], [115, 28], [117, 34], [87, 34]], 1); render(img, g, { 1: cy(S, 2), 2: cy(S, 3) }); for (const yy of [22, 28]) img.hline(89, 115, yy, S[0]); img.hline(96, 108, 16, S[4]); for (let x = 99; x < 106; x++) img.px(x, 17, DP[1]); }
  hook(131, 14); greave(img, 126, 14, 32, 8); greave(img, 136, 14, 32, 8); cord(img, 126, 12, 136, 12, Lt, 3, 0);
  hook(154, 14); { const sd = new Shape(w, h); sd.poly([[144, 16], [164, 16], [163, 36], [154, 46], [145, 36]], 1); render(img, sd, { 1: bx(CP, 3, { hi: 1 }) }); block(img, 144, 16, 20, 3, G, 3); bellG(img, 154, 22, G, 3); }
  return done(img); }

export const F = [
  { k: 'weight_rig', title: 'Counterweight rig with stone and shot', at: 'ceil', paint: weightRig },
  { k: 'wheel_chandelier', title: 'Cartwheel chandelier with candles', at: 'ceil', paint: wheelChandelier },
  { k: 'hung_war_bell', title: 'War-bell on its yoke', at: 'ceil', paint: hungBell },
  { k: 'cage_skeleton', title: 'Hanging cage with a skeleton', at: 'ceil', paint: cageSkeleton },
  { k: 'hoist_rig', title: 'Giant hoist with block and fall', at: 'ceil', paint: hoistRig },
  { k: 'banner_blue_long', title: 'Long blue banner with a golden chevron', at: 'ceil', paint: bannerBell },
  { k: 'pennon_row', title: 'Row of company pennons', at: 'ceil', paint: bannerPennons },
  { k: 'sword_rack_chained', title: 'Racks of sheathed swords hung by chains', at: 'ceil', paint: swordRackChained },
  { k: 'harness_rail', title: 'Rail of saddle, bridle and horseshoes', at: 'ceil', paint: harnessRail },
  { k: 'rafter_gear', title: 'Rafters hung with the garrison\'s gear', at: 'ceil', paint: rafterGear },
  { k: 'hung_brazier', title: 'Chained iron brazier', at: 'ceil', paint: hungBrazier },
  { k: 'armour_line', title: 'Line of hung armour', at: 'ceil', paint: armourLine },
];
