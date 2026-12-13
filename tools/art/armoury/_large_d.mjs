// Large scenery, batch D: the testing gibbet, the jig, bunks, the stove, the lion, the dais and the bell frame.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, sphere, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain } from './_large_kit.mjs';
import { tube, mailRings, breastplate, torchHead, haze } from './_large_kit.mjs';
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

function swordJig() { const w = 144, h = 100, img = new Img(w, h);
  // the long bench with its trestles
  block(img, 0, 66, w, 8, Wd, 5); oak(img, 2, 74, w - 4, 8, 3, { vert: false, bs: 4, seed: 4 }); for (const x of [6, w - 14]) postV(img, x, 82, 8, 18, Wd, 3); block(img, 2, 96, w - 4, 4, Wd, 2);
  for (let x = 14; x < w - 14; x += 34) { block(img, x, 76, 26, 16, Wd, 2); block(img, x + 2, 78, 22, 2, Wd, 4); }
  // three blades at three stages clamped in a row: a bar, a ground blade, a polished blade with its hilt
  const bl = (x, y, len, tone, hilt) => { for (let i = 0; i < len; i++) { img.px(x + i, y, S[tone + 1]); img.px(x + i, y + 1, S[tone]); img.px(x + i, y + 2, S[tone - 1 < 0 ? 0 : tone - 1]); } if (hilt) { block(img, x - 6, y - 2, 6, 6, Lt, 3); block(img, x, y - 4, 3, 10, G, 3); sphere(img, x - 8, y + 1, 2.2, G, 4); } };
  bl(40, 60, 70, 1, false); for (let i = 0; i < 70; i += 12) img.px(40 + i, 59, I[3]); bl(30, 52, 80, 2, false); for (let i = 0; i < 80; i++) if (i % 2) img.px(30 + i, 53, S[4]); bl(36, 44, 94, 3, true); img.hline(36, 126, 44, S[5]); img.px(130, 45, S[4]); img.px(131, 46, S[3]);
  // the clamps and the swing frame above: iron posts, a cross-bar, a screw with a wheel
  for (const x of [48, 88, 120]) { block(img, x, 40, 4, 26, I, 3); block(img, x - 2, 38, 8, 4, I, 4); }
  block(img, 36, 20, 96, 6, I, 4); for (const x of [40, 124]) block(img, x, 20, 6, 36, I, 3); block(img, 36, 18, 10, 4, I, 5);
  rod(img, 84, 26, 84, 44, I, 4, 2); const wh = new Shape(w, h); wh.ring(84, 18, 3, 9, 1); wh.line(76, 18, 92, 18, 2, 2); wh.line(84, 10, 84, 26, 2, 2); render(img, wh, { 1: bx(I, 4), 2: bx(I, 3) });
  block(img, 76, 44, 16, 6, I, 4);
  // the oil and the whet: a pot, a stone, a strop
  block(img, 8, 56, 12, 10, BR, 4); block(img, 6, 54, 16, 3, BR, 5); block(img, 22, 62, 14, 4, St, 5); block(img, 4, 40, 4, 26, Wd, 3); for (let y = 42; y < 64; y += 5) { img.px(5, y, Lt[2]); img.px(6, y + 1, Lt[3]); }
  // blanks leaning in a rack at the right
  for (let i = 0; i < 5; i++) rod(img, 126 + i * 3, 66, 130 + i * 2, 4 + i * 2, S, 2 + (i % 3), 2);
  return done(img); }

