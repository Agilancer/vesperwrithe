// The Household's eleven servants and dancers (foe_servants: butler, maid, jester, valet, footman, herald, seamstress,
// candlepage, doll, marionette, ballerina), taken through the art directive. 19 December 2026.
//
// The 18 December designs stand: each kind's head, headgear, ruff, belt, colours, weapon and build are the rows of
// costume('court') in _recast.mjs and the harness's own drawings. What was wrong was the rendering and the motion: all
// eleven stood in the same 7 to 21 degree crouch on one body, trunk, limbs and skirts were sampled noise masks (cloth,
// leather and porcelain read as one mottled surface at 1x), hands were grey balls, and nobody moved above the hips.
//   posture     the stance column of the eleven rows is each kind's own stand (the butler and the footman bolt upright,
//               the seamstress stooped, the jester sprung); they stand on Straker's skeleton (hip 31.5, neck 48).
//   courtKit    called by harness() for role 'court' with the harness's own kit: head and headgear are kept; trunk,
//               limbs, hands, skirts and tails are redrawn here as lit forms in hard steps on the design's own ramps
//               (never a turned bitmap), each kind with its own livery placed by hand in the spine's own space:
//               butler     swallow tails that lag, a white shirt front and gloves, a napkin over the far forearm
//               maid       a white apron and bib over the teal frock, a bow at the back of the waist
//               jester     motley halves and lozenges, a dagged hem with bells that swing
//               valet      a striped waistcoat with gilt buttons, shirt cuffs
//               footman    frogged livery, a stiff coat skirt with a gilt hem, white gloves
//               herald     a quartered tabard with a gilt border that swings from the shoulders
//               seamstress a narrow high-waisted frock, a tape measure round the neck, a pocket of pins
//               candlepage a short doublet and puffed trunk hose
//               doll       a bell skirt over a lace petticoat, a sash bow, ball-jointed porcelain limbs
//               marionette a jointed wooden trunk and limbs with pegs at every joint
//               ballerina  a pleated tutu that bounces a beat behind her, a boned bodice, ribboned slippers
//   courtPose   called by remake() just before the rig renders: the walk's upper body (shoulders against hips, the
//               head a beat behind, each kind in its own manner: the butler glides, the footman ticks, the jester and
//               the dancers bounce, the marionette hangs and swings), a hurt that snaps the head and throws the arms,
//               and what the cloth reads (p.cv).
//   blow boxes  the technique clips' boxes are measured off the drawing by _orders.mjs, so the tuned ones are kept
//               in COURT_BOXES below and handed back through rosters[id].keep (as the street fighters' are).
// Still short: the fallen bodies are the standing drawings laid along their bones (the headgear is lost, an arm stands
// up, as before); the technique clips' choreography is the roster's; the shoulders do not turn against the hips (the
// folk rig has no twist), only the arms, head and cloth do; the maid's frock now falls to her shoes to cover a linen
// block the family rig paints under it; the candle page and the marionette are the least reworked.
// Nothing here writes to a shared table. Clip names, frame counts, timings, events and boxes are as they were.
import { PHOBOS as P, HERO, ENV, INK } from '../palette.mjs';
import { ribbon, LIGHT } from '../rig.mjs';
const SKIN = HERO.skin, LEA = P.leather, GOLD = ENV.gold, BONE = P.bone, R = Math.round;
const at = (Rm, i) => Rm[Math.max(0, Math.min(Rm.length - 1, i))];
const litv = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
// a lit form in hard steps: shadow, body, light, and a rim one step up where the key light strikes it squarely
const cel = (Rm, i, o = {}) => (s, u, x, y, nx, ny) => { const v = litv(s, nx, ny) + (o.bias || 0); return at(Rm, i + (v > (o.hi ?? 0.72) ? 1 : 0) + (o.rim !== false && v > 0.855 ? 1 : 0) - (v < (o.lo ?? 0.42) ? 1 : 0)); };
const limb = (L, a, b, w0, w1, Rm, i, o = {}) => ribbon(L, [a, b], [w0, w1], cel(Rm, i, o), o);
const strap = (L, a, b, w, c0, c1) => ribbon(L, [a, b], [w, w], (s) => (s < 0 ? c1 : c0), { flat: true });
const mixp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const px = (L, q, c) => L.px(R(q[0]), R(q[1]), c);
const stampR = (L, q, rows, Rm, d = 0, x = 0, y = 0) => rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') L.px(R(q[0]) + x + i, R(q[1]) + y + j, row[i] === 'k' ? INK : at(Rm, +row[i] + d)); });

