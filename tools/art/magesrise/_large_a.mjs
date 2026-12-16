// MAGES' RISE, LARGE SHOWPIECES (9) and EXTRAS (23): roster. Sizes in px as baked (cropped, about); Straker is 64 tall, a tile 16.
// Large (scenery format; every mechanism works; no piece carries a patch of wall behind it):
//  _large_a lg_glyph_circle    214x100 the glyph circle: a round two-step dais of ward-stone, brass rings let into both nosings, a glowing
//                                       glyph band on its riser; four ward-stones round it seen side-on (a slant-topped menhir, a squat
//                                       stone with a crystal set in a brass socket and the Duke's padlocked chain round it, a needle with a
//                                       brass pyramidion set back a step darker, a holed stone), constellations of ward-nails
//  _large_a lg_ward_bell_frame 138x104 a ward-bell frame: oak posts on ablaq footings, an iron-strapped head beam under a lozenge-slate pent,
//                                       three tuned bronze bells dead-hung by crown staples, each struck by a bell-crank hammer whose rope runs
//                                       down through a chiming rail at the belt to a royal-blue sally
//  _large_a lg_scrying_basin   86x98   a scrying basin: a broad stone bowl (rim 37) with a glyph frieze and a brass lip, water level 1 px under
//                                       it, on a banded baluster and a two-step round plinth; a wrought-iron crook over it lets a crystal
//                                       plumb down on a fine chain; a brass ewer on the step
//  _large_a lg_chained_grimoire 76x86  a stone lectern seen from the front (slope 36..40) with a grimoire lying open on it, chained to the stem by
//                                       its own iron chain, the Duke's ochre chain padlocked across its pages; a brass lamp standard with a ward-lamp
//  _large_a lg_crystal_pylon   64x160  a crystal pylon: one violet hexagonal prism, bound by two brass ward-collars, gripped at its foot by
//                                       four brass claws in a carved ablaq plinth with a glyph panel; younger crystals breaking from its foot
//  _large_b lg_ward_gate       124x136 the sealed ward-gate: ablaq piers and an ablaq arch of alternating voussoirs round a dark 56 x 100
//                                       opening, a glyph keystone with nails; the Duke's ochre chains crossed over it from staples in the
//                                       jambs to a great padlock (frame and chain, no leaf)
//  _large_b lg_mage_bench      156x92  a ward-cutter's bench (top 36): a leg vice gripping a crystal, a rack of brass-faced glyph stamps and a
//                                       mallet, wands in a holed block, dividers on the back rail, an uncut ward-stone blank on the shelf below
//  _large_b lg_summoning_brazier 72x100 a summoning brazier: a broad bronze fire-bowl with ring handles and four horns on a glyph-banded
//                                       pedestal and claw feet on a round step; spent crystal and coal in the bowl under dim cold-blue
//                                       tongues (flames over 60)
//  _large_b lg_staff_rack      124x92  a staff rack and robe stand: an oak rack (holed foot trough, notched rail) of five staves 60..72 with
//                                       different heads (crystal, brass rings, a fork, a ward-bell, a knotted root), and a yoke stand with a
//                                       royal-blue robe hung by its shoulders, hood down its back (no figure)
// Extras: rosters in _extras_a.mjs.
import { mk, lg, Img, Shape, H, cl, idx, lerp, cylTone, PL, ST, DP, IR, GD, BZ, GV, GL, IC, WD, BK, MS, MO, WT, RB, RG, BN, OC, OK, OL,
  hl, vl, rc, over, line, lineO, along, sag, courses, PALE, DARK, ABLAQ, up1, dn1, drum, block, lathe, GLYPHS, RUNES, cutGlyph, glyphColumn, glyphRow,
  nail, constellation, crystal, CV, CB, cluster, rock, bell, chain, dukeChain, padlock, blueFire, embers, oak, beam, rod, strap, cloth, wardLamp, steps } from './_large_kit.mjs';

