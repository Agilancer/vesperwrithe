// Mages’ Rise • The silenced ward-bell
// Painted with the atelier (panels/_atelier.mjs) in passes: silhouette, structure, secondary forms, light, material, age,
// detail, clean-up; nothing is built from flat circles, stars and polygons. Voice of the Rise (docs/MAGESRISE_ART.md):
// WARDS. Ablaq stone (pale courses of moonlit marble 13-15 px tall, dark violet-black courses 7-8, laid as the library's
// walls are), horseshoe arches, interlaced ring-and-band strapwork, ward-glyphs of the Rise's own alphabet (never letters)
// that glow only as a step or two of cold violet in the cut, brass ward-nails driven in constellations, the Chain Duke's
// padlocked ochre chain on what he has sealed, the crystal outcrop breaking through the masonry, the guard's royal blue, a
// cold blue lamp. One light: the moon, upper right.
//   shrine  the great ward-bell hung in a horseshoe niche under an alfiz, a glyph frieze and stepped merlons, chained silent
//   bayA    a ward-window: a horseshoe light filled with interlaced stone strapwork, cold moonlit glass behind it
//   bayB    a ward-obelisk standing in a blind arch, its glyphs alive in the cut, a cold lamp over it, crystal at its foot
//   pier    an ablaq column crowned with a ward-tower in little: a notched ward-ring and a cone of lozenge slate
//   stdA    the Rise's old colours, sealed: the Duke's chain crossed over the cloth and locked
//   stdB    the guard's gonfalon: royal blue, the warded tower in its ring of nails, three tails
import { cell, steps, moulding, cloth, stain, shade, sculpt, crack, despeckle, audit, rampOf, along, tone, ix, ON, Img, ENV as E, hash, fbm, lerp, clamp } from './_atelier.mjs';
import { PHOBOS as P } from '../palette.mjs';
import { GLYPHS, prism } from '../magesrise/_scenery_kit.mjs';

const DP = E.deep, MB = E.marble, PL = E.pool, BZ = E.bronze, VG = E.verdigris, GV = E.glassV, IC = E.ice, GL = E.glass, IR = E.iron;
const DK = [DP[0], DP[1], PL[1], PL[2], PL[3], PL[4]];                        // the ablaq's dark course: violet-black stone
const OC = P.ochre, RY = P.royal;                                              // the Duke's ochre; the guard's royal blue
const CH = [OC[0], OC[1], OC[2], OC[3], OC[4]];                                // his chain: painted iron, dulled
const RK = [DP[0], DP[1], E.stone[1], E.stone[2], E.stone[3], E.stone[4]];     // the Rise's dark rock
const SLT = [DP[0], IR[0], IR[1], IR[2], IR[3], IR[4]];                        // slate
const CRV = [DP[1], GV[0], GV[1], GV[2], GV[3], GV[4]];                        // violet crystal (its palest step left out: in the back wall it must not outshine what is walked on)
const CRB = [DP[1], IC[0], IC[1], IC[2], IC[3], IC[4]];                        // blue crystal
const OAK = [E.bark[0], E.bark[1], E.wood[1], E.wood[2], E.wood[3], E.wood[4]];
const INKS = DP[0], LX = 0.612, LY = -0.791;                                   // the moon's way across the wall: up and to the right
const dn = (c, k = 1) => { const r = rampOf(c); return r ? ix(r.R, r.i - k) : c; };
const up = (c, k = 1) => { const r = rampOf(c); return r ? ix(r.R, r.i + k) : c; };

// ================================================================ shared
// ---------------------------------------------------------------- the ablaq
// ablaq(img, x0, y0, w, h, o): banded masonry over a rect, laid from y0 down: a pale course of marble 13 to 15 px tall,
// then a dark course of violet-black stone 7 or 8, in turn; pale blocks 32 to 64 long, dark ones 18 to 40. Every stone
// its own length, a lit top arris (one corner of it worn), its west edge and foot a step down, the joints dark; a few
// stand a step proud or lie a step back, damp lies a step darker in patches, a few carry a chip.
// o: b (the pale face's step on MB, 2), d (the dark face's step on DK, 2), lit (false in a recess), seed, damp, chips,
//    in(x, y) (keep to a shape), sh(x, y) -> steps of cast shadow, first ('dark' to start on a dark course), skip
//    (px of the first course already laid above y0)
function ablaq(img, x0, y0, w, h, o = {}) {
  const b = o.b ?? 2, d = o.d ?? 2, seed = o.seed ?? 5, lit = o.lit !== false, damp = o.damp ?? 0.3;
  let y = y0 - (o.skip ?? 0), row = o.first === 'dark' ? 1 : 0;
  while (y < y0 + h) {
    const pale = row % 2 === 0, chh = pale ? 13 + Math.floor(hash(row, seed, 1) * 3) : 7 + (hash(row, seed, 2) > 0.5 ? 1 : 0);
    const R = pale ? MB : DK, f = pale ? b : d, mn = pale ? 32 : 18, mx = pale ? 64 : 40;
    let a = -Math.floor(hash(row, seed, 3) * mx);
    for (let n = 0; a < w; n++) {
      const sw = mn + Math.floor(hash(n, row, seed + 4) * (mx - mn + 1)), pr = hash(n, row, seed + 5), lvl = pr > 0.88 ? 1 : pr < 0.1 ? -1 : 0;
      const worn = hash(n, row, seed + 6) > 0.5, chip = hash(n, row, seed + 7) < (o.chips ?? 0.18);
      const cxp = a + 3 + Math.floor(hash(n, row, seed + 8) * Math.max(1, sw - 9)), cyp = 1 + Math.floor(hash(n, row, seed + 9) * Math.max(1, chh - 5));
      for (let jj = 0; jj < chh; jj++) { const Y = y + jj; if (Y < y0 || Y >= y0 + h) continue;
        for (let i = Math.max(0, a); i < Math.min(w, a + sw); i++) { const X = x0 + i; if (o.in && !o.in(X, Y)) continue;
          const li = i - a, wet = fbm(X / 40, Y / 26, seed + 13, 3) < damp * 0.6 ? -1 : 0;
          let t = f + lvl + wet;
          if (jj === chh - 1 || li === sw - 1) t = f - 2;                                                    // the joint
          else if (jj === 0) t = lit && !(worn ? li < 3 : li > sw - 5) ? f + 1 + Math.max(0, lvl) : f + lvl + wet;   // the arris, a corner of it worn
          else if (li === 0 || jj === chh - 2) t = f - 1 + Math.min(0, lvl + wet);                          // the west edge, the foot
          else if (lit && li === sw - 2 && pr > 0.5) t = f + 1 + lvl;                                        // an east edge standing clear
          if (chip && jj >= cyp && jj < cyp + 2 && li >= cxp && li < cxp + 3 - (jj - cyp)) t = f - 2;
          if (o.sh) t -= o.sh(X, Y) || 0;
          img.px(X, Y, ix(R, t)); } }
      a += sw;
    }
    y += chh; row++;
  }
}

