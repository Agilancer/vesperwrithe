// The fourteen marsh and deep fighters of the technique roster (river folk, drakes, ghouls, deep fighters: atlases
// foe_deep, foe_drakes, foe_ghouls, foe_merfolk and their arts_ packs), taken through the owner's monster-art
// directive on 19 December 2026.
//
// The 18 December redesigns stay: every kind keeps its rebuilt head, headgear, colours, drapes, shoulder piece, belt,
// tail and weapon (the masks and the costume lines in _recast.mjs, the native painters' tails and gear). What changed
// is craft, and it is all in marshKit() below, hooked in at the end of harness():
//   body      the trunk is no longer a mottled mask sampled at an angle. It is rasterised row by row along the spine
//             (whole-pixel shear: rows slide, nothing is turned), so every cluster is indexed to a row from the neck
//             and a column from the back and cannot swim. Three anatomies: the river folk (a keeled chest, pale belly
//             scutes, brick rows of scales, a rayed dorsal fin in the kind's own dye), the drakes (a deeper chest,
//             broad belly plates, bone spines down the back) and the ghouls (ribs over a hollow or a sagging belly,
//             the knobs of the spine along the hump).
//   limbs     tapered muscle forms with a lit upper edge and a hard terminator, in the kind's own ramp: thigh and
//             calf, upper arm and forearm, a forearm fin or an elbow spur by species, a knee cap; no stamped knots.
//   hands     hand-pixelled grids by the forearm's direction: webbed and clawed for the river folk, taloned for the
//             drakes, long bony fingers for the ghouls. Feet likewise: webbed, taloned, bare; on the toes when pitched.
//   light     the far limbs one step down the same ramp; the shoulder piece one step up so it parts from the arm;
//             a wet glint on the river folk's shoulder and thigh.
//   posture   the stance pitch on these kinds' costume lines came down (see _recast.mjs) so the crouchers carry their
//             heads inside their body boxes.
//   tails     the four drakes get a tail of their own colour, thick at the root with the belly's pale underside and
//             dark rings, on the native pose's own tail words and lagging by the recast's wind; the native thin tail
//             stands down for it (two guard lines in drakes.mjs). The frill spitter gets its frill back: a rayed fan
//             in its ember dye that opens with the native pose's p.fr, so the flare is its tell again.
//   rim       marshFinish(): after the outline, skin on a true upper edge steps one tone up its own ramp.
//   hurt      marshPose(): the trunk thrown back off the blow, the free far arm flung out behind, then half way home.
// Lines changed in shared files: _recast.mjs (an import; one hook at the end of harness(); marshPose and marshFinish
// beside the wardens' in remake(); the stance pitch number on eleven of these kinds' own costume lines), _orders.mjs
// (an import; marshHits beside restlessHits in orders()), drakes.mjs (the two tail guards).
// Not done (said plainly): heads, headgear and shoulder pieces are still the recast's sampled masks (only relit);
// the bosun and the tide priest, the nix and the weir warden got the shared body only, nothing of their own; walks
// and deaths are the native clips in the new skin, not re-keyed; limbs carry no scale texture.
// Technique blow boxes are measured off the paint in _orders.mjs, and a blow box is a contract: marshHits() pins
// them to the base revision's (8ec308a), to the pixel.
// Shared tables of _recast.mjs are only read (handed in by the hook), never changed.
import { clamp, grid } from '../px.mjs';
import { ribbon, band, add, sub, len } from '../rig.mjs';
import { INK } from '../palette.mjs';

