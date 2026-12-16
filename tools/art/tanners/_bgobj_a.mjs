// Tanners' Steps bgobj (PAR builder). ROSTER, 10 monumental back-layer pieces, alpha, foot at the bottom centre, a step darker than what he touches;
// every doorway a frame round a 72 x 42 opening (stoops outside the jambs), every hung thing 88 or more over the floor, the moon on tops and right edges.
//  part A
//   tnb_boiler_house     the Dye Works boiler house: a Flemish-brick arcade, three coppers in their settings (two fired), louvred clerestory, a steaming ridge vent, square stack
//   tnb_drying_loft      a tall louvred drying loft over a rubble ground storey: two louvred storeys, the loading hatch and its hoist, a louvred gable
//   tnb_bark_mill        the horse bark-mill: an open shed on posts, the runner stone rolling its bed round the king post, the sweep out for the horse; bark stacked and heaped
//   tnb_stepped_terrace  three rubble houses stepping up the hill on weeping terrace walls, a flight climbing between the first and the second
//  part B
//   tnb_watch_house      the Lantern Watch house: tarred upright planking, oxblood frames, the lantern tower, the great lantern on its crook over the door
//   tnb_lime_kiln        a small lime kiln: battered rubble, its draw arch dull with heat, the charging platform reached by a flight, lime heaps by it
//   tnb_hide_yard        a hide-stretching yard: tall frames with hides laced in, before a rubble yard wall, a pit kerb and the fleshing beam
//  part C
//   tnb_cistern_tower    the cistern tower: a rubble tower with a corbelled stone cistern on top, a launder on trestles carrying water down to the vats
//   tnb_steps_gate       the Steps' gate: a rampant arch over a flight that climbs through it (80 clear over every tread), terrace walls either side
//   tnb_culvert_outfall  the dye-waste culvert: an arched mouth in the terrace wall pouring dull dye into its kerbed channel, a stair up beside it
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, St, Ls, Dp, Wd, Ir, Bk, Fc, DYE, rubble, quoins, coping, terrace, house, tannery, flight, dyeHouse, post, beam, brace, eave, gable, runner, heap, pitKerb, barkStack, stack, rim } = K;

// the boiler house: the coppers in an arcade, two of them fired, the clerestory louvres and the ridge vent breathing steam, the stack at the right
const boilerHouse = () => mk(400, 320, (T, W, H) => { const yb = H - 1, x0 = 40, w = 300;
  dyeHouse(T, { x0, w, yb, h: 126, ah: 74, bays: [[56, 74, true], [150, 74, false], [244, 74, true]], stack: [w - 22, 64, 24], splash: 'madder', seed: 5 });
  heap(T, x0 + w + 22, yb, 36, 12, { R: Bk, b: 1.6, seed: 4 }); heap(T, x0 - 14, yb, 26, 9, { R: Bk, b: 1.5, seed: 6 });
  rim(T, 0, 0, W, H); });

// the drying loft: rubble ground storey with an arched door and a shuttered window, two storeys of louvres between posts, the hatch and hoist, a louvred gable
const dryingLoft = () => mk(240, 300, (T, W, H) => { const yb = H - 1;
  tannery(T, { x0: 40, w: 160, yb, g: 92, lofts: [66, 62], door: [46, 'arch', true], wins: [[126, 'shutter']], hatch: 116, hoist: 1, roof: 'gable', rise: 36, seed: 9, span: 32 });
  rim(T, 0, 0, W, H); });

