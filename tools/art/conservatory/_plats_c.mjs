// Thorn Conservatory ledges, part C: five slung on two iron chains (eye plates at x 2 and W - 6; roster in _plats_a.mjs).
import { mk, rc, gl, idx, P, h3, per, band, walk, rivet, eyes,
  LF, GR, VG, BN, FB, IR, RU, WD, GM, DT, MI, RB, OL, flaky } from './_plats_kit.mjs';

export const ITEMS = [];
const ends = (role) => ({ w: role === 'w' || role === 's', e: role === 'e' || role === 's' });

// 14. a galvanised planter trough: its rolled rim (the walking line), riveted laps every 16, zinc bloom in pale clusters, rust in its
// lower half, a dent in each bay (lit on its lower west side), its ends raked in under the rim
ITEMS.push(mk('cvp_chain_planter_trough', 'Hung galvanised planter trough, riveted and raked', 16, OL, (img, n, W, T) => {
  walk(img, W, IR, 4, IR, 3);
  for (let x = 0; x < W; x++) for (let y = 3; y < 14; y++) { const k = per(x), j = y - 3;
    let R = IR, t = j === 0 ? 1.4 : j === 10 ? 1.2 : 2.6 - j * 0.07;
    if (k === 14) t += 0.8; else if (k === 15) { img.px(x, y, OL); continue; }
    if (h3(k >> 1, y >> 1, 141) < 0.16 && j > 0 && j < 7) { R = MI; t = 1; }
    if ((k === 12 && j >= 4) || (k === 11 && j >= 7)) { R = RU; t = j > 7 ? 0.4 : 1; }
    P(img, x, y, R, t); }
  for (let x = 0; x < W; x++) if (per(x) === 13) for (const y of [5, 10]) { P(img, x, y, IR, 4); P(img, x, y + 1, IR, 1.4); }
  T((x0, role, t) => { const e = ends(role); for (let j = 0; j < 4; j++) for (let i = 0; i <= j; i++) { if (e.w) img.px(x0 + i, 10 + j, 0); if (e.e) img.px(x0 + 15 - i, 10 + j, 0); }
    for (let j = 0; j < 4; j++) { if (e.w) P(img, x0 + j + 1, 10 + j, IR, 1.2); if (e.e) P(img, x0 + 14 - j, 10 + j, IR, 3); } });
  eyes(img, W);
}, { chain: true }));

// 15. a hanging slatted shelf for pots near the glass: a top plank (the walking line), its front board, the slat ends, a bearer, and
// a flat iron strap at each end running down from the eye plate, over the board and round under the bearer
ITEMS.push(mk('cvp_chain_slatted_cradle', 'Hung slatted pot shelf in iron straps', 17, OL, (img, n, W, T) => {
  walk(img, W, WD, 4, WD, 3);
  band(img, W, 3, [[WD, 2.6], [WD, 2.2], [WD, 2], [WD, 1.4]], { fn: (x, j) => (j === 1 && h3(per(x) >> 2, 1, 151) < 0.4 ? -0.6 : 0) });
  band(img, W, 7, [[WD, 2.4], [WD, 1.8], [WD, 1.2]], { ends: false, fn: (x) => (per(x) % 4 === 3 ? -9 : 0) });
  band(img, W, 10, [[WD, 2], [WD, 1.8], [WD, 1.6], [WD, 0.8]]);
  T((x0, role, t) => { for (let i = 0; i < 5; i++) { const x = x0 + 5 + ((t * 2) % 5) + i; P(img, x, 13, GR, i % 2 ? 1.6 : 1.2); }
    const e = ends(role), strap = (sx, d) => { for (let y = 3; y < 14; y++) { P(img, sx, y, IR, 1.4); P(img, sx + 1, y, IR, 2.4); P(img, sx + 2, y, IR, 3.2); }
      for (let i = 0; i < 6; i++) { P(img, sx + (d > 0 ? i : 2 - i), 14, IR, 2.4); P(img, sx + (d > 0 ? i : 2 - i), 15, IR, 1); } rivet(img, sx, 5, IR, 3); };
    if (e.w) strap(x0 + 3, 1); if (e.e) strap(x0 + 11, -1); });
  eyes(img, W);
}, { chain: true }));

