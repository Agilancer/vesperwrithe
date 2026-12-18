// The Menagerie's surfaces, part D: five ceilings (roster in _surfaces_a.mjs). A ceiling shows its bottom 32 rows; its bottom row
// meets the room's air; its hidden row 0 repeats the bottom row so the tile closes on the torus.
//  mn_ceil_aviary_dome     128  the aviary dome from inside: an iron ring beam along the bottom, riveted, the ribs springing from
//                               it on gussets and leaning in toward the crown, a purlin ring, the netting sagging between, the dark
//  mn_ceil_hoist_beams     128  cage-hoist beams: a strapped oak main beam along the bottom, the cross joists end-on on it at their
//                               own spacings, pulley blocks hung between them, their chain falls before the beam, the roof's dark and boarding above
//  mn_ceil_kennel_vault    128  a low gritstone barrel vault: long rough stones on 8 px courses darkening to the crown, two ribs
//                               at uneven spacing, the springing course along the bottom with its drip, soot about the crown
//  mn_ceil_trapeze_rig     128  the rigging over the ring: a timber truss along the bottom (chords, struts at uneven panels, iron
//                               fish plates and bolts), rope falls running up through blocks into the dark of the canvas
//  mn_ceil_hayloft         128  a hayloft from below: a tie beam and two posts of the loft's frame, the hay heaped in each bay
//                               under the dark, the board ends cut across with straw through the gaps, a joist along the bottom in shade
import { Tx, masonry, gritFaces, knotNet, pfbm, walk, hash, rng, GR, LS, DP, IR, WD, OC, GB, FC, GL, DT, BK, BZ, rivet, rustRun, rope, strawMat, sealCeil } from './_surfaces_kit.mjs';

const S = 128, md = (a, n) => ((a % n) + n) % n;

