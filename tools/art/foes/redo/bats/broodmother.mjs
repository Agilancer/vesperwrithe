// The Brood Mother of the Gallowswood: the old one, drawn again. She hangs over you face to face, a great furry barrel
// of a bat with tall red wings, the pale bones of her arms, a leaf of a nose and two amber eyes. Her young cling in the
// fur of her belly and sleep there while she flies; when she hauls her wings up to strike, they all look at you.
import { HOT, TOOTH, Z, Frame, Img, wing, rod, pline, ear, mk, stamp, finish, clamp, LIGHT, INK, R, mixP, rows, grid, reel, tween } from './_brood.mjs';
import { BIT } from './batswarm.mjs';
export const K = { w: 18, h: 44 };
const FUR = Z.moth, RED = Z.vamp, ARM = [Z.grub[0], Z.grub[1], Z.grub[2], Z.grub[3], Z.grub[4], Z.grub[5]];
const P = { a: FUR[0], b: FUR[1], c: FUR[2], d: FUR[3], e: FUR[4], f: FUR[5], g: FUR[6], k: INK, 1: HOT[0], 2: HOT[1], 3: HOT[2], 4: HOT[3], o: Z.ember[3], O: Z.ember[4], t: TOOTH[1], T: TOOTH[2], W: TOOTH[3], p: Z.pink[0], q: Z.pink[1], u: Z.pink[2], v: Z.pink[3], w: Z.pink[4], y: Z.pink[5] };
// her face, to the front and bent down over you. The leaf stands up between the eyes from the horseshoe of the
// nostrils. pivot: the middle of the brow
const TOP = `
    .........cdefedc...........
    ......bcdeefgffedcb........
    ....bcdeeffeffggffedcb.....
    ...bcdeefffeefgggffeedcb...
    ..bcddeeeffeqwqefffeeedcb..
    .bcddkdeeeeqwyvqeeeedkdedb.
    .bcdkkkbdddqwyvqdddbkkkdeb.
    bccdkOokkbcqvwvqcbkkoOkcddb
    bccdkooOkkbqvwuqbkkOookbcdb
    bccccbkkkkbqvwuqbkkkkbccccb
    abcccccbkkcquvuqckkbcccdccb
    .abccccccdquvvuuqdccccccdba
    .abbcccddquvvwvuuqddcccbba.
    ..abbccdquvkkukkvuqdccbba..`;
const HEAD = {
  level: mk({ pivot: [13, 8], px: TOP + `
    ...abbcquuvuuvuuvuuqcbba...
    ...aabcqpuuppupuuupqcbba...
    ....abqkkWpkkkkkpWkkqba....
    ....abkkkWkkkkkkkWkkkba....
    ....abkkkTkktktkkTkkkba....
    ....abbkkTkttttkkTkkbba....
    .....abbckkkkkkkkkccba.....
    ......aabbcccccccbba.......
    ........aaabbbbbaa.........` }, P),
  // everything it has shown, the leaf wrinkled up over it
  cry: mk({ pivot: [13, 8], px: TOP + `
    ...abbcquuvuuvuuvuuqcbba...
    ...aqkkkuukkuukkuukkkqba...
    ...abkkkWkTkkkkTkWkkkkba...
    ...abkkkWkTkkkkTkWkkkkba...
    ...abkkkWkkk11kkkWkkkkba...
    ...abkkkTkk1221kkTkkkkba...
    ...abkkkkk123321kkkkkkba...
    ....abkkk12344321kkkkba....
    ....abkkk12344321kkkkba....
    ....abckkT123321kTkkba.....
    .....abckTkk11kkkTcba......
    ......abckkTkkTkkcba.......
    .......aabbckkkccba........
    .........aaabbbaa..........` }, P),
};
const shutEyes = (g) => ({ ...g, img: (() => { const o = Img.from(g.img), e = new Set([P.o, P.O]); for (let i = 0; i < o.d.length; i++) if (e.has(o.d[i])) o.d[i] = FUR[1]; return o; })() });
HEAD.wince = shutEyes(HEAD.cry);
// thrown back: the same skull tipped up, as wide and its eyes as far apart; the leaf stands over the top of it, the eyes are
// slits under that, and the jaw hangs open toward us
HEAD.back = mk({ pivot: [13, 11], px: `
    .............ww............
    ..........cqwyywqc.........
    ......bcddcqwvvwqcddcb.....
    ...bcdeefdcqvwwvqcdfeedcb..
    ..bcdkkkkkdqvwwvqdkkkkkdcb.
    .bcdkkoOOkkqvwwvqkkOOokkdcb
    .bccdkkkkkcquvvuqckkkkkdccb
    bcccdddcdquvvwwvvuqdcdddccb
    bccccddcquvkkuukkvuqcddcccb
    bbccccdquuvkkuukkvuuqdcccbb
    .bbcccqquvuuvvvvuuvuqqcccbb
    .abccqkkkkkkkkkkkkkkkkqccba
    .abcckkWWkkkkkkkkkkWWkkccba
    .aabckkWTkTTkkkkTTkTWkkcbaa
    ..abckkWkkTkk11kkTkkWkkcba.
    ..abckkTkkkk1221kkkkTkkcba.
    ..abcqkkkkk123321kkkkkqcba.
    ...abcqkkk12344321kkkqcba..
    ...abccqkkkk1331kkkkqccba..
    ....abcdqkkTkkkkTkkqdcba...
    ....aabcdqqTTkkTTqqdcbaa...
    .....aabcddeqqqqeddcbaa....
    ......aabbccdeedccbbaa.....
    ........aaabbccbbaaa.......` }, P);
