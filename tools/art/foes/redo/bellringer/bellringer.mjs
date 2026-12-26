// The Bell-ringer (a new kind): a stout old man of the bell loft, deaf as his own oak, who has carried the peal about on his back
// since the tower was shut. A leather cap with its flaps down over two fistfuls of wool, a moustache like a yard brush, a red
// smock with the sleeves shoved up and a founder's apron over all of it; on his back an oak rack, its beam run out over his
// head, with three bells hung along it (the great one behind him, for the balance) and the ropes of them all in his two hands.
// He hurts nobody. He rings. On the thieves' bones and tools (../thieves/_thieves.mjs, imported and never changed).
import { lay, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, lerp, R, INK, PAL, SKIN, LEATHER, BOOT, GOLD, LINEN, WOOD, down, leg, hands, parse, DUST, headOn, k, stride, running, bakeClips, finishTable, mk, key, HOSE } from '../thieves/_thieves.mjs';
import { seen } from '../thieves/_faces.mjs'; import { visage, eyes } from '../_visage.mjs';
export const K = { w: 9, h: 48 };
export const B = { TH: 11.4, SH: 11, UA: 9.4, FA: 9.6 };
const { PHOBOS: PH, FOES_GARRISON: FG, HERO } = PAL, RED = PH.blood, MO = FG.linen, HEMP = PH.bone;
const parseRows = parse;
// ---- the head
// his face is built on Lord Straker's own skull (../_visage.mjs), as every person's is: brow, eye, nose and mouth in his columns. What makes him
// himself is what is on it: the cap, the wool in his ears, a warm nose, and the moustache
const FACE = visage('bellringer', { rise: 1, px: `
  .......BCCDC.....
  .....BCDEEEDDC...
  ....BCDEEDDDDCC..
  ....BCDDDDCCCCCB.
  ....ABBCCBBBBBBBB
  ....BCDCBAmmrrrr.
  ....BCtTTAlmweL..
  ....BCTTtAsmllLp.
  ....ABTtBasmuVVv.
  .....ABBasmvVVvVv
  ......AB.asuvummv
  .........aassmml.
  ..........asmm...` }, { skin: PAL.HERO.skin, hat: [1, 2, 3, 4, 5].map((i) => PH.leather[Math.min(i, PH.leather.length - 1)]), trim: [MO[4], MO[3]], beard: MO.slice(1), brow: PH.bone[1], lip: PAL.HERO.skin[1], nose: RED[4] ?? RED[3] });
const HEAD = { ...seen(FACE), squint: FACE('level', 'squint'), fear: FACE('down', 'strain') };
const HAND = hands(PH.leather, 3, SKIN, 3), FHAND = hands(PH.leather, 2, SKIN, 2);
const TH = parse(`
  -.-.+..+
  -.--.+.+
  --.-.+.+
  -.-.+..+`);
const SM = parse(`
  -..+..
  .--.+.
  -..+..`);
