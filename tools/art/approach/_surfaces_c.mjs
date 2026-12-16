// The Castle Approach, surfaces part C: the seven floors, the ground seen in section (row 0 is the walked top; the engine shows the top
// two tiles of a floor and lays the tileset's lip over its first rows). Roster: _surfaces_a.mjs.
import { rockBeds, roll, chisel, prisms, Tx, BAS, CYC, IR, RU, THORN, TURF, RIME, OAK, GRIT, EA, WA, field, band3, fit, pvor, scatter, blocks, facets, stain, rime, chip, hash, wd, wrap, L, clamp } from './_surfaces_kit.mjs';

// a bed of stones in a matrix: a power diagram of squat cells, wide joints of matrix (R, t), each stone lit on its upper-right arris
function bed(T, S, y0, y1, n, minD, sd, R, base, MR, mt, squash = 1.3) {
  const seeds = scatter(S, n, minD, sd, (k, q) => (q - 0.5) * 30).map((p) => ({ ...p, y: y0 + (p.y / S) * (y1 - y0) }));
  const V = pvor(S, seeds, (dx, dy) => [dx, dy * squash]), FC = facets(V, 2, 0.45, sd + 1, 0.7), Tb = new Tx(S, R, 3);
  blocks(Tb, V, R, (i) => base[Math.floor(hash(i, 1, sd) * base.length)], { JR: MR, jw: (x, y, i) => 0.9 + (hash(i, 4, sd) < 0.4 ? 0.7 : 0), jt: (x, y) => mt + ((x * 7 + y * 3) % 11 < 3 ? -0.5 : 0), lit: 1.2, shade: 0.8, bev: 1.5, f: (x, y, i) => FC(x, y, i) });
  for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) T.set(x, y, Tb.r(x, y), Tb.t(x, y));
}


