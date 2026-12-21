// The Bell Warden (kind `bellwarden`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs), in the armiger's
// harness (tools/art/foes/_armiger.mjs). The keeper of the castle's bells, a third taller than a man, in armour cast
// in gilt bell-bronze with a little verdigris where the rain has run. Three bells: his helm is one (the loop it hung by,
// an engraved band, a cross cut in its front with the oath-light in it, the lip flared fore and aft over the shoulders,
// and drawn over them); his great pauldron is one (a round dome, a groove, a rolled lip); and his maul is one, a great
// handbell on an ash haft with a clapper that swings and two teal ribbons that fly. A teal tabard hangs from his belt.
// He stands at his post with the bell mouth-down on the flags and both fists on the haft; he brings it down on the
// floor so that the toll swells out (`toll`), or swings it level across his front (`swing`). The old clips keep their
// frames, timing and events to the tick (src/foes/knights.js reads them); the toll's blow box was reshaped on its own
// frame to hold the bell on the flags and its crescent.
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, collapse, fanOf, arcOf, snapU, scaleNow, FG, ENV, GD, WD, O, VOID, SM, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, litSide, unit, neg, dot2, L2 } from './_plate.mjs';

// bell-bronze: the castle's own bronze ramp, from the plum of its shadow to its pale gold light
const BR = ENV.bronze, BU = FG.burnish, BZ = BR, VG = ENV.verdigris, WN = FG.wine, BK = FG.black, K = 1.14;

// ---- the bell helm: 0-6 bronze, k the cut of the cross, e E c the oath-light, v the green run down its back. A bell
// seen side on: a loop on the crown, straight waist, its lip flared evenly fore and aft over the shoulders; the light
// sits in a dark cut on a plane of mid bronze, and the pale gold is kept to the crown
const BELL = { at: [8, 10], shear: 0.16, pal: { v: VG[1], V: VG[2] }, g: [
  '.......45........',
  '.......34........',
  '.....2346654.....',
  '....122344554....',
  '....1v233k444....',
  '....1v23kek44....',
  '....1v2keEek4....',
  '....1v23kck44....',
  '....12233k444....',
  '...11223334445...',
  '..1122333444554..',
  '.233344444455543.',
  '..0011111122110..'] };

