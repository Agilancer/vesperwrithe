// The Lancer (kind `lancer`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A frog-mouthed jousting
// helm bolted down to the breastplate: an overhanging skull, the sight a dark gap with the light in it, a flat lower plate
// jutting out under it. A short night-blue jupon bound in gilt at the hem and the armholes, a gilt lance-rest on the near
// breast, plate at the arms and legs. The lance is longer than he is tall: pale ash, a steel cone of a
// vamplate over the fist, a slim head and a wine pennon. He stands at the order with the lance upright and its butt by
// his front foot, lowers it into the couch, paws the floor like a charger and runs. Timing, root motion, boxes and events
// are the old clips' to the tick (src/foes/knights.js).
import { armiger, TONES as AT } from './_armiger.mjs';
import { scaleNow } from './_plate.mjs';
import { plateRig, collapse, FG, GD, LE, O, VOID, f, add, dir, perp, lerp, clamp, ribbon, local, px, blend, litSide, unit } from './_plate.mjs';

const S = FG.steel, NB = FG.nightblue, WN = FG.wine, ASH = FG.birch;
// ---- the frog-mouth: 0-6 steel, k the dark of the sight, e E the oath-light. The skull overhangs the sight (a one-pixel
// gap, the light inside it), the lower plate juts out flat beneath it and slopes back to the breastplate
const STECH = { at: [6, 12], mt: [6, 0], shear: 0.12, g: [
  '...3455665......',
  '.23445555654....',
  '1233333334455...',
  '1222222333445...',
  '12333333333445..',
  '123333333333455.',
  '1233333332111115',
  '123333332keEek..',
  '1233333321225566',
  '1233333214444443',
  '123332143333332.',
  '12332143333321..',
  '.122222222221...',
  '..01111111110...'] };

