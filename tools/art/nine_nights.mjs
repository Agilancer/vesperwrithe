// The slide that is not in the set (src/prologue.js): the sickroom, two hundred years ago. A child in a cot; at her head the healer the sick walked
// days to, who had no horns then and no crown, only the nose; across the bed from him Lisandra, whom he was to marry; and nine candles on the sill, one a
// night. The ninth was never lit: it was morning. Nothing in it is a joke, and nothing of it is Tessariel's.
//   nine / nine_d       the room by candle light; and as the sun comes up, when the panes keep the colours of the only other coloured slide, the morning
//   nine_bed / _bed_d   the cot and the child, laid over whoever sits behind it; by night her head is kid_0 .. kid_8, one for each candle there is
//   nh_*, nl_*          him and her: w watching, b bowed; _d by the dawn
//   *_x                 the same when he has put the morning out: no candle, no sun, the last grey of the night on one edge of things
// The candles are bare here; their flames are the scene's (sill: where each wick is).
import { Img, clamp, lerp, hash, vnoise, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H, INK } from './palette.mjs';
import { Town, M, ST, OAK } from './town_light.mjs';
import { inRect } from './town_build.mjs';
import { rect as quad, worn, inPoly } from './woods_works.mjs';
import * as T from './town_goods.mjs';
import { B0, G, ANK, mat, standOf, drawLeg, drawTrunk, drawArm, drawNeck, cloths, frameOf } from './folk/body.mjs';
import { HEADS, makeHead, holdOf } from './folk/heads.mjs';
import { clip, dress } from './folk/moves.mjs';
import { headOn, drape } from './folk_people.mjs';
import { VELSCOUR, LOOKS } from './velscour_man.mjs';
import { slide, morning, SW, SH, FLOOR } from './lantern.mjs';
import { LAMP } from '../../src/tint.js';
const { sin, abs, max, min, floor, round, hypot, PI } = Math;

// ---------------------------------------------------------------- the two of them
// His own face (velscour_man.mjs), with the hair of his head where the circlet and the horns are now
{ const V = HEADS.velscour, rows = V.px.split('\n').map((r) => r.trim()).filter(Boolean); HEADS.healer = { rise: 6, fold: 0, faces: { blink: V.faces.blink, hurt: V.faces.hurt, shut: V.faces.blink }, px: ['...................', '...................', '.......234432......', '.....2345544332l...', '...12345544332sll..', ...rows.slice(5)].join('\n') }; }
// (hers: brown hair drawn back off her brow and her ear, and a plait of it over her shoulder)
HEADS.lisandra = { rise: 0, px: `
    ......234432......
    ....2345554432....
    ...234544433llL...
    ...23443322lllLL..
    ..2344322smlrrrL..
    ..2343221smllweL..
    ..3454321slmllLLl.
    ..2345432.smlllL..
    ...234543.asmlNM..
    ....23454..asmll..
    .....2345..aasm...
    .....34543........
    ......2345........
    ......3454........
    .......234........
    .......12.........` };
