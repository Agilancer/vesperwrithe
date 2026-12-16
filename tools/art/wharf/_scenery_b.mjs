// The Drowned Wharf, floor scenery part B (roster in _scenery_a.mjs): fish, salt and gear.
//  sf_fish_swills  sf_herring_barrel  sf_sea_chest  sf_ballast_barrow  sf_boathooks  sf_harpoon_rack
import { mk, item, Shape, render, box, cyl, cylH, flat, beam, post, sheen, rope, whip, limb, arcBar, strap, bolt, rustRun, rustBloom, barnacle, barnacles, tide,
  weed, salt, tarDrip, silt, siltBed, mesh, cask, stroke, ROPE, TARL, BLE, lay, up, dn, idx, cylTone, H, cl, lerp, tp, BK, WD, IR, EA, LF, GR, WT, MS, MN, CD, ST, DP, HL, RU, RG, RB, BN, FS, DT, GB } from './_scenery_kit.mjs';

// ---------------------------------------------------------------- fish
// a herring lying side-on, head at hx (facing dir = 1 east / -1 west), on the row y: blue-black back, silver flank, a fork tail
export function herring(img, hx, y, dir = 1, len = 9, slope = 0) {
  for (let i = 0; i < len; i++) { const X = hx - dir * i, dy = Math.round(slope * i), body = i < len - 2;
    if (body) { img.px(X, y + dy, i === 0 ? ST[3] : ST[2 + (i > 1 && i < len - 4 ? 1 : 0)]); img.px(X, y + 1 + dy, i === 0 ? ST[4] : i < len - 4 ? ST[6] : ST[5]); if (i > 2 && i < len - 4 && i % 3 === 1) img.px(X, y + 1 + dy, ST[7]); }
    else { img.px(X, y + dy - (i === len - 1 ? 1 : 0), ST[3]); img.px(X, y + dy + 1 + (i === len - 1 ? 1 : 0), ST[4]); } }
  img.px(hx - dir, y, DP[0]); }
// an eel along a spline: olive-black back, a pale yellowed belly on its lower side, a cold wet glint on its back
function eel(img, pts, head = true) { stroke(img, pts, 3, (c, s, t) => { if (t < 0.07 && c !== 1) return 0; if (head && t > 0.94) return c === 0 ? GB[1] : BK[2]; return c === 2 ? (Math.round(s) % 8 === 3 ? CD[3] : BK[1]) : c === 1 ? FS[1] : GB[2]; }); }

// ---------------------------------------------------------------- 8 swills of herring and eels
function swill(img, cx, yb, hw, h, seed) {
  // an oval swill of riven oak spelks: wide strips woven over flat ribs, a hazel rim, cylinder-banded across its width
  const y0 = yb - h + 1;
  for (let j = 0; j < h; j++) { const v = j / (h - 1), w = hw - Math.pow(v, 2.2) * hw * 0.32 - (j === h - 1 ? 1 : 0), x0 = Math.round(cx - w), x1 = Math.round(cx + w);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - w)) / (2 * w), col = Math.floor((x - cx + 40) / 4), row = Math.floor(j / 3), over = (col + row) % 2 === 0;
      let t = 3 + cylTone(u) * 0.8; if (over) { if (j % 3 === 0) t += 1; if (j % 3 === 2) t -= 1; } else { t -= 1; if ((x - cx + 40) % 4 === 3) t += 1; if ((x - cx + 40) % 4 === 0) t -= 1; }
      if (j === h - 1) t -= 1; img.px(x, y0 + j, idx(WD, Math.round(t))); } }
  for (let x = Math.round(cx - hw) - 1; x < Math.round(cx + hw) + 1; x++) { const u = (x - cx + hw + 1) / (2 * hw + 2); img.px(x, y0 - 1, idx(WD, 3 + (u > 0.55 ? 2 : 1))); img.px(x, y0, idx(WD, 2 + (u > 0.6 ? 1 : 0) + ((x + seed) % 5 === 0 ? -1 : 0))); }
  return y0 - 1; }
