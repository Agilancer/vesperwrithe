// Dukes' Row ledges, part C: five slung on chains (the engine hangs ENV.iron chains from the eye plates at x 2 and W - 6). Roster in
// _plats_a.mjs. The gilt on them is dull and never on rows 0..1.
import { mk, rc, gl, idx, P, h3, legRole, edge, band, eyes, bolt, LS, CR, AU, IR, CP, GV, WD, BK, GG, HL, OL } from './_plats_kit.mjs';

export const ITEMS = [];

// 14. a garden swing seat: an oak seat (its lit bevel the walk), iron straps where the chains take it, a shaped apron under the seat
// cut in a run of shallow cyma curves, its foot never pointed
ITEMS.push(mk('drp_chain_swing', 'Garden swing seat: oak, iron straps, a shaped apron', 14, OL, (img, n, W, T) => {
  edge(img, W, WD, 4.4, 3.6, WD, 1.4);
  band(img, 0, W, 3, [[WD, 3], [WD, 2.8], [WD, 2.4], [WD, 1.2]]);
  T((x0) => { for (let i = 0; i < 16; i++) { const foot = 10 + Math.round(2.2 * Math.sin(((i + 0.5) / 16) * Math.PI)); for (let y = 7; y <= foot; y++) P(img, x0 + i, y, WD, y === 7 ? 2.6 : y === foot ? 1 : i === 15 ? 2.6 : 2.2); }
    P(img, x0 + 4, 9, WD, 1.4); P(img, x0 + 11, 9, WD, 1.4); });
  for (const x of [1, W - 7]) { rc(img, x, 3, 6, 6, (i, j) => idx(IR, i === 5 ? 3 : i === 0 || j === 5 ? 1 : 2.2)); }
  eyes(img, W, 3);
}));

// 15. a hung gallery: oak boards end-on (the walk lit), an iron bearer under them, and under each support an iron lantern hung on a
// short stem: a cap, four iron stiles round dim unlit glass, a flat base
ITEMS.push(mk('drp_chain_gallery', 'Hung oak gallery with unlit lanterns under it', 30, OL, (img, n, W, T) => {
  edge(img, W, WD, 4.4, 3.6, WD, 1.4);
  for (let y = 3; y < 7; y++) for (let x = 0; x < W; x++) P(img, x, y, WD, x % 8 === 7 ? 1 : y === 3 ? 3 : 2.4);
  band(img, 0, W, 7, [[IR, 3], [IR, 2.2], [IR, 1]]);
  T((x0, role, t) => { bolt(img, x0 + 7, 7, IR, 2.6);
    if (!legRole(role)) return; const lx = x0 + 4;
    P(img, lx + 3, 10, IR, 1.4); P(img, lx + 4, 10, IR, 2.6); P(img, lx + 3, 11, IR, 1.4); P(img, lx + 4, 11, IR, 2.6);
    gl(img, lx, 12, '...ab...|..abbc..|.abbbbc.|abbbbbbc', { a: idx(IR, 3), b: idx(IR, 2), c: idx(IR, 1) });
    for (let y = 16; y < 26; y++) for (let i = 0; i < 8; i++) { const st = i === 0 || i === 7 || i === 3 || i === 4; P(img, lx + i, y, st ? IR : GG, st ? (i === 7 ? 2.8 : i === 0 ? 1 : 2) : (y < 19 ? 0.4 : i > 4 ? 1 : 0.6)); }
    for (let i = -1; i < 9; i++) { P(img, lx + i, 26, IR, i === 8 ? 3 : 2.4); P(img, lx + i, 27, IR, 1); }
  });
  eyes(img, W, 3);
}));

// 16. a light gantry: an iron lattice girder (top chord its walk, a Warren web of flats between the chords, gusset plates riveted at
// the joints), and on its face over the supports a lampion cup holding an unlit glass, dim
ITEMS.push(mk('drp_chain_light_gantry', 'Iron lattice gantry with lampion cups', 24, OL, (img, n, W, T) => {
  edge(img, W, IR, 4, 3, IR, 1);
  band(img, 0, W, 3, [[IR, 2.4], [IR, 1.4]]);
  band(img, 0, W, 19, [[IR, 3.4], [IR, 2.6], [IR, 2.2], [IR, 1.6], [IR, 0.6]]);
  T((x0, role) => {
    for (let s = 0; s <= 26; s++) { const t = s / 26, y = Math.round(5 + t * 13); const xa = Math.round(x0 + 1 + t * 7), xb = Math.round(x0 + 14 - t * 7); P(img, xa, y, IR, 3); P(img, xa + 1, y, IR, 1.8); P(img, xb, y, IR, 2.4); P(img, xb + 1, y, IR, 1.4); }
    gl(img, x0 + 6, 16, 'abbc|abbc|abbc', { a: idx(IR, 1.6), b: idx(IR, 2.6), c: idx(IR, 3.2) }); bolt(img, x0 + 7, 20, IR, 2.6);
    rc(img, x0, 4, 2, 3, idx(IR, 2.6)); rc(img, x0 + 14, 4, 2, 3, idx(IR, 2.6));
    if (!legRole(role)) return;
    // a lampion cup: a bronze-gilt cup on the face, the round glass in it unlit and dim
    gl(img, x0 + 9, 7, '.ab.|abbc|abbc|.ab.', { a: idx(GG, 1), b: idx(GG, 0.6), c: idx(GG, 0.2) });
    gl(img, x0 + 8, 10, 'abbbbc|abbbbc|aaaaac', { a: idx(AU, 1), b: idx(AU, 1.6), c: idx(AU, 2.2) });
  });
  eyes(img, W, 3);
}));

