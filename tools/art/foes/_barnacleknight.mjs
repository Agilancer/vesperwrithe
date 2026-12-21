// The Barnacle Knight (kind `barnacleknight`, atlas foe_deep) on the plate rig (tools/art/foes/_plate.mjs), in the
// armiger's harness (tools/art/foes/_armiger.mjs): a quarter taller than his clips were keyed, a crusted bucket of a
// helm sunk between lamed spaulders, a deep breast over a narrow waist. A knight who went down with the sluice gates of
// the aqueduct and came up crusted: cold iron still on every plane the light finds, verdigris gone black-green in its
// seams and hollows and along every rim, slime to the knee where the water stood, barnacles grown in grey cones with
// dark mouths on his upper edges (the crown of the helm, the spaulder, the breast, the anchor), a rope of weed for a
// belt, and weed hanging off him in wet strands that drip: off the nape, down his back and from the belt, each hung by
// simulation (tools/art/foes/_drape.mjs) so it lags him, swings past and settles. A pale fish's eye glows in the sight.
// He carries the anchor of the cistern barge hanging from his fists, hauls it back, heaves it over his head and brings
// it down crown-first on the stone before him (the runtime shakes the floor there). He dies the way he came: the sea
// runs out of him in sheets, the anchor drags him down into the pool it spills and he sinks under it, and only
// barnacles and weed are left floating. Clip timing is the old clips' to the tick, in the deep family's form (`meta`;
// see bakePlatedAs); the box, the pace and the points in `meta` grow with him (grown(), below).
import { armiger } from './_armiger.mjs';
import { helmOf, CHAINS } from './_drape.mjs';
import { plateRig, f, add, sub, len, perp, unit, lerp, clamp, dot2, L2, FG, shear, scaleNow } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { bayer, VOID, grid, ribbon } from './_garrison.mjs';
import { FOES_ELEMENTS as E, ZOMBIE, PHOBOS, FOES_DEAD, ARMS, ENV, HERO } from '../palette.mjs';

// the plate: black-green in the seams (0), verdigris in the hollows and on the side in shadow (1 2), cold iron on every
// plane the light finds (3 the body, 4 lit, 5 the glint, 6 wet)
const MO = FG.moss, ZI = ZOMBIE.helm;
const PL = [MO[0], MO[1], MO[2], ZI[2], ZI[3], ZI[4], ZI[5]];
// below the tide line the iron is slimed over: each iron tone for the slime's own
const SL = [MO[3], PHOBOS.grave[5], FOES_DEAD.stoneG[4]];
const SLIME = new Map([[ZI[2], SL[0]], [ZI[3], SL[1]], [ZI[4], SL[2]], [ZI[5], SL[2]]]);
const KP = E.kelp, WA = E.water, LU = E.lure, IR = ENV.iron, RU = HERO.rust, VG = ENV.verdigris, VH = HERO.verdigris, LEA = PHOBOS.leather;
const K = 1.04, Z = 1.25, CHEST = 1.08, ZK = K * Z;
// every rim of him gone to verdigris (the armiger's trim); the shell and the weed on his helm (its cloth letters: a-d
// barnacle, dark to lit, e f weed)
const BA = ARMS.ray;
const TRIM = [VG[0], VG[0], VG[1], VG[2], VG[2], VH[1], VH[2]];
const CRUST = [BA[1], BA[2], BA[3], BA[4], KP[2], KP[4]];

// ---- barnacles: grey cones of shell standing on his upper edges, a dark mouth at the top, lit on the side the light
// falls on. `at` is the middle of the base, one row under it: the cone stands on the surface pixel it is put on
const CPAL = { k: VOID, a: BA[1], b: BA[2], c: BA[3], d: BA[4] };
const CONES = {
  big: { g: ['..akc..', '.aabcd.', '.aabbcd', 'aaabbcc'], at: [3, 4] },
  mid: { g: ['.akc.', '.abcd', 'aabbc'], at: [2, 3] },
  small: { g: ['akc', 'abc'], at: [1, 2] },
  tiny: { g: ['kc', 'bc'], at: [1, 2] },
};
const CONE_IM = Object.fromEntries(Object.entries(CONES).map(([k, c]) => [k, { im: grid(c.g, CPAL), at: c.at, w: c.g[0].length }]));
const cone = (L, q, key) => { const c = CONE_IM[key]; L.blit(c.im, Math.round(q[0] - c.at[0]), Math.round(q[1] - c.at[1])); };
// a cone stood on the top of whatever of the layer lies in the column at q (nothing, if the layer is not there)
function perch(L, q, key, reach = 9) {
  const X = Math.round(q[0]); let Y = Math.round(q[1]), d = 0;
  while (!L.a(X, Y) && d < 5) { Y++; d++; } if (!L.a(X, Y)) return;
  for (d = 0; d < reach && L.a(X, Y - 1); d++) Y--;
  cone(L, [X, Y], key);
}

