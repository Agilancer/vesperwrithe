// The Castle Approach scenery: FRONT-layer pieces (at 'floor', layer 'front', drawn over Straker: all low, none over 40; roster in _scenery_w.mjs).
import { mk, item, over, Shape, render, block, bolt, rope, strand, rime, shade, lichen, thorn, leaf, basalt, H, idx, cl, lerp, OL, ST, DP, I, BK, LF, WD, MB, GR, EA, CY, RB, BN, DT } from './_scenery_kit2.mjs';
const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });

// ------------------------------------------------------------ sx_thorn_tuft
// a low black thorn rooted in a crack of the road's edge, its stems combed flat to the left by the wind off the crag, a few leaves, rime on the tops
const thornTuft = () => mk(48, 28, (img) => {
  // the root boss and a little crust of grit round it
  for (let x = 28; x <= 38; x++) for (let y = 24; y <= 26; y++) img.px(x, y, y === 24 ? EA[3] : EA[2]);
  for (const [x, w] of [[25, 4], [39, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, 26, ST[3]); if (i > 0 && i < w - 1) img.px(x + i, 25, ST[4]); }
  const stems = [[[34, 24], [28, 18], [19, 13], [9, 11], [3, 12]], [[33, 24], [27, 21], [18, 19], [8, 19.5]], [[35, 24], [32, 15], [25, 8], [16, 4], [10, 3.5]],
    [[36, 24], [36, 17], [33, 10], [28, 6]], [[37, 25], [40, 20], [41, 14], [38, 9]], [[32, 25], [24, 24.5], [15, 24.5]]];
  stems.forEach((pts, i) => { const P = thorn(img, pts, i < 3 ? 2.6 : 2, { seed: i + 21, every: 4.5 }); if (i < 4) { const m = P[Math.floor(P.length * 0.55)]; thorn(img, [[m[0], m[1]], [m[0] - 4, m[1] - 2.5 + (i % 2) * 3], [m[0] - 8, m[1] - 3 + (i % 2) * 5]], 1.4, { seed: i + 31, every: 4 }); } });
  for (const [x, y, d, b] of [[14, 12, -1, 1], [22, 9, -1, 0], [12, 19, -1, 0], [29, 6, -1, 0], [20, 17, -1, 1], [38, 12, 1, 0]]) leaf(img, x, y, d, !!b);
  rime(img, 12, 42, { seed: 4, dens: 0.25 });
  return []; });

// ------------------------------------------------------------ sx_grit_pebbles
// grit and chips swept into the lee of the road: broken-off prism shards of basalt (flat-faced, sharp), small pebbles, grit in a low drift
const gritPebbles = () => mk(48, 12, (img) => {
  // the grit bed: a low drift, darker under, lit on its crest in short runs
  for (let x = 2; x <= 45; x++) { const h = Math.round(2.2 + Math.sin(x / 6.5) * 1.2 + Math.sin(x / 2.3 + 1) * 0.5 - (x < 6 || x > 41 ? 1.4 : 0)); for (let j = 0; j < h; j++) { const y = 10 - j; img.px(x, y, j === h - 1 ? (H(x >> 1, 3, 2) > 0.5 ? ST[4] : ST[3]) : j === 0 ? DP[2] : DP[3]); } }
  // the shards: little prisms lying side-on, each two or three faces
  const shard = (x, y, w, h, flip) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const s = flip ? w - 1 - i : i; if (j < h - 1 && s + j < 1) continue; if (j === 0 && s > w - 2) continue;
      img.px(x + i, y + j, j === 0 ? ST[5] : i === w - 1 ? ST[4] : i < 2 ? DP[4] : ST[3]); } };
  shard(8, 5, 6, 4, false); shard(19, 6, 4, 3, true); shard(28, 4, 7, 5, false); shard(37, 6, 5, 3, true); shard(14, 8, 3, 2, false);
  // pebbles: rounded, lit on the upper right
  for (const [x, y, w] of [[24, 8, 3], [33, 8, 2], [5, 8, 2], [43, 8, 2]]) for (let i = 0; i < w; i++) { img.px(x + i, y, i === w - 1 ? ST[5] : ST[4]); img.px(x + i, y + 1, i === 0 ? DP[3] : ST[3]); }
  rime(img, 28, 34, { seed: 5, dens: 0.9, only: (x, y) => y < 6 });
  return []; });

