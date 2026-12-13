// The Keep's ledges, part C: the offices and the kennels. A pigeonhole desk, an exchequer table under its chequered cloth, a hound
// kennel, a bed, a great tun on its cradle, a loft landing with its ladder, a giant's thighbone laid between two piers.
import { Shape, render, mk, slab, box, cyl, fillR, gl, rc, jt, idx, hash, E, Z, HP } from './_plats_kit.mjs';
const HL = E.hall, WD = E.wood, IR = E.iron, CP = E.carpet, GD = E.gold, BN = Z.bone, GR = E.grass, WX = E.wax, SK = E.sky, LE = HP.leather;
const OAK = [5, 5, 4, 4, 3, 2];
const BONE = [Z.ragB[2], Z.ragB[3], WX[0], WX[1], WX[2]];   // old bone, yellowed: the dry wax and rag tones
const joint = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : y === 1 && x % 16 === 5 ? -2 : 0);

export function partC() {
  const kinds = [];
  // 17. a steward's bureau: a top, two tiers of pigeonholes with the rolled charters in them, the writing flap, two drawers, a plinth
  kinds.push(mk('pigeonhole_desk', 'Pigeonhole desk', 40, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, joint); fillR(img, 0, W, 6, [1], WD);
    for (let y = 7; y < 22; y++) for (let x = 0; x < W; x++) { const lx = x % 8, ly = (y - 7) % 8; const wall = lx === 0 || ly === 7 || ly === 0; img.px(x, y, wall ? idx(WD, ly === 0 ? 4 : lx === 0 ? 3 : 2) : WD[0]); }
    T((x0, role, t) => { for (let q = 0; q < 4; q++) { const px = x0 + (q % 2) * 8 + 2, py = 8 + Math.floor(q / 2) * 8; if (hash(t, q, 9) < 0.6) { rc(img, px, py + 3, 5, 3, (i, j) => (j === 0 ? WX[1] : j === 2 ? WX[0] : WX[1])); img.px(px + 4, py + 4, CP[2]); } } });
    for (let x = 0; x < W; x++) { img.px(x, 22, WD[1]); img.px(x, 23, WD[5]); img.px(x, 24, WD[4]); img.px(x, 25, WD[2]); }
    for (let y = 26; y < 36; y++) for (let x = 0; x < W; x++) { const lx = x % 16; img.px(x, y, idx(WD, lx === 0 || y === 26 || y === 35 ? 1 : lx === 15 ? 4 : lx === 14 ? 4 : 3)); }
    T((x0) => { rc(img, x0 + 6, 28, 4, 2, IR[3]); rc(img, x0 + 6, 28, 4, 1, IR[4]); rc(img, x0 + 7, 31, 2, 2, WD[1]); });
    for (let x = 0; x < W; x++) { img.px(x, 36, WD[4]); img.px(x, 37, WD[2]); img.px(x, 38, WD[1]); img.px(x, 39, WD[0]); }
  }));

  // 18. the exchequer: a counting table under its chequered cloth, tally-sticks notched on the rail, turned legs below the hem
  kinds.push(mk('exchequer_table', 'Exchequer table', 36, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 2], WD, joint);
    for (let y = 5; y < 19; y++) for (let x = 0; x < W; x++) { const sq = ((x >> 2) + ((y - 5) >> 2)) % 2; img.px(x, y, sq ? GR[2] : IR[1]); if (y === 5) img.px(x, y, sq ? GR[3] : IR[2]); if (x % 16 === 15) img.px(x, y, sq ? GR[1] : IR[0]); }
    for (let x = 0; x < W; x++) { img.px(x, 19, GD[1]); img.px(x, 20, x % 2 ? GD[0] : IR[0]); }
    for (let x = 0; x < W; x++) { img.px(x, 21, WD[4]); img.px(x, 22, WD[2]); img.px(x, 23, WD[1]); }
    const leg = (x0) => { const sh = new Shape(W, 36); sh.turn(x0, [[23, 1.7], [27, 1.7], [28, 2.3], [30, 2.3], [31, 1.7], [33, 1.7], [33.5, 3], [36, 3]], 1); render(img, sh, { 1: cyl(WD, 3, { hi: 0, lo: 0 }) }); };
    T((x0, role) => { if (role === 'w' || role === 's') leg(x0 + 4); if (role === 'e' || role === 's') leg(x0 + 12); if (role === 'c') leg(x0 + 8); });
  }));

  // 19. a hound kennel: a plank roof, planked walls, an arched door with a chain at its jamb, a gnawed bone on the sill and the bowl beside
  kinds.push(mk('hound_kennel', 'Hound kennel', 28, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 3, 2], WD, (x, y) => (x % 8 === 7 && y > 0 && y < 4 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 6, WD[1]); img.px(x, 7, WD[3]); }
    for (let y = 8; y < 28; y++) for (let x = 0; x < W; x++) { const lx = x % 5; img.px(x, y, idx(WD, lx === 0 ? 1 : lx === 4 ? 3 : 2) - 0); if (y > 26) img.px(x, y, WD[1]); }
    T((x0, role, t) => { if (t % 2) return;
      for (let y = 9; y < 28; y++) for (let x = x0 + 3; x < x0 + 13; x++) { const dx = x - (x0 + 8) + 0.5, top = 9 + Math.round(Math.max(0, 4 - Math.sqrt(Math.max(0, 25 - dx * dx))) * 1.4); if (y >= top && Math.abs(dx) < 5) img.px(x, y, y < top + 2 ? IR[0] : (x - x0) % 3 === 1 ? IR[4] : GD[y > 22 ? 2 : 1]); }
      rc(img, x0 + 2, 9, 1, 19, WD[4]); rc(img, x0 + 13, 9, 1, 19, WD[1]); rc(img, x0 + 2, 12, 2, 2, IR[4]);
      for (let k = 0; k < 4; k++) { img.px(x0 + 3, 14 + k * 3, IR[3]); img.px(x0 + 3, 15 + k * 3, IR[1]); }
      for (let q = 0; q < 6; q++) { img.px(x0 + 4 + q, 27 - (q % 2), GD[1]); img.px(x0 + 5 + q, 27, GD[0]); } });
  }));

  // 20. a bed's side rail: the quilt, the linen under it, the carved rail, a post at each end turned and capped; the posts stand on bun feet
  kinds.push(mk('bed_side', 'Bed, side rail', 30, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) { img.px(x, y, idx(CP, y === 0 ? 1 : y === 7 ? 0 : 1)); }
    T((x0) => { for (let q = 0; q < 2; q++) { const cx = x0 + 4 + q * 8; for (const [dx, dy] of [[0, 3], [-1, 4], [1, 4], [0, 5]]) img.px(cx + dx, dy, CP[0]); img.px(cx, 4, CP[2]); } });
    for (let x = 0; x < W; x++) { img.px(x, 8, WX[1]); img.px(x, 9, WX[0]); img.px(x, 10, HL[4]); }
    for (let y = 11; y < 22; y++) for (let x = 0; x < W; x++) { const lx = x % 8, ly = y - 11; const r = Math.hypot(lx - 3.5, ly - 5), ring = r > 2.6 && r < 3.7; img.px(x, y, idx(WD, y === 11 ? 4 : y === 21 ? 1 : ring ? (lx > 3 ? 4 : 1) : r < 2.6 ? 2 : 3)); }
    for (let x = 0; x < W; x++) { img.px(x, 22, WD[4]); img.px(x, 23, WD[2]); }
    T((x0, role) => { const post = (cx) => { const sh = new Shape(W, 30); sh.turn(cx, [[8, 2.2], [14, 2.2], [15, 3.2], [18, 3.2], [19, 2.2], [24, 2.2], [25, 3.2], [28, 3.2], [29, 2.4], [30, 2.4]], 1); render(img, sh, { 1: cyl(WD, 3, { hi: 0, lo: 0 }) }); };
      if (role === 'w' || role === 's') post(x0 + 3); if (role === 'e' || role === 's') post(x0 + 12); if (role === 'c') post(x0 + 8); });
  }));

  // 21. a great tun lying on its cradle: oak staves hooped in iron at every tile, the bung at the middle, wedges chocking it at the ends
  kinds.push(mk('tun_cradle', 'Great tun on a cradle', 30, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 24; y++) for (let x = 0; x < W; x++) { const v = y / 23, stave = x % 5 === 0; let t = v < 0.08 ? 5 : v < 0.25 ? 4 : v < 0.5 ? 3 : v < 0.75 ? 2 : 1; if (stave && y > 0) t -= 1; img.px(x, y, idx(WD, t)); }
    for (let x = 0; x < W; x++) { const lx = x % 16; if (lx === 3 || lx === 12) for (let y = 0; y < 24; y++) img.px(x, y, y === 0 ? IR[4] : idx(IR, 3 - (y > 15 ? 1 : 0) + (lx === 12 ? 0 : -1) + (y > 20 ? -1 : 0))); }
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 6, 6, 4, 4, WD[0]); rc(img, x0 + 7, 7, 2, 2, WD[4]); img.px(x0 + 8, 7, WD[5]); } });
    T((x0, role) => { if (role !== 'm') { for (let y = 24; y < 30; y++) for (let x = x0 + 2; x < x0 + 14; x++) { const inset = 24 + Math.round(((x - x0 - 2) < 6 ? (6 - (x - x0 - 2)) * 0.6 : ((x - x0 - 2) - 5) * 0.6)); if (y >= Math.min(24, inset - 1)) img.px(x, y, idx(WD, y === 24 ? 1 : y === 29 ? 1 : x > x0 + 9 ? 4 : 3)); } } });
  }));

  // 22. a loft landing: planks on joist ends, a post at each end braced to the beam, a ladder against the front
  kinds.push(mk('loft_landing', 'Loft landing with ladder', 44, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 3, 2], WD, (x, y) => (x % 8 === 7 && y > 0 && y < 4 ? -2 : 0));
    for (let x = 0; x < W; x++) { const lx = x % 16; for (let y = 6; y < 12; y++) img.px(x, y, idx(WD, lx > 5 && lx < 10 ? 1 : y === 6 ? 4 : y === 11 ? 1 : 3 - (lx === 0 ? 1 : 0))); }
    T((x0, role, t) => { if (role === 'm' || role === 'c') return; const lx = role === 'e' ? 11 : 1;
      for (let y = 12; y < 44; y++) { rc(img, x0 + lx, y, 3, 1, (i) => idx(WD, i === 0 ? 2 : i === 2 ? 4 : 3)); } rc(img, x0 + lx - 1, 41, 5, 3, WD[2]);
      // a brace to the beam
      for (let i = 0; i < 6; i++) { img.px(x0 + (role === 'e' ? lx - 1 - i : lx + 3 + i), 12 + i, WD[4]); img.px(x0 + (role === 'e' ? lx - 1 - i : lx + 3 + i), 13 + i, WD[2]); } });
    T((x0, role) => { if (role !== 'w' && role !== 's') return; const lx = role === 's' ? 5 : 6; for (const dx of [0, 6]) for (let y = 12; y < 44; y++) { img.px(x0 + lx + dx, y, WD[4]); img.px(x0 + lx + dx + 1, y, WD[2]); }
      for (let y = 15; y < 43; y += 5) rc(img, x0 + lx, y, 8, 2, (i, j) => (j === 0 ? WD[5] : WD[2])); });
  }));

  // 23. the thighbone of the barrow giant, laid between two piers of stacked stone: a yellowed shaft, a great double knob at each end
  kinds.push(mk('giant_femur', "Giant's thighbone", 26, Z.ragB[0], (img, n, W, T) => {
    const SH = [3, 2, 2, 2, 1, 1, 1], B = Z.bone;
    for (let y = 0; y < 9; y++) for (let x = 0; x < W; x++) img.px(x, y, y < 7 ? idx(B, SH[y]) : y === 7 ? Z.rust[2] : Z.rust[1]);   // an off-white shaft, a brown underside
    for (let x = 0; x < W; x++) for (let y = 1; y < 6; y++) if (hash(x >> 3, y, 31) < 0.12) img.px(x, y, idx(B, SH[y] - 1));
    for (const [x, y] of [[10, 2], [11, 3], [12, 3], [12, 4], [13, 5]]) if (x < W - 8) img.px(x, y, B[1]);
    T((x0, role) => { const lobes = (cx, dir) => { const a = new Shape(W, 26), b = new Shape(W, 26); a.ell(cx, 5.5, 4.8, 5.6, 1); b.ell(cx + dir * 2, 12.5, 4.6, 4.6, 1);
        render(img, b, { 1: { R: B, b: 2, mode: 'ball' } }); render(img, a, { 1: { R: B, b: 2, mode: 'ball' } });
        for (let x = 0; x < W; x++) for (let y = 0; y < 22; y++) if (a.get(x, y) && !a.get(x, y + 1) && b.get(x, y + 1)) { img.px(x, y, B[0]); img.px(x, y + 1, B[1]); }   // the shadow between the two knuckles
        for (let x = 0; x < W; x++) for (let y = 0; y < 26; y++) if (b.get(x, y) && !a.get(x, y) && !b.get(x, y + 1)) img.px(x, y, Z.rust[2]); };
      if (role === 'w') lobes(x0 + 6, 1); else if (role === 'e') lobes(x0 + 9, -1); else if (role === 's') { lobes(x0 + 4, 1); lobes(x0 + 12, -1); }
      const pier = (xa, xb) => { for (let y = 15; y < 26; y++) for (let x = xa; x < xb; x++) { const c = (y - 15) >> 2; img.px(x, y, idx(HL, (y - 15) % 4 === 3 ? 1 : x === xa ? 3 : x === xb - 1 ? 5 : (y - 15) % 4 === 0 ? 5 : 4 - (c % 2 && (x - xa) % 6 === 0 ? 2 : 0))); } };
      if (role === 'w' || role === 'e' || role === 's') pier(x0 + 2, x0 + 14); if (role === 'c') pier(x0 + 5, x0 + 11); });
    for (let x = 0; x < W; x++) img.px(x, 0, B[3]);
  }));
  return kinds;
}
