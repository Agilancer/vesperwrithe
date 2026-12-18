// The Gallery of Mirrors, LARGE builder: EXTRAS part c, the columns and piers (roster in _extras_a.mjs). All stand on the floor.
import { ex, crackLine, blob, archMask, inset, mould, PROF, tarnish, glass, fox, lacquer, turned, box, rc, hl, vl, stamp, step, idx, H, vnoise,
  SV, LQ, GL, BL, ST, BK, I, DP, MO, Z, E } from './_extras_kit.mjs';

const ROSE = (img, cx, cy) => stamp(img, ['.aba.', 'acdeb', 'bdfdb', 'acdcb', '.aba.'], { a: SV[2], b: SV[4], c: SV[3], d: SV[5], e: SV[7], f: SV[6] }, cx - 2, cy - 2);

// ---------------------------------------------------------------- a pilaster faced with mirror
const mirrorPilaster = (img) => {
  const W = 30, yb = 121;
  box(img, 0, 0, W, 5, LQ, 3); hl(img, 0, 4, W, SV[3]); hl(img, 1, 0, W - 2, SV[5]);                                   // the abacus, its silver lip
  box(img, 2, 5, W - 4, 8, LQ, 2, { hi: 0 }); hl(img, 2, 5, W - 4, SV[2]); hl(img, 2, 12, W - 4, SV[4]); ROSE(img, 15, 8);   // the frieze, a patera
  img.px(8, 8, SV[3]); img.px(9, 8, SV[2]); img.px(21, 8, SV[3]); img.px(22, 8, SV[4]);
  box(img, 2, 13, W - 4, 91, LQ, 2, { hi: 0, lo: 0 });                                                                   // the shaft's lacquer field
  for (let Y = 13; Y < 104; Y++) { img.px(2, Y, LQ[1]); img.px(W - 3, Y, vnoise(0, Y / 9, 4) > 0.4 ? LQ[5] : LQ[4]); }
  // the upper glass, arched, the room's window in it; the lower glass square and gone dim, foxed up from its foot where the damp rose
  const up = [5, 16, 20, 44], lo = [5, 66, 20, 34];
  mould(img, archMask(...up, 6, 'round'), up, PROF.bead, SV, 3, { wear: tarnish(31, { lim: 0.6 }) });
  glass(img, inset(...up, 6, 4, 'round'), up, { win: [0.35, 0.16, 0.42, 0.5], pil: [], floor: 0.84, cornice: false, glints: [[0.62, 0.5, 4]], fox: 0.4, seed: 32 });
  mould(img, archMask(...lo, 0), lo, PROF.bead, SV, 3, { wear: tarnish(33, { lim: 0.58, rub: [[7, 98, 3]] }) });
  glass(img, inset(...lo, 0, 4), lo, { win: null, pil: [0.6], floor: 0.7, cornice: false, glints: [], fox: 1, dim: 1, seed: 34 });
  fox(img, inset(...lo, 0, 4), 9, 86, 12, 10, { n: 2.2, seed: 35 });
  ROSE(img, 15, 63);
  box(img, 1, 104, W - 2, 4, SV, 3);                                                                                   // the base's silver torus
  box(img, 0, 108, W, yb - 107, LQ, 2); hl(img, 0, 108, W, SV[4]);                                                     // the plinth
  for (const [x, w] of [[5, 4], [11, 2], [19, 5]]) for (let i = 0; i < w; i++) img.px(x + i, yb - 2 - (i % 2), LQ[5]);  // boot scuffs
};

