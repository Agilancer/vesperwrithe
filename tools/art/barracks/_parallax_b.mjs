// Barracks parallax, part B (opaque layers 10..18): the wall-walk, the store with its hoist, the punishment yard, the midden and stable yard, the hay barn, the gatehouse, the dark alley,
// the lime-washed hospital block and the drill-yard wall with its blind arches.
import * as P from './_parallax_kit.mjs';
const { FB, K, W, strip, bl, pdoor, pwin, glow, smoke, ground, heap, haze, at, hash, pn, lit, Dp, St, Ir, Cd, Sk, Dl, Lm, Ea, Dt, Rg, Bn, Ru } = P;
// turn a wrapping strip round by dx px: the same picture, its wrap moved onto a calm pair of columns (the seam check reads a
// building's edge at x 0 as a seam)
const rolled = (f, dx) => () => { const T = f(), W0 = T.w, d = T.d.slice(); for (let y = 0; y < T.h; y++) for (let x = 0; x < W0; x++) T.d[y * W0 + x] = d[y * W0 + (((x - dx) % W0) + W0) % W0]; return T; };

// 10: a long wall-walk: a rubble wall with a stone walk on corbels, a parapet over it with plain coping, drain spouts, a timber stair up at the left, a gate tower with a lit slit
export const wallWalk = strip(214, { top: 0.9, bot: 4.2, moon: [392, 38, 8], stars: 30, clouds: [[96, 14, 5]] }, { t: 0.4 }, (B, H) => { const yb = H - 6, yw = yb - 80;
  K.rubble(B, 0, yw, W, yb, { seed: 81, ref: yb }); B.map(0, yw, W, yb, (c) => lit(c, 1)); B.rect(0, yw - 8, W, 8, (x, y) => y === yw - 8 ? St[5] : y === yw - 1 ? St[1] : St[3]); for (let x = 8; x < W; x += 32) { B.rect(x, yw, 10, 9, (xx, y) => y === yw ? St[4] : xx === x + 9 ? St[4] : St[2]); }
  K.gateblocks(B, 0, yw - 38, W, yw - 8, { seed: 82, ref: yw - 8 }); K.coping(B, -2, W + 2, yw - 42, 5); for (const x of [84, 196, 330, 470]) { B.rect(x, yw - 2, 8, 6, St[3]); B.rect(x + 2, yw + 1, 4, 2, Dp[0]); }
  K.ashlar(B, 232, yw - 70, 292, yb, { seed: 83, ref: yb, base: 3.9 }); K.coping(B, 229, 295, yw - 75, 5); B.rect(255, yw - 54, 4, 26, Dp[1]); glow(B, 254, yw - 34);
  pdoor(B, 120, yb, 'arch', { w: 40, stoop: true }); pdoor(B, 392, yb, 'lintel', { w: 40 }); K.stair(B, 40, yb, 5, 1); B.rect(56, yb - 80, 40, 0, 0); ground(B, 6, { seed: 12 }); });

// 11: a store: stone ground storey and a boarded upper, a loading hatch with a hoist beam over it, sacks and a barrel at the door, a lean-to cart shed on the right
export const storeHatch = strip(210, { top: 1.0, bot: 4.2, moon: [66, 40, 8], stars: 26 }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  const r = bl(B, 14, 250, yb, { st: [84, 72], seed: 91, mat: 'ash', top: 'cop', doors: [[70, 'lintel', 40, true]], wins: [[132, 0, 'bars'], [190, 0, 'bars'], [190, 1, 'shut'], [228, 0, 'slit']] }); K.hatch(B, 70, r.fy[1] - 62, { w: 26, h: 30, shut: true, open: false });
  K.post(B, 98, r.yt - 36, r.yt - 4, 5); K.beam(B, 40, 104, r.yt - 38, 6); B.vline(56, r.yt - 32, r.fy[1] - 56, Rg[2]); B.rect(54, r.fy[1] - 56, 5, 5, Ir[3]); K.sack(B, 104, yb, 22, 22); K.sack(B, 122, yb, 20, 20); K.sack(B, 112, yb - 22, 20, 18); K.barrel(B, 226, yb, 30, 22);
  bl(B, 268, 420, yb, { st: [84], seed: 92, mat: 'deal', top: 'eave', doors: [[330, 'timber', 70]], wins: [[396, 0, 'shut']] }); K.crate(B, 280, yb, 24, 24); ground(B, 6, { seed: 13 }); });