// ---- the great helm, a bucket of plate pixelled by hand: 0-6 the plate (its back gone to verdigris), the crown lit, an
// ink seam under its rim, the brow band riding over the sight and standing out a pixel at the front (a hard corner,
// lit on top and dark under), the sight two rows deep on the front third with the fish's eye in it (q y Y its glow,
// its round, its lit point: the armiger is given the sight dark, the eye is laid in afterwards, eye() in the glow),
// a lit lip under it, the face plate with two louvred breaths cut in it, an ink seam over the rolled lower rim, the nape guard
// flared behind. Barnacles crust the crown (a-d, k their mouths)
const HELM_PLATE = [
  '...................',
  '...................',
  '...................',
  '...................',
  '...................',
  '.....3445555666....',
  '...12334455556666..',
  '..1223344555566665.',
  '..0000000000000001.',
  '.1223333ghhhhhiijjj',
  '.1223333344kkqYyk5.',
  '.1223333344kkkyqk5.',
  '.1223333ghhhhhiijj.',
  '.1223333344444hi56.',
  '.122223334kk44hi55.',
  '.1222223344444hi55.',
  '.122233334kk44hi55.',
  '.1223333344444hi45.',
  '.0000000000000001..',
  '12233334444455555..',
  '1122222233333444...',
  '.1112222223333.....',
];
// a cone's grid laid on the helm's: its base on the row above `row`, centred on `col`
const stampCone = (rows, key, col, row) => {
  const c = CONES[key], g = rows.map((r) => [...r]);
  c.g.forEach((line, i) => [...line].forEach((ch, j) => { if (ch !== '.') g[row - c.at[1] + i][col - c.at[0] + j] = ch; }));
  return g.map((r) => r.join(''));
};
const HELM_ROWS = stampCone(stampCone(stampCone(HELM_PLATE, 'mid', 12, 5), 'big', 7, 5), 'small', 3, 7);
const SIGHT = 10;
const HELM = { at: [8, 21], mt: [1, 19], g: HELM_ROWS.map((r) => r.replace(/[qyY]/g, 'k')) };
const MARK = { ...HELM, g: HELM_ROWS }, SEEN = { level: MARK, nod: shear(MARK, 0.2), back: shear(MARK, -0.2) };
const HPAL = { k: VOID, ...Object.fromEntries(PL.map((c, i) => [String(i), c])), g: TRIM[1], h: TRIM[2], i: TRIM[4], j: TRIM[5], ...Object.fromEntries([...'abcdef'].map((ch, i) => [ch, CRUST[i]])) };
// where the helm is in a frame, as the armiger sets it (its grid's corner, the grid as it is nodded, the nape)
function helmPlace(g, p, Rg, T) {
  const hd = (p.ht || 0) + 0.4 * ((p.lean || 0) + (p.curl || 0)), H = SEEN[hd > 9 ? 'nod' : hd < -9 ? 'back' : 'level'];
  const hm = helmOf(g, Rg, DSN, p, HELM), o = T([hm.x, hm.y]), x = o[0] + HELM.at[0] - H.at[0];
  return { H, x, y: o[1], nape: T([hm.mt[0] + H.mt[0] - HELM.mt[0], hm.mt[1]]) };
}

