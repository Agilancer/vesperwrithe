// The Mourner (kind `mourner`). The widow who would not leave the grave. She has stood bowed over it so long that her
// neck has grown: it goes up out of the collar bare, a hand's length too far, and has broken over in three places, and her
// head hangs from the end of it, white, the eyes wept out of it and the black of them run down to the jaw. The mourning
// veil has slid back off the face and hangs from the wreath straight down to her wrists. Her hands are folded, very long,
// worn to the bone and black with earth: she has been trying to dig him up.
// She is one upright line where the Gravewalker is all bend. Faces right, soles on y = 0. Pose words as in
// tools/art/zombie.mjs, with these of her own: `neck` (how far the crook is bent, 1 as she stands) or `nk` (the five
// lengths of it by rig angle), `veil` (a list: how far its folds fall), `pool` (her gown spread on the ground).
import { ikp, add, sub, dir, at, mix, dim, clamp, lerp, R, PAL } from '../_kit.mjs';
import { Z, INK, EARTH, BONE, EYE, GLOW, curve, girth, hide, nodeAt, off, meat, hang, runOn, mk, finish, wound, stampHand, blow, clods, lip, joints, BLOOD, turned, inEll, inCap, guts, pickR } from './_dead.mjs';

export const K = { w: 6, h: 58 };
export const FLESH = Z.fleshB;
export const VEIL = [Z.hose[0], Z.hose[1], Z.hose[2], Z.hose[3], Z.shroud[3]];   // black crape, thin
const FL = FLESH, V = VEIL, ROSE = [Z.rot[0], Z.rot[1], Z.rot[2], PAL.FOES_DEAD.skinR[3]], G = [Z.shroud[0], Z.shroud[1], Z.shroud[2], Z.shroud[3]];
export const D = { SP: [5.5, 5.5, 5], NK: [4.5, 4, 6, 6, 5], UA: 13, FA: 13, TH: 15, SH: 14, ANK: 5 };
// where the neck goes when it hangs: up, a kink back, and over in three breaks
const CROOK = [4, -20, 44, 84, 128];
const LEG = {
  1: FL[0], 2: FL[1], 3: FL[2], 4: FL[3], 5: FL[4], a: V[0], b: V[1], c: V[2], d: V[3], e: V[4], g: G[0], G: G[1], h: G[2], H: G[3],
  k: INK, q: ROSE[0], r: ROSE[1], x: ROSE[2], X: ROSE[3], w: PAL.ENV.grass[1], W: PAL.ENV.grass[2], o: EYE, O: GLOW, t: BONE[1], T: BONE[2], S: BONE[3], A: EARTH[0], B: EARTH[1], C: EARTH[2], D: EARTH[3], E: EARTH[4],
};
const FAR = { ...LEG, 1: FL[0], 2: FL[0], 3: FL[1], 4: FL[2], 5: FL[3], S: BONE[2], T: BONE[1], D: EARTH[2], C: EARTH[1], B: EARTH[0] };
// her face and her neck are bone, which no area's tint touches (src/enemies.js tintedZombies): she is a white face in the dark of every one of them
const FACE = { ...LEG, 1: BONE[0], 2: BONE[1], 3: BONE[2], 4: BONE[3], 5: BONE[3] };
// hands thrown up against the night: the fingers in the light tones
const HIGH = { ...LEG, 2: FL[2], 3: FL[3], 4: FL[4], 5: FL[4], T: BONE[3] }, HIGHF = { ...LEG, 2: FL[1], 3: FL[2], 4: FL[3], 5: FL[3], S: BONE[2], T: BONE[2] };
const both = (o) => ({ near: mk(o, LEG), far: mk(o, FAR) });

// ---------------------------------------------------------------- the face and the veil off it. at: where the neck comes into it
const HEAD = {
  // bowed: the crown leads, the face hangs toward the ground
  bow: mk({ at: [3, 7], veil: [0, 5], px: `
    ....E.cbbc......
    ..D.bccbbbcE....
    .xXCbbcccbDxX...
    xXxrDCbbDCxXxr..
    rxrbEDCDCErxrw..
    .bbcbqCDw45r....
    .bccbaw345554...
    bcdbaa23455554..
    bcdba223333kk5..
    bcdca12kkkkkk4..
    bccdb12kkOokk5..
    bccdba23qkk4554.
    bbcdba124k43kk4.
    bbcdba123k3333..
    .bccba.12k2kkk..
    .bcbcba1q23kk...
    .bcbcba1q23k3...
    .bccbca.12334...
    .bcbcba..223....
    .bcbcba.........` }, FACE),
  // the jaw let down
  jaw: mk({ at: [3, 7], veil: [0, 5], px: `
    ....E.cbbc......
    ..D.bccbbbcE....
    .xXCbbcccbDxX...
    xXxrDCbbDCxXxr..
    rxrbEDCDCErxrw..
    .bbcbqCDw45r....
    .bccbaw345554...
    bcdbaa23455554..
    bcdba223333kk5..
    bcdca12kkkkkk4..
    bccdb12kkOokk5..
    bccdba23qkk4554.
    bbcdba124k43kk4.
    bbcdba123k3333..
    .bccba.12k3kkk..
    .bcbcba1q2kkkk..
    .bcbcba1q2kkk...
    .bccbca1q23kk...
    .bcbcba.12334...
    .bcbcba..223....` }, FACE),
  // the one wrong movement: the head comes up and round. Both pits, one alight; the mouth open to the collar
  snap: mk({ at: [2, 9], veil: [0, 15], px: `
    ....E.dccb.D....
    ..D.bcddccbE....
    .xX.bccdcbbCDE..
    xXxxDbccbbCDrX..
    rxXrCDCbbCDCxxr.
    qrrwbCDCDCDCwqb.
    .bcba344554abcb.
    .bcba34555542cb.
    .bcb223334432bb.
    .bcb2kkk3kkkk2b.
    .bcb2kOok2kkk3b.
    .bcb23kk4kkk3bb.
    .bcb23q4k44q3bb.
    .bcba2q3kk3q2cb.
    .bcba2q22232qcb.
    .bcba1q3kkk3bcb.
    .bcba12kkkkk2cb.
    .bcba12kkkkk2cb.
    .bcba.1kkkkkacb.
    .bcbaa12kkk2acb.
    .bcbaaa12232acb.
    .bbcbaaa222abcb.
    .bbcbaaaaaaabcb.` }, FACE),
  // thrust at you, the jaw as far down as it goes
  maw: mk({ at: [3, 8], px: `
    ...E.cbbc.......
    .D.bccbbbcE.....
    xXCbbcccbDxX....
    XxrDCbbDCxXxr...
    xrbEDCDCErxrw...
    .bcbqCDw455r....
    bccbaw3455554...
    bcdba2344555554.
    bcdba22333kk54..
    bccda12kkkkkk5..
    bccdb12kkOokkk..
    bbcda123kkk4554.
    .bcda124k43kk44.
    .bcdb123k3333...
    .bccba12k3kkkk..
    .bcbcb1q2kkkkk..
    .bcbcb1q2kkkkk..
    .bccbc1q2kkkkk..
    .bcbcb.1q2kkkk..
    .bcbcb.1q23kk...
    .bccbc..12345...
    .bcbcb...2234...
    .bcbcb..........` }, FACE),
  // thrown back, keening at the sky; the veil falls straight from the crown
  back: mk({ at: [5, 12], px: `
    .......2345.....
    .....q2k2334....
    ...xr12koOk345..
    ..xXr123kkk4k5..
    .DrxCb123k43kk..
    ..XrCDa12234kkk.
    .rxDCbaa123kkkk3
    E.rwbDCa123kkkk4
    .D.bccba1233kk44
    ...bcdba.122344.
    ...bcdba...123..
    ...bccdba.......
    ...bbcdba.......
    ...bccdba.......` }, FACE),
  // the veil drawn right over: the cloth goes into the eyes and into the mouth, and one light is behind it
  shut: mk({ at: [3, 7], px: `
    ....E.cddc......
    ..D.bccddccE....
    .xXCbccddcDxX...
    xXxrDCbccDCxXxr.
    rxrbEDCDCErxrw..
    .bbcbqCDwcdr....
    .bccdcbccddcb...
    bbcddcbcddedc...
    bccdcbbbaabcdc..
    bcddcbaaaaaacc..
    bcddcbaarOaabd..
    bccdcbbaaaabcdd.
    bbcddcbbabcccdc.
    bbcddccbbbcccc..
    bcccdccbaaabcc..
    bccdcdcbaaaacc..
    bccdcdcbbaabcc..
    bcdcdcdcbbbccb..
    bcdcdcdccbcccb..` }, FACE),
  // on the ground, on its side, the light gone out
  down: mk({ at: [2, 6], px: `
    ....cbbc........
    ..bccbDxX.......
    .bbccDCXxrE.....
    .bccdcErxr345...
    bbccddcbD2k2344.
    bccbccddcb2kkk44
    bccdbccdcb2k43kk
    bbccdbccdcb233k.` }, FACE),
};
const HAND = {
  // thrown straight up
  high: ((o) => ({ near: mk(o, HIGH), far: mk(o, HIGHF) }))({ at: [4, 10], px: `
    ...S...S..
    .S.T...T..
    .T.5..5..S
    .5.4..4.5T
    .4.45.4.4.
    ..4.4.445.
    ..444345..
    ...34445..
    ...23445..
    ...2344...
    ....234...` }),
  // held up and hooked over, the nails down
  hook: ((o) => ({ near: mk(o, HIGH), far: mk(o, HIGHF) }))({ at: [3, 9], px: `
    ...4555.....
    ..345.555...
    .3445...55..
    .344.55..5S.
    .3444..5..S.
    .23445.5S.S.
    .2344.5.S...
    ..2344.S....
    ..2344.S....
    ...234......` }),
  // folded, the fingers run down past each other, worn to the bone at the ends
  fold: both({ at: [3, 0], px: `
    ..2344...
    .123455..
    .1234455.
    .1B34344.
    1B23B3C45
    .B3C4B3.4
    .C3.3C4.3
    .3C.3.3.C
    .T.C3.C.T
    .T.T.C..T
    .t.T.T..t
    ...t.T...
    .....t...` }),
  down: both({ at: [2, 0], px: `
    .234....
    .2345...
    123445..
    12.3.45.
    2..3..45
    3..4...5
    3...4..T
    T...4..T
    S...T.S.
    ....S...` }),
  // reaching: the fingers go out and hook over
  fwd: both({ at: [0, 3], px: `
    ...34455....
    .234433.55..
    2344455..4T.
    233444.55.S.
    1234433..5..
    .1233.45..T.
    ..12...4..S.
    .......4T...
    ........S...` }),
  up: both({ at: [4, 10], px: `
    ...S...S..
    .S.T...T..
    .T.5..5..S
    .4.4..4.5T
    .4.45.4.4.
    ..4.4.445.
    ..444345..
    ...34445..
    ...23445..
    ...2344...
    ....234...` }),
  plant: both({ at: [2, 0], px: `
    .234.....
    .234455..
    2334.4455
    T.S.S..TS` }),
};

