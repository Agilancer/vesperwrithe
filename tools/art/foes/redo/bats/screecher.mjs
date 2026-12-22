// The Screech Bat of the Gallowswood. Two cold little eyes that are not much use to it: it finds you by shouting at you. The
// ears are longer than the rest of it, and the mouth does not stop at the chin: a seam of teeth runs down its throat and
// breast to the belly, held shut until it screams, and then there is nothing else of it.
import { SKIN, HOT, TOOTH, Z, D, Frame, wing, hand, thumb, rod, pline, bend, ear, mk, stamp, finish, mixP, reel, tween, INK, R } from './_brood.mjs';
export const K = { w: 7, h: 22 };
const FUR = Z.wolf, ARM = [FUR[1], FUR[2], FUR[3], FUR[4], FUR[5]];
const P = { a: FUR[0], b: FUR[1], c: FUR[2], d: FUR[3], e: FUR[4], f: FUR[5], g: FUR[6], k: INK, 1: HOT[0], 2: HOT[1], 3: HOT[2], 4: HOT[3], 5: HOT[4], 6: HOT[5], t: TOOTH[1], T: TOOTH[2], W: TOOTH[3], y: Z.bubble[3], Y: Z.bubble[3], s: SKIN[1], L: SKIN[2], M: SKIN[3], N: SKIN[4] };
// the whole of it from the side, shut. The one cold colour on it is in its eye; a leaf of a nose standing on the snout; the lip runs back
// to the cheek, turns, and goes on down the throat and the breast, the teeth of it meeting outside like a badly sewn seam.
// Under the ribs there is no belly at all. pivot: the shoulder
const SHUT = mk({ pivot: [7, 13], px: `
  ................s.
  .....cdeeed....sL.
  ....cdeeffeeed.sL.
  ...bcdeeefffeeesLs
  ...bcdddeeeffedsLd
  ..abccddddkkkkeddd
  ..abcccddckYykbedk
  ...abccdddbkkkcdkk
  ...aabccckkkkkkkkW
  ..aabbcdckkkkkTWkT
  ..abbcdddckkTkkTk.
  ..bccdeeddckkkkk..
  .bcdeeffedckTWWW..
  .bcdeffeedck2kTWW.
  abcdeefedddckkkT..
  abcceddddcdckTWWW.
  abbcdceedccbk2kTWW
  .abccdceddcbckkkT.
  ..abbcddccbcccTWWW
  ....abbccdcbbck2TW
  ......abbccbbckkkT
  ........abbabbkTWW
  .........aabaabkTW
  ..........aaaabb..` }, P);
// the scream: the head flung back off the seam and the breast let down under it, a mouth as long as itself. The teeth are
// set after (JAW, CAGE): under the lip the ones it had, and below them its own ribs, stood up and leaning in
const SCREAM = mk({ pivot: [7, 15], px: `
  ...................dee....
  ................cdefgNe...
  .............ccdefggNNMe..
  ..........bcdeefggfeNMLd..
  .......bbcddeffgfeeLLcd...
  .....bbcddeeffeeedLccc....
  ....bkkkkceeeeedddcc2.....
  ....bkYykcbdeddcc221......
  ...bbckkcbbddcc221........
  ...bcddcbbddcc22k.........
  ...bcddddddcc22k..........
  ..bbcdddddcc2kk...........
  ..bcdeeddcc2kkk...........
  ..bcdeedcc2k11k...........
  .abcdeedc2k122kk..........
  .bcdeedcc2k1332k..........
  .bcdeddcc2k13543k.........
  .bcdeddcc2k123543k........
  .bccdddcc22k123442k.......
  .bccdeddcc2kk122332k......
  .abccdddccc2kk1122231k....
  .abbcddddcc22kk11122321k..
  ..abbcddddcc222kk1112221k.
  ..aabbccdddccc222kk11122k.
  ...aabbccddddccc2222kkk1c.
  ....aaabbccddddcccc222222c
  ......aaabbbccdddddccccccc
  .........aaabbbcccdddddcc.
  .............aaabbbccccb..
  .................aaabb....` }, P);
