// The Chain Duke's Slaver: the bully of the Chainmarket, and the best-looking man in it, as he will tell you. Bare to the belt so
// that all may see the chest; his hair bound up through a gold ring and curling back off it like a plume; heavy brow, big nose, a
// black beard caught in gold studs; two chains crossed on him under a steel boss; an ochre hide hanging in tatters down his back;
// ochre breeches on a belt with a great gold ring; tall dark boots. On his chain arm a polished gold bracer and a steel glove, and
// out of the glove a length of blue-steel chain with an iron ball at the end of it: always the same links of it, always held by the same one.
import { lay, face, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, rag, strip, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, lerp, R, INK, PAL, SKIN, BOOT, GOLD, HAIR, OCHRE, LEATHER, Img, at, down, leg, hands, strand, bent, parse, mk, key, DUST, headOn, glint, springs, k, stride, bakeClips, finishTable, SMEAR, LIGHT } from './_thieves.mjs';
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
const PITCH = 5, WR = 14.6;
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
// his chin on his chest, the line of the eye sloping down before him; and thrown back, the beard up in the air and the throat bare
const BOWG = `
    ....GyY...........
    ...GgYyccdd.......
    ...bGgcddeeddc....
    ..bccdcddeeeddc...
    .bccddccdddeeddc..
    .abcddcccdddedcc..
    .abbccdcccdddc44..
    .aabbcccbbccb3445.
    ..aabbbbbb2b23445.
    ..aab1bbb22k3445..
    ...ab21b232kkk445.
    ...aab23223kw3kk44
    ....abm22333233345
    .....amnm223332344
    .....mnopnm2233344
    .....mnooynnmm334.
    ......mnooonoonmm.
    ......mmnyonoopon.
    .......mmnnoynoo..
    .........mmnnno...`, BACKG = `
    ......ccddd3.......
    ....ccddeeddc445...
    ...ccdddeeddc3445..
    ..bcdcddeeddc34k5..
    .Gbccdccdddc34k3455
    GgYbccddccb3kk33445
    GgyYbcccbb223233344
    .Gybbbcbb1b22332nno
    ..abbbbb123b2mmnnoo
    ...aabbb21b2mnooyok
    ....aabbb2bmnoooook
    .....aab1bmnoyooyoo
    ......a123mnnoonoo.
    ......1233mmnnynn..
    ......12332mmnnn...
    ......12333........`;
