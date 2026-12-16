// The Bone Yards surfaces, part C: the eight floors (roster in _surfaces_a.mjs). A floor is the ground in section: row 0 is the
// walking line (lit, quiet), the top 32 rows are what a room shows, and the rest carries on down and wraps.
//  by_turf_rows | by_fresh_clay | by_pyre_bed | by_gravel_walk | by_ledger_floor | by_duckboards | by_yew_litter | by_sunken_graves
import { shade, rubble, letters, P, G, idx, hash, lift, field, mkI, fit, nodule, flintTone, pebble, root, spray, tagSet, tagAt, ST, DP, LM, BN, EA, DT, GR, LF, RU, WD, AS, IR, BK, HL, SK, E } from './_surfaces_kit.mjs';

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
// the turf in section, a mat six rows deep: blades stand in clustered tufts 3..6 wide whose tips make the walking line (the two
// east blades lit), a tuft's outer blades bow a row lower, the gaps between tufts sit in the tufts' shadow; under the blades the root
// mat, a dark lip, and a few rootlets hanging 2..3 under the tufts. dip(x) sinks the whole skin that many rows (a hollow); whatever
// lies over a sunk skin the caller paints.
function turfFront(im, seed, o = {}) {
  const S = im.w, dip = o.dip || (() => 0), id = new Int16Array(S).fill(-1), pos = new Int8Array(S), wid = new Int8Array(S);
  for (let x = 0, k = 0; x < S; k++) { const w = Math.min(3 + Math.floor(hash(k, 1, seed) * (o.shaggy ? 5 : 4)), S - x), g = 1 + Math.floor(hash(k, 2, seed) * 3);
    for (let i = 0; i < w; i++) { id[x + i] = k; pos[x + i] = i; wid[x + i] = w; } x += w + g; }
  for (let x = 0; x < S; x++) { const d = dip(x), t = id[x], i = pos[x], w = wid[x];
    let col;
    if (t < 0) col = [3, 2, 2.2, 1];
    else { const east = i >= w - 2, lit = east || hash(t * 7 + i, 4, seed) < 0.3, low = (i === 0 || (i === w - 1 && w > 4)) && hash(t, 5, seed) < 0.6;
      col = low ? [3, east ? 4.6 : 4, 3, 1.4] : [east ? 5 : 4.6, lit ? 4.6 : 4, lit ? 4 : 3, 1.4]; }
    col.forEach((v, j) => P(im, x, d + j, idx(GR, v)));
    P(im, x, d + 4, idx(DT, hash(x >> 1, 6, seed) < 0.45 ? 1.6 : 1));
    P(im, x, d + 5, idx(DT, 0.8));
    if (t >= 0 && i === (w >> 1) && hash(t, 7, seed) < 0.35) { const n = 2 + (hash(t, 8, seed) < 0.5 ? 1 : 0); for (let j = 0; j < n; j++) P(im, x + (j === 2 ? 1 : 0), d + 5 + j, idx(DT, 2.2 - j * 0.3)); }
  }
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
    // the turves relaid over the shafts: each cut turf a hair darker where it was lifted and set back (its mat bruised)
    for (const [a, b] of shafts) for (let x = a; x < b; x++) for (let j = 2; j < 5; j++) if (hash(x >> 3, j, 16) < 0.5) lift(im, x, j, -1);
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
  // 14. the pyre bed: bone-pale ash with charcoal in it, a char layer under the ash, then big irregular fired-clay slabs (24..40 long,
  // 12..16 deep) laid as they came, not in courses, small makeweights in the gaps, ash in the joints; the heat has scorched them from
  // above in hard blots, blackest at the top, crazed with a few long cracks
  { k: 'by_pyre_bed', title: 'Pyre bed: bone-pale ash and charcoal over scorched fired-clay slabs', kind: 'floor', paint() {
    const S = 128, im = mkI(S, AS, 1), Y0 = 15, Y1 = S - 1, occ = new Uint8Array(S * S), J = 2, slabs = [];
    const at = (x, y) => occ[y * S + (((x % S) + S) % S)];
    const fits = (x, y, w, h) => { if (y < Y0 || y + h > Y1) return false; for (let j = -J; j < h + J; j++) { const yy = y + j; if (yy < Y0 || yy >= Y1) continue; for (let i = -J; i < w + J; i++) if (at(x + i, yy)) return false; } return true; };
    const lay = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) occ[(y + j) * S + (((x + i) % S) + S) % S] = 1; slabs.push([x, y, w, h]); };
    for (let t = 0; t < 5000; t++) { const w = 24 + Math.floor(hash(t, 1, 91) * 17), h = 12 + Math.floor(hash(t, 2, 91) * 5), x = Math.floor(hash(t, 3, 91) * S), y = Y0 + Math.floor(hash(t, 4, 91) * (Y1 - Y0 - h + 1)); if (fits(x, y, w, h)) lay(x, y, w, h); }
    for (let y = Y0; y < Y1; y++) for (let x = 0; x < S; x++) { if (!fits(x, y, 1, 1)) continue; let w = 30, h = 14;
      while ((w > 9 || h > 5) && !fits(x, y, w, h)) { if (w > 9 && (w > h * 2 || h <= 5)) w--; else h--; }
      if (w >= 9 && h >= 5 && fits(x, y, w, h)) lay(x, y, w, h); }
    const F = field(92, S, 5, 4);
    slabs.forEach(([x, y, w, h], n) => { const q = hash(n, 1, 93), R = q < 0.5 ? HL : q < 0.9 ? EA : DT, b = R === HL ? 3.6 : R === EA ? 4.6 : 2.6;
      const sc = Math.max(0, 1 - (y - Y0) / 60), soot = Math.round(sc * 3), r = (m) => Math.floor(hash(n, m, 99) * 3);
      // its outline: each side leans a pixel or two, the corners knocked off, so no two slabs are the same box
      const l0 = r(1), l1 = r(2), r0 = r(3), r1 = r(4), t0 = r(5) >> 1, t1 = r(6) >> 1, cut = [r(7) >> 1, r(8) >> 1, r(9) >> 1, r(10) >> 1].map((c, m) => c + (hash(n, m, 90) < 0.25 ? 1 : 0));
      const L = (j) => Math.round(l0 + (l1 - l0) * j / (h - 1)), Rr = (j) => w - 1 - Math.round(r0 + (r1 - r0) * j / (h - 1)), T = (i) => Math.round(t0 + (t1 - t0) * i / (w - 1));
      const inS = (i, j) => j >= T(i) && j < h && i >= L(j) && i <= Rr(j) && !(i - L(j) + j - T(i) < cut[0]) && !(Rr(j) - i + j - T(i) < cut[1]) && !(i - L(j) + h - 1 - j < cut[2]) && !(Rr(j) - i + h - 1 - j < cut[3]);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inS(i, j)) continue;
        const top = !inS(i, j - 1), bot = !inS(i, j + 1), east = !inS(i + 1, j), west = !inS(i - 1, j), dj = j - T(i);
        let t = b + (top ? 1 : 0) + (east && !top ? 0.6 : 0) - (west && !top ? 0.5 : 0) - (bot ? 1 : 0);
        if (!top && dj <= soot) t -= 1.2;                                                                  // soot driven down from the top
        if (!top && !bot && F(x + i, y + j) > 0.52 - sc * 0.5) t -= 1.2;                                   // scorch blots, worse nearer the fire
        P(im, x + i, y + j, idx(R, t)); occ[(y + j) * S + (((x + i) % S) + S) % S] = 2; }
      for (let c = 0; c < (w > 20 ? 2 : w > 11 ? 1 : 0); c++) { let cx = x + 5 + Math.floor(hash(n, c, 95) * (w - 10)); const len = Math.min(h - 4, 5 + Math.floor(hash(n, c, 96) * 6));
        for (let j = 2; j < 2 + len; j++) { if (inS(cx - x, j)) P(im, cx, y + j, idx(R, b - 1.6)); if (hash(n, j * 3 + c, 97) < 0.4) cx += hash(n, j, 98) < 0.5 ? 1 : -1; } } });
    // the joints: packed ash and char, a fleck of paler ash here and there
    for (let y = Y0; y < Y1; y++) for (let x = 0; x < S; x++) if (at(x, y) !== 2) P(im, x, y, hash(Math.floor((x + y * 7) / 3), y, 89) < 0.12 ? idx(AS, 1) : idx(AS, 0));
    // the ash: drifts of bone-pale ash 9..13 deep, laid in streaks 6 long; under it a char layer down to the slabs
    const D = field(36, S, 3, 3);
    for (let x = 0; x < S; x++) { const d = 11 + Math.round(D(x, 0) * 2);
      for (let j = 0; j < Y0; j++) { const q = hash(Math.floor((x + j * 5) / 6), j, 37);
        P(im, x, j, j === 0 ? idx(BN, 2) : j < d ? idx(AS, (j < 4 ? 3 : 2) - (q < 0.22 ? 1 : 0) + (j >= 4 && q > 0.9 ? 1 : 0)) : idx(BK, j === d ? 2 : j === Y0 - 1 ? 0 : 1)); } }
    // charcoal lumps sunk in the ash: blocky, cracked across like burnt oak, a cold sheen on the upper face
    for (let k = 0; k < 9; k++) { const w = 3 + Math.floor(hash(k, 3, 39) * 6), h = 2 + Math.floor(hash(k, 4, 39) * 3), x = Math.floor(hash(k, 1, 39) * S), y = 2 + Math.floor(hash(k, 2, 39) * (8 - h));
      const ck = 1 + Math.floor(hash(k, 5, 39) * (w - 2));
      for (let i = 0; i < w; i++) { const tp = (i === 0 || i === w - 1 || hash(k, i >> 1, 40) < 0.3) ? 1 : 0, bt = h - (hash(k, i >> 1, 41) < 0.3 ? 1 : 0);
        for (let j = tp; j < Math.max(bt, tp + 1); j++) P(im, x + i, y + j, j === tp ? (i >= w - 3 ? idx(ST, 3) : idx(BK, 2)) : i === ck && w > 4 ? idx(BK, 0) : idx(BK, 1 + (i === w - 1 ? 1 : 0))); } }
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
  // 16. slate ledger stones edge-on, 10..12 thick, 38..64 long: split in laminae along the edge, the arrises worn round, the edge cut
  // with a line of lettering worn past reading; bedded on lime over a rammed chalk hardcore, the grave earth under that. All solid.
  { k: 'by_ledger_floor', title: 'Slate ledgers, lettered on the edge and worn, over a rammed chalk bed', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 1.4);
    beds(im, 0, S, DT, 1.6, 51, { f: (x, y) => (y > 60 ? -0.5 : 0) });
    for (let k = 0; k < 9; k++) { const x = Math.floor(hash(k, 1, 52) * S), y = 34 + Math.floor(hash(k, 2, 52) * 84); nodule(im, x, y, 6 + Math.floor(hash(k, 3, 52) * 4), 4, { ...flintTone(hash(k, 4, 52)), seed: k + 30, cortex: 0.4, tag: false }); }
    // the hardcore: chalk and clunch lumps rammed in earth, rows 13..25, its two faces dressed level by the rammer
    for (let y = 13; y < 26; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, 1.2));
    rubble(im, { seed: 57, tries: 2500, joint: 1, w: (f, q) => 4 + Math.floor(q * (f ? 4 : 7)), h: (f, q) => 3 + Math.floor(q * 3),
      draw: (x, y, w, h, k) => { const R = hash(k, 1, 58) < 0.4 ? BN : LM, b = R === BN ? 0 : 1;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const yy = ((y + j) % S + S) % S; if (yy < 13 || yy > 25 || (w > 4 && h > 3 && (i === 0 || i === w - 1) && (j === 0 || j === h - 1))) continue;
          P(im, x + i, yy, idx(R, b + (j === 0 ? (i >= w / 2 ? 1 : 0.4) : 0) + (i === w - 1 && j > 0 ? 0.3 : 0) - (j === h - 1 ? 0.8 : 0))); } } });
    for (let x = 0; x < S; x++) P(im, x, 26, idx(DT, 0.4));
    // the lime bed under the slates
    for (let x = 0; x < S; x++) { P(im, x, 11, idx(LM, 1.2)); P(im, x, 12, idx(LM, 0.4)); }
    // the ledgers
    for (let x = 0, k = 0; x < S; k++) { let w = 38 + Math.floor(hash(k, 1, 55) * 27); if (S - x - w < 34) w = S - x;
      const th = 10 + Math.floor(hash(k, 3, 55) * 3), q = hash(k, 2, 55), b = 2.6 + (q < 0.35 ? -0.3 : q > 0.7 ? 0.3 : 0), wl = w - 1;
      for (let j = 0; j < th; j++) for (let i = 0; i < wl; i++) {
        let t = b + (j === 0 ? 2.4 : j === 1 ? 0.8 : 0) + (i === wl - 1 && j > 0 ? 0.6 : 0) - (i === 0 && j > 0 ? 0.4 : 0) - (j === th - 1 ? 1 : 0);
        if (j > 1 && j < th - 1 && hash(Math.floor((i + j * 7) / 9), j, 56 + k) < 0.22) t -= 0.7;                       // the laminae
        if (j === 0 && (i === 0 || i === wl - 1)) t = -9;                                                               // the arris worn round
        else if ((j === 0 && (i === 1 || i === wl - 2)) || (j === 1 && (i === 0 || i === wl - 1))) t -= 1;
        P(im, x + i, j, t < -5 ? idx(DT, 0.6) : idx(IR, t)); }
      for (let j = 0; j < 12; j++) P(im, x + wl, j, idx(DT, j === 0 ? 1.4 : 0.4));                                      // the joint, earth-filled
      for (let j = th; j < 11; j++) for (let i = 0; i < wl; i++) P(im, x + i, j, idx(LM, j === th ? 0.4 : 1));         // a thin slate rides higher on its bed
      // the lettering: a line of incised strokes, half worn away
      const lx = x + 5 + Math.floor(hash(k, 4, 55) * 4), lw = wl - 12 - Math.floor(hash(k, 5, 55) * 8);
      letters(im, lx, 4, lw, 1, idx(IR, b - 1.6), idx(IR, b + 1.4), 60 + k);
      for (let m = 0; m < Math.floor(lw / 5); m++) { const mx = lx + Math.floor(hash(k, m, 61) * lw), mw = 2 + Math.floor(hash(k, m, 62) * 3);
        for (let i = 0; i < mw; i++) for (let j = 4; j < 7; j++) P(im, mx + i, j, idx(IR, b)); }
      // a spall off the edge: a shallow fresh scar, lit on its lower lip
      if (q > 0.5) { const sx = x + 3 + Math.floor(hash(k, 6, 55) * (wl - 12)); for (let i = 0; i < 6; i++) { if (i > 0 && i < 5) P(im, sx + i, th - 4, idx(IR, b - 1)); P(im, sx + i, th - 3, idx(IR, b + 1)); } }
      x += w; }
    return rebase(im);
  } },
  // 17. duckboards in section: the slat ends (end grain, 6 wide, the dark under the boards showing between) nailed across two runners
  // that meet in a fished butt joint; the runners bear on humps of mud, and between the humps rain stands dead level at their foot
  { k: 'by_duckboards', title: 'Duckboards on two runners, water standing level at their foot', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 1);
    beds(im, 14, S, DT, 1.2, 61, { lo: 0.3, hi: 0.82, f: (x, y) => (y > 40 ? -0.3 : 0) });
    for (let k = 0; k < 12; k++) { const x = Math.floor(hash(k, 1, 63) * S), y = 24 + Math.floor(hash(k, 2, 63) * 96); nodule(im, x, y, 5 + Math.floor(hash(k, 3, 63) * 4), 4, { ...flintTone(hash(k, 4, 63)), seed: k + 70, cortex: 0.3, tag: false }); }
    // the slat ends, rows 0..3
    for (let x = 0, k = 0; x < S; x += 8, k++) { const q = hash(k, 1, 65), b = 3.4 + (q < 0.3 ? -0.4 : q > 0.75 ? 0.4 : 0);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) P(im, x + i, j, idx(WD, b + (j === 0 ? 1.2 : j === 1 ? 0.7 : 0) - (j === 3 ? 1 : 0) + (i === 5 ? 0.6 : i === 0 ? -0.6 : 0) - (j === 2 && (i === 2 || i === 3) ? 0.8 : 0)));
      for (let j = 0; j < 4; j++) { P(im, x + 6, j, idx(BK, j === 0 ? 2 : 0)); P(im, x + 7, j, idx(BK, j === 0 ? 2 : 0)); } }
    // the runners, rows 4..9: long grain in streaks, two of them butted at x 63/64 with an iron fishplate across the joint
    const RT = [2.4, 2.8, 2.4, 2.2, 1.8, 0.8];
    for (let x = 0; x < S; x++) for (let j = 0; j < 6; j++) { const g = hash(Math.floor((x + j * 11) / 12), j, 66), end = x === 63 ? -0.6 : x === 64 ? 0.6 : 0;
      P(im, x, 4 + j, idx(WD, RT[j] + end + (j > 0 && j < 5 ? (g < 0.2 ? -0.6 : g > 0.88 ? 0.5 : 0) : 0))); }
    for (let j = 4; j < 10; j++) P(im, 63, j, idx(BK, 0));
    for (let i = 56; i < 72; i++) for (let j = 5; j < 9; j++) P(im, i, j, idx(IR, j === 5 ? 3.4 : j === 8 ? 1 : 2 + (i === 71 ? 0.6 : 0)));
    for (const i of [58, 61, 66, 69]) { P(im, i, 6, idx(IR, 4)); P(im, i, 7, idx(IR, 1)); }
    // the mud humps the runners bear on, and the water standing level between them at their foot (rows 10..12), the runners'
    // dark undersides doubled in it, broken where the surface catches the light
    const humps = [[14, 24], [50, 14], [88, 26]];
    const hump = (x) => { for (const [c, w] of humps) { const u = Math.abs(((x - c + S + S / 2) % S) - S / 2) / (w / 2); if (u < 1) return 10 + Math.round(4 * u ** 4); } return 99; };
    for (let x = 0; x < S; x++) { const top = hump(x);
      for (let y = 10; y < 15; y++) {
        if (y >= top) P(im, x, y, idx(DT, y === top ? 2 : 1.2 - (y === 10 + 4 && top < 12 ? 0 : 0)));
        else P(im, x, y, y === 10 ? idx(W, 3) : y === 11 ? (hash(x >> 2, 1, 67) < 0.6 ? idx(WD, 1) : idx(W, 2)) : y === 12 ? idx(W, 2) : idx(W, 1)); }
      if (top > 14) P(im, x, 14, idx(DT, 0.4)); }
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
    root(im, [[-10, 26], [10, 23], [22, 27], [30, 26], [41, 20], [58, 22], [66, 29], [80, 33], [97, 31], [108, 27], [118, 26], [138, 23]], (t) => (t < 0.3 ? 5 : t < 0.7 ? 4 : 3), RU, [1.3, 0.6, 0]);
    root(im, [[66, 29], [72, 40], [69, 47], [77, 61]], (t) => (t < 0.5 ? 2 : 1), RU, [1.1, 0.5, 0]); root(im, [[22, 27], [18, 34], [21, 38]], 1, RU, [1.1, 1.1, 1.1]);
    root(im, [[41, 20], [47, 33], [44, 41], [52, 58], [51, 73], [57, 90]], (t) => (t < 0.5 ? 2 : 1), RU, [1.1, 0.5, 0]);
    root(im, [[97, 31], [101, 44], [99, 52], [108, 63], [113, 80], [110, 96], [116, 112]], (t) => (t < 0.6 ? 2 : 1), RU, [1.1, 0.5, 0]);
    return rebase(im);
  } },
  // 19. old graves in section: where a coffin has given way the ground has sunk. Over each shaft the shaggy turf sags two rows (silted
  // level with dark leaf mould), and under the sagged skin the old topsoil lies in a shallow lens of darker fill, 8 deep at the most;
  // below that the shaft's settled fill, darker and closer than the clay round it, straight-sided, flat at the foot
  { k: 'by_sunken_graves', title: 'Sunken old graves in section under shaggy turf', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 2.4);
    beds(im, 0, S, DT, 2.4, 81, { f: (x, y) => (y > 64 ? -0.5 : 0) });
    for (let k = 0; k < 12; k++) { const x = Math.floor(hash(k, 1, 83) * S), y = 30 + Math.floor(hash(k, 2, 83) * 90); pebble(im, x, y, 3 + Math.floor(hash(k, 3, 83) * 3), 2, BN, 0.8); }
    const graves = [[26, 19, 44], [90, 21, 50]];
    const u = (x) => { for (const [cx, hw] of graves) { const v = (x + 0.5 - cx) / hw; if (Math.abs(v) < 1) return 1 - v * v; } return 0; };
    const dip = (x) => Math.round(2 * u(x)), lens = (x) => Math.round(8 * Math.sqrt(u(x)));
    const Fs = field(84, S, 6, 4);
    for (const [cx, hw, dep] of graves) {
      const yb = (x) => Math.floor(6 + dep * Math.pow(Math.max(0, 1 - Math.abs((x + 0.5 - cx) / hw) ** 6), 0.5));
      for (let x = cx - hw; x < cx + hw; x++) { const b = yb(x), y0 = 6 + dip(x), l = y0 + lens(x);
        for (let y = y0; y < b; y++) { const f = Fs(x, y * 2.4);
          if (y < l) P(im, x, y, idx(DT, 0.9 + (hash(Math.floor((x + y * 3) / 5), y, 88) < 0.25 ? 0.7 : 0)));            // the sunk topsoil
          else P(im, x, y, f > 0.36 ? idx(EA, 3) : idx(DT, f < -0.3 ? 1 : 1.6)); }
        P(im, x, b, idx(DT, 0.4)); }
      for (let y = 6; y < 6 + dep; y++) { let xl = cx - hw, xr = cx + hw - 1; while (xl < cx && yb(xl) <= y) xl++; while (xr > cx && yb(xr) <= y) xr--; P(im, xl - 1, y, idx(DT, 3)); P(im, xr + 1, y, idx(DT, 1.2)); } }
    // the sag silted level with leaf mould, lit along the walking line
    for (let x = 0; x < S; x++) for (let j = 0; j < dip(x); j++) P(im, x, j, idx(DT, j === 0 ? 2.2 : 1.2));
    turfFront(im, 7, { shaggy: true, dip });
    return rebase(im);
  } },
];

// the walked top of a floor is its lit band: these get their top rows raised a step along their ramps (the back walls' means stay under them)
const LIT = { by_yew_litter: [1, 1, 0], by_gravel_walk: [1, 1, 0] };
for (const it of ITEMS) if (LIT[it.k]) { const p = it.paint; it.paint = () => { const im = p(); LIT[it.k].forEach((d, y) => { if (d) shade(im, d, y, y + 1); }); return rebase(im); }; }
