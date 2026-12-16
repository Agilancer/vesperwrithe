// The Hell Knight (kind `hellknight`, atlas foe_demons) on the plate rig (tools/art/foes/_plate.mjs). What the keep let
// in: black plate forged in the pit, and in it no man but a body of coals that shows through every joint and seam. A
// flat-topped great helm with a sight like a furnace door and a ram's horn curled low at each side of it, domed
// spaulders, and a greatsword of black iron whose edge is kept red-hot. The black reads by its edges (a cool lit edge on
// every plane turned to the light, ink where one plate lies over another) and by the coals in the joints. Too heavy to stagger: a blow only makes the
// coals flare. He heaves the sword up behind the helm, brings it over the top in a full arc and bites the floor with it
// (where the runtime lets the fire run on along the stone: the wave is the family's own, tools/art/foes/demons.mjs).
// Dying, the coals gutter and the plate falls in on itself as the fire goes out, into a heap of cooling ash and smoke.
// Bones are the hero's grown by a twelfth. Clips are the old ones' to the tick, in the elements' own form (`meta`
// beside the frames; src/foes/demons.js reads them).
import { plateRig, f, add, sub, len, perp, unit, lerp, clamp, local, blend, litSide, bayer, dot2, L2, LE } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { FOES_ELEMENTS, ARMS, PHOBOS } from '../palette.mjs';

const HL = [...PHOBOS.black, PHOBOS.plate[4]], HF = FOES_ELEMENTS.hellfire, HN = ARMS.horn, ASH = PHOBOS.ash, K = 1.08, WIDE = 1.34;

// ---- the coals. A seam's tone by how deep in the fire it lies (lvl 0 its lip, 1 its middle, 2 its heart) and how the
// fire burns (heat 0 as he stands; +1 and +2 the flare of a blow or a wind-up; -1, -2 guttering; -9 out). A seam never
// passes HF[3]; only the sight reaches HF[4], and only in a flare, so he never outshines the hero
const coal = (lvl, heat = 0, cap = 3) => { const i = lvl + heat; return i < 0 ? null : HF[Math.min(i, cap)]; };

// ---- the furnace helm: 0-6 black iron, flat-topped. Its crown's edge and the face catch the light (the cool glint
// at the front corner), the side stands in its own shade; three louvred slits across the face like a furnace door, the
// coals behind them (u v V, hotter toward the front; the eyes' slit the longest), and under it all the gap at the
// gorget, ink with the coals showing at the throat (n)
const BODY = [
  '......2345555556..',
  '....12333333334566',
  '...122333333333456',
  '...122333333334456',
  '...1223333333334456',
  '...12233333uuuvvVV5',
  '...1223333333334456',
  '...122333333uuvvVV5',
  '...1223333333334455',
  '...1222333333uuvVV5',
  '...122233333333445',
  '...112223333333445',
  '....11222223333445',
  '.....1111223334444',
  '......000000nNn00'];
// the ram's horn, pixelled by hand: a ribbed spiral of a turn and a half (w its groove, x its ribs and the shade, y the
// horn, z Z its outer curve where the light finds it), the tip curling out forward and down under the slits
const HORN = [
  '..xyzZz...',
  '.xyxyxyzZ.',
  'xxwwwwwxyZ',
  'xxyxyzywyz',
  'xwxwwwywyz',
  'xwxwxzywxz',
  'xxwyxyywyz',
  '.xxwwwwyz.',
  '..xxyxyyz.',
  '......xyz.',
  '.......xz.'];