// ---------------------------------------------------------------- the horseshoe arch
// how far (px) a point lies inside a horseshoe opening: the intrados is a circle of radius r about (cx, cy) running on
// below its centre to the imposts at cy + drop, where the jambs go straight down
const hsIn = (x, y, cx, cy, r, drop) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; return dy <= drop ? r - Math.hypot(dx, dy) : Math.sqrt(r * r - drop * drop) - Math.abs(dx); };
// horseshoe(img, o): the arch's ring of voussoirs, pale and dark in turn (a pale keystone), fanned from a point under the
// centre as the Rise lays them; each stone dressed: the joint on its counter-clockwise side, the arris beside a joint lit
// where it looks at the moon, the outer arris lit on the upper right, the intrados rounded (lit where it looks up and
// right, dark where it looks down); an extrados bead round the whole; under the imposts the jambs go down to o.foot in
// long-and-short blocks of the two stones. o: cx, cy, r, drop, depth, n (odd), bead, b, d, seed, foot
function horseshoe(img, o) {
  const { cx, cy, r, drop } = o, dep = o.depth ?? 14, R = r + dep, n = o.n ?? 17, bead = o.bead ?? 2, b = o.b ?? 2, d = o.d ?? 2, seed = o.seed ?? 3;
  const yI = cy + drop, jc = cy + drop * 0.55, hwI = Math.sqrt(r * r - drop * drop), hwB = Math.sqrt((R + bead) ** 2 - drop * drop), A = Math.atan2(hwI, -(yI - jc));
  const foot = o.foot ?? Math.ceil(yI);
  for (let y = Math.floor(cy - R - bead); y < foot; y++) for (let x = Math.floor(cx - hwB - 1); x <= Math.ceil(cx + hwB + 1); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, rho = Math.hypot(dx, dy);
    if (y + 0.5 <= yI) {
      if (rho < r || rho >= R + bead) continue;
      const Lo = (dx * LX + dy * LY) / rho;                                                     // the outward face's look at the moon
      if (rho >= R) { const q = rho - R; img.px(x, y, ix(MB, b + (Lo > 0.3 ? 2 : Lo > -0.35 ? 1 : 0) - (q >= bead - 1 && bead > 1 && Lo < 0.3 ? 1 : 0))); continue; }
      const th = Math.atan2(dx, -(y + 0.5 - jc)), f = clamp((th + A) / (2 * A), 0, 0.99999) * n, k = Math.floor(f), q = f - k;
      const pale = (k & 1) === 0, Rm = pale ? MB : DK, face = pale ? b : d;
      const rj = Math.hypot(dx, y + 0.5 - jc), arc = rj * 2 * A / n, d0 = q * arc, d1 = (1 - q) * arc, dI = rho - r, dO = R - rho;
      const tl = Math.cos(th) * LX + Math.sin(th) * LY;                                          // the clockwise side's look at the moon
      const pr = hash(k, seed, 1), lvl = pr > 0.85 ? 1 : pr < 0.12 ? -1 : 0;
      let t = face + lvl;
      if (d0 < 1 && k > 0) t = face - 2;                                                         // the joint
      else if (dO < 1) t = face + (Lo > 0.2 ? 2 : Lo > -0.3 ? 1 : 0);                            // the outer arris
      else if (dI < 1.5) t = face + (-Lo > 0.25 ? 1 : -Lo < -0.25 ? -1 : 0);                     // the intrados, rounded
      else if (d0 < 2 && k > 0) t = face + (-tl > 0.3 ? 1 : 0);
      else if (d1 < 1.5 && k < n - 1) t = face + (tl > 0.3 ? 1 : -1);
      if (hash(k, seed, 2) < 0.3 && dO < 3.5 && d1 < 3.5 && dO + d1 < 4.5) t = face - 2;       // a chipped corner
      img.px(x, y, ix(Rm, t));
    } else {
      const ax = Math.abs(dx); if (ax < hwI || ax >= hwB) continue;
      const jj = y - Math.ceil(yI), seq = [14, 7, 13, 8, 15, 7, 14, 8], s = dx < 0 ? -1 : 1;
      let acc = 0, k = 0; while (acc + seq[k % 8] <= jj) acc += seq[k++ % 8];
      const pale = (k & 1) === 0, Rm = pale ? MB : DK, face = pale ? b : d, row = jj - acc, hh = seq[k % 8];
      const inner = ax - hwI < 1.2, outer = hwB - ax < 1.2;
      let t = face;
      if (row === hh - 1) t = face - 2;
      else if (row === 0) t = face + 1;
      else if (inner) t = face + (s < 0 ? 1 : -1);                                               // the inside edge of the west jamb looks east
      else if (outer) t = face + (s > 0 ? 1 : -1);
      img.px(x, y, ix(Rm, t));
    }
  }
  return { in: (x, y) => hsIn(x, y, cx, cy, r, drop), out: (x, y) => hsIn(x, y, cx, cy, R + bead, drop), top: Math.floor(cy - R - bead), yI, hwI, hwB, R };
}
// the niche's back wall: recessed ablaq, the frame's shadow thrown down and to the west of it (the point `k` px toward
// the moon falls outside the opening: two steps within 5 px, one within 13)
function nicheBack(img, open, x0, y0, w, h, o = {}) {
  const sh = (x, y) => (open(x + 5 * LX, y + 5 * LY) <= 0 ? 2 : open(x + 13 * LX, y + 13 * LY) <= 0 ? 1 : 0) + (o.sh ? o.sh(x, y) : 0);
  ablaq(img, x0, y0, w, h, { b: (o.b ?? 2) - 1, d: (o.d ?? 2) - 1, lit: false, seed: o.seed ?? 41, damp: 0.45, chips: 0.08, in: (x, y) => open(x, y) > 0, sh, first: o.first, skip: o.skip });
}

// ---------------------------------------------------------------- the ward-lattice: knotted strapwork
// knots(P, w, rr, ox, oy, every) -> at(x, y): bands on the two diagonals P px apart and w px wide, and a ward-ring of
// radius rr round every knot where they cross (or every other one: every = false), every crossing interlaced: along any
// band it goes over, under, over; round any ring the same. At an odd knot the '/' band rides over the '\' and the ring
// over the '/'; at an even knot the other way about. Returns null on the ground, else { t: -1..1 across the band, f: how
// its +t edge looks at the moon } or { gap: true } just beside a band that passes over
function knots(P, w, rr, ox = 0, oy = 0, every = true) {
  const hw = w / 2, S2 = Math.SQRT2;
  return (x, y) => {
    const X = x + 0.5 - ox, Y = y + 0.5 - oy, u = X + Y, v = X - Y, iu = Math.round(u / P), iv = Math.round(v / P), fu = u - iu * P, fv = v - iv * P, du = Math.abs(fu) / S2, dv = Math.abs(fv) / S2;
    const p = (iu + iv) & 1, rx = X - (iu + iv) * P / 2, ry = Y - (iu - iv) * P / 2, dr = Math.hypot(rx, ry), ring = every || p === 0, dR = ring ? Math.abs(dr - rr) : 99;
    const beats = (a, b) => a === b || (a === 'u' ? (b === 'v' ? p === 1 : p !== 1) : a === 'v' ? (b === 'u' ? p !== 1 : p !== 0) : (b === 'u' ? p === 1 : p === 0));
    const cand = []; if (du < hw) cand.push('u'); if (dv < hw) cand.push('v'); if (dR < hw) cand.push('r');
    if (!cand.length) return null;
    let top = cand[0]; for (const c of cand) if (beats(c, top)) top = c;
    const near = { u: du < hw + 1, v: dv < hw + 1, r: dR < hw + 1 };
    for (const o of ['u', 'v', 'r']) if (o !== top && near[o] && !cand.includes(o) && beats(o, top)) return { gap: true };
    if (top === 'u') return { t: fu / S2 / hw, f: -0.13 }; if (top === 'v') return { t: fv / S2 / hw, f: 0.99 };
    return { t: (dr - rr) / hw, f: (rx * LX + ry * LY) / (dr || 1) };
  };
}
// a band pixel's tone offset: its edge toward the moon a step up, the other a step down, its crown as it is
const bandTone = (q) => { if (q.gap) return -2; if (Math.abs(q.t) < 0.4) return 0; const f = Math.sign(q.t) * q.f; return f > 0.08 ? 1 : f < -0.08 ? -1 : 0; };
// guilloche(img, x0, x1, cy, o): two strands twisted along a band, over and under in turn, a brass nail in each eye
function guilloche(img, x0, x1, cy, o = {}) {
  const P = o.P ?? 16, a = o.a ?? 3.2, hw = o.hw ?? 1.3, eyes = [];
  for (let x = x0; x < x1; x++) { const ph = (x - x0) / P * Math.PI * 2, ya = cy + a * Math.sin(ph), yb = cy - a * Math.sin(ph), slope = a * Math.cos(ph) * Math.PI * 2 / P, aOver = (Math.floor((x - x0) / (P / 2)) & 1) === 0;
    for (let y = Math.floor(cy - a - 3); y <= Math.ceil(cy + a + 3); y++) { const dA = (y + 0.5 - ya) / Math.hypot(1, slope), dB = (y + 0.5 - yb) / Math.hypot(1, slope), inA = Math.abs(dA) < hw, inB = Math.abs(dB) < hw;
      if (!inA && !inB) { if ((Math.abs(dA) < hw + 1 && aOver && Math.abs(dB) < hw + 2) || (Math.abs(dB) < hw + 1 && !aOver && Math.abs(dA) < hw + 2)) img.px(x, y, ix(MB, (o.b ?? 2) - 2)); continue; }
      const useA = inA && (!inB || aOver), d = useA ? dA : dB;
      img.px(x, y, ix(MB, (o.b ?? 2) + (d < -hw * 0.3 ? 1 : d > hw * 0.3 ? -1 : 0))); }
    if (Math.abs(Math.sin(ph)) > 0.99 && (eyes.length === 0 || x - eyes[eyes.length - 1][0] > 4)) eyes.push([x, cy]); }
  return eyes;
}