// 12: the punishment yard: a low rubble wall with two gate piers and an open gap, a bare post with an iron ring on a base stone, a bench, an officers' gable showing over the wall
export const punishWall = strip(190, { top: 1.0, bot: 4.2, moon: [450, 38, 8], stars: 28 }, { t: 0.3, target: FB[3] }, (B, H) => { const yb = H - 5;
  bl(B, 256, 470, yb - 46, { st: [80], seed: 101, mat: 'lime', top: 'gable', ga: 40, doors: [], wins: [[290, 0, 'pane'], [350, 0, 'shut'], [410, 0, 'pane', true]], stacks: [[270, 14, 22]], pl: 0 });
  K.rubble(B, 0, yb - 46, 512, yb, { seed: 102, ref: yb }); K.coping(B, -2, 514, yb - 51, 5); B.rect(168, yb - 51, 44, 51, 0);
  for (const a of [150, 210]) { K.gateblocks(B, a, yb - 92, a + 20, yb, { seed: 103, ref: yb }); K.coping(B, a - 3, a + 23, yb - 98, 6); }
  B.rect(50, yb - 6, 20, 6, (x, y) => y === yb - 6 ? St[5] : St[3]); K.post(B, 56, yb - 66, yb - 6, 9); B.rect(54, yb - 68, 13, 3, Dl[3]); B.rect(60, yb - 54, 3, 8, Ir[4]); K.bench(B, 92, yb, 44); K.bench(B, 330, yb, 36); ground(B, 5, { seed: 14 }); });

// 13: the midden and stable yard: a low stable range, a manure wall of rubble, heaps of muck and straw in front, a barrow and a pitchfork-free post, a lean-to
export const middenYard = strip(176, { top: 1.0, bot: 4.1, moon: [90, 36, 8], stars: 24 }, { t: 0.38 }, (B, H) => { const yb = H - 5;
  bl(B, 4, 190, yb, { st: [82], seed: 111, mat: 'deal', top: 'eave', doors: [[46, 'timber', 38], [120, 'timber', 42]], wins: [[164, 0, 'shut']] }); K.rubble(B, 214, yb - 44, 512, yb, { seed: 112, ref: yb }); K.coping(B, 212, 514, yb - 48, 4);
  heap(B, 270, yb, 90, 36, { R: Dt, seed: 2 }); heap(B, 360, yb, 66, 26, { R: Dl, seed: 3 }); heap(B, 446, yb, 100, 40, { R: Dt, seed: 4 }); heap(B, 220, yb, 40, 18, { R: Dl, seed: 5 });
  bl(B, 196, 220, yb - 44, { st: [40], seed: 113, mat: 'ash', top: 'cop' }); K.post(B, 316, yb - 44 - 20, yb - 44, 6); ground(B, 5, { seed: 15 }); });