// ---- weed. A wet strand hanging from q under its own weight, bent by sway (what hangs off the anchor and the
// spaulder); its tip drips. zs is the scale it is drawn at
// (lv: 0 what hangs behind him in his shade, 1 the mantle, 2 what hangs in front in the light)
const weedTone = (lv, wav = 0) => (s, u, x, y, nx, ny, l, w) => {
  const k = s * Math.sign(nx * L2[0] + ny * L2[1] || 1), b = 2 + (lv === true ? 0 : lv === false || lv === undefined ? 2 : lv);
  if (w > 3 && Math.abs(s + 0.1) < 0.17 && u > 1.5 && u < l - 3) return KP[b - 1];             // a blade of kelp: its midrib
  if (k > 0.5) return KP[b + 1];
  if (k < -0.45) return KP[b - 1];
  return KP[u > l * 0.72 ? b - 1 : b];
};
function hang(L, q, l, sw, w, zs, o = {}) {
  const n = Math.max(2, Math.round(l / (3 * zs))), pts = [], tone = weedTone(o.far ? 1 : 2);
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([q[0] + sw * t * t * l * 0.12 + (o.lean || 0) * t * l, q[1] + t * l * (1 - Math.abs(sw) * 0.015 * t)]); }
  ribbon(L, pts, pts.map((_, i) => lerp(w, 1, i / n) * zs), (s, u, x, y, nx, ny) => tone(s, u, x, y, nx, ny, l, w), { flat: true });
  return pts[n];
}
const drip = (L, q, ph) => { if (ph < 0) return; const x = Math.round(q[0]), y = Math.round(q[1]) + 1 + ph; L.px(x, y, WA[4]); L.px(x, y + 1, WA[4]); L.px(x, y + 2, WA[3]); };
// Weed hung on a chain the simulation left in the pose (P2: its points in frame space): each strand [off, spread,
// frac, w, wav] rides the chain off to one side of it (off, widening by spread toward its tip), runs frac of its
// length, w wide at its root (over 3 it is a blade of kelp with a midrib), and wavers by wav. Returns the tips
function weeds(L, P2, strands, z, lv, F) {
  const n = P2.length, cum = [0]; for (let i = 1; i < n; i++) cum.push(cum[i - 1] + len(sub(P2[i], P2[i - 1]))); const tot = cum[n - 1] || 1;
  // (what has come down onto the floor, or onto the pool he sinks in, is not drawn: the strand ends where it goes in)
  let cap = Infinity; if (F) for (let i = 1; i < n; i++) if (P2[i][1] >= F.oy - 1.5) { cap = Math.max(2, cum[i] - 1); break; }
  const at = (d) => { let i = 1; while (i < n - 1 && cum[i] < d) i++; const a = P2[i - 1], b = P2[i], l = cum[i] - cum[i - 1] || 1, t = (d - cum[i - 1]) / l, uu = unit(a, b); return [[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [-uu[1], uu[0]]]; };
  return strands.map(([off, spread, fr, w, wav, lv2]) => {
    const m = 9, pts = [], l = Math.min(fr * tot, cap), tone = weedTone(lv2 ?? lv, wav);
    for (let i = 0; i < m; i++) { const t = i / (m - 1), [q, nn] = at(l * t), lat = (off + spread * t) * z + Math.sin(t * 3.4 + wav) * 0.9 * z * t; pts.push([q[0] + nn[0] * lat, q[1] + nn[1] * lat]); }
    // (a blade's edges wave: its width swells and draws in along it)
    const draw = (L1) => ribbon(L1, pts, pts.map((_, i) => lerp(w, 1.2, (i / (m - 1)) ** 1.6) * (w > 3 ? 1 + 0.2 * Math.sin(i * 1.9 + wav * 2) : 1) * z), (s, u, x, y, nx, ny) => tone(s, u, x, y, nx, ny, l, w), { flat: true });
    if (F) F.part(draw, { sep: KP[0] }); else draw(L);                                        // (each on its own layer: a dark line where one lies over another)
    return pts[m - 1];
  });
}

// ---- the anchor, measured along its shank from the near fist (a, toward the crown) and across it (b): the ring above
// the fists, a stock under it, the shank down to the crown, and the arms curving up from the crown to their palms and
// bills. Black iron gone to rust, barnacles on the arms, weed off one bill. Lit from the silhouette in: the edge toward
// the light, a band in, the body, the edge away in shadow. Its numbers are a man's of the old size: the rig calls it at
// his scale and every one of them grows (scaleNow())
const RC = -8.2, STK = -3.8, CR = 24, ARM = 15;
const armA = (s) => CR + 1 - 11.4 * s ** 1.6;                       // the arm's middle, climbing toward the ring
const palm = (s) => (s < 0.5 ? 0 : s < 0.84 ? ((s - 0.5) / 0.34) * 3.5 : 3.5 * clamp((1.12 - s) / 0.28));
function anchorClass(a, b) {
  const ab = Math.abs(b);
  const rr = Math.hypot(a - RC, b); if (rr < 4) return rr < 1.9 ? 0 : 'ring';
  if (a > RC + 3 && a < CR && ab < lerp(2, 2.6, clamp(a / CR))) return 'shank';
  if (Math.abs(a - STK) < 1.2 && ab < 5.6) return 'stock';
  if (Math.abs(a - STK) < 1.9 && ab >= 5.6 && ab < 7.4) return 'stock';
  if (((a - CR) / 2.6) ** 2 + (b / 4.4) ** 2 < 1) return 'crown';
  const s = ab / ARM; if (s < 0.1 || s > 1.14) return 0;
  const c = armA(s), th = s > 1 ? (1.7 * (1.14 - s)) / 0.14 : lerp(2.3, 1.7, s);
  if (a > c - th - palm(s) && a < c + th) return 'arm';
  return 0;
}
function anchor(L, h, u, p, ctx) {
  const zk = scaleNow(), n = perp(u), ext = 36 * zk, cells = new Map(), key = (x, y) => x + ',' + y;
  const x0 = Math.floor(h[0] - ext), x1 = Math.ceil(h[0] + ext), y0 = Math.floor(h[1] - ext), y1 = Math.ceil(h[1] + ext);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = x + 0.5 - h[0], dy = y + 0.5 - h[1], a = (dx * u[0] + dy * u[1]) / zk, b = (dx * n[0] + dy * n[1]) / zk, c = anchorClass(a, b);
    if (c) cells.set(key(x, y), { c, a, b });
  }
  const has = (x, y) => cells.has(key(x, y));
  for (const [k0, { c, a, b }] of cells) {
    const [x, y] = k0.split(',').map(Number);
    const toL = [!has(x + 1, y), !has(x, y - 1), !has(x + 1, y - 1)].filter(Boolean).length;
    const awy = [!has(x - 1, y), !has(x, y + 1), !has(x - 1, y + 1)].filter(Boolean).length;
    let t = toL >= 2 ? 4 : awy >= 2 ? 2 : toL ? 4 : 3;
    if (t === 4 && !has(x + 1, y - 1) && !has(x + 1, y) && !has(x, y - 1) && (c === 'crown' || c === 'ring' || c === 'stock')) t = 5;
    if (t === 3 && (has(x + 2, y - 2) ? 0 : 1) && has(x + 1, y - 1) && (c === 'arm' || c === 'crown')) t = 4;   // a second lit band on the heavy parts
    let col = IR[t];
    // rust: on the shank's shadowed side below the fists, on the palms' backs and in the crown's throat, in patches
    const rs = c === 'shank' && t <= 3 && ((a > 6 && a < 11) || (a > 15 && a < 20)) && awy, rc = c === 'crown' && t === 3 && a < CR, rp = c === 'arm' && t === 3 && Math.abs(b) > ARM * 0.62 && a < armA(Math.abs(b) / ARM) - 1;
    if (rs || rc || rp) col = RU[t <= 2 ? 0 : 1];
    L.px(x, y, col);
  }
  // barnacles crusting the crown and the arms near it: grey cones standing on whatever edge of the iron faces up
  if (!p.clean) {
    const at = [[CR + 1.4, 0, 'mid'], [armA(0.4), -ARM * 0.4, 'small'], [armA(0.62), ARM * 0.62, 'small'], [armA(0.86), -ARM * 0.86, 'tiny']];
    for (const [ca, cb, kk] of at) {
      const q = add(add(h, u, ca), n, cb), X = Math.round(q[0]); let Y = Math.round(q[1]);
      if (!has(X, Y)) { let d = 1; while (d < 5 && !has(X, Y + d)) d++; Y += d; }
      while (has(X, Y - 1)) Y--;
      if (has(X, Y)) cone(L, [X, Y], kk);
    }
  }
  // weed off the bill that is further forward, hanging under its own weight, dripping
  if (!p.clean && !p.lying) {
    const tips = [-1, 1].map((sd) => add(add(h, u, armA(1.05) - 1.2), n, sd * ARM * 1.05)), tip = tips[0][0] > tips[1][0] ? tips[0] : tips[1];
    const l = Math.min(10 * zk, ctx.F.oy - 3 - tip[1]);
    if (l > 3 * zk) { const sw = clamp(p.aw ?? p.wd ?? 0, -4, 4), e = hang(L, tip, l, sw, 2.4, zk); if (l > 6 * zk) hang(L, add(tip, [-1, 0]), l * 0.6, sw * 1.3, 2, zk, { far: 1 }); if (l === 10 * zk) drip(L, e, p.drip ?? -1); }
  }
}
// where the crown of the anchor is in a pose (world space, y down): its foot, the point that strikes
const crownOf = (p) => { const g = R.solve(p); return add(g.armN.hand, g.wu, (CR + 2.6) * R.Z); };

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
    const k = (r - sw.r0) / (ro - sw.r0), e = (ro - r) / Z;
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
// where it runs from: over the lip of the sight (three pixels wide while it gushes), out of the gorget, from the gaps
// of the near elbow; t is how far gone the gush is
function pour(L, F, T, g, p, Rg, t) {
  const hp = helmPlace(g, p, Rg, T), row = (hp.H.g[SIGHT] || '').replace(/[.0-9]+$/, '');
  sheet(L, F, [hp.x + row.length - 4, hp.y + SIGHT + 2], t < 0.5 ? 3 : 2);
  if (t < 0.5) sheet(L, F, add(T(add(g.neck, g.f2, 1.6 * ZK)), [0, 1]), 2, 3);
  if (t > 0.2) sheet(L, F, add(T(g.armN.el), [0, 2]), 2, 4);
}
// what is left on the pool when he has gone under: the crust off his crown, a mat of weed either side, bubbles coming up
function remains(L, F, x, t) {
  const y = F.oy - 3;
  for (const [dx, n] of [[-16, 11], [7, 12]]) for (let i = 0; i < n; i++) { L.px(x + dx + i, y, KP[i === 0 || i === n - 1 ? 2 : i % 3 === 1 ? 5 : 4]); if (i > 0 && i < n - 1) L.px(x + dx + i, y + 1, KP[2]); if (i > 1 && i < n - 3 && i % 3 !== 0) L.px(x + dx + i, y - 1, KP[3]); }
  cone(L, [x - 2, y], 'big'); cone(L, [x + 3, y], 'small'); cone(L, [x + 9, y], 'mid');
  for (const [dx, h] of t > 0.5 ? [[-3, 11], [4, 19]] : [[1, 9]]) { const bx = x + dx, by = y - h; L.px(bx, by - 1, WA[3]); L.px(bx + 1, by - 1, WA[4]); L.px(bx - 1, by, WA[3]); L.px(bx + 2, by, WA[3]); L.px(bx, by + 1, WA[2]); L.px(bx + 1, by + 1, WA[3]); }
}
// the fish's eye in the sight, at the state the frame names (eyeS: steady when unset, f flared, 1 dimming, 2 all but
// out, x out), laid only where the dark of the sight still shows; drawn after the outline, so it has none
const EYE_LV = { q: 1, y: 2, Y: 3 }, EYE_SH = { f: 1, 1: -1, 2: -2, x: -9 };
function eye(L, F, T, g, p, Rg) {
  const hp = helmPlace(g, p, Rg, T), sh = EYE_SH[p.eyeS] ?? 0;
  hp.H.g.forEach((row, r) => [...row].forEach((ch, c) => { const lv = EYE_LV[ch]; if (!lv || lv + sh < 1 || F.img.get(hp.x + c, hp.y + r) !== VOID) return; L.px(hp.x + c, hp.y + r, LU[Math.min(3, lv + sh)]); }));
}

