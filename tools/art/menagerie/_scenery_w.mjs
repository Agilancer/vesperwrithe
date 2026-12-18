// The Menagerie scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px as baked, what it is and why it belongs). Wall pieces hang at the default mount (foot 48 px over the floor).
// wall (sw_, fixed to the back wall; no side over 72)
//  sw_name_board     Keepers' board of names    56x57  an oak board on two chains from wall staples, a low round-topped crest with a round bronze plate; painted
//                                                       name slats hung on pegs, each with a beast's mark and worn strokes: one gone (a clean ghost and a bare
//                                                       peg), one fallen to hang by a corner, one struck through; raked by three claws
//  sw_fresco_beast   Fresco: the elephant      65x45  a broken patch of the old hall's fresco: an elephant in a red saddle-cloth striding on an ochre ground
//                                                       under a palm, red and blue border bands, lime losses to the brown render, craquelure, claw-raked
//  sw_feed_slate     Feeding slate             30x53  a slate in a mitred oak frame on a cord from a nail: a chalked clock at the feeding hour, a fish,
//                                                       a bone and a haunch with their tallies, wiped smears; the chalk stub on its string
//  sw_lead_board     Rail of leads             56x52  an oak rail on holdfasts, four forged hooks: a coiled leather lunge line, a chain lead with its hand
//                                                       loop and snap, a rope slip-lead, and the elephant keeper's goad (ankus) laid across two hooks
//  sw_swing_lamp     Lamp on a swing arm       39x54  a wall strap with two gudgeons, a gallows arm that swings on them (stile, arm, brace, a C-scroll),
//                                                       a horn-paned stable lantern on an S-hook, burning (flame 78 over the floor at the default mount)
//  sw_chimera_shield Shield of the Chimera     45x55  a planked heater shield on its guige from a wall peg, iron-rimmed and nailed, the Chimera painted in
//                                                       dull red on ochre: the area's one Chimera (_bgobj_kit), big, with a clear field round it
//  sw_hoop_pegs      The tamer's hoops         65x44  an oak rail with two turned pegs: a ribbon hoop wrapped in red and ochre with a loose end, and a
//                                                       paper hoop burst through, its torn skin and a painted band left round the rim
// (the rest of the wall pieces are in _scenery_x; the ceiling pieces in _scenery_y; the front-layer pieces in _scenery_z, each with its roster)
import { mk, item, over, block, bar, bolt, nail, rustRun, ring, link, chain, hook, path, rope, twine, pole, plank, board, solid, segD, circD, ellD, boxD, polyD, claws, scrawl,
  flameStub, bell, step, shade, H, idx, cl, lerp, LX, LY, GS, LS, I, RU, WD, BK, DP, BZ, VG, FL, ST, PA, RB, GM, FC, DT, LE, BT, CP, CPP, GD, GLs, GG, CR, LM, SN, RG, GR, LF, EA, BN, SH, FB, MB } from './_scenery_kit2.mjs';
import { vnoise } from '../px.mjs';
import { chimera, CR as CHR } from './_bgobj_kit.mjs';

// ------------------------------------------------------------ sw_name_board
// the keepers' board: which beast is in which house. An oak board of three planks under a moulded top rail and a low crest,
// hung on two short chains from wall staples, a low round-topped crest with a round bronze plate over its rail. Painted slats hang on iron pegs in two columns, each with the beast's mark (lion, elephant, bear,
// serpent) and a name in worn strokes; one slat gone (the oak under it unweathered, its bare peg), one fallen off its west peg to hang by its east
// corner below the board, the serpent's struck through (the beast is dead). Three claws have raked the east side.
const MARKS = {
  lion: ['.###.', '##.##', '#...#', '.###.'], bird: ['#...#', '##.##', '.#.#.', '..#..'], snake: ['.##..', '#....', '.##..', '...#.', '.##..'],
  bear: ['.##..', '####.', '#####', '#.#.#'], ele: ['.###.', '#####', '##.##', '#..#.'] };
