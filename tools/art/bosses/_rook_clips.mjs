// The Plague Rook's movements, keyed on the figure of _rook.mjs. Skipped by tools/bake_packs.mjs.
// Which frame a blow lands on is read by src/bosses/rookeries.js (KEY there): keep the two together.
import { P, solve } from './_rook.mjs';
import { V } from './_solid.mjs';

// between two poses: every number of the one gone t of the way to the other
const lerpP = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; o[k] = typeof x === 'number' && typeof y === 'number' ? x + (y - x) * t : Array.isArray(x) && Array.isArray(y) ? x.map((q, i) => q + (y[i] - q) * t) : t < 0.5 ? x : y; } return o; };
// where the hook goes on the way from one to the next: the smear follows it
const hookAt = (p) => { const S = solve(p), n = 96 + (p.sl || 0) + 27, q = V.add(V.add(S.g0, S.u, n + 6), S.HK, 17); return [q[0], -q[1], q[2]]; };
const way = (a, b, from = 0, n = 14) => { const Q = Array.from({ length: n + 1 }, (_, i) => hookAt(lerpP(a, b, from + (1 - from) * (i / n)))), z = Q[n][2]; return Q.map(([x, h, zz]) => [x, Math.max(3, h - (zz - z) * 0.2)]); };   // (seen a little from above, so that what comes round before him comes round in a bow)
// the crook as a third leg: his hand at [x, h], its foot on the floor at t (or lift px over it)
const cane = (x, h, t, lift = 0) => { const a = Math.atan2(h - lift, x - t); return { g: [x, h, -26], ca: (-a * 180) / Math.PI, sl: 179 - Math.hypot(h - lift, x - t) }; };

const lower = (p, d) => { const a = (-p.ca * Math.PI) / 180, L = 179 - p.sl; return { ...p, ...cane(p.g[0] - 2, p.g[1] - d, p.g[0] - Math.cos(a) * L, p.g[1] - Math.sin(a) * L), eF: [-0.2, -1, -0.6] }; };   // (the same step, his grip on the crook d lower)
// the two bodies share most of what they do: w turns a pose of the first into one of the second. up, out: his wings
const w = (p, up = -25, out = 0, o = {}) => P({ ...p, wing: 1, jaw: 9, up, out, ...o });

// ---------------------------------------------------------------- standing: a heron's stillness, and then the head goes
const CN = cane(110, 184, 76), I = [P({ ...CN }), P({ ...CN, breath: 1.4, hd: -41, sag: 1, hN: [40, 167, 40] }), P({ ...CN, breath: 2, hip: [-22, 190], hd: -40, hy: -18, hr: -4, hN: [41, 168, 40], cN: 0.45 }), P({ ...CN, breath: 0.8, hd: -47, hy: -30, hr: -8, sag: -1, hN: [40, 166, 40], cN: 0.15 })];
// (the winged one holds the crook lower, his elbow dropped: sky between the arm and the open beak)
const CW = { ...cane(108, 156, 80), eF: [-0.2, -1, -0.6] }, I2 = [w(I[0], -25, 0, CW), w(I[1], -22, 0.03, { jaw: 13, ...CW }), w(I[2], -20, 0.05, { jaw: 16, cr: 0.3, ...CW }), w(I[3], -23, 0.02, { jaw: 10, hr: 10, cr: 0.15, ...CW })];

// Every blow ends on the same two marks (the far stilt at 40), and he stands up from there one stilt at a time: the near one lifted
// in under him, then the far one. None of them is ever dragged. The hook comes up after his hand.
const R0 = P({ hip: [-10, 172], lean: 22, bend: 42, hd: -50, fN: [-42, 17], fF: [40, 0], ...cane(100, 166, 74, 6), hN: [22, 156, 46], sag: 8 }), R1 = P({ hip: [-24, 190], lean: 12, bend: 36, hd: -38, fN: [-34, 0], fF: [28, 14], ...cane(112, 188, 76), hN: [36, 168, 42], sag: -6 });
const rise = [R0, R1], rise2 = [w(lower(R0, 14), -14, 0.12, { jaw: 12, cr: 0.3 }), w(lower(R1, 26), -28, 0.02, { jaw: 8 })];

