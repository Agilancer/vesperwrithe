// Large scenery, batch D: the testing gibbet, the jig, bunks, the stove, the lion, the dais and the bell frame.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, sphere, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain } from './_large_kit.mjs';
import { tube, mailRings, breastplate, torchHead, haze, bigBell } from './_large_kit.mjs';
const MI = E.mist, MA = E.marble, VG = E.verdigris;

function gibbet() { const w = 104, h = 158, img = new Img(w, h);
  block(img, 8, 148, 88, 10, St, 3); ashlar(img, 9, 149, 86, 9, { seed: 3, ch: 5, bw: 16 }); block(img, 12, 142, 80, 8, Wd, 3);
  postV(img, 24, 8, 12, 136, Wd, 3, { grain: (i, j) => ((j * 3 + i * 7) % 17 === 0 ? -1 : 0) }); rod(img, 26, 130, 44, 112, Wd, 3, 4); rod(img, 32, 8, 58, 28, Wd, 3, 5);
  beamH(img, 22, 4, 76, 8, Wd, 4); strap(img, 22, 3, 3, 10); strap(img, 54, 3, 3, 10); block(img, 20, 2, 8, 3, I, 5);
  chain(img, 82, 12, 36); block(img, 78, 36, 8, 4, I, 4);
  // a dummy: straw head, mail-clad trunk, a hacked leather arm; an axe still in it
  const hd = new Shape(w, h); hd.ell(82, 48, 8, 9, 1); render(img, hd, { 1: ba(Rg, 3) }); for (let i = 0; i < 4; i++) img.hline(76 + i, 88, 43 + i * 3, Rg[1]); img.px(79, 47, DP[0]); img.px(85, 47, DP[0]); for (let j = 0; j < 5; j++) img.px(80 + j, 52 + (j & 1), Rg[1]);
  const tr = new Shape(w, h); tr.poly([[68, 58], [96, 58], [100, 74], [96, 110], [68, 110], [64, 74]], 1); render(img, tr, { 1: cy(S, 1, { tone: mail }) });
  for (let y = 60; y < 108; y += 9) { img.px(70, y, S[4]); img.px(90, y + 2, S[4]); } block(img, 66, 98, 32, 5, Lt, 3); img.px(82, 100, G[4]);
  const arm = new Shape(w, h); arm.poly([[58, 62], [66, 60], [66, 86], [60, 92], [54, 84]], 1); render(img, arm, { 1: cy(Lt, 3) }); for (let k = 0; k < 4; k++) { img.px(57 + k, 70 + k, Lt[1]); img.px(58 + k, 70 + k, Lt[1]); }
  rod(img, 98, 82, 68, 80, Wd, 3, 3); block(img, 56, 72, 16, 12, S, 3); img.hline(56, 71, 72, S[5]); img.hline(56, 62, 75, S[1]);
  // the cuts: dark notches along the chest
  for (const [x, y] of [[72, 66], [76, 78], [88, 70], [90, 90]]) { img.px(x, y, S[0]); img.px(x + 1, y + 1, S[0]); img.px(x + 2, y + 2, S[0]); }
  // a rack of test blades to the left, and a bucket of sand
  for (let i = 0; i < 3; i++) { block(img, 4, 84 + i * 14, 18, 3, Wd, 4); blade(img, 5, 82 + i * 14, 20, 82 + i * 14 + 1, 2, S); }
  barrel(img, 28, 124, 16, 18);
  return done(img); }

