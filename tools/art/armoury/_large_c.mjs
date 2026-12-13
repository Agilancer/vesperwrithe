// Large scenery, batch C: stairs, machines, the grindstone, the cart and the scaffold.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, sphere, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain } from './_large_kit.mjs';
import { tube, mailRings, breastplate, torchHead } from './_large_kit.mjs';
const WA = E.water, MI = E.mist;

function stairLanding() { const w = 168, h = 132, img = new Img(w, h), n = 6, rise = 12, run = 18;
  // the mass under the stair: ashlar stepped, with a dark arch below and a barrel in it
  for (let k = 0; k < n; k++) { const x0 = k * run, top = h - (k + 1) * rise - 6; ashlar(img, x0, top + 2, run + 1, h - top - 2, { seed: 30 + k, ch: 9, bw: 14, b: 3 }); block(img, x0, top, run + 2, 4, St, 5); for (let x = x0; x < x0 + run + 2; x++) img.px(x, top + 1, St[6]); img.hline(x0, x0 + run + 1, top + 4, St[1]); }
  const lx = n * run, ltop = h - (n + 1) * rise - 6 + 6;
  ashlar(img, lx, ltop + 2, w - lx, h - ltop - 2, { seed: 44, ch: 9, bw: 18, b: 3 }); block(img, lx, ltop - 2, w - lx, 6, St, 5); for (let x = lx; x < w; x++) img.px(x, ltop - 1, St[6]);
  // the dark under-arch beneath the landing
  for (let y = h - 48; y < h - 6; y++) for (let x = lx + 8; x < w - 8; x++) { const u = x - (lx + w) / 2, r = (w - lx) / 2 - 8; if (y < h - 48 + r && u * u + (y - (h - 48 + r)) ** 2 > r * r) continue; img.px(x, y, DP[(y - h) % 7 === 0 ? 2 : 1]); }
  barrel(img, lx + 30, h - 34, 18, 28); block(img, w - 34, h - 22, 22, 16, Wd, 3);
  // an iron balustrade on the landing and a stair rail, with a newel and finial
  for (let x = lx + 4; x < w - 2; x += 10) { rod(img, x, ltop - 3, x, ltop - 26, I, 3, 2); } block(img, lx, ltop - 30, w - lx, 4, I, 4); block(img, lx + 1, ltop - 6, w - lx - 2, 4, I, 3);
  rod(img, 4, h - rise - 6 - 22, lx - 2, ltop - 26, I, 3, 2); for (let k = 0; k < n; k++) rod(img, k * run + 8, h - (k + 1) * rise - 6, k * run + 8, h - (k + 1) * rise - 6 - 22, I, 3, 2);
  sphere(img, lx + 2, ltop - 33, 3.5, BR, 5); sphere(img, 5, h - rise - 6 - 25, 3.2, BR, 4);
  // a banner hung down the landing's face
  block(img, w - 74, ltop + 6, 30, 3, Wd, 4); cloth(img, w - 72, ltop + 9, 26, 40, CP, 3, { tails: 'swallow', trim: G, sides: true, per: 8 }); bellG(img, w - 59, ltop + 18, G, 3);
  return done(img); }