// 16. a shade-blind box: its painted board (the walking line), the paint peeling to grey timber, and under it the canvas blind rolled
// up (a cylinder lit along its upper middle, the wraps of cloth showing, mould spotting it) between iron end plates
ITEMS.push(mk('cvp_chain_blind_roller', 'Hung shade-blind box, the canvas rolled under it', 20, OL, (img, n, W, T) => {
  walk(img, W, BN, 1.4, BN, 0.4);
  for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { const k = per(x), y = 3 + j, st = flaky(k, y, 161, 0.32, false);
    if (st) P(img, x, y, WD, st === 2 ? 1.2 : 2 - (j > 3 ? 0.4 : 0)); else P(img, x, y, j === 5 ? FB : BN, 0); }
  for (let x = 0; x < W; x++) img.px(x, 9, OL);
  const RL = [0, 0.4, 0.6, 1.2, 1.1, 0.8, 0.4, 0];
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { const k = per(x); let R = GM, t = RL[j];
    if ((k + j * 2) % 16 === 0) t -= 0.8; if (h3(k >> 1, j >> 1, 162) < 0.1 && j > 1) { R = DT; t = 1; }
    P(img, x, 10 + j, R, t); }
  T((x0, role) => { const e = ends(role), plate = (px) => { rc(img, px, 9, 3, 10, (i, j) => idx(IR, j === 0 || i === 2 ? 3 : j === 9 || i === 0 ? 1 : 2)); rivet(img, px, 13, IR, 3); };
    if (e.w) { for (let y = 10; y < 18; y++) img.px(x0, y, 0); plate(x0 + 1); } if (e.e) { for (let y = 10; y < 18; y++) img.px(x0 + 15, y, 0); plate(x0 + 12); } });
  eyes(img, W);
}, { chain: true }));

// 17. a glazier's scaffold board: the board (the walking line), its grain, white paint and putty spattered in clusters, a hoop-iron
// band near each end, and two cleats nailed under it
ITEMS.push(mk('cvp_chain_glazier_plank', "Hung glazier's scaffold board, hoop-iron bound", 14, OL, (img, n, W, T) => {
  walk(img, W, WD, 4, WD, 3);
  band(img, W, 3, [[WD, 2.6], [WD, 2.2], [WD, 2.2], [WD, 2], [WD, 1.8], [WD, 1.2]], { fn: (x, j) => ((j === 1 || j === 3) && h3(per(x) >> 2, j, 171) < 0.4 ? -0.6 : 0) });
  for (let x = 0; x < W; x++) img.px(x, 9, OL);
  T((x0, role, t) => { const sx = x0 + 3 + (t * 4) % 8, sy = 4 + (t % 3);
    gl(img, sx, sy, t % 2 ? 'ab.|.a.' : '.ab|aa.', { a: idx(BN, 1), b: idx(BN, 0) }); gl(img, x0 + 12 - (t % 3), 6, 'cc|c.', { c: idx(GM, 1) });
    const e = ends(role); if (e.w || e.e) { for (let y = 3; y < 9; y++) { P(img, x0 + 7, y, IR, 3); P(img, x0 + 8, y, IR, 1.6); } rivet(img, x0 + 7, 4, IR, 3.4); }
    if (role !== 'm') { const a = role === 's' ? 3 : 4, b = role === 's' ? 12 : 11; for (let x = x0 + a; x <= x0 + b; x++) { P(img, x, 10, WD, 2); P(img, x, 11, WD, 1.6); P(img, x, 12, WD, 1); } } });
  eyes(img, W);
}, { chain: true }));

// 18. a crate of new panes: a top board (the walking line), three slats with gaps between them where the panes' green edges stand
// (lit, one broken short) packed in straw, corner posts at the ends, nail heads
ITEMS.push(mk('cvp_chain_glass_crate', 'Hung crate of new panes, the green glass and straw packing seen between its slats', 28, OL, (img, n, W, T) => {
  walk(img, W, WD, 4, WD, 3);
  for (const sy of [3, 12, 21]) band(img, W, sy, [[WD, 2.6], [WD, 2.2], [WD, 2], [WD, 1.8], [WD, 1]], { fn: (x, j) => (j === 2 && h3(per(x) >> 2, sy, 181) < 0.4 ? -0.6 : 0) });
  // between the slats: the face of the front pane (green glass, darker at the top under the slat's shadow, a sheen up-right across it)
  // and straw packing pushed up in tufts along its foot, here and there
  for (const gy of [8, 17]) for (let x = 0; x < W; x++) { const k = per(x), sheen = ((k + (gy === 8 ? 0 : 6)) % 16), tuft = h3(Math.floor((k + gy) / 3), gy, 182) < 0.4, th = 1 + Math.floor(h3(k, gy, 183) * 2.2);
    for (let j = 0; j < 4; j++) { const y = gy + j; if (j === 0) { img.px(x, y, OL); continue; }
      if (tuft && j > 3 - th) { P(img, x, y, RB, j === 4 - th ? 2 : 1); continue; }
      P(img, x, y, (sheen === 9 - j || sheen === 10 - j) ? GR : LF, (sheen === 9 - j || sheen === 10 - j) ? 2.4 : j === 1 ? 1.4 : 2); } }
  for (let x = 0; x < W; x++) img.px(x, 26, OL);
  T((x0, role) => { const post = (px) => { for (let y = 3; y < 26; y++) { P(img, px, y, WD, 1.4); P(img, px + 1, y, WD, 2.2); P(img, px + 2, y, WD, 2.8); } for (const y of [5, 14, 23]) P(img, px + 1, y, IR, 3); };
    if (role === 'w' || role === 's') post(x0 + 1); if (role === 'e' || role === 's') post(x0 + 12);
    for (const y of [5, 14, 23]) { P(img, x0 + 7, y, IR, 2.6); } });
  eyes(img, W);
}, { chain: true }));