const nameBoard = () => mk(58, 58, (img) => { const bx0 = 4, bx1 = 53, by1 = 40;
  // the staples in the wall and their chains to eyes in the top rail
  for (const sx of [10, 46]) { block(img, sx - 1, 0, 4, 2, I, 2, { hi: 1 }); img.px(sx, 2, I[1]); img.px(sx + 1, 2, I[3]); chain(img, sx + 1, 2, 12, { s: 5, b: 3, ph: 1 }); }
  // the crest: a low segmental board over the rail, lit along its curve, shaded to the west, a round bronze plate let into its middle
  for (let x = 18; x <= 39; x++) { const u = (x + 0.5 - 28.5) / 11, h = Math.round(5.6 * Math.sqrt(Math.max(0, 1 - u * u))); if (h < 1) continue;
    for (let j = 0; j < h; j++) { const y = 10 - j, top = j === h - 1; img.px(x, y, top ? WD[4] : x === 18 ? WD[1] : x === 39 ? WD[4] : x < 24 ? WD[2] : WD[3]); } }
  for (let y = 5; y <= 9; y++) for (let x = 26; x <= 30; x++) { const d = Math.hypot(x + 0.5 - 28.5, y + 0.5 - 7.5); if (d > 2.6) continue; const e = (x + 0.5 - 28.5) * 0.6 - (y + 0.5 - 7.5) * 0.8;
    img.px(x, y, d > 1.7 ? (e > 0.3 ? BZ[4] : BZ[1]) : e > 0.6 ? BZ[4] : BZ[3]); }
  // the top rail: lit fillet, cyma, dark quirk; the ends cut back
  for (let x = bx0 - 2; x <= bx1 + 2; x++) { const e = x === bx0 - 2 || x === bx1 + 2; img.px(x, 11, e ? WD[3] : WD[4]); img.px(x, 12, x > bx1 - 4 ? WD[4] : WD[3]); img.px(x, 13, WD[1]); }
  // three planks, the joints dark, the stiles lit east and dark west, the bottom rail
  board(img, bx0, 14, bx1 - bx0 + 1, 9, WD, 2, { seed: 4, ends: false }); board(img, bx0, 23, bx1 - bx0 + 1, 9, WD, 2, { seed: 7, ends: false }); board(img, bx0, 32, bx1 - bx0 + 1, 9, WD, 2, { seed: 9, ends: false });
  for (let y = 14; y <= by1; y++) { img.px(bx0, y, WD[1]); img.px(bx1, y, WD[3]); }
  for (let x = bx0 - 1; x <= bx1 + 1; x++) { img.px(x, by1 + 1, WD[3]); img.px(x, by1 + 2, WD[1]); }
  // the slats, each on its peg: painted ochre, a lit top and east edge, the mark in dull red, a name in worn strokes
  const slat = (x, y, mark, seed, o = {}) => { const w = 21, h = 7; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = j === 0 || i === w - 1, d = j === h - 1 || i === 0; img.px(x + i, y + j, e ? RB[3] : d ? RB[1] : RB[2]); }
    for (let k = 0; k < 2; k++) { const px = x + 9 + Math.floor(H(seed, k, 3) * 9), py = y + 1 + Math.floor(H(seed, k, 4) * 4); img.px(px, py, RB[1]); img.px(px + 1, py, RB[1]); }
    MARKS[mark].forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') img.px(x + 2 + i, y + 1 + j, j === 0 ? CP[2] : CP[1]); });
    scrawl(img, x + 9, y + 3, 10, DT[1], seed, { wear: 0.18 }); nail(img, x + 10, y - 1);
    if (o.struck) for (let k = 0; k < 17; k++) { img.px(x + 2 + k, y + 1 + Math.floor(k * 5 / 17), DP[1]); img.px(x + 2 + k, y + 5 - Math.floor(k * 5 / 17), DP[1]); } };
  slat(6, 16, 'lion', 1); slat(6, 25, 'ele', 3); slat(30, 25, 'bear', 5); slat(6, 34, 'snake', 7, { struck: true });
  // the slat that is gone: the oak under it a step paler (unweathered), its bare peg
  for (let j = 0; j < 7; j++) for (let i = 0; i < 21; i++) { const X = 30 + i, Y = 16 + j; img.px(X, Y, step(img.get(X, Y), 1)); }
  nail(img, 40, 15);
  // the slat fallen off its west peg, hanging by its east corner from the peg below the board (rasterised at its angle), a bird on it
  const pv = [42, 34], ang = 1.92, L = 21, P = plank(img, pv[0], pv[1], pv[0] + Math.cos(ang) * L, pv[1] + Math.sin(ang) * L, 7, RB, 2, { seed: 13, tone: (s, a, t) => (a > 6 ? 3 : a < 1 ? 1 : t) });
  for (let s = 9; s < 19; s++) { if (H(s, 1, 4) < 0.22) continue; const X = Math.round(pv[0] + P.tx * s + P.nx * 3.5), Y = Math.round(pv[1] + P.ty * s + P.ny * 3.5); img.px(X, Y, DT[1]); }
  for (const [s, a] of [[3, 2], [4, 3], [5, 3], [3, 4], [6, 2], [6, 4]]) { const X = Math.round(pv[0] + P.tx * s + P.nx * a), Y = Math.round(pv[1] + P.ty * s + P.ny * a); img.px(X, Y, CP[1]); }
  nail(img, pv[0] - 1, pv[1] - 1);
  // the claws: three furrows raked down across the east side
  claws(img, 47, 18, 1.85, 17, 3, 3, { seed: 3 });
  return []; });