const SK = F.cream, HAIR = F.black, robe = mat([F.apron[0], F.apron[1], F.apron[2], F.apron[3], F.apron[4]], 2), linen = mat(A.linen, 3), gown = mat(A.linen, 2), shoe = mat(H.leather, 1);
const lone = (I) => { const O = Img.from(I); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) if (I.get(x, y)) { let n = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if ((a || b) && I.get(x + a, y + b)) n++; if (n < 3) O.px(x, y, 0); } return O; };   // what hangs by a thread or by nothing is dropped
// a slide has eight browns: a picture graded by its steps. fn(i, x, y): which step a pixel of step i is to be (colours that are not the lamp's are left)
const TONE = LAMP.map(([r, g, b]) => (0xff000000 | (b << 16) | (g << 8) | r) >>> 0), STEP = new Map(TONE.map((c, i) => [c, i]));
const grade = (I, fn) => { const O = Img.from(I); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) { const i = STEP.get(I.get(x, y) >>> 0); if (i !== undefined) O.px(x, y, TONE[clamp(round(fn(i, x, y)), 0, 7)]); } return O; };
const seat = (B, h, o) => ({ seat: [h, 8], hip: [0, h + 3.4 - standOf(B)], lean: 12, yaw: 36, yawP: 22, fn: [11, ANK, 0], ff: [15, ANK, 0], hd: 9, face: 'n', cw: 0, fl: 0, ...o });
const healer = { B: { ...VELSCOUR.B, hunch: 1.6 }, skin: mat(SK, 3), neck: 2.1, headU: -2.6, legs: { R: mat(E.wood, 1), boot: shoe, kind: 'tall' }, cloth: { skirt: { n: 12, kn: 8, a0: -150, a1: 160, u: 3.6, rf: 4.8, rs: 6.2, fl: 0.5, off: 0.8, drop: () => 24, group: G.apron, bias: 0.4 } }, size: [128, 128, 56, 108] };
healer.head = makeHead('healer', { ...LOOKS, skin: [SK[1], SK[2], SK[3], SK[4], SK[5] ?? SK[4]], hair: [HAIR[1], HAIR[2], HAIR[3], HAIR[4], F.grey[3]], lipN: SK[1], lipM: SK[0], lip: SK[2], eye: [A.ivory[4], F.black[0]] });
healer.draw = (V, g, p) => {
  drawLeg(V, g, g.legF, true, healer.legs); drawLeg(V, g, g.legN, false, healer.legs); cloths(V, p, healer, 'skirt', drape(robe, { pl: 2.4 }), G.apron, { bias: 0.4 });
  drawTrunk(V, g, p, ({ u, as, v }) => (u > 3 && u < 4.6 ? H.leather[v > 0.5 ? 3 : 2] : u > 6 && as < (u - 6) * 0.34 ? linen(v) : robe(v)));
  const arm = { S: linen, kind: 'rolled', skin: mat(SK, 3), hand: [SK[1], SK[2], SK[3], SK[4], SK[5] ?? SK[4]] };
  drawArm(V, g, g.armF, true, { ...arm, shape: p.handF || 'open', front: true, z: p.zF }); drawArm(V, g, g.armN, false, { ...arm, shape: p.handN || 'open', z: p.zN }); drawNeck(V, g, mat(SK, 3), 2.1); headOn(V, g, p, healer);
};
const LB = { ...B0, torso: 15.8, shr: 6.7, shu: 2.2, ua: 8.4, fa: 7.9, cw: 0.88, cd: 0.9, ww: 0.7, wd: 0.76, hipw: 1.04, hipd: 1.08, bust: 1.3, arm: 0.82, leg: 0.9, thi: 15.4, shi: 14.8, hr: 3, hunch: 0.6, foot: 0.9, belly: 0 };
const lis = { B: LB, skin: mat(SK, 3), neck: 1.9, headU: -0.6, legs: { R: gown, boot: shoe, kind: 'tall', robe: true }, cloth: { skirt: { n: 12, kn: 8, a0: -150, a1: 160, u: 3.6, rf: 4.8, rs: 6.2, fl: 0.5, off: 0.8, drop: () => 26, group: G.apron, bias: 0.4 } }, size: [128, 128, 56, 108] };
lis.head = makeHead('lisandra', { skin: [SK[1], SK[2], SK[3], SK[4], SK[5] ?? SK[4]], hair: [OAK[0], OAK[0], OAK[1], OAK[1], OAK[2]], brow: OAK[0], lipN: SK[2], lipM: A.crimson[2] });
lis.draw = (V, g, p) => {
  cloths(V, p, lis, 'skirt', drape(gown, { pl: 2.4 }), G.apron, { bias: 0.4 }); drawTrunk(V, g, p, ({ u, as, v }) => (u > 3 && u < 4.4 ? H.leather[2] : u > 13.4 && as < (u - 12.6) * 0.8 ? mat(SK, 3)(v) : gown(v)));
  const arm = { S: gown, kind: 'rolled', skin: mat(SK, 3), hand: [SK[1], SK[2], SK[3], SK[4], SK[5] ?? SK[4]] };
  drawArm(V, g, g.armF, true, { ...arm, shape: p.handF || 'open', front: true, z: p.zF }); drawArm(V, g, g.armN, false, { ...arm, shape: p.handN || 'open', z: p.zN }); drawNeck(V, g, mat(SK, 3), 1.9); headOn(V, g, p, lis);
};
const still = (S, pose) => { const c = dress(S, clip([[pose, 30], [pose, 30]], { loop: true })), { F: Fr } = frameOf(S, c.frames[1].pose, S.size); return { img: Fr.img, ox: Fr.ox, oy: Fr.oy }; };
// the light on one of them: which way it comes from (dx -1 from the left), how strong; an edge a step up where it falls, the far side a step down. It is a slide: steps of lamp-brown
function lit(p, dx, dy, k) { const O = Img.from(p.img), I = p.img; for (let y = 1; y < I.h - 1; y++) for (let x = 1; x < I.w - 1; x++) { const c = I.get(x, y); if (!c || c === INK) continue; const open = !I.get(x + dx, y) || I.get(x + dx, y) === INK || !I.get(x, y + dy) || I.get(x, y + dy) === INK; const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255, m = open ? k : 0.86; const L = r * 0.3 + g * 0.59 + b * 0.11, q = (v) => min(255, round((v * 0.4 + L * 0.6) * m)); O.px(x, y, (0xff000000 | (q(b) << 16) | (q(g) << 8) | q(r)) >>> 0); } return { ...p, img: O }; }
const turned = (p) => ({ img: p.img.flipX(), ox: p.img.w - 1 - p.ox, oy: p.oy });