// ---------------------------------------------------------------- ward-glyphs, ward-nails, constellations (laid after the clean-up)
// cut(img, x, y, g, o): one of the Rise's glyphs (tools/art/magesrise: GLYPHS) cut into whatever is painted there: the
// stroke goes down to the cut, the pixel under a stroke a step up (the lower lip looks at the moon). o.glow 0: a spent
// ward (a plain dark cut); 1: faint (the core lifted to glassV 2); 2: live (strokes glassV 2, core 3): never more than
// a step or two over the cut, never a halo. o.worn: the fraction of the strokes worn away, in runs
function cut(img, x, y, g, o = {}) {
  const G = GLYPHS[g % GLYPHS.length], glow = o.glow ?? 1, seed = o.seed ?? g * 7 + x, H = G.length, W = G[0].length;
  const on = (i, j) => { if (i < 0 || j < 0 || i >= W || j >= H) return null; const ch = G[j][i]; if (ch === '.') return null; if (o.worn && hash(Math.floor((i + j * 3 + seed) / 2), seed, 31) < o.worn) return null; return ch; };
  const set = [];
  for (let j = 0; j <= H; j++) for (let i = 0; i < W; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y)) continue; const ch = on(i, j), c = img.get(X, Y);
    if (ch) set.push([X, Y, glow === 0 ? dn(c, 2) : ch === '@' ? GV[glow >= 2 ? 3 : 2] : glow >= 2 ? GV[2] : GV[1]]);
    else if (on(i, j - 1)) set.push([X, Y, up(c, 1)]); }
  for (const [X, Y, c] of set) img.px(X, Y, c);
}
// a brass ward-nail driven into stone: a 2 x 2 domed head lit on its upper right; dull: tarnished a step or two
const nail = (img, x, y, dull = 0) => { img.px(x + 1, y, BZ[5 - dull]); img.px(x, y, BZ[4 - dull]); img.px(x + 1, y + 1, BZ[3 - dull]); img.px(x, y + 1, BZ[2 - dull]); };
// a constellation of ward-nails: the nails at pts, the lines between them (pairs of indices) incised a step dark, a
// stroke's last pixel before a nail left uncut so every nail stands clear
function stars(img, pts, lines, o = {}) {
  for (const [a, b] of lines) { const [x0, y0] = pts[a], [x1, y1] = pts[b], n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
    for (let k = 2; k <= n - 2; k++) { const X = Math.round(lerp(x0, x1, k / n)) + 1, Y = Math.round(lerp(y0, y1, k / n)) + 1; if (img.a(X, Y)) img.px(X, Y, dn(img.get(X, Y), 1)); } }
  pts.forEach(([x, y], k) => nail(img, x, y, (o.dull ?? 1) - (k === (o.bright ?? -1) ? 1 : 0)));
}

// ---------------------------------------------------------------- the Duke's chain and his lock
// links(img, pts, R, o): a chain of real links along the polyline pts: face-on rings and edge-on bars in turn, `pitch`
// px apart, each lit on the side toward the moon. Returns its mask
function links(img, pts, R = CH, o = {}) {
  const list = along(pts, o.pitch ?? 4.5, o.off ?? 0), M = new Img(img.w, img.h);
  list.forEach((c, k) => { const a = list[Math.max(0, k - 1)], b = list[Math.min(list.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, nx = -uy, ny = ux;
    const face = (k + (o.phase ?? 0)) % 2 === 0, A = face ? 3.1 : 3.3, B = face ? 2.2 : 1.05, nl = nx * LX + ny * LY;
    for (let y = Math.floor(c[1] - 4); y <= Math.ceil(c[1] + 4); y++) for (let x = Math.floor(c[0] - 4); x <= Math.ceil(c[0] + 4); x++) {
      const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], s = dx * ux + dy * uy, t = dx * nx + dy * ny; if ((s / A) ** 2 + (t / B) ** 2 > 1) continue;
      const lit = (t / B) * Math.sign(nl || 1);
      if (face && (s / 1.7) ** 2 + (t / 0.95) ** 2 < 1) { img.px(x, y, R[0]); M.px(x, y, ON); continue; }
      img.px(x, y, R[face ? (lit > 0.35 ? 3 : lit < -0.35 ? 1 : 2) : (lit > 0.1 ? 3 : 2)]); M.px(x, y, ON);
      if (face && lit > 0.35 && s > 0.6 && s < 1.8) img.px(x, y, R[4]);                         // the glint on a link's lit shoulder
    } });
  return M;
}
// a padlock hung with its shackle's feet at (x, y): a hoop of black iron, a body of the Duke's ochre-painted iron, its
// keyhole, a rivet each side
function padlock(img, x, y) {
  for (let a = 0; a <= 32; a++) { const th = Math.PI * a / 32, px = x + 0.5 + Math.cos(th) * 3.6, py = y - 1 - Math.sin(th) * 4.2; for (const [ox, oy] of [[0, 0], [0.7, 0.4]]) img.px(Math.floor(px + ox), Math.floor(py + oy), IR[Math.cos(th) > 0.2 ? 4 : 2]); }
  for (let j = 0; j < 2; j++) { img.px(x - 4, y - 1 + j, IR[2]); img.px(x + 4, y - 1 + j, IR[4]); }
  const m = sculpt(img, [[x - 5, y], [x + 6, y], [x + 7, y + 2], [x + 7, y + 9], [x + 5, y + 12], [x - 4, y + 12], [x - 6, y + 9], [x - 6, y + 2]], CH, { bevel: 2, base: 0.44, contrast: 0.55, dome: 0.15, spec: true, specAt: 0.85 });
  img.rect(x, y + 4, 2, 3, OC[0]); img.px(x, y + 7, OC[0]); img.px(x + 2, y + 4, OC[3]);       // the keyhole, its lit lip
  img.px(x - 4, y + 2, IR[4]); img.px(x + 5, y + 2, IR[4]);
  return m;
}

// ---------------------------------------------------------------- rock and crystal
// crag(img, pts, R, b, o): a mass of fractured rock: the polygon cut into big flat facets (Voronoi cells `cs` px), each
// tilted its own way and toned by its tilt toward the moon, the arris where a lit facet meets a dark one a step up, the
// fissures between dark. Returns its mask
function crag(img, pts, R, b, o = {}) {
  const m = new Img(img.w, img.h); m.poly(pts, ON); const bb = m.bounds(); if (!bb) return m; const cs = o.cs ?? 15, seed = o.seed ?? 3;
  const fa = o.ang ?? -1.05, ca = Math.cos(fa), sa = Math.sin(fa), st = o.stretch ?? 0.5;            // the fracture runs along fa: facets are long that way
  const cellOf = (x0, y0) => { const x = (x0 * ca + y0 * sa) * st, y = -x0 * sa + y0 * ca, gx = Math.floor(x / cs), gy = Math.floor(y / cs); let d1 = 1e9, d2 = 1e9, id = 0;
    for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const X = gx + a, Y = gy + c, px = (X + 0.15 + hash(X, Y, seed) * 0.7) * cs, py = (Y + 0.15 + hash(X, Y, seed + 1) * 0.7) * cs, dd = Math.hypot(x - px, y - py);
      if (dd < d1) { d2 = d1; d1 = dd; id = X * 7919 + Y; } else if (dd < d2) d2 = dd; }
    return { id, edge: d2 - d1 }; };
  const tilt = (id) => { const h = hash(id, seed, 3); return h < 0.4 ? 0.6 : h < 0.75 ? 0.25 : h < 0.9 ? 0 : -0.4; };   // a plane looking up at the moon, one square to the eye, one turned away, one under
  for (let y = bb.y; y < bb.y + bb.h; y++) for (let x = bb.x; x < bb.x + bb.w; x++) {
    if (!m.a(x, y)) continue; const c = cellOf(x, y), v = tilt(c.id);
    let t = b + (v > 0.45 ? 2 : v > 0.12 ? 1 : v < -0.3 ? -1 : 0);
    if (c.edge < 1.2) t = b - 1 - (v < 0 ? 1 : 0);                                              // a fissure between facets
    else if (c.edge < 2.4 && v > 0.12) t += 1;                                                  // a lit arris
    if (!m.a(x, y - 1) || !m.a(x + 1, y)) t += 1;                                               // the crest toward the moon
    if (!m.a(x, y + 1) || !m.a(x - 1, y)) t -= 1;
    if (o.tone) t += o.tone(x, y) || 0;
    img.px(x, y, ix(R, t));
  }
  return m;
}
// a spray of prisms breaking out of one root: each [angle (radians, -PI/2 up), length, width, violet?]
function spray(img, x, y, list, o = {}) { for (const [a, L, w, v] of list) prism(img, x, y, a, L, w, v ? CRV : CRB, o.b ?? (v ? 3 : 2) - (w < 5 ? 1 : 0), { tip: Math.max(3, Math.round(w * 1.1)), veil: true, seed: Math.round(L * 7 + w) }); }

