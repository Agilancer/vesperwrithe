// The Castle Approach, surfaces part B: walls 6..10 (banners, gate-stone, thorn, talus, pavises). Roster: _surfaces_a.mjs.
import { roll, chisel, prisms, Tx, BAS, CYC, RED, IR, RU, THORN, TURF, RIME, OAK, LF, field, band3, fit, pvor, scatter, blocks, facets, stain, rime, chip, horns, banner, rod, hash, wd, wrap, L, clamp } from './_surfaces_kit.mjs';

export const ITEMS = [
  // 6. Velscour's livery hung on the road's cyclopean revetment: two blood-red banners on iron rods with wall brackets, each falling in
  //    its own folds to a swallowtail, the flame horns painted black on it; each throws its shadow down and left on the stone
  { k: 'ap_banner_wall', title: 'Blood-red livery banners with the flame horns on the cyclopean revetment', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, CYC, 4.0);
    const V = pvor(S, scatter(S, 13, 30, 93, (k, q) => (q < 0.2 ? -120 : q > 0.7 ? 420 : 120))), FC = facets(V, 3, 0.5, 94, 0.75);
    blocks(T, V, CYC, (i) => [3.4, 3.9, 4.4][Math.floor(hash(i, 1, 95) * 3)], { jw: 0.6, jt: 0.5, lit: 1.4, shade: 0.9, bev: 2.0, f: (x, y, i) => FC(x, y, i) });
    for (const [cx, len, ph, tail] of [[32, 88, 0.1, 'swallow'], [96, 74, 0.55, 'swallow']]) {
      const w = 30, x = cx - 15, y = 12;
      const r = banner({ set() {}, add() {} }, x, y, w, len, { tail, phase: ph });   // probe the foot line for the shadow
      for (let i = 0; i < w; i++) { const fh = r.foot(i); for (let j = 3; j < fh + 3; j++) T.add(x + i - 3, y + j + 2, -1.2); }   // the cloth's shadow on the stone
      banner(T, x, y, w, len, { tail, phase: ph, folds: 3, base: 3.6, device: 'm', devY: 12 });
      rod(T, x - 3, y, w + 6);
    }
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

  // 8. thornbrake: black thorn rooted in the joints of the crag's prisms, every stem rising and then streaming east in the wind off the
  //    gorge, side shoots bent the same way, thorns all along, a few withered leaves at the tips; each branch shadows the rock down-left
  { k: 'ap_thornbrake', title: 'Wind-bent black thorn scrub rooted in the crag', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 2.4);
    prisms(T, { widths: fit(S, (k, q) => 11 + Math.floor(q * 8), 141), seed: 142, base: [1.9, 2.3, 2.7], drop: 0.05, segLen: [20, 50] });
    const strokes = [];
    const grow = (x, y, a, len, w, depth, sd) => {
      let px = x, py = y;
      for (let s = 0; s < len; s++) {
        const k = s / len; a += (depth ? 0.05 : 0.04) + 0.015 * Math.sin(s * 0.4 + sd); if (a > -0.12) a = -0.12;
        px += Math.cos(a); py += Math.sin(a); const ww = Math.max(1, Math.round(w * (1 - k * 0.75)));
        for (let q = 0; q < ww; q++) strokes.push([px + q * 0.0, py + q, q === 0 ? 4.8 : 3.4]);     // thickness grows downward: the lit top, the body under
        if (depth < 2 && s > 6 && s % (depth ? 9 : 10) === 0) { const side = (s / 10) % 2 < 1 ? -1 : 1; grow(px, py, a + side * 0.7 - 0.25, Math.round(len * (depth ? 0.45 : 0.45) * (0.6 + hash(s, sd, 115) * 0.5)), Math.max(1, w - 1), depth + 1, sd * 3 + s); }
        if (s % 4 === 2 && s > 2) { const n = s % 8 < 4 ? 1 : -1, tx = -Math.sin(a) * n, ty = Math.cos(a) * n; strokes.push([px + tx * 1.6, py + ty * 1.6, 3.4]); strokes.push([px + tx * 2.6 + Math.cos(a), py + ty * 2.6 + Math.sin(a), 4.4]); }   // thorns, raked forward
      }
      if (depth > 0 && hash(Math.round(px), Math.round(py), 116) < 0.45) { const lx = Math.round(px), ly = Math.round(py), dry = hash(lx, ly, 117) < 0.4;
        for (const [dx, dy, t] of [[0, 0, 0], [1, 0, 1], [1, 1, 0], [0, 1, -1], [2, 1, 0]]) strokes.push([lx + dx, ly + dy, (dry ? 5.4 : 3.6) + t * 0.8, TURF]); }
    };
    for (let k = 0; k < 6; k++) grow(((k * 21.3 + hash(k, 1, 118) * 10) % S), ((k * 47 + hash(k, 2, 118) * 20) % S), -1.9 - hash(k, 3, 118) * 0.15, 62 + hash(k, 4, 118) * 30, 3, 0, k + 1);
    const seen = new Set(); for (const [x, y] of strokes) { const kk = wrap(x, S) + ',' + wrap(y, S); if (!seen.has(kk)) { seen.add(kk); T.add(Math.round(x) - 2, Math.round(y) + 2, -0.7); } }
    for (const [x, y, t, R] of strokes) T.set(x, y, R || THORN, t);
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

  // 10. the crossbow gallery: blood-red pavises planted side by side on the gallery boards, painted three ways (red with the black
  //     horns, black with red horns, parted red and black), their keels lit; over them the wall plate on its posts, the crag behind
  { k: 'ap_pavise_wall', title: 'A gallery of planted blood-red pavises under a timber wall plate', kind: 'wall', paint() {
    const S = 128, T = new Tx(S, BAS, 2.6), PT = 66, PB = 116;
    // the crag behind, dim: rough planes
    const V = pvor(S, scatter(S, 10, 34, 131, () => 60)), FC = facets(V, 3, 0.5, 132, 0.8);
    blocks(T, V, BAS, (i) => [2.0, 2.4, 2.8][Math.floor(hash(i, 1, 133) * 3)], { jw: 0.8, jt: 0.3, lit: 1.0, shade: 0.7, bev: 2, f: (x, y, i) => FC(x, y, i) });
    // posts every 64 with knee braces, the wall plate over them (grain along), its shadow under
    for (const px of [10, 74]) { for (let y = 0; y < PB; y++) T.rect(px, y, 6, 1, OAK, (i) => 2.6 + (i === 5 ? 1 : i === 0 ? -0.8 : 0) + ((y + i * 7) % 19 === 0 ? -0.6 : 0));
      for (let k = 0; k < 12; k++) for (const sg of [-1, 1]) T.rect(px + (sg > 0 ? 6 + k : -1 - k), 50 + k, 1, 3, OAK, (i, j) => 2.4 + (j === 0 ? 1 : 0)); }
    for (let x = 0; x < S; x++) { [4.0, 3.2, 3.0, 3.0, 2.8, 2.8, 2.4, 1.4].forEach((t, j) => T.set(x, 42 + j, OAK, t + ((x * 3 + j * 17) % 29 < 2 && j > 1 && j < 6 ? -0.8 : 0))); T.add(x, 50, -1.2); T.add(x, 51, -0.6); }
    for (const bx of [30, 50, 94, 114]) T.rect(bx, 43, 2, 2, IR, (i) => (i ? 4.4 : 2.8));
    // the gallery boards: plank ends and edges in section, a dark gap where each butts
    for (let y = PB; y < S; y++) for (let x = 0; x < S; x++) { const j = y - PB; let t = [4.0, 3.4, 2.8, 2.8, 2.6, 2.6, 2.4, 2.4, 2.2, 1.6, 1.0, 1.4][j] ?? 2.2; if ((x + (j > 5 ? 20 : 0)) % 40 === 0 && j > 0) t = 0.8; T.set(x, y, OAK, t); }
    // the pavises: 24 wide, 48 tall, the top a shallow arch, a keel down the middle, painted over the oak; the paint knocked off at the edges
    const kinds = ['red', 'black', 'red', 'red', 'black'];
    for (let p = 0; p < 5; p++) { const x0 = Math.round(p * 25.6) + 1, w = 24, top = PT + Math.round(hash(p, 1, 134) * 3), lean = p === 3 ? 1 : 0, kind = kinds[p];
      for (let y = top; y < PB + 1; y++) { const sh = lean ? Math.round((PB - y) / 22) : 0; for (let i = 0; i < w; i++) { const u = Math.abs(i - (w - 1) / 2) / ((w - 1) / 2), archTop = top + Math.round(u * u * 3); if (y < archTop) continue;
        const j = y - archTop, keel = i >= 10 && i <= 13; let R = RED, t;
        const red = kind === 'red' ? true : kind === 'black' ? false : i < 12;
        if (red) t = 3.8; else { R = BAS; t = 1.8; }
        if (keel) t += i <= 11 ? -0.7 : 1.0;                                                    // the keel: its west face in shade, east lit
        else if (i < 10) t += i < 2 ? -0.8 : 0; else t += i >= w - 2 ? 0.6 : 0.3;
        if (j === 0) t += 1.0; if (y >= PB - 2) t -= 0.8;
        if (i === 0 || i === w - 1 || j === 0) { R = red ? RED : BAS; t = red ? 1.6 : 0.6; if (i === w - 1 || j === 0) t += 1.0; }
        if ((i === 1 || i === w - 2 || j === 1) && hash(i >> 1, y >> 1, 135 + p) < 0.22) { R = OAK; t = 3.2; }   // paint off at the edge, the wood under
        T.set(x0 + i + sh, y, R, t); } }
      const rc = !(kind === 'black'), dx = x0 + 12;
      horns(T, dx, top + 9, 'm', (hx, hy, lit) => { const onRed = kind === 'red' || (kind === 'pale' && hx - x0 >= 12); const keel = hx - x0 >= 10 && hx - x0 <= 13;
        return onRed ? [BAS, 1.0 + (keel && hx - x0 > 11 ? 1.0 : 0) + (lit ? 0.6 : 0)] : [RED, 3.4 + (keel && hx - x0 > 11 ? 1.0 : 0) + (lit ? 0.8 : 0)]; });
      for (let i = 0; i < 3; i++) T.set(x0 + 11 + i + lean, PB + 1, IR, 3 + i * 0.5);              // the iron foot driven into the board
      for (let y = top + 2; y < PB; y++) T.add(x0 - 1, y, -1.0);                                    // the dark gap where it stands off its neighbour
    }
    return roll(T, 0, -20).img();
  } },
];