// ------------------------------------------------------------ sw_fresco_beast
// a broken patch of the fresco that ran round the old hall: on an ochre ground between a red band and a dado band, an elephant in a red saddle-cloth
// strides west under a palm; the lime has fallen away round it and in two holes to the brown render beneath, the paint is crazed, and a beast has
// raked it. Painted flat over a brown sinopia line, as a fresco is: the elephant a dark grey-blue on the pale ground, lit a step along its back
const frescoBeast = () => mk(68, 48, (img) => {
  const W = 68, Hh = 48, cx0 = 33.5, cy0 = 23.5;
  // the patch's outline: a squared blob whose edge wanders and breaks deeper in two bites (north-east and south-west)
  const rad = (th) => { const c = Math.cos(th), s = Math.sin(th), a = 31, b = 21, r0 = 1 / Math.pow(Math.pow(Math.abs(c) / a, 5) + Math.pow(Math.abs(s) / b, 5), 1 / 5);
    let r = r0 * (0.93 + 0.1 * vnoise(th * 3.1 + 7, 2, 5)) - (H(Math.floor((th + 4) * 9), 3, 7) > 0.72 ? 1.3 : 0);
    const bite = (t0, w, d) => { const dt = Math.atan2(Math.sin(th - t0), Math.cos(th - t0)); if (Math.abs(dt) < w) r -= d * Math.cos(dt / w * Math.PI / 2); }; bite(-0.55, 0.32, 7); bite(2.55, 0.28, 6); bite(1.3, 0.12, 2.5); return r; };
  const inP = (x, y) => { const dx = x + 0.5 - cx0, dy = y + 0.5 - cy0; return Math.hypot(dx, dy) < rad(Math.atan2(dy, dx)); };
  const losses = [[50, 30, 3.8, 2.8], [13, 18, 2.4, 3.0]], lost = (x, y) => losses.some(([cx, cy, rx, ry]) => ellD(x + 0.5 + (H(x, y, 9) - 0.5) * 1.2, y + 0.5, cx, cy, rx, ry) < 0);
  // the ground: ochre, better kept in the middle, browned by damp in drifts, never an even wash
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!inP(x, y)) continue; const n = vnoise(x / 8, y / 6, 3), m = vnoise(x / 3, y / 3, 8); let c = n > 0.42 ? RB[3] : RB[2]; if (n < 0.22 || (c === RB[2] && m > 0.82)) c = RB[1]; img.px(x, y, c); }
  // the bands: a red band with a running wave over, a dado band of red-brown dentils under, each between fine pale fillets
  for (let x = 0; x < W; x++) { for (let y = 5; y <= 9; y++) { if (!img.a(x, y)) continue; img.px(x, y, y === 5 || y === 9 ? PA[2] : (y === 7 && x % 6 < 2) || (y === 6 && x % 6 === 2) || (y === 8 && x % 6 === 5) ? RB[3] : CP[1]); }
    for (let y = 37; y <= 41; y++) { if (!img.a(x, y)) continue; img.px(x, y, y === 37 ? PA[2] : y === 41 ? RB[1] : (x % 5 < 3 && y > 37 && y < 41) ? DT[2] : CP[1]); } }
  // the ground line: tufts of green earth
  for (const gx of [11, 15, 26, 43, 47]) { img.px(gx, 36, GR[2]); img.px(gx + 1, 35, GR[2]); img.px(gx + 2, 36, GR[1]); }
  // the palm: a ringed trunk leaning up from the dado; fronds from the crown, each tapering, bending more toward its tip, leaflets hung under them
  rope(img, [[57, 36.5], [57.5, 29], [56.5, 21], [54.5, 14.5]], { w: 2, R: WD, b: 2, lay: 3 });
  const crown = [54.5, 14]; for (const [dx, dy, lift] of [[-11, 5, 3.5], [-7, -2, 2.5], [2, -5, 1.5], [9, 1, 3], [6, 7, 2], [-4, 8, 1.5], [-1, -6, 0.5]]) { const P = path([crown, [crown[0] + dx * 0.45, crown[1] + dy * 0.45 - lift], [crown[0] + dx * 0.8, crown[1] + dy * 0.8 - lift * 0.4], [crown[0] + dx, crown[1] + dy + 1]], 0.4);
    P.forEach(([x, y], i) => { const X = Math.round(x), Y = Math.round(y), v = i / P.length; img.px(X, Y, v < 0.5 ? GR[3] : GR[2]); if (v < 0.3) img.px(X, Y + 1, GR[2]); if (i % 3 === 1 && v > 0.15 && v < 0.85) img.px(X, Y + 1, GR[2]); if (i % 6 === 4 && v > 0.25 && v < 0.8) img.px(X, Y + 2, LF[3]); }); }
  for (const [x, y] of [[54, 13], [55, 13], [54, 14], [55, 14]]) img.px(x, y, WD[2]);
  // the elephant striding west: body, the domed head, the near ear over the neck, the trunk hanging to a curl, four column legs (the far pair darker)
  const ex = 30, ey = 22.5;
  const body = (X, Y) => ellD(X, Y, ex, ey, 12.5, 7.6), headD = (X, Y) => Math.min(circD(X, Y, ex - 12.5, ey - 3.2, 5.4), circD(X, Y, ex - 13.5, ey - 6.6, 2.6)), ear = (X, Y) => ellD(X, Y, ex - 9.2, ey - 1.6, 3.8, 5.2);
  const tP = path([[ex - 16.5, ey - 1.5], [ex - 18, ey + 3.5], [ex - 18.2, ey + 8], [ex - 19.6, ey + 11], [ex - 21.4, ey + 10.2]], 0.5), trunkD = (X, Y) => { let d = 9; tP.forEach(([px, py], i) => { d = Math.min(d, Math.hypot(X - px, Y - py) - (2.2 - 1.3 * i / tP.length)); }); return d; };
  const leg = (x0, X, Y) => Math.min(boxD(X, Y, x0, ey + 2, x0 + 4, ey + 12.3) - 0.3, boxD(X, Y, x0 - 0.5, ey + 11.3, x0 + 4.5, ey + 12.6) - 0.2);
  const near = (X, Y) => Math.min(body(X, Y), headD(X, Y), trunkD(X, Y), leg(ex - 10, X, Y), leg(ex + 5, X, Y)), far = (X, Y) => Math.min(leg(ex - 6.5, X, Y), leg(ex + 8.5, X, Y));
  for (let y = 8; y < 37; y++) for (let x = 4; x < 48; x++) { const X = x + 0.5, Y = y + 0.5; if (!img.a(x, y)) continue; const dn = near(X, Y), df = far(X, Y);
    if (dn <= 0) { const rim = dn > -0.9; let c = rim ? DT[1] : SN[3]; if (!rim && (body(X, Y) < 0 || headD(X, Y) < 0) && near(X + 0.6, Y - 1.6) > -0.2) c = SN[4]; if (!rim && body(X, Y) < 0 && Y > ey + 4.8) c = SN[2]; img.px(x, y, c); }
    else if (df <= 0) img.px(x, y, df > -0.9 ? DT[1] : SN[2]); }
  for (let y = 10; y < 30; y++) for (let x = 12; x < 28; x++) { const X = x + 0.5, Y = y + 0.5, d = ear(X, Y); if (d <= 0) img.px(x, y, d > -0.9 ? DT[1] : (X > ex - 9.2 && Y < ey + 1) ? SN[3] : SN[2]); }
  // the saddle-cloth draped over the back: red, an ochre border, a fringe
  for (let y = 13; y <= 28; y++) for (let x = ex - 4; x <= ex + 6; x++) { const X = x + 0.5, Y = y + 0.5; if (body(X, Y) > -1.0 || Y > ey + 5.2 + (x % 3 === 0 ? 0.6 : 0)) continue; const bord = Y > ey + 4 || x === ex - 4 || x === ex + 6; img.px(x, y, bord ? RB[3] : (Y < ey - 4.5 || x === ex + 5) ? CP[2] : CP[1]); }
  for (let x = ex - 4; x <= ex + 6; x += 2) img.px(x, ey + 6, RB[3]);
  // tusk, eye, toenails, the tail
  for (const [x, y, c] of [[ex - 16, ey + 1, LM[1]], [ex - 17, ey + 2, LM[1]], [ex - 18, ey + 2, LM[0]], [ex - 14, ey - 5, DP[0]], [ex - 13, ey - 5, DT[1]]]) img.px(x, y, c);
  for (const lx of [ex - 10, ex + 5]) for (const dx of [0, 2]) img.px(lx + dx, ey + 12, LM[0]);
  for (let k = 0; k < 7; k++) img.px(ex + 12 + (k > 2 ? 1 : 0), ey - 2 + k, DT[1]); img.px(ex + 13, ey + 5, SN[2]); img.px(ex + 14, ey + 5, SN[2]);
  // a bird flying over the palm
  for (const [x, y] of [[44, 12], [45, 13], [46, 13], [47, 12], [48, 11]]) img.px(x, y, DT[1]);
  // craquelure: a few fine cracks wandering, joined
  for (const [x0, y0, n, s] of [[22, 10, 8, 1], [40, 29, 7, 2], [9, 27, 6, 3]]) { let x = x0, y = y0; for (let k = 0; k < n; k++) { over(img, x, y, step(img.get(x, y), -1)); x += H(k, s, 1) > 0.5 ? 1 : 0; y += 1; if (H(k, s, 2) > 0.7) x -= 1; } }
  // the holes: the brown render with grit, a lit lime lip on the edge facing the light, a shadow on the other
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!img.a(x, y) || !lost(x, y)) continue; img.px(x, y, H(x >> 1, y >> 1, 5) > 0.7 ? LS[3] : LS[2]); }
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!img.a(x, y) || !lost(x, y)) continue; if (!lost(x, y + 1) || !lost(x - 1, y)) img.px(x, y, PA[2]); else if (!lost(x, y - 1) || !lost(x + 1, y)) img.px(x, y, DT[1]); }
  // the patch's own broken edge: the lime's thickness lit along the top and east, dark along the foot and west
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!img.a(x, y)) continue; if (!img.a(x, y - 1) || !img.a(x + 1, y)) img.px(x, y, PA[2]); else if (!img.a(x, y + 1) || !img.a(x - 1, y)) img.px(x, y, RB[1]); }
  // a beast's claws across the elephant's hams and the dado
  claws(img, 40, 25, 1.3, 15, 3, 3, { seed: 5 });
  return []; });

