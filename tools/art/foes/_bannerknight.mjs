// The Banner Knight (kind `bannerknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The garrison's
// standard-bearer: a round close helm ringed with a gilt circlet and a short plume, a herald's wine tabard to the knee
// with short wide sleeves, the castle's bell on the chest. The standard is taller than he is: a dark pole shod in steel,
// a gilt knop and a steel spike at its head, and under them a crossbar from which the wine banner hangs, the bell on it
// too. He stands at the order, the butt by his front foot; raises it overhead and waves it to rally the line; couches
// it to jab with the spike. Timing, root motion, boxes and events are the old clips' to the tick (src/foes/knights.js).
import { plateRig, collapse, FG, GD, WD, O, VOID, f, add, sub, dir, perp, lerp, clamp, ribbon, local, px, blend, snapU, litSide, unit, len, drawStreak } from './_plate.mjs';

const S = FG.steel, WN = FG.wine, PL = FG.plume;
// ---- the close helm: 0-6 steel, k the dark of the sight and the breaths, e E the oath-light, g h G the circlet
const CIRCLET = { at: [6, 13], mt: [3, 1], shear: 0.14, pal: { h: GD[3], d: GD[1] }, g: [
  '.....12334.....',
  '...1123344555..',
  '..112233445556.',
  '.1h22h334h5566.',
  '.dgghhhhhGGGGG.',
  '.ddgggghhhhhhG.',
  '.1122kkkkeEek5.',
  '.11223344445c66',
  '.1122334455556.',
  '.0112k22111110.',
  '..011223344555.',
  '..01122334455..',
  '...011223344...',
  '....0112233....'] };
// the plume, rising from a gilt socket at the back of the crown and curling back: drawn up from its foot
const PLUME = [
  '...34..',
  '..2344.',
  '.12343.',
  '.1233..',
  '..123..',
  '...12..',
  '...hG..'];
const PLC = { 1: PL[1], 2: PL[2], 3: PL[3], 4: PL[4], h: GD[2], G: GD[4] };

// ---- the standard: along the pole from the butt (a steel shoe), the crossbar at SPAR, the gilt knop, the spike to TOT.
// The banner hangs FH from the crossbar and stands FW out from the pole; GR is where his fist holds it at the order
const TOT = 85, SPAR = 71, KNOP = 72, SPK = 77, FH = 16, FW = 15, GR = 37;
// a pole two pixels thick on whatever even step it is drawn at: tone(t, side) with t along it from h, side +1 the lit one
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
// the bell device, upright, in gilt: crown, shoulders, the flared lip and the clapper
const BELL = [
  '..h..',
  '.hGG.',
  '.hGG.',
  'ghhGG',
  'ggggg',
  '..g..'];
