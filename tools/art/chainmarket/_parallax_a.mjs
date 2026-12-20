// Chainmarket parallax, part A (opaque layers 1..9): the arcaded lane, the crow-stepped roofline, the guildhall row, the bell tower over the roofs, the awning row,
// the shop-house bridge, the counting-house windows, the warehouse gables, the bonded wall.
import * as P from './_parallax_kit.mjs';
const { Tx, W, dusk, haze, foot, tone, bldg, dot, archOpen, at, lit, hash, tn, fb, ashlar, wall, belt, doorway, win, crowGable, chimney, parapet, hipRoof, slateBand, quoins, plinth, slab, cornice, lsc, LS, awning, planks, hoist, bale, hatch, iron, ball, beam, post, chain, louvres, bell, clockFace, Dp, St, Sk, Wd, Ir, Gd, Bz, Wx, Cd, Cp, Gr } = P;
// turn a wrapping strip round by dx px: the same picture, its wrap off the edge of a building (the seam check reads a
// building's edge at x 0 as a seam)
const rolled = (f, dx) => () => { const T = f(), W0 = T.w, d = T.d.slice(); for (let y = 0; y < T.h; y++) for (let x = 0; x < W0; x++) T.d[y * W0 + x] = d[y * W0 + (((x - dx) % W0) + W0) % W0]; return T; };
const S = (H, o, fn) => () => { const T = Tx(H); dusk(T, H, o); fn(T, H); return T; };

// 1: a far arcaded lane: limestone piers every 64 carrying round arches (48 clear, 94 to the crown), a dim lit counter window deep in each bay, a slate roof band with stacks
export const arcadeLane = S(224, { cloud: 62, cs: 4, moon: [420, 38, 9], stars: 40 }, (T, H) => { const yb = H, pw = 16, pitch = 64;
  slateBand(T, -8, W + 8, yb - 134, 34, { hip: 0, d: 2 }); for (const cx of [40, 170, 300, 420]) chimney(T, cx, yb - 190, 60, { w: 14, d: 2 });
  ashlar(T, 0, yb - 134, W, yb - 108, { ref: yb, t: 3.5, d: 2.1, seed: 5 }); belt(T, 0, W, yb - 108, 4, 2);
  wall(T, 0, W, yb - 104, yb, { ref: yb, quoins: false, d: 2.6, seed: 8 });
  const BY = P.bays(pw);
  BY.forEach(({ bc, bw }, b) => { archOpen(T, bc, yb, bw, 94, { d: 2.1 }); const lit_ = b === 3, ww = Math.min(26, bw - 10);
    for (let y = yb - 70; y < yb - 36; y++) for (let x = bc - ww / 2; x < bc + ww / 2; x++) T.px(x, y, lit_ ? at(Gd, -0.5 + (1 - Math.abs((y - (yb - 53)) / 17)) * 0.9) : at(Dp, 0.8)); slab(T, bc - ww / 2 - 2, yb - 36, bc + ww / 2 + 2, yb - 32, 1.5, Wd); });
  BY.forEach(({ pc }) => { const px = pc - pw / 2; ashlar(T, px, yb - 86, px + pw, yb - 6, { ref: yb, t: 3.4, d: 2.0, bw: 16, ch: 12, seed: 9 }); slab(T, px - 2, yb - 6, px + pw + 2, yb, 1.8, LS); slab(T, px - 2, yb - 92, px + pw + 2, yb - 86, 2.8, LS, { v: 1 }); });
  haze(T, yb - 120, yb - 40, { k: 1.0, seed: 3 }); foot(T, 8); });