// bowed: spent, or dead: the crown and the brow to us, the leaf hanging over the shut mouth
HEAD.low = mk({ pivot: [13, 8], px: `
    ........bcdeeedcb..........
    .....bcdeffffffeedcb.......
    ...bcdeefffeffgfffeedcb....
    ..bcdeeefeffefffgffeeedcb..
    .bcddeeffeeffeefffeefeeddb.
    .bcddeeeffeeeeeeffeeeedddb.
    bccddddeeeeqwwqeeeeedddddcb
    bccdkkkkbddqwyqddbkkkkdddcb
    bcccdkoOkkcqwvqckkOokdcccba
    abccccdddcqvwvuqcdddccccbba
    .abbccccdquvwvuuqdccccbbba.
    ..aabbccdquvvvuuqdccbbbaa..
    ...aaabbcqukvukuqcbbbaaa...
    .....aaabcqquuqqcbbaaa.....
    ........aabTccTbaa.........` }, P);
HEAD.dead = shutEyes(HEAD.low);
// one of her young in the fur: its ears up, its own wings folded about it, its claws in her. o: awake. pivot: its middle
const YP = { ...P, x: Z.batFur[0], X: Z.batFur[1], Y: Z.batFur[2], z: Z.batFur[4] };
const pup = (o) => mk({ pivot: [6, 6], px: `
  .d.........d.
  .dqd.....dqd.
  .dwqddedqwd..
  ..dwdeeddwd..
  ..deeffeeed..
  .xd${o ? 'OO' : 'kO'}fef${o ? 'OO' : 'Ok'}dx.
  xXe${o ? 'ko' : 'dk'}eqe${o ? 'ok' : 'kd'}eXz
  xXYdeTkTedYXz
  xXYXdeeedXYXz
  xXXYXdedXYXYz
  .xXXYXdXYXYz.
  .xxXXYxYXXzz.
  ..xxXX.XXzz..
  ...T.T.T.T...` }, YP);
const PUP = { asleep: pup(0), awake: pup(1) };
// and one hung by its feet from her arm, head down, wings shut round it; w: -1, 0, 1 the way it swings. pivot: its feet
const hung = (o, w) => { const g = rows(`
  .....T.T.....
  .....d.d.....
  ....xXzXx....
  ...xXYzYXx...
  ...xXYzYXz...
  ..xXYXzXYXz..
  ..xXYXzXYXz..
  .xXYXXzXXYXz.
  .xXYXXzXXYXz.
  .xXXYXzXYXXz.
  .xxXdeeedXzz.
  ..xdeeffeez..
  ..cd${o ? 'OO' : 'kk'}f${o ? 'OO' : 'kk'}ec..
  .cqdeeqeedqc.
  .cwq.dkd.qwc.
  .cq.......qc.
  .c.........c.`), n = g.length; return { img: grid(g.map((r, j) => { const k = R((w * 3 * j) / n); return k > 0 ? '.'.repeat(k) + r.slice(0, r.length - k) : k < 0 ? r.slice(-k) + '.'.repeat(-k) : r; }), DIM), pivot: [6, 0] }; };
