// Barracks parallax, part C (opaque layers 19..24): the barracks square at night with hooded lanterns, the garrison chapel gable, the bakehouse row, the granary with its hoist, the lane of notice boards
// and lamp posts, the guardroom row with its sentry boxes.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, bl, pdoor, pwin, glow, smoke, ground, heap, at, hash, pn, lit, Dp, St, Ir, Cd, Sk, Dl, Lm, Ea, Dt, Rg, Bn, Ru, Tb, Hs } = P;
// turn a wrapping strip round by dx px: the same picture, its wrap moved onto a calm pair of columns (the seam check reads a
// building's edge at x 0 as a seam)
const rolled = (f, dx) => () => { const T = f(), W0 = T.w, d = T.d.slice(); for (let y = 0; y < T.h; y++) for (let x = 0; x < W0; x++) T.d[y * W0 + x] = d[y * W0 + (((x - dx) % W0) + W0) % W0]; return T; };

// 19: the barracks square at night: very dark fronts, a long low barrack and a mess end, hooded lanterns on posts (dim embers), a pump trough, raked gravel ground
export const nightSquare = strip(214, { top: 0.3, bot: 3.0, moon: [466, 34, 7], stars: 56, starY: 110 }, { t: 0.62, target: Cd[1] }, (B, H) => { const yb = H - 20;
  bl(B, 8, 300, yb, { st: [82], seed: 171, mat: 'ash', top: 'cop', stacks: [[60, 16, 24], [210, 16, 28]], doors: [[40, 'timber', 40, true], [180, 'lintel', 40, true]], wins: [[104, 0, 'shut'], [140, 0, 'pane', true], [244, 0, 'shut'], [276, 0, 'shut']] });
  bl(B, 320, 504, yb, { st: [86, 40], seed: 172, mat: 'ash', top: 'gable', ga: 30, doors: [[400, 'quoin', 40, true]], wins: [[352, 0, 'pane'], [452, 0, 'pane'], [488, 0, 'shut']] });
  ground(B, 20, { seed: 21 }); for (const x of [96, 232, 360, 480]) { K.lampPost(B, x, H - 4, 116, false); B.L.push((T) => K.ember(T, x + 9, H - 4 - 92 - 12, 1)); }
  K.rubble(B, 150, H - 22, 202, H - 4, { seed: 5, ref: H - 4 }); B.rect(150, H - 26, 52, 4, St[3]); });

// 20: a garrison chapel gable between a barrack end and a drill shed: a plain gable, a round window, an arch door, two stepped buttresses; no tracery
export const chapelFar = strip(240, { top: 0.9, bot: 4.2, moon: [100, 46, 8], stars: 30, clouds: [[116, 16, 6]] }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  bl(B, 8, 70, yb, { st: [84, 70], seed: 181, doors: [[30, 'lintel', 38, true]], wins: [[30, 1, 'shut']], stacks: [[44, 14, 22]] });
  const r = bl(B, 96, 262, yb, { st: [112], seed: 182, mat: 'ash', top: 'gable', ga: 62, doors: [[179, 'arch', 40, true]], wins: [[132, 0, 'slit'], [226, 0, 'slit']] });
  const cx = 179, cy = r.yt - 34; for (let y = cy - 14; y <= cy + 14; y++) for (let x = cx - 14; x <= cx + 14; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d <= 10) B.px(x, y, Dp[1]); else if (d <= 12.4) B.px(x, y, d > 11.6 ? St[2] : St[4]); } B.rect(cx - 1, cy - 10, 2, 20, Dp[2]); B.rect(cx - 10, cy - 1, 20, 2, Dp[2]);
  for (const bx of [88, 252]) for (const [w, y0, y1] of [[18, yb - 50, yb], [14, yb - 90, yb - 50], [10, r.yt + 4, yb - 90]]) { const xa = bx + (18 - w) / 2; K.ashlar(B, xa, y0, xa + w, y1, { seed: 183, ref: yb, base: 3.5 }); B.rect(xa - 1, y0, w + 2, 3, (x, y) => y === y0 ? St[5] : St[3]); }
  bl(B, 290, 470, yb, { st: [72], seed: 184, mat: 'deal', top: 'eave', rail: -1 }); for (const px of [296, 352, 408, 460]) K.post(B, px, yb - 72, yb, 7); B.rect(304, yb - 66, 44, 60, Dp[1]); B.rect(360, yb - 66, 44, 60, Dp[1]); B.rect(416, yb - 66, 40, 60, Dp[1]); ground(B, 6, { seed: 22 }); });

