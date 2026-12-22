// The Apothecary's Mistake (Black Procession 31, the laboratories). A gaunt old apothecary who drank his own cure and
// is still being filled with it: a great carboy stands neck-down in his hunched back, like a cask in a tap-room, and
// glugs into him. The half of him it has reached is jelly, green at the skin and amber at the heart, with what it has
// swallowed adrift in it (his arm bones, a stoppered bottle, a drowned hand, his own other eye); the half it has not
// is a stooped man in spectacles and a leather apron, still holding out a spoon of the medicine, very politely.
// Faces right, soles on y = 0. The light comes from above and in front of him: glass takes it as hard white glints,
// jelly lets it through and glows on the far side. Nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, smear, ikp, add, sub, dir, at, mix, dim, grid, clamp, lerp, angOf, Img, R, sin, cos, abs, min, max, floor, hypot, LIGHT, ON, PAL } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_DEAD: D, FOES_GARRISON: G, ZOMBIE: ZB, HERO: H } = PAL;
const A = Z.acid, AMB = Z.spore, GL = G.frost, BRASS = G.brass, BONE = D.bone, SKIN = D.skin, HIDE = G.hide, SILK = Z.silk, BEARD = Z.wolf, WINE = G.wine, PARCH = D.parch;
const J = [A[1], A[2], A[3], A[4], A[5], A[6]];                                   // the jelly, dark to light
const SHIRT = [Z.tar[4], SILK[0], BEARD[4], SILK[1], SILK[2], SILK[3]];           // unwashed linen
const BREECH = Z.ape;
const CURE = [H.gold[0], H.gold[0], H.gold[1], H.gold[2], H.gold[2], H.gold[3], H.gold[4]];   // the cure in the glass: deep gold, no kin to skin
const GLOW = new Set([...CURE.slice(3), ...J, ...AMB.slice(3), GL[3], GL[4], GL[5], PARCH[5], D.gaze[2], D.gaze[3]]);
const SPRAY = [J[3], Z.bile[4], AMB[5], AMB[6]];                                   // the cure let go: amber, not the jelly's green
const FLING = [J[2], J[3], J[4], J[5]];                                             // the smear of the arm

// the arm is slung out along the floor on a thread of itself, and he is hauled after it: the body does not move until the
// hand has hold (keys 7-9)
const HAUL = [0, 0, 0, 0, 0, 0, 0, 30, 26, 8, 0, 0, 0, 0];
const MARCH = [0, 1, 1, 3, 4, 4, 2, 1];                                             // he waits on the arm, and is heaved (still 16 px a cycle)
export const plan = {
  classes: { drip: 'chant', spray: 'sweep', jet: 'heavy', haul: 'heavy' }, distances: { jet: 8, haul: 64 },
  clips(make) {
    make('march', 8, 4, (j, a) => ({ walk: true, adv: MARCH[j], bob: -cos(a * 2) }), true);
    make('haul', 14, [3, 4, 4, 15, 10, 2, 3, 3, 4, 5, 6, 6, 5, 4], (j) => ({ atk: 3, reach: 64, tip: j === 3 || j === 4, live: j >= 6 && j <= 8 ? 1 : 0, load: [0.1, 0.4, 0.8, 1, 1, 0.5, 0, 0, 0, 0, 0, 0, 0, 0][j], fire: [0, 0, 0, 0, 0, 0.2, 1, 1, 0.8, 0.5, 0.3, 0.1, 0, 0][j], adv: HAUL[j] }));
    make('swallow', 14, [2, 3, 5, 6, 6, 6, 5, 4, 4, 7, 9, 6, 4, 4], () => ({}));
    make('gulp', 10, [3, 5, 6, 6, 3, 4, 6, 8, 6, 5], () => ({}));
  },
};

// ---------------------------------------------------------------- hand-pixelled parts
const cache = new Map();
const made = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px.split('\n').map((r) => r.trim()).filter(Boolean), pal))); return g; };
const FACE = {
  1: SKIN[1], 2: SKIN[2], 3: SKIN[3], 4: SKIN[4], 5: SKIN[5], k: SKIN[0], r: D.skinR[3],
  a: BEARD[2], b: BEARD[3], c: BEARD[4], d: BEARD[5], e: BEARD[6], f: SILK[3],
  B: BRASS[1], Y: BRASS[4], y: BRASS[3], L: GL[1], l: GL[3], o: GL[4], O: GL[5], m: D.marrow[0], n: D.marrow[2],
};
// the head, turned a little to us: a bare crown, wild grey tufts over the ear, a brow like a shelf, round spectacles, a
// thin hooked nose, sunk cheeks and a long pointed beard. pivot: the nape
const HEAD = `
  ....344554.....
  ..234455554....
  .23445555554...
  .234455555545..
  .2344455444455.
  dc234443323332.
  edc2341BBB3BB1.
  .edc23BLloBLoB.
  dedc22BLLlBLlB3
  .dcb232BBB45B455
  ..cb12332234544.
  ..ba1122b12234..
  ...a112cdcb12...
  ...abccdedmn1...
  ....abcdeedc....
  .....abcdeed....
  ......abcded....
  .......abcde....
  .........bcd....
  ..........cd....`;
// thrown back
const HEADUP = `
  ......44555........
  ....3445555554.....
  ...344555555443....
  ..2344555554BBBB5..
  ..234455543BLLoLB45
  .c234444332BLLlLB555
  .dc23443322BBBBB2445
  dedc233322223322.33.
  edcdc2221123ccdc....
  .edcdb21112cdmmmmd..
  ..dcba1112bcmnnnmd..
  ...cba112abcdmmmmed.
  ....a111.abcddddeeed
  .....11...abbcddeeed
  ............abbccdd.
  ...............bbc..`;
// bowed
const HEADDN = `
  ....44555.......
  ..34455555554...
  .2344555555554..
  .23445555555554.
  d234455555555545
  dc23444555554443
  edc2344444444332
  .edc233443332221
  .dedc2332BBB3BB1
  ..dcb12BLloBLoB.
  ..cdcb2BLLlBLlB.
  ...cba12BBB4B455
  ....ba1123312345
  .....aab1cdcb24.
  ......abccdedm..
  .......abcdeed..
  ........abcded..
  .........abcd...
  ..........cd....`;
// where the nape lies in each, the mouth, and the two lenses
const HEADS = { level: { px: HEAD, neck: [3, 13], mouth: [12, 13], lens: [[7, 7], [12, 7]] }, up: { px: HEADUP, neck: [6, 12], mouth: [15, 10], lens: [[12, 4], [15, 4]] }, down: { px: HEADDN, neck: [5, 12], mouth: [13, 14], lens: [[8, 9], [12, 9]] } };

const clean = (s) => s.split('\n').map((r) => r.trim().replace(/ /g, '')).filter(Boolean).join('\n');
const SHOE = {
  px: `
  ..cd.....
  .bcYYd...
  .bcyyd...
  bbccccdd.
  bbbccccdd
  kkkkkkkkk`, pal: { k: Z.sting[0], b: H.leather[0], c: H.leather[2], d: H.leather[4], Y: BRASS[5], y: BRASS[4] },
};
const SHOEF = { px: SHOE.px, pal: { k: Z.sting[0], b: H.leather[0], c: H.leather[1], d: H.leather[2], Y: BRASS[3], y: BRASS[2] } };
// the same with the heel up, on its toe
const SHOET = `
  .bcd....
  bbccd...
  bbYYcd..
  .byyccd.
  ..kbccd.
  ...kbccd
  ....kkbd
  ......kk`;
// the hand that still belongs to him, pinching the handle of the spoon from above
const HAND = `
  .3454..
  345554.
  2344435
  .233.34
  ..122.3`;
// what the jelly has swallowed: a drowned hand, its fingers curling, one nail catching the light; a stoppered bottle; an
// eye that has come loose
const DEEP = Z.mold, GLIM = PAL.FOES_ELEMENTS.belly[4], LEAF = Z.leaf;                  // two steps to green, no whites: GLIM is the palest thing in it
const SUNK = {
  2: DEEP[3], 3: DEEP[4], 4: DEEP[5], 5: DEEP[6], N: GLIM, k: J[1], j: J[1],
  g: LEAF[1], G: LEAF[2], h: LEAF[3], H: LEAF[5], c: DEEP[4], C: DEEP[5], w: DEEP[6], v: DEEP[5], i: D.gaze[2], I: D.gaze[3], p: D.marrow[0], s: GLIM,
};
const DROWNED = `
  .....54.....
  ..54.53.54..
  ..53.53.53N.
  .53..53.53..
  .53.53..53.54
  .53.53.53..53
  .44.44.43.53.
  5.44444443443
  54.4444444443
  .543444444433
  ..4334444433.
  ...333344433.
  ....2333332..
  .....22222...`;
const BOTTLE = `
  ..cC..
  ..cC..
  ..GH..
  .kGHk.
  gGhhHk
  gGwvHk
  gGwvhk
  gGhhhk
  .kkkk.`;
const EYE = `
  .jjjj.
  jvwssj
  vwwIiw
  vwwipw
  jvwwvj
  .jjjj.`;
const LID = `
  .jjjj.
  jjjjjj
  j4444j
  v3333v
  jvvvvj
  .jjjj.`;
const TAP = `
  ..YYYYY..
  ..2yyy2..
  ....Y....
  2y..y....
  yYYYYYYY.
  2yyyyyyYy
  2y....2Yy
  .......yy`;
// turned: the bar end-on, its mouth lifted at him
const TAPON = `
  ....YY...
  ....yy...
  ....Y....
  2y..y..yY
  yYYYYYYYY
  2yyyyyyyY
  2y.....2y`;
const TAPPAL = { Y: BRASS[6], y: BRASS[4], 2: BRASS[2] };