// ---- the bell-maul: a great handbell on a maul's haft. An ash haft banded in bronze with a bronze pommel behind the
// fists; at its head a bell cast of the metal of his harness, its crown in a bronze socket and its mouth outward: the
// shoulder, the waist with one moulding wire, the sound-bow flaring to a bright lip, the dark of the mouth past it and
// an iron clapper hanging there. The clapper has weight (cfg.swing below carries it through every clip: p.cb is how far
// it hangs off the bell's axis, p.cin that it has fallen back inside a bell held mouth up). HL px of haft from the near
// fist to the crown, BL the bell, GB the haft behind the near fist, LIP half the mouth: all in a man's pixels (the rig
// calls the painter under scaled(Z): add / bar / local grow them; what is stepped in raw pixels takes scaleNow()).
const HL = 27, BL = 10, GB = 10, LEN = HL + BL, WLEN = HL + BL / 2, LIP = 5.9, RB = 9.5;
const BM = AT.BELLMETAL, IR = FG.black, TL = FG.teal;
const bellHW = (a) => (a < 1.5 ? 2.2 + Math.sqrt(Math.max(0, a) / 1.5) * 1.7 : a < 6 ? 3.9 + (a - 1.5) * 0.09 : 4.3 + ((a - 6) / (BL - 6)) ** 1.7 * (LIP - 4.3));
// a haft three pixels thick on whatever even step it lies at: the lit pixel toward the light (in front, or on top), the
// body, the under-edge. tone(t, i): t along it from the fist in a man's px, i 1 the lit pixel, 0 the body, -1 under
function haft(L, h, u, t0, t1, tone) {
  const k = scaleNow(), ax = Math.abs(u[1]) >= Math.abs(u[0]) ? 1 : 0, a = h[ax] + u[ax] * t0 * k, b = h[ax] + u[ax] * t1 * k;
  for (let v = Math.ceil(Math.min(a, b) - 0.5); v <= Math.floor(Math.max(a, b) - 0.5); v++) {
    const t = (v + 0.5 - h[ax]) / u[ax], o = Math.floor(h[1 - ax] + u[1 - ax] * t);
    for (const i of [-1, 0, 1]) { const c = tone(t / k, i); if (c) L.px(ax ? o + i : v, ax ? v : o - i, c); }
  }
}
// where the maul is once it stands on the flags (p.planted): slid along its own axis through the fists until the low
// corner of the lip rests on the floor. Only a steep maul whose fists are already about there is stood (a few px of
// haft through the fist); any other pose leaves it in the hands, so no pose can part them. A maul that is not planted
// but would sink its lip under the floor (a crouch) is stood the same way: the bell never goes into the flags
function stand(h, u, p, ctx) {
  if (p.lying || p.air || !ctx || u[1] < 0.6) return null;
  const k = scaleNow(), s = (ctx.F.oy - Math.abs(u[0]) * LIP * k - h[1]) / u[1] - LEN * k;
  return s > -12 * k && s < (p.planted ? 4 * k : 0) ? [h[0] + u[0] * s, h[1] + u[1] * s] : null;
}
function bellMaul(L, h, u, p, R, ctx) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n), st = stand(h, u, p, ctx), stood = !!st;
  if (st) h = st;
  // the haft: ash, lit along its top and dark under; bronze at the butt, in a band a third of the way up, and in the
  // long socket the bell's crown is cast onto
  haft(L, h, u, -GB, HL + 0.6, (t, i) => (t < -GB + 2 || (t > 8.6 && t < 10.4) || t > HL - 4.4 ? BM[i > 0 ? 5 : i < 0 ? 1 : 3] : t > HL - 5.4 || (t > 7.6 && t < 8.6) ? WD[1] : WD[i > 0 ? 4 : i < 0 ? 1 : 3]));
  // the ringer's favour: two tails of teal ribbon knotted round the haft at its band, hanging and flying as the maul
  // really moves (cfg.swing: p.rd is the way they stream)
  if (!p.lying) { const a = add(h, u, RB), k = [a[0] + 1.6 * scaleNow(), a[1]];
    for (const [da, ln, w] of [[16, 8, 2.4], [0, 12, 3]]) { const d = dir((p.rd ?? 0) + da), nn = perp(d);
      ribbon(L, [k, add(add(k, d, ln * 0.5), nn, 0.7), add(k, d, ln)], [w - 0.6, w, w - 0.8], (sx, uu) => (uu > ln - 1.5 ? GD[4] : sx > 0.25 ? TL[3] : sx < -0.45 ? TL[1] : TL[2]), { flat: true }); } }
  // the pommel: a bronze knob on the butt, big enough to rest a fist on
  local(L, add(h, u, -GB - 1), u, n, 4, (a, b) => { const r = Math.hypot(a * 1.1, b); if (r > 2.3) return 0; const s = b * lit; return s > 0.5 && a < 0.4 ? BM[r < 1.5 ? 6 : 5] : s < -1.1 || a > 1.3 ? BM[1] : BM[s > -0.2 ? 4 : 3]; });
  // the bell, in its own space: a along its axis from the crown, b across it (b * lit > 0 toward the light)
  const c0 = add(h, u, HL);
  local(L, c0, u, n, BL + 8, (a, b) => {
    if (a < -0.3 || a > BL + (stood ? 0 : 2)) return 0; const s = b * lit;
    if (a > BL) {                                                                              // the mouth: the dark inside it, seen past the near lip
      const e = (a - BL) / 2, w = (LIP - 0.4) * Math.sqrt(Math.max(0, 1 - e * e)); if (Math.abs(b) > w) return 0;
      return BZ[0];
    }
    const hw = bellHW(a); if (Math.abs(b) > hw) return 0; const f = s / hw;
    if (a > BL - 1.3) return f > -0.5 ? BM[6] : BM[4];                                          // the lip: one bright line, dimmer at its shadowed end
    if (a > BL - 2.2) return BM[f > 0.1 ? 3 : f > -0.7 ? 2 : 1];                               // the groove the lip stands off
    const wire = a > 4.4 && a < 5.3 ? 1 : 0;                                                    // a moulding wire round the waist
    if (f > 0.72) return BM[5 - wire];
    if (f > 0.22 && a > 1.5 && a < 4.2) return BM[6];                                           // one hard glint on the shoulder
    if (f > -0.12) return BM[4 - wire];
    if (f < -0.5 && f > -0.84 && a > 2.2 && a < 4.4) return VG[a < 3.3 ? 2 : 1];             // where the rain has run, on the shadowed flank
    if (f > -0.56) return BM[3 - wire];
    return BM[f > -0.82 ? 2 : 1];
  });
  // the clapper: an iron ball on its stalk, hanging in the mouth wherever its weight has carried it
  if (!stood && (p.lying || !p.cin)) { const cb = p.lying ? 3 * Math.sign(n[1] || 1) : clamp(p.cb || 0, -3, 3), c = add(add(c0, u, BL + 1.5), n, cb);
    local(L, add(add(c0, u, BL + 0.2), n, cb * 0.7), u, n, 2, (a, b) => (a > -0.6 && a < 1 && Math.abs(b) < 0.62 ? IR[2] : 0));
    local(L, c, u, n, 3, (a, b) => { const r = Math.hypot(a, b); if (r > 1.75) return 0; const v = ((a * u[0] + b * n[0]) * L2[0] + (a * u[1] + b * n[1]) * L2[1]) / 1.75; return IR[v > 0.3 ? 6 : v > -0.4 ? 4 : 2]; }); }
  // the instant it strikes the flags (p.strike): a hard flat flash along the floor under the corner of the lip
  if (p.strike && st) { const q = add(add(c0, u, BL), n, Math.sign(n[1] || 1) * LIP), x = Math.floor(q[0]), y = ctx.F.oy - 1;
    for (const [j, hw] of [[0, 8], [1, 3]]) for (let i = -hw; i <= hw; i++) L.px(x + i, y - j, Math.abs(i) > hw - 2 && !j ? BM[5] : BM[6]); }
  // still ringing: two hard rings of sound standing off the mouth (off the flags either side of a bell stood on them)
  if (p.ring) local(L, add(c0, u, BL), u, n, 12, (a, b) => { const r = Math.hypot(a, b); if (stood ? a < 0.6 && Math.abs(b) < LIP + 1.5 : a < r * 0.5) return 0; return Math.abs(r - LIP - 2.6) < 0.55 ? BM[6] : Math.abs(r - LIP - 5.6) < 0.55 ? BM[5] : 0; });
}

