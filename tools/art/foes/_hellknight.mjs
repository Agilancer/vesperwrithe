// The Hell Knight (kind `hellknight`, atlas foe_demons) on the plate rig (tools/art/foes/_plate.mjs), in the armiger's
// harness (tools/art/foes/_armiger.mjs): a third taller than his clips were keyed, a small helm sunk between spiked
// pauldrons, a deep breast over a narrow waist, long legs in flared greaves. What the keep let in: black plate forged in
// the pit, bound at every rim in iron still red from the forge, and in it no man but a body of coals that shows through
// the cracks of the breast, the gap at the waist and every joint. A great helm under a crescent of horns, its face a
// furnace door: three louvred slits with the fire behind them, a flame of it licking out over the brow. A burnt cloak,
// its hem still smouldering, hung by simulation (tools/art/foes/_drape.mjs). A flame-bladed greatsword of black iron
// whose edge burns, fire standing off it. The black reads by its edges (a cool lit edge on every plane turned to the
// light) and by the fire in it. Too heavy to stagger: a blow only makes the coals flare. He heaves the sword up behind
// the helm, brings it over the top in a full arc and bites the floor with it (where the runtime lets the fire run on
// along the stone: the wave is the family's own, tools/art/foes/demons.mjs). Dying, the coals gutter and the plate falls
// in on itself as the fire goes out, into a heap of cooling ash and smoke. Clips are the old ones' to the tick, in the
// elements' own form (`meta` beside the frames; src/foes/demons.js reads them); the box, the pace and the points in
// `meta` grow with him (grown(), below).
import { armiger } from './_armiger.mjs';
import { helmOf, CHAINS } from './_drape.mjs';
import { plateRig, f, add, sub, len, perp, unit, lerp, clamp, local, ribbon, blend, litSide, bayer, dot2, L2, LE, VOID, shear, quarter, grid, scaleNow } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { FOES_ELEMENTS, FOES_GARRISON, ARMS, PHOBOS } from '../palette.mjs';

const HL = [...PHOBOS.black, PHOBOS.plate[4]], HF = FOES_ELEMENTS.hellfire, HN = ARMS.horn, ASH = PHOBOS.ash, EM = FOES_GARRISON.ember, CHAR = PHOBOS.char;
const K = 1.08, Z = 1.3, CHEST = 1.1, ZK = K * Z;
// the iron his plates are bound with, still red from the forge (the armiger's trim: every rim, the fauld's hem, the
// neckline's rope); the helm's own colours beside its iron (the armiger's cloth letters: a the cloak's ink, b-f the
// horn, dark to lit); the burnt cloak, and the fire still in its hem
const TRIM = [EM[0], EM[0], EM[1], EM[2], EM[2], EM[3], EM[4]];
const HORN = [CHAR[1], HN[1], HN[2], HN[3], HN[4], FOES_ELEMENTS.horn[3]];
const CLOAK = [CHAR[1], EM[1], EM[2], EM[3], EM[4]];
const SMOULDER = [HF[0], HF[0], HF[0], HF[1], HF[1], HF[2], HF[3]];

// ---- the coals. A seam's tone by how deep in the fire it lies (lvl 0 its lip, 1 its middle, 2 its heart) and how the
// fire burns (heat 0 as he stands; +1 and +2 the flare of a blow or a wind-up; -1, -2 guttering; -9 out). A seam never
// passes HF[3]; only the sight reaches HF[4], and only in a flare, so he never outshines the hero
const coal = (lvl, heat = 0, cap = 3) => { const i = lvl + heat; return i < 0 ? null : HF[Math.min(i, cap)]; };

