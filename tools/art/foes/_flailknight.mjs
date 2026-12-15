// The Flail Knight (kind `flailknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). Black steel
// with no gilt on it, blackened iron at every fitting: a barbute that closes round the cheeks with the face open in a
// T and the oath-light lying in its crossbar, a spiked pauldron on the flail shoulder and spikes at the couters, the
// castle's wine in an arming skirt torn ragged below the faulds, a plain leather belt. The flail is a short iron-bound
// haft, a chain drawn link by link and a spiked ball, hand-pixelled in two turns so it tumbles as it goes round.
// A brute's patience: the ball hangs off the haft by his boot and he lets it swing. Timing, root motion, the boxes his
// blows hurt in and the points of their events are the old clips' to the tick (src/foes/knights.js reads them).
import { plateRig, collapse, FG, LE, WD, SM, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, litSide, unit, bayer, dot2, neg } from './_plate.mjs';

const BK = FG.black, WN = FG.wine;
// the harness's tones: the black steel ramp with its two darkest middles taken as one, so the plates' body sits a step
// clear of the castle's stone, and the steel's own cold white for the one glint
const M = [BK[0], BK[1], BK[3], BK[4], BK[5], BK[6], FG.steel[6]];
// ---- the barbute: 0-6 black steel, k the dark of the T, e E c the oath-light lying in the crossbar
const BARBUTE = { at: [6, 11], mt: [5, 0], shear: 0.16, g: [
  '....34455.....',
  '..123455665...',
  '.11234456665..',
  '.112334455654.',
  '0112334455543.',
  '01123334422224',
  '011223332keEek.',
  '0112233332253k3',
  '0112233333453k3',
  '0111223333453k3',
  '011122333344k2.',
  '0011222333343.',
  '001122223332..',
  '.001112221....'] };

// ---- the ball: hand-pixelled in two turns of its spikes (a tumbles to b and back as it flies)
const BALLS = {
  a: [
    '......5......',
    '.3....4....5.',
    '..3.33444.4..',
    '...3344654...',
    '..233456554..',
    '..233445544..',
    '2222334444345',
    '..122333333..',
    '..112223332..',
    '...1112222...',
    '..1.21112.3..',
    '.2....2....3.',
    '......3......'],
  b: [
    '....4...5....',
    '....3...4....',
    '....33444....',
    '...3344654...',
    '3223345655445',
    '..233445544..',
    '..223344443..',
    '..122333333..',
    '2111222333234',
    '...1112222...',
    '....21112....',
    '....1...2....',
    '....2...3....'],
};
const BC = [6, 6];   // the ball's middle in its grid
const HL = 10, CH = 13, BH = 4;   // the haft from the fist to its ring; the chain's length; the ball's middle off the floor where it lies

// a spike: a tapered stud from base q out along d, lit on the side the light falls
function spike(L, q, d, l, w, far) {
  const n = perp(d), lit = litSide(n);
  local(L, q, d, n, l + 2, (a, b) => {
    if (a < -0.6 || a > l) return 0; const hw = w * (1 - a / l) + 0.35; if (Math.abs(b) > hw) return 0;
    return M[clamp((a > l - 1.4 ? 5 : b * lit > 0 ? 5 : 2) - (far ? 2 : 0), 1, 6)];
  });
}