// ------------------------------------------------------------ sw_feed_slate
// the feeding slate: a slate in a mitred oak frame, hung on a cord from a nail. Chalked on it: a clock at the feeding hour, three lines nobody can
// read; under them a fish, a bone and a haunch, each with its tally (the five-bar gate). Old wipings smear the slate; the chalk stub hangs on a string
const feedSlate = () => mk(34, 53, (img) => { const x0 = 3, y0 = 9, x1 = 30, y1 = 43;
  nail(img, 16, 0); twine(img, [[5, y0 + 1], [10.5, 5], [16.5, 1.5]], RG, 2); twine(img, [[16.5, 1.5], [22, 5], [28, y0 + 1]], RG, 2);
  // the frame: lit top rail and east stile, dark foot and west; mitred corners; a recess shadow inside it on the slate
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const dx = Math.min(x - x0, x1 - x), dy = Math.min(y - y0, y1 - y); if (dx > 2 && dy > 2) continue;
    const top = y - y0 <= 2 && dy <= dx, bot = y1 - y <= 2 && dy <= dx, lf = x - x0 <= 2 && dx < dy, rt = x1 - x <= 2 && dx < dy; let c = WD[3];
    if (top) c = y === y0 ? WD[4] : WD[3]; else if (rt) c = x === x1 ? WD[3] : WD[4]; else if (bot) c = y === y1 ? WD[1] : WD[2]; else if (lf) c = x === x0 ? WD[1] : WD[2];
    if ((dx === dy) && dx <= 2) c = WD[1]; img.px(x, y, c); }
  for (const [x, y] of [[x0 + 1, y0 + 1], [x1 - 1, y0 + 1]]) { img.px(x, y, I[3]); }
  // the slate: cool grey-blue, its top row and west column in the frame's shadow, clouds of old wiping
  for (let y = y0 + 3; y <= y1 - 3; y++) for (let x = x0 + 3; x <= x1 - 3; x++) { let c = SN[1]; if (y === y0 + 3 || x === x0 + 3) c = DP[1]; img.px(x, y, c); }
  for (const [cx, cy, w] of [[19, 22, 7], [12, 34, 6], [22, 38, 5], [14, 28, 4]]) for (let j = 0; j < 2; j++) for (let i = 0; i < w; i++) { const X = cx - (w >> 1) + i + j, Y = cy + j; if (H(X, Y, 3) < 0.75) over(img, X, Y, SN[2]); }
  // the clock: a ring of chalk, four hour ticks, the hands at the feeding hour
  const cx = 11.5, cy = 18.5; for (let a = 0; a < 64; a++) { const t = a / 64 * Math.PI * 2, X = Math.round(cx + Math.cos(t) * 4.6 - 0.5), Y = Math.round(cy + Math.sin(t) * 4.6 - 0.5); if (H(a, 1, 7) > 0.15) img.px(X, Y, LM[1]); }
  for (const [x, y] of [[11, 15], [11, 21], [8, 18], [14, 18]]) img.px(x, y, LM[0]);
  for (const [x, y] of [[11, 18], [12, 17], [13, 16], [11, 19], [11, 20]]) img.px(x, y, LM[2]);
  for (let k = 0; k < 3; k++) scrawl(img, 18, 15 + k * 3, 8 - k, LM[1], 21 + k, { wear: 0.3 });
  // the feeds and their tallies: a fish, a bone, a haunch
  const fish = [[0, 1], [1, 0], [2, 0], [3, 0], [1, 2], [2, 2], [3, 2], [4, 1], [5, 0], [5, 2]], boneP = [[0, 0], [0, 2], [1, 1], [2, 1], [3, 1], [4, 1], [5, 0], [5, 2]], haunch = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2], [4, 3], [5, 3], [5, 2]];
  const tally = (x, y, n) => { for (let i = 0; i < n; i++) { const X = x + (i % 5) * 2 + Math.floor(i / 5) * 12; if (i % 5 === 4) { for (let k = 0; k < 9; k++) img.px(X - 8 + k, y + 2 - Math.floor(k / 3), LM[1]); continue; } for (let j = 0; j < 4; j++) if (!(j === 3 && H(i, y, 2) > 0.6)) img.px(X, y + j, LM[1]); } };
  [[fish, 26, 7], [boneP, 31, 4], [haunch, 36, 6]].forEach(([g, y, n], r) => { for (const [dx, dy] of g) img.px(7 + dx, y + dy, LM[r === 1 ? 2 : 1]); tally(15, y, n); });
  // the chalk stub on its string from the frame's foot
  twine(img, [[28, y1], [29, y1 + 3], [28.5, y1 + 6]], RB, 1); for (let j = 0; j < 3; j++) { img.px(28, y1 + 6 + j, LM[1]); img.px(29, y1 + 6 + j, LM[2]); }
  return []; });

