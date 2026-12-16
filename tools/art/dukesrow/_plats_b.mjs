// Dukes' Row ledges, part B: seven more held up (landing, eave, string course, orangery cornice, fountain basin, pleached box,
// sundial terrace). Roster in _plats_a.mjs.
import { mk, rc, gl, idx, P, h3, legRole, edge, band, corbel, console_, ironBracket, clippedBox, shellP, bolt,
  LS, CR, LM, AU, IR, ST, LF, GR, BK, WD, HL, CL, OL } from './_plats_kit.mjs';

export const ITEMS = [];
function supports(img, x0, role, y0, h, R, b, o = {}) {
  if (role === 's') { const k = Math.min(3, Math.max(2, Math.floor(h / 4))); corbel(img, x0 + 8, y0, 14, k, Math.floor(h / k), 1, R, b); return; }
  if (role === 'w') console_(img, x0 + 2, y0, h, 1, R, b, o); else if (role === 'e') console_(img, x0 + 13, y0, h, -1, R, b, o);
  else { const oc = { ...o, wt: Math.min(o.wt ?? 9, 7), wb: Math.min(o.wb ?? 4, 4) }; console_(img, x0 + 8, y0, h, 1, R, b, oc); console_(img, x0 + 7, y0, h, -1, R, b, oc); }
}

// 7. a cantilevered stair landing in cream stone: a moulded nosing (its bevel the walk, a quirk under the roll), a fascia with a
// sunk panel to each tile, a coved soffit, stepped corbels carrying it off the wall
ITEMS.push(mk('drp_stair_landing', 'Cantilevered landing: moulded nosing, panelled fascia, coved soffit, corbels', 34, OL, (img, n, W, T) => {
  edge(img, W, CR, 3, 1.4, CR, 0);
  band(img, 0, W, 3, [[CR, 1.6], [CR, 0.2], [CR, 1], [CR, 0.4], [CR, 0.4], [CR, 0.4], [CR, 0.4], [CR, 0.4], [CR, 0.4], [CR, 0.2], [LS, 2], [LS, 2], [LS, 2.6], [CR, 0.2], [CR, 0.6], [LS, 2]]);
  T((x0, role) => { for (let y = 6; y < 11; y++) for (let i = 2; i < 14; i++) P(img, x0 + i, y, i === 2 || y === 6 ? LS : CR, i === 2 || y === 6 ? 2 : i === 13 || y === 10 ? 1.4 : 0.4);
    if (legRole(role)) corbel(img, x0 + 8, 19, role === 's' ? 14 : 12, 3, 5, 1, CR, 0.4); });
}));

// 8. a coach-house eave: a lead roll along the slates' edge (its bevel the walk), slate courses with their lit tails, the grey-painted
// fascia with a bead, a half-round iron gutter on its straps, carved oak eave brackets under it at the ends and middle
ITEMS.push(mk('drp_coach_eave', 'Coach-house eave: slates, grey fascia, iron gutter, oak brackets', 36, OL, (img, n, W, T) => {
  edge(img, W, ST, 5, 4, ST, 1);
  for (let y = 3; y < 10; y++) for (let x = 0; x < W; x++) { const c = y < 6 ? 0 : 1, u = (x + c * 4) % 8; P(img, x, y, ST, u === 7 ? 1 : y === 5 || y === 9 ? 3.4 : 2.4 + (u === 6 ? 0.4 : 0)); }
  band(img, 0, W, 10, [[ST, 5], [ST, 4.4], [ST, 4], [ST, 4], [ST, 4.6], [ST, 3.4], [ST, 2.4]]);
  T((x0, role) => {
    if (legRole(role)) { if (role === 's') corbel(img, x0 + 8, 21, 14, 3, 5, 1, WD, 2.6); else supports(img, x0, role, 17, 19, WD, 2.6, { wt: 8, wb: 3 }); }
    // the gutter on its strap: a half-round lit along its lip
    for (let x = x0; x < x0 + 16; x++) [[IR, 3.4], [IR, 2.6], [IR, 2.2], [IR, 1.8], [IR, 1]].forEach(([R, t], j) => P(img, x, 17 + j, R, t + (x === x0 + 9 ? -0.8 : 0)));
    for (let y = 15; y < 22; y++) P(img, x0 + 4, y, IR, y < 17 ? 1.6 : 0.8);
  });
}));

