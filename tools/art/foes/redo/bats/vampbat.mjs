// The Vampire Bat of the Gallowswood. It is already full of somebody, and it is still coming: a starved little body on
// long scythes of wings, carrying the last man it drank under it in a bag of its own skin, stretched so thin that he
// shines through. Two lancets that will not go back into its mouth, and a hole where a nose was.
import { SKIN, HOT, TOOTH, Z, Frame, Img, wing, hand, ear, thumb, rod, pline, bend, mk, grid, rows, stamp, finish, mixP, reel, tween, INK, R } from './_brood.mjs';
export const K = { w: 7, h: 22 };
const FUR = Z.batFur;
const ARM = [FUR[1], FUR[2], FUR[3], FUR[4], FUR[5]];
const P = { a: FUR[0], b: FUR[1], c: FUR[2], d: FUR[3], e: FUR[4], f: FUR[5], k: INK, 1: HOT[0], 2: HOT[1], 3: HOT[2], 4: HOT[3], 5: HOT[4], 6: HOT[5], t: TOOTH[1], T: TOOTH[2], W: TOOTH[3], p: Z.pink[1], q: Z.pink[2], s: SKIN[1], S: SKIN[2], x: SKIN[3], X: SKIN[4], h: SKIN[5] };
const HEAD_PX = { peek: `
    f.....f...........
    fe....fe..........
    dXe...eXe.........
    dXhe..dXhe........
    bSXhe.bSXhe.......
    .bSxhe.bSxhd......
    ..bSxeeeeSxeed....
    ..abcdeeffeeeefd..
    .aabckkkeeffeeeeqc
    .abbck666keeeeeqkq
    .abbccdk566keeeqqq
    .abbcccddkkkdddccc
    ..abbcccdddkkkkkkk
    ..aabbcccdkk1kWWkW
    ...aabbccckk11WWkW
    ...aabbbccck11kWkW
    ....aabbbcckk1kWkT
    ....aaabbbccckkTk.
    .....aaabbbcccddc.
    ......aaaabbbcc...` };
const HEAD = {
  level: mk({ pivot: [4, 14], px: `
    ...f....f........
    ...fe...fe.......
    ...eXe..eXe......
    ...eXXe.dXXe.....
    ...dShXedShXe....
    ...dSxXeeSxhe....
    ...cSSxhdSSxe....
    ....cSSxeeSSe....
    ....bcSSeeeSeed..
    ...bbcdeefeeeeed.
    ..abbcdeefffeeeed
    ..abbccdeeeeeeedd
    .aabbcddkkkeeedc.
    .abbccdkk65kkdqcq
    ..abbccdk43kkqkpk
    ..aabbccckkkkkkkk
    ...aabbck1kkkWkWk
    ....aabbk11k.W.W.
    .....aabbkkkkT.W.
    ......aabbcdct.T.
    ........aabb.....` }, P),
  // the jaw let down out of its way, the lancets stood forward, the eye wide
  tell: mk({ pivot: [4, 10], px: `
    f....f...........
    fe...fe..........
    dXe..eXd.........
    bXhe.aSXd...f....
    bSXhe.aSXd..fe...
    .aSxhe.aSxddeed..
    ..aSxeeeeeffeeedc
    ..abbcdekkkkeeqcq
    .aabbcdkk655kdqkp
    .abbccdk2544kkkkk
    ..abbccdk32kkWkWW
    ..aabbcck133kWkWk
    ...aabbck2443WkWk
    ...aabbbk1343WkW.
    ....aabbck122T.W.
    ....aabbbck11..W.
    .....aabbbcdkt.T.
    ......aaabbcd....
    ........aabb.....` }, P),
  // what shows of it between its shut wings: the ears, the brow, and on the dark under it one eye and the two lancets
  peek: mk({ pivot: [6, 11], px: HEAD_PX.peek }, P),
};
// the same with its eye still shut; the head of it hung upside down, asleep and awake; and dead, its chin on the ground
HEAD.shut = { ...HEAD.peek, img: grid(rows(HEAD_PX.peek), { ...P, 6: FUR[1], 5: HOT[1] }) };
const HUNG = (o) => mk({ pivot: [6, 0], px: `
  ...aabbcc.....
  ..aabcckkTkT..
  .aabbcdkkWkWd.
  .abbccddkkkqdq
  .abccde${o ? '65' : 'kk'}keeqkq
  .bcddee${o ? '66' : 'dk'}eeeed.
  ..cdeefffeeed.
  ..dSXedeedSXe.
  ..dSxXe.dSxXe.
  ...dSXe..dSXe.
  ...ddXe..ddXe.
  ....de....de..
  ....f.....f...` }, P);