// ------------------------------------------------------------ sw_lead_board
// the keepers' rail of leads: an oak rail on two holdfasts, four forged hooks under it. A coiled leather lunge line bound with a turn of itself, its
// tail and snap; a chain lead with a leather hand loop over its hook and a trigger snap; a rope slip-lead with its ring; and laid across two hooks
// the elephant keeper's goad, the ankus: an ash haft bound in leather, a bronze ferrule, a straight point and the hook recurved under it
const leadBoard = () => mk(57, 56, (img) => {
  board(img, 2, 3, 52, 6, WD, 3, { seed: 5 }); for (const x of [2, 53]) for (let y = 3; y <= 8; y++) img.px(x, y, WD[y < 5 ? 3 : 1]);
  for (const x of [5, 49]) { bolt(img, x, 5); rustRun(img, x, 7, 3, 1); }
  const hx = [10, 22, 34, 46]; for (const x of hx) { img.px(x, 9, I[1]); img.px(x + 1, 9, I[2]); hook(img, x, 10, 2, { b: 3 }); }
  // the lunge line: loops hanging from the first hook, the back ones darker, gathered under the hook by two turns of the line, the tail and snap
  const L0 = hx[0] + 2.5; for (const [off, w, d, b] of [[-1.5, 4.5, 24, 2], [1.5, 4, 21, 2], [0, 6, 28, 3], [-0.5, 5, 32, 4]]) { const cy = 17 + d / 2, P = [];
    for (let k = 0; k <= 40; k++) { const t = k / 40 * Math.PI * 2, x = L0 + off + Math.sin(t) * w * (t < Math.PI ? 1 : 0.92), y = cy - Math.cos(t) * d / 2; P.push([x, y]); } rope(img, P, { w: 2, R: LE, b, lay: 99 }); }
  for (let j = 0; j < 3; j++) for (let i = -4; i <= 4; i++) img.px(Math.round(L0) + i, 17 + j, j === 1 ? LE[2] : i > 1 ? LE[4] : LE[3]);
  rope(img, [[L0 + 4, 19], [L0 + 7, 28], [L0 + 7.5, 40], [L0 + 7, 47]], { w: 2, R: LE, b: 3, lay: 99 });
  for (let j = 0; j < 4; j++) { img.px(Math.round(L0) + 7, 48 + j, j === 0 ? BZ[4] : BZ[3]); img.px(Math.round(L0) + 8, 48 + j, j === 3 ? BZ[2] : BZ[5]); } img.px(Math.round(L0) + 9, 50, BZ[3]);
  // the chain lead: a leather hand loop over the second hook down to a ring, the chain, a trigger snap
  const C0 = hx[1] + 3; rope(img, [[C0 - 1, 15], [C0 - 3, 19], [C0 - 1, 23], [C0, 23.5]], { w: 2, R: LE, b: 3, lay: 99 }); rope(img, [[C0 + 1, 15], [C0 + 2.5, 19], [C0 + 1, 23]], { w: 2, R: LE, b: 2, lay: 99 });
  ring(img, C0, 25.5, 0.8, 2.2, I, 3); const ce = chain(img, C0, 27, 45, { s: 5, b: 3 });
  for (let j = 0; j < 6; j++) { img.px(C0 - 1, ce + j, I[j < 2 ? 3 : 2]); img.px(C0, ce + j, I[j < 2 ? 4 : 3]); } img.px(C0 + 1, ce + 3, I[4]); img.px(C0 + 1, ce + 4, I[3]); img.px(C0, ce + 6, I[2]);
  // the rope slip-lead on the third hook: its ring, the noose loop, the tail with a whipped end
  const R0 = hx[2] + 3; ring(img, R0, 21, 0.8, 2.1, I, 3); rope(img, [[R0 - 1, 22], [R0 - 5, 29], [R0 - 4, 38], [R0, 41], [R0 + 3, 36], [R0 + 2, 28], [R0 + 1, 22]], { w: 2, R: RG, b: 3 });
  rope(img, [[R0 + 1, 40], [R0 + 2, 46], [R0 + 1.5, 51]], { w: 2, R: RG, b: 2 }); for (let j = 0; j < 2; j++) { img.px(R0 + 1, 51 + j, RB[3]); img.px(R0 + 2, 51 + j, RB[2]); }
  // the ankus across the third and fourth hooks: haft, leather grip, ferrule, point and recurved hook
  pole(img, 27, 15.5, 49, 15.5, 3, WD, 3); for (let x = 29; x <= 34; x++) { img.px(x, 14, x % 2 ? LE[4] : LE[3]); img.px(x, 15, LE[3]); img.px(x, 16, x % 2 ? LE[2] : LE[3]); }
  img.px(26, 15, WD[1]); img.px(26, 16, WD[1]); for (let y = 14; y <= 17; y++) { img.px(49, y, BZ[y === 14 ? 5 : 3]); img.px(50, y, BZ[y === 14 ? 6 : 4]); }
  for (let x = 51; x <= 55; x++) { img.px(x, 15, I[x < 54 ? 4 : 3]); if (x < 54) img.px(x, 16, I[2]); }
  rope(img, [[51, 17], [51, 19.5], [49.5, 21.5], [47.5, 21]], { w: 2, R: I, b: 3, lay: 99 });
  return []; });

