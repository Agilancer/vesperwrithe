// The Chapel's surfaces, part G: the rebuilt pieces from the critics' first round.
// effigy_slabs (256 floor), saints_plaster, reredos_niches, oak_bell_wainscot, angel_roof_panels, raven_corbel_table,
// tooled_ashlar, leaking_vault, stair_crypt_salt, salt_bloom_stone. surfaces.mjs swaps these in for the first drafts by key.
import { plan, lay } from './_surfaces_kit.mjs';
import { mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, WX, VG, LF, fld, sd, inEll } from './_surfaces_kit.mjs';
import { ashlar } from './_surfaces_a.mjs';
import { relief, inOgee, lilyMask, lens } from './_surfaces_kit.mjs';
import { HF, ell, box, rbox, poly, seg, arc, any, not, both, glyphMask, clampT } from './_surfaces_hf.mjs';

// carry the picture round the torus by (dx, dy): puts the wrap through the middle of a course rather than on a joint
const shift = (im, dx, dy) => { const S = im.w, o = new im.constructor(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) o.d[y * S + x] = im.d[((y - dy + S) % S) * S + ((x - dx + S) % S)]; return o; };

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

// ---- 2. saints plaster: eight different saints (two rows of four), each with an attribute, on a 256 tile
const SAINTS = [
  { robe: GL, cloak: GG, hair: 'bald', beard: MB, attr: 'keys', bg: [GL, 2] },           // Peter, grey beard, two keys
  { robe: CP, cloak: MB, hair: 'bald', beard: WD, attr: 'sword', bg: [CP, 1] },           // Paul, dark beard, the sword
  { robe: CP, cloak: GL, veil: true, attr: 'lily', bg: [GL, 2] },                         // Mary, veiled, a lily
  { robe: GG, cloak: CP, hair: WD, attr: 'chalice', bg: [VG, 1] },                        // John, young, long hair, the cup
  { robe: MB, cloak: GL, veil: true, attr: 'palm', bg: [CP, 1] },                         // Agnes, the martyr's palm
  { robe: GL, cloak: GRd, hair: GG, crown: true, attr: 'wheel', bg: [VG, 1] },            // Catherine, crowned, the wheel
  { robe: WD, cloak: WD, hood: true, beard: MB, attr: 'bell', bg: [GL, 1] },              // Anthony, hooded hermit, a bell
  { robe: MB, cloak: GG, mitre: true, beard: MB, attr: 'book', bg: [CP, 1] },             // a bishop saint with his book
];
function saintAt(ly, dx, sp) {
  const hy = 39, d = Math.hypot(dx + 0.5, ly + 0.5 - hy);
  if (d < 9.2) {
    if (sp.mitre && ly < hy - 5 && Math.abs(dx + 0.5) < 6.5 - (hy - 5 - ly) * 0.0 && ly > hy - 17) return [MB, 6 + (Math.abs(dx + 0.5) < 1 ? 1 : 0)];
    if (d > 7.2) return [GD, 4 - (dx < 0 ? 1 : 0)];
    const fe = Math.hypot(dx + 0.5, (ly + 0.5 - hy) * 1.12);
    if (sp.hood && (fe > 4.2 || ly < hy - 1)) return [WD, 2 + (dx > 2 ? 1 : 0)];
    if (sp.veil && fe > 4.2) return [sp.cloak, 3];
    if (sp.crown && ly < hy - 4 && fe < 7) return [GD, 4];
    if (fe < 4.8) {
      if ((ly === hy - 1 && (dx === -3 || dx === -2 || dx === 1 || dx === 2))) return [WD, 1];
      if (ly === hy + 4 && dx >= -1 && dx <= 0) return [CP, 2];
      if (sp.beard && ly > hy + 1) return [sp.beard, sp.beard === MB ? 5 : 2];
      if (sp.hair === 'bald') return ly < hy - 3 ? [MB, 5] : [MB, dx > 1 ? 7 : 6];
      if (sp.hair && ly < hy - 2) return [sp.hair, sp.hair === GG ? 3 : 2];
      return [MB, dx > 1 ? 7 : 6];
    }
    if (sp.hair && sp.hair !== 'bald') return [sp.hair, sp.hair === GG ? 3 : 2];
    if (sp.beard && ly > hy - 2 && fe < 7.4) return [sp.beard, sp.beard === MB ? 5 : 2];
    return [MB, 5];
  }
  const body = ly >= 47 && ly <= 108 ? 8 + (ly - 47) * 0.115 : 0;
  // attributes first (held at the right of the body, or across it)
  const a = sp.attr;
  if (a === 'keys' && ((Math.abs(dx - 9 + (ly - 60) * 0.0) < 1.3 && ly > 56 && ly < 76) || (ly > 56 && ly < 60 && dx > 6 && dx < 12) || (ly > 71 && ly < 76 && dx > 9 && dx < 14) || (Math.abs(dx + 9) < 1.2 && ly > 60 && ly < 78) || (ly > 74 && ly < 78 && dx > -14 && dx < -9))) return [GD, 4];
  if (a === 'sword' && ((dx > 10 && dx < 12.5 && ly > 42 && ly < 102) )) return [MB, dx > 11.2 ? 7 : 6];
  if (a === 'sword' && ly >= 73 && ly <= 75 && dx > 7 && dx < 16) return [GD, 3];
  if (a === 'lily') { if (Math.abs(dx - 9) < 0.9 && ly > 58 && ly < 92) return [LF, 3]; if (Math.hypot(dx - 9, ly - 53) < 3.2 || (Math.abs(dx - 9) < 1.6 && ly > 46 && ly < 52) || (Math.hypot(dx - 5, ly - 55) < 2) || (Math.hypot(dx - 13, ly - 55) < 2)) return [WX, 2]; }
  if (a === 'chalice') { if (ly >= 62 && ly <= 67 && Math.abs(dx - 8) <= 4 - (ly - 62) * 0.3) return [GD, 4]; if (ly > 67 && ly < 74 && Math.abs(dx - 8) < 1) return [GD, 3]; if (ly >= 74 && ly <= 75 && Math.abs(dx - 8) <= 3) return [GD, 3]; }
  if (a === 'palm' && ((Math.abs(dx - 11) < 0.8 && ly > 50 && ly < 100) || (ly > 44 && ly < 56 && Math.abs(Math.abs(dx - 11) - (56 - ly) * 0.7) < 1.1 && Math.abs(dx - 11) < 8))) return [LF, 4];
  if (a === 'wheel') { const r = Math.hypot(dx - 9, ly - 70); if (r < 7.2 && r > 5.4) return [GD, 3]; if (r < 5.4 && (Math.abs(dx - 9) < 0.7 || Math.abs(ly - 70) < 0.7 || Math.abs(Math.abs(dx - 9) - Math.abs(ly - 70)) < 0.6)) return [GD, 2]; if (r < 1.8) return [GD, 4]; }
  if (a === 'bell') { const t = ly - 64; if (t >= 0 && t <= 12 && Math.abs(dx - 9) <= 1.5 + t * 0.45) return [GD, 3 + (dx > 9 ? 1 : 0)]; if (t >= -3 && t < 0 && Math.abs(dx - 9) < 1.2) return [GD, 2]; if (t > 12 && t < 15 && Math.hypot(dx - 9, ly - 78) < 1.8) return [IR, 3]; }
  if (a === 'book' && ly >= 64 && ly <= 78 && dx > 3 && dx < 13) return (dx === 4 || ly === 64 || ly === 78) ? [GD, 3] : [CP, 2];
  // hands
  if (a !== 'bell' && a !== 'book' && Math.hypot(dx - 9, ly - 74) < 2.4) return [MB, 6];
  if (body && Math.abs(dx + 0.5) < body) {
    const side = sp.side ?? 1, mant = side * (dx + 0.5) > -body + 3 + (ly - 47) * 0.13 && ly > 52 && (side * dx > 0 || sp.veil);
    const R = mant ? sp.cloak : sp.robe, f = ((dx + 40) % 7 + 7) % 7;
    return [R, 3 + (f < 2 ? -1 : f > 4 ? 1 : 0) + (dx > body - 3 ? 1 : 0) - (ly > 100 ? 1 : 0)];
  }
  if (ly > 106 && ly < 112 && Math.abs(Math.abs(dx) - 5) < 3) return [MB, 5];
  return null;
}