// ------------------------------------------------------------ sx_fallen_bolts
// two crossbow bolts (14 px: 38 cm): one snapped in two on the road, the other driven slanting into the grit with its vanes up
const bolt3 = (img, x0, y0, x1, y1, o = {}) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
  for (let s = 0; s <= L; s += 0.5) { const x = Math.round(x0 + ux * s), y = Math.round(y0 + uy * s); img.px(x, y, WD[3]); img.px(x - Math.round(uy), y + Math.round(ux) === y ? y + 1 : y + 1, WD[2]); }
  if (o.head) { const hx = Math.round(x1), hy = Math.round(y1); img.px(hx, hy, I[4]); img.px(hx + Math.round(ux), hy + Math.round(uy), I[3]); img.px(hx - Math.round(uy), hy + Math.round(ux), I[2]); img.px(hx, hy + 1, I[2]); }
  if (o.vanes) { const vx = Math.round(x0), vy = Math.round(y0); for (let k = 0; k < 3; k++) { img.px(vx + Math.round(ux * k), vy + Math.round(uy * k) - 1, BN[3]); img.px(vx + Math.round(ux * k), vy + Math.round(uy * k) + 1, BN[1]); } } };
const fallenBolts = () => mk(38, 16, (img) => {
  // a low smear of grit the second bolt stands in
  for (let x = 22; x <= 34; x++) { const h = x > 25 && x < 31 ? 2 : 1; for (let j = 0; j < h; j++) img.px(x, 14 - j, j === h - 1 ? ST[4] : DP[3]); }
  // the snapped bolt: the head half lying, the vane half a little apart, broken ends splintered
  bolt3(img, 3, 12, 11, 12.5, { vanes: true }); bolt3(img, 13, 13, 20, 13, { head: true });
  img.px(12, 12, WD[4]); img.px(12, 13, WD[2]); img.px(13, 12, WD[4]);
  // the driven bolt: in at the foot, vanes up and to the right
  bolt3(img, 32, 3, 26, 13, {}); for (const [x, y, c] of [[32, 2, BN[3]], [33, 2, BN[2]], [33, 3, BN[2]], [34, 4, BN[1]], [31, 3, BN[2]], [32, 4, BN[1]], [33, 5, BN[1]]]) img.px(x, y, c);
  return []; });

// ------------------------------------------------------------ sx_kerb_corner
// the end of a road kerb: a long dressed block with a chamfered top edge, its end rounded where wheels have struck it, scored along its face by
// tyres; frost in the joint with the next block, wind-burnt grass in the angle at its foot
const kerbCorner = () => mk(38, 18, (img) => {
  const sh = new Shape(38, 18); sh.poly([[9, 4], [33, 4], [33, 16], [3, 16], [3, 10], [5, 6.5]], 1); sh.rect(33, 5, 3, 11, 2);
  render(img, sh, { 1: { R: CY, b: 3, mode: 'box', hi: 2, rt: 1, lf: 1, lo: 1, tone: (x, y) => (H(x >> 2, y >> 1, 3) > 0.8 ? -1 : 0) }, 2: { R: CY, b: 2, mode: 'box', hi: 1, lf: 0, lo: 1 } });
  // the chamfer: a second lit band under the arris
  for (let x = 6; x <= 32; x++) if (sh.get(x, 5)) img.px(x, 5, CY[4]);
  // tyre scores along the face, deeper toward the struck end
  for (const [y, a, b] of [[10, 5, 22], [13, 4, 15]]) for (let x = a; x <= b; x++) { if (!sh.get(x, y)) continue; img.px(x, y, CY[1]); if (x % 4 !== 0) img.px(x, y + 1, CY[4]); }
  // the joint with the next block (a dark slot, rime in it)
  for (let y = 5; y <= 15; y++) img.px(33, y, CY[0]); for (const y of [5, 6, 9]) img.px(33, y, MB[6]);
  lichen(img, 26, 7, 7, 4);
  // grass in the angle at its foot, burnt by the wind and combed left
  for (const [x, h, l] of [[1, 5, -2], [3, 7, -3], [5, 4, -1], [34, 6, -3], [36, 4, -2]]) for (let j = 0; j < h; j++) img.px(x + Math.round((j / h) * l), 16 - j, j > h - 3 ? RB[2] : j > 1 ? GR[2] : LF[2]);
  rime(img, 3, 36, { seed: 7, dens: 0.6, only: (x, y) => y < 7 });
  return []; });