function swordJig() { const w = 116, h = 104, img = new Img(w, h), fy = h;
  // a swordsmith's bench with the blades at three stages lying on a rack behind it: the bar, the ground blade, the polished blade with its hilt; a vise, a whetstone, an oil-pot
  block(img, 2, fy - 40, w - 4, 6, Wd, 5); block(img, 2, fy - 34, w - 4, 7, Wd, 2); for (const x of [8, w - 16]) postV(img, x, fy - 27, 8, 27, Wd, 3); block(img, 6, fy - 12, w - 12, 4, Wd, 2);
  for (let x = 20; x < w - 20; x += 32) { block(img, x, fy - 32, 24, 14, Wd, 2); block(img, x + 2, fy - 30, 20, 2, Wd, 4); }
  // the rack: two oak uprights and three shelves, a blade on each
  for (const x of [8, 62]) postV(img, x, 10, 5, fy - 50, Wd, 3);
  for (const y of [24, 40, 56]) { block(img, 6, y, 62, 3, Wd, 5); block(img, 6, y + 3, 62, 1, Wd, 2); }
  const bl = (x, y, len, tone) => { for (let i = 0; i < len; i++) { img.px(x + i, y, S[tone + 1]); img.px(x + i, y + 1, S[tone]); img.px(x + i, y + 2, S[Math.max(0, tone - 1)]); } img.px(x + len, y + 1, S[tone]); };
  bl(14, 21, 38, 1); for (let i = 0; i < 38; i += 12) img.px(14 + i, 20, I[3]);                        // the raw bar, dull
  bl(12, 37, 40, 2); for (let i = 0; i < 40; i += 2) img.px(12 + i, 38, S[4]);                       // ground, a fuller down it
  bl(24, 53, 36, 3); img.hline(24, 59, 53, S[5 > 4 ? 4 : 4]); block(img, 17, 52, 6, 5, Lt, 3); block(img, 22, 50, 3, 9, G, 3); sphere(img, 14, 54, 2.2, G, 4);   // polished, with its hilt
  // on the bench: a vise with a bar in it, a whetstone, an oil-pot, a hammer
  block(img, 78, fy - 56, 12, 16, I, 3); block(img, 76, fy - 58, 16, 4, I, 5); block(img, 90, fy - 52, 5, 8, I, 4); rod(img, 95, fy - 48, 104, fy - 48, I, 4, 2); sphere(img, 105, fy - 48, 2.2, I, 5); block(img, 80, fy - 66, 8, 10, S, 2); img.hline(80, 87, fy - 66, S[4]);
  block(img, 24, fy - 46, 14, 6, St, 5); block(img, 26, fy - 48, 10, 2, St, 6); block(img, 46, fy - 48, 10, 8, BR, 4); block(img, 45, fy - 50, 12, 3, BR, 5);
  rod(img, 58, fy - 42, 70, fy - 42, Wd, 3, 3); block(img, 68, fy - 46, 8, 7, I, 3);
  // a strop hung on the end post
  cord(img, 66, 12, 66, 18, Lt, 3, 0); block(img, 64, 18, 5, 18, Lt, 3);
  return done(img); }

function bunks() { const w = 112, h = 136, img = new Img(w, h);
  // three bunks high: corner posts, plank beds, straw ticks 76 long, blankets and pillows, a ladder at the right
  for (const x of [2, 88]) postV(img, x, 4, 8, 130, Wd, 3, { grain: (i, j) => ((j + i * 5) % 19 === 0 ? -1 : 0) });
  for (const t of [0, 1, 2]) { const y = 38 + t * 40;
    block(img, 2, y, 94, 5, Wd, 4); block(img, 2, y + 5, 94, 2, Wd, 2);
    const st = new Shape(w, h); st.poly([[12, y - 5], [88, y - 5], [88, y], [12, y]], 1); render(img, st, { 1: cy(W, 1) }); for (let x = 14; x < 86; x += 5) img.px(x, y - 3, W[2]);
    const bk = new Shape(w, h); bk.poly([[34, y - 11], [86, y - 11], [86, y - 1], [34, y - 1]], 1); render(img, bk, { 1: cy(t === 1 ? E.glass : CP, 3) }); for (let x = 38; x < 84; x += 9) for (let j = 0; j < 9; j++) img.px(x, y - 11 + j, t === 1 ? E.glass[2] : CP[2]);
    if (t === 2) for (let x = 34; x < 86; x++) { img.px(x, y - 7, G[2]); }
    const pl = new Shape(w, h); pl.ell(24, y - 8, 10, 4, 1); render(img, pl, { 1: ba(Z.gambeson, 3) }); img.hline(15, 33, y - 8, Z.gambeson[1]);
  }
  block(img, 2, 20, 94, 3, Wd, 4); for (let x = 14; x < 88; x += 22) block(img, x, 20, 3, 14, Wd, 3);
  rod(img, 100, 14, 100, 136, Wd, 3, 3); rod(img, 110, 14, 110, 136, Wd, 3, 3); for (let y = 24; y < 134; y += 10) block(img, 101, y, 9, 3, Wd, 4);
  for (const [x, y] of [[18, 120], [60, 120]]) { block(img, x, y, 6, 10, Lt, 3); block(img, x + 6, y + 6, 6, 4, Lt, 3); }
  block(img, 2, 130, 94, 6, Wd, 3);
  return done(img); }