const GT = { g: GD[2], h: GD[3], G: GD[4], d: GD[1] };
const rot = (rows) => { const w = rows[0].length; return Array.from({ length: w }, (_, c) => rows.map((r) => r[c]).reverse().join('')); };   // a quarter clockwise
const BELLS = [BELL]; for (let i = 1; i < 4; i++) BELLS.push(rot(BELLS[i - 1]));
// the device with its crown toward `up`, centred on c
function device(L, c, up) {
  const q = Math.abs(up[0]) > Math.abs(up[1]) ? (up[0] > 0 ? 1 : 3) : up[1] < 0 ? 0 : 2, g = BELLS[q], h = g.length, w = g[0].length;
  const x0 = Math.round(c[0] - w / 2), y0 = Math.round(c[1] - h / 2);
  g.forEach((r, j) => [...r].forEach((ch, i) => { if (GT[ch]) L.px(x0 + i, y0 + j, GT[ch]); }));
}
// the banner from its crossbar: Q the crossbar's root at the pole, R along the crossbar (out from the pole), H the way it
// hangs (down the pole). o: sw (its lower part swung out along R), dr (its far part dragged along H), ph (the ripple's
// phase), amp (how hard the free edges flutter), bar (draw the crossbar)
function banner(L, Q, R, H, o = {}) {
  const sw = o.sw || 0, dr = o.dr || 0, ph = o.ph || 0, amp = o.amp ?? 0.7, D = 1 - dr * sw;
  const ext = FH + FW + 6;
  for (let y = Math.floor(Q[1] - ext); y <= Math.ceil(Q[1] + ext); y++) for (let x = Math.floor(Q[0] - ext); x <= Math.ceil(Q[0] + ext); x++) {
    const d = [x + 0.5 - Q[0], y + 0.5 - Q[1]], a = d[0] * H[0] + d[1] * H[1], b = d[0] * R[0] + d[1] * R[1];
    const a0 = (a - dr * b) / D, b0 = (b - sw * a) / D;
    if (a0 < 0 || b0 < 0) continue;
    const fly = FW + amp * Math.sin(a0 * 0.75 + ph) - 0.3, tail = FH + amp * 0.8 * Math.sin(b0 * 0.9 + ph * 1.3);
    if (b0 > fly || a0 > tail) continue;
    if (o.notch !== false && Math.abs(b0 - FW / 2) < (a0 - (tail - 4.6)) * 1.25) continue;    // the swallowtail
    const fold = Math.cos(b0 * 0.82 - ph * 0.9 + a0 * 0.06);
    let c;
    if (a0 < 1.3) c = WN[b0 < 1.2 ? 1 : 2];                                                    // the sleeve over the crossbar
    else if (b0 < 1.2) c = WN[1];                                                             // laced round the pole
    else if (fold > 0.5) c = a0 < 6 && fold > 0.86 ? WN[4] : WN[3];
    else if (fold < -0.45) c = WN[1];
    else c = WN[2];
    L.px(x, y, c);
  }
  const cb = add(add(Q, H, 6.4 + dr * (FW / 2)), R, FW / 2 + sw * 6.4);
  device(L, cb, [-H[0], -H[1]]);
  if (o.bar !== false) {   // the crossbar: dark wood lit on its top, a gilt cap at its end
    for (let t = -0.5; t <= FW + 1.2; t += 0.4) { const q = add(Q, R, t); px(L, q[0], q[1], t > FW ? GD[4] : WD[4]); const q2 = add(q, H, 0.9); if (t <= FW) px(L, q2[0], q2[1], WD[2]); }
  }
}
// the standard in the fist h, pointing u (to the spike); p.gr: where the fist is along it from the butt; p.cs: the side
// the banner hangs on (+1 perp(u)); p.bare: the banner gone from it; p.lying: on the floor
function standard(L, h0, u, p) {
  const h = [Math.round(h0[0]), Math.round(h0[1])], gr = p.gr ?? GR, n = perp(u), lit = litSide(n);
  const a0 = -gr, aS = SPAR - gr, aK = KNOP - gr, aP = SPK - gr, a1 = TOT - gr;
  if (!p.bare && !p.lying) { const cs = p.cs ?? 1, R = [n[0] * cs, n[1] * cs], Q = add(h, u, aS); banner(L, Q, R, [-u[0], -u[1]], { sw: p.sw, dr: p.dr, ph: p.ph, amp: p.amp }); }
  // the pole: dark wood lit along one side, a steel shoe on the butt
  shaft(L, h, u, a0, aK + 0.5, (t, side) => (t < a0 + 2.2 ? S[side > 0 ? 5 : 2] : WD[side > 0 ? 4 : 2]));
  // the knop: a gilt ball under the spike, lit on top, a dark collar beneath
  local(L, add(h, u, aK + 2.2), u, n, 5, (a, b) => {
    const r = Math.hypot(a * 1.05, b); if (r > 2.3) return 0; if (a < -1.4) return GD[1];
    const v = (a * 0.5 + b * lit * 0.8) / 2.3; return GD[v > 0.35 ? 4 : v > -0.3 ? 3 : 2];
  });
  // the spike: a socket and a slim four-sided leaf
  local(L, add(h, u, aP), u, n, 10, (a, b) => {
    if (a < 0 || a > a1 - aP) return 0; const q = b * lit, l = a1 - aP;
    const w = a < 1.6 ? 0.9 : a < 3.4 ? lerp(0.9, 1.6, (a - 1.6) / 1.8) : (1.6 * (l - a)) / (l - 3.4); if (Math.abs(b) > w) return 0;
    return S[a < 1.6 ? (q > 0 ? 4 : 2) : q > 0.2 ? 6 : q > -0.5 ? 5 : 3];
  });
}

