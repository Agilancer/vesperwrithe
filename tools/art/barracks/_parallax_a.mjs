// Barracks parallax, part A (opaque layers 1..9): the far barrack block, the parade ground with its flagstaff, the stable range, the officers' row, the curtain wall and parade gate, the mess hall front,
// the cookhouse stack, the stair-gallery barrack, the moon over the roofs. Every wall is ONE material family; bays differ in width, doors in kind, rhythm is broken; far lights are dim embers.
import * as P from './_parallax_kit.mjs';
const { FB, K, W, strip, bl, pdoor, pwin, glow, smoke, ground, cloud, haze, at, hash, pn, fb, lit, Dp, St, Ir, Cd, Sk, Dl, Lm, Ea, Dt, Rg, Tb, Hs, Bn, Ru } = P;

// 1: a far two-storey barrack block: shuttered windows in uneven runs, a taller stair tower breaking the rhythm, one lit pane in six, a low annex of boards at the right
export const blockFar = strip(240, { top: 0.9, bot: 4.2, moon: [452, 40, 8], stars: 34, clouds: [[104, 18, 4]] }, { t: 0.42 }, (B, H) => { const yb = H - 6;
  bl(B, 6, 322, yb, { st: [86, 80], seed: 1, stacks: [[70, 18, 30], [214, 18, 34]], doors: [[56, 'lintel', 40, true], [176, 'timber']], wins: [[100, 0, 'bars'], [134, 0, 'shut'], [232, 0, 'half'], [292, 0, 'slit'],
    [24, 1, 'shut'], [52, 1, 'half'], [118, 1, 'shut'], [146, 1, 'pane', true], [214, 1, 'shut'], [250, 1, 'shut'], [296, 1, 'half']] });
  const t = bl(B, 322, 402, yb, { st: [86, 80, 26], seed: 3, doors: [[362, 'arch', 40, true]], wins: [[362, 1, 'shut']] }); bl(B, 402, 500, yb, { st: [70], seed: 5, mat: 'deal', top: 'eave', doors: [[440, 'timber']], wins: [[478, 0, 'shut']] }); ground(B, 6); });

// 2: the parade ground at dusk: a long rubble drill-yard wall behind, a flagstaff with colours, a sentry box, chalk lines broken across the gravel
export const paradeFlag = strip(200, { top: 1.0, bot: 4.0, moon: [64, 34, 8], stars: 28, clouds: [[96, 14, 6]] }, { t: 0.4, target: Cd[3] }, (B, H) => { const yb = H - 4;
  bl(B, 0, 220, yb - 22, { st: [82], seed: 6, mat: 'rub', top: 'cop', doors: [[96, 'arch', 40]], wins: [] }); bl(B, 220, 330, yb - 22, { st: [84], seed: 7, mat: 'ash', doors: [[272, 'timber']], wins: [[236, 0, 'bars'], [310, 0, 'shut']], stacks: [[250, 14, 24]] }); bl(B, 330, 512, yb - 22, { st: [82], seed: 8, mat: 'rub', top: 'cop', doors: [[420, 'lintel', 40, true]] });
  K.ashlar(B, 364, yb - 22 - 70, 388, yb - 22, { seed: 9, ref: yb - 22 }); K.coping(B, 362, 390, yb - 22 - 74, 4); B.rect(369, yb - 22 - 60, 14, 60, Dp[1]);
  const cx = 256, top = 14; for (let y = top; y < yb - 22; y++) { const w = 4 + Math.round(2 * (y - top) / (yb - top)); for (let i = 0; i < w; i++) B.px(cx - (w >> 1) + i, y, i === 0 ? Dl[0] : i === w - 1 ? Dl[3] : Dl[2]); } B.rect(cx - 12, top + 22, 25, 3, Dl[3]); P.banner(B, cx + 3, top + 26, 14, 40, [Tb, Hs], { i: 0 }); P.banner(B, cx - 17, top + 26, 13, 34, [Hs, Tb], { i: 0 }); B.rect(cx - 3, top - 5, 6, 5, K.Br[4]);
  ground(B, 24, { seed: 3 }); for (const [y, off] of [[yb - 9, 0], [yb - 16, 30]]) for (let x = off; x < W; x += 44) { const l = 24 + (hash(x, y, 2) > 0.5 ? 6 : 0); B.rect(x, y, l, 2, Lm[3]); } B.rect(0, yb - 22, W, 2, Dt[1]); });

