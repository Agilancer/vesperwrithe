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
export const E_ = [
  { k: 'lancerack', title: 'Lances with pennons in their rack', paint: lanceRack },
  { k: 'battletapestry', title: 'Tapestry of a battle', paint: tapestry },
];
