// The Keep's ledges, part B: oak. Gallery front, carved bracket shelf, antler rack, horn pegs (all wall-built) and the standing furniture
// of the halls that a man may climb: feast table, sideboard, stacked chests, pews.
import { Shape, render, mk, slab, box, cyl, fillR, gl, rc, jt, idx, hash, E, Z, HP, bellG, block } from './_plats_kit.mjs';
const HL = E.hall, WD = E.wood, IR = E.iron, CP = E.carpet, GD = E.gold, BN = Z.bone, LE = HP.leather;
const OAK = [5, 5, 4, 4, 3, 2];
const joint = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : y === 1 && x % 16 === 5 ? -2 : 0);

export function partB() {
  const kinds = [];
  // 9. a minstrels' gallery: floor and joists, a cornice, a front of panels each with a quatrefoil, a bell boss in its heart, a vandyke bressummer
  kinds.push(mk('minstrel_front', "Minstrels' gallery front", 26, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, joint);
    for (let x = 0; x < W; x++) { img.px(x, 6, WD[1]); img.px(x, 7, WD[5]); img.px(x, 8, WD[3]); img.px(x, 9, WD[1]); }
    for (let y = 10; y < 21; y++) for (let x = 0; x < W; x++) { const lx = x % 16; img.px(x, y, idx(WD, lx === 0 ? 1 : lx === 15 ? 4 : y === 10 ? 1 : y === 20 ? 3 : 2)); }
    T((x0) => { const cx = x0 + 8, cy = 15;
      for (const [dx, dy] of [[-2.5, 0], [2.5, 0], [0, -2.5], [0, 2.5]]) for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { const d = Math.hypot(x, y); if (d > 2.1) continue; img.px(Math.round(cx + dx + x), Math.round(cy + dy + y), d > 1.3 ? (x + y < 0 ? WD[1] : WD[4]) : WD[2]); }
      img.px(cx - 1, cy - 1, WD[2]); rc(img, cx - 1, cy - 1, 2, 2, GD[2]); img.px(cx, cy - 1, GD[3]); });
    for (let x = 0; x < W; x++) { img.px(x, 21, WD[5]); img.px(x, 22, WD[3]); }
    for (let x = 0; x < W; x++) { const lx = x % 8; for (let y = 23; y < 26; y++) { const w = y === 23 ? 8 : y === 24 ? 6 : 2, a = Math.abs(lx - 3.5); img.px(x, y, a < w / 2 ? idx(WD, y === 23 ? 4 : lx < 4 ? 2 : 3) : WD[0]); } }
  }));

  // 10. an oak shelf under a cusped apron: Gothic arches cut in a board, a turned pendant hung at each tile's edge, a pegged fillet along the top
  kinds.push(mk('cusped_shelf', 'Shelf with a cusped apron', 24, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2], WD, joint); fillR(img, 0, W, 5, [1], WD);
    for (let x = 0; x < W; x++) { const lx = x % 16, d = Math.abs(lx - 7.5) / 7.5, depth = 5 + Math.round(11 * (1 - d * d) ** 0.7) - 6 + 6;  // the arch of the cutting
      for (let y = 6; y < 16; y++) { const open = y > 8 && y < 15 - Math.round(5 * d ** 2.2) + 0 && lx > 1 && lx < 14; let c = idx(WD, y === 6 ? 4 : lx === 0 ? 1 : lx === 15 ? 4 : 3); if (open) c = WD[0]; if (open && (lx === 2 || y === 9)) c = WD[2]; img.px(x, y, c); } }
    T((x0) => { for (const dx of [0, 16]) { const X = x0 + dx - (dx ? 1 : 0), sh = new Shape(W + 2, 24); sh.turn(X + 0.5, [[6, 1.4], [10, 1.4], [11, 2.4], [14, 2.4], [16, 1.2], [19, 1.2], [20, 2], [23, 0.6]], 1); if (X < 0 || X > W - 1) continue; render(img, sh, { 1: cyl(WD, 3, { hi: 0, lo: 0 }) }); } });
  }));

  // 11. an oak plank over antlers set crown-up on shield plaques, tines to the sky, for slinging horns and baldrics on
  kinds.push(mk('antler_rack', 'Antler rack, tines up', 28, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, joint); fillR(img, 0, W, 6, [1], WD);
    T((x0) => { const cx = x0 + 8;
      const sh = new Shape(W, 28); sh.poly([[cx - 4, 21], [cx + 4, 21], [cx + 4, 25], [cx, 28], [cx - 4, 25]], 2);
      sh.line(cx - 1, 21, cx - 4, 15, 1, 2); sh.line(cx - 4, 15, cx - 5, 8, 1, 2); sh.line(cx - 4, 12, cx - 2, 9, 1, 1); sh.line(cx - 5, 10, cx - 7, 8, 1, 1);
      sh.line(cx + 1, 21, cx + 4, 15, 1, 2); sh.line(cx + 4, 15, cx + 5, 8, 1, 2); sh.line(cx + 4, 12, cx + 2, 9, 1, 1); sh.line(cx + 5, 10, cx + 7, 8, 1, 1);
      render(img, sh, { 1: { R: BN, b: 1, mode: 'cyl', hi: 1 }, 2: { R: WD, b: 3, mode: 'box', hi: 1 } }); rc(img, cx - 1, 20, 3, 2, BN[0]); img.px(cx, 23, IR[3]); });
  }));

  // 12. a kennel-master's rail: an iron hook to each tile and a leather leash coiled on it, a collar with brass studs at the end of the loop
  kinds.push(mk('collar_rail', 'Hound-collar rail', 24, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, joint); fillR(img, 0, W, 6, [1], WD);
    T((x0, role, t) => { const cx = x0 + 8; rc(img, cx - 1, 7, 3, 3, IR[3]); img.px(cx, 7, IR[5]); img.px(cx + 1, 8, IR[2]);
      const loop = new Shape(W, 24); loop.ring(cx, 15, 4, 6, 1, 0, Math.PI * 2); loop.rect(cx - 2, 9, 4, 3, 1);
      render(img, loop, { 1: cyl(LE, 3, { hi: 0 }) });
      for (let y = 9; y < 12; y++) { img.px(cx - 1, y, IR[0]); img.px(cx, y, LE[2]); }
      rc(img, cx - 1, 21, 3, 2, IR[4]); img.px(cx, 22, IR[2]);                                         // the clasp
      if (t % 2) for (let a = 0; a < 5; a++) img.px(cx - 4 + a * 2, 15 + (a % 2), GD[1]); });
  }));

  // 13. a feast table: a thick top, an apron carved with a wave, turned legs braced by a stretcher; a runner of oxblood falling at the middle
  kinds.push(mk('feast_table', 'Feast table', 36, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 4, 3, 3, 2], WD, (x, y) => (y === 1 && x % 24 === 7 ? -2 : jt(x, y) && 0));
    for (let x = 0; x < W; x++) { img.px(x, 7, WD[1]); img.px(x, 8, WD[3]); img.px(x, 9, WD[2]); img.px(x, 10 + Math.round(1.2 * Math.sin(x * 0.8)), WD[1]); }
    for (let x = 0; x < W; x++) { img.px(x, 29, WD[4]); img.px(x, 30, WD[2]); img.px(x, 31, WD[1]); }
    const leg = (x0) => { const sh = new Shape(W, 36); sh.turn(x0, [[11, 1.7], [16, 1.7], [17, 2.3], [20, 2.3], [21, 1.7], [26, 1.7], [27, 2.3], [31, 2.3], [32, 1.7], [34, 1.7], [34.5, 3], [36, 3]], 1); render(img, sh, { 1: cyl(WD, 3, { hi: 0, lo: 0 }) }); };
    T((x0, role) => { if (role === 'w' || role === 's') leg(x0 + 4); if (role === 'e' || role === 's') leg(x0 + 12); if (role === 'c') leg(x0 + 8); });
    T((x0, role) => { if (role === 'c' || role === 's') { for (let y = 6; y < 25; y++) for (let x = x0 + 4; x < x0 + 12; x++) { const e = Math.min(x - x0 - 4, x0 + 11 - x); img.px(x, y, e === 0 ? GD[1] : idx(CP, 2 + (x > x0 + 8 ? 1 : 0) + (((x - x0) % 4 < 2) ? 0 : -1) - (y > 22 ? 1 : 0))); }
      for (let x = x0 + 4; x < x0 + 12; x += 2) { img.px(x, 25, GD[1]); img.px(x + 1, 25, GD[0]); } } });
  }));

  // 14. a court cupboard: a top that overhangs, a drawer, doors with raised panels and strap hinges, a plinth on bun feet
  kinds.push(mk('sideboard_top', 'Court cupboard', 40, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, joint); fillR(img, 0, W, 6, [1], WD);
    for (let y = 7; y < 14; y++) for (let x = 0; x < W; x++) { const lx = x % 16; img.px(x, y, idx(WD, y === 7 ? 4 : y === 13 ? 1 : lx === 0 ? 1 : lx === 15 ? 4 : 3)); }
    T((x0) => { rc(img, x0 + 6, 9, 4, 1, IR[4]); img.px(x0 + 7, 10, IR[2]); rc(img, x0 + 3, 10, 2, 2, WD[4]); rc(img, x0 + 11, 10, 2, 2, WD[4]); });
    for (let y = 14; y < 34; y++) for (let x = 0; x < W; x++) { const lx = x % 16; img.px(x, y, idx(WD, lx === 0 ? 1 : lx === 15 ? 1 : lx === 14 ? 4 : lx === 1 ? 2 : y === 14 ? 4 : y === 33 ? 1 : 3)); }
    T((x0) => { for (let y = 17; y < 31; y++) for (let x = 3; x < 13; x++) { const e = Math.min(x - 3, 12 - x, y - 17, 30 - y); img.px(x0 + x, y, idx(WD, e === 0 ? (y === 17 || x === 12 ? 4 : 1) : e === 1 ? (y === 18 || x === 11 ? 4 : 2) : 3)); }
      for (let y = 15; y < 18; y++) { img.px(x0 + 1, y, IR[3]); img.px(x0 + 2, y, IR[4]); } for (let y = 28; y < 31; y++) { img.px(x0 + 1, y, IR[3]); img.px(x0 + 2, y, IR[4]); }
      for (let x = 1; x < 6; x++) img.px(x0 + x, 16, IR[x % 2 ? 4 : 3]); for (let x = 1; x < 6; x++) img.px(x0 + x, 29, IR[x % 2 ? 4 : 3]);
      rc(img, x0 + 12, 22, 2, 3, IR[3]); img.px(x0 + 12, 22, IR[5]); });
    for (let x = 0; x < W; x++) { img.px(x, 34, WD[5]); img.px(x, 35, WD[3]); img.px(x, 36, WD[2]); }
    T((x0) => { for (const dx of [2, 11]) { rc(img, x0 + dx, 37, 3, 2, WD[3]); rc(img, x0 + dx + 3, 37, 1, 2, WD[4]); rc(img, x0 + dx - 1, 39, 5, 1, WD[1]); } });
  }));

  // 15. iron-bound chests stacked two high, a lock plate on each, straps at the corners; the lids rounded off at the top edge
  kinds.push(mk('ledger_chests', 'Ledger chests, stacked', 38, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 3, 2], WD, (x, y) => (x % 16 === 15 && y > 0 ? -2 : y === 1 && x % 16 === 4 ? -2 : 0));
    for (let y = 6; y < 15; y++) for (let x = 0; x < W; x++) { const lx = x % 16; img.px(x, y, idx(WD, lx === 15 || y === 14 ? 0 : lx === 14 ? 4 : lx === 0 ? 1 : y === 6 ? 1 : y === 7 ? 4 : 3)); }
    for (let x = 0; x < W; x++) { const lx = x % 16; img.px(x, 15, lx === 15 ? WD[0] : WD[5]); img.px(x, 16, WD[2]); for (let y = 17; y < 37; y++) img.px(x, y, idx(WD, lx === 15 || y === 36 ? 0 : lx === 14 ? 3 : lx === 0 ? 1 : y === 17 ? 4 : y > 32 ? 1 : 2)); }
    T((x0) => { for (const dx of [2, 11]) { for (let y = 0; y < 15; y++) { img.px(x0 + dx, y, y < 1 ? IR[5] : IR[3]); img.px(x0 + dx + 1, y, y < 1 ? IR[5] : IR[4]); } for (let y = 17; y < 36; y++) { img.px(x0 + dx, y, IR[3]); img.px(x0 + dx + 1, y, IR[4]); } }
      rc(img, x0 + 6, 9, 4, 4, IR[3]); img.px(x0 + 7, 9, IR[5]); img.px(x0 + 8, 10, IR[0]); rc(img, x0 + 6, 24, 4, 5, IR[3]); img.px(x0 + 7, 24, IR[5]); img.px(x0 + 8, 26, IR[0]); img.px(x0 + 8, 27, IR[0]);
      for (let x = 1; x < 15; x += 3) img.px(x0 + x, 16, IR[3]); });
  }));

  // 16. the backs of a row of pews: a moulded top rail, a pierced band of trefoils over the boards, the seat's edge, the front panel and the kneeler
  kinds.push(mk('pew_backs', 'Pew-back row', 34, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2], WD, joint);
    for (let y = 5; y < 11; y++) for (let x = 0; x < W; x++) { const lx = x % 8; const hole = y > 6 && y < 10 && lx > 1 && lx < 6 && !(y === 7 && (lx === 2 || lx === 5)); img.px(x, y, hole ? WD[0] : idx(WD, y === 5 ? 1 : lx === 0 ? 2 : 3)); }
    for (let y = 11; y < 21; y++) for (let x = 0; x < W; x++) { const lx = x % 6; img.px(x, y, idx(WD, lx === 0 ? 1 : lx === 5 ? 4 : 3)); }
    for (let x = 0; x < W; x++) { img.px(x, 21, WD[5]); img.px(x, 22, WD[4]); img.px(x, 23, WD[2]); img.px(x, 24, WD[1]); }
    for (let y = 25; y < 31; y++) for (let x = 0; x < W; x++) { const lx = x % 16; img.px(x, y, idx(WD, lx === 0 ? 1 : lx === 15 ? 4 : (y === 25 || y === 30) ? 1 : 2 + (lx > 3 && lx < 12 && y > 26 && y < 29 ? 0 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 31, WD[4]); img.px(x, 32, WD[2]); img.px(x, 33, WD[0]); }
    T((x0, role) => { if (role === 'w' || role === 's') for (let y = 5; y < 34; y++) { img.px(x0, y, WD[2]); img.px(x0 + 1, y, WD[4]); img.px(x0 + 2, y, WD[3]); }
      if (role === 'e' || role === 's') for (let y = 5; y < 34; y++) { img.px(x0 + 13, y, WD[3]); img.px(x0 + 14, y, WD[5]); img.px(x0 + 15, y, WD[2]); } });
  }));
  return kinds;
}