// ---------------------------------------------------------------- a dressed standing stone from an outline polygon
// The stone's vertical arrises are chamfered: a west face band (-1), the front (b), an east face band (+1) with a lit arris; its top edges
// take +2 where they face up or up-east, +1 where they face up-west; o.rough nibbles 1..2 px clusters off its edges; fracture lines.
function stone(img, pts, o = {}) { const R = o.R || PL, b = o.b ?? 4, seed = o.seed ?? 1, sh = new Shape(img.w, img.h); sh.poly(pts, 1);
  if (o.rough) for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!sh.get(x, y)) continue; const edge = !sh.get(x - 1, y) || !sh.get(x + 1, y); if (edge && H(x >> 1, y >> 1, seed + 11) < o.rough && y < (o.roughBelow ?? 9999)) sh.m[y * img.w + x] = 0; }
  for (let y = 0; y < img.h; y++) { let x = 0; while (x < img.w) { if (!sh.get(x, y)) { x++; continue; } let e = x; while (e < img.w && sh.get(e, y)) e++; const n = e - x, cw = Math.max(1, Math.round(n * (o.cham ?? 0.16)));
    for (let i = x; i < e; i++) { const k = i - x; let t = b; if (k < cw) t -= 1; else if (k >= n - cw) t += 1; if (k === n - cw && n > 6) t += 1;
      const top = !sh.get(i, y - 1); if (top) { const lUp = sh.get(i - 1, y - 1), rUp = sh.get(i + 1, y - 1); t = rUp && !lUp ? b : lUp && !rUp ? b + 2 : b + 2; if (!sh.get(i, y - 1) && !sh.get(i + 1, y) && k >= n - cw) t = b + 2; }
      else if (!sh.get(i, y - 2) && o.cap !== false) t = Math.max(t, b + 1);
      if (!sh.get(i, y + 1)) t -= 1;
      img.px(i, y, idx(R, t)); } x = e; } }
  // weathering: pits (a 2 x 1 hollow with a lit lip under it) and rain runs down from the top edges (1 px wide, 4..9 long, a step dark)
  const ys = img.h; for (let y = 1; y < ys - 2; y++) for (let x = 1; x < img.w - 2; x++) { if (!sh.get(x, y) || !sh.get(x + 1, y) || !sh.get(x, y + 1) || !sh.get(x - 1, y)) continue; const hv = H(x, y, seed + 21);
    if (hv < (o.pits ?? 0.012)) { img.px(x, y, idx(R, b - 2)); img.px(x + 1, y, idx(R, b - 1)); img.px(x, y + 1, idx(R, b + 1)); img.px(x + 1, y + 1, idx(R, b + 1)); } }
  for (let x = 0; x < img.w; x++) { let y = 0; while (y < img.h && !sh.get(x, y)) y++; if (y >= img.h || H(x, 3, seed + 31) > (o.runs ?? 0.28)) continue; const len = 4 + Math.floor(H(x, 4, seed + 31) * 6); if (!sh.get(x - 1, y + 2) || !sh.get(x + 1, y + 2)) continue;
    for (let j = 2; j < 2 + len; j++) if (sh.get(x, y + j)) img.px(x, y + j, dn1(img.get(x, y + j))); }
  // fracture lines: short dark runs with a lit lip east of them
  for (const [fx, fy, len, dir] of o.cracks || []) for (let s = 0; s < len; s++) { const X = fx + Math.round(s * dir * 0.5), Y = fy + s; if (sh.get(X, Y)) { img.px(X, Y, idx(R, b - 2)); if (sh.get(X + 1, Y)) img.px(X + 1, Y, idx(R, b + 1)); } }
  return sh; }
// a brass collar round a stone (a band seen side-on, round), with nail heads
function hoop(img, x, y, w) { for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) { let t = 2 + cylTone((i + 0.5) / w) * 0.5; if (j === 0) t += 1; if (j === 2) t -= 1; img.px(x + i, y + j, idx(IR, Math.round(t))); } for (let i = 3; i < w - 2; i += 6) { img.px(x + i, y + 1, IR[5]); } }

