// The fourteen kinds of the high vaults, the sky and the frost, and the Broom Witch's hat: the owner's monster-art
// directive applied on 19 December 2026 to the 18 December rebuild (commit e1151c4, and 5f6088d for the hat).
//
// Kinds: icewraith, snowgolem, frostarcher, astronomer, sleetsprite (foe_frost); windwraith, kiterider, stormherald,
// stormharpy (foe_sky); woodwraith, gallowshade (foe_wisps); gargoyle, harpy, cherub (foe_bats); witch (foe_casters,
// her hat only); and their technique clips in arts_<pack>.
//
// The 18 December designs stay. Each kind's face, crown, shoulder piece, metal and dye are read from its own costume
// line in _recast.mjs (the plan `s`), and its face, crown and shoulder drawings are the roster's own grids, handed in
// by the hooks and only read. What this pass changes is craft:
//   wings       skyFlight() (harpy, stormharpy) and the sprite: a real wing. Humerus, forearm and hand as lit bones,
//               three tertials, four secondaries and five primaries fanned from the arm toward the tail, a row of
//               coverts over their roots. Every feather is rasterised at its own angle (no bitmap is turned): a lit
//               leading edge, a body tone, a dark trailing edge that parts it from the next feather, a tip band.
//               The far wing is a tone down. The wing is one size in every frame; only its pose changes
//               (raised, it is carried back of upright; on the close blows it is thrown down behind her), and the
//               body rides the stroke (skyPose: up on the downstroke, sinking on the recovery).
//   ice         shard(): a crystal is two flat facets that meet on a ridge, the lit one a tone up, the other a tone
//               down, a hard glint along the ridge. The ice wraith and the sleet sprite are built of them. The snow
//               golem keeps the roster's anatomy (barrel chest, great arms, fists to the knees, wide stance) as
//               blocks of ice cut in flat planes, rime on the shoulders. No gradient and no dither anywhere.
//   spirits     the wind wraith is drawn as wind (banded streamers that curl, a funnel for a tail), the wood wraith as
//               a torn shroud over a rib cage with a long bone-clawed arm; both keep their faces, crowns and colours.
//   limbs       the five men (frostarcher, astronomer, kiterider, stormherald, gallowshade) and the two stone things
//               keep the roster's body; their limbs become lit tubes with a hard terminator in the kind's own ramp.
//   light       skyFinish(): after the outline, one tone up the kind's own ramp along every top edge (the one light's
//               rim), so the dark blues and greens part from dark stone. Hard pixels only.
//   hat         witchHat(): the same crooked peak and fixed brim, redrawn in clean bands (a lit front plane, a core
//               shadow down the back, one fold), the band and its buckle kept; only the tip bends.
// Blow boxes of the technique clips are pinned to the base revision's (_recast_sky_boxes.mjs, skyHits below).
// Nothing here writes to a shared table.
import { INK, HERO } from '../palette.mjs';
import { SKY_HITS } from './_recast_sky_boxes.mjs';

const r = Math.round, D2R = Math.PI / 180, LX = 0.55, LY = -0.83;
const pt = (a, x, y) => [a[0] + x, a[1] + y];
const along = (a, deg, l) => [a[0] + Math.cos(deg * D2R) * l, a[1] + Math.sin(deg * D2R) * l];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rampOf = (m, keys) => [...keys].map((k) => m[k]);
const tone = (R, i) => R[clamp(i, 0, R.length - 1)];

export const SKY = new Set(['icewraith', 'snowgolem', 'frostarcher', 'astronomer', 'sleetsprite', 'windwraith', 'kiterider', 'stormherald', 'woodwraith', 'gallowshade', 'stormharpy', 'gargoyle', 'harpy', 'cherub']);
export const skyHits = (id, move) => (SKY_HITS[id] ? SKY_HITS[id][move] : null);
// Where a repainted blow stops a pixel short of its kept box, the strike frame carries the blow's leading edge as a
// hard fleck of the smear's own white at the box's far side or top, so the box never claims air nothing is struck in.
export function skyReach(id, move, i, L, X, Y) {
  const box = SKY_HITS[id] && SKY_HITS[id][move] && SKY_HITS[id][move][i]; if (!box) return;
  const b = L.bounds(); if (!b) return;
  const S = HERO.smear, hi = S[S.length - 1], lo = S[S.length - 2], [x, y, w, h] = box, rt = X + x + w, tp = Y + y, my = Y + y + (h >> 1), mx = X + x + (w >> 1);
  if (b.x + b.w < rt) { L.px(rt - 1, my, hi); L.px(rt - 2, my, hi); L.px(rt - 2, my + 1, lo); L.px(rt - 3, my + 1, lo); }
  if (b.y > tp) { L.px(mx, tp, hi); L.px(mx, tp + 1, hi); L.px(mx - 1, tp + 1, lo); L.px(mx - 1, tp + 2, lo); }
}