const R = plateRig({
  shN: -1.4, shF: 1, pauldron: 1.04, farPauldron: 0.8, pauldronTrim: [M[1], M[2], M[3], M[4], M[5]], chest: 1.14, neck: 1.0,
  M, helm: BARBUTE,
  stand: { hip: [0, 32], lean: 4, curl: 3, anT: [13, 31], w: 55, hang: [0, CH], af: [-6, 26], fn: [7, 0, 0], ff: [-7, 0, 0], ht: 4 },
  wlen: HL,
  springs: { tb: ['hip', 0.08, 0.2, 1.5, 0.7] },
  weapon: (L, h, u, p, Rg, ctx) => flail(L, h, u, p, ctx),
  // the torso: the rig's breastplate, its belt plain leather with a blackened iron buckle, iron rivets on the plackart
  torso: ({ u, v, df, db, bl }) => {
    if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.6 && v < 3.2) return BK[u > bl ? 6 : 3]; return LE[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    return undefined;
  },
  // behind him: the back of the arming skirt, past the legs
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.4, -3.4), ln = 11, b = add(a, [-1.5 - sw * 0.9, ln]);
    ribbon(L, [T(a), T(b)], [5.6, 7.4], (s, uu, x) => (uu > ln - 2.2 && ((x >> 1) % 2) ? 0 : s > 0.4 ? WN[0] : WN[1]), { flat: true });
  },
  backSep: BK[0],
  // the arming skirt under the faulds: wine, torn ragged at the hem, a beat behind the hips; the far couter's spike
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.6, 0.6), ln = 12, b = add(a, [0.6 - sw * 0.7, ln]), m = add(a, [0.4 - sw * 0.2, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [10, 10.8, 11.6], (s, uu) => {
      const tear = [2.4, 0.8, 1.8, 0.2, 2.8, 1.2, 0.4][clamp(Math.floor((s + 1) * 3.5), 0, 6)];
      if (uu > ln - tear) return 0;                                      // the ragged hem
      if (uu > ln - tear - 1.1) return WN[1];
      if (s > 0.72) return WN[1];
      if (s < -0.8) return WN[3];                                          // the lit front edge
      if (Math.abs(s - 0.22) < 0.12 && uu > 2.6) return WN[1];             // a fold
      if (Math.abs(s + 0.36) < 0.07 && uu > 4.2) return WN[3];
      return WN[2];
    }, { flat: true });
    couterSpike(L, T, g.armF, true);
  },
  skirtSep: WN[0],
  // the spikes of the near pauldron go in under the helm and the pauldron itself, so only their points stand clear
  over: (L, { T, g, p }) => pauldronSpikes(L, T, g, p),
  overSep: M[1],
  // over everything of the near arm: the spike on its couter
  front: (L, { T, g }) => couterSpike(L, T, g.armN, false),
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function couterSpike(L, T, a, far) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), kk = sub(uf, ua);
  const out = len(kk) > 0.25 ? unit([0, 0], neg(kk)) : perp(ua);
  spike(L, add(el, out, 1.2), out, 3.6, 1.1, far);
}
function pauldronSpikes(L, T, g, p) {
  const a = g.armN, z = 1.04 * (p.pz || 1), sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, [0.48, -0.62]) >= 0 ? n0 : neg(n0);
  const c = add(sh, ax, -0.6);
  for (const [phi, l] of [[-48, 6.6], [-6, 8], [36, 6.4]]) {
    const r = (phi * Math.PI) / 180, aa = -4.2 * Math.cos(r), b = 5 * Math.sin(r), na = aa / 17.6, nb = b / 25, nl = Math.hypot(na, nb), d = unit([0, 0], add([ax[0] * na / nl, ax[1] * na / nl], [n[0] * nb / nl, n[1] * nb / nl]));
    spike(L, add(add(c, ax, aa * z * 0.62), n, b * z * 0.62), d, l, 2, false);
  }
}

