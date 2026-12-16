// The Barnacle Knight (kind `barnacleknight`, atlas foe_deep) on the plate rig (tools/art/foes/_plate.mjs). A knight who
// went down with the sluice gates of the aqueduct and came up crusted: cold iron still on every plane the light finds,
// verdigris gone black-green in its seams and hollows, slime to the knee where the water stood, barnacles grown in little
// grey cones with dark mouths along his upper edges (the back of his great helm, his shoulder, the anchor), weed hanging
// off him in wet strands that drip, a pale fish's eye glowing in the sight. He carries the anchor of the cistern barge
// hanging from his fists, hauls it back, heaves it over his head and brings it down crown-first on the stone before him
// (the runtime shakes the floor there). He dies the way he came: the sea runs out of him in sheets, the anchor drags him
// down into the pool it spills and he sinks under it, and only barnacles and weed are left floating.
// Clip timing, boxes and points are the old clips' to the tick, in the deep family's form (`meta`; see bakePlatedAs).
import { plateRig, f, add, sub, len, perp, unit, lerp, clamp, ribbon, dot2, L2, FG } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { bayer, VOID, grid } from './_garrison.mjs';
import { FOES_ELEMENTS as E, ZOMBIE, PHOBOS, FOES_DEAD, ARMS, ENV, HERO } from '../palette.mjs';

// the plate: black-green in the seams (0), verdigris in the hollows and on the side in shadow (1 2), cold iron on every
// plane the light finds (3 the body, 4 lit, 5 the glint, 6 wet)
const MO = FG.moss, ZI = ZOMBIE.helm;
const PL = [MO[0], MO[1], MO[2], ZI[2], ZI[3], ZI[4], ZI[5]];
// below the tide line the iron is slimed over: each iron tone for the slime's own
const SL = [MO[3], PHOBOS.grave[5], FOES_DEAD.stoneG[4]];
const SLIME = new Map([[ZI[2], SL[0]], [ZI[3], SL[1]], [ZI[4], SL[2]], [ZI[5], SL[2]]]);
const KP = E.kelp, WA = E.water, LU = E.lure, IR = ENV.iron, RU = HERO.rust;
const K = 1.04, WIDE = 1.26;

// ---- barnacles: little grey cones of shell standing on his upper edges, a dark mouth at the top, lit on the side the
// light falls on. `at` is the middle of the base, one row under it: the cone stands on the surface pixel it is put on
const BA = ARMS.ray;
const BPAL = { m: VOID, n: BA[1], b: BA[2], B: BA[3], W: BA[4] };
const CONES = {
  big: { g: ['.nmB.', '.nbBW', 'nnbbB'], at: [2, 3] },
  small: { g: ['nmB', 'nbB'], at: [1, 2] },
  tiny: { g: ['mB', 'bB'], at: [1, 2] },
};
const CONE_IM = Object.fromEntries(Object.entries(CONES).map(([k, c]) => [k, { im: grid(c.g, BPAL), at: c.at, w: c.g[0].length }]));
const cone = (L, q, key) => { const c = CONE_IM[key]; L.blit(c.im, Math.round(q[0] - c.at[0]), Math.round(q[1] - c.at[1])); };

// ---- the great helm, a bucket of plate: the crown lit, an ink seam under its rim, the brow band riding over the sight
// and standing out a pixel at the front (a hard corner, lit on top and dark under), the sight two rows deep with the
// fish's eye in it (Y y q its lit point, its round, its glow), the face plate below catching the light down its front
// edge, a wet streak run down from the sight, an ink seam over the rolled lower rim, the nape guard flared behind.
// The back of it has gone to verdigris. Barnacles crust the back of the crown (m n b B W); weed hangs from the nape (u v w)
const HELM_PLATE = [
  '................',
  '................',
  '................',
  '.....34555556...',
  '...12334444455..',
  '..0000000000001.',
  '.122333344444556',
  '.122333332222221',
  '.12233333kkqYyk.',
  '.12233333kkkyqk.',
  '.12233333444445.',
  '.12233333233345.',
  '.12233333233345.',
  '.12233333333345.',
  '.0000000000001..',
  '1223333444445...',
  '1122222221......',
  'vw..............',
  'uv..............',
  '.u..............',
];
// a cone's grid laid on the helm's: its base on the row above `row`, centred on `col`
const stampCone = (rows, key, col, row) => {
  const c = CONES[key], g = rows.map((r) => [...r]);
  c.g.forEach((line, i) => [...line].forEach((ch, j) => { if (ch !== '.') g[row - c.at[1] + i][col - c.at[0] + j] = ch; }));
  return g.map((r) => r.join(''));
};
const HELM = { at: [7, 16], mt: [1, 15], shear: 0.2, g: stampCone(stampCone(HELM_PLATE, 'big', 6, 3), 'small', 2, 5) };
// the eye's states: steady (as drawn), flared, dimming, all but out, out
const EYE = { f: { q: 'y', y: 'Y' }, 1: { Y: 'y', y: 'q' }, 2: { Y: 'q', y: 'q', q: 'k' }, x: { Y: 'k', y: 'k', q: 'k' } };
const swapRows = (rows, m) => rows.map((row) => [...row].map((c) => m[c] ?? c).join(''));

