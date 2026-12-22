// The Seamstress (the Household), painted anew. The oldest of the servants: bent double by a lifetime over other
// people's hems, in a bottle-green gown with an ivory band sewn round its foot, a great loose pile of grey hair with a
// bone needle through the knot, and her one eye sewn shut long ago in red thread, by her own hand and beautifully. She
// goes by touch: her free hand feels the air before her while the great shears hang from the other. Her pincushion is
// strapped to that wrist; the pins she means to use next are in her mouth. Her tape is cloth the game hangs on her.
import { clip, joint, sculpt, smear, angOf, ikp, add, mix, dir, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_DEAD: D, FOES_BEASTS: B, ARMS, PHOBOS: PH, HERO } = PAL;
const GREEN = B.cube, SKIN = D.skin, HAIR = ARMS.ray, IVORY = ARMS.ivory, RED = PH.blood, STEEL = HERO.steel, IRON = HERO.iron, HIDE = PH.leather, BONE = D.bone;
const dk = (Rp, n = 1) => Rp.map((_, i) => Rp[Math.max(0, i - n)]);
const GREEN_F = dk(GREEN, 1), SKIN_F = dk(SKIN, 1), IVORY_F = dk(IVORY, 1), HIDE_F = dk(HIDE, 1);
const T = (v, j) => v[j];
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- her head, by hand, at each tilt it is seen at
const HP = { k: INK, 1: HAIR[0], 2: HAIR[1], 3: HAIR[2], 4: HAIR[3], 5: HAIR[4], a: SKIN[1], b: SKIN[2], c: SKIN[3], d: SKIN[4], e: SKIN[5], r: RED[3], R: RED[4], n: BONE[5], N: BONE[4], m: SKIN[0] };
const HEADS = {
  level: { g: grid(`
........123321.....
n.1221.12344432....
.n344212343444432..
13n4431234344443...
1344432123343332...
.1333212122bcddd...
..1221321abcreerd..
....123321bmmmmmm..
....1232abrddrddre.
....1232bcrdcdddeee
....1221bcrccddcdee
.....121bbrddcccddb
.....12.bccdbcddc.b
......1.bbccbcbmm..
........abcdcddcd..
.........abcdddcc..
..........abbccb...`, HP), piv: [9, 15], tilt: 0, mouth: [7, -2] },
  // drawn up, or thrown back; and crying out
  up: { g: grid(`
..........1221........
.......123344321......
n.122.1234344443......
.n34421234444433......
13n443212333332d......
134443212bcdreerm.....
.13332112bcdmmmddee...
..122132abmmrdrdeeee..
...11232abrrddcddcdee.
....1232acrcddccddc.b.
.....122bcrdcdbcdcc...
.....112bbrddbccbmm...
......11.bccdbcdcd....
.......1.bbcccdddd....
.........abbccdddc....
...........abbbcc.....`, HP), piv: [10, 14], tilt: 20, mouth: [7, -3] },
  cry: { g: grid(`
..........1221........
.......123344321......
n.122.1234344443......
.n34421234444433......
13n443212333332d......
134443212bcdreerm.....
.13332112bcdmmmddee...
..122132abmmrdrdeeee..
...11232abrrddcddcdee.
....1232acrcddccddc.b.
.....122bcrdcdbcdcc...
.....112bbrddbcmmmm...
......11.bccdbmkkd....
.......1.bbccbmkm.....
.........abbccdddd....
...........abbbcc.....`, HP), piv: [10, 14], tilt: 20, mouth: [7, -3] },
  // bent to her work
  down: { g: grid(`
..n.122..............
...n344212332........
..13n4431234432......
..134443123444432....
..134443213444443....
....1122122233333....
...123221bccdd32.....
...1232abcdreed2.....
..12321bmmdrerd......
..1232bcrdmmmrdd.....
...121bcrdcrdmmd.....
...12.bbcrcddrdee....
...1..bbcrddcddee....
......bbcdbcdcddee...
......abcdcbcddc.b...
.......bbccdbmmc.....
.......abcddddc......
........abcddcd......
..........abbb.......`, HP), piv: [7, 16], tilt: -20, mouth: [6, -1] },
  // going over backward, and on the back of her head on the floor
  fall: { g: grid(`
.......12232..........
......1344432..eee....
.....1344443dreeeeb...
....1344443demmreddb..
....1344432cemmdddddc.
....133332bcdrmmdcddb.
....12222abcdrdmmcdcm.
..1221122abcdccrdcdmm.
.13443221abrrcdccdccc.
134444322abcrdbcdddc..
n344443321bbcbccccdc..
.n443322321bbcccddb...
..n33211221.abbbcb....
...111..1222..........`, HP), piv: [16, 11], tilt: 52, mouth: [4, -4] },
  lie: { g: grid(`
.........eeb..........
........eeedb.........
...12.cdreddcmdc......
..1232dremddcdmcb.....
.12443demdddccbddc....
.13443demrdccccddb....
.13444cemddcddbcdb....
134443cdmrcddccccb....
1344432bmrrrrcccba....
13443221bbccbbbba.....
123321112abbbbba......
.1122233321...........
..13444443221.........
.n13444443321.........
n.1344433321..........
...12222211...........`, HP), piv: [16, 8], tilt: 90, mouth: [-2, -6] },
};
// one outline and no second dark line inside it: the darkest tones of her hair and skin give way at the edge of the head
for (const { g } of Object.values(HEADS)) { const q = Img.from(g), up = new Map([[HP[1], HP[2]], [HP.a, HP.b]]); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const z = q.get(x, y); if (up.has(z) && (!q.a(x - 1, y) || !q.a(x + 1, y) || !q.a(x, y - 1) || !q.a(x, y + 1))) g.px(x, y, up.get(z)); } }