// ---------------------------------------------------------------- a column of black lacquer ringed in silver
const lacquerColumn = (img) => {
  const cx = 12, yb = 116;
  box(img, 1, 0, 22, 5, LQ, 3); hl(img, 1, 4, 22, SV[3]); img.px(22, 0, SV[6]);                                       // abacus
  turned(img, cx, [[5, 10.5], [7, 9.5], [9, 8], [10, 7]], SV, 3);                                                     // the echinus in silver
  turned(img, cx, [[10, 7], [12, 7]], LQ, 3);                                                                          // the necking
  turned(img, cx, [[13, 8], [14, 8]], SV, 4);                                                                          // the astragal
  turned(img, cx, [[15, 6.5], [60, 7.1], [98, 7.5]], LQ, 3);                                                          // the shaft, its entasis
  // the lacquer's sheen: a broken streak a little right of the shaft's axis, where the moon catches the curve
  for (let Y = 16; Y < 98; Y++) if (vnoise(0, Y / 6, 12) > 0.42) img.px(cx + 3, Y, LQ[6]);
  // the silver rings, set where the turner set them; the middle one lost, its bole left round the shaft with a scrap of leaf on it
  for (const [y, h, lost] of [[26, 2, 0], [47, 3, 1], [84, 2, 0]]) { turned(img, cx, [[y, 8.2], [y + h - 1, 8.2]], lost ? LQ : SV, lost ? 1 : 4); if (lost) { img.px(cx + 4, y, SV[5]); img.px(cx + 5, y, SV[4]); img.px(cx + 5, y + 1, SV[3]); } }
  for (const [X, Y] of [[cx - 2, 62], [cx - 2, 63], [cx - 1, 64], [cx - 1, 65], [cx - 1, 66], [cx - 2, 67], [cx - 2, 68]]) img.px(X, Y, LQ[0]);                 // the lacquer split on the grain
  turned(img, cx, [[99, 7.5], [100, 7], [101, 8]], LQ, 2);                                                            // the scotia
  turned(img, cx, [[102, 9], [103, 10], [105, 10], [106, 9.5]], SV, 3);                                                // the torus
  box(img, 1, 107, 22, yb - 106, LQ, 3); img.px(22, 107, 0); img.px(21, 107, 0); img.px(22, 108, 0); img.px(21, 108, LQ[1]); img.px(20, 107, LQ[1]);   // the plinth, its corner chipped
};

// ---------------------------------------------------------------- an octagonal column cased in mirror facets
const facetColumn = (img) => {
  const yb = 123, y0 = 18, y1 = 107;
  box(img, 0, 0, 24, 6, LQ, 3); hl(img, 0, 5, 24, SV[3]); hl(img, 1, 0, 22, SV[5]);                                   // abacus
  turned(img, 12, [[6, 11], [10, 10], [13, 9], [15, 9]], LQ, 3); turned(img, 12, [[16, 10], [17, 10]], SV, 4);         // bell, astragal
  // faces: left (away from the light), front, right; each glazed in plates of its own lengths; each plate shows a different scrap of room
  const faces = [{ x: 4, w: 4, b: 2, J: [y0, 41, 66, 88, y1] }, { x: 9, w: 7, b: 3, J: [y0, 34, 58, 83, y1] }, { x: 17, w: 4, b: 4, J: [y0, 47, 72, 95, y1] }];
  faces.forEach((f, fi) => { for (let p = 0; p + 1 < f.J.length; p++) { const ya = f.J[p], yz = f.J[p + 1], lost = fi === 1 && p === 2;
    for (let Y = ya; Y < yz; Y++) for (let i = 0; i < f.w; i++) { const X = f.x + i; let c;
      if (lost) { c = idx(LQ, 1 + (i === f.w - 1 ? 1 : 0)); if (Y < ya + 6 - i && i < 3) c = idx(GL, f.b + (Y === ya ? 2 : 0)); }            // the plate gone but a shard in its corner
      else { let t = f.b + (Y === ya ? -1 : 0); const v = (Y - ya) / (yz - ya);
        if (fi === 1 && p === 1 && i >= 1 && i <= 5 && v > 0.2 && v < 0.62) t = i === 3 || Math.abs(v - 0.42) < 0.03 ? 2 : i === 5 ? 4 : 6;                      // a window's panes and bar
        if (fi === 1 && p === 0 && v > 0.7) t = 2;                                                                       // the far floor's band
        if (fi === 2 && (p === 0 || p === 2) && Math.abs(i - (v * 9 - 2)) < 0.7) t = 6;                                 // the moon on it
        if (fi === 0 && p === 1 && v > 0.4 && v < 0.55) t = 1;                                                          // a pilaster's shadow
        c = idx(GL, t); }
      img.px(X, Y, c); }
    if (lost) for (const [mx, my] of [[10, 67], [13, 73], [11, 79]]) { img.px(mx, my, BK[3]); img.px(mx + 1, my, BK[3]); img.px(mx, my + 1, BK[2]); img.px(mx + 1, my + 1, BK[2]); }
    if (p > 0) for (let i = 0; i < f.w; i++) img.px(f.x + i, ya, SV[fi === 0 ? 2 : 3]); } });
  fox(img, (X, Y) => X >= 4 && X < 8 && Y > 92, 4, 92, 4, 15, { n: 2, seed: 41 });
  for (let Y = y0; Y < y1; Y++) { img.px(3, Y, SV[2]); img.px(8, Y, SV[4]); img.px(16, Y, SV[6]); img.px(21, Y, SV[4]); }   // the silver arrises
  turned(img, 12, [[107, 10], [108, 10.5], [110, 11], [112, 10.5], [113, 10]], ST, 3);                                // the stone base
  box(img, 0, 114, 24, yb - 113, ST, 3); hl(img, 2, yb - 1, 5, ST[1]);
};

