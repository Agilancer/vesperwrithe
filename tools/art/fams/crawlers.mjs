// What walks on two, on eight, on none, and on its fingers: the sworn skeleton, the crypt spider, the font serpent, the grave hand.
import { cel, part, lay, blob, limb, ln, pal, R, stamp, moonrim, tone, ink, icon, lerp, rad, lit, OX, GY, W, H, Img, INK } from './_kit.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, GORE, FOES_BEASTS_RAW as B, FOES_ELEMENTS_RAW as X, FOES_DEAD_RAW as D, FOES_GARRISON_RAW as K } from '../palette.mjs';
import { ik, step, bound, wave, gp } from './_gait.mjs';

const N8 = [0, 1, 2, 3, 4, 5, 6, 7];

// ---------------------------------------------------------------- Crypt Spider
const Sp = B.spider, spP = pal('abcdef', Sp, 'y', E.flame[3], 'Y', E.flame[4], 'o', E.flame[2], 'w', Z.bone[3], 'v', Z.bone[2], 'r', GORE.blood[3], 'R', GORE.blood[4], 'q', GORE.blood[2], 'k', INK);
// it stands high on its legs: a small body slung between eight of them. The four near ones, in a lighter violet than the body,
// each arch clear above its back and stand well apart; the far four are their shadows.
// each leg: its hip along the thorax, where its foot stands, thigh and shin; hind pair first, front pair last
const Lg = B.violet, SPL = [[-3, -13.6, 10, 16.6], [-1.5, -5, 8.4, 17.4], [1.5, 6, 8.4, 17.4], [3, 13.8, 10, 16.8]];
function spider(i, o = {}) {
  const img = cel(), up = o.up || 0, ph = i / 8, bob = o.bob ?? (o.run ? [0, -1, -2, -1, 0, -1, -2, -1] : [0, 0, -1, -1, 0, 0, -1, -1])[i], ty = GY - 10 + bob - up, tx = OX + 1 + (o.dx || 0), tl = o.tilt || 0;
  const leg = (j, far) => { const [hx, fx, l1, l2] = SPL[j], set = (j + (far ? 1 : 0)) % 2, st = o.feet ? o.feet(j, far, i) : o.run ? bound(ph + set * 0.5, 50, 0.2, 5, 1.4) : step(ph + set * 0.5, 20, 0.44, 3.6), dir = fx < 0 ? -1 : 1, F = [OX + 1 + fx * (far ? 0.8 : 1) + st[0] * 0.8, GY - 1 + st[1]], A = [tx + hx, ty - 1 + (far ? -0.6 : 0)];
    // the knee always stands up and outward of the hip
    const k1 = ik(A, F, l1, l2, 1), k2 = ik(A, F, l1, l2, -1), K1 = k1[1] < k2[1] ? k1 : k2, c = far ? [Sp[2], Sp[3]] : [Lg[2], Lg[4], Lg[5]];
    lay(img, part((q) => { limb(q, [[...A, far ? 0.7 : 1], [...K1, far ? 0.7 : 0.95]], c); limb(q, [[...K1, far ? 0.7 : 1], [lerp(K1[0], F[0], 0.55) + dir * 0.6, lerp(K1[1], F[1], 0.55), 0.7], [F[0], F[1], 0.55]], c); if (!far) { q.px(K1[0] - 1, K1[1] - 1, Lg[6]); q.px(K1[0], K1[1] - 1, Lg[6]); } }), Sp[0]); };
  for (const j of [0, 1, 3, 2]) leg(j, true);
  for (const j of [0, 1, 3, 2]) leg(j, false);
  // the abdomen: a small bulb of bruised velvet, the red hourglass on it
  const br = o.breath || 0, ax = tx - 6 - tl * 0.08, ay = ty - 0.6 + (o.ab || 0);
  lay(img, part((q) => { blob(q, ax, ay, 4.7 + br * 0.4, 3.9 + br * 0.4, Sp.slice(1), { a: 12 - (o.ab < 0 ? 30 : 0) }); stamp(q, `
    rRr
    .r.
    rRr`, spP, Math.round(ax) - 2, Math.round(ay) - 2); }), Sp[0]);
  // the fangs, then the low broad head with its lamps: two great, three small
  const hx = tx + 3, c = Math.cos(rad(tl)), s = Math.sin(rad(tl)), f = (a, b) => [hx + a * c - b * s, ty + a * s + b * c], open = o.fang || 0;
  lay(img, part((q) => { for (const [a, b] of [[1.4, 2], [3.8, 1.6]]) { const [x, y] = f(a, b), [x1, y1] = f(a + 0.8 + open * 0.6, b + 2 + open); limb(q, [[x, y, 1], [x1, y1, 0.6]], [Z.bone[1], Z.bone[2], Z.bone[3]]); q.px(x1, y1, Z.bone[3]); } }), Sp[0]);
  lay(img, part((q) => { blob(q, hx + 0.6 * c, ty - 0.2 + 0.6 * s, 4.4, 3.5, Sp.slice(2), { a: tl }); }), Sp[0]);
  { const [x, y] = f(2.6, -0.4), X0 = Math.round(x), Y0 = Math.round(y);
    if (o.blink) { img.rect(X0 - 3, Y0, 6, 1, Sp[1]); }
    else { img.rect(X0 - 3, Y0 - 1, 6, 3, Sp[0]); img.rect(X0 - 2, Y0 - 1, 2, 2, E.flame[2]); img.px(X0 - 2, Y0 - 1, E.flame[4]); img.px(X0 - 1, Y0 - 1, E.flame[3]); img.rect(X0 + 1, Y0 - 1, 2, 2, E.flame[2]); img.px(X0 + 1, Y0 - 1, E.flame[4]); img.px(X0 + 2, Y0 - 1, E.flame[3]); img.rect(X0 - 1, Y0 - 3, 2, 1, E.flame[2]); } }
  moonrim(img, (cc, u) => (u && (cc === Sp[4] || cc === Sp[5]) ? E.stone[6] : 0), { min: 5 });
  return ink(img);
}
const still = (j, far) => [0, 0];
const SPIDER = { dur: 2, stride: 16, frames: N8.map((i) => spider(i)),
  acts: { run: { dur: 2, stride: 40, frames: N8.map((i) => spider(i, { run: 1, up: 1, tilt: 4, fang: 0.6 })) },
    crouch: { dur: 6, frames: [spider(0, { up: -4, tilt: 4, fang: 1, bob: 0, ab: -1, feet: (j) => [[1, 0], [0, 0], [0, 0], [-1, 0]][j] })] },
    idle: { dur: 8, frames: N8.map((i) => spider(i, { bob: [0, 0, 0, -1, -1, -1, 0, 0][i], breath: [0, 0, 1, 1, 1, 0, 0, 0][i], fang: [0, 0.7, 0, 0, 0.7, 0, 0, 0.7][i], blink: i === 6, feet: (j, far, k) => (j === 3 && !far && (k === 2 || k === 3) ? [1, -3] : [0, 0]) })) },
    bite: { dur: 4, frames: [spider(0, { up: 5, tilt: -34, fang: 1.6, bob: 0, ab: 6, feet: (j, far) => (j === 3 ? [-1, far ? -15 : -13] : j === 2 ? [2, far ? -9 : -7] : [0, 0]) }), spider(0, { up: 0, tilt: 16, dx: 3, fang: 0.4, bob: 0, feet: (j, far) => (j === 3 ? [3, 0] : [0, 0]) })] },
    pounce: { dur: 5, frames: [spider(0, { up: 5, tilt: -18, fang: 1.4, bob: 0, feet: (j, far) => [[-1, -2], [-1, -4], [2, -9], [1, -14]][j] }), spider(0, { up: 4, tilt: 8, fang: 1.6, bob: 0, feet: (j, far) => [[0, -8], [0, -6], [1, -4], [2, -6]][j] })] },
    web: { dur: 4, frames: [spider(0, { up: 1, tilt: 14, ab: -5, bob: 0, feet: still }), spider(0, { up: 0, tilt: 18, ab: -7, bob: 1, feet: still })] } },
  icon: icon((q) => stamp(q, `
    .L..........L.
    lL.L......L.Ll
    l.Ll.eeee.lL.l
    l.L.eedddc.L.l
    lL.eedddddc.Ll
    .lldYyddYydll.
    ...dyodcyodc..
    lLldddyoddcllL
    L..cdddddccb.L
    L.lccwddwcccl.
    .L.bcvbbvccb.L
    .L.l.w..w..l.L
    ...L........L.
    ...L........L.`, { ...spP, L: Lg[5], l: Lg[4] }, 1, 1)) };