// ---- the flail, from the fist: the haft, its ring, the chain link by link and the ball at its end. p.cv [x, h] puts
// the ball that far off the ring (feet space: the chain's own reach, foreshortened as it goes round); p.drop x lays it
// on the floor that far ahead of the ring, or as near as the chain lets it hang; otherwise p.hang [angle from straight
// down, forward +; length] hangs it off the ring. p.taut: the chain drawn straight (flying); p.trail: { path, piv, R } the smear of the ball flying (bsmear below)
function flail(L, h, u, p, ctx) {
  const T = ctx.T;
  // the haft: ash bound in iron at the butt, twice along it and at the head, where the ring hangs
  bar(L, h, u, -3, HL, 0.9, (t, s) => {
    if (t < -1.6 || (t > 2.2 && t < 3.3) || (t > 6.2 && t < 7.3) || t > HL - 1.6) return BK[s > 0.2 ? 5 : s < -0.4 ? 2 : 4];
    return s > 0.2 ? WD[4] : s < -0.4 ? WD[2] : WD[3];
  });
  const ring = add(h, u, HL + 1.1);
  local(L, ring, [1, 0], [0, 1], 3, (a, b) => { const r = Math.hypot(a, b); return r > 0.6 && r < 1.9 ? BK[a * 0.48 - b * 0.62 > 0.3 ? 6 : 3] : 0; });
  // where the ball is
  let bq, taut = p.taut;
  if (p.cv) bq = add(ring, [p.cv[0], -p.cv[1]]);
  else if (p.drop !== undefined) {
    const fl = T([0, -BH]), at = [ring[0] + p.drop, fl[1]], e = len(sub(at, ring));
    bq = e > CH ? add(ring, unit(ring, at), CH) : at; taut = taut || ring[1] > fl[1] - 3;
  } else { const [ang, l] = p.hang || [0, CH]; bq = add(ring, dir(ang), l); }
  bq = [Math.round(bq[0]) + 0.5, Math.round(bq[1]) + 0.5];
  if (p.trail) bsmear(L, T, p.trail.path, p.trail.piv, p.trail.R);
  // the chain: a sag under its own weight unless it is flying taut, face-on and edge-on links in turn
  const d = len(sub(bq, ring)), du = unit(ring, bq), end = add(bq, du, -3.6);
  const sag = taut ? 0 : Math.sqrt(Math.max(0, CH * CH - d * d)) * 0.55, m = add(mid2(ring, end), [0, sag]);
  const bz = (t) => [(1 - t) ** 2 * ring[0] + 2 * t * (1 - t) * m[0] + t * t * end[0], (1 - t) ** 2 * ring[1] + 2 * t * (1 - t) * m[1] + t * t * end[1]];
  let lenC = 0, prev = ring; const pts = [ring]; for (let i = 1; i <= 24; i++) { const q = bz(i / 24); lenC += len(sub(q, prev)); prev = q; pts.push(q); }
  const nl = Math.max(1, Math.round(lenC / 2.4));
  for (let i = 1; i <= nl; i++) {
    const q = bz(i / nl), q0 = bz(Math.max(0, (i - 0.5) / nl)), cd = unit(q0, q);
    if (i % 2) { const x = Math.floor(q[0] - 0.5), y = Math.floor(q[1] - 0.5); L.px(x, y, BK[5]); L.px(x + 1, y, BK[4]); L.px(x, y + 1, BK[3]); L.px(x + 1, y + 1, BK[2]); }
    else { px(L, q[0], q[1], BK[2]); px(L, q[0] - cd[0], q[1] - cd[1], BK[3]); }
  }
  // the ball
  const im = ballImg(p.spin ? 'b' : 'a');
  L.blit(im, Math.floor(bq[0]) - BC[0], Math.floor(bq[1]) - BC[1]);
}
const mid2 = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const BIMG = {}, ballImg = (k) => BIMG[k] || (BIMG[k] = R.G(BALLS[k]));
// the smear a ball leaves: a band as wide as the ball along the path it came by (feet-space points, tail first, the
// ball's centre last), tapering to nothing at the tail; the side away from the pivot it turns about is its white rim,
// the side toward it the deep blue, and the band breaks into dither as it thins. The ball itself is drawn over its head.
function bsmear(L, T, path, piv, R = 4) {
  const q = path.map((v) => T([v[0], -v[1]])), pv = T([piv[0], -piv[1]]), cum = [0];
  for (let i = 1; i < q.length; i++) cum.push(cum[i - 1] + len(sub(q[i], q[i - 1])));
  const tot = cum[cum.length - 1] || 1, xs = q.map((v) => v[0]), ys = q.map((v) => v[1]);
  for (let y = Math.floor(Math.min(...ys) - R - 1); y <= Math.ceil(Math.max(...ys) + R + 1); y++) for (let x = Math.floor(Math.min(...xs) - R - 1); x <= Math.ceil(Math.max(...xs) + R + 1); x++) {
    const c = [x + 0.5, y + 0.5]; let best = 1e9, bt = -1, bq = null;
    for (let i = 1; i < q.length; i++) {
      const a = q[i - 1], d = sub(q[i], a), l2 = d[0] * d[0] + d[1] * d[1] || 1, u = ((c[0] - a[0]) * d[0] + (c[1] - a[1]) * d[1]) / l2;
      if ((i === 1 && u < 0) || (i === q.length - 1 && u > 1)) continue;
      const uu = clamp(u, 0, 1), m = add(a, d, uu), e = len(sub(c, m));
      if (e < best) { best = e; bt = (cum[i - 1] + uu * (cum[i] - cum[i - 1])) / tot; bq = m; }
    }
    if (bt < 0) continue;
    const hw = R * (0.5 + 0.5 * bt ** 0.7); if (best > hw) continue;
    const out = dot2(sub(c, bq), sub(bq, pv)) > 0, edge = best > hw - 1.25, dz = bayer(x, y);
    let col = 0;
    if (edge && out) col = bt > 0.72 ? SM[3] : bt > 0.4 ? SM[2] : dz < bt * 2 ? SM[1] : 0;
    else if (edge) col = bt > 0.45 ? SM[1] : dz < bt * 1.6 ? SM[0] : 0;
    else col = bt > 0.72 ? SM[2] : bt > 0.4 ? SM[1] : dz < bt * 2.2 ? SM[bt > 0.22 ? 1 : 0] : 0;
    if (col) L.px(x, y, col);
  }
}
// the ball's path about a pivot from one place to the next, turning the short way round or as dirn says (+1 clockwise
// on screen: over the top and forward), its radius easing from the one to the other; from: how much of it to keep
function swing(piv, a, b, dirn = 1, from = 0, n = 16) {
  const qa = sub(a, piv), qb = sub(b, piv), ra = len(qa), rb = len(qb), s0 = Math.atan2(qa[1], qa[0]);
  let s1 = Math.atan2(qb[1], qb[0]);
  if (dirn > 0) while (s1 > s0) s1 -= Math.PI * 2; else while (s1 < s0) s1 += Math.PI * 2;
  return Array.from({ length: n + 1 }, (_, i) => { const t = lerp(from, 1, i / n), an = lerp(s0, s1, t), r = lerp(ra, rb, t); return add(piv, [Math.cos(an), Math.sin(an)], r); });
}

