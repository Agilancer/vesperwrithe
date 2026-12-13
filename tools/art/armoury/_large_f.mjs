// Large scenery, batch F: what hangs from the ceiling.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, sphere, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain, bigBell } from './_large_kit.mjs';
import { tube, mailRings, breastplate, torchHead } from './_large_kit.mjs';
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
  block(img, 94, 84, 14, 6, I, 4); for (let k = 0; k < 3; k++) for (let i = 0; i < 4 - k; i++) sphere(img, 88 + i * 9 + k * 4, 112 - k * 8, 4.6, St, 4);
  const cg = new Shape(w, h); cg.rect(80, 90, 40, 4, 1); cg.rect(80, 134, 40, 4, 1); render(img, cg, { 1: bx(I, 3) }); for (const x of [82, 92, 102, 112, 118]) img.vline(x, 94, 133, I[3]);
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4 - k; i++) sphere(img, 88 + i * 9 + k * 4, 128 - k * 8, 4.2, St, 4);
  return done(img); }

function wheelChandelier() { const w = 160, h = 110, img = new Img(w, h), cx = 80, flames = [];
  chain(img, cx, 0, 32); crown(img, cx, 28);
  for (const x1 of [26, 134]) { img.line(cx - 3, 40, x1, 64, I[3]); img.line(cx + 3, 40, x1, 64, I[2]); img.line(cx + 2, 40, x1 + 1, 64, I[1]); }
  chain(img, cx, 38, 62);
  // the wheel: rim as an oak band, iron tyre, spokes to a hub, seen a little from below
  const ry = 10, rx = 64, cyc = 70;
  for (let a = Math.PI * 0.0; a <= Math.PI; a += 0.008) { for (let t = 0; t < 5; t++) img.px(Math.round(cx + Math.cos(a) * rx), Math.round(cyc + Math.sin(a) * ry) + t, idx(Wd, 3 + (t === 0 ? 2 : t === 4 ? -1 : 0))); }
  for (let a = Math.PI * 1.0; a <= Math.PI * 2; a += 0.008) { img.px(Math.round(cx + Math.cos(a) * rx), Math.round(cyc + Math.sin(a) * ry), Wd[3]); img.px(Math.round(cx + Math.cos(a) * rx), Math.round(cyc + Math.sin(a) * ry) + 1, Wd[2]); }
  for (let a = 0; a <= Math.PI; a += 0.008) img.px(Math.round(cx + Math.cos(a) * (rx + 1)), Math.round(cyc + Math.sin(a) * ry) + 5, I[2]);
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + 0.2, x = cx + Math.cos(a) * rx, y = cyc + Math.sin(a) * ry; if (Math.sin(a) >= 0) { img.line(cx, cyc + 3, x, y + 3, Wd[3]); img.line(cx, cyc + 4, x, y + 4, Wd[2]); } }
  block(img, cx - 7, 62, 14, 12, I, 3); sphere(img, cx, 76, 4, I, 4);
  // the candles on the rim
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.26, x = Math.round(cx + Math.cos(a) * (rx - 3)), y = Math.round(cyc + Math.sin(a) * (ry - 1)), hh = 9 + (k % 3); block(img, x - 1, y - 1, 3, 3, I, 3); for (let j = 0; j < hh; j++) { img.px(x - 1, y - 2 - j, W[1]); img.px(x, y - 2 - j, W[2]); } img.px(x - 1, y - 2 - hh, W[2]); img.px(x, y - 3 - hh, I[1]); flames.push([x, y - 4 - hh]); }
  // drip of wax and a ring of small chain beneath
  chain(img, cx, 78, 104); block(img, cx - 2, 100, 5, 6, I, 4); sphere(img, cx, 106, 3, I, 4);
  return { img: done(img), flames }; }

function hungBell() { const w = 112, h = 168, img = new Img(w, h), cx = 56;
  block(img, 4, 0, 104, 10, Wd, 4); for (const x of [8, 94]) strap(img, x, 0, 4, 12); chain(img, 28, 10, 36); chain(img, 84, 10, 36);
  block(img, 30, 30, 52, 8, Wd, 3); block(img, 36, 36, 40, 6, I, 3); rivets(img, [[40, 38], [66, 38]]);
  bigBell(img, cx, 42, 100, 30, BR, { b: 3 }); sphere(img, cx, 148, 5, I, 3); rod(img, cx, 120, cx, 144, I, 3, 2);
  for (let i = 0; i < 9; i++) { const a = i * 0.7, x = 36 + (i * 17) % 40, y = 66 + (i * 29) % 56; if (img.a(x, y) && img.a(x + 3, y)) { img.px(x, y, E.verdigris[2]); img.px(x + 1, y + 1, E.verdigris[1]); } }
  bellG(img, cx, 84, G, 3); for (let k = 0; k < 3; k++) img.hline(36, 76, 112 + k * 3, BR[5]);
  cord(img, 80, 140, 100, 168, Rp, 2, 3); return done(img); }

