// The Chain Duke's Slaver: the bully of the Chainmarket, and the best-looking man in it, as he will tell you. Bare to the belt so
// that all may see the chest; his hair bound up through a gold ring and curling back off it like a plume; heavy brow, big nose, a
// black beard caught in gold studs; two chains crossed on him under a steel boss; an ochre hide hanging in tatters down his back;
// ochre breeches on a belt with a great gold ring; tall dark boots. On his chain arm a polished gold bracer and a steel glove, and
// out of the glove a length of blue-steel chain with an iron ball at the end of it: always the same links of it, always held by the same one.
import { lay, face, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, rag, strip, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, lerp, R, INK, PAL, SKIN, BOOT, GOLD, HAIR, OCHRE, LEATHER, Img, at, down, leg, hands, strand, bent, parse, mk, key, DUST, headOn, sweep, SMEAR } from './_thieves.mjs';
import { nod } from './_faces.mjs';
export const K = { w: 8, h: 54 };
export const B = { TH: 14.2, SH: 13.2, UA: 11.2, FA: 11 };
const { PHOBOS: PH, HERO, FOES_GARRISON: FG } = PAL;
export const STEEL = PH.plate, BEARD = PH.leather;
// ---- the chain: a ring seen flat, a ring seen on edge, and so on from the fist outward, a fixed rhythm that never slides along it
const CH = { k: INK, 1: STEEL[1], 2: STEEL[2], 3: STEEL[3], 4: STEEL[4], 5: STEEL[5], 6: STEEL[6] };
const RING = { v: mk(`
  .5.
  4k3
  4k3
  .3.`, CH, [1, 2]), h: mk(`
  .55.
  4kk3
  .33.`, CH, [2, 1]), a: mk(`
  45.
  4k4
  .33`, CH, [1, 1]), b: mk(`
  .55
  4k4
  33.`, CH, [1, 1]) };
const PITCH = 5, SEG = 3, WR = 13.4;
const face4 = (u) => { const x = Math.abs(u[0]), y = Math.abs(u[1]); return x < y * 0.42 ? 'v' : y < x * 0.42 ? 'h' : u[0] * u[1] > 0 ? 'a' : 'b'; };
const along = (pts, s) => { for (let i = 0; i + 1 < pts.length; i++) { const d = sub(pts[i + 1], pts[i]), l = len(d); if (s <= l || i + 2 === pts.length) return { q: add(pts[i], d, s / l), u: [d[0] / l, d[1] / l] }; s -= l; } };
const total = (pts) => pts.slice(1).reduce((a, q, i) => a + len(sub(q, pts[i])), 0);
// links along pts from s0 px on; tone(c) repaints them (the wheel's older places)
export function links(L, pts, s0 = 0, o = {}) {
  const n = total(pts), T = o.tone ? new Img(L.w, L.h) : L;
  for (let s = s0 + 4.2; s < n; s += PITCH) { const { q, u } = along(pts, s), v = [u[1], -u[0]]; for (const d of [-0.6, 0.5]) T.px(Math.floor(q[0] + u[0] * d), Math.floor(q[1] + u[1] * d), d < 0 ? STEEL[4] : STEEL[3]); }
  for (let s = s0 + 1.7; s < n + 0.6; s += PITCH) { const { q, u } = along(pts, Math.min(s, n - 0.01)); const g = RING[face4(u)]; T.blit(g.img, Math.floor(q[0]) - g.piv[0], Math.floor(q[1]) - g.piv[1]); }
  if (o.tone) { for (let i = 0; i < T.d.length; i++) if (T.d[i]) { const c = o.tone(T.d[i]); L.d[i] = c || T.d[i]; } }
}
const BALL = mk(`
  ..3455..
  .234565.
  22345664
  22334554
  12233444
  11223333
  .112223.
  ..1112..`, { 1: STEEL[1], 2: STEEL[2], 3: STEEL[3], 4: STEEL[4], 5: STEEL[5], 6: STEEL[6] }, [4, 4]);
const BALL2 = mk(`
  .344.
  23454
  22344
  12233
  .112.`, CH, [2, 2]);