const TORSO = girth([[0, 4.4, 4.2], [4, 3.2, 2.8], [10, 4.6, 3.8], [13.5, 4.8, 3.4], [16.5, 2.8, 2.6]]);
const THROAT = girth([[0, 3.7, 3.5], [7, 3.3, 3], [13, 2.6, 2.3], [21, 2.2, 1.9], [32, 2, 1.9]]);
// where in each head the neck goes in, from its `at`: the nape, under the veil's edge and behind the jaw; and the way it is going there
const NAPE = { bow: [1, 6, 30], jaw: [1, 6, 30], maw: [0, 5, 44], snap: [1, 5, 50], back: [-2, -3, 52], shut: [1, 6, 30], down: [0, 0, 84] };
// one long bend from the collar to the nape: always the same length of it, however near the head is
const necked = (a, da, b, db, L) => {
  const u = dir(da), w = dir(db), d = Math.hypot(b[0] - a[0], b[1] - a[1]), path = (h) => { const c = add(a, u, h), e = add(b, w, -h * 0.72), q = []; for (let i = 0; i <= 72; i++) { const t = i / 72, m = 1 - t; q.push([0, 1].map((k) => m * m * m * a[k] + 3 * m * m * t * c[k] + 3 * m * t * t * e[k] + t * t * t * b[k])); } return q; };
  const ln = (q) => q.reduce((n, o, i) => n + (i ? Math.hypot(o[0] - q[i - 1][0], o[1] - q[i - 1][1]) : 0), 0); let lo = 1, hi = 40; if (L > d + 0.5) for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (ln(path(m)) < L) lo = m; else hi = m; } else lo = d / 3;
  const q = path(lo); let r = 0; return q.map((o, i) => { const g = sub(q[Math.min(72, i + 1)], q[Math.max(0, i - 1)]), l = Math.hypot(g[0], g[1]) || 1; if (i) r += Math.hypot(o[0] - q[i - 1][0], o[1] - q[i - 1][1]); return { p: o, t: [g[0] / l, g[1] / l], n: [-g[1] / l, g[0] / l], u: r }; });
};
export const IDLE = { hip: [-3, 30], lean: -8, curl: 14, neck: 1, head: 'bow', an: null, af: null, anT: [8, 19], afT: [12, 20], hn: 'fold', hf: 'fold', fn: [2, 0, 0], ff: [-3, 0, 0], sway: 0, trail: 0, hx: 0, hy: 0 };