// ---- the pauldron (the `front` hook, laid over the harness's own small cop): a great cop cast as a squat bell, its
// crown up by the neck and its mouth round the upper arm: a round dome, a groove, the sound-bow flaring to a bright
// lip. Banded hard from the one light: the lit cap, one solid glint, the body, the core shadow, a dark back edge.
// In its own space: aa down it from the shoulder, b across (+ toward the light). COP its size on a man of his build
const COP = 1.08;
function bellCop(L, { T, g, p }) {
  const a = g.armN, ua = unit(a.sh, a.el), ax = unit([0, 0], [ua[0] - g.u2[0] * 1.2, ua[1] - g.u2[1] * 1.2]), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : neg(n0);
  const z = COP * (p.pz || 1), k = scaleNow(), s0 = T(a.sh), c = [s0[0] + (-ax[0] * 1.6 - n[0] * 0.7) * z * k, s0[1] + (-ax[1] * 1.6 - n[1] * 0.7) * z * k], RY = 7.6 * z * k;
  local(L, c, ax, n, 13 * z, (A, B, X, Y) => {
    const aa = A / z, b = B / z, e = (aa / 6.4) ** 2 + (b / 7.6) ** 2;
    if (e <= 1 && aa < 2.6) {                                                                   // the dome
      const qx = (X + 0.5 - c[0]) / RY, qy = (Y + 0.5 - c[1]) / RY, v = qx * L2[0] + qy * L2[1];
      if (((qx + 0.16) / 1.5) ** 2 + (qy + 0.6) ** 2 < 0.03) return BM[6];                          // one solid glint, on the crown where the helm does not hide it
      if (v > 0.56) return BM[5];
      if (v > 0.06) return BM[4];
      if (e > 0.8 && v < -0.42) return BM[1];                                                   // its dark back edge
      return BM[v > -0.46 ? 3 : 2];
    }
    const hw = 7.3 + (aa - 2.6) * 0.42; if (aa < 2.2 || aa > 5.3 || Math.abs(b) > hw) return 0;  // the mouth of it, flaring to the lip
    const f = b / hw;
    if (aa < 3.4) return BM[f > 0.3 ? 2 : 1];                                                   // the groove under the dome
    return f > -0.35 ? BM[aa < 4.4 ? 6 : 5] : BM[f > -0.75 ? 4 : 3];                            // the lip: a rolled edge, bright along its top
  });
}

