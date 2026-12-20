// Mages’ Rise • The silenced ward-bell
// Painted with the atelier (panels/_atelier.mjs) in passes: silhouette, structure, secondary forms, light, material, age,
// detail, clean-up; nothing is built from flat circles, stars and polygons. Voice of the Rise (docs/MAGESRISE_ART.md):
// WARDS. Ablaq stone (pale courses of moonlit marble 13-15 px tall, dark violet-black courses 7-8, laid as the library's
// walls are), horseshoe arches, interlaced ring-and-bar strapwork, ward-marks of the plate's own made only of rings, bars
// and nail-heads (never letters) that glow at most a step or two of cold violet in the cut, brass ward-nails driven in
// etched constellations, the Chain Duke's padlocked ochre chain on what he has sealed, the crystal outcrop breaking out of
// the masonry well above the floor, the guard's royal blue, an unlit ward-lamp. One light: the moon, upper right.
// Nothing in a cell may read as a ledge in any room: below 72 px over the floor no lit level edge runs longer than 48 px.
//   shrine  the great ward-bell hung on its headstock in a horseshoe niche under an alfiz, a guilloche frieze and stepped
//           merlons, chained silent; the outcrop bursting through the alfiz's west side
//   bayA    an ajimez: two horseshoe lights on a colonnette, knotted tracery over cold glass, an eight-lobed rosette above
//   bayB    a ward-obelisk in a blind arch, an unlit ward-lamp hung over it, crystal bursting out of the west jamb
//   pier    an ablaq column, its drums of uneven height, its capital carrying a stone spirelet
//   stdA    the Rise's old colours: faded violet and pale bands, the ward-bell, sealed by the Duke's crossed chain, torn
//   stdB    the guard's gonfalon: royal blue, the warded tower on a brass ward-ring, three rippling tails
import { cell, moulding, cloth, stain, shade, sculpt, despeckle, audit, rampOf, along, tone, ix, ON, Img, ENV as E, hash, lerp, clamp } from './_atelier.mjs';
import { PHOBOS as P } from '../palette.mjs';

const DP = E.deep, MB = E.marble, PL = E.pool, BZ = E.bronze, VG = E.verdigris, GV = E.glassV, IC = E.ice, GL = E.glass, IR = E.iron;
const DK = [DP[0], DP[1], PL[1], PL[2], PL[3], PL[4]];                        // the ablaq's dark course: violet-black stone
const OC = P.ochre, RY = P.royal, VI = P.violet;                               // the Duke's ochre; the guard's royal blue; old violet
const CH = [OC[0], OC[1], OC[2], OC[3], OC[4]];                                // his chain: painted iron, dulled
const IRC = [IR[2], IR[2], IR[2], IR[3], IR[3]];                               // a lamp chain of plain iron, two tones
const RK = E.stone;                                                            // the rock of the Rise, broken out of the wall
const CRV = [DP[1], GV[0], GV[1], GV[2], GV[3], GV[4]];                        // violet crystal (its palest step left out: in the back wall it must not outshine what is walked on)
const CRB = [DP[1], IC[0], IC[1], IC[2], IC[3], IC[4]];                        // blue crystal
const OAK = [E.bark[0], E.bark[1], E.wood[1], E.wood[2], E.wood[3], E.wood[4]];
const INKS = DP[0], LX = 0.612, LY = -0.791;                                   // the moon's way across the wall: up and to the right
const dn = (c, k = 1) => { const r = rampOf(c); return r ? ix(r.R, r.i - k) : c; };
const up = (c, k = 1) => { const r = rampOf(c); return r ? ix(r.R, r.i + k) : c; };