// sp: fish (river folk and deep fighters) | liz (drakes) | ghoul.  k: build.  fin: dorsal fin's depth (0: none)
// spur: 'fin' forearm fin | 'spike' elbow spur | 'knob'.  fat / lank: the ghoul's two bodies.
const SPEC = {
  gillwretch: { sp: 'fish', k: 0.82, fin: 4, spur: 'fin', gills: 1 },
  merrow: { sp: 'fish', k: 1.08, fin: 4, spur: 'fin', keel: 1 },
  bosun: { sp: 'fish', k: 1.2, fin: 0, spur: 'fin', keel: 1.6 },
  tidepriest: { sp: 'fish', k: 0.96, fin: 0, spur: 'fin' },
  nix: { sp: 'fish', k: 0.8, fin: 3, spur: 'fin', gills: 1 },
  grindylow: { sp: 'fish', k: 0.86, fin: 2, spur: 'fin', gills: 1 },
  weirwarden: { sp: 'fish', k: 1.1, fin: 5, spur: 'fin', keel: 1 },
  lizardman: { sp: 'liz', k: 1.06, spur: 'spike', tail: [24, 8] },
  lizjavelin: { sp: 'liz', k: 0.94, spur: 'spike', tail: [20, 7] },
  drakeshaman: { sp: 'liz', k: 0.92, spur: 'spike', spines: 0, tail: [18, 6.5] },
  frillspitter: { sp: 'liz', k: 0.74, spur: 'spike', tail: [27, 6], tailUp: 7, frill: 1 },
  mireghoul: { sp: 'ghoul', k: 1.12, fat: 1, spur: 'knob' },
  lankghast: { sp: 'ghoul', k: 0.9, lank: 1, spur: 'knob' },
  rootgnawer: { sp: 'ghoul', k: 0.96, hump: 1, spur: 'knob' },
};
export const isMarsh = (id) => !!SPEC[id];

const R0 = Math.round;
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
const GR = new Map();
const spr = (rows, pal, key) => { const k = key + '|' + rows.join('/'); let g = GR.get(k); if (!g) { g = grid(rows, pal); GR.set(k, g); } return g; };
const put = (L, im, at, q, flip = false) => L.blit(im, R0(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), R0(q[1]) - at[1], { flip });

// hands, the wrist at `at`: digits are the skin's steps, c a claw, w the web between the fingers
const HANDS = {
  fish: {
    hang: { at: [2, 0], g: ['.344.', '23445', '2w3w4', 'c.c.c'] },
    fwd: { at: [0, 1], g: ['.344wc', '2334w.', '.233wc'] },
    up: { at: [2, 3], g: ['c.c.c', '2w3w4', '23445', '.334.'] },
    grip: { at: [1, 1], g: ['.345.', '23445', '.2c3c'] },
  },
  liz: {
    hang: { at: [2, 0], g: ['.344.', '23445', '2.3.4', 'c.c.c'] },
    fwd: { at: [0, 1], g: ['.3444c', '23344.', '.2334c'] },
    up: { at: [2, 3], g: ['c.c.c', '2.3.4', '23445', '.334.'] },
    grip: { at: [1, 1], g: ['.345.', '23445', '.2c3c'] },
  },
  ghoul: {
    hang: { at: [2, 0], g: ['.344.', '23445', '2.3.4', '2.3.4', 'c.c.c'] },
    fwd: { at: [0, 1], g: ['.3444.c', '233444c', '.2.333c'] },
    up: { at: [2, 4], g: ['c.c.c', '2.3.4', '2.3.4', '23445', '.334.'] },
    grip: { at: [1, 1], g: ['.3455', '233445', '.2c3c.'] },
  },
};
// feet, the ankle over `at` (the bottom row stands on the floor)
const FEET = {
  fish: { flat: { at: [2, 2], g: ['.234.....', '.2334w4w.', '1223w4w4c'] }, tip: { at: [1, 0], g: ['234..', '2334.', '.2w44', '..w4c', '...c.'] } },
  liz: { flat: { at: [2, 2], g: ['.234.....', '.233445..', '12c334c5c'] }, tip: { at: [1, 0], g: ['234..', '2334.', '.2344', '..c45', '...cc'] } },
  ghoul: { flat: { at: [2, 2], g: ['.234....', '.23344..', '1223344c'] }, tip: { at: [1, 0], g: ['233..', '2334.', '.2344', '..34c'] } },
};