function bunks() { const w = 124, h = 136, img = new Img(w, h);
  for (const x of [4, 112]) postV(img, x, 4, 8, 130, Wd, 3, { grain: (i, j) => ((j + i * 5) % 19 === 0 ? -1 : 0) }); postV(img, 56, 4, 8, 130, Wd, 3);
  for (const t of [0, 1, 2]) { const y = 38 + t * 40;
    block(img, 4, y, 116, 5, Wd, 4); block(img, 4, y + 5, 116, 2, Wd, 2);
    // straw tick, a blanket in oxblood, a pillow
    const st = new Shape(w, h); st.poly([[10, y - 6], [112, y - 6], [112, y], [10, y]], 1); render(img, st, { 1: cy(W, 1) }); for (let x = 12; x < 110; x += 5) img.px(x, y - 4, W[2]);
    const bk = new Shape(w, h); bk.poly([[36, y - 12], [108, y - 12], [108, y - 1], [36, y - 1]], 1); render(img, bk, { 1: cy(t === 1 ? E.glass : CP, 3) }); for (let x = 40; x < 106; x += 9) for (let j = 0; j < 9; j++) img.px(x, y - 12 + j, t === 1 ? E.glass[2] : CP[2]);
    if (t === 2) for (let x = 36; x < 108; x++) { img.px(x, y - 8, G[2]); }
    const pl = new Shape(w, h); pl.ell(24, y - 9, 11, 5, 1); render(img, pl, { 1: ba(Z.gambeson, 3) }); img.hline(14, 34, y - 9, Z.gambeson[1]);
  }
  // railing on the top bunk, a ladder, boots and a lantern
  block(img, 4, 20, 116, 3, Wd, 4); for (let x = 12; x < 112; x += 22) block(img, x, 20, 3, 14, Wd, 3);
  rod(img, 116, 14, 116, 136, Wd, 3, 3); for (let y = 24; y < 134; y += 10) block(img, 116, y, 8, 3, Wd, 4);
  for (const [x, y] of [[40, 80], [88, 120]]) { block(img, x, y, 6, 10, Lt, 3); block(img, x + 6, y + 6, 6, 4, Lt, 3); }
  rod(img, 60, 6, 60, 14, I, 3, 2); block(img, 56, 14, 8, 8, I, 3); block(img, 57, 16, 6, 5, FL, 3); img.px(59, 17, FL[4]);
  block(img, 4, 130, 116, 6, Wd, 3);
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
  // a lion couchant, facing left: haunch, long back, chest, forepaws stretched, mane, head
  const ln = new Shape(w, h); ln.ell(88, 70, 26, 18, 1); ln.ell(62, 68, 36, 15, 1); ln.ell(52, 62, 16, 22, 1); ln.poly([[22, 88], [64, 88], [64, 76], [30, 74], [20, 82]], 2); ln.poly([[40, 80], [66, 80], [66, 88], [34, 88]], 2);
  render(img, ln, { 1: cy(R, 3), 2: bx(R, 3, { hi: 1 }) });
  for (let y = 62; y < 84; y++) for (let x = 78; x < 112; x++) if (img.a(x, y) && ((x - 78) + y * 2) % 17 === 0) img.px(x, y, R[2]);
  img.hline(26, 40, 83, R[1]); img.hline(28, 62, 86, R[1]); for (const x of [26, 30, 34]) img.vline(x, 78, 85, R[1]);
  const mane = new Shape(w, h), pts = []; for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2, r = (k % 2 ? 23 : 19); pts.push([40 + Math.cos(a) * r * 0.95, 40 + Math.sin(a) * r]); } mane.poly(pts, 1); render(img, mane, { 1: ba(R, 3) });
  for (let k = 0; k < 9; k++) { const a = Math.PI * 0.5 + k * 0.45; for (let t = 8; t < 22; t++) { const x = 40 + Math.cos(a) * t * 0.95, y = 40 + Math.sin(a) * t; if (img.a(Math.round(x), Math.round(y))) img.px(Math.round(x), Math.round(y), R[k % 2 ? 2 : 4]); } }
  const fc = new Shape(w, h); fc.ell(36, 40, 11, 12, 1); fc.poly([[26, 44], [14, 48], [14, 56], [30, 58]], 1); render(img, fc, { 1: ba(R, 4) });
  img.px(28, 36, DP[0]); img.px(29, 36, DP[0]); img.hline(26, 31, 34, R[1]); img.px(15, 48, DP[0]); img.px(16, 48, DP[0]); img.hline(18, 28, 56, DP[1]); img.px(22, 52, R[2]); img.px(22, 53, R[2]);
  img.px(36, 28, R[1]); img.px(37, 27, R[1]);
  const tl = new Shape(w, h); tl.curve([[110, 78], [124, 80], [128, 66], [118, 58]], 1, 3); render(img, tl, { 1: cy(R, 3) }); sphere(img, 118, 56, 3.5, R, 4);
  // the shield propped under the paws: oxblood, gold hem, the bell
  const sd = new Shape(w, h); sd.poly([[6, 60], [34, 60], [32, 76], [20, 88], [8, 76]], 1); render(img, sd, { 1: bx(CP, 3, { hi: 1 }) }); block(img, 6, 60, 28, 3, G, 3); bellG(img, 20, 65, G, 3);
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