// a run of verdigris on the back of the near greave, in the shadow of the calf: two or three pixels in bone space, laid
// only on bronze (never on the skirt over it)
const BZSET = new Set(BZ);
function greaveGreen(L, { F, T, g }) {
  const { root, knee, ankle } = g.legN, kn = T(knee), an = T(ankle), d = unit(root, ankle), off = sub(knee, add(root, d, dot2(sub(knee, root), d)));
  const fr = len(off) < 0.4 ? [1, 0] : unit([0, 0], off), u = unit(kn, an), l = len(sub(an, kn)), n0 = perp(u), n = dot2(n0, fr) >= 0 ? n0 : neg(n0), wd = R.wd;
  local(L, kn, u, n, l + 4, (a, b, x, y) => {
    const t = a / l; if (t < 0.36 || t > 0.52) return 0;
    const bk = -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.6) * wd;
    if (b < bk + 1 || b > bk + 2.4 || !BZSET.has(F.img.get(x, y))) return 0;
    return t < 0.42 ? VG[2] : VG[1];
  });
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'bellwarden', drop: ['back', 'skirt', 'over'], Z: 1.32, M: AT.BELLMETAL, trim: AT.ENV.gold, cloth: AT.FG.teal, hf: 3, chest: 1.1, pauld: { s: 0.62 },
  tabard: { ramp: AT.FG.teal, len: 16, w: 8, hem: AT.ENV.gold }, tail: { ramp: AT.FG.teal, len: 22, w: 13, hem: AT.ENV.gold },
  headLast: true,
  helmGrid: { at: [10, 18], mt: [10, 0], g: [
    '..........ii.........',
    '.........i..i........',
    '.........hiih........',
    '.......34455554......',
    '......3344556654.....',
    '.....233445566554....',
    '.....ggggggghhhhg....',
    '....2233445566k544...',
    '....23kkkkkkkceEek...',
    '....2233445566k544...',
    '....2233445566k544...',
    '....22334455566544...',
    '...222334455566544...',
    '...2233344555665544..',
    '..22233444555666544..',
    '.222333444555566654..',
    '22233344455556666654.',
    'ghhhiiiijjjjjjjjjjji6',
    '.123hhhhhhhhiiii43...'] } };