const DIM = { ...YP, x: INK, X: Z.batFur[0], Y: Z.batFur[1], z: Z.batFur[3], c: FUR[0], d: FUR[1], e: FUR[2], f: FUR[3], q: Z.pink[0], w: Z.pink[2], T: TOOTH[1] };
const HUNG = { asleep: [-1, 0, 1].map((w) => hung(0, w)), awake: [-1, 0, 1].map((w) => hung(1, w)) };
const W = { up: 15, fore: 22, fing: [33, 33, 32, 35], thick: 2, web: RED, thin: [RED[2], RED[3], RED[4], RED[5], Z.petal[6]], sag: 0.22, sagIn: 0.12, arm: ARM, arms: [5, 3.2, 2.2], claw: 8, glow: 0.2,
  veins: [[1, 0.5, 0.3, 0.2, 0.85], [2, 0.4, 0.75, 0.15, 0.55], [3, 0.5, 0.25, 0.2, 0.8], [4, 0.3, 0.5, 0.15, 0.8], [4, 0.55, 0.8, 0.12, 0.75], [4, 0.44, 0.3, 0.5, 0.85]] };
// 0 the top of the beat, 1 to 4 the down-stroke, 5 to 7 the way up. sw: how her young swing; nod: the head's own lag
export const BEAT = [
  { h: 46, f: 70, m: 36, fan: 100, curl: 6, fill: 0.5, fold: 0.1, bob: 3, sw: 1, nod: 0 },
  { h: 32, f: 52, m: 32, fan: 106, curl: -4, fill: 1, fold: 0, bob: 1, sw: -1, nod: 1 },
  { h: 8, f: 26, m: 18, fan: 112, curl: -10, fill: 1, fold: 0, bob: -1, sw: -2, nod: 1 },
  { h: -20, f: 0, m: -2, fan: 104, curl: -6, fill: 0.8, fold: 0, back: 1, bob: -3, sw: -2, nod: 0 },
  { h: -44, f: -14, m: -34, fan: 88, curl: 12, fill: 0.4, fold: 0.2, back: 1, bob: -4, sw: 1, nod: -1 },
  { h: -22, f: -8, m: -66, fan: 50, curl: 20, fill: 0.1, fold: 0.9, back: 1, bob: -3, sw: 2, nod: -1 },
  { h: 14, f: 34, m: -52, fan: 46, curl: 22, fill: 0.1, fold: 1, bob: 0, sw: 2, nod: 0 },
  { h: 40, f: 66, m: 0, fan: 72, curl: 14, fill: 0.2, fold: 0.6, bob: 2, sw: 1, nod: 0 },
];
export const TELL = { h: 54, f: 78, m: 40, fan: 104, curl: -4, fill: 0.9, fold: 0, bob: -1, sw: 0, nod: 0, wake: 1, head: 'cry' };

