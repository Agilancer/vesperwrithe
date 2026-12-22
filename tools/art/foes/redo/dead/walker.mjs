// The Gravewalker (kind `walker`). They buried him in the shirt they bury poor men in, and he has never stood up straight
// since he came up out of the ground: he goes folded at the waist, the shirt hanging off his back like a sheet off a
// line, paler than anything else in the wood, split where two knuckles of his spine have come through it. His face hangs
// under it in its own dark with one light in it. The near arm is dead: out of its socket, stripped to the bone from the
// elbow, dragging its knuckles. The far one is not, and it is the one that takes hold of you.
// Faces right, soles on y = 0. The pose words are those of tools/art/zombie.mjs (hip, lean, curl, an, af, fn, ff ...), so
// that its keyed clips can be carried over: an / anT is the dead arm, af / afT the living one.
import { ikp, add, sub, dir, at, mix, dim, clamp, lerp, R, len, hash } from '../_kit.mjs';
import { Z, INK, EARTH, BONE, LINEN, EYE, GLOW, curve, girth, hide, nodeAt, off, meat, hang, fall, mk, finish, wound, stampHand, blow, clods, lip, joints, BLOOD, turned, inEll, inCap, guts, pickR } from './_dead.mjs';

export const K = { w: 8, h: 40 };
// skin long in the ground: dull grey-green, kept to the lower half; the light only finds its ridges
export const FLESH = [Z.fleshB[0], Z.flesh[1], Z.flesh[2], Z.flesh[2], Z.flesh[3]];
const FL = FLESH, RAG = Z.rag, H = Z.hair, ROT = Z.rot;
export const D = { SP: [6, 5, 5, 5, 5], NK: 4, UA: 12, FA: 13, UF: 13, FF: 13, TH: 13.5, SH: 12.5, ANK: 5 };
const LEG = {
  1: FL[0], 2: FL[1], 3: FL[2], 4: FL[3], 5: FL[4], a: LINEN[0], b: LINEN[1], c: LINEN[2], d: LINEN[3], e: LINEN[4],
  h: H[0], H: H[1], j: H[2], k: INK, o: EYE, O: GLOW, q: ROT[0], r: ROT[1], x: ROT[2], u: BONE[0], t: BONE[1], T: BONE[2], S: BONE[3],
  A: EARTH[0], B: EARTH[1], C: EARTH[2], D: EARTH[3], E: EARTH[4],
};
const FAR = { ...LEG, 1: FL[0], 2: FL[0], 3: FL[1], 4: FL[2], 5: FL[2], S: BONE[2], T: BONE[1], t: BONE[0], D: EARTH[2], C: EARTH[1] };
const at2 = (p, u, k) => [p[0] + u[0] * k, p[1] + u[1] * k];
const both = (o) => ({ near: mk(o, LEG), far: mk(o, FAR) });

// ---------------------------------------------------------------- hand-pixelled parts. at: where the neck / wrist / ankle goes in
const HEAD = {
  // hung forward: the crown leads, the chin is back toward the throat, the jaw has come down off its hinge. No face: a
  // hole under a brow, one coal in it, what hair he has hanging plumb past it
  low: mk({ at: [3, 5], px: `
    ...hHj33.....
    ..hHj22345...
    .hHj2223345..
    .hHj12223345.
    hHj.1122kk25.
    hH..12kkkkk4.
    hH..12koOrk4.
    h...12kkrrk3.
    h.h.123kkkk4.
    H.h..122kkk3.
    h.h..13kkkk..
    .....13kkkk..
    .h...12kkkk..
    .h....12kkk..
    ......12kkk..
    ......1234...
    .......123...` }, LEG),
  // the one wrong movement: up and round to you. One socket is alight and the other is a hole; the jaw drops
  snap: mk({ at: [3, 7], px: `
    ...hHjj34....
    ..hHj22345...
    .hHj2223345..
    .hHj1222334..
    hHHj12kk233k.
    hHH2kkkk3kkk.
    hH.1koOrk1kk.
    hH.1kkrrk2kk.
    hH.13k22k3k3.
    h..1233k332..
    h..122kkk23..
    h..12kkkkk2..
    .h.12kkkkk2..
    .h..12kkk23..
    .....12333...
    ......122....` }, LEG),
  // thrown back: the throat to you, the hole of the mouth at the sky
  back: mk({ at: [6, 9], px: `
    ....2345......
    ..h12k2334....
    .hj1koOr344...
    .Hj12krrk234..
    hHj122kk2kkk..
    hHHj1223kkkkk.
    .hHHj122kkkkk3
    .hH.j1122kkk33
    .h.h..112223..
    .h.....1122...
    .h............` }, LEG),
  // pitched forward, level, the jaw off its hinge as far as it goes
  bite: mk({ at: [1, 6], px: `
    ...hHjj33.....
    .hHHj223455...
    hHHj122234455.
    hHj11222k22345
    hH.112kkkkkk34
    h.h11kkoOOkkk.
    hh.1122krrk23.
    .h.1122kk2k3..
    h..1123kkkkk..
    .h.112kkkkkkk.
    ...1122kkkkkk.
    ....112kkkkk..
    .....1122k33..
    ......122334..
    .......1223...` }, LEG),
  // down, its cheek on the ground, the light gone out
  down: mk({ at: [0, 5], px: `
    ....hHj33....
    ..hHHj2234...
    .hHHj122334..
    hHHj112kk334.
    hHHj11kkkkk34
    hHHh112kkkkk3
    hHhH1122kkk3.
    hhHhHh1122...` }, LEG),
};
const HAND = {
  // the dead one, by the way it hangs: carpals and long finger bones
  bone: both({ at: [2, 0], px: `
    .tTt...
    .STTt..
    tSTuTt.
    S.TuTS.
    S.t.uT.
    t.S..TS
    T.S..uT
    .uT...T
    ..S...S
    ..T....` }),
  bone_fwd: both({ at: [0, 3], px: `
    ..STSST...
    .tTuu.SST.
    tSTTSTu..T
    tTSTu.TSS.
    .tTTSTu..T
    ..uTuTSS..
    ...u....T.` }),
  bone_up: both({ at: [3, 9], px: `
    .S..S...
    .T..T.S.
    .uS.S.T.
    .TT.T.uS
    ..u.S.T.
    .TSTT.S.
    ..TSTuT.
    ..tSTT..
    ..tTT...
    ...tT...` }),
  bone_plant: both({ at: [2, 0], px: `
    .tTt....
    .STTSt..
    tTSTuTSt
    T.T.uT.T` }),
  // the living one
  down: both({ at: [2, 0], px: `
    .345...
    .2355..
    223455.
    23.3.55
    3..23.5
    D..3..4
    ...D..D` }),
  fwd: both({ at: [0, 3], px: `
    ..3455....
    .2345.55..
    234455..5D
    2344.355..
    12344...5.
    .123.44..D
    ..12...4..
    .......D..` }),
  up: both({ at: [3, 8], px: `
    .D..D...
    .5..5..D
    .4..4..5
    .44.4.4.
    ..4.454.
    ..34454.
    ..23445.
    ..2344..
    ...234..` }),
  grip: both({ at: [2, 2], px: `
    .3445.
    234455
    2.4.35
    344445
    .2333.` }),
  plant: both({ at: [2, 0], px: `
    .234....
    .23455..
    22344455
    3.34.4.D` }),
};
// come down over the lip of the grave: the wrist up out of the earth, the knuckles the top of it, the fingers in the ground before it
const HOOK = {
  bone: mk({ at: [2, 6], px: `
    ..TSSt...
    .tTSTTS..
    .tTuTuTS.
    .uTu.T.S.
    .tT..S.T.
    .tT..T.S.` }, LEG),
  live: mk({ at: [2, 6], px: `
    ..3455...
    .2345545.
    .234.45.5
    .234.3.4.
    .123.4.4.
    .123.D.D.` }, FAR),
};
const FOOT = {
  flat: both({ at: [2, 0], px: `
    .235.....
    .2345....
    122345...
    12233455.
    BB1223D5D` }),
  tip: both({ at: [1, 0], px: `
    235....
    2345...
    .2345..
    ..2345.
    ...D35D` }),
  // on the backs of its toes, the heel in the air
  drag: both({ at: [2, 0], px: `
    ..235.
    .1235.
    .1234.
    .1233.
    BD23..` }),
  // lying: along the ground behind him, and on its back with the toes up
  lie: both({ at: [6, 1], px: `
    ..12222
    D233345
    .D23334` }),
  toes: both({ at: [0, 2], px: `
    ..D5.
    ..354
    23454
    12344
    BB12.` }),
};