function stoveCauldron() { const w = 112, h = 112, img = new Img(w, h), flames = [], fy = h;
  // a brick stove with an iron plate 40 over the floor, a fire door glowing, a flue up to the vault; a cauldron 34 wide on the plate
  const x0 = 30, x1 = 90, py = fy - 40;
  block(img, x0 - 2, fy - 5, x1 - x0 + 4, 5, St, 4); ashlar(img, x0 - 1, fy - 4, x1 - x0 + 2, 4, { seed: 12, ch: 4, bw: 12 });
  for (let y = py + 4; y < fy - 5; y++) for (let x = x0; x < x1; x++) { let t = 3; const row = Math.floor((y - py - 4) / 5), off = row % 2 ? 6 : 0, bx0 = (x - x0 + off) % 12; if ((y - py - 4) % 5 === 4 || bx0 === 0) t = 1; else if ((y - py - 4) % 5 === 0) t = 4; else if (x > x1 - 5) t = 4; img.px(x, y, idx(E.hall, t)); }
  block(img, x0 - 2, py, x1 - x0 + 4, 4, I, 4); for (let x = x0; x < x1; x += 8) img.px(x, py + 2, I[5]);
  // the fire door
  block(img, 42, fy - 30, 28, 20, I, 3); for (let y = fy - 27; y < fy - 13; y += 3) for (let x = 46; x < 66; x++) img.px(x, y, FL[(x + y) % 5 === 0 ? 4 : y > fy - 18 ? 3 : 2]); block(img, 44, fy - 28, 24, 2, I, 2); block(img, 44, fy - 12, 24, 2, I, 2); block(img, 42, fy - 30, 28, 3, I, 5); rivets(img, [[44, fy - 26], [68, fy - 26], [44, fy - 14], [68, fy - 14]]); block(img, 55, fy - 34, 3, 5, I, 5);
  for (let i = 0; i < 5; i++) flame(img, 48 + i * 4, fy - 14, 5 + (i * 5) % 5, FL); flames.push([56, fy - 20]);
  // the flue: a black pipe rising from the plate's back corner, collared, to the vault
  postV(img, 79, 0, 9, py, I, 3); block(img, 77, py - 6, 13, 4, I, 5); block(img, 77, 20, 13, 3, I, 5); block(img, 77, 56, 13, 3, I, 5);
  // the cauldron, 34 wide: a bellied iron pot, a rolled rim, lugs and a bail, a ladle in it
  const cl = new Shape(w, h), cxp = 50; cl.ell(cxp, py - 11, 17, 12, 1); cl.rect(cxp - 15, py - 11, 30, 11, 1); render(img, cl, { 1: ba(I, 3) });
  block(img, cxp - 17, py - 24, 34, 4, I, 5); for (let x = cxp - 16; x < cxp + 16; x++) img.px(x, py - 23, I[4]);
  block(img, cxp - 20, py - 21, 4, 4, I, 4); block(img, cxp + 16, py - 21, 4, 4, I, 4);
  { const bl = new Shape(w, h); bl.curve([[cxp - 19, py - 22], [cxp - 12, py - 36], [cxp + 12, py - 36], [cxp + 19, py - 22]], 1, 2); render(img, bl, { 1: bx(I, 3, { hi: 1 }) }); }
  rod(img, cxp + 4, py - 30, cxp + 14, py - 22, Wd, 3, 3); block(img, cxp + 1, py - 31, 6, 3, I, 4);
  haze(img, cxp - 6, py - 26, 4, { w0: 4, w1: 8, drift: 3 });
  // split logs stacked at the left, a coal scuttle at the right
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3 - r; i++) { const x = 2 + i * 9 + r * 4, y = fy - 9 - r * 8; sphere(img, x + 4, y + 4, 4.2, Wd, 3); img.px(x + 4, y + 4, Wd[1]); img.px(x + 4, y + 3, Wd[4]); }
  block(img, 96, fy - 12, 14, 12, I, 3); rod(img, 96, fy - 12, 110, fy - 17, I, 3, 2); block(img, 95, fy - 14, 16, 3, I, 4);
  return { img: done(img), flames }; }