// 14: a hay barn with an open loft: a tall boarded barn end, its loft opening showing hay, a big yard door, and a round haystack with a plank cap beside it
export const hayBarn = strip(220, { top: 0.9, bot: 4.2, moon: [440, 44, 8], stars: 28, clouds: [[100, 14, 7]] }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  const r = bl(B, 26, 290, yb, { st: [96, 70], seed: 121, mat: 'deal', top: 'gable', ga: 58, doors: [[104, 'timber', 70]], rail: -1 });
  const lx0 = 134, ly0 = r.fy[1] - 56; B.rect(lx0 - 3, ly0 - 3, 70, 62, Dl[3]); B.rect(lx0, ly0, 64, 56, Dp[1]); for (let x = lx0; x < lx0 + 64; x++) { const hh = 14 + Math.round(10 * pn(x, 16, 3)); for (let y = ly0 + 56 - hh; y < ly0 + 56; y++) B.px(x, y, at(Dl, 2.4 + ((x + y) % 5 === 0 ? 0.7 : 0) + (y - (ly0 + 56 - hh) < 2 ? 0.6 : 0))); }
  K.post(B, 20, r.yt - 40, r.yt, 5); K.beam(B, 20, 62, r.yt - 42, 5); B.vline(48, r.yt - 38, r.yt - 12, Rg[2]);
  heap(B, 372, yb, 100, 60, { R: Dl, seed: 6 }); K.beam(B, 330, 414, yb - 70, 4); K.post(B, 334, yb - 70, yb - 20, 3); K.post(B, 408, yb - 70, yb - 20, 3); ground(B, 6, { seed: 16 }); });

// 15: a gatehouse tower: a tall block tower with a narrow carriage arch, a lit guard-room pane over it, slit lights, plain coping blocks, a low wall each side with a small door
export const gatehouse = strip(246, { top: 0.8, bot: 4.2, moon: [420, 50, 9], stars: 34 }, { t: 0.42, target: Cd[3] }, (B, H) => { const yb = H - 6;
  K.gateblocks(B, 196, yb - 196, 296, yb, { seed: 131, ref: yb }); K.coping(B, 192, 300, yb - 202, 6); K.blocksTop(B, 196, 296, yb - 202, { w: 20, g: 28, h: 8 });
  K.door(B, 246, yb, { kind: 'arch', w: 56, h: 70, jw: 11, rise: 9, ringT: 10 }); K.win(B, 246, yb - 148, { w: 24, h: 32, kind: 'pane' }); glow(B, 239, yb - 148 + 22); K.win(B, 218, yb - 108, { kind: 'slit', h: 30 }); K.win(B, 274, yb - 108, { kind: 'slit', h: 30 }); K.win(B, 246, yb - 188, { kind: 'slit', h: 24 });
  bl(B, 0, 196, yb, { st: [84], seed: 132, mat: 'rub', top: 'cop', doors: [[52, 'lintel', 38, true]], wins: [[132, 0, 'bars']] }); bl(B, 296, 512, yb, { st: [84], seed: 133, mat: 'rub', top: 'cop', doors: [[420, 'arch', 40, true]], wins: [[340, 0, 'slit']] }); ground(B, 6, { seed: 17 }); });

// 16: a dark alley between two barrack blocks: tall blocks left and right, a narrow lane running back to a small far wall and door, almost no light but one dim pane
export const alley = strip(236, { top: 0.6, bot: 3.6, moon: [250, 40, 7], stars: 40, clouds: [[70, 12, 1]] }, { t: 0.36, target: Cd[2] }, (B, H) => { const yb = H - 6;
  bl(B, 196, 316, yb - 6, { st: [70], seed: 141, mat: 'ash', top: 'cop', doors: [[256, 'timber', 38]] }); K.shade(B, 196, yb - 76, 316, yb, 1);
  bl(B, 0, 186, yb, { st: [86, 80], seed: 142, mat: 'ash', top: 'cop', stacks: [[60, 16, 30]], doors: [[88, 'lintel', 40, true]], wins: [[34, 0, 'shut'], [142, 0, 'bars'], [30, 1, 'half'], [70, 1, 'shut'], [100, 1, 'pane'], [158, 1, 'shut']] });
  bl(B, 326, 512, yb, { st: [86, 80], seed: 143, mat: 'ash', top: 'cop', stacks: [[440, 16, 26]], doors: [[470, 'timber', 40]], wins: [[352, 0, 'shut'], [418, 0, 'half'], [346, 1, 'half', true], [382, 1, 'shut'], [440, 1, 'shut'], [490, 1, 'pane']] });
  for (let y = 0; y < H; y++) for (let x = 186; x < 196; x++) if (B.a(x, y) === 0 && y > yb - 100) B.px(x, y, Dp[2]); B.rect(186, yb - 6, 10, 6, Dp[2]); ground(B, 6, { seed: 18 }); });