// ---- 3. reredos: two tiers of four niches on a 256 tile, every niche its own: arch, statue, curtain colour
const NICHES = [
  [ // tier 0
    { arch: 'lancet', back: 'gild', st: 'saint' },
    { arch: 'round', back: [CP, 2], st: 'bishop', curtain: 'half' },
    { arch: 'ogee', back: [GL, 2], st: 'angel' },
    { arch: 'trefoil', back: 'gild', st: 'none', curtain: 'full', cur: [GL, 3] },
  ],
  [ // tier 1
    { arch: 'segment', back: [VG, 1], st: 'knight' },
    { arch: 'lancet', back: [CP, 1], st: 'none', curtain: 'half', cur: [CP, 3] },
    { arch: 'trefoil', back: 'gild', st: 'veiled' },
    { arch: 'round', back: [GL, 1], st: 'monk', curtain: 'half', cur: [VG, 2] },
  ],
];
const NB = 17, NTOP = 12, NSPR = 52, NBASE = 106;       // opening half width, apex, springing, sill (local to a tier)
function nicheOpen(arch, dx, ly) {
  if (ly > NBASE || ly < NTOP - 4) return false; const a = Math.abs(dx);
  if (a > NB) return false;
  switch (arch) {
    case 'lancet': return ly >= NSPR || Math.hypot(dx + (dx < 0 ? -NB : NB), ly - NSPR) <= 2 * NB + 0.3 && (ly >= NSPR - 28);
    case 'round': return ly >= NSPR - 6 || Math.hypot(dx, ly - (NSPR - 6)) <= NB;
    case 'ogee': { const dy = NSPR + 4 - ly; return dy <= 0 || (dy < 32 && a <= NB * Math.max(0, 1 - Math.pow(dy / 32, 1.7))); }
    case 'trefoil': return ly >= NSPR - 2 || Math.hypot(dx, ly - (NSPR - 14)) <= 8.5 + 0 || (Math.hypot(a - 9, ly - (NSPR - 4)) <= 8.5) || (ly >= NSPR - 10 && a <= NB && Math.hypot(a - NB, ly - (NSPR + 2)) <= 99 && ly > NSPR - 10);
    case 'segment': return ly >= 47 || Math.hypot(dx, ly - 64) <= 24;
  }
  return false;
}
function statueAt(kind, dx, ly) {
  // returns tone index (marble) or [R, t] for the statue standing on a corbel, feet at ly 100
  const hy = 58, a = Math.abs(dx + 0.5), hd = Math.hypot(dx + 0.5, ly + 0.5 - hy);
  const lit = dx + 0.5 > 1 ? 1 : dx + 0.5 < -3 ? -1 : 0;
  if (kind === 'angel') { // wings spread behind
    if (ly > hy + 2 && ly < hy + 30 && a > 5 + (ly - hy - 2) * 0.0 && a < 15 - (ly - hy) * 0.2 && Math.abs(dx + 0.5) > 4) return [MB, 4 + (dx > 0 ? 1 : 0) + (((ly - hy) >> 2) % 2 ? 0 : 1)];
  }
  if (hd < 5.2) { if (hd > 4) return [GD, 4]; if (kind === 'knight' && ly < hy - 1) return [MB, 4]; if (kind === 'monk' && (ly < hy - 1 || a > 3.4)) return [MB, 3 + lit]; if (kind === 'bishop' && ly < hy - 3) return [MB, 7]; if (kind === 'veiled' && a > 3) return [MB, 4]; if (ly === hy - 1 && (a > 1 && a < 3.6)) return [MB, 2]; return [MB, 6 + (lit > 0 ? 1 : 0)]; }
  if (kind === 'bishop' && ly >= hy - 14 && ly < hy - 4 && a < 5 - (hy - 5 - ly) * 0.0 && a < 5.5 - Math.max(0, (hy - 9 - ly)) * 0.9) return [MB, 6 + (lit > 0 ? 1 : 0)];
  if (kind === 'knight' && dx >= 6 && dx < 8 && ly > hy + 4 && ly < 96) return [MB, 7];
  if (kind === 'knight' && dx > 3 && dx < 11 && ly > hy + 15 && ly < hy + 17) return [GD, 3];
  if (kind === 'bishop' && dx > 8 && dx < 10 && ly > hy - 8 && ly < 102) return [GD, 4];
  if (ly > hy + 5 && ly < 100) { const hw = kind === 'knight' ? 6.5 + (ly - hy) * 0.04 : kind === 'monk' ? 6 + (ly - hy) * 0.12 : 5 + (ly - hy - 5) * 0.16; if (a < hw) { const fold = (((dx + 30) % 5) + 5) % 5; return [MB, 5 + lit + (fold === 0 ? -1 : 0) - (ly > 94 ? 1 : 0)]; } }
  if (ly >= 100 && ly < 104 && a < 9) return [MB, 4 + (dx > 0 ? 1 : 0)];
  return null;
}