// ---------------------------------------------------------------- a ward-tower in little: the slate cone
// cone(img, cx, yA, yB, hb): a cone of lozenge slate from its apex yA to its base yB (half-width hb): the slates hung in
// courses round the cone (fewer to a course toward the apex), each a lozenge lit on its upper east edges and dark on its
// lower west ones, the whole cone banded round from the moon's side (east) into shade (west)
function cone(img, cx, yA, yB, hb, o = {}) {
  const H = yB - yA, sl = o.slate ?? 7, per = o.per ?? 6;
  for (let y = yA; y < yB; y++) { const k = (y + 0.5 - yA) / H, rho = hb * k; for (let x = Math.floor(cx - rho); x <= Math.ceil(cx + rho); x++) {
    const dx = x + 0.5 - cx; if (Math.abs(dx) > rho) continue; const sn = clamp(dx / Math.max(0.6, rho), -1, 1), phi = Math.asin(sn);
    const v = sn * 0.62 + Math.cos(phi) * 0.45 + 0.2;                                           // the cone's turn toward the moon
    let t = 2 + (v > 0.72 ? 2 : v > 0.38 ? 1 : v < -0.05 ? -1 : 0);
    const row = Math.floor((y - yA) / sl), a = (phi / Math.PI) * per + ((row & 1) ? 0.5 : 0), fa = a - Math.floor(a), fb = (y - yA) / sl - row;
    const l = Math.abs(fa - 0.5) * 2 + Math.abs(fb - 0.5) * 2;                                  // a lozenge: |u| + |v| < 1 inside it
    if (l > 0.9) t -= 1; else if (fb < 0.55 && fa > 0.45 && l > 0.5) t += 1;                    // its rim in shadow, its upper east edge lit
    if (Math.abs(dx) > rho - 1) t -= sn > 0 ? 0 : 1;
    img.px(x, y, ix(SLT, t)); } }
}

// ---------------------------------------------------------------- the moulded alfiz: a rectangular frame round an arch
// frame(img, x0, y0, x1, y1, w, b): a band w px wide round the rect's top and sides (mitred at the corners): an outer
// fillet, a hollow, a roll, a hollow, an inner fillet, each lit by which way that side of the frame looks
function frame(img, x0, y0, x1, y1, w, b, o = {}) {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const dt = y - y0, dl = x - x0, dr = x1 - 1 - x; let dd, nx, ny;
    if (dt < w && dt <= dl && dt <= dr) { dd = dt; nx = 0; ny = -1; } else if (dl < w && dl <= dr) { dd = dl; nx = -1; ny = 0; } else if (dr < w) { dd = dr; nx = 1; ny = 0; } else continue;
    if (o.skip && o.skip(x, y)) continue;
    const L = nx * LX + ny * LY, q = dd / w; let t;
    if (q < 0.2) t = b + (L > 0.1 ? 1 : 0);
    else if (q < 0.3) t = b - 2;
    else if (q < 0.7) { const s = (q - 0.3) / 0.4, f = (s < 0.5 ? 1 : -1) * L; t = b + 1 + (f > 0.3 ? 1 : f < -0.3 ? -2 : 0); }
    else if (q < 0.8) t = b - 2;
    else t = b + (-L > 0.1 ? 1 : -1);
    img.px(x, y, ix(MB, t));
  }
}

// ---------------------------------------------------------------- a smooth profile through given points (monotone cubic)
function monotone(pts) {
  const n = pts.length, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) { if (!d[i]) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b; if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; } }
  return (x) => { x = clamp(x, xs[0], xs[n - 1]); let i = 0; while (i < n - 2 && x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1]; };
}

// ---------------------------------------------------------------- the last passes of a cell
// no orphan pixels; then the detail that is meant to be one pixel (nails, glyph cores, glints) is laid; then the line of
// ink round the whole piece (not along its foot where it meets the floor)
function done(img, name, detail, o = {}) {
  despeckle(img, { keep: o.keep });
  if (detail) detail(img);
  const a = audit(img);
  img.outline(INKS, { only: (x, y) => y < img.h - 1 || o.foot });
  if (a.off || a.soft) console.log(`  ${name}: ${a.off} px off the ramps ${a.offs.join(' ')}, ${a.soft} soft`);
  return a;
}

// ================================================================ the shrine: the great ward-bell, chained silent
// the bell's profile: its half-width at t = 0 (the crown) .. 1 (the lip), as a fraction of the lip's
const bellAt = monotone([[0, 0.4], [0.04, 0.5], [0.1, 0.555], [0.2, 0.575], [0.34, 0.59], [0.48, 0.625], [0.6, 0.68], [0.71, 0.755], [0.8, 0.835], [0.88, 0.915], [0.95, 0.975], [1, 1]]);
// bell(img, cx, y0, y1, W): a bronze bell turned from its profile, hung above the eye (so its rings and its lip are seen a
// little from below: the front of each ring rides higher than its ends, and under the front of the lip the dark of the
// mouth shows). Every pixel is lit as the surface of revolution it is, as polished metal: a broad light where it looks at
// the moon, the moon's own glint on the shoulder and the sound bow where they turn up to it, a dark reflection down the
// front, the west side in shade with light thrown back along its rim. Raised beads ring it at `beads`. Returns
// { mask, at(t, phi) -> [x, y] on the surface, rho(y), H, e }
function bell(img, cx, y0, y1, W, beads = []) {
  const H = y1 - y0, e = 0.08, rho = (yb) => W * bellAt((yb - y0) / H), M = new Img(img.w, img.h);
  const L = [0.48, -0.62, 0.62];
  const solve = (x, y) => { let yb = y; for (let it = 0; it < 4; it++) { const r = rho(clamp(yb, y0, y1)), s = (x + 0.5 - cx) / r; if (Math.abs(s) > 1) return null; yb = y + 0.5 + e * r * Math.sqrt(1 - s * s); } return yb; };
  for (let y = y0 - 3; y <= y1 + Math.ceil(W * e) + 1; y++) for (let x = Math.floor(cx - W - 1); x <= Math.ceil(cx + W + 1); x++) {
    const dx = x + 0.5 - cx, sl = dx / W;
    if (Math.abs(sl) <= 1 && y + 0.5 > y1 - e * W * Math.sqrt(1 - sl * sl)) {                   // the mouth, between the front of the lip and its back
      if (y + 0.5 <= y1 + e * W * Math.sqrt(1 - sl * sl)) { img.px(x, y, Math.abs(sl) > 0.8 ? BZ[1] : BZ[0]); M.px(x, y, ON); } continue; }
    const yb = solve(x, y); if (yb === null || yb < y0 || yb > y1) continue;
    const r = rho(yb), s = clamp(dx / r, -1, 1), c = Math.sqrt(1 - s * s), dr = (rho(Math.min(y1, yb + 0.5)) - rho(Math.max(y0, yb - 0.5))) / (Math.min(y1, yb + 0.5) - Math.max(y0, yb - 0.5));
    const nl = Math.hypot(1, dr), nx = s / nl, ny = -dr / nl, nz = c / nl;
    const diff = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]), rz = 2 * nz;                   // the view's reflection off the surface: 2(n.v)n - v
    const spec = Math.max(0, rz * nx * L[0] + rz * ny * L[1] + (rz * nz - 1) * L[2]) ** 10, deg = Math.asin(s) * 180 / Math.PI;
    let v = 0.07 + 0.5 * diff + 0.62 * spec; if (deg > -20 && deg < -2 && dr < 0.3) v -= 0.1;  // the dark of the niche seen in it, down the front
    let t = v > 0.9 ? 5 : v > 0.62 ? 4 : v > 0.41 ? 3 : v > 0.2 ? 2 : 1;
    if (s < -0.9) t = Math.max(t, 2);                                                          // light thrown back along the west rim
    for (const tb of beads) { const yr = y0 + tb * H; if (yb >= yr - 1 && yb < yr) t = Math.min(5, t + 1); else if (yb >= yr && yb < yr + 1) t = Math.max(0, t - 1); }
    img.px(x, y, BZ[t]); M.px(x, y, ON);
  }
  const at = (t, phi) => { const yb = y0 + t * H, r = rho(yb); return [cx + r * Math.sin(phi), yb - e * r * Math.cos(phi)]; };
  return { mask: M, at, rho, H, e };
}