function dropHammer() { const w = 110, h = 184, img = new Img(w, h);
  // twin oak uprights on a stone sole, braced, a crown beam, and the pulley at the top
  block(img, 8, 164, 94, 20, St, 3); ashlar(img, 9, 165, 92, 19, { seed: 7, ch: 7, bw: 20 }); block(img, 6, 160, 98, 6, St, 5);
  for (const x of [20, 82]) postV(img, x, 14, 10, 148, Wd, 3, { grain: (i, j) => ((j * 2 + i * 5) % 19 === 0 ? -1 : 0) });
  block(img, 14, 4, 82, 12, Wd, 4); for (const x of [18, 36, 70, 88]) rivets(img, [[x, 8]]); strap(img, 14, 14, 20, 3, 3, 5); strap(img, 76, 14, 20, 3, 3, 5);
  rod(img, 24, 90, 40, 38, Wd, 3, 4); rod(img, 86, 90, 70, 38, Wd, 3, 4); rod(img, 22, 150, 36, 118, Wd, 3, 4); rod(img, 88, 150, 74, 118, Wd, 3, 4);
  // the pulley and the rope to the hammer, and the rope down to the pull
  sphere(img, 55, 18, 6, I, 3); sphere(img, 55, 18, 2, I, 1); block(img, 50, 8, 10, 4, I, 4);
  cord(img, 51, 22, 51, 84, Rp, 2, 0); cord(img, 52, 22, 52, 84, Rp, 3, 0); for (let y = 24; y < 82; y += 5) { img.px(51, y, Rp[1]); }
  cord(img, 60, 18, 98, 100, Rp, 2, 4); block(img, 94, 100, 6, 14, Lt, 3);
  // the hammer: a block of iron between the guides, ribbed, with a lifting eye
  block(img, 36, 84, 38, 40, I, 3); for (let y = 86; y < 122; y += 6) img.hline(37, 72, y, I[2]); block(img, 34, 90, 4, 28, I, 4); block(img, 72, 90, 4, 28, I, 4); rivets(img, [[40, 88], [66, 88], [40, 118], [66, 118]]);
  block(img, 48, 76, 14, 8, I, 5); sphere(img, 55, 78, 3, I, 5); block(img, 46, 122, 18, 6, I, 5);
  for (const x of [28, 74]) block(img, x, 86, 8, 36, Wd, 4);
  // the anvil on its block and a glowing bar, a tongs rack
  block(img, 32, 140, 46, 22, Wd, 3); for (let y = 142; y < 160; y += 4) img.hline(34, 76, y, Wd[2]); anvil(img, 34, 140, { w: 38 }); block(img, 40, 128, 24, 4, FL, 3); for (let x = 42; x < 62; x += 3) img.px(x, 129, FL[4]); img.px(66, 130, FL[5]);
  for (let i = 0; i < 3; i++) { img.px(40 + i * 10, 126 - i, FL[3]); img.px(38 + i * 11, 124, G[4]); }
  // a treadle plank to the rear, and the guide's greased streaks
  block(img, 86, 152, 22, 5, Wd, 4); rod(img, 96, 152, 97, 112, Wd, 3, 3);
  return done(img); }

function grindstone() { const w = 134, h = 76, img = new Img(w, h), fy = h, cx = 66, cy0 = 36, R = 20;
  // oak uprights either side of the stone, an iron axle through its hub, a water trough under it
  for (const [x0, x1] of [[40, 45], [92, 87]]) rod(img, x0 - 2, fy - 2, x1, 10, Wd, 3, 7); block(img, 30, fy - 4, 24, 4, Wd, 3); block(img, 78, fy - 4, 24, 4, Wd, 3);
  block(img, 38, cy0 - 8, 12, 4, Wd, 5); block(img, 82, cy0 - 8, 12, 4, Wd, 5); block(img, 34, 4, 64, 5, Wd, 5); block(img, 58, 9, 16, 7, BR, 4); block(img, 56, 8, 20, 2, BR, 5); img.vline(66, 16, 18, WA[3]);
  // the stone: a wheel face-on, bands of grit, a square axle hole
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > R) continue;
    let t = d > R - 2 ? 5 : 4; if (d > R - 2 && x < 0 && y > 0) t = 3; if (Math.floor(d / 4) % 2 === 0 && d > 7) t -= 1; if (d > 5 && d < 7) t = 5; if (x > 4 && y < -4 && d < R - 4 && d > 8) t += 1; if (d < 3.5) t = 2; img.px(cx + x, cy0 + y, idx(St, t)); }
  block(img, cx - 3, cy0 - 3, 6, 6, I, 4); img.px(cx, cy0, I[1]);
  // the trough: oak, bound, with black water; the stone dips into it
  oak(img, 36, fy - 18, 64, 17, 3, { vert: true, bs: 6, seed: 4 }); block(img, 34, fy - 20, 68, 3, Wd, 5); block(img, 34, fy - 4, 68, 3, Wd, 2); for (const x of [44, 66, 90]) strap(img, x, fy - 18, 3, 16, 3);
  for (let x = 37; x < 99; x++) { img.px(x, fy - 21, WA[2]); img.px(x, fy - 22, WA[1 + ((x >> 3) & 1)]); }
  for (let y = fy - 22; y < fy - 18; y++) for (let x = cx - 12; x <= cx + 12; x++) if (img.a(x, y) && Math.hypot(x - cx, y - cy0) < R) img.px(x, y, y === fy - 22 ? WA[3] : WA[2]);
  // the crank on the axle end, a connecting rod down to the treadle plank hinged at the far end
  sphere(img, 94, cy0 - 1, 4, I, 3); sphere(img, 94, cy0 - 1, 1.5, I, 5); rod(img, 94, cy0 + 3, 110, fy - 8, Wd, 3, 3); block(img, 98, fy - 6, 32, 6, Wd, 4); block(img, 126, fy - 9, 6, 9, Wd, 3); block(img, 108, fy - 10, 5, 5, I, 3);
  // a sword laid on the tool rest, its edge against the stone, sparks flying
  block(img, 18, cy0 + 10, 4, fy - cy0 - 10, Wd, 3); block(img, 12, cy0 + 8, 30, 3, Wd, 5);
  for (let x = 6; x < 46; x++) { img.px(x, cy0 + 6, S[x < 34 ? 4 : 3]); img.px(x, cy0 + 7, S[2]); } block(img, 0, cy0 + 4, 6, 5, Lt, 3); block(img, 4, cy0 + 1, 3, 11, G, 3);
  for (const [x, y] of [[48, cy0 + 4], [50, cy0 + 1], [52, cy0 + 5], [54, cy0 + 2]]) { img.hline(x - 2, x - 1, y + 1, FL[3]); img.px(x, y, FL[4]); }
  return done(img); }

