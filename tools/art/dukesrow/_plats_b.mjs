// Dukes' Row ledges, part B: seven more held up (landing, eave, string course, orangery cornice, fountain basin, pleached box,
// sundial terrace). Roster in _plats_a.mjs.
import { mk, rc, gl, idx, P, h3, legRole, edge, band, corbel, console_, ironBracket, clippedBox, shellP, bolt,
  LS, CR, LM, AU, IR, ST, LF, GR, BK, WD, HL, OL } from './_plats_kit.mjs';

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
  band(img, 0, W, 3, [[LS, 4], [AU, 2], [HL, 1], [LS, 4], [LS, 3.4], [LS, 3.4], [LS, 3.4], [LS, 3.4], [LS, 3], [LS, 4.6], [LS, 2.6], [LS, 2]], (x, j) => (j === 1 && x % 16 === 11 ? 0.8 : 0));
  T((x0, role) => { if (!legRole(role)) return; const w = role === 's' ? 14 : 8, bx = x0 + 8 - w / 2;
    for (let y = 15; y < 24; y++) for (let i = 0; i < w; i++) P(img, bx + i, y, LS, y === 15 ? 4.6 : y === 23 ? 2.2 : i === w - 1 ? 4.4 : i === 0 ? 2.8 : 3.4);
    for (let y = 17; y < 22; y++) P(img, bx + Math.floor(w / 2), y, LS, 2.4); });
}));

// 10. the orangery's cornice: the corona (its bevel the walk), the drip's shadow, an ovolo bed mould, a frieze of triglyphs (two
// channels and two half channels each) over plain metopes, the taenia, a two-fascia architrave; no guttae under the taenia
ITEMS.push(mk('drp_orangery_cornice', 'Orangery cornice: corona, bed mould, triglyph frieze, architrave', 34, OL, (img, n, W, T) => {
  edge(img, W, LS, 6, 5, LS, 2.4);
  band(img, 0, W, 3, [[LS, 4], [LS, 3.6], [LS, 3.4], [LS, 1.6], [LS, 4.6], [LS, 4], [LS, 2.6], [LS, 1.6]]);
  band(img, 0, W, 11, Array.from({ length: 13 }, (_, j) => [LS, j === 0 ? 2 : 2.8]));
  band(img, 0, W, 24, [[LS, 4.6], [LS, 2.6], [LS, 3.4], [LS, 3.4], [LS, 3], [LS, 4.4], [LS, 3.4], [LS, 3], [LS, 2.4], [LS, 1.4]]);
  T((x0) => { const tx = x0 + 4; for (let y = 11; y < 24; y++) for (let i = 0; i < 8; i++) { const col = [3, 4.6, 3.6, 2, 4.6, 3.6, 2, 3.4][i]; P(img, tx + i, y, LS, y === 11 ? 4.8 : y === 23 ? 2.6 : col); }
    for (const gx of [tx + 3, tx + 6]) { P(img, gx, 12, LS, 3.6); } });
}));

// 11. a wall-fountain basin: its rim (the bevel the walk), a face of gadroons (convex lobes, lit east, rounded at their feet), the
// foot band, a dull gilt shell on the face over the middle, scroll consoles under it
ITEMS.push(mk('drp_fountain_basin', 'Grey stone wall-fountain basin, gadrooned, gilt shell, scroll consoles', 32, OL, (img, n, W, T) => {
  edge(img, W, ST, 6, 5, ST, 2.4);
  band(img, 0, W, 3, [[ST, 4.6], [ST, 4], [ST, 2.6]]);
  for (let y = 6; y < 18; y++) for (let x = 0; x < W; x++) { const u = x % 4, foot = y >= 15 && (u === 0 || (y === 17 && u === 3)); P(img, x, y, ST, foot ? 2.2 : [3, 3.6, 4.2, 4.8][u] + (y === 6 ? 0.4 : 0) - (y >= 16 ? 0.4 : 0)); }
  band(img, 0, W, 18, [[ST, 4.4], [ST, 3.6], [ST, 2.4]]);
  T((x0, role) => { if (role === 'c' || role === 's') { for (let y = 5; y < 15; y++) for (let i = 1; i < 15; i++) if (Math.hypot(i - 7.5, y - 13) < 8.5) P(img, x0 + i, y, ST, 2.4); shellP(img, x0 + 8, 13, 6, AU, 7); }
    if (legRole(role)) supports(img, x0, role, 21, 11, ST, 3.8, { wt: 8, wb: 4 }); });
}));

// 12. a pleached lime box: the clipped block of lime (its flat top the walk), the limbs it is trained from along its foot, the iron
// frame bar they are tied to, iron wall brackets under the frame
ITEMS.push(mk('drp_pleached_box', 'Clipped lime box on its iron training frame, wall brackets', 32, OL, (img, n, W, T) => {
  clippedBox(img, 0, 3, W, 13, 61, { c: { hi: GR[5], lit: GR[4], mid: GR[3], lo: GR[2], dk: LF[2] } });
  for (let x = 0; x < W; x++) { P(img, x, 0, GR, 4); P(img, x, 1, GR, 3); P(img, x, 2, LF, 2); }
  for (let x = 0; x < W; x++) { const y = 13 + Math.round(Math.sin(x * 0.4) * 0.6); P(img, x, y, BK, 3.6); P(img, x, y + 1, BK, 2); }
  band(img, 0, W, 16, [[IR, 3], [IR, 2], [IR, 1]]);
  T((x0, role) => { gl(img, x0 + 6, 13, 'ab|ab|ab', { a: idx(CR, 2), b: idx(CR, 1) });
    if (!legRole(role)) return; if (role === 's') { corbel(img, x0 + 8, 19, 14, 3, 4, 1, LS, 3.6); return; }
    if (role === 'w') ironBracket(img, x0 + 2, 19, 12, 11, 1); else if (role === 'e') ironBracket(img, x0 + 13, 19, 12, 11, -1); else ironBracket(img, x0 + 3, 19, 12, 11, 1); });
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