// ---------------------------------------------------------------- the room
const f = FLOOR, WINX = 112, WINW = 108, WINY = 14, SILL = 74, COT = [92, 200], TOPY = f - 27;
export const HIM = [68, f], HER = [150, f], CANDLES = Array.from({ length: 9 }, (_, i) => [WINX + 9 + i * 11, SILL - 5 - round(i * 1.15)]);   // the wicks: the first nights' are stubs
const pane = (day) => ({ W: SW, H: SH, FLY: f, back: new Img(SW, SH), tiles: new Img(SW, SH), front: new Img(SW, SH), lights: [], smoke: [], moon: day ? 0.3 : 0, lamps: day ? [{ x: WINX + 74, y: 58, z: 40, r: 170, k: 1.35 }] : [{ x: WINX + 44, y: SILL - 8, z: 24, r: 92, k: 1.2 }] });
const brown = (c) => { const i = new Img(1, 1); i.px(0, 0, c); return slide(i, { scarf: false }).get(0, 0); };   // one colour, as a slide has it
// (the morning's colours, taken from its picture: the sun, its three rings, gold, peach, rose; the hills far and near)
function dawnPane() {
  const V = morning(1), at = (x, y) => V.get(x, y), C = { sun: at(234, 94), r0: at(234, 66), r1: at(234, 50), r2: at(234, 30), gold: at(100, 80), peach: at(20, 50), rose: at(60, 8), far: at(90, 133), mid: at(200, 140), near: at(128, 150) }, I = new Img(WINW, SILL - WINY), cx = 74, cy = 40;
  for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) { const d = hypot(x + 0.5 - cx, y + 0.5 - cy), st = y + (vnoise(x / 16, y / 2.6, 3) - 0.5) * 12, hill = 47 + sin(x / 17) * 1.6 - (x < 30 ? (30 - x) * 0.14 : 0), near = 53 + sin(x / 9 + 2) * 1.3 - (hash(x >> 1, 5) > 0.55 ? 1 + floor(hash(x >> 1, 6) * 2) : 0);
    I.px(x, y, y > near ? C.near : y > hill + 3 ? C.mid : y > hill ? C.far : d < 8 ? C.sun : d < 12.5 ? C.r0 : d < 18 ? C.r1 : d < 26 ? C.r2 : st > 30 ? C.r2 : st > 19 ? C.gold : st > 8 ? C.peach : C.rose); }
  return I;
}
const isBar = (x, y) => ((x - WINX) % 27 < 2 && x > WINX + 2) || (y - WINY) % 20 > 17, inPane = (x, y) => y >= WINY && y < SILL && x >= WINX && x < WINX + WINW, DADO = SILL + 11;
export function room(day) {
  const P = pane(day), I = P.back;
  { const K = new Town(P, 0, 0, SW, f); K.field([0, 0, SW, f], () => true, () => -12, { ...M.lime, b: day ? 1.3 : 0.7, amp: 0.8 }, { t: (a, b) => (b > f - 30 ? -0.5 : 0) }); for (const x of [4, 98, 226, 276]) K.slab(quad(x, 0, 7, f), M.oak, { z: -4, bev: 1.6 }); for (const y of [4, f - 5]) K.slab(quad(0, y, SW, 6), M.oak, { z: -2, bev: 1.4 }); K.put(); }
  // the window: a frame, a stone sill with the candles on it. What is seen through it is laid in after (`panes`)
  { const K = new Town(P, WINX - 8, WINY - 8, WINW + 18, SILL - WINY + 22), X = 8, Y = 8, h = SILL - WINY; K.slab((a, b) => inRect(X - 6, Y - 6, WINW + 12, h + 8)(a, b) && !inRect(X, Y, WINW, h)(a, b), M.oak, { box: [0, 0, WINW + 18, h + 14], z: 4, bev: 1.8 }); K.slab(quad(X - 8, Y + h, WINW + 16, 6), M.dressed, { z: 14, bev: 1.6 }); K.put('back', { tidy: false }); }
  // on the wall by his head: a shelf of what a healer has; a bunch of something hung to dry
  { const K = new Town(P, 14, 30, 70, 54); K.slab(quad(4, 34, 56, 3.4), M.oak, { z: 10, bev: 1.2 }); for (const a of [10, 52]) K.slab([[a, 37], [a + 4, 37], [a, 44]], M.oak, { z: 6, bev: 1 }); let x = 7; for (const [w, h, m] of [[7, 13, M.bronze], [6, 9, M.dressed], [9, 16, M.oak], [6, 11, M.bronze], [8, 8, M.dressed], [6, 14, M.oak]]) { K.slab(worn(inRect(x, 34 - h, w, h), x, 0.5), m, { box: [x - 1, 34 - h - 1, x + w + 1, 35], z: 14, bev: 2, h: 2.6 }); K.slab(quad(x + 1.4, 34 - h - 2.4, w - 2.8, 2.6), M.pale, { z: 14, bev: 0.8 }); x += w + 2.4; } K.put('back', { tidy: false }); }
  { const K = new Town(P, 238, 20, 34, 54); for (const [a, l] of [[8, 30], [15, 36], [23, 28]]) { K.timber(a, 2, a, l * 0.4, 1.4, M.oak, { z: 6, wob: 0 }); K.slab(worn(inPoly([[a - 1.4, l * 0.4], [a + 1.4, l * 0.4], [a + 4, l], [a - 4, l]]), a, 1.2), { ...M.mossy, tex: 'cloth' }, { box: [a - 6, l * 0.4 - 1, a + 6, l + 2], z: 9, bev: 2 }); } K.slab(quad(2, 1, 28, 3), M.oak, { z: 4, bev: 1 }); K.put('back', { tidy: false }); }
  { const K = new Town(P, 0, f, SW, 22); for (let y = 0, i = 0; y < 22; i++) { const h = 5 + i * 2; for (let x = -20 + (i * 37) % 30; x < SW; x += 62) K.slab(quad(x, y, 61, h - 0.6), M.plank, { z: 2, bev: 0.9, h: 1, t: hash(x, i) * 0.8 - 0.4 }); y += h; } K.put(); }
  T.stool(P, HIM[0] - 10, f, 18); T.stool(P, HER[0] - 8, f, 18);
  // through the glass: night, or a small sunrise in the colours of the lantern's own morning (src/tint.js: nothing else of a slide keeps its colours)
  const O = slide(I, { scarf: false }), D = day ? dawnPane() : null;
  for (let y = WINY; y < SILL; y++) for (let x = WINX; x < WINX + WINW; x++) { const bar = isBar(x, y); O.px(x, y, bar ? (D ? OAK[1] : brown(OAK[1])) : D ? D.get(x - WINX, y - WINY) : brown(hash(x, y, 7) > 0.996 ? E.sky[7] : E.sky[y > SILL - 16 ? 3 : 2])); }
  // the light falls where it can. The sill stands out from the wall and keeps it in shadow; the wall about a bright window is the dark side of it; what comes in lies on the floor, slanting
  // (a rail runs round the wall under the sill, and the boards below it are the dark of the room: whoever sits there is seen against them)
  { const G = grade(O, (i, x, y) => { if (y >= f) { const u = (x - (y - f) * 1.1 - 118) / 27, on = day && u > 0 && u < 4 && u % 1 > 0.1; return on ? i + 2 : i - (day ? 0 : 1); }
      if (y < SILL + 6 && x > WINX - 9 && x < WINX + WINW + 9) return i; if (y >= DADO && y < DADO + 3) return y === DADO ? (day ? 4 : 3) : y === DADO + 1 ? 2 : 0; if (y >= DADO) return y > f - 8 ? min(i, 3) : (x + 7) % 19 === 0 ? 1 : 2; if (y >= SILL + 6 && x > WINX - 10 && x < WINX + WINW + 10) return 1; return day ? min(i, 4) : i; });
    O.blit(G, 0, 0); }
  // the candles, over the glass: bare wax, each on its own puddle, the ninth with a clean white wick
  const wax = day ? [OAK[1], OAK[3], F.cream[3]] : [OAK[3], F.cream[2], F.cream[4]], TW = wax.map(brown);
  CANDLES.forEach(([x, y], i) => { for (let b = y + 2; b < SILL; b++) for (let a = -1; a <= 1; a++) O.px(x + a, b, TW[a + 1]); if (i < 8) { O.px(x - 2, SILL - 1, TW[1]); O.px(x + 2, SILL - 1, TW[1]); O.px(x + 2, y + 3, TW[1]); } O.px(x, y + 1, i < 8 ? TW[0] : F.cream[4]); if (i === 8) O.px(x, y, F.cream[4]); });
  return O;
}
// ---------------------------------------------------------------- the cot, and who is in it
const steps = (rows) => grid(rows, Object.fromEntries(TONE.map((c, i) => [String(i), c])));   // drawn in the slide's own steps
// She sits against her pillow, looking to the window. Her head is built on Lord Straker's own skull (tools/art/straker/heads.mjs), a child's length of jaw: the ear at 8-9, a
// brow over the eye (12-14), white, dark and a lit px under it, the nose a px proud at 15, the mouth at 12-13 with skin before it. It is the one thing in the slide that a
// colourist has touched, in his own skin's ramp, and with every candle there is less of it: KID[0] before the first, KID[n] by the light of n, KID.dawn when it is over.
//   1-5 hair; a s m l L skin, shadow to light; c the rose in her cheek; w e eye, a child's, two rows of it; o lid; - the lashes of an eye that is shut; u under the eye;
//   N M mouth; h the hollow of her cheek; T t her ribbon
const KIDHEAD = `
  ......34443......
  ....344554443....
  ..TT3455444444...
  ..tTT4544443444..
  ...Tt344433l34l..
  ....3443lLmmweL..
  ....3442sLmlweLl.
  ...34432.sccmll..
  ...3443..smmNMl..
  ...3443..asmmm...
  ...2343...asm....
  ...2343..asmm....
  ....343..........
  ....234..........
  .....3...........`.split('\n').map((r) => r.trim()).filter(Boolean);
