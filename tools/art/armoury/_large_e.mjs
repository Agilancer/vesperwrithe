// Large scenery, batch E: the wall pieces.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, sphere, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain, bigBell } from './_large_kit.mjs';
import { tube, mailRings, breastplate, torchHead } from './_large_kit.mjs';
const MA = E.marble;
// a round shield face (flat toward us) with a boss, the field split by a device
function roundShield(img, cx, cy0, r, field, dev, o = {}) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; let c = idx(field, 3 + (x > r * 0.35 && y < -r * 0.2 ? 1 : x < -r * 0.5 ? -1 : 0)); if (d > r - 1.5) c = x + y > 0 ? I[2] : I[4];
    if (dev === 'cross' && (Math.abs(x) < r * 0.16 || Math.abs(y) < r * 0.16) && d < r - 1.5) c = G[3 + (x > 0 ? 0 : -1)]; if (dev === 'bend' && Math.abs(x - y) < r * 0.2 && d < r - 1.5) c = G[3]; if (dev === 'chev' && Math.abs(Math.abs(x) - (y + r * 0.2)) < r * 0.16 && y > -r * 0.4 && d < r - 1.5) c = G[3]; if (dev === 'half' && x < 0 && d < r - 1.5) c = idx(o.field2 || CP, 3); if (dev === 'saltire' && (Math.abs(x - y) < r * 0.14 || Math.abs(x + y) < r * 0.14) && d < r - 1.5) c = G[3];
    img.px(Math.round(cx + x), Math.round(cy0 + y), c); } sphere(img, cx, cy0, Math.max(2, r * 0.28), I, 4); img.px(Math.round(cx + 1), Math.round(cy0 - r * 0.1), I[5]); if (dev === 'bell') bellG(img, cx, Math.round(cy0 - r * 0.7), G, 3); }

function trophyWall() { const w = 132, h = 92, img = new Img(w, h);
  block(img, 0, 0, w, h, Wd, 2); oak(img, 2, 2, w - 4, h - 4, 2, { vert: true, bs: 11, seed: 9 }); block(img, 0, 0, w, 5, Wd, 4); block(img, 0, h - 5, w, 5, Wd, 2); for (const x of [0, w - 5]) block(img, x, 0, 5, h, Wd, 3);
  for (const [x, y] of [[8, 8], [w - 10, 8], [8, h - 9], [w - 10, h - 9]]) rivets(img, [[x, y]]);
  // two crossed polearms behind (a halberd and a partisan, pike-long), their heads at the top corners, ferrules at the foot
  rod(img, 8, 82, 120, 12, Wd, 4, 3); rod(img, 124, 82, 12, 12, Wd, 4, 3);
  { const axe = new Shape(w, h); axe.poly([[114, 16], [122, 6], [127, 14], [120, 19]], 1); axe.poly([[18, 16], [10, 6], [5, 14], [12, 19]], 1); render(img, axe, { 1: bx(S, 3, { hi: 2 }) }); rod(img, 119, 14, 124, 4, S, 3, 3); rod(img, 13, 14, 8, 4, S, 3, 3); block(img, 6, 80, 5, 5, I, 3); block(img, 122, 80, 5, 5, I, 3); }
  // shields: a great round one in the middle, six smaller about it
  roundShield(img, 66, 46, 19, CP, 'cross'); for (const [x, y, r, f, d] of [[24, 24, 11, CP, 'bend'], [108, 24, 11, E.glass, 'chev'], [24, 68, 10, E.leaf, 'saltire'], [108, 68, 10, CP, 'half'], [66, 12, 7, Z.shroud, 'bell'], [66, 80, 8, CP, 'bell'], [36, 46, 6, Wd, 'cross'], [96, 46, 6, CP, 'bend']]) roundShield(img, x, y, r, f, d, { field2: G });
  return done(img); }

