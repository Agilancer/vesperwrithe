// Armoury ledges, part D: masonry, forge and plate (merlon, forge grate, anvil row, pauldron, shield stack, bellows board).
import { Shape, render, slab, box, cyl, mk, topLine, fillR, idx, hash, E, Z, HP } from './_plats_kit.mjs';
const Bn_ = Z.bone, Hy_ = Z.rag, I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Sn = E.stone, Ha = E.hall, Lt = HP.leather, Fl = E.flame, Rg = Z.ragB;

const lugs = (img, W, y1) => { for (const x of [3, W - 5]) { for (let y = 1; y < y1; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[2]); } img.px(x, 1, I[5]); img.px(x + 1, 1, I[4]); } };
function sh_(img, W, cx, cy) { const R = 6.5;
  for (let y = 5; y < 20; y++) for (let x = Math.floor(cx - 7); x < cx + 7; x++) { const u = (x + 0.5 - cx) / R, v = (y + 0.5 - cy) / R, d = Math.hypot(u, v); if (d > 1) continue;
    const l = u * 0.5 - v * 0.6, band = d < 0.2 ? 1 : d < 0.35 ? 0 : (Math.floor(d * 7) % 2); let t = 4 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0) - (band === 1 && d > 0.35 ? 1 : 0);
    img.px(x, y, d < 0.2 ? idx(I, 5 + (l > 0 ? 0 : -2)) : d < 0.35 ? idx(I, 2) : idx(Sn, t + (d > 0.93 ? -1 : 0))); }
  img.px(cx + 5, 12, I[4]); img.px(cx + 6, 12, I[3]); }