const LN = A.linen, SKINS = { well: [H.skin[1], H.skin[2], H.skin[3], H.skin[4], H.skin[4]], pale: [H.skin[2], H.skin[3], H.skin[4], H.skin[4], H.skin[4]], wan: [LN[2], LN[3], LN[4], LN[4], A.ivory[4]], ash: [LN[1], LN[2], LN[3], LN[3], LN[4]] };
// what a night does: skin; how far she has sunk; a patch of rows over the level face ([column, row, rows]); the rose in her cheek
const HALF = [12, 5, 'oo'], SHUT = [[12, 5, 'mm'], [11, 6, 'm--']], RING = [12, 7, 'uu'], LANK = [[11, 4, '3'], [11, 5, '3']];
const NIGHTS = [
  { skin: 'well', c: A.crimson[4], at: [[11, 8, 'mNM']] },
  { skin: 'well', c: H.skin[2], at: [[11, 8, 'mNM']] },
  { skin: 'pale', c: H.skin[2] },
  { skin: 'pale', y: 1, c: H.skin[3], at: [HALF] },
  { skin: 'pale', y: 1, at: [HALF, RING, [13, 4, '3']] },
  { skin: 'wan', y: 2, at: [HALF, RING, ...LANK] },
  { skin: 'wan', y: 2, at: [HALF, RING, [10, 7, 'h'], [10, 8, 'h'], [12, 9, 'N'], ...LANK] },
  { skin: 'wan', y: 3, at: [...SHUT, [10, 7, 'h'], [10, 8, 'h'], [12, 9, 'N'], ...LANK] },
  { skin: 'ash', y: 4, at: [...SHUT, [10, 7, 'h'], [10, 8, 'h'], [12, 9, 'N'], ...LANK] },
];
const DAWN = { skin: 'wan', y: 4, at: [...SHUT, [9, 7, 'mmm'], [11, 8, 'mMM']] };
function kidHead(n) {
  const R = KIDHEAD.map((r) => [...r]), K = SKINS[n.skin]; for (const [x, y, t] of n.at || []) [...t].forEach((c, i) => { R[y][x + i] = c; });
  const lip = n.skin === 'well' ? [H.skin[1], H.skin[2]] : n.skin === 'pale' ? [H.skin[1], H.skin[2]] : [LN[1], LN[2]];
  const P = { 1: TONE[1], 2: TONE[2], 3: TONE[3], 4: TONE[4], 5: TONE[n.skin === 'well' || n.skin === 'pale' ? 5 : 4], a: K[0], s: K[1], m: K[2], l: K[3], L: K[4], c: n.c || K[2], w: A.ivory[4], e: F.black[0], o: K[1], '-': K[0], u: K[1], h: K[1], N: lip[0], M: lip[1], T: A.crimson[3], t: A.crimson[2] };
  const O = new Img(40, 26), y = n.y || 0; O.blit(grid(R.map((r) => r.join('')), P), 0, y); O.blit(grid(['ml..', 'mmml', 'ss..'], P), 29, 18); return O;   // (and her hand, at the end of her sleeve)
}
const KIDAT = [COT[0] + 5, f - 46], KID = NIGHTS.map(kidHead), KIDDAWN = kidHead(DAWN);
// her shoulders in a linen gown, against the pillow
const GOWN = steps([
  '......4444444.........',
  '....345555554.........',
  '...3455666654.........',
  '..34455666654.........',
  '..344556666654........',
  '..3444566666554.......',
  '..34434566665554......',
  '..334434566665555.....',
  '...3344345666665555...',
  '...33344434566666555..',
  '....3334444344555555..']);
