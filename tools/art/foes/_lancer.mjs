// The Lancer (kind `lancer`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A frog-mouthed jousting
// helm bolted down to the breastplate, its sight a slit behind a jutting steel lip; a short night-blue jupon with a gilt
// chevron, a lance-rest bolted to the breastplate, plate at the arms and legs. The lance is longer than he is tall: ash
// in a night-blue spiral, a steel cone of a vamplate over the fist, a slim head and a wine pennon that streams behind
// it. He stands at the order with its butt on the flags by his front foot, lowers it into the couch, paws the floor
// like a charger and runs. Timing, root motion, boxes and events are the old clips' to the tick (src/foes/knights.js).
import { plateRig, collapse, FG, GD, LE, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, snapU, litSide, unit } from './_plate.mjs';

const S = FG.steel, NB = FG.nightblue, WN = FG.wine;
// ---- the frog-mouth: 0-6 steel, k the dark of the sight, e E the oath-light and c the dimmer one under it
const STECH = { at: [6, 12], mt: [6, 0], shear: 0.12, g: [
  '...3455665......',
  '.23445555654....',
  '1233333334455...',
  '1222222333445...',
  '12333333333445..',
  '123333333332115.',
  '1233333332keEek.',
  '1233333332111156',
  '1233333321444454',
  '12333321g333344.',
  '12332143g33g2...',
  '.1222222221.....',
  '..011111110.....'] };

// ---- the lance: TOT px from butt to point, the fist GR px up it, just behind the vamplate
const TOT = 81, GR = 28, VAMP = 29, TIP = TOT - GR;
function pennon(L, A, B, D, p) {
  const N = perp(D), LF = 16, ph = p.pw || 0;
  for (let s = 0; s <= 1.001; s += 0.06) for (let r = 0; r <= LF; r += 0.3) {
    if (r > LF - 5 && Math.abs(s - 0.5) < (r - LF + 5) * 0.12) continue;                         // the swallowtail
    const k = r / LF, sq = 0.5 + (s - 0.5) * (1 - 0.3 * k), base = [lerp(A[0], B[0], sq), lerp(A[1], B[1], sq)];
    const rip = Math.sin(r * 0.55 - ph) * 1.5 * k, q = add(add(base, D, r), N, rip), sl = Math.cos(r * 0.55 - ph);
    const c = r < 1.1 ? GD[3] : (s < 0.1 || s > 0.9) ? WN[sl > 0.3 ? 2 : 1] : sl > 0.45 ? WN[4] : sl > -0.35 ? WN[3] : WN[2];
    px(L, q[0], q[1], c);
  }
}
function lance(L, h, u, p) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n), gr = p.gr ?? GR, a0 = -gr, a1 = TOT - gr, va = VAMP - gr;
  // the pennon, behind the shaft: its hoist laced along the shaft under the head, its fly where the air takes it
  if (!p.lying) { const D = dir(p.pd ?? -80); pennon(L, add(h, u, a1 - 10), add(h, u, a1 - 17), D, p); }
  // the shaft: ash in a night-blue spiral, thick at the grip, slimmer toward the head, a steel cap on the butt
  const thin = a1 - 9;
  bar(L, h, u, a0, thin, 1.3, (t, s) => {
    const hw = t < va + 8 ? 1.3 : lerp(1.3, 0.75, (t - va - 8) / (thin - va - 8)); if (Math.abs(s) > hw) return 0;
    if (t < a0 + 2.2) return S[s > 0 ? 5 : 2];
    if ((((t - s * 2.4) % 7) + 7) % 7 < 2.6) return NB[s > 0.35 ? 4 : s > -0.45 ? 3 : 1];
    return WD[s > 0.35 ? 5 : s > -0.45 ? 4 : 2];
  });
  // the head: a socket and a slim leaf
  local(L, add(h, u, thin), u, n, 11, (a, b) => {
    if (a < 0 || a > 9) return 0; const q = b * lit;
    if (a < 2.4) return Math.abs(b) < 1.1 ? S[q > 0 ? 4 : 2] : 0;
    const w = a < 4.6 ? lerp(1.1, 1.9, (a - 2.4) / 2.2) : (1.9 * (9 - a)) / 4.4; if (Math.abs(b) > w) return 0;
    return S[q > 0.25 ? 6 : q > -0.6 ? 5 : 3];
  });
  // the vamplate: a steel cone over the fist, its rolled lip toward him, the light running down its lit flank
  local(L, add(h, u, va), u, n, 8, (a, b) => {
    if (a < -0.3 || a > 7) return 0; const r = lerp(4.6, 1.5, clamp(a / 7)); if (Math.abs(b) > r) return 0;
    const q = (b * lit) / r;
    if (a < 0.9) return S[q > 0.2 ? 4 : 1];
    if (q > 0.5 && a < 4.5) return S[6];
    if (q > 0.15) return S[5];
    if (q > -0.4) return S[4];
    return S[q > -0.78 ? 3 : 2];
  });
}

