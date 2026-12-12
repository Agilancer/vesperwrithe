// Bellmourn at night: the rooms of src/town.js, painted from the same grids. Master ramps only, the one light from the
// upper front (the moon), hard bands, lamplight and window light baked as ramp shifts through a LightMap; the lodge's
// candles are patches (candlePools), as everywhere. Every prop is drawn by hand from rules here, placed by hand below.
//
// The props (each its own painter): timber-framed houses with lit and dark windows, shutters and flower boxes, chimneys
// (their smoke is the game's), lamp posts, market stalls with striped awnings and their goods, barrels, crates, sacks, a
// hand cart, the well, a lime tree, benches, hanging signs (high, on brackets), washing lines strung high between
// houses, cats on sills, a notice board, a woodpile, a water pump, hay, a milestone, fences, the forge with its hood and
// chimney, the anvil on its stump, the quench trough, the rack, a grindstone, the coal heap, the cathedral's west front
// and tower with the bell, its scaffold, the Tolling Bell inn and its stable, Malakor's covered cart, the town wall and
// the east gatehouse, and inside the lodge: the bed, a chest, a table and stool, the hearth, the stair and its rail.
import { Img, clamp, hash, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { LightMap, shifter, candlePools, coursed, dressed, archD, bellDevice, idx, treeline, mountains } from './env.mjs';
import { TILE } from '../../src/rooms.js';
import { SMITHY } from '../../src/town.js';

const S = E.stone, W = E.wood, PL = A.linen, SL = F.slate, CL = F.apron, GL = E.flame, IR = E.iron, LF = E.leaf, GR = E.grass, ER = E.earth;
const SH = shifter([S, W, PL, SL, CL, ER, GR, LF, IR, E.bark, A.crimson, F.teal, F.ochre, F.indigo, A.plum, A.jade, E.gold, F.olive, H.leather, E.water, F.cream]);
const h2 = (x, y, s = 0) => hash(x, y, s);

// ---------------------------------------------------------------- small helpers
function rect(img, x, y, w, h, c) { img.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), c); }
// a block lit from above: the top row light, the bottom row and the left edge in shade
function block(img, x, y, w, h, R, i, o = {}) {
  x = Math.round(x); y = Math.round(y);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, idx(R, j === 0 ? i + 1 : j === h - 1 || (o.side && k === 0) ? i - 1 : i));
}
function planks(img, x, y, w, h, R, i, pw = 6, vert = true, seed = 0) {
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const a = vert ? k : j, b = vert ? j : k, n = Math.floor(a / pw), seam = a % pw === pw - 1, knot = h2(n, Math.floor(b / 9), seed) > 0.93 && (b % 9) === 4 && a % pw === 2;
    img.px(x + k, y + j, idx(R, seam ? i - 1 : knot ? i - 1 : (h2(n, 0, seed) > 0.6 ? i + (a % pw === 0 ? 1 : 0) : i))); }
}
function line(img, x0, y0, x1, y1, c, w = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let a = 0; a < w; a++) img.px(x, y + a, c); } }
const sag = (x0, y0, x1, y1, s) => (x) => { const t = (x - x0) / (x1 - x0); return Math.round(y0 + (y1 - y0) * t + s * 4 * t * (1 - t)); };

// ---------------------------------------------------------------- the street
function cobbles(img, x0, x1, y0, y1) {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const row = Math.floor((y - y0) / 5), off = (row & 1) * 4, cx = Math.floor((x + off) / 8), lx = (x + off) % 8, ly = (y - y0) % 5, hv = h2(cx, row, 7);
    let c = ly === 4 || lx === 7 ? S[1] : ly === 0 ? S[hv > 0.6 ? 4 : 3] : S[hv > 0.75 ? 3 : 2];
    if (y - y0 > 10) c = ly === 4 || lx === 7 ? S[0] : S[hv > 0.7 ? 2 : 1];
    img.px(x, y, c);
  }
  for (let x = x0; x < x1; x++) img.px(x, y0, S[(x >> 3) & 1 ? 5 : 4]);   // the kerb of light along the top
}

// ---------------------------------------------------------------- windows, doors, houses
function windowAt(P, x, y, w, h, o = {}) {
  const { back: img, lm } = P, lit = o.lit !== false;
  rect(img, x - 2, y - 2, w + 4, h + 4, W[1]); rect(img, x - 2, y - 2, w + 4, 1, W[3]);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const mull = k === (w >> 1) || j === (h >> 1), pane = lit ? (j < h / 2 ? GL[4] : GL[3]) : (j < 2 ? E.sky[3] : E.sky[2]);
    img.px(x + k, y + j, mull ? W[0] : (lit && (k + j * 3) % 11 === 0 ? GL[5] : pane)); }
  rect(img, x - 3, y + h + 2, w + 6, 2, S[4]); rect(img, x - 3, y + h + 3, w + 6, 1, S[2]);   // the sill
  if (o.shutters) for (const sx of [x - 2 - Math.ceil(w / 2) - 1, x + w + 3]) { planks(img, sx, y - 2, Math.ceil(w / 2), h + 4, W, lit ? 2 : 1, 3, true, sx); rect(img, sx, y + 1, Math.ceil(w / 2), 1, IR[1]); rect(img, sx, y + h - 2, Math.ceil(w / 2), 1, IR[1]); }
  if (lit) { lm.disc(x + w / 2, y + h / 2, [[w * 0.5 + 9, 1]], 1.1); if (o.spill !== false) lm.region(x - 4, y + h + 4, x + w + 3, y + h + 22, (xx, yy) => ((yy - y - h) < 12 - Math.abs(xx - x - w / 2) * 0.5 ? 1 : 0)); }
  if (o.box) { rect(img, x - 3, y + h + 4, w + 6, 5, W[2]); rect(img, x - 3, y + h + 4, w + 6, 1, W[4]); for (let k = 0; k < w + 6; k += 2) { img.px(x - 3 + k, y + h + 3, (k >> 1) % 3 === 0 ? A.crimson[3] : GR[3]); img.px(x - 2 + k, y + h + 2, (k >> 1) % 2 ? GR[2] : (k % 3 ? A.plum[3] : E.gold[4])); } }
  if (o.cat) cat(img, x + w - 2, y + h + 2, o.cat);
}
function door(P, x, y0, w, h, R = W) {   // a closed door in its stone surround, a step, an iron ring
  const img = P.back; rect(img, x - 3, y0 - h - 3, w + 6, h + 3, S[2]); for (let j = 0; j < 3; j++) rect(img, x - 3 + j, y0 - h - 3 + j, w + 6 - 2 * j, 1, S[4 - j]);
  planks(img, x, y0 - h, w, h, R, 2, 5, true, x); rect(img, x, y0 - h + 4, w, 1, IR[1]); rect(img, x, y0 - 10, w, 1, IR[1]);
  rect(img, x + w - 5, y0 - h / 2, 2, 3, IR[4]); block(img, x - 4, y0 - 2, w + 8, 2, S, 3);
}
// a timber-framed house front: a stone ground storey, jettied plaster storeys above framed in black oak, a roof and a
// chimney. o: { floors, lit (per window), door, sign, roof: 'gable' | 'eave', hue (plaster ramp), chimney (x offset) }
function house(P, x, w, o = {}) {
  const { back: img, FLY: y0 } = P, floors = o.floors ?? 2, gh = o.ground ?? 52, fh = o.storey ?? 46, PR = o.hue || PL;
  coursed(img, x, y0 - gh, w, gh, S, { bh: 8, bw: 16, base: 2, seed: x, gy: 0, arris: 1 });
  let top = y0 - gh;
  for (let f = 0; f < floors; f++) {
    const jx = x - 3 * (f + 1), jw = w + 6 * (f + 1), yy = top - fh;
    rect(img, jx, top - 3, jw, 4, W[1]); rect(img, jx, top - 3, jw, 1, W[3]);    // the jetty beam
    for (let j = 0; j < fh - 3; j++) for (let k = 0; k < jw; k++) img.px(jx + k, yy + j, PR[(j < 2 ? 2 : 1) - (k < 2 ? 1 : 0) - (h2((jx + k) >> 2, (yy + j) >> 2, 3) > 0.86 ? 1 : 0)]);
    const posts = Math.max(2, Math.round(jw / 26)); for (let i = 0; i <= posts; i++) { const px = Math.round(jx + (i * (jw - 4)) / posts); rect(img, px, yy, 4, fh - 3, W[1]); rect(img, px + 3, yy, 1, fh - 3, W[2]); }
    rect(img, jx, yy, jw, 3, W[1]); rect(img, jx, yy + Math.round(fh * 0.55), jw, 2, W[1]);
    for (let i = 0; i < posts; i++) { const a = Math.round(jx + (i * (jw - 4)) / posts) + 4, b = Math.round(jx + ((i + 1) * (jw - 4)) / posts); if (b - a > 18 && (i + f) % 2 === 0) { line(img, a, yy + fh - 4, a + 10, yy + Math.round(fh * 0.55) + 1, W[1], 2); line(img, b - 1, yy + fh - 4, b - 11, yy + Math.round(fh * 0.55) + 1, W[1], 2); } }
    const nw = Math.max(1, Math.floor(jw / 46));
    for (let i = 0; i < nw; i++) { const wx = Math.round(jx + ((i + 0.5) * jw) / nw) - 6, lit = (o.lit || [1, 0, 1, 1, 0])[(i + f * 2) % 5]; windowAt(P, wx, yy + 9, 12, 14, { lit: !!lit, shutters: (i + f) % 2 === 0, box: f === 0 && i % 2 === 0, cat: o.cat && f === 0 && i === 0 ? o.cat : 0 }); }
    top = yy;
  }
  // the roof: slate in courses, a gable end towards the street or the eaves along it
  const rx = x - 3 * floors - 6, rw = w + 6 * floors + 12, RR = o.roofR || SL;
  if (o.roof === 'gable') { const peak = top - Math.round(rw * 0.55); for (let yy = peak; yy < top; yy++) { const t = (yy - peak) / (top - peak), hw = Math.round((rw / 2) * t); for (let k = -hw; k <= hw; k++) img.px(rx + rw / 2 + k, yy, Math.abs(k) >= hw - 2 ? W[1] : RR[(yy - peak) % 5 === 4 ? 1 : k < 0 ? 2 : 3]); }
    windowAt(P, Math.round(rx + rw / 2 - 5), top - Math.round(rw * 0.24), 10, 10, { lit: !!o.attic, spill: false }); }
  else { const rh = o.roofH ?? 26; for (let j = 0; j < rh; j++) { const inset = Math.round(j * 0.9); for (let k = inset; k < rw - inset; k++) img.px(rx + k, top - rh + j, j === rh - 1 ? W[1] : RR[(j % 5 === 4) ? 1 : ((k + (Math.floor(j / 5) & 1) * 4) % 8 === 0 ? 1 : j < 3 ? 4 : 3)]); } }
  if (o.chimney !== undefined) { const cx = x + o.chimney, ct = top - (o.roof === 'gable' ? Math.round(rw * 0.4) : 26) - 18; coursed(img, cx, ct, 12, top - ct, S, { bh: 6, bw: 8, base: 2, seed: cx }); block(img, cx - 2, ct - 3, 16, 3, S, 4); P.smoke.push([cx + 6, ct - 4]); }
  if (o.door !== undefined) door(P, x + o.door, y0, 20, 34);
  return top;
}

