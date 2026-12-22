// The Hollow Harness (kind `hollowplate`, atlas foe_spectres) on the plate rig (tools/art/foes/_plate.mjs), in the
// armiger's harness (tools/art/foes/_armiger.mjs) with a design of its own. A harness out of the armoury with no man in
// it, a head taller than one: old steel gone grey and dull in the racks, its fittings a burnish gone brown, and in the
// sight of its helm one cold grave-light, dimmer than it is. Nothing joins the pieces: the helm, a hounskull with a
// raven's beak of a visor, rides clear over a gorget that is open and dark inside; the breast hangs over nothing, the
// waist an empty gap the room shows through down to the belt and the faulds; the limbs are parted at the knee, the
// ankle and the wrist, the dark showing between the plates. A moth-eaten plume and what is left of an arming skirt,
// grief-violet, hang on it by their own weight (tools/art/foes/_drape.mjs). The pieces drift apart as it steps and
// settle as each foot comes down, and fly apart when it is struck. It lays its sword back behind the helm and hurls it
// end over end (the `sword` missile: this same blade at its eight headings, swordFx below), waits with its hand out,
// and takes it back as it comes home. Struck down, whatever held it lets go: the pieces burst apart, each falls on its
// own and they lie scattered on the floor, the helm rolled clear onto its back with its open neck gaping (a helm, not a
// head), the light out. Clips are the old ones' to the tick, in the spectres' own form (`meta` beside the frames: fire,
// at, blink, adv; src/foes/spectres.js reads them), their places grown with it.
import { armiger } from './_armiger.mjs';
import { plateRig, scaled, scaleNow, FG, ENV, LE, VOID, f, add, sub, len, dir, perp, lerp, clamp, local, bar, unit, dot2, L2, neg, litSide } from './_plate.mjs';
import { Frame, bayer } from './_garrison.mjs';
import { FOES_DEAD } from '../palette.mjs';

// the harness: old steel gone grey and dull in the racks (the marble's cold greys, its warm white only as a glint)
const MB = ENV.marble, M = MB.slice(0, 7), RU = FG.burnish, SO = FOES_DEAD.soul, ST = FG.steel, GH = FOES_DEAD.ghostV;
const Z = 1.2;   // how much taller than its clips were keyed

// ---- the helm, a hounskull: the skull drawn up to a point toward the back, the visor a long cone thrust out before the
// face like a beak, its upper edge catching the light; the sight a slit under a burnished brow (k the dark of it, c e E
// the grave-light at its front), three breaths in the cone, a burnished rivet at the temple it hangs on; open beneath,
// where there is no neck (the dark row). `at` is under its last row, so it rides clear of the open gorget; `mt` where
// the plume is rooted, behind the point of the skull
const HOUND = { at: [7, 16], mt: [5, 2], shear: 0.2, g: [
  '.......3455........',
  '.....33456654......',
  '....3345666654.....',
  '...23345666655.....',
  '...233455666654....',
  '..2233455566gGG....',
  '..22334kkkkkceEk...',
  '..2G33445556666655.',
  '..12233445k5k566665',
  '..122334455555544..',
  '..1122334455443....',
  '...11223344433.....',
  '...1122333332......',
  '....11kkkkkk1......'] };