// ---- 4. oak wainscot, 256 tile: twelve panels, no two alike: bell, lily, shield, raven, linenfold; heads and heights differ
const bellM = (cx, cy) => (x, y) => { const r = y - cy, dx = Math.abs(x - cx);
  if (r >= -11 && r < -8) return dx <= 1.4; if (r >= -8 && r < 4) return dx <= 3.2 + (r + 8) * 0.28; if (r >= 4 && r < 8) return dx <= 6.2 + (r - 4) * 0.9; if (r >= 8 && r < 10) return dx <= 9.6; if (r >= 10 && r < 14) return Math.hypot(dx, r - 12) <= 2.2; return false; };
const shieldM = (cx, cy) => (x, y) => { const dy = y - cy, dx = Math.abs(x - cx); return dy >= 0 && dy < 22 && dx < 9.5 - Math.max(0, dy - 11) * 0.88; };
const ravenM = (cx, cy, f) => (x, y) => { const X = (x - cx) * f; return Math.hypot((X) / 9, (y - cy) / 4.6) <= 1 || Math.hypot(X - 9, y - (cy - 5)) <= 3.4 || (X > 11 && X < 16 && Math.abs(y - (cy - 5)) < 1.6 - (X - 11) * 0.3) || (X < -6 && X > -17 && y > cy - 2 + (-6 - X) * 0.05 && y < cy + 3 + (-6 - X) * 0.1) || (Math.abs(X - 1) < 0.9 && y > cy + 4 && y < cy + 9) || (Math.abs(X + 3) < 0.9 && y > cy + 4 && y < cy + 9); };
const PANELS = [
  [ // row 0
    { w: 34, top: 8, bot: 118, head: 'ogee', m: 'bell' }, { w: 42, top: 4, bot: 120, head: 'round', m: 'lily' }, { w: 30, top: 10, bot: 116, head: 'flat', m: 'raven', f: 1 },
    { w: 44, top: 6, bot: 122, head: 'ogee', m: 'shield', ch: 'chevron' }, { w: 46, top: 12, bot: 118, head: 'round', m: 'linen' }, { w: 36, top: 5, bot: 120, head: 'flat', m: 'bell2' },
  ],
  [ // row 1
    { w: 40, top: 6, bot: 120, head: 'round', m: 'raven', f: -1 }, { w: 32, top: 10, bot: 118, head: 'ogee', m: 'shield', ch: 'bend' }, { w: 46, top: 5, bot: 122, head: 'flat', m: 'lily2' },
    { w: 36, top: 8, bot: 116, head: 'round', m: 'linen' }, { w: 34, top: 4, bot: 120, head: 'ogee', m: 'bell' }, { w: 44, top: 12, bot: 120, head: 'flat', m: 'shield', ch: 'bell' },
  ]];
const wainscot = () => {
  const S = 256, tx = mk(S, WD, 3), G = fld(S, 16, { n: 6, maxf: 6, dir: 1.5708 });
  tx.paint((x, y) => (G(x * 2, y * 0.35) > 0.55 ? idx(WD, 2) : null));
  PANELS.forEach((row, r) => { let px = 2; row.forEach((pn) => {
    const y0 = r * 128, py = y0 + pn.top, ph = pn.bot - pn.top, hw = pn.w / 2, cx = px + hw;
    const head = (x, y) => pn.head === 'flat' ? true : pn.head === 'round' ? (y >= py + hw || Math.hypot(x - cx, y - (py + hw)) <= hw) : (y >= py + 8 || inOgee(x, y, cx, py + 8, hw, 9));
    relief(tx, (x, y) => y >= py && y < py + ph && Math.abs(x + 0.5 - cx) <= hw && head(x, y), WD, 3, { raised: false, hi: 1, lo: 2, w: 2 });
    relief(tx, (x, y) => y >= py + 4 && y < py + ph - 4 && Math.abs(x + 0.5 - cx) <= hw - 4 && head(x, y - 4), WD, 4, { hi: 1, lo: 1 });
    const my = py + Math.floor(ph / 2) - (pn.m.startsWith('linen') ? 0 : 6), c = (R, b) => ({ hi: 1, lo: 1 });
    let mask, base = 5;
    if (pn.m === 'bell' || pn.m === 'bell2') mask = bellM(cx, my - 2);
    else if (pn.m === 'lily' || pn.m === 'lily2') mask = lilyMask(cx, my + (pn.m === 'lily' ? 6 : 8), pn.m === 'lily' ? 1.3 : 1.6, pn.m === 'lily' ? 1 : -1);
    else if (pn.m === 'raven') mask = ravenM(cx, my + 4, pn.f);
    else if (pn.m === 'shield') mask = shieldM(cx, my - 8);
    if (mask) relief(tx, mask, WD, base, { hi: 1, lo: 1 });
    if (pn.m === 'bell2') { relief(tx, (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - (my + 4)) < 12 && Math.hypot(x + 0.5 - cx, y + 0.5 - (my + 4)) > 10.4, WD, 5, { hi: 0, lo: 1 }); }
    if (pn.m === 'shield') { const sy = my - 8, ch = pn.ch;
      const cm = ch === 'chevron' ? (x, y) => Math.abs(Math.abs(x - cx) * 0.9 + (y - (sy + 7))) < 2.2 && y < sy + 17 && Math.abs(x - cx) < 8 : ch === 'bend' ? (x, y) => Math.abs((x - cx) - (y - (sy + 10)) * 0.6) < 2.2 && y > sy + 1 && y < sy + 20 : bellM(cx, sy + 7);
      relief(tx, (x, y) => mask(x, y) && cm(x, y), WD, 2, { hi: 1, lo: 0 }); }
    if (pn.m === 'linen') { for (let y = py + 7; y < py + ph - 7; y++) for (let x = Math.ceil(cx - hw + 6); x < cx + hw - 6; x++) { const u = ((x - Math.ceil(cx - hw + 6)) % 7), e = Math.min(y - (py + 7), py + ph - 8 - y), fold = [0, 1, 2, 2, 1, 0, -1][u] ; if (e < 4 && Math.abs(u - 3) * 1.2 < 4 - e + 1.2 && false) continue; const cap = e < 3 ? Math.min(0, e - 3 + Math.abs(u - 3) * 0.7) : 0; tx.p(x, y, idx(WD, 4 + fold + (cap < -0.5 ? -1 : 0))); } }
    px += pn.w + 4; }); });
  for (const rr of [0, 128]) for (let x = 0; x < S; x++) for (const [y, t] of [[0, 3], [1, 5], [2, 4], [124, 4], [125, 3], [126, 3], [127, 3]]) tx.p(x, rr + y, idx(WD, t));
  return tx.img();
};