// ---------------------------------------------------------------- the shears: from the pivot, two blades and two oval bows
// Pv: the pivot (world); ang: where the points look; so: how wide they stand (degrees). Leaves c.sTip, c.bow (the middles of the bows)
const BLADE = 20, BOW = 7.4;
const bowAt = (Pv, ang, so, s) => add(Pv, dir(ang + 180 + (s * Math.max(so, 14)) / 2), BOW);
function shears(L, c, Pv, ang, so) {
  const q = c.P(Pv), hs = Math.max(so, 14) / 2;
  for (const s of [1, -1]) {   // the under blade first
    const Jb = joint(q, ang - (s * so) / 2, 1), Rb = s < 0 ? STEEL : dk(STEEL), t = -s;
    const Jh = joint(q, ang + 180 + s * hs, 2), Rh = s < 0 ? STEEL : dk(STEEL);
    tube(L, [Jh.at(-1, 0), Jh.at(4.4, 0)], 2.2, Rh, 2);
    const ring = Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return Jh.at(BOW + Math.cos(a) * 3.4, Math.sin(a) * 2.5); }); tube(L, ring, 1.7, Rh, 2);
    sculpt(L, Jb.pts([[-2, -1.2], [0, -1.6 * 1], [2, t < 0 ? -2.4 : -0.6], [BLADE - 6, t < 0 ? -1.7 : -0.5], [BLADE, 0], [BLADE - 6, t < 0 ? 0.5 : 1.7], [2, t < 0 ? 0.6 : 2.4], [-2, 1.2]]), Rb, { bevel: 1, base: 0.74, contrast: 0.6 });
  }
  const p = q.map(R); L.rect(p[0] - 1, p[1] - 1, 2, 2, IRON[0]); L.px(p[0] - 1, p[1] - 1, STEEL[4]);
  c.sTip = add(Pv, dir(ang), BLADE); c.sPv = Pv;
}

// ---------------------------------------------------------------- her hands: a fist, and the one that feels its way
const fist = (L, J, Rp) => { sculpt(L, J.pts([[-2, -2.4], [1.4, -2.8], [4, -2.2], [4.4, 1.6], [2.4, 2.8], [-2, 2.2]]), Rp, { bevel: 1, base: 0.7, contrast: 0.4 }); for (const t of [-1.1, 0.9]) { const a = J.at(1.6, t).map(R), b = J.at(3.6, t).map(R); L.line(a[0], a[1], b[0], b[1], Rp[2]); } };
function feel(L, J, Rp, spread = 1) {
  sculpt(L, J.pts([[-1.6, -1.8], [1.6, -2.2], [3.2, -1.4], [3.2, 1.4], [1, 2], [-1.6, 1.6]]), Rp, { bevel: 1, base: 0.7, contrast: 0.5 });
  for (const [t, a, n] of [[-1.6, -20, 4.4], [0, -4, 5], [1.4, 14, 4]]) { const o = J.at(2.6, t), u = dir(J.a + a * spread * -1), e = add(o, u, n); L.line(R(o[0]), R(o[1]), R(e[0]), R(e[1]), Rp[t < 0 ? 4 : 3]); L.px(R(e[0]), R(e[1]), Rp[5]); }
  const th = J.at(0.4, -1.8), te = add(th, dir(J.a - 60), 2.6); L.line(R(th[0]), R(th[1]), R(te[0]), R(te[1]), Rp[3]);
}
// an arm: the great gathered sleeve above the elbow, a narrow one below, an ivory cuff
function arm(st, L, S, Tg, o) {
  const { P } = st, el = ikp(S, Tg, 9.6, 10, o.bend).mid, Ct = o.coat, J0 = joint(P(S), angOf(P(S), P(el)), 5);
  st.limb(L, el, mix(el, Tg, 0.8), 2.6, 2.1, Ct, { belly: 0.1, bevel: 1.6, base: 0.6, contrast: 0.6 });
  const m = sculpt(L, J0.pts([[-3.4, -2.6], [-1, -4.6], [3.4, -5], [7, -3.8], [10.4, -2.4], [10.6, 2.2], [7, 3.4], [3, 4.2], [-1.4, 3.6], [-3.6, 1.4]]), Ct, { bevel: 2.6, base: 0.6, contrast: 0.7 });
  for (const t of [-1.4, 1.2]) { const a = J0.at(5, t * 1.4).map(R), b = J0.at(9.4, t).map(R); if (m.a(a[0], a[1]) && m.a(b[0], b[1])) L.line(a[0], a[1], b[0], b[1], Ct[1]); }   // the gathers above the elbow
  const J = joint(P(Tg), angOf(P(el), P(Tg)), 5);
  L.poly(J.pts([[-4.4, -2.4], [-1.8, -2.6], [-1.8, 2.6], [-4.4, 2.4]]), (x, y) => { const [s] = J.st(x, y); return o.cuff[s < -3.2 ? 2 : 3]; });
  return J;
}