const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0, chest: 1.16, neck: 1.2,
  M: S, helm: CIRCLET,
  stand: { hip: [0, 32], lean: 0, curl: -2, ht: -3, anT: [13, 37], w: 180, gr: GR, afT: [-3, 31], afB: -1, fn: [3, 0, 0], ff: [-6, 0, 0], cs: 1 },
  wlen: TOT - GR,
  springs: { tb: ['hip', 0.08, 0.2, 1.5, 0.7] },
  weapon: (L, h, u, p) => standard(L, h, u, p),
  // the tabard over the breastplate: wine in flat bands, the fold under the arm, a gilt neckline and the bell
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;
    if (u < bl + 0.9 || u > 16.3) return undefined;
    if (u > 15.4) return GD[v > 1 ? 3 : 2];
    if (db < 1) return WN[0];
    if (v < -2.6) return WN[1];
    if (Math.abs(v + 1.4) < 0.45 && u < 14) return WN[1];
    if (df < 1) return WN[2];
    if (df < 2.6 && u > 9.6) return WN[u > 11.4 && u < 14 ? 4 : 3];
    return WN[v > 0.6 ? 3 : 2];
  },
  // behind him: the back panel of the tabard to the knee
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.2, -3.2), b = add(a, [-2 - sw * 0.9, 15]);
    ribbon(L, [T(a), T(b)], [5.4, 7], (s, u) => (u > 13.6 ? GD[2] : s > 0.4 ? WN[0] : WN[1]), { flat: true });
  },
  backSep: S[0],
  // the front panel over the thighs to the knee, unsplit, a gilt hem; and the far sleeve, behind the chest
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.9, 0.4), ln = 15, b = add(a, [1 - sw * 0.7, ln]), m = add(a, [0.6 - sw * 0.25, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [9.6, 10.4, 11.6], (s, u) => {
      if (u > ln - 1.3) return GD[s < -0.2 ? 3 : 2];
      if (s > 0.78) return WN[1];
      if (s < -0.7) return WN[3];
      if (Math.abs(s - 0.15) < 0.13 && u > 2.5) return WN[1];
      if (Math.abs(s + 0.32) < 0.14 && u > 4) return WN[3];
      return WN[2];
    }, { flat: true });
    if (!p.noSleeve) sleeve(L, T, g, g.armF, true);
    // the bell on the panel, upright, a hand under the belt
    const c = T(add(g.at(-4.2, 0.6), [-sw * 0.2, 0])); device(L, [c[0] + 0.5, c[1]], [0, -1]);
  },
  skirtSep: WN[0],
  // the near sleeve over the shoulder, short and wide, its gilt hem
  front: (L, { T, g, p }) => { if (!p.noSleeve) sleeve(L, T, g, g.armN, false); if (p.drop) dropped(L, T, p); },
  // the plume in its gilt socket at the back of the crown
  crest: (L, { head, T }) => {
    if (!head || !head.mt) return; const q = T(head.mt), x0 = Math.floor(q[0]) - 3, y0 = Math.floor(q[1]) - PLUME.length + 1;
    PLUME.forEach((r, j) => [...r].forEach((ch, i) => { if (PLC[ch]) L.px(x0 + i, y0 + j, PLC[ch]); }));
  },
  crestSep: S[0],
});
// a herald's sleeve: from over the shoulder down the upper arm, flaring, its hem gilt
function sleeve(L, T, g, arm, far) {
  // a flat panel hung from the top of the shoulder: it falls straight, carried a little way by the arm, and rides up
  // along it when the arm is raised
  const ua = unit(arm.sh, arm.el), rise = clamp(-ua[1] + 0.25), k = lerp(0.3, 0.9, rise);
  const hd = unit([0, 0], [ua[0] * k, (1 - k) + ua[1] * k]), A = add(add(arm.sh, g.u2, 1.4), g.f2, 0.3), l = lerp(7.5, 5.5, rise), B = add(A, hd, l);
  const n = perp(hd), lf = (n[0] * 0.48 - n[1] * 0.62) >= 0 ? 1 : -1;
  ribbon(L, [T(A), T(B)], [6.4, 8.6], (s, u) => {
    const q = s * lf;
    if (u > l - 1.3) return far ? GD[1] : GD[q > 0.1 ? 3 : 2];
    if (far) return WN[q > 0.3 ? 2 : 1];
    if (Math.abs(s) > 0.82) return WN[q > 0 ? 2 : 0];
    if (u < 1.4) return WN[q > -0.2 ? 4 : 3];
    return WN[q > 0.35 ? 3 : q > -0.45 ? 2 : 1];
  }, { flat: true });
}
// the banner off its pole. Falling, it is the banner on its crossbar (p.drop { q [x, h] the crossbar's root, r and h the
// angles the crossbar and its hang lie at, sw, dr, ph, amp }); fallen over him, it is a drape (p.drop.prof: its top
// line over his body, [x, h] from the back to the front): it hangs from that line in straight folds `hang` deep, down to
// the flags, lit where the line falls toward the light, the bell on its flank and the crossbar lying along the top
function dropped(L, T, p) {
  const d = p.drop;
  if (!d.prof) { const Q = T([d.q[0], -d.q[1]]); banner(L, [Math.round(Q[0]), Math.round(Q[1])], snapU(dir(d.r)), snapU(dir(d.h ?? 0)), d); return; }
  const pr = d.prof, ph = d.ph || 0, x0 = pr[0][0], x1 = pr[pr.length - 1][0];
  const topAt = (x) => { for (let i = 0; i + 1 < pr.length; i++) { const [xa, ha] = pr[i], [xb, hb] = pr[i + 1]; if (x >= xa && x <= xb) return lerp(ha, hb, (x - xa) / (xb - xa || 1)); } return -1; };
  for (let x = x0; x <= x1; x++) {
    const xc = x + 0.5, top = Math.round(topAt(xc)), sl = topAt(xc + 1) - topAt(xc - 1), bot = Math.max(0, Math.round(top - d.hang - (d.amp ?? 0.6) * Math.sin(x * 0.9 + ph)));
    const fold = Math.cos((x - x0) * 0.95 + ph);
    for (let h = top; h >= bot; h--) {
      let c;
      if (h === top) c = sl < -0.6 ? WN[4] : sl < 0.8 ? WN[3] : WN[2];                     // the crest where it bends over him
      else if (h <= bot && bot > 0) c = WN[1];                                                // its hem, hanging free
      else if (h === 0) c = WN[1];                                                             // pooled on the flags
      else if (fold > 0.55) c = WN[sl > 1.2 ? 2 : 3];
      else if (fold < -0.4) c = WN[1];
      else c = WN[sl > 1.2 ? 1 : 2];
      const q = T([x, -h - 1]); L.px(q[0], q[1], c);
    }
  }
  if (d.dev) { const c = T([d.dev[0], -d.dev[1]]); device(L, c, [0, -1]); }
  if (d.bar) {   // the crossbar lying along the top, its gilt cap
    const [xa, ha, xb, hb] = d.bar, n = Math.max(Math.abs(xb - xa), Math.abs(hb - ha)) * 2;
    for (let i = 0; i <= n; i++) { const t = i / n, q = T([lerp(xa, xb, t), -lerp(ha, hb, t) - 1]); L.px(Math.floor(q[0]), Math.floor(q[1]), t > 0.93 ? GD[4] : WD[4]); L.px(Math.floor(q[0]), Math.floor(q[1]) + 1, t > 0.93 ? GD[2] : WD[2]); }
  }
}
const { P, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function anims() {
  // idle: at the order, the butt by his front foot, the free fist on his hip; the plate settles, the banner stirs
  const idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(9, P({ hy: i === 2 || i === 3 ? -1 : 0, eye: i === 2 || i === 3 ? 1 : 0, ph: i * (Math.PI / 3), amp: 0.7 }))) };
  // walk: a proud march, the standard carried upright a hand off the flags, the banner swinging a beat behind
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], W = { adv: 2, x0: 6 };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(7, P({
    hip: [0, 32 + bob[i]], lean: 2, curl: -2, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: plant(i), ff: plant(i + 4),
    anT: [13, 38 + bob[(i + 7) % 8]], gr: 34, af: [[-14, 30], [-8, 30], [0, 30], [8, 30], [14, 30], [8, 30], [0, 30], [-8, 30]][i], afT: undefined,
    ph: i * (Math.PI / 4), sw: -0.12, amp: 0.8,
  }), { adv: 2 })) };
  // rally: the standard thrust up overhead, the far fist high on the pole and the near one at his shoulder (both clear
  // of his face), and waved from side to side so the banner streams one way and then the other; the light flares in his
  // sight. Then it comes down to the order again
  const up = (w, o) => P({ hip: [-1, 32], lean: -3, curl: -3, ht: -4, anT: [14, 50], w, both: 10, gr: 30, eye: 1, ...o });
  const rally = { loop: false, frames: [
    f(8, P({ hip: [0, 32], lean: -2, curl: -2, anT: [13, 44], w: 180, both: 10, gr: 34, ph: 0.6, sw: 0.1 })),
    f(6, up(180, { sw: 0.15, ph: 1.4, amp: 1 })),
    f(6, up(194, { cs: 1, sw: 0.45, dr: 0.1, ph: 2.4, amp: 1.2 })),
    f(6, up(166, { cs: -1, sw: 0.5, dr: 0.1, ph: 3.6, amp: 1.2 }), { ev: 'rally', pt: [2, -62] }),
    f(6, up(180, { cs: -1, sw: 0.25, ph: 4.6, amp: 1.2 })),
    f(6, up(194, { cs: 1, sw: 0.45, dr: 0.1, ph: 5.8, amp: 1.2 })),
    f(6, up(166, { cs: -1, sw: 0.5, dr: 0.1, ph: 7, amp: 1.2 })),
    f(6, up(180, { cs: -1, sw: 0.2, ph: 8, amp: 1 })),
    f(10, P({ hip: [0, 32], lean: -1, curl: -2, anT: [13, 41], w: 180, both: 9, gr: 35, ph: 9, sw: -0.1 })),
  ] };
  // the jab: the standard couched level under his arm and drawn back, then the spike driven out at the chest
  const j0 = P({ hip: [-1, 32], lean: 2, anT: [12, 38], w: 126, both: -11, gr: 32, ph: 0.5, sw: 0.1 });
  const j1 = P({ hip: [-3, 31], lean: -4, curl: -2, tw: -0.6, anT: [4, 35], w: 90, both: -11, gr: 32, fn: [6, 0, 0], ff: [-8, 0, 0], ph: 1.2, dr: 0.05 });
  const j2 = P({ hip: [3, 30], lean: 12, curl: 2, tw: 0.8, anT: [16, 35], w: 90, both: -12, gr: 31, fn: [10, 0, 0], ff: [-7, 1.5, 18], ph: 2, dr: 0.35, amp: 1 });
  const j3 = P({ hip: [3, 30], lean: 12, curl: 2, tw: 0.8, anT: [15, 35], w: 90, both: -12, gr: 31, fn: [10, 0, 0], ff: [-7, 1.5, 18], ph: 2.8, dr: 0.2 });
  const j4 = P({ hip: [1, 31], lean: 4, anT: [13, 38], w: 160, both: -11, gr: 36, fn: [7, 0, 0], ff: [-6, 0, 0], ph: 3.6, sw: 0.15 });
  const jab = { loop: false, frames: [
    f(8, j0), f(8, j1),
    f(3, { ...j2, streak: { at: [68, -35.5], u: [1, 0], len: 26 } }, { adv: 3, hit: [10, -44, 59, 20] }),
    f(10, j3, { hit: [10, -44, 58, 19] }), f(10, j4),
  ] };
  // hurt: knocked back upright, the standard jolted back in his fist and the banner thrown out; a step to find his feet
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, anT: [11, 37], w: 166, gr: 37, ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0], ph: 1, sw: 0.4, amp: 1.2 });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -3, anT: [11, 37], w: 172, gr: 37, ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18], ph: 2.2, sw: 0.2 });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 180, gr: GR, fn: [3, 0, 0], ff: [-6, 0, 0], ph: 3.4, sw: 0 })] };
  // death: struck, he sags onto the standard and it tips back over his shoulder; the crossbar slips off the knop and the
  // banner drops over him as he goes to his knees, while the bare pole falls away behind him and rings on the flags. He
  // folds forward under it; the helm rolls out from under its edge, the light seeps up out of the shroud
  const open = { wn: null, hn: 'open', hf: 'open' };
  const pole = (w, h = 0) => ({ floorW: [19, h, w], floorBack: 1, gr: 0, bare: 1 });
  const kneel = P({ ...open, ...pole(242), hip: [-2, 16], lean: 30, curl: 16, an: [30, 30], af: [40, 30], ht: 18, eye: 3, fn: [8, 0, 0], ff: [-10, 0.2, 60],
    drop: { prof: [[-7, 25], [-3, 31], [1, 37], [5, 44], [9, 46], [13, 45], [16, 41]], hang: 13, ph: 3.2, amp: 0.9, dev: [5, 36], bar: [-1, 34, 13, 46] } });
  const heap = P({ ...open, ...pole(270, 0.5), hip: [-6, 9], lean: 72, curl: 16, an: [80, 10], af: [90, 10], fn: [-12, 0.3, 82], ff: [-16, 0.3, 84], eye: 4,
    drop: { prof: [[-13, 3], [-10, 9], [-6, 13], [-2, 15], [2, 15], [6, 14], [10, 11], [13, 7], [15, 2]], hang: 16, ph: 4.4, dev: [0, 8], bar: [-6, 15, 9, 14] } });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, w: 172, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-2, 29], lean: 14, curl: 8, anT: [10, 33], w: 196, gr: 33, af: [20, 20], ht: 10, fn: [5, 0, 0], ff: [-8, 0, 0], eye: 2, ph: 2, sw: 0.1 }),
    buckle: P({ ...open, ...pole(214), hip: [-1, 22], lean: 18, curl: 12, an: [40, 40], af: [50, 40], fn: [8, 0, 0], ff: [-9, 2, 24], ht: 12, eye: 2,
      drop: { prof: [[-3, 44], [1, 49], [5, 53], [9, 55], [13, 54], [17, 50], [19, 46]], hang: 11, ph: 2.6, amp: 1.2, dev: [8, 47], bar: [2, 51, 16, 55] } }),
    kneel,
    sink: [{ ...kneel, ...pole(270, 0.5), hip: [-3, 13], lean: 45, curl: 18, drop: { prof: [[-9, 7], [-6, 14], [-2, 19], [2, 22], [6, 22], [9, 19], [11, 15]], hang: 12, ph: 3.8, amp: 0.7, dev: [1, 14], bar: [-4, 20, 10, 21] } },
      { ...kneel, ...pole(270, 0.5), hip: [-5, 11], lean: 60, curl: 16, an: [60, 16], af: [70, 14], drop: { prof: [[-11, 4], [-8, 11], [-4, 16], [0, 18], [4, 18], [8, 15], [11, 11], [13, 6]], hang: 14, ph: 4.1, amp: 0.5, dev: [0, 10], bar: [-5, 17, 9, 16] } }],
    heap, helm: [[15, 16, 'nod'], [22, 8, 'air'], [29, 3, 'rest'], [31, 4, 'rest'], [32, 3, 'rest']], wisp: [13, 9], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, rally, jab, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
