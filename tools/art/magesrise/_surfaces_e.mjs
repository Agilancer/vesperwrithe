// Mages' Rise surfaces, part E: ceilings 21..25 (the loggia's ribbed vault, a tower's cone of rafters, a lantern vault with a hung
// ward-orb, a pierced-star soffit, interlace-carved beam ends). Roster: _surfaces_a.mjs. A ceiling shows its bottom 32 rows: each
// was drawn there first, and its soffit (the line the room meets) is its last rows.
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, field, disc, stud, chainDown, prism,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, MB, WD, BK, SK, MO, E } from './_surfaces_kit.mjs';

// 21. the loggia's ribbed vault (64), in section along the walk: each bay a slightly pointed cell (two-centred, a little drop) cut up
// into the ceiling; its rib a ring of opaque voussoirs with radial joints, a round boss at the apex carved with a ward cross whose
// cut glows; the ribs spring from a moulded impost over a short corbel at the soffit; inside each cell the web, a plain recessed
// fill a step darker than the walling round it; the spandrels between the cells in long thin ward-stone tiles bedded in
// pale lime, cut at the ribs' extrados
function ceilRibs() {
  const S = 64, im = mkI(S, PL, 2), SP = 59, A = 19, H = 23, C = (H * H - A * A) / (2 * A), RI = A + C, RW = 5, CX = 32;
  const where = (x, y) => { const u = x + 0.5 - CX; if (y >= SP) return Math.abs(u) < A ? 'cell' : 'pier'; const cen = u < 0 ? C : -C, r = Math.hypot(u - cen, y + 0.5 - SP);
    return r < RI ? 'cell' : r < RI + RW ? 'rib' : 'span'; };
  // spandrels: long thin tiles, 5 px courses, stretchers 12..26 long, pale lime joints, each tile a little its own tone
  for (let y = 0, j = 0; y < S; y += 5, j++) for (let x = Math.floor(h3(j, 1, 211) * S), n = 0, done = 0; done < S; n++) { let w = 12 + Math.floor(h3(n, j, 212) * 15); if (done + w > S - 6) w = S - done;
    const b = 2.1 + h3(n, j, 213) * 0.7; for (let jj = 0; jj < 5; jj++) for (let i = 0; i < w; i++) { const xx = wrap(x + i, S); if (where(xx, y + jj) !== 'span') continue; T(im, xx, y + jj, i === 0 || jj === 0 ? MB : PL, i === 0 || jj === 0 ? 1.6 : jj === 1 ? b + 0.6 : jj === 4 ? b - 0.4 : b); }
    x += w; done += w; }
  // the web: a plain recessed fill, a step darker than the spandrels, its west side turned to the moon, a shadow under the rib
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (where(x, y) !== 'cell') continue; const u = x + 0.5 - CX, cen = u < 0 ? C : -C, r = Math.hypot(u - cen, y + 0.5 - SP);
    let t = 1.5 + (u < 0 ? 0.4 : -0.2) - (SP - y) * 0.012; if (y < SP && r > RI - 2) t = 0.6; T(im, x, y, PL, t); }
  // the ribs: voussoirs by angle on each side, a lit band on the face, the extrados joint dark, the intrados arris in shade
  for (let y = 0; y < SP; y++) for (let x = 0; x < S; x++) { if (where(x, y) !== 'rib') continue; const u = x + 0.5 - CX, cen = u < 0 ? C : -C, du = u - cen, dv = y + 0.5 - SP, r = Math.hypot(du, dv), th = Math.atan2(-dv, Math.abs(du)), k = Math.floor(th / 0.24), fr = th / 0.24 - k;
    let t = 3 + (u > 0 ? 0.3 : 0); if (r > RI + RW - 1) t = 0.8; else if (r < RI + 1) t = 2.1; else if (r > RI + RW - 2.2) t += 0.8; if (fr < 0.14 && k > 0 && r < RI + RW - 1) t = 1; T(im, x, y, PL, t); }
  // the boss over the apex: a round block, lit upper-east, a ward cross cut in it with its groove lifted violet
  const by = Math.round(SP - H - RW / 2) - 1;
  disc(im, CX, by, 4, (l, d) => idx(PL, d > 0.85 ? 1.4 : 3.2 + (l > 0.35 ? 1.2 : l < -0.35 ? -0.7 : 0)));
  glyph(im, CX - 2, by - 2, '..a..|..a..|abcba|..a..|..d..', { a: idx(GV, 2), b: idx(GV, 2.6), c: idx(GV, 3), d: idx(PL, 4.2) });
  // the impost and the corbel at the soffit, in the pier between bays
  for (let x = 0; x < S; x++) { const u = Math.abs(x + 0.5 - CX); if (u < A - 1) continue;
    T(im, x, SP, PL, 4.2); T(im, x, SP + 1, PL, 3.2); T(im, x, SP + 2, PL, 1.6);
    for (let y = SP + 3; y < S; y++) { const edge = A + 1 + (y - SP - 3) * 2; if (u < edge) continue; T(im, x, y, PL, u < edge + 1 ? (x > CX ? 1.4 : 3.6) : y === S - 1 ? 2.2 : 2.8); } }
  return im;
}

// 22. a tower roof's ring-beam, from inside (64): the heavy oak curb that runs round the top of the tower wall, and the rafter
// heels seated in it, every 16 px: each rafter's foot is notched down over the beam (a birdsmouth), a dark seat line west of it, an
// iron dog clenched across the joint; boarding laid in rings behind the rafters, darker as it rises; under the beam the tower's
// stone cornice, its under-arris in shade at the soffit. Near its foot a cone's rafters run near parallel: no apex is ever shown.
function ceilCone() {
  const S = 64, im = mkI(S, BK, 1.2), RB = 44, RH = 10, CY = RB + RH + 1;
  // the boarding: rings 5 px high, darker as it rises
  for (let y = 0; y < RB; y++) { const ring = Math.floor((RB - y) / 5), bj = (RB - y) % 5, deep = (RB - y) / RB;
    for (let x = 0; x < S; x++) { let t = 2.2 - deep * 1.1 + (h3(ring, Math.floor((x + ring * 7) / 16), 221) - 0.5) * 0.4; if (bj === 0) t -= 0.8; else if (bj === 1) t += 0.4; T(im, x, y, BK, t); } }
  // the rafters: 5 px, a dark west arris, lit east, each throwing a 1 px shadow on the boarding west of it
  for (let y = 0; y < RB + 2; y++) for (let k = 0; k < 4; k++) { const x0 = k * 16 + 6; T(im, x0 - 1, y, BK, 0.6);
    for (let i = 0; i < 5; i++) T(im, x0 + i, y, BK, (i === 0 ? 2 : i === 4 ? 3.8 : 2.8) - (y < 6 ? 0.4 : 0)); }
  // the ring-beam: oak, its top arris lit, a scarf joint once a tile, its lower arris in shade; the rafter seats notched into its top
  for (let y = RB; y < RB + RH; y++) for (let x = 0; x < S; x++) { const j = y - RB; let t = j === 0 ? 4 : j === 1 ? 3.2 : j === RH - 1 ? 1.2 : j === RH - 2 ? 2 : 2.6;
    if (wrap(x - 38 + Math.round(j * 0.6), S) === 0 && j > 0) t = 0.8; T(im, x, y, WD, t); }
  for (let k = 0; k < 4; k++) { const x0 = k * 16 + 6;
    for (let i = -1; i < 5; i++) { T(im, x0 + i, RB, BK, i < 0 ? 0.6 : i === 0 ? 2 : i === 4 ? 3.8 : 2.8); T(im, x0 + i, RB + 1, BK, i < 0 ? 0.6 : i === 0 ? 1.4 : i === 4 ? 3 : 2.2); }   // the heel down in its seat
    T(im, x0 - 1, RB + 2, WD, 0.8); for (let i = 0; i < 5; i++) T(im, x0 + i, RB + 2, WD, 1.6);                                     // the seat's shadow line
    glyph(im, x0 + 4, RB - 3, 'ab|.b|.b|ab|.b', { a: idx(IR, 2), b: idx(IR, 3.4) }); }                                              // the iron dog over the heel
  // the cornice under the beam, and the soffit
  for (let x = 0; x < S; x++) { T(im, x, RB + RH, DP, 0.4); for (let y = CY; y < S; y++) { const j = y - CY; T(im, x, y, PL, j === 0 ? 3.6 : j === 1 ? 3 : y === S - 1 ? 1 : y === S - 2 ? 1.8 : 2.6); } }
  for (const x of [20, 52]) for (let y = CY + 2; y < S - 2; y++) T(im, x, y, PL, 1.2);
  for (let x = 0; x < S; x++) { T(im, x, 0, BK, 0.8); }
  return im;
}

// 23. a lantern vault (128): a shallow dome cut up into the ceiling, laid in rings, rising to an open oculus into the lantern
// above; from an iron bar across the oculus one ward-orb hangs on a short chain as a lamp
// (a glass ball, faint violet inside, caged in iron straps from its cap to a drop finial, a cold glint), well above head height; between the domes the flat soffit and
// the dome's moulded rim; over all of it the dark mass of the floor above
function ceilOrbVault() {
  const S = 128, im = mkI(S, DP, 1.2), CX = 64, RIM = 118, R = 46, H = 24, OC = 8, LT = 52;
  // the floor above: thick dark courses
  for (let y = -4, j = 0; y < RIM; y += 10, j++) for (let x = Math.floor(h3(j, 1, 231) * S), n = 0, done = 0; done < S; n++) { let w = 24 + Math.floor(h3(n, j, 232) * 30); if (done + w > S - 12) w = S - done;
    const b = 1.1 + h3(n, j, 233) * 0.5; for (let jj = 0; jj < 10; jj++) for (let i = 0; i < w; i++) T(im, x + i, y + jj, DP, i === 0 || jj === 0 ? 0.4 : jj === 1 ? b + 0.6 : b); x += w; done += w; }
  // the dome: an ellipse's lower half cut up from the rim, smooth plaster, concave, lit on its west, in shade on its east and crown
  const inDome = (x, y) => { const u = (x + 0.5 - CX) / R, v = (RIM - (y + 0.5)) / H; return v > 0 && u * u + v * v < 1; };
  for (let y = RIM - H - 1; y < RIM; y++) for (let x = CX - R - 1; x <= CX + R; x++) { if (!inDome(x, y)) continue; const u = (x + 0.5 - CX) / R, v = (RIM - (y + 0.5)) / H, e = Math.hypot(u, v);
    let t = 3 - v * 0.8 - u * 0.7; if (e > 0.93) t = 0.8; T(im, x, y, PL, t); }
  // the oculus at the crown: a dark round opening into the lantern above, its ring lit on the west
  for (let y = RIM - H - 6; y < RIM - H + 2; y++) for (let x = CX - OC; x < CX + OC; x++) { const d = Math.hypot((x + 0.5 - CX) / OC, (y + 0.5 - (RIM - H - 2)) / 4); if (d > 1) continue; T(im, x, y, d > 0.8 ? PL : DP, d > 0.8 ? (x < CX ? 3 : 1.4) : 0.2); }
  // the bar across the oculus, the chain, the orb
  for (let x = CX - OC - 2; x < CX + OC + 2; x++) { T(im, x, RIM - H - 3, IR, 3.4); T(im, x, RIM - H - 2, IR, 1.6); }
  chainDown(im, CX - 1, RIM - H - 1, 8, { R: IR, b: 2.6 });
  // the orb is hung as a LAMP, not a thing to take: its glass held in an iron cage (the cap, two straps down its sides following the ball's curve to a drop
  // finial under it); inside, dim violet, the light it gathers lying low on its west (a crescent, never a bright core); the moon's glint on its upper right
  const oy = RIM - H + 12;
  disc(im, CX, oy + 1, 5, (l, d) => (d > 0.84 ? idx(GV, l > 0.2 ? 1.6 : 0.6) : l < -0.4 && d > 0.5 ? idx(GV, 2) : idx(GV, 1)));
  glyph(im, CX - 3, oy - 5, '.abbc.|dbbbbe', { a: idx(IR, 2.4), b: idx(IR, 3.2), c: idx(IR, 4), d: idx(IR, 1.4), e: idx(IR, 3) });
  for (let y = oy - 3; y <= oy + 5; y++) { const dy = y + 0.5 - (oy + 1), hw = Math.sqrt(Math.max(0, 25 - dy * dy)) * 0.55; T(im, Math.round(CX - hw) - 1, y, IR, 1.4); T(im, Math.round(CX + hw), y, IR, 3); }
  glyph(im, CX - 1, oy + 6, 'ab|cd', { a: idx(IR, 2.4), b: idx(IR, 3.4), c: idx(IR, 1.4), d: idx(IR, 2.6) });
  glyph(im, CX + 1, oy - 2, 'ab|b.', { a: idx(IC, 4), b: idx(IC, 3) });
  // the rim moulding round the opening, and the flat soffit between domes
  for (let x = 0; x < S; x++) { const inside = Math.abs(x + 0.5 - CX) < R - 1;
    for (let y = RIM; y < S; y++) { const j = y - RIM; T(im, x, y, PL, inside ? (j === S - RIM - 1 ? 1.2 : 2.4 - j * 0.1) : j === 0 ? 4 : j === 1 ? 3.4 : j === S - RIM - 1 ? 1.2 : 2.8); } }
  for (const s of [-1, 1]) { const x = CX + s * R; for (let y = RIM - 3; y < S; y++) { T(im, x - (s < 0 ? 1 : 0), y, PL, s < 0 ? 3.6 : 1.2); } }
  return im;
}

// 24. a pierced-star soffit (64): a stone slab cut through in the old star-and-cross pattern (eight-point stars and the crosses
// between them, the stone left in narrow straps), dark behind; each piercing shows the slab's thickness on its lit side; one
// cross was stopped up long ago with a darker plug, two stars are sooted round from the lamps; the soffit beam with its bead
// runs across the last rows (and its upper half on the first)
function ceilStar() {
  const S = 64, im = mkI(S, PL, 3), D = 32, BM = 3;
  const star = (u, v) => Math.max(Math.abs(u), Math.abs(v)) < 7.2 || Math.abs(u) + Math.abs(v) < 10.2;
  const cross = (u, v) => (Math.abs(u) < 2.6 && Math.abs(v) < 7.4) || (Math.abs(v) < 2.6 && Math.abs(u) < 7.4);
  const hole = (x, y) => { const yy = wrap(y + BM, S); if (yy < 2 * BM) return 0; const u = wrap(x, D) - 15.5, v = wrap(y, D) - 15.5, u2 = wrap(x + 16, D) - 15.5, v2 = wrap(y + 16, D) - 15.5;
    if (star(u, v)) return 1; if (cross(u2, v2)) return 2; return 0; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const yy = wrap(y + BM, S);
    if (yy < 2 * BM) { T(im, x, y, PL, [2.2, 3.4, 4.6, 4.6, 3.4, 2.6][yy]); continue; }
    const hk = hole(x, y); if (hk) { let c = idx(DP, 0); if (!hole(x, y - 1) || !hole(x + 1, y)) c = idx(PL, 1.4); if (!hole(x, y - 2) && hole(x, y - 1)) c = idx(DP, 0.6);
      if (hk === 2 && wrap(x - 16, 64) < 16 && wrap(y - 16, 64) < 32 && wrap(y - 16, 64) >= 16) c = idx(DP, 1.6);   // the plugged cross
      P(im, x, y, c); continue; }
    let t = 3; if (hole(x, y + 1) || hole(x - 1, y)) t = 4; else if (hole(x, y - 1) || hole(x + 1, y)) t = 2.2; T(im, x, y, PL, t); }
  // soot rising off two stars: the straps round them dulled, heaviest just above
  for (const [cx, cy] of [[16, 48], [48, 16]]) for (let y = cy - 14; y < cy + 4; y++) for (let x = cx - 9; x < cx + 9; x++) { const g = G(im, x, y); if (g === idx(DP, 0)) continue; if (Math.abs(x + 0.5 - cx) + Math.max(0, y - cy) * 2 < 9 + (cy - y) * 0.2 && h3(x >> 1, y >> 1, 241) < 0.7) lift(im, x, y, -1); }
  // the slab's joints, one every 32, cut through the straps
  for (let y = 0; y < S; y++) { const yy = wrap(y + BM, S); if (yy < 2 * BM) continue; for (const x of [8, 40]) if (!hole(x, y)) T(im, x, y, PL, 1.2); }
  return im;
}

// 25. interlace-carved beam ends (64): oak joists run back into the ceiling, their ends cut square and carved each in a sunk panel with
// a two-strand plait (the over-and-under kept, the grooves dark, the lips lit, a brass ward-nail in a top corner); the boarding's
// edge runs over them; between them you look up into the joist bays, the boards' undersides in shade; the floor above is dark stone
function ceilBeamEnds() {
  const S = 64, im = mkI(S, DP, 1), BT = 34, BW = 18, BY = BT + 4;
  for (let y = 0, j = 0; y < BT - 4; y += 10, j++) for (let x = Math.floor(h3(j, 1, 251) * S), n = 0, done = 0; done < S; n++) { let w = 22 + Math.floor(h3(n, j, 252) * 22); if (done + w > S - 10) w = S - done;
    const b = 1 + h3(n, j, 253) * 0.6; for (let jj = 0; jj < Math.min(10, BT - 4 - y); jj++) for (let i = 0; i < w; i++) T(im, x + i, y + jj, DP, i === 0 || jj === 0 ? 0.3 : jj === 1 ? b + 0.6 : b); x += w; done += w; }
  // the floor above's flags in section, then the boarding's edge
  for (let x = 0; x < S; x++) { T(im, x, BT - 4, PL, 3.2); T(im, x, BT - 3, PL, 2.4); T(im, x, BT - 2, PL, 2.4); T(im, x, BT - 1, PL, 1.4);
    T(im, x, BT, BK, 3.4); T(im, x, BT + 1, BK, 2.6); T(im, x, BT + 2, BK, 2.6); T(im, x, BT + 3, BK, 1.6); }
  for (const x of [5, 47]) for (let y = BT; y < BT + 4; y++) T(im, x, y, BK, 0.8);
  for (const x of [27, 59]) for (let y = BT - 4; y < BT; y++) T(im, x, y, PL, 1);
  // the joist bays: the boards' undersides going back, in shade
  for (let y = BY; y < S; y++) for (let x = 0; x < S; x++) { const d = y - BY; T(im, x, y, BK, d % 6 === 5 ? 0.6 : 1.4 - d * 0.02); }
  // the beam ends, one every 32, each with a sunk panel carved with a two-strand plait; the second plait crosses the other way about
  for (const [bx, flip] of [[7, 0], [39, 1]]) {
    for (let y = BY; y < S; y++) for (let i = 0; i < BW; i++) { let t = 2.8; if (i === 0) t = 1.8; else if (i === BW - 1) t = 4; else if (i === BW - 2) t = 3.4; else if (y === BY) t = 2.2; if (y === S - 1) t = 1.6; T(im, bx + i, y, BK, t); }
    for (let y = BY; y < S; y++) T(im, bx - 1, y, BK, 0.5);
    const px0 = bx + 3, px1 = bx + BW - 3, py0 = BY + 3, py1 = S - 3, cx = (px0 + px1) / 2, A = 2.6, PER = 10;
    for (let y = py0 - 1; y <= py1; y++) for (let x = px0 - 1; x <= px1; x++) { if (y === py0 - 1 || x === px0 - 1) { T(im, x, y, BK, 1.2); continue; } if (y === py1 || x === px1) { T(im, x, y, BK, 3.6); continue; } T(im, x, y, BK, 1); }
    for (let y = py0; y < py1; y++) { const ph = (2 * Math.PI * (y - py0 + 0.5)) / PER, x1 = cx + A * Math.sin(ph), x2 = cx - A * Math.sin(ph), cross = Math.round((y - py0 + 0.5) / (PER / 2)), oneTop = (cross + flip) % 2 === 0;
      for (let x = px0; x < px1; x++) { const d1 = x + 0.5 - x1, d2 = x + 0.5 - x2, on1 = Math.abs(d1) < 1.45, on2 = Math.abs(d2) < 1.45; if (!on1 && !on2) continue;
        const top = on1 && on2 ? (oneTop ? 1 : 2) : on1 ? 1 : 2, d = top === 1 ? d1 : d2, other = top === 1 ? d2 : d1;
        let t = d < -0.5 ? 2.2 : d > 0.5 ? 4 : 3.2; if (!(on1 && on2) && Math.abs(other) < 2.4 && ((top === 1) !== oneTop)) t = 0.6;   // the under strand dips into its groove beside the over one
        T(im, x, y, BK, t); } }
    stud(im, bx + BW - 5, BY + 1, 2, 1); }
  return im;
}

export const ITEMS = [
  { k: 'mr_ceil_ribs', title: 'The loggia\'s ribbed vault, glyph bosses at the apexes', kind: 'ceiling', paint: ceilRibs },
  { k: 'mr_ceil_cone', title: 'A tower roof\'s oak ring-beam, the rafter heels seated in it', kind: 'ceiling', paint: ceilCone },
  { k: 'mr_ceil_orb_vault', title: 'Lantern vault with a hung ward-orb', kind: 'ceiling', paint: ceilOrbVault },
  { k: 'mr_ceil_star', title: 'Pierced-star stone soffit, dark behind', kind: 'ceiling', paint: ceilStar },
  { k: 'mr_ceil_beam_ends', title: 'Interlace-carved oak beam ends under the boarding', kind: 'ceiling', paint: ceilBeamEnds },
];