// ------------------------------------------------------------ sw_swing_lamp
// the keeper's lamp on a swing arm, to swing the light over a cage: an iron wall strap with two gudgeons, the arm's frame hung on them (a round stile,
// the arm with its tip scrolled up, a long brace and C-scrolls in the angle), an S-hook at the arm's end, and on it a stable lantern of tinned iron:
// a pierced cone cap and a ring, a horn chimney behind four guard wires, the flame glowing through the horn, a fount under it
const swingLamp = () => mk(42, 56, (img) => {
  block(img, 1, 0, 3, 53, I, 2, { hi: 1 }); for (const y of [3, 26, 49]) bolt(img, 1, y); rustRun(img, 1, 51, 2, 1);
  for (const y of [5, 45]) { block(img, 4, y, 3, 3, I, 2); }
  bar(img, 6, 2, 2, 49, 3); pole(img, 7, 3.5, 33, 3.5, 2, I, 3); rope(img, [[33, 4], [36, 3], [37, 0.8], [35.5, 0.2], [34.8, 1.5]], { w: 1, R: I, b: 4, lay: 99 });
  pole(img, 8, 48, 29, 5, 2, I, 2); rope(img, [[8, 31], [11, 27], [15, 25], [16.5, 27.5], [14.5, 29], [13, 27.5]], { w: 1, R: I, b: 3, lay: 99 }); rope(img, [[8, 13], [10.5, 9], [13, 7], [12.5, 10], [10.8, 10]], { w: 1, R: I, b: 3, lay: 99 });
  // the S-hook and the lantern's ring
  const lx = 28; for (let y = 5; y <= 8; y++) img.px(lx + (y === 5 || y === 8 ? 1 : 0), y, I[y === 5 ? 4 : 3]); ring(img, lx + 0.5, 10.5, 0.8, 2.0, I, 3);
  // the cone cap with its smoke holes, the rim band
  for (let y = 13; y <= 16; y++) { const hw = 1 + (y - 13) * 1.4; for (let x = Math.round(lx - hw); x <= Math.round(lx + hw + 1); x++) { const u = (x - (lx - hw)) / (2 * hw + 1); img.px(x, y, I[u > 0.65 ? 4 : u < 0.25 ? 2 : 3]); } }
  for (const x of [lx - 2, lx + 1, lx + 4]) img.px(x, 15, DP[0]);
  for (let x = lx - 5; x <= lx + 6; x++) { img.px(x, 17, I[x > lx + 2 ? 5 : 4]); img.px(x, 29, I[x > lx + 2 ? 4 : 3]); }
  // the horn chimney: warm where the flame is behind it, dimmer toward its edges and the west; the four guard wires over it
  for (let y = 18; y <= 28; y++) for (let x = lx - 5; x <= lx + 6; x++) { const u = (x - (lx - 5) + 0.5) / 12, d = Math.hypot((x - lx - 0.5) * 0.8, (y - 23.5) * 0.75); let c = d < 2.4 ? GG[2] : d < 4.6 ? GG[1] : GG[0]; if (u < 0.12 || u > 0.92) c = x === lx + 6 ? GG[1] : GG[0]; img.px(x, y, c); }
  for (const x of [lx - 3, lx + 4]) for (let y = 18; y <= 28; y++) img.px(x, y, I[x > lx ? 3 : 2]);
  flameStub(img, lx + 1, 24);
  // the fount and its drip ring
  for (let x = lx - 4; x <= lx + 5; x++) { img.px(x, 30, I[x > lx + 2 ? 3 : 2]); img.px(x, 31, I[2]); } for (let x = lx - 2; x <= lx + 3; x++) img.px(x, 32, I[1]);
  return [[lx + 1, 23]]; });