// ---- his head: 12 px of skull, and the beard below it
const HP = { k: INK, w: HERO.steel[4], y: GOLD[4], Y: GOLD[5], g: GOLD[3], G: GOLD[2], ...key({ 12345: [SKIN, 0], abcde: [HAIR, 0], mnopq: [BEARD, 0] }) };
const HEADG = `
    ...Gy............
    ..GgYyccdc.......
    ..bGgcddeddc.....
    .bccdcdeeeddcc...
    .bcddccddeeddc...
    .bccddccdddc445..
    .abccdcccdc34455.
    .abbcbbbb233444..
    ..abbbbb23akkkkk.
    ..aab12b323kwk34.
    ..aab323233223445
    ...abm122333344445
    ...amnnm223332244
    ...mnopnmmnnoo...
    ...mnooynnooppo..
    ...mmnooonopnkko.
    ....mnoyonooyopo.
    .....mnnoonnoyo..
    ......mmnnynno...
    ........mmnn.....`;
const L0 = mk(HEADG, HP, [6, 12]), S0 = mk(HEADG, { ...HP, w: SKIN[1] }, [6, 12]);
export const HEAD = { level: L0, up: nod(L0, -3), vain: nod(L0, -2), down: nod(L0, 3), shut: nod(S0, -3), wince: nod(S0, 3), wink: S0 };
const tieAt = { level: [-3, -12], up: [-6, -9.6], vain: [-5, -10.4], down: [0, -13.6], shut: [-6, -9.6], wince: [0, -13.6], wink: [-3, -12] };
// ---- hands: the steel glove closed on its link; his bare left
const GLOVE = { grip: mk(`
  ..3455..
  .3456554
  23455333
  23345554
  22334333
  .1234554
  ..1223..`, CH, [2, 3]) };
const BARE = hands(SKIN, 1, SKIN, 2);
BARE.fist = mk(`
  .2344.
  233445
  123k34
  123344
  .12k34
  ..123.`, HP, [1, 3]);
const TH = parse(`
  --......
  -..-....
  -.-..-..
  --..-...
  -.-.....
  --.-....`);
const SM = parse(`
  -..+..
  -.-.+.
  --..+.
  -.-.+.
  -..-+.
  --..+.`);
