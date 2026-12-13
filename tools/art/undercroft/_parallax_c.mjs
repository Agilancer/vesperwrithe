// The Undercroft's parallax strips, part C: doors, windows, growth and stores. ROSTER
//   bin_doors        224 opaque  four vault doors in a thick brick wall: a padlocked plank door, one ajar on a lit store, an iron grille, a double door with a bell knocker
//   areaway_grilles  224 opaque  barred street-level lights high in the wall, night and a moon outside, cold light slanting down onto casks and sacks
//   fungus_beams     224 opaque  rotted oak beams and posts with bracket fungus, troughs of cellar mushrooms on trestles, drips, white mould on brick
//   carved_tuns      256 opaque  three great tuns, heads carved in relief (a bell, grapes, a shield), with ladders, spigots and drip trays
//   sack_stacks      224 opaque  stepped stacks of lying sacks in brick bond, a hand-truck, a pallet, chalked tallies
//   salt_vault       224 opaque  the salt store: oak bins heaped with pale salt, rock-salt slabs, brine barrels and wooden shovels on a limewashed wall
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Lt, Mi, Gl, bayer, shade, sink, pool, beam, post, brace, strap, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, bottleBase, ham, sack, crock, candle, lantern, chalk, stain, floorLine, Gn, Wxx, ashlar, boards, planksH, bell, plaster, ladder, hoopFace, jug, darkFloor, rim, moonLift, Vg, Wt, mod, bellBig, grapes } from './_parallax_kit.mjs';

const slate = (T, x, y, w, h, n) => { T.rect(x - 1, y - 1, w + 2, h + 2, at(Wd, 2)); T.rect(x, y, w, h, at(Dp, 1)); T.rect(x, y, w, 1, at(Dp, 2)); chalk(T, x + 2, y + 3, n, at(Bn, 1.6)); };