// 17. a sedan chair's base: the box's lid board (the walk), plum panels in dull gilt mouldings between dark stiles, the carrying pole
// along its face passing through iron staples over the supports, the bottom rail
ITEMS.push(mk('drp_chain_sedan', "Sedan chair's base: plum panels in gilt mouldings, pole in staples", 28, OL, (img, n, W, T) => {
  edge(img, W, WD, 4.4, 3.6, WD, 1.4);
  band(img, 0, W, 23, [[WD, 2.8], [WD, 2.4], [WD, 2.2], [WD, 1.6], [WD, 0.6]]);
  T((x0, role) => {
    for (let y = 3; y < 23; y++) for (let i = 0; i < 16; i++) { const st = i < 2 || i > 13 || y < 5 || y > 20, fr = !st && (i === 2 || i === 13 || y === 5 || y === 20);
      P(img, x0 + i, y, st ? BK : fr ? AU : CP, st ? (i === 15 ? 3.4 : i === 0 ? 1.6 : 2.4) : fr ? (i === 13 || y === 20 ? 1 : 2) : y < 8 ? 1 : 1.6 + (i === 12 ? 0.6 : 0)); }
    gl(img, x0 + 6, 9, '.ab.|abbc|.bc.', { a: idx(AU, 2), b: idx(AU, 1.4), c: idx(AU, 1) });
    // the pole, round, passing along the face
    for (let x = x0; x < x0 + 16; x++) [[WD, 3.6], [WD, 3], [WD, 2.4], [WD, 1.2]].forEach(([R, t], j) => P(img, x, 13 + j, R, t));
    if (legRole(role)) { rc(img, x0 + 6, 11, 4, 8, (i, j) => idx(IR, j === 0 ? 3.2 : i === 3 ? 3 : i === 0 ? 1.2 : j === 7 ? 1 : 2.2)); rc(img, x0 + 7, 13, 2, 4, idx(IR, 1)); for (let j = 0; j < 4; j++) P(img, x0 + 7, 13 + j, WD, 2); }
  });
  eyes(img, W, 3);
}));

// 18. a gate bar: an oak bar (its bevel the walk), iron bands round it with nail heads, and at the middle only a dull gilt padlock on
// its hasp, flat at the foot
ITEMS.push(mk('drp_chain_gate_bar', 'Iron-bound oak gate bar, a dull gilt padlock at the middle', 18, OL, (img, n, W, T) => {
  edge(img, W, WD, 4.4, 3.6, WD, 1.4);
  band(img, 0, W, 3, [[WD, 2.8], [WD, 2.6], [WD, 2.6], [WD, 2.4], [WD, 2.4], [WD, 2], [WD, 1]]);
  T((x0, role, t) => {
    const gx = x0 + 2 + Math.floor(h3(t, 1, 81) * 4); for (let i = 0; i < 5; i++) P(img, gx + i, 6, WD, 1.8);
    for (let y = 2; y < 11; y++) for (let i = 0; i < 3; i++) P(img, x0 + 11 + i, y, IR, y === 10 ? 1 : i === 2 ? 3 : i === 0 ? 1.4 : 2.2);
    P(img, x0 + 12, 4, IR, 3.6); P(img, x0 + 12, 8, IR, 3.6);
    if (role !== 'c') return;
    gl(img, x0 + 5, 9, '.aa.|a..b|a..b', { a: idx(IR, 2.6), b: idx(IR, 1.6) });
    for (let y = 12; y < 18; y++) for (let i = 0; i < 6; i++) P(img, x0 + 4 + i, y, AU, y === 12 ? 2.2 : y === 17 ? 0.6 : i === 5 ? 2 : i === 0 ? 0.8 : 1.4);
    P(img, x0 + 6, 14, HL, 0); P(img, x0 + 6, 15, HL, 0);
  });
  eyes(img, W, 3);
}));