const fishSwills = () => mk(50, 21, (img) => {
  // the herring swill: heaped silver over the rim
  const r1 = swill(img, 12.5, 20, 11, 12, 1);
  for (const [hx, y, d, l, sl] of [[5, r1 - 2, 1, 9, 0], [20, r1 - 1, -1, 9, 0], [14, r1 - 3, 1, 9, 0], [9, r1 - 5, -1, 8, 0], [21, r1 - 4, 1, 8, 0.15], [17, r1 - 6, -1, 7, 0]]) herring(img, hx + (d > 0 ? 8 : 0), y, d, l, sl);
  herring(img, 4, r1 + 1, -1, 7, 0.35);                                                               // one slipped over the rim
  // the eel swill: dark eels heaped and one over the rim, hanging down the outside
  const r2 = swill(img, 37.5, 20, 10, 11, 4);
  eel(img, [[29, r2 - 1], [33, r2 - 3], [38, r2 - 2.5], [42, r2 - 4], [45, r2 - 2]], false);
  eel(img, [[31, r2 - 4], [35, r2 - 6], [40, r2 - 5.5], [43, r2 - 7]]);
  eel(img, [[42, r2 - 1], [46, r2 - 1], [48, r2 + 3], [47.5, r2 + 8], [46, r2 + 11]]);
});

// ---------------------------------------------------------------- 9 open salt-herring barrel
const herringBarrel = () => mk(28, 35, (img) => {
  const cx = 13.5, y = 7, w = 22, h = 28, hwAt = cask(img, cx, y, w, h, WD, 2, { hoops: [1, 4, h - 9, h - 6], hoopR: BLE, hoopB: 3, hoopH: 2, seed: 3 });
  for (const hy of [1, 4, h - 9, h - 6]) for (let x = Math.round(cx - hwAt(hy)) + 2; x < cx + hwAt(hy) - 1; x += 4) { img.px(x, y + hy, BK[1]); img.px(x + 1, y + hy + 1, BK[1]); }   // the lashings on the hazel hoops
  // brine wept down the staves under the brim, dried to salt along the hoops
  for (const [x, l] of [[7, 9], [12, 6], [18, 11]]) for (let j = 0; j < l; j++) if (img.a(x, y + 6 + j)) { img.px(x, y + 6 + j, dn(img.get(x, y + 6 + j), 1)); if (j < l - 3) img.px(x + 1, y + 6 + j, dn(img.get(x + 1, y + 6 + j), 1)); }
  for (const hy of [3, 6, h - 7]) for (let x = Math.round(cx - hwAt(hy)) + 1; x < cx + hwAt(hy) - 1; x++) if (H(x >> 1, hy, 5) > 0.45) img.px(x, y + hy, H(x, hy, 6) > 0.7 ? BN[2] : BN[1]);   // salt crusted along the hoop tops
  for (const [x, l] of [[9, 3], [16, 4], [20, 2]]) for (let j = 0; j < l; j++) img.px(x, y + 7 + j, BN[1]);
  // the brim: coarse salt heaped over the last layer of herring, a few fish lying on it
  for (let i = 0; i < 20; i++) { const X = 4 + i, ht = Math.round(2 + Math.sin(((i + 0.5) / 20) * Math.PI) * 2.2); for (let j = 0; j < ht; j++) img.px(X, y - j, j === ht - 1 ? (i > 10 ? BN[3] : BN[2]) : (H(X >> 1, j, 4) > 0.6 ? BN[1] : BN[2])); }
  herring(img, 6, y - 2, -1, 8, -0.1); herring(img, 21, y - 3, 1, 8, 0);
  // a wooden scoop stood in the salt
  limb(img, 15.5, y - 2, 22, y - 7, 2, 2, WD, 3); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(13 + i, y - 2 + j, idx(WD, 3 + (j === 0 ? 1 : 0) + (i === 3 ? 1 : 0)));
});