// ---------------------------------------------------------------- Font Serpent: a hooded snake out of the holy water
const Sn = D.snake, seP = pal('abcdef', Sn, 'y', E.flame[3], 'Y', E.flame[4], 'k', INK, 't', E.carpet[4], 'T', E.carpet[3], 'g', E.gold[3], 'G', E.gold[4], 'v', X.toadB[2], 'w', X.toadB[3], 'W', X.toadB[4], 'u', X.toadB[1]);
const scaly = (from, to) => (x, y, l, at) => { const b = Math.floor(at * 2.6) % 3 === 0; return l < -0.42 ? X.toadB[3] : l < -0.18 ? X.toadB[2] : tone(b ? Sn.slice(1, 4) : Sn.slice(2), l, b ? 0 : 0.05); };
const SE_HEAD = R(`
  ..deeee.....
  .deffeeed...
  deefeeyYeed.
  deeeedykeeed
  ddeeeeddeeek
  .cddddwwwwww
  ..cwwwwvvv..`), SE_OPEN = R(`
  ..deeeeee...
  .deffeeeeed.
  deefeeyYeeed
  deeeedykeedk
  ddeeedddwwW.
  .cdddTTTW...
  .ccwTTT.....
  ..cwwwwwwW..
  ...vvvvvv...`);
