// The Chapel's ledges, part D: ten hung from the vault on black iron chains (chain: true). Each has chain eyes at both ends.
import { mk, slab, fillR, fn, bx, idx, hash, MB, ST, BZ, IR, WD, GD, CP, GL, GRd, GG, TOPM, TOPW, TOPI, rnd, bellS, eyes, rc } from './_plats_kit.mjs';
const CH = { chain: true }, mark = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0), jt = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0);

export function partD() {
  const kinds = [];
  // 31. a choir loft deck of oak whose fascia is an arcade of trefoil-headed arches, each carrying a roundel
  kinds.push(mk('loft_deck_angels', 'Hung choir loft with arcaded fascia', 26, WD[0], (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [5, 3, 2], WD);
    fn(img, 0, 9, W, 22, (x, y, i, j) => { const lx = x % 8, u = lx - 3.5; if (lx === 0) return idx(WD, 5); if (lx === 7) return idx(WD, 2); const open = Math.abs(u) < 2.6 && (y >= 14 || Math.abs(u) < 2.6 - (14 - y) * 0.5); return open ? idx(WD, 1) : idx(WD, 3 + (j === 0 ? 1 : 0)); });
    T((x0) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const d = Math.hypot(i - 2, j - 2); if (d < 2.4) img.px(x0 + 5 + i, 17 + j, idx(WD, d > 1.6 ? 5 : 4)); } });
    fillR(img, 0, W, 22, [4, 3, 2, 1], WD); eyes(img, W, 1);
  }, CH));

  // 32. a wrought-iron gangway: flat tread bars on a framed deck, a lily scroll under it
  kinds.push(mk('iron_lily_gangway', 'Wrought iron gangway with lily scrolls', 20, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3], IR, (x, y) => (x % 16 === 15 ? -1 : 0));
    fn(img, 0, 4, W, 8, (x, y, i, j) => (x % 4 < 3 ? idx(IR, j === 0 ? 3 : 2) : idx(IR, 0)));
    T((x0) => { for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { const a = k * 0.5; const px = x0 + 8 + s * Math.round(1 + Math.sin(a) * 5), py = 9 + Math.round(Math.cos(a) * -1 + a * 1.2); img.px(px, py, IR[4]); img.px(px, py + 1, IR[2]); } rc(img, x0 + 7, 9, 2, 6, IR[3]); rc(img, x0 + 6, 15, 4, 2, IR[3]); img.px(x0 + 7, 17, IR[2]); img.px(x0 + 8, 17, IR[2]); });
    fillR(img, 0, W, 18, [3, 1], IR); eyes(img, W, 1, IR);
  }, CH));

  // 33. a walk of stained glass in lead: a pale-iron strap on top, panes of blue, gold and red under it between lead came
  kinds.push(mk('glass_pane_walk', 'Hung walk of leaded coloured glass', 22, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3], IR, (x, y) => (x % 16 === 15 ? -1 : 0));
    fn(img, 0, 3, W, 19, (x, y, i, j) => { const lx = x % 8, ly = (j) % 8; if (lx === 0 || ly === 0) return idx(IR, 1); const gx = Math.floor(x / 8), gy = Math.floor(j / 8), k = (gx + gy * 2 + 7) % 4; const R = k === 0 ? GG : k === 1 ? GL : k === 2 ? GRd : GL; return idx(R, (k === 2 || k === 0 ? 2 : 3) + (lx > 4 && ly < 4 ? 1 : 0)); });
    fillR(img, 0, W, 19, [3, 2, 1], IR); eyes(img, W, 1, IR);
  }, CH));

  // 34. a pulpit landing hung on chains: panelled oak, each panel carrying a pointed tracery head, a moulded cap above
  kinds.push(mk('pulpit_landing', 'Hung landing with tracery panels', 28, WD[0], (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [5, 4, 2], WD);
    fn(img, 0, 9, W, 25, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5; if (lx < 2 || lx > 13) return idx(WD, lx === 0 ? 5 : lx === 15 ? 2 : 4);
      const pan = Math.abs(u) < 5 && (y >= 15 || Math.abs(u) < 5 - (15 - y) * 0.55); if (!pan) return idx(WD, 3); const tr = Math.hypot(u, y - 15) < 2.6 || (y > 18 && y < 24 && Math.abs(u) < 0.7); return idx(WD, tr ? 5 : 2 + (u > 2 ? 1 : 0)); });
    fillR(img, 0, W, 25, [4, 2, 1], WD); eyes(img, W, 1, IR);
  }, CH));

  // 35. a stone shelf for relics: banded across with dull bronze straps, bolted through eyes for the chains
  kinds.push(mk('reliquary_shelf_hung', 'Stone shelf banded in bronze, hung', 24, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [5, 4, 3, 3, 3], MB);
    for (let x = 4; x < W; x += 16) fn(img, x, 4, x + 4, 22, (px, y, i, j) => idx(BZ, 2 + (i === 3 ? 1 : i === 0 ? -1 : 0) - (j > 15 ? 1 : 0)));
    for (let x = 4; x < W; x += 16) for (const y of [8, 14, 19]) { img.px(x + 1, y, BZ[5]); img.px(x + 2, y, BZ[3]); }
    fillR(img, 0, W, 22, [3, 2], MB); eyes(img, W, 1, IR);
  }, CH));

  // 36. a heavy beam hung on chains with a bell swung under its middle (headstock, wheel-less, a short rope to the floor)
  kinds.push(mk('bell_beam_hung', 'Hung beam with a swinging bell', 40, WD[0], (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [3, 2], WD);
    const mid = Math.floor(W / 2); for (let y = 8; y < 12; y++) for (let x = mid - 7; x < mid + 7; x++) img.px(x, y, idx(WD, 3 + (y === 8 ? 1 : 0)));
    for (const dx of [-5, 4]) rc(img, mid + dx, 8, 2, 5, IR[3]); bellS(img, mid, 13, BZ, 3); rc(img, mid - 1, 23, 2, 4, IR[3]); rc(img, mid - 1, 27, 2, 2, IR[4]);
    eyes(img, W, 1, IR);
  }, CH));

  // 37. a plank walk: three oak boards on cross-bearers, iron cleats, hung from a chain at each end
  kinds.push(mk('plank_walk_chains', 'Plank walk on chain hangers', 16, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 2], WD, (x, y) => (x % 8 === 7 && y > 0 ? -1 : y === 2 && x % 16 === 3 ? -1 : 0));
    for (let x = 5; x < W; x += 16) fn(img, x, 5, x + 4, 11, (px, y, i, j) => idx(WD, 3 + (i === 3 ? 1 : 0) - (j > 3 ? 1 : 0)));
    for (let x = 3; x < W; x += 16) { img.px(x, 1, IR[4]); img.px(x + 1, 1, IR[4]); img.px(x, 2, IR[2]); img.px(x + 1, 2, IR[2]); }
    fillR(img, 0, W, 11, [2, 1], WD); eyes(img, W, 1, IR);
  }, CH));

  // 38. a beam from which hang three sanctuary lamps: blue glass globes cradled in iron, unlit, on short chains
  kinds.push(mk('lamp_beam_hung', 'Beam with hung glass sanctuary lamps', 34, WD[0], (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [3, 2], WD);
    T((x0, role) => { if (n > 2 && role === 'm') return; const cx = x0 + 8; for (let y = 8; y < 15; y += 2) { img.px(cx, y, IR[4]); img.px(cx, y + 1, IR[2]); }
      for (let j = 0; j < 9; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i + 0.5 - 0.5, j - 4); if (d < 4.4) img.px(cx + i, 15 + j, idx(GL, 2 + (d > 3.4 ? -1 : 0) + (i > 0 && j < 4 ? 1 : 0))); }
      for (let i = -3; i <= 3; i++) img.px(cx + i, 14, IR[3]); for (let i = -3; i <= 3; i++) img.px(cx + i, 24, IR[2]); img.px(cx, 25, IR[1]); img.px(cx + 2, 17, GL[5]); });
    eyes(img, W, 1, IR);
  }, CH));

  // 39. a slab of bell-metal, its rim moulded and a band of raised letters on the face, hung by strap-eyes
  kinds.push(mk('bell_metal_slab', 'Cast bell-metal slab with a band of letters', 22, BZ[0], (img, n, W, T) => {
    slab(img, n, [3, 3, 2, 2, 2, 1], BZ, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0)); fillR(img, 0, W, 6, [4, 2, 1], BZ);
    fn(img, 0, 9, W, 17, (x, y, i, j) => { if (j < 1 || j > 6) return idx(BZ, j === 0 ? 3 : 1); if (j === 1 || j === 6) return idx(BZ, 2); const lx = x % 8; return lx < 5 && hash(x >> 3, j, 3) < 0.85 && ((lx % 2 === 0 || j % 2 === 0)) ? idx(BZ, 4) : idx(BZ, 2); });
    fillR(img, 0, W, 17, [4, 3, 2, 1], BZ); eyes(img, W, 1, IR);
  }, CH));

  // 40. a stone slab lowered on chains: pierced with a rank of mouchettes, a hollow chamfer under the rim
  kinds.push(mk('tracery_panel_hung', 'Hung stone slab pierced with mouchettes', 30, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [4, 3], MB);
    fn(img, 0, 8, W, 26, (x, y, i, j) => { const lx = x % 12, u = lx - 5.5, v = y - 17; if (lx === 0) return idx(MB, 6); const open = Math.abs(u - Math.sin((v + 8) * 0.4) * 1.5) < 2.7 * (1 - Math.abs(v) / 9.5) && Math.abs(v) < 8.5; return open ? 0 : idx(MB, 4 + (j === 0 ? -1 : 0) + (u > 3 ? 1 : 0)); });
    fillR(img, 0, W, 26, [5, 3, 2], MB); eyes(img, W, 1, IR);
  }, CH));
  return kinds;
}