// 3: a stable range: three half-door bays of unequal spacing under a loft row, then a hay barn end with a big gable and a hoist beam
export const stableRange = strip(196, { top: 1.0, bot: 4.2, moon: [462, 36, 8], stars: 30 }, { t: 0.4 }, (B, H) => { const yb = H - 5, loft = 58;
  const r = bl(B, 6, 262, yb, { st: [88, loft], seed: 11, mat: 'deal', top: 'eave', doors: [[44, 'timber', 38], [124, 'timber', 42], [222, 'timber', 40]] }); for (const cx of [90, 172, 244]) K.hatch(B, cx, r.fy[1] - 44, { shut: true, w: 20, h: 22 }); K.hatch(B, 24, r.fy[1] - 44, { shut: true, w: 20, h: 22 });
  bl(B, 292, 460, yb, { st: [92], seed: 12, mat: 'deal', top: 'gable', ga: 54, doors: [[360, 'timber', 70]], rail: -1 }); K.hatch(B, 376, yb - 92 - 38, { shut: true, w: 20, h: 22 }); K.beam(B, 376 - 10, 376 + 28, yb - 92 - 52, 4); B.rect(404, yb - 92 - 52, 3, 8, Dl[1]);
  for (const [a, b] of [[76, 100], [146, 198]]) { B.rect(a, yb - 30, b - a, 3, Dl[3]); K.post(B, a, yb - 32, yb, 3); K.post(B, b - 3, yb - 32, yb, 3); } ground(B, 5, { seed: 4 }); });

// 4: an officers' row: four lime-washed houses of unequal width and height, each a door beside a window (or a pair), chipped to stone at the plinth, ridge stacks between
export const officersRow = strip(224, { top: 0.9, bot: 4.2, moon: [74, 38, 8], stars: 26, clouds: [[110, 16, 8]] }, { t: 0.3, target: FB[3] }, (B, H) => { const yb = H - 6;
  bl(B, 4, 128, yb, { st: [86, 78], seed: 21, mat: 'lime', stacks: [[40, 16, 28]], doors: [[34, 'relieve', 40, true]], wins: [[78, 0, 'pane'], [106, 0, 'shut'], [34, 1, 'pane'], [78, 1, 'shut', true], [106, 1, 'pane']] });
  bl(B, 134, 226, yb, { st: [88], seed: 22, mat: 'lime', top: 'gable', ga: 36, doors: [[210, 'lintel', 38]], wins: [[160, 0, 'pane'], [186, 0, 'shut']], stacks: [[150, 14, 22]] });
  bl(B, 232, 380, yb, { st: [86, 80], seed: 23, mat: 'lime', stacks: [[262, 16, 26], [350, 16, 30]], doors: [[300, 'quoin', 40, true]], wins: [[256, 0, 'shut'], [340, 0, 'pane'], [256, 1, 'pane'], [300, 1, 'shut'], [340, 1, 'half']] });
  bl(B, 386, 506, yb, { st: [84, 76], seed: 24, mat: 'lime', doors: [[420, 'lintel', 40, true]], wins: [[460, 0, 'pane'], [486, 0, 'shut'], [420, 1, 'shut'], [460, 1, 'pane'], [486, 1, 'pane']] }); ground(B, 6, { seed: 6 }); });

