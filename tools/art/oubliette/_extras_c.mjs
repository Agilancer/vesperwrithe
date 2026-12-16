// The Oubliette extras, part C: columns and piers (4, at 'floor': the foot is the lowest row, the head is the line of the roof or
// vault it carries) and the two signature lights (at 'wall', { img, flames }: each flags the hot core, the game draws the flame).
// Roster in _extras_a.mjs.
import { D, Img, Shape, render, St, DP, I, Wd, Mo, MS, Ru, Bn, Dt, Rg, HL, LEAD, LIME, ROCK, hash, idx, hl, vl, rc, walk, inciseGlyph, blob, layer, ringI, rv, block, over, done, box, cyl, hewn, slab, wet, moss, rustD, glint, rock, links, rod, postV, skl } from './_extras_kit.mjs';

// shift a painted pixel k steps along ramp R (pixels not on R are left alone)
const shift = (img, x, y, R, k) => { const t = R.indexOf(img.get(x, y)); if (t >= 0) img.px(x, y, R[Math.max(0, Math.min(R.length - 1, t + k))]); };
// a rust tear: a 1 px run of dull rust down from (x, y), a dark bead at its foot
const tear = (img, x, y, len) => { for (let j = 0; j < len; j++) over(img, x, y + j, j < len - 2 ? Ru[0] : Dt[1]); over(img, x, y + len, DP[1]); };

// ---------------------------------------------------------------- the hewn pillar: the living rock left standing in a cut gallery
const hewnPillar = (img) => {
  const W = 40, H = 128, CX = 20, FY = H - 1;
  const hw = (y) => { let w = 11; if (y < 18) { const f = 1 - y / 18; w += 8.6 * f * f; } if (y > H - 15) { const f = (y - (H - 15)) / 14; w += 8 * f * f; } return w; };
  const jit = (y, s) => { const n = hash(y >> 2, s, 3); return n > 0.75 ? 1 : n < 0.2 ? -1 : 0; };
  const L = (y) => Math.max(0, Math.round(CX - hw(y)) + jit(y, 1)), R = (y) => Math.min(W, Math.round(CX + hw(y)) + jit(y, 2));
  const inS = (x, y) => y >= 0 && y < H && x >= L(y) && x < R(y);
  // tone by place: the west face in shade, the east face lit, the head's flare facing down, the foot's flare facing up
  const band = (x, y) => { const l = L(y), r = R(y), u = (x + 0.5 - l) / (r - l), out = Math.abs(x + 0.5 - CX) > 11.5; let b = u < 0.18 ? 1 : u < 0.6 ? 3 : u < 0.88 ? 4 : 6;
    if (y < 18 && out) b -= 1; if (y > H - 15 && out) b += 1; if (y < 3) b -= 1; return b; };
  for (let b = -2; b <= 8; b++) hewn(img, 0, 0, W, H, { seed: 21, b, cs: 8, sx: 0.5, sy: -0.4, picks: 0.62, inside: (x, y) => inS(x, y) && band(x, y) === b });
  // the lamp niche: a round-headed recess cut in the face, its sill lit, soot licked up the rock above it
  const NX = 18, NY = 46, NW = 8, NH = 14, inN = (x, y) => y >= NY && y < NY + NH && x >= NX && x < NX + NW && !(y === NY && (x < NX + 2 || x >= NX + NW - 2)) && !(y === NY + 1 && (x === NX || x === NX + NW - 1));
  blob(img, NX + 4, NY - 7, 6, 9, 31, (x, y, d) => { if (inS(x, y) && y < NY + 2) shift(img, x, y, ROCK, d < 0.55 ? -2 : -1); }, 0.35);
  for (let y = NY; y < NY + NH; y++) for (let x = NX; x < NX + NW; x++) if (inN(x, y)) img.px(x, y, y < NY + 3 ? DP[0] : x === NX || (x === NX + 1 && y > NY + 3) ? ROCK[2] : y === NY + NH - 1 ? ROCK[4] : DP[1]);
  for (let x = NX - 1; x <= NX + NW; x++) { img.px(x, NY + NH, idx(ROCK, x > NX + 3 ? 6 : 5)); img.px(x, NY + NH + 1, ROCK[1]); }
  hl(img, NX + 2, NY + NH - 2, 3, DP[0]); hl(img, NX + 3, NY + NH - 3, 2, DP[0]);                                       // old lamp-black on the sill
  // bedding planes across the rock: a dark seam, the bed below catching the light on its top
  for (const y0 of [31, 72, 96, 108]) for (let x = L(y0); x < R(y0); x++) { const y = y0 + (Math.floor((x + y0) / 9) % 2); if (!inS(x, y) || inN(x, y)) continue; const u = (x - L(y)) / (R(y) - L(y));
    img.px(x, y, ROCK[0]); if (inS(x, y + 1)) img.px(x, y + 1, idx(ROCK, u < 0.18 ? 2 : u < 0.6 ? 4 : 6)); }
  // the cutters' number for the pillar, struck in at eye height: IV
  inciseGlyph(img, 14, 82, ['#.#...#', '#.#...#', '#..#.#.', '#..#.#.', '#...#..'], { c: St[4], s: DP[1] });
  // a seep down the shaded side from the lowest bed, a wet glint at its foot; spalls fallen at the foot
  wet(img, L(98) + 2, 98, 15, ROCK, 1); wet(img, L(110) + 4, 110, 9, ROCK, 1); glint(img, L(113) + 2, 113, 2, MS[1]);
  rock(img, 3, H, 4, 3, 5); rock(img, 36, H, 3, 2, 8); rock(img, 31, H, 2, 2, 3);
  for (let x = 0; x < W; x++) if (img.a(x, FY)) img.px(x, FY, DP[1]);
  return done(img); };