function halberdsDoor() { const w = 112, h = 138, img = new Img(w, h), fy = h;
  // a stone doorway 44 wide and 72 high under a flat lintel; over it, two halberds 86 long crossed on iron hooks, a pennon hung from each shaft
  ashlar(img, 8, 50, 96, fy - 50, { seed: 31, ch: 10, bw: 18 }); block(img, 4, 46, 104, 6, St, 5); for (let x = 4; x < 108; x++) img.px(x, 47, St[6]);
  for (let y = fy - 72; y < fy; y++) for (let x = 34; x < 78; x++) img.px(x, y, DP[y > fy - 14 ? 1 : 0]);
  block(img, 28, fy - 72, 6, 72, St, 5); block(img, 78, fy - 72, 6, 72, St, 5); block(img, 26, fy - 82, 60, 10, St, 5); for (let x = 30; x < 84; x += 14) img.vline(x, fy - 82, fy - 73, St[2]); block(img, 51, fy - 84, 10, 14, St, 6); bellG(img, 56, fy - 82, G, 3);
  for (let y = fy - 6; y < fy; y++) for (let x = 28; x < 84; x++) img.px(x, y, DP[y === fy - 6 ? 3 : 2]);
  // the halberds: shafts from the hooks at the lintel up to heads at the top, axe blade and spike
  rod(img, 14, 42, 96, 8, Wd, 4, 3); rod(img, 98, 42, 16, 8, Wd, 4, 3);
  for (const [x, y, d] of [[96, 8, 1], [16, 8, -1]]) { const hd = new Shape(w, h); hd.poly([[x - d * 8, y + 3], [x + d * 2, y - 4], [x + d * 8, y + 4], [x + d * 2, y + 9]], 1); render(img, hd, { 1: bx(S, 3, { hi: 2 }) }); rod(img, x, y, x + d * 7, y - 3, S, 3, 3); }
  for (const x of [12, 100]) { block(img, x - 3, 42, 9, 3, I, 3); block(img, x - 2, 44, 2, 4, I, 4); }
  cloth(img, 38, 22, 14, 14, CP, 3, { tails: 'point', trim: G, per: 5 }); cloth(img, 64, 22, 14, 14, CP, 3, { tails: 'point', trim: G, per: 5 });
  cord(img, 44, 18, 44, 22, G, 2, 0); cord(img, 70, 18, 70, 22, G, 2, 0);
  return done(img); }

function chainCurtain() { const w = 112, h = 156, img = new Img(w, h);
  block(img, 8, 1, w - 16, 5, I, 4); for (let x = 12; x < w - 12; x += 8) img.px(x, 3, I[5]);
  for (const x of [0, w - 12]) { block(img, x, 0, 12, 20, I, 2); block(img, x + 2, 2, 8, 6, I, 4); rivets(img, [[x + 3, 12], [x + 7, 16]]); }
  // strands as banded columns, a link seam every 4 rows, weights and plates at the ends
  for (let k = 0; k < 14; k++) { const x = 14 + k * 6, len = 74 + Math.round(Math.abs(Math.sin(k * 1.3)) * 66), tw = k % 3 === 0 ? 1 : 0;
    for (let y = 6; y < 6 + len; y++) { const seam = (y + k) % 4 === 0; for (let i = 0; i < 4; i++) img.px(x + i, y, idx(I, seam ? 1 : i === 0 ? 2 : i === 3 ? 4 : 3)); }
    const y = 6 + len; if (k % 3 === 0) sphere(img, x + 2, y + 4, 4, I, 3); else if (k % 3 === 1) { block(img, x - 1, y, 6, 9, I, 3); img.px(x + 1, y + 2, I[5]); } else { block(img, x, y, 4, 5, BR, 3); } }
  for (const x of [20, 50, 86]) { block(img, x, 40, 6, 7, BR, 3); block(img, x - 1, 74, 8, 5, I, 5); }
  for (let k = 0; k < 14; k++) { const x = 14 + k * 6; img.hline(x, x + 3, 1, I[5]); img.vline(x, 2, 7, I[2]); img.vline(x + 3, 2, 7, I[4]); img.hline(x, x + 3, 8, I[1]); }  // a ring on the rod for each strand
  return done(img); }

