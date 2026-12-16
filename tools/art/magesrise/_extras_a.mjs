// MAGES' RISE EXTRAS (23): roster. Sizes in px as baked (Straker 64 tall). Decals carry no outline: they are marks in the stone, not stickers.
//  _extras_a decals (10): ex_glyph_burn 22x26 wall (a ward glyph burnt into stone, char strokes, a faint violet thread left in them) |
//    ex_blast_scorch 44x36 wall (a spell's blast: a fused glassy ring round a pitted heart, scorch rays) | ex_frost_bloom 40x20 floor
//    (crystal frost ferns climbing from the floor line) | ex_sigil_inlay 26x26 wall (a brass ward-sigil let flush into a stone) |
//    ex_violet_seep 18x40 wall (a crack bleeding violet, crystal crust at its lips, crust runs below) | ex_nail_tarnish 24x30 wall (three
//    ward-nails joined by etched lines, tarnish runs under them) | ex_chain_scuffs 40x18 wall (arcs scraped pale where the Duke's chain
//    swung, an ochre rub) | ex_cracked_ward_line 48x14 wall (an etched ward line glowing until a crack breaks it, dead past it) |
//    ex_bluefire_soot 28x44 wall (a lamp's soot plume, blue-black) | ex_quiet_graffiti 30x26 wall (the Quiet folk's scratched mark over a
//    defaced ward glyph)
//  _extras_b trims (6): ex_ablaq_door_frame 64x84 floor (opening 42 x 72 clear; long-and-short ablaq jambs, a joggled ablaq lintel, a
//    glyph keystone; head at 82) | ex_runic_string_course 96x10 wall | ex_interlace_frieze 96x14 wall | ex_tower_finial 22x56 floor |
//    ex_glyph_corbel 22x22 wall | ex_newel_brass 16x44 floor
//  _extras_c columns (4) and lights (3): ex_ablaq_column 26x128 | ex_loggia_colonnettes 26x112 | ex_ward_pylon 26x130 | ex_crystal_pillar
//    32x126 (all floor) | ex_ward_lamp_bracket 26x42 wall (flame 76 over the floor at the default mount) | ex_orb_lantern 16x46 ceil
//    (flames) | ex_wall_brazier 30x36 wall (cold fire in an iron cradle; flames at 76)
import { D, H, cl, idx, lerp, PL, ST, DP, IR, GD, BZ, GV, GL, IC, SR, RB, OC, CV, CB, MS, hl, vl, rc, over, line, lineO, along, sag, nail, cutGlyph, GLYPHS, RUNES, crystal, blob, up1, dn1 } from './_extras_kit.mjs';

// a thick stroke along a polyline: fn(x, y, along, across) per pixel inside a stroke w wide
const stroke = (img, pts, w, fn) => along(pts, (x, y, t, s, nx, ny) => { for (let q = -(w - 1) / 2; q <= (w - 1) / 2 + 0.01; q += 0.5) { const X = Math.round(x + nx * q), Y = Math.round(y + ny * q); fn(X, Y, s, q); } }, 0.3);

// ---- a glyph burnt into stone: a stave through a broken ring with two hooked arms, char-black strokes 2 px, a soot fringe broken in clusters
// on the upwind (upper) side, a faint violet thread left alive in the cut
const glyphBurn = (img) => { const ring = []; for (let a = -0.9; a <= Math.PI + 0.9; a += 0.15) ring.push([11 + Math.cos(a + Math.PI / 2) * 7, 14 + Math.sin(a + Math.PI / 2) * 7]);
  const P = [[[11, 1], [11, 25]], ring, [[4, 5], [7, 3], [11, 6]], [[18, 5], [15, 3], [11, 6]]];
  for (const pts of P) stroke(img, pts, 5, (x, y, s, q) => { if (Math.abs(q) > 1.2 && H(x >> 1, y >> 1, 3) > 0.5) img.px(x, y, DP[2]); });
  for (const pts of P) stroke(img, pts, 2, (x, y) => img.px(x, y, DP[0]));
  for (const pts of P) along(pts, (x, y, t, s) => { if (H(Math.floor(s / 3), Math.round(pts[0][0]), 7) > 0.55) img.px(Math.round(x), Math.round(y), GV[2]); }, 0.4);
  img.px(11, 14, GV[3]); img.px(11, 15, GV[3]); };

