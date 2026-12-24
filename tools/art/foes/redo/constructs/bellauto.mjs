// The Bell Automaton, remade: a church bell that got down and walks. Green has run down the bronze from its crown, a band of cast work goes round its
// waist, there is a slot in it with something red looking out, and three steel legs under the lip; the clapper hangs between them like a tongue.
import { clay, egg, ball, bar, box, ring, join, cut, lathe3, STUFF, PAL, INK, stage, bakeTable, casts, S, TAU, lerp, clamp, turn3, go, mul, stride, frame3, limb } from '../small/_small.mjs';
import { whip } from '../small/_dead.mjs';
const { ENV, FOES_GARRISON: G, FOES_ELEMENTS: FE, HERO } = PAL, BR = G.brass, ST = G.steel, VG = G.teal, EY = G.ember, IR = G.black, RM = [BR, ST, VG, EY, IR];
export const K = { w: 14, h: 64, back: -80 };
const PROF = [[0, 16], [-1.6, 16.2], [-3.4, 14.8], [-8, 12.6], [-15, 11.2], [-25, 10.2], [-30, 8.6], [-33.4, 5], [-34.2, 2]], OUT = lathe3(PROF, 1), IN = lathe3([[2, 14.6], [-3, 12.6], [-9, 10.4], [-15, 9], [-24, 7.6], [-26, 3]], 1);
const REST = [[15, 0], [-15, 0], [3, 0]];
// p: x, up the lip off the floor; tl [turn, nod, lean] of the bell; f [[x, up] near front, near back, far]; cl how the clapper swings (degrees, + ahead), cr how much
// of it is out; ey 0..2; lid the slot shut; tuck the legs drawn in; ring how hard it is sounding; cut; bits
export const paint = (st, f, p) => {
  const c = clay(st), X = p.x || 0, up = p.up ?? 17, [tt = 0, nod = 0, ln = 6] = p.tl || [], T = frame3([X, -up, 0], [24 + tt, nod, ln]), feet = p.f || REST, ey = p.off ? 0 : p.ey ?? 1;
  const leg = (i) => { const z = i === 2 ? -11 : 10, A = T.p([[8, -8, 0][i], 0.6, i === 2 ? -9 : 8.4]), [fx, fu, fz = z, tw = 0] = feet[i], B = [X + fx, -fu - 1.6, fz], out = i === 0 ? [1, -0.5, 0.3] : i === 1 ? [-1, -0.5, 0.3] : [0.5, -0.4, -1], far = i === 2, d = far ? -2 : 0;
    const q = limb(c, A, B, [10.4, 13.6], p.kn ? p.kn[i] : out, [2.7, 2.5, 1.6], { R: ST, d: d - 1, th: STUFF.metal, id: 4 + i * 4, ramps: RM, ghost: true, tone: ({ x, y }) => 0 });
    c.body({ f: join(0.2, egg([0, 0, 0], [3.4, 3.4, 2.6]), ball([0, 0, 2.2], 1.4)), at: q.J, mid: [0, 0, 0], r: 5, R: BR, d: far ? -2 : 0, th: STUFF.metal, id: 5 + i * 4, ramps: RM });
    c.body({ f: join(0.3, box([1.4, 0.2, 0], [4, 1.3, 2.4], 0.8), egg([-0.4, -1.4, 0], [2.2, 1.8, 2])), at: q.B, turn: [i === 1 ? 160 : 20, tw], mid: [1, 0, 0], r: 6, R: ST, d: far ? -3 : -1, th: STUFF.metal, id: 6 + i * 4, ramps: RM }); return q; };
  if (!p.tuck) leg(2);
  // the clapper: an iron rod from high inside it, and the ball
  const a = ((p.cl || 0) * Math.PI) / 180, L = 23 + (p.cr || 0), o = T.p([0, -18, 0]), dir = [S(a), Math.cos(a), 0], bl = o.map((v, i) => v + dir[i] * L);
  if (!p.tuck) { c.body({ f: bar(o, bl, 1.3, 1.6), at: [0, 0, 0], mid: o.map((v, i) => (v + bl[i]) / 2), r: L / 2 + 3, R: IR, d: 0, th: STUFF.metal, id: 20, ramps: RM }); c.body({ f: join(0.6, ball([0, 0, 0], 4.2), bar([0, 0, 0], dir.map((v) => v * 5.4), 2, 1.5)), at: bl, mid: [0, 0, 0], r: 7.4, R: IR, d: 1, lo: 1, th: STUFF.metal, id: 21, ramps: RM }); }
  // the bell
  const crk = (x, y) => Math.abs(x - 7.4 + S(y * 0.9) * 1.1 + (y + 8) * 0.18) < 0.5 && y > -11.4 && y < 1;
  c.body({ f: cut(0.5, OUT, IN), at: T.at, M: T.M, mid: [0, -16, 0], r: 24, R: BR, d: -1, lo: 0, th: STUFF.metal, id: 30, ramps: RM, tone: ({ x, y, z }) => {
    const r = Math.hypot(x, z), ang = Math.atan2(z, x), w = ang * 11; if (r < 14.4 + Math.min(0, y) * 0.42 - 1.4 && y > -30) return { R: IR, d: -2 };
    if (crk(x, y) && z > 0) return { c: INK };
    // the slot, and what looks out of it
    if (Math.abs(ang - 0.42) < 0.98 && Math.abs(y + 19.6) < 2.9) { const in0 = Math.abs(ang - 0.42) < 0.82 && Math.abs(y + 19.6) < 1.7; if (!in0) return 1; if (p.lid) return { R: ST, d: Math.abs(y + 19.4) < 0.5 ? -2 : 0 }; return { c: ey > 0 && Math.abs(ang - 0.55 - (p.lk || 0) * 0.16) < (ey > 1.4 ? 0.34 : 0.22) && Math.abs(y + 19.4) < 1.15 ? EY[ey > 1.4 ? 5 : 4] : INK }; }
    if (Math.abs(y + 3.8) < 0.5 || Math.abs(y + 8.6) < 0.5 || Math.abs(y + 14.4) < 0.5 || Math.abs(y + 25.4) < 0.5) return -2;
    if (y < -9.2 && y > -13.8) { const u = ((w + 90) % 7) - 3.5, v = y + 11.5; return Math.abs(Math.abs(u) - 1.9 + Math.abs(v) * 0.6) < 0.62 || (Math.abs(u) < 0.6 && Math.abs(v) < 1.6) ? 1 : -1; }   // the cast work
    const run = S(w * 0.62 + 1.3) + S(w * 1.7) * 0.5, len = -31 + 10 * (run + 0.4); if (run > 0.35 && y < len && y > -33) return { R: VG, d: 0 };
    return y > -1.4 ? 1 : 0; } });
  // the crown it hung by: two loops and the pin through them
  const cr = T.p([0, -34, 0]); c.body({ f: join(0.4, ring([0, -3.6, 0], 4, 1.35, [0, 0, 90]), ring([0, -3.2, 0], 3.4, 1.2, [90, 0, 90]), egg([0, 0.4, 0], [4.6, 1.8, 4.6])), at: cr, M: T.M, mid: [0, -2.6, 0], r: 8, R: BR, d: 0, lo: 0, th: STUFF.metal, id: 34, ramps: RM });
  if (!p.tuck) { leg(1); leg(0); }
  for (const [x, y, r] of p.bits || []) c.body({ f: ball([0, 0, 0], r), at: [x, -y, 16], mid: [0, 0, 0], r: r + 1, R: BR, d: 0, th: STUFF.metal, id: 60, ramps: RM });
  const { box: b } = c.bake(); return { after: p.cut && whip(st, [o[0], o[1]], L + 6, 90 - (p.cl || 0) + p.cut, 90 - (p.cl || 0) + 3, [HERO.smear[3], HERO.smear[2], HERO.smear[1]]), lies: p.lies, body: p.lies ? undefined : [Math.max(-15, b[0]), Math.max(-58, b[1]), 30, 54], keep: (q) => q === EY[4] || q === EY[5] };
};
const gait = (i) => { const t = i / 6, a = [0, 1, 2].map((k) => { const v = stride(t + k / 3, 6.7, 5, 0.667); return [v[0], -v[1]]; }); return { up: 17 + (i & 1) * 0.9, f: [[14 + a[0][0], a[0][1]], [-13 + a[1][0], a[1][1]], [2 + a[2][0], a[2][1]]], cl: S((i / 6) * TAU) * 14, tl: [0, S((i / 6) * TAU) * 2, 6] }; };
const WIDE = [[17, 0], [-18, 0], [2, 0]];
const wave = (tn, o = {}) => ({ up: 16.4, f: WIDE, tl: [0, tn, 6], ...o });
const TABLE = {
  idle: { loop: true, sfx: {}, keys: [[14, { cl: -5 }], [13, { up: 16.4, cl: 0 }], [14, { up: 16, cl: 5, lk: 1 }], [13, { up: 16.4, cl: 0, lk: 1 }]] },
  walk: { loop: true, speed: 0.667, sfx: { 0: 'step', 2: 'step', 4: 'step' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, gait(i)]) },
  // it rocks right back with the clapper held off, and then it is let go: the note goes out along the floor
  ring: { tell: [1, 'glint', 22, [6, -24, 10, 10]], sfx: { 0: 'creak' }, ev: { 2: 'ring', 4: 'dong' }, pt: { 2: [18, 0], 4: [18, 0] }, keys: [[8, wave(-9, { cl: -20 })], [16, wave(-19, { cl: -30, cr: 0, ey: 2, up: 17 })], [4, wave(15, { cl: 30, ey: 2, up: 15 })], [6, wave(8, { cl: -14 })], [6, wave(-8, { cl: -26 })], [6, wave(6, { cl: 20 })], [14, wave(0, { cl: 4 })]] },
  // gathered; up; and mouth down over the mark
  heave: { tell: [1, 'heavy', 34, [0, -52, 10, 10]], sfx: { 0: 'creak' }, keys: [[7, { up: 12, f: WIDE }], [14, { up: 8, f: [[20, 0], [-21, 0], [2, 0]], ey: 2, tl: [0, -4, 6], cl: 0, cr: -10 }], [13, { up: 7.4, f: [[20, 0], [-21, 0], [2, 0]], ey: 2, tl: [0, -3, 6], cl: 0, cr: -10 }]] },
  toll: { sfx: { 0: 'jump' }, keys: [[10, { up: 20, f: [[9, 6, 10, 50], [-9, 6, 10, 50], [2, 7, -10, 50]], cl: 0, ey: 2 }], [60, { up: 15, f: [[17, 9, 10, -20], [-17, 9, 10, -20], [6, 12, -12, 0]], cl: 0, cr: -4, ey: 2 }]] },
  spent: { loop: true, sfx: {}, keys: [[13, { up: 4.4, f: [[23, 0], [-24, 0], [6, 0]], tl: [0, 5, 6], cl: 0, cr: -14, ey: 0.4 }], [13, { up: 4, f: [[23, 0], [-24, 0], [6, 0]], tl: [0, -4, 6], cl: 0, cr: -14, ey: 0.4 }]] },
  // new: up on its back legs with its mouth to him, the clapper drawn away behind; then it is thrown out on the end of its rod
  lick: { tell: [1, 'heavy', 34, [8, -28, 10, 10]], sfx: { 0: 'creak', 3: 'swingHeavy' }, hit: { 3: [6, -40, 34, 30], 4: [6, -34, 36, 28] }, keys: [[7, { up: 18, f: WIDE, tl: [0, -12, 6], cl: -20 }], [17, { up: 21, f: [[12, 7, 10, 30], [-15, 0], [0, 0]], tl: [0, -40, 6], cl: 10, cr: -3, ey: 2 }], [17, { up: 21, f: [[12, 8, 10, 30], [-15, 0], [0, 0]], tl: [0, -43, 6], cl: 4, cr: -3, ey: 2 }], [3, { up: 19, f: [[14, 2, 10, 10], [-15, 0], [1, 0]], tl: [0, -26, 6], cl: 62, cr: 13, ey: 2, cut: 44 }], [7, { up: 18, f: WIDE, tl: [0, -16, 6], cl: 58, cr: 12, ey: 2 }], [8, { up: 16, f: WIDE, tl: [0, -4, 6], cl: 24, cr: 2 }], [14, { up: 15.4, f: WIDE, cl: -10 }]] },
  // it sits down, mouth to the floor, and the slot is shut
  guard: { sfx: { 0: 'clank' }, keys: [[4, { up: 9, f: [[14, 0], [-14, 0], [3, 0]], cl: 0, cr: -12 }], [14, { up: 0.4, tuck: 1, lid: 1, tl: [0, 0, 4] }], [14, { up: 0.4, tuck: 1, lid: 1, tl: [0, 0, 4] }], [5, { up: 9, f: [[14, 0], [-14, 0], [3, 0]], cl: 0, cr: -12 }]] },
  jolt: { sfx: { 0: 'clang' }, keys: [[4, { x: -2, up: 0.8, tuck: 1, lid: 1, tl: [0, -7, 4], bits: [[17, 30, 1.2]] }], [5, { up: 0.4, tuck: 1, lid: 1, tl: [0, 3, 4] }], [5, { up: 8, f: [[14, 0], [-14, 0], [3, 0]], cl: 6, cr: -12 }]] },
  hurt: { sfx: { 0: 'clang' }, keys: [[5, { x: -3, up: 15, f: [[20, 0], [-14, 0], [6, 0]], tl: [6, -24, 6], cl: 40, ey: 0.4, bits: [[14, 40, 1.2], [18, 34, 0.9]] }], [9, { x: -1, up: 15.6, tl: [2, -8, 6], cl: -20 }]] },
  jump: { sfx: { 0: 'creak' }, keys: [[6, { up: 11, f: WIDE, cr: -8 }], [8, { up: 20, f: [[9, 6, 10, 50], [-9, 6, 10, 50], [2, 7, -10, 50]], cl: -10 }], [8, { up: 19, f: [[14, 2, 10, 20], [-14, 2, 10, 20], [4, 4, -11, 20]], cl: 14 }]] },
  land: { sfx: { 0: 'thud' }, keys: [[5, { up: 9, f: WIDE, cr: -10, cl: 0 }], [7, { up: 15, f: WIDE, cl: 8 }]] },
  // the legs go, one and then the others; it comes down on its side and rolls a little, and the light goes out of the slot
  death: { sfx: { 0: 'clang', 2: 'slam', 3: 'clank' }, keys: [[6, { x: -3, up: 14, f: [[19, 0], [-16, 0], [6, 0]], tl: [6, -22, 6], cl: 44, ey: 2, bits: [[14, 40, 1.2]] }], [7, { x: 0, up: 11, f: [[22, 0], [-22, 0], [-6, 0]], tl: [0, 28, 6], cl: -30, ey: 1 }], [5, { x: -4, up: 14, f: [[8, 4, 10, 30], [-24, 0], [-12, 2]], tl: [0, 66, 6], cl: -40, ey: 0.4 }], [7, { x: -8, lies: 1, up: 15.6, f: [[-16, 6, 10, 70], [-22, 1, 12, 60], [-18, 14, -8, 60]], tl: [0, 96, 4], cl: -66, cr: 2, off: 1, bits: [[-30, 4, 1.4]] }], [7, { x: -8, lies: 1, up: 15.6, f: [[-22, 2, 10, 80], [-25, 1, 12, 60], [-23, 13, -8, 60]], tl: [0, 88, 4], cl: -74, cr: 2, off: 1 }], [44, { x: -8, lies: 1, up: 15.6, f: [[-22, 1.6, 10, 80], [-25, 1, 12, 60], [-24, 11, -8, 60]], tl: [0, 91, 4], cl: -72, cr: 2, off: 1 }]] },
};
// the note, going out along the floor: three curls of it standing on the flags, the first the tallest, two px in the belly and one at the ends, each with a break in it that runs up as it goes; light, so no ink
const note = (i) => { const s = stage({ w: 12, h: 24, n: 4 }, { name: 'wave', j: i }), o = s.P([0, 0]).map(Math.round), L = s.frame.img, g = [0, 1, 2, 1][i]; for (const [x, h, w, cs] of [[8, 20 + g, 6, [BR[6], BR[5]]], [2, 14 + g, 4.4, [BR[5], BR[4]]], [-3, 8 + (g >> 1), 3, [BR[4], BR[3]]]]) for (let y = 0; y <= h; y++) { const t = (y / h) * 2 - 1, b = (y + h - i * 3) % h; if (b > 1 && b < 3.5 && h > 9) continue; const X = Math.round(x - w + Math.sqrt(1 - t * t * 0.96) * w); L.px(o[0] + X, o[1] - 1 - y, cs[0]); if (Math.abs(t) < 0.72) L.px(o[0] + X - 1, o[1] - 1 - y, cs[1]); if (Math.abs(t) > 0.8) L.px(o[0] + X - 1, o[1] - 1 - y, cs[1]); } return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { wave: [0, 1, 2, 3].map(note) } });
void ENV; void FE; void lerp; void clamp; void mul; void turn3;
