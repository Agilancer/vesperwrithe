// The statue knight: one of this game's knights (the horned and great helms, the layered pauldrons, the lamed plate of
// tools/art/foes/_greatknight.mjs and its kin) turned to stone, iron or bronze and stood square to the hall on a real
// plinth, a head and more over Straker. Built the way the Keep's warden is (tools/art/panels/keep.mjs): every plate its
// own form, modelled from its silhouette with the forge (sculpt, trim, engrave, rivets), one light from the upper right,
// his west third a step into shade, weathered, despeckled, outlined. Never a flat circle, star or polygon.
// His shield and his breast carry Velscour's V (tools/art/heraldry.mjs).
//
// statueKnight(o) -> { img, cx, top, feet, base, w, h }   (img: his own canvas; cx: his middle; top: the row of the crown
//   of his helm; feet: the row his soles stand on, the plinth's top; base: the row under the plinth, the floor)
//   H        170   his height in px, soles to the crown of the helm (Straker is 64)
//   R        ENV.bronze   what he is made of: any master ramp of six steps or more (ENV.stone, .iron, .marble, .hall ...)
//   age      a ramp that creeps over him in the hollows (ENV.verdigris on bronze), or null: stone only cracks and chips
//   helm     'horned' (the garrison's own, the default: vary its crest before its helm) | 'great' | 'sallet' | 'barbute' | 'bascinet'
//   crest    'none' | 'crown' | 'plume' | 'fan'        (gilt: a ramp for the crown, or it is of his own stuff)
//   stance   'sword' (both hands on a grounded sword) | 'spear' (a spear in one fist, the shield on the other arm) |
//            'rest' (both hands on a great kite shield stood before him) | 'halberd' (a halberd, the shield at his leg)
//   side     1 | -1   which hand holds the spear or the halberd (1: his left, our right)
//   cape     true: a cloak falls behind him to the plinth
//   shield   a livery of tools/art/heraldry.mjs (LIVERY.red ...) for a painted shield; default: of his own stuff
//   vee      false: no V on the breast (it is always on the shield)
//   weather  0..1 (0.5): cracks, chips and how far the age creeps
//   plinth   { h: 26, R: its stone (default his own), b: its face's step, vee: false for a blank die } or false
//   seed
// stand(img, statue, x, floor, o): lay him on a picture with his plinth's foot on row `floor`, his shadow thrown on what
// is behind him (o.shadow: false for none).
import { Img, sculpt, trim, rivets, engrave, crack, blade, guard, haft, joint, rim, despeckle, moulding, shade, ix, ON, ENV, hash, fbm } from './_atelier.mjs';
import { shield as veeShield, relief, veeFit, veeGrid } from '../heraldry.mjs';

