// The Oubliette extras, part B: trims (6). Roster in _extras_a.mjs. The doorway's opening is 42 x 72 INSIDE the jambs after the outline
// (the outline eats a pixel at each reveal and at the soffit, so the cut is 44 x 73 before it) and runs to the foot of the picture, where
// the floor is. A frame only: the leaf comes from tools/art/door.mjs. Nothing stands across the opening.
import { D, Img, Shape, render, St, DP, I, Mo, MS, Ru, Bn, Wd, LIME, LEAD, hash, idx, hl, vl, rc, incise, blob, walk, layer, ringI, rv, block, over, done, box, hewn, slab, wet, moss, rustD, glint, foot } from './_extras_kit.mjs';

// ---- the cell doorway: long-and-short dressed jambs lined on the reveal with riveted iron, a lintel with an iron soffit and a
// cell plate, hinge pintles on the left jamb, a lock keep on the right; worn and wet
const cellDoorFrame = (img) => {
  const W = 68, H = 92, X0 = 12, X1 = 56, Y0 = 19;                                         // the cut: x X0..X1-1 (44), y Y0..H-1 (73)
  // jambs: courses 8 tall, long and short stones alternating on the outer face
  for (const [side, xa] of [[0, 0], [1, X1]]) for (let c = 0, y = Y0; y < H; c++, y += 8) { const long = (c + side) % 2 === 0, wdt = long ? 12 : 9, hh = Math.min(8, H - y), x = side ? xa : xa + (12 - wdt);
    block(img, x, y, wdt, hh, St, 3 + (hash(c, side, 3) > 0.6 ? 1 : 0), { hi: 1 }); if (hash(c, side, 5) > 0.5) rc(img, x + 2 + (side ? 2 : 3), y + 3, 2, 2, St[2]); }
  // the lintel: one long stone, a thin course above it, the soffit lined with iron
  block(img, 0, 5, W, 14, St, 4, { hi: 2 }); for (let x = 0; x < W; x++) { img.px(x, 18, DP[1]); } block(img, 2, 0, W - 4, 5, St, 3, { hi: 2 }); for (const x of [20, 46]) vl(img, x, 1, 4, St[1]);
  block(img, X0 - 2, 16, X1 - X0 + 4, 3, I, 2, { hi: 1 }); for (let x = X0; x < X1; x += 7) rv(img, x, 17);
  for (const x of [8, 34, 58]) { img.px(x, 9, St[3]); img.px(x + 1, 10, St[3]); }                                     // chips in the lintel's face
  // the cell plate
  block(img, 26, 7, 16, 8, I, 3, { hi: 1 }); rv(img, 27, 8); rv(img, 39, 8); for (const [x, rows] of [[29, ['#.#', '#.#', '.#.', '#.#', '#.#']], [33, ['#', '#', '#', '#', '#']], [35, ['#', '#', '#', '#', '#']]]) rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') img.px(x + i, 8 + j, Bn[(i + j) % 3 ? 2 : 3]); });
  // the iron lining of both reveals, riveted into the jamb stones
  for (const x of [X0 - 3, X1]) { block(img, x, Y0 - 1, 3, H - Y0 + 1, I, 3, { hi: 0 }); for (let y = Y0 + 4; y < H - 2; y += 8) rv(img, x + 1, y); vl(img, x === X0 - 3 ? x + 2 : x, Y0, H - Y0, I[x === X0 - 3 ? 4 : 2]); }
  // two hinge pintles on the left: a strap on the jamb face, the pin standing up at its end
  for (const y of [Y0 + 10, H - 18]) { block(img, 3, y, 7, 3, I, 3, { hi: 1 }); rv(img, 4, y + 1); { const s = new Shape(W, H); s.rect(7, y - 3, 2, 4, 1); render(img, s, { 1: box(I, 4, { hi: 1 }) }); } }
  // the lock keep on the right: an iron box with its bolt slot
  block(img, X1 + 1, Y0 + 32, 7, 10, I, 3, { hi: 1 }); rc(img, X1 + 1, Y0 + 36, 3, 2, DP[0]); rv(img, X1 + 5, Y0 + 33); rv(img, X1 + 5, Y0 + 39);
  rustD(img, [[X1 + 2, Y0 + 43, 2, 4], [X0 - 3, Y0 + 52, 2, 3], [X1 + 1, 20, 2, 2]]);
  // damp and moss at the feet, a run from the lintel
  for (const [x, y, l] of [[4, Y0 + 2, 6], [62, Y0 + 20, 8], [2, H - 22, 5], [65, H - 14, 6]]) wet(img, x, y, l, St, 1);
  moss(img, 0, H - 1, 7, 3, 2); moss(img, X1 + 4, H - 1, 8, 6, 2);
  return done(img); };

