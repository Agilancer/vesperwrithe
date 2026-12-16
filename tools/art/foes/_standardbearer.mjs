// The Iron Ward's standard-bearer (kind `standardbearer`, atlas foe_lords) on the garrison's plate rig
// (tools/art/foes/_plate.mjs): one of General Varkoth's Iron Ward, the barracks' own colours on a spear. A living man
// in plain grey plate edged in gold, a sallet with a long tail and a bevor to the eyes, a gilt knob on its crown, the
// dark of its sight; a leather baldric across the breastplate. The standard is a spear longer than he is tall: an ash
// pole shod in iron, a gilt collar and a long steel leaf at its head, and laced down the pole under the head the Ward's
// colours, a tapering gold standard with the iron tower on it. It hangs by its own weight from the pole whichever way
// the pole lies, and swings a beat behind it. He carries it at the port, leaned forward in both fists; thrusts it level
// with a long lunge; and to rally the Ward lifts it high, drives its butt into the floor and calls. Timing, boxes and
// events are the old clips' to the tick (src/foes/lords.js reads them; lords.mjs puts them in the family's form).
import { plateRig, quarter, GD, WD, f, add, sub, dir, perp, lerp, clamp, local, px, blend, litSide, snapU, unit, len, drawStreak } from './_plate.mjs';
import { PHOBOS as PH, ENV } from '../palette.mjs';

const GY = PH.grey, IR = ENV.iron, K = 1.03;
// the Ward's grey plate: Phobos's grey, its glint the marble's near-white
const M = [...GY, ENV.marble[7]];

// ---- the sallet: 0-6 grey plate, g G the gilt (the knob, the bevor's rim), k the dark of the sight. A round skull with
// a long tail swept down behind the neck; the visor's brow juts over the sight; the bevor rises from the throat to just
// under it, its gilt rim catching the light
const SALLET = { at: [9, 14], mt: [9, 0], shear: 0.14, g: [
  '........gG.......',
  '......2344556....',
  '....122344556....',
  '...11223344566...',
  '..1112233445566..',
  '.111122233344556.',
  '.111112222333455.',
  '0111112kkkkkkkk..',
  '0011..1223333gG..',
  '.000..112233445..',
  '......11223344556',
  '.......1122334455',
  '.......112233445.',
  '........0112233..',
  '........01112....'] };

// ---- the standard, measured from the butt: the iron shoe, the ash pole, the gilt collar at COL, the socket, the leaf
// to TOT; the flag laced down the pole from HT for HL. The near fist holds it GR up from the butt (p.gr)
const TOT = 78, COL = 66, LEAF = 69, HT = 64, HL = 15, FL = 25, GR = 22;
// the iron tower: crenels, the body, a dark door. Stamped upright in the cloth wherever the pole lies
const TOWER = [
  'a.a.a',
  'aaaaa',
  '.bab.',
  '.aba.',
  '.akb.',
  '.akb.',
  'aaaab'];
