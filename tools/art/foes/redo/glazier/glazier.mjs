// The Glazier (a new kind, number 4 of the owner's wish list): the man who keeps the castle's windows, with the panes for the day in a rack on his back and a
// little hammer to tell him whether they are sound. A craftsman, and proud: flat cap, waxed moustache, leather apron. He stands a pane up in the air as another man
// would lean one on a wall, and it stays. His fight is src/foes/redo/glazier.js.
// On the thieves' bones and tools (../thieves/_thieves.mjs, imported and never changed); his face on Straker's skull (../_visage.mjs).
import { lay, bodyBox, puff, bodyOf, shape, tube, legOf, armTo, finish, stamp, add, sub, R, INK, PAL, SKIN, LEATHER, BOOT, WOOD, LINEN, leg, hands, parse, DUST, headOn, k, stride, bakeClips, finishTable, HOSE } from '../thieves/_thieves.mjs';
import { seen } from '../thieves/_faces.mjs'; import { visage, eyes } from '../_visage.mjs'; import { Img } from '../../../px.mjs';
const { PHOBOS: PH, FOES_GARRISON: FG, HERO, ENV } = PAL, ICE = ENV.ice, CAP = FG.wine, STEEL = FG.steel, NECK = FG.nightblue, APRON = FG.hide;
const FACE = visage('glazier', { px: `
  .....BBCCDD......
  ...BBCCCCDDDEE...
  ...BCCCCCDDDDEE..
  ...ABBBCCCCDDDEE.
  ....12TTTTTrrrrTT
  ....1231lLmmweL..
  ....1232slmmmllL.
  .....121asmmmmLL.
  ......2asmmUVVLLV
  .......smmUNMUVV.
  .......aassmml...
  ........aasmm....
  ........aasmm....` }, { skin: HERO.skin, hair: HERO.hair, hat: CAP, trim: [CAP[1], CAP[2]], beard: [HERO.hair[0], HERO.hair[1], HERO.hair[2]], brow: HERO.hair[0], lip: HERO.skin[1] });
const HEADS = { ...seen(FACE), proud: FACE('level', 'grin'), eye: FACE('level', 'squint'), cross: FACE('down', 'strain'), daze: FACE('up', 'blink'), aim: FACE('down', 'squint') };
const HAND = hands(SKIN, 3, SKIN, 3), FHAND = hands(SKIN, 2, SKIN, 2), K = { w: 8, h: 64 }, B = { TH: 14.8, SH: 14.6, UA: 10.8, FA: 11 };
const TH = parse(`
  -.-.+..+
  -.--.+.+
  --.-.+.+
  -.-.+..+`), LEG = { cloth: HOSE, ci: 2, thigh: [[0, 4.4, 4.4], [0.4, 4.4, 4], [0.8, 3.2, 3.2], [1, 3, 3]], tmap: TH, kcap: 2.4, foot: 'soft', boot: BOOT, bi: 3, top: 0.5, shaft: [[0, 3.2, 3], [0.5, 2.9, 2.6], [1, 2.6, 2.5]], smap: TH, cuff: { h: 2.4, w: 0.8, w1: 1.1, M: LEATHER, i: 3 } };