function bannerWall() { const w = 118, h = 172, img = new Img(w, h);
  beamH(img, 0, 0, w, 8, Wd, 4); sphere(img, 2, 4, 4, G, 4); sphere(img, w - 3, 4, 4, G, 4);
  for (const x of [8, w - 20]) { block(img, x, 6, 12, 5, I, 3); block(img, x + 4, 0, 4, 8, I, 4); rivets(img, [[x + 1, 8]]); }  // wall brackets cradling the rod
  cloth(img, 8, 8, 102, 156, E.leaf, 3, { tails: 'swallow', trim: G, sides: true, per: 13, sway: 1.5 });
  for (const x of [20, 40, 59, 78, 98]) { block(img, x, 2, 5, 10, E.leaf, 3); img.vline(x, 3, 11, E.leaf[1]); img.hline(x, x + 4, 11, G[2]); }  // the cloth's own loops over the rod
  // quartered: a gold bell at the head, a sword, a chevron, a ring of rivets
  for (let y = 24; y < 34; y++) for (let x = 14; x < 104; x++) if (img.a(x, y)) img.px(x, y, G[2 + (y === 24 ? 1 : 0)]);
  { const sh = new Shape(w, h); sh.ring(59, 62, 14, 24, 1); sh.ring(59, 62, 0, 8, 2); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; sh.line(59 + Math.cos(a) * 20, 62 + Math.sin(a) * 20, 59 + Math.cos(a) * 32, 62 + Math.sin(a) * 32, 1, 3); } render(img, sh, { 1: cy(G, 3), 2: ba(G, 4) }); }
  for (let j = 0; j < 40; j++) { img.px(58, 96 + j, S[3]); img.px(59, 92 + j, S[4]); img.px(60, 92 + j, S[2]); } for (let i = -9; i < 10; i++) { img.px(59 + i, 112, G[3]); img.px(59 + i, 113, G[2]); } sphere(img, 59, 146, 3, G, 4);
  for (let i = 0; i < 8; i++) { img.px(24 + i * 10, 90, G[3]); img.px(24 + i * 10, 138, G[3]); }
  for (let y = 164; y < 172; y++) for (let x = 12; x < 108; x += 3) if (img.a(x, y - 1) && (y > 165)) img.px(x, y, G[2]);
  return done(img); }

function shieldPegboard() { const w = 184, h = 104, img = new Img(w, h);
  oak(img, 0, 0, w, h, 2, { vert: false, bs: 8, seed: 14 }); block(img, 0, 0, w, 5, Wd, 4); block(img, 0, h - 4, w, 4, Wd, 2); for (const x of [0, w - 4]) block(img, x, 0, 4, h, Wd, 3);
  const f = [CP, E.glass, E.leaf, Wd, Z.shroud, CP], dv = ['cross', 'bend', 'chev', 'half', 'saltire', 'bell'];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const cx = 17 + c * 30, cyy = 26 + r * 48, k = (c + r * 2) % 6; roundShield(img, cx, cyy, 12 + ((c + r) % 2), f[k], dv[(k + r) % 6], { field2: G });
    for (const dx of [-8, 8]) { img.px(cx + dx, cyy - 17, I[5]); img.px(cx + dx + 1, cyy - 16, I[1]); } }
  for (let c = 0; c < 6; c++) { block(img, 8 + c * 30, 46, 18, 2, Wd, 5); }
  return done(img); }

function siegeTapestry() { const w = 168, h = 120, img = new Img(w, h);
  beamH(img, 0, 0, w, 7, Wd, 4); sphere(img, 2, 3, 4, BR, 4); sphere(img, w - 3, 3, 4, BR, 4);
  cloth(img, 6, 7, 156, 106, Ea, 3, { tails: 'scallop', sw: 12, per: 17, trim: G, sides: true });
  // the woven scene: sky, a walled castle with towers, a ram and men below, in muted reds and ochres
  const T = (x0, y0, x1, y1, R, b) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (img.a(x, y)) img.px(x, y, idx(R, b + (Math.floor((y - y0) / 4) % 2 ? 0 : 0) + ((y - y0) % 8 < 2 ? 1 : 0))); };
  T(12, 14, 160, 62, E.sky, 4); T(12, 62, 160, 104, Ea, 4); T(12, 80, 160, 104, E.grass, 2);
  for (const [x, hh] of [[96, 38], [132, 30]]) { T(x, 62 - hh, x + 18, 76, E.hall, 4); for (let k = 0; k < 4; k++) { T(x + k * 5, 62 - hh - 3, x + k * 5 + 3, 62 - hh, E.hall, 4); } T(x + 7, 62 - hh + 8, x + 11, 62 - hh + 16, DP, 0); }
  T(112, 62, 132, 80, E.hall, 3); T(118, 68, 126, 80, DP, 0);
  for (let k = 0; k < 6; k++) T(86 + k * 2, 78 - k, 90 + k * 2, 80 - k, E.hall, 4);
  // a ram's housing and soldiers' spears
  T(24, 66, 70, 80, Wd, 4); T(22, 62, 72, 68, Wd, 3); T(26, 80, 36, 90, Wd, 2); T(58, 80, 68, 90, Wd, 2);
  for (let k = 0; k < 8; k++) { const x = 76 + k * 4; for (let y = 52 + (k % 3) * 3; y < 80; y++) if (img.a(x, y)) img.px(x, y, Wd[3]); T(x - 1, 50 + (k % 3) * 3, x + 1, 53 + (k % 3) * 3, S, 3); }
  for (let k = 0; k < 5; k++) { T(90 + k * 6, 88, 93 + k * 6, 96, CP, 3); T(90 + k * 6, 86, 93 + k * 6, 88, S, 3); }
  const sun = new Shape(w, h); sun.ell(36, 28, 7, 7, 1); render(img, sun, { 1: ba(G, 3) });
  for (let y = 12; y < 106; y += 1) { img.px(8, y, G[2]); }
  return done(img); }