// ================================================================ 1 the glyph circle
const glyphCircle = () => mk(218, 104, (img) => { const F = 102, cx = 109;
  // ---- the dais: a round drum of two steps, blocks whose joints crowd toward the limbs (they wrap the round)
  const step = (w, h, yb, b, seed) => { const x0 = Math.round(cx - w / 2), J = []; for (let k = -8; k <= 8; k++) { const X = Math.round(cx + Math.sin((k + (seed % 2) * 0.5) / 8.4 * Math.PI / 2) * w / 2); if (X > x0 + 1 && X < x0 + w - 2) J.push(X); }
    J.sort((a, c) => a - c); const edges = [x0, ...J, x0 + w];
    for (let q = 0; q + 1 < edges.length; q++) { const a = edges[q], z = edges[q + 1], u = ((a + z) / 2 - x0) / w, t0 = b + (u < 0.06 ? -2 : u < 0.2 ? -1 : u < 0.6 ? 0 : u < 0.94 ? 1 : 0);
      for (let X = a; X < z; X++) for (let j = 0; j < h; j++) { let t = t0; if (j === 0) t += 2; else if (j === h - 1) t -= 1; else if (X === z - 1 && u > 0.5) t += 1; img.px(X, yb - h + 1 + j, (X === a && q > 0 && j > 1 && j < h - 1) ? PL[1] : idx(PL, t)); } }
    return x0; };
  const x1 = step(208, 8, F, 3, 1), x2 = step(176, 9, F - 8, 3, 2);
  // brass rings let into both nosings (a band on the round, its top lit), and a glyph band on the upper riser glowing faint violet
  for (const [x0, w, y] of [[x1, 208, F - 7], [x2, 176, F - 16]]) for (let i = 1; i < w - 1; i++) { const u = (i + 0.5) / w, t = 2 + (cylTone(u) > 0 ? 1 : cylTone(u) < -1 ? -1 : 0); img.px(x0 + i, y + 1, GD[t]); img.px(x0 + i, y + 2, GD[Math.max(0, t - 2)]); }
  for (let k = 0; k < 15; k++) { const s = (k - 7) / 7.8, X = Math.round(cx + Math.sin(s * Math.PI / 2) * 76) - 1; if (Math.abs(s) > 0.92) continue; cutGlyph(img, X, F - 13, RUNES[k % RUNES.length], { glow: 2, R: PL, hotP: 0.12, seed: k }); }
  for (let k = 0; k < 18; k++) { const s = (k - 8.5) / 9.4, X = Math.round(cx + Math.sin(s * Math.PI / 2) * 96); if (H(k, 2, 7) < 0.3) continue; nail(img, X, F - 3); }
  const yT = F - 16;                                                    // the top of the upper step: the stones stand on it
  // ---- stone A, far west and a little behind: a tall menhir tapering, its top cut on a slant rising east
  { const x = cx - 84; const sh = stone(img, [[x - 9, yT], [x - 7, yT - 60], [x - 6, yT - 72], [x + 5, yT - 80], [x + 8, yT - 66], [x + 9, yT]], { b: 3, seed: 3, rough: 0.12, cracks: [[x - 3, yT - 30, 6, 1]] });
    hoop(img, x - 9, yT - 15, 19);                                     // one iron hoop low on it (brass is the dais's and the socket's)
    glyphColumn(img, x - 2, yT - 46, 4, { glow: 2, start: 2, gap: 2, seed: 4 });
    constellation(img, [[x - 6, yT - 64], [x + 3, yT - 70], [x + 5, yT - 60]], { etch: PL[1] }); }
  // ---- stone C, set back a step darker: a needle with a brass pyramidion
  { const x = cx + 26; stone(img, [[x - 6, yT], [x - 4, yT - 82], [x + 4, yT - 82], [x + 6, yT]], { b: 3, R: PL, seed: 5, cham: 0.22, cracks: [[x + 1, yT - 20, 5, 0]] });
    for (let j = 0; j < 8; j++) { const hw = 4 - j * 0.5; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(x + i, yT - 83 - j, GD[i >= 0 ? (j < 2 ? 3 : 4) : j < 1 ? 1 : 2]); } img.px(x, yT - 91, GD[4]);
    glyphColumn(img, x - 1, yT - 52, 3, { small: true, glow: 2, start: 1, gap: 3, seed: 9 }); }
  // ---- stone D, far east and a little in front: a rough holed stone (the hole goes through: the wall shows in it), its top broken off
  { const x = cx + 82; const sh = stone(img, [[x - 11, yT], [x - 12, yT - 40], [x - 10, yT - 60], [x - 6, yT - 64], [x - 3, yT - 59], [x + 2, yT - 68], [x + 7, yT - 58], [x + 10, yT - 44], [x + 11, yT]], { b: 4, seed: 7, rough: 0.2, cracks: [[x + 4, yT - 26, 7, -1]] });
    // the hole: a round eye bored through, its inner wall lit on the lower west (it faces up-east into the hole)
    for (let y = yT - 52; y <= yT - 42; y++) for (let X = x - 6; X <= x + 4; X++) { const d = Math.hypot(X + 0.5 - (x - 1), y + 0.5 - (yT - 47)); if (d < 3.6) img.px(X, y, 0); else if (d < 4.6) { const lo = (X + 0.5 - (x - 1)) * 0.6 - (y + 0.5 - (yT - 47)) * 0.8; img.px(X, y, lo < -1 ? PL[6] : lo > 1 ? PL[2] : PL[3]); } }
    glyphColumn(img, x - 3, yT - 36, 3, { glow: 2, start: 5, gap: 2, seed: 2 });
    constellation(img, [[x + 5, yT - 40], [x + 7, yT - 30], [x + 4, yT - 20], [x + 7, yT - 10]], { etch: PL[2] }); }
  // ---- stone B, west of centre and in front: a battered pedestal stone (wider at its foot) under a cap slab, a violet crystal set in a
  // brass socket on it; two turns of the Duke's chain round its waist, the ends met by a padlock at the front
  { const x = cx - 30; const sh = stone(img, [[x - 15, yT], [x - 10, yT - 32], [x + 10, yT - 32], [x + 15, yT]], { b: 4, seed: 11, cham: 0.2, cracks: [[x - 7, yT - 22, 8, 1]] });
    block(img, x - 13, yT - 37, 26, 5, PL, 4); hl(img, x - 12, yT - 33, 24, PL[1]);
    glyphRow(img, x - 7, yT - 29, 3, { small: true, glow: 3, start: 4, gap: 3, seed: 12 });
    crystal(img, x, yT - 41, 0.05, 22, 8, { b: 2, seed: 4, tl: 7, stri: true });
    for (let i = -5; i < 5; i++) { img.px(x + i, yT - 40, GD[i > 1 ? 3 : 2]); img.px(x + i, yT - 39, GD[i > 1 ? 2 : 1]); img.px(x + i, yT - 38, GD[1]); }
    for (const px of [-5, 4]) { img.px(x + px, yT - 43, GD[px > 0 ? 3 : 2]); img.px(x + px, yT - 42, GD[2]); img.px(x + px, yT - 41, GD[2]); }
    const inS = (X, Y) => !!sh.get(X, Y) || !!sh.get(X - 1, Y) || !!sh.get(X + 1, Y);
    dukeChain(img, [[x - 16, yT - 22], [x - 6, yT - 17], [x - 1, yT - 15]], { clip: inS }); dukeChain(img, [[x + 16, yT - 21], [x + 7, yT - 16], [x + 3, yT - 14]], { clip: inS });
    dukeChain(img, [[x - 17, yT - 9], [x - 2, yT - 5], [x + 17, yT - 8]], { clip: inS });
    padlock(img, x - 3, yT - 17, 1); }
  return []; });

