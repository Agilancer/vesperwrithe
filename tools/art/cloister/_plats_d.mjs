// The Cloister's ledges, round two: redesigns (REPLACE, by key; REMOVE drops keys) and ten new kinds (EXTRA).
import { mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, MB, BZ, VG, GR, LF, WD, BK, HL, ST, TOPM, rnd, ashlar, bellG } from './_plats_kit.mjs';
const SC = HP.scarf, IR = E.iron;
const eyes = (img, W, y = 1) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, BZ[3]); img.px(x + 1, y, BZ[4]); img.px(x + 2, y, BZ[4]); img.px(x + 1, y + 1, BZ[0]); img.px(x + 2, y + 1, BZ[0]); img.px(x, y + 2, BZ[1]); img.px(x + 3, y + 2, BZ[2]); } };
export const REMOVE = ['wind_chimes', 'bronze_lattice_deck', 'attic_base', 'bead_architrave', 'dogtooth_band', 'rose_lattice', 'wisteria_trunk', 'pantile_eaves', 'votive_niches', 'inscription_lintel'];

export function replaced() {
  const kinds = [];
  // a trunk of wisteria with its roots gripping the wall: bark ridges, drooping leaves and a short dull-lilac fringe, none lower than 6 px
  kinds.push(mk('wisteria_trunk', 'Wisteria trunk, leaves and a short fringe', 22, E.bark[0], (img, n, W, T) => {
    const tw = (x) => Math.round(1.6 * Math.sin(x * 0.28 + 1));
    for (let x = 0; x < W; x++) for (let y = 0; y < 11; y++) { const yy = y - tw(x); let t = y === 0 ? 4 : yy < 3 ? 4 : yy < 6 ? 3 : yy < 8 ? 2 : 1; if (y > 1 && (x + y * 3) % 11 === 0) t -= 1; if (y > 1 && y % 4 === 0 && x % 9 < 3) t -= 1; if (yy >= 0 || y === 0) img.px(x, y, idx(E.wood, t)); }
    for (let x = 0; x < W; x++) { const b = 10 + tw(x); for (let y = 8; y <= b; y++) if (!img.a(x, y)) img.px(x, y, E.wood[1]); img.px(x, b, E.wood[0]); }
    // roots gripping the wall: a splayed foot every tile
    T((x0) => { for (let k = 0; k < 7; k++) { const x = x0 + 4 + k, y0 = 11; for (let j = 0; j < 4 + (k % 3); j++) img.px(x + (k < 3 ? -(j >> 1) : j >> 1), y0 + j, idx(E.wood, 2 - (j > 2 ? 1 : 0))); } });
    for (let k = 0; k < W / 5; k++) { const x = k * 5 + 1 + (k % 2), y = 10 + (k % 3), len = 3 + (k % 3); for (let j = 0; j < len; j++) { img.px(x, y + j, GR[2 + (j === 0 ? 1 : 0)]); img.px(x + 1, y + j, GR[2]); } img.px(x + 2, y + len - 1, GR[2]); }
    for (let k = 0; k < W / 9; k++) { const x = k * 9 + 5; for (let j = 0; j < 5; j++) { img.px(x, 12 + j + (k % 2), SC[1 + (j > 2 ? 0 : 1)]); img.px(x + 1, 12 + j, SC[1]); } }
  }));
  // a bronze rail cast with bell-flowers: a handrail, a run of stem-and-leaf scrolling, a campanula bell in each bay, bronze posts
  kinds.push(mk('bell_flower_rail', 'Bronze rail cast with bell-flowers', 26, BZ[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], BZ, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 4, BZ[3]); img.px(x, 5, BZ[1]); } for (let x = 0; x < W; x++) { img.px(x, 23, BZ[2]); img.px(x, 24, BZ[3]); img.px(x, 25, BZ[1]); }
    for (let x = 0; x < W; x += 16) for (let y = 6; y < 23; y++) { img.px(x, y, BZ[2]); img.px(x + 1, y, BZ[4]); img.px(x + 2, y, BZ[3]); img.px(x + 3, y, BZ[1]); }
    T((x0) => { for (let y = 6; y < 22; y++) img.px(x0 + 8, y, VG[y % 6 < 3 ? 1 : 0]);
      for (const [dx, dy, d] of [[-1, 12, -1], [1, 15, 1]]) for (let k = 0; k < 4; k++) { img.px(x0 + 8 + d * (1 + k), dy - (k >> 1), VG[2 - (k > 2 ? 1 : 0)]); img.px(x0 + 8 + d * (1 + k), dy - (k >> 1) + 1, VG[1]); }
      gl(img, x0 + 5, 7, ['..ab..', '.abbc.', '.abbc.', 'aabbcc', 'dddddd', '..ee..'].join('|'), { a: BZ[5], b: BZ[4], c: BZ[3], d: BZ[2], e: BZ[1] });
      gl(img, x0 + 6, 17, ['.ab.', 'abbc', 'abbc', 'dddd'].join('|'), { a: BZ[5], b: BZ[4], c: BZ[3], d: BZ[2] }); });
  }));
  // a chained bronze gangway: a deep cast fascia, embossed lily roundels, a studded rim
  kinds.push(mk('bronze_lily_plate', 'Cast bronze plate, lily roundels', 20, BZ[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], BZ, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 4; y < 17; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(BZ, y === 4 ? 4 : y > 14 ? 1 : 2));
    T((x0) => { for (let y = 5; y < 16; y++) for (let x = 2; x < 14; x++) { const d = Math.hypot(x + 0.5 - 8, y + 0.5 - 10.5); if (d < 5.2) img.px(x0 + x, y, d > 4.2 ? BZ[x < 8 ? 1 : 4] : BZ[1]); }
      gl(img, x0 + 5, 6, ['..a..', '.aba.', 'abbba', '.bcb.', '..c..', '..d..', '.ddd.'].join('|'), { a: VG[2], b: VG[1], c: BZ[3], d: VG[0] }); });
    for (let x = 1; x < W; x += 4) { img.px(x, 17, BZ[4]); img.px(x + 1, 17, BZ[2]); }
    fillR(img, 0, W, 18, [2, 0], BZ); for (let k = 0; k < W / 7; k++) { const x = Math.floor(hash(k, 4, 9) * (W - 3)); img.px(x, 5, VG[2]); img.px(x + 1, 5, VG[1]); img.px(x, 6, VG[1]); }
    eyes(img, W, 4);
  }, { chain: true }));
  // pantiles in section: barrel tiles as rows of arcs, each row lapped over the one below, dull terracotta, greened in the troughs
  kinds.push(mk('pantile_eaves', 'Barrel pantiles in section, lapped', 24, HP.rust[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    const R = HP.rust;
    for (const [y0, off] of [[18, 4], [12, 0], [6, 4]]) for (let x = 0; x < W; x++) {
      const lx = (x + off) % 8, a = Math.round(3.4 * Math.sin(((lx + 0.5) / 8) * Math.PI)), top = y0 + 3 - a;
      for (let y = top; y < top + 6 && y < 24; y++) { const k = y - top; img.px(x, y, k === 0 ? R[2] : k === 1 ? (lx > 4 ? R[2] : R[1]) : k === 2 ? R[1] : R[0]); }
      if (lx === 0 || lx === 7) for (let y = top; y < top + 6 && y < 24; y++) img.px(x, y, R[0]);
      if (hash(x >> 3, y0, 6) < 0.35 && lx < 2) { img.px(x, top + 3, GR[2]); img.px(x, top + 4, GR[1]); }
    }
    for (let x = 0; x < W; x++) img.px(x, 23, R[0]);
  }));
  // a clean pierced screen: quatrefoil openings in a plain marble band, a plain tread
  kinds.push(mk('quatrefoil_screen', 'Pierced quatrefoil screen', 26, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    for (let y = 8; y < 24; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, (x % 8 === 0) ? 3 : (x % 8 === 7) ? 6 : 5));
    for (let k = 0; k < W / 8; k++) { const cx = k * 8 + 4; for (let y = 9; y < 23; y++) for (let x = cx - 3; x < cx + 3; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - 15.5; if (Math.hypot(dx - 1.6, dy) < 1.9 || Math.hypot(dx + 1.6, dy) < 1.9 || Math.hypot(dx, dy - 1.6) < 1.9 || Math.hypot(dx, dy + 1.6) < 1.9) img.px(x, y, dx < 0 && dy > 0 ? E.sky[3] : E.sky[2]); } }
    for (let y = 9; y < 23; y++) for (let x = 0; x < W; x++) { if ((img.get(x, y) === E.sky[2] || img.get(x, y) === E.sky[3]) && img.get(x, y + 1) !== E.sky[2] && img.get(x, y + 1) !== E.sky[3]) img.px(x, y + 1, MB[7]); }
    fillR(img, 0, W, 24, [6, 3], MB);
  }));
  // niches each with a bronze oil lamp on a bracket: bowl, spout, handle, a hard small flame at the spout
  kinds.push(mk('votive_niches', 'Niches with bronze oil lamps', 28, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    for (let y = 8; y < 27; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, (x % 16 === 0) ? 3 : (x % 16 === 15) ? 6 : 4));
    T((x0) => { for (let y = 10; y < 25; y++) for (let x = 3; x < 13; x++) { const top = 10 + Math.abs(x - 7.5) * 0.9; if (y >= top) img.px(x0 + x, y, MB[x < 5 ? 1 : 2]); }
      for (let x = 3; x < 13; x++) img.px(x0 + x, 24, MB[6]);
      gl(img, x0 + 4, 18, ['.....e..', '.aabbc..', 'abbbbcdd', '.dccdd..', '..dd....'].join('|'), { a: BZ[5], b: BZ[4], c: BZ[3], d: BZ[2], e: E.flame[1] });
      img.px(x0 + 10, 17, E.flame[2]); img.px(x0 + 10, 16, E.flame[2]); for (let y = 12; y < 18; y++) img.px(x0 + 6, y, BZ[1]);
      rc(img, x0 + 5, 20, 5, 2, BZ[2]); rc(img, x0 + 6, 22, 3, 2, BZ[1]); });
    fillR(img, 0, W, 27, [5, 3], MB);
  }));
  // a lintel with an inscription in capitals
  kinds.push(mk('inscription_lintel', 'Lintel inscribed MEMENTO VIVERE', 18, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 5, 4], MB);
    for (let y = 9; y < 16; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, y === 9 ? 2 : 4));
    const G = { M: ['x...x', 'xx.xx', 'x.x.x', 'x...x', 'x...x'], E: ['xxx', 'x..', 'xx.', 'x..', 'xxx'], N: ['x..x', 'xx.x', 'x.xx', 'x..x', 'x..x'], T: ['xxx', '.x.', '.x.', '.x.', '.x.'], O: ['.xx.', 'x..x', 'x..x', 'x..x', '.xx.'], V: ['x.x', 'x.x', 'x.x', 'x.x', '.x.'], I: ['x', 'x', 'x', 'x', 'x'], R: ['xx.', 'x.x', 'xx.', 'x.x', 'x.x'], ' ': ['..', '..', '..', '..', '..'] };
    const text = 'MEMENTO VIVERE  '; let x = 2, k = 0; const done = [];
    while (x < W - 4) { const g = G[text[k % text.length]], w = g[0].length; if (x + w >= W - 1) break; g.forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] === 'x') { img.px(x + i, 10 + j, MB[1]); done.push([x + i, 10 + j]); } }); x += w + 1; k++; }
    for (const [a, b] of done) if (img.get(a + 1, b) !== MB[1]) img.px(a + 1, b, MB[6]);
    fillR(img, 0, W, 16, [6, 3], MB);
  }));
  // three mouldings with a real profile each
  kinds.push(mk('ogee_cornice', 'Ogee cornice with leaf-and-tongue', 18, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt);
    const prof = [3, 5, 6, 7, 7, 6, 5, 4, 3, 2, 2, 3, 4, 5, 6, 3, 1, 2]; prof.slice(6).forEach((t, j) => { for (let x = 0; x < W; x++) img.px(x, 6 + j, idx(MB, t)); });
    for (let x = 0; x < W; x++) { const lx = x % 8; if (lx < 5) { img.px(x, 10, MB[lx === 0 ? 3 : lx < 3 ? 7 : 5]); img.px(x, 11, MB[lx === 0 ? 2 : lx < 3 ? 6 : 4]); } }
  }));
  kinds.push(mk('stepped_cyma', 'Stepped cyma recta', 20, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt);
    for (const [y, t] of [[6, 6], [7, 5], [8, 3], [9, 2], [10, 5], [11, 7], [12, 6], [13, 3], [14, 1], [15, 4], [16, 6], [17, 5], [18, 3], [19, 2]]) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, t + ((x % 16 === 15) ? -1 : 0)));
    for (let x = 4; x < W; x += 16) for (let y = 11; y < 14; y++) { img.px(x, y, MB[7]); img.px(x + 1, y, MB[5]); }
  }));
  kinds.push(mk('cable_roll', 'Roll moulding with cable twist', 18, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 3], MB);
    for (let y = 8; y < 16; y++) for (let x = 0; x < W; x++) { const k = (x + (y - 8) * 2) % 8, cyl = [5, 6, 7, 7, 6, 5, 4, 3][y - 8]; img.px(x, y, idx(MB, cyl + (k < 2 ? 0 : k < 4 ? -1 : k < 6 ? 1 : -2))); }
    fillR(img, 0, W, 16, [4, 2], MB);
  }));
  return kinds;
}

