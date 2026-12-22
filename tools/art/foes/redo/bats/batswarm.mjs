// The Bat Cloud of the Gallowswood: the old one's small violet and slate bats with their one warm spark apiece, but so
// many of them now that the middle of it is dark. It has a head, a heart and a tail, and it boils: inside it they are
// only flecks going round, and at its edge they come clear of it and are bats. It leans the way it goes and turns as
// one animal; when it means to pour over him it draws in tight round a black hollow, the hollow toward him, and the
// sparks catch along the edges of their wings, as they always did.
//   BIT, DARK  the small bats: near, middle, far; four strokes of the wing each, and the near ones banking
// Where every one of them is at a tick is cloud() in src/foes/redo/batswarm.js, which draws it live in the game; the
// pictures made here (KEYS, the clips) are the same function at fixed ticks.
import { Z, Frame, Img, mk, finish, INK, R } from './_brood.mjs';
import { cloud, ROUND, roundOf } from '../../../../../src/foes/redo/batswarm.js';
export const K = { w: 14, h: 28 };
const S = Z.feather, V = Z.violet, E = Z.ember;
const NEAR = [`
  x.................x
  wx...............xw
  Vwx...e...e.....xwV
  .Vwx..fe.ef....xwV.
  .VvwxxeffeexxxxwvV.
  ..VvwwdoffodwwwvV..
  ..V.vvcdOOdcvvv.V..
  .....V.cddc.V......
  .......bccb........
  ........bb.........`, `
  .......e...e.......
  ..xxx..fe.ef..xxx..
  .xwwwxxeffeexxwwwx.
  xwvvwwwdoffodwwvvwx
  wv.VvvvcdOOdcvvV.vw
  v...V.V.cddc.V.V..v
  ........bccb.......
  .........bb........`, `
  .......e...e.......
  .......fe.ef.......
  .......effee.......
  ....xxxdoffodxxx...
  ..xxwwwcdOOdcwwwxx.
  .xwwvvvVcddcVvvvwwx
  xwvvV.v.bccb.v.Vvwx
  wv.V.....bb....V.vw
  v.................v`, `
  .......e...e.......
  ....xx.fe.ef.xx....
  ...xwwxeffeexwwx...
  ...xvwwdoffodwwvx..
  ...wvVvcdOOdcvVvw..
  ...vV.vVcddcVv.Vv..
  ...v.V..bccb..V.v..
  .........bb........`, `
  ...............xx..
  .....e...e...xxww..
  .....fe.ef.xxwwvw..
  .....effeexwwwvVv..
  .xxxxdoffodwvvV.V..
  xwwwwcdOOdcvV......
  wvvvv.cddc.V.......
  vV.vV.bccb.........
  v...V..bb..........`];
const MID = [`
  x...........x
  wx.........xw
  .wx..e.e..xw.
  .vwxdfefdxwv.
  ..vvcoOocvv..
  ..V.bcdcb.V..
  .....bcb.....
  ......b......`, `
  .....e.e.....
  .xxx.fef.xxx.
  xwwwxdfedxwww
  w.vvvoOovvv.w
  v.V.vbcbv.V.v
  ......b......`, `
  .....e.e.....
  .....fef.....
  ..xxxdfedxxx.
  .xwwvoOovwwx.
  xwv.vbcbv.vwx
  w.v...b...v.w`, `
  .....e.e.....
  ..xx.fef.xx..
  ..wwxdfedww..
  ..vvvoOovvv..
  ..v.vbcbv.v..
  ......b......`];
const FAR = [`
  x.......x
  wx..e..xw
  .vwdfdwv.
  ..vbObv..
  ....b....`, `
  ....e....
  .xxdfdxx.
  xwvbObvwx
  v..vbv..v`, `
  ....e....
  ..xdfdx..
  .wvbObvw.
  xv..b..vx`, `
  ....e....
  .xxdfdxx.
  .wvbObvw.
  .v..b..v.`];
