// Thorn Conservatory bgobj, part A. ROSTER of the group (13 monumental back-layer landmarks, a step darker than what he touches, the brightest tenth under
// about 90; doorways 72 x 42 inside cast-iron frames, never a leaf; one construction per landmark, shared with the strips through `_bgobj_kit.mjs`):
//   cvb_palm_dome      ~400 x 330  the great PALM HOUSE side-on: curvilinear aisles, the tall centre with its gallery band, the ribbed glass DOME and lantern
//                                  (a little bell finial), palms pressing dark on the glass, briar bursting from two smashed aisle panes
//   cvb_stove_chimney  ~230 x 330  the stove-house CHIMNEY in small flue brick (garden-wall bond, iron bands, corbelled cap, cast cowl) smoking to the left,
//                                  its sunk stoke-hole shed at the foot: the boiler's fire door the only warmth, coke heaped by the steps
//   cvb_fernery_arch   ~260 x 200  the FERNERY GROTTO: pulhamite boulders (planes in four values) and a rough-block arch over a dark grotto mouth, ferns in its pockets,
//                                  a thread of water falling from the lip into a level pool in a rock kerb
//   cvb_water_tower    ~170 x 300  the WATER TOWER: a sectional tank of flanged iron plates on four battered cast-iron legs, crossed tie-rods, a caged ladder
//   cvb_briar_gable    ~260 x 230  a span house END-ON, its glass gable swallowed by briar: canes through the smashed panes, over the barge ribs, round the door
//   cvb_fountain       ~200 x 210  (part B) the dry cast-iron FOUNTAIN of the glass court: a stone basin, two tiered iron tazzas, a bell-flower finial
//   cvb_vinery         ~360 x 180  (part B) a lean-to VINERY range on its back wall: the old rods led in through arches in the front wall, glass over them
//   cvb_tree_fern      ~200 x 230  (part B) a giant TREE FERN on a rock-edged bed, a younger one behind it, croziers unrolling
//   cvb_broken_palm    ~230 x 240  (part B) a fan PALM that has grown through the glass roof: the bent ribs and shattered panes round its crown
//   cvb_orchid_house   ~380 x 170  (part C) the ORCHID HOUSE: a long low span house, its roof under slatted lath blinds half rolled, cases on staging inside
//   cvb_thorn_arch     ~200 x 200  (part C) the THORN ARCH: an iron hoop pergola end-on, choked in briar, the tunnel dark through it
//   cvb_bell_house     ~110 x 320  (part C) the BELL-HOUSE: a glazed ventilating tower, louvres, the frost bell in its open cote (the bell device), a vane
//   cvb_cold_frames    ~320 x 150  (part C) the COLD-FRAME TERRACE: three tiers of frames on brick kerbs, a flight up the middle, lights shut, slid, smashed
import { strata } from './_parallax_kit.mjs';
import * as K from './_bgobj_kit.mjs';
const { mk, boulders, blockArch, BK, palmHouse, chimney, smoke, brick, ironDoor, fireDoor, rockwork, fern, pool, drip, waterTower, gableHouse, briarMass, cane, bez, palm, treeFern, nettles, at, hash, IR, RK, FS, Dp, PI, AL, E, Z, lit, barH, barV, shade, sheen } = K;

