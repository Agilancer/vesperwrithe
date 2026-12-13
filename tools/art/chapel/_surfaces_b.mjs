// The Chapel's surfaces, part B: walls of painted plaster, oak screen, brass, tooled ashlar and the reredos.
import { LF as E_LF, Tx, mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, fld, plan, lay, relief, inLancet, inOgee, inEll, lens, sd, rnd } from './_surfaces_kit.mjs';
const S = 128, LFc = E_LF;

export const PART_B = [
  // 5. whitewashed plaster with two painted saints, each in a blue niche under a red border; the plaster flakes off to the stone
  { k: 'saints_plaster', title: 'Painted saints on flaking plaster', kind: 'wall', paint() {
    const tx = mk(S, MB, 6), F = fld(S, 7, { n: 5, maxf: 3 });
    const panel = (x, y, cx) => { const dx = x - cx; if (y < 10 || y > 118) return 0; const top = 36; if (y < top) return Math.hypot(dx, y - top) <= 26 ? 1 : 0; return Math.abs(dx) <= 26 ? 1 : 0; };
    const saint = (x, y, cx, robe, cloak, id) => {
      const dx = x - cx, hy = 39;
      if (Math.hypot(dx + 0.5, y + 0.5 - hy) < 8.6) { if (Math.hypot(dx + 0.5, y + 0.5 - hy) > 7) return [GD, 4 - (dx < 0 ? 1 : 0)]; if (Math.hypot(dx + 0.5, (y + 0.5 - hy) * 1.15) < 4.6) { const eye = (y === hy && (dx === -2 || dx === 1)); if (eye) return [WD, 1]; if (y === hy + 3 && dx >= -1 && dx <= 0) return [CP, 2]; if (id && (y < hy - 1 || Math.abs(dx + 0.5) > 3.5)) return [cloak, 3]; return y < hy - 2 ? [WD, 2] : [MB, dx > 1 ? 7 : 6]; } return [GD, 3]; }
      if (y >= 46 && y <= 108) { const hw = 8 + (y - 46) * 0.115, t = (y - 46) / 62;
        if (Math.abs(dx + 0.5) < hw) { const mant = dx + 0.5 > -hw + 3 + t * 8 - (id ? 14 : 0) && (id ? dx < 0 : dx > 0) && y > 52; const R = mant ? cloak : robe, f = ((x + id * 3) % 7 + 7) % 7;
          if (id && dx > 5 && dx < 8 && y >= 50 && y < 76) return [LFc, 2];
          if (id && Math.hypot(dx - 6.5, y - 46) < 4.2) return [MB, 7];
          if (!id && y >= 64 && y <= 76 && dx > 4 && dx < 15) return (x < cx + 6 || y === 64 || y === 76) ? [GD, 3] : [CP, 2];
          if (y >= 70 && y <= 75 && dx > 1 && dx < 5) return [MB, 6];
          return [R, 3 + (f < 2 ? -1 : f > 4 ? 1 : 0) + (dx > hw - 3 ? 1 : 0) - (y > 100 ? 1 : 0)]; } }
      if (y > 106 && y < 112 && Math.abs(Math.abs(dx) - 5) < 3) return [MB, 5];
      return null; };
    tx.paint((x, y) => {
      const f = F(x, y), flake = f > 0.5 + (y > 100 ? -0.05 : 0);
      for (const [cx, robe, cloak, id] of [[34, GL, CP, 0], [98, CP, GL, 1]]) { const pn = panel(x, y, cx);
        if (pn) { const border = !panel(x - 3, y, cx) || !panel(x + 3, y, cx) || !panel(x, y - 3, cx) || y > 114;
          if (border) return idx(CP, 2 + (!panel(x, y - 1, cx) || !panel(x + 1, y, cx) ? 1 : 0));
          const s = saint(x, y, cx, robe, cloak, id); if (s) return idx(s[0], s[1]);
          { const gx = ((x + (Math.floor(y / 14) % 2) * 7 + 70) % 14), gy = y % 14; if (y > 14 && ((gx === 6 && gy >= 5 && gy <= 7) || (gy === 6 && gx >= 5 && gx <= 7))) return idx(GG, 2); }
          return idx(GL, y < 20 ? 1 : 2); } }
      if (y > 119) return y === 120 ? idx(GD, 3) : idx(CP, y < 124 ? 1 : 0);
      if (flake) return idx(ST, f > 0.58 ? 2 : 3);
      if (f > 0.3) return idx(MB, 4);
      return null; });
    return tx.img();
  } },

  // 6. a choir screen in oak: four lights with ogee heads and tracery, alternately mouchettes and a ring, over panelled dado
  { k: 'choir_screen_tracery', title: 'Oak choir screen with flowing tracery', kind: 'wall', paint() {
    const tx = mk(S, DP, 1), G = fld(S, 3, { n: 5, maxf: 2, dir: 1.5708 });
    const open = (x, y) => { const k = Math.floor(x / 32), lx = x - k * 32, cx = k * 32 + 19; if (lx < 6 || lx >= 32) return false;
      if (y >= 36 && y <= 96) { if (y >= 69 && y <= 72) return false; if (Math.abs(x - cx) < 1.5) return false; return true; }
      if (y < 36 && y >= 12) { if (!inOgee(x, y, cx, 36, 12.4, 23)) return false; const A = k % 2 === 0;
        if (A) { if (Math.abs(x - cx) < 1.5 && y > 20) return false; const rr = Math.hypot(x + 0.5 - cx, y + 0.5 - 27); if (rr > 5.5 && rr < 7.5 && y < 33) return false; return true; }
        if (Math.abs(Math.abs(x + 0.5 - cx) - 5.5) < 1.2 && y > 22) return false; if (Math.hypot(x + 0.5 - cx, y + 0.5 - 24) < 3.3) return false; if (y === 32 || y === 33) return false; return true; }
      return false; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (open(x, y)) tx.p(x, y, idx(GL, y < 50 ? 0 : 1 + (x % 32 > 20 ? 0 : 0)));
    relief(tx, (x, y) => !open(x, y), WD, 4, { hi: 1, lo: 2, w: 1, t: undefined });
    // grain
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (open(x, y)) continue; const c = tx.g(x, y); if (G(x * 3, y * 0.4) > 0.5 && c === idx(WD, 4)) tx.p(x, y, idx(WD, 3)); }
    // dado: ogee-headed blind panels under a moulded rail, cresting above
    for (let k = 0; k < 4; k++) { const cx = k * 32 + 19; relief(tx, (x, y) => y >= 104 && y <= 124 && Math.abs(x - cx) <= 11 && (y > 112 || inOgee(x, y, cx, 113, 10.5, 9)), WD, 3, { raised: false, hi: 1, lo: 2 });
      relief(tx, (x, y) => y >= 107 && y <= 122 && Math.abs(x - cx) <= 6 && (y > 113 || inOgee(x, y, cx, 114, 6, 6)), WD, 4, { hi: 1, lo: 1 }); }
    for (let x = 0; x < S; x++) { for (const [y, t] of [[97, 5], [98, 4], [99, 3], [100, 2], [101, 1], [8, 5], [9, 3], [10, 2]]) tx.p(x, y, idx(WD, t)); }
    for (let x = 0; x < S; x += 8) for (let y = 3; y < 7; y++) for (let i = 0; i < 4; i++) tx.p(x + i, y, idx(WD, y === 3 ? 5 : i > 2 ? 4 : 3));
    return tx.img();
  } },

  // 7. a marble wall hung with memorial brasses: a knight, a lady, a shield with a bell, two inscription plates, a lily roundel
  { k: 'brass_effigies', title: 'Wall of memorial brasses', kind: 'wall', paint() {
    const tx = mk(S);
    lay(tx, plan(S, 16, 8, 22, 40, 41, 7), { joint: () => idx(MB, 3), face: (x, y, i, j, w, h, b) => idx(MB, 5 + (hash(b[0], b[1], 2) < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : 0)) });
    const plates = [[12, 6, 26, 66, 'knight'], [46, 12, 74, 14, 'text'], [48, 38, 24, 76, 'lady'], [84, 38, 26, 30, 'shield'], [82, 82, 40, 14, 'text'], [96, 108, 0, 0, 'roundel']];
    const inP = (x, y) => plates.some(([px, py, w, h, t]) => t === 'roundel' ? Math.hypot(x + 0.5 - px, y + 0.5 - py) <= 10 : x >= px && x < px + w && y >= py && y < py + h);
    relief(tx, inP, BZ, 4, { hi: 2, lo: 2, w: 1 });
    for (const [px, py, w, h, t] of plates) {
      if (t === 'roundel') { const cx = px, cy = py; for (let y = cy - 8; y <= cy + 8; y++) for (let x = cx - 8; x <= cx + 8; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < 8.2 && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) > 6.6) tx.p(x, y, BZ[2]);
        tx.rect(cx - 1, cy - 5, 2, 10, BZ[2]); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { tx.p(cx + s * (2 + k), cy - 4 + k, BZ[2]); tx.p(cx + s * (2 + k), cy - 3 + k, BZ[2]); } tx.p(cx, cy - 6, BZ[2]); continue; }
      // rivets
      for (const [rx, ry] of [[px + 2, py + 2], [px + w - 4, py + 2], [px + 2, py + h - 4], [px + w - 4, py + h - 4]]) { tx.p(rx, ry, BZ[6]); tx.p(rx + 1, ry, BZ[5]); tx.p(rx, ry + 1, BZ[3]); tx.p(rx + 1, ry + 1, BZ[2]); }
      if (t === 'text') { for (let r = 0; r < (h > 12 ? 2 : 2); r++) { let x = px + 6; const y = py + 4 + r * 4; while (x < px + w - 6) { const L = 2 + Math.floor(hash(x, r, py) * 4); for (let i = 0; i < L && x + i < px + w - 6; i++) tx.p(x + i, y, BZ[2]); x += L + 2 + (hash(x, py, r) < 0.25 ? 3 : 0); } } continue; }
      const cx = px + w / 2;
      if (t === 'knight' || t === 'lady') { const L = t === 'lady', top = py + 6;
        // canopy arch line
        for (let x = px + 5; x < px + w - 5; x++) { tx.p(x, top + (Math.abs(x - cx) < 1 ? 0 : 2) , BZ[2]); }
        const fig = (x, y) => { const dx = x + 0.5 - cx, dy = y - top;
          if (dy >= 3 && dy < 12) return Math.hypot(dx, (dy - 7) * 1.1) < (L ? 4.6 : 4.2);
          if (dy >= 12 && dy < 15) return Math.abs(dx) < 2;
          if (dy >= 15 && dy < 48) { const hw = L ? 4 + (dy - 15) * 0.22 : (dy < 38 ? 5 : 3.5); return Math.abs(dx) < hw; }
          if (dy >= 48 && dy < 54 && !L) return Math.abs(Math.abs(dx) - 2) < 1.8;
          if (dy >= 48 && dy < 56 && L) return Math.abs(dx) < 4 + (dy - 15) * 0.22; return false; };
        for (let y = py + 8; y < py + h - 4; y++) for (let x = px + 4; x < px + w - 4; x++) if (fig(x, y)) tx.p(x, y, fig(x + 1, y) && fig(x, y - 1) ? BZ[3] : BZ[2]);
        for (let y = py + 8; y < py + h - 4; y++) for (let x = px + 4; x < px + w - 4; x++) if (fig(x, y) && (!fig(x - 1, y) || !fig(x, y + 1))) tx.p(x, y, BZ[1]);
        if (!L) { tx.line(cx + 6, top + 14, cx + 6, top + 56, BZ[6]); tx.line(cx - 2, top + 30, cx - 6, top + 38, BZ[1]); } else { tx.line(cx - 1, top + 22, cx - 1, top + 27, BZ[1]); tx.line(cx + 1, top + 22, cx + 1, top + 27, BZ[1]); }
        for (let y = top + 62 - (L ? 0 : 6); y < top + 64 - (L ? 0 : 6); y++) for (let x = px + 5; x < px + w - 5; x++) if (hash(x >> 1, y, 5) < 0.7) tx.p(x, y, BZ[2]);
      }
      if (t === 'shield') { const sh = (x, y) => { const dx = Math.abs(x + 0.5 - cx), dy = y - (py + 5); return dy >= 0 && dy < 22 && dx < 9 - Math.max(0, dy - 12) * 0.75; };
        for (let y = py + 4; y < py + 28; y++) for (let x = px + 3; x < px + w - 3; x++) if (sh(x, y)) tx.p(x, y, !sh(x - 1, y) || !sh(x, y - 1) ? BZ[2] : BZ[3]);
        for (let k = 0; k < 7; k++) for (const o of [-1, 0]) { tx.p(cx + o - k * 1, py + 12 + k + 0, BZ[2]); tx.p(cx + o + k, py + 12 + k, BZ[2]); }
        tx.rect(cx - 2, py + 8, 4, 4, BZ[5]); tx.rect(cx - 1, py + 7, 2, 1, BZ[5]); tx.p(cx - 2, py + 11, BZ[2]); tx.p(cx + 1, py + 11, BZ[2]); }
    }
    return tx.img();
  } },

  // 8. ashlar whose faces are tooled with the diagonal bat, each block its own direction, with a plain chiselled margin and masons' marks
  { k: 'tooled_ashlar', title: 'Chisel-tooled ashlar with masons marks', kind: 'wall', paint() {
    const tx = mk(S), marks = ['..x..|.xxx.|xx.xx|.xxx.|..x..', 'x...x|.x.x.|..x..|.x.x.|x...x', 'x....|xx...|xxx..|xx...|x....', 'x.x.x|x.x.x|xxxxx|..x..|..x..', 'xxxxx|..x..|..x..|..x..|xxxxx', '.xxx.|x...x|x.x.x|x...x|.xxx.'].map((s) => s.split('|'));
    const bl = lay(tx, plan(S, 16, 8, 26, 44, 63, 7), { joint: () => idx(MB, 2), face: (x, y, i, j, w, h, b) => { const d = hash(b[0], b[1], 8) < 0.5 ? 1 : -1, base = 4 + (hash(b[0], b[1], 1) < 0.3 ? -1 : hash(b[0], b[1], 1) > 0.78 ? 1 : 0);
      const margin = i === 0 || i === w - 1 || j === 0 || j === h - 1; let t = base + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0); if (!margin && hash(b[0], b[1], 3) < 0.6) t += (((x + d * y) % 4 + 4) % 4 === 0 ? -1 : 0); return idx(MB, t); } });
    for (const [x, y, w, h, n] of bl) if (hash(x, y, 77) < 0.16 && w > 24) { const m = marks[Math.floor(hash(x, y, 78) * marks.length)], mx = x + 8 + Math.floor(hash(x, y, 79) * (w - 22)), my = y + 1; m.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === 'x' && j < 6) tx.p(mx + i, my + j, MB[2]); }); }
    return tx.img();
  } },
];