function arrowCart() { const w = 160, h = 106, img = new Img(w, h);
  // sheaves of arrows standing in the bed, fletched in three colours
  const cols = [CP, W, E.leaf]; 
  for (let k = 0; k < 24; k++) { const x = 38 + k * 3 + (k % 2), top = 22 + (k * 11) % 8, lean = (k % 5 - 2) * 0.12; for (let y = top; y < 56; y++) { const xx = Math.round(x + (56 - y) * lean * 0.3); img.px(xx, y, Wd[y > 36 ? 3 : 4]); } const R = k % 3 === 0 ? CP : k % 3 === 1 ? W : Z.shroud; for (let j = 0; j < 7; j++) { img.px(Math.round(x + (56 - top) * lean * 0.3) - 1, top + j + 1, idx(R, 2 + (j % 2))); img.px(Math.round(x + (56 - top) * lean * 0.3) + 1, top + j + 2, idx(R, 1 + (j % 2))); } }
  // bundles tied with cord
  for (const y of [38, 46]) for (let x = 36; x < 112; x++) if (img.a(x, y)) img.px(x, y, Rp[2 + ((x >> 1) & 1)]);
  // the bed: planks with iron corners, wicker sides
  block(img, 22, 56, 112, 6, Wd, 4); oak(img, 24, 62, 108, 12, 3, { vert: false, bs: 5, seed: 12 }); block(img, 20, 72, 116, 5, Wd, 2);
  for (const x of [26, 70, 118]) strap(img, x, 56, 4, 21, 3, 6);
  for (let x = 26; x < 130; x += 4) { img.px(x, 59, Wd[2]); }
  // the wheels and axle, the shafts forward, a prop at the tail
  wheel(img, 52, 84, 20, { spokes: 10, rot: 0.1 }); wheel(img, 108, 84, 20, { spokes: 10, rot: 0.4 });
  rod(img, 134, 66, 158, 78, Wd, 4, 4); rod(img, 20, 70, 2, 96, Wd, 3, 4); block(img, 150, 74, 6, 4, I, 3);
  // a quiver and a bow slung on the near side
  block(img, 60, 62, 14, 10, Lt, 3); img.hline(60, 73, 62, G[3]); for (let k = 0; k < 4; k++) { img.px(62 + k * 3, 60, W[2]); img.px(63 + k * 3, 59, CP[2]); }
  const dn = done(img), bb = dn.bounds(); return dn.crop(0, bb.y, dn.w, dn.h - bb.y); }