// ---------------------------------------------------------------- the gown: a tight bodice over the bent back, a bustle, three broad falls to the hem
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
function gown(L, c) {
  const { P, p, wT } = c, sw = p.swing || 0, wB = wT(0.6, -4.2), wF = wT(0, 4.8), fx = [p.feet[0], p.feet[2]], hy = p.hemY ?? -5;
  const kn = p.kneeF ?? 0, [B0, B1] = p.hem || [[Math.min(...fx, -3) - 6.4 - sw, hy + Math.abs(sw) * 0.2], [Math.max(...fx, 3) + 3.2 - sw * 0.6 + kn, hy]];
  const bu = p.bustle || [-5, 4.6], pf = p.puff || [1.4, 4], secs = p.secs || [[wB, wF], [add(wB, bu), add(wF, pf)], [mix(add(wB, [bu[0] - 1.4, bu[1]]), B0, 0.42), mix(add(wF, [pf[0] + 1 + kn * 0.6, pf[1]]), B1, 0.42)], [mix(add(wB, [bu[0] - 1, bu[1]]), B0, 0.74), mix(add(wF, [pf[0] + 0.6 + kn * 0.5, pf[1]]), B1, 0.74)], [B0, B1]];
  const n = secs.length - 1, V = (v, k) => { const y = Math.min(n - 1e-6, v * n), r = Math.floor(y), t = y - r, G = (i) => secs[Math.min(n, Math.max(0, i))][k]; return [0, 1].map((q) => cr(G(r - 1)[q], G(r)[q], G(r + 1)[q], G(r + 2)[q], t)); };
  const paint = (u, v) => {
    // three falls of cloth, each lit on its forward side; the channels between them deepen to the hem
    const e = [0, 0.3 + 0.04 * v, 0.64 + 0.03 * v, 1.001], i = u < e[1] ? 0 : u < e[2] ? 1 : 2, w = (u - e[i]) / (e[i + 1] - e[i]), base = [1, 2, 2][i], top = v < 0.12;
    let t = base + (w > 0.42 ? 1 : 0) + (i === 2 && w > 0.8 ? 1 : 0) - (w < 0.17 && v > 0.46 && i ? 1 : 0); if (top) t = Math.min(t, 2);
    if (v > 0.905) return IVORY[Math.max(1, Math.min(4, t + (v > 0.965 ? -1 : 0)))]; if (v > 0.885) return GREEN[0];
    return GREEN[Math.max(1, Math.min(4, t))];
  };
  const at = new Map();   // (each pixel takes the one tone of its middle, so that no fold breaks into dashes)
  for (let j = 0; j <= 150; j++) { const v = j / 150, a = V(v, 0), b = V(v, 1); for (let i = 0; i <= 90; i++) { const u = i / 90, q = P(add(mix(a, b, u), [0, 1.6 * 4 * u * (1 - u) * v])), x = Math.floor(q[0] + 0.5), y = Math.floor(q[1] + 0.5), k = x * 4096 + y, o = at.get(k); if (o) { o[2] += u; o[3] += v; o[4]++; } else at.set(k, [x, y, u, v, 1]); } }
  for (const [x, y, u, v, m] of at.values()) L.px(x, y, paint(u / m, v / m));
}
function bodice(L, c) {
  const { JT } = c, m = sculpt(L, JT.pts([[-1, -4.2], [3, -4.6], [7, -6.4], [12, -8], [16.4, -7], [19, -4], [19.6, -0.6], [18.4, 3], [14.6, 4.8], [9, 5.4], [4, 4.6], [-1, 4.8]]), GREEN, { bevel: 3, base: 0.5, contrast: 0.46 });
  const ln = (s0, t0, s1, t1, z) => { const a = JT.at(s0, t0).map(R), b = JT.at(s1, t1).map(R); L.line(a[0], a[1], b[0], b[1], z); };
  for (const s of [3, 6, 9, 12]) { const q = JT.at(s, 3.2).map(R); if (m.a(q[0], q[1])) L.rect(q[0], q[1], 1, 2, IVORY[3]); }
  ln(0.4, -4.4, 0.4, 4.8, IVORY[3]); ln(-0.8, -4.2, -0.8, 4.6, IVORY[1]);   // the band of her apron strings
}
// her collar: a fall of old lace over the bent neck and the head of the sleeve, scalloped, a hole worked in each scallop
function collar(L, c) {
  const { JT, p } = c, n = 5, A = [[20.6, -3.6], [22, -1], [21.2, 2.6]], at = (u, v) => { const t = u * 2, i = Math.min(1, Math.floor(t)), a = mix(A[i], A[i + 1], t - i), h = [16.6 - Math.sin((0.08 + u * 0.92) * Math.PI) * 7.4, -7.6 + u * 14.6 - Math.sin(u * Math.PI) * 1]; return JT.at(a[0] + (h[0] - a[0]) * v, a[1] + (h[1] - a[1]) * v); };
  for (let j = 0; j <= 40; j++) for (let i = 0; i <= 70; i++) {
    const u = i / 70, v = j / 40, w = (u * n) % 1, hem = 0.8 + 0.2 * Math.sin(w * Math.PI) ** 0.7; if (v > hem) continue;
    const q = at(u, v), z = v > 0.36 && (w < 0.12 || w > 0.93) ? 1 : v > 0.6 && v < 0.76 && Math.abs(w - 0.5) < 0.13 ? 1 : v < 0.22 ? 2 : u < 0.24 ? 2 : u > 0.5 && v > 0.4 ? 4 : 3; L.px(Math.floor(q[0] + 0.5), Math.floor(q[1] + 0.5), IVORY[z]);
  }
}
function shoe(L, q, up, Rp, turn = 0) {
  const c = Math.cos((turn * Math.PI) / 180), s = Math.sin((turn * Math.PI) / 180), V = (x, y) => [q[0] + x * c + y * s, q[1] - x * s + y * c];
  sculpt(L, [V(-2.6, -3), V(1.8, -3), V(3, 0.2 - up * 0.2), V(6, 1.6), V(6.4, 4), V(-2.8, 4)], Rp, { bevel: 1.4, base: 0.56, contrast: 0.7 }); const g = V(1.6, -1).map(R); L.px(g[0], g[1], Rp[5]);
}
function leg(st, L, h, fx, up, Rp, turn) {
  const A = [fx, -4 - up], q = st.P(A); if (!turn) st.limb(L, add(A, [-0.6, -6]), add(A, [0, -1]), 2.2, 2, dk(Rp), { bevel: 1.4, base: 0.4 }); shoe(L, q, up, Rp, turn);
}
// the cushion on her wrist: a fat red dome strapped on (its three pins go in after the outline)
function cushion(L, J, side, c) { const a = J.at(-5.4, side * 2.6).map(R); L.ellipse(a[0], a[1], 3.6, 3.1, (x, y) => (x + y * 1.4 < a[0] + a[1] * 1.4 - 3.4 && y < a[1] ? RED[3] : y >= a[1] + 2 ? RED[1] : x >= a[0] && y < a[1] ? RED[4] : y > a[1] ? RED[2] : RED[3])); L.px(a[0] + 1, a[1] - 2, RED[5]); c.cush = [a[0], a[1]]; }