// ---- the furnace helm, pixelled by hand: 0-6 black iron, k the dark inside, b-f the horns (the near one sprung from
// the temple, the far one over the crown), u v V the fire behind its face (hotter toward the front): the eyes' slit
// under a heavy lit brow, cut deeper at the front like a scowl, and two louvred breaths under it. The armiger is given
// it with the slits dark (HELM); the fire is laid into them afterwards at the frame's heat (visor(), in the glow)
const HELM_ROWS = [
  '...ef............dd...',
  '..def.............cd..',
  '.cde..............cd..',
  '.bcde............bcd..',
  '.bccde..........bcd...',
  '..bccde..233445bcc....',
  '...bccde2334455654....',
  '....bccd23344556654...',
  '...12bbc23344556654...',
  '..112bb3334445566666..',
  '..1122233kuuuvvVVk5...',
  '..11222333kkuvvVk55...',
  '..1122233344455665....',
  '..11222333kuuvVk54....',
  '..1122233344455554....',
  '..1112223334kuVk44....',
  '.1112223334445544.....',
  '.011222333444554......',
  '..01122233344443......',
  '....011122233322......'];
const HELM = { at: [9, 19], mt: [4, 6], g: HELM_ROWS.map((r) => r.replace(/[uvV]/g, 'k')) };
const FIRE = { level: { ...HELM, g: HELM_ROWS }, nod: shear({ ...HELM, g: HELM_ROWS }, 0.2), back: shear({ ...HELM, g: HELM_ROWS }, -0.2) };
const HPAL = { k: VOID, ...Object.fromEntries(HL.map((c, i) => [String(i), c])), g: TRIM[1], h: TRIM[2], i: TRIM[4], j: TRIM[5], ...Object.fromEntries([...'abcdef'].map((ch, i) => [ch, HORN[i]])) };
// knocked loose: tumbling (its rows slid), and come to rest on its back plate, the face turned up and cold
const LOOSE = { air: grid(shear(HELM, 0.5).g, HPAL), rest: grid(quarter(HELM.g), HPAL) };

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

// ---- the breast: the fire shows where the plate has cracked over it. Three fissures (u up the spine 6.3 .. 18, v
// forward; the armiger's own space), jagged, a pixel wide: the great one down the front of the globe with a branch to
// its edge, one run back from it over the keel, one on the side in shade; and the gap at the waist, where the breast
// stands off the plackart, with the fire at its front
const UPX = (17 * ZK) / 18, VPX = ZK * CHEST;
const CRACKS = [
  { lvl: 2, pts: [[15.5, 5.2], [14.3, 3.9], [13.3, 5.0], [11.9, 3.2], [10.6, 4.2], [9.6, 3.4]] },
  { lvl: 2, pts: [[13.3, 5.0], [12.7, 6.6]] },
  { lvl: 1, pts: [[11.9, 3.2], [11.5, 1.2], [10.3, 0.2]] },
  { lvl: 1, pts: [[14.7, 0.6], [13.5, -1.0], [12.3, -0.4], [11.4, -1.8]] }];
const segD = (u, v, a, b) => { const ax = (u - a[0]) * UPX, ay = (v - a[1]) * VPX, bx = (b[0] - a[0]) * UPX, by = (b[1] - a[1]) * VPX, t = clamp((ax * bx + ay * by) / (bx * bx + by * by || 1)); return Math.hypot(ax - bx * t, ay - by * t); };
function breast({ u, v, df, db, p, M }) {
  const heat = p.heat ?? 0, pk = 8.6 + Math.max(0, v) * 0.34;
  if (u >= pk && u < pk + 0.6) return df >= 1 && df < 5 ? coal(df < 2.8 ? 3 : 2, heat) ?? M[0] : M[0];
  if (u < pk + 0.6 || u > 15.8 || df < 1.2 || db < 1.2) return undefined;
  for (const c of CRACKS) for (let i = 0; i + 1 < c.pts.length; i++) if (segD(u, v, c.pts[i], c.pts[i + 1]) < 0.6) return coal(c.lvl, heat) ?? M[0];
  return undefined;
}