function scaffoldSuit() { const w = 132, h = 170, img = new Img(w, h);
  // a platform of planks on lashed poles, a ladder, a hoist rope
  for (const x of [8, 28, 100, 120]) postV(img, x, 24, 5, 144, Wd, 3);
  block(img, 4, 74, 124, 5, Wd, 4); oak(img, 6, 79, 120, 6, 3, { vert: false, bs: 3, seed: 5 }); block(img, 4, 124, 124, 4, Wd, 3); block(img, 4, 160, 124, 8, Wd, 3);
  for (const [x, y] of [[8, 74], [28, 74], [100, 74], [120, 74], [8, 124], [120, 124]]) { for (let k = 0; k < 4; k++) img.hline(x - 1, x + 6, y + k, Rp[1 + (k & 1)]); }
  rod(img, 8, 124, 28, 76, Wd, 3, 3); rod(img, 28, 124, 8, 76, Wd, 3, 3); rod(img, 120, 124, 100, 76, Wd, 3, 3); rod(img, 100, 124, 120, 76, Wd, 3, 3);
  // the half-built suit, planted on the platform: legs and body in steel, an unarmoured stump of a neck
  const tmp = new Img(w, h); suit(tmp, 64, 20, {}); for (let y = 0; y < 52; y++) for (let x = 0; x < w; x++) { if (y < 16 || (y < 33 && (x < 50 || x > 78))) tmp.px(x, y, 0); } img.blit(tmp, 0, 0, { under: true });
  postV(img, 61, 0 + 22, 6, 12, Wd, 4); for (let j = 22; j < 36; j++) img.px(64, j, Wd[2]); sphere(img, 64, 20, 5, Wd, 3); img.hline(58, 70, 33, Wd[1]);
  // a pauldron hung from a hook, mid-fit, and a helm waiting on the platform
  chain(img, 100, 24, 40); const pa = new Shape(w, h); pa.ell(100, 46, 9, 7, 1); render(img, pa, { 1: cy(S, 2) }); for (let i = 0; i < 3; i++) img.hline(93 + i, 107 - i, 44 + i * 3, S[1]);
  sphere(img, 26, 66, 7, S, 2); img.hline(20, 32, 66, DP[0]); img.px(26, 59, S[5]); img.px(25, 59, S[5]);
  // a hoist: a beam at the top with a pulley
  block(img, 4, 18, 124, 6, Wd, 4); block(img, 60, 10, 12, 8, I, 3); cord(img, 66, 18, 66, 22, Rp, 2, 0); rod(img, 28, 24, 28, 18, Wd, 3, 3);
  // a ladder at the left
  rod(img, 112, 126, 112, 170, Wd, 3, 3); rod(img, 126, 126, 126, 170, Wd, 3, 3); for (let y = 130; y < 168; y += 8) block(img, 113, y, 13, 3, Wd, 4);
  // a mallet and plates stacked on the lower deck
  for (let i = 0; i < 4; i++) { const pl = new Shape(w, h); pl.ell(32, 154 - i * 4, 14 - i, 3, 1); render(img, pl, { 1: bx(S, 2, { hi: 1 }) }); } block(img, 62, 152, 10, 8, Wd, 3); rod(img, 67, 152, 67, 138, Wd, 3, 2); block(img, 62, 134, 12, 6, I, 3);
  return done(img); }