// ---------------------------------------------------------------- jelly
// a soft mass: capsules [ax, ay, bx, by, ra, rb] (frame pixels) run into one another over `k` px. The mask keeps its
// field (`sd`: px to the skin, negative inside), so the light on it turns as smoothly as the mass does
function goo(L, caps, k = 5) {
  const m = new Img(L.w, L.h);
  m.sd = (x, y) => {
    let s = 1e4;
    for (const [ax, ay, bx, by, ra, rb] of caps) {
      const dx = bx - ax, dy = by - ay, t = clamp(((x + 0.5 - ax) * dx + (y + 0.5 - ay) * dy) / (dx * dx + dy * dy || 1)), q = hypot(x + 0.5 - ax - dx * t, y + 0.5 - ay - dy * t) - lerp(ra, rb, t);
      const h = max(k - abs(s - q), 0) / k; s = min(s, q) - h * h * k * 0.25;
    }
    return s;
  };
  let x0 = 1e4, y0 = 1e4, x1 = -1e4, y1 = -1e4;
  for (const [ax, ay, bx, by, ra, rb] of caps) { const r = max(ra, rb) + k; x0 = min(x0, ax - r, bx - r); x1 = max(x1, ax + r, bx + r); y0 = min(y0, ay - r, by - r); y1 = max(y1, ay + r, by + r); }
  for (let y = floor(y0); y <= y1; y++) for (let x = floor(x0); x <= x1; x++) if (m.sd(x, y) < 0) m.px(x, y, ON);
  return m;
}
// the light goes through it: a bright skin where it enters, a dark thick band behind that, and the glow gathered on the
// far side, green going to amber; hard steps, no speckle. deep: px from the skin to its heart; lift: steps brighter;
// glow: [x, y, r] lamps in it (or [x, y, r, x2, y2]: a thread of light), amber at their middle; over: what is
// painted behind it; ghost: the same, where the apron must show through (a darker green, darkest at its edge)
const HEART = [J[0], J[1], J[2], J[3], Z.bile[4], AMB[5], AMB[6]];
const HIDESET = new Set(HIDE), behind = (img, x, y) => (img && HIDESET.has(img.get(x, y)) ? (HIDESET.has(img.get(x - 1, y)) && HIDESET.has(img.get(x + 1, y)) && HIDESET.has(img.get(x - 2, y)) && HIDESET.has(img.get(x + 2, y)) && HIDESET.has(img.get(x, y + 2)) ? 0.4 : 1.2) : 0);
function jelly(L, mask, o = {}) {
  const deep = o.deep ?? 8;
  return sculpt(L, mask, J, { fn: (x, y, v, d) => {
    let gx = mask.sd(x + 2, y) - mask.sd(x - 2, y), gy = mask.sd(x, y + 2) - mask.sd(x, y - 2); const n = hypot(gx, gy) || 1, lit = ((gx / n) * LIGHT[0] + (gy / n) * LIGHT[1]) / 0.784;
    // the bright skin only where it stands against the air: over the rest of him it is a quiet line
    if (d < 1.3) { const free = !o.over || !o.over.a(R(x + (gx / n) * 3), R(y + (gy / n) * 3)); return { c: lit > 0.62 ? (free ? J[5] : J[4]) : lit > 0.15 ? (free ? J[4] : J[3]) : lit > -0.55 ? J[2] : J[3] }; }
    const t = clamp((-mask.sd(x, y) - 1) / deep), tl = clamp((-mask.sd(x, y) - 1) / 3), l = (o.glow || []).reduce((q, [a, b, r, a1 = a, b1 = b]) => { const ux = a1 - a, uy = b1 - b, w = clamp(((x - a) * ux + (y - b) * uy) / (ux * ux + uy * uy || 1)); return max(q, 1 - hypot(x - a - ux * w, (y - b - uy * w) * 0.85) / r); }, 0), g = 1.75 - lit * (1 - t) * 1.9 + t * 0.2 + (o.lift || 0) + min(1, l * 1.25) * max(min(1, t * 2.4), tl * 0.8) * 3 - behind(o.ghost, x, y);
    return { c: HEART[clamp(floor(g + 0.5), 0, o.top ?? 5)] };
  } });
}
// the hard wet lights on its skin: short strokes, brightest first
const wet = (L, list) => { for (const [x, y, w, h, c] of list) L.rect(R(x), R(y), w, h, c === undefined ? J[5] : c); };
const inside = (L, m, fn) => { const t = new Img(L.w, L.h); fn(t); for (let i = 0; i < t.d.length; i++) if (t.d[i] >>> 24 && m.d[i] >>> 24) L.d[i] = t.d[i]; };
// a thing INSIDE it: no ring round it; the far edge of it (left and below, away from the light) goes down into the jelly
const SINK = new Map([[DEEP[6], DEEP[5]], [DEEP[5], J[2]], [DEEP[4], J[2]], [DEEP[3], J[1]], [LEAF[2], J[1]], [LEAF[1], J[1]], [LEAF[3], LEAF[2]]]);
function sunk(t, g, x, y) {
  x = R(x); y = R(y);
  for (let j = 0; j < g.h; j++) for (let i = 0; i < g.w; i++) { if (!g.a(i, j)) continue; const far = !g.a(i - 1, j) || !g.a(i, j + 1), c = g.get(i, j); t.px(x + i, y + j, far && !(j & 1 && g.a(i - 1, j)) ? SINK.get(c) ?? c : c); }
}
// a bone in it, always the same bone: 19 px, a shaft two pixels thick with a knuckle at each end. c: its middle, d: how it lies
const BONEL = 19;
function bone(t, c, d) {
  const a = [c[0] - d[0] * BONEL / 2, c[1] - d[1] * BONEL / 2], b = [c[0] + d[0] * BONEL / 2, c[1] + d[1] * BONEL / 2], x0 = R(min(a[0], b[0])) - 3, y0 = R(min(a[1], b[1])) - 3, g = new Img(R(abs(a[0] - b[0])) + 8, R(abs(a[1] - b[1])) + 8), A = [a[0] - x0, a[1] - y0], B = [b[0] - x0, b[1] - y0];
  const n = max(1, Math.ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1])))), up = abs(B[1] - A[1]) > abs(B[0] - A[0]);
  for (let i = 0; i <= n; i++) { const x = R(lerp(A[0], B[0], i / n)), y = R(lerp(A[1], B[1], i / n)); if (up) { g.px(x, y, DEEP[6]); g.px(x + 1, y, GLIM); } else { g.px(x, y, GLIM); g.px(x, y + 1, DEEP[6]); } }
  for (const [x, y] of [A, B].map((q) => q.map(R))) { g.rect(x - 1, y - 1, 4, 3, DEEP[6]); g.rect(x, y - 1, 3, 2, GLIM); }
  for (let j = 0; j < g.h; j++) for (let i = 0; i < g.w; i++) if (g.a(i, j)) t.px(x0 + i, y0 + j, g.get(i, j)); else if (g.a(i, j - 1)) t.px(x0 + i, y0 + j, J[1]);
}
const bubble = (L, x, y, big) => { x = R(x); y = R(y); if (big) { L.rect(x + 1, y, 2, 1, J[5]); L.rect(x + 3, y + 1, 1, 2, J[5]); L.rect(x, y + 1, 1, 2, J[1]); L.rect(x + 1, y + 3, 2, 1, J[1]); L.px(x + 2, y + 1, GLIM); } else { L.rect(x, y, 2, 1, J[5]); L.px(x + 1, y + 1, J[5]); L.px(x, y + 1, J[1]); L.rect(x, y + 2, 2, 1, J[1]); } };
// a drip that has let go or is about to: a thread that thins, a bead at its foot
function drip(L, x, y, n, r = 1.5, c = J) {
  x = R(x); y = R(y); if (n <= 0) return;
  for (let i = 0; i < n; i++) { const w = i < 2 ? 3 : i < n * 0.4 ? 2 : 1; L.rect(x - (w > 2 ? 1 : 0), y + i, w, 1, w > 1 ? c[3] : c[2]); if (w > 1) L.px(x + w - (w > 2 ? 2 : 1), y + i, c[4]); }
  L.rect(x - 1, y + n, 3, 3, c[3]); L.rect(x, y + n + 3, 1, 1, c[2]); L.rect(x, y + n, 2, 1, c[5]); L.px(x - 1, y + n + 2, c[2]);
}

// ---------------------------------------------------------------- the skeleton
const TH = 15.5, SK = 14.5, UA = 13, FA = 12;
// A pose. hip [x, y]; lean (deg from upright); fN, fF: near and far foot [x, lift] (toeN, toeF: on its toe); hand: the spoon
// hand from the shoulder; S (from the shoulder), E, W, K: the great arm's shoulder, elbow, forearm and hand [x, y, how
// thick]; ha: which way its fingers point (0 down, 90 forward); fs: how they are held; head, spoon, tap: which picture;
// low: px the cure in the glass has sunk
const IDLE = { hip: [0, -31], lean: 20, fN: [-1, 0], fF: [11, 0], hand: [19, 9], S: [-14, 2, 8.4], E: [-25, -42, 6.2], W: [-28, -29, 8.8], K: [-27, -16, 6.8], ha: 0, low: 0, skirt: 0, fs: 'lean', head: 'level', spoon: 'level', tap: 'shut' };
const P = (o) => ({ ...IDLE, ...o });
// how the fingers of the great hand are held: [across, along] knuckle, [across, along] tip, thickness; the first lies behind
// the palm, the second is the thumb
const FING = {
  lean: [[-6, 4, -8, 12, 2.4], [5, 0, 12, 7, 2.3], [-3, 5, -3, 14, 2.7], [2.5, 5, 3.5, 13.5, 2.7]],
  hang: [[-5, 4, -6, 14, 2.2], [5, 0, 9, 8, 2.1], [-2.5, 5, -2, 18, 2.4], [2, 5, 4, 16, 2.4]],
  open: [[-6, 2, -13, 9, 2.3], [6, -1, 14, 3, 2.4], [-3.5, 5, -6, 14, 2.6], [3, 5, 5, 14, 2.6]],
  flat: [[-5, 3, -9, 10, 2.4], [5, 0, 10, 6, 2.3], [-3, 5, -4, 13, 2.6], [2, 5, 1, 14, 2.6]],
  splat: [[-7, 2, -16, 7, 2.4], [6, 1, 16, 7, 2.3], [-4, 4, -8, 10, 2.7], [3, 4, 7, 10, 2.7]],
  fist: [[-6, 2, -5, 7, 3], [6, 0, 7, 5, 2.3], [-2.5, 5, -2, 8.5, 3], [3, 4, 3, 8, 3]],
};
const blend = (a, b, t) => { const o = {}; for (const n of Object.keys(b)) { const x = a[n], y = b[n]; o[n] = typeof y === 'number' ? lerp(x, y, t) : Array.isArray(y) ? y.map((v, i) => (typeof v === 'number' ? lerp(x[i], v, t) : v)) : t < 0.5 ? x : y; } return o; };
// a clip as the poses it passes through: [key, pose] ...
const track = (tr, j) => { let i = 0; while (i + 1 < tr.length && tr[i + 1][0] <= j) i++; if (i + 1 >= tr.length) return { ...tr[i][1] }; const [a, A0] = tr[i], [b, B0] = tr[i + 1]; return j === a ? { ...A0 } : blend(A0, B0, (j - a) / (b - a)); };

