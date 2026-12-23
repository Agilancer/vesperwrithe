// The Ink Blot, remade: a spill that stands up. A spout of blue-black ink on its own puddle, bowed over at the top like a hood, with
// pale drips for a face. It has no bones: every key is the same ink poured another way.
import { clay, egg, ball, bar, rope, join, cut, both, set, lathe3, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, R } from '../small/_small.mjs';
const { FOES_BEASTS: B } = PAL, IK = B.ink, SI = B.silk;
export const K = { w: 12, h: 24 };
const smooth = (t) => t * t * (3 - 2 * t);
// p: h how tall it stands, w how thick, bow: how far its head hangs forward, back: how far the neck is thrown back, pud: the puddle's
// half-width, head: the size of its head, jaw: how far the mouth hangs, split: 0..1 parted down the middle, tip: drawn to a point
export function paint(st, f, p) {
  const c = clay(st), h = p.h ?? 15, w = p.w ?? 5.2, X = p.x || 0, pud = p.pud ?? 13, F = [], hr = p.head ?? 5.4, bow = p.bow ?? 4, bk = p.back || 0, up = p.up || 0;
  if (pud) F.push(egg([X, -0.6 - up * 0, 0], [pud, 1.7, 6.5]), ...(p.arms || [[-0.8, 0.5], [0.86, -0.4]]).map(([a, z]) => egg([X + a * pud, -0.4, z * 7], [4.2, 1.15, 2.8])));
  const lift = up, spine = (t) => [X + (p.lean || 0) * t - bk * Math.sin(t * Math.PI * 0.8) + bow * smooth(clamp((t - 0.55) / 0.45)), -lift - h * t + (t > 0.8 ? (t - 0.8) * (p.droop ?? 6) : 0), 0], neck = p.neck ?? 0.55;
  const col = (off, k) => { const L = []; for (let i = 0; i <= 5; i++) { const t = i / 5, q = spine(t); L.push([q[0] + off * Math.sin(Math.min(1, t * 1.5) * Math.PI * 0.62), q[1], q[2] + (off ? off * 0.2 : 0)]); } return rope(L, L.map((_, i) => k * lerp(w, w * neck, Math.min(1, i / 3.4)))); };
  const top = spine(1), half = p.split || 0;
  if (h > 4) { if (half) { F.push(col(-half * 7, 0.62), col(half * 7, 0.62), ball([top[0] - half * 5.5, top[1] + 1, 0], hr * 0.62), ball([top[0] + half * 6, top[1] + 1, 0], hr * 0.62)); } else { F.push(col(0, 1)); if (hr) F.push(egg([top[0] + 0.6, top[1] + 1, 0], [hr * 1.12, hr * 0.86, hr * 0.95]), egg([top[0] + hr * 0.62, top[1] + 2.4 + (p.jaw || 0) * 0.5, 0], [hr * 0.7, hr * 0.6 + (p.jaw || 0) * 0.5, hr * 0.8]), bar([top[0] - hr * 0.4, top[1] - hr * 0.2, 0], [top[0] - hr * 1.15 - (p.trail || 0), top[1] + 0.4 + (p.trail || 0) * 0.2, 0], hr * 0.5, 0.5)); } }
  if (p.tip) F.push(bar([X, 0, 0], [X, -p.tip, 0], w * 0.8, 0.4), bar([X - 5, 0, 0], [X - 7.5, -p.tip * 0.5, 0], 2.4, 0.3), bar([X + 5, 0, 0], [X + 7.5, -p.tip * 0.56, 0], 2.4, 0.3), bar([X - 1.5, 0, 3], [X - 3.2, -p.tip * 0.72, 3], 2.4, 0.3), bar([X + 2, 0, 3], [X + 3.4, -p.tip * 0.66, 3], 2.4, 0.3));
  for (const d of p.drops || []) F.push(egg([X + d[0], -d[1], 0], [d[2], d[2] * 1.15, d[2]]));
  const b = c.body({ f: join(2.4, ...F), at: [0, 0, 0], mid: [X, -Math.max(h + up, p.tip || 0) * 0.5, 0], r: Math.max(pud + 6, (Math.max(h + up, p.tip || 0) + 12) * 0.62 + 6), R: IK, d: 0, th: STUFF.wet, id: 1, ramps: [SI], tone: ({ y }) => (y > -1.6 ? -1 : 0) });
  // its face: three pale drips, long and short, running as it moves
  if (p.face !== 0 && !half && h > 4) { const g = p.run || 0, fx = top[0] + hr * 0.62, fy = top[1] + 1.4; [[-2.6, 2, 2], [0, 3, 1.4], [2.6, 2, 0.4]].forEach(([dx, n, z], i) => { const L = n + ((i + Math.round(g)) % 3 === 0 ? 1 : 0) + (p.jaw ? 1 : 0); c.dot(b, [fx + dx * 0.9, fy, hr * 0.7], Array.from({ length: L }, (_, k) => [0, k, SI[k === 0 ? 3 : k === L - 1 ? 1 : 2]]), 6); }); if (p.jaw > 1.5) c.dot(b, [fx + 0.4, fy + 4.6, hr * 0.6], [[-1, 0, IK[0]], [0, 0, IK[0]], [1, 0, IK[0]], [2, 0, IK[0]], [-1, 1, IK[0]], [0, 1, IK[0]], [1, 1, IK[0]], [0, 2, IK[0]]], 6); }
  const { box } = c.bake({ gap: 9 }); return { body: p.body || box, keep: (q) => SI.includes(q) && q !== SI[0] };
}
const TABLE = {
  idle: { loop: true, keys: [[11, {}], [9, { h: 15.6, w: 5, run: 1, bow: 4.4, pud: 12.6 }], [11, { h: 16, w: 4.9, run: 1, bow: 4.6, pud: 12.4, jaw: 0.6 }], [9, { h: 15.4, w: 5.1, run: 2, pud: 12.8 }]] },
  // it pours itself along: leans, reaches with its puddle, and is drawn up after it
  walk: { loop: true, speed: 0.6, keys: [[7, { lean: 1, pud: 12, bow: 4.6 }], [7, { lean: 4, h: 14, pud: 13, x: -0.6, bow: 5.4, arms: [[-0.7, 0.4], [1.08, 0.2]], run: 1 }], [7, { lean: 5, h: 13, w: 5.6, pud: 14, x: 0.4, bow: 5.6, arms: [[-0.6, 0.4], [1.06, 0.2]], run: 1 }], [7, { lean: 1, h: 15, pud: 12.6, x: 0.6, bow: 4, trail: 1.4, arms: [[-1, 0.4], [0.8, -0.2]], run: 2 }]] },
  attack: { tell: [1, 'glint', 14, [-6, -36, 6, 6]], ev: { 3: 'fling' }, pt: { 3: [10, -30] }, keys: [[6, { h: 20, w: 4.6, back: 3, bow: 1, jaw: 1, pud: 11 }], [6, { h: 27, w: 4.2, back: 7, bow: -1, jaw: 2, pud: 10, droop: 3 }], [6, { h: 30, w: 4, back: 9, bow: -3, jaw: 2.4, pud: 9.6, droop: 2, trail: 2 }], [3, { h: 25, w: 4.4, back: -3, bow: 9, jaw: 4, pud: 11, droop: 8, lean: 3, drops: [[21, 24, 1.8], [25, 19, 1.3]] }], [8, { h: 19, w: 4.8, back: -2, bow: 8, jaw: 2, pud: 12, droop: 9, lean: 3 }], [6, { h: 16, bow: 5, pud: 12.6 }]] },
  // down into its own puddle, and the puddle goes to him
  sink: { sfx: { 0: 'squelch' }, keys: [[5, { h: 11, w: 6.4, pud: 14, bow: 3 }], [5, { h: 6, w: 7, pud: 15.4, bow: 2, head: 4.4 }], [5, { h: 0, pud: 16.4, face: 0, drops: [[0, 1.6, 4]] }]] },
  slide: { loop: true, speed: 1.6, keys: [0, 1, 2, 3].map((i) => [5, { h: 0, pud: 15 + S(i * TAU / 4) * 1.4, face: 0, arms: [[-0.9 + 0.1 * S(i * TAU / 4), 0.5], [0.86 + 0.16 * S(i * TAU / 4 + 1), -0.4]], drops: [[3 + S(i * TAU / 4) * 2, 1.2, 3]] }]) },
  // it stops, and boils
  boil: { tell: [0, 'heavy', 26, [-6, -10, 12, 8]], sfx: { 0: 'drip', 2: 'drip', 4: 'drip' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, { h: 0, pud: 15 - i * 0.7, face: 0, drops: [[-6 + i, 1.6 + (i % 3) * 1.1, 2.4], [1, 1.8 + ((i + 1) % 3) * 1.6, 2.8], [6 - i, 1.4 + ((i + 2) % 3) * 1.1, 2.2]] }]) },
  spout: { hit: { 0: [-7, -30, 14, 30], 1: [-9, -40, 18, 40], 2: [-9, -38, 18, 38] }, sfx: { 0: 'squelch' }, keys: [[2, { h: 0, pud: 12, face: 0, tip: 30, w: 4.6 }], [3, { h: 0, pud: 10, face: 0, tip: 42, w: 4.8, drops: [[-10, 24, 1.4], [11, 28, 1.4]] }], [4, { h: 0, pud: 10, face: 0, tip: 39, w: 5.2, drops: [[-12, 18, 1.5], [13, 21, 1.5]] }], [5, { h: 0, pud: 11.4, face: 0, tip: 24, w: 6, drops: [[-13, 8, 1.4], [14, 9, 1.4]] }], [6, { h: 12, w: 6, pud: 13, bow: 2, jaw: 1 }], [16, { h: 14, bow: 4.6, pud: 13, jaw: 1.6, run: 1 }], [6, {}]] },
  // it parts down the middle and lets the blade through
  guard: { sfx: { 0: 'squelch' }, keys: [[3, { h: 17, w: 5.6, split: 0.3, pud: 12 }], [4, { h: 20, w: 6, split: 0.8, pud: 13 }], [13, { h: 21, w: 6, split: 1, pud: 13.4 }], [13, { h: 20.4, w: 6, split: 0.94, pud: 13.4 }], [4, { h: 17, w: 5.6, split: 0.4, pud: 12.6 }]] },
  jolt: { keys: [[4, { h: 19, w: 5.6, split: 1.35, pud: 15, drops: [[3, 26, 1.5], [-4, 23, 1.3], [8, 20, 1.2]] }], [5, { h: 17, w: 5.6, split: 0.7, pud: 14 }], [5, { h: 14, w: 5.6, pud: 13.4, bow: 3 }]] },
  hop: { loop: true, keys: [[6, { h: 17, w: 4.4, pud: 0, up: 6, bow: 3, trail: 2, neck: 0.9, jaw: 1 }]] },
  hurt: { keys: [[4, { h: 17, back: 4, bow: -5, jaw: 3, pud: 12, trail: -1, drops: [[-12, 18, 1.5], [-10, 25, 1.2]] }], [6, { h: 13, back: 2, bow: 1, pud: 14, jaw: 1 }]] },
  jump: { keys: [[5, { h: 11, w: 6.2, pud: 14 }], [6, { h: 19, w: 4.2, pud: 0, up: 5, bow: 2, neck: 0.9, trail: 1 }], [6, { h: 17, w: 4.6, pud: 0, up: 5, bow: 3, neck: 0.9, trail: 3 }]] },
  land: { keys: [[4, { h: 9, w: 6.8, pud: 16, drops: [[-15, 5, 1.4], [16, 6, 1.4]] }], [6, { h: 13, w: 5.8, pud: 14 }]] },
  death: { sfx: { 2: 'squelch' }, keys: [[5, { h: 20, back: 6, bow: -6, jaw: 4, pud: 12, drops: [[-13, 20, 1.6], [6, 30, 1.3]] }], [5, { h: 13, back: 3, bow: 4, w: 6.4, jaw: 3, pud: 14.6, droop: 9 }], [5, { h: 7, w: 7.4, bow: 3, pud: 17, head: 4.6, jaw: 1 }], [6, { h: 0, pud: 20, face: 0, drops: [[1, 1.8, 5]], arms: [[-0.9, 0.5], [0.92, -0.4], [0.3, 0.8]] }], [40, { h: 0, pud: 21, face: 0, arms: [[-0.92, 0.5], [0.94, -0.4], [0.3, 0.8], [-0.4, -0.5]], drops: [[2, 0.9, 3.4]] }]] },
};
// a gob of ink, longer the faster it goes, at eight headings
const gob = (i) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: 'sg', j: i }), c = clay(st), a = (i / 8) * TAU, u = [Math.cos(a), S(a)]; c.body({ f: join(1, ball([u[0] * 1.5, u[1] * 1.5, 0], 3.1), bar([0, 0, 0], [-u[0] * 6.5, -u[1] * 6.5, 0], 2.1, 0.5)), at: [0, -40, 0], mid: [0, 0, 0], r: 8, R: IK, d: 1, th: STUFF.wet, id: 1 }); c.bake(); const L = st.frame.img, o = st.P([0, -40]); L.outline(INK); return { img: L, ox: Math.round(o[0]), oy: Math.round(o[1]) }; };
const splat = (i) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: 'ss', j: i }), c = clay(st), k = [0.6, 1, 1.15, 1][i], F = [egg([0, 0, 0], [7 * k, [2.6, 1.9, 1.3, 0.9][i], 3])]; if (i < 3) for (const [x, y, r] of [[-6, -5, 1.5], [1, -8, 1.7], [7, -4, 1.4]]) F.push(ball([x * k * (1 + i * 0.25), y * [0.7, 1.2, 0.7][i], 0], r - i * 0.25)); c.body({ f: join(1, ...F), at: [0, -40, 0], mid: [0, -4, 0], r: 16, R: IK, th: STUFF.wet, id: 1 }); c.bake(); const L = st.frame.img, o = st.P([0, -40]); L.outline(INK); return { img: L, ox: Math.round(o[0]), oy: Math.round(o[1]) }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { gob: [0, 1, 2, 3, 4, 5, 6, 7].map(gob), splat: [0, 1, 2, 3].map(splat) } });
