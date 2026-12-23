// What goes in the Clockwork Tower (src/clockair.js turns it; the painters are tools/art/castle/clockwork.mjs): every wheel at each place a tooth of it
// passes through, the escapement, pendulums and what they hang on, weights and their chains, the fly, the governor, a hammer. Two atlases, asked for in the
// tower alone: the common sizes, and the great ones for the few rooms that hold them.
import { Img, Atlas } from '../px.mjs';
import { Town } from '../town_light.mjs';
import * as C from '../castle/clockwork.mjs';
const cell = (A, name, w, h, ox, oy, fn, o = {}) => { const P = { lamps: [{ x: ox - w * 0.3, y: oy - h * 0.62, z: 70, r: Math.max(w, h) * 1.7 + 30, k: o.k ?? 1, rake: 1, free: 1 }], lights: [], moon: 0.62, FLY: 4000 }, K = new Town(P, 0, 0, w, h); K.P = P; fn(K); A.add(name, K.shine(), { ox, oy }); };
const wheel = (A, kind, tone) => { const w = C.WHEELS[kind], n = C.framesOf(w), d = Math.ceil(w.r + 6), s = d * 2; for (let i = 0; i < n; i++) cell(A, kind + (tone === 'lit' ? '' : tone) + '_' + i, s, s, d, d, (K) => C.cogwheel(K, d, d, kind, { a: i / w.F, tone }), { k: tone === 'dim' ? 0.3 : 1 }); };
export function bakePack() { const A = new Atlas(1024), B = new Atlas(1100);
  for (const k of ['g32', 'g24', 'g16', 'g10']) for (const t of ['lit', 'dim']) wheel(A, k, t); wheel(B, 'g60', 'lit');
  for (let i = 0; i < 10; i++) cell(A, 'esc_' + i, 80, 80, 40, 40, (K) => C.escape(K, 40, 40, i)); for (const p of [-1, 0, 1]) cell(A, 'anc_' + (p + 1), 80, 44, 40, 16, (K) => C.anchor(K, 40, 16, p));
  for (const [r, T] of [[4, A], [9, A], [18, A], [46, B]]) { const d = r + 20; cell(T, 'bob' + r, d * 2, d * 2, d, d, (K) => C.bobOf(K, d, d, r)); } for (const [w, T] of [[3, A], [5, A], [19, B]]) T.add('rod' + w, C.rod(new Img(w, 64), w, 64)); A.add('links', C.links(new Img(7, 64), 64));
  for (const [k, w, h, T] of [['a', 48, 86, A], ['b', 40, 98, A], ['c', 22, 48, A], ['g', 82, 130, B]]) cell(T, 'wt' + k, w, h, w >> 1, 6, (K) => C.weight(K, w >> 1, 6, k));
  for (let i = 0; i < 6; i++) cell(A, 'fly_' + i, 92, 92, 46, 46, (K) => C.fly(K, 46, 46, i)); for (let i = 0; i < 8; i++) cell(A, 'gov_' + i, 104, 96, 52, 92, (K) => C.governor(K, 52, 92, i)); for (let i = 0; i < 4; i++) cell(A, 'ham_' + i, 76, 76, 22, 52, (K) => C.hammer(K, 22, 52, i)); for (let i = 0; i < 8; i++) cell(A, 'bal_' + i, 36, 36, 18, 18, (K) => C.balance(K, 18, 18, 13, i));
  const meta = { n: Object.fromEntries(Object.entries(C.WHEELS).map(([k, w]) => [k, C.framesOf(w)])) }; return [{ name: 'clockair', atlas: A, meta, lazy: true }, { name: 'clockgreat', atlas: B, meta: {}, lazy: true }]; }