// ------------------------------------------------------------------------------------------------ the eleven
// build (limb and trunk width), hands (skin, glove or porcelain), legs, skirt, and what the trunk wears
const DRESS = new Set(['maid', 'seamstress', 'doll', 'ballerina']);
const JOINTED = new Set(['doll', 'marionette', 'ballerina']);
const LOOK = {
  butler: { k: 1.02, hand: BONE, hi: 3 }, maid: { k: 0.94, hand: SKIN, hi: 2 }, jester: { k: 0.92, hand: SKIN, hi: 2 },
  valet: { k: 0.96, hand: SKIN, hi: 2 }, footman: { k: 1.06, hand: BONE, hi: 3 }, herald: { k: 1.04, hand: SKIN, hi: 2 },
  seamstress: { k: 0.9, hand: SKIN, hi: 2 }, candlepage: { k: 0.9, hand: SKIN, hi: 2 }, doll: { k: 0.84, hand: BONE, hi: 3 },
  marionette: { k: 0.8, hand: BONE, hi: 2 }, ballerina: { k: 0.82, hand: BONE, hi: 3 },
};
const HAND = ['.122', '1223', '0123', '0112', '.01'], MITT = ['.233', '2334', '1234', '1223', '.12'];
const FOOT = ['..2332', '..3321', '.23321', '.3322222', '112222332', 'kkkkkkkkkk'];
const SLIPPER = ['..43', '..32', '.2343', '.34432', '1233443', '.kkkkkk'];
const BOW = ['3..3', '434.', '.32.', '323.', '2..2'];