const TC = { a: GY[1], b: GY[2], k: GY[0] };
// the cloth: Q the hoist's top on the pole, H down the pole, F the way the fly hangs (out from the pole, pulled down by
// its weight); s across the cloth from its top edge, t out along it. o.sag (0 flying out .. 1 hanging), o.sw (swung back
// by the pole's motion), o.ph (the folds' phase), o.amp (how hard its free edges ripple)
function flag(L, Q, H, out, o = {}) {
  const sag = clamp(o.sag ?? 0.5, 0, 1), sw = clamp(o.sw || 0, -1.2, 1.2), ph = o.ph || 0, amp = o.amp ?? 0.7;
  // the fly hangs from `out` toward straight down as far as its weight takes it, swung by the pole's motion, but never
  // folds onto the pole: it stands at least MIN off it, on its own side
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), aH = Math.atan2(H[1], H[0]), aO = Math.atan2(out[1], out[0]);
  const side = Math.sign(wrap(aO - aH)) || 1, MIN = 0.62;
  let a = aO + wrap(Math.PI / 2 - aO) * sag + sw;
  const off = wrap(a - aH) * side; if (off < MIN) a = aH + side * MIN; else if (off > Math.PI - 0.2) a = aH + side * (Math.PI - 0.2);
  const F = [Math.cos(a), Math.sin(a)];
  const droop = 3.5 * (1 - sag) * Math.abs(F[0]) + 1, det = H[0] * F[1] - H[1] * F[0];
  const ext = FL + HL + 8, cells = [];
  for (let y = Math.floor(Q[1] - ext); y <= Math.ceil(Q[1] + ext); y++) for (let x = Math.floor(Q[0] - ext); x <= Math.ceil(Q[0] + ext); x++) {
    const d0 = [x + 0.5 - Q[0], y + 0.5 - Q[1]]; let s = 0, t = 0;
    for (let it = 0; it < 4; it++) {                                  // d = s H + t F + down droop (t / FL)^2
      const dd = [d0[0], d0[1] - droop * (t / FL) ** 2];
      s = (dd[0] * F[1] - dd[1] * F[0]) / det; t = (H[0] * dd[1] - H[1] * dd[0]) / det;
    }
    if (s < 0 || t < 0) continue;
    const wide = HL * (1 - 0.42 * (t / FL)) + amp * Math.sin(t * 0.55 + ph), tip = FL + amp * 0.8 * Math.sin(s * 0.7 + ph * 1.3) - Math.max(0, s - wide * 0.5) ** 2 * 0.12;
    if (s > wide || t > tip) continue;
    cells.push([x, y, s, t, wide, tip]);
  }
  for (const [x, y, s, t, wide, tip] of cells) {
    const fold = Math.cos(s * 0.95 + t * 0.12 + ph);
    let col;
    if (t < 1.3) col = GD[s < 1.5 ? 1 : 2];                                           // laced round the pole
    else if (s < 1.1) col = GD[t < FL * 0.6 ? 4 : 3];                                 // the top edge, in the light
    else if (s > wide - 1.1 || t > tip - 1.1) col = GD[1];                            // the hem
    else if (fold > 0.55) col = GD[s < wide * 0.4 && t < FL * 0.5 ? 4 : 3];
    else if (fold < -0.5) col = GD[1];
    else col = GD[2];
    L.px(x, y, col);
  }
  // the tower, a third of the way out, in the middle of the cloth
  const tc = add(add(Q, H, HL * 0.46), F, FL * 0.36), x0 = Math.round(tc[0] - 2.5), y0 = Math.round(tc[1] - 3.5) + Math.round(droop * 0.13);
  TOWER.forEach((r, j) => [...r].forEach((ch, i) => { if (TC[ch] && L.a(x0 + i, y0 + j)) L.px(x0 + i, y0 + j, TC[ch]); }));
}
// the standard fallen: the cloth heaped where the head came down, a fold of it fallen open on the gold
function heap(L, q, u) {
  const rows = ['.....344.......', '...23334431....', '..1233423441...', '.122322334431..', '12233222333441.', '122212221233311'];
  const m = { 1: GD[1], 2: GD[2], 3: GD[3], 4: GD[4] }, w = rows[0].length, x0 = Math.round(q[0] - w / 2), y0 = Math.round(q[1]) - rows.length + 2;
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (m[ch]) L.px(u[0] < 0 ? x0 + w - 1 - i : x0 + i, y0 + j, m[ch]); }));
}
// a pole two pixels thick on whatever even step it is drawn at: tone(t, side), t along it from h, side +1 the lit one
function shaft(L, h, u, t0, t1, tone) {
  if (Math.abs(u[1]) >= Math.abs(u[0])) {
    const ya = h[1] + u[1] * t0, yb = h[1] + u[1] * t1, lx = u[1] < 0 ? 1 : -1;
    for (let y = Math.ceil(Math.min(ya, yb) - 0.5); y <= Math.floor(Math.max(ya, yb) - 0.5); y++) {
      const t = (y + 0.5 - h[1]) / u[1], x = Math.round(h[0] + u[0] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, lx > 0 ? x : x - 1, y, a); if (b) px(L, lx > 0 ? x - 1 : x, y, b);
    }
  } else {
    const xa = h[0] + u[0] * t0, xb = h[0] + u[0] * t1;
    for (let x = Math.ceil(Math.min(xa, xb) - 0.5); x <= Math.floor(Math.max(xa, xb) - 0.5); x++) {
      const t = (x + 0.5 - h[0]) / u[0], y = Math.round(h[1] + u[1] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y - 1, a); if (b) px(L, x, y, b);
    }
  }
}
// the standard in the fist h, pointing u (to the leaf)
function standard(L, h0, u, p) {
  const h = [Math.round(h0[0]), Math.round(h0[1])], gr = p.gr ?? GR, n = perp(u), lit = litSide(n);
  const a0 = -gr, aC = COL - gr, aL = LEAF - gr, a1 = TOT - gr, aH = HT - gr;
  if (!p.bare && !(p.lying && p.heap !== undefined)) flag(L, add(h, u, aH), [-u[0], -u[1]], n[1] < -0.2 ? [-n[0], -n[1]] : n, { sag: p.sag, sw: p.fs, ph: p.fph, amp: p.famp });
  // the pole: ash, lit along one side, an iron shoe on the butt
  shaft(L, h, u, a0, aC, (t, side) => (t < a0 + 2.4 ? IR[side > 0 ? 4 : 2] : WD[side > 0 ? 4 : 2]));
  // the gilt collar, the socket
  shaft(L, h, u, aC, aC + 1.6, (t, side) => GD[side > 0 ? 4 : 2]);
  shaft(L, h, u, aC + 1.6, aL, (t, side) => M[side > 0 ? 4 : 2]);
  // the leaf: long and slim, its ridge lit on one side
  local(L, add(h, u, aL), u, n, 12, (a, b) => {
    const l = a1 - aL; if (a < 0 || a > l) return 0; const q = b * lit;
    const w = a < 2 ? lerp(1, 2.1, a / 2) : (2.1 * (l - a)) / (l - 2); if (Math.abs(b) > w + 0.15) return 0;
    return M[q > 0.35 ? (a < l - 2 ? 6 : 5) : q > -0.5 ? 4 : 2];
  });
  if (p.lying && p.heap !== undefined) heap(L, add(h, u, aH - HL / 2), u);
}

