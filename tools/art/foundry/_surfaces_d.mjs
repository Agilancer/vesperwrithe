// The Foundry's surfaces, part D: the eight floors, every one in SECTION (row 0 the lit walking line, then what it is laid on; the game
// shows the top 32 rows, so that band is designed first). Means held under Straker's (57) so no floor outshines him; the walking line
// is never a rail or a picket at an even pitch (its joints and cracks fall at their own places).
import { H, IB, LF, CY, Cv, FB, FR, JT, GZ, GK, SB, SB2, SO, LO, STR, SD, BZ, VG, IR, OK, CC, RS, E, Z, hash, rng, field, blot, fit, clusters, bolt, grain, despeckle } from './_surfaces_kit.mjs';

// gritstone (the foundry's flags and chippings): plum-grey, lit to a moon grey on its top
// the dark earth bed under the glazed floor, and the cool black of charcoal fines
const EG = [E.bronze[0], E.earth[0], E.earth[1], E.lampstone[1], E.lampstone[2]], CD = [E.deep[0], H.leather[0], H.leather[1], Z.dirt[1], E.bark[3], Z.rag[2]];
const CB = [E.bark[0], Z.hair[0], E.lampstone[0], E.firestone[1]], PL = [E.bronze[0], Z.dirt[0], Z.dirt[1], Z.dirt[2]];
const GS = [E.bronze[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1], Z.gambeson[2]];
// dull cast bronze (pigs, spatter: brown, never gold), the pig bed's burnt sand, and the clay under the flags (brown, never red)
const DB = [E.bronze[0], E.bronze[1], H.hair[1], E.bronze[2], H.hair[2], H.hair[3]];
const IB2 = [E.bronze[0], Z.rag[0], H.glove[0], H.buzz[0], Z.fleshC[1], H.buzz[1], H.buzz[2]];
const CY2 = [E.bronze[0], Z.boot[0], Z.rag[0], H.buzz[0], Z.fleshC[1]];
const SD2 = [E.bronze[0], E.bark[1], E.deep[1], E.deep[2], E.bark[3], Z.dirt[2], E.bark[4], Z.dirt[3]];   // the pit's black facing sand
// the deeper rows set back a step (and another further down) so the lit top band reads first; then, as the other areas' floors do,
// the last row takes the walking row's colours so a deep run meets itself (the game shows only the top 32 rows: that row is never seen)
function sink(cv, y1 = 36) { cv.each((x, y) => { if (y >= y1) cv.add(x, y, -1); }); }   // a whole step: a part step would cut the fill's zones into blots
function endRow(im) { for (let x = 0; x < im.w; x++) im.d[(im.h - 1) * im.w + x] = im.d[x]; return im; }
const done = (cv, y1) => { sink(cv, y1); return endRow(despeckle(cv).img()); };
// grains: 2..3 px clusters a step lighter or darker over rows y0..y1
function grains(cv, y0, y1, n, seed, dark = 0.55, d = 1) { clusters(n, seed, cv.w, y1 - y0, (x, y, sh, r) => { const s = r() < dark ? -d : d; for (const [i, j] of sh.slice(0, 2 + (r() < 0.4 ? 1 : 0))) if (y + j < y1 - y0) cv.add(x + i, y0 + y + j, s); }); }
// a stone, bat, clod or lump of charcoal: a polygon of m corners round (cx, cy), lit along its upper-right rim and a little on its top
// facet, dark at its foot and west side, a contact shadow under it. Returns inside(x, y).
function stone(cv, cx, cy, rx, ry, R, b, seed, tag = 5, o = {}) {
  const r = rng(seed * 131 + 7), m = o.m ?? 5 + Math.floor(r() * 3), P = [], a0 = r() * 6.2832;
  for (let k = 0; k < m; k++) { const a = a0 + (k + (r() - 0.5) * 0.5) * 6.2832 / m, q = 0.75 + r() * 0.28; P.push([cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]); }
  const inside = (x, y) => { const px = x + 0.5, py = y + 0.5; let c = false; for (let i = 0, j = m - 1; i < m; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; } return c; };
  const top = cy - ry * 0.3;
  for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) { if (!inside(x, y)) continue;
    let t = b + (y < top ? (o.fl ?? 0.4) : 0);
    if (!inside(x, y - 1)) t += o.rim ?? 0.9; else if (!inside(x, y + 1)) t -= 1; else if (!inside(x - 1, y)) t -= 0.6; else if (!inside(x + 1, y)) t += 0.4;
    cv.set(x, y, R, t, tag); }
  if (o.shadow !== false) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) for (let y = Math.floor(cy - ry); y <= cy + ry + 1; y++) if (inside(x, y) && !inside(x, y + 1)) { cv.add(x, y + 1, -0.8); break; }
  return inside;
}
// stones packed into rows y0..y1: pick(r, k) -> { rx, ry, R, b, m? }; later ones overlap earlier ones, as a packed hardcore does
function packed(cv, y0, y1, n, seed, pick, tag = 5) { const r = rng(seed); for (let k = 0; k < n; k++) { const p = pick(r, k), cy = y0 + p.ry + r() * Math.max(1, y1 - y0 - 2 * p.ry); stone(cv, r() * cv.w, cy, p.rx, p.ry, p.R, p.b, seed * 50 + k, tag, p); } }
// beds of laid sand: bedding lines waving across at their own spacing, broken into lengths (a dark line, a lit one under it), and
// cross-bedding (short slanting lines) inside some beds
function beds(cv, y0, y1, seed, o = {}) {
  const r = rng(seed), W = cv.w, T = 6.2832 / W; let y = y0;
  while (y < y1) { const h = (o.min ?? 5) + Math.floor(r() * (o.span ?? 6)), ph = r() * 6, f = 1 + Math.floor(r() * 2); let x = Math.floor(r() * W);
    const xe = x + W; while (x < xe) { const L = 14 + Math.floor(r() * 30); for (let i = 0; i < L && x + i < xe; i++) { const yy = y + Math.round(Math.sin((x + i) * T * f + ph) * 1.4); if (yy >= y1) continue; cv.add(x + i, yy, -0.8); cv.add(x + i, yy + 1, 0.4); } x += L + 3 + Math.floor(r() * 9); }
    if (o.cross && r() < 0.6) { let cx = Math.floor(r() * W); for (let q = 0; q < 3 + Math.floor(r() * 3); q++) { const len = 3 + Math.floor(r() * Math.min(4, h - 2)); for (let s = 0; s < len; s++) if (y + 2 + s < y1) cv.add(cx + s * 2, y + 2 + s, -0.6), cv.add(cx + s * 2 + 1, y + 2 + s, -0.6); cx += 7 + Math.floor(r() * 9); } }
    y += h; }
}
// the crust's walking line: rows of tones (row 0 lit, never broken), polish where feet run (lighter lengths on row 0), and crazing
// cracks down through rows 1..d at their own spacing (never an even pitch)
function crust(cv, R, tones, seed, o = {}) {
  const W = cv.w, r = rng(seed); tones.forEach((t, y) => { for (let x = 0; x < W; x++) cv.set(x, y, R, typeof t === 'function' ? t(x) : t, 2); });
  let x = Math.floor(r() * 10); while (x < W) { const L = 6 + Math.floor(r() * 20); for (let i = 0; i < L; i++) cv.add(x + i, 0, o.polish ?? 0.6); x += L + 8 + Math.floor(r() * 18); }
  if (o.cracks) { x = Math.floor(r() * 12); while (x < W) { const d = 1 + Math.floor(r() * (o.cracks)); for (let j = 1; j <= d; j++) cv.add(x + (j > 2 && r() < 0.4 ? 1 : 0), j, -1.2); x += 9 + Math.floor(r() * 21); } }
}

