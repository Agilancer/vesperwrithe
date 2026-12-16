// The Barnacle Knight (kind `barnacleknight`, atlas foe_deep) on the plate rig (tools/art/foes/_plate.mjs). A knight who
// went down with the sluice gates of the aqueduct and came up crusted: plate gone to sea-green verdigris and water-dark
// in its hollows, barnacles grown over the crown of his great helm, his shoulders and his breast in little cones with
// dark mouths, weed hanging off him in wet strands that drip; a pale fish's eye glowing in the sight. He carries the
// anchor of the cistern barge hanging from his fists, heaves it over his head and brings it down crown-first on the
// stone before him (the runtime shakes the floor there). He dies the way he came: water pours out of the sight, the
// anchor drags him down into the pool it spills and he sinks under it, and only barnacles and weed are left floating.
// Clip timing, boxes and points are the old clips' to the tick, in the deep family's form (`meta`; see bakePlatedAs).
import { plateRig, f, add, sub, len, dir, perp, lerp, clamp, ribbon, dot2, L2 } from './_plate.mjs';
import { bayer, VOID, grid } from './_garrison.mjs';
import { FOES_ELEMENTS as E, HERO, ENV } from '../palette.mjs';

// sea-green verdigris, water-dark in the hollows, a pale wet glint
const VG = [E.gill[0], ENV.verdigris[0], ENV.verdigris[1], ENV.verdigris[2], E.gill[4], E.gill[5], E.water[4]];
const BA = E.barn, KP = E.kelp, WA = E.water, LU = E.lure, IR = ENV.iron, RU = HERO.rust;
const K = 1.04, WIDE = 1.26;

// ---- barnacles: little cones of shell, a dark mouth at the top, lit on the side the light falls on. Stamped where they
// grow: m the mouth, b n the shell (lit, shaded), B its lit rim
const BPAL = { m: BA[0], n: BA[1], b: BA[2], B: BA[3], W: BA[4] };
const CONES = {
  big: { g: ['.bmW.', 'nbBBW', 'nnbBB', 'ooo..'], at: [2, 2] },
  small: { g: ['bmW', 'nbB', 'oo.'], at: [1, 1] },
  pair: { g: ['.bmW..', 'nbBWmW', 'nnbbBB', 'ooonn.', '...oo.'], at: [3, 2] },
};
const CONE_IM = Object.fromEntries(Object.entries(CONES).map(([k, c]) => [k, { im: grid(c.g, { ...BPAL, o: VG[1] }), at: c.at }]));
const cone = (L, q, key) => { const c = CONE_IM[key]; L.blit(c.im, Math.round(q[0] - c.at[0]), Math.round(q[1] - c.at[1])); };