// ------------------------------------------------------------------------------------------------ rasterisers
// Every shape below is filled a pixel at a time in the bone's own frame: t runs 0..1 along it, s is the distance
// across it in pixels, positive on the side the light falls on.
function scan(L, a, b, pad, fn) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
  let nx = uy, ny = -ux; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  if (!(Math.abs(a[0]) + Math.abs(a[1]) + Math.abs(b[0]) + Math.abs(b[1]) + pad < 4000)) throw Error('sky: a bone off the canvas ' + [a, b, pad]);
  for (let y = Math.floor(Math.min(a[1], b[1]) - pad); y <= Math.ceil(Math.max(a[1], b[1]) + pad); y++) for (let x = Math.floor(Math.min(a[0], b[0]) - pad); x <= Math.ceil(Math.max(a[0], b[0]) + pad); x++) {
    const px = x + 0.5 - a[0], py = y + 0.5 - a[1], c = fn((px * ux + py * uy) / d, px * nx + py * ny, d, x, y);
    if (c) L.px(x, y, c);
  }
}
// a feather or a leaf: full by a third of its length, then a long taper to its point. c: { lit, mid, dark, tip }
function blade(L, a, b, w, c, o = {}) {
  const h = w / 2, root = o.root ?? 0.45, tipAt = o.tip ?? 0.76;
  scan(L, a, b, h + 1, (t, s) => {
    if (t < 0 || t > 1) return 0;
    const e = h * (t < 0.3 ? root + (1 - root) * (t / 0.3) : t < 0.5 ? 1 : Math.pow(Math.max(0, (1 - t) / 0.5), o.point ?? 0.8));
    if (Math.abs(s) > Math.max(e, 0.5)) return 0;
    if (e > 1.3 && s > e - 1.1) return t > tipAt && c.tip ? c.mid : c.lit;
    if (e > 1.3 && s < 1.1 - e) return c.dark;
    return t > tipAt && c.tip ? c.tip : c.mid;
  });
}
// a crystal: two flat facets meeting on a ridge, widest near the root, a straight taper to the point
function shard(L, a, b, w, R, i, o = {}) {
  const h = w / 2, wide = o.wide ?? 0.26;
  if (!Number.isFinite(a[0] + a[1] + b[0] + b[1])) throw Error('sky: a crystal with no place ' + [a, b]);
  L.line(r(mix(a, b, 0.7)[0]), r(mix(a, b, 0.7)[1]), r(b[0]), r(b[1]), tone(R, i + 1));
  scan(L, a, b, h + 1, (t, s) => {
    if (t < 0 || t > 1) return 0;
    const e = h * (t < wide ? 0.4 + 0.6 * (t / wide) : (1 - t) / (1 - wide));
    if (Math.abs(s) > e) return 0;
    if (e > 1.6 && Math.abs(s - 0.2) < 0.56 && t > 0.1 && t < 0.72) return tone(R, i + 2);
    return s >= 0.2 ? tone(R, i + 1) : tone(R, i - 1);
  });
}
// a limb: a tapered tube in four hard bands (lit ridge, body, shade, core). o.flat squares its ends
function tube(L, a, b, w0, w1, R, i, o = {}) {
  scan(L, a, b, Math.max(w0, w1) / 2 + 1, (t, s, d) => {
    const e = (w0 + (w1 - w0) * clamp(t, 0, 1)) / 2, over = t < 0 ? -t * d : t > 1 ? (t - 1) * d : 0;
    if ((o.flat && over > 0) || s * s + over * over > e * e) return 0;
    const q = s / e;
    return tone(R, i + (q > 0.4 ? 1 : q > -0.3 ? 0 : q > -0.74 || e < 2 ? -1 : -2));
  });
}
const chain = (L, pts, ws, R, i) => { for (let j = pts.length - 2; j >= 0; j--) tube(L, pts[j], pts[j + 1], ws[j], ws[j + 1], R, i); };
// a flat plane
const plane = (L, pts, c) => L.poly(pts, c);
// snow lying on the top faces of whatever is on this layer: two pixels of it, the upper one the lighter
function snowcap(L, hi, lo, x0 = 0, x1 = L.w) {
  for (let x = Math.max(0, x0); x < Math.min(L.w, x1); x++) for (let y = 1; y < L.h - 1; y++) {
    if (!L.a(x, y) || L.a(x, y - 1)) continue;
    let run = 1; for (const dx of [-1, 1]) for (let q = x + dx; Math.abs(q - x) < 5 && L.a(q, y) && !L.a(q, y - 1); q += dx) run++;
    if (run < 3) continue;   // only where the top lies level: not down a slope, not on a spike's point
    L.px(x, y, hi); if (L.a(x, y + 1) && L.a(x, y + 2)) L.px(x, y + 1, lo);
  }
}