// o: noHead, noNear, lower (the gown standing empty), pierced
export function paint(st, f, pose, o = {}) {
  const p = { ...IDLE, ...pose }, P = st.P, sw = p.sway; if (pose.an) p.anT = null; if (pose.af) p.afT = null;
  for (const [t, h] of [['an', 'hn'], ['af', 'hf']]) if (!(h in pose) && (pose[t] || pose[t + 'T'])) p[h] = null;   // a hand that has let go shows the way it points
  const back = D.SP.map((l, i) => [l, 180 - p.lean - (p.curl * (i + 1)) / 3]);
  const C = curve(P([p.hip[0], -p.hip[1]]), back), nb = C[C.length - 1];
  // where the head hangs, and the neck to it: up out of the collar, over in one long bend, and down to the nape
  const ang = D.NK.map((l, i) => (p.nk ? p.nk[i] : 182 - p.neck * CROOK[i])), ne = nodeAt(curve(nb.p, D.NK.flatMap((l, i) => [[l / 2, ang[i]], [l / 2, ang[i]]])), 99), np = NAPE[p.head];
  const N = o.noHead ? curve(nb.p, D.NK.map((l, i) => [l * 1.2, ang[i]])) : necked(nb.p, p.nk ? ang[0] : 188, add(ne.p, [np[0] + p.hx, np[1] + p.hy]), p.nk ? lerp(np[2], ang[4], 0.5) : np[2], p.nk ? 29 : 32), nz = N[N.length - 1];
  const sh = nodeAt(C, 14), shN = off(sh, -0.6), shF = off(sh, 1.6);
  const arm = (s, a, T, b = 1) => { if (T) { const q = ikp(s, P([T[0], -T[1]]), D.UA, D.FA, b); return { sh: s, el: q.mid, wr: q.end }; } const el = add(s, dir(a[0]), D.UA); return { sh: s, el, wr: add(el, dir(a[0] + a[1]), D.FA) }; };
  const aN = arm(shN, p.an, p.anT, p.anB), aF = arm(shF, p.af, p.afT, p.afB);
  const drawArm = (g, far) => (L) => {
    const sk = far ? dim(FL, 1) : FL, gw = far ? dim(G, 1) : G;
    meat(L, g.el, g.wr, [[0, 1.6, 1.5], [0.3, 1.9, 1.5], [1, 1.1, 1.1]], sk, { bias: far ? 0 : -0.2 });
    stampHand(L, HAND, p[far ? 'hf' : 'hn'], g.el, g.wr, far);
    // the sleeve: full at the shoulder, its cuff torn open at the elbow and hanging
    hang(L, at(g.el, 0.5, 0), 5, 9, gw, { sway: sw, seed: far ? 2 : 4, base: 1, rag: 4 });
    meat(L, g.sh, g.el, [[0, 3, 2.8], [0.25, 3.8, 3.4], [0.6, 2.6, 2.4], [1, 2.4, 2.2]], gw, { cap0: 2.4, cap1: 1.6, bias: -0.17, mark: ({ px, t, lit, s }) => (Math.abs(t + 0.8 - s) < 0.6 && s > 0.12 ? gw[Math.max(0, Math.floor(lit * 3.99) - 1)] : px < 0 ? gw[Math.max(0, Math.floor(lit * 3.99) - 1)] : 0) });
  };
  const hq = add(ne.p, [p.hx, p.hy]), g = joints(st, { neck: o.noHead ? nz.p : ne.p, up: o.noHead ? nz.t : ne.t, sh: shN, hip: C[0].p, chest: off(nodeAt(C, 10), 1) });
  // the neck is a step darker than the face in all its tones, the moon's edge on it too, so that the face leads: `bare` is where it shows
  const bare = new Set(), over = (draw) => (L) => { draw(L); for (const i of bare) if (L.d[i] >>> 24) bare.delete(i); };
  const end = (smear) => { const r = finish(st, { body: [-K.w, -K.h, K.w * 2, K.h], keep: (c) => c === EYE || c === GLOW, g, smear }), d = r.F.img.d; for (const i of bare) { const k = BONE.indexOf(d[i]); if (k > 0) d[i] = BONE[k - 1]; } return r; };

  // ---- her weeds: a narrow bodice, a skirt that falls straight and lies out behind her on the ground, caked at the hem
  const hipP = P([p.hip[0], -p.hip[1]]), hem = P([p.hip[0] - 1 - sw * 0.6 - p.trail, 0]);
  const skirt = (L) => {
    const y0 = R(hipP[1]) - 2, y1 = R(hem[1]) - 1, H = Math.max(1, y1 - y0), kn = p.kn || 0;
    for (let y = y0; y <= y1; y++) { const v = (y - y0) / H, bump = kn * (v < 0.5 ? Math.exp(-(((v - 0.5) / 0.2) ** 2)) : 1 - 0.7 * ((v - 0.5) / 0.5)), cx = lerp(hipP[0], hem[0], v * v), bk = 4.4 + 3.6 * v ** 0.7 + 5 * v ** 6, fr = 4.2 + 2.6 * v + 1.2 * v ** 4 + bump, xa = R(cx - bk), xb = R(cx + fr), W = xb - xa;
      const at0 = cx - bk, w0 = bk + fr - bump, cut = [0, R(at0 + w0 * (0.33 + 0.05 * v)) - xa, R(at0 + w0 * (0.5 + 0.03 * v)) - xa, W + 9];
      for (let x = xa; x < xb; x++) { const m = x - xa, n = m >= cut[2] ? 2 : m >= cut[1] ? 1 : 0, d = m - cut[n], w = Math.min(W, cut[n + 1]) - cut[n]; let c = d < 1 && n ? 0 : d < w * (n === 1 ? 0.3 : 0.46) ? 1 : 2;
        if (n === 2 && v > 0.55 && d === R(w * 0.62)) c = 1;   // a crease that comes in low down the front one
        if (n === 0 && m < 2) c = m ? 1 : 0; if (v < 0.09 && m < W * 0.4) c = 0; if (x === xb - 1) c = v > 0.12 ? 3 : 2; else if (x === xb - 2) c = Math.max(c, 2); if (kn > 1.5 && v > 0.36 && v < 0.62 && x > xb - 5) c = 3 - (x === xb - 5 ? 1 : 0); if (kn > 1.5 && v >= 0.62 && v < 0.8 && x > xb - 5 && x < xb - 1) c = 1;
        // the earth on it is a crust, not a fold: a broken edge, dull, with clods standing in it
        const j = y1 - y, i = m, e = j < 5 + [0, 2, 3, 1, 0, 4, 2, 1][(i >> 1) % 8], clod = ((i * 5 + j * 3) % 11) < 2 && j > 0 && j < 6;
        L.px(x, y, e ? EARTH[clod ? 3 : j < 2 || c === 0 ? 1 : 2] : G[c]); } }
  };
  // her sash, tied low and sagging at the front; the skirt's folds begin above it, no two at one height
  const sash = (L) => { const x0 = R(hipP[0] - 4), x1 = R(hipP[0] + 4.4), y0 = R(hipP[1]) - 4, W = x1 - x0; for (const [u, h] of [[0.3, 3], [0.55, 6], [0.8, 4]]) { const x = x0 + R(W * u); for (let j = 1; j <= h; j++) if (L.a ? L.a(x, y0 - j) : 1) L.px(x - (j > 3 ? 1 : 0), y0 - j, G[0]); }
    for (let x = x0; x <= x1; x++) { const k = (x - x0) / W, y = y0 + R(2.4 * k * k * (3 - 2 * k)); L.px(x, y, V[k > 0.5 ? 3 : 2]); L.px(x, y + 1, V[k > 0.72 ? 3 : k > 0.2 ? 2 : 1]); L.px(x, y + 2, V[k > 0.45 ? 1 : 0]); if (k < 0.42) L.px(x, y + 3, INK); } };
  // the gown down on the ground round a body that has gone out from under it
  const pool = ([x0, x1, h]) => (L) => { const a = P([x0, 0]), b = P([x1, 0]), W = b[0] - a[0]; for (let i = 0; i <= W; i++) { const k = (i / W) * 2 - 1, top = h * Math.sqrt(Math.max(0, 1 - k * k)) ** 1.2 + [0, 0.8, 0.2, 1.2, 0.4][(i >> 1) % 5]; for (let j = 0; j < top; j++) { const q = ((i + (j >> 1)) % 7), c = q < 1 ? 0 : q < 3 ? 1 : q < 5 ? 2 : 1; L.px(R(a[0] + i), R(a[1]) - 1 - j, j < 2 && (i >> 1) % 3 ? EARTH[(i >> 2) % 2 ? 2 : 1] : G[clamp(c + (j > top - 1.5 ? 1 : 0), 0, 3)]); } } };
  const shoes = (L) => { for (const [ft, far] of [[p.ff, 1], [p.fn, 0]]) { if (ft[1] <= 0) continue; const a = P([ft[0], -ft[1]]); L.rect(R(a[0]) - 1, R(a[1]) - 3, 5, 3, far ? FL[1] : FL[2]); L.rect(R(a[0]) + 1, R(a[1]) - 2, 5, 2, far ? FL[1] : FL[3]); } };
  const bodice = (L) => hide(L, C, TORSO, ({ u, v, lit }) => (o.lower && u > 4 ? 0 : G[clamp(Math.floor((lit - 0.2) * 3.99) - (((u + v * 1.5) % 5) < 1 ? 1 : 0), 0, 3)]));
  if (o.lower) {   // the gown stands without her
    st.part(shoes); if (p.hip[1] > 9) st.part(skirt, { sep: INK });
    st.part((L) => { bodice(L); const c = nodeAt(C, 4); wound(L, add(c.p, c.t, 0.6), c.t, 3.4); }, { sep: INK });
    if (p.pool) st.part(pool(p.pool), { sep: G[0] });
    return end();
  }
  const raised = p.hn === 'high' && !o.noNear;
  if (p.toe === undefined) st.part(shoes);
  st.part(drawArm(aF, true));
  if (p.hip[1] > (p.pool ? 7 : 1)) st.part(skirt, { sep: INK });
  if (p.pool) st.part(pool(p.pool), { sep: INK });
  if (p.toe >= 3.5) st.part((L) => { const n = Math.min(6, R(p.toe)), x = R(hem[0] + 8 + (p.kn || 0) * 0.3) - 1, y = R(hem[1]) - 2; for (let i = 0; i < n; i++) { if (i < n - 1) L.px(x + i, y, FL[1]); L.px(x + i, y + 1, i === n - 3 ? FL[0] : FL[1]); } }, { sep: INK });   // the toes of the foot that comes through, under the hem
  st.part((L) => { bodice(L); if (o.pierced) { const q = off(nodeAt(C, 10), 1), x = R(q[0]), y = R(q[1]); L.rect(x - 1, y - 1, 3, 3, Z.rot[0]); L.rect(x, y - 1, 2, 2, Z.rot[2]); L.rect(x, y + 2, 2, 5, Z.rot[1]); L.rect(x, y + 6, 1, 4, Z.rot[1]); } }, { sep: p.hip[1] > 9 ? 0 : INK });
  if (p.hip[1] > 9) st.part(sash);
  if (o.noNear) st.part((L) => { const b = add(shN, dir(12), 4); meat(L, shN, b, [[0, 3, 2.8], [1, 3.4, 3.2]], G, { cap0: 2.4, cap1: 0.4, bias: -0.17 }); wound(L, add(b, dir(12), 1), dir(12), 2.6); }, { sep: INK });
  else if (!raised) st.part(drawArm(aN, false), { sep: G[0], sepAll: true });
  // the neck: bare, too long, the two cords of it running down into the collar, and three of its bones standing out along the bend
  st.part((L) => {
    hide(L, N.filter((c) => c.u > 2.6), THROAT, ({ u, v, lit }) => BONE[clamp((lit > 0.7 ? 2 : lit > 0.34 ? 1 : 0) - (v > 0.42 || u < 12 && v > -0.22 && v < 0.1 ? 1 : 0), 0, 2)]);
    const T = nz.u; for (const f of [0.36, 0.54, 0.73]) { const c = nodeAt(N, T * f), [b] = THROAT(c.u), at2 = (d, a) => off(c, d, a).map((v) => R(v - 0.5)); for (const a of [-2.1, 2.1]) for (const d of [-b + 0.2, -b + 1.2]) L.px(...at2(d, a), BONE[d < 0.3 - b ? 0 : 1]); for (const a of [-0.8, 0.2, 0.9]) L.px(...at2(-b + 0.5, a), BONE[2]); for (const a of [-0.6, 0.4]) L.px(...at2(-b - 0.7, a), BONE[3]); }
    L.d.forEach((c, i) => { if (c >>> 24) bare.add(i); }); if (o.noHead) { const was = L.d.slice(); wound(L, add(nz.p, nz.t, 0.6), nz.t, 2.5); for (const i of bare) if (L.d[i] !== was[i]) bare.delete(i); }
  }, { sep: INK });
  st.part(over((L) => hide(L, N.filter((c) => c.u < 4.6), girth([[0, 4.1, 3.9], [5, 3.9, 3.6]]), ({ u, lit }) => (u > 3.4 ? G[clamp(Math.floor((lit - 0.1) * 3.99) + 1, 0, 3)] : G[clamp(Math.floor((lit - 0.18) * 3.99), 0, 3)]))));
  if (raised) st.part(over(drawArm(aN, false)), { sep: INK, sepAll: true });   // thrown up, its sleeve comes before the collar
  if (!o.noHead) {
    const h = HEAD[p.head], hx = R(hq[0]) - h.at[0], hy = R(hq[1]) - h.at[1];
    const V0 = { snap: [22, 17, 11, 9, 11, 13, 18], back: [16, 19, 17, 20, 15], shut: [15, 19, 17, 21, 18, 22, 17], down: null }[p.head];
    // the veil goes on falling from the face, plumb, clear of her body on every side
    const lens = p.veil || (V0 === undefined ? [17, 20, 15, 18, 12] : V0);
    st.part(over((L) => { if (lens) runOn(L, h.img, hx, hy, lens, V, { sway: p.vs ?? sw, seed: 9, rag: 5, gather: p.head === 'snap' ? -0.14 : p.spread ?? -0.2, thin: p.head === 'shut' ? 16 : 9, lace: 1 }); L.blit(h.img, hx, hy); if (p.dent) dent(L, R(P([0, -p.dent[0]])[1]), p.dent[1]); if (p.eyeOff) L.recolor((c) => (c === EYE || c === GLOW ? INK : c)); }), { sep: INK });
  }
  if (p.wail) st.part((L) => { for (const [x, y, r, c0] of p.wail) for (let a = -r; a <= r; a++) { const q = P([x, -y]), dx = R(Math.sqrt(Math.max(0, r * r - a * a)) * 0.55); L.rect(R(q[0]) + dx - 2, R(q[1]) + a, 2, 1, FL[Math.max(1, c0 - 1)]); L.rect(R(q[0]) + dx, R(q[1]) + a, 1 + (Math.abs(a) < r * 0.6 ? 1 : 0), 1, FL[c0]); } });
  if (p.lip) st.part(lip(st, p.lip), { sep: INK });
  if (p.clods) st.part(clods(st, p.clods));
  return end(p.smear && blow(st, p.smear));
}