function figure(st, f, p) {
  const { P } = st, W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], JT = joint(P(p.hip), 180 - p.lean, 2), wT = (s, t) => W(JT.at(s, t)), h = HEADS[p.hd], tw = p.turn || 0;
  const SN = wT(14.6, -2 + tw), SF = wT(15, 2 - tw), N = p.headAt || add(wT(19, 3), p.nod || [0, 0]), c = { st, f, p, P, W, JT, wT, SN, SF, N };
  // the pivot of the shears: from her fist, or (both hands to them) the fists from the pivot
  let TN, TF; if (p.piv) { TN = bowAt(p.piv, p.sa, p.so, -1); TF = bowAt(p.piv, p.sa, p.so, 1); } else { TN = add(SN, p.near); TF = add(SF, p.far); }
  if (p.farW) TF = p.farW; c.TN = TN; c.TF = TF; const Pv = p.piv || (p.sa === undefined ? null : add(TN, dir(p.sa), BOW - 1));
  st.part((L) => { c.JF = arm(st, L, SF, TF, { coat: GREEN_F, cuff: IVORY_F, bend: p.bendF ?? 1 }); if (p.piv) fist(L, c.JF, SKIN_F); else if (p.farHand) p.farHand(L, c.JF, c); else feel(L, c.JF, SKIN_F, p.spread); });
  st.part((L) => leg(st, L, add(p.hip, [1.4, 0.6]), p.feet[2], p.feet[3], HIDE_F, p.turnF)); st.part((L) => leg(st, L, add(p.hip, [-0.6, 0.6]), p.feet[0], p.feet[1], HIDE, p.turnN), { sep: HIDE[0] });
  st.part((L) => { gown(L, c); bodice(L, c); }, { sep: GREEN[0] });
  c.mouth = add(N, h.mouth);
  st.part((L) => { if (Pv) shears(L, c, Pv, p.sa, p.so || 0); c.JN = arm(st, L, SN, TN, { coat: GREEN, cuff: IVORY, bend: p.bendN ?? 1 }); fist(L, c.JN, SKIN); cushion(L, c.JN, p.cush ?? -1, c); }, { sep: GREEN[0] });
  st.part((L) => collar(L, c), { sep: GREEN[0] });
  st.part((L) => st.stamp(L, h.g, h.piv, N), { sep: INK });
  return c;
}
// the pins: steel, each with its own head, laid in after the outline so that they stay separate pins: three in her
// mouth, three standing in the cushion
const PINS = [[-12, RED[4], -0.6], [18, IVORY[4], 0], [48, RED[4], 0.6]];
function pins(F, c) {
  const im = F.img; if (!c.p.noPins) { const m = c.P(c.mouth), a0 = 90 + HEADS[c.p.hd].tilt + (c.p.pinUp || 0); for (const [a, z, k] of PINS) { const u = dir(a0 - a), m1 = add(m, dir(a0 - 90), k), o = add(m1, u, 1.6), e = add(m1, u, 5); const q = add(m1, u, 6.4).map((t) => Math.floor(t)), t = new Img(im.w, im.h); t.line(R(o[0]), R(o[1]), R(e[0]), R(e[1]), STEEL[3]); t.rect(q[0], q[1], 2, 2, z); for (let y = q[1] - 12; y < q[1] + 14; y++) for (let x = q[0] - 12; x < q[0] + 14; x++) if (t.a(x, y) && (!im.a(x, y) || im.get(x, y) === INK)) im.px(x, y, t.get(x, y)); } }   // (behind whatever passes before her face)
  if (c.fanJ) for (const [k, z] of [[-1, RED[4]], [0, IVORY[4]], [1, RED[4]]]) { const J = c.fanJ, o = J.at(3, k * 1.2), u = dir(J.a - k * 24 * c.p.fan), e = add(o, u, 6), q = add(o, u, 7).map(R); im.line(R(o[0]), R(o[1]), R(e[0]), R(e[1]), STEEL[4]); im.rect(q[0], q[1], 2, 2, z); }
  if (c.spoolP) { const [x, y] = c.spoolP, m = c.P(c.mouth); let o = null; for (let i = 0; i <= 8; i++) { const t = i / 8, q = [R(x - 2 + (m[0] - x + 2) * t), R(y - 2 + (m[1] - y + 2) * t + Math.sin(t * Math.PI) * 3)]; if (o) im.line(o[0], o[1], q[0], q[1], i > 5 ? RED[3] : RED[4]); o = q; } }   // the thread, slack, from the spool to her teeth
  if (c.cush && (c.p.cush ?? -1) < 0) for (const [x, h, z] of [[-2, 3, IVORY[4]], [0, 5, STEEL[4]], [2, 4, IVORY[4]]]) { im.line(c.cush[0] + x, c.cush[1] - 3, c.cush[0] + x, c.cush[1] - 2 - h, STEEL[3]); im.px(c.cush[0] + x, c.cush[1] - 2 - h, z); }
}

