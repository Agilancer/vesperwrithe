// The Castle Approach scenery: CEILING pieces (hung from the top row; the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Every piece hangs from an eye-bolt leaded into the rock of an overhang or a gallery's roof; the engine keeps 96 px clear under them.
import { mk, item, over, shift, Shape, render, block, bar, bolt, rustRun, rustSpot, ring, link, chain, chainS, chainPath, rockEye, path, rope, twine, fray, whip, pole, strand,
  rime, shade, lichen, horns, cloth, thorn, leaf, basalt, H, idx, cl, lerp, cylTone, OL, ST, DP, LS, CP, BL, I, BK, LF, WD, CL, MB, CR, BZ, EA, GR, FL, BN, RG, RB, RU, DT, CY } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sc_storm_lantern
// a guard's storm lantern on a chain from a leaded rock eye: its rain hood is cast like a bell (the castle's device), flaring at the lip; horn panes
// in a round body caged in wires, a fount and a ring under it. Flame in the middle (flames).
const stormLantern = () => mk(22, 68, (img) => {
  const cx = 11, ey = rockEye(img, cx), cy = chain(img, cx, ey, 36, { s: 6, sp: 4 });
  ring(img, cx, cy + 2, 0.9, 2.3, I, 3);
  // the bell hood: a crown loop, the shoulder, the waist, the flared lip
  const prof = [2, 3, 3.5, 3.6, 3.8, 4.2, 5, 6, 7]; prof.forEach((hw, j) => { const y = cy + 5 + j; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1);
    img.px(x, y, BZ[cl(3 + (u > 0.72 ? 2 : u > 0.52 ? 1 : u < 0.2 ? -2 : 0) + (j === 0 ? 1 : 0) - (j === prof.length - 1 ? 1 : 0), 0, 6)]); } });
  const by = cy + 5 + prof.length; for (let x = cx - 7; x <= cx + 7; x++) img.px(x, by, x > cx + 2 ? BZ[2] : BZ[1]);
  // the body: horn panes glowing, darker round the sides, in a cage of four wires and two hoops
  for (let j = 0; j < 12; j++) for (let x = cx - 5; x <= cx + 5; x++) { const dx = Math.abs(x + 0.5 - (cx + 0.5)), dy = j - 6, core = dx <= 1.5 && dy > -4 && dy < 3; let c = core ? LS[6] : dx < 3.5 ? LS[5] : LS[3];
    if (j < 2) c = dx < 3 ? LS[3] : LS[2]; if (!core && H(x >> 1, (by + 1 + j) >> 1, 3) > 0.8) c = dx < 3.5 ? LS[4] : LS[2]; img.px(x, by + 1 + j, c); }
  for (const [x, t] of [[cx - 5, 2], [cx - 2, 3], [cx + 2, 4], [cx + 5, 4]]) for (let j = 0; j < 12; j++) img.px(x, by + 1 + j, I[t]);
  for (const j of [4, 8]) for (let x = cx - 5; x <= cx + 5; x++) img.px(x, by + 1 + j, I[x > cx + 1 ? 4 : 2]);
  img.px(cx, by + 6, FL[4]); img.px(cx, by + 7, FL[3]); img.px(cx + 1, by + 7, FL[2]); img.px(cx, by + 8, FL[1]);
  // the fount and the ring under it
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, by + 13, BZ[x > cx + 2 ? 5 : 3]); img.px(x, by + 14, BZ[x > cx + 2 ? 3 : 1]); }
  for (let j = 0; j < 2; j++) for (let x = cx - 4 + j; x <= cx + 4 - j; x++) img.px(x, by + 15 + j, BZ[x > cx ? 3 : 2]); ring(img, cx, by + 19, 0.8, 2.2, I, 3);
  rustSpot(img, cx - 1, 14);
  return [[cx, by + 7]]; });