function shrine(img) {
  const cx = 160, base = 266, AX = 138, AIN = 127, sole = 274;                               // sole: the middle step, that the alfiz stands on
  // ---------------------------------------------------------------- 1-2. silhouette and structure: the wall of the alfiz
  ablaq(img, cx - AX, 37, AX * 2, sole - 37, { seed: 7, b: 2, d: 2, damp: 0.25 });
  // the crest: stepped merlons on a cornice, the notched ward-ring of the Rise's towers laid straight
  for (const m of [-120, -80, -40, 0, 40, 80, 120]) { const x = cx + m;
    for (const [hw, y0, y1] of [[11, 25, 31], [7, 20, 25], [3, 15, 20]]) for (let y = y0; y < y1; y++) for (let i = -hw; i < hw; i++) {
      let t = 2 + (y === y0 ? 2 : 0) + (i >= hw - 2 && y > y0 ? 1 : i === -hw ? -1 : 0); if (y === y1 - 1 && hw === 11) t -= 1; img.px(x + i, y, ix(MB, t)); }
    for (const [i, j, c] of [[-1, 0, BZ[3]], [0, 0, BZ[5]], [-1, 1, BZ[2]], [0, 1, BZ[4]], [-2, 1, BZ[2]], [1, 1, BZ[3]]]) img.px(x + i, 13 + j, c); }   // a brass knop on each
  moulding(img, cx, 31, [[141, 2, 'f'], [140, 2, 'r'], [138, 2, 'h']], MB, 2);
  // the frieze: a twisted guilloche, brass nails in its eyes, broken by three sunk panels (their glyphs are cut last)
  for (let y = 37; y < 50; y++) for (let x = cx - AX; x < cx + AX; x++) img.px(x, y, ix(MB, y === 37 ? 1 : y === 49 ? 3 : 2));
  const FRZ = [cx - 99, cx - 11, cx + 77], eyes = [];
  for (let k = 0; k <= FRZ.length; k++) { const a = k === 0 ? cx - AX + 4 : FRZ[k - 1] + 26, b = k === FRZ.length ? cx + AX - 4 : FRZ[k] - 4; eyes.push(...guilloche(img, a, b, 43.5, { P: 16, a: 3.2, hw: 1.3, b: 2 })); }
  for (const x of FRZ) for (let j = 0; j < 11; j++) for (let i = 0; i < 22; i++) img.px(x + i, 38 + j, ix(MB, j === 0 || i === 0 ? 0 : j === 10 || i === 21 ? 3 : 1));
  // ---------------------------------------------------------------- the arch, its niche, the spandrels' strapwork
  const A = { cx, cy: 160, r: 86, drop: 36, depth: 15, n: 17, bead: 2 };
  const open = (x, y) => hsIn(x, y, A.cx, A.cy, A.r, A.drop), outer = (x, y) => hsIn(x, y, A.cx, A.cy, A.r + A.depth + A.bead, A.drop);
  const Wv = knots(30, 3.4, 7.5, cx, 56, false);
  for (let y = 57; y < A.cy + A.drop; y++) for (let x = cx - AIN; x < cx + AIN; x++) { if (outer(x, y) > 0) continue;
    const q = Wv(x, y), sh = !q && Wv(Math.round(x + 1.6 * LX), Math.round(y + 1.6 * LY));
    img.px(x, y, ix(MB, q ? 2 + bandTone(q) : sh ? 0 : 1)); }
  nicheBack(img, open, cx - 90, 70, 180, base - 70, { seed: 43 });
  const ring = horseshoe(img, { ...A, b: 2, d: 2, seed: 9, foot: base });
  frame(img, cx - AX, 50, cx + AX, sole, 11, 2);
  // ---------------------------------------------------------------- 3. secondary forms: colonnettes under the imposts
  for (const s of [-1, 1]) { const x = cx + s * 87;
    for (let y = ring.yI, k = 0; y < base - 10; k++) { const h = k % 2 ? 6 : 12, R = k % 2 ? DK : MB; for (let j = 0; j < h && y + j < base - 10; j++) for (let i = -5; i < 5; i++) { const q = (i + 0.5) / 5; img.px(x + i, y + j, ix(R, (q > 0.72 ? 2 : q > 0.25 ? 4 : q > -0.2 ? 3 : q > -0.6 ? 2 : 1) - (j === h - 1 ? 1 : 0) + (j === 0 ? 1 : 0) - (k % 2 ? 1 : 0))); } y += h; }
    moulding(img, x, ring.yI - 9, [[10, 2, 'f'], [9, 1, 'h'], [10, 3, 'r'], [7, 3, 'c']], MB, 2);
    moulding(img, x, base - 10, [[6, 2, 'r'], [7, 2, 'c'], [8, 2, 'r'], [9, 4, 'f']], MB, 2);
    shade(img, (X, Y) => X < x - 5 && X >= x - 8, 1, [0, ring.yI, 320, base]); }               // each throws its shadow west on the jamb
  // ---------------------------------------------------------------- the bell, its headstock, the Duke's chain
  const by0 = 118, by1 = 204, BW = 48;
  // the headstock: an oak beam pocketed in the arch, its grain in long runs, a check or two
  for (let y = 104; y < 114; y++) for (let x = cx - 72; x < cx + 72; x++) { if (open(x, y) <= 0) continue; const j = y - 104;
    let t = 3 + (j === 0 ? 2 : j === 1 ? 1 : j >= 8 ? -1 : 0); if (j > 1 && j < 8 && hash(Math.floor((x + j * 13) / 11), j, 5) < 0.32) t -= 1; if (j === 4 && hash(Math.floor(x / 23), 3, 9) < 0.3) t = 1; img.px(x, y, ix(OAK, t)); }
  shade(img, (x, y) => y >= 114 && y < 119 && open(x, y) > 0, 1, [cx - 90, 114, cx + 90, 120]);
  const B = bell(img, cx, by0, by1, BW, [0.2, 0.34, 0.8, 0.93]);
  shade(img, (x, y) => !B.mask.a(x, y) && B.mask.a(x + 9, y - 12) && open(x, y) > 0, 1, [cx - 90, 110, cx + 90, base]);   // the bell's shadow thrown on the niche
  // the crown cast on the bell, three canons, and the iron straps that bolt them up under the beam
  for (let y = 113; y < 119; y++) for (let x = cx - 10; x < cx + 10; x++) { const i = x - cx, j = y - 113; if (j < 4 && ((i + 10) % 7) > 4) continue; const q = (i + 0.5) / 10; img.px(x, y, BZ[(q > 0.55 ? 4 : q > 0 ? 3 : q > -0.6 ? 2 : 1) + (j === 0 ? 1 : 0)]); }
  for (const s of [-1, 1]) { const x = cx + s * 7; for (let y = 104; y < 117; y++) for (let i = 0; i < 3; i++) img.px(x + i - 1, y, IR[y === 104 ? (i === 2 ? 5 : 4) : i === 2 ? 4 : i === 1 ? 3 : 1]); for (const by of [107, 111]) { img.px(x, by, IR[5]); img.px(x - 1, by, IR[2]); } }
  // the Duke's chain: two lengths crossed over the bell's front and drawn down to rings in the dais, locked where they cross
  const helix = (s) => { const pts = []; for (let a = -96; a <= 96; a += 3) { const ph = (s * a * Math.PI) / 180, t = lerp(0.15, 0.86, (a + 96) / 192), [x, y] = B.at(t, ph); if (Math.cos(ph) > -0.1) pts.push([x + Math.sin(ph) * 1.5, y]); } return pts; };
  const chainA = helix(1), chainB = helix(-1), legA = [chainA[chainA.length - 1], [cx + 58, 262]], legB = [chainB[chainB.length - 1], [cx - 58, 262]];
  const legs = new Img(320, 288); links(legs, legA, CH); links(legs, legB, CH);
  shade(img, (x, y) => open(x, y) > 0 && !legs.a(x, y) && legs.a(x + 2, y - 3) && !B.mask.a(x, y), 1, [cx - 90, 180, cx + 90, base]);
  const mA = links(img, chainA, CH, { phase: 0 }), mB = links(img, chainB, CH, { phase: 1 });
  shade(img, (x, y) => B.mask.a(x, y) && !mA.a(x, y) && !mB.a(x, y) && (mA.a(x + 1, y - 1) || mB.a(x + 1, y - 1)), 1, [cx - 60, by0, cx + 60, by1 + 6]);
  links(img, legA, CH, { phase: 1 }); links(img, legB, CH, { phase: 0 });
  // the clapper's ball in the mouth
  for (let y = by1 - 3; y < by1 + 6; y++) for (let x = cx - 5; x <= cx + 5; x++) { const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - by1 - 1) * 1.1); if (d < 5) img.px(x, y, IR[d < 2.5 && x > cx ? 3 : x > cx + 1 ? 2 : 1]); }
  // age on the bronze: verdigris where the wet stands in the hollows and under the beads, in runs
  for (const tb of [0.2, 0.34, 0.8]) for (let x = cx - BW + 3, k = 0; x < cx + 12; k++) { const h = hash(k, Math.round(tb * 100), 23); x += 3 + Math.floor(h * 7); if (h > 0.6) continue;
    const r = B.rho(by0 + tb * B.H); if (Math.abs(x + 1 - cx) > r - 2) continue; const [, yb] = B.at(tb, Math.asin(clamp((x + 1 - cx) / r, -1, 1))), L = 4 + Math.floor(hash(k, Math.round(tb * 100), 24) * 10), w = h < 0.25 ? 2 : 1;
    for (let j = 1; j < L; j++) for (let i = 0; i < (j > L - 3 ? 1 : w); i++) { const X = x + i, Y = Math.round(yb) + j, c = img.get(X, Y); if (!B.mask.a(X, Y)) continue; if (c === BZ[1] || c === BZ[2]) img.px(X, Y, c === BZ[1] ? VG[0] : VG[1]); else if (c === BZ[3]) img.px(X, Y, VG[1]); } }
  // ---------------------------------------------------------------- the dais and the ring-bolts
  steps(img, cx, 288, [[150, 7], [140, 7], [118, 8]], MB, 2, { seed: 21, dull: true });
  for (const s of [-1, 1]) { const x = cx + s * 58; img.rect(x - 4, 264, 9, 2, IR[2]); img.rect(x - 4, 264, 9, 1, IR[3]);
    for (let a = 0; a < 20; a++) { const th = a / 20 * Math.PI * 2, px = Math.round(x + Math.cos(th) * 2.6), py = Math.round(260.5 + Math.sin(th) * 3); img.px(px, py, IR[Math.cos(th) > 0.3 || Math.sin(th) < -0.5 ? 4 : 2]); } }
  // ---------------------------------------------------------------- the crystal outcrop breaking out through the alfiz's foot
  crag(img, [[0, 288], [0, 250], [7, 239], [16, 237], [24, 228], [36, 231], [44, 243], [53, 252], [58, 268], [56, 288]], RK, 3, { seed: 5, cs: 16 });
  spray(img, 21, 245, [[-2.25, 36, 8, 1], [-1.85, 50, 10, 0], [-1.42, 33, 7, 1], [-2.7, 21, 5, 0], [-1.12, 19, 5, 1]]);
  spray(img, 45, 258, [[-1.6, 19, 6, 0], [-1.25, 14, 5, 1], [-0.92, 10, 4, 0]]);
  crag(img, [[289, 288], [292, 277], [299, 270], [309, 272], [316, 281], [318, 288]], RK, 3, { seed: 8, cs: 12 });
  spray(img, 304, 278, [[-1.35, 21, 6, 1], [-1.0, 13, 5, 0], [-1.75, 12, 4, 1]]);
  crack(img, [44, 236], 125, 30, MB, null, { seed: 3, dark: 0, light: 4 }); crack(img, [57, 276], 95, 26, MB, null, { seed: 7, dark: 0, light: 4 });
  // ---------------------------------------------------------------- 6. age: damp run from the cornice, a crack in the east spandrel
  stain(img, [[cx - 100, 50, 26, 3], [cx + 60, 50, 18, 2], [cx - 30, 57, 14, 2], [cx + 112, 64, 40, 3]], { seed: 9 });
  crack(img, [cx + 116, 70], 205, 40, MB, null, { seed: 11, dark: 0, light: 4 });
  // ---------------------------------------------------------------- 7-8. detail after the clean-up: glyphs, nails, the lock
  done(img, 'magesrise shrine', (im) => {
    FRZ.forEach((x, k) => [[4, 0.3], [7, 0], [6, 0.25]].slice(k, k + 1).forEach(([g, w]) => { cut(im, x + 4, 40, g, { glow: k === 1 ? 2 : 1, worn: w }); cut(im, x + 13, 40, [3, 5, 2][k], { glow: 1, worn: 0.3 }); }));
    eyes.forEach(([x, y], k) => { if (k % 2 === 0) nail(im, x - 1, Math.round(y) - 1, k % 4 ? 1 : 0); });
    cut(im, cx - 2, ring.top + 3, 7, { glow: 2 });                                              // the keystone's ward
    for (const [ph, g] of [[-0.42, 5], [0, 7], [0.42, 4]]) { const [x, y] = B.at(0.27, ph); cut(im, Math.round(x) - 2, Math.round(y) - 3, g, { glow: 1, worn: 0.18 }); }
    const [lx, ly] = B.at(0.5, 0); padlock(im, Math.round(lx), Math.round(ly) + 3);             // the lock where the two lengths cross
  });
}