const R = plateRig({
  M: BZ, k: K, wide: 1.2, chest: 1.06, rim: 4, helm: BELL, pauldron: 0, neck: 1.2,
  // the pose every other is given over: upright at his post, the maul's haft plumb in the near fist
  stand: { hip: [0, 35], lean: 5, curl: 1, anT: [12.6, 37.6], w: 0, af: [-4, 22], fn: [5, 0, 0], ff: [-7, 0, 0], wSep: BZ[0] },
  // the breastplate in two planes, lit upper-front and shadowed lower-back, a lit edge to the front and a dark one
  // behind; the belt, faulds and gorget as the rig paints them
  torso: ({ u, s, df, db, bl }) => {
    if (u < bl + 0.9 || u > 16.3) return undefined;
    if (db < 1) return BZ[1];
    if (df < 1 && u > 8.5) return BZ[5];
    const val = s * 0.8 + (u - 12) * 0.09 + 0.05;
    if (val > 0.08) return val > 0.55 && u > 12 && u < 15 && df < 3.6 ? BZ[5] : BZ[4];
    return val > -0.07 ? BZ[3] : BZ[2];
  },
  wlen: WLEN, smearUnder: true,   // (the crescent lies under the maul, so the bell reads whole on its own trail)
  springs: { tb: ['hip', 0.07, 0.2, 1.4, 0.6] },
  weapon: bellMaul,
  // the clapper has weight (tools/art/foes/_drape.mjs): a short pendulum hung in the bell's crown and carried through
  // every clip as the maul really moves, so it lags a swing, knocks from flank to flank as he walks and drops back
  // into a bell that is held mouth up
  swing: [{ len: 9, drag: 0.93, g: 0.3, anchor: (g, p, Rg) => { const d = (HL + 2) * Rg.Z; return [g.armN.hand[0] + g.wu[0] * d, g.armN.hand[1] + g.wu[1] * d]; },
    out: (d, sp, T, p, g) => { const z = R.Z, nn = perp(g.wu), al = dot2(d, g.wu) / z; return { cb: clamp(Math.round(dot2(d, nn) / z), -3, 3), cin: al < 4.5 ? 1 : 0 }; } },
  // and so have the ribbons on the haft: a longer, lighter chain from the band they are knotted to
  { len: 12, drag: 0.9, g: 0.2, anchor: (g, p, Rg) => { const d = RB * Rg.Z; return [g.armN.hand[0] + g.wu[0] * d, g.armN.hand[1] + g.wu[1] * d]; },
    out: (d) => ({ rd: Math.round((Math.atan2(d[0], d[1]) * 180) / Math.PI / 6) * 6 }) }],
  // the back of the skirt, past the legs
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(2.2, -3), b = add(a, [-3 - sw * 0.9, 13]);
    ribbon(L, [T(a), T(b)], [6, 9], (s, u) => (u > 11.6 ? WN[0] : s > 0.4 ? WN[0] : WN[1]), { flat: true });
  },
  backSep: BZ[0],
  // the front of it: wine in broad folds, flaring to the hem like a bell's lip, a dark hem
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(2.2, 0.6), ln = 13, b = add(a, [1.6 - sw * 0.7, ln]), m = add(a, [0.6 - sw * 0.2, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [10, 11, 14], (s, u) => {
      if (u > ln - 1.4) return WN[s < -0.3 ? 0 : 1];
      if (s > 0.68) return WN[1];
      if (Math.abs(s - 0.16) < 0.13 && u > 2.5) return WN[1];
      // the lit front in two folds, a valley between them opening toward the hem; the inner fold starts under the belt
      if (s < -0.2) { const vl = -0.64 + u * 0.012; return WN[(s > vl && s < vl + 0.17 && u > 1.5) || (s > vl && u < 2.2) ? 2 : 3]; }
      return WN[2];
    }, { flat: true });
  },
  skirtSep: WN[0],
  front: bellCop,
  over: greaveGreen,
  ...armiger(ARMS),
});
const { P, solve, tipOf, stepFoot } = R;
// a point s px up the maul from the middle of its mouth, the bell standing on the flags with that middle bx px ahead of
// his feet and the maul at w (the low corner of its lip `up` px off them): where a fist must be to hold it there.
// grip: the near fist's own place on the haft
const hold = (bx, w, s, up = 0) => { const u = snapU(dir(w)); return [+(bx - u[0] * s).toFixed(2), +(up + Math.abs(u[0]) * LIP + u[1] * s).toFixed(2)]; };
const grip = (bx, w, up = 0) => hold(bx, w, LEN, up);
// the crescent the lip leaves going from pose a to pose b about b's fist (dirn 1: over the top and down the front)
const fan = (a, b, d = 1, sweep = 1.6, r0 = 0.64) => fanOf(solve(b).armN.hand, tipOf(a, LEN), tipOf(b, LEN), d, sweep, r0);