const DEAD = mk({ pivot: [4, 8], px: `
  ......cdeed......
  .dXXdcdeefeeed...
  dSxXedeeffeeeedd.
  .dSxeddekkkeeeedc
  ..abbcdekkdddkqcq
  ..aabbccckkkkkkpk
  ...aabbckkWkkWk..
  ....aabbbbWbbWb..
  .....aaaaaTaaT...` }, P);
// dead: the shoulder is the highest of it, the back runs down from there to the hips, and what it drank lies slack and
// dull under it, tufts of its flank hanging over that, so that it is a belly and never a pool.
// pivot: the ground under the shoulder
const LAID = mk({ pivot: [18, 12], px: `
  ................ddeed.......
  .............ccdeeffeed.....
  ...........bccdeeeffeeedc...
  .........bccddcdeeeeeeddcb..
  .......bccdddcbccdeedddccbb.
  .....bccdddccbabbccdddccbbb.
  ...bccddccbbbaaabbccccbbbba.
  ..bcddccbbaaabbaaabbbbbbbaa.
  .bccccbbbSxScbSSbbaabbbaaaa.
  .bbbbbcb33xSbcb33xcbaaaaaa..
  ..bbb12bc3333bc332bbSbaaa...
  ...b1112b22322b2221bbbb.....
  ....b11111111111111bb.......` }, P);
const CHEEK = mk({ pivot: [5, 13], px: `
  .f...............
  .fe..............
  .dXe.............
  .dXhe............
  ..dShe...........
  ..dSxhe..........
  ...dSxedeeed.....
  ..cdeefffeeeed...
  .bcdeeffffeeeedc.
  abcdeeeeeeeeeeqqc
  abcddkkkeedddcqkq
  .abbccddkkkkkkkqb
  ..aabbcccdWkkWbb.
  ...aaaabbbWbbW...` }, P);
const GAP = mk({ pivot: [2, 1], px: `
  .kkkkkk.
  kkk655kk
  kkkkk4kk
  .kkkkk..` }, P);
// the trunk, slung nose-up from the shoulders: a hump of muscle that works the wings, a starved flank, a rump
const TRUNK = mk({ pivot: [9, 5], px: `
  ........deeffe...
  ......cdeedeffed.
  ....ccdedcdeefedc
  ...bcddcbcdeddeec
  ..bcdccbbcdcccddb
  .bcdccbabccbbccdb
  .bcdcbaabcbaabccb
  bccdbabaabcaabbb.
  bcccbabaaabaaba..
  .bccbaaaaaaa.....
  ..bbaa...........` }, P);