// ================================================================ bay A: the ward-window
function windowBay(img) {
  const cx = 80, floor = 256, sill = 210;
  const A = { cx, cy: 92, r: 44, drop: 18, depth: 12, n: 13, bead: 2 };
  const open = (x, y) => hsIn(x, y, A.cx, A.cy, A.r, A.drop);
  // an ajimez: two horseshoe lights on a colonnette under the great arch, a moulded oculus in the tympanum between them
  const lights = [cx - 20, cx + 20].map((lx) => ({ cx: lx, cy: 113, r: 14, drop: 6, depth: 4, n: 9, bead: 1 }));
  // the tympanum: dressed marble in the head of the arch
  ablaq(img, cx - 46, 40, 92, 100, { b: 2, d: 2, seed: 19, in: (x, y) => open(x, y) > 0, damp: 0.2, chips: 0.1 });
  // the glass of each light: cold, the moon brightest on its upper east panes; before it a column of ring-knots down the
  // light's axis, the diagonal bands crossing through them (the spandrels' strapwork), violet ward-glass in each ring
  for (const L of lights) { const P = 24, rr = 6.5, y0 = L.cy + 4, C = knots(P, 3.2, rr, L.cx, y0, false);
    for (let y = L.cy - L.r; y < sill; y++) for (let x = L.cx - 15; x < L.cx + 15; x++) { const d = hsIn(x, y, L.cx, L.cy, L.r, L.drop); if (d <= 0) continue;
      const q = C(x, y);
      if (q && !q.gap) { img.px(x, y, ix(MB, 2 + bandTone(q))); continue; }
      if (q) { img.px(x, y, MB[0]); continue; }
      const sh = C(Math.round(x + 1.5 * LX), Math.round(y + 1.5 * LY)) || d < 2.2;
      const X = x + 0.5 - L.cx, Y = y + 0.5 - y0, eye = Math.hypot(X, Y - Math.round(Y / P) * P) < rr;   // the ring on the light's axis holds a ward-eye
      const moon = clamp(0.5 + (x + 0.5 - cx) / 90 - (y - 100) / 200), pane = hash(Math.floor((x + y) / 9), Math.floor((x - y + 4096) / 9), 7);
      let v = 0.12 + moon * 0.42 + (pane - 0.5) * 0.12 - (sh ? 0.18 : 0); if (y > sill - 24) v -= 0.08;
      img.px(x, y, eye ? GV[clamp(Math.round(1 + moon * 1.5 - (sh ? 1 : 0)), 0, 3)] : tone(GL, v)); } }
  for (const L of lights) horseshoe(img, { ...L, b: 2, d: 2, seed: 31 + L.cx, foot: sill });
  // the colonnette between the lights, its capital under their springing
  for (let y = 119; y < sill; y++) for (let i = -3; i < 3; i++) { const q = (i + 0.5) / 3; img.px(cx + i, y, ix(MB, q > 0.6 ? 3 : q > 0 ? 4 : q > -0.6 ? 3 : 2)); }
  moulding(img, cx, 114, [[6, 1, 'f'], [5, 2, 'r'], [3, 2, 'c']], MB, 2);
  moulding(img, cx, sill - 5, [[4, 2, 'r'], [5, 3, 'f']], MB, 2);
  // the oculus: a moulded ring of stone, ward-glass in it, its lead a cross with an eye at the heart
  const oy = 74;
  for (let y = oy - 15; y <= oy + 15; y++) for (let x = cx - 15; x <= cx + 15; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - oy, d = Math.hypot(dx, dy); if (d > 13.5) continue;
    if (d > 9.5) { const Lo = (dx * LX + dy * LY) / d, q = (d - 9.5) / 4; img.px(x, y, ix(MB, 2 + (q > 0.7 ? (Lo > 0.2 ? 2 : Lo > -0.3 ? 1 : -1) : q < 0.3 ? (-Lo > 0.2 ? 1 : -1) : 0))); continue; }
    const lead = Math.abs(dx) < 0.9 || Math.abs(dy) < 0.9 || Math.abs(d - 3.5) < 0.8;
    img.px(x, y, lead ? DP[1] : d < 3 ? GV[3] : (dx > 0) !== (dy > 0) ? GV[dx > 0 ? 2 : 1] : tone(GL, dx > 0 ? 0.42 : 0.22)); }
  // the frame: the great arch's voussoirs, the jambs down to the sill
  horseshoe(img, { ...A, b: 2, d: 2, seed: 13, foot: sill });
  for (const s of [-1, 1]) moulding(img, cx + s * 49, A.cy + A.drop - 4, [[8, 2, 'f'], [7, 2, 'r']], MB, 2);   // the impost blocks
  // the sill, its weathered slope, the apron under it and the footing under the floor
  moulding(img, cx, sill, [[62, 2, 'f'], [60, 3, 'r'], [57, 2, 'h'], [56, 6, 'f']], MB, 1);
  ablaq(img, cx - 54, sill + 13, 108, 288 - sill - 13, { seed: 17, first: 'dark', damp: 0.4 });
  moulding(img, cx, floor - 9, [[58, 2, 'r'], [59, 7, 'f']], MB, 2);
  stain(img, [[cx - 40, sill + 8, 22, 3], [cx + 30, sill + 8, 16, 2], [cx - 54, 120, 30, 2], [cx + 24, 52, 18, 2]], { seed: 2 });
  done(img, 'magesrise bayA', (im) => {
    for (const [k, g] of [[-1.5, 3], [-0.5, 6], [0.5, 2], [1.5, 7]]) cut(im, Math.round(cx + k * 22) - 2, sill + 6, g, { glow: 1, worn: 0.33 });
    cut(im, cx - 2, 33, 4, { glow: 1, worn: 0.2 });
    for (const [x, y, d] of [[cx - 30, 70, 1], [cx - 24, 58, 0], [cx + 23, 60, 1], [cx + 29, 72, 1]]) nail(im, x, y, d);
  });
}