// ---- 5. corbel table, 256 tile: two tables of round arches on heads; eight ravens, each in its own pose
// pose parts are in a frame facing right with the feet at (0,0); f flips it
function raven(tx, ox, oy, f, pose) {
  const P = [];  // [predicate(X, Y), tone-kind]
  const E = (cx, cy, rx, ry) => (X, Y) => ((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2 <= 1;
  const Q = (pts) => poly(pts);
  const body = { perch: E(0, -9, 8, 4.8), preen: E(0, -9, 8, 4.8), caw: E(-1, -10, 7.5, 5), sleep: E(0, -8, 8.5, 6.5), down: E(0, -10, 7.5, 5), wings: E(0, -9, 7, 4.5), hop: E(0, -11, 7.5, 4.8), tailup: E(0, -10, 7.5, 5.2) }[pose];
  const parts = [body];
  const tail = { perch: [[-6, -10], [-17, -6], [-16, -3.5], [-5, -6]], preen: [[-6, -10], [-17, -7], [-16, -4], [-5, -6]], caw: [[-6, -11], [-16, -9], [-15, -5.5], [-5, -7]], sleep: [[-7, -9], [-14, -5], [-13, -3], [-6, -4]], down: [[-6, -11], [-16, -9], [-15, -6], [-5, -7]], wings: [[-5, -9], [-14, -4], [-12, -2], [-4, -5]], hop: [[-6, -12], [-16, -12], [-15, -8.5], [-5, -8]], tailup: [[-5, -12], [-12, -21], [-8, -22], [-2, -13]] }[pose];
  parts.push(Q(tail));
  const head = { perch: [8, -14, 3.4, 3.2], preen: [-4, -12.5, 3.2, 3], caw: [6, -19, 3.3, 3.2], sleep: [5, -11, 3.2, 3], down: [9, -9, 3.3, 3.1], wings: [7, -14, 3.2, 3], hop: [8, -16, 3.3, 3.1], tailup: [8, -16, 3.3, 3.1] }[pose];
  parts.push(E(...head));
  if (pose === 'caw') parts.push(Q([[6, -19], [14, -22], [9, -20.5]]), Q([[6, -17.5], [14, -17], [8, -18.5]]), Q([[4, -17], [8, -17], [6, -13]]));
  else if (pose === 'perch' || pose === 'hop' || pose === 'tailup' || pose === 'wings') parts.push(Q([[head[0] + 2, head[1] - 1.5], [head[0] + 8, head[1] + 0.5], [head[0] + 2, head[1] + 1.8]]));
  else if (pose === 'preen') parts.push(Q([[head[0] - 2, head[1] - 1], [head[0] - 9, head[1] + 1.5], [head[0] - 2, head[1] + 2]]));
  else if (pose === 'down') parts.push(Q([[head[0] + 1, head[1] + 1], [head[0] + 4, head[1] + 7], [head[0] + 2.4, head[1] + 1.2]]));
  else if (pose === 'sleep') parts.push(Q([[head[0] + 2, head[1]], [head[0] + 4.5, head[1] + 1.4], [head[0] + 1, head[1] + 2]]));
  if (pose === 'caw') parts.push(Q([[2, -11], [9, -15], [9, -20], [3, -18]]));
  else if (pose === 'perch' || pose === 'down' || pose === 'tailup') parts.push(Q([[3, -12], [9, -13], [8, -8], [3, -7]]));   // neck
  if (pose === 'wings') parts.push(Q([[-3, -11], [-12, -26], [-5, -24], [0, -17], [6, -26], [7, -14]]));
  if (pose === 'hop') { parts.push(Q([[-3, -13], [-10, -19], [-3, -17]])); }
  const legs = pose === 'sleep' ? [] : pose === 'hop' ? [(X, Y) => Math.abs(X - 2) < 0.9 && Y > -7 && Y <= 0, (X, Y) => Math.abs(X + 3 + (Y + 6) * 0.2) < 0.9 && Y > -8 && Y < -4] : [(X, Y) => Math.abs(X - 2) < 0.9 && Y > -6 && Y <= 0, (X, Y) => Math.abs(X + 2) < 0.9 && Y > -6 && Y <= 0];
  const body_m = (X, Y) => parts.some((q) => q(X, Y)), leg_m = (X, Y) => legs.some((q) => q(X, Y));
  const inside = (X, Y) => body_m(X, Y) || leg_m(X, Y);
  for (let Y = -28; Y <= 0; Y++) for (let X = -20; X <= 20; X++) { if (!inside(X + 0.5, Y + 0.5)) continue; const b = body_m(X + 0.5, Y + 0.5);
    const up = !inside(X + 0.5, Y - 0.5), rt = !inside(X + 1.5, Y + 0.5), dn = !inside(X + 0.5, Y + 1.5);
    let t = b ? 1 : 0; if (b && (up || rt)) t = 2; if (b && (X + 0.5 > 3 && Y + 0.5 < -9 && pose !== 'wings') && !up) t = 1; if (b && dn && !up) t = 0;
    tx.p(ox + f * (X + 0.5 - (f < 0 ? 1 : 0)), oy + Y, idx(IR, t)); }
  tx.p(ox + f * (head[0] + 1 - (f < 0 ? 1 : 0)), oy + Math.round(head[1] - 1), idx(MB, 7));      // the eye catches the light
  if (pose === 'down') tx.p(ox + f * (head[0] + 1), oy + Math.round(head[1] - 1), idx(MB, 7));
}
const ravenTable = () => {
  const S = 256, tx = mk(S); ashlar(tx, MB, 4, 71, 22, 38);
  const cornY = [62, 190], cs = Array.from({ length: 16 }, (_, k) => k * 16);
  for (const cy of cornY) {
    for (let x = 0; x < S; x++) for (const [y, t] of [[0, 7], [1, 6], [2, 5], [3, 3], [4, 2]]) tx.p(x, cy + y, idx(MB, t));
    for (let k = 0; k < cs.length; k++) { const a = cs[k], b = k + 1 < cs.length ? cs[k + 1] : S, cx = (a + b) / 2, hw = (b - a) / 2, ty = cy + 5;
      tx.paint((x, y) => { const dy = y - (ty + 13), dx = x + 0.5 - cx; return y >= ty && y <= ty + 13 && Math.abs(dx) <= hw && (dy > 0 || Math.hypot(dx, dy) <= hw - 0.5) ? idx(MB, 1 + (dx < -hw * 0.5 ? 1 : 0)) : null; });
      relief(tx, (x, y) => { const dy = y - (ty + 13), dx = x + 0.5 - cx; return y >= ty && dy <= 0 && Math.abs(Math.hypot(dx, dy) - (hw - 1.5)) < 1.7; }, MB, 5, { hi: 2, lo: 2 });
      relief(tx, (x, y) => Math.hypot(x + 0.5 - a, (y - (ty + 18)) * 1.0) < 4.6 && y >= ty + 11 && y <= ty + 23, MB, 5, { hi: 2, lo: 2 });
      relief(tx, (x, y) => y >= ty + 10 && y < ty + 14 && Math.abs(x + 0.5 - a) < 3.2, MB, 6, { hi: 1, lo: 1 }); }
  }
  const R = [[18, 0, 1, 'perch'], [78, 0, -1, 'preen'], [128, 0, 1, 'caw'], [208, 0, -1, 'sleep'], [40, 1, -1, 'down'], [100, 1, 1, 'wings'], [158, 1, 1, 'hop'], [226, 1, -1, 'tailup']];
  for (const [x, r, f, pose] of R) raven(tx, x, cornY[r] - 1, f, pose);
  return shift(tx.img(), 0, 4);
};

// ---- 6. angel roof panels, 256 tile: eight boards, eight different angels (wings, hair, face, what they hold)
const ANGELS = [
  { wing: 'up', hair: 'curl', face: 0, attr: 'pray' }, { wing: 'spread', hair: 'long', face: 1, attr: 'shield' },
  { wing: 'down', hair: 'short', face: -1, attr: 'harp' }, { wing: 'half', hair: 'crown', face: 0, attr: 'scroll' },
  { wing: 'spread', hair: 'short', face: -1, attr: 'trumpet' }, { wing: 'up', hair: 'long', face: 1, attr: 'bell' },
  { wing: 'half', hair: 'curl', face: 1, attr: 'censer' }, { wing: 'down', hair: 'crown', face: -1, attr: 'lily' },
];
const angelPanel = (tx, px, py, A, id) => {
  const cx = px + 32, hy = py + 36, c = (x, y) => [x - cx, y - py];
  const P = (fn, R, b, o) => relief(tx, fn, R, b, o);
  relief(tx, (x, y) => x >= px + 4 && x < px + 60 && y >= py + 4 && y < py + 124, WD, 2, { raised: false, hi: 1, lo: 1, w: 2 });
  const side = [1, -1];
  // wings: three overlapping feather lenses a side, set by style
  const ang = { up: [-1.15, -0.95, -0.75], spread: [-0.2, -0.05, 0.12], down: [0.95, 1.1, 1.25], half: [-0.65, -0.45, -0.25] }[A.wing];
  const wl = [34, 30, 24];
  for (let k = 2; k >= 0; k--) P((x, y) => side.some((sd) => lens(x, y, cx + sd * 3, py + 54 + k * 1.5, wl[k] * (A.wing === 'spread' ? 0.9 : 1), 5.5 - k * 0.8, sd > 0 ? ang[k] : Math.PI - ang[k])), WD, 3 + (k === 0 ? 1 : 0), { hi: 1, lo: 1 });
  // robe
  P((x, y) => { const dy = y - (py + 46); return dy >= 0 && dy < 76 && Math.abs(x + 0.5 - cx) < 6 + dy * 0.12 + (dy > 64 ? (dy - 64) * 0.2 : 0); }, WD, 3, { hi: 1, lo: 1 });
  for (const fx of [-6, -2, 3, 7]) for (let y = py + 78; y < py + 120; y++) if (Math.abs(fx) < 6 + (y - py - 46) * 0.12 - 1) tx.p(cx + fx, y, idx(WD, 1));
  P((x, y) => y >= py + 68 && y < py + 71 && Math.abs(x + 0.5 - cx) < 8.5, WD, 5, { hi: 1, lo: 0 });                       // girdle
  // arms and attribute
  const hand = (x0, y0) => P((x, y) => Math.hypot(x + 0.5 - x0, y + 0.5 - y0) < 2.4, WD, 5, { hi: 1, lo: 0 });
  const arm = (x0, y0, x1, y1) => P((x, y) => seg(x0, y0, x1, y1, 4.5)(x + 0.5, y + 0.5), WD, 4, { hi: 1, lo: 1 });
  const at = A.attr, ay = py + 78;
  if (at === 'pray') { arm(cx - 7, py + 56, cx - 1, ay - 2); arm(cx + 7, py + 56, cx + 1, ay - 2); P(rbox(cx - 2.5, ay - 9, cx + 2.5, ay + 1, 2), WD, 5, { hi: 1, lo: 1 }); }
  if (at === 'shield') { arm(cx - 7, py + 56, cx - 10, ay); arm(cx + 7, py + 56, cx + 10, ay - 4); P(poly([[cx - 12, ay - 12], [cx + 12, ay - 12], [cx + 12, ay + 2], [cx, ay + 18], [cx - 12, ay + 2]]), WD, 5, { hi: 1, lo: 1 }); P((x, y) => Math.abs(x + 0.5 - cx) < 1.6 && y > ay - 11 && y < ay + 14, WD, 3, { hi: 0, lo: 1 }); }
  if (at === 'harp') { arm(cx - 7, py + 56, cx - 3, ay - 2); arm(cx + 7, py + 56, cx + 8, ay - 4); P(poly([[cx + 6, ay - 16], [cx + 22, ay - 10], [cx + 20, ay + 20], [cx + 6, ay + 20]]), WD, 5, { hi: 1, lo: 1 }); P(poly([[cx + 9, ay - 8], [cx + 18, ay - 5], [cx + 17, ay + 17], [cx + 9, ay + 17]]), WD, 2, { hi: 0, lo: 1 }); for (const k of [11, 13.5, 16]) tx.line(cx + k, ay - 5 + (k - 9) * 0.35, cx + k, ay + 16, idx(WD, 4)); }
  if (at === 'scroll') { arm(cx - 7, py + 56, cx - 9, ay); arm(cx + 7, py + 56, cx + 9, ay); P(box(cx - 13, ay - 5, cx + 13, ay + 7), WD, 5, { hi: 1, lo: 1 }); P(ell(cx - 13, ay + 1, 3, 6.5), WD, 4, { hi: 1, lo: 1 }); P(ell(cx + 13, ay + 1, 3, 6.5), WD, 4, { hi: 1, lo: 1 }); for (const k of [-1, 2]) tx.rect(cx - 9, ay + k, 18, 1, idx(WD, 2)); }
  if (at === 'trumpet') { arm(cx - 7, py + 56, cx - 9, ay); arm(cx + 7, py + 56, cx + 13, ay - 14); P(poly([[cx + 4, hy + 6], [cx + 6, hy + 9], [cx + 28, py + 40], [cx + 28, py + 48]]), WD, 5, { hi: 1, lo: 1 }); P(ell(cx + 28, py + 44, 2.8, 5.5), WD, 4, { hi: 1, lo: 1 }); }
  if (at === 'bell') { arm(cx - 7, py + 56, cx - 9, ay); arm(cx + 7, py + 56, cx + 11, ay - 6); P(bellM(cx + 12, ay + 2), WD, 5, { hi: 1, lo: 1 }); }
  if (at === 'censer') { arm(cx - 7, py + 56, cx - 9, ay); arm(cx + 7, py + 56, cx + 10, ay - 12); P(seg(cx + 10, ay - 12, cx + 10, ay + 4, 1.6), WD, 5, { hi: 1, lo: 0 }); P(ell(cx + 10, ay + 9, 6, 5.5), WD, 5, { hi: 1, lo: 1 }); tx.rect(cx + 5, ay + 8, 11, 1, idx(WD, 1)); for (const k of [8, 12, 16]) tx.rect(cx + 8, ay - k + 4, 1, 3, idx(WD, 4)); }
  if (at === 'lily') { arm(cx - 7, py + 56, cx - 9, ay); arm(cx + 7, py + 56, cx + 9, ay - 6); P(lilyMask(cx + 12, ay + 14, 1.35, 1), WD, 5, { hi: 1, lo: 1 }); }
  if (at !== 'pray') { hand(cx - 9, ay); }
  // head, hair, halo
  P(ell(cx, hy, 5.8, 7), WD, 5, { hi: 1, lo: 1 });
  const hairM = { curl: (x, y) => [[-6, -4], [-7, 1], [-5, -8], [0, -9], [5, -8], [7, 1], [6, -4], [0, 4.5 - 4]].slice(0, 7).some(([a, b]) => Math.hypot(x - cx - a, y - hy - b) < 3.3) && y < hy + 4, long: (x, y) => (y < hy - 3 && ell(cx, hy - 3, 7, 6.5)(x, y)) || (Math.abs(Math.abs(x + 0.5 - cx) - 6.5) < 1.7 && y > hy - 4 && y < hy + 17), short: (x, y) => y < hy - 3 && ell(cx, hy - 2, 6.6, 6.2)(x, y), crown: (x, y) => y < hy - 4 && ell(cx, hy - 3, 6.4, 5.6)(x, y) }[A.hair];
  P(hairM, WD, 3, { hi: 1, lo: 1 });
  if (A.hair === 'crown') { P((x, y) => y >= hy - 11 && y < hy - 6 && Math.abs(x + 0.5 - cx) < 6.5 && (y >= hy - 8 || [-5, 0, 5].some((a) => Math.abs(x + 0.5 - cx - a) < 1.6)), WD, 5, { hi: 1, lo: 1 }); }
  for (let y = py + 0; y < py + 128; y++) for (let x = cx - 16; x <= cx + 16; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - hy); if (d > 10.4 && d < 12) tx.p(x, y, idx(GD, 3 + (x > cx ? 1 : 0))); }
  const fo = A.face * 1.5, eyeY = hy - 1;
  tx.rect(cx - 4 + fo, eyeY, 2, 1, idx(WD, 1)); tx.rect(cx + 2 + fo, eyeY, 2, 1, idx(WD, 1));
  tx.rect(cx - 0.5 + fo, hy + 1, 1, 3, idx(WD, 3)); tx.rect(cx - 2 + fo, hy + 5, 4, 1, idx(WD, 1));
  for (const [bx, by] of [[px + 7, py + 7], [px + 55, py + 7], [px + 7, py + 119], [px + 55, py + 119]]) { tx.p(bx, by, idx(IR, 4)); tx.p(bx + 1, by, idx(IR, 3)); tx.p(bx, by + 1, idx(IR, 2)); }
};
const angelRoof = () => {
  const S = 256, tx = mk(S, WD, 2), G = fld(S, 5, { n: 5, maxf: 8, dir: 0 });
  tx.paint((x, y) => (G(x * 0.4, y * 2.2) > 0.5 ? idx(WD, 1) : null));
  ANGELS.forEach((A, i) => angelPanel(tx, (i % 4) * 64, (i >> 2) * 128, A, i));
  for (let x = 0; x < S; x++) for (const y of [126, 127, 0, 1, 254, 255, 128, 129]) tx.p(x, y, idx(WD, y % 128 === 127 || y % 128 === 0 ? 5 : 3));
  for (let y = 0; y < S; y++) for (const x of [62, 63, 0, 1, 126, 127, 64, 65, 190, 191, 128, 129, 254, 255, 192, 193]) tx.p(x, y, idx(WD, x % 64 === 63 || x % 64 === 0 ? 5 : 3));
  return tx.img();
};

// ---- 7. tooled ashlar in Flemish bond: every course (8 px) alternates a long stretcher and a short dark header, headers
// centred over the stretchers below. Drafted margins, flat tooled faces, a few masons' marks. 128 tile.
const flemish = () => {
  const S = 128, tx = mk(S), marks = ['..x..|.xxx.|xx.xx|.xxx.|..x..', 'x...x|.x.x.|..x..|.x.x.|x...x', 'x....|xx...|xxx..|xx...|x....', 'xxxxx|..x..|..x..|..x..|xxxxx'].map((q) => q.split('|'));
  const blocks = [];
  for (let c = 0; c < 16; c++) { const off = (c % 2) * 16; for (let u = 0; u < 4; u++) { const x0 = u * 32 + off; blocks.push([x0, c * 8, 20, 8, 's', c, u]); blocks.push([x0 + 20, c * 8, 12, 8, 'h', c, u]); } }
  for (const [x0, y0, w, h, kind, c, u] of blocks) {
    const v = hash(c, u, kind === 's' ? 11 : 12), base = kind === 'h' ? 3 : 5 + (v < 0.25 ? -1 : v > 0.8 ? 1 : 0);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = base;
      if (j === h - 1 || i === w - 1) t = 1;
      else if (j === 0 || i === 0) t = base + (j === 0 ? 1 : 0) - (i === 0 && j > 0 ? 1 : 0);
      else if (j === h - 2 || i === w - 2) t = base - 1;
      else if (kind === 'h' && i > 1 && i < w - 3 && j > 1 && j < h - 3 && (i + j) % 2 === 0 && false) t = base;
      tx.p(x0 + i, y0 + j, idx(MB, t)); }
    if (kind === 's' && hash(c, u, 21) < 0.2) { const m = marks[Math.floor(hash(c, u, 22) * marks.length)]; m.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === 'x' && j < 5) tx.p(x0 + 7 + i, y0 + 1 + j, idx(MB, 2)); }); }
  }
  return shift(tx.img(), 6, 4);
};

