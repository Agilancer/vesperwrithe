// The Castle Approach's ledges (SURF builder). ROSTER (14: ten held up, four on chains; chains ENV.iron):
//  part A (held up): app_switchback_coping | app_gallery_corbels | app_prism_stubs | app_trestle_bridge | app_guard_pier
//  part B (held up): app_cyclopean_stepout | app_milestone_kerb | app_pavise_deck | app_arch_crown | app_thorn_rock_ledge
//  part C (chains):  app_chain_bridge_leaf | app_chain_hoist_cage | app_chain_banner_gallery | app_chain_gibbet_floor
// Every walking row is quiet stone or oak, lit (one step under the top of its ramp) with a darker lip under it; undersides end straight
// and blunt; whatever holds a ledge up is drawn (corbels, a pier head, a truss on bearing stones, the rock itself, chains to eye plates).
import { kind, oak, butt, jnet, face, seg, rh, bolt, wetTop, BAS, CYC, OAK, IR } from './_plats_kit.mjs';

// stepped corbel courses: [[y0, h, inset], ...] measured from the run's ends; paint(x, y, j, hh, i, w) -> [R, v]
function courses(T, W, list, paint) { for (const [y0, hh, ins] of list) for (let j = 0; j < hh; j++) for (let x = ins; x < W - ins; x++) { const r = paint(x, y0 + j, j, hh, x - ins, W - 2 * ins); if (r) T.set(x, y0 + j, r[0], r[1]); } }