// ---------------------------------------------------------------- an oak prop shoring a cracked roof
const oakProp = (img) => {
  const W = 44, H = 128, FY = H - 1, PX = 16, PW = 12, HT = 13, PT = 19, PB = 113;   // post x PX..PX+PW-1; head-tree y HT..HT+5; post y PT..PB
  // the roof: a band of rock, cracked through at x 24; the east block has dropped 3 px onto the head-tree, the west block left a gap
  // that is packed with wedges
  const under = (x) => (x < 24 ? 10 : 13) + (hash(x >> 2, 4, 7) > 0.65 && x > 2 && x < W - 3 ? -1 : 0);
  hewn(img, 0, 0, W, 13, { seed: 44, b: 4, cs: 6, sx: 0.6, sy: -0.3, picks: 0.5, inside: (x, y) => y < under(x) - (x >= 24 ? 0 : 0) && y >= (x >= 24 ? 3 : 0) });
  for (let x = 0; x < W; x++) { const u = under(x); shift(img, x, u - 1, ROCK, -2); shift(img, x, u - 2, ROCK, -1); }
  for (let x = 24; x < W; x++) { img.px(x, 3, idx(ROCK, 6)); img.px(x, 2, DP[1]); }                                        // the step: the dropped block's top edge lit
  for (let y = 0; y < 3; y++) { img.px(24, y, DP[0]); img.px(23, y, idx(ROCK, 5)); }
  for (const [x0, y0, x1, y1] of [[24, 3, 23, 6], [23, 6, 25, 9], [25, 9, 24, 12]]) walk(x0, y0, x1, y1, (x, y) => { img.px(x, y, DP[0]); shift(img, x - 1, y, ROCK, 2); });
  // the head-tree: a squared oak cap, its top lit, grain along it, the east end showing its end grain
  for (let j = 0; j < 6; j++) for (let x = 2; x < 42; x++) { let t = j === 0 ? 4 : j === 1 ? 3 : j === 5 ? 0 : 2; if (j > 1 && j < 5 && hash(Math.floor((x + j * 5) / 6), j, 12) > 0.72) t -= 1; if (x === 2) t -= 1; if (x >= 40) t = j === 0 ? 4 : 3 - (j === 3 && x === 40 ? 2 : 0); img.px(x, HT + j, idx(Wd, t)); }
  // wedges driven into the west gap, their struck butts pale
  for (const [x, w] of [[5, 6], [13, 5], [19, 4]]) for (let j = 0; j < 3; j++) for (let i = 0; i < w - j; i++) img.px(x + i, 10 + j, idx(Wd, i === w - j - 1 ? 4 : j === 0 ? 3 : 2));
  // water from the crack: a dark wet run down the head-tree's face and down the post's shaded side
  for (let y = HT + 1; y < HT + 6; y++) { shift(img, 24, y, Wd, -2); shift(img, 25, y, Wd, -1); }
  // the post: squared oak, split down its length, the split bound with three iron straps
  postV(img, PX, PT, PW, PB - PT + 1, Wd, 2, { grain: (i, j) => (hash(i, Math.floor(j / 5) + i * 3, 17) > 0.82 ? -1 : 0), noFoot: true });
  { let sx = 22; for (let y = 30; y < 100; y++) { if (y % 11 === 0) sx += hash(y, 3, 5) > 0.5 ? 1 : -1; sx = Math.max(20, Math.min(24, sx)); const wide = y > 48 && y < 82;
    img.px(sx, y, DP[0]); if (wide) img.px(sx + 1, y, Wd[0]); shift(img, sx - 1, y, Wd, 1); } }
  for (const y of [36, 58, 86]) { block(img, PX - 1, y, PW + 2, 3, I, 3, { hi: 1 }); rv(img, PX + 1, y + 1); rv(img, PX + PW - 3, y + 1); img.px(PX + PW, y + 1, I[4]); }
  // two iron dogs spiked across the joint of post and head-tree
  for (const x of [PX + 1, PX + PW - 4]) { for (let y = HT + 3; y < PT + 5; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } hl(img, x, HT + 3, 3, I[4]); hl(img, x, PT + 4, 3, I[2]); }
  wet(img, PX + 1, 64, 18, Wd, 1); wet(img, PX + 2, 92, 9, Wd, 1);
  // the warder's chalk on the post: four strokes struck through (inspected)
  for (let i = 0; i < 4; i++) vl(img, PX + 3 + i * 2, 70, 4 + (i % 2), LIME[1]); walk(PX + 2, 74, PX + 10, 70, (x, y) => img.px(x, y, LIME[0]));
  // folding wedges between the post's foot and the sole plate: two wedges laid butt to tip, the lower one's butt on the west
  for (let y = PB + 1; y <= PB + 5; y++) for (let x = 12; x < 33; x++) { const s = PB + 4 - (x - 12) * 3 / 20; const upper = y < s; let t = upper ? (y === PB + 1 ? 4 : 2) : (Math.abs(y - s) < 1 ? 3 : 1);
    if (upper && x >= 31) t = 4; if (!upper && x <= 13) t = 3; img.px(x, y, idx(Wd, t)); }
  // the sole plate on the floor: a squared oak sill, its top lit, its foot dark
  for (let j = 0; j < 8; j++) for (let x = 2; x < 42; x++) { let t = j === 0 ? 4 : j === 1 ? 3 : j === 7 ? 0 : 2; if (j > 1 && j < 7 && hash(Math.floor((x + j * 7) / 7), j, 19) > 0.74) t -= 1; if (x === 2) t -= 1; if (x >= 40) t = j === 0 ? 4 : 3; img.px(x, FY - 7 + j, idx(Wd, t)); }
  // spalls fallen from the crack, lying by the sill
  rock(img, 3, FY - 7, 3, 3, 6); rock(img, 41, H, 3, 4, 9); rock(img, 37, FY - 7, 2, 2, 2);
  return done(img); };