export function statueKnight(o = {}) {
  const H = o.H ?? 170, k = H / 100, R = o.R || ENV.bronze, seed = o.seed ?? 1, sd = o.side ?? 1, stance = o.stance || 'sword', helm = o.helm || 'horned', crest = o.crest || 'none';
  const weather = o.weather ?? 0.5, pl = o.plinth === false ? null : { h: 26, ...(o.plinth || {}) }, PR = pl?.R || R;
  const hwU = 33, W = 2 * Math.ceil(hwU * k) + 2, headroom = Math.ceil(24 * k), Hc = headroom + H + (pl ? pl.h : 0), cx = W >> 1, feet = headroom + H;
  let hs = 1; const hy = 17;   // the helm is drawn a sixth over life about the gorget (hs), as the garrison's are
  const L = new Img(W, Hc), X = (x) => cx + x * k * hs, Y = (y) => feet - (100 - (hy + (y - hy) * hs)) * k, P = (x, y) => [X(x), Y(y)];
  const poly = (...a) => { const p = []; for (let i = 0; i < a.length; i += 2) p.push(P(a[i], a[i + 1])); return p; };
  const WR = R.slice(0, Math.min(R.length, 7)), top1 = R.length - 1;
  const plate = { bevel: Math.max(2, Math.round(1.8 * k)), base: 0.44, contrast: 0.62, spec: true, specAt: 0.8, core: true }, limb = { ...plate, bevel: Math.max(3, Math.round(2.4 * k)) };
  // a part laid over what is there: the older work keeps a dark line along the new part's west side and foot
  const sep = (m) => { for (let y = 0; y < Hc; y++) for (let x = 0; x < W; x++) if (!m.a(x, y) && L.a(x, y) && (m.a(x + 1, y) || m.a(x, y - 1))) L.px(x, y, R[0]); };
  const part = (shape, op, Rp = R) => { let m = new Img(W, Hc); if (shape instanceof Img) m = shape; else if (typeof shape === 'function') shape(m); else m.poly(shape, ON); sep(m); return sculpt(L, m, Rp, op); };
  const lay = (paint) => { const t = new Img(W, Hc); const r = paint(t); sep(t); L.blit(t, 0, 0); return r ?? t; };
  const oval = (x, y, rx, ry) => (M) => M.ellipse(X(x) + 0.5, Y(y), rx * k, ry * k, ON);
  const line = (a, b, m, op = { dark: 1 }) => engrave(L, [P(...a), P(...b)], R, m, op);

  // ---- the cloak
  if (o.cape) { const fold = (x, y) => Math.sin((x - cx) * 0.62 + (y - feet) * 0.03 + seed);
    part(poly(-13, 17, 13, 17, 19, 34, 22, 66, 21, 96, 15, 99.5, -15, 99.5, -21, 96, -22, 66, -19, 34), { bevel: Math.round(3 * k), base: 0.17, contrast: 0.26, fn: (x, y, v) => v + (fold(x, y) > 0.5 ? 0.13 : fold(x, y) < -0.5 ? -0.08 : 0) }); }

  // ---- what stands behind his body: the haft of a spear or a halberd runs from the plinth past his helm
  const pole = stance === 'spear' || stance === 'halberd', px0 = sd * 23, hand = pole ? [sd * 22.2, 45] : null;
  const J = pole ? joint([X(px0) + 0.5, Y(45)], 180) : null, hw = Math.max(1.4, 0.9 * k);
  if (pole) lay((t) => haft(t, J, -(55 * k), (stance === 'spear' ? 49 : 43) * k, hw, WR, { bands: [-(52 * k), -(18 * k), 30 * k], bandW: 1.5 }));

  // ---- legs: cuisse, poleyn and its wing, greave with its keel, sabaton in lames
  for (const s of [-1, 1]) { const x = s * 6.6;
    part(poly(x - 6.2, 49, x + 6.4, 49, x + 5.6, 66, x - 5.4, 66), limb);
    const gr = part(poly(x - 5, 70, x + 5, 70, x + 4.2, 93, x - 4.2, 93), { ...limb, base: 0.4 });
    line([x + 0.6, 71], [x + 0.6, 92], gr, { dark: top1 - 2, lip: false });
    part(oval(x, 67.4, 6, 4.2), { ...plate, base: 0.52, dome: 0.22 });
    part(poly(x + s * 5, 65.5, x + s * 9.4, 67.5, x + s * 5.6, 70.5), { bevel: 2, base: 0.36, spec: true });
    const sb = part(poly(x - 4.6, 92, x + 4.6, 92, x + s * 9.6, 97, x + s * 9.6, 100, x - s * 5.2, 100, x - s * 5.2, 95), { ...plate, base: 0.44 });
    for (let n = 1; n < 3; n++) line([x + s * (n * 3 - 0.6), 94 + n * 0.8], [x + s * (n * 3 - 0.6), 99.4], sb, { dark: 1, lip: false }); }
  for (let y = Math.round(Y(66)); y < feet; y++) for (let x = cx - Math.round(k); x <= cx + Math.round(k); x++) if (L.a(x, y)) L.px(x, y, R[0]);

  // ---- the skirt: a tongue of the arming coat between the tassets, the fauld in lames over them
  part(poly(-4, 46, 4, 46, 3.4, 62, 0, 66, -3.4, 62), { bevel: 2, base: 0.26, contrast: 0.36, fn: (x, y, v) => v + ((x - cx + 90) % 4 === 0 ? -0.14 : 0) });
  for (const s of [-1, 1]) { const ts = part(poly(s * 2.6, 45, s * 13, 44.4, s * 14.6, 55, s * 9.2, 60, s * 3.2, 57.6), { ...plate, base: 0.4 }); void ts; }
  const fauld = part(poly(-10.6, 38, 10.6, 38, 13.2, 47.2, -13.2, 47.2), { ...plate, base: 0.44, bevel: plate.bevel + 1 });
  for (let n = 1; n < 3; n++) line([-12.6, 38 + n * 3.2], [12.6, 38 + n * 3.2], fauld);
  rivets(L, [P(-11.4, 45.4), P(10.2, 45.4)], R);

  // ---- the breast: a keeled plate drawn in to the waist, lamed under the ribs as the garrison's are; the belt and its plaque
  const breast = part(poly(-12, 17, 12, 17, 14.2, 25, 10.2, 36, 0, 39.6, -10.2, 36, -14.2, 25), { ...plate, bevel: Math.round(3.6 * k), base: 0.46, dome: 0.22 });
  const veeOn = o.vee !== false && stance === 'sword', k0 = veeOn ? 31.6 : 19;   // the keel runs from under the V to the waist
  line([0.6, k0], [0.6, 38.4], breast, { dark: top1 - 1, lip: false }); line([0, k0], [0, 38.4], breast, { dark: 2, lip: false });
  for (const s of [-1, 1]) { engrave(L, [P(s * 11, 27.4), P(s * 5.6, 30.4), P(s * 1.4, 31)], R, breast, { dark: 1 }); }
  if (veeOn) { const vs = veeFit(14 * k, 9.4 * k, {}), g = veeGrid(vs); if (vs >= 11 || k > 1.2) relief(L, X(0) + 0.5, Math.round(Y(19.6)), vs, R, Math.round(0.46 * top1) + 1, { raised: true, only: (x, y) => breast.a(x, y) }); void g; }
  part(poly(-10.8, 36.6, 10.8, 36.6, 11.4, 40, -11.4, 40), { bevel: 2, base: 0.32, spec: true });
  part(poly(-2.6, 36, 2.6, 36, 2.6, 40.6, 0, 42.4, -2.6, 40.6), { bevel: 2, base: 0.62, spec: true });

  // ---- arms. Each: the rerebrace to the elbow, the vambrace to the fist, a couter over the joint
  const arm = (s, hx, hy, ex = s * 17.4, ey = 36.6) => {
    part(poly(s * 12, 20.5, s * 20.4, 20.5, ex + s * 4, ey, ex - s * 3.8, ey + 0.6), limb);
    const dx = hx - ex, dy = hy - ey + 0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    part(poly(ex + nx * 4.2, ey + ny * 4.2, ex - nx * 4.2, ey - ny * 4.2, hx - nx * 3.3, hy - ny * 3.3, hx + nx * 3.3, hy + ny * 3.3), { ...limb, base: 0.44 });
    part(oval(ex, ey + 0.4, 4.6, 4.4), { ...plate, base: 0.52, dome: 0.3 }); };
  const fist = (x, y, rx = 4.4, ry = 3.3) => { const g = part(oval(x, y, rx, ry), { ...plate, bevel: 2, base: 0.54, dome: 0.25 }); for (let n = -1; n <= 1; n++) line([x + n * 1.9, y - 0.8], [x + n * 1.9, y + 2], g, { dark: 1, lip: false }); };
  const pauldron = (s) => { const lm = part(poly(s * 10.6, 21, s * 23.4, 21, s * 24, 29.4, s * 12, 29.4), { ...plate, base: 0.38 }); line([s * 11.4, 25.4], [s * 23.6, 25.4], lm);
    part(oval(s * 16, 18.6, 9.2, 6.8), { ...plate, bevel: plate.bevel + 1, base: 0.5, dome: 0.34 }); rivets(L, [P(s * 15.8 - 0.6, 21.6)], R); };

  let sm = null;
  if (stance === 'sword') {
    // the sword: point on the plinth between his feet, both gauntlets folded on the grip, the pommel over them
    const SJ = joint([cx + 0.5, Y(45.5)], 0, 0);
    lay((t) => { blade(t, SJ, 2, (98.6 - 45.5) * k, Math.max(2.4, 1.9 * k), WR, { fuller: true, fullerW: 0.7, tip: 5.4 * k, taper: 0.62 }); });
    guard(L, SJ, 0, 8.2 * k, R, { w: 3, curl: 2 });
    for (const s of [-1, 1]) arm(s, s * 4.4, 43.4);
    for (const [x, y] of [[-2, 43.6], [2, 41.8]]) fist(x, y);
    part(oval(0, 38, 2.3, 2.3), { bevel: 2, base: 0.6, dome: 0.3, spec: true });
  } else if (stance === 'rest') {
    // a great kite shield stood on the plinth before him, both hands on its head
    for (const s of [-1, 1]) arm(s, s * 5, 50.4);
    sm = lay((t) => veeShield(t, X(0) + 0.5, Math.round(Y(49.6)), { w: Math.round(23 * k) | 1, h: Math.round(49.8 * k), kind: 'kite', mono: o.shield ? undefined : R, livery: o.shield, rim: o.shield ? WR : undefined, crown: k > 1.5 }));
    for (const [x, y] of [[-4.6, 49.8], [4.6, 49.2]]) fist(x, y, 4.2, 3);
  } else {
    // the weapon's fist on its haft, and its head against the sky
    arm(sd, hand[0] - sd * 1.4, hand[1] - 0.6, sd * 19.6, 36);
    if (stance === 'spear') { lay((t) => blade(t, J, 49 * k, 67 * k, Math.max(3, 2.5 * k), WR, { tip: 9 * k, taper: 0.9, point: 0.7 })); lay((t) => sculpt(t, poly(px0 - 2.6, -4.6, px0 + 2.6, -4.6, px0 + 1.6, -2, px0 - 1.6, -2), R, { bevel: 2, base: 0.56, spec: true })); }
    else { lay((t) => blade(t, J, 43 * k, 60 * k, Math.max(2, 1.4 * k), WR, { tip: 10 * k, taper: 0.8 }));                                // the spike
      lay((t) => sculpt(t, poly(px0 + sd * 1, 2, px0 + sd * 9, -3.4, px0 + sd * 11.4, 4, px0 + sd * 9.6, 11.6, px0 + sd * 1, 8.4), WR, { bevel: Math.round(2.4 * k), base: 0.5, contrast: 0.55, spec: true }));   // the axe blade, its edge outward
      lay((t) => sculpt(t, poly(px0 - sd * 1, 3.4, px0 - sd * 6.6, 2.4, px0 - sd * 7.4, 7.8, px0 - sd * 4.6, 5.8, px0 - sd * 1, 6.4), WR, { bevel: 2, base: 0.42, spec: true })); }   // the fluke at its back
    fist(hand[0], hand[1], 3.6, 3.2);
    if (stance === 'spear') { arm(-sd, -sd * 15, 43.5);                                                                       // the shield arm, behind its shield
      sm = lay((t) => veeShield(t, X(-sd * 16.4) + 0.5, Math.round(Y(26.5)), { w: Math.round(21.5 * k) | 1, h: Math.round(30 * k), mono: o.shield ? undefined : R, livery: o.shield, rim: o.shield ? WR : undefined })); }
    else { sm = lay((t) => veeShield(t, X(-sd * 15.6) + 0.5, Math.round(Y(54.6)), { w: Math.round(16.4 * k) | 1, h: Math.round(44.8 * k), kind: 'kite', mono: o.shield ? undefined : R, livery: o.shield, rim: o.shield ? WR : undefined }));
      arm(-sd, -sd * 17.6, 52.4, -sd * 19, 37); fist(-sd * 17, 53.6, 3.8, 3); }
  }
  for (const s of [-1, 1]) pauldron(s);
  // cast shadows: under the pauldrons on the arms, under the fauld on the thighs
  { const y1 = Math.round(Y(29.4)), y2 = Math.round(Y(47.2)), d = Math.max(2, Math.round(1.4 * k)); const down = (x, y) => { const c = L.get(x, y), i = R.indexOf(c); if (i > 1) L.px(x, y, R[i - 1]); };
    for (let j = 1; j <= d; j++) for (let x = 0; x < W; x++) { if (Math.abs(x - cx) > 11 * k && Math.abs(x - cx) < 25 * k) down(x, y1 + j); if (Math.abs(x - cx) < 15 * k && !(sm && sm.a(x, y2 + j))) down(x, y2 + j); } }
  hs = 1.16;

  // ---- the gorget and the helm
  part(poly(-6.6, 13.4, 6.6, 13.4, 9.2, 18.6, -9.2, 18.6), { ...plate, base: 0.4 });
  const hp = { ...plate, bevel: Math.round(3 * k), base: 0.5, dome: 0.3 }, slot = (x0, x1, y, m, h = 1.1) => { for (let x = Math.round(X(x0)); x <= Math.round(X(x1)); x++) for (let j = 0; j < Math.max(2, Math.round(h * k)); j++) if (m.a(x, Math.round(Y(y)) + j)) L.px(x, Math.round(Y(y)) + j, R[0]); };
  const breaths = (m, y0) => { for (let n = 0; n < 3; n++) for (const dy of [0, 2.4]) { const x = Math.round(X(2.6 + n * 1.5)), y = Math.round(Y(y0 + dy)); if (m.a(x, y) && m.a(x, y + 1)) { L.px(x, y, R[0]); L.px(x, y + 1, R[0]); } } };
  let hm;
  if (helm === 'horned') {
    // the garrison's own: a round skull, a face plate split by one upright sight, horns standing out of the temples
    for (const s of [-1, 1]) part(poly(s * 6, 5.4, s * 10.4, 4, s * 13.6, 0, s * 14.2, -5.4, s * 12.2, -2, s * 9.6, 1.4, s * 6.4, 2.4), { bevel: 2, base: s > 0 ? 0.56 : 0.4, contrast: 0.5, spec: true });
    hm = part(poly(-5.6, 15.2, -7.6, 9, -7.4, 3.6, -5, 0.6, 0.4, -0.6, 5.4, 0.6, 7.6, 3.6, 7.8, 9, 5.8, 15.2, 0.4, 16.8), hp);
    for (let y = Math.round(Y(4.6)); y <= Math.round(Y(13.4)); y++) for (let x = cx; x <= cx + Math.max(1, Math.round(0.6 * k)); x++) L.px(x, y, R[0]);
    slot(-5.4, -1.4, 6.6, hm, 0.9); slot(2, 6, 6.6, hm, 0.9); line([-7, 3.8], [7.4, 3.8], hm, { dark: 2 });
  } else if (helm === 'sallet') {
    hm = part(poly(-8.6, 10.4, -8.2, 4.6, -5.4, 0.8, 0.4, -0.6, 5.8, 0.8, 8.4, 4.6, 8.8, 10.4, 0.4, 11.6), hp);                // the skull, flared at the brim
    slot(-6.4, 6.6, 7.6, hm, 1); line([0.6, 0.4], [0.6, 6.6], hm, { dark: top1 - 1, lip: false });
    const bv = part(poly(-6.4, 11.4, 6.6, 11.4, 6, 16, 0.4, 17.6, -5.6, 16), { ...plate, base: 0.44 }); breaths(bv, 12.6);      // the bevor
  } else if (helm === 'barbute') {
    hm = part(poly(-5.8, 15.6, -7.8, 9, -7.4, 3.2, -4.6, 0.4, 0.4, -0.6, 5.2, 0.4, 7.6, 3.2, 8, 9, 6, 15.6, 0.4, 16.6), hp);
    for (let y = Math.round(Y(6.4)); y <= Math.round(Y(15)); y++) for (let x = Math.round(X(-0.9)); x <= Math.round(X(0.9)); x++) L.px(x, y, R[0]);   // the T: the sights and the breath in one cut
    slot(-5, 5, 6.2, hm, 1.3); line([0.6, 0.2], [0.6, 5.6], hm, { dark: top1 - 1, lip: false });
  } else if (helm === 'bascinet') {
    hm = part(poly(-5.8, 15.4, -7.6, 9, -6.8, 3, -3.2, -1.4, 0.4, -3.4, 4, -1.4, 7, 3, 7.8, 9, 6, 15.4, 0.4, 16.8), hp);       // drawn up to a point
    const vz = part(poly(-6, 6, 6.2, 6, 5, 12, 0.4, 15.2, -4.6, 12), { ...plate, base: 0.54, dome: 0.3 }); slot(-4.6, -1, 7.4, vz, 0.9); slot(1.6, 5, 7.4, vz, 0.9); breaths(vz, 10);
  } else {
    hm = part(poly(-6, 15.2, -8, 8.4, -7.4, 1.6, -4.6, 0, 0.4, -0.6, 5, 0, 7.6, 1.6, 8.2, 8.4, 6.4, 15.2, 0.4, 16.8), hp);       // the great helm: flat crowned, its cross of reinforcing
    line([1.4, 0.6], [1.4, 16], hm, { dark: top1 - 1, lip: false }); line([0.9, 0.6], [0.9, 16], hm, { dark: 1, lip: false });
    slot(-6, -0.4, 7, hm, 1); slot(3, 6.6, 7, hm, 1); line([-7, 9.4], [7.6, 9.4], hm, { dark: top1 - 1, lip: false }); breaths(hm, 11.4);
    rivets(L, [P(-6, 4.4), P(4.8, 4.4)], R, hm);
  }
  // ---- the crest
  const CR = o.gilt || R, cb = o.gilt ? 0.6 : 0.62;
  if (crest === 'crown') { const y0 = helm === 'bascinet' ? 0.6 : 1.6;
    part(poly(-8.4, y0, 8.6, y0, 8.6, y0 + 2.6, -8.4, y0 + 2.6), { bevel: 1.5, base: cb, spec: !!o.gilt }, CR);
    for (const [x, hgt] of [[-7.4, 4], [-3.6, 2.6], [0.2, 5.4], [4, 2.6], [7.6, 4]]) part(poly(x - 1.5, y0 + 0.4, x, y0 - hgt, x + 1.5, y0 + 0.4), { bevel: 1.5, base: x > 0 ? cb + 0.1 : cb - 0.08, spec: !!o.gilt }, CR); }
  else if (crest === 'plume') { const f = (x, y) => Math.sin((x - cx) * 0.9 - (y - feet) * 0.5);
    part(poly(-1.4, 0.4, 1.6, 0.4, 2.6, -6, 0.6, -13, -4.6, -17.4, -11, -16.4, -15, -11, -15.6, -3.4, -13.4, -6.6, -10.4, -10.4, -6, -11, -3.6, -7, -2.4, -2), { bevel: Math.round(1.8 * k), base: 0.5, contrast: 0.44, fn: (x, y, v) => v + (f(x, y) > 0.45 ? 0.12 : f(x, y) < -0.45 ? -0.1 : 0) }); }
  else if (crest === 'fan') { const fn = part(poly(-9.6, 1, -11, -6.4, -6, -10.4, 0.4, -11.8, 6.6, -10.4, 11.6, -6.4, 10.2, 1, 5, -0.6, -4.4, -0.6), { bevel: 2, base: 0.44, contrast: 0.46, spec: true });
    for (let n = -3; n <= 3; n++) engrave(L, [P(n * 1.3, -0.4), P(n * 3.3, -10.2 + Math.abs(n) * 1.1)], R, fn, { dark: 1, lip: false }); }

  hs = 1;
  // ---- age: what creeps over him where the wet lies (under the pauldrons, in the gorget, round his feet, in the cloak)
  if (o.age) { const V = o.age; for (let y = 0; y < feet; y++) for (let x = 0; x < W; x++) { const c = L.get(x, y); if (c !== R[1] && c !== R[2]) continue;
    const u = (x - cx) / k, v = 100 - (feet - y) / k, zone = (v > 22 && v < 32 && Math.abs(u) > 9) || (v > 13 && v < 19) || v > 92 || (Math.abs(u) > 15 && v > 40);
    if (zone && fbm(x / 5, y / 9, seed + 31, 2) > 0.62 - weather * 0.24) L.px(x, y, c === R[1] ? V[0] : V[1]); } }
  else { for (let n = 0; n < Math.round(weather * 5); n++) { const u = (hash(n, seed, 3) - 0.5) * 20, v = 20 + hash(n, seed, 5) * 66; crack(L, P(u, v), 20 + hash(n, seed, 7) * 50, Math.round((6 + hash(n, seed, 9) * 8) * k), R, L, { seed: seed + n, dark: 1, light: Math.min(top1 - 1, 5) }); } }
  // one light, upper right: his west third falls a step into shade (the glints there go out)
  for (let y = 0; y < feet; y++) for (let x = 0; x < Math.round(X(-5.4)); x++) { const c = L.get(x, y), i = R.indexOf(c); if (i > 1) L.px(x, y, R[i - (i === top1 ? 2 : 1)]); }
  rim(L, { up: 1, peak: true, cap: 1, only: (x, y, Rr) => Rr === R });
  despeckle(L); L.outline(R[0]);

  // ---- the plinth under him: a moulded cap, a die with the V cut in its sunk panel, a spread base
  if (pl) { const T = new Img(W, Hc), b = pl.b ?? Math.min(PR.length - 3, 4), hwp = Math.round(21 * k), dieH = pl.h - 14;
    moulding(T, cx, feet, [[hwp + 4, 2, 'f'], [hwp + 2, 3, 'r'], [hwp - 1, 2, 'h'], [hwp - 3, dieH, 'f'], [hwp + 1, 3, 'c'], [hwp + 5, 4, 'f']], PR, b);
    if (dieH >= 11) { const y0 = feet + 8, ph = dieH - 3, pw = Math.min(hwp - 8, 26);
      for (let j = 0; j < ph; j++) for (let i = -pw; i < pw; i++) T.px(cx + i, y0 + j, ix(PR, j === 0 || i === -pw ? b - 2 : j === ph - 1 || i === pw - 1 ? b + 1 : b - 1));
      if (pl.vee !== false) { const vs = veeFit(pw * 2 - 4, ph - 2, {}); relief(T, cx + 0.5, y0 + 1 + ((ph - 2 - veeGrid(vs).h) >> 1), vs, PR, b - 1); } }
    if (weather > 0.3) crack(T, [cx + hwp - 8, feet + 6], 24, pl.h - 8, PR, T, { seed: seed + 5, dark: Math.max(0, b - 3), light: b + 1 });
    shade(T, (x, y) => y >= feet && y < feet + 2 && Math.abs(x - cx) < 14 * k, 1);                                               // his feet's contact shadow
    despeckle(T); T.outline(PR[0], { only: (x, y) => y < Hc - 1 });
    for (let i = 0; i < T.d.length; i++) if (T.d[i] >>> 24 && !(L.d[i] >>> 24)) L.d[i] = T.d[i]; }
  return { img: L, cx, top: headroom, feet, base: Hc, w: W, h: Hc, shield: sm };
}

