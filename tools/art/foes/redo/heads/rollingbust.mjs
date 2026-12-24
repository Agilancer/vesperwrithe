// The Marble Bust, remade: a dead emperor from the chest up, on a turned foot: a straight nose, cropped curls, a gilt laurel, a cloak
// pinned at the shoulder with a red stone. One model: when it rolls it truly rolls, and the light stays where it is.
import { clay, egg, ball, bar, box, ring, rope, lathe3, join, cut, pair, set, bump, slab, both, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp } from './_heads.mjs';
const { ENV, FOES_DEAD: FD } = PAL, MB = ENV.marble, GD = ENV.gold, EYE = FD.gaze;
export const K = { w: 10, h: 30 };
const C0 = 18;                                                                  // the height its middle stands at: it turns about that
// y down from the middle; the foot's sole is at +18, the crown of the head at -19
const foot = join(0.5, box([0, 16.7, 0], [6.6, 1.3, 6.6], 0.3), box([0, 14.6, 0], [5, 1, 5], 0.3), lathe3([[8, 4.6], [10, 2.7], [12.4, 2.9], [13.6, 4.6], [15, 5.2]]));
// a chest cut off as a sculptor cuts it: broad at the shoulders, drawn in to the turned foot
const cutoff = (x, y, z) => Math.max(y - 11.4, (y * 0.7 + Math.abs(z) * 0.72 - 9.2));
const chest = both(0.7, join(1.6, egg([-0.4, 4, 0], [5.8, 8.4, 8.4]), pair(ball([-0.6, 1.4, 8.4], 3.3)), pair(egg([2.6, 3.8, 3.3], [2.7, 2.9, 3.4]))), cutoff);
const foldAt = (y, z) => { const q = y * 0.8 + z * 0.66 + 4; return q < 2 ? 0 : q < 5.2 ? 1 : q < 7 ? 2 : q < 11.4 ? 3 : 4; };   // (broad, narrow, broad)
const pleat = (x, y, z) => { const q = y * 0.8 + z * 0.66 + 4; return -1 * Math.max(0, 1 - Math.abs(q - 2) / 1.1, 1 - Math.abs(q - 7) / 1.1, 1 - Math.abs(q - 11.4) / 1.1) * clamp((y + 3) / 4); };
const cloak = bump(both(0.6, join(1.6, egg([-0.6, 4.4, 0], [7.6, 8.8, 9.6]), pair(ball([-0.8, 1.2, 8.8], 4))), (x, y, z) => Math.max(cutoff(x, y - 0.6, z), -(y * 0.62 - 1.6 - z * 0.8) * 0.72)), pleat);
const neck = join(1, bar([-0.6, -9, 0], [-0.8, 1, 0], 3.7, 4.4));
const HK = 1.16, HO = 4.6;                                                      // the head's size, and how far it stands up off the chest
const HD = (f) => { const k = HK; return (x, y, z) => f(x / k, (y + HO) / k, z / k) * k; };
const face0 = cut(0.35, join(1.1, egg([-1.2, -10.4, 0], [5.6, 5.2, 4.7]), egg([1.8, -7, 0], [3.7, 4.7, 3.5]), bar([4, -11.1, -1.7], [4, -11.1, 1.7], 1.1), slab([[4.8, -11.9], [8.2, -7.2], [7.2, -6.3], [4, -6.4]], 0.7, 0.35), egg([4.9, -3, 0], [1.7, 1.5, 1.8]), bar([5.4, -5.4, -1], [5.4, -5.4, 1], 0.55), bar([5.3, -4.3, -0.8], [5.3, -4.3, 0.8], 0.5)), pair(egg([5.4, -9.2, 1.95], [1.3, 1, 1.25])), pair(egg([4.9, -5.6, 3], [1.1, 1.9, 0.8])));
const ear0 = pair(egg([-0.9, -8, 4.6], [1.1, 1.8, 0.7]));
const CURL = []; for (let i = 0; i < 5; i++) for (let j = -2; j <= 2; j++) { const a = -2.75 + i * 0.6, b = j * 0.66 + (i & 1) * 0.33; CURL.push([-1.4 + Math.cos(a) * 5.5 * Math.cos(b), -10.6 + S(a) * 5.4 * Math.cos(b), S(b) * 5]); }
const hair0 = join(0.15, egg([-1.9, -10.8, 0], [5.4, 5.2, 4.8]), ...CURL.filter(([x, y]) => x < 3.8 && (y < -11.4 || x < -1.8)).map((q) => ball(q, 2.05)));
// a curled beard from the ear down round the jaw, cut as the hair is
const BC = []; for (const z of [-1, 1]) for (const q of [[0.3, -6.2, 4.3], [1.2, -3.8, 4], [3.2, -2.6, 2.9], [5.3, -2.6, 1.3]]) BC.push([q[0], q[1], q[2] * z]); BC.push([4.6, -1.2, 0]);
const TASH = pair(bar([6.1, -5.9, 0.5], [4.4, -4.5, 2.9], 1.05, 0.6)), POINT = bar([4.2, -2, 0], [5.8, 1.7, 0], 1.7, 0.5);
const beard0 = join(0.3, egg([3.2, -3.4, 0], [2.6, 2, 2.8]), ...BC.map((q) => ball(q, 1.6)), TASH, POINT);
// where one curl meets the next it is cut deep; its crown catches the light
const curly = (L) => ({ x, y, z }) => { const X = x / HK, Y = (y + HO) / HK, Z = z / HK; let a = 99, b = 99; for (const q of L) { const d = Math.hypot(X - q[0], Y - q[1], Z - q[2]); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a < 0.5 ? -2 : a < 1.7 ? 1 : 0; };
// the laurel: pointed leaves laid along the head from the nape to the brow, two rows, each leaf tipped forward
const LEAF = []; for (let i = 0; i < 6; i++) { const t = i / 5, a = lerp(0.3, 2.75, t), x = -1.4 + Math.cos(a) * 5.9, z = S(a) * 5.4, y = -12.6 + t * 3.4; LEAF.push([[x, y, z], [x * 1.16 - S(a) * 0.4 + 0.9, y - 4.3, z * 1.2]]); }
const BAND = LEAF.slice(1).map(([u], i) => bar(LEAF[i][0], u, 0.75));
const laurel0 = pair(join(0.15, ...BAND, ...LEAF.map(([u, v]) => bar(u, v, 1.25, 0.3))));
const leafy = ({ x, y, z }) => { const X = x / HK, Y = (y + HO) / HK, Z = Math.abs(z / HK); let a = 99, b = 99, k = 0; LEAF.forEach(([u, v], i) => { const d = bar(u, v, 0.1)(X, Y, Z); if (d < a) { b = a; a = d; k = i; } else if (d < b) b = d; }); const v = LEAF[k][1]; return b - a < 0.34 ? -2 : Math.hypot(X - v[0], Y - v[1], Z - v[2]) < 1.5 ? 1 : k & 1 ? -2 : -1; };
const beard = HD(beard0), face = HD(face0), hair = HD(join(0.3, hair0, ear0)), laurel = HD(laurel0), eyeAt = ({ x, y, z }) => { const k = HK; return Math.hypot((x / k - 5.4) / 1.3, ((y + HO) / k + 9.2) / 1, (Math.abs(z / k) - 1.95) / 1.25); };
// the face as a sculptor would cut it for a dark hall, three planes: brow and nose lit, the cheek between, the socket and under the beard black.
// Columns run from the ear to the tip of the nose (o), rows from the brow down; E the eye
const FACE = ['....67777', '.55311277', '.553EE167', '556653577', '4566654677', '.455431136', '..334677..', '...31111..'], NOSE = [8, 4];
const faceAt = (e, lying) => FACE.flatMap((r, j) => [...r].flatMap((ch, i) => { if (ch === '.') return []; const u = i - NOSE[0], v = j - NOSE[1], q = ch === 'E' ? (e ? EYE[e > 1 ? 4 : 3] : i === 4 ? MB[7] : MB[5]) : MB[+ch]; return [lying ? [-v, u, q] : [u, v, q]]; }));
// p: [x, y] its middle from the feet; roll: degrees it has rolled (+ forward); yaw; hy, hn: the head's own turn and nod; eye: lit
export function paint(st, f, p) {
  const c = clay(st), yw = p.yaw ?? 34, T = [yw, p.roll || 0, p.lean ?? 5], TC = [yw + (p.cw ?? 30), T[1], T[2]], at = [p.x || 0, -(p.y ?? C0), 0], e = p.eye || 0;
  // off: the head broken from its neck, [where its middle lies, how it has rolled]
  const off = p.off, hr = off ? off[2] : p.roll || 0, HT = off ? [yw, hr, 5] : T, ha = off ? [off[0] - S((hr * Math.PI) / 180) * 16, off[1] + Math.cos((hr * Math.PI) / 180) * 16, 0] : at;
  const vein = ({ x, y, z }) => (Math.abs(x * 0.8 + y * 0.5 + S(y * 0.9 + z) * 1.3 - 2.2) < 0.26 && z > 0 ? -1 : 0);
  // the turned foot; once it is broken off (sock: [x, up, roll] of its own middle) it lies apart, dark where it snapped
  { const k = p.sock, Q = k ? [yw + 10, k[2], 0] : TC, g = k ? (k[2] * Math.PI) / 180 : 0; c.body({ f: k ? cut(0, foot, box([0, 6, 0], [9, 3.6, 9], 0)) : foot, at: k ? [k[0] + S(g) * 13, -k[1] - Math.cos(g) * 13, 0] : at, turn: Q, mid: [0, 13, 0], r: 11, R: MB, d: -1, th: STUFF.stone, id: 1, tone: k ? (q) => (q.y < 10.4 ? { c: MB[2] } : 0) : undefined }); }
  c.body({ f: join(1.2, chest, neck), at, turn: TC, mid: [0, 1, 0], r: 14, R: MB, th: STUFF.stone, tone: off ? (q) => (q.y < -7 ? { c: MB[2] } : vein(q)) : vein, id: 2 });
  c.body({ f: cloak, at, turn: TC, mid: [0, 4, 0], r: 14.6, R: MB, d: 0, lo: 2, th: STUFF.stone, id: 3, tone: ({ y, z, ny }) => { const q = y * 0.8 + z * 0.66 + 4; return Math.min(Math.abs(q - 2), Math.abs(q - 7), Math.abs(q - 11.4)) < 0.55 ? { c: MB[2] } : foldAt(y, z) === 2 ? -1 : ny < -0.5 ? 1 : 0; } });
  const b = c.body({ f: face, at: ha, turn: HT, mid: [1, -14.5, 0], r: 13, R: MB, th: STUFF.bone, id: 4, tone: (q) => (eyeAt(q) < 1.12 ? (e ? { c: EYE[e > 1 ? 4 : 3] } : -3) : 0), ramps: [EYE] });
  c.body({ f: hair, at: ha, turn: HT, mid: [-1.6, -16, 0], r: 12.5, R: MB, d: 0, th: STUFF.stone, id: 5, tone: curly(CURL) });
  c.body({ f: beard, at: ha, turn: HT, mid: [2.6, -6, 0], r: 8, R: MB, d: -1, th: STUFF.stone, id: 5, tone: (q) => { const X = q.x / HK, Y = (q.y + HO) / HK, Z = q.z / HK; return TASH(X, Y, Z) < 0.35 ? 1 : POINT(X, Y, Z) < 0.3 ? 0 : curly(BC)(q); } });
  c.body({ f: laurel, at: ha, turn: HT, mid: [-1.4, -17, 0], r: 13.5, R: GD, th: STUFF.metal, id: 6, tone: leafy });
  c.body({ f: egg([2, 0.6, 9.8], [2.8, 2.8, 1.8]), at, turn: TC, mid: [2, 0.6, 9.8], r: 3.2, R: GD, th: STUFF.metal, id: 7, tone: ({ x, y }) => (Math.hypot(x - 2.2, y - 0.8) < 1.25 ? { c: EYE[3] } : 0), ramps: [EYE] });
  { const r = hr, flat = r > 70 && r < 110; if (!p.back && yw >= 20 && yw <= 60 && (Math.abs(r) < 26 || flat)) c.dot(b, [8.2 * HK, -7.2 * HK - HO, 0], faceAt(e, flat), 9, [4, 5]); }
  const { box: q } = c.bake({ gap: 3 });
  return { body: q, keep: (q) => EYE.includes(q) && q !== EYE[0] };
}
// rocked on the edge of its foot: a, degrees (+ forward), and it stands where that edge stands
const rock = (a, o = {}) => { const r = (a * Math.PI) / 180, w = 6 * Math.sign(a || 1), h = C0; return { roll: a, x: w - (w * Math.cos(r) - h * S(r)), y: h * Math.cos(r) + Math.abs(w * S(r)), ...o }; };
const PTS = [[6.6, 18, 0], [-6.6, 18, 0], [0, 3, 9.4], [-1.4, -17.4, 8.2], [2.6, -14, 6.4]];
const rolled = (a, o = {}) => { const s = S((a * Math.PI) / 180), c = Math.cos((a * Math.PI) / 180); return { roll: a, y: Math.max(...PTS.map(([x, y, r]) => s * x + c * y + r)), eye: 2, ...o }; };
const TABLE = {
  idle: { loop: true, keys: [[30, {}], [8, { yaw: 31, eye: 1 }], [14, { yaw: 28, eye: 1 }], [8, { yaw: 31, eye: 1 }]] },
  walk: { loop: true, keys: [[4, rock(4, { yaw: 30 })], [4, rock(8, { yaw: 24 })], [4, rock(5, { yaw: 27 })], [4, { yaw: 32 }], [4, rock(-3, { yaw: 40 })], [4, rock(-6, { yaw: 46 })], [4, rock(-3, { yaw: 44 })], [4, { yaw: 38 }]], sfx: { 0: 'step', 4: 'step' }, speed: 0.4 },
  tip: { tell: [1, 'heavy', 16], keys: [[3, rock(-6, { eye: 1 })], [3, rock(-14, { eye: 2 })], [10, rock(-19, { eye: 2 })], [3, rock(8, { eye: 2 })], [3, rock(34, { eye: 2 })]] },
  roll: { loop: true, keys: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [3, rolled(i * 45)]) },
  rise: { keys: [[4, rolled(-48)], [4, rock(-24, { eye: 1 })], [4, rock(10, { eye: 1 })], [6, rock(-4)]] },
  // side to side, each time further, then up and flat down
  stamp: { tell: [4, 'heavy', 18], ev: { 1: 'knock', 3: 'knock', 5: 'knock', 7: 'leap', 9: 'slam' }, dmg: 1, keys: [[5, rock(9, { yaw: 52, eye: 1 })], [5, rock(-9, { yaw: 40, eye: 1 })], [5, rock(15, { yaw: 56, eye: 2 })], [5, rock(-15, { yaw: 36, eye: 2 })], [6, rock(21, { yaw: 58, eye: 2 })], [7, rock(-20, { yaw: 74, cw: 8, eye: 2 })], [4, { eye: 2 }], [12, { eye: 2, roll: -8, y: C0 + 1 }], [10, { eye: 2, roll: 4, y: C0 + 1 }], [5, { eye: 2 }], [4, rock(3, { eye: 1 })], [5, rock(-2, { eye: 1 })], [14, {}]], hit: { 9: [-11, -20, 22, 20] } },
  guard: { sfx: { 0: 'grind' }, keys: [[3, { cw: 0, yaw: 90 }], [3, { cw: 0, yaw: 150 }], [30, { cw: 0, yaw: 208, back: 1, roll: -4, y: C0 + 0.4 }], [4, { cw: 0, yaw: 150 }], [4, { cw: 0, yaw: 80 }]] },
  jolt: { keys: [[3, rock(-14, { cw: 0, yaw: 214, back: 1 })], [4, rock(-7, { cw: 0, yaw: 200, back: 1 })], [4, { cw: 0, yaw: 130 }], [4, { cw: 0, yaw: 60 }]] },
  hurt: { keys: [[3, rock(-13, { eye: 2 })], [5, rock(-7, { eye: 1 })], [4, rock(3)]] },
  jump: { keys: [[4, rock(-4)], [6, { roll: -7, y: C0 + 1 }], [6, { roll: 5, y: C0 + 1 }]] },
  land: { keys: [[4, {}], [6, rock(3)]] },
  death: { sfx: { 5: 'thud' }, keys: [[4, rock(-14, { eye: 2 })], [5, rock(-22, { eye: 1 })], [4, rock(12, { eye: 1 })], [4, rock(40, { eye: 0 })], [4, { roll: 74, x: 13, y: 13 }], [5, { roll: 97, x: 11, y: 11.4, off: [27, -14, 24], sock: [-9, 7, 60], dead: 1 }], [4, { roll: 91, x: 10, y: 12, off: [31, -9.6, 2], sock: [-12, 7, 84], dead: 1 }], [40, { roll: 94, x: 10, y: 11.6, off: [32, -9.2, -14], sock: [-13, 7, 78], dead: 1 }]] },
};
// chips thrown up off the floor: a low run of stone splinters over a line of dust, leaning the way it goes
const wave = (i) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: 's', j: i }), [x, y] = st.P([0, -60]), L = st.frame.img, H = [7, 9, 8, 6]; for (let k = 0; k < 4; k++) { const h = H[(k + i) % 4], a = -8 + k * 4.6; L.poly([[x + a, y + 5], [x + a + 4.4, y + 5], [x + a + 5.2, y + 5 - h]], MB[5]); L.poly([[x + a + 2.6, y + 5], [x + a + 4.4, y + 5], [x + a + 5.2, y + 5 - h]], MB[7]); } L.rect(x - 9, y + 4, 19, 1, MB[3]); L.outline(INK); L.rect(x - 14, y + 5, 28, 6, 0); return { img: L, ox: x, oy: y }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { wave: [0, 1, 2, 3].map(wave) } });
