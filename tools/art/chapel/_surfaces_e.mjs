// The Chapel's surfaces, part E: six ceilings seen from below (starred vault, angel panels, fan vault, leaking vault, bell-loft joists, star vault).
import { Tx, mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, WX, fld, relief, inEll, lens, sd, inStar, inOgee } from './_surfaces_kit.mjs';
const S = 128;
// a set of torus pixels along thick segments
function segs(list, w = 1) { const set = new Set(); for (const [x0, y0, x1, y1] of list) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2); for (let k = 0; k <= n; k++) { const x = x0 + ((x1 - x0) * k) / n, y = y0 + ((y1 - y0) * k) / n; for (let j = -w; j <= w; j++) for (let i = -w; i <= w; i++) if (Math.hypot(i, j) <= w + 0.3) set.add((((Math.round(x) + i) % S + S) % S) + ',' + (((Math.round(y) + j) % S + S) % S)); } } return set; }
const dome = (tx, cx, cy, r, R, b) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; const l = ((x + 0.5) * 0.6 - (y + 0.5) * 0.6) / r + Math.sqrt(1 - (d / r) ** 2) * 0.55; tx.p(cx + x, cy + y, idx(R, b + (d > r - 1 ? -1 : l > 0.7 ? 2 : l > 0.35 ? 1 : l > 0 ? 0 : -1))); } };
const distSeg = (x, y, x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - (x0 + t * dx), y - (y0 + t * dy)); };

