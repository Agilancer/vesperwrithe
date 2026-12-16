// The Hollow Harness (kind `hollowplate`, atlas foe_spectres) on the plate rig (tools/art/foes/_plate.mjs). A harness
// out of the armoury with no man in it: old steel gone grey and dull in the racks, and in the sight of its armet one
// cold grave-light, dimmer than he is. Nothing joins the pieces: each hangs a pixel or two off the next, the dark
// showing between them, the waist an empty gap the room shows through, broad pauldrons standing out past a small
// beaked armet that rides over an open gorget. The pieces drift apart as it
// steps and settle as each foot comes down, and fly apart when it is struck. It lays its sword back behind the armet
// and hurls it end over end (the `sword` missile: this same blade at its eight headings, swordFx below), waits with its
// hand out, and takes it back as it comes home. Struck down, whatever held it lets go: the pieces burst apart, each
// falls on its own and they lie scattered on the floor, the armet rolled clear onto its back with its open neck
// gaping (a helm, not a head), the light out. Clips are the old
// ones' to the tick, in the spectres' own form (`meta` beside the frames: fire, at, blink, adv; src/foes/spectres.js
// reads them).
import { plateRig, FG, ENV, LE, VOID, f, add, sub, len, dir, perp, lerp, clamp, local, px, unit, dot2, L2, neg } from './_plate.mjs';
import { Frame, bayer } from './_garrison.mjs';
import { FOES_DEAD } from '../palette.mjs';

// the harness: old steel gone grey and dull in the racks (the marble's cold greys, its warm white only as a glint)
const MB = ENV.marble, M = MB.slice(0, 7), RU = FG.burnish, SO = FOES_DEAD.soul, ST = FG.steel;

// ---- the armet: smaller than a head would make it, an egg taller than it is wide, its crown rising toward the back
// with one lit ridge running over it front to back; the brow over the sight (k the dark of it, e E the grave-light deep
// inside), the visor under it pushed out to a point at the mouth (the beak), hung on a rivet at the temple, the bevor
// closing under the chin; open beneath, where there is no neck. `at` is two rows under its last, so it rides clear of
// the open gorget
const ARMET = { at: [4, 13], mt: [2, 0], shear: 0.2, g: [
  '.4556',
  '433336',
  '2344436',
  '12344536',
  '123445536',
  '1233kkkeE',
  '1223145556',
  '12233344556',
  '.122332233',
  '..112222',
  '...0111'] };

// ---- the sword: a wheel pommel and a short leather grip behind the fist, a straight burnished cross, a blade two
// pixels thick to a sharp point, the edge the light falls on near white its whole length so it shows in flight. Fist
// to point WLEN
const WLEN = 24, BLADE0 = 2.6;
// two pixels along whatever even step u is drawn at, from t0 to t1 out of h: tone(t, side), side +1 the lit one
function line2(L, h, u, t0, t1, tone) {
  if (Math.abs(u[1]) >= Math.abs(u[0])) {
    const ya = h[1] + u[1] * t0, yb = h[1] + u[1] * t1;
    for (let y = Math.ceil(Math.min(ya, yb) - 0.5); y <= Math.floor(Math.max(ya, yb) - 0.5); y++) {
      const t = (y + 0.5 - h[1]) / u[1], x = Math.floor(h[0] + u[0] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y, a); if (b) px(L, x - 1, y, b);
    }
  } else {
    const xa = h[0] + u[0] * t0, xb = h[0] + u[0] * t1;
    for (let x = Math.ceil(Math.min(xa, xb) - 0.5); x <= Math.floor(Math.max(xa, xb) - 0.5); x++) {
      const t = (x + 0.5 - h[0]) / u[0], y = Math.floor(h[1] + u[1] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y - 1, a); if (b) px(L, x, y, b);
    }
  }
}
const seg = (L, a, b, c) => L.line(Math.floor(a[0]), Math.floor(a[1]), Math.floor(b[0]), Math.floor(b[1]), c);
export function sword(L, h, u) {
  const n = perp(u);
  local(L, add(h, u, -5), u, n, 3, (a, b) => { const r = Math.hypot(a, b); if (r > 1.6) return 0; return RU[(a * L2[0] + b * L2[1]) > 0.2 ? 5 : r > 1.1 ? 2 : 4]; });   // the wheel pommel
  seg(L, add(h, u, -3.6), add(h, u, 0.4), LE[3]);                                                          // the grip
  seg(L, add(add(h, u, 1.4), n, -3), add(add(h, u, 1.4), n, 3), RU[5]);                                   // the cross
  line2(L, h, u, BLADE0, WLEN, (t, side) => (side > 0 ? ST[6] : t > WLEN - 3 ? 0 : ST[4]));   // the blade: its lit edge near white, end to end
}
// the missile: the same sword turning end over end, one frame at each of eight headings, drawn at that heading
export function swordFx() {
  const out = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, u = [Math.round(Math.cos(a) * 1e6) / 1e6, Math.round(Math.sin(a) * 1e6) / 1e6], l = Math.hypot(u[0], u[1]);
    const F = new Frame(36, 36, 18, 18); F.part((L) => sword(L, add([18, 18], [u[0] / l, u[1] / l], -(WLEN - 4) / 2), [u[0] / l, u[1] / l])); F.finish({ selout: false }); out.push(F);
  }
  return out;
}