const FURNACE = (() => {
  const G = BODY.map((r) => r.padEnd(19, '.').split(''));
  HORN.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '.') G[y + 4][x + 0] = c; }));
  return { at: [10, 14], shear: 0.16, g: G.map((r) => r.join('').replace(/\.+$/, '')) };
})();
// the sight and the breaths at each heat; out, they are dark holes
const TONE = { p: HF[0], q: HF[1], r: HF[2], s: HF[3], t: HF[4], w: HN[0], x: HN[1], y: HN[2], z: HN[3], Z: HN[4] };
const CH = ['p', 'q', 'r', 's', 't'];
const heatRows = (rows, h) => {
  const at = (lvl, cap, dead) => { const i = lvl + h; return i < 0 ? dead : CH[Math.min(i, cap)]; };
  const m = { u: at(1, 4, 'k'), v: at(2, 4, 'k'), V: at(3, 4, 'k'), n: at(2, 3, '1'), N: at(3, 3, '1') };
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

// ---- the coals in a joint: where two plates part, a few pixels of the fire (its heart orange, going red and then
// crimson to its edge; a flare swells it, a guttering dims it), laid only inside the limb (never on its outline) and never one alone
const inner = (L, x, y) => L.a(x - 1, y) && L.a(x + 1, y) && L.a(x, y - 1) && L.a(x, y + 1);
function ember(L, q, heat, far, r = 1.15) {
  if (heat <= -9) return;
  const rr = r + Math.max(0, heat) * 0.35, got = [];
  for (let y = Math.floor(q[1] - rr); y <= Math.ceil(q[1] + rr); y++) for (let x = Math.floor(q[0] - rr); x <= Math.ceil(q[0] + rr); x++) {
    const d = Math.hypot(x + 0.5 - q[0], y + 0.5 - q[1]); if (d > rr || !inner(L, x, y)) continue;
    const c = coal(d < rr * 0.5 ? 3 : d < rr * 0.85 ? 2 : 1, Math.min(0, heat) - (far ? 2 : 0)); if (c) got.push([x, y, c]);
  }
  if (got.length > 1) for (const [x, y, c] of got) L.px(x, y, c);
}
// the inside of a joint: the crook of a bent limb, or behind its middle when it stands straight
const crookOf = (a, m, b, d, back) => { const v = add(sub(a, m), sub(b, m)), l = len(v); return l < 1.2 ? add(m, back, d) : add(m, [v[0] / l, v[1] / l], d); };

// ---- his spaulders: a domed cop and one lame under it, carried half by the arm and half by the chest. The cop's
// rim catches the light where it turns to the upper front (the cool glint at its crown), the rest of it stands in its
// own shade; the lame tucks under it in a dark line and shows its edge only at the front, where the light finds it
function spaulder(L, T, a, g, far, pz = 1) {
  const z = WIDE * 0.92 * pz * (far ? 0.88 : 1), sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]];
  const c = add(sh, ax, -0.4 * z), S = (i) => HL[clamp(i - (far ? 1 : 0), 0, far ? 4 : 6)];
  local(L, c, ax, n, 8 * z + 2, (A0, B0, X, Y) => {
    const aa = A0 / z, b = B0 / z, e = (aa / 3.8) ** 2 + (b / 4.5) ** 2;
    const cop = e <= 1 && aa < 0.9, lame = aa >= 0.9 && aa < 3.4 && Math.abs(b) < 4.3 - (aa - 0.9) * 0.3;
    if (!cop && !lame) return 0;
    if (cop) {
      const dx = X + 0.5 - c[0], dy = Y + 0.5 - c[1], dl = Math.hypot(dx, dy) || 1, up = (dx * L2[0] + dy * L2[1]) / dl;
      if (aa > 0.9 - 1 / z) return S(far ? 0 : 1);                                                   // its lower lip
      if (e > 0.6 && up > 0.3) return S(up > 0.72 && e > 0.78 ? 6 : 5);                               // the lit rim
      return S(up > 0.3 ? 4 : up > -0.45 ? 3 : 2);
    }
    const s = b / 4.3;
    if (aa > 3.4 - 0.9 / z) return S(far ? 0 : 1);                                                  // its lower lip
    if (aa < 0.9 + 0.9 / z) return S(s > 0.4 ? 5 : s > 0 ? 4 : 2);                                  // its edge, lit at the front
    return S(s > 0.45 ? 4 : s > -0.45 ? 3 : 2);
  });
}
// his arm: the rig's, under his own spaulder, the coals in the crook of the elbow
function arm(L, T, a, g, far, o) {
  R.limbs.arm(L, T, a, g, far, o);
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), out = unit([0, 0], sub(unit(sh, el), unit(el, hd)));
  ember(L, crookOf(sh, el, hd, 1.4, len(out) > 0.1 ? out : perp(unit(sh, el))), o.p.heat ?? 0, far, 1.05);
  spaulder(L, T, a, g, far, far ? 1 : o.p.pz ?? 1);
}
// an ink seam all round the near arm where it lies over him (the rig's own runs only behind and under it)
function seam(L, ctx) {
  const { F, T, g, p } = ctx, M = F.layer(); arm(M, T, g.armN, g, false, { hand: p.hn, p });
  for (let y = 1; y < F.h - 1; y++) for (let x = 1; x < F.w - 1; x++) {
    if (M.a(x, y) || !F.img.a(x, y)) continue;
    if (M.a(x - 1, y) || M.a(x, y + 1)) L.px(x, y, HL[0]);
  }
}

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
// ---- smoke: a thin wisp off the coals, wavering as it climbs and drifting back, widening and thinning as it goes,
// all of it dither (thickest at its root and down its middle), darker than the stone behind; drawn after the outline,
// never over him
function smoke(L, q, t, o = {}, under) {
  const h = Math.round(lerp(o.h0 ?? 10, o.h1 ?? 22, clamp(t))), sd = o.seed || 0, w0 = o.r ?? 1.2;
  for (let j = 0; j < h; j++) {
    const k = j / h, w = 0.7 + w0 * k * 2.4, cx = q[0] + k * (o.drift ?? -3) + Math.sin(j * 0.42 + sd * 1.9 + t * 3.5) * (0.35 + k * 1.5), y = Math.round(q[1]) - 1 - j;
    for (let x = Math.floor(cx - w - 1); x <= Math.ceil(cx + w + 1); x++) {
      const dx = (x + 0.5 - cx) / w; if (Math.abs(dx) > 1 || L.a(x, y) || (under && under.a(x, y))) continue;
      const dens = (1 - k * 0.82) * (1 - dx * dx * 0.75) * 0.82 * (o.fade ?? 1);
      if (dens < 0.26 || bayer(x, y) >= dens) continue;
      L.px(x, y, ASH[k < 0.3 && dx > -0.3 ? 3 : k < 0.7 ? 2 : 1]);
    }
  }
}
// ---- the blow's smear: the sector the blade swept about his fists, from where it was to where it is, in the fire of
// its edge and all of it dither: broken over the first third out from the fists, thickening toward the point's path
// and toward the blade, gone to nothing at its tail; its rim the path of the red-hot edge, orange where it is newest
const fanOf = (c, ta, tb, sweep) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  while (a1 < s0) a1 += Math.PI * 2;
  return { c, a0: a1 - s0 > sweep ? a1 - sweep : s0, a1, r1 };
};
function drawFan(L, fn, T, under, floorY) {
  const c = T(fn.c), R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (y >= floorY || under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy), k = r / R1; if (r > R1 || k < 0.12) continue;
    let an = Math.atan2(dy, dx); while (an < fn.a0) an += Math.PI * 2; while (an > fn.a0 + Math.PI * 2) an -= Math.PI * 2;
    const t = (an - fn.a0) / (fn.a1 - fn.a0); if (t < 0 || t > 1) continue;
    const tt = t ** 1.5, rim = R1 - r < 1.3;
    const kr = k < 0.34 ? 0.3 * ((k - 0.12) / 0.22) ** 1.5 : 0.3 + 0.7 * ((k - 0.34) / 0.66) ** 1.2;
    const d = rim ? Math.min(0.94, tt * 1.3 + 0.04) : kr * tt * 0.88;
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? HF[t > 0.7 ? 3 : t > 0.38 ? 2 : 1] : HF[d > 0.5 ? 2 : d > 0.22 ? 1 : 0]);
  }
}


