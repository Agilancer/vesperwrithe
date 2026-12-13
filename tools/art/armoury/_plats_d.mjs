// Armoury ledges, part D: masonry, forge and plate (merlon, forge grate, anvil row, pauldron, shield stack, bellows board).
import { Shape, render, slab, box, cyl, mk, topLine, fillR, idx, hash, E, Z, HP } from './_plats_kit.mjs';
const I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Sn = E.stone, Ha = E.hall, Lt = HP.leather, Fl = E.flame, Rg = Z.ragB;

function sh_(img, W, cx, cy) { const R = 6.5;
  for (let y = 5; y < 20; y++) for (let x = Math.floor(cx - 7); x < cx + 7; x++) { const u = (x + 0.5 - cx) / R, v = (y + 0.5 - cy) / R, d = Math.hypot(u, v); if (d > 1) continue;
    const l = u * 0.5 - v * 0.6, band = d < 0.2 ? 1 : d < 0.35 ? 0 : (Math.floor(d * 7) % 2); let t = 4 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0) - (band === 1 && d > 0.35 ? 1 : 0);
    img.px(x, y, d < 0.2 ? idx(I, 5 + (l > 0 ? 0 : -2)) : d < 0.35 ? idx(I, 2) : idx(Sn, t + (d > 0.93 ? -1 : 0))); }
  img.px(cx + 5, 12, I[4]); img.px(cx + 6, 12, I[3]); }