const frontOf = (a, m, b, fb) => { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); };
const litN = (u) => { const n = perp(u); return dot2(n, L2) >= 0 ? n : neg(n); };
// a plate's open ends show the dark inside it: the last pixel at each end
const ends = (o = {}) => (aa, b, t, dl, dd, l) => (aa < (o.a ?? 0.7) || aa > l - (o.b ?? 0.7) ? (dl < 1 ? 2 : 1) : null);
// a round cop (couter, poleyn) of radius r about c, lit toward the light, its rim dark
function cop(L, c, r, far) {
  local(L, c, [1, 0], [0, 1], r + 1, (a, b) => {
    const d = Math.hypot(a, b); if (d > r) return 0; const v = (a * L2[0] + b * L2[1]) / r;
    return M[clamp((d > r - 0.45 ? 1 : v > 0.4 ? 5 : v > -0.2 ? 4 : 3) - (far ? 1 : 0), 0, 6)];
  });
}
// the pauldron: a broad domed cop over the shoulder and a lame under it, hanging mostly upright whatever the arm does
// (tipped a little its way), broad enough that the shoulders stand out past the armet before and behind
function spaulder(L, c, ua, far) {
  const ax = unit([0, 0], add([ua[0] * 0.35, ua[1] * 0.35], [0, 1])), m0 = perp(ax), m = dot2(m0, L2) >= 0 ? m0 : neg(m0);
  local(L, c, ax, m, 9, (a, b) => {
    const e = Math.hypot(Math.min(a, 0) / 2.7, b / 5.4); if (a < -2.7 || e > 1) return 0;
    if (a > 2.3 || (a > 1.3 && Math.abs(b) > 4.6 - (a - 1.3) * 0.8)) return 0;
    if (a > 0.7 && a <= 1.3) return M[far ? 0 : 1];                                         // the line under the dome
    if (a > 1.3) return M[clamp((b > 2.4 ? 4 : b > -1.8 ? 3 : 2) - (far ? 1 : 0), 0, 6)];   // the lame
    const n = add([ax[0] * (Math.min(a, 0) / 2.7), ax[1] * (Math.min(a, 0) / 2.7)], [m[0] * (b / 5.4), m[1] * (b / 5.4)]);
    const v = dot2(n, L2) + 0.28 * Math.sqrt(Math.max(0, 1 - e * e)) - (a > 0 ? 0.12 : 0);
    if (e > 0.86 && v < 0.2) return M[far ? 0 : 1];                                         // its dark rim, back and under
    return M[clamp((v > 0.5 ? 5 : v > 0.24 ? 4 : v > -0.08 ? 3 : 2) - (far ? 1 : 0), 0, 6)];
  });
}