const S1 = { ...HP, w: SKIN[1] };
export const HEAD = { bow: mk(BOWG, HP, [3, 8]), bowS: mk(BOWG, S1, [3, 8]), back: mk(BACKG, { ...HP, w: INK }, [9, 11]), level: L0, up: nod(L0, -3), vain: nod(L0, -2), down: nod(L0, 3), shut: nod(S0, -3), wince: nod(S0, 3), wink: S0 };
const tieAt = { bow: [1.4, -8], bowS: [1.4, -8], back: [-8, -5.4], level: [-3, -12], up: [-6, -9.6], vain: [-5, -10.4], down: [0, -13.6], shut: [-6, -9.6], wince: [0, -13.6], wink: [-3, -12] };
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
// the round of the ball over his head, seen nearly from its own level: th degrees round it, 0 before him, 90 on his far side, 180 behind
const ROUND = 23, orb = (w, th) => { const t = (th * Math.PI) / 180; return [w[0] + Math.cos(t) * ROUND, w[1] - 3.6 - Math.sin(t) * 6]; };
// the air a thing has come through: a hard thin line over the points q (the oldest first), 1 px and then 2 px for the last `two` of it
// (px), and it stops 2 px short of the ball at b
function trail(L, q, b, two = 11) {
  const l = q.filter((e) => len(sub(e, b)) > 7); if (l.length < 6 || len(sub(l[0], l[l.length - 1])) < 7) return; let left = total(l);
  l.forEach((e, i) => { const n = l[Math.min(i + 1, l.length - 1)], o = l[Math.max(0, i - 1)], u = i / l.length, d = sub(n, o), x = Math.floor(e[0]), y = Math.floor(e[1]); left -= len(sub(n, e)); L.px(x, y, SMEAR[u > 0.55 ? 3 : u > 0.24 ? 2 : 1]); if (left < two) Math.abs(d[0]) > Math.abs(d[1]) ? L.px(x, y + 1, SMEAR[2]) : L.px(x - Math.sign(e[0] - b[0] || 1) * 0 - 1, y, SMEAR[2]); });
}
const ringed = (from, dy = 0) => (L, g, p) => { const q = []; for (let a = p.th - from; a <= p.th; a += 1.5) q.push(add(orb(g.fist, a), [0, dy])); trail(L, q, orb(g.fist, p.th), 9); };
// round a middle: from a0 to a1 (rig degrees), r px out
const swept = (mid, a0, a1, two) => (L, st, g, p) => { const c = mid(g), B0 = ballOf(g, p, st.P), r0 = len(sub(B0, c)), q = [], n = Math.abs(a1 - a0) * 1.4, e1 = (Math.atan2(B0[0] - c[0], B0[1] - c[1]) * 180) / Math.PI; for (let i = 0; i <= n; i++) q.push(add(c, dir(lerp(e1 + a0, e1 + a1, i / n)), r0 + 1)); trail(L, q, B0, two); };
// along the floor, behind the planted boots, to the ball: from x0 (px before him), h px of belly
const dragged = (x0, h = 3) => (L, st, g, p) => { const b = ballOf(g, p, st.P), o = st.P([x0, -3.2]), n = Math.abs(b[0] - o[0]), q = []; for (let i = 0; i <= n; i++) { const u = i / n; q.push([lerp(o[0], b[0], u), lerp(o[1], Math.min(b[1] + 1, st.P([0, -3])[1]), u) - Math.sin(u * Math.PI) * h]); } trail(L, q, b, 12); };
export const IDLE = { hip: [-4, 28.4], lean: 1, curl: -5, head: 'vain', hx: -0.4, hy: 0.4, an: [3.2, 26.2], nh: 'grip', bn: 1, af: [14, 35.6], fh: 'fist', bf: 1, fn: [-2, 0, 0], ff: [-13, 0, 0], tw: 0, coil: 2, cl: 15 };
export const WHIRL = { hip: [-3, 26.6], lean: -8, curl: 0, head: 'level', an: [-10, 70], bn: 1, sn: [2, -3.6], arm: 1.1, af: [17, 47], fh: 'point', fn: [11, 0, 0], ff: [-12, 0, 0], tw: -1.6, th: 190, coil: 1, cl: 20, knot: [-106, -94, -80, -60, -34, -6] };
export const LOW = { hip: [-6, 21.4], lean: -20, curl: 7, head: 'level', hx: 1, an: [-23, 18], bn: -1, af: [-13, 14.4], farm: 1.17, bf: 1, fh: 'fist', farOver: 1, both: 1, fn: [16, 0, -16], ff: [-13, 0, 0], tw: -2.4, coil: 1, cl: 20, ch: [-34, -46, -62, -80, -90, -90] };
export const WHEEL = { hip: [-6, 24], lean: 0, curl: 6, hx: -1, head: 'level', an: [2, 27.6], bn: 1, af: [26, 39], fh: 'fist', bf: 1, fn: [8, 0, 0], ff: [-17, 0, 8], tw: -2.4, wheel: 66, coil: 2 };
export const TAIL0 = [[-46, -44, -40, -34, -28], [-26, -25, -22, -18, -14], [-8, -8, -6, -4, -2], [-150, -128, -100, -68, -34, 0], [0, 0, 0, 0, 0, 0]];
export function rig(p, P = (q) => q) {
  const m0 = bodyOf(P, p), m = Object.assign((x, y) => m0(x, y <= 2 ? y : 2 + (y - 2) * 1.2), { tilt: m0.tilt }), hip = P([p.hip[0], -p.hip[1]]), SN = add(m(-5.4 + p.tw, 13.4), p.sn || [0, 0]), BN = p.arm ? { ...B, UA: B.UA * p.arm, FA: B.FA * p.arm } : B, SF = m(5.4 - p.tw, 13.6), nk = m(1.4 + p.hx, 18 + p.hy);
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), BN, p.bn);
  const g = { m, hip, SN, SF, aN, aF: armTo(SF, P([p.af[0], -p.af[1]]), p.farm ? { ...B, UA: B.UA * p.farm, FA: B.FA * p.farm } : B, p.bf), nk, lN: legOf(P, hip, 1.4, p.fn, B), lF: legOf(P, hip, -1.4, p.ff, B), nape: m(-5, 15.6), tilt: m.tilt, tie: add(nk, p.hq === 3 ? [tieAt[p.head][1], -tieAt[p.head][0]] : tieAt[p.head]), fist: add(aN.wr, [2.6, 0.4]) }; return g;
}
// where the chain runs: out of the glove by the angles of ch, or to a ball set down at p.to (px, on the floor's own measure) with a
// belly of p.bow; cl px of it are out, the rest lies wound about the bracer (p.coil turns)
const curve = (a, c, b) => Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [0, 1].map((q) => (1 - t) * (1 - t) * a[q] + 2 * t * (1 - t) * c[q] + t * t * b[q]); });
function chainOf(g, p, P) {
  const w = g.fist;
  if (p.th !== undefined) { const b = orb(w, p.th), t = ((p.th - 90) * Math.PI) / 180, mid = [(w[0] + b[0]) / 2 + Math.cos(t) * 5, (w[1] + b[1]) / 2 - Math.sin(t) * 2 + 1], u = sub(b, mid), l = len(u) || 1; return { c: curve(w, mid, add(b, u, -4.4 / l)), ball: b }; }
  if (p.to) { const b = P([p.to[0], -p.to[1]]), mid = add([(w[0] + b[0]) / 2, (w[1] + b[1]) / 2], p.bow || [0, 3]), u = sub(b, mid), l = len(u) || 1; const y1 = P([0, -2])[1]; return { c: curve(w, mid, add(b, u, -4.4 / l)).map((q) => [q[0], Math.min(q[1], Math.max(y1, w[1]))]), ball: b }; }
  if (p.tang !== undefined) { const q = add(lerp2(g.aN.el, g.aN.wr, 0.74), [0, 3]), c = strand(q, [p.tang * 0.6, p.tang * 0.9, p.tang], 3); return { c, ball: add(c[3], dir(p.tang), 4.6) }; }
  const angs = p.ch || (p.tails || TAIL0)[4], c = strand(w, angs, p.cl / 6), a = angs[angs.length - 1]; return { c, ball: add(c[c.length - 1], dir(a), 4.6) };
}
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const hubOf = (g) => add(g.aF.wr, [3, 0]), ballOf = (g, p, P) => (p.wheel !== undefined ? add(hubOf(g), dir(p.wheel), WR) : chainOf(g, p, P).ball);
// the topknot: bound to 2 px at its ring, 5 or 6 at the belly, off to a point that curls under; a quill of light up the middle of it and
// four barbs cut into the under edge, always at the same places
const PL = 2.7, UP = [[0, 1], [0.2, 1.7], [0.5, 2.3], [0.8, 1.4], [1, 0.4]], DN = [[0, 1], [0.2, 2.2], [0.5, 3.3], [0.8, 2.2], [1, 0.4]], CUT = [0.27, 0.45, 0.62, 0.78];
const pr = (T, s) => { let i = 0; while (i < T.length - 2 && s > T[i + 1][0]) i++; const [a, b] = [T[i], T[i + 1]]; return lerp(a[1], b[1], clamp((s - a[0]) / (b[0] - a[0]))); };
function plume(L, q) {
  const n = total(q), d0 = sub(q[1], q[0]), d1 = sub(q[q.length - 1], q[q.length - 2]), side = d0[0] * d1[1] - d0[1] * d1[0] > 0 ? -1 : 1, X = q.map((e) => e[0]), Y = q.map((e) => e[1]);
  for (let y = Math.floor(Math.min(...Y)) - 5; y <= Math.max(...Y) + 5; y++) for (let x = Math.floor(Math.min(...X)) - 5; x <= Math.max(...X) + 5; x++) {
    let best = 99, s = 0, d = 0, z = 0; for (let i = 0; i + 1 < q.length; i++) { const v = sub(q[i + 1], q[i]), l = len(v), e = [x + 0.5 - q[i][0], y + 0.5 - q[i][1]], t = clamp((e[0] * v[0] + e[1] * v[1]) / l, 0, l), c = [e[0] - (v[0] * t) / l, e[1] - (v[1] * t) / l], h = len(c); if (h < best) { best = h; s = (z + t) / n; d = side * Math.sign(c[0] * v[1] - c[1] * v[0]) * h; } z += l; }
    let dn = pr(DN, s), step = 0; for (const c of CUT) if (s >= c && s < c + 0.12) { dn -= 2.1 * (1 - (s - c) / 0.12); step = 1; }
    const up = pr(UP, s); if (d < -up || d > dn) continue; L.px(x, y, HAIR[s > 0.1 && s < 0.94 && Math.abs(d + 0.35) < 0.5 ? 4 : d > dn - 1 ? (step ? 1 : 2) : d > 1 ? 2 : 3]);
  }
}
function chainArm(st, p, aN) {
  // the chain arm: bare to the elbow, gold from there to the glove. Where it lies along the light there is no lit side to it and it would
  // go flat, so there it keeps the light of its other keys: bright before, dark behind, the line of the shoulder muscle across
  const ud = sub(aN.el, aN.sh), slab = Math.abs(ud[1] * LIGHT[0] - ud[0] * LIGHT[1]) / (len(ud) || 1) < 0.5;
  lay(st, (L) => {
    tube(L, aN.sh, aN.el, [[0, 4.1, 4], [0.3, 4.4, 4.4], [0.52, 3.5, 3.9], [0.82, 3.1, 3.2], [1, 2.8, 2.8]], SKIN, 2, { th: [0.46, 0.78, 2], cap0: 4, cap1: 2.6, mark: ({ s, k, v, p: q }) => { if (slab) { const z = q - 5.2 + k * k * 1.6; return (k > 0.36 ? (s < 0.32 && k > 0.5 && k < 0.8 ? 2 : 1) : k < -0.4 ? -1 : Math.abs(z) < 0.6 && k > -0.4 ? -1 : 0) - v; } return v === 1 && ((s < 0.3 && k > 0.1 && k < 0.62) || (s > 0.5 && s < 0.7 && k > 0.3 && k < 0.6)) ? 1 : 0; } });
    tube(L, aN.el, aN.wr, [[0, 3.6, 3.6], [0.1, 4.7, 4.5], [0.2, 4.6, 4.4], [0.6, 4, 3.8], [0.86, 3.3, 3.2], [0.9, 3.8, 3.7], [1, 3.8, 3.7]], GOLD, 3, { th: [0.42, 0.74, 0.95], cap0: 1.6, cap1: 0, mark: ({ p: q, n: N, t, lit }) => {
      const d = N - q; for (let i = 0; i < p.coil; i++) { const e = d - 1.4 - i * 3; if (e > 0 && e < 2) return [STEEL, (Math.floor((t + 20) / 1.5) + (e < 1 ? 0 : 1)) % 2 ? 4 : 2, lit > 0.8 ? 1 : 0]; if (e >= -0.8 && e < 2.8) return -1; }
      return q > 1.4 && q < 2.5 ? -1 : 0; } });
    stamp(L, GLOVE[p.nh], aN.wr);
  }, { sep: INK });
}
// ---- the one key he is seen from behind, hauled round after his own ball: a long lunge over the front leg, three quarters turned from us.
// It is painted the way he is going, like every other key, and laid down the other way about, for the clip has not turned him yet
const NAPE = mk(`
  ....YyY.......
  ...GgyYy......
  ..bccdddccb...
  .bccddeeddccb.
  .bcdddeeeddccb
  abccdcddeddcdb
  abcddcddcdccb4
  abbccdcddcb344
  abbbccdccb2a35
  .aabbccbbb2345
  .aaabbbbbbmm34
  ..aabbabbmnno5
  ...12333mnnoo.
  ....2333.mno..`, HP, [6, 12]);