function cageSkeleton() { const w = 92, h = 164, img = new Img(w, h), cx = 46;
  chain(img, cx, 0, 30); sphere(img, cx, 32, 4, I, 4);
  // the cage: a ring top and bottom, iron bars, a domed roof
  const dome = new Shape(w, h); dome.turn(cx, [[34, 3], [38, 12], [46, 26], [52, 32]], 1); render(img, dome, { 1: cy(I, 3) });
  for (const x of [14, 22, 30, 38, 46, 54, 62, 70, 78]) { const bow = Math.abs(x - cx) < 4 ? 0 : 0; for (let y = 52; y < 150; y++) { const sw = Math.round(Math.sin((y - 52) / 98 * Math.PI) * (x < cx ? -2 : x > cx ? 2 : 0)); img.px(x + sw, y, I[x > 60 ? 4 : x < 30 ? 2 : 3]); } }
  block(img, 10, 48, 72, 5, I, 4); block(img, 10, 100, 72, 3, I, 3); block(img, 10, 148, 72, 5, I, 3); block(img, 8, 152, 76, 4, I, 2); rivets(img, [[18, 50], [46, 50], [74, 50], [18, 150], [74, 150]]);
  // the skeleton sitting slumped in the cage: skull, ribs, pelvis, a leg hung out
  const bone = (x, y, hh) => { for (let j = 0; j < hh; j++) { img.px(x, y + j, Bn[2]); img.px(x + 1, y + j, Bn[3]); } };
  sphere(img, 44, 80, 7, Bn, 2); block(img, 40, 86, 10, 4, Bn, 2); img.px(41, 79, DP[0]); img.px(42, 79, DP[0]); img.px(46, 79, DP[0]); img.px(47, 79, DP[0]); img.px(44, 83, DP[0]); for (let i = 0; i < 4; i++) img.px(41 + i * 2, 87, Bn[0]);
  bone(46, 90, 22); for (let k = 0; k < 5; k++) { img.hline(34, 58, 94 + k * 3, Bn[k % 2 ? 1 : 2]); img.hline(36, 56, 95 + k * 3, Bn[0]); }
  block(img, 34, 118, 24, 5, Bn, 2); bone(30, 96, 20); bone(60, 94, 22); rod(img, 34, 122, 24, 144, Bn, 2, 2); rod(img, 56, 122, 66, 142, Bn, 2, 2); block(img, 18, 142, 10, 4, Bn, 3); block(img, 62, 140, 10, 4, Bn, 3);
  for (const [x, y] of [[30, 96], [60, 94]]) { block(img, x - 1, y + 18, 4, 4, Bn, 3); }
  return done(img); }

function hoistRig() { const w = 156, h = 190, img = new Img(w, h);
  // a great beam crossing the top, a pulley block with a double sheave, a chain hauling a block of iron
  beamH(img, 0, 0, w, 14, Wd, 3, { grain: (i, j) => ((i * 3 + j) % 17 === 0 ? -1 : 0) }); for (const x of [14, 70, 130]) strap(img, x, 0, 4, 16);
  block(img, 24, 14, 24, 8, I, 3); block(img, 100, 14, 24, 8, I, 3);
  for (const x of [32, 40, 108, 116]) rivets(img, [[x, 16]]);
  // block A: left, two sheaves; block B (the load) below with a hook
  const sheave = (cx0, cy0, r) => { sphere(img, cx0, cy0, r, I, 3); sphere(img, cx0, cy0, r - 3, I, 2); sphere(img, cx0, cy0, 1.5, I, 5); };
  chain(img, 36, 22, 40); block(img, 26, 40, 22, 4, I, 4); sheave(32, 52, 8); sheave(44, 52, 8); block(img, 24, 60, 24, 4, I, 4);
  chain(img, 36, 64, 100); chain(img, 112, 22, 64);
  // the load: a block of iron on a hook with a loop of chain, and its fall
  block(img, 98, 64, 28, 6, I, 4); sheave(112, 78, 9); block(img, 100, 86, 24, 4, I, 4); chain(img, 112, 90, 110);
  const hk = new Shape(w, h); hk.ring(112, 118, 4, 8, 1, -0.2, Math.PI * 1.4); hk.rect(108, 108, 8, 6, 1); render(img, hk, { 1: cy(I, 4) });
  anvil(img, 88, 164, { w: 46 }); block(img, 96, 150, 28, 14, I, 3); for (const x of [100, 108, 116]) img.vline(x, 152, 162, I[2]); chain(img, 100, 124, 150); chain(img, 124, 124, 150);
  // a pull chain loop beside, and a bucket
  chain(img, 140, 14, 150); block(img, 134, 150, 14, 14, I, 4); block(img, 136, 154, 10, 8, Wd, 3);
  return done(img); }

