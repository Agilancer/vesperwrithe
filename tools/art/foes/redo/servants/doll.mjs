// The Porcelain Doll (the Household), remade from scratch. A child's china doll that walks: a head too large for it,
// glazed, with painted lashes over one blue eye and the other eye knocked out (cracks run from the socket), brass
// ringlets, a pale bow, a faded lace frock with a wine sash, stiff little arms on ball joints and her mistress's
// scissors. The sash's ends are cloth the game hangs on her (src/foes/redo/doll.js).
import { clip, sculpt, add, dir, mix, dim, grid, Img, R, PAL } from '../_kit.mjs';
import { figure, STEP, LIFT, T, puff, shards, turn, turnPivot } from './_doll.mjs';

const K = { w: 6, h: 38 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const PO = G.porcelain, HAIR = G.brass, DRESS = dim(D.bone, 1), LACE = G.linen, WINE = G.wine, BLK = G.black, STEEL = G.steel, BLUE = G.frost, DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const HP = { G: HAIR[5], H: HAIR[3], b: BLUE[3], B: BLUE[4], 3: PO[2], 4: PO[3], 5: PO[4], k: BLK[0], w: PO[5], c: BLK[0], t: PO[5], o: D.rosy[3], r: WINE[3] };
const ROWS = (v) => [
  '.....GGHHHG.....', '.bbGHHGHHHHHG...', 'bBbHHG45555HHG..', '.bH344555555HH..', '.H34455555555H..', 'GH345kk555555H..',
  'HHGkkkkk55kkkk..', 'HH3kkkkk55bBwk5.', 'GH34kkkk5555555.', 'HH344c44o555544.',
  v ? 'GH334c44kkkkkk4.' : 'GH334c44ktktkk4.', v ? 'HG.334c45kkkkk4.' : 'HG.334c455kkk54.',
  'GH..334c4444....', 'HG....3344......', 'GH..............', '.H..............'];
const HEADS = [0, 1].map((v) => grid(ROWS(v).join('\n'), HP)), LYING = HEADS.map((g) => turn(g, -1)), LPIV = turnPivot(HEADS[0], [7, 13], -1);

const base = () => ({ hip: [0, -13], sh: [0, -22], nh: [5, -16], fh: [7, -19], nf: [2, -1], ff: [-2, -1], head: [0, 0], mouth: 0, sc: 40, so: 10, sway: 0 });
function paint(st, f, p) {
  const { P } = st, j = f.j;
  const fig = figure(st, p, {
    Rp: PO, arm: [5, 5, 1.2], leg: [6.3, 6.3, 1.5], sep: BLK[0],
    foot(L, k, far) { const q = P(k.end).map(R); L.rect(q[0] - 1, q[1] - 1, 4, 2, far ? WINE[1] : WINE[2]); L.px(q[0] + 2, q[1] - 1, far ? WINE[2] : WINE[4]); L.rect(q[0] - 1, q[1] - 3, 2, 2, far ? LACE[1] : LACE[3]); },
    hand(L, k, far, Rp) {
      const q = P(k.end).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, Rp[3]); L.px(q[0] - 1, q[1] - 1, Rp[5]); L.px(q[0] + 1, q[1] + 1, Rp[1]);
      if (far || p.sc === null) return;   // the scissors: two blades on a pin, two brass bows
      for (const s of [-1, 1]) { const d = dir(p.sc + s * p.so), a = add(q, d, -3), b = add(q, d, 9); L.line(R(a[0]), R(a[1]), R(q[0]), R(q[1]), HAIR[3]); L.rect(R(a[0]) - 1, R(a[1]) - 1, 2, 2, HAIR[s < 0 ? 5 : 4]); L.line(R(q[0]), R(q[1]), R(b[0]), R(b[1]), STEEL[s < 0 ? 6 : 4]); L.px(R(b[0]), R(b[1]), STEEL[6]); }
    },
    torso(L, X) {
      const Q = (q) => P(X(q));
      sculpt(L, [[-3, -23], [3, -23], [3, -16], [-3, -16]].map(Q), DRESS, { bevel: 2, base: 0.56, contrast: 0.6 });
      for (let x = -3; x <= 3; x += 2) { const q = Q([x, -23]).map(R); L.px(q[0], q[1], LACE[4]); L.px(q[0], q[1] + 1, LACE[2]); }
      L.poly([[-3, -18.4], [3, -18.4], [3, -16], [-3, -16]].map(Q), WINE[2]); const a = Q([-3, -18]), b = Q([2, -18]); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), WINE[4]);
    },
    skirt(L, X) {
      const Q = (q) => P(X(q)), s = p.sway, hl = [-8 + s, -6], hr = [8 + s, -6];
      sculpt(L, [[-3, -17], [3, -17], [6 + s * 0.5, -13], hr, hl, [-6 + s * 0.5, -13]].map(Q), DRESS, { bevel: 3, base: 0.54, contrast: 0.62 });
      for (const [x0, x1] of [[-1, -3], [2, 3.5]]) { const a = Q([x0, -15]), b = Q([x1 + s, -8]); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), DRESS[2]); }
      for (let i = 0; i <= 16; i++) { const q = Q(mix(hl, hr, i / 16)).map(R), u = Q(mix(add(hl, [0, -1]), add(hr, [0, -1]), i / 16)).map(R); if (i === 3 || i === 9 || i === 13) { L.px(q[0], q[1], 0); L.px(u[0], u[1], 0); if (i === 9) { const v = Q(mix(add(hl, [0, -2]), add(hr, [0, -2]), i / 16)).map(R); L.px(v[0], v[1], 0); } continue; } L.px(q[0], q[1], i & 1 ? LACE[2] : LACE[0]); L.px(u[0], u[1], LACE[1]); if (i % 4 === 1) { const v = Q(mix(add(hl, [0, -2]), add(hr, [0, -2]), i / 16)).map(R); L.px(v[0], v[1], LACE[2]); } }
      const k = Q([-4, -17]).map(R); L.rect(k[0] - 1, k[1] - 2, 3, 3, WINE[2]); L.px(k[0] - 1, k[1] - 2, WINE[4]);   // the sash's knot
    },
    head(L, X) { if (p.lost) return; if (p.lie) st.stamp(L, LYING[p.mouth], LPIV, X(add(p.sh, [0.5, -1]))); else st.stamp(L, HEADS[p.mouth], [7, 13], add(X(add(p.sh, [0.5, -1])), p.head), !!p.flip); },
  });
  if (p.lost) st.part((L) => { const q = P(p.lost); if (p.lost[1] > -14) { L.blit(LYING[0], R(q[0]) - 8, R(q[1]) - 16); if (p.lost[1] > -2) { const c = add(q, [1, -9]).map(R); L.line(c[0], c[1], c[0] + 3, c[1] + 4, PO[1]); L.line(c[0] + 3, c[1] + 4, c[0] + 2, c[1] + 8, PO[1]); shards(L, add(q, [10, -1]), 6, 3, PO, 8); } } else L.blit(HEADS[0], R(q[0]) - 7, R(q[1]) - 13); });
  if (p.dust) st.part((L) => puff(L, P([p.dust, -1]), 6, j, DUST));
  const hand = fig.na.end;
  if (f.live) st.hit(hand, add(hand, dir(p.sc), 10), 5); else st.aim(add(fig.X(add(p.sh, [5, -5])), p.head));
  return st.done({ anch: { rib: fig.X([-5, -17]) } });
}

