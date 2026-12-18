// The Menagerie's surfaces, part C: six floors, each the ground in SECTION (roster in _surfaces_a.mjs). Row 0 is the walking line,
// lit and whole; the top 32 rows are what shows in play; the hidden last row repeats row 0 so the tile closes on the torus.
//  mn_floor_midden         128  a dung-and-straw midden: a trodden crust, dung balls and loose straw in it, the heap's layers under
//                               it (straw lenses, dung bands, older and blacker downward), the cobbles it was thrown on, clay
//  mn_floor_sawdust        128  sawdust over boards: a drift of dust and shavings, the boards in section with their butt joints and
//                               nails, sawn joists end-on at their own spacings in the void beneath, a dwarf wall, earth
//  mn_floor_pit_gravel     128  a bear pit's floor: rounded gravel of several stones in a gritty bed, a few gnawed bones half sunk in
//                               it, the clay under, the bedrock
//  mn_floor_slurry_gutter  128  wet flags on the straw floor's joint plan: washed and dark, a cross channel cut through each of a few
//                               flags, slurry lying flush in it with one cool sheen row, wet runs, the puddled clay bed and rubble
//  mn_floor_ring_kerb      128  the ring kerb in section: an oak capping rail, the kerb boards under it painted in ochre and dull
//                               blue stripes of their own widths, worn and kicked, the sand banked against its foot, the clay
//  mn_floor_pit_grate      128  a grated pit cover: a cross rod along the top over bearing bars cut end-on at a hand-forged pitch,
//                               the dark of the pit through the slots, stone piers carrying it at long spacings, rust
import { Tx, pnoise, pfbm, walk, hash, rng, GR, LS, DP, IR, WD, OC, GB, FC, GL, DT, EA, BN, BK, WA, RG, ZH, rivet, rustRun, strawMat, sealFloor } from './_surfaces_kit.mjs';

const S = 128, md = (a, n) => ((a % n) + n) % n;
// a pebble or stone in section: a rounded lump, its top lit toward the east, its foot and west flank dark
function pebble(T, cx, cy, rx, ry, R, t, o = {}) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
  const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, e = u * u + v * v; if (e > 1) continue; if (o.mask && !o.mask(x, y)) continue;
  T.set(x, y, R, t + (v < -0.45 && u > -0.4 ? 1 : v > 0.5 || u < -0.7 ? -1 : u > 0.6 ? 0.5 : 0)); } }