// ---------------------------------------------------------------- the pier of the broken bridge, its arch springing from it
const bridgePier = (img) => {
  const yb = 111, pl = 4, pr = 33, ax = 54, ay = 40, r0 = 20, r1 = 29;
  const stoneAt = (X, Y, t, s) => img.px(X, Y, idx(ST, t + (vnoise(X / 4, Y / 4, s) > 0.78 ? -1 : 0)));
  const L = (Y) => Y < 88 ? pl : pl - Math.round((Y - 88) / 5), R = (Y) => Y < 88 ? pr : pr + Math.round((Y - 88) / 5);   // the battered foot
  // the spandrel: coursed rubble filling over the pier and the arch's back up to the deck's string course, the whole span broken off in a
  // ragged line past the springing
  const brk = (Y) => 44 + Math.round(H(Y >> 1, 0, 59) * 3) - (Y < 14 ? 3 : 0);
  for (let X = pl; X < 52; X++) for (let Y = 12; Y < 40; Y++) { if (X > brk(Y) || Math.hypot(X + 0.5 - ax, Y + 0.5 - ay) < r1 + 0.5) continue;
    const row = Math.floor((Y - 12) / 6), off = Math.floor(H(row, 0, 52) * 7), jx = (X + off) % 8, jy = (Y - 12) % 6;
    if (jy === 5 || jx === 0) img.px(X, Y, ST[1]); else stoneAt(X, Y, jy === 0 ? 3 : 2, 53); if (X === brk(Y)) img.px(X, Y, ST[2]); }
  for (let X = pl - 1; X <= 41 + (H(X, 1, 60) > 0.5 ? 1 : 0); X++) { img.px(X, 9, ST[5]); img.px(X, 10, ST[4]); img.px(X, 11, ST[1]); }   // the deck's string course
  for (let X = pl; X < 30; X++) if (H(X >> 2, 0, 61) > 0.35) { const h = 2 + Math.floor(H(X >> 2, 1, 61) * 4); for (let j = 1; j <= h; j++) img.px(X, 9 - j, j === h ? ST[4] : ST[3]); }   // the parapet's stumps
  // the arch ring: voussoirs of their own widths cut radially from the springing on the impost, curving up and out over the void; the
  // last ones broken off ragged
  const v = [[180, 168], [168, 155], [155, 143], [143, 131], [131, 120], [120, 109], [109, 97]];
  for (let Y = 0; Y < 41; Y++) for (let X = 20; X < 64; X++) { const d = Math.hypot(X + 0.5 - ax, Y + 0.5 - ay); if (d < r0 || d >= r1) continue;
    const th = Math.atan2(ay - (Y + 0.5), X + 0.5 - ax) * 180 / Math.PI; const k = v.findIndex(([a, b]) => th <= a && th > b); if (k < 0) continue;
    if (X > brk(Y) + 2 + (r1 - d) * 0.3) continue;                                                                    // the break
    const [a, b] = v[k], edge = th > a - 1.3 || th < b + 1.3; let t = d > r1 - 1.5 ? 4 : d < r0 + 1.2 ? 1 : 3; if (edge) t = 1; if (d < r0 + 1.2 && th < 150) t = 2;
    stoneAt(X, Y, t, 54); }
  // the impost: a moulded course projecting both sides, its top lit
  for (let X = pl - 2; X <= pr + 2; X++) { img.px(X, 40, ST[5]); img.px(X, 41, ST[4]); img.px(X, 42, ST[3]); img.px(X, 43, ST[3]); img.px(X, 44, ST[1]); img.px(X, 45, ST[2]); }
  img.px(pr + 2, 41, ST[5]); img.px(pr + 2, 42, ST[4]);
  // the pier in ashlar courses of their own heights, joints staggered, the foot battered out and dark with damp
  let Y = 46; [10, 12, 9, 11, 13, 11].forEach((h, c) => { const c0 = pl + 3 + Math.floor(H(c, 1, 55) * 7) + (c % 2 ? 9 : 0), c1 = c0 + 9 + Math.floor(H(c, 2, 55) * 6);
    for (let j = 0; j < h; j++) { const YY = Y + j, l = L(YY), r = R(YY); for (let X = l; X <= r; X++) { if (j === h - 1 || X === c0 || X === c1) { img.px(X, YY, ST[1]); continue; }
      let t = j === 0 ? 4 : 3; if (X === r) t += 1; if (X === l) t -= 1; if (YY > 92) t -= vnoise(X / 5, YY / 3, 56) > 0.45 ? 1 : 0; if (YY > 104) t -= 1; stoneAt(X, YY, t, 57); } }
    Y += h; });
  for (const [X, YY] of [[pr, 46], [pr - 1, 46], [pr, 47], [pl, 70], [pl, 71]]) img.px(X, YY, 0);                     // chipped arrises
  // lichen on the lit tops, where the rain sits
  for (const [x, y, w] of [[6, 40, 4], [22, 40, 3], [12, 9, 4], [33, 9, 3]]) for (let i = 0; i < w; i++) { if (!img.a(x + i, y)) continue; img.px(x + i, y, E.verdigris[i === w - 1 ? 1 : 0]); }
  // a fallen voussoir, wide end out, and stones off the broken arch at the foot
  for (let YY = 103; YY <= yb; YY++) for (let X = 42; X < 62; X++) { const l = 44 - (YY - 103) * 0.3, r = 52 + (YY - 103) * 0.9; if (X >= l && X <= r && !(YY === 103 && X > 50)) img.px(X, YY, idx(ST, YY === 103 ? 4 : X > r - 1 ? 3 : YY === yb ? 1 : 2)); }
  for (const [x, y, w, h] of [[39, 108, 3, 4], [56, 107, 5, 5], [61, 110, 2, 2]]) box(img, x, y, w, h, ST, 2);
};