// ---- weed: a wet strand hanging from q under its own weight, bent by sway; its tip drips
function strand(L, q, l, sw, w = 2.2, o = {}) {
  const n = Math.max(2, Math.round(l / 3)), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([q[0] + sw * t * t * l * 0.12 + (o.lean || 0) * t * l, q[1] + t * l * (1 - Math.abs(sw) * 0.015 * t)]); }
  ribbon(L, pts, pts.map((_, i) => lerp(w, 1, i / n)), (s, u) => {
    if (s > 0.3) return KP[o.far ? 3 : 5];
    if (s < -0.4) return KP[o.far ? 1 : 2];
    return KP[o.far ? 2 : u > l * 0.7 ? 3 : 4];
  }, { flat: true });
  return pts[n];
}
const drip = (L, q, ph) => { if (ph < 0) return; const x = Math.round(q[0]), y = Math.round(q[1]) + 1 + ph; L.px(x, y, WA[4]); L.px(x, y + 1, WA[3]); };

// ---- the anchor, measured along its shank from the near fist (a, toward the crown) and across it (b): the ring above
// the fists, a short stock under it, the shank down to the crown, and the arms curving up from the crown to their
// palms and bills. Black iron gone to rust, barnacles on the arms, weed off one bill. Lit from the silhouette in: the
// edge toward the light, a band in, the body, the edge away in shadow
const RC = -7.6, STK = -3.6, CR = 24, ARM = 13;
const armA = (s) => CR + 1 - 10.4 * s ** 1.6;                       // the arm's middle, climbing toward the ring
const palm = (s) => (s < 0.5 ? 0 : s < 0.84 ? ((s - 0.5) / 0.34) * 2.8 : 2.8 * clamp((1.12 - s) / 0.28));
function anchorClass(a, b) {
  const ab = Math.abs(b);
  const rr = Math.hypot(a - RC, b); if (rr < 3.4) return rr < 1.5 ? 0 : 'ring';
  if (a > RC + 2.5 && a < CR && ab < lerp(1.6, 2.1, clamp(a / CR))) return 'shank';
  if (Math.abs(a - STK) < 1 && ab < 4.6) return 'stock';
  if (Math.abs(a - STK) < 1.6 && ab >= 4.6 && ab < 6.2) return 'stock';
  if (((a - CR) / 2.6) ** 2 + (b / 3.6) ** 2 < 1) return 'crown';
  const s = ab / ARM; if (s < 0.1 || s > 1.14) return 0;
  const c = armA(s), th = s > 1 ? 1.4 * (1.14 - s) / 0.14 : lerp(1.8, 1.4, s);
  if (a > c - th - palm(s) && a < c + th) return 'arm';
  return 0;
}
function anchor(L, h, u, p, ctx) {
  const n = perp(u), ext = 32, cells = new Map(), key = (x, y) => x + ',' + y;
  const x0 = Math.floor(h[0] - ext), x1 = Math.ceil(h[0] + ext), y0 = Math.floor(h[1] - ext), y1 = Math.ceil(h[1] + ext);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = x + 0.5 - h[0], dy = y + 0.5 - h[1], a = dx * u[0] + dy * u[1], b = dx * n[0] + dy * n[1], c = anchorClass(a, b);
    if (c) cells.set(key(x, y), { c, a, b });
  }
  const has = (x, y) => cells.has(key(x, y));
  for (const [k0, { c, a, b }] of cells) {
    const [x, y] = k0.split(',').map(Number);
    const toL = [!has(x + 1, y), !has(x, y - 1), !has(x + 1, y - 1)].filter(Boolean).length;
    const awy = [!has(x - 1, y), !has(x, y + 1), !has(x - 1, y + 1)].filter(Boolean).length;
    let t = toL >= 2 ? 4 : awy >= 2 ? 2 : toL ? 4 : 3;
    if (t === 4 && !has(x + 1, y - 1) && !has(x + 1, y) && !has(x, y - 1) && (c === 'crown' || c === 'ring' || c === 'stock')) t = 5;
    let col = IR[t];
    // rust: on the shank's shadowed side below the fists, and in the crown's throat, in patches
    const rs = c === 'shank' && t <= 3 && ((a > 5 && a < 10) || (a > 15 && a < 19)) && awy, rc = c === 'crown' && t === 3 && a < CR;
    if (rs || rc) col = RU[t <= 2 ? 0 : 1];
    L.px(x, y, col);
  }
  // barnacles crusting the crown and the arms near it: grey cones standing on whatever edge of the iron faces up
  if (!p.clean) {
    const at = [[CR + 1.4, 0, 'small'], [armA(0.4), -ARM * 0.4, 'tiny'], [armA(0.62), ARM * 0.62, 'tiny']];
    for (const [ca, cb, kk] of at) {
      const q = add(add(h, u, ca), n, cb), X = Math.round(q[0]); let Y = Math.round(q[1]);
      if (!has(X, Y)) { let d = 1; while (d < 4 && !has(X, Y + d)) d++; Y += d; }
      while (has(X, Y - 1)) Y--;
      if (has(X, Y)) cone(L, [X, Y], kk);
    }
  }
  // weed off the bill that is further forward, hanging under its own weight, dripping
  if (!p.clean && !p.lying) {
    const tips = [-1, 1].map((sd) => add(add(h, u, armA(1.05) - 1.2), n, sd * ARM * 1.05)), tip = tips[0][0] > tips[1][0] ? tips[0] : tips[1];
    const l = Math.min(9, ctx.F.oy - 3 - tip[1]);
    if (l > 3) { const e = strand(L, tip, l, clamp(p.aw ?? p.wd ?? 0, -4, 4), 2.2); if (l === 9) drip(L, e, p.drip ?? -1); }
  }
}
// where the crown of the anchor is in a pose (world space, y down): its foot, the point that strikes
const crownOf = (p) => { const g = R.solve(p); return add(g.armN.hand, g.wu, CR + 2.6); };