// 2: a crow-stepped roofline at dusk: house fronts of every width, low ones of one storey and a few of two, doors at 72, stacks, one dim pane lit
export const crowRoofline = S(256, { cloud: 70, cs: 9, stars: 60, ss: 5 }, (T, H) => { const yb = H;
  const L = [[0, 96, 1, 3], [96, 72, 2, 2], [168, 112, 1, 4], [280, 64, 2, 2], [344, 88, 1, 3], [432, 80, 1, 3]];
  L.forEach(([x0, w, n, steps], i) => { bldg(T, { x0, x1: x0 + w, yb, n, steps, seed: 10 + i * 3, d: 1.9 + (i % 2) * 0.3, door: n === 1 ? x0 + Math.round(w / 2) : null, wins: w > 90 ? 2 : 1, gwins: 0, lit: i === 2 ? [0] : [], chim: i % 2 ? [x0 + w - 18, 14] : null }); });
  haze(T, yb - 170, yb - 120, { k: 1.4, seed: 6 }); foot(T, 8); });

// 3: the guildhall row (far): three fronts of 172 each with a double door 70, brass discs on a rail and a brass guild sign on its arm, boards on pegs
export const guildRow = S(240, { cloud: 48, cs: 7, moon: [90, 40, 8], stars: 34 }, (T, H) => { const yb = H;
  [[-86, 172, 14], [86, 168, 18], [254, 172, 22]].forEach(([x0, w, sd], i) => { const cx = x0 + w / 2; bldg(T, { x0, x1: x0 + w, yb, n: 2, steps: 4 + (i & 1), seed: sd, d: 1.6, door: null, wins: [3, 4, 2][i], gwins: 0, lit: i === 1 ? [1] : [], chim: [x0 + 24, 12] });
    doorway(T, cx, yb, { w: 70, d: 1.6, stoop: false, head: ['seg', 'flat', 'flat'][i], R: i === 2 ? 'wood' : undefined }); for (const sx of [x0 + 26, x0 + w - 26]) win(T, sx, yb - 76, 26, 38, { d: 1.2, bars: true, far: true });
    iron(T, cx - 40, yb - 112, cx + 40, yb - 110, 1.6); for (let k = 0; k < 5; k++) ball(T, cx - 32 + k * 16, yb - 105, 4, Bz, 2.2); });
  haze(T, yb - 200, yb - 150, { k: 1.2, seed: 2 }); foot(T, 8); });

// 4: the curfew bell tower rising over a roof row: a slab tower with a louvred belfry (one dim lit stage) and a lead cap; low hip-roofed houses either side
export const bellOverRoofs = S(256, { cloud: 82, cs: 11, stars: 44, moon: [430, 36, 9] }, (T, H) => { const yb = H, cx = 250, hw = 36;
  [[0, 120, 7], [120, 100, 8], [330, 90, 9], [420, 92, 10]].forEach(([x0, w, sd], i) => bldg(T, { x0, x1: x0 + w, yb, n: 1, roof: 'hip', h: 34, seed: sd, d: 2.0 + (i & 1) * 0.3, door: x0 + Math.round(w / 2), gwins: 0, wins: 1 }));
  bldg(T, { x0: 220, x1: 330, yb, n: 1, roof: 'parapet', ph: 12, seed: 11, d: 2.0, door: null, gwins: 1 });
  ashlar(T, cx - hw, yb - 218, cx + hw, yb - 92, { ref: yb, t: 3.5, d: 2.3, seed: 31, ch: 12, bw: 28 }); quoins(T, [[cx - hw, 1], [cx + hw, -1]], yb - 218, yb - 92, yb, { w: 10, d: 2.3 });
  belt(T, cx - hw - 3, cx + hw + 3, yb - 150, 4, 2.2); ashlar(T, cx - hw - 3, yb - 212, cx + hw + 3, yb - 154, { ref: yb, t: 3.5, d: 2.2, seed: 33, ch: 12, bw: 28 });
  for (const ox of [-22, 0, 22]) { const bx0 = cx + ox - 8; for (let y = yb - 204; y < yb - 160; y++) for (let x = bx0; x < bx0 + 16; x++) { const dy = (yb - 204 + 8) - y; if (dy > 0 && Math.hypot(x + 0.5 - (bx0 + 8), dy) > 8) continue; T.px(x, y, ox === 0 ? at(Gd, -0.4 + (y - (yb - 204)) / 44 * 0.5) : at(Dp, 0.5)); } if (ox) louvres(T, bx0, yb - 196, bx0 + 16, yb - 160); }
  bell(T, cx, yb - 196, 14, 18, {}); tone(T, cx - 8, yb - 198, cx + 8, yb - 176, 1.2);
  parapet(T, cx - hw - 3, cx + hw + 3, yb - 212, 10, { ref: yb, d: 2.3, fin: [cx - hw + 1, cx + hw - 1] }); slateBand(T, cx - 22, cx + 22, yb - 222, 24, { hip: 0.7, d: 2.4 });
  haze(T, yb - 120, yb - 60, { k: 1.2, seed: 4 }); foot(T, 8); });