const PIV = { near: [9, 4], mid: [6, 3], far: [4, 2] };
// lit: drawn in to strike, the sparks run along the wings
const pal = (lit, far) => ({ a: S[0], b: S[1], c: S[2], d: S[3], e: S[far ? 4 : 5], f: S[far ? 4 : 6], k: INK, x: lit ? E[far ? 2 : 3] : S[far ? 4 : 6], w: lit ? E[far ? 1 : 2] : V[far ? 4 : 5], v: V[far ? 3 : 4], V: V[far ? 2 : 3], o: E[2], O: E[lit ? 5 : 4] });
// inside the mass: no more than the shape of one, in the two darks (q 0 deep, 1 nearer the skin of it, 2 catching the light)
const FLECK = [[INK, V[0], V[0]], [V[0], V[1], V[1]], [V[1], V[1], V[3]]].map(([a, b, c]) => ({ a, b: a, c: a, d: a, e: b, f: b, k: INK, x: c, w: b, v: a, V: a, o: b, O: b }));
const set = (P) => Object.fromEntries([['near', NEAR], ['mid', MID], ['far', FAR]].map(([k, v]) => [k, v.map((px, i) => mk({ px, pivot: [i === 4 ? 7 : PIV[k][0], PIV[k][1] + (i === 0 ? 1 : 0)] }, P(k)))]));
export const BIT = { dim: set((k) => pal(0, k === 'far')), lit: set((k) => pal(1, k === 'far')) };
const DARK = FLECK.map((p) => set(() => p));
// one of them by itself, outlined; and one that has come down: on its back, a wing over it
const cache = new Map(), alone = (g, key) => { if (!cache.has(key)) { const F = new Frame(30, 26, 15, 13); F.img.blit(g.img, 15 - g.pivot[0], 13 - g.pivot[1]); cache.set(key, finish(F, { keep: () => true, rim: false })); } return cache.get(key); };
const heart = ([a, b], i) => { if (!cache.has('h' + i)) { const F = new Frame(40, 40, 20, 20); F.img.ellipse(20, 20, a, b, INK); cache.set('h' + i, { img: F.img, ox: 20, oy: 20, off: [], lone: 0 }); } return cache.get('h' + i); };
const DOWN = [`
  .......x...........
  ......xwx...e......
  ..xx.xwvwxfdfe.xx..
  xwwvwwvVwddcdcwwvwx
  vV.VvVV.VcbbbcvV.vV`, `
  .....x.......
  ..x.xwxfe.x..
  xwvwwvwdcdwwx
  vV.VvVcbbcvVv`, `
  ...x.....
  xwxwxfdwx
  vVvVcbcvV`].map((px, i) => mk({ px, pivot: [[9, 4], [6, 3], [4, 2]][i] }, pal(0, i === 2)));
export const bitOf = (set, i) => set.startsWith('dark') ? alone(DARK[+set[4]][set.slice(5)][i], set + i) : alone(BIT[set.endsWith('L') ? 'lit' : 'dim'][set.replace('L', '')][i], set + i);
export function paint(p) {
  const F = new Frame(150, 110, 75, 70), off = [], c = cloud(p), put = (b, x, y, flip) => { off.push(...b.off); F.img.blit(b.img, R(75 + x) - (flip ? b.img.w - 1 - b.ox : b.ox), R(70 + y) - b.oy, { flip }); };
  for (const [x, y, a, b] of c.hearts) { const i = roundOf(a, b); put(heart(ROUND[i], i), x, y); }
  for (const b of c.bits) put(b.set === 'heart' ? heart(ROUND[b.i], b.i) : bitOf(b.set, b.i), b.x, b.y, b.flip);
  return { img: F.img, ox: 75, oy: 70, lone: 0, off, body: [-14, -28, 28, 28] };
}
export const KEYS = { fly: Array.from({ length: 8 }, (_, i) => ({ t: 40 + i * 9 })), tell: [{ t: 112, gather: 1 }], gather: [0, 0.35, 0.7, 1, 1, 1].map((gather, i) => ({ t: 40 + i * 5, gather })), rush: [0, 0.5, 1, 1, 1].map((rush, i) => ({ t: 70 + i * 6, gather: 1 - rush, rush, vx: rush * 2.5 })),
  ring: [0, 0.5, 0.9, 1, 1].map((ring, i) => ({ t: 40 + i * 7, ring })).concat([{ t: 75, ring: 1, shut: 0.5 }, { t: 78, ring: 1, shut: 1 }]), part: [0.5, 1, 1].map((part, i) => ({ t: 50 + i * 5, part })), loose: [1, 0.85, 0.85, 0.4].map((burst, i) => ({ t: 60 + i * 9, burst })), thin: [0.75, 0.5, 0.25, 0.05].map((life, i) => ({ t: 60 + i * 9, life })) };
export function bakeKind() {
  const whole = (keys, dur) => ({ frames: keys.map((k) => { const d = paint(k), b = d.img.bounds(); return { img: d.img.crop(b.x, b.y, b.w, b.h), ox: d.ox - b.x, oy: d.oy - b.y }; }), dur, loop: true });
  const one = (set, dur) => ({ frames: [0, 1, 2, 3].map((i) => bitOf(set, i)), dur, loop: true }), shots = { heart: ROUND.map(heart), down: DOWN.map((g, i) => alone(g, 'down' + i)) };
  for (const l of ['', 'L']) for (const z of ['near', 'mid', 'far']) shots[z + l] = Array.from({ length: z === 'near' ? 5 : 4 }, (_, i) => bitOf(z + l, i));
  for (const q of [0, 1, 2]) for (const z of ['mid', 'far']) shots['dark' + q + z] = [0, 1, 2, 3].map((i) => bitOf('dark' + q + z, i));
  // (the game draws it member by member: its clips are only there to be counted by, and one whole picture for a book)
  return { clips: { idle: whole(KEYS.fly.filter((_, i) => i % 2 === 0), 8), fly: one('near', [3, 2, 3, 2]), attack: one('nearL', [3, 2, 3, 2]), hurt: one('near', 3), death: { frames: [alone(DOWN[0], 'down0')], dur: [4], loop: true } }, shots };
}