// ---- the anchor's smear: the sector its crown swept about his near shoulder (b's), from where the crown was in pose a
// round the front to where it is in b, in the anchor's own iron. Dither graded thick toward the crown's path and toward
// where the anchor is now, thin inward and broken in its first third; the crown's path itself a lit rim over the last
// third; nothing on the figure and nothing under the floor
const sweepOf = (a, b) => {
  const c = R.solve(b).armN.sh, ta = crownOf(a), tb = crownOf(b), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]);
  let s1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]); while (s1 < s0) s1 += Math.PI * 2;
  return { c, a0: s0, a1: s1, ra: len(sub(ta, c)), rb: len(sub(tb, c)), r0: len(sub(R.solve(b).armN.hand, c)) * 0.8 };
};
function drawSweep(L, sw, T, under, floorY) {
  const c = T(sw.c), RM = Math.max(sw.ra, sw.rb) + 2;
  for (let y = Math.floor(c[1] - RM); y <= Math.ceil(c[1] + RM); y++) for (let x = Math.floor(c[0] - RM); x <= Math.ceil(c[0] + RM); x++) {
    if (y >= floorY || under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy);
    let an = Math.atan2(dy, dx); while (an < sw.a0) an += Math.PI * 2; while (an > sw.a0 + Math.PI * 2) an -= Math.PI * 2;
    const t = (an - sw.a0) / (sw.a1 - sw.a0); if (t < 0 || t > 1) continue;
    const ro = lerp(sw.ra, sw.rb, t); if (r > ro + 0.6 || r < sw.r0) continue;
    const k = (r - sw.r0) / (ro - sw.r0), e = ro - r;
    if (t > 2 / 3 && e < 1.6) { L.px(x, y, IR[5]); continue; }                   // the crown's path, lit
    if (t > 2 / 3 && e < 2.8) { L.px(x, y, IR[4]); continue; }
    if (t < 1 / 3) {                                                               // the tail: broken arcs of it
      const band = [0.8, 3.6, 7.2].some((o) => Math.abs(e - o) < 0.55), gap = Math.floor((an - sw.a0) * ro / 3) % 2;
      if (band && !gap && t > 0.08) L.px(x, y, e < 2 ? IR[4] : IR[3]);
      continue;
    }
    const d = (0.06 + 0.8 * k ** 1.6) * (0.3 + 0.7 * ((t - 1 / 3) * 1.5) ** 0.8);
    if (bayer(x, y) < d) L.px(x, y, d > 0.42 ? IR[4] : IR[3]);
  }
}