// where the ball is in a pose (feet space): the ring at the haft's head, then the chain's reach
const ringOf = (p) => { const q = R.tipOf(p, HL + 1.1); return [q[0], -q[1]]; };
const ballOf = (p) => add(ringOf(p), p.cv);
// a pose that puts the ring at q with the haft at angle w: the fist where it must be for that
const fist = (q, w) => { const u = dir(w); return [q[0] - u[0] * (HL + 1.1), q[1] + u[1] * (HL + 1.1)]; };

function anims() {
  // idle: the weight in his shoulders, the haft hanging from his fist and the ball by his boot; it sways a pixel as he
  // settles and his helm lifts and drops
  const idle = { loop: true, frames: [
    f(15, P({})), f(13, P({ hy: -1, eye: 1, hang: [4, CH] })), f(15, P({ hy: -1, anT: [13, 30], eye: 1, hang: [1, CH] })), f(13, P({ anT: [13, 30], hang: [-3, CH] })),
  ] };
  // walk: a heavy march, five frames of eight on each planted foot; the flail arm swings against the near leg and the
  // ball follows it as a pendulum a beat late
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], sw = [2, 3, 2, 0, -2, -3, -2, 0], W = { adv: 2, x0: 7 };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(7, P({
    hip: [0, 32 + bob[i]], lean: 6, curl: 3, tw: -sw[i] * 0.1, fn: stepFoot(i, W), ff: stepFoot(i + 4, W),
    anT: [12 - sw[i], 31 + bob[(i + 7) % 8] + Math.abs(sw[i]) * 0.3], w: 55 - sw[i] * 3, hang: [-sw[(i + 6) % 8] * 6, CH],
    af: [-6 + sw[i] * 5, 26], ht: 4,
  }), { adv: 2 })) };
  // the whirl: the ball goes round a ring over his helm (eight places on it, drawn there, never turned), the chain
  // flying out level and foreshortened as it comes round at us or goes away; the haft's head circles a little after it
  // with the fist under it, and his body leans away from the pull. The ball tumbles between its two drawings.
  const RC = [2, 72.5], rad = (k) => (k * 45 * Math.PI) / 180;
  const ringAt = (k) => [RC[0] + 3 * Math.cos(rad(k)), RC[1] - 1.2 * Math.sin(rad(k))];
  const cvAt = (k) => [9.6 * Math.cos(rad(k)), 9 - 4 * Math.sin(rad(k))];
  const orbit = (k) => add(ringAt(k), cvAt(k)), PIV = [RC[0], RC[1] + 9];
  const spin = (k, trail = true) => {
    const c = Math.cos(rad(k)), s = Math.sin(rad(k)), w = 180 - 14 * c;
    return P({ hip: [-c, 32], lean: 3 - c * 3, curl: 1 - c, tw: s * 0.4, anT: fist(ringAt(k), w), w, af: [36 - c * 10, 24], fn: [8, 0, 0], ff: [-8, 0, 0], ht: -3 - c * 2,
      cv: cvAt(k), taut: 1, spin: k % 2, wBack: s < -0.2 ? 1 : 0,
      trail: trail ? { path: Array.from({ length: 13 }, (_, i) => orbit(k - 1.7 + (1.7 * i) / 12)), piv: PIV, R: 3.5 } : undefined });
  };
  const ORDER = [7, 0, 1, 2, 3, 4, 5, 6];
  const whirl = { loop: true, frames: ORDER.map((k) => f(3, spin(k))) };
  // the windup: he hoists the haft and the ball comes up off the floor dangling under it; he swings it back up behind
  // his shoulder, and it goes over onto its ring
  const windup = { loop: false, frames: [
    f(6, P({ hip: [-1, 32], lean: 2, curl: 2, anT: [12, 44], w: 130, cv: [-1.5, -12.9], af: [10, 30], ht: -2, eye: 1 })),
    f(5, P({ hip: [-2, 32], lean: -2, curl: 0, anT: [2, 58], w: 200, cv: [-12, -5], taut: 1, wBack: 1, af: [30, 24], fn: [8, 0, 0], ff: [-8, 0, 0], ht: -4, eye: 1 })),
    f(4, spin(6, false)),
  ] };
  // the lash: wound back with the ball behind his head; over the top, out at arm's length, down onto the flags where it
  // bites; then the long drag of it back to his boot
  const l0 = P({ hip: [-3, 31], lean: -8, curl: -5, tw: -0.6, anT: [-4, 61], w: 215, cv: [-12.5, 3.5], taut: 1, wBack: 1, af: [40, 20], fn: [8, 1.5, -12], ff: [-8, 0, 0], ht: -8, eye: 1 });
  const l1 = P({ hip: [0, 32], lean: 2, curl: 0, tw: 0.2, anT: [7, 62], w: 160, cv: [4, 12.4], taut: 1, spin: 1, af: [20, 30], fn: [9, 2, -6], ff: [-8, 0, 8], ht: -6 });
  const l2 = P({ hip: [3, 30], lean: 14, curl: 4, tw: 0.8, anT: [22, 43], w: 100, cv: [12.5, -3.5], taut: 1, af: [-20, 40], fn: [11, 0, 0], ff: [-8, 1.5, 18], ht: 0 });
  const l3 = P({ hip: [6, 22], lean: 34, curl: 8, tw: 1, anT: [26, 20], w: 52, cv: [9, -9.4], taut: 1, spin: 1, af: [-40, 40], fn: [14, 0, 0], ff: [-9, 2, 24], ht: 8 });
  const l4 = P({ hip: [2, 25], lean: 22, curl: 7, tw: 0.4, anT: [17, 19], w: 40, drop: 8, af: [-20, 30], fn: [12, 0, 0], ff: [-8, 1, 12], ht: 4 });
  const l5 = P({ ...mix(l4, GUARD, 0.6), drop: undefined, hang: [24, CH], fn: [8, 0, 0], ff: [-7, 0, 0] });
  const sh = (p) => { const q = solve(p).shN; return [q[0], -q[1]]; };
  const sm = (pb, pa, from) => ({ path: swing(sh(pb), ballOf(pa), ballOf(pb), 1, from), piv: sh(pb), R: 4 });
  const lash = { loop: false, frames: [
    f(5, l0),
    f(3, { ...l1, trail: sm(l1, l0, 0.3) }, { hit: [-4, -96, 30, 30] }),
    f(3, { ...l2, trail: sm(l2, l1, 0.35) }, { hit: [18, -60, 36, 34], ev: 'swish', pt: [27, -43] }),
    f(10, { ...l3, trail: sm(l3, l2, 0.3) }, { hit: [34, -16, 24, 18], ev: 'slam', pt: [27, -39] }),
    f(10, l4), f(8, l5),
  ] };
  // hurt: rocked back on his heels, the ball flung loose out in front of him and swinging back under the haft
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, anT: [6, 33], w: 60, hang: [62, CH], ht: -10, af: [20, 40], fn: [6, 2, -16], ff: [-6, 0, 0] });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -2, anT: [8, 30], w: 30, hang: [10, CH], ht: -4, fn: [3, 0, 0], ff: [-8, 2, 18] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), hang: [-6, CH], fn: [5, 0, 0], ff: [-7, 0, 0] })] };
  // death: the ball drops to the flags and drags his arm down after it; his knees go and he sits down hard, legs out;
  // the helm tips off the empty gorget and rolls away; the light climbs out and he slumps forward over his knees
  const kneel = P({ pz: 0.8, hip: [-7, 8], lean: -2, curl: 6, anT: [12, 7], w: 90, drop: 6, af: [10, 20], fn: [12, 0, 0], ff: [9, 0.4, 0], ht: 14, eye: 3 });
  const s0 = P({ ...kneel, hip: [-7, 7.5], lean: 14, curl: 10, anT: [14, 5], fn: [14, 0.2, -30], ff: [10, 0.4, -10] });
  const s1 = P({ ...kneel, hip: [-7, 7], lean: 38, curl: 14, an: [70, 8], fn: [18, 0.2, -60], ff: [14, 0.2, -50], af: [60, 10] });
  const heap = P({ ...kneel, hip: [-8, 6], lean: 64, curl: 12, an: [96, 4], w: 92, drop: 2, af: [86, 4], fn: [20, 0.2, -70], ff: [17, 0.2, -70], eye: 4 });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-4, 30], lean: 6, curl: 6, anT: [8, 29], w: 30, drop: 4, af: [10, 30], ht: 6, fn: [4, 0, 0], ff: [-9, 0, 0], eye: 2 }),
    buckle: P({ pz: 0.9, hip: [-5, 21], lean: 14, curl: 12, anT: [13, 9], w: 70, drop: 5, af: [16, 30], fn: [8, 0, 0], ff: [-6, 2, 24], ht: 12, eye: 2 }),
    kneel, sink: [s0, s1], heap,
    helm: [[10, 22, 'nod'], [22, 12, 'air'], [38, 2, 'rest'], [41, 3, 'rest'], [42, 2, 'rest']], wisp: [-3, 24], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, windup, whirl, lash, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