// ---- the burnt cloak, painted along the chain the simulation left in the pose (frame space): heavy wool gone dark
// with soot, its folds hard bands; the hem burnt away in tatters and still alight along its edge, holes burnt through
// it with the fire in their rims (the fire answers the frame's heat like every coal in him)
const CK = [CHAR[0], EM[0], EM[1], EM[2], EM[3]], CW0 = 13.5, CW1 = 17.5;
const TATTER = [0.04, 0.2, 0.08, 0.27, 0.11, 0.03, 0.18, 0.31, 0.07, 0.15];
const HOLES = [[0.3, 0.62, 0.1, 0.05, 0.4], [0.7, 0.75, 0.08, 0.04, 2.2]];
const hemAt = (k) => { const q = clamp(k) * TATTER.length, j = Math.min(TATTER.length - 1, Math.floor(q)); return 1 - TATTER[j] * (1 - Math.abs(q - j - 0.5) * 2) ** 0.7; };
function cloak(L, pts, T, z, heat) {
  const P2 = pts.map((q) => T(q)), n = P2.length, tot = P2.reduce((s, q, i) => (i ? s + len(sub(q, P2[i - 1])) : 0), 0) || 1; let acc = 0;
  for (let i = 0; i + 1 < n; i++) {
    const a = P2[i], b = P2[i + 1], l = len(sub(b, a)), u = unit(a, b), nn = perp(u), fr = nn[0] <= 0 ? nn : [-nn[0], -nn[1]], a0 = acc; acc += l;
    local(L, a, u, fr, l + 3, (t, s) => {
      if (t < -0.6 || t > l + 0.6) return 0; const tt = (a0 + clamp(t, 0, l)) / tot, hw = (lerp(CW0, CW1, tt) * z) / 2; if (Math.abs(s) > hw) return 0;
      const k = (s + hw) / (2 * hw), d1 = 1.2 / (2 * hw), e = hemAt(k); if (tt > e) return 0;
      // the fire in the hem's edge, and the char behind it
      const tip = Math.floor(clamp(k) * TATTER.length) % 3;
      if (tt > e - 1.6 / tot) return coal(tip === 1 ? 3 : tip ? 2 : 1, heat) ?? CK[0];
      let burn = tt > e - 3.4 / tot || tt > hemAt(k - d1) || tt > hemAt(k + d1);
      for (const [hk, ht, rk, rt, ph] of HOLES) {
        const dk = (k - hk) / rk, dt = (tt - ht) / rt, q = (dk * dk + dt * dt) / (1 + 0.3 * Math.sin(3 * Math.atan2(dt, dk) + ph)) ** 2;
        if (q < 1) return 0; if (q < 2.2 && dt > -0.2) return coal(dk > 0 ? 2 : 1, heat) ?? CK[0]; if (q < 3.8) burn = true;
      }
      if (burn) return CK[0];
      if (s > hw - 1.1) return CK[tt < 0.14 ? 1 : 3];                                         // its outer edge
      if (s < 1.1 - hw) return CK[0];
      if (tt < 0.1) return CK[k > 0.5 ? 2 : 1];                                             // gathered at the collar
      if (tt < 0.6 && Math.abs(k - (0.9 - tt * 1.05)) < 0.75 / (2 * hw)) return CK[0];       // one fold pulled taut from the pin
      const kk = 0.5 + (k - 0.5) * (1.12 - tt * 0.16), dk = tt > 0.66 ? 1 : 0;               // folds, opening toward the hem; soot below
      const tn = kk < 0.13 ? 1 : kk < 0.3 ? 2 : kk < 0.38 ? 0 : kk < 0.42 ? 4 : kk < 0.61 ? 3 : kk < 0.68 ? 1 : kk < 0.84 ? 2 : kk < 0.88 ? 4 : 3;
      return CK[Math.max(tn ? 1 : 0, tn - dk)];
    });
  }
}
// ---- the near shoulder: a great horn sprung from the back of the pauldron's crown, sweeping back and up (ribbed,
// lit along its upper edge), and the plate cracked over the fire as the breast is. The frame is the armiger's own
// pauldron's (its centre c, ax down the arm, n toward the light), in its units
const PS = 1.12, CRACK_P = [[[-4.4, 3.4], [-3.1, 2.0], [-2.4, 2.9], [-1.0, 1.1], [0.1, 1.9], [1.3, 0.5]], [[-2.4, 2.9], [-1.8, 4.7]]];
function shoulder(L, g, a, p, T, z, far, heat) {
  const zz = z * PS * (far ? 0.8 : 1) * (p.pz || 1), sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 1.2, -g.u2[1] * 1.2])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]];
  const c = add(add(sh, ax, -1.4 * zz), n, far ? 0 : -0.6 * zz), at = (aa, b) => add(add(c, ax, aa * zz), n, b * zz);
  if (far) return;
  for (const [ci, line] of CRACK_P.entries()) for (let i = 0; i + 1 < line.length; i++) {
    const A = at(...line[i]), B = at(...line[i + 1]), l = len(sub(B, A)), d = unit(A, B);
    for (let t = 0; t <= l; t += 0.5) { const x = Math.floor(A[0] + d[0] * t), y = Math.floor(A[1] + d[1] * t); if (inner(L, x, y)) L.px(x, y, coal(ci || i === 0 || i === line.length - 2 ? 1 : 2, heat) ?? HL[0]); }
  }
  const pts = [at(-4.3, -2.6)]; let q = pts[0];
  for (let i = 0; i < 6; i++) { const ph = lerp(-1.15, -0.1, i / 5), d = [-ax[0] * Math.cos(ph) + n[0] * Math.sin(ph), -ax[1] * Math.cos(ph) + n[1] * Math.sin(ph)]; q = add(q, d, 2.05 * zz); pts.push(q); }
  ribbon(L, pts, [4.6, 4.3, 3.8, 3.2, 2.5, 1.8, 1].map((w) => w * zz * 0.8), (s, u, x, y, nx, ny) => {
    const k = s * Math.sign(nx * L2[0] + ny * L2[1] || 1), rib = (u / zz) % 3.1 < 0.8 && u > 2 * zz;
    return HORN[k > 0.5 ? (rib ? 4 : 5) : k < -0.45 ? 1 : rib ? 2 : k > 0 ? 4 : 3];
  }, { flat: true });
}