// 5: the curtain wall and the parade gate, far: big rusticated blocks, a segmental gateway 96 x 70 with no portcullis, a lit guard-room pane over it, slit lights, a few plain coping blocks
export const curtainGate = strip(214, { top: 0.9, bot: 4.1, moon: [430, 34, 8], stars: 30 }, { t: 0.18, target: Cd[3] }, (B, H) => { const yb = H - 6;
  K.gateblocks(B, 30, yb - 118, 482, yb, { seed: 31, ref: yb }); K.coping(B, 28, 484, yb - 124, 6); K.blocksTop(B, 30, 130, yb - 124, { w: 18, g: 30, h: 8 }); K.blocksTop(B, 300, 482, yb - 124, { w: 18, g: 34, h: 8 });
  K.gateblocks(B, 482, yb - 150, 542, yb, { seed: 35, ref: yb }); K.coping(B, 479, 545, yb - 156, 6); K.win(B, 512, yb - 120, { kind: 'slit', h: 30 }); K.win(B, 512, yb - 70, { kind: 'slit', h: 30 });
  K.door(B, 200, yb, { kind: 'arch', w: 96, h: 70, jw: 12, rise: 11, ringT: 11 }); K.win(B, 200, yb - 132 + 12, { w: 24, h: 32, kind: 'pane' }); glow(B, 193, yb - 132 + 12 + 22);
  for (const x of [58, 118, 142, 322, 404, 438]) K.win(B, x, yb - 94 - (x % 3) * 3, { kind: 'slit', h: 30 }); K.gateblocks(B, 400, yb - 124 - 30, 436, yb - 124, { seed: 33, ref: yb - 124 }); K.coping(B, 397, 439, yb - 124 - 35, 5); K.win(B, 418, yb - 124 - 24, { kind: 'slit', h: 20 }); ground(B, 6, { seed: 7 }); });

// 6: the mess hall front: long panes under one eave (three of them dim-lit), a double door, a cookhouse annex with a tall brick stack, a second lower hall to the left
export const messFront = strip(210, { top: 1.0, bot: 4.2, moon: [86, 40, 8], stars: 28, clouds: [[100, 16, 3]] }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  bl(B, 2, 112, yb, { st: [80], seed: 41, mat: 'ash', stacks: [[40, 14, 20]], doors: [[84, 'lintel', 38, true]], wins: [[34, 0, 'bars']] });
  bl(B, 118, 400, yb, { st: [88], seed: 42, mat: 'ash', base: 3.9, doors: [[260, 'lintel', 64, true]] }); for (const [cx, lt] of [[132, 0], [160, 1], [196, 0], [330, 0], [358, 1], [386, 0]]) { K.win(B, cx, yb - 74, { w: 24, h: 32, kind: 'pane' }); if (lt) glow(B, cx - 6, yb - 74 + 20); }
  bl(B, 404, 500, yb, { st: [84], seed: 43, mat: 'brick', stacks: [[462, 26, 100]], doors: [[430, 'timber', 40]], wins: [[480, 0, 'bars']] }); ground(B, 6, { seed: 8 }); });

// 7: the cookhouse: a brick range with a tall banded stack and a short one, smoke leaning off to the right, a coal hatch, sacks; a stone wash-house gable beside it
export const cookStack = strip(256, { top: 0.8, bot: 4.1, moon: [300, 56, 9], stars: 24, clouds: [[90, 22, 2]] }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  bl(B, 20, 296, yb, { st: [86], seed: 51, mat: 'brick', top: 'cop', stacks: [[244, 30, 128], [94, 16, 28]], doors: [[64, 'relieve', 40, true]], wins: [[134, 0, 'bars', true], [178, 0, 'bars']] });
  smoke(B, 244, yb - 86 - 4 - 128 - 6, 100, { seed: 3, drift: 0.9, r0: 5, r1: 16 }); smoke(B, 94, yb - 86 - 4 - 28 - 6, 50, { seed: 8, drift: 0.8, r0: 4, r1: 10 });
  K.deal(B, 230, yb - 22, 270, yb, { seed: 5, ref: yb, rail: -1, kick: 0 }); B.rect(226, yb - 24, 48, 3, Dl[3]); for (const [x, w] of [[136, 22], [160, 20]]) K.sack(B, x, yb, w, 20);
  bl(B, 330, 440, yb, { st: [84, 40], seed: 52, mat: 'ash', top: 'gable', ga: 40, doors: [[386, 'arch', 40, true]], wins: [[352, 1, 'slit'], [420, 0, 'bars']] }); ground(B, 6, { seed: 9 }); });