export const ITEMS = [
  // ---- MIDDEN: forked straw and dung lumps, trodden into a crust along the top, packed blacker downward, thrown on cobbles, clay
  { k: 'mn_floor_midden', title: 'dung-and-straw midden in section: trodden crust, dung lumps and forked straw, packed muck, cobbles', kind: 'floor', paint() {
    const T = new Tx(S), r = rng(6101);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, y < 24 ? DT : y < 34 ? BK : ZH, y < 24 ? (pfbm(x, y, 8, 3, 6107, S) > 0.55 ? 1 : 0.4) : y < 34 ? 1 : 1);
    // the heap: dung lumps of their own sizes, older and blacker down it, straw forked in among them (pale stalks, a few long)
    for (let k = 0; k < 70; k++) { const x = r() * S, y = 3 + r() * 20, w = 3 + r() * 5, age = y / 24; pebble(T, x, y, w / 2, w / 2.8, age > 0.6 ? BK : DT, age > 0.6 ? 2.4 : 2.4 - age, { mask: (px, py) => py > 1 && py < 25 }); }
    strawMat(T, 0, 2, S, 20, 6102, { per: 11, maxLen: 8, spread: 0.7, bT: 2, paleT: 2.4, R: FC, R2: LS, pale: 0.35, node: false, mask: (x, y) => y > 1 && y < 24 });
    strawMat(T, 0, 2, S, 10, 6108, { per: 40, maxLen: 12, spread: 0.4, bT: 2.6, paleT: 3, R: FC, R2: LS, pale: 0.5, node: false, mask: (x, y) => y > 1 && y < 14 });
    // cobbles under the heap, set in clay, their tops lit
    let cx = 2; while (cx < S + 2) { const w = 6 + Math.floor(r() * 9), h = 2.4 + r() * 1.6; pebble(T, cx + w / 2, 30 - h + 2.6 + r(), w / 2, h, r() < 0.2 ? LS : GR, 1.6 + r() * 0.8); cx += w + 1 + Math.floor(r() * 2); }
    // the crust: row 0 a whole lit line of trodden muck with straw pressed into it, a lump or two sitting on it
    for (let x = 0; x < S; x++) { const st = hash(x >> 1, 0, 6105) < 0.28; T.set(x, 0, st ? FC : DT, st ? 3 : 3); T.set(x, 1, DT, hash(x >> 1, 1, 6103) < 0.5 ? 2.4 : 1.6); }
    let bx = 3; while (bx < S) { const w = 4 + Math.floor(r() * 3); pebble(T, bx + w / 2, 3 + r() * 2, w / 2, w / 2.6, DT, 2.6, { mask: (x, y) => y > 1 }); bx += w + 4 + Math.floor(r() * 12); }
    for (let k = 0; k < 30; k++) { const sx = r() * S, sy = 38 + r() * 84, w = 3 + Math.floor(r() * 4); pebble(T, sx, sy, w / 2, 1.5, GR, 1.6); }
    return sealFloor(T).img(); } },

  // ---- SAWDUST OVER BOARDS
  { k: 'mn_floor_sawdust', title: 'sawdust over boards in section: dust and shavings, boards with butt joints, joists end-on, a void', kind: 'floor', paint() {
    const T = new Tx(S), r = rng(6201);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, y < 26 ? DP : y < 30 ? GR : EA, y < 26 ? (y < 14 ? 0 : 0.6) : y < 30 ? 2 : 0);
    // the sawdust: row 0 lit and whole, a drift of uneven depth over the boards, grains in 2 px clusters, curled shavings
    const dep = () => 4;   // the dust lies level on the boards: its texture, not its depth, changes along it
    for (let x = 0; x < S; x++) { const d = dep(x), m = pnoise(x, 0, 8, 1, 6205, S, 1); for (let y = 0; y < d; y++) T.set(x, y, m > 0.6 && y > 0 ? FC : GB, y === 0 ? 2.2 : y === d - 1 ? 0.6 : (m > 0.6 ? 2.4 : 1.2) + (hash(x >> 1, y, 6202) < 0.3 ? 0.6 : 0)); }
    for (let k = 0; k < 40; k++) { const x = Math.floor(r() * S), y = 1 + Math.floor(r() * (dep(x) - 2)); if (y < 1) continue; T.set(x, y, GB, 2); T.set(x + 1, y, GB, 1.6); }
    for (let k = 0; k < 7; k++) { const x = Math.floor(r() * S); for (const [i, j, t] of [[0, 1, 1.6], [1, 0, 2.2], [2, 0, 2.2], [3, 1, 1.6], [2, 2, 1], [1, 2, 1]]) if (1 + j < dep(x + i)) T.set(x + i, 1 + j, FC, t + 0.6); }
    // the boards: 5 rows under the dust, butt joints at their own spacings, a nail head over each joist
    const by = (x) => dep(x); let jx = 5; const joints = []; while (jx < S) { joints.push(jx); jx += 34 + Math.floor(r() * 36); }
    for (let x = 0; x < S; x++) { const y0 = by(x); for (let j = 0; j < 6; j++) T.set(x, y0 + j, WD, j === 0 ? 3.4 : j === 5 ? 0.6 : j === 4 ? 1.6 : 2.4 - (hash(x >> 3, j, 6203) < 0.25 && j === 2 ? 0.7 : 0)); T.set(x, y0 + 6, DP, 0); }
    for (const j of joints) for (let k = 0; k < 6; k++) { T.set(j, by(j) + k, WD, 0.6); T.add(j + 1, by(j + 1) + k, 0.8); }
    // the joists end-on: sawn ends, a check from the heart, at uneven centres in the void; the board nailed down to each
    let x = 9; while (x < S - 6) { const w = 8 + Math.floor(r() * 3), y0 = 10, h = 12;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.set(x + i, y0 + j, WD, i === w - 1 ? 3 : i === 0 ? 1 : j === h - 1 ? 1 : j === 0 ? 2.6 : 2 - (md(i + j * 2, 7) === 0 ? 0.6 : 0));
      const ck = Math.floor(w / 2); for (let j = 3; j < 8; j++) T.set(x + ck + (j > 5 ? 1 : 0), y0 + j, WD, 0.6);
      for (let j = 0; j < 4; j++) T.set(x + 1, y0 - 3 + j, IR, j === 0 ? 3 : 2);
      for (let j = h; j < 16; j++) for (let i = -1; i <= w; i++) T.set(x + i, y0 + j, GR, i === w ? 4 : i === -1 ? 1.4 : j === h ? 3.4 : 2.6);   // its bearing on the dwarf wall
      x += w + 18 + Math.floor(r() * 16); }
    for (let xx = 0; xx < S; xx++) { T.set(xx, 26, GR, 3.4); T.set(xx, 29, GR, 1); }
    // dust sifted through the board joints onto the wall top
    for (const j of joints) for (let k = 0; k < 3; k++) T.set(j + k - 1, 25, GB, 0.6 + (k === 1 ? 0.6 : 0));
    for (let k = 0; k < 30; k++) { const sx = r() * S, sy = 36 + r() * 86; pebble(T, sx, sy, 2 + r() * 2, 1.4, GR, 1.4); }
    return sealFloor(T).img(); } },

  // ---- PIT GRAVEL
  { k: 'mn_floor_pit_gravel', title: 'pit-bottom gravel in section: rounded stones in a gritty bed, gnawed bones half sunk, clay, bedrock', kind: 'floor', paint() {
    const T = new Tx(S), r = rng(6301);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, y < 26 ? (y < 24 ? DT : GR) : DT, y < 16 ? 1.6 : y < 24 ? 1 : y < 26 ? 2.6 : y < 40 ? 0.6 : 0);
    // the gravel: stones of several kinds and sizes packed in the grit, smaller toward the top, none over the walking line
    const kinds = [[GR, 2.4], [LS, 2], [GR, 3], [GR, 1.8], [DT, 2.4]];
    for (let k = 0; k < 150; k++) { const y = 2 + r() * 13, sz = 1.2 + r() * (y < 6 ? 1.6 : 2.8), [R, t] = kinds[Math.floor(r() * kinds.length)];
      pebble(T, r() * S, y, sz * 1.25, sz, R, t, { mask: (x, yy) => yy > 0 && yy < 16 }); }
    // the bones: a long bone with a gnawed end, a rib arc, a knuckle; dull, half sunk in the grit
    const bone = (pts, w) => { for (let i = 0; i + 1 < pts.length; i++) walk(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (x, y) => { T.set(x, y, BN, 1.4); if (w > 1) T.set(x, y + 1, BN, 0.6); }); };
    bone([[18, 3], [34, 5]], 2); T.set(17, 3, BN, 1.8); T.set(17, 4, BN, 1); T.set(16, 3, BN, 1); T.set(35, 5, BN, 0.6); T.set(36, 6, BN, 0.6); T.set(35, 6, DT, 0.6);
    bone([[71, 6], [74, 3], [79, 2], [84, 3], [86, 5]], 1);
    for (const [i, j, t] of [[0, 0, 1.8], [1, 0, 1.4], [2, 0, 1.4], [0, 1, 1], [1, 1, 1], [2, 1, 0.6], [3, 1, 1]]) T.set(108 + i, 4 + j, BN, t);
    // the crest: row 0 the grit's lit skin whole across, the gravel's tops showing through it in row 1
    for (let x = 0; x < S; x++) T.set(x, 0, DT, hash(x >> 1, 0, 6302) < 0.35 ? 2.6 : 3);
    // clay under the gravel, then the bedrock's top with its joints
    for (let x = 0; x < S; x++) { T.set(x, 16, DT, 0.6); if (hash(x >> 2, 17, 6303) < 0.5) T.set(x, 17, DT, 1.4); }
    let jx = 6; while (jx < S) { for (let y = 25; y < 40; y++) T.set(jx + (y > 32 ? 1 : 0), y, DT, 0); jx += 22 + Math.floor(r() * 26); }
    for (let x = 0; x < S; x++) { T.set(x, 24, GR, 3); T.set(x, 23, DT, 0.6); }
    return sealFloor(T).img(); } },

  // ---- SLURRY GUTTER
  { k: 'mn_floor_slurry_gutter', title: 'wet flags with a slurry gutter: a channel cut into the flags, slurry lying level under a cool highlight', kind: 'floor', paint() {
    const T = new Tx(S), r = rng(4701);   // the straw floor's flag plan (same joints), here washed out and wet
    let x = 0; const joints = []; while (x < S) { joints.push(x); x += 18 + Math.floor(r() * 22); } if (S - joints[joints.length - 1] < 12) joints.pop();
    for (let y = 0; y < S; y++) for (let xx = 0; xx < S; xx++) T.set(xx, y, y < 10 ? GR : y < 13 ? DT : y < 30 ? DT : EA, y < 10 ? 2 : y < 13 ? 1.6 : y < 30 ? 1 : 3);
    const chan = [];
    joints.forEach((jx, k) => { const nx = k + 1 < joints.length ? joints[k + 1] : S;
      for (let xx = jx; xx < nx; xx++) for (let y = 0; y < 10; y++) { let t = 2; if (y === 0) t = 4; else if (y === 1) t = 3.4; else if (y === 9) t = 1; else if (xx === nx - 1) t = 3.6; else if (xx === jx + 1) t = 1.6; else t = y < 4 ? 3 : 2.6;
        T.set(xx, y, GR, t - (y > 1 && y < 9 && pnoise(xx, y, 8, 2, 6401, S, 16) > 0.6 ? 0.8 : 0)); }
      for (let y = 0; y < 10; y++) T.set(jx, y, DT, y === 0 ? 1.6 : 0.6);
    });
    for (const jx of joints) for (let y = 1; y < 7; y++) T.set(jx, y, DT, 1);
    // the gutter: a channel cut 6 deep into the flag tops along runs of the floor, its far lip the walking line, the slurry lying
    // level in it a row down under one cool wet highlight, straw afloat, the near wall lit west and shaded east, its bed dark
    for (const [a, b] of [[8, 46], [63, 84], [97, 124]]) { for (let x = a; x < b; x++) { T.set(x, 0, GR, 3); T.set(x, 1, WA, x > b - 6 || hash(x >> 2, 1, 6404) < 0.15 ? 2.4 : 3);
        for (let y = 2; y < 6; y++) T.set(x, y, DT, y === 2 ? 1 : 0.4); T.set(x, 6, GR, 0.6); }
      for (let y = 1; y < 7; y++) { T.set(a - 1, y, GR, y === 6 ? 1 : 3.4); T.set(b, y, GR, 1); }
      for (let k = 0; k < 3; k++) { const fx = a + 3 + Math.floor(hash(a, k, 6405) * (b - a - 8)); for (let i = 0; i < 3 + (k % 2); i++) T.set(fx + i, 2, OC, 1.6); } }
    // the bed: puddled clay, the rubble under it, the earth
    for (let xx = 0; xx < S; xx++) { T.set(xx, 10, DT, 0.6); T.set(xx, 12, DT, 1.4); }
    for (let k = 0; k < 46; k++) pebble(T, r() * S, 15 + r() * 14, 1.6 + r() * 2.4, 1.2 + r() * 1.4, k % 3 ? GR : LS, 2.6);
    for (let k = 0; k < 70; k++) pebble(T, r() * S, 36 + r() * 86, 1.6 + r() * 2.4, 1.4 + r() * 0.8, k % 4 ? GR : LS, 2.6);
    return sealFloor(T).img(); } },

  // ---- RING KERB
  { k: 'mn_floor_ring_kerb', title: 'ring kerb in section: oak capping rail over kerb boards painted in ochre and dull blue stripes, sand', kind: 'floor', paint() {
    const T = new Tx(S), r = rng(6501);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, y < 18 ? WD : y < 24 ? FC : DT, y < 18 ? 1.6 : y < 24 ? 1.6 : y < 30 ? 1.2 : 2);
    // the capping rail: rows 0..3, lit and whole along the top, a rounded nosing, its scarf joints
    for (let x = 0; x < S; x++) { T.set(x, 0, WD, 4.4); T.set(x, 1, WD, 3.6); T.set(x, 2, WD, 2.6); T.set(x, 3, WD, 1.2); T.set(x, 4, DP, 0.6); }
    for (const sx of [21, 90]) { for (let k = 0; k < 4; k++) T.set(sx + k * 2, k, WD, 1); rivet(T, sx + 4, 1, IR, 3); }
    // the kerb boards: stripes of their own widths, ochre and dull blue turn about, the paint kicked off low and along the top
    let x = 0, c = 0; while (x < S) { let w = 9 + Math.floor(r() * 8); if (S - x - w < 8) w = S - x; for (let i = 0; i < w; i++) for (let y = 5; y < 16; y++) {
        const X = x + i, kicked = (y > 12 && hash(X >> 1, y, 6502) < 0.35) || (y === 5 && hash(X, 5, 6503) < 0.3), edge = i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0;
        if (kicked) T.set(X, y, WD, 2 + edge); else T.set(X, y, c ? GL : OC, (c ? 1.4 : 2.2) + edge + (y === 5 ? 0.6 : y === 15 ? -0.6 : 0)); }
      x += w; c ^= 1; }
    for (let x2 = 0; x2 < S; x2++) { T.set(x2, 16, WD, 0.6); T.set(x2, 17, DP, 0.6); }
    // board joints at their own places, a nail at each; scuffs and a dent from a hoof
    let bj = 14; while (bj < S) { for (let y = 5; y < 16; y++) T.set(bj, y, WD, 0.6); T.set(bj + 1, 7, IR, 3); T.set(bj - 1, 13, IR, 2.6); bj += 38 + Math.floor(r() * 20); }
    for (const [dx, dy] of [[47, 9], [112, 11]]) { for (let i = 0; i < 4; i++) { T.set(dx + i, dy, WD, 0.6); T.set(dx + i, dy + 1, WD, i > 1 ? 3 : 1.4); } }
    // the sand banked against its foot, raked up a little, and the clay under
    for (let x2 = 0; x2 < S; x2++) { const h = 18 - Math.round(1.5 + Math.sin(x2 * 0.17) * 1.2); for (let y = h; y < 24; y++) T.set(x2, y, FC, y === h ? 2.6 : y < h + 2 ? 2 : 1.2); }
    for (let k = 0; k < 24; k++) { const sx = Math.floor(r() * S), sy = 19 + Math.floor(r() * 4); T.set(sx, sy, FC, 2.4); T.set(sx + 1, sy, FC, 2); }
    for (let k = 0; k < 30; k++) pebble(T, r() * S, 32 + r() * 90, 1.4 + r() * 2, 1.2, GR, 1.4);
    return sealFloor(T).img(); } },

  // ---- PIT GRATE
  { k: 'mn_floor_pit_grate', title: 'grated pit cover in section: cross rod over bearing bars end-on, the pit dark through the slots, piers', kind: 'floor', paint() {
    const T = new Tx(S), r = rng(6601);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, DP, y < 10 ? 0 : y < 60 ? (pfbm(x, y, 4, 4, 6602, S) > 0.6 ? 1 : 0) : 0);
    // the bearing bars cut end-on: 2 wide, 7 deep, at a hand-forged pitch of 5..7; the cross rod over them along the top
    let x = 0; const bars = []; while (x < S) { bars.push(x); x += [6, 6, 5, 7, 6, 6, 7, 5][bars.length % 8]; } if (S - bars[bars.length - 1] < 4) bars.pop();
    for (const bx of bars) { for (let y = 0; y < 8; y++) { T.set(bx, y, IR, y === 7 ? 1 : 2.4); T.set(bx + 1, y, IR, y === 7 ? 1.4 : 3.4); } if (hash(bx, 1, 6603) < 0.35) rustRun(T, bx, 3, 5, bx); }
    for (let xx = 0; xx < S; xx++) { T.set(xx, 0, IR, 4.4); T.set(xx, 1, IR, hash(xx >> 2, 1, 6604) < 0.3 ? 2.4 : 3); }
    for (let xx = 0; xx < S; xx++) if (T.ramp(xx, 2) === DP) { T.set(xx, 2, DP, 0); }
    // a flat bearer under the bars, bolted to the piers, and the piers themselves: rough gritstone at long spacings
    for (let xx = 0; xx < S; xx++) { T.set(xx, 8, IR, 3); T.set(xx, 9, IR, 2); T.set(xx, 10, IR, 0.6); }
    for (const bx of bars) if (hash(bx, 2, 6605) < 0.5) rustRun(T, bx + 1, 11, 3 + Math.floor(hash(bx, 3, 6605) * 5), bx + 7);
    let px = 14; while (px < S) { const w = 14 + Math.floor(r() * 6);
      for (let y = 11; y < 60; y++) for (let i = 0; i < w; i++) { const course = md(y - 11, 9) === 8, head = md(i + (Math.floor((y - 11) / 9) % 2 ? 7 : 0), w) === 0;
        T.set(px + i, y, GR, course || head ? 0.6 : i === w - 1 ? 3 : i === 0 ? 1 : y < 13 ? 2.6 : 2 - (y > 40 ? 0.4 : 0)); }
      rivet(T, px + 3, 8, IR, 4); rivet(T, px + w - 5, 8, IR, 4); px += w + 34 + Math.floor(r() * 26); }
    // far down, the pit floor's litter just catching light
    for (let k = 0; k < 14; k++) { const sx = Math.floor(r() * S), sy = 54 + Math.floor(r() * 6); if (T.ramp(sx, sy) === DP) { T.set(sx, sy, DP, 2); T.set(sx + 1, sy, DP, 1.6); } }
    for (let y = 60; y < S; y++) for (let xx = 0; xx < S; xx++) T.set(xx, y, BK, y === 60 ? 2 : 0);
    for (let k = 0; k < 30; k++) pebble(T, r() * S, 66 + r() * 56, 1.4 + r() * 2, 1.2, BK, 1);
    return sealFloor(T).img(); } },
];