// ---- the lance: TOT px from butt to point; the vamplate VAMP px up it; couched, the fist sits COUCH px up, just behind
// the vamplate. At the order he holds it higher, the vamplate below his fist
const TOT = 81, VAMP = 22, COUCH = 19.5, TIP = TOT - COUCH;
// a shaft two pixels thick on whatever even step it is drawn at: the lit pixel toward the light (in front, or on top),
// the under-edge behind it; tone(t, side) with t along the shaft from the fist
function shaft(L, h, u, t0, t1, tone0) {
  const zk = scaleNow(), tone = (t, side) => tone0(t / zk, side); t0 *= zk; t1 *= zk;   // (a bigger man's shaft: its lengths grow, its tones are asked in the painter's own numbers)
  if (Math.abs(u[1]) >= Math.abs(u[0])) {
    const ya = h[1] + u[1] * t0, yb = h[1] + u[1] * t1;
    for (let y = Math.ceil(Math.min(ya, yb) - 0.5); y <= Math.floor(Math.max(ya, yb) - 0.5); y++) {
      const t = (y + 0.5 - h[1]) / u[1], x = Math.round(h[0] + u[0] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y, a); if (b) px(L, x - 1, y, b);
    }
  } else {
    const xa = h[0] + u[0] * t0, xb = h[0] + u[0] * t1;
    for (let x = Math.ceil(Math.min(xa, xb) - 0.5); x <= Math.floor(Math.max(xa, xb) - 0.5); x++) {
      const t = (x + 0.5 - h[0]) / u[0], y = Math.round(h[1] + u[1] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y - 1, a); if (b) px(L, x, y, b);
    }
  }
}
// the pennon hanging or flying from its hoist A-B (laced along the shaft under the head), its fly along D
function pennon(L, A, B, D, p) {
  const N = perp(D), LF = 16, ph = p.pw || 0;
  for (let s = 0; s <= 1.001; s += 0.06) for (let r = 0; r <= LF; r += 0.3) {
    if (r > LF - 5 && Math.abs(s - 0.5) < (r - LF + 5) * 0.12) continue;                         // the swallowtail
    const k = r / LF, sq = 0.5 + (s - 0.5) * (1 - 0.3 * k), base = [lerp(A[0], B[0], sq), lerp(A[1], B[1], sq)];
    const rip = Math.sin(r * 0.55 - ph) * 1.5 * k, q = add(add(base, D, r), N, rip), sl = Math.cos(r * 0.55 - ph);
    const c = r < 1.1 ? WN[1] : (s < 0.1 || s > 0.9) ? WN[sl > 0.3 ? 2 : 1] : sl > 0.45 ? WN[4] : sl > -0.35 ? WN[3] : WN[2];
    px(L, q[0], q[1], c);
  }
}
// at the charge: a hard ribbon streaming back flat under the shaft from behind the head, flicking between two shapes
const FLICK = [[0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1], [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0]];
function streamer(L, h, u, aH, p) {
  const q = add(h, u, aH), sx = Math.sign(u[0]) || 1, x0 = Math.round(q[0] - 0.5), y0 = Math.round(h[1] + u[1] * aH) + 1, off = FLICK[p.fl || 0];
  // a wave that runs down the cloth from the head to its tail, twice a stride: still at the nail, a hand deep at the
  // tail, the tail a forked pair of tongues (it used to flick between two fixed shapes)
  if (p.fw !== undefined) { const n = Math.round(21 * scaleNow());
    for (let r = 0; r < n; r++) { const t = r / (n - 1), o = Math.round(Math.sin(r * 0.5 - p.fw * Math.PI * 4) * (0.4 + t * 2.4) * Math.min(1, r / 4)), th = t > 0.78 ? 4 : 3;
      for (let j = 0; j < th; j++) { if (t > 0.78 && (j === 1 || j === 2) && r > n - 4) continue; px(L, x0 - sx * r, y0 + o + j, j === 0 ? WN[r < 2 ? 2 : 3] : j === th - 1 ? WN[1] : WN[2]); } }
    return; }
  off.forEach((o, r) => { for (let j = 0; j < 3; j++) { if (r > 12 && j === 1) continue; px(L, x0 - sx * r, y0 + o + j, j === 0 ? WN[r < 2 ? 2 : 3] : j === 2 ? WN[1] : WN[2]); } });
}
// fallen: the pennon crumpled flat on the shaft by the head
const CRUMPLE = [2, 3, 3, 2, 2, 3, 3, 2, 3, 2, 2, 1, 2, 1];
function crumpled(L, h, u, aH) {
  const sx = Math.sign(u[0]) || 1, x0 = Math.round(h[0] + u[0] * aH - 0.5), yb = Math.round(h[1]);
  CRUMPLE.forEach((n, r) => { for (let j = 0; j < n; j++) px(L, x0 - sx * r, yb - j, j === n - 1 ? WN[(r % 3) ? 3 : 2] : j === 0 ? WN[1] : WN[2]); });
}
// the vamplate: a steel cone round the shaft, va up it from the fist, its rolled lip toward the fist; mid steel, a dark
// lower edge, one glint. Cut on the shaft's snapped angle, about the shaft's own centre line, so it is the same cone
// at every angle it is drawn at
function vamplate(L, h, u, va) {
  const n = perp(u), lit = litSide(n);
  local(L, add(h, u, va), u, n, 8, (a, b) => {
    if (a < -0.3 || a > 6.5) return 0; const r = lerp(4, 1.4, clamp(a / 6.5)); if (Math.abs(b) > r) return 0;
    const q = (b * lit) / r;
    if (a < 0.9) return S[q > 0.3 ? 4 : q > -0.6 ? 2 : 1];
    if (q > 0.7 && a < 2.4) return S[6];
    if (q > 0.25) return S[4];
    if (q > -0.45) return S[3];
    return S[q > -0.75 ? 2 : 1];
  });
}
function lance(L, h0, u, p) {
  const h = [Math.round(h0[0]), Math.round(h0[1])], n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n), gr = p.gr ?? COUCH;
  const a0 = -gr, a1 = TOT - gr, va = VAMP - gr, thin = a1 - 9;
  if (p.stream) streamer(L, h, u, a1 - 10, p);
  else if (!p.lying) pennon(L, add(h, u, a1 - 10), add(h, u, a1 - 17), dir(p.pd ?? 0), p);
  // the shaft: pale ash with a dark under-edge, a steel cap on the butt
  shaft(L, h, u, a0, thin + 0.5, (t, side) => {
    if (t < a0 + 2) return S[side > 0 ? 5 : 2];
    return ASH[side > 0 ? 4 : 2];
  });
  // the head: a socket and a slim leaf
  local(L, add(h, u, thin), u, n, 11, (a, b) => {
    if (a < 0 || a > 9) return 0; const q = b * lit;
    if (a < 2.4) return Math.abs(b) < 1.1 ? S[q > 0 ? 4 : 2] : 0;
    const w = a < 4.6 ? lerp(1.1, 1.9, (a - 2.4) / 2.2) : (1.9 * (9 - a)) / 4.4; if (Math.abs(b) > w) return 0;
    return S[q > 0.25 ? 6 : q > -0.6 ? 5 : 3];
  });
  // the vamplate is drawn over the fist (the front hook); lying, it is drawn with the rest
  if (p.lying) vamplate(L, h, u, va);
  if (p.lying) crumpled(L, h, u, a1 - 10);
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'lancer', drop: ['back', 'skirt'], Z: 1.24, M: AT.FG.steel, trim: AT.ENV.gold, cloth: AT.FG.nightblue, pauld: { s: 0.95 }, coat: { k: 'tabard', ramp: AT.FG.nightblue, device: 'pale' },
  plume: { ramp: AT.PH.royal, n: 8, seg: 2.2, w: [3, 4.2, 3.8, 2.2], rake: 0.9 }, tabard: { ramp: AT.FG.nightblue, len: 16, w: 8, hem: AT.ENV.gold }, tail: { ramp: AT.FG.nightblue, len: 22, w: 12, hem: AT.ENV.gold },
  helmGrid: { at: [7, 13], mt: [4, 0], g: [
    '....2334455544.....',
    '...233445566654....',
    '..23344556666554...',
    '.2233445566665544..',
    '.223344555kkceEekk.',
    '.2233445555kkkkk566',
    '.12233444555566666.',
    '.1223344455556665..',
    '.122334445555665...',
    '.11223344455554....',
    '.1122334445554.....',
    '..11223g4g4g43.....',
    '..112233444443.....',
    '...1122333333......'] } };