// ------------------------------------------------------------ sw_chimera_shield
// a show shield of the Dark Lord's beast-house: oak boards under gesso, iron-rimmed and nailed, hung by its leather guige from a peg in the wall;
// on an ochre field, in dull red, the area's one Chimera (the emblem of _bgobj_kit: a lion passant side-on, a goat's head rising from its back, the
// tail an S that rears into a serpent's head), drawn big enough to read and given a clear field round it
const chimeraShield = () => mk(46, 55, (img) => { const cx = 23, top = 8, mid = 34, tip = 53, hw0 = 21.5;
  const hwAt = (y) => (y <= mid ? hw0 : hw0 * Math.pow(Math.max(0, 1 - Math.pow((y - mid) / (tip - mid), 1.7)), 0.62));
  const inS = (x, y) => y >= top && y <= tip && Math.abs(x + 0.5 - cx) <= hwAt(y + 0.5) - 0.2;
  // the peg and the guige
  block(img, cx - 2, 0, 3, 3, I, 2, { hi: 1 }); rope(img, [[cx - 1, 3], [cx - 9, 5.5], [cx - 16, top + 1]], { w: 2, R: LE, b: 3, lay: 99 }); rope(img, [[cx, 3], [cx + 8, 5.5], [cx + 15, top + 1]], { w: 2, R: LE, b: 4, lay: 99 });
  // the field: ochre, a little convex (a step darker toward the west edge and the point)
  for (let y = top; y <= tip; y++) for (let x = 0; x < 46; x++) { if (!inS(x, y)) continue; const u = (x + 0.5 - (cx - hw0)) / (2 * hw0); img.px(x, y, u < 0.16 || (y > tip - 6 && u < 0.4) ? RB[2] : RB[3]); }
  // the charge: the Chimera, flat in three reds with its dark contour
  chimera(img, cx - 0.5, top + 30, 0.62, { R: CHR, b: 2.2, Rc: CHR, mask: (X, Y) => inS(X, Y) });
  // the iron rim, nailed round
  for (let y = top; y <= tip; y++) for (let x = 0; x < 46; x++) { if (!inS(x, y)) continue; const ed = !inS(x - 1, y) || !inS(x + 1, y) || !inS(x, y - 1) || !inS(x, y + 1); if (!ed) continue; const lit = !inS(x, y - 1) || !inS(x + 1, y); img.px(x, y, lit ? I[3] : I[2]); }
  for (const [x, y] of [[cx - 15, top], [cx, top], [cx + 14, top], [cx - 21, top + 14], [cx + 20, top + 14], [cx - 15, top + 34], [cx + 14, top + 34], [cx - 1, tip - 1]]) if (inS(x, y)) img.px(x, y, I[4]);
  return []; });

