// The Undercroft's ledges, part B: straw bales, timber cribbing, a caster trolley, a drain grating, a slab on brick arches, a bricked lintel, a treading trough, slate on brackets.
import { Shape, render, box, mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, bev, up, dn } from './_plats_kit.mjs';
const WD = E.wood, IR = E.iron, EA = E.earth, HL = E.hall, ST = E.stone, CP = E.carpet, RG = Z.ragB, FC = Z.fleshC, BN = Z.bone, GM = Z.gambeson, DP = E.deep;
const OAK = [5, 4, 4, 3, 2];

export function partB() {
  const kinds = [];
  // 9. two courses of tied straw bales: strands lie along the bale, two cords round each, the cut end of a strand here and there
  kinds.push(mk('straw_bales', 'Straw bales, corded', 30, RG[0], (img, n, W, T) => {
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) { const by = y < 15 ? 0 : 1, ly = y % 15; if (ly === 14) { img.px(x, y, RG[0]); continue; } const run = Math.floor((x + by * 5 + ly * 3) / 6); let t = 2 + (ly === 0 ? 1 : 0) + (hash(run, y, 3) < 0.3 ? -1 : hash(run, y, 3) > 0.75 ? 1 : 0) - (ly > 11 ? 1 : 0); if (y === 0) t = 3; img.px(x, y, idx(RG, t)); }
    T((x0) => { for (const by of [0, 15]) for (const cx of [x0 + 3, x0 + 11]) { for (let y = by; y < by + 14; y++) { if (y === 0) continue; img.px(cx, y, WD[2]); img.px(cx + 1, y, WD[3]); } } for (const y of [0, 15]) { img.px(x0, y + 4, RG[1]); img.px(x0 + 15, y + 8, RG[3]); } });
  }));
  // 10. cribbing: sleepers stacked log-cabin fashion, a long timber, then the square ends of the next course, then a long timber again
  kinds.push(mk('crib_stack', 'Timber cribbing', 32, WD[0], (img, n, W, T) => {
    const lay = [['L', 0], ['E', 6], ['L', 12], ['E', 18], ['L', 24]];
    for (const [k, y0] of lay) for (let j = 0; j < (y0 === 24 ? 8 : 6); j++) for (let x = 0; x < W; x++) { const lx = x % 16;
      if (k === 'L') { let t = j === 0 ? 5 : j === 1 ? 4 : j < 4 ? 3 : j === 4 ? 2 : 1; if (y0 === 24 && j > 5) t = 0; if (j > 1 && j < 4 && hash(x >> 3, y0, 5) > 0.7) t -= 1; if (y0 > 0 && j === 0) t = 2; img.px(x, y0 + j, idx(WD, t)); }
      else { const ex = lx % 8; let t = 3 + (ex === 0 ? -2 : ex === 7 ? 1 : 0); if (j === 5) t = 1; if (j === 0) t = 2; const d = Math.hypot(ex - 3.5, j - 2.8); if (j > 0 && j < 5 && ex > 0 && ex < 7 && (Math.floor(d * 1.2) % 2 === 0) && d < 3.4) t -= 1; img.px(x, y0 + j, idx(WD, t)); } }
    T((x0) => { img.px(x0 + 3, 8, IR[4]); img.px(x0 + 3, 20, IR[4]); });
  }));
  // 11. a cellar trolley: deck of boards, an iron-edged rim, a fork and a small iron-tyred caster at each end
  kinds.push(mk('trolley_deck', 'Caster trolley', 21, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt); fillR(img, 0, W, 5, [1, 0], WD); fillR(img, 0, W, 4, [3], IR);
    T((x0, role) => { if (role === 'm' || role === 'c') return; const cx = x0 + 8;
      rc(img, cx - 4, 7, 8, 2, IR[3]); rc(img, cx - 4, 7, 8, 1, IR[5]); rc(img, cx - 4, 9, 2, 5, IR[2]); rc(img, cx + 2, 9, 2, 5, IR[2]);
      for (let y = 10; y < 21; y++) for (let x = cx - 5; x < cx + 5; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 15.5); if (d > 5.2) continue; const l = ((x + 0.5 - cx) * 0.5 - (y - 15) * 0.6) / Math.max(d, 1); img.px(x, y, d > 3.6 ? idx(IR, 2 + (l > 0.3 ? 2 : l > -0.3 ? 1 : 0)) : IR[0]); }
      for (const [dx, dy] of [[0, -3], [0, 3], [-3, 0], [3, 0]]) { img.px(cx + dx, 15 + dy, IR[2]); img.px(cx + dx - (dx ? 0 : 1), 15 + dy, IR[1]); } rc(img, cx - 1, 14, 2, 2, IR[4]); });
  }));
  // 12. a grating over a drain: the web of an iron angle pierced with slots, wine lees showing in them, bricks at the ends
  kinds.push(mk('gutter_grate', 'Drain grating on kerbs', 14, IR[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], IR, (x, y) => (x % 16 === 15 && y > 0 ? -2 : 0));
    for (let y = 4; y < 11; y++) for (let x = 0; x < W; x++) { const slot = x % 4 >= 1 && x % 4 <= 2 && y > 5 && y < 10; img.px(x, y, slot ? (y === 9 ? CP[1] : DP[0]) : idx(IR, y === 4 ? 3 : y === 10 ? 1 : 2 + (x % 4 === 3 ? 1 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 11, IR[3]); img.px(x, 12, IR[1]); img.px(x, 13, IR[0]); }
    T((x0, role) => { for (const [e, k] of [['w', 0], ['e', 1]]) if (role === e || role === 's') { const bx = k ? x0 + 11 : x0; for (let y = 5; y < 14; y++) for (let i = 0; i < 5; i++) img.px(bx + i, y, y % 4 === 3 || i === 4 ? HL[1] : idx(HL, 3 + (y < 8 ? 1 : 0) + (i === 3 ? 1 : 0))); } });
  }));
  // 13. a slab on a row of little brick arches: each pier two bricks wide, each opening round-headed, a keystone brick darker
  kinds.push(mk('arcade_slab', 'Slab on brick arches', 22, HL[0], (img, n, W, T) => {
    slab(img, n, [6, 5, 5, 4, 3], HL, jt);
    for (let y = 5; y < 22; y++) for (let x = 0; x < W; x++) { const lx = x % 16, pier = lx < 3 || lx > 12, cy = 12, ax = lx - 7.5, d = Math.hypot(ax, y - cy);
      let open = !pier && (y >= cy ? y < 21 : d < 5.2); if (!pier && y < 12 && d >= 5.2 && d < 7.6) { const a = Math.floor((Math.atan2(y - cy, ax) + Math.PI) * 4); img.px(x, y, idx(HL, 4 + (a % 2) - (d > 7 ? 1 : 0))); continue; }
      if (open) { img.px(x, y, y === 20 ? HL[2] : DP[1]); continue; }
      const course = Math.floor((y - 5) / 4), off = course % 2 ? 2 : 0; let t = 4 + (hash(Math.floor((lx + off) / 4), course, 4) < 0.25 ? -1 : 0); if ((y - 5) % 4 === 3 || (lx + off) % 4 === 3) t = 2; img.px(x, y, idx(HL, t)); }
    for (let x = 0; x < W; x++) img.px(x, 21, HL[1]);
    T((x0) => { rc(img, x0 + 7, 4, 2, 2, HL[2]); });
  }));
  // 14. an oak lintel over a bricked-up opening: a soldier course under the beam, stretcher courses below, a wine stain
  kinds.push(mk('lintel_bricked', 'Oak lintel over blocked brickwork', 30, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 4, 3, 2, 1], WD, (x, y) => (x % 16 === 15 && y > 0 && y < 6 ? -2 : 0));
    for (let x = 0; x < W; x++) for (let y = 7; y < 12; y++) { const bx = x % 4; img.px(x, y, bx === 3 ? HL[1] : idx(HL, 4 + (y === 7 ? 1 : 0) + (hash(Math.floor(x / 4), 1, 3) < 0.25 ? -1 : 0) - (y === 11 ? 2 : 0))); }
    for (let y = 12; y < 30; y++) for (let x = 0; x < W; x++) { const c = Math.floor((y - 12) / 6), ly = (y - 12) % 6, bx = (x + c * 8) % 16; let t = 4 + (ly === 0 ? 1 : 0) + (hash(Math.floor((x + c * 8) / 16), c, 6) < 0.25 ? -1 : hash(Math.floor((x + c * 8) / 16), c, 6) > 0.8 ? 1 : 0); if (ly === 5 || bx === 15) t = 1; if (bx === 14) t += 1; img.px(x, y, idx(HL, t)); }
    T((x0, role, t) => { if (t % 3 === 0) for (let y = 12; y < 27; y++) for (let x = x0 + 5; x < x0 + 9; x++) { const c = img.get(x, y); if (c !== HL[1]) img.px(x, y, dn(c, 2)); } });
  }));
  // 15. the rim of a treading trough: a slab nosed over two courses of dressed stone, wine-dark below the tide line, the stain dripping off the lip
  kinds.push(mk('lagar_rim', 'Treading-trough rim, wine-stained', 30, ST[0], (img, n, W, T) => {
    slab(img, n, [6, 5, 5, 4, 3], ST, jt);
    for (let y = 5; y < 30; y++) for (let x = 0; x < W; x++) { const c = Math.floor((y - 5) / 8), ly = (y - 5) % 8, lx = (x + (c ? 8 : 0)) % 16; let t = 3 + (hash(Math.floor((x + (c ? 8 : 0)) / 16), c, 8) < 0.3 ? -1 : 0); if (ly === 7 || lx === 15) t = 1; else if (ly === 0) t += 1; if (y > 12) { img.px(x, y, ly === 7 || lx === 15 ? CP[0] : idx(EA, 2 + (y > 20 ? 0 : 1) + (ly === 0 ? 1 : 0))); continue; } img.px(x, y, idx(ST, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 12 + ((x >> 2) % 2), BN[1]); }
    T((x0, role, t) => { for (let y = 5; y < 13; y++) { img.px(x0 + 4 + (t % 3), y, EA[2]); img.px(x0 + 5 + (t % 3), y, EA[3]); } });
  }));
  // 16. a slab of dairy slate on cast-iron scroll brackets, a muslin cloth hanging in front with a scalloped hem
  kinds.push(mk('slate_larder', 'Slate shelf, brackets and muslin', 24, ST[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], ST, jt);
    T((x0, role, t) => { for (let y = 4; y < 21; y++) for (let x = x0 + 2; x < x0 + 14; x++) { const hem = 19 + ((x - x0) % 4 < 2 ? 1 : 0) + (x - x0) % 4 === 2 ? 0 : 0, fold = (x - x0) % 5; if (y > 19 + ((x - x0) % 4 < 2 ? 1 : 0)) continue; img.px(x, y, idx(BN, y > 17 ? 1 : 1 + (fold === 3 ? 0 : 1) - (fold === 0 ? 1 : 0)) ); }
      for (const bx of [x0, x0 + 14]) { for (let y = 4; y < 16; y++) { img.px(bx, y, IR[3]); img.px(bx + 1, y, IR[1]); } for (let k = 0; k < 4; k++) { img.px(bx + (bx === x0 ? 1 : 0) + k * (bx === x0 ? 1 : -1), 16 + (k < 3 ? 0 : 1), IR[3]); } img.px(bx, 4, IR[5]); }
      for (let x = x0 + 2; x < x0 + 14; x += 4) { rc(img, x, 20, 2, 2, BN[0]); } });
  }));
  return kinds;
}