// 17: a far hospital block: a long lime-washed front, plain: a door pair, regular windows with a gap, ridge stacks, a low sluice ward at the right; no colour at all
export const hospitalFar = strip(226, { top: 0.9, bot: 4.2, moon: [60, 42, 8], stars: 26, clouds: [[108, 14, 2]] }, { t: 0.3, target: FB[3] }, (B, H) => { const yb = H - 6;
  bl(B, 8, 410, yb, { st: [86, 80], seed: 151, mat: 'lime', stacks: [[70, 16, 24], [250, 16, 26], [352, 16, 24]], doors: [[170, 'lintel', 40, true], [236, 'quoin', 40, true]],
    wins: [[40, 0, 'pane'], [96, 0, 'pane'], [128, 0, 'shut'], [300, 0, 'pane'], [352, 0, 'pane'], [40, 1, 'shut'], [80, 1, 'pane'], [120, 1, 'shut'], [160, 1, 'pane'], [200, 1, 'shut'], [240, 1, 'pane'], [280, 1, 'shut'], [320, 1, 'pane', true], [360, 1, 'shut'], [392, 1, 'pane']] });
  bl(B, 418, 504, yb, { st: [80], seed: 152, mat: 'lime', top: 'gable', ga: 30, doors: [[456, 'lintel', 38]], wins: [[490, 0, 'pane']] }); ground(B, 6, { seed: 19 }); });

// 18: the drill-yard wall: a long ashlar wall with blind arched bays of unequal width between pilasters, one real arched doorway, coping, a stone stair up to the wall at the right
export const drillArches = strip(200, { top: 1.0, bot: 4.2, moon: [300, 38, 8], stars: 28 }, { t: 0.38 }, (B, H) => { const yb = H - 6, yt = yb - 96;
  K.ashlar(B, 0, yt, W, yb, { seed: 161, ref: yb, base: 3.8 }); K.coping(B, -2, W + 2, yt - 5, 5);
  let x = 6; for (const w of [48, 60, 44, 58, 52, 46, 56, 62]) { if (x + w > W - 4) break; if (w === 44) pdoor(B, x + w / 2, yb, 'arch', { w: 40 }); else { const rise = 10, R = (w * w / 4 + rise * rise) / (2 * rise), spring = yb - 64, cyc = spring - rise + R, cx = x + w / 2;
      const Bk = new K.Cv(W, H); K.ashlar(Bk, x, yt, x + w, yb, { seed: 165 + x, ref: yb, base: 2.8, ox: x + 3 }); for (let xx = x; xx < x + w; xx++) { const dx = xx + 0.5 - cx, top = Math.round(cyc - Math.sqrt(R * R - dx * dx)); for (let y = top; y < yb; y++) B.px(xx, y, y - top < 3 ? Dp[1] : Dp[2]); B.px(xx, top - 1, St[5]); } B.rect(x - 3, spring - 3, 3, 4, St[2]); B.rect(x + w, spring - 3, 3, 4, St[4]); }
    x += w + 10; }
  K.stair(B, 506, yb, 5, -1); ground(B, 6, { seed: 20 }); });

export const ITEMS = [[wallWalk, 'par_wall_walk', 'wall-walk with parapet and drain spouts'], [storeHatch, 'par_store_hatch', 'store with hoist beam and loading hatch'], [punishWall, 'par_punish_yard', 'punishment yard wall, post and bench'], [rolled(middenYard, 509), 'par_midden_yard', 'midden and stable yard with heaps'], [hayBarn, 'par_hay_barn', 'hay barn with open loft and haystack'],
  [gatehouse, 'par_gatehouse', 'gatehouse tower with lit guard-room pane'], [alley, 'par_dark_alley', 'dark alley between two barrack blocks'], [hospitalFar, 'par_hospital', 'far lime-washed hospital block'], [drillArches, 'par_drill_arches', 'drill-yard wall with blind arched bays']].map(([paint, k, title]) => ({ k, title, paint }));