// her arm on the blanket, and at the foot of it a rag rabbit with a button for an eye: one ear up, one ear down
const ARM = steps(['..566666......', '.566666666....', '44555555566...', '...4444444....']), RABBIT = steps(['..11.......', '.1651......', '.1651.1111.', '.1651165551', '.1655555111', '1666655551.', '1606655551.', '1666655511.', '.1166655551', '..166666551', '..166516651', '...111.111.']);
export function cot(day) {   // day: 0 by candle light, and her head is laid in by the scene; 1 the dawn; 2 when it is out
  const P = pane(day === 1), [x0, x1] = COT, w = x1 - x0, LIN = { R: F.cream, b: day === 1 ? 1.9 : 1.3, amp: 2.3, tex: 'cloth' }, WOOL = { R: F.apron, b: day === 1 ? 1.7 : 1.55, amp: 2.5, tex: 'cloth' };
  const K = new Town(P, x0 - 6, f - 52, w + 16, 54), X = 6, F0 = 52, top = F0 - 24, L = 74, bump = (a) => { const u = clamp((a - X - 26) / 52); return sin(u * PI) ** 0.7 * (5 + 2.6 * sin(u * 5.2)); };
  for (const a of [X + 2, X + w - 3]) K.timber(a, a < X + 9 ? F0 - 33 : F0 - 30, a, F0, 5, M.oak, { sq: 1, z: a < X + 9 ? 8 : 20, wob: 0 }); K.slab(quad(X, F0 - 12, w, 6), M.oak, { z: 10, bev: 1.4 }); K.slab(quad(X + 2, top + 2, w - 4, 11), LIN, { z: 6, bev: 3, h: 3 });
  K.slab(worn(inPoly([[X + 2, top + 4], [X + 3, top - 11], [X + 7, top - 15], [X + 13, top - 14], [X + 18, top - 4], [X + 28, top + 4]]), 3, 0.7), LIN, { box: [X, top - 18, X + 32, top + 6], z: 8, bev: 4, h: 4 });
  // the blanket, over somebody small: it is flat for half its length
  K.field([X + 24, top - 9, X + w - 1, F0 - 3], (a, b) => a >= X + 26 && a < X + w - 2 && b >= top + 1 - bump(a) && b < F0 - 6 - (floor((a - X) / 9) % 2 ? 1 : 0), (a, b) => 14 + 1.5 * sin((a - X) * 0.42 + (b - F0) * 0.06) * clamp((b - top) / 8) - (b < top + 4 - bump(a) ? (top + 4 - bump(a) - b) * 0.9 : 0), WOOL, { t: (a, b) => { const d = (a - X) % 16 < 2 || (b - top + 60) % 12 < 2; return d ? -0.7 : 0; } });
  K.slab((a, b) => a >= X + 24 && a < X + 33 && b >= top + 1 - bump(a + 4) && b < top + 9, LIN, { box: [X + 22, top - 8, X + 36, top + 10], z: 16, bev: 2.4, h: 2.6 });
  K.put('back', { tidy: false }); const I = P.back; 
  // the light comes down on the bed: the crown of the blanket and the turned sheet bright, its fall in shade
  const O = slide(I, { scarf: false }), top0 = Array.from({ length: SW }, (_, x) => { let y = f - 34; while (y < f && !I.get(x, y)) y++; return y; });
  const B = grade(O, (i, x, y) => { if (x < x0 + 36 || x > x1 - 5) return min(i + (x < x0 + 26 && y < f - 24 && i > 2 ? 1 : 0), 5); const d = y - top0[x]; return d < 2 ? max(i, day === 1 ? 6 : 5) : d < 6 ? i + 2 : d < 11 ? i + 1 : i; });
  B.blit(GOWN, x0 + 6, f - 35); B.blit(ARM, x0 + 24, f - 24 - 5); if (day === 1) B.blit(KIDDAWN, KIDAT[0], KIDAT[1]); if (day === 2) B.blit(slide(kidHead({ ...DAWN, skin: 'ash' }), { scarf: false, blood: false }), KIDAT[0], KIDAT[1]); B.blit(RABBIT, x0 + 72, f - 24 - 9); for (let y = f - 7; y < f - 1; y++) for (let x = x0 + 9; x < x1 - 9; x++) B.px(x, y, TONE[y > f - 3 ? 0 : 1]); return lone(B);
}
// ---------------------------------------------------------------- all of it, for the pack: { name: { img, ox, oy } }
export function nineNights() {
  const out = {}, put = (n, img, ox = 0, oy = 0) => { out[n] = { img, ox, oy }; }, bits = (n, p) => { const b = p.img.bounds(); put(n, lone(slide(p.img.crop(b.x, b.y, b.w, b.h), { scarf: false, blood: false })), p.ox - b.x, p.oy - b.y); };
  put('s_nine', room(0)); put('s_nine_d', room(1)); KID.forEach((k, i) => put('kid_' + i, k, -KIDAT[0], -KIDAT[1])); for (const d of [0, 1, 2]) { const c = cot(d), b = c.bounds(); put('nine_bed' + ['', '_d', '_x'][d], c.crop(b.x, b.y, b.w, b.h), -b.x, -b.y); }
  const hw = still(healer, seat(healer.B, 18, { lean: 14, hn: [15, -33], hf: [26, -34], handF: 'cup', hd: 9 })), hb = still({ ...healer, B: { ...healer.B, hunch: 5 }, headU: -5.4 }, seat(healer.B, 18, { lean: 44, hn: [15, -23], hf: [18, -25], handF: 'open', hd: 14, face: 'shut' }));
  const lw = still(lis, seat(LB, 18, { lean: 12, hn: [15, -31], hf: [17, -32], hd: 9 })), lb = still({ ...lis, B: { ...LB, hunch: 3.4 }, headU: -2.6 }, seat(LB, 18, { lean: 44, hn: [19, -27], hf: [22, -28], hd: 14, face: 'blink' }));
  for (const [n, p] of [['nh_w', hw], ['nh_b', hb]]) { bits(n, lit(p, 1, -1, 1.3)); bits(n + '_d', lit(p, 1, -1, 1.7)); } for (const [n, p] of [['nl_w', turned(lw)], ['nl_b', turned(lb)]]) { bits(n, lit(p, 1, -1, 1.25)); bits(n + '_d', lit(p, 1, -1, 1.6)); }
  // and when it is out: the room two steps down and no wall brighter than another, the panes a last grey, the two of them a step above it with a thin edge of that grey on them
  const gone = grade(room(0), (i, x, y) => (inPane(x, y) ? (i > 4 ? 4 : isBar(x, y) ? 0 : y > SILL - 16 ? 3 : 2) : y >= f ? min(i, 2) - 1 : y >= DADO ? min(i - 1, 0) : min(i - 1, 1))), edge = (n, dx) => { const p = out[n], I = lone(p.img); out[n.replace('_b', '_x')] = { ...p, img: grade(I, (i, x, y) => ((!I.get(x + dx, y) || !I.get(x, y - 1)) && y < I.h - 22 ? 5 : min(3, i - 2))) }; };
  // (what stands in front of the glass, on its own: the dead go by behind it)
  { const W = new Img(SW, SH), wax = (x, y) => CANDLES.some(([a, b]) => abs(x - a) <= 1 && y >= b); for (let y = WINY; y < SILL; y++) for (let x = WINX; x < WINX + WINW; x++) if (isBar(x, y) || wax(x, y)) W.px(x, y, gone.get(x, y)); put('nine_win_x', W.crop(WINX, WINY, WINW, SILL - WINY), -WINX, -WINY); }
  put('s_nine_x', gone); { const c = out.nine_bed_x; put('nine_bed_x', grade(c.img, (i, x, y) => (!c.img.get(x, y - 1) ? 2 : min(1, i - 3))), c.ox, c.oy); } edge('nh_b', 1); edge('nl_b', 1);
  return out;
}
export const NINE = { him: HIM, her: HER, sill: CANDLES, glass: [WINX, WINY, WINW, SILL - WINY] };
// node tools/art/nine_nights.mjs <out.png> [scale]: night, dawn, and after
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const N = nineNights(), k = +(process.argv[3] || 2), S = new Img(SW * 3 + 12, SH);
  [['', 'w'], ['_d', 'b'], ['_x', 'x']].forEach(([e, w], i) => { const at = (n, x, y) => { const p = N[n]; S.blit(p.img, i * (SW + 6) + x - p.ox, y - p.oy); }, d = e === '_d' ? '_d' : ''; at('s_nine' + e, 0, 0); at('nl_' + w + d, HER[0], HER[1]); at('nine_bed' + e, 0, 0); if (!e) at('kid_0', 0, 0); at('nh_' + w + d, HIM[0], HIM[1]); }); S.save(process.argv[2], k);
  const Z = new Img(9 * 66, 60); for (let i = 0; i < 9; i++) for (const n of ['s_nine', 'nine_bed', 'kid_' + i, 'nh_w']) { const p = N[n], [x, y] = n === 'nh_w' ? HIM : [0, 0], q = new Img(SW, SH); q.blit(p.img, x - p.ox, y - p.oy); Z.blit(q.crop(80, 84, 64, 60), i * 66, 0); } Z.save(process.argv[2].replace('.png', '_nights.png'), 4);   // her nine nights, side by side
}
