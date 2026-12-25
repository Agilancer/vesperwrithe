// The Copyist (a new kind, number 5 of the owner's wish list): a monk of the Stacks who has copied so long that whatever he sees he sets down, and whatever he
// sets down gets up. He sits on a tall stool like a heron on a post, a board on his knees, with a quill as long as his arm; he looks over his spectacles at you
// once, and does not look up again. His fight is src/foes/redo/copyist.js: what you did two seconds ago comes after you in ink.
// On the thieves' bones and tools (../thieves/_thieves.mjs, imported and never changed); his face on Straker's skull (../_visage.mjs).
import { lay, bodyBox, puff, bodyOf, shape, tube, legOf, armTo, finish, stamp, add, sub, dir, R, INK, PAL, SKIN, LEATHER, BOOT, WOOD, LINEN, leg, hands, parse, DUST, headOn, k, bakeClips, finishTable, HOSE } from '../thieves/_thieves.mjs';
import { seen } from '../thieves/_faces.mjs'; import { visage, eyes } from '../_visage.mjs'; import { Img } from '../../../px.mjs';
const { PHOBOS: PH, FOES_GARRISON: FG, HERO } = PAL, HABIT = FG.linen, SCAP = PH.grey, HAIR = PH.leather, WIRE = FG.brass, PAGE = PAL.ENV.creamH, BLOT = [PH.violet[0], PH.storm[0], PH.storm[1], PH.storm[3]], SEAT = 25;
const FACE = visage('copyist', { px: `
  .......mllLL.....
  .....smmllLLLL...
  ....12smmllLLLl..
  ...1232smmmllll..
  ...12332smmrrrr..
  ...12343KKmJweJ..
  ...12343lmmJJJlp.
  ....12332smmmmlLp
  .....1221smmNMp..
  .......1assmmjm..
  .......aasmmll...
  ........aasmm....
  ........aasmm....` }, { skin: HERO.skin, hair: HERO.hair, nose: HERO.skin[4], jewel: [WIRE[4], WIRE[2]], brow: HERO.hair[0], lip: HERO.skin[1] });
const V = FACE, HEADS = { ...seen(V), over: V('level', 'open'), page: V('down', 'squint'), tut: V('level', 'squint'), cross: V('down', 'strain'), glee: V('level', 'grin'), daze: V('up', 'blink') };
const HAND = hands(HABIT, 2, SKIN, 3), FHAND = hands(HABIT, 1, SKIN, 2), K = { w: 8, h: 64 }, B = { TH: 13, SH: 13.2, UA: 10.4, FA: 10.8 };
const TH = parse(`
  -.-.+..+
  -.--.+.+
  --.-.+.+`), LEG = { cloth: HOSE, ci: 2, thigh: [[0, 3.6, 3.8], [0.5, 3.4, 3.4], [1, 2.8, 2.8]], tmap: TH, kcap: 2.2, foot: 'soft', boot: BOOT, bi: 2, top: 0.62, shaft: [[0, 2.6, 2.4], [1, 2.4, 2.4]], smap: TH, cuff: { h: 2, w: 0.6, w1: 0.8, M: LEATHER, i: 2 } };
