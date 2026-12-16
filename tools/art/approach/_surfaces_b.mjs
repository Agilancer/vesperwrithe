// The Castle Approach, surfaces part B: walls 6..10 (banners, gate-stone, thorn, talus, pavises). Roster: _surfaces_a.mjs.
import { roll, chisel, prisms, Tx, BAS, CYC, RED, IR, RU, THORN, TURF, RIME, OAK, LF, field, band3, fit, pvor, scatter, blocks, facets, stain, rime, chip, horns, banner, rod, hash, wd, wrap, L, clamp, tnet, label, polyNet, netPaint, stoneFacets, stamp, line, E } from './_surfaces_kit.mjs';

export const ITEMS = [
  // 6. Velscour's livery on the road's revetment of coursed polygonal basalt (many-sided stones in wandering courses, each face split
  //    in flat planes, dark): ONE row of banners to the 256 tile, two designs staggered (one hung at the top, the other 64 lower and
  //    128 along): a long red swallowtail with the great flame horns in black, a shorter square black banner with a red border and
  //    the horns in red; each on its rod and brackets, its shadow thrown down and left on the stone
  { k: 'ap_banner_wall', title: 'Two livery banners, staggered, on the coursed polygonal basalt revetment', kind: 'wall', paint() {
    const S = 256, T = new Tx(S, BAS, 2.4);
    const N = tnet(S, polyNet(S, 9, 93, { kinks: 7, wander: 0.6, heads: [5, 4, 6, 5, 4, 5, 6, 4, 5] }), 4), id = label(N, 0.7), FC = stoneFacets(id, S, 94, 0.45);
    netPaint(T, N, id, BAS, (i, x, y) => [1.9, 2.3, 2.7][Math.floor(hash(i, 1, 95) * 3)] + FC(x, y, i), { jt: 0.4, lit: 1.2, shade: 0.7, bev: 1.6 });
    const hang = (x, y, w, len, o, pale) => {
      const P = new Tx(S, null, 0), r = banner(P, x, y, w, len, o), mid = x + (w >> 1);
      for (let i = 0; i < w; i++) { const fh = r.foot(i); for (let j = 4; j < fh + 3; j++) T.add(x + i - 3, y + j + 2, -0.9); }   // its shadow on the stone
      stamp(T, P, (R, v, px, py) => { const i = wd(px - x, S), j = py - y; if (!pale || i < 2 || i >= w - 2 || j < 4) return null;   // the black banner: a red border and heading,
        return R === RED ? [BAS, Math.max(1.0, v - 0.6)] : R === BAS ? [RED, v > 1.5 ? 4.6 : 3.6] : null; });                         // the horns red on its black field
      rod(T, x - 3, y, w + 6);
    };
    hang(30, 10, 30, 104, { tail: 'swallow', phase: 0.1, folds: 3, base: 3.6, device: 'l', devY: 14 });
    hang(160, 74, 26, 76, { tail: 'square', phase: 0.6, folds: 2, base: 3.6, device: 'l', devY: 12 }, true);
    return T.img();
  } },

  // 7. the gate's rusticated stone: black basalt blocks 30..34 tall, each with a flat drafted margin round a rock-faced boss (its pitch
  //    line lit toward the moon, shadowed away), tight joints; two blocks carry Velscour's flame horns cut in relief on a dressed panel
  { k: 'ap_rusticated_gatestone', title: 'Black rock-faced gate-stone with drafted margins and the flame horns in relief', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 3.0), PV = pvor(S, scatter(S, 150, 7, 101)), CH = chisel(PV, 1.0, 0.25, 0.4, 104);
    const courses = [30, 34, 30, 34]; let y = 0, nb = 0; const reliefs = [];
    courses.forEach((h, r) => { const lens = fit(S, (k, q) => 38 + Math.floor(q * 28), r * 17 + 5, 20); let x = Math.floor(hash(r, 1, 102) * 40) + (r % 2) * 24;
      lens.forEach((w, n) => { const b = [2.4, 2.8, 3.2][Math.floor(hash(n, r, 103) * 3)], M = 3, relief = (r === 1 && n === 1) || (r === 3 && n === lens.length - 1);
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const xx = x + i, yy = y + j; let t;
          if (i === 0 || j === h - 1) t = 0.4;
          else if (i < M + 1 || j < M || i >= w - M || j >= h - 1 - M) { t = b + 0.9; if (j === 0) t = b + 2.0; else if (i >= w - M && j < h - 1 - M) t = b + 1.4; else if (i === 1) t = b + 0.2; if (j >= h - 1 - M && j > 0) t = b + 0.3; }   // the drafted margin, dressed flat
          else { const u = (i - M) / (w - 2 * M), v = (j - M) / (h - 2 * M), q = (u - 0.5) * 0.7 - (v - 0.5) * 1.0, kk = wrap(yy, S) * S + wrap(xx, S);   // the boss: rough chunks, the crown toward the moon lit
            t = b + (q > 0.18 ? 0.7 : q < -0.28 ? -0.5 : 0) + (hash(PV.id[kk], 3, 105) - 0.5) * 1.1;
            const di = Math.min(i - M - 1, w - M - 1 - i, j - M, h - 2 - M - j); if (di < 1) t += (j === M || i === w - M - 1) ? 1.4 : -1.2; else if (di < 2) t += (j <= M + 1 || i >= w - M - 2) ? 0.6 : -0.5; }
          T.set(xx, yy, BAS, t); }
        if (relief) reliefs.push([x + (w >> 1), y + (h >> 1)]);
        x += w; nb++; });
      y += h; });
    // the reliefs: a dressed panel sunk into the boss, the mark standing proud of it (lit on top and right, its shadow lower left)
    for (const [cx, cy] of reliefs) { const pw = 24, ph = 22, px = cx - 12, py = cy - 11;
      T.rect(px, py, pw, ph, BAS, (i, j) => 2.6 + (j === 0 ? -1.0 : 0) + (i === 0 ? -0.8 : 0) + (j === ph - 1 ? 1.2 : 0) + (i === pw - 1 ? 1.0 : 0));
      const mark = new Set(); horns({ set() {} }, cx, py + 3, 'l', (x2, y2) => { mark.add(wrap(x2, S) + ',' + wrap(y2, S)); return null; });
      const has = (x2, y2) => mark.has(wrap(x2, S) + ',' + wrap(y2, S));
      for (const key of mark) { const [x2, y2] = key.split(',').map(Number); let t = 3.6; if (!has(x2, y2 - 1) || !has(x2 + 1, y2)) t = 5.0; else if (!has(x2 - 1, y2) || !has(x2, y2 + 1)) t = 2.8; T.set(x2, y2, BAS, t); }
      for (const key of mark) { const [x2, y2] = key.split(',').map(Number); if (!has(x2 - 1, y2 + 1)) T.set(x2 - 1, y2 + 1, BAS, 1.4); }
    }
    return roll(T, 0, 15).img();
  } },

  // 8. thornbrake: black thorn rooted in the joints of the crag's prisms, every stem rising and then streaming WEST, bent over by the
  //    wind off the gorge from the right; stems two pixels and more, a dark core with its rim lit toward the moon, side shoots bent the
  //    same way, thorns raked downwind, a few withered leaves at the tips; each branch shadows the rock down-left
  { k: 'ap_thornbrake', title: 'Wind-bent black thorn scrub rooted in the crag, the wind from the right', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 2.4);
    prisms(T, { widths: fit(S, (k, q) => 11 + Math.floor(q * 8), 141), seed: 142, base: [1.9, 2.3, 2.7], drop: 0.05, segLen: [20, 50] });
    const stems = [], bits = [];   // stems: centreline points [x, y, dx, dy, width]; bits: thorns and leaves [x, y, tone, ramp]
    const M = (x) => S - 1 - x;    // grown as if the wind came from the left, then mirrored: the wind is from the right
    const grow = (x, y, a, len, w, depth, sd) => {
      let px = x, py = y;
      for (let s = 0; s < len; s++) {
        const k = s / len; a += (depth ? 0.05 : 0.04) + 0.015 * Math.sin(s * 0.4 + sd); if (a > -0.12) a = -0.12;
        px += Math.cos(a); py += Math.sin(a);
        stems.push([M(px), py, -Math.cos(a), Math.sin(a), depth === 0 ? (k < 0.6 ? 3 : 2) : depth === 1 ? (k < 0.7 ? 2 : 1) : 1]);   // main stems 2..3 px all their length
        if (depth < 2 && s > 6 && s % (depth ? 9 : 10) === 0) { const side = (s / 10) % 2 < 1 ? -1 : 1; grow(px, py, a + side * 0.7 - 0.25, Math.round(len * 0.45 * (0.6 + hash(s, sd, 115) * 0.5)), Math.max(1, w - 1), depth + 1, sd * 3 + s); }
        if (depth < 2 && s % 6 === 3 && s > 2) { const n = s % 12 < 6 ? 1 : -1, tx = -Math.sin(a) * n, ty = Math.cos(a) * n; bits.push([M(px + tx * 1.8), py + ty * 1.8, 3.0]); bits.push([M(px + tx * 2.8 + Math.cos(a)), py + ty * 2.8 + Math.sin(a), 4.2]); }   // thorns, raked downwind
      }
      if (depth > 0 && hash(Math.round(px), Math.round(py), 116) < 0.3) { const lx = Math.round(M(px)), ly = Math.round(py), dry = hash(lx, ly, 117) < 0.75;
        for (const [dx, dy, t] of [[0, 0, 0], [-1, 0, 1], [-1, 1, 0], [0, 1, -1], [-2, 1, 0]]) bits.push([lx + dx, ly + dy, (dry ? 3.6 : 2.8) + t * 0.8, E.earth]); }
    };
    for (let k = 0; k < 6; k++) grow(((k * 21.3 + hash(k, 1, 118) * 10) % S), ((k * 47 + hash(k, 2, 118) * 20) % S), -1.9 - hash(k, 3, 118) * 0.15, 62 + hash(k, 4, 118) * 30, 3, 0, k + 1);
    // the side of a stem that faces the moon: the perpendicular nearer the light, snapped to a pixel step
    const litSide = (dx, dy) => { let nx = -dy, ny = dx; if (nx * L[0] + ny * L[1] < 0) { nx = -nx; ny = -ny; } return Math.abs(nx) > Math.abs(ny) ? [Math.sign(nx), 0] : [0, Math.sign(ny)]; };
    const seen = new Set(), shade = (x, y) => { const kk = wrap(x, S) + ',' + wrap(y, S); if (!seen.has(kk)) { seen.add(kk); T.add(x - 2, y + 2, -0.7); } };
    for (const [x, y, dx, dy, w] of stems) { const [lx, ly] = litSide(dx, dy); shade(Math.round(x), Math.round(y)); if (w >= 2) shade(Math.round(x) + lx, Math.round(y) + ly); }
    for (const [x, y] of bits) shade(Math.round(x), Math.round(y));
    for (const [x, y, dx, dy, w] of stems) { const [lx, ly] = litSide(dx, dy), X = Math.round(x), Y = Math.round(y);   // the rims first, then the cores over them
      if (w >= 2) T.set(X + lx, Y + ly, THORN, 5); if (w >= 3) T.set(X - lx, Y - ly, THORN, 2.6); }
    for (const [x, y, dx, dy, w] of stems) T.set(Math.round(x), Math.round(y), THORN, w >= 2 ? 1.4 : 3.2);
    for (const [x, y, t, R] of bits) T.set(Math.round(x), Math.round(y), R || THORN, t);
    return T.img();
  } },

  // 9. frost-split talus: the rock shattered along its bedding into tilted slabs; some joints opened into wedges of black shadow, frost
  //    rime lying on the lips under them; each slab lit along the edge that faces the moon
  { k: 'ap_frost_talus', title: 'Frost-split rock: tilted slabs, wedges of shadow, rime in the cracks', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 3.6), th = -0.42, c = Math.cos(th), s = Math.sin(th);
    const V = pvor(S, scatter(S, 26, 18, 121, (k, q) => (q - 0.5) * 80), (dx, dy) => [(dx * c + dy * s) * 0.5, (-dx * s + dy * c) * 1.45]), FC = facets(V, 2, 0.5, 122, 0.7);
    const open = (i, j) => { const a = Math.min(i, j), b = Math.max(i, j); return hash(a, b, 123) < 0.4; };
    const gap = (x, y, i, j) => (open(i, j) ? 0.7 + 2.6 * clamp(0.5 + 0.5 * Math.sin(x * 0.11 + y * 0.07 + i + j), 0, 1) : 0.55);
    blocks(T, V, BAS, (i) => [3.2, 3.7, 4.2][Math.floor(hash(i, 1, 124) * 3)], { jw: gap, jt: (x, y) => 0.3, lit: 1.6, shade: 1.0, bev: 2.2, f: (x, y, i) => FC(x, y, i) });
    // rime: where a slab's top edge lies under an opened gap, a pale crust on its lip
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = y * S + x, i = V.id[k], j = V.nb[k], d = V.d[k];
      if (open(i, j) && V.ny[k] < -0.55 && d >= gap(x, y, i, j) && d < gap(x, y, i, j) + 1.2 && hash(x >> 2, y >> 1, 125) < 0.7) T.set(x, y, RIME, 1.3 + (V.nx[k] > 0 ? 0.6 : 0)); }
    return T.img();
  } },

  // 10. the crossbow gallery cut into the crag: the jointed rock of its back wall and on it ONE row to the 256 tile, two pavises
  //     staggered (one hung at the top, the other 64 lower and 128 along) and painted two ways: red with the great flame horns in black,
  //     and black with the horns in red over a red foot band; each hangs by a leather strap from an iron pin driven into a joint, its
  //     ridge lit on the right, rounded shoulders, an iron rim and shoe, its shadow thrown down and left on the rock
  { k: 'ap_pavise_wall', title: 'Two pavises, staggered, hung on iron pins in the jointed crag of the crossbow gallery', kind: 'wall', paint() {
    const S = 256, T = new Tx(S, BAS, 2.2);
    // the crag the gallery is cut into: jointed rock, one set of joints dipping gently east (a single line spiralling round the torus,
    //    wandering), the other set steep and short, each stopping at the next dip joint (never lined up), so the rock breaks in
    //    rhomboid blocks; each block in flat planes, its arris toward the moon lit; a few joints opened a little
    const n = 11, m = 3, d = S / n, yAt = (t) => 3 + (m * t) / n + 6 * Math.sin((t * 6.2832 * 7) / (n * S) + 1) + 2.4 * Math.sin((t * 6.2832 * 23) / (n * S)), P = [];
    for (let t = 0; t <= n * S; t += 4) P.push([t, yAt(t)]);
    const lines = [P];
    for (let t = 0, k = 0; t < n * S; k++) { const lean = -3 + hash(k, 1, 131) * 14, y0 = yAt(t), reach = hash(k, 2, 131) < 0.35 ? 0.5 + hash(k, 4, 131) * 0.3 : 1;
      lines.push([[t, y0], [t + lean * 0.5 + (hash(k, 5, 131) - 0.5) * 3, y0 + d * 0.5 * reach], [t + lean * reach, y0 + (d + 1) * reach]]);
      if (hash(k, 6, 131) < 0.4) { const ym = y0 + d * (0.4 + hash(k, 7, 131) * 0.2), len = 10 + hash(k, 8, 131) * 18; lines.push([[t + lean * 0.5, ym], [t + lean * 0.5 + len, ym + (m * len) / n + 1]]); }   // a parting that pinches out
      t += 18 + Math.floor(hash(k, 3, 131) * 42); }
    const N = tnet(S, lines, 4), id = label(N, 0.7), FC = stoneFacets(id, S, 132, 0.55);
    for (let k = 0; k < S * S; k++) { const x = k % S, y = (k / S) | 0, i = id[k]; if (i < 0) { T.set(x, y, BAS, 0.5); continue; }
      const dl = N.nx[k] * L[0] + N.ny[k] * L[1], dd = N.d[k]; let t = [1.8, 2.2, 2.6][Math.floor(hash(i, 1, 133) * 3)] + FC(x, y, i);
      if (dd < 1.7) t += dl > 0.3 ? 1.1 : dl < -0.3 ? -0.7 : 0; else if (dd < 2.7 && dl < -0.3) t -= 0.3;
      T.set(x, y, BAS, t); }
    const pavise = (x0, top, kind) => {
      const w = 26, h = 58, rc = 12;   // the ridge between columns 12 (its west face) and 13 (east, lit)
      const sh = (i) => { const e = Math.min(i, w - 1 - i); return e >= 5 ? 0 : 5 - Math.round(Math.sqrt(25 - (5 - e) ** 2)); };   // the rounded shoulders
      for (let i = 0; i < w; i++) for (let j = sh(i) + 3; j < h + 3; j++) T.add(x0 + i - 3, top + j, -0.9);                       // its shadow on the rock
      for (let i = 0; i < w; i++) for (let j = sh(i); j < h; j++) {
        const x = x0 + i, y = top + j, east = i > rc, rim = i === 0 || i === w - 1 || j === sh(i) || (j === sh(i) + 1 && sh(i) > 0 && i < 5), shoe = j >= h - 3;
        let R, t;
        if (rim || shoe) { R = IR; t = shoe ? (j === h - 3 ? 3.4 : j === h - 1 ? 1.4 : 2.4) + (i >= w - 2 ? 0.8 : 0) : i === w - 1 || (j === sh(i) && i > w / 2) ? 3.8 : 2.2; }
        else { const red = kind === 'red' || j >= h - 11; R = red ? RED : BAS; t = red ? 3.5 : 1.7;
          t += i === rc ? -1.3 : i === rc + 1 ? 1.9 : east ? 0.5 : -0.5;                                                             // two planes either side of the ridge
          if (j === sh(i) + 1) t += 0.6; if (i === 1) t -= 0.4; if (i === w - 2) t += 0.4;
          if (kind === 'black' && j === h - 12) { R = IR; t = 2.6 + (east ? 0.8 : 0); } }                                       // the iron band over the red foot
        T.set(x, y, R, t); }
      const ink = kind === 'red' ? (lit, east) => [BAS, 0.9 + (east && lit ? 0.9 : 0)] : (lit, east) => [RED, 3.4 + (east ? 0.6 : 0) + (lit ? 0.8 : 0)];
      horns(T, x0 + rc + 1, top + 12, 'l', (hx, hy, lit) => ink(lit, hx - x0 > rc));
      const hx = x0 + rc + 1, hy = top - 9;   // the pin in the rock, the strap down to the rim either side
      T.rect(hx - 1, hy - 1, 3, 3, IR, (i, j) => 2.2 + (i === 2 ? 1.2 : 0) + (j === 0 ? 0.8 : 0)); T.set(hx, hy, IR, 4.4);
      for (const ex of [x0 + 5, x0 + w - 6]) { line(T, hx + (ex > hx ? 1 : -1), hy + 1, ex, top + sh(ex - x0) - 1, E.bark, ex > hx ? 4 : 3); line(T, hx + (ex > hx ? 1 : -1), hy + 2, ex, top + sh(ex - x0), E.bark, 1); }
    };
    pavise(20, 16, 'red');
    pavise(148, 80, 'black');
    return T.img();
  } },
];