export const ITEMS = [
  // 11. the switchback road in section: basalt setts on edge, a long stone set across the way every few setts for the hooves to grip (it
  //     goes down deeper and is a warmer stone), a grit bedding, and the packed rubble bed down to the next course
  { k: 'ap_road_setts_ribbed', title: 'Switchback road: basalt setts with hoof-ribs on a rubble bed', kind: 'floor', paint() {
    const S = 64, T = new Tx(S, BAS, 3);
    bed(T, S, 14, 64, 30, 8, 151, BAS, [2.4, 2.9, 3.4], GRIT, 2.2);
    for (let y = 11; y < 14; y++) for (let x = 0; x < S; x++) { const r = hash(x >> 1, y, 152); T.set(x, y, GRIT, (y === 11 ? 3.4 : 2.6) + (r < 0.25 ? -1 : r > 0.8 ? 1 : 0)); }   // the grit bedding
    const ws = [8, 7, 9, 5, 8, 9, 7, 6, 5]; let x = 2;
    ws.forEach((w, n) => { const rib = w === 5, b = rib ? 4.6 : [3.2, 3.7, 4.2][Math.floor(hash(n, 1, 153) * 3)], R = rib ? CYC : BAS, h = rib ? 14 : 11, cut = Math.floor(hash(n, 2, 153) * 3);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t;
        if (i === 0) t = rib ? 0.8 : 0.9; else if (j === 0) t = 2.4; else if (j === 1) t = b + 1.6; else if (j === 2) t = b + 0.8; else if (j === h - 1) t = b - 1.2;
        else { t = b + (i === w - 1 ? 0.7 : 0) + (i === 1 ? -0.5 : 0) + (!rib && j > 5 && (i < 3 || j > 8) && (n + cut) % 2 ? -0.5 : 0); }
        T.set(x + i, j, R, t); }
      if (!rib && cut === 1) { T.add(x + w - 2, 1, -1.4); T.add(x + w - 1, 1, -1.4); T.add(x + w - 1, 2, -1.2); }     // a corner worn round by iron tyres
      x += w; });
    return T.img();
  } },

  // 12. the road where it runs on the living rock: two cart ruts worn into the top (grooves along the way, each dark in its bottom with
  //     a lit lower lip), the crown between them polished by wheels and boots; below, the bedrock in thick beds, its joints part open
  { k: 'ap_bedrock_ruts', title: 'Bedrock road with two worn cart ruts', kind: 'floor', paint() {
    const S = 128, T = new Tx(S, BAS, 3.4), F = field(161, S, 5, 3), TOP = 16;
    rockBeds(T, S, TOP, S, 162, [3.0, 3.4, 3.8]);
    // the top: far verge, the far rut, the crown, the near rut, the near verge; each groove wobbles where the rock is harder
    const prof = [2.8, 5.0, 4.6, 4.4, 1.0, 1.4, 2.6, 5.2, 4.6, 4.4, 4.2, 0.9, 1.3, 2.4, 5.2, 4.0];
    for (let x = 0; x < S; x++) { const w1 = Math.round(F(x, 3) * 0.7), w2 = Math.round(F(x, 60) * 0.7);
      prof.forEach((t, j) => { let jj = j; if (j >= 4 && j <= 6) jj += w1; if (j >= 11 && j <= 13) jj += w2; T.set(x, jj, BAS, t + (hash(x >> 3, j >> 2, 167) < 0.2 && t > 4 ? -0.5 : 0)); }); }
    for (const [x0, w] of [[22, 11], [84, 14]]) for (let i = 0; i < w; i++) { T.set(x0 + i, 12, BAS, 2.2); T.set(x0 + i + 1, 11, BAS, 1.8); }   // rain lying in the near rut
    for (const x0 of [40, 104]) stain(T, x0, TOP + 2, 30, 4, -0.7, x0);
    for (let x = 0; x < S; x++) T.set(x, S - 1, BAS, 2.6);
    return T.img();
  } },

  // 13. loose scree and grit: angular basalt flakes lying flat, of every size from a hand to a fist, the finer grit sifted to the top
  { k: 'ap_scree_grit', title: 'Scree of angular basalt flakes and grit', kind: 'floor', paint() {
    const S = 64, T = new Tx(S, GRIT, 3);
    const seeds = []; for (let k = 0; k < 70; k++) { const y = hash(k, 2, 171) * S, fine = y < 14; seeds.push({ x: hash(k, 1, 171) * S, y, w: fine ? -10 : (hash(k, 3, 171) - 0.3) * 70 }); }
    const V = pvor(S, seeds, (dx, dy) => [dx * 0.85, dy * 1.6]), FC = facets(V, 2, 0.5, 172, 0.7);
    blocks(T, V, BAS, (i) => [2.8, 3.3, 3.8, 4.3][Math.floor(hash(i, 1, 173) * 4)], { JR: GRIT, jw: 0.8, jt: (x, y) => 1.4 + ((x * 5 + y * 3) % 13 < 4 ? 1 : 0), lit: 1.6, shade: 0.9, bev: 1.4, f: (x, y, i) => FC(x, y, i) });
    for (let x = 0; x < S; x++) for (let y = 0; y < 3; y++) { const r = hash(x >> 1, y, 174); T.set(x, y, GRIT, [4.6, 4.0, 3.2][y] + (r < 0.3 ? -1.2 : r > 0.8 ? 1 : 0)); }   // the trodden grit on top
    for (let x = 0; x < S; x++) T.set(x, S - 1, GRIT, 3.0 + (hash(x >> 1, 9, 175) < 0.4 ? -1 : 0));
    return T.img();
  } },

  // 14. the road laid on the heads of the basalt prisms, a causeway pavement: their dressed tops seen from a little above (a near row on
  //     the faces below and a far row staggered behind, each top a flat many-sided face, the joints zigzagging between), then the prism
  //     faces going down, broken across at random heights
  { k: 'ap_column_heads', title: 'Causeway of basalt prism heads, the prisms going down', kind: 'floor', paint() {
    const S = 128, T = new Tx(S, BAS, 3.4), ws = fit(S, (k, q) => 10 + Math.floor(q * 7), 181), X0 = 5, TOP = 12;
    prisms(T, { widths: ws, seed: 182, base: [3.0, 3.4, 3.8], drop: 0.04, segLen: [16, 40], x0: X0 });
    const seeds = []; let cx = X0; ws.forEach((w, c) => { seeds.push({ x: (cx + w / 2) % S, y: 8 + (hash(c, 9, 184) - 0.5) * 2.5, w: 0 }); cx += w; });
    const fr = fit(S, (k, q) => 9 + Math.floor(q * 6), 184); cx = X0 + 3; fr.forEach((w, c) => { seeds.push({ x: (cx + w / 2) % S, y: 1.5 + hash(c, 8, 184) * 1.5, w: -6 }); cx += w; });
    const V = pvor(S, seeds, (dx, dy) => [dx, dy * 1.5]);
    for (let y = 0; y < TOP; y++) for (let x = 0; x < S; x++) { const k = y * S + x, i = V.id[k], near = i < ws.length, d = V.d[k], b = near ? [4.6, 5.0, 5.4][Math.floor(hash(i, 3, 183) * 3)] : [3.8, 4.2][i % 2];
      let t = b; if (d < 0.5) t = near ? 1.2 : 0.9; else if (d < 1.5) { const lb = V.nx[k] * L[0] + V.ny[k] * L[1]; t += lb > 0.2 ? 1.0 : lb < -0.2 ? -0.8 : 0; }
      if (y === TOP - 1) t = near ? b + 1.6 : t; if (y === 0) t = 2.4;
      T.set(x, y, BAS, t); }
    for (let x = 0; x < S; x++) T.set(x, TOP, BAS, 1.4);
    for (let x = 0; x < S; x++) T.set(x, S - 1, BAS, 2.2);
    return T.img();
  } },

  // 15. thin turf burnt by the wind, over rock: a mat of blades combed flat to the east in clumps, ochre where it has died, the black
  //     root mat under it ragged into the rock, the rock in thick beds with roots following its cracks down
  { k: 'ap_burnt_turf', title: 'Wind-burnt turf mat over cracked rock', kind: 'floor', paint() {
    const S = 64, T = new Tx(S, BAS, 3), F = field(191, S, 4, 3), MAT = 11;
    rockBeds(T, S, 0, S, 192, [2.6, 3.0, 3.4]);
    for (let x = 0; x < S; x++) { const f = MAT + Math.round((F(x, 5) + 1) * 1.6); for (let yy = 0; yy <= f; yy++) T.set(x, yy, EA, yy === f ? 0.4 : yy > MAT - 3 ? 1.0 + (yy === MAT - 2 && hash(x >> 2, 3, 196) < 0.4 ? 0.6 : 0) : 1.6); }   // soil and root mat
    // the turf: clumps of blades combed east; a lit crown on each blade; dead clumps ochre
    const bare = (x) => { const u = ((x % S) + S) % S; return (u >= 22 && u < 31) || (u >= 50 && u < 55); };   // where the wind has stripped it to the soil
    for (let x = 0; x < S; x++) for (let yy = 0; yy < 8; yy++) if (!bare(x) || yy < 2) T.set(x, yy, TURF, 2.0 + (yy < 2 ? 1 : 0));
    for (let c = 0; c < 30; c++) { const cx0 = Math.floor(hash(c, 1, 197) * S), dead = hash(c, 2, 197) < 0.6, base = dead ? 5.2 : 3.6, w = 4 + Math.floor(hash(c, 3, 197) * 5), y0 = 7 + Math.floor(hash(c, 4, 197) * 2);
      for (let bl = 0; bl < w; bl++) { const len = 4 + ((bl * 3 + c) % 4); for (let k = 0; k < len; k++) { const yy = y0 - Math.floor(k * 0.75), xx = cx0 + bl + k; if (bare(xx) && yy > 2) continue; T.set(xx, yy, TURF, base + (k === len - 1 ? (dead ? 0.8 : 1.5) : k > len / 2 ? 0.6 : -0.5) + (bl === w - 1 ? 0.4 : 0)); } } }
    for (let x = 0; x < S; x++) T.set(x, 0, TURF, 3.2 + (hash(x >> 2, 0, 198) < 0.35 ? 1.8 : 0));
    for (let x = 0; x < S; x++) T.set(x, S - 1, BAS, 2.2);
    return T.img();
  } },

  // 16. the gate yard: thick black flags on a lime bed over hardcore; a drain cut across the yard, its rust-red iron grate in a stone
  //     frame over the culvert (dark, a thread of water lying level in its floor)
  { k: 'ap_gateyard_flags', title: 'Gate-yard black flags with a rust-red iron drain grate', kind: 'floor', paint() {
    const S = 128, T = new Tx(S, BAS, 3), DX = 72, DW = 18;
    bed(T, S, 18, 128, 46, 13, 201, BAS, [1.8, 2.2, 2.6], GRIT, 1.2, 1.4);
    for (let x = 0; x < S; x++) { T.set(x, 14, CYC, 4.6); T.set(x, 15, CYC, 4.0 + ((x * 3) % 7 === 0 ? -0.8 : 0)); T.set(x, 16, CYC, 3.4); T.set(x, 17, BAS, 1.2); }   // the lime bed
    const lens = fit(S, (k, q) => 26 + Math.floor(q * 22), 202, 14); let x = DX + DW;
    lens.forEach((w, n) => { const b = [2.6, 3.0, 3.4][Math.floor(hash(n, 1, 203) * 3)];
      for (let i = 0; i < w; i++) { const xx = x + i; if (wrap(xx, S) >= DX && wrap(xx, S) < DX + DW) continue;
        for (let j = 0; j < 14; j++) { let t = j === 0 ? 2.2 : j === 1 ? b + 2.2 : j === 2 ? b + 1.2 : j === 13 ? b - 1.2 : b + (i === w - 1 ? 0.6 : 0) + (j > 9 ? -0.4 : 0);
          if (i === 0) t = 0.6; if (j > 1 && j < 4 && (i * 7 + n * 3) % 17 < 6) t += 0.4;   // boot-polished patches of the top
          T.set(xx, j, BAS, t); } }
      x += w; });
    // the drain: a stone frame each side, the grate's bars in section (rust-red iron), the culvert under it with water lying level
    for (const fx of [DX, DX + DW - 4]) T.rect(fx, 0, 4, 28, CYC, (i, j) => (j === 0 ? 2.2 : j === 1 ? 5.8 : 4.4) + (i === 3 ? 0.6 : i === 0 ? -0.6 : 0) - (j > 24 ? 1 : 0));
    T.rect(DX + 4, 0, DW - 8, 26, BAS, (i, j) => (j < 3 ? 0.4 : 0.2 + (j > 22 ? 0.4 : 0)));
    for (let i = 0; i < DW - 8; i++) { T.set(DX + 4 + i, 1, i % 3 === 1 ? RU : IR, i % 3 === 2 ? 0 : i % 3 === 1 ? 1.8 : 2.6); T.set(DX + 4 + i, 2, RU, i % 3 === 2 ? 0 : 1.4); T.set(DX + 4 + i, 3, RU, i % 3 === 2 ? 0 : 0.8); }
    for (let i = 0; i < DW - 8; i++) { T.set(DX + 4 + i, 22, WA, 3); T.set(DX + 4 + i, 23, WA, 2); }
    for (let j = 4; j < 9; j++) T.set(DX + 6, j, RU, 1.0);                                         // rust bled down the frame's inside
    for (let xx = 0; xx < S; xx++) T.set(xx, S - 1, BAS, 2.2);
    return T.img();
  } },

  // 17. a timber trestle deck across a gully: the deck plank's edge, the stringer bolted under it, the trestle bents (posts and caps every
  //     32, X-braced between) standing out against the dark of the gully
  { k: 'ap_trestle_deck', title: 'Timber trestle deck over a dark gully', kind: 'floor', paint() {
    // the deck seen from the side: the ends of the cross planks (no rings: sawn ends with a check), a double stringer, and under it the
    // bents' posts standing down into the gully, the near row lit, a far row dim behind; no bracing in the picture plane
    const S = 64, T = new Tx(S, BAS, 0.8);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, BAS, 1.2 - (y > 34 ? 0.3 : 0) - (y > 50 ? 0.3 : 0));
    const grain = (x, y, sd) => (hash(Math.floor(x / 9), y, sd) < 0.12 ? -0.6 : 0);
    for (const px of [4, 36]) for (let y = 16; y < S; y++) T.rect(px, y, 4, 1, BAS, (i) => 2.0 + (i === 3 ? 0.6 : i === 0 ? -0.5 : 0) - (y > 44 ? 0.4 : 0));   // the far posts
    for (const px of [4, 36]) T.rect(px - 2, 15, 8, 2, BAS, (i, j) => 2.4 + (j === 0 ? 0.5 : 0));
    for (const px of [20, 52]) {   // the near posts: squared oak, a bolster under the stringer, two iron bands
      for (let y = 15; y < S; y++) T.rect(px, y, 7, 1, OAK, (i) => 2.8 + (i >= 5 ? 0.9 : i === 0 ? -0.9 : 0) - (y > 46 ? 0.5 : 0) + ((y * 7 + i * 3) % 29 === 0 && i > 0 && i < 5 ? -0.7 : 0));
      T.rect(px - 4, 13, 15, 3, OAK, (i, j) => 3.2 + (j === 0 ? 0.9 : 0) + (i === 14 ? 0.6 : i === 0 ? -0.8 : 0) - (j === 2 ? 1 : 0));
      for (const by of [24, 40]) { T.rect(px, by, 7, 2, IR, (i, j) => 2.6 + (j === 0 ? 1.2 : 0) + (i >= 5 ? 0.8 : 0)); T.set(px + 3, by, IR, 4.8); }
    }
    const W = [6, 6, 5, 6, 6, 6, 5, 6, 6, 6, 6];   // the cross planks, 64 round
    let x0 = 0; W.forEach((w, k) => { const q = hash(k, 1, 214), b = 2.8 + (q < 0.3 ? -0.4 : q > 0.7 ? 0.4 : 0);
      for (let i = 0; i < w; i++) for (let j = 2; j < 5; j++) { let t = b + (i === w - 2 ? 0.7 : 0) + (j === 2 ? 0.4 : 0) - (j === 4 ? 0.5 : 0); if (i === w - 1) t = 0.7; if (k % 4 === 1 && i === 2 && (j === 2 || j === 3)) t -= 1.2; T.set(x0 + i, j, OAK, t); }
      x0 += w; });
    for (let x = 0; x < S; x++) { T.set(x, 0, OAK, 2.0); T.set(x, 1, OAK, 4.4); T.set(x, 5, OAK, 1.0);   // the tread edge, the walked top, the shadow under the plank ends
      [3.6, 3.2, 3.0, 2.8, 1.4, 3.2, 2.8, 2.6, 1.2].forEach((t, j) => T.set(x, 6 + j, OAK, t + (j !== 4 && j !== 8 && j % 4 ? grain(x + (j > 4 ? 23 : 0), j, 213) : 0))); }   // two stringers, one on the other
    for (const bx of [14, 46]) { T.set(bx, 7, IR, 2.6); T.set(bx + 1, 7, IR, 4.4); T.set(bx + 6, 12, IR, 2.6); T.set(bx + 7, 12, IR, 4.4); }
    for (let x = 0; x < S; x++) T.set(x, S - 1, BAS, 1.4);
    return T.img();
  } },
];