// the slime the water left below the knee: every iron pixel of a shin and its sabaton (whatever the far leg's shade)
// taken to the slime's tone, up to a tide line a little under the knee cop, ragged in whole pixels
const TIDE = [0, 0.11, 0.04, 0.16, 0.07];
function slime(L, T, lg, z) {
  const K0 = T(lg.knee), A0 = T(lg.ankle), l = len(sub(A0, K0)), u = unit(K0, A0), n = perp(u);
  for (let y = Math.floor(Math.min(K0[1], A0[1]) - 3 * z); y <= Math.ceil(Math.max(K0[1], A0[1]) + 7 * z); y++) for (let x = Math.floor(Math.min(K0[0], A0[0]) - 10 * z); x <= Math.ceil(Math.max(K0[0], A0[0]) + 14 * z); x++) {
    const to = SLIME.get(L.get(x, y) >>> 0); if (to === undefined) continue;
    const dx = x + 0.5 - K0[0], dy = y + 0.5 - K0[1], a = dx * u[0] + dy * u[1], b = dx * n[0] + dy * n[1];
    const foot = y + 0.5 > A0[1] - 1.5 * z && x + 0.5 > A0[0] - 5 * z && x + 0.5 < A0[0] + 13 * z;
    if (foot || (Math.abs(b) < 7 * z && a / l > 0.36 + TIDE[((Math.floor(b + 20) % 5) + 5) % 5])) L.px(x, y, to);
  }
}