// 5: an awning row: dyed canvas awnings all along a lane, scalloped valances at 92, stripes in a second dye, dim lit shop windows under them, a roof band above
export const awningRow = S(200, { cloud: 50, cs: 13, stars: 30 }, (T, H) => { const yb = H;
  slateBand(T, -6, W + 6, yb - 150, 30, { hip: 0, d: 2 }); wall(T, 0, W, yb - 148, yb, { ref: yb, quoins: false, d: 2.0, seed: 3 }); belt(T, 0, W, yb - 126, 4, 2);
  const dyes = ['indigo', 'moss', 'ochre', 'oxblood', 'indigo', 'linen', 'moss', 'ochre'];
  for (let b = 0; b < 8; b++) { const x0 = b * 64 + 3, x1 = b * 64 + 61; awning(T, x0, x1, yb, { a: dyes[b], b: dyes[(b + 3) % 8] === dyes[b] ? 'linen' : 'linen', vb: 92 + (b % 3), d: 17, sw: 6, noShadow: true });
    for (let y = yb - 76; y < yb - 34; y++) for (let x = x0 + 8; x < x1 - 8; x++) T.px(x, y, (b === 3) ? at(Gd, -0.5 + (1 - Math.abs((y - (yb - 55)) / 21)) * 0.8) : at(Dp, 0.8)); if (b % 3 === 0) { } slab(T, x0 + 6, yb - 34, x1 - 6, yb - 30, 2, Wd); }
  tone(T, 0, yb - 130, W, yb, 1.5); haze(T, yb - 110, yb - 40, { k: 0.9, seed: 8 }); foot(T, 8); });

// 6: shop-houses bridging a lane: two bridge blocks, each an arch 112 wide and 96 clear over the lane, a crow gable and lit windows above, dim far gables seen through
export const bridgeHouses = S(256, { cloud: 40, cs: 5, stars: 40, moon: [60, 30, 8] }, (T, H) => { const yb = H;
  for (const bx of [128, 384]) { const aw = 112, ax0 = bx - aw / 2, ax1 = bx + aw / 2, x0 = bx - 118, x1 = bx + 118;
    // lane beyond: far dim gables in the opening
    for (let y = yb - 100; y < yb; y++) for (let x = ax0; x < ax1; x++) T.px(x, y, at(Dp, 0.4 + (yb - y) / 100 * 0.6)); for (const [fx, fw, fh] of [[ax0 + 10, 30, 62], [ax0 + 44, 26, 80], [ax0 + 74, 30, 58]]) { for (let y = yb - fh; y < yb; y++) for (let x = fx; x < fx + fw; x++) T.px(x, y, at(Dp, 1.6 + (x > fx + fw - 3 ? 0.4 : 0))); dot(T, fx + fw / 2 - 1, yb - fh + 14, { t: 1.0 }); }
    // the shop-house masses either side and the bridge block over the arch
    bldg(T, { x0, x1: ax0, yb, n: 2, roof: 'parapet', ph: 10, seed: 40, d: 1.8, door: null, gwins: 0, wins: 1, wo: 1 }); bldg(T, { x0: ax1, x1, yb, n: 2, roof: 'parapet', ph: 10, seed: 41, d: 1.8, door: (ax1 + x1) / 2, gwins: 0, wins: 1, lit: [3] });
    ashlar(T, ax0 - 6, yb - 172, ax1 + 6, yb - 100, { ref: yb, t: 3.5, d: 1.8, seed: 43, ch: 12 }); for (let y = yb - 100; y < yb - 92; y++) for (let x = ax0 - 6; x < ax1 + 6; x++) T.px(x, y, lsc(4.6 - 1.8, (x >> 4) & 1));
    for (const wx of [bx - 34, bx, bx + 34]) win(T, wx, yb - 164, 26, 34, { d: 1.4, far: true, lit: wx === bx, ld: 1.5, bars: wx !== bx });
    ashlar(T, ax0 - 6, yb - 100, ax0, yb, { ref: yb, t: 3.5, d: 1.8, bw: 6 }); ashlar(T, ax1, yb - 100, ax1 + 6, yb, { ref: yb, t: 3.5, d: 1.8, bw: 6 });
    crowGable(T, ax0 - 5, ax1 + 5, yb - 172, 4, { ref: yb, sh: 9, d: 1.8 }); }
  haze(T, yb - 180, yb - 130, { k: 1.2 }); foot(T, 8); });