// ---- the great helm: 0-6 the plate; k the dark of the sight and the breaths; Y y q the fish's eye (its lit point, its
// round, the glow it throws on the lip of the sight); m n b B W barnacles on the crown and the back; u v w weed hanging
// from the nape, dark against the gorget
const HELM = { at: [8, 15], mt: [2, 13], shear: 0.2, g: (() => {
  // the plate: rows [first, last column], toned across from the back (dark) to the face (lit), lighter on the crown
  const span = { 2: [4, 13], 3: [2, 14], 4: [1, 15], 13: [1, 14], 14: [2, 13], 15: [3, 12] }, lift = { 2: 2, 3: 1, 13: -1, 14: -1, 15: -2 };
  const g = Array.from({ length: 18 }, () => Array(17).fill('.'));
  for (let r = 2; r <= 15; r++) {
    const [L, Rr] = span[r] || [1, 15];
    for (let c = L; c <= Rr; c++) {
      const t = (c - L) / (Rr - L), base = c === L ? 0 : c === Rr ? 5 : t < 0.18 ? 1 : t < 0.38 ? 2 : t < 0.7 ? 3 : t < 0.88 ? 4 : 5;
      g[r][c] = String(clamp(base + (lift[r] || 0), 0, 6));
    }
  }
  // the crown plate riveted over the face plate: a dark seam, the edge under it rolled and lit; the lower edge flared
  for (let c = 2; c <= 14; c++) { g[4][c] = String(clamp(+g[4][c] - 2, 0, 6)); g[5][c] = String(clamp(+g[5][c] + 1, 0, 6)); g[12][c] = String(clamp(+g[12][c] + 1, 0, 6)); }
  const put = (r, c, ch) => { for (let i = 0; i < ch.length; i++) if (ch[i] !== ' ') g[r][c + i] = ch[i]; };
  put(7, 8, 'kkkqykk');                     // the sight, the eye looking out of it
  put(6, 10, 'kyYk');
  put(8, 11, 'q');                          // its glow on the lip
  for (let r = 4; r <= 12; r++) if (g[r][14] !== 'k') g[r][14] = '5';   // the face's ridge, catching the light
  put(3, 12, '66'); put(4, 13, '6');                                       // a wet glint where the crown turns
  put(11, 12, 'k'); put(12, 12, '4');                                      // a breath
  for (let r = 8; r <= 11; r++) g[r][7] = String(Math.max(1, +g[r][7] - 1));   // a wet streak run down from the sight
  put(0, 5, 'bmW  mW'); put(1, 4, 'nbBBWnbB'); put(2, 5, 'nnb');            // barnacles on the crown
  put(9, 0, 'mB'); put(10, 0, 'nb');                                       // and one on the back of the helm
  put(13, 0, 'w'); put(14, 0, 'vw'); put(15, 0, 'uvw'); put(16, 1, 'vw'); put(17, 1, 'u');   // weed from the nape
  return g.map((row) => row.join(''));
})() };
// the eye's states: steady (as drawn), flared, dimming, all but out, out
const EYE = { f: { q: 'y', y: 'Y' }, 1: { Y: 'y', y: 'q' }, 2: { Y: 'q', y: 'q', q: 'k' }, x: { Y: 'k', y: 'k', q: '4' } };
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
  // barnacles crusting the arms by the crown, a cone on each arm's outer edge, its dark mouth outermost
  if (!p.clean) for (const sd of [-1, 1]) {
    const s = 0.45, q = add(add(h, u, armA(s) + 1.6), n, sd * ARM * s), o = add(q, u, 1.3), X = Math.round(q[0]), Y = Math.round(q[1]);
    L.px(X, Y, BA[3]); L.px(X + 1, Y, BA[4]); L.px(Math.round(o[0]), Math.round(o[1]), BA[2]); L.px(Math.round(o[0]) + 1, Math.round(o[1]), BA[0]);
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

// ---- the anchor's smear: the sector its crown swept about his fists, in the anchor's own iron, all of it dither but a
// rim along the crown's path in its last third
const fanOf = (c, ta, tb, sweep) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  while (a1 < s0) a1 += Math.PI * 2;
  return { c, a0: a1 - s0 > sweep ? a1 - sweep : s0, a1, r1 };
};
const fan = (a, b, sweep = 1.2) => fanOf(R.solve(b).armN.hand, crownOf(a), crownOf(b), sweep);
function drawFan(L, fn, T, under, floorY) {
  const c = T(fn.c), R1 = fn.r1 + 1, R0 = fn.r1 * 0.42;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (y >= floorY || under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < R0) continue;
    let an = Math.atan2(dy, dx); while (an < fn.a0) an += Math.PI * 2; while (an > fn.a0 + Math.PI * 2) an -= Math.PI * 2;
    const t = (an - fn.a0) / (fn.a1 - fn.a0); if (t < 0 || t > 1) continue;
    const k = (r - R0) / (R1 - R0), rim = R1 - r < 2 && t > 0.62;
    const d = rim ? 0.8 : (0.08 + 0.62 * k * k) * t ** 1.1;
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? IR[5] : d > 0.3 ? IR[4] : IR[3]);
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
function pour(L, q, F, t) {
  // the sea gushing out of the sight: heavy at the sight, falling in a short arc, breaking into drops above the pool,
  // splashing where it lands
  const fy = F.oy - 2, vx = lerp(1.1, 0.7, t);
  let last = null;
  for (let i = 0; i < 160; i++) {
    const s = i * 0.25, x = q[0] + 0.5 + vx * s, y = q[1] + 0.16 * s * s; if (y >= fy) { last = [Math.floor(x), fy]; break; }
    const k = (y - q[1]) / Math.max(1, fy - q[1]); if (k > 0.6 && bayer(Math.floor(x), Math.floor(y)) < (k - 0.6) * 1.8) continue;
    const xi = Math.floor(x), yi = Math.floor(y);
    L.px(xi, yi, WA[k < 0.25 ? 4 : 3]); L.px(xi - 1, yi, WA[2]); if (k < 0.35) L.px(xi, yi + 1, WA[2]);
  }
  if (last) { L.px(last[0] - 1, last[1] - 1, WA[4]); L.px(last[0] + 1, last[1] - 1, WA[4]); L.px(last[0] - 2, last[1] - 2, WA[3]); L.px(last[0] + 2, last[1] - 2, WA[3]); }
}
// what is left on the pool when he has gone under: the crust off his crown, a mat of weed either side, bubbles coming up
function remains(L, F, x, t) {
  const y = F.oy - 3;
  for (const [dx, n] of [[-12, 8], [6, 9]]) for (let i = 0; i < n; i++) { L.px(x + dx + i, y, KP[i === 0 || i === n - 1 ? 2 : i % 3 === 1 ? 5 : 4]); if (i > 0 && i < n - 1) L.px(x + dx + i, y + 1, KP[2]); if (i > 1 && i < n - 3 && i % 3 !== 0) L.px(x + dx + i, y - 1, KP[3]); }
  cone(L, [x - 1, y], 'pair'); cone(L, [x + 5, y], 'small');
  for (const [dx, h] of t > 0.5 ? [[-2, 9], [3, 15]] : [[1, 7]]) { const bx = x + dx, by = y - h; L.px(bx, by - 1, WA[3]); L.px(bx + 1, by - 1, WA[4]); L.px(bx - 1, by, WA[3]); L.px(bx + 2, by, WA[3]); L.px(bx, by + 1, WA[2]); L.px(bx + 1, by + 1, WA[3]); }
}

