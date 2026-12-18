// The Gallery of Mirrors ledges, part c (roster in _plats_a.mjs): the five that hang on chains (ENV.iron), eye plates at x 2..5 and
// W-6..W-3 just under the walking row, every underside flat.
import { mkL, rows, walk, endShade, eyes, head, drop, m, hash, DP, MIR, BLU, SV, LQ, SKY, WD, IRN } from './_plats_kit.mjs';

export const ITEMS = [
  // 14. a chandelier's corona seen side-on: the upper band (the walk) and the lower band, a swag of crystal drops between them to each
  // frame, its pear drop resting on the lower band
  mkL('mip_chain_chandelier_ring', 'A chandelier\'s corona: two silver bands with swags of crystal drops between', 20, (cv, L) => {
    const { W } = L; walk(cv, W, SV, 5, 1.4);
    rows(cv, 0, W, 3, 4, SV, 3.6); rows(cv, 0, W, 4, 5, SV, 2.6); rows(cv, 0, W, 5, 6, SV, 1);
    rows(cv, 0, W, 15, 16, SV, 2.4); rows(cv, 0, W, 16, 17, SV, 3.4); rows(cv, 0, W, 17, 18, SV, 2.6); rows(cv, 0, W, 18, 19, SV, 1.8); rows(cv, 0, W, 19, 20, SV, 0.8);
    // a swag of drops to each frame, hung from the upper band at the frame's joints and sagging to a pear drop that rests on the lower band
    for (let x0 = 0; x0 < W; x0 += 16) { for (let i = 0; i < 15; i += 2) { const f = (i + 1) / 16, y = 6 + Math.round(Math.sin(f * Math.PI) * 5); drop(cv, x0 + i, y); }
      drop(cv, x0 + 7, 12, true); }
    eyes(cv, W, 1); endShade(cv, W, 1, 20, -0.8, 0.6);
  }, { chain: true }),

  // 15. a small hung mirror: a silver frame (rails and end stiles), the glass dark and cool, holding a dim inverted ghost of the floor
  // high in it (a pale line, the floor's dark under it) and a glare; the bottom rail flat
  mkL('mip_chain_hung_frame', 'A small hung mirror: silver frame, dark glass with a dim inverted ghost of the floor', 30, (cv, L) => {
    const { W, T } = L; walk(cv, W, SV, 5, 1.4);
    rows(cv, 0, W, 3, 5, SV, (x, y) => (y === 3 ? 3.2 : 2.6)); rows(cv, 0, W, 5, 6, SV, 1.2);
    rows(cv, 0, W, 6, 24, MIR, (x, y) => { let t = y < 8 ? 2.6 : y < 11 ? 1.2 : 1.8; if (m(x + y, 16) < 3 && y > 11) t += 0.9; return t; });
    rows(cv, 0, W, 24, 25, SV, 2.4); rows(cv, 0, W, 25, 27, SV, 3); rows(cv, 0, W, 27, 28, SV, 2); rows(cv, 0, W, 28, 29, SV, 1.4); rows(cv, 0, W, 29, 30, SV, 0.8);
    for (const q of T) { if (q.r === 'w' || q.r === 's') rows(cv, q.x0, q.x0 + 4, 3, 29, SV, (x) => (x === q.x0 ? 1.4 : x === q.x0 + 3 ? 1 : 2.8));
      if (q.r === 'e' || q.r === 's') rows(cv, q.x0 + 12, q.x0 + 16, 3, 29, SV, (x) => (x === q.x0 + 12 ? 3.6 : x === q.x0 + 15 ? 3.2 : 2.6)); }
    eyes(cv, W, 1); endShade(cv, W, 1, 30);
  }, { chain: true }),

  // 16. a thick glass shelf: its top edge lit, the glass seen edge-on (cool grey in its thickness), held at each end in a silver clamp
  // shoe that wraps under it, flat-heeled; the eye plates in the shoes
  mkL('mip_chain_glass_shelf', 'A thick glass shelf held in silver clamp shoes', 10, (cv, L) => {
    const { W, T } = L;
    for (let x = 0; x < W; x++) { cv.set(x, 0, MIR, 4); cv.set(x, 1, MIR, 3.2); cv.set(x, 2, MIR, 1.2); for (let y = 3; y < 6; y++) cv.set(x, y, MIR, 2.2 + (m(x - y, 16) < 2 ? 0.8 : 0)); cv.set(x, 6, MIR, 0.8); }
    const shoe = (x0) => { for (let y = 0; y < 10; y++) for (let i = 0; i < 6; i++) { const t = y === 0 ? 5 : y === 1 ? 4.2 : y === 9 ? 1 : i === 5 ? 3.6 : i === 0 ? 1.6 : y > 6 ? 2.4 : 3; cv.set(x0 + i, y, SV, t); } };
    for (const q of T) { if (q.r === 'w' || q.r === 's') shoe(q.x0 + 1); if (q.r === 'e' || q.r === 's') shoe(q.x0 + 9); }
    eyes(cv, W, 2); endShade(cv, W, 0, 10);
  }, { chain: true }),

  // 17. an iron gallery: a grating deck, hangers down to the bottom rail; cold lanterns of smoked glass (iron caps, two panes, a base)
  // seated on the bottom rail in the end and middle frames, unlit
  mkL('mip_chain_lantern_gallery', 'An iron grating gallery with cold smoked-glass lanterns on its bottom rail', 26, (cv, L) => {
    const { W, T } = L; walk(cv, W, IRN, 4, 1);
    rows(cv, 0, W, 3, 4, IRN, (x) => ((x & 3) === 3 ? 1 : 2.4)); rows(cv, 0, W, 4, 5, IRN, 2.8); rows(cv, 0, W, 5, 6, IRN, 0.8);
    rows(cv, 0, W, 22, 23, IRN, 3); rows(cv, 0, W, 23, 25, IRN, (x, y) => (y === 23 ? 2 : 1.6)); rows(cv, 0, W, 25, 26, IRN, 0.8);
    for (const q of T) { const lan = q.r !== 'm';
      if (!lan) { for (let y = 6; y < 22; y++) { cv.set(q.x0 + 7, y, IRN, 1.4); cv.set(q.x0 + 8, y, IRN, 3); } continue; }
      if (q.r === 'w' || q.r === 's') rows(cv, q.x0, q.x0 + 2, 6, 22, IRN, (x) => (x === q.x0 ? 1.2 : 2.6));
      if (q.r === 'e' || q.r === 's') rows(cv, q.x0 + 14, q.x0 + 16, 6, 22, IRN, (x) => (x === q.x0 + 14 ? 1.6 : 3.2));
      // the lantern: a ring, a stepped hood, a square body of smoked panes in corner posts with a glazing bar, a flared base on the rail;
      // the middle one smaller, the east one with a pane gone
      const cx = q.x0 + 8, small = q.r === 'c', hw = small ? 2 : 3, top = small ? 11 : 9;
      cv.set(cx - 1, top - 2, IRN, 2.6); cv.set(cx, top - 2, IRN, 3.4); cv.set(cx - 1, top - 1, IRN, 1.4); cv.set(cx, top - 1, IRN, 2.4);
      for (let i = -2; i < 2; i++) cv.set(cx + i, top, IRN, i === 1 ? 3.6 : 2.4); for (let i = -hw - 1; i < hw + 1; i++) cv.set(cx + i, top + 1, IRN, i === hw ? 3.6 : i === -hw - 1 ? 1.2 : 2.6);
      for (let y = top + 2; y < 19; y++) for (let i = -hw; i < hw; i++) { const post = i === -hw || i === hw - 1, bar = y === top + 2 + ((19 - top - 2) >> 1);
        if (q.r === 'e' && i === 1 && y > top + 3 && y < 17) { cv.set(cx + i, y, DP, 0.6); continue; }
        cv.set(cx + i, y, post || bar ? IRN : SKY, post ? (i === hw - 1 ? 3 : 1.4) : bar ? 2 : 2 + (y < top + 4 ? 0.6 : 0) - (i < 0 ? 0.5 : 0)); }
      for (let i = -hw - 1; i < hw + 1; i++) { cv.set(cx + i, 19, IRN, i === hw ? 3 : 2.2); cv.set(cx + i, 20, IRN, 1.6); cv.set(cx + i, 21, IRN, 1); } }
    eyes(cv, W, 1); endShade(cv, W, 1, 26);
  }, { chain: true }),

  // 18. a slung bridge segment: planks side-on (butt joints at their own places in each frame), the stringer under them, a timber truss
  // (posts and raking braces) down to a flat bottom chord, iron straps from the eye plates down round the chord
  mkL('mip_chain_bridge_segment', 'A slung bridge segment: planks on a stringer over a timber truss, iron-strapped', 24, (cv, L) => {
    const { W } = L; walk(cv, W, WD, 4, 1.2);
    rows(cv, 0, W, 1, 4, WD, (x, y) => ((x & 15) === 11 ? 0.6 : y === 3 ? 2.4 : null)); rows(cv, 0, W, 4, 5, WD, 0.8);
    rows(cv, 0, W, 5, 10, WD, (x, y) => (y === 5 ? 3 : y === 9 ? 1 : 2 + ((x & 15) < 9 && y === 7 ? 0.5 : 0)));
    rows(cv, 0, W, 20, 21, WD, 2.8); rows(cv, 0, W, 21, 23, WD, 2); rows(cv, 0, W, 23, 24, WD, 0.8);
    for (let x0 = 0; x0 < W; x0 += 16) { for (let y = 10; y < 20; y++) { cv.set(x0, y, WD, 1.2); cv.set(x0 + 1, y, WD, 2.6); }
      for (let k = 0; k < 10; k++) { const x = x0 + 2 + Math.round(k * 1.4), y = 10 + k; cv.set(x, y, WD, 2.4); cv.set(x + 1, y, WD, 1.4); } }
    for (const x of [2, W - 6]) for (let y = 5; y < 24; y++) for (let i = 1; i < 3; i++) cv.set(x + i, y, IRN, i === 2 ? 2.8 : 1.6);
    eyes(cv, W, 1); endShade(cv, W, 1, 24);
  }, { chain: true }),
];