// ---------------------------------------------------------------- street furniture
function lamp(P, x, o = {}) {   // an iron post with a glazed lantern on top; its light is baked round it, its flame is the game's
  const { back: img, FLY: y0, lm } = P, h = o.h ?? 74, top = y0 - h;
  rect(img, x - 1, top + 12, 3, h - 12, IR[1]); rect(img, x, top + 12, 1, h - 12, IR[3]); block(img, x - 3, y0 - 6, 7, 6, IR, 2);
  rect(img, x - 5, top - 1, 11, 2, IR[3]); rect(img, x - 4, top + 1, 9, 10, IR[1]); rect(img, x - 3, top + 2, 7, 8, GL[3]); rect(img, x - 2, top + 2, 5, 3, GL[4]); rect(img, x - 4, top + 11, 9, 2, IR[2]); img.px(x, top - 2, IR[4]); img.px(x, top - 3, IR[3]);
  P.lights.push({ x, y: top - 3 });
  lm.disc(x + 0.5, top + 6, [[22, 2], [44, 1]], 1); lm.disc(x + 0.5, y0 + 2, [[30, 1]], 0.25);
}
function barrel(img, x, y0, o = {}) { const w = o.w ?? 14, h = o.h ?? 18; for (let j = 0; j < h; j++) { const bulge = Math.round(Math.sin((j / (h - 1)) * Math.PI) * 1.5); for (let k = -bulge; k < w + bulge; k++) { const u = (k + bulge) / (w + 2 * bulge); img.px(x + k, y0 - h + j, j === 2 || j === h - 3 ? IR[u > 0.6 ? 3 : 1] : W[u < 0.2 ? 1 : u > 0.65 ? 4 : (k & 3) === 3 ? 2 : 3]); } } rect(img, x, y0 - h, w, 1, W[5]); }
function crate(img, x, y0, s = 16, seed = 0) { planks(img, x, y0 - s, s, s, W, 3, 5, false, seed); rect(img, x, y0 - s, s, 1, W[5]); rect(img, x, y0 - 1, s, 1, W[1]); rect(img, x, y0 - s, 2, s, W[2]); rect(img, x + s - 2, y0 - s, 2, s, W[2]); line(img, x + 2, y0 - 2, x + s - 3, y0 - s + 1, W[2], 1); }
function sack(img, x, y0, R = F.cream) { for (let j = 0; j < 12; j++) { const hw = j < 3 ? 2 + j : j < 10 ? 6 : 7 - (j - 9); for (let k = -hw; k <= hw; k++) img.px(x + k, y0 - 12 + j, R[k < -hw + 2 ? 1 : k > 1 && j < 8 ? 3 : 2]); } rect(img, x - 1, y0 - 13, 3, 2, R[1]); }
function cart(img, x, y0, o = {}) {   // a hand cart; its bed is a platform at o.bed (px)
  const bed = o.bed ?? y0 - 32, w = o.w ?? 48;
  planks(img, x, bed, w, 8, W, 3, 6, true, x); rect(img, x, bed, w, 1, W[5]); rect(img, x, bed + 7, w, 1, W[1]);
  for (const wx of [x + 10]) { const cy = y0 - 11, r = 11; img.ellipse(wx, cy, r, r, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.8 ? W[u + v < 0 ? 3 : 1] : (Math.abs(u) < 0.12 || Math.abs(v) < 0.12 || Math.abs(u - v) < 0.12 || Math.abs(u + v) < 0.12) ? W[2] : 0; }); rect(img, wx - 1, cy - 1, 3, 3, IR[3]); }
  line(img, x + w, bed + 4, x + w + 22, y0 - 4, W[2], 2); rect(img, x + w + 18, y0 - 6, 3, 6, W[1]);
  if (o.load) for (let i = 0; i < 4; i++) sack(img, x + 8 + i * 10, bed, i & 1 ? F.cream : F.ochre);
}
function well(P, x) {   // a round stone well under a little shingled roof, its bucket on the rim
  const { back: img, FLY: y0 } = P;
  for (let j = 0; j < 26; j++) for (let k = 0; k < 44; k++) { const c = Math.floor((k + ((j >> 3) & 1) * 6) / 11), edge = (k + ((j >> 3) & 1) * 6) % 11 === 10 || j % 8 === 7; img.px(x + k, y0 - 26 + j, edge ? S[1] : S[k < 6 ? 2 : k > 36 ? 4 : 3 + (h2(c, j >> 3, 5) > 0.7 ? 1 : 0)]); }
  block(img, x - 2, y0 - 29, 48, 4, S, 5);
  for (const px of [x + 2, x + 38]) { rect(img, px, y0 - 74, 4, 46, W[1]); rect(img, px + 3, y0 - 74, 1, 46, W[3]); }
  for (let j = 0; j < 16; j++) { const hw = 6 + Math.round(j * 1.9); for (let k = -hw; k <= hw; k++) img.px(x + 22 + k, y0 - 90 + j, (j % 4 === 3) ? W[1] : W[k < 0 ? 2 : 3] + 0); }
  rect(img, x + 6, y0 - 60, 34, 2, W[2]); line(img, x + 22, y0 - 58, x + 22, y0 - 44, F.cream[1]); barrel(img, x + 17, y0 - 30, { w: 10, h: 10 });
}
function tree(P, x, o = {}) {   // a lime in a stone ring: a trunk, three tiers of leaf masses lit on their upper fronts
  const { back: img, FLY: y0 } = P, h = o.h ?? 120, Bk = E.bark;
  block(img, x - 14, y0 - 8, 28, 8, S, 3);
  for (let j = 0; j < h - 30; j++) { const w = 7 - Math.floor(j / 30); for (let k = 0; k < w; k++) img.px(x - (w >> 1) + k, y0 - 8 - j, Bk[k === 0 ? 1 : k === w - 1 ? 3 : 2]); }
  line(img, x, y0 - h + 50, x - 16, y0 - h + 30, Bk[1], 2); line(img, x + 1, y0 - h + 46, x + 18, y0 - h + 28, Bk[2], 2);
  const blobs = [[0, -h + 18, 26, 18], [-20, -h + 34, 20, 15], [20, -h + 36, 22, 15], [-4, -h + 42, 24, 14], [10, -h + 8, 16, 12], [-14, -h + 14, 14, 11]];
  for (const [bx, by, rx, ry] of blobs) img.ellipse(x + bx, y0 + by, rx, ry, (xx, yy, u, v) => { const l = -u * 0.2 - v * 0.8, lump = h2(xx >> 2, yy >> 2, 9); if (u * u + v * v > 0.86 && lump > 0.55) return 0; return LF[l > 0.45 ? 3 : l > -0.1 ? 2 : l > -0.6 ? 1 : 0]; });
}
function bench(img, x, y0) { planks(img, x, y0 - 12, 34, 3, W, 3, 34, true, x); rect(img, x, y0 - 12, 34, 1, W[5]); for (const px of [x + 3, x + 28]) rect(img, px, y0 - 9, 3, 9, W[1]); }
function hangSign(P, x, y, kind) {   // a sign on an iron bracket, high over the street (well above a head)
  const img = P.back; rect(img, x, y, 30, 2, IR[2]); line(img, x + 2, y + 2, x + 12, y - 8, IR[1]); img.px(x + 29, y + 2, IR[3]);
  for (const cx of [x + 8, x + 24]) rect(img, cx, y + 2, 1, 4, IR[3]);
  planks(img, x + 4, y + 6, 24, 18, W, 2, 24, true, x); rect(img, x + 4, y + 6, 24, 1, W[4]); rect(img, x + 4, y + 23, 24, 1, W[0]);
  const ic = ICON[kind]; if (ic) img.blit(grid(ic.rows, ic.pal), x + 16 - (ic.rows[0].length >> 1), y + 9);
}
const ICON = {
  bell: { rows: ['...gg...', '..gGGg..', '.gGGGGg.', '.gGGGGg.', 'gGGGGGGg', 'gggggggg', '...gg...'], pal: { g: E.gold[2], G: E.gold[4] } },
  sword: { rows: ['......s.', '.....sS.', '....sS..', '.g.sS...', '..gS....', '.gWg....', 'W..g....'], pal: { s: A.silver[2], S: A.silver[4], g: E.gold[3], W: W[4] } },
  shield: { rows: ['bbbbbbb', 'bBBgBBb', 'bBgggBb', 'bBBgBBb', '.bBBBb.', '..bBb..', '...b...'], pal: { b: E.gold[3], B: F.indigo[3], g: E.gold[5] } },
  potion: { rows: ['..ww..', '..cc..', '.gggg.', 'gGGggg', 'gGgggg', '.gggg.'], pal: { w: W[4], c: E.glass[4], g: A.jade[2], G: A.jade[4] } },
  gem: { rows: ['.cCc.', 'cCCCc', '.ccc.', '..c..'], pal: { c: E.glass[3], C: E.glass[5] } },
  star: { rows: ['...v...', '..vVv..', 'vvVVVvv', '..vVv..', '...v...'], pal: { v: A.plum[3], V: E.glassV[5] } },
  ring: { rows: ['.ggg.', 'g...g', 'g...g', '.ggg.'], pal: { g: E.gold[4] } },
  dice: { rows: ['wwwww', 'wkwww', 'wwkww', 'wwwkw', 'wwwww'], pal: { w: A.linen[4], k: F.black[1] } },
  anvil: { rows: ['kkkkkkkk.', '.kKKKKkkk', '..kkkk...', '..kkkk...', '.kkkkkk..'], pal: { k: IR[2], K: IR[4] } },
};
function washing(P, x0, x1, y) {   // a line strung high between two houses, with the week's washing pegged on it
  const img = P.back, f = sag(x0, y, x1, y, 6); for (let x = x0; x <= x1; x++) img.px(x, f(x), F.cream[1]);
  const cloth = [[A.linen, 12, 16], [A.crimson, 10, 12], [F.indigo, 14, 10], [A.linen, 8, 18], [F.olive, 12, 12]];
  let x = x0 + 10; cloth.forEach(([R, w, h], i) => { if (x + w > x1 - 6) return; const yy = f(x + (w >> 1)); for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, yy + j, R[j === 0 ? 3 : (k + (j >> 2)) % 5 === 0 ? 1 : k < 2 ? 1 : 2]); x += w + 6 + (i & 1) * 4; });
}
function cat(img, x, y0, kind) { const g = ['..k...k', '..kk.kk', '..kkkkk', '..kokok', 'k.kkkkk', 'k.kkkk.', '.kkkkk.', 'kkkkkkk']; img.blit(grid(g, { k: kind === 2 ? F.ochre[2] : F.black[2], o: E.gold[5] }), x, y0 - g.length); }
function notice(img, x, y0) { for (const px of [x + 2, x + 28]) rect(img, px, y0 - 52, 3, 52, W[1]); planks(img, x, y0 - 50, 33, 24, W, 2, 33, true, x); rect(img, x - 2, y0 - 52, 37, 3, W[3]); for (const [px, py, w, h, c] of [[4, 4, 9, 12, F.cream[3]], [16, 3, 12, 8, F.cream[2]], [15, 13, 8, 9, F.cream[3]], [25, 14, 6, 7, A.linen[3]]]) { rect(img, x + px, y0 - 50 + py, w, h, c); img.px(x + px + (w >> 1), y0 - 50 + py, A.crimson[3]); } }
function woodpile(img, x, y0, w = 40, rows = 3) { for (let r = 0; r < rows; r++) for (let i = 0; i < Math.floor(w / 7) - r; i++) { const cx = x + 3 + r * 3 + i * 7, cy = y0 - 4 - r * 7; img.ellipse(cx, cy, 3.4, 3.4, (xx, yy, u, v) => (u * u + v * v > 0.55 ? E.bark[1] : (Math.round(Math.hypot(u, v) * 3) & 1 ? W[4] : W[3]))); } }
function pump(img, x, y0) { rect(img, x, y0 - 44, 8, 44, W[2]); rect(img, x + 6, y0 - 44, 2, 44, W[4]); rect(img, x - 1, y0 - 46, 10, 3, W[3]); line(img, x + 4, y0 - 40, x - 12, y0 - 48, IR[2], 2); rect(img, x + 8, y0 - 30, 7, 2, IR[2]); rect(img, x + 13, y0 - 30, 2, 4, IR[3]); planks(img, x + 8, y0 - 10, 24, 10, W, 2, 6, true, x); rect(img, x + 10, y0 - 9, 20, 2, E.water[2]); }
function hay(img, x, y0) { for (let j = 0; j < 22; j++) { const hw = Math.round(18 * Math.sqrt(1 - Math.pow((22 - j) / 22, 2)) + 4); for (let k = -hw; k <= hw; k++) img.px(x + k, y0 - j, (k + j * 2) % 7 === 0 ? F.ochre[2] : F.ochre[k < -hw / 2 ? 2 : j > 15 ? 4 : 3]); } }
function fence(img, x0, x1, y0) { for (let x = x0; x < x1; x += 12) { rect(img, x, y0 - 22, 4, 22, W[2]); rect(img, x + 3, y0 - 22, 1, 22, W[4]); rect(img, x, y0 - 23, 4, 1, W[4]); } for (const yy of [y0 - 17, y0 - 8]) { rect(img, x0, yy, x1 - x0, 3, W[2]); rect(img, x0, yy, x1 - x0, 1, W[4]); } }
function milestone(img, x, y0) { for (let j = 0; j < 30; j++) { const hw = j < 6 ? Math.round(Math.sqrt(36 - (6 - j) * (6 - j))) : 6; for (let k = -hw; k < hw; k++) img.px(x + k, y0 - 30 + j, S[k < -hw + 2 ? 2 : j < 3 ? 5 : 4]); } for (const [k, j] of [[-2, 10], [-1, 10], [0, 10], [1, 10], [-2, 14], [-1, 14], [1, 14], [0, 18]]) img.px(x + k, y0 - 30 + j, S[1]); }
function produce(img, x, y, n, R) { for (let i = 0; i < n; i++) { const cx = x + 3 + i * 5 + ((i & 1) ? 0 : 0), cy = y - 3 - ((i % 3) === 1 ? 2 : 0); img.ellipse(cx, cy, 2.6, 2.6, (xx, yy, u, v) => (u + v < -0.6 ? R[4] : u + v > 0.5 ? R[1] : R[2])); } }