export const ITEMS = [
  // 12. casting-pit sand (128): a trodden crust crazed at its own places; under it the black facing sand, the runner channels of old
  // casts cut in it and filled with spent sand (a pale baked skin round each), a dull runner offcut left in one; below, the backing
  // sand rammed in flat lenses, a broken core or two in it. Sand only: dark, never orange.
  { k: 'fo_floor_pit_sand', title: 'Casting-pit sand (128): trodden crust, filled runner channels in section, rammed backing sand', kind: 'floor', paint() {
    const S = 128, cv = new Cv(S), r = rng(111), F = field(112, S, 5, 3, 2);
    const fl = (x) => 22 + Math.round(F(x, 0) * 5);
    cv.each((x, y) => cv.set(x, y, SD2, y < fl(x) ? 2 + F(x, y * 3) * 0.3 : 4 + F(x, y) * 0.4, 1));
    for (let x = 0; x < S; x++) { cv.add(x, fl(x), -0.8); cv.add(x, fl(x) + 1, 0.5); }
    // the backing sand rammed in flat lenses, each a half step off its neighbours, lit along its top
    for (let k = 0; k < 34; k++) { const cx = r() * S, cy = 30 + r() * 94, rx = 8 + Math.floor(r() * 14), ry = 2 + Math.floor(r() * 3), d = r() < 0.5 ? -0.6 : 0.5;
      blot(cx, cy, rx, ry, k, (x, y, e, dx, dy) => cv.add(x, y, d + (e > 0.7 && dy < 0 ? 0.5 : e > 0.7 && dy > 0 ? -0.4 : 0)), 0.25); }
    // broken cores (sand baked hard: pale, angular) and a few cinders
    packed(cv, 34, 120, 8, 115, (rr) => ({ rx: 2.5 + rr() * 3, ry: 1.6 + rr() * 1.6, R: GS, b: 4, m: 4 + Math.floor(rr() * 2) }));
    packed(cv, 30, 120, 6, 116, (rr) => ({ rx: 1.5 + rr(), ry: 1.2 + rr() * 0.6, R: CC, b: 1.6, rim: 0.6 }));
    grains(cv, 4, 30, 150, 113, 0.6); grains(cv, 30, S - 1, 320, 114, 0.5);
    // the runner channels in section: U-cuts under the crust, a pale baked skin, spent sand in them; one holds a runner offcut
    for (const [cx, w, d, held] of [[61, 16, 11, true], [107, 8, 5, false]]) {
      const inside = (x, y) => { const u = (x + 0.5 - cx) / (w / 2), v = (y - 4) / d; return v >= 0 && v < 1 && u * u + v * v < 1; };
      for (let y = 4; y < 4 + d + 2; y++) for (let x = cx - w; x < cx + w; x++) { if (inside(x, y)) cv.set(x, y, LO, 2 + (hash(x >> 1, y >> 1, cx) < 0.3 ? -0.8 : 0), 3);
        else if (inside(x, y - 1) || inside(x - 1, y) || inside(x + 1, y)) cv.set(x, y, GS, 2.2, 3); }
      if (held) cv.rect(cx - 3, 4 + d - 5, 7, 4, BZ, (i, j) => 1.8 + (j === 0 ? 1 : 0) + (i === 6 ? 0.6 : 0) - (j === 3 ? 0.8 : 0) - (i === 0 ? 0.6 : 0), 4); }
    crust(cv, SD2, [5.4, 4.4, 3.4, (x) => 1.8 + (F(x, 9) > 0.3 ? 0.6 : 0)], 117, { cracks: 3 });
    return done(cv);
  } },

  // 13. heat-glazed firebrick floor: square quarries laid flat, the top layer buff and worn at its arrises, glazed in patches where
  // hot metal ran (a dull glassy brown with a cool sheen); under it the floor it was laid over, older and sooted, and under that the
  // oldest, black-glazed and broken; a hardcore of brick bats below. Layers in sand beds.
  { k: 'fo_floor_glazed_brick', title: 'Heat-glazed firebrick floor: three floors laid one over another, glazed patches, bat hardcore', kind: 'floor', paint() {
    const S = 64, cv = new Cv(S);
    cv.each((x, y) => cv.set(x, y, EG, 2, 1));
    packed(cv, 22, 62, 40, 122, (rr) => ({ rx: 2.5 + rr() * 3, ry: 1.6 + rr() * 1.6, R: rr() < 0.4 ? FR : rr() < 0.6 ? SB : FB, b: 1.8 + rr() * 0.8, m: 4 + Math.floor(rr() * 3) }));
    grains(cv, 22, 63, 40, 124, 0.5);
    const layer = (y0, th, seed, age) => { const ws = fit(S, (k, q) => 12 + Math.floor(q * 11), seed, 9); let x = -Math.floor(hash(seed, 1, 2) * 10);
      ws.forEach((w, k) => { const q = hash(k, seed, 3), R = age === 0 ? (q < 0.3 ? FR : FB) : age === 1 ? (q < 0.5 ? SB : SB2) : (q < 0.6 ? GK : SB2), b = age === 0 ? 3 : R === GK ? 2 : 2.6;
        const gl = age === 0 && hash(k, seed, 4) < 0.4, gone = age === 2 && hash(k, seed, 6) < 0.3;
        for (let i = 0; i < w; i++) for (let j = 0; j < th; j++) { const X = x + i, Y = y0 + j;
          if (i === 0) { cv.set(X, Y, JT, j === 0 ? 1 : 1.6, 2); continue; }
          if (gone) { cv.set(X, Y, EG, 1.6 + (hash(X >> 1, Y, 5) < 0.3 ? 0.8 : 0), 2); continue; }
          let t = b + (j === 0 ? 1.4 : j === 1 ? 0.5 : j === th - 1 ? -0.8 : 0) + (i === w - 1 && j > 0 ? 0.5 : 0);
          if ((i === 1 || i === w - 1) && j === 0) t -= 1.2;
          if (gl && j < 2 && i > 1 && i < w - 1) { cv.set(X, Y, GZ, j === 0 ? 3.4 : 2.2, 3); continue; }
          cv.set(X, Y, R, t, 3); }
        if (gl) { const sx = x + 3 + Math.floor(hash(k, seed, 5) * Math.max(1, w - 7)); cv.set(sx, y0, GZ, 5, 3); cv.set(sx + 1, y0, GZ, 5, 3); }
        x += w; }); };
    layer(14, 6, 131, 2); for (let x = 0; x < S; x++) { cv.set(x, 20, EG, 1.2, 2); cv.set(x, 21, EG, 2.6, 2); }
    layer(7, 6, 127, 1); for (let x = 0; x < S; x++) cv.set(x, 13, EG, 1.4, 2);
    layer(0, 6, 123, 0); for (let x = 0; x < S; x++) cv.set(x, 6, EG, 1.2, 2);
    clusters(14, 129, S, 4, (x, y) => { if (cv.tg(x, y + 1) === 3 && cv.ramp(x, y + 1) !== GZ && cv.tg(x + 1, y + 1) === 3) { cv.add(x, y + 1, -1.4); cv.add(x + 1, y + 1, -1.4); } });   // iron spots in the faces
    return done(cv, 34);
  } },

  // 14. loam-trodden earth: a hard crust polished by feet, thin trodden laminations under it, compacted loam with straw and grit; lower
  // down the clods it was dug from, packed with a few brick bats
  { k: 'fo_floor_loam_earth', title: 'Loam-trodden earth: a foot-polished crust, trodden laminations, straw and grit, clods below', kind: 'floor', paint() {
    const S = 64, cv = new Cv(S), r = rng(141), T = 6.2832 / S, F = field(142, S, 4, 3, 3);
    cv.each((x, y) => cv.set(x, y, LF, y < 22 ? 3 + F(x, y) * 0.4 : 2, 1));
    packed(cv, 22, 62, 30, 145, (rr) => rr() < 0.15 ? { rx: 2.5 + rr() * 2, ry: 1.6 + rr(), R: FR, b: 1.8, m: 4 } : { rx: 3 + rr() * 4, ry: 2 + rr() * 2, R: LF, b: 2.6 + rr() * 0.8, fl: 0.6 });
    for (const [y0, ph] of [[5, 0], [8, 1.3], [12, 2.1], [16, 0.7]]) { let x = Math.floor(r() * 9); while (x < S) { const L = 9 + Math.floor(r() * 18); for (let i = 0; i < L; i++) { const y = y0 + Math.round(Math.sin((x + i) * T * 2 + ph)); cv.add(x + i, y, 0.6); cv.add(x + i, y + 1, -0.6); } x += L + 4 + Math.floor(r() * 8); } }
    clusters(18, 143, S, 54, (x, y, sh, rr) => { const L = 2 + Math.floor(rr() * 3), yy = 5 + y; for (let i = 0; i < L; i++) cv.set(x + i, yy, STR, i === L - 1 ? 1 : 2, 6); cv.add(x, yy + 1, -0.6); });
    packed(cv, 5, 20, 8, 146, (rr) => ({ rx: 1.2 + rr() * 0.8, ry: 1 + rr() * 0.5, R: GS, b: 2.6, rim: 0.8 }));
    grains(cv, 4, 22, 50, 147, 0.5);
    crust(cv, LF, [5.2, 4.2, 3.4, 2.2], 148, { cracks: 2, polish: 0.8 });
    return done(cv, 34);
  } },

  // 15. a pig bed (128): the floor where pigs were cast in open sand. Under the crust the pigs' impressions in section, refilled with
  // loose paler sand inside a scorched skin, one still holding its pig flush with the floor (dull bronze); below, the sand laid in
  // beds, cross-bedded where it was barrowed in, scraps of old casts buried in it
  { k: 'fo_floor_ingot_bed', title: 'Pig bed (128): pigs lying in their sand beds in section, each its own length, raked sand below', kind: 'floor', paint() {
    const S = 128, cv = new Cv(S), F = field(152, S, 5, 3, 3), r = rng(151);
    cv.each((x, y) => cv.set(x, y, IB2, 3 + F(x, y) * 0.3, 1));
    beds(cv, 22, S - 2, 153, { cross: true });
    // raked sand: 2..4 px clusters a step up or down, densest under the crust where the rake went
    clusters(220, 156, S, S - 4, (x, y, sh, rr) => { const d = rr() < 0.5 ? -1 : 1; for (const [i, j] of sh) cv.add(x + i, y + 3 + j, d); });
    packed(cv, 30, 124, 5, 155, (rr) => ({ rx: 2.5 + rr() * 2.5, ry: 1.6 + rr(), R: IB2, b: 1.4, m: 5 }));
    // the pigs in section: long trapezoids (the mould's sides splay, so the top is longest) under the crust, each its own length and
    // depth, a scorched skin of sand round each; two older ones lying deeper, end-on, their fronts gone green
    const pig = (x0, y0, L, h, b, tag) => { for (let j = -1; j <= h; j++) { const inset = Math.max(0, Math.round(j * 0.7)); for (let i = inset - 1; i <= L - inset; i++) { const X = x0 + i, Y = y0 + j;
        if (j < 0 || j === h || i === inset - 1 || i === L - inset) { if (cv.tg(X, Y) !== tag) cv.set(X, Y, Z.dirt, 1, 7); continue; }
        cv.set(X, Y, DB, b + (j === 0 ? 1 : j === h - 1 ? -0.8 : 0) + (i === L - inset - 1 ? 0.6 : i === inset ? -0.6 : 0) + (j > 0 && hash(X >> 1, Y, tag) < 0.12 ? -0.8 : 0), tag); } } };
    [[6, 4, 27, 5], [47, 5, 22, 5], [83, 4, 31, 6]].forEach(([x, y, L, h], k) => pig(x, y, L, h, 3 + (k === 1 ? -0.3 : 0), 10 + k));
    for (const [x, y] of [[33, 15], [118, 17]]) { pig(x, y, 7, 6, 2.4, 20 + x); for (let j = 1; j < 4; j++) cv.set(x + 1, y + j, VG, 1.4, 20 + x); }
    crust(cv, IB2, [5.4, 4.4, 3.4], 157, { cracks: 2 });
    return done(cv);
  } },

  // 16. old bronze spatter on the foundry's gritstone flags: flags 7 thick at their own lengths, worn rounded at the joints, splashed
  // where metal was spilt (dull brown crowns with satellite drops flicked one way, in two or three clusters, never gold dots); a sand
  // bed, then clay full of broken stuff
  { k: 'fo_floor_spatter', title: 'Gritstone flags of their own widths, solidified bronze spatter in blobs, on sand over clay (128)', kind: 'floor', paint() {
    const S = 128, cv = new Cv(S), r = rng(161), F = field(162, S, 4, 3, 3);
    cv.each((x, y) => cv.set(x, y, CY2, 2 + F(x, y) * 0.3, 1));
    packed(cv, 11, 124, 60, 164, (rr) => { const q = rr(); return q < 0.4 ? { rx: 2 + rr() * 3, ry: 1.4 + rr() * 1.4, R: GS, b: 2.4, m: 4 + Math.floor(rr() * 2) } : q < 0.6 ? { rx: 2 + rr() * 2, ry: 1.5 + rr(), R: FR, b: 1.8, m: 4 } : { rx: 3 + rr() * 3, ry: 2 + rr() * 1.5, R: CY2, b: 2.8 }; });
    grains(cv, 10, S - 1, 120, 165, 0.5);
    for (let x = 0; x < S; x++) { cv.set(x, 7, SD, 1.2, 2); cv.set(x, 8, SD, 3, 2); cv.set(x, 9, SD, 2.4, 2); cv.set(x, 10, CY2, 1.4, 2); }
    const ws = [21, 37, 18, 29, 23]; let x = -7; const joints = [];
    ws.forEach((w, k) => { const b = 3.4 + (hash(k, 1, 6) - 0.5) * 0.8; joints.push(x); for (let i = 0; i < w; i++) for (let j = 0; j < 7; j++) { const X = x + i;
      if (i === 0) { cv.set(X, j, SD, j < 2 ? 2 : 1, 2); continue; }
      let t = b + (j === 0 ? 1.8 : j === 1 ? 0.8 : j === 6 ? -1 : 0) + (i === w - 1 && j > 1 ? 0.6 : 0); if ((i === 1 || i === w - 1) && j === 0) t -= 1.4; if (i === 1 && j === 1) t -= 0.8;
      cv.set(X, j, GS, t, 3); } x += w; });
    grains(cv, 2, 6, 24, 166, 0.6);
    // bronze that ran into two of the joints and set there: a wedge filling the joint, lit at its top
    for (const k of [1, 3]) { const jx = joints[k]; for (let j = 0; j < 6; j++) { const w = j < 2 ? 3 : j < 4 ? 2 : 1; for (let i = 0; i < w; i++) cv.set(jx - (w > 1 ? 1 : 0) + i, j + 1, DB, 3 + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.5 : 0), 6); } }
    // splashes pressed into the flags' faces: a crown 3..5 px across with drops flicked one way, every blob 2 px or more
    for (const [cx, cy, n, dir] of [[14, 2, 3, 1], [57, 3, 4, -1], [93, 2, 2, 1], [116, 4, 3, -1]]) { const cw = 3 + Math.floor(r() * 3);
      for (let i = 0; i < cw; i++) { cv.set(cx + i, cy, DB, 3.6 + (i === cw - 1 ? 0.6 : 0), 6); if (i > 0 && i < cw - 1) cv.set(cx + i, cy + 1, DB, 2.6, 6); }
      for (let q = 0; q < n; q++) { const dx = dir * (cw + 1 + Math.floor(r() * 6)) + (dir < 0 ? -1 : 0), dy = Math.floor(r() * 3) - 1, yy = Math.max(1, Math.min(5, cy + dy)); cv.set(cx + dx, yy, DB, 3.4, 6); cv.set(cx + dx + 1, yy, DB, 3, 6); if (r() < 0.4) cv.set(cx + dx, yy + 1, DB, 2.4, 6); } }
    return done(cv, 34);
  } },

  // 17. a crane-rail floor (128): the travelling crane's floor rail seen along its length, its head flush with the floor (the walking
  // line), web and foot under it, spiked through its foot into a longitudinal oak timber, fishplates over two of its joints (unequal
  // lengths of rail); gritstone chippings packed in sand under the timber
  { k: 'fo_floor_crane_rail', title: 'Crane-rail floor (128): an iron rail on a longitudinal oak timber, chippings ballast below', kind: 'floor', paint() {
    const S = 128, cv = new Cv(S), F = field(172, S, 5, 3, 3);
    cv.each((x, y) => cv.set(x, y, CB, 2 + F(x, y) * 0.4, 1));
    packed(cv, 22, 125, 80, 174, (rr) => ({ rx: 2 + rr() * 2.4, ry: 1.5 + rr() * 1.4, R: rr() < 0.85 ? GS : CC, b: 3.2 + rr() * 0.6, m: 4 + Math.floor(rr() * 3) }));
    grains(cv, 21, S - 1, 160, 175, 0.5);
    for (let x = 0; x < S; x++) { [4, 3.2, 2.6, 1.6].forEach((t, j) => cv.set(x, j, IR, t, 2)); [1.4, 1.2, 1.2].forEach((t, j) => cv.set(x, 4 + j, IR, t, 2)); cv.set(x, 7, IR, 2.8, 2); cv.set(x, 8, IR, 1.4, 2); }
    for (let x = 0; x < S; x++) cv.add(x, 0, hash(x >> 3, 0, 176) < 0.3 ? 0.6 : 0);
    for (const jx of [27, 98]) { for (let j = 0; j < 9; j++) cv.set(jx, j, SO, 0, 2); cv.rect(jx - 6, 3, 13, 4, IR, (i, j) => 2.4 + (j === 0 ? 1 : 0) - (j === 3 ? 0.8 : 0) + (i === 12 ? 0.6 : 0), 3); bolt(cv, jx - 4, 4, IR, 3.2); bolt(cv, jx + 3, 4, IR, 3.2); }
    for (let x = 0; x < S; x++) for (let j = 9; j < 20; j++) cv.set(x, j, OK, 2.6 + (j === 9 ? 0.8 : j === 19 ? -1.2 : 0), 4);
    grain(cv, 0, 10, S, 9, 'h', OK, 173, { d: -0.8, knots: 2, checks: 2, pitch: 3 });
    for (const sx of [8, 39, 61, 85, 117]) { cv.set(sx, 7, IR, 4, 5); cv.set(sx + 1, 7, IR, 3, 5); cv.set(sx, 8, IR, 2.4, 5); cv.set(sx, 9, IR, 2, 5); cv.set(sx, 10, IR, 1.6, 5); for (let j = 11; j < 14; j++) cv.set(sx, j, RS, 2, 5); }
    for (let x = 0; x < S; x++) cv.add(x, 20, -1);
    return done(cv, 40);
  } },

  // 18. charcoal and sand: the floor by the furnaces, sand trodden full of charcoal: a crust, then blocky lumps of charcoal (black, split
  // along the wood's grain, a cool sheen on their top edges) packed in sand and dust, densest near the top where feet ground them in
  { k: 'fo_floor_charcoal', title: 'Charcoal and sand: a trodden crust over blocky charcoal lumps packed in sand', kind: 'floor', paint() {
    const S = 64, cv = new Cv(S), F = field(182, S, 4, 3, 3), r = rng(181);
    cv.each((x, y) => cv.set(x, y, CD, 3 + F(x, y) * 0.4, 1));
    beds(cv, 26, 62, 184, { min: 6, span: 6 });
    for (let k = 0; k < 30; k++) { const y = 5 + Math.pow(r(), 1.5) * 56, rx = 1.8 + r() * 3, ry = 1.3 + r() * 1.8, cx = r() * S;
      const ins = stone(cv, cx, y, rx, ry, CC, 1.6, k + 900, 6, { m: 4 + Math.floor(r() * 2), fl: 0, rim: 0.8 });
      if (rx > 3) { const gy = Math.round(y); for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (ins(x, gy) && ins(x - 1, gy) && ins(x + 1, gy)) { cv.add(x, gy, -0.8); } } }
    grains(cv, 3, S - 1, 110, 183, 0.6);
    crust(cv, CD, [5.4, 4.4, (x) => 3.2 + (F(x, 3) > 0.3 ? 0.5 : 0), 1.8], 185, { cracks: 2 });
    for (let x = 0; x < S; x++) if (hash(x >> 2, 3, 186) < 0.4) cv.set(x, 3, CC, 1.6, 2);
    return done(cv, 34);
  } },

  // 19. a pit cover: heavy oak planks laid along over the pit, butted at their own places and strapped with iron over the butts, on
  // joists seen end-on; under them the dark of the pit, its loam side shored with a board or two far down
  { k: 'fo_floor_pit_cover', title: 'Pit cover (128): oak planks strapped with iron on end-on joists at their own places, the shored pit under', kind: 'floor', paint() {
    const S = 128, cv = new Cv(S), F = field(192, S, 4, 3, 3);
    cv.each((x, y) => cv.set(x, y, y < 26 ? SO : PL, y < 26 ? 0.4 + (y > 20 ? 0.5 : 0) : 1 + F(x, y) * 0.3, 1));
    // the shoring far down: two boards up the pit's loam side, only their faces (their tops are lost in the dark)
    for (const [bx, bw] of [[14, 7], [99, 6]]) for (let y = 40; y < S - 1; y++) for (let i = 0; i < bw; i++) cv.set(bx + i, y, OK, 1 + (i === bw - 1 ? 0.6 : 0), 7);
    for (let x = 0; x < S; x++) { cv.add(x, 26, -0.6); cv.add(x, 27, -0.4); }
    for (let x = 0; x < S; x++) for (let j = 0; j < 7; j++) cv.set(x, j, OK, 3 + (j === 0 ? 1.4 : j === 1 ? 0.5 : j === 6 ? -1.2 : 0), 2);
    grain(cv, 0, 1, S, 5, 'h', OK, 191, { d: -0.8, knots: 2, checks: 3, pitch: 2 });
    for (const bx of [27, 93]) { for (let j = 0; j < 7; j++) cv.set(bx, j, OK, j === 0 ? 2.4 : 1, 2); cv.set(bx + 1, 0, OK, 3.6, 2); }
    for (const [bx, bw] of [[24, 6], [90, 7]]) { cv.rect(bx, 0, bw, 7, IR, (i, j) => 2.4 + (j === 0 ? 1.4 : 0) + (i === bw - 1 ? 0.6 : 0) - (i === 0 ? 0.6 : 0), 3); bolt(cv, bx + 1, 2, IR, 3.4); for (let j = 7; j < 10; j++) cv.set(bx + 2, j, RS, 1.6, 3); }
    // the joists end-on: plain end grain, its lit upper-east edge, a shake, each its own size and place
    for (const [jx, jw, jh] of [[5, 8, 10], [41, 9, 11], [68, 8, 9], [106, 10, 10]]) { for (let i = 0; i < jw; i++) for (let j = 0; j < jh; j++) cv.set(jx + i, 7 + j, OK, 2.2 + (j === 0 ? -0.8 : 0) + (i === jw - 1 ? 0.8 : i === 0 ? -0.8 : 0) - (j === jh - 1 ? 0.8 : 0), 4);
      cv.add(jx + 3, 9 + (jx % 3), -1); cv.add(jx + 3, 10 + (jx % 3), -1);
      for (let j = 7 + jh; j < 24; j++) for (let i = 0; i < jw; i++) cv.add(jx + i - 1, j, -0.4); }
    for (let x = 0; x < S; x++) cv.add(x, 7, -0.6);
    // over each joist a plank butts: the joint dark, the next plank's end lit where it catches the light
    for (const [jx, jw] of [[5, 8], [41, 9], [68, 8], [106, 10]]) { const bx = jx + Math.floor(jw / 2); for (let j = 0; j < 7; j++) { cv.set(bx, j, OK, j === 0 ? 2 : 0.8, 2); cv.set(bx + 1, j, OK, j === 0 ? 5 : j === 6 ? 2.6 : 4.2, 2); } }
    return done(cv, 44);
  } },
];