// 21: a bakehouse row: a stone bakehouse with its oven dome bulging at the end, two stacks and smoke, a flour store with a hoist beam, barrels
export const bakeRow = strip(232, { top: 0.9, bot: 4.1, moon: [440, 46, 8], stars: 28, clouds: [[100, 14, 3]] }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  bl(B, 16, 214, yb, { st: [86], seed: 191, mat: 'ash', top: 'cop', stacks: [[60, 26, 66], [150, 16, 30]], doors: [[100, 'arch', 40, true]], wins: [[40, 0, 'bars', true], [166, 0, 'bars']] });
  const dx = 214, dw = 66, dh = 58, up = yb - dh; const mask = []; for (let y = up - 24; y < yb; y++) for (let x = dx; x < dx + dw; x++) { const cxx = dx + dw / 2; if (y >= up || Math.abs(x + 0.5 - cxx) < Math.sqrt(Math.max(0, (dw / 2) ** 2 - (up - y) ** 2))) mask.push([x, y]); }
  const R = new K.Cv(W, H); K.rubble(R, dx, up - 24, dx + dw, yb, { seed: 192, ref: yb }); for (const [x, y] of mask) B.px(x, y, R.get(x, y) || St[3]); B.rect(dx + 24, yb - 46, 18, 14, Ir[3]); K.stack(B, dx + 33, up - 18, 6, 40, { seed: 3, fam: Ir });
  smoke(B, 60, yb - 86 - 4 - 66 - 8, 80, { seed: 4, drift: 0.9, r0: 4, r1: 13 }); smoke(B, 150, yb - 86 - 4 - 30 - 8, 40, { seed: 9, drift: 0.8, r0: 3, r1: 9 });
  const r = bl(B, 300, 440, yb, { st: [84, 74], seed: 193, mat: 'ash', top: 'cop', doors: [[350, 'lintel', 40, true]], wins: [[404, 0, 'slit'], [404, 1, 'shut']] }); K.hatch(B, 350, r.fy[1] - 58, { w: 24, h: 28, shut: true, open: false }); K.post(B, 380, r.yt - 30, r.yt - 4, 5); K.beam(B, 330, 386, r.yt - 32, 5); B.vline(342, r.yt - 28, r.fy[1] - 54, Rg[2]);
  K.barrel(B, 452, yb, 30, 22); K.barrel(B, 472, yb, 28, 20); ground(B, 6, { seed: 23 }); });

// 22: the granary: stone below, scrubbed deal above, a loading hatch and a long hoist beam with a hook, a timber stair to a side door, sacks; a lime-wash office beside it
export const granaryFar = strip(222, { top: 1.0, bot: 4.2, moon: [330, 36, 8], stars: 28 }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  const r = bl(B, 20, 232, yb, { st: [86, 72], seed: 201, mat: 'ash', top: 'eave', doors: [[70, 'timber', 40, true]], wins: [[132, 0, 'bars'], [184, 0, 'bars']] });
  K.deal(B, 20, r.yt, 232, r.fy[1], { seed: 202, ref: r.fy[1], rail: -1, kick: 0 }); K.tband(B, 18, 234, r.fy[1], 3); K.eave(B, 20, 232, r.yt - 5, 5); K.hatch(B, 110, r.fy[1] - 62, { w: 24, h: 30, shut: true, open: false }); K.hatch(B, 184, r.fy[1] - 54, { w: 20, h: 22, shut: true });
  K.post(B, 150, r.yt - 36, r.yt - 4, 5); K.beam(B, 84, 156, r.yt - 38, 6); B.vline(104, r.yt - 32, r.fy[1] - 60, Rg[2]); B.rect(102, r.fy[1] - 60, 5, 5, Ir[3]);
  bl(B, 262, 400, yb, { st: [80], seed: 203, mat: 'lime', top: 'gable', ga: 34, doors: [[300, 'lintel', 38, true]], wins: [[356, 0, 'pane', true], [384, 0, 'shut']], stacks: [[280, 14, 20]] }); K.stair(B, 470, yb, 5, -1); K.sack(B, 240, yb, 22, 22); K.sack(B, 254, yb, 20, 20); ground(B, 6, { seed: 24 }); });