// a market stall: two posts, a counter with a cloth, an awning striped in two dyes, the trader's goods, a sign on top
function stall(P, x, o) {
  const { back: img, FLY: y0 } = P, w = o.w ?? 64, A1 = o.a, A2 = o.b;
  for (const px of [x, x + w - 4]) { rect(img, px, y0 - 76, 4, 76, W[1]); rect(img, px + 3, y0 - 76, 1, 76, W[3]); }
  planks(img, x - 2, y0 - 30, w + 4, 30, W, 2, 8, true, x); rect(img, x - 4, y0 - 32, w + 8, 3, W[4]); rect(img, x - 4, y0 - 29, w + 8, 1, W[1]);
  for (let j = 0; j < 12; j++) for (let k = 0; k < w + 4; k++) img.px(x - 2 + k, y0 - 29 + j, j === 11 && k % 6 > 2 ? 0 : (Math.floor((k + 2) / 8) & 1 ? A2[2] : A1[j < 2 ? 3 : 2]));   // the cloth over the counter
  for (let j = 0; j < 18; j++) { const sl = Math.round(j * 0.5); for (let k = -6 + sl; k < w + 6 + 1 - sl * 0; k++) { const st = Math.floor((k + 6) / 8) & 1, lit = j < 6; img.px(x + k, y0 - 94 + j, j === 17 ? (k % 8 < 4 ? (st ? A2[1] : A1[1]) : 0) : (st ? A2[lit ? 3 : 2] : A1[lit ? 4 : 3])); } }
  rect(img, x - 6, y0 - 95, w + 12, 2, W[3]);
  if (o.goods) o.goods(img, x, y0 - 32, w);
  if (o.icon) { planks(img, x + w / 2 - 12, y0 - 112, 24, 16, W, 2, 24, true, x); rect(img, x + w / 2 - 12, y0 - 112, 24, 1, W[4]); const ic = ICON[o.icon]; img.blit(grid(ic.rows, ic.pal), Math.round(x + w / 2 - (ic.rows[0].length >> 1)), y0 - 108); }
}
const GOODS = {
  blades(img, x, y, w) { for (let i = 0; i < 5; i++) { const px = x + 8 + i * 11; line(img, px, y - 2, px + 2, y - 24, A.silver[3]); img.px(px + 1, y - 24, A.silver[4]); rect(img, px - 2, y - 6, 6, 1, E.gold[3]); } rect(img, x + 4, y - 26, w - 8, 2, W[2]); },
  armour(img, x, y, w) { for (let i = 0; i < 3; i++) { const cx = x + 12 + i * 20; img.ellipse(cx, y - 7, 6, 6, (xx, yy, u, v) => (v > 0.3 ? 0 : u + v < -0.4 ? A.silver[4] : A.silver[2])); rect(img, cx - 6, y - 7, 12, 1, A.silver[1]); } rect(img, x + w - 14, y - 20, 10, 18, A.silver[2]); for (let j = 0; j < 18; j += 2) rect(img, x + w - 14 + (j & 2 ? 1 : 0), y - 20 + j, 9, 1, A.silver[3]); },
  crystals(img, x, y, w) { for (let i = 0; i < 6; i++) { const cx = x + 8 + i * 9, h = 5 + (i * 3) % 7; for (let j = 0; j < h; j++) { const hw = j < 2 ? j : 2; for (let k = -hw; k <= hw; k++) img.px(cx + k, y - h + j, k > 0 ? E.glassV[4] : E.glassV[2]); } } },
  potions(img, x, y, w) { const R = [A.crimson, E.glass, A.plum, F.ochre, A.jade]; for (let i = 0; i < 7; i++) { const cx = x + 6 + i * 8, Rr = R[i % 5]; img.ellipse(cx, y - 4, 3, 3, (xx, yy, u, v) => (u + v < -0.5 ? Rr[4] : Rr[2])); rect(img, cx - 1, y - 10, 2, 4, E.glass[3]); img.px(cx - 1, y - 11, W[4]); } },
  gems(img, x, y, w) { rect(img, x + 6, y - 5, w - 12, 5, F.indigo[1]); const R = [E.glass, A.crimson, A.jade, E.glassV, F.ochre]; for (let i = 0; i < 10; i++) { const R2 = R[i % 5]; img.px(x + 9 + i * 5, y - 3, R2[4]); img.px(x + 10 + i * 5, y - 3, R2[2]); img.px(x + 9 + i * 5, y - 2, R2[2]); } },
  curios(img, x, y, w) { rect(img, x + 6, y - 14, 12, 14, W[1]); rect(img, x + 7, y - 13, 10, 12, E.glass[1]); img.px(x + 12, y - 7, E.gold[5]); for (let i = 0; i < 4; i++) { const cx = x + 26 + i * 8; img.ellipse(cx, y - 3, 2.5, 2.5, (xx, yy, u, v) => (u * u + v * v > 0.4 ? E.gold[3] : 0)); } rect(img, x + w - 12, y - 10, 2, 10, E.gold[3]); img.ellipse(x + w - 11, y - 12, 3, 3, E.gold[4]); },
  cards(img, x, y, w) { for (let i = 0; i < 4; i++) { rect(img, x + 8 + i * 9, y - 9, 7, 9, A.linen[4]); rect(img, x + 9 + i * 9, y - 8, 5, 7, i & 1 ? A.crimson[3] : F.black[2]); } for (let i = 0; i < 3; i++) { rect(img, x + w - 20 + i * 5, y - 4 - i, 4, 4, E.gold[4]); } rect(img, x + w - 30, y - 6, 5, 5, A.linen[4]); img.px(x + w - 28, y - 4, F.black[1]); },
};

