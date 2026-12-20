// Chainmarket parallax, part B (opaque layers 10..18): smoke over the tiled lanes, the far square, belfries in fog, the strongroom wall, the shuttered shop row at curfew,
// the Chain Duke's hall gable, a lantern string, the crane row, the market hall's long roof.
import * as P from './_parallax_kit.mjs';
const { Tx, W, Sil, Hl, dusk, haze, flatHaze, foot, tone, bldg, dot, archOpen, at, lit, hash, tn, fb, ashlar, wall, belt, doorway, win, crowGable, chimney, parapet, hipRoof, slateBand, quoins, plinth, slab, cornice, lsc, LS, awning, planks, hplanks, hoist, bale, hatch, iron, ball, beam, post, chain, louvres, bell, clockFace, padlock, banner, wheel, lampPost, shutterWall, Dp, St, Sk, Wd, Ir, Gd, Bz, Wx, Cd, Cp, Gr } = P;
const S = (H, o, fn) => () => { const T = Tx(H); dusk(T, H, o); fn(T, H); return T; };
// banded smoke: stepped puffs rising and drifting right, lit upper right (cloud ramp)
function smoke(T, x, y, h, sd = 1) { for (let j = 0; j < h; j++) { const q = j / h, rw = 3 + q * 11, cx = x + q * 18 + Math.sin(j * 0.2 + sd) * 3; for (let i = -rw; i < rw; i++) { const t = 1 - Math.abs(i) / rw; if (t * (1 - q * 0.6) < 0.4 + (hash(Math.floor(i / 2), j >> 1, sd) - 0.5) * 0.3) continue; T.px(cx + i, y - j, at(Cd, 1.3 + (i > rw * 0.3 ? 0.9 : i < -rw * 0.4 ? -0.5 : 0.1) + q * 0.4)); } } }

// 10: smoke from a few chimneys over lanes of tile-roofed houses (hip roofs, doors at 72), the smoke in banded grey puffs
export const smokeLanes = S(232, { cloud: 70, cs: 3, stars: 36 }, (T, H) => { const yb = H;
  const L = [[-40, 110, 3], [70, 100, 5], [170, 120, 8], [290, 96, 9], [386, 86, 12]]; L.forEach(([x0, w, sd], i) => bldg(T, { x0, x1: x0 + w, yb, n: 1, roof: 'hip', h: 40, seed: sd, d: 2.0 + (i & 1) * 0.3, door: x0 + Math.round(w / 2), gwins: w > 110 ? 1 : 0, wins: 1, glit: [0], chim: [x0 + 26 + (i % 3) * 20, 30] }));
  for (const [sx, sy, hh, sd] of [[44, yb - 168, 54, 1], [170, yb - 168, 70, 2], [340, yb - 168, 46, 3], [470, yb - 168, 60, 4]]) smoke(T, sx, sy, hh, sd);
  haze(T, yb - 130, yb - 90, { k: 1.2, seed: 2 }); foot(T, 8); });