// ------------------------------------------------------------ sc_ramhorn_hook
// a heavy chain from a rock eye to a barrel swivel and a forged ram's-horn hook: two curved horns off one shank, so a sling can ride either side
const ramhornHook = () => mk(28, 72, (img) => {
  const cx = 14, ey = rockEye(img, cx, 11), cy = chain(img, cx, ey, 44, { s: 8, sp: 6, b: 2 });
  // the swivel: an eye, a barrel, a pin
  ring(img, cx, cy + 2, 1, 2.6, I, 3); block(img, cx - 3, cy + 5, 7, 5, I, 2, { hi: 2 }); img.px(cx, cy + 10, I[3]); img.px(cx - 1, cy + 10, I[1]);
  // the shank and the boss the horns spring from
  for (let y = cy + 11; y < cy + 17; y++) { img.px(cx - 1, y, I[2]); img.px(cx, y, I[3]); img.px(cx + 1, y, I[4]); }
  const by = cy + 18; block(img, cx - 3, by - 1, 7, 5, I, 2, { hi: 2 });
  // the horns: out from the boss, down and round, the points turned up and out
  strand(img, [[cx - 2, by + 2], [cx - 6, by + 5], [cx - 10, by + 4], [cx - 12, by + 0.5], [cx - 11.5, by - 3]], 3.4, 1.2, I, 3, { lit: 1 });
  strand(img, [[cx + 2, by + 2], [cx + 6, by + 5], [cx + 10, by + 4], [cx + 12, by + 0.5], [cx + 11.5, by - 3]], 3.4, 1.2, I, 3, { lit: 1 });
  img.px(cx, by + 4, I[2]); img.px(cx, by + 5, I[1]);
  rustRun(img, cx - 9, by + 4, 3, 1); rustSpot(img, cx + 1, cy + 6); rustRun(img, cx + 1, 22, 4, 1);
  rime(img, 1, 27, { seed: 6, dens: 0.6, only: (x, y) => y > by - 5 });
  return []; });

// ------------------------------------------------------------ sc_gate_standard
// the Gate's standard: black, bordered blood red, the horns large and red on it; hung by cloth tabs on an ash pole with iron ferrules, the pole slung
// level on a bridle of two chains from one rock eye; its swallowtail ragged, the black weathered to brown at the hem
const gateStandard = () => mk(58, 86, (img) => {
  const cx = 29, ey = rockEye(img, cx); ring(img, cx, ey + 1, 1, 2.6, I, 3);
  chainS(img, cx - 2, ey + 3, 5, 21, { s: 5, b: 3 }); chainS(img, cx + 2, ey + 3, 53, 21, { s: 5, b: 3 });
  // the cloth
  const sh = new Shape(58, 86), x0 = 9, x1 = 49, top = 26, bot = 70;
  const tail = (x) => { const u = (x - x0) / (x1 - x0), d = Math.abs(u - 0.5) * 2; return bot + 12 * d - 2 + (H(x, 3, 7) > 0.7 ? -1 : 0) + ((x % 5) === 1 ? 1 : 0); };
  for (let y = top; y < 86; y++) for (let x = x0; x <= x1; x++) { if (y > tail(x)) continue; const bord = x < x0 + 3 || x > x1 - 3 || y > tail(x) - 3 || y < top + 2; sh.set(x, y, bord ? 2 : 1); }
  horns(cx, 33, 'xl', (x, y, ch) => sh.set(x, y, ch === 'f' || ch === 'F' ? 4 : 3));
  const fold = (x, y) => { const v = cl((y - top) / 14, 0, 1), lean = y > 60 ? -(y - 60) * 0.25 : 0;
    return (1 - v) * 0.8 * Math.cos(((x - 11) * 2 * Math.PI) / 8) + v * Math.sin(((x - x0 + lean) * 2 * Math.PI) / 13 + 1.2) + (x > x1 - 2 ? 0.3 : 0) - (x < x0 + 1 ? 0.4 : 0); };
  cloth(img, sh, { 1: { R: BK, b: 2, min: 1, max: 3 }, 2: { R: CP, b: 2, min: 1, max: 3 }, 3: { R: CP, b: 2, min: 1, max: 3 }, 4: { R: CP, b: 3, min: 2, max: 4 } }, fold);
  shade(img, x0, 60, x1 - x0 + 1, 26, 1, (x, y) => sh.get(x, y) === 1 && H(x >> 1, y >> 2, 4) > 0.5);
  for (let x = x0 + 3; x < x1 - 2; x++) { const y = tail(x) - 4; if (sh.get(x, y) === 1 && H(x >> 1, 9, 2) > 0.45) img.px(x, y, RG[1]); }   // the hem weathered brown
  // bolt holes
  for (const [x, y] of [[17, 52], [38, 58]]) { img.px(x, y, OL); img.px(x + 1, y, OL); img.px(x, y + 1, DP[0]); img.px(x - 1, y + 1, BK[3]); img.px(x + 2, y - 1, BK[3]); }
  // the pole, ferrules and horn finials; the cloth tabs over it
  pole(img, 3, 23, 55, 23, 3, WD, 3, { grain: true });
  for (const fx of [4, 52]) block(img, fx, 21, 3, 5, I, 2, { hi: 2 });
  for (const [x, d] of [[2, -1], [56, 1]]) { img.px(x, 23, I[3]); img.px(x + d, 22, I[4]); img.px(x + d, 21, I[3]); img.px(x + d, 24, I[2]); }
  for (let t = 0; t < 6; t++) { const tx = x0 + 1 + t * 7.6; for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) img.px(Math.round(tx) + i, 20 + j, idx(BK, 2 + (i === 3 ? 1 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0))); }
  rime(img, 2, 56, { seed: 5, dens: 0.4, only: (x, y) => y > 18 && y < 24 });
  return []; });