function helmOf(img, cx, y, k) { const sh = new Shape(img.w, img.h);
  if (k === 0) { sh.rect(cx - 7, y, 15, 20, 1); sh.rect(cx - 8, y + 18, 17, 4, 2); render(img, sh, { 1: cy(Hm, 3), 2: bx(Hm, 2) }); img.hline(cx - 7, cx + 7, y + 8, DP[0]); img.vline(cx, y + 6, y + 18, DP[0]); for (let j = 12; j < 18; j += 2) { img.px(cx - 4, y + j, DP[0]); img.px(cx + 4, y + j, DP[0]); } }
  else if (k === 1) { sh.ell(cx, y + 8, 9, 10, 1); sh.poly([[cx - 8, y + 12], [cx + 8, y + 12], [cx + 12, y + 24], [cx - 12, y + 24]], 2); render(img, sh, { 1: ba(Hm, 3), 2: bx(Hm, 2) }); img.hline(cx - 7, cx + 7, y + 12, DP[0]); img.hline(cx - 5, cx + 5, y + 13, DP[1]); }
  else if (k === 2) { sh.poly([[cx - 8, y + 10], [cx, y - 4], [cx + 8, y + 10], [cx + 8, y + 22], [cx - 8, y + 22]], 1); render(img, sh, { 1: cy(Hm, 3) }); for (let j = 0; j < 8; j++) img.px(cx - 3 + (j & 1) * 6, y + 12 + j * 1, DP[1]); img.hline(cx - 5, cx + 5, y + 12, DP[0]); img.vline(cx, y, y + 10, Hm[5]); }
  else if (k === 3) { sh.ell(cx, y + 8, 9, 8, 1); sh.ell(cx, y + 14, 14, 3, 2); render(img, sh, { 1: ba(Hm, 3), 2: bx(Hm, 3, { hi: 2 }) }); img.hline(cx - 12, cx + 12, y + 16, Hm[1]); }
  else if (k === 4) { sh.ell(cx, y + 8, 9, 9, 1); sh.poly([[cx - 9, y + 12], [cx + 9, y + 12], [cx + 8, y + 22], [cx, y + 26], [cx - 8, y + 22]], 2); render(img, sh, { 1: ba(Hm, 3), 2: cy(Hm, 2) }); for (let j = 14; j < 22; j += 3) img.hline(cx - 5, cx + 5, y + j, DP[1]); for (let i = -3; i <= 3; i += 3) img.px(cx + i, y + 10, DP[0]); }
  else { sh.ell(cx, y + 9, 8, 9, 1); sh.rect(cx - 8, y + 9, 17, 12, 2); render(img, sh, { 1: ba(Hm, 3), 2: cy(Hm, 3) }); img.hline(cx - 6, cx + 6, y + 11, DP[0]); for (let k2 = 0; k2 < 3; k2++) for (let m = 0; m < 3; m++) img.px(cx - 4 + k2 * 4, y + 15 + m * 2, DP[1]); block(img, cx - 2, y - 4, 4, 5, CP, 3); } }