export function extras() {
  const kinds = [];
  kinds.push(mk('well_ring_curb', 'Well curb of wedge voussoirs', 22, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt);
    for (let y = 6; y < 20; y++) for (let x = 0; x < W; x++) { const lx = (x + (y > 12 ? 6 : 0)) % 12; let t = lx === 0 ? 2 : lx === 11 ? 6 : 4 + (lx > 6 ? 1 : 0); if (y === 12 || y === 6) t = 2; img.px(x, y, idx(MB, t)); }
    for (let x = 0; x < W; x++) if (hash(x >> 2, 3, 7) < 0.3) { img.px(x, 6, E.leaf[3]); }
    for (let x = 0; x < W; x++) { img.px(x, 20, MB[3]); img.px(x, 21, MB[1]); }
    T((x0, role, t) => { for (let j = 0; j < 7; j++) { img.px(x0 + 9, 7 + j, E.wood[2]); img.px(x0 + 10, 7 + j, E.wood[3]); } });
  }));
  kinds.push(mk('slat_bench', 'Slatted arbour bench', 28, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 2], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 4, WD[1]); img.px(x, 5, WD[3]); img.px(x, 6, WD[1]); img.px(x, 7, WD[3]); img.px(x, 8, WD[0]); }
    T((x0, role) => { if (role === 'm') return; for (let y = 9; y < 28; y++) for (let x = 3; x < 7; x++) img.px(x0 + x, y, idx(WD, x === 3 ? 1 : x === 6 ? 2 : 3)); for (let x = 1; x < 9; x++) { img.px(x0 + x, 26, WD[2]); img.px(x0 + x, 27, WD[0]); } });
    for (let x = 0; x < W; x++) for (let y = 9; y < 12; y++) img.px(x, y, idx(WD, y === 9 ? 3 : 1));
  }));
  kinds.push(mk('coping_wall', 'Garden wall with clay coping', 30, HL[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2], HL, (x, y) => (x % 8 === 7 && y > 0 && y < 4 ? -1 : 0));
    for (let x = 0; x < W; x++) { if (x % 6 < 2) img.px(x, 4, GR[2]); }
    ashlar(img, 0, 6, W, 29, MB, 4, { ch: 6, cw: 12 });
    for (let x = 0; x < W; x++) { img.px(x, 29, MB[1]); }
    for (let k = 0; k < W / 10; k++) { const x = k * 10 + 3 + (k % 2) * 2; for (let j = 0; j < 8 + (k % 3) * 2; j++) { img.px(x, 6 + j, LF[3]); img.px(x + (j % 4 < 2 ? 1 : 0), 6 + j, LF[2]); if (j % 3 === 1) img.px(x - 2 + (j % 2) * 4, 6 + j, GR[3]); } }
  }));
  // a faggot walk: a lashed deck of brushwood rods, and under it fat bundles of faggots bound with withies, hung from chains
  kinds.push(mk('faggot_walk', 'Brushwood faggot walk on chains', 16, WD[0], (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let y = 0; y < 4; y++) img.px(x, y, idx(WD, y === 0 ? 4 : y === 1 ? 3 : y === 2 ? 3 : 1) + 0 ? idx(WD, (y === 0 ? 4 : y === 1 ? 3 : y === 2 ? 3 : 1) - ((x + y * 5) % 11 === 0 ? 1 : 0)) : 0);
    for (let x = 0; x < W; x += 8) for (let y = 0; y < 4; y++) img.px(x, y, WD[1]);
    T((x0) => { for (const bx of [0, 8]) for (let y = 4; y < 14; y++) for (let x = 0; x < 8; x++) { const d = Math.hypot(x + 0.5 - 4, y - 8.5); if (d < 4.6) img.px(x0 + bx + x, y, idx(WD, 2 + (d > 3.4 ? -1 : 0) + (((x * 3 + y * 5) % 7 === 0) ? -1 : x > 4 && y < 8 ? 1 : 0))); }
      for (const y of [8]) for (let x = 0; x < 16; x++) img.px(x0 + x, y, HP.leather[x % 2 ? 3 : 2]); });
    eyes(img, W, 4);
  }, { chain: true }));
  kinds.push(mk('urn_dado', 'Dado carved with urns in relief', 28, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    for (let y = 8; y < 26; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, (x % 16 === 0) ? 3 : (x % 16 === 15) ? 6 : 4));
    T((x0) => { for (let y = 9; y < 25; y++) { const j = y - 9; const hw = [1, 2, 2, 3, 4, 5, 5, 5, 4, 3, 2, 2, 2, 3, 4, 4][j] ?? 3; for (let x = 8 - hw; x < 8 + hw; x++) img.px(x0 + x, y, idx(MB, rnd((x - (8 - hw)) / (2 * hw)) + 1)); } for (let y = 12; y < 16; y++) { img.px(x0 + 2, y, MB[5]); img.px(x0 + 13, y, MB[5]); } });
    fillR(img, 0, W, 26, [6, 3], MB);
  }));
  kinds.push(mk('pilaster_ivy', 'Pilasters hung with ivy', 30, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 3, 2], MB);
    T((x0) => { for (let y = 9; y < 29; y++) for (let x = 2; x < 8; x++) img.px(x0 + x, y, idx(MB, x === 2 ? 3 : x < 5 ? 5 : x === 7 ? 3 : 6)); for (let y = 9; y < 12; y++) for (let x = 1; x < 9; x++) img.px(x0 + x, y, MB[y === 9 ? 7 : 6]); for (let y = 27; y < 29; y++) for (let x = 1; x < 9; x++) img.px(x0 + x, y, MB[y === 27 ? 6 : 3]);
      for (let j = 0; j < 14; j++) { const x = x0 + 11 + (j % 5 < 2 ? 1 : 0); img.px(x, 9 + j, LF[3]); img.px(x + 1, 9 + j, LF[2]); if (j % 3 === 0) { img.px(x - 1, 10 + j, GR[3]); img.px(x - 2, 10 + j, GR[2]); img.px(x + 2, 10 + j, GR[2]); img.px(x + 3, 10 + j, GR[3]); } } });
  }));
  kinds.push(mk('beam_ends_lilies', 'Oak beam on corbels, ends carved as lilies', 28, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2, 1], WD, (x, y) => (y === 2 && x % 16 === 9 ? -1 : 0));
    for (let y = 1; y < 6; y++) for (let x = 0; x < W; x++) if (hash(x >> 2, y, 12) < 0.15) img.px(x, y, idx(WD, 1));
    T((x0) => { for (let y = 6; y < 12; y++) for (let x = 3; x < 13; x++) { const e = y - 6; if (x >= 3 + (e >> 1) && x < 13 - (e >> 1)) img.px(x0 + x, y, idx(MB, y === 6 ? 7 : x > 9 ? 6 : x < 6 ? 3 : 5)); } for (let y = 12; y < 22; y++) for (let x = 6 + ((y - 12) >> 3); x < 10; x++) img.px(x0 + x, y, idx(MB, x < 7 ? 3 : x > 8 ? 6 : 5)); for (const dx of [5, 10]) { img.px(x0 + dx, 20, MB[5]); img.px(x0 + dx + (dx < 8 ? -1 : 1), 21, MB[3]); } });
  }));
  kinds.push(mk('ringed_threshold', 'Moonstone threshold', 18, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt);
    for (let x = 0; x < W; x++) { const lx = x % 16, d = Math.abs(lx - 7.5); for (let y = 6; y < 17; y++) { const r = Math.hypot(d, (y - 6) * 0.8); let t = r < 3 ? 6 : r < 5 ? 3 : r < 7 ? 5 : r < 8 ? 2 : 4; if (y < 8 && d < 7.5) t = 5; img.px(x, y, idx(MB, t + (lx > 8 && r < 7 ? 1 : 0))); } img.px(x, 17, MB[1]); }
  }));
  kinds.push(mk('cistern_cover', 'Cistern cover with drain slots and rings', 18, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [4, 3, 2], MB);
    for (let y = 9; y < 17; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, y === 9 ? 3 : 4));
    T((x0) => { for (let k = 0; k < 4; k++) rc(img, x0 + 3 + k * 3, 11, 2, 4, MB[1]); for (let x = 0; x < 16; x++) if (x % 3 < 2) img.px(x0 + x, 16, MB[6]); rc(img, x0 + 1, 10, 2, 4, IR[3]); img.px(x0 + 1, 10, IR[5]); });
    fillR(img, 0, W, 17, [2], MB);
  }));
  kinds.push(mk('lead_glass_deck', 'Leaded glass pane in a marble frame', 14, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    for (let y = 8; y < 12; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 6, b = (x - y + 60) % 6; img.px(x, y, a === 0 || b === 0 ? IR[2] : idx(E.glassG, 1 + ((x >> 2) + (y >> 1)) % 2)); }
    fillR(img, 0, W, 12, [3, 1], MB); eyes(img, W, 4);
  }, { chain: true }));
  return kinds;
}