// ---- 8. leaking vault: blue-painted web between stone ribs; lime crust and long dark streaks run off the ribs
const leakVault = () => {
  const S = 128, tx = mk(S), F = fld(S, 41, { n: 4, maxf: 2 });
  const ribD = (x, y) => Math.min(Math.abs(sd(x - y, S)) * 0.7071, Math.abs(sd(x + y, S)) * 0.7071, Math.abs(sd(x, S)), Math.abs(sd(y, S)));
  tx.paint((x, y) => { const d = ribD(x + 0.5, y + 0.5); return idx(GL, d < 7 ? 1 : 2 + (F(x, y) > 0.55 ? 0 : 0)); });
  // runs: from points on the diagonal ribs, a bundle of three dark runs of different length falling straight down the web
  const roots = [[14, 14], [42, 42], [74, 74], [102, 102], [22, 106], [58, 70], [96, 32], [118, 10]];
  const streaks = roots;
  roots.forEach(([sx, sy], r) => {
    for (const [m, L] of [[-4, 12 + (r % 3) * 5], [0, 24 + (r % 4) * 6], [4, 16 + (r % 2) * 8]]) {
      let len = 0; for (let k = 4; k <= L; k++) { if (ribD(sx + m + 0.5, sy + k + 0.5) < 4.5) break; len = k; }
      for (let k = 2; k <= Math.min(len, 9); k++) for (let q = -5 + Math.floor(k / 2); q <= 5 - Math.floor(k / 2); q++) if (ribD(sx + m + q + 0.5, sy + k + 0.5) > 4.5 && m === 0) tx.p(sx + q, sy + k, idx(GL, 1));
      for (let k = 4; k <= len; k++) { const w = k < len - 4 ? 1 : 0; for (let q = -1 - w; q <= 1 + w - 0; q++) tx.p(sx + m + q, sy + k, Math.abs(q) <= w ? idx(GL, 0) : idx(GL, 1)); }
      if (len > 5) { tx.p(sx + m - 1, sy + len + 1, idx(GL, 1)); tx.p(sx + m, sy + len + 1, idx(GL, 0)); tx.p(sx + m + 1, sy + len + 1, idx(GL, 1)); tx.p(sx + m, sy + len + 2, idx(GL, 1)); }
    }
  });
  relief(tx, (x, y) => ribD(x + 0.5, y + 0.5) < 3.2, MB, 4, { hi: 2, lo: 2 });
  // lime crust where the water comes through: pale lumps strung on the ribs at the root of each streak
  for (const [sx, sy] of streaks) for (let j = -2; j <= 2; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i / 1.3, j) < 2.2) tx.p(sx + i, sy + j, idx(MB, 6 - (j > 0 ? 1 : 0) + (i > 1 && j < 0 ? 1 : 0)));
  return tx.img();
};