// the stoke-hole shed: a lean-to of flue brick sunk to its sill, a slate eave band, the stokers' door frame (72 x 42, a flight down inside it), a low arch
// where the boiler's fire door shows its dim ember, a coke heap by the steps
function stokeShed(T, x0, x1, yb, h) { const top = yb - h; brick(T, x0, top + 6, x1, yb, { yb, seed: 31, soot: top + 20, damp: 6, blue: [[top + 6, top + 10], [yb - 8, yb]] });
  for (let x = x0 - 3; x < x1 + 3; x++) { T.px(x, top + 1, E.stone[3]); for (let j = 2; j < 6; j++) T.px(x, top + j, at(E.stone, j === 2 ? 2 : 1)); T.px(x, top + 6, Dp[0]); }
  const dx = x0 + 30; ironDoor(T, dx, yb, {}); for (let k = 0; k < 4; k++) T.rect(dx - 19 + k * 2, yb - 12 + k * 3, 38 - k * 4, 1, at(E.stone, 2 - (k > 1 ? 1 : 0)));
  // the low arch over the boiler front, its fire door
  const ax = x1 - 26, ay = yb - 24; for (let y = ay - 16; y < yb; y++) for (let x = ax - 16; x < ax + 16; x++) { const d = Math.hypot(x + 0.5 - ax, Math.max(0, ay - y)); if (d < 16) T.px(x, y, d > 14 ? FS[3] : Dp[0]); }
  for (let k = 0; k <= 12; k++) { const a = Math.PI + (k / 12) * Math.PI, rx = ax + Math.cos(a) * 15, ry = ay + Math.sin(a) * 15; T.px(rx, ry, FS[k % 2 ? 2 : 3]); T.px(rx + Math.cos(a), ry + Math.sin(a), FS[1]); }
  T.rect(ax - 12, yb - 22, 24, 22, IR[1]); T.hline(ax - 12, ax + 11, yb - 22, IR[3]); fireDoor(T, ax - 7, yb - 18, 14, 12, {}); for (let x = ax - 12; x < ax + 12; x += 4) T.px(x, yb - 3, IR[3]);
  // the coke heap: lumps in 2 px clusters, a lit crest
  for (let x = x1 + 4; x < x1 + 30; x++) { const q = (x - x1 - 4) / 26, hh = Math.round(Math.sin(q * Math.PI) * 9 + hash(x >> 1, 1, 3) * 2); for (let j = 0; j < hh; j++) T.px(x, yb - 1 - j, j === hh - 1 ? E.stone[2] : hash(x >> 1, (yb - j) >> 1, 7) > 0.6 ? E.stone[1] : Dp[0]); } }