function anvilPair() { const w = 154, h = 96, img = new Img(w, h), flames = [];
  // two stumps, two anvils nose to nose, a charcoal pan between with a bar in the fire
  block(img, 6, 60, 40, 36, Wd, 3); for (let y = 62; y < 94; y += 5) img.hline(8, 44, y, Wd[2]); block(img, 4, 56, 44, 6, Wd, 4); { const a1 = new Img(w, h); anvil(a1, 12, 58, { w: 28 }); img.blit(a1.flipX(), 4, 0); }
  block(img, 112, 68, 36, 28, Wd, 3); for (let y = 70; y < 94; y += 5) img.hline(114, 146, y, Wd[2]); block(img, 110, 64, 40, 6, Wd, 4); const a2 = new Img(w, h); anvil(a2, 14, 62, { w: 28 }); img.blit(a2, 98, 2);
  // the pan: an iron tripod, coals, flame
  block(img, 60, 70, 36, 5, I, 4); rod(img, 66, 75, 60, 94, I, 3, 3); rod(img, 90, 75, 96, 94, I, 3, 3); for (let x = 64; x < 92; x++) { img.px(x, 69, FL[1 + ((x >> 1) & 1)]); img.px(x, 68, FL[2 + ((x * 3) & 1)]); } for (let k = 0; k < 6; k++) flame(img, 66 + k * 5, 68, 8 + (k * 5) % 9, FL); flames.push([78, 56], [70, 60], [86, 60]);
  rod(img, 46, 40, 100, 66, I, 4, 3); for (let x = 90; x < 104; x++) img.px(x, 64 + Math.round((x - 90) * 0.1), FL[3]); img.px(100, 62, FL[4]); block(img, 40, 38, 8, 4, Lt, 3);
  // hammers and a swage block, a quench bucket
  rod(img, 28, 26, 28, 44, Wd, 3, 3); block(img, 22, 22, 12, 7, I, 3); rod(img, 130, 34, 132, 52, Wd, 3, 3); block(img, 126, 30, 12, 6, I, 3); block(img, 150, 60, 4, 4, I, 3);
  barrel(img, 98, 76, 14, 20, Wd, 3, 2); block(img, 96, 74, 18, 2, I, 4);
  return { img: done(img), flames }; }

function mapTable() { const w = 150, h = 108, img = new Img(w, h), fy = h;
  // two trestles and a stretcher; a board 38 over the floor at its near edge, 46 at the far (belt height); the map laid on it
  for (const x of [12, 96]) { rod(img, x + 4, fy - 34, x - 3, fy - 2, Wd, 3, 5); rod(img, x + 24, fy - 34, x + 31, fy - 2, Wd, 3, 5); block(img, x - 6, fy - 4, 18, 4, Wd, 3); block(img, x + 22, fy - 4, 18, 4, Wd, 3); block(img, x + 1, fy - 36, 28, 4, Wd, 4); }
  block(img, 24, fy - 14, 86, 3, Wd, 3); block(img, 24, fy - 11, 86, 2, Wd, 2);
  const bd = new Shape(w, h); bd.poly([[2, fy - 38], [122, fy - 38], [126, fy - 46], [6, fy - 46]], 1); bd.poly([[2, fy - 38], [122, fy - 38], [122, fy - 34], [2, fy - 34]], 2); render(img, bd, { 1: bx(Wd, 4, { hi: 1 }), 2: bx(Wd, 3) });
  const mp = new Shape(w, h); mp.poly([[6, fy - 39], [118, fy - 39], [121, fy - 45], [9, fy - 45]], 1); render(img, mp, { 1: fl(W, 1) });
  for (let y = fy - 45; y < fy - 38; y++) for (let x = 6; x < 122; x++) if (img.a(x, y) && img.get(x, y) === W[1]) { const u = (x - 6) / 112; let c = W[1]; if (hash(x >> 3, y >> 2, 6) > 0.8) c = W[0]; if (u > 0.9) c = W[2]; img.px(x, y, c); }
  for (let x = 12; x < 112; x++) { const y = fy - 42 + Math.round(Math.sin(x / 13 + 1) * 1.4); if (img.get(x, y) !== 0) img.px(x, y, WA[3]); }
  for (let x = 20; x < 100; x += 4) img.px(x, fy - 40 - (x % 12 < 4 ? 1 : 0), Ea[3]);
  // armies as little figures standing on it: oxblood on the left, blue on the right, pale pieces for towers
  for (const [x, y, R] of [[22, fy - 42, CP], [28, fy - 41, CP], [34, fy - 43, CP], [40, fy - 41, CP], [80, fy - 42, E.glass], [87, fy - 43, E.glass], [94, fy - 41, E.glass], [101, fy - 42, E.glass]]) { block(img, x - 1, y - 3, 6, 4, R, 3, { hi: 1 }); img.vline(x + 4, y - 7, y - 3, Wd[4]); img.hline(x + 1, x + 4, y - 7, R[4]); }
  block(img, 60, fy - 45, 6, 4, St, 5); block(img, 59, fy - 47, 8, 2, St, 6); img.px(61, fy - 46, St[2]); img.px(64, fy - 46, St[2]);
  // a rolled map and an inkpot with a quill at the ends, the dividers laid down
  { const rl = new Shape(w, h); rl.rect(112, fy - 49, 16, 5, 1); render(img, rl, { 1: cH(W, 1) }); block(img, 111, fy - 49, 2, 5, Wd, 4); block(img, 126, fy - 49, 2, 5, Wd, 4); }
  block(img, 4, fy - 51, 6, 6, E.glass, 2); block(img, 5, fy - 53, 4, 2, I, 3); rod(img, 7, fy - 53, 12, fy - 66, W, 2, 2);
  // the company banner on its pole behind the table
  postV(img, 140, 6, 5, fy - 8, Wd, 3); sphere(img, 142, 6, 3, G, 4); block(img, 126, 10, 24, 3, Wd, 4); cloth(img, 127, 13, 22, 40, CP, 3, { tails: 'swallow', trim: G, sides: true, per: 8, sway: 1 }); bellG(img, 138, 22, G, 3);
  return done(img); }

