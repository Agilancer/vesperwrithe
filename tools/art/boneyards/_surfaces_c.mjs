// The Bone Yards surfaces, part C: the eight floors (roster in _surfaces_a.mjs). A floor is the ground in section: row 0 is the
// walking line (lit, quiet), the top 32 rows are what a room shows, and the rest carries on down and wraps.
//  by_turf_rows | by_fresh_clay | by_pyre_bed | by_gravel_walk | by_ledger_floor | by_duckboards | by_yew_litter | by_sunken_graves
import { shade, P, G, idx, hash, lift, field, mkI, fit, nodule, flintTone, pebble, root, spray, tagSet, tagAt, ST, DP, LM, BN, EA, DT, GR, LF, RU, WD, AS, IR, BK, HL, SK, E } from './_surfaces_kit.mjs';

const W = E.water;
// laminated ground: R at tone b, short 5..9 px streaks of +-1 laid along the beds (sediment), never single pixels
function beds(im, y0, y1, R, b, seed, o = {}) {
  const S = im.w; for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) { const L = y % 3 ? 8 : 4, q = hash(Math.floor((((x + y * 5) % S) + S) % S / L), y, seed); P(im, x, y, idx(R, b + (q < (o.lo ?? 0.2) ? -0.8 : q > (o.hi ?? 0.86) ? 0.8 : 0) + (o.f ? o.f(x, y) : 0))); }
}
// a floor tiles downward too: its last row takes the walking row's colours, so a deep run of it meets itself (a buried surface)
export function rebase(im) { const S = im.w; for (let x = 0; x < S; x++) P(im, x, S - 1, G(im, x, 0)); return im; }
// grave backfill: the dug earth thrown back, lumps of clay and humus in soft 4..9 px blobs (a periodic field), a few chalk lumps
function backfill(im, x0, x1, y0, y1, seed, o = {}) {
  const F = field(seed, im.w, 7, 9), F2 = field(seed + 5, im.w, 5, 6);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (o.inside && !o.inside(x, y)) continue; const f = F(x, y * 1.4), g = F2(x * 1.3, y);
    P(im, x, y, f > 0.32 ? idx(EA, 2.8 + (g > 0.3 ? 0.6 : 0)) : f < -0.3 ? idx(DT, 1.1) : idx(DT, 1.9 + (g < -0.35 ? -0.5 : 0))); }
  for (let k = 0; k < (o.n ?? 8); k++) { const x = x0 + 2 + Math.floor(hash(k, 1, seed) * (x1 - x0 - 7)), y = y0 + 3 + Math.floor(hash(k, 2, seed) * (y1 - y0 - 8)); if (o.inside && !o.inside(x + 2, y + 1)) continue; pebble(im, x, y, 3 + Math.floor(hash(k, 3, seed) * 3), 2, BN, 0.9); }
}
// the front of a turf, side-on: grass tips lit in clusters on row 0, three greens down to a root mat; shaggy lifts the tussocks
function turfFront(im, seed, o = {}) {
  const S = im.w, d = o.depth ?? 4;
  for (let x = 0; x < S; x++) { const cl = hash(x >> 1, 1, seed), tus = o.shaggy ? hash(Math.floor(x / 5), 2, seed) : 0.5;
    const tones = o.shaggy ? (tus > 0.55 ? [3.4, 3, 2.2, 1.6, 1] : [2.6, 2, 1.6, 1.2, 0.8]) : [3, 2.4, 1.8, 1.2];
    for (let j = 0; j < tones.length; j++) P(im, x, j, idx(GR, tones[j] + (j < 2 && cl > 0.72 ? 0.8 : 0) - (j === 0 && cl < 0.12 ? 0.8 : 0)));
    for (let j = tones.length; j < tones.length + (o.mat ?? 2); j++) P(im, x, j, idx(DT, 0.8 + (hash(x >> 1, j, seed + 1) > 0.6 ? 0.7 : 0))); }
  void d;
}

