// The Chapel's surfaces, part G: the rebuilt pieces from the critics' first round.
// effigy_slabs (256 floor), saints_plaster, reredos_niches, oak_bell_wainscot, angel_roof_panels, raven_corbel_table,
// tooled_ashlar, leaking_vault, stair_crypt_salt, salt_bloom_stone. surfaces.mjs swaps these in for the first drafts by key.
import { mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, WX, fld, sd, inEll } from './_surfaces_kit.mjs';
import { HF, ell, box, rbox, poly, seg, arc, any, not, both, glyphMask, clampT } from './_surfaces_hf.mjs';

// ---- 1. effigy slabs: a knight and a prelate lying in low relief, head on a pillow, hands joined, a beast at the feet
function effigySlab(hf, x0, kind) {
  const X = (v) => x0 + v, S = (f) => (x, y) => f(x - x0, y);       // local coordinates 0..128
  const L = (fn, lv, mark = 1) => hf.set(S(fn), lv, mark);
  const ink = (fn) => hf.stroke(S(fn));
  // pillow with tassels
  L(rbox(38, 8, 90, 44, 6), 2); L(ell(38, 8 + 2, 3, 3), 3); L(ell(90, 10, 3, 3), 3); L(ell(38, 42, 3, 3), 3); L(ell(90, 42, 3, 3), 3);
  if (kind === 0) {
    // KNIGHT, head 64 / 28: mail coif, open face, gorget, surcoat, belt, joined hands, sword, shield, lion
    L(ell(64, 28, 13, 15), 7); L(ell(64, 31, 7, 9), 5);            // coif ring, face dish
    L(ell(64, 31, 6, 8), 6.5);                                     // the face itself, a little proud
    L(box(54, 41, 74, 50), 6); L(ell(64, 48, 12, 4), 6.5);          // gorget
    L(poly([[44, 50], [84, 50], [88, 60], [85, 122], [43, 122], [40, 60]]), 6);          // surcoat
    L(seg(44, 58, 41, 82, 8), 7); L(seg(84, 58, 87, 82, 8), 7);                          // upper arms
    L(seg(42, 82, 58, 92, 7), 8); L(seg(86, 82, 70, 92, 7), 8);                          // forearms to the hands
    L(rbox(59, 82, 69, 104, 3), 9);                                                      // hands joined, fingers up
    L(box(43, 112, 85, 118), 8); L(rbox(60, 111, 68, 119, 1), 9);                        // sword belt and buckle
    L(poly([[44, 118], [84, 118], [90, 146], [38, 146]]), 6);                            // skirt of the surcoat
    L(rbox(42, 144, 62, 192, 6), 6); L(rbox(66, 144, 86, 192, 6), 6);                    // legs in mail
    L(ell(52, 162, 9, 6), 7.5); L(ell(76, 162, 9, 6), 7.5);                              // knee cops
    L(poly([[42, 188], [62, 188], [60, 202], [50, 206], [44, 200]]), 7); L(poly([[66, 188], [86, 188], [84, 200], [78, 206], [68, 202]]), 7);   // sabatons
    // sword: pommel, grip, crossguard, scabbard down the left side
    L(ell(30, 92, 3.5, 3.5), 9); L(box(28.5, 95, 31.5, 104), 8); L(box(21, 104, 40, 108), 9); L(rbox(27, 108, 33, 196, 2), 8); L(poly([[27, 196], [33, 196], [30, 204]]), 8);
    ink((x, y) => x > 29.2 && x < 30.8 && y > 111 && y < 193);
    // kite shield on the right
    L(poly([[92, 56], [118, 56], [118, 88], [105, 118], [92, 88]]), 7);
    L(ell(105, 76, 5, 5), 9); ink((x, y) => x > 104 && x < 106 && y > 60 && y < 112); ink((x, y) => y > 84 && y < 86 && x > 94 && x < 116);
    // face and mail carving
    ink((x, y) => y > 26 && y < 28 && ((x > 58 && x < 62) || (x > 66 && x < 70)));
    ink((x, y) => x > 63 && x < 65 && y > 29 && y < 35); ink((x, y) => y > 38 && y < 39.5 && x > 61 && x < 67);
    ink((x, y) => y > 46 && y < 47.5 && x > 54 && x < 74);
    for (const fx of [50, 57, 71, 78]) ink((x, y) => x > fx && x < fx + 1.4 && y > 120 && y < 142);
    // the lion couched at the feet: mane, head, body, paws, tail
    L(ell(70, 228, 34, 13), 3); L(ell(38, 227, 16, 16), 4); L(ell(38, 228, 10, 10), 5.5);
    L(seg(100, 224, 114, 214, 4.5), 3); L(ell(115, 211, 5, 6), 4.5);
    L(ell(58, 243, 9, 4.5), 4); L(ell(82, 243, 9, 4.5), 4);
    ink((x, y) => y > 225 && y < 226.6 && ((x > 32 && x < 36) || (x > 40 && x < 44))); ink((x, y) => x > 37.2 && x < 39 && y > 227 && y < 233); ink((x, y) => y > 234 && y < 235.4 && x > 34 && x < 42);
    ink((x, y) => x > 64 && x < 65.2 && y > 218 && y < 240); ink((x, y) => x > 76 && x < 77.2 && y > 218 && y < 240);
  } else {
    // PRELATE: mitre, face, amice, chasuble with a Y orphrey, alb hem, shoes, crozier on the right, hound at the feet
    L(ell(64, 34, 11, 13), 6); L(ell(64, 36, 6.5, 8), 6.5);
    L(poly([[51, 28], [77, 28], [72, 12], [64, 3], [56, 12]]), 8); L(box(51, 24, 77, 29), 8.5);                      // mitre and its fillet
    L(seg(52, 30, 46, 50, 3.5), 7); L(seg(76, 30, 82, 50, 3.5), 7);                                                    // lappets
    L(box(55, 44, 73, 52), 6); L(ell(64, 51, 11, 4), 6.5);
    L(poly([[44, 52], [84, 52], [90, 92], [94, 170], [34, 164], [38, 92]]), 5.5);                                      // chasuble
    L(poly([[58, 52], [70, 52], [69, 166], [59, 166]]), 7);                                                            // orphrey
    L(seg(46, 64, 62, 100, 6), 7); L(seg(82, 64, 66, 100, 6), 7);                                                      // the Y of the pallium
    L(poly([[38, 164], [90, 164], [92, 182], [36, 182]]), 4.5);                                                        // alb below
    L(seg(40, 84, 54, 96, 9), 8); L(seg(88, 84, 74, 96, 9), 8);                                                        // forearms in alb sleeves
    L(rbox(53, 88, 63, 104, 3), 9.5); L(rbox(65, 88, 75, 104, 3), 9.5);                                                // the hands
    L(ell(52, 188, 8, 8), 6); L(ell(76, 188, 8, 8), 6); L(poly([[46, 193], [58, 193], [52, 204]]), 6); L(poly([[70, 193], [82, 193], [76, 204]]), 6);
    // crozier: shaft, knop, crook and its curl
    L(seg(102, 212, 102, 62, 3.4), 9); L(ell(102, 92, 4.2, 4.2), 10); L(ell(102, 140, 3.6, 3.6), 9.5);
    L(arc(109, 56, 7.5, 3.1416, 7.6, 3.4), 9); L(ell(102.5, 49, 2.8, 2.8), 10);
    // face, mitre and chasuble carving
    ink((x, y) => y > 33 && y < 34.5 && ((x > 58 && x < 62) || (x > 66 && x < 70)));
    ink((x, y) => x > 63 && x < 65 && y > 35 && y < 41); ink((x, y) => y > 44 && y < 45.2 && x > 61 && x < 67);
    ink((x, y) => x > 63.3 && x < 64.7 && y > 8 && y < 26); ink((x, y) => y > 15 && y < 16.2 && x > 58 && x < 70);
    for (const [fx, y0, y1] of [[44, 100, 160], [50, 112, 162], [78, 112, 162], [84, 100, 160]]) ink((x, y) => x > fx && x < fx + 1.4 && y > y0 && y < y1);
    for (const fx of [42, 49, 56, 66, 73, 80]) ink((x, y) => x > fx && x < fx + 1.3 && y > 168 && y < 180);
    for (const cy of [112, 130, 148]) ink((x, y) => ((y > cy && y < cy + 1.4 && x > 60 && x < 68) || (x > 63.3 && x < 64.7 && y > cy - 4 && y < cy + 5)));
    // hound at the feet, curled, collared, ear drooping
    L(ell(58, 228, 30, 13), 3); L(ell(92, 224, 11, 9), 4.5); L(seg(98, 228, 113, 234, 7), 4.5); L(ell(86, 213, 5, 8), 5.5);
    L(seg(30, 222, 20, 212, 4), 3); L(seg(20, 212, 22, 202, 3.2), 3.5); L(ell(50, 243, 9, 4.5), 4); L(ell(72, 243, 9, 4.5), 4);
    ink((x, y) => y > 221 && y < 222.6 && x > 91 && x < 96); ink((x, y) => x > 79 && x < 80.4 && y > 218 && y < 240); ink((x, y) => y > 226 && y < 227.4 && x > 106 && x < 112);
  }
}
export const PART_G = [
  { k: 'effigy_slabs', title: 'Tomb slabs with effigies: a knight and a prelate', kind: 'floor', paint() {
    const S = 256, tx = mk(S), hf = new HF(S);
    effigySlab(hf, 0, 0); effigySlab(hf, 128, 1);
    hf.soften(1); const sh = hf.shade(0.9);
    const fig = (x, y) => hf.m[hf.i(x, y)] === 1;
    // slab faces: lit left edge, dark right edge; joint between the slabs and at the foot of the tile
    tx.paint((x, y) => { const lx = x % 128, dark = x < 128 ? 0 : 1; let t = 5 - dark * 0.6;
      if (lx === 0 || y === 0) return idx(ST, 1); if (lx === 1 || y === 1) t += 1; if (lx === 127 || y === 255) t -= 1.6;
      const k = y * 256 + x; const m = fig(x, y);
      if (m) t = 4.4 + sh[k] * 1.0 + hf.h[k] * 0.12; else { // cast shadow on the slab, below left of a figure
        let sdw = false; for (let d = 1; d <= 3; d++) if (fig(x + d, y - d)) sdw = true; if (sdw) t -= 2; else if (fig(x - 1, y + 1)) t += 0.5; }
      if (hf.ink[k]) t = Math.min(t, 2.2);
      return idx(MB, Math.round(clampT(t, 1, 6.6))); });
    // incised border and inscription
    const line = (x, y) => { const lx = x % 128; return ((lx === 6 || lx === 121) && y > 5 && y < 250) || ((y === 5 || y === 251) && lx > 5 && lx < 122); };
    tx.paint((x, y) => (line(x, y) ? idx(MB, 2) : null));
    // carved corner studs, bronze
    for (const x of [14, 112, 142, 240]) for (const y of [14, 240]) { tx.p(x, y, idx(BZ, 5)); tx.p(x + 1, y, idx(BZ, 4)); tx.p(x, y + 1, idx(BZ, 3)); tx.p(x + 1, y + 1, idx(BZ, 2)); }
    return tx.img();
  } },
];