// ------------------------------------------------------------------------------------------------ the wing
// root: the shoulder on the screen. A: where the arm points (0 forward, -90 up, 180 back, 90 down). The feathers fan
// from the arm's line round toward the tail; near level the fan hangs below the arm instead of closing to a line.
// R: the plumage ramp. o: k (size), far, ice (crystal feathers), tip (a tip band's colour)
function wing(L, root, A, R, o = {}) {
  const k = o.k || 1, b = o.far ? -1 : 0;
  let dev = ((180 - A + 540) % 360) - 180; if (Math.abs(dev) < 64) dev = -64;
  const sg = dev < 0 ? -1 : 1, open = 1;
  const PF = [0, 0.13, 0.27, 0.41, 0.55], PL = [17, 18.5, 17.5, 16, 14];
  // the wing is one size in every frame: where a frame has no room for it the caller poses it, it is never scaled
  const arm = (kk) => { const el = along(root, A - sg * 24, 9 * kk), wr = along(el, A + sg * 14, 10 * kk); return [el, wr, along(wr, A + sg * 2, 5 * kk)]; };
  const [el, wr, hand] = arm(k);
  const feather = (q, a, len, w, j, up = 0) => {
    const e = along(q, a, len);
    if (o.ice) blade(L, q, e, w, { lit: tone(R, 5 + b), mid: tone(R, 4 + b - (j & 2 ? 1 : 0)), dark: tone(R, 2 + b) }, { root: 0.3, point: 1 });
    else blade(L, q, e, w, { lit: tone(R, 4 + b + up), mid: tone(R, 3 + b + up - (j & 1)), dark: tone(R, 1 + b + up), tip: o.tip && tone(o.tip, (j & 1) + (o.far ? 0 : 1)) });
  };
  const fw = (o.few ? 4 : 5) * Math.max(0.8, k);
  for (let j = 0; j < 5; j += o.few ? 2 : 1) feather(mix(hand, wr, j / 4), A + dev * PF[j] * open + sg * 3, PL[j] * k, fw, j);
  for (let j = 0; j < 4; j += o.few ? 2 : 1) feather(mix(wr, el, (j + 0.6) / 4), A + dev * (0.64 + j * 0.08) * open, (13 - j) * k, fw, j + 1);
  if (!o.few) for (let j = 0; j < 3; j++) feather(mix(el, root, (j + 0.5) / 3), A + dev * (0.92 + j * 0.05) * open, (10 - j * 1.5) * k, fw * 0.92, j);
  // the coverts: short feathers over the roots, a tone up, and the arm they grow from
  if (!o.ice) for (let j = 0; j < 7; j++) { const q = j < 4 ? mix(wr, el, j / 4) : mix(el, root, (j - 4) / 3); feather(q, A + dev * (0.6 + j * 0.05) * open, 5.4 * k, 3.6, j, 1); }
  tube(L, root, el, 5 * k, 4.2 * k, R, 4 + b);
  tube(L, el, wr, 4.2 * k, 3.2 * k, R, 4 + b);
  tube(L, wr, hand, 3 * k, 2 * k, R, 4 + b);
}

// ------------------------------------------------------------------------------------------------ the fliers
// The harpy and the storm harpy (flight() in _recast.mjs). The body, bodice, collar, face and crest are the roster's;
// the wings, the tail fan, the thighs and the shanks are redrawn.
export function skyFlight(F, p, c) {
  const { s, wind, flat } = p.recast; if (!SKY.has(s.id)) return false;
  const { palette, stamp, bone, atlas, visor } = c, g = F.g, m = palette(s, false), d = palette(s, true);
  const storm = s.id === 'stormharpy', girl = s.id === 'harpy';
  const R = rampOf(m, '0123456'), G = rampOf(m, 'ghij'), GD = rampOf(d, 'ghij'), C = rampOf(m, 'abcdef');
  const hip = F.P(g.hip), neck = F.P(g.neck), k = storm ? 0.86 : 0.92;
  // The wing keeps its size; only its pose changes. Raised, it is carried back of upright (her frame has no room
  // straight above her). On the close blows (a box that ends within 40 px) she strikes with beak and talons and the
  // wings are thrown down and back behind her for balance, a little further each frame.
  const strike = p.recast.sky?.strike;
  let A = storm ? p.wa : p.wa + 60; A = ((A + 540) % 360) - 180;
  if (strike) A = 126 + (strike - 4) * 16;
  else if (storm ? A > -125 && A < -55 : A > -120 && A < -60) A = storm ? -125 : -120;
  const tips = storm ? [R[4], R[5], R[5]] : [R[1], R[2], R[2]];
  const part = (fn) => F.part(fn, { sep: INK });
  part((L) => wing(L, pt(neck, -1, 3), A + 13, R, { k: k * 0.94, far: true, tip: tips }));
  part((L) => {   // the tail: four feathers fanned behind the hips, the lowest the longest
    for (let j = 3; j >= 0; j--) blade(L, pt(hip, -2, -1 + j), along(pt(hip, -2, -1 + j), 196 - j * 16 + wind * 2, 13 + j * 1.5), 5, { lit: R[4], mid: R[3 - (j & 1)], dark: R[1], tip: tips[j & 1] });
  });
  for (const far of [true, false]) {
    const leg = far ? g.legF : g.legN, fk = p.fk || [3, 6], ff = p.ff || [1, 14];
    const knee = leg ? F.P(leg.knee) : pt(hip, fk[0] + (far ? -4 : 0), fk[1]), ank = leg ? F.P(leg.ankle) : pt(knee, ff[0] + (far ? -3 : 0), ff[1]);
    part((L) => {
      tube(L, knee, ank, 2.6, 2.2, far ? GD : G, 2, { flat: true });                       // the bare shank
      tube(L, pt(hip, far ? -2 : 0, 0), knee, 7, 4, R, far ? 2 : 3);                         // the feathered thigh
      if (flat) blade(L, ank, pt(ank, -1, -6), 3, { lit: G[3], mid: G[2], dark: G[0] });
      else stamp(L, ank, atlas.talons, -4, -3, far ? d : m);
    });
  }
  part((L) => {   // the breast and back under the bodice: one lit form, the plumage breaking its lower edge
    tube(L, pt(neck, -1, 2), pt(hip, -1, -1), 12, 11, R, 3);
    bone(L, neck, pt(hip, 3, 0), atlas.bodice, m);
    for (let j = 0; j < 3; j++) blade(L, pt(hip, -5 + j * 4, -3), pt(hip, -7 + j * 4, 3), 4, { lit: R[4], mid: R[3], dark: R[1] });
    stamp(L, neck, atlas.collar, -7, -1, m);
  });
  part((L) => wing(L, pt(neck, -3, 3), A, R, { k, tip: tips }));
  if ((p.recast.sky?.hurt || 0) > 0.5) part((L) => { for (const [x, y, a, l] of [[-13, -4, 160, 7], [-9, 9, 205, 6], [9, -9, -20, 6]]) blade(L, pt(neck, x, y), along(pt(neck, x, y), a, l), 3, { lit: R[5], mid: R[4], dark: R[2] }); });   // struck: feathers knocked loose
  part((L) => {   // the head: the roster's face and frill; the crest is three feathers that trail with the wind
    const q = pt(neck, 3, 0);
    for (let j = 0; j < 3; j++) blade(L, pt(q, -3, -8 + j), along(pt(q, -3, -8 + j), 196 - j * 13 + (p.hair || 0) * 0.3 - wind * 2, 13 - j * 2), 3.6, { lit: girl ? R[5] : C[4], mid: girl ? R[4 - (j & 1)] : C[3 - (j & 1)], dark: girl ? R[2] : C[1] });
    stamp(L, q, visor[s.face], -5, -10, m);
    stamp(L, q, atlas.frill, -10, -12, m);
    if (!girl) stamp(L, q, ['.j', 'ihig', '.hhihg', '..gggh'], -6, -9, m);
    if (!flat) stamp(L, q, ['..hi', 'ihijhg', '.hg'], -4, -2, m);
  });
  if (g.armN && p.wa != null && !girl) g.armN.hand = [g.neck[0] + Math.cos(p.wa * D2R) * 12, g.neck[1] + Math.sin(p.wa * D2R) * 12];
  F.sky = s.id; F.recast = true;
  return true;
}

