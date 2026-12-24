// The Carrion Grub, remade: a fat pale maggot as long as his boot, its skin in rolls, its dark gut showing through, a small hard black
// head with hooks for a mouth. It inches; it rears to spit; it curls into a hoop and rolls; given time it spins itself up in silk.
import { ball, egg, bar, join, cut, rope, lathe3, clay, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3 } from '../small/_small.mjs';
const B = PAL.FOES_BEASTS, GR = B.grub, HD = B.scorp, FY = B.fly, SK = B.silk, BL = B.bile, IV = B.quill, RE = PAL.GORE.blood;
export const K = { w: 11, h: 20, back: -90 };
const R0 = [2.5, 3.5, 4.3, 4.7, 4.6, 4.2, 3.6, 3];   // tail to neck
const N = R0.length;
// p: pts the middle of each roll [[x, y] ...] tail first (px, y above the floor); hd the head's turn; jaw; fat how swollen each roll is; loop: curled in a hoop about [cx, cy], turned by it; dead; silk 0..1
export const paint = (st, f, p) => {
  const c = clay(st), pts = p.pts.map(([x, y]) => [x, -y, 0]), fat = p.fat || (() => 1), r = R0.map((v, i) => v * fat(i));
  if (p.cocoon) return cocoon(st, c, p);
  const hx = pts[N - 1], px = pts[N - 2], ang = p.hd ?? (Math.atan2(hx[1] - px[1], hx[0] - px[0]) * 180) / Math.PI, H = frame3([hx[0] + Math.cos(ang / 57.3) * 2.6, hx[1] + S(ang / 57.3) * 2.6, 0], [18, ang, 0]);
  const mid = pts.reduce((a, q) => [a[0] + q[0] / N, a[1] + q[1] / N, 0], [0, 0, 0]), rr = Math.max(...pts.map((q) => Math.hypot(q[0] - mid[0], q[1] - mid[1]))) + 6;
  // feet: three hooked pairs behind the head, stubs along the belly
  const nrm = (i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const g = p.inn ? -1 : 1; return [(-(b[1] - a[1]) / l) * g, ((b[0] - a[0]) / l) * g]; };
  if (!p.tuckd) for (const i of [5, 6, 7]) { const n = nrm(i), q = pts[i]; for (const s of [-1, 1]) c.body({ f: bar([0, 0, 0], [n[0] * (r[i] + 0.9) + (p.legs || 0), n[1] * (r[i] + 0.9), 0], 0.8, 0.4), at: [q[0] + 0.6, q[1], s * 2], mid: [n[0] * 2, n[1] * 2, 0], r: 6, R: HD, d: s < 0 ? -2 : -1, id: s < 0 ? 1 : 20 }); }
  const seg = pts.map((q, i) => ball(q, r[i])), near = (x, y, z) => { let a = 1e9, b = 1e9, k = 0; for (let i = 0; i < N; i++) { const d = seg[i](x, y, z); if (d < a) { b = a; a = d; k = i; } else if (d < b) b = d; } return [k, b - a]; };
  c.body({ f: join(p.tuckd ? 0.6 : 1.1, ...seg), at: [0, 0, 0], mid, r: rr, R: GR, lo: 1, th: STUFF.skin, id: 2, ramps: [BL], tone: ({ x, y, z, v }) => { if (p.tuckd) { const q = (x - pts[0][0] + 1.2 - (y + 6) * (y + 6) * 0.045 * Math.sign(x - pts[0][0] - 8.4)) / 3.3, e = q - Math.floor(q); return e < 0.27 ? -2 : e < 0.55 && y < -5 ? 1 : 0; } const [k, d] = near(x, y, z), n = nrm(k), q = pts[k], up = (x - q[0]) * n[0] + (y - q[1]) * n[1]; if (d < (p.tuckd ? 0.8 : 0.55) && v > 0.12) return -2; if (Math.abs(up + 0.2) < 0.9 && z > 0 && k > 0 && k < N - 1) return { R: GR, d: -1 }; return up > r[k] * 0.62 ? -1 : 0; } });
  // the head: a hard little cap, two hooks
  const j = p.jaw || 0; if (!p.tuckd) for (const s of [-1, 1]) c.body({ f: rope([[1.4, 0.4, s * 1], [3.2, 0.3 + s * j * 0.9, s * 1.5], [4.2, 1.2 + s * j * 0.6, s * 0.5]], [0.7, 0.55, 0.3]), at: H.at, M: H.M, mid: [2.8, 0.4, s], r: 3.2, R: HD, d: s < 0 ? -1 : 1, id: 4 });
  const h = p.tuckd ? null : c.body({ f: egg([0, 0, 0], [2.7, 2.6, 2.6]), at: H.at, M: H.M, mid: [0, 0, 0], r: 3, R: HD, th: STUFF.wet, d: -2, id: 3 }); if (!p.dead && h) c.dot(h, [1.3, -0.7, 2], [[0, 0, B.ember[4]]], 2);
  if (p.gob) c.body({ f: ball([0, 0, 0], p.gob), at: H.p([6.2, 0.2, 0]), mid: [0, 0, 0], r: p.gob + 1, R: BL, th: STUFF.wet, id: 5, d: 0 });
  if (p.silk) { const k = p.silk, x1 = pts[N - 1][0] + 2, x0 = pts[0][0] - 3, X = lerp(x0, x1, k); c.body({ f: join(1, ...pts.slice(0, Math.max(2, Math.round(N * k))).map((q, i) => ball([q[0], q[1], 0], r[i] + 0.9 + k))), at: [0, 0, 0], mid, r: rr + 2, R: SK, id: 6, d: 0, tone: ({ x, y }) => (((y * 1.1 + S(x * 0.35) * 1.6 + 40) % 2.6) < 0.8 ? -1 : 0) }); if (k < 1) for (const dy of [-3, 1]) c.body({ f: bar([X - 2, pts[4][1] + dy, 3], [H.at[0] + 2, H.at[1] + 1, 1], 0.3), at: [0, 0, 0], mid: [(X + H.at[0]) / 2, H.at[1], 2], r: 14, R: SK, id: 7, d: 1 }); }
  if (p.drops) for (const [x, y, q] of p.drops) c.body({ f: ball([0, 0, 0], q), at: [x, -y, 5], mid: [0, 0, 0], r: q + 1, R: BL, th: STUFF.wet, id: 8 });
  const { box } = c.bake(); return { body: p.body || box, keep: (q) => q === B.ember[4] };
};
// spun up: a pod of grey silk stuck to the floor, wound round and round; later it splits, and something with red eyes puts its head out
function cocoon(st, c, p) {
  const w = p.w || 0, T = frame3([w * 1.2, 0, 0], [20, w * 5, 0]), pod = lathe3([[-19.4, 1], [-17.6, 4], [-13.6, 6.7], [-9, 7.9], [-4.4, 7.4], [-1.2, 5.8], [0, 4.6]]), sl = p.split || 0;
  if (sl > 0.4) { const y = -18.4 - (sl - 0.4) * 5; c.body({ f: egg([0.8, y + 5.4, 0], [5, 3.6, 4.4]), at: T.at, M: T.M, mid: [0.8, y + 5, 0], r: 6, R: FY, th: STUFF.wet, id: 2, d: 0, tone: ({ x }) => (Math.abs(x - 0.8) < 0.5 ? -1 : 0) }); c.body({ f: egg([1.4, y + 0.8, 0], [3.4, 2.6, 3]), at: T.at, M: T.M, mid: [1.4, y + 0.8, 0], r: 4, R: FY, th: STUFF.wet, id: 8, d: -1 });
    for (const x of [-1.7, 4.5]) c.body({ f: egg([x, y + 0.2, 1.6], [1.75, 2.2, 1.6]), at: T.at, M: T.M, mid: [x, y + 0.2, 1.6], r: 2.8, R: RE, th: STUFF.wet, id: x < 0 ? 3 : 9, d: 1 }); }
  c.body({ f: sl ? cut(0.2, pod, egg([1.4, -18, 3], [1.4 + sl * 4, 3 + sl * 4.4, 4 + sl * 3])) : pod, at: T.at, M: T.M, mid: [0, -9.6, 0], r: 11.4, R: SK, lo: 1, th: STUFF.matte, id: 1, tone: ({ x, y, z }) => { const a = Math.atan2(z, x), q = (y * 0.95 + S(a * 2 + 1) * 1.5 + a * 0.8 + 60) % 3.1; const q2 = (y * 0.8 - a * 2.2 + 60) % 7; return q < 0.8 ? -2 : q2 < 0.7 ? 1 : 0; } });
  for (const [x, z] of [[-9, 2], [8.6, 3], [2, 7]]) c.body({ f: join(0.4, bar([x * 0.6, -3, z * 0.6], [x * 1.15, -0.4, z], 1, 0.7)), at: T.at, mid: [x * 0.9, -1.6, z * 0.8], r: 4.4, R: SK, id: 4, d: -1 });
  const { box } = c.bake(); return { body: p.body || box, keep: () => false };
}
// ways it holds itself: an inching arch, a rear, a hoop
const inch = (t) => { const a = (S(t * TAU) + 1) / 2, L = lerp(24, 15.5, a), h = a * 7.4, x0 = -12.6 + (t < 0.5 ? 0 : 0) + (24 - L) * 0.5; return R0.map((r, i) => { const u = i / (N - 1); return [x0 + u * L, r * 0.86 + 0.2 + S(u * Math.PI) * h + (i === N - 1 ? 0.4 : 0)]; }); };
const loop9 = (t) => { const u = ((t % 1) + 1) % 1, A = (1 - Math.cos(u * TAU)) / 2, L = lerp(24.4, 15.4, A), x = u < 0.5 ? 12.4 - 9 * u - L : -2.5 - 4.5 - 0.5 - 9 * (u - 0.5); return R0.map((r, i) => { const q = i / (N - 1); return [x + q * L, r * 0.86 + 0.2 + S(q * Math.PI) * A * 7.4 + (i === N - 1 ? 0.4 : 0)]; }); };
const rear = (k, o = 0) => R0.map((r, i) => { const u = i / (N - 1), v = clamp((u - 0.34) / 0.66), a = v * k * 1.35; return [-11 + Math.min(u, 0.34) * 23 + (v > 0 ? S(a + 0.001) / (k * 1.35 + 0.001) * 15.4 : 0) - o * v * v * 4, r * 0.86 + 0.2 + (v > 0 ? ((1 - Math.cos(a)) / (k * 1.35 + 0.001)) * 15.4 : 0)]; });
const hoop = (turn, R = 6.4, cy = 10.6) => R0.map((r, i) => { const a = (turn + 200 - i * 43) / 57.3; return [Math.cos(a) * R, cy - S(a) * R]; });
// shut up like a loaf: the rolls run together, flat underneath, nothing of it left out
const LOAF = (k) => [1.5, 1.45, 1.42, 1.38, 1.38, 1.42, 1.45, 1.5][k], loaf = (b) => R0.map((r, i) => [-8.4 + i * 2.4, r * LOAF(i) * (0.9 - b * 0.05)]);
const lie = (k) => R0.map((r, i) => { const u = i / (N - 1); return [-11 + u * 20 - k * S(u * Math.PI) * 1, r * 0.8 + 0.2 + k * Math.pow(Math.abs(u - 0.5) * 2, 2) * 5]; });
const TABLE = {
  idle: { loop: true, keys: [[12, { pts: inch(0.9), hd: 14 }], [8, { pts: inch(0.02), hd: -10 }], [10, { pts: inch(0.06), hd: -24, jaw: 0.6 }], [8, { pts: inch(0.98), hd: 4 }]] },
  walk: { loop: true, speed: 0.3, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, { pts: loop9(i / 6), hd: i === 2 || i === 3 ? 26 : 8 }]) },
  // it rears, a lump goes up the length of it, and it spits
  attack: { tell: [0, 'glint', 14, [8, -24, 8, 8]], ev: { 3: 'spit' }, pt: { 3: [12, -17] }, sfx: { 0: 'squelch', 3: 'shot' }, keys: [[6, { pts: rear(0.5), hd: -10, fat: (i) => (i === 3 ? 1.2 : 1) }], [6, { pts: rear(0.95, 1), hd: -34, jaw: 0.8, fat: (i) => (i === 5 ? 1.26 : 1) }], [4, { pts: rear(1.02, 1.4), hd: -30, jaw: 1.7, gob: 1.9, fat: (i) => (i === 7 ? 1.15 : 1) }], [4, { pts: rear(0.6, -0.6), hd: 4, jaw: 1.6 }], [8, { pts: rear(0.24), hd: 16, jaw: 0.4 }]] },
  // tail to jaw, a hoop; it rocks back, and rolls
  curl: { tell: [1, 'heavy', 28, [-8, -20, 16, 18]], sfx: { 0: 'squelch', 5: 'dash' }, keys: [[4, { pts: inch(0.22), hd: 60 }], [7, { pts: hoop(12, 7, 11.2), inn: 1, hd: 150 }], [6, { pts: hoop(-14), inn: 1, hd: 128 }], [7, { pts: hoop(-30), inn: 1, hd: 112, jaw: 0.6 }], [6, { pts: hoop(-36), inn: 1, hd: 106, jaw: 0.6 }], [3, { pts: hoop(10), inn: 1, hd: 152 }]] },
  roll: { loop: true, hit: Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [i, [-10, -19, 20, 17]])), keys: [0, 1, 2, 3, 4, 5].map((i) => [2, { pts: hoop(i * 60), inn: 1, hd: 142 + i * 60 }]) },
  // undone, and dizzy: it lies on its back and paws
  sprawl: { sfx: { 0: 'thud' }, keys: [[4, { pts: hoop(200, 8, 11), hd: 330 }], [8, { pts: lie(1.4), hd: -62, jaw: 1, legs: 1 }], [8, { pts: lie(1), hd: -40, jaw: 0.4, legs: -1 }], [8, { pts: lie(1.4), hd: -62, jaw: 1, legs: 1 }], [6, { pts: inch(0.2), hd: 30 }], [5, { pts: inch(0.96), hd: 6 }]] },
  // its head tucked under it, only the thick rolls of its back to him
  guard: { sfx: { 0: 'squelch' }, keys: [[3, { pts: inch(0.16), hd: 60 }], ...[0, 1, 2].map((i) => [9, { tuckd: 1, pts: loaf(i & 1), fat: LOAF }]), [4, { pts: inch(0.1), hd: 20 }]] },
  jolt: { keys: [[4, { tuckd: 1, pts: loaf(2).map(([x, y]) => [x - 2.4, y]), fat: (k) => LOAF(k) * 1.05 }], [5, { pts: inch(0.2), hd: 50 }], [4, { pts: inch(0.02), hd: 10 }]] },
  // the silk comes out of its mouth and it turns itself in it
  spin: { sfx: { 0: 'shot', 2: 'shot' }, keys: [[8, { pts: rear(0.7), hd: 120, silk: 0.3, jaw: 0.6 }], [8, { pts: inch(0.2), hd: 160, silk: 0.55, jaw: 0.6 }], [8, { pts: inch(0.25), hd: 90, silk: 0.8, jaw: 0.6 }], [8, { cocoon: 1, pts: [], w: -1 }]] },
  cocoon: { loop: true, keys: [[20, { cocoon: 1, pts: [] }], [5, { cocoon: 1, pts: [], w: 0.6 }], [16, { cocoon: 1, pts: [] }], [5, { cocoon: 1, pts: [], w: -0.6 }]] },
  hatch: { sfx: { 0: 'knock', 2: 'squelch' }, keys: [[6, { cocoon: 1, pts: [], w: 1, split: 0.1 }], [6, { cocoon: 1, pts: [], w: -1, split: 0.35 }], [6, { cocoon: 1, pts: [], split: 0.7 }], [8, { cocoon: 1, pts: [], w: 0.4, split: 1 }]] },
  hurtC: { keys: [[4, { cocoon: 1, pts: [], w: -2.4 }], [5, { cocoon: 1, pts: [], w: 1.2 }]] },
  hurt: { keys: [[4, { pts: rear(1.1, 3), hd: -80, jaw: 1.6, drops: [[8, 20, 1]] }], [6, { pts: inch(0.2), hd: 40, jaw: 0.4 }]] },
  jump: { keys: [[5, { pts: inch(0.25), hd: 20 }], [6, { pts: inch(0.98).map(([x, y], i) => [x, y + i * 1.2 + 1]), hd: -26 }], [6, { pts: inch(0.04).map(([x, y], i) => [x, y + (N - i) * 1.1]), hd: 30 }]] },
  land: { keys: [[4, { pts: inch(0.74), hd: 20, fat: () => 1.06 }], [6, { pts: inch(0.12), hd: 10 }]] },
  // it throws itself over on its back, curls, and goes slack
  death: { sfx: { 2: 'thud' }, keys: [[4, { pts: rear(1.15, 4), hd: -96, jaw: 1.8, drops: [[9, 22, 1.2], [13, 17, 0.9]] }], [5, { pts: hoop(190, 7.4, 10), hd: 320, jaw: 1.4 }], [4, { pts: lie(1.8), hd: -80, jaw: 1.2, dead: 1, legs: 1 }], [6, { pts: lie(0.9), hd: -50, jaw: 1, dead: 1 }], [40, { pts: lie(0.55), hd: -34, jaw: 1, dead: 1, fat: () => 0.96 }]] },
};
const gob = (i) => { const { st, o } = at0('gob', i), c = clay(st), a = (i / 8) * TAU, d = [Math.cos(a), S(a)]; c.body({ f: join(1, ball([d[0] * 1.2, d[1] * 1.2, 0], 2.9), bar([0, 0, 0], [-d[0] * 5.6, -d[1] * 5.6, 0], 1.9, 0.5)), at: [0, -40, 0], mid: [-d[0] * 1.6, -d[1] * 1.6, 0], r: 7.4, R: BL, th: STUFF.wet, id: 1, d: 0 }); c.bake(); const L = st.frame.img; L.outline(INK); return { img: L, ox: Math.round(o[0]), oy: Math.round(o[1]) }; };
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }); return { st, o: st.P([0, -40]) }; };
import { stage } from '../small/_small.mjs';
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { gob: [0, 1, 2, 3, 4, 5, 6, 7].map(gob) } });