// ---- the design the armiger dresses him in (its header lists the fields)
const DSN = {
  id: 'hellknight', Z, M: HL, trim: TRIM, cloth: HORN, chest: CHEST, hf: 3, pauld: { k: 'dome', s: PS }, helmGrid: HELM, breast,
  cape: { ramp: CLOAK, len: 43, w: CW1, n: 9, torn: true },
  tabard: { ramp: CLOAK, len: 14, w: 7, hem: SMOULDER },
};
const DRESS = armiger(DSN);
// his own touches on the armiger's skin: his cloak, the coals behind each knee and in the crook of each elbow, the
// horned shoulder, and the loose helm
const skin = (F, g, p, T, ctx) => {
  const s = DRESS.skin(F, g, p, T, ctx), Rg = ctx.R, z = Rg.k, heat = p.heat ?? 0;
  return { ...s,
    back: () => {
      if (Math.abs(p.lean || 0) > 60 || p.noCloak || !(p.sim && p.sim.cape)) return;
      const A = CHAINS.cape.anchor(g, Rg); F.part((L) => cloak(L, p.sim.cape.map((o) => [A[0] + o[0], A[1] + o[1]]), T, z, heat), { sep: CK[0] });
    },
    leg: (L, lg, far) => { s.leg(L, lg, far); ember(L, crookOf(T(lg.root), T(lg.knee), T(lg.ankle), 1.7 * z, [-g.f1[0], -g.f1[1]]), heat, far, 1.15 * z); },
    arm: (L, a, far) => {
      s.arm(L, a, far); if (!a) return; const sh = T(a.sh), el = T(a.el), hd = T(a.hand), out = sub(unit(sh, el), unit(el, hd));
      ember(L, crookOf(sh, el, hd, 1.5 * z, len(out) > 0.1 ? unit([0, 0], out) : perp(unit(sh, el))), heat, far, 1.1 * z);
      shoulder(L, g, a, p, T, z, far, heat);
    },
    loose: (L, q, key) => { const im = /air/.test(key) ? LOOSE.air : LOOSE.rest; L.blit(im, Math.round(q[0] - im.w / 2), Math.round(q[1] - im.h + 1)); },
  };
};