// ---- 9. crypt stair: grey limestone treads with their slab joints, a chipped nosing, and salt streaking down each riser
const stairCrypt = () => {
  const S = 64, tx = mk(S);
  for (let n = 0; n < 4; n++) {
    const jt = (n * 23 + 14) % 64, chips = [[(n * 17 + 6) % 64, 8], [(n * 29 + 38) % 64, 6]];
    const streaks = [[(n * 11 + 4) % 64, 5, 8], [(n * 11 + 19) % 64, 3, 6], [(n * 11 + 31) % 64, 6, 8], [(n * 11 + 47) % 64, 4, 7]];
    for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) {
      const dj = Math.min(((x - jt + 64) % 64), ((jt - x + 64) % 64));
      const chip = chips.some(([cx, w]) => ((x - cx + 64) % 64) < w);
      let t;
      if (j < 5) { t = [6, 5, 5, 4, 4][j]; if (dj === 0) t = 2; else if (dj === 1 && j > 0) t = t - 1; if (x === (jt + 1) % 64 && j > 0) t = t; }
      else if (j === 5) t = chip ? 3 : 7;
      else if (j === 6) t = chip ? 2 : 5;
      else if (j === 7) t = 1;
      else {                                  // the riser: dark stone in two slabs, salt running down it into a white crust at the foot
        t = 2; const jr = (jt + 30) % 64; if (((x - jr + 64) % 64) === 0) t = 1;
        let salt = false;
        for (const [sx, w, L] of streaks) { const dx = ((x - sx + 64) % 64); if (dx < w && j - 8 < L + 1 - (dx === 0 ? 1 : 0)) { salt = true; t = (dx >= w - 1 ? 7 : 6) - (j - 8 > L - 2 ? 1 : 0); } }
        if (j >= 13) { const scallop = (((x * 7 + n * 5) % 11) < 4); salt = true; t = j === 13 ? (scallop ? 2 : 6) : j === 14 ? 7 : 6; if (j === 13 && scallop) salt = false; }
        if (j === 15) { t = 4; salt = true; }
        if (salt) { tx.p(x, n * 16 + j, idx(MB, t)); continue; }
      }
      tx.p(x, n * 16 + j, idx(ST, t)); }
  }
  return tx.img();
};