// ================================================================ shared
// ---------------------------------------------------------------- the ablaq
// ablaqLayout(x0, y0, w, h, o): where ablaq() lays its courses ({ row, y, h, pale }) and in each its stones ({ n, x, w }):
// a pale course of marble 13 to 15 px tall, then a dark course of violet-black stone 7 or 8, in turn; pale blocks 32 to
// 64 long, dark ones 18 to 40. A crack can then be run along the joints (crackJ)
function ablaqLayout(x0, y0, w, h, o = {}) {
  const seed = o.seed ?? 5, out = []; let y = y0 - (o.skip ?? 0), row = o.first === 'dark' ? 1 : 0;
  while (y < y0 + h) { const pale = row % 2 === 0, ch = pale ? 13 + Math.floor(hash(row, seed, 1) * 3) : 7 + (hash(row, seed, 2) > 0.5 ? 1 : 0), mn = pale ? 32 : 18, mx = pale ? 64 : 40;
    const stones = []; let a = -Math.floor(hash(row, seed, 3) * mx);
    for (let n = 0; a < w; n++) { const sw = mn + Math.floor(hash(n, row, seed + 4) * (mx - mn + 1)); stones.push({ n, x: x0 + a, w: sw }); a += sw; }
    out.push({ row, y, h: ch, pale, stones }); y += ch; row++; }
  return out;
}
// ablaq(img, x0, y0, w, h, o): the masonry laid as ablaqLayout says. Every stone its own length, a lit top arris (one
// corner of it worn), its west edge and foot a step down, the joints dark; a few stand a step proud or lie a step back.
// o: b (the pale face's step on MB, 2), d (the dark face's step on DK, 2), lit (false in a recess: no lit arris), seed,
//    chips, in(x, y) (keep to a shape), sh(x, y) -> steps of cast shadow, first, skip. Returns the layout
function ablaq(img, x0, y0, w, h, o = {}) {
  const b = o.b ?? 2, d = o.d ?? 2, seed = o.seed ?? 5, lit = o.lit !== false, L = ablaqLayout(x0, y0, w, h, o);
  for (const C of L) { const R = C.pale ? MB : DK, f = C.pale ? b : d;
    for (const s of C.stones) { const { n } = s, row = C.row, sw = s.w, pr = hash(n, row, seed + 5), lvl = pr > 0.88 ? 1 : pr < 0.1 ? -1 : 0;
      const worn = hash(n, row, seed + 6) > 0.5, chip = hash(n, row, seed + 7) < (o.chips ?? 0.18);
      const cxp = 3 + Math.floor(hash(n, row, seed + 8) * Math.max(1, sw - 9)), cyp = 1 + Math.floor(hash(n, row, seed + 9) * Math.max(1, C.h - 5));
      for (let jj = 0; jj < C.h; jj++) { const Y = C.y + jj; if (Y < y0 || Y >= y0 + h) continue;
        for (let X = Math.max(x0, s.x); X < Math.min(x0 + w, s.x + sw); X++) { if (o.in && !o.in(X, Y)) continue; const li = X - s.x;
          let t = f + lvl;
          if (jj === C.h - 1 || li === sw - 1) t = f - 2;                                                     // the joint
          else if (jj === 0) t = lit && !(worn ? li < 3 : li > sw - 5) ? f + 1 + Math.max(0, lvl) : f + lvl;     // the arris, a corner of it worn
          else if (li === 0 || jj === C.h - 2) t = f - 1 + Math.min(0, lvl);                                 // the west edge, the foot
          else if (lit && li === sw - 2 && pr > 0.5) t = f + 1 + lvl;                                         // an east edge standing clear
          if (chip && jj >= cyp && jj < cyp + 2 && li >= cxp && li < cxp + 3 - (jj - cyp)) t = f - 2;
          if (o.sh) t -= o.sh(X, Y) || 0;
          img.px(X, Y, ix(R, t)); } } } }
  return L;
}
// crackJ(img, L, x, k, n, o): a crack stepped down the masonry's own joints: from the head joint nearest x in course k down
// that joint, along the bed joint under it to the next head joint, down again, n courses. 2 px wide: a dark core, the
// joint beside it a step down, its lower (or west) lip lit in clusters of two or three; o.keep(x, y) bounds it
function crackJ(img, L, x, k, n, o = {}) {
  const path = []; let cx = x;
  for (let i = 0; i < n && k + i < L.length; i++) { const C = L[k + i]; let best = null;
    for (const s of C.stones) { const jx = s.x + s.w - 1; if (o.x0 !== undefined && (jx < o.x0 || jx > o.x1)) continue; if (best === null || Math.abs(jx - cx) < Math.abs(best - cx)) best = jx; }
    if (best === null || Math.abs(best - cx) > 14) best = cx;                                   // no joint near: it splits the stone instead
    const jy = C.y - 1; for (let X = Math.min(cx, best); X <= Math.max(cx, best); X++) path.push([X, jy, 0]);
    for (let Y = C.y; Y < C.y + C.h; Y++) path.push([best, Y, 1]); cx = best; }
  crackPath(img, path, o);
}
// crackPath(img, path, o): lay a crack along a path of [x, y, plumb?] pixels: the core two steps down, the pixel beside it
// (east of a plumb run, over a level one) a step down, the lip west of it or under it a step lit in clusters of two or three
function crackPath(img, path, o = {}) {
  const set = [];
  path.forEach(([X, Y, v], i) => { if (o.keep && !o.keep(X, Y)) return; const c = img.get(X, Y); if (!(c >>> 24)) return; set.push([X, Y, dn(c, 2)]);
    const [ax, ay] = v ? [X + 1, Y] : [X, Y - 1]; const ca = img.get(ax, ay); if (ca >>> 24) set.push([ax, ay, dn(ca, 1)]);
    const [lx, ly] = v ? [X - 1, Y] : [X, Y + 1]; const cl = img.get(lx, ly); if ((cl >>> 24) && (i >> 1) % 3 !== 2) set.push([lx, ly, up(cl, 1)]); });
  for (const [X, Y, c] of set) img.px(X, Y, c);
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
// the niche's back wall: recessed ablaq (no lit arris anywhere), the frame's shadow thrown down and to the west of it (the
// point `k` px toward the moon falls outside the opening: two steps within 5 px, one within 13)
function nicheBack(img, open, x0, y0, w, h, o = {}) {
  const sh = (x, y) => (open(x + 5 * LX, y + 5 * LY) <= 0 ? 2 : open(x + 13 * LX, y + 13 * LY) <= 0 ? 1 : 0) + (o.sh ? o.sh(x, y) : 0);
  return ablaq(img, x0, y0, w, h, { b: (o.b ?? 2) - 1, d: (o.d ?? 2) - 1, lit: false, seed: o.seed ?? 41, chips: 0.08, in: (x, y) => open(x, y) > 0, sh, first: o.first, skip: o.skip });
}

// ---------------------------------------------------------------- strapwork: the ward-grille and the knotted tracery
// grille(P, w, rr, ox, oy) -> at(x, y): level and plumb bars P px apart and w px wide, a ward-ring of radius rr round every
// other crossing, all interlaced: the ring rides over the level bar, the plumb bar over the ring, the level bar over the
// plumb one, so along every bar and round every ring it goes over, under, over. Returns null on the ground, { t: -1..1
// across the band, f: how its +t edge looks at the moon }, or { gap } just beside a band that passes over
function grille(P, w, rr, ox = 0, oy = 0) {
  const hw = w / 2, beats = { rh: 1, vr: 1, hv: 1 };
  return (x, y) => {
    const X = x + 0.5 - ox, Y = y + 0.5 - oy, gx = Math.round(X / P), gy = Math.round(Y / P), fx = X - gx * P, fy = Y - gy * P;
    const ring = ((gx + gy) & 1) === 0, dr = Math.hypot(fx, fy), dR = ring ? Math.abs(dr - rr) : 99;
    const on = { v: Math.abs(fx) < hw, h: Math.abs(fy) < hw, r: dR < hw }, near = { v: Math.abs(fx) < hw + 1, h: Math.abs(fy) < hw + 1, r: dR < hw + 1 };
    const over = (a, b) => !!beats[a + b];
    const cand = ['v', 'h', 'r'].filter((k) => on[k]); if (!cand.length) return null;
    let top = cand[0]; for (const c of cand) if (over(c, top)) top = c;
    for (const k of ['v', 'h', 'r']) if (k !== top && near[k] && !on[k] && over(k, top)) return { gap: true };
    if (top === 'v') return { t: fx / hw, f: LX }; if (top === 'h') return { t: fy / hw, f: LY };
    return { t: (dr - rr) / hw, f: (fx * LX + fy * LY) / (dr || 1) };
  };
}
// knots(P, w, rr, ox, oy) -> at(x, y): bands on the two diagonals P px apart, w px wide, a ring of radius rr round every
// other knot, interlaced over and under (as grille() answers); used where the bands sit in glass, never across a wall
function knots(P, w, rr, ox = 0, oy = 0) {
  const hw = w / 2, S2 = Math.SQRT2;
  return (x, y) => {
    const X = x + 0.5 - ox, Y = y + 0.5 - oy, u = X + Y, v = X - Y, iu = Math.round(u / P), iv = Math.round(v / P), fu = u - iu * P, fv = v - iv * P, du = Math.abs(fu) / S2, dv = Math.abs(fv) / S2;
    const p = (iu + iv) & 1, rx = X - (iu + iv) * P / 2, ry = Y - (iu - iv) * P / 2, dr = Math.hypot(rx, ry), dR = p === 0 ? Math.abs(dr - rr) : 99;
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
// guilloche(img, x0, x1, cy, o): two strands twisted along a band, over and under in turn; returns the eyes between them
function guilloche(img, x0, x1, cy, o = {}) {
  const P = o.P ?? 16, a = o.a ?? 3.2, hw = o.hw ?? 1.3, b = o.b ?? 2, eyes = [];
  for (let x = x0; x < x1; x++) { const ph = (x - x0) / P * Math.PI * 2, ya = cy + a * Math.sin(ph), yb = cy - a * Math.sin(ph), slope = a * Math.cos(ph) * Math.PI * 2 / P, aOver = (Math.floor((x - x0) / (P / 2)) & 1) === 0;
    for (let y = Math.floor(cy - a - 3); y <= Math.ceil(cy + a + 3); y++) { const dA = (y + 0.5 - ya) / Math.hypot(1, slope), dB = (y + 0.5 - yb) / Math.hypot(1, slope), inA = Math.abs(dA) < hw, inB = Math.abs(dB) < hw;
      if (!inA && !inB) { if ((Math.abs(dA) < hw + 1 && aOver && Math.abs(dB) < hw + 2) || (Math.abs(dB) < hw + 1 && !aOver && Math.abs(dA) < hw + 2)) img.px(x, y, ix(MB, b - 2)); continue; }
      const d = inA && (!inB || aOver) ? dA : dB;
      img.px(x, y, ix(MB, b + (d < -hw * 0.3 ? 1 : d > hw * 0.3 ? -1 : 0))); }
    if (Math.abs(Math.sin(ph)) > 0.99 && (eyes.length === 0 || x - eyes[eyes.length - 1][0] > 4)) eyes.push([x, cy]); }
  return eyes;
}

// ---------------------------------------------------------------- ward-marks, ward-nails, constellations (laid after the clean-up)
// mark(img, x, y, kind, o): a ward-mark of this plate's own, built only of rings, bars and nail-heads, so that it can never
// be read as a letter. (x, y) its middle. kind:
//   'seal'  a cut ring with a nail-head at its heart (o.r its radius)
//   'bar'   a cut bar with a nail-head at each end and a small ring at its middle (o.len its half-length)
//   'twin'  two cut rings joined by a short bar
//   'ring'  a cut ring round another mark (o.r)
//   'rimmed' a cut ring with a nail-head on its rim and two short bars standing off it
// o.glow: 0 a spent ward (the cut two steps dark), 1 faint (the cut lifted to glassV 1), 2 live (glassV 2): the glow is
// never more than that and never a halo; o.worn: the fraction of the cut worn away, in runs; the pixel under a level run
// of the cut is a step lit (its lower lip looks at the moon)
function mark(img, x, y, kind, o = {}) {
  const cut = new Map(), studs = [], glow = o.glow ?? 1, seed = o.seed ?? (x * 7 + y * 13);
  const put = (X, Y) => cut.set(X + ',' + Y, [X, Y]);
  const ring = (cx, cy, r) => { for (let Y = Math.floor(cy - r - 1); Y <= Math.ceil(cy + r + 1); Y++) for (let X = Math.floor(cx - r - 1); X <= Math.ceil(cx + r + 1); X++) if (Math.abs(Math.hypot(X + 0.5 - cx, Y + 0.5 - cy) - r) < 0.55) put(X, Y); };
  const bar = (x0, y0, x1, y1) => { const n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) put(Math.round(lerp(x0, x1, k / n)), Math.round(lerp(y0, y1, k / n))); };
  if (kind === 'seal') { ring(x, y, o.r ?? 3.6); studs.push([Math.round(x - 1), Math.round(y - 1)]); }
  else if (kind === 'ring') ring(x, y, o.r ?? 6.5);
  else if (kind === 'bar') { const L = o.len ?? 8; ring(x, y, 2.2); bar(Math.round(x - L + 2), Math.floor(y), Math.round(x - 3), Math.floor(y)); bar(Math.round(x + 2), Math.floor(y), Math.round(x + L - 3), Math.floor(y)); studs.push([Math.round(x - L), Math.floor(y) - 1], [Math.round(x + L - 2), Math.floor(y) - 1]); }
  else if (kind === 'twin') { ring(x - 4, y, 2.6); ring(x + 4, y, 2.6); bar(Math.round(x - 1), Math.floor(y), Math.round(x), Math.floor(y)); }
  else if (kind === 'rimmed') { const r = o.r ?? 6; ring(x, y, r);   // two short bars standing off the ring (never through it: a crossed ring reads as a letter)
    for (const a of [2.45, -0.1]) bar(Math.round(x + Math.cos(a) * (r + 1.5)), Math.round(y + Math.sin(a) * (r + 1.5)), Math.round(x + Math.cos(a) * (r + 4)), Math.round(y + Math.sin(a) * (r + 4)));
    studs.push([Math.round(x + r * 0.7 - 1), Math.round(y - r * 0.7 - 1)]); }
  const keep = [...cut.values()].filter(([X, Y]) => !(o.worn && hash(Math.floor((X * 3 + Y * 5) / 4), seed, 31) < o.worn));
  const isCut = new Set(keep.map(([X, Y]) => X + ',' + Y)), set = [];
  for (const [X, Y] of keep) { const c = img.get(X, Y); if (!(c >>> 24)) continue; set.push([X, Y, glow === 0 ? dn(c, 2) : glow === 1 ? GV[1] : GV[2]]);
    if (!isCut.has(X + ',' + (Y + 1)) && (isCut.has((X - 1) + ',' + Y) || isCut.has((X + 1) + ',' + Y))) { const cb = img.get(X, Y + 1); if (cb >>> 24) set.push([X, Y + 1, up(cb, 1)]); } }
  for (const [X, Y, c] of set) img.px(X, Y, c);
  for (const [X, Y] of studs) nail(img, X, Y, glow >= 2 ? 0 : 1);
}
// a brass ward-nail driven into stone: a 2 x 2 domed head lit on its upper right; dull: tarnished a step or two
const nail = (img, x, y, dull = 0) => { img.px(x + 1, y, BZ[5 - dull]); img.px(x, y, BZ[4 - dull]); img.px(x + 1, y + 1, BZ[3 - dull]); img.px(x, y + 1, BZ[2 - dull]); };
// a stud: a ward-nail's lesser head, one lit pixel over one dark
const stud = (img, x, y, dull = 0) => { img.px(x, y, BZ[4 - dull]); img.px(x, y + 1, BZ[2 - dull]); };
// a constellation of ward-nails on one stone, as the Rise's nail-ward walls carry them: lines etched between the nails
// (live: cold violet in the cut; spent: two steps dark), the heads driven over them, one of them a full nail
function stars(img, pts, lines, o = {}) {
  const live = o.live !== false;
  for (const [a, b] of lines) { const [x0, y0] = pts[a], [x1, y1] = pts[b], n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let k = 1; k < n; k++) { const X = Math.round(lerp(x0, x1, k / n)), Y = Math.round(lerp(y0, y1, k / n)), c = img.get(X, Y); if (c >>> 24) img.px(X, Y, live ? GV[2] : dn(c, 2)); } }
  pts.forEach(([x, y], k) => { if (k === (o.big ?? 0)) nail(img, x - 1, y - 1, live ? 0 : 1); else stud(img, x, y, live ? 0 : 1); });
}

// ---------------------------------------------------------------- the Duke's chain and his lock
// links(img, pts, R, o): a chain of real links along the polyline pts: face-on rings and edge-on bars in turn, `pitch`
// px apart, each lit on the side toward the moon. Returns its mask
function links(img, pts, R = CH, o = {}) {
  const list = along(pts, o.pitch ?? 4.5, o.off ?? 0), M = new Img(img.w, img.h), A0 = o.a ?? 3.1, B0 = o.b ?? 2.2;
  list.forEach((c, k) => { const a = list[Math.max(0, k - 1)], b = list[Math.min(list.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, nx = -uy, ny = ux;
    const face = (k + (o.phase ?? 0)) % 2 === 0, A = face ? A0 : A0 + 0.2, B = face ? B0 : B0 * 0.48, nl = nx * LX + ny * LY;
    for (let y = Math.floor(c[1] - 4); y <= Math.ceil(c[1] + 4); y++) for (let x = Math.floor(c[0] - 4); x <= Math.ceil(c[0] + 4); x++) {
      const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], s = dx * ux + dy * uy, t = dx * nx + dy * ny; if ((s / A) ** 2 + (t / B) ** 2 > 1) continue;
      const lit = (t / B) * Math.sign(nl || 1);
      if (face && o.eye !== false && (s / (A - 1.4)) ** 2 + (t / (B - 1.25)) ** 2 < 1) { if (o.see) continue; img.px(x, y, R[0]); M.px(x, y, ON); continue; }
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
// crystal(img, x0, y0, ang, L, w, R, b, o): a hexagonal prism side-on from its root (x0, y0) along `ang` (radians, -PI/2
// straight up), L long, w wide: three faces across it (west dark, front mid, east lit), a lit edge where front meets east,
// its root sunk a step; its end either a pointed termination (its sunward facet lit) or, o.broken, snapped off square with
// the fracture catching the moon in clusters
function crystal(img, x0, y0, ang, L, w, R, b, o = {}) {
  const tipL = o.broken ? 0 : Math.max(3, Math.round(w * 1.1)), dx = Math.cos(ang), dy = Math.sin(ang), hw = w / 2;
  let nx = -dy, ny = dx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }                    // n points toward the moon
  const m = Math.ceil(L + w) + 2;
  for (let y = Math.floor(y0 - m); y <= y0 + m; y++) for (let x = Math.floor(x0 - m); x <= x0 + m; x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0, t = px * dx + py * dy, d = px * nx + py * ny; if (t < -0.5) continue;
    const end = L - (o.broken ? d * 0.35 : 0); if (t > end) continue;
    const lim = !o.broken && t > L - tipL ? hw * (L - t) / tipL : hw; if (Math.abs(d) > lim + 0.01) continue;
    const u = (d / Math.max(0.5, lim) + 1) / 2; let tn = b + (u < 0.3 ? -1 : u < 0.66 ? 0 : 1);
    if (u >= 0.62 && u < 0.76 && w >= 4) tn += 1;
    if (!o.broken && t > L - tipL) tn += u > 0.5 ? 2 : 1;
    if (o.broken && t > end - 1.6) tn = b + 1 + (hash(Math.round(d), Math.round(t), 5) > 0.5 ? 1 : 0);   // the fracture, rough, lit
    if (t < L * 0.2) tn -= 1;
    img.px(x, y, ix(R, tn)); }
}
// outcrop(img, wall, o): where the outcrop breaks out of the masonry, well above any walkway. Inside a ragged patch round
// (cx, cy) radius R the masonry is shown (wall: the courses as laid, drawn on their own) bowed out round the rock: each
// pixel takes the course from nearer the rock's heart, so the beds swell round it and close over its foot. The rock itself
// is low, angular and only a few px proud: its planes in the stone's own values, its crest lit, its foot buried, no ink
// and no dark crescent where it meets the stone. Then: o.cracks (joint runs opened 2 px, stepped), o.shove (one block
// pushed a pixel out of line, its shadow under it), o.chips (on the moulding below), and its crystal: one dominant raking
// prism (o.main) with a few short broken ones (o.stubs). o.keep(x, y) bounds the patch
function outcrop(img, wall, o) {
  const { cx, cy, R } = o, Rr = o.rock ?? 8, keep = o.keep || (() => true);
  const rim = (a) => R * (0.8 + 0.2 * hash(Math.floor((a + 4) * 2.6), 7, o.seed ?? 3));
  const inPatch = (x, y) => keep(x, y) && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < rim(Math.atan2(y + 0.5 - cy, x + 0.5 - cx));
  const bowed = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy) || 1, k = r < Rr ? 2.6 : clamp(2.6 * (1 - (r - Rr) / (R - Rr)), 0, 2.6); return wall.get(Math.round(x - dx / r * k), Math.round(y - dy / r * k)); };
  for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) if (inPatch(x, y)) { const c = bowed(x, y); if (c >>> 24) img.px(x, y, c); }
  // the block shoved out of line: moved a pixel up and toward the moon, its own shadow under its lower and west edges
  if (o.shove) { const [x0, y0, w, h] = o.shove, src = img.crop(x0, y0, w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = src.d[j * w + i]; if (c >>> 24) img.px(x0 + i + 1, y0 + j - 1, c); }
    for (let i = 0; i < w; i++) { const c = img.get(x0 + i, y0 + h - 1); if (c >>> 24) img.px(x0 + i, y0 + h - 1, dn(c, 1)); }
    for (let j = 0; j < h; j++) { const c = img.get(x0, y0 + j - 1); if (c >>> 24) img.px(x0, y0 + j - 1, dn(c, 1)); } }
  // the rock: a few planes along one cleavage, in the stone's own values, lit on its crest; no line where it meets the stone
  const rk = new Img(img.w, img.h), id = new Img(img.w, img.h);
  o.planes.forEach(([pts], k) => { const q = pts.map(([a, b]) => [cx + a, cy + b]); rk.poly(q, ON); id.poly(q, k + 1); });
  for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) { if (!rk.a(x, y)) continue;
    const k = id.get(x, y) - 1, t0 = o.planes[k][1]; let t = t0; const kn = id.get(x + 1, y - 1) - 1; if (kn >= 0 && kn !== k && o.planes[kn][1] < t0) t = t0 + 1;
    if (!rk.a(x, y - 1) || !rk.a(x + 1, y)) t += 1;
    img.px(x, y, ix(RK, t)); }
  for (let y = Math.floor(cy); y <= Math.ceil(cy + R); y++) for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) if (rk.a(x, y) && !rk.a(x, y + 3) && inPatch(x, y)) { const c = bowed(x, y + 2); if (c >>> 24) img.px(x, y, c); }   // its foot buried in the swollen beds
  // the cracks: joint runs beside the rock opened to 2 px, a lit lip under them in clusters
  for (const path of o.cracks || []) crackPath(img, path);
  for (const [x, y] of o.chips || []) { img.px(x, y, dn(img.get(x, y), 2)); img.px(x + 1, y, dn(img.get(x + 1, y), 2)); img.px(x, y + 1, up(img.get(x, y + 1), 1)); }
  // the crystal: the one great raking prism, and the stubs snapped off round its root
  const [a, L, w, v] = o.main; crystal(img, cx + (o.mainAt?.[0] ?? 0), cy + (o.mainAt?.[1] ?? 0), a, L, w, v ? CRV : CRB, v ? 3 : 2);
  for (const [sx, sy, a2, L2, w2, v2] of o.stubs || []) crystal(img, cx + sx, cy + sy, a2, L2, w2, v2 ? CRV : CRB, v2 ? 3 : 2, { broken: true });
  return rk;
}

