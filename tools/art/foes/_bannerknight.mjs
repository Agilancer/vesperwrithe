// The Banner Knight (kind `bannerknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The garrison's
// standard-bearer: a round close helm ringed with a gilt circlet and a short plume, a herald's wine tabard to the knee
// with short wide sleeves, the castle's bell on the chest. The standard is taller than he is: a dark pole shod in steel,
// a gilt knop and a steel spike at its head, and under them a crossbar from which the wine banner hangs, the bell on it
// too. He stands at the order, the butt by his front foot; raises it overhead and waves it to rally the line; couches
// it to jab with the spike. Timing, root motion, boxes and events are the old clips' to the tick (src/foes/knights.js).
import { plateRig, collapse, FG, GD, WD, O, VOID, f, add, sub, dir, perp, lerp, clamp, ribbon, local, px, blend, snapU, litSide, unit, len, drawStreak } from './_plate.mjs';

const S = FG.steel, WN = FG.wine, PL = FG.plume;
// his steel tops out one step short of the white: the one white on him is the 2-px glint on his crown (w)
const M = [...S.slice(0, 6), S[5]];
// ---- the crowned great helm: flat-topped and tall, a gilt crown band round its top with three raised points, one small
// glint under it; a sight slit with the oath-light in it, ringed in dark steel. 0-6 steel, k the dark of the slit, e E
// the light, d g h G the gilt, w the glint
const CROWN = { at: [6, 14], mt: [2, 2], shear: 0.14, pal: { h: GD[3], d: GD[1], w: S[6] }, g: [
  '..dg...gh..hG..',
  '..dg...gh..hG..',
  '.dgghhhhhhhGGG.',
  '.ddggghhhhhhhG.',
  '.0112233344ww4.',
  '.0112233344454.',
  '.0112233332223.',
  '.01122kkkkeEe1.',
  '.0112233321112.',
  '.011223334443..',
  '.011223334432..',
  '.0112233332....',
  '..01122332.....',
  '...0112221.....',
  '....01110......'] };
// the plume: a spray of three swept feathers rising from a gilt socket at the back of the crown and streaming back
const PLUME = [
  '...3344..',
  '.2333444.',
  '22...234.',
  '2.....34.',
  '......23.',
  '......hG.'];
const PLC = { 2: PL[2], 3: PL[3], 4: PL[4], h: GD[2], G: GD[4] };
const PSOCK = [6, 5];

// ---- the standard: along the pole from the butt (a steel shoe), the crossbar at SPAR, the gilt knop, the spike to TOT.
// The banner hangs FH from the crossbar and stands FW out from the pole, always on the side the crossbar points (ahead of
// the pole when it stands): it never changes sides, only the cloth swings. GR is where his fist holds it at the order
const TOT = 85, SPAR = 71, KNOP = 72, SPK = 77, FH = 26, FW = 22, GR = 44;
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
// the bell device in gilt: crown, shoulders, the flared lip and the clapper. A small one on his chest, a large one on the
// banner
const BELL = [
  '..h..',
  '.hGG.',
  '.hGG.',
  'ghhGG',
  'ggggg',
  '..g..'];
const BIG = [
  '...h...',
  '..hGG..',
  '.hhGGG.',
  '.hhGGG.',
  '.hhGGG.',
  'ghhhGGG',
  'ggggggg',
  '...g...'];
