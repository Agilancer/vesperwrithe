// The Pilloried Wretch (the Gaol), remade from scratch. Pathos and menace: a starved, half-naked prisoner still locked
// by neck and wrists in a heavy oak board bound with iron at its ends, bent double under it: his ribs and the knobs of
// his spine show, his back is striped, his hair hangs matted, his hands hang limp out of their holes, and fruit has
// dried on the oak. He is a man of Straker's bones (thigh and shin 13.5, trunk 21) with half his height taken by the
// board. He faces right, soles on y = 0. The board is drawn in a frame of its own and never leaves his neck: he rams
// with it, swings it and dies in it. The broken chain off its foot, a lock of his hair and the tail of his rag are
// cloth the game hangs on him (src/foes/redo/pillory.js).
import { clip, joint, sculpt, smear, ikp, add, dir, lerp, dim, grid, Img, R, INK, PAL } from '../_kit.mjs';

const K = { w: 9, h: 42 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = D.skin, RAGC = D.hemp, OAK = ENV.wood, IRON = ENV.iron, HAIR = [D.hemp[0], D.hemp[0], D.hemp[1], D.hemp[2], D.hemp[3]], RED = G.motley, MOSS = G.moss, PIT = ENV.bark[0];
const SKIN_F = dim(SKIN, 1), TH = 13.5, SN = 13.5, TR = 21, UA = 9.5, FA = 9;
const KEEP = new Set([SKIN[0], D.bone[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
const INKS = { k: HAIR[0], h: HAIR[2], H: HAIR[3], G: HAIR[4], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], 6: SKIN[5], m: SKIN[0], W: D.bone[5], r: RED[2] };
// his head, out through the board (pivot: the nape, col 1, row 7): he looks ahead, brows drawn up, mouth hanging; the
// same with his eyes shut; sunk on his chest; thrown back in a howl
const LEVEL = (shut) => grid(`
  ...kkkkkk...
  .khhGHhhhk..
  khGHhhHhhhk.
  hGHhkhhhkhh.
  hHhkh5hh6k6.
  hHk${shut ? '445556655' : '452256225'}
  hhk34${shut ? 'mm56mm5' : 'mW56mW5'}
  .hk334556665
  khh33444m56.
  kHhk3344556.
  .khhk3mm55..
  .kHhhh2r3h..
  ..khkhhhk...
  ...k.hkhk...`, INKS);
const SUNK = grid(`
  ...kkkkkk...
  .khhGHhhhk..
  khGHhhHhhhk.
  hGHhhGHhhHhk
  hHhhHhhhhhhh
  hHhhhhhkh5h6
  Hhhkhhhh4566
  hhkhhk3mm5mm
  hkkhk3344456
  khhhk.334466
  kHhkhk33mm5.
  .khh.hhk33h.
  ..kk..khhhk.
  ...k...hk...`, INKS);
const HOWL = grid(`
  .....khhkh...
  ...khh45566h.
  ..khh4mW5566.
  ..khh4455mW5.
  .khGhk344556.
  khGHhk334mm6.
  hGHhhk33mrrm.
  hHhhhhk3mrr5.
  HhhGhhk34m4..
  hhhHhhhk33...
  khhhhhhhh....
  .khkhhkhk....
  ..h.kh..k....`, INKS);
const HEADS = { level: LEVEL(0), shut: LEVEL(1), sunk: SUNK, howl: HOWL }, NAPE = { level: [2, 9], shut: [2, 9], sunk: [2, 6], howl: [2, 7] };
// his hands, out of their holes (pivot: the wrist, the middle of the top row): hung limp, clenched, flung out behind
const HANDS = {
  limp: grid(`
  .345..
  .345..
  34556.
  345565
  345465
  3.4.4.
  3.4.4.
  ..3...`, INKS),
  slack: grid(`
  .345..
  .345..
  .3455.
  345565
  344555
  .3.4.4
  .3.4..
  ...3..`, INKS),
  fist: grid(`
  .345..
  345566
  344546
  335455
  .2334.`, INKS),
  flung: grid(`
  ..45.55
  .345456
  3455656
  345556.
  .34454.
  ...3...`, INKS),
};
const shade = (g) => Img.from(g).recolor((c) => { const i = SKIN.indexOf(c); return i > 0 ? SKIN[i - 1] : c; });
const FARHAND = Object.fromEntries(Object.entries(HANDS).map(([k, g]) => [k, shade(g)]));
// bare feet (pivot: under the ankle, col 2, the sole on the last row): flat, up on the toes, lying with the toes down
const FEET = {
  flat: grid(`
  .345....
  .3455...
  33455565
  22334454`, INKS),
  toe: grid(`
  34......
  3455....
  .34556..
  ..23456.
  ....2344`, INKS),
  air: grid(`
  345.....
  .3455...
  .234565.
  ...23445`, INKS),
  prone: grid(`
  .345
  3455
  3454
  345.
  344.
  .34.`, INKS),
};
const FARFEET = Object.fromEntries(Object.entries(FEET).map(([k, g]) => [k, shade(g)]));

// ---------------------------------------------------------------- the board, in its frame (s along it, t up its face)
const HALF = 18, HOLE = 11.5, MIDT = 5, FACE = 10;
function board(L, J) {
  const cell = (s, t) => { const q = J.at(s + 0.5, t + 0.5); return [Math.floor(q[0] + 1e-6), Math.floor(q[1] + 1e-6)]; };
  const ln = (s0, t0, s1, t1, c) => { const a = cell(s0, t0), b = cell(s1, t1); L.line(a[0], a[1], b[0], b[1], c); };
  const box = (s0, t0, s1, t1, c) => L.poly(J.pts([[s0, t0], [s1, t0], [s1, t1], [s0, t1]]), c);
  box(-HALF, -2.4, HALF, 0.4, OAK[1]); box(-HALF, 0, HALF, FACE, OAK[3]);   // its edge, its broad face
  ln(-HALF, FACE - 1, HALF - 1, FACE - 1, OAK[5]); ln(-HALF, FACE - 2, HALF - 1, FACE - 2, OAK[4]); ln(-HALF, 0, HALF - 1, 0, OAK[4]);
  for (const [s, t, n] of [[-17, 2, 3], [4, 2, 4], [-7, 7, 3], [15, 6, 2], [14, 2, 3], [-17, 7, 2]]) ln(s, t, s + n, t, OAK[2]);   // the grain, in strokes
  ln(-HALF, MIDT - 1, HALF - 1, MIDT - 1, OAK[1]);   // the split between its halves
  for (const [s, rs, rt] of [[-HOLE, 3, 3], [0, 4.6, 3.8], [HOLE, 3, 3]]) L.poly(J.pts(Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return [s + Math.cos(a) * rs, MIDT - 0.5 + Math.sin(a) * rt]; })), PIT);
  for (const s of [-16, 6, -8]) { if (s === -8) continue; box(s, -2.8, s + 2, 0.4, IRON[1]); box(s, 0, s + 2, FACE + 0.2, IRON[3]); ln(s, FACE - 1, s + 1, FACE - 1, IRON[5]); const q = cell(s, 2), r = cell(s, 7); for (const v of [q, r]) { L.px(v[0], v[1], IRON[5]); L.px(v[0], v[1] + 1, IRON[1]); } }   // two irons across it
  for (const [s, t, c] of [[-6, 1, RED], [16, 6, MOSS]]) { const q = cell(s, t); L.rect(q[0] - 1, q[1], 4, 2, c[2]); L.rect(q[0], q[1] - 1, 2, 1, c[3]); L.rect(q[0], q[1] + 2, 1, 2, c[2]); }   // old fruit, dried where it ran
}
// the lock, hung from the hasp at the board's head: it hangs plumb whatever the board does
const LOCK = grid(`
  .343.
  .3.4.
  34455
  24045
  24044
  12333`, { 0: PIT, 1: ENV.bronze[1], 2: ENV.bronze[2], 3: ENV.bronze[3], 4: ENV.bronze[4], 5: ENV.bronze[6] });

// ---------------------------------------------------------------- the man
// hip; lean (the trunk off plumb, deg); ba (the board's angle: 224 as he carries it, its foot low before him; 270 level);
// feet [near, far] = [ankle x, off the floor, kind]; head [name, dx, dy]; hands [near, far]; sway (the rag's tail)
const base = () => ({ hip: [-7, -25], lean: 62, ba: 224, feet: [[4, 0, 'flat'], [-8, 0, 'flat']], head: ['level', 0, 0], hands: ['limp', 'limp'], sway: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const JT = joint(P(p.hip), 180 - p.lean, 2), wT = (s, t) => W(JT.at(s, t)), NK = wT(TR, 0.6), JB = joint(P(NK), p.ba, 2), wB = (s, t) => W(JB.at(s, t - MIDT));
  const JF = joint(JB.at(0, -MIDT), p.ba, 2);   // (his neck stands in the middle hole)
  const stampAt = (L, g, q, pc, pr, flip) => { const a = P(q); L.blit(g, R(a[0]) - (flip ? g.w - 1 - pc : pc), R(a[1]) - pr, { flip }); };
  const arm = (S, T, far) => (L) => {
    const Sk = far ? SKIN_F : SKIN, el = ikp(S, T, far ? UA : 10.4, far ? FA : 10, far ? -1 : p.elb || -1).mid;
    st.limb(L, S, el, 2.5, 1.9, Sk, { belly: 0.24, bevel: 1.6, base: 0.56, contrast: 0.6 }); st.limb(L, el, T, 2, 1.5, Sk, { belly: 0.24, bevel: 1.4, base: 0.56, contrast: 0.6 });
  };
  const leg = (h, [fx, up, kind], far) => (L) => {
    const Sk = far ? SKIN_F : SKIN, g = (far ? FARFEET : FEET)[kind], lie = kind === 'prone', A = lie ? [fx, -4 - up] : kind === 'toe' ? [fx - 1, -6 - up] : [fx, -4 - up], Kn = ikp(h, A, TH, SN, -1).mid;
    st.limb(L, h, Kn, 3.5, 2.3, Sk, { belly: 0.16, bevel: 2, base: 0.54, contrast: 0.62 }); st.limb(L, Kn, A, 2.5, 1.5, Sk, { belly: 0.26, at: 0.3, bevel: 1.6, base: 0.54, contrast: 0.62 });
    const k = P(Kn).map(R); if (!lie) { L.rect(k[0], k[1] - 1, 2, 2, Sk[4]); L.rect(k[0] - 1, k[1] + 1, 2, 1, Sk[1]); }
    if (lie) stampAt(L, g, [fx, -up], 2, g.h); else stampAt(L, g, [fx, -up], 2, g.h);
    if (!far) { const a = P(A).map(R); L.rect(a[0] - 2, a[1] - 2, 5, 2, IRON[2]); L.rect(a[0] - 1, a[1] - 2, 3, 1, IRON[4]); L.rect(a[0] + 2, a[1] - 2, 1, 1, IRON[5]); }   // the shackle he broke out of
  };
  st.part(arm(wT(17, 3), wB(-HOLE, 2), true)); st.part(leg(add(p.hip, [2, 0]), p.feet[1], true));
  st.part(leg(add(p.hip, [0, 1]), p.feet[0], false), { sep: SKIN[0] });
  // ---- the trunk: a bowed back, the ribs under the skin, a belly sucked in; the knobs of his spine; three stripes
  st.part((L) => {
    const m = sculpt(L, JT.pts([[-1, -4.4], [3, -5.8], [8, -7.2], [13, -7.8], [17, -7], [20.6, -4.4], [22, -1], [21, 3], [17.4, 5.8], [13, 5.8], [9, 3.4], [5, 2.6], [1, 4.4], [-2, 4]]), SKIN, { bevel: 3.4, base: 0.54, contrast: 0.66 });
    const on = (s, t, c) => { const q = JT.at(s, t).map(Math.floor); if (m.a(q[0], q[1])) L.px(q[0], q[1], c); };
    for (const s of [6, 8.4, 10.8, 13.2]) for (let t = -1; t <= 6; t += 0.5) { const b = s - (t + 1) * 0.24; on(b, t, SKIN[t > 3.4 ? 1 : 2]); if (t < 2) on(b + 1.1, t, SKIN[4]); }   // four ribs, each with its lit side
    for (const s of [4, 7.4, 10.8, 14.2]) { on(s, -5.2 - Math.sin((s / 18) * Math.PI) * 1.4, SKIN[2]); on(s + 1, -5.2 - Math.sin((s / 18) * Math.PI) * 1.4, SKIN[2]); }   // the hollows between the knobs
    for (const [s, n] of [[3.6, 4.4], [6.8, 5], [10.4, 4.4]]) for (let i = 0; i <= n * 2; i++) on(s + i * 0.32, -5.4 + i * 0.46, RED[i < 2 || i > n * 2 - 2 ? 0 : 1]);   // the lash
  }, { sep: SKIN[0] });
  // ---- the rag: wound about his hips and knotted, a torn flap before and the tail behind (the game hangs its end)
  const hx = p.hip[0], hy = p.hip[1], tail = [hx - 5 + p.sway * 0.6, hy + 5];
  st.part((L) => {
    const w0 = wT(2.4, -5.8), w1 = wT(3, 4.2), m = sculpt(L, [w0, w1, [hx + 5.6, hy + 4], [hx + 5 + p.sway * 0.4, hy + 8], [hx + 3, hy + 6.4], [hx + 1 + p.sway * 0.4, hy + 9.4], [hx - 1.6, hy + 6.6], [hx - 3.4 + p.sway * 0.6, hy + 8], tail, [hx - 5.6, hy + 1]].map(P), RAGC, { bevel: 2, base: 0.62, contrast: 0.6 });
    const a = P(w0), b = P(w1); for (const [d, c] of [[0, 4], [1, 2]]) L.line(R(a[0]) + d, R(a[1]) + d + 1, R(b[0]), R(b[1]) + d, RAGC[c]);
    for (const [x0, x1] of [[-3, -3], [1, 2], [4, 4]]) { const q = P([hx + x0, hy + 2]).map(R), e = P([hx + x1 + p.sway * 0.3, hy + 8]).map(R); for (let k = 0; k <= 6; k++) { const x = R(q[0] + ((e[0] - q[0]) * k) / 6), y = R(q[1] + ((e[1] - q[1]) * k) / 6); if (m.a(x, y)) L.px(x, y, RAGC[2]); } }   // its folds
  }, { sep: RAGC[0] });
  st.part((L) => {
    const S = wT(14.4, -0.6), T = wB(HOLE, 1); arm(S, T, false)(L);
    const e = P(ikp(S, T, 10.4, 10, p.elb || -1).mid).map(R); for (const [x, y, n] of [[2, -1, 4], [4, 2, 4]]) for (let i = 0; i < n; i++) if (L.a(e[0] + x + i, e[1] + y + (i >> 1))) L.px(e[0] + x + i, e[1] + y + (i >> 1), RED[i && i < n - 1 ? 2 : 1]);   // the lash took his shoulder too
  }, { sep: SKIN[0] });
  // ---- the board across his neck; his hands and his head out of it
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 7, [OAK[3], OAK[4], OAK[5], D.parch[4]], { side: p.arcSide || -1 }));
  st.part((L) => board(L, JF), { sep: OAK[0] });
  st.part((L) => stampAt(L, LOCK, W(JF.at(6.6, 0.6)), 2, 0), { sep: OAK[0] });
  const wF = (s, t) => W(JF.at(s, t)), hand = (L, g, s) => { const fist = g.h < 7; stampAt(L, g, wF(s, MIDT + (fist ? 1 : 0)), 2, fist ? 3 : 1); };
  st.part((L) => hand(L, FARHAND[p.hands[1]], -HOLE), { sep: SKIN[0] });
  const [hn, dx, dy] = p.head, hq = add(add(wF(0, MIDT + 2), [1, 0]), [dx, dy]);
  st.part((L) => { const n = P(wF(0, MIDT)), q = P(hq); st.limb(L, W(add(n, [0, 1])), W(add(q, [3, 0])), 2.2, 2, SKIN_F, { bevel: 1.2, base: 0.4, contrast: 0.4 }); stampAt(L, HEADS[hn], hq, NAPE[hn][0], NAPE[hn][1]); }, { sep: HAIR[0] });
  st.part((L) => hand(L, HANDS[p.hands[0]], HOLE), { sep: SKIN[0] });
  if (f.live && p.box) { const [x0, y0, x1, y1] = p.box; st.hit([x0 + 4, y0 + 4], [x1 - 4, y1 - 4], 4); }
  const up = ([x, y]) => [x, Math.min(y, -3)];   // what hangs starts above the floor
  st.aim(wF(-HALF, 4));
  return st.done({ keep: (c) => KEEP.has(c), anch: { chain: up(wF(-HALF + 1, 0)), hair: add(hq, [-1, 3]), rag: add(tail, [1, 0]), mid: wT(10, 0) } });
}