function stoneLion() { const w = 132, h = 112, img = new Img(w, h), R = MA;
  block(img, 4, 94, 124, 18, St, 3); ashlar(img, 5, 95, 122, 17, { seed: 15, ch: 8, bw: 20 }); block(img, 8, 88, 116, 8, St, 5); for (let x = 8; x < 124; x++) img.px(x, 89, St[6]);
  bellG(img, 66, 98, St, 6);
  // a lion couchant, facing left: a long back, the chest, the haunch as a round thigh with its hind paw folded forward, two forepaws stretched out with their toes, a curled tail
  const ln = new Shape(w, h); ln.ell(74, 70, 38, 17, 1); ln.ell(52, 68, 14, 19, 1); render(img, ln, { 1: cy(R, 3) });
  const th = new Shape(w, h); th.ell(100, 72, 17, 16, 1); render(img, th, { 1: ba(R, 4) }); for (let a = 0.4; a < 2.6; a += 0.07) { const x = Math.round(100 + Math.cos(a) * 17), y = Math.round(72 + Math.sin(a) * 15.5); img.px(x, y, R[1]); } for (let a = 3.3; a < 4.3; a += 0.07) img.px(Math.round(100 + Math.cos(a) * 17), Math.round(72 + Math.sin(a) * 15.5), R[1]);
  { const hp = new Shape(w, h); hp.ell(82, 85, 10, 4, 1); hp.rect(74, 80, 18, 5, 1); render(img, hp, { 1: bx(R, 4, { hi: 1 }) }); for (const x of [74, 77, 80]) img.vline(x, 83, 87, R[1]); img.hline(78, 90, 80, R[1]); }
  // the forelegs, long, flat on the stone, paws with toes
  { const fl_ = new Shape(w, h); fl_.poly([[40, 72], [48, 72], [48, 88], [8, 88], [8, 84], [14, 80], [36, 78]], 1); fl_.poly([[48, 74], [58, 74], [58, 88], [30, 88], [30, 84], [38, 80]], 2); render(img, fl_, { 1: bx(R, 4, { hi: 1 }), 2: bx(R, 3, { hi: 1 }) });
    for (const x of [11, 15, 19]) img.vline(x, 83, 87, R[1]); for (const x of [32, 36, 40]) img.vline(x, 83, 87, R[1]); img.hline(14, 36, 80, R[5]); img.hline(10, 47, 88, R[1]); }
  // the mane: a ring of flame-shaped locks about the head
  const mane = new Shape(w, h), pts = []; for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2, r = (k % 2 ? 23 : 19); pts.push([34 + Math.cos(a) * r * 0.95, 44 + Math.sin(a) * r]); } mane.poly(pts, 1); render(img, mane, { 1: ba(R, 3) });
  for (let k = 0; k < 9; k++) { const a = Math.PI * 0.5 + k * 0.45; for (let t = 8; t < 22; t++) { const x = 34 + Math.cos(a) * t * 0.95, y = 44 + Math.sin(a) * t; if (img.a(Math.round(x), Math.round(y))) img.px(Math.round(x), Math.round(y), R[k % 2 ? 2 : 4]); } }
  const fc = new Shape(w, h); fc.ell(30, 44, 11, 12, 1); fc.poly([[20, 48], [8, 52], [8, 60], [24, 62]], 1); render(img, fc, { 1: ba(R, 4) });
  img.px(22, 40, DP[0]); img.px(23, 40, DP[0]); img.hline(20, 25, 38, R[1]); img.px(9, 52, DP[0]); img.px(10, 52, DP[0]); img.hline(12, 22, 60, DP[1]); img.px(16, 56, R[2]); img.px(16, 57, R[2]);
  { const ear = new Shape(w, h); ear.ell(42, 32, 3, 3, 1); render(img, ear, { 1: ba(R, 3) }); }
  const tl = new Shape(w, h); tl.curve([[114, 82], [124, 84], [128, 72], [120, 64]], 1, 3); render(img, tl, { 1: cy(R, 3) }); sphere(img, 119, 62, 4, R, 4);
  return done(img); }