// ---- 10. salt bloom stone: ashlar with small blooms of salt drifted at the joints, thickest at the foot
const saltBloom = () => {
  const S = 128, tx = mk(S); ashlar(tx, ST, 3, 3, 20, 38);
  const blocks = plan(S, 16, 8, 20, 38, 3, 7);
  // joints: the horizontal bed joints and the perpendicular joints of each course
  const joints = []; let y0 = 0; for (const [h, ws, off] of blocks) { let x = off; for (const w of ws) { joints.push([((x % S) + S) % S, y0, w, h]); x += w; } y0 += h; }
  const set = new Set(), mound = (cx, jy, rx, ry, seed) => { for (let j = -Math.ceil(ry); j <= 0; j++) for (let i = -Math.ceil(rx); i <= Math.ceil(rx); i++) { const e = (i / rx) ** 2 + (j / ry) ** 2; if (e <= 1 - 0.18 * hash(i, j, seed)) set.add(((cx + i + S) % S) + ',' + ((jy + j + S) % S)); } };
  const foot = (y) => Math.max(0, Math.cos(((y - 112) / S) * 6.2832));    // heaviest near row 112, the foot of the wall
  for (const [x, y, w, h] of joints) { const f = foot(y + 4), jy = y + h - 1;
    if (hash(x, y, 31) < 0.12 + f * 0.7) mound(x + w - 1, jy, 3.6 + f * 3, 2.9 + f * 2.2, 5);                           // a drift where the upright joint meets the bed
    if (hash(x, y, 32) < 0.1 + f * 0.5) mound(x + Math.floor(w / 2) + Math.floor(hash(x, y, 33) * 8 - 4), jy, 4.5 + f * 3, 2.8 + f * 1.2, 7);   // a longer, lower drift along the bed
  }
  relief(tx, (x, y) => set.has(x + ',' + y), MB, 5, { hi: 2, lo: 1, w: 1 });
  return shift(tx.img(), 0, 4);
};