// ---- a spell's blast: a ragged ring of stone fused to violet glass (lit on its upper east), the stone inside it spalled to a dull pitted
// grey, scorch licking out in short broken tongues, longer upward (the heat rose)
const blastScorch = (img) => { const cx = 22, cy = 20;
  for (let k = 0; k < 15; k++) { const a = k / 15 * Math.PI * 2 + H(k, 1, 2) * 0.35, up = Math.max(0, -Math.sin(a)), r0 = 12, r1 = 14 + H(k, 2, 2) * 4 + up * 7, w = H(k, 4, 2) > 0.5 ? 2 : 1;
    for (let r = r0; r < r1; r += 0.5) { const f = (r - r0) / (r1 - r0); if (f > 0.6 && H(k, Math.round(r), 3) > 0.55) continue; const x = Math.round(cx + Math.cos(a) * r * 1.1), y = Math.round(cy + Math.sin(a) * r); for (let q = 0; q < w; q++) img.px(x + (Math.abs(Math.sin(a)) > 0.6 ? q : 0), y + (Math.abs(Math.sin(a)) > 0.6 ? 0 : q), f < 0.5 ? DP[1] : DP[2]); } }
  blob(img, cx, cy, 14, 12, 4, (x, y, d, u, v) => { const lo = u * 0.6 - v * 0.8; if (d > 0.7) img.px(x, y, d > 0.9 ? DP[1] : lo > 0.4 ? SR[3] : lo > -0.1 ? GV[2] : GV[1]); else img.px(x, y, d > 0.6 ? DP[1] : H(x >> 1, y >> 1, 8) > 0.7 ? PL[1] : DP[2]); }, 0.22);
  for (const [x, y] of [[cx - 4, cy - 2], [cx + 3, cy + 2], [cx - 1, cy + 5], [cx + 5, cy - 4], [cx - 6, cy + 3]]) { img.px(x, y, DP[0]); img.px(x + 1, y, DP[1]); img.px(x, y + 1, PL[3]); img.px(x + 1, y + 1, PL[3]); }
  for (const [x, y] of [[cx + 9, cy - 7], [cx + 11, cy - 4], [cx + 5, cy - 10]]) { img.px(x, y, SR[4]); img.px(x + 1, y, SR[3]); } };

// ---- crystal frost: ferns of ice climbing from the floor line, branching at an angle, small shards at the roots
const frostBloom = (img) => { const F = 19;
  const fern = (x0, len, lean, seed) => { const pts = [[x0, F], [x0 + lean * 0.4, F - len * 0.5], [x0 + lean, F - len]]; along(pts, (x, y, t, s) => { const X = Math.round(x), Y = Math.round(y); img.px(X, Y, t > 0.8 ? IC[5] : IC[3]); img.px(X + 1, Y, t > 0.7 ? IC[4] : IC[2]);
      if (Math.floor(s) % 3 === 0 && t > 0.1 && t < 0.9) { const bl = Math.round((1 - t) * 4) + 1; for (let b = 1; b <= bl; b++) { img.px(X - b, Y - b, b === bl ? IC[4] : IC[3]); img.px(X + 1 + b, Y - b, b === bl ? IC[5] : IC[4]); } } }, 0.5); };
  fern(9, 14, -3, 1); fern(20, 18, 2, 2); fern(30, 11, 4, 3); fern(15, 8, -4, 4);
  for (let x = 1; x < 39; x++) { if (H(x >> 1, 2, 5) < 0.3) continue; img.px(x, F, x % 4 < 2 ? IC[2] : IC[1]); if (H(x >> 1, 3, 5) > 0.6) img.px(x, F - 1, IC[2]); }
  crystal(img, 25, F, 0.3, 6, 3, { R: CB, tl: 2, phantom: false }); crystal(img, 4, F, -0.4, 5, 3, { R: CB, tl: 2, phantom: false }); };