// ---------------------------------------------------------------- the rooms
function frame(room) {
  const W0 = room.w * TILE, H0 = room.h * TILE;
  return { room, W: W0, H: H0, FLY: (room.h - 2) * TILE, back: new Img(W0, H0), tiles: new Img(W0, H0), front: new Img(W0, H0), lm: new LightMap(W0, H0), lights: [], smoke: [] };
}
function street(P, x0 = 0, x1 = P.W) { cobbles(P.tiles, x0, x1, P.FLY, P.H); }
// a platform's boards (one-way), or a solid block of crates/barrels/coal on the tiles layer
function boards(P, tx0, tx1, ty, R = W) { const x = tx0 * TILE, w = (tx1 - tx0 + 1) * TILE, y = ty * TILE; planks(P.tiles, x, y, w, 5, R, 3, 9, true, tx0); rect(P.tiles, x, y, w, 1, R[5]); rect(P.tiles, x, y + 5, w, 1, R[1]); for (let k = x + 6; k < x + w; k += 24) rect(P.tiles, k, y + 6, 3, 4, R[1]); }
function finish(P, o = {}) {
  const sh = SH; P.lm.apply(P.back, sh); P.lm.apply(P.tiles, sh); P.lm.apply(P.front, sh);
  return { back: P.back, tiles: P.tiles, front: P.front, lights: P.lights, smoke: P.smoke, pools: o.pools || [] };
}