export const ITEMS = [
  // 1. the top of a switchback wall: a flat coping slab overhanging a band of polygonal masonry (the cyclopean walls of the road), its
  // shadow on the wall's head, and a levelling course of long flat stones under the polygons
  kind('app_switchback_coping', 'Switchback wall top: coping over polygonal masonry', 26, (T, n, W, each) => {
    const CJ = { m: 9, c: 6 }, LJ = { m: 4, a: 12, c: 9, w: 10, e: 6, s: 8 };
    // the joint net of each variant: a bed joint that wanders between the tile lines (crossing them level at row 13) and slanting head
    // joints meeting it at its kinks: polygons, as the switchback walls are built
    const NET = {
      m: [[[-1, 13], [3, 13], [7, 10], [12, 15], [17, 13]], [[9, 4], [7, 10]], [[12, 15], [10, 22]]],
      a: [[[-1, 13], [4, 13], [8, 16], [11, 11], [17, 13]], [[6, 4], [8, 9], [11, 11]], [[8, 16], [6, 22]]],
      c: [[[-1, 13], [3, 13], [6, 9], [10, 9], [13, 13], [17, 13]], [[6, 9], [5, 4]], [[10, 9], [10, 13], [8, 22]]],
      w: [[[-1, 13], [3, 13], [8, 15], [17, 13]], [[10, 4], [8, 9], [8, 15]], [[8, 15], [11, 22]]],
      e: [[[-1, 13], [5, 11], [10, 14], [17, 13]], [[5, 11], [6, 4]], [[10, 14], [7, 22]]],
      s: [[[-1, 13], [4, 11], [10, 15], [17, 13]], [[4, 11], [7, 4]], [[10, 15], [9, 22]]],
    };
    each((x0, role) => {
      const ins = (i) => (role === 'w' || role === 's') && i < 2 || (role === 'e' || role === 's') && i > 13;
      jnet(T, x0, 5, 21, NET[role], (x, y, d, nx, ny) => face(CYC, { jt: 1.5, lit: 1.1, sh: 0.9, base: 4.3, f: (xx, yy) => (yy < 7 ? -1.3 : 0) + (yy > 13 ? -0.3 : 0) })(x, y, {}, d, nx, ny, false));
      for (let i = 0; i < 16; i++) { const x = x0 + i;
        [7.0, 5.2, 5.4, 5.0, 3.4].forEach((v, y) => { let t = v; if (y > 0 && CJ[role] === i) t = 1.8; if (y > 0 && CJ[role] === i + 1) t += 0.7; T.set(x, y, CYC, t); });
        T.set(x, 21, CYC, 1.4); [4.8, 4.2, 4.0, 2.6].forEach((v, j) => T.set(x, 22 + j, CYC, LJ[role] === i ? 1.5 : v + (LJ[role] === i + 1 ? 0.6 : 0) + (j > 0 && j < 3 && Math.abs(i - LJ[role]) > 3 && i > 1 && i < 14 && rh(role, i >> 2, 2) < 0.25 ? -0.5 : 0)));
        if (ins(i)) for (let y = 5; y < 26; y++) T.clear(x, y);
      }
      if (role === 'c' || role === 's') for (let j = 0; j < 2; j++) { T.set(x0 + 4, 23 + j, CYC, 0.4); T.set(x0 + 5, 23 + j, CYC, 0.6); }   // a weep hole
    });
    for (let y = 1; y < 5; y++) { T.add(0, y, -0.9); T.add(W - 1, y, 0.8); }
  }),

  // 2. the crossbow gallery's walk: a plank deck on a squared oak runner, the runner scarfed and strapped, carried on basalt corbels
  // that step back into the wall every other tile (and at both ends)
  kind('app_gallery_corbels', 'Crossbow gallery walk on basalt corbels', 32, (T, n, W, each) => {
    oak(T, 0, W, 0, [4.4, 3.4, 3.2, 1.8], 3); wetTop(T, W);
    for (let x = 0; x < W; x++) T.set(x, 4, OAK, 0.8);
    oak(T, 0, W, 5, [3.6, 3.0, 2.8, 2.8, 2.6, 1.4], 5);
    each((x0, role) => {
      if (role === 'c') { for (let y = 6; y < 11; y++) T.set(x0 + (y < 8 ? 4 : 9), y, OAK, 0.9); for (let i = 4; i <= 9; i++) T.set(x0 + i, 8, OAK, 0.9); bolt(T, x0 + 2, 7); bolt(T, x0 + 11, 8); }   // a stepped scarf
      if (role === 'm') butt(T, x0 + 11, 2, 3); if (role === 'm') return;
      const cx = role === 'w' ? x0 + 9 : role === 'e' ? x0 + 6 : x0 + 8;
      [[11, 7, 12], [18, 7, 10], [25, 7, 8]].forEach(([y0, hh, w], c) => { const xl = cx - w / 2;
        for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) T.set(xl + i, y0 + j, BAS, 4.0 + (c === 0 ? 0.4 : 0) + (j === 0 ? 1.3 : j === hh - 1 ? -1.3 : 0) + (i === w - 1 ? 0.9 : i === 0 ? -0.8 : 0) + (j > 1 && j < hh - 2 && i === (c * 3 + 2) % w ? -0.6 : 0)); });
      T.rect(cx - 1, 5, 2, 8, IR, (i, j) => 1.8 + (i ? 1.0 : 0) + (j === 0 ? 0.8 : 0) - (j === 7 ? 0.8 : 0)); bolt(T, cx - 1, 7); bolt(T, cx - 1, 11);   // the stirrup strap
    });
  }),

  // 3. a natural shelf of columnar basalt: the heads of the prisms make the flat top; each column shows its faces (seen on a corner, or
  // square with two narrow sides), a cross-joint where it is cracked through, and every column ends on one straight bed (no teeth)
  kind('app_prism_stubs', 'Shelf of basalt column stubs', 28, (T, n, W, each) => {
    // per tile: [split, ...] and which columns stand proud; the first column of every tile stands proud, so the shadow a proud column
    // throws on a sunk one to its left is the same whatever tile comes next
    const SPLIT = { w: [[8], [1, 0]], m: [[7], [1, 0]], a: [[9], [1, 1]], c: [[6, 11], [1, 0, 1]], e: [[8], [1, 0]], s: [[7], [1, 1]] };
    each((x0, role) => {
      const [sp, proud] = SPLIT[role], cut = [0, ...sp, 16];
      for (let k = 0; k + 1 < cut.length; k++) { const a = cut[k], b = cut[k + 1], w = b - a, corner = rh(role, k, 3) < 0.55, cj = 9 + Math.floor(rh(role, k, 4) * 10), foot = 27 - (rh(role, k, 5) < 0.35 ? 1 : 0);
        const sunk = !proud[k], shade = sunk && (k + 1 >= proud.length || proud[k + 1]);
        for (let i = a; i < b; i++) { const u = i - a;
          let f; if (corner) { const c = Math.round(w * 0.45); f = u < c ? 3.4 : u === c ? 5.6 : 4.7; } else f = u === 0 ? 2.8 : u === w - 1 ? 5.2 : 4.2;
          if (sunk) f -= 0.8; if (shade && u >= w - 2) f -= 1.2;
          for (let y = 0; y <= foot; y++) { const dip = Math.abs(u - (w - 1) / 2) < w / 4 ? 1 : 0;
            let t = y === 0 ? 7.0 : y === 1 ? (u === 0 ? 3.0 : f > 4 ? 6.0 : 5.0) : f - (y > 18 ? 0.4 : 0);
            if (y > 1 && u === 0) t = 1.2;
            if (y === cj + dip && u > 0) t = 1.5; if (y === cj + dip + 1 && u > 0) t += 0.8;
            if (y === foot) t -= 1.2; T.set(x0 + i, y, BAS, t); } } }
    });
    for (let y = 2; y < 28; y++) if (T.has(0, y)) T.add(0, y, -0.6);
  }),

  // 4. the gully bridge: a deck of cross planks on a timber truss (diagonal struts in alternate bays, thin iron tie rods for the verticals
  // with a washer and nut at each chord), its ends bearing on stepped stone corbels set in the gully's sides
  kind('app_trestle_bridge', 'Timber truss bridge on stone bearings', 34, (T, n, W, each) => {
    const PL = [4, 9, 15]; wetTop(T, W, false);
    each((x0, role) => {
      for (let i = 0; i < 16; i++) { const x = x0 + i, gap = PL.includes(i);
        for (let j = 2; j < 4; j++) T.set(x, j, OAK, gap ? 0.7 : 3.0 + (j === 2 ? 0.5 : 0) + (PL.includes(i + 1) ? 0.6 : 0) - (j === 3 ? 0.5 : 0) + (rh(role, i > 9 ? 2 : i > 4 ? 1 : 0, 6) - 0.5) * 0.7);
        T.set(x, 4, OAK, 1.0); [3.6, 3.0, 2.8, 1.4].forEach((v, j) => T.set(x, 5 + j, OAK, v)); [3.4, 2.8, 2.6, 1.2].forEach((v, j) => T.set(x, 22 + j, OAK, v)); }
      const strut = (ax, ay, bx, by) => seg(T, x0 + ax, ay, x0 + bx, by, 3, (x, y, u, s) => [OAK, 2.8 + (s > 0.6 ? 0.9 : s < -0.6 ? -0.9 : 0)]);
      // the verticals: a 1 px iron tie rod on the tile line, a washer against each chord and a nut on it (3 x 2)
      const rod = (L) => { for (let y = 9; y < 22; y++) T.set(L, y, IR, 1.6); for (const [yw, yn] of [[9, 10], [21, 20]]) for (let d = -1; d <= 1; d++) { T.set(L + d, yw, IR, 1.4 + (d === 1 ? 0.8 : 0)); T.set(L + d, yn, IR, 2.0 + (d === 1 ? 1.0 : d === -1 ? -0.4 : 0)); } };
      if (role === 'm') strut(2, 21, 14, 9); else if (role === 'a' || role === 'c') strut(2, 9, 14, 21);
      else if (role === 'w') strut(4, 9, 15, 21); else if (role === 'e') strut(1, 21, 12, 9);
      if (role !== 'w' && role !== 's') rod(x0);
      if (role !== 'e' && role !== 's') rod(x0 + 16);
      if (role === 'w' || role === 's') { T.rect(x0, 5, 3, 21, OAK, (i, j) => 3.0 + (i === 2 ? 0.8 : i === 0 ? -0.8 : 0)); bolt(T, x0, 7); bolt(T, x0, 23); }   // the end posts
      if (role === 'e' || role === 's') { T.rect(x0 + 13, 5, 3, 21, OAK, (i, j) => 3.0 + (i === 2 ? 0.8 : i === 0 ? -0.8 : 0)); bolt(T, x0 + 13, 7); bolt(T, x0 + 13, 23); }
      if (role === 'w' || role === 'e' || role === 's') {   // the bearing stones, stepping back into the gully side
        const L = role !== 'e', R = role !== 'w', st = (y0, hh, a, b) => { for (let j = 0; j < hh; j++) for (let i = a; i < b; i++) T.set(x0 + i, y0 + j, CYC, 4.2 + (j === 0 ? 1.2 : j === hh - 1 ? -1.3 : 0) + (i === b - 1 ? 0.8 : i === a ? -0.8 : 0)); };
        st(26, 4, L ? 0 : 4, R ? 16 : 12); st(30, 4, L ? 0 : 8, R ? 16 : 8);
        if (role === 's') { st(30, 4, 0, 5); st(30, 4, 11, 16); for (let j = 30; j < 34; j++) for (let i = 5; i < 11; i++) T.clear(x0 + i, j); }
      }
    });
  }),

  // 5. a guard post's platform: a plank floor on squared joists (their sawn ends in a row, no rings), a wall plate, and the pier head
  // under it: a capstone, then three courses of polygonal basalt stepping in to the pier, iron anchor straps let into the cap
  kind('app_guard_pier', 'Guard-post platform on a corbelled stone pier', 40, (T, n, W, each) => {
    oak(T, 0, W, 0, [4.4, 3.4, 3.2, 1.6], 7); wetTop(T, W); each((x0, role) => { if (role === 'm') butt(T, x0 + 5, 2, 3); if (role === 'c') butt(T, x0 + 12, 2, 3); });
    each((x0, role) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 5; j++) { const u = i % 8, inJ = u >= 1 && u <= 5, q = rh(role, i >> 3, 8);
      T.set(x0 + i, 4 + j, OAK, !inJ ? 0.6 + (j === 0 ? 0.3 : 0) : 2.6 + (q - 0.5) * 0.8 + (j === 0 ? 0.9 : 0) + (u === 5 ? 0.6 : u === 1 ? -0.5 : 0) - (j === 4 ? 0.6 : 0) - (q > 0.6 && u === 3 && j > 0 && j < 4 ? 1.1 : 0)); } });
    oak(T, 0, W, 9, [3.4, 3.0, 2.8, 1.2], 9);
    const ins = n === 1 ? [0, 1, 2, 4] : [0, 2, 5, 8];
    courses(T, W, [[13, 5, ins[0]]], (x, y, j, hh, i, w) => [BAS, [6.0, 5.0, 4.8, 4.6, 2.6][j] + (i === w - 1 ? 0.8 : i === 0 ? -0.8 : 0)]);
    // three courses of the road's polygonal basalt stepping in toward the pier: the bed joints kink between the tile lines (crossing
    // them level at rows 25 and 32), slanting head joints meet them at the kinks, so every stone is many-sided; each course's underside
    // where it oversails the one below is in shadow
    const NET = {
      m: [[[-1, 25], [4, 25], [8, 22], [12, 26], [17, 25]], [[-1, 32], [5, 34], [9, 31], [13, 32], [17, 32]], [[9, 17], [8, 22]], [[12, 26], [9, 31]], [[5, 34], [6, 41]]],
      a: [[[-1, 25], [5, 27], [10, 23], [17, 25]], [[-1, 32], [4, 30], [11, 34], [17, 32]], [[11, 17], [10, 23]], [[5, 27], [4, 30]], [[11, 34], [9, 41]]],
      c: [[[-1, 25], [3, 25], [7, 22], [11, 24], [17, 25]], [[-1, 32], [6, 31], [13, 33], [17, 32]], [[7, 17], [7, 22]], [[11, 24], [12, 29], [13, 33]], [[6, 31], [4, 41]]],
      w: [[[-1, 25], [6, 26], [11, 23], [17, 25]], [[-1, 32], [7, 33], [12, 30], [17, 32]], [[9, 17], [11, 23]], [[6, 26], [7, 33]], [[10, 31.2], [12, 41]]],
      e: [[[-1, 25], [4, 23], [9, 26], [17, 25]], [[-1, 32], [6, 30], [10, 33], [17, 32]], [[6, 17], [4, 23]], [[9, 26], [10, 33]], [[6, 30], [5, 41]]],
      s: [[[-1, 25], [5, 24], [10, 27], [17, 25]], [[-1, 32], [4, 33], [11, 30], [17, 32]], [[8, 17], [5, 24]], [[10, 27], [11, 30]], [[4, 33], [6, 41]]],
    };
    const band = (y) => (y < 25 ? 1 : y < 32 ? 2 : 3), F = face(BAS, { jt: 1.2, lit: 1.1, sh: 0.9, base: 3.8 });
    each((x0, role) => jnet(T, x0, 18, 40, NET[role], (x, y, d, nx, ny) => { const b = band(y), s = ins[b]; if (x < s || x >= W - s) return null;
      const r = F(x, y, {}, d, nx, ny, false); let v = r[1] - (b === 3 ? 0.3 : 0);
      if (x === s) v -= 0.8; if (x === W - s - 1) v += 0.8; if (y === 18) v -= 0.8;
      if ((y === 24 || y === 31) && (x < ins[b + 1] || x >= W - ins[b + 1])) v = 1.4;   // the underside where it oversails the course below
      if (y === 39) v -= 1.0; return [r[0], v]; }));
    each((x0, role) => { if (role === 'w' || role === 'e' || role === 'c' || role === 's') { const sx = x0 + (role === 'w' ? 10 : role === 'e' ? 4 : 7);
      T.rect(sx, 9, 2, 9, IR, (i, j) => 1.8 + (i ? 1.0 : 0) + (j === 0 ? 0.8 : 0)); bolt(T, sx, 10); bolt(T, sx, 15); } });
  }),
];
