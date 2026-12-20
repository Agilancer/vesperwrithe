// Velscour Unbound, the second body of the boss of the Throne Spire, and everything of his that is not the man: the
// throne, the fire, the black glass he casts and what stands of it in the hall. Painted for tools/art/bosses/spire.mjs
// (boss_spire) and tools/art/packs/spire.mjs (boss_spire2).
// The Unbound is a giant of black glass rising to the waist out of a column of violet fire behind the dais, facing the
// hall: a trunk knapped in great planes (a keel, two breast slabs, tiers of belly plates, shoulder masses that end in
// broken crystal where the arms were), the gilt of the Lord's collar fused across it and broken, the heart-stone grown
// into a furnace in the breast with the fire running out of it along the seams, the rags of the cloak behind; a horned
// head, the crown sunk in its brow, its jaw a separate plane that drops when it roars; and two hands with no arms, each
// a back plate, four fingers of three jointed shards ending in claws, and a thumb, burning at the wrist. The pieces are
// separate frames the game moves; a hand on the left is the right one mirrored.
import { Img, clamp, lerp, hash } from '../px.mjs';
import { Frame, dir, add, sub, len, LIGHT } from '../rig.mjs';
import { ENV as E, BOSSES_4 as B4 } from '../palette.mjs';
import { clipRow } from './_kit1.mjs';
import { joint, sculpt, inlay, trim, engrave, crack, rim, despeckle, tone, ON, hole, crumble, INK } from './_forge.mjs';
import { R, cloth, dome } from './_spire_kit.mjs';
import { sword as lordSword, D as LD } from './_spire_lord.mjs';

const OBS = B4.obsidian, VF = B4.violetFire, GD = E.gold, CLK = B4.velCloak, ARM = B4.velArmour, ST = E.marble;
const isFire = (c) => VF.includes(c);
function line(L, a, b, c, mask) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)); if (!mask || mask.a(x, y)) L.px(x, y, c); } }
// a knapped plane of black glass: one tone by how it faces, a lit edge toward the light and a dark one away, a hard
// glint where the lit edge turns over
const facet = (L, pts, v, o = {}) => sculpt(L, pts, OBS, { bevel: o.bevel ?? 1.8, base: v, contrast: o.con ?? 0.6, spec: o.spec ?? v > 0.46, specAt: 0.86 });
// the shell-shaped ripples of a struck flake, on one plane only: arcs about c, wider apart as they run out
function ripples(L, m, c, r0, n, a0, a1) { for (let i = 0, r = r0; i < n; i++, r += 4 + i * 1.6) { const pts = []; for (let a = a0; a <= a1; a += 10) pts.push(add(c, dir(a), r)); engrave(L, pts, OBS, m, { dark: 1, light: 5 }); } }
const vein = (L, p, a, n, m, seed, o = {}) => crack(L, p, a, n, OBS, m, { glow: VF, seed, ...o });

// ---------------------------------------------------------------- fire, in hard bands (no stipple): tongues with a
// dark root between them, a hot core low in each. H(x) is how high it stands at x; f the frame
function flames(img, x0, x1, yb, H, f, o = {}) {
  const sp = o.sp ?? 13, n = Math.max(1, Math.round((x1 - x0) / sp)), seed = o.seed ?? 1;
  // each tongue: a teardrop that leans and curls at its tip; three of them nested (the dark mantle, the body, the core)
  const tongue = (cx, h, w, lean, c, kw, kh) => { const hh = h * kh; for (let j = 0; j < hh; j++) { const t = j / hh, half = (w / 2) * kw * Math.sin(Math.min(1, (1 - t) * 1.25) * Math.PI * 0.5) ** 0.8 * (t < 0.12 ? 0.8 + t * 1.6 : 1), xc = cx + lean * t * t * h * 0.16 + Math.sin(t * 5 + cx) * 1.2 * t;
      const xa = Math.round(xc - half), xb = Math.round(xc + half); if (xb - xa < 1 && t < 0.9) continue; for (let x = xa; x <= xb; x++) if (x >= x0 && x < x1) img.px(x, yb - 1 - j, c); } };
  const T = []; for (let i = 0; i < n; i++) { const cx = x0 + (i + 0.3 + 0.4 * hash(i, seed, 1)) * ((x1 - x0) / n), env = H(cx); if (env <= 2) continue; const ph = Math.abs(Math.sin(i * 1.9 + f * 1.3 + hash(i, seed, 2) * 6)); T.push({ cx, h: env * (0.42 + 0.58 * ph), w: sp * (0.9 + 1.0 * hash(i, seed, 3)), lean: (hash(i, seed + f, 4) - 0.5) * 2.4 }); }
  const dk = o.dark ? 1 : 0;
  for (const q of T) tongue(q.cx + 1, q.h, q.w * 1.25, q.lean, VF[2 - dk], 1, 1);
  for (const q of T) tongue(q.cx, q.h, q.w, q.lean, VF[3 - dk], 0.92, 0.9);
  for (const q of T) tongue(q.cx, q.h, q.w, q.lean, VF[4 - dk], 0.62, 0.66);
  if (!o.cold) for (const q of T) if (!o.coreIf || o.coreIf(q.cx)) tongue(q.cx, q.h * (o.coreIf ? 0.7 : 1), q.w, q.lean, VF[5], o.core ?? 0.3, (o.core ?? 0.3) * 1.2);
  for (let i = 0; i < (o.flecks ?? 0); i++) { const x = Math.round(lerp(x0 + 6, x1 - 8, hash(i, f, 3))), y = Math.round(yb - H(x) * (0.86 + hash(i, f, 5) * 0.4)); img.rect(x, y, 2, 3, VF[3]); img.px(x, y + 1, VF[5]); img.px(x + 1, y + 2, VF[4]); }
}
export function skirt(f) { const w = 230, h = 96, img = new Img(w, h); flames(img, 0, w, h, (x) => { const q = Math.abs(x + 0.5 - w / 2) / (w / 2); return q > 1 ? 0 : (24 + 64 * (1 - q * q) ** 0.8) * (0.7 + 0.5 * hash(Math.round(x / 19), 3, 5)); }, f, { sp: 15, flecks: 5, seed: 2, core: 0.16, dark: 1, coreIf: (cx) => Math.abs(cx - w / 2) < w * 0.3 }); return img; }
export function pillar(k) {   // a pillar of violet fire out of the floor: 0 bursting, 1 2 full, 3 dying
  const w = 44, h = 156, img = new Img(w, h), top = [70, 150, 144, 84][k], half = [15, 14, 14, 8][k];
  flames(img, 2, w - 2, h, (x) => { const q = Math.abs(x + 0.5 - w / 2) / half; return q > 1 ? 0 : top * (1 - q ** 3 * 0.5); }, k, { sp: 9, flecks: k === 3 ? 0 : 3, cold: k === 3, seed: 5 });
  if (k < 3) for (let y = h - top + 14; y < h; y++) { const wv = Math.round(Math.sin(y * 0.16 + k * 2) * 2); img.rect(w / 2 - 3 + wv, y, 6, 1, VF[5]); }   // the white core
  return img;
}
export function burn(f, w = 28, h = 40) { const img = new Img(w, h); flames(img, 1, w - 1, h, (x) => { const q = Math.abs(x + 0.5 - w / 2) / (w / 2 - 1); return q > 1 ? 0 : (h - 2) * (1 - q * q); }, f, { sp: 8, flecks: 2, seed: 7, core: 0.56 }); return img; }
export function edgeFire(f) { const w = 34, h = 32, img = new Img(w, h); flames(img, 0, w, h, () => h - 3, f, { sp: 9, flecks: 1, seed: 9 }); return img; }
export function stump(f) { const w = 30, h = 26, img = new Img(w, h); flames(img, 2, w - 2, h, (x) => { const q = Math.abs(x + 0.5 - w / 2) / (w / 2 - 2); return q > 1 ? 0 : (h - 2) * (1 - q * q) ** 0.7; }, f, { sp: 8, seed: 11 }); return img; }
// the mark where his fire will come up: the flags split in a star of seams with the glow in them, hotter as it nears
export function rune(f) { const F = new Frame(52, 16, 26, 11), M = new Img(52, 16); M.rect(0, 0, 52, 16, ON);
  for (const [a, n, sd] of [[80, 20, 1], [-84, 22, 2], [118, 12, 3], [-112, 13, 4], [150, 7, 5], [-150, 6, 6]]) crack(F.img, [26, 11], a, n, OBS, M, { glow: f ? [VF[1], VF[2], VF[3], VF[4], VF[5], VF[5]] : [VF[0], VF[1], VF[1], VF[2], VF[3], VF[3]], seed: sd, jag: 34, fork: false });
  F.img.rect(24, 10, 5, 2, VF[f ? 5 : 3]); if (f) { F.img.rect(18, 6, 2, 3, VF[4]); F.img.rect(33, 4, 2, 3, VF[3]); } return F; }

