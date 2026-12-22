// The Starveling (the Gaol), remade from scratch. Horror in a small frame: a prisoner starved to bone and gone to all
// fours like a spider: elbows and knees standing sharp above a back that is all spine, skin stretched over the ribs,
// a long matted mane, two huge lamp eyes, nails like hooks, a snapped collar chain dragging. It faces right, hands and
// feet on y = 0. Its scuttle is a real four-beat-in-two gait: each hand and foot is set down and goes back with the
// floor. The mane's end and the chain are cloth the game hangs on it (src/foes/redo/starveling.js).
import { clip, joint, sculpt, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 10, h: 24 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = D.skin, HAIR = G.black.slice(0, 6), IRON = ENV.iron, EYE = G.mustard, RAGC = D.hemp, DUSTC = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const SKIN_F = dim(SKIN, 3);
const GLOW = new Set([EYE[4], EYE[5]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// its head (pivot: the nape): the mane over it, two lamp eyes, a lipless mouth and its teeth; v 0 shut, 1 open, 2 wide, jaws apart
const HEADS = [0, 1, 2].map((v) => grid(`
  ....hhhhH....
  ..hhHh45555..
  .hHhh4mm${['m', 'E', 'E'][v]}55..
  hhHh45m${['mm', 'EW', 'WW'][v]}554.
  hHhh4555555..
  hhh344${v > 0 ? 'tmtmt' : '44m44'}..
  .hh34${v > 1 ? 'mmmmm' : '44444'}...
  .hhh34${v > 1 ? 'ttt' : '444'}4...
  ..hh.h344....
  ..h..h.......`, { h: HAIR[1], H: HAIR[3], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], m: SKIN[0], t: D.bone[5], E: EYE[4], W: EYE[5] }));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 5; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 2) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}