// ================================================================ bay B: the ward-obelisk in a blind arch
// a cold lamp hung at (x, y) (its cap's top): a brass cap and finial, an iron cage of four bars, ice-blue glass lit from
// within (brightest at its heart, never a halo)
function lamp(img, x, y) {
  moulding(img, x, y, [[1, 2, 'f'], [3, 1, 'r'], [5, 2, 'r'], [6, 1, 'f']], BZ, 2);
  for (let j = 0; j < 16; j++) for (let i = -6; i <= 5; i++) { const X = x + i, Y = y + 6 + j, bar = i === -6 || i === 5 || i === -2 || i === 1, rim = j === 0 || j === 15;
    let c; if (rim) c = IR[i > 0 ? 3 : 2]; else if (bar) c = IR[i === 5 ? 3 : i === 1 ? 2 : 1]; else { const core = j > 4 && j < 11 && i > -2 && i < 1; c = IC[core ? 5 : j < 3 || j > 12 ? 3 : i > 1 ? 4 : 3]; } img.px(X, Y, c); }
  moulding(img, x, y + 22, [[5, 1, 'f'], [3, 2, 'r'], [1, 3, 'f']], BZ, 2);
}
function stoneBay(img) {
  const cx = 80, floor = 256;
  const A = { cx, cy: 100, r: 50, drop: 20, depth: 12, n: 15, bead: 2 };
  const open = (x, y) => hsIn(x, y, A.cx, A.cy, A.r, A.drop);
  nicheBack(img, open, cx - 52, 48, 104, 288 - 48, { seed: 51 });
  const ring = horseshoe(img, { ...A, b: 2, d: 2, seed: 17, foot: 288 });
  // the obelisk: a tapering shaft of pale ward-stone, its east face catching the moon, a pyramidion capped in brass, two
  // brass bands, on a stepped plinth; its shadow thrown down and west on the niche
  const pb = floor - 14, top = 116, ob = new Img(160, 288), hwAt = (y) => lerp(9, 13, (y - top) / (pb - top));
  for (let y = top - 18; y < pb; y++) { const hw = y < top ? 9 * (y - (top - 18)) / 18 : hwAt(y); for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) ob.px(x, y, ON); }
  shade(img, (x, y) => !ob.a(x, y) && ob.a(x + 7, y - 9), 1, [cx - 40, top - 20, cx + 30, floor]);
  for (let y = top - 18; y < pb; y++) { const hw = y < top ? 9 * (y - (top - 18)) / 18 : hwAt(y), x0 = Math.floor(cx - hw), x1 = Math.ceil(cx + hw);
    for (let x = x0; x < x1; x++) { if (!ob.a(x, y)) continue; let t;
      if (y < top) t = x + 0.5 >= cx ? 5 : 3;                                                   // the pyramidion: its east facet looks at the moon
      else { const e = x1 - x; t = e <= 4 ? 4 : x === x0 ? 1 : 3; if (y === top) t += 1; t -= fbm(x / 5, y / 17, 8, 2) < 0.36 ? 1 : 0; }
      if (y < top - 11) t = x + 0.5 >= cx ? 5 : 3;
      img.px(x, y, y < top - 11 ? BZ[t] : ix(MB, t)); }
    if (y >= top) img.px(Math.ceil(cx + hw) - 5, y, ix(MB, 2)); }                              // the arris between the face and the east return
  for (const yb of [top + 8, pb - 26]) for (let x = cx - 14; x < cx + 14; x++) if (ob.a(x, yb)) { const e = (x - cx) / hwAt(yb); img.px(x, yb, BZ[e > 0.55 ? 5 : e > 0 ? 4 : 2]); img.px(x, yb + 1, BZ[e > 0.55 ? 3 : 2]); }
  steps(img, cx, floor, [[22, 7], [17, 7]], MB, 2, { seed: 4, dull: true });
  // a cold lamp hung on a chain from the keystone
  const ly = 64;
  for (let y = ring.top + 14, k = 0; y < ly; y += 3, k++) { if (k % 2) { img.px(cx, y, IR[4]); img.px(cx, y + 1, IR[3]); img.px(cx, y + 2, IR[2]); } else { img.px(cx - 1, y, IR[3]); img.px(cx, y, IR[5]); img.px(cx + 1, y, IR[4]); img.px(cx - 1, y + 1, IR[2]); img.px(cx + 1, y + 1, IR[3]); img.px(cx, y + 1, IR[1]); } }
  lamp(img, cx, ly);
  // crystal breaking out of the floor joint at the obelisk's foot, in a rock that has heaved the paving
  crag(img, [[cx - 44, floor + 2], [cx - 42, floor - 8], [cx - 35, floor - 15], [cx - 27, floor - 13], [cx - 23, floor - 4], [cx - 22, floor + 2]], RK, 3, { seed: 13, cs: 9 });
  spray(img, cx - 34, floor - 9, [[-2.1, 23, 6, 1], [-1.62, 29, 7, 0], [-2.6, 14, 4, 1], [-1.2, 12, 4, 1]]);
  crag(img, [[cx + 25, floor + 2], [cx + 27, floor - 6], [cx + 33, floor - 8], [cx + 38, floor - 3], [cx + 39, floor + 2]], RK, 3, { seed: 15, cs: 7 });
  spray(img, cx + 32, floor - 5, [[-1.25, 14, 5, 1], [-0.9, 9, 4, 0]]);
  stain(img, [[cx + 40, 60, 34, 3], [cx - 44, 80, 22, 2]], { seed: 6 });
  done(img, 'magesrise bayB', (im) => {
    [4, 7, 6, 2, 5].forEach((g, k) => cut(im, cx - 4, top + 14 + k * 19, g, { glow: k === 1 || k === 2 ? 2 : 1, worn: k === 4 ? 0.3 : 0.1 }));
    cut(im, cx - 2, ring.top + 3, 7, { glow: 1 });
    stars(im, [[cx - 38, 126], [cx - 31, 136], [cx - 36, 150], [cx - 28, 161], [cx - 37, 175]], [[0, 1], [1, 2], [2, 3], [2, 4]], { bright: 1 });
    stars(im, [[cx + 30, 118], [cx + 36, 131], [cx + 29, 147], [cx + 35, 160]], [[0, 1], [1, 2], [2, 3]]);
  });
}

// ================================================================ the pier: an ablaq column crowned with a ward-tower in little
function pier(img) {
  const cx = 32, base = 288;
  // the finial: a violet point in a brass knop
  spray(img, cx, 12, [[-Math.PI / 2, 11, 4, 1]], { b: 3 });
  for (let j = 0; j < 4; j++) for (let i = -2; i < 2; i++) img.px(cx + i, 11 + j, BZ[i >= 0 ? (j === 0 ? 5 : 4) : 2]);
  // the cone of lozenge slate
  cone(img, cx, 14, 64, 17);
  // the ward-ring: a notched parapet on a table of corbels, a brass band at its foot
  for (let y = 60; y < 76; y++) for (let x = cx - 22; x < cx + 22; x++) { const i = x - cx, j = y - 60, notch = j < 6 && ((i + 22) % 11) < 4; if (notch) continue;
    const q = (i + 0.5) / 22; let t = 2 + (q > 0.72 ? 0 : q > 0.25 ? 2 : q > -0.2 ? 1 : q > -0.6 ? 0 : -1); if (j === 0 || (j === 6 && ((i + 22) % 11) < 4)) t += 1; if (j === 15) t -= 1; img.px(x, y, ix(MB, t)); }
  for (let x = cx - 22; x < cx + 22; x++) { const q = (x - cx + 0.5) / 22; img.px(x, 72, BZ[q > 0.25 ? 4 : q > -0.4 ? 3 : 2]); img.px(x, 73, BZ[q > 0.25 ? 3 : 2]); }
  for (let k = -2; k <= 2; k++) { const x = cx + k * 8; for (let j = 0; j < 6; j++) for (let i = -2; i < 2; i++) img.px(x + i, 76 + j, ix(MB, 2 + (i >= 0 ? 1 : -1) - (j > 3 ? 1 : 0))); }
  // the capital: an abacus, a block cut back to the round, a band of strapwork
  moulding(img, cx, 82, [[19, 3, 'f'], [17, 2, 'h']], MB, 2);
  for (let y = 87; y < 104; y++) { const j = y - 87, hw = Math.round(j < 9 ? 17 : lerp(17, 13, (j - 9) / 8)); for (let x = cx - hw; x < cx + hw; x++) { const q = (x - cx + 0.5) / hw; img.px(x, y, ix(MB, (q > 0.72 ? 2 : q > 0.25 ? 4 : q > -0.2 ? 3 : q > -0.6 ? 2 : 1))); } }
  guilloche(img, cx - 16, cx + 16, 92.5, { P: 10, a: 2.4, hw: 1.2, b: 3 });
  moulding(img, cx, 104, [[14, 2, 'r'], [13, 2, 'h']], MB, 2);
  // the shaft: drums of the two stones in turn, the moon on its east flank
  for (let y = 108, k = 0; y < base - 26; k++) { const h = k % 2 ? 7 : 14, R = k % 2 ? DK : MB; for (let j = 0; j < h && y + j < base - 26; j++) for (let x = cx - 13; x < cx + 13; x++) { const q = (x - cx + 0.5) / 13;
      img.px(x, y + j, ix(R, (q > 0.75 ? 2 : q > 0.28 ? 4 : q > -0.18 ? 3 : q > -0.6 ? 2 : 1) - (j === h - 1 ? 2 : 0) + (j === 0 ? 1 : 0) - (k % 2 ? 1 : 0))); } y += h; }
  // the base: rolls on a plinth
  moulding(img, cx, base - 26, [[15, 2, 'h'], [18, 4, 'r'], [16, 2, 'h'], [20, 4, 'r'], [22, 14, 'f']], MB, 1);
  stain(img, [[cx - 8, 110, 40, 3], [cx + 6, 190, 30, 2]], { seed: 12 });
  done(img, 'magesrise pier', (im) => {
    cut(im, cx - 2, 156, 7, { glow: 2 }); cut(im, cx + 6, 157, 4, { glow: 1, worn: 0.3 });
    stars(im, [[cx - 7, 118], [cx + 3, 114], [cx + 9, 124]], [[0, 1], [1, 2]]);
    stars(im, [[cx - 2, 212], [cx + 7, 218], [cx - 9, 226]], [[0, 1], [0, 2]], { bright: 0 });
  });
}

