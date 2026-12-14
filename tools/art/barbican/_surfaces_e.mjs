// Barbican surfaces, part E: vaults and ceilings seen from below (darker than the walls: they sit out of the light).
//  bb_passage_vault_slot (128) | bb_barrel_vault_ashlar | bb_guard_joists | bb_portcullis_roof_slots | bb_machicolation_underside | bb_beams_chain_eyes (128)
import { P, G, idx, hash, lift, cloud, SN, DP, IR, EA, WD, BK, SK, mkI, dressed, soot, tint, chip, rect, fit, rivet, rust, bar, board, courses, lay } from './_surfaces_kit.mjs';

export const PART_E = [
  // 25. the gate-passage vault: two ribs 14 wide (one at each edge of the tile), slate webbing in 8 px courses between, and a murder-hole slot 12 x 6 in the crown with soot round it
  { k: 'bb_passage_vault_slot', title: 'Gate-passage vault: ribs, webbing and a murder-hole slot', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, SN, 1), F = cloud(201, S, 6, 4), rows = courses(S, 16, 8, [24, 16, 32], (r) => (r * 11) % 24, 9);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 2.1 + (F(x, y) > 0.45 ? 0.4 : 0) + (hash(r, n, 3) - 0.5) * 0.6, { draft: 0, face: 0 }]);
    for (const x0 of [-7, 57]) { // a rib: a rounded moulding, lit on the east, a dark cheek on the west, joint every 16
      for (let y = 0; y < S; y++) for (let i = 0; i < 14; i++) { const t = [0.8, 2, 3, 3.6, 3.8, 3.8, 3.8, 3.8, 3.8, 4, 4.4, 4.8, 4.2, 1.4][i] + (y % 16 === 0 ? -1.2 : 0); P(im, x0 + i, y, idx(SN, t)); } }
    // the slot: 12 x 6 black through the crown between the ribs, a chamfered lit rim on its east and a sooted cheek
    const sx = 26, sy = 61; rect(im, sx - 1, sy - 1, 14, 8, (i, j) => idx(SN, (i === 0 || j === 0) ? 1 : 4)); rect(im, sx, sy, 12, 6, (i, j) => idx(DP, j < 2 ? 0 : 0.3));
    for (let j = -26; j < 0; j++) for (let i = -8; i < 20; i++) lift(im, sx + i, sy + j, -1.1 + (Math.abs(i - 6) > 9 ? 0.6 : 0));
    return im;
  } },
  // 26. a plain barrel vault: very long courses of ashlar 8 high, a ring joint every 32 and a few voussoirs picked out
  { k: 'bb_barrel_vault_ashlar', title: 'Barrel vault of long ashlar courses', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, SN, 1), F = cloud(203, S, 5, 3), rows = courses(S, 8, 8, [32, 32], (r) => 0, 4);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 2.2 + (hash(r, n, 4) - 0.5) * 0.8 + (F(x, y) > 0.4 ? 0.4 : 0), { draft: 1, face: 0.1 }]);
    for (let y = 0; y < S; y++) { P(im, 0, y, idx(SN, 0.4)); P(im, 32, y, idx(SN, 0.4)); }
    soot(im, 18, 8, 34, 6, -0.8);
    return im;
  } },
  // 27. guardroom joists: pale oak joists 12 wide every 32 with the boards of the floor above laid across them, dark between
  { k: 'bb_guard_joists', title: 'Guardroom ceiling: oak joists and floor boards', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, WD, 1);
    for (let r = 0; r < 8; r++) { const w = fit(S, [32, 24, 40], r * 3 + 5); let x = -((r * 15) % 19); w.forEach((ww, n) => { board(im, x, r * 8, ww, 8, WD, 1.5 + (hash(n, r, 5) - 0.5) * 0.5, { seed: 210 + r * 3 + n }); x += ww; }); }
    for (const x0 of [10, 42]) { for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) P(im, x0 + i, y, idx(WD, [2.8, 3.4, 3.6, 3.4, 3.2, 3.2, 3.2, 3.2, 3.4, 3.8, 4.2, 2][i] + (hash(i >> 2, y >> 3, 6) < 0.18 ? -0.5 : 0))); for (let y = 0; y < S; y++) { lift(im, x0 - 1, y, -1.4); lift(im, x0 + 12, y, -1); }
      for (let y = 6; y < S; y += 16) { P(im, x0 + 3, y, IR[2]); P(im, x0 + 4, y, IR[4]); P(im, x0 + 8, y + 8, IR[2]); P(im, x0 + 9, y + 8, IR[4]); } }
    return im;
  } },
  // 28. the roof of the portcullis chamber: heavy slabs, three chain slots 6 wide and 20 long cut through them, iron lips, dark above
  { k: 'bb_portcullis_roof_slots', title: 'Portcullis-chamber roof with chain slots', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, SN, 1), F = cloud(217, S, 5, 3), rows = courses(S, 4, 16, [32, 32], (r) => (r % 2) * 16, 11);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 2.2 + (hash(r, n, 3) - 0.5) * 0.7 + (F(x, y) > 0.45 ? 0.3 : 0), { face: 0.1 }]);
    for (const [sx, sy] of [[12, 4], [44, 20], [12, 36], [44, 52]]) { // slots through the slabs in a stagger: a dark hole, a lit iron lip on the east, rust under
      rect(im, sx - 1, sy - 1, 8, 22, (i, j) => idx(IR, i === 7 ? 4.2 : (i === 0 || j === 0) ? 2 : 1.6)); rect(im, sx, sy, 6, 20, (i, j) => idx(DP, j < 3 ? 0 : 0.3 + (i === 5 ? 0.6 : 0)));
      for (let j = 4; j < 18; j += 4) { P(im, sx + 2, sy + j, idx(IR, 4)); P(im, sx + 3, sy + j, idx(IR, 5)); } // a chain link showing in the dark
      rust(im, sx + 1, sy + 21, 6, 2); }
    return im;
  } },
  // 29. under the machicolation: the floor of the gallery is the slabs, four open slots 12 x 28 through it, the corbels' soffits dressed and chamfered
  { k: 'bb_machicolation_underside', title: 'Machicolation soffit with open slots', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, SN, 1), F = cloud(219, S, 5, 3), rows = courses(S, 8, 8, [32, 24, 16], (r) => (r * 7) % 20, 13);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 2.4 + (hash(r, n, 3) - 0.5) * 0.7 + (F(x, y) > 0.45 ? 0.3 : 0), { draft: 1, face: 0.1 }]);
    for (const [sx, sy] of [[6, 4], [38, 4], [22, 36], [54 - 64, 36]]) { // open slots: black with a dressed chamfer round them lit on the east
      rect(im, sx - 2, sy - 2, 16, 28, (i, j) => idx(SN, (i < 2 || j < 2) ? 1 : 4.4)); rect(im, sx, sy, 12, 24, (i, j) => idx(DP, j < 4 ? 0 : 0.3 + (i > 8 ? 0.4 : 0) + (j > 20 ? 0.4 : 0)));
      for (let j = 0; j < 24; j++) P(im, sx + 11, sy + j, idx(DP, 1 + (j % 8 < 4 ? 0.5 : 0))); // the far wall's coursing seen through
    }
    return im;
  } },
  // 30. iron-hung beams: two oak beams 16 deep across the tile, an eye plate 10 x 10 on each with a ring through it for the chain, boards dark between
  { k: 'bb_beams_chain_eyes', title: 'Beams with iron eye plates for the chains', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, BK, 1);
    for (let r = 0; r < 16; r++) board(im, 0, r * 8, S, 8, WD, 1.2 + (hash(r, 2, 4) - 0.5) * 0.4, { seed: 230 + r, sh: r * 9 });
    for (const y0 of [16, 80]) { board(im, 0, y0, S, 16, WD, 2.6, { seed: 240 + y0, seam: false }); for (let x = 0; x < S; x++) { lift(im, x, y0 + 16, -1.4); lift(im, x, y0 + 17, -0.8); } }
    for (const [ex, y0] of [[22, 16], [86, 80]]) { // the eye plate on the beam's face: iron 12 x 10, four bolts, a ring hanging in front of it
      rect(im, ex, y0 + 3, 14, 10, (i, j) => idx(IR, (i === 0 || j === 9) ? 1.4 : (i === 13 || j === 0) ? 4.6 : 3.2)); for (const [bx, by] of [[ex + 2, y0 + 4], [ex + 10, y0 + 4], [ex + 2, y0 + 9], [ex + 10, y0 + 9]]) rivet(im, bx, by, IR, 5);
      for (let a = 0; a < 26; a++) { const t = (a / 26) * 6.2832; const px = ex + 7 + Math.cos(t) * 4, py = y0 + 8 + Math.sin(t) * 4; P(im, px, py, idx(IR, 4 + Math.cos(t) * 1.4 - Math.sin(t) * 0.8)); P(im, px + 1, py, idx(IR, 3 + Math.cos(t))); }
      rust(im, ex + 5, y0 + 13, 4, 2); }
    return im;
  } },
];