// ---------------------------------------------------------------- a pedestal whose bust was broken off it
const pedestal = (img) => {
  const yb = 77;
  // the broken socle of the bust, marble, its top jagged, the iron dowel that held the bust standing out of it bent
  for (let X = 10; X < 21; X++) { const t = 3 + Math.round((X - 10) * 0.45 + H(X, 0, 61) * 1.6); for (let Y = t; Y < 12; Y++) img.px(X, Y, idx(E.marble, Y === t ? 4 : X === 20 ? 3 : X === 10 ? 1 : 2)); }
  for (let Y = 0; Y < 5; Y++) { img.px(15, Y, I[2]); img.px(16, Y, I[3]); } img.px(16, 5, Z.rust[1]); img.px(16, 6, Z.rust[2]);
  box(img, 1, 12, 28, 4, LQ, 3); hl(img, 2, 12, 26, LQ[6]);                                                           // the cap
  box(img, 2, 16, 26, 3, SV, 3); box(img, 4, 19, 22, 2, LQ, 2, { hi: 0 });                                             // a silver ovolo, a fillet
  box(img, 4, 21, 22, 41, LQ, 2, { hi: 0 });                                                                           // the die
  const p = [7, 25, 16, 33]; mould(img, archMask(...p, 0), p, PROF.bead, SV, 3, { wear: tarnish(62) });
  glass(img, inset(...p, 0, 4), p, { win: [0.5, 0.15, 0.35, 0.45], floor: 0.8, cornice: false, glints: [[0.3, 0.55, 3]], fox: 0.6, seed: 63 });
  box(img, 2, 62, 26, 4, SV, 3); box(img, 1, 66, 28, yb - 65, LQ, 3); hl(img, 1, 66, 28, SV[4]);                        // base torus, plinth
  for (const [x, y] of [[5, 74], [6, 74]]) img.px(x, y, LQ[5]);
};

export const ITEMS = [
  ex('ex_mirror_pilaster', 'A pilaster faced with mirror: a black lacquer shaft holding an arched glass with the room\u2019s window in it and, under a silver patera, a square glass gone dim and foxed up from its foot, a silver patera in the frieze, boot scuffs on the plinth', 'floor', 30, 122, mirrorPilaster),
  ex('ex_lacquer_column', 'A column of black lacquer: a silver echinus and astragal, a lacquer shaft with its sheen broken down its curve, silver rings at the turner\u2019s heights (the middle one lost to its bole but for a scrap of leaf), a split on the grain, a silver torus, the plinth\u2019s corner chipped', 'floor', 24, 117, lacquerColumn),
  ex('ex_facet_column', 'An octagonal column cased in mirror facets between silver arrises, each face glazed in plates of its own lengths and each plate showing a different scrap of the room; one plate gone to its lacquer core and mastic but for a shard, the shaded face foxed at its foot', 'floor', 24, 124, facetColumn),
  ex('ex_bridge_pier', 'A pier of the broken bridge: ashlar courses of their own heights on a battered foot dark with damp, a moulded impost, and the arch springing from it voussoir by voussoir, curving up and out over the void until it breaks off ragged; a rubble spandrel with a ragged top, lichen where the rain sits, a fallen voussoir at its foot', 'floor', 64, 112, bridgePier),
  ex('ex_empty_pedestal', 'A black lacquer pedestal whose bust was broken off it: the marble socle\u2019s jagged stump and the bent iron dowel that held the bust, a silver ovolo, a mirror in the die, a silver torus, the plinth', 'floor', 30, 78, pedestal),
];