const tongue = (img, x, y, k) => { if (!k) return; ln(img, [[x, y], [x + 2, y]], E.carpet[4]); if (k > 1) { img.px(x + 3, y - 1, E.carpet[4]); img.px(x + 3, y + 1, E.carpet[4]); img.px(x + 4, y - (k > 2 ? 2 : 1), E.carpet[4]); } };
// the reared neck: from its root on the floor up to the head, the hood spread `hd` pixels either side
function rear(img, root, N, hd, head, o = {}) {
  const Q = [root, ...N]; lay(img, part((q) => { limb(q, Q.map(([x, y], j) => [x, y, [2.9, 2.6, 2.3, 2.2, 2.1][Math.min(4, j)]]), Sn, { fn: scaly() }); }), Sn[0]);
  const T = N[N.length - 1], U = N[N.length - 2];
  if (hd) lay(img, part((q) => { const mx = (T[0] * 1.3 + U[0] * 0.7) / 2 - 0.5, my = (T[1] + U[1]) / 2 + 0.6; blob(q, mx, my, hd, 5.4, Sn, { a: Math.atan2(U[0] - T[0], T[1] - U[1]) * 40, fn: (x, y, l, u, v) => { const d = Math.abs(u - 0.18); if (d < 0.42 && v > -0.75) return (Math.floor(y) & 1) && d < 0.3 ? X.toadB[2] : X.toadB[3]; if (u < -0.45 && v > -0.25 && v < 0.3) return E.gold[3]; return tone(Sn.slice(1), l, 0.05); } }); }), Sn[0]);
  lay(img, part((q) => stamp(q, head, seP, Math.round(T[0]) - 4, Math.round(T[1]) - 5)), Sn[0]);
  tongue(img, Math.round(T[0]) + 8, Math.round(T[1]) + (o.open ? 0 : 0), o.t || 0);
}
function serpent(i, o = {}) {
  const img = cel(), ph = (i / 8) * Math.PI * 2, S = o.run ? 40 : 24, am = o.run ? 2.5 : 1.7;
  // its length on the floor, seen a little from above: waves run back along it as fast as it goes forward, so every coil stays where it lies
  const y = (x) => GY - 4.8 + Math.sin((x / S) * Math.PI * 2 + ph) * am - (o.run ? 0.6 : 0), Q = []; for (let x = -17; x <= 3; x += 2.5) { const t = (x + 17) / 20; Q.push([OX + x, y(x), lerp(0.7, 2.9, Math.min(1, t * 1.7))]); }
  lay(img, part((q) => limb(q, Q, Sn, { fn: scaly() })), Sn[0]);
  const s = wave(i, 8, 0.1), s2 = wave(i, 8, -0.05);
  if (o.run) rear(img, [OX + 3, y(3)], [[OX + 6, GY - 7 + s * 0.5], [OX + 7, GY - 11 + s * 0.8], [OX + 11, GY - 14 + s2 * 1.2]], 2.8, SE_HEAD, { t: i > 4 ? 2 : 0 });
  else rear(img, [OX + 4, GY - 4.4], [[OX + 7 + s * 0.4, GY - 8], [OX + 5 + s * 0.6, GY - 13], [OX + 7 + s2 * 0.8, GY - 18]], 3.6, SE_HEAD, { t: 0 });
  return ink(img);
}
function serpentSit(i, o = {}) {
  const img = cel(), s = wave(i, 8, 0), s2 = wave(i, 8, -0.12), s3 = wave(i, 8, -0.24), br = [0, 0, 0.3, 0.5, 0.5, 0.3, 0, 0][i];
  // two coils laid one on the other, the tail's end twitching out from under them
  lay(img, part((q) => limb(q, [[OX - 6, GY - 2.4, 1.8], [OX - 11, GY - 2, 1.3], [OX - 14, GY - 2.6 - s3, 0.9], [OX - 16, GY - 4.5 - s3 * 2, 0.6]], Sn, { fn: scaly() })), Sn[0]);
  const ring = (cx, cy, rx, ry, r) => { for (const half of [0, 1]) lay(img, part((q) => { const P0 = []; for (let k = 0; k <= 8; k++) { const a = Math.PI + (half ? -1 : 1) * (k / 8) * Math.PI; P0.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, r]); } limb(q, P0, Sn, { fn: scaly() }); }), Sn[0]); };
  ring(OX - 1, GY - 4.2, 7, 1.5, 2.6); ring(OX - 1, GY - 7.4 - br, 4.6, 1.1, 2.3);
  const k = o.k || 0; rear(img, [OX - 2, GY - 9 - br], o.N || [[OX - 3 + s * 0.8, GY - 13 - br], [OX - 2 + s2 * 1.4, GY - 17 - br], [OX + 2 + s3 * 1.6, GY - 21 - br]], o.hd ?? 4.6, o.head || SE_HEAD, { t: o.t ?? [0, 2, 3, 2, 0, 0, 0, 1][i], open: o.open });
  return ink(img);
}
const spit = (img, L0) => { for (const [x, y, r] of L0) { blob(img, x, y, r, r, [E.carpet[4]]); } return img; };
const SERPENT = { dur: 3, stride: 24, frames: N8.map((i) => serpent(i)),
  acts: { run: { dur: 3, stride: 40, frames: N8.map((i) => serpent(i, { run: 1 })) },
    crouch: { dur: 6, frames: [serpentSit(0, { N: [[OX - 6, GY - 11.6], [OX - 7, GY - 14], [OX - 2, GY - 15.4]], hd: 3.4, t: 0 })] },
    idle: { dur: 9, frames: N8.map((i) => serpentSit(i)) },
    bite: { dur: 4, frames: [serpentSit(0, { N: [[OX - 5, GY - 13], [OX - 8, GY - 17], [OX - 5, GY - 21]], hd: 5.4, head: SE_OPEN, open: 1, t: 0 }), serpentSit(0, { N: [[OX + 1, GY - 12], [OX + 7, GY - 12], [OX + 12, GY - 11]], hd: 0, head: SE_OPEN, open: 1, t: 2 })] },
    pounce: { dur: 5, frames: [0, 1].map((k) => { const img = cel(), Q = []; for (let j = 0; j <= 9; j++) { const t = j / 9; Q.push([OX - 17 + t * 22, GY - 6 - t * 4 + Math.sin(t * 7 + k * 2.4) * 2.4, lerp(0.7, 2.8, Math.min(1, t * 1.7))]); } lay(img, part((q) => limb(q, Q, Sn, { fn: scaly() })), Sn[0]); rear(img, [OX + 5, GY - 10], [[OX + 8, GY - 11], [OX + 11, GY - 12 - k]], 4, SE_OPEN, { open: 1, t: 0 }); return ink(img); }) },
    spit: { dur: 4, frames: [serpentSit(0, { N: [[OX - 4, GY - 13], [OX - 6, GY - 18], [OX - 2, GY - 22]], hd: 5.6, t: 0 }), serpentSit(0, { N: [[OX - 2, GY - 13], [OX + 1, GY - 17], [OX + 6, GY - 20]], hd: 5.2, head: SE_OPEN, open: 1, t: 0 })] } },
  icon: icon((q) => { blob(q, 5.5, 9.5, 5.4, 6, Sn, { fn: (x, y, l, u, v) => (Math.abs(u - 0.1) < 0.4 ? (y & 1 ? X.toadB[2] : X.toadB[3]) : u < -0.45 && v < 0.3 && v > -0.2 ? E.gold[3] : tone(Sn.slice(1), l, 0.05)) }); lay16(q, SE_HEAD, seP, 1, 1); ln(q, [[13, 6], [14, 6]], E.carpet[4]); }) };
