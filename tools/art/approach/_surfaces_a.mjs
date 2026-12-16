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
import { Tx, BAS, CYC, IR, RU, RIME, field, band3, fit, pvor, seedGrid, blocks, prisms, stain, rime, chip, line, hash, wd, wrap, L } from './_surfaces_kit.mjs';

export const ITEMS = [
  // 1. columnar basalt: the crag the road is cut into
  { k: 'ap_basalt_columns', title: 'Columnar basalt: faceted prisms, cup joints, segments fallen out', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 3.5), ws = fit(S, (k, q) => 10 + Math.floor(q * 8), 17), sd = 7;
    let x0 = 0; const lips = [];
    ws.forEach((w, c) => {
      const b = [3.1, 3.6, 4.1][Math.floor(hash(c, 1, sd) * 3)], fl = Math.max(2, Math.round(w * 0.2)), fr = Math.max(2, Math.round(w * 0.26));
      const lens = fit(S, (k, q) => 13 + Math.floor(q * 30), sd * 31 + c * 7, 9), ys = []; let y = Math.floor(hash(c, 2, sd) * S); for (const h of lens) { ys.push(y); y += h; }
      const cup = lens.map((h, s) => (hash(c, s, sd + 9) < 0.5 ? 1 : -1));
      const bump = (i) => { const u = (i - w / 2) / (w / 2); return Math.round((w > 13 ? 1.6 : 1.1) * (1 - u * u)); };
      for (let i = 0; i < w; i++) {
        const x = x0 + i;
        lens.forEach((h, s) => {
          const ya = ys[s] - cup[s] * bump(i), yb = ys[s] + h - cup[(s + 1) % lens.length] * bump(i), off = (hash(c, s, sd + 3) - 0.5) * 0.8, gone = hash(c, s, sd + 4) < 0.07 && h > 14;
          for (let y = ya; y < yb; y++) { const j = y - ya, hh = yb - ya; let t;
            if (i === 0) t = 0.6; else if (j === 0) t = 0.8;
            else { t = i <= fl ? b - 1.1 : i >= w - fr ? b + (i === w - fr && (y + c * 5) % 13 < 9 ? 1.9 : 1.0) : b;
              if (j === 1 && i > 1) t += 1.0; if (j === hh - 1) t -= 0.7; t += off;
              if (gone) { t = b - 1.7; if (j >= hh - 3) t = b + 1.3 - (j === hh - 1 ? 0.9 : 0); else if (j < 4) t = b - 2.4; if (i >= w - 3 && j < hh - 3) t = b - 2.5; if (i === 1 && j >= 4 && j < hh - 3) t = b + 0.5; } }
            T.set(x, y, BAS, t); }
          if (gone && i === 2) lips.push([x0 + 2, ys[s] + h - 4, w - 5]);
        });
      }
      x0 += w;
    });
    for (const [x, y, w] of lips) rime(T, x, y + 1, Math.min(w, 7), 0.9);                       // frost lying on the floor of each hole
    for (const [x, y, l] of [[22, 30, 34], [70, 84, 30], [104, 8, 26]]) stain(T, x, y, l, 3, -0.9, x);   // seep from the joints, running down
    return T.img();
  } },

  // 2. cyclopean polygonal masonry: huge blocks fitted tight without mortar, no courses at all
  { k: 'ap_cyclopean_polygons', title: 'Cyclopean polygonal masonry: huge many-sided blocks fitted dry', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, CYC, 4.5);
    const seeds = seedGrid(S, 32, 30, 21, 0.85, (k, q) => (q < 0.25 ? -60 : q > 0.75 ? 220 : 60));
    for (const [x, y] of [[14, 50], [58, 100], [96, 22], [40, 8], [118, 76], [76, 60]]) seeds.push({ x, y, w: -140 });   // the small chinking stones
    const V = pvor(S, seeds), F = field(44, S, 6, 4), G = field(45, S, 4, 2);
    blocks(T, V, CYC, (i) => [4.1, 4.6, 5.1][Math.floor(hash(i, 1, 21) * 3)] - (V.seeds[i].w < -100 ? 0.4 : 0), {
      jw: 0.6, jt: 0.5, lit: 1.7, shade: 1.2, bev: 2.4, pillow: 0.45,
      f: (x, y, i) => 0.4 * band3(F(x + i * 37, y + i * 53), -0.35, 0.4) + (G(x, y) < -0.55 ? -0.4 : 0) });
    // corner chips where blocks were knocked in the setting, a wet weep under two joints
    for (const [x, y] of [[30, 40], [88, 92], [108, 12], [12, 112]]) chip(T, x, y, 4, 3, -1.3);
    for (const [x, y, l] of [[46, 70, 28], [100, 30, 22]]) stain(T, x, y, l, 3, -0.8, y);
    return T.img();
  } },

  // 3. the switchback's retaining wall: coursed basalt rubble, two blind relieving arches of warm grey voussoirs over set-back infill, weep holes at the foot
  { k: 'ap_revetment_arches', title: 'Rubble revetment with blind relieving arches and weep holes', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 3.4), F = field(51, S, 5, 4);
    // coursed rubble: courses 8..12, stones 9..22 long, each with its own rough face; the mortar a dark lime-grey
    const rows = fit(S, [10, 9, 12, 8, 11, 10, 9, 11, 10, 12, 9, 10, 7], 5, 7); let y = 0;
    rows.forEach((h, r) => { const lens = fit(S, (k, q) => 9 + Math.floor(q * 14), r * 13 + 3, 6); let x = Math.floor(hash(r, 4, 51) * 12);
      lens.forEach((w, n) => { const b = [3.0, 3.5, 4.0][Math.floor(hash(n, r, 52) * 3)], dip = Math.floor(hash(n, r, 53) * 2);
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t;
          if (i === 0 || j === h - 1 || (j === 0 && dip && (i < 2 || i > w - 3))) t = 1.2;
          else { t = b + (j === 0 || (j === 1 && dip) ? 1.1 : 0) + (i === w - 1 ? 0.7 : 0) - (j === h - 2 ? 0.6 : 0) + 0.45 * band3(F(x + i + n * 29, y + j), -0.3, 0.45); }
          T.set(x + i, y + j, BAS, t); }
        x += w; });
      y += h; });
    // two arches of unequal span: the ring of long warm voussoirs with a keystone, the infill under it set back in small dark stones
    for (const [cx, r0, r1, spring] of [[32, 18, 27, 70], [96, 22, 32, 74]]) {
      for (let yy = spring - r1 - 1; yy <= spring + 2; yy++) for (let xx = cx - r1 - 1; xx <= cx + r1 + 1; xx++) {
        const dx = xx + 0.5 - cx, dy = yy + 0.5 - spring, d = Math.hypot(dx, dy);
        if (yy < spring && d < r0) { // the tympanum: small squared stones set back a hand's breadth, in the ring's shadow under the intrados
          const cr = Math.floor((yy - (spring - r0)) / 5), cc = Math.floor((xx + (cr % 2) * 3) / 6), j = (yy - (spring - r0)) % 5, i = (xx + (cr % 2) * 3) % 6;
          let t = 2.4 + (hash(cc, cr, cx) < 0.4 ? -0.3 : 0.3); if (j === 4 || i === 0) t = 0.9; else if (j === 0) t += 0.6;
          if (d > r0 - 3) t -= 1.1; if (d > r0 - 1.5) t = 0.6;
          T.set(xx, yy, BAS, t);
        } else if (yy < spring && d >= r0 && d < r1) { // the ring: voussoirs cut on radial joints, the keystone wider and proud
          const a = Math.atan2(-dy, dx), n = Math.round(((r0 + r1) * Math.PI) / 2 / 7), u = (a / Math.PI) * n, vi = Math.floor(u), fr = u - vi, key = vi === Math.floor(n / 2);
          const nxv = Math.cos((vi + 0.5) * Math.PI / n), nyv = -Math.sin((vi + 0.5) * Math.PI / n), lit = nxv * L[0] + nyv * L[1];
          let t = 4.6 + (hash(vi, cx, 55) - 0.5) * 0.8 + (key ? 0.5 : 0);
          if ((fr < 0.09 || fr > 0.93) && !(key && false)) t = 0.7;
          else { if (d > r1 - 1.3) t += lit > 0 ? 1.4 : -0.6; else if (d < r0 + 1.2) t -= 1.0; if (fr > 0.8) t += 0.6; }
          T.set(xx, yy, CYC, t);
        }
      }
      // the impost blocks the arch springs from
      for (const sx of [cx - r1 - 2, cx + r0 - 1]) T.rect(sx, spring, r1 - r0 + 3, 5, CYC, (i, j) => 4.4 + (j === 0 ? 1.3 : 0) + (i === r1 - r0 + 2 ? 0.7 : 0) - (j === 4 ? 1.3 : 0) - (i === 0 ? 0.5 : 0));
      // a weep hole under the bay, and the dark wet stain it leaves
      T.rect(cx - 1, spring + 22, 4, 3, BAS, (i, j) => (j === 0 ? 1.4 : 0.2)); T.rect(cx - 1, spring + 25, 4, 1, BAS, 4.6);
      stain(T, cx + 1, spring + 26, 22, 4, -1.1, cx);
    }
    return T.img();
  } },

  // 4. the quarry face of the crag: benches cut flat, split lines, the half drill-holes of plug-and-feather work, one row with its wedges left in
  { k: 'ap_quarry_face', title: 'Quarry face: split benches with half drill-holes and iron wedges', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 4.0), F = field(61, S, 5, 3);
    const benches = [[0, 44], [44, 40], [84, 44]];
    benches.forEach(([y0, h], bi) => {
      const cuts = fit(S, (k, q) => 26 + Math.floor(q * 30), bi * 7 + 1, 14); let x = Math.floor(hash(bi, 2, 61) * 30);
      cuts.forEach((w, n) => { const b = [3.7, 4.2, 4.6][Math.floor(hash(n, bi, 62) * 3)], back = hash(n, bi, 63) < 0.3;   // a plate taken out deeper than its neighbours
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + 0.4 * band3(F(x + i, y0 + j), -0.4, 0.5);
          if (back) { t -= 1.0; if (j < 3) t = b - 2.1; if (i >= w - 3) t -= 0.9; }
          if (j === 0) t = 0.8; else if (j === 1) t = back ? t : b + 1.5; else if (j === h - 1) t -= 0.5;
          if (i === 0) t = 1.0; else if (i === 1) t += 0.9;
          T.set(x + i, y0 + j, BAS, t); }
        // the half drill-holes hanging from the split line along the plate's top: a groove, dark in, lit on its right lip
        for (let gx = 4 + (n % 2) * 2; gx < w - 3; gx += 6) { const gl = 7 + Math.floor(hash(gx, n, bi + 64) * 4); for (let j = 2; j < 2 + gl; j++) { T.set(x + gx, y0 + j, BAS, back ? 1.1 : 2.0); T.set(x + gx + 1, y0 + j, BAS, (back ? 3.2 : 5.0) - (j === 1 + gl ? 1 : 0)); } }
        // chisel striations in a patch: short diagonal cuts, three or four together
        if (!back && hash(n, bi, 65) < 0.6) { const px = x + 6 + Math.floor(hash(n, bi, 66) * (w - 16)), py = y0 + 16 + Math.floor(hash(n, bi, 67) * (h - 26));
          for (let s = 0; s < 4; s++) for (let k = 0; k < 4; k++) { T.add(px + s * 3 + k, py + k, -1.1); T.add(px + s * 3 + k + 1, py + k, 0.6); } }
        x += w; });
    });
    // a row split part way: a hairline crack across a plate, three drilled holes with iron wedges (plug and feathers) still driven in
    for (let i = 0; i < 34; i++) { T.set(70 + i, 64 + (i > 20 ? 1 : 0), BAS, 1.2); T.add(70 + i, 65 + (i > 20 ? 1 : 0), 0.8); }
    for (const wx of [76, 86, 96]) { T.rect(wx, 61, 3, 3, IR, (i, j) => 2.6 + (j === 0 ? 1.4 : 0) + (i === 2 ? 0.6 : 0) - (i === 0 ? 0.6 : 0)); T.rect(wx - 1, 64, 5, 2, IR, (i, j) => 1.6 + (j === 0 ? 1 : 0)); T.rect(wx, 66, 3, 3, RU, (i, j) => 1.6 - j * 0.3); }
    stain(T, 20, 46, 24, 4, -0.8, 3); stain(T, 112, 88, 20, 3, -0.8, 9);
    return T.img();
  } },

  // 5. a tier of the switchback's parapet: snecked basalt rubble under a saddleback coping set with iron spikes, rust weeping from their sockets
  { k: 'ap_spiked_parapet', title: 'Spiked parapet: iron spikes in a saddleback coping over snecked rubble', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 3.4), F = field(71, S, 5, 4), CY = 56;
    // snecked rubble on a 16-row module: a riser (one tall stone), two levellers, or a leveller over a sneck and a short stone
    for (let m = 0; m < S / 16; m++) { const cols = fit(S, (k, q) => 10 + Math.floor(q * 14), m * 11 + 2, 8); let x = Math.floor(hash(m, 3, 71) * 16) + (m % 2) * 7;
      cols.forEach((w, n) => { const kind = Math.floor(hash(n, m, 72) * 3), y0 = m * 16, far = y0 < CY;   // the tier above sits further back: a shade darker
        const stone = (sx, sy, sw, sh, b) => { for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) { let t = (i === 0 || j === sh - 1) ? 1.1 : b + (j === 0 ? 1.0 : 0) + (i === sw - 1 ? 0.7 : 0) - (j === sh - 2 ? 0.5 : 0) + 0.4 * band3(F(sx + i + n * 13, sy + j), -0.3, 0.45); T.set(sx + i, sy + j, BAS, t - (far ? 0.5 : 0)); } };
        const b = [3.1, 3.6, 4.1][Math.floor(hash(n, m, 73) * 3)];
        if (kind === 0) stone(x, y0, w, 16, b);
        else if (kind === 1) { stone(x, y0, w, 8, b); stone(x, y0 + 8, w, 8, [3.1, 3.6, 4.1][Math.floor(hash(n, m, 74) * 3)]); }
        else { stone(x, y0, w, 9, b); const sw = Math.min(5, w - 4); stone(x, y0 + 9, sw, 7, b - 0.5); stone(x + sw, y0 + 9, w - sw, 7, b + 0.4); }
        x += w; }); }
    // the coping: saddleback stones 18..30 long, lit along the ridge, a drip throated under its lip, its shadow on the wall below
    const cl = fit(S, (k, q) => 18 + Math.floor(q * 13), 75, 10); let x = 6;
    cl.forEach((w, n) => { const b = [4.6, 5.0, 5.4][Math.floor(hash(n, 1, 76) * 3)];
      for (let i = 0; i < w; i++) { const xx = x + i, edge = i === 0; const col = [b + 1.6, b + 1.0, b + 0.3, b, b - 0.2, b - 0.5, b + 0.9, b - 1.6];
        col.forEach((t, j) => T.set(xx, CY + j, CYC, edge ? 0.8 : t + (i === w - 1 && j < 6 ? 0.5 : 0)));
        T.set(xx, CY + 8, BAS, 0.9); T.set(xx, CY + 9, BAS, 1.6); T.add(xx, CY + 10, -0.8); }
      x += w; });
    // the spikes: square iron bars leaded into the coping every 8, leaf heads, some bent by a blow, one snapped; rust weeping down
    for (let k = 0; k < S / 8; k++) { const sx = k * 8 + 3, h = 11 + Math.floor(hash(k, 1, 77) * 4), lean = hash(k, 2, 77) < 0.15 ? 1 : hash(k, 2, 77) > 0.9 ? -1 : 0, snapped = k === 5 || k === 12;
      const top = CY - (snapped ? 5 : h);
      for (let y = CY - 1; y > top + (snapped ? 0 : 3); y--) { const dx = lean && y < CY - h * 0.5 ? lean : 0; T.set(sx + dx, y, IR, 2.0); T.set(sx + dx + 1, y, IR, 3.4); }
      if (snapped) { T.set(sx, top, IR, 3.6); T.set(sx + 1, top, IR, 2.4); }
      else { const hx = sx + lean; T.set(hx, top, IR, 4.0); T.set(hx + 1, top, IR, 4.8); T.set(hx - 1, top + 1, IR, 2.4); T.set(hx, top + 1, IR, 3.4); T.set(hx + 1, top + 1, IR, 4.6); T.set(hx + 2, top + 1, IR, 3.8);
        T.set(hx - 1, top + 2, IR, 2.0); T.set(hx, top + 2, IR, 3.0); T.set(hx + 1, top + 2, IR, 4.0); T.set(hx + 2, top + 2, IR, 3.2); T.set(hx, top + 3, IR, 2.2); T.set(hx + 1, top + 3, IR, 3.4); }
      T.rect(sx - 1, CY, 4, 1, IR, (i) => 2.4 + (i === 3 ? 1 : 0));                             // the lead socket
      if (hash(k, 3, 77) < 0.6) { const rl = 3 + Math.floor(hash(k, 4, 77) * 4); for (let j = 1; j < 1 + rl; j++) { T.set(sx, CY + j, RU, 1.6 - (j > rl - 1 ? 0.6 : 0)); T.set(sx + 1, CY + j, RU, 2.2 - (j > rl - 1 ? 0.6 : 0)); } }
    }
    for (const [x2, y2] of [[30, 68], [86, 70]]) stain(T, x2, y2, 30, 3, -0.8, x2);
    return T.img();
  } },
];