const TRACKS = {
  // it goes up over his back like a wilted flower and hangs there, filling; he holds the spoon up under it
  drip: [[0, P({ K: [-28, -12, 8.2], W: [-30, -25, 9.8], E: [-26, -40, 6.6], fs: 'flat', lean: 25, hip: [0, -28] })], [1, P({ E: [-33, -45, 6.6], W: [-42, -41, 8.4], K: [-45, -28, 7.6], ha: -10, fs: 'hang', lean: 24, hip: [0, -26], hand: [18, 6] })], [2, P({ E: [-34, -53, 7.2], W: [-39, -71, 7.6], K: [-31, -85, 7.4], ha: 120, fs: 'hang', lean: 17, hip: [-1, -25], head: 'up', hand: [17, 2] })],
    [3, P({ E: [-33, -58, 7.4], W: [-32, -84, 7.4], K: [-13, -104, 9], ha: 18, fs: 'hang', lean: 12, hip: [-1, -28], head: 'up', hand: [15, -4], low: 2 })], [4, P({ E: [-33, -56, 7.4], W: [-31, -82, 7], K: [-9, -100, 10.4], ha: 12, fs: 'hang', lean: 12, hip: [-1, -27], head: 'up', hand: [15, -5], low: 4 })],
    [5, P({ E: [-33, -57, 7.6], W: [-36, -82, 7.8], K: [-33, -101, 9], ha: 170, fs: 'fist', lean: 7, hip: [-2, -29], head: 'up', hand: [15, -4], low: 4 })],
    [6, P({ E: [-30, -62, 7], W: [-23, -90, 6], K: [0, -108, 7.4], ha: 112, fs: 'open', lean: 17, hip: [1, -31], head: 'up', hand: [17, 0], low: 4 })], [7, P({ E: [-29, -60, 7.6], W: [-19, -86, 7], K: [7, -98, 7.2], ha: 70, fs: 'open', lean: 21, hip: [2, -30], hand: [18, 5], low: 3 })],
    [8, P({ E: [-32, -57, 7.6], W: [-31, -77, 7.4], K: [-15, -87, 7], ha: 20, fs: 'hang', lean: 21, hip: [1, -30], low: 3 })], [9, P({ E: [-35, -50, 7.4], W: [-47, -55, 8], K: [-52, -39, 7.4], ha: -14, fs: 'hang', lean: 17, low: 2 })], [10, P({ E: [-30, -40, 7.4], W: [-37, -23, 10.6], K: [-38, -8, 10], ha: -4, fs: 'splat', lean: 14, hip: [-1, -28], low: 1 })], [11, P({ E: [-28, -43, 6.6], W: [-32, -32, 8.4], K: [-32, -18, 6.6], ha: 4, fs: 'hang', lean: 17, hip: [-1, -30] })], [12, P({ E: [-26, -40, 6.6], W: [-29, -26, 9.8], K: [-29, -13, 7.8], ha: -4, fs: 'flat', lean: 20, hip: [0, -30] })], [13, IDLE]],
  // a bow: the arm laid across before him, the tap on its wrist brought round, and his own hand on the bar of it
  spray: [[0, P({ lean: 16, K: [-26, -18, 6.4] })], [1, P({ lean: 14, E: [-22, -40, 6.2], W: [-22, -30, 8.6], K: [-16, -19, 6.6], ha: 12, fs: 'hang' })], [2, P({ lean: 26, E: [-8, -34, 6.6], W: [6, -31, 8.4], K: [19, -24, 6.8], ha: 10, fs: 'hang', hand: [20, 6], spoon: 'teeth', tap: 'aim' })],
    [3, P({ hip: [-4, -29], lean: 37, E: [-3, -31, 7], W: [13, -35, 8.2], K: [27, -31, 7.2], ha: 0, fs: 'hang', hand: [25, -1], head: 'level', spoon: 'teeth', tap: 'aim', low: 1 })], [4, P({ hip: [-5, -29], lean: 39, E: [-4, -31, 7], W: [12, -36, 8.8], K: [26, -32, 7.8], ha: -4, fs: 'hang', hand: [24, -1], spoon: 'teeth', tap: 'aim', low: 2 })],
    [5, P({ hip: [-4, -29], lean: 38, E: [-4, -31, 7], W: [13, -36, 9.2], K: [28, -32, 7.4], ha: -4, fs: 'hang', hand: [25, 0], spoon: 'teeth', tap: 'on', low: 3 })], [6, P({ hip: [-6, -29], lean: 32, E: [-6, -32, 7], W: [10, -36, 7.8], K: [24, -33, 7.6], ha: 8, fs: 'hang', hand: [22, -2], spoon: 'teeth', tap: 'on', low: 5 })],
    [7, P({ hip: [-7, -29], lean: 30, E: [-7, -32, 6.8], W: [9, -36, 7.2], K: [23, -32, 7], ha: 14, fs: 'hang', hand: [21, -2], spoon: 'teeth', tap: 'on', low: 7 })], [8, P({ hip: [-6, -29], lean: 32, E: [-6, -32, 6.6], W: [10, -35, 6.8], K: [24, -31, 6.6], ha: 6, fs: 'hang', hand: [21, -1], spoon: 'teeth', tap: 'on', low: 8 })],
    [9, P({ hip: [-4, -29], lean: 33, E: [-5, -32, 6.4], W: [10, -31, 7], K: [23, -22, 6.6], ha: 0, fs: 'hang', hand: [22, 4], spoon: 'teeth', tap: 'aim', low: 7 })], [10, P({ hip: [-2, -30], lean: 27, E: [-8, -34, 6.4], W: [5, -27, 8], K: [15, -15, 7.4], fs: 'lean', hand: [16, 1], spoon: 'none', tap: 'aim', low: 5 })],
    [11, P({ lean: 23, E: [-15, -37, 6.2], W: [-9, -28, 8.6], K: [-3, -17, 6.6], ha: -14, fs: 'hang', hand: [17, 6], tap: 'shut', low: 3 })], [12, P({ E: [-22, -40, 6.2], W: [-22, -29, 9], K: [-21, -17, 6.6], ha: -8, fs: 'hang', low: 1 })], [13, IDLE]],
  // drawn back and up behind him with the whole of the arm run down into the fist; flung past him, it opens
  jet: [[0, P({ K: [-30, -15, 7.6], lean: 21 })], [1, P({ E: [-28, -41, 6.8], W: [-39, -32, 8.4], K: [-47, -22, 8.4], ha: -30, fs: 'fist', lean: 23, hip: [1, -30], hand: [17, 10], low: 1 })], [2, P({ E: [-27, -40, 6.8], W: [-41, -38, 7.6], K: [-54, -36, 10], ha: -55, fs: 'fist', lean: 27, hip: [3, -29], fN: [-4, 0], fF: [15, 0], hand: [16, 9], low: 3 })],
    [3, P({ S: [-14, 3, 8.8], E: [-26, -40, 6.6], W: [-40, -39, 6.8], K: [-56, -50, 12], ha: -90, fs: 'fist', lean: 32, hip: [5, -29], fN: [-6, 0], fF: [18, 0], hand: [16, 7], low: 5 })], [4, P({ S: [-14, 3, 8.8], E: [-27, -38, 6.4], W: [-41, -36, 6.4], K: [-57, -44, 13.6], ha: -78, fs: 'fist', lean: 35, hip: [6, -28], fN: [-6, 0], fF: [19, 0], hand: [16, 6], low: 8 })],
    [5, P({ S: [-10, 2, 9], E: [-12, -36, 8], W: [0, -28, 8.6], K: [15, -29, 11.4], ha: 85, fs: 'fist', lean: 28, hip: [3, -29], fN: [-6, 0], fF: [18, 1], hand: [13, 12], low: 9 })], [6, P({ S: [-8, 2, 8.6], E: [4, -40, 7.4], W: [15, -39, 8.2], K: [27, -37, 9], ha: 90, fs: 'open', lean: 33, hip: [4, -29], fN: [-6, 0], fF: [17, 0], hand: [13, 13], low: 10 })],
    [7, P({ S: [-8, 2, 8.4], E: [2, -40, 7], W: [12, -39, 7.4], K: [24, -37, 7.8], ha: 90, fs: 'open', lean: 29, hip: [2, -29], fN: [-6, 0], fF: [17, 0], hand: [13, 13], low: 12 })], [8, P({ S: [-9, 2, 8.2], E: [1, -39, 6.4], W: [11, -36, 6.4], K: [22, -37, 6.4], ha: 88, fs: 'open', lean: 27, hip: [1, -29], fN: [-6, 0], fF: [17, 0], hand: [14, 13], low: 13 })],
    [9, P({ S: [-10, 2, 9.4], E: [1, -36, 7.6], W: [11, -26, 7], K: [18, -14, 6.6], ha: 16, fs: 'hang', lean: 27, hip: [0, -29], fN: [-5, 0], fF: [15, 0], hand: [15, 12], low: 12 })], [10, P({ S: [-11, 2, 9], E: [-3, -35, 7.2], W: [5, -24, 7.6], K: [11, -12, 7.2], ha: 10, fs: 'flat', lean: 26, hip: [0, -29], fN: [-4, 0], fF: [13, 0], hand: [16, 11], low: 9 })],
    [11, P({ S: [-12, 2, 8.2], E: [-12, -38, 5.8], W: [-8, -27, 7.4], K: [-5, -16, 6.2], ha: -12, fs: 'hang', lean: 23, low: 6 })], [12, P({ E: [-22, -40, 6], W: [-23, -29, 8.6], K: [-22, -17, 6.4], ha: -8, fs: 'hang', low: 3 })], [13, IDLE]],
  // the slingshot: let out along the floor behind him, let go, and him after it
  haul: [[0, P({ K: [-32, -14, 7.4], W: [-31, -27, 8.6], lean: 24 })], [1, P({ E: [-27, -36, 5.8], W: [-37, -23, 7.4], K: [-46, -12, 7.6], ha: -30, fs: 'flat', lean: 29, hip: [1, -30], fF: [13, 0] })], [2, P({ E: [-29, -33, 5.2], W: [-46, -20, 5.8], K: [-61, -11, 8.2], ha: -50, fs: 'flat', lean: 35, hip: [2, -29], fN: [-5, 0], fF: [15, 0], hand: [18, 5] })],
    [3, P({ S: [-14, 4, 8], E: [-30, -32, 4.6], W: [-51, -18, 4.6], K: [-71, -11, 9], ha: -60, fs: 'flat', lean: 41, hip: [3, -28], fN: [-7, 0], fF: [17, 0], hand: [18, 3] })], [4, P({ S: [-14, 4, 7.8], E: [-31, -31, 4.2], W: [-54, -17, 4], K: [-76, -11, 9.6], ha: -62, fs: 'flat', lean: 44, hip: [4, -28], fN: [-7, 0], fF: [18, 0], hand: [18, 2] })],
    [5, P({ S: [-12, 3, 10], E: [-17, -33, 9.8], W: [-7, -22, 9.6], K: [10, -18, 11], ha: 60, fs: 'fist', lean: 27, hip: [0, -30], fN: [-5, 0], fF: [15, 0], hand: [17, 4] })], [6, P({ S: [-9, 3, 7.8], E: [16, -34, 4.6], W: [42, -22, 4.2], K: [68, -11, 8.8], ha: 50, fs: 'flat', lean: 12, hip: [-2, -30], fN: [-6, 0], fF: [14, 0], hand: [19, 4], head: 'up' })],
    [7, P({ S: [-6, 5, 10.6], E: [14, -28, 9.4], W: [28, -19, 8.8], K: [38, -11, 9.8], ha: 50, fs: 'flat', lean: 66, hip: [-8, -25], fN: [-33, 11, 1], fF: [-27, 4, 1], hand: [18, -8], skirt: -48, head: 'level' })], [8, P({ S: [-9, 4, 11], E: [-3, -33, 10.4], W: [5, -22, 10.6], K: [12, -11, 9.4], ha: 50, fs: 'flat', lean: 46, hip: [-4, -26], fN: [-24, 6, 1], fF: [2, 0], hand: [19, -4], skirt: -26 })],
    [9, P({ S: [-10, 3, 10], E: [-12, -35, 8.8], W: [-4, -23, 10.2], K: [4, -11, 9], ha: 50, fs: 'flat', lean: 45, hip: [2, -26], fN: [-10, 2, 1], fF: [18, 0], hand: [18, 0], skirt: 8 })], [10, P({ S: [-11, 3, 8.6], E: [-14, -37, 6.6], W: [-10, -25, 9.6], K: [-2, -13, 8], ha: 24, fs: 'flat', lean: 38, hip: [3, -28], fN: [2, 0], fF: [17, 0], hand: [18, 3], head: 'down' })],
    [11, P({ E: [-20, -39, 6.4], W: [-18, -26, 9.4], K: [-14, -14, 7.4], ha: -8, fs: 'flat', lean: 22, hip: [1, -31], hand: [11, -4], spoon: 'none', head: 'down' })], [12, P({ E: [-23, -41, 6.2], W: [-24, -28, 9], K: [-22, -16, 6.8], ha: -4, fs: 'hang', lean: 18, hand: [13, 0], spoon: 'none' })], [13, IDLE]],
  // his guard: the arm stood up before him like a door; and behind it a spoonful for himself
  swallow: [[0, P({ E: [-17, -40, 6.6], W: [-10, -29, 9], K: [-4, -18, 7], ha: 20, fs: 'hang', lean: 14, hip: [-2, -31] })], [1, P({ S: [-11, 2, 8.6], E: [4, -34, 7.4], W: [20, -34, 9], K: [28, -47, 8.4], ha: 160, fs: 'open', lean: 8, hip: [-5, -30], hand: [13, 11] })], [2, P({ S: [-10, 2, 8.8], E: [7, -31, 7.6], W: [25, -36, 9.6], K: [30, -54, 10.4], ha: 178, fs: 'open', lean: 0, hip: [-7, -30], hand: [12, 11] })], [4, P({ S: [-10, 2, 8.8], E: [7, -31, 7.8], W: [25, -36, 9.2], K: [30, -55, 11.2], ha: 182, fs: 'open', lean: -2, hip: [-7, -30], hand: [12, 11] })], [6, P({ S: [-10, 2, 8.8], E: [7, -31, 7.6], W: [25, -36, 9.6], K: [30, -54, 10.4], ha: 178, fs: 'open', lean: 0, hip: [-7, -30], hand: [12, 10] })],
    [7, P({ S: [-12, 2, 10], E: [1, -34, 9.6], W: [14, -30, 9.8], K: [21, -28, 8.8], ha: 60, fs: 'hang', lean: 6, hip: [-5, -30], hand: [13, 6] })], [8, P({ S: [-13, 2, 10.6], E: [-13, -38, 9.4], W: [-9, -28, 9.8], K: [-5, -17, 7.6], ha: 6, fs: 'hang', lean: 10, hip: [-3, -30], hand: [16, -3], spoon: 'sip' })], [9, P({ lean: 6, hip: [-2, -31], hand: [16, -8], spoon: 'sip', head: 'up', S: [-14, 2, 9.4], E: [-24, -41, 7.6], W: [-26, -29, 9.6], K: [-25, -15, 7.4], ha: -4, fs: 'hang' })], [10, P({ lean: 5, hip: [-2, -31], hand: [16, -9], spoon: 'sip', head: 'up', W: [-29, -28, 9.8], K: [-29, -14, 7.8] })], [11, P({ lean: 14, hip: [-1, -31], hand: [18, 2], spoon: 'empty', W: [-28, -29, 10] })], [13, IDLE]],
  // the blow that went into it: the palm dented, the fist closed on the blade, and all of it given back
  gulp: [[0, P({ S: [-10, 2, 8.8], E: [6, -31, 7.6], W: [22, -36, 10.6], K: [24, -54, 10], ha: 172, fs: 'open', lean: -6, hip: [-9, -30], hand: [11, 11] })], [1, P({ S: [-10, 2, 8.8], E: [7, -31, 7], W: [24, -36, 8.4], K: [32, -52, 14.4], ha: 150, fs: 'fist', lean: 2, hip: [-7, -30], hand: [12, 11] })], [3, P({ S: [-10, 2, 8.8], E: [7, -31, 6.8], W: [24, -36, 8], K: [32, -51, 15.4], ha: 146, fs: 'fist', lean: 0, hip: [-7, -30], hand: [12, 11] })], [4, P({ S: [-9, 2, 8.6], E: [9, -37, 8.6], W: [26, -41, 9.6], K: [40, -46, 10.6], ha: 96, fs: 'open', lean: 16, hip: [-3, -30], hand: [13, 11] })],
    [5, P({ S: [-10, 2, 10.6], E: [4, -40, 10], W: [19, -31, 9.4], K: [28, -20, 7.8], ha: 30, fs: 'hang', lean: 22, hip: [-1, -30], hand: [16, 11] })], [6, P({ S: [-11, 2, 9.8], E: [0, -37, 7.8], W: [11, -23, 7.2], K: [20, -12, 7], ha: 40, fs: 'flat', lean: 29, hip: [0, -29], hand: [17, 10], head: 'down' })], [7, P({ S: [-11, 2, 9.4], E: [-1, -36, 7.4], W: [9, -22, 7.4], K: [18, -12, 7.2], ha: 36, fs: 'flat', lean: 30, hip: [0, -29], hand: [17, 10], head: 'down' })], [8, P({ E: [-14, -38, 6], W: [-9, -27, 8], K: [-5, -17, 6.6], ha: -12, fs: 'hang', lean: 24 })], [9, P({ E: [-23, -41, 6.2], W: [-24, -29, 8.8], K: [-23, -17, 6.6], ha: -6, fs: 'hang' })]],
  // struck: the man goes back, the jelly goes on
  hurt: [[0, P({ lean: 6, hip: [-3, -30], head: 'up', hand: [21, 2], E: [-24, -44, 6.4], W: [-23, -31, 9.4], K: [-19, -18, 7], ha: 14, fs: 'hang', spoon: 'spill' })], [1, P({ lean: -5, hip: [-5, -30], head: 'up', hand: [22, 1], fF: [13, 3], E: [-29, -47, 6.6], W: [-38, -41, 9], K: [-45, -32, 7.4], ha: -50, fs: 'open', spoon: 'spill' })], [2, P({ lean: 0, hip: [-4, -30], head: 'up', hand: [21, 4], fF: [12, 0], E: [-30, -46, 6.2], W: [-41, -37, 8.4], K: [-49, -25, 7.8], ha: -36, fs: 'hang', spoon: 'spill' })], [3, P({ lean: 12, hip: [-2, -30], hand: [18, 6], E: [-26, -42, 6.2], W: [-32, -28, 9.6], K: [-33, -14, 7.8], fs: 'flat', spoon: 'empty' })], [4, P({ lean: 19, hand: [19, 9], W: [-29, -28, 9.2], K: [-28, -15, 7], spoon: 'empty' })]],
};
// the arm takes the ground behind him and pulls him back to it, his feet going after. Its hold is at -54 from where he stood
const DODGE = (() => { const sum = [0, 0, -5, -15, -25, -31, -33, -33]; return [P({ K: [-34, -13, 7.6], W: [-33, -26, 9], lean: 24 }), P({ E: [-29, -37, 5.6], W: [-42, -24, 6.6], K: [-54, -12, 8.6], ha: -40, fs: 'flat', lean: 30, hip: [1, -29] }), P({ E: [-28, -36, 5.8], W: [-40, -24, 7], K: [-54 - sum[2], -12, 8.8], ha: -36, fs: 'flat', lean: 34, hip: [0, -28], fN: [3, 2], fF: [15, 3] }), P({ E: [-26, -36, 6.4], W: [-33, -24, 8.6], K: [-54 - sum[3], -12, 9], ha: -24, fs: 'flat', lean: 36, hip: [-1, -28], fN: [8, 4], fF: [20, 7], hand: [20, 3], skirt: 16 }), P({ E: [-24, -39, 6.8], W: [-29, -26, 10.4], K: [-54 - sum[4], -13, 8.6], ha: -8, fs: 'flat', lean: 32, hip: [-1, -29], fN: [8, 3], fF: [20, 5], hand: [20, 4], skirt: 18 }), P({ E: [-24, -40, 6.6], W: [-28, -27, 10], K: [-27, -14, 7.6], fs: 'flat', lean: 24, hip: [-1, -29], fN: [3, 0], fF: [15, 1], skirt: 8 }), P({ lean: 17, K: [-28, -15, 7], fF: [12, 0], skirt: 2 }), IDLE]; })();