// standing up he has a belly under the shirt
const STOOD = girth([[0, 4.4, 4.4], [6, 4.5, 4.6], [13, 5, 4.7], [19, 4.8, 4.3], [22.5, 4, 3.2], [24, 3.2, 3], [30, 2.2, 2.4]]);
const GIRTH = girth([[0, 4.2, 4], [6, 3.8, 3.2], [13, 4.8, 4.6], [19, 4.8, 4.6], [24, 3.2, 3.2], [30, 2.2, 2.4]]);
export const IDLE = { hip: [-5, 27], lean: 4, curl: 126, head: 'low', an: [5, 0], af: [38, 8], hf: null, fn: [-10, 0, 0], ff: [-3, 0, 0], sway: 0, out: 0, hx: 0, hy: 0 };
const segs = (p) => D.SP.map((l, i) => [l, 180 - p.lean - p.curl * [0, 0.2, 0.48, 0.78, 1][i]]).concat([[D.NK, 180 - p.lean - p.curl * 1.02]]);
export const spineOf = (P, p) => curve(P([p.hip[0], -p.hip[1]]), segs(p));

const BONES = { down: HAND.bone, fwd: HAND.bone_fwd, up: HAND.bone_up, plant: HAND.bone_plant }, LIVE = { down: HAND.down, fwd: HAND.fwd, up: HAND.up, plant: HAND.plant };

