// The Drowned Aqueduct's kinds of ledge (see ../plats.mjs): the walks and spans of the castle's waterworks. A coping
// gone to weed, a run of the aqueduct's own little arches (the tide bell hung in the middle one), an iron sluice grating
// on chains, a boardwalk on rotted piles, a great iron main, an oak sluice beam with its rack and handwheel, a lintel
// with a fish-head spout, a lattice girder on chains with a lantern under it, a slab hung with lime, and a wooden flume
// on stone corbels. Grey stone, moss, oak, iron, bronze and water, the ramps of the area's tileset (tools/art/tiles.mjs
// TH.aqueduct). One light, upper right. Every middle tile is the same picture, so any run lays seam-safe; anything
// special stands in the end tiles, the centre tile of an odd run, or the one-tile piece, inside its own 16 px.
import { Img, Shape, render, sphere, bellG, idx, E, Z, hash, box, cyl, slab, fin } from './_kit.mjs';
import { HERO as HP } from '../palette.mjs';

export const chain = E.iron;

const Bn = Z.bone, St = E.stone, Gr = E.grass, Lf = E.leaf, W = E.water, GL = E.glass, I = E.iron, Wd = E.wood, Bz = E.bronze, VG = E.verdigris, Rs = HP.rust, OL = St[0];
// the role of tile t in a run of n, as src/world.js lays them: s (alone), l, r, c (the middle of an odd run), m
const role = (n, t) => (n === 1 ? 's' : t === 0 ? 'l' : t === n - 1 ? 'r' : n % 2 && t === (n - 1) / 2 ? 'c' : 'm');
const tiles = (n, f) => { for (let t = 0; t < n; t++) f(t * 16, role(n, t), t); };
const drip = (img, x, y) => { img.px(x, y, GL[3]); img.px(x, y + 1, GL[4]); };
// a two-pixel strand hanging from (x, y0), `len` long, left column in the shade, its tip a step darker
const strand = (img, x, y0, len, R, b) => { for (let j = 0; j < len; j++) { const tip = j >= len - 2; img.px(x, y0 + j, idx(R, b - 1 - (tip ? 1 : 0))); if (j < len - 1) img.px(x + 1, y0 + j, idx(R, b + (j < 2 ? 1 : 0) - (tip ? 1 : 0))); } };
// a stalactite of lime: w wide at the top, `len` long, lit on its east side, tapering to a point
const lime = (img, x, y0, w, len) => { for (let j = 0; j < len; j++) { const hw = (w / 2) * (1 - j / len); for (let i = Math.round(-hw); i < Math.round(hw) || (i === 0 && j < len); i++) { const u = (i + hw) / Math.max(1, 2 * hw); img.px(x + i, y0 + j, u > 0.6 ? Bn[2] : u > 0.25 ? Bn[1] : St[4]); if (hw < 0.6) break; } } };
// a stepped stone corbel under a ledge's end, its foot cut to a point
const corbel = (img, W, x0, y0, rows) => { const sh = new Shape(W, y0 + rows.length * 2 + 1); rows.forEach(([dx, w], k) => sh.rect(x0 + dx, y0 + k * 2, w, 2, 1)); render(img, sh, { 1: box(St, 4, { hi: 1 }) }); };