function poseOf(f) {
  const j = f.j, a = f.a ?? j * 0.8;
  if (f.walk) {
    // two creatures out of step. The arm swings its fist past his hip, sets the knuckles down before him, bears on them
    // and swells; and the old man is heaved after it, his feet pattering to keep up. (root: how far he has gone by this
    // key; whatever stands on the floor goes back by exactly that)
    const q = j, N = [[-2, 0], [-3, 0], [-1, 4, 1], [3, 5], [5, 0], [1, 0], [-1, 0], [-2, 0]], F = [[14, 0], [13, 0], [12, 0], [9, 0], [5, 0], [7, 4, 1], [12, 5], [14, 0]];
    const p = P({ fN: [...N[q], 0].slice(0, 3), fF: [...F[q], 0].slice(0, 3), hip: [[1, 0, 0, -2, -2, -1, 1, 2][q], -31 + [0, 0, 1, 2, 2, 1, 0, 0][q]], lean: [15, 16, 21, 31, 34, 31, 24, 18][q], hand: [[20, 20, 19, 17, 17, 18, 19, 20][q], [8, 9, 8.6, 8.6, 8, 7, 8, 8][q]], skirt: [0, 2, 2, -10, -16, -12, -2, 4][q] });
    p.S = [-14, 2, [9, 9, 8.8, 8.8, 8.8, 8.6, 8.6, 8.8][q]];
    p.E = [[-21, -39, 7.8], [-15, -36, 7.4], [-3, -34, 6], [-5, -34, 5.8], [-9, -35, 5.8], [-13, -36, 6], [-15, -37, 6.6], [-18, -39, 7.4]][q];
    p.W = [[-15, -28, 8.8], [-4, -27, 8.2], [6, -23, 6.8], [3, -23, 6.6], [-2, -24, 6.8], [-7, -25, 7.2], [-9, -26, 7.8], [-12, -27, 8.4]][q];
    p.K = [[-6, -17, 6.4], [6, -18, 6.2], [13, -11, 8.4], [10, -11, 9], [6, -11, 8.8], [2, -11, 8.2], [0, -11, 7.6], [-1, -12, 7]][q];
    p.fs = 'fist'; p.ha = [-24, 24, 12, 4, -4, -12, -16, -20][q];
    return { ...p, a, glug: j, breath: 0, sway: [0, 1, 1, -1, -2, -1, 0, 1][q], drip: -1 };
  }
  if (f.name === 'idle') {
    // two creatures breathing out of step: his chest, and three keys after it the arm, that swells above as it empties below
    const b = [0, 0, 1, 1, 2, 2, 1, 0], q = sin(a - 2.2), p = P({ hip: [0, -31 + [0, 0, 0, 0, 1, 1, 0, 0][j]], lean: 20 + b[j], hand: [19, 9 - [0, 0, 1, 1, 0, 0, 0, 0][j]] });
    p.W = [-28 + (q > 0.5 ? -1 : 0), -29 + (q < -0.5 ? 1 : 0), 8.8 + q * 0.7]; p.K = [-27, -16, 6.9 - q * 0.6]; p.E = [-25, -42 + (q < -0.6 ? 1 : 0), 6.2 + cos(a - 2.2) * 0.4];
    return { ...p, a, glug: j, breath: b[j], sway: sin(a), look: j === 3 || j === 4, blink: j === 6, drip: j };
  }
  const p = f.name === 'dodge' ? { ...DODGE[j] } : track(TRACKS[f.name] || [[0, IDLE]], j);
  return { ...p, a, glug: (j * 3) % 8, breath: 0, sway: sin(a), look: (f.tip || f.name === 'gulp' && j < 4) && 1, drip: -1 };
}
function solve(st, p) {
  const J0 = joint(st.P(p.hip), 180 - p.lean, 3), w = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], sh = w(J0.at(21, 0)), hip = p.hip;
  const leg = (h, [x, up, toe]) => { const q = ikp(h, [x, -up - (toe ? 7 : 5)], TH, SK, -1); return { h, k: q.mid, a: q.end, toe: toe > 0.5 }; };
  const s = w(J0.at(20.8, 5.4)), q = ikp(s, add(sh, p.hand), UA, FA, 1), S = [...add(sh, p.S), p.S[2]];
  return { J0, w, hip, sh, nk: w(J0.at(24.9, 1.8)), lN: leg(at(hip, -1, 1), p.fN), lF: leg(at(hip, 5, 0), p.fF), aF: { s, e: q.mid, w: q.end }, S, E: p.E, W: p.W, K: p.K };
}