// ---- the greatsword, measured from the near fist: the grip runs GRIP back to a spike of a pommel, the cross (a
// crescent, its horns swept toward the blade, a coal set in its middle) sits just past the fist, the blade runs BL from
// the cross to the point. Black iron: a broad blade swelling a little toward its last third, a fuller, the back edge
// lit or dark by the light; the true edge (the side the blow leads with) cut in waves like a flame and burning, hottest
// toward the point, its glow in the iron behind it
const BL = 34, GRIP = 10, CROSS = 3, WLEN = CROSS + BL;
const bladeHW = (t) => (t < BL - 11 ? 2.9 + 0.5 * (t / (BL - 11)) : 3.4 * ((BL - t) / 11) ** 0.85 + 0.25);
function greatsword(L, h, u, p) {
  const n = perp(u), lit = litSide(n), heat = p.heat ?? 0, cold = heat <= -9, mid = (WLEN - GRIP) / 2;
  local(L, add(h, u, mid), u, n, (WLEN + GRIP) / 2 + 7, (a0, b) => {
    const a = a0 + mid, sl = b * lit, ab = Math.abs(b);
    if (a < -GRIP) { const d = -GRIP - a; if (d > 4.4 || ab > 1.9 - d * 0.4) return 0; return HL[sl > 0.3 ? 5 : d < 1 ? 2 : 3]; }                       // the pommel
    if (a < 0.6) { if (ab > 1.05) return 0; return a < -GRIP + 1 ? HL[1] : (a + 20) % 2.6 < 0.9 ? LE[1] : LE[sl > 0 ? 3 : 2]; }                           // the grip, bound in hide
    if (a < CROSS + 1.8 && ab <= 6.4) {                                                                                                               // the cross
      const c0 = 0.6 + (ab / 6.4) ** 2 * 2.8, w = 2.3 - ab * 0.2;
      if (a >= c0 && a < c0 + w) return ab < 1.1 && a > 1.2 && a < 2.5 ? (cold ? HL[1] : coal(2, heat) ?? HL[1]) : HL[a < c0 + 0.9 ? (sl > -0.5 ? 5 : 3) : ab > 5 ? 4 : 2];
    }
    const t = a - CROSS; if (t < 0 || t > BL) return 0;
    const hw = bladeHW(t), wave = t < BL - 5 ? 0.55 * Math.sin(t * 0.95) : 0; if (b > hw + wave || b < -hw) return 0;
    const de = hw + wave - b;                                                                                                                         // in from the burning edge
    if (de < 1) { if (cold) return HL[sl > 0 ? 4 : 2]; return coal(t < 3 ? 0 : t < BL * 0.4 ? 1 : t < BL - 6 ? 2 : 3, heat) ?? HL[2]; }
    if (de < 1.9 && !cold) { const c = coal(t < BL * 0.4 ? -1 : 0, heat, 1); if (c) return c; }                                                       // its glow in the iron
    if (b < -hw + 0.95) return HL[sl > 0 ? 5 : 1];                                                                                                    // the back edge
    if (ab < 0.55 && t > 1.5 && t < BL * 0.6) return HL[1];                                                                                           // the fuller
    return HL[sl > 0 ? 3 : 2];
  });
}