function helmBoard() { const w = 156, h = 100, img = new Img(w, h);
  ashlar(img, 0, 0, w, h, { seed: 41, ch: 10, bw: 20 }); block(img, 0, 0, w, 4, St, 5);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x0 = 8 + c * 37, y0 = 8 + r * 44; for (let y = 0; y < 38; y++) for (let x = 0; x < 31; x++) { const u = x - 15.5, top = 12 - Math.sqrt(Math.max(0, 15.5 * 15.5 - u * u)) * 0.8; if (y < top + 3 && Math.abs(u) > 0) { if (y < 15 - Math.sqrt(Math.max(0, 15.5 * 15.5 - u * u)) * 0.8 + 3) continue; } img.px(x0 + x, y0 + y, x < 2 ? DP[0] : x > 28 ? idx(St, 2) : DP[1 + (y > 30 ? 1 : 0)]); }
    block(img, x0 - 2, y0 + 36, 35, 4, St, 5); helmOf(img, x0 + 15, y0 + 9 + (c === 1 ? 2 : 0), r * 4 + c > 5 ? c : (r * 4 + c) % 6); }
  return done(img); }

function spineFan() { const w = 136, h = 136, img = new Img(w, h), cx = 68, cyy = 68;
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + 0.1, ux = Math.cos(a), uy = Math.sin(a), L = 60 + (k % 2) * 4;
    rod(img, cx + ux * 20, cyy + uy * 20, cx + ux * L, cyy + uy * L, k % 2 ? Wd : S, k % 2 ? 4 : 2, k % 2 ? 2 : 3);
    if (k % 2) { const ex = cx + ux * (L + 1), ey = cyy + uy * (L + 1); for (let j = 0; j < 10; j++) { const t = j / 10, hw = (1 - Math.abs(t - 0.4) * 1.8); img.px(Math.round(ex + ux * j - uy * hw * 2), Math.round(ey + uy * j + ux * hw * 2), S[3]); img.px(Math.round(ex + ux * j), Math.round(ey + uy * j), S[4]); img.px(Math.round(ex + ux * j + uy * hw * 2), Math.round(ey + uy * j - ux * hw * 2), S[2]); } }
    else { const gx = cx + ux * 26, gy = cyy + uy * 26; for (let i = -4; i <= 4; i++) img.px(Math.round(gx - uy * i), Math.round(gy + ux * i), G[i > 0 ? 3 : 2]); } }
  roundShield(img, cx, cyy, 22, CP, 'bell'); for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; img.px(Math.round(cx + Math.cos(t) * 20.5), Math.round(cyy + Math.sin(t) * 20.5), G[2 + (a % 2)]); }
  return done(img); }

function bellRelief() { const w = 132, h = 132, img = new Img(w, h);
  // a square stone panel, a round carved boss: the castle's bell in relief, laurel and rope bands
  ashlar(img, 0, 0, w, h, { seed: 52, ch: 11, bw: 22 }); block(img, 0, 0, w, 4, St, 5);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x - 66, y - 68); if (d < 50) { let c = idx(MA, d > 47 ? 2 : d > 44 ? 5 : d > 38 ? 4 : 3 + (x - 66 > 14 ? 1 : 0)); if (d > 38 && d < 44 && ((Math.round(Math.atan2(y - 68, x - 66) * 12) & 1) === 0)) c = MA[3]; img.px(x, y, c); } }
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, rr = 41; sphere(img, Math.round(66 + Math.cos(a) * rr), Math.round(68 + Math.sin(a) * rr), 2.6, E.leaf, 3); }
  bigBell(img, 66, 36, 56, 24, MA, { b: 5 }); sphere(img, 66, 96, 4, MA, 6);
  for (let y = 40; y < 100; y++) for (let x = 54; x < 80; x++) { /* hush */ }
  
  block(img, 14, 120, 104, 4, St, 5);
  return done(img); }

export const E_ = [
  { k: 'trophy_shield_wall', title: 'Trophy wall of shields and crossed polearms', at: 'wall', paint: trophyWall },
  { k: 'halberd_doorframe', title: 'Doorframe under crossed halberds and pennons', at: 'floor', paint: halberdsDoor },
  { k: 'chain_curtain', title: 'Chain-link curtain', at: 'wall', paint: chainCurtain },
  { k: 'company_banner_wall', title: 'Company banner on its rod', at: 'wall', paint: bannerWall },
  { k: 'shield_pegboard', title: 'Pegboard of painted shields', at: 'wall', paint: shieldPegboard },
  { k: 'siege_tapestry', title: 'Tapestry of a siege', at: 'wall', paint: siegeTapestry },
  { k: 'helm_niches', title: 'Wall of helm niches', at: 'wall', paint: helmBoard },
  { k: 'blade_sunburst', title: 'Sunburst of blades round a bell shield', at: 'wall', paint: spineFan },
  { k: 'bell_relief', title: 'Carved bell roundel', at: 'wall', paint: bellRelief },
];