// 12. vault doors
export function binDoors() { const H = 224, T = new Tx(H), FL = 212, hw = 28, rise = 13, ys = FL - 84;
  flemish(T, 0, 0, W, H, Hl, 2.4, { seed: 31 }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 80 ? -1 : 0)); stain(T, 0, 6, W, 140, 1, { seed: 4, dens: 0.3 });
  for (let k = 0; k < 4; k++) { const c = 64 + 128 * k, pr = segPred(c, ys, hw, rise);
    // the reveal: the opening's thick jambs, shaded on the left and lit on the right
    inside(T, segPred(c, ys, hw + 7, rise + 3), c - hw - 8, ys - rise - 4, c + hw + 8, FL, (x, y) => (x < c - hw + 2 && !pr(x, y) ? at(Hl, 1.2 + ((y >> 2) & 1 ? 0.5 : -0.2)) : at(Hl, 3.4 + ((y >> 2) & 1 ? -0.4 : 0.5))));
    inside(T, pr, c - hw, ys - rise - 1, c + hw, FL, (x, y) => { const lx = x - (c - hw), w2 = hw * 2;
      if (k === 0) { const pl = Math.floor(lx / 8), e = lx % 8; let t = 2.6 + (hash(pl, k, 3) < 0.4 ? -0.6 : 0.3) + (e === 0 ? -1.4 : e === 7 ? 0.6 : 0); const sr = [ys - 6, FL - 44, FL - 14].some((yy) => y >= yy && y < yy + 5); if (sr) return at(Ir, lx < 14 ? 3.4 : 2.6 + (y % 5 === 0 ? 1 : 0)); return at(Wd, t); }
      if (k === 1) { return lx > w2 - 6 ? at(Wd, 2.4 + (lx === w2 - 1 ? 1 : 0)) : at(Dp, 0.2 + (y > FL - 30 ? 0.5 : 0) + (Math.abs(lx - 20) < 14 && y > ys ? 0.5 : 0)); }
      if (k === 2) { const bar = lx % 7 === 3 || lx % 7 === 4, cross = y % 26 < 2; if (bar || cross) return at(Ir, 2.4 + (lx % 7 === 4 ? 1 : 0)); return at(Dp, 0.3 + (y > FL - 20 ? 0.4 : 0)); }
      const half = lx < w2 / 2, pl = Math.floor((lx % (w2 / 2)) / 6), e = (lx % (w2 / 2)) % 6; let t = 2.4 + (hash(pl, k + (half ? 0 : 9), 3) < 0.4 ? -0.6 : 0.3) + (e === 0 ? -1.4 : 0); if (lx === Math.floor(w2 / 2) || lx === Math.floor(w2 / 2) - 1) t = 0.6; if (y % 8 === 3 && e % 3 === 1) return at(Ir, 3.2); return at(Wd, t); });
    if (k === 1) { // the store beyond the open door: a rack of jars lit by a candle, the door leaf edge-on at the right jamb
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) crock(T, c - 14 + i * 7, FL - 30 + j * 0 - 0, 5, 6 + (i % 2), Ea, 1.6); T.rect(c - 18, FL - 24, 34, 2, at(Wd, 1.4)); for (let i = 0; i < 4; i++) crock(T, c - 13 + i * 8, FL - 24, 6, 7, Ea, 1.8); T.rect(c - 18, FL - 44, 34, 2, at(Wd, 1.2)); for (let i = 0; i < 4; i++) bottleBase(T, c - 12 + i * 8, FL - 49, 3, Gn, 1.2); candle(T, c + 12, FL - 44, 4, 3); pool(T, c + 12, FL - 52, 26, 28, 3, { up: 1 }); }
    if (k === 2) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) bottleBase(T, c - 14 + i * 8, FL - 34 + j * 9, 3, i % 2 ? Gn : Ea, i % 2 ? 1 : 1.6);
    brickArch(T, c, ys, hw + 7, rise + 3, 9, Hl, 4.2, { seed: 60 + k, layers: 2 });
    // hardware: hasp and padlock; hinge pintles; ring pulls and the bell knocker; a number slate over the key-stone
    if (k === 0) { T.rect(c + 10, FL - 34, 10, 6, at(Ir, 3.4)); T.rect(c + 11, FL - 28, 8, 8, at(Ir, 2)); T.rect(c + 13, FL - 29, 4, 3, at(Ir, 3.6)); T.rect(c - hw - 4, ys - 6, 4, 4, at(Ir, 3)); T.rect(c - hw - 4, FL - 44, 4, 4, at(Ir, 3)); }
    if (k === 3) { for (const dx of [-8, 8]) hoopFace(T, c + dx, FL - 34, 4, 1, Bz, 3.2); bellBig(T, c, FL - 54, 9, Bz, 3.4); }
    slate(T, c - 8, ys - rise - 22, 16, 9, [3, 0, 2, 4][k] + 0 || 1);
    // sill: a worn stone step before each door
    T.rect(c - hw - 8, FL - 3, hw * 2 + 16, 3, at(St, 3)); T.rect(c - hw - 8, FL - 3, hw * 2 + 16, 1, at(St, 4.4)); }
  // rushlights between the doors, small and orange, on iron brackets
  for (const x of [128, 384]) { T.rect(x - 1, 140, 3, 14, at(Ir, 2.6)); T.rect(x - 4, 152, 9, 2, at(Ir, 3.2)); candle(T, x, 140, 5, 4); pool(T, x, 140, 30, 36, 2, { up: 1 }); }
  for (const x of [0, 256]) { T.rect(x - 1, 130, 3, 14, at(Ir, 2.6)); T.rect(x - 4, 142, 9, 2, at(Ir, 3.2)); candle(T, x, 130, 5, 4); pool(T, x, 130, 30, 36, 2, { up: 1 }); }
  for (let x = 0; x < W; x++) { T.px(x, 0, at(St, 4)); T.px(x, 1, at(St, 3)); T.px(x, 2, at(St, 1.6)); }
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