function bannerBell() { const w = 64, h = 120, img = new Img(w, h);
  block(img, 0, 0, w, 6, Wd, 4); sphere(img, 1, 3, 3.5, G, 4); sphere(img, w - 2, 3, 3.5, G, 4); for (const x of [8, 54]) { for (let y = 6; y < 12; y++) img.px(x, y, G[y & 1 ? 2 : 3]); } cord(img, 4, 0, 4, 0, G, 2, 0);
  cloth(img, 4, 6, 56, 112, E.glass, 3, { tails: "swallow", trim: G, sides: true, per: 9, sway: 2 });
  for (let y = 14; y < 18; y++) for (let x = 6; x < 50; x++) if (img.a(x, y)) img.px(x, y, G[2]);
  for (let k = 0; k < 3; k++) for (let x = 8; x < 56; x++) { const y = 24 + k * 12 + Math.round(Math.abs(x - 32) * 0.6); if (img.a(x, y) && y < 100) { img.px(x, y, G[3]); img.px(x, y + 1, G[3]); img.px(x, y + 2, G[2]); } }
  for (let i = 0; i < 4; i++) { img.hline(12 + i * 2, 52 - i * 2, 76 + i * 5, G[3 - (i & 1)]); } for (let i = 0; i < 5; i++) img.px(14 + i * 7, 70, G[3]);
  return done(img); }

function bannerPennons() { const w = 150, h = 96, img = new Img(w, h);
  beamH(img, 0, 0, w, 8, Wd, 3); for (const x of [10, 74, 138]) strap(img, x, 0, 4, 10);
  rod(img, 4, 12, 146, 12, Wd, 4, 3); for (const x of [10, 74, 138]) { img.vline(x, 8, 12, I[3]); }
  const P = [[CP, G], [E.glass, G], [Z.shroud, G], [E.leaf, G], [CP, W]];
  for (let k = 0; k < 5; k++) { const x = 10 + k * 27, len = 50 + (k * 13) % 36, [R, tr] = P[k]; cloth(img, x, 14, 20, len, R, 3, { tails: k % 2 ? 'swallow' : 'point', trim: tr, per: 6, sway: 1.5 + (k % 2) }); for (let y = 16; y < 18; y++) for (let xx = x; xx < x + 20; xx++) img.px(xx, y, tr[2]);
    if (k === 0 || k === 4) bellG(img, x + 10, 24, G, 3); else if (k === 2) { for (let j = 0; j < 14; j++) { img.px(x + 10, 24 + j, S[3]); img.px(x + 11, 24 + j, S[4]); } img.hline(x + 6, x + 15, 28, G[3]); } else sphere(img, x + 10, 30, 4, G, 4); }
  for (let k = 0; k < 5; k++) { const x = 20 + k * 27; for (let j = 0; j < 4; j++) img.px(x, 12 + j, G[3]); }
  return done(img); }

