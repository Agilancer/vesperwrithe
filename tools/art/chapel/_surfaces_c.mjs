// The Chapel's surfaces, part C: walls of painted joints, niches, louvres, salt, cloth, corbels, a broken window and panelling.
import { Tx, mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, fld, plan, lay, relief, inLancet, inOgee, inEll, lens, sd, rnd } from './_surfaces_kit.mjs';
import { ashlar, window } from './_surfaces_a.mjs';
const S = 128;

export const PART_C = [
  // 9. plaster painted to look like ashlar: red false joints, a motif in some blocks; the plaster has fallen in places and shows rubble
  { k: 'painted_false_joints', title: 'Plaster painted as ashlar, flaking to rubble', kind: 'wall', paint() {
    const tx = mk(S), F = fld(S, 11, { n: 5, maxf: 3 }), R = fld(S, 12, { n: 6, maxf: 7 });
    const motifs = ['..x..|.xyx.|xyyyx|.xyx.|..x..', '..x..|..x..|xxyxx|..x..|..x..', '.xx.xx|xyyxyy|.xyyx.|..xx..|..x...'.slice(0, 29), 'x.x.x|.xyx.|xyyyx|.xyx.|x.x.x'].map((s) => s.split('|'));
    const blocks = lay(tx, plan(S, 16, 8, 24, 36, 23, 7), {
      joint: (x, y, i, j) => (j === 7 ? idx(CP, 2) : idx(CP, 2)),
      face: (x, y, i, j, w, h, b) => idx(MB, (hash(b[0], b[1], 3) < 0.35 ? 5 : 6) + (j === 0 ? 1 : 0) + (j === h - 1 ? -1 : 0)) });
    for (const [x, y, w, h] of blocks) if (hash(x, y, 9) < 0.28) { const m = motifs[Math.floor(hash(x, y, 10) * motifs.length)], mx = x + Math.floor(w / 2) - 2, my = y + 1; m.forEach((r, j) => { for (let i = 0; i < r.length; i++) { if (r[i] === 'x') tx.p(mx + i, my + j, idx(CP, 3)); else if (r[i] === 'y') tx.p(mx + i, my + j, idx(GD, 3)); } }); }
    tx.paint((x, y) => { const f = F(x, y); if (f < 0.5) return null; const rub = R(x, y), c = f > 0.56 ? (rub > 0.12 ? idx(ST, 4) : rub > -0.2 ? idx(ST, 3) : idx(ST, 2)) : idx(MB, 4); return c; });
    return tx.img();
  } },

  // 10. a reredos wall: two tiers of canopied niches with gilt backs, some holding a saint, between pinnacled buttresses
  { k: 'reredos_niches', title: 'Reredos of canopied niches, gilt-backed', kind: 'wall', paint() {
    const tx = mk(S, MB, 5);
    const tiers = [[0, 19], [64, 3]];
    tx.paint((x, y) => { const j = y % 8; return j === 7 ? idx(MB, 3) : null; });
    const niche = (x, y, ty, off) => { for (let k = -1; k < 5; k++) { const cx = ((k * 32 + off + S * 2) % (S * 2)); const X = sd(x - cx, S) + cx; if (inLancet(X, y, cx, ty + 36, 10) && y <= ty + 58) return [cx, X]; } return null; };
    const canopy = (x, y, ty, off) => { for (let k = 0; k < 4; k++) { const cx = (k * 32 + off) % S, dx = Math.abs(sd(x - cx, S) + 0.5); if (y >= ty + 7 && y <= ty + 40 && dx <= (y - (ty + 7)) * 0.62 + 1 && inLancet(cx + sd(x - cx, S), y, cx, ty + 36, 14)) return true; } return false; };
    for (const [ty, off] of tiers) {
      relief(tx, (x, y) => y >= ty + 4 && y <= ty + 62 && [0, 1, 2, 3].some((k) => Math.abs(sd(x - ((k * 32 + off) % S), S)) <= 13) && (y >= ty + 36 ? true : inLancet(sd(x - ((((x - off) / 32 | 0) * 32 + off) % S), S) * 0 + x, y, 0, 0, 0) || canopy(x, y, ty, off)), MB, 6, { hi: 1, lo: 2 });
    }
    for (const [ty, off] of tiers) for (let k = 0; k < 4; k++) { const cx = (k * 32 + off) % S, statue = (k + ty / 64) % 2 === 0;
      for (let y = ty + 14; y <= ty + 58; y++) for (let dx = -10; dx <= 10; dx++) { const x = cx + dx; if (!inLancet(cx + dx, y, cx, ty + 36, 10)) continue;
        let t; if (y > ty + 54) t = idx(MB, 3 + (dx < 0 ? 1 : 0)); else if (!inLancet(cx + dx + 1, y, cx, ty + 36, 10) || !inLancet(cx + dx, y - 1, cx, ty + 36, 10)) t = idx(GD, 2); else t = idx(GD, 2 + ((dx + 40) % 6 < 2 ? 1 : 0) + (dx > 4 ? 1 : 0) - (y < ty + 24 ? 1 : 0) - (dx < -5 ? 1 : 0));
        if (statue) { const hy = ty + 26, ddx = dx + 0.5; if (Math.hypot(ddx, y + 0.5 - hy) < 3.8) t = idx(MB, ddx > 0 ? 7 : 6); else if (y > hy + 3 && y < ty + 54 && Math.abs(ddx) < 3.2 + (y - hy - 3) * 0.2) t = idx(MB, ddx > 0.5 ? 6 : ddx < -2 ? 4 : 5); else if (y >= ty + 54) t = idx(MB, 5); }
        tx.p(x, y, t); } }
    // pinnacles on the buttress between niches
    for (const [ty, off] of tiers) for (let k = 0; k < 4; k++) { const cx = (k * 32 + off + 16) % S; relief(tx, (x, y) => y >= ty + 4 && y < ty + 62 && Math.abs(sd(x - cx, S)) <= 3 - (y < ty + 14 ? Math.floor((14 - (y - ty)) / 3) : 0), MB, 5, { hi: 2, lo: 2 }); }
    return tx.img();
  } },

  // 11. bell-loft louvres: oak slats under stone lintels, braced with iron straps; the dark and a little blue sky between them
  { k: 'bell_louvres', title: 'Bell-loft louvres in oak and stone', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, ST, 5, 55, 22, 36);
    const G = fld(S, 4, { n: 4, maxf: 2, dir: 0 });
    const op = (x, y, cx, hw, top) => { const sy = top + hw * 1.0; return y <= 118 && inLancet(x, y, cx, top + 20, hw) && y >= top - 2; };
    const W = [[32, 20, 8], [92, 22, 10]];
    for (const [cx, hw, top] of W) { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (inLancet(x, y, cx, top + 32, hw + 4) && y <= 122) {
      const inn = inLancet(x, y, cx, top + 32, hw) && y <= 116;
      if (!inn) { tx.p(x, y, idx(ST, x < cx ? 6 : 2 + (y < top + 20 ? 0 : 0))); continue; }
      const k = (y - top) % 7, band = [5, 4, 3, 2, 1, 0, 0][k]; const ds = k >= 5; let c = ds ? (k === 6 ? idx(GL, 1) : idx(DP, 0)) : idx(WD, band + (x - cx > hw * 0.5 ? 0 : 0) - (G(x, y) > 0.4 ? 1 : 0));
      tx.p(x, y, c); }
      for (const f of [0.33, 0.66]) { const sx = Math.round(cx - hw + f * 2 * hw) - 1; for (let y = top + 6; y <= 116; y++) { if (inLancet(sx, y, cx, top + 32, hw)) { tx.p(sx, y, idx(IR, 3)); tx.p(sx + 1, y, idx(IR, 2)); if (y % 12 === 5) { tx.p(sx, y, idx(IR, 5)); tx.p(sx + 1, y, idx(IR, 4)); } } } }
      for (let x = cx - hw - 5; x <= cx + hw + 5; x++) { tx.p(x, 123, idx(ST, 6)); tx.p(x, 124, idx(ST, 3)); } }
    return tx.img();
  } },

  // 12. crypt stone gone white: salt blooms in cauliflower clusters up from the foot of the wall, black damp running down from the joints
  { k: 'salt_bloom_stone', title: 'Damp crypt stone with salt blooms', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, ST, 3, 3, 20, 38, { f: (x, y) => (hash(x >> 3, y >> 3, 6) < 0.2 ? -1 : 0) });
    const D = fld(S, 21, { n: 5, maxf: 4, dir: 1.5708 }), Wt = (y) => Math.max(0, Math.cos(((y - 100) / S) * 6.2832));
    tx.paint((x, y) => { const d = D(x * 0.6, y * 0.4); if (d > 0.45 && y % 128 < 96) return idx(ST, 2); return null; });
    const bloom = new Set();
    for (let gy = 0; gy < S; gy += 5) for (let gx = 0; gx < S; gx += 5) { const px = gx + Math.floor(hash(gx, gy, 2) * 5), py = gy + Math.floor(hash(gx, gy, 3) * 5), p = Wt(py) * 1.1; if (hash(gx, gy, 4) > p - 0.15) continue; const r = 2 + hash(gx, gy, 5) * 3 * (0.5 + Wt(py));
      for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i + 0.5, (j + 0.5) * 1.25) <= r) bloom.add(((px + i + S) % S) + ',' + ((py + j + S) % S)); }
    relief(tx, (x, y) => bloom.has(x + ',' + y), MB, (x, y) => 5 + (hash(x >> 2, y >> 2, 3) < 0.35 ? 1 : 0) - (hash(x >> 3, y >> 2, 9) < 0.3 ? 1 : 0), { hi: 1, lo: 2, w: 1 });
    return tx.img();
  } },

  // 13. an oxblood altar frontal hung as cloth: pleated, with an orphrey of gold lilies and bells and a narrow chevron band
  { k: 'oxblood_hanging', title: 'Oxblood cloth with gold orphreys', kind: 'wall', paint() {
    const tx = mk(S); const wob = fld(S, 8, { n: 3, maxf: 2, dir: 0 });
    tx.paint((x, y) => { const u = (x + 3.2 * wob(x * 0.5, y) + 128) / 16, f = u - Math.floor(u), t = f < 0.12 ? 0 : f < 0.3 ? 1 : f < 0.62 ? 2 : f < 0.85 ? 3 : 4; return idx(CP, t - (y > 100 ? 0 : 0)); });
    const band = (y0, h) => { for (let y = y0; y < y0 + h; y++) for (let x = 0; x < S; x++) tx.p(x, y, idx(GD, y === y0 || y === y0 + h - 1 ? 2 : y === y0 + 1 ? 4 : 3)); };
    band(22, 20); band(88, 8);
    for (let x = 0; x < S; x += 16) { const bell = (x / 16) % 3 === 2, cx = x + 8; tx.rect(cx - 1, 28, 3, 1, idx(CP, 2));
      if (bell) tx.glyph(cx - 3, 26, '..xx..|.xxxx.|.xxxx.|xxxxxx|xxxxxx|.x..x.', { x: idx(CP, 2) });
      else tx.glyph(cx - 4, 24, '...xx...|..xxxx..|x.xxxx.x|xxxxxxxx|.xxxxxx.|..xxxx..|...xx...|...xx...', { x: idx(CP, 1) }); }
    for (let x = 0; x < S; x++) { const k = (x % 8); tx.p(x, 91 + (k < 4 ? k : 7 - k) * 0, idx(CP, 1)); if (k % 8 < 2) tx.p(x, 90, idx(CP, 1)); if (k % 8 > 3 && k % 8 < 6) tx.p(x, 93, idx(CP, 1)); }
    // a cord and tassels? none: the cloth runs on past the tile
    return tx.img();
  } },

  // 14. a corbel table: round arches on carved heads under a cornice; ravens perch on the cornice
  { k: 'raven_corbel_table', title: 'Corbel table with perched ravens', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, MB, 4, 71, 22, 38);
    const cs = [0, 16, 30, 46, 62, 76, 92, 108], seg = (k) => [cs[k], k + 1 < cs.length ? cs[k + 1] : cs[0] + S];
    for (let x = 0; x < S; x++) for (const [y, t] of [[34, 6], [35, 5], [36, 5], [37, 3], [38, 2]]) tx.p(x, y, idx(MB, t));
    for (let k = 0; k < cs.length; k++) { const [a, b] = seg(k), cx = (a + b) / 2, hw = (b - a) / 2;
      tx.paint((x, y) => { const X = sd(x - cx, S), dy = y - 51; return y > 38 && y <= 52 && Math.abs(X) <= hw && (dy > 0 || Math.hypot(X, dy) <= hw - 0.5) ? idx(MB, 1 + (X < -hw * 0.5 ? 1 : 0) + (y > 46 ? 0 : 0)) : null; });
      relief(tx, (x, y) => { const X = sd(x - cx, S), dy = y - 51; return y > 38 && y <= 52 && ((dy <= 0 && Math.abs(Math.hypot(X, dy) - (hw - 1.5)) < 1.7) ); }, MB, 5, { hi: 2, lo: 2 });
      relief(tx, (x, y) => { const X = sd(x - a, S); return y >= 50 && y <= 60 && Math.hypot(X + 0.5, (y - 55) * 1.0) < 4.6 && !(y < 52 && Math.abs(X) > 3); }, MB, 5, { hi: 2, lo: 2 });
      relief(tx, (x, y) => { const X = sd(x - a, S); return y >= 50 && y < 53 && Math.abs(X + 0.5) < 3.2; }, MB, 6, { hi: 1, lo: 1 }); }
    for (const [rx, f] of [[14, 1], [64, -1], [102, 1]]) {
      const ry = 33, body = (x, y) => inEll(x, y, rx + 9, ry - 8, 8.5, 4.6), head = (x, y) => Math.hypot(x + 0.5 - (rx + (f > 0 ? 17 : 1)), y + 0.5 - (ry - 12)) < 3.4, tail = (x, y) => y > ry - 11 && y < ry - 4 && x >= rx - 6 && x < rx + 2 && (y - (ry - 11)) * 1.2 + 1 > (rx + 2 - x) * 0.5;
      const fl = (x) => (f > 0 ? x : 2 * rx + 18 - x); const m = (x, y) => body(fl(x), y) || head(fl(x), y) || tail(fl(x), y) || (y > ry - 4 && y <= ry && (Math.abs(fl(x) - (rx + 8)) < 1 || Math.abs(fl(x) - (rx + 11)) < 1));
      for (let y = ry - 18; y <= ry; y++) for (let x = rx - 8; x < rx + 28; x++) if (m(x, y)) { const edge = !m(x, y - 1) || !m(x + (f > 0 ? 1 : -1), y); tx.p(x, y, idx(IR, edge && y < ry - 6 ? 3 : y > ry - 7 ? 1 : 2)); }
      tx.p(rx + (f > 0 ? 18 : 0), ry - 13, idx(MB, 7)); tx.p(rx + (f > 0 ? 20 : -2), ry - 12, idx(BZ, 3)); tx.p(rx + (f > 0 ? 21 : -3), ry - 11, idx(BZ, 3));
    }
    return tx.img();
  } },

  // 15. a lancet of grisaille glass with its panes smashed out: lead bent, jagged edges, the night showing through
  { k: 'broken_glass_window', title: 'Smashed grisaille lancet and its lead', kind: 'wall', paint() {
    const tx = mk(S); ashlar(tx, ST, 4, 83, 22, 38);
    const F = fld(S, 33, { n: 5, maxf: 3 });
    for (const [cx, hw, sy, bot, sh] of [[34, 15, 34, 112, 0], [96, 11, 40, 106, 5]]) window(tx, cx, sy, hw, bot, (i, y) => {
      const p = i / 4 + y / 6, q = i / 4 - y / 6, fp = ((p / 2) % 1 + 1) % 1, fq = ((q / 2) % 1 + 1) % 1, I = Math.floor(p / 2), J = Math.floor(q / 2);
      const gone = F(i * 2 + sh * 7, y * 1.4) > 0.05 + (y < sy + 6 ? -0.1 : 0) && hash(I, J, 7) < 0.8 || hash(I, J, 9) < 0.12;
      const lc = fp < 0.13 || fq < 0.13;
      if (lc) return gone && hash(I + J, I, 4) < 0.35 ? [DP, 0] : [IR, 2];
      if (gone) return [DP, y > 70 ? 0 : 1];
      const edgeBlue = Math.abs(i) > hw - 9 || y < sy - 4;
      return edgeBlue ? [GL, 3 + (hash(I, J, 2) < 0.4 ? 1 : 0)] : [MB, 5 + (hash(I, J, 3) < 0.5 ? 1 : 0) + (fp > 0.6 ? 1 : 0)]; });
    return tx.img();
  } },

  // 16. oak wainscot of tall raised panels, each with a carved bell-and-lily shield, between moulded rails and stiles
  { k: 'oak_bell_wainscot', title: 'Oak wainscot with carved bell shields', kind: 'wall', paint() {
    const tx = mk(S, WD, 3), G = fld(S, 16, { n: 6, maxf: 4, dir: 1.5708 });
    tx.paint((x, y) => G(x * 2, y * 0.35) > 0.55 ? idx(WD, 2) : null);
    const panels = [[4, 34], [46, 34], [88, 34]];
    for (const [px, pw] of panels) for (const [py, ph] of [[6, 50], [64, 58]]) {
      const hw = pw / 2, cx = px + hw, head = (x, y) => y >= py + 6 || inOgee(x, y, cx, py + 6, hw, 8);
      relief(tx, (x, y) => y >= py && y < py + ph && Math.abs(x + 0.5 - cx) <= hw && head(x, y), WD, 3, { raised: false, hi: 1, lo: 2, w: 2 });
      relief(tx, (x, y) => y >= py + 4 && y < py + ph - 4 && Math.abs(x + 0.5 - cx) <= hw - 4 && head(x, y - 3), WD, 4, { hi: 1, lo: 1 });
      const sy = py + Math.floor(ph / 2) - 8, sh = (x, y) => { const dx = Math.abs(x + 0.5 - cx), dy = y - sy; return dy >= 0 && dy < 18 && dx < 8.5 - Math.max(0, dy - 10) * 1.05; };
      relief(tx, sh, WD, 5, { hi: 1, lo: 1 });
      tx.glyph(cx - 4, sy + 3, '...xx...|..xxxx..|.xxxxxx.|.xxxxxx.|.xxxxxx.|xxxxxxxx|xxxxxxxx|...xx...', { x: idx(WD, 2) }); tx.p(cx - 3, sy + 4, idx(WD, 6)); tx.p(cx - 3, sy + 5, idx(WD, 6));
    }
    for (let x = 0; x < S; x++) for (const [y, t] of [[0, 5], [1, 3], [60, 5], [61, 3], [127, 2]]) tx.p(x, y, idx(WD, t));
    return tx.img();
  } },
];
