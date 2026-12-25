// The Ferryman (a new kind, number 3 of the owner's wish list): he has had the one barge and the one pole for forty years, and has never asked anybody's business
// or let anybody hurry him. A long bony old man in a yellow oilskin and a sou'wester, his beard in a plait to his belt, his hose rolled up and nothing on his feet.
// He and the pole are one thing: it stands him up, sends him along, and is the only arm he needs. His fight is src/foes/redo/ferryman.js.
// On the thieves' bones and tools (../thieves/_thieves.mjs, imported and never changed); his face on Straker's skull (../_visage.mjs).
import { lay, bodyBox, puff, bodyOf, shape, tube, legOf, armTo, finish, stamp, add, sub, R, INK, PAL, SKIN, LEATHER, WOOD, leg, hands, parse, DUST, headOn, k, stride, bakeClips, finishTable, HOSE } from '../thieves/_thieves.mjs';
import { seen } from '../thieves/_faces.mjs'; import { visage, eyes } from '../_visage.mjs'; import { Img } from '../../../px.mjs';
const { FOES_GARRISON: FG, HERO, ENV } = PAL, OIL = FG.mustard, STEEL = FG.steel, WHITE = FG.linen, FOAM = ENV.ice;
const FACE = visage('ferryman', { rise: 1, px: `
  ......BCCDD......
  ....BBCCDDDEE....
  ....BCCCDDDDE....
  ...BBCCCCDDDDE...
  ..ABBtTTTTTTTTTT.
  .AABB13smmrrrr...
  AAB.1132lLmmweL..
  A...113slmmmllLl.
  ....121sasmmUVVLl
  .....12asUUVVVVV.
  .......aUUVNMvVV.
  .......UUuVVVvV..
  ........UuUVVv...
  .........UuVv....` }, { skin: HERO.skin, hair: WHITE.slice(0, 5), hat: OIL.slice(1), trim: [OIL[2], OIL[1]], beard: [WHITE[1], WHITE[2], WHITE[3], WHITE[4]], brow: WHITE[0], lip: HERO.skin[1] });
const HEADS = { ...seen(FACE), eye: FACE('level', 'squint'), cross: FACE('down', 'strain'), daze: FACE('up', 'blink'), glee: FACE('level', 'grin'), yell: FACE('up', 'wide') };
const HAND = hands(SKIN, 3, SKIN, 3), FHAND = hands(SKIN, 2, SKIN, 2), K = { w: 8, h: 68, canvas: { w: 340, h: 230, ox: 150, oy: 180 } }, B = { TH: 16, SH: 16, UA: 12, FA: 12 };
const TH = parse(`
  -.-.+..+
  -.--.+.+
  --.-.+.+
  -.-.+..+`), LEG = { cloth: HOSE, ci: 2, thigh: [[0, 4, 4], [0.4, 3.9, 3.8], [0.8, 3.4, 3.4], [1, 3.6, 3.6]], tmap: TH, kcap: 2.4, foot: 'soft', boot: SKIN, bi: 3, top: 0.4, shaft: [[0, 2.5, 2.5], [0.4, 2.7, 2.3], [1, 1.9, 1.9]], smap: TH, cuff: { h: 2.6, w: 1.2, w1: 1.4, M: HOSE, i: 3 } };
