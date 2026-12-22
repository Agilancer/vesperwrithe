// The Roof-runner: low, coiled, all spring. A teal hood whose long tail lies down his back, nothing in the hood but a glint; a
// teal scarf, a close slate jack, a green cloth at his shoulder, tan bracers, a short skirt with a blue hem, soft boots bound
// for climbing, a coil of line and a hook on his hip, and a slim blade held out low before him.
import { lay, face, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, rag, hem, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, R, INK, PAL, SKIN, LEATHER, BOOT, GOLD, NIGHT, STEEL, ROPE, TEAL, BLUE, down, cloth, pair, leg, hands, blade, bent, glint, HOSE, parse, DUST, OCHRE, headOn, k, stride, springs, arc, jab, angOf, bakeClips, finishTable, lerp, SMEAR } from './_thieves.mjs';
import { ROOF as HEAD } from './_faces.mjs';
export const K = { w: 7, h: 50 };
export const B = { TH: 13.8, SH: 13, UA: 10, FA: 9.6 };
const JACK = [PAL.PHOBOS.hose[0], ...PAL.PHOBOS.ash.slice(1, 5)], LEAF = PAL.PHOBOS.forest, TAN = PAL.FOLK.apron, MITT = PAL.PHOBOS.ochre;
const HAND = hands(MITT, 2, MITT, 3), FHAND = hands(MITT, 1, MITT, 2);
const TH = parse(`
  --..+...
  ---..++.
  .--..++.
  -.--..+.
  ..--..+.
  -..--...
  --...++.`);
const SM = parse(`
  -...+.
  --..+.
  .--.+.
  ..--..`);