// ---- water: the pool spreading on the floor (two rows lying on it, the upper lit, foam where something breaks it), the
// sea pouring out of the sight, drops thrown off the plate
function pool(L, F, x0, x1) {
  const y = F.oy, X0 = Math.floor(x0), X1 = Math.ceil(x1);
  for (let x = X0; x <= X1; x++) {
    const e = Math.min(x - X0, X1 - x);
    L.px(x, y - 1, WA[e < 2 ? 2 : 1]);
    if (e >= 2) L.px(x, y - 2, e > 3 && (x - X0) % 9 > 5 ? WA[3] : WA[2]);    // the surface, a glint run along it
  }
  // where the surface wraps whatever goes down through it: a white collar, and a splash standing at each side
  const at = (x, yy) => F.img.a(x, yy);
  for (let x = X0 + 2; x <= X1 - 2; x++) if (at(x, y - 3)) {
    L.px(x, y - 2, WA[4]);
    if (!at(x - 1, y - 3)) { L.px(x - 1, y - 2, WA[4]); L.px(x - 2, y - 2, WA[3]); L.px(x - 1, y - 3, WA[4]); L.px(x - 2, y - 4, WA[3]); }
    if (!at(x + 1, y - 3)) { L.px(x + 1, y - 2, WA[4]); L.px(x + 2, y - 2, WA[3]); L.px(x + 1, y - 3, WA[4]); L.px(x + 2, y - 4, WA[3]); }
  }
}
// the sea running out of him: a sheet w px wide falling straight down from q over whatever is under it into the pool, lit
// down its right side (the light's), breaking into a dashed fall in its last part, a splash standing where it lands
function sheet(L, F, q, w, ln = 0) {
  const x = Math.round(q[0]), y0 = Math.round(q[1]), fy = F.oy - 2;
  if (y0 >= fy - 2) return;
  for (let y = y0; y < fy; y++) {
    const k = (y - y0) / (fy - y0); if (k > 0.72 && (y - y0) % 4 === 3) continue;
    const gl = (y - y0 + ln) % 7 < 2;
    for (let i = 0; i < w; i++) L.px(x + i, y, WA[i < w - 1 ? 2 : gl ? 4 : 3]);
  }
  L.px(x - 1, fy - 1, WA[4]); L.px(x + w, fy - 1, WA[4]); L.px(x - 2, fy - 2, WA[3]); L.px(x + w + 1, fy - 2, WA[3]);
}
// where it runs from: over the lip of the sight (two pixels wide while it gushes), out of the gorget, from the gaps of
// the near elbow; t is how far gone the gush is
function pour(L, F, T, g, head, t) {
  const sx = sightOf(head)[0], lip = [sx - 3, head.y + SIGHT + 2];
  sheet(L, F, lip, t < 0.5 ? 2 : 1);
  if (t < 0.5) sheet(L, F, add(T(add(g.neck, g.f2, 1.2)), [0, 1]), 1, 3);
  if (t > 0.2) sheet(L, F, add(T(g.armN.el), [0, 2]), 1, 4);
}
// what is left on the pool when he has gone under: the crust off his crown, a mat of weed either side, bubbles coming up
function remains(L, F, x, t) {
  const y = F.oy - 3;
  for (const [dx, n] of [[-12, 8], [6, 9]]) for (let i = 0; i < n; i++) { L.px(x + dx + i, y, KP[i === 0 || i === n - 1 ? 2 : i % 3 === 1 ? 5 : 4]); if (i > 0 && i < n - 1) L.px(x + dx + i, y + 1, KP[2]); if (i > 1 && i < n - 3 && i % 3 !== 0) L.px(x + dx + i, y - 1, KP[3]); }
  cone(L, [x - 1, y], 'big'); cone(L, [x + 2, y], 'tiny'); cone(L, [x + 6, y], 'small');
  for (const [dx, h] of t > 0.5 ? [[-2, 9], [3, 15]] : [[1, 7]]) { const bx = x + dx, by = y - h; L.px(bx, by - 1, WA[3]); L.px(bx + 1, by - 1, WA[4]); L.px(bx - 1, by, WA[3]); L.px(bx + 2, by, WA[3]); L.px(bx, by + 1, WA[2]); L.px(bx + 1, by + 1, WA[3]); }
}