const LONG = 104, IDLE = { hip: [-1, 31], lean: 8, curl: 10, head: 'level', hx: 0, hy: 0, an: [18, 35], nh: 'grip', bn: 1, fh: 'grip', bf: 1, fn: [7, 0, 0], ff: [-6, 0, 0], tw: 0, pa: 88, at: 58, gap: 13, pl: 0, coat: 0, af: [8, 40] };
const ray = (a) => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
const rig = (p, P = (q) => q) => { const m = bodyOf(P, p, 4), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.8 + p.tw, 17), SF = m(3.4 - p.tw, 17.2), d = p.pa === null ? null : ray(p.pa), af = d ? [p.an[0] + d[0] * p.gap, p.an[1] + d[1] * p.gap] : p.af; return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([af[0], -af[1]]), B, p.bf), nk: m(1.8 + p.hx, 19.4 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), tilt: m.tilt }; };
// the pole: ash, a hundred and four long, shod with iron at the foot, worn pale where his hands go
function pole(st, o, a, at) { const [c, s] = ray(a), m = (x, y = 0) => [o[0] + x * c + y * s, o[1] - (x * s - y * c)]; lay(st, (L) => { tube(L, m(-at), m(LONG - at), [[0, 1.4, 1.4], [0.5, 1.3, 1.3], [1, 1, 1]], WOOD, 4, { mark: ({ s: q }) => (Math.abs(q - at / LONG) < 0.16 ? 1 : q > 0.96 ? -1 : 0) }); tube(L, m(-at - 1), m(-at + 8), [[0, 1.2, 1.2], [1, 1.8, 1.8]], STEEL, 3, { cap0: 0, cap1: 0 }); }, { sep: INK }); }
function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, g = rig(p, st.P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, w = (x, y) => st.P([x, -y]);
  const sleeve = (L, A, i, E = 0) => { tube(L, A.sh, A.el, [[0, 3.2, 3.2], [0.6, 3.3, 3.2], [1, 3, 3]], OIL, i, { cap0: 3, cap1: 2 }); tube(L, A.el, add(A.el, sub(A.wr, A.el), 0.62), [[0, 3, 3], [1, 3.4, 3.4]], OIL, i + E, { cap0: 2, mark: ({ s }) => (s > 0.8 ? -1 : 0) }); };
  const hand = (L, A, H, h, i) => { tube(L, add(A.el, sub(A.wr, A.el), 0.5), A.wr, [[0, 1.8, 1.8], [1, 1.7, 1.7]], SKIN, i, {}); stamp(L, H[h], A.wr); };
  if (p.pole === 'far') pole(st, aN.wr, p.pa, p.at);
  lay(st, (L) => { hand(L, aF, FHAND, p.fh, 2); sleeve(L, aF, 2); }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK }); lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the oilskin: down to his knees and stiff as a board, open at the front, a rope about it
  const sat = p.coat, hem = (x) => (sat ? [x[0] - x[1] * sat, x[1] * (sat < 0.5 ? 0.9 : 0.35)] : x), q = (a) => a.map(([x, y, h]) => { const z = y < 0 ? hem([x, y]) : [x, y]; return h ? [z[0], z[1], h] : z; });
  lay(st, (L) => {
    shape(L, m, q([[-4.8, 18.4], [-0.8, 20], [3.2, 19], [5.8, 15], [6.2, 8], [5.6, 2], [7.6, -7, 1], [7.4, -12.6, 1], [1, -13.6], [-6.8, -12.8, 1], [-6.4, -5], [-5.2, 2.4], [-6, 11]]), OIL, 3, { planes: [[2, q([[-8, 21], [-2.4, 21], [-2, 8], [-2.6, 2], [-3.4, -14], [-9, -14]])], [1, q([[-8, 19], [-4.8, 16], [-4.2, 4], [-5.4, -14], [-9, -14]])], [4, q([[3.6, 16], [6.4, 12], [6.2, 4], [4.4, 5]])], [4, q([[4.4, -2], [7.6, -5], [7.8, -12], [5.6, -12]])]], lines: [[1, q([[3, 17], [3.8, 2], [3.4, -13]])], [1, q([[-0.6, -3], [-1.2, -13]])]], under: -1 });
    shape(L, m, [[-5.6, 3.4, 1], [6.2, 2.4, 1], [6.2, 0.6, 1], [-5.6, 1.4, 1]], WOOD, 4, { under: -1 }); { const z = m(3.6, 1.4); L.rect(R(z[0]) - 1, R(z[1]) - 1, 3, 3, WOOD[5]); L.rect(R(z[0]), R(z[1]) + 2, 1, 5, WOOD[4]); L.rect(R(z[0]) + 2, R(z[1]) + 1, 1, 4, WOOD[3]); }
    shape(L, m, [[-3.6, 18.6], [0.6, 20.8], [4.6, 19.2], [4.8, 16.8], [1.6, 15.8], [-2.8, 16.6]], OIL, 4, { planes: [[2, [[-4, 20], [-0.6, 20], [0, 14], [-4, 15]]]], under: -1 });
  }, { sep: INK });
  // the plait: it hangs from his chin, whatever the rest of him is at
  { const c = add(g.nk, [5, 1]), sw = p.pl; lay(st, (L) => { const e = p.hq ? [c[0] - 14, c[1] - 1] : p.up ? [c[0] + 13, c[1] - 9] : [c[0] - 1 + sw, c[1] + 18], mid = p.hq ? [c[0] - 7, c[1] - 3] : p.up ? [c[0] + 7, c[1] - 2] : [c[0] + sw * 0.3 + 0.6, c[1] + 9];
    // lobes, left and right by turns, a notch between them; a tie of twine, and the tuft under it
    const at2 = (t) => (t < 0.5 ? [c[0] + (mid[0] - c[0]) * t * 2, c[1] + (mid[1] - c[1]) * t * 2] : [mid[0] + (e[0] - mid[0]) * (t * 2 - 1), mid[1] + (e[1] - mid[1]) * (t * 2 - 1)]), d = sub(e, c), l = Math.hypot(d[0], d[1]) || 1, n = [d[1] / l, -d[0] / l];
    for (let i = 0; i < 4; i++) { const q = at2(i * 0.19 + 0.04), s = i & 1 ? 1 : -1, r = [R(q[0] + n[0] * s * 0.9), R(q[1] + n[1] * s * 0.9)]; L.rect(r[0] - 2, r[1] - 1, 4, 3, WHITE[3]); L.rect(r[0] - 1, r[1] - 2, 2, 5, WHITE[3]); L.rect(r[0] - 2, r[1] + 1, 3, 1, WHITE[2]); L.rect(r[0], r[1] - 1, 2, 1, WHITE[4]); L.rect(r[0] - 1, r[1] + 2, 2, 1, WHITE[1]); }
    const t = at2(0.8), u = at2(0.98); L.rect(R(t[0]) - 1, R(t[1]) - 1, 3, 2, WOOD[4]); tube(L, t, u, [[0, 1, 1], [0.5, 1.7, 1.7], [1, 0.9, 0.9]], WHITE, 3); L.rect(R(t[0]) - 1, R(t[1]) - 1, 3, 2, WOOD[4]); }, { sep: INK }); }
  headOn(st, HEADS, p, g.nk);
  if (p.pa !== null && p.pole !== 'far') { pole(st, aN.wr, p.pa, p.at); lay(st, (L) => stamp(L, FHAND[p.fh], aF.wr), { sep: INK }); }
  lay(st, (L) => { hand(L, aN, HAND, p.nh, 3); sleeve(L, aN, 3, 0); }, { sep: INK });
  return finish(st, { foot: 60, low: p.deep ? 42 : 0, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEADS[p.head]), keep: (c) => eyes(c) || STEEL.slice(4).includes(c), hold: (c) => WHITE.includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], air: (L) => {
    if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST);
    if (p.low) { const [a, b] = p.low, [c, s] = ray(p.pa); for (let x = a; x <= b; x++) { const y = p.an[1] + ((x - p.an[0]) * s) / c, t = (x - a) / (b - a), h = R(5 * (t < 0.72 ? t / 0.72 : (1 - t) / 0.28)), q = w(x, y); if (h < 1) continue; L.rect(R(q[0]), R(q[1]) - 2 - h, 1, h, WOOD[4]); if (h > 1) L.rect(R(q[0]), R(q[1]) - 2 - h, 1, h - 1, WOOD[5]); } }
    if (p.jab) { const [a, b, y] = p.jab; shape(L, w, [[a, y + 1.4, 1], [b, y + 3], [b + 5, y, 1], [b, y - 3], [a, y - 1.4, 1]], FOAM, 5, { planes: [[6, [[b - 12, y + 1.2], [b + 6, y], [b - 12, y - 1.2]]]] }); }
  } });
}
const up = { hip: [-1, 31.6], lean: 0, curl: 2 };
const clips = {
  idle: { loop: 1, keys: [k(24, {}), k(14, { hip: [-1, 30.6], an: [18, 34.4], pl: 0.6 }), k(20, { hip: [-1, 30.4], head: 'eye', pl: 1 }), k(14, { hip: [-1, 30.7], pl: 0.4 })] },
  // sending her along: the pole down ahead of him, and himself along the pole
  punt: { loop: 1, ev: { 1: 'dip' }, keys: [k(8, { ...up, an: [18, 45], pa: 94, at: 78, deep: 1 }), k(10, { hip: [0, 31], lean: 8, an: [19, 39], pa: 84, at: 76, deep: 1, pl: -1 }), k(12, { hip: [1, 29.6], lean: 18, an: [19, 33], pa: 72, at: 74, deep: 1, fn: [9, 0, 0], ff: [-8, 0, 12], pl: -2 }), k(12, { hip: [2, 28], lean: 24, an: [18, 27], pa: 62, at: 72, deep: 1, fn: [10, 0, 0], ff: [-9, 0, 18], head: 'cross', pl: -2 }), k(8, { hip: [1, 30], lean: 10, an: [19, 37], pa: 76, at: 50, pl: 2 }), k(8, { ...up, an: [18, 46], pa: 90, at: 50, pl: 2 })] },
  walk: { loop: 1, speed: 0.8, keys: stride(5, 3.6, 0.4, -0.6, 1, (j, a, b) => ({ hip: [0, 30.6 + [0, -0.4, 0.5, 0.9][j % 4]], lean: 8 + [0, 1, 0, -1][j % 4], tw: -b, an: [18 + b, 36 + Math.abs(b)], pa: 90 + b * 3, at: 38, pl: -b })) },
  turn: { keys: [k(4, { ...up, an: [15, 38], tw: 2, at: 40, gap: 20 }), k(4, { ...up, an: [15, 38], tw: 0, at: 40, gap: 22 })] },
  // the end of it, in the ribs
  poke: { tell: [1, 'glint', 20], hit: { 2: [18, -46, 60, 11], 3: [18, -46, 58, 11] }, ev: { 2: 'poke' }, keys: [k(6, { lean: 2, an: [5, 42], pa: 135, at: 50, gap: -16 }), k(20, { hip: [-5, 28.6], lean: -8, curl: 2, an: [-10, 43], bn: -1, pa: 180, at: 46, gap: -20, tw: 4, fn: [9, 0, 0], ff: [-10, 0, 0], head: 'eye', pl: -2 }), k(4, { hip: [6, 27.4], lean: 20, curl: 4, an: [16, 41], pa: 180, at: 60, gap: -14, tw: -4, fn: [15, 0, 0], ff: [-8, 0, 20], head: 'cross', pl: 5, jab: [44, 74, 41] }), k(7, { hip: [6, 27.2], lean: 20, curl: 4, an: [15, 40.6], pa: 180, at: 60, gap: -14, tw: -4, fn: [15, 0, 0], ff: [-8, 0, 18], head: 'cross', pl: 3 }), k(9, { hip: [1, 29.4], lean: 8, an: [8, 40], pa: 135, at: 50, gap: -16, fn: [9, 0, 0] })] },
  // along the boards: whoever is standing on them is not
  sweep: { tell: [1, 'glint', 22], hit: { 2: [14, -15, 66, 15], 3: [14, -14, 64, 14] }, ev: { 2: 'sweep' }, keys: [k(6, { hip: [-1, 27], lean: 10, an: [2, 34], pa: 130, at: 40, gap: 14 }), k(22, { hip: [-4, 21], lean: 16, curl: 14, an: [-9, 25], bn: -1, pa: 172, at: 32, gap: -15, tw: 4, fn: [10, 0, 0], ff: [-11, 0, 14], head: 'eye', pl: -3 }), k(4, { hip: [3, 19], lean: 26, curl: 16, an: [15, 16], pa: -9, at: 28, gap: -12, tw: -4, fn: [14, 0, 0], ff: [-9, 0, 26], head: 'cross', pl: 5, low: [20, 86] }), k(6, { hip: [3, 19], lean: 26, curl: 16, an: [15, 15], pa: -8, at: 28, gap: -12, tw: -4, fn: [14, 0, 0], ff: [-9, 0, 24], head: 'cross', pl: 3 }), k(10, { hip: [1, 24], lean: 16, curl: 10, an: [12, 24], pa: 30, at: 40, gap: 12, fn: [11, 0, 0], ff: [-8, 0, 10] })] },
  // flat on the water, and it goes up over anybody on the bank
  slap: { tell: [1, 'glint', 22], ev: { 2: 'slap' }, keys: [k(7, { ...up, an: [8, 48], pa: 96, at: 40, gap: -12 }), k(22, { hip: [-3, 31], lean: -12, curl: -6, an: [2, 62], bn: -1, pa: 128, at: 26, gap: -13, tw: 3, fn: [9, 0, 0], ff: [-9, 0, 0], head: 'up', pl: -2 }), k(4, { hip: [4, 27], lean: 22, curl: 8, an: [18, 36], pa: -50, at: 18, deep: 1, gap: -9, bf: -1, tw: -4, fn: [13, 0, 0], ff: [-8, 0, 20], head: 'yell', pl: 5 }), k(12, { hip: [4, 26.6], lean: 24, curl: 8, an: [18, 34], pa: -52, at: 18, deep: 1, gap: -9, bf: -1, tw: -4, fn: [13, 0, 0], ff: [-8, 0, 18], head: 'glee', pl: 2 }), k(9, { hip: [1, 29], lean: 12, an: [13, 38], pa: 40, at: 40, gap: -12 })] },
  // down to the bottom with all his weight, to throw the barge out from under a man
  drive: { tell: [1, 'glint', 26], ev: { 2: 'drive' }, keys: [k(7, { ...up, an: [11, 48], pa: 90, at: 48, gap: -13 }), k(30, { hip: [-1, 33], lean: -6, curl: -6, an: [10, 63], pa: 90, at: 52, gap: -14, fn: [5, 0, -14], ff: [-6, 0, -14], head: 'eye' }), k(5, { hip: [1, 23], lean: 26, curl: 12, an: [23, 30], pa: 86, at: 70, deep: 1, gap: -12, fn: [12, 0, 0], ff: [-9, 0, 22], head: 'cross', pl: 4 })] },
  // and there he is, both arms round it, till it comes out of the mud
  lean: { loop: 1, keys: [k(9, { hip: [0, 24], lean: 24, curl: 12, an: [22, 32], pa: 86, at: 72, deep: 1, gap: -12, fn: [11, 0, 0], ff: [-9, 0, 18], head: 'cross' }), k(9, { hip: [-1, 25], lean: 20, curl: 10, an: [21, 34], pa: 88, at: 74, deep: 1, gap: -12, fn: [11, 0, 0], ff: [-9, 0, 14], head: 'shut', pl: 1 })] },
  // the pole has stayed, and so has he
  stuck: { loop: 1, keys: [0, 1, 2, 3].map((j) => { const s = [0, 1, 0, -1][j]; return k(8, { hip: [-5, 34 + (j & 1)], lean: 6 + s * 3, curl: 10, head: j & 1 ? 'yell' : 'daze', an: [12, 52], pa: 90 + s * 1.5, at: 92, deep: 1, gap: -10, nh: 'grip', fn: [6 + s * 3, 15 + s * 4, 20], ff: [-3 - s * 4, 13 - s * 4, 30], coat: 0, pl: s * 3 }); }) },
  // the length of it across his chest, and off you go
  shove: { tell: [1, 'glint', 16], hit: { 2: [2, -56, 30, 44] }, ev: { 2: 'swing' }, keys: [k(5, { lean: 2, an: [6, 34], pa: 80, at: 44, gap: 16 }), k(19, { hip: [-7, 27], lean: -14, curl: 4, an: [4, 30], bn: -1, pa: 40, at: 44, gap: 24, tw: 2, fn: [8, 0, 0], ff: [-11, 0, 0], head: 'eye' }), k(5, { hip: [5, 28], lean: 20, an: [22, 29], pa: 55, at: 44, gap: 28, tw: -2, fn: [13, 0, 0], ff: [-8, 0, 20], head: 'cross', pl: 4 }), k(9, { hip: [5, 27.6], lean: 18, an: [21, 28], pa: 55, at: 44, gap: 28, tw: -2, fn: [13, 0, 0], ff: [-8, 0, 16], head: 'cross' }), k(7, { hip: [1, 30], lean: 10, an: [17, 34], pa: 86, at: 50 })] },
  hurt: { keys: [k(5, { hip: [-4, 30], lean: -12, curl: -6, head: 'shut', an: [9, 42], pa: 70, at: 50, fn: [9, 3, -16], ff: [-8, 0, 0], tw: -1, pl: 6 }), k(7, { hip: [-4, 27.4], lean: 12, curl: 12, head: 'wince', an: [17, 33], pa: 84, at: 50, ff: [-10, 0, 6], pl: -2 }), k(5, { hip: [-2, 29.6], head: 'down' })] },
  jump: { keys: [k(6, { hip: [-2, 21], lean: 24, curl: 14, head: 'up', an: [12, 30], pa: 76, at: 52 }), k(9, { hip: [0, 33], lean: 6, head: 'up', an: [12, 46], pa: 60, at: 50, gap: 18, fn: [9, 11, 6], ff: [-6, 4, 40], pl: -4 }), k(9, { hip: [0, 33], lean: 2, head: 'down', an: [13, 45], pa: 40, at: 50, gap: 17, fn: [9, 6, -10], ff: [-6, 9, 14], pl: 5 })] },
  land: { keys: [k(5, { hip: [-2, 19], lean: 26, curl: 16, head: 'wince', an: [17, 27], pa: 86, at: 44, gap: 22, ff: [-9, 0, 16], dust: [[-13, 4], [14, 4]] }), k(6, { hip: [-2, 27], lean: 14, an: [17, 31], pa: 88, at: 46 })] },
  // over the side, or, if there is no side, onto his back: he is laid down, and his hat over his eyes
  death: { ev: { 3: 'thud' }, keys: [k(6, { hip: [-5, 30], lean: -18, curl: -8, head: 'yell', an: [11, 50], nh: 'open', pa: null, af: [3, 56], fh: 'open', fn: [9, 5, -24], ff: [-8, 0, 0], pl: 5 }), k(7, { hip: [-9, 20], lean: -40, curl: -6, head: 'yell', an: [8, 44], nh: 'open', pa: null, af: [-2, 48], fh: 'open', fn: [9, 9, -40], ff: [-3, 3, -10], pl: 8 }), k(7, { hip: [-13, 11], lean: -68, curl: -4, head: 'daze', an: [-2, 34], nh: 'open', pa: null, af: [-12, 32], fh: 'open', bf: -1, fn: [8, 13, -50], ff: [5, 7, -36], coat: 0.9, up: 1, pl: 2 }), k(6, { hip: [-15, 5.6], lean: -84, curl: 0, head: 'shut', hq: 3, an: [-22, 18], nh: 'open', pa: null, af: [-30, 16], fh: 'open', bf: -1, fn: [14, 3, -46], ff: [9, 1, -40], coat: 0.2, dust: [[-38, 5], [4, 4]] }), k(34, { hip: [-15, 5], lean: -86, curl: 0, head: 'shut', hq: 3, an: [-14, 9], nh: 'rest', pa: null, af: [-18, 9], fh: 'rest', bf: -1, fn: [14, 0.6, -56], ff: [9, 0.4, -44], coat: 0.2 })] },
};
export const NAMES = Object.keys(clips);
// ---- what goes with him: a lump of the river, thrown; the leaves of the splash it falls to; his hat, when that is all there is of him
const I = (w, h, ox, oy, f) => { const g = new Img(w, h); f((x, y, a, b, c) => g.rect(x, y, a, b, c)); return { img: g, ox, oy, body: [-ox, -oy, w, h] }; };
// a lump of the river: a heavy round head, a tail thinning out behind it, one drop left behind. i: which way it is going (up, level, down) x 2 + how its tail lies; +6 the big one
const blob = (i) => { const big = i > 5 ? 1 : 0, way = ((i % 6) >> 1) - 1, fl = i & 1, r = 3.8 + big, W = 34, g = new Img(W, W), c = [22, 17], u = [Math.cos(way * 0.7), Math.sin(way * 0.7)], on = new Set(), put = (x, y, q) => { for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if ((a + R(x) - x) ** 2 + (b + R(y) - y) ** 2 <= q * q + 0.3) on.add(R(x) + a + (R(y) + b) * W); };
  for (let d = 0; d <= 11 + big; d++) { const t = d / (11 + big), s = Math.sin(t * 5 + fl * 2.4) * t * 1.6; put(c[0] - u[0] * d - u[1] * s, c[1] - u[1] * d + u[0] * s, r * (1 - t) ** 0.8 + 0.5 * t); } const o = 15 + big + fl; put(c[0] - u[0] * o - u[1] * (fl ? 2 : -1), c[1] - u[1] * o + u[0] * (fl ? 2 : -1), 1.1);
  for (const q of on) { const X = q % W, Y = (q - X) / W; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!on.has(q + a + b * W)) g.rect(X + a, Y + b, 1, 1, FOAM[0]); }
  for (const q of on) { const X = q % W, Y = (q - X) / W, top = !on.has(q - W), foot = !on.has(q + W); g.rect(X, Y, 1, 1, FOAM[top ? 6 : foot ? 2 : !on.has(q + 2 * W) ? 3 : !on.has(q - 2 * W) ? 5 : 4]); } g.rect(c[0], c[1] - 2, 2, 1, FOAM[6]);
  return { img: g, ox: c[0], oy: c[1], body: [-4, -4, 8, 8] }; };