const IDLE = { hip: [-2, 28], lean: 10, curl: 14, head: 'over', hx: 0, hy: 0, an: [13, 41], nh: 'grip', far: 3, bn: 1, af: [19, 36], fh: 'grip', bf: 1, fn: [10, 10, 4], ff: [5, 9, 0], tw: 0, bd: [2, 32, 24], q: 160, st: [-2, 0], page: 1, ink: 0 };
const rig = (p, P = (q) => q) => { const m = bodyOf(P, p, 4), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.6 + p.tw, 15.4), SF = m(3 - p.tw, 15.6); return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1.8 + p.hx, 17.6 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), tilt: m.tilt }; };
// the stool: a round seat on three splayed legs with a rung about them; it goes over with him when he goes (rot, about its foot)
function stool(st, [x, rot]) {
  const c = Math.cos((rot * Math.PI) / 180), s = Math.sin((rot * Math.PI) / 180), px = rot < 0 ? -9 : 9, w = (a, b) => st.P([x + px + (a - px) * c + b * s, -(b * c - (a - px) * s)]);
  lay(st, (L) => { tube(L, w(1, SEAT - 1), w(1, 1), [[0, 1, 1], [1, 1, 1]], WOOD, 1); tube(L, w(-5, SEAT - 1), w(-9, 0), [[0, 1.2, 1.2], [1, 1, 1]], WOOD, 2); tube(L, w(5, SEAT - 1), w(9, 0), [[0, 1.2, 1.2], [1, 1, 1]], WOOD, 3); tube(L, w(-8, 9), w(8, 9), [[0, 0.9, 0.9], [1, 0.9, 0.9]], WOOD, 3); }, { sep: INK });
  lay(st, (L) => shape(L, w, [[-7.4, SEAT + 1.6, 1], [7.4, SEAT + 1.6, 1], [7.8, SEAT - 1.4, 1], [-7.8, SEAT - 1.4, 1]], WOOD, 4, { planes: [[2, [[-9, SEAT], [9, SEAT], [9, SEAT - 3], [-9, SEAT - 3]]]] }), { sep: INK });
}
// the quill: a goose's longest, from the nib (behind his fingers) to the tip of the vane
const along = (o, a) => { const u = dir(a), n = [-u[1], u[0]]; return (s, t) => [o[0] + u[0] * s + n[0] * t, o[1] + u[1] * s + n[1] * t]; };
function quill(st, o0, a, far) { const m0 = along(o0, a), o = m0(-far, 0), m = along(o, a); lay(st, (L) => { shape(L, m, [[4, 0.6, 1], [8, 2.6], [15, 4.4], [24, 4.6], [31, 1.6], [34, -1.6, 1], [27, -2.8], [16, -2.4], [8, -1.6], [4, -0.6, 1]], HABIT, 4, { planes: [[2, [[3, 0], [34, -0.4], [34, -6], [3, -6]]], [3, [[3, 0.2], [16, 0.4], [12, 6], [3, 6]]]], lines: [[1, [[12, 4.4], [14, 1.4]]], [1, [[21, 5], [23, 1.6]]]] }); tube(L, m(-3, 0), m(30, -0.4), [[0, 0.5, 0.5], [1, 0.5, 0.5]], PH.bone, 4); for (const s of [-4, -5, -6]) { const n = m(s, 0); L.px(R(n[0]), R(n[1]), BLOT[s === -4 ? 1 : 0]); } }, { sep: INK }); }
// the board on his knees and the page on the board: [its near foot, how it slopes]
function board(st, [x, y, a], page) { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180), m = (u, v) => st.P([x + u * c - v * s, -(y + u * s + v * c)]);
  lay(st, (L) => { shape(L, m, [[-1, 1.4, 1], [20, 1.4, 1], [20, -1.8, 1], [-1, -1.8, 1]], WOOD, 3, { planes: [[1, [[-2, 0], [21, 0], [21, -3], [-2, -3]]]] }); if (page) { shape(L, m, [[1, 4.6, 1], [18.4, 4.6, 1], [18, 1.2, 1], [1, 1.2, 1]], PAGE, 3, { planes: [[2, [[0, 6], [6, 6], [5, 0], [0, 0]]], [4, [[12, 6], [19, 6], [19, 3.4], [12, 3.4]]]] }); for (const [u, n] of [[3, 4], [8, 5], [14, 3]]) { const q = m(u, 3); for (let i = 0; i < n; i++) { const z = m(u + i, 3); L.px(R(z[0]), R(z[1]), BLOT[1]); } void q; } } }, { sep: INK }); }