// ---------------------------------------------------------------- the moulded alfiz: a rectangular frame round an arch
// frame(img, x0, y0, x1, y1, w, b, o): a band w px wide round the rect's top and sides (mitred at the corners): an outer
// fillet, a hollow, a roll, a hollow, an inner fillet, each lit by which way that side of the frame looks; never brighter
// than o.cap; jointed every o.joint px, so no lit line runs unbroken
function frame(img, x0, y0, x1, y1, w, b, o = {}) {
  const J = o.joint ?? 40;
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
    const along = ny ? x - x0 : y - y0; if (along > 4 && (along + (o.jo ?? 0)) % J === 0) t = b - 2;   // a joint
    img.px(x, y, ix(MB, Math.min(t, o.cap ?? 9)));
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
// no orphan pixels; then the detail that is meant to be one pixel (nails, marks, glints, thin iron) is laid; then the line
// of ink round the whole piece (not along its foot where it meets the floor)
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
// mouth shows). Every pixel is lit as the surface of revolution it is, as old bronze: a broad light where it looks at the
// moon, the moon's own glint (o.glint px at most) where the shoulder and the sound bow turn up to it, a dark reflection
// down the front, the west side in shade with light thrown back along its rim; never brighter than o.cap. Raised beads
// ring it at `beads`. Returns { mask, at(t, phi) -> [x, y] on the surface, rho(y), H, e }
function bell(img, cx, y0, y1, W, beads = [], o = {}) {
  const H = y1 - y0, e = 0.08, rho = (yb) => W * bellAt((yb - y0) / H), M = new Img(img.w, img.h), Lt = [0.48, -0.62, 0.62], px = [];
  const solve = (x, y) => { let yb = y; for (let it = 0; it < 4; it++) { const r = rho(clamp(yb, y0, y1)), s = (x + 0.5 - cx) / r; if (Math.abs(s) > 1) return null; yb = y + 0.5 + e * r * Math.sqrt(1 - s * s); } return yb; };
  for (let y = y0 - 3; y <= y1 + Math.ceil(W * e) + 1; y++) for (let x = Math.floor(cx - W - 1); x <= Math.ceil(cx + W + 1); x++) {
    const dx = x + 0.5 - cx, sl = dx / W;
    if (Math.abs(sl) <= 1 && y + 0.5 > y1 - e * W * Math.sqrt(1 - sl * sl)) {                   // the mouth, between the front of the lip and its back
      if (y + 0.5 <= y1 + e * W * Math.sqrt(1 - sl * sl)) { img.px(x, y, Math.abs(sl) > 0.8 ? BZ[1] : BZ[0]); M.px(x, y, ON); } continue; }
    const yb = solve(x, y); if (yb === null || yb < y0 || yb > y1) continue;
    const r = rho(yb), s = clamp(dx / r, -1, 1), c = Math.sqrt(1 - s * s), dr = (rho(Math.min(y1, yb + 0.5)) - rho(Math.max(y0, yb - 0.5))) / (Math.min(y1, yb + 0.5) - Math.max(y0, yb - 0.5));
    const nl = Math.hypot(1, dr), nx = s / nl, ny = -dr / nl, nz = c / nl;
    const diff = Math.max(0, nx * Lt[0] + ny * Lt[1] + nz * Lt[2]), rz = 2 * nz;                // the view's reflection off the surface: 2(n.v)n - v
    const spec = Math.max(0, rz * nx * Lt[0] + rz * ny * Lt[1] + (rz * nz - 1) * Lt[2]) ** 10, deg = Math.asin(s) * 180 / Math.PI;
    let v = 0.07 + 0.5 * diff + 0.62 * spec; if (deg > -20 && deg < -2 && dr < 0.3) v -= 0.1;  // the dark of the niche seen in it, down the front
    let t = v > 0.62 ? 4 : v > 0.41 ? 3 : v > 0.2 ? 2 : 1;
    if (s < -0.9) t = Math.max(t, 2);                                                          // light thrown back along the west rim
    for (const tb of beads) { const yr = y0 + tb * H; if (yb >= yr - 1 && yb < yr) t = Math.min(4, t + 1); else if (yb >= yr && yb < yr + 1) t = Math.max(0, t - 1); }
    img.px(x, y, BZ[Math.min(t, o.cap ?? 4)]); M.px(x, y, ON); px.push([x, y, v]);
  }
  px.sort((a, b) => b[2] - a[2]); for (const [x, y] of px.slice(0, o.glint ?? 24)) if (img.get(x, y) === BZ[4]) img.px(x, y, BZ[5]);   // the moon's glint, a few pixels at most
  const at = (t, phi) => { const yb = y0 + t * H, r = rho(yb); return [cx + r * Math.sin(phi), yb - e * r * Math.cos(phi)]; };
  return { mask: M, at, rho, H, e };
}

function shrine(img) {
  const cx = 160, base = 266, AX = 138, AIN = 127, sole = 274;                               // sole: the middle step, that the alfiz stands on
  const MER = [-120, -80, -40, 0, 40, 80, 120], joints = MER.slice(0, -1).map((m) => cx + m + 20);   // the cornice and the frieze are jointed half-way between the merlons
  // ---------------------------------------------------------------- 1-2. silhouette and structure: the wall of the alfiz
  const field = ablaq(img, cx - AX, 37, AX * 2, sole - 37, { seed: 7, b: 2, d: 2 }), wall = new Img(320, 288); ablaq(wall, cx - AX, 37, AX * 2, sole - 37, { seed: 7, b: 1, d: 2 });   // the courses behind the grille, in its shade, kept for where the outcrop breaks through it
  // the crest: stepped merlons on a cornice, the notched ward-ring of the Rise's towers laid straight
  for (const m of MER) { const x = cx + m;
    for (const [hw, y0, y1] of [[11, 25, 31], [7, 20, 25], [3, 15, 20]]) for (let y = y0; y < y1; y++) for (let i = -hw; i < hw; i++) {
      let t = 2 + (y === y0 ? 1 : 0) + (i >= hw - 2 && y > y0 ? 1 : i === -hw ? -1 : 0); if (y === y1 - 1 && hw === 11) t -= 1; img.px(x + i, y, ix(MB, t)); }
    for (const [i, j, c] of [[-1, 0, BZ[3]], [0, 0, BZ[4]], [-1, 1, BZ[2]], [0, 1, BZ[3]], [-2, 1, BZ[2]], [1, 1, BZ[3]]]) img.px(x + i, 13 + j, c); }   // a brass knop on each
  // the cornice: a fillet and a roll over a hollow, its top no brighter than the third step, jointed, the merlons' shadows across it
  for (let y = 31; y < 37; y++) for (let x = cx - 141; x < cx + 141; x++) { const j = y - 31, e = x >= cx + 139;
    let t = j === 0 ? 3 : j === 1 ? 2 : j === 2 ? 3 : j === 3 ? 1 : j === 4 ? 0 : 1; if (e && j < 3) t = Math.min(3, t + 1); if (x === cx - 141) t -= 1;
    if (joints.some((jx) => x === jx) && j < 5) t = 0;
    if (MER.some((m) => x >= cx + m - 18 && x < cx + m - 10) && j < 4) t -= 1;                  // the merlon's shadow, cast down and to the west
    img.px(x, y, ix(MB, t)); }
  // the frieze: a twisted guilloche broken by three sunk panels (their marks are cut last); its foot unlit, jointed
  for (let y = 37; y < 50; y++) for (let x = cx - AX; x < cx + AX; x++) img.px(x, y, ix(MB, y === 37 ? 1 : 2));
  const FRZ = [cx - 99, cx - 11, cx + 77], eyes = [];
  for (let k = 0; k <= FRZ.length; k++) { const a = k === 0 ? cx - AX + 4 : FRZ[k - 1] + 26, b = k === FRZ.length ? cx + AX - 4 : FRZ[k] - 4; eyes.push(...guilloche(img, a, b, 43.5, { P: 16, a: 3.2, hw: 1.3, b: 2 })); }
  for (const x of FRZ) for (let j = 0; j < 11; j++) for (let i = 0; i < 22; i++) img.px(x + i, 38 + j, ix(MB, j === 0 || i === 0 ? 0 : j === 10 || i === 21 ? 2 : 1));
  for (const jx of joints) if (!FRZ.some((f) => jx >= f - 1 && jx <= f + 22)) for (let y = 37; y < 50; y++) img.px(jx, y, MB[0]);
  // ---------------------------------------------------------------- the arch, its niche, the spandrels' grille
  const A = { cx, cy: 160, r: 86, drop: 36, depth: 15, n: 17, bead: 2 };
  const open = (x, y) => hsIn(x, y, A.cx, A.cy, A.r, A.drop), outer = (x, y) => hsIn(x, y, A.cx, A.cy, A.r + A.depth + A.bead, A.drop);
  const Gr = grille(22, 3, 6, cx, 62);                                                         // level and plumb bars: nothing in them runs on the stairs' diagonal
  for (let y = 57; y < A.cy + A.drop; y++) for (let x = cx - AIN; x < cx + AIN; x++) { if (outer(x, y) > 0) continue;
    const q = Gr(x, y); img.px(x, y, ix(MB, q ? (q.gap ? 0 : 1 + Math.max(0, bandTone(q))) : 0)); }
  const back = nicheBack(img, open, cx - 90, 70, 180, base - 70, { seed: 43 });
  const ring = horseshoe(img, { ...A, b: 2, d: 2, seed: 9, foot: base });
  frame(img, cx - AX, 50, cx + AX, sole, 11, 2, { cap: 3, joint: 40, jo: 18 });
  // ---------------------------------------------------------------- 3. secondary forms: colonnettes under the imposts, quiet
  for (const s of [-1, 1]) { const x = cx + s * 87;
    for (let y = ring.yI, k = 0; y < base - 10; k++) { const h = k % 2 ? 5 + (k % 3) : 14 + (k % 4) * 2, R = k % 2 ? DK : MB; for (let j = 0; j < h && y + j < base - 10; j++) for (let i = -5; i < 5; i++) { const q = (i + 0.5) / 5;
        img.px(x + i, y + j, ix(R, (q > 0.72 ? 1 : q > 0.2 ? 2 : q > -0.6 ? 1 : 0) - (j === h - 1 ? 1 : 0))); } y += h; }
    moulding(img, x, ring.yI - 9, [[10, 2, 'f'], [9, 1, 'h'], [10, 3, 'r'], [7, 3, 'c']], MB, 1);
    moulding(img, x, base - 10, [[6, 2, 'r'], [7, 2, 'c'], [8, 2, 'r'], [9, 4, 'f']], MB, 1);
    for (const [y0, y1] of [[ring.yI - 9, ring.yI + 1], [base - 10, base]]) for (let Y = y0; Y < y1; Y++) for (let X = x - 10; X < x + 10; X++) { const c = img.get(X, Y), r = rampOf(c); if (r && r.R === MB && r.i > 3) img.px(X, Y, MB[3]); }   // never brighter than the third step at fighting height
    shade(img, (X, Y) => X < x - 5 && X >= x - 8, 1, [0, ring.yI, 320, base]); }               // each throws its shadow west on the jamb
  // ---------------------------------------------------------------- the headstock, the bell, the Duke's chain
  const by0 = 118, by1 = 169, BW = 30, hy = 98;
  // the headstock: an oak beam 14 px deep pocketed into the arch, its grain in long runs, a check or two, the pockets dark
  for (let y = hy; y < hy + 14; y++) for (let x = cx - 74; x < cx + 74; x++) { const o = open(x, y); if (o <= 0) continue; const j = y - hy;
    let t = 3 + (j === 0 ? 1 : j >= 12 ? -1 : 0); if (j > 0 && j < 12 && hash(Math.floor((x + j * 13) / 11), j, 5) < 0.3) t -= 1; if (j === 6 && hash(Math.floor(x / 23), 3, 9) < 0.3) t = 1;
    if (o < 4) t = Math.min(t, o < 2 ? 0 : 1);                                                 // the pocket in the voussoirs swallows its end
    img.px(x, y, ix(OAK, t)); }
  shade(img, (x, y) => y >= hy + 14 && y < hy + 19 && open(x, y) > 0, 1, [cx - 90, hy + 14, cx + 90, hy + 20]);
  const B = bell(img, cx, by0, by1, BW, [0.22, 0.8], { cap: 4, glint: 22 });
  shade(img, (x, y) => !B.mask.a(x, y) && B.mask.a(x + 8, y - 10) && open(x, y) > 0, 1, [cx - 90, hy, cx + 90, base]);   // the bell's shadow thrown on the niche
  // the crown: three canons, each a loop with a dark eye, hung from the beam by two flat irons and a middle bolt
  for (const s of [-1, 1]) { const x = cx + s * 9 - 2;
    for (let y = hy; y < hy + 17; y++) for (let i = 0; i < 5; i++) { if (y > hy + 13 && (i === 0 || i === 4)) continue; img.px(x + i, y, IR[y === hy ? (i > 2 ? 5 : 4) : i === 4 ? 4 : i === 0 ? 1 : 3]); }   // the flat iron: its return lit along the beam's top, down its face, narrowing into the canon's eye
  }
  for (let y = hy + 13; y < hy + 17; y++) { img.px(cx, y, IR[3]); img.px(cx - 1, y, IR[2]); }   // the middle canon's bolt, up through the beam
  const CANON = ['.###.', '#...#', '#...#', '#...#', '.#.#.', '.###.'];                      // a canon: a loop round-topped, its eye, its foot on the crown
  for (const dx of [-9, 0, 9]) CANON.forEach((row, j) => { for (let i = 0; i < 5; i++) { const X = cx + dx - 2 + i, Y = hy + 14 + j, c = img.get(X, Y);
    if (row[i] === '#') img.px(X, Y, BZ[j === 0 ? (i > 2 ? 4 : 3) : i === 4 ? 4 : i === 0 ? 2 : 3]);
    else if (j > 0 && j < 4 && i > 0 && i < 4 && c !== IR[3] && c !== IR[2] && c !== IR[1]) img.px(X, Y, DP[1]); } });   // the eye dark, or the iron through it
  // the Duke's chain: two lengths crossed over the bell's front and drawn down to rings in the dais, locked where they cross
  const helix = (s) => { const pts = []; for (let a = -96; a <= 96; a += 3) { const ph = (s * a * Math.PI) / 180, t = lerp(0.15, 0.86, (a + 96) / 192), [x, y] = B.at(t, ph); if (Math.cos(ph) > -0.1) pts.push([x + Math.sin(ph) * 1.5, y]); } return pts; };
  const chainA = helix(1), chainB = helix(-1), legA = [chainA[chainA.length - 1], [cx + 56, 262]], legB = [chainB[chainB.length - 1], [cx - 56, 262]];
  const legs = new Img(320, 288); links(legs, legA, CH); links(legs, legB, CH);
  shade(img, (x, y) => open(x, y) > 0 && !legs.a(x, y) && legs.a(x + 2, y - 3) && !B.mask.a(x, y), 1, [cx - 90, 150, cx + 90, base]);
  const mA = links(img, chainA, CH, { phase: 0 }), mB = links(img, chainB, CH, { phase: 1 });
  shade(img, (x, y) => B.mask.a(x, y) && !mA.a(x, y) && !mB.a(x, y) && (mA.a(x + 1, y - 1) || mB.a(x + 1, y - 1)), 1, [cx - 40, by0, cx + 40, by1 + 6]);
  links(img, legA, CH, { phase: 1 }); links(img, legB, CH, { phase: 0 });
  // the clapper's ball in the mouth
  for (let y = by1 - 2; y < by1 + 4; y++) for (let x = cx - 3; x <= cx + 3; x++) { const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - by1 - 0.5) * 1.1); if (d < 3.4) img.px(x, y, IR[d < 1.8 && x >= cx ? 3 : x > cx ? 2 : 1]); }
  // age on the bronze: a few irregular runs of verdigris from under its beads, on the shaded side and the front
  for (const tb of [0.22, 0.8]) for (let x = cx - BW + 3, k = 0; x < cx + 6; k++) { const h = hash(k, Math.round(tb * 100), 23); x += 3 + Math.floor(h * 6); if (h > 0.55) continue;
    const r = B.rho(by0 + tb * B.H); if (Math.abs(x + 1 - cx) > r - 2) continue; const [, yb] = B.at(tb, Math.asin(clamp((x + 1 - cx) / r, -1, 1))), L = 3 + Math.floor(hash(k, Math.round(tb * 100), 24) * 6);
    for (let j = 1; j < L; j++) { const X = x, Y = Math.round(yb) + j, c = img.get(X, Y); if (!B.mask.a(X, Y)) continue; if (c === BZ[1] || c === BZ[2]) img.px(X, Y, c === BZ[1] ? VG[0] : VG[1]); else if (c === BZ[3]) img.px(X, Y, VG[1]); } }
  // ---------------------------------------------------------------- the dais and the ring-bolts: dark marble, no lit nosing (never a step he could stand on)
  { let y = 288; [[150, 7], [140, 7], [118, 8]].forEach(([hw, h], n) => { y -= h; for (let j = 0; j < h; j++) for (let x = cx - hw; x < cx + hw; x++) { const k = x - (cx - hw); let t = 1;
      if (j === h - 1 || (k + n * 13) % 34 === 0) t = 0; else if (x >= cx + hw - 2) t = 2; else if (x === cx - hw) t = 0; img.px(x, y + j, ix(MB, t)); }
    if (n < 2) for (let x = cx - [140, 118][n]; x < cx + [140, 118][n]; x++) img.px(x, y - 1, MB[0]); }); }   // the step above throws its shadow on this one's top
  for (const s of [-1, 1]) { const x = cx + s * 56; img.rect(x - 4, 264, 9, 2, IR[2]); img.rect(x - 4, 264, 9, 1, IR[3]);
    for (let a = 0; a < 20; a++) { const th = a / 20 * Math.PI * 2, px = Math.round(x + Math.cos(th) * 2.6), py = Math.round(260.5 + Math.sin(th) * 3); img.px(px, py, IR[Math.cos(th) > 0.3 || Math.sin(th) < -0.5 ? 4 : 2]); } }
  // ---------------------------------------------------------------- the outcrop breaking through the upper west spandrel, ~170-215 px over the floor
  outcrop(img, wall, { cx: 58, cy: 96, R: 21, rock: 8, seed: 4, keep: (x, y) => outer(x, y) <= 0 && x >= cx - AIN && y > 57,
    planes: [[[[-9, 2], [-6, -5], [0, -8], [4, -4], [-1, 1]], 3], [[[0, -8], [7, -6], [9, 0], [4, -4]], 4], [[[-9, 2], [-1, 1], [4, -4], [9, 0], [6, 6], [-4, 7]], 2]],
    cracks: [[[44, 104, 0], [45, 104, 0], [46, 104, 0], [47, 104, 0], [47, 105, 1], [47, 106, 1], [47, 107, 1], [47, 108, 1], [48, 108, 0], [49, 108, 0], [50, 108, 0]],
             [[67, 86, 0], [68, 86, 0], [69, 86, 0], [70, 86, 0], [70, 85, 1], [70, 84, 1], [70, 83, 1], [71, 83, 0], [72, 83, 0], [73, 83, 0], [74, 83, 0]],
             [[54, 78, 1], [54, 79, 1], [54, 80, 1], [53, 80, 0], [52, 80, 0], [51, 80, 0], [51, 81, 1], [51, 82, 1], [51, 83, 1]]],
    shove: [64, 99, 10, 7], chips: [[69, 113], [72, 109], [64, 118]],
    main: [-2.62, 40, 9, 1], mainAt: [-2, -1], stubs: [[5, -3, -1.2, 11, 6, 0], [7, 3, -0.3, 8, 5, 1], [-6, 4, -2.95, 8, 5, 0]] });
  // ---------------------------------------------------------------- 6. age: cracks stepped down the joints from the breach and from the cornice
  crackJ(img, field, cx - 108, field.findIndex((C) => C.y + C.h > ring.yI + 2), 5, { x0: cx - AIN + 2, x1: cx - 95, keep: (x, y) => y > ring.yI && x > cx - AIN && x < cx - 93 && y < base });   // from under the breach down the west field's joints
  { const jx = cx + 100, path = []; for (let y = 31; y < 62; y++) path.push([jx, y, 1]); for (let x = jx; x < jx + 7; x++) path.push([x, 62, 0]); for (let y = 63; y < 72; y++) path.push([jx + 7, y, 1]);
    crackPath(img, path, { keep: (x, y) => outer(x, y) <= 0 });                                  // down the east joint through the cornice, the frieze and the frame
    for (const [x, y] of [[jx + 1, 31], [jx - 1, 50]]) { img.px(x, y, MB[0]); img.px(x + 1, y, MB[0]); img.px(x, y + 1, MB[0]); img.px(x + 1, y + 1, MB[3]); } }   // a chip where it breaks each moulding
  stain(img, [[cx - 100, 50, 22, 2], [cx + 60, 50, 16, 2]], { seed: 9 });
  // ---------------------------------------------------------------- 7-8. detail after the clean-up: ward-marks, nails, the lock
  done(img, 'magesrise shrine', (im) => {
    mark(im, FRZ[0] + 11, 43, 'twin', { glow: 1, worn: 0.2 }); mark(im, FRZ[1] + 11, 43, 'seal', { glow: 2, r: 3.6 }); mark(im, FRZ[2] + 11, 43, 'bar', { glow: 0, len: 8 });
    eyes.forEach(([x, y], k) => { if (k % 2 === 0) nail(im, x - 1, Math.round(y) - 1, k % 4 ? 1 : 0); });
    mark(im, cx, ring.top + 8, 'seal', { glow: 2, r: 4 });                                     // the keystone's ward
    const [lx, ly] = B.at(0.5, 0); padlock(im, Math.round(lx), Math.round(ly) + 3);             // the lock where the two lengths cross
    for (const s of [-1, 1]) for (const by of [hy + 3, hy + 9]) { const x = cx + s * 9; im.px(x, by, IR[4]); im.px(x + 1, by, IR[5]); im.px(x, by + 1, IR[2]); im.px(x + 1, by + 1, IR[3]); im.px(x, by + 2, IR[0]); }   // the straps' bolts: 2 x 2 heads, each with its shadow under it
  });
}