// the splash: a mound of it, then leaves of water thrown out and over, their heads heavy; then what is left of them coming down; then a ring
const jet = (i) => { const w = 46, h = 38, g = new Img(w, h), cx = 23, fl = 36, P = [];
  const fill = (x, y, r, k) => P.push([x, y, r, k]);
  if (i === 0) for (let x = -11; x <= 11; x++) for (let y = 0; y <= 2 + Math.round(6 * Math.cos((x / 11) * 1.5)); y++) fill(x, y, 0.6, 0);
  if (i === 1 || i === 2) for (const [u, v] of [[-1.02, 0.5], [-0.62, 0.86], [-0.16, 1], [0.34, 0.74], [0.98, 0.7]]) { const H = 30 * v, n = 70, from = i === 2 ? 0.42 : 0; for (let j = 0; j <= n; j++) { const t = j / n; if (t < from) continue; const X = u * (7 + t * t * 13), Y = H * (1 - (1 - t) * (1 - t)) - (i === 2 ? 7 + t * t * 6 : t * t * 3); fill(X, Y, t > 0.88 ? 1.8 : 0.9, t); } if (i === 1) fill(u * 24, H + 1, 1, 1); }
  if (i === 1) for (let y = 0; y <= 9; y++) { const e = 13 * Math.sqrt(1 - (y / 9.6) ** 2); for (let x = -e; x <= e; x++) fill(x, y, 0.5, 0); }
  if (i === 2 || i === 3) for (let x = -17; x <= 17; x++) if (i === 3 || Math.abs(x) > 5) fill(x, Math.abs(x) > 13 ? 1 : 0, 0.8, 0);
  if (i === 3) for (const [x, y] of [[-13, 9], [-6, 14], [5, 12], [12, 7]]) fill(x, y, 1.2, 1);
  const R0 = (x) => Math.round(x), on = new Map(); for (const [x, y, r, k] of P) for (let a = -Math.ceil(r); a <= Math.ceil(r); a++) for (let b = -Math.ceil(r); b <= Math.ceil(r); b++) if (a * a + b * b <= r * r + 0.4) { const X = cx + R0(x) + a, Y = fl - R0(y) - b; if (X > 0 && X < w - 1 && Y > 0 && Y < h) on.set(X + Y * w, k); }
  for (const q of on.keys()) { const X = q % w, Y = (q - X) / w; for (const [a, b] of [[1, 0], [-1, 0], [0, -1]]) if (!on.has(q + a + b * w)) g.rect(X + a, Y + b, 1, 1, FOAM[1]); }
  for (const q of on.keys()) { const X = q % w, Y = (q - X) / w, top = !on.has(q - w), left = !on.has(q - 1), foot = !on.has(q + w); g.rect(X, Y, 1, 1, FOAM[top ? 6 : left ? 5 : foot ? (((X * 5) >> 3) % 3 ? 5 : 6) : 4]); }
  return { img: g, ox: 23, oy: 35, body: [-23, -35, w, h] }; };
const hat = () => I(24, 11, 12, 8, (r) => { r(6, 0, 11, 7, INK); r(4, 2, 15, 6, INK); r(0, 5, 24, 5, INK); r(7, 1, 9, 5, OIL[4]); r(5, 3, 13, 3, OIL[4]); r(5, 3, 3, 3, OIL[2]); r(12, 1, 4, 2, OIL[5]); r(1, 6, 22, 2, OIL[3]); r(1, 6, 5, 2, OIL[2]); r(14, 6, 8, 1, OIL[5]); r(2, 8, 19, 1, OIL[1]); });
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g) => g.aN.wr)), shots: { blob: Array.from({ length: 12 }, (_, i) => blob(i)), jet: [0, 1, 2, 3].map(jet), hat: [hat()] } });