// the veil struck: its front edge driven in d px about the row y0 (or bellied out, d < 0), the folds dragged in to the blow
function dent(L, y0, d) {
  const n = d > 0 ? 8 : 11, put = (x, y, c) => { if (L.in(x, y)) L.d[y * L.w + x] = c; };
  let ember = null; for (let y = y0 - n; y <= y0 + n; y++) for (let x = 0; x < L.w; x++) { const c = L.get(x, y); if (c === EYE || c === GLOW) ember = [x, y, c]; }
  for (let y = y0 - n; y <= y0 + n; y++) { let a = 0, b = L.w - 1; while (a < L.w && !L.a(a, y)) a++; while (b > a && !L.a(b, y)) b--; if (a >= b) continue;
    const m = (y - y0) / (n + 1), s = R(d * Math.cos((m * Math.PI) / 2) ** 1.4), e = [L.get(b - 1, y), L.get(b, y)]; if (!s) continue;
    if (s > 0) { for (let x = b - s + 1; x <= b; x++) put(x, y, 0); put(b - s - 1, y, e[0]); put(b - s, y, m < 0 ? V[1] : V[3]); for (let x = b - s - 5; x < b - s - 1; x++) { const q = V.indexOf(L.get(x, y)); if (q > 0) put(x, y, V[Math.max(0, q - (m < 0 ? 2 : 1))]); } }   // the hollow is in shade above, and lit where the cloth comes out again below
    else { for (let x = b; x < b - s; x++) put(x, y, V[2]); put(b - s - 1, y, e[0]); put(b - s, y, V[4]); } }
  if (ember && d > 0) { const x = ember[0] - R(d * 0.6); L.rect(x - 1, ember[1] - 1, 4, 3, V[0]); put(x, ember[1], ember[2]); }   // the light behind it goes back with the cloth
}