// One hook at the end of harness() hands over the recast's own tools and parts (c).
export function marshKit(c) {
  const { F, g, p, T, s, main, dim, neck, hip, wind, flat, heavy, atlas, plus } = c, id = s.id, sp = SPEC[id];
  if (!sp) return null;
  const rampOf = (m, keys) => [...keys].map((k) => m[k]);
  const SK = rampOf(main, '0123456'), SD = rampOf(dim, '0123456'), CL = rampOf(main, 'abcdef'), CD = rampOf(dim, 'abcdef');
  const kind = sp.sp, K = sp.k, ghoul = kind === 'ghoul', fish = kind === 'fish';
  const ix = (R, i) => R[clamp(i, 0, R.length - 1)];
  const claw = ghoul ? SK[5] : SK[6];
  const handPal = (R, C2) => ({ 1: R[1], 2: R[2], 3: R[3], 4: R[4], 5: R[5], c: R === SK ? claw : ix(R, 5), w: C2[3] });
  const lift = (m) => { const o = { ...m }; [...'01234'].forEach((k, i) => { o[k] = m[String(i + 1)]; }); o['6'] = m['5']; return o; };
  const MASS = [0.9, 1, 1.16, 1.34][s.mass] || 1;

  // a tapered muscle form: lit along the edge that faces the light, a hard shadow edge under it
  const muscle = (L, pts, ws, R, o = {}) => ribbon(L, pts, ws, (q, u, x, y, nx, ny) => {
    const col = band(R, 3, { hi: o.hi ?? 0.3, lo: o.lo ?? 0.3 })(q, u, x, y, nx, ny);
    return col;
  }, { flat: !!o.flat });

  function hand(L, R, C2, el, hd, far, style) {
    const u = unit(el, hd), ang = (Math.atan2(u[0], u[1]) * 180) / Math.PI; let st = style, flip = false;
    if (!st) { if (Math.abs(ang) <= 38) st = 'hang'; else if (Math.abs(ang) >= 138) st = 'up'; else { st = 'fwd'; flip = ang < 0; } }
    const h = HANDS[kind][st];
    put(L, spr(h.g, handPal(R, C2), id + (far ? 'd' : 'n')), h.at, hd, flip);
  }
  function arm(L, a, far) {
    if (!a) return;
    const R = far ? SD : SK, C2 = far ? CD : CL, sh = T(a.sh || (far ? g.shF : g.shN)), el = T(a.el), hd = T(a.hand || a.fist || a.wr);
    const m = MASS * (0.72 + K * 0.3), lu = len(sub(el, sh)), lf = len(sub(hd, el));
    const w = ghoul ? (sp.fat ? [5.2, 4.4, 3.6] : [3.8, 3.2, 2.8]) : [5, 4.2, 3.2];
    const w0 = Math.min(w[0] * m, lu * 0.95 + 1.5), w1 = Math.min(w[1] * m, lf * 0.9 + 1.5), w2 = Math.min(w[2] * m, w1);
    const u = unit(el, hd), n = [-u[1], u[0]], out = n[0] <= 0 ? 1 : -1;   // the side of the forearm that faces back
    // the forearm's fin (river folk): a rayed web behind the arm, in the kind's dye
    if (sp.spur === 'fin' && lf > 4) {
      const d = 3.2 * m, a0 = add(el, u, 0.5), a1 = add(add(el, u, lf * 0.3), n, out * (w1 / 2 + d)), a2 = add(hd, u, -1.5);
      L.poly([a0, a1, a2], (x, y) => { const w2 = sub([x + 0.5, y + 0.5], el), al = w2[0] * u[0] + w2[1] * u[1]; return ix(C2, Math.floor(al) % 3 === 0 ? 4 : 2); });
    }
    muscle(L, [el, add(el, u, lf * 0.4), add(hd, u, -0.6)], [w1, w1 * (ghoul ? 0.92 : 1.06), w2], R, { flat: true });
    muscle(L, [sh, add(sh, unit(sh, el), lu * 0.42), el], [w0, w0 * (ghoul ? 0.9 : 1.04), w1 + 0.2], R);
    if (sp.spur === 'spike') { const q = add(el, n, out * (w1 / 2 + 0.5)); L.px(R0(q[0]), R0(q[1]), ix(R, 5)); const q2 = add(q, n, out); L.px(R0(q2[0]), R0(q2[1]), far ? ix(R, 5) : claw); }
    if (sp.spur === 'knob') { const q = add(el, n, out * (w1 / 2 - 0.4)); L.rect(R0(q[0] - 0.5), R0(q[1] - 0.5), 2, 2, ix(R, 5)); }
    hand(L, R, C2, el, hd, far);
    if (!far) {
      const cap = atlas[s.shoulder];
      if (cap) c.stamp(L, sh, cap, -7, -5, lift(main));          // the rebuilt shoulder piece, a step up so it parts from the arm
      if (fish) { const q = add(sh, [1, -1 - w0 * 0.3]); L.rect(R0(q[0]), R0(q[1]), 2, 1, SK[5]); }   // a wet glint
    }
  }
  function foot(L, R, C2, l, ank, far) {
    const set = FEET[kind], pal = handPal(R, C2), key = id + (far ? 'fd' : 'fn');
    if (flat) { const t = plus(ank, -2, -5); muscle(L, [ank, t], [3, 2], R, { flat: true }); L.px(R0(t[0]), R0(t[1]) - 1, pal.c); return; }
    if ((l.pitch || 0) > 22) { put(L, spr(set.tip.g, pal, key), set.tip.at, ank); return; }
    const f = set.flat, gap = F.oy - 1 - R0(ank[1]), y = gap >= 1 && gap <= 5 ? F.oy - 1 : R0(ank[1]) + 2;
    for (let yy = R0(ank[1]); yy <= y - f.g.length; yy++) { L.px(R0(ank[0]) - 1, yy, R[2]); L.px(R0(ank[0]), yy, R[3]); L.px(R0(ank[0]) + 1, yy, R[4]); }
    put(L, spr(f.g, pal, key), f.at, [ank[0], y]);
  }
  function leg(L, l, far) {
    const R = far ? SD : SK, C2 = far ? CD : CL, root = T(l.root), knee = T(l.knee), ank = T(l.ankle || l.ank);
    const m = MASS * (0.72 + K * 0.3), lt = len(sub(knee, root)), ls = len(sub(ank, knee));
    const w = ghoul ? (sp.fat ? [6.6, 5.2, 4] : [4.6, 3.8, 3]) : kind === 'liz' ? [7, 5.2, 3.4] : [6.4, 5, 3.4];
    const w0 = Math.min(w[0] * m, lt * 0.9 + 2), w1 = Math.min(w[1] * m, ls * 0.8 + 2), w2 = Math.min(w[2] * m, w1);
    const u = unit(knee, ank), n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1;
    foot(L, R, C2, l, ank, far);
    // the calf's fin (the big river folk)
    if (fish && heavy && ls > 6 && !flat) { const a0 = add(knee, u, 1.5), a1 = add(add(knee, u, ls * 0.4), n, bk * (w1 / 2 + 3)), a2 = add(ank, u, -2); L.poly([a0, a1, a2], (x, y) => ix(C2, (x + y) % 3 === 0 ? 4 : 2)); }
    muscle(L, [knee, add(add(knee, u, ls * 0.36), n, bk * 0.7), ank], [w1, w1 * (ghoul && !sp.fat ? 0.9 : 1.1), w2], R, { flat: true });
    muscle(L, [root, add(root, unit(root, knee), lt * 0.4), knee], [w0, w0 * (ghoul && !sp.fat ? 0.9 : 1.04), w1 + 0.4], R);
    if (!flat) { const q = add(knee, n, -bk * (w1 / 2 - 1)); L.rect(R0(q[0] - 0.5), R0(q[1] - 0.5), 2, 2, ix(R, 5)); }   // the knee cap
    if (fish && !far && lt > 6) { const q = add(add(root, unit(root, knee), lt * 0.35), n, -bk * (w0 / 2 - 1.2)); L.rect(R0(q[0]), R0(q[1]), 1, 2, SK[5]); }   // wet
  }

  // The trunk, row by row from the neck to the pelvis along the spine. n counts rows from the neck, m columns from
  // the spine (back negative, belly positive). Past 45 degrees the rows become columns (a body lying down).
  function chest(L) {
    const dx = neck[0] - hip[0], dy = neck[1] - hip[1], upright = Math.abs(dy) >= Math.abs(dx);
    const N = Math.max(5, R0(upright ? Math.abs(dy) : Math.abs(dx))), sg = upright ? (dy < 0 ? 1 : -1) : dx > 0 ? -1 : 1;
    const fs = upright ? 1 : dx > 0 ? 1 : -1;       // which way the belly faces on the minor axis
    const A = upright ? 1 : 0, B = 1 - A, R = SK, wd = K * (heavy ? 1.14 : 1);
    const keel = sp.keel || 0;
    const prof = (t) => {
      const sn = Math.sin(Math.PI * clamp(t)), tt = clamp(t);
      if (fish) return [3.5 + 1.1 * Math.sin(Math.PI * clamp(tt * 0.9)), 3.9 + (1.9 + keel) * Math.sin(Math.PI * clamp(tt * 0.92 + 0.08))];
      if (kind === 'liz') return [3.7 + 1.2 * Math.sin(Math.PI * clamp(tt * 0.85)), 4.2 + 1.9 * Math.sin(Math.PI * clamp(tt * 0.8 + 0.06))];
      if (sp.fat) return [4.2 + 1.7 * Math.sin(Math.PI * clamp(tt * 1.25)), 3.8 + 3.6 * Math.sin(Math.PI * clamp((tt - 0.22) / 0.78))];
      if (sp.lank) return [3.2 + 1.5 * Math.sin(Math.PI * clamp(tt * 1.5)), 2.6 + 2.2 * Math.sin(Math.PI * clamp(tt * 1.7 + 0.1)) + (tt > 0.8 ? (tt - 0.8) * 5 : 0)];
      return [3.8 + 2.4 * Math.sin(Math.PI * clamp(tt * 1.3)), 3.4 + 1.8 * sn];
    };
    const ribs = ghoul ? (sp.fat ? 2 : sp.lank ? 4 : 3) : 0;
    const plate = fish ? 3 : kind === 'liz' ? 4 : 0;
    for (let n = -1; n <= N + 2; n++) {
      const t = n / N, [pb, pf] = prof(t), tp = n < 0 ? 0.62 : n > N ? 0.84 - (n - N) * 0.1 : 1;
      const back = Math.max(2, R0(pb * wd * tp)), front = Math.max(2, R0(pf * wd * tp)), w = back + front;
      const maj = (upright ? neck[1] : neck[0]) + n * sg, cen = R0((upright ? neck[0] : neck[1]) + ((upright ? hip[0] : hip[1]) - (upright ? neck[0] : neck[1])) * clamp(t, -0.1, 1.15));
      const px = (m, col) => { const mi = cen + m * fs; L.px(A ? mi : R0(maj), A ? R0(maj) : mi, col); };
      for (let m = -back; m <= front; m++) {
        const q = (m + back) / w; let i = q < 0.16 ? 1 : q < 0.4 ? 2 : q < 0.74 ? 3 : 4, col;
        if (n <= 0 && q > 0.3) i += 1;                 // the shoulders catch the light
        if (n >= N && q > 0.3) i -= 1;                 // the pelvis turns under
        if (ghoul) {
          const r = n - 2, rr = ((r % 3) + 3) % 3, inRibs = r >= 0 && r < ribs * 3 && m >= -1;
          if (inRibs && rr === 2 && m < front) i = 1;                                 // the hollow between two ribs
          else if (inRibs && rr === 0 && m > 0) i += 1;                               // the rib's lit top
          if (!inRibs && n > 2 + ribs * 3 && sp.fat && q > 0.62 && n < N) i = n < N - 2 ? 5 - (m === front ? 1 : 0) : 3;   // the sagging belly
          if (!inRibs && n > 2 + ribs * 3 && !sp.fat && q > 0.5) i -= 1;              // the hollow under the ribs
          if (m === -back && n >= 1 && n < N) i = n % 3 < 2 ? 4 : 1;                  // the knobs of the spine
          col = ix(R, i);
        } else {
          const cc = Math.floor((m + back) / 3), r3 = (m + back) % 3, ph = (n + (cc % 2) * 2) % 4;
          if (m > front - plate && n >= 1 && n <= N) {                                // the belly's scutes
            const edge = n % 3 === 2;
            i = edge ? 4 : m === front ? 5 : 5;
            if (!edge && n % 3 === 0 && m >= front - 1 && n < N * 0.55) i = 6;        // lit lips of the upper scutes
            if (t > 0.72 && !edge) i = 4; if (t > 0.72 && edge) i = 3;
          } else if (i >= 2 && ph === 0 && r3 < 2 && n > 0 && n < N) i -= 1;           // brick rows of scales
          if (sp.gills && n >= 2 && n <= 6 && m >= -1 && m <= 1) i = n % 2 ? i + 1 : 1;   // the gill slits and their lips
          col = ix(R, i);
        }
        px(m, col);
      }
      // down the back, outside the spine
      if (fish && sp.fin && n >= 1 && n <= R0(N * 0.78)) {
        const e = R0(sp.fin * Math.sin(Math.PI * clamp((n - 0.5) / (N * 0.78))) + 0.2);
        for (let j = 1; j <= e; j++) px(-back - j, ix(CL, n % 3 === 1 ? 4 : j === e ? 3 : 2));
      }
      if (kind === 'liz' && sp.spines !== 0 && n >= 1 && n < N && n % 4 === 1) { px(-back - 1, R[5]); px(-back - 2, claw); }
      if (kind === 'liz' && sp.spines !== 0 && n >= 1 && n < N && n % 4 === 2) px(-back - 1, R[4]);
      if (sp.hump && n >= 2 && n < N - 2 && n % 4 === 2) { px(-back - 1, R[5]); px(-back - 2, R[4]); }
    }
        // the recast's own gear, hung as it hangs it
    if (!flat && s.tail >= 8) {
      c.stamp(L, hip, atlas.baldric, -6, -3, main);
      if (s.tail >= 14) c.bone(L, hip, plus(hip, -wind - 4, s.tail * 0.7), atlas.veil, main);
      if (heavy) c.stamp(L, neck, atlas.collar, -6, -3, main);
    }
  }
  // The drakes' tail, from the small of the back to the floor, behind everything: thick at the root, the pale belly
  // along its underside, dark rings over the top. It follows the native pose's own tail words (tl, tlift) and lags
  // the body by the recast's wind. The native painter's thin tail stands down for it (p.recast.tail).
  function back() {
    c.back();
    if (kind !== 'liz' || !sp.tail) return;
    p.recast.tail = true;
    const [Lt, w0] = sp.tail, U = unit(hip, neck), Bk = [U[1], -U[0]], tl = p.tl || 0, fl = F.oy;
    const r = add(add(hip, U, 1.5), Bk, 2.5), up = sp.tailUp || 0, tip = [hip[0] - Lt + tl, up ? r[1] + up - tl : Math.min(fl - 1.5 - (p.tlift || 0), r[1] + Lt)], ct = [r[0] - Lt * 0.62, r[1] + (up ? 1 : 3) + tl * 0.3 - wind * 0.6];
    const pts = [], ws = [], n = 7;
    for (let j = 0; j <= n; j++) { const t = j / n, a = 1 - t; pts.push([a * a * r[0] + 2 * a * t * ct[0] + t * t * tip[0], a * a * r[1] + 2 * a * t * ct[1] + t * t * tip[1]]); ws.push(w0 + (1.4 - w0) * Math.pow(t, 0.62)); }
    c.part((L) => ribbon(L, pts, ws, (q, u, x, y, nx, ny) => {
      const dn = q * (ny > 0 ? 1 : -1);    // +1 on the underside
      if (dn > 0.42) return SK[u > Lt * 0.8 ? 4 : 5];
      if (dn < -0.55) return SK[4];
      return SK[Math.floor(u / 4) % 2 && dn < 0.1 ? 2 : 3];
    }));
  }
  // The frill spitter's frill: a rayed fan in its own ember dye round the back of the skull, folded to a collar at
  // rest and thrown wide as the native pose asks (p.fr), so its flare is the tell it always was.
  function head(L, q) {
    if (sp.frill && !flat) {
      const fr = clamp(p.fr || 0), cx = R0(neck[0]) - 1, cy = R0(neck[1]) - 4, Rm = 4.5 + 7 * fr;
      for (let y = cy - 14; y <= cy + 14; y++) for (let x = cx - 14; x <= cx + 6; x++) {
        const ddx = x - cx, ddy = y - cy, d = Math.hypot(ddx, ddy), a = (Math.atan2(ddy, ddx) * 180) / Math.PI;
        const back = a <= -62 || a >= 118; if (!back) continue;
        const ai = Math.floor(((a + 360) % 360) / 15), rr = Rm * (ai % 2 ? 1 : 0.86); if (d > rr) continue;
        L.px(x, y, ix(CL, (((a + 360) % 360) % 15) < 4 ? 5 : d > rr - 1.2 ? 4 : d < 3 ? 2 : 3));
      }
    }
    c.head(L, q);
  }
  F.marsh = { up: new Map([...[2, 3, 4].map((i) => [SK[i], SK[i + 1]]), ...[1, 2, 3, 4].map((i) => [SD[i], SD[i + 1]])]) };
  return { cloth: true, back, leg, chest, head, arm, part: c.part, neck, near: c.near };
}