// ---- a brass ward-sigil let flush into a stone: a ring, an eight-point star of two interlaced squares inside it, a nailed boss; a fine
// dark joint round the brass, the brass tarnished in clusters and bright only on its upper-east curve
const sigilInlay = (img) => { const cx = 12.5, cy = 12.5;
  for (let y = 0; y < 26; y++) for (let x = 0; x < 26; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), lo = Math.cos(a) * 0.6 - Math.sin(a) * 0.8;
    if (d >= 10 && d < 11.6) img.px(x, y, lo > 0.5 ? GD[3] : lo < -0.3 ? GD[0] : H(x >> 1, y >> 1, 5) > 0.7 ? RB[2] : GD[1]); else if ((d >= 9.4 && d < 10) || (d >= 11.6 && d < 12.3)) img.px(x, y, DP[1]); }
  const sq = (r, rot) => { const P = []; for (let k = 0; k <= 4; k++) { const a = rot + k * Math.PI / 2; P.push([cx + Math.cos(a) * r - 0.5, cy + Math.sin(a) * r - 0.5]); } return P; };
  for (const P of [sq(8.6, Math.PI / 4), sq(8.6, 0)]) for (let k = 0; k < 4; k++) lineO2(img, P[k], P[k + 1]);
  for (let y = 10; y < 16; y++) for (let x = 10; x < 16; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d < 2.2) img.px(x, y, d < 1 ? GD[3] : GD[2]); else if (d < 2.9) img.px(x, y, DP[1]); } };
const lineO2 = (img, [x0, y0], [x1, y1]) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2); for (let s2 = 0; s2 <= n; s2++) { const x = Math.round(x0 + (x1 - x0) * s2 / n), y = Math.round(y0 + (y1 - y0) * s2 / n); img.px(x, y, (x + y) % 5 === 0 ? GD[0] : x > 13 && y < 12 ? GD[2] : GD[1]); } };

// ---- a crack bleeding violet: a zig-zag crack spalled at its lips (dark, a violet thread alive in it), a few crystal nubs pushing out of it,
// a crust run under its foot
const violetSeep = (img) => { const pts = [[8, 0], [10, 5], [7, 10], [9, 15], [8, 20], [11, 25], [9, 30]];
  stroke(img, pts, 3, (x, y) => img.px(x, y, DP[0])); along(pts, (x, y, t, s) => { const X = Math.round(x) + 2, Y = Math.round(y); if (!img.a(X, Y) && H(Math.floor(s / 3), 2, 3) > 0.35) img.px(X, Y, PL[5]); }, 0.4);
  along(pts, (x, y, t, s) => { if (t > 0.06) img.px(Math.round(x), Math.round(y), H(Math.floor(s / 2), 1, 3) > 0.35 ? GV[3] : GV[2]); }, 0.4);
  for (const [x, y, l, a] of [[10, 6, 4, 0.7], [7, 15, 3, -0.7], [12, 25, 4, 0.6]]) crystal(img, x, y, a, l, 3, { tl: 2, phantom: false, foot: false });
  for (let j = 0; j < 7; j++) { img.px(9, 31 + j, j < 5 ? GV[2] : GV[1]); if (j < 3) img.px(10, 31 + j, GV[1]); } };