export const PART_E = [
  // 1. a quadripartite vault bay painted blue, strewn with gold stars of five sizes, stone ribs and a gold boss
  { k: 'blue_star_vault', title: 'Ribbed vault painted blue with gold stars', kind: 'ceiling', paint() {
    const tx = mk(S);
    const ribD = (x, y) => Math.min(Math.abs(sd(x - y, S)) * 0.7071, Math.abs(sd(x + y, S)) * 0.7071, Math.abs(sd(x, S)), Math.abs(sd(y, S)));
    tx.paint((x, y) => { const d = ribD(x + 0.5, y + 0.5); return idx(GL, d < 8 ? 1 : d < 20 ? 2 : 2 + ((x + y) % 2 ? 0 : 0)); });
    // courses of the webs: a faint line every 16 px parallel to the nearest edge rib
    const stars = []; for (let k = 0; k < 26; k++) { const sx = hash(k, 1, 6) * S, sy = hash(k, 2, 6) * S; if (ribD(sx, sy) < 9) continue; stars.push([sx, sy, [3, 4, 5, 3, 6, 4][k % 6]]); }
    for (const [sx, sy, r] of stars) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (inStar(sx + i, sy + j, sx, sy, r, 5, 0.42)) tx.p(Math.floor(sx) + i, Math.floor(sy) + j, idx(GG, 3 + (i > 0 && j < 0 ? 1 : 0)));
    relief(tx, (x, y) => ribD(x + 0.5, y + 0.5) < 3.2, MB, 5, { hi: 2, lo: 2, w: 1, t: (x, y) => 0 });
    dome(tx, 64, 64, 9, GD, 3); tx.glyph(61, 60, '..xx..|.xxxx.|.xxxx.|xxxxxx|xxxxxx|.x..x.', { x: idx(GD, 1) });
    return tx.img();
  } },

  // 2. a boarded roof of oak in panels, each with a carved angel (wings raised, or wings lowered and hands joined), halo and robe
  { k: 'angel_roof_panels', title: 'Oak roof panels with carved angels', kind: 'ceiling', paint() {
    const tx = mk(S, WD, 2), G = fld(S, 5, { n: 5, maxf: 5, dir: 0 });
    tx.paint((x, y) => (G(x * 0.4, y * 2.2) > 0.5 ? idx(WD, 1) : null));
    for (const [px, py, up] of [[0, 0, 1], [64, 0, 0], [0, 64, 0], [64, 64, 1]]) {
      const cx = px + 32, cy = py + 34;
      relief(tx, (x, y) => x >= px + 4 && x < px + 60 && y >= py + 4 && y < py + 60, WD, 2, { raised: false, hi: 1, lo: 1, w: 2 });
      const wing = (x, y, s) => up ? lens(x, y, cx + s * 3, cy + 3, 24, 6.5, s > 0 ? -0.95 : Math.PI + 0.95) || lens(x, y, cx + s * 3, cy + 9, 18, 4.5, s > 0 ? -0.35 : Math.PI + 0.35) : lens(x, y, cx + s * 3, cy - 1, 25, 6, s > 0 ? 0.55 : Math.PI - 0.55) || lens(x, y, cx + s * 3, cy - 3, 18, 4, s > 0 ? -0.2 : Math.PI + 0.2);
      const body = (x, y) => { const dx = x + 0.5 - cx, dy = y - cy; if (dy >= -4 && dy < 28) return Math.abs(dx) < 5 + (dy > 8 ? (dy - 8) * 0.22 : 0) ; return false; };
      relief(tx, (x, y) => wing(x, y, 1) || wing(x, y, -1), WD, 4, { hi: 1, lo: 1 });
      relief(tx, (x, y) => body(x, y), WD, 3, { hi: 1, lo: 1 });
      relief(tx, (x, y) => inEll(x, y, cx, cy - 8, 5, 5.5), WD, 5, { hi: 1, lo: 1 });
      for (let y = cy - 20; y <= cy + 4; y++) for (let x = cx - 12; x <= cx + 12; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - (cy - 8)); if (d > 8.6 && d < 10.2) tx.p(x, y, idx(GD, 3 + (x > cx ? 1 : 0))); }
      if (!up) { tx.rect(cx - 2, cy + 2, 4, 5, idx(WD, 5)); } else { tx.rect(cx - 1, cy + 4, 2, 10, idx(WD, 5)); }
      tx.p(cx - 2, cy - 9, idx(WD, 1)); tx.p(cx + 1, cy - 9, idx(WD, 1));
      for (const [bx, by] of [[px + 6, py + 6], [px + 55, py + 6], [px + 6, py + 55], [px + 55, py + 55]]) { tx.p(bx, by, idx(IR, 4)); tx.p(bx + 1, by, idx(IR, 3)); tx.p(bx, by + 1, idx(IR, 2)); }
    }
    for (let x = 0; x < S; x++) for (const y of [0, 1, 64, 65]) tx.p(x, y, idx(WD, y % 64 === 0 ? 5 : 3));
    for (let y = 0; y < S; y++) for (const x of [0, 1, 64, 65]) tx.p(x, y, idx(WD, x % 64 === 0 ? 5 : 3));
    return tx.img();
  } },

  // 3. a fan vault: stone cones radiating from the springers, concentric transoms, a boss in each lozenge between the fans
  { k: 'fan_vault_cones', title: 'Fan vault of radiating ribs', kind: 'ceiling', paint() {
    const tx = mk(S);
    const C = [[0, 0], [64, 64]], rb = (a, k) => Math.abs(((a * 16 / 6.2832) % 1 + 1) % 1 - 0.5);
    tx.paint((x, y) => { let bd = 1e9, bc = null; for (const [cx, cy] of C) for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { const d = Math.hypot(x + 0.5 - cx - ox, y + 0.5 - cy - oy); if (d < bd) { bd = d; bc = [cx + ox, cy + oy]; } }
      if (bd < 47) { const a = Math.atan2(y + 0.5 - bc[1], x + 0.5 - bc[0]), f = rb(a, 0), rib = f > 0.5 - 1.1 / Math.max(6, bd) / 1 * 1.6 && true; const ringD = [17, 31, 45].find((r) => Math.abs(bd - r) < 1.2);
        if (ringD) return idx(MB, 6); if (f > 0.5 - 0.075 * 6 / Math.max(5, bd) * 1.2 && bd > 6) return idx(MB, 6 - (a < 0 ? 0 : 1));
        const lit = (Math.cos(a - 5.5) > 0.2) ? 1 : 0; return idx(MB, 4 + lit - (bd < 8 ? 1 : 0) + (f < 0.12 ? -1 : 0)); }
      return idx(ST, 3 + ((x + y) % 64 < 32 ? 0 : 0)); });
    for (const [bx, by] of [[64, 0], [0, 64], [128, 64], [64, 128]]) dome(tx, bx, by, 6, BZ, 4);
    return tx.img();
  } },

  // 4. a vault whose blue paint has peeled to the stone: water runs from the ribs, lime crust at the springers, cracks across the webs
  { k: 'leaking_vault', title: 'Vault with peeled paint and water stains', kind: 'ceiling', paint() {
    const tx = mk(S), F = fld(S, 41, { n: 5, maxf: 3 }), D = fld(S, 43, { n: 5, maxf: 4, dir: 0 }), K = fld(S, 47, { n: 4, maxf: 6 });
    const ribD = (x, y) => Math.min(Math.abs(sd(x - y, S)) * 0.7071, Math.abs(sd(x + y, S)) * 0.7071, Math.abs(sd(x, S)), Math.abs(sd(y, S)));
    tx.paint((x, y) => { const d = ribD(x + 0.5, y + 0.5), f = F(x, y), blue = f > 0.05; let c = blue ? idx(GL, d < 8 ? 1 : 2) : idx(ST, 3 + (K(x, y) > 0.3 ? 1 : 0) - (d < 8 ? 1 : 0));
      if (D(x * 0.5, y * 2) > 0.6) c = blue ? idx(GL, 0) : idx(ST, 1); return c; });
    tx.paint((x, y) => (Math.abs(K(x * 1.4, y * 1.4)) < 0.035 && F(x, y) < 0.3 ? idx(ST, 1) : null));
    relief(tx, (x, y) => ribD(x + 0.5, y + 0.5) < 3.2, MB, 4, { hi: 2, lo: 2, t: (x, y) => (D(x * 0.5, y * 2) > 0.5 ? -2 : 0) });
    return tx.img();
  } },

  // 5. the underside of the bell loft: two heavy chamfered tie-beams, boards laid across them, a rope hole with an iron collar, a trap
  { k: 'bell_loft_joists', title: 'Bell-loft beams, boards, rope hole and trap', kind: 'ceiling', paint() {
    const tx = mk(S), G = fld(S, 9, { n: 6, maxf: 6, dir: 0 });
    tx.paint((x, y) => { const bx = Math.floor(x / 14), lx = x % 14; let t = 2 + (lx === 0 ? -1 : lx === 13 ? 1 : 0) + (hash(bx, 3, 2) < 0.3 ? -1 : 0); if (G(x * 0.3, y * 3) > 0.55) t -= 1; return idx(WD, t); });
    for (const y0 of [0, 64]) relief(tx, (x, y) => y >= y0 + 0 && y < y0 + 20, WD, 3, { hi: 1, lo: 2, w: 2, t: (x, y) => (G(x * 0.25, y * 2.5) > 0.5 ? -1 : 0) });
    for (const y0 of [0, 64]) for (const x of [10, 52, 94]) { tx.p(x, y0 + 10, idx(IR, 4)); tx.p(x + 1, y0 + 10, idx(IR, 3)); tx.p(x, y0 + 11, idx(IR, 2)); tx.p(x + 1, y0 + 11, idx(IR, 1)); }
    tx.paint((x, y) => { const d = Math.hypot(x + 0.5 - 38, y + 0.5 - 42); if (d < 4) return idx(DP, 0); if (d < 6.5) return idx(IR, d > 5 ? 2 : 3 + (x > 38 ? 1 : 0)); return null; });
    relief(tx, (x, y) => x >= 80 && x < 116 && y >= 24 && y < 60, WD, 4, { hi: 1, lo: 2, w: 1 });
    relief(tx, (x, y) => x >= 85 && x < 111 && y >= 29 && y < 55, WD, 3, { raised: false, hi: 1, lo: 1 });
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) tx.p(98 - 2 + (i % 2) * 0 + 0, 40, idx(IR, 4));
    tx.rect(96, 38, 4, 3, idx(IR, 3)); tx.rect(96, 38, 4, 1, idx(IR, 5)); for (const [x, y] of [[83, 27], [112, 27], [83, 57], [112, 57]]) { tx.p(x, y, idx(IR, 4)); tx.p(x + 1, y, idx(IR, 3)); tx.p(x, y + 1, idx(IR, 2)); }
    return tx.img();
  } },

  // 6. a lierne star vault in pale stone: an eight-ribbed star, an octagon of liernes, tiercerons to the corners, carved lily bosses
  { k: 'lierne_star_vault', title: 'Lierne star vault in white stone', kind: 'ceiling', paint() {
    const tx = mk(S), cx = 64, cy = 64, v = (k, r) => [cx + r * Math.cos(k * Math.PI / 4 + Math.PI / 8), cy + r * Math.sin(k * Math.PI / 4 + Math.PI / 8)];
    const list = []; for (let k = 0; k < 8; k++) { const [x0, y0] = v(k, 36), [x1, y1] = v((k + 1) % 8, 36); list.push([x0, y0, x1, y1]); list.push([cx, cy, ...v(k, 36)]); }
    list.push([0, 64, 128, 64]); list.push([64, 0, 64, 128]);
    const rib = segs(list, 1), edge = segs([[0, 0, 0, 128], [0, 0, 128, 0]], 1);
    tx.paint((x, y) => { const d = Math.hypot(x + 0.5 - 64, y + 0.5 - 64); return idx(MB, d < 36 ? 5 : 4 + ((((x >> 4) + (y >> 4)) % 2) ? 0 : 0)); });
    relief(tx, (x, y) => rib.has(x + ',' + y) || edge.has(x + ',' + y), MB, 6, { hi: 1, lo: 2, w: 1 });
    for (let k = 0; k < 8; k++) { const [x, y] = v(k, 36); dome(tx, Math.round(x), Math.round(y), 4, MB, 6); }
    dome(tx, 64, 64, 8, BZ, 4); tx.glyph(61, 60, '..xx..|.xxxx.|.xxxx.|xxxxxx|xxxxxx|.x..x.', { x: idx(BZ, 1) });
    for (const [x, y] of [[0, 0], [64, 0], [0, 64], [64, 64].map((q) => q)]) if (!(x === 64 && y === 64)) dome(tx, x, y, 4, MB, 6);
    return tx.img();
  } },
];