// ================================================================ 2 the ward-bell frame
// Each bell is hung dead from the head beam by an iron crown staple; it is struck by a bell-crank hammer pivoted on a hanger beside it:
// pulling the rope down tips the crank's level arm down and swings its hanging arm (and the hammer head) west into the bell's sound-bow.
const wardBellFrame = () => mk(154, 110, (img) => { const F = 108;
  // ablaq footings under the posts, then the oak posts
  for (const x of [5, 133]) { courses(img, x, F - 19, 16, 20, [PALE(6, 4, 16), DARK(4, 2, 16)], { seed: x, joints: true }); hl(img, x - 1, F - 20, 18, PL[6]); hl(img, x - 1, F - 21, 18, PL[4]); }
  for (const x of [9, 137]) oak(img, x, 22, 8, F - 43, 3, { vert: true, seed: x, checks: 3 });
  // the head beam, iron straps where it bears on the posts, ward-nails along its face
  oak(img, 2, 15, 150, 8, 3, { seed: 7, checks: 6 });
  for (const x of [8, 136]) { strap(img, x, 14, 10, 12, { b: 2 }); for (const y of [17, 22]) { img.px(x + 2, y, IR[5]); img.px(x + 7, y, IR[5]); img.px(x + 2, y + 1, IR[1]); img.px(x + 7, y + 1, IR[1]); } }
  for (const x of [26, 62, 98, 122]) nail(img, x, 18);
  // a shallow flat gable of lozenge slates over the beam (an eave band, no roof plane), a lead roll on the ridge, a brass ball finial
  const gy = 14, gh = 13; for (let y = gy - gh; y < gy; y++) { const t = (gy - y) / gh, hw = 76 * (1 - t) + 4; for (let x = Math.round(77 - hw); x < Math.round(77 + hw); x++) { const ry = gy - 1 - y, row = Math.floor(ry / 4), lx = (x + (row % 2) * 3) % 6, ly = ry % 4;
    let c = IR[2]; if (lx === 0 || ly === 3) c = IR[1]; else if (lx >= 4 && ly < 2) c = IR[3]; if (y === gy - 1) c = IR[1]; if (x >= Math.round(77 + hw) - 1) c = IR[4]; else if (x <= Math.round(77 - hw)) c = IR[1]; img.px(x, y, c); } }
  for (let x = 0; x < 154; x++) { const t = Math.abs(x + 0.5 - 77) / 80; if (t > 1) continue; const y = Math.round(gy - gh + t * gh) - 1; img.px(x, y, x > 77 ? IR[4] : IR[3]); }
  for (let j = 0; j < 3; j++) for (let i = -1; i < 2; i++) img.px(77 + i, gy - gh - 2 - j, GD[i > 0 ? 3 : i < 0 ? 1 : 2]); img.px(77, gy - gh - 5, GD[4]);
  // iron knee braces: a bent strap from each post up into the beam
  along([[17, 46], [20, 34], [27, 26], [34, 24]], (x, y) => { img.px(Math.round(x), Math.round(y), IR[3]); img.px(Math.round(x), Math.round(y) + 1, IR[1]); }, 0.4);
  along([[137, 46], [134, 34], [127, 26], [120, 24]], (x, y) => { img.px(Math.round(x), Math.round(y), IR[4]); img.px(Math.round(x), Math.round(y) + 1, IR[2]); }, 0.4);
  // the chiming rail at the chest, between the posts
  oak(img, 17, F - 50, 120, 4, 3, { seed: 9, checks: 3 });
  // three tuned bells, each with its staple, its crank and its pull
  for (const [bx, h, seed] of [[38, 26, 1], [74, 20, 2], [105, 15, 3]]) { const w = Math.round(h * 0.98), top = 29;
    // crown staple: two iron straps from the beam's underside to the canons, nuts on the beam
    for (const dx of [-3, 2]) { vl(img, bx + dx, 23, top - 24, IR[dx > 0 ? 4 : 2]); vl(img, bx + dx + 1, 23, top - 24, IR[1]); img.px(bx + dx, 20, IR[5]); img.px(bx + dx, 21, IR[2]); }
    bell(img, bx, top, h, { b: 3 });
    // the crank: a hanger from the beam, a pivot boss, the hanging arm to a hammer head at the sound-bow, the level arm east
    const hx = bx + (w >> 1) + 3, py = 31, hy = top + h - 6; vl(img, hx, 23, py - 23, IR[3]); vl(img, hx - 1, 23, py - 23, IR[1]);
    rc(img, hx - 1, py - 1, 3, 3, IR[3]); img.px(hx + 1, py - 1, IR[5]); img.px(hx - 1, py + 1, IR[1]);
    vl(img, hx, py + 2, hy - py - 2, IR[3]); vl(img, hx + 1, py + 2, hy - py - 2, IR[1]);
    rc(img, hx - 2, hy, 4, 4, IR[2]); hl(img, hx - 2, hy, 4, IR[4]); img.px(hx + 1, hy, IR[5]); vl(img, hx + 1, hy + 1, 3, IR[3]); hl(img, hx - 2, hy + 3, 4, IR[1]);
    const ax = hx + 8; hl(img, hx + 2, py, ax - hx - 1, IR[4]); hl(img, hx + 2, py + 1, ax - hx - 1, IR[1]); img.px(ax, py, IR[3]); img.px(ax, py + 1, IR[2]);
    // the pull: hemp down through the rail to a royal-blue sally (wool in a spiral), then the tail with a whipped end
    const rT = py + 2, rail = F - 50, sTop = rail + 6, sBot = sTop + 11, tail = F - 18 - seed * 3;
    for (let y = rT; y < tail; y++) { if (y >= rail && y < rail + 4) continue; if (y >= sTop && y < sBot) continue; img.px(ax, y, (y >> 1) % 2 ? RG[3] : RG[2]); img.px(ax + 1, y, RG[1]); }
    img.px(ax - 1, rail - 1, OK[1]); img.px(ax + 2, rail - 1, OK[1]);
    for (let y = sTop; y < sBot; y++) for (let i = -1; i <= 2; i++) { const k = (y + i) % 4; img.px(ax + i, y, i === 2 ? GL[1] : i === -1 ? GL[1] : k < 2 ? GL[3] : GL[2]); }
    hl(img, ax - 1, sTop, 4, GL[2]); hl(img, ax - 1, sBot - 1, 4, GL[1]);
    rc(img, ax, tail, 2, 2, RG[1]); img.px(ax + 1, tail, RG[3]); }
  return []; });