// ---------------------------------------------------------------- her moves
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 2;
const walkFeet = (j, near = 2, far = -3) => { const q = (j + 4) % 8; return [near + STRIDE * STEP[j], LIFT[j], far + STRIDE * STEP[q], LIFT[q]]; };
const D_ = { snip: [3, 4, 4, 10, 6, 2, 3, 5, 7, 5, 3], pins: [3, 3, 4, 4, 4, 3, 4, 4, 6, 6], bobbin: [4, 4, 5, 6, 6, 3, 4, 4, 7, 6], hurt: [3, 6, 6], death: [4, 4, 4, 4, 4, 3, 4, 5, 6, 13] };
const base = () => ({ hip: [-3, -26], lean: 34, near: [9, 15], sa: 40, so: 8, far: [15, 6], bendF: 1, bendN: 1, feet: [3, 0, -4, 0], hd: 'level', nod: [0, 0], swing: 0, turn: 0 });
function poseOf(name, j) {
  const p = base(), k = (v) => T(v, j);
  if (name === 'idle') {   // she listens, her head going from side to side, her fingers never still; the shears try the air once
    const b = k([0, 0, 1, 1, 1, 0, 0, 0]); p.hip = [-3, -26 + b]; p.lean = k([34, 33, 35, 37, 37, 36, 35, 34]); p.so = k([8, 8, 8, 30, 38, 0, 6, 8]); p.sa = k([40, 41, 42, 45, 46, 42, 40, 39]); p.near = k([[9, 15], [9, 15], [9, 14], [10, 13], [10, 13], [9, 14], [9, 15], [9, 15]]);
    p.far = k([[15, 6], [16, 4], [16, 3], [15, 3], [14, 5], [14, 7], [15, 8], [15, 7]]); p.spread = k([1, 1.3, 1.5, 1, 0.5, 0.5, 1, 1.2]); p.hd = k(['level', 'level', 'level', 'down', 'down', 'level', 'level', 'level']); p.nod = k([[0, 0], [0, 0], [0, 0], [1, 1], [1, 1], [1, 0], [0, 0], [0, 0]]);
  } else if (name === 'walk') {   // a shuffle with a hitch in it, her hand going over the air before her
    const b = k([1, 1, 0, 0, 1, 1, 0, 0]), tw = k([-1.4, -0.8, 0, 0.8, 1.4, 0.8, 0, -0.8]); p.hip = [-3 + k([0, 0, 1, 0, 0, 0, 1, 0]), -26 + b]; p.lean = 36 + k([3, 1, -1, 0, 3, 1, -1, 0]); p.feet = walkFeet(j); p.turn = tw; p.near = [9 + tw * 1.6, 15 - Math.abs(tw) * 0.4]; p.sa = 40 + k([-8, -3, 4, 9, 8, 3, -4, -9]); p.so = k([8, 8, 14, 8, 8, 8, 14, 8]);
    p.far = [15 - tw, 4 + k([0, 1, 2, 3, 3, 2, 1, 0])]; p.spread = k([1, 1.4, 1.4, 1, 0.6, 0.6, 1, 1]); p.hd = k(['down', 'level', 'level', 'level', 'down', 'level', 'level', 'level']); p.nod = k([[1, 1], [1, 0], [0, 0], [0, 0], [1, 1], [1, 0], [0, 0], [0, 0]]);
  } else if (name === 'back') {   // she gives ground: her back straightens, the shears come up open between them, her feet go back under her
    const i = (8 - j) % 8, b = k([1, 1, 0, 0, 1, 1, 0, 0]), tw = k([1, 0.6, 0, -0.6, -1, -0.6, 0, 0.6]); p.hip = [-4, -26 + b]; p.lean = 20 + k([-2, 0, 2, 0, -2, 0, 2, 0]); p.feet = walkFeet(i); p.turn = tw; p.near = [11 + tw, 12]; p.sa = 74 + k([0, 4, 6, 3, 0, -3, -4, -2]); p.so = k([24, 30, 36, 30, 24, 30, 36, 30]); p.far = [17 + tw * 0.5, 5]; p.spread = 1.4; p.hd = k(['up', 'level', 'level', 'level', 'up', 'level', 'level', 'level']); p.nod = [-1, 0];
  } else if (name === 'snip') {   // both hands to the shears: she draws herself up to a height nobody knew she had, the blades wide over her (held), and shuts them on him
    p.piv = k([[14, -32], [18, -44], [18, -54], [17, -56], [16, -57], [19, -45], [18, -34], [17, -33], [17, -33], [17, -31], 0]) || undefined; p.sa = k([64, 104, 138, 146, 150, 104, 91, 86, 88, 66, 42]); p.so = k([18, 44, 62, 70, 74, 62, 0, 0, 4, 10, 8]); p.turn = k([0, 1, 3, 3, 3, 1, 0, 0, 0, 0, 0]); p.cush = j >= 1 && j <= 8 ? 1 : -1; p.pinUp = j >= 5 && j <= 8 ? 46 : 0;
    p.lean = k([28, 12, -4, -7, -8, 20, 32, 34, 34, 34, 34]); p.hip = k([[-3, -26], [-3, -28], [-4, -29], [-4, -29], [-5, -29], [-3, -26], [-3, -23], [-3, -23], [-3, -24], [-3, -26], [-3, -26]]); p.feet = k([[3, 0, -4, 0], [4, 0, -5, 0], [4, 0, -6, 0], [4, 0, -6, 0], [4, 0, -6, 0], [6, 1, -7, 0], [8, 0, -7, 0], [8, 0, -7, 0], [7, 0, -6, 0], [5, 1, -5, 0], [3, 0, -4, 0]]);
    p.hd = k(['level', 'up', 'up', 'up', 'up', 'level', 'down', 'down', 'down', 'level', 'level']); p.nod = k([[0, 0], [-1, 0], [-1, 0], [-1, 0], [-2, 0], [1, 0], [1, 1], [1, 0], [1, 0], [0, 0], [0, 0]]); if (!p.piv) p.near = [9, 15];
  } else if (name === 'pins') {   // three pins off the cushion, her whole body wound back and down round them (held), and flicked
    p.farW = k([[23, -31], [23, -35], [-14, -30], [-21, -27], [-22, -26], [31, -38], [30, -34], [23, -27], [17, -24], [24, -34]]); p.noPins = j >= 2 && j <= 8; p.fan = j >= 2 && j <= 4 ? k([0, 0, 1, 1.2, 1.2]) : 0; p.turn = k([0, 0, 3, 5, 5, -2, -2, -1, 0, 0]); p.near = k([[11, 11], [11, 11], [15, 8], [16, 6], [17, 5], [1, 16], [2, 16], [5, 16], [8, 15], [9, 15]]); p.sa = k([44, 46, 60, 70, 74, 24, 26, 30, 36, 40]); p.so = k([8, 8, 14, 20, 22, 6, 6, 8, 8, 8]);
    p.lean = k([34, 36, 26, 22, 20, 44, 42, 38, 35, 34]); p.hip = k([[-3, -26], [-3, -25], [-4, -23], [-5, -21], [-5, -21], [0, -25], [0, -25], [-1, -26], [-3, -26], [-3, -26]]); p.feet = k([[3, 0, -4, 0], [3, 0, -4, 0], [6, 0, -7, 0], [7, 0, -8, 0], [7, 0, -8, 0], [9, 0, -7, 1], [9, 0, -7, 0], [7, 0, -6, 0], [4, 1, -4, 0], [3, 0, -4, 0]]);
    p.hd = k(['down', 'down', 'level', 'level', 'level', 'down', 'down', 'level', 'level', 'level']); p.bendF = j >= 2 && j <= 4 ? -1 : 1; p.spread = 1.6; if (j === 5) p.flick = 1;
  } else if (name === 'bobbin') {   // down on one knee, a spool of red thread held out low in her fingers, its end running back to her (held), and bowled along the floor
    p.hip = k([[-3, -23], [-3, -18], [-3, -15], [-3, -14], [-4, -14], [1, -14], [2, -14], [1, -16], [-1, -21], [-3, -26]]); p.lean = k([36, 38, 38, 36, 34, 54, 56, 48, 38, 34]); p.feet = k([[5, 0, -6, 0], [8, 0, -9, 0], [9, 0, -11, 0], [9, 0, -11, 0], [9, 0, -11, 0], [10, 0, -11, 0], [10, 0, -11, 0], [9, 0, -10, 0], [6, 0, -6, 0], [3, 0, -4, 0]]); p.turnF = k([0, 20, 40, 40, 40, 44, 44, 36, 10, 0]);
    p.farW = k([[12, -26], [18, -18], [22, -15], [23, -15], [22, -16], [27, -6], [27, -8], [24, -12], [17, -22], [24, -34]]); p.spool = j >= 1 && j <= 4 ? 1 : 0; p.puff = k([0, [7, 3], [9, 2], [9, 2], [9, 2], [8, 2], [8, 2], [7, 3], [4, 4], 0]) || undefined; p.noPins = j >= 1 && j <= 8; p.spread = 1.5; p.near = k([[6, 15], [0, 14], [-6, 11], [-7, 10], [-7, 10], [-10, 6], [-9, 7], [-5, 11], [4, 14], [9, 15]]); p.sa = k([20, -20, -48, -54, -56, -76, -72, -50, 10, 40]); p.bendN = k([1, -1, -1, -1, -1, -1, -1, -1, 1, 1]);
    p.hd = k(['level', 'down', 'down', 'level', 'level', 'down', 'down', 'down', 'level', 'level']); p.nod = k([[0, 0], [1, 0], [1, 0], [1, 0], [0, 0], [2, 1], [2, 1], [1, 0], [0, 0], [0, 0]]);
  } else if (name === 'hurt') { p.hip = k([[-5, -27], [-7, -26], [-5, -26]]); p.lean = k([4, -16, 12]); p.near = k([[15, 5], [18, -1], [12, 10]]); p.sa = k([76, 104, 62]); p.so = k([30, 56, 20]); p.cush = j === 1 ? 1 : -1; p.far = k([[-10, 8], [-13, 2], [14, 5]]); p.feet = k([[6, 3, -5, 0], [10, 6, -7, 0], [4, 0, -6, 0]]); p.hem = j === 1 ? [[-12, -4], [8, -9]] : j ? undefined : [[-10, -4.6], [7, -7]]; p.hd = k(['cry', 'cry', 'level']); p.nod = k([[-1, 0], [-2, 0], [-1, 0]]); p.noPins = 1; p.spread = 1.8; }
  else if (name === 'death') {   // her knees go: down into her own skirts, which take the air and settle, and back, the shears still open in her hand
    p.hip = k([[-5, -27], [-7, -24], [-9, -18], [-10, -12], [-11, -8], [-12, -6.6], [-13, -6], [-13, -7], [-13, -6], [-13, -6]]); p.lean = k([2, -12, -20, -30, -48, -70, -90, -88, -90, -90]);
    p.feet = k([[3, 2, -5, 0], [3, 0, -4, 0], [4, 0, -2, 0], [7, 0, 2, 0], [9, 1, 5, 0], [10, 3, 7, 2], [11, 1, 8, 0], [11, 1, 8, 0], [11, 0, 8, 0], [11, 0, 8, 0]]); p.turnN = k([0, 0, 0, 14, 44, 70, 80, 80, 84, 84]); p.turnF = k([0, 0, 0, 0, 30, 60, 74, 74, 78, 78]);
    p.hem = k([0, 0, [[-15, -1], [10, -1]], [[-13, -0.6], [13, -2]], [[-4, -0.6], [14, -7]], [[3, -0.6], [13, -12]], [[9, -0.6], [12, -13]], [[10, -0.6], [12, -11]], [[10, -0.6], [12, -9]], [[10, -0.6], [12, -9]]]) || undefined; p.bustle = k([[-5, 4.6], [-5, 5], [-4, 6], [-2, 5], [2, 2], [4, 0.6], [5, 0], [5, 0], [5, 0], [5, 0]]); p.puff = k([[1.4, 4], [2, 4], [4, 4], [7, 1], [8, -4], [6, -6], [5, -4], [5, -3], [5, -2], [5, -2]]);
    p.near = k([[16, 3], [18, -2], [19, -3], [18, -4], [15, -5], [13, -7], [13, -5], [12, -3], [11, -2], [11, -2]]); p.sa = k([86, 112, 130, 142, 146, 150, 140, 118, 102, 102]); p.so = k([30, 60, 74, 72, 66, 60, 50, 40, 34, 34]); p.cush = j < 5 ? 1 : -1; p.far = k([[-6, 4], [-12, 0], [-13, 2], [-11, 6], [-9, 7], [-3, 9], [10, 4], [10, 4], [10, 5], [10, 5]]); p.hd = k(['cry', 'cry', 'cry', 'fall', 'fall', 'fall', 'lie', 'lie', 'lie', 'lie']); p.noPins = 1; p.spread = 1.4;
    if (j >= 6) p.headAt = [-34, k([0, 0, 0, 0, 0, 0, -8, -9, -8, -8])];
  } else if (name === 'jump') { p.hip = k([[-3, -21], [-3, -29], [-3, -28]]); p.lean = k([42, 22, 26]); p.feet = k([[3, 0, -4, 0], [2, 4, -3, 2], [5, 2, -4, 5]]); p.far = k([[14, 8], [18, 5], [18, 2]]); p.near = k([[9, 13], [10, 13], [11, 8]]); p.sa = k([50, 24, 60]); p.hd = k(['down', 'level', 'level']); p.hemY = k([-4, -8, -8]); }
  else if (name === 'land') { p.hip = k([[-3, -20], [-3, -24]]); p.lean = k([46, 38]); p.feet = [5, 0, -6, 0]; p.far = k([[15, 10], [15, 7]]); p.near = k([[10, 11], [9, 14]]); p.sa = k([56, 44]); p.hd = k(['down', 'level']); p.hemY = k([-3, -5]); }
  return p;
}
// every key of a clip at once: the skirts lag the hips (a spring run tick by tick between the keys)
function played(name, n, dur, loop) {
  const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), x = (p) => p.hip[0] + (p.lean - 34) * 0.06, rest = x(poseOf('idle', 0)), mid = name === 'walk' ? 1.4 : name === 'back' ? -1.4 : 0, lag = []; let a = mid, v = 0;
  for (let r = loop ? 4 : 1; r > 0; r--) for (let j = 0; j < n; j++) { const d = Array.isArray(dur) ? dur[j] : dur; v += (x(ps[j]) - (j ? x(ps[j - 1]) : loop ? x(ps[n - 1]) : rest)) * 0.5; for (let t = 0; t < d; t++) { v += -(a - mid) * 0.05; v *= 0.84; a += v * 0.5; if (t === d >> 1) lag[j] = Math.max(-5, Math.min(5, a * 1.5)); } }
  ps.forEach((p, j) => { p.swing = lag[j]; }); return ps;
}
// what the free hand holds: pins fanned from its fingers, or the spool with its thread running back to her
function spoolAt(L, x, y, v) { L.rect(x - 3, y - 4, 7, 2, HIDE[4]); L.rect(x - 3, y + 3, 7, 2, HIDE[3]); L.hline(x - 3, x + 3, y - 4, HIDE[5]); L.rect(x - 2, y - 2, 5, 5, RED[3]); L.vline(x + 1, y - 2, y + 2, RED[4]); L.vline(x - 2, y - 2, y + 2, RED[2]); for (let k = 0; k < 2; k++) L.hline(x - 2, x + 2, y - 2 + ((v + k * 2) % 4), RED[2]); }
const farHolds = (p) => (p.fan ? (L, J, c) => { fist(L, J, SKIN_F); c.fanJ = J; } : p.spool ? (L, J, c) => { const q = J.at(5, 0).map(R); c.spoolP = q; spoolAt(L, q[0], q[1], c.f.j); fist(L, J, SKIN_F); } : null);
const about = (c, r, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => add(c, dir(a0 + ((a1 - a0) * i) / n), r));
const muzzle = (f, c) => (f.name === 'pins' && f.j >= 5 ? [35, -40] : f.name === 'pins' && c.fanJ ? c.W(c.fanJ.at(7, 0)) : f.name === 'bobbin' ? (f.j >= 5 ? [27, -5] : [24, -15]) : c.sTip || add(c.N, [8, -6]));
// a streak: a thin tapering line of steel, open and separate, faint at its tail and two px thick only at its head
function streak(im, pts, Rp) {   // (laid in after the outline, on the air alone: never over her)
  const n = pts.length - 1, free = new Map(), put = (x, y, z) => { const k = x * 4096 + y; if (!free.has(k)) free.set(k, !im.a(x, y) || im.get(x, y) === INK); if (free.get(k)) im.px(x, y, z); };
  pts.forEach((p, i) => { const t = i / n, [x, y] = p.map(R), z = Rp[t < 0.3 ? 1 : t < 0.66 ? 2 : 3]; put(x, y, z); if (t > 0.5) { const [a, b] = pts[Math.max(0, i - 1)], flat = Math.abs(p[0] - a) > Math.abs(p[1] - b); put(x - (flat ? 0 : 1), y + (flat ? 1 : 0), Rp[2]); } });
}
function paint(st, f, p, ps) {
  p.farHand = farHolds(p); const c = figure(st, f, p), { P } = st, after = [], S4 = [STEEL[1], STEEL[2], STEEL[3], STEEL[4]];
  if (f.live) {
        after.push((L) => { for (const e of [1, -1]) streak(L, about(p.piv, 20.5, 90 + e * 42, 90 + e * 11, 16).map(P), S4); });   // the points close, from above and from below, and do not meet
    st.hit(add(c.sPv, dir(p.sa), -4), add(c.sTip, dir(p.sa), -4), 5);
  }
  if (f.name === 'snip' && f.j === 5) {   // the blades on their way over: three thin streaks behind the upper one, each shorter than the last
    const q = ps[4], at = (t, r) => { const a = q.sa + q.so / 2 + (p.sa + p.so / 2 - q.sa - q.so / 2) * t; return P(add(mix(q.piv, p.piv, t), dir(a), r)); };
    after.push((L) => { for (const [r, t0, t1] of [[20, 0.06, 0.86], [15, 0.3, 0.8], [10.5, 0.46, 0.78]]) streak(L, Array.from({ length: 25 }, (_, i) => at(t0 + ((t1 - t0) * i) / 24, r)), S4); });
  }
  if (p.flick) after.push((L) => { for (const [a, b, d] of [[[17, -23], [28, -27], [34, -39]], [[24, -19], [34, -24], [39, -37]]]) streak(L, Array.from({ length: 17 }, (_, i) => { const t = i / 16; return P(mix(mix(a, b, t), mix(b, d, t), t)); }), S4); });   // the pins' own, thin and steel
  st.aim(muzzle(f, c));
  const d = st.done({ anch: { tape: add(c.wT(17, 6), [0, 1]), chat: c.wT(-1, 4.8) }, keep: (x) => x === RED[3] || x === RED[4] });
  for (const g of after) g(d.F.img); pins(d.F, c); return d;
}
// a pin, drawn as it lies at each of sixteen angles: a steel shank and a red head
function pinShot(i) {
  const im = new Img(19, 19), a = (i / 16) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], at = (s) => [Math.floor(9.5 + u[0] * s), Math.floor(9.5 + u[1] * s)];
  im.line(...at(-5), ...at(7), STEEL[3]); im.line(...at(3), ...at(7), STEEL[4]); const h = at(-6); im.rect(h[0] - 1, h[1] - 1, 3, 3, RED[4]); im.px(h[0], h[1] - 1, RED[5]); im.px(h[0] + 1, h[1] + 1, RED[2]); im.px(h[0] - 1, h[1] + 1, RED[2]);
  im.outline(INK); return { img: im, ox: 9, oy: 9 };
}
// the spool, rolling: red thread on a turned bobbin, end on to us, its end trailing on the floor behind it
function spoolShot(v) {
  const im = new Img(22, 13), cx = 14, cy = 6; im.ellipse(cx + 0.5, cy + 0.5, 5, 5, HIDE[4]); im.ellipse(cx + 0.5, cy + 0.5, 4, 4, RED[3]); const a = (v / 4) * Math.PI; for (const s of [0, Math.PI]) { const q = [cx + Math.cos(a + s) * 2.6, cy + Math.sin(a + s) * 2.6].map(R); im.rect(q[0], q[1], 2, 2, RED[4]); } im.rect(cx - 1, cy - 1, 3, 3, HIDE[1]); im.px(cx + 1, cy - 4, HIDE[5]); im.px(cx + 2, cy - 4, HIDE[5]);
  const w = [0, 1, 0, -1][v]; im.line(cx - 4, cy + 4, 6, 10 + (w > 0 ? 0 : 1), RED[4]); im.line(6, 10 + (w > 0 ? 0 : 1), 2, 10 - (w < 0 ? 1 : 0), RED[3]);
  im.outline(INK); return { img: im, ox: 14, oy: 7 };
}
export function bakeKind() {
  const make = (name, n, dur, o = {}) => { const ps = played(name, n, dur, o.loop); return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o); };
  return {
    clips: {
      idle: make('idle', 8, 7, { loop: true }),
      walk: make('walk', 8, 6, { loop: true }),
      back: make('back', 8, 4, { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      snip: make('snip', 11, D_.snip, { live: [6], ev: { 6: 'snip' } }),
      pins: make('pins', 10, D_.pins, { ev: { 5: 'pins' } }),
      bobbin: make('bobbin', 10, D_.bobbin, { ev: { 5: 'bobbin' } }),
      hurt: make('hurt', 3, D_.hurt),
      death: make('death', 10, D_.death),
    },
    shots: { pin: Array.from({ length: 16 }, (_, i) => pinShot(i)), spool: [0, 1, 2, 3].map(spoolShot) },
  };
}
