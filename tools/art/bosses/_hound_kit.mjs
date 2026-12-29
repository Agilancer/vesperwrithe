// What comes off the Cathedral Hound: his bell, cut loose and gone end over end across the floor (eight ways up, and lying), his steeple coming down off its
// tower and lying where it fell, and the slates and the splinters of coloured glass he shakes off himself. Each is built and lit at every way up it is seen in: no
// bitmap is turned. Skipped by tools/bake_packs.mjs.
import { Img, C } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import { V, stage } from './_solid.mjs';
import { settle } from './_figure.mjs';
import { bellS, steeple, STICK, SLATE, ROSE, BLUE, AMB, STONE, GOLD, RED } from './_hound.mjs';
const { sin, cos, PI, round, floor: floor2 } = Math, rad = PI / 180, N = (c) => (typeof c === 'number' ? c : C(c));
const solid = (W, H, ox, oy, fill, floor) => { const Pic = stage(W, H, ox, oy), G = [], add = (name, solids, o = {}) => { G.push({ name, solids, ...o, mat: o.mat || ((q, n, v) => ({ R: o.R, v: v + (o.dv || 0) })) }); }; const x = fill(add), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const L = new Img(W, H); Q.bake(L); if (x) x(L); if (floor !== undefined) for (let k = (oy + floor) * W; k < L.d.length; k++) L.d[k] = 0; settle(L); L.outline(OUTLINE); return L; };
// a bell with its crown toward a (0 up, 90 pointing back, so its mouth is forward), about its own middle
const bell = (a, k = 0) => solid(56, 56, 28, 28, (add) => { const U = [-sin(a * rad), -cos(a * rad), 0], F = [cos(a * rad), -sin(a * rad), 0], T = [0.26, 0, 0.966], b = { o: V.mul(U, 14), F, U: V.unit([U[0], U[1], -0.16]), N: T, at: (f, u, r = 0) => V.add(V.add(V.add(b.o, b.F, f), b.U, u), b.N, r), inv: (p) => { const d = V.sub(p, b.o); return [V.dot(d, b.F), V.dot(d, b.U), V.dot(d, b.N)]; } }; const S = { bell: b, ring: b.at(0, 5), p: { bl: [0, k, 0] } }; bellS(S, add); });
// a thread: from its root on the rope (s across, u up it) out along the lay, and over with its own weight; [s, u, across, up, how far it droops, colours root to tip]
const LEANS = [-24, 0, 24, 60, 86], RW = [RED[2], RED[3], RED[4]], WW = [STONE[3], STONE[5], STONE[6]];
const LOW = [[-1.5, 3, -6, 4, 7, WW], [-0.6, 3, -3, 5, 2, RW], [1.5, 3, 5, 1, 5, RW]], HIGH = [[1.5, 14, 1.6, -5, 3, RW]], ENDS = [[-1.4, 13, -3, -5, 1, RW], [0, 13, 0.6, -7, 1, WW], [1.4, 13, 3.6, -4, 2, RW]];
function frayed(a, k, torn = false, short = false, more = 0) {   // more: how much longer the whole rope above is, where his chin is up. short: the bell close up under his chin, and no rope to be seen but its foot
  const I = new Img(40 + more * 2, 48 + more * 2), c = cos(a * rad), s = sin(a * rad), at = (q, u) => [20 + more + q * c - u * s, 24 + more - q * s - u * c], dot = (x, y, C0, w = 1) => { for (let i = 0; i < w; i++) I.px(round(x) + i, round(y), N(C0)); }, lay = (u) => (floor2(u / 3) & 1 ? WW : RW);
  if (!short) for (let u = 13; u <= 17 + more; u += 0.5) for (let q = -1.5; q <= 1.5; q += 0.5) { const [x, y] = at(q, u); dot(x, y, lay(u + q)[q < 0 ? 2 : q > 0.8 ? 0 : 1]); }   // the rope above, whole
  if (!torn) { for (let u = 0; u <= 3; u += 0.5) for (let q = -1.5; q <= 1.5; q += 0.5) { const [x, y] = at(q, u); dot(x, y, lay(u + q)[q < 0 ? 2 : q > 0.8 ? 0 : 1]); } if (!short) for (let u = 3; u <= 13; u += 0.5) { const [x, y] = at(0, u); dot(x, y, WW[u % 4 < 1.5 ? 1 : 2]); } }
  for (const [q, u, dq, du, g, C0] of (torn ? ENDS : short ? LOW : [...HIGH, ...LOW])) { const n = 16; for (let i = 0; i <= n; i++) { const t = i / n, [x, y] = at(q + dq * t, u + du * t); dot(x + (k ? 1 : -1) * t * t * 1.4, y + g * t * t, C0[t < 0.3 ? 0 : t < 0.65 ? 1 : 2]); } }
  I.outline(OUTLINE); return I;
}
export function kit(pk) {
  for (let i = 0; i < 8; i++) pk.put('bell_' + i, bell(i * 45, [0, 4, 6, 3, 0, -3, -6, -4][i]), 28, 28, 'bell');
  pk.put('bell_lie', bell(104, 5), 28, 28, 'bell');   // on its side: from the middle of it down to the floor is eleven
  // the bell-rope once a blade has been at it, at each lean the bell has (its foot on the bell's crown): one cord of it left, the wool of the end below flopped over, the wool of the
  // end above hanging down. And the end of it on his collar when it has parted. Two ways each as the bell goes to and fro
  LEANS.forEach((a, i) => { for (const k of [0, 1]) pk.put(`fray_${i}${k}`, frayed(a, k), 20, 24, 'rope'); for (const k of [0, 1]) pk.put(`fray_l${i}${k}`, frayed(a, k, false, false, 7), 27, 31, 'rope'); }); for (const k of [0, 1]) pk.put('fray_s' + k, frayed(0, k, false, true), 20, 24, 'rope'); for (const k of [0, 1]) pk.put('stub_' + k, frayed(0, k, true), 20, 24, 'rope');
  // the steeple: standing, going over, and down; its stump at the middle of the picture. steeple_5 lies on the floor, its stump at the floor
  [90, 80, 62, 38, 14, -7].forEach((a, i) => { const L = solid(190, 190, 95, 95, (add) => { const X = steeple([0, 0, 0], a, i === 5 ? 6 : 12, add), t = X.at(0, STICK.len - STICK.stump), d = X.U; return (L) => { for (let j = 0; j < 7; j++) L.px(round(95 + t[0] + d[0] * j), round(95 + t[1] + d[1] * j), N(j < 3 ? '#5d6c88' : GOLD[4])); for (let j = 3; j < 7; j++) for (const w of j < 5 ? [-2, -1, 1, 2] : [-1, 1]) L.px(round(95 + t[0] + d[0] * j - d[1] * w), round(95 + t[1] + d[1] * j + d[0] * w), N(GOLD[w < 0 ? 5 : 3])); }; }); pk.put('steeple_' + i, L, 95, 95, 'steeple'); });
  // slates off the roof, four ways up; splinters of the great window, three colours, two ways up
  const sq = (R, P) => { const I = new Img(12, 12); P.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '.') I.px(x + 2, y + 2, N(R[+c])); })); I.outline(OUTLINE); return I; };
  [['..5665', '.44555', '344444', '33344.', '2333..'], ['...5.', '..565', '.5554', '.4443', '44433', '3332.', '232..'], ['.......', '5666665', '4445554', '2233332'], ['.5...', '565..', '4555.', '34444', '.3344', '..333', '...2.']].forEach((P, i) => pk.put('slate_' + i, sq(SLATE, P), 6, 6, 'slate'));
  [[ROSE, 'r'], [BLUE, 'b'], [AMB, 'a']].forEach(([R, n]) => [['..4', '.43', '332', '22.'], ['4..', '334.', '.233', '...2']].forEach((P, i) => pk.put('glass_' + n + i, sq(R, P), 6, 6, 'glass')));
  void STONE;
}