function swordRackChained() { const w = 148, h = 128, img = new Img(w, h);
  for (const x of [10, 138]) { chain(img, x, 0, 56); chain(img, x, 60, 96); } 
  for (const [y, n] of [[56, 9], [100, 8]]) { beamH(img, 4, y, 140, 10, Wd, 3); block(img, 2, y - 1, 6, 12, I, 3); block(img, 140, y - 1, 6, 12, I, 3); for (let i = 0; i < n; i++) { const x = 18 + i * (n === 9 ? 14 : 15); if (y === 56) { swordV(img, x, y - 38, 56 + (i % 3) * 3, { gd: i % 2 ? G : BR }); img.px(x - 1, y - 1, Wd[1]); block(img, x - 1, y, 4, 4, I, 3); } else { for (let j = 0; j < 22; j++) { img.px(x, y - 22 + j, Wd[3 + (j > 14 ? 1 : 0)]); img.px(x + 1, y - 22 + j, Wd[4]); } const hd = new Shape(w, h); hd.poly([[x - 4, y - 24], [x + 6, y - 24], [x + 2, y - 34], [x - 1, y - 34]], 1); render(img, hd, { 1: bx(S, 3, { hi: 2 }) }); } } }
  for (const [y, y1] of [[0, 56]]) {} chain(img, 74, 0, 12); 
  // drip: tags on cords below the lower rail
  for (const x of [28, 68, 108]) { cord(img, x, 110, x, 124, Rp, 2, 0); block(img, x - 3, 122, 7, 5, Lt, 3); }
  return done(img); }

function harnessRail() { const w = 170, h = 100, img = new Img(w, h);
  beamH(img, 0, 0, w, 8, Wd, 3); for (const x of [8, 82, 160]) strap(img, x, 0, 4, 10);
  // a war saddle, a bridle with bit and reins, a string of horseshoes, a breast-strap with bells
  for (const x of [16, 28, 70]) { for (let j = 0; j < 8; j++) img.px(x, 8 + j, I[3]); }
  const sd = new Shape(w, h); sd.poly([[8, 16], [44, 16], [50, 34], [44, 48], [10, 48], [4, 32]], 1); render(img, sd, { 1: cy(Lt, 3) }); block(img, 8, 12, 14, 8, Lt, 4); block(img, 38, 12, 10, 5, Lt, 4); img.hline(6, 46, 20, G[2]); for (let x = 10; x < 44; x += 4) img.px(x, 44, Lt[1]); for (const x of [20, 34]) { rod(img, x, 48, x, 62, Lt, 3, 2); block(img, x - 3, 62, 7, 6, I, 4); }
  for (let t = 0; t < 1; t++) { const R = new Shape(w, h); R.ring(70, 38, 9, 14, 1); R.ring(70, 38, 0, 5, 2); render(img, R, { 1: cy(Lt, 3), 2: ba(I, 3) }); }
  for (const [x0, y0, x1, y1] of [[70, 24, 58, 60], [70, 24, 82, 60]]) rod(img, x0, y0, x1, y1, Lt, 3, 2); block(img, 54, 60, 32, 3, Lt, 4); for (let i = 0; i < 5; i++) { block(img, 56 + i * 6, 63, 3, 6, I, 4); } sphere(img, 70, 76, 4, I, 4);
  for (let k = 0; k < 5; k++) { const x = 100 + k * 12, y = 14 + k * 10; const hs = new Shape(w, h); hs.ring(x, y + 6, 4, 7, 1, -Math.PI * 0.2, Math.PI * 1.2); hs.ring(x, y + 6, 4, 7, 1, Math.PI * 0.8, Math.PI * 1.2); render(img, hs, { 1: cy(I, 4) }); }
  for (let k = 0; k < 5; k++) { } chain(img, 98, 8, 14); chain(img, 156, 8, 60);
  cord(img, 100, 14, 156, 14, Rp, 2, 0);
  for (let k = 0; k < 4; k++) { const x = 104 + k * 14; cord(img, x, 14, x, 30 + k * 6, Rp, 2, 0); sphere(img, x, 34 + k * 6, 3.5, BR, 4); img.px(x, 36 + k * 6, DP[0]); }
  return done(img); }

function roundShield(img, cx, cy0, r, field, dev, o = {}) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; let c = idx(field, 3 + (x > r * 0.35 && y < -r * 0.2 ? 1 : x < -r * 0.5 ? -1 : 0)); if (d > r - 1.5) c = x + y > 0 ? I[2] : I[4];
    if (dev === 'cross' && (Math.abs(x) < r * 0.16 || Math.abs(y) < r * 0.16) && d < r - 1.5) c = G[3]; if (dev === 'bend' && Math.abs(x - y) < r * 0.2 && d < r - 1.5) c = G[3]; if (dev === 'chev' && Math.abs(Math.abs(x) - (y + r * 0.2)) < r * 0.16 && y > -r * 0.4 && d < r - 1.5) c = G[3]; if (dev === 'half' && x < 0 && d < r - 1.5) c = idx(CP, 3);
    img.px(Math.round(cx + x), Math.round(cy0 + y), c); } sphere(img, cx, cy0, Math.max(2, r * 0.28), I, 4); if (dev === 'bell') bellG(img, cx, Math.round(cy0 - r * 0.7), G, 3); }