// 11: the far side of the square, across the flags from the stalls: a row of low house fronts (crow gables, two hipped houses with
// their stacks, two parapet fronts, a steep plain gable), shut for the curfew but for a pane or two, and before them the market cross,
// its shaft and gabled head over the roofs. No awnings, no lamps: the stalls are the near layer's. It has no sky of its own (it stands
// against the room's night, under the room's one moon) and keeps within two values of that night: the farther, the paler.
export const farSquare = () => { const H = 200, yb = H - 14, eave = yb - 92, T = Tx(H), panes = [];
  const HO = [[-22, 80, 'crow', 4], [58, 60, 'hip', 20, 100], [118, 58, 'flat', 0, 150], [176, 62, 'crow', 5], [238, 40, 'gable', 26], [278, 60, 'crow', 4, 326], [338, 66, 'hip', 18, 388], [404, 46, 'flat', 0], [450, 40, 'crow', 3]];
  // each house its own mask, so the cool and the warm limestone go by turns (as the near fronts do) and each has its own moonlit edge
  HO.forEach(([x0, w, roof, n, ch], i) => { const x1 = x0 + w, xc = Math.round(x0 + w / 2), S = new Sil(H), R = new Sil(H), warm = i & 1;
    S.rect(x0, eave, x1, yb);
    if (roof === 'crow') S.crow(x0, w, yb, eave, n, 8);
    else if (roof === 'hip') R.poly([[x0 - 2, eave], [x1 + 2, eave], [x1 - 16, eave - n], [x0 + 16, eave - n]]);
    else if (roof === 'gable') R.poly([[x0 - 1, eave], [xc, eave - n], [x1 + 1, eave]]);
    else { S.rect(x0, eave - 8, x1, eave); S.rect(x0 - 2, eave - 11, x1 + 2, eave - 8); }   // a parapet and its coping
    if (ch) { const top = roof === 'hip' ? eave - n - 9 : eave - 22; S.rect(ch - 4, top, ch + 4, eave); S.rect(ch - 5, top - 3, ch + 5, top); }
    // the openings, laid out three ways by turns: an arched door, a window or two beside it, loft windows over, a slit in a gable
    const lay = i % 3, dx = x0 + Math.round(w * [0.32, 0.68, 0.5][lay]), wins = (lay === 0 ? [0.72] : lay === 1 ? [0.2, 0.4] : [0.18, 0.82]).filter((f) => w >= 46 || f > 0.5 === dx < xc);
    S.rect(dx - 8, yb - 30, dx + 8, yb, 2); S.ell(dx, yb - 30, 8, 6, 2);
    for (const f of wins) { const wx = x0 + Math.round(w * f); S.rect(wx - 5, yb - 62, wx + 5, yb - 42, 2); if (lay === 1) S.rect(wx - 5, eave + 8, wx + 5, eave + 22, 2); }
    if (lay !== 1) S.rect(dx - 5, eave + 8, dx + 5, eave + 22, 2);
    if (roof === 'crow') S.rect(xc - 2, eave - 18, xc + 2, eave - 6, 2);
    R.paint(T, { base: Dp[3], rimT: St[4], rimR: St[3] });
    // a roof's slopes: the west one a step into shadow, the east one's edge lit by the moon
    if (roof === 'gable' || roof === 'hip') for (let y = eave - n - 1; y < eave; y++) for (let x = x0 - 3; x < x1 + 3; x++) if (R.get(x, y) === 1) {
      if (x >= xc && (R.get(x + 1, y) !== 1 || R.get(x, y - 1) !== 1)) T.px(x, y, St[4]); else if (x < xc && R.get(x, y - 1) === 1 && R.get(x - 1, y) === 1) T.px(x, y, Dp[2]); }
    S.paint(T, { base: warm ? Hl[3] : St[3], base2: Dp[3], rimT: warm ? Hl[4] : St[4], rimR: warm ? Hl[4] : St[4] });
    for (let x = x0; x < x1; x++) for (const y of [eave, eave + 1, eave + 2]) if (S.get(x, y) === 1) T.px(x, y, y < eave + 2 ? (warm ? Hl[4] : St[4]) : Dp[3]);   // the string course at the eaves, its shadow under it
    if (i === 3) panes.push([dx - 5, eave + 8, 10, 14]); if (i === 6) panes.push([x0 + Math.round(w * 0.82) - 5, yb - 62, 10, 20]); });
  for (const [x, y, w, h] of panes) for (let j = 1; j < h; j++) for (let i = 0; i < w - 1; i++) T.px(x + i, y + j, at(Gd, j < 3 ? 1 : 0.6));   // a lamp left burning behind the glass
  for (let y = yb; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, y === yb ? Dp[3] : Dp[2]);   // the far flags, their kerb
  const cx = 256, X = new Sil(H);   // the market cross: three steps, a pedestal, the shaft, its capital, a gabled head with a niche, the cross on it
  X.rect(cx - 30, yb - 6, cx + 30, yb + 2); X.rect(cx - 23, yb - 12, cx + 23, yb - 6); X.rect(cx - 16, yb - 18, cx + 16, yb - 12);
  X.rect(cx - 8, yb - 34, cx + 8, yb - 18); X.rect(cx - 10, yb - 37, cx + 10, yb - 34);
  X.rect(cx - 5, yb - 112, cx + 5, yb - 37); X.rect(cx - 8, yb - 117, cx + 8, yb - 112);
  X.rect(cx - 7, yb - 132, cx + 7, yb - 117); X.poly([[cx - 10, yb - 131], [cx, yb - 141], [cx + 10, yb - 131]]);
  X.rect(cx - 1, yb - 151, cx + 1, yb - 140); X.rect(cx - 4, yb - 148, cx + 4, yb - 146); X.rect(cx - 3, yb - 128, cx + 3, yb - 120, 2);
  X.paint(T, { base: Dp[3], base2: Dp[2], rimT: St[4], rimR: Dp[5] });
  return T; };