// ================================================================ bay A: the ward-window
// an ajimez: two horseshoe lights on a colonnette under the great arch, an eight-lobed rosette pierced in the tympanum.
// Its jambs go down to the floor; the sill is set back between them, unlit; the apron under it is recessed: nothing in it
// projects, so nothing reads as a ledge. Its ageing is kept quiet and even, since a room hangs it twice
function windowBay(img) {
  const cx = 80, floor = 256, sill = 206;
  const A = { cx, cy: 92, r: 44, drop: 22, depth: 12, n: 13, bead: 2 };
  const open = (x, y) => hsIn(x, y, A.cx, A.cy, A.r, A.drop), hwJ = Math.sqrt(A.r * A.r - A.drop * A.drop);
  const lights = [cx - 19, cx + 19].map((lx, k) => ({ cx: lx, cy: 113, r: 13.5, drop: 8, depth: 4, n: 9, bead: 1, k }));
  // the tympanum: dressed marble in the head of the arch, with the rosette's eight lobes pierced through it
  ablaq(img, cx - 46, 40, 92, 100, { b: 2, d: 2, seed: 19, in: (x, y) => open(x, y) > 0, chips: 0.1 });
  const oy = 72, lobe = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - oy; let d = 3.1 - Math.hypot(dx, dy); for (let k = 0; k < 8; k++) { const a = (k + 0.5) * Math.PI / 4; d = Math.max(d, 2.5 - Math.hypot(dx - Math.cos(a) * 7.3, dy - Math.sin(a) * 7.3)); } return d; };
  for (let y = oy - 13; y <= oy + 13; y++) for (let x = cx - 13; x <= cx + 13; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - oy, r = Math.hypot(dx, dy); if (r < 10.4 || r > 12.6) continue;   // the moulded ring the foils are cut in
    const Lo = (dx * LX + dy * LY) / r; img.px(x, y, ix(MB, r > 11.6 ? (Lo > 0.25 ? 3 : Lo < -0.3 ? 1 : 2) : (-Lo > 0.25 ? 3 : 1))); }
  for (let y = oy - 13; y <= oy + 13; y++) for (let x = cx - 13; x <= cx + 13; x++) { const d = lobe(x, y); if (d <= -1.5) continue;
    const dx = x + 0.5 - cx, dy = y + 0.5 - oy;
    if (d <= 0) { const n = [lobe(x + 1, y) - lobe(x - 1, y), lobe(x, y + 1) - lobe(x, y - 1)], l = Math.hypot(...n) || 1, f = -(n[0] * LX + n[1] * LY) / l; img.px(x, y, ix(MB, 2 + (f > 0.3 ? 1 : f < -0.3 ? -1 : 0))); continue; }   // the cusped edge, lit where it looks at the moon
    const hub = Math.hypot(dx, dy) < 3.2, moon = clamp(0.5 + dx / 20 - dy / 20);
    img.px(x, y, hub ? GV[2] : tone(GL, 0.08 + moon * 0.36)); }
  // the glass of each light: cold, the moon brightest on its upper east panes; before it 2 px tracery a step darker than
  // the wall, a column of ring-knots down the light's axis (the east light's half a knot lower), violet ward-glass in each ring
  for (const L of lights) { const Pk = 24, rr = 6.5, y0 = L.cy + 4 + L.k * 12, C = knots(Pk, 2, rr, L.cx, y0);
    for (let y = L.cy - L.r; y < sill; y++) for (let x = L.cx - 15; x < L.cx + 15; x++) { const d = hsIn(x, y, L.cx, L.cy, L.r, L.drop); if (d <= 0) continue;
      const q = C(x, y);
      if (q && !q.gap) { img.px(x, y, ix(MB, 1 + Math.max(0, bandTone(q)))); continue; }
      if (q) { img.px(x, y, MB[0]); continue; }
      const sh = C(Math.round(x + 1.5 * LX), Math.round(y + 1.5 * LY)) || d < 2.2;
      const X = x + 0.5 - L.cx, Y = y + 0.5 - y0, eye = Math.hypot(X, Y - Math.round(Y / Pk) * Pk) < rr - 1;   // the ring on the light's axis holds a ward-eye
      const moon = clamp(0.5 + (x + 0.5 - cx) / 90 - (y - 100) / 200), pane = hash(Math.floor((x + y) / 9), Math.floor((x - y + 4096) / 9), 7);
      let v = 0.12 + moon * 0.42 + (pane - 0.5) * 0.12 - (sh ? 0.18 : 0); if (y > sill - 24) v -= 0.08;
      img.px(x, y, eye ? GV[clamp(Math.round(1 + moon * 1.5 - (sh ? 1 : 0)), 0, 3)] : tone(GL, v)); } }
  for (const L of lights) horseshoe(img, { ...L, b: 2, d: 2, seed: 31 + L.cx, foot: sill });
  // the colonnette between the lights, its capital under their springing
  for (let y = 121; y < sill; y++) for (let i = -3; i < 3; i++) { const q = (i + 0.5) / 3; img.px(cx + i, y, ix(MB, q > 0.6 ? 2 : q > 0 ? 3 : q > -0.6 ? 2 : 1)); }
  moulding(img, cx, 116, [[6, 1, 'f'], [5, 2, 'r'], [3, 2, 'c']], MB, 1);
  // the sill, set back between the jambs: an unlit top, its face in the shadow of the lights over it; the apron under it
  // recessed, laid in the dark course and the pale but never lit
  for (let y = sill; y < sill + 5; y++) for (let x = Math.ceil(cx - hwJ); x < Math.floor(cx + hwJ); x++) img.px(x, y, ix(MB, y === sill ? 2 : y === sill + 4 ? 0 : 1));
  for (let y = sill - 4; y < sill + 5; y++) for (let i = -5; i < 5; i++) img.px(cx + i, y, ix(MB, i >= 3 ? 2 : i === -5 ? 0 : y === sill - 4 ? 2 : 1));   // the colonnette's base, standing on the sill and splitting it in two
  ablaq(img, Math.ceil(cx - hwJ), sill + 5, Math.floor(hwJ * 2), 288 - sill - 5, { seed: 17, first: 'dark', lit: false, b: 1, d: 1, chips: 0.06 });
  // the frame: the great arch's voussoirs, the jambs carried down to the floor and under it
  horseshoe(img, { ...A, b: 2, d: 2, seed: 13, foot: 288 });
  for (const s of [-1, 1]) moulding(img, cx + s * 46, A.cy + A.drop - 4, [[8, 2, 'f'], [7, 2, 'r']], MB, 1);   // the impost blocks
  stain(img, [[cx - 24, sill + 6, 14, 2], [cx + 22, sill + 6, 14, 2]], { seed: 2 });             // the sill's run-off, the same under each light
  done(img, 'magesrise bayA', (im) => { mark(im, cx, 41, 'twin', { glow: 1, worn: 0.15 }); });
}