export const PART_G = [
  { k: 'stair_crypt_salt', title: 'Crypt steps: slab treads, chipped nosing, salt streaked risers', kind: 'stair', paint: stairCrypt },
  { k: 'salt_bloom_stone', title: 'Crypt ashlar with small salt blooms at the joints', kind: 'wall', paint: saltBloom },
  { k: 'tooled_ashlar', title: 'Flemish-bond ashlar: header and stretcher courses', kind: 'wall', paint: flemish },
  { k: 'leaking_vault', title: 'Blue vault with water streaking from the ribs', kind: 'ceiling', paint: leakVault },
  { k: 'angel_roof_panels', title: 'Oak roof panels with eight different carved angels', kind: 'ceiling', paint: angelRoof },
  { k: 'raven_corbel_table', title: 'Corbel tables with eight ravens, each in its own pose', kind: 'wall', paint: ravenTable },
  { k: 'oak_bell_wainscot', title: 'Oak wainscot: twelve panels, bell, lily, shield, raven, linenfold', kind: 'wall', paint: wainscot },
  { k: 'reredos_niches', title: 'Reredos of eight different niches: arches, saints, hangings', kind: 'wall', paint() {
    const S = 256, tx = mk(S, MB, 5), F = fld(S, 9, { n: 3, maxf: 2, dir: 1.5708 });
    tx.paint((x, y) => (y % 8 === 7 ? idx(MB, 3) : null));
    tx.paint((x, y) => {
      const tier = y >> 7, ly = y & 127, k = Math.floor(x / 64), n = NICHES[tier][k], cx = k * 64 + 32 + (tier ? 0 : 0), dx = x - cx;
      const open = (ddx, lly) => nicheOpen(n.arch, ddx, lly);
      // buttress between niches (every 64) with a pinnacle
      const bd = Math.abs(((x % 64) + 64) % 64 - (((x % 64) < 32) ? 0 : 64));
      if (bd <= 6 && ly >= 3 && !(ly < 12 && bd > (ly - 3) * 0.7)) { return idx(MB, 5 + (x % 64 < 32 ? 1 : -1) * (bd > 4 ? 1 : 0)); }
      if (open(dx, ly)) {
        const edge = !open(dx - 1, ly) || !open(dx, ly - 1) ? -1 : 0;
        let st = statueAt(n.st, dx, ly); const R = n.back === 'gild' ? null : n.back;
        if (st && n.st !== 'none') { const t = st[1] - (edge ? 0 : 0); return idx(st[0], t); }
        // hanging, drawn across the whole niche (full) or gathered to the sides (half)
        if (n.curtain && (n.curtain === 'full' || Math.abs(dx) > 8 - Math.max(0, (ly - 40) * 0.1))) { const c = n.cur || n.back; const f = ((x * 3 + 90) % 7); return idx(c[0], c[1] + (f < 2 ? 1 : f > 4 ? -1 : 0) + (dx > 5 ? 1 : 0) - (ly < 40 ? 1 : 0) - (ly > 96 ? 1 : 0)); }
        if (R) return idx(R[0], R[1] + (edge ? -1 : 0) + (F(x, y) > 0.4 ? 1 : 0) - (dx < -10 ? 1 : 0) + (dx > 10 ? 1 : 0));
        return idx(GD, 2 + (((dx + 40) % 6) < 2 ? 1 : 0) + (dx > 4 ? 1 : 0) - (ly < 26 ? 1 : 0) - (dx < -9 ? 1 : 0));
      }
      // moulded frame round the opening
      let near = 0; for (let d = 1; d <= 4; d++) { if (open(dx + d, ly) || open(dx + d, ly + d) || open(dx, ly + d) || open(dx + d, ly - d)) { near = d; break; } if (open(dx - d, ly) || open(dx, ly - d) || open(dx - d, ly - d)) { near = -d; break; } }
      if (near > 0) return idx(MB, near < 3 ? 7 : 6); if (near < 0) return idx(MB, near > -3 ? 3 : 4);
      if (ly > NBASE && ly < NBASE + 5 && Math.abs(dx) < 22) return idx(MB, ly === NBASE + 1 ? 7 : ly > NBASE + 3 ? 3 : 5);
      if (ly > 116) return idx(MB, ly === 117 ? 7 : 3);
      if (ly < 2) return idx(MB, 3);
      return null; });
    return tx.img();
  } },
  { k: 'saints_plaster', title: 'Eight painted saints on flaking plaster', kind: 'wall', paint() {
    const S = 256, tx = mk(S, MB, 6), F = fld(S, 7, { n: 6, maxf: 5 });
    const panel = (x, dx, y) => { if (y < 10 || y > 118) return 0; const top = 36; if (y < top) return Math.hypot(dx, y - top) <= 26 ? 1 : 0; return Math.abs(dx) <= 26 ? 1 : 0; };
    tx.paint((x, y) => {
      const f = F(x, y), flake = f > 0.5 + (y % 128 > 100 ? -0.05 : 0), ly = y % 128, row = y >> 7, col = Math.floor(x / 64), cx = col * 64 + 32, dx = x - cx, sp = SAINTS[row * 4 + col];
      if (panel(x, dx, ly)) { const border = !panel(x, dx - 3, ly) || !panel(x, dx + 3, ly) || !panel(x, dx, ly - 3) || ly > 114;
        if (border) return idx(CP, 2 + (!panel(x, dx, ly - 1) || !panel(x, dx + 1, ly) ? 1 : 0));
        const r = saintAt(ly, dx, sp); if (r) return idx(r[0], r[1]);
        const gx = ((x + (Math.floor(ly / 14) % 2) * 7 + 70) % 14), gy = ly % 14; if (ly > 14 && ((gx === 6 && gy >= 5 && gy <= 7) || (gy === 6 && gx >= 5 && gx <= 7))) return idx(GG, 2);
        return idx(sp.bg[0], sp.bg[1] + (ly < 20 ? -1 : 0)); }
      if (ly > 119) return ly === 120 ? idx(GD, 3) : idx(CP, ly < 124 ? 1 : 0);
      if (ly < 3) return idx(CP, 0);
      if (flake) return idx(ST, f > 0.58 ? 2 : 3);
      if (f > 0.3) return idx(MB, 4);
      return null; });
    return tx.img();
  } },
  { k: 'effigy_slabs', title: 'Tomb slabs with effigies: a knight and a prelate', kind: 'floor', paint() {
    const S = 256, tx = mk(S), hf = new HF(S);
    effigySlab(hf, 0, 0); effigySlab(hf, 128, 1);
    hf.soften(1); const sh = hf.shade(0.9);
    const fig = (x, y) => hf.m[hf.i(x, y)] === 1;
    // slab faces: lit left edge, dark right edge; joint between the slabs and at the foot of the tile
    tx.paint((x, y) => { const lx = x % 128, dark = x < 128 ? 0 : 1; let t = 5 - dark * 0.6;
      if (lx === 0 || lx === 127 || y === 0 || y === 255) return idx(ST, 1); if (lx === 1 || y === 1) t += 1; if (lx === 126 || y === 254) t -= 1.6;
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