// a pelt over a form: the form's own light in a few broad hard tones, and on it a few big locks: each lit down its upper left,
// dark at its tip and with a shadow under that. locks: [x, y, length, width, lean] from c; the ones that pass the form's edge break it
function pelt(L, mask, c, o = {}) {
  const b = mask.bounds(), cx = b.x + b.w / 2, cy = b.y + b.h / 2, T = new Img(L.w, L.h), hem = (o.locks || []).map((l) => [c[0] + l[0], c[1] + l[1], ...l.slice(2)]);
  const tone = (x, y) => { const nx = clamp((x - cx) / (b.w / 2), -1, 1), ny = clamp((y - cy) / (b.h / 2), -1, 1), nz = Math.sqrt(Math.max(0, 1 - nx * nx * 0.8 - ny * ny * 0.8)); return clamp(R((nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) * 2.9 - 0.4 + (o.up || 0)), 1, 5); };
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) if (mask.a(x, y)) T.px(x, y, FUR[tone(x, y)]);
  for (const [x0, y0, n, w, lean] of hem) {
    // it swells out of the fur, hooks over to one side and runs to a point
    const t0 = clamp(tone(x0, y0 + 1), 2, 4), at = (j) => { const u = clamp(j / n, 0, 1); return [x0 + lean * u * u, (w / 2) * Math.sin(Math.PI * Math.min(1, 0.3 + u * 0.7)) ** 0.8]; };
    for (let j = R(n * 0.45); j <= n + 1; j++) { const [xc, hw] = at(j - 1); for (let x = R(xc - hw) - (j > n * 0.7 ? 1 : 0); x <= R(xc + hw) + 1; x++) if (mask.a(x, R(y0 + j))) T.px(x, R(y0 + j), FUR[Math.max(0, t0 - 2)]); }
    for (let j = 0; j <= n; j++) { const [xc, hw] = at(j), l = R(xc - hw), h = R(xc + hw); for (let x = l; x <= h; x++) { const u = (x - l + 0.5) / (h - l + 1), v = j / n; if (v < 0.25 && u > 0.6) continue; T.px(x, R(y0 + j), FUR[clamp(t0 + (v > 0.78 ? -1 : u < 0.45 - v * 0.2 ? 1 : u > 0.72 && v > 0.3 ? -1 : 0), 0, 6)]); } }
  }
  L.blit(T, 0, 0);
}
const blob = (L, pts) => { const m = new Img(L.w, L.h); m.poly(pts, 0xffffffff); return m; };
const round = (c, prof) => { const out = []; const n = prof.length; for (let i = 0; i < n; i++) { const a = prof[i], b = prof[(i + 1) % n], z = prof[(i + n - 1) % n], d = prof[(i + 2) % n]; for (let k = 0; k < 6; k++) { const t = k / 6, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((m) => c[m] + 0.5 * (2 * a[m] + (b[m] - z[m]) * t + (2 * z[m] - 5 * a[m] + 4 * b[m] - d[m]) * t2 + (3 * a[m] - z[m] - 3 * b[m] + d[m]) * t3))); } } return out; };
// the hind foot: small, drawn up against her, three long talons
function foot(L, q, s, lag) {
  const f = [q[0] + s * 1.5 - lag * 0.6, q[1] + 8]; rod(L, q, f, 2.6, 1.5, s < 0 ? [FUR[1], FUR[2], FUR[3], FUR[4]] : [FUR[0], FUR[1], FUR[2], FUR[3]]);
  for (const [dx, dy] of [[-3, 2], [0, 3], [3, 2]]) pline(L, [f, [f[0] + dx * 0.7, f[1] + 1], [f[0] + dx, f[1] + dy]], (t) => (t > 0.5 ? TOOTH[s < 0 ? 3 : 2] : TOOTH[1]));
}
// drawn across her: the arm comes at us, so it is short, and the hand hangs from the wrist down over her breast
const WR = { ...W, up: 13, fore: 9, fing: [27, 29, 29, 27], sag: 0.1, claw: 5 };
// the light goes through the far one a little less
export function paint(p) {
  if (p.lie !== undefined) return fallen(p);
  const F = new Frame(260, 200, 130, 130), c = F.P([p.dx || 0, -22 + (p.bob || 0)]), near = [c[0] - 12, c[1] - 9], far = [c[0] + 12, c[1] - 9], set = p.wake ? 'awake' : 'asleep', sw = p.sw || 0, J = {};
  const wg = (L, s) => { const k = { ...p, ...(s < 0 ? p.near : p.far) }; J[s] = wing(L, { S: p.wrap ? [c[0] + s * (p.wrap > 1 ? 9 : 13), c[1] - (p.wrap > 1 ? 7 : 5)] : s < 0 ? near : far, s, proj: s < 0 ? 1 : 0.92, w: p.wrap ? WR : W, k: { ...k, h: k.h + (s < 0 ? 0 : 3) }, hip: [c[0] + s * 13, c[1] + 6], heel: [c[0] + s * 12, c[1] + 19], dim: s < 0 ? 0 : 1, base: (p.base ?? 0.7) + (s < 0 ? 0 : 0.1) }); };
  if (!p.wrap) F.part((L) => { wg(L, 1); wg(L, -1); });
  // four of her young hung from the bones of her arms, each swinging a beat behind them
  const walk = (w, d) => (d < W.up ? mixP(w.S, w.E, d / W.up) : mixP(w.E, w.W, (d - W.up) / W.fore));
  // (p.gone: how many she has let go, from the left)
  if (!p.bare && !p.wrap) {
    for (const s of [1, -1]) [20, 35].forEach((d, i) => { if ((s < 0 ? 1 - i : 2 + i) < (p.gone || 0)) return; F.part((L) => { const q = walk(J[s], d), { S, E } = J[s], up = clamp((S[1] - E[1]) / Math.abs(E[0] - S[0]) - 0.45, 0, 1); stamp(L, HUNG[set][sw > 1 ? 2 : sw < -1 ? 0 : 1], [q[0] + s * (R(up * 7) - 1), q[1] + 3 + R(up * 2)]); }, { sep: INK, sepAll: true }); });
    F.part((L) => { for (const s of [1, -1]) { const { S, E, W: H } = J[s], fr = s < 0 ? ARM : [ARM[0], ...ARM.slice(0, 5)]; rod(L, E, H, W.arms[1], W.arms[2], fr); rod(L, S, E, W.arms[0], W.arms[1], fr); } });
  }
  F.part((L) => { const x = c[0] + 1, y = c[1] + 17, tip = [x - sw * 0.7, y + 11]; L.poly([[x - 8, y], [x - 4, y + 4], tip, [x + 4, y + 4], [x + 8, y]], RED[2]); L.poly([[x - 7, y], [x - 4, y + 3], [x - 1, y + 8], [x - 1, y]], RED[3]); pline(L, [[x, y], tip], () => ARM[2]); }, { sep: INK });
  F.part((L) => { foot(L, [c[0] - 9, c[1] + 15], -1, sw); foot(L, [c[0] + 11, c[1] + 15], 1, sw); }, { sep: INK });
  F.part((L) => pelt(L, blob(L, round(c, [[-14, -6], [-18, 2], [-17, 10], [-11, 16], [0, 19], [12, 16], [18, 10], [19, 2], [15, -6], [0, -8]])), c, { up: 1.5, locks: [[-3, 1, 9, 6, 2], [6, 3, 9, 6, -2], [-14, 7, 9, 6, -2], [15, 7, 9, 6, 2], [-8, 10, 11, 6, 2], [9, 10, 10, 6, -2], [-3, 13, 9, 5, 1], [4, 13, 8, 5, 1]] }), { sep: INK });
  // her young: two on her flanks and one low in the middle, each rocking a beat behind her
  if (!p.empty && !p.wrap) [[-14, 7], [15, 8], [1, 13]].forEach(([x, y], i) => F.part((L) => stamp(L, PUP[set], [c[0] + x + (i & 1 ? 0 : Math.sign(sw)), c[1] + y + (sw > 1 ? 1 : 0)], x > 0), { sep: INK, sepAll: true }));
  F.part((L) => pelt(L, blob(L, round(c, [[-20, -4], [-18, -13], [-11, -17], [0, -15], [12, -17], [19, -13], [21, -4], [15, 1], [6, 4], [-5, 4], [-14, 1]])), c, { up: 1.5, locks: [[-15, -15, 9, 6, -4], [16, -15, 9, 6, 4], [-18, -9, 10, 6, -3], [19, -9, 10, 6, 3], [-14, -7, 11, 6, -3], [15, -7, 11, 6, 3], [-10, -4, 11, 6, -2], [12, -4, 10, 6, 2], [-5, -2, 9, 6, -1], [7, -2, 10, 6, 1], [1, -1, 9, 5, 1]] }), { sep: INK });
  const hd = [c[0] + 1 + (p.hx || 0), c[1] - 9 + (p.nod || 0)], cr = p.head === 'cry', el = p.ears ?? (cr ? [30, -32] : [20, -22]);
  // shut in her own wings: they cross on her breast, near over far, and only her brow and her eyes are over them
  if (p.wrap) { F.part((L) => wg(L, 1), { sep: INK, sepAll: true }); F.part((L) => wg(L, -1), { sep: INK, sepAll: true }); }
  F.part((L) => { ear(L, [hd[0] + 8, hd[1] - 5], el[0], 25, 9.5, { fur: FUR, dim: 1, curl: sw * 0.5, ridge: 4, turn: 0 }); ear(L, [hd[0] - 8, hd[1] - 5], el[1], 26, 10, { fur: FUR, curl: sw * 0.6, ridge: 4 }); }, { sep: INK });
  F.part((L) => stamp(L, HEAD[p.head || 'level'], hd), { sep: INK });
  return finish(F, { keep: (q) => q === Z.ember[4], body: [-18, -44, 36, 44] });
}
// on the ground: the same body, its height gone out of it, its wings come down on either side, its head bowed on its paws
function fallen(p) {
  const F = new Frame(260, 200, 130, 130), q = p.lie, c = F.P([0, [-15, -13, -12, -11][q]]), k = [{ h: 40, f: 34, m: 20, fan: 74, curl: 12 }, { h: 26, f: 2, m: -16, fan: 44, curl: 10 }, { h: 14, f: -18, m: -14, fan: 14, curl: 8 }, { h: 10, f: -18, m: -12, fan: 10, curl: 6 }][q];
  const G = Math.round(F.P([0, 0])[1]), cutG = (L) => { for (let y = G; y < L.h; y++) for (let x = 0; x < L.w; x++) L.d[y * L.w + x] = 0; };
  F.part((L) => { for (const s of [1, -1]) wing(L, { S: [c[0] + s * 14, c[1] - 5], s, proj: s < 0 ? 1 : 0.94, w: W, k: { ...k, h: k.h + (s < 0 ? 0 : 4), fill: 0.1, fold: 0.9 }, hip: [c[0] + s * 15, c[1] + 4], heel: [c[0] + s * 24, G - 1], dim: s < 0 ? 0 : 1, base: 0.6 }); cutG(L); });
  F.part((L) => { pelt(L, blob(L, round(c, [[-20, 2], [-18, -7], [-10, -12 + q], [2, -13 + q], [13, -11 + q], [20, -5], [22, 4], [17, 12], [0, 13], [-16, 12]])), c, { up: 1.5, locks: [[-16, -4, 8, 7, -2], [17, -4, 8, 7, 2], [-17, 3, 7, 6, -1], [19, 3, 7, 6, 1], [-10, 2, 9, 7, -1], [11, 2, 9, 7, 1]] }); cutG(L); }, { sep: INK });
  const hd = [c[0] + 1 + (q > 1 ? 2 : 0), G - [15, 11, 9, 9][q]];
  F.part((L) => { ear(L, [hd[0] + 8, hd[1] - 3], [34, 58, 78, 84][q], 24, 9.5, { fur: FUR, dim: 1, ridge: 4 }); ear(L, [hd[0] - 8, hd[1] - 3], [-38, -62, -80, -86][q], 25, 10, { fur: FUR, ridge: 4 }); cutG(L); }, { sep: INK });
  F.part((L) => { stamp(L, HEAD.dead, hd); cutG(L); }, { sep: INK });
  return finish(F, { keep: (z) => z === Z.ember[4] });
}
// her young, let go: falling shut, then its wings open and it is a bat
const kid = (g) => { const F = new Frame(40, 40, 20, 20); F.part((L) => stamp(L, g, F.P([0, 0])), {}); return finish(F, { keep: () => true, rim: false }); };
const drop = (w) => { const h = hung(1, w); return kid({ ...h, pivot: [6, 9] }); };
const tint = (g) => { const o = Img.from(g.img), m = new Map(); const Zf = Z.feather, Zv = Z.violet; m.set(Zf[6], Z.batFur[5] || Z.batFur[4]); Zf.slice(0, 6).forEach((c, i) => m.set(c, FUR[clamp(i - 1, 0, 5)])); Zv.forEach((c, i) => m.set(c, Z.batFur[clamp(i - 1, 0, 4)])); for (let i = 0; i < o.d.length; i++) if (m.has(o.d[i])) o.d[i] = m.get(o.d[i]); return kid({ img: o, pivot: g.pivot }); };
// the air she throws: the old crescent, a solid one now: a bright front edge, its body behind it, two streaks it drags
const GUST = [Z.bubble[1], Z.bubble[2], Z.bubble[3], Z.bubble[4]];
const gust = (i, ph) => { const F = new Frame(48, 48, 24, 24), a = (i * Math.PI) / 4, ux = Math.cos(a), uy = Math.sin(a); F.part((L) => { const [X, Y] = F.P([0, 0]);
  for (let y = -20; y <= 20; y++) for (let x = -20; x <= 20; x++) { const f = x * ux + y * uy, g = -x * uy + y * ux, u = g / 11; if (Math.abs(u) > 1) { continue; } const edge = 6 - 9 * u * u, w = 5.2 * Math.sqrt(1 - u * u) + 0.6, d = edge - f; if (d < 0 || d > w) { const st = Math.abs(Math.abs(g) - 4) < 0.6 && d > w + 1 && d < w + 5 + ph * 2 && f > -12; if (st) L.px(R(X + x), R(Y + y), GUST[0]); continue; } L.px(R(X + x), R(Y + y), GUST[d < 1.1 ? 3 : d < 2.4 ? 2 : d < 3.8 ? 1 : 0]); } }, {}); return finish(F, { keep: () => true, rim: false }); };
