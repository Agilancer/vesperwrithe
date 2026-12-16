// The Hell Knight (kind `hellknight`, atlas foe_demons) on the plate rig (tools/art/foes/_plate.mjs). What the keep let
// in: black plate forged in the pit, and in it no man but a body of coals that shows through every joint and seam. A
// flat-topped great helm with a sight like a furnace door and a ram's horn curled low at each side of it, great
// pauldrons, and a greatsword of black iron whose edge is kept red-hot. Too heavy to stagger: a blow only makes the
// coals flare. He heaves the sword up behind the helm, brings it over the top in a full arc and bites the floor with it
// (where the runtime lets the fire run on along the stone: the wave is the family's own, tools/art/foes/demons.mjs).
// Dying, the coals gutter and the plate falls in on itself as the fire goes out, into a heap of cooling ash and smoke.
// Bones are the hero's grown by a twelfth. Clips are the old ones' to the tick, in the elements' own form (`meta`
// beside the frames; src/foes/demons.js reads them).
import { plateRig, f, add, sub, len, perp, unit, lerp, clamp, local, blend, litSide, bayer, L2, LE } from './_plate.mjs';
import { FOES_ELEMENTS, ARMS, PHOBOS } from '../palette.mjs';

const HL = PHOBOS.black, HF = FOES_ELEMENTS.hellfire, HN = ARMS.horn, ASH = PHOBOS.ash, K = 1.08, WIDE = 1.34;

// ---- the coals. A seam's tone by how deep in the fire it lies (lvl 0 its lip, 1 its middle, 2 its heart) and how the
// fire burns (heat 0 as he stands; +1 and +2 the flare of a blow or a wind-up; -1, -2 guttering; -9 out). A seam never
// passes HF[3]; only the sight reaches HF[4], and only in a flare, so he never outshines the hero
const coal = (lvl, heat = 0, cap = 3) => { const i = lvl + heat; return i < 0 ? null : HF[Math.min(i, cap)]; };

// ---- the furnace helm: 0-6 black iron, flat-topped, its face lit; three louvred slits across the face like a furnace
// door, the coals behind them (u v V, hotter toward the front; the eyes' slit the longest), and the gap at the throat
// (n); a ram's horn coiled low on each side (w x y z Z, black horn ridged with dull brown)
const BODY = [
  '.......2344455....',
  '.....12333444455..',
  '....112233344455..',
  '...1112233344455.',
  '...11222333444556',
  '...1122233uuvvVV.',
  '...11222333444556',
  '...112223333uvVV.',
  '...11222333344455',
  '...1122223333uvV.',
  '...111222333344455',
  '....11122233334445',
  '.....1112223333n4.',
  '......011122nnn..',
  '........0011nn...'];