const R = plateRig({
  M: VG, k: K, wide: WIDE, chest: 1.06, armW: 1.02, rim: 4, pauldron: 1.05, farPauldron: 0.9, neck: 0.3,
  helm: { ...HELM, pal: { k: VOID, Y: LU[3], y: LU[2], q: LU[1], ...BPAL, u: KP[1], v: KP[2], w: KP[3] } },
  stand: { hip: [0, 32], lean: 5, curl: 3, anT: [12, 39], w: 0, both: 4, hf: 'fist', fn: [6, 0, 0], ff: [-6, 0, 0], ht: 4 },
  wlen: CR,
  springs: { wd: ['hip', 0.09, 0.16, 0.6, 0.3] },
  weapon: (L, h, u, p, R0, ctx) => anchor(L, h, u, p, ctx),
  // the plate as the rig cuts it, the sword belt rotted away and a rope of weed knotted round the waist in its place
  torso: ({ u, v, df, db, bl }) => {
    if (u > bl - 0.8 && u < bl + 0.9) return KP[db < 1 ? 1 : v > 1 && v < 2.6 ? 4 : u > bl + 0.2 ? 3 : 2];
    return undefined;
  },
  // a skirt of weed hanging over the thighs from under the faulds, swinging a beat behind him
  skirt: (L, { T, g, p }) => {
    if (p.gone) return;
    const sw = clamp(p.wd || 0, -6, 6);
    [[-4.2, 11, 2.6], [-1.6, 13, 2.4], [1.2, 9, 2.4], [3.6, 12, 2.2]].forEach(([v, l, w], i) => {
      const e = strand(L, T(g.at(1.2, v * WIDE)), l, sw * (0.7 + i * 0.15), w); if (i === 1 || i === 3) drip(L, e, p.drip !== undefined ? (p.drip + i) % 4 - 1 : -1);
    });
  },
  // barnacles on the breast, high on the near side
  over: (L, { T, g, p }) => { if (p.gone) return; cone(L, T(g.at(14.6, 2.2 * WIDE)), 'pair'); cone(L, T(g.at(11.2, -2.6 * WIDE)), 'small'); },
  // weed from the nape of the helm, hanging down his back
  crest: (L, { head, p }) => {
    if (!head || !head.H.mt || p.gone) return;
    const sw = clamp(p.wd || 0, -6, 6), q = [head.x + head.H.mt[0], head.y + head.H.mt[1]];
    strand(L, q, 14, sw - 3, 2.6, { far: 0 }); strand(L, add(q, [2, 1]), 10, sw - 2, 2.2);
  },
  // the near pauldron crusted: a cone on its dome (drawn over the arm)
  front: (L, { T, g, p }) => { if (p.gone || p.noCrust) return; const sh = T(g.armN.sh); cone(L, add(sh, [-1, -3]), 'big'); },
  glow: (L, { F, T, p, head }) => {
    if (p.aFan) drawFan(L, p.aFan, T, F.img, F.oy);
    if (p.pool) pool(L, F, F.ox + p.pool[0], F.ox + p.pool[1]);
    if (p.pour !== undefined && head) pour(L, sightOf(head), F, p.pour);
    if (p.spray) for (const [x, h] of p.spray) { const q = T([x, -h]); L.px(Math.round(q[0]), Math.round(q[1]), WA[4]); L.px(Math.round(q[0]), Math.round(q[1]) + 1, WA[3]); }
    if (p.remains !== undefined) remains(L, F, F.ox + 4, p.remains);
  },
});
const SIGHT = 7;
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
  // the blow: he hauls the anchor up to his chest, heaves it over his head and holds it there, crown to the sky, his fists
  // behind the helm so the eye stays clear and his front foot lifted (the tell); it comes over the top and down crown-first
  // on the stone before him, his foot stamping down with it, and stays down; he wrenches it up, lifting the front foot,
  // and sets the foot back where it stands
  const a0 = P({ hip: [-1, H - 3], lean: 12, curl: 6, anT: [12, 39], w: 0, fn: [7, 0, 0], ff: [-6, 0, 0], ht: 8 });
  const a1 = P({ hip: [-2, H - 1], lean: -2, curl: -4, anT: [-15, 61], w: 180, wBack: 1, fn: [7, 0, 0], ff: [-7, 0, 0], ht: -2, eyeS: 'f' });
  const a2 = P({ hip: [-3, H], lean: -7, curl: -7, tw: -0.4, anT: [-17, 59], w: 198, wBack: 1, fn: [8, 2.5, -10], ff: [-7, 0, 0], ht: -5, eyeS: 'f' });
  const a3 = P({ ...a2, lean: -9, curl: -8, anT: [-18, 58], w: 206, fn: [8, 3, -12], ht: -6 });
  const a4 = P({ hip: [1, H - 1], lean: 10, curl: 2, tw: 0.4, anT: [1, 62], w: 117, wBack: 1, fn: [12, 1.5, -6], ff: [-7, 0, 8], ht: 0 });
  const a5 = P({ hip: [6, H - 7], lean: 40, curl: 10, tw: 0.6, anT: [28, 26.4], w: 0, aw: 2, fn: [15, 0, 0], ff: [-8, 1.5, 18], ht: 8 });
  const a6 = P({ ...a5, hip: [6, H - 8], lean: 42, curl: 12, ht: 10 });
  const a7 = P({ hip: [3, H - 4], lean: 24, curl: 8, tw: 0.3, anT: [20, 34], w: 0, fn: [12, 3, -10], ff: [-8, 0, 6], ht: 6 });
  const a8 = P({ hip: [1, H - 1], lean: 10, curl: 4, anT: [14, 38], w: 0, fn: [7, 0, 0], ht: 4 });
  const a9 = P({ hip: [0, H], lean: 6, anT: [12, 39], ht: 4 });
  const attack = { loop: false, meta: { hit: [5, 6], box: [6, -50, 44, 50], at: [[28, -2], [25, 1]] }, frames: [
    f(8, a0), f(10, a1), f(8, a2), f(4, a3),
    f(3, { ...a4, aFan: fan(a3, a4, 1.5) }),
    f(3, { ...a5, aFan: fan(a4, a5, 1.4), spray: [[20, 7], [36, 9], [39, 4]] }),
    f(14, a6), f(10, a7), f(10, a8), f(6, a9),
  ] };
  // hurt: the blow jars him (a flinch, the helm snapped up, water thrown off his plate); he settles
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-2, H], lean: -4, curl: -3, anT: [10, 41], ht: -10, eyeS: 'f', spray: [[-6, 40], [-9, 34], [-4, 48]] })),
    f(6, P({ hip: [-1, H], lean: 2, anT: [11, 39], ht: 0 })),
  ] };
  // death: the blow rocks him; the sea pours out of the sight and the eye fails; the anchor pulls him down into the pool
  // it spills, the knees buckling, and he goes under; the barnacles and the weed float where he was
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
  return withEye({ idle, move, attack, hurt, death });
}
export const kind = () => R.kindOf(anims);
export const rig = R;