// ------------------------------------------------------------------------------------------------ the spirits
// apparition() in _recast.mjs: the ice wraith, the sleet sprite, the wind wraith, the wood wraith. n the neck, h the
// hip, t the hand that casts (all on the screen), drift how far the air carries what trails.
export function skyGhost(F, p, c) {
  const { s, wind } = p.recast; if (!SKY.has(s.id)) return false;
  const { palette, stamp, atlas, visor, n, h, t, drift } = c, m = palette(s, false), d = palette(s, true);
  const R = rampOf(m, '0123456'), RD = rampOf(d, '0123456'), C = rampOf(m, 'abcdef'), CD = rampOf(d, 'abcdef'), G = rampOf(m, 'ghij');
  // struck: the head and the casting hand are thrown back, what trails swings forward under it
  const hurt = p.recast.sky?.hurt || 0; if (hurt) { n[0] -= r(3 * hurt); n[1] -= r(hurt); t[0] -= r(4 * hurt); t[1] -= r(5 * hurt); }
  const part = (fn) => F.part(fn, { sep: INK }), floor = F.oy - 2, sw = clamp(drift - 7 * hurt, -6, 6);
  const chips = (L, RR) => { if (hurt > 0.5) for (const [x, y, a, l] of [[9, 0, -28, 5], [12, 7, 14, 4], [7, -7, -62, 4]]) shard(L, pt(n, x, y), along(pt(n, x, y), a, l), 2.6, RR, 4); };   // ice knocked off it
  const glint = (L) => { if (p.gl || p.f || p.mo > 1) stamp(L, t, ['..6', '.565', '65656', '.565', '..6'], -2, -2, m); };
  // an arm of two bones with the elbow dropped behind the line from shoulder to hand
  const elbowOf = (sh, hd, k = 0.3) => { const q = mix(sh, hd, 0.5), dx = hd[0] - sh[0], dy = hd[1] - sh[1]; return [q[0] - Math.abs(dy) * k - 2, q[1] + Math.abs(dx) * k + 1]; };
  if (s.id === 'icewraith') {
    const tail = Math.min(18, floor - h[1]);
    part((L) => { const sh = pt(n, -3, 3), hd = pt(t, -6, 5), el = elbowOf(sh, hd); shard(L, el, hd, 4.4, RD, 2); shard(L, sh, el, 5.4, RD, 2); });   // the far arm
    part((L) => {   // the body below the waist: one great icicle and the two that hang beside it
      shard(L, pt(h, -6, -1), pt(h, -12 - sw * 1.3, tail * 0.62), 6.5, RD, 3, { wide: 0.2 });
      shard(L, pt(h, 0, -4), pt(h, -6 - sw, tail), 13, R, 3, { wide: 0.22 });
      shard(L, pt(h, 5, -1), pt(h, 4 - sw * 0.6, tail * 0.55), 6, R, 3, { wide: 0.2 });
    });
    part((L) => {   // the chest: a block of ice in three planes, and the frill of rime at its waist
      const a = pt(n, -8, 1), b = pt(n, 7, 0), e = pt(h, 6, 0), f = pt(h, -6, 0), k = mix(n, h, 0.45);
      plane(L, [a, b, e, f], R[3]);
      plane(L, [a, pt(k, -1, 0), f], R[2]);
      plane(L, [pt(n, -2, 0), b, pt(k, 5, 0), pt(k, 0, -2)], R[4]);
      L.line(r(n[0] - 1), r(n[1] + 1), r(b[0] - 1), r(b[1] + 1), R[5]);
      L.line(r(k[0]), r(k[1]), r(h[0] + 1), r(h[1] - 1), R[1]);
      stamp(L, h, atlas.frill, -9, -6, m);
      for (const [x, a2, l] of [[-7, -118, 11], [-4, -96, 8]]) shard(L, pt(n, x, 2), along(pt(n, x, 2), a2 - sw * 2, l), 4.4, R, 3);   // rime standing on the back of the shoulders
    });
    part((L) => {   // the head, its crown of spires, the near arm and its claws
      stamp(L, n, atlas.spire, 2, -14, m);
      stamp(L, n, atlas[s.shoulder], -8, -1, m);
      stamp(L, n, atlas[s.crown], -13, -14, m, sw * 0.33);
      stamp(L, n, visor[s.face], -4, -10, m);
    });
    part((L) => {
      const sh = pt(n, 3, 3), el = elbowOf(sh, t), u = Math.atan2(t[1] - el[1], t[0] - el[0]) / D2R;
      for (const da of [-30, 0, 30]) shard(L, t, along(t, u + da, 6), 2.6, R, 4, { wide: 0.15 });
      shard(L, el, t, 5, R, 3); shard(L, sh, el, 6.4, R, 3);
      glint(L); chips(L, R);
    });
    F.sky = s.id; return true;
  }
  if (s.id === 'sleetsprite') {
    const tail = Math.min(9, floor - h[1]);
    part((L) => wing(L, pt(n, -3, 2), (p.wa ?? -60) + 16, RD, { k: 0.5, ice: true, few: true }));
    part((L) => {
      shard(L, pt(n, 0, -2), pt(h, -3 - sw, tail), 9, R, 3, { wide: 0.3 });   // the body: one icicle from the collar to its point
      shard(L, pt(h, 2, -2), pt(h, 2 - sw * 0.5, tail * 0.5), 4, R, 3);
    });
    part((L) => wing(L, pt(n, -4, 3), p.wa ?? -60, R, { k: 0.56, ice: true, few: true }));
    part((L) => { const sh = pt(n, 2, 3); for (const da of [-26, 20]) shard(L, t, along(t, da, 4), 2, R, 4); tube(L, sh, t, 2.6, 2, R, 3); glint(L); chips(L, R); });
    part((L) => { stamp(L, n, atlas[s.crown], -13, -14, m, sw * 0.33); stamp(L, n, visor[s.face], -4, -10, m); });   // the head last, so no wing crosses the face
    F.sky = s.id; return true;
  }
  if (s.id === 'windwraith') {
    // a lock of wind: it leaves the body thick, bends a little more with every joint and thins to a point
    const lock = (L, a, deg, len, w, curl, RR, i, nj = 6) => { const pts = [a], ws = [w]; let q = a, dg = deg; for (let j = 1; j <= nj; j++) { dg += curl * j * 0.36; q = along(q, dg, len); pts.push(q); ws.push(Math.max(1, w * (1 - j / (nj + 0.4)))); } chain(L, pts, ws, RR, i); };
    const tailLen = clamp((floor - h[1]) / 5.4, 2.4, 3.4);
    part((L) => {   // three locks blown back off the shoulders and the small of the back
      lock(L, pt(n, -4, -1), 204 + sw * 2, 3.5, 8, -4 - sw * 0.5, RD, 3);
      lock(L, pt(n, -5, 5), 186 + sw * 2, 3.7, 8, 3 + sw * 0.5, RD, 3);
      lock(L, pt(h, -3, 0), 166 + sw * 2, 3.3, 7, 7 + sw * 0.5, RD, 3);
    });
    part((L) => tube(L, pt(n, -2, 4), pt(t, -7, 10), 3.6, 2.4, RD, 3));
    part((L) => {   // the body: a funnel that narrows and hooks forward at its point
      lock(L, pt(h, 0, -1), 112 + sw * 3, tailLen, 10, -11 + sw, R, 3, 7);
      tube(L, pt(n, 0, 1), h, 13, 10, R, 3);
      L.line(r(n[0] - 3), r(n[1] + 6), r(h[0] - 2), r(h[1] + 2), R[1]);
      L.line(r(n[0] + 2), r(n[1] + 7), r(h[0] + 2), r(h[1] + 1), R[5]);
    });
    part((L) => {
      lock(L, pt(n, -5, -6), 198 - sw * 2, 3.3, 6, -5 - sw * 0.4, R, 4);   // the mane, blown back off the brow
      stamp(L, n, atlas[s.shoulder], -8, -1, m);
      stamp(L, n, atlas[s.crown], -13, -14, m, sw * 0.33);
      stamp(L, n, visor[s.face], -4, -10, m);
    });
    part((L) => {   // the near arm, held low under the mouth the gust leaves from
      const sh = pt(n, 3, 4), hd = pt(t, -1, 9), el = elbowOf(sh, hd, 0.22), u = Math.atan2(hd[1] - el[1], hd[0] - el[0]) / D2R;
      for (const da of [-24, 0, 24]) blade(L, hd, along(hd, u + da, 5), 2, { lit: R[6], mid: R[5], dark: R[3] });
      tube(L, el, hd, 3.4, 2.4, R, 4); tube(L, sh, el, 4.4, 3.4, R, 4);
      glint(L);
    });
    F.sky = s.id; return true;
  }
  if (s.id === 'woodwraith') {
    const hem = Math.min(17, floor - h[1]);
    part((L) => { blade(L, pt(n, -2, -6), pt(n, -11, -20), 6, { lit: CD[4], mid: CD[3], dark: CD[1] }); const sh = pt(n, -3, 3), hd = pt(t, -5, 6); tube(L, sh, hd, 3.2, 2.2, RD, 3); });   // the far ear, the far arm
    part((L) => {   // the shroud: five torn tongues from the waist, each trailing a little further than the last
      for (let j = 0; j < 5; j++) { const x = -7 + j * 3.4, a = pt(h, x, -2); blade(L, a, pt(a, -1 - sw * (1.4 - j * 0.2) - (4 - j) * 0.6, hem - (j & 1) * 4 - (j === 4 ? 3 : 0)), 6, { lit: C[4], mid: C[3 - (j & 1)], dark: C[1] }, { root: 0.9 }); }
      blade(L, pt(n, -4, -1), pt(h, -10 - sw, 8), 6, { lit: C[3], mid: C[2], dark: C[1] }, { root: 0.8 });
    });
    part((L) => {   // the chest under it: the shroud lit down its front, three ribs showing where it has torn
      tube(L, pt(n, 0, 2), pt(h, 0, 1), 12, 13, C, 3);
      for (let j = 0; j < 3; j++) { const q = mix(n, h, 0.34 + j * 0.2); L.line(r(q[0] - 1), r(q[1] + 1), r(q[0] + 3), r(q[1]), G[1]); L.line(r(q[0] - 1), r(q[1] + 2), r(q[0] + 3), r(q[1] + 1), C[1]); }
      stamp(L, n, atlas[s.shoulder], -8, -1, m);
    });
    part((L) => {
      blade(L, pt(n, 2, -6), pt(n, 8, -21), 6, { lit: C[5], mid: C[3], dark: C[1] });   // the near ear
      stamp(L, n, atlas.fork, -11, -15, m);
      stamp(L, n, visor[s.face], -4, -10, m);
    });
    part((L) => {   // the long arm: a sleeve to the elbow, bare wood below it, three claws of bone
      const sh = pt(n, 3, 3), el = elbowOf(sh, t, 0.2), u = Math.atan2(t[1] - el[1], t[0] - el[0]) / D2R;
      for (const da of [-28, 0, 28]) blade(L, t, along(t, u + da, 6.5), 2.2, { lit: G[3], mid: G[2], dark: G[0] });
      tube(L, el, t, 3.2, 2.4, R, 4); tube(L, sh, el, 5, 4, C, 3);
      glint(L);
    });
    F.sky = s.id; return true;
  }
  return false;
}