function anims() {
  // idle: a warden at his post, the bell standing mouth-down on the flags before his feet and both fists stacked on the
  // haft under its pommel; the plate settles on a breath, the helm and the light in its cross move
  const POST = { anT: grip(12.6, 0), w: 0, both: -7, planted: 1 };
  const idle = { loop: true, frames: [f(16, P(POST)), f(16, P({ ...POST, hy: -1, eye: 1 })), f(16, P({ ...POST, hip: [0, 34.3], hy: -1, ht: 2, eye: 1 })), f(16, P({ ...POST, hip: [0, 34.3], ht: 2 }))] };
  // walk: the bell lifted a hand off the floor and carried before him in the one fist, swinging a little with his
  // tread, the free arm swinging against it; a stately step, long on the planted leg. A planted foot stays on its
  // pixel of floor, the heel lifting about the toe
  const W = { adv: 2, x0: 7, lift: [2.4, 3.8, 2] };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1], sway = [18.43, 26.57, 33.69, 26.57, 18.43, 26.57, 33.69, 26.57], arm = [16, 10, 0, -10, -18, -12, -2, 8];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(8, P({
    hip: [0, 35 + bob[i]], lean: 5 + roll[i] * 4, tw: roll[i] * 1.5, fn: plant(i), ff: plant(i + 4), anT: [14 + roll[i] * 2, 39 + bob[(i + 7) % 8]], w: sway[i], af: [arm[i], 24],
  }), { adv: 2 })) };
  // the toll: the bell heaved up off the floor and hung high behind his helm, his weight back on the rear leg and the
  // front foot lifting (held); brought over the top in one stroke as that foot comes down, onto the flags in front of
  // him with his whole trunk behind it; held there ringing, the rear heel off the floor; and lifted back to his post
  const t0 = P({ hip: [-1, 35], lean: 0, anT: [13, 45], w: 116.57, both: -7, ht: -2 });
  const t1 = P({ hip: [-3, 34], lean: -10, curl: -6, tw: -0.5, anT: [1, 65.5], w: 206.57, both: -7, fn: [7, 1.5, -10], ht: -8, eye: 1 });
  const t2 = P({ hip: [1, 34], lean: 6, curl: 2, tw: 0.2, anT: [16, 56], w: 123.69, both: -7, fn: [9, 2, -6] });
  const t3 = P({ hip: [5, 28], lean: 31, curl: 8, tw: 0.6, anT: grip(53, 45), w: 45, both: -7, fn: [10, 0, 0], ff: [-5.5, 2, 18], ht: 4, planted: 1, strike: 1 });
  const t4 = P({ hip: [5, 26.5], lean: 33, curl: 9, tw: 0.6, anT: grip(53, 45), w: 45, both: -7, fn: [10, 0, 0], ff: [-5.5, 2, 18], ht: 8, ring: 1, planted: 1 });
  // lifted clear and swung back to his feet as the lead foot steps back under him
  const t5 = P({ hip: [1, 32], lean: 14, curl: 3, anT: [16, 40], w: 26.57, both: -7, fn: [7, 2.5, -8], ht: 2 });
  const t6 = P({ ...POST, hy: -1 });
  const toll = { loop: false, frames: [
    f(8, t0), f(16, t1),
    // the stroke starts over his helm: the thin head of its crescent, nothing hurt yet
    f(3, { ...t2, smear: fan(t1, t2, 1, 0.9) }),
    // and lands on this frame: the bell's lip on the flags, the crescent whole from over his helm down to it
    f(4, { ...t3, smear: fan(t2, t3, 1, 2.1) }, { hit: [26, -66, 39, 66], ev: 'toll', pt: [53, -20] }),
    f(16, t4), f(10, t5), f(8, t6),
  ] };
  // hurt: rocked back on his heels, the helm thrown up, the bell jerked off the floor in the one fist
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-3, 35], lean: -10, curl: -6, anT: [9, 44], w: 14.04, ht: -12, fn: [6, 2, -12], eye: 2 })),
    f(6, P({ hip: [-2, 35], lean: -4, curl: -2, anT: [11, 42], w: 0, ht: -5 })),
    f(6, P({ ...POST, hip: [-1, 35], lean: 2, ht: -2 })),
  ] };
  // death: he rocks like a bell struck, back, then forward onto the maul; his knees go and he kneels over it, its bell
  // on the flags and its haft in both fists (his vigil, held). The oath lets go: the helm slides off his bowed head and
  // rings on the haft; his fists open, the bell skids out along the flags and the haft comes down under him (a frame
  // of its own); and the bronze goes over, full length on its face across the haft, the bell on its side beyond his
  // hands. The helm stands on the floor before him on its own lip, as a bell would; the light climbs out of the gorget
  const VB = 22, VW = 14.04, vig = (s, o) => P({ anT: hold(VB, VW, s), w: VW, both: -6, planted: 1, hn: 'fist', ...o });
  const open = { wn: null, hn: 'open', hf: 'open' };
  const prone = P({ ...open, floorW: [24, 5.6, 90], floorBack: 1, hip: [-6, 8], lean: 84, curl: 2, an: [92, 4], af: [98, 4], fn: [-34, 0.2, 80], ff: [-38, 0.2, 80], eye: 4 });
  const death = collapse({
    reel: P({ hip: [-3, 35], lean: -10, curl: -7, anT: [9, 44], w: 14.04, ht: -12, fn: [6, 2.5, -16], eye: 1 }),
    stagger: vig(LEN, { hip: [1, 34], lean: 12, curl: 6, ht: 8, fn: [6, 0, 0], ff: [-8, 0, 0], eye: 2 }),
    buckle: vig(33, { hip: [-1, 27], lean: 10, curl: 2, fn: [7, 1, 20], ff: [-8, 1, 30], ht: 0, eye: 2 }),
    kneel: vig(30, { hip: [-3, 16], lean: 16, curl: 6, fn: [8, 0.5, 80], ff: [-6, 0.5, 80], ht: 12, eye: 3 }),
    sink: [
      vig(27, { hip: [-3, 15], lean: 24, curl: 10, fn: [8, 0.5, 80], ff: [-6, 0.5, 80], ht: 16 }),
      P({ ...open, floorW: [...grip(43, 45), 45], hip: [-4, 12], lean: 48, curl: 10, an: [70, 20], af: [60, 20], fn: [6, 0.4, 80], ff: [-10, 0.4, 80] }),
    ],
    heap: prone,
    helm: [[18, 22, 'nod'], [25, 13, 'air'], [38, 1, 'rest'], [41, 3, 'rest'], [42, 1, 'rest']], wisp: [4, 30], pts: [[16, -15], [33, -12]],
  });
  // the swing: the bell swung level, a blow in its own right. He draws the maul back along his near hip, the bell
  // hanging heavy behind him and his shoulders turned away over a widened stance (held: the tell); it comes round flat
  // through his near side and low across his front, then out level at the full stretch of both arms, where it sounds;
  // its weight carries it on round and up past his far shoulder and hauls him onto his front foot, and he lets it swing
  // back down to his post. The crescent is one flat ring seen from a little above: under his fists and up to the bell
  const SY = 0.5, PIV = [6.5 * R.Z, -32 * R.Z], lip = (p) => tipOf(p, LEN), sweep = (b, from) => arcOf(PIV, lip(g1), lip(b), 9, from, -1, SY);
  const g0 = P({ hip: [-1, 34], lean: 4, tw: -0.4, anT: [6, 37], w: -26.57, both: -7, ff: [-8, 2, 10], ht: 2 });
  const g1 = P({ hip: [-3, 32], lean: 8, curl: 4, tw: -1, anT: [-4, 31], w: 284.04, both: -7, ff: [-9.5, 0, 0], ht: 4, eye: 1 });
  const gA = P({ hip: [1, 32], lean: 12, curl: 4, tw: 0.2, anT: [12, 32], w: 63.43, both: -7, ff: [-9.5, 0, 0], ht: 2 });
  const gB = P({ hip: [3, 32.5], lean: 14, curl: 2, tw: 0.8, anT: [19, 33.5], w: 90, both: -7, ff: [-8, 2, 16] });
  const gC = P({ hip: [3, 34], lean: 6, curl: -2, tw: 1.2, anT: [15, 40], w: 116.57, both: -7, ff: [-8, 2, 18], ht: -4, ring: 1 });
  const gD = P({ hip: [1, 33], lean: 10, curl: 2, tw: 0.4, anT: [14, 40], w: 45, both: -7, ff: [-7.5, 2, 8], ht: 2 });
  const swing = { loop: false, frames: [
    f(6, g0), f(18, g1),
    f(3, { ...gA, smear: sweep(gA, 0.52) }, { hit: [2, -34, 50, 28] }),
    f(3, { ...gB, smear: sweep(gB, 0.64) }, { hit: [10, -42, 50, 31], ev: 'toll', pt: [51, -34] }),
    f(10, gC), f(10, gD), f(8, P({ ...POST, hy: -1 })),
  ] };
  return { idle, walk, toll, swing, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