// ---- the breast: verdigris has crept up the lit plane from the waist in tongues and runs down from the collar in a
// streak (the armiger's own space: u up the spine 6.3 .. 18, v forward); the barnacles on it are stood on afterwards
function breast({ u, v, df, db, keel, M }) {
  const pk = 8.6 + Math.max(0, v) * 0.34;
  if (u < pk + 0.6 || u > 15.8 || df < 1 || db < 1) return undefined;
  if (v > keel + 0.5 && u < 10.1 + 1.3 * Math.sin(v * 2.3 + 0.6)) return M[df < 2.2 ? 3 : 2];
  if (Math.abs(v - (keel + 1.5 + (15.6 - u) * 0.1)) < 0.42 && u > 12.6) return M[2];
  if (v < keel - 0.4 && v > keel - 2.4 && u < 11.4 + 1.5 * Math.sin(v * 1.9 + 0.4)) return M[1];
  return undefined;
}

// ---- the design the armiger dresses him in (its header lists the fields). The chains are simulated for him; he
// paints what hangs on them himself (weed, not cloth)
const PS = 1.18;
const DSN = {
  id: 'barnacleknight', Z, M: PL, trim: TRIM, cloth: CRUST, chest: CHEST, hf: 3, pauld: { k: 'lames', s: PS }, helmGrid: HELM, breast,
  plume: { ramp: KP, n: 6, seg: 2.8, w: [2, 2, 2, 1], rake: 2.7, soft: true },
  cape: { ramp: KP, len: 37, w: 14, n: 8 }, tabard: { ramp: KP, len: 13, w: 9, n: 5 }, tail: { ramp: KP, len: 16, w: 10, n: 5 },
};
const DRESS = armiger(DSN);
const ROPE = new Map([[LEA[1], KP[1]], [LEA[2], KP[2]], [LEA[3], KP[3]], [LEA[4], KP[4]]]);
// his own touches on the armiger's skin: the weed on its chains, the slime, the rope of weed for a belt, the crust on
// the breast and the spaulders
const skin = (F, g, p, T, ctx) => {
  const Rg = ctx.R, z = Rg.k, s = DRESS.skin(F, g, { ...p, sim: {} }, T, ctx), sim = p.sim || {}, gone = p.gone, low = -g.hip[1] < 19 * z, sunk = -g.neck[1] < 26 * z;   // (sunk to the breast in the pool: the weed on his back has floated off)
  const chain = (c) => { if (!sim[c]) return null; const A = c === 'plume' ? null : CHAINS[c].anchor(g, Rg); return A ? sim[c].map((o) => T([A[0] + o[0], A[1] + o[1]])) : null; };
  const part = (fn) => F.part(fn, { sep: KP[0] }), dr = (i) => (p.drip !== undefined ? ((p.drip + i) % 4) - 1 : -1), sw = clamp(p.wd || 0, -6, 6);
  const bat = (U, V) => T(g.at((U * 17 * K) / 18, V * K * CHEST));
  return { ...s,
    // behind him: a mantle of kelp from the back of the collar, and the weed off the back of the belt
    back: () => {
      if (gone || Math.abs(p.lean || 0) > 60) return;
      const tl = !low && chain('tail'), cp = !sunk && chain('cape');
      if (tl) weeds(null, tl, [[1.2, 1, 0.9, 4.4, 0.5], [-1, -0.4, 0.66, 3.4, 2.1]], z, 0, F);
      if (cp) { const tips = weeds(null, cp, [[2.8, 2.6, 0.84, 5.2, 0.3, 0], [0.4, 0.6, 1, 6, 1.7], [-1.8, -1.2, 0.6, 4.4, 4.0]], z, 1, F); part((L) => drip(L, tips[1], dr(1))); }
    },
    leg: (L, lg, far) => { s.leg(L, lg, far); if (!gone) slime(L, T, lg, z); },
    chest: (L) => {
      s.chest(L); if (gone) return;
      const c0 = T(g.hip), e = 12 * z;
      for (let y = Math.floor(c0[1] - e); y <= c0[1] + e; y++) for (let x = Math.floor(c0[0] - e); x <= c0[0] + e; x++) { const to = ROPE.get(L.get(x, y) >>> 0); if (to !== undefined) L.px(x, y, ((x + 2 * y) & 3) < 2 && to !== KP[1] ? KP[Math.min(5, KP.indexOf(to) + 1)] : to); }
      perch(L, bat(12.2, 5.4), 'small', 2); perch(L, bat(15.2, -3.4), 'small', 3);
    },
    // over the thighs: the weed off the front of the belt
    skirt: () => { const tb = !gone && !low && chain('tabard'); if (tb) { const tips = weeds(null, tb, [[3, 1.2, 0.78, 3.8, 0.4, 1], [-1.6, -0.6, 1, 2.6, 2.2, 2]], z, 2, F); part((L) => { drip(L, tips[1], dr(0)); drip(L, tips[0], dr(2)); }); } },
    // the weed off the nape, then the helm
    head: (L, q) => {
      if (!gone && !sunk && sim.plume && !p.helmOff) { const hp = helmPlace(g, p, Rg, T), A = [hp.nape[0], hp.nape[1]], P2 = sim.plume.map((o) => [A[0] + o[0], A[1] + o[1]]); weeds(L, P2, [[0.6, 1.2, 0.7, 2.2, 1.1, 1], [-0.4, -0.8, 1, 3.6, 3.2, 2]], z, 2); }
      return s.head(L, q);
    },
    arm: (L, a, far) => {
      s.arm(L, a, far); if (!a || gone || p.noCrust) return;
      const zz = z * PS * (far ? 0.8 : 1) * (p.pz || 1), sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 1.2, -g.u2[1] * 1.2])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]];
      const c = add(add(sh, ax, -1.4 * zz), n, far ? 0 : -0.6 * zz), at = (aa, b) => add(add(c, ax, aa * zz), n, b * zz);
      if (far) return;
      const e = hang(L, at(5.9, -2.2), 4.6 * z, sw * 1.2, 2.2, z); drip(L, e, dr(3));
      perch(L, at(-1, -4.4), 'small', 3); perch(L, at(-3.2, -1.8), 'mid', 4); perch(L, at(-3.3, 2.4), 'big', 4);
    },
  };
};

