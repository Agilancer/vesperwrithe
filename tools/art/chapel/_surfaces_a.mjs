// The Chapel's surfaces, part A: walls of glass, carved limestone and painted things (128 px tori unless a plain course will do).
import { Tx, mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, EA, fld, plan, lay, relief, inLancet, inOgee, inEll, lens, lilyMask, sd, rnd } from './_surfaces_kit.mjs';

const S = 128;
// limestone ashlar with an 8 px course: base tone b of ramp R, quiet variation
export const ashlar = (tx, R, b, seed, lo = 22, hi = 40, o = {}) => lay(tx, plan(tx.S, tx.S / 8, 8, lo, hi, seed, 7), {
  joint: () => idx(R, b - 2),
  face: (x, y, i, j, w, h, bl) => idx(R, b + (hash(bl[0], bl[1], seed) < 0.18 ? -1 : hash(bl[0], bl[1], seed) > 0.85 ? 1 : 0) + (j === 0 ? 1 : j === h - 1 ? -1 : 0) + (i === w - 1 ? 1 : 0) + (o.f ? o.f(x, y, i, j) : 0)),
});
const glass = (R, t) => [R, t];
// a window: lancet cut through the wall with a lit west jamb, a dark east jamb and head, a lit sill; fn(x, y, i, j) -> [ramp, tone] for the glass
export function window(tx, cx, sy, hw, bot, fn) {
  const rev = 4;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const X = ((x - cx + S / 2 + S * 4) % S) - S / 2 + cx, outer = inLancet(X, y, cx, sy, hw) && y <= bot;
    if (!outer) continue;
    const inner = inLancet(X, y, cx, sy + 1, hw - rev) && y <= bot - 4;
    if (inner) { const [R, t] = fn(X - cx, y); tx.p(x, y, idx(R, t)); }
    else if (y > bot - 4) tx.p(x, y, idx(ST, y === bot - 3 ? 7 : 5));
    else tx.p(x, y, idx(ST, y < sy - hw * 0.9 ? 2 : X < cx ? 6 : 2));
  }
}
const lead = IR[1];