// the ram's horn, pixelled from its spiral: a band rooted at the temple (up front) that goes back over the top, down the
// back, forward under and curls up into its own middle, thinning as it goes; lit along its outer edge where that faces
// the light, a dark groove along its inner one, ridged across
function coil(W, H, cx, cy, o) {
  const rows = Array.from({ length: H }, () => Array(W).fill('.'));
  const P = (s) => { const th = ((o.t0 - s * o.turn) * Math.PI) / 180, r = o.r0 - s * (o.r0 - o.r1); return [cx + r * Math.cos(th), cy + r * Math.sin(th), th]; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let best = 1e9, bs = 0, bo = 0;
    for (let s = 0; s <= 1; s += 0.004) { const [qx, qy, th] = P(s), dx = x + 0.5 - qx, dy = y + 0.5 - qy, d = Math.hypot(dx, dy); if (d < best) { best = d; bs = s; bo = dx * Math.cos(th) + dy * Math.sin(th); } }
    const w = o.w0 - bs * (o.w0 - o.w1); if (best > w / 2) continue;
    const th = P(bs)[2], lit = Math.cos(th) * L2[0] + Math.sin(th) * L2[1];
    const arc = ((bs * o.turn * Math.PI) / 180) * ((o.r0 + o.r1) / 2), ridge = arc % o.rib < 0.9 && bs > 0.08 && bs < 0.85;
    rows[y][x] = bs > 0.9 ? 'z' : bo > w / 2 - 1 ? (lit > 0.25 ? 'Z' : lit > -0.4 ? 'z' : 'x') : bo < -w / 2 + 1 ? 'w' : ridge ? 'x' : lit > 0.3 ? 'z' : 'y';
  }
  return rows;
}
const FURNACE = (() => {
  const G = BODY.map((r) => r.padEnd(18, '.').split(''));
  coil(10, 10, 4.6, 5, { t0: -40, turn: 400, r0: 4.2, r1: 1, w0: 3.4, w1: 1.6, rib: 2.2 }).forEach((row, y) => row.forEach((c, x) => { if (c !== '.') G[y + 5][x] = c; }));
  return { at: [10, 14], shear: 0.16, g: G.map((r) => r.join('').replace(/\.+$/, '')) };
})();
// the sight and the breaths at each heat; out, they are dark holes
const TONE = { p: HF[0], q: HF[1], r: HF[2], s: HF[3], t: HF[4], w: HN[0], x: HN[1], y: HN[2], z: HN[3], Z: HN[4] };
const CH = ['p', 'q', 'r', 's', 't'];
const heatRows = (rows, h) => {
  const at = (lvl, cap, dead) => { const i = lvl + h; return i < 0 ? dead : CH[Math.min(i, cap)]; };
  const m = { u: at(1, 4, 'k'), v: at(2, 4, 'k'), V: at(3, 4, 'k'), m: at(0, 3, 'k'), n: at(0, 2, '1') };
  return rows.map((row) => [...row].map((c) => m[c] ?? c).join(''));
};
// sabatons cut for his foot
const SAB = {
  flat: { at: [2, 2], g: ['.3443.......', '.244551.....', '.23445565...', '.233445566..', '123344556665'] },
  tip: { at: [2, 1], g: ['.343.......', '.24451.....', '.234451....', '.2344515...', '.123345565.', '...1234566.', '.....12345.'] },
  heel: { at: [2, 2], g: ['.343....56', '.24451.56.', '.2344565..', '.233445...', '.12334....'] },
};

// ---- the greatsword, measured from the near fist: the grip runs GRIP back to a disc pommel, the cross sits just past
// the fist, the blade runs BL from the cross to the point. Black iron in two flats and a fuller, the back edge lit or
// dark by the light; the true edge (the side the blow leads with) red-hot, cooling toward the cross
const BL = 33, GRIP = 9, CROSS = 2.4, WLEN = CROSS + BL;
function greatsword(L, h, u, p) {
  const n = perp(u), lit = litSide(n), heat = p.heat ?? 0, cold = heat <= -9;
  local(L, add(h, u, (WLEN - GRIP) / 2), u, n, (WLEN + GRIP) / 2 + 4, (a0, b) => {
    const a = a0 + (WLEN - GRIP) / 2, sl = b * lit;
    if (a < -GRIP - 0.2) { const d = Math.hypot(a + GRIP + 1.6, b); if (d > 1.8) return 0; return HL[sl > 0.4 ? 4 : d > 1.1 ? 1 : 2]; }   // the pommel
    if (a < 0.8) { if (Math.abs(b) > 0.95) return 0; return a < -GRIP + 0.8 ? HL[1] : LE[sl > 0 ? 3 : 2]; }                        // the grip
    if (a < CROSS) { if (Math.abs(b) > 4.6 - Math.max(0, Math.abs(b) - 3) * 0.6) return 0; return HL[a < 1.6 && sl > -0.5 ? 4 : Math.abs(b) > 3.6 ? 2 : 1]; }   // the cross
    const t = a - CROSS; if (t > BL) return 0;
    const hw = t < BL - 9 ? 2.3 : 2.3 * (BL - t) / 9 + 0.3; if (Math.abs(b) > hw) return 0;
    if (b > hw - 0.95) {                                                                              // the heated edge
      if (cold) return HL[sl > 0 ? 4 : 2];
      const lvl = t < 3 ? -1 : t < BL * 0.4 ? 0 : t < BL - 6 ? 1 : 2, c = coal(lvl + 1, heat - 1, 3);
      return c ?? HL[sl > 0 ? 4 : 2];
    }
    if (b < -hw + 0.95) return HL[sl > 0 ? 4 : 1];                                                   // the back edge
    if (Math.abs(b) < 0.5 && t < BL * 0.62) return HL[1];                                             // the fuller
    return HL[sl > 0 ? 3 : 2];
  });
}