// o: noHead, noNear (the dead arm gone), lower (the legs alone), pierced
export function paint(st, f, pose, o = {}) {
  const p = { ...IDLE, ...pose }, P = st.P, C = spineOf(P, p), sw = p.sway;
  const shN = add(off(nodeAt(C, 20.5), 2.4 + p.out), [0, 1]), shF = off(nodeAt(C, p.nape ? 20.5 : 22), p.nape ? -3 : 0.6);
  const arm = (sh, a, T, u, l, bend = 1) => { if (T) { const q = ikp(sh, P([T[0], -T[1]]), u, l, bend); return { sh, el: q.mid, wr: q.end }; } const el = add(sh, dir(a[0]), u); return { sh, el, wr: add(el, dir(a[0] + a[1]), l) }; };
  const aN = arm(shN, p.an, p.anT, D.UA, D.FA, p.anB); let aF = arm(shF, p.af, p.afT, D.UF, D.FF, p.afB);
  if (p.over) { const top = off(nodeAt(C, 19), -3.6), q = ikp(top, P([p.afT[0], -p.afT[1]]), D.UF, D.FF, -1); aF = { sh: top, el: q.mid, wr: q.end }; }   // over the crown and down before the face
  // hanging, it comes out of the shirt at the armpit and down through the gap behind the jaw; the elbow is low, and only the forearm goes forward
  if (p.grip === undefined && !p.afB && (p.pit ?? (p.afT ? p.afT[1] < 26 : p.af[0] > -30 && p.af[0] < 78))) {
    const pit = add(off(nodeAt(C, 19), 5), [1.6, 2]);
    if (p.afT) { const q = ikp(pit, aF.wr, D.UF, D.FF, -1); aF = { sh: pit, el: q.mid, wr: q.end }; if (p.low) { const to = (a, b, l) => { const d = sub(b, a), n = Math.hypot(d[0], d[1]) || 1; return add(a, [d[0] / n, d[1] / n], l); }, el = to(pit, add(q.mid, [0, p.low]), D.UF); aF.el = el; aF.wr = to(el, q.end, D.FF); } }
    else { const a = p.pit ? p.af[0] : Math.max(5, p.af[0] * 0.35), b = p.pit ? p.af[0] + p.af[1] : p.af[0] * 0.7 + p.af[1] + 34, el = add(pit, dir(a), D.UF); aF = { sh: pit, el, wr: add(el, dir(b), D.FF) }; }
  }
  if (p.grip !== undefined) { const q = ikp(shF, mix(aN.el, aN.wr, p.grip), D.UF, D.FF, p.afB || 1); aF.el = q.mid; aF.wr = q.end; }   // the good hand closed on the dead arm
  // ft: [x, lift, pitch, mode]; mode 1 drags on its toes, 2 lies along the ground, 3 lies on its back, toes up
  const hip = P([p.hip[0], -p.hip[1]]), leg = (dx, ft) => { const ak = ft[3] === 2 ? 1.6 : ft[3] === 3 ? 2.4 : D.ANK, r = add(hip, [dx, 0]), q = ikp(r, P([ft[0], -ft[1] - ak]), D.TH, D.SH, -1); return { r, kn: q.mid, an: q.end, pitch: ft[2] || 0, mode: ft[3] }; };
  const lN = leg(1, p.fn), lF = leg(-1, p.ff);

  const drawLeg = (g, far) => (L) => {
    const S = far ? 'far' : 'near', sk = far ? dim(FL, 1) : FL, rg = far ? dim(RAG, 1) : RAG;
    const ft = g.mode === 3 ? FOOT.toes : g.mode === 2 ? FOOT.lie : g.mode ? FOOT.drag : g.pitch > 14 ? FOOT.tip : FOOT.flat;
    meat(L, g.kn, g.an, [[0, 2.2, 2], [0.3, 2.7, 1.7], [0.7, 1.7, 1.4], [1, 1.4, 1.3]], sk, { bias: -0.14 });
    { const q = ft[S], x = R(g.an[0]) - q.at[0], y = R(g.an[1]) - q.at[1]; L.blit(q.img, x, y); }
    // what is left of his breeches: burial brown, torn off on the shin, earth to the knee
    meat(L, g.kn, mix(g.kn, g.an, far ? 0.4 : 0.55), [[0, 2.8, 2.7], [0.5, 2.9, 2.3], [1, 2.8, 2.6]], rg, { cap0: 1, cap1: 2, mark: ({ px, n, t, lit }) => { if (px > n - 1.5 && (R(t + 9) % 3) === 1) return -1; return EARTH[lit > 0.62 ? 2 : 1]; } });
    meat(L, g.r, g.kn, [[0, 4.4, 3.6], [0.35, 3.8, 3.3], [0.8, 2.8, 2.8], [1, 2.7, 3]], rg, { cap0: 2, cap1: 1.6, bias: -0.1, mark: ({ s, t, k, lit }) => {
      const q = Math.floor(lit * 4.99);
      if (s > 0.66 - k * 0.12) return EARTH[clamp(q - (s < 0.76 ? 0 : 1) + 1, 1, 2)];
      if (Math.abs(t - 1.2 + s * 3) < 0.7 && s > 0.1 && s < 0.85) return rg[Math.max(0, q - 1)]; return rg[clamp(q, 0, 2)]; } });
  };
  // the living arm: skin and sinew, a rag of sleeve
  const drawLive = (g) => (L) => {
    const sk = [FL[0], FL[0], FL[1], FL[2], FL[3]], ln = dim(LINEN, 1);   // a step darker than the face, wherever it goes
    meat(L, g.el, g.wr, [[0, 2.3, 1.9], [0.15, 2.5, 1.9], [0.75, 1.5, 1.4], [1, 1.2, 1.3]], sk, { bias: -0.02 });
    meat(L, g.sh, g.el, [[0, 2.8, 2.8], [0.3, 2.5, 2.3], [0.75, 1.6, 1.5], [1, 2.1, 1.8]], sk, { bias: -0.05 });
    if (p.grip === undefined) stampHand(L, LIVE, p.hf, g.el, g.wr, true);
    meat(L, g.sh, mix(g.sh, g.el, 0.5), [[0, 3.4, 3.2], [1, 3, 3.2]], ln, { cap0: 2, cap1: 2, mark: ({ px, n, t, lit }) => (px > n - 0.5 && (R(t + 9) % 3) === 1 ? -1 : ln[clamp(Math.floor(lit * 4.99) - 1, 0, 2)]) });
  };
  // the dead one: skin to just above the elbow, then two bare bones with the dark between them
  const drawDead = (g) => (L) => { boneArm(L, g.sh, g.el, g.wr); stampHand(L, BONES, p.hn, g.el, g.wr);
    // the sleeve has gone at the seam: a cap of it left on the shoulder
    meat(L, g.sh, mix(g.sh, g.el, 0.46), [[0, 3.8, 3.6], [0.5, 3.8, 3.6], [1, 3.4, 3.6]], LINEN, { cap0: 2.6, cap1: 2, mark: ({ px, n, t, k, lit }) => { if (px > n - 0.5 && (R(t + 9) % 3) === 1 || px < 0 && Math.hypot(px / 2.8, k) > 1) return -1; const q = Math.floor(lit * 4.99); return LINEN[clamp(((px + t * 0.8 + 20) % 5) < 1.2 ? q - 2 : q, 1, 4)]; } });
  };
  const neck = nodeAt(C, 26.5), g = joints(st, { neck: neck.p, up: neck.t, sh: shN, hip, chest: off(nodeAt(C, 14), 1) });
  const end = (smear) => finish(st, { body: [-K.w, -K.h, K.w * 2, K.h], keep: (c) => c === EYE || c === GLOW, g, smear });

  // ---- the legs alone: what is left standing when the top has gone
  if (o.lower) {
    st.part(drawLeg(lF, true), { sep: INK }); st.part(drawLeg(lN, false), { sep: INK });
    const cut = nodeAt(C, 3.4); st.part((L) => { for (const [dx, n, sd] of [[-3.4, 9, 5], [0.4, 6, 2]]) hang(L, add(cut.p, [dx, 0]), 4, n, LINEN, { sway: sw, seed: sd, base: 2, rag: 3 }); meat(L, C[0].p, cut.p, [[0, 4.2, 4], [1, 4.4, 4.2]], RAG, { cap0: 2, bias: -0.05 }); wound(L, add(cut.p, cut.t, 0.6), cut.t, 4.2); }, { sep: INK });
    return end();
  }
  // ---- from the back of the picture to the front
  if (!p.hooks || p.live) st.part(drawLive(aF));
  // the far half of the shirt, inside out and in shadow, hanging in front of his belly
  if (nodeAt(C, 16).n[1] > 0.6 && p.hip[1] > 9) st.part((L) => hang(L, off(nodeAt(C, 16), 4), 6, 9, dim(LINEN, 1), { sway: sw, seed: 1, base: 1, rag: 4 }), { sep: INK });
  st.part(drawLeg(lF, true), { sep: INK });
  st.part(drawLeg(lN, false), { sep: INK });
  st.part((L) => {
    // the trunk: shirt over the whole of the back; under the arm, where it has come open, his ribs in the dark
    const stood = p.curl < 112 && p.hip[1] > 20 && p.lean < 12;
    hide(L, C, stood ? STOOD : GIRTH, ({ u, v, lit }) => {
      if (stood && u < 23 && v > -0.34) {   // three folds dragged down from the armpit to the far hip
        const c = (u - 21 + (v - 0.7) * 7 + 40) % 6.4, q = Math.floor((lit + 0.1) * 4.99); return LINEN[clamp(c < 1.2 ? q - 2 : c < 2.4 ? q - 1 : c > 5.4 ? q + 1 : q, 1, 4)]; }
      if (v > 0.3 || u > 25) { const rib = ((u * 0.95 + v * 2) % 3.4) < 1.3; return u > 25 ? FL[clamp(Math.floor((lit - 0.1) * 4.99), 0, 3)] : FL[rib && u > 8 ? 2 : 0]; }
      if (u > 11.5 && u < 18.5 && v < -0.34 - Math.abs(u - 15) * 0.05) return v > -0.5 ? LINEN[0] : FL[v < -0.8 ? 2 : 1];      // the rip along the backbone
      if (Math.hypot((u - 6.5) / 2.6, (v + 0.45) / 0.3) < 1) return EARTH[lit > 0.5 ? 3 : 2];                                   // grave stains
      const fold = ((u * 1.1 + v * 3.2 + 40) % 6.2), q = Math.floor((lit + 0.1) * 4.99); return LINEN[clamp(fold < 1.1 ? q - 2 : fold < 2.2 ? q - 1 : q, 1, 4)];
    });
    // the backbone: two knuckles of it bare in the rip, not of a size; the rest only lift the cloth
    for (const [u, h, bare] of [[4.5, 0.4], [8, 0.7], [13.2, 1.6, 1], [16.6, 1, 1], [20.4, 0.7]]) {
      const c = nodeAt(C, u), [b] = GIRTH(u), e = (s, d) => { const q = off(c, -b - d, s); return [R(q[0] - 0.5), R(q[1] - 0.5)]; };
      L.poly([off(c, -b + 1.6, -1.3), off(c, -b - h, -1), off(c, -b - h, 0.9), off(c, -b + 1.6, 1.3)], bare ? BONE[1] : LINEN[3]);
      L.px(...e(0.3, h - 0.6), bare ? BONE[2] : LINEN[4]); L.px(...e(-0.7, h - 0.6), bare ? (h > 1.2 ? BONE[2] : BONE[1]) : LINEN[4]);
      if (bare) { L.px(...e(1.4, -1.2), BONE[0]); L.px(...e(0.4, -1.6), BONE[0]); L.px(...e(-0.6, -1.6), BONE[0]); } }
    // the near half falls off him like a sheet off a line, plumb, to a torn hem; a long tear in it lets the dark through.
    // When he is upright the line of it is only his waist, and it is the tail of the shirt that hangs
    const line = [[1, -2.2], [5, -1.6], [9, -1], [13, -0.6], [17, -0.6], [21, -1.4]].map(([u, d]) => off(nodeAt(C, u), d)), wide = line[5][0] - line[0][0] >= 11;
    const FOLDS = '2343124332143234312343', base = nodeAt(C, 4);
    if (wide) { for (let i = 1; i < 6; i++) if (line[i][0] < line[i - 1][0] + 0.6) line[i][0] = line[i - 1][0] + 0.6;
      fall(L, line, [13, 16, 20, 17, 21, 14].map((h) => h + (p.hang || 0)), LINEN, FOLDS, { sway: sw, seed: 5, rag: 5, soil: 0.2, skip: (k, j, v) => v > 0.42 && k > 0.36 - (v - 0.42) * 0.12 && k < 0.44 + (v - 0.42) * 0.3 }); }
    else { const w0 = Math.min(base.p[0], hip[0]) - 5.5; fall(L, [[w0, base.p[1] + 1], [w0 + 6, base.p[1]], [w0 + 11.5, base.p[1] + 2]], [15, 12, 16], LINEN, FOLDS, { sway: sw, seed: 5, rag: 5, soil: 0.2, skip: (k, j, v) => v > 0.35 && k > 0.5 && k < 0.5 + (v - 0.3) * 0.3 }); }
    if (o.pierced) { const q = off(nodeAt(C, 13), 1.4), x = R(q[0]), y = R(q[1]); L.rect(x - 2, y - 1, 4, 3, ROT[0]); L.rect(x - 1, y - 1, 2, 2, ROT[2]); L.rect(x - 1, y + 2, 2, 4, ROT[1]); L.rect(x, y + 5, 1, 3, ROT[1]); }
  }, { sep: INK });
  const hq = p.headAt ? P([p.headAt[0], -p.headAt[1]]) : add(nodeAt(C, 29.5).p, [p.hx, p.hy]), head = () => {
    if (o.noHead) st.part((L) => { const a = off(nodeAt(C, 23.5), 0); meat(L, a, neck.p, [[0, 2.9, 2.9], [1, 2.6, 2.6]], FL, { bias: -0.2 }); wound(L, add(neck.p, neck.t, 0.8), neck.t, 2.9); }, { sep: INK });
    else st.part((L) => { const a = off(nodeAt(C, 24), 0), h = HEAD[p.head]; meat(L, a, hq, [[0, 2.8, 2.8], [1, 2.2, 2.2]], FL, { bias: -0.3 }); L.blit(h.img, R(hq[0]) - h.at[0], R(hq[1]) - h.at[1]); if (p.eyeOff) L.recolor((c) => (c === EYE || c === GLOW || c === ROT[1] ? INK : c)); }, { sep: INK, sepAll: true }); };
  if (!p.headOver) head();
  if (o.noNear) st.part((L) => { const b = add(shN, dir(20), 3); meat(L, shN, b, [[0, 3.8, 3.6], [1, 3.4, 3.4]], LINEN, { cap0: 2.6, cap1: 0.4 }); wound(L, add(b, dir(20), 1), dir(20), 2.8); }, { sep: INK });
  else if (!p.hooks) st.part(drawDead(aN), { sep: aN.el[1] < aN.sh[1] - 4 ? LINEN[0] : INK });
  if (p.headOver) head();
  if (p.grip !== undefined && !o.noNear) st.part((L) => { const h = HAND.grip.near; L.blit(h.img, R(aF.wr[0]) - h.at[0], R(aF.wr[1]) - h.at[1]); }, { sep: INK });
  if (p.lip) st.part(lip(st, p.lip), { sep: INK });
  if (p.hooks) p.hooks.forEach((x, i) => st.part((L) => { const h = i ? HOOK.live : HOOK.bone, q = P([x, 0]); L.blit(h.img, R(q[0]) - h.at[0], R(q[1]) - h.at[1]); }, { sep: INK, sepAll: true }));
  if (p.clods) st.part(clods(st, p.clods));
  return end(p.smear && blow(st, p.smear));
}
// skin to just above the elbow, two bones bowed apart, never thicker than two pixels: the front one lit, the back in its shade
export function boneArm(L, s0, el, wr) {
  const d = sub(wr, el), n = len(d) || 1, u = [d[0] / n, d[1] / n], w = [u[1], -u[0]];
  for (const [sd, bow, B] of [[-1, 1.7, [BONE[0], BONE[1]]], [1, 1.5, [BONE[3], BONE[2]]]]) for (let i = 0; i <= n * 2; i++) { const s = i / (n * 2), q = add(at2(el, u, i / 2), w, sd * (0.7 + bow * Math.sin(Math.PI * clamp(s * 1.05)) ** 0.7)), x = R(q[0] - 0.5), y = R(q[1] - 0.5), knob = s < 0.1 || s > 0.92; L.px(x, y, B[knob ? 0 : sd > 0 ? 0 : 1]); if (sd > 0 || knob) { if (Math.abs(u[0]) > 0.75) L.px(x, y - 1, B[1]); else L.px(x - 1, y, B[1]); } }
  meat(L, s0, el, [[0, 2.8, 2.8], [0.4, 2.1, 1.9], [0.78, 1.2, 1.2], [1, 1.1, 1.1]], FL, { bias: -0.1, mark: ({ s, lit }) => (s > 0.84 ? BONE[lit > 0.5 ? 2 : 1] : s > 0.68 ? ROT[lit > 0.5 ? 1 : 0] : 0) });
  const e = [R(el[0]), R(el[1])]; L.rect(e[0] - 1, e[1] - 1, 3, 2, BONE[2]); L.rect(e[0] + 1, e[1] - 1, 1, 2, BONE[3]); L.rect(e[0] - 1, e[1] + 1, 2, 1, BONE[0]);
}
// ---------------------------------------------------------------- the clips
const H0 = IDLE.hip[1], X0 = IDLE.hip[0], k = (dur, p = {}, x = {}) => ({ dur, p, ...x });
const SK = [FL[1], FL[2], FL[4], Z.flesh[4]], BN = [BONE[0], BONE[1], BONE[2], BONE[3]];
// He swings the good near leg out, falls onto it, and hitches the far one up behind on its toes; the bone arm trails the
// lurch and swings through after it, the head comes down a key late. adv: px the game carries him in that key (the old
// walk's own)
const W = (dur, adv, dx, dy, lean, curl, fn, ff, an, af, x = {}) => ({ dur, adv, p: { hip: [X0 + dx, H0 + dy], lean, curl, fn: [fn[0] - 6, ...fn.slice(1)], ff: [ff[0] - 4, ...ff.slice(1)], an, af, hf: 'down', ...x } });
// his four blows and what they are made of
const rear = { hip: [-6, 28], lean: -5, curl: 98, head: 'snap', an: [-18, -12], af: [152, 34], fn: [-9, 0, 0], ff: [-1, 0, 0], sway: -1 };
const grab = { hip: [2, 21.5], lean: 24, curl: 96, head: 'bite', an: [40, 4], afT: [30, 16], hf: 'fwd', fn: [1, 0, 0], ff: [-15, 0, 0, 1], sway: 5 };
const low3 = (h) => ({ fn: [-8, Math.min(0, h - 25), 0], ff: [-3, Math.min(0, h - 25), 0] });
const lie = { hip: [-1, 5], lean: 88, curl: 6, head: 'down', headOver: 1, anT: [40, 2], anB: -1, hn: 'plant', afT: [6, 2], hf: 'plant', fn: [-25, 0, 0, 2], ff: [-22, 0.8, 0, 2], sway: 0 };
const gone = (dur, p) => [0.3, 0.56, 0.8].map((d) => k(dur, { ...p, eyeOff: 1 }, { o: { dissolve: d } }));
const die = [
  k(3, { hip: [-7, 27], lean: -8, curl: 102, an: [26, 20], afT: [26, 26], hf: 'fwd', pit: 1, low: 9, sway: 4 }),
  // for one moment he stands up straight
  k(4, { hip: [-9, 28], lean: -14, curl: 18, head: 'back', an: [-30, -20], af: [156, -14], nape: 1, fn: [-7, 0, 0], ff: [-13, 0, 0], sway: 5 }),
  k(5, { hip: [-9, 20], lean: -2, curl: 60, an: [14, 6], af: [40, 10], fn: [-8, 0, 0], ff: [-13, 0, 0, 1], sway: 2 }),
  k(5, { hip: [-8, 13.4], lean: 10, curl: 84, an: [8, 10], af: [22, 10], fn: [-20, 0, 0, 2], ff: [-23, 0, 0, 2], sway: -1 }),
  k(4, { hip: [-5, 11.5], lean: 52, curl: 34, head: 'bite', an: [44, 14], af: [66, 8], fn: [-21, 0, 0, 2], ff: [-24, 0, 0, 2], sway: -4 }),
  k(3, lie), k(3, { ...lie, hip: [-1, 6.4], lean: 84, head: 'low', hy: -3, anT: [40, 5], hn: 'down', fn: [-25, 1.6, 0, 2] }), k(5, lie), k(46, lie), ...gone(6, lie),
];
export const clips = {
  // five ways of standing, one after the other: as he stopped; sunk, the bone hand on the ground; sunk and dragging it back;
  // the face snapped up at you; straightened as far as he still goes. Each of a flock begins in another (src/enemies.js)
  idle: [
    k(18), k(7, { hip: [-6, 25.4], lean: 8, curl: 129, an: [12, 4], af: [30, 14], hy: 1 }),
    k(20, { hip: [-7, 23.4], lean: 13, curl: 131, an: [20, 6], af: [20, 10], hy: 2, sway: 1 }), k(13, { hip: [-7, 23], lean: 14, curl: 132, an: [12, 2], af: [19, 11], hy: 2 }),
    k(18, { hip: [-7, 24], lean: 11, curl: 130, an: [-14, -10], af: [26, 16], hy: 2, sway: -1 }), k(6, { hip: [-6, 26], lean: 7, curl: 125, an: [-2, 0], af: [34, 10], hy: 1 }),
    k(3, { head: 'snap', hx: 1, hy: -2, curl: 114, sway: -1, an: [10, -6] }), k(16, { head: 'snap', hx: 1, hy: -2, curl: 114, an: [4, 2] }), k(7, { hip: [-4, 27.8], lean: -2, curl: 110, an: [-2, 2], af: [24, 10] }),
    k(20, { hip: [-3, 28.2], lean: -9, curl: 98, an: [-8, 0], af: [10, 8], hy: 1, sway: 1 }), k(13, { hip: [-3, 28], lean: -8, curl: 101, an: [-6, 2], af: [12, 8], hy: 1 }), k(8, { hip: [-4, 27.6], lean: -2, curl: 114, an: [2, 0], af: [26, 8] }),
  ],
  walk: [
    W(5, 1, -1, 0.5, 2, 122, [-7, 3, 25], [-3, 0, 0], [-4, -4], [48, 4], { sway: 1 }),
    W(5, 2, 0, 1, 4, 122, [3, 4, -15], [-4, 0, 0], [-8, -8], [44, 6], { sway: 2 }),
    W(8, 3, 3, -1.8, 12, 124, [10, 0, 0], [-6, 0.6, 20], [22, -6], [40, 10], { sway: 2, hy: -1 }),
    W(6, 3, 3, -1.8, 11, 128, [7, 0, 0], [-8, 0, 0, 1], [26, 0], [34, 14], { sway: -1, hy: 2 }),
    W(5, 4, 2, -0.8, 8, 126, [4, 0, 0], [-10, 0, 0, 1], [18, 6], [32, 16], { sway: -2, hy: 1 }),
    W(5, 4, 1, 0, 6, 124, [0, 0, 0], [-9, 0.5, 0, 1], [10, 8], [36, 12], { sway: 0 }),
    W(5, 3, 0, 1, 3, 122, [-4, 0, 0], [-5, 1, 0, 1], [6, 4], [42, 8], { sway: 1 }),
    W(8, 2, -1, 0.8, 2, 120, [-7, 0, 0], [1, 0, 0], [2, 0], [48, 4], { sway: 1 }),
    W(6, 1, -1, 0.5, 2, 122, [-9, 0, 0], [-1, 0, 0], [0, -2], [50, 2], { sway: 0 }),
    W(5, 1, -1, 0.5, 2, 122, [-10, 1, 30], [-2, 0, 0], [-2, -4], [49, 3], { sway: 0 }),
  ],
  turn: [k(5, { hip: [-3, 28], lean: -8, curl: 84, an: [2, 6], af: [22, 12], fn: [-6, 0, 0], ff: [-4, 0, 0], sway: -2 }), k(5, { hip: [-4, 27.5], lean: -2, curl: 108, an: [12, 6], af: [34, 10], fn: [-9, 0, 0], ff: [-3, 0, 0], sway: 2 })],
  // the grab: up, the living hand over his own back; down into himself, looking at you; then all of him at once
  attack: [
    k(6, { hip: [-5.5, 27.8], lean: -4, curl: 112, head: 'low', an: [-6, -6], pit: 1, af: [66, 96], hf: 'up', fn: [-10, 0, 0], ff: [-2, 0, 0], sway: 1 }), k(3, { ...rear, hx: -1, hip: [-6.5, 28] }), k(3, { ...rear, hx: 1, af: [156, 38], an: [-22, -14] }), k(2, { ...rear, hx: -1, hip: [-6.5, 28] }),
    k(4, { hip: [-9, 22.5], lean: 12, curl: 112, head: 'snap', hx: 1, hy: -2, an: [-40, -16], af: [206, 34], fn: [-11, 0, 0], ff: [1, 0, 0], sway: 2 }),
    k(2, { ...grab, hip: [-1, 23], afT: [30, 25], an: [30, 10], fn: [-3, 2, -15], ff: [-12, 1, 30], smear: [{ pts: [[20, 48], [33, 42], [40, 28]], w: 4, R: SK }] }, { adv: 9 }),
    k(2, { ...grab, smear: [{ pts: [[8, 7], [20, 2], [31, 5]], w: 4, R: BN, side: -1 }] }, { adv: 7 }),
    k(6, { ...grab, afT: [31, 13], an: [32, 0], hy: 1, sway: -3 }),
    k(5, { hip: [-1, 24], lean: 12, curl: 122, an: [24, 6], af: [44, 14], fn: [-1, 0, 0], ff: [-12, 0, 0, 1], hy: 1, sway: 2 }, { adv: 6 }),
    k(5, { hip: [-4, 26.4], lean: 6, curl: 126, an: [10, 4], af: [36, 12], fn: [-7, 0, 0], ff: [-6, 2, 20] }), k(6, { curl: 128, an: [2, 0] }),
  ],
  // out of the earth back first: the bone hand, the hand, the shirt like something being pulled up by the scruff, the face last
  rise: [
    k(5, { hip: [0, -30], anT: [3, 6], afT: [12, -14], ...low3(-30), lip: [-3, 10, 2] }), k(5, { hip: [0, -27], anT: [0, 10], afT: [14, 7], ...low3(-27), lip: [-6, 19, 2] }),
    // both hands come down on the ground and press; the crown is between them
    k(5, { hip: [-3, -26], hooks: [-7, 14], ...low3(-26), headAt: [3, 0.6], lip: [-9, 22, 2] }),
    // the brow and the light under it, the chin still in the earth, and the shirt coming up behind like something lifted by the scruff
    k(4, { hip: [-8, -9.6], hooks: [-9, 19], ...low3(-9.6), headAt: [6, 7], headOver: 1, lip: [-13, 23, 2] }), k(3, { hip: [-7, -8.4], hooks: [-9, 19], ...low3(-8.4), headAt: [6, 8.4], headOver: 1, lip: [-13, 23, 2] }), k(3, { hip: [-8, -9], hooks: [-9, 19], ...low3(-9), headAt: [7, 7], headOver: 1, lip: [-13, 23, 2] }),
    k(4, { hip: [-5, 2], curl: 118, head: 'snap', hy: -2, anT: [8, 1.5], hn: 'plant', afT: [20, 1.5], hf: 'plant', ...low3(2), lip: [-14, 20, 3], clods: [[-9, 19, 3]] }),
    k(5, { hip: [-5, 9], curl: 116, head: 'snap', hy: -2, anT: [8, 1.5], hn: 'plant', afT: [21, 1.5], hf: 'plant', ...low3(9), lip: [-14, 14, 2], clods: [[-13, 12, 3]] }),
    k(5, { hip: [-5, 15.5], curl: 122, anT: [8, 1.5], hn: 'plant', afT: [21, 1.5], hf: 'plant', fn: [-11, 0, 0], ff: [-4, -8, 0], lip: [-15, 8, 2], clods: [[-15, 6, 3]] }),
    k(5, { hip: [-5, 21.5], lean: 8, curl: 128, an: [16, 4], af: [30, 10], fn: [-10, 0, 0], ff: [-3, 0, 0], sway: 1, clods: [[-14, 12, 3]] }),
    k(4, { hip: [-6, 28.4], lean: -6, curl: 98, head: 'snap', an: [-8, -4], af: [30, 16], sway: -2, clods: [[-10, 9, 2]] }), k(3, { hx: -1, curl: 120, head: 'snap', sway: 2 }), k(3, { hx: 1, curl: 128, sway: -2 }), k(4),
  ],
  hurt: [
    k(3, { hip: [-7, 27], lean: -8, curl: 108, an: [22, 22], afT: [25, 27], hf: 'fwd', pit: 1, low: 9, sway: 3 }),
    k(5, { hip: [-8, 27.5], lean: -18, curl: 78, head: 'back', an: [-34, -20], af: [152, -28], nape: 1, fn: [-8, 2, -15], ff: [-13, 0, 0], sway: 5 }),
    k(6, { hip: [-7, 26.4], lean: -4, curl: 116, an: [16, 4], fn: [-9, 0, 0], ff: [-10, 0, 0], sway: -2 }),
  ],
  death: die, death_nohead: die, death_noarm: die,
  stump: [
    k(9, { hip: [-5, 27], lean: 0 }), k(7, { hip: [-4, 26.5], lean: 8, sway: 1 }), k(7, { hip: [-6.5, 26.5], lean: -8, sway: -1 }), k(6, { hip: [-4, 26], lean: 10, sway: 1 }),
    k(5, { hip: [-6, 17], lean: -14, ff: [-10, 0, 0, 1], sway: 2 }), k(4, { hip: [-10, 10], lean: -46, fn: [-6, 0, 0], ff: [-7, 0, 0, 1], sway: 2 }), k(6, { hip: [-14, 4], lean: -86, fn: [10, 0, 0, 3], ff: [8, 0.4, 0, 3] }),
  ].map((q) => ({ ...q, o: { lower: 1 } })),
  climb: [
    k(9, { hip: [-8, 26], lean: 0, curl: 92, head: 'snap', anT: [11, 21], afT: [15, 20], hn: 'plant', hf: 'plant', fn: [-6, 0, 0], ff: [-12, 0, 0], sway: 2 }),
    k(9, { hip: [-3, 19], lean: 34, curl: 92, anT: [11, 10.5], afT: [16, 10.5], hn: 'plant', hf: 'plant', fn: [5, 10, 0], ff: [-10, 0, 0, 1], sway: -2 }),
    k(9, { hip: [-3, 21], lean: 14, curl: 118, anT: [6, 13], afT: [10, 12], hn: 'plant', hf: 'plant', fn: [1, 0, 0], ff: [-12, 0, 0, 1], sway: 1 }),
  ],
  fall: [
    k(6, { hip: [-2, 27], lean: 24, curl: 84, head: 'bite', an: [66, 14], af: [112, 10], fn: [1, 0, 0], ff: [-12, 4, 40], sway: 4 }),
    k(12, { hip: [-4, 28], lean: 8, curl: 58, head: 'snap', an: [152, 24], af: [128, 44], fn: [-3, 6, 20], ff: [-11, 3, 40], sway: -4 }),
  ],
};
// the game's own numbers, as they were
export const meta = { attack: { active: [5, 7], box: [2, -30, 36, 30] }, death: { down: 5, lieX: 14 }, loops: ['idle', 'walk'] };

