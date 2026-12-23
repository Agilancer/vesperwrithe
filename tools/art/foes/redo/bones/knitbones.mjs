// Knitbones, remade: a gaunt thing in the hood of its own grave-sheet, a lilac rag knotted at the hip with a blue cord, and long
// raking hands. Knock it down and it is a heap of its own bones; leave the heap alone and it stands up again.
import { BONE, DIM, cage, pelvis, spine, legOn, armOn, skulls, hands, rig, lay, face, stamp, tube, rag, strand, shape, puff, onFloor, struckBox, finish, rake, heads, add, sub, dir, len, lerp, clamp, R, INK, PAL, at, down, mk, key, frameAt, bakeClips, lay0, heaped, between, loose } from './_skeleton.mjs';
import { k, stride, springs, air } from '../thieves/_thieves.mjs';
export const K = { w: 7, h: 46 };
const { PHOBOS: PH, ENV, ZOMBIE: ZB } = PAL, LINEN = [PH.bone[0], PH.bone[1], PH.bone[2], PH.ash[5], PH.bone[3], PH.bone[4]], SHEET = LINEN, VIO = ZB.shroud, CORDB = PH.frost;
// the skull in the hood of its winding-sheet: old linen laid round and round it, the bone looking out
const HEAD = heads(`
  .....cdeeed......
  ...bcdeffffed....
  ..bcdedccdeffe...
  .abcdcbdedccdfe..
  .abdcbcdeeedccfe.
  abcdbbcdeddcbcfe.
  abcdbbddcccbb455.
  abddbbdcccb34456.
  abcdbbdccb3444455
  abcdcbcdcb34kkk4.
  abbcdbbcdb3kkYYk.
  .abccdbbcb3kkyyk.
  .abbccdbbcb3344..
  ..abbccdcbk34k455
  ..abbbccdck23444.
  ...abbbccck3k3k3.
  ....abbccbck3k3k.
  .....abbccb233...`, { k: INK, y: ENV.gold[4], Y: ENV.gold[5], ...key({ abcdef: [LINEN, 0], 23456: [BONE, 1] }) }, [6, 15]);
// its hands put up before it: the back of the hand, four fingers standing and hooked over, the thumb across
const FIST = (M) => mk(`
  ..4.45.
  .4k45k4
  .3k44k5
  34k34k4
  3433443
  .223334
  ..2333.
  ...22..`, { k: INK, ...key({ 12345: [M, 0] }) }, [4, 6]), NFIST = FIST(BONE), FFIST = FIST(DIM);
// the lilac rag let go: torn strips lying over one another, the blue cord slack across them with one end run out
const LIMP = mk(`
  ........bddc...........
  .....bcdeedcbcdr.......
  ..qrrcdecbcdeerrq......
  ..bcdrqcabcrrqcabrdc...
  .bcdecbqrrqdecbabcqrdc.
  bcdecb.abcdecb.abcdqrb.
  acdcb...acdcb...acdcqrq`, { k: INK, ...key({ abcde: [VIO, 0], pqr: [CORDB, 2] }) }, [11, 6]);
// the hood with no head in it: sinking (0), and sunk (1); the hole of the face to the floor
const HOODS = [`
  ......ddeeed....
  ....bcdeeeffed..
  ...bcddcbdeeffe.
  ..bbcdcbcddeeefd
  .abbcdcbcdccddde
  .abcdcbbcdckkkkd
  abbcdcbbcckkkkkc
  abccdcabcdkkkkkc
  aabccdbacckkkkkc
  .aabbccabbckkkc.`, `
  .....cddeeed......
  ...bcddcbdeefed...
  ..bcddcbbcddeefd..
  .bbccdcbbcdccddee.
  abbccddcbcckkkkkde
  aabbbcddcbckkkkkkc
  .aabbbccdcbckkkkc.
  ..aaabbbcccbbbbb..`].map((g) => mk(g, { k: INK, ...key({ abcdef: [LINEN, 0] }) }, [8, g.trim().split('\n').length - 1]));