// ================================================================ 3 the scrying basin
const scryingBasin = () => mk(90, 108, (img) => { const F = 106, cx = 44;
  // the plinth: two round steps
  const yP = steps(img, cx, F, [[64, 5], [48, 5]], { R: PL, b: 3 });
  for (let k = 0; k < 9; k++) { const X = Math.round(cx + Math.sin((k - 4) / 4.6 * Math.PI / 2) * 30); vl(img, X, F - 3, 2, PL[1]); }
  // the baluster: a turned foot, a banded ablaq drum shaft (pale and dark), a collar under the bowl
  const B0 = F - 30, BL = 18, prof = (y) => { const v = (y - B0) / BL; if (v < 0 || v > 1) return 0; return v < 0.1 ? 7 : v < 0.18 ? 6 : v < 0.82 ? 5 - Math.sin(v * Math.PI) * 1.2 : v < 0.9 ? 7 : 9; };
  for (let y = B0; y < B0 + BL; y++) { const hw = prof(y); const band = Math.floor((y - B0) / 3) % 2 === 1; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw); img.px(x, y, band ? idx(DP, 2 + cylTone(u)) : idx(PL, 4 + cylTone(u))); } }
  drum(img, cx - 10, F - 12, 20, 3, PL, 3, { hi: 2 });
  // the bowl: broad and shallow, a glyph frieze round its belly, a brass lip with nails; the water lies 1 px under the lip
  const yR = F - 30; for (let y = yR; y < yR + 10; y++) { const v = (y - yR) / 9, hw = 23 - Math.pow(v, 1.8) * 15; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw); let t = 4 + cylTone(u); if (y === yR + 9) t -= 1; img.px(x, y, idx(PL, t)); } }
  // the rim: the back of the brass lip on top, the water's skin 1 px under it (one cool sheen row, level), the front of the lip below
  for (let x = cx - 23; x < cx + 23; x++) { const u = (x - cx + 23 + 0.5) / 46; img.px(x, yR - 4, GD[u > 0.6 ? 3 : u < 0.15 ? 1 : 2]); img.px(x, yR - 2, GD[u > 0.6 ? 4 : u < 0.15 ? 2 : 3]); img.px(x, yR - 1, GD[u > 0.6 ? 2 : 1]); }
  for (let x = cx - 22; x < cx + 22; x++) img.px(x, yR - 3, (x - cx + 40) % 9 < 3 && x > cx - 12 ? MS[2] : WT[2]);
  img.px(cx - 23, yR - 3, GD[1]); img.px(cx + 22, yR - 3, GD[3]);
  for (let k = 0; k < 7; k++) cutGlyph(img, cx - 19 + k * 6, yR + 2, RUNES[(k * 3 + 1) % RUNES.length], { glow: 2, R: PL, seed: k + 3 });
  hl(img, cx - 20, yR + 1, 40, PL[2]);
  for (const x of [cx - 21, cx - 8, cx + 6, cx + 19]) { img.px(x, yR - 2, GD[4]); img.px(x + 1, yR - 2, GD[4]); img.px(x, yR - 1, GD[2]); }
  // the iron crook: rising behind the bowl from the plinth, curling over it; a fine chain lets a crystal plumb down to a finger over the water
  const crook = [[cx + 30, yP], [cx + 30, F - 66], [cx + 28, F - 76], [cx + 22, F - 82], [cx + 12, F - 84], [cx + 4, F - 81], [cx + 1, F - 76]];
  along(crook, (x, y, t, s2, nx, ny) => { img.px(Math.round(x), Math.round(y), IR[3]); img.px(Math.round(x + nx), Math.round(y + ny), IR[4]); img.px(Math.round(x - nx), Math.round(y - ny), IR[1]); }, 0.3);
  for (const y of [F - 26, F - 46]) { rc(img, cx + 28, y, 5, 2, IR[2]); hl(img, cx + 28, y, 5, IR[4]); }
  rc(img, cx + 27, yP - 3, 7, 3, IR[2]); hl(img, cx + 27, yP - 3, 7, IR[4]); vl(img, cx + 33, yP - 3, 3, IR[3]);
  for (let y = F - 75; y < F - 54; y++) img.px(cx + 1, y, y % 2 ? IR[4] : IR[2]);
  for (let i = -1; i <= 2; i++) img.px(cx + i, F - 54, GD[i > 0 ? 3 : 2]);
  crystal(img, cx + 1, F - 53, Math.PI, 12, 5, { b: 2, tl: 5, seed: 3, phantom: false });
  // a brass ewer on the lower step, east
  { const ex = cx + 22, eb = F - 5; lathe(img, ex, eb - 12, eb, (y) => { const v = (y - (eb - 12)) / 12; return v < 0.15 ? 1.6 : v < 0.3 ? 2 : 3.2 + Math.sin(v * Math.PI) * 0.9; }, BZ, 3);
    img.px(ex + 4, eb - 9, BZ[4]); img.px(ex + 5, eb - 8, BZ[3]); img.px(ex + 5, eb - 6, BZ[3]); img.px(ex + 4, eb - 5, BZ[2]); hl(img, ex - 3, eb - 13, 3, BZ[4]); img.px(ex - 4, eb - 14, BZ[5]); }
  return []; });