const WRAP = (L, g, fm, far) => { const M = far ? down(LEATHER, 1) : LEATHER, u = sub(g.an, g.kn); for (const s of [0.42, 0.62, 0.82]) { const c = add(g.kn, u, s); L.line(R(c[0]) - 3, R(c[1]) + 1, R(c[0]) + 2, R(c[1]) - 1, M[5]); L.line(R(c[0]) - 3, R(c[1]) + 2, R(c[0]) + 2, R(c[1]), M[1]); } const q = fm(1, 1), r = fm(5, -2.4); L.line(R(q[0]), R(q[1]), R(r[0]) - 1, R(r[1]), M[1]); };
const LEG = {
  cloth: TEAL.slice(0, 5), ci: 2, thigh: [[0, 4, 4.2], [0.4, 4, 4], [0.78, 3.3, 3.2], [1, 3.3, 3.2]], tmap: TH, kcap: 2.8, foot: 'wrap',
  boot: BOOT, bi: 3, top: 0.3, shaft: [[0, 2.8, 2.6], [0.5, 2.8, 2.4], [1, 2.4, 2.4]], smap: SM, over: WRAP,
};
export const IDLE = { hip: [-4, 23.6], lean: 27, curl: 12, head: 'level', hx: 0, hy: 0, an: [17, 26], nh: 'grip', kn: 99, bn: 1, af: [18, 15], fh: 'pluck', bf: 1, fn: [8, 0, 0], ff: [-13, 0, 26], tw: 0 };
export const TELL = { hip: [-3, 29.6], lean: -4, curl: 4, head: 'level', an: [-6, 62], nh: 'grip', kn: 248, bn: -1, af: [17, 33], fh: 'open', bf: 1, fn: [8, 11, 24], ff: [-4, 0, 0], tw: -1 };
const CROWN = [[-1.2, -9.4], [9.4, -1.2], [1.2, 9.4], [-9.4, 1.2]];   // where the hood's tail leaves it, for each quarter his head is laid over
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-3.8 + p.tw, 13.4), SF = m(4.2 - p.tw, 13.6);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(2 + p.hx, 15.4 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nape: m(-4.4, 14), waist: m(-4.6, 3), tilt: m.tilt, crown: add(m(2 + p.hx, 15.4 + p.hy), CROWN[p.hq || 0]) };
}
// the tail is cloth, not a horn: three creases slantwise over its lit two thirds, always at the same places of it, and the light breaks at each
const CREASE = (s, k, e) => { for (const c of [0.24, 0.47, 0.7]) { const u = (s - c - (k - 0.5) * 0.16) * 29; if (Math.abs(u) < 0.8 && e > -0.3) return e > 0.52 ? -3 : -2; } return s < 0.05 ? -1 : 0; };
const TAIL0 = [[-116, -99, -76, -48, -24, -12], [-62, -46, -34], [-8, 0]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  // the green cloth off his back shoulder, and the skirt's back
  lay(st, (L) => {
    { const [A, Bb] = pair(add(g.nape, [-1, 1.4]), add(g.nape, [2, 4]), tl[1].map((a) => a + 16), 5, 5); cloth(L, onFloor(st, A), onFloor(st, Bb), LEAF, ['222', '1222', '12121'], { ends: [0.8, 1, 0.7] }); }
    { const [A, Bb] = pair(add(g.nape, [-2, 0]), add(g.nape, [1.6, 3]), tl[1], 5.6, 6); cloth(L, onFloor(st, A), onFloor(st, Bb), LEAF, ['454', '34543', '344533', '2445332'], { ends: [0.72, 0.9, 1, 0.84, 0.66] }); }
  }, { sep: INK });
  const farArm = () => lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3, 2.8], [0.5, 2.9, 2.7], [1, 2.4, 2.4]], JACK, 2, { cap0: 2, cap1: 2 }); tube(L, aF.el, aF.wr, [[0, 2.7, 2.6], [0.4, 2.8, 2.5], [1, 2, 2]], TAN, 2, { cap0: 2, mark: ({ s }) => (Math.abs(s - 0.3) < 0.06 || Math.abs(s - 0.7) < 0.06 ? -1 : 0) });
    stamp(L, FHAND[p.fh], aF.wr);
  }, { sep: INK });
  if (!p.farOver) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    // a short skirt split over the near thigh, its hem blue; it falls plumb whatever his back does
    const q = tl[2][0], F = frameAt(m(0, 3), clamp(m.tilt * 0.3 + q * 0.5, -30, 30)), SK = shape(L, F, [[-6, 1], [5.4, 1], [7, -3], [6.8, -7, 1], [2, -5.8], [0.4, -9, 1], [-4, -11.2], [-9.4, -10.6, 1], [-8.4, -5]], TEAL, 2, { planes: [[1, [[-10, 2], [-5, 2], [-6.6, -12], [-11, -12]]], [1, [[-1.6, 0], [0.4, 0], [0.6, -12], [-2, -12]]], [3, [[3, 1], [7, 1], [7.4, -8], [4.4, -7]]], [3, [[-4.4, 0], [-2.6, 0], [-3, -12], [-5.6, -12]]]], lines: [[0, [[-4.6, 0], [-6.8, -11]]], [0, [[0.6, 0], [0.8, -9]]]], under: 0 });
    hem(L, SK, BLUE, [2, 3, 4, 4, 3, 4, 3], F(0, -4)[1]);
    // the jack: quilted slate, buttoned close, crossed by a strap
    shape(L, m, [[-4.8, 14], [-1, 16.4], [4, 15.6], [6.2, 12.4], [6.6, 8.4], [5.4, 4.6], [5.2, 2.6, 1], [-4.8, 2.6, 1], [-5.2, 6.6], [-6, 11]], JACK, 2, { planes: [[1, [[-8, 15], [-2.8, 15], [-2.4, 8], [-3, 1], [-8, 1]]], [3, [[2, 16], [6, 13], [6.8, 8], [5.4, 4], [3.8, 4.4], [4.2, 10]]], [4, [[5.2, 13], [6.6, 11], [6.7, 8.6], [5.8, 9]]]], lines: [[1, [[2.6, 14], [3.6, 9], [2.8, 3]]], [1, [[-4, 10.6], [2.6, 9.4]]], [1, [[-4, 7], [2.8, 6]]]] });
    shape(L, m, [[-3.4, 14.6, 1], [-0.8, 15.4, 1], [6.4, 6.6, 1], [6, 4, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1, back: 0 });
    shape(L, m, [[-5.4, 4.6, 1], [5.8, 4.6, 1], [5.8, 2, 1], [-5.4, 2, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1, back: -1 });
    { const b = m(3.4, 3.4); L.rect(R(b[0]) - 1, R(b[1]) - 1, 3, 3, GOLD[3]); L.px(R(b[0]), R(b[1]), LEATHER[0]); }
  }, { sep: INK });
  // a coil of line on his hip, and the hook at the end of it
  lay(st, (L) => { const c = m(-2.6, 0.4), X = R(c[0]), Y = R(c[1]); for (let y = -5; y <= 5; y++) for (let x = -4; x <= 4; x++) { const r = Math.hypot((x + 0.5) / 4.2, (y + 0.5) / 5); if (r > 1 || r < 0.42) continue; const u = Math.atan2(y, x) * 4; L.px(X + x, Y + y, ROPE[clamp(3 + (r > 0.72 ? (x > 0 || y < -2 ? 1 : 0) : -1) - (Math.sin(u) > 0.5 ? 1 : 0), 1, 4)]); } for (const [x, y] of [[-3, -2], [2, 1], [-2, 3], [1, -4]]) { L.px(X + x, Y + y, ROPE[1]); L.px(X + x + 1, Y + y - 1, ROPE[1]); } L.rect(X - 1, Y - 6, 2, 3, LEATHER[4]); }, { sep: INK });
  // the scarf wound at his throat
  lay(st, (L) => shape(L, m, [[-5.6, 12.6], [-5, 16], [-1, 17.6], [4.6, 17], [8, 14.6], [7.6, 11.8], [4, 11.4], [0, 12.2], [-3, 11.4]], TEAL, 3, { planes: [[2, [[-7, 18], [-2.4, 18], [-1.6, 11], [-7, 10]]], [4, [[3, 17.4], [8, 15.4], [8, 13.6], [3.6, 14.4]]]], lines: [[1, [[-4.6, 14], [1, 14.8], [7.4, 13.2]]]], under: -1 }), { sep: INK });
  headOn(st, HEAD, p, g.nk);
  // the hood runs up to a point, turns over and lies down his back: one long tail with a knot at the end of it
  lay(st, (L) => bent(L, g.crown, tl[0], 4.8, [1.6, 2.1, 3.2, 2.9, 2.3, 1.8, 1.2], TEAL, 2, CREASE), { sep: INK, cast: 0 });
  if (p.farOver) farArm();
  if (p.kn !== null) lay(st, (L) => { blade(L, add(aN.wr, [1, -0.4]), p.kn, 19, { wide: 2, from: 3, gl: p.gl }); const u = dir(p.kn), c = add(aN.wr, u, 3.2), n = [u[1], -u[0]]; L.line(R(c[0] + n[0] * 2), Math.floor(c[1] + n[1] * 2), R(c[0] - n[0] * 2), Math.floor(c[1] - n[1] * 2), GOLD[3]); }, { sep: INK });
  lay(st, (L) => {
    tube(L, aN.el, aN.wr, [[0, 2.8, 2.7], [0.4, 3.1, 2.7], [1, 2.2, 2.2]], TAN, 4, { cap0: 2.4, mark: ({ s }) => (Math.abs(s - 0.26) < 0.07 || Math.abs(s - 0.66) < 0.07 ? -2 : 0) });
    tube(L, aN.sh, aN.el, [[0, 3.1, 3.1], [0.5, 3, 2.8], [1, 2.5, 2.5]], JACK, 3, { cap0: 2, cap1: 2.4 });
    // a brass cap on the shoulder, where the green cloth is pinned
    const F = frameAt(aN.sh, m.tilt * 0.4); shape(L, F, [[-4, -1.6], [-3.4, 2], [-0.4, 3.8], [3, 2.6], [4, -0.6], [2, -2.8], [-2, -3]], GOLD, 2, { planes: [[1, [[-6, 1], [-1.6, 0.6], [-1.6, -4], [-6, -4]]], [3, [[-0.4, 4], [4, 3], [4, 0], [0.8, 0.6]]]], lines: [[4, [[0.8, 2.8], [2.6, 1.6]]]], top: 1, under: -1 });
  }, { sep: INK });
  lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), { sep: INK });
  if (p.loose) lay(st, (L) => { const q = P([p.loose[0], -p.loose[1]]), a = p.loose[2], u = dir(a), n = [u[1], -u[0]], c = add(q, u, 3.2); tube(L, add(q, u, -3.4), add(q, u, 3), [[0, 1.3, 1.3], [1, 1.2, 1.2]], LEATHER, 3, { cap0: 0.6, cap1: 0 }); blade(L, q, a, 19, { wide: 2, from: 3 }); L.line(R(c[0] + n[0] * 2), Math.floor(c[1] + n[1] * 2), R(c[0] - n[0] * 2), Math.floor(c[1] - n[1] * 2), GOLD[3]); }, { sep: INK });
  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => STEEL.slice(2).includes(c) || c === GOLD[3] || c === PAL.ENV.moon[2], hold: (c) => BLUE.includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.fx ? (im) => p.fx(im, g) : 0, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