// ---- a rough-hewn lintel: an irregular stone, flat on its bearing face, pick-dressed, with a hasp staple leaded into its face
const hewnLintel = (img) => {
  const top = (x) => 1 + Math.round(1.2 * Math.sin(x / 9 + 1) + (hash(x >> 2, 1, 3) > 0.7 ? 1 : 0)), end = (y) => (y < 3 ? 2 : 0);
  hewn(img, 0, 0, 60, 16, { seed: 13, b: 5, cs: 7, sx: 0.6, sy: -0.25, picks: 0.7, inside: (x, y) => y >= top(x) && x >= end(y) && x < 60 - end(y) - (y > 13 ? 1 : 0) });
  for (let x = 1; x < 59; x++) { img.px(x, 15, ROCKdark); }
  // the staple: two lead plugs, the U of iron standing out between them; a rust tear below
  img.blit(layer(60, 18, (L) => { for (const x of [44, 51]) { rc(L, x, 6, 3, 3, LEAD[1]); hl(L, x, 6, 3, LEAD[3]); } { const s = new Shape(60, 18); s.ring(48, 7, 2, 4.2, 1, -Math.PI, 0); s.rect(44, 7, 2, 3, 1); s.rect(50.2, 7, 2, 3, 1); render(L, s, { 1: box(I, 3, { hi: 1 }) }); } }), 0, 0);
  for (const [x, l] of [[46, 5], [51, 4]]) for (let j = 0; j < l; j++) img.px(x, 10 + j, j < 2 ? Ru[1] : Ru[0]);
  for (let x = 0; x < 60; x++) if (img.a(x, 16)) img.px(x, 16, 0);
};
const ROCKdark = DP[1];

// ---- the head of a floor drain at the wall: an end block, an arched outlet with three bars, slime on the sill
const drainEndcap = (img) => {
  block(img, 0, 2, 26, 14, St, 3, { hi: 2 }); for (let y = 3; y < 16; y++) img.px(25, y, St[5]);
  for (let x = 1; x < 25; x++) if ((x * 7) % 11 < 3) img.px(x, 1, St[5]);                                            // a worn, chipped top
  { const s = new Shape(26, 16); s.ring(13, 10, 0, 5.2, 1, -Math.PI, 0); s.rect(8, 10, 10, 6, 1); render(img, s, { 1: { R: DP, b: 0, mode: 'flat' } }); }
  for (let a = -Math.PI; a <= 0; a += 0.08) { img.px(Math.round(13 + Math.cos(a) * 6), Math.round(10 + Math.sin(a) * 6), a > -1.2 ? St[6] : St[4]); }   // the arch ring, lit on the right
  for (const x of [10, 13, 16]) { vl(img, x, 6 + (x === 13 ? -1 : 0), 10 - (x === 13 ? -1 : 0), I[3]); vl(img, x + 1, 6 + (x === 13 ? -1 : 0), 10 - (x === 13 ? -1 : 0), I[1]); }
  for (let x = 8; x < 19; x++) { img.px(x, 15, Mo[x % 3 ? 1 : 2]); } hl(img, 9, 14, 3, Mo[1]); hl(img, 15, 14, 2, Mo[1]); img.px(13, 14, MS[1]); img.px(14, 14, MS[0]);
  wet(img, 4, 5, 7, St, 1); wet(img, 21, 4, 6, St, 1);
  return done(img); };

// ---- a chamfered stone skirting at a wall foot, with one weep hole and its dribble
const weepSkirting = (img) => {
  const joints = [0, 19, 41, 64]; for (let k = 0; k + 1 < joints.length; k++) { const x0 = joints[k], w = joints[k + 1] - x0; for (let j = 0; j < 10; j++) for (let i = 0; i < w; i++) { let t = 3 + (hash(k, 0, 9) > 0.5 ? 0 : -1) + (hash((x0 + i) >> 2, j >> 2, k + 5) > 0.84 ? -1 : 0);
      if (j === 0) t = 6; else if (j === 1) t = 5; else if (j === 9) t = 1; else if (i === w - 1) t += 1; if (i === 0 && k) t = 1; img.px(x0 + i, 2 + j, idx(St, t)); } }
  rc(img, 29, 6, 4, 3, DP[0]); hl(img, 29, 9, 4, St[5]); img.px(32, 6, DP[1]);                                       // the weep hole
  for (let j = 0; j < 3; j++) { img.px(30, 10 + j, Mo[1]); img.px(31, 10 + j, j === 2 ? Mo[1] : Mo[2]); } hl(img, 28, 11, 6, Mo[0]);
  for (const x of [18, 40]) for (let j = 4; j < 10; j++) if (hash(x, j, 2) > 0.4) img.px(x, 2 + j, Mo[1]);              // moss in the joints
  moss(img, 41, 11, 5, 4, 2); moss(img, 12, 11, 4, 7, 1); wet(img, 52, 4, 5, St, 1); wet(img, 8, 4, 4, St, 1);
  return done(img); };