// ================================================================ 4 the chained grimoire
// A stone lectern seen side-on: a stepped foot, a banded stem, a moulded cap, the desk sloping up to the east (35 at its book-ledge, 41 at its
// head). The grimoire lies closed on it (boards of dark leather, a page block in shadow, brass corner bosses), held by its own iron chain to
// a ring on the stem and sealed by two turns of the Duke's ochre chain locked under the desk.
const LE = [BK[0], BK[1], RG[1], RG[2], RG[3]];
const chainedGrimoire = () => mk(80, 104, (img) => { const F = 102, cx = 30;
  block(img, cx - 13, F - 5, 26, 6, PL, 3); block(img, cx - 10, F - 9, 20, 4, PL, 4);
  courses(img, cx - 6, F - 23, 12, 14, [DARK(4, 2, 12), PALE(5, 4, 12)], { seed: 5 });
  block(img, cx - 9, F - 26, 18, 3, PL, 4); hl(img, cx - 8, F - 23, 16, PL[1]);
  // the desk, seen from the front: a stone box flaring up from the cap (a rune band on its face), a lip at 36, and the slope above it (36..40)
  // tilted toward us
  for (let y = F - 33; y < F - 26; y++) { const v = (y - (F - 33)) / 7, hw = 16 - v * 6; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw); img.px(x, y, PL[y === F - 27 ? 2 : u > 0.82 ? 5 : u < 0.1 ? 3 : 4]); } }
  for (let x = cx - 9; x < cx + 9; x++) { img.px(x, F - 32, PL[2]); img.px(x, F - 29, PL[5]); } for (let y = F - 32; y < F - 29; y++) { img.px(cx - 10, y, PL[2]); img.px(cx + 9, y, PL[5]); }   // a sunk fillet panel
  for (let x = cx - 17; x < cx + 17; x++) { img.px(x, F - 34, PL[x > cx + 12 ? 5 : 4]); img.px(x, F - 33, PL[2]); }
  for (let y = F - 38; y < F - 34; y++) for (let x = cx - 16; x < cx + 16; x++) img.px(x, y, PL[y === F - 38 ? 4 : 3]);
  // the grimoire lying OPEN on the slope: its violet-black boards showing a pixel past the pages, the page block's edge, two pages swelling up
  // from the gutter (the east page in the light), lines of the ward script on them and a small violet ward figure; a ribbon down the lip
  for (let x = cx - 15; x <= cx + 15; x++) { img.px(x, F - 35, x === cx ? DP[1] : DP[x > cx + 10 ? 3 : 2]); img.px(x, F - 36, x === cx ? DP[1] : (x & 1 ? BN[0] : BN[1])); }
  const top = (x) => { const u = Math.abs(x - cx) / 14; return F - 39 - (u < 0.1 ? 0 : u < 0.22 ? 1 : u > 0.95 ? 2 : 3); };   // a dip at the gutter, then flat
  for (let x = cx - 14; x <= cx + 14; x++) { const east = x > cx, t0 = top(x); if (x === cx) { for (let y = F - 39; y < F - 36; y++) img.px(x, y, DP[1]); continue; }
    img.px(x - (east ? 0 : 0), t0 - 1, DP[east ? 3 : 2]);                                                // the board's edge behind the page
    for (let y = t0; y < F - 36; y++) img.px(x, y, y === t0 ? (east ? BN[2] : BN[1]) : east ? BN[1] : BN[0]); }
  for (const [x0, x1, y] of [[cx - 12, cx - 2, F - 40], [cx - 12, cx - 2, F - 38], [cx + 2, cx + 7, F - 40], [cx + 2, cx + 12, F - 38]]) for (let x = x0; x <= x1; x++) if ((x - x0) % 4 < 2 + ((x0 + y) & 1)) img.px(x, y, east(x) ? BN[0] : DP[2]);
  function east(x) { return x > cx; }
  { const gx = cx + 10, gy = F - 41; img.px(gx, gy, GV[2]); img.px(gx + 1, gy, GV[3]); img.px(gx, gy + 1, GV[3]); img.px(gx + 1, gy + 1, GV[2]); }
  for (let y = F - 35; y < F - 29; y++) { img.px(cx + 4, y, y < F - 30 ? GL[2] : GL[1]); } img.px(cx + 3, F - 30, GL[1]);   // a royal-blue ribbon
  // the Duke's chain laid across the open pages low down, its ends round the desk's corners, locked on the east to a staple in its face
  dukeChain(img, [[cx - 17, F - 34], [cx - 8, F - 37], [cx + 8, F - 37], [cx + 16, F - 35], [cx + 15, F - 31]]); rc(img, cx + 12, F - 31, 2, 2, IR[4]); padlock(img, cx + 12, F - 31, 1);
  // its own iron library chain: from a hasp on the west board, looping down to a ring on the stem
  { const hx = cx - 15, hy = F - 35; img.px(hx, hy, IR[4]); chain(img, [[hx - 1, hy + 1], [hx - 3, F - 28], [cx - 10, F - 20], [cx - 7, F - 17]], { p: 2.5 }); rc(img, cx - 8, F - 18, 2, 3, IR[4]); img.px(cx - 8, F - 16, IR[2]); }
  // the lamp standard: a brass rod on its own turned foot, a stay to the stem, a swan neck and a hung ward-lamp over the book (cold light)
  const lx = cx + 26; rc(img, cx + 6, F - 22, 2, 3, BZ[3]); img.px(cx + 7, F - 22, BZ[5]); hl(img, cx + 8, F - 21, lx - cx - 8, BZ[3]); hl(img, cx + 8, F - 20, lx - cx - 8, BZ[1]);
  for (let y = F - 74; y < F - 3; y++) { img.px(lx, y, BZ[4]); img.px(lx + 1, y, BZ[2]); } for (const y of [F - 50, F - 26]) { hl(img, lx - 1, y, 4, BZ[5]); hl(img, lx - 1, y + 1, 4, BZ[2]); }
  drum(img, lx - 5, F - 3, 12, 3, BZ, 3, { hi: 2 }); drum(img, lx - 2, F - 5, 6, 2, BZ, 3);
  along([[lx, F - 74], [lx - 2, F - 78], [lx - 7, F - 80], [lx - 12, F - 78], [lx - 14, F - 75]], (x, y) => { img.px(Math.round(x), Math.round(y), BZ[4]); img.px(Math.round(x), Math.round(y) + 1, BZ[2]); }, 0.3);
  wardLamp(img, lx - 14, F - 74, { w: 9, gh: 8 });                               // cold light: no flame point (the engine's points are warm)
  });