// ---------------------------------------------------------------- the clips
const H0 = IDLE.hip[1], X0 = IDLE.hip[0], k = (dur, p = {}, x = {}) => ({ dur, p, ...x });
const SK = [FL[1], FL[2], FL[3], FL[4]];
// She does not walk so much as lean, and the skirt goes after her: the near foot out under the hem, the head swinging a key
// late at the end of its neck. adv and the ticks are the old walk's own.
// The hips go two pixels to and fro under her and her shoulders lag them; the knee goes through the skirt as each foot passes
// (kn); the hem is late (trail), the hands swing against each other (hand) and the veil is a key behind the head (vs).
const W = (dur, adv, dx, dy, lean, fn, ff, neck, x = {}) => { const { hand = 0, ...q } = x; return { dur, adv, p: { hip: [X0 + dx, H0 + dy], lean: IDLE.lean + lean, neck, fn: [fn[0] - 3, ...fn.slice(1)], ff: [ff[0] - 3, ...ff.slice(1)], anT: [8.5 + hand * 1.3, 19 + dy - Math.abs(hand) * 0.4], afT: [12 - hand * 1.1, 20 + dy + hand * 0.4], hn: 'fold', hf: 'fold', kn: 0, trail: 0, vs: 0, sway: 0, hx: 0, hy: 0, toe: 0, ...q } }; };
const under = (h) => ({ fn: [2, Math.min(0, h - 27), 0], ff: [-3, Math.min(0, h - 27), 0] });
const rear = { hip: [-4, 29], lean: -10, curl: 6, neck: 0.9, head: 'back', hx: 3, hy: 2, anT: [-14, 69], afT: [-7, 70], hn: 'high', hf: 'high', sway: -2 };
const claw = { hip: [3, 28], lean: 26, curl: 14, neck: 0.8, head: 'maw', anT: [25, 30], afT: [27, 23], hn: 'fwd', hf: 'fwd', fn: [6, 0, 0], ff: [-8, 0.6, 25], sway: 5, trail: 4 };
// down: the gown where she stood, the neck laid out along the ground, the face at the end of it
const heap = { hip: [-4, 3.6], lean: 62, curl: 34, nk: [88, 70, 92, 78, 74], head: 'down', anT: [6, 1.5], anB: -1, hn: 'plant', afT: [12, 1.5], afB: -1, hf: 'plant', sway: 0, pool: [-18, 10, 7] };
const gone = (dur, p) => [0.3, 0.56, 0.8].map((d) => k(dur, { ...p, eyeOff: 1 }, { o: { dissolve: d } }));
const drop = [
  { hip: [-5, 27], lean: -18, curl: 4, neck: 0.88, head: 'back', an: [-22, 60], af: [40, 40], sway: 3 },
  { hip: [-4, 24], lean: -4, curl: 14, an: [-2, 40], af: [14, 20], sway: 4 },
  { hip: [-4, 17], lean: 4, curl: 20, an: [4, 14], af: [14, 8], sway: 5, pool: [-14, 5, 3] },
  { hip: [-4, 10], lean: 10, curl: 24, an: [10, 8], af: [20, 4], sway: 4, pool: [-16, 8, 5] },
  { hip: [-4, 6.5], lean: 22, curl: 26, an: [22, 6], af: [38, 4], sway: 2, pool: [-17, 9, 6] },
];
// the body goes straight down inside the gown; the neck is left standing a moment, and then it goes too, all its length
const die = [
  k(2, drop[0]), k(4, drop[1]), k(4, { ...drop[2], neck: 0.9 }), k(5, { ...drop[3], neck: 0.7, head: 'jaw' }), k(4, { ...drop[4], nk: [168, 176, 150, 116, 80], head: 'back' }),
  k(3, { ...heap, nk: [140, 128, 118, 100, 84], head: 'maw', veil: [6, 8, 6, 8, 5] }), k(3, { ...heap, nk: [104, 88, 100, 78, 72] }), k(4, { ...heap, nk: [92, 68, 100, 86, 80] }), k(48, heap), ...gone(6, heap),
];
// without the head there is nothing to hold it down: the neck lets go, every break of it, and stands up straight out of
// the falling gown, twice as tall as it should be, goes over backward feeling for what it has lost, and comes down before her. It is the last of her to fall
const noH = { ...heap, nk: [90, 72, 92, 80, 78] };
const dieNo = [
  k(2, { ...drop[0], nk: [178, 184, 160, 136, 112] }), k(4, { ...drop[1], nk: [184, 186, 182, 178, 172] }), k(4, { ...drop[2], nk: [190, 202, 214, 226, 238] }), k(5, { ...drop[3], nk: [190, 206, 220, 234, 248] }), k(4, { ...drop[4], nk: [182, 180, 174, 166, 156] }),
  k(3, { ...heap, nk: [156, 146, 134, 122, 110] }), k(3, { ...heap, nk: [124, 112, 104, 96, 88] }), k(4, { ...heap, nk: [98, 84, 96, 84, 76] }), k(48, noH), ...gone(6, noH),
];
const SHUT = { hip: [-4, 26], lean: 4, curl: 23, neck: 1, head: 'shut', anT: [6, 18], afT: [9, 18], veil: [25, 28, 26, 30, 26, 29, 25], spread: -0.54 };
export const clips = {
  // as she stopped, her mouth working; bent over the grave; the hands wrung up under the hanging face; the face at you; drawn up thin
  idle: [
    k(16), k(9, { head: 'jaw', lean: -4, neck: 1.04 }), k(20, { head: 'jaw', lean: 2, neck: 1.1, anT: [11, 14], afT: [15, 15], sway: 0.5, trail: 1 }), k(9, { lean: -2, neck: 1.05, anT: [9, 19], afT: [13, 20] }),
    k(20, { lean: -9, anT: [9, 27], afT: [13, 28], head: 'jaw' }), k(9, { lean: -9, anT: [9, 23], afT: [13, 24] }),
    k(3, { head: 'snap', neck: 0.86, hy: 2, sway: -1 }), k(16, { head: 'snap', neck: 0.86, hy: 2 }),
    k(20, { lean: -13, neck: 0.95, hy: 1, anT: [3, 18], afT: [7, 19], sway: -1 }), k(9, { head: 'jaw', lean: -10, neck: 1.02, sway: 1 }),
  ],
  walk: [
    W(5, 2, 2.4, -1.6, 2, [6, 0, -12], [-5, 0.4, 22], 0.97, { trail: 1, hand: -2.2, vs: 1.4, kn: 1, toe: 5 }),
    W(4, 3, 1.4, -0.8, 6, [4, 0, 0], [-5, 2, 24], 1.07, { trail: 3, hand: -1.4, vs: 2.2, hy: 1, kn: 0.6 }),
    W(4, 3, -0.4, 0.6, 5, [1, 0, 0], [-1, 3, 6], 1.05, { trail: 2.4, hand: 0.4, vs: 1.2, kn: 4.6, toe: 1 }),
    W(4, 2, -0.2, 0.3, -1, [-2, 0, 0], [3, 1.5, -10], 0.95, { trail: 0, hand: 1.8, vs: -1.6, head: 'jaw', kn: 3.4, toe: 6 }),
    W(5, 2, 2, -1.2, 0, [-4, 0.4, 20], [5, 0, -12], 0.95, { trail: 1, hand: 2.2, vs: -2, head: 'jaw', kn: 1, toe: 5 }),
    W(4, 2, 1.2, -0.6, 5, [-5, 1.8, 24], [3, 0, 0], 1.05, { trail: 3, hand: 1.2, vs: 0.6, head: 'jaw', hy: 1, kn: 0.6 }),
    W(4, 3, -0.4, 0.6, 4, [-1, 2.6, 6], [1, 0, 0], 1.04, { trail: 2.4, hand: -0.6, vs: 2, kn: 4.4, toe: -8 }),
    W(4, 3, 0.2, 0.2, -1, [3, 1.5, -10], [-2, 0, 0], 0.96, { trail: 0.4, hand: -1.8, vs: -1, kn: 3.4, toe: 6 }),
  ],
  turn: [k(5, { lean: -12, neck: 0.9, sway: -3, anT: [4, 19], afT: [6, 19], hn: 'fold', hf: 'fold' }), k(5, { lean: -5, neck: 1.06, head: 'jaw', sway: 3, trail: 2 })],
  // both hands up over the wreath and the face at the sky; then the face comes down, and the hands after it
  attack: [
    k(9, rear), k(2, { ...rear, hx: 2 }), k(2, { ...rear, hx: 4, sway: -3, anT: [-12, 70], afT: [-7, 69] }), k(2, { ...rear, hx: 2 }),
    k(5, { hip: [-6, 25], lean: -8, curl: 24, neck: 0.94, head: 'maw', hx: 1, anT: [-13, 65], afT: [-6, 66], hn: 'high', hf: 'high', sway: -3, trail: -1 }),
    k(2, { ...claw, hip: [0, 29], lean: 18, anT: [22, 43], afT: [26, 38], smear: [{ pts: [[26, 65], [36, 56], [37, 43]], w: 4.5, R: SK }] }, { adv: 8 }),
    k(3, { ...claw, smear: [{ pts: [[33, 50], [39, 38], [37, 24]], w: 4.5, R: SK }] }, { adv: 5 }),
    k(4, { ...claw, anT: [24, 25], afT: [27, 20], hn: 'down', hf: 'down', hy: 1, sway: -3 }),
    k(7, { hip: [2, 28.6], lean: 10, curl: 18, neck: 1.04, head: 'jaw', an: [24, 18], af: [36, 12], hn: 'down', hf: 'down', sway: 2, trail: 2 }, { adv: 5 }),
    k(6, { lean: 0, neck: 1.05, anT: [10, 18], afT: [14, 19], hn: 'fold', hf: 'fold', sway: -1 }), k(5),
  ],
  // the bend of the neck comes up out of the ground before anything else of her, like a root; then the head is dragged out after it
  rise: [
    k(7, { hip: [0, -20], lean: 0, curl: 6, anT: [0, -20], afT: [4, -20], ...under(-20), lip: [-5, 24, 2] }), k(5, { hip: [0, -16], lean: 0, curl: 6, neck: 1.08, an: [176, 4], af: [150, 20], ...under(-16), lip: [-7, 24, 3] }),
    k(6, { hip: [-1, -9], lean: 0, curl: 8, neck: 1.02, an: [150, -70], af: [130, -60], ...under(-9), lip: [-9, 24, 3], clods: [[-6, 12, 3]] }),
    k(5, { hip: [-2, -2], lean: 0, curl: 10, head: 'jaw', anT: [6, 1.5], afT: [12, 1.5], hn: 'plant', hf: 'plant', ...under(-2), sway: 1, lip: [-10, 20, 3], clods: [[-9, 11, 3]] }),
    k(5, { hip: [-2, 7], lean: -4, head: 'jaw', an: [10, 20], af: [20, 20], ...under(7), sway: 2, lip: [-11, 16, 2], clods: [[-10, 12, 3]] }), k(5, { hip: [-3, 15], lean: -6, an: [8, 22], af: [18, 22], ...under(15), sway: 3, lip: [-11, 12, 2], clods: [[-12, 8, 3]] }),
    k(4, { hip: [-3, 24], sway: 3, clods: [[-13, 5, 3]] }), k(5, { hip: [-3, 28], lean: -13, neck: 0.95, head: 'back', sway: -2 }), k(3, { hx: -1, head: 'jaw', sway: 2 }), k(3, { hx: 1, sway: -2 }), k(5),
  ],
  hurt: [
    k(2, { hip: [-5, 26.5], lean: -20, curl: 6, neck: 0.9, head: 'back', an: [-30, 60], af: [60, 30], sway: 4 }),
    k(4, { hip: [-8, 26.5], lean: -30, curl: -4, neck: 0.82, head: 'back', hx: -1, an: [128, 40], af: [112, 24], sway: 6 }),
    k(5, { hip: [-8, 27.4], lean: -14, curl: 14, neck: 1.02, head: 'jaw', an: [20, 40], af: [44, 20], sway: -3 }),
    k(5, { hip: [-5, 29.4], lean: 0, curl: 20, neck: 1.08, hy: 1, sway: -2 }),
  ],
  death: die, death_nohead: dieNo, death_noarm: die,
  stump: [
    k(9, { hip: [-3, 30], lean: 0, curl: 0 }), k(7, { hip: [-2, 29.5], lean: 6, sway: 2 }), k(7, { hip: [-4.5, 29.5], lean: -6, sway: -2 }), k(6, { hip: [-2, 29], lean: 8, sway: 2 }),
    k(5, { hip: [-3, 18], lean: -4, sway: 4, pool: [-14, 6, 4] }), k(4, { hip: [-4, 10], lean: -14, sway: 3, pool: [-16, 8, 6] }), k(6, { hip: [-6, 4], lean: -24, pool: [-18, 10, 6] }),
  ].map((q) => ({ ...q, o: { lower: 1 } })),
  climb: [
    k(9, { hip: [-6, 29], lean: 8, neck: 0.92, head: 'jaw', anT: [11, 27], afT: [15, 26], hn: 'plant', hf: 'plant', sway: -2 }),
    k(9, { hip: [-2, 20], lean: 38, curl: 20, neck: 0.8, anT: [12, 13.5], afT: [16, 13.5], hn: 'plant', hf: 'plant', fn: [6, 0, 0], sway: 3, trail: 6 }),
    k(9, { hip: [-2, 21], lean: 24, curl: 22, neck: 0.9, anT: [6, 14], afT: [9, 13], hn: 'plant', hf: 'plant', sway: -1, trail: 5 }),
  ],
  fall: [
    k(6, { hip: [0, 30], lean: 22, curl: 14, neck: 0.7, head: 'maw', an: [80, 30], af: [108, 10], ff: [-7, 4, 40], sway: 5, trail: 6 }),
    k(12, { hip: [-2, 32], lean: 2, curl: 4, neck: 0.6, head: 'back', an: [150, 20], af: [170, 8], fn: [2, 5, 20], ff: [-6, 3, 40], sway: -4, trail: -2 }),
  ],
  // her new one, a guard. She draws the veil over and folds down behind it (a held tell: strike her now); shut, a blow from
  // before her is half lost in it, but a heavy one tears it off, and it does not go round the back of her; then it slides off,
  // and she hangs there a long moment with her neck out
  // a blow on the shut veil: the cloth driven in where it is struck (dent: how high, how far), half way back, and out past
  // where it hung. The first three for a low blow, the last three for a high one (src/enemies.js plays them)
  veiled: [[31, 7], [30, 3], [30, -2], [44, 6], [43, 3], [44, -2]].map(([y, d], i) => k([4, 4, 5][i % 3], { ...SHUT, dent: [y, d], sway: d * 0.25, hip: [-4 - Math.max(0, d) * 0.12, 26] })),
  shroud: [
    k(7, { neck: 0.92, head: 'jaw', an: [150, -30], af: [120, -20], hn: 'up', hf: 'up', sway: -1, trail: -2 }), k(9, { hip: [-4, 29], lean: -4, trail: -3, neck: 0.98, head: 'shut', an: [70, 30], af: [64, 34], veil: [8, 11, 9, 12, 9, 11, 8], sway: 2 }),
    k(12, { hip: [-4, 26.5], lean: 4, curl: 22, neck: 0.98, head: 'shut', anT: [6, 18], afT: [9, 18], veil: [24, 28, 25, 29, 26, 30, 24], spread: -0.5 }), k(14, SHUT), k(12, { hip: [-4, 26.5], lean: 4, curl: 22, neck: 0.98, head: 'shut', anT: [6, 18], afT: [9, 18], veil: [24, 28, 25, 29, 26, 30, 24], spread: -0.5, sway: 1 }),
    k(6, { hip: [-3, 28], lean: 6, curl: 20, neck: 0.8, head: 'jaw', an: [12, 10], af: [22, 10], hn: 'down', hf: 'down', sway: -3 }),
    k(14, { hip: [-1, 28], lean: 16, curl: 26, neck: 0.98, hy: 2, an: [2, 6], af: [10, 6], hn: 'down', hf: 'down', sway: 2 }), k(14, { hip: [-1, 27.6], lean: 17, curl: 27, neck: 1.02, head: 'jaw', hy: 2, an: [4, 6], af: [12, 6], hn: 'down', hf: 'down', sway: 1 }), k(6, { lean: 0, sway: -1 }),
  ],
};
// the game's own numbers, as they were; and the guard's: the keys on which the veil is shut, and the first of the opening
export const meta = { attack: { active: [5, 7], box: [2, -52, 34, 34] }, death: { down: 5, lieX: 6 }, shroud: { shut: [2, 4], open: 5 }, loops: ['idle', 'walk'] };

