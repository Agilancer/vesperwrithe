// Chainmarket parallax, part C (opaque layers 19..24): the lane stepping up its hill, the iron-gated lane mouth, the clock tower, the stall fringe, piers with lamps, wet slate.
import * as P from './_parallax_kit.mjs';
const { Tx, W, dusk, haze, foot, tone, bldg, dot, archOpen, at, lit, hash, tn, fb, ashlar, wall, belt, doorway, win, crowGable, chimney, parapet, hipRoof, slateBand, quoins, plinth, slab, cornice, lsc, LS, awning, planks, hoist, iron, ball, beam, post, chain, louvres, clockFace, lamp, signArm, wheel, Dp, St, Sk, Wd, Ir, Gd, Bz, Wx, Cd, Cp, Gr } = P;
const S = (H, o, fn) => () => { const T = Tx(H); dusk(T, H, o); fn(T, H); return T; };

// 19: a cobbled lane stepping up a hill between gables: eight 64 px house fronts climbing 14 px each then back down, a retaining wall course under each, doors at 72, stacks
export const hillLane = S(232, { cloud: 62, cs: 6, stars: 40, moon: [250, 40, 8] }, (T, H) => { const rise = [0, 1, 2, 3, 4, 3, 2, 1];
  rise.forEach((k, i) => { const x0 = i * 64 - 32, yb = H - 6 - 14 * k; ashlar(T, x0, yb, x0 + 64, H, { ref: H, t: 3.5, d: 2.6, ch: 12, bw: 24, seed: 3 + i }); for (let x = x0; x < x0 + 64; x++) T.px(x, yb, lsc(2.8, 1)); bldg(T, { x0, x1: x0 + 64, yb, n: 1, steps: 2, seed: 20 + i * 3, d: 2.0 + (i & 1) * 0.3, door: x0 + 32 - (i % 3 === 0 ? 0 : 0), doorHead: i & 1 ? 'flat' : 'seg', gwins: 0, wins: 0, chim: i % 2 ? [x0 + 48, 12] : null }); });
  haze(T, H - 150, H - 100, { k: 1.2 }); foot(T, 6); });

// 20: an iron-gated lane mouth: two arches 76 wide and 100 tall at 128 and 384, each shut by an iron grille of bars (3 wide, 8 apart) with a dim lamp, house masses either side
export const gatedLane = S(224, { cloud: 40, cs: 8, stars: 36, moon: [330, 34, 8] }, (T, H) => { const yb = H;
  for (const bx of [128, 384]) { const x0 = bx - 126, x1 = bx + 126, aw = 76, ax0 = bx - aw / 2, ax1 = bx + aw / 2;
    bldg(T, { x0, x1: ax0, yb, n: 1, roof: 'hip', h: 34, seed: bx % 7 + 3, d: 2.0, door: null, gwins: 1, wins: 1 }); bldg(T, { x0: ax1, x1, yb, n: 1, roof: 'crow', steps: 3, seed: bx % 5 + 9, d: 2.2, door: (ax1 + x1) / 2 | 0, gwins: 0, wins: 1 });
    ashlar(T, ax0 - 8, yb - 130, ax1 + 8, yb - 90, { ref: yb, t: 3.5, d: 2.0, seed: 4 }); archOpen(T, bx, yb, aw, 100, { d: 2.0 });
    for (let x = ax0 + 3; x < ax1 - 2; x += 8) for (let y = yb - 96; y < yb; y++) { const dy = (yb - 100 + aw / 2) - y; if (dy > 0 && Math.hypot(x + 0.5 - bx, dy) > aw / 2 - 1) continue; T.px(x, y, at(Ir, 1.6)); T.px(x + 1, y, at(Ir, 3)); T.px(x + 2, y, at(Ir, 1.4)); }
    for (const yy of [yb - 70, yb - 34]) iron(T, ax0, yy, ax1, yy + 3, 2.2); padlock(T, bx, yb - 40, { t: 2.2 }); lamp(T, ax1 + 14, yb - 114, { }); tone(T, ax1 + 8, yb - 118, ax1 + 22, yb - 92, 1.6); signArm(T, ax1 + 8, yb - 114, 1, 0, {}); }
  haze(T, yb - 150, yb - 100, { k: 1.0 }); foot(T, 8); });
import { padlock } from './_parallax_kit.mjs';