// its belly, let out under it like a sack: ribs and slack skin at the top, and in the bottom of it, up to a bright line,
// him. The line slops about as it flies. pivot: where it leaves the ribs
const BAG = {
  full: mk({ pivot: [9, 0], px: `
    ..bSSSbSSSbSSb...
    .bSxSSbxXSbxXSb..
    .bSSxSSSxXSSXxS..
    bSbSSxSSSxXSXXxS.
    bS4bSSxSSxxXSXxxS
    b2344bSSSSxxX444x
    b1223444444443334
    .1122333233233334
    .b11223321333233x
    ..b1112331223322.
    ...b11112211221b.
    .....b111111bb...
    .......bbbb......` }, P),
  // thrown up on the down-stroke: it hangs long, the line level
  long: mk({ pivot: [8, 0], px: `
    ..bSSbSSSbSb...
    ..bSSbxXSbXSb..
    ..bSxSSxXSSXS..
    .bSSxSSxXXSXxS.
    .bSbSxSSxXSXxS.
    .bSSSSxSSxXXxxS
    .b34444SSxX4444
    .b1233344444334
    .b1122333233334
    ..b11233213333x
    ..b11123312332.
    ...b111223122b.
    ....b11112211b.
    ......b1111b...` }, P),
  // falling: it rides up against the ribs and spreads
  flat: mk({ pivot: [10, 0], px: `
    ..bSSbSSSbSSSbSSb..
    .bSxSSxXSbxXXSxXSb.
    bSSSxSSxXSSXXxSXxS.
    bS44SSxSSxXXSXX444S
    b1234444SSx44444334
    b112233344443333334
    .b1122332333213323x
    ..b11112331123322b.
    ....bb111221111b...
    .......bbbbbbb.....` }, P),
  // it has been let go of: a wrinkled purse
  empty: mk({ pivot: [7, 0], px: `
    ..bSSSbSSSbSb..
    ..bSxSbSxSSbb..
    ...bSSxbSSxb...
    ...bbSSbSSb....
    ....bSxSbb.....
    ....bbSSb......
    ......bb.......` }, P),
  // drawn up hard under the ribs before it spits: a tight ball, and hot
  tight: mk({ pivot: [8, 0], px: `
    ...bSSbSSSbSb...
    ..bSxSSxXSxXSb..
    .b34444444445Sb.
    .b2334445555544b
    b12333444455554x
    b11233334444444x
    .b1122333334433b
    .bb112223333322.
    ...b1112222211b.
    ....bbb1111bb...` }, P),
  // on the ground: sat on it, and gone slack
  sat: mk({ pivot: [10, 0], px: `
    ...bSSbSSSSbSSSbSS...
    .bSxSSxXSSxXXSxXXSb..
    bSSxSSSxXSSxXXSxXXSb.
    b34444SSSxXSX4444444b
    b12333444444443333334
    b11223323333323332333
    .b1122221222232222233
    ..bb11111111122111bb.` }, P),
  slack: mk({ pivot: [11, 0], px: `
    ....bSSSbSxSSbSSbS.....
    ..bSSxSSSbSxXSbSxXSb...
    .bS33SSxSSSSxSSS333SSb.
    b122333332SS2333333222b
    bbb111222111122211111bb` }, P),
};
const W = { up: 7, fore: 13, fing: [24, 19, 15], thick: 1, web: SKIN, sag: 0.27, sagIn: 0.34, lead: 1.7, arm: ARM, arms: [2.1, 1.4, 1.1], claw: 4 };
// the beat: 0 the top of it, 1 to 4 the down-stroke (the skin full, the fingers wide), 5 to 7 the way up (the hand
// folded in and dragged). bob: the body falls while the wings come up and is thrown up as they come down
export const BEAT = [
  { h: 38, f: 52, m: 38, fan: 96, curl: 4, fill: 0.5, fold: 0.1, bob: 3, bag: 'flat', sag: 0 },
  { h: 24, f: 34, m: 28, fan: 104, curl: -6, fill: 1, fold: 0, bob: 1, bag: 'full', sag: 1 },
  { h: 4, f: 14, m: 15, fan: 108, curl: -14, fill: 1, fold: 0, bob: -1, bag: 'long', sag: 2 },
  { h: -22, f: -14, m: -5, fan: 100, curl: -6, fill: 0.8, fold: 0, back: 1, bob: -3, bag: 'long', sag: 1 },
  { h: -38, f: -34, m: -40, fan: 80, curl: 14, fill: 0.4, fold: 0.2, back: 1, bob: -4, bag: 'full', sag: 0 },
  { h: -8, f: -46, m: -70, fan: 46, curl: 22, fill: 0.1, fold: 0.9, back: 1, bob: -3, bag: 'full', sag: -1 },
  { h: 30, f: 6, m: -62, fan: 38, curl: 24, fill: 0.1, fold: 1, bob: 0, bag: 'flat', sag: -1 },
  { h: 42, f: 46, m: -4, fan: 60, curl: 16, fill: 0.2, fold: 0.6, bob: 2, bag: 'flat', sag: 0 },
];
// shut in its own wings, hauled upright, the wrists up beside its jaws, the fingers crossed over him. wrap: 1 shut, less
// than that still closing (or opening)
export const TELL = { wrap: 1, bob: 1, head: 'peek' };
const SHUT = { ...W, sag: 0.1, glow: 0.1 }, near5 = [[[1, 16], [3, 2]], [[-3, 14], [-5, 3]], [[-8, 9], [-12, 1]]], far5 = [[[1, 16], [1, 2]], [[6, 13], [8, 2]], [[9, 7], [13, -1]]];
// hung by its feet: the same, the other way up, the wrists down by its cheeks and the fingertips up at its heels
const nearH = [[[2, -13], [4, -2]], [[-3, -12], [-6, -2]], [[-7, -8], [-12, 0]]], farH = [[[-1, -13], [0, -2]], [[4, -12], [7, -2]], [[8, -7], [13, 0]]];
const sheet = (L, q, W0, list, dim, o) => hand(L, list.map(([t, m]) => bend(q(...W0), mixP(q(...m), mixP(q(...W0), q(...t), 0.5), 0.4), q(...t), 14)), { w: SHUT, dim, bone: 1, k: { fill: 1, fold: 0 }, amp: 9, base: 0.5, order: [1, 0], ...o });
// the hind legs, folded up under it and holding on to what it carries
function legs(L, c, sag) {
  const h = [c[0] - 6, c[1] + 4], k = [h[0] - 1, h[1] + 5 + (sag > 0 ? 1 : 0)], f = [h[0] + 3, h[1] + 7 + (sag > 0 ? 1 : 0)];
  rod(L, h, k, 1.8, 1, [FUR[1], FUR[2], FUR[3], FUR[4]]); pline(L, [k, f], FUR[4]);
  for (const [x, y] of [[1, -1], [2, 0], [1, 1]]) { L.px(R(f[0]) + x, R(f[1]) + y, TOOTH[2]); } L.px(R(f[0]) + 2, R(f[1]) + 2, TOOTH[3]); L.px(R(f[0]) + 3, R(f[1]) + 0, TOOTH[3]);
}
const keep = (q) => q === HOT[5] || q === HOT[4], fin = (F) => finish(F, { keep, body: [-7, -22, 14, 22] });
// a key: the wings (h, f, m, fan, curl, fill, fold, back), and
//   bob  the body's rise and fall; dx, hx, hy: the body and the head set forward or down; bag, sag; head
//   far  { h, f, m .. } the far wing's own angles; swept: both wings laid back behind it (the lunge)
export function paint(p) {
  const F = new Frame(160, 124, 80, 84), c = F.P([p.dx || 0, -14 + (p.bob || 0)]), q = (x, y) => [c[0] + x, c[1] + y];
  if (p.lie !== undefined) return lying(F, p);
  if (p.hang !== undefined) {   // from its heels, 26 px up
    const y = p.hang === 2 ? 1 : 0; F.part((L) => { for (const s of [-1, 1]) { rod(L, q(s * 2, -5 + y), q(s * 3, -10), 1.6, 1, [FUR[1], FUR[2], FUR[3], FUR[4]]); for (const d of [-1, 0, 1]) L.px(R(c[0]) + s * 3 + d, R(c[1]) - 11 - (d ? 0 : 1), TOOTH[d < 0 ? 3 : 2]); } });
    F.part((L) => stamp(L, BAG.long, q(0, -6 + y)), { sep: INK }); const was = Img.from(F.img);
    F.part((L) => { sheet(L, q, [8, 6 + y], farH, 1); glow(L, was); }, { sep: INK }); F.part((L) => { sheet(L, q, [-8, 7 + y], nearH, 0); glow(L, was); }, { sep: INK, sepAll: true });
    F.part((L) => stamp(L, HUNG(p.hang === 3), q(0, 5 + y)), { sep: INK }); return fin(F);
  }
  if (p.mask !== undefined) {   // the guard: a shut thing. Both wings right over the face, one across the other, the wrists together above the brow
    const o = p.mask, W1 = [0 - o * 8, -9 + o * 2], W2 = [2 + o * 7, -9 + o * 2], sp = (l, s) => l.map(([t, m]) => [[t[0] + s * o * 7, t[1] - o], [m[0] + s * o * 6, m[1]]]), S1 = { ...SHUT, sag: 0.08 };
    const lay = (L, W0, l, dim) => hand(L, l.map(([t, m]) => bend(q(...W0), q(...m), q(...t), 14)), { w: S1, dim, bone: 1, k: { fill: 1, fold: 0 }, amp: 9, base: dim ? 0.44 : 0.54, order: [2, 1, 0] });
    F.part((L) => { ear(L, q(-4, -5), -82, 8, 4, { fur: FUR, dim: 1 }); ear(L, q(-3, -7), -70, 9, 4.5, { fur: FUR }); });
    F.part((L) => { L.ellipse(R(c[0]), R(c[1]) + 1, 8, 8, FUR[0]); stamp(L, BAG.tight, q(0, 2)); }, { sep: INK });
    F.part((L) => { lay(L, W2, sp([[[10, 0], [10, -7]], [[9, 7], [9, -3]], [[3, 11], [5, 0]], [[-3, 9], [0, 1]]], 1), 1); thumb(L, q(...W2), 1, 66, 4, { dim: 1 }); }, { sep: INK });
    F.part((L) => { lay(L, W1, sp([[[-10, 1], [-10, -7]], [[-9, 8], [-9, -2]], [[-1, 12], [-5, 1]], [[7, 8], [2, 0]]], -1), 0); thumb(L, q(...W1), -1, 66, 4); }, { sep: INK, sepAll: true });
    if (p.eye) F.part((L) => stamp(L, GAP, q(4, -4))); return fin(F);
  }
  if (p.wrap) {
    const o = (1 - p.wrap) * 13, out = (list, s) => list.map(([t, m], i) => [[t[0] + s * o * (1.5 - i * 0.2), t[1] - o * 0.35], [m[0] + s * o * 0.8, m[1]]]), sh = (L, W0, list, dim) => { sheet(L, q, W0, list, dim); glow(L, was); };
    F.part((L) => stamp(L, BAG.long, q(1, -1)));
    const was = Img.from(F.img); F.part((L) => { sh(L, [9 + o * 0.3, -9], out(far5, 1), 1); thumb(L, q(9 + o * 0.3, -9), 1, 74, 6, { dim: 1 }); }, { sep: INK }); F.part((L) => { sh(L, [-9 - o * 0.3, -8], out(near5, -1), 0); thumb(L, q(-9 - o * 0.3, -8), -1, 74, 6); }, { sep: INK, sepAll: true });
    F.part((L) => stamp(L, HEAD[p.head || 'peek'], q(-1 + (p.hx || 0), -7 + (p.hy || 0))), { sep: INK });
    return fin(F);
  }
  const near = [c[0], c[1] - 3], far = [c[0] + 6, c[1] - 4], sw = p.swept;
  const wg = (L, s) => { const d = sw ? -1 : s, k = s > 0 && p.far ? { ...p, ...p.far } : p; wing(L, { S: s < 0 ? near : sw ? [far[0] - 3, far[1]] : far, s: d, proj: s < 0 ? 1 : sw ? 0.9 : 0.7, w: W, k: { ...k, h: k.h + (s < 0 ? 0 : sw ? 14 : 6) }, hip: [c[0] + (d < 0 ? -4 : 6), c[1] + 3], heel: [c[0] + (d < 0 ? -7 : 5), c[1] + 8], dim: s < 0 ? 0 : 1, base: s < 0 ? 0.42 : 0.46 }); };
  F.part((L) => wg(L, 1));
  if (p.streak) F.part((L) => p.streak.forEach(([x, y, n]) => pline(L, [q(x - n, y), q(x, y)], (t) => SKIN[t < 0.4 ? 2 : t < 0.8 ? 3 : 4])));
  F.part((L) => stamp(L, BAG[p.bag || 'full'], [c[0] + (p.bx || 0), c[1] + 4 + (p.sag || 0)]), { sep: INK });
  F.part((L) => stamp(L, TRUNK, c), { sep: INK });
  F.part((L) => legs(L, c, p.sag || 0), { sep: INK });
  F.part((L) => wg(L, -1), { sep: FUR[0] });
  F.part((L) => stamp(L, HEAD[p.head || 'level'], [c[0] + 5 + (p.hx || 0), c[1] - 1 + (p.nod || 0) + (p.hy || 0)]), { sep: INK });
  return fin(F);
}
// on the ground (its feet line is y 0). lie: 0 it lands on what it carries, 1 the wings come down after it, 2 the bag
// gives under it and it settles, 3 still
function lying(F, p) {
  if (p.lie > 1) {
    const i = p.lie - 2, q = (x, y) => F.P([x, y]), lay = (L, l, dim, w) => hand(L, l.map(([a, m, t]) => bend(q(...a), q(...m), q(...t), 14)), { w: { ...W, lead: 0, sag: 0.12, glow: 0.1, ...w }, dim, k: { fill: 0.4, fold: 0.6 }, amp: 9, base: 0.5 });
    F.part((L) => { const W0 = [27, -5 + i]; lay(L, [[W0, [36, -5 + i], [42, -1]], [W0, [33, -2], [37, 0]], [W0, [29, -2], [31, 0]]], 2); rod(L, q(10, -8), q(...W0), 1.4, 1, ARM.slice(0, 4)); });
    F.part((L) => stamp(L, LAID, q(4, i ? 0 : -1)), { sep: INK });
    // the near arm fallen along its side: down to the elbow, and up again to the wrist, a low tent of skin
    F.part((L) => { const W0 = [-22, -8 + i], E = [-13, -4]; lay(L, [[W0, [-31, -9 + i], [-39, -1]], [W0, [-28, -5], [-33, 0]], [W0, [-24, -4], [-26, 0]], [W0, [-18, -4], [-16, 0]]], 0); rod(L, q(-1, -9), q(...E), 1.7, 1.3, ARM); rod(L, q(...E), q(...W0), 1.4, 1.1, ARM); thumb(L, q(...W0), -1, 30, 3.5); }, { sep: INK });
    F.part((L) => stamp(L, CHEEK, q(19, 0)), { sep: INK }); return fin(F);
  }
  const i = p.lie, q = (x, y) => F.P([x, y]), up = [9, 6, 3, 2][i], lo = [0, 0, 1, 1][i], cy = [-14, -13, -9, -8][i], D = p.dim ? 1 : 0;
  const lay = (L, W0, list, dim) => hand(L, list.map(([t, m]) => bend(q(...W0), q(...m), q(...t), 14)), { w: { ...W, sag: 0.1, glow: 0.12 }, dim: dim + D, k: { fill: 0.4, fold: 0.6 }, amp: 9, base: 0.5 });
  F.part((L) => { const W0 = [15, -8 - up]; lay(L, W0, [[[33, -1 - up * 0.8], [25, -8 - up]], [[27, 0], [22, -5 - up * 0.6]], [[19, 0], [18, -4]], [[10, -1], [12, -4]]], 1); rod(L, q(4, cy - 2), q(...W0), 1.6, 1.1, ARM.slice(0, 4)); thumb(L, q(...W0), 1, 50 - lo * 30, 4, { dim: 1 }); });
  F.part((L) => { stamp(L, i < 2 ? BAG.sat : BAG.slack, q(-2, i < 2 ? -8 : -5)); if (i) for (let j = 0; j < L.d.length; j++) { const h = HOT.indexOf(L.d[j]); if (h > 0) L.d[j] = HOT[h - 1]; } }, { sep: INK });
  F.part((L) => stamp(L, TRUNK, q(-3, cy + 1)), { sep: INK });
  F.part((L) => { const W0 = [-15, -8 - up * 1.3]; lay(L, W0, [[[-38, -1 - up * 0.9], [-28, -8 - up * 1.2]], [[-32, 0], [-25, -5 - up * 0.7]], [[-23, 0], [-20, -4 - up * 0.3]], [[-10, 0], [-13, -4]]], 0); rod(L, q(-3, cy - 1), q(...W0), 2, 1.2, ARM.slice(D)); thumb(L, q(...W0), -1, 60 - lo * 40, 4); }, { sep: INK });
  F.part((L) => (i === 0 ? stamp(L, HEAD.level, q(7, cy + 2)) : stamp(L, DEAD, q(i === 1 ? 9 : 10, i === 1 ? -3 : -1))), { sep: INK });
  return fin(F);
}
// he shines through the skin that is shut over him
const glow = (L, was) => { for (let i = 0; i < L.d.length; i++) { if (!(L.d[i] >>> 24)) continue; const b = HOT.indexOf(was.d[i]), s = SKIN.indexOf(L.d[i]); if (b > 0 && s >= 0) L.d[i] = HOT[Math.min(3, Math.max(1, s + (b > 2 ? 1 : 0)))]; } };
const T = tween, B = BEAT, SHUTKEY = { wrap: 1, bob: 1 };
// the wings thrown open as it lets go of the air and goes for him, and the drag of it after
const OPEN = { h: 46, f: 58, m: 44, fan: 88, curl: 0, fill: 1, fold: 0, swept: 1, dx: -1, bob: 0, hx: -1, hy: 1, head: 'tell', bag: 'flat', bx: -3 };
const LUNGE = { h: 26, f: 16, m: 30, fan: 62, curl: -10, fill: 0.9, fold: 0, swept: 1, dx: -4, bob: 1, hx: 0, hy: 2, head: 'tell', bag: 'flat', bx: -4, streak: [[-9, 9, 13], [-13, 12, 9]] };
const DRINK = { h: -14, f: -30, m: -58, fan: 54, curl: 20, fill: 0.5, fold: 0.7, back: 1, far: { h: 4, f: -22, m: -40, fan: 60 }, dx: -3, bob: 0, hx: -1, hy: 3, head: 'tell' };
const REAR = { h: 40, f: 58, m: 22, fan: 88, curl: 4, fill: 0.7, fold: 0, bob: -1, hx: -3, hy: -3, sag: 0 };
const FALL = { h: 50, f: 68, m: 58, fan: 62, curl: 10, fill: 0.4, fold: 0.5, bob: 0, bag: 'long', sag: 1, nod: 2, head: 'level' };
export const KEYS = {
  fly: B, tell: [TELL],
  // six ticks to gather, fourteen shut (its eye comes open in the dark of them), then sixteen out and at him
  attack: [T(B[7], B[0], 0.3, { m: -30, fan: 46, fold: 0.8, bob: 0 }), { ...SHUTKEY, wrap: 0.45, head: 'shut' }, { ...SHUTKEY, head: 'shut' }, { ...SHUTKEY }, { ...SHUTKEY, bob: 2 }, OPEN, LUNGE, { ...LUNGE, h: 20, f: 4, m: 14, hy: 3, streak: [[-10, 8, 7]] }, T(B[2], B[1], 0.5, { hx: 1, hy: 2 })],
  drink: [{ ...DRINK, bag: 'flat' }, { ...DRINK, bag: 'full', hy: 4, f: -36 }, { ...DRINK, bag: 'long', hy: 4, f: -38 }, { ...DRINK, bag: 'full', hy: 3 }],
  hurt: [{ h: 50, f: 24, m: 60, fan: 70, curl: 10, fill: 0.2, fold: 0.6, far: { h: 10, f: -30, m: -50 }, dx: -3, bob: -2, hx: -3, hy: -3, bag: 'long', sag: 1, head: 'tell' }, { h: 20, f: -10, m: 20, fan: 74, curl: 12, fill: 0.2, fold: 0.7, far: { h: 40, f: 40, m: 10 }, dx: -2, bob: 0, hx: -2, hy: 0, bag: 'flat', head: 'tell' }, T(B[0], B[7], 0.5, { nod: 1 })],
  fall: [FALL, { ...FALL, h: 42, f: 78, m: 48, far: { h: 58, f: 60, m: 66 }, hx: -1 }, { ...FALL, h: 58, f: 60, m: 66, far: { h: 42, f: 78, m: 48 } }, { ...FALL, h: 48, f: 74, m: 54, fan: 54, hx: 1, hy: 1 }],
  death: [0, 1, 2, 3].map((lie) => ({ lie })),
  hang: [{ hang: 0 }, { hang: 1 }, { hang: 2 }, { hang: 1 }], wake: [{ hang: 3 }, { hang: 3 }, { mask: 0.2, bob: 0 }, { ...SHUTKEY, wrap: 0.8, bob: 3 }, { ...B[7], bob: 4 }, B[0], B[1]],
  // it hauls itself up and back, squeezes, and lets go of what it carries; then it hangs there with nothing in it
  spit: [T(B[7], REAR, 0.6, { bag: 'flat' }), { ...REAR, bag: 'tight' }, { ...REAR, h: 46, bob: -2, hx: -3, hy: -6, head: 'tell', bag: 'tight' }, { ...REAR, h: 42, bob: -1, hx: -4, hy: -7, head: 'tell', bag: 'tight', sag: 1 }, { h: 10, f: 20, m: 10, fan: 96, curl: -8, fill: 1, fold: 0, dx: -2, bob: 0, hx: 2, hy: 2, head: 'tell', bag: 'empty' }, { ...B[3], hx: 1, hy: 3, head: 'tell', bag: 'empty' }, { ...B[5], hy: 3, bag: 'empty' }, { ...B[6], hy: 3, bag: 'empty' }, { ...B[7], hy: 2, bag: 'empty' }],
  // the guard: two keys to shut, held; then it comes open badly and has to find the air again
  guard: [{ mask: 0.6, bob: 1 }, { mask: 0, eye: 1, bob: 1 }, { mask: 0, eye: 1, bob: 2 }], daze: [{ ...SHUTKEY, wrap: 0.5, head: 'level', hx: 3, hy: 4, bob: 3 }, { ...B[6], hy: 3, bob: 3 }, { ...B[7], hy: 4, bob: 3 }, { ...B[0], hy: 3, bob: 2 }, { ...B[2], hy: 3, bob: 1 }, { ...B[4], hy: 4, bob: 0 }],
};
const thin = (k) => ({ ...k, bag: 'empty', sag: 0 });
// what it spits: a hot clot that wobbles as it flies, and where it lands
const gob = (px) => { const F = new Frame(28, 20, 14, 10); F.part((L) => stamp(L, mk({ pivot: [px.trim().split('\n')[0].trim().length >> 1, px.trim().split('\n').length >> 1], px }, P), F.P([0, 0]))); return finish(F, { keep: () => true, rim: false }); };
const GOB = ['.2333..\n234443.\n3455543\n3456543\n2345432\n.23332.\n..122..', '..333...\n.344433.\n23455543\n23456543\n12344432\n.122322.', '..233..\n.34443.\n2345543\n2345654\n2345543\n.23443.\n..232..', '.2333...\n2344433.\n34565543\n23455432\n.2333321'];
const SPLAT = ['....3..3.....\n..3.44.4.3...\n...345543....\n.23345554332.\n1223333333221', '..3...4...3....\n.....3....4..3.\n3..2.4.3.......\n...234.443.2...\n.12233333332221', '3......4......3\n...2.......3...\n...............\n..2...3.3...2..\n.1122222222211.', '...............\n...............\n...............\n...............\n..11222.22111..'];
export function bakeKind() {
  const C = (n, d, o) => reel(paint, KEYS[n], d, o), fly = [2, 2, 3, 2, 2, 2, 3, 2];
  return { clips: {
    idle: reel(paint, B, [4, 4, 4, 3, 4, 4, 4, 3], { loop: true }), fly: C('fly', fly, { loop: true }), flyE: reel(paint, B.map(thin), fly, { loop: true }),
    attack: C('attack', [3, 4, 5, 9, 8, 3, 5, 4, 4], { go: 5, box: [-2, -20, 16, 18] }), drink: C('drink', 5, { loop: true }), hurt: C('hurt', [3, 3, 2]), fall: C('fall', 4, { loop: true }),
    death: C('death', [3, 4, 5, 26]), hang: C('hang', [26, 8, 26, 8], { loop: true }), wake: C('wake', [7, 5, 3, 4, 4, 4, 3]),
    spit: C('spit', [5, 5, 8, 8, 4, 5, 7, 7, 7], { go: 4 }), guard: C('guard', [2, 12, 10]), daze: C('daze', [5, 5, 5, 5, 5, 5]),
  }, shots: { gob: GOB.map(gob), splat: SPLAT.map(gob) } };
}