// 13. street-level lights
export function areawayGrilles() { const H = 224, T = new Tx(H), FL = 212, wy = 34, wh = 54;
  flemish(T, 0, 0, W, H, Hl, 2.2, { seed: 41 }); T.map(0, 0, W, 50, (c) => lit(c, -1));
  const wins = [{ c: 64, hw: 28 }, { c: 192, hw: 22 }, { c: 320, hw: 28 }, { c: 448, hw: 22 }];
  wins.forEach((o, k) => { const { c, hw } = o, ys = wy + 14;
    // the splayed reveal: a wedge of masonry narrowing toward the glass, its sill sloped and lit
    for (let y = wy - 4; y < wy + wh + 8; y++) for (let x = c - hw - 9; x < c + hw + 9; x++) { const dx = Math.abs(x + 0.5 - c); if (dx < hw + 9 && y > ys - 16 - 4 + Math.max(0, hw - dx) * 0 ) { } }
    inside(T, segPred(c, ys, hw + 8, 12), c - hw - 9, wy - 4, c + hw + 9, wy + wh + 10, (x, y) => { const dx = x + 0.5 - c, inner = segPred(c, ys, hw - 2, 10)(x, y); if (inner) return 0; const t = 2 + (dx > 0 ? 1.2 : -0.6) + (Math.abs(dx) > hw + 2 ? 0.4 : 0); return at(Hl, t - (y > wy + wh ? -1.6 : 0)); });
    // the outside: night sky, a moon or a rooftop, bars over it
    const op = segPred(c, ys, hw - 2, 10); for (let y = wy - 4; y < wy + wh; y++) for (let x = c - hw; x < c + hw; x++) if (op(x, y)) T.px(x, y, at(E.sky, 2.4 + (y - wy) / 20 + (hash(x >> 1, y >> 1, k) < 0.04 ? 1.4 : 0)));
    if (k % 2 === 0) { T.ellipse(c + 8, wy + 8, 5, 5, (x, y, u, v) => at(E.moon, 1.8 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : 0))); T.ellipse(c + 11, wy + 6, 4, 4, (x, y) => at(E.sky, 2.6)); }
    else { for (let i = 0; i < 6; i++) { const rw = 8 + (i % 3) * 3, rx = c - hw + 2 + i * 7; T.rect(rx, wy + wh - 16 - (i % 2) * 4, 7, 16, at(Dp, 1.4)); T.poly([[rx, wy + wh - 16 - (i % 2) * 4], [rx + 3, wy + wh - 22 - (i % 2) * 4], [rx + 7, wy + wh - 16 - (i % 2) * 4]], at(Dp, 1.4)); } T.rect(c + 8, wy + wh - 30, 2, 8, at(Dp, 1)); }
    // the cobbles at the foot of the window outside, lit by a street lamp
    for (let x = c - hw; x < c + hw; x++) { T.px(x, wy + wh - 3, at(St, 2.6)); T.px(x, wy + wh - 2, at(St, 1.6)); T.px(x, wy + wh - 1, at(St, 1)); }
    // iron: five bars, a crossbar, set in the sill and the head
    for (let i = 0; i <= 5; i++) { const bx = Math.round(c - hw + 3 + i * (2 * hw - 8) / 5); for (let y = wy; y < wy + wh; y++) if (op(bx, y)) { T.px(bx, y, at(Ir, 2.4)); T.px(bx + 1, y, at(Ir, 3.4)); } }
    for (let x = c - hw + 1; x < c + hw - 1; x++) if (op(x, wy + 30)) { T.px(x, wy + 29, at(Ir, 3.4)); T.px(x, wy + 30, at(Ir, 2.4)); T.px(x, wy + 31, at(Ir, 1.6)); }
    T.rect(c - hw - 7, wy + wh + 2, hw * 2 + 14, 3, at(St, 4)); T.rect(c - hw - 7, wy + wh + 5, hw * 2 + 14, 2, at(St, 2));
    brickArch(T, c, ys, hw + 8, 12, 7, Hl, 4, { seed: 50 + k, layers: 2 });
    // the cold shaft down-left across the wall below
    const w2 = hw * 2 - 6; T.map(c - hw - 160, wy + wh, c + hw + 4, FL, (px, x, y) => { const run = -(y - wy - wh) * 0.7, xa = c - hw + 3 + run, u = (x + 0.5 - xa) / w2; if (u < 0 || u > 1) return px; const d = Math.min(u, 1 - u) * 2; if (d < 0.14 && bayer(x, y) < 0.5) return px; if (d < 0.08) return px; return moonLift(px, d > 0.5 ? 2 : 1); }); });
  // stock below: barrels standing, sacks, a lantern on the floor-post
  let x = 8; const kinds = ['b', 'b', 's', 'b', 'c', 's', 'b', 'b', 's']; for (const kd of kinds) { const hv = hash(x, 1, 5); if (kd === 'b') { const h = 36 + (hv < 0.3 ? 4 : 0); barrel(T, x, FL - h, 30, h, { R: Wd, b: 2.2 + hv * 0.8, seed: x }); if (hv > 0.5) barrel(T, x + 2, FL - h - 30, 26, 30, { R: Wd, b: 2.4, seed: x + 3, hoops: [0.15, 0.85] }); x += 34 + Math.floor(hv * 8); } else if (kd === 's') { sack(T, x + 12, FL, 24, 28, { R: Rg, b: 1.6, seed: x }); sack(T, x + 36, FL, 24, 26, { R: Rg, b: 1.2, seed: x + 1 }); x += 52; } else { crock(T, x + 8, FL, 16, 22, Ea, 2.6, { band: true }); crock(T, x + 24, FL, 14, 16, Ea, 2.2); x += 40; } }
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

