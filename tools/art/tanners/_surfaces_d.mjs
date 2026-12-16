// Tanners' Steps surfaces, part D: ceilings, the soffit seen side-on (roster in _surfaces_a.mjs). The engine shows the BOTTOM rows of
// a ceiling under the masonry, the mock its top: so each is a 128 x 32 band repeated four times down the torus (identical bands),
// its foot (rows 24..31) the edge that faces the room.
//  tn_ceil_loft_hides | tn_ceil_skein_poles | tn_ceil_louvre_roof | tn_ceil_steam_vault | tn_ceil_watch_beams
import { Img, P, G, idx, hash, lift, soak, mkI, rect, line, fit, cellMap, cid, cset, paintCells, rubbleMap, stud, skein, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, LT, DT, RB, CP, GL, PO, GD, HL, SK, DP, MI } from './_surfaces_kit.mjs';

const W = 128, B = 32;
// paint one band with f(band) and stack it four times
function bands(f, roll = 0) { const b = new Img(W, B); f(b); const im = new Img(W, W); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) im.d[y * W + x] = b.d[(((y - roll) % B + B) % B) * W + x]; return im; }
// band helpers: wrap x only, clip y to the band
const Pb = (b, x, y, c) => { if (y >= 0 && y < B) b.px(((Math.round(x) % W) + W) % W, y, c); };
const Gb = (b, x, y) => b.get(((Math.round(x) % W) + W) % W, y);
// step a pixel along a given ramp if it is on that ramp (lighter +, darker -)
const stepR = (b, R, x, y, d) => { if (y < 0 || y >= B) return; const c = Gb(b, x, y), i = R.indexOf(c); if (i >= 0) Pb(b, x, y, R[Math.max(0, Math.min(R.length - 1, i + d))]); };