// ---- three ward-nails in a constellation, etched lines between, short tarnish weeps tapering under them
const nailTarnish = (img) => { const N = [[3, 3], [17, 7], [9, 15]];
  for (let k = 0; k < 2; k++) { const [x0, y0] = N[k], [x1, y1] = N[k + 1]; line(img, x0 + 1, y0 + 1, x1 + 1, y1 + 1, DP[1]); }
  for (const [x, y] of N) { const L = 4 + Math.floor(H(x, y, 2) * 4); for (let j = 3; j < 3 + L; j++) { const ox = j > 3 + L * 0.6 && H(x, 9, 2) > 0.5 ? 1 : 0; img.px(x + 1 + ox, y + j, j < 5 ? GD[0] : RB[1]); if (j < 5) img.px(x + 2, y + j, RB[1]); } }
  for (const [x, y] of N) nail(img, x, y, { big: true }); };

// ---- the Duke's chain hung from a staple at the east and swung: arcs scraped pale in a quarter swing west of it, broken runs; an ochre rub
// where it hangs at rest under the staple
const chainScuffs = (img) => { const sx = 36, sy = 0;
  for (const [r, a0, a1, s] of [[14, 1.62, 2.6, 1], [16, 1.6, 2.7, 2], [19, 1.58, 2.5, 3]]) for (let a = a0; a < a1; a += 0.01) { const x = Math.round(sx + Math.cos(a) * r * 1.3), y = Math.round(sy + Math.sin(a) * r); if (H(Math.floor(a * 30), s, 4) < 0.28) continue; img.px(x, y, PL[5]); if (!img.a(x, y + 1)) img.px(x, y + 1, PL[2]); }
  for (let j = 2; j < 16; j++) { if (H(j >> 1, 3, 6) < 0.3) continue; img.px(sx, j, OC[2]); img.px(sx + 1, j, j % 3 ? OC[1] : OC[3]); } };

// ---- an etched ward line: a groove of small runes glowing violet from the west until a crack shears the stone; past the crack the line
// steps down a pixel and lies dead; spalls flaked off the crack's lips
const crackedWardLine = (img) => { const xc = 27;
  for (let k = 0; k < 11; k++) { const x = 2 + k * 4, live = x < xc - 2, y = live ? 4 : 5; RUNES[(k * 3 + 2) % RUNES.length].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === '#') { img.px(x + i, y + j, live ? (j === 2 && k % 2 ? GV[3] : GV[2]) : DP[1]); if (!live || j === 4 || r[i] !== '#') {} } }); }
  for (let x = 1; x < 47; x++) { const live = x < xc, y = live ? 3 : 4; img.px(x, y, live ? GV[1] : DP[1]); img.px(x, y + 6, live ? GV[1] : DP[1]); img.px(x, y + 7, PL[4]); }
  const cr = [[xc + 2, 0], [xc, 4], [xc + 1, 7], [xc - 1, 10], [xc, 13]]; stroke(img, cr, 2, (x, y2) => img.px(x, y2, DP[0])); along(cr, (x, y2) => { const X = Math.round(x) + 2, Y = Math.round(y2); if (img.get(X, Y) !== DP[0]) img.px(X, Y, PL[5]); }, 0.5);
  for (const [x, y2] of [[xc - 3, 11], [xc + 3, 1]]) { img.px(x, y2, PL[1]); img.px(x + 1, y2, PL[1]); img.px(x, y2 + 1, PL[5]); } };

// ---- a ward-lamp's soot: a small dark heart just over the flame, a fan widening fast up the stone and thinning to streaked fingers at its top
const bluefireSoot = (img) => { const Hh = 44;
  for (let y = 0; y < Hh; y++) { const v = 1 - y / (Hh - 1), hw = 2 + Math.pow(Math.min(1, v * 1.6), 0.6) * 6 + v * 6; for (let x = Math.round(14 - hw); x < Math.round(14 + hw); x++) { const u = Math.abs(x + 0.5 - 14) / hw, run = H(x >> 1, Math.floor((y + (x % 3) * 2) / 5), 4);
    const keep = 1 - v * 0.8 - u * 0.55; if (run > keep + 0.3) continue; img.px(x, y, u < 0.4 && v < 0.12 ? DP[1] : u < 0.55 && v < 0.55 ? DP[2] : PL[1]); } } };