// 12: bell tower and belfries in fog: two slab towers with louvred stages (one with a clock disc) standing out of a thick fog band over low roofs
export const fogBelfries = S(256, { cloud: 90, cs: 12, stars: 50, top: 0.4, bot: 4.6 }, (T, H) => { const yb = H;
  [[-20, 140, 4], [150, 110, 6], [260, 140, 7], [400, 132, 11]].forEach(([x0, w, sd], i) => bldg(T, { x0, x1: x0 + w, yb, n: 1, roof: 'crow', steps: 3, seed: sd, d: 2.4, door: x0 + w / 2 | 0, gwins: 0, wins: 1 }));
  for (const [cx, hh, sd] of [[130, 200, 31], [330, 170, 33], [470, 150, 35]]) { const hw = cx === 330 ? 28 : 24; ashlar(T, cx - hw, yb - hh, cx + hw, yb - 96, { ref: yb, t: 3.5, d: 2.5, seed: sd, ch: 12, bw: 28 }); belt(T, cx - hw - 2, cx + hw + 2, yb - hh + 30, 4, 2.5);
    for (const ox of [-12, 12]) { for (let y = yb - hh + 6; y < yb - hh + 28; y++) for (let x = cx + ox - 5; x < cx + ox + 5; x++) T.px(x, y, at(Dp, 0.5)); louvres(T, cx + ox - 5, yb - hh + 10, cx + ox + 5, yb - hh + 28); }
    parapet(T, cx - hw - 2, cx + hw + 2, yb - hh + 6 - 4, 6, { ref: yb, d: 2.5, fin: [cx - hw + 2, cx + hw - 2] }); slateBand(T, cx - hw + 4, cx + hw - 4, yb - hh + 2, 16, { hip: 0.8, d: 2.6 }); if (cx === 330) clockFace(T, cx, yb - hh + 66, 12), tone(T, cx - 14, yb - hh + 52, cx + 14, yb - hh + 80, 2); }
  haze(T, yb - 160, yb - 70, { k: 2.4, seed: 7 }); haze(T, yb - 90, yb - 30, { k: 1.6, seed: 9 }); foot(T, 6); });

// 13: the long limestone strongroom wall: blind courses with rows of brass-pin studs, two plate doors (72 x 42) with a padlock hasp, a coped top with a lamp bracket
export const strongroomWall = S(200, { cloud: 34, cs: 5, stars: 24 }, (T, H) => { const yb = H;
  wall(T, 0, W, yb - 118, yb, { ref: yb, quoins: false, d: 1.9, seed: 23, ch: 12, bw: 32, t: 3.2 }); parapet(T, -4, W + 4, yb - 118, 12, { ref: yb, d: 1.9, fin: [] }); belt(T, 0, W, yb - 100, 4, 1.9); plinth(T, 0, W, yb, 8, [[120 - 35, 120 + 35], [376 - 35, 376 + 35]], { d: 1.9 });
  for (let x = 6; x < W; x += 16) { for (const y of [yb - 92, yb - 24]) { T.rect(x, y, 2, 2, at(Bz, 1.8)); T.px(x + 1, y, at(Bz, 2.6)); } }
  for (const cx of [120, 376]) { doorway(T, cx, yb, { d: 1.9, stoop: false, head: 'flat' }); for (const s of [-1, 1]) { const jx = s < 0 ? cx - 28 : cx + 21; iron(T, jx, yb - 80, jx + 7, yb - 2, 1.6); } iron(T, cx - 28, yb - 90, cx + 28, yb - 80, 1.8); padlock(T, cx - 24, yb - 30, { t: 2.2 }); }
  for (let i = 0; i < 4; i++) { const cx = 40 + i * 128 + 24; for (let y = yb - 74; y < yb - 46; y++) for (let x = cx - 3; x < cx + 3; x++) T.px(x, y, at(Dp, 0.4)); slab(T, cx - 5, yb - 77, cx + 5, yb - 74, 2.2, LS); }
  dot(T, 250, yb - 108, { t: 0.9 }); haze(T, yb - 100, yb - 30, { k: 0.8 }); foot(T, 8); });