// ---- coals in a limb's own joints, on the limb's own layer: the dark of a lame line across a bone (a0..a1 along
// p0 -> p1) takes the fire's tones, the middle of it hotter than where it runs out to the limb's edges; and the crook
// of the joint, the dark along its inside within r of it. The outline's own dark stays, and a coal with no other
// beside it is left dark (no lone pixels): each limb gathers its coals in `acc` and lays them with settle()
const darkOf = (far) => (far ? [HL[0]] : [HL[0], HL[1]]);
const inner = (L, x, y) => L.a(x - 1, y) && L.a(x + 1, y) && L.a(x, y - 1) && L.a(x, y + 1);
function seamBand(acc, L, p0, p1, a0, a1, heat, far, lv = 1) {
  if (heat <= -9) return;
  const u = unit(p0, p1), n = perp(u), dark = darkOf(far), c = add(p0, u, (a0 + a1) / 2);
  local(L, c, u, n, 8, (a, b, x, y) => {
    const aa = a + (a0 + a1) / 2; if (aa < a0 || aa > a1 || !dark.includes(L.get(x, y)) || !inner(L, x, y)) return 0;
    const c2 = coal(Math.abs(b) > 2.2 ? lv - 1 : lv, heat - (far ? 1 : 0)); if (c2) acc.set(x + ',' + y, c2); return 0;
  });
}
function crook(acc, L, q, r, heat, far) {
  if (heat <= -9) return;
  const dark = darkOf(far);
  for (let y = Math.floor(q[1] - r); y <= Math.ceil(q[1] + r); y++) for (let x = Math.floor(q[0] - r); x <= Math.ceil(q[0] + r); x++) {
    const d = Math.hypot(x + 0.5 - q[0], y + 0.5 - q[1]); if (d > r || !dark.includes(L.get(x, y)) || !inner(L, x, y)) continue;
    const c2 = coal(d < r * 0.5 ? 1 : 0, heat - (far ? 1 : 0)); if (c2) acc.set(x + ',' + y, c2);
  }
}
function settle(L, acc) {
  for (const [key, c] of acc) {
    const [x, y] = key.split(',').map(Number); let nb = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && acc.has(x + dx + ',' + (y + dy))) nb++;
    if (nb) L.px(x, y, c);
  }
}
const inside = (a, m, b, d) => { const v = add(sub(a, m), sub(b, m)), l = len(v); return l < 0.3 ? m : add(m, [v[0] / l, v[1] / l], d); };