function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, g = rig(p, st.P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, w = (x, y) => st.P([x, -y]), kn = [g.lN.kn[0] - ox, oy - g.lN.kn[1]], an = [g.lN.an[0] - ox, oy - g.lN.an[1]], H = p.hip;
  lay(st, (L) => { tube(L, aF.el, aF.wr, [[0, 2, 2], [1, 1.8, 1.8]], SKIN, 2, { cap0: 2 }); tube(L, aF.sh, aF.el, [[0, 2.8, 2.8], [0.7, 3, 3.6], [1, 2.8, 4]], HABIT, 1, { cap0: 2, cap1: 2 }); }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK }); stool(st, p.st); lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the habit over his knees, hitched up from sandals and grey hose; it hangs from the knee, a fold to each shin
  // (sat: flat along his thigh, a corner at the knee, and plumb from there; on his back it is only wrapped about him)
  if (p.lean > -40) lay(st, (L) => { const hem = Math.max(3, an[1] + 2), kx = Math.max(kn[0] + 3.4, H[0] + 9), ky = Math.max(kn[1], hem + 7); shape(L, w, [[H[0] - 6, H[1] + 5], [H[0] - 7, H[1] - 3], [H[0] - 3, H[1] - 5], [kx - 9.6, ky - 5, 1], [kx - 9, hem + 1, 1], [kx - 5, hem - 0.6], [kx + 1.6, hem, 1], [kx + 1.2, ky + 1.4, 1], [kx - 0.6, ky + 4.2, 1], [H[0] + 4, H[1] + 6]], HABIT, 3, { planes: [[4, [[H[0], H[1] + 8], [kx + 2, ky + 6], [kx + 2, ky + 1.6], [H[0], H[1] + 3]]], [2, [[kx - 12, ky - 0.6], [kx - 3.4, ky - 1.6], [kx - 3.8, hem - 2], [kx - 12, hem - 2]]], [1, [[H[0] - 9, H[1] + 1], [H[0] + 1, H[1] - 1.6], [kx - 6.6, ky - 1], [kx - 7, hem - 2], [H[0] - 9, hem - 2]]]], lines: [[1, [[kx - 3.6, ky - 1], [kx - 3.4, hem + 1]]], [2, [[kx - 0.8, ky - 0.6], [kx - 0.4, hem + 1]]]] }); }, { sep: INK });
  else lay(st, (L) => { const hem = Math.max(2, an[1] + 7), kx = kn[0] + 4, ky = kn[1]; shape(L, w, [[H[0] - 6, H[1] + 5], [H[0] - 7, H[1] - 4], [H[0] - 3, H[1] - 6], [kx - 8, ky - 8], [an[0] - 5, hem, 1], [an[0] + 5, hem - 1, 1], [kx + 1, ky - 3], [kx, ky + 3], [kx - 6, ky + 4.4], [H[0] + 4, H[1] + 7]], HABIT, 2, { planes: [[3, [[H[0] - 2, H[1] + 8], [kx + 2, ky + 6], [kx + 2, ky], [H[0], H[1] + 1]]], [1, [[H[0] - 9, H[1] + 2], [H[0] + 2, H[1] - 1], [kx - 5, ky - 6], [kx - 6, ky - 14], [H[0] - 9, H[1] - 12]]]], lines: [[1, [[kx - 2, ky - 3], [an[0] + 1, hem]]]] }); }, { sep: INK });
  lay(st, (L) => {
    shape(L, m, [[-4.4, 16.6], [-0.6, 18.4], [3, 17.4], [5.2, 13.4], [5.6, 7], [5.4, 0], [4.8, -3, 1], [-5.4, -3.4, 1], [-5.8, 3], [-5.6, 11]], HABIT, 3, { planes: [[2, [[-7, 19], [-2, 19], [-1.8, 8], [-2.4, -4], [-7, -4]]], [1, [[-7, 19], [-4.2, 16], [-3.8, 4], [-4.6, -4], [-7, -4]]], [4, [[3.4, 13], [6, 9], [6, 4], [4.2, 5]]]] });
    shape(L, m, [[0, 17.6, 1], [4.4, 16], [6.2, 11], [6.4, 3], [6, -4, 1], [2, -4.4, 1], [2.2, 6], [1, 13]], SCAP, 1, { planes: [[2, [[4, 15], [7, 10], [7, -5], [4.8, -5]]]], under: -1 });   // his scapular, black down his front
    shape(L, m, [[-5.2, 15.4], [-3.4, 19.4], [1.4, 20], [4.4, 18], [3.4, 15.4], [-1, 14.2]], SCAP, 2, { planes: [[1, [[-6, 20], [-2, 20], [-1.6, 13], [-6, 13]]], [3, [[1, 20.6], [5, 18.6], [4, 17], [0.6, 18.4]]]], under: -1 });   // and the hood of it, thrown back
    shape(L, m, [[-5.8, 2.2, 1], [6, 1.4, 1], [6, 0, 1], [-5.8, 0.6, 1]], PH.rope || LEATHER, 3); { const q = m(-3, -1), P1 = (x, y, a, b, c) => L.rect(R(q[0]) + x, R(q[1]) + y, a, b, c); P1(-2, 0, 5, 6, PH.black[2]); P1(-1, 0, 1, 5, PH.black[4]); P1(-1, -2, 3, 2, WIRE[4]); P1(1, 5, 2, 1, PH.black[1]); }   // the ink, in a horn at his belt
    if (p.ink) for (const [x, y, r] of [[1, 12, 3.4], [4.4, 6, 2.4], [-1.6, 4, 1.8]]) shape(L, m, [[x - r, y], [x - r * 0.4, y + r], [x + r, y + r * 0.5], [x + r * 0.8, y - r], [x + r * 0.1, y - r * (1.6 + p.ink * 0.5)], [x - r * 0.6, y - r * 0.7]], BLOT, 1);
  }, { sep: INK });
  headOn(st, HEADS, p, g.nk);
  // the ink over his brow and crown, with three runs out of it (u forward, v up from the neck: it goes over with his head)
  if (p.ink) lay(st, (L) => { const X = R(g.nk[0]), Y = R(g.nk[1]), b = (u, v, a, c, i) => (p.hq === 3 ? L.rect(X - v, Y - u - a + 1, c, a, BLOT[i]) : L.rect(X + u, Y - v, a, c, BLOT[i])); b(0, 14, 4, 1, 1); b(-2, 13, 8, 1, 1); b(-3, 12, 9, 1, 1); b(-3, 11, 10, 1, 1); b(-1, 10, 8, 1, 1); b(0, 9, 7, 1, 0); b(2, 8, 4, 1, 0); b(-3, 10, 1, 2 + p.ink, 1); b(1, 8, 1, 2 + p.ink, 0); b(5, 8, 1, 2, 0); b(-5, 12, 1, 2, 1); b(0, 12, 3, 1, 3); b(3, 11, 1, 1, 3); });
  board(st, p.bd, p.page); lay(st, (L) => stamp(L, FHAND[p.fh], aF.wr), { sep: INK });
  const u0 = sub(aN.wr, aN.el), n0 = Math.hypot(u0[0], u0[1]) || 1, tips = add(aN.wr, u0, 3.4 / n0);   // the quill is held at the finger ends, and stands out past them by its bare shaft and its nib
  lay(st, (L) => { tube(L, aN.el, aN.wr, [[0, 2.2, 2.2], [1, 1.9, 1.9]], SKIN, 3, { cap0: 2 }); stamp(L, HAND[p.nh], aN.wr); }, { sep: INK });
  if (p.q !== null) { quill(st, tips, p.q, p.far); lay(st, (L) => { const x = R(tips[0]), y = R(tips[1]); L.rect(x - 1, y - 1, 3, 2, SKIN[4]); L.rect(x - 1, y + 1, 3, 1, SKIN[2]); }, {}); }
  lay(st, (L) => { const u = sub(aN.wr, aN.el), n = Math.hypot(u[0], u[1]) || 1, e = add(aN.el, u, 4.6 / n); tube(L, aN.sh, aN.el, [[0, 3, 3], [0.6, 3.2, 3.6], [1, 3.4, 4]], HABIT, 3, { cap0: 3, cap1: 3 }); tube(L, aN.el, e, [[0, 3.2, 3.8], [1, 2.8, 5.4]], HABIT, 3, { cap0: 3, cap1: 0 }); const z = add(e, [0, 3]); L.px(R(z[0]), R(z[1]), BLOT[1]); L.px(R(z[0]) - 1, R(z[1]), BLOT[1]); }, { sep: INK });   // the sleeve, wide at its mouth, and inky
  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEADS[p.head]), keep: (c) => eyes(c)  || BLOT.includes(c), hold: (c) => HABIT.includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