// ---- the sword: a wheel pommel and a leather grip behind the fist, a straight burnished cross, a broad blade with a
// fuller down its forte, drawn in to a sharp point, the edge the light falls on near white its whole length so it shows
// in flight. Fist to point WLEN (in the pixels of a man of Straker's size: the rig, and swordFx, draw it at Z)
const WLEN = 24, BLADE0 = 2.4;
export function sword(L, h, u) {
  const n = perp(u), lit = litSide(n), BL = WLEN - BLADE0;
  local(L, add(h, u, -5.6), u, n, 4, (a, b) => { const r = Math.hypot(a, b); if (r > 2.1) return 0; return RU[b * lit > 0.7 ? 6 : r > 1.35 ? 2 : r < 0.6 ? 3 : 4]; });   // the wheel pommel
  bar(L, h, u, -3.8, 1, 0.8, (t, s) => LE[s > 0 ? 3 : 2]);                                                 // the grip
  bar(L, add(h, u, 1.2), u, 0, 1.3, 4.3, (t, s) => RU[Math.abs(s) > 3.5 ? 4 : s > 0.8 ? 6 : s > -1.4 ? 5 : 3]);   // the cross
  bar(L, add(h, u, BLADE0), u, 0, BL, 1.6, (t, s) => {                                                    // the blade
    const hw = t < BL - 6 ? 1.55 : (1.55 * (BL - t)) / 6 + 0.3; if (Math.abs(s) > hw) return 0;
    if (s > hw - 0.9) return ST[6];
    if (t < BL * 0.5 && Math.abs(s) < 0.4) return ST[3];
    if (s < 0.8 - hw && t < BL - 4) return ST[3];
    return ST[s > 0 ? 5 : 4];
  });
}
// the missile: the same sword turning end over end, one frame at each of eight headings, drawn at that heading and at
// the size it leaves the gauntlet
export function swordFx() {
  const out = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, u = [Math.round(Math.cos(a) * 1e6) / 1e6, Math.round(Math.sin(a) * 1e6) / 1e6], l = Math.hypot(u[0], u[1]), v = [u[0] / l, u[1] / l];
    const F = new Frame(44, 44, 22, 22); F.part((L) => scaled(Z, () => sword(L, add([22, 22], v, -(WLEN - 4) / 2), v))); F.finish({ selout: false }); out.push(F);
  }
  return out;
}

const litN = (u) => { const n = perp(u); return dot2(n, L2) >= 0 ? n : neg(n); };
const tone = (i, far) => M[clamp(i - (far ? 1 : 0), 0, 6)];
// ---- the gaps. Nothing is in the harness, so nothing joins its plates: across a limb, every pixel of its layer whose
// place along u from c lies in [0, w) goes, and the dark (or the room) shows there. w grows with the pose's `gap`
// (0 shut, 1 at rest, 3 struck apart)
const gapW = (gp) => clamp(Math.round(0.6 + gp), 0, 3);
function gapAt(L, c, u, w, r) {
  if (w < 1) return; const n = perp(u);
  for (let y = Math.floor(c[1] - r - w); y <= Math.ceil(c[1] + r + w); y++) for (let x = Math.floor(c[0] - r - w); x <= Math.ceil(c[0] + r + w); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], t = dx * u[0] + dy * u[1]; if (t >= 0 && t < w && Math.abs(dx * n[0] + dy * n[1]) < r) L.px(x, y, 0);
  }
}