// ------------------------------------------------------------ sc_thorn_roots
// dead thorn roots come through a crack in the overhang, crumbs of earth at its mouth; they hang in forks and loops, a basalt chip wedged in one
// loop, and a strip the wind tore off a banner hanging flat from a fork
const thornRoots = () => mk(58, 66, (img) => {
  for (let x = 12; x <= 46; x++) { img.px(x, 0, DP[0]); if (x > 18 && x < 40) img.px(x, 1, DP[0]); }
  for (const [x, y, w] of [[15, 1, 4], [22, 2, 3], [33, 2, 5], [41, 1, 3]]) for (let j = 0; j < 2; j++) for (let i = 0; i < w - j; i++) img.px(x + i + j, y + j, EA[cl(3 + (i === w - j - 1 ? 1 : 0) - j, 0, 5)]);
  const roots = [[16, -2, 38, 2.4], [20, 1, 56, 3], [24, -1, 30, 1.6], [28, 2, 62, 3.2], [32, -1, 44, 2.2], [36, 2, 52, 2.6], [40, -2, 34, 1.8], [44, 2, 46, 2.2]];
  const P = roots.map(([x, lean, len, w], i) => { const pts = []; for (let k = 0; k <= 8; k++) { const v = k / 8; pts.push([x + lean * v * 3 + Math.sin(v * 5 + i * 2.1) * 2 * v, 1 + len * v]); }
    return strand(img, pts, w, 1, DT, w > 2.5 ? 2 : 1, { lit: 1, tone: (s, L) => (s > L * 0.7 ? -1 : 0) }); });
  // forks off the bigger roots
  P.forEach((Q, i) => { if (roots[i][3] < 2.2) return; const f = Q[Math.floor(Q.length * (0.35 + (i % 3) * 0.12))], d = i % 2 ? 1 : -1; strand(img, [[f[0], f[1]], [f[0] + d * 3, f[1] + 5], [f[0] + d * 4, f[1] + 11]], 1.4, 1, DT, 1); });
  // a loop where two roots twist, a basalt chip caught in it
  rope(img, [[29, 30], [26, 33], [27, 37], [31, 37], [32, 33], [30, 30]], { w: 2, R: DT, b: 2, lay: 99 });
  basalt(img, 27, 32, 5, 5, { dome: 1 });
  // a strip torn off a banner, snagged over a fork and hanging flat: 3 px wide, dark with damp, its foot ragged and notched
  { const f = P[5][Math.floor(P[5].length * 0.5)], rx = Math.round(f[0]) - 1, ry = Math.round(f[1]);
    for (let i = -1; i <= 3; i++) img.px(rx + i, ry - 1, CP[i === 3 ? 2 : i < 1 ? 0 : 1]);                                         // the lap over the root
    for (let j = 0; j < 13; j++) { const sx = rx + (j > 7 ? 1 : 0); for (let i = 0; i < 3; i++) { if (j === 12 && i === 1) continue; if (j === 11 && i === 2) continue;
      img.px(sx + i, ry + j, CP[cl((i === 2 ? 1 : i === 0 ? 0 : 1) - (j > 9 || j === 7 ? 1 : 0) + (j < 2 && i === 2 ? 1 : 0), 0, 2)]); } } }
  return []; });