// on its way open: the head lifting off the seam, the dark coming between the teeth. pivot: the shoulder
const HALF = mk({ pivot: [7, 15], px: `
  ..................s..
  ................sL...
  ......cdeeeed..sLd...
  .....cdeeffeeeesLd...
  ....bcdeefffeeedLeed.
  ...bcdddeeeffeeddedk.
  ...bccddddkkkkeddkkk.
  ..abcccddckYykbekkk..
  ..abbccdddbkkkckkkkW.
  ..aabbcccccbbckkkWkW.
  ..aabbcddddcckk1kkTk.
  ..abbcdddddck2k11kk..
  .bccdeedddck2k122k...
  .bcdeeffdck2k1332k...
  .bcdeffedck2k1332kW..
  abcdeefedck2k122kkW..
  abcceedddcck2k11kTW..
  abbcdceeddck22kkkWW..
  .abccdcedddcc22kTWW..
  .aabbcddcccdcc2kWW...
  ...abbccdccbcc2TW....
  .....abbccbbccdTW....
  .......abbabbccT.....
  ........aabaabb......
  .........aaabb.......` }, P);
// asleep, hung head down with the seam shut; o: awake (the ears are set after, by ear())
const HUNG = (o) => mk({ pivot: [6, 0], px: `
  ...aabbcckT...
  ..aabbccdkkTW.
  ..abbcddckTkkT
  .abbccdddckkWk
  .abccdeedddckk
  .bcddeed${o ? 'kkb' : 'bba'}ddd
  .bcdeef${o ? 'kYyk' : 'dkkb'}dsd
  ..cdeeff${o ? 'kk' : 'ee'}esL.
  ..bcdeeffeesL.
  ...ccdeeee.sL.
  .....ccdd..s..` }, P);
// dead: on its side, the seam fallen a little open. pivot: under the middle of it
const DEAD = [mk({ pivot: [13, 12], px: `
  ..........bccdde........s..
  .......bccddeeeedd.....sL..
  .....bccddeeffeeedd.eeesL..
  ....bbccddeeefeeeddeeffeLd.
  ...abbccddddeeedddddeeefeed
  ..aabbccdddddddccccdbbeeedk
  ..aabbbccccccccbbbccaabddkk
  .aaabbbcccccbbkkkkbccbbdkWk
  .aaaabbbbbbkkkTkkTkkkkkkWkW
  ..aaaabbbckWkkWkkWkkWkkWkW.
  ....aaaabcTWkTWkTWkTWkkTk..
  ......aaaabbbbcbbbccbbbc...
  .........aaaaabbbaabbba....` }, P), mk({ pivot: [13, 9], px: `
  ...........bccdddd......s..
  .......bbccddeeeeeddeeesL..
  ....bbbccddeeeffeedeeffeLd.
  ..aabbccddddeeedddddeeefeed
  .aabbbccccdddccccccdbbeeedk
  .aabbbccccccbbkkkkbcaabddkk
  .aaabbbbbbkkkTkkTkkkkkkkWkW
  ..aaaabbckWkkWkkWkkWkkWkWk.
  ....aaaacTWkTWkTWkTWkkTkc..
  ......aaaaabbbabbbaabbba...` }, P)];