// ================================================================ the standards
// the device of the Rise, woven: a warded tower (a cone, a notched crown on corbels, two slits, a door) in a ring of
// twelve ward-nails worked in brass thread. 21 x 42 cells, one to a pixel
const TOWER = [
  '..........#..........', '..........#..........', '.........###.........', '.........###.........', '.........###.........', '........#####........',
  '........#####........', '........#####........', '.......#######.......', '.......#######.......', '.......#######.......', '......#########......',
  '......#########......', '......#########......', '.....###########.....', '.....###########.....', '...##.##.###.##.##...', '...###############...',
  '...###############...', '....#.#.#.#.#.#.#....', '.....###########.....', '.....###########.....', '.....###########.....', '.....#####.#####.....',
  '.....#####.#####.....', '.....#####.#####.....', '.....###########.....', '.....###########.....', '.....###########.....', '.....###########.....',
  '.....#####.#####.....', '.....#####.#####.....', '.....###########.....', '.....###########.....', '.....###########.....', '.....#####.#####.....',
  '.....####...####.....', '.....###.....###.....', '.....###.....###.....', '.....###.....###.....', '....#############....', '...###############...'];
// what thread the device lays at (x, y) of the hanging, the tower's top at (cx - 10, y0): placed by the pixel (the
// cloth's own (u, v) slips a pixel at the seams between its quads, which would drop the tower's middle column), and
// shaded by the cloth's folds like every other thread
function device(x, y, cx, y0) {
  const gx = x - (cx - 10), gy = y - y0, row = TOWER[gy];
  if (row && gx >= 0 && gx < 21 && row[gx] === '#') return 'tower';
  const du = x + 0.5 - cx, dv = y + 0.5 - (y0 + 21), a = Math.atan2(dv, du), k = Math.round(a / (Math.PI / 6) - 0.5) + 0.5, px = Math.cos(k * Math.PI / 6) * 25, py = Math.sin(k * Math.PI / 6) * 25;
  if (Math.abs(du - px) < 1.1 && Math.abs(dv - py) < 1.1) return 'nail';
  return null;
}
function standard(img, o) {
  const cx = 48, ry = 10, hw = 31;
  // the rod: iron, a brass knop at each end
  for (let x = cx - 42; x <= cx + 42; x++) for (let j = 0; j < 3; j++) img.px(x, ry - 1 + j, IR[j === 0 ? 4 : j === 1 ? 3 : 1]);
  for (const s of [-1, 1]) { const x = cx + s * 44; for (let j = -3; j <= 3; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) <= 3) img.px(x + i, ry + j, BZ[i + j <= -1 ? 5 : i > 0 || j < 0 ? 4 : 2]); }
  // woven on a straight hem (so the threads run true and the device is not dragged out of shape), then cut to o.hem(u)
  const top = [], hem = [], n = 6;
  for (let k = 0; k <= n; k++) { const u = k / n; top.push([cx - hw + u * 2 * hw, ry + 3 + (k % 2 ? 2 : 0)]); hem.push([cx - hw - 2 + u * (2 * hw + 4), o.len]); }
  const m = cloth(img, top, hem, o.dye, { folds: o.folds ?? 3.6, depth: 0.36, base: 0.5, lean: o.lean ?? 0.15, rag: o.rag || 0, seed: o.seed, sway: 0.2, turn: 0.16 });
  for (let x = 0; x < img.w; x++) { const u = (x + 0.5 - (cx - hw - 2)) / (2 * hw + 4), yh = o.hem(clamp(u)); for (let y = Math.ceil(yh); y < img.h; y++) if (m.a(x, y)) { img.px(x, y, 0); m.px(x, y, 0); } }
  for (let k = 0; k <= n; k++) { const x = Math.round(cx - hw + (k / n) * 2 * hw); if (k % 2 === 0) { img.rect(x - 1, ry + 1, 3, 3, BZ[3]); img.px(x + 1, ry + 1, BZ[5]); img.px(x, ry + 2, IR[0]); } }
  return m;
}
function standB(img) {
  // the guard's gonfalon: royal blue, a border of dull brass, the warded tower in its ring of nails, three tails
  const field = [RY[0], RY[1], RY[1], RY[2], RY[3]], brass = [BZ[2], BZ[3], BZ[4], BZ[5]], silver = [MB[3], MB[4]], knot = [BZ[3], BZ[4]];
  const len = 191;
  const dye = (u, v, x, y) => { if (u < 0.06 || u > 0.94 || v < 0.04) return brass;
    const d = device(x, y, 48, 32); if (d) return d === 'tower' ? silver : knot; return v > 0.79 && v < 0.81 ? brass : field; };
  standard(img, { dye, seed: 3, lean: 0.25, len, hem: (u) => len - Math.abs(((u * 3) % 1) - 0.5) * 2 * 26 });
  done(img, 'magesrise stdB', null, { foot: true });
}
function standA(img) {
  // the Rise's old colours, sealed: faded blue, torn, the Duke's chain crossed over the cloth and locked where it crosses
  const field = [DP[1], RY[0], RY[1], RY[1], RY[2]], brass = [BZ[1], BZ[2], BZ[3], BZ[4]], silver = [MB[2], MB[3]], knot = [BZ[2], BZ[3]];
  const len = 176;
  const dye = (u, v, x, y) => { if (u < 0.05 || u > 0.95 || v < 0.035) return brass; const d = device(x, y, 48, 30); return d === 'tower' ? silver : d === 'nail' ? knot : field; };
  const m = standard(img, { dye, seed: 9, lean: -0.2, rag: 14, folds: 3, len, hem: (u) => len + 1 - Math.abs(u - 0.5) * 2 * 18 });
  const a0 = [6, 13], a1 = [90, 13], f0 = [20, 150], f1 = [76, 150];
  const X = [lerp(a0[0], f1[0], (48 - a0[0]) / (f1[0] - a0[0])), lerp(a0[1], f1[1], (48 - a0[0]) / (f1[0] - a0[0]))];   // where the two lengths cross
  const sh = new Img(96, 202); links(sh, [a0, f1], CH); links(sh, [a1, f0], CH);
  shade(img, (x, y) => m.a(x, y) && !sh.a(x, y) && sh.a(x + 1, y - 2), 1);
  links(img, [a0, f1], CH, { phase: 0 }); links(img, [a1, f0], CH, { phase: 1 });
  for (const [x, y] of [f0, f1]) { for (let a = 0; a < 16; a++) { const th = a / 16 * Math.PI * 2; img.px(Math.round(x + Math.cos(th) * 2.5), Math.round(y + 2 + Math.sin(th) * 2.5), BZ[Math.cos(th) > 0.2 || Math.sin(th) < -0.5 ? 4 : 2]); } }   // the grommets the chain is locked through
  done(img, 'magesrise stdA', (im) => { padlock(im, Math.round(X[0]), Math.round(X[1]) + 3); }, { foot: true });
}

export default function panel({ N }) {
  cell(N, 'shrine', shrine); cell(N, 'bayA', windowBay); cell(N, 'bayB', stoneBay); cell(N, 'pier', pier); cell(N, 'stdA', standA); cell(N, 'stdB', standB);
}
panel.atelier = true;
