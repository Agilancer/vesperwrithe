// bgobj batch A: war engines, the great statue, the shield mural, the forge hood.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, OL } from './_bgobj_kit.mjs';

// a giant ballista on its two-wheeled carriage, the bolt laid in the groove, the string drawn to the winch
function ballista() {
  const W = 280, H = 190, img = new Img(W, H);
  bar(img, 66, 152, 206, 152, 8, Wd, 1, { grain: 1 }); bar(img, 34, 116, 34, 152, 8, Wd, 1); bar(img, 230, 116, 230, 152, 8, Wd, 1);
  bar(img, 24, 118, 236, 118, 12, Wd, 2, { grain: 1, seed: 5 }); bar(img, 24, 126, 236, 126, 3, I, 2, { ext: 0 });
  wheel(img, 66, 152, 31, Wd, 2.4, { n: 8, shod: true, sp: 3 }); wheel(img, 206, 152, 31, Wd, 2.4, { n: 8, shod: true, ph: 0.1, sp: 3 });
  sphere(img, 66, 152, 6, I, 3); sphere(img, 206, 152, 6, I, 3);
  bar(img, 20, 104, 238, 86, 9, Wd, 3, { grain: 1, seed: 8 });                                   // the slider
  for (let x = 40; x < 200; x += 9) { const y = 104 - ((x - 20) * 18) / 218; img.px(x, Math.round(y) - 2, I[1]); img.px(x + 1, Math.round(y) - 2, I[1]); }  // ratchet teeth
  bar(img, 40, 116, 40, 100, 8, Wd, 2); bar(img, 118, 118, 118, 98, 8, Wd, 2); bar(img, 190, 120, 190, 92, 8, Wd, 2);   // standards
  // the frame at the front and the torsion skein
  bar(img, 238, 40, 238, 124, 10, Wd, 3, { grain: 1 }); bar(img, 222, 34, 256, 34, 7, Wd, 3); bar(img, 218, 84, 258, 84, 6, Wd, 3);
  sphere(img, 242, 62, 15, Rg, 2); for (let k = -3; k <= 3; k++) bar(img, 227, 62 + k * 4, 257, 62 + k * 4 + (k % 2), 1, Rg, 1); bar(img, 242, 47, 242, 77, 4, I, 3); rivets(img, [[227, 60], [256, 60], [242, 48]]);
  bar(img, 248, 58, 262, 38, 6, Wd, 3); bar(img, 262, 38, 266, 14, 5, Wd, 3); bar(img, 266, 14, 262, 4, 4, Wd, 3); img.px(264, 6, I[4]);
  cord(img, 262, 6, 64, 88, Rg, 2.4, 6);                                                            // the string
  const wx = 24, wy = 92; wheel(img, wx, wy, 14, Wd, 2, { n: 6, hub: 5, sp: 2 }); bar(img, wx, wy, wx - 12, wy - 22, 3, I, 3); sphere(img, wx - 12, wy - 22, 3, I, 3);
  bar(img, 64, 80, 242, 63, 3, Wd, 4);                                                           // the bolt
  img.poly([[236, 60], [250, 62], [236, 66]], S[3]); bar(img, 238, 63, 248, 62, 2, S, 4); for (let i = 0; i < 10; i += 3) { img.px(64 + i, 78, CP[3]); img.px(64 + i, 83, CP[2]); }
  rivets(img, [[30, 116], [220, 116]]);
  return done(img, 1);
}
// a siege tower under ox-hides, its bridge drawn up, a pennant with the bell at the masthead
function siegeTower() {
  const W = 230, H = 340, img = new Img(W, H), sh = new Shape(W, H);
  wheel(img, 62, 318, 22, Wd, 2, { n: 8, shod: true }); wheel(img, 152, 318, 22, Wd, 2, { n: 8, shod: true, ph: 0.2 });
  sh.poly([[40, 300], [172, 300], [160, 74], [52, 74]], 1); sh.rect(46, 40, 120, 38, 2); sh.rect(56, 28, 100, 14, 3);
  render(img, sh, { 1: box(Wd, 2, { tone: (x, y) => (x % 7 === 6 ? -1 : (x * 3 + y * 5) % 17 === 0 ? -1 : 0) }), 2: box(Wd, 2), 3: box(St, 2, { tone: (x, y) => (y % 7 === 6 || (x + (y / 7 | 0) * 9) % 20 === 0 ? -1 : 0) }) });
  // ox-hide panels between the timbers
  for (const [y0, y1] of [[96, 156], [176, 236], [250, 296]]) for (let y = y0; y < y1; y++) { const xa = Math.round(52 + (300 - y) * 0 - ((y - 74) * -0.0) + 0) + 2 + Math.round((y - 74) * 0.05), xb = 166 - Math.round((300 - y) * 0.05) - 8;
    for (let x = xa; x < xb; x++) { const k = (x - xa) / (xb - xa), fold = Math.floor((x + (y >> 3)) / 6) % 3; img.px(x, y, idx(Lt, 1.4 + (k > 0.7 ? 0.8 : 0) - (fold === 0 ? 0.6 : 0) + (hash(x >> 2, y >> 3, 4) > 0.8 ? 0.6 : 0))); } }
  for (const y of [84, 160, 238, 298]) bar(img, 42 - (y > 280 ? 0 : 0) + Math.round((300 - y) * 0.0), y, 170, y, 7, Wd, 3, { grain: 1 });
  bar(img, 50, 236, 164, 170, 5, Wd, 3, { grain: 1 }); bar(img, 164, 236, 50, 170, 5, Wd, 2, { grain: 1 }); bar(img, 52, 158, 160, 96, 5, Wd, 3); bar(img, 160, 158, 52, 96, 5, Wd, 2);
  for (const y of [124, 204, 272]) { img.rect(100, y - 7, 5, 14, Dp[0]); img.rect(104, y - 7, 1, 14, Dp[2]); }       // arrow slits
  bar(img, 54, 76, 54, 298, 6, Wd, 3, { grain: 1 }); bar(img, 160, 76, 168, 298, 6, Wd, 3, { grain: 1 }); bar(img, 106, 76, 106, 298, 5, Wd, 2);
  for (let y = 90; y < 300; y += 24) rivets(img, [[53, y], [162 + Math.round((y - 76) * 0.03), y]]);
  for (let x = 58; x < 156; x += 20) { bar(img, x, 28, x, 18, 7, St, 3); }                           // crenels
  // the bridge, drawn up against the right of the tower
  const br = new Shape(W, H); br.poly([[168, 232], [182, 226], [214, 78], [200, 72]], 1);
  render(img, br, { 1: box(Wd, 3, { tone: (x, y) => ((y + (x >> 1)) % 9 === 8 ? -1 : 0) }) }); bar(img, 176, 230, 208, 76, 3, I, 3); chainS(img, 207, 74, 166, 24, I, 6); chainV(img, 213, 20, 28);
  bar(img, 110, 28, 110, 2, 3, Wd, 3); cloth(img, 112, 3, 40, 18, CP, 2, { shape: swallow, fold: 5 }); bellG(img, 122, 8, G, 3);
  for (const [x, y] of [[84, 262], [140, 218], [72, 140]]) { bar(img, x, y, x + 12, y - 10, 1, Wd, 4); img.px(x, y, CP[3]); }
  return done(img, 1);
}
// a trebuchet, cocked: the long arm down, the great box of stones hung on the short
function trebuchet() {
  const W = 350, H = 300, img = new Img(W, H);
  bar(img, 40, 288, 320, 288, 10, Wd, 2, { grain: 1 }); bar(img, 50, 276, 310, 276, 8, Wd, 2, { grain: 1 }); bar(img, 24, 292, 336, 292, 5, Wd, 1);
  bar(img, 94, 288, 178, 72, 10, Wd, 1, { grain: 1 }); bar(img, 262, 288, 178, 72, 10, Wd, 1, { grain: 1 }); bar(img, 70, 284, 160, 70, 9, Wd, 2, { grain: 1 }); bar(img, 286, 284, 168, 70, 9, Wd, 3, { grain: 1 });
  bar(img, 118, 224, 238, 224, 6, Wd, 2); bar(img, 142, 160, 212, 160, 5, Wd, 2); bar(img, 112, 238, 200, 130, 4, Wd, 2); bar(img, 250, 238, 160, 128, 4, Wd, 2);
  bar(img, 164, 70, 190, 70, 9, I, 2); sphere(img, 176, 72, 8, I, 3);                       // the axle
  bar(img, 44, 236, 186, 62, 11, Wd, 3, { grain: 1, seed: 9, rings: 17 }); bar(img, 186, 62, 218, 22, 8, Wd, 3, { grain: 1 }); bar(img, 44, 236, 46, 228, 7, I, 2);
  rivets(img, [[182, 66], [172, 78], [182, 78]]); bar(img, 38, 242, 52, 232, 4, I, 3);
  // the counterweight box
  bar(img, 214, 26, 196, 72, 3, I, 3); bar(img, 218, 26, 238, 72, 3, I, 3);
  planks(img, 188, 70, 58, 62, Wd, 2, { bh: 7, seed: 6, vert: false }); for (const x of [188, 213, 242]) bar(img, x + 2, 70, x + 2, 131, 4, I, 2); for (const y of [76, 125]) bar(img, 188, y, 246, y, 4, I, 2);
  rivets(img, [[191, 78], [191, 118], [245, 78], [245, 118], [216, 78], [216, 118]]); for (let k = 0; k < 4; k++) sphere(img, 198 + k * 13, 69, 6, St, 3);
  cord(img, 46, 226, 24, 276, Rg, 2, 5); sphere(img, 22, 280, 8, St, 3); bellG(img, 214, 94, G, 2);
  const wx = 318, wy = 238; wheel(img, wx, wy, 26, Wd, 2, { n: 8, shod: false, hub: 7, sp: 3 }); bar(img, 306, 222, 52, 232, 1, Rg, 2);
  bar(img, 312, 288, 312, 238, 7, Wd, 2); return done(img, 1);
}
// a colossal knight of cut stone, plate and tabard, the sword point down between his hands
function knight() {
  const W = 156, H = 346, img = new Img(W, H), sh = new Shape(W, H); const T = (R, b, m = 'cyl') => ({ R, b: b - 0.7, mode: m });
  sh.poly([[34, 62], [122, 62], [128, 250], [28, 250]], 8);                                                // the cloak behind
  sh.rect(16, 318, 124, 28, 1); sh.rect(26, 302, 104, 17, 2); sh.rect(36, 296, 84, 7, 3);                  // plinth steps
  sh.rect(56, 238, 18, 62, 4); sh.rect(82, 238, 18, 62, 4); sh.poly([[52, 292], [76, 292], [78, 300], [48, 300]], 4); sh.poly([[80, 292], [104, 292], [108, 300], [78, 300]], 4);
  sh.poly([[54, 112], [102, 112], [110, 246], [46, 246]], 5); sh.rect(76, 150, 2, 96, 0);
  sh.poly([[52, 60], [104, 60], [100, 118], [56, 118]], 6); sh.rect(66, 48, 24, 14, 6);
  sh.ell(78, 33, 15, 19, 7); sh.ell(46, 74, 16, 13, 9); sh.ell(110, 74, 16, 13, 9);
  sh.line(44, 86, 50, 108, 6, 12); sh.line(112, 86, 106, 108, 6, 12); sh.line(50, 110, 70, 108, 6, 10); sh.line(106, 110, 86, 108, 6, 10);
  render(img, sh, { 1: T(St, 3, 'box'), 2: T(St, 3, 'box'), 3: T(St, 4, 'box'), 4: T(St, 3), 5: T(St, 2, 'box'), 6: T(St, 4), 7: T(St, 4, 'ball'), 8: T(St, 1, 'box'), 9: T(St, 4, 'ball') });
  img.recolor((c) => c);
  for (let y = 120; y < 246; y++) for (let x = 46; x < 110; x++) if (img.get(x, y) === St[2] && ((x + (y >> 3) * 5) % 9 === 0)) img.px(x, y, St[1]);   // tabard folds
  for (let y = 66; y < 250; y++) for (let x = 28; x < 128; x++) if (img.get(x, y) === St[1] && (x % 10 === 3)) img.px(x, y, St[0]);
  for (const fx of [44, 62, 94, 112]) for (let y = 70; y < 250; y++) if (img.get(fx, y) === St[1] || img.get(fx, y) === St[0] || img.get(fx, y) === St[2]) { img.px(fx, y, St[0]); img.px(fx + 1, y, St[0]); img.px(fx + 2, y, idx(St, 2.6)); }
  for (let x = 62; x < 94; x++) img.px(x, 32, OL); img.rect(76, 24, 3, 16, OL); for (let x = 63; x < 92; x += 5) img.px(x, 40, St[2]);          // visor slit, breaths
  for (let y = 18; y < 40; y += 4) img.px(88, y, St[6]);
  bar(img, 78, 6, 82, 28, 5, St, 3, { grain: 1 });                                                       // the crest
  bellG(img, 78, 148, St, 5);                                                                             // the bell on the tabard
  // the sword
  for (let y = 124; y < 300; y++) { const hw = y < 270 ? 5 : Math.max(0.5, 5 - (y - 270) * 0.17); for (let x = Math.round(78 - hw); x < Math.round(78 + hw); x++) img.px(x, y, idx(St, 3.4 + (x >= 78 + hw - 2 ? 1.4 : x < 78 - hw + 1 ? -1.2 : 0) - (Math.abs(x - 77) < 1 ? 1.4 : 0))); } bar(img, 56, 124, 100, 124, 5, St, 4); sphere(img, 78, 110, 6, St, 4); bar(img, 78, 112, 78, 124, 5, St, 3);
  
  for (let y = 62; y < 70; y++) for (let x = 36; x < 60; x++) if (img.a(x, y) && (x + y) % 5 === 0) img.px(x, y, St[2]);
  for (let x = 20; x < 136; x++) if (img.a(x, 319)) img.px(x, 319, St[2]);
  return done(img, 1);
}
// a round shield painted on a wall boss, the oxblood and gold of the Company, the bell on its boss
function shieldMural() {
  const N = 276, c = N / 2, img = new Img(N, N), tmp = new Img(N, N);
  bricks(tmp, 0, 0, N, N, St, 2, { bw: 26, bh: 13, seed: 7, mortar: 1.6 });
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (Math.hypot(x + 0.5 - c, y + 0.5 - c) < c - 1) img.px(x, y, tmp.get(x, y));
  ring(img, c, c, 129, 138, St, 4); ring(img, c, c, 124, 129, St, 1);
  const R0 = 112; ring(img, c, c, R0 - 12, R0, G, 2, { grain: 1 }); ring(img, c, c, R0, R0 + 3, I, 3);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = x + 0.5 - c, dy = y + 0.5 - c, d = Math.hypot(dx, dy); if (d >= R0 - 12) continue; const a = Math.atan2(dy, dx), k = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 12);
    const lit = (dx * 0.48 - dy * 0.62) / (d || 1); let tn = 2 + (k % 2 ? 0 : -1) + (d > R0 - 24 ? -0 : 0); tn += lit > 0.5 ? 0.4 : 0; if (d > R0 - 15 && d < R0 - 13) tn = 0;
    img.px(x, y, idx(CP, tn + (Math.round((dx * 0.6 - dy * 0.75) / 40) > 1 ? 0 : 0))); }
  for (let k = 0; k < 12; k++) { const a = (k * Math.PI * 2) / 12 - Math.PI + 0.26; bar(img, c + Math.cos(a) * 30, c + Math.sin(a) * 30, c + Math.cos(a) * 98, c + Math.sin(a) * 98, 1, G, 1); }
  ring(img, c, c, 56, 60, G, 2); ring(img, c, c, 60, 62, G, 1);
  for (let k = 0; k < 16; k++) { const a = (k * Math.PI * 2) / 16; sphere(img, c + Math.cos(a) * 104, c + Math.sin(a) * 104, 2.6, I, 3); }
  sphere(img, c, c, 34, I, 3); ring(img, c, c, 28, 34, I, 4); bigBell(img, c, c - 20, 38, G, 3);
  for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2; bigBell(img, c + Math.cos(a) * 80 - 0, c + Math.sin(a) * 80 - 12, 22, G, 2); }
  return done(img);
}
// the forge: a monumental hood and chimney over the hearth, the coals glowing in its mouth
function forgeHood() {
  const W = 320, H = 350, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(112, 0, 96, 190, 1); sh.rect(100, 0, 120, 14, 2); sh.rect(106, 14, 108, 6, 2); sh.poly([[112, 180], [208, 180], [292, 238], [28, 238]], 3);
  sh.rect(28, 238, 264, 12, 4); sh.rect(36, 250, 12, 78, 5); sh.rect(272, 250, 12, 78, 5); sh.rect(18, 322, 284, 28, 6); sh.rect(30, 314, 260, 9, 7);
  render(img, sh, { 1: box(St, 2, { tone: (x, y) => (y % 12 === 11 || (x + (y / 12 | 0) * 13) % 24 === 0 ? -1 : (hash(x >> 2, y >> 2, 5) > 0.9 ? 1 : 0)) }), 2: box(St, 3), 3: box(I, 2, { tone: (x, y) => ((x * 2 + y) % 22 < 1 ? -1 : 0) }), 4: box(I, 3), 5: box(St, 3), 6: box(St, 2, { tone: (x, y) => (y % 14 === 13 || (x + (y / 14 | 0) * 17) % 30 === 0 ? -1 : 0) }), 7: box(St, 3) });
  img.rect(52, 250, 216, 64, E.deep[0]); img.rect(52, 250, 216, 3, I[0]);                                    // the mouth
  for (let y = 256; y < 314; y++) for (let x = 52; x < 268; x++) { const dx = (x - 160) / 108, dy = (y - 304) / 56, d = Math.hypot(dx, dy * 0.9); if (d < 1.0) img.px(x, y, idx(FL, d < 0.25 ? 3 : d < 0.45 ? 2.2 : d < 0.62 ? 1.2 : d < 0.8 ? 0 : -1) === FL[0] && d > 0.9 ? Ea[1] : idx(FL, d < 0.25 ? 3 : d < 0.45 ? 2.2 : d < 0.62 ? 1.2 : d < 0.8 ? 0 : -1)); }
  for (const [x, h] of [[96, 20], [128, 34], [162, 46], [200, 30], [228, 18]]) { flame(img, x, 304, h, FL); flame(img, x + 6, 304, h * 0.6, FL); }
  for (let x = 56; x < 264; x += 11) for (let j = 0; j < 4; j++) img.px(x + (j % 2) * 4, 305 + j * 2, j % 2 ? Ea[3] : FL[1]);
  bar(img, 40, 248, 280, 248, 8, I, 3, { ext: 1 }); rivets(img, Array.from({ length: 12 }, (_, i) => [48 + i * 20, 246]));
  for (const x of [112, 208]) bar(img, x, 180, x, 0, 5, I, 2); for (const y of [40, 84, 128, 168]) { bar(img, 106, y, 214, y, 5, I, 2); rivets(img, [[110, y - 1], [208, y - 1]]); }
  for (const y of [10, 30]) for (let x = 112; x < 208; x += 11) if (img.a(x, y)) img.px(x, y, St[1]);
  // tools hung on the hood: tongs, hammers
  for (const [x, k] of [[64, 0], [250, 1]]) { cord(img, x, 214, x, 222, I, 2); bar(img, x - 4, 222, x - 1, 236, 2, I, 3); bar(img, x + 4, 222, x + 1, 236, 2, I, 3); if (k) { bar(img, x - 14, 224, x - 14, 238, 3, Wd, 3); bar(img, x - 20, 222, x - 9, 222, 6, I, 3); } }
  glow(img, 160, 290, 150, 70, 3); glow(img, 160, 290, 90, 45, 2);
  return done(img);
}
export const A = [
  { k: 'ballista', title: 'Great ballista on its carriage', paint: ballista },
  { k: 'siegetower', title: 'Siege tower under hides', paint: siegeTower },
  { k: 'trebuchet', title: 'Trebuchet, cocked', paint: trebuchet },
  { k: 'knightstatue', title: 'Colossal knight statue', paint: knight },
  { k: 'shieldmural', title: 'Round shield mural', paint: shieldMural },
  { k: 'forgehood', title: 'Forge hood and chimney', paint: forgeHood },
];
