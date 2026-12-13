// The Keep's ledges, part D: five hung from the vault on chains (corona deck, kettle beam, chain festoon, banner batten, banded beam),
// a wrought-iron scroll shelf, and a library desk with its books chained.
import { Shape, render, mk, slab, box, cyl, fillR, gl, rc, jt, idx, hash, E, Z, HP, chainS, bellG } from './_plats_kit.mjs';
const HL = E.hall, WD = E.wood, IR = E.iron, CP = E.carpet, GD = E.gold, BN = Z.bone, GR = E.grass, SK = E.sky, LE = HP.leather, WX = E.wax;
const OAK = [5, 5, 4, 4, 3, 2];
const joint = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : y === 1 && x % 16 === 5 ? -2 : 0);
// an iron eye on the end of a hung ledge, where the chain is made fast: a ring over the plate
const eyes = (img, W, y = 1) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, IR[3]); img.px(x + 1, y, IR[5]); img.px(x + 2, y, IR[5]); img.px(x + 1, y + 1, IR[0]); img.px(x + 2, y + 1, IR[0]); img.px(x, y + 2, IR[1]); img.px(x + 3, y + 2, IR[2]); } };

export function partD() {
  const kinds = [];
  // 24. the plank deck of a great corona: oak laid across an iron hoop, rivets along the hoop, a turned oak drop at each tile
  kinds.push(mk('corona_deck', 'Corona deck on its hoop', 19, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3], WD, (x, y) => (x % 8 === 7 && y > 0 ? -2 : 0));
    for (let x = 0; x < W; x++) for (let y = 4; y < 9; y++) img.px(x, y, idx(IR, y === 4 ? 4 : y === 5 ? 3 : y === 8 ? 0 : 2));
    for (let x = 4; x < W; x += 8) { img.px(x, 6, IR[5]); img.px(x + 1, 6, IR[4]); img.px(x, 7, IR[1]); }
    T((x0, role) => { const sh = new Shape(W, 19); sh.turn(x0 + 8, [[9, 1], [10, 1.2], [11, 2.4], [12, 3.6], [14, 4], [16, 3.4], [17, 2.4], [18, 1.2], [19, 1]], 1); render(img, sh, { 1: cyl(WD, 3, { hi: 0, lo: 0 }) }); });
    eyes(img, W, 1);
  }, { chain: true }));

  // 25. a smoke-black beam with the kitchen's hooks: an S-hook hangs from every tile, the great kettle from the middle one
  kinds.push(mk('kettle_beam', 'Kettle-hook beam', 34, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2, 1], WD, (x, y) => (y === 2 && x % 16 === 9 ? -1 : 0));
    for (let y = 1; y < 6; y++) for (let x = 0; x < W; x++) if (hash(x >> 2, y, 5) < 0.16) img.px(x, y, idx(WD, 1));
    eyes(img, W, 1);
    T((x0, role) => { const cx = x0 + 8;
      if (role === 'c' || role === 's') {
        for (let y = 6; y < 14; y++) { img.px(cx, y, y % 2 ? IR[4] : IR[2]); img.px(cx + 1, y, IR[1]); }
        const sh = new Shape(W, 34); sh.line(cx - 6, 19, cx, 12, 2, 1); sh.line(cx + 7, 19, cx + 1, 12, 2, 1); sh.ell(cx + 0.5, 25, 7, 6.6, 1); sh.rect(cx - 6, 17, 13, 2, 3); sh.rect(cx - 5, 31, 3, 3, 4); sh.rect(cx + 3, 31, 3, 3, 4);
        render(img, sh, { 1: { R: IR, b: 2, mode: 'ball' }, 2: cyl(IR, 3, { hi: 0 }), 3: box(IR, 3, { hi: 1 }), 4: box(IR, 2, { hi: 1 }) });
        for (let x = cx - 4; x < cx + 5; x++) img.px(x, 20, IR[1]);
      } else { for (let y = 6; y < 10; y++) { img.px(cx, y, IR[3]); img.px(cx + 1, y, IR[1]); } for (const [dx, dy] of [[0, 10], [1, 11], [2, 11], [3, 10], [3, 9], [2, 8]]) img.px(cx + dx - 1, dy, IR[dy === 11 ? 4 : 3]); img.px(cx + 2, 8, IR[5]); }
    });
  }, { chain: true }));

  // 26. an iron beam hung with a fetter at every tile: a chain let down from a ring, an open manacle at its foot (the chain fiends' ornament)
  kinds.push(mk('fetter_beam', 'Beam hung with fetters', 26, IR[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2, 1], IR, (x, y) => (y === 1 && x % 8 === 3 ? 1 : 0));
    eyes(img, W, 1);
    T((x0, role, t) => { const cx = x0 + 8; rc(img, cx - 2, 5, 4, 3, IR[3]); img.px(cx - 1, 5, IR[5]); img.px(cx, 5, IR[5]);
      for (let y = 8; y < 14; y++) { const wide = (y - 8) % 3 < 2; img.px(cx - (wide ? 1 : 0), y, wide ? IR[2] : IR[4]); img.px(cx + (wide ? 1 : 0), y, IR[1]); if (!wide) img.px(cx, y, IR[5]); }   // two chain links
      const lock = (xa, ya, w) => { rc(img, xa, ya, w, 3, IR[4]); img.hline(xa, xa + w - 1, ya, IR[5]); img.hline(xa, xa + w - 1, ya + 2, IR[1]); };
      lock(cx - 5, 14, 11); img.px(cx + 4, 15, IR[0]);                                    // the lock bar across the hinge, a keyhole
      const sh = new Shape(W, 26); sh.ring(cx, 20.5, 2.7, 5, 1, 1.3, Math.PI); sh.ring(cx, 20.5, 2.7, 5, 1, -Math.PI, 0.25); render(img, sh, { 1: cyl(IR, 3, { hi: 0, lo: 0 }) });   // an open iron ring
      img.px(cx - 5, 17, IR[2]); img.px(cx + 5, 17, IR[2]); });
  }, { chain: true }));

  // 27. a banner batten: an oak rod, iron caps, and a swallow-tailed banner from every tile, each of a different livery
  kinds.push(mk('banner_batten', 'Banner batten', 34, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 2], WD, (x, y) => (y === 1 && x % 16 === 4 ? -2 : 0));
    for (const x0 of [0, W - 3]) for (let y = 0; y < 4; y++) for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(IR, y === 0 ? 5 : i === 2 ? 4 : i === 0 ? 2 : 3));
    eyes(img, W, 1);
    T((x0, role, t) => { const k = t % 3, R = k === 0 ? CP : k === 1 ? GR : IR, b = k === 0 ? 2 : k === 1 ? 3 : 1;
      for (let x = x0 + 3; x < x0 + 13; x++) { img.px(x, 4, IR[2]); }
      for (const x of [x0 + 4, x0 + 8, x0 + 11]) { rc(img, x, 4, 2, 3, IR[4]); img.px(x, 6, IR[1]); }
      for (let y = 6; y < 32; y++) for (let x = x0 + 3; x < x0 + 13; x++) { const tail = y > 26 ? (y - 26) : 0, cx = x0 + 8; if (tail && Math.abs(x - cx + 0.5) < tail * 0.9 - 0.2 && y > 28) continue; const fold = ((x - x0) % 5 === 1 ? -1 : (x - x0) % 5 === 4 ? 1 : 0); let t2 = b + fold + (x === x0 + 12 ? 1 : x === x0 + 3 ? -1 : 0); if (y === 6) t2 -= 1; img.px(x, y, idx(R, t2)); }
      if (k === 0) bellG(img, x0 + 8, 10, GD, 3); if (k === 1) for (let q = 0; q < 5; q++) { rc(img, x0 + 5 + q, 11 + q, 2, 1, BN[2]); rc(img, x0 + 10 - q, 11 + q, 2, 1, BN[1]); rc(img, x0 + 5 + q, 17 + q, 2, 1, BN[2]); rc(img, x0 + 10 - q, 17 + q, 2, 1, BN[1]); }
      if (k === 2) { for (let q = 0; q < 12; q++) { img.px(x0 + 4 + Math.round(q * 0.7), 9 + q, GD[2]); img.px(x0 + 5 + Math.round(q * 0.7), 9 + q, GD[1]); } } });
  }, { chain: true }));

  // 28. an oak beam strapped in iron at every half tile, a soffit plate bolted under it, the chains made fast to eyes in the end bands
  kinds.push(mk('banded_beam', 'Iron-banded beam', 16, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 4, 3, 3, 2], WD, (x, y) => (y >= 1 && y < 6 && x % 16 === 8 ? -1 : 0));
    for (let y = 1; y < 6; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 12) < 0.12) img.px(x, y, idx(WD, 2));
    for (let x = 0; x < W; x++) { const lx = x % 8; if (lx >= 2 && lx <= 4) for (let y = 0; y < 7; y++) img.px(x, y, y === 0 ? IR[5] : idx(IR, lx === 2 ? 2 : lx === 4 ? 4 : 3)); }
    for (let x = 3; x < W; x += 8) { img.px(x, 2, IR[5]); img.px(x, 5, IR[1]); }
    for (let x = 0; x < W; x++) { img.px(x, 7, IR[3]); img.px(x, 8, IR[2]); img.px(x, 9, IR[1]); }
    for (let x = 2; x < W; x += 6) { img.px(x, 8, IR[5]); img.px(x + 1, 8, IR[4]); }
    eyes(img, W, 1);
  }, { chain: true }));

  // 29. a tilt barrier from the tilt-yard: a stout top rail, palings painted in turn oxblood and bone, a mid rail, a post at each end and the middle
  kinds.push(mk('tilt_barrier', 'Tilt barrier', 34, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2], WD, joint);
    for (let x = 0; x < W; x++) { const lx = x % 4, pal = (x >> 2) % 2;
      for (let y = 5; y < 30; y++) { let c; if (lx === 3) c = WD[0]; else { const R = pal ? IR : WD, b = pal ? 3 : 2; c = idx(R, b + (lx === 2 ? 1 : lx === 0 ? -1 : 0)); } img.px(x, y, c); }
      img.px(x, 30, WD[0]); }
    for (let x = 0; x < W; x++) { img.px(x, 16, WD[4]); img.px(x, 17, WD[3]); img.px(x, 18, WD[1]); img.px(x, 30, BN[2]); img.px(x, 29, BN[1]); }
    T((x0, role) => { const post = (xa) => { for (let y = 5; y < 34; y++) { img.px(xa, y, WD[2]); img.px(xa + 1, y, WD[4]); img.px(xa + 2, y, WD[5]); img.px(xa + 3, y, WD[3]); } rc(img, xa - 1, 31, 6, 3, WD[2]); rc(img, xa - 1, 31, 6, 1, WD[4]); };
      if (role === 'w' || role === 's') post(x0); if (role === 'e' || role === 's') post(x0 + 12); if (role === 'c') post(x0 + 6); });
  }));

  // 30. a library desk: the desk-lip, a shelf of books on their spines, a chain run along them to a staple at each end, an open lower shelf
  kinds.push(mk('chained_desk', 'Chained-book lectern', 36, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 2], WD, joint); fillR(img, 0, W, 5, [1], WD);
    const SP = [[CP, 1], [WD, 3], [IR, 2], [WD, 2], [CP, 1], [IR, 3]];
    for (let x = 0; x < W; x++) for (let y = 6; y < 18; y++) img.px(x, y, WD[0]);
    T((x0, role, t) => { let x = x0; let k = 0; while (x < x0 + 16) { const w = 2 + ((k + t) % 3 === 0 ? 1 : 0), top = 7 + ((k * 5 + t) % 3), [R, b] = SP[(k * 3 + t * 5) % SP.length]; if (x + w > x0 + 16) break;
        for (let i = 0; i < w; i++) for (let y = top; y < 18; y++) img.px(x + i, y, idx(R, b + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (y === top ? 1 : 0)));
        img.px(x + (w > 2 ? 1 : 0), top + 3, GD[1]); img.px(x + (w > 2 ? 1 : 0), 15, GD[1]); x += w; k++; } });
    for (let x = 0; x < W; x++) { img.px(x, 18, WD[4]); img.px(x, 19, WD[2]); img.px(x, 20, WD[1]); }
    for (let x = 1; x < W - 1; x++) { const t = (x - 1) / (W - 3), y = Math.round(9 + 4 * Math.sin(t * Math.PI * n * 2)) ; img.px(x, Math.max(8, Math.min(13, y)) , x % 2 ? IR[4] : IR[2]); }
    for (const x of [0, W - 2]) { rc(img, x, 8, 2, 3, IR[3]); img.px(x, 8, IR[5]); }
    T((x0, role) => { if (role === 'w' || role === 's') for (let y = 21; y < 36; y++) { img.px(x0, y, WD[2]); img.px(x0 + 1, y, WD[4]); img.px(x0 + 2, y, WD[3]); img.px(x0 + 3, y, WD[1]); }
      if (role === 'e' || role === 's') for (let y = 21; y < 36; y++) { img.px(x0 + 12, y, WD[3]); img.px(x0 + 13, y, WD[5]); img.px(x0 + 14, y, WD[4]); img.px(x0 + 15, y, WD[2]); }
      if (role === 'c') for (let y = 21; y < 36; y++) { img.px(x0 + 7, y, WD[2]); img.px(x0 + 8, y, WD[4]); img.px(x0 + 9, y, WD[3]); } });
    for (let x = 0; x < W; x++) { img.px(x, 29, WD[4]); img.px(x, 30, WD[2]); img.px(x, 31, WD[0]); }
    T((x0, role, t) => { if (t % 2 === 0) { rc(img, x0 + 5, 25, 6, 4, CP[1]); rc(img, x0 + 5, 25, 6, 1, CP[3]); rc(img, x0 + 5, 28, 6, 1, WX[0]); } });
  }));
  return kinds;
}