// ---------------------------------------------------------------- walking: on points, the knee up high and the stilt set down plumb
// One round in eight frames. A stilt on the floor goes straight back STEP px a frame; the other is lifted out behind, its knee
// comes up before him, and it reaches. The hip is highest as he goes over the standing one; the crook is a third leg.
const STEP = 21, FEET = [[42, 0], [42 - STEP, 0], [42 - STEP * 2, 0], [42 - STEP * 3, 0], [-40, 6], [-52, 46], [-14, 78], [32, 48]], RISE = [184, 189, 195, 192, 184, 189, 195, 192], HAND = [112, 110, 108, 108, 108, 110, 114, 116], TIP = [98, 77, 56, 35, 50, 88, 128, 140], TL = [0, 0, 0, 0, 14, 20, 16, 6];
const WALK = FEET.map((f, i) => { const g = FEET[(i + 4) % 8], c = (i + 4) % 8; return P({ hip: [-22, RISE[i]], fN: [f[0] - 14, f[1]], fF: [g[0] - 14, g[1]], lean: 12 + [0, 1, 2, 1][i % 4], bend: 38 + [3, 1, -2, 0][i % 4], twist: [10, 6, 0, -6, -10, -6, 0, 6][i], hd: -44 + [5, -1, -6, -2][i % 4], hy: -10 + [-8, -4, 0, 4, 8, 4, 0, -4][i], ...cane(HAND[c], 186 + [0, 2, 5, 3][i % 4], TIP[c], TL[c]), hN: [27 + [-12, -7, 0, 7, 12, 7, 0, -7][i], 168 + [0, 2, 4, 2][i % 4], 42], sag: [9, 7, 5, 7][i % 4] }); });
const WALKS = WALK.flatMap((p, i) => [p, P(lerpP(p, WALK[(i + 1) % 8], 0.5))]);   // (one more between each two: a planted stilt goes back ten px a frame)

// ---------------------------------------------------------------- the sweep: the hook drawn back low behind him, and round along the floor
const S0 = P({ hip: [-24, 188], twist: -12, lean: 12, g: [96, 170, -10], ca: -52, tN: null, hN: [30, 170, 46], fN: [-46, 12], fF: [14, 0] });
const S1 = P({ hip: [-28, 166], lean: 22, bend: 34, twist: -28, hy: 18, hd: -46, fN: [-66, 0], fF: [14, 0], g: [14, 138, 34], ca: 2, cs: 150, sl: 16, tN: -52, sag: 4 });
const S2 = P({ hip: [-34, 146], lean: 30, bend: 32, twist: -38, hy: 30, hd: -50, fN: [-66, 0], fF: [14, 0], g: [-12, 108, 34], ca: 10, cs: 168, sl: 22, tN: -54, sag: 2 });
const S3 = P({ ...S2, hip: [-38, 142], twist: -44, hy: 36, g: [-18, 104, 32], ca: 9, cs: 172, sag: 0 });
const S4 = P({ hip: [12, 140], lean: 38, bend: 34, twist: 26, hy: -24, hd: -48, fN: [-66, 0], fF: [64, 0], g: [108, 76, 14], ca: 28.5, cs: 14, sl: 30, tN: -54, sag: -26 });
const S5 = P({ hip: [24, 142], lean: 38, bend: 34, twist: 40, hy: -36, hd: -46, fN: [-66, 0], fF: [64, 0], g: [120, 84, -14], ca: 25, cs: -22, sl: 34, tN: -54, sag: -14 });
const S6 = P({ hip: [-2, 172], lean: 22, bend: 36, twist: 20, hd: -44, fN: [-66, 0], fF: [52, 13], g: [92, 150, -26], ca: -34, cs: -26, sl: 10, tN: null, hN: [48, 146, 40], sag: -4 });
const SM = way(S3, S4, 0.3), sweep = [S0, S1, S2, S3, { ...S4, smear: SM }, S5, S6];
// (and the way back, which only the winged one has the arms for: the crook stays out there, the hook turns over on the boards, and
// he hauls it home flat along the roof to his own feet)
const B0 = P({ ...S5, hip: [20, 138], twist: 30, hy: -26, hd: -54, g: [120, 80, -2], ca: 22, cs: -8, ck: 180, sl: 34, sag: 4 }), B0b = P({ ...B0, hip: [14, 144], lean: 30, twist: 20, g: [114, 88, 6], ca: 24, sag: 8 });
const B1 = P({ ...S4, hip: [-18, 150], lean: 18, twist: -22, hy: 14, hd: -56, g: [22, 98, 36], ca: 42, cs: 10, ck: 180, sl: 10, sag: 30 }), B2 = P({ ...B1, hip: [-26, 158], lean: 12, twist: -34, g: [-6, 118, 42], ca: 58, cs: 60, sl: -4, sag: 14 });
const sweep2 = [...sweep.slice(0, 6), B0, B0b, { ...B1, smear: way(B0b, B1, 0), tail: 0.06 }, B2, S6].map((p, i) => w(p, [-20, 0, 10, 14, 24, 10, 18, 24, 34, 8, -14][i], [0, 0.2, 0.3, 0.34, 0.5, 0.36, 0.44, 0.5, 0.6, 0.3, 0.1][i], { jaw: [10, 6, 4, 4, 30, 22, 34, 36, 10, 14, 10][i], cr: [0, 0.3, 0.6, 0.6, 1, 0.8, 1, 1, 1, 0.6, 0.2][i] }));

