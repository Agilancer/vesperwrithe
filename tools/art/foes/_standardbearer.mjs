// The Iron Ward's standard-bearer (kind `standardbearer`, atlas foe_lords) on the garrison's plate rig
// (tools/art/foes/_plate.mjs): one of General Varkoth's Iron Ward, the barracks' own colours on a spear. A living man
// in plain grey plate edged in gold (the pauldrons' rims, the faulds' hem, the sabatons' tops), a sallet with its tail
// swept down behind and a bevor standing proud under the sight, a gilt rivet on its crown, the dark of its sight. The
// standard is a spear longer than he is tall: an ash pole shod in iron, a gilt collar and a long steel leaf at its head,
// and laced down the pole under the head the Ward's colours, a tapering gold standard with the iron tower on it. It hangs
// by its own weight from the pole whichever way the pole lies, and swings a beat behind it. He carries it at the port,
// leaned forward in both fists; thrusts it level with a long lunge; and to rally the Ward lifts it high, drives its butt
// into the floor and calls. Timing, boxes and events are the old clips' to the tick (src/foes/lords.js reads them;
// lords.mjs puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, snapU, GD, WD, SM, L2, f, add, dir, perp, lerp, clamp, local, px, blend, litSide, unit, dot2, neg } from './_plate.mjs';
import { PHOBOS as PH, ENV } from '../palette.mjs';

const GY = PH.grey, IR = ENV.iron, K = 1.03;
// the Ward's grey plate: Phobos's grey, its glint the marble's near-white
const M = [...GY, ENV.marble[7]];

// ---- the sallet: 0-6 grey plate, g G the gilt (the rivet on the crown, the bevor's rim), k the dark of the sight. A round
// skull whose tail sweeps back and down over the nape; the visor's face falls straight to the sight; the bevor rises
// from the throat to just under it and stands two pixels proud of the visor, its gilt rim catching the light
const SALLET = { at: [10, 14], mt: [9, 0], shear: 0.14, g: [
  '.......23gG55.....',
  '.....1223344566...',
  '...1122333444556..',
  '..11122333444455..',
  '.111122233344445..',
  '.111122233344445..',
  '011112222kkkkkk3..',
  '11110.111222gggGG.',
  '110...112223334456',
  '10.....11223334456',
  '.......1122333445.',
  '........11223344..',
  '........0112233...',
  '.........0112.....',
  '.........011......'] };
// the same sallet fallen on its back, seen in profile and turned a quarter: the crown and its rivet toward his head, the
// sight and the proud bevor uppermost, the tail along the flags toward his feet, its tip down on them; lit from above,
// the dome's rim brightest
const SUPINE = { at: [14, 8], g: [
  '........56.......',
  '.......G4566.....',
  '..5665.g44445....',
  '.65544kg44443....',
  '.65444kg33333....',
  '554444kg333322...',
  '544444k2333221...',
  'G44433k22222kk0..',
  'g33333k22221kkk0.',
  '333333222111k0...',
  '2233222211110....',
  '.22222221111.....',
  '..11222222234....',
  '...01111223445...',
  '.....00001112342.',
  '..........000110.'] };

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
// the standard fallen flat: its cloth lies along the pole on the flags, seen all but edge on, a strip of gold with the top
// of the tower showing in it
function strip(L, q0, q1) {
  const xa = Math.round(Math.min(q0[0], q1[0])), xb = Math.round(Math.max(q0[0], q1[0])), y = Math.round((q0[1] + q1[1]) / 2), mid = Math.round((xa + xb) / 2);
  for (let x = xa; x <= xb; x++) {
    const e = x === xa || x === xb, fold = Math.cos((x - xa) * 0.9);
    L.px(x, y - 3, e ? GD[2] : GD[fold > 0.3 ? 4 : 3]); L.px(x, y - 2, GD[e ? 1 : 2]); L.px(x, y - 1, GD[1]);
  }
  TOWER.slice(0, 2).forEach((r, j) => [...r].forEach((ch, i) => { if (TC[ch]) L.px(mid - 2 + i, y - 3 + j, TC[ch]); }));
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
  if (!p.bare && !(p.lying && p.flat)) flag(L, add(h, u, aH), [-u[0], -u[1]], (p.fwd ? n[0] < 0 : n[1] < -0.2) ? [-n[0], -n[1]] : n, { sag: p.sag, sw: p.fs, ph: p.fph, amp: p.famp });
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
}