// ---- the heap he falls into: a low mound of ash `wf` forward and `wb` back of c and `hh` high, lumpy along its top
// (in runs, never a lone pixel), lit from the upper front; a few coals still dying in it
const LUMP = [0, 0.6, 0.9, 0.9, 0.4, -0.2, -0.3, 0.3, 0.8, 1, 0.6, 0, -0.4, -0.2, 0.5, 0.9, 0.7, 0.1];
function heap(L, T, o) {
  const c = T([o.x, 0]), fy = Math.round(c[1]), hh = o.h, cx = c[0];
  if (hh < 0.6) return;
  const top = (x) => { const t = (x + 0.5 - cx) / (x + 0.5 > cx ? o.wf : o.wb); if (Math.abs(t) >= 1) return 0; return hh * (1 - t * t) ** 0.6 + LUMP[(((x >> 1) % LUMP.length) + LUMP.length) % LUMP.length] * Math.min(1, hh / 5) * (1 - t * t); };
  for (let x = Math.floor(cx - o.wb); x <= Math.ceil(cx + o.wf); x++) {
    const ht = Math.round(top(x)); if (ht < 1) continue;
    const sl = Math.round(top(x + 1)) - Math.round(top(x - 1)), front = x + 0.5 > cx - o.wb * 0.25;
    for (let j = 0; j < ht; j++) {
      const y = fy - 1 - j, dt = ht - 1 - j;
      const cI = dt < 1 ? (sl <= 0 && front ? 3 : 2) : j < 1 ? 1 : front ? (dt < 3 ? 2 : 1) : 1;
      L.px(x, y, ASH[cI]);
    }
  }
  // the last coals: two-pixel embers in the ash, dimming as it cools
  for (const [dx, dy] of o.embers || []) { const c2 = coal(0, o.heat ?? -1, 2); if (!c2) continue; const x = Math.round(cx + dx), y = fy - dy; if (Math.round(top(x)) > dy && Math.round(top(x + 1)) > dy) { L.px(x, y, c2); L.px(x + 1, y, c2); } }
}
// ---- smoke: a column of soft puffs swelling as they climb and drift back, lit on the side the light falls on and
// dark on the other; it thins only at the top. Drawn after the outline
function smoke(L, q, t, o = {}, under) {
  const h = lerp(o.h0 ?? 8, o.h1 ?? 20, clamp(t)), seen = new Set(), sw = o.drift ?? -3;
  for (let i = 0; i * 2.2 < h; i++) {
    const k = (i * 2.2) / h, cx = q[0] + k * sw + Math.sin(i * 1.3 + t * 3 + (o.seed || 0)) * 0.9 * k, cy = q[1] - 1 - i * 2.2, r = (o.r ?? 1.4) + k * 2;
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r || seen.has(x + ',' + y) || L.a(x, y) || (under && under.a(x, y))) continue;
      if (k > 0.65 && bayer(x, y) < (k - 0.65) * 2.6) continue;
      seen.add(x + ',' + y);
      const lt = (dx * L2[0] + dy * L2[1]) / r;
      L.px(x, y, lt > 0.5 ? ASH[4] : lt > -0.3 ? ASH[3] : ASH[2]);
    }
  }
}

// ---- the blow's smear: the sector the blade swept about his fists, from where it was to where it is, in the blade's
// own black iron and all of it dither: broken over the first third out from the fists, densest (never solid) where
// the blade went, its rim the path of the red-hot edge: iron with a sparse run of fire over its last half
const fanOf = (c, ta, tb, sweep) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  while (a1 < s0) a1 += Math.PI * 2;
  return { c, a0: a1 - s0 > sweep ? a1 - sweep : s0, a1, r1 };
};
function drawFan(L, fn, T, under, floorY) {
  const c = T(fn.c), R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (y >= floorY || under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 3) continue;
    let an = Math.atan2(dy, dx); while (an < fn.a0) an += Math.PI * 2; while (an > fn.a0 + Math.PI * 2) an -= Math.PI * 2;
    const t = (an - fn.a0) / (fn.a1 - fn.a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1.5 && t > 0.3;
    const d = rim ? 0.6 + t * 0.35 : k < 0.34 ? 0.16 * (k / 0.34) * t : k < 0.6 ? (0.1 + 0.26 * k) * t ** 1.2 : (0.26 + 0.44 * k) * t ** 1.1;
    const bv = bayer(x, y); if (bv >= d) continue;
    L.px(x, y, rim ? (t > 0.55 && bv < 0.34 ? HF[t > 0.85 ? 3 : 2] : HL[5]) : d > 0.4 ? HL[5] : HL[4]);
  }
}