export function partD() {
  const kinds = [];
  // 25. the top of a merlon: ashlar in two courses, a cruciform loop in each tile, a machicolation of round-headed corbels
  kinds.push(mk('merlon', 'Merlon with machicolation', 24, Sn[0], (img, n, W, T) => {
    const joint = (x, off) => (x + off) % 16 === 7;
    for (let y = 0; y < 13; y++) for (let x = 0; x < W; x++) { let t;
      if (y < 6) { t = y === 0 ? 7 : y === 1 ? 6 : y === 5 ? 3 : 5; if (y > 0 && joint(x, 0)) t = 2; else if (y > 0 && (x + 9) % 16 === 7 && false) t = 3; }
      else if (y === 6) t = 2; else { t = y === 7 ? 5 : y === 12 ? 3 : 4; if (joint(x, 8)) t = 2; }
      if (y > 0 && x % 16 === 8 && !joint(x, 8) && y < 6) t += 1; if (y > 6 && (x + 8) % 16 === 8) t += 1;
      if (y > 0 && x === 0) t -= 1; if (y > 0 && x === W - 1) t += 1; img.px(x, y, Sn[Math.max(0, Math.min(7, t))]); }
    T((x0) => { for (const [dx, dy] of [[4, 2], [4, 3], [4, 4], [3, 3], [5, 3]]) img.px(x0 + dx, dy, Sn[0]); for (const [dx, dy] of [[12, 2], [12, 3], [12, 4], [11, 3], [13, 3]]) img.px(x0 + dx, dy, Sn[1]); });
    for (let x = 0; x < W; x++) { const lx = x % 16, c = Math.min(lx, 15 - lx);        // the arches between the corbels, centred on the tile
      const open = lx >= 5 && lx <= 10, d = open ? Math.abs(lx - 7.5) : 99;
      for (let y = 13; y < 22; y++) { const k = y - 13; let solid;
        if (k === 0) solid = true; else if (k === 1) solid = !(lx >= 6 && lx <= 9); else if (k < 4) solid = !open; else { const cut = k - 3; solid = (lx >= 11 + 0 || lx <= 4) && (lx >= 10 + cut || lx <= 5 - cut - 0 + 0); if (k > 7) solid = false; }
        if (!solid) continue; const t = k === 0 ? 3 : k === 1 ? 5 : 4 + (lx > 9 ? 1 : 0) - (lx < 2 || lx > 13 ? 0 : 0); img.px(x, y, Sn[k === 0 ? 2 : (lx === 0 || lx === 11 ? t - 1 : t)]); } }
  }));

  // 26. a forge grate: iron bars over a firebox, the embers glowing through the slats
  kinds.push(mk('forgegrate', 'Forge grate over embers', 22, E.deep[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3], I); topLine(img, W, I, 5, 4, 2);
    for (let x = 0; x < W; x++) { const slot = x % 4 >= 2 && x > 1 && x < W - 2; img.px(x, 3, slot ? Fl[3] : I[2]); img.px(x, 4, slot ? Fl[1] : I[1]); }
    for (let x = 0; x < W; x++) { img.px(x, 5, I[3]); }
    for (let y = 6; y < 20; y++) for (let x = 0; x < W; x++) { const lx = x % 16, arch = lx >= 3 && lx <= 12 && y >= 8 + (lx < 5 ? 3 - (lx - 3) * 1 : lx > 10 ? (lx - 10) : 0) - 0;
      let t = y === 6 ? 4 : y < 8 ? 3 : 3; if (y === 19) t = 1; if (x % 16 === 0) t -= 1; if (x % 16 === 7 && !arch) t -= 1; if (!arch && y > 7 && y < 18 && (x + (y >> 2) * 4) % 8 === 0) t -= 1;
      if (arch) { const h = y - 8, e = ((hash(x >> 1, y, 12) * 3) | 0); const depth = 19 - y; img.px(x, y, Fl[depth > 7 ? 0 : depth > 4 ? 1 : depth > 2 ? 2 : 3]); }
      else img.px(x, y, idx(Ha, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 20, Ha[1]); img.px(x, 21, Ha[0]); }
    T((x0) => { for (const dx of [3, 12]) for (let y = 8; y < 19; y++) { const c = img.get(x0 + dx, y); img.px(x0 + dx, y, y === 8 ? I[1] : I[0] === c ? I[0] : I[1]); } });
  }));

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

  // 28. plate-armour pauldron: a domed cop and three overlapping lames, riveted, hung on a leather strap, gold on the last edge
  kinds.push(mk('pauldron', 'Pauldron ledge', 24, Hl[0], (img, n, W, T) => {
    for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) { const k = y < 5 ? 0 : 1 + Math.floor((y - 5) / 5), r = y < 5 ? y : (y - 5) % 5, d = Math.min(x, W - 1 - x);
      const inset = 0; if (x < inset || x >= W - inset) continue;
      let t = y === 0 ? 5 : r === 0 ? 4 : r === 4 ? 1 : r === 3 ? 2 : 3; if (y < 5 && y > 0) t = 5 - y + 1;
      if (k === 3 && r === 4) t = 0;
      if (y > 0 && x === inset) t -= 1; if (y > 0 && x === W - 1 - inset) t += 1; img.px(x, y, Hl[Math.max(0, Math.min(5, t))]); }
    for (let x = 0; x < W; x++) { const lx = x % 16, w = Math.round(1.3 * Math.sin((lx / 16) * Math.PI * 2)); for (let y = 4 + 5 * 0; y < 22; y += 5) { /* scalloped edge of each lame */ if (y + w >= 5 && y + w < 22) { const yy = y + 5 + w - 1; if (yy > 5 && yy < 22 && img.a(x, yy) && yy % 5 !== 4) { } } } }
    topLine(img, W, Hl, 5, 4, 2); for (let x = 0; x < W; x++) img.px(x, 0, HP.steel[3]);
    T((x0) => { for (const [dx, y] of [[3, 2], [12, 2], [3, 8], [12, 8], [3, 13], [12, 13], [3, 18], [12, 18]]) { img.px(x0 + dx, y, Hl[5]); img.px(x0 + dx + 1, y, Hl[2]); }
      for (let y = 4; y < 19; y++) { img.px(x0 + 7, y, Lt[y % 5 === 3 ? 2 : 3]); img.px(x0 + 8, y, Lt[y % 5 === 3 ? 3 : 4]); }
      for (const y of [6, 11, 16]) { img.px(x0 + 7, y, I[3]); img.px(x0 + 8, y, I[5]); } });
    for (let x = 0; x < W; x++) if (img.a(x, 21)) img.px(x, 21, x % 16 > 3 && x % 16 < 12 ? Gd[2] : Gd[1]);
    for (let x = 0; x < W; x++) if (img.a(x, 20)) img.px(x, 20, Gd[x % 16 < 8 ? 3 : 4]);
  }));

  // 29. a block of stacked shields, painted in turn: the garrison's red, blue and gold, bound with a rope
  kinds.push(mk('shieldblock', 'Block of stacked shields', 24, E.deep[0], (img, n, W, T) => {
    const cols = [[Cp, 3], [Sn, 4], [Cp, 3], [Sn, 4]];
    for (let k = 0; k < 4; k++) { const [R, b] = cols[k], y0 = k * 6;
      for (let j = 0; j < 6; j++) for (let x = 0; x < W; x++) { const lx = x % 16, corner = (lx === 0 || lx === 15) && (j === 0 || j === 5) && k + j > 0; if (corner) continue;
        let t = j === 0 ? 4 : j === 5 ? b - 2 : j === 4 ? b - 1 : b + (lx > 11 ? 1 : lx < 3 ? -1 : 0); img.px(x, y0 + j, j === 0 ? idx(Gd, k === 0 ? 5 : 3) : idx(R, t)); } }
    for (let x = 0; x < W; x++) if (x % 8 === 3) img.px(x, 0, Gd[4]);
    T((x0) => { for (let k = 0; k < 4; k++) { const y0 = k * 6; img.px(x0 + 10, y0 + 2, Gd[3]); img.px(x0 + 11, y0 + 2, Gd[3]); img.px(x0 + 10, y0 + 3, Gd[2]); img.px(x0 + 11, y0 + 3, Gd[2]); } });
    T((x0) => { for (let y = 1; y < 24; y++) { img.px(x0 + 6, y, Rg[y % 2 ? 3 : 2]); img.px(x0 + 7, y, Rg[1]); } });
  }));

  // 30. a bellows-board: the upper board is the way, three pleats of leather under it, a studded lower board
  kinds.push(mk('bellowsboard', 'Bellows board', 20, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 3], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 8 ? -2 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 2) < 0.12 && x % 16 !== 8) { const c = img.get(x, y), i = Wd.indexOf(c); if (i > 0) img.px(x, y, Wd[i - 1]); }
    T((x0) => { const sh = new Shape(W, 20), pl = [[5, 3, 12], [8, 3, 14], [11, 3, 12], [14, 3, 14]];
      sh.rect(x0 + 3, 4, 10, 1, 2); for (const [y, h, w] of pl) sh.rect(x0 + 8 - w / 2, y, w, h, 1);
      render(img, sh, { 1: { R: Lt, b: 4, mode: 'cylH', side: 0 }, 2: box(Lt, 2, { hi: 0 }) });
      for (const y of [6, 9, 12, 15]) for (let x = 3; x < 13; x += 3) img.px(x0 + x, y, I[4]);
      for (let y = 17; y < 20; y++) for (let x = 1; x < 15; x++) img.px(x0 + x, y, idx(Wd, y === 17 ? 5 : y === 18 ? 4 : 2));
      img.px(x0 + 3, 18, I[4]); img.px(x0 + 12, 18, I[4]); });
  }));
  return kinds;
}