// ---------------------------------------------------------------- 10 sea chest
const seaChest = () => mk(40, 30, (img) => {
  // a sailor's chest stood open, its flat lid swung back on its hinges and held by a lanyard: the box tarred (bark), canted so the
  // foot stands 4 px wider than the mouth, worn to the oak where hands and knees went; no lock, no bands: the lid shows its painted inside
  const top = 15, yb = 27, xl = (y) => Math.round(7 - 2 * (y - top) / (yb - top)), xr = (y) => Math.round(32 + 2 * (y - top) / (yb - top));
  // the lid, swung back: tarred rim, a bead of oak inside it, the panel painted with a ship under a moon on a dull sea-blue ground
  for (let y = 2; y <= 14; y++) for (let x = 7; x <= 32; x++) { const rim = y < 4 || y > 12 || x < 9 || x > 30, bead = !rim && (y === 4 || y === 12 || x === 9 || x === 30);
    img.px(x, y, rim ? idx(BK, 2 + (y === 2 ? 2 : 0) + (x === 32 ? 1 : x === 7 ? -1 : 0) + (y === 14 ? -1 : 0)) : bead ? WD[x === 30 || y === 4 ? 3 : 2] : ST[2]); }
  const P = [
    '..........qq........',
    '.....b....qq........',
    '....sbs.............',
    '...ssbss.b..........',
    '..sssbsssbs.........',
    '.kkkkkkkkkkkk.......',
    'w.KKKKKKKKKK..ww..w.'];
  for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) { const ch = P[j][i]; if (ch === '.') continue; img.px(10 + i, 5 + j, { b: RB[1], s: i > 6 ? BN[1] : RB[3], k: BK[2], K: BK[1], w: ST[3], q: BN[1] }[ch]); }
  // the box
  for (let y = top; y <= yb; y++) for (let x = xl(y); x <= xr(y); x++) { let t = 3;
    if (y === top) t = 4; else if (x === xr(y)) t = 4; else if (x === xl(y)) t = 2; if (y === yb) t -= 1;
    if (y === 21) t = 1; else if (y === 22 && x > xl(y) && x < xr(y)) t = 4;                                          // the seam between its two boards
    if (y === 25 && x > xl(y)) t += 1;                                                                                  // the plinth moulding's top
    if (y > top && y !== 21 && y !== 22 && x > xl(y) && x < xr(y) && H((x + y * 7) >> 2, y, 13) > 0.86) t -= 1;
    img.px(x, y, idx(BK, t)); }
  for (let x = 7; x <= 32; x++) img.px(x, top, WD[x > 26 ? 4 : 3]);                                                     // the mouth's edge, worn to the oak
  for (const [x, y, w, h] of [[8, 16, 2, 2], [30, 16, 2, 3], [6, 24, 2, 3], [32, 23, 2, 4], [17, 16, 5, 1]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (img.a(x + i, y + j)) img.px(x + i, y + j, idx(WD, 2 + (i === w - 1 ? 1 : 0)));
  for (let y = 27; y <= 28; y++) for (const x0 of [7, 27]) for (let i = 0; i < 6; i++) img.px(x0 + i, y, idx(WD, 2 + (y === 27 ? 0 : -1) + (i === 5 ? 1 : 0)));   // the skids
  // what it holds, showing over the mouth: a folded watch-coat and a hank of marline
  for (let x = 11; x <= 19; x++) { const h = x === 11 || x === 19 ? 1 : 2; for (let j = 0; j < h; j++) img.px(x, top - 1 - j, GB[j === h - 1 ? (x > 15 ? 2 : 1) : 0]); }
  rope(img, [[22, 14], [24.5, 13], [27, 14]], ROPE, 2, 2, { curve: true });
  // the hinges, and the lanyard that holds the lid back, made fast to the right-hand becket's cleat
  for (const x of [11, 27]) for (let y = 12; y <= 16; y++) { img.px(x, y, IR[y === 12 ? 3 : 1]); img.px(x + 1, y, IR[y === 12 ? 4 : 2]); }
  for (let k = 0; k <= 10; k++) img.px(Math.round(33 + k * 0.2), 4 + k, ROPE[k % 3 === 0 ? 3 : 2]);
  // rope beckets: a grommet through an oak cleat on each end, hanging out past the sides
  for (const [cx, d] of [[4, -1], [35, 1]]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) img.px(cx + i * d + (d < 0 ? 0 : 0), 17 + j, idx(WD, 2 + (j === 0 ? 1 : 0)));
    const pts = []; for (let k = 0; k <= 12; k++) { const A = (k / 12) * Math.PI; pts.push([cx + d * (1.5 + Math.sin(A) * 2.4), 17.5 + (1 - Math.cos(A)) * 2.2]); } rope(img, pts, ROPE, 2, 2); }
  salt(img, 5, 24, 30, 3, 0.16, 6, { down: true });
});

// ---------------------------------------------------------------- 11 ballast hand-barrow
// a rounded river stone, banded in three hard steps to the upper right, a cold wet top on the bigger ones
export function stone(img, cx, cy, rx, ry, b = 3, R = ST) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1) continue;
  const l = u * 0.55 - v * 0.85; let t = b + (l > 0.55 ? 2 : l > 0.05 ? 1 : l > -0.55 ? 0 : -1); if (d > 0.72 && l < 0) t -= 1; img.px(x, y, idx(R, t)); } }
