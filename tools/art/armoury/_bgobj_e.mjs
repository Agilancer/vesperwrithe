// bgobj batch E (round 2, all at real size against Straker, 64 px): lances in their rack, the battle tapestry, the jib hoist,
// the storm-lit arrow-slit embrasure, the iron-bound doors, the barracks bunks.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, cylTone, up, dn, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, Sk, OL, masonry, voussoirs, sword, bracket, nail, flag } from './_bgobj_kit.mjs';

// lances leaning in their rack: war heads, vamplates, striped pennons; two rails at 50 and 90 px, the butts in a slotted sill
function lanceRack() {
  const W = 184, H = 152, F = H - 1, img = new Img(W, H), N = 9, sp = 15, x0 = 24, L = 136;
  for (let i = 0; i < N; i++) { const bx = x0 + i * sp, lean = (i - 4) * 2.1, ty = F - 6 - Math.sqrt(L * L - lean * lean), tx = bx + lean, ux = lean / L, uy = -Math.sqrt(1 - ux * ux), at = (t) => [bx + ux * t, F - 6 + uy * t];
    bar(img, bx, F - 6, tx, ty, 3, Wd, 3, { grain: 1, seed: i, ext: 0 });
    if (i % 2 === 0) for (const t of [70, 78, 86, 94, 102, 110, 118]) { const [px, py] = at(t); bar(img, px, py, ...at(t + 3), 3, CP, 2.4, { ext: 0 }); }              // painted spiral bands
    const [vx, vy] = at(30), [wx, wy] = at(40); img.poly([[vx - 3.5, vy + 1], [vx + 3.5, vy + 1], [wx + 1.5, wy], [wx - 1.5, wy]], idx(I, 3)); bar(img, vx + 3, vy, wx + 1, wy, 1, I, 4.2, { ext: 0 }); bar(img, vx - 3, vy + 1, vx + 3, vy + 1, 1, I, 1, { ext: 0 });   // the vamplate
    const [hx, hy] = at(L); const nx = -uy, ny = ux; img.poly([[hx - 1.6, hy + 2], [hx + 1.6, hy + 2], [hx + 2.4, hy - 2], [hx, hy - 10], [hx - 2.4, hy - 2]], idx(S, 2.6)); bar(img, hx, hy + 1, hx, hy - 8, 1, S, 4.4, { ext: 0 }); bar(img, hx - 2, hy + 2, hx + 2, hy + 2, 1, I, 2, { ext: 0 });   // the head
    const po = [9, null, 24, 14, null, 30, 12, null, 20][i]; if (po !== null) flag(img, hx + 1.5, hy + po, 18 + (i * 5) % 9, 8, [CP, Z.shroud, G, E.glass][i % 4], 2, { stripe: i % 2 ? G : undefined, sb: 2.4, ph: i }); }
  // the sill with a slot at every butt, and two knee braces
  planks(img, 6, F - 5, 172, 6, Wd, 2, { bh: 6, seed: 2 }); for (let i = 0; i < N; i++) { const bx = x0 + i * sp; img.rect(bx - 2, F - 6, 4, 2, OL); }
  // the rack: two posts, two rails (the lances lean on them and the rails cut across in front), straps and cups
  for (const [py, wd, b] of [[F - 50, 5, 3], [F - 90, 5, 3]]) { bar(img, 6, py, 178, py, wd, Wd, b, { grain: 1, seed: py }); bar(img, 6, py + 3, 178, py + 3, 1, Wd, 1, { ext: 0 });
    for (let i = 0; i < N; i++) { const bx = x0 + i * sp + (i - 4) * 2.1 * ((F - 6 - py) / L); img.rect(Math.round(bx) - 2, py - 2, 4, 2, OL); img.px(Math.round(bx) - 2, py - 2, I[2]); img.px(Math.round(bx) + 1, py - 2, I[3]); } }
  bar(img, 8, F, 8, F - 104, 6, Wd, 2.6, { grain: 1, seed: 3 }); bar(img, 176, F, 176, F - 104, 6, Wd, 3, { grain: 1, seed: 4 });
  for (const x of [8, 176]) { img.poly([[x - 3, F - 104], [x + 3, F - 104], [x + 2, F - 107], [x - 2, F - 107]], Wd[4]); for (const y of [F - 50, F - 90]) { bar(img, x - 4, y, x + 4, y, 3, I, 3, { ext: 0 }); } rivets(img, [[x - 2, F - 91], [x + 1, F - 51]]); }
  bar(img, 8, F - 30, 22, F - 5, 3, Wd, 2.4, { grain: 1 }); bar(img, 176, F - 30, 162, F - 5, 3, Wd, 3, { grain: 1 });
  return done(img, 1);
}