const R = plateRig({
  M: HL, k: K, wide: WIDE, rim: 5, armW: 0.92, pauldron: 0, neck: 1.3,
  helm: { ...FURNACE, pal: { ...TONE, u: HF[1], v: HF[2], V: HF[3], n: HF[2], N: HF[3] } }, sab: SAB,
  stand: { hip: [0, 33], lean: 4, curl: 1, anT: [10, 35], w: 45, both: -4.5, hf: 'fist', fn: [7, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  weapon: greatsword,
  // his limbs are the rig's, the coals showing behind the knee and in the crook of the elbow
  leg: (L, T, g, lg, far, p) => {
    R.limbs.leg(L, T, g, lg, far, p); const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fw = unit([0, 0], [g.f1[0], g.f1[1]]);
    ember(L, crookOf(hp, kn, an, 1.6, [-fw[0], -fw[1]]), p.heat ?? 0, far, 1.2);
  },
  arm,
  // dark gaps, each with the fire showing at its front: between the two lames of the faulds (no belt), at the waist
  // where the breastplate stands off the plackart, and at the throat between the breastplate and the gorget; the lit
  // runs only at the front, where the light finds them
  torso: ({ u, v, df, db, p }) => {
    const S = HL, h = p.heat ?? 0, gap = (hot) => (df >= 1 && df < (hot ? 4 : 3) ? coal(df < 2.2 ? (hot ? 3 : 2) : hot ? 2 : 1, h) ?? S[0] : S[0]);
    if (u < 5.2) {
      if (u < 0.95) return S[db < 1 ? 0 : df < 1.5 ? 2 : 1];
      if (u > 2.1 && u < 3) return gap(false);
      if (u > 4.3 || (u > 1.2 && u < 2.1)) return S[df < 1 ? 5 : df < 3 ? 4 : db < 1.5 ? 1 : 2]; return S[db < 1 ? 1 : df < 1 ? 4 : 2];
    }
    const pk = 7.2 + Math.max(0, v) * 0.32;
    if (u >= pk - 0.9 && u < pk) return S[df < 2 ? 5 : df < 4 ? 4 : db < 1.5 ? 2 : 3];
    if (u >= pk && u < pk + 0.8) return gap(true);
    if (u > 15.9 && u < 16.9) return gap(true);
    return undefined;
  },
  front: (L, ctx) => { seam(L, ctx); if (ctx.p.ash) heap(L, ctx.T, ctx.p.ash); },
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
    f(3, { ...a5, fan: fan(a4, a5, 2.2) }),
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
    helmOff: { x: 29, h: 4, k: 'airh-9' }, ash: { x: 0, h: 9, wf: 14, wb: 13, embers: [[3, 3], [-5, 2]], heat: -1 }, smokes: [{ at: 'neck', t: 0.6, seed: 1, r: 1.8 }] });
  const heapP = P({ ...flat(17), hip: [-4, 1], lean: 44, curl: 18, an: [62, 24], af: [40, 20], pz: 0.9, fn: [8, -20, 0], ff: [0, -20, 0], heat: -9,
    helmOff: { x: 28, h: 0, k: 'resth-9' }, ash: { x: 0, h: 11, wf: 15, wb: 15, embers: [[4, 4], [-6, 2], [9, 1]], heat: -1 } });
  const death = { loop: false, frames: [
    f(5, d0), f(8, d1), f(8, d2), f(5, d3),
    f(36, { ...heapP, smokes: [{ at: [-2, -10], t: 0.8, seed: 1, r: 1.8 }, { at: [6, -7], t: 0.45, seed: 2, h1: 14 }] }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...heapP, smokes: [{ at: [-2, -10], t: 1, seed: 1, r: 1.8 }] }, { o: { dissolve: d } })),
  ] };
  return withHeat({ idle, move, attack, hurt, death, ...plateLeap(GUARD, P, f, { k: 0.5 }) });
}
export const kind = () => ({ ...R.kindOf(anims), extra: (atlas, meta) => { meta.kinds.hellknight._polish = polish; } });
export const rig = R;
// how the finishing pass (tools/art/foes/_polish.mjs) takes him: not lifted a step, which would pull his body up into
// his lit edges and his seams out of the ink (his kind's `extra` sets it on his meta)
export const polish = { lift: 0 };