// the slime the water left below the knee: every iron pixel of the shins and sabatons (whatever the far leg's shade)
// taken to the slime's tone, up to a tide line a little under the knee cop, ragged in whole pixels
const TIDE = [0, 0.11, 0.04, 0.16, 0.07];
function slimeLegs(F, T, g) {
  const d = F.img.d, w = F.w;
  for (const lg of [g.legF, g.legN]) {
    const K0 = T(lg.knee), A0 = T(lg.ankle), l = len(sub(A0, K0)), u = unit(K0, A0), n = perp(u);
    for (let y = Math.floor(Math.min(K0[1], A0[1]) - 3); y <= Math.ceil(Math.max(K0[1], A0[1]) + 6); y++) for (let x = Math.floor(Math.min(K0[0], A0[0]) - 9); x <= Math.ceil(Math.max(K0[0], A0[0]) + 12); x++) {
      if (x < 0 || y < 0 || x >= w || y >= F.h) continue;
      const to = SLIME.get(d[y * w + x] >>> 0); if (to === undefined) continue;
      const dx = x + 0.5 - K0[0], dy = y + 0.5 - K0[1], a = dx * u[0] + dy * u[1], b = dx * n[0] + dy * n[1];
      const foot = y + 0.5 > A0[1] - 1.5 && x + 0.5 > A0[0] - 5 && x + 0.5 < A0[0] + 10;
      if (foot || (Math.abs(b) < 6.5 && a / l > 0.36 + TIDE[((Math.floor(b + 20) % 5) + 5) % 5])) d[y * w + x] = to;
    }
  }
}
// the top of the near pauldron's dome as the rig cuts it, and a point a little down its back
function domeTop(T, g, a) {
  const z = 1.05 * WIDE, sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]], c = add(sh, ax, -0.6);
  const at = (th) => add(add(c, ax, -4.2 * z * Math.cos(th) + 0.4), n, 5 * z * Math.sin(th) * 0.92);
  let best = 0; for (let i = -20; i <= 20; i++) if (at(i * 0.07)[1] < at(best)[1]) best = i * 0.07;
  const back = at(best + 0.5)[0] < at(best - 0.5)[0] ? best + 0.55 : best - 0.55;
  return [at(best), at(back)];
}