// 9. a honey stucco string course: its lit bevel the walk, a dull gilt fillet two rows under that (never on the walk), a plain frieze,
// a moulded foot, plain console blocks under it at the ends and middle
ITEMS.push(mk('drp_string_course', 'Honey stucco string course, gilt fillet, console blocks', 24, OL, (img, n, W, T) => {
  edge(img, W, LS, 6, 5, LS, 2.6);
  band(img, 0, W, 3, [[LS, 4], [AU, 1.6], [HL, 1], [LS, 4], [LS, 3.4], [LS, 3.4], [LS, 3.4], [LS, 3.4], [LS, 3], [LS, 4.6], [LS, 2.6], [LS, 2]]);
  T((x0, role) => { if (!legRole(role)) return; const w = role === 's' ? 14 : 8, bx = x0 + 8 - w / 2;
    for (let y = 15; y < 24; y++) for (let i = 0; i < w; i++) P(img, bx + i, y, LS, y === 15 ? 4.6 : y === 23 ? 2.2 : i === w - 1 ? 4.4 : i === 0 ? 2.8 : 3.4);
    for (let y = 17; y < 22; y++) P(img, bx + Math.floor(w / 2), y, LS, 2.4); });
}));

// 10. the orangery's cornice: the corona (its bevel the walk), the drip's shadow, an ovolo bed mould, a frieze of triglyphs (two
// channels and two half channels each) over plain metopes, the taenia, a two-fascia architrave carried on stepped corbels at its ends and middle; no guttae under
// the taenia
ITEMS.push(mk('drp_orangery_cornice', 'Orangery cornice: corona, bed mould, triglyph frieze, architrave on corbels', 44, OL, (img, n, W, T) => {
  edge(img, W, LS, 6, 5, LS, 2.4);
  band(img, 0, W, 3, [[LS, 4], [LS, 3.6], [LS, 3.4], [LS, 1.6], [LS, 4.6], [LS, 4], [LS, 2.6], [LS, 1.6]]);
  band(img, 0, W, 11, Array.from({ length: 13 }, (_, j) => [LS, j === 0 ? 2 : 2.8]));
  band(img, 0, W, 24, [[LS, 4.6], [LS, 2.6], [LS, 3.4], [LS, 3.4], [LS, 3], [LS, 4.4], [LS, 3.4], [LS, 3], [LS, 2.4], [LS, 1.4]]);
  T((x0, role) => { const tx = x0 + 4; for (let y = 11; y < 24; y++) for (let i = 0; i < 8; i++) { const col = [3, 4.6, 3.6, 2, 4.6, 3.6, 2, 3.4][i]; P(img, tx + i, y, LS, y === 11 ? 4.8 : y === 23 ? 2.6 : col); }
    for (const gx of [tx + 3, tx + 6]) { P(img, gx, 12, LS, 3.6); }
    if (legRole(role)) corbel(img, x0 + 8, 34, role === 's' ? 14 : 12, 2, 5, 1, LS, 3.4); });
}));

// 11. a wall-fountain basin: its rim (the bevel the walk), a face of gadroons (convex lobes, lit east, rounded at their feet), the
// foot band, a lead mask with a dull gilt rim on the face over the middle and a level thread of water from its mouth, scroll
// consoles under it
ITEMS.push(mk('drp_fountain_basin', 'Grey stone wall-fountain basin, gadrooned, a lead mask, scroll consoles', 32, OL, (img, n, W, T) => {
  edge(img, W, ST, 6, 5, ST, 2.4);
  band(img, 0, W, 3, [[ST, 4.6], [ST, 4], [ST, 2.6]]);
  for (let y = 6; y < 18; y++) for (let x = 0; x < W; x++) { const u = x % 4, foot = y >= 15 && (u === 0 || (y === 17 && u === 3)); P(img, x, y, ST, foot ? 2.2 : [3, 3.6, 4.2, 4.8][u] + (y === 6 ? 0.4 : 0) - (y >= 16 ? 0.4 : 0)); }
  band(img, 0, W, 18, [[ST, 4.4], [ST, 3.6], [ST, 2.4]]);
  T((x0, role) => { if (role === 'c' || role === 's') { const cx = x0 + 7.5, cy = 11;
      // a lead mask on the face: a round face, brows, cheeks lit upper right, an open mouth, a 1 px dull gilt rim
      for (let y = 5; y < 18; y++) for (let x = x0 + 1; x < x0 + 15; x++) { const d = Math.hypot((x + 0.5 - cx - 0.5) / 1.05, y + 0.5 - cy); if (d > 6.2) continue;
        if (d > 5.3) { P(img, x, y, AU, x > cx && y < cy ? 2 : 1); continue; } const l = (x - cx) * 0.6 - (y - cy) * 0.8; P(img, x, y, ST, l > 2 ? 4.4 : l > -1 ? 3.6 : 2.6); }
      gl(img, x0 + 5, 9, 'ab..ab', { a: idx(ST, 1.6), b: idx(ST, 2.2) }); gl(img, x0 + 6, 13, 'abba|.cc.', { a: idx(ST, 2), b: idx(ST, 0.6), c: idx(ST, 2) });
      // the thread of water from the mouth, level, falling into the basin behind the rim
      for (let x = x0 + 10; x < x0 + 15; x++) P(img, x, 14, CL, x === x0 + 14 ? 2 : 3); }
    if (legRole(role)) supports(img, x0, role, 21, 11, ST, 3.8, { wt: 8, wb: 4 }); });
}));