// 21: a clock tower on a guild hall: a slab tower 60 wide with a clock face 38 across (no hands lit), a louvred lantern and a lead cap over a stepped-gable hall either side
export const clockTower = S(256, { cloud: 78, cs: 15, stars: 44, moon: [90, 40, 9] }, (T, H) => { const yb = H, cx = 340, hw = 30;
  bldg(T, { x0: 120, x1: 310, yb, n: 2, steps: 5, seed: 61, d: 1.9, door: 215, gwins: 0, wins: 3, chim: [150, 14] }); bldg(T, { x0: 370, x1: 470, yb, n: 2, steps: 3, seed: 63, d: 2.0, door: 420, gwins: 0, wins: 2, lit: [1] }); bldg(T, { x0: 470, x1: 632, yb, n: 1, roof: 'hip', h: 34, seed: 65, d: 2.2, door: 551, gwins: 1, wins: 0 });
  ashlar(T, cx - hw, yb - 232, cx + hw, yb - 80, { ref: yb, t: 3.5, d: 1.9, seed: 62, ch: 12, bw: 26 }); quoins(T, [[cx - hw, 1], [cx + hw, -1]], yb - 232, yb - 80, yb, { w: 10, d: 1.9 }); doorway(T, cx, yb, { d: 1.9, stoop: false, head: 'seg' }); belt(T, cx - hw - 3, cx + hw + 3, yb - 90 - 20, 4, 1.9);
  clockFace(T, cx, yb - 170, 19); tone(T, cx - 22, yb - 192, cx + 22, yb - 148, 1.6); belt(T, cx - hw - 3, cx + hw + 3, yb - 140, 4, 1.9);
  ashlar(T, cx - hw - 3, yb - 244, cx + hw + 3, yb - 232, { ref: yb, t: 3.5, d: 1.9, seed: 7 }); parapet(T, cx - hw - 3, cx + hw + 3, yb - 232, 8, { ref: yb, d: 1.9, fin: [cx - hw, cx + hw] }); for (let y = yb - 226; y < yb - 206; y++) for (let x = cx - 8; x < cx + 8; x++) T.px(x, y, at(Gd, -0.5 + (1 - Math.abs((y - (yb - 216)) / 10)) * 0.5)); louvres(T, cx - 22, yb - 226, cx - 14, yb - 206);
  haze(T, yb - 210, yb - 150, { k: 1.2 }); foot(T, 8); });

// 22: the stall fringe: eight counter stalls along the foot of a dark wall, posts 8 wide to 106, awning valances ending at 92 in dull dyes, counters at 36, goods as dark shapes; a low skyline beyond
export const stallFringe = S(208, { cloud: 40, cs: 10, stars: 30 }, (T, H) => { const yb = H;
  for (let x = 0; x < W; x++) { const h = 66 + Math.round(34 * fb(x, 7)) ; for (let y = yb - 90 - h + 40; y < yb - 90; y++) T.px(x, y, at(Dp, 1.6 + (y - (yb - 90 - h + 40)) / 30 * 0.2)); }
  wall(T, 0, W, yb - 112, yb, { ref: yb, quoins: false, d: 2.8, seed: 41 }); for (let x = 0; x < W; x += 64) crowGable(T, x + 8, x + 56, yb - 112, 2, { ref: yb, sh: 9, d: 2.6 });
  const dy = ['indigo', 'moss', 'linen', 'ochre', 'indigo', 'oxblood', 'moss', 'linen'];
  for (let b = 0; b < 8; b++) { const sx = b * 64 + 2, ex = sx + 60; for (let y = yb - 92; y < yb - 36; y++) for (let x = sx + 6; x < ex - 6; x++) T.px(x, y, at(Dp, 0.3 + (y - (yb - 92)) / 56 * 0.4)); post(T, sx, yb - 106, yb, 7, 1.2); post(T, ex - 7, yb - 106, yb, 7, 1.2); slab(T, sx + 2, yb - 36, ex - 2, yb - 32, 1.6, Wd); for (let y = yb - 32; y < yb; y++) for (let x = sx + 3; x < ex - 3; x++) T.px(x, y, at(Wd, 0.9 + ((x - sx) % 12 === 0 ? -0.4 : 0))); for (let k = 0; k < 4; k++) { const gx = sx + 12 + k * 11, gh = 8 + (hash(b, k, 3) * 10 | 0); for (let y = yb - 36 - gh; y < yb - 36; y++) for (let x = gx; x < gx + 7; x++) T.px(x, y, at(Dp, 1.8 + (x > gx + 4 ? 0.5 : 0))); }
    awning(T, sx - 2, ex + 2, yb, { a: dy[b], b: 'linen', vb: 92, d: 16, noShadow: true }); tone(T, sx - 4, yb - 112, ex + 4, yb - 90, 1.3); }
  haze(T, yb - 130, yb - 60, { k: 0.8 }); foot(T, 8); });

