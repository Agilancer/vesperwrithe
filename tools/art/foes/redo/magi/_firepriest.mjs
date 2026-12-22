// The Fire Adept's figure: the tall still priest of the old atlas, drawn again. A pointed hood of beaten copper worn over a
// cloth cowl, gold round the face's opening, only the light on the eyes and the nose inside it; a long dark-brown cape to the
// calves lined with wine; a red-orange robe split down the front over a bright red stole; coppery hands with fingers that
// close about the fire. He is no knight: the hood is the only metal on him.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key; clips: every key of every clip, his cape and skirts on springs
// Built on the robbers' body (../rogues/_men.mjs). The engine's light is upper front; his own fire lights what faces it
// (firelit), in whole steps of each stuff's ramp.
import { lay, face, bodyOf, frameAt, shape, tube, leg, legOf, armTo, finish, stamp, mk, key, at, down, add, sub, dir, len, clamp, lerp, R, Img, INK, PAL, onFloor, quarter, walkKey, puff, STEEL } from '../rogues/_men.mjs';
import { whip } from '../servants/_springs.mjs';
const { PHOBOS: PH, HERO, ENV, ARMS, FOES_DEAD: FD, FOES_GARRISON: FG } = PAL;
export const K = { w: 8, h: 54 }, B = { TH: 15, SH: 13.4, UA: 9.8, FA: 9.6 };
export const FIRE = ENV.flame, COP = ARMS.copper, ROBE = PH.ember, CAPE = HERO.leather, SHOE = PH.leather, WINE = PH.blood, STOLE = PH.blood, GILT = HERO.gold, COAL = PH.char;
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
  up: mk(`
    ....Y............
    ....RY...........
    ...QRde..........
    ...bcdde.........
    ...abcddde.......
    ..aabccddde......
    ..aabbccddde.....
    ..aabbbcccdde....
    .aabbbbccccddRY..
    .aabbbbccccRRYW..
    .aabbbbbcRRYkk0k.
    .aabbbbcRYk0EE0..
    .aabbbbcRY0000EE.
    ..aabbbcRY000Nf0.
    ..aabbbcRY00nN0..
    ...aabbbcQR0000..
    ....aabbbcQRR0k..
    .....aabbbcQRRR..
    ......aaabbcQQ...`, HP, [9, 17]),
  down: mk(`
    ............Y.....
    ...........RY.....
    .........bdQR.....
    .......abcdde.....
    .....aabbcddde....
    ....aabbbccddde...
    ...aabbbbccdddde..
    ..aabbbbcccdddde..
    ..abbbbbccccdddRY.
    .aabbbbcccRRRRYYY.
    .aabbbccRRYYkkkkWk
    .aabbbcRYk0000000.
    .aabbbcRY00000000.
    ..aabbcRY00EE0EE..
    ..aabbbcRY0000Nf..
    ...aabbcRY000n0...
    ....aabbcQR000k...
    .....aabbcQRRR....
    ......aabbcQQ.....`, HP, [9, 17]),
};
// on his back: the point of the hood folded over on the floor, the gold rim round a face turned up, both lids shut
HEAD.dead = mk(`
    ................ZN.........
    ..........RRQ..NZNn........
    ........QRY0nNNNZNn.Nn.....
    .......QRY0nNkkNNNNNNNnQ...
    .......RY0nNNNNNNNNkkNn0Q..
    ......bRY0nNkkkNNNNNNNn0RQ.
    .....abRY0mnNNNNNNNNNnm0RQc
    ....aabcRY00mmnnnnnmm00YRcc
    ...aabbccRRY00000000YYRbccc
    .aabbbbcccRRRYYYYYYRRRcccc.
    abbka.abbbccccRRRRccccbbb..
    bbk...aabbbbbbbccbbbbbba...
    QRY.....aaaaaabbbbbaaa.....`, { ...HP, m: COP[1], n: COP[2], N: COP[3], Z: COP[4] }, [26, 7]);
// the same hoods with the eyes narrowed (struck), or the light gone out of them
const lights = (h, n) => { const img = Img.from(h.img); let k = 0; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y); if (c === FIRE[4] && y > 8) img.px(x, y, n && k++ % 2 ? FIRE[2] : PH.black[0]); else if (!n && c === FIRE[3]) img.px(x, y, COP[2]); } return { img, piv: h.piv }; };
HEAD.wince = lights(HEAD.up, 1); HEAD.spent = lights(HEAD.down, 1); HEAD.out = lights(HEAD.level, 0);
// going over, the light gone out of him: two shut lids and the nose, no cross of it
HEAD.fall = lights(HEAD.level, 0); { const I = HEAD.fall.img, l = HEAD.level.img; for (let y = 9; y < I.h; y++) for (let x = 0; x < I.w; x++) if (l.get(x, y) === FIRE[4]) I.px(x, y, COP[1]); I.px(12, 14, PH.black[0]); I.px(12, 16, PH.black[0]); }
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
  hold: mk(`
    ........4
    .......45
    34....345
    234443454
    .2334344.
    ..12233..`, { ...GR, 1: COP[0], 2: COP[0], 3: COP[1], 4: COP[2], 5: COP[2] }, [2, 3]),   // under the great fire: all in its shadow
  over: mk(`
    ..344...
    .234454.
    23443454
    2343.345
    .24..34.
    .3...3..`, GR, [2, 2]),
  push: mk(`
    ...45
    .3445
    34454
    23445
    12344
    ..234`, GR, [1, 3]),
  open: mk(`
    ...4.4.
    .4.4344
    .344344
    2344443
    12333..
    .122...`, GR, [1, 3]),
  limp: mk(`
    .344.
    34453
    23434
    .2344
    ..2.4`, GR, [1, 1]),
  fist: mk(`
    .344.
    34454
    23434
    12343
    .122.`, GR, [2, 2]),
};
const JAR = { f: FD.hemp[3], g: GILT[1], G: GILT[3], k: FG.black[0], K: FG.black[2], B: FG.black[4], h: STEEL[2], H: STEEL[4], O: FIRE[1], o: FIRE[2], Y: FIRE[3], W: FIRE[4] };
const JARS = new Set([JAR.k, JAR.K, JAR.B, JAR.h, JAR.H]);
export const POT = mk(`
    ..ff..
    .gGGg.
    .KKBB.
    KKBhHB
    kKKBhB
    kKKKBO
    .kkKO.`, JAR, [3, 2]);
export const LIT = mk(`
    ....Y...
    ...YWY..
    ...WW...
    ..gGGg..
    .KKKBBB.
    oKKBhHHB
    OKKBBhHB
    oKKKBBBK
    OkKKKKKk
    .OkKKKk.
    ..kkkk..`, JAR, [3, 5]);
export const FULL = mk(`
    ...ff...
    ..gGGg..
    .KKKBBB.
    oKKBhHHB
    OKKBBhHB
    oKKKBBBK
    OkKKKKKk
    .OkKKKk.
    ..kkkk..`, JAR, [3, 3]);