// 14: the shopfront row at curfew: every shutter wall closed and padlocked, door frames dark, one pane lit; low crow gables above
export const curfewShutters = S(232, { cloud: 60, cs: 14, stars: 40, moon: [300, 38, 8] }, (T, H) => { const yb = H;
  [[-48, 118, 3], [70, 104, 6], [174, 124, 9], [298, 108, 12], [406, 58, 15]].forEach(([x0, w, sd], i) => { bldg(T, { x0, x1: x0 + w, yb, n: 2, steps: Math.max(2, Math.floor(w / 36)), seed: sd, d: 1.7, door: x0 + 30, gwins: 0, wins: 1, lit: i === 3 ? [3, 0, 1, 2, 4].slice(0, 0) : [], shut: true, chim: i % 2 ? [x0 + w - 16, 12] : null });
    const sx0 = x0 + 66 - (w < 110 ? 14 : 0), sx1 = x0 + w - 8; if (sx1 - sx0 > 30) { shutterWall(T, sx0, yb - 82, sx1, yb - 8, { t: 1.7, lock: Math.round((sx0 + sx1) / 2), seed: sd }); tone(T, sx0 - 3, yb - 86, sx1 + 3, yb, 1.0); } });
  // the one lit pane: a small barred window high in the fourth house
  win(T, 298 + 54 - 54 + 74, yb - 178, 26, 34, { d: 1.4, far: true, lit: true, ld: 1.2, bars: true });
  haze(T, yb - 200, yb - 150, { k: 1.2 }); foot(T, 8); });

// 15: the Chain Duke's hall gable, far: one wide eight-step crow gable, a double door 70, a chain-hung roof beam over the door and a forest-green banner at 90, lit round window
export const dukeGable = S(256, { cloud: 50, cs: 2, stars: 38 }, (T, H) => { const yb = H, x0 = 60, x1 = 360, cx = 210;
  [[360, 100, 5], [460, 112, 7]].forEach(([a, w, sd], i) => bldg(T, { x0: a, x1: a + w, yb, n: 1, roof: 'hip', h: 30, seed: sd, d: 2.5, door: a + w / 2 | 0, gwins: 0, wins: 1 }));
  wall(T, x0, x1, yb - 150, yb, { ref: yb, d: 1.7, seed: 61 }); belt(T, x0, x1, yb - 96, 4, 1.7); const ap = crowGable(T, x0 + 1, x1 - 1, yb - 150, 8, { ref: yb, sh: 9, d: 1.7 });
  doorway(T, cx, yb, { w: 70, d: 1.7, stoop: false, head: 'seg' }); plinth(T, x0, x1, yb, 7, [[cx - 42, cx + 42]], { d: 1.7 }); for (const sx of [x0 + 34, x1 - 34]) win(T, sx, yb - 76, 26, 36, { d: 1.3, far: true, bars: true });
  for (const sx of [x0 + 40, x1 - 40]) win(T, sx, yb - 96 - 4 - 40 - 34, 26, 34, { d: 1.3, far: true, bars: true, lit: sx > cx, ld: 1.5 });
  // round window in the gable, the beam and chains over the door and the banner (hem 91)
  K_oculus(T, cx, yb - 190, 12);
  beam(T, cx - 56, yb - 112, cx + 56, yb - 108, 1.8, Wd); for (const sx of [cx - 46, cx + 46]) chain(T, sx, yb - 108, sx, yb - 97, 0, { step: 3, t: 1.8 }); banner(T, cx - 70, yb - 150, 20, 56, Gr, 1.9, { band: [Gd, 1.2] }); tone(T, cx - 82, yb - 156, cx - 56, yb - 88, 0.4);
  haze(T, yb - 230, yb - 160, { k: 1.2 }); foot(T, 8); });