function turned(st, p, g) {
  const { m } = g, P = st.P, aN = (g.aN = armTo(m(5, 13.4), P([p.an[0], -p.an[1]]), B, 1)), aF = armTo(m(-6, 13.8), P([p.af[0], -p.af[1]]), B, p.bf); g.fist = add(aN.wr, [2.6, 0.4]);
  const ch = chainOf(g, p, P), hide = (root, angs, l, w, folds, ends, o) => lay(st, (L) => { const q = strand(root, angs, l), n = q.length - 1; rag(L, q, q.map((_, i) => w * [0.7, 0.95, 1.05, 1, 0.8, 0.4][Math.min(5, Math.round((i / n) * 5))]), OCHRE, folds, ends, { shade: (s, k) => { const u = s * 4.4 + o, j = Math.floor(u); return s > 0.12 && s < 0.86 && u - j < 0.4 && Math.abs(k - (j % 2 ? 0.34 : 0.68)) < 0.17 ? -1.6 : 0; } }); }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => shape(L, m, [[-5.8, 4], [5.8, 4, 1], [6.4, 1], [6, -2.6], [0, -4], [-6, -3]], OCHRE, 3, { planes: [[2, [[-8, 5], [-2.4, 5], [-2.6, -6], [-8, -6]]]], under: 0 }), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => { shape(L, m, [[-7.4, 13.8], [-4.4, 17.2], [2.8, 17.8], [7, 15], [7.4, 10], [6.4, 5], [6, 1.6, 1], [-5.4, 1.6, 1], [-5.8, 5], [-7, 9.4]], SKIN, 2, { planes: [[1, [[-9, 18], [-4.6, 18], [-4, 8], [-3.6, 0], [-9, 0]]], [3, [[2.6, 17.4], [7, 14.8], [7, 9], [4.4, 8], [3.4, 12]]]], under: 0 }); shape(L, m, [[-5.8, 3.6, 1], [6.4, 3.4, 1], [6.4, 0.1, 1], [-5.8, 0.2, 1]], LEATHER, 2, { sharp: 1, top: 1, under: -1, back: -1 }); for (const x of [-3.4, -0.6, 2.4, 5]) { const q = m(x, 1.9); L.rect(R(q[0]), Math.floor(q[1]), 1, 1, GOLD[4]); } }, { sep: INK });
  // the other arm thrown back for balance
  lay(st, (L) => { tube(L, aF.sh, aF.el, [[0, 3.8, 3.8], [0.35, 4.1, 4], [1, 2.7, 2.7]], SKIN, 1.6, { cap0: 3.6, cap1: 2.4 }); tube(L, aF.el, aF.wr, [[0, 2.8, 2.7], [0.3, 3.2, 3], [1, 2, 2]], SKIN, 2, { cap0: 2.4, mark: ({ s }) => (s > 0.56 ? [LEATHER, 2, s > 0.74 && s < 0.86 ? 1 : 0] : 0) }); const f = BARE.fist, w = f.img.w; for (let y = 0; y < f.img.h; y++) for (let x = 0; x < w; x++) { const c = f.img.get(x, y); if (c >>> 24) L.px(R(aF.wr[0]) + f.piv[0] - x, R(aF.wr[1]) + y - f.piv[1], c); } }, { sep: INK });
  hide(m(3, 16), [-20, -26, -34, -46, -58], 3.8, 3, '233', [0.78, 1, 0.82], 0.7); hide(m(-3, 15.6), [-26, -34, -46, -60, -72], 4.4, 3, '233', [1, 0.74, 0.9], 0.2); hide(m(0, 16.6), [-24, -30, -40, -54, -66], 4.1, 3.4, '2334', [0.86, 1, 0.78, 0.94], 0.45);
  lay(st, (L) => links(L, ch.c, 0.6), { sep: INK, cast: 0 }); lay(st, (L) => stamp(L, BALL, ch.ball), { sep: INK, cast: 0 }); chainArm(st, p, aN);
  lay(st, (L) => plume(L, strand(add(g.nk, [-0.6, -11.4]), [-118, -104, -88, -66, -40, -10], PL)), { sep: INK, cast: 0 }); lay(st, (L) => stamp(L, NAPE, g.nk), { sep: INK });
  return ch.ball;
}
// the finished key laid down the other way about
const about = (d) => { const { img: I, ox } = d.F, was = I.d.slice(); I.d.fill(0); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) { const c = was[y * I.w + x], q = 2 * ox - 1 - x; if (c >>> 24 && q >= 0 && q < I.w) I.d[y * I.w + q] = c; } return d; };
function end(st, p, g, P, tip) {
  const { ox, oy } = st.frame;
  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), anch: { tat: [g.nape[0] - ox - 3, g.nape[1] - oy + 5] }, keep: (c) => STEEL.slice(2).includes(c) || GOLD.slice(3).includes(c), tip, after: p.fx ? (im) => p.fx(im, g, p, P) : 0, air: p.air || p.dust ? (L) => { if (p.air) p.air(L, st, g, p); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  if (p.turned) { const b = turned(st, p, g); return about(end(st, p, g, P, [Math.round(b[0] - ox), Math.round(b[1] - oy)])); }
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
  // the chain behind him while the ball is on the far side of its round, then the topknot: up through its ring and curling back, three
  // barbs always at the same places of its underside, and its tip split
  const ch = p.wheel === undefined ? chainOf(g, p, P) : null, farSide = p.th !== undefined && Math.sin((p.th * Math.PI) / 180) > 0.2;
  const drawChain = () => { lay(st, (L) => links(L, ch.c, 0.6), { sep: INK, cast: 0 }); lay(st, (L) => stamp(L, BALL, ch.ball), { sep: INK, cast: 0 }); };
  if (farSide) drawChain();
  lay(st, (L) => plume(L, onFloor(st, strand(g.tie, tl[3], PL), 2.4)), { sep: INK, cast: 0 });
  headOn(st, HEAD, p, g.nk);
  // the chain and the ball
  const w = g.fist, ball = ballOf(g, p, P), tip = [Math.round(ball[0] - ox), Math.round(ball[1] - oy)];
  if (p.wheel !== undefined) {
    // one chain: short from the glove to the bare fist, and straight out of that to the ball
    const c = hubOf(g);
    lay(st, (L) => { links(L, [w, c], 0.6); links(L, [c, add(c, dir(p.wheel), WR - 4)], 0.4); }, { sep: INK, cast: 0 }); lay(st, (L) => stamp(L, BARE.fist, aF.wr), { sep: INK }); lay(st, (L) => stamp(L, BALL, ball), { sep: INK, cast: 0 });
  } else {
    if (p.both) { lay(st, (L) => links(L, [add(aF.wr, [2, 0.6]), w], 0), { sep: INK, cast: 0 }); lay(st, (L) => stamp(L, BARE[p.fh], aF.wr), { sep: INK }); const I = st.frame.img, x0 = R(aF.wr[0]) + 5, y0 = R(aF.wr[1]); for (let y = y0 - 3; y < y0 + 4; y++) for (let x = x0; x < x0 + 2; x++) if (I.a(x, y)) I.px(x, y, INK); }
    if (!farSide && p.tang === undefined) drawChain();
  }
  chainArm(st, p, aN);
  if (p.tang !== undefined) drawChain();

  return end(st, p, g, P, tip);
}
// a third of a turn of hard line behind the ball, 2 px of it and its tail 1: the wheel is the chain, and this is all the air it gets
const rim = (L, st, g, p) => { const c = hubOf(g), at0 = 25 , seen = new Set(); for (let a = at0; a < 122; a += 1.2) for (const d of a < 92 ? [0.4, -0.6] : [0.4]) { const q = add(c, dir(p.wheel + a), WR + d), k = Math.floor(q[0]) + ',' + Math.floor(q[1]); if (seen.has(k)) continue; seen.add(k); L.px(Math.floor(q[0]), Math.floor(q[1]), SMEAR[a > 98 ? 1 : a > 66 || d < 0 ? 2 : 3]); } }; WHEEL.air = rim;
const BOSS = mk(`
  .455.
  35664
  34y54
  23444
  .223.`, { ...CH, y: STEEL[2] }, [2, 2]);