const R = plateRig({
  M: PL, k: K, wide: 1.26, neck: 1, helm: { ...HELM, pal: HPAL },
  stand: { hip: [0, 32], lean: 5, curl: 3, anT: [12, 39], w: 0, both: 4, hf: 'fist', fn: [6, 0, 0], ff: [-6, 0, 0], ht: 4 },
  wlen: CR,
  springs: { wd: ['hip', 0.09, 0.16, 0.6, 0.3] },
  weapon: (L, h, u, p, R0, ctx) => anchor(L, h, u, p, ctx),
  glow: (L, { F, T, g, p, R: Rg }) => {
    if (p.sweep) drawSweep(L, p.sweep, T, F.img, F.oy);
    if (p.pool) pool(L, F, F.ox + p.pool[0] * Z, F.ox + p.pool[1] * Z);
    if (!p.gone) eye(L, F, T, g, p, Rg);
    if (p.pour !== undefined) pour(L, F, T, g, p, Rg, p.pour);
    if (p.spray) for (const [x, h] of p.spray) { const q = T([x * Z, -h * Z]), X = Math.round(q[0]), Y = Math.round(q[1]); L.px(X, Y, WA[4]); L.px(X + 1, Y, WA[4]); L.px(X, Y + 1, WA[3]); L.px(X + 1, Y + 1, WA[3]); }
    if (p.remains !== undefined) remains(L, F, F.ox + 5, p.remains);
  },
  ...DRESS, skin,
});
const { P } = R;
// the clips' numbers the game reads, in the deep family's form (`meta`): the blow's box, the pace of the walk and the
// points things leave from were set for the man he was, and grow with him as the garrison's do (growClips, _plate.mjs)
const grown = (A) => { for (const an of Object.values(A)) { const m = an.meta; if (!m) continue; an.meta = { ...m, ...(m.box ? { box: m.box.map((v) => Math.round(v * Z)) } : {}), ...(m.at ? { at: m.at.map((q) => q.map((v) => Math.round(v * Z))) } : {}), ...(m.speed ? { speed: +(m.speed * Z).toFixed(3) } : {}) }; } return A; };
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
  return grown({ idle, move, attack, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 0.5 }) });
}
export const kind = () => R.kindOf(anims);
export const rig = R;
