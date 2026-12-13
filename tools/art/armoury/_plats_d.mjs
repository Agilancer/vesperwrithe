// Armoury ledges, part D: masonry, forge and plate (merlon, forge grate, anvil row, pauldron, shield stack, bellows board).
import { Shape, render, slab, box, cyl, mk, fillR, idx, hash, E, Z, HP } from './_plats_kit.mjs';
const I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Sn = E.stone, Ha = E.hall, Lt = HP.leather, Fl = E.flame, Rg = Z.ragB;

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
    fillR(img, 0, W, 0, [5, 4, 3, 2], I);
    for (let x = 0; x < W; x++) { const slot = x % 4 >= 2 && x > 1 && x < W - 2; if (slot) { img.px(x, 1, Fl[3]); img.px(x, 2, Fl[2]); } }
    for (let x = 0; x < W; x++) { img.px(x, 4, I[3]); img.px(x, 5, I[1]); }
    for (let y = 6; y < 20; y++) for (let x = 0; x < W; x++) { const lx = x % 16, arch = lx >= 3 && lx <= 12 && y >= 8 + (lx < 5 ? 3 - (lx - 3) * 1 : lx > 10 ? (lx - 10) : 0) - 0;
      let t = y === 6 ? 4 : y < 8 ? 3 : 3; if (y === 19) t = 1; if (x % 16 === 0) t -= 1; if (x % 16 === 7 && !arch) t -= 1; if (!arch && y > 7 && y < 18 && (x + (y >> 2) * 4) % 8 === 0) t -= 1;
      if (arch) { const h = y - 8, e = ((hash(x >> 1, y, 12) * 3) | 0); const depth = (19 - y); const c = depth > 8 ? 0 : depth > 6 ? 1 + (e < 1 ? 1 : 0) : depth > 3 ? 2 + (e < 2 ? 1 : 0) : 3 + (e < 1 ? 1 : 0); img.px(x, y, idx(Fl, c - (y < 10 ? 1 : 0))); }
      else img.px(x, y, idx(Ha, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 20, Ha[1]); img.px(x, 21, Ha[0]); }
    T((x0) => { for (const dx of [3, 12]) for (let y = 8; y < 19; y++) { const c = img.get(x0 + dx, y); img.px(x0 + dx, y, y === 8 ? I[1] : I[0] === c ? I[0] : I[1]); } });
  }));

  // 27. anvils set nose to tail: the face is the way, the horn runs into the next heel, each on its stump
  kinds.push(mk('anvilrow', 'Row of anvils', 22, E.deep[0], (img, n, W, T) => {
    T((x0) => { const sh = new Shape(W, 22);
      sh.rect(x0, 0, 16, 1, 1); sh.rect(x0, 1, 14, 1, 1); sh.rect(x0, 2, 10, 1, 1); sh.rect(x0 + 10, 2, 2, 1, 1); sh.rect(x0 + 1, 3, 9, 1, 1);
      sh.rect(x0 + 3, 4, 6, 4, 2); sh.rect(x0 + 2, 8, 8, 2, 2); sh.rect(x0 + 1, 10, 10, 2, 1);
      render(img, sh, { 1: { R: I, b: 3, mode: 'box', hi: 2, rt: 1, lo: 1 }, 2: { R: I, b: 3, mode: 'cyl', hi: 0, lo: 0 } });
      for (let x = 0; x < 16; x++) img.px(x0 + x, 0, I[x === 7 || x === 8 ? 5 : 5]); for (let x = 1; x < 10; x++) img.px(x0 + x, 1, I[4]); img.px(x0 + 3, 2, I[2]); img.px(x0 + 4, 2, I[2]); img.px(x0 + 7, 2, I[2]);
      for (let x = 4; x < 9; x++) img.px(x0 + x, 6, I[2]);
      const st = new Shape(W, 22); st.rect(x0 + 1, 12, 11, 10, 1); render(img, st, { 1: { R: Wd, b: 3, mode: 'cyl', hi: 1, lo: 1 } });
      for (const [dx, dy] of [[4, 14], [5, 14], [4, 18], [8, 16], [9, 16], [9, 20]]) img.px(x0 + dx, dy, Wd[2]); for (let x = 1; x < 12; x++) { img.px(x0 + x, 12, Wd[x < 6 ? 4 : 5]); } img.px(x0 + 6, 13, I[4]); img.px(x0 + 7, 13, I[3]);
      for (const y of [13, 20]) for (let x = 1; x < 12; x++) if (y === 20) img.px(x0 + x, y, I[2]); });
  }));

  // 28. plate-armour pauldron: a domed cop and three overlapping lames, riveted, hung on a leather strap, gold on the last edge
  kinds.push(mk('pauldron', 'Pauldron ledge', 24, Hl[0], (img, n, W, T) => {
    for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) { const k = y < 5 ? 0 : 1 + Math.floor((y - 5) / 5), r = y < 5 ? y : (y - 5) % 5, d = Math.min(x, W - 1 - x);
      const inset = y < 5 ? 0 : Math.round((y - 4) * 0.32); if (x < inset || x >= W - inset) continue;
      let t = y === 0 ? 5 : r === 0 ? 4 : r === 4 ? 1 : r === 3 ? 2 : 3; if (y < 5 && y > 0) t = 5 - y + 1;
      if (k === 3 && r === 4) t = 0;
      if (y > 0 && x === inset) t -= 1; if (y > 0 && x === W - 1 - inset) t += 1; img.px(x, y, Hl[Math.max(0, Math.min(5, t))]); }
    for (let x = 0; x < W; x++) { const lx = x % 16, w = Math.round(1.3 * Math.sin((lx / 16) * Math.PI * 2)); for (let y = 4 + 5 * 0; y < 22; y += 5) { /* scalloped edge of each lame */ if (y + w >= 5 && y + w < 22) { const yy = y + 5 + w - 1; if (yy > 5 && yy < 22 && img.a(x, yy) && yy % 5 !== 4) { } } } }
    for (let y = 0; y < 2; y++) for (let x = 0; x < W; x++) if (y === 1) img.px(x, 1, Hl[4]);
    T((x0) => { for (const [dx, y] of [[3, 2], [12, 2], [3, 8], [12, 8], [3, 13], [12, 13], [3, 18], [12, 18]]) { img.px(x0 + dx, y, Hl[5]); img.px(x0 + dx + 1, y, Hl[2]); }
      for (let y = 4; y < 19; y++) { img.px(x0 + 7, y, Lt[y % 5 === 3 ? 2 : 3]); img.px(x0 + 8, y, Lt[y % 5 === 3 ? 3 : 4]); }
      for (const y of [6, 11, 16]) { img.px(x0 + 7, y, I[3]); img.px(x0 + 8, y, I[5]); } });
    for (let x = 0; x < W; x++) if (img.a(x, 21)) img.px(x, 21, x % 16 > 3 && x % 16 < 12 ? Gd[2] : Gd[1]);
    for (let x = 0; x < W; x++) if (img.a(x, 20)) img.px(x, 20, Gd[x % 16 < 8 ? 3 : 4]);
  }));

  // 29. a block of stacked shields, painted in turn: the garrison's red, blue and gold, bound with a rope
  kinds.push(mk('shieldblock', 'Block of stacked shields', 24, E.deep[0], (img, n, W, T) => {
    const cols = [[Cp, 2], [Sn, 3], [Gd, 2], [Cp, 2], [Sn, 3], [Gd, 2]];
    for (let k = 0; k < 6; k++) { const [R, b] = cols[k], y0 = k * 4;
      for (let j = 0; j < 4; j++) for (let x = 0; x < W; x++) { const lx = x % 16, corner = (lx === 0 || lx === 15) && (j === 0 || j === 3) && !(k === 0 && j === 0); if (corner && (k > 0 || j === 3)) continue;
        let t = j === 0 ? b + 1 : j === 3 ? b - 2 : b + (lx > 11 ? 1 : lx < 3 ? -1 : 0); if (k === 0 && j === 0) t = b + 2;
        img.px(x, y0 + j, idx(R, t)); } }
    T((x0) => { for (let k = 0; k < 6; k++) { const y0 = k * 4; img.px(x0 + 8, y0 + 1, idx(k % 3 === 2 ? Cp : Gd, 4)); img.px(x0 + 8, y0 + 2, idx(k % 3 === 2 ? Cp : Gd, 3)); } });
    T((x0) => { for (let y = 1; y < 24; y++) { img.px(x0 + 6, y, Rg[y % 2 ? 3 : 2]); img.px(x0 + 7, y, Rg[1]); } });
  }));

  // 30. a bellows-board: the upper board is the way, three pleats of leather under it, a studded lower board
  kinds.push(mk('bellowsboard', 'Bellows board', 20, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 8 ? -2 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 2) < 0.12 && x % 16 !== 8) { const c = img.get(x, y), i = Wd.indexOf(c); if (i > 0) img.px(x, y, Wd[i - 1]); }
    T((x0) => { const sh = new Shape(W, 20), pl = [[5, 3, 12], [8, 3, 14], [11, 3, 12], [14, 3, 14]];
      sh.rect(x0 + 3, 4, 10, 1, 2); for (const [y, h, w] of pl) sh.rect(x0 + 8 - w / 2, y, w, h, 1);
      render(img, sh, { 1: { R: Lt, b: 3, mode: 'cylH', side: 0 }, 2: box(Lt, 2, { hi: 0 }) });
      for (const y of [6, 9, 12, 15]) for (let x = 3; x < 13; x += 3) img.px(x0 + x, y, I[4]);
      for (let y = 17; y < 20; y++) for (let x = 1; x < 15; x++) img.px(x0 + x, y, idx(Wd, y === 17 ? 4 : y === 18 ? 3 : 1));
      img.px(x0 + 3, 18, I[4]); img.px(x0 + 12, 18, I[4]); });
  }));
  return kinds;
}