// ---------------------------------------------------------------- the trunk
// t: the breath (0..3: the breast rises, the heart beats); crk 0 whole, 1 cracked through, 2 alight (dying)
// a fissure in the glass along the edge between two planes: a white core, a violet wall beside it, a dark lip under
// it; w 2 or 3 px. Only where the layer already has glass
function fissure(L, pts, w = 2, hot = 1) {
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))), steep = Math.abs(b[0] - a[0]) < Math.abs(b[1] - a[1]);
    for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)); if (!L.a(x, y)) continue; const P = (dx, dy, c) => { if (L.a(x + dx, y + dy)) L.px(x + dx, y + dy, c); };
      if (steep) { P(-1, 0, VF[hot ? 3 : 2]); P(0, 0, VF[hot ? 5 : 4]); if (w > 2) P(1, 0, VF[3]); P(w > 2 ? 2 : 1, 0, OBS[0]); }
      else { P(0, -1, VF[hot ? 3 : 2]); P(0, 0, VF[hot ? 5 : 4]); if (w > 2) P(0, 1, VF[3]); P(0, w > 2 ? 2 : 1, OBS[0]); } } }
}
const sheen = (L, m, a, b) => { for (const d of [0, 1]) line(L, [a[0] + d, a[1]], [b[0] + d, b[1]], OBS[6], m); line(L, [a[0] + 3, a[1]], [b[0] + 3, b[1]], OBS[5], m); };
// the trunk's keys (what the game shows through each move). sy: how far a shoulder's outer end is raised; sx: thrown
// out; fw: brought forward (larger, lower) or drawn back; lean: the upper body carried sideways over the waist; hunch:
// sunk forward and down; br: the breast lifted; beat: the heart at its brightest
export const TRUNK = {
  idle0: { br: 0 }, idle1: { br: 2, beat: 1, syL: 1, syR: 1 }, idle2: { br: 4, beat: 1, syL: 3, syR: 3, sxL: 1, sxR: 1 }, idle3: { br: 2, syL: 2, syR: 2 },
  haul0: { hunch: 30, syL: 16, syR: 16, sxL: -8, sxR: -8, fwL: 1, fwR: 1 }, haul1: { hunch: 20, syL: 13, syR: 12, fwL: 1, fwR: 0.6, lean: -3 }, haul2: { hunch: 10, syL: 7, syR: 8, fwL: 0.4, fwR: 0.4, lean: 2 }, haul3: { hunch: 3, syL: 3, syR: 3, br: 2 },
  slamL0: { syL: 18, sxL: -4, fwL: -1, syR: -3, fwR: 0.5, lean: 5, br: 3 }, slamL1: { syL: -8, sxL: 6, fwL: 1.4, syR: 6, fwR: -0.6, lean: -9, hunch: 12 },
  slamR0: { syR: 18, sxR: -4, fwR: -1, syL: -3, fwL: 0.5, lean: -5, br: 3 }, slamR1: { syR: -8, sxR: 6, fwR: 1.4, syL: 6, fwL: -0.6, lean: 9, hunch: 12 },
  clap0: { syL: 14, syR: 14, sxL: 8, sxR: 8, fwL: -0.8, fwR: -0.8, br: 4 }, clap1: { syL: -6, syR: -6, sxL: -6, sxR: -6, fwL: 1.3, fwR: 1.3, hunch: 12 },
  gaze0: { hunch: 12, syL: 8, syR: 8, fwL: 0.6, fwR: 0.6, beat: 1 }, roar0: { br: 6, syL: 9, syR: 9, sxL: 7, sxR: 7, fwL: -0.6, fwR: -0.6, beat: 1 },
  blind0: { br: 4, syL: 14, syR: 12, sxL: -6, sxR: -6, lean: -4 }, blind1: { hunch: 26, syL: -8, syR: -10, fwL: 1, fwR: 1, lean: 3 },
  die0: { hunch: 16, syL: -6, syR: 4, lean: -6, beat: 1 }, die1: { hunch: 30, syL: -12, syR: -4, lean: -10, fwL: 1, fwR: 0.4, beat: 1 },
};
// crk 0 whole (four fissures out of the heart), 1 cracked through, 2 alight (dying)
export function torso(o = {}, crk = 0) {
  if (typeof o === 'string') o = TRUNK[o];
  const F = new Frame(330, 270, 165, 250), br = o.br || 0, lean = o.lean || 0, hunch = o.hunch || 0, beat = !!o.beat;
  const sy = (s) => (s < 0 ? o.syL : o.syR) || 0, sx = (s) => (s < 0 ? o.sxL : o.sxR) || 0, fw = (s) => (s < 0 ? o.fwL : o.fwR) || 0;
  const U = (s, x, y) => { const k = clamp((x - 20) / 80), f = 1 + fw(s) * 0.1 * k; return [F.ox + s * (x * f + sx(s) * k) + lean, F.oy + (y + 62) * f - 62 - sy(s) * k * k + hunch - br + fw(s) * 5 * k]; };
  const Bq = (s, x, y, t) => [F.ox + s * x + lean * t, F.oy + y + hunch * t * 0.6 - br * t * 0.5];
  const both = (fn) => { fn(-1, -0.2); fn(1, 0); }, S = (s, pts) => pts.map(([x, y]) => U(s, x, y));
  // the rags of the cloak behind the shoulders: torn, each hanging in its own S
  F.part((L) => { for (const s of [-1, 1]) { const top = [U(s, 58, -124), U(s, 82, -120), U(s, 108, -110)], a = U(s, 70, -70), mid = [[a[0] - s * 2, a[1]], [a[0] + s * 26, a[1] + 6], [a[0] + s * 52, a[1] + 2]], hem = [[F.ox + s * 78 + lean * 0.4, F.oy - 26 + (s > 0 ? 6 : 0)], [F.ox + s * 104 + lean * 0.4, F.oy - 6], [F.ox + s * 140 + lean * 0.4, F.oy - 20]];
    if (s < 0) { top.reverse(); mid.reverse(); hem.reverse(); }
    cloth(L, top, mid, hem, CLK.slice(0, 6), [{ u: [0.3, 0.1, 0.16], w: 0.13 }, { u: [0.5, 0.42, 0.3], w: 0.2 }, { u: [0.62, 0.7, 0.66], w: 0.1 }, { u: [0.8, 0.9, 0.84], w: 0.2 }], { base: 0.3, notch: 14, lining: CLK.slice(0, 3) }); } });
  // the belly: slabs of the glass struck at unlike angles, lapping one another as they narrow to the waist, no two
  // alike and none level; it reads as glass by what the light does on it: a hard glint on a few edges, one long
  // reflection that runs on across the breaks, and the heart's violet coming through where a slab is thin
  F.part((L) => {
    const Q = ([x, y]) => Bq(x < 0 ? -1 : 1, Math.abs(x), y, clamp(-y / 70, 0.15, 0.85)), slab = (pts, v, bevel = 2.4, o = {}) => facet(L, pts.map(Q), v, { bevel, ...o });
    const lap = (pts) => facet(L, pts.map(Q), 0.08, { bevel: 1, spec: false });   // the black a slab throws on the one under it
    const mF = slab([[-4, -36], [-22, -24], [-47, -30], [-49, -12], [-31, 6], [-4, 8]], 0.26, 2.2, { spec: false });
    const mC = slab([[9, -27], [40, -21], [45, -9], [37, 6], [4, 8], [3, -11]], 0.5, 2.6);
    lap([[9, -27], [40, -21], [42, -16], [12, -21]]);
    const mB = slab([[6, -49], [30, -41], [53, -47], [48, -30], [40, -20], [9, -26]], 0.3, 2, { spec: false });
    lap([[6, -49], [30, -41], [53, -47], [52, -42], [30, -36], [8, -43]]);
    const mE = slab([[-4, -57], [-35, -51], [-59, -53], [-47, -29], [-21, -23], [-3, -35]], 0.58, 3);
    lap([[-4, -57], [-35, -51], [-59, -53], [-58, -48], [-35, -46], [-5, -51]]);
    const mA = slab([[3, -67], [57, -65], [53, -47], [30, -41], [6, -49]], 0.64, 2.8);
    const mD = slab([[-3, -67], [-57, -65], [-59, -53], [-35, -51], [-4, -57]], 0.42, 1.8);
    const mG = slab([[-47, -29], [-59, -38], [-63, -21], [-49, -11]], 0.74, 1.4, { spec: true });   // a flake standing off his right flank
    slab([[40, -21], [48, -30], [56, -22], [47, -9]], 0.18, 1.2, { spec: false });                  // and one turned away on his left
    ripples(L, mA, Q([50, -62]), 7, 3, 200, 290);
    // one reflection, long, running on across the breaks
    sheen(L, mE, Q([-45, -53]), Q([-29, -26])); sheen(L, mF, Q([-29, -24]), Q([-18, 4])); line(L, Q([-58, -62]), Q([-50, -55]), OBS[6], mD);
    // the hard glints: short, on edges turned to the light
    for (const [m, a, b] of [[mA, [36, -65], [55, -64]], [mC, [12, -25], [24, -23]], [mG, [-58, -37], [-49, -30]], [mE, [-33, -50], [-22, -53]]]) { line(L, Q(a), Q(b), OBS[6], m); const q = R(Q(b)); if (m.a(q[0], q[1])) L.px(q[0], q[1], VF[5]); }
    // the heart through the thin of it: violet along the edges nearest the keel and where the flakes are thinnest
    for (const [m, a, b, c] of [[mA, [6, -48], [28, -42], 2], [mE, [-4, -56], [-3, -37], 2], [mB, [9, -27], [38, -21], 1], [mF, [-5, -34], [-20, -25], 1], [mG, [-62, -22], [-50, -12], 2], [mC, [5, 6], [34, 5], 1]]) line(L, Q(a), Q(b), VF[c], m);
  });
  // the shoulder masses and the crystal broken off where the arms were; his left has had its end struck away
  F.part((L) => both((s, d) => {
    for (const [x0, x1, yt, w] of (s > 0 ? [[82, 70, -162, 9], [96, 98, -150, 8], [108, 124, -134, 7]] : [[80, 66, -156, 9], [94, 92, -138, 7]])) facet(L, S(s, [[x0 - w, -108], [x1, yt], [x0 + w, -104]]), 0.7 + d, { bevel: 1.4 });
    const m = facet(L, S(s, s > 0 ? [[58, -106], [76, -82], [102, -76], [116, -94], [102, -118], [72, -122]] : [[58, -106], [76, -82], [100, -78], [104, -92], [96, -100], [98, -112], [72, -122]]), 0.6 + d, { bevel: 3 });
    if (s > 0) { ripples(L, m, U(1, 112, -98), 6, 3, 230, 320); sheen(L, m, U(1, 70, -116), U(1, 84, -90)); }
    facet(L, S(s, [[72, -122], [102, -118], [96, -112], [74, -116]]), 0.86 + d, { bevel: 1, spec: true });   // its top, turned up to the light
    facet(L, S(s, s > 0 ? [[98, -104], [116, -94], [122, -82], [104, -78]] : [[96, -100], [104, -92], [108, -80], [100, -78]]), 0.1, { bevel: 1.2, spec: false });   // the broken face of the stump
  }));
  // the breast slabs: the upper plane lit, the underside black; the slope of the neck above them
  F.part((L) => both((s, d) => {
    const m = facet(L, S(s, [[3, -62], [56, -62], [76, -82], [60, -106], [5, -102]]), 0.6 + d, { bevel: 3.4 });
    facet(L, S(s, [[6, -64], [54, -64], [72, -80], [38, -74]]), 0.12, { bevel: 1.4, spec: false });
    if (s > 0) { ripples(L, m, U(1, 58, -66), 10, 3, 180, 262); sheen(L, m, U(1, 30, -98), U(1, 44, -80)); } else facet(L, S(s, [[20, -102], [46, -105], [56, -90], [34, -84]]), 0.3 + d, { bevel: 1.4, spec: false });   // a flake struck off his left breast
    facet(L, S(s, [[5, -102], [60, -106], [72, -122], [34, -130], [8, -126]]), 0.82 + d, { bevel: 2.2 });
  }));
  // the neck, the keel, the fused gilt of the collar across the breast (broken), and the heart
  F.part((L) => {
    facet(L, [U(-1, 13, -120), U(1, 13, -120), U(1, 11, -144), U(-1, 11, -144)], 0.4, { bevel: 2.4 });
    facet(L, [U(1, 0, -108), U(1, 9, -86), U(1, 5, -58), Bq(1, 0, -10, 0.3), U(-1, 5, -58), U(-1, 9, -86)], 0.72, { bevel: 1.6 });
    for (const [s, x0, x1] of [[-1, 34, 58], [-1, 15, 27], [1, 15, 38], [1, 45, 62]]) { const pts = []; for (let x = x0; x <= x1; x += 3) pts.push(U(s, x, -108 + (x / 62) ** 2 * 9)); sculpt(L, [...pts.map(([x, y]) => [x, y - 3]), ...pts.slice().reverse().map(([x, y]) => [x, y + 3])], GD, { bevel: 1.2, base: s < 0 ? 0.3 : 0.5, contrast: 0.46, spec: s > 0 }); }
    const c = U(1, 0, -84), r = beat ? 12 : 11, w = crk > 1 ? 3 : 2;
    // the fissures: few, and along the edges of his planes
    fissure(L, [U(1, 9, -80), U(1, 7, -98), U(1, 9, -106)], w); fissure(L, [U(1, 8, -70), U(1, 5, -62), U(1, 56, -62), U(1, 74, -80)], w, beat);
    fissure(L, [U(-1, 8, -72), U(-1, 5, -60), Bq(-1, 3, -44, 0.8), Bq(-1, 2, -26, 0.5)], w); fissure(L, [U(-1, 10, -92), U(-1, 34, -84), U(-1, 56, -90)], w, beat);
    if (crk) { fissure(L, [U(1, 60, -106), U(1, 76, -82), U(1, 100, -77)], w); fissure(L, [U(-1, 5, -62), U(-1, 56, -62), U(-1, 76, -82)], w); fissure(L, [Bq(-1, 42, -50, 0.8), Bq(-1, 1, -45, 0.8), Bq(1, 1, -45, 0.8), Bq(1, 42, -50, 0.8)], w); fissure(L, [Bq(1, 2, -22, 0.5), Bq(1, 40, -30, 0.5)], w); fissure(L, [U(-1, 60, -106), U(-1, 72, -122)], w); }
    if (crk > 1) { fissure(L, [U(1, 5, -102), U(1, 60, -106), U(1, 72, -122)], 3); fissure(L, [Bq(-1, 2, -22, 0.5), Bq(-1, 40, -30, 0.5)], 3); fissure(L, [U(1, 34, -128), U(1, 36, -108), U(1, 30, -84)], 3); fissure(L, [U(-1, 30, -128), U(-1, 28, -100), U(-1, 40, -70)], 3); }
    sculpt(L, (M) => { M.ellipse(c[0], c[1], r + 2, r + 2, ON); hole(M, c[0], c[1], r - 1, r - 1); for (const a of [40, 170, 290]) { const q = add(c, dir(a), r); hole(M, q[0], q[1], 3.4, 3.4); } }, GD, { bevel: 1.4, base: 0.5, contrast: 0.5, spec: true });
    L.ellipse(c[0], c[1], r - 1, r - 1, (x, y, u, v) => { const d = Math.hypot(u - 0.18, v + 0.2); return d < (beat ? 0.5 : 0.34) ? VF[5] : d < 0.74 ? VF[4] : VF[3]; });
  });
  rim(F.img, { up: 1, peak: true, keep: isFire }); despeckle(F.img, { keep: (c) => isFire(c) || c === GD[5] || c === OBS[0] || c === OBS[6] }); F.finish();
  // where the arms were: each stump's middle, for the shards the game hangs from it
  F.sh = [-1, 1].map((s) => { const q = U(s, 108, -92); return [Math.round(q[0] - F.ox), Math.round(q[1] - F.oy)]; });
  return F;
}