// 14. the mushroom cellar
export function fungusBeams() { const H = 224, T = new Tx(H), FL = 212;
  flemish(T, 0, 0, W, H, Ea, 1.6, { seed: 52, fn: (x, y) => (y > 110 ? -0.4 : 0) }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 70 ? -1 : 0));
  // white mould on the bricks: soft patches (clusters, not specks) of the cold pale
  for (let i = 0; i < 26; i++) { const px = Math.floor(hash(i, 2, 9) * W), py = 30 + Math.floor(hash(i, 3, 9) * 150), r = 4 + Math.floor(hash(i, 4, 9) * 8); for (let y = -r; y <= r; y++) for (let x = -r * 1.4; x <= r * 1.4; x++) { const d = Math.hypot(x / 1.4, y); if (d < r && hash(Math.floor(x) + px, y + py, 6) < 0.62 - d / r * 0.35) { const c = T.get(px + Math.floor(x), py + y); if (c >>> 24) T.px(px + Math.floor(x), py + y, at(E.mist, 1 + (d < r * 0.5 ? 0.8 : 0))); } } }
  // posts and a sagging beam, rotted: dark, with soft bracket fungus
  const px0 = [60, 214, 372, 480]; for (const x of px0) post(T, x - 8, 20, FL + 4, 16, Wd, 2.2);
  for (let x = 0; x < W; x++) { let best = 99; for (const q of px0) { const d = Math.min(Math.abs(x - q), W - Math.abs(x - q)); best = Math.min(best, d); } const sag = Math.round(Math.min(4, best / 22)), y0 = 8 + sag; for (let j = 0; j < 16; j++) T.px(x, y0 + j, at(Wd, [3.6, 3.2, 2.8, 2.6, 2.4, 2.2, 2.2, 2.2, 2, 2, 1.8, 1.6, 1.6, 1.4, 1.2, 0.8][j] + (hash(x >> 3, j, 2) < 0.12 ? -0.6 : 0))); }
  const bracket = (cx, cy, r, n = 1) => { for (let q = 0; q < n; q++) { const bx = cx + q * 2, by = cy + q * (r + 1), rr = r - q; T.ellipse(bx, by, rr + 3, rr * 0.55 + 1, (x, y, u, v) => { if (v < 0) return 0; return at(Bn, 0.3 + (v < 0.35 ? 1.2 : 0.3) + (u > 0.3 ? 0.5 : 0)); }); } };
  for (const [x, y, r, n] of [[px0[0] + 8, 70, 7, 3], [px0[0] - 9, 120, 6, 2], [px0[1] + 8, 54, 8, 2], [px0[1] - 9, 150, 7, 3], [px0[2] + 8, 96, 6, 3], [px0[3] - 9, 60, 7, 2], [px0[3] + 8, 126, 6, 2]]) bracket(x, y, r, n);
  // the beds: long oak troughs of black earth on trestles, button mushrooms in rows, a second tier hung from the beam by chains
  const trough = (x0, y0, w, rows) => { T.rect(x0, y0, w, 12, at(Wd, 2.4)); T.rect(x0, y0, w, 2, at(Wd, 3.8)); T.rect(x0, y0 + 11, w, 1, at(Wd, 1)); for (let i = 3; i < w - 3; i += 3) T.rect(x0 + i, y0 - 1, 3, 2, at(Ea, 0.8 + hash(i, rows, 3) * 0.6));
    for (let i = 6; i < w - 6; i += 9 + (i % 5)) { const hh = 3 + hash(i, y0, 4) * 6, capw = 3 + Math.floor(hash(i, y0, 5) * 3); T.rect(x0 + i, y0 - hh, 2, hh, at(Bn, 1.4)); T.ellipse(x0 + i + 1, y0 - hh, capw, capw * 0.7, (x, y, u, v) => (v > 0.2 ? 0 : at(Bn, 1.8 + (u > 0.2 ? 0.8 : 0)))); } };
  const trestle = (x0, y0, w) => { for (const x of [x0 + 6, x0 + w - 10]) { T.poly([[x - 2, y0 + 12], [x + 4, y0 + 12], [x + 8, FL], [x - 6, FL]], at(Wd, 2.2)); } T.rect(x0 + 6, FL - 12, w - 14, 3, at(Wd, 2.6)); };
  trestle(10, FL - 30, 120); trough(10, FL - 30, 120, 1); trestle(150, FL - 30, 150); trough(150, FL - 30, 150, 2); trestle(330, FL - 26, 100); trough(330, FL - 26, 100, 3); trestle(446, FL - 30, 60); trough(446, FL - 30, 60, 4);
  for (const [x0, w] of [[100, 110], [260, 100]]) { for (const cx of [x0 + 6, x0 + w - 8]) chainV(T, cx, 24, FL - 82, Ir, 3); trough(x0, FL - 82, w, 5); for (let i = 0; i < w; i += 20) { } }
  // drips from the beam into a pail; a puddle with a ring
  T.rect(400, 24, 1, 24, at(Mi, 1)); T.px(400, 52, at(Mi, 2)); T.rect(394, FL - 12, 14, 12, at(Wd, 2.6)); T.rect(394, FL - 12, 14, 2, at(Wd, 4)); T.rect(395, FL - 11, 12, 1, at(Wt, 2.6)); for (let x = 392; x < 410; x++) T.px(x, FL - 1, at(Ir, 1.4));
  lantern(T, 330, 56, { len: 40, h: 9, w: 7 }); pool(T, 330, 74, 34, 40, 2, { up: 1 }); floorLine(T, FL, Ea, 3); darkFloor(T, FL, H); return T; }