const HOOP = mk(`
  ..yYy..
  .gykky.
  gykkkyY
  gkkkkky
  Ggkkkyy
  .Ggkgg.
  ..GGg..`, HP, [3, 3]);
export const POSES = { IDLE, WHIRL, LOW, WHEEL };
// ---- what he does
const hung = springs(rig, IDLE, [{ at: 'nape', rest: TAIL0[0], k: 0.16, g: 0.16, c: 0.22, l: 9, f: -0.5 }, { at: 'nape', rest: TAIL0[1], k: 0.15, g: 0.18, c: 0.22, l: 9, f: -0.5 }, { at: 'nape', rest: TAIL0[2], k: 0.13, g: 0.2, c: 0.2, l: 10, f: -0.4 }, { at: 'tie', rest: TAIL0[3], k: 0.22, g: 0.05, c: 0.2, l: 8, f: 0.3, max: 18 }, { at: 'fist', rest: TAIL0[4], k: 0.02, g: 0.42, c: 0.1, l: 9, f: 0 }]);
// the topknot has a quill in it, and a chain bends only so far from one link to the next
const quill = (t) => { const o = [clamp(t[0], -168, -124)]; for (let i = 1; i < t.length; i++) o.push(o[i - 1] + clamp(t[i] - t[i - 1], 10, 44)); return o; }, slack = (t) => { const o = [clamp(t[0], -80, 80)]; for (let i = 1; i < t.length; i++) o.push(o[i - 1] + clamp(t[i] - t[i - 1], -22, 22)); return o; };
// knot: where the air holds it while he whirls; settle: how much of its swing is left to it; hide: the tatters set by hand
const knotOf = (p, t) => (p.lie ? t : p.knot ? p.knot.map((a, i) => a + clamp((t[i] - TAIL0[3][i]) * 0.5, -10, 10)) : quill(p.settle ? t.map((a, i) => lerp(TAIL0[3][i], a, p.settle)) : t));
const spring = (keys, loop) => hung(keys, loop).map((c) => { const t = c.p.tails, h = c.p.hide || t; return { ...c, p: { ...c.p, tails: [h[0], h[1], h[2], knotOf(c.p, t[3]), slack(t[4])] } }; });
// a ball that swings on its chain in time with him: a: its middle, b: how far, ph: where in the swing
const sway = (a, b, ph) => [0, 1, 2, 3, 4, 5].map((i) => a + b * Math.sin(ph - i * 0.22));
const sparkle = (r) => (im, g, p, P) => glint(im, add(ballOf(g, p, P), [2, -2]), r);
// four keys to a turn: behind him, near side, before him, far side. His hand leads the ball, so it goes a small round of its own
const RND = { L: [190, -1.6, 0.6, -1], N: [300, -4, -0.4, 0.4], R: [360, 1.8, 0, 1], F: [100, 0.4, 0.8, 0] }, AIRS = { L: { air: (L, st, g, p) => ringed(104)(L, g, p) }, N: { air: (L, st, g, p) => ringed(96)(L, g, p) }, R: { air: (L, st, g, p) => ringed(74, 4)(L, g, p) }, F: { air: (L, st, g, p) => ringed(92)(L, g, p) } };
const round = (n, o = {}) => { const [th, x, y, c] = RND[n]; return { ...WHIRL, hip: [-3 + c * 1.2, 26.6 + y * 0.6], lean: -8 + c * 2, an: [-10 + x, 70 + y], af: [17, 47 - c * 0.8], tw: -1.6 - y * 0.8, th, ...AIRS[n], ...o }; };
const LASH = { hip: [5.4, 27.4], lean: 3, curl: 0, hx: -2.6, hy: 2.2, head: 'level', sn: [1, -2], an: [25.6, 49.4], bn: 1, af: [2, 36], fh: 'fist', bf: -1, fn: [16, 0, 0], ff: [-12, 0, 26], tw: 2.4, coil: 0, cl: 28 };
const HURT = { hip: [-8, 27], lean: -14, curl: -8, head: 'back', an: [6, 31], af: [16, 40], fh: 'open', fn: [2, 4, -20], ff: [-14, 0, 0], tw: -1.4 };
const FOLD = { hip: [-7, 21.8], lean: 29, curl: 12, head: 'bow', hy: 1.6, sn: [2.4, 2], an: [17, 17.6], bn: 1, af: [18.8, 21.6], fh: 'claw', bf: 1, fn: [-9, 0, 0], ff: [-22, 0, 0], knot: [-164, -144, -114, -80, -44, -10], tw: 0, coil: 3 };
const CURL = [-156, -134, -106, -74, -40, -6];
const SPREAD = (d) => [[-90, -88 - d, -90, -90, -90], [-84 + d, -90, -90, -90, -90], [84 - d, 88, 90, 90, 90], [-58 - d, -40 - d, -66, -92, -116, -146], [0, 0, 0, 0, 0, 0]];
const clips = {
  // he lets himself be looked at: chest out, the ball swinging from his fist, and every so often the left arm comes up to be admired
  idle: { loop: 1, keys: spring([[10, {}], [8, { hip: [-4, 28.1], curl: -6, an: [3.2, 25.9], af: [14, 35.8] }], [8, { hip: [-4, 27.9], curl: -6.6, an: [3.2, 25.8], af: [13.8, 36.4] }], [7, { hip: [-4.2, 28.1], curl: -5, af: [13, 39] }], [6, { hip: [-4.4, 28.4], lean: 0, head: 'level', af: [11.8, 43] }], [11, { hip: [-4.4, 28.6], lean: 0, head: 'level', af: [11.4, 44.4], tw: 0.3 }], [7, { hip: [-4.2, 28.6], lean: 0, af: [12.4, 41.6] }], [7, { hip: [-4, 28.5], af: [13.6, 37.4] }]].map(([d, p], j) => k(d, { ...p, ch: sway(11, 13, Math.PI / 2 - (j * Math.PI) / 4) })), true) },
  // the swagger: the shoulders roll against the hips, and the ball goes a half step behind his fist
  walk: { loop: 1, speed: 0.65, keys: spring(stride(5, 3.25, 0.4, -3.2, 1, (j, a, b) => ({ hip: [-2 + b * 0.4, 27.4 + [0, -0.6, 0.6, 1.2][j % 4]], lean: 2 + [0, 2.6, 0, -2.4][j % 4], curl: -3 + a, head: j % 4 === 1 ? 'level' : 'vain', tw: -b * 2.7, an: [5 - b * 2.6, 27 + Math.abs(b) * 0.8], af: [12 + b * 3.4, 33 + Math.abs(b) * 1.6], ch: sway(6, 17, Math.PI * 0.85 - (j * Math.PI) / 4) })), true) },
  // twice round over his head, and out it goes at your chest with the two turns off his arm; then all of it to be hauled in again
  attack: { tell: [1, 'glint', 32], hit: { 10: [30, -55, 34, 11], 11: [30, -55, 34, 11] }, go: { 10: 1.2 }, ev: { 2: 'round', 6: 'round', 12: 'clank' }, keys: spring([
    k(4, { hip: [-4.6, 27.2], lean: -5, curl: 0, head: 'level', an: [-18, 47], bn: 1, af: [16, 41], fh: 'point', fn: [5, 2, -8], ff: [-12, 0, 0], tw: -1.2, coil: 1, cl: 20, ch: [-24, -40, -58, -78, -96, -110] }),
    k(4, round('L')), k(4, round('N')), k(4, round('R')), k(4, round('F')), k(4, round('L')), k(4, round('N')), k(4, round('R')), k(4, round('F')),
    k(3, round('L', { hip: [-6, 25.4], lean: -13, an: [-14, 67], fn: [12, 3, -10], tw: -2.6 })),
    k(3, { ...LASH, ch: [98, 96, 94, 92, 91, 90], air: swept((g) => g.SN, 46, 0, 12), dust: [[-16, 3]] }),
    k(6, { ...LASH, hip: [6.4, 27], lean: 8, hx: -3.4, an: [26, 48.8], ch: [94, 96, 97, 96, 94, 92] }),
    k(7, { ...LASH, hip: [3, 24.6], lean: 8, curl: 10, an: [22, 33], sn: [0, 0], hy: 0.4, af: [10, 30], fh: 'fist', bf: 1, to: [47, 4.2], bow: [-2, 7], dust: [[56, 3]] }),
    k(9, { hip: [-4, 23.6], lean: -8, curl: 6, head: 'level', an: [2, 27], af: [15, 25], fh: 'fist', bf: 1, both: 1, fn: [13, 0, -6], ff: [-13, 0, 0], tw: -1, coil: 0, cl: 28, to: [35, 4.2], bow: [-2, 5] }),
    k(9, { hip: [-6, 25], lean: -10, curl: 4, head: 'level', an: [-4, 28], af: [12, 30], fh: 'fist', bf: 1, fn: [10, 0, 0], ff: [-13, 0, 0], tw: -1.6, coil: 1, cl: 20, to: [21, 4.2], bow: [0, 4] }),
    k(7, { hip: [-5, 27.4], lean: -2, curl: -2, head: 'level', an: [3, 30], af: [13, 35], fn: [1, 3.4, -10], ff: [-13, 0, 0], ch: [24, 22, 18, 14, 10, 8] }),
  ]) },
  // down goes the ball behind him, both fists to it, and he lies back on it; then round along the floor at your ankles
  sweep: { tell: [1, 'glint', 28], hit: { 4: [6, -10, 25, 10], 5: [10, -10, 32, 10] }, ev: { 1: 'clank', 4: 'scrape' }, keys: spring([
    k(7, { hip: [-6, 26], lean: -8, curl: 2, head: 'level', an: [-10, 28], bn: 1, af: [6, 30], bf: 1, fn: [6, 0, 0], ff: [-13, 0, 0], tw: -1, coil: 1, cl: 20, ch: [-60, -48, -34, -22, -14, -10], hide: [[-58, -50, -42, -34, -28], [-44, -36, -28, -20, -14], [-30, -22, -14, -8, -4]] }),
    k(18, LOW), k(10, { ...LOW, hip: [-7.4, 20.4], lean: -23, an: [-24.4, 16.6], af: [-14.2, 13.2], fn: [16, 1, -22], ch: [-40, -52, -68, -84, -90, -90], fx: sparkle(3), dust: [[-52, 2.6]] }),
    k(3, { hip: [0, 20], lean: 6, curl: 8, head: 'level', an: [-6, 13], bn: -1, af: [4, 14], bf: 1, farOver: 1, both: 1, fn: [15, 0, 0], ff: [-13, 0, 14], tw: -0.6, coil: 1, cl: 20, to: [-26, 4.2], bow: [0, 5] }),
    k(3, { hip: [4, 19.4], lean: 22, curl: 10, head: 'level', an: [9, 15.6], bn: 1, af: [17, 17], bf: 1, both: 1, fn: [15, 0, 0], ff: [-13, 0, 24], tw: 1.6, coil: 1, cl: 20, to: [27, 4.2], bow: [0, 4], air: dragged(-26), dust: [[-20, 3]] }),
    k(4, { hip: [4.6, 20], lean: 20, curl: 10, head: 'level', an: [14.6, 19], bn: 1, af: [21, 21], bf: 1, both: 1, fn: [15, 0, 0], ff: [-13, 0, 30], tw: 2.6, coil: 1, cl: 20, to: [38, 4.2], bow: [0, 4], air: dragged(-10), dust: [[-20, 2.6]] }),
    k(4, { turned: 1, box: [-6, -54, 24, 54], hip: [4.2, 19.4], lean: 18, curl: 0, an: [23, 17], af: [-14, 37], bf: -1, fn: [9.6, 0, 0], ff: [-20.4, 0, 14], tw: 0, coil: 1, cl: 20, to: [34, 5], bow: [-1, 3], air: dragged(-38, 3) }),
  ]) },
  // and it takes him round with it: his back to you, staggering after his own ball
  dragged: { go: { 0: 0.8, 1: 0.5 }, ev: { 1: 'thud' }, keys: spring([
    k(5, { hip: [4, 24], lean: 26, curl: 10, head: 'down', air: dragged(0, 0), an: [19, 27], bn: 1, af: [24, 27], bf: 1, both: 1, fn: [14, 5, -10], ff: [-14, 0, 40], tw: 1, coil: 1, cl: 20, to: [40, 9], bow: [1, 1] }),
    k(9, { hip: [8, 20], lean: 34, curl: 14, head: 'bow', an: [22, 16], bn: 1, af: [27, 17], bf: 1, both: 1, fn: [17, 0, 0], ff: [-10, 0, 34], tw: 0.6, coil: 1, cl: 20, to: [43, 4.2], bow: [0, 4], dust: [[52, 3]] }),
    k(13, { hip: [6, 21.4], lean: 28, curl: 18, head: 'bow', an: [21, 14.4], bn: 1, af: [15, 19], fh: 'fist', bf: 1, fn: [16, 0, 0], ff: [-10, 0, 14], tw: 0.4, coil: 1, cl: 20, to: [41, 4.2], bow: [0, 4] }),
    k(9, { hip: [0, 23.4], lean: 6, curl: 14, head: 'level', an: [12, 22], bn: 1, af: [17, 22], bf: 1, both: 1, fn: [13, 0, -4], ff: [-12, 0, 0], tw: -0.4, coil: 1, cl: 20, to: [32, 4.2], bow: [0, 4] }),
    k(8, { hip: [-3, 26.6], lean: -2, curl: 2, head: 'level', an: [4, 27], af: [13, 32], fn: [1, 3.4, -10], ff: [-13, 0, 0], ch: [20, 18, 14, 10, 8, 8] }),
  ]) },
  // the wheel: caught short between his fists, and the end of it spun upright before him
  raise: { keys: spring([
    k(3, { ...WHEEL, hip: [-5, 26], lean: -4, curl: 2, an: [3, 29.6], af: [22, 41], fn: [5, 2, -8], ff: [-15, 0, 0], wheel: 168, air: null }),
    k(3, { ...WHEEL, hip: [-5.6, 24.6], wheel: 112 }),
  ]) },
  spin: { loop: 1, keys: spring(Array.from({ length: 9 }, (_, j) => { const b = Math.sin((j * 4 * Math.PI) / 9); return k(3, { ...WHEEL, hip: [-6 + b * 0.3, 24 + b * 0.5], af: [26, 39 + b * 0.6], an: [2, 27.6 + b * 0.5], wheel: 52 - j * 80 }); }), true) },
  // spent: it has wrapped itself about his own gold, and he has to shake it off
  spent: { ev: { 0: 'clank', 2: 'rattle', 4: 'rattle', 6: 'clank' }, keys: spring([
    k(4, { hip: [-8, 25], lean: -10, curl: 4, head: 'shut', an: [7, 35], bn: 1, af: [18, 39], fh: 'open', fn: [0, 3, -14], ff: [-19, 0, 0], tw: -0.8, coil: 3, tang: 28 }),
    k(8, { ...FOLD, tang: -42 }),
    k(5, { ...FOLD, hip: [-6.6, 21.2], lean: 32, an: [17.4, 16.6], af: [19.6, 20.6], tang: 48 }),
    k(5, { ...FOLD, hip: [-7.6, 22.6], lean: 24, head: 'down', an: [15.6, 20], af: [17.6, 24], tang: -44 }),
    k(5, { ...FOLD, hip: [-6.6, 21.2], lean: 32, an: [17.4, 16.6], af: [19.6, 20.6], tang: 50 }),
    k(6, { ...FOLD, hip: [-7.6, 23], lean: 22, head: 'wince', an: [15, 21.4], af: [17, 25.6], tang: -36 }),
    k(5, { hip: [-6, 25], lean: 12, curl: 10, head: 'down', an: [10, 25], bn: 1, af: [15, 30], fn: [-6, 0, 0], ff: [-18, 0, 0], knot: CURL, coil: 1, cl: 18, ch: [30, 24, 14, 4, -4, -8] }),
    k(6, { hip: [-4.6, 27.8], lean: 1, curl: -2, head: 'level', an: [4, 27], fn: [-2, 2, -6], ff: [-15, 0, 0], settle: 0.5, ch: [4, 0, -4, -8, -10, -12] }),
  ]) },
  // struck: he gives, he folds, and the ball comes round a beat after him
  hurt: { keys: spring([
    k(3, HURT),
    k(5, { hip: [-9, 24.4], lean: 12, curl: 14, head: 'bowS', an: [3, 23], af: [9, 28], fh: 'claw', bf: 1, fn: [-1, 0, 0], ff: [-15, 0, 4], tw: 0.8 }),
    k(6, { hip: [-6.6, 26.6], lean: 5, curl: 4, head: 'down', an: [3, 25], af: [12, 31], fn: [-2, 0, 0], ff: [-14, 0, 0], tw: 0.4, settle: 0.5 }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-4, 20.6], lean: 16, curl: 10, head: 'down', an: [5, 24], af: [4, 20], bf: -1, fn: [2, 0, 0], ff: [-12, 0, 18], tw: 0.6 }),
    k(8, { hip: [-3, 32], lean: 4, curl: -3, head: 'up', an: [9, 38], af: [14, 50], fn: [4, 12, 2], ff: [-13, 3, 50], tw: -0.6 }),
    k(8, { hip: [-3, 32], lean: -4, curl: 4, head: 'down', an: [7, 41], af: [16, 46], fh: 'open', fn: [5, 6, -10], ff: [-10, 9, 14], tw: -0.4 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-4, 18.6], lean: 20, curl: 12, head: 'down', an: [5, 24], af: [14, 18], fh: 'open', fn: [3, 0, 0], ff: [-13, 0, 20], tw: 0.8, dust: [[-22, 3], [20, 3]] }),
    k(6, { hip: [-4, 25.4], lean: 7, curl: 2, head: 'level', an: [4, 26], af: [14, 32], fn: [-1, 0, 0], knot: CURL }),
  ]) },
  // a last look at the gallery, a hand to that chest, and over he goes on his back, all of him, with his hair spread out behind
  death: { ev: { 4: 'thud', 6: 'clank' }, keys: spring([
    k(4, HURT),
    k(7, { hip: [-8, 26.4], lean: -4, curl: 6, head: 'wince', an: [6, 28], af: [8, 38], fh: 'claw', bf: 1, fn: [0, 0, 0], ff: [-15, 0, 0], tw: 0.4 }),
    k(6, { hip: [-10, 24.4], lean: -18, curl: -8, head: 'back', an: [6, 38], af: [2, 41], fh: 'claw', bf: 1, fn: [1, 3, -24], ff: [-15, 0, 0], tw: -0.6, coil: 1, cl: 20 }),
    k(5, { hip: [-14, 16], lean: -50, curl: -4, head: 'shut', an: [-2, 30], af: [-4, 42], fh: 'open', bf: 1, fn: [2, 2, -30], ff: [-9, 0, 0], coil: 0, cl: 28, to: [9, 4.2], bow: [5, 4] }),
    k(4, { hip: [-17, 7.4], lean: -84, curl: 0, head: 'wink', hq: 3, lie: 1, an: [-20, 13], bn: 1, af: [-36, 17], fh: 'open', bf: 1, fn: [0, 4, -10], ff: [6, 6, -50], coil: 0, cl: 28, to: [10, 7], bow: [-4, 6], tails: SPREAD(10), dust: [[-58, 4], [-22, 4]] }),
    k(5, { hip: [-17, 7], lean: -87, curl: 0, head: 'wink', hq: 3, lie: 1, an: [-19, 9], bn: 1, af: [-40, 7], fh: 'open', bf: 1, fn: [0, 0, 0], ff: [8, 1, -78], coil: 0, cl: 28, to: [13, 4.2], bow: [-8, 12], tails: SPREAD(4) }),
    k(6, { hip: [-17, 6.4], lean: -88, curl: 0, head: 'wink', hq: 3, lie: 1, an: [-19, 7.6], bn: 1, af: [-41, 4.4], fh: 'open', bf: 1, fn: [0, 0, 0], ff: [9, 0, -84], coil: 0, cl: 28, to: [15, 4.2], bow: [-8, 14], tails: SPREAD(0) }),
    k(30, { hip: [-17, 6.4], lean: -88, curl: 0, head: 'wink', hq: 3, lie: 1, an: [-19, 7], bn: 1, af: [-41, 4], fh: 'open', bf: 1, fn: [0, 0, 0], ff: [9, 0, -85], coil: 0, cl: 28, to: [15.6, 4.2], bow: [-8, 14], tails: SPREAD(0) }),
  ]) },
};
export const TABLE = finishTable(clips, rig, IDLE, (g, p) => (p.th !== undefined ? g.fist : ballOf(g, p, (q) => q)));
TABLE.back.keys.forEach((c, i) => { c.p.tails = TABLE.walk.keys[[4, 3, 2, 1, 0, 7, 6, 5][i]].p.tails; });
export const bakeKind = () => ({ clips: bakeClips(K, paint, TABLE) });