export const ITEMS = [
  // ---- AVIARY DOME
  { k: 'mn_ceil_aviary_dome', title: 'aviary dome from inside: riveted ring beam, ribs on gussets, knotted net sagging between them, torn', kind: 'ceiling', paint() {
    const T = new Tx(S), r = rng(7101);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const m = pfbm(x, y, 2, 2, 7102, S); T.set(x, y, DP, m > 0.6 ? 2.6 : 2); }
    // the ribs: T-section iron, nearly upright at the ring beam, leaning toward the crown as they rise
    const ribs = [[9, 1], [52, -1], [97, 1]], ribX = (x0, d, y) => x0 + d * 10 * ((112 - y) / 112) ** 1.8;
    // the netting between them: knotted cord of uneven mesh, sagging in each bay between the ribs, torn in one
    knotNet(T, { seed: 7105, h: 108, b: 1.6, sag: (x, y) => { let nd = 99; for (const [x0, d] of ribs) nd = Math.min(nd, Math.abs(md(x - ribX(x0, d, y) + 64, S) - 64)); return Math.round(4 * Math.sin((Math.PI / 2) * Math.min(1, nd / 18))); },
      hole: (x, y) => ((md(x - 76 + 64, S) - 64) / 9) ** 2 + ((y - 36) / 7) ** 2 < 1 });
    // a purlin ring across, the netting lashed to it
    for (let x = 0; x < S; x++) { const y = 58 + Math.round(1.5 * Math.sin((6.2832 * x) / S)); T.set(x, y, IR, 3); T.set(x, y + 1, IR, 2); T.set(x, y + 2, IR, 0.6); if (md(x, 6) < 2) T.set(x, y + 3, OC, 1.4); }
    for (const [x0, d] of ribs) { for (let y = 0; y < 112; y++) { const x = Math.round(ribX(x0, d, y)); T.set(x - 1, y, IR, 1); T.set(x, y, IR, 2.4); T.set(x + 1, y, IR, 3.4); T.set(x + 2, y, IR, 1.6); T.set(x + 3, y, DP, 0); }
      for (let y = 8 + (x0 % 5); y < 108; y += 13 + (x0 % 4)) { const x = Math.round(ribX(x0, d, y)); T.set(x, y, IR, 4); }
      // its gusset on the ring beam: a triangle of plate, riveted
      const xb = Math.round(ribX(x0, d, 110)); for (let j = 0; j < 8; j++) for (let i = -j; i <= j + 2; i++) T.set(xb + i, 102 + j, IR, i === j + 2 ? 3.4 : i === -j ? 1.4 : 2.4);
      rivet(T, xb - 3, 107, IR, 3); rivet(T, xb + 3, 107, IR, 3); rivet(T, xb, 104, IR, 3); }
    // the ring beam: a box girder of plate, its top flange lit, the web riveted at an uneven pitch, the bottom flange, the dark lip
    for (let x = 0; x < S; x++) { const rows = [4, 3.4, 2, 2, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2, 1.6, 3, 2.4, 1.4, 0.6]; rows.forEach((t, j) => T.set(x, 110 + j, IR, t)); }
    let rx = 3; while (rx < S) { rivet(T, rx, 113, IR, 3.4); rivet(T, rx, 118, IR, 3.4); rx += 6 + Math.floor(r() * 4); }
    for (const jx of [30, 75, 118]) for (let j = 112; j < 123; j++) { T.set(jx, j, IR, 1); T.set(jx + 1, j, IR, 3); }
    for (let k = 0; k < 6; k++) rustRun(T, Math.floor(r() * S), 121, 3 + Math.floor(r() * 4), k + 3);
    return sealCeil(T).img(); } },

  // ---- HOIST BEAMS
  { k: 'mn_ceil_hoist_beams', title: 'cage-hoist beams: strapped oak main beam, cross joists end-on, pulley blocks and chains, roof dark', kind: 'ceiling', paint() {
    const T = new Tx(S), r = rng(7201);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, WD, 0);
    // the roof far above: boarding in long dark lengths, a tie beam across in shade
    for (let y = 0; y < 28; y += 5) for (let x = 0; x < S; x++) { T.set(x, y, WD, 1); if (md(x * 7 + y * 3, 53) < 2) T.set(x, y, DP, 0); }
    for (let x = 0; x < S; x++) { T.set(x, 34, WD, 1.4); for (let j = 35; j < 42; j++) T.set(x, j, WD, j === 41 ? 0 : 0.6); }
    // the cross joists end-on, resting on the main beam: sawn ends, chamfered, an iron stirrup, at their own spacings
    const joists = []; let x = 6; while (x < S - 8) { const w = 11 + Math.floor(r() * 4); joists.push([x, w]); x += w + 16 + Math.floor(r() * 18); }
    for (const [jx, w] of joists) { for (let j = 0; j < 14; j++) for (let i = 0; i < w; i++) { const ch = (i === 0 || i === w - 1) && (j === 0 || j === 13); if (ch) continue;
        T.set(jx + i, 94 + j, WD, i === w - 1 ? 3.4 : i === 0 ? 1.4 : j === 0 ? 3 : j === 13 ? 1 : 2.2 - (md(i * 3 + j, 9) === 0 ? 0.6 : 0)); }
      for (let j = 5; j < 10; j++) T.set(jx + (w >> 1) + (j > 7 ? 1 : 0), 94 + j, WD, 0.6);
      for (let j = 0; j < 14; j++) T.add(jx - 1, 94 + j, -0.6); }
    // pulley blocks hung under two of the joists' neighbours: shell, sheave, the chain over it, one fall hanging down before the beam
    const blocks = joists.length > 2 ? [joists[0], joists[2]] : joists;
    for (const [jx, w] of blocks) { const bx = jx + w + 4, by = 80;
      for (let j = -40; j < 0; j++) { T.set(bx + 3, by + j, IR, md(j, 2) ? 3.4 : 2); }
      for (let j = 0; j < 14; j++) for (let i = 0; i < 8; i++) { const e = ((i - 3.5) / 4) ** 2 + ((j - 6.5) / 7) ** 2; if (e > 1) continue; T.set(bx + i, by + j, WD, i > 5 ? 3.4 : i < 2 ? 1.2 : 2.4); }
      for (let j = 3; j < 11; j++) { T.set(bx + 3, by + j, IR, 1); T.set(bx + 4, by + j, IR, 3); } T.set(bx + 3, by + 14, IR, 3); T.set(bx + 3, by + 15, IR, 2);
      for (const [cx, n] of [[bx - 1, 30], [bx + 8, 18]]) for (let j = 0; j < n; j++) { const yy = by + 6 + j; if (md(j, 2)) { T.set(cx, yy, IR, 3.4); T.set(cx, yy + 1, IR, 1.6); } else { T.set(cx - 1, yy, IR, 2.4); T.set(cx + 1, yy, IR, 3); } }
      const hy = by + 6 + 30; for (const [i, j, t] of [[0, 0, 3], [0, 1, 3.4], [-1, 2, 2], [1, 2, 3.4], [-1, 3, 2], [1, 3, 3], [0, 4, 2.6], [2, 2, 3], [2, 1, 2]]) T.set(bx - 1 + i, hy + j, IR, t); }
    // the main beam along the bottom: oak, lit along its top arris, a long check, iron straps round it at their own places, bolts
    for (let xx = 0; xx < S; xx++) { const rows = [3.6, 3, 2.4, 2.4, 2.2, 2.4, 2.4, 2.2, 2.4, 2.2, 2, 2, 1.6, 1.6, 1.4, 1.2, 1, 1, 0.6, 0.2]; rows.forEach((t, j) => T.set(xx, 108 + j, WD, t - (j > 1 && j < 15 && hash(xx >> 3, j, 7202) < 0.2 ? 0.6 : 0))); }
    for (let xx = 18; xx < 62; xx++) { T.set(xx, 114, WD, 0.6); T.add(xx, 115, 0.8); }
    for (const sx of [12, 63, 101]) { for (let j = 108; j < S; j++) for (let i = 0; i < 4; i++) T.set(sx + i, j, IR, i === 3 ? 3.4 : i === 0 ? 1.4 : 2.4 - (j > 118 ? 0.8 : 0)); rivet(T, sx + 1, 111, IR, 3.4); rivet(T, sx + 1, 119, IR, 3.4); rustRun(T, sx + 1, 121, 5, sx); }
    return sealCeil(T).img(); } },

  // ---- KENNEL VAULT
  { k: 'mn_ceil_kennel_vault', title: 'low gritstone barrel vault: rough courses darkening to the crown, two chamfered ribs, springing course', kind: 'ceiling', paint() {
    const T = new Tx(S), r = rng(7301);
    // the vault's courses: 8 px coursed gritstone, long rough-pitched stones, turning darker as the vault turns away overhead
    const M = masonry(S, 7301, { len: [24, 52], rough: 1, y0: 0 });
    gritFaces(T, M, 7304, { base: (b) => [LS, 2 - Math.max(0, (96 - b.y) / 96) * 1 - (hash(b.id, 5, 7305) < 0.15 ? 0.5 : 0)], chip: 0.3, grain: 56, mortar: () => [LS, 0] });
    // soot about the crown, where the lamps were hung
    for (let yy = 0; yy < 46; yy++) for (let xx = 0; xx < S; xx++) if (pfbm(xx, yy, 4, 2, 7303, S) > 0.55 + yy / 120) T.add(xx, yy, -0.8);
    // two transverse ribs: chamfered stones, lit east, a dark chamfer west, their joints radial to the vault
    for (const [rx, w] of [[16, 11], [86, 12]]) { for (let yy = 0; yy < 112; yy++) for (let i = 0; i < w; i++) { const j0 = md(yy, 13) === 12;
        T.set(rx + i, yy, GR, j0 ? 1 : i === 0 ? 1.4 : i === 1 ? 2 : i === w - 1 ? 2 : i === w - 2 ? 4 : 3 - (yy < 40 ? 0.6 : 0)); }
      for (let yy = 0; yy < 112; yy++) { T.add(rx - 1, yy, -1); } }
    // the springing course: a lit bevel, its face, a drip, the dark lip where it meets the air
    for (let xx = 0; xx < S; xx++) { [4.4, 3.6, 3, 2.6, 2.6, 2.4, 2, 1, 0.4].forEach((t, j) => T.set(xx, 112 + j, GR, t)); for (let j = 121; j < S; j++) T.set(xx, j, BK, j === S - 1 ? 1 : j > 124 ? 2 : 3); }
    let jx = 7; while (jx < S) { for (let j = 113; j < 119; j++) T.set(jx, j, GR, 1); for (let j = 121; j < S; j++) T.set(jx + 9, j, BK, 1); jx += 30 + Math.floor(r() * 22); }
    for (const [rx, w] of [[16, 11], [86, 12]]) for (let i = -2; i < w + 2; i++) { T.set(rx + i, 111, GR, 1); T.set(rx + i, 110, GR, i > w / 2 ? 4 : 3); }
    return sealCeil(T).img(); } },

  // ---- TRAPEZE RIG
  { k: 'mn_ceil_trapeze_rig', title: 'trapeze rigging: a timber truss with iron fish plates, rope falls up through blocks into the canvas', kind: 'ceiling', paint() {
    const T = new Tx(S), r = rng(7401);
    // the canvas far above in deep shade, its widths just told apart (the red gone brown in the dark)
    const widths = [26, 19, 31, 22, 30]; let x = 0, c = 0; for (const w of widths) { for (let i = 0; i < w; i++) for (let y = 0; y < S; y++) T.set(x + i, y, c ? FC : GL, 0); x += w; c ^= 1; }
    // rope falls: from blocks on the truss up into the dark, at their own angles; two blocks hung under the canvas
    const falls = [[14, 96, 26, 0], [40, 96, 30, 0], [71, 96, 58, 0], [104, 96, 118, 0], [111, 96, 124, 0]];
    for (const [x0, y0, x1, y1] of falls) rope(T, x0, y0, x1, y1, OC, 1.6, { th: 1 });
    for (const [bx, by] of [[28, 30], [60, 44]]) { for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) { const e = ((i - 2.5) / 3) ** 2 + ((j - 4.5) / 5) ** 2; if (e <= 1) T.set(bx + i, by + j, WD, i > 3 ? 3 : i < 2 ? 1 : 2); }
      for (let j = -8; j < 0; j++) T.set(bx + 3, by + j, OC, 1.6); rope(T, bx, by + 6, bx - 8, 96, OC, 1.4, { th: 1 }); rope(T, bx + 5, by + 6, bx + 12, 96, OC, 1.8, { th: 1 }); }
    // the truss: top chord, bottom chord, struts in panels of their own lengths (an N, a W), iron fish plates and bolts at the nodes
    const top = 98, bot = 116;
    for (let xx = 0; xx < S; xx++) { [3.4, 2.6, 2.2, 1].forEach((t, j) => T.set(xx, top + j, WD, t)); [3.4, 2.6, 2.4, 2.2, 2.2, 1.6, 1, 0.4].forEach((t, j) => T.set(xx, bot + j, WD, t)); }
    for (let y = bot + 8; y < S; y++) for (let xx = 0; xx < S; xx++) T.set(xx, y, WD, y === S - 1 ? 0.2 : 0.6);
    const nodes = []; x = 4; while (x < S) { nodes.push(x); x += 22 + Math.floor(r() * 12); } if (S + nodes[0] - nodes[nodes.length - 1] < 20) nodes.pop();
    nodes.forEach((nx, k) => { for (let y = top + 4; y < bot; y++) { T.set(nx, y, WD, 1.4); T.set(nx + 1, y, WD, 2.4); T.set(nx + 2, y, WD, 3); }
      const nx2 = k + 1 < nodes.length ? nodes[k + 1] : nodes[0] + S, up = k % 2 === 0;
      walk(nx + 3, up ? bot - 1 : top + 4, nx2 - 1, up ? top + 4 : bot - 1, (px, py) => { T.set(px, py, WD, 2.4); T.set(px, py + 1, WD, 1.4); T.set(px + 1, py, WD, 3); });
      for (const ny of [top, bot]) { for (let j = -1; j < 5; j++) for (let i = -1; i < 5; i++) T.set(nx + i, ny + j, IR, j === -1 ? 3 : i === 4 ? 2.6 : i === -1 ? 1 : 1.8); rivet(T, nx + 1, ny + (ny === top ? 1 : 2), IR, 3.4); } });
    for (const [x0] of falls) { for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) T.set(x0 + i, top - 3 + j, IR, j === -1 ? 3.4 : 2.2); }
    return sealCeil(T).img(); } },

  // ---- HAYLOFT
  { k: 'mn_ceil_hayloft', title: 'a hayloft floor from below: a joist in shade, board ends with straw hanging through, hay heaped above', kind: 'ceiling', paint() {
    const T = new Tx(S), r = rng(7501);
    // the hay in the loft above: matted, banded as it was pitched up, darker away from the light
    for (let y = 0; y < 100; y++) for (let x = 0; x < S; x++) { const m = pfbm(x, y, 4, 3, 7502, S); T.set(x, y, m > 0.62 ? OC : DT, m > 0.62 ? 0.2 : 1.4); }
    strawMat(T, 0, 0, S, 98, 7503, { per: 16, maxLen: 7, spread: 0.9, bT: 1.2, paleT: 0.6, R2: GB, pale: 0.06, node: false });
    // the loft's own frame: a tie beam across in the dark under the roof, two posts of their own widths down to the floor; the hay
    // heaped in each bay between them, the dark of the loft above it, its top rim catching the light
    const posts = [[21, 6], [83, 7]];
    const heap = (xx) => { const [a, b] = xx < 21 ? [-38, 21] : xx < 83 ? [27, 83] : [90, 149], u = (xx - a) / (b - a); return Math.round(68 - 30 * Math.sqrt(Math.sin(Math.PI * Math.min(1, Math.max(0, u)))) - 2 * Math.sin(xx * 0.37)); };
    for (let xx = 0; xx < S; xx++) { const hy = heap(xx); for (let y = 0; y < hy; y++) T.set(xx, y, BK, pfbm(xx, y, 3, 2, 7506, S) > 0.6 ? 1 : 0.4);
      T.set(xx, hy, OC, 2); T.set(xx, hy + 1, OC, 1.4); if (hash(xx, 1, 7507) < 0.3) T.set(xx, hy - 1, OC, 1); }
    for (let xx = 0; xx < S; xx++) [2.6, 2, 1.6, 1.6, 1.4, 1, 0.6, 0].forEach((t, j) => T.set(xx, 16 + j, BZ, t - (j > 0 && j < 6 && hash(xx >> 2, j, 7508) < 0.2 ? 0.5 : 0)));
    for (const [px, w] of posts) for (let y = 24; y < 100; y++) for (let i = 0; i < w; i++) T.set(px + i, y, BZ, i === 0 ? 0.6 : i === w - 1 ? 2.6 : i === w - 2 ? 2 : 1.4 - (hash(px + i, y >> 2, 7509) < 0.15 ? 0.5 : 0));
    for (const [px, w] of posts) for (let i = -2; i < w + 2; i++) T.add(px + i, 24, -1);
    // the boards cut across: ends of their own widths with gaps between, the straw hanging through the gaps
    let x = 0; const gaps = []; while (x < S) { let w = 9 + Math.floor(r() * 8); if (S - x - w < 7) w = S - x; for (let i = 0; i < w; i++) for (let j = 0; j < 7; j++) T.set(x + i, 100 + j, WD, i === w - 1 ? 0.6 : j === 0 ? 2.4 : j === 6 ? 1 : i === w - 2 ? 3 : 2 - (md(i + j * 2, 5) === 0 ? 0.6 : 0)); gaps.push(x + w - 1); x += w; }
    for (const g of gaps) { const n = 3 + Math.floor(r() * 9); for (let j = 0; j < 7; j++) T.set(g, 100 + j, DP, 0); for (let k = 0; k < 2; k++) { const len = n - k * 3; if (len < 2) continue; for (let j = 0; j < len; j++) T.set(g + (k ? 1 : 0) + (j > len * 0.6 ? (k ? 1 : -1) : 0), 107 + j, OC, j === len - 1 ? 1 : 2.2); } }
    // the space between the board ends and the joist, dark; the joist side-on, set back in shade, lit only along its top
    for (let y = 107; y < 112; y++) for (let xx = 0; xx < S; xx++) if (T.ramp(xx, y) !== OC) T.set(xx, y, DP, 0.6);
    for (let xx = 0; xx < S; xx++) { [2.6, 2, 1.6, 1.6, 1.4, 1.6, 1.6, 1.4, 1.6, 1.4, 1.2, 1.2, 1, 1, 0.6, 0.2].forEach((t, j) => { if (T.ramp(xx, 112 + j) !== OC) T.set(xx, 112 + j, WD, t - (j > 1 && j < 13 && hash(xx >> 3, j, 7504) < 0.2 ? 0.5 : 0)); }); }
    for (const sx of [30, 97]) for (let j = 112; j < S; j++) { T.set(sx, j, IR, 2); T.set(sx + 1, j, IR, 3); T.set(sx + 2, j, IR, 1.4); }
    return sealCeil(T).img(); } },
];