// ------------------------------------------------------------ sc_hoist_weight
// the cliff hoist's lower block, hung from a rock eye by a shackle: iron cheeks round a sheave, the fall over it; the hook drawn up close under the
// block on the short side and, on the long side, the counterweight: a drum of the crag's own basalt, banded in iron with an eye, the fall bent to it
const hoistWeight = () => mk(34, 98, (img) => {
  const cx = 16, ey = rockEye(img, cx);
  // the shackle and the block's cheek: a rounded iron plate, the sheave pin, the rope over the sheave showing at its crown
  for (let y = ey; y < ey + 4; y++) { img.px(cx - 2, y, I[2]); img.px(cx + 2, y, I[4]); } for (let x = cx - 2; x <= cx + 2; x++) img.px(x, ey + 4, I[3]); bolt(img, cx - 3, ey + 4, I, 3); bolt(img, cx + 2, ey + 4, I, 3);
  const by = ey + 6, sh = new Shape(34, 98); sh.ell(cx + 0.5, by + 9, 7, 9.5, 1); render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 2, rt: 1, lf: 1, lo: 1 } });
  for (let y = by + 3; y <= by + 15; y++) { img.px(cx - 3, y, I[1]); img.px(cx + 4, y, I[3]); }                                  // the cheek's raised rim, a lit east edge
  for (let x = cx - 5; x <= cx + 6; x++) { const y = by + 2 + Math.round(Math.abs(x + 0.5 - (cx + 0.5)) * 0.4); img.px(x, y, RG[3]); img.px(x, y + 1, RG[2]); }
  for (const [y] of [[by + 1], [by + 17]]) { img.px(cx, y, I[4]); img.px(cx + 1, y, I[3]); }
  bolt(img, cx, by + 8, I, 4); for (const [x, y] of [[cx - 4, by + 4], [cx + 4, by + 4], [cx - 4, by + 14], [cx + 4, by + 14]]) bolt(img, x, y, I, 3);
  // the short fall: down out of the west side of the cheek to a whipped eye and the hook, drawn up close
  rope(img, [[cx - 6, by + 10], [cx - 6.5, by + 18], [cx - 6, by + 24]], { w: 2, R: RG, b: 2 }); whip(img, cx - 7, by + 22, 3);
  ring(img, cx - 6, by + 27, 0.8, 2, I, 3);
  for (let j = 0; j < 4; j++) { img.px(cx - 7, by + 29 + j, I[2]); img.px(cx - 6, by + 29 + j, I[4]); }
  rope(img, [[cx - 6.5, by + 33], [cx - 6, by + 35.5], [cx - 3.5, by + 36], [cx - 2, by + 34], [cx - 2.5, by + 32.5]], { w: 2, R: I, b: 3, lay: 99 });
  // the long fall to the counterweight
  rope(img, [[cx + 7, by + 10], [cx + 7.5, by + 30], [cx + 7, by + 52], [cx + 6, by + 62]], { w: 2, R: RG, b: 2 });
  // the bend on the weight's eye and the drum: basalt, domed head, two iron bands, the eye on top
  rope(img, [[cx + 6, by + 61], [cx + 3, by + 63], [cx + 1, by + 66], [cx + 4, by + 67], [cx + 7, by + 64]], { w: 2, R: RG, b: 3 }); fray(img, cx + 8, by + 64, 1, 1, RG, 2);
  ring(img, cx + 2, by + 67, 0.9, 2.3, I, 3);
  const wy = by + 69, wx = cx - 6; basalt(img, wx, wy, 16, 19);
  for (const yy of [wy + 3, wy + 15]) { for (let x = wx - 1; x <= wx + 16; x++) { img.px(x, yy, I[x > wx + 11 ? 4 : 3]); img.px(x, yy + 1, I[1]); } bolt(img, wx + 12, yy, I, 3); }
  lichen(img, wx + 4, wy + 6, 7, 3); rime(img, wx, wx + 15, { seed: 2, dens: 0.6, only: (x, y) => y >= wy && y < wy + 3 });
  rustRun(img, wx + 3, wy + 5, 5, 1); rustRun(img, wx + 13, wy + 17, 2, 1); rustSpot(img, cx - 2, by + 12);
  return []; });