// ------------------------------------------------------------ sx_frost_drift
// a low drift of rime and old snow, wind-carved: a crested lip on the windward (east) end, a long tail into the lee, grit blown across it in
// lines, a few dark pebbles through it. Pale, cold and low.
const frostDrift = () => mk(54, 11, (img) => {
  const top = (x) => { const u = (x - 2) / 49; if (u < 0 || u > 1) return null; const crest = 0.78, h = u < crest ? 1 + 6.2 * Math.pow(u / crest, 1.5) : 7.2 - (u - crest) / (1 - crest) * 6.4; return 10 - Math.round(h + Math.sin(x / 3.1) * 0.3); };
  for (let x = 2; x <= 51; x++) { const t = top(x); if (t === null) continue; for (let y = t; y <= 10; y++) { const d = y - t, lee = x < 41;
      let c = d === 0 ? (x > 30 && x < 43 ? MB[7] : MB[6]) : d === 1 ? MB[6] : d < 4 ? MB[5] : MB[4]; if (!lee && d > 0) c = d < 3 ? MB[5] : MB[4]; if (x >= 43 && d > 0) c = d < 2 ? MB[4] : MB[3]; if (y === 10) c = MB[3]; img.px(x, y, c); } }
  // the cornice under the crest: an overhanging lip in shade
  for (let x = 42; x <= 45; x++) { const t = top(x); img.px(x, t + 1, MB[3]); }
  // grit lines blown across the lee slope, along the wind
  for (const [x0, x1, dy] of [[8, 18, 2], [14, 27, 3], [24, 33, 2], [30, 38, 4]]) for (let x = x0; x <= x1; x++) { const t = top(x); if (t === null) continue; if ((x + dy) % 5 === 4) continue; img.px(x, t + dy, MB[4]); }
  // pebbles through the snow
  for (const [x, y] of [[12, 8], [36, 6], [47, 7]]) { img.px(x, y, ST[4]); img.px(x + 1, y, ST[5]); img.px(x, y + 1, DP[3]); img.px(x + 1, y + 1, ST[3]); }
  return []; });

export const ITEMS = [
  front('sx_thorn_tuft', 'A low black thorn rooted in a crack at the road\'s edge, its stems combed flat to the left by the wind off the crag, a few leaves, rime on the tops', thornTuft),
  front('sx_grit_pebbles', 'Grit and chips swept into the lee of the road: broken prism shards of basalt, small pebbles, a low drift of grit', gritPebbles),
  front('sx_fallen_bolts', 'Two crossbow bolts: one snapped in two on the road, the other driven slanting into the grit with its pale vanes up', fallenBolts),
  front('sx_kerb_corner', 'The end of a road kerb: a dressed block with a chamfered arris, its end rounded where wheels struck it, tyre scores along its face, rime in the joint, wind-burnt grass at its foot', kerbCorner),
  front('sx_frost_drift', 'A low wind-carved drift of rime and old snow: a crested lip at its windward end, a long tail into the lee, grit blown across it in lines, dark pebbles through it', frostDrift),
];