// 15. the great tuns, heads carved in relief
export function carvedTuns() { const H = 256, T = new Tx(H), FL = 246;
  flemish(T, 0, 0, W, H, Ea, 1.8, { seed: 62 }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 60 ? -1 : 0));
  const tuns = [{ c: 82, r: 54, art: 'bell' }, { c: 248, r: 62, art: 'grapes' }, { c: 424, r: 58, art: 'arms' }];
  for (const [k, o] of tuns.entries()) { const { c, r } = o, cy = FL - 8 - r;
    // the cradle: two stout oak bearers on stone sleepers, wedges under the chime
    T.rect(c - r - 8, FL - 8, 2 * r + 16, 8, at(Wd, 2.4)); T.rect(c - r - 8, FL - 8, 2 * r + 16, 1, at(Wd, 3.8));
    caskEnd(T, c, cy, r, { b: 2.4 + k * 0.1, seed: 5 + k, hoop: true, bung: false, hR: Ir });
    // carved relief: the central device on the planked head, lit from the upper right
    if (o.art === 'bell') { T.ellipse(c, cy, r * 0.62, r * 0.62, (x, y, u, v) => (Math.hypot(u, v) > 0.9 ? at(Wd, 1.2) : 0)); bellBig(T, c, cy - 24, 40, Bz, 3.2); for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6; T.ellipse(Math.round(c + Math.cos(an) * r * 0.74), Math.round(cy + Math.sin(an) * r * 0.74), 2, 2, (x, y, u, v) => at(Wd, 3.8 + (u - v > 0.3 ? 0.8 : -0.6))); } }
    if (o.art === 'grapes') { T.ellipse(c, cy, r * 0.66, r * 0.66, (x, y, u, v) => (Math.hypot(u, v) > 0.92 ? at(Gn, 2) : 0)); grapes(T, c - 2, cy - 12, 6, 3, E.glassV, 1.6); T.poly([[c, cy - 16], [c + 14, cy - 28], [c + 24, cy - 16], [c + 12, cy - 10]], at(Gn, 2.8)); T.poly([[c - 2, cy - 16], [c - 16, cy - 26], [c - 24, cy - 14], [c - 12, cy - 10]], at(Gn, 2)); T.line(c, cy - 16, c, cy - 24, at(Wd, 2)); }
    if (o.art === 'arms') { const sx = c, sy = cy - 22; for (let j = 0; j < 40; j++) { const t = j / 39, hw = Math.round(17 * (j < 18 ? 1 : Math.sqrt(Math.max(0.02, 1 - Math.pow((j - 18) / 22, 2))))); for (let i = -hw; i <= hw; i++) { const e = Math.abs(i) >= hw || j === 0 || j === 39; T.px(sx + i, sy + j, e ? at(Wd, 1.2) : at(CP, 1.6 + (i > hw * 0.4 ? 0.6 : i < -hw * 0.5 ? -0.5 : 0))); } } bellBig(T, c, sy + 8, 20, Gd, 1.8); T.rect(c - 12, sy - 10, 24, 3, at(Wd, 4)); for (const dx of [-12, -6, 0, 6, 12]) T.rect(c + dx - 1, sy - 12, 2, 3, at(Wd, 3.6)); }
    // the spigot low on the head: a brass tube, a tap handle, a drip tray under it
    const tx = c + Math.round(r * 0.12), ty = cy + Math.round(r * 0.62); T.rect(tx - 2, ty, 18, 4, at(Bz, 3.6)); T.rect(tx + 12, ty - 4, 3, 5, at(Bz, 4.4)); T.rect(tx + 8, ty - 7, 10, 3, at(Ir, 3)); T.rect(tx + 12, ty + 4, 3, 6, at(Bz, 3)); T.rect(tx + 4, FL - 12, 20, 4, at(Ir, 2.4)); T.rect(tx + 4, FL - 12, 20, 1, at(Ir, 3.6));
    // ladder against the tun's side, resting on the floor at the rim, and the gauge board hung beside it
    ladder(T, c + r + (k === 1 ? 6 : 2), FL - 100, FL, 14); T.rect(c - r - 2 - 8, FL - 120, 8, 120, at(Wd, 2.4)); }
  lantern(T, 164, 40, { len: 24, h: 9, w: 7 }); pool(T, 164, 58, 38, 44, 2, { up: 1 }); lantern(T, 338, 36, { len: 22, h: 9, w: 7 }); pool(T, 338, 54, 38, 44, 2, { up: 1 }); lantern(T, 504, 38, { len: 22, h: 9, w: 7 }); pool(T, 504, 56, 34, 40, 2, { up: 1 });
  beam(T, 0, 8, W, 16, Wd, 3.2); for (let x = 30; x < W; x += 96) T.rect(x, 24, 8, 6, at(Wd, 2.2));
  for (const hx of [160, 336]) { T.rect(hx - 6, 24, 12, 8, at(Ir, 2.6)); T.rect(hx - 6, 24, 12, 1, at(Ir, 4)); for (let y = 32; y < 74; y++) { T.px(hx - 1, y, at(Rg, 3)); T.px(hx, y, at(Rg, 2)); } T.rect(hx - 4, 74, 9, 8, at(Ir, 2.8)); hoopFace(T, hx, 78, 3, 1, Bz, 3.2); T.rect(hx - 1, 82, 3, 6, at(Ir, 3)); T.rect(hx - 4, 88, 8, 2, at(Ir, 3.2)); T.rect(hx + 2, 90, 2, 4, at(Ir, 3)); }
  for (let x = 0; x < W; x++) { T.px(x, 0, at(St, 4)); T.px(x, 1, at(St, 3)); T.px(x, 2, at(St, 1.6)); }
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