// ---------------------------------------------------------------- the man
// a stocking leg in worn breeches, its buckled shoe
function leg(st, g, far) {
  const B = far ? dim(BREECH, 1) : BREECH, ST = dim(SHIRT, 1);
  st.part((L) => {
    st.limb(L, g.k, g.a, 2.9, 1.8, ST, { belly: 0.35, at: 0.3, base: 0.5, contrast: 0.45 });
    st.limb(L, g.h, g.k, 4.6, 3.4, B, { belly: 0.16, base: 0.5, contrast: 0.5, fn: (x, y, v) => v + ((x * 2 + y) % 9 === 0 ? -0.12 : 0) });
    // the cuff at the knee
    const q = st.P(g.k).map(R); L.rect(q[0] - 3, q[1] + 1, 7, 2, B[1]); L.rect(q[0], q[1] + 1, 3, 1, B[4]);
    const pal = far ? SHOEF.pal : SHOE.pal, id = far ? 'F' : 'N';
    if (g.toe) st.stamp(L, made('toe' + id, SHOET, pal), [2, 0], g.a); else st.stamp(L, made('shoe' + id, SHOE.px, pal), [3, 5], at(g.a, 0, 5));
  }, { sep: BREECH[0] });
}
// the spoon, held level whatever the rest of him does; or at his lips; or with what was in it in the air
function spoon(L, x, y, how) {
  if (how === 'sip') { L.rect(x - 9, y, 11, 1, BRASS[5]); L.rect(x - 14, y, 6, 1, BRASS[6]); L.rect(x - 13, y + 1, 5, 1, BRASS[4]); L.rect(x - 12, y + 2, 3, 1, BRASS[2]); return; }
  L.rect(x - 4, y, 14, 1, BRASS[4]); L.rect(x + 2, y, 7, 1, BRASS[6]); L.rect(x + 9, y, 7, 1, BRASS[5]); L.rect(x + 9, y + 1, 6, 1, BRASS[4]); L.rect(x + 10, y + 2, 4, 1, BRASS[2]);
  if (how === 'level') { L.rect(x + 10, y - 1, 5, 1, J[4]); L.rect(x + 11, y - 2, 3, 1, J[5]); }
  if (how === 'spill') { L.rect(x + 12, y - 8, 3, 3, J[4]); L.rect(x + 13, y - 8, 2, 1, J[5]); L.rect(x + 17, y - 4, 2, 2, J[4]); L.rect(x + 9, y - 5, 2, 2, J[3]); }
}
// the arm that is still his: a rolled sleeve, a wasted forearm, two fingers and a thumb on the spoon
function spoonArm(st, A0, how) {
  st.part((L) => {
    st.limb(L, A0.e, A0.w, 2.3, 1.5, SKIN, { belly: 0.2, base: 0.52, contrast: 0.5 });
    st.limb(L, A0.s, A0.e, 3.6, 3.2, SHIRT, { belly: 0.16, base: 0.42, contrast: 0.5 });
    const J1 = joint(st.P(A0.e), angOf(A0.e, A0.w), 5); sculpt(L, J1.pts([[-2, -3.4], [2.5, -3.6], [3.2, 0], [2.5, 3.6], [-2, 3.4]]), SHIRT, { bevel: 1.6, base: 0.62, contrast: 0.45 });
    if (how !== 'none' && how !== 'teeth') { const w = st.P(A0.w).map(R); spoon(L, w[0] + 3, w[1] - 1, how); }
    st.stamp(L, made('hand', HAND, FACE), [1, 2], A0.w);
  }, { sep: SKIN[0] });
}
// a sunk chest in a linen shirt; the near side of it gone to jelly over its ribs; the leather apron tied on over that,
// eaten back along its edge
const EATEN = [[21.1, 2.4], [16.4, 5], [13, 1.4], [8, 3.4], [5, -0.6], [0, 0.4], [-1.6, -1.5]];
function trunk(st, sk, p, o = {}) {
  const { J0, hip } = sk;
  st.part((L) => { sculpt(L, J0.pts([[-4, -5], [5.5, -8.4], [14.8, -5.2], [24, -3.2], [26.1, 2.4], [23.4, 6.6], [15.5, 8.4], [8.7, 6.4], [1.2, 9.1]]), SHIRT, { bevel: 3, base: 0.42, contrast: 0.5 }); });
  st.part((L) => {
    const a = J0.at(18, -3.2), b = J0.at(5, -0.4), c = J0.at(0, 0), M = goo(L, [[...a, ...b, 8.6, 7], [...b, ...c, 7, 5]], 3);
    jelly(L, M, { deep: 6, lift: -0.2, top: 3, over: st.frame.img });
    // two ribs, thick and pale, from the spine forward and down
    inside(L, M, (t) => { for (let i = 0; i < 2; i++) for (let n = 0; n <= 26; n++) { const u = n / 26, q = J0.at(17 - i * 7 - u * u * 3, -9 + u * 13).map(R); t.rect(q[0], q[1] + 3, 1, 1, J[0]); t.px(q[0], q[1], u < 0.3 ? BONE[4] : BONE[5]); t.px(q[0], q[1] + 1, BONE[4]); t.px(q[0], q[1] + 2, BONE[3]); } });
  }, { sep: A[0] });
  st.part((L) => {
    const w = [1.2, 9.6], hm = add(hip, dir(p.skirt || 0), 18.5), sw = R(p.sway || 0), across = dir((p.skirt || 0) + 90), F = J0.at(...w), hem = (n, k = 0) => { const q = st.P(add(hm, across, n + sw)); return [q[0], min(q[1] + k, st.frame.oy - 3)]; };
    const M = sculpt(L, [...J0.pts([[23.4, 6.6], [19, 9.2], [12.2, 7.6], [4.7, 10]]), hem(14, -1), hem(9, 1), hem(1), ...J0.pts(EATEN.slice().reverse())], HIDE, { bevel: 2.6, base: 0.5, contrast: 0.55, dome: 0.12, fn: (x, y, v) => {
      const X0 = x - st.frame.ox - hip[0], Y0 = y - st.frame.oy - hip[1], d = dir(p.skirt || 0), s = X0 * d[0] + Y0 * d[1], t = X0 * across[0] + Y0 * across[1];
      if (s > 0 && s < 17.5) { const u = t - s * 0.16; if (abs(u - 3.4) < 0.8 && s > 3) return v - 0.24; if (abs(u - 8) < 0.7 && s > 5) return v - 0.2; if (abs(u - 5) < 0.8 && s > 4) return v + 0.16; }   // its stiff folds
      return v;
    } });

    // the strap round the neck, the belt, a breast pocket and two phials in it
    const a = J0.at(21, 4).map(R); L.line(a[0], a[1], a[0] - 1, a[1] - 5, HIDE[4]); L.line(a[0] + 1, a[1], a[0], a[1] - 5, HIDE[2]);
    const b0 = J0.at(3, -8), b1 = J0.at(5.4, 8.6), n = R(abs(b1[0] - b0[0])) || 1; for (let i = 0; i <= n; i++) { const x = R(lerp(b0[0], b1[0], i / n)), y = R(lerp(b0[1], b1[1], i / n)); L.px(x, y, HIDE[4]); L.px(x, y + 1, HIDE[1]); }
    const c = J0.at(15.2, 7).map(R); L.rect(c[0] - 1, c[1], 4, 1, HIDE[5]); L.rect(c[0] - 1, c[1] + 1, 4, 2, HIDE[2]); L.rect(c[0], c[1] - 3, 1, 3, GL[4]); L.rect(c[0] + 2, c[1] - 2, 1, 2, WINE[3]);
    const w0 = J0.at(5, 5).map(R); L.rect(w0[0] - 1, w0[1] - 1, 3, 4, BRASS[4]); L.rect(w0[0], w0[1], 1, 2, HIDE[0]); L.rect(w0[0] - 1, w0[1] - 1, 3, 1, BRASS[6]);
  }, { sep: HIDE[0] });
  st.part((L) => {
    // the bright lip of jelly along what it is eating
    const E = J0.pts(EATEN); for (let i = 0; i < 4; i++) { const [ax, ay] = E[i], [bx, by] = E[i + 1], n = max(1, Math.ceil(max(abs(bx - ax), abs(by - ay)))); for (let q = 0; q <= n; q++) { const x = R(lerp(ax, bx, q / n)), y = R(lerp(ay, by, q / n)); L.px(x, y, J[5]); } }
  });
}
function head(st, sk, p) {
  const h = HEADS[p.head], q = sk.nk;
  st.part((L) => {
    st.limb(L, at(sk.sh, 1, 0), at(q, 3, -4), 3, 2.6, dim(SKIN, 1), { belly: 0, base: 0.46 });
    st.stamp(L, made('head' + p.head, h.px, FACE), h.neck, q);
    const at0 = ([x, y]) => st.P(at(q, x - h.neck[0], y - h.neck[1])).map(R);
    if (p.look) { const a = at0(h.lens[0]), b = at0(h.lens[1]); L.rect(a[0], a[1], 2, 2, GL[5]); L.rect(b[0], b[1], 1, 2, GL[5]); }
    if (p.spoon === 'teeth') { const m = at0(h.mouth); L.rect(m[0] - 1, m[1], 3, 1, BRASS[2]); L.rect(m[0] + 1, m[1], 9, 1, BRASS[5]); L.rect(m[0] + 2, m[1] + 1, 7, 1, BRASS[2]); L.rect(m[0] + 9, m[1] - 1, 2, 2, BRASS[6]); }
  }, { sep: SKIN[0] });
}

// ---------------------------------------------------------------- the glass
// the carboy: neck-down in his back, tipped away from him, strapped there before it took. s runs from its mouth to its
// foot, t across it (+ toward his face). o: angle, low (px the cure has sunk), crack 0..2, glug, bare (no strap)
const GLOBE = 12.8, MID = 17, FOOT = 10.6, wide = (s) => { if (s < -3 || s > MID + FOOT) return -1; if (s < 3) return 2.8; if (s < MID) { const u = (s - 3) / (MID - 3); return lerp(2.8, GLOBE, u * u * (3 - 2 * u) * 0.25 + sin((u * Math.PI) / 2) * 0.75); } return GLOBE * Math.sqrt(1 - ((s - MID) / FOOT) ** 2); };   // half its width: a neck, long round shoulders, a round foot
const shard = (L, x, y, h, w = 4) => { L.poly([[x, y], [x + w, y + 1], [x + w * 0.3, y - h]], GL[3]); L.line(R(x), R(y), R(x + w * 0.3), R(y - h), GL[5]); };
function carboy(st, o0, o = {}) {
  const Jb = joint(o0, o.angle ?? 201, 3), lv = o.glug ?? 7, broke = o.broken;
  st.part((L) => {
    const [cx, cy] = Jb.at(MID, 0), top = R(cy) - (broke ? -4 : 5) + R((o.low || 0) * 0.8) + (lv > 2 && lv < 6 ? 1 : 0), rx = Math.sqrt(max(1, (GLOBE - 2.2) ** 2 - (top - cy) ** 2)), ry = max(1.6, rx * 0.2);
    const cut = (x, y) => broke && y < cy + 1 - 6 * abs((((x - cx + 40) % 8) / 4) - 1) + (x > cx ? 4 : 0);
    const body = (M) => { for (let y = R(cy) - 32; y < cy + 32; y++) for (let x = R(cx) - 32; x < cx + 32; x++) { const [s, t] = Jb.st(x + 0.5, y + 0.5); if (abs(t) <= wide(s) && !cut(x, y) && y < st.frame.oy) M.px(x, y, ON); } };
    sculpt(L, body, GL, { bevel: 90, base: 0, contrast: 1, fn: (x, y, v, d) => {
      const lit = v / max(0.05, 1 - (d / 90) ** 2), u = (x + 0.5 - cx) / rx, w = (y + 0.5 - top) / ry, e = u * u + w * w, a = (x + 0.5 - cx) / GLOBE, b = (y + 0.5 - cy) / GLOBE;
      if (d < 1.3) return { c: lit > 0.3 ? GL[4] : lit > -0.4 ? GL[3] : GL[2] };
      if (d < 2.1) return { c: lit > 0.2 ? GL[1] : GL[0] };                                                  // the thickness of the glass
      if (e <= 1) return { c: e < 0.62 ? CURE[4] : w > 0 ? CURE[6] : CURE[3] };                                  // the round top of the cure
      if (y > top) return { c: a * 0.7 - b * 0.7 < -0.62 ? CURE[5] : a * 0.7 - b * 0.7 < -0.12 ? CURE[4] : a < 0.62 ? CURE[3] : CURE[2] };   // the light gathers low, on its far side
      return { c: a * 0.6 - b * 0.8 > 0.62 ? GL[1] : GL[0] };
    } });
    const X = R(cx), Y = R(cy);
    if (!broke) {
      // hard lights, where the light is whatever way it tips: a window on its brow, a spark under it, a thin return behind
      L.rect(X + 3, Y - 7, 3, 2, GL[5]); L.rect(X + 5, Y - 5, 3, 3, GL[5]); L.rect(X + 8, Y - 1, 1, 4, GL[4]); L.rect(X - 10, Y - 1, 1, 4, GL[3]); L.rect(X - 9, Y + 3, 1, 3, GL[3]);
      // what is left of its label
      const e = [X - 6, Y + 4]; L.rect(e[0], e[1], 7, 5, PARCH[4]); L.rect(e[0], e[1] + 4, 5, 1, PARCH[2]); L.rect(e[0], e[1], 1, 4, PARCH[3]); L.rect(e[0] + 2, e[1] + 2, 4, 1, PARCH[3]);
      // the crack, a hair, branching; and the ones that come
      const hair = (l, c) => { const q = l.map((u) => Jb.at(...u).map(R)); for (let i = 0; i + 1 < q.length; i++) L.line(...q[i], ...q[i + 1], c); };
      hair([[26, 0], [23, -1], [21, 1], [19, 0]], o.crack ? GL[5] : GL[3]); hair([[23, -1], [21, -4]], o.crack ? GL[4] : GL[2]);
      if (o.crack) { hair([[19, 0], [17, 1], [15, 4], [10, 5]], GL[5]); hair([[17, 1], [12, -4], [9, -3]], GL[4]); } if (o.crack > 1) { hair([[15, 4], [18, 8]], GL[5]); hair([[21, -4], [15, -8], [11, -6]], GL[5]); hair([[26, 0], [24, 4], [20, 6]], GL[4]); }
      // the glug: a bubble squeezes out of the neck, wobbles up and breaks
      const g = o.low > 9 ? null : [[7, 0, 0], [9, 3, 1], [12, 6, 1], [14, 6, 1], null, null, null, null][lv]; if (g) { const q = Jb.at(g[0], g[1]).map(R); if (q[1] > top + 2) { L.rect(q[0], q[1] - 1, g[2] + 2, 1, CURE[6]); L.rect(q[0] - 1, q[1], 1, 2, CURE[5]); L.rect(q[0], q[1], g[2] + 1, 2, CURE[2]); } }
    }
    // the strap that held it to him
    // (one band, level whichever way the glass tips, and its buckle)
    if (!o.bare) {
for (let x = X - 14; x <= X + 14; x++) for (let n = 0; n < 2; n++) { const y = Y + n + R(2 * (1 - ((x - X) / 13) ** 2)), [u, t] = Jb.st(x + 0.5, y + 0.5); if (abs(t) <= wide(u) - 0.6 && y < st.frame.oy) L.px(x, y, n ? HIDE[2] : HIDE[5]); }
      L.rect(X + 4, Y, 4, 4, BRASS[4]); L.rect(X + 4, Y, 4, 1, BRASS[6]); L.rect(X + 5, Y + 1, 2, 2, HIDE[1]);
    }
  }, { sep: GL[0] });
  return Jb;
}
// its neck, let into the top of him: glass for three pixels, a lip of jelly round it, and under that the gold going to green
function neck(st, Jb) {
  st.part((L) => {
    for (let s = 5.5; s >= -5; s -= 0.5) for (let t = -4.5; t <= 4.5; t += 0.5) {
      const q = Jb.at(s, t).map(R), a = abs(t);
      if (s > 1.4) { if (a <= 3) L.px(q[0], q[1], a > 1.9 ? (t > 0 ? GL[4] : GL[3]) : CURE[4]); }
      else if (s > 0.4) L.px(q[0], q[1], a > 3 ? J[4] : J[5]);
      else if (a <= 2.4 + s * 0.3) L.px(q[0], q[1], s > -1.6 ? CURE[4] : s > -3.2 ? Z.bile[4] : J[3]);
    }
  });
}
// a swan-neck of blown glass out of the hump, over his head, a brass rose at its end: clear of the carboy behind it
function swan(st, sk, p) {
  const J1 = joint(st.P(sk.w(sk.J0.at(21.5, -2.6))), 180 - (p.lean - 20) * 0.7, 3), C = [[0, 0], [9, -1], [19, 0], [25, 4], [26, 11], [22, 17]].map((q) => J1.at(q[0], q[1]));
  st.part((L) => {
    const sm = []; for (let i = 0; i + 1 < C.length; i++) { const a = C[max(0, i - 1)], b = C[i], c = C[i + 1], d = C[min(C.length - 1, i + 2)]; for (let t = 0; t < 1; t += 0.1) sm.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t))); }
    for (const [x, y] of sm) L.rect(R(x) - 1, R(y) - 1, 3, 3, GL[3]);
    for (const [x, y] of sm) L.rect(R(x), R(y), 1, 1, A[4]);
    sm.forEach(([x, y], i) => { if (i % 17 < 6) L.px(R(x) + 1, R(y) - 1, GL[5]); });
    const e = C[C.length - 1].map(R); L.rect(e[0] - 1, e[1] - 1, 4, 3, BRASS[4]); L.rect(e[0], e[1] - 1, 3, 1, BRASS[6]); L.rect(e[0] + 1, e[1] + 2, 3, 2, BRASS[3]); L.rect(e[0] + 2, e[1] + 2, 2, 1, BRASS[5]);
  }, { sep: GL[0] });
}