function lay16(q, rows, p, x, y) { const t = new Img(16, 16); stamp(t, rows, p, x, y); for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) if (q.a(i, j) && !t.a(i, j) && (t.a(i, j - 1) || t.a(i - 1, j))) q.px(i, j, Sn[0]); q.blit(t, 0, 0); }

// ---------------------------------------------------------------- Grave Hand
const Pl = [Z.fleshB[1], Z.fleshB[2], Z.fleshB[2], Z.fleshB[3]], Dk = Z.fleshB[0], haP = pal('abcd', Pl, 'n', Z.rot[1], 'N', Z.fleshB[1], 'r', Z.rot[2], 'q', Z.rot[1], 'w', Z.bone[3], 'v', Z.bone[2], 'u', Z.bone[1]);
// its fingers from the far one, which reaches furthest, to the near: knuckle, resting tip, the two bones, girth. Each arches clear
// of the next, so the wall is seen between them
const DIG = [[[4.4, -15.4], [16.5, 0], 8.4, 15.4, 0.95], [[4.6, -13.4], [11.2, 0], 6.4, 12.4, 1], [[3.8, -11.4], [6.2, 0], 4.8, 10, 1.1], [[2, -9.6], [0.8, 0], 3.8, 7.8, 1.1]];
function hand(i, o = {}) {
  const img = cel(), ph = i / 8, up = o.up || 0, bob = (o.bob ?? (o.run ? [0, -1, -2, -1, 0, -1, -2, -1] : [0, -1, -1, 0, 0, -1, -1, 0])[i]) + (o.low ?? 0), ox = OX - 4 + (o.dx || 0), oy = GY - up;
  const digit = (A, F, l1, l2, r, c = Pl) => { const K1 = o.flat ? [(A[0] + F[0]) / 2, (A[1] + F[1]) / 2 - o.flat] : ik(A, F, l1, l2, 1), M = [lerp(K1[0], F[0], 0.5) + 0.7, lerp(K1[1], F[1], 0.5)];
    const d0 = part((q) => { limb(q, [[...A, r + 0.3], [(A[0] + K1[0]) / 2, (A[1] + K1[1]) / 2, r - 0.05], [...K1, r + 0.25], [...M, r - 0.05], [F[0], F[1] - 1, r - 0.2]], c, { b: 0.06 }); const d = [F[0] - M[0], F[1] - M[1]], n = Math.hypot(...d) || 1; q.px(F[0] + 0.6, F[1] - 1.4, Z.rot[2]); q.px(F[0] + 0.6 + d[0] / n, F[1] - 0.4, Z.bone[1]); });
    // its edge is drawn only where it stands clear of the back of the hand, which it grows out of
    const back = img.crop(0, 0, W, H); lay(img, d0, Dk); for (let y = 0; y < H; y++) for (let x = 0; x < A[0] + 1.5; x++) if (!d0.a(x, y) && back.a(x, y) && y < A[1] + 1.5) img.px(x, y, back.get(x, y)); };
  const foot = (j) => { const [A, T] = DIG[j], st = o.tips ? o.tips(j, i) : o.run ? bound(ph + [0, 0.5, 0, 0.5][j], 42, 0.2, 5.6, 1.6) : step(ph + [0, 0.5, 0, 0.5][j], 20, 0.45, 4.6); return [[ox + A[0], oy + A[1] + bob], [ox + T[0] + st[0], GY - 0.6 + st[1]]]; };
  const far = [Dk, Pl[0], Pl[1], Pl[1]];
  // the thumb, on the far side, braced back
  { const st = o.tips ? o.tips(4, i) : o.run ? bound(ph + 0.25, 42, 0.18, 3, 0) : step(ph + 0.25, 20, 0.45, 2.6), A = [ox - 3, oy - 8.4 + bob], F = [ox - 4.6 + st[0], GY - 0.6 + st[1]]; digit(A, F, 3.8, 5.6, 1.25, far); }
  for (const j of [0, 1]) { const [A, F] = foot(j); digit(A, F, DIG[j][2], DIG[j][3], DIG[j][4], j ? Pl : far); }
  // the back of the hand: a short slab of cold flesh, highest at its knuckles, its cords standing out to them, and the stump of the
  // wrist it was cut off at
  const wx = ox - 5 + (o.wx || 0), wy = oy - 10.4 + bob + (o.wy || 0);
  lay(img, part((q) => { limb(q, [[wx, wy, 3], [wx + 2, wy - 0.4, 3.4], [ox + 0.6, oy - 11.8 + bob, 4.4], [ox + 3.4, oy - 13 + bob, 3.5]], Pl, { b: 0.04 }); ln(q, [[ox - 3, oy - 11.4 + bob], [ox + 3, oy - 12.6 + bob]], Pl[0]); ln(q, [[ox - 3, oy - 9 + bob], [ox + 2, oy - 9.8 + bob]], Pl[0]); ln(q, [[ox - 2, oy - 13.6 + bob], [ox + 3, oy - 14.8 + bob]], Pl[3]); }), Dk);
  // the grave-cuff: a rag of black sleeve, a torn edge of lace, dried blood where it ends
  lay(img, part((q) => { limb(q, [[wx - 1.2, wy + 2.4, 1.3], [wx - 1, wy - 2.8, 1.2]], [K.linen[1], K.linen[2], K.linen[3]]); limb(q, [[wx - 3, wy + 2.6, 1.6], [wx - 2.8, wy - 3, 1.5]], [K.black[1], K.black[3], K.black[4]]); const fl = wave(i, 8, -0.2) > 0 ? 1 : 0; ln(q, [[wx - 4, wy + 3], [wx - 4 - fl, wy + 5.4]], K.black[3]); ln(q, [[wx - 2, wy + 4], [wx - 2 - fl, wy + 5.6]], K.black[3]); }), Dk);
  for (const j of [2, 3]) { const [A, F] = foot(j); digit(A, F, DIG[j][2], DIG[j][3], DIG[j][4]); }
  return ink(img);
}
const drum = (j, i) => { const k = [6, 4, 2, 0, -9][j], d = (i - k + 8) % 8; return j < 4 && d < 2 ? [0.5, d ? -1.6 : -3.4] : [0, 0]; };
const HAND = { dur: 3, stride: 20, frames: N8.map((i) => hand(i)),
  acts: { run: { dur: 3, stride: 42, frames: N8.map((i) => hand(i, { run: 1 })) },
    crouch: { dur: 6, frames: [hand(0, { low: 4, bob: 0, wy: -2, tips: (j) => [[-2, 0], [-1, 0], [0, 0], [1, 0], [0, 0]][j] })] },
    idle: { dur: 6, frames: N8.map((i) => hand(i, { tips: drum, bob: [0, 0, 0, 0, -1, -1, 0, 0][i] })) },
    bite: { dur: 4, frames: [hand(0, { low: 0, up: 3, bob: -3, wy: 4, tips: (j) => [[1, -13], [2, -10], [3, -6], [3, -2], [0, 0]][j], flat: 1.6 }), hand(0, { low: 0, up: 0, bob: 1, dx: 3, wy: -4, tips: (j) => [[-1, 0], [-2.5, 0], [-5, 0], [-4, 0], [2, 0]][j] })] },
    pounce: { dur: 5, frames: [hand(0, { low: 0, up: 5, bob: 0, wy: 3, tips: (j) => [[2, -17], [3, -13], [4, -9], [5, -5], [1, -1]][j], flat: 1.4 }), hand(0, { low: 0, up: 4, bob: 0, wy: 0, tips: (j) => [[1, -11], [2, -9], [3, -6], [3, -3], [1, -1]][j], flat: 2 })] },
    grasp: { dur: 5, frames: [0, 1, 2, 3].map((k) => hand(0, { low: 0, up: 0, bob: k & 1 ? 1 : 0, wy: -6 - (k & 1), wx: k > 1 ? 1 : 2, tips: (j) => [[-1, 0], [-2.5, 0], [-5, 0], [-4, 0], [2, 0]][j].map((v, n) => (n ? v : v - (k & 1))) })) } },
  icon: icon((q) => stamp(q, `
    ...dc..dc.....
    ...dcbdcb.dc..
    .dcdcbdcb.dcb.
    .dcbcbdcbdcb..
    .dcbdcdccdcb..
    ..dcdcdccccb..
    ..dcddcdccc..d
    ..ddddddccb.dc
    ..ddddddccbdcb
    ...ddddcccccb.
    ...cdddcccbb..
    ....cddccbb...
    ...LLlLLlLl...
    ...KkKkKkkk...`, { ...haP, d: Pl[3], c: Pl[2], b: Pl[1], L: K.linen[4], l: K.linen[3], K: K.black[4], k: K.black[3] }, 1, 1)) };