function K_oculus(T, cx, cy, r) { P.oculus(T, cx, cy, r, { lit: true }); tone(T, cx - r, cy - r, cx + r, cy + r, 0); for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < r) { const c = T.get(x, y); T.px(x, y, lit(c, -1.2)); } }

// 16: a lantern string across a far lane: low houses with dim windows, three catenaries of small warm dots slung between eaves at 100..130, posts at the corners
export const lanternString = S(200, { cloud: 30, cs: 9, stars: 50, moon: [60, 30, 8] }, (T, H) => { const yb = H;
  [[-30, 160, 4], [130, 100, 7], [232, 110, 9], [344, 170, 12]].forEach(([x0, w, sd], i) => bldg(T, { x0, x1: x0 + w, yb, n: 1, roof: i & 1 ? 'parapet' : 'hip', h: 34, ph: 14, seed: sd, d: 2.0, door: x0 + w / 2 | 0, gwins: w > 110 ? 1 : 0, glit: [0], wins: 1 }));
  for (const [ax, ay, bx, by, sag] of [[100, yb - 118, 250, yb - 112, 18], [250, yb - 112, 380, yb - 124, 14], [20, yb - 126, 100, yb - 118, 10], [380, yb - 124, 500, yb - 120, 12]]) { chain(T, ax, ay, bx, by, sag, { step: 3.5, t: 1.2 });
    const n = Math.round(Math.hypot(bx - ax, by - ay) / 26); for (let k = 1; k <= n; k++) { const t = k / (n + 1), x = ax + (bx - ax) * t, y = ay + (by - ay) * t + 4 * sag * t * (1 - t); dot(T, x - 1, y + 2, { w: 3, h: 4, t: 1.5 }); } }
  for (const x of [100, 250, 380]) { post(T, x - 2, yb - 128, yb, 5, 1.4); iron(T, x - 3, yb - 130, x + 3, yb - 127, 2.4); }
  haze(T, yb - 120, yb - 60, { k: 1.0 }); foot(T, 8); });

// 17: the crane row of a dock-end warehouse: a long warehouse wall (one storey and loft), three gallows-beam cranes jutting from the gable corners with hanging hooks and bales (lowest 100)
export const craneRow = S(240, { cloud: 56, cs: 7, stars: 34 }, (T, H) => { const yb = H;
  wall(T, 0, W, yb - 96, yb, { ref: yb, quoins: false, d: 1.9, seed: 71, ch: 12, bw: 30 }); belt(T, 0, W, yb - 100, 4, 1.9); plinth(T, 0, W, yb, 8, [[0, 0]], { d: 1.9 });
  [[-20, 110, 3], [100, 130, 4], [236, 120, 3], [364, 150, 5]].forEach(([x0, w, st], i) => { const top = yb - 100; crowGable(T, x0, x0 + w, top, st, { ref: yb, sh: 9, d: 1.9 }); const cx = x0 + w / 2; for (let y = top - 28; y < top - 4; y++) for (let x = cx - 9; x < cx + 9; x++) T.px(x, y, at(Dp, 0.4)); slab(T, cx - 12, top - 32, cx + 12, top - 28, 2.4, LS);
    hoist(T, x0 + w - 4, top - 40 - st * 3, 1, 28, { drop: 6 }); tone(T, x0 + w - 4, top - 40 - st * 3, x0 + w + 26, top - 40 - st * 3 + 40, 1.8); bale(T, x0 + w + 20, top - 40 - st * 3 + 17, 14, 12); tone(T, x0 + w + 8, top - 40 - st * 3 + 14, x0 + w + 30, top - 40 - st * 3 + 40, 1.8); });
  for (const cx of [60, 220, 370]) doorway(T, cx, yb, { d: 1.9, stoop: false, head: 'flat' });
  haze(T, yb - 160, yb - 110, { k: 1.1 }); foot(T, 8); });