function polishFrame() { const w = 104, h = 96, img = new Img(w, h), fy = h, cx = 52;
  // an oak frame 96 high: two splayed uprights, a crossbar and a low rail; a breastplate slung from the bar at chest height
  for (const x of [8, 78]) { rod(img, x + 4, 6, x - 3, fy - 2, Wd, 3, 6); rod(img, x + 12, 6, x + 19, fy - 2, Wd, 3, 6); block(img, x - 7, fy - 4, 18, 4, Wd, 3); block(img, x + 12, fy - 4, 18, 4, Wd, 3); }
  block(img, 4, 0, 96, 8, Wd, 5); for (const x of [14, 90]) rivets(img, [[x, 3]]); block(img, 12, 70, 80, 4, Wd, 3);
  // a spreader on two chains from the bar, and the cuirass on two short chains from its shoulders
  chain(img, cx, 8, 24); block(img, cx - 13, 24, 26, 3, I, 4); sphere(img, cx, 25, 2.5, I, 4);
  chain(img, cx - 9, 27, 36); chain(img, cx + 9, 27, 36);
  breastplate(img, cx, 34, 26, 30); block(img, cx - 12, 33, 3, 3, I, 5); block(img, cx + 10, 33, 3, 3, I, 5);
  // a burnishing strap hung from the bar with sand-paste on it, a rag over the rail, a pot of paste and a pail of sand on the floor
  cord(img, 24, 8, 24, 44, Rp, 2, 0); block(img, 21, 44, 7, 16, Lt, 3); for (let y = 46; y < 58; y += 3) img.hline(22, 26, y, Z.dirt[3]);
  cord(img, 84, 8, 84, 42, Rp, 2, 0); block(img, 81, 42, 7, 14, Lt, 3);
  barrel(img, 14, fy - 20, 18, 18, Wd, 3, 2); for (let x = 16; x < 30; x++) img.px(x, fy - 20, Ea[4]);
  block(img, 72, fy - 12, 14, 10, BR, 4); block(img, 70, fy - 14, 18, 3, BR, 5); block(img, 40, fy - 6, 14, 6, Rg, 3);
  return done(img); }

export const C = [
  { k: 'stair_landing', title: 'Stone stair and landing', at: 'floor', paint: stairLanding },
  { k: 'drop_hammer', title: 'Smith\'s drop-hammer', at: 'floor', paint: dropHammer },
  { k: 'grindstone_treadle', title: 'Great grindstone with trough and treadle', at: 'floor', paint: grindstone },
  { k: 'arrow_cart', title: 'Cart of arrows', at: 'floor', paint: arrowCart },
  { k: 'scaffold_suit', title: 'Scaffold with a half-built suit of plate', at: 'floor', paint: scaffoldSuit },
  { k: 'anvil_pair', title: 'Anvil pair round a charcoal pan', at: 'floor', paint: anvilPair },
  { k: 'battle_map_table', title: 'Battle map table with the standard', at: 'floor', paint: mapTable },
  { k: 'polish_frame', title: 'Armour-polishing frame', at: 'floor', paint: polishFrame },
];