// p: hip, sh (the two ends of its spine), limbs nh nf fh ff as [x, lift] (hands h before, feet f behind), head [dx, dy], eyes
const base = () => ({ hip: [-9, -11], sh: [7, -11], nh: [13, 0], fh: [16, 0], nf: [-15, 0], ff: [-11, 0], head: [0, 0], eyes: 1, up: {} });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const limb = (L, root, foot, hand, far, free) => {
    const T = free || [foot[0], -1 - foot[1]], Sk = far ? SKIN_F : SKIN, mid = ikp(root, T, 8.5, 9.5, hand ? 1 : -1).mid, jt = free ? mid : hand ? [root[0] - 3 + (T[0] - root[0] - 6) * 0.2, root[1] - 7] : [root[0] + 5 + (T[0] - root[0] + 5) * 0.3, root[1] - 6];   // the joint stands above the back
    st.limb(L, root, jt, hand ? 1.6 : 2.1, hand ? 1.2 : 1.5, Sk, { belly: 0.2, bevel: 1.2, base: 0.6, contrast: 0.6 }); st.limb(L, jt, T, hand ? 1.3 : 1.6, hand ? 1 : 1.1, Sk, { belly: 0.1, bevel: 1, base: 0.6, contrast: 0.6 });
    const k = P(jt).map(R); L.rect(k[0] - 1, k[1] - 2, 3, 3, Sk[5]); L.px(k[0] + 1, k[1], Sk[3]);
    const q = P(T).map(R), d = hand ? 1 : 1; L.rect(q[0] - 1, q[1] - 1, 4, 2, Sk[3]); if (hand) { L.px(q[0] + 3, q[1] - 2, Sk[4]); L.px(q[0] + 4, q[1] - 3, D.bone[5]); L.px(q[0] + 1, q[1] + 1, Sk[4]); } for (const dx of [2, 4]) { L.px(q[0] + dx * d, q[1], Sk[4]); L.px(q[0] + (dx + 1) * d, q[1] + (free ? 1 : 0), D.bone[5]); }   // hooked nails
  };
  st.part((L) => { limb(L, add(p.hip, [4, -1]), p.ff, false, true, p.up.ff); limb(L, add(p.sh, [3, -1]), p.fh, true, true, p.up.fh); });
  // ---- the trunk: a spine and the ribs hung off it, a rag at the loins
  st.part((L) => {
    const a = P(p.hip), b = P(p.sh), m = mix(a, b, 0.5), bel = add(m, [0, 3]);
    sculpt(L, [add(a, [-2, -2.6]), add(m, [0, -3.4]), add(b, [2, -3]), add(b, [3, 2]), add(mix(a, b, 0.72), [0, 5]), add(bel, [-2, 1.4]), add(a, [-1, 3])], SKIN, { bevel: 2, base: 0.56, contrast: 0.66 });
    for (let k = 0; k < 4; k++) { const q = mix(a, b, 0.5 + k * 0.12); L.line(R(q[0]), R(q[1] - 1), R(q[0] - 1), R(q[1] + 3), SKIN[1]); } for (let k = 0; k < 7; k++) { const q = mix(a, b, 0.06 + k * 0.14).map(R); L.rect(q[0], q[1] - 3, 2, 1, SKIN[5]); L.px(q[0], q[1] - 2, SKIN[1]); if (k > 2) L.line(q[0] + 1, q[1] - 1, q[0], q[1] + 1, SKIN[2]); }
    L.poly([add(a, [-3, -2]), add(a, [3, -2.6]), add(a, [2, 4]), add(a, [-2, 5]), add(a, [-4, 2])], RAGC[2]); L.line(R(a[0] - 3), R(a[1] - 2), R(a[0] + 3), R(a[1] - 3), RAGC[4]);
  }, { sep: SKIN[0] });
  st.part((L) => { limb(L, p.hip, p.nf, false, false, p.up.nf); }, { sep: SKIN[0] });
  // ---- the mane down its neck and shoulders, the head low before them, the collar
  const hq = add(add(p.sh, [5, -1]), p.head);
  st.part((L) => { const s = P(p.sh), h = P(hq); L.poly([add(h, [0, -6]), add(h, [2, -3]), add(s, [3, 3]), add(s, [0, 5]), add(s, [-3, 1]), add(s, [-1, -4])], HAIR[1]); for (const [dx, dy] of [[-1, 3], [1, 5]]) L.line(R(s[0] + dx), R(s[1] + dy - 6), R(s[0] + dx - 1), R(s[1] + dy), HAIR[3]); L.rect(R(mix(s, h, 0.7)[0]) - 1, R(mix(s, h, 0.7)[1]) - 2, 2, 5, IRON[3]); L.px(R(mix(s, h, 0.7)[0]) - 1, R(mix(s, h, 0.7)[1]) - 2, IRON[5]); }, { sep: HAIR[0] });
  st.part((L) => st.stamp(L, HEADS[p.eyes], [1, 6], hq), { sep: SKIN[0] });
  st.part((L) => { limb(L, p.sh, p.nh, true, false, p.up.nh); }, { sep: SKIN[0] });
  if (f.live) st.hit(add(p.sh, [0, 0]), add(hq, [12, 2]), 7);
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 5, j, DUSTC); puff(L, P([12, -1]), 5, j + 3, DUSTC); });
  st.aim(add(hq, [8, 2]));
  return st.done({ keep: (c) => GLOW.has(c), anch: { mane: add(p.sh, [-6, 2]), chain: add(mix(p.sh, hq, 0.7), [0, 3]), mid: mix(p.hip, p.sh, 0.5) } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 4, 2], STRIDE = 3;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') return poseOf({ ...f, name: 'walk', j: 7 - j });
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-9, -11 + b]; p.sh = [7, -11 + b]; p.head = [T([0, 1, 1, 0, 0, -1, -1, 0], j), T([0, 0, 1, 2, 1, 0, -1, -1], j)]; p.eyes = j === 7 ? 0 : 1; }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-9, -11 - (j & 1 ? 0 : b)]; p.sh = [7, -11 + b]; p.nh = [12 + STRIDE * STEP[j], LIFT[j]]; p.ff = [-12 + STRIDE * STEP[j], LIFT[j]]; p.fh = [14 + STRIDE * STEP[q], LIFT[q]]; p.nf = [-14 + STRIDE * STEP[q], LIFT[q]]; p.head = [0, b]; }
  else if (name === 'leap') {   // it draws back on its haunches, its chest to the floor (held); and springs, all its hooks before it
    p.hip = T([[-9, -11], [-11, -13], [-13, -15], [-13, -15], [-6, -14], [-4, -15], [-8, -9], [-9, -11]], j); p.sh = T([[7, -11], [5, -8], [3, -6], [3, -5], [12, -16], [14, -15], [8, -8], [7, -11]], j); p.eyes = j >= 1 && j <= 5 ? 2 : 1; p.head = T([[0, 0], [0, 1], [0, 2], [0, 2], [1, -2], [1, -1], [0, 2], [0, 0]], j);
    if (j === 4 || j === 5) { p.up = { nh: [28, -18 + (j - 4) * 3], fh: [30, -22 + (j - 4) * 3], nf: [-18, -8], ff: [-15, -11] }; } else { p.nh = [T([13, 12, 11, 11, 0, 0, 16, 13], j), 0]; p.fh = [T([16, 15, 14, 14, 0, 0, 19, 16], j), 0]; } p.dust = j === 6;
  } else if (name === 'latch') {   // on him: wrapped about him, its head worrying
    p.hip = [-4, -4 + (j & 1)]; p.sh = [4, -18 - (j & 1)]; p.head = [T([0, 2, 0, -2], j), T([0, 1, 2, 1], j)]; p.eyes = 2; p.up = { nh: [14, -22], fh: [16, -16], nf: [8, -4], ff: [10, 0] };
  } else if (name === 'duck') {   // flat as a rug under the blow, and away along the floor
    p.hip = T([[-9, -8], [-10, -4], [-10, -4], [-10, -4], [-10, -5], [-9, -9]], j); p.sh = T([[7, -7], [8, -4], [8, -4], [8, -4], [8, -5], [7, -9]], j); p.nh = [T([15, 20, 22, 18, 21, 15], j), 0]; p.fh = [T([18, 23, 20, 23, 19, 17], j), 0]; p.nf = [T([-17, -22, -20, -23, -19, -16], j), 0]; p.ff = [T([-13, -19, -22, -18, -21, -13], j), 0]; p.eyes = 2; p.head = [2, 2];
  } else if (name === 'hurt') { p.hip = [-9 - T([1, 3, 2, 0], j), -11 - T([1, 3, 2, 0], j)]; p.sh = [7 - T([2, 4, 3, 0], j), -11 - T([3, 7, 4, 0], j)]; p.eyes = 2; p.up = j < 3 ? { nh: [14 - j, -16 + j * 3], fh: [18 - j, -12 + j * 2] } : {}; p.head = [-1, -2]; }
  else if (name === 'death') {   // over on its back, and its limbs draw up like a dead spider's
    const k = Math.min(j, 9), c = T([0, 0.2, 0.45, 0.7, 0.85, 1, 1, 1, 1, 1], k), u = T([8, 12, 9, 4, 1, 0, 0, 0, 0, 0], k), cu = T([0, 0, 0, 0.2, 0.4, 0.6, 0.8, 0.9, 1, 1], k);
    p.hip = [-8, -6 - u]; p.sh = [7, -5 - u]; p.eyes = k < 3 ? 2 : 0; p.head = [1, 3 * c];
    p.up = { nh: [14 - cu * 8, -18 - u + cu * 6 + (1 - c) * 10], fh: [18 - cu * 9, -15 - u + cu * 5 + (1 - c) * 8], nf: [-16 + cu * 8, -17 - u + cu * 6 + (1 - c) * 10], ff: [-12 + cu * 7, -14 - u + cu * 4 + (1 - c) * 8] }; p.dust = k === 5;
  } else if (name === 'jump') { p.hip = T([[-9, -8], [-8, -13], [-9, -12]], j); p.sh = T([[7, -7], [9, -15], [8, -10]], j); p.up = j ? { nh: [20, -12 + j * 4], fh: [22, -16 + j * 4], nf: [-16, -6], ff: [-13, -9] } : {}; p.eyes = 2; }
  else if (name === 'land') { p.hip = [-9, T([-7, -10], j)]; p.sh = [7, T([-6, -10], j)]; p.nh = [15, 0]; p.fh = [18, 0]; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 3, key, { loop: true }),
      back: clip(K, 'back', 8, 3, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      leap: clip(K, 'leap', 8, [3, 4, 7, 7, 4, 6, 5, 4], key, { live: [4, 5] }),
      latch: clip(K, 'latch', 4, 4, key, { loop: true }),
      duck: clip(K, 'duck', 6, [2, 3, 3, 3, 3, 3], key),
      hurt: clip(K, 'hurt', 4, 4, key),
      death: clip(K, 'death', 10, [3, 4, 4, 4, 4, 5, 6, 6, 7, 17], key),
    },
  };
}