// After the outline: every skin pixel on a true upper edge (ink above it, open air above that) steps one tone up its
// own ramp, so the dark kinds keep a lit crown, shoulder and back against dark stone. Hard edges only.
export function marshFinish(F) {
  const up = F.marsh && F.marsh.up; if (!up) return;
  const img = F.img, w = img.w, h = img.h, src = img.d.slice(), a = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] : 0);
  for (let y = 2; y < h; y++) for (let x = 0; x < w; x++) {
    const n = up.get(src[y * w + x]); if (!n) continue;
    if (a(x, y - 1) !== INK || a(x, y - 2) >>> 24) continue;
    img.d[y * w + x] = n;
  }
}
// A real recoil when struck: the trunk thrown back off the blow and the far arm flung out behind, then half way home.
export function marshPose(p, id, n, i) {
  if (!SPEC[id] || !/hurt|reel/.test(n) || !p.hip || i > 1) return;
  p.lean = (p.lean || 0) - (i ? 4 : 11);
  if (p.hip[1] > 8) p.hip = [p.hip[0] - (i ? 1 : 2), p.hip[1]];
  if (!p.afT && !p.hfA && !p.both && Array.isArray(p.af)) p.af = i ? [-28, 12] : [-62, -18];
}

// The technique clips take their blow boxes from the painted weapon and fist (effect() in _orders.mjs). These are the
// boxes of the base revision (8ec308a), kept to the pixel.
const HITS = {
  gillwretch: {sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},nick:{4:[12,-41,10,18],5:[12,-27,19,25],6:[12,-30,22,27]},fang:{4:[12,-39,13,13],5:[12,-29,20,13],6:[12,-29,21,13]}},
  merrow: {pin:{4:[12,-38,34,11],5:[12,-38,37,13],6:[12,-37,40,13]},sweep:{4:[12,-56,11,17],5:[12,-57,19,30],6:[12,-53,34,40]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
  bosun: {hook:{4:[12,-41,29,36],5:[12,-30,27,30],6:[12,-27,29,27]},javelin:{4:[11,-40,26,4],5:[32,-38,26,4],6:[53,-36,26,4]},stock:{4:[12,-48,21,13],5:[12,-50,19,13],6:[12,-50,18,13]}},
  tidepriest: {gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]}},
  lizardman: {split:{4:[12,-45,24,32],5:[12,-37,28,34],6:[12,-27,26,27]},nick:{4:[12,-58,20,25],5:[12,-56,18,23],6:[12,-47,19,24]},lift:{4:[12,-43,29,36],5:[12,-49,29,37],6:[12,-40,26,34]}},
  lizjavelin: {pin:{4:[12,-47,27,13],5:[12,-47,23,13],6:[12,-48,22,13]},javelin:{4:[11,-29,26,4],5:[32,-25,26,4],6:[53,-27,26,4]},sweep:{4:[12,-61,25,28],5:[12,-56,18,28],6:[12,-49,23,32]}},
  drakeshaman: {breath:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},cinder:{4:[11,-30,19,7],5:[32,-29,19,7],6:[53,-26,19,7]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
  frillspitter: {sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},fang:{4:[12,-24,16,13],5:[12,-23,18,13],6:[12,-25,16,13]},flare:{4:[11,-35,18,7],5:[32,-39,18,7],6:[53,-33,18,7]}},
  nix: {nick:{4:[12,-30,20,26],5:[12,-35,19,28],6:[12,-30,16,26]},nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
  grindylow: {fang:{4:[12,-23,30,13],5:[12,-20,33,13],6:[12,-21,31,13]},hook:{4:[12,-38,31,33],5:[12,-40,32,37],6:[12,-24,32,24]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
  weirwarden: {pin:{4:[12,-32,55,13],5:[12,-27,56,13],6:[12,-24,56,13]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
  mireghoul: {hook:{4:[12,-53,32,33],5:[12,-38,37,35],6:[12,-24,38,24]},fang:{4:[12,-38,31,13],5:[12,-29,31,13],6:[12,-20,36,13]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
  lankghast: {reap:{4:[12,-72,43,42],5:[12,-51,53,51],6:[12,-27,51,27]},wheel:{4:[12,-53,43,47],5:[12,-38,53,38],6:[12,-51,51,48]},curse:{4:[11,-44,20,7],5:[32,-40,20,7],6:[53,-40,20,7]}},
  rootgnawer: {fang:{4:[12,-37,33,13],5:[12,-25,32,13],6:[12,-20,31,13]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},hook:{4:[12,-54,35,36],5:[12,-37,45,37],6:[12,-23,39,23]}},
};
export const marshHits = (id, move) => (HITS[id] ? HITS[id][move] : null);