function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const b = T([0, 0, 1, 1, 0, 0], j); p.sh = [0, -22 + b]; p.head = T([[0, 0], [0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], j); p.so = T([10, 10, 10, 26, 6, 10], j); p.nh = [5, -16 + b]; p.fh = [7, -19 + b]; }
  else if (name === 'walk') { const q = (j + 4) % 8, s = T([1, 0, 0, -1, -1, 0, 0, 1], j); p.sh = [s, -22]; p.sway = -s; p.nf = [1 + 1.25 * STEP[j], -1 - LIFT[j] * 0.6]; p.ff = [-1 + 1.25 * STEP[q], -1 - LIFT[q] * 0.6]; p.nh = [6, -17 - s]; p.fh = [8, -19 + s]; p.head = [0, j & 2 ? 0 : 1]; }
  else if (name === 'turn') {   // her head goes right round on its neck; and she screams (held)
    p.flip = j === 1 || j === 5; p.mouth = j >= 2 && j <= 4 ? 1 : 0; p.head = T([[0, 0], [-1, 0], [0, -1], [1, -2], [0, -1], [-1, 0], [0, 0]], j);
    const u = T([0, 0.3, 0.7, 1, 0.6, 0.2, 0], j); p.nh = [5 - u * 9, -16 - u * 2]; p.fh = [7 - u * 10, -19 + u * 2]; p.sc = 40 - u * 60; p.tilt = u * 6; p.sway = -u * 2;
  } else if (name === 'lunge') {   // the scissors drawn back over her head, open (held); and in, with all of her behind them
    const u = T([0.4, 0.8, 1, 0, 0, 0, 0, 0], j), v = T([0, 0, 0, 1, 1, 0.8, 0.4, 0], j);
    p.tilt = -9 * u + 18 * v; p.nh = v ? [5 + 5 * v, -16 - 4 * v] : [5 - 8 * u, -16 - 15 * u]; p.sc = v ? 40 + 50 * v : 40 + 120 * u; p.so = T([14, 22, 28, 12, 2, 2, 8, 10], j); p.fh = [7 - 3 * u + 2 * v, -19 + 2 * v]; p.sway = 3 * u - 3 * v; p.mouth = j === 3 || j === 4 ? 1 : 0;
    p.nf = [2 + 3 * v, -1]; p.ff = [-2 - 2 * v, -1];
  } else if (name === 'flop') {   // struck, she goes over like a dropped toy and lies; then sits bolt up and snips at his ankles
    p.tilt = T([-16, -52, -88, -88, -88, -40, 26, 12, 0], j); p.off = T([[0, 0], [3, -1], [9, -4], [9, -4], [9, -4], [4, -1], [0, 0], [0, 0], [0, 0]], j);
    p.lie = j >= 2 && j <= 4 ? 1 : 0; p.mouth = j === 6 ? 1 : 0;
    p.nh = T([[3, -26], [2, -28], [4, -26], [4, -26], [4, -27], [8, -18], [10, -15], [7, -15], [5, -16]], j); p.fh = T([[5, -27], [5, -28], [7, -24], [7, -24], [7, -24], [8, -20], [8, -17], [7, -18], [7, -19]], j);
    p.sc = T([120, 150, 170, 170, 170, 80, 62, 50, 40], j); p.so = T([10, 10, 10, 10, 24, 30, 2, 8, 10], j); p.dust = j === 2 ? -16 : 0; p.sway = j === 6 ? -3 : 0;
  } else if (name === 'hurt') { p.tilt = T([-10, -17, -6], j); p.head = [-1, -1]; p.nh = [4, -27 + j * 3]; p.fh = [7, -26 + j * 2]; p.sc = 150; p.sway = 3; p.mouth = 1; }
  else if (name === 'death') {   // the head comes off its neck and breaks on the floor; what wore it goes down on its face
    const k = Math.min(j, 7); p.lost = T([null, [1, -40], [-6, -30], [-12, -10], [-15, 0], [-15, 0], [-15, 0], [-15, 0]], k); p.tilt = T([-8, -4, 10, 34, 62, 86, 88, 88], k); p.off = T([[0, 0], [0, 0], [0, 0], [-2, 0], [-5, -2], [-8, -4], [-8, -4], [-8, -4]], k);
    p.nh = T([[4, -26], [6, -22], [7, -18], [8, -16], [8, -15], [6, -12], [5, -12], [5, -12]], k); p.fh = [7, -19]; p.sc = k < 3 ? 100 : null; p.dust = k === 5 ? 14 : 0; p.head = [-1, -1];
  } else if (name === 'jump') { p.hip = [0, T([-11, -14, -13], j)]; p.sh = [0, T([-20, -23, -22], j)]; p.nf = [2, T([-1, -4, -2], j)]; p.ff = [-2, T([-1, -5, -3], j)]; p.sway = j ? -1 : 0; p.nh = [5, -16 - j * 3]; }
  else if (name === 'land') { p.hip = [0, T([-10, -12], j)]; p.sh = [0, T([-18, -21], j)]; p.nf = [3, -1]; p.ff = [-3, -1]; p.dust = j === 0 ? 0.01 : 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
// her scream: a ring of pale sound that opens about her (the controller's test follows the same radii)
function ring(i) { const r = 5 + i * 6, s = r * 2 + 5, im = new Img(s, s), c = s >> 1; for (let a = 0; a < 360; a += 1.5) { if (((a / 30) | 0) % 3 === 2 && i > 1) continue; const d = dir(a); for (const [k, col] of [[0, BLUE[i > 2 ? 3 : 4]], [1, BLUE[i > 2 ? 2 : 3]], [-1, PO[i > 3 ? 3 : 5]]]) im.px(R(c + d[0] * (r + k)), R(c + d[1] * (r + k)), col); } return { img: im, ox: c, oy: c }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, [6, 8, 8], key),
      land: clip(K, 'land', 2, [4, 6], key),
      turn: clip(K, 'turn', 7, [4, 4, 4, 18, 4, 4, 4], key, { ev: { 3: 'shriek' } }),
      lunge: clip(K, 'lunge', 8, [4, 6, 15, 3, 4, 8, 5, 4], key, { live: [3, 4] }),
      flop: clip(K, 'flop', 9, [3, 3, 4, 10, 9, 3, 5, 9, 8], key, { live: [6] }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 5, 4, 4, 5, 6, 7, 17], key, { ev: { 1: 'crack', 4: 'shatter' } }),
    },
    shots: { ring: [0, 1, 2, 3, 4].map(ring) },
  };
}