// ================================================================ 5 the crystal pylon
const crystalPylon = () => mk(70, 164, (img) => { const F = 162, cx = 34;
  // the plinth: a moulded foot, an ablaq die with a glyph panel and four nails, a cornice
  block(img, cx - 22, F - 7, 44, 8, PL, 3); hl(img, cx - 21, F - 8, 42, PL[5]);
  block(img, cx - 20, F - 10, 40, 3, PL, 3);
  courses(img, cx - 17, F - 40, 34, 30, [PALE(7, 4, 34), DARK(5, 2, 34)], { seed: 8, joints: true });
  // the glyph panel: a sunk field with a fillet, three glyphs glowing faint
  rc(img, cx - 11, F - 36, 22, 22, DP[2]); hl(img, cx - 11, F - 36, 22, DP[1]); vl(img, cx - 11, F - 36, 22, DP[1]); hl(img, cx - 11, F - 15, 22, PL[5]); vl(img, cx + 10, F - 36, 22, PL[5]);
  glyphRow(img, cx - 9, F - 31, 3, { glow: 3, start: 6, gap: 1, seed: 7, R: DP, hotP: 0.2 });
  for (const [x, y] of [[cx - 15, F - 38], [cx + 13, F - 38], [cx - 15, F - 14], [cx + 13, F - 14]]) nail(img, x, y, { big: true });
  block(img, cx - 20, F - 44, 40, 4, PL, 4); block(img, cx - 18, F - 47, 36, 3, PL, 4); hl(img, cx - 19, F - 41, 38, PL[1]);
  // the pylon: one long violet prism with a pointed termination
  const base = F - 47, L = 108; crystal(img, cx, base, 0.015, L, 17, { b: 2, tl: 19, seed: 2, ph: 30, taper: 0.82, stri: true, apex: 0.3 });
  // veils inside it: short level planes a step lighter on the front face
  // two brass ward-collars, nailed
  for (const [y, hw] of [[base - 20, 9], [base - 62, 7]]) { for (let j = 0; j < 4; j++) for (let x = cx - hw; x < cx + hw; x++) { const u = (x - cx + hw + 0.5) / (2 * hw); img.px(x, y + j, GD[cl((j === 0 ? 3 : j === 3 ? 1 : 2) + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0), 0, 4)]); } nail(img, cx - 1, y + 1); }
  // four brass claws gripping its foot from the cornice
  for (const [x, d] of [[cx - 11, 1], [cx - 4, 0], [cx + 3, 0], [cx + 10, -1]]) { for (let j = 0; j < 8; j++) { const X = x + (j > 4 ? d : 0); img.px(X, base - j, GD[d > 0 ? 2 : 3]); img.px(X + 1, base - j, GD[1]); } img.px(x + d, base - 8, GD[4]); }
  // younger crystals breaking from its foot over the cornice
  cluster(img, cx, base, [[-13, 12, 5, -0.55], [-9, 8, 4, -0.25], [11, 13, 5, 0.5], [14, 7, 4, 0.85]], { seed: 9 });
  return []; });