// 16. stacks of lying sacks
export function sackStacks() { const H = 224, T = new Tx(H), FL = 212;
  flemish(T, 0, 0, W, H, Hl, 2, { seed: 72 }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 80 ? -1 : 0));
  for (let i = 0; i < 9; i++) { const px = Math.floor(hash(i, 2, 4) * W), py = 16 + Math.floor(hash(i, 3, 4) * 90), w = 16 + Math.floor(hash(i, 4, 4) * 26), h = 10 + Math.floor(hash(i, 5, 4) * 20); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x + 0.5) / w * 2 - 1, v = (y + 0.5) / h * 2 - 1; if (u * u + v * v > 0.8 + hash(x >> 1, y >> 1, i) * 0.4) continue; const c = T.get(px + x, py + y); if (c >>> 24) T.px(px + x, py + y, lit(c, 1.4 + (y > h * 0.6 ? 0 : 0.6))); } }
  // sacks lying: a rounded slab with pinched ends and a seam, in running-bond courses
  const lying = (x, y, w, h, R, b, sd) => { const nk = hash(sd, 1, 2) < 0.5 ? 1 : -1, bw = w - 6;
    for (let j = 0; j < h; j++) for (let i = 0; i < bw; i++) { const u = (i + 0.5) / bw, top = Math.round(2.2 * Math.pow(Math.abs(2 * u - 1), 2.2) + (j < 1 ? 0 : 0)); if (j < top) continue; if (j === h - 1 && (i < 2 || i > bw - 3)) continue; const xx = nk > 0 ? x + i : x + 6 + i;
      let t = b + (j < 3 ? 1.1 : j > h - 3 ? -1.3 : 0) + (u > 0.72 ? 0.7 : u < 0.12 ? -0.8 : 0); if (j % 3 === 1 && ((i + sd * 5 + (j >> 1) * 3) % 8) < 5) t -= 0.5; const f = (i + j * 2 + sd * 3) % 13; if (f === 0 && j > 2 && j < h - 2) t -= 1.2; if ((i - j * 2 + 200 + sd) % 17 === 0 && j > 1) t += 0.5; T.px(xx, y + j, at(R, t)); }
    const nx = nk > 0 ? x + bw : x, nh = Math.max(4, h - 8), ny = y + 3 + ((h - nh) >> 1); for (let q = 0; q < 6; q++) for (let j = 0; j < nh - Math.abs(q - 1) ; j++) T.px(nk > 0 ? nx + q : nx + q, ny + j + (q > 2 ? 1 : 0), at(R, b - 0.6 + (j < 2 ? 0.8 : 0) - (q === 0 ? 0.6 : 0))); T.rect(nk > 0 ? nx : nx + 1, ny + 1, 1, nh - 2, at(Rg, 0.4)); T.rect(nk > 0 ? nx + 1 : nx + 2, ny + 2, 1, nh - 3, at(Rg, 0.4)); };
  const stacks = [[12, 140, 7, 28], [180, 80, 4, 30], [296, 160, 6, 28], [420, 100, 5, 30]];
  stacks.forEach(([sx, sw, rows, sh], si) => { for (let r = 0; r < rows; r++) { const y = FL - (r + 1) * 14 + 0, off = (r & 1) ? 15 : 0, n = Math.floor((sw - Math.min(r, 3) * 4) / 30) + 1; for (let i = 0; i < n; i++) { const x = sx + off - (r & 1 ? 0 : 0) + i * 30 + r * 2, hv = hash(i, r, si + 4); if (x + 28 > sx + sw + 6 || x < sx - 4) continue; lying(x, y, hv < 0.33 ? 24 : hv < 0.7 ? 30 : 36, hv < 0.33 ? 13 : hv < 0.7 ? 14 : 15, hv < 0.08 ? Bn : Rg, hv < 0.08 ? 1.0 : 1.0 + hv * 1.2, si * 7 + i + r); if (hv > 0.82) { for (let q = 0; q < 3; q++) T.rect(x + 10 + q * 3, y + 4, 2, 5 - (q === 1 ? 1 : 0), at(CP, 1.2)); } } } });
  // upright sacks along the foot, a plank pallet, a hand-truck (two wheels, a stile, a toe-plate), a tally board
  for (const x of [172, 286, 405]) sack(T, x, FL, 24, 32, { R: Rg, b: 1.8, seed: x, lean: 2 });
  T.rect(226, FL - 5, 56, 5, at(Wd, 2.8)); T.rect(226, FL - 5, 56, 1, at(Wd, 3.8)); for (let x = 228; x < 280; x += 18) T.rect(x, FL - 10, 8, 5, at(Wd, 2.2)); for (let i = 0; i < 4; i++) sack(T, 240 + (i % 2) * 24, FL - 10 - (i >> 1) * 0, 22, 24, { R: Rg, b: 1.4 + i * 0.2, seed: i }); 
  const hx = 490; T.rect(hx, FL - 52, 3, 52, at(Wd, 3.2)); T.rect(hx + 8, FL - 52, 3, 46, at(Wd, 3.8)); T.rect(hx - 1, FL - 44, 14, 2, at(Ir, 3)); T.rect(hx - 6, FL - 3, 14, 3, at(Ir, 3)); T.rect(hx + 2, FL - 52, 9, 3, at(Wd, 4)); hoopFace(T, hx + 4, FL - 9, 8, 2, Ir, 2.4); T.rect(hx + 3, FL - 10, 3, 3, at(Ir, 3.4));
  slate(T, 150, 74, 20, 14, 4); slate(T, 380, 66, 20, 14, 3); lantern(T, 256, 40, { len: 28, h: 9, w: 7 }); pool(T, 256, 58, 40, 46, 2, { up: 1 }); candle(T, 120, 100, 4, 3); T.rect(112, 100, 16, 2, at(Ir, 3)); pool(T, 120, 90, 22, 22, 2, { up: 1 });
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