// ---------------------------------------------------------------- a shackle pier: tether rings at three heights
const shacklePier = (img) => {
  const W = 30, H = 120, FY = H - 1, X0 = 3, X1 = 27;
  // the shaft: 8 px courses, one stone across, then two with the joint wandering; the east arris lit, the west in shade
  for (let c = 0, y = 104; y >= 8; c++, y -= 8) { const parts = c % 2 ? [[X0, 24]] : (c % 4 ? [[X0, 11], [X0 + 11, 13]] : [[X0, 14], [X0 + 14, 10]]);
    for (const [x, w] of parts) block(img, x, y, w, 8, St, 3 + (hash(c, x, 3) > 0.72 ? 1 : hash(c, x, 3) < 0.3 ? -1 : 0), { hi: 1 }); }
  for (let y = 8; y < 112; y++) { shift(img, X1 - 1, y, St, 1); shift(img, X0, y, St, -1); }
  // cap: an abacus and a chamfer beneath it facing down; plinth: a chamfered slab on the floor
  block(img, 0, 0, W, 5, St, 4, { hi: 2 }); for (let j = 0; j < 3; j++) for (let x = 1 + j; x < W - 1 - j; x++) img.px(x, 5 + j, idx(St, x > W - 4 - j ? 3 : 2));
  slab(img, 0, 112, W, 8, 3); vl(img, 14, 114, 5, St[1]);
  // the stone rubbed smooth round the belt ring and below it, where the chained sat against it
  for (const [x, y, w] of [[18, 88, 4], [20, 87, 3], [6, 95, 3], [19, 99, 4], [8, 102, 3]]) hl(img, x, y, w, St[5]);
  // the rings: an eye leaded into a plate, the ring hung from it; a rust tear from each eye down the stone
  const ring = (y, r = 4) => { rc(img, 12, y - 2, 6, 5, LEAD[1]); hl(img, 12, y - 2, 6, LEAD[3]); vl(img, 17, y - 1, 4, LEAD[2]); tear(img, 13, y + 3, 7); tear(img, 17, y + 4, 5);
    ringI(img, 15, y, 0.6, 2, I, 4); ringI(img, 15, y + 1 + r, r - 1.8, r, I, 3); };
  ring(37); ring(81); ring(105);
  // a wrist cuff on the top ring, on four links
  links(img, 15, 46, 15, 52, I); ringI(img, 15, 56, 1.6, 3.6, I, 3); img.px(17, 54, I[5]); img.px(13, 58, I[1]);
  // a chain from the foot ring to an open leg iron on the floor
  links(img, 16, 111, 22, 117, I, { sag: 1 }); ringI(img, 25, 116, 1.8, 3.6, I, 3, { a0: -Math.PI, a1: -0.8 }); ringI(img, 25, 116, 1.8, 3.6, I, 3, { a0: 0.8, a1: Math.PI }); img.px(22, 116, I[5]);
  rustD(img, [[23, 113, 2, 1], [27, 117, 2, 2]]);
  moss(img, 0, 112, 5, 4, 2); moss(img, 26, 112, 4, 9, 2); wet(img, 5, 64, 12, St, 1); wet(img, 24, 20, 9, St, 1);
  return done(img); };