// ---------------------------------------------------------------- the flock: he gathers his coat about them, and throws it open
const F0 = P({ hip: [-26, 176], lean: 22, bend: 46, hd: -40, wrap: 1, ...cane(72, 168, 58), hN: [24, 172, 40], cN: 0.9, fN: [-34, 0], fF: [14, 0] });
const F1 = P({ hip: [-30, 170], lean: 26, bend: 50, hd: -38, wrap: 1, ...cane(68, 164, 56), hN: [18, 168, 40], cN: 1, fN: [-34, 0], fF: [14, 0] });
const F2 = P({ hip: [-18, 170], lean: -4, bend: 20, hd: -28, hy: -16, fan: 1.5, g: [76, 210, -40], ca: -112, sl: 24, hN: [-76, 216, 52], cN: 0, limp: -0.6, fN: [-34, 0], fF: [40, 0], sag: -8 });
const flock = [F0, F1, F2, P({ ...F2, breath: 2, hip: [-18, 167], hN: [-78, 210, 52], g: [76, 206, -40], fan: 1.3, hd: -32, sag: 4 }), P({ hip: [-22, 194], lean: 6, bend: 30, fan: 0.4, fN: [-34, 0], fF: [28, 14], ...cane(102, 198, 74), hN: [10, 190, 48] })];
const flock2 = [w(F0, -34, 0, { jaw: 0 }), w(F1, -40, 0, { jaw: 0 }), w(F2, 46, 1, { jaw: 34, cr: 1 }), w(flock[3], 38, 0.94, { jaw: 30, cr: 0.9 }), w(flock[4], 6, 0.3, { jaw: 12, cr: 0.3 })];