// ---- the arm, its pieces parted by `gap` (0 shut, 1 at rest, 3 struck apart)
function arm(L, T, a, g, far, o) {
  const p = o.p; if (p.loose) return loose(L, T, p.loose[far ? 'armF' : 'armN'], far);
  const gp = p.gap ?? 1, sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), lf = len(sub(hd, el));
  const ge = 1.2 + gp * 0.8, gw = 0.6 + gp * 0.6;
  R.piece(L, add(sh, ua, 1.4 + gp * 0.3), add(el, ua, -ge), litN(ua), (t) => [lerp(2.6, 2.2, t), -lerp(2.6, 2.2, t)], { far, ramp: M, extra: ends() });   // the rerebrace
  if (lf > 3) R.piece(L, add(el, uf, ge), add(hd, uf, -1.4 - gw), litN(uf), (t) => [lerp(2.3, 1.8, t), -lerp(2.3, 1.8, t)], { far, ramp: M, extra: ends({ a: 0.6, b: 0.8 }) });   // the vambrace
  cop(L, add(el, unit(uf, ua), 1.4), 1.2, far);                                              // the couter, adrift off the point of the elbow
  if (o.hand !== 'none') R.stampHand(L, add(hd, uf, gw * 0.4), uf, o.hand, far);           // the gauntlet, adrift off the wrist
  spaulder(L, add(sh, [far ? 2.8 : -1.2, -0.4 - gp * 0.7]), ua, far);
}
// ---- the leg: cuisse, poleyn, greave and sabaton, each its own
function leg(L, T, g, lg, far, p) {
  if (p.loose) return loose(L, T, p.loose[far ? 'legF' : 'legN'], far);
  const gp = p.gap ?? 1, hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  const gk = 1.3 + gp * 0.8, ga = 0.5 + gp * 0.6, ut = unit(hp, kn), us = unit(kn, an);
  R.piece(L, add(hp, ut, -0.5), add(kn, ut, -gk), fr, (t) => [lerp(3, 2.4, t), -lerp(3.3, 2.5, t)], { far, ramp: M, extra: ends({ a: -1, b: 0.7 }) });   // the cuisse
  R.piece(L, add(kn, us, gk), add(an, us, -ga), fr, (t) => [lerp(2.5, 1.9, t), -(lerp(2.4, 1.8, t) + Math.sin(clamp(t / 0.8) * Math.PI) * 1.2)], { far, ramp: M, extra: ends({ a: 0.6, b: 0.6 }) });   // the greave
  cop(L, add(kn, fr, 1.8), 1.5, far);                                                        // the poleyn, adrift before the knee
  const key = lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', sb = SAB[key];
  L.blit(sabImg(key, far), Math.round(an[0] - sb.at[0]), Math.round(an[1] - sb.at[1]));
}
const SAB = {
  flat: { at: [2, 1], g: ['.3443.....', '.244551...', '.2344556..', '1233445565'] },
  tip: { at: [2, 1], g: ['.343.....', '.24451...', '.234451..', '.1234555.', '...12345.', '.....123.'] },
  heel: { at: [2, 1], g: ['.343...56', '.244515..', '.23445...', '.1233....'] },
  side: { at: [2, 1], g: ['..2344...', '.123456..', '1233455565'] },
};
const SABI = {}; const sabImg = (key, far) => SABI[key + far] || (SABI[key + far] = R.G(SAB[key].g, {}, far ? 1 : 0));

// ---- loose pieces: { k: 'tube' a b w | 'cop' c r | 'hand' c u | 'sab' c key | 'spaul' c u }, in world space
function loose(L, T, list, far) {
  for (const q of list || []) {
    if (q.k === 'tube') R.piece(L, T(q.a), T(q.b), litN(unit(q.a, q.b)), () => [q.w, -q.w], { far, ramp: M, extra: ends() });
    else if (q.k === 'cop') cop(L, T(q.c), q.r, far);
    else if (q.k === 'hand') R.stampHand(L, T(q.c), q.u, 'open', far);
    else if (q.k === 'sab') { const sb = SAB[q.key]; L.blit(sabImg(q.key, far), Math.round(T(q.c)[0] - sb.at[0]), Math.round(T(q.c)[1] - sb.at[1])); }
    else if (q.k === 'spaul') spaulder(L, T(q.c), q.u, far);
  }
}