// from the root, the point it leans over, the tip (px from the pivot)
const JAW = [[[13, -10], [15, -8], [15, -5]], [[11, -8], [13, -6], [13, -3]], [[9, -7], [10, -5], [10, -3]], [[7, -5], [8, -4], [8, -2]]];
const CAGE = [[[18, 9], [20, 4], [17, 0]], [[15, 8], [16, 3], [13, -1]], [[12, 6], [12, 2], [10, 0]], [[9, 5], [9, 2], [8, 1]]];
const fang = (L, c, [a, m, b], far) => { const q = pline(L, bend([c[0] + a[0], c[1] + a[1]], [c[0] + m[0], c[1] + m[1]], [c[0] + b[0], c[1] + b[1]], 8), 0) || [], n = q.length; q.forEach(([x, y], i) => { if (i < n * 0.6) L.px(x - 1, y, TOOTH[1]); L.px(x, y, TOOTH[far ? 1 : i < n * 0.35 ? 2 : 3]); }); };
const W = { up: 6, fore: 10, fing: [18, 19, 17, 14], thick: 1, web: Z.violet, thin: [Z.violet[2], Z.violet[3], Z.violet[4], Z.violet[5], Z.violet[6]], sag: 0.2, sagIn: 0.24, quiet: 80, arm: ARM, arms: [2, 1.3, 1], claw: 3.5 };
export const BEAT = [
  { h: 40, f: 56, m: 56, fan: 128, curl: 2, fill: 0.5, fold: 0.1, bob: 3, ears: [-34, 2], cl: -1 },
  { h: 28, f: 44, m: 52, fan: 138, curl: -6, fill: 1, fold: 0, bob: 1, ears: [-40, 0], cl: 0 },
  { h: 4, f: 14, m: 30, fan: 142, curl: -14, fill: 1, fold: 0, bob: -1, ears: [-46, -2], cl: 2 },
  { h: -22, f: -14, m: 6, fan: 128, curl: -6, fill: 0.8, fold: 0, back: 1, bob: -3, ears: [-40, 4], cl: 2 },
  { h: -40, f: -34, m: -30, fan: 100, curl: 14, fill: 0.4, fold: 0.2, back: 1, bob: -4, ears: [-32, 8], cl: 1 },
  { h: -8, f: -46, m: -70, fan: 52, curl: 22, fill: 0.1, fold: 0.9, back: 1, bob: -3, ears: [-26, 8], cl: -1 },
  { h: 30, f: 6, m: -54, fan: 48, curl: 24, fill: 0.1, fold: 1, bob: 0, ears: [-24, 6], cl: -2 },
  { h: 52, f: 62, m: 16, fan: 82, curl: 16, fill: 0.2, fold: 0.6, bob: 2, ears: [-30, 4], cl: -2 },
];
export const TELL = { cup: 1, bob: 1, dx: -2, ears: [-20, 2], cl: 3, scream: 1 };
function foot(L, q, s, lag) { const kn = [q[0] - 1, q[1] + 4], ft = [q[0] - 1 - lag, q[1] + 7]; rod(L, q, kn, 1.6, 0.9, s < 0 ? [FUR[2], FUR[3], FUR[4]] : [FUR[1], FUR[2], FUR[3]]); pline(L, [kn, ft], FUR[s < 0 ? 4 : 3]); for (const x of [-1, 1]) for (const y of [1, 2]) L.px(R(ft[0]) + x, R(ft[1]) + y, TOOTH[s < 0 ? 2 : 1]); }
const keep = (q) => q === HOT[5] || q === HOT[4] || q === P.y || q === P.Y, fin = (F) => finish(F, { keep, body: [-7, -22, 14, 22] });
// one step more of the night's light on what faces up: the first px of a ramp met from above in each column (a few px deep), as
// far down as y1, so that the edge of the skin and the skull are found against the wood
const crest = (L, ramp, y1 = 1e9, deep = 2) => { const m = L.img || L; for (let x = 0; x < m.w; x++) { let n = 0; for (let y = 0; y < Math.min(m.h, y1) && n < deep; y++) { const i = ramp.indexOf(m.get(x, y)); if (i < 0) { if (n) break; continue; } if (i > 0 && i < ramp.length - 1) L.px(x, y, ramp[i + 1]); n++; } } };
// the fur of its back, that its near wing covers whenever it is not held forward: [row, how far out, tone]
const HUMP = [[-6, 1, 2], [-5, 3, 2], [-4, 4, 2], [-3, 5, 2], [-2, 5, 2], [-1, 6, 2], [0, 5, 2], [1, 6, 1], [2, 6, 1], [3, 5, 1], [4, 6, 1], [5, 5, 1], [6, 4, 0], [7, 4, 0], [8, 2, 0]];
const BODY = { shut: SHUT, half: HALF, scream: SCREAM };
const SLEEVE = { ...W, sag: 0.1, glow: 0.1 }, nearH = [[[2, -14], [4, -3]], [[-2, -13], [-5, -2]], [[-6, -9], [-11, 0]]], farH = [[[-1, -14], [0, -3]], [[4, -13], [6, -3]], [[7, -8], [12, -1]]];
// the shout's own hands: both wings brought forward and set about the mouth like the bell of a trumpet, the wrists level with
// the nose, one over it and one under, the fingers ahead of it. k: 0 laid together over the mouth .. 1 spread
function cup(L, c, s, k) {
  const at = (x, y) => [c[0] + x, c[1] + y], mx = (a, b) => a.map((v, i) => v + (b[i] - v) * k), D2 = s > 0 ? 1 : 0, arm = D2 ? [FUR[0], ...ARM.slice(0, 4)] : ARM;
  const S0 = s > 0 ? at(4, -3) : at(-1, -1), E = at(...(s > 0 ? mx([5, -12], [4, -16]) : mx([-1, 9], [-1, 11]))), W0 = at(...(s > 0 ? mx([12, -13], [13, -17]) : mx([9, 7], [11, 12]))), A = s > 0 ? mx([20, -4, -28, -52], [74, 46, 18, -10]) : mx([52, 28, 4, -20], [16, -10, -36, -64]);
  const fg = W.fing.map((l, i) => { const a = (A[i] * Math.PI) / 180, b = a - s * 0.12 * (i - 1.5) * k; return bend(W0, [W0[0] + Math.cos(b) * l * 0.55, W0[1] - Math.sin(b) * l * 0.55], [W0[0] + Math.cos(a) * l, W0[1] - Math.sin(a) * l], 14); });
  const hip = s > 0 ? at(8, -4) : at(1, 2), o = { w: { ...W, sag: 0.16 }, dim: D2, k: { fill: 1, fold: 0, fan: 140 }, amp: 9, base: D2 ? 0.44 : 0.46 };
  hand(L, [fg[3], bend(E, mixP(E, hip, 0.5), hip, 14)], { ...o, w: { ...W, sag: 0.3, ray: [Z.violet[1], Z.violet[1], Z.violet[2], Z.violet[2], Z.violet[2]] } });
  hand(L, fg, o); if (D2) { rod(L, S0, E, 1.8, 1.3, arm); rod(L, E, W0, 1.4, 1, arm); } else { const a = mixP(E, S0, 0.42), b = mixP(E, W0, 0.42); rod(L, S0, a, 1.8, 1.5, arm); rod(L, a, b, 1.5, 1.4, arm); rod(L, b, W0, 1.4, 1, arm); }   // (its near elbow is a bend, not a corner)
  thumb(L, W0, 1, s > 0 ? 120 : 200, 3.5, { dim: D2 });
}
// a key: the wings (h, f, m, fan, curl, fill, fold, back), and
//   bob, dx  where the body is; ears [near, far] degrees from upright, el how much shorter they are held; cl how all that
//   hangs from it lags; mouth 'shut' | 'half' | 'scream'; far the far wing's own angles; swept both wings laid back;
//   snap the air shut behind its teeth
export function paint(p) {
  const F = new Frame(160, 124, 80, 84); if (p.lie !== undefined) return lying(F, p);
  const c = F.P([-2 + (p.dx || 0), -13 + (p.bob || 0)]), mo = p.scream ? 'scream' : p.mouth || 'shut', sc = mo === 'scream', op = mo === 'shut' ? 0 : mo === 'half' ? 2 : 3, cl = p.cl || 0, near = [c[0] - 1, c[1] - 1], far = [c[0] + 4, c[1] - 2], sw = p.swept;
  if (p.hang !== undefined) {
    const q = (x, y) => [c[0] + 2 + x, c[1] + y], y = p.hang === 2 ? 1 : 0, cup = (L, W0, l, dim) => hand(L, l.map(([t, m]) => bend(q(...W0), mixP(q(...m), mixP(q(...W0), q(...t), 0.5), 0.4), q(...t), 14)), { w: SLEEVE, dim, bone: 1, k: { fill: 1, fold: 0 }, amp: 9, base: 0.5, order: [1, 0] });
    F.part((L) => { for (const s of [-1, 1]) { rod(L, q(s * 2, -6 + y), q(s * 3, -11), 1.6, 1, [FUR[1], FUR[2], FUR[3], FUR[4]]); for (const d of [-1, 0, 1]) L.px(R(q(0, 0)[0]) + s * 3 + d, R(c[1]) - 12 - (d ? 0 : 1), TOOTH[d < 0 ? 3 : 2]); } });
    const a = p.hang === 3 ? 26 : 14; F.part((L) => { ear(L, q(4, 9 + y), 180 - a, 11, 6.5, { fur: FUR, dim: 1 }); ear(L, q(-2, 9 + y), 180 + a, 12, 7.5, { fur: FUR }); }, { sep: INK });
    F.part((L) => cup(L, [8, 5 + y], farH, 1), { sep: INK }); F.part((L) => stamp(L, HUNG(p.hang === 3), q(0, 0 + y)), { sep: INK }); F.part((L) => cup(L, [-8, 5 + y], nearH, 0), { sep: INK, sepAll: true });
    return fin(F);
  }
  const wg = (L, s) => { if (p.cup !== undefined) { cup(L, c, s, p.cup); crest(L, Z.violet, 1e9, 6); return; } const d = sw ? -1 : s, k = s > 0 && p.far ? { ...p, ...p.far } : p; wing(L, { S: s < 0 ? near : sw ? [far[0] - 3, far[1]] : far, s: d, proj: s < 0 ? 1 : sw ? 0.9 : 0.76, w: W, k: { ...k, h: k.h + (s < 0 ? 0 : sw ? 14 : 5) }, hip: [c[0] + d * 4, c[1] + 6], heel: [c[0] + (d < 0 ? -3 : 3), c[1] + 13], dim: s < 0 ? 0 : 1, base: s < 0 ? 0.42 : 0.46 }); crest(L, Z.violet, 1e9, 6); };
  const el = p.el || 0, hy = -op;
  F.part((L) => wg(L, 1));
  F.part((L) => { const fx = sc ? -2 : 3; foot(L, [c[0] + fx + 3, c[1] + 7], 1, cl / 2); foot(L, [c[0] + fx, c[1] + 7], -1, cl / 2); }, { sep: INK });
  F.part((L) => ear(L, [c[0] + 3, c[1] - (sc ? 10 : 11 - hy / 2)], p.ears[1], 17 - el, 7.5, { fur: FUR, dim: 1, curl: -cl }));
  F.part((L) => { if (p.cup > 0.4) for (const [y, w, t] of HUMP) for (let x = 0; x < w; x++) L.px(R(c[0]) - 9 + (sc ? 1 : 0) + 6 - w + x, R(c[1]) + y, FUR[x === 0 ? t : Math.min(3, t + 1)]); stamp(L, BODY[mo], c); crest(L, FUR, c[1] - 3, 3); }, { sep: INK });
  if (sc) F.part((L) => { for (const t of JAW) fang(L, c, t); for (const t of CAGE) fang(L, c, t); }, { sep: INK });
  if (p.snap) F.part((L) => { for (const [x, y, n, d] of p.snap) pline(L, [[c[0] + x, c[1] + y], [c[0] + x + n, c[1] + y + d]], (t) => TOOTH[t < 0.5 ? 1 : 3]); });
  F.part((L) => wg(L, -1), { sep: FUR[0] });
  F.part((L) => ear(L, [c[0] - (sc ? 0 : 1), c[1] - (sc ? 9 : 8 - hy / 2)], p.ears[0], 20 - el, 9.5, { fur: FUR, curl: -cl, notch: [[0.55, -1, 3]] }), { sep: INK });
  return fin(F);
}
// on the ground (its feet line is y 0). lie: 0 as it strikes, 1 and 2 the wings and ears come down after it, 3 still
function lying(F, p) {
  const i = p.lie, q = (x, y) => F.P([x, y]), up = [10, 6, 3, 2][i], D = DEAD[i ? 1 : 0];
  const lay = (L, W0, list, dim) => hand(L, list.map(([t, m]) => bend(q(...W0), q(...m), q(...t), 14)), { w: { ...W, sag: 0.1, glow: 0.12 }, dim, k: { fill: 0.4, fold: 0.6 }, amp: 9, base: 0.5 });
  F.part((L) => { const W0 = [13, -7 - up]; lay(L, W0, [[[29, -1 - up * 0.8], [22, -7 - up]], [[24, 0], [19, -4 - up * 0.6]], [[16, 0], [15, -4]]], 1); rod(L, q(4, -8), q(...W0), 1.5, 1, ARM.slice(0, 4)); thumb(L, q(...W0), 1, 40, 3.5, { dim: 1 }); });
  F.part((L) => { ear(L, q(11, i ? -6 : -9), [50, 70, 80, 84][i], 14, 6.5, { fur: FUR, dim: 1 }); ear(L, q(12, i ? -7 : -10), [-24, -50, -66, -72][i], 17, 8, { fur: FUR, notch: [[0.55, -1, 3]] }); }, { sep: INK });
  F.part((L) => stamp(L, D, q(0, -1)), { sep: INK });
  F.part((L) => { const W0 = [-12, -7 - up * 1.3]; lay(L, W0, [[[-33, -1 - up * 0.9], [-24, -7 - up * 1.2]], [[-29, 0], [-22, -4 - up * 0.7]], [[-20, 0], [-17, -4 - up * 0.3]], [[-9, 0], [-11, -4]]], 0); rod(L, q(-3, i ? -7 : -10), q(...W0), 1.9, 1.1, ARM); thumb(L, q(...W0), -1, 50, 3.5); }, { sep: INK });
  return fin(F);
}
const B = BEAT, T = tween;
const REAR = { h: 44, f: 60, m: 52, fan: 118, curl: 4, fill: 0.7, fold: 0, bob: 2, ears: [-44, -8], cl: 1 };
const OUT = { h: 14, f: 26, m: 42, fan: 150, curl: -14, fill: 1, fold: 0, bob: 0, ears: [-52, -14], cl: 3, scream: 1 };
const HIGH = { h: 58, f: 70, m: 70, fan: 124, curl: -6, fill: 1, fold: 0, bob: 0, ears: [-6, 14], cl: 2, scream: 1 };
const CLAP = { h: 30, f: 14, m: 34, fan: 72, curl: -8, fill: 0.8, fold: 0, swept: 1, dx: 8, bob: -1, ears: [-72, -58], cl: 1 };
const FALL = { h: 46, f: 64, m: 74, fan: 84, curl: 8, fill: 0.4, fold: 0.5, bob: 0, ears: [-16, 10], cl: -2 };
const LOW = { ears: [-104, -84], el: 3 };
export const KEYS = {
  fly: B, tell: [TELL],
  // twenty-two ticks from the breath to the shout, the old one's; then it is wide open until the last ring is out
  attack: [T(B[6], REAR, 0.6), { cup: 0, bob: 2, dx: -2, ears: [-44, -10], cl: 1 }, { cup: 0.55, bob: 1, dx: -2, ears: [-30, -2], cl: 2, mouth: 'half' }, TELL, OUT, { ...OUT, h: 8, f: 20, bob: -1, ears: [-56, -18] }, { ...OUT, h: 20, f: 32, bob: 1, ears: [-48, -10], cl: 2 }, { ...OUT, h: 14, f: 24, bob: 0 }],
  hurt: [{ h: 48, f: 22, m: 60, fan: 84, curl: 10, fill: 0.2, fold: 0.6, far: { h: 6, f: -34, m: -50 }, dx: -3, bob: -2, ears: [-70, -40], cl: 3, mouth: 'half' }, { h: 14, f: -14, m: 20, fan: 90, curl: 12, fill: 0.2, fold: 0.7, far: { h: 40, f: 40, m: 10 }, dx: -2, bob: 0, ears: [-54, -20], cl: -2, mouth: 'half' }, T(B[0], B[7], 0.5)],
  fall: [FALL, { ...FALL, h: 38, f: 74, m: 62, far: { h: 54, f: 56, m: 82 }, ears: [-24, 4] }, { ...FALL, h: 54, f: 56, m: 82, far: { h: 38, f: 74, m: 62 }, ears: [-12, 16] }, { ...FALL, h: 44, f: 70, m: 68, fan: 76, ears: [-20, 8] }],
  death: [0, 1, 2, 3].map((lie) => ({ lie })),
  hang: [{ hang: 0 }, { hang: 1 }, { hang: 2 }, { hang: 3 }], wake: [{ hang: 3 }, { hang: 3 }, { h: -40, f: -66, m: -98, fan: 34, curl: 20, fill: 0.2, fold: 1, bob: 4, ears: [-104, -84], el: 3, cl: 0 }, { ...FALL, bob: 5, h: 50, f: 70 }, { ...B[7], bob: 4 }, B[0], B[1]],
  // the bite: it hauls up open to the belly and holds it, wide; it comes shut across the space in front of it; and then
  // the teeth have caught on each other and it hangs there shaking its head till they come apart
  bite: [T(B[7], REAR, 0.7), { ...REAR, mouth: 'half' }, HIGH, { ...HIGH, h: 54, f: 66, bob: -1, ears: [-2, 18] }, { ...CLAP, dx: 4, scream: 1 }, { ...CLAP, snap: [[13, -12, 9, -3], [15, -6, 10, 0], [13, 2, 9, 3]] }, { ...B[4], ...LOW, dx: 6 }, { ...B[5], ...LOW, dx: 3, bob: 1 }, { ...B[6], ...LOW, dx: 4, bob: 1 }, { ...B[7], ...LOW, dx: 1, mouth: 'half' }, { ...B[1], ears: [-60, -30] }],
  // it hears the blade: gone sideways in three keys. Then its ears ring, laid flat, and it hears nothing
  flick: [{ ...B[4], ears: [-84, -60], swept: 1, h: -6, f: 4, m: 20, fan: 60, bob: -1 }, { ...B[4], ears: [-92, -70], swept: 1, h: 10, f: -8, m: 6, fan: 50, bob: -2 }, { ...B[0], ears: [-70, -40] }],
  deaf: B.map((k) => ({ ...k, ...LOW, bob: k.bob + 1 })),
};
// the shout: a bow of sound, the bright edge of it going first, a fainter one after, broadening as it goes. z 0..2, i its
// heading in eighths clockwise from ahead. Every heading is laid pixel by pixel from its own curve
const VI = Z.violet, GH = D.ghostV;
function ring(z, i) {
  const F = new Frame(48, 48, 24, 24), a = (i * Math.PI) / 4, u = [Math.cos(a), Math.sin(a)], r = 5 + z * 4, rad = r * 1.35;
  F.part((L) => { for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const ex = x - 24, ey = y - 24, f = ex * u[0] + ey * u[1], s = -ex * u[1] + ey * u[0], d = Math.hypot(f + rad - 2, s) - rad, w = Math.abs(s) / r; if (w > 1 || f < -rad) continue;
    const t = 1.9 * (1 - w * w * 0.6); if (d <= 1 && d > 1 - t) L.px(x, y, w < 0.45 ? GH[5] : w < 0.75 ? GH[4] : VI[5]); else if (d <= -2.6 && d > -3.7 && w < 0.72) L.px(x, y, w < 0.4 ? VI[5] : VI[4]); else if (z && d <= -5.8 && d > -6.8 && w < 0.5) L.px(x, y, VI[4]); } });
  return finish(F, { keep: () => true, rim: false });
}
export function bakeKind() {
  const C = (n, d, o) => reel(paint, KEYS[n], d, o), fly = [2, 2, 3, 2, 2, 2, 3, 2];
  return { clips: {
    idle: reel(paint, B, [4, 4, 4, 3, 4, 4, 4, 3], { loop: true }), fly: C('fly', fly, { loop: true }), attack: C('attack', [6, 6, 9, 10, 5, 5, 5, 8], { go: 4 }), hurt: C('hurt', [3, 3, 2]), fall: C('fall', 4, { loop: true }),
    death: C('death', [3, 4, 5, 36]), hang: C('hang', [30, 8, 24, 10], { loop: true }), wake: C('wake', [7, 4, 3, 5, 4, 4, 3]),
    bite: C('bite', [5, 5, 9, 9, 2, 5, 8, 7, 7, 7, 6], { go: 4, end: 6, box: [2, -28, 24, 24] }), flick: C('flick', [3, 4, 4]), deaf: C('deaf', [3, 3, 3, 3, 3, 3, 3, 3], { loop: true }),
  }, shots: Object.fromEntries([0, 1, 2].map((z) => ['ring' + z, Array.from({ length: 8 }, (_, i) => ring(z, i))])) };
}
