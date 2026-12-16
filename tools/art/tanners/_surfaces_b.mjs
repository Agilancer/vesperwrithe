// Tanners' Steps surfaces, part B: walls of timber, hide and wool (roster in _surfaces_a.mjs).
//  tn_loft_louvres | tn_pegged_hides | tn_skein_racks | tn_tanbark_stack | tn_watch_planking
import { settle, P, G, idx, hash, lift, soak, mkI, rect, line, fit, field, paintCells, cellMap, cid, cset, pit, box, stud, pole, skein, oldStain, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, LT, DT, RB, CP, CPP, GL, PO, GD, HL, MADDER, WOAD, WELD, MADDER_O, WOAD_O, WELD_O, LIQUOR_O } from './_surfaces_kit.mjs';

// a hide's outline as it is pegged out to dry: a body with the neck at the top, the four legs pulled out into points at the corners
// and a tail stub at the foot; a peg at every point and at the middle of every long side; the edge between two pegs is pulled in
// (the scallop of a pegged skin). Every hide gets its own proportions. Returns { inside(x, y), pegs: [[x, y]] } (local coordinates).
function hideShape(w, h, seed) {
  const q = (n) => hash(n, seed, 91) - 0.5, fl = hash(seed, 2, 93) < 0.5;
  const leg = 0.08 + hash(seed, 1, 92) * 0.1, base = [[0.42, 0.02], [0.58, 0.02], [0.63, 0.15], [0.8, 0.2], [0.98 + leg * 0.2, 0.1 - leg * 0.3], [0.85, 0.33], [0.87, 0.5], [0.85, 0.66], [0.99, 0.92 + leg * 0.2], [0.72, 0.85], [0.56, 0.9], [0.5, 0.99], [0.44, 0.9], [0.28, 0.85], [0.01, 0.9 + leg * 0.1], [0.15, 0.66], [0.13, 0.5], [0.15, 0.33], [0.02 - leg * 0.2, 0.12 - leg * 0.2], [0.2, 0.2], [0.37, 0.15]];
  const pts = base.map(([u, v], k) => [((fl ? 1 - u : u) + q(k) * 0.07) * w, (v + q(k + 40) * 0.05) * h]);
  // pegs at the points that stick out (legs, neck, tail, flanks); the others are the hollows between them
  const pegIdx = [0, 1, 4, 6, 8, 11, 14, 16, 18], pegs = pegIdx.map((k) => pts[k]);
  const poly = []; for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length]; poly.push(a); const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]); const dx = w / 2 - mx, dy = h / 2 - my, dl = Math.hypot(dx, dy) || 1; poly.push([mx + (dx / dl) * len * 0.12, my + (dy / dl) * len * 0.12]); }
  const inside = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if (((yi > y) !== (yj > y)) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  return { inside, pegs };
}

