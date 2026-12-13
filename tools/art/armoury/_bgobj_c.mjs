// bgobj batch C (round 2, real size against Straker): the grand stair as a side-on flight, shot, the bombard, the ingot gantry,
// the war-bell with its wheel on the headstock axle, the chandelier of swords.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, OL, masonry, voussoirs, lancetT, sword, bracket, nail, flag } from './_bgobj_kit.mjs';
const Bz = E.bronze;

// the grand stair seen from the side: nine 16 px risers on a masonry mass, a red runner along the treads, a balustrade with newel posts, the landing wall with its arched door and banners
function grandStair() {
  const W = 254, H = 258, F = H - 1, x0 = 10, img = new Img(W, H), yL = F - 144, top = (x) => (x < x0 ? F + 1 : x >= x0 + 128 ? yL : F - 16 * (Math.floor((x - x0) / 16) + 1));
  const tmp = new Img(W, H); masonry(tmp, 0, 0, W, H, 2.4, { seed: 8, bw: 24 });
  for (let x = x0; x < W; x++) for (let y = top(x); y <= F; y++) img.px(x, y, tmp.get(x, y));
  for (let x = x0; x < W; x++) { const t = top(x); for (let j = 0; j < 2; j++) img.px(x, t + j, j ? CP[1] : CP[3]); if ((x - x0) % 16 === 0 && x < x0 + 130) { img.px(x, t, G[3]); img.px(x + 1, t, G[2]); } }
  for (let i = 0; i <= 7; i++) for (let y = F - 16 * (i + 1) + 2; y < F - 16 * i; y++) if (img.get(x0 + 16 * i, y)) img.px(x0 + 16 * i, y, St[1]);          // the shadowed riser edges
  // a store-arch cut into the mass under the flight
  const ac = 100, as = F - 34, ai = roundIn(ac, as, 18), ao = roundIn(ac, as, 25); voussoirs(img, ao, ai, ac, as, 9, 3.2, { x0: ac - 30, x1: ac + 30 }); fillIn(img, (x, y) => ai(x, y) && y < F, (x, y) => idx(Dp, 0.6 + (x > ac + 8 ? 0.8 : 0) + (y > F - 8 ? 0.6 : 0)));
  // the landing wall, its arched door, banners on wall brackets
  const wx0 = 150; masonry(img, wx0, 6, W, yL, 2.4, { seed: 5, bw: 22 }); for (let x = wx0; x < W; x++) { img.px(x, 6, St[5]); img.px(x, 7, St[4]); }
  for (let y = 0; y < 7; y++) for (let x = wx0 - 2; x < W; x++) img.px(x, y, idx(St, 3.6 + (y === 0 ? 1.4 : y === 6 ? -1.6 : 0)));
  const dcx = 202, ys = yL - 50, op = roundIn(dcx, ys, 24), ou = roundIn(dcx, ys, 33);
  voussoirs(img, ou, op, dcx, ys, 9, 3.2, { x0: wx0, x1: W });
  fillIn(img, (x, y) => op(x, y) && y < yL, (x, y) => { const lane = (x - (dcx - 24)) % 6; return idx(Wd, 2 + (lane === 0 ? 0.8 : lane === 5 ? -1.4 : 0) + (hash(Math.floor((x - dcx + 24) / 6), Math.floor(y / 11), 3) > 0.86 ? -0.6 : 0) + (Math.abs(x + 0.5 - dcx) < 1 ? -1.8 : 0)); });
  for (const y of [ys - 8, ys + 12, yL - 10]) { bar(img, dcx - 23, y, dcx + 23, y, 3, I, 2.6, { ext: 0 }); rivets(img, [[dcx - 12, y - 1], [dcx, y - 1], [dcx + 12, y - 1]]); }
  for (const bx of [166, 238]) { bar(img, bx - 8, ys - 38, bx + 8, ys - 38, 2, I, 3, { ext: 0 }); bracket(img, bx - 9, ys - 35, -1); bracket(img, bx + 9, ys - 35, 1); cloth(img, bx - 7, ys - 36, 14, 42, CP, 2, { shape: swallow, fold: 4, seed: bx }); bellG(img, bx - 4, ys - 26, G, 3); }
  for (let x = wx0 - 3; x < W; x++) { img.px(x, yL - 1, St[5]); img.px(x, yL, St[4]); }
  // the balustrade up the flight: base rail and handrail along the pitch line, turned balusters between, newels at foot and head
  const pitch = (x) => F - 16 - (x - x0);
  for (let x = x0 + 4; x < x0 + 128; x += 8) { const yb = pitch(x) - 4, yt = pitch(x) - 33; bar(img, x, yb, x, yt, 3, St, 3.4, { ext: 0 }); bar(img, x, yb - 9, x, yb - 15, 5, St, 3.4, { ext: 0 }); }
  bar(img, x0 + 1, pitch(x0 + 1) - 4, x0 + 128, pitch(x0 + 128) - 4, 4, St, 3.2, { ext: 1 }); bar(img, x0 + 1, pitch(x0 + 1) - 35, x0 + 128, pitch(x0 + 128) - 35, 5, St, 4, { ext: 1 });
  for (const [nx, ny] of [[x0 - 2, F - 16], [x0 + 130, yL]]) { bar(img, nx, ny, nx, ny - 54, 8, St, 3.6, { ext: 0 }); bar(img, nx, ny - 52, nx, ny - 58, 10, St, 4.2, { ext: 0 }); sphere(img, nx, ny - 63, 5, St, 4.2); }
  return done(img, 1);
}
// shot for the engines: a pyramid of stone and one of iron on pallets (balls 8 px), a cradle of great stones, a shot garland on the wall
function shotPyramids() {
  const W = 176, H = 100, F = H - 1, img = new Img(W, H);
  const pyr = (cx, yb, n, r, R, b) => { for (let row = 0; row < n; row++) for (let k = 0; k < n - row; k++) { const x = cx - (n - row - 1) * r + k * 2 * r, y = yb - r - row * r * 1.74; sphere(img, x, y, r, R, b + (hash(k, row, 3) > 0.7 ? 0.4 : 0)); } };
  // the garland: an oak board bored for the shot, on two wall straps, hung at hip height
  planks(img, 18, F - 92, 150, 10, Wd, 2, { bh: 10, seed: 6 }); bar(img, 18, F - 92, 168, F - 92, 1, Wd, 4.2, { ext: 0 }); for (let x = 25; x < 166; x += 9) { sphere(img, x, F - 87, 3.4, St, 3.2); img.px(x - 1, F - 91, OL); } bar(img, 20, F - 83, 166, F - 83, 1, Wd, 1, { ext: 0 });
  for (const x of [24, 160]) { bar(img, x, F - 95, x, F - 80, 3, I, 3, { ext: 0 }); rivets(img, [[x - 1, F - 93], [x - 1, F - 83]]); }
  planks(img, 4, F - 5, 62, 6, Wd, 2, { bh: 6, seed: 3 }); bar(img, 4, F - 5, 66, F - 5, 1, Wd, 4.2, { ext: 0 }); pyr(35, F - 5, 6, 4, St, 3.4);
  planks(img, 74, F - 5, 52, 6, Wd, 2, { bh: 6, seed: 4 }); bar(img, 74, F - 5, 126, F - 5, 1, Wd, 4.2, { ext: 0 }); pyr(100, F - 5, 5, 4, I, 3);
  // the cradle: two oak cheeks and a rail hold three great stones (13 px) so they cannot roll
  bar(img, 134, F, 134, F - 24, 4, Wd, 2.4, { grain: 1 }); bar(img, 170, F, 170, F - 24, 4, Wd, 3, { grain: 1 }); bar(img, 132, F - 2, 172, F - 2, 4, Wd, 2, { grain: 1 });
  sphere(img, 143, F - 9, 6.5, St, 3); sphere(img, 161, F - 9, 6.5, St, 3.4); sphere(img, 152, F - 21, 6.5, St, 3.2); bar(img, 134, F - 14, 170, F - 14, 2, Wd, 3.4, { grain: 1, ext: 0 }); rivets(img, [[136, F - 16], [167, F - 16]]);
  return done(img, 1);
}
// a pre-gunpowder bombard: hooped staves strapped on an oak baulk, the chamber behind the bore, a quoin under the breech, a stone ball and the ram beside it
function bombard() {
  const W = 200, H = 100, F = H - 1, img = new Img(W, H);
  bar(img, 14, F - 7, 176, F - 7, 8, Wd, 2.4, { grain: 1, seed: 7 }); bar(img, 14, F - 3, 176, F - 3, 1, Wd, 1, { ext: 0 });                 // the baulk
  for (const x of [34, 150]) { bar(img, x, F - 2, x, F, 14, St, 2.6, { ext: 0 }); }
  const a = -0.07, ux = Math.cos(a), uy = Math.sin(a);
  bar(img, 6, F - 26, 40, F - 28.4, 14, I, 2.6, { ext: 0, grain: 1, gl: 3 }); for (let t = 12; t < 38; t += 6) bar(img, 6 + t * ux, F - 26 + t * uy - 7, 6 + t * ux, F - 26 + t * uy + 7, 2, I, 4, { ext: 0 });   // the powder chamber
  bar(img, 40, F - 28.4, 150, F - 36, 20, I, 3, { ext: 0, grain: 1, gl: 4, seed: 2 });                                                                                  // the barrel, hooped staves
  for (let t = 44; t < 148; t += 11) { const x = 40 + (t - 40) * 0.998, y = F - 28.4 - (t - 40) * 0.069; bar(img, x, y - 11, x, y + 11, 2.4, I, 4.2, { ext: 0 }); }
  bar(img, 148, F - 36.4, 152, F - 36.7, 24, I, 3.4, { ext: 0 }); bar(img, 153, F - 46, 153, F - 28, 2, I, 4.6, { ext: 0 });                                          // the muzzle swell
  for (const x of [58, 98, 134]) { bar(img, x - 3, F - 9, x - 3, F - 19 - (x - 40) * 0.07, 4, I, 2.6, { ext: 0 }); bar(img, x + 3, F - 9, x + 3, F - 19 - (x - 40) * 0.07, 4, I, 2.6, { ext: 0 }); rivets(img, [[x - 3, F - 12]]); }   // the iron straps holding it to the baulk
  img.poly([[8, F - 14], [34, F - 14], [34, F - 8], [8, F - 8]], idx(Wd, 2.6)); bar(img, 8, F - 14, 34, F - 14, 1, Wd, 4, { ext: 0 });                                       // the quoin under the breech
  sphere(img, 170, F - 5, 5.4, St, 3.2); sphere(img, 182, F - 4, 4.4, St, 3.6);
  bar(img, 156, F - 17, 196, F - 17, 2, Wd, 3, { grain: 1, ext: 0 }); bar(img, 195, F - 18, 195, F - 14, 3, Wd, 2, { ext: 0 });                                             // the ram, laid on its pegs
  return done(img, 1);
}
// a gantry over the casting floor: two posts, a beam with knee braces landing on both, a trolley and chain block, a spreader hung from the lifting chain with two hooks into a glowing ingot above its mould
function gantry() {
  const W = 178, H = 132, F = H - 1, img = new Img(W, H), px0 = 16, px1 = 162, by = F - 124, tx = 89;
  for (const x of [px0, px1]) { bricks(img, x - 11, F - 7, x + 11, H, St, 2, { bw: 11, bh: 8, seed: x }); bar(img, x - 11, F - 7, x + 11, F - 7, 2, St, 4.4, { ext: 0 }); bar(img, x, F - 7, x, by + 4, 9, Wd, 2.4, { grain: 1, seed: x }); }
  bar(img, 4, by + 4, 174, by + 4, 10, Wd, 3, { grain: 1, seed: 9, rings: 23 }); for (const x of [px0, px1]) { bar(img, x - 8, by + 4, x + 8, by + 4, 12, I, 2.4, { ext: 0 }); rivets(img, [[x - 5, by + 1], [x + 3, by + 1], [x - 5, by + 7], [x + 3, by + 7]]); }
  for (const [x, s] of [[px0, 1], [px1, -1]]) { bar(img, x + s * 4, by + 36, x + s * 32, by + 10, 6, Wd, 2.6, { grain: 1 }); }
  // the trolley hung under the beam on an iron rail, the chain block under it
  bar(img, tx - 22, by + 11, tx + 22, by + 11, 3, I, 3, { ext: 0 }); wheel(img, tx - 8, by + 8, 4, I, 3, { n: 6, rim: 1, sp: 1, hub: 1.4 }); wheel(img, tx + 8, by + 8, 4, I, 3, { n: 6, rim: 1, sp: 1, hub: 1.4, ph: 0.5 });
  bar(img, tx - 9, by + 13, tx + 9, by + 13, 4, I, 2.6, { ext: 0 }); bar(img, tx - 7, by + 15, tx - 7, by + 26, 3, Wd, 2.6, { ext: 0 }); bar(img, tx + 7, by + 15, tx + 7, by + 26, 3, Wd, 3, { ext: 0 }); bar(img, tx - 7, by + 25, tx + 7, by + 25, 4, I, 2.6, { ext: 0 });
  wheel(img, tx, by + 20, 5, I, 3, { n: 6, rim: 1, sp: 1, hub: 2 });
  chainS(img, tx + 12, by + 24, tx + 12, by + 62, I, 0); chainS(img, tx + 16, by + 24, tx + 16, by + 62, I, 0); ring(img, tx + 14, by + 66, 2, 4.4, I, 3.4);        // the hand chain, a closed loop
  chainV(img, tx, by + 27, by + 50); ring(img, tx, by + 53, 2, 4, I, 3.6);
  bar(img, tx - 19, by + 59, tx + 19, by + 59, 3, I, 3, { ext: 0 }); bar(img, tx, by + 55, tx - 18, by + 59, 1.4, I, 3, { ext: 0 }); bar(img, tx, by + 55, tx + 18, by + 59, 1.4, I, 3, { ext: 0 });
  for (const s of [-1, 1]) { chainV(img, tx + s * 18, by + 60, by + 68); bar(img, tx + s * 18, by + 68, tx + s * 16, by + 72, 2, I, 3.4, { ext: 0 }); }
  // the casting bench, the mould on it and the ingot hovering above it, glowing
  bricks(img, tx - 34, F - 36, tx + 34, H, St, 2.4, { bw: 16, bh: 8, seed: 3 }); bar(img, tx - 36, F - 36, tx + 36, F - 36, 3, St, 4.6, { ext: 0 }); bar(img, tx - 24, F - 40, tx + 24, F - 40, 5, I, 2.6, { ext: 0 }); bar(img, tx - 24, F - 43, tx + 24, F - 43, 1, I, 4, { ext: 0 });
  img.poly([[tx - 18, by + 73], [tx + 18, by + 73], [tx + 16, by + 83], [tx - 16, by + 83]], (x, y) => idx(FL, y < by + 75 ? 4 : y < by + 79 ? 3 : 2)); bar(img, tx - 17, by + 73, tx + 17, by + 73, 1, FL, 5, { ext: 0 });
  glow(img, tx, by + 80, 52, 42, 2);
  return done(img, 1);
}
// the war-bell in its timber frame, seen along its axle: an A-frame bent on a stone footing, the bell (mouth 76) hung from the headstock, the rope wheel fixed on the axle, the rope tied up to the tie beam
function warBell() {
  const W = 156, H = 190, F = H - 1, cx = 78, ay = F - 150, img = new Img(W, H);
  bricks(img, cx - 80, F - 9, cx + 80, H, St, 2, { bw: 20, bh: 8, seed: 4 }); bar(img, cx - 80, F - 9, cx + 80, F - 9, 2, St, 4.4, { ext: 0 });
  bigBell(img, cx, ay + 2, 73, Bz, 3.6); for (const y of [ay + 56, ay + 59]) for (let x = cx - 40; x < cx + 40; x++) if (img.a(x, y)) img.px(x, y, idx(Bz, x > cx + 6 ? 4.6 : 2.4));
  bellG(img, cx - 4, ay + 32, G, 3); bar(img, cx - 15, ay - 2, cx + 15, ay - 2, 10, Wd, 2.4, { grain: 1, ext: 0 }); for (const x of [cx - 10, cx + 10]) bar(img, x, ay - 6, x, ay + 8, 3, I, 3, { ext: 0 });     // the headstock, its straps to the bell's crown
  // the A-frame: two legs from the bearing block to the sill, a low tie, braces from the tie to the legs
  for (const s of [-1, 1]) bar(img, cx + s * 6, ay - 8, cx + s * 71, F - 11, 9, Wd, s < 0 ? 2.4 : 3, { grain: 1, seed: 5 + s });
  bar(img, cx - 76, F - 11, cx + 76, F - 11, 8, Wd, 2.2, { grain: 1 }); bar(img, cx - 62, F - 34, cx + 62, F - 34, 6, Wd, 2.6, { grain: 1 });
  for (const s of [-1, 1]) { bar(img, cx + s * 18, F - 34, cx + s * 48, F - 62, 4, Wd, 2.4, { grain: 1 }); rivets(img, [[cx + s * 55 - (s > 0 ? 0 : 1), F - 14], [cx + s * 63, F - 36]]); }
  bar(img, cx - 14, ay - 8, cx + 14, ay - 8, 12, I, 2.4, { ext: 0 }); rivets(img, [[cx - 10, ay - 10], [cx + 9, ay - 10], [cx - 10, ay - 5], [cx + 9, ay - 5]]);
  // the wheel on the axle: iron-shod rim with the rope in its groove, eight spokes, a hub
  wheel(img, cx, ay, 36, Wd, 2.4, { n: 8, shod: false, hub: 7, sp: 3, rim: 5 }); ring(img, cx, ay, 31, 33, Rg, 2.4); ring(img, cx, ay, 36, 37.6, I, 3); sphere(img, cx, ay, 4, I, 3.4);
  cord(img, cx - 37, ay + 1, cx - 37, F - 40, Rg, 2.4, 0); cord(img, cx - 36, ay + 1, cx - 36, F - 40, Rg, 1.8, 0); for (let y = F - 90; y < F - 78; y++) { img.px(cx - 37, y, (y >> 1) % 2 ? CP[2] : Bn[2]); img.px(cx - 36, y, (y >> 1) % 2 ? CP[1] : Bn[1]); }
  bar(img, cx - 38, F - 40, cx - 35, F - 36, 3, Rg, 2, { ext: 0 });
  return done(img, 1);
}
// a crown chandelier of swords: six blades rise from an iron hoop (seen edge-on) to a collar and the chain, candles between them on the hoop, hilts below; lowest point 96 px over the floor
function chandelier() {
  const W = 124, H = 232, cx = 62, F = H - 1, yh = F - 108, ya = yh - 42, R = 44, img = new Img(W, H);
  const stone = new Shape(W, H); stone.turn(cx, [[0, 20], [8, 19], [12, 12], [14, 5]], 1); render(img, stone, { 1: cyl(St, 3.2, { hi: 1 }) }); for (let x = cx - 18; x < cx + 18; x++) img.px(x, 0, St[5]);   // the vault boss it hangs from
  bar(img, cx, 10, cx, 18, 7, I, 3, { ext: 0 }); ring(img, cx, 20, 2.4, 4.6, I, 3.6); chainV(img, cx, 25, ya - 7); ring(img, cx, ya - 5, 2.4, 4.6, I, 3.6);
  const az = [15, 75, 135, 195, 255, 315].map((d) => (d * Math.PI) / 180), order = az.map((t, i) => [Math.sin(t), i]).sort((a, b) => a[0] - b[0]);
  const blade = (i, far) => { const x = cx + R * Math.cos(az[i]), dx = cx - x, dy = ya - yh, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + 0, bl = 62, pom = [x - (dx / L) * 9, yh - (dy / L) * 9 * -1];
    const sx = x - (dx / L) * 9, sy = yh + (-dy / L) * 9 * -1; sword(img, x - (dx / L) * 10, yh - (dy / L) * 10, a, { bl, bw: 4, grip: 9, guard: 12, sb: far ? 1.6 : 2.8, fit: far ? Dp : G, fb: far ? 2 : 3 }); };
  for (const [s, i] of order) if (s < 0) blade(i, true);                                                                                    // the far blades first
  bar(img, cx - R - 3, yh, cx + R + 3, yh, 4, I, 3, { ext: 0 }); bar(img, cx - R - 3, yh + 1, cx + R + 3, yh + 1, 1, I, 1, { ext: 0 });
  for (const [s, i] of order) if (s >= 0) blade(i, false);
  for (const dx of [-38, -22, -4, 14, 30]) { const x = cx + dx; bar(img, x - 2, yh - 2, x + 2, yh - 2, 3, I, 3, { ext: 0 }); bar(img, x - 2, yh - 4, x - 2, yh - 2, 1, I, 3, { ext: 0 }); bar(img, x + 2, yh - 4, x + 2, yh - 2, 1, I, 3, { ext: 0 }); for (let j = 0; j < 8; j++) { img.px(x - 1, yh - 5 - j, WX[1]); img.px(x, yh - 5 - j, WX[2]); } flame(img, x, yh - 13, 7, FL); }
  bar(img, cx - 8, ya - 3, cx + 8, ya - 3, 7, I, 2.6, { ext: 0 }); bar(img, cx - 6, ya + 1, cx + 6, ya + 1, 3, I, 3.4, { ext: 0 }); rivets(img, [[cx - 4, ya - 4], [cx + 3, ya - 4]]);
  glow(img, cx, yh - 12, 54, 28, 2);
  return done(img, 1);
}
export const C = [
  { k: 'grandstair', title: 'Grand staircase to the landing arch', paint: grandStair },
  { k: 'shotpyramids', title: 'Pyramids of stone and iron shot', paint: shotPyramids },
  { k: 'bombard', title: 'Bombard on its oak baulk', paint: bombard },
  { k: 'ingotgantry', title: 'Gantry lifting a glowing ingot', paint: gantry },
  { k: 'warbell', title: 'War-bell in its timber frame', paint: warBell },
  { k: 'swordchandelier', title: 'Chandelier of swords and candles', paint: chandelier },
];