// 23: limestone arcade piers with lamps: piers every 64 carrying round arches, a hooded lamp on an arm off every second pier (flame at 96..108, lowest edge 90), dim, a dark bay behind
export const pierLamps = S(216, { cloud: 50, cs: 2, stars: 30 }, (T, H) => { const yb = H, pw = 18;
  slateBand(T, -8, W + 8, yb - 136, 30, { hip: 0, d: 2.2 }); wall(T, 0, W, yb - 134, yb, { ref: yb, quoins: false, d: 2.5, seed: 5 }); belt(T, 0, W, yb - 108, 4, 2.2);
  for (let b = 0; b < 8; b++) { const bc = b * 64 + 32; archOpen(T, bc, yb, 64 - pw, 94, { d: 2.0 }); }
  for (let b = 0; b < 8; b++) { const px = b * 64 - pw / 2; ashlar(T, px, yb - 86, px + pw, yb - 6, { ref: yb, t: 3.5, d: 1.7, bw: 18, ch: 12, seed: 9 }); slab(T, px - 2, yb - 6, px + pw + 2, yb, 1.8, LS); slab(T, px - 2, yb - 92, px + pw + 2, yb - 86, 2.8, LS, { v: 1 }); if (b % 2 === 0) { signArm(T, px + pw, yb - 112, 1, 12, {}); lamp(T, px + pw + 13, yb - 112, {}); tone(T, px + pw - 2, yb - 116, px + pw + 20, yb - 90, 1.7); } }
  haze(T, yb - 130, yb - 50, { k: 0.9 }); foot(T, 8); });

// 24: drizzle over slate roofs, wet shine: hip roofs in a row with chimneys, rows of lit slate courses, rain in 2 x 6 px streaks slanting nowhere (straight down), a gutter line
export const wetSlate = S(200, { cloud: 80, cs: 4, top: 1.2, bot: 4.2 }, (T, H) => { const yb = H;
  [[-20, 140, 3], [120, 110, 5], [230, 140, 8], [370, 122, 12]].forEach(([x0, w, sd], i) => bldg(T, { x0, x1: x0 + w, yb, n: 1, roof: 'hip', h: 54, seed: sd, d: 2.0 + (i & 1) * 0.3, door: x0 + w / 2 | 0, gwins: w > 110 ? 1 : 0, wins: 1, chim: [x0 + 22 + (i % 2) * 40, 26] }));
  // wet shine: a lit slate row on each roof
  for (let x = 0; x < W; x++) for (const yy of [yb - 160, yb - 140]) { const c = T.get(x, yy); if (c >>> 24 && hash(x >> 3, yy, 5) > 0.55) T.px(x, yy, lit(c, 1.3)); }
  for (let i = 0; i < 90; i++) { const x = Math.floor(hash(i, 1, 17) * W), y = Math.floor(hash(i, 2, 17) * (H - 20)); for (let j = 0; j < 6; j++) { const c = T.get(x, y + j); if (c >>> 24) { T.px(x, y + j, lit(c, 0.9)); T.px(x + 1, y + j, lit(T.get(x + 1, y + j), 0.9)); } } }
  haze(T, yb - 160, yb - 80, { k: 1.4 }); foot(T, 6); });

export const C = [
  { k: 'par_hill_lane', title: 'A cobbled lane stepping up a hill between gables', paint: hillLane },
  { k: 'par_gated_lane', title: 'Two iron-gated lane mouths, dark, with dim lamps', paint: gatedLane },
  { k: 'par_clock_tower', title: 'A guild clock tower over stepped-gable halls', paint: clockTower },
  { k: 'par_stall_fringe', title: 'A fringe of counter stalls with dull awnings along a dark wall', paint: stallFringe },
  { k: 'par_pier_lamps', title: 'Limestone arcade piers with hooded lamps between', paint: pierLamps },
  { k: 'par_wet_slate', title: 'Drizzle over wet slate roofs', paint: wetSlate },
];