const R = plateRig({
  M, k: K, wide: 1.06, chest: 1.0, armW: 0.94, rim: 5, helm: SALLET, neck: 0.4, pauldron: 1.0, pauldronTrim: GD,
  stand: { hip: [0, 32], lean: 3, curl: 1, anT: [11, 41], w: 153.43, both: -15, fn: [6, 0, 0], ff: [-7, 0, 0] },
  wlen: TOT - GR,
  springs: { fs: ['neck', 0.1, 0.26, 0.06, 0.04] },
  weapon: standard,
});
// the sallet face down on the flags, its crown ahead: the lying grid turned a half, its tones turned over (gently) so
// the light still falls on what is uppermost, the back of it
const TURN = { 1: '3', 2: '4', 3: '3', 4: '2', 5: '2', 6: '1' };
R.HELMS.down = (() => {
  const tucked = SALLET.g.map((r, j) => (j > 4 && j < 10 ? '.'.repeat(4) + r.slice(4) : r));          // the tail lies along the nape
  const g = quarter(tucked).map((r) => [...r].reverse().join('').replace(/[1-6]/g, (c) => TURN[c])).reverse();
  return { g, at: [0, Math.floor(g.length / 2)] };
})();

const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  // idle: at the port, the standard leaned forward in both fists, the cloth hanging off its head; he breathes, the
  // plate settles and the cloth stirs
  const idle = { loop: true, frames: [
    f(12, P({ fph: 0, fs: 0 })), f(8, P({ hy: -1, fph: 0.5, fs: 0.06 })), f(12, P({ hy: -1, anT: [11, 40], fph: 1, fs: 0.1 })), f(8, P({ anT: [11, 40], fph: 0.5, fs: 0.04 })),
  ] };
  // walk: the Ward's march, each foot planted five frames of eight; the standard rides the steps at the port and the
  // cloth swings a beat behind
  const W = { adv: 3, x0: 7, n: 8, pl: 5, lift: [3, 4.6, 2.4] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({ hip: [0, 32 + bob[i]], lean: 5 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4), anT: [11 + roll[i] * 2, 41 + bob[(i + 7) % 8]], fph: i * 0.8 }), { adv: 3 })) };

  // the thrust: the head comes down level as he draws the pole back along his flank and sinks onto his back foot (the
  // tell); then the long lunge, both fists driving it, the front foot stamping far forward, the leaf out at your chest;
  // held; then drawn back and lifted to the port
  const a0 = P({ hip: [-1, 32], lean: 2, anT: [8, 42], w: 116.57, both: -15, fn: [6, 0, 0], ff: [-7, 0, 0], sag: 0.6, fph: 0.3 });
  const a1 = P({ hip: [-5, 31], lean: -6, curl: -2, tw: -0.6, anT: [-2, 44], w: 90, both: -14, fn: [8, 1, -10], ff: [-10, 0, 0], ht: -3, sag: 0.75, fph: 0.6 });
  const a2 = P({ hip: [3, 29], lean: 16, curl: 4, tw: 0.8, anT: [20, 43], w: 90, both: -14, fn: [16, 2, 6], ff: [-11, 0, 0], ht: 4, sag: 0.4, fs: 0.7 });
  const a3 = P({ hip: [7, 27], lean: 28, curl: 6, tw: 1.4, anT: [28, 43], w: 90, both: -15, fn: [21, 0, 0], ff: [-12, 1.5, 18], ht: 8, sag: 0.35, fs: 0.95 });
  const a4 = P({ hip: [7, 26], lean: 30, curl: 6, tw: 1.4, anT: [29, 42], w: 90, both: -15, fn: [21, 0, 0], ff: [-12, 2, 22], ht: 9, sag: 0.45, fs: 0.6, fph: 0.8 });
  const a5 = P({ hip: [4, 29], lean: 18, curl: 4, tw: 0.9, anT: [18, 42], w: 101.31, both: -15, fn: [17, 0, 0], ff: [-10, 1, 10], ht: 4, sag: 0.5, fs: -0.3, fph: 1.4 });
  const a6 = { ...mix(a5, GUARD, 0.6), w: 146.31, both: -15, fn: [10, 0, 0], ff: [-8, 0, 0], sag: 0.55, fs: -0.2, fph: 1 };
  const STREAK = (p) => ({ at: tipOf(p, TOT - GR), u: [1, 0], len: 22 });
  const attack = { loop: false, frames: [
    f(5, a0), f(12, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, streak: STREAK(a2) }),
    f(3, { ...a3, streak: STREAK(a3) }, { hit: [38, -48, 47, 9] }),
    f(6, a4, { hit: [39, -47, 47, 9] }),
    f(5, a5), f(6, a6),
  ] };

  // the rally: he lifts the standard upright off the floor in both fists; raises it high (the tell); drives the butt
  // down into the flags before his front foot, the cloth flung out; and stands by it with his free fist up, calling
  // the Ward to it; then takes it up to the port again
  const PL = 9;                                                                            // where the butt comes down
  const up = (o) => P({ w: 180, both: undefined, afT: undefined, ...o });
  const r0 = up({ hip: [-1, 32], lean: 1, anT: [9, 46], gr: 20, both: -12, fn: [6, 0, 0], ff: [-7, 0, 0], sag: 0.7, fs: 0.2, ht: -2 });
  const r1 = up({ hip: [-2, 33], lean: -5, curl: -2, anT: [7, 58], gr: 24, both: -12, fn: [5, 1.5, -10], ff: [-8, 2, 16], ht: -8, sag: 0.85, fs: -0.2, fph: 0.6 });
  const plantP = { hip: [1, 28], lean: 12, curl: 4, anT: [PL, 49], gr: 49, fn: [10, 0, 0], ff: [-9, 1, 14], ht: 6 };
  const r2 = up({ ...plantP, both: -16, sag: 0.05, fs: -0.9, fph: 1.2, famp: 1.2 });
  const r3 = P({ wn: null, hn: 'fist', floorW: [PL, 0, 180], gr: 0, both: undefined, afT: [PL - 1, 51], hf: 'fist', an: [125, 20], hip: [0, 32], lean: -3, curl: -3, fn: [9, 0, 0], ff: [-8, 0, 0], ht: -10, sag: 0.25, fs: -0.2, fph: 2.2, famp: 1 });
  const r4 = up({ hip: [0, 32], lean: 2, anT: [10, 44], w: 161.57, gr: 24, both: -14, fn: [7, 0, 0], ff: [-7, 0, 0], sag: 0.6, fs: 0.3, fph: 2.8 });
  const rally = { loop: false, frames: [
    f(6, r0), f(10, r1, { ev: { tell: 1 } }), f(4, r2, { ev: { shake: 1, plant: 1 } }), f(24, r3, { ev: { call: 1 } }), f(8, r4),
  ] };

  // hurt: the blow rocks him back on his heels, the head of the standard thrown back, the sallet snapped up
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 32], lean: -9, curl: -6, anT: [7, 44], w: 168.69, both: -13, ht: -12, fn: [7, 2, -14], sag: 0.9, fs: -0.6 })),
    f(8, P({ hip: [-2, 32], lean: -2, curl: -2, anT: [9, 42], w: 161.57, both: -14, ht: -4, sag: 0.7, fs: -0.3, fph: 0.6 })),
  ] };

  // death: the blow doubles him over, his free hand to his side; he sets the butt down and hangs on the standard to stay up, then sinks to his knees
  // with his fists on it and his helm against it; his fists slide off and he goes down on his face, and the standard
  // falls over him and lies, its cloth heaped where its head came down
  const lean = (o) => P({ w: 180, both: -9, afT: undefined, ...o });
  const d0 = P({ hip: [-2, 31], lean: 20, curl: 14, tw: 0.4, anT: [11, 37], w: 146.31, both: undefined, af: [24, 70], hf: 'open', ht: 18, fn: [6, 0, 0], ff: [-9, 1, 12], sag: 0.8, fs: 0.5 });
  const d1 = lean({ hip: [-1, 31], lean: 10, curl: 6, anT: [PL, 44], gr: 44, fn: [8, 0, 0], ff: [-8, 0, 0], ht: 6, sag: 0.8, fs: 0.3 });
  const d2 = lean({ hip: [-3, 19], lean: 14, curl: 8, anT: [PL, 34], gr: 34, fn: [8, 0, 0], ff: [-13, 0.2, 70], ht: 12, sag: 0.9, fs: 0.2, fph: 0.6 });
  const d3 = lean({ hip: [-3, 17], lean: 22, curl: 14, anT: [PL, 26], gr: 26, fn: [8, 0, 0], ff: [-13, 0.2, 70], ht: 24, sag: 0.95, fs: 0.1, fph: 1 });
  const fall = { wn: null, hn: 'open', hf: 'open' };
  const d4 = P({ ...fall, floorW: [PL, 0, 135], gr: 0, floorBack: 0, hip: [-1, 13], lean: 50, curl: 14, an: [70, 20], af: [84, 14], fn: [6, 0.2, 60], ff: [-12, 0.2, 76], ht: 20, sag: 0.6, fs: -0.4, fph: 1.6 });
  const d5 = P({ ...fall, floorW: [PL, 1.5, 90], gr: 0, floorBack: 1, heap: 1, hip: [-4, 6], lean: 84, curl: 4, an: [96, 4], af: [102, 4], fn: [-32, 0.2, 82], ff: [-36, 0.2, 82], helm: 'down', hx: 2, hy: 2, fs: 0 });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, rally, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