// 12. a pleached lime box: the clipped block of lime (a lit crest the walk, the face flat-clipped in shear passes with a dark line at
// each, a step darker than the yew), its clear stems running down as stilts to the iron rail they are trained on, the rail carried on
// iron wall brackets
ITEMS.push(mk('drp_pleached_box', 'Clipped lime box on stilts, its iron rail on wall brackets', 34, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, GR, 4.6); P(img, x, 1, GR, 4); P(img, x, 2, LF, 1); }
  for (let y = 3; y < 15; y++) for (let x = 0; x < W; x++) { const pass = (y - 3) % 4, k = Math.floor((y - 3) / 4), nick = h3(x >> 2, k, 61) < 0.2;
    P(img, x, y, pass === 3 ? LF : GR, pass === 3 ? (nick ? 2.6 : 1.6) : pass === 0 ? 3 : 2.4 + (x === W - 1 ? 0.4 : 0)); }
  for (let x = 0; x < W; x++) P(img, x, 15, LF, 1);
  band(img, 0, W, 23, [[IR, 3], [IR, 2], [IR, 0.8]]);
  T((x0, role) => {
    for (const sx of [x0 + 3, x0 + 11]) for (let y = 16; y < 23; y++) { P(img, sx, y, BK, 2); P(img, sx + 1, y, BK, 3.4); }
    gl(img, x0 + 2, 21, 'abab', { a: idx(CR, 2), b: idx(CR, 1) }); gl(img, x0 + 10, 21, 'abab', { a: idx(CR, 2), b: idx(CR, 1) });
    if (!legRole(role)) return; if (role === 's') { corbel(img, x0 + 8, 26, 14, 2, 4, 1, LS, 3.4); return; }
    if (role === 'w') ironBracket(img, x0 + 2, 26, 7, 10, 1); else if (role === 'e') ironBracket(img, x0 + 13, 26, 7, 10, -1); else ironBracket(img, x0 + 3, 26, 7, 10, 1); });
}));

// 13. a terrace coping over ashlar with a vertical sundial on its face: the coping (its bevel the walk), courses of honey ashlar, and
// over the middle a dial plate with its hour lines fanned from the root of an iron gnomon and a ticked chapter band (no numerals);
// stepped corbels under it
ITEMS.push(mk('drp_sundial_terrace', 'Terrace coping with a vertical sundial, corbelled', 40, OL, (img, n, W, T) => {
  edge(img, W, LS, 6, 5, LS, 2.4);
  band(img, 0, W, 3, [[LS, 4], [LS, 3.6], [LS, 2.2]]);
  for (let y = 6; y < 28; y++) for (let x = 0; x < W; x++) { const c = Math.floor((y - 6) / 11), j = (y - 6) % 11, u = (x + c * 8) % 16; P(img, x, y, LS, j === 10 || u === 15 ? 2 : j === 0 ? 4 : u === 14 ? 3.6 : 3.2); }
  T((x0, role) => {
    if (role === 'c' || role === 's') { const cx = x0 + 8, cy = 9;
      for (let y = 7; y < 26; y++) for (let i = 1; i < 15; i++) P(img, x0 + i, y, LS, i === 1 || y === 7 ? 2.4 : i === 14 || y === 25 ? 5 : 4);
      for (let y = 8; y < 25; y++) for (let x = x0 + 2; x < x0 + 14; x++) { const d = Math.hypot(x - cx, y - cy); if (d > 11 && d < 13.5 && y > cy) P(img, x, y, LS, 3.4); }
      for (const a of [-60, -40, -20, 0, 20, 40, 60]) { const r = (a * Math.PI) / 180; for (let s = 2; s < 15; s++) { const x = Math.round(cx + Math.sin(r) * s), y = Math.round(cy + Math.cos(r) * s); if (y < 25 && x > x0 + 1 && x < x0 + 14) P(img, x, y, LS, s > 11 ? 2.4 : 3.2); } }
      for (let y = cy; y < cy + 9; y++) { P(img, cx, y, IR, 3); P(img, cx - 1, y, IR, 1.4); } P(img, cx, cy - 1, IR, 2); }
    if (legRole(role)) corbel(img, x0 + 8, 28, role === 's' ? 14 : 12, 3, 4, 1, LS, 3.4); });
}));