const ballastBarrow = () => mk(70, 22, (img) => {
  // the heap of shingle ballast in the tray: stones of several sizes packed from the bottom up
  const st = []; for (let k = 0; k < 600 && st.length < 60; k++) { const rx = 1.8 + H(k, 1, 3) * 2.4, ry = rx * (0.62 + H(k, 2, 3) * 0.25), x = 15 + H(k, 3, 3) * 40, top = 8 - Math.pow(Math.sin(((x - 13) / 44) * Math.PI), 0.7) * 8, y = top + ry + H(k, 4, 3) * 7;
    if (y < 12 && st.every(([a, b2, r1, r2]) => Math.hypot((a - x) / (r1 + rx), (b2 - y) / (r2 + ry)) > 0.8)) st.push([x, y, rx, ry, k]); }
  st.sort((p, q) => p[1] - q[1]); for (const [x, y, rx, ry, k] of st) stone(img, x, y + 1, rx, ry, H(k, 6, 3) > 0.7 ? 3 : 4, H(k, 7, 3) > 0.85 ? HL : ST);
  // the tray: two deal side boards between corner posts, nailed; the stretcher pole along its side, shaped to a grip at each end
  for (let j = 0; j < 8; j++) for (let x = 13; x < 57; x++) img.px(x, 11 + j, idx(WD, 2 + (j === 0 || j === 4 ? 1 : 0) - (j === 3 || j === 7 ? 1 : 0) + (H(x >> 2, j, 9) > 0.88 ? -1 : 0)));
  for (const x of [13, 54]) beam(img, x, 10, 3, 10, WD, 2, { vert: true, seed: x });
  for (const x of [19, 30, 41, 50]) { bolt(img, x, 12, IR, 4); bolt(img, x, 16, IR, 4); }
  limb(img, 1, 11.5, 69, 11.5, 2.2, 2.2, WD, 3, { flatEnds: true }); for (const x0 of [1, 61]) for (let i = 0; i < 8; i++) img.px(x0 + i, 11, WD[5]);   // grips polished by hands
  for (const x of [15, 53]) beam(img, x, 19, 3, 3, WD, 2, { vert: true });
  silt(img, 13, 15, 44, 4, 0.4, 2);
});

// ---------------------------------------------------------------- 12 boat-hook and gaff in a crutch
const boathooks = () => mk(71, 58, (img) => {
  // the crutch: a tarred post in a stone foot, an iron fork on top
  post(img, 49, 17, 5, 36, BK, 2, { seed: 7 }); for (const [y, l] of [[24, 4], [38, 3]]) for (let j = 0; j < l; j++) img.px(52, y + j, CD[j === 0 || j === l - 1 ? 3 : 4]);
  beam(img, 45, 52, 13, 6, ST, 2, { seed: 2 }); for (let i = 46; i < 57; i += 4) img.px(i, 55, ST[1]);
  limb(img, 47, 10, 47, 17, 2, 2, IR, 3); limb(img, 55, 10, 55, 17, 2, 2, IR, 3); limb(img, 47, 17, 55, 17, 2.2, 2.2, IR, 2);   // the fork
  // a heaving line hung in a coil on a peg in the post
  limb(img, 53, 27, 56, 27, 2, 2, WD, 3);
  for (let k = 0; k < 3; k++) { const pts = []; for (let a = 0; a <= 16; a++) { const A = (a / 16) * Math.PI * 2; pts.push([55 + Math.sin(A) * (4 + k * 0.6) + k * 0.4, 33.5 + (1 - Math.cos(A)) * 0 + Math.cos(A + Math.PI) * (5.5 + k * 0.5) + k]); } rope(img, pts, ROPE, 2 - (k === 2 ? 1 : 0), 2); }
  // the gaff: an ash pole, an iron hook and its ferrule
  limb(img, 9, 56, 57, 17, 2.4, 2.2, WD, 3); limb(img, 57, 17, 60.5, 14.2, 2.6, 2.4, IR, 2);
  arcBar(img, 62.5, 18, 4.2, -Math.PI * 0.8, Math.PI * 0.45, 2, 1.2, IR, 3);
  // the boat-hook: pole, ferrule, a straight spike and the recurved hook below it
  limb(img, 2, 56, 61, 6, 2.6, 2.4, WD, 3); limb(img, 61, 6, 64, 3.6, 2.8, 2.8, IR, 2); limb(img, 64, 3.6, 68, 1.2, 1.8, 1, IR, 3);
  arcBar(img, 65.8, 6.2, 2.4, -Math.PI * 0.3, Math.PI * 0.75, 1.6, 1.1, IR, 3);
  for (const [x, y] of [[50, 18], [51, 18]]) img.px(x, y, WD[2]);
  rustRun(img, 61, 4, 2, 1, 1); rustRun(img, 58, 15, 2, 1, 2);
});