// 8: a stair-tower gallery barrack: a timber gallery on brackets across the upper storey, upper doors on the deck, a stair on stringers at the right, a lantern post, a stone tower at the left
export const stairGallery = strip(236, { top: 0.9, bot: 4.2, moon: [452, 44, 8], stars: 32 }, { t: 0.4 }, (B, H) => { const yb = H - 6;
  const t = bl(B, 6, 92, yb, { st: [92, 80, 20], seed: 61, doors: [[48, 'arch', 40, true]], wins: [[48, 1, 'slit']], top: 'cop' });
  const r = bl(B, 92, 392, yb, { st: [92, 80], seed: 62, doors: [[138, 'timber', 40], [296, 'lintel', 40]], wins: [[190, 0, 'shut'], [236, 0, 'bars'], [344, 0, 'shut'], [190, 1, 'pane'], [236, 1, 'half', true], [344, 1, 'shut']], stacks: [[260, 16, 28]] });
  for (const cx of [138, 296]) pdoor(B, cx, r.fy[1] - 1, cx === 138 ? 'lintel' : 'timber', { w: 40, jw: 5 });
  K.gallery(B, 96, 386, r.fy[1] - 1, { pitch: 56, gaps: [[112, 168], [270, 326]] }); K.stair(B, 456, yb, 6, -1); K.lampPost(B, 410, yb, 116, false); ground(B, 6, { seed: 10 }); });

// 9: a low moon over the barrack roofs: a big moon on the horizon, cloud ridges, long slate roofs seen end-on and edge-on with stacks and smoke, a few dim panes beneath
export const moonRoofs = strip(176, { top: 1.2, bot: 4.4, moon: [330, 66, 15], stars: 26, y1: 130, clouds: [[96, 12, 4], [128, 10, 9]] }, { t: 0.5, target: Cd[3] }, (B, H) => { const yb = H - 4;
  const roof = (x0, x1, yw, rh, ins, sd) => { B.poly([[x0 - 3, yw], [x0 + ins, yw - rh], [x1 - ins, yw - rh], [x1 + 3, yw]], (x, y) => { const k = Math.floor((yw - y) / 4); return at(Ir, 1.2 + (hash(Math.floor(x / 22), k, sd) > 0.75 ? 0.5 : 0) - ((yw - y) % 4 === 0 ? 0.6 : 0)); }); K.ashlar(B, x0, yw, x1, yb, { seed: sd, ref: yb, base: 3.2 }); };
  roof(0, 170, yb - 50, 34, 16, 71); roof(176, 300, yb - 56, 38, 24, 72); roof(306, 470, yb - 46, 32, 12, 73); roof(474, 520, yb - 52, 30, 14, 74);
  for (const [cx, h, yt] of [[50, 26, yb - 84], [118, 22, yb - 84], [220, 30, yb - 94], [380, 26, yb - 78], [440, 22, yb - 78]]) K.stack(B, cx, yt + 4, 14, h, { seed: cx });
  smoke(B, 220, yb - 94 - 30 - 4, 40, { seed: 2, drift: 0.9, r1: 8 }); smoke(B, 50, yb - 84 - 26, 34, { seed: 6, drift: 0.9, r1: 7 });
  for (const x of [22, 70, 118, 206, 252, 330, 392, 452]) { K.win(B, x + 14, yb - 34, { w: 18, h: 26, kind: hash(x, 1, 3) > 0.5 ? 'shut' : 'pane' }); } glow(B, 400, yb - 22); K.door(B, 160, yb, { kind: 'lintel', h: 68, w: 38, jw: 6 }); K.door(B, 346, yb, { kind: 'timber', h: 68, w: 40 }); ground(B, 4, { seed: 11 }); });

export const ITEMS = [blockFar, paradeFlag, stableRange, officersRow, curtainGate, messFront, cookStack, stairGallery, moonRoofs].map((f, i) => ({ k: ['par_block_far', 'par_parade_flag', 'par_stable_range', 'par_officers_row', 'par_curtain_gate', 'par_mess_front', 'par_cook_stack', 'par_stair_gallery', 'par_moon_roofs'][i], title: ['far two-storey barrack block with stair tower', 'parade ground with flagstaff and chalk lines', 'stable range with loft hatches and hay barn', "officers' row of lime-washed houses", 'curtain wall with parade gate', 'mess hall front with long panes', 'cookhouse with tall brick stack and smoke', 'stair-tower gallery barrack', 'low moon over barrack roofs and smoke'][i], paint: f }));