export const ITEMS = [
  // 6. a drying loft's louvres: oak posts and rails, boards set slanting so the rain runs off and the air goes through, each board's
  //    lit lip and its shadow on the dark gap under it; through the gaps the hides hung inside show in slices; a board gone, one split
  { k: 'tn_loft_louvres', title: 'Drying-loft louvres between oak posts, hides glimpsed in the gaps', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 0);
    const bays = [[0, 44], [44, 42], [86, 42]], PO_W = 6;
    // the hides inside: pale, raw and tanned skins hung on poles at different heights; only the gaps will show them
    const inside = new Int8Array(S * S).fill(-1), hides = [[10, 4, 20, 46, 0], [36, 30, 14, 40, 1], [58, 8, 22, 52, 2], [92, 20, 18, 44, 0], [112, 0, 16, 38, 1], [70, 70, 20, 50, 1], [20, 72, 18, 44, 2], [100, 80, 22, 40, 0]];
    hides.forEach(([x0, y0, w, h, kind]) => { for (let j = 0; j < h; j++) { const ww = Math.round(w * (j < 3 ? 0.9 : 1 - Math.max(0, j - h * 0.7) / h * 0.8)); for (let i = 0; i < ww; i++) { const X = ((x0 + i + Math.round((w - ww) / 2)) % S + S) % S, Y = ((y0 + j) % S + S) % S; inside[Y * S + X] = kind * 4 + (i < 2 ? 0 : i > ww - 3 ? 2 : 1); } } });
    const HIDE = [[FC, 0.6], [GM, 0.4], [LT, 1]];
    for (const [bx, bw] of bays) {
      for (let y = 0; y < S; y++) { const r = y % 64; const rail = r < 7, j = (r - 7) % 7, gap = !rail && j >= 4;
        for (let x = bx + PO_W; x < bx + bw; x++) { const xi = x - bx - PO_W, W = bw - PO_W;
          if (rail) { P(im, x, y, idx(WD, [3.4, 2.8, 2.4, 2.2, 2, 1.6, 0.8].slice(r)[0] + (xi === W - 1 ? 0.5 : 0))); continue; }
          const board = Math.floor((r - 7) / 7), missing = (bx === 44 && board === 4 && Math.floor(y / 64) === 0), split = bx === 86 && board === 2 && Math.floor(y / 64) === 1 && xi > 14 && xi < 26;
          if (gap || missing) { const h = inside[y * S + x], deep = j === 4 || (missing && j === 0); if (h >= 0) { const [R, b] = HIDE[h >> 2]; P(im, x, y, idx(R, b + 0.7 + (h & 3) * 0.5 - (deep ? 0.8 : 0))); } else P(im, x, y, idx(EA, deep ? 0 : 0.6)); continue; }
          // the board's face: lit lip, the face, the shaded lower edge; a short grain cluster here and there along it
          let t = [3.2, 2.5, 2.1, 1.6][j] + (xi === W - 1 ? 0.4 : xi === 0 ? -0.6 : 0); if (j > 0 && j < 3 && hash(Math.floor((xi + board * 5) / 6), board + y, 7) < 0.18) t -= 0.6;
          if (split && j === 2) t = 0.6;
          // the blade is housed slanting in the posts: at each end its section shows, a lit sloping edge over a dark wedge
          if (xi < 3 && j > xi) { P(im, x, y, idx(EA, j === xi + 1 ? 1.4 : 0.6)); continue; } if (xi < 3 && j === xi) t += 0.8;
          P(im, x, y, idx(WD, t));
        }
      }
      // the post: 6 wide, oak, east face lit, the rails' tenons pinned through it
      for (let y = 0; y < S; y++) for (let i = 0; i < PO_W; i++) P(im, bx + i, y, idx(WD, [1.4, 2.4, 2.8, 3, 3.3, 2][i] + (y % 64 === 0 ? 0.6 : 0)));
      for (const y of [2, 66]) { rect(im, bx + 2, y, 2, 2, (i, j) => idx(WD, j === 0 ? 4 : 1.6)); }
    }
    return settle(im);
  } },
  // 7. stretched hides pegged flat on a wall of boards to dry: every skin its own shape (legs, neck, a tail stub), the edge scalloped
  //    between the pegs that hold it, tension lines running in from each peg; flesh sides limed pale, hair sides dark, one tanned red
  { k: 'tn_pegged_hides', title: 'Stretched hides pegged flat on boards, each its own shape', kind: 'wall', paint() {
    const S = 128, im = mkI(S, WD, 1.6);
    // the boards behind: upright, 10..14 wide, a dark joint, a nail pair at each cross batten
    const ws = fit(S, (n, q) => 10 + Math.floor(q * 5), 17); let x = 0;
    for (const w of ws) { const t = [1.4, 1.8, 2.1][Math.floor(hash(x, 1, 17) * 3)]; for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) P(im, x + i, y, idx(WD, i === 0 ? 0.4 : t + (i === w - 1 ? 0.5 : 0) + (hash(x + i, y >> 3, 18) < 0.06 ? -0.6 : 0)));
      for (const y of [30, 94]) { P(im, x + 3, y, idx(IR, 2)); P(im, x + w - 4, y, idx(IR, 2)); } x += w; }
    // the hides: x, y (top left), w, h, colour [R, base], seed
    const H = [[0, 2, 44, 56, [GM, 2], 1], [48, 12, 34, 42, [FC, 2.3], 2], [86, 0, 40, 58, [FC, 1.4], 3], [14, 64, 32, 42, [LT, 2.6], 4], [52, 60, 42, 62, [GM, 1.6], 5], [98, 66, 30, 44, [FC, 2.8], 6]];
    for (const [hx, hy, w, h, [R, b], sd] of H) { const { inside, pegs } = hideShape(w, h, sd), I = (i, j) => inside(i + 0.5, j + 0.5);
      for (let j = -2; j < h + 2; j++) for (let i = -2; i < w + 2; i++) { if (!I(i, j)) continue;
        const up = !I(i, j - 1), dn = !I(i, j + 1), rt = !I(i + 1, j), lf = !I(i - 1, j);
        let t = b + (i > w * 0.55 && j < h * 0.4 ? 0.5 : 0);                              // the skin is lit a touch toward its upper right
        if (up || rt) t += 0.9; else if (dn || lf) t -= 0.9;
        { const u = i / w - 0.5, v = j / h - 0.5, a = Math.atan2(v, u); if (Math.hypot(u * 1.6, v) * (1 + 0.25 * Math.sin(a * 4 + sd)) < 0.16 + 0.05 * Math.sin(sd)) t += R === LT ? 0.6 : -0.5; }   // the thick of the back, a step off the rest
        P(im, hx + i, hy + j, idx(R, t)); }
      // the shadow the skin's thickness throws on the boards (west and under)
      for (let j = -2; j < h + 3; j++) for (let i = -3; i < w + 2; i++) if (!I(i, j) && (I(i + 1, j) || I(i, j - 1) || I(i + 1, j - 1))) lift(im, hx + i, hy + j, -1);
      // a backbone line down the middle of the skin, and the tension lines from each peg toward the heart
      for (let j = Math.round(h * 0.18); j < Math.round(h * 0.82); j++) if (j % 5 < 3) lift(im, hx + Math.round(w / 2 + Math.sin(j * 0.2 + sd) * 0.8), hy + j, -0.6);
      for (const [px, py] of pegs) { const dx = w / 2 - px, dy = h / 2 - py, d = Math.hypot(dx, dy) || 1; for (let k = 2; k < 5; k++) lift(im, hx + Math.round(px + (dx / d) * k), hy + Math.round(py + (dy / d) * k), -0.5);
        const X = hx + Math.round(px), Y = hy + Math.round(py); P(im, X, Y, idx(WD, 4)); P(im, X + 1, Y, idx(WD, 3)); P(im, X, Y + 1, idx(WD, 2)); P(im, X + 1, Y + 1, idx(EA, 1)); }
    }
    return settle(im);
  } },
  // 8. skeins (twisted hanks of wool) hung on poles to dry, the dyer's batches side by side: madder, woad, weld and undyed, each hank
  //    folded over its pole (the fold rides over the pole), the twist in three tones; the poles on iron brackets; the wet ones drip
  { k: 'tn_skein_racks', title: 'Dyed skeins on poles: madder, woad, weld and undyed', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    // a dark board wall behind (it is all but hidden)
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const b = Math.floor(x / 16); P(im, x, y, idx(EA, x % 16 === 0 ? 0.4 : 1.4 + (hash(b, 1, 3) < 0.4 ? 0.5 : 0) + ((x % 16) === 15 ? 0.4 : 0))); }
    const BATCH = [[CPP[1], CPP[2], CPP[3]], [HL[2], HL[3], HL[4]], [GL[0], GL[1], PO[3]], [PO[1], PO[2], PO[3]], [GD[0], RB[2], RB[3]], [GD[0], GD[1], RB[2]], [GM[0], GM[1], GM[2]], [BN[0], BN[1], LM[2]]];
    for (const [py, sd] of [[4, 1], [68, 2]]) {
      // the pole: round, 4 rows, oak, carried on iron brackets every 64 (a strap down to a spike in the wall)
      for (let x2 = 0; x2 < S; x2++) for (let j = 0; j < 4; j++) P(im, x2, py + 1 + j, idx(WD, [3.6, 3, 2.4, 1.2][j]));
      for (let x2 = 0; x2 < S; x2++) lift(im, x2, py + 5, -1);
      for (const bx of [30, 94]) { rect(im, bx, py - 3, 3, 10, (i, j) => idx(IR, 2.4 + (i === 2 ? 1 : i === 0 ? -0.8 : 0) + (j === 0 ? 0.8 : 0))); rect(im, bx - 1, py + 7, 5, 2, (i, j) => idx(IR, j === 0 ? 3 : 1.4)); }
      // the batches: runs of 3..5 hanks of one dye, then another; each hank covers the pole where it is folded over it
      let x = 2, bi = Math.floor(hash(sd, 1, 81) * 8);
      while (x < S - 6) { const n = 3 + Math.floor(hash(x, sd, 82) * 3), D = BATCH[bi % 8];
        for (let k = 0; k < n && x < S - 6; k++) { const w = 6 + (hash(x, sd, 83) < 0.4 ? 1 : 0), len = 30 + Math.floor(hash(x, sd, 84) * 18);
          if ((x >= 28 && x <= 33) || (x >= 92 && x <= 97)) { x += 4; continue; }                                         // leave the brackets clear
          skein(im, x, py, w, len, D, { twist: 5, flip: k % 2 === 1, seed: x + sd, tie: [EA[1], EA[2]] });
          if (bi % 8 < 6 && hash(x, sd, 85) < 0.4) { const L = 4 + Math.floor(hash(x, sd, 88) * 5); for (let j = 0; j < L; j++) { const yy = py + len - 1 + j; soak(im, x + 2, yy, [D[0], D[0], D[1], D[1]], 0); if (j < L - 2) soak(im, x + 3, yy, [D[0], D[0], D[1], D[1]], 0); } }   // wet dye runs down the boards under a dripping hank
          x += w + 1 + (hash(x, sd, 86) < 0.3 ? 1 : 0); }
        x += 2; bi += 1 + Math.floor(hash(x, sd, 87) * 3); }
    }
    return settle(im);
  } },
  // 9. oak bark stripped for the pits, stacked in a wall to dry: long slabs laid in close courses, each its own thickness, the ends
  //    curling up off the slab below; most lie bark-out (grey, cracked into the oak's long plates), some face-up, showing the
  //    orange-tan inner bark the tanners want; a few gaps where curls do not meet
  { k: 'tn_tanbark_stack', title: 'Oak tanbark slabs stacked in close courses to dry', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 0.4), M = cellMap(S), info = [];
    const hs = fit(S, (n, q) => 6 + Math.floor(q * 4), 11); let y = 0, k = 0;
    hs.forEach((h, r) => { const ws = fit(S, (n, q) => 18 + Math.floor(q * 30), 300 + r); let x = -Math.floor(hash(r, 1, 5) * 16);
      for (const w of ws) { const curlL = hash(k, 2, 5) < 0.45 ? 2 + Math.floor(hash(k, 7, 5) * 2) : 0, curlR = hash(k, 3, 5) < 0.45 ? 2 + Math.floor(hash(k, 8, 5) * 2) : 0, sg = 3 + Math.floor(hash(k, 4, 5) * 4);
        for (let i = 0; i < w - 1; i++) { const lift0 = i < curlL ? curlL - i : (w - 2 - i) < curlR ? curlR - (w - 2 - i) : 0;
          const top = (hash(Math.floor(i / sg), k, 6) < 0.25 ? 1 : 0) - lift0, bot = h - 1 - lift0;
          for (let j = top; j < bot; j++) cset(M, x + i, y + j, k); }
        info[k] = { x, y, w, h, face: hash(k, 9, 5) < 0.24, t: [0, -0.4, 0.3][Math.floor(hash(k, 10, 5) * 3)] }; k++; x += w; }
      y += h; });
    for (let y2 = 0; y2 < S; y2++) for (let x2 = 0; x2 < S; x2++) { const id = cid(M, x2, y2); if (id < 0) { P(im, x2, y2, idx(EA, cid(M, x2, y2 - 1) >= 0 ? 0 : 0.6)); continue; }
      const s = info[id], up = cid(M, x2, y2 - 1) !== id, dn = cid(M, x2, y2 + 1) !== id, rt = cid(M, x2 + 1, y2) !== id, lf = cid(M, x2 - 1, y2) !== id;
      if (s.face) { const gr = hash(Math.floor((x2 - s.x) / 5), y2, id) < 0.18; P(im, x2, y2, idx(WD, 3 + s.t + (up ? 1 : 0) - (dn ? 1.2 : 0) + (rt && !up ? 0.5 : 0) - (gr && !up ? 0.6 : 0))); continue; }
      // bark-out: the oak's grey plates, split by long fissures that run along the slab and step across now and then
      if (dn) { P(im, x2, y2, idx(WD, 2.6 + (rt ? 0.6 : 0))); continue; }                                                 // the edge of the inner bark under the plates
      const lane = Math.floor((y2 - s.y + Math.floor((x2 - s.x) / 9) % 2) / 2), fis = hash(Math.floor((x2 - s.x + lane * 4) / 7), lane, id) < 0.3 && ((x2 - s.x + lane * 3) % 7) < 4;
      P(im, x2, y2, fis && !up ? idx(BK, 1.6) : idx(hash(id, 11, 5) < 0.5 ? LM : BK, (hash(id, 11, 5) < 0.5 ? 0.6 : 3.4) + s.t + (up ? 0.9 : 0) + (rt && !up ? 0.5 : 0) - (lf && !up ? 0.4 : 0))); }
    return settle(im);
  } },
  // 10. the Lantern Watch's house: a frame of stiles and rails painted oxblood (worn back to the wood at the arrises), and in every
  //     panel the boards laid DIAGONALLY and tarred black, the slant turned panel by panel so the wall reads in chevrons; a dull
  //     sheen where the tar ran thick; iron studs at every crossing and down the rails
  { k: 'tn_watch_planking', title: 'Watch-house panels of diagonal tarred boards in an oxblood frame', kind: 'wall', paint() {
    const S = 128, im = mkI(S, IR, 1), F = 64, SW = 7, RH = 6;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const pi = Math.floor(x / F), pj = Math.floor(y / F), dir = (pi + pj) % 2 ? 1 : -1;
      const u = (((x + dir * y) % 8) + 8) % 8, bd = ((((x + dir * y) >> 3) % 16) + 16) % 16, q = hash(bd, pi * 2 + pj, 3);
      let t = 1.4 + (q < 0.3 ? -0.3 : q > 0.75 ? 0.3 : 0) + (u === 0 ? -0.9 : u === 1 ? 0.7 : 0);
      P(im, x, y, idx(IR, t)); }
    // the tar's sheen: short lit runs along a few boards, in clusters
    for (let n = 0; n < 12; n++) { const x = Math.floor(hash(n, 1, 4) * S), y = Math.floor(hash(n, 2, 4) * S), dir = (Math.floor(x / F) + Math.floor(y / F)) % 2 ? 1 : -1, w = 3 + Math.floor(hash(n, 3, 4) * 4);
      for (let i = 0; i < w; i++) { P(im, x + i, y - dir * i, idx(IR, 2.6 + (i === 1 ? 0.6 : 0))); P(im, x + i + 1, y - dir * i, idx(IR, 2.2)); } }
    // the frame: oxblood, the arrises worn to the wood in clusters, lit on the top and east edges
    const paint = (x, y, edge, lit) => { const worn = edge && hash(x >> 1, y >> 1, 7) < 0.4; P(im, x, y, worn ? idx(WD, 1.4 + (lit ? 0.8 : 0)) : idx(CP, 0.8 + (lit ? 0.8 : 0) - (edge && !lit ? 0.5 : 0))); };
    for (let k = 0; k < S / F; k++) { const px = k * F;
      for (let y = 0; y < S; y++) { for (let i = 0; i < SW; i++) paint(px + i, y, i === 0 || i === SW - 1, i >= SW - 2); P(im, px - 1, y, idx(IR, 0.4)); P(im, px + SW, y, idx(IR, 0.2)); }
      for (let x = 0; x < S; x++) { if ((x % F) < SW) continue; const ry = k * F; for (let j = 0; j < RH; j++) paint(x, ry + j, j === 0 || j === RH - 1, j === 0); P(im, x, ry + RH, idx(IR, 0.2)); P(im, x, ry - 1, idx(IR, 0.6)); } }
    // iron studs: domed heads 3 x 3 at the crossings and along the rails
    const dome = (x, y) => { P(im, x, y, idx(IR, 3)); P(im, x + 1, y, idx(IR, 4.2)); P(im, x + 2, y, idx(IR, 3)); P(im, x, y + 1, idx(IR, 2)); P(im, x + 1, y + 1, idx(IR, 3)); P(im, x + 2, y + 1, idx(IR, 3.6)); P(im, x, y + 2, idx(IR, 0.6)); P(im, x + 1, y + 2, idx(IR, 1.4)); P(im, x + 2, y + 2, idx(IR, 1.6)); };
    for (let k = 0; k < S / F; k++) for (let k2 = 0; k2 < S / F; k2++) { dome(k * F + 2, k2 * F + 1); dome(k * F + 2, k2 * F + 32); for (let x = 20; x < F; x += 16) dome(k * F + x, k2 * F + 1); }
    return settle(im);
  } },
];