// ---------------------------------------------------------------- the great arm
// what floats in it goes its own way: how far each has drifted at phase a
const drift = (a, n) => [R(1.4 * sin(a + n * 2.1)), R(1.6 * cos(a * (n & 1 ? 1 : -1) + n * 1.3))];
function hump(st, sk, p) {
  const S = st.P(sk.S), n = st.P(sk.nk), b = p.breath;
  st.part((L) => {
    const M = goo(L, [[S[0] - 1, S[1] - 1, S[0] + 4, S[1] - 1, 5, 6.2 + b * 0.3], [S[0] + 4, S[1] - 1, n[0] - 6, n[1] + 3, 6, 4]], 3);
    jelly(L, M, { deep: 6, over: st.frame.img, ghost: st.frame.img });
  }, { sep: A[0] });
}
// where along the arm each thing floats: 0 the shoulder, 1 the elbow, 2 the forearm, 3 the hand. They are always there, and
// go further apart as it is drawn out; each needs so much room, and where the arm is thin it swells round it
const ADRIFT = { bone: 0.5, bottle: 1.14, drowned: 1.96 };
function greatArm(st, sk, p) {
  const f2 = (q) => [...st.P(q), q[2]], S = f2(sk.S), E = f2(sk.E), W = f2(sk.W), K = f2(sk.K), a = p.a, d = dir(p.ha), n = dir(p.ha + 90), z = 0.55 + 0.45 * (K[2] / 6.8), floorY = st.frame.oy, tips = [], under = Img.from(st.frame.img);
  const loc = (t, s) => [K[0] + (n[0] * t + d[0] * s) * z, min(floorY - 2.4, K[1] + (n[1] * t + d[1] * s) * z)];
  const fing = ([t0, s0, t1, s1, r0]) => st.part((L) => {
    const r = r0 * (0.7 + 0.3 * z), kn = loc(t0, s0), tp = loc(t1, s1), md = [lerp(kn[0], tp[0], 0.45) + n[0] * 1.2, lerp(kn[1], tp[1], 0.45) + n[1] * 1.2]; tp[1] = min(tp[1], floorY - r); md[1] = min(md[1], floorY - r);
    jelly(L, goo(L, [[...kn, ...md, r + 0.4, r - 0.3], [...md, ...tp, r - 0.2, r + 0.3]], 1.5), { deep: 3, lift: 0.9, ghost: under }); tips.push(tp);   // no nail: the tip a clear bead
    L.rect(R(tp[0]) + 1, R(tp[1]) - 1, 1, 2, J[5]);
  }, { sep: J[0] });
  const fs = FING[p.fs]; fing(fs[0]);
  st.part((L) => {
    const C = [S, E, W, K], along = (u) => { const i = min(2, floor(u)), t = u - i, q0 = C[max(0, i - 1)], q1 = C[i], q2 = C[i + 1], q3 = C[min(3, i + 2)]; return [0, 1, 2].map((v) => (v > 1 ? lerp(q1[2], q2[2], t) : q1[v] + 0.22 * t * (q2[v] - q0[v]) * (1 - t) ** 2 + (q2[v] - q1[v]) * t * t * (3 - 2 * t) - 0.22 * t * t * (1 - t) * (q3[v] - q1[v]))); };
    const sm = Array.from({ length: 19 }, (_, i) => along(i / 6)), at0 = (u) => { const q = along(u), v = along(min(3, u + 0.08)), w = along(max(0, u - 0.08)), l = hypot(v[0] - w[0], v[1] - w[1]) || 1; return { q, d: [(v[0] - w[0]) / l, (v[1] - w[1]) / l] }; };
    const room = (u, r) => { const q = along(u); for (const o of sm) { const k = hypot(o[0] - q[0], o[1] - q[1]) / (r * 1.7); if (k < 1) o[2] = max(o[2], r * Math.sqrt(1 - k * k)); } }; room(ADRIFT.bottle, 5.6); room(ADRIFT.drowned, 6.8); room(ADRIFT.bone, 5.6);
    // it hangs: wherever it lies across the air its weight is under it, and it runs down in strings
    const caps = [], flat = []; for (let i = 0; i + 1 < sm.length; i++) { const q = sm[i], o = sm[i + 1], l = hypot(o[0] - q[0], o[1] - q[1]) || 1, h = (abs(o[0] - q[0]) / l) ** 2, low = max(q[1], o[1]) + q[2] > floorY - 9 ? 0 : 1; caps.push([q[0], q[1], o[0], o[1], q[2] + (i < 6 ? p.breath * 0.2 : 0), o[2]]); if (h > 0.3 && low) { const g = q[2] * 0.3 * h; caps.push([q[0], q[1] + g, o[0], o[1] + g, q[2] * 0.82, o[2] * 0.82]); flat.push([q[0], q[1] + q[2] + g * 0.4, i]); } }
    flat.filter((_, i) => i % 4 === 1).slice(0, 3).forEach(([x, y], i) => caps.push([x, y - 2, x, y + 2 + ((p.glug + i * 3) % 5), 1.9, 1.3]));
    const M = goo(L, caps, 3);
    // the lamps in it: one to each swelling, and a thread of light through whatever is drawn out thin
    const lamps = [[S[0] - 4, S[1] + 6, 7]]; if (W[2] > 6.4) lamps.push([W[0], W[1] + 2, W[2] * 1.2]); if (K[2] > 8) lamps.push([K[0], K[1], K[2] * 1.05]);
    for (let i = 3; i + 1 < sm.length; i++) { const q = sm[i], o = sm[i + 1]; if (q[2] < 7.4 && o[2] < 7.4) lamps.push([q[0], q[1] + 1, q[2] * 0.62, o[0], o[1] + 1]); }
    jelly(L, M, { deep: 7, glow: lamps, over: st.frame.img, ghost: under });
    const B0 = [[0.24, -0.35, 0], [0.86, 0.3, 1], [1.5, -0.4, 0], [2.42, 0.42, 1], [2.72, -0.35, 0]];
    inside(L, M, (t) => {
      const [bx, by] = drift(a, 1), [gx, gy] = drift(a, 2), [hx, hy] = drift(a, 3), b = at0(ADRIFT.bone), g = at0(ADRIFT.bottle).q, h = at0(ADRIFT.drowned).q, k = angOf([0, 0], b.d) + 9 + by * 2;
      bone(t, [b.q[0] + bx * 0.7, b.q[1] + 1 + by * 0.5], dir(k));
      sunk(t, made('bottle', BOTTLE, SUNK), g[0] - 3 + gx * 0.7, g[1] - 5 + gy);
      sunk(t, made('drowned', DROWNED, SUNK), h[0] - 6.5 + hx * 0.7, h[1] - 7 + hy);
      // his other eye, come loose and fetched up in the back of the hand: it looks where he does
      const [ex, ey] = drift(a, 4); sunk(t, made(p.blink ? 'lid' : 'eye', p.blink ? LID : EYE, SUNK), K[0] - d[0] * 1.5 - 3 + ex * 0.5, K[1] - d[1] * 1.5 - 3 + ey * 0.5);
      for (const [u, v, big] of B0) { const o = at0(u), r = o.q[2]; if (r < 5) continue; const up = (p.glug + R(u * 5)) % 4; bubble(t, o.q[0] - o.d[1] * r * v - 1, o.q[1] + o.d[0] * r * v - up, big); }
    });
    // one long light of its own skin, over everything that is in it
    let run = 0; const acc = sm.map((q, i) => (run += i ? hypot(q[0] - sm[i - 1][0], q[1] - sm[i - 1][1]) : 0)), bb = M.bounds();
    for (let y = bb.y; y < bb.y + bb.h; y++) for (let x = bb.x; x < bb.x + bb.w; x++) {
      if (!M.a(x, y)) continue; let k = 0, best = 1e9; sm.forEach((q, i) => { const e = hypot(x - q[0], y - q[1]); if (e < best) { best = e; k = i; } }); const r = sm[k][2], dp = -M.sd(x, y); if (dp < r * 0.36 || dp > r * 0.36 + 1.7 || k > 16 || (p.tap !== 'shut' && k < 9)) continue;
      const gx = M.sd(x + 2, y) - M.sd(x - 2, y), gy = M.sd(x, y + 2) - M.sd(x, y - 2), nn = hypot(gx, gy) || 1; if (((gx / nn) * LIGHT[0] + (gy / nn) * LIGHT[1]) / 0.784 < 0.5 || (R(acc[k]) + 6) % 21 > 14) continue;
      L.px(x, y, dp < r * 0.36 + 0.8 ? J[5] : J[4]);
    }
  }, { sep: J[0] });
  for (let i = 1; i < 4; i++) fing(fs[i]);
  // a drip off the tap: a bead gathers, stretches, lets go
  const right = p.tap === 'shut', T = right ? [W[0] + W[2] - 2, W[1] - 1] : [K[0] + K[2] * 0.7, K[1] - 9];
  if (right && p.drip >= 0) st.part((L) => { const u = p.drip, x = T[0] + 8, y = T[1] + 8, v = [0, 0, 0, 0, 0, 8, 14, 18][u]; if (u < 5) drip(L, x, y, [0, 1, 2, 4, 6][u]); else if (y + v < floorY - 3) { L.rect(R(x) - 1, R(y) + v, 2, 3, J[4]); L.rect(R(x), R(y) + v, 1, 2, J[5]); } });
  // the tap that has grown out of the forearm
  if (p.tap !== 'none') st.part((L) => { const g = made(p.tap === 'on' ? 'tapon' : 'tap', p.tap === 'on' ? TAPON : TAP, TAPPAL); L.blit(g, R(T[0]), R(T[1])); }, { sep: BRASS[0] });
  return { tips, tap: right ? T : [T[0] + 9, T[1] + 4], palm: loc(0, 8) };
}
const unP = (st, q) => [q[0] - st.frame.ox, q[1] - st.frame.oy];
// beads thrown off: [x, y, size] in frame pixels
const beads = (L, list) => { for (const [x, y, s] of list) { const X = R(x), Y = R(y); L.rect(X, Y, s, s, J[3]); L.rect(X, Y, s, max(1, s - 1), J[4]); L.rect(X + (s > 1 ? 1 : 0), Y, max(1, s - 1), 1, J[5]); } };

