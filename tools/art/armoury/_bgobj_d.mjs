// bgobj batch D (round 2, real size against Straker): a barded horse on its plinth, the anvil and its tool board, the shield bay,
// crossed swords over a pointed arch, the pillar with its knight in a niche, the trophy panel.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, cylTone, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, OL, masonry, voussoirs, lancetT, sword, bracket, nail, flag } from './_bgobj_kit.mjs';

// a suit of horse barding on its horse-form: chanfron with a spike, crinet of lames, peytral, flank cloth and croupiere; a war horse at the withers is 60 px
function barding() {
  const W = 134, H = 106, gy = 98, img = new Img(W, H), sh = new Shape(W, H);
  const leg = (cx, lean, hind, p) => { const L = hind ? [[-3.5, 62], [-5, 74], [-6, 82], [-2.4, 86], [-2, 94], [-2.8, 95.5], [-3.4, 97.5]] : [[-3.6, 62], [-3.2, 79], [-3.4, 83], [-2, 85], [-2, 94], [-2.8, 95.5], [-3.4, 97.5]], R = hind ? [[3.5, 62], [3, 74], [2.6, 84], [2, 94], [2.8, 95.5], [3.6, 97.5]] : [[3.6, 62], [3.4, 79], [3, 83], [2, 85], [2, 94], [2.8, 95.5], [3.6, 97.5]];
    sh.poly([...L.map(([u, v]) => [cx + u + lean * Math.max(0, v - 80) / 18, v]), ...R.reverse().map(([u, v]) => [cx + u + lean * Math.max(0, v - 80) / 18, v])], p); };
  leg(70, 1.5, false, 3); leg(49, 0, true, 3);                                                    // the far legs
  sh.ell(60, 56, 27, 13, 1); sh.ell(41, 54, 13, 14, 1); sh.ell(77, 55, 12, 15, 1);
  sh.poly([[70, 46], [86, 14], [96, 14], [97, 28], [88, 50], [84, 62]], 1); sh.poly([[91, 13], [97, 11], [103, 17], [108, 28], [107, 33], [102, 32], [97, 26], [91, 22]], 1); sh.poly([[88, 15], [89, 6], [93, 14]], 1);
  leg(82, 2, false, 2); leg(37, 0, true, 2); sh.curve([[30, 46], [24, 52], [22, 64], [24, 78]], 4, 3);
  render(img, sh, { 1: cylH(Z.dirt, 2.8, { side: 0 }), 2: cyl(Z.dirt, 2.6, { hi: 1 }), 3: cyl(Z.dirt, 1.4, { hi: 0 }), 4: box(Z.hair, 2.2, { hi: 1, lo: 0 }) });
  for (const [x, y] of [[82, 96], [37, 96], [70, 96], [49, 96]]) img.rect(x - 4, y, 8, 2, I[1]);                    // the hooves
  // the caparison over the barrel, scalloped, a gold hem; the bell device on it
  cloth(img, 38, 44, 43, 32, CP, 2.4, { fold: 7, seed: 3, shape: (i, j, w, h) => j < h - 5 || ((i + 2) % 8) < 5 }); for (let x = 38; x < 81; x++) { img.px(x, 45, G[2]); if (img.a(x, 71) && img.get(x, 71) !== 0) img.px(x, 71, G[x > 60 ? 3 : 2]); } bellG(img, 54, 52, G, 3);
  // croupiere over the haunch, peytral over the breast, crinet up the neck, chanfron on the face
  const ar = new Shape(W, H);
  ar.poly([[28, 50], [35, 42], [46, 43], [50, 54], [48, 64], [36, 65], [29, 58]], 8); ar.ell(83, 58, 8, 14, 7);
  ar.poly([[72, 44], [86, 16], [95, 16], [93, 31], [87, 48], [80, 56]], 5); ar.poly([[92, 14], [98, 12], [103, 18], [108, 28], [106, 31], [102, 29], [96, 25], [92, 22]], 6);
  render(img, ar, { 8: cylH(Z.helm, 2.6, { tone: (x, y) => (((y + Math.round((x - 36) * 0.25)) % 6 === 0) ? -1.4 : 0) }), 7: cyl(Z.helm, 3, { hi: 1 }),
    5: cylH(Z.helm, 2.6, { tone: (x, y) => { const s = (x - 76) * 0.47 + (y - 46) * -0.88, m = ((s % 4) + 4) % 4; return m < 1 ? -1.5 : 0; } }), 6: cylH(Z.helm, 3, { side: 1 }) });
  bar(img, 97, 12, 99, 6, 1.4, S, 3, { ext: 0 }); img.rect(95, 19, 3, 2, OL); img.rect(104, 28, 2, 1, OL); bellG(img, 79, 51, G, 3); rivets(img, [[40, 58], [86, 44], [94, 24]]);
  for (let y = 40; y < 68; y += 7) img.px(48, y, G[2]);
  // the plinth: oak planks banded with iron
  planks(img, 4, gy, 126, 8, Wd, 2, { bh: 8, seed: 3 }); bar(img, 4, gy, 130, gy, 2, Wd, 4, { grain: 1, ext: 0 }); for (const x of [8, 126]) { bar(img, x, gy, x, H - 1, 3, I, 2.6, { ext: 0 }); rivet(img, x, gy + 2); }
  return done(img, 1);
}
// the smith's anvil on its oak block, a plank tool board with its tools on pegs, the sledge against it, a quench barrel
function anvilBlock() {
  const W = 142, H = 104, F = H - 1, img = new Img(W, H);
  // the tool board: vertical oak planks between two rails, tools hung on iron pegs
  planks(img, 4, 8, 62, 68, Wd, 1.6, { bh: 7, seed: 4, vert: true }); bar(img, 3, 8, 67, 8, 4, Wd, 3, { grain: 1, ext: 0 }); bar(img, 3, 75, 67, 75, 4, Wd, 2, { grain: 1, ext: 0 }); rivets(img, [[6, 10], [62, 10], [6, 73], [62, 73]]);
  const peg = (x, y) => { img.px(x, y, I[4]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[1]); img.px(x + 1, y + 1, I[1]); };
  const hammer = (x, y, len, hd) => { peg(x - 1, y); bar(img, x, y + 1, x, y + len, 2, Wd, 3, { grain: 1, ext: 0 }); bar(img, x - hd / 2, y + len - 1, x + hd / 2, y + len - 1, 4, I, 2.8, { ext: 0 }); img.px(x + 1, y + len - 3, I[4]); };
  const tongs = (x, y, len) => { peg(x - 1, y); bar(img, x - 1, y + 2, x - 1, y + len - 7, 1.4, I, 3, { ext: 0 }); bar(img, x + 1, y + 2, x + 1, y + len - 7, 1.4, I, 2.4, { ext: 0 }); bar(img, x - 1, y + len - 7, x - 3, y + len, 1.4, I, 3, { ext: 0 }); bar(img, x + 1, y + len - 7, x + 3, y + len, 1.4, I, 2.4, { ext: 0 }); img.px(x, y + 6, I[4]); };
  hammer(12, 14, 16, 8); tongs(22, 14, 27); hammer(32, 14, 13, 6); tongs(42, 14, 22);
  for (let k = 0; k < 3; k++) { peg(50 + k * 4, 14); bar(img, 50 + k * 4, 16, 50 + k * 4, 28 - k, 1.4, Wd, 3, { ext: 0 }); bar(img, 50 + k * 4, 28 - k, 50 + k * 4, 31 - k, 1.4, I, 3.4, { ext: 0 }); }       // punches
  peg(62, 14); bar(img, 62, 16, 62, 34, 2, I, 3, { ext: 0 }); bar(img, 62, 34, 62, 40, 3, Wd, 2.4, { ext: 0 });                                                                 // a file
  const ap = new Shape(W, H); ap.poly([[10, 44], [30, 44], [30, 70], [25, 72], [15, 72], [10, 70]], 1); render(img, ap, { 1: box(Lt, 2.2, { hi: 1, tone: (x, y) => ((x * 3 + y) % 11 === 0 ? -1 : 0) }) }); peg(18, 42); bar(img, 14, 44, 18, 41, 1, Lt, 1.6, { ext: 0 }); bar(img, 26, 44, 20, 41, 1, Lt, 1.6, { ext: 0 });   // the leather apron
  hammer(42, 46, 14, 9); tongs(54, 44, 24);
  // the block: a turned oak stump hooped in iron
  const sh = new Shape(W, H); sh.turn(94, [[F - 27, 12.5], [F - 24, 13], [F - 2, 13.5], [F + 1, 14]], 1); render(img, sh, { 1: cyl(Wd, 2.6, { tone: (x, y) => ((x * 5 + (y >> 2) * 3) % 17 === 0 ? -1 : 0) }) });
  for (const y of [F - 20, F - 6]) bar(img, 81, y, 107, y, 3, I, 3, { ext: 0 }); bar(img, 81, F - 27, 107, F - 27, 1, Wd, 4.4, { ext: 0 });
  // the anvil: 32 long with its horn to the right, 12 high on the block
  const T = F - 39, an = new Shape(W, H); an.poly([[78, T + 1], [82, T], [99, T], [110, T + 3], [109, T + 4], [99, T + 5], [96, T + 7], [97, T + 9], [100, T + 12], [84, T + 12], [86, T + 9], [87, T + 7], [82, T + 5], [78, T + 4]], 2);
  render(img, an, { 2: box(I, 2.8, { hi: 2, rt: 1 }) }); for (let x = 82; x < 99; x++) { img.px(x, T, S[x > 92 ? 4 : 3]); img.px(x, T + 1, S[2]); } img.rect(90, T, 2, 1, OL); img.px(100, T + 2, S[3]); rivet(img, 92, T + 8, I);
  // the sledge against the board, the quench barrel
  bar(img, 74, F, 69, F - 28, 3, Wd, 3, { grain: 1, ext: 0 }); bar(img, 63, F - 32, 75, F - 32, 6, I, 2.8, { ext: 0 }); rivet(img, 69, F - 33);
  const br = new Shape(W, H); br.turn(124, [[F - 33, 10], [F - 27, 12], [F - 16, 12.6], [F - 6, 12], [F + 1, 10.6]], 1); render(img, br, { 1: cyl(Wd, 2.4, { tone: (x, y) => ((x + 1) % 5 === 0 ? -0.8 : 0) }) });
  for (const y of [F - 26, F - 16, F - 5]) bar(img, 111, y, 138, y, 2, I, 3, { ext: 0 }); img.rect(114, F - 33, 20, 1, idx(E.water, 2.6)); bar(img, 112, F - 33, 137, F - 33, 1, Wd, 4.4, { ext: 0 });
  return done(img, 1);
}
// a bay of shield-boards under a segmental arch carried on two piers: heaters (34 tall) and rounds (28 across) on pegs, three tiers
function shieldBay() {
  const W = 212, H = 170, F = H - 1, cx = 106, hw = 88, ys = F - 116, rise = 34, R = (hw * hw + rise * rise) / (2 * rise), ccy = ys - rise + R, img = new Img(W, H);
  const inn = (x, y) => x + 0.5 > cx - hw && x + 0.5 < cx + hw && y < F - 9 && (y >= ys || Math.hypot(x + 0.5 - cx, y + 0.5 - ccy) < R), out = (x, y) => x + 0.5 > cx - hw - 12 && x + 0.5 < cx + hw + 12 && (y >= ys || Math.hypot(x + 0.5 - cx, y + 0.5 - ccy) < R + 12);
  masonry(img, 0, 0, W, F - 8, 2.4, { seed: 6 });
  fillIn(img, inn, (x, y) => { const k = Math.floor((x + 3) / 9); return idx(Wd, 1.2 + (x % 9 === 8 ? -1 : 0) + (hash(Math.floor(y / 12), k, 4) > 0.9 ? 0.5 : 0) + (x % 9 === 0 ? 0.6 : 0)); });
  const a1 = Math.asin(hw / R) + 0.05; voussoirs(img, out, inn, cx, ccy, 13, 3.2, { th0: Math.PI / 2 - a1, th1: Math.PI / 2 + a1, y1: ys + 1 });
  for (const sx of [-1, 1]) { const x0 = sx < 0 ? cx - hw - 20 : cx + hw - 2, ix = sx < 0 ? cx - hw - 12 : cx + hw - 4;                                     // pier caps (imposts) at the springing and the pier bases
    for (let y = ys - 1; y < ys + 7; y++) for (let x = x0; x < x0 + 22; x++) img.px(x, y, idx(St, 3.6 + (y === ys - 1 ? 1 : y === ys + 6 ? -1.6 : 0) + (x === x0 + 21 ? 0.4 : 0)));
    for (let y = F - 12; y < F - 8; y++) for (let x = x0 - 2; x < x0 + 24; x++) img.px(x, y, idx(St, 3.4 + (y === F - 12 ? 1 : 0))); }
  img.rect(0, F - 8, W, 9, idx(St, 3)); for (let x = 0; x < W; x++) { img.px(x, F - 8, St[5]); if (x % 24 === 23) for (let y = F - 7; y < F; y++) img.px(x, y, St[1]); img.px(x, F, St[1]); }
  // shields, three tiers, each hung by a strap on an iron peg under an oak rail
  const field = (a, b, kind) => (k, j) => { const lit = k > 8 ? 0.5 : 0; switch (kind) { case 0: return idx(k >= 0 ? a : b, 2.4 + lit); case 1: return idx(j >= 0 ? a : b, 2.4 + lit); case 2: return idx(Math.abs(k) < 3 || Math.abs(j + 2) < 3 ? b : a, 2.3 + lit); default: return idx(Math.abs(j - Math.abs(k) * 0.9 - 2) < 3.2 ? b : a, 2.3 + lit); } };
  const heater = (x, y, f) => { for (let j = -17; j <= 17; j++) { const hw2 = j < 0 ? 13 : 13 * Math.sqrt(Math.max(0, 1 - ((j) / 17) ** 2) * 0.0 + (1 - j / 17) * 0.0 + Math.pow(1 - j / 17.5, 0.8)); for (let k = -Math.round(hw2); k < Math.round(hw2); k++) { const edge = Math.abs(k) > hw2 - 2 || j < -15; img.px(x + k, y + j, edge ? idx(I, k > 0 ? 3.6 : j < -15 ? 3.2 : 2) : f(k, j)); } } };
  const round = (x, y, f) => { const r = 14; for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) { const d = Math.hypot(k + 0.5, j + 0.5); if (d > r) continue; const lit = (k * 0.5 - j * 0.6) / (d || 1); img.px(x + k, y + j, d > r - 2.4 ? idx(I, lit > 0 ? 3.6 : 2) : f(k, j)); } sphere(img, x, y, 4.2, I, 3); };
  const cols = [[CP, G], [E.glass, G], [Z.shroud, CP], [E.grass, G], [CP, Bn], [G, CP], [E.glass, CP]]; let n = 0;
  for (const [cy, xs] of [[F - 31, [-68, -34, 0, 34, 68]], [F - 71, [-51, -17, 17, 51]], [F - 108, [-68, -34, 0, 34, 68]]]) {
    bar(img, cx - hw, cy - 21, cx + hw, cy - 21, 4, Wd, 3, { grain: 1, seed: cy }); rivets(img, [[cx - hw + 2, cy - 22], [cx + hw - 4, cy - 22]]);
    for (const dx of xs) { const x = cx + dx, [a, b] = cols[n % cols.length], f = field(a, b, (n * 3) % 4); (n % 2 ? round : heater)(x, cy + (n % 2 ? 1 : 0), f);
      if (n % 2 === 0) bellG(img, x - 4, cy - 8, G, 3);
      img.px(x, cy - 20, I[4]); img.px(x + 1, cy - 20, I[3]); img.px(x, cy - 19, I[1]); bar(img, x - 3, cy - 17 + (n % 2 ? 2 : 0), x + 1, cy - 19, 1, Lt, 2, { ext: 0 }); bar(img, x + 4, cy - 17 + (n % 2 ? 2 : 0), x + 1, cy - 19, 1, Lt, 2, { ext: 0 }); n++; } }
  bigBell(img, cx, ys - 26, 22, G, 3);
  return done(img, 1);
}
// two swords crossed over the pointed arch of a door, held by a bell boss and two cleats; the whole is a short run of the hall wall
function crossedArch() {
  const W = 150, H = 162, F = H - 1, cx = 75, hw = 22, ys = F - 40, img = new Img(W, H);
  masonry(img, 0, 8, W, H, 2.4, { seed: 9 });
  for (let y = 0; y < 9; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(St, 3.6 + (y === 0 ? 1.4 : y === 8 ? -1.6 : y % 2 === 0 && x % 12 < 5 ? -0.5 : 0)));      // the cornice
  const inn = lancetT(cx, ys, hw, 0), out = lancetT(cx, ys, hw, 10);
  voussoirs(img, out, inn, cx + hw, ys, 7, 3.2, { th0: (2 * Math.PI) / 3, th1: Math.PI, x1: cx, y1: ys + 1 }); voussoirs(img, out, inn, cx - hw, ys, 7, 3.2, { th0: 0, th1: Math.PI / 3, x0: cx, y1: ys + 1 });
  fillIn(img, (x, y) => inn(x, y) && y < F - 2, (x, y) => { const lane = (x - (cx - hw)) % 8; return idx(Wd, 2 + (lane === 0 ? 0.8 : lane === 7 ? -1.4 : 0) + (hash(Math.floor((x - cx + hw) / 8), Math.floor(y / 13), 3) > 0.86 ? -0.6 : 0) + (Math.abs(x + 0.5 - cx) < 1 ? -1.8 : 0)); });
  for (const y of [ys - 6, ys + 18]) { bar(img, cx - hw + 1, y, cx + hw - 1, y, 3, I, 2.6, { ext: 0 }); rivets(img, [[cx - 12, y - 1], [cx, y - 1], [cx + 12, y - 1]]); }
  for (const s of [-1, 1]) { sphere(img, cx + s * 5, F - 20, 2.6, I, 3); }
  img.rect(cx - hw - 12, F - 1, 2 * hw + 24, 2, idx(St, 4.2));
  // the swords: blades 60 px, pommels low and tips high, crossing at a bell boss that sits on an oak roundel bolted to the wall, a cleat on each blade
  const bx = cx, by = ys - 78, rd = new Shape(W, H); rd.ell(bx, by, 24, 24, 1); render(img, rd, { 1: cyl(Wd, 2.6, { tone: (x, y) => ((x * 3 + y) % 13 === 0 ? -0.6 : 0) }) }); ring(img, bx, by, 22.5, 24.6, I, 3);
  for (const k of [0, 1, 2, 3, 4, 5]) { const a = k * Math.PI / 3 + 0.3; rivet(img, Math.round(bx + Math.cos(a) * 20), Math.round(by + Math.sin(a) * 20)); }
  const so = { bl: 60, bw: 5, guard: 16, grip: 9, sb: 3.2, fit: G, fb: 3 }; sword(img, cx - 24, ys - 51, -0.85, so); sword(img, cx + 24, ys - 51, -Math.PI + 0.85, so);
  for (const t of [20, 52]) for (const s of [-1, 1]) { const px = cx - s * 24 + s * t * Math.cos(0.85), py = ys - 51 - t * Math.sin(0.85); bar(img, px - 3, py - 2.4 * s * -1, px + 3, py + 2.4 * s * -1, 2, I, 3, { ext: 0 }); rivet(img, Math.round(px), Math.round(py)); }
  sphere(img, bx, by, 8, I, 3); ring(img, bx, by, 6, 8.4, I, 4.4); bellG(img, bx - 4, by - 5, G, 3);
  return done(img, 1);
}
// a stone pier with its knight carved in relief in a niche 100 px tall; base, drum courses, capital and the springers of two vault ribs
function knightPillar() {
  const W = 128, H = 292, F = H - 1, cx = 64, hw = 25, img = new Img(W, H), nb = F - 34, ns = F - 119;
  const shaft = (y0, y1) => { for (let y = y0; y < y1; y++) for (let x = cx - hw; x < cx + hw; x++) { const u = (x - (cx - hw) + 0.5) / (2 * hw); let t = 3.2 + cylTone(u); if ((y - y0) % 16 === 0) t -= 1.2; img.px(x, y, idx(St, t + (hash(x >> 3, y >> 4, 4) > 0.92 ? 0.5 : 0))); } };
  shaft(F - 206, F - 14);
  const band = (y0, h, w, b) => { for (let y = y0; y < y0 + h; y++) for (let x = cx - w; x < cx + w; x++) img.px(x, y, idx(St, b + (y === y0 ? 1 : y === y0 + h - 1 ? -1.2 : 0) + (x > cx + w - 5 ? 1 : x < cx - w + 4 ? -1 : 0))); };
  band(F - 6, 7, 38, 3); band(F - 11, 5, 31, 3.4); band(F - 14, 4, 28, 3.8);                                                              // plinth and base moulding
  band(F - 218, 4, 28, 3.8); band(F - 214, 8, 30, 3.2); band(F - 206, 4, 27, 3);                                                         // the capital: astragal, bell
  for (let y = F - 234; y < F - 218; y++) { const f = (y - (F - 234)) / 16, hh = 34 + f * 0; for (let x = cx - hh; x < cx + hh; x++) img.px(x, y, idx(St, 3.4 + (y === F - 234 ? 1 : y > F - 222 ? -1 : 0) + (x > cx + hh - 6 ? 1 : x < cx - hh + 5 ? -1 : 0))); }
  const ay = F - 234, D = 86;                                                                                                          // two vault ribs spring from the abacus, curving over to the next piers
  voussoirs(img, (x, y) => Math.hypot(x + 0.5 - (cx - 26 - D), y + 0.5 - ay) < D, (x, y) => Math.hypot(x + 0.5 - (cx - 26 - D), y + 0.5 - ay) < D - 11, cx - 26 - D, ay, 5, 3.2, { th0: 0, th1: 0.72, x0: cx - 74, x1: cx - 8, y1: ay });
  voussoirs(img, (x, y) => Math.hypot(x + 0.5 - (cx + 26 + D), y + 0.5 - ay) < D, (x, y) => Math.hypot(x + 0.5 - (cx + 26 + D), y + 0.5 - ay) < D - 11, cx + 26 + D, ay, 5, 3.2, { th0: Math.PI - 0.72, th1: Math.PI, x0: cx + 8, x1: cx + 74, y1: ay });
  // the niche, round-headed, cut into the shaft; the knight inside in three tones of stone
  const nic = roundIn(cx, ns, 15); fillIn(img, (x, y) => y >= ns - 15 && y < nb && nic(x, y), (x, y) => idx(St, 1 + (x > cx + 8 ? 0.6 : 0) + (y < ns - 6 ? -0.4 : 0)));
  for (let a = Math.PI; a <= 2 * Math.PI; a += 0.02) for (let r = 15; r < 18; r++) img.px(Math.round(cx + Math.cos(a) * r), Math.round(ns + Math.sin(a) * r), idx(St, r > 16 ? 4.4 : 2.4));
  for (let y = ns; y < nb; y++) { img.px(cx - 16, y, St[0]); img.px(cx + 15, y, St[4]); }
  for (let y = nb; y < nb + 3; y++) for (let x = cx - 18; x < cx + 18; x++) img.px(x, y, idx(St, 4 + (y === nb ? 1 : 0)));
  const Fb = nb - 6, Tk = Fb - 74, fg = new Shape(W, H), kt = new Img(W, H);
  fg.poly([[cx - 12, Tk + 16], [cx + 12, Tk + 16], [cx + 15, Tk + 71], [cx - 15, Tk + 71]], 9);                                       // the cloak behind
  fg.ell(cx, Tk + 6, 5, 6, 1); fg.rect(cx - 3, Tk + 11, 6, 5, 2); fg.ell(cx - 11, Tk + 18, 5, 4.5, 3); fg.ell(cx + 11, Tk + 18, 5, 4.5, 3);
  fg.poly([[cx - 8, Tk + 15], [cx + 8, Tk + 15], [cx + 7, Tk + 37], [cx - 7, Tk + 37]], 4); fg.line(cx - 12, Tk + 21, cx - 9, Tk + 31, 4, 5); fg.line(cx + 12, Tk + 21, cx + 9, Tk + 31, 4, 5);
  fg.line(cx - 9, Tk + 31, cx - 2, Tk + 35, 3, 5); fg.line(cx + 9, Tk + 31, cx + 2, Tk + 35, 3, 5); fg.rect(cx - 5, Tk + 33, 10, 3, 8);
  fg.poly([[cx - 8, Tk + 37], [cx + 8, Tk + 37], [cx + 10, Tk + 48], [cx - 10, Tk + 48]], 5); fg.rect(cx - 8, Tk + 48, 7, 8, 6); fg.rect(cx + 1, Tk + 48, 7, 8, 6); fg.ell(cx - 5, Tk + 57, 4.5, 3.4, 3); fg.ell(cx + 5, Tk + 57, 4.5, 3.4, 3);
  fg.rect(cx - 7, Tk + 60, 6, 9, 6); fg.rect(cx + 1, Tk + 60, 6, 9, 6); fg.poly([[cx - 8, Tk + 68], [cx - 1, Tk + 68], [cx, Tk + 74], [cx - 11, Tk + 74]], 7); fg.poly([[cx + 1, Tk + 68], [cx + 8, Tk + 68], [cx + 11, Tk + 74], [cx, Tk + 74]], 7);
  render(kt, fg, { 1: ball(St, 5.2), 2: cyl(St, 4.4), 3: ball(St, 5), 4: box(St, 4.6, { hi: 1 }), 5: box(St, 4.2), 6: cyl(St, 4.4), 7: box(St, 4), 8: box(St, 5.4), 9: box(St, 1.6, { hi: 0, lo: 0 }) });
  kt.rect(cx - 3, Tk + 5, 7, 1, OL); for (const y of [Tk + 41, Tk + 44.5]) for (let x = cx - 9; x < cx + 9; x++) if (kt.get(x, Math.floor(y)) === St[4] || kt.get(x, Math.floor(y)) === St[3] || kt.get(x, Math.floor(y)) === St[5]) kt.px(x, Math.floor(y), St[2]);
  bar(kt, cx, Tk + 38, cx, Fb - 1, 2, St, 5.6, { ext: 0 }); bar(kt, cx - 8, Tk + 39, cx + 8, Tk + 39, 2, St, 5.8, { ext: 0 }); sphere(kt, cx, Tk + 32, 2.4, St, 5.4); bellG(kt, cx - 4, Tk + 20, St, 4);
  fin(kt); img.blit(kt, 0, 0);
  return done(img);
}
// a hall of trophies: stag, boar and ram on shield-plaques on a plank panel, helms on a rail, pennants from a rod on two wall brackets
function trophyHall() {
  const W = 176, H = 128, img = new Img(W, H);
  planks(img, 8, 48, 160, 72, Wd, 1.8, { bh: 8, seed: 5, vert: true }); bar(img, 6, 48, 170, 48, 4, Wd, 3, { grain: 1, ext: 0 }); bar(img, 6, 120, 170, 120, 5, Wd, 2, { grain: 1, ext: 0 }); bar(img, 8, 48, 8, 120, 4, Wd, 2, { grain: 1, ext: 0 }); bar(img, 168, 48, 168, 120, 4, Wd, 3, { grain: 1, ext: 0 });
  rivets(img, [[10, 51], [166, 51], [10, 115], [166, 115]]);
  for (const [x, k] of [[22, 0], [50, 1], [126, 1], [154, 0]]) { bar(img, x, 7, x, 12, 2, Lt, 2, { ext: 0 }); cloth(img, x - 7, 12, 14, 32, k ? CP : Z.shroud, k ? 2 : 1, { shape: swallow, fold: 5, seed: x }); }
  bar(img, 6, 8, 170, 8, 4, I, 3, { ext: 1 }); sphere(img, 5, 8, 3, I, 3); sphere(img, 171, 8, 3, I, 3); bracket(img, 3, 12, 1); bracket(img, 173, 12, -1); for (const x of [10, 166]) { bar(img, x, 49, x, 10, 4, I, 3, { ext: 0 }); bar(img, x - 3, 11, x + 3, 11, 3, I, 3, { ext: 0 }); rivets(img, [[x - 1, 46], [x - 1, 30], [x - 1, 14]]); }
  const plaque = (x, y, w, h) => { const sh = new Shape(W, H); sh.poly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h * 0.18], [x, y + h / 2], [x - w / 2, y + h * 0.18]], 1); render(img, sh, { 1: box(Wd, 3.8, { tone: (xx) => (xx % 6 === 5 ? -0.6 : 0) }) });
    for (let yy = y - h / 2; yy < y + h / 2; yy++) for (const xx of [x - w / 2, x + w / 2 - 1]) if (sh.get(xx, Math.round(yy))) img.px(xx, Math.round(yy), idx(I, 3)); nail(img, x - w / 2 + 3, y - h / 2 + 2); nail(img, x + w / 2 - 4, y - h / 2 + 2); };
  const SK = { x: 'X', };
  const paint = (rows, x0, y0) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; const c = ch === 'k' ? OL : ch === 't' ? idx(Bn, 3.8) : ch === 'X' ? idx(Bn, 3.4) : idx(Bn, i < 2 ? 1.6 : 2.5); img.px(x0 + i, y0 + j, c); } });
  const stag = ['..xxxxx..', '.xxxxxxX.', 'xxxxxxxXX', 'xxxxxxxXX', 'xkkxxxkkX', 'xkkxxxkkX', 'xxkxxxkxX', '.xxxxxxX.', '..xxxxX..', '..xxxxX..', '..xxxxX..', '..xkxkX..', '..xxxxX..', '..xtxtX..'];
  const boar = ['..xxxxxxx..', '.xxxxxxxxX.', 'xxxxxxxxxXX', 'xkkxxxxxkkX', 'xkkxxxxxkkX', 'xxxxxxxxxXX', '.xxxxxxxxX.', '..xxkxkxX..', '..xxxxxxX..', '..xtxtxtX..'];
  const ram = ['..xxxxx..', '.xxxxxxX.', 'xxxxxxxXX', 'xxxxxxxXX', 'xkkxxxkkX', 'xkkxxxkkX', '.xxkxkxX.', '.xxxxxxX.', '..xxxxX..', '..xtxtX..'];
  const beam = (pts, w) => { for (let i = 0; i + 1 < pts.length; i++) bar(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, Bn, 2.6, { ext: 0.4 }); };
  // the stag: a broad plaque, the skull and eight points a side-ish of antler
  plaque(88, 82, 28, 38); for (const s of [-1, 1]) { const X = (v) => 88 + s * v; beam([[X(3), 72], [X(8), 66], [X(13), 58], [X(18), 51], [X(22), 46]], 2.4); beam([[X(8), 66], [X(11), 60], [X(11), 53]], 1.6); beam([[X(13), 58], [X(17), 56], [X(20), 58]], 1.6); beam([[X(18), 51], [X(20), 47], [X(20), 42]], 1.6); beam([[X(5), 70], [X(9), 68]], 1.6); beam([[X(22), 46], [X(26), 43]], 1.6); } paint(stag, 84, 70);
  plaque(44, 86, 24, 32); paint(boar, 38, 76); for (const s of [-1, 1]) { beam([[44 + s * 4, 85], [44 + s * 8, 88], [44 + s * 10, 83], [44 + s * 8, 79]], 2.2); }
  plaque(132, 86, 24, 32); paint(ram, 128, 78);
  for (const s of [-1, 1]) { const Cx = 132 + s * 10.5, Cy = 82;                                                                     // each horn: thick at the skull, up and over, round and back toward the cheek, tapering
    for (let a = 0; a <= 1; a += 0.01) { const th = -2.5 + a * 4.0, r = 8 - a * 5.5, w = 5.6 - a * 4.4, x = Cx + s * Math.cos(th) * r, y = Cy + Math.sin(th) * r, ridge = Math.floor(a * 9) % 2 === 0 && a > 0.1 ? -0.7 : 0;
      for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j) <= w / 2) img.px(Math.round(x + i), Math.round(y + j), idx(Bn, 2.4 + ridge + ((i * 0.6 - j * 0.8) > 0.7 ? 0.9 : 0) - ((i * 0.6 - j * 0.8) < -0.9 ? 0.6 : 0))); } }
  // the helms on their rail
  bar(img, 12, 112, 164, 112, 3, Wd, 3, { grain: 1, ext: 0 }); for (const x of [22, 44, 66, 110, 132, 154]) { const sh = new Shape(W, H); sh.ell(x, 106, 5.5, 5.5, 1); sh.rect(x - 5, 106, 11, 4, 1); render(img, sh, { 1: ball(Hm, 2.6) }); img.rect(x - 4, 105, 8, 1, OL); img.rect(x - 1, 103, 1, 5, OL); bar(img, x - 5, 110, x + 5, 110, 1, I, 2, { ext: 0 }); }
  return done(img, 1);
}
export const D = [
  { k: 'horsebarding', title: 'Horse barding on its stand', paint: barding },
  { k: 'anvilblock', title: 'Great anvil on its oak block, tool board', paint: anvilBlock },
  { k: 'shieldbay', title: 'Vaulted bay of shield-boards', paint: shieldBay },
  { k: 'crossedswords', title: 'Giant crossed swords over a pointed arch', paint: crossedArch },
  { k: 'knightpillar', title: 'Pillar with a carved knight relief', paint: knightPillar },
  { k: 'trophyhall', title: 'Hall of trophy heads and pennants', paint: trophyHall },
];