// ---------------------------------------------------------------- the moves she makes from where she stands (src/foes.js technique)
const T9 = [4, 5, 9, 4, 3, 3, 3, 6, 8];
const lean = (x, y, l, neck, q = {}) => ({ hip: [x, y], lean: l, curl: 14, neck, fn: [5, 0, 0], ff: [-7, 0, 0], sway: 3, trail: 3, ...q });
const F3 = { hn: 'fold', hf: 'fold' }, D2 = { hn: 'down', hf: 'down' };
export const techs = {
  // the keening: breath in, the whole neck drawn back, and out along the level of your chest
  curse: { dur: T9, hit: { 4: [11, -38, 20, 7], 5: [32, -35, 20, 7], 6: [53, -38, 20, 7] }, frames: [
    {}, { hip: [-4, 29.4], lean: -12, neck: 0.95, head: 'jaw', an: [-20, 60], af: [10, 60] }, { hip: [-6, 28.6], lean: -22, curl: 8, nk: [196, 210, 176, 120, 60], head: 'back', an: [-46, -10], af: [-34, -14], ...D2, sway: -3 },
    { hip: [-5, 28], lean: -8, curl: 14, nk: [184, 196, 140, 100, 60], head: 'jaw', an: [-50, -10], af: [-38, -14], ...D2, sway: 1 },
    lean(-7, 25, 2, 1, { nk: [170, 190, 130, 84, 40], head: 'maw', hy: 1, an: [-54, -8], af: [-44, -10], ...D2, wail: [[25, 34, 6, 4]] }), lean(-6, 24.6, 5, 1, { nk: [168, 186, 126, 82, 40], head: 'maw', hy: 1, an: [-56, -8], af: [-46, -10], ...D2, wail: [[35, 33, 5, 3], [46, 32, 7, 4]] }),
    lean(-6, 24.6, 5, 1, { nk: [168, 186, 126, 82, 40], head: 'maw', hx: -1, hy: 1, an: [-52, -8], af: [-42, -10], ...D2, wail: [[55, 34, 6, 2], [66, 34, 8, 3]] }), { hip: [-2, 28], lean: 6, neck: 1.08, head: 'jaw', an: [-6, 20], af: [8, 20], ...D2, sway: -3 }, {}] },
  // the heron: the neck lets all its breaks go and the face comes down on you from the end of it
  sting: { dur: T9, hit: { 4: [9, -55, 23, 31], 5: [27, -56, 16, 32], 6: [37, -44, 17, 44] }, frames: [
    {}, { hip: [-4, 29], lean: -14, neck: 1.1, anT: [6, 19], afT: [9, 19], ...F3, sway: -1 }, { hip: [-7, 28], lean: -24, curl: 4, nk: [214, 236, 196, 150, 96], head: 'jaw', hx: 1, anT: [2, 20], afT: [5, 20], ...F3, sway: -3 },
    { hip: [-6, 28.4], lean: -18, curl: 4, nk: [204, 216, 186, 160, 120], head: 'maw', anT: [2, 20], afT: [5, 20], ...F3, sway: -1 },
    lean(-3, 29, 10, 1, { nk: [156, 158, 130, 110, 96], head: 'maw', anT: [6, 18], afT: [9, 18], ...F3, veil: [10, 13, 10, 12, 8], sway: 6 }), lean(-1, 28, 22, 1, { nk: [132, 122, 104, 90, 78], head: 'maw', anT: [7, 17], afT: [10, 17], ...F3, veil: [8, 10, 8, 10, 7], sway: 7 }),
    lean(5, 26, 38, 1, { nk: [110, 100, 84, 70, 60], head: 'maw', anT: [9, 15], afT: [12, 15], ...F3, veil: [6, 8, 6, 8, 5], sway: 4 }), lean(2, 27, 24, 1, { nk: [124, 110, 84, 60, 40], head: 'jaw', hy: 2, anT: [8, 16], afT: [11, 16], ...F3, sway: -3 }), { hip: [-3, 29], lean: 0, neck: 1.05 }] },
  // the nails: one long hand up beside the face, and down
  nick: { dur: [4, 5, 6, 4, 3, 3, 3, 6, 8], hit: { 4: [12, -58, 19, 25], 5: [12, -58, 28, 34], 6: [12, -52, 25, 34] }, frames: [
    {}, { hip: [-4, 30], lean: -10, neck: 0.98, an: [90, 60], af: [10, 14], hf: 'down' }, { hip: [-5, 30.6], lean: -15, curl: 8, neck: 0.95, head: 'jaw', an: [-120, -40], hn: 'hook', af: [14, 16], hf: 'down', sway: -2 }, { hip: [-4, 30.4], lean: -12, curl: 8, neck: 0.92, head: 'maw', an: [-150, -20], hn: 'hook', af: [16, 16], hf: 'down', sway: -1 },
    lean(-1, 30, 2, 0.9, { head: 'maw', anT: [24, 47], hn: 'fwd', af: [-10, 14], hf: 'down', smear: [{ pts: [[20, 70], [30, 64], [35, 51]], w: 4.5, R: SK }], sway: 5 }), lean(0, 29.4, 10, 0.9, { head: 'maw', anT: [27, 42], hn: 'fwd', af: [-16, 14], hf: 'down', smear: [{ pts: [[31, 62], [40, 53], [40, 40]], w: 4.5, R: SK }], sway: 4 }),
    lean(0, 29, 12, 0.95, { head: 'maw', anT: [26, 29], hn: 'fwd', af: [-10, 14], hf: 'down', smear: [{ pts: [[40, 44], [40, 32], [34, 22]], w: 4, R: SK }], sway: 2 }), { hip: [-2, 29], lean: 0, neck: 1.05, head: 'jaw', an: [20, 10], af: [12, 16], ...D2, sway: -3 }, {}] },
};