function rafterGear() { const w = 220, h = 112, img = new Img(w, h);
  // a truss seen from below: tie beam, rafters, a king post and struts, with the garrison's stores hung from it
  beamH(img, 0, 0, w, 12, Wd, 3, { grain: (i, j) => ((i * 2 + j * 3) % 19 === 0 ? -1 : 0) });
  for (const x of [20, 70, 150, 196]) strap(img, x, 0, 4, 14); 
  rod(img, 110, 12, 110, 50, Wd, 3, 8); block(img, 104, 48, 14, 6, Wd, 4); rod(img, 108, 20, 52, 4, Wd, 3, 6); rod(img, 114, 20, 168, 4, Wd, 3, 6);
  rod(img, 108, 36, 66, 14, Wd, 3, 4); rod(img, 114, 36, 156, 14, Wd, 3, 4);
  // from the beam: a saddle, a coil of rope, a spare wheel, lances, a lantern, harness straps and helms on hooks
  for (const x of [20, 44, 80, 140, 170, 200]) { for (let j = 0; j < 4; j++) img.px(x, 12 + j, I[3]); }
  const sd = new Shape(w, h); sd.poly([[28, 20], [60, 20], [64, 34], [58, 44], [30, 44], [24, 34]], 1); sd.poly([[22, 20], [34, 20], [30, 12], [26, 12]], 2); render(img, sd, { 1: cy(Lt, 3), 2: bx(Lt, 4) });
  block(img, 38, 14, 8, 8, Lt, 4); for (let x = 30; x < 58; x += 4) img.px(x, 42, Lt[1]); img.hline(26, 62, 24, G[2]); for (const x of [42, 56]) { rod(img, x, 44, x, 56, Lt, 3, 2); block(img, x - 2, 56, 5, 5, I, 4); }
  wheel(img, 90, 40, 20, { spokes: 8, rot: 0.2 }); for (let k = 0; k < 3; k++) { img.px(90, 18 + k, I[3]); } 
  for (const [x, hh] of [[150, 80], [158, 86], [166, 76]]) { rod(img, x, 12, x, 12 + hh, Wd, 3, 3); const hd = new Shape(w, h); hd.poly([[x - 3, 12 + hh - 2], [x + 3, 12 + hh - 2], [x, 12 + hh + 12]], 1); render(img, hd, { 1: bx(S, 3, { hi: 2 }) }); cloth(img, x + 1, 22, 12, 7, CP, 3, { tails: 'point', per: 4 }); }
  const cr = new Shape(w, h); for (let k = 0; k < 4; k++) cr.ring(190, 38 + k * 3, 9 - k * 0.5, 12 - k * 0.5, k % 2 ? 1 : 2); render(img, cr, { 1: cy(Rp, 3), 2: cy(Rp, 2) }); block(img, 186, 14, 8, 8, Rp, 3); for (let k = 0; k < 8; k++) img.px(182 + k * 2, 52 + (k & 1), Rp[1]);
  block(img, 114, 56, 10, 14, I, 3); block(img, 112, 54, 14, 3, I, 5); block(img, 116, 58, 6, 8, FL, 3); img.px(118, 60, FL[4]); chain(img, 119, 12, 54);
  return done(img); }

function hungBrazier() { const w = 112, h = 130, img = new Img(w, h), cx = 56, flames = [];
  chain(img, cx, 0, 20); crown(img, cx, 16);
  for (const x1 of [22, 90]) { img.line(cx - 2, 28, x1, 62, I[3]); img.line(cx + 2, 28, x1, 62, I[2]); } chain(img, cx, 26, 60);
  // the iron basket: a bowl of bars with a heavy rim, coals heaped
  const bw = new Shape(w, h); bw.turn(cx, [[62, 36], [68, 40], [86, 30], [100, 14], [104, 6]], 1); render(img, bw, { 1: cy(I, 3) });
  for (let y = 66; y < 100; y++) for (let x = 20; x < 92; x++) if (img.a(x, y) && ((x + 4) % 9 === 0 || y > 98)) img.px(x, y, I[1]); block(img, 16, 58, 80, 5, I, 4); for (let x = 18; x < 94; x += 8) rivets(img, [[x, 60]]);
  for (let x = 24; x < 88; x++) { img.px(x, 60, FL[1 + ((x >> 1) & 1)]); } for (let x = 22; x < 90; x += 2) img.px(x, 62 + ((x >> 2) & 1), FL[2]);
  for (const [fx, fh] of [[34, 14], [76, 16], [46, 22], [66, 22], [56, 32]]) flame(img, fx, 59, fh, FL);
  chain(img, cx, 104, 120); sphere(img, cx, 122, 4, I, 4);
  return { img: done(img), flames }; }