export const ITEMS = [
  lg('lg_glyph_circle', 'The glyph circle: a round two-step dais of ward-stone with brass rings let into both nosings and a faint violet glyph band on its riser; four ward-stones round it seen side-on (a slant-topped menhir, a squat stone with a crystal in a brass socket bound by the Duke\'s padlocked chain, a needle with a brass pyramidion set back a step darker, a holed stone); one iron hoop; nail constellations', 'floor', glyphCircle),
  lg('lg_ward_bell_frame', 'A ward-bell frame: oak posts on ablaq footings, an iron-strapped head beam under a flat gable of lozenge slates, three tuned bronze bells (26, 20, 15) dead-hung by crown staples, each struck by a bell-crank hammer pivoted on a hanger; the ropes run down through a chiming rail to royal-blue sallies', 'floor', wardBellFrame),
  lg('lg_scrying_basin', 'A scrying basin: a broad shallow ward-stone bowl (rim at 37) with a glowing glyph frieze and a brass lip, its water level 1 px under the lip, on a banded baluster over a two-step round plinth; a wrought-iron crook lets a crystal plumb down on a fine chain over the water; a brass ewer on the step', 'floor', scryingBasin),
  lg('lg_chained_grimoire', 'A chained grimoire: a stone lectern seen from the front (a flared desk with a sunk panel, its slope at 36..40 tilted toward us), a grimoire lying open on it (violet-black boards, pages swelling from the gutter with lines of ward script and a small violet figure, a royal-blue ribbon), chained to the stem by its own iron chain, the Duke\'s ochre chain laid across its pages and padlocked to the desk; a brass lamp standard with a hung ward-lamp over it (cold light)', 'floor', chainedGrimoire),
  lg('lg_crystal_pylon', 'A crystal pylon: one long violet hexagonal prism with a pointed termination, bound by two nailed brass ward-collars and gripped at its foot by four brass claws, on a carved ablaq plinth with a sunk glyph panel; younger crystals breaking from its foot over the cornice', 'floor', crystalPylon),
];