// ---------------------------------------------------------------- a cell-brick pier with a band of bone mortar
const boneBandPier = (img) => {
  const W = 30, H = 116, FY = H - 1, X0 = 3, X1 = 27, BONE = [DP[2], DP[4], Bn[0], Bn[1]];     // bone never brighter than the stone round it
  // brick in 8 px courses, Flemish bond turned on the pier (a header at one arris, a stretcher at the other), hall-plum, mortar dark
  const bricks = (y0, y1, c0) => { for (let c = c0, y = y1 - 8; y >= y0; c++, y -= 8) { rc(img, X0, y, 24, 8, HL[1]); const parts = c % 2 ? [[X0, 16], [X0 + 16, 8]] : [[X0, 8], [X0 + 8, 16]];
    for (const [x, w] of parts) { const v = hash(c, x, 23), b = v < 0.18 ? 2 : v > 0.82 ? 4 : 3; block(img, x + (x === X0 ? 0 : 1), y + 1, w - (x === X0 ? 1 : 1), 7, HL, b, { hi: 2 }); } } };
  bricks(12, 44, 0); bricks(60, 100, 1);
  for (let y = 12; y < 100; y++) { shift(img, X1 - 1, y, HL, 1); shift(img, X0, y, HL, -1); }
  // rising damp in the lowest courses, salts dried pale along its crest
  for (let y = 82; y < 100; y++) for (let x = X0; x < X1; x++) if (y > 86 + (hash(x >> 2, 2, 9) > 0.5 ? 2 : 0)) shift(img, x, y, HL, -1);
  for (const [x, w] of [[4, 3], [10, 2], [16, 4], [23, 2]]) { const y = 86 + (hash(x >> 2, 2, 9) > 0.5 ? 2 : 0); hl(img, x, y, w, LIME[0]); if (w > 2) img.px(x + 1, y - 1, LIME[1]); }
  // the band: a stone string course above and below, between them long bones laid ends-out in two staggered rows and a skull at
  // the middle, all in black mortar
  for (const y of [44, 57]) { block(img, X0 - 1, y, 26, 3, St, 3, { hi: 2 }); }
  rc(img, X0, 47, 24, 10, DP[0]);
  const end = (x, y, kind) => { // a bone end: 'h' a ball head, 'k' a knuckle (two condyles)
    const rows = kind === 'h' ? ['.LLL.', 'LxxxS', 'LxkxS', '.xxs.'] : ['LL.LL', 'xxLxS', 'xxxxS', '.kxs.'];
    rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = { L: BONE[3], x: BONE[2], k: BONE[0], S: BONE[1], s: BONE[1] }[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } }); };
  for (const [x, k] of [[X0, 'k'], [X0 + 5, 'h'], [X0 + 15, 'h'], [X0 + 19, 'k']]) end(x, 47, k);
  for (const [x, k] of [[X0 + 2, 'h'], [X0 + 17, 'k']]) end(x, 52, k);
  skl(img, X0 + 8, 48, 0, BONE, 2);
  // stone base and plinth; the cap: an abacus, a rolled moulding, a fillet
  block(img, 1, 100, 28, 8, St, 3, { hi: 2 }); vl(img, 15, 101, 7, St[1]); slab(img, 0, 108, W, 8, 3); vl(img, 9, 110, 5, St[1]);
  block(img, 0, 0, W, 6, St, 4, { hi: 2 }); for (let j = 0; j < 3; j++) for (let x = 1; x < W - 1; x++) img.px(x, 6 + j, idx(St, (j === 0 ? 4 : j === 1 ? 3 : 1) + (x > W - 4 ? 1 : x < 3 ? -1 : 0)));
  block(img, 2, 9, 26, 3, St, 3, { hi: 1 });
  moss(img, 0, 108, 6, 2, 2); wet(img, 26, 60, 10, HL, 1);
  for (let x = 0; x < W; x++) if (img.a(x, FY)) img.px(x, FY, DP[1]);
  return done(img); };

