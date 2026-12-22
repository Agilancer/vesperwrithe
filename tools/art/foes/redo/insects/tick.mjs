// The Blood Tick of the Gallowswood: no bigger than his boot. A little rust-red button of a thing with moss grown over its
// back, two bright beads for eyes and pale nippers far too big for it. Hand-pixelled; its legs are set in the pose.
import { clip, R, LIGHT } from '../_kit.mjs';
import { Z, mk, stamp, line, curveAt, INK } from './_bugs.mjs';
export const K = { w: 5, h: 20 };
const C = Z.centi, RED = Z.vamp, M = Z.mold, T = Z.tusk, S = Z.silk, E = Z.ember;
const P = { a: C[0], b: C[1], c: C[2], d: C[3], e: C[4], f: C[5], l: M[3], m: M[4], n: M[5], o: M[6], k: INK, w: S[3], s: T[1], t: T[2], u: T[3], y: E[3] };
const BODY = {
  level: mk([8, 6], `
    .....o..no....
    ...n.onnon.n..
    ..mnonmnonnnd.
    .lmnnmmnmnmmee
    clmmefmmmefmde
    cdlmeeddmeeddd
    bcddddddddddcd
    bcccddcdddccc.
    .bbccbcccbcc..`, P),
  // sat back on its hind end, the moss on end
  rear: mk([5, 9], `
    ........n.....
    .....n.on.n...
    ...n.onnnone..
    ....nonnmndef.
    ..n.nnmnmdefe.
    ..mnnmnmmefed.
    .lmnmmmddeedd.
    .lmmefmddddcc.
    clmdeeddddcc..
    cddddddddccb..
    bccdddddccb...
    .bbccccbbb....`, P),
  // everything drawn in: a clod of moss with a rust rim, and one bright bead looking out from under it
  tuck: mk([8, 7], `
    .....o.on.....
    ...n.onnoon...
    ..mnonnmnnon..
    .lmnnmnmnnmnm.
    lmmnmmnmmnmmdd
    clmmlmmlmmdkwe
    bcdddcddcddkkd
    .bbcccbcccbcc.`, P),
  peek: mk([8, 7], `
    ..............
    ....no.oon....
    ..n.onnmnnon..
    .mnnnmnmnnmno.
    lmmnmmnmmnmmdd
    clmmlmmlmmmddd
    bcdddcddcdddcc
    .bbcccbcccbcc.`, P),
  // on its back: the belly in three plates, the moss crushed under it
  back: mk([8, 8], `
    ....cddddc....
    ..cddeeeeddc..
    .cdeefdeefedc.
    bcddedcddedcdd
    bccdddcdddcddc
    bbcccbcccbcccb
    .lmmcmmncmmlc.
    ..lmnlmmnlml..
    ....l.ll.l....`, P),
};
const HEAD = mk([1, 4], `
  .dee..
  dfkkf.
  dkkwke
  ckkkkd
  .ckkc.
  ..cc..`, P);
// upside down; and with the lid down, for good
const HEADB = mk([1, 3], `
  ..cc..
  .ckkc.
  ckwkkd
  dkkkke
  dfkkf.
  .dee..`, P), SHUT = mk([1, 3], `
  ..cc..
  .cdde.
  cdeede
  dkkkkd
  .edde.
  ..dd..`, P), WINCE = mk([1, 4], `
  .dee..
  dfeef.
  dkkkke
  cdeedd
  .cddc.
  ..cc..`, P);