// ================================================================ bay B: the ward-obelisk in a blind arch
// an unlit ward-lamp hung at (x, y) (its cap's top): a brass cap and finial, an iron cage of four bars, its glass dark with
// only the moon's glint on its upper east pane
function lamp(img, x, y) {
  moulding(img, x, y, [[1, 2, 'f'], [3, 1, 'r'], [5, 2, 'r'], [6, 1, 'f']], BZ, 2);
  for (let j = 0; j < 16; j++) for (let i = -6; i <= 5; i++) { const X = x + i, Y = y + 6 + j, bar = i === -6 || i === 5 || i === -2 || i === 1, rim = j === 0 || j === 15;
    let c; if (rim) c = IR[i > 0 ? 3 : 2]; else if (bar) c = IR[i === 5 ? 3 : i === 1 ? 2 : 1]; else c = IC[(i > 1 && j > 1 && j < 5) ? 3 : j > 10 ? 1 : i > 1 ? 2 : 1]; img.px(X, Y, c); }
  moulding(img, x, y + 22, [[5, 1, 'f'], [3, 2, 'r'], [1, 3, 'f']], BZ, 2);
}
function stoneBay(img) {
  const cx = 80, floor = 256;
  const A = { cx, cy: 100, r: 50, drop: 20, depth: 12, n: 15, bead: 2 };
  const open = (x, y) => hsIn(x, y, A.cx, A.cy, A.r, A.drop);
  const back = nicheBack(img, open, cx - 52, 48, 104, 288 - 48, { seed: 51 });
  const ring = horseshoe(img, { ...A, b: 2, d: 2, seed: 17, foot: 288 }), jamb = new Img(160, 288); horseshoe(jamb, { ...A, b: 2, d: 2, seed: 17, foot: 288 });
  for (const s of [-1, 1]) moulding(img, cx + s * 54, A.cy + A.drop - 4, [[9, 2, 'f'], [8, 2, 'r'], [7, 1, 'h']], MB, 1);   // the imposts, whole: the arch rests on them, not on the rock
  // the obelisk: a tapering shaft of ward-stone a step or two under the wall's own, its east face catching the moon, a
  // pyramidion capped in dull brass, two brass bands with the rain run down from them, a chip or two off its arrises, on
  // a stepped plinth; its shadow thrown down and west on the niche. The live mark on it carries it, not its stone
  const pb = floor - 14, top = 116, ob = new Img(160, 288), hwAt = (y) => lerp(9, 13, (y - top) / (pb - top));
  for (let y = top - 18; y < pb; y++) { const hw = y < top ? 9 * (y - (top - 18)) / 18 : hwAt(y); for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) ob.px(x, y, ON); }
  shade(img, (x, y) => !ob.a(x, y) && ob.a(x + 7, y - 9), 1, [cx - 40, top - 20, cx + 30, floor]);
  const bands = [top + 8, pb - 26];
  for (let y = top - 18; y < pb; y++) { const hw = y < top ? 9 * (y - (top - 18)) / 18 : hwAt(y), x0 = Math.floor(cx - hw), x1 = Math.ceil(cx + hw);
    for (let x = x0; x < x1; x++) { if (!ob.a(x, y)) continue; let t;
      if (y < top - 11) { img.px(x, y, BZ[x + 0.5 >= cx ? 3 : 2]); continue; }                  // the cap of dull brass
      if (y < top) t = x + 0.5 >= cx ? 3 : 1;                                                   // the pyramidion: its east facet looks at the moon
      else { const e = x1 - x; t = e <= 4 ? 2 : x === x0 ? 0 : 1; if (y === top) t += 1;
        if (bands.some((b) => y > b + 1 && y < b + 3 + Math.floor(hash(x, b, 3) * 9)) && hash(x, 7, 11) < 0.22) t -= 1; }   // rain run down from a band, here and there
      img.px(x, y, ix(MB, t)); }
    if (y >= top) img.px(Math.ceil(cx + hw) - 5, y, MB[1]); }                                 // the arris between the face and the east return
  for (const yb of bands) for (let x = cx - 14; x < cx + 14; x++) if (ob.a(x, yb)) { const e = (x - cx) / hwAt(yb); img.px(x, yb, BZ[e > 0.55 ? 4 : e > 0 ? 3 : 2]); img.px(x, yb + 1, BZ[e > 0.55 ? 3 : 2]); }
  for (const [x, y] of [[cx + 8, top + 40], [cx - 11, pb - 50], [cx + 10, pb - 12]]) { img.px(x, y, MB[0]); img.px(x + 1, y, MB[0]); img.px(x, y + 1, MB[0]); img.px(x + 1, y + 1, MB[2]); }   // chips off its arrises
  { let y = floor; [[22, 7], [17, 7]].forEach(([hw, h]) => { y -= h; for (let j = 0; j < h; j++) for (let x = cx - hw; x < cx + hw; x++) img.px(x, y + j, ix(MB, j === h - 1 || x === cx - hw ? 0 : x >= cx + hw - 2 ? 2 : 1)); }); }
  const ly = 64; lamp(img, cx, ly);
  // the outcrop breaking out of the west jamb under its impost (whole: the arch does not rest on the rock)
  outcrop(img, jamb, { cx: 26, cy: 138, R: 14, rock: 6, seed: 9, keep: (x, y) => y > A.cy + A.drop + 4 && x >= 3,
    planes: [[[[-7, 1], [-4, -5], [1, -6], [2, -2], [-2, 2]], 3], [[[1, -6], [6, -4], [7, 1], [2, -2]], 4], [[[-7, 1], [-2, 2], [2, -2], [7, 1], [4, 5], [-4, 5]], 2]],
    cracks: [[[17, 146, 0], [18, 146, 0], [19, 146, 0], [19, 147, 1], [19, 148, 1], [19, 149, 1], [20, 149, 0], [21, 149, 0]], [[33, 130, 1], [33, 129, 1], [34, 129, 0], [35, 129, 0], [36, 129, 0]]],
    shove: [30, 141, 6, 6], chips: [[22, 126]],
    main: [-2.55, 26, 8, 1], mainAt: [-1, -2], stubs: [[4, -2, -1.15, 9, 5, 0], [-5, 3, -2.9, 7, 4, 1]] });
  done(img, 'magesrise bayB', (im) => {
    // three marks of the obelisk's own, of uneven size and spacing: a spent bar, a twin rubbed nearly away, a live seal in a cut ring
    mark(im, cx - 1, top + 17, 'bar', { glow: 0, len: 6 });
    mark(im, cx - 1, top + 44, 'twin', { glow: 1, worn: 0.4 });
    mark(im, cx - 1, top + 82, 'rimmed', { glow: 2, r: 6 });
    mark(im, cx, ring.top + 8, 'seal', { glow: 1, r: 3.6 });                                    // the keystone's ward
    stars(im, [[cx + 31, 128], [cx + 36, 136], [cx + 30, 142], [cx + 35, 147]], [[0, 1], [1, 2], [2, 3]], { big: 1 });
    stars(im, [[cx - 36, 188], [cx - 30, 194], [cx - 37, 200]], [[0, 1], [1, 2]], { big: 0, live: false });
    // the lamp's chain, iron links touching, from an eye let into the keystone's foot
    const ey = ring.top + 15; for (const [i, j, c] of [[-1, 0, IR[2]], [0, 0, IR[3]], [1, 0, IR[3]], [-1, 1, IR[2]], [1, 1, IR[3]], [-1, 2, IR[2]], [0, 2, IR[2]], [1, 2, IR[3]]]) im.px(cx + i, ey + j, c);
    links(im, [[cx + 0.5, ey + 3], [cx + 0.5, ly]], IRC, { pitch: 3, a: 2, b: 1.6, see: true });
  });
}