// ---------------------------------------------------------------- what is left of her
export const gib = {
  // one long arm out of its sleeve, the fingers still hooked
  arm: (L, u, n, P) => { const a = P(-11, 0), e = P(1, 0), w = P(13, 2.6);
    meat(L, e, w, [[0, 1.7, 1.6], [0.3, 2, 1.6], [1, 1.2, 1.2]], FL, { bias: -0.05 }); stampHand(L, HAND, null, e, w);
    meat(L, a, e, [[0, 3, 3], [0.6, 2.6, 2.6], [1, 3.4, 3.4]], G, { cap0: 1.4, cap1: 2, bias: -0.12, mark: ({ px, n: ln, t, lit }) => (px > ln && (R(t + 9) % 3) === 1 ? -1 : ((px * 0.4 + t + 20) % 3.4) < 1 ? G[Math.max(0, Math.floor(lit * 3.99) - 1)] : 0) }); wound(L, add(a, u, -1.4), [-u[0], -u[1]], 2.6); },
  leg: (L, u, n, P) => { const a = P(-13, 0), kn = P(0, 0), an = P(12.5, -2.4), t = add(add(an, u, 2.6), n, 5.4);
    meat(L, kn, an, [[0, 1.9, 1.9], [0.3, 1.6, 2.1], [1, 1.1, 1.1]], FL, { bias: -0.08 }); meat(L, add(an, u, 0.4), t, [[0, 1.5, 1.8], [1, 1, 1]], FL, { cap0: 1.4, mark: ({ s, lit }) => (s > 0.45 ? EARTH[lit > 0.5 ? 3 : 2] : 0) });
    meat(L, a, kn, [[0, 3, 3], [0.6, 2.4, 2.4], [1, 2.8, 3.2]], G, { cap0: 1.2, cap1: 2.4, bias: -0.1, mark: ({ px, n: ln, t, lit }) => (px > ln && (R(t + 9) % 3) === 1 ? -1 : ((px * 0.3 + t + 20) % 3) < 1 ? G[Math.max(0, Math.floor(lit * 3.99) - 1)] : 0) }); wound(L, add(a, u, -1.4), [-u[0], -u[1]], 3); },
  // the bodice, and the root of that neck standing out of it with its first break in it
  torso: (L, u, n, P, rest) => { const ln = 16, Q = (a, b) => P(a - ln / 2, b); guts(L, Q, 2.2, rest);
    { const s = Q(ln - 1, 0), m = Q(ln + 4.5, 0.4), e = Q(ln + 8, rest ? -3 : -3.6); meat(L, s, m, [[0, 2.4, 2.4], [1, 1.8, 1.8]], [BONE[0], BONE[1], BONE[1]], { bias: -0.05 }); meat(L, m, e, [[0, 1.8, 1.8], [1, 1.7, 1.7]], [BONE[0], BONE[1], BONE[1]], { bias: -0.05 }); const d = sub(e, m), l = Math.hypot(d[0], d[1]) || 1; wound(L, e, [d[0] / l, d[1] / l], 2.3); const k = Q(ln + 4.8, 1.8); L.rect(R(k[0]) - 1, R(k[1]) - 1, 2, 2, BONE[3]); }
    meat(L, Q(0, 0), Q(ln, 0), [[0, 3.2, 3.2], [0.3, 3, 3], [0.8, 5.2, 5.2], [1, 3.8, 3.8]], G, { cap0: 0.5, cap1: 0.8, bias: -0.08, mark: ({ s, px, t, k, lit }) => {
      if (px < 1.3) return BLOOD[px < 0.5 ? 1 : 2]; if (s > 0.24 && s < 0.74 && Math.abs(k - 0.1) < 0.46 - Math.abs(s - 0.5)) return (px % 2.8) < 1.3 ? BONE[lit > 0.55 ? 2 : 1] : ROSE[0];
      const q = Math.floor(lit * 3.99); return ((t * 1.3 + px * 0.5 + 40) % 4.2) < 1.2 ? G[Math.max(0, q - 1)] : 0; } });
    for (const sd of [-1, 1]) { const s = Q(ln - 3, sd * 4), e = Q(ln - (rest ? 6.5 : 5.5), sd * 7.4); meat(L, s, e, [[0, 2.4, 2.4], [1, 2.2, 2.2]], G, { cap0: 1.2, bias: sd < 0 ? -0.05 : -0.2 }); wound(L, add(e, u, -0.8), [-u[0], -u[1]], 2.2); } },
  // white, wept out, the wreath still on it and what is left of the veil after it
  head: (L, q, deg) => turned(L, q, deg, (x, y, lit) => {
    if (x > -4.2 && x < -1 && y > 4 && y < 7) return y > 6 ? BONE[2] : BLOOD[x < -2.6 ? 2 : 3];
    if (inCap(x, y, [3.6, -5.6], [5, -4.2], 1.4)) return ROSE[y < -5.4 ? 3 : 2]; if (inCap(x, y, [-4.6, -3.8], [-5.6, -2.4], 1.3)) return ROSE[y < -3.6 ? 3 : 2]; if (inCap(x, y, [-4, -4.6], [4.4, -5.2], 1)) return EARTH[(R(x + 9) % 3) ? 2 : 4];
    if (Math.hypot(x - 2.2, y + 0.6) < 0.85) return EYE; if (Math.hypot(x - 3.2, y + 0.6) < 0.8) return GLOW;
    if (inEll(x, y, 2.7, -0.6, 2.2, 1.7) || inEll(x, y, 3.4, 5.2, 1.6, 2.9) || inCap(x, y, [1.6, 1], [1.4, 6], 0.5)) return INK;
    if (x < 0.6 && (inEll(x, y, -1.6, -0.6, 5, 6.4) || inCap(x, y, [-4, 3], [-8.4, 9.4], 1.5) || inCap(x, y, [-2.6, 4], [-5.4, 11], 1))) return V[clamp(Math.floor(lit(x, y, -1.6, 0, 5, 7) * 3.99) + (((x * 1.2 + y * 0.4 + 40) % 3) < 1 ? 1 : 0), 0, 4)];
    if (inEll(x, y, 0.2, -4.4, 4.4, 2.6)) return V[lit(x, y, 0.2, -4.4, 4.4, 2.6) > 0.55 ? 3 : 2];
    if (inEll(x, y, 2.4, 0, 3.6, 4.2)) return pickR(BONE, lit(x, y, 2.4, 0, 3.6, 4.2) + 0.12); if (inEll(x, y, 2.6, 5, 2.7, 4)) return BONE[lit(x, y, 2.6, 5, 2.7, 4) > 0.5 ? 3 : 2];
    return 0; }),
  rest: (L, q) => { const h = HEAD.down; L.blit(h.img, q[0] - 7, q[1] - 8); wound(L, [q[0] - 7, q[1] - 2], [-1, 0], 2.2); },
  pal: { 1: FL[0], 2: FL[1], 3: FL[2], 4: FL[3], 5: FL[4] },
};