const R = plateRig({
  M, k: K, wide: 1.06, chest: 1.0, armW: 0.94, rim: 5, helm: SALLET, neck: 0.4, pauldron: 0,
  stand: { hip: [0, 32], lean: 3, curl: 1, anT: [11, 41], w: 153.43, both: -15, fn: [6, 0, 0], ff: [-7, 0, 0] },
  wlen: TOT - GR,
  springs: { fs: ['neck', 0.1, 0.26, 0.06, 0.04] },
  weapon: standard,
  // the faulds' lowest lame hemmed in gilt
  torso: ({ u, df, db }) => (u < 0.45 ? GD[db < 1 ? 1 : df < 2.5 ? 4 : 3] : undefined),
  // after the legs: the far pauldron (it sits behind the chest) and the gilt along both sabatons' tops
  skirt: (L, { T, g }) => { pauldron(L, T, g, g.armF, 1); for (const [lg, far] of [[g.legF, 1], [g.legN, 0]]) sabatonTop(L, T, lg, far); },
  skirtSep: M[0],
  // over everything: the near pauldron, and a thrust's streak along the shaft
  // lying on his back, the near pauldron sinks under the helm
  over: (L, { T, g, p }) => { if (p.pzUnder) pauldron(L, T, g, g.armN, 0); },
  front: (L, { T, g, p }) => {
    if (!p.pzUnder) pauldron(L, T, g, g.armN, 0);
    if (p.trail) streak(L, p.trail, T);
    // the colours fallen flat on the flags, over him: the pole that carries them lies behind him
    if (p.flat && p.floorW) { const [x, h, w] = p.floorW, u = snapU(dir(w)), q = T([x, -h]); strip(L, add(q, u, HT - HL), add(q, u, HT)); }
  },
});
R.HELMS.side = SUPINE;