// ================================================================ the pier: an ablaq column carrying a stone spirelet
// the column's drums of uneven height, the two stones brought within a step of each other (it is a column, not a sign);
// one drum carries an etched constellation; the capital carries a small octagonal spire of the same stone, crocketed
function pier(img) {
  const cx = 32, base = 288;
  // the spirelet: an octagonal spire, its east facets catching the moon, two moulded rings, crockets on its arrises, a knop
  const yA = 10, yB = 66, hb = 12;
  for (let y = yA; y < yB; y++) { const rho = hb * (y + 0.5 - yA) / (yB - yA); for (let x = Math.floor(cx - rho); x <= Math.ceil(cx + rho); x++) { const dx = x + 0.5 - cx; if (Math.abs(dx) > rho) continue;
    const q = dx / Math.max(0.6, rho); let t = q > 0.42 ? 3 : q > -0.42 ? 2 : 1; if (Math.abs(q - 0.42) * rho < 0.6) t = 3; if (Math.abs(q + 0.42) * rho < 0.6) t = 1;
    for (const yr of [30, 48]) { if (y === yr) t = Math.min(3, t + 1); else if (y === yr + 1) t = Math.max(0, t - 1); }
    img.px(x, y, ix(MB, t)); } }
  for (const y of [24, 38, 52]) { const rho = hb * (y + 0.5 - yA) / (yB - yA); for (const s of [-1, 1]) { const x = Math.round(cx + s * rho) + (s > 0 ? 0 : -1); img.px(x, y, ix(MB, s > 0 ? 3 : 1)); img.px(x + s, y, ix(MB, s > 0 ? 2 : 0)); img.px(x, y + 1, ix(MB, s > 0 ? 2 : 0)); } }   // crockets, a small curled leaf of stone on each arris
  for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j - 2) <= 3) img.px(cx + i, yA - 4 + j, ix(MB, i + (2 - j) > 1 ? 3 : i > 0 ? 2 : 1));   // the knop
  // its moulded foot on the capital
  for (let y = 56; y < 66; y++) for (let x = cx - 13; x < cx + 13; x++) { const j = y - 56, i = x - (cx - 13); if (j < 3 && i % 6 >= 4) continue;   // the notched ward-ring of the Rise's towers, at its foot
    const q = (x - cx + 0.5) / 13; let t = q > 0.72 ? 1 : q > 0.2 ? 3 : q > -0.4 ? 2 : 1; if (j === 0 || (j === 3 && i % 6 >= 4)) t += 1; if (j === 9) t -= 1;
    img.px(x, y, j === 7 || j === 8 ? BZ[q > 0.2 ? (j === 7 ? 4 : 3) : 2] : ix(MB, t)); }
  moulding(img, cx, 66, [[11, 2, 'r'], [13, 2, 'c'], [14, 4, 'f']], MB, 1);
  // the capital: an abacus, a block cut back to the round, a band of guilloche
  moulding(img, cx, 74, [[19, 3, 'f'], [17, 2, 'h']], MB, 1);
  for (let y = 79; y < 98; y++) { const j = y - 79, hw = Math.round(j < 10 ? 17 : lerp(17, 13, (j - 10) / 8)); for (let x = cx - hw; x < cx + hw; x++) { const q = (x - cx + 0.5) / hw; img.px(x, y, ix(MB, (q > 0.72 ? 1 : q > 0.2 ? 3 : q > -0.25 ? 2 : q > -0.65 ? 1 : 0))); } }
  guilloche(img, cx - 16, cx + 16, 85.5, { P: 10, a: 2.4, hw: 1.2, b: 2 });
  moulding(img, cx, 98, [[14, 2, 'r'], [13, 2, 'h']], MB, 1);
  // the shaft: drums of the two stones in turn, each its own height, the moon on its east flank
  const drums = []; for (let y = 102, k = 0; y < base - 26; k++) { const pale = k % 2 === 0, h = pale ? [15, 11, 17, 13, 12, 16, 14, 11, 15][(k >> 1) % 9] : [7, 5, 8, 6, 9, 5, 7][(k >> 1) % 7];
    const R = pale ? MB : DK; for (let j = 0; j < h && y + j < base - 26; j++) for (let x = cx - 13; x < cx + 13; x++) { const q = (x - cx + 0.5) / 13;
      img.px(x, y + j, ix(R, (pale ? (q > 0.75 ? 1 : q > 0.28 ? 3 : q > -0.18 ? 2 : q > -0.6 ? 1 : 0) : (q > 0.75 ? 2 : q > 0.28 ? 3 : q > -0.6 ? 2 : 1)) - (j === h - 1 ? 1 : 0))); }
    if (pale) drums.push([y, h]); y += h; }
  moulding(img, cx, base - 26, [[15, 2, 'h'], [18, 4, 'r'], [16, 2, 'h'], [20, 4, 'r'], [22, 14, 'f']], MB, 1);
  done(img, 'magesrise pier', (im) => {
    const [y1] = drums[1], [y4, h4] = drums[4];
    stars(im, [[cx - 7, y1 + 4], [cx + 1, y1 + 2], [cx + 7, y1 + 7], [cx + 2, y1 + 10]], [[0, 1], [1, 2], [1, 3]], { big: 1 });   // one constellation, all on one drum
    mark(im, cx + 1, y4 + (h4 >> 1), 'seal', { glow: 2, r: 3.4 });
  });
}