// ---------------------------------------------------------------- its end
// he goes down into himself: the legs first, then the man, and the glass last. d: the mass [half-width, height] it stands in
const POOL = [null, null, [24, 15], [27, 27], [29, 25], [32, 17], [35, 11], [37, 8], [39, 6], [41, 5]];
function death(st, f) {
  const j = f.j, a = j * 0.9, oy = st.frame.oy, P0 = st.P, D0 = POOL[j];
  const man = [P({ lean: 2, hip: [-4, -30], head: 'up', hand: [22, 0], E: [-29, -48, 6.6], W: [-38, -42, 9], K: [-44, -31, 7.4], ha: -40, fs: 'open', spoon: 'spill' }), P({ lean: 26, hip: [-2, -26], head: 'down', hand: [17, 6], fN: [-3, 0], fF: [12, 0], E: [-24, -34, 7], W: [-31, -21, 11], K: [-32, -11, 9], fs: 'flat', spoon: 'empty', low: 3 }), P({ lean: 30, hip: [-2, -20], head: 'down', hand: [18, 5], fN: [-6, 0], fF: [12, 0], E: [-22, -26, 8], W: [-29, -14, 12], K: [-31, -9, 8.4], fs: 'flat', spoon: 'empty', low: 4 }), P({ lean: 22, hip: [-1, -12], head: 'level', hand: [19, 4], S: [-12, 6, 9], spoon: 'empty', low: 5 })][j];
  const pool = (L, w, h, x0 = -2) => { const M = goo(L, [[...P0([x0 - w + h * 0.6, -h * 0.35]), ...P0([x0 + w - h * 0.6, -h * 0.35]), h * 0.42, h * 0.42], [...P0([x0 - w * 0.42, -h * 0.4]), ...P0([x0 + w * 0.22, -h * 0.4]), h * 0.55, h * 0.48], [...P0([x0 - w - 4, -1]), ...P0([x0 + w + 4, -1]), 2.4, 2.4]], max(3, h * 0.6)); for (let y = oy; y < M.h; y++) for (let x = 0; x < M.w; x++) M.d[y * M.w + x] = 0; jelly(L, M, { deep: min(7, h * 0.5), glow: [[...P0([x0 - 4, -h * 0.4]), h * 0.8]], over: null }); return M; };
  const floats = (L, M, list) => inside(L, M, (t) => { for (const [what, x, y] of list) { const q = P0([x, y]); if (what === 'bone') bone(t, [q[0] + 8, q[1] + 1], dir(97)); else sunk(t, made(what, { drowned: DROWNED, bottle: BOTTLE, eye: EYE }[what], SUNK), ...q); } });
  if (j < 3) {
    const p = { ...man, a, glug: 7, breath: 0, sway: 0, look: 0, drip: -1 }, sk = solve(st, p);
    leg(st, sk.lF, true); spoonArm(st, sk.aF, p.spoon); leg(st, sk.lN, false); trunk(st, sk, p);
    const Jb = carboy(st, sk.J0.at(19.4, -12.4), { angle: 213 - (p.lean - 20) * 0.45 + (j === 2 ? 9 : 0), low: p.low }); swan(st, sk, p); head(st, sk, p); hump(st, sk, p); greatArm(st, sk, { ...p, tap: j === 2 ? 'none' : 'shut' }); neck(st, Jb);
    if (j === 2) st.part((L) => { const M = pool(L, 24, 13); floats(L, M, [['bone', 0, -6]]); });
    return { body: [-19, j === 2 ? -52 : -64, 38, j === 2 ? 52 : 64] };
  }
  const [w, h] = D0, spect = (L, x, y) => { const q = P0([x, y]).map(R); L.rect(q[0], q[1], 5, 4, BRASS[3]); L.rect(q[0] + 6, q[1], 5, 4, BRASS[3]); L.rect(q[0], q[1], 5, 1, BRASS[5]); L.rect(q[0] + 6, q[1], 5, 1, BRASS[5]); L.rect(q[0] + 1, q[1] + 1, 3, 2, GL[3]); L.rect(q[0] + 7, q[1] + 1, 3, 2, GL[3]); L.rect(q[0] + 2, q[1] + 1, 2, 1, GL[5]); L.rect(q[0] + 8, q[1] + 1, 2, 1, GL[5]); L.rect(q[0] + 5, q[1] + 1, 1, 1, BRASS[4]); L.rect(q[0] - 3, q[1], 3, 1, BRASS[2]); };
  const spoonOn = (L, x, y) => { const q = P0([x, y]).map(R); spoon(L, q[0], q[1], 'empty'); };
  // the glass rides the mass down, tips, and bursts as it meets the floor (key 7); after that nothing moves but the gold
  const glass = [null, null, null, [[-9, -18], 210, 5, 0], [[-11, -15], 216, 6, 0], [[-13, -10], 226, 7, 1], [[-15, -8], 238, 7, 2], [[-15, -7], 246, 9, 2], [[-15, -6], 249, 11, 2], [[-15, -6], 249, 12, 2]][j];
  const jar = () => carboy(st, P0(glass[0]), { angle: glass[1], low: glass[2], crack: glass[3], broken: j > 6, bare: j > 5 });
  const adrift = [null, null, null, [[-26, -18], [0, -8], [-14, -15], [8, -14]], [[-27, -15], [1, -8], [-13, -13], [10, -12]], [[-29, -13], [3, -7], [-10, -11], [16, -9]], [[-31, -11], [5, -5], [-6, -9], [20, -8]], [[-32, -10], [6, -4], [-4, -8], [23, -7]], [[-33, -9], [6, -3], [-3, -8], [25, -6]], [[-33, -9], [6, -3], [-3, -8], [25, -6]]][j], sunkIn = (L, M) => floats(L, M, ['drowned', 'bone', 'bottle', 'eye'].map((n, i) => [n, ...adrift[i]]));
  const tapOn = (x, y) => st.part((L) => { const q = P0([x, y]).map(R); L.blit(made('tap', TAP, TAPPAL), q[0], q[1]); }, { sep: BRASS[0] });
  if (j === 3 || j === 4) {
    const p = { ...(j === 3 ? man : P({ lean: 14, hip: [0, -5], head: 'up', hand: [19, 0], spoon: 'empty' })), a, glug: 7, breath: 0, sway: 0, look: 0, drip: -1 }, sk = solve(st, p);
    jar(); spoonArm(st, sk.aF, p.spoon); if (j === 3) trunk(st, sk, { ...p, skirt: 0 }); swan(st, sk, p); head(st, sk, p);
    st.part((L) => { const M = pool(L, w, h, -4); sunkIn(L, M); wet(L, [[...P0([4, -h + 3]), 5, 1], [...P0([12, -h + 6]), 2, 1]]); }, { sep: A[0] });
    tapOn(-31, -h + 10);
  } else {
    if (j < 7) jar();
    if (j < 7) { const p = { ...P({ lean: 8 + (j - 5) * 16, hip: [1, j === 5 ? 6 : 14] }), a }; swan(st, solve(st, p), p); }   // the swan-neck goes under last but one
    if (j === 5) st.part((L) => { st.limb(L, [15, -h + 4], [16, -h - 7], 2.4, 1.6, SKIN, { base: 0.5 }); spoonOn(L, 19, -h - 10); st.stamp(L, made('hand', HAND, FACE), [1, 2], [16, -h - 8]); }, { sep: SKIN[0] });   // the last of him: the hand, and the spoon still level in it
    let M = null;
    st.part((L) => { M = pool(L, w, h, j < 7 ? -3 : -2); sunkIn(L, M); if (j > 6) for (const x of j > 7 ? [-36, 32] : [-31, 28]) beads(L, [[...P0([x, -5]), 2]]); }, { sep: A[0] });
    if (j === 5) st.part((L) => { const g = made('headup', HEADUP, FACE), q = P0([1, -h - 5]).map(R); for (let y = 0; y < 8; y++) for (let x = 0; x < g.w; x++) if (g.a(x, y)) L.px(q[0] + x, q[1] + y, g.get(x, y)); }, { sep: A[0] });
    // the gold let out of the glass, running over the green: it follows the lie of it
    if (j > 6) st.part((L) => {
      const [x0, x1] = [[-30, -6], [-39, 4], [-44, 13]][j - 7].map((x) => R(P0([x, 0])[0]));
      for (let x = x0; x <= x1; x++) { let y = 0; while (y < oy && !M.a(x, y)) y++; if (y >= oy) y = oy - 2; const e = min(x - x0, x1 - x), wv = (x * 7) % 11 < 5 ? 1 : 0; L.rect(x, y, 1, 1, e < 2 ? CURE[4] : CURE[5]); if (e > 0) L.rect(x, y + 1, 1, min(oy - y - 1, (e < 4 ? 1 : 2) + wv), CURE[4]); if (e > 5 && y + 3 + wv < oy) L.px(x, y + 3 + wv, CURE[2]); if (e > 6 && (x - x0) % 13 < 5) L.px(x, y, CURE[6]); }
    });
    if (j >= 6) st.part((L) => { spect(L, 4, -h - 2); }, { sep: A[0] });
    if (j === 6) st.part((L) => spoonOn(L, 18, -h - 5)); if (j > 6) st.part((L) => spoonOn(L, 18, -h - 0.5), { sep: A[0] });
    tapOn(j < 7 ? -34 - (j - 5) * 3 : -46, j < 7 ? -h + 2 : -8);
    if (j > 6) jar();
    // the pieces: up and out, down, still
    if (j > 6) st.part((L) => {
      const T = [[-38, 13, -46, 3, 6], [-31, 24, -34, 4, 5], [-22, 30, -27, 5, 5], [-12, 27, -8, 7, 5], [-4, 17, 1, 8, 4], [-42, 20, -52, 2, 4]];
      T.forEach(([x, y, x1, y1, n], i) => { const [u, v] = j === 7 ? [x, y] : j === 8 ? [lerp(x, x1, 0.85), y1 + (i & 1 ? 3 : 0)] : [x1, y1]; const q = P0([u, -v]); shard(L, q[0], q[1], n, 4); });
      if (j === 7) { const g = (x, y, n) => { const q = P0([x, y]).map(R); L.rect(q[0], q[1], n, n, CURE[4]); L.rect(q[0], q[1], n, 1, CURE[5]); L.px(q[0] + n - 1, q[1], CURE[6]); }; for (const [x, y, n] of [[-34, -20, 3], [-26, -27, 2], [-18, -24, 4], [-9, -21, 3], [-44, -12, 2], [-1, -13, 2], [-15, -33, 2]]) g(x, y, n); }
    });
  }
  return { body: [-22, -max(10, h + 4), 44, max(10, h + 4)] };
}