const IDLE = { hip: [-1, 28.6], lean: 6, curl: 8, head: 'level', hx: 0, hy: 0, an: [9, 27], nh: 'grip', bn: 1, af: [6, 30], fh: 'rest', bf: 1, fn: [7, 0, 0], ff: [-6, 0, 0], tw: 0, h: 60, rack: 2, pane: null };
const rig = (p, P = (q) => q) => { const m = bodyOf(P, p, 4), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.8 + p.tw, 15.4), SF = m(3.4 - p.tw, 15.6); return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1.8 + p.hx, 17.8 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), tilt: m.tilt }; };
// a sheet of glass, four corners given: its face a step of blue you can see the room's dark in, one broad bar of light across it, its edge bright
const quad = (a, b, c, d) => (u, v) => { const x = (p, q) => p + (q - p) * u, t = [x(a[0], b[0]), x(a[1], b[1])], w = [x(d[0], c[0]), x(d[1], c[1])]; return [t[0] + (w[0] - t[0]) * v, t[1] + (w[1] - t[1]) * v]; };
function sheet(st, a, b, c, d) { const m = quad(a, b, c, d); lay(st, (L) => { shape(L, m, [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], ICE, 2, { planes: [[3, [[0, 0.2], [1, -0.05], [1, 0.22], [0, 0.48]]], [4, [[0, 0.3], [1, 0.05], [1, 0.13], [0, 0.38]]], [3, [[0, 0.7], [1, 0.46], [1, 0.52], [0, 0.76]]], [1, [[0, 0.86], [1, 0.62], [1, 1], [0, 1]]]] }); tube(L, m(0, 0), m(1, 0), [[0, 0.5, 0.5], [1, 0.5, 0.5]], ICE, 6); tube(L, m(1, 0), m(1, 1), [[0, 0.5, 0.5], [1, 0.5, 0.5]], ICE, 5); }, { sep: INK }); }
// the hammer: a glazier's, a light square head on a long ash handle
function hammer(st, o, a) { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180), m = (x, y) => [o[0] + x * c + y * s, o[1] - (x * s - y * c)]; lay(st, (L) => { tube(L, m(-3, 0), m(15, 0), [[0, 1, 1], [1, 0.8, 0.8]], WOOD, 4); shape(L, m, [[13, -5, 1], [17, -5, 1], [17.4, 4, 1], [15, 6.4, 1], [13, 4, 1]], STEEL, 3, { planes: [[5, [[15.4, -6], [18, -6], [18, 2], [16, 2]]]] }); }, { sep: INK }); }
function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, g = rig(p, st.P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy;
  // the rack: a deal frame strapped to his back, the day's panes standing in it
  if (p.rack > 1) sheet(st, m(-15.4, 31), m(-8.4, 33), m(-7, -1), m(-14, -3)); if (p.rack > 0) sheet(st, m(-12, 28), m(-5.4, 30), m(-4.4, -1), m(-11, -3));
  lay(st, (L) => { for (const y of [22, 2]) tube(L, m(-15.6, y - 1), m(-4, y + 1), [[0, 1, 1], [1, 1, 1]], WOOD, 3); shape(L, m, [[-15.6, -1, 1], [-3.6, 1, 1], [-3.6, -2.4, 1], [-15.6, -4.4, 1]], WOOD, 3, { under: -1 }); }, { sep: INK });
  lay(st, (L) => { tube(L, aF.el, aF.wr, [[0, 2.2, 2.2], [1, 1.9, 1.9]], SKIN, 2, { cap0: 2 }); tube(L, aF.sh, aF.el, [[0, 2.8, 2.8], [0.7, 2.9, 2.9], [1, 2.6, 2.6]], LINEN, 1, { cap0: 2, cap1: 2 }); if (!p.pane) stamp(L, FHAND[p.fh], aF.wr); }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK }); lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    shape(L, m, [[-4.8, 16.6], [-0.8, 18.2], [3.2, 17.2], [5.8, 13.4], [6.2, 8], [5.4, 2], [5.4, -2, 1], [-5.4, -2.4, 1], [-5.4, 3], [-5.8, 11]], LINEN, 2, { planes: [[1, [[-7, 19], [-2.6, 19], [-2.2, 8], [-2.6, -3], [-7, -3]]], [3, [[2, 17], [6, 14], [6.6, 8], [4, 9]]]], under: -1 });
    shape(L, m, [[1, 13.4, 1], [5.8, 12.6, 1], [6.6, 7], [6, 1], [7, -8, 1], [6.2, -12.6, 1], [-3.4, -12, 1], [-4.6, -3], [-4.8, 1.6, 1], [0, 2.6]], APRON, 3, { planes: [[2, [[-6, 3], [-0.6, 3], [-0.4, -14], [-6, -14]]], [4, [[4.4, 11], [7, 7], [6.6, 2], [4.8, 3]]], [4, [[4, -4], [7, -4], [7, -11], [5, -11]]]], lines: [[1, [[1.8, 1.4], [2.2, -11]]]], under: -1 });
    shape(L, m, [[-5.6, 2.8, 1], [6.4, 1.8, 1], [6.4, 0, 1], [-5.6, 0.8, 1]], LEATHER, 2); tube(L, m(-4.6, 15), m(3.4, 5), [[0, 1.1, 1.1], [1, 1.1, 1.1]], LEATHER, 3); { const q = m(-1.4, -1); L.rect(R(q[0]) - 2, R(q[1]), 5, 5, LEATHER[2]); L.rect(R(q[0]) - 2, R(q[1]), 5, 1, LEATHER[4]); L.rect(R(q[0]) - 1, R(q[1]) - 3, 1, 3, STEEL[5]); L.rect(R(q[0]) + 1, R(q[1]) - 2, 1, 2, WOOD[4]); }   // the strap of the rack, and his pocket of tools
    shape(L, m, [[-3.2, 17.6], [0.6, 19.6], [4.4, 18], [4.6, 15.8], [1.6, 14.6], [-2.4, 15.6]], NECK, 2, { planes: [[1, [[-4, 19], [-0.6, 19], [0, 13], [-4, 14]]]], under: -1 });
  }, { sep: INK });
  headOn(st, HEADS, p, g.nk);
  if (p.pane) { const [x, y, kind] = p.pane, w = (a, b) => st.P([x + a, -(y + b)]); if (kind === 'up') sheet(st, w(-5, 25), w(5, 28), w(5, -25), w(-5, -28)); else sheet(st, w(-20, 3), w(24, 3), w(20, -3), w(-24, -3)); lay(st, (L) => stamp(L, FHAND[p.fh], aF.wr), { sep: INK }); }
  if (p.h !== null) hammer(st, aN.wr, p.h);
  lay(st, (L) => { tube(L, aN.el, aN.wr, [[0, 2.3, 2.3], [1, 1.9, 1.9]], SKIN, 3, { cap0: 2 }); stamp(L, HAND[p.nh], aN.wr); }, { sep: INK });
  lay(st, (L) => tube(L, aN.sh, aN.el, [[0, 3, 3], [0.6, 3.2, 3], [0.9, 3, 3], [1, 2.8, 2.8]], LINEN, 3, { cap0: 3, cap1: 1.6, mark: ({ s }) => (s > 0.82 ? [LINEN, 4] : 0) }), { sep: INK });
  return finish(st, { foot: 50, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEADS[p.head]), keep: (c) => eyes(c) || STEEL.slice(4).includes(c) || ICE.slice(5).includes(c), hold: (c) => LINEN.includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
const two = (x, y) => ({ an: [x - 5, y - 14], nh: 'grip', h: null, af: [x + 1, y - 4], fh: 'grip' });   // both hands to a pane
const clips = {
  idle: { loop: 1, keys: [k(22, {}), k(12, { hip: [-1, 28.2], an: [9, 26.4] }), k(16, { hip: [-1, 28], an: [10, 27], h: 74, head: 'proud', lean: 4 }), k(12, { hip: [-1, 28.3], h: 66 })] },
  walk: { loop: 1, speed: 0.8, keys: stride(5, 3.6, 0.4, -0.6, 1, (j, a, b) => ({ hip: [0, 28.2 + [0, -0.4, 0.5, 0.9][j % 4]], lean: 8 + [0, 1, 0, -1][j % 4], tw: -b * 1.2, an: [8 + b * 4, 27 + Math.abs(b)], h: 56 + b * 8, af: [5 - b * 5, 29] })) },
  turn: { keys: [k(4, { lean: 0, an: [5, 28], tw: 2, h: 80 }), k(4, { lean: 0, an: [3, 28], tw: 0, h: 90 })] },
  // a pane out of the rack, over his shoulder and down before him, on nothing
  set: { tell: [1, 'glint', 18], ev: { 2: 'set' }, keys: [k(7, { an: [-8, 50], bn: -1, nh: 'open', h: null, af: [2, 50], fh: 'open', bf: -1, lean: 12, head: 'level', rack: 2, hip: [-1, 27] }), k(18, { hip: [-2, 28.6], lean: -8, curl: -2, rack: 1, pane: [8, 58, 'up'], ...two(8, 58), af: [10, 48], an: [6, 42], head: 'up' }), k(6, { hip: [2, 25.6], lean: 16, rack: 1, pane: [22, 28, 'up'], ...two(22, 34), an: [17, 24], af: [19, 36], fn: [11, 0, 0], ff: [-7, 0, 14], head: 'level' }), k(12, { hip: [0, 27.8], lean: 2, an: [17, 34], nh: 'palm', h: null, rack: 1, head: 'proud', fn: [9, 0, 0] }), k(6, { rack: 1 })] },
  // or flat on one palm like a tray, and up
  lay: { tell: [1, 'glint', 18], ev: { 2: 'lay' }, keys: [k(7, { an: [-8, 50], bn: -1, nh: 'open', h: null, af: [2, 50], fh: 'open', bf: -1, lean: 12, hip: [-1, 27] }), k(18, { hip: [-1, 25], lean: 0, curl: 4, rack: 1, pane: [6, 60, 'flat'], an: [2, 55], nh: 'palm', h: null, bn: -1, af: [10, 56], fh: 'palm', head: 'up' }), k(5, { hip: [0, 30.4], lean: -2, curl: -4, rack: 1, an: [3, 62], nh: 'open', h: null, af: [9, 62], fh: 'open', head: 'up' }), k(10, { hip: [0, 28.6], lean: 0, rack: 1, an: [6, 50], nh: 'open', h: null, af: [10, 50], fh: 'open', head: 'proud' }), k(6, { rack: 1 })] },
  // a tap, no more
  tap: { tell: [1, 'glint', 22], ev: { 2: 'tap' }, keys: [k(5, { an: [6, 38], h: 90, head: 'aim' }), k(22, { hip: [-3, 28], lean: -4, curl: 4, an: [-1, 48], bn: -1, h: 122, tw: 3, af: [13, 40], fh: 'point', head: 'aim' }), k(4, { hip: [1, 27.6], lean: 12, an: [16, 40], h: 8, tw: -3, af: [2, 32], head: 'eye' }), k(12, { hip: [1, 27.8], lean: 10, an: [15, 39], h: 14, tw: -3, head: 'proud' }), k(6, { h: 40 })] },
  // to a man at arm's length, the same with more in it
  swipe: { tell: [1, 'glint', 18], hit: { 2: [4, -50, 32, 36] }, ev: { 2: 'swing' }, keys: [k(5, { an: [2, 40], h: 100, bn: -1 }), k(18, { hip: [-3, 28], lean: -10, curl: -4, an: [-5, 54], bn: -1, h: 140, tw: 4, af: [11, 38], fh: 'open', head: 'cross' }), k(5, { hip: [4, 25], lean: 22, curl: 8, an: [20, 30], h: -14, tw: -4, af: [-6, 32], fn: [12, 0, 0], ff: [-8, 0, 18], head: 'cross' }), k(10, { hip: [4, 24.6], lean: 24, curl: 8, an: [18, 24], h: -40, tw: -4, af: [-7, 31], fn: [12, 0, 0], ff: [-8, 0, 16], head: 'eye' }), k(7, { hip: [1, 27.4], lean: 10, h: 20 })] },
  // his own glass in his face
  shiver: { loop: 1, keys: [0, 1, 2, 3].map((j) => { const s = [0, 1, 0, -1][j]; return k(7, { hip: [-4, 27 + (j & 1) * 0.6], lean: -6 + s * 5, curl: 0, head: 'daze', hx: s, an: [10 + s * 3, 48], nh: 'open', h: null, af: [8 - s * 3, 52], fh: 'open', rack: 1, fn: [9, 0, 0], ff: [-9, 0, 0] }); }) },
  hurt: { keys: [k(5, { hip: [-4, 28], lean: -12, curl: -6, head: 'shut', an: [8, 38], h: 90, af: [7, 44], fh: 'open', fn: [9, 4, -20], ff: [-8, 0, 0], tw: -1 }), k(7, { hip: [-4, 25.4], lean: 10, curl: 10, head: 'wince', an: [9, 28], af: [9, 32], ff: [-10, 0, 6] }), k(5, { hip: [-2, 27.4], head: 'down' })] },
  jump: { keys: [k(7, { hip: [-2, 20], lean: 22, curl: 14, head: 'up', an: [8, 20], af: [10, 24] }), k(9, { hip: [0, 31], lean: 6, head: 'up', an: [11, 46], h: 80, af: [10, 50], fh: 'open', fn: [8, 10, 6], ff: [-6, 3, 40] }), k(9, { hip: [0, 31], lean: 0, head: 'down', an: [12, 42], h: 40, af: [9, 48], fh: 'open', fn: [8, 5, -10], ff: [-6, 8, 14] })] },
  land: { keys: [k(5, { hip: [-2, 18], lean: 24, curl: 16, head: 'wince', an: [10, 18], af: [12, 20], ff: [-9, 0, 16], dust: [[-13, 4], [14, 4]] }), k(6, { hip: [-2, 24.6], lean: 14 })] },
  // on his back, on the day's work
  death: { ev: { 3: 'crash' }, keys: [k(5, { hip: [-5, 27.6], lean: -16, curl: -8, head: 'shut', an: [11, 42], nh: 'open', h: null, af: [4, 50], fh: 'open', fn: [9, 5, -24], ff: [-8, 0, 0] }), k(6, { hip: [-8, 17], lean: -30, curl: -4, head: 'daze', an: [9, 34], nh: 'open', h: null, af: [6, 38], fh: 'open', fn: [10, 2, -20], ff: [-6, 0, 20] }),
    k(6, { hip: [-12, 9], lean: -62, curl: -2, head: 'daze', an: [-4, 28], nh: 'open', h: null, af: [-10, 30], fh: 'open', bf: -1, rack: 1, fn: [10, 9, -40], ff: [6, 5, -30] }), k(6, { hip: [-14, 5.6], lean: -84, curl: 0, head: 'shut', hq: 3, an: [-18, 17], nh: 'open', h: null, af: [-24, 16], fh: 'open', bf: -1, rack: 0, fn: [13, 3, -46], ff: [9, 1, -40], dust: [[-36, 5], [4, 4]] }), k(34, { hip: [-14, 5], lean: -86, curl: 0, head: 'shut', hq: 3, an: [-4, 3], nh: 'open', h: null, af: [-28, 9], fh: 'open', bf: -1, rack: 0, fn: [13, 0.6, -56], ff: [8, 0.4, -44] })] },
};
export const NAMES = Object.keys(clips);
// ---- what the game stands about him (src/foes/redo/glazier.js). Glass is a rim and the lights in it: what is behind it shows through
const I = (w, h, ox, oy, f) => { const g = new Img(w, h); f(g, (x, y, a, b, c) => g.rect(x, y, a, b, c)); return { img: g, ox, oy, body: [-ox, -oy, w, h] }; };
function up(i) {   // 0 whole, 1 cracked, 2 about to go: every light in it on
  return I(16, 60, 8, 59, (g, r) => {
    const x0 = 3, x1 = 12, top = (x) => 5 - Math.round((x - x0) / 3), bot = (x) => 58 - Math.round((x - x0) / 3); for (let x = x0 - 1; x <= x1 + 1; x++) { const a = Math.max(x0, Math.min(x1, x)); r(x, top(a) - 1, 1, bot(a) - top(a) + 3, INK); }
    for (let x = x0; x <= x1; x++) { const t = top(x), b = bot(x); for (let y = t; y <= b; y++) { const d = y + (x - x0) * 2, z = d % 34; if (i === 2) r(x, y, 1, 1, ICE[z < 16 ? 6 : 5]); else if ((z >= 9 && z < 16) || (z >= 19 && z < 21)) r(x, y, 1, 1, ICE[z === 9 || z === 19 ? 5 : 4]); else g.d[y * 16 + x] = 0; } r(x, t, 1, 1, ICE[6]); r(x, b, 1, 1, ICE[3]); } r(x1, top(x1), 1, bot(x1) - top(x1) + 1, ICE[6]); r(x0, top(x0) + 1, 1, bot(x0) - top(x0) - 1, ICE[4]);
    if (i === 1) for (const L of [[[4, 14], [7, 20], [6, 27], [11, 31]], [[7, 20], [11, 17]], [[6, 27], [4, 33], [7, 40], [5, 47]], [[7, 40], [11, 43]]]) for (let j = 1; j < L.length; j++) { const [a, b] = [L[j - 1], L[j]], n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); for (let t = 0; t <= n; t++) r(Math.round(a[0] + ((b[0] - a[0]) * t) / n), Math.round(a[1] + ((b[1] - a[1]) * t) / n), 1, 1, ICE[6]); }
  });
}
function flat(i) {   // three tiles to stand on: 0 whole, 1 cracked, 2 going
  return I(52, 11, 26, 2, (g, r) => {
    r(1, 1, 50, 8, INK); r(2, 0, 48, 10, INK); r(2, 1, 48, 1, ICE[6]); r(2, 2, 48, 1, ICE[i === 2 ? 6 : 5]); r(2, 3, 48, 5, ICE[i === 2 ? 5 : 2]); r(3, 8, 46, 1, ICE[1]); for (const x of [7, 24, 40]) for (let y = 3; y < 8; y++) r(x + 7 - y, y, x === 24 ? 5 : 3, 1, ICE[i === 2 ? 6 : 4]);
    if (i === 1) for (const x of [13, 14, 31, 47]) for (let y = 2; y < 8; y++) r(x + [0, 1, 1, 0, -1, -1][y - 2], y, 1, 1, ICE[6]);
  });
}
const SHARDS = [[[0, 3], [11, 0], [13, 2], [4, 5]], [[0, 0], [9, 3], [12, 7], [3, 4]], [[0, 5], [6, 0], [12, 3], [6, 6]]];
function shard(i) { return I(17, 11, 8, 5, (g, r) => { const S = SHARDS[i]; const inside = (x, y) => { let s = 0; for (let j = 0; j < 4; j++) { const a = S[j], b = S[(j + 1) % 4], c = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]); if (c < -0.6) return false; s += c; } return true; }; for (const pass of [0, 1]) for (let y = -1; y < 9; y++) for (let x = -1; x < 15; x++) if (inside(x, y)) { if (!pass) r(x + 1, y + 1, 3, 3, INK); else r(x + 2, y + 2, 1, 1, inside(x, y - 1) ? ICE[y & 1 ? 3 : 4] : ICE[6]); } }); }
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g) => g.aN.wr)), shots: { up: [0, 1, 2].map(up), flat: [0, 1, 2].map(flat), shard: [0, 1, 2].map(shard) } });