// ---------------------------------------------------------------- Sworn Skeleton: he changed sides, and wears a scrap of petrol cloth to prove it
const Bo = D.bone, St = P.steel, Co = P.coat, skP = pal('abcdef', Bo, 'm', D.marrow[1], 'k', INK, 'o', Z.eyeGlow, 'y', Z.eye, 'h', E.iron[2], 'i', E.iron[3], 'I', E.iron[4], 'J', E.iron[5], 'g', E.gold[3], 'r', B2r());
function B2r() { return P.rust[1]; }
const SK_HEAD = R(`
  ...IJJJi...
  ..IJJiiih..
  .IJJiiiihh.
  .IJiiiiiihh
  gggggggggggh
  .deeffffee.
  .defmmfmme.
  .cdemoemoy.
  ..ddeefkee.
  ..ccefcfce.
  ...cdeeed..`);
const SK_JAW = R(`
  ..bcfcfce.
  ...bcddd..`);
const boneL = (q, A, F, r, c) => limb(q, [[A[0], A[1], r + 0.4], [(A[0] + F[0]) / 2, (A[1] + F[1]) / 2, r - 0.15], [F[0], F[1], r + 0.35]], c);
const saber = (img, x, y, a, l = 15) => { const u = [Math.cos(rad(a)), Math.sin(rad(a))], n = [-u[1], u[0]]; return lay(img, part((q) => { for (let yy = Math.floor(y - l - 3); yy <= y + l + 3; yy++) for (let xx = Math.floor(x - l - 3); xx <= x + l + 3; xx++) { const dx = xx + 0.5 - x, dy = yy + 0.5 - y, d = dx * u[0] + dy * u[1], c = dx * n[0] + dy * n[1]; if (d > 1.2 && d < l && Math.abs(c) < (d > l - 2.4 ? (l - d) * 0.55 + 0.2 : 1.15)) { if (Math.abs(d - l * 0.56) < 0.7 && c > 0.3) continue; q.px(xx, yy, c < -0.3 ? St[4] : c < 0.35 ? St[3] : St[1]); } else if (d > 0 && d <= 1.4 && Math.abs(c) < 3) q.px(xx, yy, c < 0 ? P.gold[3] : P.gold[1]); else if (d > -3.2 && d <= 0 && Math.abs(c) < 0.8) q.px(xx, yy, P.leather[3]); } })); };
function skeleton(i, o = {}) {
  const img = cel(), walk = o.walk ?? true, sw = o.run ? 2.4 : 1, ph = i / 8, bob = o.bob ?? (o.run ? [1, 2, 0, -1, 1, 2, 0, -1][i] : walk ? [0, -1, -1, 0, 0, -1, -1, 0][i] : [0, 0, 0, 0, 1, 1, 1, 0][i]), S = 26, up = o.up || 0, hip = [OX - 1 + (o.hx || 0), GY - 13 + bob - up], lean = o.lean ?? 1, nk = [hip[0] + 1 + lean, hip[1] - 9];
  const leg = (phase, far) => { const st = o.feet ? o.feet[far ? 1 : 0] : o.run ? bound(ph + phase, 48, 0.22, 6, 1.6) : step(ph + phase, S, 0.52, 3.8), F = [OX + (far ? 1 : -1) + st[0], GY - 1 + st[1]], A = [hip[0] + (far ? 1.6 : -0.8), hip[1] + 1], An = [F[0] - 0.8, F[1] - 1.2], K1 = ik(A, An, 6, 6.2, 1), c = far ? Bo.slice(0, 4) : Bo.slice(1);
    lay(img, part((q) => { boneL(q, A, K1, 1, c); boneL(q, K1, An, 0.85, c); limb(q, [[F[0] - 1, F[1], 0.85], [F[0] + 2.6, F[1] + 0.2, 0.75]], c); q.px(K1[0] + 0.4, K1[1] - 0.4, c[c.length - 1]); }), Bo[0]); };
  const arm = (far) => { const A = [nk[0] + (far ? 2.4 : -2.6), nk[1] + 1.4], H = o.hands ? o.hands[far ? 1 : 0] : far ? [nk[0] + 5 + (walk ? wave(i) * 1.6 * sw : 0), nk[1] + 8 - (o.run ? 1 : 0)] : [nk[0] - 1 + (walk ? wave(i, 8, 0.5) * 1.4 * sw : 0), nk[1] + 9 - (o.run ? 1 : 0)], c = far ? Bo.slice(0, 4) : Bo.slice(1), K1 = ik(A, H, 4.6, 4.8, far ? -1 : 1); lay(img, part((q) => { boneL(q, A, K1, 0.8, c); boneL(q, K1, H, 0.7, c); blob(q, H[0], H[1], 1.4, 1.4, c); }), Bo[0]); return H; };
  leg(0.5, true); 
  // the far arm carries his little iron-bossed shield before him
  { const H = arm(true); if (!o.noShield) lay(img, part((q) => { blob(q, H[0] + 1.6, H[1] - 0.5, 3.4, 4.7, [E.wood[1], E.wood[2], E.wood[3], E.wood[4]], { fn: (x, y, l, u, v) => (Math.hypot(u, v) > 0.76 ? tone([E.iron[2], E.iron[3], E.iron[4], E.iron[5]], l) : Math.hypot(u + 0.1, v + 0.1) < 0.34 ? E.iron[5] : tone([E.wood[2], E.wood[3], E.wood[4]], l)) }); }), Bo[0]); }
  // spine, pelvis, the ribs with the dark behind them
  lay(img, part((q) => { limb(q, [[hip[0], hip[1], 1], [(hip[0] + nk[0]) / 2 - 0.4, (hip[1] + nk[1]) / 2, 0.9], [nk[0], nk[1], 1]], Bo.slice(1, 5)); }), Bo[0]);
  leg(0, false);
  lay(img, part((q) => stamp(q, `
    bdeedec
    ceemeed
    .cdmdc.`, skP, Math.round(hip[0]) - 3, Math.round(hip[1]) - 1)), Bo[0]);
  lay(img, part((q) => stamp(q, `
    cdeefeed.
    defmefmed
    mdemefmem
    cdeeefeed
    mddmefmmd
    .cdeeeed.
    ..mdmem..`, skP, Math.round(nk[0]) - 4, Math.round(nk[1]))), Bo[0]);
  const wob = o.jaw ?? (walk ? [0, 0, 1, 0, 0, 0, 1, 0][i] : [0, 0, 0, 0, 0, 1, 0, 1][i]), HX = Math.round(nk[0]) - 4 + (o.headx || 0), HY = Math.round(nk[1]) - 12;
  // the scrap of coat cloth tied at his neck, its ends lagging behind the march
  lay(img, part((q) => { const a = wave(i, 8, -0.15), b = wave(i, 8, -0.32); limb(q, [[nk[0] - 2, nk[1] + 0.5, 1.4], [nk[0] - 6, nk[1] + 1.6 + a * 0.8, 1.4], [nk[0] - 9.6, nk[1] + 1.8 + b * 1.8 + (walk ? 0 : 3), 0.9]], Co.slice(1, 5)); }), Co[0]);
  lay(img, part((q) => stamp(q, SK_JAW, skP, HX, HY + 10 + wob)), Bo[0]);
  lay(img, part((q) => stamp(q, o.blink ? SK_HEAD.map((r) => r.replace('moemoy', 'mmemmm')) : SK_HEAD, skP, HX, HY)), Bo[0]);
  lay(img, part((q) => { limb(q, [[nk[0] - 3, nk[1] + 0.4, 1.3], [nk[0], nk[1] + 1.6, 1.4], [nk[0] + 3, nk[1] + 0.6, 1.2]], Co.slice(1, 5)); }), Co[0]);
  if (!o.noSword) { const H = o.hands ? o.hands[0] : [nk[0] - 1 + (walk ? wave(i, 8, 0.5) * 1.4 * sw : 0), nk[1] + 9 - (o.run ? 1 : 0)]; saber(img, H[0] + 0.5, H[1], o.sa ?? (walk ? -118 + wave(i, 8, 0.4) * 5 : -118), o.sl || 15); }
  arm(false);
  if (o.bone) { const [x, y] = o.bone; lay(img, part((q) => { limb(q, [[x - 3, y + 3, 0.8], [x + 3, y - 3, 0.8]], Bo.slice(3)); for (const [a, b] of [[-3, 3], [3, -3]]) { q.px(x + a - 1, y + b, Bo[5]); q.px(x + a, y + b + 1, Bo[4]); q.px(x + a + 1, y + b, Bo[4]); q.px(x + a, y + b - 1, Bo[5]); } })); }
  return ink(img);
}
const SKELETON = { dur: 5, stride: 26, frames: N8.map((i) => skeleton(i)),
  acts: { run: { dur: 3, stride: 48, frames: N8.map((i) => skeleton(i, { run: 1, lean: 4, sa: -138 + wave(i, 8, 0.4) * 7, jaw: [0, 1, 1, 0, 0, 1, 1, 0][i] })) },
    crouch: { dur: 6, frames: [skeleton(0, { walk: false, bob: 4, lean: 4, hx: -1, feet: [[-5, 0], [4, 0]], hands: [[OX - 6, GY - 13], [OX + 7, GY - 13]], sa: -156 })] },
    idle: { dur: 10, frames: N8.map((i) => { const b = [0, 0, 0, 0, 1, 1, 1, 0][i]; return skeleton(i, { walk: false, feet: [[-2, 0], [2, 0]], lean: 0, blink: i === 3, hands: [[OX - 5, GY - 12 + b], [OX + 5, GY - 13 + b]], sa: -112 }); }) },
    bite: { dur: 3, frames: [skeleton(0, { walk: false, bob: 0, lean: -1, feet: [[-4, 0], [2, 0]], hands: [[OX - 7, GY - 25], [OX + 4, GY - 16]], sa: -140 }), skeleton(1, { walk: false, bob: 1, lean: 4, hx: 1, feet: [[-6, 0], [5, 0]], hands: [[OX + 9, GY - 18], [OX, GY - 13]], sa: 8, sl: 17, jaw: 2 }), skeleton(2, { walk: false, bob: 2, lean: 4, hx: 1, feet: [[-6, 0], [5, 0]], hands: [[OX + 7, GY - 11], [OX - 1, GY - 13]], sa: 38, sl: 13, jaw: 1 })] },
    pounce: { dur: 5, frames: [skeleton(1, { walk: false, bob: 0, up: 3, lean: 2, feet: [[-5, -4], [3, -8]], hands: [[OX - 4, GY - 29], [OX + 6, GY - 20]], sa: -128, jaw: 1 }), skeleton(3, { walk: false, bob: 0, up: 3, lean: 4, feet: [[-6, -7], [4, -3]], hands: [[OX + 8, GY - 24], [OX + 1, GY - 17]], sa: -20, jaw: 2 })] },
    spit: { dur: 5, frames: [skeleton(0, { walk: false, bob: 0, lean: -1, feet: [[-3, 0], [2, 0]], noShield: 1, noSword: 1, hands: [[OX - 7, GY - 24], [OX + 6, GY - 18]], bone: [OX - 8, GY - 27] }), skeleton(1, { walk: false, bob: 1, lean: 4, feet: [[-5, 0], [4, 0]], noShield: 1, noSword: 1, hands: [[OX + 9, GY - 19], [OX - 2, GY - 13]], jaw: 1 })] } },
  icon: icon((q) => { limb(q, [[2, 14, 1.6], [7, 15, 2], [12, 14, 1.6]], Co.slice(1, 5)); stamp(q, SK_JAW, skP, 2, 11); stamp(q, SK_HEAD, skP, 2, 1); }) };

export const CRAWLERS = { skeleton: SKELETON, spider: SPIDER, serpent: SERPENT, hand: HAND };