// ------------------------------------------------------------ sc_fire_cresset
// a cresset: an iron fire basket of bent straps with a rim and a pointed foot, hung by three chains from a ring on a short chain from the rock;
// split pine and coals in it, the flame standing out of the rim (flames)
const fireCresset = () => mk(30, 64, (img) => {
  const cx = 15, ey = rockEye(img, cx), cy = chain(img, cx, ey, 24, { s: 6, sp: 4 }); ring(img, cx, cy + 3, 1.3, 3, I, 3);
  const rim = 44;
  // the chains to the rim (the middle one behind, in shade)
  chainS(img, cx, cy + 6, cx, rim - 1, { s: 5, b: 1 }); chainS(img, cx - 2, cy + 6, cx - 9, rim - 1, { s: 5, b: 3 }); chainS(img, cx + 2, cy + 6, cx + 9, rim - 1, { s: 5, b: 3 });
  // the fuel and coals inside the basket
  for (let y = rim + 1; y < rim + 11; y++) { const hw = 8.5 - (y - rim) * 0.6; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const h = H(x >> 1, y >> 1, 4); img.px(x, y, y < rim + 4 ? (h > 0.55 ? FL[1] : FL[0]) : h > 0.75 ? LS[3] : h > 0.4 ? FL[0] : DP[1]); } }
  // the flame out of the rim, and split billets standing in it
  for (const [x, y0, l] of [[cx - 5, rim - 4, 6], [cx + 4, rim - 5, 7]]) for (let j = 0; j < l; j++) { img.px(x, y0 + j, WD[2]); img.px(x + 1, y0 + j, WD[j < 2 ? 4 : 3]); }
  const fl = (bx, h, w) => { for (let j = 0; j < h; j++) { const v = j / h, hw = w * Math.sin(Math.min(1, (1 - v) * 1.2) * Math.PI * 0.6); for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { if (Math.abs(i) > hw + 0.2) continue; const r = Math.abs(i) / Math.max(1, hw); img.px(bx + i, rim - j, FL[r < 0.4 && v < 0.5 ? 4 : r < 0.75 && v < 0.8 ? 3 : v > 0.85 ? 1 : 2]); } } };
  fl(cx - 1, 11, 3.2); fl(cx + 3, 7, 2.2); fl(cx - 5, 5, 1.8);
  // the basket: the rim hoop, the straps bending in to the foot, the foot's point
  for (let x = cx - 9; x <= cx + 9; x++) { img.px(x, rim, I[x > cx + 3 ? 4 : 3]); img.px(x, rim + 1, I[1]); }
  for (const k of [-8, -4, 0, 4, 8]) { const pts = [[cx + k, rim + 1], [cx + k * 0.8, rim + 6], [cx + k * 0.4, rim + 10], [cx, rim + 12]]; strand(img, pts, 1.6, 1.4, I, k > 0 ? 3 : 2); }
  for (let x = cx - 5; x <= cx + 5; x++) img.px(x, rim + 6, I[x > cx + 1 ? 3 : 2]);
  for (let j = 0; j < 5; j++) { img.px(cx, rim + 12 + j, I[j < 3 ? 3 : 2]); if (j < 3) img.px(cx + 1, rim + 12 + j, I[4]); }
  rustSpot(img, cx - 7, rim + 2);
  return [[cx - 1, rim - 4]]; });

export const ITEMS = [
  item('sc_storm_lantern', 'A guard\'s storm lantern on a chain from a leaded rock eye: a rain hood cast like a bell, horn panes in a round body caged in wires, a fount and a ring under it (flames)', 'ceil', stormLantern),
  item('sc_ramhorn_hook', 'A heavy chain from a leaded rock eye to a barrel swivel and a forged ram\'s-horn hook, two curved horns off one shank', 'ceil', ramhornHook),
  item('sc_gate_standard', 'The Gate\'s standard: black, bordered blood red, the horns large and red on it, hung by tabs on an iron-ferruled ash pole slung on a bridle of two chains from one rock eye; its swallowtail ragged, two bolt holes', 'ceil', gateStandard),
  item('sc_thorn_roots', 'Dead thorn roots through a crack in the overhang, crumbs of earth at its mouth; forks and a twisted loop with a basalt chip wedged in it, a dark strip torn from a banner hanging flat from a fork', 'ceil', thornRoots),
  item('sc_hoist_weight', 'The cliff hoist\'s block on a rock eye: iron cheeks round the sheave, the hook drawn up close under it on one fall and on the other a counterweight drum of basalt banded in iron', 'ceil', hoistWeight),
  item('sc_fire_cresset', 'A cresset: an iron fire basket of bent straps with a rim hoop and a pointed foot, hung by three chains from a ring; split pine and coals burning in it (flames)', 'ceil', fireCresset),
];
