// The Castle Approach, surfaces (SURF builder). ROSTER (22: walls 10, floors 7, ceilings 5, no stairs). Sizes are square tori.
//  walls
//   1 ap_basalt_columns        128  columnar basalt: prisms 10..17 wide, faceted dark-west / front / lit-east, cup joints at random heights, a few segments fallen out
//   2 ap_cyclopean_polygons    128  cyclopean polygonal masonry: huge unmortared 5..7-sided blocks fitted tight (a power diagram), no courses, warm grey
//   3 ap_revetment_arches      128  the battered retaining wall of coursed basalt rubble with two blind relieving arches of warm voussoirs, weep holes weeping
//   4 ap_quarry_face           128  the crag cut flat in benches: split lines, rows of half drill-holes, a plug-and-feather row with its iron wedges still in
//   5 ap_spiked_parapet        128  a tier of snecked basalt rubble under a saddleback coping bristling with iron spikes (pointing UP), rust weeping from each
//   6 ap_banner_wall           128  blood-red livery banners on iron rods (folds, swallowtails, the flame-horn mark) against the cyclopean revetment
//   7 ap_rusticated_gatestone  128  black rock-faced blocks 30+ tall with drafted margins, two carry the flame horns in relief
//   8 ap_thornbrake            128  wind-bent black thorn scrub out of the crag's cracks, every stem swept east, thorns and a few withered leaves
//   9 ap_frost_talus           128  rock shattered into tilted slabs, open wedges of shadow between, frost rime on the lips
//  10 ap_pavise_wall           128  a crossbow gallery: blood-red pavises planted in a row on the gallery boards under its wall plate, the crag behind
//  floors (the ground in section: the top rows are the trodden surface)
//  11 ap_road_setts_ribbed      64  the switchback road: basalt setts with a stone hoof-rib every few setts, on grit, over a packed rubble bed
//  12 ap_bedrock_ruts          128  the road cut in the living rock: two cart ruts worn into its surface, the bedrock's own joints below
//  13 ap_scree_grit             64  loose scree and grit: angular basalt flakes of many sizes, finer to the top
//  14 ap_column_heads          128  the road laid on the heads of basalt prisms (a causeway pavement), the prism faces going down
//  15 ap_burnt_turf             64  thin wind-burnt turf over rock: a mat of flattened grass, roots running into the cracks of the stone under it
//  16 ap_gateyard_flags        128  the gate yard: thick black flags on a lime bed, a rust-red iron drain grate over its culvert
//  17 ap_trestle_deck           64  a timber trestle deck across a gully: deck planks, a stringer, the trestle's caps and braces, the gully dark behind
//  ceilings (the soffit is the bottom of the tile)
//  18 ap_ceil_overhang          64  a basalt overhang: strata lips, each with wet drip stains under it and water beads hanging at the lip
//  19 ap_ceil_cut_tunnel        64  a tunnel hewn through the crag: herringbone bands of pick marks, a torch's soot cloud
//  20 ap_ceil_gallery_planks    64  the crossbow gallery's plank roof from below: boards over joist ends in iron stirrups, the wall plate
//  21 ap_ceil_thorn_roots       64  a natural rock arch, black thorn roots creeping along its cracks and hanging in loops
//  22 ap_ceil_niche_lintels     64  a guard niche roofed with monolithic lintel slabs (their ends seen), the corbelled course over them, lamp soot
import { Tx, BAS, CYC, IR, RU, RIME, field, band3, fit, pvor, seedGrid, scatter, blocks, facets, stain, rime, chip, hash, wd, L } from './_surfaces_kit.mjs';