export function courtKit(kit0, { F, g, p, T, s, wind, flat, atlas, main, dim, stamp, bone }) {
  const id = s.id, K = LOOK[id], k = K.k, cloth = P[s.dye] || HERO[s.dye], trim = [main.g, main.g, main.h, main.i, main.j], cv = p.cv || {};
  const d1 = (far) => (far ? -1 : 0), neck = kit0.neck, hip = T(g.hip || g.H);
  const dv = [hip[0] - neck[0], hip[1] - neck[1]], len = Math.hypot(dv[0], dv[1]) || 1, u = [dv[0] / len, dv[1] / len], n = [u[1], -u[0]];
  const A = (t, v) => [neck[0] + u[0] * t + n[0] * v, neck[1] + u[1] * t + n[1] * v];
  const swing = cv.sw ?? wind, floor = F.oy - 1;
  const peg = (L, q, Rm, d = 0) => { const x = R(q[0]), y = R(q[1]); L.rect(x - 1, y - 1, 3, 3, at(Rm, 2 + d)); L.px(x, y, INK); L.px(x, y - 1, at(Rm, 4 + d)); };

  // a skirt hung from the waist in rows: back and front edges fall and flare, the hem trails the wind, pleats are a
  // dark line with a lit lip on the light's side, the front panel is lit and the back falls into shadow
  function skirt(L, o) {
    const y0 = R(hip[1]) + (o.y0 ?? -1), h = Math.max(2, Math.min(o.len, floor - y0)), ease = (t) => (o.bell ? Math.sin(t * 1.5708) ** 0.8 : t * (0.55 + 0.45 * t));
    for (let j = 0; j <= h; j++) {
      const t = j / h, drift = -(o.wind ?? swing) * t * t * (o.lag ?? 1), cx = hip[0] + (o.cx || 0) + drift;
      let xb = R(cx - o.top - (o.back - o.top) * ease(t)), xf = R(cx + o.top + (o.front - o.top) * ease(t) + (o.kick || 0) * t * t);
      for (let x = xb; x <= xf; x++) {
        const sx = (x - xb) / Math.max(1, xf - xb), fold = o.folds ? (sx * o.folds + t * 0.35) % 1 : 0.5, fw = 1 / Math.max(1, (xf - xb) / (o.folds || 1));
        if (o.zig && j > h - 3 && ((x - xb + (j - h + 3)) % o.zig) >= o.zig - 2 * (j - h + 3)) continue;
        let i = (o.i ?? 2) + (sx > 0.58 && sx < 0.9 ? 1 : 0) - (sx < 0.24 ? 1 : 0);
        if (o.folds && t > 0.18) { if (fold < fw) i -= 1; else if (fold < 2 * fw && sx > 0.3) i += 1; }
        if (j < 2 && o.yoke !== false) i -= 1;
        let c = at(o.R, i);
        if (o.paint) c = o.paint(sx, t, x - xb, j, i, xf - xb, h) ?? c;
        if (o.trim && j >= h - 1) c = at(o.trim, j === h ? 1 : sx > 0.4 ? 4 : 3);
        if (o.lace && j === h) c = (x & 1) ? at(o.lace, 5) : 0;
        if (c) L.px(x, y0 + j, c);
      }
    }
  }
  function hand(L, q, far, open) { stampR(L, q, K.hand === SKIN ? HAND : MITT, K.hand, (K.hand === SKIN ? K.hi - 1 : 1) + d1(far), -2, -2); if (open) px(L, [q[0] + 2, q[1] - 3], at(K.hand, K.hi + 1)); }

  function leg(L, l, far) {
    const root = T(l.root), knee = T(l.knee), an = T(l.ankle || l.ank), d = d1(far);
    if (JOINTED.has(id)) { // turned and jointed: porcelain or painted wood, a ball at the knee, a slipper
      const wood = id === 'marionette';
      limb(L, root, knee, 5.2 * k, 4 * k, BONE, 3 + d, { rim: !far }); limb(L, mixp(knee, an, 0.12), an, 4.2 * k, 2.8 * k, BONE, 3 + d, { rim: !far });
      peg(L, knee, wood ? cloth : BONE, wood ? 1 + d : d);
      if (id === 'ballerina') for (const t of [0.62, 0.8]) { const c = mixp(knee, an, t); strap(L, [c[0] - 2, c[1] - 0.8], [c[0] + 2, c[1] + 0.8], 1, at(cloth, 3 + d), at(cloth, 2 + d)); }
      if (wood) px(L, mixp(root, knee, 0.5), at(BONE, 2 + d));
      const toe = flat ? [an[0] + 2, an[1] - 5] : l.pitch > 16 || id === 'ballerina' ? [an[0] + 2.5, an[1] + 5] : null;
      if (toe) { limb(L, an, toe, 3.6, 2.2, cloth, 3 + d, { rim: !far }); px(L, toe, at(cloth, 1)); }
      else stampR(L, an, SLIPPER, cloth, d, -2, -3);
      return;
    }
    const hose = id === 'candlepage' || id === 'herald' || id === 'footman';
    if (DRESS.has(id)) limb(L, root, knee, 5 * k, 4.4 * k, cloth, 1 + d, { rim: false });
    else if (hose) { limb(L, root, mixp(root, knee, 0.72), 8.4 * k, 7.6 * k, cloth, 2 + d, { rim: false }); limb(L, mixp(root, knee, 0.6), knee, 5.4 * k, 4.8 * k, cloth, 1 + d, { rim: false });   // puffed trunk hose, paned
      for (const t of [0.2, 0.42]) px(L, mixp(root, knee, t), at(trim, 3 + d)); }
    else limb(L, root, knee, 6.8 * k, 5.4 * k, cloth, 2 + d, { rim: false });
    if (id === 'jester' && !far) { for (const t of [0.25, 0.6]) { const c = mixp(root, knee, t); px(L, c, BONE[4]); px(L, [c[0] + 1, c[1] + 1], BONE[3]); px(L, [c[0] - 1, c[1] + 1], BONE[3]); px(L, [c[0], c[1] + 2], BONE[2]); } }
    limb(L, knee, an, 5.4 * k, 4.2 * k, LEA, 2 + d);                                             // the boot
    { const c = mixp(knee, an, 0.1); strap(L, [c[0] - 3 * k, c[1]], [c[0] + 3 * k, c[1]], 1.6, at(LEA, 4 + d), at(LEA, 3 + d)); }
    if (flat) limb(L, an, [an[0] - 1.5, an[1] - 7], 4.4, 3.2, LEA, 2 + d); else stampR(L, an, FOOT, LEA, 1 + d, -3, -3);
    if (id === 'jester' && !flat) { px(L, [an[0] + 6, an[1] + 1], at(cloth, 3 + d)); px(L, [an[0] + 7, an[1]], at(cloth, 4 + d)); px(L, [an[0] + 7, an[1] - 1], GOLD[4]); }
  }

  function arm(L, j, far) {
    if (!j) return;
    const sh = T(j.sh || (far ? g.shF : g.shN)), el = T(j.el), hd = T(j.hand || j.fist || j.wr), d = d1(far), open = !far && p.hn === 'open';
    if (JOINTED.has(id)) {
      const wood = id === 'marionette', Rm = wood ? cloth : BONE, i0 = wood ? 4 : 3;
      if (id === 'doll' && !flat) ribbon(L, [sh, mixp(sh, el, 0.6)], [8.4 * k, 6.6 * k], cel(cloth, 3 + d));           // her puffed sleeve
      limb(L, id === 'doll' ? mixp(sh, el, 0.5) : sh, el, 4 * k, 3.2 * k, Rm, i0 + d, { rim: !far }); limb(L, el, hd, 3.4 * k, 2.6 * k, BONE, 3 + d, { rim: !far });
      peg(L, el, Rm, d); if (id !== 'doll') peg(L, sh, Rm, d);
      if (id === 'doll') { const c = mixp(sh, el, 0.6); strap(L, [c[0] - 3, c[1]], [c[0] + 3, c[1]], 1.4, at(BONE, 5 + d), at(BONE, 4 + d)); }
      hand(L, hd, far, open); return;
    }
    const puff = s.shoulder === 'puff' || id === 'candlepage' || id === 'jester';
    if (puff) { ribbon(L, [mixp(sh, el, -0.08), mixp(sh, el, 0.62)], [8.6 * k, 6.4 * k], cel(cloth, 3 + d)); limb(L, mixp(sh, el, 0.5), el, 5 * k, 4.2 * k, cloth, 2 + d, { rim: false });
      if (!far) { px(L, mixp(sh, el, 0.3), at(cloth, 1)); px(L, [mixp(sh, el, 0.3)[0] - 2, mixp(sh, el, 0.3)[1] + 1], at(cloth, 1)); } }           // a slash in the puff
    else limb(L, sh, el, 6.4 * k, 5 * k, cloth, 3 + d);
    limb(L, el, hd, 4.8 * k, 3.6 * k, cloth, 2 + d, { rim: false });
    { const a = mixp(el, hd, 0.72), b = mixp(el, hd, 0.94), cuff = id === 'butler' || id === 'valet' || id === 'maid' || id === 'seamstress' ? BONE : trim;   // the cuff: linen on the servants, the livery's braid on the others
      limb(L, a, b, 4.6 * k, 4.4 * k, cuff, 3 + d, { flat: true, rim: false }); }
    if (id === 'footman' && !far) for (const t of [0.3, 0.5]) { const c = mixp(el, hd, t); px(L, c, at(trim, 3)); px(L, [c[0], c[1] + 1], at(trim, 2)); }
    if (id === 'butler' && far && !flat && !p.cast) { const c = mixp(el, hd, 0.55); for (let j2 = 0; j2 < 9; j2++) { const w = j2 < 7 ? 2 : 1, x = R(c[0] - 1 - (cv.lag || 0) * j2 / 9), y = R(c[1]) + j2 - 1; L.rect(x, y, w + 1, 1, at(BONE, j2 < 2 ? 5 : 4)); L.px(x, y, at(BONE, 3)); } }   // the napkin over his arm
    if (id === 'seamstress' && !far) { const c = mixp(el, hd, 0.6); L.rect(R(c[0]) - 1, R(c[1]) - 2, 3, 2, at(P.blood, 3)); L.px(R(c[0]), R(c[1]) - 3, P.plate[6]); L.px(R(c[0]) + 1, R(c[1]) - 3, P.plate[5]); }   // the pincushion at her wrist
    hand(L, hd, far, open);
    if (!far && s.shoulder !== 'puff' && !flat) { const cap = atlas[s.shoulder]; stamp(L, sh, cap, -Math.floor(Math.max(...cap.map((l) => l.length)) * 0.68), -Math.floor(cap.length * 0.43), main); }
  }

  function back() {
    if (flat) return;
    if (id === 'butler') kit0.part((L) => { // the swallow tails, a beat behind him
      for (const [o, i] of [[-1.5, 1], [1.5, 2]]) { const a = A(len - 2, -3 + o), b = [a[0] - 3 - swing * 1.3 + o, a[1] + s.tail + 2]; ribbon(L, [a, mixp(a, b, 0.5), [b[0] - swing * 0.5, b[1]]], [6, 5, 2.4], (sd) => at(cloth, i + (sd > 0.35 ? 1 : 0)), { flat: true }); }
    });
    if (id === 'maid' || id === 'doll') kit0.part((L) => { // the bow of her apron strings / her sash, at the small of the back
      const q = A(len - 2, -5 * k), Rm = id === 'maid' ? BONE : trim; stampR(L, q, BOW, Rm, 1, -3, -2);
      for (let j2 = 0; j2 < (id === 'maid' ? 8 : 6); j2++) { L.px(R(q[0] - 2 - swing * j2 / 8), R(q[1]) + 2 + j2, at(Rm, 3)); L.px(R(q[0] - swing * j2 / 6), R(q[1]) + 2 + j2, at(Rm, 4)); }
    });
    if (id === 'herald') kit0.part((L) => { const a = A(2, -3), b = [a[0] - 5 - swing, a[1] + len + s.tail - 4]; ribbon(L, [a, b], [8, 10], (sd, uu) => (uu > len + s.tail - 8 ? at(trim, 2) : at(cloth, sd > 0.2 ? 2 : 1)), { flat: true }); });   // the tabard's back panel
  }

  function chest(L) {
    const w = k, men = !DRESS.has(id);
    if (flat) { // laid out: the trunk, and the skirt along the thighs
      if (id === 'ballerina') { const a = [hip[0] + u[0] * 2, hip[1] - 9], b = [hip[0] + u[0] * 2, floor]; ribbon(L, [a, b], [3, 5.6], (sd, uu) => (uu < 1.6 ? at(trim, 4) : at(cloth, sd > 0.2 ? 3 : (R(uu) & 1) ? 1 : 2)), { flat: true }); }   // the net stands on its edge
      else if (DRESS.has(id)) { const kn = mixp(T(g.legN.knee), T(g.legF.knee), 0.5); ribbon(L, [hip, kn], [9 * w, 14 * w], cel(cloth, 2, { rim: false }), { flat: true }); }
      ribbon(L, [A(1.5, 0), A(len * 0.5, 0), A(len, 0)], [12 * w, 10.4 * w, 9 * w], cel(cloth, 2));
      stamp(L, neck, atlas.ruff, -8, -3, main); return;
    }
    // ---- what hangs from the waist
    const stride = g.legN && g.legF ? (T(g.legN.knee)[0] - T(g.legF.knee)[0]) : 0, kick = Math.max(0, stride) * 0.35;
    if (id === 'maid') {
      skirt(L, { len: floor - 2 - R(hip[1]), top: 4.6, back: 10.5, front: 8.5, R: cloth, folds: 4, bell: true, kick, trim, paint: (sx, t, x, j, i, wd) => (sx > 0.56 && sx < 0.97 && t > 0.04 && t < 0.86 && !(t > 0.8 && (sx < 0.6 || sx > 0.93)) ? at(BONE, sx > 0.9 ? 3 : sx < 0.6 ? 3 : t > 0.8 ? 3 : (x & 3) === 1 && t > 0.2 ? 4 : 5) : null) });
    } else if (id === 'seamstress') {
      skirt(L, { len: s.tail, top: 4.4, back: 7, front: 6.4, R: cloth, i: 2, folds: 3, kick, trim, paint: (sx, t, x, j) => (sx > 0.6 && sx < 0.9 && j > 3 && j < 9 ? (j === 4 ? at(cloth, 4) : at(cloth, 1)) : null) });
      const q = [hip[0] + 3, R(hip[1]) + 2]; for (const o of [0, 2]) { L.px(R(q[0]) + o, q[1], P.plate[6]); L.px(R(q[0]) + o, q[1] + 1, P.plate[4]); }   // pins in her pocket
    } else if (id === 'doll') {
      skirt(L, { len: s.tail + 2, top: 4, back: 11, front: 10, R: BONE, i: 3, folds: 5, bell: true, lace: BONE, yoke: false, wind: swing * 1.2 });   // the petticoat
      skirt(L, { len: s.tail - 1, top: 4, back: 11.5, front: 10.5, R: cloth, i: 3, folds: 4, bell: true, trim: BONE, kick: kick * 0.5 });
    } else if (id === 'ballerina') {
      const b = cv.bounce || 0, tilt = cv.tilt || 0;
      for (const [dy, rx, ry, i, edge] of [[2 - b, 12.5, 3.2, 1, 0], [0.5 - b * 0.6, 14.5, 3.4, 3, 1]]) { // two layers of pleated net, the upper one edged in gilt
        const cx = hip[0] - swing * 0.5, cy = hip[1] + dy;
        for (let y = -6; y <= 6; y++) for (let x = -16; x <= 16; x++) { const yy = y - tilt * x / 14, m = (x / rx) ** 2 + (yy / ry) ** 2; if (m > 1) continue;
          const a = Math.atan2(yy * 3, x), pleat = Math.floor((a + 3.1416) * 5.1) & 1; let c = at(cloth, i + (yy < -0.4 && x > -4 ? 1 : 0) - (pleat && m > 0.25 ? 1 : 0) + (x > 6 && yy < 0.5 ? 1 : 0));
          if (edge && m > 0.8) c = at(trim, yy < 0 ? 4 : 3) ; L.px(R(cx) + x, R(cy) + y, c); }
      }
    } else if (id === 'herald') {
      skirt(L, { len: s.tail - 2, top: 5.4, back: 5.6, front: 6.6, R: cloth, i: 3, lag: 1.4, yoke: false, kick, paint: (sx, t, x, j, i, wd, h) => (x < 1 || x > wd - 1 || j >= h - 1 ? at(trim, j >= h ? 2 : x < 1 ? 2 : 4) : sx < 0.5 ? at(P.blood, t < 0.5 ? 2 : 3) : (t >= 0.5 ? at(P.blood, 3) : null)) });
    } else if (id === 'footman') {
      skirt(L, { len: s.tail - 3, top: 5.2, back: 8.6, front: 5.4, R: cloth, i: 2, folds: 2, lag: 0.5, trim, kick: kick * 0.5 });
    } else if (id === 'valet') {
      skirt(L, { len: s.tail - 5, top: 4.8, back: 6.4, front: 5.6, R: cloth, i: 2, lag: 0.8, paint: (sx, t, x) => ((x & 3) === 2 ? at(cloth, 1) : null) });
    } else if (id === 'candlepage') {
      skirt(L, { len: 5, top: 4.6, back: 6.4, front: 6, R: cloth, i: 3, trim, lag: 0.6 });
    } else if (id === 'jester') {
      skirt(L, { len: s.tail + 3, top: 4.6, back: 7.6, front: 7.4, R: cloth, i: 3, zig: 5, lag: 1.4, yoke: false, paint: (sx, t, x) => (Math.floor(x / 5) & 1 ? at(cloth, 1) : null) });
      for (let q = -6; q <= 6; q += 4) { const x = R(hip[0] + q - swing * 1.4 - (cv.jingle || 0)), y = R(hip[1]) + s.tail + 3 + (((q + 6) >> 2) & 1); L.px(x, y, GOLD[5]); L.px(x, y + 1, GOLD[3]); }   // the bells on the points
    } else if (id === 'marionette') {
      ribbon(L, [[hip[0], hip[1] - 1], [hip[0] - swing * 0.4, hip[1] + 5]], [9.6 * w, 8 * w], cel(cloth, 2));   // the pelvis block
    }
    // ---- the trunk
    const top = men ? 12.6 : 11.2, mid = men ? 10.8 : 9.4, low = men ? 9.4 : 7.4, base = 2;
    if (id === 'marionette') { // a turned chest block over a waist peg
      ribbon(L, [A(1, 0), A(len * 0.62, 0.2)], [12 * w, 9.4 * w], cel(cloth, 4));
      limb(L, A(len * 0.62, 0), A(len - 1, 0), 4, 4, BONE, 2, { flat: true, rim: false }); peg(L, A(len * 0.78, 0), BONE);
      for (let t = 4; t < len * 0.55; t += 3) px(L, A(t, 2.4), at(trim, 4)); px(L, A(len * 0.3, -3), at(cloth, 1));
    } else ribbon(L, [A(1.5, -0.3), A(len * 0.48, 0.1), A(len + 0.5, 0)], [top * w, mid * w, low * w], cel(cloth, base + (men ? 0 : 1)));
    const col = (t0, t1, v, c) => { for (let t = t0; t <= t1; t += 0.9) px(L, A(t, v), c); };
    if (id === 'butler') { // the shirt front, the white waistcoat's point, two studs; the coat's lapel edge
      for (let t = 2; t < len * 0.86; t += 0.8) { const wv = t < len * 0.55 ? 2.6 : 2.6 * (1 - (t - len * 0.55) / (len * 0.31)); for (let v = 2.2; v <= 2.2 + wv; v += 0.8) px(L, A(t, v), at(BONE, v > 3.6 ? 5 : 4)); }
      col(2, len * 0.6, 1.6, at(cloth, 3)); px(L, A(len * 0.3, 3.6), GOLD[3]); px(L, A(len * 0.5, 3.4), GOLD[3]); col(3, len - 2, -3.4, at(cloth, 0));
    }
    if (id === 'valet') { // waistcoat stripes and gilt buttons, shirt at the throat
      for (const v of [-3, -1, 1]) col(3, len - 1, v, at(cloth, 1)); for (let t = 4; t < len - 1; t += 3) px(L, A(t, 3.4), GOLD[4]);
      for (let v = 1.5; v < 4.4; v += 0.8) { px(L, A(2, v), BONE[5]); px(L, A(3, v), BONE[4]); }
    }
    if (id === 'footman') { // frogging: gilt bars across the breast, each with its button
      for (const t of [0.22, 0.4, 0.58]) { strap(L, A(len * t, 0.4), A(len * t, 4.6), 1, at(trim, 4), at(trim, 3)); px(L, A(len * t, 0), at(trim, 2)); }
      col(3, len - 1, 4.8, at(cloth, 4)); col(4, len - 2, -3.6, at(cloth, 0));
    }
    if (id === 'herald') { // the tabard's breast: quartered, a gilt edge and a device
      for (let t = 3; t < len; t += 0.8) for (let v = -4.6; v <= 5; v += 0.8) { if (v < 0.2 === t < len * 0.5) px(L, A(t, v), at(P.blood, v > 2.6 ? 3 : 2)); }
      col(2, len, 5.2, at(trim, 4)); col(3, len, -5, at(trim, 2));
      for (const [t, v] of [[0.26, 2.4], [0.32, 1.6], [0.32, 3.2], [0.38, 2.4]]) px(L, A(len * t, v), GOLD[5]);
    }
    if (id === 'candlepage') { for (let t = 4; t < len - 1; t += 3) px(L, A(t, 3), GOLD[4]); col(3, len - 1, 4.2, at(cloth, 4)); col(4, len - 1, -1, at(cloth, 1)); }
    if (id === 'jester') { // motley: the back half dark with bone lozenges, a seam down the middle, gilt buttons
      for (let t = 2.5; t < len; t += 0.7) for (let v = -5.6; v < 0; v += 0.7) { const q = A(t, v), x = R(q[0]), y = R(q[1]); if (L.a(x, y)) L.px(x, y, at(cloth, v < -3.4 ? 0 : 1)); }
      for (const t of [0.3, 0.62]) { const q = A(len * t, -2.4), x = R(q[0]), y = R(q[1]); L.px(x, y - 1, BONE[4]); L.rect(x - 1, y, 3, 1, BONE[4]); L.px(x, y + 1, BONE[3]); }
      for (let t = 4; t < len - 1; t += 4) px(L, A(t, 2.6), GOLD[4]);
    }
    if (id === 'maid') { // the apron's bib and its straps
      for (let t = len * 0.3; t < len; t += 0.8) for (let v = 0.6; v <= 4; v += 0.8) px(L, A(t, v), at(BONE, v > 3 ? 5 : t < len * 0.36 ? 5 : 4));
      col(1.5, len * 0.3, 1.6, BONE[4]); col(len - 1.5, len - 1.5, 0, BONE[3]);
    }
    if (id === 'seamstress') { // the tape measure round her neck, a brooch at the throat
      for (const v of [1.2, 3.6]) for (let t = 2; t < len * 0.9 + v; t += 0.8) px(L, A(t, v), ((t | 0) & 3) === 0 ? INK : GOLD[4]);
      px(L, A(2, 2.4), at(trim, 4));
    }
    if (id === 'doll') { for (let t = 3; t < len - 1; t += 0.8) px(L, A(t, 2.6), BONE[5]); for (let t = 4; t < len - 1; t += 3) px(L, A(t, 3.6), GOLD[4]); strap(L, A(len - 0.5, -3.6), A(len - 0.5, 4), 2, at(trim, 4), at(trim, 3)); }
    if (id === 'ballerina') { // the boned bodice: a pointed waist, gilt lacing
      for (const v of [-2.4, 0, 2.4]) col(3, len - 1, v, at(cloth, 1)); for (let t = 4; t < len - 1; t += 2.4) px(L, A(t, 3.6), at(trim, 4));
      for (let v = -4; v <= 4.4; v += 0.8) px(L, A(2.6, v), at(BONE, v > 1 ? 5 : 4));
    }
    // ---- the design's own belt and ruff
    if (men && id !== 'marionette' && id !== 'herald') stamp(L, hip, ['.hggghhhihhhh', 'ghihghhjihhhg', '..gggggihggg'].map((r2) => r2.slice(0, id === 'candlepage' ? 10 : 13)), -6, -2, main);
    stamp(L, neck, atlas.ruff, -8, -3, main);
  }
  const head = (L, q) => { const [hx, hy] = cv.head || [0, 0]; kit0.head(hx || hy ? { px: (x, y, c) => L.px(x + hx, y + hy, c), a: (x, y) => L.a(x + hx, y + hy) } : L, q); };   // the head a beat behind the trunk
  return { ...kit0, back, leg, arm, chest, head };
}