const LEG = { cloth: ROBE, ci: 1, thigh: [[0, 3.6, 3.6], [1, 3, 3]], calf: [[0, 3, 3], [1, 2.4, 2.4]], boot: SHOE, bi: 3, top: 0.3, shaft: [[0, 3, 2.8], [1, 2.6, 2.5]], cuff: 2, cuffW: 0.4 };
export const IDLE = { hip: [0, 31], lean: 0, curl: 3, head: 'level', an: [12.4, 32.6], nh: 'cup', af: [8.4, 31], fh: 'fist', fn: [5.2, 0, 0], ff: [-3.6, 0, 0], open: 0, fire: 1, pots: 2, sa: 0, cape: [0, 0, 0, 0], sw: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.8, 12.6), SF = m(5, 13), H = hip, r = (p.sa * Math.PI) / 180, ca = Math.cos(r), sa = Math.sin(r);
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), nk = m(1 + (p.hx || 0), 15.4 + (p.hy || 0));
  const lN = legOf(P, hip, 0.8, p.fn, B), lF = legOf(P, hip, -0.8, p.ff, B), top = m(0, 13);
  // the robe hangs plumb from the belt (sa turns it with him when he is down), pushed out before by a knee and behind by a heel
  const kf = p.sa ? 0 : Math.max(0, Math.max(lN.kn[0], lF.kn[0]) + 3.6 - H[0] - 9.6), ft = p.sa ? 0 : Math.max(0, Math.max(lN.an[0], lF.an[0]) + 2.4 - H[0] - 11), kb = p.sa ? 0 : Math.max(0, H[0] - Math.min(lN.an[0], lF.an[0]) - 5.4), sw = Math.tan((clamp(p.sw, -28, 28) * Math.PI) / 180), len0 = p.sa ? 1 : clamp((p.hip[1] - 5.4) / 25.6, 0.4, 1);
  const sk = (x, y) => { const d = clamp(-y / 24); let X = x + (x > 3 ? (d < 0.55 ? lerp(0, kf, d / 0.55) : lerp(kf, Math.max(ft, kf * 0.6), (d - 0.55) / 0.45)) : x < -2 ? -kb * d : 0) + sw * Math.max(0, -y); const Y = y < 0 ? y * len0 : y; if (p.sa) X *= 1 - (X > 0 ? 0.34 : 0) * d; return p.sa ? [H[0] + X * ca + Y * sa, H[1] + X * sa - Y * ca] : [H[0] + X, H[1] - Y]; };
  // the cape's own space: x forward, y DOWN from the shoulders; it hangs from them in four lengths, each swung by its spring
  const A = p.cape.map((a) => Math.tan((clamp(a, -52, 5) * Math.PI) / 180)), CL = 9, off = (y) => { let o = 0; for (let i = 0; i < 4; i++) { const u = clamp(y - i * CL, 0, i === 3 ? 99 : CL); o += u * A[i]; } return o; }, lift = (y) => { let o = 0; for (let i = 0; i < 4; i++) { const u = clamp(y - i * CL, 0, i === 3 ? 99 : CL); o += u * Math.cos(Math.atan(A[i])); } return y < 0 ? y : o; };
  const bow0 = p.sa ? 0 : clamp((m.tilt - 16) / 18), cl = lerp(clamp((top[1] < H[1] ? (p.hip[1] + (H[1] - top[1]) - 7) / 37 : 1), 0.5, 1), 1, bow0), tl = (m.tilt * Math.PI) / 180, bow = p.sa ? 0 : clamp((m.tilt - 16) / 18), low = clamp((p.hip[1] - 9.6) / 21, 0.4, 1), cp = (x, y) => { const f = clamp((5 - x) / 13, 0.12, 1), Y = y * (y > 0 ? cl : 1); const hang = [top[0] + x + off(Y) * f, top[1] + lerp(Y, lift(Y), f)]; if (!bow) return hang;
    const t = Math.min(1, Math.max(0, Y) / 13), b = Y <= 0 ? m(x, 13 - Y) : [lerp(top[0], H[0], t) + x * lerp(Math.cos(tl), 1, t) + off(Math.max(0, Y - 13)) * f, lerp(top[1], H[1], t) + x * Math.sin(tl) * (1 - t) * 0.9 + Math.max(0, Y - 13) * low]; return [lerp(hang[0], b[0], bow), lerp(hang[1], b[1], bow)]; };
  return { m, hip, SN, SF, aN, aF, nk, lN, lF, sk, cp, top };
}
// ---- fire: one mass, hard-edged; its heart low and forward, its tongues leaning with the draught
export function flameAt(L, q, h, w, bend = 0, lean = 0) {
  const T = (k, dy) => { const W2 = w * k, H2 = h * k, x = q[0], y = q[1] + dy; return [[x - W2, y - H2 * 0.16], [x - W2 * 0.86, y - H2 * 0.4], [x - W2 * 0.95 + lean * 0.3, y - H2 * 0.66], [x - W2 * 0.3 + lean * 0.2, y - H2 * 0.52], [x + lean + bend, y - H2], [x + W2 * 0.42 + lean * 0.4, y - H2 * 0.56], [x + W2 * 0.86 + lean * 0.4, y - H2 * 0.72], [x + W2, y - H2 * 0.3], [x + W2 * 0.7, y], [x - W2 * 0.6, y]]; };
  L.poly(T(1, 0), FIRE[1]); L.poly(T(0.74, -0.4), FIRE[2]); L.poly(T(0.46, -0.8), FIRE[3]); if (h > 6) L.poly(T(0.24, -1), FIRE[4]);
}
export function orbAt(L, q, r, t = 0, torn = true) {
  const ring = (k, dx, dy, c) => { const R1 = r * k; for (let y = Math.floor(q[1] - R1 - 2); y <= q[1] + R1 + 2; y++) for (let x = Math.floor(q[0] - R1 - 2); x <= q[0] + R1 + 2; x++) if (Math.hypot(x + 0.5 - q[0] - dx, y + 0.5 - q[1] - dy) <= R1) L.px(x, y, c); };
  // tongues torn off its back and crown, all turning the one way
  if (torn) for (const [a, n, w] of torn === 2 ? [0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => [a + 12, 8 + (i % 3) * 3, 4.4]) : [[222, 7, 2.4], [180, 8.6, 2.8], [140, 7, 2.4]]) { const b = a + t, u = dir(b), v = dir(b + 62), c = add(q, u, r * 0.72), e = add(add(c, u, n * 0.62), v, n * 0.62), s = [u[1], -u[0]]; L.poly([add(c, s, w), add(add(c, s, w * 0.8), u, n * 0.5), e, add(add(c, s, -w * 0.5), u, n * 0.34), add(c, s, -w)], FIRE[1]); }
  ring(1, 0, 0, FIRE[1]); ring(0.84, 0.3, 0.2, FIRE[2]); ring(0.62, 0.6, 0.5, FIRE[3]); ring(0.42, 0.8, 0.7, FIRE[4]); ring(0.24, 0.9, 0.8, FIRE[5]);
}
// ---- the ring: one wall of flame standing on the floor all the way round him, low before him, tall at the sides
// one tongue: full at the foot, bending as it goes up to one point, a px wide at least all the way
const tongue = (L, x, y, w, h, b, c) => { for (let j = 0; j < h; j++) { const v = j / h, hw = Math.max(v > 0.8 || h < 5 ? 0.5 : 1, w * 1.2 * Math.pow(1 - v, 0.62) * (1 - 0.24 * Math.sin(v * Math.PI))), X = x + b * v * v + b * 0.35 * Math.sin(v * 5); L.rect(Math.floor(X - hw + 0.5), Math.floor(y - j), Math.max(1, R(2 * hw)), 1, c); } };
// its tongues, no two alike: [x, half its foot, its height of the whole, its lean]; the tallest stand in from the ends, never at them
const TONGUE = { back: [[-17, 2.3, 0.6, 2], [-9, 2, 0.4, 1.6], [12.6, 2.4, 0.64, -2]], front: [[-27, 1.5, 0.17, -1.4], [-21.4, 2.7, 1, -2.8], [-15, 2.3, 0.5, 2.4], [-8.4, 2.6, 0.3, -1.8], [-1.4, 2.8, 0.22, 1.6], [5.6, 2.5, 0.32, -1.6], [12.4, 2.3, 0.26, 1.8], [17.6, 2.1, 0.46, -2.2], [22.6, 2.6, 0.78, 3], [27.2, 1.4, 0.16, 1.4]] };
export function ringAt(L, cx, fy, rx, ry, hi, turn, front) {
  const base = (x) => fy + (front ? 1 : -1) * ry * 0.97 * Math.sqrt(Math.max(0, 1 - (x / (rx + 0.5)) ** 2)), l = TONGUE[front ? 'front' : 'back'].map(([x, w, h, b], i) => { const a = Math.sin(i * 2.3 + turn * 7); return [x + Math.sin(i * 1.7 + turn * 9) * 0.7, w, Math.max(2.6, h * hi * (0.88 + 0.12 * a)), b + a * 0.9]; });
  if (!front) for (let x = 3 - rx; x <= rx - 3; x++) { const d = Math.sqrt(1 - (x / rx) ** 2); for (let y = Math.floor(fy - ry * d); y <= fy + 1 + (ry + 1) * d; y++) L.px(R(cx + x), y, FIRE[0]); }   // the ground glowing inside it
  for (const [k, c, m] of [[1, 1, 0], [0.68, 2, 0], [0.4, 3, 5]]) { for (const [x, w, h, b] of l) if (h > m) tongue(L, cx + x, base(x), w * (0.35 + 0.65 * k), h * k, b * k, FIRE[c]);
    for (let x = -rx; x <= rx; x++) { const e = rx - Math.abs(x), t = Math.min(front ? 4 : 3, 1.4 + e * 0.9) * k + (k === 1 ? 0.6 * Math.sin(x * 0.9 + turn * 6) : 0); for (let j = 0; j < t; j++) if (k > 0.5 || l.some((q) => q[2] > 5 && Math.abs(q[0] - x) < q[1] + 1.2)) L.px(R(cx + x), Math.floor(base(x) - j), FIRE[c]); } }
}
// spent: a few low red tongues left where it stood, wide gaps between them, and the smoke going up off two of them
export function embersAt(L, cx, fy) {
  for (const [x, w, h, b, d] of [[-25, 1.9, 4.4, 1.6, 1], [-13.4, 2.2, 5.4, -1.8, 3], [-1, 1.9, 3.6, 1.4, 4], [11.6, 2.2, 5, 2, 3], [24.4, 1.9, 4, -1.6, 1]]) { const y = fy + d; tongue(L, cx + x, y, w, h, b, FIRE[1]); L.hline(R(cx + x - w), R(cx + x + w) - 1, Math.floor(y) + 1, FIRE[0]); L.hline(R(cx + x - w * 0.5), R(cx + x + w * 0.5) - 1, Math.floor(y), FIRE[0]); }
}
// a wisp of smoke: thin where it leaves the ember, fuller as it leans, thin again where it goes
const curlAt = (L, q, f = 1) => { const l = [[0, 0, 0.8], [1.4, -2.6, 1.2], [0.6, -5.4, 1.8], [-1.8, -7.8, 1.6], [-2.6, -10.4, 1], [-1.6, -12.4, 0.6]]; for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [l[i], l[i + 1]], n = 10; for (let j = 0; j <= n; j++) { const t = j / n, x = q[0] + lerp(a[0], b[0], t) * f, y = q[1] + lerp(a[1], b[1], t), r = lerp(a[2], b[2], t); for (let Y = Math.floor(y - r); Y <= y + r; Y++) for (let X = Math.floor(x - r); X <= x + r; X++) if (Math.hypot(X + 0.5 - x, Y + 0.5 - y) <= r + 0.15) L.px(X, Y, PH.black[X + 0.5 > x && i > 1 ? 5 : 4]); } } };
// ---- the fire's light: what faces q within r px steps up its own ramp (two steps close by and on an edge, one farther off)
const LITS = [COP, ROBE, CAPE, STOLE, GILT, COAL], WHERE = new Map(); for (const M of LITS) M.forEach((c, i) => { if (!WHERE.has(c)) WHERE.set(c, [M, i]); });
export function firelit(I, q, r, hot = 1) {
  const src = Img.from(I), O = []; for (let y = Math.max(1, Math.floor(q[1] - r)); y < Math.min(I.h - 1, q[1] + r); y++) for (let x = Math.max(1, Math.floor(q[0] - r)); x < Math.min(I.w - 1, q[0] + r); x++) {
    const w = WHERE.get(src.get(x, y)); if (!w || !src.a(x, y)) continue; const dx = q[0] - x - 0.5, dy = q[1] - y - 0.5, d = Math.hypot(dx, dy); if (d > r) continue; const nx = src.get(Math.round(x + (dx / d) * 1.2), Math.round(y + (dy / d) * 1.2)), edge = !(nx >>> 24) || nx === INK, k = (edge ? 2 : d < r * 0.5 ? 1 : 0) * hot; if (k) O.push([x, y, w[0][Math.min(w[0].length - 1, w[1] + Math.round(k))]]);
  }
  for (const [x, y, c] of O) I.px(x, y, c);
}
const DUST = [FG.birch[1], FG.birch[2], FG.birch[3]], S0 = [FIRE[2], FIRE[3]];
// sparks spat off a thing: short bright dashes flying out from q, never single dots
const spit = (L, q, n, a0, a1, r) => { for (let i = 0; i < n; i++) { const a = lerp(a0, a1, n > 1 ? i / (n - 1) : 0.5), u = dir(a), d = r * (i & 1 ? 1 : 0.72), b = add(q, u, d), e = add(q, u, d + 2.4); L.line(R(b[0]), R(b[1]), R(e[0]), R(e[1]), S0[1]); L.px(R(b[0]), R(b[1]), S0[0]); } };
// the robe on a man lying on his back, x from his hips, y up from the floor: a shoulder and one drawn-up knee stand higher
// than the rest of him, the belly sinks between them, the stole has slid over his hip to the floor
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
function fallen(st, x, up) {
  const oy = st.frame.oy, F = (a, b) => [x + a, oy - b];
  lay(st, (L) => { shape(L, F, [[-17, 2, 1], [-17.6, 7], [-14.4, 12], [-10, 12.4], [-5.4, 9.6], [-1, 8.4], [3, 9.4], [7.4, 12.6 + up * 0.6], [11.4, 14.4 + up], [15, 12 + up * 0.5], [18.6, 8.4], [25.6, 6.6, 1], [27.4, 1, 1]], ROBE, 3, { planes: [
      [4, [[-16.6, 8], [-14, 13], [-9.6, 13.4], [-7, 11.6], [-10.6, 10.6], [-14, 9.8]]], [4, [[3.4, 9.6], [7.6, 13.6 + up], [11.6, 15.6 + up], [13.6, 13.6 + up], [11, 12.4 + up], [7, 10]]], [2, [[-18, 4.6], [-6, 4], [4, 5.4], [9, 4], [28, 3.4], [28, -1], [-18, -1]]], [2, [[13, 14.6 + up], [16, 12], [20, 8], [23, 3], [15, 3], [12.6, 9]]], [1, [[11.4, 13 + up], [12.8, 13 + up], [15.4, 6], [17, 1], [14.6, 1], [13, 6]]], [1, [[4.4, 8.6], [5.6, 9], [9, 1], [6.6, 1]]], [1, [[-9.4, 9.6], [-8, 9.4], [-6, 2], [-8, 2]]]], top: 0, back: -1, front: 0, under: 0 });
    for (let y = 0; y < L.h; y++) { let e = -1; for (let X = L.w - 1; X > x + 20; X--) if (L.a(X, y)) { e = X; break; } if (e > 0) { L.px(e, y, GILT[2]); L.px(e - 1, y, GILT[1]); L.px(e - 2, y, ROBE[1]); } } }, { sep: INK });
  lay(st, (L) => { const l = [[-14, 10.8], [-9, 10.8], [-4.4, 8.2], [0.4, 7.6], [4, 5.8], [7.4, 2.6], [11.4, 1.6]].map((q) => F(...q)); for (let i = 0; i + 1 < l.length; i++) for (let X = Math.floor(l[i][0]); X < l[i + 1][0]; X++) { const y = R(lerp(l[i][1], l[i + 1][1], (X - l[i][0]) / (l[i + 1][0] - l[i][0]))); [5, 4, 4, 3].forEach((v, k) => L.px(X, Math.min(oy - 1, y + k - 1), STOLE[v])); } const e = l[l.length - 1]; L.rect(R(e[0]), oy - 3, 2, 3, GILT[3]); L.rect(R(e[0]) - 1, oy - 3, 1, 3, GILT[2]); }, { sep: INK });
  lay(st, (L) => { shape(L, F, [[-3.4, 9.6, 1], [-0.8, 9, 1], [0.2, 1.4, 1], [-2.6, 1.4, 1]], CAPE, 3, { sharp: 1, top: 1, back: -1, under: 0 }); const b = F(-3.4, 8.4), X = R(b[0]), y = R(b[1]); L.rect(X, y, 4, 4, GILT[2]); L.hline(X, X + 3, y, GILT[3]); L.rect(X + 1, y + 1, 2, 2, STOLE[1]); }, { sep: INK });
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], o = p.open, flat = !!p.sa && p.sa < -60, armOut = p.armOut;
  if (p.ring) lay(st, (L) => p.spent ? 0 : ringAt(L, ox + p.ring[0], oy - 6, 29, 3, p.ring[2], p.ring[1], false));
  // going over: the cape still coming down after him, its lining to the sky, past the point of the hood
  if (p.fall) lay(st, (L) => { const x = g.hip[0], F = (a, b) => [x + a, oy - b]; shape(L, F, [[-4, 9], [-15, 17], [-27, 21.6], [-38, 25], [-47.6, 30, 1], [-44.6, 22], [-41, 16], [-37.6, 10, 1], [-34, 8.6], [-29, 3.6, 1], [-18, 2], [-6, 1.4]], CAPE, 2, { planes: [[3, [[-14, 17], [-27, 22.6], [-38, 26], [-48.6, 31], [-45.4, 25.6], [-36, 21.6], [-25, 17.6], [-12, 12]]], [2, [[-43, 19], [-34, 15.4], [-20, 9.4], [-4, 5], [-6, 0], [-20, 1], [-30, 2.4], [-38, 8.4]], WINE], [1, [[-41, 14], [-30, 10.4], [-16, 5.6], [-16, 3.4], [-32, 7.2], [-38, 9.4]], WINE], [3, [[-43, 19.4], [-34, 16], [-20, 10], [-20, 8.8], [-34, 14.2], [-42, 17]], WINE]], top: 0, back: 0, under: 0 });
    for (let y = 0; y < oy; y++) for (let X = 0; X < x - 27; X++) if (L.a(X, y)) { L.px(X, y, GILT[2]); L.px(X + 1, y, GILT[1]); break; } });
  // down: the cape lies spread beneath him, a dark red strip with its gold edge out past the hood
  else if (flat) lay(st, (L) => { const x = g.hip[0], F = (a, b) => [x + a, oy - b]; shape(L, F, [[-49, 0, 1], [-46.4, 3, 1], [-34, 3], [-10, 3], [14, 2.6], [30, 1.4, 1], [31, 0, 1]], CAPE, 3, { sharp: 1, planes: [[2, [[-50, 1.4], [32, 1.4], [32, -1], [-50, -1]]]], top: 0, back: 0, under: 0 }); for (let j = 0; j < 3; j++) { for (let X = R(x - 51); X < R(x - 49) + j; X++) L.px(X, oy - 1 - j, 0); L.px(R(x - 49) + j, oy - 1 - j, GILT[2]); } L.hline(R(x + 24), R(x + 30), oy - 1, GILT[1]); });
  // the far half of the cape: only its wine lining is seen, in the dark behind him
  else lay(st, (L) => shape(L, cp, [[-3, 0], [5.4, 1], [7.6, 9], [8.6 + o * 2, 20], [10 + o * 5, 33.4, 1], [4, 34.4], [-6, 33.6], [-9, 30]], WINE, 1, { planes: [[2, [[6, 2], [8.4, 9], [9.4 + o * 2, 20], [11 + o * 5, 35], [8 + o * 4, 35], [6.6, 18]]]], top: 0, back: -1, under: 0, lines: [[0, [[6, 6], [7 + o * 2, 34]]]] }));
  // an arm: a wide sleeve to the wrist, gold at its mouth, the hand
  const sleeve = (L, a, far, mouth) => { const M = far ? down(ROBE, 1) : ROBE; tube(L, a.sh, a.el, [[0, 3.4, 3.4], [1, 3, 3]], M, 3, { cap0: 2, cap1: 2.4 }); tube(L, a.el, add(a.wr, sub(a.el, a.wr), 1.6 / B.FA), [[0, 2.9, 2.8], [0.5, 3.4, 3], [1, mouth, 3.4]], M, 3, { cap0: 2.6, cap1: 0, mark: ({ s, n, p: q, k }) => (q > n - 1.4 ? [GILT, k > 0.1 ? 2 : 1, 0] : s > 0.5 && k < -0.5 ? -1 : 0) }); };
  const potIn = (L) => { if (p.pot) { const q = add(aF.wr, p.potAt || [3, -4]); stamp(L, p.pot > 1 ? LIT : p.pot > 0.5 ? FULL : POT, q); if (p.pot > 1 && !p.potAt) spit(L, add(q, [0, -3]), 3, 120, 240, 4); } };
  const farArm = () => lay(st, (L) => { sleeve(L, aF, 1, 4); potIn(L); stamp(L, HAND[p.fh], aF.wr); }, { sep: INK });
  if (!p.farOver && !p.nofar) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  if (p.lie) { fallen(st, g.hip[0], p.lie - 1); } else {
  // the robe's skirts: the dark of the split, the near fold and the far one falling away from it
  lay(st, (L) => {
    const w = 0;
    shape(L, sk, [[-4, 2, 1], [6, 2, 1], [8, -12], [8, -24, 1], [-4, -24, 1]], ROBE, 1, { sharp: 1, top: 0, under: 0, back: 0 });
    shape(L, sk, [[4.6, 2.4, 1], [6.4, 2, 1], [8.6 + w, -7], [11.4 + w, -17], [12 + w, -24.4, 1], [9.4 + w, -23.4], [7 + w, -25, 1], [6, -14]], ROBE, 3, { planes: [[4, [[6, 2], [8.8 + w, -7], [11.8 + w, -17], [12.6 + w, -26], [10 + w, -26], [8.4, -12]]], [2, [[4, 2], [5.4, 2], [7, -14], [8 + w, -26], [5, -26]]]], top: 0, front: 1, under: 0 });
    shape(L, sk, [[-5.6, 2.4, 1], [2, 2.4, 1], [2.6, -8], [2.2 - w, -17], [2.6 - w, -25.4, 1], [-1.4, -24.2], [-5, -25.6], [-8.4, -24, 1], [-7, -10]], ROBE, 3, { planes: [[2, [[-6, 3], [-2.6, 3], [-3.4, -10], [-4, -26], [-10, -26]]], [4, [[0.6, 1], [2.4, 1], [2.8, -9], [2.4 - w, -17], [3 - w, -26], [0.8 - w, -26], [0.8, -12]]]], top: 0, front: 0, under: 0 });
    if (flat) { for (let y = 0; y < L.h; y++) { let e = -1; for (let x = L.w - 1; x > g.hip[0] + 12; x--) if (L.a(x, y)) { e = x; break; } if (e > 0) { L.px(e, y, GILT[1]); L.px(e - 1, y, ROBE[1]); } } } else for (let x = 0; x < L.w; x++) { let b = -1; for (let y = L.h - 1; y > R(g.hip[1]) + 5; y--) if (L.a(x, y)) { b = y; break; } if (b > R(g.hip[1]) + 8) { const v = x - g.hip[0]; L.px(x, b, GILT[v > 7 ? 2 : v > -1 && v < 3 ? 2 : 1]); L.px(x, b - 1, ROBE[1]); } }   // a dark band and a gold thread at the hem
  }, { sep: INK });
  // the robe's breast
  lay(st, (L) => { shape(L, m, [[-5, 14], [0, 15.6], [5.4, 14], [7.2, 10], [6.8, 5], [6.2, 1.4, 1], [-5.4, 1.4, 1], [-6, 8]], ROBE, 3, { planes: [[2, [[-8, 16], [-1, 16], [-1.4, 0], [-8, 0]]], [4, [[5, 14], [7.6, 10], [7, 1], [5, 1], [5.6, 8]]]], lines: [[2, [[1, 12], [2, 2]]]] }); }, { sep: INK });
  // the stole: from under the cowl, over the belt, down between the folds, with a gold fringe
  lay(st, (L) => {
    const l = [m(3.6, 14), m(4.4, 8), m(3.8, 2), sk(4.4, -8), sk(5, -19)]; let e = l[4];
    if (flat) { for (let i = 0; i < 4; i++) { const a = l[i], b = l[i + 1]; for (let x = Math.floor(a[0]); x < b[0]; x++) { const y = R(lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]))) - 1; [5, 4, 4, 3].forEach((v, k) => L.px(x, y + k, STOLE[v])); } } L.rect(R(e[0]), R(e[1]) - 1, 2, 4, GILT[3]); L.rect(R(e[0]) - 1, R(e[1]) - 1, 1, 4, GILT[2]); return; }
    for (let i = 0; i < 4; i++) for (let y = Math.floor(l[i][1]); y < l[i + 1][1]; y++) { const t = clamp((y - l[i][1]) / (l[i + 1][1] - l[i][1])), x = R(lerp(l[i][0], l[i + 1][0], t)) - 2; [3, 4, 4, 5].forEach((v, k) => L.px(x + k, y, STOLE[v])); }
    e = [R(e[0]) - 2, Math.floor(e[1])]; L.rect(e[0], e[1] - 1, 4, 1, GILT[2]); L.rect(e[0], e[1], 4, 2, GILT[3]); L.px(e[0], e[1], GILT[2]); L.px(e[0] + 2, e[1] + 1, GILT[1]); L.px(e[0], e[1] + 1, GILT[1]);
  }, { sep: INK });
  lay(st, (L) => { shape(L, m, [[-5.4, 3, 1], [6.6, 3, 1], [6.8, 0.4, 1], [-5.4, 0.4, 1]], CAPE, 3, { sharp: 1, top: 1, under: -1 }); const b = m(4.4, 1.7), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, GILT[2]); L.hline(x, x + 3, y, GILT[3]); L.rect(x + 1, y + 1, 2, 2, STOLE[1]); }, { sep: INK });
  }
  // his pitch pots on short thongs at the belt: one behind the cape's edge, one before it (the one he takes)
  const jar = (x, y) => { const a = m(x, 0.6), q = sk(x + (p.sway || 0), y); lay(st, (L) => { L.line(R(a[0]), R(a[1]), R(q[0]), R(q[1]) - 2, FD.hemp[2]); stamp(L, POT, q); }, { sep: INK }); };
  let was = null, hung = null; if (p.pots && !flat) { was = Img.from(st.frame.img); jar(-4.2, -6.4); hung = Img.from(st.frame.img); }
  if (p.farOver) farArm();
  // the near half of the cape: over the shoulder and the upper arm, four long folds from the neck, its edge turned back wine
  const e1 = -o * 2, near = () => lay(st, (L) => {
    shape(L, cp, [[3.6, 0.6], [-1, -2.6], [-5.4, -0.4], [-7.6, 5], [-9, 15], [-11.6 - o, 26], [-14.6 - o * 2, 34, 1], [-10, 35.4], [-6, 34.2], [-1.6 + e1, 35, 1], [-2 + e1, 25], [-0.4 + e1 * 0.6, 15], [2.4, 8.4], [4.6, 3]], CAPE, 2, {
      planes: [[3, [[-7, 1], [-5.8, 3], [-7.4, 15], [-10.4 - o, 26], [-13 - o * 2, 36], [-17 - o * 2, 36], [-11.4 - o, 24], [-9, 12]]], [1, [[-5.8, 4], [-4.8, 4], [-6.4, 15], [-8.8 - o * 0.8, 26], [-11 - o * 1.6, 36], [-13 - o * 1.8, 36], [-10.2 - o, 26], [-7.4, 15]]], [3, [[-3.6, -1], [-2, -1], [-4, 12], [-5.6 - o * 0.5, 25], [-7 - o, 36], [-9.4 - o * 1.2, 36], [-7.4 - o * 0.7, 25], [-5.4, 12]]], [1, [[0, 5], [0.8, 4], [-2.4, 14], [-3.8 + e1 * 0.5, 26], [-3.8 + e1 * 0.6, 36], [-6 + e1 * 0.2, 36], [-5 + e1 * 0.2, 25], [-3.4, 13]]], [3, [[1.6, -1.4], [4.6, 1], [4, 4.6], [1.4, 8.6], [-1.4 + e1 * 0.6, 15], [-2.4 + e1, 25], [-2.2 + e1, 36], [-3.4 + e1 * 0.8, 36], [-3.4 + e1 * 0.7, 24], [-1, 9]]], [4, [[-4.4, -1.4], [0.4, -2.2], [3, 0], [1.4, 3], [-1.6, 1.4], [-4, 7], [-4.6, 4]]]], top: 1, back: 0, under: 0 });
    for (let x = 0; x < L.w; x++) { let b = -1; for (let y = L.h - 1; y > R(g.hip[1]) + 5; y--) if (L.a(x, y)) { b = y; break; } if (b > 0) L.px(x, b, GILT[(x - R(g.hip[0]) + 40) % 6 < 3 ? 1 : 2]); }
    shape(L, cp, [[3.4, 5.4, 1], [4.6, 3.4, 1], [2.6, 9], [0.2 + e1 * 0.6, 16], [-0.6 + e1, 25], [-0.2 + e1, 35, 1], [-2 + e1, 35.2, 1], [-2.4 + e1, 25], [-1 + e1 * 0.6, 15]], WINE, 2, { planes: [[3, [[3, 6], [4.8, 3], [2.8, 9], [0.4 + e1 * 0.6, 16], [-0.4 + e1, 25], [0 + e1, 36], [-1.2 + e1, 36], [-1.2 + e1, 25], [0, 14]]]], top: 0, back: -1, under: 0 });
  }, { sep: INK });
  if (p.slide && !flat) jar(...p.slide);
  if (!flat) near();
  if (hung) {   // the cape's edge leaves it whole enough to read as a pot, or it is not seen at all
    const I = st.frame.img, l = [], cols = new Set(); for (let i = 0; i < I.d.length; i++) if (hung.d[i] !== was.d[i] && I.d[i] === hung.d[i]) { l.push(i); if (JARS.has(I.d[i])) cols.add(i % I.w); }
    if (cols.size < 5) for (const i of l) I.d[i] = was.d[i]; }
  if (p.pots > 1 && !flat) jar(0.6, -5);
  // the cowl: a thick roll of the cape's own cloth under the hood
  lay(st, (L) => shape(L, m, [[-6, 12.4], [-5, 16], [0, 18], [5.4, 16.6], [7.6, 13.6], [5.6, 11.4], [1, 11.8], [-3, 10.8]], CAPE, 3, { planes: [[2, [[-7, 13], [0, 14.4], [6, 12.6], [7, 10], [-7, 9]]], [4, [[2, 17.4], [6, 16.4], [7.4, 13.8], [4, 14.8]]]], top: 0, under: -1 }), { sep: INK });
  if (p.hq) lay(st, (L) => stamp(L, p.lie ? HEAD.dead : quarter(HEAD[p.head], p.hq), g.nk), { sep: INK }); else face(st, HEAD[p.head], g.nk, { sep: INK });
  lay(st, (L) => { const q = m(2.6, 11.6), x = R(q[0]) - 1, y = R(q[1]) - 1; L.rect(x, y, 3, 2, GILT[2]); L.rect(x + 1, y, 2, 1, GILT[3]); }, { sep: INK });
  // the near forearm comes out from under the cape's edge (the whole arm, when it is flung out of it)
  lay(st, (L) => { sleeve(L, armOut ? aN : { ...aN, sh: add(aN.el, sub(aN.sh, aN.el), 0.4) }, 0, p.fire > 1 ? 6 : 5); }, { sep: INK });
  // his fire, and its light on him
  const palm = add(aN.wr, p.palm || [2.6, -2]), mid = p.orb ? (p.orbAt ? P([p.orbAt[0], -p.orbAt[1]]) : [(aN.wr[0] + aF.wr[0]) / 2 + 2.6, (aN.wr[1] + aF.wr[1]) / 2 + 0.6]) : add(palm, [0, -4]), ud = p.up ?? 0;
  if (p.orb || p.fire) firelit(st.frame.img, mid, p.orb ? 9 + p.orb * 1.7 : p.fire > 1 ? 18 : 13);
  if (p.orb) lay(st, (L) => orbAt(L, mid, p.orb, p.turn || 0, p.burst ? 2 : true));
  if (p.fire === 1 && !p.orb) lay(st, (L) => flameAt(L, palm, p.fh1 ?? 10, 3.4, p.fb ?? 0.6, p.fl ?? -0.6), p.pot ? { sep: INK } : {});
  if (p.reach) lay(st, (L) => {   // the far sleeve whole: out from his chest under the chin, over the fire's halo, a gold band across the wrist
    const M = down(ROBE, 1), S = m(4.6, 9.4), W = add(aF.wr, [-1.2, 0.7]), E = add(lerp2(S, W, 0.55), [-0.4, -0.8]), lit = ({ k }) => (k > 0.2 ? 1 : k < -0.3 ? -1 : 0);
    tube(L, S, E, [[0, 1.6, 1.6], [1, 1.7, 1.7]], M, 3, { cap0: 1, cap1: 1, mark: lit }); tube(L, E, W, [[0, 1.7, 1.7], [0.6, 1.9, 2], [1, 2.3, 2.6]], M, 3, { cap0: 1, cap1: 0, mark: (q) => (q.p > q.n - 2.2 ? [GILT, q.k > 0 ? 3 : 2, 0] : lit(q)) });
  }, { sep: INK });
  else if (p.orb && p.farOver) lay(st, (L) => tube(L, add(aF.wr, [-5.6, 3.6]), add(aF.wr, [-0.4, 0]), [[0, 1.8, 1.8], [0.5, 2.3, 2.3], [1, 2.7, 3]], down(ROBE, 1), 3, { cap0: 1, cap1: 0, mark: ({ s, k }) => (s > 0.7 ? [GILT, k > 0.1 ? 3 : 2, 0] : 0) }), { sep: INK });   // the far sleeve comes over the fire from his shoulder, a gold cuff at the wrist
  if (p.fire > 1) lay(st, (L) => { const w = aN.wr, q = add(w, [2.2, -1.6]); flameAt(L, q, p.fire > 2 ? 18 : 13, p.fire > 2 ? 4.8 : 4, p.fb ?? 0.6, p.fl ?? -1); stamp(L, HAND.cup, w); }, { sep: INK });   // the fire he keeps, grown to a torch, his palm still under it
  lay(st, (L) => { if (p.fire < 2) stamp(L, HAND[p.nh], aN.wr); if (p.farOver) { potIn(L); stamp(L, HAND[p.fh], aF.wr); } if (p.pot > 1 && p.potAt) { const q = add(aF.wr, p.potAt), x = R(q[0]) + 3, y = R(q[1]) - 5; L.rect(x - 1, y + 2, 2, 1, FD.hemp[3]); L.rect(x, y - 1, 2, 3, FIRE[3]); L.rect(x, y, 1, 2, FIRE[4]); L.px(x + 1, y - 2, FIRE[2]); L.px(x + 2, y, FIRE[2]); } if (p.spit) spit(L, p.spit[0] ? P([p.spit[0], -p.spit[1]]) : palm, ...p.spit.slice(2)); });
  if (p.spent) { lay(st, (L) => { curlAt(L, [ox - 23, oy - 10]); curlAt(L, [ox + 23.4, oy - 9], -1); }, { cast: 0 }); lay(st, (L) => embersAt(L, ox, oy - 5), { cast: 0 }); }
  else if (p.ring) {   // under his hem the ground glows: no black between the robe and the fire
    const I = st.frame.img; for (let y = oy - 11; y < oy - 1; y++) for (let x = ox - 24; x < ox + 25; x++) { const c = I.get(x, y); if (c >>> 24 && (c === INK || SHOE.includes(c))) I.px(x, y, FIRE[0]); }
    lay(st, (L) => ringAt(L, ox + p.ring[0], oy - 5, 29, 4, p.ring[2], p.ring[1], true), { cast: 0 }); }
  const wk = [...(p.fire && !p.orb ? [W(add(palm, [0, -2]))] : []), ...(p.ring && p.ring[2] > 12 ? [[p.ring[0] + 23, -6], [p.ring[0] - 21, -7]] : [])];
  return { ...finish(st, { foot: 60, body: p.box || [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => FIRE.includes(c) || c === STEEL[4] || c === STEEL[2], tip: W(mid), anch: { tailN: W(flat ? [g.hip[0] + 20, oy - 3] : cp(-12.4, 32)), tailF: W(flat ? [g.hip[0] + 16, oy - 2] : sk(-3, 1)), scarf: W(m(-4.6, 13.4)), wrap: W(add(aN.wr, sub(aN.el, aN.wr), 0.25)) },
    air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 }), fl: wk };
}