export const ITEMS = [
  // 1. columnar basalt, the crag the road is cut into: each prism shows either its corner (two faces meeting at a lit arris) or a face
  //    (a broad front between two narrow slanted faces); cross joints at random heights, each with a lit lip only where the face takes
  //    the light; a few segments have dropped out of the face and left a hole whose floor holds frost
  { k: 'ap_basalt_columns', title: 'Columnar basalt: faceted prisms, cross joints, segments fallen out', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 3.5), ws = fit(S, (k, q) => 9 + Math.floor(q * 9), 17), sd = 7, holes = [];
    let x0 = 5;
    ws.forEach((w, c) => {
      const b = [3.0, 3.5, 4.0][Math.floor(hash(c, 1, sd) * 3)], corner = hash(c, 5, sd) < 0.45;
      const faceT = (i) => { if (corner) { const m = Math.round(w * (0.4 + hash(c, 6, sd) * 0.2)); return i < m ? [b - 0.7, false] : i === m ? [b + 2.0, true] : [b + 0.9, true]; }
        const fl = Math.max(2, Math.round(w * 0.18)), fr = Math.max(2, Math.round(w * 0.22)); return i <= fl ? [b - 1.3, false] : i >= w - fr ? [b + (i === w - fr ? 1.9 : 1.1), true] : [b, false]; };
      const lens = fit(S, (k, q) => 12 + Math.floor(q * 34), sd * 31 + c * 7, 9), tilt = hash(c, 7, sd) < 0.5 ? 0 : hash(c, 8, sd) < 0.5 ? 1 : -1;
      let y = Math.floor(hash(c, 2, sd) * S);
      lens.forEach((h, s) => {
        const off = (hash(c, s, sd + 3) - 0.5) * 0.7, gone = hash(c, s, sd + 4) < 0.08 && h > 15, ty = (i) => (tilt ? Math.round(((i - w / 2) / w) * tilt * 2) : 0);
        for (let i = 0; i < w; i++) { const xx = x0 + i, ya = y + ty(i), yb = y + h + ty(i), [fb, lit] = faceT(i);
          for (let yy = ya; yy < yb; yy++) { const j = yy - ya; let t;
            if (i === 0) t = 0.5; else if (j === 0) t = 0.9;
            else { t = fb + off; if (j === 1 && lit) t += 0.9; if (j === h - 1) t -= 0.6; if (i === 1) t -= 0.4;
              if (gone) { t = b - 1.8; if (j >= h - 3) t = b + 1.2 - (j === h - 1 ? 0.9 : 0); else if (j < 4) t = b - 2.6; if (i >= w - 3 && j < h - 3) t = b - 2.6; } }
            T.set(xx, yy, BAS, t); } }
        if (gone) holes.push([x0 + 2, y + h - 3, w - 5]);
        if (!gone && hash(c, s, sd + 5) < 0.18) { const cx = x0 + w - 4; for (let k = 0; k < 3; k++) for (let q = 0; q < 3 - k; q++) T.add(cx + q + k, y + 1 + k, -1.4); }   // a spall off the arris
        y += h;
      });
      x0 += w;
    });
    for (const [x, y, w] of holes) rime(T, x, y, Math.min(w, 8), 0.8);
    for (const [x, y, l] of [[26, 30, 38], [74, 84, 32], [108, 8, 28]]) stain(T, x, y, l, 3, -0.9, x);
    return T.img();
  } },

  // 2. cyclopean polygonal masonry: a dozen huge blocks of five to seven straight sides in a tile, fitted dry and tight, small chinking
  //    stones wedged where three meet; every face hewn in a few flat facets, the arris toward the moon lit, the one away from it dark
  { k: 'ap_cyclopean_polygons', title: 'Cyclopean polygonal masonry: huge many-sided blocks fitted dry', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, CYC, 4.5);
    const seeds = scatter(S, 13, 30, 23, (k, q) => (q < 0.2 ? -120 : q > 0.7 ? 420 : 120));
    const V0 = pvor(S, seeds);
    // chink stones: one small seed at each of a few triple meetings (the pixels farthest into three blocks' corners)
    for (const [x, y] of [[0.2, 0.3], [0.6, 0.15], [0.85, 0.6], [0.4, 0.75], [0.1, 0.9]]) { let bx = 0, by = 0, bd = Infinity; const x1 = Math.floor(x * S), y1 = Math.floor(y * S);
      for (let j = -14; j < 14; j++) for (let i = -14; i < 14; i++) { const k = ((y1 + j + S) % S) * S + ((x1 + i + S) % S); if (V0.d[k] < bd && V0.d[k] >= 0) { const a = V0.id[k], b = V0.nb[k]; let third = false; for (const [di, dj] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) { const id2 = V0.id[((y1 + j + dj + S) % S) * S + ((x1 + i + di + S) % S)]; if (id2 !== a && id2 !== b) third = true; } if (third) { bd = V0.d[k]; bx = x1 + i; by = y1 + j; } } }
      seeds.push({ x: (bx + S) % S, y: (by + S) % S, w: -60 }); }
    const V = pvor(S, seeds), FC = facets(V, 3, 0.55, 29, 0.75), G = field(45, S, 4, 2);
    blocks(T, V, CYC, (i) => (i >= 13 ? 3.6 : [4.0, 4.5, 5.0][Math.floor(hash(i, 1, 23) * 3)]), {
      jw: 0.6, jt: 0.5, lit: 1.6, shade: 1.0, bev: 2.0, f: (x, y, i) => FC(x, y, i) + (G(x, y) < -0.6 ? -0.4 : 0) });
    for (const [x, y, l] of [[46, 70, 26], [100, 30, 22], [16, 4, 20]]) stain(T, x, y, l, 3, -0.8, y);
    return T.img();
  } },

  // 3. the switchback's retaining wall: random rubble of basalt in rough lifts, a blind arcade of two bays (each recessed under a ring of
  //    warm grey voussoirs with a keystone), a footing course of long blocks under it with a weep hole draining each bay
  { k: 'ap_revetment_arches', title: 'Rubble revetment with a blind arcade of relieving arches and weep holes', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 3.4), SP = 62, FOOT = 116;
    // random rubble in rough lifts: seeds on rows 12 apart, cells squat (a stretched metric), each stone hewn in facets
    const seeds = []; for (let r = 0; r < S / 12.8; r++) { let x = hash(r, 1, 31) * 12; while (x < S - 4) { seeds.push({ x, y: r * 12.8 + 6 + (hash(x, r, 32) - 0.5) * 5, w: (hash(x, r, 33) - 0.5) * 30 }); x += 10 + hash(x, r, 34) * 12; } }
    const V = pvor(S, seeds, (dx, dy) => [dx * 0.75, dy * 1.35]), FC = facets(V, 2, 0.5, 35, 0.8);
    blocks(T, V, BAS, (i) => [3.0, 3.5, 4.0][Math.floor(hash(i, 1, 36) * 3)], { jw: 0.7, jt: 1.3, lit: 1.3, shade: 0.9, bev: 1.6, f: (x, y, i) => FC(x, y, i) });
    for (const [cx, bw] of [[32, 44], [96, 44]]) {
      const r0 = bw / 2, r1 = r0 + 9, x0 = cx - r0;
      // the bay, set back: its rubble in shadow, darker still under the ring and down its right side (the pier there stands in the light)
      for (let y = SP - r0; y < FOOT; y++) for (let x = x0; x < x0 + bw; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - SP); if (y < SP && d >= r0) continue;
        T.add(x, y, -1.1); if ((y < SP && d > r0 - 3.5) || (y >= SP && y < SP + 3)) T.add(x, y, -1.1); if (x >= x0 + bw - 3) T.add(x, y, -0.9); if (x === x0) T.add(x, y, 0.8); }
      // the ring: voussoirs on radial joints, a keystone a hair proud, the extrados lit where it faces the moon
      const n = 11;
      for (let y = SP - r1 - 1; y < SP; y++) for (let x = cx - r1 - 1; x <= cx + r1 + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - SP, d = Math.hypot(dx, dy); if (d < r0 || d >= r1) continue;
        const a = Math.atan2(-dy, dx), u = (a / Math.PI) * n, vi = Math.min(n - 1, Math.floor(u)), fr = u - vi, key = vi === (n >> 1), na = (vi + 0.5) * Math.PI / n, lit = Math.cos(na) * L[0] - Math.sin(na) * L[1];
        let t = 4.5 + (hash(vi, cx, 55) - 0.5) * 0.9 + (key ? 0.6 : 0);
        if (fr < 0.07 || fr > 0.95) t = 0.6; else { if (d > r1 - 1.4) t += lit > 0.1 ? 1.4 : -0.5; else if (d < r0 + 1.3) t -= 1.1; if (fr > 0.82) t += 0.6; }
        T.set(x, y, CYC, t); }
      for (const sx of [x0 - 9, x0 + bw]) T.rect(sx, SP, 9, 4, CYC, (i, j) => 4.3 + (j === 0 ? 1.4 : 0) + (i === 8 ? 0.6 : 0) - (j === 3 ? 1.2 : 0) - (i === 0 ? 0.5 : 0));   // impost blocks
    }
    // the footing course: long warm blocks with a lit top, a weep hole at the foot of each bay, its wet stain running on down
    const fl = fit(S, [30, 22, 36, 18, 22], 37, 10); let x = 3;
    fl.forEach((w, n) => { for (let j = 0; j < S - FOOT; j++) for (let i = 0; i < w; i++) T.set(x + i, FOOT + j, CYC, i === 0 ? 0.7 : 4.2 + (j === 0 ? 1.6 : j === 1 ? 0.6 : 0) + (i === w - 1 ? 0.6 : 0) - (j === S - FOOT - 1 ? 1.4 : 0) + (hash(n, 2, 38) - 0.5) * 0.8); x += w; });
    for (const cx of [32, 96]) { T.rect(cx - 2, FOOT + 4, 4, 4, BAS, (i, j) => (j === 0 ? 1.4 : 0.2)); stain(T, cx, FOOT + 8, 26, 4, -1.1, cx); }
    return T.img();
  } },

  // 4. the quarry face of the crag: benches cut flat and split into plates along drilled lines; every split edge keeps its row of half
  //    drill-holes; one row split only part way, the plug-and-feather wedges still driven in; chisel striations where a face was dressed
  { k: 'ap_quarry_face', title: 'Quarry face: split benches with half drill-holes and iron wedges', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 4.2);
    [[0, 44], [44, 40], [84, 44]].forEach(([y0, h], bi) => {
      const cuts = fit(S, (k, q) => 28 + Math.floor(q * 30), bi * 7 + 1, 14); let x = Math.floor(hash(bi, 2, 61) * 30);
      cuts.forEach((w, n) => { const b = [3.8, 4.3, 4.7][Math.floor(hash(n, bi, 62) * 3)], back = hash(n, bi, 63) < 0.3, fx = 4 + Math.floor(hash(n, bi, 68) * (w - 8)), fy = 8 + Math.floor(hash(n, bi, 69) * (h - 16)), slope = hash(n, bi, 70) - 0.5;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
          const fct = (i - fx) + (j - fy) * slope * 3; t += fct > 0 ? 0.35 : -0.25;                       // the plate broke in two flat planes
          if (back) { t -= 1.1; if (j < 3) t = b - 2.2; if (i >= w - 3) t -= 0.9; }
          if (j === 0) t = 0.8; else if (j === 1 && !back) t = b + 1.5; else if (j === h - 1) t -= 0.5;
          if (i === 0) t = 0.9; else if (i === 1) t += 0.8;
          T.set(x + i, y0 + j, BAS, t); }
        for (let gx = 3 + (n % 2) * 2; gx < w - 4; gx += 5) { const gl = 9 + Math.floor(hash(gx, n, bi + 64) * 3);   // half drill-holes from the split edge down
          for (let j = 2; j < 2 + gl; j++) { const end = j === 1 + gl; T.set(x + gx, y0 + j, BAS, back ? 1.2 : 2.0); T.set(x + gx + 1, y0 + j, BAS, (back ? 2.2 : 3.0) + (end ? 0.6 : 0)); T.set(x + gx + 2, y0 + j, BAS, (back ? 3.4 : 5.4) - (end ? 1.2 : 0)); } }
        if (!back && hash(n, bi, 65) < 0.65) { const px = x + 6 + Math.floor(hash(n, bi, 66) * (w - 20)), py = y0 + 17 + Math.floor(hash(n, bi, 67) * (h - 27));   // chisel striations
          for (let s = 0; s < 4; s++) for (let k = 0; k < 5; k++) { T.add(px + s * 3 + k, py + k, -1.2); T.add(px + s * 3 + k + 1, py + k, 0.6); } }
        x += w; });
    });
    for (let i = 0; i < 36; i++) { const yy = 66 + (i > 22 ? 1 : 0) - (i < 6 ? 1 : 0); T.set(68 + i, yy, BAS, 1.0); T.add(68 + i, yy + 1, 0.8); }   // the half-made split
    for (const wx of [74, 84, 94]) { T.rect(wx, 62, 3, 4, IR, (i, j) => 2.4 + (j === 0 ? 1.6 : 0) + (i === 2 ? 0.8 : 0) - (i === 0 ? 0.6 : 0)); T.rect(wx - 1, 66, 5, 2, IR, (i, j) => 1.4 + (j === 0 ? 1 : 0) + (i === 4 ? 0.6 : 0)); T.rect(wx + 1, 68, 2, 4, RU, (i, j) => 2 - j * 0.4); }
    stain(T, 20, 46, 26, 4, -0.8, 3); stain(T, 112, 88, 22, 3, -0.8, 9);
    return T.img();
  } },

  // 5. a tier of the switchback's parapet: basalt prisms laid as headers (their many-sided ends in a lime mortar), under a saddleback
  //    coping that carries an iron rail of spear-headed spikes pointing UP; rust weeps from the rail's straps
  { k: 'ap_spiked_parapet', title: 'Spiked parapet: a rail of iron spikes on a saddleback coping over prism-end headers', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, CYC, 4.4), CY = 58, CH = 14;
    // prism ends: a hex lattice of seeds 12 apart, jittered (real columns run to four, five, six and seven sides)
    const seeds = []; for (let r = 0; r < 12; r++) for (let q = 0; q < 11; q++) seeds.push({ x: (q * 11.64 + (r % 2) * 5.82 + (hash(q, r, 81) - 0.5) * 3.5 + S) % S, y: (r * 10.67 + (hash(q, r, 82) - 0.5) * 3 + S) % S, w: (hash(q, r, 83) - 0.5) * 24 });
    const V = pvor(S, seeds), FC = facets(V, 2, 0.5, 84, 0.6);
    blocks(T, V, BAS, (i) => [2.6, 3.1, 3.6][Math.floor(hash(i, 1, 85) * 3)], { JR: CYC, jw: 1.1, jt: (x, y) => 3.4 + ((x + y) % 7 === 0 ? -0.6 : 0), lit: 1.4, shade: 0.9, bev: 1.6, f: (x, y, i) => FC(x, y, i) - (y < CY ? 0.4 : 0) });
    // the coping: a ridge, the weathered front slope in three steps, the throat, the fillet and its shadow on the headers below
    const cl = fit(S, (k, q) => 24 + Math.floor(q * 16), 86, 12); let x = 9;
    cl.forEach((w, n) => { const b = [4.6, 5.0, 5.4][Math.floor(hash(n, 1, 87) * 3)];
      for (let i = 0; i < w; i++) { const xx = x + i, col = [b + 2.0, b + 1.3, b + 1.3, b + 0.7, b + 0.7, b + 0.2, b + 0.2, b - 0.3, b - 0.3, 0.9, b + 0.6, b - 0.8];
        col.forEach((t, j) => T.set(xx, CY + j, CYC, i === 0 && j > 0 ? 0.8 : t + (i === w - 1 && j > 0 && j < 9 ? 0.5 : 0) + (i === 1 && j > 0 ? -0.4 : 0)));
        T.set(xx, CY + 12, BAS, 0.6); T.set(xx, CY + 13, BAS, 1.2); }
      if (hash(n, 2, 87) < 0.5) { const cx = x + 4 + Math.floor(hash(n, 3, 87) * (w - 8)); for (let k = 0; k < 3; k++) T.add(cx + k, CY + 1 + k, -1.3); }   // a chipped arris
      x += w; });
    // the rail on the ridge and its spikes: square bars every 6, tall and short in turn, spear heads; two bent by a blow, one gone
    for (let i = 0; i < S; i++) { T.set(i, CY - 2, IR, 3.6); T.set(i, CY - 1, IR, 1.8); }
    for (let k = 0; k < S / 6.4; k++) { const sx = Math.round(k * 6.4) + 2, h = k % 2 ? 13 : 18, lean = k === 4 ? 1 : k === 13 ? -1 : 0, gone = k === 9;
      if (gone) { T.set(sx, CY - 3, IR, 3.4); T.set(sx + 1, CY - 3, IR, 2.4); continue; }
      const top = CY - 2 - h;
      for (let y = CY - 3; y > top + 4; y--) { const dx = lean && y < CY - 2 - h * 0.5 ? lean : 0; T.set(sx + dx, y, IR, 2.2); T.set(sx + dx + 1, y, IR, 3.8); }
      const hx = sx + lean, HD = [[0, 2, 4.4, 4.9], [-1, 4, 2.4, 4.4], [-1, 4, 2.0, 3.8], [0, 2, 2.2, 3.4]];   // the head: a leaf 4 wide over a collar
      T.set(hx, top, IR, 3.6); T.set(hx + 1, top, IR, 4.8);
      HD.forEach(([a, w, t0, t1], j) => { for (let i = 0; i < w; i++) T.set(hx + a + i, top + 1 + j, IR, i < w / 2 ? t0 : t1); });
      T.set(hx - 1, top + 5, IR, 2.6); T.set(hx, top + 5, IR, 3.0); T.set(hx + 1, top + 5, IR, 4.2); T.set(hx + 2, top + 5, IR, 3.0);
    }
    for (const sx of [14, 46, 78, 110]) { T.rect(sx, CY - 2, 3, 6, IR, (i, j) => 2.4 + (i === 2 ? 1 : 0) + (j === 0 ? 0.8 : 0)); for (let j = 4; j < 10; j++) { T.set(sx, CY + j, RU, 1.4 - (j > 7 ? 0.6 : 0)); T.set(sx + 1, CY + j, RU, 2.2 - (j > 7 ? 0.8 : 0)); } }
    return T.img();
  } },
];