export const ITEMS = [
  { k: 'cvb_palm_dome', title: 'The great palm house: curvilinear aisles, the ribbed glass dome and its lantern, palms pressing on the glass, briar bursting out', paint: () => mk(404, 334, (T, W, H) => { palmHouse(T, W / 2, H - 1, { aw: 118, ah: 66, cw: 124, ch: 152, R: 70, rr: 36, bell: true, seed: 11 }); }) },
  { k: 'cvb_stove_chimney', title: "The stove-house chimney in flue brick, smoking to the left, the stoke-hole shed at its foot with the boiler's fire door", paint: () => mk(232, 352, (T, W, H) => { const yb = H - 1;
    const [mx, my] = chimney(T, 158, yb - 40, 34, 224, { seed: 5 }); smoke(T, mx, my - 1, 84, { seed: 4, r0: 3, r1: 12, b: 1 });
    stokeShed(T, 16, 128, yb, 84); brick(T, 128, yb - 40, 196, yb, { yb, seed: 41, blue: [[yb - 40, yb - 36]] }); for (let x = 127; x < 197; x++) { T.px(x, yb - 41, K.DR[3]); T.px(x, yb - 40, K.DR[1]); } } ) },
  { k: 'cvb_fernery_arch', title: 'The fernery grotto: pulhamite boulders and a rough-block arch over a dark mouth, ferns in its pockets, water falling from its lip into a level pool', paint: () => mk(262, 204, (T, W, H) => { const yb = H - 1, cx = 124, ow = 50, oh = 92;
    // the rock mass: a ragged outcrop, higher on the left, a shoulder on the right; the grotto mouth cut through it (an irregular round arch)
    const top = (x) => yb - 150 - 40 * Math.sin((x / W) * Math.PI) + 34 * (x / W) - 14 * Math.sin(x / 19) - 8 * hash(x >> 3, 1, 4), edge = (x) => Math.min(1, x / 18, (W - x) / 14);
    const mouth = (x, y) => { const q = (y - (yb - oh)) / oh; if (q < 0) return false; const hw = ow / 2 * (0.62 + 0.38 * Math.min(1, q * 1.6)) * Math.sqrt(Math.min(1, q * 5)) + 1.5 * Math.sin(y / 6 + x / 9); return Math.abs(x + 0.5 - cx - 3 * (1 - q)) < hw; };
    const inside = (x, y) => x >= 0 && x < W && y < yb - 6 && y >= top(x) + (1 - edge(x)) * 60 && !mouth(x, y);
    const rock = (x, y) => x >= 0 && x < W && y < yb - 6 && y >= top(x) + (1 - edge(x)) * 60;
    // the ARCH: rough blocks set round the mouth like voussoirs (seeded on a ring over it), the rest of the outcrop in big boulders
    const ay = yb - oh + ow * 0.42, seeds = []; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.02 + 0.96 * i / 6) + (hash(i, 1, 9) - 0.5) * 0.12, r = ow * 0.5 + 11; seeds.push([cx + 3 + Math.cos(a) * r * 1.05, ay + Math.sin(a) * r * 1.15, hash(i, 2, 9), hash(i, 3, 9)]); }
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) seeds.push([cx + s * (ow / 2 + 12) + (s > 0 ? 2 : 0), ay + 22 + k * 26, hash(s, k, 10), hash(k, s, 11)]);
    boulders(T, rock, 0, 4, W, yb - 6, { seed: 6, cw: 36, ch: 26, seeds, skip: (px, py) => Math.hypot((px - cx) / (ow / 2 + 22), (py - ay) / (ow / 2 + 26)) < 1 && py < yb });
    blockArch(T, mouth, rock, cx + 1, yb - oh + 24, cx - ow / 2 - 22, yb - oh - 22, cx + ow / 2 + 22, yb - 6, { seed: 9, wb: 12, n: 7, ch: 16 });
    // the GROTTO: dark inside the arch, black under the soffit, the rock of its far wall dim in the dark; the left jamb's inner face takes the light, the right is in shade
    for (let y = 0; y < yb - 6; y++) for (let x = cx - ow / 2 - 6; x < cx + ow / 2 + 6; x++) { if (!mouth(x, y) || !rock(x, y)) continue; let up = 0; while (up < 16 && mouth(x, y - up - 1)) up++; let l = 0; while (l < 4 && mouth(x - l - 1, y)) l++; let r = 0; while (r < 4 && mouth(x + r + 1, y)) r++;
      const far = up > 12 && hash((x + (y >> 4) * 3) >> 3, y >> 4, 13) > 0.5; T.px(x, y, up < 5 ? E.bark[0] : l < 2 && up > 6 ? BK[3] : l < 4 && up > 6 ? BK[2] : r < 2 ? E.bark[0] : far ? BK[1] : Dp[0]); }
    for (let y = 1; y < yb - 6; y++) for (let x = cx - ow / 2 - 6; x < cx + ow / 2 + 6; x++) if (!mouth(x, y) && mouth(x, y + 1) && rock(x, y)) T.px(x, y, BK[1]);
    // the kerb and the level pool before the mouth, the falling thread from the lip
    for (let x = cx - 60; x < cx + 60; x++) { const k = Math.abs(x - cx) > 54 ? 1 : 0; for (let y = yb - 9; y < yb; y++) T.px(x, y, at(RK, y === yb - 9 ? 4 : y === yb - 1 ? 1 : 2 + k)); }
    pool(T, cx - 54, cx + 54, yb - 9, 5, { seed: 2 }); for (let x = cx - 54; x < cx + 54; x++) T.px(x, yb - 9, hash(x >> 2, 3, 2) > 0.6 ? E.water[3] : E.water[2]);
    const lipY = yb - oh + 8; drip(T, cx + 7, lipY, yb - 10); for (const dx of [5, 6, 8, 9]) T.px(cx + dx, yb - 10, E.ice[1]);
    // ferns in the pockets, moss on the lip, a hart's-tongue by the water
    for (const [x, y, L, s] of [[22, 0, 18, 1], [64, 0, 15, 2], [196, 0, 17, 3], [232, 0, 13, 4], [cx - 36, 0, 12, 5], [cx + 40, 0, 14, 6]]) { const yy = Math.round(top(x) + (1 - edge(x)) * 60) + 18 + (s * 13) % 40; fern(T, x, yy, { L, seed: s, n: 7 }); }
    fern(T, cx - 50, yb - 9, { L: 12, seed: 9, tongue: true, n: 6 }); fern(T, cx + 52, yb - 9, { L: 14, seed: 12, n: 6 });
    }) },
  { k: 'cvb_water_tower', title: 'The water tower: a sectional tank of flanged iron plates on four battered cast-iron legs, tie-rods, a caged ladder', paint: () => mk(172, 300, (T, W, H) => { waterTower(T, W / 2 - 2, H - 1, { tw: 112, th: 56, lh: 196, seed: 4 }); }) },
  { k: 'cvb_briar_gable', title: 'A span house end-on, its glass gable swallowed by briar: canes through the smashed panes, over the barge ribs, round the door', paint: () => mk(264, 232, (T, W, H) => { const yb = H - 1, cx = 130;
    const g = gableHouse(T, cx, yb, 170, 104, 84, { seed: 21, holes: [[cx - 52, yb - 70, 10], [cx + 30, yb - 128, 9], [cx + 62, yb - 40, 8], [cx - 16, yb - 150, 6]], inner: (T2) => { palm(T2, cx + 40, yb - 14, { h: 130, n: 7, L: 44, seed: 4 }); treeFern(T2, cx - 50, yb - 14, { h: 70, L: 36, seed: 2 }); } });
    // the thicket at both flanks, then canes out of the holes and over the roof
    briarMass(T, 0, 70, yb, { h: 100, seed: 3, w: 4.5 }); briarMass(T, 196, W, yb, { h: 86, seed: 8, w: 4 });
    for (const [hx, hy] of [[cx - 52, yb - 70], [cx + 30, yb - 128], [cx + 62, yb - 40], [cx - 16, yb - 150]]) { const d = hx < cx ? -1 : 1;
      cane(T, bez([hx, hy], [hx + d * 12, hy - 26], [hx + d * 34, hy - 30], [hx + d * 48, hy - 6]), { w0: 4.5, w1: 1.3, seed: hx * 3, leaves: 4, hips: 1 }); cane(T, bez([hx, hy + 2], [hx - d * 8, hy - 14], [hx - d * 20, hy - 18], [hx - d * 30, hy - 4]), { w0: 3, w1: 1.1, seed: hx * 5, leaves: 2 }); }
    // canes that have climbed the barge ribs and lie along the slopes, draping over the ridge
    cane(T, bez([g.x0 - 6, g.ey + 30], [g.x0 + 4, g.ey - 6], [cx - 40, g.ry + 22], [cx + 14, g.ry - 6]), { w0: 5, w1: 1.4, seed: 77, leaves: 9, hips: 2 }); cane(T, bez([g.x1 + 8, g.ey + 40], [g.x1 - 4, g.ey - 2], [cx + 46, g.ry + 26], [cx - 10, g.ry + 4]), { w0: 4.5, w1: 1.3, seed: 79, leaves: 8, hips: 1 });
    cane(T, bez([cx + 12, g.ry - 5], [cx + 24, g.ry - 12], [cx + 40, g.ry - 4], [cx + 46, g.ry + 16]), { w0: 2.4, w1: 1.1, seed: 83, leaves: 3 }); cane(T, bez([cx - 8, g.ry + 4], [cx - 22, g.ry - 8], [cx - 36, g.ry - 2], [cx - 40, g.ry + 18]), { w0: 2.4, w1: 1.1, seed: 85, leaves: 3, hips: 1 });
    cane(T, bez([cx - 30, yb - 2], [cx - 26, yb - 60], [cx - 6, yb - 90], [cx + 14, yb - 76]), { w0: 3.5, w1: 1.2, seed: 81, leaves: 3, hips: 1 }); }) },
];