function paintMarket(room) {
  const P = frame(room), y0 = P.FLY;
  // the street's houses, west to east, some gable-on, some eaves-on; a gap for the guildhall with its gallery
  const fronts = [[24, 120, { floors: 2, roof: 'eave', chimney: 30, door: 70, lit: [1, 1, 0, 1, 0], cat: 1 }], [160, 96, { floors: 2, roof: 'gable', door: 14, chimney: 62, attic: 1, hue: F.cream }],
    [270, 130, { floors: 2, roof: 'eave', lit: [0, 1, 1, 0, 1], chimney: 96, door: 92 }], [418, 100, { floors: 3, roof: 'gable', door: 40, chimney: 10, hue: F.cream, cat: 2 }],
    [536, 116, { floors: 2, roof: 'eave', lit: [1, 0, 1, 1, 0], chimney: 20, door: 12 }], [676, 140, { floors: 3, roof: 'eave', door: 60, chimney: 110, lit: [1, 1, 1, 0, 1] }],
    [834, 106, { floors: 2, roof: 'gable', chimney: 80, door: 70, attic: 1 }], [956, 124, { floors: 2, roof: 'eave', lit: [0, 1, 0, 1, 1], chimney: 40, door: 20, hue: F.cream }],
    [1100, 112, { floors: 3, roof: 'gable', door: 46, chimney: 90, cat: 1 }], [1232, 130, { floors: 2, roof: 'eave', chimney: 60, door: 96, lit: [1, 0, 1, 1, 1] }],
    [1380, 106, { floors: 2, roof: 'gable', chimney: 12, door: 60, hue: F.cream, attic: 1 }], [1502, 120, { floors: 2, roof: 'eave', chimney: 80, door: 30, lit: [1, 1, 0, 1, 0] }],
    [1640, 140, { floors: 3, roof: 'gable', door: 70, chimney: 24 }], [1800, 110, { floors: 2, roof: 'eave', chimney: 50, door: 16, cat: 2 }]];
  for (const [x, w, o] of fronts) house(P, x, w, o);
  washing(P, 136, 168, y0 - 150); washing(P, 646, 686, y0 - 160); washing(P, 1340, 1384, y0 - 152);
  // the stalls, each with its trader in front (src/town.js): weapons, armour, crystals, potions, gems, curios, games of chance
  const ST = [[13, A.crimson, F.cream, 'blades', 'sword'], [29, F.indigo, E.gold, 'armour', 'shield'], [46, A.plum, E.gold, 'crystals', 'star'], [62, A.jade, ER, 'potions', 'potion'], [81, F.teal, F.ochre, 'gems', 'gem'], [97, H.leather, E.gold, 'curios', 'ring'], [111, A.crimson, F.black, 'cards', 'dice']];
  for (const [tx, a, b, g, ic] of ST) stall(P, tx * TILE - 24, { a, b, goods: GOODS[g], icon: ic });
  for (const x of [5 * TILE, 21 * TILE, 38 * TILE + 8, 55 * TILE, 72 * TILE, 89 * TILE, 105 * TILE, 117 * TILE]) lamp(P, x);
  // the props between the stalls
  barrel(P.back, 8 * TILE, y0); barrel(P.back, 8 * TILE + 15, y0); crate(P.back, 9 * TILE + 14, y0, 14, 2);
  bench(P.back, 23 * TILE, y0); sack(P.back, 26 * TILE, y0); sack(P.back, 26 * TILE + 10, y0, F.ochre);
  notice(P.back, 41 * TILE, y0);
  tree(P, 52 * TILE + 8); bench(P.back, 50 * TILE, y0);
  well(P, 66 * TILE);
  produce(P.back, 75 * TILE, y0, 5, A.crimson); crate(P.back, 75 * TILE - 2, y0, 14, 5);
  tree(P, 87 * TILE, { h: 110 }); hay(P.back, 92 * TILE, y0);
  barrel(P.back, 103 * TILE, y0); sack(P.back, 106 * TILE, y0);
  pump(P.back, 115 * TILE + 4, y0);
  hangSign(P, 5 * TILE + 20, y0 - 128, 'bell');
  // the guildhall's gallery (a platform) and the crates and cart under the cloth merchant's balcony (src/town.js)
  boards(P, 33, 38, 16); for (const tx of [33, 38]) { rect(P.back, tx * TILE + 6, 16 * TILE + 6, 4, y0 - 16 * TILE - 6, W[1]); rect(P.back, tx * TILE + 9, 16 * TILE + 6, 1, y0 - 16 * TILE - 6, W[3]); }
  for (let ty = 21; ty <= 22; ty++) for (let tx = 35; tx <= 37; tx++) crate(P.tiles, tx * TILE, (ty + 1) * TILE, 16, tx * 3 + ty);
  cart(P.tiles, 38 * TILE, y0, { bed: 21 * TILE, w: 48, load: true });
  for (let tx = 70; tx <= 71; tx++) { barrel(P.tiles, tx * TILE + 1, y0, { w: 14, h: 16 }); barrel(P.tiles, tx * TILE + 1, y0 - 16, { w: 14, h: 16 }); }
  boards(P, 66, 75, 15); for (const tx of [66, 75]) { rect(P.back, tx * TILE + 6, 15 * TILE + 6, 4, y0 - 15 * TILE - 6, W[1]); }
  street(P);
  return finish(P);
}