// ================================================================ the standards
// the device of the guard, woven: a warded tower (a cone of 13-15 px, a notched crown standing out on corbels, two slits
// and a door in its body) on a ground line; 'c' the cone (a darker thread), '#' the stone, 'g' the ground
const TOWER = [
  '..........c..........', '.........ccc.........', '.........ccc.........', '........ccccc........', '........ccccc........', '.......ccccccc.......',
  '.......ccccccc.......', '......ccccccccc......', '......ccccccccc......', '.....ccccccccccc.....', '.....ccccccccccc.....', '....ccccccccccccc....',
  '....ccccccccccccc....', '...ccccccccccccccc...', '.....................', '..##.###.###.###.##..', '..#################..', '..#################..',
  '...#.#.#.#.#.#.#.#...', '.....###########.....', '.....###########.....', '.....#####.#####.....', '.....#####.#####.....', '.....#####.#####.....',
  '.....###########.....', '.....###########.....', '.....###########.....', '.....#####.#####.....', '.....#####.#####.....', '.....#####.#####.....',
  '.....###########.....', '.....###########.....', '.....####...####.....', '.....###.....###.....', '.....###.....###.....', '.....###.....###.....',
  '....#############....', '.ggggggggggggggggggg.'];
// the ward-bell of the Rise's old colours: a canon, a shoulder, a waist, a flared lip, the clapper under it
const WBELL = [
  '.........###.........', '.........#.#.........', '........#####........', '......#########......', '.....###########.....', '.....###########.....',
  '.....###########.....', '.....###########.....', '.....###########.....', '.....###########.....', '....#############....', '....#############....',
  '...###############...', '...###############...', '..#################..', '.###################.', '#####################', '.....................',
  '.........###.........', '..........#..........'];