// ---------------------------------------------------------------- the stride: down on his stilts like a cricket, and over
const L0 = P({ hip: [-26, 150], lean: 26, bend: 42, hd: -52, fN: [-34, 0], fF: [14, 0], ...cane(96, 142, 66), hN: [-30, 146, 50], cN: 0.6 });
const L1 = P({ hip: [-28, 128], lean: 34, bend: 42, hd: -58, fN: [-34, 0], fF: [14, 0], ...cane(94, 122, 64), hN: [-48, 130, 50], cN: 0.8, sag: 2 });
const L2 = P({ hip: [2, 196], lean: 34, bend: 30, hd: -48, fN: [-74, 8], fF: [-30, 34], g: [92, 220, -30], ca: -40, hN: [-34, 176, 52], fan: 0.5, sag: 26 });
const L3 = P({ hip: [-6, 176], lean: 24, bend: 40, hd: -52, fN: [-28, 46], fF: [44, 30], g: [88, 214, -30], ca: -66, hN: [-40, 212, 52], cN: 0.1, fan: 1.25, sag: -26 });
const L4 = P({ hip: [-14, 122], lean: 38, bend: 44, hd: -60, fN: [-60, 0], fF: [40, 0], ...cane(102, 120, 66), hN: [-50, 150, 54], cN: 0.1, fan: 0.6, sag: -20 });
const L5 = P({ hip: [-20, 162], lean: 22, bend: 42, hd: -50, fN: [-60, 0], fF: [40, 0], ...cane(104, 150, 70), hN: [20, 156, 46], sag: 2 });
const leap = [L0, L1, L2, L3], land = [L4, L5], leap2 = [w(L0, -10, 0.1, { jaw: 4 }), w(L1, 26, 0.3, { jaw: 2, cr: 0.4 }), w(L2, 8, 0.8, { jaw: 24, cr: 0.6 }), w(L3, 52, 0.96, { jaw: 20, cr: 0.8 })], land2 = [w(L4, 20, 0.7, { jaw: 30, cr: 1 }), w(L5, -8, 0.2, { jaw: 12, cr: 0.4 })];

// ---------------------------------------------------------------- the peck: his head goes up and back like a heron's over a fish, and then it is in the floor
const K0 = P({ hip: [-34, 178], lean: 2, bend: 26, hd: -30, hy: -4, fN: [-34, 0], fF: [40, 18], ...cane(92, 178, 74), hN: [-20, 142, 50], cN: 0.5 });
const K1 = P({ hip: [-46, 160], lean: -14, bend: 16, hd: 20, hy: 0, nk: 8, fN: [-74, 0], fF: [66, 0], ...cane(70, 164, 74), hN: [-46, 124, 52], cN: 0.7, sag: 4 });
const K2 = P({ ...K1, hip: [-52, 156], lean: -20, hd: 30, nk: 10, sag: 0 });
const K3 = P({ hip: [-2, 102], lean: 60, bend: 40, hd: -30, hy: -4, hr: -14, nk: 28, fN: [-74, 0], fF: [66, 0], kF: [1, 0.1], kc: 128, ...cane(94, 92, 52), hN: [-54, 128, 58], cN: 0.1, sag: -34 });
const K4 = P({ ...K3, hip: [-4, 103], hd: -28, nk: 27, sag: 0, hN: [-30, 98, 58], cN: 0.6, bend: 40, hr: -18 });
const K5 = P({ hip: [-14, 150], lean: 36, bend: 40, hd: -44, nk: 10, fN: [-74, 0], fF: [54, 13], ...cane(98, 142, 62), hN: [0, 146, 50], sag: 6 });
const K4b = P({ ...K4, hip: [-12, 110], lean: 54, bend: 44, nk: 28, hd: -20, sag: 6, hN: [-36, 104, 58] });
const peck = [K0, K1, K2, K3, K4, K4b, K5], peck2 = [w(K0, -18, 0.1, { jaw: 6, cr: 0.3 }), w(K1, 10, 0.3, { jaw: 18, cr: 1 }), w(K2, 16, 0.36, { jaw: 24, cr: 1 }), w(K3, 58, 0.9, { jaw: 2, cr: 0 }), w(K4, 40, 0.7, { jaw: 0, cr: 0.1 }), w(K4b, 58, 0.86, { jaw: 0, cr: 0.7 }), w(K5, 4, 0.24, { jaw: 14, cr: 0.4 })];