// the skull without its hood, the jaw fallen open and nothing in it
const BARE = heads(`
  ....34454....
  ..233445554..
  .22334455555.
  .12333444555.
  1223333444455
  1223334kkk44k
  122333kkkkkk.
  .12233kkkkkk.
  .1122334kk44.
  ...112334k445
  ....k2333444.
  ...12k3k3k3k.
  ...12kkkkkkk.
  ...122kkkkk..
  ...1223k3k3k.
  ....1233333..`, { k: INK, ...key({ 12345: [BONE, 0] }) }, [4, 14], 3).up;
export const IDLE = { hip: [-3, 24.4], lean: 18, curl: 20, head: 'level', hx: 1.4, hy: -1.4, an: [13, 21], af: [18, 27], fn: [3, 0, 0], ff: [-9, 0, 0], tw: 0, open: 15, curlF: 36, na: 104, fa: 98, tails: [[-26, -22, -16, -10, -6], [-14, -12, -8, -4, 0], [4, 4, 2, 0, 0]] };
export const TELL = { hip: [-5, 26], lean: -12, curl: 2, head: 'up', hx: 0.6, an: [-11.4, 62], en: [-15.6, 52.6], sn: [-1, -1], af: [9, 64], bf: -1, fn: [7, 0, 0], ff: [-11, 0, 0], tw: -1, na: 128, fa: 104, tails: [[-20, -14, -8, -4, 0], [-10, -8, -4, 0, 0], [-4, -4, -4, -2, 0]] };
export const POSES = { IDLE, TELL };
// the sheet wound about its shoulder: three turns of it, each with its own edge
const wound = (st, f) => lay(st, (L) => { shape(L, f, [[-7, -6.4], [-7.2, 0], [-5, 4.4], [-0.6, 6], [3.6, 4.4], [5, 0.6], [3.6, -3], [0, -5], [-2.4, -7.4], [-5, -8]], SHEET, 3, { planes: [[2, [[-9, -1], [-1, -3], [6, -2], [4, -9], [-9, -9]]]], lines: [[1, [[-7, -0.4], [-2, 1.6], [4.8, 0.4]]], [4, [[-6.4, 0.8], [-2, 2.8], [4.6, 1.6]]], [1, [[-7, -3.8], [-2, -1.8], [4, -2.6]]], [4, [[-6.6, -2.6], [-2, -0.6], [4.4, -1.4]]], [1, [[-6.4, -6.8], [-2.6, -4.6], [0, -5]]]], top: 1, under: -1, back: -1 }); }, { sep: INK });
// one line of air to a claw, from where the hand was to two px short of the finger it follows: [x, up] to [x, up], bowed out by b
const scratch = (...l) => (L, st) => { const { ox, oy } = st.frame; for (const [x0, y0, x1, y1, b] of l) { const n = Math.hypot(x1 - x0, y1 - y0), v = [(y1 - y0) / -n, (x1 - x0) / n]; let last = ''; for (let t = 0; t <= 1; t += 0.5 / n) { const h = b * 4 * t * (1 - t), x = Math.floor(ox + lerp(x0, x1, t) + v[0] * h), y = Math.floor(oy - lerp(y0, y1, t) - v[1] * h), id = x + ',' + y; if (id === last) continue; last = id; L.px(x, y, SM[t > 0.6 ? 3 : t > 0.3 ? 2 : 1]); if (t > 0.6) L.px(x - 1, y, SM[2]); } } }, SM = PAL.HERO.smear;
const low = (L, st, g) => { const { ox, oy } = st.frame, x = R(g.hip[0]) - ox; for (const [y, a, n] of [[20, -20, 15], [14, -30, 20], [8, -40, 12]]) for (let i = 0; i < n; i++) L.px(ox + x + a - i, oy - y, PAL.HERO.smear[i < n * 0.4 ? 2 : 1]); };
const hangs = (st, root, angs, l, w, M, folds, ends) => lay(st, (L) => { const q = onFloor(st, strand(root, angs, l)); rag(L, q, q.map((_, i) => w * [0.7, 1, 1.1, 0.95, 0.75, 0.4][i]), M, folds, ends); }, { sep: INK });
// the sheet down its back; the lilac rag, its blue cord
const sheet = (st, nape, t0, t1) => { hangs(st, add(nape, [-1, 0]), t0, 4.4, 3, SHEET, '1223', [0.8, 1, 0.86, 0.72]); hangs(st, add(nape, [1, 0.6]), t1, 4.6, 3.6, SHEET, '12334', [0.74, 0.94, 1, 0.82, 0.9]); };
const lilac = (st, m, t) => {
  hangs(st, m(-3, 4), t.map((a) => a - 7), 2.3, 3.4, VIO, '12321', [0.6, 0.98, 0.7, 1, 0.62]); hangs(st, m(2.4, 4), t.map((a) => a + 5), 2.2, 3.4, VIO, '23432', [1, 0.66, 0.94, 0.6, 0.86]);
  lay(st, (L) => { shape(L, m, [[-5.6, 5.4, 1], [5.4, 4.6, 1], [5.4, 3, 1], [-5.6, 3.6, 1]], CORDB, 3, { sharp: 1, top: 1, under: -1, back: -1 }); const q = m(2, 4); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, CORDB[4]); L.rect(R(q[0]), R(q[1]) + 2, 1, 4, CORDB[3]); L.rect(R(q[0]) - 1, R(q[1]) + 2, 1, 3, CORDB[2]); }, { sep: INK });
};
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, t = p.tails;
  if (p.fall !== undefined) return inPieces(st, p, g, P);
  sheet(st, g.nape, t[0], t[1]);
  const farArm = () => { lay(st, (L) => { armOn(L, aF, DIM); }, { sep: INK }); lay(st, (L) => (p.fists ? stamp(L, FFIST, aF.wr) : rake(L, aF.wr, p.fa, p.open, p.curlF, DIM)), { sep: INK }); };
  if (!p.fists) farArm();
  lay(st, (L) => legOn(L, g.lF, DIM), { sep: INK });
  lay(st, (L) => { spine(L, m, 2, 9); pelvis(L, m); }, { sep: INK });
  lay(st, (L) => legOn(L, g.lN), { sep: INK });
  lilac(st, m, t[2]);
  lay(st, (L) => { spine(L, m, 17, 21, -0.6); cage(L, m); }, { sep: INK });
  const n = g.nk; face(st, HEAD[p.head], n, { sep: INK }); if (p.fists) farArm();   // (crossed before it, both arms are in front)
  lay(st, (L) => armOn(L, aN), { sep: INK });
  wound(st, frameAt(add(aN.sh, [-0.4, 0]), g.tilt + (p.pl || 0)));
  lay(st, (L) => (p.fists ? stamp(L, NFIST, aN.wr) : rake(L, aN.wr, p.na, p.open, p.curlF)), { sep: INK });
  return finish(st, { foot: 60, bright: 99, body: struckBox(K, st, g, HEAD[p.head]), keep: (c) => BONE.slice(4).includes(c), hold: (c) => BONE.includes(c), tip: [R(aN.wr[0] - ox) + 5, R(aN.wr[1] - oy)], air: p.air || p.dust ? (L) => { if (p.air) p.air(L, st, g, p); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, [ENV.stone[4], ENV.stone[5], ENV.stone[6]]); } : 0 });
}
// ---- come down: a heap of its own bones on the sheet they were wound in, the skull on top looking out; and every bone's way there and back
const HEAP = { tF: [-13, 3, 96], sF: [6, 2.6, 84], fF: [15.5, 4, -6], tN: [-3, 2.6, 88], sN: [-14, 5.4, 108], fN: [-20, 4, -12], pel: [-15, 6, -64], cage: [-7.6, 10.4, -62], uF: [2, 5, 62], wF: [12, 3, 98], hF: [17, 2.6, 92], uN: [-9, 3.4, 78], wN: [4.6, 3.8, 100], hN: [11, 3.4, 78], head: [4.6, 6.4, 0, 0], wrap: [-18, 6.4, -34], rag: [-7, 2, 0] };
const FAR = { tF: [-23, 2.2, 82], sF: [14, 2.2, 97], fF: [24, 4, -8], tN: [-8, 2.4, 95], sN: [-30, 2, 86], fN: [-37, 4, 8], pel: [-17, 5, -80], cage: [-6, 6.8, -84], uF: [6, 2.2, 78], wF: [21, 2, 88], hF: [33, 2, 84], uN: [-13, 2.4, 100], wN: [-5, 2.2, 94], hN: [1, 2, 92], head: [27, 3.6, 0, 0], wrap: [-22, 5, -40], rag: [-13, 2, 0] };
const ORDER = ['wrap0', 'uF', 'wF', 'hF', 'tF', 'sF', 'fF', 'wrap', 'pel', 'cage', 'sN', 'fN', 'tN', 'uN', 'rag', 'wN', 'hood', 'hN', 'head'];
const WHOLE = ['wrap0', 'uF', 'wF', 'hF', 'tF', 'sF', 'fF', 'pel', 'tN', 'sN', 'fN', 'rag', 'cage', 'head', 'uN', 'wN', 'wrap', 'hN'];   // (barely loosed: laid as they are when it stands)
const LATE = { head: 0.22, cage: 0.12, wrap: 0.16, uN: 0.05, uF: 0.05 };
function inPieces(st, p, g, P) {
  const { ox, oy } = st.frame, Z = heaped(P, HEAP), A = p.far ? heaped(P, HEAP) : { ...lay0(g, p.na, p.fa), wrap: { c: add(g.aN.sh, [-0.4, 0]), a: g.tilt, l: 0, q: 0 }, rag: { c: g.m(-2, 1), a: 0, l: 0, q: 0 } }, T = between(A, p.far ? heaped(P, FAR) : Z, p.fall, p.far ? {} : LATE, p.far ? 1 : p.e ?? 1.8, p.spin || {});
  if (p.lift) for (const [n, [x, y, a]] of Object.entries(p.lift)) if (T[n]) { T[n].c = add(T[n].c, [x, -y]); T[n].a += a || 0; }
  const flat = clamp((p.fall - 0.4) / 0.6), q = T.wrap.c;
  loose(st, T, p.fall < 0.5 && !p.far ? WHOLE : ORDER, HEAD, p.head, {
    // the rest of the sheet, spread under all of it
    wrap0: () => { if (p.fall < 0.5 && !p.far) { const w = p.fall * 60; sheet(st, add(T.wrap.c, sub(g.nape, g.aN.sh)), [-26 - w, -30 - w, -40 - w, -60, -80], [-14 - w, -22 - w, -36 - w, -58, -80]); } else lay(st, (L) => { const w = (p.far ? 20 + p.fall * 7 : 20) * (p.far ? 1 : flat), h = p.far ? 3.4 - p.fall : 3.6, f = (x, y) => [ox - 4 + x, oy - y]; shape(L, f, [[-w, 0, 1], [-w * 0.86, h * 0.7], [-w * 0.4, h], [w * 0.2, h * 0.8], [w * 0.8, h * 0.9], [w, 0, 1]], SHEET, 2, { planes: [[3, [[-w, h * 0.5], [w, h * 0.6], [w, h + 2], [-w, h + 2]]]], lines: [[1, [[-w * 0.5, h * 0.7], [-w * 0.2, 0]]], [1, [[w * 0.4, h * 0.6], [w * 0.7, 0]]]], top: 1, under: -1, back: -1 }); }, { sep: INK }); },
    // the rag: still on its hip while there is a hip to hang from; then limp over the hip bone and out along the floor
    rag: (s) => { if (p.fall < 0.9 && !p.far) { const h = frameAt(T.pel.c, T.pel.a * Math.max(0, 0.8 - p.fall)), sag = Math.min(p.fall, 0.5) * 26; return lilac(st, (x, y) => h(x, y - 1.6), [-8 - sag, -4 - sag, 2, 8 + sag, 14 + sag]); }
      lay(st, (L) => stamp(L, LIMP, [s.c[0], oy - 1]), { sep: INK }); },
    // the hood it has rolled out of, fallen flat
    hood: () => { if (p.far && p.fall > 0.5) lay(st, (L) => stamp(L, HOODS[p.fall > 0.8 ? 1 : 0], [ox + lerp(13, 11, (p.fall - 0.5) * 2), oy - (p.fall > 0.8 ? 1 : 3)]), { sep: INK }); },
    ...(p.far && p.fall > 0.5 ? { head: (s) => lay(st, (L) => stamp(L, BARE, s.c), { sep: INK }) } : {}),
    // the turns about its shoulder, and what hangs from them, until there is no shoulder
    wrap: (s) => wound(st, frameAt(s.c, s.a)),
  });
  const hi = p.far || p.fall > 0.7 ? 16 : R(lerp(K.h, 18, p.fall));
  return finish(st, { foot: 60, bright: 99, body: p.far || p.fall > 0.5 ? [-13, -16, 26, 16] : [-10, -hi, 22, hi], keep: (c) => BONE.slice(4).includes(c), hold: (c) => BONE.includes(c), tip: [R(T.head.c[0] - ox) + 5, R(T.head.c[1] - oy) - 6], air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, [ENV.stone[4], ENV.stone[5], ENV.stone[6]]); } : 0 });
}
// ---- what it does
const hung = springs(rig, IDLE, [{ at: 'nape', rest: IDLE.tails[0], k: 0.16, g: 0.16, c: 0.24, l: 9, f: -0.4 }, { at: 'nape', rest: IDLE.tails[1], k: 0.15, g: 0.18, c: 0.24, l: 9, f: -0.4 }, { at: 'belt', rest: IDLE.tails[2], k: 0.16, g: 0.2, c: 0.26, l: 10, f: 0 }]);
const up = (x = 0, y = 0) => ({ ...TELL, an: [-11.4 + x, 62 + y], en: [-15.6 + x, 52.6 + y], af: [9 + x, 64 + y] });
const FOURS = { hip: [-13, 20.6], lean: 72, curl: 10, head: 'up', hx: 0.4, hy: 3.4, an: [10, 6], bn: -1, af: [17, 5.4], bf: -1, fn: [-8, 0, 0], ff: [-20, 0, 16], tw: -0.6, na: 78, fa: 80, open: 20, curlF: 8, tails: [[-64, -52, -36, -20, -10], [-52, -40, -26, -14, -6], [-6, -6, -4, -2, 0]] };
const crossed = (x, y) => ({ an: [20.4 + x, 39.6 + y], en: [12.4 + x, 33 + y], af: [14 + x, 42.4 + y], ef: [17 + x, 32.4 + y] });   // (its arms, crossed below the wrists: the near hand out, the far one in)
const CROSS = { hip: [-4, 21.4], lean: -3, curl: 18, head: 'down', hx: -4, sn: [3, 0], ...crossed(0, 0), fn: [7, 0, 0], ff: [-13, 0, 0], tw: 1, fists: 1 };
const clips = {
  // it hangs from its own shoulders, rocking; the fingers never stop
  idle: { loop: 1, keys: hung([k(10, {}), k(8, { hip: [-3, 24], curl: 21, an: [13, 20.4], af: [18, 26.4], curlF: 44 }), k(9, { hip: [-3.2, 23.8], curl: 22, an: [12.6, 20], af: [17.6, 26.6], curlF: 50, head: 'down' }), k(10, { hip: [-3, 24.2], curl: 21, an: [13, 20.6], af: [18.2, 27.4], curlF: 40, head: 'down' }), k(8, { hip: [-2.8, 24.6], an: [13.4, 21.4], af: [18.4, 28], curlF: 28 })], true) },
  // a shamble: it falls from foot to foot, its hands before it
  walk: { loop: 1, speed: 0.4286, keys: hung(stride(7, 3, 1, -3.4, 0.8, (j, a, b) => ({ hip: [-2.6 + b * 0.5, 24 + [0, -0.8, 0.4, 1][j % 4]], lean: 18 + [0, 3, 1, -2][j % 4], curl: 20 + a * 1.6, head: j % 4 === 1 ? 'down' : 'level', tw: -b * 1.8, an: [13 - b * 2.4, 22 + Math.abs(a) * 1.4], af: [18 + b * 2.8, 27 - Math.abs(a)], curlF: 34 + a * 12 })), true) },
  // both hands up over its head, held; and down with all of them
  claw: { tell: [2, 'glint', 20], hit: { 5: [4, -48, 33, 44], 6: [4, -48, 33, 44] }, keys: hung([
    k(5, { hip: [-5, 21.6], lean: 24, curl: 24, head: 'down', an: [4, 14], af: [9, 17], na: 60, fa: 64, fn: [4, 0, 0], ff: [-12, 0, 0] }),
    k(4, { hip: [-5, 25], lean: 0, curl: 8, head: 'level', an: [8, 46], af: [16, 48], na: 120, fa: 116, fn: [6, 3, -10], ff: [-11, 0, 0] }),
    k(12, up(0, 0)), k(9, { ...up(-1.4, 0.8), hip: [-6, 26.2], lean: -15, open: 20, curlF: 24 }),
    k(3, { hip: [-1, 26.4], lean: 4, curl: 6, head: 'level', an: [9, 60], bn: -1, sn: [0.6, -1], af: [18, 59], bf: -1, na: 104, fa: 100, open: 20, curlF: 30, fn: [11, 1, -4], ff: [-11, 0, 10], tw: 0.6 }),
    k(2, { hip: [4, 23], lean: 24, curl: 14, head: 'down', an: [24, 33], bn: 1, sn: [1.4, 0], af: [27, 38], bf: -1, na: 64, fa: 62, open: 20, curlF: 22, fn: [13, 0, 0], ff: [-12, 0, 24], tw: 1.6, air: scratch([25, 60, 35, 41, 2], [22, 57, 31, 41, 2]) }),
    k(4, { hip: [5, 20.6], lean: 34, curl: 20, head: 'down', an: [22.6, 15], bn: -1, sn: [1.4, 0], af: [27, 17], bf: -1, na: 40, fa: 42, open: 20, curlF: 24, fn: [13, 0, 0], ff: [-12, 0, 30], tw: 2 }),
    k(10, { hip: [4, 19.6], lean: 36, curl: 24, head: 'bow', an: [15, 8], af: [20, 9.4], na: 34, fa: 40, fn: [13, 0, 0], ff: [-12, 0, 26], tw: 1.4 }),
    k(8, { hip: [1, 21.6], lean: 28, curl: 24, head: 'down', an: [13, 14], af: [18, 18], na: 74, fa: 76, fn: [9, 2, -6], ff: [-11, 0, 8], tw: 0.6 }),
    k(6, { hip: [-2, 23.6], lean: 20, curl: 21, an: [13, 19], af: [18, 25], na: 96, fa: 92, fn: [5, 2, -6], ff: [-10, 0, 0] }),
  ]) },
  // down on all fours like a cat at a hole, held; then along the floor at his shins. Jump it
  spring: { tell: [1, 'glint', 24], hit: { 3: [4, -22, 32, 21], 4: [4, -22, 34, 21] }, go: { 3: 5.4, 4: 4.2, 5: 1.6 }, ev: { 3: 'swirl', 5: 'slide' }, keys: hung([
    k(5, { hip: [-6, 19], lean: 44, curl: 18, head: 'level', an: [11, 14], af: [17, 16], na: 70, fa: 74, fn: [2, 0, 0], ff: [-13, 0, 10] }),
    k(14, FOURS), k(12, { ...FOURS, hip: [-17, 21.6], lean: 78, an: [9.4, 6], af: [16.4, 5.4], open: 24, ff: [-21, 0, 24], fn: [-9, 0, 8] }),
    k(3, { hip: [-6, 17], lean: 78, curl: 4, head: 'up', hx: 0.6, hy: 3, an: [24, 13], bn: -1, sn: [1, 0], af: [27, 11], bf: -1, na: 86, fa: 84, open: 22, curlF: 26, fn: [-20, 1, 40], ff: [-29, 3, 62], tw: 1, dust: [[-30, 3.4]], air: low }),
    k(4, { hip: [-5, 14], lean: 80, curl: 2, head: 'up', hx: 0.6, hy: 3, an: [25, 8.4], bn: -1, sn: [1, 0], af: [28, 7], bf: -1, na: 78, fa: 80, open: 22, curlF: 30, fn: [-23, 0.6, 58], ff: [-30, 2, 70], tw: 1.4, air: low }),
    k(7, { hip: [-6, 10.6], lean: 84, curl: 0, head: 'level', hy: 2, an: [23, 4.6], bn: -1, af: [27, 4], bf: -1, na: 84, fa: 86, open: 18, curlF: 10, fn: [-24, 0, 66], ff: [-30, 0, 74], dust: [[26, 3], [-20, 2.6]] }),
    k(14, { hip: [-7, 9.6], lean: 86, curl: 4, head: 'down', hy: 1, an: [20, 4.4], bn: -1, af: [25, 3.8], bf: -1, na: 86, fa: 88, open: 16, curlF: 4, fn: [-22, 0, 60], ff: [-30, 0, 74] }),
    k(7, { hip: [-8, 15], lean: 62, curl: 18, head: 'down', an: [11, 7], bn: -1, af: [17, 6], bf: -1, na: 78, fa: 80, fn: [-6, 0, 0], ff: [-20, 0, 34] }),
    k(7, { hip: [-5, 21], lean: 34, curl: 22, head: 'level', an: [12, 15], af: [17, 20], na: 86, fa: 86, fn: [1, 0, 0], ff: [-13, 0, 8] }),
  ]) },
  // its forearms crossed before its skull: a light blow only rattles them
  guard: { keys: hung([k(4, { ...CROSS, hip: [-3, 22.8], lean: 4, hx: -1.6, ...crossed(-1, -6) }), k(20, CROSS), k(16, { ...CROSS, hip: [-4.4, 20.8], ...crossed(-0.4, -0.8) }), k(6, { hip: [-3, 23.2], curl: 22, an: [14, 28], af: [18.6, 30], na: 100, fa: 98 })]) },
  jolt: { keys: hung([k(3, { ...CROSS, hip: [-9, 21], lean: -12, hx: -2, ...crossed(-9, 1), head: 'shut', fn: [3, 2, -12] }), k(5, { ...CROSS, hip: [-8, 21], lean: -8, hx: -3, ...crossed(-6, 0.4) }), k(6, { ...CROSS, hip: [-5.4, 21.4], ...crossed(-1.6, 0) })]) },
  hurt: { keys: hung([k(3, { hip: [-8, 25], lean: -10, curl: -4, head: 'shut', an: [2, 34], af: [12, 42], na: 120, fa: 140, open: 24, curlF: 0, fn: [1, 3, -16], ff: [-14, 0, 0], tw: -1.4 }), k(6, { hip: [-8, 23], lean: 8, curl: 16, head: 'slump', an: [8, 20], af: [13, 25], na: 70, fa: 90, fn: [-1, 0, 0], ff: [-14, 0, 0], tw: 0.4 }), k(6, { hip: [-5, 23.6], lean: 15, curl: 20, head: 'down', an: [11, 20], af: [16, 25], fn: [1, 0, 0], ff: [-11, 0, 0] })]) },
  // it lets go of itself, from the knees up
  collapse: { ev: { 2: 'rattle', 3: 'thud' }, keys: [k(3, { hip: [-6, 22], lean: 6, curl: 10, head: 'shut', an: [6, 22], af: [12, 28], fall: 0.12, spin: {} }), k(4, { hip: [-6, 22], lean: 6, curl: 10, head: 'out', an: [6, 22], af: [12, 28], fall: 0.45 }), k(3, { hip: [-6, 22], lean: 6, curl: 10, head: 'out', an: [6, 22], af: [12, 28], fall: 0.74 }), k(4, { head: 'out', fall: 1, lift: { head: [1, 2.6, 0], cage: [0, 1.6, 6], hF: [2, 1, 0], uN: [-1, 2, 8], sN: [-2, 1.4, -8] }, dust: [[-20, 4], [20, 4]] }), k(6, { head: 'out', fall: 1 })] },
  // and it is not dead: a finger, an eye, a bone that shifts
  heap: { loop: 1, keys: [k(14, { fall: 1, head: 'out' }), k(4, { fall: 1, head: 'out', lift: { hN: [0.6, 1.4, 10] } }), k(12, { fall: 1, head: 'level' }), k(4, { fall: 1, head: 'level', lift: { cage: [0, 1, 4], hN: [0, 0, -8], head: [0, 1, 0] } }), k(6, { fall: 1, head: 'level', lift: { hF: [1, 1, 8] } })] },
  // every bone back the way it came
  knit: { ev: { 1: 'rattle', 4: 'rattle' }, keys: [k(4, { fall: 1, head: 'level', lift: { head: [0, 3, 0], cage: [0, 2, 8], hN: [1, 3, 12], hF: [-1, 3, -10], sN: [0, 2, 10], tN: [0, 1, -8] } }), k(3, { fall: 0.82, e: 1.1, head: 'level' }), k(3, { fall: 0.58, e: 1, head: 'level' }), k(3, { fall: 0.32, e: 1, head: 'level' }), k(4, { fall: 0.1, e: 1, head: 'level', hip: [-3, 22], curl: 26 }), ...hung([k(4, { hip: [-3, 20.4], lean: 26, curl: 28, head: 'bow', an: [9, 14], af: [14, 16], na: 60, fa: 64 }), k(5, { hip: [-4, 25.6], lean: 4, curl: 6, head: 'up', an: [9, 27], af: [17, 32], na: 104, fa: 108, open: 24, curlF: 6 }), k(8, { hip: [-3, 24.8], lean: 15, curl: 18, an: [13, 22], af: [18, 28] })])] },
  jump: { keys: hung([k(6, { hip: [-4, 18.4], lean: 30, curl: 22, head: 'down', an: [7, 12], af: [12, 14], na: 60, fa: 64, fn: [3, 0, 0], ff: [-10, 0, 16] }), k(6, { hip: [-3, 29], lean: 8, curl: 10, head: 'up', an: [9, 46], bn: -1, af: [17, 48], bf: -1, na: 130, fa: 126, fn: [2, 7, 24], ff: [-11, 3, 50] }), k(6, { hip: [-3, 29], lean: 10, curl: 16, head: 'down', an: [15, 40], bn: -1, af: [20, 42], bf: -1, na: 96, fa: 92, open: 22, fn: [6, 7, -8], ff: [-9, 9, 14] })]) },
  land: { keys: hung([k(4, { hip: [-4, 16.6], lean: 36, curl: 24, head: 'down', an: [10, 7], af: [16, 6], na: 74, fa: 78, fn: [4, 0, 0], ff: [-11, 0, 20], dust: [[-20, 3], [20, 3]] }), k(6, { hip: [-3, 21.6], lean: 24, curl: 22, an: [12, 16], af: [17, 21], na: 90, fa: 88 })]) },
  // struck while it lies there: the bones go their own ways, and stay
  death: { ev: { 0: 'rattle', 2: 'thud' }, keys: [k(3, { far: 1, fall: 0.2, head: 'out', lift: { head: [2, 8, 0], cage: [-1, 5, -10], wF: [2, 5, 20], hF: [3, 9, 30], sN: [-3, 6, -24], tF: [-2, 4, 14], uN: [-1, 7, 30], hN: [1, 6, -20], fF: [2, 4, 20], fN: [-3, 7, -30] } }), k(4, { far: 1, fall: 0.64, head: 'out', lift: { head: [1, 7, 0], cage: [0, 3, -4], wF: [2, 7, 34], hF: [2, 8, 60], sN: [-2, 7, -40], tF: [-1, 4, 20], uN: [0, 6, 50], hN: [1, 5, -30], fF: [1, 5, 34], fN: [-2, 6, -50] } }), k(5, { far: 1, fall: 0.94, head: 'out', lift: { head: [0, 1.4, 0], hF: [0, 2, 20], sN: [0, 1.6, -10], uN: [0, 1.4, 14] }, dust: [[-30, 3.4], [26, 3.4]] }), k(46, { far: 1, fall: 1, head: 'out' })] },
};
export const TABLE = clips;
TABLE.back = { loop: 1, keys: [4, 3, 2, 1, 0, 7, 6, 5].map((j) => ({ dur: 4, p: { ...clips.walk.keys[j].p, lean: 10 } })) };
for (const c of Object.values(TABLE)) if (c.tell && !c.tell[3]) { const p = { ...IDLE, ...c.keys[c.tell[0]].p }, q = rig(p).aN.wr; c.tell = [...c.tell.slice(0, 3), [R(q[0]) + 5, R(q[1]), 1, 1]]; }
export const bakeKind = () => ({ clips: bakeClips(K, paint, TABLE) });