// the swingle-tree hung from the sweep's end (iron hook, a short bar, two trace chains)
const swingle = (T, x, y) => { T.vline(x, y, y + 6, Ir[2]); T.rect(x - 9, y + 6, 19, 3, (xx) => at(Wd, xx > x + 4 ? 2.6 : 1.8)); T.hline(x - 9, x + 9, y + 6, Wd[3]); for (const cx of [x - 8, x + 8]) for (let j = 9; j < 20; j++) T.px(cx + ((j >> 1) & 1), y + j, j & 1 ? Ir[3] : Ir[1]); };
// the horse bark-mill: the bark store (rubble back, bark laid in rows, a roof on posts) and the open mill shed: tie beam and braces, the king post, the runner
// stone on its iron hub rolling its kerbed bed, crushed bark heaped either side, the sweep socketed in the post and run out left (at a horse's back) for the traces
const barkMill = () => mk(410, 240, (T, W, H) => { const yb = H - 1, s0 = 10, s1 = 140, m0 = 150, m1 = 384, mc = 270;
  K.boards(T, s0, yb - 118, s1, yb - 10, { seed: 5, b: 1.4 }); rubble(T, s0, yb - 10, s1, yb, { ref: yb, seed: 5, base: 1.9, R: St, R2: Ls }); coping(T, s0, s1, yb - 12, 3, { base: 2.4, R: St }); barkStack(T, s0 + 6, yb - 90, s1 - 8, yb, { seed: 2 });
  for (const px of [s0, s1 - 6]) post(T, px, yb - 118, px + 6, yb, { b: 1.6, seed: px }); beam(T, s0 - 4, yb - 124, s1 + 4, yb - 118, { b: 1.8 }); eave(T, s0 - 8, s1 + 8, yb - 130, 6);
  for (const px of [m0, m1 - 6]) post(T, px, yb - 146, px + 6, yb, { b: 1.6, seed: px }); beam(T, m0 - 4, yb - 152, m1 + 4, yb - 146, { b: 1.8 }); eave(T, m0 - 10, m1 + 10, yb - 159, 7);
  for (const [a, c] of [[m0 + 6, m0 + 30], [m1 - 6, m1 - 30]]) brace(T, a, yb - 118, c, yb - 146); brace(T, mc - 4, yb - 128, mc - 26, yb - 146); brace(T, mc + 4, yb - 128, mc + 26, yb - 146);
  heap(T, m0 + 40, yb - 14, 46, 14, { R: Bk, b: 2.1, seed: 3 }); heap(T, m1 - 40, yb - 14, 40, 12, { R: Bk, b: 2.2, seed: 8 });
  pitKerb(T, mc - 92, mc + 94, yb, 14); post(T, mc - 4, yb - 146, mc + 4, yb - 14, { b: 1.9 });
  beam(T, m0 - 70, yb - 58, mc - 4, yb - 52, { b: 2 }); swingle(T, m0 - 62, yb - 52);
  runner(T, mc + 10, yb - 14 - 36, 36); heap(T, mc + 10, yb - 14, 88, 6, { R: Bk, b: 2.6, seed: 9 });
  heap(T, s1 + 4, yb, 30, 10, { R: Bk, b: 2, seed: 5 });
  rim(T, 0, 0, W, H); }, { cap: 88 });

// three houses stepping up the hill: the first on the lane, a flight of three (16 rise) up its terrace wall to the second, the third a terrace higher;
// each house its own: brown rubble with an eave and stack, a dark lime-washed front with dye run down it, a grey gritstone gable end with a shuttered window
const steppedTerrace = () => mk(418, 320, (T, W, H) => { const yb = H - 1, y2 = yb - 48, y3 = yb - 80;
  terrace(T, 300, 412, y3, y2, { seed: 9, wstep: 40, wo: 18, wq: 0.3, dyes: ['murrey', 'weld'] });
  terrace(T, 122, 412, y2, yb, { seed: 4, wstep: 44, wo: 74, wq: 0.35, dyes: ['madder', 'woad', 'weld'] });
  house(T, { x0: 6, w: 112, yb, g: 90, u: 82, door: [36, 'lintel', true], wins: [[88, 'dark'], [32, 'shutter', false, 1], [86, 'dark', true, 1]], roof: 'eave', stack: [92, 30, 14], seed: 11, base: 2 });
  flight(T, 128, yb, 188, y2, { rise: 16, rh: 36, every: 1, seed: 4 });
  house(T, { x0: 192, w: 102, yb: y2, g: 90, u: 82, door: [32, 'lintel', true], wins: [[78, 'dark'], [52, 'shutter', false, 1]], wash: [2, 100, [[18, y2 - 60, 40, 'woad'], [60, y2 - 64, 46, 'woad'], [88, y2 - 58, 34, 'madder']]], rise: 32, seed: 12 });
  house(T, { x0: 300, w: 110, yb: y3, g: 88, u: 80, door: [70, 'arch', true], wins: [[26, 'dark'], [30, 'dark', false, 1], [80, 'shutter', false, 1]], rise: 34, stack: [20, 22, 12], seed: 13, R: St, R2: Ls, base: 2.9 });
  rim(T, 0, 0, W, H); }, { cap: 88 });

export const ITEMS = [
  { k: 'tnb_boiler_house', title: 'The Dye Works boiler house: three coppers in a Flemish-brick arcade (two fired), louvred clerestory, steaming ridge vent, square stack', paint: boilerHouse },
  { k: 'tnb_drying_loft', title: 'A tall louvred drying loft over a rubble ground storey, the loading hatch and its hoist, a louvred gable', paint: dryingLoft },
  { k: 'tnb_bark_mill', title: 'The horse bark-mill: the runner stone rolling its bed round the king post under an open shed, the sweep out for the horse, the bark store', paint: barkMill },
  { k: 'tnb_stepped_terrace', title: 'Three rubble houses stepping up the hill on weeping terrace walls, a flight climbing between the first and the second', paint: steppedTerrace },
];