// ---------------------------------------------------------------- the springs, and every clip key by key
const spring = (cl, loop, o = {}) => {
  const gs = cl.map(({ p }) => rig({ ...IDLE, ...p })), dur = cl.map((c) => c.dur), rt = (n, a) => gs.map((g, j) => ({ p: g[n], a: a(cl[j].p) })), wave = (k, w, u) => (j, i) => k * Math.sin(j * w + i * u);
  const a = whip(rt('top', (p) => (p.ca || 0) + (o.ca || 0)), dur, { rest: [0, 0, 0, 0], k: 0.13, g: 0.14, c: 0.2, l: 11, loop, wind: loop ? wave(0.008, (2 * Math.PI) / cl.length, -0.8) : null });
  const b = whip(rt('hip', (p) => p.sx || 0), dur, { rest: [0, 0], k: 0.16, g: 0.2, c: 0.24, l: 9, loop });
  return cl.map((k, j) => ({ ...k, p: { cape: a[j], sw: b[j][1] * 0.7, sway: b[j][0] * 0.1, turn: j * 23, fb: [0.6, 1.4, 0.2, -0.8, 0.6, 1.4, -0.4, -0.8][j % 8], fh1: 10 + [0, 1, 2, 1, 0, 1, 2, 0][j % 8], ...k.p } }));
};
const k = (dur, p) => ({ dur, p }), GRIP = { farOver: 1, nh: 'hold', fh: 'over' }, WK = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6];
const swell = (o, x) => ({ hip: [-1.8, 29.4], lean: -6, curl: 9, hx: -0.4, an: [9.2, 30.4], af: [15.4, 46.4], fn: [7.6, 0, 0], ff: [-6.4, 0, 0], open: 1, orb: o, ca: -22, ...GRIP, ...x });
const REAR = { hip: [2, 22.6], lean: 44, curl: 13, head: 'down', pots: 1, fire: 0, nh: 'fist' };
export const clips = {
  // he hardly stirs: a slow breath, the fire turning in his palm, once a long look down into it
  idle: { loop: 1, keys: spring([0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const b = [0, 0.2, 0.6, 1, 1, 0.7, 0.3, 0][j]; return k(7, { hip: [0, 31 - b * 0.6], curl: 3 + b * 1.6, hy: [0, 0, -0.3, -0.6, -0.7, -0.3, 0, 0][j], an: [12.4 + b * 0.4, 32.6 - b * 0.8 + [0, 0, 0.4, 0.6, 1, 0.8, 0.3, 0][j]] }); }), true) },
  walk: { loop: 1, keys: spring([0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const c = WK[j] / 2; return k(5, { ...walkKey(j, 3, 1.2, -0.6, 0.8), hip: [0, 30.4 + [-0.5, 0, 0.6, 0.4, -0.5, 0, 0.6, 0.4][j]], lean: 4, curl: 4, hx: [0.3, 0, -0.3, 0, 0.3, 0, -0.3, 0][j], hy: [0.4, 0, -0.4, 0, 0.4, 0, -0.4, 0][j], an: [13 - c * 0.7, 32.4 + [0, 0, 0.5, 0.4, 0, 0, 0.5, 0.4][j]], fl: -2 }); }), true, { ca: -14 }) },
  // the fire drawn up between his hands before his breast till it stands as big as his head (held), and thrust out of them
  cast: { ev: { 6: 'ball' }, keys: spring([
    k(3, { hip: [-0.6, 30.6], lean: -1, curl: 6, an: [11.4, 32], af: [12, 39], ...GRIP, orb: 2.6 }),
    k(3, swell(4.2, { hip: [-1, 30.2], lean: -3, an: [10.4, 31.6], af: [13.6, 41], fn: [6.4, 0, 0], ff: [-5, 0, 0], open: 0.4, ca: -10 })),
    k(4, swell(5.8, { reach: 1, hip: [-1.4, 29.8], lean: -5, an: [9.8, 31.4], af: [14.8, 44], open: 0.8 })), k(9, swell(7.2, { reach: 1 })), k(9, swell(7.8, { reach: 1, hip: [-2.2, 29], lean: -7, an: [8.8, 30], af: [15.4, 47], hy: -0.4, ca: -30 })),
    k(3, { hip: [1, 29.6], lean: 6, curl: 8, an: [14.4, 30.2], af: [20.6, 44.4], ...GRIP, reach: 1, orb: 7.4, orbAt: [20, 37.6], fn: [9, 2, -10], ff: [-6.6, 0, 6], open: 0.6 }),
    k(3, { hip: [4, 28.4], lean: 15, curl: 9, an: [23.4, 34], nh: 'push', af: [22.6, 40.4], fh: 'push', farOver: 1, fire: 0, fn: [12, 0, 0], ff: [-7, 0, 20] }),
    k(3, { hip: [4.4, 28.2], lean: 16, curl: 9, an: [23.6, 33], nh: 'push', af: [23, 39.4], fh: 'push', farOver: 1, fire: 0, fn: [12, 0, 0], ff: [-7, 0, 22] }),
    k(4, { hip: [3.6, 28.8], lean: 12, curl: 8, an: [21, 32], nh: 'open', af: [18, 35], fh: 'fist', fire: 0, fn: [11, 0, 0], ff: [-6.4, 0, 14] }),
    k(4, { hip: [2, 30], lean: 6, curl: 6, an: [17, 32], nh: 'cup', af: [11, 31], fire: 0, fn: [8.4, 1, -6], ff: [-5, 0, 4] }),
    k(4, { hip: [0.8, 30.6], lean: 2, curl: 4, an: [14, 32.4], fn: [6, 0, 0], ff: [-4, 0, 0], fh1: 5 }), k(4, { hip: [0.2, 31], fh1: 8 }),
  ]) },
  // a pot off his belt, held out with its wick to the fire till it spits (held); then he stoops and bowls it along the floor
  toss: { ev: { 7: 'pot' }, keys: spring([
    k(3, { hip: [-0.4, 30.6], curl: 6, an: [11, 36], af: [4, 26], fh: 'fist', farOver: 1 }), k(3, { hip: [-0.8, 30.6], lean: -1, curl: 4, an: [9, 38], af: [12, 29], pots: 1, pot: 0.5, farOver: 1 }),
    k(4, { hip: [-1.2, 30.4], lean: -3, curl: 4, an: [9.4, 36.6], af: [18.6, 34], pots: 1, pot: 1, farOver: 1, fn: [6.4, 0, 0], ff: [-5, 0, 0], ca: -8 }),
    k(9, { hip: [-1.6, 30.2], lean: -4, curl: 5, an: [10.4, 36], af: [20, 35.6], pots: 1, pot: 2, farOver: 1, fn: [7, 0, 0], ff: [-5.6, 0, 0], fl: 3, fh1: 12, ca: -10 }), k(9, { hip: [-2, 30], lean: -5, curl: 6, an: [10, 36.6], af: [20.4, 36.6], pots: 1, pot: 2, farOver: 1, fn: [7, 0, 0], ff: [-5.6, 0, 0], fl: 3.4, fh1: 13, hy: -0.4, ca: -12 }),
    k(3, { hip: [-1, 28], lean: 8, curl: 10, an: [15, 32], af: [6.4, 22], pots: 1, pot: 2, farOver: 1, potAt: [1, 5], fn: [8, 0, 0], ff: [-6.4, 0, 0] }),
    k(3, { hip: [0, 25], lean: 27, curl: 13, head: 'down', an: [13, 24], nh: 'fist', fire: 0, af: [7, 14.6], pots: 1, pot: 2, farOver: 1, potAt: [-1, 5], fn: [10, 0, 0], ff: [-8, 0, 12] }),
    k(3, { ...REAR, an: [10, 18], af: [21.6, 6], fh: 'open', farOver: 1, fn: [13, 0, 0], ff: [-10, 0, 30] }), k(4, { ...REAR, hip: [2.6, 22.2], an: [10, 18], af: [24.6, 11], fh: 'open', farOver: 1, fn: [13, 0, 0], ff: [-10, 0, 32] }),
    k(4, { hip: [2, 25], lean: 32, curl: 12, head: 'down', pots: 1, an: [12, 21], nh: 'fist', fire: 0, af: [20, 18], fh: 'open', fn: [11.6, 0, 0], ff: [-8, 0, 18] }), k(4, { hip: [1.2, 28], lean: 18, curl: 9, pots: 1, slide: [1.8, -5], an: [14.4, 29], fire: 0, af: [13, 25], fn: [9, 0, 0], ff: [-6, 0, 6] }),
    k(4, { hip: [0.6, 30], lean: 8, curl: 6, pots: 2, an: [13.8, 32], fh1: 5, fn: [6.8, 1, -6], ff: [-4.6, 0, 0] }), k(4, { hip: [0.2, 30.8], lean: 2, curl: 4, pots: 2, fh1: 8 }),
  ]) },
  // the arm goes up alight from the sleeve's end and round, and the fire stands up out of the floor all about him; then it is
  // spent, and he is bent double over a dark arm
  ring: { keys: spring([
    k(3, { hip: [-1, 30], lean: -3, curl: 4, an: [-14, 38], bn: -1, fire: 2, armOut: 1, af: [9, 34], fh: 'open', open: 0.6 }),
    k(4, { hip: [-2, 29.4], lean: -10, curl: 0, head: 'up', an: [-16, 53], bn: -1, fire: 3, armOut: 1, af: [15, 40], fh: 'open', fn: [7, 0, 0], ff: [-6, 0, 0], open: 1, ca: -14 }),
    k(4, { hip: [1, 28.4], lean: 8, curl: 8, an: [20, 33], fire: 3, armOut: 1, af: [15, 38], fh: 'open', fn: [8, 0, 0], ff: [-7, 0, 0], open: 1, ring: [0, 0, 13], fl: -4, ca: -14 }),
    k(5, { hip: [0, 29], lean: 1, curl: 3, an: [16.4, 40], fire: 3, armOut: 1, af: [16, 31], fh: 'open', fn: [8, 0, 0], ff: [-7, 0, 0], open: 1, ring: [0, 0.3, 21], ca: -10 }),
    k(5, { hip: [0, 29.4], lean: -3, curl: 0, head: 'up', an: [-11, 57.4], bn: -1, fire: 3, armOut: 1, af: [19, 34], fh: 'open', fn: [8, 0, 0], ff: [-7, 0, 0], open: 1, ring: [0, 0.6, 24], ca: -8 }),
    k(5, { hip: [0, 29.2], lean: -2, curl: 1, head: 'up', an: [-12, 57], bn: -1, fire: 3, armOut: 1, af: [18.6, 33], fh: 'open', fn: [8, 0, 0], ff: [-7, 0, 0], open: 1, ring: [0, 0.9, 20], ca: -8 }),
    k(6, { hip: [0, 27.6], lean: 16, curl: 14, head: 'level', an: [18, 32], nh: 'limp', fire: 0, armOut: 1, af: [6, 28], fn: [8, 0, 0], ff: [-7, 0, 0], open: 0.4, spent: 1 }),
    k(10, { hip: [-1.4, 25.6], lean: 44, curl: 26, head: 'spent', ca: -10, an: [16, 13], nh: 'limp', fire: 0, armOut: 1, af: [12, 17.6], fh: 'fist', fn: [8.4, 0, 0], ff: [-7, 0, 0] }),
    k(10, { hip: [-1.4, 24.8], lean: 47, curl: 27, head: 'spent', an: [16, 11.6], nh: 'limp', fire: 0, armOut: 1, af: [12, 17], fh: 'fist', fn: [8.4, 0, 0], ff: [-7, 0, 0] }),
    k(6, { hip: [-0.6, 28.4], lean: 20, curl: 13, head: 'down', an: [15, 26], nh: 'limp', fire: 0, af: [9, 26], fn: [7, 0, 0], ff: [-5, 0, 0] }),
  ]) },
  hurt: { keys: spring([
    k(3, { hip: [-2, 30.4], lean: -12, curl: -6, head: 'wince', an: [14, 37], nh: 'open', fire: 0, af: [-6, 40], bf: -1, fh: 'open', fn: [6, 3, -16], ff: [-7, 0, 0], open: 0.5, spit: [18, 40, 4, 80, 190, 5] }),
    k(4, { hip: [-4, 28.8], lean: -17, curl: -5, head: 'wince', an: [12, 40], nh: 'open', fire: 0, af: [-10, 42], bf: -1, fh: 'open', fn: [4, 2, -14], ff: [-10, 0, 0], open: 0.7, spit: [18, 44, 4, 80, 190, 10] }),
    k(5, { hip: [-3.4, 27.4], lean: 14, curl: 17, head: 'spent', an: [11, 26], nh: 'fist', fire: 0, af: [10, 30], fn: [4, 0, 0], ff: [-9.6, 0, 0] }), k(5, { hip: [-1.4, 29.8], lean: 6, curl: 9, an: [12.4, 30], fire: 1, fh1: 6, fn: [5, 0, 0], ff: [-6, 0, 0] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [0, 24.4], lean: 16, curl: 10, head: 'down', an: [15, 26], fn: [6, 0, 0], ff: [-6, 0, 10], ca: 8 }), k(8, { hip: [0, 33], lean: 3, curl: 1, head: 'up', an: [14, 38], af: [-8, 42], bf: -1, fh: 'open', fn: [5, 6, 10], ff: [-5, 3, 36], open: 0.6, ca: 20 }),
    k(8, { hip: [0, 32], lean: 0, curl: 5, head: 'level', an: [14, 40], af: [-9, 43], bf: -1, fh: 'open', fn: [7, 4, -10], ff: [-3, 8, 16], open: 1, ca: -44 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [0, 22.6], lean: 20, curl: 12, head: 'down', an: [15, 22], fn: [8, 0, 0], ff: [-8, 0, 8], open: 1, ca: -34, dust: [[-15, 3], [16, 3]] }), k(6, { hip: [0, 27.6], lean: 9, curl: 8, an: [14, 28], fn: [7, 0, 0], ff: [-6, 0, 0], open: 0.4 }),
  ]) },
  // struck, his own fire gets away from him: it swells between his hands and bursts, and throws him down on his back at his
  // length, the hood on him, the cape under him; the last of it burns a while in his palm and goes out
  death: { keys: spring([
    k(4, { hip: [-2.6, 30], lean: -10, curl: 0, head: 'wince', an: [9, 32], af: [15, 44], ...GRIP, orb: 5, fn: [5, 2, -12], ff: [-7, 0, 0], open: 0.5 }), k(4, { hip: [-3, 29], lean: -8, curl: 4, head: 'level', an: [7.6, 31], af: [15.6, 47], ...GRIP, orb: 9, orbAt: [16, 38], fn: [5, 0, 0], ff: [-8, 0, 0], open: 1, ca: -30 }),
    k(4, { hip: [-6, 29], lean: -24, curl: -6, head: 'wince', an: [9, 46], nh: 'open', af: [-10, 47], bf: -1, fh: 'open', farOver: 0, orb: 11, burst: 1, orbAt: [15, 36], fn: [5, 6, -30], ff: [-8, 0, 0], open: 1, ca: -46, spit: [15, 36, 7, -20, 220, 17], armOut: 1 }),
    k(5, { hip: [-9, 20], lean: -42, curl: -4, head: 'wince', an: [2, 44], nh: 'open', fire: 0, af: [-20, 42], bf: -1, fh: 'open', fn: [6, 8, -40], ff: [-3, 3, -10], open: 1, ca: -20, armOut: 1 }),
    k(5, { hip: [-10, 11], lean: -66, curl: 0, head: 'fall', hq: 3, fall: 1, sa: -62, an: [-6, 30], nh: 'open', fire: 0, af: [-28, 26], bf: -1, fh: 'open', fn: [13, 15, -60], ff: [9, 9, -50], armOut: 1 }),
    k(5, { hip: [-11, 8], lean: -88, curl: 0, head: 'out', hq: 3, lie: 2.4, sa: -84, an: [-12, 18], nh: 'open', fire: 0, af: [-30, 16], bf: 1, fh: 'open', nofar: 1, fn: [17, 7, -76], ff: [15, 4, -76], armOut: 1, dust: [[-40, 3.4], [-14, 3], [20, 3]] }),
    ...[[5, 6], [6, 5], [7, 5], [17, 5]].map(([d, y], i) => k(d, { hip: [-11, 7.4 - (i ? 0.4 : 0)], lean: -89, curl: 0, head: 'out', hq: 3, lie: 1, sa: -89, an: [-8, y], nh: 'cup', fire: i < 2 ? 1 : 0, fh1: [9, 6][i], palm: [2.6, -2], af: [-32, y], bf: 1, fh: 'fist', nofar: 1, fn: [18.6, 1, -80], ff: [15.6, 0.8, -72], armOut: 1 })),
  ]) },
};