// ---------------------------------------------------------------- a key
export function draw(k, f, prev) {
  const st = stage(k, f), keep = (c) => GLOW.has(c);
  if (f.name === 'death') { const { body } = death(st, f); return st.done({ body, anch: { tie: [-14, min(-4, body[1] * 0.4)], string: [-20, min(-4, body[1] * 0.4)] }, keep }); }
  const p = poseOf(f), sk = solve(st, p), j = f.j, name = f.name, before = prev && prev.name === name && j ? poseOf(prev) : null, adv = f.adv || 0;
  leg(st, sk.lF, true);
  spoonArm(st, sk.aF, p.spoon);
  leg(st, sk.lN, false);
  trunk(st, sk, p);
  const Jb = carboy(st, sk.J0.at(19.4, -12.4), { angle: 213 - (p.lean - 20) * 0.45, low: p.low, glug: p.glug });
  swan(st, sk, p);
  head(st, sk, p);
  hump(st, sk, p);
  // where the hand came from, on the keys it is thrown
  const fling = (c, a, b, w, over) => { const a0 = angOf(c, a); let a1 = angOf(c, b); if (over && a1 > a0) a1 -= 360; if (!over && a1 < a0) a1 += 360; const r0 = hypot(a[0] - c[0], a[1] - c[1]), r1 = hypot(b[0] - c[0], b[1] - c[1]); st.part((L) => { smear(L, Array.from({ length: 15 }, (_, i) => st.P(add(c, dir(lerp(a0, a1, i / 14)), lerp(r0, r1, i / 14)))), w, FLING, { side: -1, hard: true }); }); };
  if (name === 'drip' && j === 6) fling([-20, -70], [-40, -100], at(p.K, 6, -9), 6, true);
  if (name === 'haul' && j === 6) st.part((L) => { smear(L, [[2, -15], [20, -7], [42, -3], [66, -4]].map(st.P), 5, FLING, { side: -1, hard: true }); });
  const G0 = greatArm(st, sk, p); neck(st, Jb); const tap = unP(st, G0.tap), palm = unP(st, G0.palm);
  // his own hand on the bar of the tap
  if (p.tap !== 'shut' && p.spoon === 'teeth') st.part((L) => { st.limb(L, mix(sk.aF.e, sk.aF.w, 0.5), sk.aF.w, 2, 1.5, SKIN, { belly: 0.1, base: 0.55 }); st.stamp(L, made('hand', HAND, FACE), [3, 1], sk.aF.w); }, { sep: SKIN[0] });
  st.aim([10, -62]);
  if (name === 'drip') {
    // what it is letting go: strings off the fingers while it fills, the gob itself when it is flicked
    const q = G0.tips; if (j === 3 || j === 4) st.part((L) => { drip(L, q[2][0], q[2][1] + 2, j === 3 ? 5 : 11); drip(L, q[3][0], q[3][1] + 2, j === 3 ? 2 : 6); });
    if (j === 6) st.part((L) => { jelly(L, goo(L, [[...st.P([14, -118]), ...st.P([24, -122]), 2.4, 5.4]], 2), { deep: 4, lift: 0.8 }); beads(L, [[...st.P([10, -118]), 2], [...st.P([31, -113]), 2]]); });
    if (j === 10) st.part((L) => beads(L, [[...st.P([-62, -12]), 3], [...st.P([-66, -5]), 2], [...st.P([-14, -13]), 3], [...st.P([-9, -6]), 2], [...st.P([-54, -20]), 2], [...st.P([-20, -21]), 2]]));
    if (j === 7) st.part((L) => beads(L, [[...st.P([20, -98]), 2], [...st.P([24, -90]), 2], [...st.P([14, -106]), 2]]));
    // the arm goes over his own head and touches nobody: what hurts a man close in is the spoon he jabs before him, as
    // the first one's hand did. The gob is a missile of its own
    if (f.live) { st.hit(mix(sk.aF.e, sk.aF.w, 0.2), at(sk.aF.w, 2, 0), 5); cutTo(st, f, { top: -60, near: 17, far: 32 }); }
    st.aim(j < 6 ? at(p.K, 0, 4) : j === 6 ? [24, -122] : at(p.K, 14, -4));
  } else if (name === 'spray') {
    if (j > 5 && j < 9) st.part((L) => {
      const m = G0.tap;
      for (let i = -2; i <= 2; i++) {
        const a = i * 0.25, l0 = [1, 2, 7][j - 6], l1 = [10, 14, 15][j - 6] - abs(i), q = (s) => [R(m[0] + cos(a) * s), R(m[1] + sin(a) * s + (j - 6) * s * s * 0.004)];
        for (let s = l0; s < l1 - 3; s += 0.7) { const u = (s - l0) / (l1 - l0); if (j > 6 && u > 0.3 && (floor(s) + i * 3 + 20) % 6 < 2) continue; const [x, y] = q(s); L.rect(x, y, u < 0.3 && j < 8 ? 2 : 1, u < 0.3 && j < 8 ? 2 : 1, u > 0.55 ? J[5] : i & 1 ? J[3] : J[4]); }
        const [x, y] = q(l1), z = j === 6 ? 2 : 3; L.rect(x - 1, y - 1, z, z, J[4]); L.rect(x, y - 1, z - 1, 1, J[5]); L.px(x - 1, y + z - 2, J[2]);
      }
      if (j < 8) { L.rect(R(m[0]), R(m[1]) - 2, 5, 5, SPRAY[2]); L.rect(R(m[0]) + 1, R(m[1]) - 1, 5, 2, SPRAY[3]); }
    });
    if (j === 9) st.part((L) => drip(L, G0.tap[0] - 1, G0.tap[1] + 4, 6));
    if (f.live) { st.hit(at(tap, -11, -1), at(tap, 6, -1), 5); cutTo(st, f, { low: -35, near: 24, far: 42 }); } else st.aim(tap);   // (his hand on the tap and the root of the spray)
  } else if (name === 'jet') {
    if (j > 5 && j < 9) {
      // out of the palm between the fingers: a thin hard root, a swelling, and a head torn into tongues; at the last it is
      // beads falling
      const e = [[54, -39], [61, -39], [58, -36]][j - 6], m = st.P(at(palm, -5, 0)), T = (x, y) => st.P([x, y]);
      st.part((L) => {
        const C = j === 6 ? [[...m, ...T(43, -38), 2.6, 4.8], [...T(43, -38), ...T(55, -39), 4.2, 1.2], [...T(42, -37), ...T(52, -45), 2.8, 0.9], [...T(43, -36), ...T(51, -31), 2.6, 0.9]]
          : j === 7 ? [[...m, ...T(41, -38), 2.6, 4.4], [...T(41, -38), ...T(50, -38), 4.4, 5], [...T(50, -38), ...T(63, -39), 4, 0.9], [...T(47, -40), ...T(59, -47), 2.8, 0.8], [...T(48, -36), ...T(60, -31), 3.2, 0.9], [...T(45, -36), ...T(53, -31), 2.2, 0.8]]
          : [[...m, ...T(39, -38), 2, 1.4], [...T(44, -39), ...T(48, -38), 1.2, 2.2], [...T(52, -38), ...T(56, -36), 1.2, 2.4]];
        const M = goo(L, C, j === 8 ? 0.6 : 2.4);
        sculpt(L, M, J, { fn: (x, y, v, d) => { const u = M.sd(x, y), below = M.sd(x, y + 1) > u; return { c: d < 1.3 ? (below ? J[2] : J[4]) : u < -2.6 ? AMB[6] : u < -1.7 ? AMB[5] : below ? Z.bile[4] : J[5] }; } });
        const b = T(...e); beads(L, [[b[0] + 1, b[1] - 9, 2], [b[0] + 3, b[1] - 3, 2], [b[0] + 1, b[1] + 6, 2], [b[0] - 5, b[1] - 14, 2], [b[0] - 9, b[1] + 13, 2]].slice(0, j === 6 ? 3 : 5));
      });
      st.hit(at(palm, 2, 0), at(e, -3, 0), 7); cutTo(st, f, { low: -35, near: 34, far: 70 });   // (level to its end: it goes over a crouch and a slide)
    }
    if (j < 6) st.aim(j < 5 ? at(p.K, 2, -8) : p.K);
  } else if (name === 'haul') {
    if (j === 6) { st.part((L) => beads(L, [[...st.P([82, -14]), 3], [...st.P([86, -7]), 2], [...st.P([58, -20]), 2]])); st.hit([14, -4], [58, -4], 4); st.hit([64, -9], [80, -9], 8); } else if (j === 7) st.hit([18, -32], [48, -12], 9); else if (j === 8) st.hit([4, -44], [22, -14], 9);
    if (j < 6) st.aim(at(p.K, 0, -6));
  } else if (name === 'gulp') {
    const w = st.P(p.K);
    if (j === 0) st.part((L) => beads(L, [[w[0] + 14, w[1] - 9, 3], [w[0] + 19, w[1] - 1, 2], [w[0] + 15, w[1] + 8, 2], [w[0] + 11, w[1] - 15, 2]]));
    // all of it given back: a burst of drops from the palm
    if (j === 4) st.part((L) => {
      const q = G0.palm; for (const [an, l0, l1, r] of [[-62, 5, 13, 1.8], [-34, 6, 19, 2.2], [-8, 6, 23, 2.4], [20, 6, 18, 2.2], [48, 5, 12, 1.8]]) { const u = [cos((an * Math.PI) / 180), sin((an * Math.PI) / 180)]; jelly(L, goo(L, [[q[0] + u[0] * l0, q[1] + u[1] * l0, q[0] + u[0] * l1, q[1] + u[1] * l1, 0.8, r]], 1), { deep: 2, lift: 1 }); }
      beads(L, [[q[0] + 21, q[1] - 17, 3], [q[0] + 29, q[1] - 8, 2], [q[0] + 31, q[1] + 4, 3], [q[0] + 24, q[1] + 14, 2], [q[0] + 13, q[1] - 22, 2], [q[0] + 12, q[1] + 18, 2], [q[0] + 36, q[1] - 14, 1]]);
    });
  }
  const w = sk.w, cx = p.hip[0] + (sk.sh[0] - p.hip[0]) * 0.5 - 3.5, top = min(-30, sk.nk[1] - 13);
  return st.done({ body: [cx - 19, top, 38, -top], anch: { tie: w(sk.J0.at(3.4, -7.5)), string: at(mix(sk.S, p.E, 0.55), 0, lerp(sk.S[2], p.E[2], 0.55) - 2), strap: w(sk.J0.at(23, -21)) }, keep });
}

// ---------------------------------------------------------------- what it throws
export function props(atlas, k) {
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy = 0) => { const st = stage(k, { live: 0 }); st.part((L) => paint(L, st)); const d = st.done({ keep: (c) => GLOW.has(c) }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy + oy }); };
  // a glob in the air, its tail behind it, quaking
  for (let i = 0; i < 3; i++) frame('shot' + i, (L, st) => { const q = st.P([0, -40]), v = [0, 1, -1][i]; jelly(L, goo(L, [[q[0] - 9 - (i & 1), q[1] - v, q[0], q[1], 1.2, 4.4 + v * 0.3], [q[0], q[1], q[0] + 1.5, q[1] + v * 0.6, 4.4, 4.2 - v * 0.3]], 2), { deep: 3, lift: 0.9 }); L.rect(R(q[0]) + 1, R(q[1]) - 3, 2, 1, AMB[6]); }, -40);
  // the gob it lobs: bigger, turning over
  for (let i = 0; i < 3; i++) frame('gob' + i, (L, st) => { const q = st.P([0, -40]), u = dir(180 + [20, -14, 6][i]); jelly(L, goo(L, [[q[0] + u[0] * 9, q[1] + u[1] * 9, q[0], q[1], 1.2, 5.6], [q[0] - 1.5 + i, q[1] + 1, q[0] + 1.5, q[1] + 1, 5.4, 5.2]], 2), { deep: 4, lift: 0.7 }); L.rect(R(q[0]) + 2, R(q[1]) - 3, 2, 2, AMB[6]); }, -40);
  // and where it lands: a crown, a wet ring, a stain drying
  const pool = (w, h, up) => (L, st) => { const a = st.P([-w, -h]), b = st.P([w, -h]); const M = goo(L, [[...a, ...b, h, h]], 2); jelly(L, M, { deep: 2, lift: 0.6 }); for (const [x, y] of up) { const q = st.P([x, y]); jelly(L, goo(L, [[q[0] * 0.75 + st.P([0, 0])[0] * 0.25, st.P([0, -1])[1], ...q, 2.2, 1.4]], 1), { deep: 2, lift: 0.8 }); } };
  frame('splat0', pool(7, 2.4, [[-11, -9], [-3, -13], [5, -12], [12, -8]])); frame('splat1', pool(12, 2, [[-16, -5], [15, -5]])); frame('splat2', pool(14, 1.6, [])); frame('splat3', pool(9, 1.2, []));
}
