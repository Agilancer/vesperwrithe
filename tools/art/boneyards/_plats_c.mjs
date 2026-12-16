// The Bone Yards ledges, part c (roster in _plats_a.mjs): the five that hang on chains (ENV.iron), eye plates at x 2..5 and W-6..W-3.
import { mk, gl, hash, idx, LM, BN, WD, IR, RU, BZ, GR, DT, BK, OL, Z, variant, eyes } from './_plats_kit.mjs';
import { P } from './_plats_a.mjs';
const FB = Z.fleshB;

export const ITEMS = [
  // C1 -- a limb of the old yew, slung in iron collars where the tree can no longer bear it; the top worn smooth by feet
  mk('byp_chain_yew_limb', 'yew limb slung in iron collars, flaking fluted bark, worn top', 18, OL, (img, n, W, T) => {
    const depth = (x) => { const e = Math.min(x, W - 1 - x); return e < 5 ? 11 + e : 16; };
    for (let x = 0; x < W; x++) { const i = x & 15, d = depth(x);
      for (let y = 0; y < d; y++) { const f = y / (d - 1); let R = WD, t = f < 0.12 ? 3.4 : f < 0.4 ? 2.9 : f < 0.7 ? 2.5 : f < 0.88 ? 2 : 1.5;   // a round limb, lit from above
        if (y === 0) t = 4; else if (y === d - 1) t = 1;
        else for (let k = 0; k < 3; k++) { const ry = 4 + k * 4 + Math.round(Math.sin(((i + k * 5) / 16) * 6.283) * 1.2); if (y === ry && ry < d - 2) t -= 0.8; else if (y === ry - 1 && ry < d - 2) t += 0.3; }   // the flutes
        if ((x === 0 || x === W - 1) && y > 0) t -= 0.8; P(img, x, y, R, t); } }
    T((x0, r, t) => { const v = variant(t, n);
      // flaking bark plates: a lit plate with a dark lifted edge under it
      for (let k = 0; k < 2; k++) { const fx = x0 + 2 + Math.floor(hash(k, t + v, 41) * 10), fy = 5 + Math.floor(hash(k, t, 42) * 6);
        P(img, fx, fy, RU, 2.6); P(img, fx + 1, fy, RU, 2.4); P(img, fx + 2, fy, RU, 2); P(img, fx, fy + 1, WD, 1.3); P(img, fx + 1, fy + 1, WD, 1.3); }
      if (v === 1) gl(img, x0 + 6, 8, '.hh.|bbbh|.bb.', { h: idx(GR, 3), b: idx(GR, 2) });                     // a lichen patch
    });
    for (const cx of [1, W - 7]) for (let y = 0; y < depth(cx + 3); y++) for (let i = 0; i < 6; i++) P(img, cx + i, y, IR, y === 0 ? 4 : i === 0 ? 1.4 : i === 5 ? 3.2 : i === 4 && y % 5 === 2 ? 4 : 2.3);
    eyes(img, W, 1);
  }, { chain: true }),

  // C2 -- a coped freestone coffin lid hoisted to be set over a grave, gripped at each end in an iron clamp shoe
  mk('byp_chain_coped_slab', 'coped freestone coffin lid in iron clamp shoes, nailhead on its chamfer', 13, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const end = x === 0 ? -0.7 : x === W - 1 ? 0.5 : 0;
      [2.8, 2.4, 2.1, 1.9, 0.9, 1.6, 1.6, 1.6, 1.5, 1.1, 0.6].forEach((t, y) => P(img, x, y, LM, t + (y ? end : 0))); }
    T((x0, r, t) => { const v = variant(t, n);
      for (const s of [3, 11]) gl(img, x0 + s - 1, 5, '.h.|bhd|.d.', { h: idx(LM, 2.5), b: idx(LM, 1.9), d: idx(LM, 0.9) });       // nailhead
      if (r === 'w' || r === 's') gl(img, x0 + 7, 1, '.h.|hbh|.d.', { h: idx(LM, 2.8), b: idx(LM, 2.4), d: idx(LM, 1.3) });           // the head of the carved cross
      else { for (let i = 0; i < 16; i++) P(img, x0 + i, 2, LM, 2.3); }                                                                // its shaft along the ridge
      if (v === 1 || r === 'c') gl(img, x0 + 6 + v, 8, '.hb|bbs', { h: idx(BZ, 4.6), b: idx(BZ, 3.6), s: idx(BZ, 2.6) });               // orange lichen
    });
    for (const cx of [1, W - 7]) { for (let y = 0; y < 12; y++) for (let i = 0; i < 6; i++) P(img, cx + i, y, IR, y === 0 ? 4 : i === 0 ? 1.4 : i === 5 ? 3.1 : 2.3);
      for (let i = -1; i < 7; i++) { P(img, cx + i, 11, IR, 3); P(img, cx + i, 12, IR, 1.3); } }                                       // the shoe turns under the slab
    eyes(img, W, 1);
  }, { chain: true }),

  // C3 -- an elm coffin in the iron cradle the catacomb lowers it in: lid moulding, iron grips along the side, a breastplate at the head
  mk('byp_chain_coffin_cradle', 'elm coffin in an iron cradle: lid moulding, iron grips, breastplate at the head', 20, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, end = x === 0 ? -0.8 : x === W - 1 ? 0.5 : 0;
      [3.8, 3.2, 2.2, 3, 1.1].forEach((t, y) => P(img, x, y, WD, t + (y ? end : 0)));
      for (let y = 5; y < 15; y++) P(img, x, y, BK, (y === 5 ? 0.6 : y < 8 ? 2.2 : y < 12 ? 1.9 : 1.6) + end * 0.6);               // the black cloth cover
      if ((x & 3) === 1) for (const sy of [6, 13]) { P(img, x, sy, IR, 4); }                                                         // the studded border
      [2.9, 1.5].forEach((t, j) => P(img, x, 15 + j, WD, t + end));
      [3, 1.4].forEach((t, j) => P(img, x, 17 + j, IR, t + (x === 0 ? -0.8 : 0))); }                                                    // the cradle bar under it
    T((x0, r, t) => { const v = variant(t, n);
      if (r === 'w' && n > 1) {                                                                                                         // the breastplate
        for (let y = 6; y < 13; y++) for (let i = 5; i < 14; i++) { if ((y === 6 || y === 12) && (i === 5 || i === 13)) continue; const rim = y === 6 || y === 12 || i === 5 || i === 13;
          P(img, x0 + i, y, IR, rim ? (y === 6 || i === 13 ? 3.6 : 2) : 2.8); }
        for (const y of [8, 10]) for (let i = 7; i < 12; i++) if (hash(i, y, t) < 0.7) P(img, x0 + i, y, IR, 1.8);
      } else if (r !== 's') {                                                                                                           // a drop grip
        for (const gx of [3, 11]) gl(img, x0 + gx - 1, 8, 'hhb|hdb|bbs', { h: idx(IR, 3.8), b: idx(IR, 2.6), d: idx(IR, 0.6), s: idx(IR, 1.6) });
        for (let i = 3; i < 12; i++) { P(img, x0 + i, 11 + (i > 4 && i < 10 ? 1 : 0), IR, 3.4); P(img, x0 + i, 12 + (i > 4 && i < 10 ? 1 : 0), IR, 1.4); }
      }
    });
    for (const cx of [1, W - 6]) for (let y = 0; y < 19; y++) for (let i = 0; i < 5; i++) P(img, cx + i, y, IR, y === 0 ? 4 : i === 0 ? 1.4 : i === 4 ? 3.1 : 2.2);
    eyes(img, W, 1);
  }, { chain: true }),

  // C4 -- the grave boards laid round an open grave, two weathered deal planks slung in iron stirrups, clay on their lower edge
  mk('byp_chain_grave_boards', 'two weathered deal grave boards in iron stirrups, clay on the lower edge', 12, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, end = x === 0 ? -0.8 : x === W - 1 ? 0.6 : 0;
      [3.1, 2.6, 2.4, 2.3, 1.2].forEach((t, y) => P(img, x, y, FB, t + (y ? end : 0) + (y === 2 && (i < 5 || i > 9) ? -0.3 : 0)));
      [2.5, 2.2, 2.1, 1.9, 1.1, 0.6].forEach((t, j) => P(img, x, 5 + j, FB, t + end + (j === 2 && (i > 2 && i < 13) ? -0.3 : 0))); }
    T((x0, r, t) => { const v = variant(t, n);
      if (r === 'm' || r === 'c' || r === 'a') { P(img, x0 + 8, 1, FB, 4); P(img, x0 + 8, 2, FB, 1.2); P(img, x0 + 8, 6, FB, 3.6); P(img, x0 + 8, 7, FB, 1.2); }   // nail heads
      if (v === 1) gl(img, x0 + 4, 2, '.dd.|dbbd|.dd.', { d: idx(FB, 1.2), b: idx(FB, 2.8) });                                         // a knot
      for (let k = 0; k < 2; k++) { const cx = x0 + 1 + Math.floor(hash(k, t, 51) * 11), w = 3 + Math.floor(hash(k, t, 52) * 3);         // clay picked up off the spoil
        for (let i = 0; i < w; i++) { P(img, cx + i, 9, DT, 2.6); if (i > 0) P(img, cx + i, 10, DT, 1.8); } }
    });
    for (const cx of [1, W - 7]) { for (let y = 0; y < 11; y++) for (let i of [0, 5]) P(img, cx + i, y, IR, y === 0 ? 4 : i === 5 ? 3.2 : 1.8);
      for (let i = 0; i < 6; i++) { P(img, cx + i, 11, IR, 2.6); } }
    eyes(img, W, 1);
  }, { chain: true }),

  // C5 -- the iron skip the diggers fill with spoil at the foot of a deep grave and the crane lifts out: rolled rim, cover straps, clay
  mk('byp_chain_spoil_skip', 'riveted iron spoil skip: rolled rim, cover straps, dried clay', 18, OL, (img, n, W, T) => {
    const inset = (y) => (y < 4 ? 0 : Math.floor((y - 3) * 0.45));
    for (let y = 0; y < 17; y++) for (let x = inset(y); x < W - inset(y); x++) { const i = x & 15, le = x === inset(y), re = x === W - 1 - inset(y);
      let t = [4, 3.2, 1.3][y] ?? (y === 16 ? 0.8 : y === 15 ? 1.6 : 2.2); if (y > 2 && le) t -= 0.7; if (y > 2 && re) t += 0.7;
      if (y > 2 && y < 15 && (i === 0 || i === 1)) t = i === 0 ? 2.7 : 1.7;                                                              // the cover strap at each seam
      P(img, x, y, IR, t); }
    T((x0, r, t) => { const v = variant(t, n);
      for (const ry of [5, 9, 13]) if (x0 > 0 || inset(ry) === 0) { P(img, x0, ry, IR, 4); P(img, x0 + 1, ry, IR, 2.6); }
      if (x0 > 0) { P(img, x0 + 1, 10, RU, 1.6); P(img, x0 + 1, 11, RU, 1.2); }                                                         // rust run under a rivet
      if (r !== 's') { const cx = x0 + 3 + Math.floor(hash(t, v, 61) * 7), w = 4 + Math.floor(hash(t, 2, 61) * 3), cy = 10 + Math.floor(hash(t, 3, 61) * 3);
        for (let i = 0; i < w; i++) { if (i > 0) P(img, cx + i, cy, DT, 3); P(img, cx + i, cy + 1, DT, 2.4); if (i > 1 && i < w - 1) P(img, cx + i - 1, cy + 2, DT, 1.8); } }
      if (v === 1) { P(img, x0 + 7, 6, IR, 3); P(img, x0 + 8, 6, IR, 3); P(img, x0 + 6, 7, IR, 1.6); P(img, x0 + 9, 7, IR, 1.6); }        // a dent
    });
    for (const cx of [1, W - 7]) for (let y = 0; y < 6; y++) for (let i = 0; i < 6; i++) P(img, cx + i, y, IR, y === 0 ? 4 : i === 0 ? 1.4 : i === 5 ? 3.1 : y === 5 ? 1.6 : 2.4);   // the lug plates
    eyes(img, W, 1);
  }, { chain: true }),
];