// lay a statue with the foot of its plinth on row `floor` and its middle on x; its shadow falls down and to the west on
// whatever is painted behind it (one step down that surface's own ramp)
export function stand(img, st, x, floor, o = {}) {
  const dx = Math.round(x) - st.cx, dy = floor - st.base, S = st.img;
  if (o.shadow !== false) { const sx = o.sx ?? 9, sy = o.sy ?? 5; shade(img, (X, Y) => S.a(X - dx + sx, Y - dy - sy) && !S.a(X - dx, Y - dy), 1, [Math.max(0, dx - sx), Math.max(0, dy), Math.min(img.w, dx + st.w), Math.min(img.h, dy + st.h + sy)]); }
  img.blit(S, dx, dy);
  return { x: dx, y: dy };
}

// ---------------------------------------------------------------- a sheet of them:  node tools/art/panels/_statue.mjs <out dir>
if (process.argv[1] && process.argv[1].endsWith('_statue.mjs')) {
  const out = process.argv[2] || '.', fs = await import('node:fs'); fs.mkdirSync(out, { recursive: true });
  const { hero, stand: put } = await import('../arealib/scale.mjs'), Hr = await hero();
  const list = [
    { R: ENV.bronze, age: ENV.verdigris, helm: 'horned', crest: 'crown', stance: 'sword', cape: true },
    { R: ENV.stone, helm: 'horned', stance: 'spear', side: 1, seed: 4 },
    { R: ENV.iron, helm: 'sallet', crest: 'plume', stance: 'halberd', side: -1, seed: 7 },
    { R: ENV.marble, helm: 'barbute', crest: 'fan', stance: 'rest', cape: true, seed: 9 },
    { R: ENV.hall, helm: 'bascinet', stance: 'spear', side: -1, shield: 'red', seed: 11 },
    { R: ENV.stone, helm: 'horned', crest: 'crown', stance: 'sword', H: 120, seed: 13 },
  ];
  const S = new Img(1040, 300); S.rect(0, 0, 1040, 300, ENV.deep[2]); S.rect(0, 270, 1040, 30, ENV.deep[0]);
  list.forEach((o, n) => { const st = statueKnight({ helm: 'horned', ...o }); stand(S, st, 90 + n * 170, 270); put(S, Hr, 90 + n * 170 + 70, 270); });
  S.save(`${out}/statues.png`); S.save(`${out}/statues_x3.png`, 3);
  console.log(`statues: ${out}/statues.png ${out}/statues_x3.png`);
}