export const PART_A = [
  // 1. two lancets of different glass: one of diamond quarries (blue, gold lights, red roundels), one of square panes in stripes
  { k: 'lancet_glass_row', title: 'Two lancet windows of stained glass', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, ST, 5, 91, 22, 40);
    const beam = (x, y) => ((x + y * 0.7 + 400) % 44) < 6 ? 1 : 0;
    window(tx, 34, 38, 14, 114, (i, y) => {
      const p = i / 4 + y / 6, q = i / 4 - y / 6, fp = ((p / 2) % 1 + 1) % 1, fq = ((q / 2) % 1 + 1) % 1;
      if (fp < 0.13 || fq < 0.13) return [IR, 1];
      const I = Math.floor(p / 2), J = Math.floor(q / 2), ring = Math.hypot(i, y - 64);
      if (ring < 8) return ring > 5.5 ? [GG, 3 + beam(i + 34, y)] : [GRd, 3 + beam(i + 34, y)];
      const edge = !inLancet(i + 34, y, 34, 39, 9) || y > 104;
      if (edge) return [GRd, 2 + (i > 0 ? 1 : 0) + beam(i + 34, y)];
      return (I + 2 * J) % 5 === 0 ? [GG, 3 + beam(i + 34, y)] : [GL, 3 + (hash(I, J, 4) < 0.4 ? 1 : 0) + beam(i + 34, y)];
    });
    window(tx, 94, 30, 16, 108, (i, y) => {
      const gx = Math.floor((i + 40) / 9), gy = Math.floor((y + 40) / 10), lx = (i + 40) % 9, ly = (y + 40) % 10;
      if (lx === 0 || ly === 0) return [IR, 1];
      if (y < 30 && Math.hypot(i, y - 22) < 9 && Math.hypot(i, y - 22) > 7) return [IR, 1];
      if (y < 30 && Math.hypot(i, y - 22) < 7) return [GRd, 3 + beam(i + 94, y)];
      const band = Math.floor((y - 30) / 20);
      if (band >= 0 && band % 2 === 1) return [MB, 4 + (lx > 5 ? 1 : 0) + beam(i + 94, y)];
      const k = (gx + gy * 2 + 9) % 3;
      return [k === 0 ? GL : k === 1 ? GRd : GG, 3 + beam(i + 94, y)];
    });
    return tx.img();
  } },

  // 2. a rose window: twelve bays between spokes, an outer ring of twelve small lights, a gold eye
  { k: 'rose_window_wall', title: 'Rose window set in a clerestory wall', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, ST, 5, 17, 20, 38);
    const cx = 64, cy = 64, beam = (x, y) => (((x - y * 0.6 + 600) % 48) < 7 ? 1 : 0);
    const ang = (x, y) => (Math.atan2(y + 0.5 - cy, x + 0.5 - cx) + 6.2832 * 2) % 6.2832, bay = (x, y) => Math.floor(ang(x, y) / (6.2832 / 12));
    const trac = (x, y) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > 54) return false; if (d > 49) return true; if (d > 39 && d < 49) { const a = ang(x, y), k = Math.round(a / (6.2832 / 12)), a0 = k * 6.2832 / 12, px = cx + 44 * Math.cos(a0), py = cy + 44 * Math.sin(a0); return Math.hypot(x + 0.5 - px, y + 0.5 - py) > 4.3; }
      if (d >= 38 && d <= 40) return true; if (d > 9 && d <= 11) return true; if (d <= 4.5 && d >= 3) return true;
      if (d > 11 && d < 38) { const a = ang(x, y), f = ((a / (6.2832 / 12)) % 1), perp = Math.min(f, 1 - f) * d * 6.2832 / 12; if (perp < 1.2) return true; if (Math.abs(d - 24) < 1.2) return true; } return false; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > 54) continue;
      const b = bay(x, y); let c;
      if (d < 3) c = [GRd, 3]; else if (d < 11) c = [GG, 3]; else if (d < 38) c = d < 24 ? (b % 3 === 0 ? [GG, 3] : b % 3 === 1 ? [GL, 3] : [GRd, 3]) : (b % 3 === 0 ? [GL, 3] : b % 3 === 1 ? [GRd, 3] : [GL, 4]);
      else c = b % 2 ? [GRd, 3] : [GG, 3];
      tx.p(x, y, idx(c[0], c[1] + beam(x, y))); }
    relief(tx, trac, ST, 5, { hi: 2, lo: 3 });
    return tx.img();
  } },

  // 3. limestone carved in two recessed bands, each a climbing Madonna lily with its blooms; plain ashlar between
  { k: 'lily_limestone', title: 'Limestone with climbing lily bands', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, MB, 5, 29, 24, 40);
    const bands = [[8, 30, [[22, 1.1, 1], [64, 0.9, -1], [106, 1.1, 1]]], [78, 100, [[40, 0.95, -1], [82, 1.15, 1], [122, 0.85, -1]]]];
    for (const [x0, x1, bl] of bands) {
      relief(tx, (x, y) => x >= x0 && x < x1, MB, 3, { raised: false, hi: 2, lo: 2, w: 1 });
      const cx = (x0 + x1) / 2, ms = bl.map(([cy, k, f]) => lilyMask(cx, cy, k, f)), vine = (x, y) => Math.abs(x + 0.5 - cx - 2.5 * Math.sin(y * 0.17)) < 0.9 && y % 2 < 2;
      relief(tx, (x, y) => x > x0 + 1 && x < x1 - 1 && (vine(x, sd(y, S) + 0) || ms.some((m) => m(x, y) || m(x, y + S) || m(x, y - S))), MB, 6, { hi: 1, lo: 2 });
    }
    return tx.img();
  } },

  // 4. an interlaced arcade (Norman): round arches that cross, on shafted columns, in two scales
  { k: 'interlaced_arcade', title: 'Interlaced arcade, two tiers', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, ST, 4, 5, 14, 24, { f: (x, y) => (Math.floor(y / 64) ? 0 : 0) });
    const tiers = [[44, 32, 12], [108, 16, 90]];
    const arc = (x, y) => { for (const [y0, s, x0] of tiers) for (let k = 0; k < 128 / s; k++) { const cx = ((k * s + s + x0 - 12 + 128) % 128), dx = sd(x - cx, 128); if (y <= y0 && Math.abs(Math.hypot(dx, y + 0.5 - y0) - s) < 1.9) return true; } return false; };
    const shaft = (x, y) => { for (const [y0, s, x0] of tiers) { const rows = y0 === 44 ? [44, 62] : [108, 124]; if (y < rows[0] + 3 || y > rows[1]) continue; for (let k = 0; k < 128 / s; k++) { const cx = (k * s + x0 - 12 + 128) % 128; if (Math.abs(sd(x - cx, 128) + 0.5) < 2.7) return true; } } return false; };
    relief(tx, (x, y) => y <= 44 + 0 && false, ST, 3);
    // recess behind arches
    for (const [y0, s, x0] of tiers) for (let y = y0 - s; y < y0 + 1; y++) for (let x = 0; x < S; x++) { if (arc(x, y)) continue; let inside = false; for (let k = 0; k < 128 / s; k++) { const cx = (k * s + s + x0 - 12 + 128) % 128; if (Math.hypot(sd(x - cx, 128), y + 0.5 - y0) < s - 2) inside = true; } if (inside) tx.p(x, y, idx(ST, 2 + (sd(x - (x0 - 12), s) % 8 === 0 ? 0 : 0))); }
    relief(tx, arc, MB, 5, { hi: 2, lo: 3 });
    for (const [y0, s, x0] of tiers) relief(tx, (x, y) => shaft(x, y) && y >= y0 - 1, MB, 4, { t: 0, hi: 2, lo: 2 });
    for (let x = 0; x < S; x++) { for (const [y, cs] of [[63, 0], [64, 1], [127, 0], [0, 1]]) tx.p(x, y, idx(MB, cs ? 3 : 6)); }
    return tx.img();
  } },
];