// ---- the throw's smear: the sector the blade swept about c from where its point was (ta) to where it is (tb), at
// most `sweep` of it, in the blade's own steel and all of it dither, thickest by the blade: broken over the first third
// out from c, a lit rim along the point's path over its last stretch only. Laid only where nothing of him is
function fanOf(c, ta, tb, sweep = 1.3) {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  while (a1 < s0) a1 += Math.PI * 2;
  return { c, a0: a1 - s0 > sweep ? a1 - sweep : s0, a1, r1 };
}
function drawFan(L, fn, T, under) {
  const c = T(fn.c), R1 = fn.r1, TAU = Math.PI * 2;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 3) continue;
    let an = Math.atan2(dy, dx); while (an < fn.a0) an += TAU; while (an > fn.a0 + TAU) an -= TAU;
    const t = (an - fn.a0) / (fn.a1 - fn.a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1.4 && t > 0.7;
    if (k < 0.34 && (t < 0.85 || bayer(x, y) >= 0.1)) continue;                              // the first third: broken
    const d = rim ? 0.4 + (t - 0.7) * 1.6 : 0.5 * t ** 3 * (0.45 + 0.55 * k);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? ST[t > 0.88 ? 5 : 4] : d > 0.22 ? ST[4] : ST[3]);
  }
}