function paintSmithy(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, X = (v) => v;
  // his house behind the yard, a lean-to over the woodpile, the yard fence
  house(P, 40, 260, { floors: 1, roof: 'eave', chimney: 40, door: 120, lit: [1, 1, 0, 1, 1], storey: 54, ground: 60 });
  fence(b, 560, 900, y0); hangSign(P, 300, y0 - 118, 'anvil');
  // the forge: a brick hearth waist high, the hood over it and its chimney; the coals glow in the game
  const fx0 = SMITHY.forge - 64, fy = y0 - 26;
  coursed(b, fx0, fy, 56, 26, A.crimson, { bh: 5, bw: 10, base: 1, seed: 11, gy: 0 });
  block(b, fx0 - 2, fy - 3, 60, 3, S, 4); rect(b, fx0 + 26, fy - 2, 22, 2, F.black[1]);
  for (let j = 0; j < 30; j++) { const hw = 14 + Math.round(j * 0.7); for (let k = -hw; k < hw; k++) b.px(fx0 + 38 + k, fy - 60 + j, j === 29 ? IR[1] : IR[k < -hw + 2 ? 1 : (k + j) % 9 === 0 ? 1 : 2]); }
  const ct = y0 - 190; coursed(b, fx0 + 28, ct, 20, fy - 60 - ct, A.crimson, { bh: 5, bw: 10, base: 1, seed: 13 }); block(b, fx0 + 25, ct - 4, 26, 4, S, 4); P.smoke.push([fx0 + 38, ct - 6]);
  P.lm.disc(SMITHY.coals[0], y0 + SMITHY.coals[1], [[18, 2], [40, 1]], 0.9);
  // the bellows' post and the lever's bearing (the lever and bellows themselves move: the game draws them)
  rect(b, SMITHY.lever[0] - 2, y0 + SMITHY.lever[1], 4, -SMITHY.lever[1], W[1]); rect(b, SMITHY.lever[0] + 1, y0 + SMITHY.lever[1], 1, -SMITHY.lever[1], W[3]);
  for (const lx of [SMITHY.bellows[0] - 22, SMITHY.bellows[0] - 6]) { rect(b, lx, y0 + SMITHY.bellows[1] + 6, 3, -SMITHY.bellows[1] - 6, W[1]); } rect(b, SMITHY.bellows[0] - 24, y0 + SMITHY.bellows[1] + 6, 24, 2, W[3]);   // the bellows' trestle
  // the anvil ("Patience") on its stump
  const ax = SMITHY.anvil + 18; planks(b, ax - 9, y0 - 14, 18, 14, E.bark, 2, 4, true, 3); rect(b, ax - 10, y0 - 14, 20, 2, W[4]);
  for (const [dx, w, dy, h] of [[-8, 16, -18, 4], [-12, 26, -22, 4], [-14, 8, -24, 2]]) block(b, ax + dx, y0 + dy, w, h, IR, 2);
  rect(b, ax - 14, y0 - 24, 30, 2, IR[4]); line(b, ax + 15, y0 - 23, ax + 22, y0 - 21, IR[3], 2);
  // the quench trough: oak staves bound in iron, dark water
  const tx = SMITHY.water[0] - 16; planks(b, tx, y0 - 14, 34, 14, W, 2, 5, true, 7); rect(b, tx, y0 - 14, 34, 1, W[4]); rect(b, tx + 2, y0 - 13, 30, 3, E.water[1]); rect(b, tx + 2, y0 - 13, 30, 1, E.water[3]); for (const k of [3, 30]) rect(b, tx + k, y0 - 14, 1, 14, IR[2]);
  // the rack: a frame of oak with hooks, blades already hanging
  const rx = SMITHY.hooks[0] - 10; for (const px of [rx, rx + 22]) { rect(b, px, y0 - 50, 3, 50, W[1]); rect(b, px + 2, y0 - 50, 1, 50, W[3]); } rect(b, rx - 2, y0 - 42, 27, 3, W[3]); for (let k = 2; k < 24; k += 5) rect(b, rx + k, y0 - 40, 1, 2, IR[3]);
  // the yard's things: a grindstone, the coal heap (solid), the woodpile under the lean-to roof (a platform)
  const gx = 620; b.ellipse(gx, y0 - 20, 11, 11, (xx, yy, u, v) => (u * u + v * v > 0.7 ? S[2] : u + v < -0.3 ? S[5] : S[4])); rect(b, gx - 13, y0 - 10, 26, 10, W[2]); rect(b, gx - 1, y0 - 21, 3, 3, IR[3]);
  barrel(b, 690, y0); crate(b, 708, y0, 14, 3); woodpile(b, 62 * TILE, y0, 56, 3);
  for (let ty = 21; ty <= 22; ty++) for (let tx2 = 64 * TILE; tx2 < 67 * TILE; tx2++) for (let k = 0; k < TILE; k++) { const yy = ty * TILE + k, s = h2(tx2 >> 2, yy >> 2, 4); P.tiles.px(tx2, yy, k === 0 && ty === 21 ? F.black[4] : F.black[s > 0.7 ? 3 : s > 0.3 ? 2 : 1]); }
  boards(P, 62, 63, 21); boards(P, 60, 70, 15, CL); for (const tx2 of [60, 70]) rect(b, tx2 * TILE + 6, 15 * TILE + 6, 4, y0 - 15 * TILE - 6, W[1]);
  lamp(P, 10 * TILE); lamp(P, 50 * TILE); lamp(P, 76 * TILE);
  tree(P, 74 * TILE - 30, { h: 130 });
  street(P);
  return finish(P);
}

function paintCathedral(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, cx = 20 * TILE;
  // the west front: dressed stone, a great pointed portal (its doors shut: no service has been held in forty years),
  // a rose window, buttresses, and the tower climbing into the night with the belfry and the bell
  const fw = 360, fx = cx - fw / 2, top = y0 - 360;
  dressed(b, fx, top, fw, y0 - top, S, { seed: 21, base: 2 });
  for (const bx of [fx - 14, fx + 70, fx + fw - 84, fx + fw - 2]) { coursed(b, bx, top + 60, 16, y0 - top - 60, S, { bh: 8, bw: 16, base: 3, seed: bx }); for (let j = 0; j < 12; j++) rect(b, bx + j * 0.6, top + 48 + j, 16 - j * 1.2, 1, S[4]); }
  // the portal: steps up to it, the doors in a deep moulded arch
  const pw = 72, py = y0 - 8; for (let i = 0; i < 3; i++) block(b, cx - pw / 2 - 18 + i * 6, y0 - 3 - i * 3, pw + 36 - i * 12, 3, S, 4);
  b.fill(cx - pw / 2 - 12, py - 130, cx + pw / 2 + 12, py, (x, y) => { const d = archD(x, y, cx, py, pw + 24, 130, 0.9); return d <= 0 ? (d > -4 ? S[5] : d > -8 ? S[3] : d > -12 ? S[1] : 0) : 0; });
  b.fill(cx - pw / 2, py - 110, cx + pw / 2, py, (x, y) => archD(x, y, cx, py, pw, 110, 0.9) <= 0 ? ((x - cx + 64) % 12 === 0 || x === cx ? W[0] : W[(x - cx + 64) % 12 < 2 ? 2 : 1]) : 0);
  for (const yy of [py - 70, py - 30]) rect(b, cx - pw / 2 + 4, yy, pw - 8, 2, IR[1]);
  // the rose window, dark (nobody lights the nave), its tracery catching the moon
  const ry = top + 118; b.ellipse(cx, ry, 40, 40, (x, y, u, v) => { const d = Math.hypot(u, v), a = Math.atan2(v, u); if (d > 0.9) return S[5]; if (d > 0.82) return S[2]; const spoke = Math.abs(((a / Math.PI) * 8 + 16) % 2 - 1) < 0.16; if (spoke || Math.abs(d - 0.42) < 0.05 || d < 0.12) return S[3]; return (a > -2 && a < -0.6) ? E.glassV[2] : d > 0.6 ? E.glass[1] : A.crimson[1]; });
  // the tower: up out of the front into the upper cell, the belfry open, the bell hung in it
  const tw = 150, tx = cx - tw / 2, tt = 60; dressed(b, tx, tt, tw, top - tt + 2, S, { seed: 23, base: 2 });
  for (let j = 0; j < 28; j++) { const hw = Math.round(tw / 2 + 6 - j * 2.8); if (hw <= 0) break; for (let k = -hw; k < hw; k++) b.px(cx + k, tt - j, SL[k < 0 ? 2 : 3]); }
  const bw = 96, byb = 14 * TILE; b.fill(cx - bw / 2, byb - 120, cx + bw / 2, byb, (x, y) => archD(x, y, cx, byb, bw, 120, 0.9) <= 0 ? E.sky[1] : 0);
  for (const yy of [byb + 1]) block(b, cx - bw / 2 - 8, yy, bw + 16, 6, S, 4);
  rect(b, cx - 34, byb - 96, 68, 5, W[1]); rect(b, cx - 34, byb - 96, 68, 1, W[3]);
  // the bell: a great bronze, lit on its shoulder by the moon
  b.fill(cx - 30, byb - 92, cx + 30, byb - 34, (x, y) => { const t = (y - (byb - 92)) / 58, hw = 10 + 18 * Math.pow(t, 1.6) + (t > 0.9 ? 4 : 0); const k = x + 0.5 - cx; if (Math.abs(k) > hw) return 0; const u = k / hw; return t > 0.92 ? E.bronze[2] : u > 0.35 && t < 0.7 ? E.bronze[5] : u > -0.2 ? E.bronze[4] : u > -0.7 ? E.bronze[3] : E.bronze[1]; });
  // the scaffold: boards on poles up the tower's front (src/town.js lists them)
  const plats = [[4, 9, 45], [11, 15, 42], [5, 10, 39], [12, 17, 36], [20, 25, 36], [27, 32, 33], [21, 26, 30], [14, 19, 27], [8, 12, 24], [14, 18, 21], [20, 25, 18], [13, 27, 14]];
  for (const [a, c, ty] of plats) { boards(P, a, c, ty); for (const t2 of [a, c]) { const px = t2 * TILE + 6; rect(b, px, ty * TILE + 6, 3, y0 - ty * TILE - 6, W[1]); rect(b, px + 2, ty * TILE + 6, 1, y0 - ty * TILE - 6, W[3]); } }
  for (const [a, c, ty] of plats) line(b, a * TILE + 8, ty * TILE + 8, c * TILE + 8, ty * TILE + 30, W[1], 1);   // braces
  // the churchyard's edge: a lamp at each end, a gravestone or two, the sexton's barrow
  lamp(P, 2 * TILE + 8); lamp(P, 37 * TILE + 8);
  for (const [gx, h] of [[30 * TILE, 22], [34 * TILE, 18]]) { for (let j = 0; j < h; j++) { const hw = j < 5 ? Math.round(Math.sqrt(25 - (5 - j) ** 2)) + 1 : 6; for (let k = -hw; k < hw; k++) b.px(gx + k, y0 - h + j, S[k < -hw + 2 ? 2 : 4]); } }
  for (let i = 0; i < 3; i++) { const cx0 = 24 * TILE + i * 4, cy0 = y0 - 11 * (i + 1); for (let j = 0; j < 10; j++) { const hw = j < 4 ? 14 + j : 18 - (j - 4) * 0.6; for (let k = 0; k < hw * 2; k++) b.px(cx0 + 18 - hw + k, cy0 + j, j === 0 ? E.bark[3] : k < 2 ? E.bark[0] : E.bark[j < 3 ? 2 : 1]); } }   // Silas's coffins, stacked in the yard
  street(P);
  return finish(P);
}

