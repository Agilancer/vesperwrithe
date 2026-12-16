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
import { Tx, BAS, CYC, IR, RU, RIME, field, band3, fit, pvor, seedGrid, scatter, blocks, facets, stain, rime, chip, hash, wd, wrap, L, tnet, label, polyNet, netPaint, stoneFacets, stamp, line, clamp } from './_surfaces_kit.mjs';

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
      const lens = fit(S, (k, q) => 18 + Math.floor(q * 40), sd * 31 + c * 7, 12), tilt = hash(c, 7, sd) < 0.5 ? 0 : hash(c, 8, sd) < 0.5 ? 1 : -1;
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
    blocks(T, V, CYC, (i) => (i >= 13 ? 1.9 : [2.3, 2.7, 3.1][Math.floor(hash(i, 1, 23) * 3)]), {
      jw: 0.6, jt: 0.3, lit: 1.5, shade: 0.9, bev: 2.0, f: (x, y, i) => FC(x, y, i) + (G(x, y) < -0.6 ? -0.4 : 0) });
    for (const [x, y, l] of [[46, 70, 26], [100, 30, 22], [16, 4, 20]]) stain(T, x, y, l, 3, -0.7, y);
    return T.img();
  } },

  // 3. the switchback's retaining wall, built the old way in herringbone: thin basalt slabs set on edge and leaning, each course the
  //    other way to the one under it, a levelling course of long flat stones every two; a blind relieving arch of warm grey voussoirs
  //    over a bay set back in shadow, a footing course of long blocks under it with a weep hole draining the bay
  { k: 'ap_revetment_arches', title: 'Herringbone basalt revetment with a relieving arch and weep holes', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 2.6), SP = 64, FOOT = 116;
    const plan = []; for (let g = 0; g < 4; g++) plan.push(['L', 5], ['H', 12, g % 2 ? 1 : -1], ['H', 12, g % 2 ? -1 : 1]);
    let y0 = 0;
    plan.forEach(([kind, h, s], c) => {
      if (kind === 'L') { const ls = fit(S, (k, q) => 14 + Math.floor(q * 24), 300 + c, 8); let x = Math.floor(hash(c, 1, 301) * 20);   // the levelling course
        ls.forEach((w, n) => { const b = [2.3, 2.7, 3.1][Math.floor(hash(n, c, 302) * 3)];
          for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === h - 1 || i === 0) t = 0.7; else if (j === 0) t = b + 1.2; else if (i === w - 1) t += 0.6; else if (j === h - 2) t -= 0.4; T.set(x + i, y0 + j, BAS, t); }
          x += w; });
      } else {   // slabs on edge along u = x + s * j: a joint, the slab's low side (shaded when it faces down-left), its body, its high side
        const ws = fit(S, (k, q) => 4 + Math.floor(q * 3), 310 + c, 3), off = Math.floor(hash(c, 2, 311) * S), at = new Int16Array(S), pos = new Int16Array(S); let u = 0;
        ws.forEach((w, k) => { for (let p = 0; p < w; p++) { at[u + p] = k; pos[u + p] = p; } u += w; });
        const dl = s < 0 ? 1 : 0.35;   // a '\\' slab faces the moon on one side and away on the other; a '/' slab only a little
        for (let j = 0; j < h; j++) for (let x = 0; x < S; x++) { const uu = wrap(x + s * j + off, S), k = at[uu], p = pos[uu], w = ws[k], b = [2.2, 2.6, 3.0, 2.8][Math.floor(hash(k, c, 312) * 4)];
          let t = b; if (p === 0) t = 0.8; else if (p === 1) t -= 0.7 * dl; else if (p === w - 1) t += 1.1 * dl;
          if (j === 0) t = p === 0 ? 0.6 : t + 0.9; else if (j === h - 1) t = Math.min(t, 1.2);
          T.set(x, y0 + j, BAS, t); }
      }
      y0 += h;
    });
    for (const [cx, bw] of [[64, 76]]) {
      const r0 = bw / 2, r1 = r0 + 11, x0 = cx - r0;
      // the bay, set back: its slabs in shadow, darker still under the ring and down its right side (the pier there stands in the light)
      for (let y = SP - r0; y < FOOT; y++) for (let x = x0; x < x0 + bw; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - SP); if (y < SP && d >= r0) continue;
        T.add(x, y, -0.9); if ((y < SP && d > r0 - 3.5) || (y >= SP && y < SP + 3)) T.add(x, y, -0.9); if (x >= x0 + bw - 3) T.add(x, y, -0.8); if (x === x0) T.add(x, y, 0.8); }
      // the ring: voussoirs on radial joints, a keystone a hair proud, the extrados lit where it faces the moon
      const n = 17;
      for (let y = SP - r1 - 1; y < SP; y++) for (let x = cx - r1 - 1; x <= cx + r1 + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - SP, d = Math.hypot(dx, dy); if (d < r0 || d >= r1) continue;
        const a = Math.atan2(-dy, dx), u = (a / Math.PI) * n, vi = Math.min(n - 1, Math.floor(u)), fr = u - vi, key = vi === (n >> 1), na = (vi + 0.5) * Math.PI / n, lit = Math.cos(na) * L[0] - Math.sin(na) * L[1];
        let t = 3.9 + (hash(vi, cx, 55) - 0.5) * 0.9 + (key ? 0.6 : 0);
        if (fr < 0.07 || fr > 0.95) t = 0.6; else { if (d > r1 - 1.4) t += lit > 0.1 ? 1.3 : -0.5; else if (d < r0 + 1.3) t -= 1.1; if (fr > 0.82) t += 0.5; }
        T.set(x, y, CYC, t); }
      for (const sx of [x0 - 11, x0 + bw]) T.rect(sx, SP, 11, 5, CYC, (i, j) => 3.8 + (j === 0 ? 1.3 : 0) + (i === 10 ? 0.6 : 0) - (j === 4 ? 1.2 : 0) - (i === 0 ? 0.5 : 0));   // impost blocks
    }
    // the footing course: long warm blocks with a lit top, a weep hole at the foot of the bay and one in the pier, a wet stain under each
    const fl = fit(S, [30, 22, 36, 18, 22], 37, 10); let x = 3;
    fl.forEach((w, n) => { for (let j = 0; j < S - FOOT; j++) for (let i = 0; i < w; i++) T.set(x + i, FOOT + j, CYC, i === 0 ? 0.7 : 3.6 + (j === 0 ? 1.4 : j === 1 ? 0.6 : 0) + (i === w - 1 ? 0.6 : 0) - (j === S - FOOT - 1 ? 1.4 : 0) + (hash(n, 2, 38) - 0.5) * 0.8); x += w; });
    for (const cx of [64, 20]) { T.rect(cx - 2, FOOT + 4, 4, 4, BAS, (i, j) => (j === 0 ? 1.4 : 0.2)); stain(T, cx, FOOT + 8, 26, 4, -1.1, cx); }
    return T.img();
  } },

  // 4. the quarry face of the crag: benches cut flat and split into plates along drilled lines; every split edge keeps its row of half
  //    drill-holes; the faces broke in a few flat planes with rough hackle at their toes; one row was split only part way and the
  //    plug-and-feather irons are still in it
  { k: 'ap_quarry_face', title: 'Quarry face: split benches with half drill-holes and iron wedges', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 4.2), Y0 = 18;
    // the planes each plate broke in: a coarse power diagram over the whole face, read only as small tone steps
    const PV = pvor(S, scatter(S, 22, 20, 63)), FC = facets(PV, 1, 0, 1);
    [[0, 44], [44, 40], [84, 44]].forEach(([yb, h], bi) => { const y0 = yb + Y0;
      const cuts = fit(S, (k, q) => 28 + Math.floor(q * 30), bi * 7 + 1, 14); let x = Math.floor(hash(bi, 2, 61) * 30);
      cuts.forEach((w, n) => { const b = [3.8, 4.3, 4.7][Math.floor(hash(n, bi, 62) * 3)], back = hash(n, bi, 63) < 0.3;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const xx = x + i, yy = y0 + j, k = (((yy % S) + S) % S) * S + (((xx % S) + S) % S), pl = PV.id[k], pd = PV.d[k];
          let t = b + [-0.35, 0, 0.4][pl % 3]; if (pd < 1.6 && PV.nx[k] * L[0] + PV.ny[k] * L[1] > 0.3) t += 0.4;   // plane edges: a soft step, lit toward the moon
          if (j > h - 7) { const r = hash(Math.floor((xx + 50) / 3), Math.floor(yy / 2), 71); t += r < 0.3 ? -0.9 : r > 0.75 ? 0.6 : 0; }               // the rough toe where the plate snapped
          if (back) { t -= 1.1; if (j < 3) t = b - 2.2; if (i >= w - 3) t -= 0.9; }
          if (j === 0) t = 0.8; else if (j === 1 && !back) t = b + 1.5; else if (j === h - 1) t -= 0.6;
          if (i === 0) t = 0.9; else if (i === 1) t += 0.8;
          T.set(xx, yy, BAS, t); }
        for (let gx = 4 + (n % 2) * 3; gx < w - 5; gx += 9) { const gl = 8 + Math.floor(hash(gx, n, bi + 64) * 5);   // half drill-holes from the split edge down, a hand's breadth apart
          for (let j = 2; j < 2 + gl; j++) { const end = j === 1 + gl; T.set(x + gx, y0 + j, BAS, back ? 1.2 : 1.8); T.set(x + gx + 1, y0 + j, BAS, (back ? 2.2 : 3.0) + (end ? 0.6 : 0)); T.set(x + gx + 2, y0 + j, BAS, (back ? 3.4 : 5.4) - (end ? 1.2 : 0)); } }
        x += w; });
    });
    // the half-made split: a hairline crack, three holes with their plugs (wedges) between pairs of feathers still driven in, rust under them
    const CY = 44 + Y0 + 20;
    for (let i = 0; i < 38; i++) { const yy = CY + (i > 24 ? 1 : 0) - (i < 6 ? 1 : 0); T.set(64 + i, yy, BAS, 0.9); T.add(64 + i, yy + 1, 0.8); }
    for (const wx of [70, 82, 94]) { T.rect(wx - 1, CY - 5, 5, 2, IR, (i, j) => 2.6 + (j === 0 ? 1.6 : 0) + (i === 4 ? 0.6 : 0) - (i === 0 ? 0.6 : 0));   // the wedge's struck head
      T.rect(wx, CY - 3, 3, 3, IR, (i, j) => (i === 1 ? 3.6 : 1.6) - j * 0.3);                                                                // the wedge between its feathers
      T.rect(wx - 1, CY - 3, 1, 3, IR, 2.2); T.rect(wx + 3, CY - 3, 1, 3, IR, 4.0);
      T.rect(wx, CY + 2, 2, 4, RU, (i, j) => 1.3 - j * 0.3 + (i ? 0.3 : 0)); }
    stain(T, 20, 64, 26, 4, -0.8, 3); stain(T, 112, 106, 22, 3, -0.8, 9);
    return T.img();
  } },

  // 5. the switchback's parapet, ONE coping to the 256 tile: the wall under and over it is the road's own trapezoid work (courses of
  //    black basalt 20..28 tall whose head joints lean alternately left and right, the beds stepping a little at a head, every face
  //    pillowed: lit on its upper right shoulder, shaded on its lower left); a saddleback coping of warm grey stone carries an iron rail
  //    of spear-headed spikes pointing UP, rust weeping from the rail's straps
  { k: 'ap_spiked_parapet', title: 'Spiked parapet: an iron spike rail on a saddleback coping over pillowed trapezoid basalt', kind: 'wall', paint() {
    const S = 256, T = new Tx(S, BAS, 2.4), CY = 150;
    // courses 18..30 tall; each course's head joints lean alternately; the bed under a course steps up or down 2..5 at every one of
    //    its heads, so the stones of the course below sit notched into it (polygonal work, never a level ashlar bed)
    const hs = fit(S, (k, q) => 18 + Math.floor(q * 13), 81, 16), n = hs.length, y0s = []; let yy = 0; for (const h of hs) { y0s.push(yy); yy += h; }
    const heads = hs.map((h, c) => { const lens = fit(S, (k, q) => 20 + Math.floor(q * 22), 84 + c, 14); let x = Math.floor(hash(c, 1, 85) * 40); return lens.map((w, k) => { const r = [x, (k % 2 ? 1 : -1) * (4 + Math.floor(hash(k, c, 86) * 5))]; x += w; return r; }); });
    const beds = y0s.map((y0, c) => { const up = heads[(c - 1 + n) % n].map(([x, s]) => wrap(x + s, S)).sort((p, q) => p - q), pts = [];   // steps where the heads above land
      up.forEach((x, k) => { const d = k === up.length - 1 ? 0 : Math.round((hash(c, k, 83) - 0.5) * 9); pts.push([x, y0 + d]); });
      return pts; });
    const bedY = (c, x) => { const P = beds[((c % n) + n) % n], off = c >= n ? S : 0; x = wrap(x, S); let v = P[P.length - 1][1]; for (const [px, py] of P) if (x >= px) v = py; return v + off; };
    const lines = [];
    beds.forEach((P, c) => P.forEach(([x, y], k) => { const [x2] = P[(k + 1) % P.length], end = k === P.length - 1 ? x2 + S : x2, y2 = P[(k + 1) % P.length][1]; lines.push([[x, y], [end, y]]); lines.push([[end, y], [end, y2]]); }));
    hs.forEach((h, c) => heads[c].forEach(([x, s]) => lines.push([[x, bedY(c, x) - 1], [x + s, bedY(c + 1, x + s + 0.5) + 1]])));
    const N = tnet(S, lines, 6), id = label(N, 0.7);
    for (let k = 0; k < S * S; k++) { const x = k % S, y = (k / S) | 0, i = id[k]; if (i < 0) { T.set(x, y, BAS, 0.5); continue; }
      const dl = N.nx[k] * L[0] + N.ny[k] * L[1], d = N.d[k]; let t = [1.9, 2.3, 2.7][Math.floor(hash(i, 1, 87) * 3)];
      if (d < 1.7) t += dl > 0.3 ? 1.3 : dl < -0.3 ? -0.8 : 0; else if (d < 4.5) t += dl > 0.3 ? 0.5 : dl < -0.3 ? -0.4 : 0;   // the pillow: a lit shoulder, a shaded one
      T.set(x, y, BAS, t); }
    // the coping, 16 rows: the ridge, the weathered slope toward us (one lit plane), a hard arris, the upright face, the throat, the drip
    //    fillet and its shadow on the wall under it; stones 20..34 long with their ends showing
    const cl = fit(S, (k, q) => 20 + Math.floor(q * 15), 86, 12); let x = 9;
    const prof = (b) => [b + 2.2, b + 1.6, b + 1.6, b + 1.6, b + 1.2, b + 1.2, 1.4, b - 0.2, b - 0.2, b - 0.2, b - 0.4, b - 0.6, 0.6, b + 0.4, b - 1.0];
    cl.forEach((w, n) => { const b = [3.8, 4.2, 4.6][Math.floor(hash(n, 1, 87) * 3)], P = prof(b);
      for (let i = 0; i < w; i++) { P.forEach((t, j) => T.set(x + i, CY + j, CYC, i === 0 && j > 0 && j !== 6 ? 0.7 : t + (i === w - 1 && j > 0 && j < 12 && j !== 6 ? 0.6 : 0) + (i === 1 && j > 0 && j !== 6 ? -0.5 : 0)));
        T.set(x + i, CY + 15, BAS, 0.6); T.set(x + i, CY + 16, BAS, 1.1); T.add(x + i, CY + 17, -0.7); T.add(x + i, CY + 18, -0.4); }
      if (hash(n, 2, 87) < 0.6) { const cx = x + 4 + Math.floor(hash(n, 3, 87) * (w - 10)); for (let k = 0; k < 3; k++) for (let q = 0; q < 4 - k; q++) T.add(cx + q, CY + 7 + k, -1.2); T.add(cx, CY + 10, 0.6); T.add(cx + 1, CY + 10, 0.6); }
      x += w; });
    // the rail on the ridge: a flat bar leaded down by straps every 32; spikes every 8, tall and short in turn, each a square bar to a
    //    spear head with a collar; one bent by a blow, one snapped off at the rail
    for (let i = 0; i < S; i++) { T.set(i, CY - 3, IR, 4.0); T.set(i, CY - 2, IR, 2.8); T.set(i, CY - 1, IR, 1.4); }
    const HEAD = ['..X..', '.XXX.', 'XXXXX', 'XXXXX', '.XXX.', '..X..', '.XXX.'];
    for (let k = 0; k < S / 8; k++) { const sx = k * 8 + 4, h = k % 2 ? 16 : 21, lean = k === 5 || k === 22 ? 1 : 0, gone = k === 11 || k === 27;
      if (gone) { T.rect(sx, CY - 5, 2, 2, IR, (i, j) => (i ? 4.2 : 2.6)); continue; }
      const top = CY - 3 - h;
      for (let y = CY - 4; y > top + 6; y--) { const dx = lean && y < CY - 3 - h * 0.45 ? 1 : 0; T.set(sx + dx, y, IR, 2.0); T.set(sx + dx + 1, y, IR, 3.8); }
      HEAD.forEach((row, j) => { for (let i = 0; i < 5; i++) if (row[i] === 'X') T.set(sx - 2 + lean + i, top + j, IR, j === 6 ? (i < 2 ? 2.2 : 3.6) : i < 2 ? 2.2 + (j < 2 ? 0.6 : 0) : i === 2 ? 4.4 : 3.6 + (j < 3 ? 0.8 : 0)); });
    }
    for (const sx of [14, 46, 78, 110, 142, 174, 206, 238]) { T.rect(sx, CY - 3, 3, 7, IR, (i, j) => 2.4 + (i === 2 ? 1 : 0) + (j === 0 ? 0.8 : 0) - (j === 6 ? 1 : 0)); for (let j = 4; j < 11; j++) { T.set(sx, CY + j, RU, 1.0 - (j > 8 ? 0.5 : 0)); T.set(sx + 1, CY + j, RU, 1.6 - (j > 8 ? 0.6 : 0)); } }
    return T.img();
  } },
];