// ---- the torso: the rig's cuirass with no belt (nothing to hang one on), the faulds parted from the plackart by the
// inside showing at the empty waist
const R = plateRig({
  M, k: 1, wide: 0.94, chest: 0.96, armW: 0.96, rim: 5, neck: 0.4, pauldron: 0, shN: -1.2, shF: 1.6,
  helm: { ...ARMET, pal: { k: VOID, e: SO[2], E: SO[3], c: SO[1] } }, sab: SAB,
  stand: { hip: [0, 31.5], lean: 4, curl: 1, anT: [15, 44.5], w: 102, hn: 'fist', af: [50, 80], hf: 'open', fn: [6, 0, 0], ff: [-6, 0, 0], hy: 4, gap: 1 },
  wlen: WLEN,
  weapon: (L, h, u) => sword(L, h, u),
  arm, leg, hand: (L, at, u, shape, far) => R.stampHand(L, at, u, shape, far),
  torso: ({ u, v, df, db, p }) => {
    const gw = 5.8 + (p.gap ?? 1) * 0.6, w0 = 2.6;
    if (u < w0) { const fl = ((w0 - u) / 1.3) % 1; if (fl < 0.34) return M[db < 1 ? 1 : 2]; if (fl > 0.7 && df < 5) return M[df < 1 ? 4 : 5]; return M[db < 1 ? 2 : df < 2 ? 4 : 3]; }
    if (u < w0 + gw) return 0;                                                                     // the empty waist: nothing there
    if (u > 17.1) return df < 1.2 || db < 1.2 ? M[2] : u > 17.7 ? 0 : VOID;                        // the gorget, open at its top
    return undefined;
  },
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); },
});
const { P, solve, tipOf, stepFoot } = R;
// the armet at each light (0 steady, 1 low, 2 out), at each angle the rig picks
const helmKey = (p) => { const d = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
for (const key of ['level', 'nod', 'back']) [0, 1, 2].forEach((i) => { R.HELMS[key + 'L' + i] = { ...R.HELMS[key], g: R.HELMS[key].g.map((row) => row.replace(/[eE]/g, (c) => (i === 2 ? 'k' : i === 1 ? (c === 'E' ? 'e' : 'c') : c))) }; });
// the armet fallen on its back, its sight turned up and its beak in the air, the open neck of it gaping at the end: an
// empty helm, not a head
R.HELMS.lie = { g: [
  '.......56...',
  '...4566665..',
  '.3455555544.',
  '34444444kk43',
  '2344443kkk43',
  '2333333kkk32',
  '12223332kk2.',
  '.1222222221.',
  '..11111111..',
  '............'] };
const withLight = (A) => { for (const an of Object.values(A)) for (const fr of an.frames) if (!fr.p.helm && !fr.p.helmOff) fr.p.helm = helmKey(fr.p) + 'L' + (fr.p.light ?? 0); return A; };

// ---- the pieces let go: each is flung out from the middle of him (`kick`, and up) and comes down to where it lands
// (`to`, x on the floor, or `on` px up on another piece) at time tl (the legs kicked out forward, `kick` [x, y], as the
// top goes back), turning to lie at angle `at` (deg); t the time
// (0..1). They fall apart, not down together: the legs spill first, the arms are flung out past them
const LAND = {
  //       list    to   tl   kick  at (a tube: the angle it lies at)  on
  rereN: ['armN', -6, 0.9, 12, 180], vambN: ['armN', 29, 0.85, 16, 172], copAN: ['armN', 24, 0.8, 14], handN: ['armN', 34, 0.95, 18], spaulN: ['armN', -5, 1, 10, 0, 9],
  rereF: ['armF', 1, 0.95, 12, 20, 3], vambF: ['armF', 27, 0.9, 16, 180], copAF: ['armF', -8, 1, 14], handF: ['armF', 21, 0.9, 18], spaulF: ['armF', -12, 0.85, 10],
  cuisN: ['legN', 15, 0.6, [10, -6], -8], grevN: ['legN', 10, 0.5, [8, -4], -4], copLN: ['legN', 20, 0.65, [12, -8]], sabN: ['legN', 8, 0.4, 0],
  cuisF: ['legF', 19, 0.65, [8, -5], 8], grevF: ['legF', 5, 0.5, [5, -3], 0], copLF: ['legF', 1, 0.7, [6, -6]], sabF: ['legF', -2, 0.4, 0],
};
function fallen(p, t) {
  const g = solve(p), out = { armN: [], armF: [], legN: [], legF: [] };
  const C = add(g.mdl, [0, 2]);
  // a curve from where it hung, out past where the kick sends it, to where it lands
  const at = (c0, key, rest) => {
    const [, to, tl, kick, , on = 0] = LAND[key], s = clamp(t / tl), d = unit(C, c0), k = Array.isArray(kick) ? add(c0, kick) : [c0[0] + d[0] * kick, c0[1] + d[1] * kick * 0.5 - kick * 0.6], e = [to, -rest - on];
    return [[(1 - s) ** 2 * c0[0] + 2 * s * (1 - s) * k[0] + s * s * e[0], (1 - s) ** 2 * c0[1] + 2 * s * (1 - s) * k[1] + s * s * e[1]], s];
  };
  const tube = (key, a, b, w) => {
    const c0 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = len(sub(b, a)) / 2, a0 = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const [c, s] = at(c0, key, w + 0.5); let d = (LAND[key][4] * Math.PI) / 180 - a0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
    const an = a0 + d * s, u = [Math.cos(an), Math.sin(an)];
    out[LAND[key][0]].push({ k: 'tube', a: add(c, u, -l), b: add(c, u, l), w });
  };
  const bit = (key, k, c0, r, x = {}) => out[LAND[key][0]].push({ k, c: at(c0, key, r + 0.5)[0], r, ...x });
  for (const [s, A, z] of [['N', g.armN, 1], ['F', g.armF, -1]]) {
    const ua = unit(A.sh, A.el), uf = unit(A.el, A.hand);
    tube('rere' + s, add(A.sh, ua, 1.6), add(A.el, ua, -1.6), 2.3);
    tube('vamb' + s, add(A.el, uf, 1.6), add(A.hand, uf, -2.4), 2);
    bit('copA' + s, 'cop', A.el, 1.6);
    bit('hand' + s, 'hand', A.hand, 2.4, { u: unit([0, 0], [z, 0.6]) });
    bit('spaul' + s, 'spaul', add(A.sh, [0.4, -2.4]), 3.6, { u: ua });
  }
  for (const [s, G, z] of [['N', g.legN, 1], ['F', g.legF, -1]]) {
    const ut = unit(G.root, G.knee), us = unit(G.knee, G.ankle);
    tube('cuis' + s, G.root, add(G.knee, ut, -1.8), 2.8);
    tube('grev' + s, add(G.knee, us, 1.8), add(G.ankle, us, -0.8), 2.2);
    bit('copL' + s, 'cop', add(G.knee, [z, 0]), 2);
    const sc = clamp(t / LAND['sab' + s][2]);
    out[LAND['sab' + s][0]].push({ k: 'sab', c: [Math.round(lerp(G.ankle[0], LAND['sab' + s][1], sc)), -3], key: sc > 0.5 ? 'side' : 'flat' });
  }
  return out;
}

function anims() {
  // idle: en garde with the point up at you, the far hand out open beside the guard, both elbows held up clear of the
  // empty waist; the pieces adrift, settling and drifting; the light low and back
  const idle = { loop: true, frames: [
    f(14, P({})),
    f(12, P({ hy: 5, gap: 1.5, anT: [15, 45], w: 101, af: [50, 77] })),
    f(14, P({ hy: 4.5, gap: 1.3, anT: [15.5, 44.5], w: 100 })),
    f(12, P({ hy: 3.5, gap: 0.8, anT: [15, 44], af: [52, 82], light: 1 })),
  ] };
  // walk: three px a frame; a foot comes down on f0 and f4 and the pieces settle onto it, then drift apart as the
  // other swings through
  const W = { adv: 3, x0: 6, lift: [2.6, 4.4, 2.4] }, plant = (i) => stepFoot(i, W);
  const bob = [0, -1, -0.5, 0.5, 0, -1, -0.5, 0.5], gaps = [0.6, 0.3, 0.9, 1.5, 0.6, 0.3, 0.9, 1.5], hys = [3.6, 3, 4, 5, 3.6, 3, 4, 5];
  const walk = { loop: true, meta: { adv: [3, 3, 3, 3, 3, 3, 3, 3], speed: 0.4286 }, frames: Array.from({ length: 8 }, (_, i) => {
    const s = Math.sin((i / 8) * Math.PI * 2);
    return f(7, P({ hip: [0, 31.5 + bob[i]], lean: 5, anT: [15, 44.5 + bob[i] * 0.5], w: 101, af: [50 + s * 6, 80], fn: plant(i), ff: plant(i + 4), gap: gaps[i], hy: hys[i] }), { adv: 3 });
  }) };
  // the throw: the sword drawn up and laid back behind the helm, the arm behind it so the sight stays clear, the far
  // hand put out at you (the tell, f1); the front foot is lifted on f0 and set down a step on in f1, the rear one never
  // moves; the arm comes over (f2) and lets go at the top of its arc at (12, -50) (f3), the sword a missile from there;
  // the arm follows through, and the front foot lifts to come back under him
  const t0 = P({ hip: [-1, 31.5], lean: -2, anT: [3, 45], w: 235, wBack: 1, af: [40, 30], fn: [7.5, 1.6, -4], ff: [-6, 0, 0], gap: 0.8, hy: 3.6 });
  const t1 = P({ hip: [-2, 31], lean: -8, curl: -4, anT: [-9, 52], w: 225, armBehind: 1, wBack: 1, afT: [14, 42], hf: 'open', fn: [9, 0, 0], ff: [-6, 0, 0], gap: 0.4, hy: 3.2 });
  const t2 = P({ hip: [0, 31], lean: 2, curl: 2, anT: [1, 58], w: 175, afT: [8, 36], fn: [9, 0, 0], ff: [-6, 0, 0], gap: 0.6, hy: 3.6 });
  const t3 = P({ hip: [2, 30.5], lean: 10, curl: 4, anT: [12, 50], wn: null, hn: 'open', af: [-10, 20], fn: [9, 0, 0], ff: [-6, 1.5, 20], gap: 1.2, hy: 4.4 });
  const t4 = P({ hip: [2, 30.5], lean: 12, curl: 3, anT: [15, 33], wn: null, hn: 'open', af: [-14, 16], fn: [8, 2.6, -8], ff: [-6, 0, 0], gap: 1.4, hy: 4.6 });
  const g2 = solve(t2), g3 = solve(t3);
  const throwA = { loop: false, meta: { fire: 3, at: [12, -50] }, frames: [
    f(6, t0), f(12, t1),
    f(3, { ...t2, fan: fanOf(g2.armN.hand, tipOf(t1), tipOf(t2), 1.2) }),
    f(3, { ...t3, fan: fanOf(g3.armN.hand, add(g3.armN.hand, dir(190), WLEN), add(g3.armN.hand, dir(110), WLEN), 1.3) }),
    f(8, t4),
  ] };
  // wait: the hand held out open for the sword, the pieces slack and drifting
  const wt = { wn: null, hn: 'open', anT: [12, 44], af: [44, 76] };
  const wait = { loop: true, frames: [f(10, P({ ...wt, hy: 4.6, gap: 1.6, light: 1 })), f(10, P({ ...wt, anT: [12, 44.5], af: [44, 72], hy: 5.4, gap: 1.9 }))] };
  // catch: the sword comes home into the fist held up before him, point up and out, and jars the pieces apart; it is
  // brought down to the guard
  const caught = { loop: false, frames: [
    f(3, P({ hip: [-1, 31.5], lean: -3, anT: [12, 45], w: 140, gap: 2.4, hy: 5.6 })),
    f(8, P({ anT: [14, 45], w: 125, gap: 1.4, hy: 4.4 })),
    f(4, P({})),
  ] };
  // hurt: struck, the pieces fly apart from each other and the helm jumps; they draw back together
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-2, 31.5], lean: -8, curl: -6, anT: [6, 39], w: 125, gap: 3.2, hy: 7, hx: -1.5, ht: -8, light: 1 })),
    f(6, P({ hip: [-2, 31.5], lean: -3, anT: [8, 38], w: 120, gap: 2.2, hy: 5.4 })),
    f(5, P({ gap: 1.3, hy: 4.4 })),
  ] };
  // death: the last blow throws every piece apart and the light goes out (f0); whatever held them lets go and each
  // falls on its own (f1, f2) and clatters onto the floor (f3), the armet rolling on; and lies there, empty (f4)
  const burst = P({ hip: [-1, 32.5], lean: -5, curl: -4, anT: [8, 39], w: 100, hn: 'open', gap: 3.4, hy: 6.5, ht: -6, light: 2 });
  // the cuirass: knocked up a little and back, it turns over onto its back as it falls and lies there, its open gorget
  // away from the armet
  const g0 = solve(burst), TL = 0.85, LN = 64, CX = -6, CH = 9;
  const torso = (t) => {
    const s = clamp(t / TL), ln = -5 - (LN - 5) * s ** 1.5, cx = lerp(g0.mdl[0], CX, s), ch = Math.max(lerp(-g0.mdl[1], CH, s * s) + 3 * 4 * s * (1 - s), CH);
    return { hip: [cx - Math.sin((ln * Math.PI) / 180) * 8.5, ch - Math.cos((ln * Math.PI) / 180) * 8.5], lean: ln, curl: 0 };
  };
  const down = (t, o) => ({ ...burst, ...torso(t), ...o, gap: 0, loose: fallen(burst, t), wn: null });
  const death = { loop: false, meta: { blink: 30 }, frames: [
    f(4, burst),
    f(5, down(0.36, { helmOff: { x: -5, h: 60, k: 'air', eye: 4 }, floorW: [11, 30, 125] })),
    f(4, down(0.7, { helmOff: { x: -13, h: 46, k: 'air', eye: 4 }, floorW: [8, 9, 105] })),
    f(4, down(1, { helmOff: { x: -27, h: 3, k: 'lie', eye: 4 }, floorW: [4, 1.5, 90], floorBack: 1 })),
    f(52, down(1, { helmOff: { x: -33, h: 0, k: 'lie', eye: 4 }, floorW: [4, 1.5, 90], floorBack: 1 })),
  ] };
  // jump (the core's hops, ledges, drops and backsteps): down into its knees with the pieces pressed together, up with
  // them drifting apart (legs tucked, the guard held), dropping with the sabatons reaching for the floor; land: every
  // piece slams together on the impact, then settles back to its gaps
  const jump = { loop: false, frames: [
    f(6, P({ hip: [-1, 25], lean: 14, curl: 4, anT: [14, 37], w: 100, af: [20, 60], fn: [6, 0, 0], ff: [-7, 0, 0], gap: 0.4, hy: 3 })),
    f(6, P({ hip: [1, 32], lean: 0, anT: [15, 47], w: 110, af: [90, 60], fn: [7, 10, -10], ff: [-3, 6, 40], gap: 2.2, hy: 6, light: 1 })),
    f(6, P({ hip: [0, 31.5], lean: 6, anT: [15, 45], w: 104, af: [60, 70], fn: [6, 2, -14], ff: [-5, 4, 16], gap: 1.6, hy: 5 })),
  ] };
  const land = { loop: false, frames: [
    f(4, P({ hip: [0, 24], lean: 18, curl: 6, anT: [15, 35], w: 96, af: [30, 50], fn: [7, 0, 0], ff: [-7, 0, 0], gap: 0.1, hy: 2.4 })),
    f(6, P({ hip: [0, 29.5], lean: 8, anT: [15, 42], gap: 0.8, hy: 3.6 })),
  ] };
  // the shoulder-check, its sword away: brace (held through the crimson tell) turns the near pauldron in and sinks on the
  // loaded rear leg, the pieces drawn in tight, the light up; check (the lunge the core flies, 14 ticks) drives the
  // pauldron through at his chest, the front foot stamped far out; checkEnd: overbalanced, the pieces jarred loose (his
  // to punish)
  const bc = { wn: null, hip: [-2, 29], lean: 18, curl: 14, an: [10, 120], hn: 'fist', af: [-50, 20], fn: [9, 0, 0], ff: [-11, 0, 0], gap: 0.3, hy: 2.2, ht: 12, hx: -1.5, light: 1 };
  const brace = { loop: true, frames: [f(8, P(bc)), f(6, P({ ...bc, hip: [-2.5, 28.6], hx: -2, gap: 0.2 }))] };
  const ck = { wn: null, hip: [5, 29], lean: 26, curl: 16, an: [0, 130], hn: 'fist', af: [-70, 30], fn: [16, 1.5, -10], ff: [-8, 0.5, 30], gap: 0.2, hy: 2, ht: 14, hx: -2, light: 1 };
  const check = { loop: false, frames: [f(4, P(ck)), f(10, P({ ...ck, lean: 24, fn: [16, 0, 0], ff: [-8, 0, 20], gap: 0.4 }))] };
  const checkEnd = { loop: false, frames: [f(10, P({ wn: null, hip: [5, 28], lean: 26, curl: 4, anT: [16, 38], hn: 'open', af: [10, 40], fn: [15, 0, 0], ff: [-6, 0, 0], gap: 2.2, hy: 5.2 })), f(14, P({ ...wt, hip: [2, 30.5], fn: [10, 0, 0], ff: [-6, 0, 0], gap: 1.6, hy: 4.6 }))] };
  return withLight({ idle, walk, throw: throwA, wait, catch: caught, hurt, death, jump, land, brace, check, checkEnd });
}
export const kind = () => R.kindOf(anims);
export const rig = R;