// ---------------------------------------------------------------- the head
// jaw: px it has dropped (0 shut .. 14 roaring); eyes: 0 burning low, 1 high, 2 the gaze, 3 put out (blinded);
// turn: -1 toward his right hand (screen left) .. 1: the face comes round (the near half of the mask wider, the far
// one narrow, nose and jaw carried across, the far horn short behind it)
// ---------------------------------------------------------------- the head
// jaw: px it has dropped (0 shut .. 14 roaring); eyes: 0 burning low, 1 high, 2 the gaze, 3 put out (blinded)
export function head(jaw = 0, eyes = 0, crk = 0, turn = 0) {
  const F = new Frame(200, 200, 100, 116), tx = turn * 6, wf = (s) => 1 - 0.26 * s * turn, P = (x, y) => [F.ox + x, F.oy + y], both = (fn) => { for (const s of turn > 0 ? [1, -1] : [-1, 1]) fn(s, s < 0 ? -0.2 : 0); };
  const S = (s, pts) => pts.map(([x, y]) => P(s * x * wf(s) + tx * clamp(x / 12), y));
  // the horns: out from the temples, then up and in; rings cut in from the outer curve
  F.part((L) => both((s, d) => { const k = 1 - 0.3 * s * turn, far = s * turn > 0;
    const cl = [[20, -18], [34, -24], [48, -36], [56, -54], [54, -72], [44, -86]], hw = [8, 7.4, 6.4, 5, 3.4, 0.6], Pq = cl.map(([x, y]) => P(s * (x * k) + tx, y * (far ? 0.94 : 1.04))), le = [], ri = [];
    Pq.forEach((q, i) => { const a = Pq[Math.max(0, i - 1)], b = Pq[Math.min(Pq.length - 1, i + 1)], dd = sub(b, a), l = len(dd) || 1, n = [-dd[1] / l, dd[0] / l]; le.push(add(q, n, hw[i] * (far ? 0.84 : 1))); ri.push(add(q, n, -hw[i] * (far ? 0.84 : 1))); });
    const m = sculpt(L, [...le, ...ri.reverse()], OBS, { bevel: 3, base: 0.56 + d - (far ? 0.12 : 0), contrast: 0.62, spec: s > 0, specAt: 0.86 });
    let kk = 0, next = 5; for (let i = 0; i + 1 < Pq.length; i++) { const a = Pq[i], b = Pq[i + 1], l = len(sub(b, a)), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-u[1] * s, u[0] * s];
      for (; next < l; next += 5 + kk * 1.3, kk++) { const c = add(a, u, next), w = lerp(hw[i], hw[i + 1], next / l); line(L, add(c, n, w), add(c, n, w * 0.2), OBS[0], m); if (s > 0) line(L, add(add(c, n, w), u, 1), add(add(c, n, w * 0.5), u, 1), OBS[6], m); } next -= l; }
  }));
  // the jaw: its own plane, dropping; the fire in the mouth behind the teeth
  F.part((L) => { const jx = turn * 4;
    if (jaw > 2) { const m = new Img(L.w, L.h); m.poly([P(-15 + jx, 12), P(15 + jx, 12), P(13 + jx, 16 + jaw), P(-13 + jx, 16 + jaw)], ON); for (let y = F.oy + 12; y < F.oy + 18 + jaw; y++) for (let x = F.ox - 15 + jx; x <= F.ox + 15 + jx; x++) if (m.a(x, y)) L.px(x, y, VF[y - F.oy - 12 < 3 ? 2 : y - F.oy - 12 < jaw * 0.6 ? 4 : 5]); }
    both((s, d) => facet(L, [[0, 15 + jaw], [16, 12 + jaw], [22, 2 + jaw * 0.5], [17, 22 + jaw], [5, 33 + jaw], [0, 34 + jaw]].map(([x, y]) => P(s * x * wf(s) + jx, y)), 0.5 + d, { bevel: 2 }));
    for (const [x, l, w] of [[-9, 8, 2.4], [-1, 4, 1.6], [8, 7, 2.2]]) if (jaw > 4) L.poly([P(x - w + jx, 16 + jaw), P(x + w + jx, 16 + jaw), P(x + jx, 16 + jaw - Math.min(l, jaw - 2))], OBS[5]);   // the lower fangs
  });
  // the face: brow, cheeks, the ridge of the nose, the sockets; an old break down his left brow (it is his face)
  F.part((L) => {
    both((s, d) => { const m = facet(L, S(s, [[0, -34], [16, -32], [24, -18], [26, -4], [20, 8], [15, 13], [0, 13]]), 0.62 + d, { bevel: 3 });
      facet(L, S(s, [[5, -6], [22, -12], [25, -2], [19, 8], [9, 10]]), 0.8 + d, { bevel: 1.6 });   // the cheek
      facet(L, S(s, [[4, -24], [18, -28], [22, -20], [6, -15]]), 0.3 + d, { bevel: 1, spec: false });   // the brow's overhang
      if (s > 0) ripples(L, m, S(1, [[22, -30]])[0], 6, 2, 200, 280);
      L.poly(S(s, [[5, -13], [19, -19], [21, -12], [8, -7]]), OBS[0]);   // the socket: a slant of dark with the fire in it
      if (eyes < 3) { L.poly(S(s, [[8, -12], [18, -16.6], [19, -12.6], [10, -9]]), VF[eyes ? 4 : 3]); L.poly(S(s, [[11, -12.4], [17, -15], [17.6, -12.6], [12, -10.4]]), VF[eyes ? 5 : 4]); }
      else { const a = S(s, [[7, -10], [19, -15], [13, -12], [10, -4]]); line(L, a[0], a[1], OBS[2]); fissure(L, [a[2], a[3]], 2, 0); }
    });
    facet(L, [P(tx, -22), P(4 + tx * 1.4, -6), P(5 + tx * 1.5, 6), P(tx * 1.5, 10), P(-5 + tx * 1.5, 6), P(-4 + tx * 1.4, -6)], 0.86, { bevel: 1.4 });   // the nose
    for (const [x, l, w] of [[-13, 10, 2.6], [-7, 4, 1.6], [-2, 3, 1.4], [4, 5, 1.8], [12, 11, 2.8]]) L.poly([P(x - w + tx, 12), P(x + w + tx, 12), P(x + (x < 0 ? 0.6 : -0.6) + tx, 12 + (jaw > 2 ? l : 3))], OBS[x > 0 ? 6 : 5]);   // the upper fangs
    engrave(L, S(-1, [[9, -33], [12, -24], [8, -16], [11, -6]]), OBS, null, { dark: 0, light: 5 });
    // the crown sunk into the brow: a gilt band with three points
    sculpt(L, [P(-19 * wf(-1) + tx, -31), P(tx, -27), P(19 * wf(1) + tx, -31), P(18 * wf(1) + tx, -37), P(tx, -33), P(-18 * wf(-1) + tx, -37)], GD, { bevel: 1.4, base: 0.5, contrast: 0.5, spec: true });
    for (const x of [-13, 0, 13]) { const xx = x * (x < 0 ? wf(-1) : wf(1)) + tx; sculpt(L, [P(xx - 4, -33 - (x ? 2 : 0)), P(xx, -47 - (x ? 0 : 5)), P(xx + 4, -33 - (x ? 2 : 0))], GD, { bevel: 1.2, base: x < 0 ? 0.36 : 0.56, spec: x >= 0 }); }
    L.rect(F.ox - 1 + tx, F.oy - 33, 3, 3, VF[3]); L.px(F.ox + tx, F.oy - 33, VF[5]);
  }, { sep: INK });
  if (eyes === 2) { const L = F.layer(); for (const s of [-1, 1]) { L.poly(S(s, [[19, -15], [40, -27], [36, -19], [52, -21], [36, -14], [30, -9]]), VF[3]); L.poly(S(s, [[20, -14], [36, -22], [32, -16]]), VF[5]); } F.img.blit(L, 0, 0, { under: true }); }
  if (crk) {   // the mask is SPLIT: one break down it along its planes (crown, brow, cheekbone, jaw hinge), what lies outside the break dropped a pixel or two, the break itself a dark cleft with a lit lip and an ember in its depth; lesser cracks on the other cheek
    const main = S(-1, [[5, -44], [8, -31], [14, -21], [23, -12], [27, -2], [24, 9], [27, 20]]);
    split(F.img, main, crk > 1 ? 3 : 2); cleft(F.img, main, 3, 0.26, 0.66);
    cleft(F.img, S(1, [[21, -11], [30, -5], [39, -8]]), 2, 0.2, 0.5); cleft(F.img, S(1, [[27, 7], [23, 15]]), 2, 2, 2);
    if (crk > 1) { cleft(F.img, S(1, [[10, -35], [14, -25], [12, -16]]), 2, 0.4, 0.8); cleft(F.img, S(1, [[36, -25], [48, -36], [53, -50]]), 2, 2, 2); }
  }
  rim(F.img, { up: 1, peak: true, keep: (c) => isFire(c) || GD.includes(c) }); despeckle(F.img, { keep: (c) => isFire(c) || c === GD[5] || c === OBS[0] }); F.finish();
  return F;
}
// what lies left of a break (a polyline running down the image) is carried down by off px inside its own outline
function split(img, pts, off) {
  const w = img.w, h = img.h, src = img.d.slice(), xAt = (y) => { if (y <= pts[0][1]) return pts[0][0]; for (let i = 0; i + 1 < pts.length; i++) if (y <= pts[i + 1][1]) return lerp(pts[i][0], pts[i + 1][0], (y - pts[i][1]) / Math.max(1, pts[i + 1][1] - pts[i][1])); return pts[pts.length - 1][0]; };
  for (let y = off; y < h; y++) { const xb = Math.round(xAt(y)); for (let x = 0; x < xb && x < w; x++) { const here = src[y * w + x], up = src[(y - off) * w + x]; if (here >>> 24 && up >>> 24) img.d[y * w + x] = up; } }
}
// a cleft in the glass: dark, a lit lip on its lower side, an ember along part of it (from..to along its length)
function cleft(img, pts, wd, from, to) {
  let L0 = 0; for (let i = 0; i + 1 < pts.length; i++) L0 += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); let run = 0;
  const put = (x, y, c) => { if (x >= 0 && y >= 0 && x < img.w && y < img.h && img.d[y * img.w + x] >>> 24) img.d[y * img.w + x] = c; };
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))), steep = Math.abs(b[0] - a[0]) <= Math.abs(b[1] - a[1]), seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)), u = (run + seg * k / n) / L0, hot = u >= from && u <= to;
      for (let j = 0; j < wd; j++) put(steep ? x + j : x, steep ? y : y + j, hot && j === (wd > 2 ? 1 : 0) ? VF[hot && Math.abs(u - (from + to) / 2) < (to - from) * 0.22 ? 4 : 2] : OBS[0]);
      put(steep ? x + wd : x, steep ? y : y + wd, OBS[5]); }
    run += seg; }
}
// the head split down its old break: each half alone (the giant's end)
export function headHalf(s) { const H = head(15, 3, 2, 0), F = new Frame(H.img.w, H.img.h, H.ox, H.oy); for (let y = 0; y < H.img.h; y++) for (let x = 0; x < H.img.w; x++) { const cut = H.ox - 5 + Math.round(Math.sin(y * 0.4) * 3 + (y - H.oy) * 0.12); if ((s < 0) === (x < cut)) F.img.px(x, y, H.img.get(x, y)); } return F; }
// ---------------------------------------------------------------- the hands (the right one; its origin where it meets the floor)
// a finger: a chain of shards, each in its own snapped frame, a knuckle between, the last a claw with a hot edge
function finger(L, root, angs, lens, w0, v) {
  let o = root, w = w0; const caps = [];
  angs.forEach((a, i) => { const J = joint(o, a, 3), l = lens[i], w1 = w * 0.8, last = i === angs.length - 1;
    const m = facet(L, J.pts(last ? [[-1, -w / 2], [l * 0.5, -w1 / 2], [l + 5, 0.8], [l * 0.5, w1 / 2], [-1, w / 2]] : [[-1, -w / 2], [l, -w1 / 2], [l + 1.6, 0], [l, w1 / 2], [-1, w / 2]]), v + (last ? 0.1 : i ? 0.04 : 0), { bevel: 1.5 });
    if (last) { line(L, J.at(l * 0.5, -w1 / 2 + 0.5), J.at(l + 4, 0.6), VF[4], m); line(L, J.at(l * 0.7, -w1 / 2 + 1.6), J.at(l + 2, 1.2), VF[2], m); }
    caps.push([o, w]); o = J.at(l, 0); w = w1; });
  caps.forEach(([q, ww], i) => { if (i) dome(L, (M) => M.ellipse(q[0], q[1], ww / 2 + 0.6, ww / 2 + 0.6, ON), q, [1, 0], [0, 1], ww / 2 + 0.8, ww / 2 + 0.8, OBS.slice(1), { spec: false }); });
}
const HANDS = {
  open0: { palm: [[-20, -80], [18, -82], [23, -54], [16, -45], [-16, -45], [-23, -56]], f: [[-15, -47, [-14, -9, -2]], [-5, -45, [-5, -2, 3]], [6, -45, [5, 2, -3]], [16, -47, [15, 9, 3]]], th: [-22, -60, [-56, -24]] },
  open1: { palm: [[-20, -80], [18, -82], [23, -54], [16, -45], [-16, -45], [-23, -56]], f: [[-15, -47, [-18, -4, 10]], [-5, -45, [-7, 2, 12]], [6, -45, [7, -2, -12]], [16, -47, [19, 4, -10]]], th: [-22, -60, [-64, -14]] },
  clench: { palm: [[-21, -72], [19, -74], [24, -44], [17, -34], [-17, -34], [-24, -46]], f: [[-15, -36, [-10, 28, 96]], [-5, -34, [-3, 24, 92]], [6, -34, [3, -24, -92]], [16, -36, [10, -28, -96]]], lens: [13, 10, 8], th: [-23, -50, [-40, 30]] },
};
export function hand(kind, crk = 0) {
  const F = new Frame(180, 150, 90, 134), P = (x, y) => [F.ox + x, F.oy + y], sq = kind === 'squash', lying = kind === 'flat' || kind === 'limp', lp = kind === 'limp', ky = lp ? -17 : -24, wy = lp ? -30 : -42;
  if (kind === 'fist' || sq) {
    // the fist, knuckles down: the back of the hand with its tendons, the first joints of four fingers as four unlike
    // faces with dark between them, the knuckles cut as wedges (not balls), the thumb locked across; squashed on the
    // floor it is lower and wider and the knuckles splay
    const w = sq ? 1.16 : 1, hh = sq ? 0.84 : 1, X = (x) => x * w, Y = (y) => y * hh;
    F.part((L) => {
      const m = facet(L, [P(X(-24), Y(-60)), P(X(22), Y(-62)), P(X(28), Y(-34)), P(X(25), Y(-26)), P(X(-25), Y(-26)), P(X(-29), Y(-36))], 0.5, { bevel: 3.4 }); ripples(L, m, P(X(22), Y(-60)), 8, 3, 220, 300); sheen(L, m, P(X(-10), Y(-56)), P(X(-2), Y(-32)));
      for (const x of [-12, -1, 10]) line(L, P(X(x), Y(-56)), P(X(x * 1.1), Y(-30)), OBS[1], m);   // the tendons
      [[-24, -13, 0.46, 15], [-12, -1, 0.56, 17], [0, 11, 0.62, 18], [12, 24, 0.5, 15]].forEach(([x0, x1, v, d], i) => {
        facet(L, [P(X(x0 + 0.6), Y(-27)), P(X(x1 - 0.6), Y(-27)), P(X(x1 - 0.2), Y(-27 + d * 0.62)), P(X(x0 + 1), Y(-27 + d * 0.62))], v, { bevel: 1.4 });            // the first joint
        facet(L, [P(X(x0 + 1), Y(-27 + d * 0.62)), P(X(x1 - 0.2), Y(-27 + d * 0.62)), P(X(x1 - 1.4), Y(-27 + d) + (sq ? 1 : 0)), P(X((x0 + x1) / 2 - 1), Y(-27 + d) + 4), P(X(x0 + 1.6), Y(-27 + d))], v - 0.16 + (i === 2 ? 0.08 : 0), { bevel: 1.2 }); });   // the knuckle, a wedge with its edge down
      facet(L, [P(X(-32), Y(-36)), P(X(-14), Y(-33)), P(X(-3), Y(-23)), P(X(-9), Y(-16)), P(X(-22), Y(-19)), P(X(-31), Y(-25))], 0.68, { bevel: 2 });   // the thumb
      line(L, P(X(-27), Y(-27)), P(X(-9), Y(-21)), OBS[1]);
    });
  } else if (lying) {
    // lying on the flags PALM DOWN (flat: pressed there; limp: slack): the wrist up and back toward the arm, the back of
    // the hand sloping down to a ridge of knuckles, four fingers along the floor and splayed, the thumb before it
    F.part((L) => { const m = facet(L, [P(-38, wy + 8), P(-30, wy - 4), P(-8, wy - 2), P(14, ky - 4), P(20, ky + 4), P(16, -5), P(-28, -4), P(-40, -14)], 0.5, { bevel: 3.2 }); ripples(L, m, P(-10, wy), 8, 3, 220, 300); sheen(L, m, P(-24, wy + 2), P(-6, -10));
      for (const [x0, y0, x1, y1] of [[-22, wy + 4, 8, ky + 1], [-28, wy + 12, 4, ky + 9], [-30, wy + 20, 2, -8]]) line(L, P(x0, y0), P(x1, y1), OBS[1], m);
      for (const [x, y] of [[13, ky - 1], [16, ky + 6], [15, -11]]) facet(L, [P(x - 4, y - 3), P(x + 3, y - 2), P(x + 4, y + 3), P(x - 3, y + 3)], 0.72, { bevel: 1.2 }); });
    F.part((L) => { [[15, ky + 1, [70, 66, 56]], [18, ky + 7, [80, 74, 62]], [17, -11, [88, 82, 68]], [10, -6, [96, 88, 74]]].forEach(([x, y, a], i) => finger(L, P(x, y), lp ? a.map((q, j) => q - j * 12 + 6) : a, [15 - i, 12, 9], 8.4, 0.44 + i * 0.05));
      finger(L, P(-10, -6), lp ? [84, 60] : [98, 80], [13, 11], 9.2, 0.54); }, { sep: INK });
    // the cuff, tilted up the wrist toward the arm
    F.part((L) => { sculpt(L, [P(-45, wy + 13), P(-34, wy - 9), P(-27, wy - 6), P(-38, wy + 16)], GD, { bevel: 1.6, base: 0.5, contrast: 0.5, spec: true }); const q = R(P(-36, wy + 4)); L.rect(q[0], q[1] - 1, 2, 3, GD[1]); });
    if (crk) fissure(F.img, [P(-26, wy + 6), P(-8, ky + 2), P(6, ky + 8)], 2);
  } else {
    const H = HANDS[kind], lens = H.lens || [17, 14, 12];
    F.part((L) => { const m = facet(L, H.palm.map(([x, y]) => P(x, y)), 0.5, { bevel: 3.4 }); const c = H.palm[1]; ripples(L, m, P(c[0], c[1]), 8, 3, 220, 300);
      for (let i = 0; i < 4; i++) { const q = H.f[i]; line(L, P(q[0], q[1] - 3), P(q[0] * 0.7, (H.palm[0][1] + q[1]) / 2), OBS[1], m); } });   // the tendons on the back of the hand
    F.part((L) => { H.f.forEach(([x, y, a], i) => finger(L, P(x, y), a, lens, 9, 0.44 + i * 0.05)); finger(L, P(H.th[0], H.th[1]), H.th[2], [15, 13], 10, 0.54); }, { sep: INK });
  }
  // the cuff: the Lord's gilt vambrace rim, fused to the glass
  const fist = kind === 'fist' || sq, top = lying ? wy : fist ? (sq ? -50 : -60) : HANDS[kind].palm[0][1], hw = lying ? 0 : fist ? (sq ? 26 : 23) : Math.abs(HANDS[kind].palm[0][0]) - 1;
  if (!lying) F.part((L) => { sculpt(L, [P(-hw, top - 6), P(hw - 1, top - 8), P(hw, top), P(-hw - 1, top + 2)], GD, { bevel: 1.6, base: 0.5, contrast: 0.5, spec: true }); for (const x of [-hw * 0.5, 0.2 * hw]) { const q = R(P(x, top - 3)); L.rect(q[0], q[1] - 1, 2, 3, GD[1]); } });
  if (crk && !lying) { fissure(F.img, [P(4, top + 4), P(2, top + 16), P(8, top + 26)], 2); fissure(F.img, [P(-12, top + 8), P(-14, top + 22)], 2); }
  clipRow(F.img, F.oy + 1); rim(F.img, { up: 1, peak: true, keep: (c) => isFire(c) || GD.includes(c) }); despeckle(F.img, { keep: (c) => isFire(c) || c === OBS[0] || c === OBS[6] }); F.finish();
  F.wrist = lying ? -wy + 4 : -(top - 7); return F;
}
// a shard of his arm, lying along rig angle a (24 headings): a long flake of the glass, a ridge down it, one face to
// the light; it tapers from a stepped, broken root to a spur (no two sizes of a shape): 0 the upper arm's great flake, 1 a
// lesser one, 2 a splinter
export function shard(size, a) {
  const [l, w, w1] = [[64, 12, 7], [46, 9, 4.4], [26, 5.4, 0.8]][size], F = new Frame(l + 26, l + 26, (l + 26) >> 1, (l + 26) >> 1), J = joint([F.ox, F.oy], a, 0), h = l / 2;
  F.part((L) => {   // it narrows from its root (-h) to its far end; the root is broken in two unlike steps, the far end a spur
    const m = facet(L, J.pts([[-h, -w * 0.2], [-h * 0.82, -w], [-h * 0.3, -w * 0.94], [h * 0.3, -w1 * 1.05], [h * 0.8, -w1 * 0.6], [h, w1 * 0.15], [h * 0.62, w1], [h * 0.1, (w + w1) * 0.5], [-h * 0.5, w * 0.9], [-h * 0.74, w * 0.5], [-h * 0.9, w * 0.7], [-h * 1.02, w * 0.25]]), 0.5, { bevel: 2 });
    facet(L, J.pts([[-h * 0.82, -w], [-h * 0.3, -w * 0.94], [h * 0.3, -w1 * 1.05], [h * 0.36, -w1 * 0.2], [-h * 0.7, -w * 0.1]]), J.n[1] > 0 ? 0.22 : 0.8, { bevel: 1, spec: J.n[1] <= 0 });
    line(L, J.at(-h * 0.8, -w * 0.05), J.at(h * 0.86, w1 * 0.1), OBS[6], m);
    if (size === 0) { fissure(L, [J.at(-h * 0.2, w * 0.2), J.at(h * 0.16, w * 0.5)], 2); line(L, J.at(-h * 0.98, w * 0.1), J.at(-h * 0.84, w * 0.6), VF[2], m); }
    if (size === 1) line(L, J.at(h * 0.5, -w1 * 0.8), J.at(h * 0.9, 0), VF[3], m);
  });
  rim(F.img, { keep: isFire }); F.finish(); return F;
}
// the pieces the trunk breaks into when he dies (each alone, its origin at its middle): two breast slabs, two
// shoulders, the keel with what is left of the heart, a belly plate
export function fragment(i) {
  const T = torso('die1', 2), boxes = [[20, -108, 60, 52], [-80, -108, 60, 52], [70, -168, 64, 96], [-128, -150, 62, 80], [-14, -150, 28, 100], [-50, -52, 100, 34]][i], F = new Frame(boxes[2] + 4, boxes[3] + 4, (boxes[2] + 4) >> 1, (boxes[3] + 4) >> 1);
  for (let y = 0; y < boxes[3]; y++) for (let x = 0; x < boxes[2]; x++) { const jag = Math.round(Math.sin((x + i * 7) * 0.5) * 2 + Math.sin(y * 0.4 + i) * 2); if (x < 3 + jag || y < 3 + jag || x > boxes[2] - 4 + jag || y > boxes[3] - 4 + jag) continue; const c = T.img.get(T.ox + boxes[0] + x - 10, T.oy + boxes[1] + y + 30); if (c >>> 24) F.img.px(x + 2, y + 2, c); }
  return F;
}
// what the gaze leaves where it has passed: the flags burnt black, a seam still red in them (no flame: it is spent)
export function scorch(f) { const F = new Frame(30, 10, 15, 8); F.part((L) => { L.poly([[2, 8], [7, 5 - f], [15, 4], [24, 5 + f], [28, 8]], OBS[1]); L.poly([[6, 8], [10, 6], [19, 6], [23, 8]], OBS[0]); L.rect(10 + f * 4, 7, 4, 1, VF[1]); L.rect(13 - f * 2, 5, 2, 2, VF[f ? 2 : 1]); }); return F; }
// ---------------------------------------------------------------- the black glass he casts
// a lance of it flying along rig angle a (16 headings): a long flake, a ridge down it, the fore-edge alight
export function lance(a) {
  const F = new Frame(44, 44, 22, 22), J = joint([22, 22], a, 0);
  F.part((L) => { const m = facet(L, J.pts([[-13, 0], [-6, -3.6], [6, -3], [16, 0], [6, 3], [-6, 3.6]]), 0.56, { bevel: 1.4, spec: true }); line(L, J.at(-10, 0), J.at(14, 0), OBS[6], m); const es = J.n[1] < 0 ? 1 : -1; line(L, J.at(-4, es * 3), J.at(15, es * 0.4), VF[4], m); line(L, J.at(2, es * 2), J.at(15, es * 0.2), VF[5], m);
    L.poly(J.pts([[-13, -2], [-20, -0.6], [-13, 1.6]]), VF[3]); L.poly(J.pts([[-13, -1], [-17, -0.2], [-13, 1]]), VF[5]); });
  rim(F.img, { keep: isFire }); F.finish(); return F;
}
// what stands of it in the floor: shards[[x, lean (deg), height, half-width]], the tallest in the middle
function shards(F, list, o = {}) {
  const fy = F.oy;
  F.part((L) => { list.forEach(([x, lean, h, w], i) => { const J = joint([F.ox + x, fy + 2], 180 - lean, 2), v = 0.42 + (i % 3) * 0.1 + (o.lit ? 0.14 : 0);
      const m = facet(L, J.pts([[0, -w], [h * 0.5, -w * 0.86], [h, -0.6], [h * 0.62, w * 0.7], [0, w]]), v, { bevel: 1.6, spec: true });
      line(L, J.at(2, -w * 0.2), J.at(h - 2, -0.4), OBS[o.lit ? 6 : 5], m);
      if (i === 0) ripples(L, m, J.at(h * 0.4, w), 5, 3, 140, 230);
      if (o.lit) { line(L, J.at(h * 0.2, -w + 1), J.at(h, -0.6), VF[5], m); line(L, J.at(h * 0.2, -w + 2), J.at(h - 3, 0), VF[3], m); }
      else if (i % 2 === 0) vein(L, J.at(3, 0), 180 - lean + 8, h * 0.5, m, 60 + i, { fork: false, jag: 40 }); }); });
  // the flags it came up through: a lip of broken stone at its foot
  F.part((L) => { const x0 = Math.min(...list.map((q) => q[0] - q[3])), x1 = Math.max(...list.map((q) => q[0] + q[3])); for (let x = x0 - 6; x <= x1 + 6; x++) { const e = Math.min(x - (x0 - 6), x1 + 6 - x), h = Math.min(4, 1 + Math.floor(e / 3)) - (hash(x >> 1, 7, 2) < 0.3 ? 1 : 0); for (let j = 0; j < h; j++) L.px(F.ox + x, fy - j, j === h - 1 ? ST[4] : ST[2]); } });
  clipRow(F.img, fy + 1); rim(F.img, { keep: isFire }); despeckle(F.img, { keep: isFire });
}
export function spike(v, o = {}) { const F = new Frame(70, 80, 35, 72); shards(F, v ? [[2, 6, 50, 6.4], [-11, -22, 30, 4.6], [13, 30, 24, 4]] : [[-1, -8, 54, 6.6], [11, 20, 32, 4.8], [-13, -34, 22, 4]], o); if (o.k) F.img = crumble(F.img, o.k, F.oy + 1, { seed: 3 + v, cell: 7, spread: 26 }); F.finish(); return F; }
export function crown(o = {}) { const F = new Frame(120, 100, 60, 90); shards(F, [[0, -3, 68, 8], [-19, -20, 50, 6.6], [20, 17, 54, 7], [-36, -40, 32, 5], [37, 36, 30, 5]], o); if (o.rise) { const im = new Img(F.w, F.h); im.blit(F.img, 0, Math.round(68 * (1 - o.rise))); F.img = clipRow(im, F.oy + 1); } if (o.k) F.img = crumble(F.img, o.k, F.oy + 1, { seed: 9, cell: 9, spread: 40 }); F.finish(); return F; }
export function chip(k) { const s2 = [5, 8, 10, 13][k], F = new Frame(s2 + 8, s2 + 8, (s2 + 8) >> 1, (s2 + 8) >> 1), sh = [[[0, 0.4], [0.5, 0], [1, 0.3], [0.6, 1]], [[0, 0.7], [0.2, 0], [0.5, 0.2], [1, 1], [0.4, 0.8]], [[0, 0.2], [1, 0], [0.7, 0.5], [0.9, 1], [0.2, 0.6]], [[0.1, 0], [0.5, 0.1], [1, 0.9], [0.6, 1], [0, 0.5]]][k]; F.part((L) => { const m = facet(L, sh.map(([x, y]) => [4 + x * s2, 4 + y * s2 * (k === 1 ? 0.6 : 1)]), 0.6, { bevel: 1.2, spec: true }); if (k > 1) line(L, [4 + s2 * 0.2, 4 + s2 * 0.6], [4 + s2 * 0.8, 4 + s2 * 0.9], VF[4], m); }); F.finish(); return F; }
export function glint(f) { const img = new Img(17, 17), a = f ? 8 : 5; img.rect(8 - a, 8, a * 2 + 1, 1, VF[4]); img.rect(8, 8 - a, 1, a * 2 + 1, VF[4]); img.rect(7, 7, 3, 3, VF[5]); img.rect(6, 8, 5, 1, VF[5]); img.rect(8, 6, 1, 5, VF[5]); return img; }
// a tongue of his fire let go in the air (the rift's sparks, the burst's): three shapes
export function mote(k) { const img = new Img(8, 10); const g = [['..3...', '.343..', '.3543.', '..343.', '...3..'], ['.3....', '.34...', '3453..', '.343..', '..3...', '..3...'], ['..33..', '.3443.', '.3453.', '..33..']][k]; g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') img.px(x + 1, y + 1, VF[+ch]); })); return img; }

// ---------------------------------------------------------------- the throne, and the sword standing by itself
const SIG = ['.3.3.3.', '.3.3.3.', '.34343.', '..454..', '.34443.', '...4...', '..343..'];
export function throne(broken = false) {
  const F = new Frame(150, 200, 75, 190), P = (x, y) => [F.ox + x, F.oy + y];
  const st = (L, pts, v, o = {}) => sculpt(L, pts, ARM.slice(1), { bevel: o.bevel ?? 2.4, base: v, contrast: 0.5, spec: o.spec });
  F.part((L) => {
    if (!broken) {
      // the back: a tall panel under a pointed gable, two horned finials, the cushion with his sigil in a gilt frame
      for (const s of [-1, 1]) { const cl = [[34, -150], [44, -160], [48, -174], [42, -186]], hw = [5, 4.4, 3.2, 0.6], Pq = cl.map(([x, y]) => P(s * x, y)), le = [], ri = []; Pq.forEach((q, i) => { const a = Pq[Math.max(0, i - 1)], b = Pq[Math.min(3, i + 1)], dd = sub(b, a), l = len(dd) || 1, n = [-dd[1] / l, dd[0] / l]; le.push(add(q, n, hw[i])); ri.push(add(q, n, -hw[i])); }); sculpt(L, [...le, ...ri.reverse()], OBS, { bevel: 2, base: s > 0 ? 0.56 : 0.36, contrast: 0.6, spec: s > 0 }); }
      const back = st(L, [P(-40, -44), P(40, -44), P(40, -146), P(0, -176), P(-40, -146)], 0.42, { bevel: 4 });
      trim(L, back, GD, { w: 2, inset: 5, base: 0.5 });
      const cu = sculpt(L, [P(-28, -52), P(28, -52), P(28, -138), P(0, -160), P(-28, -138)], CLK, { bevel: 5, base: 0.4, contrast: 0.4 });
      for (const [x, y] of [[-16, -70], [0, -70], [16, -70], [-16, -96], [16, -96], [-16, -122], [0, -122], [16, -122]]) { const q = R(P(x, y)); L.rect(q[0], q[1], 2, 2, CLK[1]); L.px(q[0], q[1], CLK[5]); }   // the buttons of the quilting
      inlay(L, cu, (t) => SIG.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') t.rect(F.ox - 7 + x * 2, F.oy - 104 + y * 2, 2, 2, GD[+ch]); })));
    } else {
      // burst: the stump of the back, split, the fire still in its cracks
      const back = st(L, [P(-40, -44), P(40, -44), P(40, -70), P(26, -60), P(16, -84), P(4, -58), P(-10, -76), P(-22, -56), P(-40, -66)], 0.36, { bevel: 3 });
      crack(L, P(6, -46), 180, 20, OBS, back, { glow: VF, seed: 3 }); crack(L, P(-20, -46), 170, 12, OBS, back, { glow: VF, seed: 5 });
    }
    // the seat, the arms with their orbs, the plinth of two steps
    for (const s of [-1, 1]) { st(L, [P(s * 34, -8), P(s * 48, -8), P(s * 48, -66), P(s * 34, -66)], s > 0 ? 0.5 : 0.34, { bevel: 2.4 }); st(L, [P(s * 30, -62), P(s * 52, -62), P(s * 52, -72), P(s * 30, -72)], s > 0 ? 0.6 : 0.44, { bevel: 2, spec: s > 0 });
      if (!broken || s < 0) { const c = P(s * 46, -78); dome(L, (M) => M.ellipse(c[0], c[1], 6, 6, ON), c, [1, 0], [0, 1], 6.2, 6.2, GD, {}); } }
    const seat = st(L, [P(-36, -30), P(36, -30), P(36, -46), P(-36, -46)], 0.46, { bevel: 2.4 }); trim(L, seat, GD, { w: 1.4, base: 0.5, only: (x, y) => y < F.oy - 42 });
    sculpt(L, [P(-30, -44), P(30, -44), P(28, -50), P(-28, -50)], CLK, { bevel: 2, base: 0.5, contrast: 0.4 });
    const p1 = st(L, [P(-52, 0), P(52, 0), P(52, -12), P(-52, -12)], 0.4, { bevel: 2.4 }); trim(L, p1, GD, { w: 1.4, base: 0.46, only: (x, y) => y < F.oy - 9 });
    st(L, [P(-44, -10), P(44, -10), P(44, -32), P(-44, -32)], 0.34, { bevel: 2.4 });
  });
  clipRow(F.img, F.oy + 1); rim(F.img, { up: 1, keep: (c) => isFire(c) || GD.includes(c) }); F.finish(); return F;
}
// the sword left standing in the floor (the origin is where the blade goes in): fire 2 alight, 1 low, 0 out
export function swordStill(fire) {
  const F = new Frame(60, 130, 30, 118), L101 = LD.GRIP + LD.BLADE;
  F.part((L) => lordSword(L, { b: [F.ox, F.oy + 5 - L101], a: 0 }, { fire, fl: fire, edge: -1 }));
  clipRow(F.img, F.oy + 1);
  { const L = F.layer(), x = F.ox, y0 = F.oy; for (const side of [-1, 1]) { const w = side > 0 ? 7 : 5, h = side > 0 ? 4 : 3; for (let i = 0; i < w; i++) { const hh = Math.round(h * (1 - (i / w) ** 1.4)); for (let j = 0; j < hh; j++) L.px(x + side * (4 + i), y0 - 1 - j, j === hh - 1 ? ST[4] : side > 0 ? ST[3] : ST[1]); } } F.img.blit(L, 0, 0); }
  rim(F.img, { up: 1, keep: (c) => isFire(c) || GD.includes(c) }); F.finish(); return F;
}

if (process.argv[1] && process.argv[1].endsWith('_spire_unbound.mjs')) {
  const out = process.argv[2] || '/tmp/out/unbound.png', sc = +(process.argv[3] || 1), W = 1500, H = 900, im = new Img(W, H); im.rect(0, 0, W, H, 0xff502a3a);
  const put = (F, x, y) => { const g = F.img || F; im.blit(g, x - (F.ox ?? (g.w >> 1)), y - (F.oy ?? g.h - 1)); };
  const body = (key, x, y, crk, tn, hk) => { const sk = skirt(0); put(torso(key, crk), x, y); im.blit(sk, x - (sk.w >> 1), y + 60 - sk.h); put(head(hk || 0, 1, crk, tn || 0), x, y - 126 + (TRUNK[key].hunch || 0)); };
  body('idle0', 180, 290, 0, 0); body('slamL0', 500, 290, 0, -1); body('slamL1', 820, 290, 0, -1); body('gaze0', 1140, 290, 0, 1, 3);
  body('haul0', 180, 560, 0, 0); body('roar0', 500, 560, 1, 0, 14); body('blind1', 820, 560, 1, 0, 8); body('die1', 1140, 560, 2, 0, 15);
  let x = 20; for (const k of ['open0', 'clench', 'fist', 'squash', 'flat', 'limp']) { put(hand(k, k === 'limp' ? 1 : 0), x + 70, 720); x += 150; }
  for (let i = 0; i < 24; i += 3) { put(shard(0, i * 15), 960 + (i / 3) * 62, 690); put(shard(1, i * 15 + 15), 960 + (i / 3) * 62, 760); put(shard(2, i * 15), 960 + (i / 3) * 62, 800); }
  for (let i = 0; i < 6; i++) put(fragment(i), 60 + i * 110, 880); put(headHalf(-1), 760, 890); put(headHalf(1), 900, 890);
  for (let f = 0; f < 2; f++) put(scorch(f), 1040 + f * 40, 880); for (let f = 0; f < 3; f++) put(burn(f), 1140 + f * 34, 880); for (let k = 0; k < 4; k++) put(chip(k), 1260 + k * 24, 870);
  put(throne(false), 1380, 890); put(crown(), 1280, 800);
  im.save(out, sc); console.log(out);
}