// 18: the market hall's long roof: a single long slate roof band with a ridge row and four lantern cupolas with dim lit panes, an open arcade under it (piers 16, arches 94 to the crown), stalls dark
export const marketHall = S(232, { cloud: 60, cs: 8, stars: 44, moon: [452, 38, 9] }, (T, H) => { const yb = H, ye = yb - 116;
  for (const cx of [30, 150, 290, 400]) { const bx = cx; ashlar(T, bx - 12, ye - 76, bx + 12, ye - 40, { ref: yb, t: 3.5, d: 2, seed: 9, ch: 9, bw: 12 }); for (let y = ye - 70; y < ye - 46; y++) for (let x = bx - 7; x < bx + 7; x++) T.px(x, y, at(Gd, -0.5 + (1 - Math.abs((y - (ye - 58)) / 12)) * 0.7)); slab(T, bx - 15, ye - 80, bx + 15, ye - 76, 2.8, LS, { v: 1 }); slateBand(T, bx - 14, bx + 14, ye - 80, 12, { hip: 0.9, d: 2.3 }); }
  slateBand(T, -8, W + 8, ye, 36, { hip: 0, d: 2.0 }); slab(T, -8, ye - 40, W + 8, ye - 36, 2.8, LS); cornice(T, -8, W + 8, ye, 5, 2.4);
  wall(T, 0, W, ye + 5, yb, { ref: yb, quoins: false, d: 2.4, seed: 81 }); const BY = P.bays(16);
  BY.forEach(({ bc, bw }) => { archOpen(T, bc, yb, bw, 94, { d: 2.2 }); const ww = Math.min(32, bw - 8); for (let y = yb - 60; y < yb - 36; y++) for (let x = bc - ww / 2; x < bc + ww / 2; x++) T.px(x, y, at(Dp, 0.6 + (y - (yb - 60)) / 24 * 0.5)); slab(T, bc - ww / 2 - 2, yb - 36, bc + ww / 2 + 2, yb - 32, 2.0, Wd); });
  BY.forEach(({ pc }) => { const px = pc - 8; ashlar(T, px, yb - 86, px + 16, yb - 6, { ref: yb, t: 3.4, d: 2.1, bw: 16, ch: 12, seed: 9 }); slab(T, px - 2, yb - 6, px + 18, yb, 1.8, LS); slab(T, px - 2, yb - 92, px + 18, yb - 86, 2.8, LS, { v: 1 }); });
  haze(T, yb - 130, yb - 60, { k: 0.9 }); foot(T, 8); });

export const B = [
  { k: 'par_chimney_smoke', title: 'Smoke from a few chimneys over tile-roofed lanes', paint: smokeLanes },
  { k: 'par_far_square', title: 'The far side of the square: low house fronts shut for the curfew, the market cross before them', paint: farSquare },
  { k: 'par_fog_belfries', title: 'Bell tower and belfries standing out of a fog band', paint: fogBelfries },
  { k: 'par_strongroom_wall', title: 'A long limestone strongroom wall with brass studs and plate doors', paint: strongroomWall },
  { k: 'par_curfew_shutters', title: 'The shopfront row at curfew: every shutter closed and padlocked, one pane lit', paint: curfewShutters },
  { k: 'par_duke_gable', title: "The Chain Duke's hall gable far: a chain-hung beam and a green banner", paint: dukeGable },
  { k: 'par_lantern_string', title: 'A lantern string over a far lane, a few dim warm dots', paint: lanternString },
  { k: 'par_crane_row', title: 'The crane row of a dock-end warehouse: gallows beams with hanging bales', paint: craneRow },
  { k: 'par_market_hall', title: "The market hall's long roof with lantern cupolas over an open arcade", paint: marketHall },
];
