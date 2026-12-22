// The Marionette (the Household), remade from scratch. A wooden puppet as tall as a man, hung from a control cross that
// floats over it: turned limbs pinned on ball joints, one leg and one arm in wine and the others in bone, a quartered
// tunic with a dagged hem, a pleated ruff, a peg of a neck, a long nose, a hinged jaw and one wide painted eye that never
// shuts. Its wrists, its crown and a knee are held up by the strings and everything else hangs and comes after. The rag at
// its hip is cloth the game hangs on it (src/foes/redo/marionette.js).
import { clip, sculpt, smear, arc, joint, lathe, angOf, ikp, add, dir, mix, dim, grid, R, PAL } from '../_kit.mjs';
import { STEP, LIFT, T, puff, xf, hung, cross, trace } from './_doll.mjs';

const K = { w: 7, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const WOOD = [...G.birch, D.parch[4]], WINE = [...G.wine], BONE = D.bone, BLK = G.black, BRASS = G.brass, RED = G.plume, STR = G.black[6], DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const HP = { 1: WOOD[1], 2: WOOD[2], 3: WOOD[3], 4: WOOD[4], 5: WOOD[5], 6: WOOD[6], k: BLK[1], K: BLK[3], h: BLK[4], w: BONE[5], b: BLK[0], o: RED[3], r: RED[2], c: WOOD[2], t: BONE[4], g: BONE[2] };
// the head, carved four times: [picture, the socket its neck is pegged in, the crown its string is tied to]
export const HEADS = {
  level: [grid([
    '....kkkkkk......', '..kkKhhKkkk.....', '.kKhKKkkkkkk....', '.kKKkkk4566.....', 'kKkkk455c566....', 'kkkk4kkkkk55....', 'kk3345wwwk55....', '.k3245wwbb5665..', '.k2345wwbb556665', '..234c3ww4555554',
    '..23oo45554333..', '..23oorrrrrr....', '..232rttttr5....', '...2324554r4....', '....2334445.....'].join('\n'), HP), [6, 14], [6, 0]],
  back: [grid([
    '....kkkkk.......', '..kkKhhkk44.....', '.kKhhKkkk4555.66', '.kKhKkkk45556665', 'kKKKkkkk4kkkk665', 'kKKkkk44kwwbk65.', 'kkKkk344kwwbb55.', 'kkkk3344cwwww5..', '.kk334445555554.', '.k2344oo5555rr4.', '..2334oo55rrtt..', '..22334455rtr4..', '...22334455554..', '.....22334443...'].join('\n'), HP), [8, 13], [5, 0]],
  fwd: [grid([
    '.....kkkkkkk....', '...kkKKhhKkkk...', '..kKKhKKkkkkkk..', '.kKKKkkkkkk45...', '.kkkkkkkk4556...', 'kkkkk445kkkk66..', '.kk33445kwwk56..', '.k23344cwwbb56..', '..2234oo5wbb566.', '..22334oo4555566', '...2233rrr445556', '....2232ttrr4445', '.....2223444.44.', '......222334....'].join('\n'), HP), [4, 12], [8, 0]],
  down: [grid([
    '....233kkkkk....', '..2233433kkKkk..', '.23334433kkKKkk.', '.2234444c4kkhKkk', '223rr44wwkkkhKkk', '23ttr4wwwkk4kKkk', '23ttr4bbwk54kkkk', '.2rr44bbkk55kkk.', '..254455555kkk..', '...4555555kk....', '....455.........', '....455.........', '.....5..........'].join('\n'), HP), [2, 4], [15, 5]],
};
const RUFF = grid(['.wt.wt.wt.t.', 'wtgwtgwtgwtg', 'tggtggtggtgg', '.g..gg..gg..'].join('\n'), HP), BEAD = (W) => grid(['.56.', '5643', '5432', '.32.'].join('\n'), { 2: W[2], 3: W[3], 4: W[4], 5: W[5], 6: W[6] });
const NEAR = BEAD(WOOD), FAR = BEAD(dim(WOOD, 2)), LEG = [12, 12], ARM = [8, 8], lr = (a, b, t) => a + (b - a) * t;

const base = () => ({ hip: [0, -24], sh: [0, -37], nh: [12, -34], fh: [-9, -32], nf: [3, -3], ff: [-4, -3], face: 'level', head: [0, 0], cross: [1, -80], ca: 0, ha: [0, 0], fa: [90, 90], hem: 0 });
function paint(st, f, p) {
  const { P } = st, j = f.j, X = xf(p), til = p.tilt || 0;
  // ---- one turned piece of a limb between two pins
  const turned = (L, a, b, w0, w1, Rp) => { const A = P(a), B = P(b), n = Math.hypot(B[0] - A[0], B[1] - A[1]); sculpt(L, joint(A, angOf(A, B), 3).pts(lathe([[0, w0 * 0.7], [n * 0.3, w0], [n * 0.7, lr(w0, w1, 0.6)], [n, w1 * 0.8]])), Rp, { bevel: 1.9, base: 0.52, contrast: 0.56 }); };
  const bead = (L, q, far) => st.stamp(L, far ? FAR : NEAR, [2, 2], q);
  const armOf = (far) => ikp(X(add(p.sh, far ? [3, 2] : [-2, 2])), X(far ? p.fh : p.nh), ARM[0], ARM[1], (far ? p.fb : p.ab) ?? 1), legOf = (far) => ikp(X(add(p.hip, far ? [2, 0] : [-1.5, 0])), X(far ? p.ff : p.nf), LEG[0], LEG[1], far && p.splay ? 1 : -1);
  const na = armOf(false), fa = armOf(true), nl = legOf(false), fl = legOf(true);
  const arm = (k, far) => (L) => {
    const Rp = far ? dim(WINE, 1) : BONE, W = far ? dim(WOOD, 2) : WOOD, r = X(add(p.sh, far ? [3, 2] : [-2, 2]));
    turned(L, r, k.mid, 2.3, 2, Rp); turned(L, k.mid, k.end, 2.1, 1.7, Rp); bead(L, r, far); bead(L, k.mid, far);
    const J = joint(P(k.end), til + p.ha[far ? 1 : 0], 6);   // the hand hangs from the wrist
    sculpt(L, J.pts([[-0.6, -1.4], [2.4, -2.1], [5.4, -1.7], [6.4, -0.2], [5.4, 1.5], [2, 1.9], [-0.6, 1.4]]), W, { bevel: 1.8, base: 0.56, contrast: 0.5 }); const t0 = J.at(1.6, -1.6).map(R), t1 = J.at(4, -3).map(R), c0 = J.at(4, 0).map(R), c1 = J.at(6, 0.2).map(R); L.line(t0[0], t0[1], t1[0], t1[1], W[4]); L.line(c0[0], c0[1], c1[0], c1[1], W[2]);
  };
  const leg = (k, far) => (L) => {
    const Rp = far ? dim(BONE, 2) : WINE, S = far ? dim(G.hide, 1) : G.hide, r = X(add(p.hip, far ? [2, 0] : [-1.5, 0]));
    turned(L, r, k.mid, 2.7, 2.2, Rp); turned(L, k.mid, k.end, 2.3, 1.8, Rp); bead(L, k.mid, far);
    sculpt(L, joint(P(k.end), til + p.fa[far ? 1 : 0], 6).pts([[-2.8, -1.6], [-2.8, 2.8], [4.6, 2.8], [7.2, 1.2], [6.6, 0.4], [3.4, 0], [1.6, -1.8]]), S, { bevel: 2, base: 0.5, contrast: 0.6 }); const b = P(add(k.end, [1, 0])).map(R); if (!far) L.px(b[0], b[1], BRASS[5]);
  };
  const sep = { sep: BLK[0] }, tie = p.over ? null : cross(st, p.cross, p.ca, 14, WOOD, RED, BRASS), H = HEADS[p.face];
  st.part(leg(fl, true)); st.part(arm(fa, true), sep);
  // ---- the tunic: four quarters, wine and bone, belted, its hem cut in dags that swing after it
  const hip = P(X(p.hip)), sh = P(X(p.sh)), JT = joint(hip, angOf(hip, sh), 3), n = Math.hypot(sh[0] - hip[0], sh[1] - hip[1]), h = p.hem;
  st.part((L) => {
    sculpt(L, JT.pts([[n + 1, -4.6], [n + 1.8, 0], [n + 0.6, 4.6], [n - 4, 5.2], [4.4, 3.4], [0, 4.8], [-6, 6.4 + h], [-3, 3.6 + h], [-7, 1.2 + h], [-3.2, -1 + h], [-6.4, -4.4 + h], [-1, -4.8], [4.4, -3.2], [n - 4, -4.8]]), WINE, { bevel: 2.4, base: 0.44, contrast: 0.5, fn: (x, y, v) => {
      const [s, t] = JT.st(x, y); if (Math.abs(s - 4.2) < 1) return { c: t > 0.4 && t < 2.4 ? BRASS[s > 4.2 ? 6 : 4] : BLK[2] };
      const bone = (s > 4.2) !== (t > 0.2); return bone ? { c: BONE[Math.min(3, Math.max(1, Math.floor(v * 5.4)))] } : s > 4.2 ? v - 0.12 : v;
    } });
    for (const s of [6.6, 9, 11.4]) if (s < n) { const q = JT.at(s, 1.6).map(R); L.px(q[0], q[1], BRASS[6]); L.px(q[0], q[1] + 1, BRASS[3]); }
  }, sep);
  st.part(leg(nl, false), sep);
  // ---- the peg of its neck, the ruff, the head
  const nk = JT.at(n + 2, 0.4), up = p.lie ? [4, 3] : dir(til + 180), top = add(add(nk, up, p.lie ? 1 : 4), p.head);
  st.part((L) => { for (const [o, c] of [[-1, WOOD[5]], [0, WOOD[4]], [1, WOOD[2]]]) L.line(R(nk[0]) + (p.lie ? 0 : o), R(nk[1]) + (p.lie ? o : 0), R(top[0]) + (p.lie ? 0 : o), R(top[1]) + (p.lie ? o : 0), c); }, sep);
  if (!p.lie) st.part((L) => L.blit(RUFF, R(nk[0]) - 6, R(nk[1]) - 2), sep);
  st.part((L) => L.blit(H[0], R(top[0]) - H[1][0], R(top[1]) - H[1][1]), sep);
  if (p.lie) st.part((L) => L.blit(RUFF.crop(0, 0, 8, 4), R(nk[0]) - 3, R(nk[1]) - 2), sep);
  st.part(arm(na, false), sep);
  // ---- what it throws up; the blow; the strings
  const hipN = X(add(p.hip, [-1.5, 0]));
  if (p.dust) st.part((L) => { for (const [x, i] of [[Array.isArray(p.dust) ? p.dust[0] : -p.dust, 0], [Array.isArray(p.dust) ? p.dust[1] : p.dust, 4]]) puff(L, P([x, -1]), p.thin ? 4 : 6, j + i, DUST); });
  if (f.live) { if (p.stomp) st.hit([-p.stomp + 9, -9], [p.stomp - 9, -9], 9); else { st.hit(nl.mid, add(nl.end, [1, 0]), 6); if (p.arc) st.hit([17, -20], [21, -20], 8); } } else st.aim(X([6, -30]));
  const crown = add(top, [H[2][0] - H[1][0], H[2][1] - H[1][1]]), W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], tied = p.over ? cross(st, p.cross, p.ca, 14, WOOD, RED, BRASS) : tie, b = p.bow || {};
  const S = p.cut ? [-0.9, 0, 0.45, 0.9].map((t, i) => ({ a: tied(t), b: add(tied(t), [[-1, 8], [1, 5], [-1, 9], [2, 6]][i]), bow: [i & 1 ? 1 : -1, 0] })) : [
    { a: tied(0.94), b: na.end, bow: b.n, behind: true }, { a: tied(0), b: W(crown), bow: b.c, skip: 12 }, { a: tied(0.5), b: nl.mid, bow: b.k, behind: true }, { a: tied(-0.94), b: fa.end, bow: b.f, behind: true }];
  const d = hung(st.done({ anch: { sash: X(add(p.hip, [-4, 0])) } }), st, S, STR);
  if (p.streak) for (const [x, y, l] of p.streak) for (let i = 0; i < l; i++) { const c = st.P([x, y - i]).map(R); if (!d.F.img.a(c[0], c[1])) d.F.img.px(c[0], c[1], i > l * 0.6 ? G.wine[2] : i > l * 0.3 ? BONE[2] : BONE[4]); }
  if (p.arc) { const L = st.frame.layer(); for (const [a0, a1, w] of [[20, 29, 2], [36, 48, 3], [56, 92, 5]]) smear(L, arc(P(hipN), 25, a0, a1, 10), w, [BONE[3], BONE[3], BONE[4], BONE[5]], { side: 1, hard: true }); trace(d, st, L); }   // broken at its tail, clear of the shoe
  return d;
}