// ---------------------------------------------------------------- the moves he makes from where he stands (src/foes.js technique)
const T9 = [4, 5, 9, 4, 3, 3, 3, 6, 8];
const bow = (x, y, lean, curl) => ({ hip: [x, y], lean, curl, fn: [-1, 0, 0], ff: [-13, 0, 0, 1] });
export const techs = {
  // the bite: both arms thrown back like a diver's, and the face comes first
  fang: { dur: T9, hit: { 4: [12, -31, 31, 13], 5: [12, -31, 31, 13], 6: [12, -31, 31, 13] }, frames: [
    {}, { hip: [-6, 26.6], curl: 116, an: [-10, -6], af: [6, 10], hf: 'down' }, { hip: [-9, 25], lean: -8, curl: 84, head: 'snap', hx: -2, an: [-44, -14], af: [-58, -14], ff: [0, 0, 0], sway: -2 },
    { hip: [-5, 24.5], lean: 14, curl: 88, head: 'bite', an: [-54, -10], af: [-66, -10], fn: [-5, 2, -15], ff: [-10, 0, 0], sway: 2 },
    { ...bow(4, 23, 28, 84), head: 'bite', hx: 1, an: [-58, -10], af: [-70, -8], sway: 6 }, { ...bow(5, 22.5, 30, 86), head: 'bite', hx: 1, hy: 1, an: [-48, -10], af: [-60, -8], sway: 5 }, { ...bow(5, 22.5, 30, 90), hx: 5, hy: -2, an: [-30, -6], af: [-40, -8], sway: 2 },
    { ...bow(-1, 24.4, 14, 118), hy: 1, an: [22, 4], af: [16, 10], hf: 'down', sway: -3 }, {}] },
  // the rake: the living hand straight up, and down across you
  hook: { dur: T9, hit: { 4: [12, -39, 30, 15], 5: [12, -32, 32, 32], 6: [12, -23, 32, 23] }, frames: [
    {}, { hip: [-6, 27.6], curl: 116, af: [96, 24], an: [2, 0] }, { hip: [-7, 27], lean: 1, curl: 119, head: 'low', nape: 1, af: [128, -88], hf: 'down', an: [-6, 4], ff: [0, 0, 0], sway: -2 },
    { hip: [-7, 26.4], lean: 3, curl: 118, head: 'snap', hy: -1, nape: 1, af: [138, -92], hf: 'down', an: [-20, -6], fn: [-7, 2, -15], sway: 1 },
    { ...bow(-1, 25, 14, 104), afT: [31, 36], hf: 'fwd', afB: 1, over: 1, head: 'snap', hx: -1, hy: 2, an: [-26, -10], smear: [{ pts: [[22, 56], [35, 50], [41, 36]], w: 4, R: SK }], sway: 5 }, { ...bow(0, 24, 18, 98), afT: [33, 20], hf: 'fwd', head: 'bite', an: [-8, -4], smear: [{ pts: [[41, 38], [45, 30], [44, 21]], w: 4, R: SK }], sway: 4 },
    { ...bow(0, 23, 20, 106), afT: [31, 9], hf: 'down', head: 'low', an: [16, 4], smear: [{ pts: [[44, 21], [43, 11], [37, 4]], w: 3.4, R: SK }], sway: 2 }, { ...bow(-2, 24.4, 12, 122), af: [34, 4], hf: 'down', an: [20, 6], hy: 1, sway: -3 }, {}] },
  // the clout: the dead arm slung round flat, like a flail on its own string
  clout: { dur: T9, hit: { 4: [12, -37, 31, 13], 5: [12, -37, 31, 13], 6: [12, -37, 31, 13] }, frames: [
    {}, { hip: [-6, 27], curl: 114, an: [-30, -20], af: [22, 10], hf: 'down' }, { hip: [-8, 27], lean: -6, curl: 92, head: 'snap', an: [-84, -8], af: [16, 30], ff: [0, 0, 0], sway: -3 },
    { hip: [-6, 26.6], lean: 0, curl: 96, head: 'snap', an: [-98, 4], af: [8, 20], hf: 'down', fn: [-6, 2, -15], sway: 1 },
    { ...bow(-1, 26, 10, 86), head: 'low', anT: [34, 31], af: [-20, 10], hf: 'down', smear: [{ pts: [[10, 23], [27, 21], [43, 27]], w: 5, R: BN, side: -1 }], sway: 6 }, { ...bow(0, 26, 12, 88), head: 'low', anT: [34.5, 30], af: [-26, 10], hf: 'down', sway: 5 },
    { ...bow(0, 25.6, 12, 94), head: 'low', anT: [33, 27], af: [-16, 10], hf: 'down', sway: 2 }, { ...bow(-2, 25.4, 8, 118), an: [38, -16], af: [20, 10], hf: 'down', hy: 1, sway: -4 }, {}] },
  // his new one: he takes hold of his dead arm with the good one, hauls it up over his back, and brings it down on you like
  // a flail. A long crimson tell; jump it or stand off, and then his own knuckles hold him to
  // the ground (`quake`: src/attack-art.js names the mark a move leaves by the move)
  quake: { dur: [7, 9, 14, 13, 3, 3, 5, 24, 10], hit: { 4: [16, -48, 24, 28], 5: [14, -16, 32, 16], 6: [14, -16, 32, 16] }, frames: [
    {}, { hip: [-6, 26], curl: 122, an: [24, 14], grip: 0.7, hy: 1 },
    { hip: [-8, 28], lean: -8, curl: 58, head: 'snap', hy: 2, an: [168, 34], grip: 0.75, ff: [0, 0, 0], sway: -2 }, { hip: [-9, 28.4], lean: -14, curl: 56, head: 'snap', hx: -1, hy: 2, an: [178, 40], grip: 0.75, ff: [0, 0, 0], sway: -3 },
    { ...bow(-2, 26, 8, 78), head: 'bite', an: [138, -20], grip: 0.5, smear: [{ pts: [[-9.0, 49.0], [-4.0, 56.1], [3.0, 61.2], [11.2, 63.9], [19.8, 63.9], [28.1, 61.2], [35.0, 56.0]], w: 5, R: BN }], sway: 5 },
    { ...bow(3, 19, 31, 109), head: 'low', an: [56, -6], hn: 'down', grip: 0.4, smear: [{ pts: [[37, 48], [46, 32], [42, 11]], w: 4.5, R: BN }], clods: [[38, 5, 3], [46, 8, 2], [32, 7, 2]], sway: 6 },
    { ...bow(3, 21, 30, 110), head: 'low', an: [58, 2], hn: 'down', grip: 0.4, clods: [[30, 11, 2], [47, 12, 2], [40, 9, 3]], sway: -2 },
    { ...bow(1, 21.6, 26, 116), head: 'low', hy: 2, an: [60, -2], hn: 'down', af: [30, 6], hf: 'down', sway: -3 }, { hip: [-4, 25.6], lean: 8, curl: 124, an: [22, 6], af: [34, 8], hf: 'down' }] },
};