// ---------------------------------------------------------------- the heron: one stilt drawn up, everything folded in; and the stamp it ends with
const H0 = P({ hip: [-18, 192], lean: 12, bend: 42, hd: -34, fF: [14, 0], fN: [-22, 14], g: [80, 172, 4], ca: -46, sl: 30, tN: -40, eN: [-0.8, -0.8, 0.6], cN: 1, wrap: 0.5 });
const H1 = P({ hip: [-16, 196], lean: 10, bend: 42, hd: -34, hy: -4, hr: -6, fF: [-96, 82], fN: [-10, 0], g: [62, 166, 40], ca: -9, cs: -14, sl: 52, tN: -58, eN: [-0.8, -0.8, 0.6], cN: 1, wrap: 1 });
const H2 = P({ ...H1, hip: [-16, 194], breath: 1.6, hd: -31, g: [62, 163, 40], ca: -6, fF: [-94, 79] });
const H3 = P({ hip: [-14, 200], lean: 2, bend: 34, hd: -36, fF: [88, 74], kF: [1, 0.9], fN: [-10, 0], g: [58, 190, 40], ca: -24, cs: -14, sl: 52, tN: -58, eN: [-0.8, -0.8, 0.6], cN: 1, wrap: 0.2, sag: 6 });
const H4 = P({ hip: [-8, 158], lean: 30, bend: 42, hd: -50, fF: [40, 0], fN: [-10, 0], g: [70, 116, 40], ca: -2, cs: -14, sl: 52, tN: -58, eN: [-0.8, -0.8, 0.6], cN: 1, fan: 0.5, sag: -22 });
const heron = [H0, H1, H2, H3, H4], heron2 = [w(H0, -30, 0, { jaw: 4 }), w(H1, -42, 0, { jaw: 0 }), w(H2, -40, 0, { jaw: 2 }), w(H3, 26, 0.4, { jaw: 20, cr: 0.8 }), w(H4, 40, 0.8, { jaw: 30, cr: 1 })];

// ---------------------------------------------------------------- down: his one stilt struck out from under him
const D0 = P({ hip: [-22, 170], lean: -8, bend: 30, hd: -10, hr: -14, fF: [-50, 96], fN: [36, 12], kN: [0.4, 1], g: [80, 206, -30], ca: -58, hN: [-58, 214, 56], cN: 0, limp: -0.4, fan: 0.6, sag: 14 });
const D1 = P({ hip: [-14, 112], lean: 40, bend: 34, hd: -40, fN: [-150, 60], fF: [-120, 4], kd: [0.6, -0.6], g: [98, 90, -34], ca: -24, sl: -30, hN: [70, 96, 50], cN: 0, limp: -0.2, fan: 0.7, sag: 30 });
const D2 = P({ hip: [-40, 58], lean: 46, bend: 40, hd: -34, nk: 6, fN: [-228, 5], fF: [-204, 4], kd: [0.2, -1], g: [80, 7, -36], ca: -3, sl: -84, ck: 90, flat: 1, hN: [48, 8, 46], cN: 0.1, limp: 0, fan: 0.5, sag: -20 });
const D3 = P({ ...D2, hip: [-40, 62], hd: -44, hr: 6, hy: -20, nk: 4, fan: 0.1, sag: 0 });
const D4 = P({ ...D3, hd: -52, hr: -6, hy: 4, breath: 2, hip: [-40, 65] });
const D5 = P({ hip: [-34, 120], lean: 38, bend: 40, hd: -48, fN: [-96, 12], fF: [40, 0], ...cane(98, 112, 54), hN: [30, 84, 50], cN: 0.2, sag: 6 });
const down = [D0, D1, D2, D3, D4, D5], down2 = [w(D0, 60, 0.9, { jaw: 34, cr: 1 }), w(D1, 70, 0.9, { jaw: 34, cr: 0.8 }), w(D2, 30, 0.6, { jaw: 20, cr: 0.3 }), w(D3, 4, 0.36, { jaw: 12, cr: 0.1 }), w(D4, -2, 0.34, { jaw: 18, cr: 0.2 }), w(D5, 20, 0.5, { jaw: 24, cr: 0.6 })];