TELL.fx = (im, g) => glint(im, add(add(g.aN.wr, [1, -0.4]), dir(TELL.kn), 17), 3);
export const POSES = { IDLE, TELL };
// ---- what he does
const hung = springs(rig, IDLE, [{ at: 'crown', rest: TAIL0[0], k: 0.17, g: 0.06, c: 0.2, l: 8, f: 0.25 }, { at: 'nape', rest: TAIL0[1], k: 0.2, g: 0.12, c: 0.26, l: 9, f: -0.7 }, { at: 'waist', rest: TAIL0[2], k: 0.2, g: 0.2, c: 0.24, l: 9, f: 0 }]);
// its last third has no life of its own: it hangs from the rest
const limp = (t) => t.map((a, i) => (i < 3 ? a : lerp(a, clamp(a, -14, 14), [0, 0, 0, 0.12, 0.34, 0.6][i]))), spring = (keys, loop) => hung(keys, loop).map((c, j) => (keys[j].p.tails ? c : { ...c, p: { ...c.p, tails: [limp(c.p.tails[0]), ...c.p.tails.slice(1)] } }));
const tipOf = (a, n = 18) => (g) => add(add(g.aN.wr, [1, -0.4]), dir(a), n), twinkle = (a, r = 3) => (im, g) => glint(im, tipOf(a, 17)(g), r);
const HURT = { hip: [-5, 24], lean: -20, curl: -10, head: 'shut', an: [3, 25], kn: 62, af: [13, 26], fh: 'open', bf: 1, fn: [8, 5, -22], ff: [-8, 0, 0], tw: -1.4, tails: [[-138, -116, -88, -56, -26, -8], [-30, -22, -14], [-8, 0]] };
const FLAT = { hip: [-9, 12], lean: 50, curl: 16, head: 'level', an: [-20, 25], nh: 'grip', kn: 246, bn: -1, af: [17, 3], fh: 'pluck', bf: 1, fn: [5, 0, 0], ff: [-29, 0, 62], tw: -1 };
const clips = {
  // coiled: he breathes, his point draws a small ring in the air, his free hand feels for the ground, and the tail comes after
  idle: { loop: 1, keys: spring([
    k(8, {}), k(6, { hip: [-3.6, 22.8], curl: 13, an: [17.6, 25], kn: 102, af: [18.4, 13] }), k(7, { hip: [-3.2, 22.4], curl: 14, an: [18, 25], kn: 106, af: [18.8, 12] }), k(6, { hip: [-3, 22.6], curl: 14, an: [18.2, 26.4], kn: 108, gl: 0.6, af: [18.8, 13] }),
    k(8, { hip: [-3.4, 23.4], an: [17.6, 27.4], kn: 102, af: [18, 16], fh: 'open' }), k(6, { hip: [-4, 24.2], lean: 26, an: [16.6, 27.4], kn: 96, af: [17.4, 17], fh: 'open' }), k(7, { hip: [-4.4, 24.4], lean: 26, an: [16.2, 26.6], kn: 93, af: [17.4, 17] }), k(6, { hip: [-4.4, 24], an: [16.4, 26], kn: 95, af: [17.6, 16] }),
  ], true) },
  // bent to the ridge tiles, the blade held out behind him and the tail over it
  walk: { loop: 1, speed: 1.6667, keys: spring(stride(3, 5, 1.4, -1.4, 1.6, (j, a, b) => ({ hip: [0, 23 + [0.2, -0.8, 0.6, 1.6][j % 4]], lean: 33 + [1, 2, 0, -1][j % 4], curl: 10, tw: -b * 1.2, an: [-16 + b * 2, 27 + a * 1.6], bn: -1, kn: 258 + a * 5, af: [15 - b * 5, 23 + Math.abs(b) * 2], fh: 'open', tails: [[-112, -106, -97, -82, -58, -36].map((t, i) => t + (3 + i * 2.6) * Math.sin((j * Math.PI) / 2 - i * 0.9)), [-78, -70, -64].map((t, i) => t + 6 * Math.sin((j * Math.PI) / 2 - 1 - i * 0.8)), [-8, 0]] })), true) },
  // he pulls up: the blade comes round under him to the front, and the tail is the last to hear of it
  settle: { keys: spring([
    k(3, { hip: [-2, 22.4], lean: 31, curl: 11, an: [-9, 21], bn: -1, kn: 306, af: [15, 20], fh: 'open', fn: [8, 0, 0], ff: [-11, 2, 34], tails: [[-113, -103, -91, -72, -46, -26], [-74, -64, -52], [-8, 0]] }),
    k(3, { hip: [-3, 22.2], lean: 29, curl: 13, an: [5, 21], bn: 1, kn: 22, af: [17, 15], fn: [8, 0, 0], ff: [-13, 0, 28], tails: [[-115, -101, -83, -57, -28, -10], [-68, -54, -42], [-6, 0]] }),
    k(3, { hip: [-3.6, 23], lean: 28, curl: 12, an: [14, 24.6], kn: 74, af: [18, 14], fn: [8, 0, 0], ff: [-13, 0, 26], tails: [[-117, -98, -73, -41, -14, -2], [-62, -46, -32], [-8, 0]] }),
  ]) },
  // down on his haunches with both boots under him, his chest up and the blade straight up over his hood: where he is going
  coil: { tell: [0, 'glint', 12], keys: spring([
    k(5, { hip: [-5, 17.6], lean: 15, curl: 14, head: 'level', an: [-4, 45], bn: -1, kn: 172, af: [14, 17], fh: 'open', fn: [4, 0, 0], ff: [-7, 0, 14], tw: -0.6 }),
    k(7, { hip: [-6, 14.4], lean: 10, curl: 14, head: 'up', an: [-7, 44], bn: -1, kn: 181, af: [13, 13], fh: 'open', fn: [3.6, 0, 0], ff: [-7, 0, 18], tw: -1, fx: twinkle(181) }),
  ]) },
  leap: { keys: spring([
    k(4, { hip: [0, 32], lean: 22, curl: 4, head: 'up', an: [-4, 60], bn: -1, kn: 196, af: [17, 52], fh: 'open', fn: [7, 12, 24], ff: [-11, 1, 60], tw: 0 }),
    k(4, { hip: [0, 30], lean: 14, curl: 18, head: 'level', an: [-7, 58], bn: -1, kn: 224, af: [18, 40], fh: 'open', fn: [8, 14, 20], ff: [-5, 13, 40], tw: -1 }),
  ]) },
  // feet first
  drop: { keys: spring([
    k(4, { hip: [-4, 29], lean: 4, curl: 22, head: 'down', an: [-8, 60], bn: -1, kn: 212, af: [-16, 50], fh: 'open', bf: -1, fn: [13, 6, 10], ff: [5, 3, 24], tw: -1, tails: [[-146, -126, -110, -98, -88, -80], [-110, -100, -90], [-8, 0]] }),
    k(4, { hip: [-4, 30], lean: 0, curl: 24, head: 'down', an: [-7, 61], bn: -1, kn: 206, af: [-17, 52], fh: 'open', bf: -1, fn: [12, 2, 14], ff: [3, 0, 26], tw: -1.2, tails: [[-156, -138, -124, -112, -104, -98], [-128, -118, -110], [-8, 0]] }),
  ]) },
  // and as he lands the blade comes down in front of him
  pounce: { hit: { 0: [23, -28, 19, 10], 1: [23, -25, 19, 11] }, keys: spring([
    k(3, { hip: [2, 16], lean: 38, curl: 14, head: 'level', an: [24, 23], kn: 84, af: [-14, 24], fh: 'open', bf: -1, fn: [12, 0, 0], ff: [-8, 0, 34], tw: 2, smear: arc(176, tipOf(84), 3), dust: [[-12, 4], [20, 3]] }),
    k(8, { hip: [2.4, 14.6], lean: 42, curl: 16, head: 'level', an: [24, 20], kn: 80, gl: 0.8, af: [-15, 22], fh: 'open', bf: -1, fn: [12, 0, 0], ff: [-8, 0, 38], tw: 2 }),
    k(6, { hip: [-2, 20], lean: 32, curl: 14, an: [19, 22], kn: 94, af: [10, 12], fn: [9, 0, 0], ff: [-11, 0, 30], tw: 0.6 }),
  ]) },
  // up on one leg like a heron, the blade back over his hood; the foot stamps and it comes down
  attack: { tell: [1, 'glint', 17], hit: { 3: [12, -40, 34, 8], 4: [12, -34, 36, 9], 5: [12, -31, 35, 10] }, keys: spring([
    k(4, { hip: [-4, 26], lean: 14, curl: 9, an: [6, 44], kn: 170, af: [18, 26], fh: 'open', fn: [8, 4, 10], ff: [-8, 0, 10], tw: -0.4 }),
    k(17, { ...TELL, fx: twinkle(248) }),
    k(2, { ...TELL, hip: [-3.6, 30.4], lean: -7, an: [-8, 62], kn: 254, fn: [8, 13, 22], tw: -1.4 }),
    k(2, { hip: [6, 25], lean: 24, curl: 8, an: [27, 36], kn: 96, af: [-12, 32], fh: 'open', bf: -1, fn: [16, 0, 0], ff: [-10, 1, 32], tw: 2.2, smear: arc(196, tipOf(96), 3.2), dust: [[18, 3]] }),
    k(5, { hip: [7, 23.6], lean: 28, curl: 10, an: [28, 29], kn: 89, gl: 0.8, af: [-13, 30], fh: 'open', bf: -1, fn: [16, 0, 0], ff: [-10, 1, 36], tw: 2.2 }),
    k(3, { hip: [6.6, 23], lean: 30, curl: 11, an: [27, 26], kn: 84, af: [-12, 28], fh: 'open', bf: -1, fn: [16, 0, 0], ff: [-10, 1, 36], tw: 2 }),
    k(4, { hip: [2, 23.4], lean: 30, curl: 12, an: [20, 24], kn: 92, af: [6, 20], fn: [12, 0, 0], ff: [-11, 0, 30], tw: 1 }),
    k(5, { hip: [-2, 23.6], lean: 28, an: [18, 25.4], kn: 97, af: [15, 16], fn: [9, 0, 0], ff: [-12, 0, 27] }),
  ]) },
  // flat to the stones, one hand on them, the long leg out behind; then off that leg and in under you, feet and steel together
  slide: { tell: [1, 'glint', 26], ev: { 4: 'scrape' }, go: { 3: 2, 4: 4.2, 5: 4.2, 6: 4.2, 7: 1.4 }, hit: { 4: [6, -15, 27, 13], 5: [6, -15, 27, 13], 6: [6, -15, 27, 13] }, keys: spring([
    k(6, { hip: [-6, 17], lean: 40, curl: 18, an: [-10, 27], bn: -1, kn: 220, af: [17, 6], fh: 'pluck', fn: [6, 0, 0], ff: [-20, 0, 44], tw: -0.6 }),
    k(14, { ...FLAT, fx: twinkle(246) }), k(9, { ...FLAT, hip: [-10, 11], lean: 52, an: [-21, 24], kn: 250, gl: 0.6 }),
    k(3, { hip: [-3, 13], lean: 54, curl: 10, head: 'level', an: [-17, 22], bn: -1, kn: 262, af: [15, 8], fh: 'pluck', fn: [8, 0, 0], ff: [-28, 0, 70], tw: 0, dust: [[-26, 4]] }),
    ...[0, 1, 2].map((i) => k(4, { hip: [-7, 7.4 + (i % 2) * 0.4], lean: -34 - i * 3, curl: 26, head: 'level', an: [12, 10 + i * 0.4], bn: 1, kn: 88 - i, gl: 0.3 + i * 0.3, af: [-24, 15 - i], fh: 'open', bf: -1, fn: [21, 0.6, -34], ff: [6, 0.4, -8], tw: 1, tails: [[-116 - i * 4, -108 + i * 3, -98 - i * 4, -80 + i * 6, -52 - i * 8, -30 + i * 9], [-76, -70 - i * 4, -64 + i * 4], [-8, 0]], dust: [[-14 - i * 4, 4 - i * 0.6], [-24 - i * 5, 3 - i * 0.6]] })),
    k(5, { hip: [-5, 10], lean: -8, curl: 24, head: 'level', an: [13, 13], kn: 96, af: [-15, 6], fh: 'open', bf: -1, fn: [15, 0, -10], ff: [-4, 0, 20], tw: 0.6, dust: [[-14, 3]], tails: [[-124, -112, -98, -80, -60, -46], [-60, -46, -34], [-8, 0]] }),
    k(7, { hip: [-4, 18], lean: 24, curl: 16, an: [15, 19], kn: 98, af: [12, 10], fn: [9, 0, 0], ff: [-11, 0, 30], tails: [[-120, -104, -84, -58, -34, -20], [-62, -46, -34], [-8, 0]] }),
  ]) },
  // his guard: over backward, off his hands, and down again out of reach
  flip: { go: { 0: -2, 1: -3.2, 2: -3.2, 3: -3.2, 4: -1 }, keys: spring([
    k(3, { hip: [-3, 25], lean: -34, curl: -26, head: 'up', an: [-14, 52], bn: -1, kn: 190, af: [-10, 56], fh: 'open', bf: -1, fn: [8, 3, -20], ff: [2, 0, 0], tw: 0 }),
    k(4, { hip: [-3, 25], lean: -118, curl: -20, head: 'level', hq: 3, an: [-24, 2], nh: 'grip', bn: -1, kn: -80, af: [-20, 2], fh: 'pluck', bf: -1, fn: [17, 32, -60], ff: [11, 16, -30], tw: 0, tails: [[-128, -108, -92, -78, -62, -50], [-20, -14, -8], [-8, 0]] }),
    k(4, { hip: [-2, 33], lean: -176, curl: -6, head: 'level', hq: 2, an: [-5, 1], nh: 'grip', bn: 1, kn: -88, af: [2, 1], fh: 'pluck', bf: 1, fn: [-15, 46, -150], ff: [12, 47, -100], tw: 0, tails: [[-78, -66, -52, -38, -26, -16], [20, 12, 6], [-8, 0]] }),
    k(4, { hip: [-3, 24], lean: -250, curl: -2, head: 'level', hq: 1, an: [15, 7], nh: 'grip', bn: 1, kn: 96, af: [19, 6], fh: 'pluck', bf: 1, fn: [-21, 13, 80], ff: [-18, 25, 110], tw: 0, tails: [[176, 164, 188, 214, 236, 250], [-50, -40, -30], [-8, 0]] }),
    k(5, { hip: [-5, 14], lean: 46, curl: 18, head: 'level', an: [14, 9], kn: 94, af: [17, 3], fh: 'pluck', fn: [5, 0, 0], ff: [-13, 0, 34], dust: [[-14, 3], [8, 3]], tails: [[-150, -140, -118, -88, -60, -40], [-92, -80, -60], [-8, 0]] }),
    k(9, { hip: [-5, 17], lean: 40, curl: 16, head: 'down', an: [15, 15], kn: 96, af: [16, 7], fh: 'pluck', fn: [7, 0, 0], ff: [-13, 0, 30], tails: [[-128, -112, -90, -62, -36, -20], [-74, -58, -42], [-8, 0]] }),
  ]) },
  hurt: { keys: spring([
    k(3, HURT),
    k(4, { hip: [-10, 14], lean: 6, curl: 26, head: 'wince', an: [15, 21], kn: 112, af: [-19, 4], fh: 'pluck', bf: -1, fn: [8, 0, 0], ff: [-15, 0, 20], tw: -0.6, dust: [[-20, 3]] }),
    k(5, { hip: [-7, 18], lean: 20, curl: 18, head: 'down', an: [14, 26], kn: 108, af: [2, 12], fn: [8, 0, 0], ff: [-14, 0, 24] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-5, 15], lean: 42, curl: 18, head: 'level', an: [-17, 25], bn: -1, kn: 240, af: [-6, 13], fh: 'pluck', bf: -1, fn: [7, 0, 0], ff: [-10, 0, 28] }),
    k(8, { hip: [0, 32], lean: 20, curl: 5, head: 'up', an: [-9, 28], bn: -1, kn: 236, af: [17, 54], fh: 'open', fn: [8, 12, 20], ff: [-11, 1, 58] }),
    k(8, { hip: [-1, 28], lean: 16, curl: 18, head: 'down', an: [-14, 48], bn: -1, kn: 230, af: [17, 24], fh: 'open', fn: [11, 5, 0], ff: [-3, 9, 34], tails: [[-146, -128, -114, -100, -90, -82], [-104, -92, -80], [-8, 0]] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-2, 13], lean: 46, curl: 18, head: 'level', an: [15, 15], kn: 92, af: [18, 3], fh: 'pluck', fn: [9, 0, 0], ff: [-12, 0, 34], dust: [[-15, 3], [15, 3]] }),
    k(6, { hip: [-3, 19], lean: 33, curl: 15, an: [17, 21], kn: 97, af: [18, 8], fn: [8, 0, 0], ff: [-13, 0, 28] }),
  ]) },
  // he throws a hand up for a gutter that is not there. His knees go, and he goes down on his face with the hood's tail along his back
  death: { ev: { 3: 'knees', 5: 'thud', 6: 'blade' }, keys: spring([
    k(4, HURT),
    k(6, { hip: [-5, 29], lean: 2, curl: -8, head: 'up', an: [5, 63], nh: 'open', kn: null, loose: [13, 36, 40], af: [3, 32], fh: 'grip', fn: [4, 0, 30], ff: [-9, 0, 30], tw: -0.6 }),
    k(5, { hip: [-6, 21], lean: 4, curl: 4, head: 'up', an: [9, 53], nh: 'claw', kn: null, loose: [19, 30, 20], af: [4, 26], fh: 'grip', fn: [1, 0, 30], ff: [-16, 0, 66], tw: -0.4 }),
    k(5, { hip: [-7, 16.4], lean: 22, curl: 18, head: 'shut', an: [13, 24], nh: 'pluck', kn: null, loose: [24, 15, 60], af: [7, 18], fh: 'grip', fn: [-20, 0.4, 152], ff: [-17, 0.4, 150], dust: [[-4, 3]] }),
    k(4, { hip: [-12, 11.6], lean: 58, curl: 18, head: 'wince', an: [16, 8], nh: 'pluck', kn: null, loose: [26, 8, 100], af: [11, 6], fh: 'pluck', fn: [-31, 0.4, 158], ff: [-28, 0.4, 156] }),
    k(4, { hip: [-14, 7.6], lean: 84, curl: 0, head: 'wince', hx: 0.2, an: [4, 5], nh: 'pluck', bn: -1, kn: null, loose: [31, 6, 74], af: [22, 5], fh: 'pluck', fn: [-39, 0.6, 160], ff: [-36, 1.6, 166], dust: [[-10, 4], [14, 4]], tails: [[-122, -112, -104, -98, -84, -70], [-100, -96, -90], [-88, -86]] }),
    k(5, { hip: [-14, 7], lean: 87, curl: 0, head: 'out', hx: 0.2, an: [-3, 3.4], nh: 'pluck', bn: -1, kn: null, loose: [33, 3, 94], af: [23, 3.4], fh: 'pluck', fn: [-40, 0.4, 162], ff: [-37, 0.4, 167], tails: [[-86, -76, -78, -84, -84, -78], [-94, -90, -84], [-88, -86]] }),
    k(30, { hip: [-14, 6.8], lean: 88, curl: 0, head: 'out', hx: 0.4, an: [-4, 2.8], nh: 'pluck', bn: -1, kn: null, loose: [33, 2.4, 90], af: [23, 2.8], fh: 'pluck', fn: [-40, 0.4, 162], ff: [-37, 0.4, 167], tails: [[-72, -66, -74, -84, -86, -80], [-92, -88, -80], [-88, -86]] }),
  ]) },
};
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g, p) => tipOf(p.kn, 17)(g))) });