const LEG = { cloth: HOSE, ci: 2, thigh: [[0, 4.6, 5], [0.4, 4.6, 4.8], [0.78, 3.6, 3.6], [1, 3.4, 3.4]], tmap: TH, kcap: 2.6, foot: 'soft', boot: BOOT, bi: 3, top: 0.4, shaft: [[0, 3.4, 3.1], [0.5, 3.2, 2.8], [1, 2.8, 2.7]], smap: SM, cuff: { h: 3, w: 0.7, w1: 1.1, M: LINEN, i: 2 } };
export const IDLE = { hip: [-2, 22], lean: 7, curl: 9, head: 'level', hx: 0, hy: 0, an: [13, 25], nh: 'grip', bn: 1, af: [15, 33], fh: 'grip', bf: 1, fn: [7, 0, 0], ff: [-8, 0, 0], tw: 0, rk: 0, bl: [0, 0, 0], cl: null, pull: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-3.6 + p.tw, 12.4), SF = m(4 - p.tw, 12.6), rk = p.rack ? frameAt(P([p.rack[0], -p.rack[1]]), p.rack[2]) : frameAt(m(-7.4, 1), p.lean * 0.55 + p.rk);
  return { m, hip, SN, SF, rk, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1.6 + p.hx, 14.4 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nape: m(-4.6, 13), tilt: m.tilt };
}
// the bells: where along the beam each hangs, its height, and how wide its lip is
export const BELLS = [[-13, 15, 8.4], [8, 10.6, 5.8], [19.4, 8, 4.4]], BEAM = 44;
const PROF = (h, w) => [[0, w * 0.2], [h * 0.05, w * 0.42], [h * 0.16, w * 0.56], [h * 0.42, w * 0.62], [h * 0.68, w * 0.7], [h * 0.86, w * 0.86], [h * 0.95, w]];
function bell(L, q, a, h, w, clap) {
  const F = frameAt(q, 90 - a), pr = PROF(h, w), out = [...pr.map(([x, y]) => [x, y]), [h, w, 1], [h, -w, 1], ...pr.slice().reverse().map(([x, y]) => [x, -y])];
  // the clapper, out under the lip on the side it was flung to
  if (clap !== null) { const c = F(h - 1, clap * w * 0.5), e = F(h + 2.2, clap * w * 0.62); L.line(R(c[0]), R(c[1]), R(e[0]), R(e[1]), GOLD[0]); L.rect(R(e[0]) - 1, R(e[1]) - 1, w > 6 ? 3 : 2, 2, GOLD[1]); }
  shape(L, F, out, GOLD, 3, { planes: [[1, [[0, -w * 0.3], [h, -w * 0.42], [h, -w - 1], [0, -w - 1]]], [4, [[1, w * 0.2], [h * 0.8, w * 0.24], [h * 0.8, w * 0.52], [1, w * 0.5]]], [2, [[0, w * 0.72], [h, w * 0.8], [h, w + 1], [0, w + 1]]]], lines: [[1, [[h * 0.74, -w], [h * 0.74, w]]], ...(w > 6 ? [[1, [[h * 0.3, -w], [h * 0.3, w]]]] : [])], under: -1 });
}
const rope = (L, P0) => { for (let j = 1; j < P0.length; j++) { const [x0, y0] = P0[j - 1], [x1, y1] = P0[j], n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let q = 0; q <= n; q++) { const x = R(lerp(x0, x1, q / n)), y = R(lerp(y0, y1, q / n)); L.px(x, y, HEMP[Math.floor((y + x) / 4) % 3 ? 4 : 3]); } } };
// a rope from a to b that hangs in a bow of s px
const sag = (a, b, s) => [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => [lerp(a[0], b[0], t) + s * Math.sin(Math.PI * t), lerp(a[1], b[1], t)]);
// the rack: two posts up his back, a strut, the beam with its ends carved, an iron strap round each hanging
function rack(st, g, p, part) {
  const F = g.rk;
  if (part === 'post') {
    lay(st, (L) => { shape(L, F, [[-4, -1, 1], [0.6, -1, 1], [0.2, BEAM + 1, 1], [-3.6, BEAM + 1, 1]], WOOD, 3, { planes: [[2, [[-5, -2], [-2, -2], [-2, BEAM + 2], [-5, BEAM + 2]]]], under: -1 }); }, { sep: INK });
    lay(st, (L) => { const a = F(-2, BEAM - 13), b = F(8, BEAM - 1), c = F(-11, BEAM - 1); for (const e of [b, c]) tube(L, a, e, [[0, 1.3, 1.3], [1, 1.3, 1.3]], WOOD, 2, { cap0: 0, cap1: 0 }); }, { sep: INK });
    return;
  }
  // the bells hang under it and before it: great, middle, small
  lay(st, (L) => { shape(L, F, [[-20, BEAM + 0.4, 1], [-18.6, BEAM + 4, 1], [27, BEAM + 4, 1], [29, BEAM + 1.6, 1], [27.4, BEAM - 0.6, 1], [-19, BEAM - 0.6, 1]], WOOD, 4, { planes: [[2, [[-21, BEAM + 1.4], [30, BEAM + 1.4], [30, BEAM - 2], [-21, BEAM - 2]]]], under: -1 }); for (const x of [-2, 27, -19]) { const a = F(x, BEAM + 4), b = F(x, BEAM - 0.6); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), GOLD[2]); } }, { sep: INK });
  lay(st, (L) => { rope(L, [F(28, BEAM - 2), F(p.drop ? 6 : -13, BEAM - 2)]); for (const [x] of BELLS.slice(p.drop ? 1 : 0)) rope(L, [F(x + 1, BEAM - 2), F(x + 1, BEAM - 5)]); }, {});
  BELLS.forEach(([x, h, w], i) => { if (p.drop && !i) return; lay(st, (L) => { const q = F(x, BEAM + 0.6), a = p.bl[i], e = add(q, dir(a), 3.4); L.rect(R(q[0]) - 1, R(q[1]) - 2, 3, 4, GOLD[1]); L.line(R(q[0]), R(q[1]), R(e[0]), R(e[1]), GOLD[2]); bell(L, e, a, h, w, p.cl ? p.cl[i] : clamp(-p.bl[i] / 26, -1, 1)); }, { sep: INK }); });
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy;
  // the ropes, from the head of each bell along the beam to its nose and down into his fists
  const nose = g.rk(27, BEAM - 1), ropes = () => { if (p.slack) return; lay(st, (L) => {
    const w = p.pull ? 1 : 3.4, a = add(nose, [-4, 1]), b = add(nose, [-1, 1]); rope(L, sag(a, aN.wr, w)); rope(L, sag(b, aF.wr, w * 0.8));
    const e = onFloor(st, [add(aN.wr, [-2, p.pull ? 12 : 8])])[0], e2 = onFloor(st, [add(aF.wr, [2, p.pull ? 13 : 9])])[0]; rope(L, sag(aN.wr, e, -1.4)); rope(L, sag(aF.wr, e2, 1.2));
  }, { sep: INK }); };
  rack(st, g, p, 'post');
  const farArm = () => lay(st, (L) => { tube(L, aF.sh, aF.el, [[0, 3.4, 3.4], [0.6, 3.6, 3.4], [1, 3, 3]], RED, 2, { cap0: 2, cap1: 2 }); tube(L, aF.el, aF.wr, [[0, 2.4, 2.3], [1, 1.9, 1.9]], SKIN, 2, { cap0: 2 }); stamp(L, FHAND[p.fh], aF.wr); }, { sep: INK });
  if (!p.farOver) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    // the smock: round behind, a belly before
    shape(L, m, [[-5.4, 13.6], [-1, 15], [3.8, 14], [6.8, 10.6], [9.4, 5.6], [9.6, 1.6], [8, -2.6], [7, -5, 1], [-6, -5, 1], [-6.6, -1], [-6.6, 5], [-6.8, 9.6]], RED, 3, { planes: [[2, [[-8, 15], [-2.8, 15], [-2, 6], [-3, -6], [-8, -6]]], [1, [[-8, 15], [-4.6, 13], [-4.6, -6], [-8, -6]]]], lines: [[1, [[-3.8, 0], [-3.4, -5]]]], under: -1 });
    // the apron over it, from his breast to his knees, a pocket in it with a mallet's head looking out
    const kn = m(4, -9); shape(L, m, [[0.6, 12.4, 1], [5, 12, 1], [7.8, 8.6], [10.2, 4.4], [10.2, 0.6], [9, -4], [8.4, -8.6, 1], [-0.6, -9.6, 1], [-1.4, -2], [-0.8, 4]], LEATHER, 3, { planes: [[2, [[-2, 13], [2, 12], [2.6, 2], [2, -10], [-2, -10]]], [4, [[6, 9], [9, 6], [10.4, 2], [8, 1], [6, 5]]]], lines: [[1, [[3, 1], [8.4, 0.6]]], [1, [[3, 1], [3.2, -3.4]]], [1, [[3.2, -3.4], [8, -3.6]]]], under: -1 });
    { const a = m(-6.4, 2.6), b = m(0, 3); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), LEATHER[1]); const s = m(-1.6, 14.4), t = m(2.2, 11.8); L.line(R(s[0]), R(s[1]), R(t[0]), R(t[1]), LEATHER[2]); void kn; }
  }, { sep: INK });
  if (!p.after) headOn(st, HEAD, p, g.nk);
  // the strap of the rack over his near shoulder
  lay(st, (L) => { const a = m(-5.6, 12.6), b = m(-1.4, 13.8), c = m(-1, 7), d = m(-5.8, 3.4); for (const [q, r] of [[a, b], [b, c], [c, d]]) tube(L, q, r, [[0, 1, 1], [1, 1, 1]], LEATHER, 2, { cap0: 1, cap1: 1 }); }, { sep: INK });
  rack(st, g, p, 'beam');
  if (p.after) headOn(st, HEAD, p, g.nk);
  if (p.drop) lay(st, (L) => { const [x, h, w] = BELLS[0], q = add(g.nk, [p.drop[0], p.drop[1] - 8 - h]); void x; L.rect(R(q[0]) - 1, R(q[1]) - 3, 3, 3, GOLD[2]); bell(L, q, p.drop[2] || 0, h, w, null); }, { sep: INK });
  ropes(); if (p.farOver) farArm();
  lay(st, (L) => { tube(L, aN.el, aN.wr, [[0, 2.7, 2.6], [0.6, 2.4, 2.4], [1, 2, 2]], SKIN, 3, { cap0: 2.2 }); tube(L, aN.sh, aN.el, [[0, 3.6, 3.6], [0.5, 4.2, 4], [0.88, 3.4, 3.4], [1, 3.6, 3.6]], RED, 3, { cap0: 3, cap1: 1.4, mark: ({ s }) => (s > 0.84 ? [RED, 4] : 0) }); }, { sep: INK });
  lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), { sep: INK });
  return finish(st, { foot: 40, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => eyes(c) || GOLD.slice(3).includes(c), hold: (c) => LINEN.includes(c), tip: [nose[0] - ox, nose[1] - oy], air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// ---- what he does
const UP = { hip: [-1, 24.4], lean: -7, curl: -5, head: 'up', hx: -3, hy: 2, tw: 6, an: [18, 40.5], af: [18, 46], fn: [7, 1, -10], ff: [-8, 1, 10], pull: 1, rk: -2 }, HAUL = { hip: [-4, 16], lean: 20, curl: 16, head: 'wince', an: [9, 13], af: [11, 20], fn: [8, 0, 0], ff: [-11, 0, 8], pull: 1, rk: 2 };
const FEAR = { hip: [-4, 14.4], lean: 14, curl: 18, head: 'fear', an: [-6, 36], bn: -1, nh: 'open', af: [-2, 39], bf: -1, fh: 'open', farOver: 1, fn: [8, 0, 0], ff: [-9, 0, 14], slack: 1, rk: -7 };
export const POSES = { IDLE, UP, HAUL, FEAR };
const clips = {
  // the bells never hang quite still on him; now and then he works a finger in his ear
  idle: { loop: 1, keys: [k(16, { bl: [1, 0, -2] }), k(12, { hip: [-2, 21.7], an: [13, 24.6], bl: [2, 2, 1] }), k(14, { hip: [-2, 21.5], an: [13, 24.4], af: [15, 32.6], bl: [0, 2, 3] }), k(6, { head: 'wink', bl: [-1, 1, 3] }), k(10, { head: 'down', hip: [-2, 21.8], bl: [-2, -1, 1] }), k(12, { hip: [-2, 22.2], bl: [-1, -2, -2] })] },
  walk: { loop: 1, speed: 0.55, keys: stride(6, 2.7, 0.6, -1, 0.8, (j, a, b) => ({ hip: [-1, 21.4 + [0, -0.4, 0.5, 0.9][j % 4]], lean: 9 + [0, 1, 0, -1][j % 4], tw: -b, an: [13 + b, 25 + Math.abs(b)], af: [15 - b, 33], bl: [b * 5, b * 5 - a * 5, -a * 9] })) },
  // he sees you coming and he goes, the ropes bundled to his chest and the whole peal clanking on his back
  run: { loop: 1, speed: 1.5, keys: running(4, 6, 0.6, -1, (j, a, b) => ({ hip: [0, 21 + [0, 1.6, 2, 0.6][j % 4]], lean: 17, curl: 12, head: j > 3 ? 'level' : 'up', tw: -b * 1.4, an: [10, 29 + a], af: [13, 34 - a], bl: [-9 + b * 12, -9 + b * 9 - a * 9, -8 - a * 12], slack: 1, rk: -5 + a * 3 })) },
  turn: { keys: [k(4, { hip: [-1, 21], lean: 2, curl: 6, bl: [8, 6, 2], tw: 1 }), k(4, { hip: [0, 21.4], lean: 0, bl: [-8, -2, 6], tw: -1 })] },
  // up go both hands to the head of the rope, and there they stay while he fills his chest; then his whole weight on it, twice
  toll: { tell: [1, 'glint', 26], ev: { 2: 'toll', 4: 'toll' }, keys: [k(7, { hip: [-2, 21], lean: 8, an: [14, 32], af: [16, 40], pull: 1, bl: [2, 1, 0] }), k(26, { ...UP, bl: [-4, -3, -1] }), k(5, { ...HAUL, bl: [28, 18, 8] }), k(8, { ...HAUL, hip: [-4, 15.4], bl: [-10, 22, 18] }), k(5, { ...UP, head: 'shut', hip: [-1, 23], bl: [-28, -14, 14] }), k(5, { ...HAUL, bl: [16, -22, -16] }), k(9, { ...HAUL, hip: [-4, 15.4], bl: [28, 12, -18] }), k(8, { hip: [-3, 19], lean: 12, curl: 12, head: 'shut', an: [12, 24], af: [14, 31], bl: [-12, 14, 12] }), k(8, { hip: [-2, 21.4], bl: [-8, -10, 2] })] },
  // got to: he is down behind his hands, and hopes
  cower: { loop: 1, keys: [k(7, { ...FEAR, bl: [5, 3, 0] }), k(5, { ...FEAR, hip: [-4, 13.6], fn: [5.6, 0, 6], ff: [-7, 0, 18], bl: [-3, 3, 5] }), k(9, { ...FEAR, hip: [-4.4, 15], head: 'level', bl: [-5, -3, 1] }), k(5, { ...FEAR, hip: [-4, 13.6], fn: [5.6, 0, 6], ff: [-7, 0, 18], bl: [3, -4, -4] })] },
  hurt: { keys: [k(4, { hip: [-5, 20.6], lean: -12, curl: -6, head: 'shut', an: [12, 30], nh: 'open', af: [9, 42], fh: 'open', slack: 1, fn: [9, 4, -20], ff: [-9, 0, 0], tw: -1, bl: [-22, -20, -14] }), k(6, { hip: [-6, 18], lean: 12, curl: 14, head: 'wince', an: [8, 20], af: [11, 30], fn: [7, 0, 0], ff: [-12, 0, 6], bl: [16, 4, -12] }), k(5, { hip: [-4, 20.4], lean: 9, head: 'down', bl: [-8, 8, 10] })] },
  jump: { keys: [k(6, { hip: [-2, 15], lean: 18, curl: 14, head: 'down', an: [10, 24], af: [12, 30], slack: 1, bl: [4, 6, 8] }), k(8, { hip: [0, 24], lean: 4, head: 'up', an: [11, 34], af: [12, 40], slack: 1, fn: [8, 9, 6], ff: [-7, 3, 40], bl: [-14, -12, -16] }), k(8, { hip: [0, 24], lean: 0, head: 'down', an: [11, 38], af: [12, 44], slack: 1, fn: [8, 5, -10], ff: [-6, 7, 14], bl: [16, 18, 20] })] },
  land: { keys: [k(5, { hip: [-2, 13.4], lean: 20, curl: 16, head: 'wince', an: [10, 18], af: [12, 24], slack: 1, ff: [-9, 0, 16], bl: [-18, -20, -18], dust: [[-14, 4], [16, 4]] }), k(6, { hip: [-2, 18.6], lean: 12, bl: [10, 6, -4] })] },
  // his knees go; he sits; and the rack comes down over him like the lid on a pot
  death: { ev: { 1: 'toll', 3: 'thud', 4: 'toll' }, keys: [k(5, { hip: [-5, 20.6], lean: -14, curl: -6, head: 'shut', an: [12, 34], nh: 'open', af: [8, 46], fh: 'open', slack: 1, fn: [9, 5, -24], ff: [-9, 0, 0], bl: [-24, -20, -14] }),
    k(6, { hip: [-6, 16], lean: -8, curl: 0, head: 'up', an: [6, 26], nh: 'open', af: [14, 34], fh: 'open', slack: 1, fn: [9, 0, 0], ff: [-10, 0, 10], bl: [22, 8, -8], rk: 8 }),
    k(6, { hip: [-8, 7], lean: -4, curl: 6, head: 'down', an: [4, 12], nh: 'open', af: [12, 20], fh: 'open', slack: 1, fn: [13, 2, -30], ff: [9, 1, -24], bl: [-16, 14, 18], rk: 20, dust: [[-16, 4]] }),
    k(5, { hip: [-9, 5.6], lean: 2, curl: 6, head: 'up', an: [2, 6], nh: 'open', af: [10, 10], fh: 'open', slack: 1, fn: [15, 1, -40], ff: [11, 1, -36], rack: [-17, 3, 52], drop: [2, -7, 8], bl: [0, 14, 34], dust: [[24, 5], [-14, 4]] }),
    k(34, { hip: [-9, 5.4], lean: 4, curl: 8, head: 'squint', an: [1, 4], nh: 'open', af: [9, 7], fh: 'open', slack: 1, fn: [15, 0.4, -44], ff: [11, 0.4, -40], rack: [-17, 2, 60], drop: [2, 0, 0], bl: [0, 4, 74], dust: [[37, 4]] })] },
};
export const NAMES = Object.keys(clips);
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g) => g.rk(27, BEAM))) });