// 23: a lane: a plain long lime-wash wall behind a low picket fence, notice boards on their own posts, lamp posts with hooded lanterns, boot-scraper blocks
export const laneBoards = strip(196, { top: 1.0, bot: 4.2, moon: [70, 36, 8], stars: 26, clouds: [[96, 12, 5]] }, { t: 0.34, target: P.FB[3] }, (B, H) => { const yb = H - 6;
  bl(B, 8, 504, yb - 18, { st: [70], seed: 211, mat: 'lime', top: 'cop', pl: 8, doors: [[110, 'lintel', 40, true], [350, 'timber', 40]], wins: [[190, 0, 'shut'], [250, 0, 'pane'], [430, 0, 'shut']] });
  for (let x = 0; x < W; x += 8) { if ([110, 350].some((d) => Math.abs(x - d) < 30)) continue; B.rect(x, yb - 40, 5, 40, (xx, y) => xx === x ? Dl[0] : xx === x + 4 ? Dl[3] : Dl[2]); B.rect(x, yb - 40, 5, 2, Dl[3]); } for (let x = 0; x < W; x += 8) { if ([110, 350].some((d) => Math.abs(x - d) < 30)) continue; B.rect(x, yb - 30, 8, 2, Dl[0]); B.rect(x, yb - 12, 8, 2, Dl[0]); }
  for (const [x, w] of [[60, 34], [286, 40], [470, 30]]) { K.post(B, x + 4, yb - 70, yb, 5); K.post(B, x + w - 6, yb - 70, yb, 5); B.rect(x, yb - 74, w, 28, (xx, y) => xx === x || y === yb - 74 || xx === x + w - 1 || y === yb - 47 ? Dl[0] : Dl[2]); for (let i = 0; i < 3; i++) B.rect(x + 4, yb - 69 + i * 8, w - 14 - (i % 2) * 8, 3, Lm[2]); }
  for (const x of [170, 400]) K.lampPost(B, x, yb, 116, false); ground(B, 6, { seed: 25 }); });

// 24: the guardroom row: a stone guardroom with a barred lit pane, two sentry boxes on stone plinths, a rubble wall between with a gate gap, a bench, a notice board
export const guardRow = strip(190, { top: 1.0, bot: 4.2, moon: [440, 34, 8], stars: 28 }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  bl(B, 8, 150, yb, { st: [84], seed: 221, mat: 'ash', top: 'cop', stacks: [[110, 14, 26]], doors: [[56, 'lintel', 40, true]], wins: [[110, 0, 'bars', true]] });
  K.rubble(B, 150, yb - 44, 512, yb, { seed: 222, ref: yb }); K.coping(B, 148, 514, yb - 48, 4); B.rect(300, yb - 48, 40, 48, 0);
  for (const [x, w] of [[170, 44], [260, 44], [400, 46]]) { K.ashlar(B, x, yb - 88, x + w, yb, { seed: 223 + x, ref: yb, base: 3.8 }); K.coping(B, x - 3, x + w + 3, yb - 94, 6); B.rect(x + 7, yb - 78, w - 14, 78, Dp[1]); B.rect(x + 7, yb - 78, w - 14, 3, Dp[0]); B.rect(x + 8, yb - 28, w - 16, 5, St[3]); B.rect(x - 3, yb - 4, w + 6, 4, St[4]); }
  for (const a of [282, 336]) { K.gateblocks(B, a, yb - 84, a + 18, yb, { seed: 224, ref: yb }); K.coping(B, a - 3, a + 21, yb - 90, 6); } K.bench(B, 460, yb, 40); ground(B, 6, { seed: 26 }); });

export const ITEMS = [[nightSquare, 'par_night_square', 'barracks square at night with hooded lanterns'], [chapelFar, 'par_chapel_gable', 'garrison chapel gable between barrack end and drill shed'], [bakeRow, 'par_bakehouse', 'bakehouse with oven dome, stacks and smoke'], [granaryFar, 'par_granary', 'granary with hoist beam and stair'],
  [laneBoards, 'par_lane_boards', 'lane with picket fence, notice boards and lamp posts'], [rolled(guardRow, 509), 'par_guard_row', 'guardroom row with sentry boxes and gate gap']].map(([paint, k, title]) => ({ k, title, paint }));