// ---- the Quiet folk's mark scratched over a defaced ward glyph: the glyph hacked across; a ring with a bar through it (a stopped mouth), three strokes
const quietGraffiti = (img) => { const scr = (pts) => along(pts, (x, y, t, s) => { const X = Math.round(x), Y = Math.round(y); if (H(Math.floor(s / 4), pts[0][0] + pts[0][1], 5) < 0.12) return; img.px(X, Y, PL[5]); if (!img.a(X, Y + 1)) img.px(X, Y + 1, PL[2]); }, 0.4);
  GLYPHS[3].forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === '#') { img.px(3 + i, 3 + j, DP[1]); if (r[i] === '#' && (!GLYPHS[3][j + 1] || GLYPHS[3][j + 1][i] !== '#')) img.px(3 + i, 4 + j, PL[4]); } });
  scr([[1, 2], [9, 11]]); scr([[2, 11], [10, 3]]);
  for (let a = 0; a < 60; a++) { const t = a / 60 * Math.PI * 2; if (t > 0.4 && t < 0.7) continue; const x = Math.round(20 + Math.cos(t) * 7.5), y = Math.round(11 + Math.sin(t) * 7); img.px(x, y, PL[5]); if (!img.a(x, y + 1)) img.px(x, y + 1, PL[2]); }
  scr([[11, 11], [29, 11]]);
  for (const x of [15, 20, 25]) scr([[x, 21], [x + 1, 25]]); };

export const ITEMS = [
  D('ex_glyph_burn', 'A ward glyph burnt into stone: char-black strokes 2 px with a soot fringe broken in clusters, a faint violet thread left in the cut', 'wall', 23, 27, glyphBurn, { ol: false }),
  D('ex_blast_scorch', 'A spell\'s blast mark: a pitted heart, a ring of stone fused to violet glass and lit on its upper east, scorch rays out in broken runs', 'wall', 46, 38, blastScorch, { ol: false }),
  D('ex_frost_bloom', 'Crystal frost climbing from the floor line: ice ferns branching at an angle, small blue shards at their roots', 'floor', 40, 20, frostBloom, { ol: false }),
  D('ex_sigil_inlay', 'A brass ward-sigil let flush into a stone: a ring round an eight-point star of two interlaced squares and a nailed boss, a fine dark joint round the brass, tarnished in clusters', 'wall', 26, 26, sigilInlay, { ol: false }),
  D('ex_violet_seep', 'A crack bleeding violet: a zig-zag crack spalled at its lips with a violet thread alive in it, crystal nubs pushing out of it, a crust run under its foot', 'wall', 18, 40, violetSeep, { ol: false }),
  D('ex_nail_tarnish', 'Three brass ward-nails in a constellation joined by etched lines, a short tarnish weep under each', 'wall', 24, 30, nailTarnish, { ol: false }),
  D('ex_chain_scuffs', 'Arcs scraped pale in a quarter swing where the Duke\'s chain, hung from a staple, swung against the stone; an ochre rub where it hangs at rest', 'wall', 40, 18, chainScuffs, { ol: false }),
  D('ex_cracked_ward_line', 'An etched ward line of small runes glowing violet from the west until a crack shears the stone; past it the line steps down and lies dead', 'wall', 48, 14, crackedWardLine, { ol: false }),
  D('ex_bluefire_soot', 'A ward-lamp\'s soot on the stone, blue-black: thickest over the flame, a fan widening up and thinning to streaked fingers', 'wall', 28, 44, bluefireSoot, { ol: false }),
  D('ex_quiet_graffiti', 'The Quiet folk\'s mark scratched pale into stone: a ward glyph hacked across, a ring with a bar through it (a stopped mouth), three strokes under', 'wall', 31, 27, quietGraffiti, { ol: false }),
];