function daisStandard() { const w = 160, h = 160, img = new Img(w, h);
  // a three-step dais with a runner of oxblood
  for (let k = 0; k < 3; k++) { const y = 146 - k * 12, x0 = 4 + k * 12, ww = w - 8 - k * 24; block(img, x0, y, ww, 14, St, 4); ashlar(img, x0 + 1, y + 3, ww - 2, 11, { seed: 20 + k, ch: 6, bw: 18, b: 3 }); block(img, x0, y, ww, 3, St, 6); }
  for (let k = 0; k < 3; k++) { const y = 146 - k * 12; for (let x = 66; x < 94; x++) { img.px(x, y, CP[4]); img.px(x, y + 1, CP[3]); img.px(x, y + 2, CP[2]); } } for (let y = 108; y < 148; y++) for (let x = 66; x < 94; x++) if (y > 131 || x > 0) { if (img.a(x, y) && y < 146 && y % 12 > 2) img.px(x, y, CP[2 + (x > 88 ? 1 : 0)]); } block(img, 66, 110, 28, 2, G, 3);
  // the standard: a tall pole, a crossbar, a great banner, a finial bell, tassels
  postV(img, 77, 4, 6, 112, Wd, 3); sphere(img, 80, 5, 4, G, 4); bellG(img, 80, 8, G, 4); block(img, 38, 18, 84, 5, Wd, 4); sphere(img, 38, 20, 2.5, G, 4); sphere(img, 122, 20, 2.5, G, 4);
  cloth(img, 42, 23, 76, 64, CP, 3, { tails: 'point', trim: G, sides: true, per: 11, sway: 1.5 }); bellG(img, 80, 36, G, 4); for (let y = 54; y < 76; y++) { img.px(80, y, G[3]); } for (const x of [50, 108]) { for (let j = 0; j < 8; j++) img.px(x, 26 + j, G[2]); } 
  cord(img, 44, 23, 36, 40, G, 2, 0); block(img, 33, 40, 6, 7, G, 4);
  // spears flanking on the top step, a drum
  for (const [x, dx] of [[52, -6], [108, 6]]) { rod(img, x, 118, x + dx, 30, Wd, 3, 3); const hd = new Shape(w, h); hd.poly([[x + dx - 3, 36], [x + dx + 3, 36], [x + dx, 18]], 1); render(img, hd, { 1: bx(S, 3) }); }
  barrel(img, 98, 98, 22, 20, Wd, 3, 2); for (let x = 100; x < 118; x += 3) { img.px(x, 100, Lt[3]); img.px(x + 1, 116, Lt[2]); } const dr = new Shape(w, h); dr.ell(109, 98, 11, 3, 1); render(img, dr, { 1: bx(W, 2) }); 
  return done(img); }

function gallowsBell() { const w = 98, h = 120, img = new Img(w, h), cx = 46;
  // an oak gallows frame on a stone sill, the yoke, a bell 60 tall and 60 wide, a wheel and a rope
  block(img, 4, 110, 88, 10, St, 3); ashlar(img, 5, 111, 86, 9, { seed: 17, ch: 5, bw: 16 }); block(img, 6, 106, 84, 5, St, 5);
  for (const x of [8, 72]) postV(img, x, 4, 12, 104, Wd, 3, { grain: (i, j) => ((j * 2 + i * 3) % 23 === 0 ? -1 : 0) }); for (const x of [4, 68]) block(img, x, 98, 20, 8, Wd, 4);
  beamH(img, 4, 4, 90, 10, Wd, 4, { grain: (i, j) => ((i * 3 + j) % 17 === 0 ? -1 : 0) }); strap(img, 9, 3, 3, 12); strap(img, 74, 3, 3, 12);
  rod(img, 19, 70, 27, 14, Wd, 3, 5); rod(img, 69, 70, 61, 14, Wd, 3, 5);
  block(img, 26, 14, 40, 6, Wd, 3); block(img, 38, 19, 16, 4, I, 3); for (const x of [40, 50]) rivets(img, [[x, 20]]);
  bigBell(img, cx, 22, 60, 30, BR, { b: 3 });
  for (let i = 0; i < 8; i++) { const x = 28 + (i * 7) % 36, y = 46 + (i * 11) % 24; if (img.a(x, y) && img.a(x + 3, y)) { img.px(x, y, VG[2]); img.px(x + 1, y, VG[1]); img.px(x, y + 1, VG[1]); } }
  bellG(img, cx, 44, G, 3); for (let k = 0; k < 2; k++) img.hline(28, 64, 62 + k * 3, BR[5]);
  sphere(img, cx, 86, 4, I, 3); rod(img, cx, 68, cx, 83, I, 3, 2);
  wheel(img, 82, 28, 10, { spokes: 8, rot: 0.1 }); cord(img, 92, 28, 91, 88, Rp, 2, 2); cord(img, 91, 28, 90, 88, Rp, 3, 2); block(img, 87, 86, 7, 7, Wd, 4);
  return done(img); }

export const D = [
  { k: 'weapon_gibbet', title: 'Weapon tester\'s gibbet with a dummy', at: 'floor', paint: gibbet },
  { k: 'sword_jig', title: 'Swordsmith\'s bench with blades at three stages', at: 'floor', paint: swordJig },
  { k: 'bunks_stacked', title: 'Barracks bunks, three high', at: 'floor', paint: bunks },
  { k: 'stove_cauldron', title: 'Stove with a steaming cauldron', at: 'floor', paint: stoveCauldron },
  { k: 'stone_lion', title: 'Stone lion on a bell shield', at: 'floor', paint: stoneLion },
  { k: 'dais_standard', title: 'Dais with the company standard', at: 'floor', paint: daisStandard },
  { k: 'gallows_bell', title: 'Great bell on a gallows frame', at: 'floor', paint: gallowsBell },
];