// ------------------------------------------------------------ sw_hoop_pegs
// the tamer's hoops, hung on two turned pegs in an oak rail: a big hoop of bent ash wrapped spirally in red and ochre ribbon, a loose end of it
// hanging; and a paper hoop the lions were sent through, burst in the middle, its torn skin and a painted red band still round inside the rim
const OC = [RB[0], RB[1], RB[2], RB[3], CR[2]];
const hoopPegs = () => mk(66, 48, (img) => {
  board(img, 2, 5, 62, 8, WD, 2, { seed: 6 }); for (const x of [2, 63]) for (let y = 5; y <= 12; y++) img.px(x, y, WD[y < 7 ? 2 : 1]); for (let x = 3; x < 63; x++) img.px(x, 9, WD[1]); bolt(img, 5, 6); bolt(img, 59, 6); bolt(img, 5, 10); bolt(img, 59, 10);
  // the ribbon hoop: a torus shaded by the light, wrapped: bands running round it at a slant, red and ochre, a dark line where each lap overlaps
  const ax = 19.5, ay = 25.5, ar0 = 14.4, ar1 = 18;
  for (let y = 5; y < 46; y++) for (let x = 0; x < 40; x++) { const dx = x + 0.5 - ax, dy = y + 0.5 - ay, d = Math.hypot(dx, dy); if (d < ar0 || d > ar1) continue;
    const across = (d - (ar0 + ar1) / 2) / ((ar1 - ar0) / 2), nx = dx / d * across, ny = dy / d * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55, off = l > 0.75 ? 1 : l > 0.25 ? 0 : -1;
    const th = Math.atan2(dy, dx), u = th * 9 / Math.PI + across * 0.7, f = u - Math.floor(u), red = ((Math.floor(u) % 2) + 2) % 2 === 0; img.px(x, y, f < 0.12 ? (red ? CP[1] : RB[1]) : red ? idx(CP, 2 + off) : idx(OC, 3 + off)); }
  // the ribbon's loose end out of the wrap at the foot, hanging
  rope(img, [[ax + 3, ay + ar1 - 0.5], [ax + 4.5, ay + ar1 + 2.5], [ax + 3.5, ay + ar1 + 5]], { w: 2, R: CP, b: 2, lay: 99 }); img.px(ax + 3, ay + ar1 + 5.5, CP[1]); img.px(ax + 4, ay + ar1 + 5.5, CP[2]);
  // the paper hoop: the torn skin round inside the rim (wide where it held, torn back in tongues), a red band painted on it, a flap hanging in
  const bx = 47.5, by = 21.5, br0 = 11.6, br1 = 14.2;
  const torn = (th) => 3.4 + 4.6 * vnoise(th * 1.7 + 5, 1, 4) + (H(Math.floor((th + 4) * 5), 2, 6) > 0.6 ? 1.8 : 0) + (Math.cos(th - 2.2) > 0.8 ? 2.5 : 0);
  for (let y = 5; y < 40; y++) for (let x = 30; x < 64; x++) { const dx = x + 0.5 - bx, dy = y + 0.5 - by, d = Math.hypot(dx, dy), th = Math.atan2(dy, dx), tr = torn(th); if (d >= br0 || d < tr) continue;
    const band = d > br0 - 2.2 && d < br0 - 1; let c = band ? CP[1] : PA[2]; if (!band && d < tr + 0.9) c = (dy > 0 || dx < -3) ? PA[1] : PA[3]; else if (!band && d > br0 - 1) c = PA[1]; else if (!band && dx > 2 && dy < -2) c = PA[3]; img.px(x, y, c); }
  for (const [x0, y0, len] of [[42, 14, 5], [51, 25, 4]]) for (let j = 0; j < len; j++) for (let i = 0; i < 3 - (j > len - 2 ? 1 : 0); i++) img.px(x0 + i + (j > 2 ? 1 : 0), y0 + j, i === 2 ? PA[3] : j === len - 1 ? PA[1] : PA[2]);
  ring(img, bx, by, br0, br1, WD, 3);
  for (const th of [-0.4, 2.3]) for (let k = -1; k <= 1; k++) { const t = th + k * 0.09, X = Math.round(bx + Math.cos(t) * 12.9 - 0.5), Y = Math.round(by + Math.sin(t) * 12.9 - 0.5); img.px(X, Y, RG[k === 1 ? 3 : 2]); img.px(X + Math.round(Math.cos(t)), Y + Math.round(Math.sin(t)), RG[2]); }
  // the pegs, turned oak, end-on, each hoop's rim resting on its peg
  for (const [px, py] of [[ax, ay - ar0 + 1.4], [bx, by - br0 + 1.4]]) solid(img, (X, Y) => circD(X, Y, px, py, 2.2), WD, 3, { box: [px - 3, py - 3, px + 3, py + 3], hw: 1.4, crown: 0.7 });
  return []; });

export const ITEMS = [
  item('sw_name_board', "Keepers' board of names", 'wall', nameBoard),
  item('sw_fresco_beast', 'Fresco: the elephant', 'wall', frescoBeast),
  item('sw_feed_slate', 'Feeding slate', 'wall', feedSlate),
  item('sw_lead_board', 'Rail of leads', 'wall', leadBoard),
  item('sw_swing_lamp', 'Lamp on a swing arm', 'wall', swingLamp),
  item('sw_chimera_shield', 'Shield of the Chimera', 'wall', chimeraShield),
  item('sw_hoop_pegs', "The tamer's hoops", 'wall', hoopPegs),
];