// ---- loose pieces (the death): each on its own, in frame pixels, banded the way the harness's plates are
// a length of plate (a cuisse, a greave, a vambrace) lying where it fell: its open ends show the dark inside it
function tube(L, A, B, hw, far) {
  const u = unit(A, B), l = len(sub(B, A)), w = 2 * hw;
  local(L, A, u, litN(u), l + hw + 2, (t, s) => {
    if (t < 0 || t > l || Math.abs(s) > hw) return 0;
    if (t < 1 || t > l - 1) return Math.abs(s) > hw - 1 ? tone(3, far) : VOID;
    const dl = hw - s, dd = s + hw;
    return tone(dl < 1 ? 4 : dl < 1 + Math.max(1, w * 0.17) ? (t > l * 0.2 && t < l * 0.65 ? 6 : 5) : dd < 1 ? 2 : dd < 1 + Math.max(1, w * 0.24) ? 1 : dl < w * 0.5 ? 4 : 3, far);
  });
}
// a cop (couter, poleyn) of radius r about c: a lit ball in hard bands, its rim dark
function cop(L, c, r, far) {
  local(L, c, [1, 0], [0, 1], r + 1, (a, b) => {
    const d = Math.hypot(a, b); if (d > r) return 0; const v = (a * L2[0] + b * L2[1]) / r;
    return tone(d > r - 0.8 && v < 0.2 ? 1 : v > 0.55 ? 6 : v > 0.2 ? 5 : v > -0.25 ? 4 : 3, far);
  });
}
// a pauldron off its shoulder: the dome, its burnished rim, lying mouth down (or as u tips it)
function dome(L, c, u, r, far) {
  const n = litN(u);
  local(L, c, u, n, r * 1.3 + 2, (a, b) => {
    const e = (Math.min(a, 0) / r) ** 2 + (b / (r * 1.15)) ** 2; if (a < -r || a > r * 0.42 || e > 1) return 0;
    if (a > r * 0.42 - 1.2) return far ? RU[2] : RU[b > 0 ? 5 : 3];
    const v = (-a / r) * 0.5 + (b / (r * 1.15)) * 0.75;
    return tone(e > 0.8 && v < 0 ? 1 : v > 0.72 ? 6 : v > 0.4 ? 5 : v > 0 ? 4 : v > -0.4 ? 3 : 2, far);
  });
}
// a sabaton, its ankle at c, the toe toward sx: lames over the instep to a point
function boot(L, c, sx, z, far) {
  const H = 3 * z;
  local(L, [Math.round(c[0]), Math.round(c[1])], [sx, 0], [0, 1], 13 * z, (a, b) => {
    const top = a < 2.2 * z ? -1.9 * z : lerp(-1.6 * z, H - 2.2, clamp((a - 2.2 * z) / (7.4 * z)) ** 1.25), toe = 9.8 * z;
    if (a < -2.9 * z || a > toe || b < top || b > H - 0.01) return 0;
    if (a > toe - 2.5 && b < H - 1 - (toe - a) * 0.9) return 0;
    if (a < 1.6 * z && a > -2 * z && b < top + 1) return VOID;                               // its open ankle
    for (const la of [3.3, 5.6]) { const x0 = la * z + (b - top) * 0.35; if (a > x0 && a < x0 + 1 && H - b >= 1) return tone(1, far); }
    if (H - b < 1) return tone(1, far);
    return tone(b - top < 1 ? 5 : b - top < 2.2 && a < 7 * z ? 4 : a < -1 * z ? 1 : a > 7.6 * z ? 4 : 3, far);
  });
}
// the faulds and their belt off the breast: a ring of three lames sat on the floor, its open top dark
function ring(L, c, z) {
  const h = 7 * z;
  local(L, c, [1, 0], [0, 1], 9 * z, (a, b) => {
    const up = -b; if (up < 0 || up > h) return 0; const hw = (6.6 - (up / h) * 1.3) * z; if (Math.abs(a) > hw) return 0;
    if (up > h - 1.2) return Math.abs(a) > hw - 1.2 ? tone(4) : VOID;
    if (up > h - 2.6) return LE[a > hw - 2 ? 3 : 2];
    const k = (up / (h - 2.6)) * 3 % 1;
    if (k > 0.82) return tone(a < 1.2 - hw ? 0 : 1);
    return tone(a > hw - 1 ? 4 : a > hw - 3.4 * z && k < 0.3 ? 5 : a < 1 - hw ? 2 : a < 2.6 * z - hw ? 1 : a > 0 ? 4 : 3);
  });
}
// the list: { k: 'tube' a b w | 'cop' c r | 'hand' c u | 'sab' c sx | 'spaul' c u r | 'ring' c }, in world space
function loose(L, T, list, far, z) {
  for (const q of list || []) {
    if (q.k === 'tube') tube(L, T(q.a), T(q.b), q.w, far);
    else if (q.k === 'cop') cop(L, T(q.c), q.r, far);
    else if (q.k === 'hand') R.stampHand(L, T(q.c), q.u, 'open', far);
    else if (q.k === 'sab') boot(L, T(q.c), q.sx, z, far);
    else if (q.k === 'spaul') dome(L, T(q.c), q.u, q.r, far);
    else if (q.k === 'ring') ring(L, T(q.c), z);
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

// ---- its design in the armiger's harness: grey steel with a brown burnish for its gilt, broad domed pauldrons, and
// two things of its own. The breast (the armiger's `breast`: u up the trunk from the belt 6.3 to the neck 18, v
// forward): below WAIST there is nothing, the room shows through between the belt and the breast's burnished lower rim
// (further as the pieces drift: `gap`); and the gorget is a collar open at its top, the dark inside it
const WAIST = 9.8, CLOTH = GH.slice(0, 5);
function breast({ u, v, df, db, p }) {
  const top = WAIST + (p.loose ? 0 : (p.gap ?? 1) * 0.55);
  if (u < top) return 0;
  if (u < top + 0.85) return RU[df < 2.4 ? 5 : db < 2 ? 2 : 4];
  if (u < top + 1.5) return M[1];
  if (u > 17.3) return df < 1.5 || db < 1.5 ? M[u > 18.3 ? 4 : 3] : u > 18.6 ? 0 : VOID;
  return undefined;
}
const ARMIGER = armiger({ id: 'hollowplate', Z, M, trim: RU, cloth: CLOTH, chest: 0.98, pauld: { k: 'dome', s: 0.92 }, breast,
  plume: { ramp: CLOTH, n: 9, seg: 2.3, w: [2.4, 3.6, 3.2, 1.8], rake: 0.75 },
  tail: { ramp: CLOTH, len: 19, w: 12, torn: true } });
// the plume is rooted on the helm the rig draws: when the rig slides the helm's rows to nod it or throw it back, the
// root goes with its crown
const helmKey = (p) => { const d = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
const plumed = (p) => {
  if (!p.sim || !p.sim.plume) return p; const H = R.HELMS[helmKey(p)], H0 = R.HELMS.level, dx = H.mt[0] - H.at[0] - (H0.mt[0] - H0.at[0]);
  return dx ? { ...p, sim: { ...p.sim, plume: p.sim.plume.map((o) => [o[0] + dx, o[1]]) } } : p;
};
// the skin: the armiger's, with the gaps cut in its limbs, and in the death its limbs in pieces and its breast off its faulds
const skin = (F, g, p, T, ctx) => {
  const z = ctx.R.k, w = gapW(p.gap ?? 1), s = ARMIGER.skin(F, g, p.loose ? { ...p, sim: {} } : plumed(p), T, ctx);
  return { ...s,
    arm: (L, a, far) => {
      if (p.loose) return loose(L, T, p.loose[far ? 'armF' : 'armN'], far, z);
      s.arm(L, a, far); const el = T(a.el), hd = T(a.hand), uf = unit(el, hd);
      gapAt(L, add(hd, uf, -(4.1 * z + w)), uf, w, 8 * z);                                   // the gauntlet, adrift off the wrist
    },
    leg: (L, lg, far) => {
      if (p.loose) return loose(L, T, p.loose[far ? 'legF' : 'legN'], far, z);
      s.leg(L, lg, far); const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), ut = unit(hp, kn), us = unit(kn, an);
      gapAt(L, add(kn, ut, -(5.2 * z + w)), ut, w, 9 * z);                                   // the cuisse off the poleyn
      gapAt(L, add(kn, us, 4.9 * z), us, w, 9 * z);                                          // the poleyn off the greave
      gapAt(L, add(an, us, -(2.7 * z + w)), us, w, 9 * z);                                   // the greave off the sabaton
    },
    chest: (L) => {
      if (!p.loose) return s.chest(L);
      // the breast alone, off its faulds: what the harness paints above the belt; the ring of the faulds where it fell
      const S = F.layer(); s.chest(S); const hip = T(g.hip), cut = (6.3 / 18) * g.bt;
      for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) { const c = S.d[y * F.w + x]; if (c >>> 24 && (x + 0.5 - hip[0]) * g.u1[0] + (y + 0.5 - hip[1]) * g.u1[1] > cut) L.px(x, y, c); }
      loose(L, T, p.loose.trunk, false, z);
    } };
};
const R = plateRig({
  k: 1, wide: 0.94, neck: 0.4, shN: -1.2, shF: 1.6,
  helm: { ...HOUND, pal: { k: VOID, e: SO[3], E: SO[4], c: SO[2], g: RU[3], G: RU[5] } },
  stand: { hip: [0, 31.5], lean: 4, curl: 1, anT: [15, 44.5], w: 102, hn: 'fist', af: [50, 80], hf: 'open', fn: [6, 0, 0], ff: [-6, 0, 0], hy: 4, gap: 1 },
  wlen: WLEN,
  weapon: (L, h, u) => sword(L, h, u),
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); },
  ...ARMIGER, skin,
});
const { solve, tipOf, stepFoot } = R;
// a pose: the stand given over, and the trunk drawn out a little as the pieces drift (`gap`), the breast rising off the belt
const P = (o) => { const r = R.P(o); if (r.sq === undefined) r.sq = -(0.16 + 0.03 * (r.gap ?? 1)); return r; };
// the helm at each light (0 steady, 1 low, 2 out), at each angle the rig picks
for (const key of ['level', 'nod', 'back']) [0, 1, 2].forEach((i) => { R.HELMS[key + 'L' + i] = { ...R.HELMS[key], g: R.HELMS[key].g.map((row) => row.replace(/[eEc]/g, (c) => (i === 2 ? 'k' : i === 1 ? (c === 'E' ? 'e' : c === 'e' ? 'c' : 'k') : c))) }; });
// the helm fallen on its back, its sight turned up and its beak in the air, the open neck of it gaping at the end: an
// empty helm, not a head
R.HELMS.lie = { mt: [1, 6], g: [
  '...........65.......',
  '..........566.......',
  '.....45566666.......',
  '...3455666k665g.....',
  '..3445555k5k55Gk4...',
  '.234444445555gkk543.',
  '.2333444444554kk5443',
  '12233334444444kk443k',
  '.122233333334443332k',
  '..1122222233333322..',
  '....111111222221....'] };