// ------------------------------------------------------------------------------------------------ motion
// Garrison pose words (the family's own): hip [x, height], lean, curl, an / af [shoulder angle, elbow bend] for the
// near and far arm, fn / ff the feet. p.cv is what the kit's cloth and head read: sw (how far hems and tails trail),
// head [dx, dy], bounce and tilt (the tutu), jingle (the bells), lag (the napkin).
const STIFF = { butler: 1.6, footman: 1.6, herald: 1.4, ballerina: 1.2, valet: 1, maid: 1, candlepage: 1, doll: 0.6, jester: 0.4, seamstress: 0.6, marionette: 0.8 };
export function courtPose(p, id, n, i, count, action, rest) {
  const ph = (2 * Math.PI * i) / count, sn = Math.sin(ph), cs = Math.cos(ph), cv = (p.cv = {});
  const walk = n === 'walk', idle = n === 'idle', hurt = /hurt|reel/.test(n), dead = /death|die/.test(n);
  const arm = (key, a, b) => { if (Array.isArray(p[key]) && !p[key + 'T']) p[key] = [p[key][0] + a, Math.max(0, p[key][1] + (b || 0))]; };
  if ((walk || idle) && p.hip) p.hip = [p.hip[0], p.hip[1] + (walk ? 0.5 : 1) * STIFF[id]];   // stand up: the knees were bent under a sunk hip
  if (idle && STIFF[id] > 1.1 && p.fn && p.ff && id !== 'ballerina') { p.fn = [p.fn[0] * 0.55, p.fn[1], p.fn[2]]; p.ff = [p.ff[0] * 0.55, p.ff[1], p.ff[2]]; }   // heels together
  if (walk && p.fn && p.ff) {
    const stride = p.fn[0] - p.ff[0], st = Math.max(-1, Math.min(1, stride / 8)), lift = Math.max(p.fn[1] || 0, p.ff[1] || 0), down = lift < 1 ? 1 : 0;
    cv.sw = R(-st * 2.4); cv.head = [0, down];
    if (id === 'butler') { p.lean = 2; p.af = [28, 96]; cv.head = [0, 0]; cv.sw = R(2 - st * 2); cv.lag = st * 2; }                      // he glides: the trunk does not move, the tails do
    else if (id === 'footman') { p.lean = st > 0 ? 2 : -1; p.af = [st > 0.1 ? -26 : st < -0.1 ? 22 : 0, 6]; cv.head = [0, i & 1]; cv.sw = st > 0 ? -1 : 1; }   // clockwork: two positions and a tick between
    else if (id === 'jester') { arm('an', -st * 26, 10); arm('af', st * 34, 0); p.lean = (p.lean || 0) + R(st * 4); cv.jingle = R(st * 2); cv.head = [R(-st), down]; }
    else if (id === 'herald') { arm('af', st * 30, 0); p.lean = 2 + R(st); cv.sw = R(-st * 3.4); }                                         // he marches
    else if (id === 'maid') { p.lean = 5 + R(st * 2); cv.sw = R(-st * 3); cv.head = [0, down]; }
    else if (id === 'seamstress') { arm('af', st * 12, 0); p.lean = 9 + R(-st * 1.6); cv.head = [down, down]; }                            // a shuffle, the head nodding
    else if (id === 'valet') { arm('af', st * 22, 0); arm('an', -st * 6, 0); p.lean = 6 + R(st * 2); cv.head = [R(st), down]; }
    else if (id === 'candlepage') { arm('af', st * 30, 0); p.lean = 3 + R(st * 3); cv.head = [0, down]; }
    else if (id === 'doll') { p.lean = R(st * 6); arm('an', st * 10, 0); arm('af', -st * 10, 0); cv.sw = R(st * 3); cv.head = [R(-st), 0]; }  // she toddles, rocking from foot to foot
    else if (id === 'marionette') { p.lean = 5 + R(sn * 5); arm('an', cs * 24, 0); arm('af', -cs * 24, 0); cv.sw = R(-sn * 3); cv.head = [R(-sn * 1.4), 0]; }
  }
  if (id === 'ballerina') {
    cv.bounce = walk ? (i & 1 ? 1.2 : -0.6) : idle ? [0, 0.6, 1, 0.4][i % 4] : 0;
    if (walk) { p.an = [54 + (i & 1) * 6, 22]; p.af = [-50 - (i & 1) * 6, 22]; cv.sw = i & 1 ? 1 : -1; cv.head = [0, i & 1 ? 0 : -1]; }       // bourrée: arms held out in second, the net a beat behind
  }
  if (idle) { cv.head = [0, i === 2 || (count < 4 && i === 1) ? 1 : 0]; if (id === 'marionette') cv.sw = [0, 1, 0, -1][i % 4]; if (id === 'jester') cv.jingle = (i & 1); }
  if (hurt) { // the head snaps back, the arms are thrown, cloth carries on the way he was going
    const t = i === 0 ? 1 : i === 1 ? 0.45 : 0;
    cv.head = [R(-2.4 * t), R(-1 * t)]; cv.sw = R(-5 * t); cv.jingle = R(-3 * t); cv.bounce = -2 * t; cv.tilt = 2 * t;
    arm('af', -50 * t, 20 * t); if (!p.both) arm('an', -24 * t, 14 * t);
    if (id === 'doll' || id === 'marionette' || id === 'footman') p.lean = (p.lean || 0) - 8 * t;                                           // the made ones go over stiff
  }
  if (dead && Math.abs(p.lean || 0) <= 60) { cv.sw = -4; cv.head = [-1, i ? 1 : -1]; cv.bounce = -2; cv.tilt = 3; }
  if (/jump|land/.test(n)) { const up = n === 'jump' && i > 0; cv.sw = up ? 0 : -1; cv.bounce = n === 'land' ? 2 : i === 1 ? -1.6 : 1.6; cv.lift = n === 'jump' && i === 2 ? 3 : 0; }
  if (action >= 0) { // a technique: cloth and net follow the blow a beat late
    const k = [0, 1, 3, 2, -3, -5, -3, -1, 0][i]; cv.sw = k; cv.jingle = R(-k * 0.6); cv.bounce = [0, -0.6, -1.4, -1, 1.6, 2.2, 1, 0.4, 0][i]; cv.tilt = [0, -1, -2.4, -2, 2, 3, 2, 1, 0][i];
    cv.head = [[0, -1, -1, -1, 1, 1, 1, 0, 0][i], [0, 0, -1, -1, 1, 1, 0, 0, 0][i]];
  }
  return p;
}