// ------------------------------------------------------------------------------------------------ the walkers
// harness() in _recast.mjs hands over its own parts (c.back, c.leg, c.chest, c.head, c.arm). The snow golem is
// rebuilt of blocks of ice; the men and the stone things keep the roster's body and take lit limbs.
export function skyKit(c) {
  const { F, g, p, T, s, main, dim, neck, hip, flat, atlas, stamp } = c, id = s.id;
  if (!SKY.has(id)) return null;
  F.sky = id;
  const RN = rampOf(main, '0123456'), RD = rampOf(dim, '0123456');
  const end = (j) => T(j.hand || j.fist || j.wr), ankle = (l) => T(l.ankle || l.ank);
  if (id === 'snowgolem') {
    // The roster's brute, on its own anatomy: the deep barrel chest, great arms with fists to the knees, a wide
    // stance. Every mass is a block of ice cut in flat planes: a lit top plane, a body plane, a shaded under plane.
    const hull = (L, q, pts, R, i, top) => {   // pts round the block from its upper-back corner; the first `top` of them bound its lit upper plane
      const at = pts.map(([x, y]) => pt(q, x, y)); plane(L, at, R[i]);
      const lo = Math.max(...pts.map((v) => v[1])), hi = Math.min(...pts.map((v) => v[1])), cut = hi + (lo - hi) * 0.42;
      plane(L, [...at.slice(0, top), pt(q, pts[top - 1][0] - 2, cut), pt(q, pts[0][0] + 2, cut)], R[i + 1]);
      plane(L, [pt(q, pts[0][0] + 1, lo - 2), pt(q, pts[top - 1][0] - 1, lo - 2), ...at.slice(top)].filter(Boolean), R[i - 1]);
    };
    const chip = (L, a, b, t, R) => { const q = mix(a, b, t), dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d * 6, ny = dx / d * 6; for (const [o2, col] of [[0, R[1]], [1, R[5]]]) { const x0 = r(q[0] - nx + dx / d * o2), y0 = r(q[1] - ny + dy / d * o2), x1 = r(q[0] + nx + dx / d * o2), y1 = r(q[1] + ny + dy / d * o2), n2 = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n2; i++) { const x = r(x0 + (x1 - x0) * i / n2), y = r(y0 + (y1 - y0) * i / n2); if (L.a(x, y)) L.px(x, y, col); } } };
    const leg = (L, l, far) => {
      const R = far ? RD : RN, root = T(l.root), knee = T(l.knee), ank = ankle(l);
      tube(L, knee, ank, 10, 11, R, 3, { flat: true }); tube(L, root, knee, 12, 10, R, 3); chip(L, root, knee, 0.55, R);
      hull(L, knee, [[-5, -3], [3, -5], [6, -1], [4, 4], [-4, 4]], R, 3, 3);                       // the knee: a boss of ice
      if (flat) hull(L, ank, [[-4, -9], [5, -9], [6, 2], [-4, 2]], R, 3, 2);
      else hull(L, ank, [[-8, -4], [5, -6], [10, -1], [10, 3], [-8, 3]], R, 3, 3);              // the foot: a slab
    };
    const chest = (L) => {
      const a = pt(neck, -14, 2), b = pt(neck, -8, -5), e = pt(neck, 9, -5), f = pt(neck, 14, 3), g2 = pt(hip, 12, -2), i2 = pt(hip, 8, 4), j2 = pt(hip, -9, 4), k2 = pt(hip, -14, -2), mid = mix(neck, hip, 0.5);
      plane(L, [a, b, e, f, g2, i2, j2, k2], RN[3]);
      plane(L, [a, b, pt(mid, -3, -3), pt(mid, -7, 5), k2], RN[2]);                               // the back and flank, in shade
      plane(L, [j2, pt(mid, -7, 5), pt(mid, 9, 5), g2, i2], RN[2]);                               // the belly under the breast
      plane(L, [b, e, f, pt(mid, 10, -1), pt(mid, -3, -3)], RN[4]);                               // the breast, lit
      plane(L, [pt(neck, -6, -5), pt(neck, 7, -5), pt(neck, 10, -2), pt(neck, -8, -2)], RN[5]);   // rime on the shoulders' top
      L.line(r(mid[0] - 3), r(mid[1] - 3), r(mid[0] + 10), r(mid[1] - 1), RN[5]);                 // the breast's lower edge catches the light
      L.line(r(mid[0] + 2), r(mid[1] - 9), r(mid[0] + 1), r(mid[1] - 2), RN[2]);                  // the cleft of the breast
      L.line(r(mid[0] - 6), r(mid[1] + 6), r(mid[0]), r(mid[1] + 9), RN[1]); L.line(r(mid[0]), r(mid[1] + 9), r(mid[0] + 7), r(mid[1] + 6), RN[1]);
      stamp(L, hip, atlas.waist, -8, -3, main);                                                    // the roster's belt
      if ((p.recast.sky?.hurt || 0) > 0.5) for (const [x, y, a2, l] of [[15, 2, -30, 6], [17, 10, 10, 5], [12, -7, -64, 5]]) shard(L, pt(neck, x, y), along(pt(neck, x, y), a2, l), 3, RN, 4);   // struck: chips of ice fly off the breast
    };
    const arm = (L, j, far) => {
      if (!j) return; const R = far ? RD : RN, sh = T(j.sh), el = T(j.el), hd = end(j);
      tube(L, el, hd, 10, 11, R, 3, { flat: true }); chip(L, el, hd, 0.45, R);
      tube(L, sh, el, 11, 10, R, 3); chip(L, sh, el, 0.6, R);
      hull(L, sh, [[-8, -1], [-4, -7], [4, -7], [8, -1], [6, 5], [-6, 5]], R, 3, 4);              // the shoulder: a boulder, rime on its crown
      plane(L, [pt(sh, -4, -7), pt(sh, 4, -7), pt(sh, 6, -4), pt(sh, -6, -4)], R[5]);
      hull(L, el, [[-5, -4], [3, -5], [6, 0], [3, 4], [-4, 4]], R, 3, 3);                          // the elbow
      if (far || p.hn !== 'none') { hull(L, hd, [[-7, -5], [5, -7], [8, -2], [7, 5], [-6, 6]], R, 3, 3); L.line(r(hd[0] - 1), r(hd[1] + 1), r(hd[0] - 1), r(hd[1] + 5), R[1]); L.line(r(hd[0] + 3), r(hd[1] + 1), r(hd[0] + 3), r(hd[1] + 5), R[1]); }   // the fist: a block, its fingers scored
    };
    return { cloth: true, back: c.back, leg, chest, head: c.head, arm, part: c.part, neck, near: c.near };
  }
  if (id === 'gargoyle') {
    const chest = (L) => {   // carved stone: a lit breast plane, a shaded flank and belly, the cut under the breast
      const mid = mix(neck, hip, 0.5);
      tube(L, pt(neck, 0, 2), hip, 11, 10, RN, 3);
      plane(L, [pt(neck, -1, 0), pt(neck, 6, 1), pt(mid, 6, 1), pt(mid, 1, 2)], RN[5]);
      L.line(r(mid[0] - 2), r(mid[1] + 2), r(mid[0] + 5), r(mid[1] + 2), RN[1]);
      L.line(r(mid[0] + 1), r(mid[1] + 3), r(hip[0] + 2), r(hip[1] - 1), RN[2]);
    };
    return { chest, head: c.head };
  }
  if (id === 'cherub') return { chest: c.chest, head: c.head };
  // the men: lit limbs in the kind's own ramp, the roster's joints, hands and feet
  const LR = RN, LD = RD;
  const leg = (L, l, far) => {
    const R = far ? LD : LR, root = T(l.root), knee = T(l.knee), ank = ankle(l), m = far ? dim : main;
    tube(L, knee, ank, 5, 3.6, R, 3, { flat: true }); tube(L, root, knee, 6.6, 5.2, R, 3);
    stamp(L, knee, ['.4543', '34332', '12321'], -2, -2, m);
    if (flat) blade(L, ank, pt(ank, -1, -7), 3.4, { lit: R[4], mid: R[3], dark: R[1] });
    else stamp(L, ank, atlas.web, -4, -3, m);
  };
  const arm = (L, j, far) => {
    if (!j) return;
    const R = far ? LD : LR, sh = T(j.sh || (far ? g.shF : g.shN)), el = T(j.el), hd = end(j), m = far ? dim : main;
    tube(L, el, hd, 4.4, 3.4, R, 3); tube(L, sh, el, 5.4, 4.4, R, 3);
    stamp(L, hd, atlas.clawed, -3, -3, m);
    if (!far) stamp(L, sh, atlas[s.shoulder], -7, -4, m);
  };
  const CN = rampOf(main, 'abcdef'), wind = c.wind || 0;
  const back = () => {   // the mantle: three lengths hung from the collar, each lagging a little more behind the last
    if (flat || s.tail < 12) return;
    c.part((L) => { const len = Math.min(s.tail * 1.3, F.oy - neck[1] - 5); for (let j = 0; j < 3; j++) { const a = pt(neck, -5 + j * 2, 1 + j); blade(L, a, pt(a, -7 + j * 2 - wind * (1.3 - j * 0.3), len - j * 5), 8, { lit: CN[4], mid: CN[3 - (j & 1)], dark: CN[1] }, { root: 0.85 }); } });
  };
  const chest = (L) => {   // one lit trunk in the kind's own ramp; the roster's belt, loincloth and collar over it
    tube(L, pt(neck, 0, 1), hip, 11.5, 10, RN, 3);
    const k = mix(neck, hip, 0.42); L.line(r(k[0] - 1), r(k[1]), r(k[0] + 4), r(k[1]), RN[1]); L.line(r(k[0] + 1), r(k[1] + 1), r(hip[0] + 1), r(hip[1] - 2), RN[2]);
    if (flat || s.tail < 8) return;
    if (s.tail >= 14) blade(L, pt(hip, -1, 0), pt(hip, -4 - wind, s.tail * 0.7), 6.5, { lit: CN[4], mid: CN[3], dark: CN[1] }, { root: 0.9 });
    stamp(L, hip, atlas.baldric, -6, -3, main);
    if (s.mass >= 2) stamp(L, neck, atlas.collar, -6, -3, main);
  };
  return { cloth: true, back, leg, chest, head: c.head, arm, part: c.part, neck, near: c.near };
}