// ---------------------------------------------------------------- the gaol torch
// a pitch-wrapped head painted row by row along a leaning haft (the head leans with it): cords, running pitch, a charred crown
function leanHead(img, x0, y0, w, h, lean) { for (let j = 0; j < h; j++) { const v = j / h, hw = w / 2 * (v < 0.12 ? 0.72 : v < 0.25 ? 0.9 : v > 0.9 ? 0.5 : v > 0.78 ? 0.75 : 1), cx = x0 + (h - j) * lean;
  for (let i = Math.floor(cx - hw); i < Math.ceil(cx + hw); i++) { const u = (i + 0.5 - (cx - hw)) / (2 * hw); let c = Dt[1 + (u > 0.6 ? 1 : 0) + (u > 0.85 ? 1 : 0)];
    if (j < 2) c = Dt[3]; else if ((j === 4 || j === 8 || j === 11) && j < h - 1) c = Rg[u > 0.55 ? 2 : 1]; if (j >= h - 2 && u < 0.5) c = Dt[0]; img.px(i, y0 + j, c); } } }
const gaolTorch = (img) => {
  // the back strap, spiked into the joints above and below, two nails through it
  const s = new Shape(26, 44); s.poly([[2, 5], [5, 5], [4.5, 0], [3.5, 0]], 1); s.rect(2, 5, 4, 34, 1); s.poly([[2, 39], [6, 39], [4.5, 44], [3.5, 44]], 1);
  render(img, s, { 1: box(I, 3, { hi: 1 }) }); rv(img, 3, 8); rv(img, 3, 34); vl(img, 5, 6, 32, I[4]);
  // the arm: a square bar twisted (a twist reads as diagonal light along it), a brace under it
  for (let x = 6; x < 17; x++) { const k = x % 4; img.px(x, 31, k < 2 ? I[5 - k] : I[3]); img.px(x, 32, k === 1 || k === 2 ? I[4] : I[2]); img.px(x, 33, k >= 2 ? I[3] : I[1]); }
  // the drip pan on the arm's end, pitch lumped in it; a stem up from it to the ring collar that holds the haft at its lean
  for (let x = 9; x < 19; x++) img.px(x, 28, x > 15 ? I[5] : I[4]); for (let x = 10; x < 18; x++) img.px(x, 29, x > 15 ? I[4] : I[3]); for (let x = 11; x < 17; x++) img.px(x, 30, I[2]);
  for (let y = 21; y < 28; y++) { img.px(18, y, I[3]); img.px(19, y, I[4]); }
  rod(img, 13, 28, 16.5, 16, Wd, 2, 3);
  hl(img, 13, 20, 7, I[4]); hl(img, 13, 21, 7, I[2]); img.px(19, 20, I[5]); img.px(12, 21, I[2]);
  rc(img, 12, 27, 3, 1, Dt[0]); img.px(16, 27, Dt[1]);
  // the head, and pitch run down the haft's lit side
  leanHead(img, 16.6, 2, 8, 14, 0.25); img.px(19, 16, Dt[1]); img.px(19, 17, Dt[1]); img.px(18, 18, Dt[0]);
  return { img: done(img), flames: [[20, 3]] }; };

