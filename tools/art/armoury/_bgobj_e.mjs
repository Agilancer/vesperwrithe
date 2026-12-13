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
  t.poly([[lx1, ly1 - 1.6], [lx1 + d * 6, ly1 - 0.4], [lx1, ly1 + 1.6]], idx(S, 3)); flag(t, lx1 - d * 3 - (d < 0 ? 8 : 0), Math.round(ly1 + 2), 8, 4, cl.dev, 2.4, { ph: x });
  // a pennon streams back from the lance head, so it points the other way to the charge
  fin(t); img.blit(t, 0, 0);
}
// a tapestry of a battle: two lines of horse before a hill-castle under a storm sky, a border of bells, hung from a rod on two wall brackets
function tapestry() {
  const W = 136, H = 186, img = new Img(W, H), sc = new Img(W, H), X0 = 8, X1 = 128, Y0 = 12, Y1 = 166, I0 = 16, I1 = 120, J0 = 20, J1 = 158;
  for (let y = J0; y < J1; y++) for (let x = I0; x < I1; x++) { const v = (y - J0) / (J1 - J0); sc.px(x, y, v < 0.12 ? idx(E.cloud, 3) : v < 0.2 ? idx(E.cloud, 2.2) : v < 0.32 ? idx(E.sky, 4.4) : v < 0.4 ? idx(E.sky, 5.6) : idx(E.grass, 3 + (v > 0.84 ? 0.4 : 0))); }
  const hills = (b, amp, seed, R, t) => { for (let x = I0; x < I1; x++) { const hy = Math.round(b + Math.sin(x / 22 + seed) * amp + Math.sin(x / 9 + seed * 3) * 1); for (let y = hy; y < J1; y++) sc.px(x, y, idx(R, t + (y === hy ? 0.8 : 0))); } };
  hills(62, 5, 1, E.grass, 2.2);
  // the hill-castle on the right: curtain wall, two towers with red cones, a flag with the bell
  const cs = new Shape(W, H); cs.rect(78, 46, 12, 22, 1); cs.rect(100, 50, 12, 18, 1); cs.rect(88, 56, 14, 12, 1); cs.poly([[76, 46], [92, 46], [84, 36]], 2); cs.poly([[98, 50], [114, 50], [106, 40]], 2);
  render(sc, cs, { 1: box(St, 2.6), 2: box(CP, 2) }); for (const [x, y] of [[83, 52], [105, 56]]) { sc.rect(x, y, 2, 5, OL); } bar(sc, 84, 36, 84, 28, 1, Wd, 3, { ext: 0 }); cloth(sc, 85, 28, 10, 5, G, 2, { shape: swallow, fold: 4 });
  hills(74, 4, 2, E.grass, 3);
  for (let y = 86; y < J1; y++) for (let x = I0; x < I1; x++) if (sc.a(x, y)) sc.px(x, y, idx(E.earth, y > 128 ? 4.2 : 3.6));
  const red = { horse: Lt, hb: 3, cap: CP, tab: CP, dev: G }, blue = { horse: HP.steel, hb: 2.6, cap: E.glass, tab: E.glass, dev: Z.shroud }, blk = { horse: Z.hair, hb: 2.2, cap: E.glass, tab: Z.hose, dev: G };
  horseman(sc, 36, 103, 1, { ...red, horse: Z.dirt }, 0); horseman(sc, 66, 105, 1, red, 1); horseman(sc, 100, 104, -1, blue, 1);
  horseman(sc, 28, 138, 1, red, 1); horseman(sc, 80, 140, -1, blue, 0); horseman(sc, 108, 142, -1, blk, 1);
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
  return done(img, 0);
}
// a jib hoist on its mast: 200 tall, the jib 85 long, sheaves, a hand-winch low on the mast, a breastplate on the hook above head height
function jibHoist() {
  const W = 138, H = 200, F = H - 1, mx = 40, img = new Img(W, H), jy = 26;
  bricks(img, 12, F - 15, 70, H, St, 2, { bw: 20, bh: 8, seed: 5, mortar: 1.5 }); bar(img, 10, F - 15, 72, F - 15, 3, St, 4, { ext: 0 });
  bar(img, mx, F - 15, mx, 8, 10, Wd, 2, { grain: 1, seed: 6, rings: 31 }); for (const y of [56, 108, 156]) { bar(img, mx - 7, y, mx + 7, y, 3, I, 3, { ext: 0 }); rivets(img, [[mx - 4, y - 1], [mx + 3, y - 1]]); }
  bar(img, mx - 3, jy, mx + 85, jy, 7, Wd, 3, { grain: 1, seed: 7 }); bar(img, mx, jy - 3, mx + 84, jy - 3, 2, I, 3, { ext: 0 }); rivets(img, [[mx + 18, jy - 3], [mx + 46, jy - 3], [mx + 74, jy - 3]]);
  bar(img, mx, 92, mx + 74, jy + 4, 5, Wd, 2, { grain: 1 }); bar(img, mx + 2, 40, mx + 22, jy + 3, 4, Wd, 2);
  // the sheaves: one hung under the jib tip, one at the masthead, the chain run along the jib between them
  const tx = mx + 82; bar(img, tx, jy + 2, tx, jy + 8, 3, I, 3, { ext: 0 }); wheel(img, tx, jy + 9, 5, I, 3, { n: 6, rim: 2, sp: 1, hub: 2 }); wheel(img, mx + 6, jy + 4, 4, I, 3, { n: 6, rim: 2, sp: 1, hub: 2, ph: 1 });
  chainS(img, mx + 8, jy - 6, tx - 2, jy - 6, I, 0);
  // the hand-winch: a drum on a frame bolted to the mast, a crank wheel, a pawl; the chain comes down the mast to it
  const wy = 150; bar(img, mx + 4, wy - 7, mx + 24, wy - 7, 3, Wd, 2, { ext: 0 }); bar(img, mx + 4, wy + 7, mx + 24, wy + 7, 3, Wd, 2, { ext: 0 }); bar(img, mx + 18, wy - 7, mx + 18, wy + 7, 3, Wd, 3, { ext: 0 });
  const dr = new Shape(W, H); dr.rect(mx + 6, wy - 5, 12, 10, 1); render(img, dr, { 1: cylH(Wd, 2.4) }); for (let x = mx + 8; x < mx + 17; x += 3) bar(img, x, wy - 5, x, wy + 4, 1, I, 2, { ext: 0 });
  wheel(img, mx + 24, wy, 10, Wd, 2, { n: 6, hub: 3, sp: 2 }); bar(img, mx + 24, wy, mx + 31, wy - 9, 2, I, 3, { ext: 0 }); sphere(img, mx + 31, wy - 9, 2, I, 3); img.poly([[mx + 8, wy - 8], [mx + 12, wy - 8], [mx + 10, wy - 5]], I[3]);
  chainS(img, mx + 5, jy + 6, mx + 10, wy - 6, I, 0);
  // the load chain from the tip sheave down to the hook, and the breastplate on it
  chainV(img, tx, jy + 14, 90); ring(img, tx, 94, 2.5, 4.6, I, 3.6);
  const bp = new Shape(W, H), bx = tx, by = 100; bp.poly([[bx - 14, by + 3], [bx - 6, by], [bx - 4, by + 4], [bx, by + 6], [bx + 4, by + 4], [bx + 6, by], [bx + 14, by + 3], [bx + 15, by + 13], [bx + 12, by + 20], [bx + 9, by + 27], [bx - 9, by + 27], [bx - 12, by + 20], [bx - 15, by + 13]], 1);
  render(img, bp, { 1: { R: S, b: 1.6, mode: 'cyl', tone: (x, y) => (y === by + 19 || y === by + 23 ? -1 : 0) } }); bar(img, bx, by + 7, bx, by + 24, 1, S, 0.6, { ext: 0 }); for (let x = bx - 8; x < bx + 9; x++) if (img.a(x, by + 27)) img.px(x, by + 27, S[3]);
  for (const sx of [-1, 1]) { img.rect(bx + sx * 9 - (sx < 0 ? 1 : 0), by + 3, 2, 4, OL); } bellG(img, bx - 4, by + 9, G, 3); rivets(img, [[bx - 11, by + 12], [bx + 11, by + 12]], I);
  bar(img, bx - 11, by + 2, bx, 96, 1.4, Lt, 2, { ext: 0 }); bar(img, bx + 11, by + 2, bx, 96, 1.4, Lt, 2, { ext: 0 });
  return done(img, 1);
}
// an arrow-slit embrasure in the thickness of the hall wall: lintel, splayed reveals, a sill slab, lightning in the slit
function slitTower() {
  const W = 132, H = 120, F = H - 1, cx = 66, img = new Img(W, H), L = 20, ot = 20, ob = 79, it = 28, ib = 74, sw = 3;
  masonry(img, 0, 0, W, H, 2.4, { seed: 8 }); bar(img, 0, 0, W, 0, 1, St, 5, { ext: 0 });
  img.rect(0, F - 7, W, 8, idx(St, 3)); for (let x = 0; x < W; x++) { img.px(x, F - 7, St[5]); img.px(x, F, St[2]); if (x % 22 === 21) { for (let y = F - 6; y < F; y++) img.px(x, y, St[2]); } }     // the plinth course
  // the splayed reveals, one-point: the left one catches the light, the soffit and the right one do not, the sill slab is the brightest
  const tone = (R, t) => idx(R, t);
  img.poly([[cx - L, ot], [cx - sw, it], [cx - sw, ib], [cx - L, ob]], (x, y) => tone(St, 3.4 + (x < cx - L + 3 ? -0.6 : 0)));
  img.poly([[cx + L, ot], [cx + sw, it], [cx + sw, ib], [cx + L, ob]], (x, y) => tone(St, 1.2 + (x > cx + L - 3 ? 0.4 : 0)));
  img.poly([[cx - L, ot], [cx + L, ot], [cx + sw, it], [cx - sw, it]], (x, y) => tone(St, 0.8));
  img.poly([[cx - L, ob], [cx + L, ob], [cx + sw, ib], [cx - sw, ib]], (x, y) => tone(St, 4 + (y > ob - 3 ? 0.6 : 0)));
  for (let k = 1; k < 5; k++) { const f = k / 5; img.line(cx - L + (L - sw) * f, ot + (it - ot) * f, cx - L + (L - sw) * f, ob + (ib - ob) * f, idx(St, 2.6)); }      // courses seen foreshortened, vertical here
  // the slit: lightning-lit sky, an iron cross bar and a flaw of lightning
  for (let y = it; y < ib; y++) for (let x = cx - sw; x < cx + sw; x++) { const d = x + 0.5 - cx; img.px(x, y, idx(GL, 3.2 + (d > 0 ? 0.8 : 0) + (y < it + 4 || y > ib - 4 ? -0.8 : 0))); }
  for (const [y0, y1, dx] of [[it + 2, it + 14, 1], [it + 14, it + 26, -1], [it + 26, ib - 4, 1]]) for (let y = y0; y < y1; y++) img.px(cx + dx - (dx > 0 ? 0 : 1), y, GL[5]);
  bar(img, cx - sw - 1, 52, cx + sw + 1, 52, 2, I, 2, { ext: 0 });
  // the lintel and the sill: one course each, the lit top edge on the sill
  for (let y = ot - 8; y < ot; y++) for (let x = cx - L - 8; x < cx + L + 8; x++) img.px(x, y, idx(St, 3.6 + (y === ot - 8 ? 1 : y === ot - 1 ? -1.6 : 0) + (x > cx + L + 4 ? 0.4 : 0) + (x === cx - L - 8 ? -1 : 0)));
  for (let y = ob; y < ob + 6; y++) for (let x = cx - L - 6; x < cx + L + 6; x++) img.px(x, y, idx(St, 4.2 + (y === ob ? 1.2 : y === ob + 5 ? -1.8 : 0) + (x > cx + L + 2 ? 0.4 : 0)));
  glow(img, cx, 52, 24, 34, 1);
  return done(img, 1);
}
// the iron-bound double door of the arms hall, shut: oak leaves, hinge straps, studs, a drop bar, bell-boss ring pulls; 115 x 178 against a 72 px doorway
function ironDoor() {
  const W = 114, H = 178, F = H - 1, cx = 57, ys = F - 62, hw = 34, img = new Img(W, H), op = roundIn(cx, ys, hw), ou = roundIn(cx, ys, hw + 14);
  masonry(img, 0, 0, W, H, 2.5, { seed: 6 });
  voussoirs(img, ou, op, cx, ys, 11, 3.2, { x0: 0, x1: W });
  for (let x = cx - 3; x < cx + 3; x++) for (let y = ys - hw - 14; y < ys - hw; y++) img.px(x, y, idx(St, 4 + (x === cx + 2 ? 0.6 : 0) - (y === ys - hw - 1 ? 1 : 0)));          // the keystone
  fillIn(img, (x, y) => op(x, y) && y < F - 3, (x, y) => { const lane = (x - (cx - hw)) % 7, u = x < cx ? 0 : 1; let t = 2 + (lane === 0 ? 0.8 : lane === 6 ? -1.4 : 0) + (hash(Math.floor((x - cx + hw) / 7), Math.floor(y / 11), 3) > 0.86 ? -0.6 : 0) + (hash(Math.floor((x - cx + hw) / 7), 0, 7) > 0.6 ? 0.5 : 0); if (Math.abs(x + 0.5 - cx) < 1) t = 0.2; return idx(Wd, t); });
  // hinge straps with forked ends, three of them, and studs between
  for (const y of [ys - 18, ys + 6, ys + 36]) for (const s of [-1, 1]) { const xb = cx + s * (hw - 2); bar(img, cx + s * 1, y, xb, y, 4, I, 2.6, { ext: 0 }); for (const j of [-1, 1]) bar(img, xb - s * 1, y, xb - s * 6, y + j * 5, 2, I, 3, { ext: 0 }); rivets(img, Array.from({ length: 4 }, (_, k) => [cx + s * (7 + k * 8), y - 1])); }
  for (let y = ys - 8; y < F - 8; y += 12) for (const s of [-1, 1]) for (const x of [cx + s * 14, cx + s * 26]) if (op(x, y) && Math.abs(y - (ys + 6)) > 6 && Math.abs(y - (ys + 36)) > 6) img.px(x, y, I[4]);
  for (const s of [-1, 1]) { const x = cx + s * 9; sphere(img, x, F - 44, 3.4, I, 3); ring(img, x, F - 38, 3, 4.6, I, 3.6, { a0: -0.2, a1: 3.4 }); }
  bar(img, cx - hw + 2, F - 28, cx + hw - 2, F - 28, 4, Wd, 2.4, { grain: 1 }); for (const s of [-1, 1]) { bar(img, cx + s * (hw - 1), F - 33, cx + s * (hw - 1), F - 23, 4, I, 3, { ext: 0 }); rivet(img, cx + s * (hw - 1), F - 31); }
  img.rect(cx - hw - 8, F - 2, 2 * hw + 16, 3, idx(St, 4)); bar(img, cx - hw - 8, F - 2, cx + hw + 8, F - 2, 1, St, 5.4, { ext: 0 });
  bigBell(img, cx, 10, 24, G, 3);
  return done(img, 1);
}
// the barracks bunks at real size: two stacks of three tiers (pitch 38, a bed 72 long), a ladder between, a footlocker and a sack, gear on the posts
function bunks() {
  const W = 236, H = 140, F = H - 1, img = new Img(W, H), tiers = [20, 58, 96], top = 126;
  const stack = (x0, seed) => { const x1 = x0 + 76;
    tiers.forEach((h, k) => { const bl = [CP, Z.shroud, E.glass][(k + seed) % 3];
      bar(img, x0 + 2, F - h + 6, x1 - 2, F - h + 6, 5, Wd, 2.6, { grain: 1, seed: k + seed });                                   // the side board
      for (let x = x0 + 4; x < x1 - 3; x++) { const t = Math.round(Math.sin((x - x0) / 12 + k) * 0.8); for (let j = 0; j < 4; j++) img.px(x, F - h + 1 + j + t, idx(Rg, j === 0 ? 3.2 : 2 + (hash(x >> 2, j, k) > 0.8 ? 0.6 : 0) - (j > 2 ? 1 : 0))); }   // the straw pallet
      img.rect(x0 + 6, F - h - 4, 13, 5, idx(Rg, 2.6)); img.rect(x0 + 6, F - h - 4, 13, 1, idx(Rg, 3.6)); img.rect(x0 + 18, F - h - 3, 1, 4, idx(Rg, 1.6));      // the bolster
      cloth(img, x0 + 24, F - h - 3, 46, 8, bl, 2, { fold: 7, seed: k + seed, shape: (i, j, w, hh) => !(j > hh - 2 && i < 2) }); for (let x = x0 + 24; x < x0 + 70; x++) img.px(x, F - h - 3, idx(bl, 3)); });
    for (const px of [x0, x1]) { bar(img, px, F, px, F - top, 5, Wd, 2.4, { grain: 1, seed: px + seed }); bar(img, px, F - top, px, F - top - 2, 6, Wd, 3.4, { ext: 0 }); }
    bar(img, x0 - 2, F - top + 2, x1 + 2, F - top + 2, 4, Wd, 3, { grain: 1 }); for (const px of [x0, x1]) for (const y of [F - 60]) { bar(img, px - 3, y, px + 3, y, 2, I, 3, { ext: 0 }); } };
  stack(30, 0); stack(130, 1);
  // the ladder between the stacks: hooked over the tie beam by two iron hooks
  const lx = 118; bar(img, lx - 6, F, lx - 6, F - 122, 3, Wd, 2.4, { grain: 1 }); bar(img, lx + 6, F, lx + 6, F - 122, 3, Wd, 3, { grain: 1 }); for (let y = F - 10; y > F - 118; y -= 12) bar(img, lx - 6, y, lx + 6, y, 2, Wd, 3.4, { ext: 0 });
  bar(img, 28, F - top + 2, 210, F - top + 2, 4, Wd, 3, { grain: 1 }); for (const x of [lx - 6, lx + 6]) { bar(img, x, F - top - 1, x, F - top + 5, 2, I, 3, { ext: 0 }); bar(img, x - 1, F - top - 1, x + 1, F - top - 1, 1, I, 3, { ext: 0 }); }
  // gear: a helm on the tie beam, boots hung by their straps, the footlocker at the end, a sack by the right post
  const hs = new Shape(W, H); hs.ell(54, F - top - 6, 5.5, 5.5, 1); hs.rect(48, F - top - 6, 12, 4, 1); render(img, hs, { 1: ball(Hm, 2.6) }); img.rect(49, F - top - 6, 10, 1, OL);
  nail(img, 210, F - 62, I); for (const x of [208, 213]) { bar(img, x, F - 60, x, F - 51, 3, Lt, 2.6, { ext: 0 }); bar(img, x - 1, F - 51, x + 3, F - 50, 3, Lt, 2, { ext: 0 }); } cord(img, 208, F - 61, 213, F - 61, Rg, 2);
  planks(img, 2, F - 16, 24, 16, Wd, 2, { bh: 5, seed: 3 }); bar(img, 0, F - 16, 27, F - 16, 3, Wd, 4, { grain: 1 }); for (const x of [5, 22]) bar(img, x, F - 16, x, F, 3, I, 2.6, { ext: 0 }); rivet(img, 13, F - 10); bar(img, 11, F - 8, 15, F - 8, 2, I, 3, { ext: 0 });
  const sk = new Shape(W, H); sk.ell(226, F - 8, 8, 8, 1); sk.rect(223, F - 18, 5, 4, 1); render(img, sk, { 1: ball(Rg, 2.6) }); bar(img, 222, F - 16, 229, F - 16, 2, Lt, 2, { ext: 0 });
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