// 7: counting-house windows in a row: a long wall of tall barred windows, every third lit; a pair of plain doors (72 x 42); a coped parapet
export const countingWindows = S(184, { cloud: 36, cs: 12, stars: 24 }, (T, H) => { const yb = H;
  wall(T, 0, W, yb - 128, yb, { ref: yb, quoins: false, d: 1.7, seed: 12 }); parapet(T, -4, W + 4, yb - 128, 12, { ref: yb, d: 1.7, fin: [20, 148, 276, 404] }); belt(T, 0, W, yb - 96, 4, 1.7);
  const doors = [[150, 'flat'], [430, 'wood']]; for (const [cx, hd] of doors) doorway(T, cx, yb, { d: 1.7, stoop: false, head: hd, R: hd === 'wood' ? 'wood' : undefined });
  for (const [cx, w] of [[28, 26], [84, 26], [214, 26], [262, 14], [318, 26], [366, 26], [490, 26]]) win(T, cx, yb - 78, w, w > 20 ? 38 : 30, { d: 1.3, bars: true, far: true, lit: cx === 318, ld: 1.5, mull: w > 20 });
  for (const [cx, w] of [[44, 22], [112, 26], [196, 26], [240, 18], [300, 26], [350, 22], [404, 26], [470, 22], [506, 14]]) win(T, cx, yb - 124 + 6, w, 24, { d: 1.4, bars: true, far: true, mull: false, trans: false });
  plinth(T, 0, W, yb, 7, [[150 - 28, 150 + 28], [430 - 28, 430 + 28]], { d: 1.7 }); haze(T, yb - 130, yb - 60, { k: 0.8 }); foot(T, 8); });

// 8: warehouse gables at dusk: three single-storey warehouses under tall crow gables (6 steps), a carriage door at 72, a loft loading door high in each gable with a hoist beam over it and a bale hanging
export const warehouseGables = S(232, { cloud: 56, cs: 3, stars: 42, moon: [440, 40, 8] }, (T, H) => { const yb = H;
  [[-80, 180, 6, 21], [100, 160, 5, 25], [260, 172, 6, 27]].forEach(([x0, w, st, sd], i) => { const cx = x0 + w / 2; const g = bldg(T, { x0, x1: x0 + w, yb, n: 1, steps: st, seed: sd, d: 1.9 + (i & 1) * 0.3, door: cx, doorHead: 'flat', wins: 0, gwins: 0, chim: i === 2 ? [x0 + w - 18, 14] : null });
    const ly = g.top; for (let y = ly - 38; y < ly - 4; y++) for (let x = cx - 10; x < cx + 10; x++) T.px(x, y, at(Dp, 0.3)); slab(T, cx - 13, ly - 42, cx + 13, ly - 38, 2.4, LS);
    hoist(T, cx - 6, ly - 50, 1, 26, { drop: 4 }); tone(T, cx - 6, ly - 50, cx + 28, ly - 36, 1.8); bale(T, cx + 18, ly - 50 + 15, 16, 12); tone(T, cx + 8, ly - 38, cx + 30, ly - 22, 1.8); });
  haze(T, yb - 150, yb - 100, { k: 1.2, seed: 5 }); foot(T, 8); });