const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0.95, farPauldron: 0.9, chest: 1.2, neck: 0.4,
  M: S, helm: STECH,
  stand: { hip: [0, 32], lean: 2, curl: 0, anT: [12.5, 35.5], w: 166, gr: 36.6, afT: [-3, 31], afB: 1, fn: [6, 0, 0], ff: [-6, 0, 0], pd: 24, pw: 0 },
  wlen: TIP,
  springs: { tb: ['hip', 0.08, 0.2, 1.5, 0.7], pl: ['hip', 0.1, 0.24, 1.2, 0.6] },
  weapon: (L, h, u, p) => lance(L, h, u, { ...p, pd: (p.pd ?? -80) - clamp(p.pl || 0, -6, 6) * 3 }),
  // the jupon over the breastplate: night-blue in flat bands, a gilt chevron rising to the breast, a gilt collar
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;
    if (u < bl + 0.9 || u > 16.3) return undefined;
    if (u > 15.4) return GD[v > 1 ? 4 : 2];
    const ch = 13.2 - (5.6 - v) * 0.72;
    if (v > -2.2 && Math.abs(u - ch) < 0.62) return GD[df < 2.4 ? 4 : 3];
    if (db < 1) return NB[0];
    if (v < -2.6) return NB[1];
    if (Math.abs(v + 1.4) < 0.45 && u < 14) return NB[1];
    if (df < 1) return NB[2];
    if (df < 2.6 && u > 9.6) return NB[u > 11.4 && u < 14 ? 4 : 3];
    return NB[v > 0.6 ? 3 : 2];
  },
  // the lance-rest: a steel hook bolted to the near side of the breastplate, where the couched lance lies
  over: (L, { T, g }) => {
    const b = T(g.at(10.2, 3.4)), fw = g.f2, up = [-g.u2[0], -g.u2[1]];
    for (let i = 0; i < 4; i++) px(L, b[0] + fw[0] * i, b[1] + fw[1] * i, S[i === 0 ? 2 : 4]);
    const t = add(b, fw, 3.6); px(L, t[0] - up[0] * -1, t[1] - up[1] * -1, S[5]);
    px(L, b[0] + 0.5, b[1] + 1.2, S[1]);
  },
  // behind him, the back of the jupon past the legs
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -4, 5), a = g.at(1.2, -3.2), b = add(a, [-1.5 - sw * 0.6, 9.5]);
    ribbon(L, [T(a), T(b)], [5, 6], (s, u) => (s > 0.4 ? NB[0] : NB[1]), { flat: true });
  },
  backSep: S[0],
  // its skirt over the thighs: split up the middle, a gilt hem, a beat behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.9, 0.4), ln = 10.5, b = add(a, [1 - sw * 0.7, ln]), m = add(a, [0.6 - sw * 0.2, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [9.4, 10, 10.8], (s, u) => {
      if (u > ln - 3 && Math.abs(s + 0.05) < (u - (ln - 3)) * 0.09) return 0;
      if (u > ln - 1.4) return GD[s < -0.2 ? 3 : 2];
      if (s > 0.7) return NB[1];
      if (s < -0.72) return NB[3];
      if (Math.abs(s - 0.18) < 0.13 && u > 2.5) return NB[1];
      return NB[2];
    }, { flat: true });
  },
  skirtSep: NB[0],
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// the run's boxes (the old clip's, kept): the lance lies along them, its point at their far end
const RUNBOX = [[11, -43, 64, 17], [11, -42, 64, 18], [11, -40, 64, 18], [11, -40, 64, 18], [11, -40, 64, 18], [11, -42, 64, 19], [11, -43, 64, 19], [11, -42, 64, 20], [11, -40, 64, 19], [11, -40, 64, 20], [11, -40, 64, 20], [11, -42, 64, 19]];