const withLight = (A) => { for (const an of Object.values(A)) for (const fr of an.frames) if (!fr.p.helm && !fr.p.helmOff) fr.p.helm = helmKey(fr.p) + 'L' + (fr.p.light ?? 0); return A; };

// ---- the pieces let go: each is flung out from the middle of him (`kick`, and up) and comes down to where it lands
// (`to`, x on the floor, or `on` px up on another piece) at time tl (the legs kicked out forward, `kick` [x, y], as the
// top goes back), turning to lie at angle `at` (deg); t the time (0..1). They fall apart, not down together: the legs
// spill first, the arms are flung out past them. The table is in the clips' own numbers (a man of Straker's size);
// fallen() grows them and gives the pieces in world pixels
const LAND = {
  //       list    to   tl   kick  at (a tube: the angle it lies at)  on
  rereN: ['armN', -6, 0.9, 12, 180], vambN: ['armN', 29, 0.85, 16, 172], copAN: ['armN', 24, 0.8, 14], handN: ['armN', 34, 0.95, 18], spaulN: ['armN', -5, 1, 10, 0, 7],
  rereF: ['armF', 1, 0.95, 12, 20, 3], vambF: ['armF', 27, 0.9, 16, 180], copAF: ['armF', -8, 1, 14], handF: ['armF', 21, 0.9, 18], spaulF: ['armF', -17, 0.85, 10],
  cuisN: ['legN', 15, 0.6, [10, -6], -8], grevN: ['legN', 10, 0.5, [8, -4], -4], copLN: ['legN', 20, 0.65, [12, -8]], sabN: ['legN', 8, 0.4, 0],
  cuisF: ['legF', 19, 0.65, [8, -5], 8], grevF: ['legF', 5, 0.5, [5, -3], 0], copLF: ['legF', 1, 0.7, [6, -6]], sabF: ['legF', -2, 0.4, 0],
};
function fallen(p, t) {
  const g = solve(p), z = R.k, out = { armN: [], armF: [], legN: [], legF: [], trunk: [] };
  const C = add(g.mdl, [0, 2 * z]);
  // a curve from where it hung, out past where the kick sends it, to where it lands
  const at = (c0, key, rest) => {
    const [, to, tl, kick, , on = 0] = LAND[key], s = clamp(t / tl), d = unit(C, c0), e = [to * z, -rest - on * z];
    const k = Array.isArray(kick) ? [c0[0] + kick[0] * z, c0[1] + kick[1] * z] : [c0[0] + d[0] * kick * z, c0[1] + d[1] * kick * z * 0.5 - kick * z * 0.6];
    return [[(1 - s) ** 2 * c0[0] + 2 * s * (1 - s) * k[0] + s * s * e[0], (1 - s) ** 2 * c0[1] + 2 * s * (1 - s) * k[1] + s * s * e[1]], s];
  };
  const tube = (key, a, b, w) => {
    const c0 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = len(sub(b, a)) / 2, a0 = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const [c, s] = at(c0, key, w + 0.5); let d = (LAND[key][4] * Math.PI) / 180 - a0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
    const an = a0 + d * s, u = [Math.cos(an), Math.sin(an)];
    out[LAND[key][0]].push({ k: 'tube', a: add(c, u, -l), b: add(c, u, l), w });
  };
  const bit = (key, k, c0, rest, x = {}) => { const [c, s] = at(c0, key, rest); out[LAND[key][0]].push({ k, c, s, ...x }); return s; };
  for (const [sd, A, dx] of [['N', g.armN, 1], ['F', g.armF, -1]]) {
    const ua = unit(A.sh, A.el), uf = unit(A.el, A.hand);
    tube('rere' + sd, add(A.sh, ua, 3 * z), add(A.el, ua, -1.2 * z), 3 * z);
    tube('vamb' + sd, add(A.el, uf, 1.2 * z), add(A.hand, uf, -1.6 * z), 2.7 * z);
    bit('copA' + sd, 'cop', A.el, 2.5 * z + 0.5, { r: 2.5 * z });
    bit('hand' + sd, 'hand', A.hand, 2.4, { u: unit([0, 0], [dx, 0.6]) });
    // the pauldron turns over as it falls, to land mouth down
    { const r = 5.4 * z, q = { r }, s = bit('spaul' + sd, 'spaul', add(A.sh, [0.4 * z, -2.4 * z]), 0.42 * r, q), it = out[LAND['spaul' + sd][0]].at(-1); it.u = unit([0, 0], [ua[0] * (1 - s), ua[1] * (1 - s) + s]); }
  }
  for (const [sd, G, dx] of [['N', g.legN, 1], ['F', g.legF, -1]]) {
    const ut = unit(G.root, G.knee), us = unit(G.knee, G.ankle), H = 3 * z;
    tube('cuis' + sd, add(G.root, ut, 2 * z), add(G.knee, ut, -2.4 * z), 4.1 * z);
    tube('grev' + sd, add(G.knee, us, 2.4 * z), add(G.ankle, us, -1 * z), 3.1 * z);
    bit('copL' + sd, 'cop', add(G.knee, [dx * z, 0]), 3.3 * z + 0.5, { r: 3.3 * z });
    const sc = clamp(t / LAND['sab' + sd][2]);
    out[LAND['sab' + sd][0]].push({ k: 'sab', c: [Math.round(lerp(G.ankle[0], LAND['sab' + sd][1] * z, sc)), -H], sx: 1 });
  }
  // the faulds drop straight off the breast and sit where they land
  { const s = clamp(t / 0.5); out.trunk.push({ k: 'ring', c: [lerp(g.hip[0], 3 * z, s), Math.min(-1, lerp(g.hip[1] + 1.5 * z, -1, s * s))] }); }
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
  const walk = { loop: true, meta: { adv: Array(8).fill(+(3 * Z).toFixed(2)), speed: +(0.4286 * Z).toFixed(4) }, frames: Array.from({ length: 8 }, (_, i) => {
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
  const throwA = { loop: false, meta: { fire: 3, at: [Math.round(12 * Z), Math.round(-50 * Z)] }, frames: [
    f(6, t0), f(12, t1),
    f(3, { ...t2, fan: fanOf(g2.armN.hand, tipOf(t1), tipOf(t2), 1.2) }),
    f(3, { ...t3, fan: fanOf(g3.armN.hand, add(g3.armN.hand, dir(190), WLEN * Z), add(g3.armN.hand, dir(110), WLEN * Z), 1.3) }),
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
  const g0 = solve(burst), TL = 0.85, LN = 64, CX = -6, CH = 8, M0 = [g0.mdl[0] / Z, g0.mdl[1] / Z];   // (its middle, in the clip's own numbers)
  const torso = (t) => {
    const s = clamp(t / TL), ln = -5 - (LN - 5) * s ** 1.5, cx = lerp(M0[0], CX, s), ch = Math.max(lerp(-M0[1], CH, s * s) + 3 * 4 * s * (1 - s), CH);
    return { hip: [cx - Math.sin((ln * Math.PI) / 180) * 8.5, ch - Math.cos((ln * Math.PI) / 180) * 8.5], lean: ln, curl: 0 };
  };
  const down = (t, o) => ({ ...burst, ...torso(t), ...o, gap: 0, sq: 0, loose: fallen(burst, t), wn: null });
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