export function partD() {
  const kinds = [];
  // 25. the top of a merlon: ashlar in two courses, a cruciform loop in each tile, a machicolation of round-headed corbels
  kinds.push(mk('merlon', 'Machicolated wall-head', 24, Sn[0], (img, n, W, T) => {
    const joint = (x, off) => (x + off) % 16 === 7;
    for (let y = 0; y < 13; y++) for (let x = 0; x < W; x++) { let t;
      if (y < 6) { t = y === 0 ? 6 : y === 1 ? 5 : y === 5 ? 3 : 5; if (y > 0 && joint(x, 0)) t = 2; else if (y > 0 && (x + 9) % 16 === 7 && false) t = 3; }
      else if (y === 6) t = 2; else { t = y === 7 ? 5 : y === 12 ? 3 : 4; if (joint(x, 8)) t = 2; }
      if (y > 0 && x % 16 === 8 && !joint(x, 8) && y < 6) t += 1; if (y > 6 && (x + 8) % 16 === 8) t += 1;
      if (y > 0 && x === 0) t -= 1; if (y > 0 && x === W - 1) t += 1; img.px(x, y, Sn[Math.max(0, Math.min(7, t))]); }
    T((x0) => { for (let y = 7; y < 12; y++) { img.px(x0 + 4, y, Sn[0]); img.px(x0 + 5, y, Sn[0]); img.px(x0 + 6, y, Sn[y < 8 ? 5 : 6]); } img.px(x0 + 3, 11, Sn[0]); });   // an arrow loop in the second course, its east jamb lit
    for (let x = 0; x < W; x++) { const lx = x % 16, c = Math.min(lx, 15 - lx);        // the arches between the corbels, centred on the tile
      const open = lx >= 5 && lx <= 10, d = open ? Math.abs(lx - 7.5) : 99;
      for (let y = 13; y < 22; y++) { const k = y - 13; let solid;
        if (k === 0) solid = true; else if (k === 1) solid = !(lx >= 6 && lx <= 9); else if (k < 4) solid = !open; else { const cut = k - 3; solid = (lx >= 11 + 0 || lx <= 4) && (lx >= 10 + cut || lx <= 5 - cut - 0 + 0); if (k > 7) solid = false; }
        if (!solid) continue; const t = k === 0 ? 3 : k === 1 ? 5 : 4 + (lx > 9 ? 1 : 0) - (lx < 2 || lx > 13 ? 0 : 0); img.px(x, y, Sn[k === 0 ? 2 : (lx === 0 || lx === 11 ? t - 1 : t)]); } }
    for (const x0 of [0, W - 3]) for (let y = 0; y < 24; y++) for (let k = 0; k < 3; k++) img.px(x0 + k, y, Sn[y % 8 === 7 ? 1 : k === 2 ? 5 : k === 0 ? 3 : 4]);   // a wall-return pier at each end, bonded into the corbels
    lugs(img, W, 22);
  }, { chain: true }));

  // 26. a forge grate: heavy iron bars over a firebox, a few dull embers glowing deep red low down between them
  kinds.push(mk('forgegrate', 'Forge grate over embers', 22, E.deep[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [4, 3, 2], I);
    for (let y = 3; y < 19; y++) for (let x = 0; x < W; x++) { const lx = x % 8, bar = lx < 3; let c;
      if (bar) c = I[lx === 2 ? 4 : lx === 0 ? 2 : 3]; else { c = Ha[0]; if (y > 12) c = Fl[0]; if (y > 15 && (x * 5 + y * 3) % 7 < 2) c = Ha[1]; if (y < 6) c = E.deep[0]; }
      img.px(x, y, c); }
    for (const y of [7, 13]) for (let x = 0; x < W; x++) { img.px(x, y, I[x % 8 > 4 ? 4 : 3]); img.px(x, y + 1, I[1]); }
    for (let x = 0; x < W; x++) { img.px(x, 19, I[3]); img.px(x, 20, Ha[1]); img.px(x, 21, Ha[0]); }
    for (const x0 of [0, W - 2]) for (let y = 3; y < 20; y++) { img.px(x0, y, I[3]); img.px(x0 + 1, y, I[2]); }
    lugs(img, W, 19);
  }, { chain: true }));

  // 27. a grinder's bench: a plank over a water trough, a stone wheel hung in it with its crank
  kinds.push(mk('grindstone', 'Grinder\'s bench', 24, E.deep[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2], Wd, (x, y) => (y === 1 && (x % 16 === 3 || x % 16 === 12) ? -3 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 27) < 0.13) { const c = img.get(x, y), i = Wd.indexOf(c); if (i > 0) img.px(x, y, Wd[i - 1]); }
    T((x0, role) => { if (role === 'm') return; const cx = x0 + 8, cy = 12.5;
      sh_(img, W, cx, cy);
    });
    for (let y = 15; y < 22; y++) for (let x = 0; x < W; x++) { let t = y === 15 ? 5 : y < 17 ? 3 : y < 20 ? 3 : 2; if (y === 21) t = 1; if (x === 0 || (x % 16 === 15 && false)) t -= 1; if (y > 16 && y < 20 && x % 16 === 5) t -= 1; img.px(x, y, idx(Wd, t)); }
    T((x0) => { for (const dx of [4, 11]) for (let y = 16; y < 21; y++) img.px(x0 + dx, y, I[y < 18 ? 4 : 3]); for (let x = 0; x < 16; x++) img.px(x0 + x, 22, Wd[0]); img.px(x0 + 8, 18, E.water[2]); img.px(x0 + 9, 18, E.water[3]); });
    for (let x = 0; x < W; x++) { img.px(x, 22, Wd[1]); img.px(x, 23, Wd[0]); }
  }));

  // 28. a pauldron's lames: four plates, each lower one riveted over the one above, joined by a leather strap, a dull bronze trim on the last edge
  kinds.push(mk('pauldron', 'Overlapping steel lames', 24, Hl[0], (img, n, W, T) => {
    for (let k = 0; k < 4; k++) { const y0 = k * 5; for (let r = 0; r < 6; r++) { const y = y0 + r; if (y > 22) break; for (let x = 0; x < W; x++) {
      let t = r === 0 ? (k === 0 ? 4 : 5) : r === 1 ? 4 : r < 4 ? 3 : r === 4 ? 2 : 1; if (k === 0 && r === 1) t = 4; if (x === 0 && r > 0) t -= 1; if (x === W - 1 && r > 0) t += 1; img.px(x, y, Hl[Math.max(0, Math.min(5, t))]); } } }
    for (let k = 1; k < 4; k++) for (let x = 0; x < W; x++) img.px(x, k * 5 - 1, Hl[1]);
    T((x0) => { for (let k = 0; k < 4; k++) for (const dx of [3, 12]) { img.px(x0 + dx, k * 5 + 2, Hl[5]); img.px(x0 + dx + 1, k * 5 + 3, Hl[1]); }
      for (let y = 3; y < 21; y++) { img.px(x0 + 7, y, Z.boot[y % 5 === 4 ? 1 : 2]); img.px(x0 + 8, y, Z.boot[y % 5 === 4 ? 2 : 3]); } });
    for (let x = 0; x < W; x++) img.px(x, 22, Bz[x % 16 < 8 ? 3 : 4]);
    lugs(img, W, 20);
  }, { chain: true }));

  // 29. shields stacked on edge: round shields leaning in a row, each overlapping the one before, a boss on every face, between end posts
  kinds.push(mk('shieldblock', 'Shields stacked on edge', 24, E.deep[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 7 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 20, Wd[4]); img.px(x, 21, Wd[3]); img.px(x, 22, Wd[2]); img.px(x, 23, Wd[0]); }
    const faces = [[Z.tabard, 3], [E.sky, 5], [Hl, 3], [Z.tabard, 2]];
    for (let j = 0; 4 + j * 8 < W + 4; j++) { const cx = 4 + j * 8 + 3, cy = 12, [R, b] = faces[j % 4];
      for (let y = 4; y < 20; y++) for (let x = cx - 7; x <= cx + 7; x++) { const u = (x + 0.5 - cx) / 7.5, v = (y + 0.5 - cy) / 7.8, d = Math.hypot(u, v); if (d > 1 || x < 0 || x >= W) continue; const l = u * 0.5 - v * 0.6;
        img.px(x, y, d > 0.86 ? idx(I, l > 0.2 ? 5 : l > -0.3 ? 4 : 2) : d < 0.24 ? idx(I, l > 0 ? 5 : 3) : idx(R, b + (l > 0.45 ? 1 : l < -0.45 ? -1 : 0))); }
      if (j % 4 === 0) for (let y = 6; y < 18; y++) if (y !== 12) img.px(cx, y, Bn_[2]); if (j % 4 === 1) for (let x = cx - 5; x < cx + 6; x++) if (Math.abs(x - cx) > 2) img.px(x, cy, Bn_[2]); }
    for (const x0 of [0, W - 3]) for (let y = 4; y < 24; y++) for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(Wd, y > 19 ? 2 : i === 2 ? 4 : i === 0 ? 2 : 3));
  }));

  // 30. a bellows-board: oak upper board for the way, tan leather pleated between it and the lower board, oak ribs nailed over the folds, an iron nozzle at the east end
  kinds.push(mk('bellowsboard', 'Bellows board', 24, Wd[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 8 ? -2 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 2) < 0.12 && x % 16 !== 8) { const c = img.get(x, y), i = Wd.indexOf(c); if (i > 0) img.px(x, y, Wd[i - 1]); }
    const pleat = [1, 4, 4, 2, 1, 4, 4, 2, 1, 4, 4, 2];
    for (let y = 5; y < 17; y++) for (let x = 0; x < W; x++) { const zig = (x % 8) < 4 ? (x % 8 >> 1) : 1 - ((x % 8 - 4) >> 1); img.px(x, y, Hy_[pleat[Math.max(0, Math.min(11, y - 5 + zig))]]); }
    for (let y = 17; y < 20; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(Wd, y === 17 ? 4 : y === 18 ? 3 : 1));
    for (let x = 0; x < W; x++) img.px(x, 4, Wd[1]);
    T((x0, role) => { for (let y = 5; y < 17; y++) { img.px(x0 + 7, y, Wd[3]); img.px(x0 + 8, y, Wd[2]); } for (const y of [8, 12, 16]) img.px(x0 + 7, y, I[4]);
      if (role === 'w' || role === 's') { for (let i = 0; i < 7; i++) { img.px(x0 + 6 - i, 17 + i, Wd[i % 2 ? 3 : 4]); img.px(x0 + 7 - i, 17 + i, Wd[2]); } img.px(x0, 23, I[5]); img.px(x0 + 1, 23, I[4]); img.px(x0 + 6, 18, I[4]); }   // the rocker handle
      if (role === 'e' || role === 's') { for (let y = 6; y < 16; y++) { img.px(x0 + 8, y, I[3]); img.px(x0 + 9, y, I[4]); }
        for (let x = 10; x < 16; x++) { const hh = x < 12 ? 5 : x < 14 ? 4 : 3; for (let y = 0; y < hh; y++) img.px(x0 + x, 8 + y, idx(I, y === 0 ? 5 : y === hh - 1 ? 2 : 3)); } } });
  }));
  return kinds;
}