const R = plateRig({
  M: PL, k: K, wide: WIDE, chest: 1.06, armW: 1.02, rim: 4, pauldron: 1.05, farPauldron: 0.9, neck: 0.3,
  helm: { ...HELM, pal: { k: VOID, Y: LU[3], y: LU[2], q: LU[1], ...BPAL, u: KP[1], v: KP[2], w: KP[3] } },
  stand: { hip: [0, 32], lean: 5, curl: 3, anT: [12, 39], w: 0, both: 4, hf: 'fist', fn: [6, 0, 0], ff: [-6, 0, 0], ht: 4 },
  wlen: CR,
  springs: { wd: ['hip', 0.09, 0.16, 0.6, 0.3] },
  weapon: (L, h, u, p, R0, ctx) => anchor(L, h, u, p, ctx),
  // the cuirass, painted whole: the gorget in the helm's shadow over an ink seam; the breastplate with its keel and the
  // upper front plane lit, its shadowed side gone to verdigris from below; an ink seam over the plackart and its rolled
  // edge; the sword belt rotted away and a rope of weed knotted round the waist in its place; three fauld lames under
  // it, each rolled and seamed, slimed
  torso: ({ u, v, df, db, bl }) => {
    if (u > bl - 0.8 && u < bl + 0.9) return KP[db < 1 ? 1 : v > 1 && v < 2.6 ? 4 : u > bl + 0.2 ? 3 : 2];
    if (u > 16.3) return u < 16.9 ? PL[0] : df < 1.2 ? PL[4] : db < 1 ? PL[1] : PL[2];
    if (u < 5.2) {
      const lu = (5.2 - u) % 1.7; if (lu > 1.22) return PL[0];
      if (db < 1) return PL[1];
      if (lu < 0.5) return df < 3.2 ? SL[2] : SL[1];
      return df < 1 ? SL[1] : db < 2.4 ? PL[2] : SL[0];
    }
    const pk = 7.2 + Math.max(0, v) * 0.32;
    if (u < pk) {
      if (u > pk - 0.8) return df < 2.5 ? PL[5] : db < 1.2 ? PL[2] : PL[4];
      if (db < 1) return PL[1];
      return u < 6 || db < 2.2 ? PL[2] : df < 1 ? PL[4] : PL[3];
    }
    if (u < pk + 0.8) return PL[0];
    const ridge = 1.2 + (u - 8) * 0.1;
    if (Math.abs(v - ridge) < 0.5 && u > 9.5 && u < 15.6) return PL[5];
    if (v > ridge) { if (df < 1) return PL[4]; if (df < 2.4 && u > 10.5 && u < 15.4) return PL[u > 12.2 && u < 13.8 && df > 1 ? 6 : 5]; return PL[3]; }
    if (db < 1) return PL[1];
    return u < 11 + 1.6 * Math.sin(v * 1.9 + 0.4) || db < 2 ? PL[2] : PL[3];
  },
  // the slime to the knee; a skirt of weed hanging over the thighs from under the faulds, swinging a beat behind him
  skirt: (L, { F, T, g, p }) => {
    if (p.gone) return;
    slimeLegs(F, T, g);
    const sw = clamp(p.wd || 0, -6, 6);
    [[-4.2, 11, 2.6], [-1.6, 13, 2.4], [1.2, 9, 2.4], [3.6, 12, 2.2]].forEach(([v, l, w], i) => {
      const e = strand(L, T(g.at(1.2, v * WIDE)), l, sw * (0.7 + i * 0.15), w); if (i === 1 || i === 3) drip(L, e, p.drip !== undefined ? (p.drip + i) % 4 - 1 : -1);
    });
  },
  // weed from the nape of the helm, hanging down his back
  crest: (L, { head, p }) => {
    if (!head || !head.H.mt || p.gone) return;
    const sw = clamp(p.wd || 0, -6, 6), q = [head.x + head.H.mt[0], head.y + head.H.mt[1]];
    strand(L, q, 14, sw - 3, 2.6, { far: 0 }); strand(L, add(q, [2, 1]), 10, sw - 2, 2.2);
  },
  // the near pauldron crusted: a cluster grown on the top of its dome, the biggest highest (drawn over the arm)
  front: (L, { T, g, p }) => {
    if (p.gone || p.noCrust) return;
    const [top, back] = domeTop(T, g, g.armN);
    cone(L, back, 'small'); cone(L, top, 'big');
  },
  glow: (L, { F, T, g, p, head }) => {
    if (p.sweep) drawSweep(L, p.sweep, T, F.img, F.oy);
    if (p.pool) pool(L, F, F.ox + p.pool[0], F.ox + p.pool[1]);
    if (p.pour !== undefined && head) pour(L, F, T, g, head, p.pour);
    if (p.spray) for (const [x, h] of p.spray) { const q = T([x, -h]); L.px(Math.round(q[0]), Math.round(q[1]), WA[4]); L.px(Math.round(q[0]), Math.round(q[1]) + 1, WA[3]); }
    if (p.remains !== undefined) remains(L, F, F.ox + 4, p.remains);
  },
});
const SIGHT = 8;
const sightOf = (head) => { const row = head.H.g[SIGHT] || ''; return [head.x + row.replace(/[.]+$/, '').length, head.y + SIGHT]; };
const { P } = R;
for (const [s, m] of Object.entries(EYE)) for (const key of ['level', 'nod', 'back']) R.HELMS[key + s] = { ...R.HELMS[key], g: swapRows(R.HELMS[key].g, m) };
const helmKey = (p) => { const d = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
const withEye = (A) => { for (const an of Object.values(A)) for (const fr of an.frames) if (fr.p.eyeS !== undefined && !fr.p.helm) fr.p.helm = helmKey(fr.p) + fr.p.eyeS; return A; };
const sinkBy = (p, d) => ({ ...p, hip: [p.hip[0], p.hip[1] - d], fn: [p.fn[0], (p.fn[1] || 0) - d, p.fn[2] || 0], ff: [p.ff[0], (p.ff[1] || 0) - d, p.ff[2] || 0], ...(p.anT ? { anT: [p.anT[0], p.anT[1] - d] } : {}) });

function anims() {
  const S0 = R.cfg.stand, H = S0.hip[1];
  // idle: he stands under the anchor's weight, breathing out through the breaths; the eye dims and comes back
  const idle = { loop: true, frames: [
    f(16, P({ drip: 0, wd: 0 })),
    f(16, P({ hip: [0, H - 1], anT: [12, 38], ht: 5, drip: 1, wd: 1.5 })),
    f(16, P({ hip: [0, H - 1], anT: [12, 38], ht: 6, eyeS: 1, drip: 2, wd: 2.5 })),
    f(16, P({ ht: 4, drip: 3, wd: 1 })),
  ] };
  // walk: slow, flat-footed, the anchor hanging from his fists before him; each foot planted five frames of eight, carried
  // back exactly as far as the clip moves him (0.281 px a tick, 8 ticks a frame), then swung through low
  const ADV = 0.281 * 8, X0 = 5.5;
  const foot = (i) => {
    const j = ((i % 8) + 8) % 8;
    if (j < 5) return [+(X0 - ADV * j).toFixed(2), j === 4 ? 1.5 : 0, j === 4 ? 16 : 0];
    const t = (j - 4) / 4;
    return [+(lerp(X0 - ADV * 4, X0, t) + ADV * 0).toFixed(2), [3, 4.5, 2][j - 5], [18, 4, -10][j - 5]];
  };
  const bob = [-1, 0, 0, 0, -1, 0, 0, 0], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const move = { loop: true, meta: { speed: 0.281 }, frames: Array.from({ length: 8 }, (_, i) => f(8, P({
    hip: [0, H + bob[i]], lean: 7 + roll[i], curl: 3, tw: roll[i], fn: foot(i), ff: foot(i + 4),
    anT: [12 + Math.round(roll[i]), 39 + bob[(i + 7) % 8]], ht: i % 4 === 0 ? 6 : 4, drip: i % 4,
  }), { adv: ADV })) };
  // the blow: he hauls the anchor back across him by its shank, heaves it over his head and holds it there, crown to the sky, his fists
  // behind the helm so the eye stays clear and his front foot lifted (the tell); it comes over the top and down crown-first
  // on the stone before him, his foot stamping down with it, and stays down; he wrenches it up, lifting the front foot,
  // and sets the foot back where it stands, the hind foot stepping up last
  const a0 = P({ hip: [-1, H - 2], lean: 4, curl: 2, tw: -0.3, anT: [8, 46], w: 285, wBack: 1, fn: [6, 0, 0], ff: [-6, 0, 0], ht: 2 });
  const a1 = P({ hip: [-2, H - 1], lean: -2, curl: -4, anT: [-18, 57], w: 180, wBack: 1, fn: [6, 0, 0], ff: [-6, 0, 0], ht: -2, eyeS: 'f' });
  const a2 = P({ hip: [-3, H], lean: -7, curl: -7, tw: -0.4, anT: [-20, 56], w: 198, wBack: 1, fn: [8, 2.5, -10], ff: [-6, 0, 0], ht: -5, eyeS: 'f' });
  const a3 = P({ ...a2, lean: -9, curl: -8, anT: [-21, 55.5], w: 206, fn: [8, 3, -12], ht: -6 });
  const a4 = P({ hip: [1, H - 1], lean: 10, curl: 2, tw: 0.4, anT: [1, 62], w: 117, wBack: 1, fn: [12, 1.5, -6], ff: [-6, 0, 8], ht: 0 });
  const a5 = P({ hip: [6, H - 7], lean: 40, curl: 10, tw: 0.6, anT: [28, 26.4], w: 0, aw: 2, fn: [15, 0, 0], ff: [-8, 1.5, 18], ht: 8 });
  const a6 = P({ ...a5, hip: [6, H - 8], lean: 42, curl: 12, ht: 10 });
  const a7 = P({ hip: [3, H - 4], lean: 24, curl: 8, tw: 0.3, anT: [20, 34], w: 0, fn: [12, 3, -10], ff: [-8, 0, 0], ht: 6 });
  const a8 = P({ hip: [1, H - 1], lean: 10, curl: 4, anT: [14, 38], w: 0, fn: [6, 0, 0], ff: [-8, 0, 0], ht: 4 });
  const a9 = P({ hip: [0, H], lean: 6, anT: [12, 39], ff: [-7, 2, -8], ht: 4 });
  const attack = { loop: false, meta: { hit: [5, 6], box: [6, -50, 44, 50], at: [[28, -2], [25, 1]] }, frames: [
    f(8, a0), f(10, a1), f(8, a2), f(4, a3),
    f(3, { ...a4, sweep: sweepOf(a3, a4) }),
    f(3, { ...a5, sweep: sweepOf(a4, a5), spray: [[20, 7], [36, 9], [39, 4]] }),
    f(14, a6), f(10, a7), f(10, a8), f(6, a9),
  ] };
  // hurt: the blow jars him (a flinch, the helm snapped up, water thrown off his plate); he settles
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-2, H], lean: -4, curl: -3, anT: [10, 41], ht: -10, eyeS: 'f', spray: [[-6, 40], [-9, 34], [-4, 48]] })),
    f(6, P({ hip: [-1, H], lean: 2, anT: [11, 39], ht: 0 })),
  ] };
  // death: the blow rocks him; the sea runs out of him in sheets, over the lip of the sight, out of the gorget and the
  // near elbow, straight down his plate into the pool, and the eye fails; the anchor pulls him down into the pool, the
  // knees buckling, and he goes under; the barnacles and the weed float where he was
  const d0 = P({ hip: [-2, H], lean: -8, curl: -6, anT: [13, 42], ht: -14, eyeS: 'f', spray: [[-5, 42], [-8, 36], [-3, 50]] });
  const d1 = P({ hip: [0, H - 2], lean: 14, curl: 6, anT: [16, 27], ht: 10, fn: [8, 0, 0], eyeS: 1, pour: 0, pool: [-6, 24] });
  const d2 = sinkBy(P({ hip: [0, H - 3], lean: 16, curl: 8, anT: [16, 28], ht: 12, fn: [8, 0, 0], ff: [-7, 0, 0], eyeS: 2, pour: 0.3, pool: [-16, 32] }), 10);
  const d3 = sinkBy(P({ hip: [0, H - 3], lean: 18, curl: 8, anT: [15, 30], ht: 14, fn: [8, 0, 0], ff: [-7, 0, 0], eyeS: 2, pour: 0.6, pool: [-20, 34] }), 24);
  const d4 = sinkBy(P({ hip: [0, H - 3], lean: 14, curl: 6, anT: [14, 32], ht: 18, fn: [8, 0, 0], ff: [-7, 0, 0], eyeS: 'x', pool: [-22, 34] }), 40);
  const gone = P({ gone: 1, noCrust: 1, wn: null, hip: [0, -70], fn: [6, -70, 0], ff: [-6, -70, 0], anT: [9, -66], pool: [-22, 34] });
  const death = { loop: false, frames: [
    f(5, d0), f(8, d1), f(8, d2), f(4, d3), f(5, d4),
    f(36, { ...gone, remains: 1 }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...gone, remains: 1 }, { o: { dissolve: d } })),
  ] };
  return withEye({ idle, move, attack, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 0.5 }) });
}
export const kind = () => R.kindOf(anims);
export const rig = R;