export const ITEMS = [
  // 18. a drying loft's underside: the floor boards of the loft over, a pole carried under them on iron straps, and the hides thrown
  //     over the pole to dry, folded double and hanging, hair side out, each its own length, the lower edges soft and ragged
  { k: 'tn_ceil_loft_hides', title: 'Drying-loft poles under the boards, hides folded over them', kind: 'ceiling', paint() {
    return bands((b) => {
      for (let y = 0; y < B; y++) for (let x = 0; x < W; x++) Pb(b, x, y, idx(EA, y < 6 ? 1 : 0.4));
      for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) Pb(b, x, j, x % 21 === 0 && j < 5 ? idx(WD, 0.6) : idx(WD, [1.6, 2, 2, 1.8, 1.4, 0.8][j]));     // the loft's boards, end-on in a row
      for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) Pb(b, x, 8 + j, idx(WD, [3.2, 2.6, 2, 1.2][j]));                                    // the pole
      for (const sx of [14, 78]) { for (let j = 5; j < 12; j++) { Pb(b, sx, j, idx(IR, 1.4)); Pb(b, sx + 1, j, idx(IR, 2.6)); } }
      // the hides: x, width, length, ramp, base
      for (const [x0, w, len, R, t] of [[2, 20, 21, 'FC', 1.6], [24, 16, 17, 'LT', 2.2], [44, 22, 22, 'FC', 2.2], [70, 14, 16, 'GM', 1.4], [88, 22, 20, 'FC', 1.2], [112, 14, 18, 'LT', 1.8]]) {
        const RR = { FC, LT, GM }[R];
        // folded double over the pole, its hem is the skin's own outline: the legs hang lower as rounded lobes at the corners, the
        // belly between them rides up in a curve; the sides flare a little as they fall; hair lies in short downward strokes
        for (let i = -2; i < w + 2; i++) { const u = (i + 0.5) / w, lobe = Math.max(0, 1 - Math.abs(u - 0.12) / 0.14) * 4 + Math.max(0, 1 - Math.abs(u - 0.88) / 0.14) * 4, belly = Math.sin(Math.max(0, Math.min(1, u)) * Math.PI) * 3;
          const L = Math.round(len - 4 + lobe - belly + (hash(x0, 7, 5) < 0.5 && Math.abs(u - 0.5) < 0.08 ? 2 : 0));
          for (let j = 0; j < L; j++) { const flare = Math.floor(j / 7); if (i < -flare || i >= w + flare) continue; const y = 7 + j; let tt = t;
            if (j === 0) tt += 1; else if (j === 1) tt += 0.5; if (i >= w - 1 + flare - 0 && j > 1) tt += 0.6; else if (i <= -flare && j > 1) tt -= 0.6; if (j === L - 1) tt -= 0.8;
            if (j > 3 && j < L - 2 && hash(Math.floor((i + 40) / 2), Math.floor(j / 3), x0) < 0.12) tt -= 0.6;
            Pb(b, x0 + i, y, idx(RR, tt)); } }
        for (let i = 0; i < w; i++) Pb(b, x0 + i, 12, idx(RR, t - 0.8));                                                    // the fold's lip under the pole
      }
    }, 3);
  } },
  // 19. under a dye-house roof: the boards and a purlin, iron hangers let down from it to a skein pole, the hanks looped over it in
  //     bunches (shorter than the wall racks, one dye to a bunch), a gap between bunches where a pole's bare
  { k: 'tn_ceil_skein_poles', title: 'Skein poles hung from the purlins of a dye-house roof', kind: 'ceiling', paint() {
    return bands((b) => {
      for (let y = 0; y < B; y++) for (let x = 0; x < W; x++) Pb(b, x, y, idx(EA, 0.6));
      for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) Pb(b, x, j, idx(BK, [2, 2.6, 2.2, 1.2][j] + (x % 16 === 0 ? -1 : 0)));             // roof boards
      for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) Pb(b, x, 4 + j, idx(WD, [3, 2.6, 2.4, 2.2, 2, 1.6, 1][j] + (hash(Math.floor(x / 9), j, 3) < 0.15 && j > 0 && j < 6 ? -0.6 : 0)));   // the purlin
      for (const hx of [10, 74]) { for (let j = 11; j < 17; j++) { Pb(b, hx, j, idx(IR, 1.6)); Pb(b, hx + 1, j, idx(IR, 2.8)); } Pb(b, hx - 1, 11, idx(IR, 2)); Pb(b, hx + 2, 11, idx(IR, 2)); }
      for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) Pb(b, x, 16 + j, idx(WD, [3, 2.2, 1.2][j]));                                      // the pole
      const D = [[CP[0], CP[1], HL[4]], [GL[0], GL[1], PO[3]], [GD[0], RB[2], RB[3]], [GM[0], GM[1], GM[2]], [HL[2], HL[3], HL[4]]];
      let x = 14, bi = 0;
      while (x < W - 8) { const n = 4 + Math.floor(hash(x, 1, 4) * 3), d = D[bi % D.length];
        for (let k = 0; k < n && x < W - 6; k++) { if (x >= 70 && x <= 76) { x = 78; } const w = 5, len = 11 + Math.floor(hash(x, 2, 4) * 4);
          for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const dxc = i - 2; if (j >= len - 2 && Math.abs(dxc) > (j === len - 1 ? 1 : 1.5)) continue; const band = (i + j + k) % 4; let kk = band === 0 ? 0 : band < 3 ? 1 : 2; if (i === w - 1) kk = Math.min(2, kk + 1); if (i === 0) kk = 0; if (j === len - 1) kk = 0; Pb(b, x + i, 15 + j, d[kk]); }
          x += w + 1; }
        x += 5 + Math.floor(hash(x, 3, 4) * 6); bi++; }
    });
  } },
  // 20. the louvred ridge of a drying loft seen from below and side-on: a top rail and a sill, between them slats set slanting (so
  //     the rain runs out and the air in), the night between them; a rafter every 32 carries it
  { k: 'tn_ceil_louvre_roof', title: 'Louvred roof from below: slanting slats, night sky between', kind: 'ceiling', paint() {
    return bands((b) => {
      for (let y = 0; y < B; y++) for (let x = 0; x < W; x++) Pb(b, x, y, idx(SK, 1 + (y > 10 && y < 22 ? 0.6 : 0)));
      // slats: 45 degree bars 3 thick every 7 px, lit on their upper edge
      for (let y = 4; y < 27; y++) for (let x = 0; x < W; x++) { const u = ((x + y) % 7 + 7) % 7; if (u < 3) Pb(b, x, y, idx(WD, [2.8, 2.2, 1.4][u])); else if (u === 3) Pb(b, x, y, idx(EA, 0.6)); }
      for (let x = 0; x < W; x++) { for (let j = 0; j < 4; j++) Pb(b, x, j, idx(WD, [1.4, 2.4, 2, 1][j])); for (let j = 0; j < 5; j++) Pb(b, x, 27 + j, idx(WD, [3.2, 2.6, 2.2, 1.8, 0.8][j])); }
      for (let r = 0; r < W / 32; r++) { const x0 = r * 32 + 12; for (let y = 0; y < 27; y++) for (let i = 0; i < 6; i++) Pb(b, x0 + i, y, idx(WD, [1, 1.8, 2.2, 2.4, 2.8, 2][i])); }
    });
  } },
  // 21. a dye cellar's vault, damp-dark stone in thin long courses; where the boilers' steam meets it it condenses: pale mineral
  //     streaks run down the stones from the joints, wet dark patches spread round them, and a bead hangs at each streak's foot
  { k: 'tn_ceil_steam_vault', title: "Dye cellar's vault streaked pale by boiler steam", kind: 'ceiling', paint() {
    return bands((b) => {
      const S = 32, M = new Int32Array(W * B).fill(-1); let k = 0;
      for (const [y0, h, sd] of [[0, 10, 1], [10, 11, 2], [21, 11, 3]]) { const ws = fit(W, (n, q) => 10 + Math.floor(q * 16), sd); let x = -Math.floor(hash(sd, 1, 6) * 10); for (const w of ws) { for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const X = ((x + i) % W + W) % W; M[(y0 + j) * W + X] = k; } k++; x += w; } }
      const id = (x, y) => (y < 0 || y >= B ? -2 : M[y * W + (((x % W) + W) % W)]);
      for (let y = 0; y < B; y++) for (let x = 0; x < W; x++) { const c = id(x, y); if (c < 0) { Pb(b, x, y, idx(DP, 0.6)); continue; } const up = id(x, y - 1) !== c, dn = id(x, y + 1) !== c, rt = id(x + 1, y) !== c; Pb(b, x, y, idx(ST, [1.6, 2, 1.8][c % 3] + (up ? 0.8 : dn ? -0.8 : 0) + (rt && !up ? 0.5 : 0))); }
      // damp: dark patches round the streaks; the streaks: pale mineral runs 1..2 wide from a joint down over the next stone
      for (const [x0, y0, len, w0] of [[8, 0, 16, 6], [30, 10, 14, 5], [47, 0, 24, 7], [66, 21, 10, 4], [83, 10, 18, 6], [101, 0, 12, 5], [118, 21, 9, 4]]) {
        // the wet: a dark tongue wider than the streak, narrowing as it runs
        for (let j = 0; j < len + 2; j++) { const y = y0 + j; if (y >= B) break; const hw = (w0 / 2 + 1.5) * (1 - j / (len + 4)); for (let i = -Math.ceil(hw) - 1; i <= Math.ceil(hw) + 1; i++) if (Math.abs(i + 0.5) <= hw && hash(x0 + i, y >> 1, 4) < 0.8) stepR(b, ST, x0 + i, y, -1); }
        // the mineral film: the stone paled where it runs (a ramp step, not a new colour), ragged-edged, fading as it goes, and the
        // joint it comes from crusted white along a short length
        for (let j = 0; j < len; j++) { const y = y0 + j; if (y >= B) break; const hw = Math.max(0.5, w0 / 3 + (hash(x0, j >> 1, 9) - 0.5) * 1.4 - (j > len - 3 ? 1 : 0)); const l = Math.round(-hw), r = Math.round(hw) - 1;
          for (let i = l; i <= r; i++) stepR(b, ST, x0 + i, y, 1 + (i === r && j < len * 0.6 ? 1 : 0)); }
        for (let i = -w0; i < w0; i++) { const y = y0 === 0 ? 0 : y0 - 1; if (Math.abs(i) < w0 - (hash(i, x0, 2) < 0.4 ? 1 : 0)) Pb(b, x0 + i, y, idx(LM, i > 0 ? 1.2 : 0.7)); }
      }
    }, 5);
  } },
  // 22. the Lantern Watch house's ceiling: tarred boards, joists running into the room (their ends in a row, chamfered, the chamfers
  //     painted oxblood), a summer beam under them across the room, and the iron hooks the lanterns hang from
  { k: 'tn_ceil_watch_beams', title: 'Watch-house joists and summer beam, oxblood chamfers, lantern hooks', kind: 'ceiling', paint() {
    return bands((b) => {
      for (let y = 0; y < B; y++) for (let x = 0; x < W; x++) Pb(b, x, y, idx(IR, 0.6));
      for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) Pb(b, x, j, idx(IR, [1.6, 2, 1.8, 1.4, 0.8][j] + (x % 12 === 0 && j < 4 ? -0.8 : 0)));   // tarred boards
      // joist ends: 10 wide, 14 high, every 16, standing on the summer beam; end grain with a dark check; the lower arrises chamfered
      // and the chamfer painted oxblood (a stripe each side, stopped short of the beam)
      for (let k = 0; k < W / 16; k++) { const x0 = k * 16 + 3;
        for (let j = 0; j < 14; j++) for (let i = 0; i < 10; i++) Pb(b, x0 + i, 5 + j, idx(IR, 1.8 + (i === 9 ? 0.8 : i === 0 ? -0.6 : 0) + (j === 0 ? -0.8 : 0) + (i === 4 && j > 3 && j < 9 ? -0.6 : 0)));
        for (let j = 2; j < 12; j++) { Pb(b, x0 + 1, 5 + j, idx(CP, 0)); Pb(b, x0 + 8, 5 + j, idx(CP, 1)); } }
      // the summer beam: across, 8 high, tarred, its lower arrises chamfered oxblood, studs where it was strapped
      for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) Pb(b, x, 19 + j, j === 7 ? idx(CP, 0) : j === 6 ? idx(CP, 1) : idx(IR, [2.6, 2.2, 2, 1.8, 1.6, 1.4][j]));
      for (let x = 7; x < W; x += 32) { Pb(b, x, 21, idx(IR, 3.4)); Pb(b, x + 1, 21, idx(IR, 4.2)); Pb(b, x, 22, idx(IR, 1.2)); Pb(b, x + 1, 22, idx(IR, 2)); }
      // lantern hooks under the beam: a ring plate and an open hook, the point turned up
      for (const hx of [22, 86]) { Pb(b, hx - 1, 27, idx(IR, 2)); Pb(b, hx, 27, idx(IR, 3.6)); Pb(b, hx + 1, 27, idx(IR, 2.4)); Pb(b, hx, 28, idx(IR, 3)); Pb(b, hx, 29, idx(IR, 3)); Pb(b, hx, 30, idx(IR, 2.6)); Pb(b, hx + 1, 31, idx(IR, 2.6)); Pb(b, hx + 2, 31, idx(IR, 3)); Pb(b, hx + 3, 30, idx(IR, 3.4)); Pb(b, hx - 1, 31, idx(IR, 1.6)); }
    });
  } },
];