// 9: the bonded-warehouse wall: a long limestone wall with rows of barred slits, chain-hung plank hatches at the upper floor (each held by two chains on iron eyes) and a coped top
export const bondedWall = S(200, { cloud: 30, cs: 6, stars: 22 }, (T, H) => { const yb = H;
  wall(T, 0, W, yb - 140, yb, { ref: yb, quoins: false, d: 1.9, seed: 14, ch: 12, bw: 32 }); parapet(T, -4, W + 4, yb - 140, 10, { ref: yb, d: 1.9, fin: [] }); belt(T, 0, W, yb - 78, 4, 1.9); plinth(T, 0, W, yb, 8, [], { d: 1.9 });
  for (let i = 0; i < 16; i++) { const cx = i * 32 + 16; if (i % 4 === 2) { // a hatch
      const hx = cx - 10; ashlar(T, hx - 4, yb - 128, hx + 24, yb - 98, { ref: yb, t: 3.5, d: 2.6, seed: 3 }); planks(T, hx, yb - 124, hx + 20, yb - 100, { pw: 5, t: 1.6 }); iron(T, hx, yb - 118, hx + 20, yb - 115, 1.8); chain(T, hx + 2, yb - 130, hx + 2, yb - 124, 0, { step: 3 }); chain(T, hx + 18, yb - 130, hx + 18, yb - 124, 0, { step: 3 }); continue; }
    for (const yy of [yb - 112, yb - 50]) { for (let y = yy; y < yy + 26; y++) for (let x = cx - 3; x < cx + 3; x++) T.px(x, y, at(Dp, 0.4 + (x > cx + 1 ? 0.4 : 0))); slab(T, cx - 5, yy - 3, cx + 5, yy, 3.6 - 1.9, LS); for (let x = cx - 2; x < cx + 3; x += 3) for (let y = yy; y < yy + 26; y++) T.px(x, y, at(Ir, 1.8)); } }
  doorway(T, 5 * 32 + 16 + 14, yb, { d: 1.9, stoop: false, head: 'flat' }); haze(T, yb - 100, yb - 20, { k: 0.8, seed: 9 }); foot(T, 8); });

export const A = [
  { k: 'par_arcade_lane', title: 'A far arcaded lane of limestone piers with dim lit counter windows', paint: arcadeLane },
  { k: 'par_crow_roofline', title: 'A crow-stepped roofline at dusk with doors, stacks and one lit pane', paint: crowRoofline },
  { k: 'par_guild_row', title: 'A row of guildhall fronts with double doors, brass discs and boards', paint: guildRow },
  { k: 'par_bell_tower', title: 'The curfew bell tower rising over the hip roofs, one lit stage', paint: rolled(bellOverRoofs, 11) },
  { k: 'par_awning_row', title: 'A lane of dyed canvas awnings with scalloped valances over dim windows', paint: awningRow },
  { k: 'par_bridge_houses', title: 'Shop-houses bridging a lane: an arch over the way, lit windows above', paint: bridgeHouses },
  { k: 'par_counting_windows', title: 'Counting-house windows in a row, grilled, every third lit', paint: countingWindows },
  { k: 'par_warehouse_gables', title: 'Warehouse gables with loading doors, hoist beams and hanging bales', paint: warehouseGables },
  { k: 'par_bonded_wall', title: 'A bonded-warehouse wall: barred slits and chain-hung hatches', paint: bondedWall },
];
