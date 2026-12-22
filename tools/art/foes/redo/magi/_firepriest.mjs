// The Fire Adept's figure: the tall still priest of the old atlas, drawn again. A pointed hood of beaten copper worn over a
// cloth cowl, gold round the face's opening, only the light on the eyes and the nose inside it; a long dark-brown cape to the
// calves lined with wine; a red-orange robe split down the front over a bright red stole; coppery hands with fingers that
// close about the fire. He is no knight: the hood is the only metal on him.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key; IDLE, POSES the keys painted so far
// Built on the robbers' body (../rogues/_men.mjs). The engine's light is upper front; his own fire lights what faces it
// (firelit), in whole steps of each stuff's ramp.
import { lay, face, bodyOf, frameAt, shape, tube, leg, legOf, armTo, finish, stamp, mk, key, at, down, add, sub, dir, len, clamp, lerp, R, Img, INK, PAL, GOLD } from '../rogues/_men.mjs';
const { PHOBOS: PH, HERO, ENV, ARMS } = PAL;
export const K = { w: 8, h: 54 }, B = { TH: 15, SH: 13.4, UA: 9.8, FA: 9.6 };
export const FIRE = ENV.flame, COP = ARMS.copper, ROBE = PH.ember, CAPE = PH.leather, WINE = PH.blood, STOLE = PH.blood, GILT = HERO.gold, COAL = PH.char;
const HP = { k: INK, ...key({ abcde: [COP, 0] }), ...key({ qQRYW: [GILT, 0] }), 0: PH.black[0], 1: PH.black[1], n: COP[2], N: COP[3], E: FIRE[4], f: FIRE[3] };
// the hood: a cone beaten in two broad facets with a ridge between, a gold point; the gold rim stands proud of the opening;
// the dark in it, two lights for eyes, the light on the nose
export const HEAD = {
  level: mk(`
    .........Y.......
    ........RY.......
    ........QR.......
    .......bcde......
    ......abcdde.....
    .....aabcdde.....
    .....abbcddde....
    ....aabbccdde....
    ....abbbccddde...
    ...aabbbccdddRY..
    ...abbbbcdRRYYYWY
    ..aabbbcRRYk0000k
    ..abbbcRYk000000.
    ..abbbcRY00EE0EE.
    ..abbbcRY0000N0..
    ..aabbcRY000nNf..
    ..aabbcRY0000n0..
    ...abbcQRk00000..
    ...aabbcRR000k...
    ....aabbcQRRRR...
    .....aabbcQQR....`, HP, [8, 19]),
};
// ---- hands: coppery, four fingers and a thumb; a cup from beside, a palm set over a thing, a fist
const GR = { k: INK, 1: COP[0], 2: COP[1], 3: COP[2], 4: COP[3], 5: COP[4] };
const HAND = {
  cup: mk(`
    ......45
    .4..4345
    344.3454
    23443443
    .233443.
    ..1223..`, GR, [2, 3]),
  under: mk(`
    ........4
    .......45
    34....345
    234443454
    .2334344.
    ..12233..`, GR, [2, 3]),
  over: mk(`
    ..344...
    .234454.
    23443454
    2343.345
    .24..34.
    .3...3..`, GR, [2, 2]),
  fist: mk(`
    .344.
    34454
    23434
    12343
    .122.`, GR, [2, 2]),
};
const LEG = { cloth: ROBE, ci: 1, thigh: [[0, 3.6, 3.6], [1, 3, 3]], calf: [[0, 3, 3], [1, 2.4, 2.4]], boot: CAPE, bi: 3, top: 0.3, shaft: [[0, 3, 2.8], [1, 2.6, 2.5]], cuff: 2, cuffW: 0.4 };
export const IDLE = { hip: [0, 31], lean: 0, curl: 3, head: 'level', an: [12.4, 32.6], nh: 'cup', af: [8.4, 31], fh: 'fist', fn: [5.2, 0, 0], ff: [-3.6, 0, 0], sw: 0, open: 0, fire: 1 };
export const POSES = { IDLE, TELL: { hip: [-1.6, 29.6], lean: -5, curl: 9, hx: -0.4, an: [9.6, 31.4], nh: 'under', af: [15.4, 46], fh: 'over', bf: 1, fn: [7.6, 0, 0], ff: [-6.4, 0, 0], sw: -3.4, open: 1, orb: 7.4 } };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.8, 12.6), SF = m(5, 13), H = hip;
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), nk = m(1 + (p.hx || 0), 15.4 + (p.hy || 0));
  const top = m(0, 13), sway = (d) => (p.sw || 0) * Math.pow(Math.max(0, d) / 36, 1.3);
  return { m, hip, SN, SF, aN, aF, nk, lN: legOf(P, hip, 0.8, p.fn, B), lF: legOf(P, hip, -0.8, p.ff, B),
    sk: (x, y) => [H[0] + x + sway(-y) * 0.6, H[1] - y],                    // the robe's skirts, plumb from the belt
    cp: (x, y) => [top[0] + x + sway(y), top[1] + y] };                     // the cape's own space: x forward, y DOWN from the shoulders
}
// ---- fire: one mass, hard-edged; its heart low and forward, its tongues leaning with the draught
export function flameAt(L, q, h, w, bend = 0, lean = 0) {
  const T = (k, dy) => { const W2 = w * k, H2 = h * k, x = q[0], y = q[1] + dy; return [[x - W2, y - H2 * 0.16], [x - W2 * 0.86, y - H2 * 0.4], [x - W2 * 0.95 + lean * 0.3, y - H2 * 0.66], [x - W2 * 0.3 + lean * 0.2, y - H2 * 0.52], [x + lean + bend, y - H2], [x + W2 * 0.42 + lean * 0.4, y - H2 * 0.56], [x + W2 * 0.86 + lean * 0.4, y - H2 * 0.72], [x + W2, y - H2 * 0.3], [x + W2 * 0.7, y], [x - W2 * 0.6, y]]; };
  L.poly(T(1, 0), FIRE[1]); L.poly(T(0.74, -0.4), FIRE[2]); L.poly(T(0.46, -0.8), FIRE[3]); if (h > 6) L.poly(T(0.24, -1), FIRE[4]);
}
export function orbAt(L, q, r, t = 0) {
  const ring = (k, dx, dy, c) => { const R1 = r * k; for (let y = Math.floor(q[1] - R1 - 2); y <= q[1] + R1 + 2; y++) for (let x = Math.floor(q[0] - R1 - 2); x <= q[0] + R1 + 2; x++) if (Math.hypot(x + 0.5 - q[0] - dx, y + 0.5 - q[1] - dy) <= R1) L.px(x, y, c); };
  // tongues torn off its back and crown, all turning the one way
  for (const [a, n, w] of [[218, 5, 2.2], [184, 7, 2.8], [148, 5.4, 2.4]]) { const b = a + t, u = dir(b), v = dir(b + 62), c = add(q, u, r * 0.72), e = add(add(c, u, n * 0.62), v, n * 0.62), s = [u[1], -u[0]]; L.poly([add(c, s, w), add(add(c, s, w * 0.8), u, n * 0.5), e, add(add(c, s, -w * 0.5), u, n * 0.34), add(c, s, -w)], FIRE[1]); }
  ring(1, 0, 0, FIRE[1]); ring(0.84, 0.3, 0.2, FIRE[2]); ring(0.62, 0.6, 0.5, FIRE[3]); ring(0.42, 0.8, 0.7, FIRE[4]); ring(0.24, 0.9, 0.8, FIRE[5]);
}
// ---- the fire's light: what faces q within r px steps up its own ramp (two steps close by and on an edge, one farther off)
const LITS = [COP, ROBE, CAPE, STOLE, GILT, COAL], WHERE = new Map(); for (const M of LITS) M.forEach((c, i) => { if (!WHERE.has(c)) WHERE.set(c, [M, i]); });
export function firelit(I, q, r, hot = 1) {
  const src = Img.from(I), O = []; for (let y = Math.max(1, Math.floor(q[1] - r)); y < Math.min(I.h - 1, q[1] + r); y++) for (let x = Math.max(1, Math.floor(q[0] - r)); x < Math.min(I.w - 1, q[0] + r); x++) {
    const w = WHERE.get(src.get(x, y)); if (!w || !src.a(x, y)) continue; const dx = q[0] - x - 0.5, dy = q[1] - y - 0.5, d = Math.hypot(dx, dy); if (d > r) continue; const nx = src.get(Math.round(x + (dx / d) * 1.2), Math.round(y + (dy / d) * 1.2)), edge = !(nx >>> 24) || nx === INK, k = (edge ? 2 : d < r * 0.5 ? 1 : 0) * hot; if (k) O.push([x, y, w[0][Math.min(w[0].length - 1, w[1] + Math.round(k))]]);
  }
  for (const [x, y, c] of O) I.px(x, y, c);
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], o = p.open;
  // the far half of the cape: only its wine lining is seen, in the dark behind him
  lay(st, (L) => shape(L, cp, [[-3, 0], [5.4, 1], [7.6, 9], [8.6 + o * 2, 20], [10 + o * 5, 33.4, 1], [4, 34.4], [-6, 33.6], [-9, 30]], WINE, 1, { planes: [[2, [[6, 2], [8.4, 9], [9.4 + o * 2, 20], [11 + o * 5, 35], [8 + o * 4, 35], [6.6, 18]]]], top: 0, back: -1, under: 0, lines: [[0, [[6, 6], [7 + o * 2, 34]]]] }));
  // the far arm: a wide sleeve, the hand
  const sleeve = (L, a, far, mouth) => { const M = far ? down(ROBE, 1) : ROBE; tube(L, a.sh, a.el, [[0, 3.4, 3.4], [1, 3, 3]], M, 3, { cap0: 2, cap1: 2.4 }); tube(L, a.el, add(a.wr, sub(a.el, a.wr), 1.6 / B.FA), [[0, 2.9, 2.8], [0.5, 3.4, 3], [1, mouth, 3.4]], M, 3, { cap0: 2.6, cap1: 0, mark: ({ s, n, p: q, k }) => (q > n - 1.4 ? [GILT, k > 0.1 ? 2 : 1, 0] : s > 0.5 && k < -0.5 ? -1 : 0) }); };
  const farArm = () => lay(st, (L) => { sleeve(L, aF, 1, 4); stamp(L, HAND[p.fh], aF.wr); }, { sep: INK });
  if (!p.orb) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the robe's skirts: the dark of the split, the near fold and the far one falling away from it
  lay(st, (L) => {
    const w = o * 2.4;
    shape(L, sk, [[-4, 2, 1], [6, 2, 1], [8, -12], [8, -24, 1], [-4, -24, 1]], ROBE, 1, { sharp: 1, top: 0, under: 0, back: 0 });
    shape(L, sk, [[4.6, 2.4, 1], [6.4, 2, 1], [8.6 + w, -7], [11.4 + w, -17], [12 + w, -24.4, 1], [9.4 + w, -23.4], [7 + w, -25, 1], [6, -14]], ROBE, 3, { planes: [[4, [[6, 2], [8.8 + w, -7], [11.8 + w, -17], [12.6 + w, -26], [10 + w, -26], [8.4, -12]]], [2, [[4, 2], [5.4, 2], [7, -14], [8 + w, -26], [5, -26]]]], top: 0, front: 1, under: 0 });
    shape(L, sk, [[-5.6, 2.4, 1], [2, 2.4, 1], [2.6, -8], [2.2 - w, -17], [2.6 - w, -25.4, 1], [-1.4, -24.2], [-5, -25.6], [-8.4, -24, 1], [-7, -10]], ROBE, 3, { planes: [[2, [[-6, 3], [-2.6, 3], [-3.4, -10], [-4, -26], [-10, -26]]], [4, [[0.6, 1], [2.4, 1], [2.8, -9], [2.4 - w, -17], [3 - w, -26], [0.8 - w, -26], [0.8, -12]]]], top: 0, front: 0, under: 0 });
    for (let x = 0; x < L.w; x++) { let b = -1; for (let y = L.h - 1; y > R(g.hip[1]) + 14; y--) if (L.a(x, y)) { b = y; break; } if (b > R(g.hip[1]) + 21) { const v = x - g.hip[0]; L.px(x, b, GILT[v > 7 ? 2 : v > -1 && v < 3 ? 2 : 1]); L.px(x, b - 1, ROBE[1]); } }   // a dark band and a gold thread at the hem
  }, { sep: INK });
  // the robe's breast
  lay(st, (L) => { shape(L, m, [[-5, 14], [0, 15.6], [5.4, 14], [7.2, 10], [6.8, 5], [6.2, 1.4, 1], [-5.4, 1.4, 1], [-6, 8]], ROBE, 3, { planes: [[2, [[-8, 16], [-1, 16], [-1.4, 0], [-8, 0]]], [4, [[5, 14], [7.6, 10], [7, 1], [5, 1], [5.6, 8]]]], lines: [[2, [[1, 12], [2, 2]]]] }); }, { sep: INK });
  // the stole: from under the cowl, over the belt, down between the folds; a gold flame worked on it, a gold fringe
  lay(st, (L) => {
    const top = m(3.6, 14), a = m(4.4, 8), b = m(3.8, 2), c = sk(4.4, -8), d = sk(5 + o * 0.6, -19), l = [top, a, b, c, d];
    for (let i = 0; i < 4; i++) for (let y = Math.floor(l[i][1]); y < l[i + 1][1]; y++) { const t = clamp((y - l[i][1]) / (l[i + 1][1] - l[i][1])), x = R(lerp(l[i][0], l[i + 1][0], t)) - 2; [3, 4, 4, 5].forEach((v, k) => L.px(x + k, y, STOLE[v])); }
    const e = [R(d[0]) - 2, Math.floor(d[1])]; L.rect(e[0], e[1] - 1, 4, 1, GILT[2]); L.rect(e[0], e[1], 4, 2, GILT[3]); L.px(e[0], e[1], GILT[2]); L.px(e[0] + 2, e[1] + 1, GILT[1]); L.px(e[0], e[1] + 1, GILT[1]);
  }, { sep: INK });
  lay(st, (L) => { shape(L, m, [[-5.4, 3, 1], [6.6, 3, 1], [6.8, 0.4, 1], [-5.4, 0.4, 1]], CAPE, 3, { sharp: 1, top: 1, under: -1 }); const b = m(4.4, 1.7), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, GILT[2]); L.hline(x, x + 3, y, GILT[3]); L.rect(x + 1, y + 1, 2, 2, STOLE[1]); }, { sep: INK });
  if (p.orb) farArm();
  // the near half of the cape: over the shoulder and the upper arm, four long folds from the neck, its edge turned back wine
  const e1 = -o * 3, near = () => lay(st, (L) => {
    shape(L, cp, [[3.6, 0.6], [-1, -2.6], [-5.4, -0.4], [-7.6, 5], [-9, 15], [-11.6 - o, 26], [-14.6 - o * 2, 34, 1], [-10, 35.4], [-6, 34.2], [-1.6 + e1, 35, 1], [-2 + e1, 25], [-0.4 + e1 * 0.6, 15], [2.4, 8.4], [4.6, 3]], CAPE, 2, {
      planes: [[1, [[-8, 2], [-5.4, 1], [-7.4, 15], [-10.4, 26], [-12, 36], [-18, 36], [-11, 16]]], [3, [[-4.4, -1], [-3, -1], [-5.4, 14], [-6.6, 26], [-7.6, 36], [-10.6, 36], [-8.4, 24], [-6.4, 12]]], [1, [[-2.4, 2], [-1.6, 2], [-3.4, 16], [-4, 36], [-6.6, 36], [-5.4, 24], [-4, 12]]], [3, [[1, -1.4], [4.6, 1], [4, 4.6], [1.4, 8.6], [-1.4 + e1 * 0.6, 15], [-2.4 + e1, 25], [-2.2 + e1, 36], [-4 + e1, 36], [-3.6 + e1, 20], [-1.4, 8]]], [4, [[-4.4, -1.4], [0.4, -2.2], [3, 0], [1.4, 3], [-1.6, 1.4], [-4.6, 9], [-5.2, 4]]], [4, [[-7, 20], [-6.2, 20], [-8.4, 36], [-9.8, 36]]]], top: 1, back: -1, under: 0 });
    for (let x = 0; x < L.w; x++) { let b = -1; for (let y = L.h - 1; y > R(g.hip[1]) + 10; y--) if (L.a(x, y)) { b = y; break; } if (b > 0) L.px(x, b, GILT[(x - R(g.hip[0]) + 40) % 6 < 3 ? 1 : 2]); }
    shape(L, cp, [[3.4, 5.4, 1], [4.6, 3.4, 1], [2.6, 9], [0.2 + e1 * 0.6, 16], [-0.6 + e1, 25], [-0.2 + e1, 35, 1], [-2 + e1, 35.2, 1], [-2.4 + e1, 25], [-1 + e1 * 0.6, 15]], WINE, 2, { planes: [[3, [[3, 6], [4.8, 3], [2.8, 9], [0.4 + e1 * 0.6, 16], [-0.4 + e1, 25], [0 + e1, 36], [-1.2 + e1, 36], [-1.2 + e1, 25], [0, 14]]]], top: 0, back: -1, under: 0 });
  }, { sep: INK });
  near();
  // the cowl: a thick roll of the cape's own cloth under the hood
  lay(st, (L) => shape(L, m, [[-6, 12.4], [-5, 16], [0, 18], [5.4, 16.6], [7.6, 13.6], [5.6, 11.4], [1, 11.8], [-3, 10.8]], CAPE, 3, { planes: [[2, [[-7, 13], [0, 14.4], [6, 12.6], [7, 10], [-7, 9]]], [4, [[2, 17.4], [6, 16.4], [7.4, 13.8], [4, 14.8]]]], top: 0, under: -1 }), { sep: INK });
  face(st, HEAD[p.head], g.nk, { sep: INK });
  lay(st, (L) => { const q = m(2.6, 11.6), x = R(q[0]) - 1, y = R(q[1]) - 1; L.rect(x, y, 3, 2, GILT[2]); L.rect(x + 1, y, 2, 1, GILT[3]); }, { sep: INK });
  // the near forearm comes out from under the cape's edge
  lay(st, (L) => { sleeve(L, { ...aN, sh: add(aN.el, sub(aN.sh, aN.el), 0.4) }, 0, 5); }, { sep: INK });
  // his fire, and its light on him
  const palm = add(aN.wr, [2.6, -2]), mid = p.orb ? [(aN.wr[0] + aF.wr[0]) / 2 + 2.6, (aN.wr[1] + aF.wr[1]) / 2 + 0.6] : add(palm, [0, -4]);
  firelit(st.frame.img, mid, p.orb ? 21 : 13);
  if (p.orb) lay(st, (L) => orbAt(L, mid, p.orb, p.turn || 0)); else if (p.fire) lay(st, (L) => flameAt(L, palm, 10, 3.4, p.fb ?? 0.6, p.fl ?? -0.6));
  lay(st, (L) => { stamp(L, HAND[p.nh], aN.wr); if (p.orb) stamp(L, HAND[p.fh], aF.wr); });
  return finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => FIRE.includes(c), tip: W(mid), anch: { tailN: W(cp(-9, 30)), tailF: W(cp(-4, 30)), scarf: W(m(-4, 14)), wrap: W(aN.el) } });
}