export const ITEMS = [
  // 12. grave rows: the turf laid back in cut turves over raw clay; the grave shafts straight-sided and spade-cut, their fill mixed
  { k: 'by_turf_rows', title: 'Grave rows: cut turves over raw clay and spade-cut shafts', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 3);
    beds(im, 0, S, EA, 3, 11);
    const shafts = [[4, 38], [52, 86], [98, 124]];
    shafts.forEach(([a, b], n) => backfill(im, a, b, 6, S, 13 + n * 7, { n: 10 }));
    for (const [a, b] of shafts) for (let y = 6; y < S; y++) {
      const sc = (y % 7) < 3 ? 1 : 0;                                                            // the spade's scallops in the cut face
      P(im, a - 1, y, idx(EA, 4.4 - sc)); P(im, a - 2 + sc, y, idx(EA, 3.8)); P(im, b, y, idx(EA, 1.4 + sc * 0.6)); P(im, b + 1, y, idx(EA, 2.2)); }
    for (let k = 0; k < 10; k++) { const x = Math.floor(hash(k, 1, 15) * S), y = 12 + Math.floor(hash(k, 2, 15) * 110); if (shafts.some(([a, b]) => x > a - 6 && x < b + 2)) continue; nodule(im, x, y, 5, 4, { ...flintTone(hash(k, 3, 15)), seed: k + 9, cortex: 0.6, gleam: false, tag: 0 }); }
    turfFront(im, 3);
    // the turves: a clean cut seam at each turf's edge, the shaft edges, the cut lit on its east lip
    for (const x of [4, 21, 38, 52, 69, 86, 98, 111, 124]) for (let j = 0; j < 6; j++) { P(im, x, j, idx(GR, j < 4 ? 0.4 : 0)); if (j < 3) P(im, x + 1, j, idx(GR, 3.6)); }
    return rebase(im);
  } },
  // 13. fresh-dug clay: a crown of lit clods on top, the spoil below in sticky lumps with the spade's crescent bites in it
  { k: 'by_fresh_clay', title: 'Fresh-dug clay: lit clods over sticky spoil', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 2.6);
    beds(im, 0, S, DT, 2.8, 21, { lo: 0.25, hi: 0.8 });
    // spade bites: crescents of dark with a lit lower lip, where the blade sliced the spoil
    for (let k = 0; k < 22; k++) { const x = Math.floor(hash(k, 1, 23) * S), y = 14 + Math.floor(hash(k, 2, 23) * 106), w = 8 + Math.floor(hash(k, 3, 23) * 6), up = hash(k, 4, 23) < 0.5;
      for (let i = 0; i < w; i++) { const dy = Math.round(Math.sin((i / (w - 1)) * Math.PI) * 2.5) * (up ? -1 : 1); P(im, x + i, y + dy, idx(DT, 1)); P(im, x + i, y + dy + 1, idx(DT, 4)); if (i > 1 && i < w - 2) P(im, x + i, y + dy - 1, idx(DT, 1.8)); } }
    for (let k = 0; k < 12; k++) { const x = Math.floor(hash(k, 1, 25) * S), y = 16 + Math.floor(hash(k, 2, 25) * 104); if (hash(k, 3, 25) < 0.5) pebble(im, x, y, 4, 3, BN, 1.2); else nodule(im, x, y, 5, 4, { ...flintTone(hash(k, 4, 25)), seed: k + 30, cortex: 0.7, gleam: false, tag: 0 }); }
    // the clods: packed lumps across the top, each lit on top and east, sitting in their own dark
    for (let y = 0; y < 13; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, 1 + (y > 9 ? 0.6 : 0)));
    for (const [row, y0, hmax] of [[0, 0, 7], [1, 5, 7]]) for (let x = -4 - row * 5, n = 0, ws = fit(S, (k, q) => 6 + Math.floor(q * 8), 27 + row); n < ws.length; n++) { const q = hash(n, row, 27), w = ws[n] + 1, h = 4 + Math.floor(hash(n, row, 28) * (hmax - 3)), yy = y0 + Math.floor(hash(n, row, 29) * 2);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; if (u * u * 0.9 + v * v > 1.02 && !(row === 0 && j === 0)) continue;
        const l = u * 0.6 - v * 0.8; P(im, x + i, yy + j, idx(DT, 3 + (l > 0.4 ? 1 : l < -0.5 ? -1 : 0) + (j === 0 && row === 0 ? 0.6 : 0) + (q > 0.7 ? 0.4 : 0))); }
      x += w - 1; }
    for (let x = 0; x < S; x++) if (G(im, x, 0) === idx(DT, 1)) P(im, x, 0, idx(DT, 2.6));            // nothing dark on the walking line
    return rebase(im);
  } },
  // 14. the pyre bed: bone-pale ash with charcoal over courses of fired clay slabs, crazed and reddened by the heat, ash in the joints
  { k: 'by_pyre_bed', title: 'Pyre bed: pale ash and charcoal over fired clay slabs', kind: 'floor', paint() {
    const S = 128, im = mkI(S, RU, 1);
    let y = 10; const hs = [12, 10, 14, 11, 12, 13, 10, 12, 14, 10];
    hs.forEach((h, r) => { if (y >= S) return; const ws = fit(S, (k, q) => 30 + Math.floor(q * 28), r * 5 + 3); let x = -Math.floor(hash(r, 1, 31) * 16);
      ws.forEach((w, n) => { const q = hash(n, r, 32), deep = r > 1, R = q < 0.8 ? RU : HL, b = R === RU ? 1.2 + (q < 0.3 ? -0.3 : q > 0.6 ? 0.3 : 0) - (deep ? 0.3 : 0) : 2.6 - (deep ? 0.4 : 0);
        for (let j = 0; j < Math.min(h, S - y); j++) for (let i = 0; i < w; i++) { let t = b; if (i === w - 1 || j === h - 1) { P(im, x + i, y + j, idx(AS, 1)); continue; } if (j === 0) t += 0.8; if (i === w - 2) t += 0.5; if (j === h - 2) t -= 0.5; P(im, x + i, y + j, idx(R, t)); }
        // the crazing: a fired face cracks in a few long dark lines
        let cx = x + 4 + Math.floor(hash(n, r, 33) * (w - 10)), cy = y + 1; for (let k = 0; k < h - 3; k++) { P(im, cx, cy + k, idx(R, b - 1.4)); if (hash(n, k, 34) < 0.35) cx += hash(n, k, 35) < 0.5 ? 1 : -1; }
        x += w; });
      y += h; });
    // the ash: bone-pale violet, laid in drifts 2..4 px deep under the walking line, charcoal lumps in it, a dark char line beneath
    for (let x = 0; x < S; x++) { const d = 7 + Math.round(field(36, S, 3, 3)(x, 0) * 2);
      for (let j = 0; j < 10; j++) { if (j < d) P(im, x, j, idx(AS, j === 0 ? 3 : j < 3 ? 2.6 - (hash(x >> 2, j, 37) < 0.2 ? 0.8 : 0) : 2 - (hash(Math.floor((x + j * 3) / 4), j, 38) < 0.25 ? 0.8 : 0))); else P(im, x, j, idx(BK, j === d ? 0 : 1)); } }
    for (let k = 0; k < 16; k++) { const x = Math.floor(hash(k, 1, 39) * S), y0 = 2 + Math.floor(hash(k, 2, 39) * 4), w = 2 + Math.floor(hash(k, 3, 39) * 3);
      for (let i = 0; i < w; i++) { P(im, x + i, y0, idx(BK, i === w - 1 ? 2.4 : 1.4)); P(im, x + i, y0 + 1, idx(BK, 0.4)); } }
    return rebase(im);
  } },
  // 15. a gravel walk: the lit gravel crown, a kerb course of squared flint along its edge, hoggin and clay beneath
  { k: 'by_gravel_walk', title: 'Gravel walk with a squared-flint kerb', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 2);
    beds(im, 16, S, DT, 2, 41, { f: (x, y) => (y > 40 ? 0.6 : 0) });
    for (let k = 0; k < 60; k++) { const x = Math.floor(hash(k, 1, 43) * S), y = 18 + Math.floor(hash(k, 2, 43) * 22), q = hash(k, 3, 43); pebble(im, x, y, 2 + Math.floor(q * 3), 2, q < 0.4 ? BN : q < 0.7 ? ST : DT, q < 0.4 ? 1 : q < 0.7 ? 3 : 3.4, { seat: false }); }
    // the kerb: knapped flints 7..12 wide, 8 high, set in lime under the crown, their split faces to the path's edge
    for (let x = 0; x < S; x++) for (let y = 6; y < 16; y++) P(im, x, y, idx(LM, y === 15 ? 0.6 : y === 6 ? 1.8 : 1.1));
    for (let x = 0, k = 0; x < S; k++) { const w = Math.min(7 + Math.floor(hash(k, 1, 47) * 6), S - x - 1); if (w < 4) break;
      nodule(im, x, 7, w, 8, { ...flintTone(hash(k, 2, 47)), seed: k + 470, cortex: 0.25, gleam: hash(k, 3, 47) < 0.7, tag: 0 }); x += w + 1; }
    for (let x = 0; x < S; x++) if (G(im, x, 15) === idx(LM, 0.6)) lift(im, x, 15, 0);
    // the crown: flint gravel packed, 3..5 px stones, lit tops and a dark seat under each; row 0 is their tops
    for (let y = 0; y < 7; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, 1.4));
    for (const row of [1, 0]) for (let x = -row * 3, n = 0, ws = fit(S, (k, q) => 3 + Math.floor(q * 3), 44 + row); n < ws.length; n++) { const q = hash(n, row, 44), w = ws[n], h = 3 + (q > 0.55 ? 1 : 0), y0 = row ? 3 : 0;
      const R = q < 0.22 ? BN : q < 0.7 ? ST : DT, b = R === BN ? 1.2 : R === ST ? 3 : 3.4;
      for (let j = 0; j < h; j++) for (let i = 0; i < w - 1; i++) { if (j === h - 1 && (i === 0 || i === w - 2) && w > 3) continue; P(im, x + i, y0 + j, idx(R, b + (j === 0 ? 1 : 0) + (i === w - 2 ? 0.6 : 0) - (j === h - 1 ? 0.9 : 0))); }
      x += w; }
    for (let x = 0; x < S; x++) if (G(im, x, 0) === idx(DT, 1.4)) P(im, x, 0, idx(DT, 2.6));   // no dark gaps on the walking line
    return rebase(im);
  } },
  // 16. slate ledger slabs edge-on (split in laminae, worn round on top), bedded on lime over the clunch crowns of burial vaults
  { k: 'by_ledger_floor', title: 'Slate ledgers worn hollow over clunch vault crowns', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 1);
    beds(im, 0, S, DT, 1.6, 51, { f: (x, y) => (y > 70 ? -0.4 : 0) });
    // the vaults: two clunch (chalk block) barrels in section, voussoirs radiating, their hollow dark; rubble fill in the spandrels
    for (const cx of [32, 96]) { const r0 = 22, r1 = 28, cy = 42;
      for (let y = cy - r1; y < cy + 40; y++) for (let x = cx - r1 - 1; x <= cx + r1 + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, Math.min(0, dy));
        if (dy <= 0 && d >= r0 && d < r1) { const a = Math.atan2(dy, dx), k = Math.floor(((a + Math.PI) / Math.PI) * 22), q = hash(k, cx, 53), seam = Math.floor(((a + Math.PI) / Math.PI) * 22 * 6) % 6 === 0;
          P(im, x, y, seam ? idx(LM, 0.6) : idx(BN, 1.2 + (q < 0.3 ? -0.4 : q > 0.75 ? 0.3 : 0) + (d > r1 - 1.5 ? 0.7 : 0) - (d < r0 + 1 ? 0.6 : 0))); }
        else if ((dy <= 0 && d < r0) || (dy > 0 && Math.abs(dx) < r0)) P(im, x, y, idx(DP, y < cy - r0 + 4 ? 0 : 0.6 + (Math.abs(dx) > r0 - 4 ? 0.5 : 0))); }
      for (let y = cy; y < cy + 40; y++) for (const side of [-1, 1]) for (let i = 0; i < 6; i++) { const x = cx + side * (r0 + i); P(im, x, y, idx(BN, 1 + (i === 0 && side < 0 ? 0.5 : 0) - ((y - cy) % 6 === 5 ? 0.8 : 0))); } }
    // the lime bed and the slabs: 30..58 long, 8 deep, laminae along the edge, the top arris worn round, a cool sheen on row 0
    for (let x = 0; x < S; x++) { P(im, x, 9, idx(LM, 1.4)); P(im, x, 10, idx(LM, 0.8)); }
    for (let x = -6, k = 0; x < S - 6; k++) { const w = Math.min(30 + Math.floor(hash(k, 1, 55) * 28), S - 6 - x), q = hash(k, 2, 55), b = 2.1 + (q < 0.4 ? -0.3 : q > 0.7 ? 0.3 : 0), dip = 0.6 + q * 0.6;
      for (let j = 0; j < 9; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, wear = Math.sin(u * Math.PI) * dip;
        let t = b + (j === 0 ? 1.6 - wear : j === 1 ? 0.6 : 0) + (j > 1 && (j + (i >> 4)) % 3 === 0 ? -0.6 : 0) + (i === w - 1 ? 0.6 : 0) - (j === 8 ? 1 : 0);
        if ((i === 0 || i === w - 1) && j === 0) t -= 0.8;                                          // the arris worn round at each end
        P(im, x + i, j, idx(IR, t)); }
      for (let j = 0; j < 9; j++) P(im, x + w, j, idx(DT, j === 0 ? 2 : 0.6));                      // the joint, filled with earth
      if (q > 0.55) for (const [i, j] of [[0, 0], [1, 0], [2, 1]]) P(im, x + w + i - 1, j, idx(GR, 2 + (j === 0 ? 0.5 : 0)));   // a little moss in the joint
      x += w + 1; }
    return rebase(im);
  } },
  // 17. duckboards over grave mud: the slat ends on a long runner, black mud under, rain standing level in the ruts
  { k: 'by_duckboards', title: 'Duckboards laid over grave mud, water standing level', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 1);
    beds(im, 8, S, DT, 1.1, 61, { lo: 0.3, hi: 0.82, f: (x, y) => (y > 30 ? -0.3 : 0) });
    // ruts: pockets of standing water lying dead level, the surface a lit line, the sky's dark under it
    for (const [x0, w, y0, d] of [[10, 26, 14, 5], [58, 18, 16, 4], [92, 30, 13, 6]]) for (let i = 0; i < w; i++) { const e = Math.min(i, w - 1 - i), dd = Math.min(d, 1 + Math.floor(e / 2));
      for (let j = 0; j < dd; j++) P(im, x0 + i, y0 + j, j === 0 ? idx(W, 3) : idx(W, j === 1 ? 2 : 1)); P(im, x0 + i, y0 + dd, idx(DT, 0.4)); }
    // mud lumps and a sunk old board
    for (let k = 0; k < 18; k++) { const x = Math.floor(hash(k, 1, 63) * S), y = 26 + Math.floor(hash(k, 2, 63) * 96); pebble(im, x, y, 4 + Math.floor(hash(k, 3, 63) * 4), 3, DT, 2, { seat: false }); }
    for (let i = 0; i < 30; i++) { P(im, 40 + i, 34 + Math.floor(i / 10), idx(WD, 1.4)); P(im, 40 + i, 35 + Math.floor(i / 10), idx(WD, 0.6)); }
    // the duckboard: slats 5 wide (end grain, rings in the end) with 2 px of mud showing between, nailed down onto a runner 5 deep
    for (let y = 0; y < 8; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, y < 3 ? 1.6 : 0.8));
    for (let x = 0, k = 0; x < S; x += 8, k++) { const q = hash(k, 1, 65), b = 2.2 + (q < 0.3 ? -0.4 : q > 0.75 ? 0.4 : 0);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) P(im, x + i, j, idx(WD, b + (j === 0 ? 1 : 0) + (i === 5 ? 0.6 : i === 0 ? -0.6 : 0) - (j === 2 ? 0.8 : 0) - (i === 2 && j === 1 ? 0.8 : 0)));
      P(im, x + 6, 0, idx(DT, 2.4)); P(im, x + 7, 0, idx(DT, 2.4)); }
    for (let x = 0; x < S; x++) { [2.6, 1.8, 1.6, 1.2, 0.6].forEach((t, j) => P(im, x, 3 + j, idx(WD, t - (hash(x >> 3, j, 66) < 0.15 ? 0.8 : 0)))); if (x % 32 === 13) { P(im, x, 4, idx(IR, 1)); P(im, x + 1, 4, idx(IR, 3)); } }
    for (let x = 0; x < S; x++) lift(im, x, 8, -1);
    return rebase(im);
  } },
  // 18. yew litter: a mat of dead rust-red needles and a few fallen green sprigs over black humus, a yew root running through
  { k: 'by_yew_litter', title: 'Yew-needle litter over humus and roots', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 0.8);
    beds(im, 0, S, DT, 0.9, 71, { lo: 0.28, hi: 0.84 });
    // the needle mat, 0..8: short strokes, 2..4 px, lying mostly flat, three tones, lit on top
    for (let y = 0; y < 9; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(RU, y < 2 ? 1.4 : y < 6 ? 0.8 : 0.4));
    for (let k = 0; k < 420; k++) { const x = Math.floor(hash(k, 1, 73) * S), y = Math.floor(hash(k, 2, 73) * 9), len = 2 + Math.floor(hash(k, 3, 73) * 3), sl = hash(k, 4, 73), lit = y < 3 ? 1 : 0;
      for (let i = 0; i < len; i++) P(im, x + i, y + (sl < 0.2 && i > 1 ? -1 : sl > 0.8 && i > 1 ? 1 : 0), hash(k, 5, 73) < 0.25 ? idx(WD, 2.6 + lit * 0.6) : idx(RU, 1.4 + lit + (hash(k, 6, 73) < 0.3 ? -0.8 : 0))); }
    for (let x = 0; x < S; x++) if (hash(x >> 1, 0, 74) < 0.5) P(im, x, 0, idx(RU, 2));                    // the lit top of the mat
    for (const [x, y, d] of [[14, 3, 1], [70, 4, -1], [104, 2, 1]]) spray(im, x, y, 7, d, 1.2, x, { arch: 0.6, nl: 1, tw: RU });   // fallen sprigs, still green
    // the roots: a yew's runners, thick and red-brown
    root(im, [[-10, 22], [6, 18], [24, 24], [44, 20], [64, 30], [84, 26], [104, 34], [124, 28], [140, 22]], (t) => (t < 0.5 ? 4 : 3), RU, [1.3, 0.6, 0]);
    root(im, [[44, 20], [50, 36], [46, 52], [56, 70], [52, 90]], (t) => (t < 0.5 ? 2 : 1), RU, [1.1, 0.5, 0]);
    root(im, [[96, 34], [106, 50], [100, 66], [112, 86], [108, 104], [118, 124]], 2, RU, [1.1, 0.5, 0]);
    return rebase(im);
  } },
  // 19. old graves in section: shaggy turf whose skin has sagged into the settled shafts (dark slumped topsoil, the void of a fallen lid
  // at the foot), the undisturbed clay between them
  { k: 'by_sunken_graves', title: 'Sunken old graves in section under shaggy turf', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 2.4);
    beds(im, 0, S, DT, 2.4, 81, { f: (x, y) => (y > 64 ? -0.5 : 0) });
    for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 83) * S), y = 20 + Math.floor(hash(k, 2, 83) * 100); pebble(im, x, y, 3 + Math.floor(hash(k, 3, 83) * 3), 2, BN, 0.8); }
    // the shafts: U-cut, backfill mottled; inside, the topsoil slumped in a sagging dark lens; under it a dark void where a lid gave way
    for (const [cx, hw, dep] of [[26, 17, 46], [90, 19, 52]]) {
      const bot = (x) => 6 + dep * Math.sqrt(Math.max(0, 1 - ((x - cx) / hw) ** 4));
      for (let x = cx - hw; x < cx + hw; x++) { const yb = bot(x), u = (x - cx + hw) / (2 * hw), sag = 6 + Math.round(10 * Math.sin(u * Math.PI));
        backfill(im, x, x + 1, 5, Math.floor(yb), 85 + cx, { n: 0 });
        for (let y = 5; y < yb; y++) { let c = G(im, x, y);
          if (y < sag) c = idx(DT, 1.4 + (hash(x >> 2, y >> 1, 84) < 0.3 ? 0.6 : 0));                            // loose fill over the sag
          if (y >= sag && y < sag + 5) c = y === sag ? idx(GR, 1) : y === sag + 1 ? idx(GR, 0.6) : idx(DT, 0.6 + (hash(x >> 1, y, 86) < 0.3 ? 0.6 : 0));   // the old turf, slumped
          if (y > yb - 9 && y < yb - 3 && Math.abs(x - cx) < hw - 7) c = y === Math.floor(yb) - 8 ? idx(WD, 1) : idx(BK, 0);   // the void under a fallen lid
          P(im, x, y, c); }
        P(im, x, Math.floor(yb), idx(DT, 0.4)); }
      for (let y = 5; y < 6 + dep; y++) { let xl = cx - hw, xr = cx + hw - 1; while (xl < cx && bot(xl) < y) xl++; while (xr > cx && bot(xr) < y) xr--; P(im, xl - 1, y, idx(DT, 3.4)); P(im, xr + 1, y, idx(DT, 1.2)); } }
    // shaggy turf over all, the tussocks lighter
    turfFront(im, 7, { shaggy: true, mat: 2 });
    return rebase(im);
  } },
];

// the walked top of a floor is its lit band: these get their top rows raised a step along their ramps (the back walls' means stay under them)
const LIT = { by_turf_rows: [2, 1, 1], by_ledger_floor: [1, 1, 0], by_duckboards: [2, 1, 1], by_yew_litter: [1, 1, 0], by_sunken_graves: [1, 1, 1], by_gravel_walk: [1, 1, 0] };
for (const it of ITEMS) if (LIT[it.k]) { const p = it.paint; it.paint = () => { const im = p(); LIT[it.k].forEach((d, y) => { if (d) shade(im, d, y, y + 1); }); return rebase(im); }; }
