// The Castle Approach, surfaces part D: the five ceilings (soffits). The engine shows a ceiling's BOTTOM rows over the air, so each puts
// its underside at the foot of the tile and repeats sensibly above it. Roster: _surfaces_a.mjs.
import { roll, rockBeds, Tx, BAS, CYC, IR, RU, THORN, OAK, WA, RIME, field, band3, fit, pvor, scatter, blocks, facets, stain, hash, wd, wrap, L, clamp } from './_surfaces_kit.mjs';

export const ITEMS = [
  // 18. the underside of a basalt overhang: thick strata stepping out, each lip rounded and catching a little light, the face under it
  //     streaked dark where water runs back along the stone, beads of water hanging at the drip line
  { k: 'ap_ceil_overhang', title: 'Basalt overhang: strata lips, drip stains and hanging water beads', kind: 'ceiling', paint() {
    const S = 64, T = new Tx(S, BAS, 2.6), F = field(221, S, 4, 2), G = field(222, S, 5, 4);
    for (const [y0, h, sd] of [[0, 32, 1], [32, 32, 2]]) for (let x = 0; x < S; x++) { const wob = Math.round(F(x + sd * 20, sd * 9) * 1.5);
      for (let j = 0; j < h; j++) { const y = y0 + j; let t = 2.6 + 0.5 * band3(G(x, y + sd * 7), -0.3, 0.4) + (j > h * 0.5 ? -0.3 : 0.2);
        const lip = h - 7 + wob; if (j === lip) t = 4.4; else if (j === lip + 1) t = 3.8; else if (j === lip + 2) t = 3.2; else if (j === lip + 3) t = 2.0; else if (j > lip + 3) t = 1.2; if (j < 2) t = 1.4 + j * 0.5;   // the rounded lip, the wet shadow under it
        T.set(x, y, BAS, t); } }
    for (const [x, y, l] of [[6, 2, 22], [20, 4, 18], [41, 0, 24], [55, 6, 16], [13, 34, 20], [33, 36, 22], [49, 33, 24]]) stain(T, x, y, l, 2, -0.9, x);
    for (const [x, y] of [[9, 29], [27, 28], [46, 29], [17, 61], [38, 60], [58, 61]]) { T.set(x, y, WA, 3); T.set(x + 1, y, WA, 2); T.set(x, y + 1, RIME, 1.6); T.set(x + 1, y + 1, WA, 3); }
    return T.img();
  } },

  // 19. the roof of a cut tunnel: bands of pick marks in herringbone (each band struck the other way), the rock's planes between, and a
  //     cloud of soot where a torch burned under it for years
  { k: 'ap_ceil_cut_tunnel', title: 'Hewn tunnel roof: herringbone pick marks and torch soot', kind: 'ceiling', paint() {
    const S = 64, T = new Tx(S, BAS, 3.2), G = field(231, S, 4, 3);
    const V = pvor(S, scatter(S, 8, 18, 232)), FC = facets(V, 2, 0.4, 233);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, BAS, 3.2 + FC(x, y, V.id[y * S + x]) + 0.3 * band3(G(x, y)));
    for (let band = 0; band < 6; band++) { const y0 = band * 10.67 + 2, dir = band % 2 ? 1 : -1;
      for (let k = 0; k < 16; k++) { const x0 = k * 4 + Math.floor(hash(k, band, 234) * 2) + (band % 2) * 2, ln = 4 + Math.floor(hash(k, band, 235) * 2), yy = Math.round(y0 + hash(k, band, 236) * 2);
        for (let s = 0; s < ln; s++) { const x = x0 + s * dir, y = yy + s; T.add(x, y, -1.3); T.add(x + 1, y, 0.8); } } }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const dx = wd(x - 30, S) / 20, dy = wd(y - 50, S) / 13, e = dx * dx + dy * dy * (dy > 0 ? 1.6 : 1); if (e < 1) T.add(x, y, e < 0.35 ? -1.6 : e < 0.7 ? -1.0 : -0.5); }   // torch soot
    return T.img();
  } },

  // 20. the crossbow gallery's plank roof from below: the boards in section, the joist ends in iron stirrups with dark between them, the
  //     wall plate the joists sit on; two bays to the tile, the joists of each bay set to their own spacing
  { k: 'ap_ceil_gallery_planks', title: 'Gallery plank roof from below: joist ends in iron stirrups', kind: 'ceiling', paint() {
    const S = 64, T = new Tx(S, BAS, 0.6);
    const grain = (x, y, sd) => (hash(Math.floor((x + y * 7) / 11), y, sd) < 0.14 ? -0.6 : 0);
    for (const [y0, off, sp] of [[0, 4, 21.33], [32, 14, 21.33]]) {
      for (let x = 0; x < S; x++) { [2.0, 3.4, 3.0, 2.6, 1.4].forEach((t, j) => T.set(x, y0 + j, OAK, t + (j > 0 && j < 4 ? grain(x, j, y0 + 1) : 0) + ((x + off * 3) % 37 === 0 && j < 4 ? -2 : 0)));   // the boards
        T.set(x, y0 + 5, BAS, 0.3); }
      for (let k = 0; k < 3; k++) { const jx = Math.round(off + k * sp);   // the joist ends: end grain with its rings, an iron stirrup round each
        for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const ring = Math.round(Math.hypot(i - 3.5, j - 8) / 2.4) % 2; T.set(jx + i, y0 + 5 + j, OAK, (i === 0 ? 1.6 : i === 8 ? 3.4 : 2.6 + ring * 0.6) - (j === 11 ? 1 : 0) + (j === 0 ? -0.8 : 0)); }
        for (let j = 7; j < 18; j++) { T.set(jx - 1, y0 + j, IR, 2.2); T.set(jx + 9, y0 + j, IR, 3.8); }
        for (let i = -1; i < 10; i++) T.set(jx + i, y0 + 17, IR, i < 4 ? 2.4 : 3.6);
        T.set(jx + 9, y0 + 9, IR, 4.8); T.set(jx - 1, y0 + 9, IR, 3.2); }
      for (let x = 0; x < S; x++) { [3.6, 3.0, 3.0, 2.8, 2.8, 2.6, 2.4, 2.2, 1.4].forEach((t, j) => T.set(x, y0 + 18 + j, OAK, t + (j > 0 && j < 7 ? grain(x + 31, j, y0 + 2) : 0)));   // the wall plate
        T.set(x, y0 + 27, BAS, 0.5); T.set(x, y0 + 28, BAS, 1.0); for (let j = 29; j < 32; j++) T.set(x, y0 + j, BAS, 1.6 + (hash(x >> 2, j, y0) < 0.3 ? 0.4 : 0)); }
      for (const bx of [8, 40]) { T.set(bx + off, y0 + 21, IR, 2.6); T.set(bx + off + 1, y0 + 21, IR, 4.4); }
    }
    return T.img();
  } },

  // 21. a natural rock arch: its rough soffit cracked across, black thorn roots coming down through the cracks, creeping along them and
  //     hanging in loops and tails (blunt, curling, never a spike)
  { k: 'ap_ceil_thorn_roots', title: 'Rock arch soffit with black thorn roots through its cracks', kind: 'ceiling', paint() {
    const S = 64, T = new Tx(S, BAS, 2.8);
    rockBeds(T, S, 0, S, 241, [2.4, 2.8, 3.2]);
    const root = (x, y, len, sd, w0) => { let px = x, py = y, a = 1.57 + (hash(sd, 1, 244) - 0.5) * 0.6;
      for (let s = 0; s < len; s++) { a += Math.sin(s * 0.35 + sd) * 0.12; if (s > len * 0.7 && hash(sd, 2, 244) < 0.5) a -= 0.16;   // some curl back up into a loop
        px += Math.cos(a) * 0.9; py += Math.sin(a) * 0.9; const w = s < len * 0.45 ? w0 : 1;
        T.add(px - 1, py + 1, -0.8); T.add(px - 2, py + 2, -0.4); for (let q = 0; q < w; q++) { T.set(px + q, py, THORN, q === w - 1 ? 5 : 3.2); } }
      const ex = Math.round(px), ey = Math.round(py); T.set(ex, ey, THORN, 3.6); T.set(ex + 1, ey, THORN, 4.4); T.set(ex, ey + 1, THORN, 2.6);   // a blunt rootlet tuft
    };
    for (let k = 0; k < 9; k++) root(k * 7.1 + hash(k, 1, 245) * 4, 6 + hash(k, 2, 245) * 26, 22 + hash(k, 3, 245) * 26, k + 1, hash(k, 4, 245) < 0.6 ? 3 : 2);
    return roll(T, 0, 9).img();
  } },

  // 22. a guard niche roofed with monolithic lintel slabs: their ends side by side (each a tall face, its foot uneven), a corbelled
  //     course of warm grey blocks stepping out over them, and the soot of the guard's lamp spread on two slabs
  { k: 'ap_ceil_niche_lintels', title: 'Guard-niche lintel slabs under a corbelled course, lamp soot', kind: 'ceiling', paint() {
    const S = 64, T = new Tx(S, CYC, 4.4);
    // the corbelled course: two courses of long blocks, the lower stepped out (its lit lip, the shadow it throws on the slabs)
    for (const [y0, h, b, sd] of [[0, 14, 4.0, 1], [14, 12, 4.6, 2]]) { const lens = fit(S, (k, q) => 18 + Math.floor(q * 16), 250 + sd, 10); let x = sd * 9;
      lens.forEach((w, n) => { const bb = b + (hash(n, sd, 251) - 0.5) * 0.8; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.set(x + i, y0 + j, CYC, i === 0 || (j === 0 && y0 === 0) ? 0.8 : j === 0 || (j === 1 && y0 === 0) ? bb + 1.3 : j === h - 1 ? bb - 1.4 : bb + (i === w - 1 ? 0.6 : 0)); x += w; }); }
    for (let x = 0; x < S; x++) { T.set(x, 26, BAS, 0.5); T.set(x, 27, BAS, 1.2); }
    // the slab ends: 9..17 wide, each its own depth at the foot
    const ws = fit(S, (k, q) => 9 + Math.floor(q * 9), 252, 7); let x = 3;
    ws.forEach((w, n) => { const b = [4.0, 4.5, 5.0][Math.floor(hash(n, 1, 253) * 3)], foot = 63 - Math.floor(hash(n, 2, 253) * 3);
      for (let y = 28; y < 64; y++) for (let i = 0; i < w; i++) { let t; if (i === 0 || y > foot) t = 0.7; else if (y === foot) t = b - 1.6; else if (y === foot - 1) t = b - 0.8; else t = b + (i === w - 1 ? 0.8 : i === 1 ? -0.5 : 0) + (y === 28 ? -1.2 : 0) + (y > 40 && y < 50 && i > 2 && i < w - 2 && hash(n, 5, 253) < 0.4 ? -0.5 : 0); T.set(x + i, y, CYC, t); }
      x += w; });
    for (let y = 30; y < 64; y++) for (let x2 = 0; x2 < S; x2++) { const dx = wd(x2 - 22, S) / 15, dy = (64 - y) / 30; const e = dx * dx + dy * dy; if (e < 1) T.add(x2, y, e < 0.3 ? -1.5 : e < 0.65 ? -0.9 : -0.4); }   // lamp soot, darkest low
    return T.img();
  } },
];