// one horseman, hoof line at (x, y), facing d (1 right, -1 left), about 30 long and 26 tall: a horse with head, neck, mane, four legs and a tail,
// a rider in a helm with a plume, a couched lance with its pennon, a kite shield on the far arm. pose picks the legs.
function horseman(img, x, y, d, cl, pose = 0) {
  const t = new Img(img.w, img.h), sh = new Shape(img.w, img.h), X = (v) => x + d * v, Y = (v) => y + v, P = (...a) => a.map(([u, v]) => [X(u), Y(v)]);
  // horse (parts: 1 coat, 2 legs, 3 mane and tail)
  sh.ell(X(0), Y(-12), 8.6, 4.6, 1); sh.ell(X(-6.4), Y(-12), 3.6, 5, 1); sh.ell(X(6), Y(-12.4), 3.8, 5, 1);
  sh.poly(P([4, -16], [9, -25], [13, -23.5], [11, -13], [7, -9]), 1); sh.poly(P([9.5, -25], [14, -26], [20, -20], [19.4, -17.6], [14.5, -19.6], [11, -21]), 1);
  sh.poly(P([10.6, -25.4], [11.6, -28.6], [12.8, -25.6]), 1);                                                                        // the ear
  const legs = pose ? [[[5, -8], [9, -5], [10.5, 0]], [[3, -8], [3.5, -4], [2.5, 0]], [[-5, -8], [-9, -5], [-11.5, -1]], [[-3, -8], [-3, -4], [-3.5, 0]]]
                    : [[[5, -8], [9, -4], [12, -1]], [[2.5, -8], [6, -3], [7.5, 0]], [[-5, -8], [-9, -4], [-13, -1]], [[-3, -8], [-7, -3], [-9, 0]]];
  legs.forEach(([a, b, c], i) => { sh.line(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), 2, i % 2 ? 2 : 2); sh.line(X(b[0]), Y(b[1]), X(c[0]), Y(c[1]), 2, 2); });
  sh.curve(P([-8.4, -15], [-13, -13], [-14, -7], [-12.5, -3]), 3, 2); sh.line(X(9), Y(-25), X(5), Y(-16.5), 3, 2);                    // tail, mane
  render(t, sh, { 1: cylH(cl.horse, cl.hb ?? 2, { side: 0 }), 2: box(cl.horse, (cl.hb ?? 2) - 1, { hi: 1, lo: 1 }), 3: box(Z.hair, 2, { hi: 1, lo: 0 }) });
  // caparison over the barrel, a gold hem, the rider's leg and boot
  const cp = new Shape(img.w, img.h); cp.poly(P([-8, -15], [7, -15], [7.5, -8.5], [4, -6.6], [-1, -8], [-6, -6.6], [-8.6, -9]), 1); render(t, cp, { 1: cyl(cl.cap, 2, { hi: 1 }) });
  for (let i = -8; i < 8; i++) { const px = Math.round(X(d > 0 ? i : -i)), py = Math.round(Y(-8 + (Math.abs(i) < 2 ? 1 : 0))); if (t.a(px, py)) t.px(px, py, G[2]); }
  // the rider: legs, torso, tabard, shield, arm, helm
  const rd = new Shape(img.w, img.h); rd.line(X(0), Y(-16), X(2.6), Y(-8.5), 2, 4); rd.poly(P([-2.4, -16], [2.6, -16], [3.4, -23], [-1.8, -23.5]), 1); rd.poly(P([4, -23], [8.2, -22], [8.2, -17], [6, -14], [3.8, -17]), 2);
  rd.line(X(3), Y(-20.5), X(8.4), Y(-17.8), 2, 3); rd.ell(X(0.6), Y(-26), 2.7, 3.1, 5);
  render(t, rd, { 1: box(cl.tab, 2.4, { hi: 1 }), 2: box(cl.dev, 2.4, { hi: 1, lt: 1 }), 3: box(Z.helm, 3, { hi: 1 }), 4: box(Lt, 2, { hi: 1, lo: 0 }), 5: ball(Z.helm, 2.6) });
  t.px(Math.round(X(2.4)), Math.round(Y(-26.4)), OL); t.px(Math.round(X(1.4)), Math.round(Y(-26.4)), OL);                                    // the visor slit
  t.px(Math.round(X(0)), Math.round(Y(-29.6)), cl.dev[3]); t.px(Math.round(X(-1)), Math.round(Y(-29)), cl.dev[2]);                          // the plume
  // the lance couched forward under the arm, its head and pennon
  const lx0 = X(-10), ly0 = Y(-12.5), lx1 = X(27), ly1 = Y(-20); bar(t, lx0, ly0, lx1, ly1, 1.6, Wd, 3.2, { ext: 0 });
  t.poly([[lx1, ly1 - 1.6], [lx1 + d * 6, ly1 - 0.4], [lx1, ly1 + 1.6]], idx(S, 3)); flag(t, lx1 - d * 9 - (d < 0 ? 12 : 0), Math.round(ly1 + 3), 12, 5, cl.dev, 2.4, { ph: x });
  // a pennon streams back from the lance head, so it points the other way to the charge
  fin(t); img.blit(t, 0, 0);
}
// a tapestry of a battle: two lines of horse before a hill-castle under a storm sky, a border of bells, hung from a rod on two wall brackets
function tapestry() {
  const W = 136, H = 186, img = new Img(W, H), sc = new Img(W, H), X0 = 8, X1 = 128, Y0 = 12, Y1 = 166, I0 = 16, I1 = 120, J0 = 20, J1 = 158;
  for (let y = J0; y < J1; y++) for (let x = I0; x < I1; x++) { const v = (y - J0) / (J1 - J0); sc.px(x, y, v < 0.12 ? idx(E.cloud, 2) : v < 0.2 ? idx(E.cloud, 1) : v < 0.32 ? idx(E.sky, 3.2) : v < 0.4 ? idx(E.sky, 4.4) : idx(E.grass, 2.4 + (v > 0.84 ? 0.8 : 0))); }
  const hills = (b, amp, seed, R, t) => { for (let x = I0; x < I1; x++) { const hy = Math.round(b + Math.sin(x / 22 + seed) * amp + Math.sin(x / 9 + seed * 3) * 1); for (let y = hy; y < J1; y++) sc.px(x, y, idx(R, t + (y === hy ? 0.8 : 0))); } };
  hills(62, 5, 1, E.grass, 1.6);
  // the hill-castle on the right: curtain wall, two towers with red cones, a flag with the bell
  const cs = new Shape(W, H); cs.rect(78, 46, 12, 22, 1); cs.rect(100, 50, 12, 18, 1); cs.rect(88, 56, 14, 12, 1); cs.poly([[76, 46], [92, 46], [84, 36]], 2); cs.poly([[98, 50], [114, 50], [106, 40]], 2);
  render(sc, cs, { 1: box(St, 2.6), 2: box(CP, 2) }); for (const [x, y] of [[83, 52], [105, 56]]) { sc.rect(x, y, 2, 5, OL); } bar(sc, 84, 36, 84, 28, 1, Wd, 3, { ext: 0 }); cloth(sc, 85, 28, 10, 5, G, 2, { shape: swallow, fold: 4 });
  hills(74, 4, 2, E.grass, 2.2);
  for (let y = 86; y < J1; y++) for (let x = I0; x < I1; x++) if (sc.a(x, y)) sc.px(x, y, idx(E.earth, y > 128 ? 3 : 2.4));
  const red = { horse: Lt, hb: 2.2, cap: CP, tab: CP, dev: G }, blue = { horse: HP.steel, hb: 2.2, cap: E.glass, tab: E.glass, dev: Z.shroud }, blk = { horse: Z.hair, hb: 1.6, cap: E.glass, tab: Z.hose, dev: G };
  horseman(sc, 36, 104, 1, { ...red, horse: Z.dirt }, 0); horseman(sc, 64, 106, 1, red, 1); horseman(sc, 96, 105, -1, blue, 1); horseman(sc, 114, 104, -1, blk, 0);
  horseman(sc, 28, 136, 1, red, 1); horseman(sc, 54, 140, 1, { ...red, horse: Z.dirt }, 0); horseman(sc, 84, 139, -1, blue, 0); horseman(sc, 108, 142, -1, blk, 1);
  // weave: the folds of the hanging cloth run down it in three tones
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { if (!sc.a(x, y)) continue; const xx = x + Math.round(Math.sin(y / 30) * 1.2), ph = (((xx % 30) + 30) % 30) / 30; let c = sc.get(x, y); if (ph < 0.18) c = dn(c, 1); else if (ph > 0.8) c = up(c, 1); img.px(x, y, c); }
  // the border: oxblood with a run of small gold bells, fringed
  const mini = ['..x..', '.xXx.', '.xxx.', 'xxxxX', '..x..'];
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { const d = Math.min(x - X0, X1 - 1 - x, y - Y0, Y1 - 1 - y); if (d < 8) { const ph = (((x - X0) % 20) + 20) % 20 / 20; let c = idx(CP, d < 1 || d > 6 ? 1 : 2.4); if (d === 1 || d === 6) c = idx(G, 1.6); if (ph < 0.2) c = dn(c, 1); else if (ph > 0.8) c = up(c, 1); img.px(x, y, c); } }
  for (let x = X0 + 6; x < X1 - 8; x += 12) for (const yy of [Y0 + 1, Y1 - 6]) mini.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] !== '.') img.px(x + i, yy + j, idx(G, 2.2 + (r[i] === 'X' ? 1 : 0))); });
  for (let y = Y0 + 8; y < Y1 - 8; y += 12) for (const xx of [X0 + 1, X1 - 6]) mini.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] !== '.') img.px(xx + i, y + j, idx(G, 2.2 + (r[i] === 'X' ? 1 : 0))); });
  for (let x = X0; x < X1; x += 3) { const l = 4 + Math.round(hash(x, 1, 9) * 3); for (let j = 0; j < l; j++) img.px(x, Y1 + j, idx(G, j < 2 ? 2.4 : 1.6)); }
  // the rod through the top hem, ends on two iron wall brackets
  for (let x = X0 + 2; x < X1 - 2; x += 14) bar(img, x, 8, x, Y0 + 4, 3, Lt, 2, { ext: 0 });
  bar(img, 6, 8, 130, 8, 4, Wd, 3, { grain: 1, ext: 1 }); sphere(img, 5, 8, 3, G, 2.6); sphere(img, 131, 8, 3, G, 2.6);
  bracket(img, 3, 12, 1); bracket(img, 133, 12, -1);
  return done(img, 1);
}
// ---- STOPGAP originals (to be rebuilt): jibhoist, slittower, irondoor, bunkwall
// a jib hoist on its mast: the boom, the pulleys, the hand-winch, a breastplate hung from the hook
function jibHoist() {
  const W = 230, H = 340, img = new Img(W, H);
  bricks(img, 24, 316, 118, 340, St, 2, { bw: 24, bh: 12, seed: 5 }); bar(img, 20, 316, 122, 316, 5, St, 4, { ext: 0 });
  bar(img, 70, 316, 70, 16, 20, Wd, 2, { grain: 1, seed: 6, rings: 37 }); for (const y of [60, 160, 260]) { bar(img, 58, y, 82, y, 5, I, 3, { ext: 0 }); rivets(img, [[62, y - 1], [78, y - 1]]); }
  bar(img, 66, 30, 214, 30, 12, Wd, 3, { grain: 1, seed: 7 }); bar(img, 70, 140, 176, 34, 8, Wd, 2, { grain: 1 }); bar(img, 66, 24, 214, 24, 3, I, 3, { ext: 0 }); rivets(img, [[90, 26], [140, 26], [190, 26]]);
  wheel(img, 206, 40, 11, I, 3, { n: 6, rim: 3, sp: 1, hub: 3 }); bar(img, 206, 26, 206, 52, 3, I, 2, { ext: 0 }); wheel(img, 100, 46, 8, I, 3, { n: 6, rim: 2, sp: 1, hub: 3, ph: 1 });
  const wx = 108, wy = 210; wheel(img, wx, wy, 20, Wd, 2, { n: 6, hub: 6, sp: 3 }); bar(img, wx, wy, wx + 20, wy - 18, 4, I, 3); sphere(img, wx + 20, wy - 18, 4, I, 3); bar(img, 82, wy - 10, 92, wy - 10, 6, Wd, 2, { ext: 0 });
  chainS(img, 100, 50, 92, wy - 22, I, 0); chainV(img, 206, 52, 150); ring(img, 206, 160, 4, 8, I, 3.6); bar(img, 206, 168, 206, 176, 4, I, 3, { ext: 0 });
  // the breastplate on its hook
  const sh = new Shape(W, H); sh.poly([[182, 182], [196, 178], [206, 188], [216, 178], [230, 182], [232, 208], [226, 236], [220, 252], [192, 252], [186, 236], [180, 208]].map(([x, y]) => [x - 0, y]), 1);
  for (let y = 182; y < 255; y++) for (let x = 176; x < 232; x++) { }
  render(img, sh, { 1: { R: S, b: 1.2, mode: 'cyl', tone: (x, y) => (y === 226 || y === 238 ? -1 : 0) } }); for (let y = 190; y < 224; y++) { img.px(206, y, S[0]); } for (let x = 188; x < 226; x++) { if (img.a(x, 252)) img.px(x, 252, S[3]); } bellG(img, 206, 196, G, 3); rivets(img, [[190, 214], [224, 214], [188, 232], [226, 232]], I);
  bar(img, 184, 182, 206, 176, 2, Lt, 2, { ext: 0 }); bar(img, 228, 182, 206, 176, 2, Lt, 2, { ext: 0 });
  return done(img, 1);
}
// a storm-lit arrow-slit tower: splayed embrasure, lightning in the slit, the corbelled parapet above
function slitTower() {
  const W = 176, H = 352, img = new Img(W, H), cx = 88;
  fillIn(img, (x, y) => y > 52 && x > 14 && x < W - 14 || (y > 322 && x > 6 && x < W - 6), (x, y) => { const k = Math.floor(y / 16), off = (k % 2) * 17; return idx(St, 2.4 + (y % 16 === 0 ? 1 : y % 16 === 15 || (x + off) % 34 === 33 ? -1.4 : 0) + (hash(Math.floor((x + off) / 34), k, 5) > 0.85 ? 0.6 : 0) + (x > W - 40 ? 0.4 : 0)); });
  for (let y = 322; y < H; y++) for (let x = 6; x < W - 6; x++) if (y > 330 && (x + y) % 11 < 0) img.px(x, y, St[1]);
  for (let y = 30; y < 54; y++) for (let x = 6; x < W - 6; x++) img.px(x, y, idx(St, 3 + (y === 30 ? 1.2 : y > 50 ? -1.4 : 0) + ((x % 18) < 1 ? -1 : 0))); for (let x = 12; x < W - 10; x += 20) { for (let y = 8; y < 32; y++) for (let i = 0; i < 12; i++) img.px(x + i, y, idx(St, 3 + (y === 8 ? 1.2 : 0) + (i === 11 ? 0.6 : i === 0 ? -1 : 0))); }
  for (let x = 12; x < W - 10; x += 20) for (let y = 38; y < 54; y++) for (let i = 4; i < 16; i++) if ((i + y) % 3 === 0 && false) img.px(x + i, y, St[1]);
  // splay
  const slit = (x, y) => y > 94 && y < 270 && Math.abs(x + 0.5 - cx) < 4; const splay = (x, y) => y > 90 && y < 274 && Math.abs(x + 0.5 - cx) < 6 + (Math.abs(y - 182) < 80 ? 0 : 0);
  for (let y = 88; y < 276; y++) { const hw = 9 + Math.round(Math.abs(y - 182) * 0.0), shade = (y - 88) / 188; for (let x = cx - 10; x <= cx + 10; x++) { const d = Math.abs(x + 0.5 - cx); if (d < 10) img.px(x, y, idx(St, d < 5 ? 0.6 : d < 8 ? 1.2 : 1.6) + 0); } }
  for (let y = 88; y < 276; y++) for (let x = cx - 5; x < cx + 5; x++) { const d = x + 0.5 - cx, vy = (y - 88) / 188; img.px(x, y, idx(GL, 3.2 + (d > 1 ? 0.8 : 0) - (Math.abs(d) > 3 ? 0.8 : 0) + (vy < 0.2 || vy > 0.9 ? -0.6 : 0))); }
  for (let y = 108; y < 258; y++) { img.px(cx - 1, y, GL[4]); } for (const [y0, y1, dx] of [[96, 140, 3], [150, 210, -2], [220, 262, 2]]) for (let y = y0; y < y1; y++) img.px(cx + dx, y, GL[4]);
  bar(img, cx - 14, 182, cx + 14, 182, 3, I, 2, { ext: 0 }); bar(img, cx - 14, 160, cx + 14, 160, 2, I, 2, { ext: 0 });
  for (let y = 88; y < 276; y++) { img.px(cx - 11, y, St[0]); img.px(cx + 10, y, St[4]); } for (let x = cx - 12; x < cx + 12; x++) { img.px(x, 87, St[4]); img.px(x, 276, St[1]); }
  glow(img, cx, 182, 50, 120, 2);
  for (const y of [12, 58]) for (let x = 6; x < W - 6; x += 20) { }
  return done(img, 1);
}
// the iron-bound double door of the arms hall, shut: oak leaves, scrolled hinge straps, studs, bell-boss ring pulls
function ironDoor() {
  const W = 270, H = 330, cx = 135, img = new Img(W, H), sy = 150;
  const outer = roundIn(cx, sy, 118), inner = roundIn(cx, sy, 88);
  fillIn(img, (x, y) => outer(x, y) && y < H - 12 || (y >= sy && x > cx - 118 && x < cx + 118 && y < H - 12), (x, y) => { const k = Math.floor(y / 15); return idx(St, 3 + (y % 15 === 0 ? 1 : y % 15 === 14 || (x + (k % 2) * 15) % 30 === 29 ? -1.4 : 0) + (hash(Math.floor((x + (k % 2) * 15) / 30), k, 5) > 0.86 ? 0.6 : 0)); });
  for (let a = Math.PI; a <= Math.PI * 2; a += 0.011) { if (Math.round(a * 57.3) % 11 === 0) for (let r = 88; r < 118; r++) img.px(Math.round(cx + Math.cos(a) * r), Math.round(sy + Math.sin(a) * r), idx(St, 1.4)); img.px(Math.round(cx + Math.cos(a) * 88.5), Math.round(sy + Math.sin(a) * 88.5), St[0]); img.px(Math.round(cx + Math.cos(a) * 116.5), Math.round(sy + Math.sin(a) * 116.5), St[4]); }
  fillIn(img, (x, y) => inner(x, y) && y < H - 12, (x, y) => { const lane = (x - (cx - 88)) % 22, u = x < cx ? 0 : 1; let t = 2 + (lane === 0 ? 0.8 : lane === 21 ? -1.4 : 0) + (hash(Math.floor((x - cx + 88) / 22), Math.floor(y / 17), 3) > 0.88 ? -0.6 : 0) + (hash(Math.floor((x - cx + 88) / 22), 0, 7) > 0.6 ? 0.5 : 0); if (Math.abs(x + 0.5 - cx) < 1.5) t = 0.2; return idx(Wd, t); });
  for (const y of [96, 168, 250]) for (const s of [-1, 1]) { const xa = cx + s * 2, xb = cx + s * 86; bar(img, xa, y, xb, y, 11, I, 2.6, { ext: 0 }); const ex = xb - s * 6; for (const j of [-1, 1]) bar(img, xb - s * 2, y, ex - s * 4, y + j * 14, 4, I, 3, { ext: 0 }); rivets(img, Array.from({ length: 6 }, (_, k) => [cx + s * (10 + k * 14), y - 1])); }
  for (let y = 104; y < H - 24; y += 22) for (const s of [-1, 1]) for (const x of [cx + s * 22, cx + s * 54]) if (Math.abs(y - 168) > 10 && Math.abs(y - 250) > 10 && Math.abs(y - 96) > 10 && inner(x, y)) rivets(img, [[x, y]]);
  for (const s of [-1, 1]) { const x = cx + s * 14; sphere(img, x, 200, 7, I, 3); ring(img, x, 210, 6, 9, I, 3.6, { a0: -0.2, a1: 3.4 }); bellG(img, x - 0, 196, G, 2); }
  bar(img, cx - 86, 222, cx + 86, 222, 8, Wd, 2, { grain: 1 }); bar(img, cx - 88, 222, cx - 80, 222, 12, I, 3, { ext: 0 }); bar(img, cx + 80, 222, cx + 88, 222, 12, I, 3, { ext: 0 });
  bar(img, cx - 126, H - 12, cx + 126, H - 12, 12, St, 4, { ext: 0 }); bar(img, cx - 108, H - 4, cx + 108, H - 4, 8, St, 3, { ext: 0 });
  bigBell(img, cx, 24, 28, G, 3);
  return done(img, 1);
}
// the barracks bunks: two stacks of three, straw pallets and red blankets, a ladder between, gear on the posts
function bunks() {
  const W = 350, H = 270, img = new Img(W, H);
  const stack = (x0, seed) => { const x1 = x0 + 140; for (const px of [x0, x1]) bar(img, px, 262, px, 22, 9, Wd, 2.4, { grain: 1, seed: px + seed });
    [74, 142, 210].forEach((y, k) => { const straw = Rg, bl = [CP, Z.shroud, E.glass][(k + seed) % 3];
      bar(img, x0 - 4, y, x1 + 4, y, 8, Wd, 3, { grain: 1, seed: k }); for (let x = x0 + 8; x < x1 - 6; x++) { const t = Math.round(Math.sin((x - x0) / 14 + k) * 1.4); for (let j = 0; j < 9; j++) { const c = j === 0 ? Rg[3] : j > 6 ? Rg[1] : Rg[2] + 0; img.px(x, y - 12 + j + t, j === 0 ? idx(straw, 3) : idx(straw, 2 + (hash(x >> 2, j, k) > 0.8 ? 0.6 : 0) - (j > 6 ? 1 : 0))); } }
      cloth(img, x0 + 36, y - 20, 86, 12, bl, 2, { fold: 8, seed: k + seed, shape: (i, j, w, h) => !(j > h - 3 && i < 3) }); for (let x = x0 + 36; x < x0 + 122; x++) img.px(x, y - 20, idx(bl, 3)); bar(img, x0 + 10, y - 17, x0 + 32, y - 17, 8, Bn, 2.6, { ext: 0 });
      bar(img, x0, y + 4, x1, y + 4, 3, Wd, 1, { ext: 0 }); });
    bar(img, x0 - 6, 22, x1 + 6, 22, 7, Wd, 3, { grain: 1 }); for (const px of [x0, x1]) { bar(img, px - 6, 258, px + 6, 258, 3, I, 3, { ext: 0 }); } };
  stack(6, 0); stack(204, 1);
  bar(img, 164, 268, 170, 40, 5, Wd, 2, { grain: 1 }); bar(img, 190, 268, 196, 40, 5, Wd, 3, { grain: 1 }); for (let y = 60; y < 262; y += 22) bar(img, 166 + (262 - y) * 0.03, y, 194 + (262 - y) * 0.03 - 4, y, 4, Wd, 3, { ext: 0 });
  // gear: a helm on the post, boots hung by their straps, a sack, a footlocker
  const hs = new Shape(W, H); hs.ell(152, 56, 9, 9, 1); hs.rect(143, 56, 18, 8, 1); render(img, hs, { 1: ball(Hm, 2.6) }); img.rect(146, 56, 12, 2, OL); bar(img, 152, 44, 152, 40, 3, I, 3, { ext: 0 });
  for (const x of [212, 222]) { bar(img, x, 120, x, 150, 5, Lt, 2.6, { ext: 0 }); bar(img, x - 2, 150, x + 5, 152, 6, Lt, 2, { ext: 0 }); } cord(img, 214, 116, 224, 116, Rg, 2);
  planks(img, 60, 234, 60, 28, Wd, 2, { bh: 7, seed: 3 }); bar(img, 58, 234, 122, 234, 4, Wd, 4, { grain: 1 }); for (const x of [64, 116]) bar(img, x, 234, x, 262, 4, I, 2.6, { ext: 0 }); rivets(img, [[92, 244]]); bar(img, 88, 246, 96, 246, 4, I, 3, { ext: 0 });
  const sk = new Shape(W, H); sk.ell(300, 248, 16, 14, 1); sk.rect(296, 232, 8, 5, 1); render(img, sk, { 1: ball(Rg, 2.6) }); bar(img, 296, 236, 306, 236, 3, Lt, 2, { ext: 0 });
  return done(img, 1);
}
export const E_ = [
  { k: 'lancerack', title: 'Lances with pennons in their trestle', paint: lanceRack },
  { k: 'battletapestry', title: 'Tapestry of a battle', paint: tapestry },
  { k: 'jibhoist', title: 'Jib hoist with a breastplate on the hook', paint: jibHoist },
  { k: 'slittower', title: 'Storm-lit arrow-slit tower', paint: slitTower },
  { k: 'irondoor', title: 'Iron-bound double door, shut', paint: ironDoor },
  { k: 'bunkwall', title: 'Barracks bunk wall', paint: bunks },
];