// the thread a device lays at (x, y) of the hanging, its top-left at (x0, y0): by the pixel (the cloth's own (u, v) slips
// a pixel at the seams between its quads), and shaded by the cloth's folds like every other thread
const devAt = (G, x, y, x0, y0) => { const r = G[y - y0]; return r && x >= x0 && x < x0 + r.length ? (r[x - x0] === '.' ? null : r[x - x0]) : null; };
// the rod: iron, a brass knop at each end, resting in two hooks driven into the wall over it
function rod(img, cx, ry) {
  for (let x = cx - 42; x <= cx + 42; x++) for (let j = 0; j < 3; j++) img.px(x, ry - 1 + j, IR[j === 0 ? 4 : j === 1 ? 3 : 1]);
  for (const s of [-1, 1]) { const x = cx + s * 44; for (let j = -3; j <= 3; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) <= 3) img.px(x + i, ry + j, BZ[i + j <= -1 ? 4 : i > 0 || j < 0 ? 3 : 2]); }
  for (const s of [-1, 1]) { const x = cx + s * 33;
    img.rect(x - 2, ry - 9, 5, 2, IR[2]); img.px(x + 2, ry - 9, IR[4]); img.px(x, ry - 9, IR[4]);   // the plate the hook is driven through
    for (let y = ry - 7; y < ry - 1; y++) { img.px(x, y, IR[3]); img.px(x + 1, y, IR[2]); }
    for (const [i, j, c] of [[-2, 0, IR[3]], [-2, 1, IR[2]], [-2, 2, IR[2]], [-1, 3, IR[2]], [0, 3, IR[3]], [1, 3, IR[3]], [2, 2, IR[4]], [2, 1, IR[3]]]) img.px(x + i, ry - 1 + j, c); }   // its crook under the rod
}
// cloth hung from the rod at row ry: the folds' crests 4-6 px and troughs 3-4, the side edges and the hem rippling with
// them; woven on a straight hem (so the device's threads run true), then cut to hem(u) and torn where o says
function hanging(img, o) {
  const cx = 48, ry = 10, hw = 31, n = 6, top = [], hem = [];
  for (let k = 0; k <= n; k++) { const u = k / n; top.push([cx - hw + u * 2 * hw, ry + 3 + (k % 2 ? 2 : 0)]); hem.push([cx - hw - 2 + u * (2 * hw + 4), o.len]); }
  const Fo = o.folds ?? 7, lean = o.lean ?? 0.12, ph = o.phase ?? 0;
  const m = cloth(img, top, hem, o.dye, { folds: Fo, depth: 0.34, base: 0.5, lean, rag: o.rag || 0, seed: o.seed, sway: 0.08, turn: 0.14, phase: ph });
  const wave = (u, v) => Math.sin((u * Fo + ph + v * lean + Math.sin(v * 5 + u * 3) * 0.08) * Math.PI * 2);
  for (let x = 0; x < img.w; x++) { const u = (x + 0.5 - (cx - hw - 2)) / (2 * hw + 4), yh = o.hem(clamp(u)); for (let y = Math.ceil(yh); y < img.h; y++) if (m.a(x, y)) { img.px(x, y, 0); m.px(x, y, 0); } }
  const H = o.len - ry - 3;
  for (let y = ry + 6; y < o.len; y++) { const v = (y - ry - 3) / H;                            // the side edges ripple: a crest at the edge stands out a pixel, a trough falls back
    for (const s of [-1, 1]) { let x = s < 0 ? 0 : img.w - 1; while (x >= 0 && x < img.w && !m.a(x, y)) x -= s; if (x < 0 || x >= img.w) continue; const w = wave(s < 0 ? 0 : 1, v);
      if (w > 0.5) { img.px(x + s, y, img.get(x, y)); m.px(x + s, y, ON); } else if (w < -0.6) { img.px(x, y, 0); m.px(x, y, 0); } } }
  for (let x = 0; x < img.w; x++) { let y = img.h - 1; while (y > 0 && !m.a(x, y)) y--; if (y < ry + 20) continue; const u = (x + 0.5 - (cx - hw - 2)) / (2 * hw + 4), w = wave(clamp(u), 1);   // and so does the hem
    if (w > 0.55) { img.px(x, y + 1, dn(img.get(x, y), 1)); m.px(x, y + 1, ON); } else if (w < -0.55) { img.px(x, y, 0); m.px(x, y, 0); } }
  for (let k = 0; k <= n; k++) { const x = Math.round(cx - hw + (k / n) * 2 * hw); if (k % 2 === 0) { img.rect(x - 1, ry + 1, 3, 3, BZ[3]); img.px(x + 1, ry + 1, BZ[4]); img.px(x, ry + 2, IR[0]); } }
  return m;
}
function standB(img) {
  // the guard's gonfalon: royal blue, a border of dull brass, the warded tower standing in a brass ward-ring riveted with
  // five nails (set where they fall, not round it like stars), three tails
  const field = [RY[0], RY[1], RY[1], RY[2], RY[3]], brass = [BZ[2], BZ[3], BZ[4]], silver = [MB[3], MB[4]], cone = [MB[2], MB[3]], ground = [BZ[2], BZ[3]];
  const len = 191, tx = 38, ty = 64, rcx = 48, rcy = ty + 19, RR = 23;
  const rivets = [-1.95, -0.85, 0.15, 2.35, 3.4].map((a) => [rcx + Math.cos(a) * RR, rcy + Math.sin(a) * RR]);
  const dye = (u, v, x, y) => { if (u < 0.06 || u > 0.94 || v < 0.04) return brass;
    const g = devAt(TOWER, x, y, tx, ty); if (g) return g === 'c' ? cone : g === 'g' ? ground : silver;
    if (rivets.some(([a, b]) => Math.abs(x + 0.5 - a) < 1.6 && Math.abs(y + 0.5 - b) < 1.6)) return [BZ[4], BZ[5]];
    if (Math.abs(Math.hypot(x + 0.5 - rcx, y + 0.5 - rcy) - RR) < 0.9) return ground;
    return v > 0.79 && v < 0.81 ? brass : field; };
  hanging(img, { dye, seed: 3, lean: 0.12, len, folds: 7, hem: (u) => len - Math.abs(((u * 3) % 1) - 0.5) * 2 * 26 });
  rod(img, 48, 10);
  done(img, 'magesrise stdB', null, { foot: true });
}
function standA(img) {
  // the Rise's old colours: faded violet barred with pale ablaq bands, the ward-bell; torn in tongues, a hole worn through,
  // threads hanging; the Duke's chain crossed over it from the rod's ends to grommets at its foot, locked where it
  // crosses, the grommets dragging the cloth into folds that run up toward the lock
  const field = [VI[0], VI[1], VI[1], VI[2], VI[3]], pale = [MB[1], MB[2], MB[3]], dark = [VI[0], VI[0], VI[1]], brass = [BZ[1], BZ[2], BZ[3]], bellR = [MB[2], MB[3]];
  const len = 182, bx0 = 38, by0 = 58;
  const bands = [[26, 31, pale], [31, 34, dark], [34, 38, pale], [150, 154, pale], [154, 157, dark], [157, 160, pale]];
  const dye = (u, v, x, y) => { if (u < 0.05 || u > 0.95 || v < 0.035) return brass; const g = devAt(WBELL, x, y, bx0, by0); if (g) return bellR;
    for (const [a, b, R] of bands) if (y >= a && y < b) return R; return field; };
  const tongues = (u) => { const T = [[0, 166], [0.1, 182], [0.2, 156], [0.36, 174], [0.47, 150], [0.62, 178], [0.73, 158], [0.88, 170], [1, 152]];   // unequal tongues, each torn on the slant
    for (let i = 1; i < T.length; i++) if (u <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (u - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return 152; };
  const m = hanging(img, { dye, seed: 9, lean: -0.15, len, folds: 6, phase: 0.3, hem: tongues });
  for (let y = 131; y < 140; y++) for (let x = 56; x < 63; x++) if (Math.hypot((x + 0.5 - 59.2) / 3.4, (y + 0.5 - 135.4) / 4.6) < 1 - hash(x, y, 4) * 0.25) { img.px(x, y, 0); m.px(x, y, 0); }   // a hole worn through
  for (const [x, l] of [[22, 3], [45, 2], [67, 4], [80, 2]]) { let y = img.h - 1; while (y > 0 && !m.a(x, y)) y--; for (let j = 1; j <= l; j++) img.px(x, y + j, j === l ? VI[0] : VI[1]); }   // threads hanging from the tears
  const a0 = [6, 13], a1 = [90, 13], f0 = [22, 146], f1 = [74, 146];
  const X = [lerp(a0[0], f1[0], (48 - a0[0]) / (f1[0] - a0[0])), lerp(a0[1], f1[1], (48 - a0[0]) / (f1[0] - a0[0]))];   // where the two lengths cross
  // the grommets' pull: folds that run from each grommet up toward the lock, deepest at the grommet
  for (const g of [f0, f1]) { const dx = X[0] - g[0], dy = X[1] - g[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    for (let y = Math.round(X[1]); y < g[1] + 6; y++) for (let x = 0; x < 96; x++) { if (!m.a(x, y)) continue; const px = x + 0.5 - g[0], py = y + 0.5 - g[1], s = px * ux + py * uy, t = -px * uy + py * ux;
      if (s < -2 || s > L * 0.7 || Math.abs(t) > 9 - s * 0.08) continue; const k = Math.sin(t * Math.PI * 2 / 5.5), fade = 1 - s / (L * 0.7);
      if (k > 0.55 && fade > 0.25) img.px(x, y, up(img.get(x, y), 1)); else if (k < -0.55 && fade > 0.15) img.px(x, y, dn(img.get(x, y), 1)); } }
  const sh = new Img(96, 202); links(sh, [a0, f1], CH); links(sh, [a1, f0], CH);
  shade(img, (x, y) => m.a(x, y) && !sh.a(x, y) && sh.a(x + 1, y - 2), 1);
  links(img, [a0, f1], CH, { phase: 0 }); links(img, [a1, f0], CH, { phase: 1 });
  for (const [x, y] of [f0, f1]) { for (let a = 0; a < 16; a++) { const th = a / 16 * Math.PI * 2; img.px(Math.round(x + Math.cos(th) * 2.5), Math.round(y + 2 + Math.sin(th) * 2.5), BZ[Math.cos(th) > 0.2 || Math.sin(th) < -0.5 ? 4 : 2]); } }   // the grommets
  rod(img, 48, 10);
  done(img, 'magesrise stdA', (im) => { padlock(im, Math.round(X[0]), Math.round(X[1]) + 3); }, { foot: true });
}

export default function panel({ N }) {
  cell(N, 'shrine', shrine); cell(N, 'bayA', windowBay); cell(N, 'bayB', stoneBay); cell(N, 'pier', pier); cell(N, 'stdA', standA); cell(N, 'stdB', standB);
}
panel.atelier = true;