// ---- the heap he falls into: a low mound of ash `wf` forward and `wb` back of c and `hh` high, lumpy along its top
// (in runs, never a lone pixel), lit from the upper front; a few coals still dying in it. Its sizes are keyed for the
// man he was and grow with him (the rig calls it at his scale)
const LUMP = [0, 0.6, 0.9, 0.9, 0.4, -0.2, -0.3, 0.3, 0.8, 1, 0.6, 0, -0.4, -0.2, 0.5, 0.9, 0.7, 0.1];
function heap(L, T, o) {
  const zk = scaleNow(), c = T([o.x * zk, 0]), fy = Math.round(c[1]), hh = o.h * zk, cx = c[0], wf = o.wf * zk, wb = o.wb * zk;
  if (hh < 0.6) return;
  const top = (x) => { const t = (x + 0.5 - cx) / (x + 0.5 > cx ? wf : wb); if (Math.abs(t) >= 1) return 0; return hh * (1 - t * t) ** 0.6 + LUMP[(((x >> 1) % LUMP.length) + LUMP.length) % LUMP.length] * Math.min(1, hh / 5) * (1 - t * t); };
  for (let x = Math.floor(cx - wb); x <= Math.ceil(cx + wf); x++) {
    const ht = Math.round(top(x)); if (ht < 1) continue;
    const sl = Math.round(top(x + 1)) - Math.round(top(x - 1)), front = x + 0.5 > cx - wb * 0.25;
    for (let j = 0; j < ht; j++) {
      const y = fy - 1 - j, dt = ht - 1 - j;
      const cI = dt < 1 ? (sl <= 0 && front ? 3 : 2) : j < 1 ? 1 : front ? (dt < 3 ? 2 : 1) : 1;
      L.px(x, y, ASH[cI]);
    }
  }
  // the last coals: two-pixel embers in the ash, dimming as it cools
  for (const [dx, dy] of o.embers || []) { const c2 = coal(0, o.heat ?? -1, 2); if (!c2) continue; const x = Math.round(cx + dx * zk), y = fy - Math.round(dy * zk); if (Math.round(top(x)) > fy - y && Math.round(top(x + 1)) > fy - y) { L.px(x, y, c2); L.px(x + 1, y, c2); } }
}
// ---- smoke: a thin wisp off the coals, wavering as it climbs and drifting back, widening and thinning as it goes,
// all of it dither (thickest at its root and down its middle), darker than the stone behind; drawn after the outline,
// never over him
function smoke(L, q, t, o = {}, under) {
  const h = Math.round(lerp(o.h0 ?? 10, o.h1 ?? 22, clamp(t)) * Z), sd = o.seed || 0, w0 = (o.r ?? 1.2) * Z;
  for (let j = 0; j < h; j++) {
    const k = j / h, w = 0.7 + w0 * k * 2.4, cx = q[0] + k * (o.drift ?? -3) * Z + Math.sin(j * 0.42 + sd * 1.9 + t * 3.5) * (0.35 + k * 1.5), y = Math.round(q[1]) - 1 - j;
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
    const tt = t ** 1.5, rim = R1 - r < 1.8;
    const kr = k < 0.34 ? 0.3 * ((k - 0.12) / 0.22) ** 1.5 : 0.3 + 0.7 * ((k - 0.34) / 0.66) ** 1.2;
    const d = rim ? Math.min(0.94, tt * 1.3 + 0.04) : kr * tt * 0.88;
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? HF[t > 0.7 ? 3 : t > 0.38 ? 2 : 1] : HF[d > 0.5 ? 2 : d > 0.22 ? 1 : 0]);
  }
}
// ---- the fire in the furnace door: each slit of the helm's face lit at the frame's heat (only where the dark of the
// slit still shows: an arm or the sword across the face hides it), laid after the outline so it has none; and the
// flame that licks up out of the eyes' slit over the brow, wavering frame by frame (three shapes of it, rows of pixels
// from its root up, never a lone pixel but its tip), taller in a flare, sunk when the fire gutters
const TONGUE = [[[4, 5], [4, 5, 6], [5, 6], [4, 5], [4, 5], [5]], [[4, 5], [5, 6], [4, 5, 6], [4, 5], [4], [4]], [[4, 5, 6], [4, 5], [4, 5], [5, 6], [5], [4]]];
function visor(L, { F, T, g, p, R: Rg }) {
  if (p.helmOff) return;
  const hd = (p.ht || 0) + 0.4 * ((p.lean || 0) + (p.curl || 0)), H = FIRE[hd > 9 ? 'nod' : hd < -9 ? 'back' : 'level'], heat = p.heat ?? 0;
  const hm = helmOf(g, Rg, DSN, p, HELM), o = T([hm.x, hm.y]), x0 = o[0] + HELM.at[0] - H.at[0], y0 = o[1]; let eye = null;
  H.g.forEach((row, r) => [...row].forEach((ch, c) => {
    const lvl = ch === 'u' ? 1 : ch === 'v' ? 2 : ch === 'V' ? 3 : 0, i = lvl + heat; if (!lvl || i < 0 || F.img.get(x0 + c, y0 + r) !== VOID) return;
    L.px(x0 + c, y0 + r, HF[Math.min(i, 4)]); if (lvl === 3 && (!eye || r === eye[1])) eye = [c, r];
  }));
  if (!eye || heat < -1) return;
  const ex = x0 + eye[0], ey = y0 + eye[1], rows = TONGUE[(p.fl || 0) % 3], nr = Math.max(2, Math.min(rows.length, rows.length - 1 + heat * 2));
  for (let dx = 1; dx <= 4; dx++) L.px(ex + dx, ey, HF[heat > 0 ? 4 : 3]);
  for (let j = 0; j < nr; j++) for (const dx of rows[j]) if (!F.img.a(ex + dx, ey - 1 - j)) L.px(ex + dx, ey - 1 - j, HF[j < nr * 0.5 ? 3 : j < nr - 1 ? 2 : 1]);
}
// a tongue of fire standing on a point: rows of pixels from its root up (three shapes, leaning back)
const FLAME = [[[0, 1, 2], [0, 1, 2], [0, 1], [-1, 0], [-1, 0], [-1], [-2]], [[0, 1, 2], [0, 1], [0, 1], [-1, 0], [-1], [-1]], [[0, 1], [0, 1, 2], [0, 1], [0], [-1, 0], [-1], [-2]]];
// ---- the fire standing off the blade: four tongues along it, each rising from its upper edge into the air (never
// over him), three pixels at the root and one at the tip, leaning back, each another shape and height frame by frame
function bladeFire(L, { F, T, g, p }) {
  const heat = p.heat ?? 0; if (heat <= -2 || p.wn === null || p.fan || p.wBack) return;
  const h = T(g.armN.hand), u = g.wu, n0 = perp(u), nu = Math.abs(n0[1]) > 0.2 ? (n0[1] < 0 ? n0 : [-n0[0], -n0[1]]) : n0[0] < 0 ? n0 : [-n0[0], -n0[1]], fl = p.fl || 0;
  for (let i = 0; i < 4; i++) {
    const q = add(h, u, (CROSS + 6 + i * 7.6) * Z); if (!F.img.a(Math.floor(q[0]), Math.floor(q[1]))) continue;
    let e = null; for (let d = 1; d < bladeHW(20) * Z + 4; d += 0.5) { const x = Math.floor(q[0] + nu[0] * d), y = Math.floor(q[1] + nu[1] * d); if (!F.img.a(x, y)) { e = [x, y]; break; } }
    if (!e) continue;
    const rows = FLAME[(i + fl) % 3], nr = Math.max(3, Math.min(rows.length, rows.length - 2 + ((i * 2 + fl) % 3) + Math.max(0, heat)));
    for (let j = 0; j < nr; j++) for (const dx of rows[j]) if (!F.img.a(e[0] + dx - 1, e[1] - j)) L.px(e[0] + dx - 1, e[1] - j, HF[j < nr * 0.45 ? 3 : j < nr - 1 ? 2 : 1]);
  }
}