// ---------------------------------------------------------------- what is left of him
export const gib = {
  // the dead arm: it was half off already
  arm: (L, u, n, P) => { const a = P(-9.5, 0), e = P(2, 0), w = P(12.5, 3); boneArm(L, a, e, w); stampHand(L, BONES, null, e, w);
    meat(L, a, mix(a, e, 0.42), [[0, 3.4, 3.2], [1, 3.2, 3.4]], LINEN, { cap0: 1, cap1: 1.5, mark: ({ px, t, lit }) => LINEN[clamp(Math.floor(lit * 4.99) - (((px + t + 20) % 4) < 1.2 ? 1 : 0), 1, 4)] }); wound(L, add(a, u, -1.6), [-u[0], -u[1]], 2.8); },
  leg: (L, u, n, P) => { const a = P(-12, 0), kn = P(1, 0), an = P(12, -3), t = add(add(an, u, 2.4), n, 6);
    meat(L, kn, an, [[0, 2.2, 2.2], [0.35, 2, 2.6], [1, 1.4, 1.4]], FL, { bias: -0.14 });
    meat(L, add(an, u, 0.6), t, [[0, 1.8, 2.2], [0.5, 1.9, 1.7], [1, 1.1, 1.2]], FL, { cap0: 1.5, bias: -0.08 }); L.px(R(t[0]), R(t[1]), EARTH[3]); L.px(R(t[0] + u[0]), R(t[1] + u[1]), EARTH[2]);
    meat(L, kn, mix(kn, an, 0.5), [[0, 2.7, 2.8], [1, 2.6, 2.8]], RAG, { cap0: 1, cap1: 1.6, mark: ({ lit }) => EARTH[lit > 0.62 ? 2 : 1] });
    meat(L, a, kn, [[0, 3.8, 4], [0.5, 3.4, 3.4], [1, 2.8, 2.8]], RAG, { cap0: 1.4, cap1: 1.4, bias: -0.1 }); wound(L, add(a, u, -1.4), [-u[0], -u[1]], 3.6); },
  // the shirt with the front of him torn out of it, tumbling end over end
  torso: (L, u, n, P, rest) => { const ln = 14; guts(L, (a, b) => P(a - ln / 2, b), 2.6, rest); const Q = (a, b) => P(a - ln / 2, b);
    { const s = Q(ln - 2, 5), e = Q(ln - (rest ? 6 : 4.5), 9); meat(L, s, e, [[0, 2.6, 2.6], [1, 2.2, 2.2]], FL, { bias: -0.1 }); wound(L, e, [n[0], n[1]], 2.6); }
    { const s = Q(ln - 1, 0), e = Q(ln + 2.4, 0); meat(L, s, e, [[0, 2.6, 2.6], [1, 2.2, 2.2]], FL, { bias: -0.2 }); wound(L, add(e, u, 0.8), u, 2.6); }
    meat(L, Q(0, 0), Q(ln, 0), [[0, 4, 4], [0.45, 5.2, 5.4], [0.85, 6.4, 6.4], [1, 5, 5]], LINEN, { cap0: 0.5, cap1: 0.8, mark: ({ s, px, t, k, lit }) => {
      if (px < 1.4) return BLOOD[px < 0.5 ? 1 : 2]; const q = Math.floor((lit + 0.06) * 4.99);
      if (k > -0.35 + Math.abs(s - 0.5) * 0.5 && k < 0.66 - Math.abs(s - 0.5) * 0.4 && s > 0.12 && s < 0.86) return Math.abs(k - 0.12) < 0.1 ? BONE[1] : (px % 3) < 1.3 ? BONE[lit > 0.55 ? 2 : 1] : ROT[0];
      return LINEN[clamp(((px * 0.9 + t * 1.4 + 40) % 5.4) < 1.3 ? q - 2 : q, 1, 4)]; } });
    { const s = Q(ln - 3, -5), e = Q(ln - 6, -7.6); meat(L, s, e, [[0, 2.8, 2.8], [1, 2.4, 2.8]], LINEN, { cap0: 1.4 }); wound(L, add(e, u, -1), [-u[0], -u[1]], 2.4); } },
  // near black under the brow whichever way up it is, the one light, the jaw hanging off it
  head: (L, q, deg) => turned(L, q, deg, (x, y, lit) => {
    if (x > -4 && x < -0.6 && y > 4.4 && y < 7) return y > 6 ? BONE[2] : BLOOD[x < -2.4 ? 2 : 3];
    for (const [a, b] of [[[-4.6, -3], [-7.4, 2]], [[-5, -1], [-6.4, 5.4]], [[-3.6, 1], [-4.6, 7]]]) if (inCap(x, y, a, b, 0.75)) return H[x < -5.6 ? 0 : 1];
    if (Math.hypot(x - 2.4, y + 0.4) < 0.9) return EYE; if (Math.hypot(x - 3.4, y + 0.4) < 0.8) return GLOW;
    if (inEll(x, y, 3, 1.4, 2.7, 2.6) || inEll(x, y, 2.6, 5.6, 1.9, 3.2)) return INK;
    if (inEll(x, y, 0, -1.6, 5.4, 4.8)) return pickR(FL, lit(x, y, 0, -1.6, 5.4, 4.8) + 0.02); if (inEll(x, y, 2.4, 5.2, 3.2, 4.8)) return FL[lit(x, y, 2.4, 5, 3.2, 4.8) > 0.5 ? 2 : 1]; if (inEll(x, y, 1.6, 1.6, 4.6, 4)) return pickR(FL, lit(x, y, 1.6, 1.6, 4.6, 4) - 0.1);
    return 0; }),
  rest: (L, q) => { const h = HEAD.down; L.blit(h.img, q[0] - 6, q[1] - 8); wound(L, [q[0] - 7, q[1] - 2], [-1, 0], 2.6); },
  pal: { 1: FL[0], 2: FL[1], 3: FL[2], 4: FL[3], 5: FL[4] },
};
