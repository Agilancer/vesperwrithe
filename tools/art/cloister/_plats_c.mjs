// The Cloister's ledges, part C: ten of garden, timber and metal; five hang from the vault on bronze chains.
import { mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, MB, BZ, VG, GR, LF, WD, BK, HL, ST, CPT, GLD, TOPM, rnd, ashlar, bellG } from './_plats_kit.mjs';
const IR = E.iron, SC = HP.scarf;
// bronze chain eyes where the chains meet the ledge (4 x 3 rings, like the Keep's but bronze)
const eyes = (img, W, y = 1) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, BZ[3]); img.px(x + 1, y, BZ[4]); img.px(x + 2, y, BZ[4]); img.px(x + 1, y + 1, BZ[0]); img.px(x + 2, y + 1, BZ[0]); img.px(x, y + 2, BZ[1]); img.px(x + 3, y + 2, BZ[2]); } };

export function partC() {
  const kinds = [];
  // 21. a white-painted rose lattice on posts: a top rail, a diamond lattice with the briar and its blooms climbing it
  kinds.push(mk('rose_lattice', 'Rose lattice on posts', 32, MB[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 6, 5, 4], MB, (x, y) => (x % 16 === 15 && y > 0 ? -2 : 0)); fillR(img, 0, W, 5, [3, 1], MB);
    for (let y = 7; y < 30; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 6, b = (x - y + 60) % 6; if (a < 2 || b < 2) img.px(x, y, idx(MB, (a < 2 && b < 2) ? 6 : (a < 1 || b < 1) ? 6 : 4)); }
    for (let x = 0; x < W; x += 16) for (let y = 6; y < 32; y++) { img.px(x, y, MB[3]); img.px(x + 1, y, MB[5]); img.px(x + 2, y, MB[6]); img.px(x + 3, y, MB[3]); }
    for (let x = 0; x < W; x++) { img.px(x, 30, MB[5]); img.px(x, 31, MB[2]); }
    T((x0, role, t) => { const sd = t * 3;
      for (const [dx, dy, red] of [[6, 10, 1], [10, 18, 1], [5, 24, 0], [11, 12, 0]]) { const x = x0 + dx, y = 7 + dy - 7; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const d = Math.hypot(i - 1.5, j - 1.5); if (d < 2.2) img.px(x + i, y + j, red ? idx(E.carpet, d > 1.6 ? 2 : (i > 1 && j < 2) ? 5 : 4) : idx(MB, d > 1.6 ? 5 : 7)); } img.px(x + 1, y + 2, red ? E.carpet[2] : MB[4]); }
      for (const [dx, dy] of [[3, 14], [8, 21], [12, 16], [4, 9]]) { const x = x0 + dx, y = dy; img.px(x, y, LF[3]); img.px(x + 1, y, GR[3]); img.px(x + 1, y + 1, GR[2]); img.px(x, y + 1, LF[2]); img.px(x + 2, y - 1, GR[4]); } });
  }));

  // 22. a bronze trough hung on chains, its front cast with a band of trefoils, verdigris running down it, lily leaves slumped over the rim
  kinds.push(mk('chained_planter', 'Hanging bronze planter', 22, BZ[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], BZ, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 4; y < 19; y++) for (let x = 0; x < W; x++) { const e = y < 6 ? 3 : y > 16 ? 0 : 2; img.px(x, y, idx(BZ, y === 4 ? 4 : e + (x % 16 === 15 ? 1 : x % 16 === 0 ? -1 : 0))); }
    fillR(img, 0, W, 19, [2, 1, 0], BZ);
    T((x0) => { for (let y = 7; y < 15; y++) for (let x = 2; x < 14; x++) { const cx = 4 + Math.floor((x - 2) / 4) * 4 + 2; const d = Math.hypot(x + 0.5 - (x0 * 0 + 2 + Math.floor((x - 2) / 4) * 4 + 2), y + 0.5 - 11); if (d < 2.3) img.px(x0 + x, y, idx(BZ, x % 4 < 2 ? 1 : 3)); }
      for (const dx of [4, 10]) for (let y = 6; y < 19; y++) if (hash(x0 + dx, y, 6) < 0.8) img.px(x0 + dx, y, VG[y > 14 ? 1 : 2]); });
    T((x0, role, t) => { const x = x0 + 3 + (t % 2) * 5; for (let j = 0; j < 7; j++) for (let i = 0; i < 6 - (j > 3 ? j - 3 : 0); i++) img.px(x + i, 4 + j, idx(GR, 2 + (i > 3 ? 1 : 0) + (j === 0 ? 1 : 0))); });
    eyes(img, W, 1);
  }, { chain: true }));

  // 23. a bronze rail with wind chimes: bells of three lengths on cords, clappers hanging in them
  kinds.push(mk('wind_chimes', 'Rail of hung bell chimes', 34, BZ[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2, 1], BZ, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    T((x0, role, t) => { const L = [[4, 9], [11, 15]], dy = [[9, 14], [8, 17]][t % 2];
      L.forEach(([dx, y0], k) => { const cx = x0 + dx + (k ? 1 : 0), yy = dy[k]; for (let y = 5; y < yy; y++) { img.px(cx, y, IR[3]); }
        bellG(img, cx, yy, BZ, 3); img.px(cx, yy + 9, BZ[4]); img.px(cx, yy + 10, BZ[2]); }); });
    eyes(img, W, 1);
  }, { chain: true }));

  // 24. an oak beam with censers: a pierced bronze ball swinging from three chains under every tile
  kinds.push(mk('censer_beam', 'Beam with swinging censers', 38, WD[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2, 1], WD, (x, y) => (y === 2 && x % 16 === 9 ? -1 : 0));
    for (let y = 1; y < 6; y++) for (let x = 0; x < W; x++) if (hash(x >> 2, y, 11) < 0.16) img.px(x, y, idx(WD, 1));
    T((x0, role) => { const cx = x0 + 8;
      for (const dx of [-3, 0, 3]) for (let y = 6; y < 12; y++) img.px(cx + dx * (1 - (y - 6) / 12 * 1) | 0, y, IR[3]);
      for (let y = 6; y < 12; y++) { img.px(cx - 1, y, IR[2]); img.px(cx, y, IR[4]); img.px(cx + 1, y, IR[2]); }
      for (let y = 11; y < 29; y++) for (let x = cx - 5; x < cx + 5; x++) { const u = (x + 0.5 - cx) / 5, v = (y + 0.5 - 21) / 8.5, d = u * u + v * v; if (d > 1) continue; const l = u * 0.5 - v * 0.7; let c = idx(BZ, 3 + (l > 0.5 ? 1 : l < -0.4 ? -1 : 0) - (d > 0.8 ? 1 : 0)); if (y > 15 && y < 25 && ((x - cx) % 3 === 0 || (y % 4 === 1)) && d < 0.7) c = BZ[0]; img.px(x, y, c); }
      for (let x = cx - 2; x < cx + 2; x++) img.px(x, 11, BZ[4]); img.px(cx - 1, 29, BZ[2]); img.px(cx, 29, BZ[2]); img.px(cx, 30, BZ[1]); });
    eyes(img, W, 1);
  }, { chain: true }));

  // 25. a garden swing: a plank seat with carved lily ends, rope lashings at each end
  kinds.push(mk('swing_seat', 'Plank swing seat', 16, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 1; y < 5; y++) for (let x = 0; x < W; x++) if (hash(x >> 2, y, 17) < 0.2) img.px(x, y, idx(WD, 1));
    for (let x = 0; x < W; x++) { img.px(x, 5, WD[1]); } for (let x = 0; x < W; x++) if (x % 16 > 3 && x % 16 < 12) { img.px(x, 6, WD[2]); if (x % 4 < 2) img.px(x, 7, WD[1]); }
    for (const x of [2, W - 6]) { for (let j = 0; j < 4; j++) { img.px(x, 1 + j, E.wax[0] ? HP.leather[3] : 0); img.px(x + 1, 1 + j, HP.leather[4]); img.px(x + 2, 1 + j, HP.leather[3]); img.px(x + 3, 1 + j, HP.leather[1]); } }
    for (const [x, d] of [[0, 1], [W - 1, -1]]) for (let j = 0; j < 4; j++) { img.px(x + d * 0, 8 + j, WD[2]); }
    eyes(img, W, 8 > 0 ? 1 : 1);
  }, { chain: true }));

  // 26. a cast-bronze deck hung on chains, pierced with quatrefoils, verdigris blooming in the angles
  kinds.push(mk('bronze_lattice_deck', 'Cast bronze lattice deck', 16, BZ[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], BZ, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 4; y < 14; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(BZ, y === 4 ? 3 : 2));
    T((x0) => { for (const [cx, cy] of [[4, 9], [12, 9]]) for (let y = 5; y < 13; y++) for (let x = cx - 3; x < cx + 3; x++) { const dx = Math.abs(x + 0.5 - cx), dy = Math.abs(y + 0.5 - cy); if (dx + dy < 4 && (dx > 0.6 || dy > 0.6) && (dx < 2.6 && dy < 2.6)) img.px(x0 + x, y, E.sky[2 + (x < cx ? 0 : 0)]); }
      for (let y = 5; y < 13; y++) for (let x = 0; x < 16; x++) if (!img.a(x0 + x, y)) {} ; });
    fillR(img, 0, W, 14, [3, 1], BZ);
    for (let k = 0; k < W / 6; k++) { const x = Math.floor(hash(k, 2, 26) * (W - 4)); for (let j = 0; j < 3; j++) { img.px(x + j, 5, VG[2]); img.px(x, 6 + j, VG[1]); } }
    eyes(img, W, 4);
  }, { chain: true }));

  // 27. the eaves of a cloister roof: a fascia board, clay pantiles in pan and roll, a lead drip, moss in the pans
  kinds.push(mk('pantile_eaves', 'Pantile eaves', 24, HL[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3], HL, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    fillR(img, 0, W, 4, [2, 1], HL);
    for (let x = 0; x < W; x++) { const lx = x % 8, bot = 20 + (lx < 3 ? 0 : lx < 6 ? 1 : 0); for (let y = 6; y < bot; y++) { const roll = lx >= 5; let t = roll ? (lx === 7 ? 6 : lx === 6 ? 5 : 4) : lx < 2 ? 1 : 2; if (y > bot - 3) t -= 1; if (!roll && y < 9) t -= 1; if (!roll && hash(x >> 3, y >> 2, 3) < 0.25 && y > 13) { img.px(x, y, GR[2 + (lx === 2 ? 1 : 0)]); continue; } img.px(x, y, idx(HL, t)); }
      if (lx >= 5 && lx <= 7) { img.px(x, 20, HL[1]); } }
    fillR(img, 0, W, 22, [1, 0], HL);
    for (let x = 0; x < W; x++) if (x % 8 > 1 && x % 8 < 5) img.px(x, 21, HL[0]);
  }));

  // 28. stepping stones: rounded flags set in moss, their foot lines wavering, grass in the seams
  kinds.push(mk('stepping_stones', 'Mossy stepping stones', 18, ST[0], (img, n, W, T) => {
    slab(img, n, [6, 6, 5, 5, 4, 4], ST, (x, y) => (x % 12 === 11 && y > 0 && y < 5 ? -2 : 0));
    for (let x = 0; x < W; x++) { const lx = x % 12, bot = 12 + Math.round(2.5 * Math.sin(lx / 12 * 3.1416)) + (hash(x / 12 | 0, 1, 28) < 0.5 ? 1 : 0); for (let y = 6; y < bot; y++) { let t = y < 8 ? 5 : y < 11 ? 4 : 3; if (lx === 0) t -= 1; if (lx === 11) t += 1; if (y > bot - 3) t -= 1; img.px(x, y, idx(ST, t + ((x * 7 + y * 3) % 17 === 0 ? -1 : 0))); }
      for (let y = bot; y < bot + 2 + (lx % 4 < 2 ? 1 : 0); y++) img.px(x, y, idx(GR, 2 + (y === bot ? 1 : 0))); }
    for (let k = 0; k < W / 12; k++) { const x = k * 12 + 5; for (let j = 0; j < 4; j++) { img.px(x + (j >> 1), 14 + j, LF[3]); } img.px(x + 2, 13, GR[4]); img.px(x - 1, 14, GR[3]); }
  }));

  // 29. a lintel cut with an inscription: pseudo-Latin capitals in a sunk band between plain fillets
  kinds.push(mk('inscription_lintel', 'Lintel with an incised inscription', 18, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 5, 4], MB);
    for (let y = 9; y < 16; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, y === 9 ? 2 : 4));
    const G = { M: ['x...x', 'xx.xx', 'x.x.x', 'x...x', 'x...x'], E: ['xxx', 'x..', 'xx.', 'x..', 'xxx'], N: ['x..x', 'xx.x', 'x.xx', 'x..x', 'x..x'], T: ['xxx', '.x.', '.x.', '.x.', '.x.'], O: ['.xx.', 'x..x', 'x..x', 'x..x', '.xx.'], V: ['x.x', 'x.x', 'x.x', 'x.x', '.x.'], I: ['x', 'x', 'x', 'x', 'x'], R: ['xx.', 'x.x', 'xx.', 'x.x', 'x.x'], S: ['.xx', 'x..', '.x.', '..x', 'xx.'], ' ': ['..', '..', '..', '..', '..'] };
    const text = 'MEMENTO VIVERE  VITA BREVIS  '; let x = 2, k = 0;
    while (x < W - 4) { const ch = text[k % text.length], g = G[ch]; const w = g[0].length; if (x + w >= W - 1) break; g.forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] === 'x') { img.px(x + i, 10 + j, MB[1]); } }); x += w + 1; k++; }
    for (let y = 10; y < 15; y++) for (let x2 = 0; x2 < W; x2++) { if (img.get(x2, y) === MB[1] && img.get(x2 + 1, y) !== MB[1]) img.px(x2 + 1, y, MB[5]); }
    fillR(img, 0, W, 16, [6, 3], MB);
  }));

  // 30. a mason's scaffold left up in the ruin: a plank deck on putlogs, a standard pole lashed with rope, a diagonal brace
  kinds.push(mk('mason_scaffold', "Mason's scaffold deck", 36, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3], WD, (x, y) => (x % 16 === 15 && y > 0 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 4, WD[2]); img.px(x, 5, WD[1]); }
    T((x0, role, t) => { const px = x0 + 6;
      for (let y = 6; y < 36; y++) { img.px(px, y, WD[2]); img.px(px + 1, y, WD[4]); img.px(px + 2, y, WD[3]); img.px(px + 3, y, WD[1]); }
      for (const y of [9, 22, 31]) for (let x = px - 1; x < px + 5; x++) { img.px(x, y, HP.leather[x % 2 ? 4 : 3]); img.px(x, y + 1, HP.leather[1]); }
      if (t % 2 === 0) for (let k = 0; k < 20; k++) { const x = px + 4 + Math.round(k * 0.6), y = 12 + k; if (x < x0 + 16 || true) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[2]); } }
      rc(img, x0, 6, 16, 3, (i, j) => WD[j === 0 ? 3 : j === 1 ? 2 : 1]); img.px(px + 1, 6, WD[1]); });
  }));
  return kinds;
}