// ------------------------------------------------------------------------------------------------ the pose
// remake() in _recast.mjs, just before the native rig renders. A flier's body rides its wings: it is carried up as
// the wing comes down and sinks as the wing is lifted; struck, it is thrown back with its wings flung up.
export function skyPose(p, rig, id, n, i, count, action) {
  if (!SKY.has(id)) return;
  const fly = /^(move|idle|fly|hover)$/.test(n), hurt = /hurt|reel/.test(n);
  if (hurt && p.recast) p.recast.sky = { hurt: i ? 0.4 : 1 };   // read by the painters: the recoil, and what the blow knocks loose
  const box = action >= 0 && SKY_HITS[id] && SKY_HITS[id][n] && SKY_HITS[id][n][i];
  if (box && p.recast && box[0] + box[2] < 40) p.recast.sky = { strike: i };
  if (id === 'stormharpy' && p.hip) {
    if (fly) { const down = Math.sin(p.wa * Math.PI / 180); p.hip = [p.hip[0], rig.p.hip[1] + r(down * 2)]; p.lean = 10 + r(down * 3); }
    if (hurt) { p.wa = i ? -150 : -72; p.lean = i ? 2 : -12; }
  }
  if (id === 'harpy' && p.hip) {
    if (fly) p.lean = (rig.p.lean || 0) + r(Math.sin((p.wa - 120) * Math.PI / 180) * 3);
    if (hurt) p.lean = i ? -4 : -22;
  }
}