// 17. the salt store
export function saltVault() { const H = 224, T = new Tx(H), FL = 212;
  // limewashed brick: the wall reads pale and cool, brick showing at the foot where the wash is scoured off
  flemish(T, 0, 0, W, H, Hl, 2.6, { seed: 82 }); T.map(0, 0, W, H, (c, x, y) => { if (y > 160 + hash(x >> 3, 4, 3) * 18) return c; const i = Hl.indexOf(c); return i >= 0 ? at(Mb, 1.6 + Math.max(0, i - 2) * 0.55) : c; }); T.map(0, 0, W, 50, (c) => lit(c, -1));
  const bins = [[6, 150, 80], [176, 156, 64], [346, 160, 90]];
  bins.forEach(([bx, bw, bh], k) => { const y0 = FL - bh; // heaped salt: a mound lit on the right, grey in its folds
    for (let x = 0; x < bw; x++) { const u = (x + 0.5) / bw, top = Math.round(bh * 0.22 + Math.pow(Math.abs(u - (0.34 + k * 0.12)) * 1.6, 1.3) * bh * 0.36 + hash(x >> 2, k, 3) * 3); for (let y = Math.max(top, 0); y < bh - 1; y++) { const s = u > 0.34 + k * 0.12; T.px(bx + x, y0 + y, at(Mb, 4 + (s ? 1.2 : -0.3) + (y < top + 3 ? 0.9 : 0) - (y > bh - 10 ? 1.2 : 0) + (hash(x >> 1, y >> 1, k) < 0.14 ? -0.6 : 0))); } }
    T.rect(bx - 4, y0 + 8, 5, bh - 8, at(Wd, 3.2)); T.rect(bx + bw - 1, y0 + 8, 5, bh - 8, at(Wd, 3.8)); for (let j = 0; j < 4; j++) T.rect(bx - 4, y0 + bh - 6 - j * 5 + 0, bw + 8, 4, at(Wd, 2.4 + (j % 2) * 0.4)); T.rect(bx - 4, y0 + bh - 6, bw + 8, 1, at(Wd, 3.6)); });
  // rock-salt slabs: pale-blue cut blocks stacked in a dry bond, with a wooden scoop and shovel leaning on the wall
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4 - (r >> 1); c++) { const x = 270 + c * 18 + (r & 1) * 9 - 0, y = FL - 12 - r * 12; if (x < 0) continue; T.rect(x, y, 17, 11, at(Mi, 1.6)); T.rect(x + 1, y + 1, 15, 3, at(Mb, 3.4)); T.rect(x + 1, y + 4, 15, 6, at(Mb, 2.6 + ((r + c) % 2) * 0.4)); T.rect(x + 14, y + 1, 2, 9, at(Mb, 4)); }
  for (const [x, len] of [[264, 76], [338, 80]]) { T.line(x, FL - 4, x + 8, FL - len, at(Wd, 3)); T.line(x + 1, FL - 4, x + 9, FL - len, at(Wd, 3.8)); T.rect(x - 1, FL - 14, 8, 10, at(Ir, 2.6)); }
  // brine barrels and a half-cask of coarse salt, a hanging scale
  for (let i = 0; i < 3; i++) barrel(T, 436 + i * 24, FL - 34 - (i === 1 ? 0 : 0), 24, 34, { R: Wd, b: 2.2 + i * 0.2, seed: i + 3 });
  barrel(T, 448, FL - 66, 24, 30, { R: Wd, b: 2.6, seed: 12 }); T.rect(452, FL - 68, 16, 3, at(Mb, 3.4));
  chainV(T, 214, 16, 58, Ir, 3); T.rect(184, 56, 60, 3, at(Ir, 3)); for (const x of [186, 242]) { chainV(T, x, 59, 80, Ir, 2); T.poly([[x - 10, 80], [x + 10, 80], [x + 7, 86], [x - 7, 86]], at(Bz, 3)); } T.poly([[178, 80], [196, 80], [194, 86], [180, 86]], at(Bz, 3));
  slate(T, 100, 54, 22, 14, 3); lantern(T, 140, 36, { len: 20, h: 9, w: 7 }); pool(T, 140, 54, 38, 42, 2, { up: 1 });
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }
