// Mages' Rise ledges, part B: mrp_interlace_cap .. mrp_hover_stone_b (roster: _plats_a.mjs).
import { mk, fillR, rc, gl, idx, P, h3, legRole, top, bolt, nail, rune, spell, block, corbel,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, MB, WD, BK, OL, E } from './_plats_kit.mjs';
const CL = E.cloud;

export const ITEMS = [];
const G0 = (img, x, y) => (x >= 0 && y >= 0 && x < img.w && y < img.h ? img.d[y * img.w + x] >>> 24 : 1);

// 7. the capping of an interlace screen: a ward-stone coping (the walking line) over a pierced screen of pale stone straps, two
// diagonals and a ring to the tile, each strap passing over and under in turn, open air in every void; a sill rail under the screen,
// carried on three-course corbels seated under it at the ends and the middle (and under a lone tile), flat below
ITEMS.push(mk('mrp_interlace_cap', 'Interlace screen capping: pierced straps, sill on corbels', 37, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4.4, 3.8, 3.2]);
  fillR(img, 0, W, y, [3, 1.8], PL);
  const Y0 = y + 2, H = 16;
  for (let yy = 0; yy < H; yy++) for (let x = 0; x < W; x++) { const lx = (x % 16) + 0.5, ly = yy + 0.5;
    const dA = (lx - ly) / Math.SQRT2, dB = (lx + ly - 16) / Math.SQRT2, dR = Math.hypot(lx - 8, ly - 8) - 5;
    const on = [['A', dA], ['B', dB], ['R', dR]].filter(([, d]) => Math.abs(d) < 1.5);
    const near = [['A', dA], ['B', dB], ['R', dR]].filter(([, d]) => Math.abs(d) < 2.5);
    if (!on.length) continue;
    // which strap is on top where two meet: A over B, R over A, B over R
    const beats = { A: 'B', R: 'A', B: 'R' }, names = near.map((q) => q[0]);
    let topS = on[0]; for (const q of on) if (on.some((o) => beats[q[0]] === o[0])) topS = q;
    const under = names.some((nm) => beats[nm] === topS[0] && nm !== topS[0]) ? false : names.some((nm) => beats[nm] !== undefined && beats[nm] === topS[0]);
    if (under && on.length === 1) { P(img, x, Y0 + yy, DP, 0.6); continue; }
    const d = topS[1]; P(img, x, Y0 + yy, MB, d < -0.5 ? (topS[0] === 'B' ? 3.8 : 1.8) : d > 0.5 ? (topS[0] === 'B' ? 1.8 : 3.8) : 2.8); }
  fillR(img, 0, W, Y0 + H, [3.6, 3, 1.6], PL);
  T((x0, role) => { if (!legRole(role)) return; corbel(img, x0 + 8, Y0 + H + 3, role === 's' ? [14, 11, 8] : [12, 9, 6], 3, PL, 2.9); });
}));

// 8. a stair-tower landing: a thick slab and its deep string under it; under each end a quadrant arch sprung from a stepped corbel
// built out of the wall and rising to meet the string (opaque voussoirs, radial joints, the spandrel above it built solid); a lone one on a corbel
ITEMS.push(mk('mrp_stair_landing', 'Stair-tower landing on quadrant arches sprung from stepped corbels', 38, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4.4, 3.8, 3.4, 3.2, 3, 2.6]);
  fillR(img, 0, W, y, [3.6, 3, 2.9, 2.8, 2.7, 2.6, 2.2, 1.4], PL);
  const SB = y + 8, RE = 16, RI = 11, SPR = SB + RI - 2;                                             // the intrados meets the string at the tile's inner edge
  T((x0, role, t) => {
    if (role === 'w' || role === 'e') { const wallX = role === 'w' ? x0 : x0 + 15, cx = role === 'w' ? x0 + 16 : x0 - 1, dir = role === 'w' ? 1 : -1;
      for (let yy = SB; yy <= SPR + 2; yy++) for (let i = 0; i < 16; i++) { const x = x0 + i, dx = x + 0.5 - (cx + 0.5 * (role === 'w' ? 0 : 1)), dy = yy + 0.5 - SPR, r = Math.hypot(dx, dy);
        if (yy > SPR) continue;
        if (r < RI) continue;
        if (r < RE) { const th = Math.atan2(-dy, -dx * dir), k = Math.floor((th / (Math.PI / 2)) * 4), fr = (th / (Math.PI / 2)) * 4 - k; let tt = 3 + (k % 2 ? 0.3 : 0); if (r > RE - 1.2) tt = 1.6; else if (r < RI + 1) tt = 2.2; else if (r > RE - 2.2) tt += 0.7; if (fr < 0.12 && k > 0) tt = 1; P(img, x, yy, PL, tt); }
        else { let tt = 2.4 + ((Math.floor(yy / 4) + Math.floor((x + (Math.floor(yy / 4) % 2) * 3) / 6)) % 3 === 0 ? -0.3 : 0); if (yy % 4 === 3) tt = 1.4; P(img, x, yy, PL, tt); } }
      // the springing lands on a stepped corbel built out of the wall: three courses, each stepping back toward the wall, flat below
      [7, 5, 3].forEach((w, k) => { for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) { const x = role === 'w' ? x0 + i : x0 + 15 - i, outer = i === w - 1, wall = i === 0;
        let tt = 2.9 - k * 0.2 + (j === 0 ? 0.9 : 0) - (j === 2 ? 0.9 : 0); if (outer) tt += role === 'w' ? 0.7 : -0.9; else if (wall) tt += role === 'w' ? -0.6 : 0.6; P(img, x, SPR + 1 + k * 3 + j, PL, tt); } }); }
    else if (role === 's') corbel(img, x0 + 8, SB, [14, 14, 13], 3, PL, 2.9);
  });
}));

// 9. a college window bay's roof: a lead flat (the walking line, cool) with a lead roll at every tile turned down over the edge,
// a cornice (corona and dentils), a frieze cut with a run of glyphs, an architrave, and the bay's corbelling under its ends
ITEMS.push(mk('mrp_bay_roof', 'Window bay roof: lead flat and rolls, cornice, glyph frieze, corbelled', 30, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, ST, 5.6); P(img, x, 1, ST, 4.6); P(img, x, 2, DP, 0.7); P(img, x, 3, ST, 3); P(img, x, 4, DP, 0.6); }
  T((x0, role, t) => { gl(img, x0 + 7, 3, 'cd|ef', { c: idx(ST, 3.6), d: idx(ST, 4.4), e: idx(ST, 2), f: idx(ST, 2.8) }); });
  fillR(img, 0, W, 5, [4, 3.6, 3.4, 2.2], PL);
  for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) { const u = x % 4; P(img, x, 9 + j, PL, u < 2 ? (j === 0 ? 3.6 : u === 1 ? 3.4 : 2.6) : 1); }
  fillR(img, 0, W, 12, [2.4, 2.8, 2.8, 2.8, 2.8, 2.8, 2.6], PL);
  T((x0, role, t) => { rune(img, x0 + 2, 13, t * 2, PL, 2.8, { glow: 1.6, dead: t % 3 === 2 }); rune(img, x0 + 10, 13, t * 2 + 1, PL, 2.8, { glow: 1.6 }); });
  fillR(img, 0, W, 19, [3.6, 3, 1.6], PL);
  T((x0, role) => { if (!legRole(role)) return; corbel(img, x0 + 8, 22, role === 'c' ? [8, 6] : role === 's' ? [14, 13, 12] : [12, 10, 8], 2, PL, 2.9); });
}));

// 10. a corbelled buttress offset: a weathering hung with lozenge slates under a slate cap (the walking line), its lip, then three
// courses of long-and-short ward-stone; at each end the courses step in, one over another, to a blunt corbel stone at the wall;
// along the middle the masonry ends on a roll moulding; a lone tile steps in from both sides to a flat bottom
ITEMS.push(mk('mrp_buttress_offset', 'Buttress offset: slate-hung cap, long-and-short courses, stepped ends', 34, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, IR, 4.6); P(img, x, 1, IR, 3.6); }
  for (let j = 0; j < 6; j++) for (let x = 0; x < W; x++) { const row = Math.floor(j / 3), cx = (x + row * 4) % 8, jj = j % 3, m = Math.abs(cx - 3.5) / 4 + jj / 3;
    let tt = 2.4 + (row ? -0.3 : 0); if (m > 0.95) tt = 0.8; else if (jj === 0 && cx > 3) tt += 1; else if (cx < 2) tt -= 0.6; P(img, x, 2 + j, IR, tt); }
  for (let x = 0; x < W; x++) { P(img, x, 2, DP, 0.7); P(img, x, 8, DP, 0.5); }
  const crs = [[9, 5, 0], [14, 5, 1], [19, 5, 0]];
  for (const [y0, h, k] of crs) for (let x = 0; x < W; x++) { const per = 16, ox = (x + k * 7) % per, long = ox < 11, u = long ? ox : ox - 11, w = long ? 11 : 5;
    for (let j = 0; j < h; j++) { let tt = long ? 2.8 : 2.4; if (j === 0) tt += 0.8; if (j === h - 1) tt -= 0.8; if (u === 0) tt = 1; else if (u === w - 1) tt += 0.6; P(img, x, y0 + j, PL, tt); } }
  for (let x = 0; x < W; x++) { P(img, x, 24, PL, 3.8); P(img, x, 25, PL, 2.8); P(img, x, 26, PL, 1.4); }
  T((x0, role) => { if (role === 's') { for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) for (let i = k; i < 16 - k; i++) P(img, x0 + i, 27 + k * 2 + j, PL, (j === 0 ? 3.4 : 2) + (i === 15 - k ? 0.6 : 0)); return; }
    if (role === 'w') for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) for (let i = 0; i < 10 - k * 2; i++) P(img, x0 + i, 27 + k * 2 + j, PL, (j === 0 ? 3.4 : 2) + (i === 9 - k * 2 ? 0.6 : 0));
    if (role === 'e') for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) for (let i = 0; i < 10 - k * 2; i++) P(img, x0 + 15 - i, 27 + k * 2 + j, PL, (j === 0 ? 3.4 : 2) + (i === 0 ? 0.6 : 0)); });
}));

// 11. an oak reading balcony: its boarded floor catching the cold light (the walking line), the fascia board with a brass rail
// run along it on small standoffs (below the walking line), a bearer, and wrought scroll brackets bolted to the wall under the ends
// and the middle: a top bar, an upright with two bolts, and an open S-scroll between them curled at both ends (a lone tile on a
// deep flat bearer bolted to the wall)
ITEMS.push(mk('mrp_reading_balcony', 'Oak reading balcony: brass rail on the fascia, wrought scroll brackets', 30, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, CL, 4.4); P(img, x, 1, WD, 3.4); P(img, x, 2, DP, 0.7); for (let j = 3; j < 8; j++) P(img, x, j, WD, j === 3 ? 2.6 : j === 7 ? 1.2 : 2.2 - (x % 16 === 15 && x < W - 1 ? 1 : 0)); P(img, x, 8, DP, 0.6); }
  T((x0, role, t) => { for (let i = 0; i < 6; i++) P(img, x0 + 2 + ((t * 5) % 7) + i, 3 + (t % 2), WD, 1.6); });
  for (let x = 0; x < W; x++) { P(img, x, 4, BZ, 3.4); P(img, x, 5, BZ, 1.8); }
  T((x0) => { for (const sx of [x0 + 3, x0 + 11]) gl(img, sx, 3, 'a|b|c', { a: idx(BZ, 1.2), b: idx(BZ, 1), c: idx(BZ, 0.8) }); });   // the standoffs, dull bronze
  fillR(img, 0, W, 9, [2.6, 2, 1.2], BK);
  // a wrought bracket, open: a top bar under the bearer, a short upright against the wall with two bolts, and between them one S of
  // flat iron, curled tight at the upright's foot and curled again under the far end of the bar
  const scroll = (x0, dir) => { const X = (i) => (dir > 0 ? x0 + i : x0 + 15 - i), pt = (i, yy, t) => P(img, X(i), yy, IR, t);
    for (let i = 0; i < 14; i++) { pt(i, 12, 3); pt(i, 13, 1.6); }
    for (let yy = 12; yy < 24; yy++) { pt(0, yy, dir > 0 ? 1.6 : 3.2); pt(1, yy, dir > 0 ? 3 : 2); }
    bolt(img, X(0) - (dir > 0 ? 0 : 1), 15, IR, 2.6); bolt(img, X(0) - (dir > 0 ? 0 : 1), 20, IR, 2.6);
    for (let s = 0; s <= 60; s++) { const v = s / 60, i = 2 + Math.round(v * 9), yy = Math.round(22 - v * 7 - Math.sin(v * Math.PI) * 3); pt(i, yy, 2.8); pt(i, yy + 1, 1.4); }
    gl(img, X(dir > 0 ? 2 : 6), 21, dir > 0 ? '.ab.|c..d|.e.d|..ff' : '.ba.|d..c|d.e.|ff..', { a: idx(IR, 3), b: idx(IR, 3.6), c: idx(IR, 1.6), d: idx(IR, 2.8), e: idx(IR, 2.2), f: idx(IR, 1.6) });
    gl(img, X(dir > 0 ? 10 : 13), 14, dir > 0 ? 'ab..|c.d.|.ee.' : '..ba|.d.c|.ee.', { a: idx(IR, 2.2), b: idx(IR, 3), c: idx(IR, 1.6), d: idx(IR, 2.8), e: idx(IR, 1.6) }); };
  T((x0, role) => { if (role === 'w') scroll(x0 + 1, 1); else if (role === 'e') scroll(x0 - 1, -1); else if (role === 'c') scroll(x0 + 1, 1);
    else if (role === 's') { for (let j = 0; j < 5; j++) for (let i = 1; i < 15; i++) P(img, x0 + i, 12 + j, BK, j === 0 ? 2.8 : j === 4 ? 1 : 2 + (i === 14 ? 0.6 : i === 1 ? -0.6 : 0)); for (const bx of [x0 + 2, x0 + 12]) bolt(img, bx, 13, IR, 2.6); } });
}));

// 12. a hovering ward-stone (thick): a dressed slab, its ends chamfered under, a rune alight on its face over each ring; under the ends
// and the middle the ward holds it: one continuous violet ring seen edge-on, its far arc touching the stone's underside, its near
// arc brighter below it (glassV 2 and 3 only), and the underside lifted one step where the ring lights it
ITEMS.push(mk('mrp_hover_stone_a', 'Hovering ward-stone on a violet ward-ring', 19, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4.4, 3.8, 3.6, 3.4, 3.2, 3, 2.8], { lip: 1.2, lipR: PL });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) { img.px(i, y - 1 - j, 0); img.px(W - 1 - i, y - 1 - j, 0); }
  T((x0, role, t) => { if (!legRole(role)) return; rune(img, x0 + 7, 4, t * 3 + 2, PL, 3.6, { glow: 3 });
    for (let i = 3; i < 13; i++) P(img, x0 + i, y - 1, PL, 2.4);
    const cx = x0 + 8, rx = 6.5, ry = 2.4, cy = y + 2;
    for (let s = 0; s < 160; s++) { const a = (s / 160) * Math.PI * 2, px = Math.round(cx - 0.5 + Math.cos(a) * rx), py = Math.round(cy + Math.sin(a) * ry), near = Math.sin(a) > 0.05;
      if (near || G0(img, px, py) === 0 || py >= y) P(img, px, py, GV, near ? (Math.cos(a) > 0.2 ? 3 : 2.6) : 2); } });
}));

// 13. a hovering ward-stone (thin, keeled): a thin slab, and under the ends and middle a deep square keel of dark stone, flat
// below, a rune cut in it alight; a violet ring girds the keel (its far arc hidden behind the stone, its near arc across the face)
ITEMS.push(mk('mrp_hover_stone_b', 'Hovering keeled ward-slab girt by a violet ring', 27, OL, (img, n, W, T) => {
  const y = top(img, W, PL, [4, 3.4], { lip: 1.2, lipR: PL });
  T((x0, role, t) => { if (!legRole(role)) return; const cx = x0 + 8;
    [[10, 3], [8, 4], [8, 4]].reduce((yy, [w, h], k) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let tt = 2.4 - k * 0.3 + (j === 0 ? 0.8 : 0); if (i === w - 1) tt += 0.7; else if (i === 0) tt -= 0.9; if (j === h - 1) tt -= 0.8; P(img, cx - w / 2 + i, yy + j, DP, tt + 1); } return yy + h; }, y);
    rune(img, cx - 2, y + 3, t * 2 + 1, DP, 3.2, { glow: 3 });
    const cy = y + 6, rx = 6.4, ry = 2.6;                                                             // within its own 16: the outline too
    for (let s = 0; s < 72; s++) { const a = (s / 72) * Math.PI * 2, px = Math.round(cx - 0.5 + Math.cos(a) * rx), py = Math.round(cy + Math.sin(a) * ry), near = Math.sin(a) > 0;
      if (!near && Math.abs(px + 0.5 - cx) < 5) continue; P(img, px, py, GV, near ? 3.2 : 1.6); if (near) P(img, px, py + 1, GV, 2); } });
}));