// ------------------------------------------------------------------------------------------------ the light
// After the outline: every pixel of the kind's own ramps that lies directly under the outline's top edge steps one
// tone up its ramp. One pixel deep, hard; the fallen and the dissolving are lit the same.
export function skyFinish(F, id, palette, s) {
  if (!SKY.has(id) || !s) return;
  const up = new Map();
  for (const far of [false, true]) { const m = palette(s, far); for (const keys of ['0123456', 'abcdef']) { const R = rampOf(m, keys); for (let i = 1; i + 2 < R.length; i++) if (!up.has(R[i])) up.set(R[i], R[i + 1]); } }
  const img = F.img, w = img.w, h = img.h, src = img.d.slice(), A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] >>> 24 : 0);
  for (let y = 2; y < h - 1; y++) for (let x = 0; x < w; x++) {
    if (!A(x, y) || !A(x, y - 1) || A(x, y - 2) || !A(x, y + 1)) continue;
    const nx = up.get(src[y * w + x]); if (nx) img.d[y * w + x] = nx;
  }
}

// ------------------------------------------------------------------------------------------------ the witch's hat
// The Broom Witch's crooked peaked hat with its fixed brim (5f6088d), redrawn in clean bands. Letters as the
// roster's: a..f her violet, g..j the gilt of the band and buckle, m..o leather, k ink, * the buckle's light.
// The crown leans back, breaks once two thirds up and hooks forward at the tip; the light falls down its front, a
// core shadow runs down its back, and one fold crosses it at the break. The brim is one stiff ellipse seen from a
// little above: a lit upper face, a dark under-face in front where it shades her brow.
export const witchCrown = [
  '....dedc',
  '..deeddcb',
  '.dec.cddcb',
  'dc....cddcb',
  'c......ceedcb',
  '........ceedcb',
  '.........dfedcb',
  '.........dfeedcb',
  '.........cffedcba',
  '.........deefdccba',
  '........deeffdccba',
  '........deeeffdcbba',
  '.......ddccdeedccbba',
  '.......deeefffedccbba',
  '......iijjjiiihhh*jhgg',
  '......ghhiihhhgggghhgg',
  '.....bccddddccccbbbbaab',
  '...cdeeeeeeeedddddddcccccdd',
  '.cdeffffffffeeeeeeeeeeeedddcc',
  'bcddeeeeedddddddddddccccccbbba',
  '.abbbbbbbaaakkkkkkkaaaabbbb',
  '....aaaa',
];
export const witchFallen = [
  '.................dec',
  '................dedb',
  '...............deeca',
  '..............iedcba',
  '...........dchjedcba',
  '.......deeefchjedcbb',
  '...dddeefeeddhiedcbb',
  '.deedccccdddcghdccba',
  'dc...bccccccbgcbbbba',
  'b......baaaabbbaaab',
];
// hat() draws the standing hat over the brow at q (h is the face's height); only the tip may bend with the wind
export function witchHat(L, stamp, q, h, main, wind) {
  const bend = Math.max(-2, Math.min(2, -r(wind * 0.4)));
  witchCrown.forEach((row, j) => stamp(L, q, [row], -16 + r(bend * Math.max(0, 1 - j / 8)), j - h - 17, main));
}