function anims() {
  // idle: at the order. The butt on the flags by his front foot, the free fist on his hip; the plate settles, the
  // pennon stirs
  const idle = { loop: true, frames: [
    f(15, P({ pw: 0 })), f(13, P({ hy: -1, eye: 1, pw: 1.6 })), f(15, P({ hy: -1, eye: 1, pw: 3.2, pd: 20 })), f(13, P({ pw: 4.8, pd: 22 })),
  ] };
  // walk: the lance lifted a hand off the flags and carried upright, riding a beat behind his step
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], W = { adv: 2.25, x0: 6 };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({ hip: [0, 32 + bob[i]], lean: 4, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: stepFoot(i, W), ff: stepFoot(i + 4, W), anT: [12.5, 36 + bob[(i + 7) % 8]], w: 166, gr: 34, pd: -45 - bob[i] * 6, pw: i * 0.9 }), { adv: 2.25 })) };
  // ready: the point comes down past his helm, the butt swings up under his arm onto the rest; he settles into the
  // couch and paws the flags with his front foot, twice, like a charger
  const couch = (o) => P({ hip: [-2, 29], lean: 16, curl: 2, tw: 0.4, anT: [18, 36], w: 90, afT: [10, 34], fn: [9, 0, 0], ff: [-9, 0, 0], ht: -6, pd: -22, gr: 28, ...o });
  const ready = { loop: false, frames: [
    f(6, P({ hip: [-1, 32], lean: -2, curl: -2, anT: [12, 36], w: 144, gr: 35, afT: [2, 34], ht: -4, pd: -8, pw: 1 })),
    f(6, P({ hip: [-2, 30], lean: 8, curl: 2, tw: 0.2, anT: [17, 37], w: 108, gr: 31, afT: [8, 34], fn: [8, 0, 0], ff: [-8, 0, 0], ht: -4, pd: -28, pw: 2.2 })),
    f(10, couch({ fn: [11, 2.6, -14], pw: 3.4, pd: -30, eye: 1 })),
    f(6, couch({ hip: [-3, 28], fn: [4, 0.6, 22], pw: 4.6, eye: 1 })),
    f(6, couch({ hip: [-3, 28.5], fn: [8, 0, 0], pw: 5.8 })),
  ] };
  // run: a heavy armoured sprint keyed to the speed he reaches (3.6 px a tick, 7.2 a frame): each foot planted four
  // frames, two in the air between; the lance couched level along the old boxes, the pennon streaming
  const SP = 7.2, X0 = 11, SW = [[-13.5, 5, 34], [-12, 11, 56], [-7, 15, 46], [0, 16.5, 22], [7, 14, 4], [12, 9.5, -8], [14, 5, -14], [13, 2, -8]];
  const foot = (j) => (j < 4 ? (j === 3 ? [X0 - SP * j, 2, 16] : [X0 - SP * j, 0, 0]) : SW[j - 4]);
  const hipH = [29, 27.5, 26.5, 26.5, 27.5, 29.5, 29, 27.5, 26.5, 26.5, 27.5, 29.5];
  const run = { loop: true, frames: RUNBOX.map((b, i) => {
    const y = -(b[1] + 6.5), arm = Math.sin(((i - 7) / 12) * Math.PI * 2);
    return f(2, P({ hip: [2, hipH[i]], lean: 36, curl: 2, tw: 0.5, anT: [20.5, y], w: 90, gr: 28, af: [-10 + arm * 46, 60 + arm * 14], fn: foot((i + 11) % 12), ff: foot((i + 5) % 12), ht: 0, pd: -64 + Math.sin(i * 1.05) * 4, pl: 0, pw: i * 1.6 }), { adv: 3, hit: b });
  }) };
  // skid: both heels dug in and the lance tipping up as he slides; he rights himself and grounds it
  const skid = { loop: false, frames: [
    f(6, P({ hip: [-3, 27], lean: -6, curl: -2, anT: [17, 37], w: 104, gr: 28, afT: [6, 34], fn: [11, 0, -18], ff: [-7, 0, 0], ht: -2, pd: 44, pw: 2, tb: 6 }), { adv: 3 }),
    f(8, P({ hip: [-4, 27.5], lean: -12, curl: -4, anT: [15, 38], w: 122, gr: 31, afT: [4, 35], fn: [11, 0, -16], ff: [-6, 0, 0], ht: -8, pd: 30, pw: 3.6, tb: 4 }), { adv: 2 }),
    f(14, P({ hip: [-2, 31], lean: -3, anT: [11, 33], w: 160, gr: 35, afT: [0, 32], fn: [7, 0, 0], ff: [-6, 0, 0], ht: -2, pd: 34, pw: 5 })),
    f(8, P({ pw: 6 })),
  ] };
  // hurt: knocked upright and back, the lance jolted out from him; a step to find his feet
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, anT: [11, 32], w: 166, afT: [6, 38], ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0], pd: -20 });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -2, anT: [9, 30], w: 174, ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18], pd: -26 });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 178, fn: [4, 0, 0], ff: [-6, 0, 0] })] };
  // death: he leans on the lance and it holds him a moment; his knees go, it slides out of his fist and falls away in
  // front of him; the helm tips off, the light climbs out, and the harness stays kneeling, folded over its knees
  const open = { wn: null, hn: 'open', hf: 'open' };
  const down = { ...open, floorW: [30, 2, 90] };
  const kneel = P({ ...down, hip: [-2, 15], lean: 20, curl: 10, an: [40, 30], af: [30, 30], fn: [9, 0, 0], ff: [-4, 0.2, 76], ht: 16, eye: 3 });
  const s0 = P({ ...down, hip: [-3, 13], lean: 34, curl: 16, an: [44, 14], af: [36, 12], fn: [10, 0, 0], ff: [-5, 0.2, 76] });
  const s1 = P({ ...down, hip: [-4, 11], lean: 48, curl: 20, an: [28, 6], af: [22, 6], fn: [-2, 0.2, 76], ff: [-6, 0.2, 76] });
  const heap = P({ ...down, hip: [-5, 9], lean: 58, curl: 26, an: [16, 2], af: [12, 2], fn: [-3, 0.2, 80], ff: [-7, 0.2, 80], eye: 4 });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-3, 29], lean: 8, curl: 6, anT: [11, 30], w: 178, afT: [6, 30], ht: 8, fn: [5, 0, 0], ff: [-8, 0, 0], eye: 2 }),
    buckle: P({ hip: [-2, 22], lean: 14, curl: 8, anT: [12, 26], w: 140, afT: [8, 22], fn: [8, 0, 0], ff: [-6, 1.5, 40], ht: 12, eye: 2 }),
    kneel, sink: [s0, s1], heap,
    helm: [[14, 16, 'nod'], [20, 8, 'air'], [26, 0, 'rest'], [29, 1, 'rest'], [30, 0, 'rest']], wisp: [4, 22], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, ready, run, skid, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