// ------------------------------------------------------------------------------------------------ blow boxes
// The technique clips' boxes as they were tuned (base 8ec308a): clip -> frame -> [x, y, w, h] from the feet.
export const COURT_BOXES = {
  butler: {dart:{4:[11,-48,19,4],5:[32,-47,19,4],6:[53,-47,19,4]},stock:{4:[12,-50,13,13],5:[12,-50,13,12],6:[12,-50,13,13]},volley:{4:[11,-41,21,7],5:[32,-38,21,7],6:[53,-41,21,7]}},
  maid: {sweep:{4:[12,-45,25,33],5:[12,-34,26,31],6:[12,-27,25,27]},nick:{4:[12,-58,12,24],5:[12,-55,14,26],6:[12,-49,16,26]},hook:{4:[12,-30,15,26],5:[12,-54,20,27],6:[12,-51,18,29]}},
  jester: {dart:{4:[11,-49,19,4],5:[32,-48,19,4],6:[53,-47,19,4]},wheel:{4:[12,-49,10,22],5:[12,-51,9,22],6:[12,-56,11,23]},nick:{4:[12,-56,10,22],5:[12,-55,15,26],6:[12,-50,11,23]}},
  valet: {rise:{4:[12,-49,12,24],5:[12,-50,9,22],6:[12,-58,15,25]},pin:{4:[12,-50,17,13],5:[12,-50,18,13],6:[12,-50,16,13]},split:{4:[12,-58,12,24],5:[12,-56,16,28],6:[12,-50,15,26]}},
  footman: {pin:{4:[12,-50,39,13],5:[12,-50,40,13],6:[12,-50,38,13]},ram:{4:[12,-50,26,13],5:[12,-50,40,13],6:[12,-50,17,13]},sweep:{4:[12,-41,27,32],5:[12,-29,24,29],6:[12,-27,28,27]}},
  herald: {chime:{4:[14,-43,15,28],5:[32,-43,15,28],6:[50,-43,15,28]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},stock:{4:[12,-35,27,13],5:[12,-31,27,13],6:[12,-35,27,13]}},
  seamstress: {nick:{4:[12,-58,21,25],5:[12,-58,22,27],6:[12,-51,22,31]},dart:{4:[11,-46,19,4],5:[32,-44,19,4],6:[53,-44,19,4]},pin:{4:[12,-48,24,13],5:[12,-50,28,13],6:[12,-50,23,13]}},
  candlepage: {flare:{4:[11,-38,18,7],5:[32,-35,18,7],6:[53,-37,18,7]},cinder:{4:[11,-45,19,7],5:[32,-45,19,7],6:[53,-44,19,7]},hook:{4:[12,-57,11,23],5:[12,-53,9,21],6:[12,-50,11,23]}},
  doll: {nick:{4:[12,-56,17,26],5:[12,-52,16,28],6:[12,-41,18,29]},curse:{4:[11,-45,20,7],5:[32,-38,20,7],6:[53,-37,20,7]},rise:{4:[12,-34,19,29],5:[12,-41,20,27],6:[12,-39,19,29]}},
  marionette: {wheel:{4:[12,-31,23,27],5:[12,-49,30,33],6:[12,-46,24,28]},ram:{4:[12,-31,22,13],5:[12,-39,29,13],6:[12,-32,23,13]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
  ballerina: {wheel:{4:[12,-38,13,23],5:[12,-41,12,19],6:[12,-40,10,17]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},lift:{4:[12,-38,13,23],5:[12,-41,12,19],6:[12,-40,10,17]}},
};