// the nippers: two pale hooks with daylight between them; and thrown wide
const JAW = {
  shut: mk([0, 3], `
    .tuu.
    st..u
    s....
    s....
    s....
    st..t
    .stt.`, P),
  wide: mk([0, 4], `
    ....tuu.
    ..tuuu..
    .tu.....
    st......
    s.......
    st......
    .st.....
    ..stttt.
    ....sst.`, P),
};
// feet: [[x of the foot, how high], ...] the four near legs back to front; far legs a step behind them. g: { b (body lift), pose, jaw, look }
// p.ball: swollen, a round red skin [half-width, half-height, where its middle is], the moss a scrap on its crown; p.up: on its back
function ball(st, L, [rx, ry, cx, cy], up) {
  const [X, Y] = st.P([cx, cy]);
  for (let y = Math.floor(Y - ry); y <= Y + ry; y++) for (let x = Math.floor(X - rx); x <= X + rx; x++) {
    const u = (x + 0.5 - X) / rx, v = (y + 0.5 - Y) / ry, d = u * u + v * v; if (d >= 1) continue; const z = Math.sqrt(1 - d), b = (u * LIGHT[0] + v * LIGHT[1] + z * LIGHT[2] + 0.34) / 1.34;
    const seam = Math.abs(u + 0.16 + v * v * 0.2) < 0.55 / rx && v > -0.5 && b > 0.2 && rx > 7, i = b > 0.93 ? 5 : b > 0.72 ? 4 : b > 0.48 ? 3 : b > 0.25 ? 2 : b > 0.08 ? 1 : 0, w = up ? -v : v, rag = [0, 0.14, 0.05, 0.2, 0.09][(x * 3 + 5) % 5];
    L.px(x, y, w < -0.6 - rag * 0.6 + Math.abs(u + 0.12) * 0.42 ? M[Math.max(up ? 3 : 2, Math.min(up ? 4 : 6, 1 + i - ((x * 2 + y) % 5 < 2 ? 1 : 0) + (w < -0.86 ? 1 : 0) + (up ? 2 : 0)))] : RED[Math.max(0, i - (seam ? 1 : 0))]);
  }
  if (!up) for (const [dx, dy] of [[-3, 0], [0, -1], [2, 0]]) L.px(R(X + dx * (rx / 7) - 1), R(Y - ry + dy), M[5]);
}
function paint(st, p) {
  const O = [p.dx || 0, -6 - (p.b || 0)], r = p.pose === 'rear', flat = p.pose === 'back', B = p.ball, C0 = B ? [O[0] + B[2], O[1] + B[3]] : O;
  // a leg from the body to a foot on the floor; a lifted one is given whole, from the body's middle
  const leg = (rx, ry, [fx, fy], far) => st.part((L) => { const a = [O[0] + rx, O[1] + ry], f = [fx + (p.dx || 0), -0.5 - fy], s = fx > rx ? 1 : -1, k = [f[0] - s * 0.6, Math.min(f[1] - 1.6, a[1] - (rx < -4 || rx > 4 ? 1.4 : 0.2))]; line(st, L, [a, k, f], far ? [C[2], C[1]] : [C[4], C[3]]); });
  const lift = (list, far) => (list || []).forEach((P3) => st.part((L) => line(st, L, P3.map(([x, y]) => [O[0] + x, O[1] + y]), far ? [C[2], C[3], C[2]] : [C[4], C[5], C[4]])));
  (p.far || []).forEach((q, i) => leg(-4 + i * 4, 1, q, true)); lift(p.up?.far, true);
  if (B) st.part((L) => ball(st, L, [B[0], B[1], C0[0], C0[1]], p.over), { sep: RED[0] }); else st.part((L) => stamp(st, L, BODY[p.pose || 'level'], [O[0], flat || p.pose === 'tuck' || p.pose === 'peek' ? O[1] + 5 : O[1]]), { sep: C[0] });
  if (p.pose !== 'tuck' && p.pose !== 'peek') {
    const h = p.head ? [O[0] + p.head[0], O[1] + p.head[1]] : r ? [O[0] + 7, O[1] - 4] : flat ? [O[0] + 5, O[1] + 3] : [O[0] + 4, O[1] + 1];
    st.part((L) => stamp(st, L, JAW[p.jaw || 'shut'], [h[0] + (r || p.jaw === 'wide' ? 4 : 3), h[1] - 1]));
    st.part((L) => stamp(st, L, p.face === 'shut' ? SHUT : p.face === 'wince' ? WINCE : flat || p.over ? HEADB : HEAD, h), { sep: C[0] });
  }
  (p.near || []).forEach((q, i) => leg(-5 + i * 3.4, 2, q, false)); lift(p.up?.near, false);
  if (p.bite) st.part((L) => p.bite.forEach((c) => line(st, L, c, T[3])));
  if (p.hit) st.hit(...p.hit);
  return st.done({ body: [O[0] - 8, O[1] - 6, 20, 12], keep: (c) => c === S[3] || c === INK });
}
const FEET = [[-10, 0], [-6, 0], [2.6, 0], [6.4, 0]], FAR = [[-8, 0], [-2, 0], [5, 0]], move = (l, x, y) => l.map((p) => p.map(([a, b], i) => (i ? [a + x * i, b + y * i] : [a, b])));
const rest = (st, f) => paint(st, [{ near: FEET, far: FAR }, { near: FEET, far: FAR, b: 1 }, { near: FEET, far: FAR, b: 1 }, { near: [FEET[0], FEET[1], FEET[2], [7.4, 2]], far: FAR }][f.j]);
// it creeps six tenths of a pixel a tick: a foot on the floor goes back that much, the pairs by turns
const step = (j, o) => { const u = (j + o) % 6; return u < 3 ? [2 - u * 2, 0] : [[-1, 2], [1, 3], [2, 1]][u - 3]; };
const creep = (st, f) => paint(st, { near: FEET.map(([x], i) => { const [a, b] = step(f.j, i % 2 ? 3 : 0); return [x + a, b]; }), far: FAR.map(([x], i) => { const [a, b] = step(f.j, i % 2 ? 0 : 3); return [x + a, b]; }), b: [0, 1, 0, 0, 1, 0][f.j] });
// it sits back on its tail, front legs up and apart, nippers wide, and quivers there before it jumps. Low: still a thing of the floor
const UPN = [[[3, -1], [2.4, -6], [5.4, -10.6]], [[5, 0], [11, 1.6], [15, -1.4]]], UPF = [[[6, -4], [8.4, -8.6], [12.4, -10]]];
const REAR = { pose: 'rear', jaw: 'wide', dx: -2, near: [[-9.5, 0], [-4, 0], [2.4, 0]], far: [[-7, 0], [0, 0]], up: { near: UPN, far: UPF } };
const coil = (st, f) => paint(st, [{ near: FEET, far: FAR, b: -1, dx: -1 }, REAR, { ...REAR, dx: -3, up: { near: move(UPN, -0.5, -0.3), far: move(UPF, 0.5, -0.2) } }, { ...REAR, dx: -2, up: { near: move(UPN, 0.4, 0.2), far: UPF } }, { near: FEET, far: FAR, b: -2, dx: -1, jaw: 'wide', head: [4, -0.6] }][f.j]);
// in the air: everything that can take hold is held out in front
const AIR = { jaw: 'wide', near: [], up: { near: [[[-5, 2], [-9, 4], [-12, 7]], [[-2, 2], [-5, 6], [-8, 8]], [[3, 2], [8, 4], [12, 2]], [[4, 0], [8, -4], [12, -5]]], far: [[[5, 0], [10, -1], [14, -1]]] } };
const hop = (st, f) => paint(st, [{ ...AIR, pose: 'rear', b: 3 }, { ...AIR, b: 4 }, { ...AIR, b: 3, up: { near: [[[-5, 2], [-9, 0], [-12, -2]], [[-2, 3], [-4, 6], [-3, 9]], [[3, 2], [8, 6], [11, 9]], [[4, 0], [9, 0], [13, 3]]], far: [] } }][f.j]);
const leapt = (st, f) => (f.j === 0 ? paint(st, { near: FEET, far: FAR, b: -2 }) : hop(st, { ...f, j: f.j === 1 ? 0 : 2 }));
const land = (st, f) => paint(st, [{ near: [[-11.6, 0], [-7, 0], [4, 0], [8.6, 0]], far: FAR, b: -2 }, { near: FEET, far: FAR }][f.j]);
// hanging by its nippers from his coat, legs hooked in; its middle is where the coat is. It swells as it drinks: a gulp goes down it
const HOLD = { near: [[[2, -2], [6, 0], [9, -2]], [[3, -4], [7, -5], [10, -7]]], far: [[[4, -5], [8, -8], [10, -10]]] };
const latch = (st, f) => paint(st, { pose: 'rear', b: 2 + (f.j === 1 ? 1 : 0), dx: -5, up: { near: [...HOLD.near, [[-3, 2], [-6, 5 + (f.j & 1)], [-5, 8]]], far: HOLD.far }, head: [7, -4 + (f.j === 2 ? 1 : 0)] });
const fed = (rx, ry, cx, cy) => (st, f) => { const g = [0, 0.7, 0.3, 0][f.j]; return paint(st, { ball: [rx + g, ry - g * 0.6, cx, cy], b: 2, dx: -5, up: { near: [...HOLD.near, [[cx, cy + ry * 0.7], [cx - 3, cy + ry], [cx - 2 + (f.j & 1), cy + ry + 3]]], far: HOLD.far }, head: [7, -4 + (f.j === 2 ? 1 : 0)] }); };
// full: a red ball on six short legs that it can hardly see over, rolling from side to side as it goes
const FAT = [10, 8.6, -1, -4], STUB = [[-7, 0], [-3, 0], [2.4, 0], [6, 0]];
const waddle = (st, f) => { const s = [0, 1, 0, -1][f.j]; return paint(st, { ball: [FAT[0], FAT[1], FAT[2] + s, FAT[3] - (f.j & 1)], near: STUB.map(([x], i) => { const u = (f.j + (i % 2 ? 2 : 0)) % 4; return [x + [1.4, 0, -1.4, 0][u], u === 3 ? 1.4 : 0]; }), far: [[-5, 0], [0, 0], [4.4, 0]], head: [6, 0 + (f.j === 3 ? 1 : 0)] }); };
// THE NIP: flat to the floor, drawn back, the nippers open along it; then the whole of it goes forward behind them
const LOW = { b: -2, dx: -6, jaw: 'wide', near: [[-9, 0], [-5, 0], [5, 0], [9.4, 0]], far: [[-7, 0], [-1, 0], [7.6, 0]], head: [6, 0] };
const nip = (st, f) => paint(st, [{ near: FEET, far: FAR, dx: -2, b: -1 }, LOW, { ...LOW, dx: -7 }, { ...LOW, dx: -8 }, { b: -1, dx: 5, jaw: 'shut', near: [[-12, 0], [-8, 0], [1, 0], [5, 0]], far: [[-11, 0], [-5, 0], [3, 0]], head: [6, 1], bite: [[[15, -10], [18, -11]], [[15, -1.4], [18, -1]]], hit: [[13, -5], [13, -5], 5] }, { b: -1, dx: 5, jaw: 'shut', near: [[-11, 0], [-7, 0], [1, 0], [5, 0]], far: [[-10, 0], [-4, 0], [3, 0]], head: [6, 1] }, { dx: 2, near: FEET, far: FAR }][f.j]);
// THE GUARD: a clod of moss, nothing more; now and then a bead looks out to see if he has gone
const tuck = (st, f) => paint(st, { pose: ['tuck', 'peek', 'peek', 'tuck', 'peek', 'tuck'][f.j] });
// turned over by a heavy blow: legs going, and no way up but to rock until it tips
const LEGS = (j, k = 1) => [0, 1, 2, 3].map((i) => { const s = (j + i) % 2 ? 1 : -1, x = -6 + i * 3.6, y = [1, -1, -1, 0][i]; return [[x, y], [x + (i - 1.5) * 1.6 * k, y - 4 * k], [x + (i - 1.5) * 2.4 * k + s * 2 * k, y - 7 * k]]; });
const over = (st, f) => paint(st, [{ pose: 'rear', dx: -1, b: 3, face: 'wince', up: { near: [...UPN, [[-3, 4], [-8, 6], [-10, 4]]], far: UPF } }, ...[0, 1, 2, 3, 4].map((j) => ({ pose: 'back', dx: j % 2 ? 1 : -1, up: { near: LEGS(j) } })), { pose: 'rear', dx: 0, b: 2, near: [], up: { near: move(AIR.up.near, 0, 0) } }, { near: FEET, far: FAR, b: -2 }][f.j]);
const hurt = (st, f) => paint(st, [{ dx: -4, b: 1, pose: 'rear', face: 'wince', jaw: 'wide', near: [[-8, 0], [-3, 0]], up: { near: [[[3, 1], [8, 4], [12, 3]], [[4, -2], [9, -3], [12, -6]]] } }, { dx: -4, b: -2, face: 'wince', near: [[-11, 0], [-6, 0], [4, 0], [8, 0]], far: FAR }, { dx: -1, b: 0, near: FEET, far: FAR }][f.j]);
const hurtF = (st, f) => paint(st, [{ ball: [11.4, 7.2, -2, -3], near: STUB, far: [], head: [7, -1], face: 'wince', jaw: 'wide' }, { ball: [9, 9.6, -1, -5], near: STUB, far: [], head: [6, -1], face: 'wince' }, { ball: FAT, near: STUB, far: [[-5, 0], [0, 0], [4.4, 0]], head: [6, 0] }][f.j]);
// tossed, over and over; it comes down on its back, bounces once on the moss, and the legs fold in one after another
const fall = (st, f) => paint(st, [{ pose: 'rear', b: 3, face: 'wince', jaw: 'wide', up: { near: [...UPN, [[-3, 4], [-8, 6], [-10, 4]]], far: UPF } }, { pose: 'back', b: 3, face: 'shut', up: { near: LEGS(0) } }, { pose: 'back', b: 4, face: 'shut', up: { near: LEGS(1) } }][f.j]);
const FOLD = [[[-6, 1], [-6.4, -3], [-4.4, -4]], [[-2, -1], [-2.4, -5], [-0.4, -5]], [[1.8, -1], [2.2, -5], [4, -4.4]], [[5.4, 0], [6.4, -3], [8, -2]]];
const half = (n) => LEGS(1, 0.8).map((l, i) => (i < n ? FOLD[i] : l));
const death = (st, f) => paint(st, [{ pose: 'back', b: -0.4, face: 'shut', up: { near: LEGS(0, 1.1) } }, { pose: 'back', b: 2, face: 'shut', up: { near: LEGS(1) } }, { pose: 'back', face: 'shut', up: { near: LEGS(0, 0.9) } }, { pose: 'back', face: 'shut', up: { near: half(1) } }, { pose: 'back', face: 'shut', up: { near: half(3) } }, { pose: 'back', face: 'shut', up: { near: FOLD } }, { pose: 'back', face: 'shut', jaw: 'shut', up: { near: FOLD.map((l) => l.map(([x, y], i) => [x, y + (i ? 0.6 : 0)])) } }][f.j]);
const KICK = (j, k = 1) => [-5, -1, 3, 6].map((x, i) => { const s = (j + i) % 2 ? 1 : -1; return [[x, -10 + Math.abs(x) * 0.4], [x + (i - 1.5) * k, -13 * (k * 0.3 + 0.7)], [x + (i - 1.5) * 1.6 * k + s * 1.4 * k, -15.4 * (k * 0.3 + 0.7)]]; });
const roll = (b, sq, k) => ({ over: true, b, ball: [FAT[0] + sq, FAT[1] - sq, -1, -2.4 + sq], up: { near: k }, head: [7, -1 + sq], face: 'shut' });
const fallF = (st, f) => paint(st, [{ ball: [9.6, 9, -1, -4], b: 3, head: [6, -4], face: 'wince', jaw: 'wide', up: { near: [[[2, 4], [6, 6], [9, 5]], [[-4, 4], [-7, 7], [-9, 5]]] } }, roll(3, 0, KICK(0)), roll(4, 0, KICK(1))][f.j]);
const deathF = (st, f) => paint(st, [roll(0, 1.8, KICK(0, 1.1)), roll(2, -0.4, KICK(1)), roll(0, 0.8, KICK(0, 0.9)), roll(0, 0, KICK(1, 0.7)), roll(0, 0.6, KICK(0, 0.45)), roll(0, 0.4, KICK(1, 0.25)), roll(0, 0.6, KICK(1, 0.2))][f.j]);
export function bakeKind() {
  const c = (n, k, dur, fn, o) => clip(K, n, k, dur, fn, o);
  return { clips: {
    idle: c('idle', 4, [16, 8, 14, 6], rest, { loop: true }), walk: c('walk', 6, 3, creep, { loop: true, speed: 0.6 }), attack: c('attack', 5, [4, 5, 6, 5, 4], coil),
    hop: c('hop', 3, [7, 7, 30], hop), jump: c('jump', 3, 6, leapt), land: c('land', 2, [4, 5], land),
    latch: c('latch', 4, [8, 5, 6, 6], latch, { loop: true }), latch2: c('latch2', 4, [8, 5, 6, 6], fed(6.4, 6, -2.4, -1), { loop: true }), latch3: c('latch3', 4, [8, 5, 6, 6], fed(8.6, 7.8, -4.4, 0.4), { loop: true }), fat: c('fat', 4, 7, waddle, { loop: true }),
    nip: c('nip', 7, [4, 7, 8, 7, 4, 5, 8], nip, { live: [4] }), tuck: c('tuck', 6, [4, 14, 10, 12, 8, 6], tuck), flip: c('flip', 8, [5, 7, 7, 7, 7, 7, 5, 5], over),
    hurt: c('hurt', 3, [3, 4, 3], hurt), hurtF: c('hurtF', 3, [3, 4, 4], hurtF), fall: c('fall', 3, 4, fall, { loop: true }), fallF: c('fallF', 3, 4, fallF, { loop: true }), death: c('death', 7, [3, 4, 4, 5, 5, 6, 22], death), deathF: c('deathF', 7, [3, 4, 4, 5, 5, 6, 22], deathF),
  }, shots: {} };
}
