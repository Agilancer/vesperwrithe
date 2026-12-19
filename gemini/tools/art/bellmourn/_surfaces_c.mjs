// Bellmourn surfaces, part C: roofs, boards and glazing (all 128).
//  slate_fishtail | clay_pantile | thatch_combed | plank_shutter_oxblood | board_batten_stable | lead_came_panes | shop_dado_green
import { mkI, P, G, rect, field, idx, hash, lift, ring, beam, runs, split, ST2, WO, HA, EAR, DE, IRN, GRS, LEF, BK, BLU, AMB, E, line, disc } from './_surfaces_kit.mjs';
const CAR = E.carpet, GL = E.glass;
const rc2 = (im, x, y, w, h) => rect(im, x, y, w, h, (i, j) => IRN[j === 0 ? 4 : 2]);

export const PART_C = [
  // 9. slate roof: fish-tail slates in 5 to 6 px courses, each foot overlapping the course below and throwing a shadow on it, a slipped slate, a bare batten, moss on the north-facing feet
  { k: 'slate_fishtail', title: 'Fish-tail slates in 5 to 6 px courses', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DE, 3), rows = split(S, 22), F = field(101, S, 6, 4), SW = 12;
    for (let r = 21; r >= 0; r--) { const y0 = rows[r], ch = rows[r + 1] - rows[r], off = (r % 2) * (SW >> 1);
      for (let n = -1; n < S / SW + 1; n++) { const x = n * SW + off - 0, h = hash(((n % 11) + 11) % 11, r, 5), slip = h > 0.93 ? 2 : 0, hh = ch + 3;
        const b = 3.5 + (h < 0.25 ? -0.9 : h > 0.7 ? 0.8 : 0) + (F(x + 6, y0) > 0.5 ? 0.6 : 0) - (F(x + 6, y0) < -0.5 ? 0.5 : 0);
        if (r === 4 && n === 6) { rect(im, x, y0, SW, hh, (i, j) => idx(WO, j < 2 ? 1.2 : 2.2 - (j % 3 === 2 ? 1 : 0))); rect(im, x, y0 + hh - 1, SW, 1, DE[0]); continue; } // a slate lost: the batten and the dark of the loft
        for (let i = 0; i < SW; i++) { const mid = (SW - 1) / 2, u = (i - mid) / (mid + 0.6), drop = Math.round((1 - Math.sqrt(Math.max(0, 1 - u * u))) * 2.6), h2 = hh - drop + slip;
          for (let j = 0; j < h2; j++) { let t = b + (j < 1 ? 1.2 : 0) - (j >= h2 - 2 ? 0.6 : 0) + (i === SW - 1 ? 1 : i === 0 ? -1.2 : 0); if (j === h2 - 1) t += 0.9; P(im, x + i, y0 + j, idx(ST2, t)); }
          // the shadow the foot throws on the course below
          for (let k = 0; k < 2; k++) lift(im, x + i, y0 + h2 + k, k ? -1.2 : -2.2);
          if (hash(n, r, 11) < 0.22 && i > 2 && i < SW - 3 && h2 > 3) P(im, x + i, y0 + h2 - 1, idx(GRS, i % 2 ? 2 : 1.4)); }
        if (h > 0.55 && h < 0.7) { P(im, x + SW - 4, y0 + 1, GL[3]); P(im, x + SW - 3, y0 + 1, GL[3]); P(im, x + SW - 3, y0 + 2, GL[2]); } // a wet glint on the lit shoulder
      } }
    return im;
  } },
  // 10. clay pantiles in 10 to 11 px courses, each course set half a tile over from the one above: every tile a hollow trough and a
  // round roll, lit from the upper left in hard bands (the trough's far wall and the roll's left shoulder take the moon, a bright crest
  // line on the roll, its right flank in shade), a round lip at the foot of each roll, the course above throwing a dark band on its head.
  // A few whole tiles a step paler or darker, two lichen crusts; no mid-tone noise.
  { k: 'clay_pantile', title: 'Clay pantiles in staggered 10 to 11 px courses, trough and roll, moonlit crests', kind: 'wall', paint() {
    const S = 128, R = HA, im = mkI(S, R, 2), rows = split(S, 12), PWD = 16;
    //            trough ......................... roll ...........................
    const prof = [2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 5, 4, 3, 2];
    for (let r = 0; r < 12; r++) { const y0 = rows[r], ch = rows[r + 1] - y0, off = (r % 2) * (PWD >> 1);
      for (let c = 0; c < S / PWD; c++) { const h = hash(c, r, 15), dv = h < 0.14 ? -1 : h > 0.94 ? 1 : 0, x0 = c * PWD + off;
        for (let j = 0; j < ch; j++) for (let i = 0; i < PWD; i++) { let t = Math.min(6, prof[i] + dv);
          if (j < 2) t = Math.min(t, 2) - (j === 0 ? 1 : 0);                       // the foot of the course above shades the head
          else if (j === ch - 1) { if (i >= 9) t = i === 9 || i === 15 ? 1 : t + (i < 12 ? 0 : -1); else t = 1; }   // the roll's round lip; the trough runs under the next course
          else if (j === ch - 2 && i >= 9 && i <= 15) t = i === 15 ? t - 1 : t + (i === 10 || i === 11 ? 0 : 0);
          if (i === 0 && j >= 2) t = Math.min(t, 1);                                  // the joint where this trough tucks under the last roll
          P(im, x0 + i, y0 + j, idx(R, t)); }
        // lichen: a small crust on two tiles, on the lit trough, never one pixel
        if (h > 0.45 && h < 0.5) rect(im, x0 + 3, y0 + 4, 3, 2, (i, j) => idx(GRS, i === 2 && j === 1 ? 2 : 3)); } }
    return im;
  } },
  // 11. thatch laid in courses of 6 px: each course a lit butt edge, soft vertical combing in two close straw tones, a shadow under the lip, a hazel spar every fourth course
  { k: 'thatch_combed', title: 'Combed straw thatch in 6 px courses', kind: 'wall', paint() {
    const S = 128, im = mkI(S, WO, 3), rows = split(S, 21);
    for (let r = 0; r < 21; r++) { const y0 = rows[r], ch = rows[r + 1] - y0;
      for (let j = 0; j < ch; j++) for (let x = 0; x < S; x++) { const g = hash(x >> 1, r, 5); let t = 3.3 + (g < 0.3 ? -0.5 : g > 0.75 ? 0.4 : 0) + (x % 2 ? 0.2 : -0.1); if (j === 0) t += 1.4; else if (j === 1) t += 0.5; else if (j >= ch - 2) t -= j === ch - 1 ? 1.8 : 0.8; P(im, x, y0 + j, idx(WO, t)); }
      if (r % 4 === 3) for (let x = 0; x < S; x++) { P(im, x, y0 + 2, idx(WO, x % 8 < 5 ? 2.6 : 1.8)); } }
    return im;
  } },
  // 12. shutters of unequal planks (6 to 12 wide) painted a faded, greyed oxblood and flaked to grey oak, two leaves with iron strap hinges, a drop-bar of oak across both in iron keepers
  { k: 'plank_shutter_oxblood', title: 'Oxblood plank shutters, hinge straps and a drop-bar', kind: 'wall', paint() {
    const S = 128, im = mkI(S, WO, 2), F = field(121, S, 8, 6);
    let x0 = 0; for (const w of runs(S, [6, 8, 10, 12], 7, 5)) { const tone = hash(x0, 1, 31);
      for (let j = 0; j < S; j++) for (let i = 0; i < w; i++) { let R = CAR, t = tone > 0.7 ? 1 : 0, edge = i === w - 1; if (edge) { R = HA; t = 3; } if (i === 0) { R = EAR; t = 1; }   // oxblood a step down and greyed: no bright carpet red, the lit plank edge a weathered grey-rose
        const f = F(x0 + i, j) + (hash(x0, j >> 3, 2) - 0.5) * 0.3; if (f > 0.4 && i > 0) { R = WO; t = 1.8 + (i === w - 1 ? 0.5 : 0) + (hash(i, j >> 2, x0) < 0.3 ? -0.5 : 0); }
        P(im, x0 + i, j, idx(R, t)); } x0 += w; }
    for (const y of [14, 98]) for (const [lx, flip] of [[0, false], [64, true]]) {
      const e = (i) => (flip ? lx + 63 - i : lx + i);
      for (let i = 0; i < 40; i++) { const th = i < 28 ? 5 : 5 - Math.floor((i - 28) / 4); for (let j = 0; j < th; j++) P(im, e(i + 2), y + j + (i > 28 ? 1 : 0), idx(IRN, j === 0 ? 4 : j === th - 1 ? 1.4 : 2.6)); }
      for (const nx of [8, 16, 24, 32]) { P(im, e(nx), y + 1, IRN[5]); P(im, e(nx + 1), y + 1, IRN[3]); P(im, e(nx), y + 2, IRN[3]); P(im, e(nx + 1), y + 2, IRN[1]); }
      for (let j = -1; j < 7; j++) for (let i = 0; i < 4; i++) { const ring = (i === 0 || i === 3 || j === -1 || j === 6); if (ring && !((i === 0 || i === 3) && (j === -1 || j === 6))) P(im, e(i - 1), y + j, idx(IRN, 3.4)); }
    }
    // the drop-bar: an oak beam across both leaves in two iron keepers
    for (let j = 0; j < 8; j++) for (let x = 0; x < S; x++) { const g = hash((x / 9) | 0, j, 6); P(im, x, 54 + j, idx(WO, (j === 0 ? 3.6 : j === 7 ? 1 : 2.6) + (g < 0.2 ? -0.5 : 0))); }
    for (let x = 0; x < S; x++) { lift(im, x, 62, -1.6); lift(im, x, 63, -0.8); }
    for (const kx of [14, 78]) { rc2(im, kx, 51, 10, 3); rc2(im, kx, 62, 10, 3); for (let j = 51; j < 65; j++) { P(im, kx, j, IRN[3]); P(im, kx + 9, j, IRN[4]); } P(im, kx + 4, 52, IRN[5]); P(im, kx + 4, 63, IRN[5]); }
    for (let y = 0; y < S; y++) { P(im, 63, y, DE[0]); P(im, 0, y, DE[0]); }
    return im;
  } },
  // 13. stable wall: boards 14 wide with a 3 px batten over every joint, nailed, weathered grey, knots, two girt rails across, gaps where boards have shrunk
  { k: 'board_batten_stable', title: 'Board-and-batten stable wall with girt rails', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 3), PERIOD = 16, F = field(131, S, 8, 4);
    for (let n = 0; n < S / PERIOD; n++) { const x0 = n * PERIOD, tn = hash(n, 1, 41);
      for (let j = 0; j < S; j++) for (let i = 0; i < PERIOD; i++) { let t, R = WO; const g = hash((j / (5 + (i % 3) * 3)) | 0, i + n * 16, 12);
        if (i < 3) { t = [1.9, 2.5, 3.2][i] + 0.5 - (g < 0.2 ? 0.6 : 0); if (i === 2) t += 0.4; R = WO; } // batten
        else { t = 2.1 + (tn < 0.3 ? -0.5 : tn > 0.75 ? 0.4 : 0) + (g < 0.22 ? -0.7 : g > 0.9 ? 0.5 : 0) + (F(x0 + i, j) > 0.5 ? 0.5 : 0); if (i === 3) t -= 0.9; if (i === PERIOD - 1) t -= 0.4; R = WO; if (hash(n, j >> 4, 5) < 0.12 && j % 16 > 6 && j % 16 < 10 && i > 7 && i < 10) t = 0.2; }
        P(im, x0 + i, j, idx(R, t)); }
      for (let y = 6; y < S; y += 16) { P(im, x0 + 1, y, IRN[4]); P(im, x0 + 2, y, IRN[2]); } // nail heads on the batten
      // a knot in some boards: ring and eye
      if (hash(n, 2, 41) < 0.5) { const ky = 12 + Math.floor(hash(n, 3, 41) * 100); rect(im, x0 + 7, ky, 4, 6, (i, j) => idx(WO, (i === 0 || i === 3 || j === 0 || j === 5) ? 0.8 : 1.6)); rect(im, x0 + 8, ky + 2, 2, 2, WO[0]); }
    }
    // the girts: two horizontal rails, wider, nailed through the boards, one a brace plank
    for (const y of [24, 88]) { for (let j = 0; j < 7; j++) for (let x = 0; x < S; x++) { const g = hash((x / 9) | 0, j + y, 14); P(im, x, y + j, idx(WO, (j === 0 ? 3.6 : j === 6 ? 1.2 : 2.7) + (g < 0.2 ? -0.5 : 0))); } for (let x = 6; x < S; x += 16) { P(im, x, y + 3, IRN[4]); P(im, x + 1, y + 3, IRN[2]); } for (let x = 0; x < S; x++) lift(im, x, y + 7, -1.2); }
    return im;
  } },
  // 14. a leaded casement wall: panes 13 x 13 held by lead came in an oak grid, most dark with a moon glint, some warm with a lamp behind; a wide mullion and transom every fourth
  { k: 'lead_came_panes', title: 'Small leaded panes in an oak grid', kind: 'wall', paint() {
    const S = 128, im = mkI(S, WO, 2), Q = 16;
    for (let qy = 0; qy < 8; qy++) for (let qx = 0; qx < 8; qx++) { const x0 = qx * Q + 3, y0 = qy * Q + 3, W = 13, h = hash(qx, qy, 51), lit = hash(qx >> 1, qy >> 1, 52) < 0.22 && ((qx >> 1) + (qy >> 1)) % 2 === 0;
      for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) { let c; const came = i === 0 || j === 0 || i === W - 1 || j === W - 1;
        if (came) c = IRN[(i === W - 1 || j === 0) ? 3 : 1]; else if (lit) c = idx(AMB, 1); else c = idx(GL, 0.9 + (h > 0.8 ? -0.5 : 0));
        P(im, x0 + i, y0 + j, c); }
      if (!lit) { for (let k = 0; k < 3; k++) { P(im, x0 + 8 + k, y0 + 5 - k, GL[2]); P(im, x0 + 9 + k, y0 + 5 - k, GL[3]); } }
    }
    // the oak grid: top and east edges lit
    for (let qx = 0; qx < 8; qx++) { const wide = qx % 4 === 0; for (let j = 0; j < S; j++) for (let i = 0; i < 3; i++) P(im, qx * Q + i, j, idx(WO, [2, 3, 3.4][i] - (wide ? 0.2 : 0))); }
    for (let qy = 0; qy < 8; qy++) for (let x = 0; x < S; x++) for (let j = 0; j < 3; j++) P(im, x, qy * Q + j, idx(WO, [3.8, 3, 2][j] - (qy % 4 === 0 ? 0 : 0.2)));
    for (let qx = 0; qx < 8; qx += 4) for (let j = 0; j < S; j++) { P(im, qx * Q - 1, j, WO[1]); }
    return im;
  } },
  // 15. a painted shop dado: plaster above a moulded rail, green tongue-and-groove boarding with beaded joints below, a skirting; paint chipped at the foot
  { k: 'shop_dado_green', title: 'Green shop dado: rail, beaded boarding, skirting', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HA, 5), F = field(141, S, 8, 6);
    for (let y = 0; y < 72; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(HA, 5.4 - (y < 2 ? 1 : 0))); }
    for (let k = 0; k < 12; k++) { const y = Math.floor(hash(k, 1, 7) * 70), x = Math.floor(hash(k, 2, 7) * S), l = 14 + Math.floor(hash(k, 3, 7) * 22); for (let i = 0; i < l; i++) lift(im, x + i, y, 0.9); }
    // the rail: a cap, a bead, a hollow, drawn as bands
    const rail = [5.8, 5, 3.6, 3.2, 3, 2.4, 1.4]; rail.forEach((t, j) => { for (let x = 0; x < S; x++) P(im, x, 72 + j, idx(GRS, t * 0.75 + 0.4)); });
    for (let x = 0; x < S; x++) { lift(im, x, 79, -1.4); lift(im, x, 80, -0.9); }
    // boarding: 8 px tongue-and-groove, a bead (lit) beside each groove (dark)
    for (let j = 80; j < 124; j++) for (let x = 0; x < S; x++) { const i = x % 8, b = hash(x >> 3, j >> 5, 3); let t = 3 + (b < 0.25 ? -0.5 : b > 0.8 ? 0.3 : 0); if (i === 0) t = 0.8; else if (i === 1) t = 4.4; else if (i === 7) t += 0.5; if (j < 83) t -= 0.9; P(im, x, j, idx(GRS, t)); }
    // flaked paint at the foot shows bare oak
    for (let x = 0; x < S; x++) { const d = 3 + Math.round((F(x * 2, 100) + 1) * 2.4); for (let k = 0; k < d; k++) if (hash(x >> 1, k, 4) > 0.2 && x % 8 > 1) P(im, x, 123 - k, idx(WO, 2.4 - (k === d - 1 ? 0.6 : 0))); }
    // skirting
    for (let j = 124; j < 128; j++) for (let x = 0; x < S; x++) P(im, x, j, idx(GRS, [4.8, 3.4, 2.6, 1.2][j - 124]));
    return im;
  } },
];