// ---- the pauldrons (the rig's are off, for their rims): a domed cop and two lames, carried half by the arm and half by
// the chest; one glint on the dome, and a 1 px gilt rim running unbroken round the lames' sides and lower edge
function pauldron(L, T, g, a, far) {
  const st = (i) => M[clamp(i - far, 0, 6)], z = (far ? 0.92 : 1) * 1.06, sh = T(a.sh), ua = unit(a.sh, a.el);
  const ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : neg(n0), c = add(sh, ax, -0.6);
  local(L, c, ax, n, 9 * z + 2, (A0, B0, X, Y) => {
    const aa = A0 / z, b = B0 / z, s = b / 5;
    const dome = (aa / 4.2) ** 2 + (b / 5) ** 2 <= 1 && aa < 1.8;
    const h1 = 4.6 - (aa - 1.2) * 0.2, h2 = 4 - (aa - 3.4) * 0.3;
    const l1 = aa >= 1.2 && aa < 3.6 && Math.abs(b) < h1, l2 = aa >= 3.4 && aa < 5.6 && Math.abs(b) < h2;
    if (!dome && !l1 && !l2) return 0;
    if (dome && aa < 1.8 && (aa > 1.1 || !l1)) {
      if (aa > 1.1) return st(1);
      const up = ((X + 0.5 - c[0]) * L2[0] + (Y + 0.5 - c[1]) * L2[1]) / (4.6 * z);
      if (!far && up > 0.62) return M[6];
      if (!far && up > 0.36) return M[5];
      const v = s * 0.8 - (aa / 4.2) * 0.5; return st(v > 0.35 ? (far ? 4 : 3) : v > -0.45 ? 3 : 2);
    }
    const hw = l2 && aa >= 3.4 ? h2 : h1;
    if ((l2 && aa > 5.6 - 1 / z) || (hw - Math.abs(b)) * z < 1) return GD[far ? 2 : s > 0.2 ? 4 : s > -0.4 ? 3 : 2];
    if (l1 && aa < 3.4) { if (aa > 3) return st(1); return st(s > 0.6 ? 4 : s > -0.3 ? 3 : 2); }
    return st(s > 0.6 ? 4 : s > -0.2 ? 3 : 2);
  });
}
// the gilt on a sabaton's top lame, where the greave meets it: the top row of the rig's own sabaton grids
const SABTOP = { flat: [1, 4], tip: [1, 3], heel: [1, 3] };
function sabatonTop(L, T, lg, far) {
  const an = T(lg.ankle), key = lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', [x0, x1] = SABTOP[key];
  const bx = Math.round(an[0] - 2), by = Math.round(an[1] - 1);
  for (let x = x0; x <= x1; x++) L.px(bx + x, by, GD[far ? 2 : x > x0 + 1 ? 4 : 3]);
}
// a thrust's streak: one pale line laid back along the shaft's axis from behind the leaf, broken over its first third,
// thinning into the dark
function streak(L, st, T) {
  const q0 = T(st.at), u = st.u;
  for (let t = 0; t <= st.len; t++) {
    const k = t / st.len, q = add(q0, u, -t);
    if (k < 0.34 && t % 3 === 2) continue;
    if (k > 0.75 && t % 2 === 1) continue;
    px(L, q[0], q[1], SM[k < 0.4 ? 3 : k < 0.75 ? 2 : 1]);
  }
}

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
  // tell); then the long lunge, both fists driving it and the shaft running on through the front one, the front foot
  // stepping out and stamping, the leaf out at your chest; held; the front foot lifted back to the guard and the
  // standard raised to the port. The back foot never leaves its place: only its heel comes up
  const a0 = P({ hip: [-1, 32], lean: 2, anT: [8, 42], w: 116.57, both: -15, fn: [6, 0, 0], ff: [-7, 0, 0], sag: 0.6, fph: 0.3 });
  const a1 = P({ hip: [-5, 31], lean: -6, curl: -2, tw: -0.6, anT: [-2, 44], w: 90, both: -14, fn: [8, 1, -10], ff: [-7, 0, 0], ht: -3, sag: 0.75, fph: 0.6 });
  const a2 = P({ hip: [1, 29], lean: 16, curl: 4, tw: 0.8, anT: [16, 43], gr: 18, w: 90, both: -14, fn: [14, 3, 6], ff: [-7, 0, 0], ht: 4, sag: 0.4, fs: 0.7 });
  const a3 = P({ hip: [3, 27], lean: 30, curl: 7, tw: 1.4, anT: [24, 43], gr: 18, w: 90, both: -15, fn: [17, 0, 0], ff: [-7, 1.5, 18], ht: 8, sag: 0.35, fs: 0.95 });
  const a4 = P({ hip: [3, 26], lean: 32, curl: 7, tw: 1.4, anT: [25, 42], gr: 18, w: 90, both: -15, fn: [17, 0, 0], ff: [-7, 2, 22], ht: 9, sag: 0.45, fs: 0.6, fph: 0.8 });
  const a5 = P({ hip: [1, 29], lean: 16, curl: 4, tw: 0.9, anT: [16, 42], gr: 20, w: 101.31, both: -15, fn: [12, 3, 12], ff: [-7, 0, 0], ht: 4, sag: 0.5, fs: -0.3, fph: 1.4 });
  const a6 = { ...mix(a5, GUARD, 0.6), w: GUARD.w, gr: GR, both: -15, fn: [6, 0, 0], ff: [-7, 0, 0], sag: 0.55, fs: -0.2, fph: 1 };
  const TRAIL = (p, l) => { const hd = solve(p).armN.hand, gr = p.gr ?? GR; return { at: [hd[0] + LEAF - gr - 1, hd[1] - 1], u: [1, 0], len: l }; };
  const attack = { loop: false, frames: [
    f(5, a0), f(12, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, trail: TRAIL(a2, 16) }),
    f(3, { ...a3, trail: TRAIL(a3, 20) }, { hit: [38, -48, 47, 9] }),
    f(6, a4, { hit: [39, -47, 47, 9] }),
    f(5, a5), f(6, a6),
  ] };

  // the rally: he lifts the standard upright off the floor in both fists; heaves it up over his head on his toes (the
  // tell); drives the butt down into the flags before his front foot, the cloth flung up; and holding it planted in his
  // far fist throws the near one out at you, calling the Ward on, the cloth flying; then takes it up to the port again
  const PL = 9;                                                                            // where the butt comes down
  const up = (o) => P({ w: 180, both: undefined, afT: undefined, ...o });
  const r0 = up({ hip: [-1, 32], lean: 1, anT: [9, 46], gr: 20, both: -12, fn: [6, 0, 0], ff: [-7, 0, 0], sag: 0.7, fs: 0.2, ht: -2 });
  const r1 = up({ hip: [-1, 36], lean: 1, curl: -3, anT: [4, 72], gr: 28, both: -6, fn: [6, 3, 40], ff: [-7, 3, 40], ht: -8, sag: 0.85, fs: -0.2, fph: 0.6 });
  const plantP = { hip: [1, 28], lean: 12, curl: 4, anT: [PL, 49], gr: 49, fn: [10, 0, 0], ff: [-9, 1, 14], ht: 6 };
  const r2 = up({ ...plantP, both: -16, sag: 0.05, fs: -0.9, fph: 1.2, famp: 1.2 });
  const r3 = P({ wn: null, hn: 'fist', floorW: [PL, 0, 180], gr: 0, both: undefined, afT: [PL - 1, 47], hf: 'fist', an: [100, 0], hip: [0, 32], lean: -3, curl: -3, fn: [9, 0, 0], ff: [-8, 0, 0], ht: -10, sag: 0.05, fs: -0.9, fph: 2.2, famp: 1 });
  const r4 = up({ hip: [0, 32], lean: 2, anT: [11, 42], w: GUARD.w, gr: GR, both: -15, fn: [6, 0, 0], ff: [-7, 0, 0], sag: 0.6, fs: 0.3, fph: 2.8 });
  const rally = { loop: false, frames: [
    f(6, r0), f(10, r1, { ev: { tell: 1 } }), f(4, r2, { ev: { shake: 1, plant: 1 } }), f(24, r3, { ev: { call: 1 } }), f(8, r4),
  ] };

  // hurt: the blow rocks him back on his heels, the head of the standard thrown back, the sallet snapped up
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 32], lean: -9, curl: -6, anT: [7, 44], w: 168.69, both: -13, ht: -12, fn: [7, 2, -14], sag: 0.9, fs: -0.6 })),
    f(8, P({ hip: [-2, 32], lean: -2, curl: -2, anT: [9, 42], w: 161.57, both: -14, ht: -4, sag: 0.7, fs: -0.3, fph: 0.6 })),
  ] };

  // death: the blow doubles him over, his free hand to his side. He sets the butt down before him and hangs on the
  // standard to keep the colours up: his knees give, but he stays on his feet, his fists climbing the pole as it tips
  // back over him under his weight; then he goes over backward with it, the cloth coming down over him, and lies on his
  // back with the standard fallen along the flags behind him and its colours flat across him
  const BT = 12, on = (w, gr, o) => { const u = dir(w), q = [BT + u[0] * gr, -u[1] * gr]; return P({ w, gr, anT: q, both: -9, afT: undefined, ...o }); };
  const d0 = P({ hip: [-2, 31], lean: 20, curl: 14, tw: 0.4, anT: [11, 37], w: 146.31, both: undefined, af: [24, 70], hf: 'open', ht: 18, fn: [6, 0, 0], ff: [-9, 1, 12], sag: 0.8, fs: 0.5 });
  const d1 = on(180, 40, { hip: [-3, 29], lean: -2, curl: 2, fn: [7, 0, 0], ff: [-9, 0, 0], ht: 4, fwd: 1, sag: 0.55, fs: -0.1 });
  const d2 = on(194, 47, { hip: [-5, 25], lean: -9, curl: -2, fn: [7, 0, 0], ff: [-9, 0.5, 10], ht: -4, both: -8, fwd: 1, sag: 0.4, fs: -0.3, fph: 0.6 });
  const d3 = on(198, 52, { hip: [-7, 21], lean: -15, curl: -4, fn: [7, 0, 0], ff: [-9, 1, 16], ht: -10, both: -7, fwd: 1, sag: 0.3, fs: -0.45, fph: 1 });
  const fall = { wn: null, hn: 'open', hf: 'open' };
  const d4 = P({ ...fall, floorW: [22, 0, 225], gr: 0, floorBack: 0, hip: [-10, 13], lean: -52, curl: -10, an: [200, 10], af: [190, 12], fn: [12, 2, -24], ff: [2, 1, -16], ht: -14, sag: 0.9, fs: 0.3, fph: 1.6 });
  const d5 = P({ ...fall, floorW: [32, 1.5, 270], gr: 0, floorBack: 1, flat: 1, pzUnder: 1, hip: [-12, 5], lean: -84, curl: -4, an: [80, 10], af: [100, 10], fn: [18, 1.5, -80], ff: [10, 0.5, -70], helm: 'side', hx: -6, hy: 5, fs: 0 });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, rally, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.7 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;