// ---- a black-iron end shoe for the right-hand end of a ledge: a riveted side plate with a turned-down nose, a chain eye in it, and a
// stay down to a plate leaded into the wall
const ironLedgeCap = (img) => {
  const s = new Shape(18, 22); s.rect(0, 0, 13, 8, 1); s.poly([[13, 0], [16, 1], [17, 4], [16, 8], [13, 8]], 1); s.rect(0, 8, 13, 2, 2);
  s.line(2, 20, 12, 10, 3, 2); s.rect(0, 15, 4, 7, 4); render(img, s, { 1: box(I, 2, { hi: 2 }), 2: box(I, 1, { hi: 0 }), 3: box(I, 3, { hi: 1 }), 4: box(I, 2, { hi: 1 }) });
  for (const x of [2, 6, 10]) rv(img, x, 3); rv(img, 1, 17);
  ringI(img, 14.5, 4.5, 0.9, 2.2, I, 1); img.px(14, 4, DP[0]); img.px(15, 4, DP[0]);                                   // the chain eye through the nose
  for (let x = 1; x < 13; x++) img.px(x, 1, I[4]); img.px(15, 1, I[5]); img.px(16, 2, I[4]);
  rustD(img, [[7, 6, 2, 2], [3, 11, 2, 2]]);
  return done(img); };

// ---- a squint: a dressed block, a crossed grille riveted at the crossings in the dark opening, the slide shutter up in its runners
const judasGrille = (img) => {
  block(img, 0, 0, 24, 24, St, 4, { hi: 2 }); for (let y = 1; y < 24; y++) img.px(23, y, St[6]); for (let x = 1; x < 23; x++) img.px(x, 1, St[5]);
  for (let y = 11; y < 21; y++) for (let x = 7; x < 17; x++) img.px(x, y, y < 13 || x < 9 ? DP[0] : DP[1]);
  for (let y = 12; y < 20; y++) if (y % 3) img.px(15, y, MS[0]);                                                     // cold light from the cell beyond
  for (const x of [9, 13]) { vl(img, x, 11, 10, I[2]); vl(img, x + 1, 11, 10, I[4]); } for (const y of [13, 17]) { hl(img, 7, y, 10, I[4]); hl(img, 7, y + 1, 10, I[1]); }
  for (const x of [9, 13]) for (const y of [13, 17]) { img.px(x + 1, y, I[5]); }
  for (let x = 6; x < 18; x++) { img.px(x, 10, I[4]); img.px(x, 21, I[2]); } for (let y = 10; y < 22; y++) { img.px(6, y, I[2]); img.px(17, y, I[4]); }
  for (const x of [4, 18]) { block(img, x, 2, 2, 20, I, 2, { hi: 1 }); rv(img, x, 4); rv(img, x, 18); }               // the runners
  block(img, 6, 2, 12, 7, I, 3, { hi: 2 }); rv(img, 7, 3); rv(img, 15, 3); block(img, 10, 6, 4, 2, I, 4, { hi: 1 });   // the shutter, raised, its knob
  rustD(img, [[16, 8, 2, 2], [5, 19, 1, 2]]); wet(img, 3, 13, 6, St, 2);
  return done(img); };

export const ITEMS = [
  D('ex_cell_door_frame', 'Iron-bound cell doorway: long-and-short jambs, iron reveals, pintles, lock keep, cell plate; opening 42 x 72', 'floor', 68, 92, cellDoorFrame),
  D('ex_hewn_lintel', 'Rough-hewn lintel stone with an iron hasp staple leaded into it', 'wall', 60, 18, hewnLintel),
  D('ex_drain_endcap', 'Head of a floor drain at the wall: arched outlet with three bars and slime', 'floor', 26, 16, drainEndcap),
  D('ex_weep_skirting', 'Chamfered stone skirting with a weep hole and its dribble', 'floor', 64, 12, weepSkirting),
  D('ex_iron_ledge_cap', 'Black-iron end shoe of a ledge with a chain eye and a wall stay', 'wall', 18, 22, ironLedgeCap),
  D('ex_judas_grille', 'Squint in a dressed block: crossed iron grille and a raised slide shutter', 'wall', 24, 24, judasGrille),
];