const line = (i) => ({ an: [8 + i * 2.4, 37 + i * 0.9], q: 150 + i * 4, head: 'page', lean: 15, curl: 20 });   // his hand along the line, and back for the next
const clips = {
  idle: { loop: 1, keys: [k(26, {}), k(12, { hip: [-2, 27.7], an: [12.6, 41.6], q: 158 }), k(20, { an: [11, 43], q: 154, head: 'tut' }), k(12, { hip: [-2, 27.8], an: [12, 42], q: 157 })] },
  write: { loop: 1, keys: [k(5, line(0)), k(5, line(1)), k(5, line(2)), k(5, line(3)), k(5, { ...line(4), hip: [-2, 27.7] }), k(6, { ...line(1.6), an: [10, 41], q: 146 })] },
  // the quill in the horn, up with it, loaded, and down on the page in one stroke: what he has seen gets up
  dip: { tell: [1, 'glint', 24], ev: { 2: 'write' }, keys: [k(9, { an: [0, 27], q: 196, bn: -1, lean: 6, head: 'down' }), k(24, { an: [6, 55], q: 160, bn: -1, lean: 0, curl: 4, head: 'glee', tw: 2 }), k(5, { an: [15, 38], q: 170, lean: 20, curl: 20, head: 'page', tw: -2 }), k(10, { ...line(3), lean: 18 })] },
  // to whoever stands in his light: the nib
  jab: { tell: [1, 'glint', 20], hit: { 2: [6, -46, 32, 18] }, ev: { 2: 'jab' }, keys: [k(5, { an: [4, 40], q: 236, bn: -1, tw: 2, head: 'over' }), k(20, { an: [-7, 43], q: 262, bn: -1, lean: -2, curl: 2, tw: 4, head: 'cross' }), k(5, { an: [22, 40], far: 7, q: 268, lean: 24, curl: 10, tw: -4, head: 'cross' }), k(9, { an: [20, 39], far: 7, q: 266, lean: 22, curl: 10, tw: -4, head: 'tut' }), k(7, { an: [15, 40], q: 176 })] },
  // and to whoever keeps his distance: three blots off the end of it
  flick: { tell: [1, 'glint', 22], ev: { 2: 'flick' }, keys: [k(5, { an: [2, 30], q: 200, bn: -1 }), k(22, { an: [-6, 52], q: 128, bn: -1, lean: -2, curl: 2, tw: 4, head: 'tut' }), k(4, { an: [18, 50], q: 176, lean: 14, tw: -3, head: 'cross' }), k(9, { an: [19, 42], q: 168, lean: 18, tw: -3, head: 'over' }), k(7, { an: [14, 41], q: 164 })] },
  // a blow comes: the board goes up before it, page and all, and he waits for it to be over
  tut: { keys: [k(5, { bd: [13, 32, 82], af: [13, 44], an: [2, 34], q: 236, lean: -4, curl: 6, head: 'tut', tw: -2 }), k(13, { bd: [12, 32, 84], af: [12, 44], an: [2, 35], q: 234, lean: -2, curl: 8, head: 'over', tw: -2 }), k(5, { bd: [7, 31, 50], af: [16, 40] })] },
  turn: { keys: [k(5, { fn: [6, 17, 0], ff: [3, 16, 0], lean: 2, an: [8, 40], af: [13, 36], bd: [-1, 32, 28], head: 'level' }), k(5, { fn: [4, 18, 0], ff: [2, 17, 0], lean: 0, an: [5, 40], af: [10, 36], bd: [-4, 32, 30], head: 'level' })] },
  // his own ink in his face
  blot: { loop: 1, keys: [0, 1, 2, 3].map((j) => { const s = [0, 1, 0, -1][j]; return k(7, { ink: 1 + (j & 1), hip: [-3, 27.6], lean: -8 + s * 5, curl: 0, head: 'daze', an: [15 + s * 2, 50 - s * 5], nh: 'open', q: null, af: [13 - s * 3, 52 + s * 5], fh: 'open', bd: [3, 31, 12], fn: [12, 12 + s * 3, 20], ff: [9, 11 - s * 3, 10] }); }) },
  hurt: { keys: [k(5, { hip: [-3.4, 28], lean: -12, curl: -6, head: 'shut', an: [9, 48], af: [14, 42], bd: [2, 32, 30], fn: [13, 14, 24], ff: [9, 12, 10], tw: -2 }), k(8, { hip: [-2.4, 27.6], lean: 2, head: 'wince', an: [11, 42] })] },
  // the stool goes over with him on it, and the last page comes down on top
  death: { ev: { 2: 'thud' }, keys: [k(6, { ink: 1, st: [-2, -14], hip: [-9, 29], lean: -22, curl: -8, head: 'daze', an: [6, 52], nh: 'open', q: null, af: [8, 48], fh: 'open', bd: [6, 34, 60], fn: [8, 22, 30], ff: [4, 20, 20] }), k(5, { ink: 1, st: [-2, -52], hip: [-19, 19], lean: -52, curl: -8, head: 'shut', an: [-6, 44], nh: 'open', q: null, af: [-6, 40], fh: 'open', bd: [8, 26, 84], fn: [-3, 27, 60], ff: [-6, 24, 50] }),
    k(6, { ink: 2, st: [-2, -90], hip: [-22, 6], lean: -84, curl: 0, head: 'shut', hq: 3, an: [-26, 20], nh: 'open', q: null, af: [-30, 18], fh: 'open', bf: -1, bd: [6, 3, 6], fn: [-7, 20, 70], ff: [-9, 16, 50], dust: [[-34, 5], [-4, 4]] }), k(8, { ink: 2, st: [-2, -90], hip: [-22, 5], lean: -86, curl: 0, head: 'shut', hq: 3, an: [-22, 12], nh: 'open', q: null, af: [-36, 10], fh: 'open', bf: -1, bd: [6, 2, 0], fn: [-4, 3, -40], ff: [-6, 1, -30] }), k(34, { ink: 2, st: [-2, -90], hip: [-22, 5], lean: -87, curl: 0, head: 'shut', hq: 3, an: [-14, 3], nh: 'open', q: null, af: [-38, 8], fh: 'open', bf: -1, bd: [6, 2, 0], fn: [-3, 0.6, -56], ff: [-6, 0.4, -44] })] },
};
export const NAMES = Object.keys(clips);
// ---- what comes off the quill: a blot in the air (two ways round), and one on the floor
const BL = [['..11.....', '.1233....', '123321111', '.12222221', '..1111111'], ['.....11..', '....1331.', '111123321', '12222221.', '1111111..'], ['...111....', '.11222111.', '1222332221', '.11111111.']];
const blot = (i) => { const r = BL[i], w = r[0].length, g = new Img(w + 2, r.length + 2), at = (x, y) => r[y] && r[y][x] && r[y][x] !== '.'; for (let y = -1; y <= r.length; y++) for (let x = -1; x <= w; x++) if (at(x, y)) g.rect(x + 1, y + 1, 1, 1, [INK, BLOT[1], BLOT[2], BLOT[3]][+r[y][x]]); else if (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)) g.rect(x + 1, y + 1, 1, 1, INK); const ox = (w + 2) >> 1, oy = i === 2 ? r.length + 1 : (r.length + 2) >> 1; return { img: g, ox, oy, body: [-ox, -oy, w + 2, r.length + 2] }; };
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g) => g.aN.wr)), shots: { blot: [0, 1, 2].map(blot) } });