// what it is with nobody holding it: sat down on its own legs, folded forward, its face on the floor
const HEAP = { hip: [-5, -6], sh: [6, -12], nh: [17, -4], fh: [-7, -4], nf: [6, -3], ff: [-19, -3], ha: [84, -84], fa: [90, 60], hem: 0 };
const lerp = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => lr(v, b[i], t)) : lr(a, b, t));
const toHeap = (p, t) => { for (const k of Object.keys(HEAP)) p[k] = lerp(p[k], HEAP[k], t); p.lie = t > 0.7; p.face = p.lie ? 'down' : t > 0.25 ? 'fwd' : p.face; if (p.lie) p.head = [0, (1 - t) * -8]; return p; };
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') {   // it dangles: the bar rocks, a wrist and a knee are plucked, everything else comes after
    const s = T([0, 1, 1, 0, -1, -1], j), l = T([-1, 0, 1, 1, 0, -1], j), tw = j === 4 ? 1 : 0;
    p.sh = [s, -37]; p.hip = [l * 0.7, -24]; p.ca = s * 4 + tw * 6; p.nh = [13 + l * 0.6, -33 - s * 1.5 - tw * 4]; p.fh = [-9 + l * 0.6, -30 + s * 1.5]; p.ha = [-l * 12 - tw * 16, -l * 12]; p.nf = [3, -3 - tw * 2]; p.fa = [90 - tw * 24, 90]; p.hem = -l; p.face = T(['level', 'level', 'fwd', 'fwd', 'level', 'back'], j); p.head = [T([0, 0, 1, 1, 0, 0], j), 0];
  } else if (name === 'walk') {   // jerked along: each knee hauled high on its string and let fall
    const q = (j + 4) % 8, b = T([1, 0, -1, 0, 1, 0, -1, 0], j), sw = STEP[(j + 7) % 8]; p.hip = [0, -24 + b]; p.sh = [2 - sw * 0.5, -37 + b]; p.nf = [2 + 2 * STEP[j], -3 - LIFT[j] * 2.4]; p.ff = [-2 + 2 * STEP[q], -3 - LIFT[q] * 2.4]; p.fa = [90 - LIFT[j] * 8, 90 - LIFT[q] * 8];
    p.nh = [12 - sw * 1.6, -32 - LIFT[q] * 1.4]; p.fh = [-8 + sw * 1.6, -31 - LIFT[j] * 1.4]; p.ha = [sw * 13, -sw * 13]; p.ca = STEP[j] * -4; p.hem = sw * 0.8 - 1; p.face = T(['fwd', 'level', 'level', 'level', 'fwd', 'level', 'back', 'level'], j); p.head = [b > 0 ? 1 : 0, 0];
  } else if (name === 'back') {   // drawn off backwards by the bar, its trunk after it and its hands left toward him; its feet step back under it
    const i = (8 - j) % 8, q = (i + 4) % 8, b = T([1, 0, -1, 0, 1, 0, -1, 0], j), sw = STEP[(i + 1) % 8]; p.hip = [-1, -24 + b]; p.sh = [-4 + sw * 0.5, -37 + b]; p.nf = [2 + 2 * STEP[i], -3 - LIFT[i] * 2]; p.ff = [-3 + 2 * STEP[q], -3 - LIFT[q] * 2]; p.fa = [90 - LIFT[i] * 9, 90 - LIFT[q] * 9];
    p.nh = [11 + sw * 0.8, -33 - LIFT[q]]; p.fh = [-17 + sw, -33 + LIFT[i]]; p.ha = [24 + sw * 8, 20 - sw * 8]; p.cross = [-5, -80]; p.ca = -5 + STEP[j] * 2; p.hem = 1.5 + sw * 0.4; p.face = T(['level', 'level', 'back', 'back', 'level', 'level', 'back', 'back'], j); p.head = [b > 0 ? 1 : 0, 0];
  } else if (name === 'kick') {   // its knee is hauled to its chest and hangs there (held); the string is let go
    const u = T([0.4, 0.8, 1, 0, 0, 0, 0, 0], j), v = T([0, 0, 0, 1, 0.9, 0.4, 0.1, 0], j);
    p.nf = T([[6, -11], [5, -17], [4, -20], [22, -30], [21, -32], [12, -10], [2, -3], [3, -3]], j); p.fa = [T([70, 50, 40, 132, 112, 60, 90, 90], j), 90]; p.hip = [T([-1, -2, -3, 1, 1, 0, 0, 0], j), -24]; p.sh = [T([-2, -4, -6, -6, -5, 1, 2, 1], j), T([-37, -37, -37, -36, -36, -37, -36, -37], j)];
    p.nh = T([[11, -35], [10, -37], [9, -38], [4, -24], [7, -27], [12, -31], [13, -32], [12, -34]], j); p.fh = T([[-12, -34], [-16, -38], [-19, -40], [-20, -43], [-19, -38], [-13, -30], [-9, -30], [-9, -32]], j); p.ha = T([[10, -20], [20, -50], [10, -70], [-40, -130], [-20, -60], [20, 10], [10, 14], [0, 0]], j);
    p.ca = T([6, 12, 16, -12, -9, -4, 0, 0], j); p.cross = [T([1, 0, -1, 2, 2, 1, 1, 1], j), -80]; p.arc = j === 3; p.face = u > 0.7 ? 'back' : v > 0.8 ? 'fwd' : 'level'; p.head = [j === 3 ? 2 : 0, 0]; p.hem = -2 * u + 2 * v; if (j === 3) p.bow = { k: [3, 0] };
  } else if (name === 'drop') {   // the hand above lets go: the bar comes down with it, the strings all slack
    toHeap(p, T([0.35, 0.75, 1, 1], j)); if (j === 2) { p.head = [0, -2]; p.ha = [110, -110]; } p.cross = [T([2, 4, 5, 5], j), T([-75, -65, -56, -58], j)]; p.ca = T([-6, -12, -18, -14], j); p.dust = j === 2 ? [-25, 27] : 0; const b = T([4, 8, 11, 10], j); p.bow = { n: [b, 4], c: [-b, 3], k: [-b * 0.6, 5], f: [-b, 5] };
    if (j === 4) { p.nh = [18, -9]; p.ha = [36, -84]; p.head = [0, -1]; p.ca = -5; p.bow.n = [5, 1]; } else if (j === 5) { p.nh = [17, -6]; p.ha = [70, -84]; p.ca = -16; p.bow.n = [12, 4]; }   // the hand above feels for it: one wrist twitches
  } else if (name === 'up') {   // jerked tight: the wrists and the crown first, the legs last
    toHeap(p, T([0.8, 0.5, 0.18, 0], j)); p.lie = false; p.face = T(['fwd', 'back', 'back', 'level'], j); p.sh = T([[5, -18], [2, -31], [0, -39], [0, -38]], j); p.nh = T([[19, -21], [16, -34], [14, -40], [13, -37]], j); p.fh = T([[-6, -26], [-9, -44], [-10, -42], [-9, -34]], j); p.ha = T([[20, -20], [0, 0], [-10, 10], [14, -14]], j); p.head = [0, 0]; p.cross = [1, T([-66, -84, -85, -81], j)]; p.ca = T([8, -6, 4, 0], j); p.fa = [90, 90];
  } else if (name === 'hoist') {   // snatched clean off the floor on taut strings (held aloft); and dropped on him with both feet
    const h = T([2, 12, 24, 27, 13, 0, 0, 0, 0], j); p.off = [0, -h]; p.cross = [1, T([-82, -92, -102, -104, -94, -78, -78, -79, -80], j)]; p.ca = T([0, -8, 6, -6, 0, 9, 6, 3, 0], j);
    p.hip = T([[0, -24], [0, -24], [0, -24], [0, -24], [0, -24], [0, -13], [0, -14], [0, -20], [0, -24]], j); p.sh = T([[0, -37], [0, -37], [0, -37], [0, -37], [0, -37], [2, -25], [2, -26], [1, -33], [0, -37]], j);
    p.nh = T([[13, -38], [14, -40], [14, -39], [14, -40], [14, -41], [17, -27], [17, -20], [14, -27], [12, -33]], j); p.fh = T([[-9, -38], [-11, -43], [-12, -44], [-12, -45], [-9, -52], [-13, -36], [-14, -20], [-11, -26], [-9, -31]], j); p.ha = T([[0, 0], [0, 0], [-14, 14], [14, -14], [160, 190], [120, -150], [40, -40], [10, -10], [-8, 8]], j);
    p.nf = T([[3, -3], [4, -5], [7, -10], [8, -12], [3, -1], [14, -3], [13, -3], [7, -3], [3, -3]], j); p.ff = T([[-4, -3], [-4, -4], [-6, -7], [-7, -9], [-3, -1], [-13, -3], [-12, -3], [-8, -3], [-4, -3]], j); p.fa = T([[90, 90], [40, 40], [36, 40], [50, 34], [20, 20], [90, -90], [90, -90], [90, -90], [90, 90]], j); if (j > 4 && j < 8) p.splay = 1;
    p.stomp = 19; p.dust = j === 5 ? 15 : j === 6 ? 19 : 0; p.thin = j === 6; p.face = T(['level', 'back', 'fwd', 'fwd', 'level', 'fwd', 'fwd', 'level', 'level'], j); p.hem = T([0, 1, -1, 1, 0, 0, 0, 0, 0], j); if (j === 4) p.streak = [[-11, -30, 22], [-8, -20, 26], [-6, -16, 9], [8, -17, 24], [11, -24, 28], [14, -34, 16]]; if (j === 5) p.bow = { n: [6, 0], c: [5, 0], k: [4, 0], f: [-6, 0] };
  } else if (name === 'hurt') { p.sh = [T([-6, -8, -3], j), -37]; p.hip = [T([-1, -2, -1], j), -24]; p.nh = T([[8, -28], [9, -32], [12, -32]], j); p.fh = T([[-19, -30], [-20, -36], [-13, -33]], j); p.ha = T([[70, 60], [30, -50], [-10, -20]], j); p.nf = [T([9, 8, 5], j), T([-9, -7, -4], j)]; p.fa = [T([120, 100, 90], j), 90]; p.ca = T([14, 9, 4], j); p.face = j < 2 ? 'back' : 'level'; p.head = [T([-2, -1, 0], j), 0]; p.hem = T([3, 1, -1], j); p.bow = j ? null : { n: [4, 0], c: [4, 0] }; }
  else if (name === 'death') {   // the strings part: it is a heap of sticks, and the cross comes down on it
    const k = Math.min(j, 7); p.cut = k >= 1; toHeap(p, T([0, 0.35, 0.75, 1, 1, 1, 1, 1], k)); if (k === 0) { p.off = [0, -3]; p.nh = [12, -42]; p.fh = [-10, -40]; p.face = 'back'; } if (k === 3) { p.head = [0, -2]; p.ha = [110, -110]; }
    p.cross = T([[1, -84], [1, -74], [2, -58], [3, -38], [4, -21], [4, -17], [4, -18], [4, -17]], k); p.ca = T([-6, 10, 38, 62, 20, -8, -4, -6], k); p.over = k >= 4; p.dust = k === 3 ? [-25, 27] : 0;
  } else if (name === 'jump') { p.hip = [0, T([-19, -25, -24], j)]; p.sh = [T([2, 0, 0], j), T([-31, -38, -37], j)]; p.nf = [T([4, 4, 3], j), T([-3, -11, -5], j)]; p.ff = [T([-5, -5, -4], j), T([-3, -8, -4], j)]; p.fa = T([[90, 90], [40, 40], [60, 60]], j); p.nh = T([[14, -26], [14, -41], [14, -40]], j); p.fh = T([[-10, -26], [-11, -41], [-11, -44]], j); p.ha = T([[0, 0], [10, -10], [160, -160]], j); p.ca = j ? -6 : 6; p.face = T(['fwd', 'back', 'level'], j); p.hem = T([0, 0, 1], j); }
  else if (name === 'land') { p.hip = [0, T([-16, -21], j)]; p.sh = [2, T([-28, -34], j)]; p.nf = [6, -3]; p.ff = [-7, -3]; p.nh = T([[17, -30], [15, -27]], j); p.fh = T([[-12, -34], [-11, -26]], j); p.ha = T([[120, -140], [20, -20]], j); p.splay = j === 0; p.dust = j === 0 ? 17 : 0; p.ca = 6; p.face = 'fwd'; p.head = [1, 0]; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 8, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      back: clip(K, 'back', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, [6, 8, 8], key),
      land: clip(K, 'land', 2, [4, 6], key),
      kick: clip(K, 'kick', 8, [4, 6, 15, 3, 5, 5, 5, 4], key, { live: [3, 4] }),
      hoist: clip(K, 'hoist', 9, [3, 4, 5, 9, 3, 5, 6, 6, 5], key, { live: [5, 6] }),
      drop: clip(K, 'drop', 7, [3, 3, 4, 13, 3, 5, 15], key, { ev: { 2: 'clatter' } }),
      up: clip(K, 'up', 4, [4, 4, 6, 8], key),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [3, 4, 5, 5, 6, 7, 8, 17], key, { ev: { 3: 'clatter' } }),
    },
  };
}
