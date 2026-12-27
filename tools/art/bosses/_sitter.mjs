// The Throne Without a King: who it puts in its seat (the chair is _throne.mjs; procession_20.mjs bakes them both). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the last of the nine, or the eighth, or the third: what is left of a king that sat too long. Drowned green, long in the beard, no feet to speak of. He would like to get
// up. It has him by both wrists, and when it waves his hand for him he does not look at it. When he is let go of he stands, and bows, and is gone.
import { cone, ell, frameOf, ik3, V, rad } from './_solid.mjs';
import { clamp, lerp } from '../px.mjs';
import { SOUL, INK, CROWNS, stamp, cutHand, useSitter, throne, finish, paint as chair, num, OX, OY, W } from './_throne.mjs';
const { sin, cos, abs, max, min, floor, round, PI, atan2 } = Math;
const CV = [0.1, 0.26, 0.46, 0.7, 0.95], mod = (a, n) => ((a % n) + n) % n, K = 1.1;
// lean: his back, fore + ; bow, turn, tip: his head; jaw; up: how far he is out of the seat (0 none of him, 1 sitting); hN hF: a wrist in the seat's space [f, u, r], or null (held where the chair's own hand is); wave: how his hem hangs
export const SIT = { lean: 6, bow: 14, turn: 0, tip: 0, jaw: 0, up: 1, hN: null, hF: null, cr: 1 };
const chain = (P, n) => { const O = []; for (let i = 0; i <= n; i++) { const t = (i / n) * (P.length - 1), k = min(P.length - 2, floor(t)), u = t - k, g = (j) => P[clamp(j, 0, P.length - 1)], a = g(k - 1), b = g(k), c = g(k + 1), d = g(k + 2); O.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))); } return O; };
// his hand: the back of it, a thumb, and three fingers with daylight in between; nothing in it does anything of its own accord. [solids, the lines between the fingers]
const limp = (w, D, N, c, k = 1) => { const X = V.unit(V.cross(D, N)), at = (d, s, n = 0) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), O = [cone(at(0, 0), at(3, 0), 2.4 * k, 3.4 * k, 0), ell(at(5, 0), [4.4 * k, 4.4 * k, 2.6 * k], { F: D, U: X, N }, 1)], cut = [], fg = (s, L) => { const b = at(8, s), a1 = c * 0.9, a2 = c * 2.2, m = V.add(b, V.add(V.mul(D, cos(a1)), N, sin(a1)), L * k), e = V.add(m, V.add(V.mul(D, cos(a2)), N, sin(a2)), L * 0.8 * k); return [b, m, e]; }; for (const [s, L] of [[-3.3, 4.6], [0, 5.4], [3.3, 4.4]]) { const [b, m, e] = fg(s, L); O.push(cone(b, m, 1.75 * k, 1.6 * k, 0), cone(m, e, 1.6 * k, 1.1 * k, 0)); } for (const s of [-1.7, 1.7]) { const q = fg(s, 5); q[0] = at(6.6, s); q.R = SOUL; cut.push(q); } const t = at(2.6, -3.6, 0.6), t1 = V.add(t, V.add(V.mul(D, 0.72), X, -0.6), 4.4 * k); O.push(cone(t, t1, 1.8 * k, 1.6 * k, 0), cone(t1, V.add(t1, D, 3.6 * k), 1.6 * k, 1.1 * k, 0)); return [O, cut]; };
// HIS FACE, set by hand in Straker's columns and a good deal older: the brow a shelf, an eye far back under it, a long nose out of the outline, the cheekbone, the hollow beneath, and then beard.
// Three holds of it, level, bowed and thrown back; m is his mouth (dark when it is open). The numbers are the steps of his green; h.o is under column 11, row 12
const HEADK = { level: [`
.....1122333444433......
...11212333444454443....
..1121223334445555443...
..1212123333444555544...
..1121223333444445544...
..1212122333344444445...
..1121212234444444555...
..1212112221000000014...
..1121212231115501344...
..12121122322111134455..
..112121233443322344554.
..121211234554432234555.
..112121223443221223443.
..1212112112232211011...
..11212121122255544451..
...1211211125544555544..
...112112124mmmmm44454..
....12111245mmm4554454..
....112112455455455454..
.....1211145545545545...
......1211.4554554554...`, 0], down: [`
......1122333344........
....11212333344444433...
...1121223334444555443..
..112122333344455555443.
..121212333344445555544.
..112121233334444555544.
..121211223333444444554.
..112121222333444444445.
..1212112122234444444455
..1121212112221000000001
..12121211223211115501 4
...1121211233321111134 4
...1212112344433222344 5
...1121212345544322344 5
....121211234443221234 5
....11212122332211 2345.
.....1211212225555412 3.
.....112112245545555 1..
......121124mmm45554....
......1121455mm455454...
.......12145545545545...`.replaceAll(' ', '4'), 0], up: [`
.....11222333333........
...112122333344444......
..11212233334444444.....
..121212233334443344....
..1121212233322000014...
..12121122322115550145..
..112121223432211103455.
..121211233454322344554.
..1121212234543222344...
..1212112123432211101...
..1121211212322555445...
...1212112112255455454..
...112121112224mmmmm45..
....12121111224mmmm445..
....11212110114544mm454.
.....1211100011455454545
......12100000114545545.
.......11.......14554554`, 0] };
for (const k in HEADK) HEADK[k] = HEADK[k][0].trim().split('\n').map((l, j) => { let on = true; return [...l].map((c, i) => { if (c === '.' && on) return c; if (on && i < 8 && (c === '1' || c === '2')) return '122122212'[mod(i + floor(j / 5), 9)]; on = false; return c; }).join(''); });
// and full face, for when he is turned round: both his eyes, the nose down the middle, and the moustache in two halves
HEADK.front = `
.......12334443221....
.....1223444443322....
....122334455443321...
...12233445555433221..
...12234445554443221..
..1123344444444433211.
..1124455433345544211.
..1120000023200000211.
..1211550134310551121.
..1212111235321112121.
..1123322245422233211.
..1124443245423444211.
..1212344355534432121.
..1211233111113321121.
..1121245554555421211.
...11255544544555221..
...122455mmmmm554211..
...1124454mmm4544221..
....124545545545421...
.......454545454......
........5454545.......`.trim().split('\n');
const headOf = (bow) => (bow > 19 ? 'down' : bow < -11 ? 'up' : 'level');
// from the breast up, in the frame che (its middle his breastbone): both of him are made of it, the one that sits and the one that is let go
function upper(add, che, s, yaw, arms, mk, o = {}) {
  const g = (d = 0) => (q, n, v) => ({ R: SOUL, v: v + d + (o.dim || 0), cuts: CV }), nk = che.at(3, 17, 0), h0 = frameOf(V.add(nk, V.add(V.mul(che.U, 8), che.F, 4)), yaw + s.turn - 24, s.bow, [0, 0, 0], (o.roll || 0) + s.tip), h = { ...h0, at: (a, b, c = 0) => h0.at(a * K, b * K, c * K), inv: (q) => V.mul(h0.inv(q), 1 / K) }, E = (f, u, r, rs, k) => ell(h.at(f, u, r), V.mul(rs, K), h, k), cn = (a, b, x, y, z) => cone(a, b, x * K, y * K, z), J = s.jaw;
  const arm = (a, f) => { const D = V.unit(a.d || V.sub(a.wr, a.elb)), N0 = V.cross(D, V.unit(V.cross([0, 0, 1], D))); add('slv' + f, [cone(a.top, a.elb, 5.4, 5, 0), cone(a.elb, V.mix(a.elb, a.wr, 0.72), 4.6, 6, 2), cone(V.add(a.elb, [0, 2, 0]), V.add(V.mix(a.elb, a.wr, 0.7), [0, 6, 0]), 3, 2.6, 4)], SOUL, CV, { mat: g(f ? -0.4 : -0.24) }); add('arm' + f, [cone(V.mix(a.elb, a.wr, 0.5), a.wr, 2.8, 2.3, 0)], SOUL, CV, { mat: g(f ? -0.2 : 0) }); void N0; const Dh = a.d ? D : V.unit(V.add(V.mul(D, 0.42), [0, 1, 0], 0.8)), Nh = V.unit(V.sub([-0.35, 0, -0.94], V.mul(Dh, V.dot([-0.35, 0, -0.94], Dh)))), [hs, hc] = limp(a.wr, Dh, a.n || Nh, a.c ?? 0.34); add('hnd' + f, hs, SOUL, CV, { mat: g(f ? 0.02 : 0.16), eps: 0.42, selfSeam: 1.1 }); (mk.cuts ||= []).push(...hc); };
  arm(arms[1], 1);
  add('tors', [ell(che.at(0, 2, 0), [11, 13, 13.6], che, 0), ell(che.at(-1, 11, 0), [8.6, 6.6, 16.6], che, 5), cone(che.at(1.6, 12, 0), nk, 6, 4.6, 4)], SOUL, CV, { selfSeam: 4, bump: (x, y, z) => { const [f, u, r] = che.inv([x, y, z]); return u < 10 ? -0.8 * sin(atan2(r, f) * 7) * clamp((10 - u) / 14) : 0; }, mat: (q, n, v) => { const [f, u, r] = che.inv(q); return { R: SOUL, v: v - 0.3 + (o.dim || 0), cuts: CV }; } });
  // (the fur on his shoulders, with the black tails in it, down to two bands before)
  add('fur', [ell(che.at(-1, 11.6, 0), [10, 6.4, 17.4], che, 0), cone(che.at(8, 10, -6), che.at(9.6, -12, -4.4), 3.6, 3, 2), cone(che.at(8, 10, 6), che.at(9.6, -12, 4.4), 3.6, 3, 2)], SOUL, CV, { selfSeam: 3, mat: (q, n, v) => { const [f, u, r] = che.inv(q), a = f < 6 ? r : r * 1.4; void a; void u; return { R: SOUL, v: v + 0.02, cuts: CV }; } });
  // (his face in Straker's columns: the brow over, the eye deep under it, a long nose that breaks the outline, the cheekbone, and a beard)
  add('jw', [cn(h.at(0, -5 - J * 0.3, 0), h.at(7.4, -9.6 - J, 0), 4, 2.6, 0)], SOUL, CV, { mat: g() }); if (J > 1.4) add('mw', [cn(h.at(3, -5, 0), h.at(8, -5.4 - J * 0.4, 0), 3, 2.2 + J * 0.2, 0)], [INK, INK], [9], { mat: () => ({ R: [INK, INK], i: 0 }), noShadow: true });
  add('hd', [E(-1, 3.2, 0, [9, 8.6, 7.4], 0), cn(h.at(6.6, 4.2, -4), h.at(6.6, 4.2, 4), 2.6, 2.6, 1.2), cn(h.at(6, 1, 0), h.at(7.4, -4.4, 0), 3.2, 2.8, 2.2), E(4.4, -1.8, 4.6, [3.4, 1.9, 1.9], 1), E(4.4, -1.8, -4.6, [3.4, 1.9, 1.9], 1), cn(h.at(8, 3.2, 0), h.at(10.8, -1.2, 0), 1.2, 1.4, 0.8), cn(h.at(10.8, -1.2, 0), h.at(9, -2.8, 0), 1.4, 1.4, 0.6)], SOUL, CV, { holes: [E(7.4, 0.9, 4, [2.4, 1.7, 2.2], 0), E(7.4, 0.9, -4, [2.4, 1.7, 2.2], 0)], selfSeam: 2, ao: 0.6, mat: (q, n, v) => { const [f, u, r] = h.inv(q), a = abs(r); if (f > 4 && a > 2.3 && a < 6 && u < 2.3 && u > -0.5 && f < 9.4) return { R: SOUL, v, i: 0, fix: 1 }; if (f > 5 && u > 2.6 && u < 4.4) return { R: SOUL, v, i: 4, fix: 1 }; if (f > 9 && u > -2.6) return { R: SOUL, v: v + 0.02, cuts: CV }; if (f > 1 && u < -2.6 && a > 2.6) return { R: SOUL, v: v - 0.34, cuts: CV }; return { R: SOUL, v: v - 0.1, cuts: CV }; } });
  const strand = (d) => (q, n, v) => { const [f, u] = h.inv(q); return { R: SOUL, v: v + d + (mod(f + u * 0.16, 2.6) < 0.9 ? -0.24 : 0.04), cuts: CV }; };
  add('hr', [cn(h.at(-6, 2, 4), h.at(-8, -12, 6), 3.6, 3, 0), cn(h.at(-8, -12, 6), h.at(-8, -21, 7), 3, 0.8, 2), cn(h.at(-7, 2, -2), h.at(-9, -16, -2), 4, 1.4, 2)], SOUL, CV, { mat: strand(-0.3) });
  { const B0 = h.at(7, -9 - J, 0), Q = chain(s.bd || [[0, 0], [2, -10], [1, -20], [-1, -28]], 6).map(([x, y]) => V.add(B0, [x, -y, 2])), O = [cn(h.at(5, -7 - J, 3.6), V.add(Q[1], [0, 0, 1.6]), 2.4, 2.8, 0), cn(h.at(5, -7 - J, -3.6), Q[1], 2.4, 2.8, 1), cn(h.at(9.6, -4.6, 2.4), h.at(7.6, -8, 5), 1.4, 1.1, 0.4)]; for (let i = 0; i < 6; i++) O.push(cone(Q[i], Q[i + 1], [4.6, 5.8, 6, 5.2, 3.8, 2.4][i], [5.8, 6, 5.2, 3.8, 2.4, 0.7][i], 1.6)); add('bd', O, SOUL, CV, { selfSeam: 2, mat: (q, n, v) => { const w = mod(q[0] - B0[0] + sin((q[1] - B0[1]) * 0.2) * 2.2 + 0.4, 3.7); return w < 0.95 ? { R: SOUL, v, i: v > 0.4 ? 2 : 1, fix: 1 } : { R: SOUL, v: v + 0.1, cuts: CV }; } }); }
  arm(arms[0], 0); mk.tails = [[9, 9, 9], [6, 12, 14], [-2, 16, 12], [0, 9, 17], [11, 0, 7.4], [11.6, -9, 6.4], [9, 9, -9], [11, 0, -4], [11, -8, -4]].map((q) => che.at(...q)); mk.gcrown = h.at(-1, 9.4, 0); mk.ghead = h.o; { const w = mod(yaw + s.turn - 24, 360); mk.hold = w < 38 || w > 322 ? headOf(s.bow) : w < 118 ? 'front' : w < 218 ? headOf(s.bow) : null; mk.flip = w >= 118 && w < 218; } mk.open = J > 1.4; mk.eyes = [-3.9, 3.9].map((r) => [h.at(7.8, 0.6, r), r]); mk.hN2 = h.N; void o;
}
const CRG = { y: SOUL[4], h: SOUL[5], g: SOUL[3], o: SOUL[2], k: SOUL[0], S: SOUL[4], E: SOUL[3], n: SOUL[1], R: SOUL[1], r: SOUL[5], B: SOUL[1], b: SOUL[4], V: SOUL[1], v: SOUL[4] };
const face = (mk, cr) => (L, Q) => { for (const q of mk.tails) { const x = floor(q[0]) + OX, y = floor(q[1]) + OY; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]]) { const k = (y + b) * W + x + a; if (Q.g[k] && Q.groups[Q.g[k]] && Q.groups[Q.g[k]].name.endsWith('fur')) L.d[k] = num(SOUL[1]); } } if (mk.hold) { const h = mk.ghead, M = HEADK[mk.hold]; for (const [j, l] of M.entries()) for (let i = 0; i < l.length; i++) { const c = l[i]; if (c === '.') continue; const k = (round(h[1]) + OY - 12 + j) * W + round(h[0]) + OX + (mk.flip ? 11 - i : i - 11); if (Q.g[k] && Q.z[k] > h[2] + 13) continue; L.d[k] = num(SOUL[c === 'm' ? (mk.open ? 0 : 3) : +c]); } } else for (const [q, r] of mk.eyes) { const x = floor(q[0]) + OX, y = floor(q[1]) + OY, k = y * W + x; if (!Q.g[k] || Q.z[k] > q[2] + 5) continue; L.d[k] = num(SOUL[5]); if (r > 0 || mk.hN2[2] < 0.86) L.d[k + 1] = num(SOUL[4]); } if (cr) { const c = mk.gcrown; stamp(L, c[0] + OX - 9, c[1] + OY - 8, CROWNS[0], CRG, (X, Y) => { const k = Y * W + X; return !Q.g[k] || Q.z[k] < c[2] + 10; }); } };
useSitter((p, S, c, add, mk) => {
  const s = { ...SIT, ...p.sit }, d = (1 - s.up) * -74, at = (f, u, r) => c.at(f, u + d, r), over = (g) => { if (s.up >= 1) return g; const keep = g.keep; return { ...g, keep: (x, y, z) => c.inv([x, y, z])[1] > 21 && (!keep || keep(x, y, z)) }; }, add2 = (n, sol, R, cu, o) => { const g = over({ ...o }); add('g' + n, sol, R, cu, { ao: 0.34, cast: 0.1, eps: 0.5, ...g, through: s.up < 1 }); };
  const che = frameOf(at(-13, 48, 0), p.yaw, p.pitch + s.lean, [0, 0, 0], p.roll), sh = (z) => che.at(0, 10, z), arm = (h, z, A, id) => { const g = h ? at(...h) : A.lies ? c.at(12, 51, Math.sign(z) * 29) : V.add(A.wr, V.unit(V.sub(A.wr, A.elb)), 11), q = ik3(sh(z), g, 23, 24, V.add(V.mul(c.F, -0.5), V.add(V.mul(c.U, -1), c.N, Math.sign(z) * 0.7))); void id; return { top: sh(z), elb: q.mid, wr: q.end, c: h ? s.c ?? 0.25 : 0.3, d: !h && A.lies ? V.add(V.mul(c.F, 0.6), c.U, -0.7) : null }; };
  // his lap, under the robe, and what hangs from his knees: no feet to it
  const hip = at(-12, 27, 0), O = [cone(at(-12, 30, 0), che.at(0, 0), 11, 10.4, 0)], TW = s.tw || [0, 0, 0]; for (const r of [-8, 8]) { O.push(cone(at(-10, 28, r), at(29, 29, r), 8.4, 6.8, 5)); } O.push(cone(at(28, 26, 0), at(31, 24, 0), 8, 7, 5)); for (const [i, r] of [-11, 0, 11].entries()) O.push(cone(at(32, 26, r), at(35.5, 10, r * 0.98), 6, 5, 4), cone(at(35.5, 10, r * 0.98), V.add(at(35 + TW[i], [-6, -11, -4][i], r), [0, 0, 0]), 5, 0.7, 3));
  add2('robe', O, SOUL, CV, { selfSeam: 3, bump: (x, y, z) => { const [f, u, r] = c.inv([x, y, z]); return f > 22 ? -1 * sin(r * 0.62 + 0.5) * clamp((34 - u) / 14) : -0.6 * sin(r * 0.6); }, mat: (q, n, v) => { const [f, u, r] = c.inv(q), w = sin(r * 0.62 + 0.5 + (f < 20 ? f * 0.05 : 0)); return { R: SOUL, v: v - 0.32 + (w > 0.8 ? -0.18 : w < -0.6 ? 0.1 : 0) - clamp((16 - u) / 40) * 0.5, cuts: CV }; } });
  upper(add2, che, s, p.yaw, [arm(s.hN, 15, S.aN, 'N'), arm(s.hF, -15, S.aF, 'F')], mk, { roll: p.roll }); mk.hand = face(mk, s.cr && s.up > 0.3); void hip;
});
// ---------------------------------------------------------------- let go of: he stands, on nothing
// rise: how high his hem is off the floor; hN hF [x, height, z] of a wrist; crown 1 on his head, 2 in his hands
export const SHADE = { w: 'shade', yaw: 30, lean: 2, bow: 8, turn: 0, tip: 0, jaw: 0, y: 70, hN: null, hF: null, cr: 1, tw: [0, 0, 0], bd: null, x: 0 };
function shade(p) {
  const G = [], mk = {}, add = (name, solids, R, cuts, o = {}) => G.push({ name, solids, eps: 0.5, ao: 0.34, cast: 0.1, ...o }), che = frameOf([p.x, -p.y, 0], p.yaw, p.lean), arm = (h, z) => { const top = che.at(0, 10, z), g = h ? [h[0], -h[1], h[2] ?? z] : V.add(top, [6, 40, z * 0.2]), q = ik3(top, g, 23, 24, [-0.6, 0.6, Math.sign(z) * 0.5]); return { top, elb: q.mid, wr: q.end, c: 0.3 }; };
  const a = che.at(0, 0), O = [cone(a, V.add(a, [-1, 26, 0]), 11, 14, 0)]; for (const [i, r] of [-13, -5, 4, 12].entries()) { const w = p.tw[i % 3], k = V.add(a, [-3 + w * 0.4, 42, r * 1.05]); O.push(cone(V.add(a, [-1, 22, r * 0.8]), k, 8.6, 6.4, 5), cone(k, V.add(a, [-8 + w + i * 1.5, [60, 68, 63, 56][i], r * 1.3]), 6.4, 1.2, 4)); }
  add('robe', O, SOUL, CV, { selfSeam: 3, bump: (x, y, z) => -1.1 * sin(atan2(z, x - a[0]) * 6) * clamp((y - a[1]) / 20), mat: (q, n, v) => { const w = sin(atan2(q[2], q[0] - a[0]) * 6 + 0.4), d = (q[1] - a[1] - 26) / 40; return { R: SOUL, v: v - 0.3 + (w > 0.74 ? -0.2 : w < -0.6 ? 0.1 : 0) - clamp(d) * 0.14, cuts: CV }; } });
  upper(add, che, p, p.yaw, [arm(p.hN, 15), arm(p.hF, -15)], mk); return { G, mk };
}
export function paint(p) { if (p.w !== 'shade') return chair(p); const { G, mk } = shade(p), f = face(mk, p.cr === 1), { L } = finish(G, { hand: (L, Q) => cutHand(L, Q, mk.cuts || []), post: f }); return { layers: { body: L }, at: { head: [round(mk.ghead[0]), round(mk.ghead[1])] } }; }
void lerp; void max; void PI; void cos; void rad; void throne;