// ---------------------------------------------------------------- the keys
const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], KIND = ['flat', 'flat', 'flat', 'flat', 'toe', 'air', 'air', 'flat'];
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean -= 6; b.head = ['level', 0, T([0, 0, 1, 1, 0, 0, 1, 1], j)]; return b; }
  if (name === 'idle') {   // he sags under it a breath at a time, his head going down with it; then he looks up again
    p.hip = [-7, -25 + T([0, 0, 1, 1, 2, 1, 1, 0], j)]; p.lean = T([62, 62, 64, 66, 66, 66, 64, 62], j); p.ba = T([224, 222, 220, 218, 218, 220, 222, 224], j);
    p.head = T([['level', 0, 0], ['level', 0, 0], ['shut', 0, 1], ['sunk', 0, 1], ['sunk', 0, 2], ['sunk', 0, 1], ['shut', 0, 1], ['level', 0, 0]], j); p.hands = T([['limp', 'limp'], ['limp', 'slack'], ['slack', 'slack'], ['slack', 'limp'], ['limp', 'limp'], ['limp', 'slack'], ['slack', 'slack'], ['slack', 'limp']], j); p.sway = T([0, 1, 1, 0, 0, -1, -1, 0], j);
  } else if (name === 'walk') {   // a stumble: he falls into each step and the board drags him over
    const q = (j + 4) % 8; p.hip = [-7 + T([1, 1, 0, 0, 1, 1, 0, 0], j), -25 + T([1, 2, 0, -1, 1, 2, 0, -1], j)]; p.lean = T([66, 68, 64, 60, 66, 68, 64, 60], j); p.ba = T([228, 224, 218, 214, 216, 220, 226, 230], j);
    p.feet = [[2 + 2.5 * STEP[j], LIFT[j], KIND[j]], [-5 + 2.5 * STEP[q], LIFT[q], KIND[q]]]; p.sway = -1.6 * STEP[(j + 7) % 8]; p.head = ['level', 0, T([0, 1, 1, 0, 0, 1, 1, 0], j)]; p.hands = [j % 4 < 2 ? 'limp' : 'slack', j % 4 < 2 ? 'slack' : 'limp'];
  } else if (name === 'wind') {   // his head goes down; the foot of the board drops before him; he paws the flags (held)
    p.hip = T([[-7, -24], [-9, -21], [-11, -20], [-11, -20], [-12, -20], [-9, -21]], j); p.lean = T([66, 76, 82, 82, 84, 86], j); p.ba = T([226, 232, 236, 238, 236, 252], j);
    p.feet = [T([[4, 0, 'flat'], [-1, 5, 'air'], [-9, 0, 'toe'], [0, 5, 'air'], [-10, 0, 'toe'], [-13, 0, 'toe']], j), [T([-8, -4, -1, -1, -1, -1], j), j === 1 ? 3 : 0, 'flat']]; p.head = ['level', 0, T([0, 1, 1, 0, 1, 0], j)]; p.hands = ['fist', 'fist']; p.sway = T([0, 1, -2, 1, -2, -3], j);
  } else if (name === 'charge') {   // the board levelled like a ram, a long low run behind it (8.4 px a key: 2.8 a tick)
    const X = [11, 2.6, -5.8, -13, -4, 7], U = [0, 0, 0, 5, 8, 4], Q = ['flat', 'flat', 'toe', 'air', 'air', 'flat'], q = (j + 3) % 6;
    p.hip = [-8, -22 - T([0, 1, 2, 0, 1, 2], j)]; p.lean = T([88, 86, 84, 88, 86, 84], j); p.ba = T([268, 266, 264, 268, 266, 264], j); p.feet = [[X[j], U[j], Q[j]], [X[q], U[q], Q[q]]]; p.head = [j % 3 === 1 ? 'howl' : 'level', 1, j % 3 === 1 ? 1 : 0]; p.hands = ['fist', 'fist']; p.sway = T([-5, -6, -7, -5, -6, -7], j);
  } else if (name === 'stagger') {   // it has pulled him over: two stumbling steps, his knees go, its foot grinds on the floor and he hangs from it
    p.hip = T([[-6, -26], [-5, -23], [-7, -21], [-8, -19], [-8, -19], [-8, -20], [-7, -22], [-7, -24]], j); p.lean = T([44, 62, 82, 90, 90, 86, 74, 64], j); p.ba = T([250, 226, 206, 198, 196, 200, 210, 220], j);
    p.feet = [T([[1, 4, 'air'], [8, 0, 'flat'], [8, 0, 'flat'], [8, 0, 'flat'], [8, 0, 'flat'], [8, 0, 'flat'], [6, 3, 'air'], [4, 0, 'flat']], j), T([[-8, 0, 'flat'], [-8, 0, 'toe'], [-9, 3, 'air'], [-13, 0, 'toe'], [-13, 0, 'toe'], [-13, 0, 'toe'], [-13, 0, 'toe'], [-9, 2, 'air']], j)];
    p.head = T([['howl', 0, 0], ['shut', 0, 1], ['sunk', 0, 5], ['sunk', 0, 3], ['sunk', 0, 3], ['sunk', 0, 2], ['shut', 0, 1], ['level', 0, 0]], j); p.hands = j === 0 ? ['flung', 'flung'] : [j & 1 ? 'limp' : 'slack', j & 1 ? 'slack' : 'limp']; p.sway = T([3, 2, 0, -1, 0, 0, 1, 0], j);
  } else if (name === 'flail') {   // a foot stamped out, he heaves upright with the board cocked back over his shoulder (held); it comes down before him; the end of it goes round behind
    p.hip = T([[-7, -25], [-5, -24], [-6, -24], [-6, -24], [-3, -24], [0, -22], [-6, -24], [-6, -25], [-6, -25], [-7, -25]], j); p.lean = T([48, 26, 14, 12, 46, 72, 18, 26, 42, 56], j); p.ba = T([244, 282, 306, 310, 264, 214, 286, 270, 246, 230], j);
    p.feet = [T([[7, 5, 'air'], [11, 0, 'flat'], [11, 0, 'flat'], [11, 0, 'flat'], [11, 0, 'flat'], [11, 0, 'flat'], [11, 0, 'flat'], [11, 0, 'flat'], [7, 4, 'air'], [4, 0, 'flat']], j), [-8, 0, T(['flat', 'flat', 'flat', 'flat', 'toe', 'toe', 'flat', 'flat', 'flat', 'flat'], j)]];
    p.head = T([['level', 0, 0], ['howl', 0, 0], ['howl', 0, 0], ['howl', 0, -1], ['howl', 0, 0], ['level', 0, 1], ['shut', 0, 0], ['howl', 0, 0], ['shut', 0, 0], ['level', 0, 0]], j); p.hands = j > 3 && j < 8 ? ['flung', 'flung'] : ['fist', 'fist']; p.sway = T([0, 2, 3, 2, -3, -5, 5, 2, 0, 0], j);
    if (j === 4) { p.arc = [[17, -47.6], [24, -46], [29.5, -42.5], [32, -37], [32.4, -31]]; p.box = [-6, -50, 32, -30]; }
    if (j === 5) { p.arc = [[31, -47], [36, -40], [37, -31], [34, -21]]; p.box = [0, -45, 37, -17]; }
    if (j === 6) { p.arc = [[-3, -52], [-12, -51], [-19, -45], [-21, -35]]; p.arcSide = 1; p.box = [-24, -56, 0, -28]; }
  } else if (name === 'hurt') { p.lean = 62 - T([16, 28, 16, 4], j); p.ba = 224 + T([14, 26, 14, 4], j); p.hip = [-7 - T([1, 3, 2, 0], j), -25 + T([0, 1, 1, 0], j)]; p.feet = [T([[4, 0, 'flat'], [2, 3, 'air'], [2, 0, 'flat'], [4, 0, 'flat']], j), [-8, 0, 'flat']]; p.head = T([['howl', 0, 0], ['howl', 0, -1], ['shut', 0, 0], ['level', 0, 0]], j); p.hands = j < 2 ? ['flung', 'flung'] : ['slack', 'limp']; }
  else if (name === 'jump') { p.hip = [-7, T([-19, -28, -26], j)]; p.lean = T([76, 58, 68], j); p.ba = T([218, 230, 222], j); p.feet = T([[[4, 0, 'flat'], [-9, 0, 'toe']], [[0, 4, 'air'], [-9, 2, 'air']], [[5, 3, 'air'], [-7, 6, 'air']]], j); p.head = T([['shut', 0, 1], ['howl', 0, 0], ['level', 0, 0]], j); }
  else if (name === 'land') { p.hip = [-7, T([-17, -21], j)]; p.lean = T([80, 70], j); p.ba = T([212, 218], j); p.feet = [[5, 0, 'flat'], [-9, 0, j ? 'flat' : 'toe']]; p.head = ['shut', 0, 1]; p.hands = ['slack', 'slack']; }
  else if (name === 'death') {   // he straightens once; his knees go; the board takes him down on his face, and holds his head and wrists off the floor
    p.hip = T([[-8, -26], [-8, -23], [-9, -17], [-11, -12], [-13, -8], [-15, -5], [-15, -6], [-15, -5], [-15, -5], [-15, -5]], j); p.lean = T([34, 48, 62, 68, 68, 74, 73, 74, 74, 74], j); p.ba = T([250, 236, 228, 230, 242, 258, 256, 258, 258, 258], j);
    p.feet = T([[[4, 0, 'flat'], [-8, 0, 'flat']], [[4, 0, 'flat'], [-9, 0, 'toe']], [[2, 0, 'toe'], [-14, 0, 'toe']], [[-15, 0, 'toe'], [-21, 0, 'toe']], [[-35, 0, 'prone'], [-30, 3, 'prone']], [[-41, 0, 'prone'], [-37, 4, 'prone']], [[-41, 2, 'prone'], [-36, 6, 'prone']], [[-41, 0, 'prone'], [-36, 3, 'prone']], [[-41, 0, 'prone'], [-36, 3, 'prone']], [[-41, 0, 'prone'], [-36, 3, 'prone']]], j); p.elb = j > 4 ? 1 : -1;
    p.head = T([['howl', 0, 0], ['howl', 0, 0], ['shut', 0, 0], ['sunk', 0, 0], ['sunk', 0, 0], ['shut', 0, 0], ['shut', 0, -1], ['sunk', 0, 0], ['sunk', 0, 1], ['sunk', 0, 1]], j); p.hands = T([['flung', 'flung'], ['flung', 'fist'], ['fist', 'fist'], ['slack', 'fist'], ['flung', 'slack'], ['flung', 'flung'], ['flung', 'slack'], ['slack', 'slack'], ['limp', 'slack'], ['limp', 'slack']], j);
  }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      wind: clip(K, 'wind', 6, [3, 4, 6, 6, 5, 3], key),
      charge: clip(K, 'charge', 6, 3, key, { loop: true }),
      stagger: clip(K, 'stagger', 8, [4, 5, 7, 8, 7, 6, 5, 4], key),
      flail: clip(K, 'flail', 10, [3, 4, 8, 8, 3, 3, 4, 5, 6, 5], key, { live: [4, 5, 6] }),
      hurt: clip(K, 'hurt', 4, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], key),
    },
  };
}