// ---------------------------------------------------------------- half his life: he shrinks into the coat, tears it off him, and there they are
const T0 = P({ hip: [-26, 170], lean: 26, bend: 48, hd: -30, wrap: 1, ...cane(76, 158, 60), hN: [20, 180, 40], cN: 1, fN: [-34, 0], fF: [14, 0] }), T1 = P({ ...T0, hip: [-30, 160], lean: 30, bend: 52, hd: -20, hN: [14, 172, 40], ...cane(74, 148, 60), sag: 3 });
const T2 = P({ hip: [-14, 158], lean: 4, bend: 24, hd: -34, g: [90, 178, -34], ca: -100, hN: [-64, 198, 56], cN: 1, fan: 1, sag: 20, fN: [-34, 0], fF: [40, 0] });
const T3 = P({ hip: [-18, 142], lean: 8, bend: 20, hd: -26, hy: -14, ...cane(96, 158, 74), hN: [-58, 132, 58], cN: 0, limp: -0.2, fN: [-34, 0], fF: [40, 0] });
const tear = [T0, T1, T2, w(T3, 22, 1, { jaw: 38, cr: 1 }), w({ ...T3, breath: 2, hd: -22, hr: 6, hip: [-18, 146] }, 14, 1, { jaw: 34, cr: 1 }), w({ ...T3, hip: [-18, 152], hd: -30, hr: -4 }, 6, 0.96, { jaw: 40, cr: 0.9 }), w(flock[4], 0, 0.3, { jaw: 12, cr: 0.3 })];

// ---------------------------------------------------------------- the low pass: up go the wings, and he comes the length of the roof lying on the air
const G0 = P({ hip: [-40, 150], lean: 44, bend: 30, hd: -66, nk: 6, fN: [-66, 12], fF: [14, 0], g: [66, 110, -30], ca: -6, sl: 0, hN: [-30, 112, 52], cN: 0.6 });
const G1 = P({ hip: [-66, 116], lean: 78, bend: 10, hd: -84, nk: 16, fN: [-104, 0], fF: [14, 0], g: [28, 77, -30], ca: 1, sl: -60, hN: [-8, 78, 48], cN: 0.5, sag: 6 });
const GL = { hip: [-34, 110], lean: 78, bend: 12, hd: -80, nk: 14, fN: [-224, 96], fF: [-212, 116], kd: [0.3, -1], g: [8, 86, -30], ca: 4, sl: -84, hN: [8, 76, 46], cN: 0.2, limp: 0, sag: 40 };
const FLAT = (k) => [0.12 + k, 0.02 + k, -0.06 + k, -0.16 + k, -0.5 + k * 0.6];
const glide = [w(G0, 10, 0.5, { jaw: 6, cr: 0.3, wa: [0.5, 0.6, 0.3, 0.1, -0.5] }), w(G1, 0, 1, { jaw: 4, cr: 0, wa: FLAT(0) }), w(P(GL), 60, 1, { jaw: 24, cr: 0.2 }), w(P({ ...GL, hip: [-34, 113] }), 20, 1, { jaw: 20, cr: 0.1 }), w(P({ ...GL, hip: [-34, 116], hd: -78 }), -26, 0.94, { jaw: 24, cr: 0.2 }), w(P({ ...GL, hip: [-34, 112] }), 16, 0.98, { jaw: 28, cr: 0.3 })];