function paintInn(room) {
  const P = frame(room), y0 = P.FLY, b = P.back;
  // the Tolling Bell: a long inn, three storeys, its sign a gilded bell on a high bracket
  house(P, 40, 230, { floors: 2, roof: 'eave', chimney: 60, door: 120, lit: [1, 1, 1, 1, 0], storey: 50, cat: 1 });
  hangSign(P, 18 * TILE + 4, 18 * TILE + 10, 'bell'); boards(P, 18, 22, 18);
  // the stable behind Malakor's covered cart
  planks(b, 330, y0 - 90, 120, 90, W, 1, 8, true, 33); rect(b, 324, y0 - 98, 132, 8, SL[2]); hay(b, 360, y0);
  { const x = 22 * TILE; cart(b, x, y0, { bed: y0 - 30, w: 64 }); for (let j = 0; j < 36; j++) { const hw = Math.round(34 * Math.sqrt(Math.max(0, 1 - Math.pow((36 - j) / 36, 2)))); for (let k = -hw; k < hw; k++) b.px(x + 32 + k, y0 - 30 - 36 + j, k % 12 === 0 ? A.plum[1] : A.plum[k < -hw / 2 ? 1 : j < 10 ? 3 : 2]); } }
  // a house between, then the town wall and the gatehouse: he walks through its passage (src/town.js)
  house(P, 560, 160, { floors: 2, roof: 'gable', chimney: 120, door: 40, hue: F.cream, attic: 1 });
  barrel(b, 36 * TILE, y0); barrel(b, 36 * TILE + 15, y0); bench(b, 8 * TILE - 10, y0);
  const gx = 66 * TILE, gt = 0;
  coursed(b, 730, y0 - 150, gx - 730, 150, S, { bh: 9, bw: 18, base: 2, seed: 31 });                  // the curtain wall
  for (let k = 730; k < gx; k += 16) block(b, k, y0 - 162, 10, 12, S, 4);
  coursed(P.tiles, gx, gt, 14 * TILE, 16 * TILE, S, { bh: 9, bw: 18, base: 3, seed: 32, gy: 0 });       // the gatehouse over the passage
  for (let k = gx - 8; k < P.W; k += 18) block(P.tiles, k, 0, 12, 10, S, 4);
  coursed(b, gx, 16 * TILE, 14 * TILE, y0 - 16 * TILE, S, { bh: 9, bw: 18, base: 1, seed: 33 });   // the passage's far wall, in shadow
  P.lm.region(gx, 16 * TILE, P.W - 1, y0 - 1, () => -1);
  // the raised portcullis in the head of the arch, the arch's face on the front layer (he passes under it)
  for (let k = gx + 6; k < gx + 46; k += 6) rect(P.front, k, 16 * TILE - 18, 2, 18, IR[2]); rect(P.front, gx + 4, 16 * TILE - 10, 44, 2, IR[1]);
  coursed(P.front, gx, 16 * TILE, 10, 7 * TILE, S, { bh: 9, bw: 10, base: 3, seed: 34 }); rect(P.front, gx + 9, 16 * TILE, 1, 7 * TILE, S[1]);
  for (const x of [4 * TILE, 30 * TILE, 46 * TILE, 62 * TILE]) lamp(P, x);
  P.lm.disc(41 * TILE + 8, y0 - 20, [[26, 1]], 0.6); P.lm.disc(51 * TILE + 8, y0 - 30, [[30, 1]], 0.8);   // the rest stone's and the warp stone's light
  notice(b, 56 * TILE, y0);
  street(P);
  return finish(P);
}

function paintGate(room) {
  const P = frame(room), y0 = P.FLY, b = P.back;
  // outside the walls: the gatehouse's outer face on the left, the road east between hedged fields towards the woods
  coursed(P.tiles, 0, 0, 6 * TILE, 16 * TILE, S, { bh: 9, bw: 18, base: 3, seed: 41, gy: 0 }); for (let k = 0; k < 6 * TILE; k += 18) block(P.tiles, k, 0, 12, 10, S, 4);
  coursed(P.front, 6 * TILE - 10, 16 * TILE, 10, 7 * TILE, S, { bh: 9, bw: 10, base: 3, seed: 42 }); rect(P.front, 6 * TILE - 10, 16 * TILE, 1, 7 * TILE, S[5]);
  coursed(b, 0, 16 * TILE, 6 * TILE, y0 - 16 * TILE, S, { bh: 9, bw: 18, base: 1, seed: 43 }); P.lm.region(0, 16 * TILE, 6 * TILE - 1, y0 - 1, () => -1);
  fence(b, 9 * TILE, 30 * TILE, y0 - 2); hay(b, 24 * TILE, y0 - 2); milestone(b, 16 * TILE + 8 + 18, y0);
  for (let x = 6 * TILE; x < P.W; x++) for (let y = y0 - 10; y < y0; y++) if (h2(x >> 1, y, 6) > 0.5 && (y - y0 + 10) > ((x * 7) % 5)) b.px(x, y, GR[(x >> 2) % 3 ? 2 : 1]);
  lamp(P, 8 * TILE);
  for (let x = 0; x < P.W; x++) for (let y = y0; y < P.H; y++) { const v = h2(x >> 2, y >> 1, 44); P.tiles.px(x, y, y === y0 ? ER[4] : ER[v > 0.75 ? 3 : v > 0.3 ? 2 : 1]); }
  for (let x = 0; x < P.W; x += 3) if (h2(x, 1, 45) > 0.55) { P.tiles.px(x, y0 - 1, GR[3]); P.tiles.px(x + 1, y0 - 2, GR[2]); }
  return finish(P);
}