const T = tween, DOWN = { h: -26, f: -6, m: -10, fan: 96, curl: -8, fill: 1, fold: 0, back: 1 };
// spent, or dazed: she hangs from her own wings, her head on her breast
const SAG = { h: 30, f: 6, m: -40, fan: 62, curl: 18, fill: 0.2, fold: 0.8, bob: 3, nod: 5, head: 'low', ears: [58, -60], base: 0.62 };
const sag = (o) => [{ ...SAG, sw: 1 }, { ...SAG, h: 20, f: 2, m: -30, fan: 74, fold: 0.5, bob: 2, sw: 0 }, { ...SAG, h: -2, f: -4, m: -30, fan: 84, fold: 0.2, fill: 0.7, bob: 0, sw: -1, nod: 4 }, { ...SAG, h: -20, f: -8, m: -44, fan: 76, fold: 0.3, back: 1, bob: -1, sw: -2, nod: 4 }, { ...SAG, h: -4, f: 4, m: -58, fan: 50, fold: 1, bob: 1, sw: 0, nod: 5 }, { ...SAG, h: 18, f: 12, m: -54, fan: 48, fold: 1, bob: 2, sw: 2, nod: 6 }].map((k) => ({ ...k, ...o }));
const FOLD = { wrap: 2, h: -40, f: 150, m: -70, fan: 62, curl: 4, fill: 0.8, fold: 0.5, bob: 0, nod: 0, ears: [44, -46], base: 0.66 };
const WIDE = { h: 22, f: 12, m: 22, fan: 92, curl: 6, fill: 0.7, fold: 0, bob: 2, sw: 0, nod: 0, wake: 1 };
export const KEYS = { fly: BEAT, tell: [TELL],
  // the gust: up, held at the top with everything it has open, and the whole of her down on it
  attack: [T(BEAT[7], TELL, 0.35, { wake: 0, head: 'level', bob: 3 }), T(BEAT[0], TELL, 0.7, { wake: 1, head: 'level', nod: -1 }), { ...TELL }, { ...TELL, h: 58, f: 82, m: 46, bob: -3, nod: -1, sw: -1 }, { ...DOWN, bob: 6, nod: 4, head: 'cry', wake: 1, sw: 2 }, { ...DOWN, h: -40, f: -22, m: -40, fan: 84, curl: 10, bob: 2, nod: 2, head: 'cry', wake: 1, sw: -2 }, T(BEAT[5], BEAT[6], 0.5, { nod: 1 })],
  // she shakes herself like a wet dog, and what was in her fur is out of it
  shed: [T(BEAT[1], BEAT[0], 0.5, { dx: -1, sw: -1, wake: 1 }), { ...BEAT[1], dx: 3, hx: 1, sw: -2, wake: 1, head: 'back', near: { h: 40, f: 58 }, far: { h: 22, f: 40 } }, { ...BEAT[1], dx: -3, hx: -1, sw: 2, wake: 1, head: 'back', near: { h: 22, f: 40 }, far: { h: 40, f: 58 } }, { ...BEAT[1], dx: 3, hx: 1, sw: -2, wake: 1, head: 'back', near: { h: 42, f: 60 }, far: { h: 20, f: 36 } }, { ...BEAT[0], bob: -2, sw: 2, head: 'back', empty: 1, wake: 1 }, { ...BEAT[2], bob: 0, sw: -1, empty: 1, nod: 2 }],
  hurt: [{ ...BEAT[2], dx: 4, hx: 2, bob: -1, head: 'wince', ears: [48, -8], sw: 2, near: { h: -34, f: -34, m: -64, fan: 60, fold: 0.9 }, far: { h: 26, f: 46, m: 14 } }, { ...BEAT[2], dx: 2, hx: 1, bob: 1, head: 'wince', ears: [38, -16], sw: -1, near: { h: -14, f: -12, m: -34, fan: 76, fold: 0.6 }, far: { h: 38, f: 58, m: 26 } }, { ...BEAT[1], sw: 1, near: { h: 14, f: 30, m: 8 }, far: { h: 36, f: 56, m: 32 } }],
  fall: [{ h: 58, f: 82, m: 74, fan: 60, curl: 14, fill: 0.3, fold: 0.8, head: 'back', ears: [14, -12], bare: 1, empty: 1, sw: 0, base: 0.62 }, { h: 52, f: 90, m: 66, fan: 66, curl: 18, fill: 0.3, fold: 0.9, head: 'back', ears: [8, -18], bare: 1, empty: 1, sw: 1, base: 0.62, far: { h: 62, f: 80, m: 80 } }, { h: 60, f: 76, m: 80, fan: 54, curl: 10, fill: 0.3, fold: 0.8, head: 'back', ears: [18, -8], bare: 1, empty: 1, sw: 0, base: 0.62 }, { h: 54, f: 86, m: 70, fan: 62, curl: 16, fill: 0.3, fold: 0.9, head: 'back', ears: [10, -16], bare: 1, empty: 1, sw: -1, base: 0.62, far: { h: 50, f: 92, m: 64 } }],
  death: [0, 1, 2, 3].map((lie) => ({ lie })),
  // her arms out level, and every one of them that hangs there looks down; then the arms go bare
  drop: [T(BEAT[1], WIDE, 0.5, { wake: 0 }), { ...WIDE, wake: 1 }, { ...WIDE, bob: 1, nod: 1, sw: -2, h: 24 }, { ...WIDE, bob: 0, nod: 2, sw: 2, h: 26, f: 14, head: 'cry' }, { ...WIDE, bob: 4, h: 12, f: 6, m: 10, sw: 0, gone: 1, head: 'cry' }, { ...WIDE, bob: 4, h: 10, f: 5, m: 8, sw: -1, gone: 2, head: 'cry' }, { ...WIDE, bob: 3, h: 8, f: 3, m: 5, sw: 1, gone: 3, head: 'cry' }, { ...WIDE, bob: 3, h: 5, f: 1, m: 2, sw: 0, bare: 1, head: 'cry' }, { ...WIDE, bob: 2, h: 2, f: 0, m: 0, bare: 1, head: 'level' }],
  spent: sag({ bare: 1 }), daze: sag({}),
  guard: [{ ...FOLD, wrap: 1, h: -28, f: 90, m: -48, fan: 78, bob: 1, nod: -1, ears: [30, -32] }, FOLD, { ...FOLD, bob: 1, nod: 1, fan: 58 }] };
export function bakeKind() {
  const C = (n, dur, o) => reel(paint, KEYS[n], dur, o), h = hung(1, 0);
  return { clips: {
    idle: reel(paint, BEAT, 6, { loop: true }), fly: C('fly', 5, { loop: true }), attack: C('attack', [8, 10, 9, 9, 4, 12, 8], { go: 4 }), shed: C('shed', [4, 6, 6, 6, 10, 10], { go: 4 }),
    hurt: C('hurt', [3, 6, 5]), fall: C('fall', 5, { loop: true }), death: C('death', [4, 5, 6, 60]), drop: C('drop', [6, 8, 9, 9, 6, 6, 6, 6, 10], { go: 4 }), spent: C('spent', 7, { loop: true }), daze: C('daze', 7, { loop: true }), guard: C('guard', [4, 14, 12]) },
    shots: { kid: [drop(0), drop(1), drop(0), drop(-1)], flit: BIT.dim.mid.map(tint), ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => ['gust' + i, [gust(i, 0), gust(i, 1)]])) } };
}