const LEG = {
  cloth: OCHRE, ci: 2.6, thigh: [[0, 5.2, 5.4], [0.3, 5.7, 5.8], [0.7, 5, 5], [0.92, 3.9, 4.2], [1, 3.4, 3.8]], tmap: TH, tmark: ({ v }) => (v > 1 ? -1 : 0), kcap: 2, foot: 'wrap',
  boot: BOOT, bi: 3, top: 0.12, shaft: [[0, 3.5, 3.4], [0.35, 3.8, 2.9], [0.8, 2.7, 2.4], [1, 2.9, 2.6]], smap: SM, cuff: { h: 3.6, w: 0.9, w1: 0.5, i: 4 },
};
// the round of the ball over his head, seen nearly from its own level: only its far half is drawn, above his hair
function whirlAir(L, st, g) { const w = add(g.aN.wr, [2.6, 0.4]), q = []; for (let a = 14; a <= 136; a += 1) { const t = (a * Math.PI) / 180; q.push([w[0] + Math.cos(t) * 23, w[1] - 4 - Math.sin(t) * 8]); } q.forEach((e, i) => { const k = i / q.length; if (k < 0.12 && i % 5 > 2) return; const x = Math.floor(e[0]), y = Math.floor(e[1]); L.px(x, y, SMEAR[k > 0.55 ? 3 : k > 0.25 ? 2 : 1]); if (k > 0.6) L.px(x, y + 1, SMEAR[2]); }); }
export const IDLE = { hip: [-5, 28.4], lean: -4, curl: 0, head: 'vain', hx: -0.4, hy: 0.4, an: [4.6, 29], nh: 'grip', bn: 1, af: [14, 40.6], fh: 'fist', bf: 1, fn: [-3, 0, 0], ff: [-14, 0, 0], tw: 0, ch: [30, 26, 22, 18, 14, 12] };
export const WHIRL = { hip: [-3, 26.6], lean: -8, curl: 0, head: 'level', an: [-13, 65], bn: 1, af: [17, 47], fh: 'point', fn: [11, 0, 0], ff: [-12, 0, 0], tw: -1.6, ch: [-122, -112, -104, -98, -94, -91], air: whirlAir };
export const LOW = { hip: [-6, 21.4], lean: -20, curl: 7, head: 'level', hx: 1, an: [-23, 18], bn: -1, af: [-12.4, 19.6], bf: -1, fh: 'fist', farOver: 1, both: 1, fn: [16, 0, -16], ff: [-13, 0, 0], tw: -2.4, ch: [-34, -46, -62, -80, -90, -90] };
export const WHEEL = { hip: [-8, 24], lean: 2, curl: 9, head: 'level', an: [9, 32], bn: 1, af: [20, 36], fh: 'fist', bf: 1, fn: [6, 0, 0], ff: [-19, 0, 8], tw: 0.6, wheel: 66 };
export const TAIL0 = [[-46, -44, -40, -34, -28], [-26, -25, -22, -18, -14], [-8, -8, -6, -4, -2], [-148, -122, -96, -72, -50, -34]];
export function rig(p, P = (q) => q) {
  const m0 = bodyOf(P, p), m = Object.assign((x, y) => m0(x, y <= 2 ? y : 2 + (y - 2) * 1.2), { tilt: m0.tilt }), hip = P([p.hip[0], -p.hip[1]]), SN = m(-5.4 + p.tw, 13.4), SF = m(5.4 - p.tw, 13.6), nk = m(1.4 + p.hx, 18 + p.hy);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk, lN: legOf(P, hip, 1.4, p.fn, B), lF: legOf(P, hip, -1.4, p.ff, B), nape: m(-5, 15.6), tilt: m.tilt, tie: add(nk, tieAt[p.head]) };
}
// where the chain runs: out of the glove, and the ball at the end of it
const chainOf = (w, angs) => { const c = strand(w, angs, SEG), e = c[c.length - 1], a = angs[angs.length - 1]; return { c, ball: add(e, dir(a), 4.6) }; };
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  // the hide: tongues of it off his shoulders, the hair side out, blotched, each torn to its own point
  const tongue = (root, angs, l, w, folds, ends, o) => lay(st, (L) => { const q = onFloor(st, strand(root, angs, l)), n = q.length - 1; rag(L, q, q.map((_, i) => w * [0.6, 0.9, 1.05, 0.95, 0.66, 0.2][Math.min(5, Math.round((i / n) * 5))]), OCHRE, folds, ends, { shade: (s, k) => { const u = s * 4.4 + o, j = Math.floor(u); return s > 0.12 && s < 0.86 && u - j < 0.4 && Math.abs(k - (j % 2 ? 0.34 : 0.68)) < 0.17 ? -1.6 : 0; } }); }, { sep: INK });
  tongue(add(g.nape, [-0.6, 0.6]), tl[0], 3.7, 2.9, '1223', [0.8, 1, 0.9], 0.2);
  tongue(add(g.nape, [2.2, 1]), tl[2], 6, 3.4, '1122', [0.84, 1, 0.86], 0.7);
  tongue(add(g.nape, [0.6, 0.4]), tl[1], 4.8, 3.4, '12334', [0.76, 0.92, 1, 0.84], 0.45);
  const farArm = () => lay(st, (L) => {
    const D = down(SKIN);
    tube(L, aF.sh, aF.el, [[0, 3.8, 3.6], [0.35, 3.9, 4.2], [0.7, 3.1, 3.4], [1, 2.6, 2.6]], D, 1.6, { cap0: 3, cap1: 2.4 });
    tube(L, aF.el, aF.wr, [[0, 2.8, 2.7], [0.3, 3.2, 3], [1, 2, 2]], D, 2, { cap0: 2.4, mark: ({ s }) => (s > 0.56 ? [LEATHER, 2, s > 0.74 && s < 0.86 ? 1 : 0] : 0) });
    stamp(L, BARE[p.fh], aF.wr);
  }, { sep: INK });
  if (!p.farOver) farArm();
  // where ochre lies on ochre the line between is a fold of the cloth, not a cut in it
  const soft = (draw) => { const I = st.frame.img, was = I.d.slice(); lay(st, draw, { sep: INK }); for (let i = 0; i < was.length; i++) if (I.d[i] === INK && OCHRE.includes(was[i])) I.d[i] = OCHRE[0]; };
  soft((L) => leg(L, g.lF, LEG, 1));
  soft((L) => shape(L, m, [[-6, 4], [6, 4, 1], [6.8, 1], [6, -2.6], [0, -4], [-6.4, -3]], OCHRE, 3, { planes: [[2, [[-8, 5], [-3.4, 5], [-4, -6], [-8, -6]]]], under: 0 }));
  soft((L) => leg(L, g.lN, LEG, 0));
  // the trunk: a deep chest, the breast standing out over a flat belly, the great muscle down his side
  lay(st, (L) => {
    const o = Math.min(0, p.tw) * 0.8; shape(L, m, [[-6.6 + o, 15.6], [-3 + o, 17.8], [2.6, 17.4], [6.8, 15.6], [9.4, 12.2], [9.4, 9.2], [7.6, 7], [6.8, 4.6], [6.4, 1.6, 1], [-5.4, 1.6, 1], [-6.2, 5], [-8.2 + o, 9], [-8.6 + o, 13]], SKIN, 2, {
      planes: [[1, [[-12, 18], [-5 + o, 17], [-4.6 + o, 11], [-3.4 + o * 0.5, 6], [-3.6, 0], [-12, 0]]], [3, [[1.2, 16.6], [6.6, 15.4], [9.4, 12], [9, 9.6], [5.4, 8.8], [2, 10]]], [4, [[5.2, 15.4], [8, 13.4], [8.8, 11.2], [6.6, 11.6]]], [3, [[2.6, 7], [6.4, 6.4], [6.2, 2], [3.4, 2]]]],
      lines: [[1, [[0.6, 8.6], [3.4, 7.4], [8.4, 7.4]]], [1, [[2.2, 6.6], [2.2, 2]]], [1, [[3, 4.4], [6, 4.4]]]], under: 0 });
    // the chains crossed on him, and the boss that holds them
    const c = m(5, 9.4);
    links(L, [m(-4.4, 17), c], 0.6); links(L, [m(-7, 4.4), c], 0.6); links(L, [c, m(8.6, 14.4)], 3); links(L, [c, m(6.8, 3.4)], 2);
    stamp(L, BOSS, c);
    // the belt, and the ring of it
    shape(L, m, [[-6, 3.6, 1], [6.8, 3.2, 1], [6.9, 0, 1], [-6, 0.2, 1]], LEATHER, 2, { sharp: 1, top: 1, under: -1, back: -1 });
    for (const x of [-4, -1.4]) { const q = m(x, 1.9); L.rect(R(q[0]), Math.floor(q[1]), 1, 1, GOLD[4]); }
    stamp(L, HOOP, m(1.8, -1.4));
  }, { sep: INK });
  if (p.farOver) farArm();
  // the topknot: up through its ring and curling back, notched like a feather
  const lk = (d, n, i, w) => (L) => bent(L, g.tie, tl[3].slice(0, n).map((q, j) => q + d * (j / n)), 3.6, w, HAIR, i, (s, k) => (s > 0.82 ? -1 : 0) - (i > 2 && s > 0.3 && Math.abs(k - 0.42) < 0.12 ? 1 : 0));
  lay(st, (L) => { lk(34, 5, 1, [1, 1.2, 1.5, 1.5, 1.1, 0.4])(L); lk(-24, 5, 2, [1, 1.2, 1.5, 1.6, 1.2, 0.4])(L); lk(4, 6, 3, [1.2, 1.3, 1.6, 1.8, 1.7, 1.2, 0.4])(L); }, { sep: INK, cast: 0 });
  headOn(st, HEAD, p, g.nk);
  // the chain and the ball
  const w = add(aN.wr, [2.6, 0.4]);
  let tip = [aN.wr[0] - ox, aN.wr[1] - oy];
  const ballAt = (q) => { lay(st, (L) => stamp(L, BALL, q), { sep: INK, cast: 0 }); tip = [Math.round(q[0] - ox), Math.round(q[1] - oy)]; };
  if (p.wheel !== undefined) {
    const c = add(aF.wr, [3, 0]);
    const dim = (n) => (q) => { const k = STEEL.indexOf(q); return k < 0 ? q : STEEL[Math.max(1, k - n)]; };
    // where the end of it has just been: the same links, a step darker each, no ball on them
    for (const i of [3, 2, 1]) lay(st, (L) => links(L, [c, add(c, dir(p.wheel + i * 50), 13)], 0, { tone: dim(i > 2 ? 2 : 1) }), { sep: INK, cast: 0 });
    lay(st, (L) => { links(L, [w, c], 0.6); links(L, [c, add(c, dir(p.wheel), 9)], 0); }, { sep: INK, cast: 0 }); lay(st, (L) => stamp(L, BARE.fist, aF.wr), { sep: INK }); ballAt(add(c, dir(p.wheel), WR));
  } else if (p.ch) { if (p.both) { lay(st, (L) => links(L, [add(aF.wr, [2, 0.6]), w], 0), { sep: INK, cast: 0 }); lay(st, (L) => stamp(L, BARE[p.fh], aF.wr), { sep: INK }); } const { c, ball } = chainOf(w, p.ch); lay(st, (L) => links(L, c, 0.6), { sep: INK, cast: 0 }); ballAt(ball); }
  // the rim the ball cuts, one hard line that starts 2 px clear of it and goes round behind it
  const wheel = (L) => { const c = add(aF.wr, [3, 0]), q0 = 34, q1 = 158; for (let a = q0; a <= q1; a += 1.5) { const k = (a - q0) / (q1 - q0); if (k > 0.72 && Math.floor(a / 7) % 2) continue; const e = add(c, dir(p.wheel + a), WR + 1.5); L.px(Math.floor(e[0]), Math.floor(e[1]), SMEAR[k < 0.24 ? 3 : k < 0.56 ? 2 : 1]); if (k < 0.36) { const z = add(c, dir(p.wheel + a), WR + 0.5); L.px(Math.floor(z[0]), Math.floor(z[1]), SMEAR[2]); } } };
  // the chain arm: bare to the elbow, gold from there to the glove
  lay(st, (L) => {
    tube(L, aN.sh, aN.el, [[0, 4.1, 4], [0.3, 4.4, 4.4], [0.52, 3.5, 3.9], [0.82, 3.1, 3.2], [1, 2.8, 2.8]], SKIN, 2, { th: [0.46, 0.78, 2], cap0: 4, cap1: 2.6, mark: ({ s, k, v }) => (v === 1 && ((s < 0.3 && k > 0.1 && k < 0.62) || (s > 0.5 && s < 0.7 && k > 0.3 && k < 0.6)) ? 1 : 0) });
    tube(L, aN.el, aN.wr, [[0, 3.6, 3.6], [0.1, 4.7, 4.5], [0.2, 4.6, 4.4], [0.6, 4, 3.8], [0.86, 3.3, 3.2], [0.9, 3.8, 3.7], [1, 3.8, 3.7]], GOLD, 3, { th: [0.42, 0.74, 0.95], cap0: 1.6, cap1: 0, mark: ({ p: q, n: N }) => ((q > 1.4 && q < 2.5) || (N - q > 1.2 && N - q < 2.3) ? -1 : 0) });
    stamp(L, GLOVE[p.nh], aN.wr);
  }, { sep: INK });

  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => STEEL.slice(2).includes(c) || GOLD.slice(3).includes(c), tip, after: p.fx ? (im) => p.fx(im, g) : 0, air: p.air || p.dust || p.wheel !== undefined ? (L) => { if (p.wheel !== undefined) wheel(L); if (p.air) p.air(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
const BOSS = mk(`
  .455.
  35664
  34y54
  23444
  .223.`, { ...CH, y: STEEL[2] }, [2, 2]);
const HOOP = mk(`
  ..yYy..
  .gykky.
  gy...yY
  gk...ky
  Gg...yy
  .Gg.gg.
  ..GGg..`, HP, [3, 3]);
export const POSES = { IDLE, WHIRL, LOW, WHEEL };