const GT = { g: GD[2], h: GD[3], G: GD[4], d: GD[1] };
const rot = (rows) => { const w = rows[0].length; return Array.from({ length: w }, (_, c) => rows.map((r) => r[c]).reverse().join('')); };   // a quarter clockwise
const turns = (g) => { const r = [g]; for (let i = 1; i < 4; i++) r.push(rot(r[i - 1])); return r; };
const BELLS = turns(BELL), BIGS = turns(BIG);
// the device with its crown toward `up`, centred on c; bend [column, rows]: the columns from that one on dropped by a fold
function device(L, c, up, big, bend) {
  const q = Math.abs(up[0]) > Math.abs(up[1]) ? (up[0] > 0 ? 1 : 3) : up[1] < 0 ? 0 : 2, g = (big ? BIGS : BELLS)[q], h = g.length, w = g[0].length;
  const x0 = Math.round(c[0] - w / 2), y0 = Math.round(c[1] - h / 2);
  g.forEach((r, j) => [...r].forEach((ch, i) => { if (GT[ch]) L.px(x0 + i, y0 + j + (bend && i >= bend[0] ? bend[1] : 0), bend && i >= bend[0] && ch === 'G' ? GD[3] : GT[ch]); }));
}
// the banner from its crossbar: Q the crossbar's root at the pole, R along the crossbar (out from the pole), H the way it
// hangs (down the pole). o: sw (its lower part swung out along R, or back past the pole), dr (its far part dragged along
// H), ph (the ripple's phase), amp (how hard the free edges flutter), bar (draw the crossbar). A gilt fringe on its tails
function banner(L, Q, R, H, o = {}) {
  const sw = o.sw || 0, dr = o.dr || 0, ph = o.ph || 0, amp = o.amp ?? 0.9, D = 1 - dr * sw;
  const ext = FH + FW + 10;
  for (let y = Math.floor(Q[1] - ext); y <= Math.ceil(Q[1] + ext); y++) for (let x = Math.floor(Q[0] - ext); x <= Math.ceil(Q[0] + ext); x++) {
    const d = [x + 0.5 - Q[0], y + 0.5 - Q[1]], a = d[0] * H[0] + d[1] * H[1], b = d[0] * R[0] + d[1] * R[1];
    const a0 = (a - dr * b) / D, b0 = (b - sw * a) / D;
    if (a0 < 0 || b0 < 0) continue;
    const fly = FW + amp * Math.sin(a0 * 0.5 + ph) - 0.3, tail = FH + amp * Math.sin(b0 * 0.6 + ph * 1.3);
    if (b0 > fly || a0 > tail) continue;
    const nd = (a0 - (tail - 7)) * 1.3; if (o.notch !== false && Math.abs(b0 - FW / 2) < nd) continue;    // the swallowtail
    const fold = Math.cos(b0 * 0.58 - ph * 0.9 + a0 * 0.05);
    let c;
    if (a0 < 1.6) c = WN[b0 < 1.2 ? 1 : 2];                                                    // the sleeve over the crossbar
    else if (b0 < 1.2) c = WN[1];                                                             // laced round the pole
    else if (a0 > tail - 1.5 || (nd > -1.3 && Math.abs(b0 - FW / 2) < nd + 1.3)) c = GD[fold > 0.2 ? 3 : 2];   // the fringe
    else if (fold > 0.5) c = a0 < 10 && fold > 0.88 ? WN[4] : WN[3];
    else if (fold < -0.45) c = WN[1];
    else c = WN[2];
    L.px(x, y, c);
  }
  const cb = add(add(Q, H, FH * 0.4 + dr * (FW / 2)), R, FW / 2 + sw * FH * 0.4);
  device(L, cb, [0, -1], true);   // the bell hangs upright in the cloth whichever way the pole lies
  if (o.bar !== false) {   // the crossbar: dark wood lit on its top, a gilt cap at its end
    for (let t = -0.5; t <= FW + 1.2; t += 0.4) { const q = add(Q, R, t); px(L, q[0], q[1], t > FW ? GD[4] : WD[4]); const q2 = add(q, H, 0.9); if (t <= FW) px(L, q2[0], q2[1], WD[2]); }
  }
}
// the standard in the fist h, pointing u (to the spike); p.gr: where the fist is along it from the butt; p.bare: the
// banner gone from it; p.lying: on the flags or falling free (p.flag: its banner still on it)
function standard(L, h0, u, p) {
  const h = [Math.round(h0[0]), Math.round(h0[1])], gr = p.gr ?? GR, n = perp(u), lit = litSide(n);
  const a0 = -gr, aS = SPAR - gr, aK = KNOP - gr, aP = SPK - gr, a1 = TOT - gr;
  if (!p.bare && (!p.lying || p.flag)) banner(L, add(h, u, aS), n, [-u[0], -u[1]], { sw: p.sw, dr: p.dr, ph: p.ph, amp: p.amp });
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

// the bell on his chest, where the arm that holds the standard out leaves it clear
const BELL_U = 7.6, BELL_V = 1;
const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0, chest: 1.16, neck: 1.2,
  M, helm: CROWN,
  stand: { hip: [0, 32], lean: 0, curl: -2, ht: -3, anT: [14, 44], w: 180, gr: GR, afT: [-3, 31], afB: -1, fn: [3, 0, 0], ff: [-6, 0, 0] },
  wlen: TOT - GR,
  springs: { tb: ['hip', 0.08, 0.2, 1.5, 0.7] },
  weapon: (L, h, u, p) => standard(L, h, u, p),
  // the tabard over the breastplate: wine in flat bands, the fold under the arm, a gilt neckline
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
  // the bell on the chest, upright with him
  over: (L, { T, g, p }) => { if (p.noBell) return; const c = T(g.at(BELL_U, BELL_V)); device(L, c, g.u2, false); },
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
  },
  skirtSep: WN[0],
  // the near sleeve over the upper arm; the banner laid over him when he has fallen
  front: (L, { T, g, p, F }) => { if (!p.noSleeve) sleeve(L, T, g, g.armN, false); if (p.shroud) shroud(L, T, p.shroud); },
  // the plume in its gilt socket at the back of the crown
  crest: (L, { head, T }) => {
    if (!head || !head.mt) return; const q = T(head.mt), x0 = Math.floor(q[0]) - PSOCK[0], y0 = Math.floor(q[1]) - PSOCK[1];
    PLUME.forEach((r, j) => [...r].forEach((ch, i) => { if (PLC[ch]) L.px(x0 + i, y0 + j, PLC[ch]); }));
  },
  crestSep: S[0],
});
// a herald's sleeve: a square flap from the top of the shoulder over the upper arm, falling with it, its hem gilt
function sleeve(L, T, g, arm, far) {
  const ua = unit(arm.sh, arm.el), hd = unit([0, 0], [ua[0] * 0.8, ua[1] * 0.8 + 0.3]), n = perp(hd), lf = litSide(n);
  const A = T(add(add(arm.sh, g.u2, 1.4), hd, -0.4)), l = 5.2, w = 2.6;
  local(L, A, hd, n, 8, (a, b) => {
    if (a < 0 || a > l || Math.abs(b) > w) return 0; const q = b * lf;
    if (a > l - 1.2) return far ? GD[1] : GD[q > 0 ? 3 : 2];
    if (far) return WN[q > 1.4 ? 2 : 1];
    if (q < -1.7) return WN[0];
    if (q > 1.4 || a < 1) return WN[4];
    return WN[3];
  });
}
// the banner laid over him: a cloth over his shape (d.top [x, h] from the back to the front: its line over him) falling to
// the flags. Its folds fan down from the high points it hangs from (d.peaks): creases, each with a lit ridge beside it,
// lit on the side toward the light and shadowed behind; its hem pools on the flags in clusters (d.pool [x, width,
// height]); the bell on its flank is broken by a fold (d.dev [x, h], d.bend); the crossbar it hangs from runs down its
// head (d.bar [x, h, x, h]) or shows its end (d.cap [x, h])
function shroud(L, T, d) {
  const pr = d.top, ph = d.ph || 0, x0 = pr[0][0], x1 = pr[pr.length - 1][0], N = d.fan ?? 6;
  const topAt = (x) => { if (x <= x0) return pr[0][1]; if (x >= x1) return pr[pr.length - 1][1]; for (let i = 0; i + 1 < pr.length; i++) { const [xa, ha] = pr[i], [xb, hb] = pr[i + 1]; if (x >= xa && x <= xb) return lerp(ha, hb, (x - xa) / (xb - xa || 1)); } return 0; };
  const put = (x, h, c) => { const q = T([x, -h - 1]); L.px(q[0], q[1], c); };
  for (let x = x0; x < x1; x++) {
    const top = Math.round(topAt(x + 0.5) - 0.01); if (top < 0) continue;
    let pk = d.peaks[0]; for (const q of d.peaks) if (Math.abs(q[0] - x - 0.5) < Math.abs(pk[0] - x - 0.5)) pk = q;
    const dx = x + 0.5 - pk[0], side = dx > 1 ? 1 : dx < -1.5 ? -1 : 0;
    for (let h = top; h >= 0; h--) {
      const dh = pk[1] - h, r = Math.hypot(dx, dh), th = Math.atan2(dx, Math.max(dh, 0.5)), fr = ((((th * N + ph) / (2 * Math.PI)) % 1) + 1) % 1;
      let i = side > 0 ? 3 : 2;
      if (h === top) i = side > 0 || r < 2 ? 4 : 3;                                              // the crest over him, catching the light
      else if (r >= 2.5) { if (fr < 0.14) i -= side < 0 ? 2 : 1; else if (fr < 0.36 && side >= 0) i += 1; else if (side < 0 && fr > 0.7) i -= 1; }
      if (h <= 1) i = Math.min(i, ((x + (h ? 1 : 0)) & 3) < 2 ? 2 : 1);                        // the hem on the flags, bunched
      put(x, h, WN[clamp(i, 0, 4)]);
    }
  }
  // the hem pooled on the flags past its ends: low mounds, lit on their tops
  for (const [x, w, hh] of d.pool || []) for (let i = 0; i < w; i++) { const t = hh - (i === 0 || i === w - 1 ? 1 : 0); for (let h = 0; h < t; h++) put(x + i, h, h === t - 1 && i > 0 ? WN[3] : WN[h ? 2 : 1]); }
  if (d.dev) device(L, T([d.dev[0], -d.dev[1]]), [0, -1], false, d.bend);
  if (d.bar) {   // the crossbar the cloth hangs from, running down its head
    const [xa, ha, xb, hb] = d.bar, n = Math.max(Math.abs(xb - xa), Math.abs(hb - ha)) * 2;
    for (let i = 0; i <= n; i++) { const t = i / n, q = T([lerp(xa, xb, t), -lerp(ha, hb, t) - 1]); L.px(Math.floor(q[0]), Math.floor(q[1]), WD[4]); L.px(Math.floor(q[0]) - 1, Math.floor(q[1]), WD[2]); }
  }
  if (d.cap) { const q = T([d.cap[0], -d.cap[1] - 1]); L.px(q[0], q[1], GD[4]); L.px(q[0] - 1, q[1], GD[3]); L.px(q[0], q[1] + 1, GD[2]); L.px(q[0] - 1, q[1] + 1, GD[1]); }
}
const { P, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function anims() {
  // idle: at the order, the standard planted ahead of his lead foot at the end of his arm, the free fist on his hip; the
  // plate settles, the banner stirs
  const idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(9, P({ hy: i === 2 || i === 3 ? -1 : 0, eye: i === 2 || i === 3 ? 1 : 0, ph: i * (Math.PI / 3), amp: 0.9 }))) };
  // walk: a proud march, the standard carried upright a hand off the flags at the end of his arm, the banner swinging a
  // beat behind
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], W = { adv: 2, x0: 6 };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(7, P({
    hip: [0, 32 + bob[i]], lean: 2, curl: -2, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: plant(i), ff: plant(i + 4),
    anT: [14, 42 + bob[(i + 7) % 8]], gr: 39, af: [[-14, 30], [-8, 30], [0, 30], [8, 30], [14, 30], [8, 30], [0, 30], [-8, 30]][i], afT: undefined,
    ph: i * (Math.PI / 4), sw: -0.12, amp: 1,
  }), { adv: 2 })) };
  // rally: the standard thrust up in both fists before his face, as high as his arms reach and clear of his helm, then
  // swept forward and back with his weight, the banner streaming behind each sweep on its own side of the pole; the light
  // flares in his sight. Then it comes down to the order again
  const up = (w, o) => P({ hip: [-1, 32], lean: -4, curl: -3, ht: -5, anT: [10, 52], w, both: 5, gr: 30, eye: 1, fn: [5, 0, 0], ff: [-7, 0, 0], ...o });
  const fore = (ph) => up(164, { hip: [1, 32], lean: 3, curl: -1, ht: -2, anT: [11, 52], fn: [6, 0, 0], ff: [-6, 1.5, 16], sw: -0.38, dr: 0.1, ph, amp: 1.2 });
  const aft = (ph) => up(196, { hip: [-2, 32], lean: -8, curl: -4, ht: -8, anT: [9, 52], fn: [5, 1.5, -14], ff: [-8, 0, 0], sw: 0.5, dr: 0.1, ph, amp: 1.2 });
  const rally = { loop: false, frames: [
    f(8, P({ hip: [0, 32], lean: -1, curl: -2, anT: [14, 47], w: 180, both: -8, gr: 45, ph: 0.6, sw: 0.1 })),
    f(6, up(180, { ff: [-7, 1.5, 16], sw: 0.15, ph: 1.4, amp: 1 })),
    f(6, fore(2.4)),
    f(6, aft(3.6), { ev: 'rally', pt: [2, -62] }),
    f(6, up(180, { lean: -2, sw: 0.05, ph: 4.6, amp: 1.2 })),
    f(6, fore(5.8)),
    f(6, aft(7)),
    f(6, up(180, { lean: -3, sw: 0.1, ph: 8, amp: 1 })),
    f(10, P({ hip: [0, 32], lean: -1, curl: -2, anT: [14, 46], w: 180, both: -8, gr: 46, ph: 9, sw: -0.1 })),
  ] };
  // the jab: the standard couched level under his arm and drawn back, then a step and the spike driven out at the chest;
  // the front foot lands and holds while he drives on over it, then lifts to draw back
  const j0 = P({ hip: [-1, 32], lean: 2, anT: [12, 40], w: 126, both: -11, gr: 34, ph: 0.5, sw: 0.1 });
  const j1 = P({ hip: [-3, 31], lean: -4, curl: -2, tw: -0.6, anT: [4, 35], w: 90, both: -11, gr: 32, fn: [6, 0, 0], ff: [-8, 0, 0], ph: 1.2, dr: 0.05 });
  const j2 = P({ hip: [3, 30], lean: 12, curl: 2, tw: 0.8, anT: [16, 35], w: 90, both: -12, gr: 31, fn: [13, 0, 0], ff: [-7, 1.5, 18], ph: 2, dr: 0.35, amp: 1 });
  const j3 = P({ hip: [3, 30], lean: 12, curl: 2, tw: 0.8, anT: [15, 35], w: 90, both: -12, gr: 31, fn: [10, 0, 0], ff: [-8, 1.5, 18], ph: 2.8, dr: 0.2 });
  const j4 = P({ hip: [1, 31], lean: 4, anT: [13, 40], w: 160, both: -11, gr: 38, fn: [10, 1.5, 0], ff: [-6, 0, 0], ph: 3.6, sw: 0.15 });
  const jab = { loop: false, frames: [
    f(8, j0), f(8, j1),
    f(3, { ...j2, streak: { at: [68, -35.5], u: [1, 0], len: 26 } }, { adv: 3, hit: [10, -44, 59, 20] }),
    f(10, j3, { hit: [10, -44, 58, 19] }), f(10, j4),
  ] };
  // hurt: knocked back upright, the standard jolted back in his fist and the banner thrown out; a step to find his feet
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, anT: [11, 40], w: 166, gr: 40, ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0], ph: 1, sw: 0.4, amp: 1.2 });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -3, anT: [12, 42], w: 174, gr: 42, ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18], ph: 2.2, sw: 0.2 });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 180, gr: GR, fn: [3, 0, 0], ff: [-6, 0, 0], ph: 3.4, sw: 0 })] };
  // death: struck, he lets the standard go; its butt skids back along the flags and its head comes down forward over him
  // on his far side, the banner riding on its crossbar, and as it lands the cloth falls across his back. He folds down
  // under it; the helm rolls out from under its edge to lie by the spike, the light seeps up out of the shroud
  const open = { wn: null, hn: 'open', hf: 'open', noBell: 1 };
  const pole = (x, h, w, o = {}) => ({ floorW: [x, h, w], floorBack: 1, gr: 0, ...o });
  const kneel = P({ ...open, ...pole(-42, 0, 128, { flag: 1, sw: 0.25, dr: -0.2, ph: 3.2, amp: 1.3 }), hip: [-2, 16], lean: 30, curl: 16, an: [30, 30], af: [40, 30], ht: 18, eye: 3, fn: [8, 0, 0], ff: [-10, 0.2, 60] });
  const heap = P({ ...open, ...pole(-58, 0.5, 90), hip: [-6, 9], lean: 72, curl: 16, an: [80, 10], af: [90, 10], fn: [-12, 0.3, 82], ff: [-16, 0.3, 84], eye: 4,
    shroud: { top: [[-14, 0], [-13.5, 5], [-12.5, 10], [-11, 14], [-9.5, 16], [-8, 16.5], [-6, 16.5], [-4, 17], [-2, 18], [0, 18.5], [2, 19.5], [4, 20.5], [5.5, 21], [7, 21], [8.5, 20.5], [10, 19], [11.5, 17], [12.5, 15.5], [13, 0]], peaks: [[6.2, 21], [-7, 16.5]], ph: 0.5, pool: [[-16, 3, 2], [12, 4, 2]], dev: [-2, 8], bend: [3, 1], cap: [15, 1] } });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, w: 172, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-2, 29], lean: 14, curl: 8, anT: [10, 33], w: 160, gr: 30, af: [20, 20], ht: 10, fn: [5, 0, 0], ff: [-8, 0, 0], eye: 2, ph: 2, sw: -0.3, amp: 1.1 }),
    buckle: P({ ...open, ...pole(-24, 0, 150, { flag: 1, sw: -0.1, dr: -0.15, ph: 2.6, amp: 1.3 }), hip: [-1, 22], lean: 18, curl: 12, an: [40, 40], af: [50, 40], fn: [8, 0, 0], ff: [-9, 2, 24], ht: 12, eye: 2 }),
    kneel,
    sink: [{ ...kneel, ...pole(-55, 0, 112), flag: 0, hip: [-3, 13], lean: 45, curl: 18,
      shroud: { top: [[-16, 0], [-15, 6], [-13, 13], [-10, 16.5], [-7, 19.5], [-4, 22], [-1, 25], [2, 27.5], [5, 29], [8, 29], [10, 28], [12, 25], [13, 21.5], [15, 15.5], [17, 9.5], [19, 3.5], [20, 0]], peaks: [[6, 29.5], [-7, 19.5]], ph: 2.2, pool: [[-18, 3, 2]], dev: [-3, 10], bend: [2, 1], bar: [12.4, 22.4, 19.4, 1.5] } },
    { ...kneel, ...pole(-58, 0, 98), flag: 0, hip: [-5, 11], lean: 60, curl: 16, an: [60, 16], af: [70, 14],
      shroud: { top: [[-15, 0], [-14, 5], [-12, 11], [-10, 14.5], [-8, 16.5], [-5.5, 18.5], [-2, 20.5], [1, 22.5], [4, 24.5], [5.5, 25.5], [7, 25.5], [8.5, 24.5], [10, 22.5], [11, 18], [13, 9], [15, 0]], peaks: [[6.2, 25.5], [-8, 16.5]], ph: 1.2, pool: [[-17, 3, 2], [14, 3, 2]], dev: [-3, 10], bend: [3, 1], bar: [10.9, 17.2, 15.2, 0] } }],
    heap, helm: [[15, 16, 'nod'], [22, 8, 'air'], [29, 3, 'rest'], [31, 4, 'rest'], [32, 3, 'rest']], wisp: [13, 9], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, rally, jab, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