// ---------------------------------------------------------------- 13 harpoons in a rack, points UP
const harpoonRack = () => mk(34, 88, (img) => {
  // the rack: two slim oak uprights with a notched head board between them, a foot board the butts stand on
  for (const x of [3, 28]) beam(img, x, 34, 3, 54, WD, 2, { vert: true, seed: x });
  beam(img, 2, 34, 30, 5, WD, 2, { seed: 4 }); for (const x of [8, 15, 22]) for (let j = 0; j < 2; j++) { img.px(x, 34 + j, DP[0]); img.px(x + 1, 34 + j, DP[0]); img.px(x + 2, 34 + j, WD[1]); }
  // three irons: two-flued, single-flued and a toggle head; long soft-iron shanks, ash shafts, seized at the socket
  for (const [x, kind] of [[9, 2], [16, 0], [23, 1]]) {
    limb(img, x, 87, x, 27, 2.4, 2.4, WD, 3, { flatEnds: true });
    for (let j = 0; j < 3; j++) { img.px(x - 1, 27 - j, IR[2]); img.px(x, 27 - j, IR[3]); }
    for (let j = 24; j > 12; j--) { img.px(x - 1, j, IR[2]); img.px(x, j, IR[4]); }
    if (kind === 2) { for (let j = 0; j < 8; j++) { const hw = Math.min(3, Math.floor(j / 2)); for (let i = -hw; i <= hw; i++) img.px(x + i - (i > 0 ? 0 : 1) + (i === 0 ? 1 : 0), 5 + j, IR[i > 0 ? 4 : i === 0 ? 3 : 2]); } for (const i of [-3, -2]) img.px(x + i - 1, 12, 0); for (const i of [2, 3]) img.px(x + i, 12, 0); img.px(x - 4, 13, IR[2]); img.px(x + 3, 13, IR[4]); img.px(x - 1, 4, IR[4]); img.px(x, 4, IR[5]); }
    if (kind === 1) { for (let j = 0; j < 8; j++) { img.px(x - 1, 5 + j, IR[2]); img.px(x, 5 + j, IR[j < 2 ? 5 : 4]); } for (let j = 0; j < 4; j++) img.px(x + 1 + (j > 1 ? 1 : 0), 9 + j, IR[j > 2 ? 3 : 4]); img.px(x + 3, 13, IR[3]); img.px(x, 4, IR[5]); }
    if (kind === 0) { for (let j = 0; j < 9; j++) { const w = j < 2 ? 1 : j < 7 ? 2 : 1; for (let i = 0; i < w; i++) img.px(x - 1 + i + (w === 1 ? 1 : 0), 4 + j, IR[i === w - 1 ? 5 : 3]); } for (let j = 0; j < 4; j++) img.px(x - 2 - (j > 1 ? 1 : 0), 8 + j, IR[2]); img.px(x - 4, 12, IR[2]); }
    for (const j of [28, 30]) { img.px(x - 1, j, ROPE[2]); img.px(x, j, ROPE[3]); }
  }
  // the line tub at the foot: a squat cask with the lines coiled down in it, each led up to its iron
  const hwAt = cask(img, 17, 72, 26, 16, WD, 2, { hoops: [1, 11], hoopR: IR, hoopB: 2, seed: 9 });
  for (let i = 0; i < 22; i++) { const X = 6 + i, ht = 2 + Math.round(Math.sin(((i + 0.5) / 22) * Math.PI) * 1.6); for (let j = 0; j < ht; j++) img.px(X, 71 - j, idx(ROPE, 2 + lay(X + j * 2, j % 2, 2))); }
  for (const [x, y1] of [[9, 69], [16, 68], [23, 69]]) rope(img, [[x + 1, 29], [x + 2.5, 45], [x + 2, 58], [x + 1.5, y1]], ROPE, 2, 1, { curve: true });
  rustRun(img, 16, 73, 2, 1, 3); for (let x = 7; x < 28; x++) if (H(x >> 1, 4, 2) > 0.5) img.px(x, 75, BN[1]);
});

export const ITEMS = [
  item('sf_fish_swills', 'swills of herring and eels', fishSwills),
  item('sf_herring_barrel', 'open salt-herring barrel', herringBarrel),
  item('sf_sea_chest', 'sea chest', seaChest),
  item('sf_ballast_barrow', 'ballast hand-barrow', ballastBarrow),
  item('sf_boathooks', 'boat-hook and gaff in a crutch', boathooks),
  item('sf_harpoon_rack', 'harpoons in a rack', harpoonRack),
];