const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0.95, farPauldron: 0.9, chest: 1.2, neck: 0.4,
  M: S, helm: STECH,
  stand: { hip: [0, 32], lean: 2, curl: 0, hx: -1, anT: [11, 35], w: 180, gr: 35, afT: [-3, 31], afB: 1, fn: [4, 0, 0], ff: [-7, 0, 0], pd: 30, pw: 0 },
  wlen: TIP,
  springs: { tb: ['hip', 0.08, 0.2, 1.5, 0.7] },
  weapon: lance,
  // the pennon has weight (tools/art/foes/_drape.mjs): it hangs and swings from its hoist as the lance really moves
  swing: [{ len: 12, drag: 0.9, anchor: (g, p, Rg) => { const d = (TOT - (p.gr ?? COUCH) - 13.5) * Rg.Z; return [g.armN.hand[0] + g.wu[0] * d, g.armN.hand[1] + g.wu[1] * d]; },
    out: (d) => ({ pd: Math.round((Math.atan2(d[0], d[1]) * 180) / Math.PI / 4) * 4 }) }],
  // the jupon over the breastplate: deep night-blue, gilt round the near armhole; the belt over it, a steel buckle
  torso: ({ u, v, df, db, bl, p }) => {
    if (u < bl - 0.8) return 0;
    if (u < bl + 0.9) { if (v > 1.4 && v < 3.4) return S[u > bl ? 5 : 3]; return LE[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    if (u > 16.3) return undefined;
    const vs = (-1.2 + (p.tw || 0) * 1.6) / 1.2, d = Math.hypot((u - 15.6) * 0.95, (v - vs) * 1.2);
    if (u < 15.6 && d > 4.7 && d < 5.7) return GD[v > vs ? 3 : 2];
    if (u > 15.4) return NB[0];
    if (db < 1) return NB[0];
    if (v < -2.6) return NB[0];
    if (Math.abs(v + 1.4) < 0.45 && u < 14) return NB[0];
    if (df < 1) return NB[1];
    if (df < 2.6 && u > 9.6) return NB[u > 11.4 && u < 14 ? 3 : 2];
    return NB[v > 0.6 ? 2 : 1];
  },
  // the lance-rest: a gilt hook bolted to the near breast, where the couched lance lies
  over: (L, { T, g }) => {
    const b = T(g.at(10.2, 3.4)), x = Math.round(b[0]), y = Math.round(b[1]);
    px(L, x + 2, y - 1, GD[4]); px(L, x, y, GD[2]); px(L, x + 1, y, GD[3]); px(L, x + 2, y, GD[3]); px(L, x, y + 1, S[1]); px(L, x + 1, y + 1, S[1]);
  },
  // behind him, the back of the jupon past the legs, its gilt hem
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -4, 5), a = g.at(1.2, -3.2), b = add(a, [-1.5 - sw * 0.6, 9.5]);
    ribbon(L, [T(a), T(b)], [5, 6], (s, u) => (u > 8.3 ? GD[2] : s > 0.4 ? NB[0] : NB[1]), { flat: true });
  },
  backSep: S[0],
  // its skirt over the thighs, a beat behind the hips, bound by an unbroken gilt hem
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.9, 0.4), ln = 10.5, b = add(a, [1 - sw * 0.7, ln]), m = add(a, [0.6 - sw * 0.2, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [9.4, 10, 10.8], (s, u) => {
      if (u > ln - 1.1) return GD[s < -0.2 ? 3 : 2];
      if (s > 0.7) return NB[0];
      if (s < -0.72) return NB[2];
      if (Math.abs(s - 0.18) < 0.13 && u > 2.5) return NB[0];
      return NB[1];
    }, { flat: true });
  },
  skirtSep: NB[0],
  // the near gauntlet, a step darker than the vamplate it sits behind,
  // and the vamplate over it, ringed dark wherever it lies over him, so it reads on the plate at every angle
  front: (L, { F, T, g, p, R }) => {
    if (p.wn === null || p.floorW) return;
    const hd = T(g.armN.hand), h = [Math.round(hd[0]), Math.round(hd[1])];
    F.part((L1) => R.stampHand(L1, hd, unit(T(g.armN.el), hd), p.hn || 'fist', true));
    F.part((L2) => vamplate(L2, h, g.wu, VAMP - (p.gr ?? COUCH)), { sep: VOID, sepAll: true });
  },
  ...armiger(ARMS),
});
const { P, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// the run's boxes (the old clip's, kept): the lance lies along them, its point at their far end
const RUNBOX = [[11, -43, 64, 17], [11, -42, 64, 18], [11, -40, 64, 18], [11, -40, 64, 18], [11, -40, 64, 18], [11, -42, 64, 19], [11, -43, 64, 19], [11, -42, 64, 20], [11, -40, 64, 19], [11, -40, 64, 20], [11, -40, 64, 20], [11, -42, 64, 19]];

function anims() {
  // idle: at the order, the lance upright with its butt by his front foot, the free fist on his hip; the plate settles,
  // the pennon stirs
  const idle = { loop: true, frames: [
    f(15, P({ pw: 0 })), f(13, P({ hy: -1, eye: 1, pw: 1.6 })), f(15, P({ hy: -1, eye: 1, pw: 3.2, pd: 26 })), f(13, P({ pw: 4.8, pd: 28 })),
  ] };
  // walk: a heavy march, knees apart, the lance carried upright a hand off the flags and riding a beat behind his step;
  // he drops a pixel as each foot comes down
  const bob = [-1, 0, 0, 0, -1, 0, 0, 0], W = { adv: 2.25, x0: 8, n: 8, pl: 6, lift: [4, 3] };
  // a planted foot stays on the same pixel of the floor: the distance carried is placed rounded, so it is set back by
  // that, and on the heel-off frame it is set forward so the heel lifts about the toe
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({ hip: [0, 31 + bob[i]], lean: 4, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: plant(i), ff: plant(i + 4), anT: [14, 35 + bob[(i + 7) % 8]], w: 180, gr: 33, pd: 26 + bob[i] * 6, pw: i * 0.9 }), { adv: 2.25 })) };
  // ready: the point comes down past his helm and his fist slides down to the vamplate as the butt swings up under his
  // arm onto the rest; he settles into the couch, lifts his front foot, plants it forward and scrapes it back
  const couch = (o) => P({ hip: [-2, 29], lean: 8, curl: 2, tw: 0.4, anT: [13, 36], w: 90, gr: COUCH, afT: [8, 33], fn: [9, 0, 0], ff: [-9, 0, 0], ht: -6, pd: -24, ...o });
  const ready = { loop: false, frames: [
    f(6, P({ hip: [-1, 32], lean: -2, curl: -2, anT: [11, 36], w: 144, gr: 35, afT: [2, 34], ht: -4, pd: -1, pw: 1 })),
    f(6, P({ hip: [-2, 30], lean: 4, curl: 2, tw: 0.2, anT: [13, 37], w: 108, gr: COUCH, afT: [6, 34], fn: [8, 0, 0], ff: [-8, 0, 0], ht: -4, pd: -32, pw: 2.2 })),
    f(10, couch({ fn: [10, 3.2, -14], pw: 3.4, pd: -30, eye: 1 })),
    f(6, couch({ hip: [-2, 28.5], fn: [13, 0, 0], pw: 4.6, eye: 1 })),
    f(6, couch({ hip: [-3, 28.5], fn: [8, 1.2, 24], pw: 5.8 })),
  ] };
  // run: a heavy armoured sprint keyed to the speed he reaches (3.6 px a tick, 7.2 a frame): each foot planted four
  // frames, two in the air between; he leans from the ankles over his feet, the lance couched level along the old
  // boxes, the pennon streaming back flat and flicking
  // (the game drives him at 3.6 px a tick whatever his size: the stride is keyed in the px he really covers, so a
  // grown man's planted foot stays where it was set down instead of sliding back under him)
  const ZR = R.Z || 1, SP = 7.2 / ZR, X0 = 11 / ZR, SW = [[-13.5, 5, 34], [-12, 11, 56], [-7, 15, 46], [0, 16.5, 22], [7, 14, 4], [12, 9.5, -8], [14, 5, -14], [13, 2, -8]].map(([x, y, a]) => [x / ZR, y, a]);
  const foot = (j) => (j < 4 ? (j === 3 ? [X0 - SP * j, 2, 16] : [X0 - SP * j, 0, 0]) : SW[j - 4]);
  const hipH = [29, 27.5, 26.5, 26.5, 27.5, 29.5, 29, 27.5, 26.5, 26.5, 27.5, 29.5];
  const run = { loop: true, frames: RUNBOX.map((b, i) => {
    const y = -(b[1] + 6.5), arm = Math.sin(((i - 7) / 12) * Math.PI * 2);
    return f(2, P({ hip: [1, hipH[i]], lean: 10, curl: 2, tw: 0.4, anT: [13, y], w: 90, gr: COUCH, af: [-10 + arm * 46, 60 + arm * 14], fn: foot((i + 11) % 12), ff: foot((i + 5) % 12), ht: 0, stream: 1, fw: i / 12 }), { adv: 3, hit: b });
  }) };
  // skid: both heels dug in, the lance tipping up and the pennon thrown forward as he slides; he rights himself and
  // grounds it
  const skid = { loop: false, frames: [
    f(6, P({ hip: [-3, 27], lean: -6, curl: -2, anT: [13, 37], w: 104, gr: COUCH, afT: [6, 34], fn: [11, 0, -18], ff: [-7, 0, 0], ht: -2, pd: 44, pw: 2, tb: 6 }), { adv: 3 }),
    f(8, P({ hip: [-4, 27.5], lean: -12, curl: -4, anT: [13, 38], w: 122, gr: COUCH, afT: [4, 35], fn: [11, 0, -16], ff: [-6, 0, 0], ht: -8, pd: 30, pw: 3.6, tb: 4 }), { adv: 2 }),
    f(14, P({ hip: [-2, 31], lean: -3, anT: [11, 34], w: 166, gr: 35, afT: [0, 32], fn: [6, 0, 0], ff: [-6, 0, 0], ht: -2, pd: 18, pw: 5 })),
    f(8, P({ pw: 6 })),
  ] };
  // hurt: knocked upright and back, the lance jolted out from him, the pennon on its far side; a step to find his feet,
  // and the lance back upright as it stands at the order
  const u0 = P({ hip: [-1, 32], lean: -8, curl: -5, anT: [9, 35], w: 166, gr: 35, afT: [6, 38], ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0], pd: 16 });
  const u1 = P({ hip: [-1, 31], lean: -3, curl: -2, anT: [9, 35], w: 166, gr: 35, ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18], pd: 18, pw: 2 });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 180, gr: 35, pd: 30, pw: 4, fn: [4, 0, 0], ff: [-6, 0, 0] })] };
  // death: he pitches forward onto the lance; its butt jams on the flags and holds him a moment, slanted, on his knees;
  // then it skids out from under him, clattering flat, and he goes down prone along it, the helm rolling off ahead of
  // him and the light climbing out
  const open = { wn: null, hn: 'open', hf: 'open' };
  const down = { ...open, floorW: [-6, 1.5, 90], floorBack: 1, gr: 20 };
  const kneel = P({ hip: [2, 17], lean: 45, curl: 10, anT: [27, 24], w: 135, gr: 33, afT: [23, 23], fn: [10, 0, 0], ff: [-6, 0.2, 76], ht: 14, eye: 3, pd: 5, pw: 3 });
  const s0 = P({ ...down, hip: [-5, 11], lean: 66, curl: 8, an: [70, 20], af: [60, 20], fn: [4, 0.2, 60], ff: [-10, 0.2, 80] });
  const s1 = P({ ...down, hip: [-7, 7], lean: 80, curl: 4, an: [86, 8], af: [76, 10], fn: [-14, 0.2, 80], ff: [-18, 0.2, 84] });
  const heap = P({ ...down, hip: [-9, 5], lean: 88, curl: 2, an: [70, 20], af: [40, 60], fn: [-30, 0.2, 86], ff: [-24, 0.4, 66], eye: 4 });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-2, 30], lean: 16, curl: 6, anT: [14, 33], w: 166, gr: 34, afT: [10, 30], ht: 8, fn: [6, 0, 0], ff: [-8, 0, 0], eye: 2, pd: 26, pw: 1 }),
    buckle: P({ hip: [-2, 24], lean: 30, curl: 8, anT: [18, 30], w: 153, gr: 33, afT: [15, 28], fn: [8, 0, 0], ff: [-6, 1.5, 40], ht: 10, eye: 2, pd: 13, pw: 2 }),
    kneel, sink: [s0, s1], heap,
    helm: [[12, 18, 'nod'], [18, 10, 'air'], [21, 0, 'rest'], [22, 1, 'rest'], [22, 0, 'rest']], wisp: [9, 14], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, ready, run, skid, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