// ---------------------------------------------------------------- his end: a stilt cracks, he goes over backward like a felled tree, and lies as he fell
const X0 = P({ hip: [-24, 176], lean: 2, bend: 30, hd: -6, hr: 10, fN: [-34, 0], fF: [14, 0], ...cane(102, 188, 76), hN: [0, 210, 54], cN: 0 });
const X1 = P({ hip: [-40, 180], lean: -26, bend: 18, hd: 6, hr: 14, fN: [-34, 0], fF: [40, 34], crook: 0, hF: [44, 246, -36], cF: 0, hN: [-90, 236, 54], cN: 0, limp: -0.5, sag: -10 });
const X2 = P({ hip: [-64, 124], lean: -62, bend: 4, hd: 14, hr: 8, fN: [42, 10], fF: [70, 86], kd: [0.6, 0.8], crook: 0, hF: [-30, 226, -40], cF: 0, hN: [-150, 168, 50], cN: 0, limp: -0.4, sag: -34, dark: 0 });
const X3 = P({ hip: [-50, 26], lean: -92, bend: 0, hd: 22, hr: 0, fN: [112, 60], fF: [132, 96], kd: [0.8, 1], crook: 0, hF: [-178, 40, -40], hN: [-134, 34, 50], cN: 0, cF: 0, limp: 0.1, sag: 0 });
const X4 = P({ hip: [-50, 22], lean: -88, bend: -4, hd: 6, hr: -8, fN: [150, 5], fF: [156, 8], kd: [0.3, 1], crook: 0, hF: [-178, 10, -40], hN: [-118, 10, 54], cN: 0.2, cF: 0.2, limp: 0.3, dark: 1 });
const death = [w(X0, 30, 0.6, { jaw: 34, cr: 1 }), w(X1, 60, 0.9, { jaw: 38, cr: 1 }), w(X2, 74, 1, { jaw: 34, cr: 0.8 }), w(X3, 14, 0.7, { jaw: 24, cr: 0.4, wz: 30, wa: [0.3, 1.9, 0.5, 0.45, -0.5] }), w(X4, 2, 0.8, { jaw: 16, cr: 0.1, wz: 30, wa: [0.16, 2.4, 0.3, 0.2, -0.24] }), w({ ...X4, hd: 0, hr: -12 }, -4, 0.78, { jaw: 10, cr: 0, wz: 30, wa: [0.1, 2.5, 0.2, 0.12, -0.2] })];

export { hookAt };
export const CLIPS = {
  idle: { d: [16, 14, 18, 26], p: I, loop: 1 }, walk: { d: Array(16).fill(5), p: WALKS, loop: 1 }, sweep: { d: [8, 10, 12, 14, 5, 7, 14], p: sweep }, flock: { d: [12, 16, 10, 16, 14], p: flock },
  leap: { d: [10, 16, 12, 60], p: leap }, land: { d: [9, 14], p: land }, peck: { d: [9, 12, 16, 7, 20, 20, 12], p: peck }, heron: { d: [9, 24, 24, 22, 14], p: heron }, down: { d: [9, 9, 16, 22, 22, 14], p: down }, tear: { d: [14, 22, 7, 10, 20, 16, 14], p: tear }, rise: { d: [6, 6], p: rise },
};
export const CLIPS2 = {
  idle: { d: [12, 12, 14, 18], p: I2, loop: 1 }, walk: { d: Array(16).fill(4), p: WALKS.map((p, i) => w(lower(p, 26), -25 + [0, 2, 4, 6, 8, 6, 4, 2][i % 8], [0, 0.015, 0.03, 0.045, 0.06, 0.045, 0.03, 0.015][i % 8], { jaw: 10 + [0, 1, 3, 5, 6, 7, 6, 3][i % 8] })), loop: 1 }, sweep: { d: [8, 10, 12, 14, 5, 7, 10, 12, 5, 7, 14], p: sweep2 }, flock: { d: [12, 16, 10, 16, 14], p: flock2 },
  leap: { d: [10, 16, 12, 60], p: leap2 }, land: { d: [9, 14], p: land2 }, peck: { d: [9, 12, 16, 7, 20, 20, 12], p: peck2 }, heron: { d: [9, 24, 24, 22, 14], p: heron2 }, down: { d: [9, 9, 16, 22, 22, 14], p: down2 }, glide: { d: [14, 24, 6, 6, 8, 6], p: glide }, rise: { d: [6, 6], p: rise2 }, death: { d: [16, 14, 9, 9, 18, 30], p: death },
};