const R = plateRig({
  M: HL, k: K, wide: 1.34, neck: 1.0, helm: { ...HELM, pal: HPAL },
  stand: { hip: [0, 33], lean: 4, curl: 1, anT: [10, 35], w: 45, both: -4.5, hf: 'fist', fn: [7, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  weapon: greatsword,
  front: (L, ctx) => { if (ctx.p.ash) heap(L, ctx.T, ctx.p.ash); },
  glow: (L, ctx) => {
    const { F, T, p, g } = ctx;
    if (p.fan) drawFan(L, p.fan, T, F.img, F.oy);
    visor(L, ctx); bladeFire(L, ctx);
    for (const s of p.smokes || []) smoke(L, T(s.at === 'neck' ? add(g.neck, g.u2, 1) : [s.at[0] * Z, s.at[1] * Z]), s.t, s, F.img);
  },
  ...DRESS, skin,
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// each frame knows its place in its clip (the fire flickers by it)
const dressed = (A) => { for (const an of Object.values(A)) an.frames.forEach((fr, i) => { if (fr.p.fl === undefined) fr.p.fl = i; }); return A; };
// the clips' numbers the game reads, in the elements' form (`meta`): the blow's box, the pace of the walk and the
// points things leave from were set for the man he was, and grow with him as the garrison's do (growClips, _plate.mjs)
const grown = (A) => { for (const an of Object.values(A)) { const m = an.meta; if (!m) continue; an.meta = { ...m, ...(m.box ? { box: m.box.map((v) => Math.round(v * Z)) } : {}), ...(m.at ? { at: m.at.map((q) => q.map((v) => Math.round(v * Z))) } : {}), ...(m.speed ? { speed: +(m.speed * Z).toFixed(3) } : {}) }; } return A; };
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
  const a5 = P({ hip: [3, 27], lean: 28, curl: 8, tw: 0.8, anT: [19, 25.2], w: 45, ht: 8, fn: [12, 0, 0], ff: [-7, 1.5, 18], heat: 1 });
  const a6 = P({ ...a5, hip: [3, 26], lean: 30, anT: [19, 24.6], ht: 10, ff: [-7, 1, 12], heat: 0 });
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
    helmOff: { x: 29, h: 4, k: 'air' }, ash: { x: 0, h: 9, wf: 14, wb: 13, embers: [[3, 3], [-5, 2]], heat: -1 }, smokes: [{ at: 'neck', t: 0.6, seed: 1, r: 1.8 }] });
  const heapP = P({ ...flat(17), hip: [-4, 1], lean: 44, curl: 18, an: [62, 24], af: [40, 20], pz: 0.9, fn: [8, -20, 0], ff: [0, -20, 0], heat: -9,
    helmOff: { x: 28, h: 0, k: 'rest' }, ash: { x: 0, h: 11, wf: 15, wb: 15, embers: [[4, 4], [-6, 2], [9, 1]], heat: -1 } });
  const death = { loop: false, frames: [
    f(5, d0), f(8, d1), f(8, d2), f(5, d3),
    f(36, { ...heapP, smokes: [{ at: [-2, -10], t: 0.8, seed: 1, r: 1.8 }, { at: [6, -7], t: 0.45, seed: 2, h1: 14 }] }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...heapP, smokes: [{ at: [-2, -10], t: 1, seed: 1, r: 1.8 }] }, { o: { dissolve: d } })),
  ] };
  return grown(dressed({ idle, move, attack, hurt, death, ...plateLeap(GUARD, P, f, { k: 0.5 }) }));
}
export const kind = () => ({ ...R.kindOf(anims), extra: (atlas, meta) => { meta.kinds.hellknight._polish = polish; } });
export const rig = R;
// how the finishing pass (tools/art/foes/_polish.mjs) takes him: not lifted a step, which would pull his body up into
// his lit edges and his seams out of the ink (his kind's `extra` sets it on his meta)
export const polish = { lift: 0 };