function gallowsBell() { const w = 136, h = 170, img = new Img(w, h);
  block(img, 6, 158, 124, 12, St, 3); ashlar(img, 7, 159, 122, 11, { seed: 17, ch: 5, bw: 16 }); block(img, 8, 154, 120, 6, St, 5);
  for (const x of [14, 104]) postV(img, x, 6, 16, 150, Wd, 3, { grain: (i, j) => ((j * 2 + i * 3) % 23 === 0 ? -1 : 0) }); for (const x of [10, 100]) block(img, x, 146, 24, 10, Wd, 4);
  beamH(img, 6, 6, 124, 14, Wd, 4, { grain: (i, j) => ((i * 3 + j) % 17 === 0 ? -1 : 0) }); strap(img, 12, 5, 4, 16); strap(img, 108, 5, 4, 16);
  rod(img, 28, 100, 40, 22, Wd, 3, 6); rod(img, 100, 100, 88, 22, Wd, 3, 6);
  // the yoke and the great bell with a clapper
  block(img, 38, 20, 60, 8, Wd, 3); block(img, 56, 28, 24, 6, I, 3); for (const x of [58, 74]) rivets(img, [[x, 30]]);
  const bl = new Shape(w, h); bl.turn(68, [[34, 10], [40, 14], [52, 20], [78, 26], [100, 33], [116, 41], [122, 44]], 1); render(img, bl, { 1: cy(BR, 3) });
  for (const y of [48, 54]) for (let x = 36; x < 102; x++) if (img.a(x, y)) img.px(x, y, BR[1 + (y === 54 ? 1 : 0)]);
  for (let y = 108; y < 114; y++) for (let x = 30; x < 108; x++) if (img.a(x, y)) img.px(x, y, BR[y === 108 ? 5 : y === 109 ? 2 : 3]); for (let y = 118; y < 122; y++) for (let x = 24; x < 112; x++) if (img.a(x, y)) img.px(x, y, BR[y === 118 ? 5 : 1]);
  for (let i = 0; i < 12; i++) { const x = 44 + (i * 7) % 40, y = 70 + (i * 11) % 34; if (img.a(x, y) && img.a(x + 3, y)) { img.px(x, y, VG[2]); img.px(x + 1, y, VG[1]); img.px(x, y + 1, VG[1]); } }
  bellG(img, 68, 66, G, 3); for (let k = 0; k < 3; k++) img.hline(52, 84, 88 + k * 4, BR[5]);
  sphere(img, 68, 124, 5, I, 3); rod(img, 68, 102, 68, 120, I, 3, 2);
  // the wheel and rope: a spoked pulley wheel at the end of the yoke, the rope down to a hand grip
  wheel(img, 118, 40, 14, { spokes: 8, rot: 0.1 }); cord(img, 132, 40, 130, 120, Rp, 2, 2); cord(img, 131, 40, 129, 120, Rp, 3, 2); block(img, 126, 118, 8, 8, Wd, 4); for (let y = 126; y < 140; y++) img.px(130, y, Rp[2 + (y & 1)]);
  return done(img); }

export const D = [
  { k: 'weapon_gibbet', title: 'Weapon tester\'s gibbet with a dummy', at: 'floor', paint: gibbet },
  { k: 'sword_jig', title: 'Sword-forging jig and bench', at: 'floor', paint: swordJig },
  { k: 'bunks_stacked', title: 'Barracks bunks, three high', at: 'floor', paint: bunks },
  { k: 'stove_cauldron', title: 'Stove with a steaming cauldron', at: 'floor', paint: stoveCauldron },
  { k: 'stone_lion', title: 'Stone lion on a bell shield', at: 'floor', paint: stoneLion },
  { k: 'dais_standard', title: 'Dais with the company standard', at: 'floor', paint: daisStandard },
  { k: 'gallows_bell', title: 'Great bell on a gallows frame', at: 'floor', paint: gallowsBell },
];