// ---------------------------------------------------------------- the guard's lantern
const guardLantern = (img) => {
  // a hanger bar spiked into the joints, a hook arm at its head, a stay at its foot that keeps the lantern from swinging
  const s = new Shape(22, 48); s.poly([[1, 4], [4, 4], [3, 0], [2, 0]], 1); s.rect(1, 4, 3, 39, 1); s.poly([[1, 43], [4, 43], [3, 48], [2, 48]], 1);
  s.rect(4, 3, 11, 2, 2); s.rect(13, 3, 2, 5, 2); s.rect(4, 41, 9, 2, 2);
  render(img, s, { 1: box(I, 2, { hi: 1 }), 2: box(I, 3, { hi: 1 }) }); rv(img, 1, 6); rv(img, 1, 38);
  // the bail ring on the hook; the conical pierced roof
  ringI(img, 14, 10, 1.2, 3, I, 4);
  const L = new Shape(22, 48); L.poly([[13, 12], [15, 12], [21, 19], [7, 19]], 1); L.rect(8, 19, 12, 16, 2); L.rect(7, 35, 14, 2, 3); L.poly([[10, 37], [18, 37], [15, 40], [13, 40]], 3);
  render(img, L, { 1: box(I, 3, { hi: 1, rt: 1 }), 2: cyl(I, 2), 3: box(I, 3, { hi: 1 }) });
  for (const x of [11, 16]) { img.px(x, 16, DP[0]); img.px(x + 1, 16, DP[0]); } img.px(14, 14, DP[0]); img.px(14, 15, DP[0]);   // piercings in the roof
  for (let x = 7; x < 21; x++) img.px(x, 19, I[4]);
  // the body pierced with slots, the light through them dim; the horn-paned door with its frame, hinge and latch
  for (const x of [9, 18]) for (const y of [21, 26, 31]) { img.px(x, y, HL[2]); img.px(x, y + 1, HL[2]); img.px(x, y + 2, HL[1]); }
  block(img, 11, 20, 6, 14, I, 3, { hi: 1 });
  for (let y = 22; y < 32; y++) for (let x = 12; x < 16; x++) img.px(x, y, HL[y < 24 ? 4 : x > 13 ? 3 : 2]);
  hl(img, 12, 26, 4, I[2]); img.px(15, 22, HL[5]); img.px(15, 23, HL[5]);
  img.px(10, 22, I[4]); img.px(10, 30, I[4]); img.px(17, 26, I[5]); img.px(17, 27, I[2]);
  // the stay's loop round the finial
  ringI(img, 14, 41.5, 0.8, 2.4, I, 3);
  return { img: done(img), flames: [[13, 25]] }; };

export const ITEMS = [
  D('ex_hewn_pillar', 'Pillar of living rock left in a cut gallery: flared, pick-dressed, bedded, a sooted lamp niche, its number struck in', 'floor', 40, 128, hewnPillar),
  D('ex_oak_prop', 'Oak prop shoring a cracked roof: head-tree and wedges, split post bound with iron straps, sole plate and folding wedges', 'floor', 44, 128, oakProp),
  D('ex_shackle_pier', 'Ashlar pier with tether rings at ankle, belt and raised-hand height, a wrist cuff, a chain and open leg iron', 'floor', 30, 120, shacklePier),
  D('ex_bone_band_pier', 'Cell-brick pier on a stone base with a band of bones laid in black mortar and a stone cap', 'floor', 30, 116, boneBandPier),
  D('ex_gaol_torch', 'Gaol torch: spiked back strap, twisted arm, drip pan and a ring collar holding the haft at a lean', 'wall', 26, 44, gaolTorch),
  D('ex_guard_lantern', 'Guard\'s pierced iron lantern on a hanger bar: conical roof, slotted body, horn-paned door, a stay', 'wall', 22, 48, guardLantern),
];