export default () => {
  const kinds = [];

  // 1. a coping of the old channel, gone to weed: a moss lip, weed let down from under it, a bead at the longest strand
  kinds.push({ k: 'coping', h: 17, run(n) { const W0 = n * 16, img = new Img(W0, 17);
    slab(img, n, [5, 5, 4, 3, 3, 1], St, (x, y) => (y === 3 && x % 16 === 9 ? -2 : y === 4 && x % 16 === 9 ? -1 : 0));
    for (let x = 0; x < W0; x++) { img.px(x, 0, Gr[4]); if ((x % 16) % 5 < 3) img.px(x, 1, Gr[3]); }
    for (const e of [0, 1]) { const X = (i) => (e ? W0 - 1 - i : i); img.d[5 * W0 + X(0)] = 0; img.d[5 * W0 + X(1)] = 0; img.d[4 * W0 + X(0)] = 0; }   // the corners worn round
    tiles(n, (x0, r) => { const L = r === 'm' ? [6, 9, 4] : r === 'c' || r === 's' ? [8, 11, 6] : r === 'l' ? [5, 7, 9] : [9, 6, 4];
      [[2, L[0]], [7, L[1]], [12, L[2]]].forEach(([dx, len], k) => { if ((r === 'l' && dx < 3) || (r === 'r' && dx > 11)) return; strand(img, x0 + dx, 6, len, Gr, k === 1 ? 3 : 2); });
      if (r === 'c' || r === 's') drip(img, x0 + 8, 6 + L[1]); });
    return fin(img, OL); } });

  // 2. a run of the aqueduct's own arcade: an arch to every tile on piers shared across the seams, the tide bell in the
  // middle one, the end piers broad and corbelled off
  kinds.push({ k: 'arcade', h: 24, run(n) { const W0 = n * 16, img = new Img(W0, 24);
    slab(img, n, [6, 5, 4, 3], St);
    tiles(n, (x0, r) => { const lo = r === 'l' || r === 's' ? 4 : 2, hi = r === 'r' || r === 's' ? 11 : 13, cx = (lo + hi + 1) / 2, rad = (hi - lo + 1) / 2;
      for (let y = 4; y < 24; y++) for (let lx = 0; lx < 16; lx++) { const x = x0 + lx, dx = lx + 0.5 - cx, spring = 12, d = Math.hypot(dx, Math.max(0, spring - (y + 0.5)));
        const open = y + 0.5 < spring ? d < rad - 0.2 && lx >= lo && lx <= hi : Math.abs(dx) < rad - 0.2;
        // the pier: what is left either side of the opening below the springing; it ends in a corbel
        const pierL = lx < lo, pierR = lx > hi;
        if (open) continue;
        if (y + 0.5 >= spring) { const endL = (r === 'l' || r === 's') && pierL, endR = (r === 'r' || r === 's') && pierR;
          if (endL || endR) { const w = y < 19 ? 4 : y < 21 ? 3 : y < 23 ? 2 : 1, o = endL ? lx : 15 - lx; if (o >= w) continue; img.px(x, y, St[o === w - 1 ? (endL ? 4 : 2) : o === 0 ? (endL ? 2 : 4) : 3]); continue; }   // a broad end pier, corbelled off
          const hw = y < 21 ? 2 : y < 23 ? 1 : 0; if (!(lx < hw || 15 - lx < hw)) continue;                                                            // a shared pier, coming to a point at the seam
          img.px(x, y, St[lx === 15 ? 2 : lx === 0 ? 3 : lx === 1 ? 4 : 3]); continue; }
        const v = d - (rad - 0.2);
        if (v < 2) { const a = Math.atan2(spring - (y + 0.5), dx), seg = Math.floor((a / Math.PI) * 7); img.px(x, y, (Math.abs((a / Math.PI) * 7 - Math.round((a / Math.PI) * 7)) < 0.12 && v > 0.5) ? St[2] : St[v < 1 ? (dx > 0 ? 5 : 4) : seg % 2 ? 4 : 5]); }   // the voussoirs
        else img.px(x, y, St[(y - 4) % 4 === 3 ? 2 : 3]); }                                                                                  // the spandrel, coursed
      const kx = x0 + Math.floor(cx); for (let y = 4; y < 7; y++) { img.px(kx - 1, y, St[5]); img.px(kx, y, St[6]); }                     // the keystone
      if (r === 'c' || r === 's') { for (let y = 7; y < 10; y++) img.px(kx, y, I[y === 7 ? 4 : 3]); bellG(img, kx, 10, Bz, 3); img.px(kx - 2, 14, VG[1]); img.px(kx - 2, 15, VG[1]); img.px(kx - 1, 15, VG[0]); } });
    return fin(img, OL); } });

  // 3. an iron sluice grating hung from the vault: a riveted frame, bars to every half tile, their feet sharpened
  kinds.push({ k: 'grating', h: 14, chain: true, run(n) { const W0 = n * 16, img = new Img(W0, 14);
    for (let x = 0; x < W0; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[4]); img.px(x, 2, I[3]); img.px(x, 3, I[1]); img.px(x, 8, I[x % 8 === 3 ? 4 : 3]); img.px(x, 9, I[1]); }   // the head and the lower rail
    for (let x = 0; x < W0; x++) { const lx = x % 8; if (lx < 2 || lx > 4) continue; for (let y = 4; y < 13; y++) { if (y === 8 || y === 9) continue; const tip = y >= 11; if (tip && lx !== 3) continue; img.px(x, y, lx === 4 ? I[tip ? 3 : 4] : lx === 3 ? I[3] : I[2]); } }
    for (let x = 0; x < W0; x++) if (x % 8 === 6 && x > 0 && x < W0 - 1) { img.px(x, 1, I[5]); img.px(x + 1, 1, I[2]); }   // rivets in the head
    for (const e of [0, 1]) for (let y = 0; y < 4; y++) img.px(e ? W0 - 1 : 0, y, I[e ? 4 : 2]);
    tiles(n, (x0, r) => { if (r === 'c' || r === 's') drip(img, x0 + 11, 12); });
    return fin(img, OL); } });

  // 4. a boardwalk of oak: the plank ends over a stringer, a pile under every tile, rotted off where the water stood
  kinds.push({ k: 'boardwalk', h: 20, run(n) { const W0 = n * 16, img = new Img(W0, 20);
    for (let x = 0; x < W0; x++) { const lx = x % 16, seam = lx % 4 === 3; img.px(x, 0, Wd[5]); img.px(x, 1, seam ? Wd[2] : Wd[4]); img.px(x, 2, seam ? Wd[1] : Wd[3]);
      for (let y = 3; y < 7; y++) img.px(x, y, Wd[y === 3 ? 4 : y === 6 ? 1 : (lx === 10 || lx === 11) && y === 4 ? 2 : 3]); }
    for (const e of [0, 1]) for (let y = 1; y < 7; y++) img.px(e ? W0 - 1 : 0, y, Wd[e ? 4 : 2]);
    tiles(n, (x0, r, t) => { const len = r === 'm' ? 9 : r === 'c' || r === 's' ? 12 : 11, px0 = x0 + 6;
      for (let y = 7; y < 7 + len; y++) { const rot = y >= 7 + len - 3, wet = y >= 12; for (let i = 0; i < 3; i++) { if (rot && ((y - (7 + len - 3)) > (i === 1 ? 1 : 0))) continue; img.px(px0 + i, y, Wd[(i === 2 ? 3 : i === 1 ? 2 : 1) - (wet ? 1 : 0) + (wet && i === 2 ? 0 : 0)]); } }
      for (let i = 0; i < 3; i++) { img.px(px0 + i, 12, Gr[i === 2 ? 3 : 2]); img.px(px0 + i, 13, Gr[i === 2 ? 2 : 1]); }                    // the weed at the old waterline
      img.px(px0 + 1, 4, I[4]); img.px(px0 + 2, 4, I[2]);                                                                              // a bolt through the stringer into the pile
      if (r === 'l' || r === 'r') for (let k = 0; k < 5; k++) { const x = r === 'l' ? x0 + 1 + k : x0 + 14 - k, y = 7 + k; img.px(x, y, Wd[r === 'l' ? 3 : 2]); img.px(r === 'l' ? x + 1 : x - 1, y, Wd[r === 'l' ? 2 : 3]); }   });   // a knee brace from the stringer's end to the pile
    return fin(img, OL); } });

  // 5. a great iron main: banded round from the crown, flanged at every seam with its bolts, a weeping joint in the
  // middle, a bracket at each end and the open bore of its east end dribbling
  kinds.push({ k: 'main', h: 15, run(n) { const W0 = n * 16, img = new Img(W0, 15), RB = [5, 5, 4, 4, 3, 3, 3, 2, 2, 1, 1];
    for (let x = 0; x < W0; x++) RB.forEach((t, y) => img.px(x, y, I[t]));
    tiles(n, (x0, r) => { for (const fx of r === 'l' || r === 's' ? [0, 1, 14, 15] : r === 'r' ? [0, 1] : [0, 1, 14, 15]) { if ((r === 'r' || r === 's') && fx >= 14 && r !== 's') continue;
        for (let y = 0; y < 13; y++) img.px(x0 + fx, y, I[y === 0 ? 5 : y === 12 ? 1 : y > 9 ? 2 : fx === 1 || fx === 15 ? 4 : 3]); }
      for (const fx of [0, 14]) for (const y of [3, 8]) if (!((r === 'r' || r === 's') && fx === 14 && r !== 's')) { img.px(x0 + fx, y, I[5]); img.px(x0 + fx + 1, y, I[5]); img.px(x0 + fx, y + 1, I[1]); img.px(x0 + fx + 1, y + 1, I[1]); }
      if (r === 'm') { for (const [dx, dy] of [[5, 4], [10, 7]]) { img.px(x0 + dx, dy, Rs[1]); img.px(x0 + dx + 1, dy, Rs[1]); img.px(x0 + dx, dy + 1, Rs[0]); img.px(x0 + dx + 1, dy + 1, Rs[0]); } }
      if (r === 'c' || r === 's') { for (let y = 1; y < 12; y++) { img.px(x0 + 7, y, I[y > 9 ? 2 : 3]); img.px(x0 + 8, y, I[y > 9 ? 2 : 4]); } img.px(x0 + 7, 5, Rs[1]); img.px(x0 + 8, 5, Rs[1]); img.px(x0 + 7, 6, Rs[0]); img.px(x0 + 8, 6, Rs[0]); for (let j = 0; j < 3; j++) { img.px(x0 + 7, 11 + j, VG[j ? 1 : 2]); img.px(x0 + 8, 11 + j, VG[1]); } drip(img, x0 + 8, 13); }
      if (r === 'r') { for (let y = 2; y < 10; y++) for (let lx = 13; lx < 16; lx++) img.px(x0 + lx, y, lx === 15 ? I[y < 4 ? 3 : 2] : y < 4 || y > 7 ? I[lx === 13 ? 4 : 3] : I[0]); drip(img, x0 + 14, 11); drip(img, x0 + 13, 13); } });
    return fin(img, OL); } });

  // 6. an oak sluice beam: two boards strapped with iron, the toothed rack let down at its ends, the handwheel that
  // winds it hung under the middle
  kinds.push({ k: 'sluice', h: 21, run(n) { const W0 = n * 16, img = new Img(W0, 21);
    slab(img, n, [5, 4, 3, 3, 1, 4, 3, 3, 2, 1], Wd, (x, y) => (y > 0 && y !== 4 && y !== 9 && hash((x % 16) >> 2, y, 7) < 0.18 ? -1 : 0));
    tiles(n, (x0, r) => { const sx = x0 + 6; for (let y = 1; y < 10; y++) { img.px(sx, y, I[2]); img.px(sx + 1, y, I[3]); img.px(sx + 2, y, I[4]); }
      for (const y of [2, 6]) { img.px(sx + 1, y, I[5]); img.px(sx + 1, y + 1, I[1]); }
      if (r === 'l' || r === 'r') { const rx = r === 'l' ? x0 + 2 : x0 + 11; for (let y = 10; y < 20; y++) { img.px(rx, y, I[2]); img.px(rx + 1, y, I[3]); if (y % 3 === 1) { img.px(rx + 2, y, I[4]); img.px(rx + 3, y, I[3]); } }
        img.px(rx, 20, I[1]); img.px(rx + 1, 20, I[2]); }
      if (r === 'c' || r === 's') { const cx = x0 + 8, cy = 15; for (let y = 10; y < 12; y++) { img.px(cx - 1, y, I[3]); img.px(cx, y, I[4]); }
        for (let y = cy - 6; y <= cy + 6; y++) for (let x = cx - 6; x <= cx + 6; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy - 0.5, d = Math.hypot(dx, dy);
          if (d < 5.6 && d >= 4) img.px(x, y, Bz[dx - dy > 3 ? 5 : dx - dy > -3 ? 4 : 2]); else if (d < 4 && (Math.abs(dx) < 1 || Math.abs(dy) < 1)) img.px(x, y, Bz[d < 1.6 ? 5 : dx > 0 || dy < 0 ? 4 : 3]); }
        for (const [x, y] of [[cx - 4, cy + 3], [cx - 5, cy + 2]]) img.px(x, y, VG[1]); } });
    return fin(img, OL); } });

  // 7. a lintel over an outfall: cornice and frieze carved with the waves, a fish-head spout in the middle with its
  // dribble, stepped corbels under the ends
  kinds.push({ k: 'spout', h: 22, run(n) { const W0 = n * 16, img = new Img(W0, 22);
    slab(img, n, [6, 5, 4, 3, 2], St);
    for (let x = 0; x < W0; x++) { const lx = x % 16; img.px(x, 5, St[5]); img.px(x, 6, St[2]); for (let y = 7; y < 12; y++) img.px(x, y, St[3]); img.px(x, 12, St[4]); img.px(x, 13, St[1]);
      const wy = 9 + Math.round(Math.sin(((lx + 0.5) / 16) * Math.PI * 2) * 1.4); img.px(x, wy, St[5]); img.px(x, wy + 1, St[2]); }   // the wave cut along the frieze
    for (const e of [0, 1]) for (let y = 5; y < 14; y++) img.px(e ? W0 - 1 : 0, y, St[e ? 4 : 2]);
    tiles(n, (x0, r) => { if (r === 'l') corbel(img, W0, x0, 14, [[1, 7], [1, 5], [2, 3]]); if (r === 'r') corbel(img, W0, x0, 14, [[8, 7], [10, 5], [11, 3]]);
      if (r === 'c' || r === 's') { const sh = new Shape(W0, 22), cx = x0 + 8;
        sh.poly([[cx - 5, 12], [cx + 5, 12], [cx + 5, 16], [cx + 3, 19], [cx - 3, 19], [cx - 5, 16]], 1);                     // the fish's head, face on, out of the frieze
        sh.poly([[cx - 7, 12], [cx - 5, 12], [cx - 5, 16], [cx - 7, 15]], 2); sh.poly([[cx + 5, 12], [cx + 7, 12], [cx + 7, 15], [cx + 5, 16]], 2);   // its gill fins
        render(img, sh, { 1: box(St, 4, { hi: 1 }), 2: box(St, 3, { hi: 1 }) });
        for (const ex of [cx - 4, cx + 2]) { img.px(ex, 13, St[6]); img.px(ex + 1, 13, St[7]); img.px(ex, 14, St[0]); img.px(ex + 1, 14, St[ex > cx ? 5 : 3]); }   // the eyes, bulging, lit above
        for (let x = cx - 2; x <= cx + 1; x++) { img.px(x, 16, St[x > cx - 1 ? 6 : 5]); img.px(x, 18, St[2]); } img.px(cx - 2, 17, St[5]); img.px(cx + 1, 17, St[6]); img.px(cx - 1, 17, St[0]); img.px(cx, 17, St[0]);   // the lips round the gape
        for (const x of [cx - 4, cx + 3]) img.px(x, 17, St[2]);
        for (let y = 18; y < 20; y++) { img.px(cx - 1, y, GL[3]); img.px(cx, y, GL[4]); } drip(img, cx - 1, 20); } });
    return fin(img, OL); } });

  // 8. a lattice girder hung from the vault, riveted, a watch lantern slung under its middle
  kinds.push({ k: 'girder', h: 22, chain: true, run(n) { const W0 = n * 16, img = new Img(W0, 22);
    for (let x = 0; x < W0; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[4]); img.px(x, 2, I[2]); img.px(x, 8, I[3]); img.px(x, 9, I[1]);
      const lx = x % 8; for (let y = 3; y < 8; y++) { const a = Math.abs(lx + 0.5 - ((y - 3) / 4) * 7.5 - 0.25), b = Math.abs(lx + 0.5 - (7.5 - ((y - 3) / 4) * 7.5) - 0.25); if (a < 1.3 || b < 1.3) img.px(x, y, I[a < 1.3 && b < 1.3 ? 4 : a < 1.3 ? 3 : 4]); else img.px(x, y, I[0]); } }   // the lattice
    for (let x = 0; x < W0; x++) if (x % 8 === 0) { img.px(x, 1, I[5]); img.px(x, 8, I[4]); }
    for (const e of [0, 1]) { const x = e ? W0 - 3 : 0; for (let y = 0; y < 10; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, I[y === 0 ? 5 : y === 9 ? 1 : i === 2 ? 4 : i === 0 ? 2 : 3]); img.px(x + 1, 4, I[5]); img.px(x + 1, 5, I[1]); }   // the end plates
    tiles(n, (x0, r) => { if (r === 'c' || r === 's') { const cx = x0 + 8; img.px(cx - 1, 10, I[3]); img.px(cx, 10, I[4]); img.px(cx - 1, 11, I[2]); img.px(cx, 11, I[3]);
        const sh = new Shape(W0, 22); sh.rect(cx - 3, 12, 6, 2, 1); sh.rect(cx - 2, 14, 4, 5, 2); sh.rect(cx - 3, 19, 6, 2, 1); render(img, sh, { 1: box(I, 3, { hi: 1 }), 2: box(GL, 3, { hi: 1 }) });   // a lantern of the watch, its cap, glass and foot
        for (let y = 14; y < 19; y++) img.px(cx - 1, y, I[2]); img.px(cx, 15, GL[5]); img.px(cx, 16, GL[4]); } });
    return fin(img, OL); } });

  // 9. a slab the lime has taken: stalactites hung from its foot, the east end broken off, the fresh stone in the break
  kinds.push({ k: 'dripstone', h: 18, run(n) { const W0 = n * 16, img = new Img(W0, 18);
    slab(img, n, [6, 5, 4, 3, 3, 2], St, (x, y) => (y >= 2 && y <= 4 && (x % 16 === 4 || x % 16 === 5) ? -1 : 0));
    for (let x = 0; x < W0; x++) img.px(x, 5, (x % 16) % 6 < 3 ? Bn[1] : St[4]);                                                          // the lime crust along its foot
    tiles(n, (x0, r) => { const L = r === 'm' ? [[3, 3, 5], [8, 4, 10], [12, 2, 4]] : r === 'c' || r === 's' ? [[3, 3, 7], [8, 5, 12], [13, 2, 5]] : r === 'l' ? [[4, 3, 8], [9, 3, 5], [13, 2, 6]] : [[3, 2, 6], [7, 4, 9], [11, 2, 3]];
      for (const [dx, w, len] of L) lime(img, x0 + dx, 6, w, len);
      if (r === 'c' || r === 's') drip(img, x0 + 8, 6 + 12);
      if (r === 'r') { const cut = [0, 0, 1, 3, 2, 4]; for (let y = 2; y < 6; y++) for (let i = 0; i < cut[y]; i++) img.d[y * W0 + x0 + 15 - i] = 0; for (let y = 2; y < 6; y++) { const x = x0 + 15 - cut[y]; if (img.a(x, y)) img.px(x, y, St[7]); } } });   // the break
    return fin(img, OL); } });

  // 10. a wooden flume on stone corbels: its rim, three strakes banded with iron, a seam that leaks in the middle
  kinds.push({ k: 'flume', h: 20, run(n) { const W0 = n * 16, img = new Img(W0, 20);
    slab(img, n, [5, 4, 2, 4, 3, 3, 1, 4, 3, 3, 1, 4, 3, 2, 1], Wd);
    tiles(n, (x0, r) => { for (const bx of [7]) for (let y = 1; y < 15; y++) { img.px(x0 + bx, y, I[y === 1 ? 4 : 2]); img.px(x0 + bx + 1, y, I[y === 1 ? 5 : 3]); }
      for (const bx of [7]) for (const y of [4, 8, 12]) img.px(x0 + bx + 1, y, I[5]);
      if (r === 'l') corbel(img, W0, x0, 15, [[1, 9], [1, 6], [2, 3]]); if (r === 'r') corbel(img, W0, x0, 15, [[6, 9], [9, 6], [11, 3]]);
      if (r === 'c' || r === 's') { img.px(x0 + 3, 10, GL[3]); img.px(x0 + 4, 10, GL[4]); for (let y = 11; y < 15; y++) { img.px(x0 + 3, y, Wd[1]); img.px(x0 + 4, y, Wd[2]); } drip(img, x0 + 4, 16); } });   // a seam that weeps, the wood dark under it
    for (let x = 0; x < W0; x++) if ((x % 16) % 7 < 3 && (x % 16) !== 7 && (x % 16) !== 8) img.px(x, 13, Gr[2]);   // the weed of the waterline it carried
    return fin(img, OL); } });

  return kinds;
};