function paintLodge(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, gy = 12 * TILE;
  // inside: plank walls, the roof's beams, the hearth on the stable floor, the gallery with his bed
  planks(b, 0, 0, P.W, P.H, W, 1, 12, true, 51);
  for (let x = 0; x < P.W; x += 96) { rect(b, x, 0, 8, P.H, W[0]); rect(b, x + 7, 0, 1, P.H, W[2]); }
  rect(t, 0, 0, P.W, 2 * TILE, W[0]); for (let x = 0; x < P.W; x += 40) { rect(t, x, 2 * TILE - 6, 30, 6, W[2]); rect(t, x, 2 * TILE - 6, 30, 1, W[4]); }
  rect(t, 0, 0, TILE, P.H, W[1]); rect(t, TILE - 1, 0, 1, P.H, W[3]); rect(t, 39 * TILE, 0, TILE, 18 * TILE, W[1]); rect(t, 39 * TILE, 0, 1, 18 * TILE, W[3]);
  // the window on the gallery: the moon outside
  windowAt(P, 9 * TILE, 5 * TILE, 18, 22, { lit: false, spill: false });
  // the gallery's boards and rail, the bed, a chest, a stool
  boards(P, 1, 16, 12); for (let x = TILE; x < 17 * TILE; x += 14) rect(b, x, gy + 6, 2, y0 - gy - 6, W[0]);
  { const bx = 4 * TILE; planks(b, bx, gy - 16, 48, 10, A.crimson, 2, 48, true, 2); rect(b, bx, gy - 18, 48, 3, A.linen[3]); rect(b, bx + 2, gy - 22, 12, 5, A.linen[4]); rect(b, bx - 3, gy - 30, 4, 30, W[2]); rect(b, bx - 3, gy - 30, 4, 1, W[4]); rect(b, bx + 48, gy - 18, 4, 18, W[2]); for (let k = 0; k < 40; k += 4) b.px(bx + 6 + k, gy - 13, A.crimson[3]); }
  rect(b, 1 * TILE + 6, gy - 70, 70, 3, W[3]); for (const [k, R] of [[4, A.jade], [12, A.crimson], [20, F.ochre]]) { rect(b, TILE + 6 + k, gy - 78, 5, 8, R[2]); rect(b, TILE + 7 + k, gy - 77, 2, 3, R[4]); } planks(b, TILE + 36, gy - 80, 10, 10, W, 3, 3, true, 9); rect(b, TILE + 54, gy - 76, 12, 6, F.cream[2]);
  rect(b, 14 * TILE, gy - 60, 3, 3, W[4]); for (let j = 0; j < 30; j++) rect(b, 14 * TILE - 4 + Math.round(j * 0.1), gy - 57 + j, 10 + Math.round(j * 0.2), 1, j % 7 === 6 ? H.leather[1] : H.leather[2]);   // a travelling cloak on its peg
  planks(b, 12 * TILE, gy - 14, 24, 14, W, 3, 6, false, 3); rect(b, 12 * TILE, gy - 14, 24, 1, W[5]); rect(b, 12 * TILE + 11, gy - 10, 3, 3, E.gold[4]);
  // the stair down: treads drawn along the slope, a rail
  for (let i = 0; i < 11; i++) { const x = (17 + i) * TILE, y = (12 + i) * TILE; for (let k = 0; k < TILE; k++) { rect(t, x + k, y + k, 1, 4, W[k < 2 ? 4 : 3]); rect(t, x + k, y + k + 4, 1, 2, W[1]); } }
  line(b, 17 * TILE, gy - 26, 28 * TILE, y0 - 26, W[3], 2); for (let i = 0; i < 11; i++) rect(b, (17 + i) * TILE + 6, (12 + i) * TILE - 24, 2, 24, W[2]);
  // the stable floor: the hearth, a table, a stool, a barrel, the saddle on its peg
  coursed(b, 2 * TILE, y0 - 70, 70, 70, S, { bh: 7, bw: 12, base: 2, seed: 52 }); rect(b, 2 * TILE + 14, y0 - 34, 42, 34, F.black[0]); rect(b, 2 * TILE + 20, y0 - 8, 30, 4, A.crimson[1]); P.lm.disc(2 * TILE + 35, y0 - 10, [[24, 2], [52, 1]], 0.8);
  planks(b, 30 * TILE, y0 - 22, 40, 4, W, 3, 40, true, 4); for (const px of [30 * TILE + 3, 30 * TILE + 34]) rect(b, px, y0 - 18, 3, 18, W[1]); rect(b, 33 * TILE + 4, y0 - 12, 14, 3, W[3]); rect(b, 33 * TILE + 6, y0 - 9, 2, 9, W[1]); rect(b, 33 * TILE + 14, y0 - 9, 2, 9, W[1]);
  barrel(b, 36 * TILE, y0); rect(b, 25 * TILE, y0 - 60, 4, 3, W[3]); b.ellipse(25 * TILE + 2, y0 - 50, 8, 6, (x, y, u, v) => (v < -0.2 ? H.leather[3] : H.leather[2]));
  // the floor: boards
  planks(t, 0, y0, P.W, 2 * TILE, W, 2, 20, false, 5); rect(t, 0, y0, P.W, 1, W[4]);
  // candles are the game's; their pools are patches
  const sh = SH, candles = room.ents.filter((e) => e.type === 'candle');
  const pools = candlePools({ back: b, tiles: t }, P.lm, candles, (L, e) => L.disc(e.x, e.y - 33, [[20, 2], [46, 1]], 0.9), sh, null);
  P.lm.apply(P.front, sh);
  return { back: b, tiles: t, front: P.front, lights: P.lights, smoke: P.smoke, pools };
}

// the town's far roofs for the sky behind the streets: gables and chimneys and the cathedral's spire, flat dark bands
export function farRoofs(w = 512, h = 110) {
  const img = new Img(w, h); let x = 0, i = 0;
  while (x < w) { const hw = 18 + Math.floor(h2(i, 0, 61) * 26), hh = 36 + Math.floor(h2(i, 1, 61) * 34), gable = h2(i, 2, 61) > 0.5;
    for (let k = 0; k < hw * 2 && x + k < w; k++) { const roof = gable ? h - hh - Math.round(hw - Math.abs(k - hw)) * 0.8 : h - hh - 8; for (let y = Math.max(0, Math.round(roof)); y < h; y++) img.px(x + k, y, E.sky[y < roof + 2 ? 2 : 1]); }
    if (h2(i, 3, 61) > 0.5) { const cx = x + 6 + Math.floor(h2(i, 4, 61) * 20); for (let y = h - hh - 26; y < h - hh; y++) for (let k = 0; k < 5; k++) img.px(cx + k, y, E.sky[1]); }
    if (h2(i, 5, 61) > 0.6) for (let y = h - hh + 10; y < h - hh + 14; y++) for (let k = 0; k < 3; k++) img.px(x + hw - 1 + k, y, GL[2]);   // a lit window far off
    x += hw * 2 - 2; i++; }
  for (let y = 4; y < h; y++) { const hw = y < 40 ? Math.round(y * 0.16) : 6; for (let k = -hw; k <= hw; k++) img.px(300 + k, y, E.sky[y < 6 ? 2 : 1]); }   // the spire
  return img;
}

export function paintTown(room) {
  return { bellmourn_lodge: paintLodge, bellmourn_market: paintMarket, bellmourn_smithy: paintSmithy, bellmourn_cathedral: paintCathedral, bellmourn_inn: paintInn, bellmourn_gate: paintGate }[room.id](room);
}