function armourLine() { const w = 160, h = 124, img = new Img(w, h);
  beamH(img, 0, 0, w, 10, Wd, 3, { grain: (i, j) => ((i * 3 + j) % 17 === 0 ? -1 : 0) }); for (const x of [14, 80, 146]) strap(img, x, 0, 4, 12); beamH(img, 6, 20, 148, 6, Wd, 3);
  for (const x of [18, 80, 142]) { chain(img, x, 10, 22); }
  // five pieces hung from hooks: a breastplate, a helm, a pair of greaves, a gorget, a shield
  const hang = (x, fn) => { img.vline(x, 26, 30, I[3]); fn(); };
  hang(34, () => { const c = new Shape(w, h); c.poly([[18, 30], [52, 30], [56, 50], [50, 82], [20, 82], [14, 50]], 1); render(img, c, { 1: cy(S, 2) }); for (let y = 32; y < 80; y++) { img.px(35, y, S[3]); img.px(36, y, S[4]); } for (let x = 20; x < 50; x++) img.px(x, 66, S[1]); img.hline(16, 54, 32, S[5]); for (const x of [20, 50]) img.px(x, 34, G[3]); });
  hang(70, () => { const hm = new Shape(w, h); hm.ell(70, 46, 11, 14, 1); hm.rect(59, 48, 23, 10, 2); render(img, hm, { 1: ba(Hm, 3), 2: cy(Hm, 3) }); for (let x = 61; x < 80; x++) img.px(x, 46, DP[0]); img.vline(70, 49, 58, DP[0]); block(img, 68, 28, 4, 4, CP, 3); img.px(70, 28, Hm[5]); });
  hang(98, () => { for (const dx of [-6, 6]) { const g = new Shape(w, h); g.poly([[98 + dx - 5, 30], [98 + dx + 5, 30], [98 + dx + 4, 78], [98 + dx - 4, 78]], 1); render(img, g, { 1: cy(S, 2) }); for (let y = 40; y < 76; y += 9) img.hline(98 + dx - 4, 98 + dx + 4, y, S[1]); } });
  hang(126, () => { const sd = new Shape(w, h); sd.poly([[110, 30], [142, 30], [140, 54], [126, 78], [112, 54]], 1); render(img, sd, { 1: bx(CP, 3, { hi: 1 }) }); block(img, 110, 30, 32, 3, G, 3); bellG(img, 126, 38, G, 3); });
  // tags and a bench of padding below
  for (const x of [34, 98]) { cord(img, x, 84, x, 96, Rp, 2, 0); block(img, x - 4, 96, 9, 6, Lt, 3); }
  return done(img); }

export const F = [
  { k: 'weight_rig', title: 'Counterweight rig with stone and shot', at: 'ceil', paint: weightRig },
  { k: 'wheel_chandelier', title: 'Cartwheel chandelier with candles', at: 'ceil', paint: wheelChandelier },
  { k: 'hung_war_bell', title: 'War-bell on its yoke', at: 'ceil', paint: hungBell },
  { k: 'cage_skeleton', title: 'Hanging cage with a skeleton', at: 'ceil', paint: cageSkeleton },
  { k: 'hoist_rig', title: 'Giant hoist with block and fall', at: 'ceil', paint: hoistRig },
  { k: 'banner_blue_long', title: 'Long blue banner with a golden chevron', at: 'ceil', paint: bannerBell },
  { k: 'pennon_row', title: 'Row of company pennons', at: 'ceil', paint: bannerPennons },
  { k: 'sword_rack_chained', title: 'Racks of swords and spears hung by chains', at: 'ceil', paint: swordRackChained },
  { k: 'harness_rail', title: 'Rail of saddle, bridle and horseshoes', at: 'ceil', paint: harnessRail },
  { k: 'rafter_gear', title: 'Rafters hung with the garrison\'s gear', at: 'ceil', paint: rafterGear },
  { k: 'hung_brazier', title: 'Chained iron brazier', at: 'ceil', paint: hungBrazier },
  { k: 'armour_line', title: 'Line of hung armour', at: 'ceil', paint: armourLine },
];
