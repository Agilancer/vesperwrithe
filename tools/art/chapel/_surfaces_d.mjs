// The Chapel's surfaces, part D: eight floors (encaustic lily, brass-strip flags, effigy slabs, tumbling marble, Cosmati, glass-strewn,
// iron-grated and wax-splashed).
import { Tx, mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, WX, fld, plan, lay, relief, inLancet, inEll, lens, lilyMask, sd, inStar } from './_surfaces_kit.mjs';
const S = 128;

// irregular flagstones: rows [h, widths], tone b of ramp R, per-flag variation; returns blocks
const flagRows = [[32, [40, 32, 56], 0], [48, [24, 56, 48], 20], [48, [60, 28, 40], 8]];
function flags(tx, R, b, seed, jointTone = 2, rows = flagRows) {
  return lay(tx, rows, { joint: () => idx(R, jointTone), face: (x, y, i, j, w, h, bl) => { const v = hash(bl[0], bl[1], seed), t = b + (v < 0.25 ? -1 : v > 0.75 ? 1 : 0); return idx(R, t + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : 0)); } });
}

export const PART_D = [
  // 1. encaustic tiles of one design: a lily in a roundel, black and gold ring, diapered corners; the 16 px tile joints run over it
  { k: 'encaustic_lily_roundel', title: 'Encaustic tiles: one lily in a roundel', kind: 'floor', paint() {
    const tx = mk(S), L = lilyMask(64, 84, 3.3, 1);
    tx.paint((x, y) => { const d = Math.hypot(x + 0.5 - 64, y + 0.5 - 64), tX = Math.floor(x / 16), tY = Math.floor(y / 16);
      let c;
      if (d < 46) { c = idx(CP, 2); if (L(x, y)) c = idx(WX, 2); else if (Math.hypot(x + 0.5 - 64, y + 0.5 - 56) < 5) c = idx(GD, 3); }
      else if (d < 49) c = idx(GD, 3); else if (d < 55) c = (Math.floor(Math.atan2(y - 64, x - 64) / 0.2618) % 2 ? idx(IR, 1) : idx(IR, 2)); else if (d < 57.5) c = idx(GD, 3);
      else { const dx = Math.abs(((x + 64) % 128) - 64), dy = Math.abs(((y + 64) % 128) - 64); c = (tX + tY) % 2 ? idx(WX, 1) : idx(WX, 2);
        const lx = (x % 16) - 8, ly = (y % 16) - 8; if ((tX + tY) % 2 === 0 ? Math.abs(lx) + Math.abs(ly) < 6 : Math.abs(lx) + Math.abs(ly) < 3) c = (tX + tY) % 2 ? idx(CP, 2) : idx(IR, 1); }
      return c; });
    tx.paint((x, y) => (x % 16 === 15 || y % 16 === 15) ? idx(ST, 2) : ((x % 16 === 0 || y % 16 === 0) ? null : null));
    return tx.img();
  } },

  // 2. nave flags, white and blue-grey, laid with strips of brass between them; the big flags carry a brass lozenge
  { k: 'brass_strip_flags', title: 'Nave flags with brass strips and lozenges', kind: 'floor', paint() {
    const tx = mk(S), bl = flags(tx, MB, 5, 14, 3);
    tx.paint((x, y) => (hash(Math.floor(x / 4), Math.floor(y / 4), 8) < 0.07 && tx.g(x, y) !== idx(MB, 3) ? null : null));
    // brass strip along each joint (2 px), a stud at the crossings
    const J = new Set(); for (const [x, y, w, h] of bl) { for (let i = 0; i < w; i++) J.add(((x + i) % S) + ',' + ((y + h - 1) % S)); for (let j = 0; j < h; j++) J.add(((x + w - 1) % S) + ',' + ((y + j) % S)); }
    for (const k of J) { const [x, y] = k.split(',').map(Number); tx.p(x, y, idx(BZ, 4)); tx.p(x, y - 1, idx(BZ, 5)); tx.p(x - 1, y, idx(BZ, 5)); tx.p(x + 1, y, idx(BZ, 2)); }
    for (const k of J) { const [x, y] = k.split(',').map(Number); tx.p(x, y, idx(BZ, 4)); }
    for (const [x, y, w, h] of bl) { const cx = x + w / 2, cy = y + h / 2; if (w >= 40 && h >= 40) { const r = Math.min(w, h) / 2 - 7; for (let k = 0; k < 4 * r; k++) { const a = k / (4 * r) * 4; const seg = Math.floor(a), t = a - seg, pts = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], p = pts[seg], q = pts[(seg + 1) % 4]; tx.p(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, idx(BZ, 5)); tx.p(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + 1, idx(BZ, 2)); } tx.glyph(cx - 2, cy - 2, '.xx.|xxxx|xxxx|.xx.', { x: idx(BZ, 4) }); } }
    for (const [x, y, w, h] of bl) for (let k = 0; k < 2; k++) if (hash(x, y, 40 + k) < 0.5) { const px = x + 4 + Math.floor(hash(x, y, 50 + k) * (w - 12)), py = y + 3 + Math.floor(hash(x, y, 60 + k) * (h - 8)); if (w < 40 || h < 40) for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) tx.p(px + i, py + j, idx(MB, 3)); }
    return tx.img();
  } },

  // 3. two tomb slabs side by side, each with an incised effigy (a knight, an abbess with her crozier) and a marginal inscription
  { k: 'effigy_slabs', title: 'Tomb slabs with incised effigies', kind: 'floor', paint() {
    const tx = mk(S);
    lay(tx, [[128, [64, 64], 0]], { joint: () => idx(ST, 1), face: (x, y, i, j, w, h) => idx(MB, 5 + (i === 0 ? 1 : i === w - 1 ? -1 : 0) + (x < 64 ? 0 : -1)) });
    const eff = (x, y, cx, kind) => { const dx = x + 0.5 - cx, dy = y - 22;
      if (dy >= 0 && dy < 12) return Math.hypot(dx, (dy - 6) * 1.1) < (kind ? 5.5 : 5);
      if (kind === 0 && dy >= 12 && dy < 18) return Math.abs(dx) < 2.2 || (dy < 14 && Math.abs(dx) < 6);
      if (dy >= 12 && dy < 74) { const hw = kind ? 5.5 + (dy - 12) * 0.2 : (dy < 44 ? 7.5 : 5); return Math.abs(dx) < hw + (kind === 1 && dy > 40 ? 1.5 : 0); }
      if (dy >= 74 && dy < 82 && kind === 0) return Math.abs(Math.abs(dx) - 3) < 2.6;
      if (kind === 1 && dy >= 74 && dy < 84) return Math.abs(dx) < 11.5 - 0; return false; };
    const crozier = (x, y, cx) => Math.abs(x + 0.5 - (cx + 17)) < 0.9 && y > 30 && y < 104 || (y >= 24 && y < 34 && Math.abs(Math.hypot(x + 0.5 - (cx + 21), y + 0.5 - 30) - 4) < 1);
    const sword = (x, y, cx) => Math.abs(x + 0.5 - (cx - 16)) < 0.9 && y > 38 && y < 100 || (Math.abs(x + 0.5 - (cx - 16)) < 4 && y > 38 && y < 41);
    const border = (x, y, x0) => { const lx = x - x0, rim = Math.min(lx, 63 - lx, y, 127 - y); if (rim < 4 || rim > 6) return false; const t = rim === 5 ? 0 : 1; const run = rim <= 6 && ((x + y) >> 0) % 7 < 5 && (hash((x >> 2) + (y >> 2), 3, 9) < 0.8); return rim === 5 ? run : false; };
    relief(tx, (x, y) => (x < 64 ? eff(x, y, 32, 0) || sword(x, y, 32) : eff(x, y, 96, 1) || crozier(x, y, 96)) || border(x, y, x < 64 ? 0 : 64), MB, 4, { raised: false, hi: 2, lo: 2 });
    // a plain brass lozenge nail at each slab corner
    for (const x of [8, 56, 72, 120]) for (const y of [8, 120]) { tx.p(x, y, idx(BZ, 5)); tx.p(x + 1, y, idx(BZ, 4)); tx.p(x, y + 1, idx(BZ, 3)); tx.p(x + 1, y + 1, idx(BZ, 2)); }
    return tx.img();
  } },

  // 4. tumbling blocks in three marbles: white tops, blue-grey left faces, black right faces, each cube with its own veining
  { k: 'tumbling_block_marble', title: 'Tumbling-block marble: white, blue-grey, black', kind: 'floor', paint() {
    const tx = mk(S), F = fld(S, 31, { n: 5, maxf: 4, dir: 0.7 });
    tx.paint((x, y) => {
      let best = null;
      for (let j = -1; j <= 4; j++) for (let i = -1; i <= 4; i++) { const cx = i * 32 + (((j % 4) + 4) % 2 ? 16 : 0), cy = j * 32 + 16, dx = x + 0.5 - cx, dy = y + 0.5 - cy;
        for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) { const ex = dx + ox, ey = dy + oy; if (Math.abs(ex) > 16 || Math.abs(ey) > 20) continue; const peak = 20 - Math.abs(ex) * 0.5; if (Math.abs(ey) > peak && false) continue; if (ey < -(20 - Math.abs(ex) * 0.5) || ey > 20 - Math.abs(ex) * 0.5 + 0) continue;
          const topMid = -4 - Math.abs(ex) * 0.5; const face = ey < topMid ? 0 : ex < 0 ? 1 : 2; best = [face, ex, ey, i, j, ey < topMid - 0]; } }
      if (!best) return idx(ST, 1);
      const [face, ex, ey, i, j] = best, v = F(x * 1.3, y * 1.3), edge = (face === 0 && (ey < -19.5 + Math.abs(ex) * 0.5 + 1 || Math.abs(ex) > 15)) || (face === 1 && ex < -15) || (face === 2 && ex > 15) || Math.abs(ey + 4 + Math.abs(ex) * 0.5) < 0.6;
      if (edge) return idx(ST, 1);
      const R = face === 0 ? MB : face === 1 ? MB : ST, b = face === 0 ? 6 : face === 1 ? 4 : 2, vein = Math.abs(v - 0.1) < 0.07 || Math.abs(v + 0.55) < 0.05;
      return idx(R, b + (vein ? (face === 2 ? 2 : -1) : 0) + (face === 0 && ey < -17 + Math.abs(ex) * 0.5 ? 1 : 0)); });
    return tx.img();
  } },

  // 5. Cosmati pavement: a porphyry roundel in a guilloche band, a gold frame, smaller roundels at the corners, all in tesserae
  { k: 'cosmati_roundel', title: 'Cosmati pavement: porphyry and guilloche', kind: 'floor', paint() {
    const tx = mk(S), P = fld(S, 6, { n: 5, maxf: 5 });
    const tess = (x, y) => hash(x >> 1, y >> 1, 12);
    tx.paint((x, y) => { const dx = x + 0.5 - 64, dy = y + 0.5 - 64, d = Math.hypot(dx, dy), ad = Math.max(Math.abs(dx), Math.abs(dy)), tj = tess(x, y);
      const cd = Math.min(Math.hypot(sd(x + 0.5, S), sd(y + 0.5, S)), 999);
      if (d < 34) return idx(CP, 1 + (P(x * 1.5, y * 1.5) > 0.2 ? 1 : 0) + (tj < 0.12 ? 1 : 0) - (d > 31 ? 1 : 0));
      if (d < 37) return idx(GD, 3 + (tj < 0.3 ? 1 : 0));
      if (d < 50) { const th = Math.atan2(dy, dx), w = 4 * Math.sin(th * 14), r1 = 43.5 + w * 0.7, r2 = 43.5 - w * 0.7; const a = Math.abs(d - r1) < 2.2, b = Math.abs(d - r2) < 2.2, over = Math.cos(th * 14) > 0;
        if (a && (!b || over)) return idx(GD, 3 + (tj < 0.35 ? 1 : 0)); if (b) return idx(MB, 6 + (tj < 0.25 ? 1 : 0)); return idx(IR, 1 + (tj < 0.3 ? 1 : 0)); }
      if (d < 52) return idx(GD, 3);
      if (ad > 56 && ad < 62) return ad < 58 ? idx(IR, 1) : idx(GD, 3 + (tj < 0.3 ? 1 : 0));
      if (cd < 16) { if (cd < 9) return idx(CP, 1 + (tj < 0.2 ? 1 : 0)); if (cd < 11) return idx(GD, 3); return idx(IR, 1 + (tj < 0.3 ? 1 : 0)); }
      return idx(MB, 5 + (tj < 0.15 ? 1 : tj > 0.9 ? -1 : 0) + (((x >> 3) + (y >> 3)) % 2 ? 0 : -1)); });
    return tx.img();
  } },

  // 6. flags under a smashed window: coloured glass shards, pale dust, and the lit shape of a pane of blue light across them
  { k: 'glass_strewn_flags', title: 'Flags strewn with fallen stained glass', kind: 'floor', paint() {
    const tx = mk(S); flags(tx, ST, 5, 77, 3);
    const D = fld(S, 18, { n: 4, maxf: 2 });
    tx.paint((x, y) => (D(x, y) > 0.45 ? idx(MB, 5 + (D(x, y) > 0.6 ? 1 : 0)) : null));
    for (let k = 0; k < 34; k++) { const cx = hash(k, 1, 3) * S, cy = hash(k, 2, 3) * S, R = [GL, GRd, GG, GL][k % 4], b = k % 4 === 1 ? 2 : 3;
      for (let t = 0; t < 2 + (k % 3); t++) { const a = hash(k, t, 7) * 6.28, r = 2 + hash(k, t, 8) * 3.5, ox = cx + Math.cos(a + 1) * 4 * t, oy = cy + Math.sin(a + 1) * 3 * t, pts = [0, 1, 2].map((n) => [ox + Math.cos(a + n * 2.2) * r * (0.6 + 0.5 * hash(k, n, t)), oy + Math.sin(a + n * 2.2) * r * (0.6 + 0.5 * hash(k, n, t + 9))]);
        tx.poly(pts, (x, y) => idx(R, b + ((x - ox) - (y - oy) > r * 0.4 ? 1 : 0))); } }
    return tx.img();
  } },

  // 7. flags with cast-iron heating grilles: a frame, bars, and a lily cut through the plate
  { k: 'lily_grille_flags', title: 'Flags with lily-pierced iron grilles', kind: 'floor', paint() {
    const tx = mk(S); flags(tx, MB, 4, 52, 3, [[48, [64, 64], 0], [32, [40, 88], 30], [48, [50, 78], 12]]);
    for (const [gx, gy] of [[16, 8], [74, 74]]) {
      relief(tx, (x, y) => x >= gx && x < gx + 36 && y >= gy && y < gy + 44, IR, 3, { hi: 2, lo: 1 });
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const hx = gx + 8 + i * 10, hy = gy + 8 + j * 9; for (let y = hy - 3; y <= hy + 3; y++) for (let x = hx - 3; x <= hx + 3; x++) { const d = Math.hypot(x - hx, y - hy); if (d <= 3.1) tx.p(x, y, idx(DP, 0)); if (d > 2.4 && d <= 3.4 && x - hx + (hy - y) > 2) tx.p(x, y, idx(IR, 4)); } }
      for (const [rx, ry] of [[gx + 1, gy + 1], [gx + 33, gy + 1], [gx + 1, gy + 41], [gx + 33, gy + 41]]) { tx.p(rx, ry, idx(IR, 5)); tx.p(rx + 1, ry, idx(IR, 4)); tx.p(rx, ry + 1, idx(IR, 2)); }
    }
    return tx.img();
  } },

  // 8. flags where the candles are lit: splashed wax in pale puddles with drip tails, and soot above them
  { k: 'wax_splashed_flags', title: 'Flags splashed with candle wax and soot', kind: 'floor', paint() {
    const tx = mk(S); flags(tx, ST, 4, 91, 2, [[40, [32, 48, 48], 10], [40, [56, 40, 32], 0], [48, [40, 40, 48], 22]]);
    const wax = new Set(), soot = fld(S, 28, { n: 4, maxf: 3 });
    tx.paint((x, y) => (soot(x, y) > 0.7 ? idx(ST, 3) : null));
    for (let k = 0; k < 11; k++) { const cx = Math.floor(hash(k, 1, 5) * S), cy = Math.floor(hash(k, 2, 5) * S), r = 3 + hash(k, 3, 5) * 5;
      for (let j = -9; j <= 9; j++) for (let i = -12; i <= 12; i++) { const wob = 1 + 0.25 * Math.sin(Math.atan2(j, i) * 3 + k); if (Math.hypot(i + 0.5, (j + 0.5) * 1.4) <= r * wob) wax.add(((cx + i + S) % S) + ',' + ((cy + j + S) % S)); }
      for (let t = 0; t < 2; t++) { const ox = cx + Math.round((hash(k, t, 6) - 0.5) * 1.2 * r), L = 3 + Math.floor(hash(k, t, 7) * 4); for (let j = 0; j < L; j++) for (let i = 0; i < 2; i++) wax.add(((ox + i + S) % S) + ',' + ((cy + Math.floor(r / 1.4) - 1 + j + S) % S)); } }
    relief(tx, (x, y) => wax.has(x + ',' + y), WX, 1, { hi: 1, lo: 1, w: 1 });
    return tx.img();
  } },
];