const R = plateRig({
  M: HL, k: K, wide: WIDE, rim: 5, armW: 0.92, pauldron: 1.24, farPauldron: 0.9, neck: 0.3,
  helm: { ...FURNACE, pal: { ...TONE, u: HF[1], v: HF[2], V: HF[3], m: HF[0], n: HF[0] } }, sab: SAB,
  stand: { hip: [0, 33], lean: 4, curl: 1, anT: [10, 35], w: 45, both: -4.5, hf: 'fist', fn: [7, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  weapon: greatsword,
  // his limbs are the rig's, with the coals showing at the knee and the elbow
  leg: (L, T, g, lg, far, p) => {
    R.limbs.leg(L, T, g, lg, far, p); const h = p.heat ?? 0, hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), l = len(sub(kn, hp));
    const acc = new Map(); seamBand(acc, L, hp, kn, l - 2.4, l - 1.4, h, far); seamBand(acc, L, kn, an, -0.3, 1.2, h, far); crook(acc, L, inside(hp, kn, an, 2), 2.4, h, far); settle(L, acc);
  },
  arm: (L, T, a, g, far, o) => {
    R.limbs.arm(L, T, a, g, far, o); const h = o.p.heat ?? 0, sh = T(a.sh), el = T(a.el);
    const acc = new Map(); seamBand(acc, L, sh, el, 3.4 * K - 0.5, 3.4 * K + 0.5, h, far, 0); crook(acc, L, inside(sh, el, T(a.hand), 1.6), 2.2, h, far); settle(L, acc);
  },
  // the faulds: two lames and no belt, the coals in the gap under each; the waist, where the breastplate stands off
  // the plackart; the throat, between the breastplate and the gorget
  torso: ({ u, v, df, db, p }) => {
    const S = HL, h = p.heat ?? 0;
    if (u < 5.2) {
      if (u < 0.95) return S[db < 1 ? 0 : df < 1.5 ? 2 : 1];
      const fl = ((5.2 - u) / 2.6) % 1;
      if (fl < 0.34) return db < 1 ? S[0] : coal(df < 1.4 || db < 2.2 ? 0 : 1, h) ?? S[db < 1 ? 0 : 1];
      if (fl > 0.7 && df < 5) return S[df < 1 ? 2 : 3]; return S[db < 1 ? 1 : 2];
    }
    const pk = 7.2 + Math.max(0, v) * 0.32;
    if (u >= pk - 0.9 && u < pk) return S[df < 2.5 ? 4 : 3];
    if (u >= pk && u < pk + 0.8) return db < 1 ? S[0] : coal(df < 1.4 || db < 2.2 ? 0 : 1, h) ?? S[1];
    if (u > 15.9 && u < 16.7) return db < 1 ? S[0] : coal(df < 1.4 ? 0 : 1, h) ?? S[1];
    return undefined;
  },
  front: (L, { T, p }) => { if (p.ash) heap(L, T, p.ash); },
  glow: (L, { F, T, p, g }) => {
    if (p.fan) drawFan(L, p.fan, T, F.img, F.oy);
    for (const s of p.smokes || []) smoke(L, T(s.at === 'neck' ? add(g.neck, g.u2, 1) : s.at), s.t, s, F.img);
  },
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// the helm at each heat, at the angle the rig would choose
const HEATS = [-9, -3, -2, -1, 0, 1, 2];
for (const key of ['level', 'nod', 'back', 'air', 'rest']) for (const h of HEATS) R.HELMS[key + 'h' + h] = { ...R.HELMS[key], g: heatRows(R.HELMS[key].g, h) };
const helmKey = (p) => { const d = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
const withHeat = (A) => { for (const an of Object.values(A)) for (const fr of an.frames) { const h = fr.p.heat ?? 0; if (!fr.p.helm) fr.p.helm = helmKey(fr.p) + 'h' + h; if (fr.p.helmOff && !fr.p.helmOff.k) fr.p.helmOff = { ...fr.p.helmOff, k: 'resth-9' }; } return A; };
const fan = (a, b, sweep) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), sweep);

function anims() {
  // idle: the greatsword held low before him in both fists, its point a hand off the floor; nothing moves but the fire
  // in him, drawing up and settling like a forge's under the bellows
  const idle = { loop: true, frames: [f(16, P({})), f(16, P({ heat: 1, anT: [10, 35.5] })), f(16, P({ heat: -1, hip: [0, 32], anT: [10, 34], ht: 2 }))] };
  // walk: long, heavy steps behind the lowered point, the shoulders rolling over the planted leg; planted feet go back
  // with the floor at 0.313 px a tick (8 ticks a frame: 0 3 5 8 10, as the runtime rounds them)
  const W = { adv: 2.5, x0: 6, lift: [2.6, 4.4, 2.4] }, OFF = [0, 3, 5, 8, 10];
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 5 ? [W.x0 - OFF[j], q[1], q[2]] : q; };
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const move = { loop: true, meta: { speed: 0.313 }, frames: Array.from({ length: 8 }, (_, i) => f(8, P({ hip: [0, 33 + bob[i]], lean: 6 + roll[i] * 3, tw: roll[i], anT: [10 + roll[i] * 2, 35 + bob[(i + 7) % 8]], fn: plant(i), ff: plant(i + 4), ht: i % 4 === 0 ? 3 : 0, heat: i % 4 === 0 ? 1 : 0 }), { adv: 2.5 })) };
  // the blow: the sword comes up off the guard and is hung back behind the helm, both fists over the back of the crown
  // so the sight stays clear, and the coals flare in every seam (the tell, f0-f3); it comes over the top in one full
  // arc as he leans in (f4) and bites the floor at the end of his arms (f5), and stays there (f6); he wrenches it out,
  // the front foot lifting as he steps back (f7), and comes back to the guard
  const a0 = P({ hip: [-1, 33], lean: 0, anT: [9, 50], w: 175, ht: -2, fn: [10, 2.5, -8], heat: 0 });
  const a1 = P({ hip: [-2, 32], lean: -8, curl: -5, tw: -0.6, anT: [-13, 64], w: 312, ht: -5, fn: [12, 0, 0], pz: 0.75, heat: 1 });
  const a2 = P({ hip: [-3, 32], lean: -12, curl: -7, tw: -0.8, anT: [-17, 62], w: 322, ht: -7, fn: [12, 0, 0], pz: 0.75, heat: 1 });
  const a3 = P({ ...a2, anT: [-18, 61], w: 326, ht: -9, heat: 2 });
  const a4 = P({ hip: [0, 32], lean: 6, curl: 2, tw: 0.4, anT: [10, 62], w: 150, ht: -2, fn: [12, 0, 0], ff: [-7, 0.5, 6], heat: 1 });
  const a5 = P({ hip: [3, 27], lean: 28, curl: 8, tw: 0.8, anT: [19, 24.6], w: 45, ht: 8, fn: [12, 0, 0], ff: [-7, 1.5, 18], heat: 1 });
  const a6 = P({ ...a5, hip: [3, 26], lean: 30, anT: [19, 24], ht: 10, ff: [-7, 1, 12], heat: 0 });
  const a7 = P({ hip: [1, 30], lean: 16, curl: 4, tw: 0.4, anT: [13, 30], w: 70, ht: 4, fn: [10, 2.5, -8], ff: [-7, 0, 0], heat: 0 });
  const a8 = { ...mix(a7, GUARD, 0.6), w: 50, fn: GUARD.fn, ff: GUARD.ff, heat: 0 };
  const attack = { loop: false, meta: { hit: [5, 6], box: [4, -64, 46, 64] }, frames: [
    f(8, a0), f(10, a1), f(8, a2), f(4, a3),
    f(3, { ...a4, fan: fan(a3, a4, 1.6) }),
    f(3, { ...a5, fan: fan(a4, a5, 1.4) }),
    f(16, a6), f(10, a7), f(8, a8),
  ] };
  // hurt: he does not give ground; the blow rings on the plate and the coals flare in every seam, the helm rocked
  // back a hair, and settle
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-1, 33], lean: 1, curl: -1, anT: [9, 36], ht: -5, heat: 2 })),
    f(6, P({ hip: [0, 33], lean: 3, anT: [10, 35], ht: -2, heat: 1 })),
  ] };
  // death: the last blow makes the coals blaze white in every seam; then they gutter; the plate, with nothing left
  // burning in it, sinks in on itself as the fire goes out (the sword let fall flat, ash pouring from the joints, smoke
  // from the throat), comes apart (the helm tumbling off the empty gorget) and settles into a heap of cooling ash with
  // the plate half-sunk in it, the helm on its side before it; the smoke climbs out of it a long while
  const flat = (x, o = {}) => ({ wn: null, floorW: [x, 1.5, 90], floorBack: 1, hn: 'open', hf: 'open', both: undefined, ...o });
  const d0 = P({ hip: [-1, 33], lean: -6, curl: -4, anT: [8, 40], w: 30, ht: -12, fn: [7, 0, 0], ff: [-7, 0, 0], heat: 2 });
  const d1 = P({ hip: [0, 30], lean: 12, curl: 8, anT: [14, 25], w: 32, ht: 12, fn: [7, 0, 0], ff: [-7, 0, 0], heat: -1, smokes: [{ at: 'neck', t: 0, seed: 0 }] });
  const d2 = P({ ...flat(17), hip: [0, 21], lean: 6, curl: 12, an: [10, 6], af: [-2, 8], ht: 12, hy: -3, fn: [5, -12, 0], ff: [-5, -12, 0], heat: -2,
    ash: { x: 0, h: 6, wf: 11, wb: 10, embers: [[2, 2]], heat: 0 }, smokes: [{ at: 'neck', t: 0.35, seed: 0 }] });
  const d3 = P({ ...flat(17), hip: [0, 10], lean: 26, curl: 16, an: [20, 10], af: [10, 10], pz: 0.8, fn: [5, -20, 0], ff: [-5, -20, 0], heat: -3,
    helmOff: { x: 25, h: 13, k: 'airh-9' }, ash: { x: 0, h: 9, wf: 14, wb: 13, embers: [[3, 3], [-5, 2]], heat: -1 }, smokes: [{ at: 'neck', t: 0.6, seed: 1, r: 1.8 }] });
  const heapP = P({ ...flat(17), hip: [-4, 1], lean: 44, curl: 18, an: [62, 24], af: [40, 20], pz: 0.9, fn: [8, -20, 0], ff: [0, -20, 0], heat: -9,
    helmOff: { x: 19, h: 0, k: 'resth-9' }, ash: { x: 0, h: 11, wf: 15, wb: 15, embers: [[4, 4], [-6, 2], [9, 1]], heat: -1 } });
  const death = { loop: false, frames: [
    f(5, d0), f(8, d1), f(8, d2), f(5, d3),
    f(36, { ...heapP, smokes: [{ at: [-2, -10], t: 0.8, seed: 1, r: 1.8 }, { at: [6, -7], t: 0.45, seed: 2, h1: 14 }] }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...heapP, smokes: [{ at: [-2, -10], t: 1, seed: 1, r: 1.8 }] }, { o: { dissolve: d } })),
  ] };
  return withHeat({ idle, move, attack, hurt, death });
}
export const kind = () => R.kindOf(anims);
export const rig = R;
