// The Vesper Road, painted: forest track, graveyard, the broken bridge, the chapel terrace, drawbridge and gate.
import { Img, clamp, hash, vnoise, rng } from './px.mjs';
import { ENV as E } from './palette.mjs';
import { idx, coursed, dressed, rubble, stoneRect, heroStone, column, inArch, archD, archRing, archReveal, earth, rock, buried, tuft, steps, stepTop, deadTree, chain, banner, LightMap, shifter, damp, soot, candlePools } from './env.mjs';
import { T, TILE } from '../../src/rooms.js';

const S = E.stone, I = E.iron, G = E.gold, mod = (a, n) => ((a % n) + n) % n;

export const solidPx = (room, x, y) => { const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE), t = room.at(tx, ty), lx = x - tx * TILE, ly = y - ty * TILE; return t === T.SOLID || (t === T.UP && ly >= 15 - lx) || (t === T.DOWN && ly >= lx); };
export const topAt = (room, x) => { for (let y = 0; y < room.h * TILE; y++) if (solidPx(room, x, y)) return y; return room.h * TILE; };

// ---- props drawn into the back layer
function gravestone(img, x, yb, kind, seed) {
  const r = rng(seed), base = 3 + (r() > 0.6 ? 1 : 0), put = (xx, yy, t) => img.px(xx, yy, idx(S, t));
  if (kind === 0) { // rounded slab
    const w = 12, h = 18 + Math.floor(r() * 5); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const top = j < 5 && Math.hypot(i - w / 2 + 0.5, j - 5) > 6; if (top) continue; put(x + i, yb - h + j, base + (i >= w - 2 ? 1 : i < 2 ? -1 : 0) + (j < 2 ? 1 : 0) - (vnoise(i * 0.5, j * 0.5, seed) > 0.7 ? 1 : 0)); }
    for (let i = 3; i < w - 3; i++) { put(x + i, yb - h + 7, base - 2); if (i % 2) put(x + i, yb - h + 10, base - 2); } put(x + w / 2, yb - h + 4, base - 2); put(x + w / 2 - 1, yb - h + 5, base - 2); put(x + w / 2 + 1, yb - h + 5, base - 2);
  } else if (kind === 1) { // cross
    const h = 26 + Math.floor(r() * 6); for (let j = 0; j < h; j++) for (let i = 0; i < 4; i++) put(x + 5 + i, yb - h + j, base + (i === 3 ? 1 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0));
    for (let j = 0; j < 4; j++) for (let i = 0; i < 14; i++) put(x + i, yb - h + 6 + j, base + (j === 0 ? 1 : j === 3 ? -1 : 0) + (i > 11 ? 1 : 0));
    for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) put(x + 2 + i, yb - 3 + j, base - (j === 2 ? 1 : 0) + (j === 0 ? 1 : 0));
  } else if (kind === 2) { // obelisk
    const h = 34; for (let j = 0; j < h; j++) { const w = 4 + Math.floor((j / h) * 5); for (let i = 0; i < w; i++) put(x + 7 - (w >> 1) + i, yb - h + j, base + (i >= w - 2 ? 1 : i < 1 ? -1 : 0) - (j % 11 === 10 ? 2 : 0)); } for (let j = 0; j < 4; j++) { put(x + 7 - j, yb - h - 4 + j, base + 1); for (let i = -j + 1; i <= j; i++) put(x + 7 + i, yb - h - 4 + j, base + (i > 0 ? 1 : 0)); }
    for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) put(x + i, yb - 4 + j, base + (j === 0 ? 1 : -1));
  } else { // leaning broken slab
    const h = 13; for (let j = 0; j < h; j++) for (let i = 0; i < 11; i++) { const sx = x + i + Math.floor((h - j) * 0.3); if (j < 4 && i + j * 2 < 6) continue; put(sx, yb - h + j, base + (i > 8 ? 1 : i < 1 ? -1 : 0) - (vnoise(i * 0.6, j * 0.6, seed) > 0.66 ? 1 : 0)); }
  }
  // moss creeping up from the foot
  for (let i = -1; i < 14; i++) if (hash(i, seed) > 0.4) { const hh = 1 + Math.floor(hash(i, seed + 1) * 4); for (let j = 0; j < hh; j++) if (img.a(x + i, yb - 1 - j)) img.px(x + i, yb - 1 - j, idx(E.grass, 2 + (j === hh - 1 ? 1 : 0))); }
}
function fence(img, x0, x1, yb, h = 26) {
  for (let x = x0; x < x1; x++) { img.px(x, yb - h + 7, I[3]); img.px(x, yb - h + 8, I[1]); img.px(x, yb - 6, I[3]); img.px(x, yb - 5, I[1]); }
  for (let x = x0; x < x1; x += 6) { const lean = Math.round(Math.sin(x * 0.05) * 1.2), tall = (x - x0) % 48 === 0; for (let j = 0; j < h + (tall ? 5 : 0); j++) { const yy = yb - j; img.px(x + (j > h * 0.5 ? lean : 0), yy, I[2]); if (tall) img.px(x + 1, yy, I[4]); } const ty = yb - h - (tall ? 5 : 0), tx = x + lean; img.px(tx, ty, I[4]); img.px(tx, ty - 1, I[4]); img.px(tx, ty - 2, I[5]); img.px(tx - 1, ty, I[2]); img.px(tx + 1, ty, I[3]); if (tall) { img.px(tx + 1, ty - 1, I[4]); img.px(tx - 1, ty + 1, I[1]); img.px(tx + 2, ty + 1, I[3]); } }
}
function sarcophagus(img, x, yb) { // 32 wide, lid top = yb - 32
  for (let j = 0; j < 26; j++) for (let i = 2; i < 30; i++) { const p = i === 2 || i === 29 || j === 0, inner = i > 5 && i < 26 && j > 3 && j < 22; img.px(x + i, yb - 26 + j, idx(S, p ? 4 : inner ? (i === 6 || j === 4 ? 1 : i === 25 || j === 21 ? 4 : 2) : 3)); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 32; i++) img.px(x + i, yb - 32 + j, idx(S, j === 0 ? 6 : j === 1 ? 5 : j === 5 ? 2 : 4 + (i > 26 ? 1 : i < 3 ? -1 : 0)));
  for (let i = 11; i < 21; i++) { img.px(x + i, yb - 15, S[4]); img.px(x + i, yb - 14, S[1]); } for (let j = 0; j < 11; j++) { img.px(x + 15, yb - 20 + j, S[4]); img.px(x + 16, yb - 20 + j, S[1]); } // cross in relief
  for (let i = 0; i < 32; i++) { img.px(x + i, yb - 2, S[3]); img.px(x + i, yb - 1, S[2]); }
}
function mausoleum(img, x, yb) { // 112 wide; roof slab top = yb - 64
  const w = 112, top = yb - 64, cx = x + 56;
  coursed(img, x + 8, top + 8, w - 16, 56, S, { bh: 8, bw: 18, base: 3, seed: 5, gy: yb, arris: 1, shade: (xx, yy) => (yy < top + 16 ? -1 : 0) });
  archRing(img, cx, yb, 24, 40, 0.95, S, { t: 5, base: 4, len: 7, key: 3, quoin: 3, jh: 8 }); archReveal(img, cx, yb, 24, 40, 0.95, S, { ow: 2, orders: 2, base: 3 });
  for (let y = yb - 40; y < yb; y++) for (let xx = x + 44; xx < x + 68; xx++) { const d = -archD(xx, y, cx, yb, 24, 40, 0.95); if (d < 4) continue; const bar = (xx - x - 47) % 5; img.px(xx, y, bar === 0 ? I[2] : bar === 1 ? I[4] : y === yb - 18 ? I[3] : y === yb - 17 ? I[1] : S[0]); }
  column(img, x + 22, top + 8, yb, 10, S, { base: 4, drum: 60 }); column(img, x + 90, top + 8, yb, 10, S, { base: 4, drum: 60 });
  // cornice and roof slab (this is the ledge you stand on)
  for (let j = 0; j < 8; j++) for (let i = -2; i < w + 2; i++) img.px(x + i, top + j, idx(S, j === 0 ? 7 : j === 1 ? 6 : j === 2 ? 5 : j === 7 ? 1 : j === 6 ? 2 : 4 - (i % 6 === 0 && j > 3 ? 2 : 0)));
}
function bush(img, x, yb, w, seed) { const r = rng(seed), R = E.leaf; for (let i = 0; i < w / 3; i++) { const cx = x + r() * w, cy = yb - 2 - r() * 7, rr = 4 + r() * 5; img.ellipse(cx, cy, rr, rr * 0.8, (px, py, u, v) => idx(R, v < -0.5 && u > -0.2 ? 3 : v < 0 ? 2 : 1)); } }
// What is left of a chapel wall. The facing is coursed; wherever it is broken the rubble core shows. Break lines are
// authored per course (BITE) and along the crown (CROWN). win = [cx, sill y, width, height] of a traceried window.
const BITE = [3, 5, 4, 8, 6, 2, 3, 7, 9, 5, 4, 6, 2, 1, 4, 7, 5, 3, 8, 6], CROWN = [0, 0, 3, 4, 4, 9, 10, 6, 6, 2, 0, 0, 5, 12, 14, 9, 8, 3, 3, 0, 0, 2, 7, 7, 4, 0];
function ruinWall(img, x, yTop, yb, w, k, win) {
  const edge = (yy, side) => BITE[mod(Math.floor(yy / 8) * (side ? 3 : 5) + k * 7 + side * 4, BITE.length)], crown = (xx) => CROWN[mod(Math.floor((xx - x) / 6) + k * 5, CROWN.length)];
  const inside = (xx, yy) => xx - x >= edge(yy, 0) && x + w - 1 - xx >= edge(yy, 1) && yy - yTop >= crown(xx) && yy < yb;
  const core = (xx, yy) => !inside(xx - 4, yy) || !inside(xx + 4, yy) || !inside(xx, yy - 5), open = (xx, yy) => win && archD(xx, yy, win[0], win[1], win[2], win[3], 1.0) <= 0;
  rubble(img, x, yTop, w, yb - yTop, S, { cw: 8, ch: 6, base: 2, seed: 40 + k, mask: (xx, yy) => inside(xx, yy) && core(xx, yy) && !open(xx, yy) });
  coursed(img, x, yTop, w, yb - yTop, S, { bh: 8, bw: 18, base: 3, seed: 20 + k, gy: yb, arris: 1, mask: (xx, yy) => inside(xx, yy) && !core(xx, yy) && !open(xx, yy), shade: (xx, yy) => (yy > yb - 24 ? -1 : 0) });
  if (win) { const [wx, wy, ww, wh] = win;
    archRing(img, wx, wy, ww, wh, 1.0, S, { t: 5, base: 4, len: 8, key: 3, quoin: 3, jh: 8, mask: inside });
    for (let i = -ww / 2 - 7; i < ww / 2 + 7; i++) for (let j = 0; j < 3; j++) if (inside(wx + i, wy - 1)) img.px(wx + i, wy + j, idx(S, j === 0 ? 4 : j === 1 ? 3 : 2));   // a sill, held under the ledges' lit edge: only what he can stand on is bright
    // plate tracery: twin lights under a pierced circle. The east light and half the head have fallen; the west half hangs on.
    const hs = wh * 0.64, qr = ww * 0.17, qy = wy - wh + ww * 0.56, JAG = [0, 1, 3, 2, 0, -1, 1];
    for (let yy = wy - wh; yy < wy; yy++) for (let xx = Math.floor(wx - ww / 2); xx < wx + ww / 2; xx++) { if (archD(xx, yy, wx, wy, ww, wh, 1.0) > 0) continue;
      const sw = ww / 2 - 2, stone = (px, py) => archD(px, py, wx, wy, ww, wh, 1.0) <= 0 && archD(px, py, wx - ww / 4 - 0.5, wy, sw, hs, 1.0) > 0 && archD(px, py, wx + ww / 4 + 0.5, wy, sw, hs, 1.0) > 0 && Math.hypot(px + 0.5 - wx, py + 0.5 - qy) >= qr;
      const dxc = xx + 0.5 - wx, v = wy - yy, gone = (px, py) => { const dc = px + 0.5 - wx, vv = wy - py; return (dc > 1 + JAG[mod(py, JAG.length)] && vv > hs * 0.3 && dc < ww / 2 - 3) || (Math.abs(dc) < 2.5 && vv > hs * 0.34 + JAG[mod(px, 3)] && vv < hs * 0.7); };
      if (!stone(xx, yy) || gone(xx, yy)) continue; const litE = !stone(xx + 1, yy) || gone(xx + 1, yy), shW = !stone(xx - 1, yy), under = !stone(xx, yy + 1) || gone(xx, yy + 1);
      img.px(xx, yy, idx(S, litE ? 6 : shW || under ? 2 : 4)); }
  }
  // ivy climbing the facing in three or four ropes, leaves in clumps
  for (const [ix, hh, lean] of [[6, 0.7, 1], [w * 0.4, 0.45, -1], [w - 12, 0.85, -1], [w * 0.7, 0.3, 1]]) { let px = x + Math.round(ix), py = yb; const n = Math.round((yb - yTop) * hh); for (let j = 0; j < n; j++) { py--; if (j % 5 === 4) px += lean * (mod(j, 15) === 4 ? -1 : 1); if (!img.a(px, py)) continue; img.px(px, py, E.grass[2]); if (j % 6 < 3) { img.px(px + 1, py, E.grass[j % 6 === 0 ? 4 : 3]); if (j % 12 < 3) img.px(px - 1, py, E.grass[3]); if (j % 18 === 1) { img.px(px + 2, py, E.grass[3]); img.px(px + 2, py - 1, E.grass[4]); } } } }
}
function ledge(img, x0, x1, y, R = S, base = 4) { // what is left of a floor: a slab 9 px thick bedded in the wall, its edge broken underneath, on stepped corbels
  const RAG = [0, 0, 1, 1, 0, 2, 2, 1, 0, 0, 1, 3, 3, 1, 0, 1, 2, 0, 0, 1];
  for (let x = x0; x < x1; x++) { const e = Math.min(x - x0, x1 - 1 - x), t = 9 - RAG[((x - x0) >> 1) % RAG.length] - (e < 2 ? 3 - e : 0);
    for (let j = 0; j < t; j++) img.px(x, y + j, idx(R, j === 0 ? base + 3 : j === 1 ? base + 1 : j === t - 1 ? base - 3 : j === t - 2 ? base - 2 : base - ((x - x0) % 16 === 15 || j === 5 ? 1 : 0))); }
  for (const s of [1, -1]) { const ex = s > 0 ? x0 + 4 : x1 - 5; for (let j = 0; j < 12; j++) { const w = 12 - 4 * (j >> 2); for (let i = 0; i < w; i++) img.px(ex + s * i, y + 6 + j, idx(R, j % 4 === 0 && j ? base + 1 : j % 4 === 3 ? base - 3 : i === (s > 0 ? 0 : w - 1) ? base : base - 1)); } }
}
// The gate tower: a drum, seen from its foot. Its stones are set out by angle, so they narrow toward both edges as
// the wall turns away; its courses are rings seen from below, so they bow: level in the middle, dropping at the edges,
// more the higher they are. Each stone takes ONE tone from where its middle faces, so the turn of the light steps
// along the joints from course to course and never cuts a stone in two.
export const drumSag = (u, y, yb) => Math.round((1.2 + 3.2 * (1 - y / yb)) * (1 - Math.sqrt(Math.max(0, 1 - u * u))));
function drum(img, x0, w, y0, y1, R, base) {
  const r = w / 2, n = 9, bh = 12, at = (i) => (Math.asin(clamp((i + 0.5 - r) / r, -1, 1)) / Math.PI + 0.5) * n;
  const edge = (u) => (u < -0.9 ? -2 : u < -0.45 ? -1 : u < 0.3 ? 0 : u < 0.9 ? 1 : 0);
  for (let i = -3; i < w + 3; i++) { const ii = clamp(i, 0, w - 1), u = (ii + 0.5 - r) / r, course = (y) => Math.floor((y - drumSag(u, y, y1)) / bh);
    for (let y = y0; y < y1; y++) { const foot = y > y1 - 14 ? (y > y1 - 6 ? 3 : 2) : 0;
      if (i < -foot || i >= w + foot) continue;
      if (foot) { img.px(x0 + i, y, idx(R, base + (y === y1 - 14 || y === y1 - 6 ? 2 : y === y1 - 1 ? -2 : 0) + edge(u))); continue; }
      if (i !== ii) continue;
      const j = course(y), off = j % 2 ? 0.5 : 0, k = Math.floor(at(i) + off), joint = i < w - 1 && Math.floor(at(i + 1) + off) !== k, uc = Math.sin((clamp((k + 0.5 - off) / n, 0, 1) - 0.5) * Math.PI); let t;
      if (course(y + 1) !== j || joint) t = base - 1; else { const hv = hash(k, j, 12); t = base + (hv < 0.12 ? -1 : hv > 0.92 ? 1 : 0); if (course(y - 1) !== j && uc > -0.4 && hv > 0.5) t += 1; }
      img.px(x0 + i, y, idx(R, t + edge(uc))); } }
}
const WORN = [[0, 96], [150, 236], [330, 524], [600, 704], [736, 992], [1392, 1600], [1690, 1996]], COB = [7, 9, 6, 8, 10, 7, 6, 9, 8];
const worn = (x) => WORN.some(([a, b]) => x >= a && x < b);
const DRIPG = [2, 3, 2, 4, 3, 2, 2, 5, 3, 2, 4, 2, 3, 3, 2, 6, 2, 3, 4, 2, 2, 3, 5, 2];

export function paintRoad(room) {
  const W = room.w * TILE, H = room.h * TILE, back = new Img(W, H), tiles = new Img(W, H), front = new Img(W, H), lm = new LightMap(W, H);
  const SX0 = 100 * TILE, SYF = 14 * TILE, SN = 6; // the chapel steps: six 8 px steps over the three ramp tiles
  const sp = (x, y) => (x >= SX0 && x < 103 * TILE ? y >= stepTop(x, SX0, SYF, SN) : solidPx(room, x, y));
  const tcache = new Int16Array(W).map((_, x) => { for (let y = 0; y < H; y++) if (sp(x, y)) return y; return H; });
  const mat = (x) => (x >= 62 * TILE && x < 87 * TILE ? 'bridge' : x >= 130 * TILE && x < 142 * TILE ? 'wood' : x >= 126 * TILE ? 'ashlar' : x >= 100 * TILE && x < 103 * TILE ? 'steps' : 'earth');

  // ============ back layer
  // the wood: four authored trees, set in groups. Only the reacher (x 312) is tall enough to lay a branch across the moon.
  const TREE = [[118, 'oak', 0, 1], [186, 'fork', 0, 0.9], [250, 'snag', 1, 1], [312, 'reacher', 0, 1], [578, 'fork', 1, 1], [644, 'snag', 0, 1], [800, 'oak', 1, 1], [852, 'fork', 0, 0.85], [896, 'snag', 0, 1], [1436, 'fork', 0, 0.9], [1494, 'oak', 0, 0.9], [1572, 'snag', 1, 1], [2046, 'snag', 0, 0.9]];
  for (const [x, name, flip, scale] of TREE) deadTree(back, x, tcache[x], name, { flip, scale });
  for (const [x, w] of [[70, 30], [208, 40], [262, 26], [540, 34], [690, 28], [760, 36], [905, 30], [1400, 32], [1528, 40]]) bush(back, x, tcache[Math.min(W - 1, x + 10)] + 2, w, x + 3);
  // graveyard
  fence(back, 13 * TILE, 43 * TILE, 256);
  const stones = [[224, 0], [250, 1], [280, 3], [304, 0], [372, 2], [528, 1], [588, 0], [612, 3], [636, 1], [664, 0], [196, 3]];
  stones.forEach(([x, k], i) => gravestone(back, x, 257, k, i * 13 + 5));
  mausoleum(back, 25 * TILE - 8, 256);
  sarcophagus(back, 21 * TILE, 256); sarcophagus(back, 34 * TILE, 256);
  // signpost at the start
  for (let j = 0; j < 30; j++) { back.px(40, 256 - j, E.wood[2]); back.px(41, 256 - j, E.wood[4]); back.px(42, 256 - j, E.wood[1]); }
  for (let j = 0; j < 11; j++) for (let i = 0; i < 44 + (j > 2 && j < 8 ? 4 - Math.abs(j - 5) : 0); i++) back.px(22 + i, 222 + j, idx(E.wood, j === 0 ? 5 : j === 10 ? 1 : i % 15 === 14 ? 1 : (j === 3 && i % 15 < 9) || (j === 7 && i % 15 > 3) ? 2 : 3));
  // bridgehead pillars
  for (const px of [58 * TILE, 88 * TILE + 8]) { coursed(back, px, 224 - 52, 14, 52, S, { bh: 8, bw: 12, base: 4, seed: px, gy: 224, arris: 1 }); for (let y = 172; y < 224; y++) { back.px(px, y, S[2]); back.px(px + 13, y, S[5]); } for (let j = 0; j < 4; j++) for (let i = -2 - (j < 2 ? 1 : 0); i < 16 + (j < 2 ? 1 : 0); i++) back.px(px + i, 224 - 56 + j, idx(S, j === 0 ? 7 : 5 - j + 1)); for (let j = 0; j < 7; j++) for (let i = -j; i <= j; i++) back.px(px + 7 + i, 224 - 63 + j, idx(S, i > 0 ? 5 : 3)); }
  // the bridge. Behind the deck: the far cliffs of the ravine, two arches, the piers either side of the fallen span
  const bx0 = 62 * TILE, bx1 = 87 * TILE, deck = 224, CLIFF = [4, 6, 12, 14, 22, 26, 34, 40, 44];
  const cliff = (x, y) => { const c = CLIFF[clamp((y - 240) >> 3, 0, 8)] * 1.6; return y >= 240 && (x < 1024 + c || x >= 1360 - c); };
  rubble(back, 1024, 240, 336, H - 240, S, { cw: 14, ch: 9, base: 2, seed: 3, mask: cliff, shade: (x, y) => (y > 264 ? -1 : 0) });
  for (let y = 248; y < H; y += 8) for (let x = 1024; x < 1360; x++) if (cliff(x, y) && !cliff(x, y - 1)) { back.px(x, y, S[4]); back.px(x, y + 1, S[3]); }
  { const MT = [0, 1, 3, 4, 4, 3, 1, 0, 0, 2, 5, 6, 6, 4, 2, 1, 0, 1, 2, 2, 4, 7, 7, 5, 3, 1]; for (let x = 1024; x < 1360; x++) { const lump = MT[mod(x >> 3, MT.length)], lump2 = MT[mod((x + 44) >> 4, MT.length)]; for (let y = H - 22; y < H; y++) { const v = y - (H - 22); if (v > 16 - (lump2 >> 1)) back.px(x, y, E.mist[1]); else if (v > 9 - lump) back.px(x, y, E.mist[0]); } } }
  for (const [cx, w] of [[1080, 112], [1288, 144]]) { const yb = 250 + w / 2;
    coursed(back, cx - w / 2, 240, w, 70, S, { bh: 8, bw: 18, base: 2, seed: cx, gy: 0, mask: (x, y) => archD(x, y, cx, yb, w, w / 2, 0.5) > 7 });
    archRing(back, cx, yb, w, w / 2, 0.5, S, { t: 7, base: 3, len: 11, key: 4, quoin: 0 }); }
  for (const [px, s] of [[1136, 1], [1196, -1]]) { // the two piers at the break, ragged toward the gap, with the springers of the lost arch
    coursed(back, px, 240, 20, H - 240, S, { bh: 8, bw: 14, base: 3, seed: px, gy: 0, arris: 1, mask: (x, y) => (s > 0 ? px + 19 - x : x - px) >= BITE[mod(y >> 3, BITE.length)] - 3, shade: (x, y) => (y > 272 ? -1 : 0) });
    [[10, 6], [6, 6], [3, 5]].forEach(([ww, hh], i) => { const y = 244 + i * 6, x = s > 0 ? px + 20 : px - ww; for (let j = 0; j < hh; j++) for (let k = 0; k < ww; k++) back.px(x + k, y + j, idx(S, j === 0 ? 5 : j === hh - 1 ? 2 : 4 - i)); }); }
  // the parapet behind the deck, breaking down toward the gap
  const PBRK = [2, 3, 4, 6, 6, 7, 9, 9, 10, 12, 12, 13];
  for (let x = bx0; x < bx1; x++) { if (x >= 72 * TILE - 6 && x < 75 * TILE + 5) continue; const brk = Math.min(Math.abs(x - (72 * TILE - 6)), Math.abs(x - (75 * TILE + 5))), ph = brk < 24 ? PBRK[brk >> 1] : 14, post = (x - bx0) % 80 >= 34 && (x - bx0) % 80 < 40 && brk > 30;
    for (let j = 0; j < ph + (post ? 5 : 0); j++) { const top = j === ph + (post ? 5 : 0) - 1, yy = deck - 1 - j; back.px(x, yy, idx(S, top ? 5 : j === ph + (post ? 4 : -2) ? 4 : j % 6 === 5 || mod(x + (Math.floor(j / 6) % 2) * 9, 18) === 0 ? 2 : 3)); } }
  for (const [k, x, y] of [['moss', 1040, 218], ['crack', 1300, 262], ['moss2', 1330, 214], ['chipTR', 1070, 244]]) heroStone(back, k, x, y, S, { bh: 8, bw: 18, gy: 0, base: k === 'crack' || k === 'chipTR' ? 2 : 3, rect: k.startsWith('moss') ? { x, y: deck - 14, w: 14, h: 6 } : undefined });
  // chapel ruin on the terrace: three standing fragments, ledges where the floors were
  const ty = 176;
  ruinWall(back, 106 * TILE + 4, 54, ty, 88, 1, [108 * TILE + 46, ty - 30, 30, 64]);
  ruinWall(back, 112 * TILE + 6, 20, ty, 84, 2, [114 * TILE + 40, ty - 34, 34, 86]);
  ruinWall(back, 118 * TILE + 2, 70, ty, 76, 3, [119 * TILE + 40, ty - 26, 26, 50]);
  ledge(back, 108 * TILE - 2, 111 * TILE + 2, 8 * TILE); ledge(back, 113 * TILE - 2, 117 * TILE + 2, 6 * TILE); ledge(back, 119 * TILE - 2, 122 * TILE + 2, 8 * TILE);
  for (const [x, k, s] of [[1670, 1, 3], [1990, 0, 8], [1716, 3, 5]]) gravestone(back, x, ty + 1, k, s);
  // the moat: far wall, a dark waterline with moss, and water drawn as broken horizontal lights that thin with depth
  const mx0 = 130 * TILE, mx1 = 142 * TILE, wl = ty + 68, Wa = E.water;
  rubble(back, mx0, ty + 16, mx1 - mx0, wl - ty - 16, S, { cw: 12, ch: 8, base: 2, seed: 14, shade: (x, y) => (y > wl - 26 ? -1 : 0) });
  for (let x = mx0; x < mx1; x++) { for (let j = 1; j <= 4; j++) back.px(x, wl - j, S[j === 4 ? 1 : 0]);
    { const MS = [1, 2, 2, 4, 6, 3, 1, 0, 0, 0, 1, 2, 5, 7, 8, 5, 3, 2, 1, 0, 0, 2, 3, 3, 1, 0, 0, 0, 1, 4, 6, 4, 2, 2, 1, 0], hh = MS[mod(x >> 1, MS.length)]; for (let j = 0; j < hh; j++) back.px(x, wl - 3 - j, E.grass[j === hh - 1 ? 1 : j < 2 ? 1 : 2]); }
    for (let y = wl; y < H; y++) { const r = y - wl, P = 19 + r * 3, len = Math.max(2, 10 - (r >> 2)), ph = Math.floor(hash(r, 3) * P), refl = Math.abs(x - 2152) < 8 - r * 0.14;
      let c = r < 1 ? Wa[2] : r < 16 ? Wa[1] : Wa[0];
      if (r > 0 && r % 2 === 0 && mod(x + ph, P) < len) c = r < 12 ? Wa[3] : Wa[2];
      if (refl && r % 3 !== 2 && mod(x + r * 2, 6) < (r < 10 ? 4 : 2)) c = r < 8 ? E.sky[7] : Wa[3];
      if (x > 2244 && r > 2 && !(r % 2 === 0 && mod(x + ph, P) < 3)) c = Wa[0]; // the gate tower stands in the water, dark
      back.px(x, y, c); } }
  // ---- the gatehouse, cut through from the side. The drawbridge lands at the foot of a round gate tower; the road runs
  // on INTO the wall: under the raised portcullis in the gate's throat, along the gate passage, to the great door of the
  // hall standing open at its far end. Nothing here is a picture of a gate to be walked past.
  const gx = 142 * TILE, fx = 144 * TILE, thr = 147 * TILE, tX = gx - 24, tW = 56, GW = { bh: 12, bw: 24, base: 3, seed: 9, gy: 0, arris: 1 }, PT = 80, LT = 96;
  drum(back, tX, tW, 0, ty, S, 4);
  for (const yy of [40, 108]) for (let j = 0; j < 5; j++) for (let i = -2; i < tW + 2; i++) { const u = (i + 0.5) / tW, bow = drumSag(clamp((i + 0.5 - tW / 2) / (tW / 2), -1, 1), yy, ty); back.px(tX + i, yy + j + bow, idx(S, (j === 0 ? 6 : j === 4 ? 2 : 4) + (u < 0.05 ? -2 : u < 0.25 ? -1 : u > 0.68 && u < 0.95 ? 1 : 0))); }
  for (const yy of [62, 128]) { for (let j = 0; j < 18; j++) for (let i = 0; i < 3; i++) back.px(tX + 12 + i, yy + j, S[i === 2 ? 2 : 0]); for (let i = -2; i < 5; i++) { back.px(tX + 12 + i, yy + 7, S[0]); back.px(tX + 12 + i, yy + 8, S[i > 2 ? 2 : 0]); } }
  heroStone(back, 'moss', tX + 6, ty - 20, S, { rect: { x: tX + 6, y: ty - 20, w: 14, h: 6 }, force: true });
  // the passage: its far wall in shadow, piers carrying the vault ribs, loops, the castle's banners
  coursed(back, fx, 0, W - fx, ty, S, { ...GW, base: 2, shade: (x, y) => (y < PT + 14 ? -1 : 0) });
  for (const [k, x, y] of [['crack', 2420, 120], ['patch', 2520, 100], ['chipTR', 2470, 150], ['hollow', 2582, 112]]) heroStone(back, k, x, y, S, { ...GW, base: 2 });
  for (let x = thr; x < W; x++) for (let j = 0; j < 10; j++) back.px(x, ty - 10 + j, idx(S, j === 0 ? 5 : j === 1 ? 4 : j === 9 ? 1 : x % 32 === 31 ? 2 : 3));   // plinth course
  const PIER = [thr + 2, 2432, 2528, 2624];
  for (const px of PIER) { for (let y = PT; y < ty; y++) for (let i = 0; i < 12; i++) { const cap = y < PT + 9, foot = y >= ty - 12; back.px(px + i - (cap || foot ? 0 : 0), y, idx(S, (cap ? 5 : foot ? 4 : 4) + (i < 2 ? -2 : i > 9 ? 1 : 0) - (y === PT + 9 || y === ty - 13 ? 2 : 0) - ((y - PT) % 24 === 23 ? 1 : 0))); }
    for (let j = 0; j < 9; j++) for (const s of [-1, 1]) for (let i = 0; i < 9 - j; i++) back.px(s < 0 ? px - 1 - i : px + 12 + i, PT + j, idx(S, j === 0 ? 4 : i === 8 - j ? 1 : 3)); }   // the springers of the ribs
  for (const lx of [2390, 2486, 2582]) { for (let j = 0; j < 20; j++) for (let i = 0; i < 3; i++) back.px(lx + i, 104 + j, S[i === 2 ? 3 : 0]); for (let i = -2; i < 5; i++) { back.px(lx + i, 111, S[0]); back.px(lx + i, 112, S[i > 2 ? 3 : 0]); } for (let i = -1; i < 4; i++) back.px(lx + i, 124, S[5]); }
  banner(back, 2452, PT + 8, 14, 54); banner(back, 2548, PT + 8, 14, 54);
  // the great door at the far end, and the warm light of the hall beyond it. The leaf is not painted: the game
  // turns it on its hinge at x = W - 42 (src/doors.js), back flat against the wall beyond when it stands open.
  { const ox = W - 42, dt = PT + 10, Hl = E.hall;
    for (let y = dt; y < ty; y++) for (let x = ox; x < W; x++) back.px(x, y, idx(Hl, 5 + Math.min(2, Math.floor((x - ox) / 13)) - (y < dt + 16 ? 1 : 0)));     // the hall beyond: candle-warm, brighter inward
    for (let x = ox; x < W; x++) { back.px(x, ty - 1, E.carpet[3]); back.px(x, ty - 2, E.carpet[4]); back.px(x, ty - 3, G[3]); }                        // the runner starts at the threshold
    for (let x = ox - 6; x < W; x++) for (let j = 0; j < 10; j++) back.px(x, PT + j, idx(S, j === 0 ? 5 : j === 9 ? 1 : (x - ox) % 18 === 17 ? 2 : 4)); // the lintel
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8 - j; i++) back.px(ox + i, dt + j, idx(S, i === 7 - j ? 1 : 3));                                  // the haunch of its arch
    for (let y = dt; y < ty; y++) for (let i = 0; i < 5; i++) back.px(ox - 5 + i, y, idx(S, i === 0 ? 5 : i === 4 ? 1 : 3 - ((y - dt) % 14 === 13 ? 1 : 0))); }
  // ============ tiles
  earth(tiles, 0, 0, W, H, { mask: (x, y) => sp(x, y) && mat(x) === 'earth', topAt: (x) => tcache[x] });
  const inEarth = (x, y) => x >= 0 && x < W && y < H && sp(x, y) && mat(x) === 'earth';
  // rocks in clusters, and what lies under the graves: roots below every tree, coffins under the mausoleum, bones
  for (const [x, d, k, dim] of [[58, 9, 0], [68, 13, 3], [52, 15, 1], [206, 18, 2, 1], [219, 24, 3, 1], [352, 8, 4], [363, 12, 1], [540, 30, 0, 1], [552, 34, 3, 1], [668, 22, 2, 1], [770, 12, 0], [782, 18, 3], [880, 32, 2, 1], [893, 28, 1, 1], [960, 9, 4], [1410, 10, 1], [1422, 16, 0], [1530, 28, 2, 1], [1582, 12, 3], [1660, 14, 0], [1672, 20, 3], [1836, 40, 2, 1], [1850, 36, 1, 1], [1998, 12, 4]]) rock(tiles, x, tcache[x] + d, k, dim || 0, inEarth);
  TREE.forEach(([x, name], i) => { if (name === 'reacher') { buried(tiles, 'rootA', x - 6, tcache[x] + 3); buried(tiles, 'rootC', x + 6, tcache[x] + 4); buried(tiles, 'rootB', x - 12, tcache[x] + 3, true); } else buried(tiles, i % 2 ? 'rootB' : 'rootA', x - 4, tcache[x] + 3, i % 3 === 0); });
  for (const [k, x, d, f] of [['coffin', 420, 12], ['coffin', 438, 12], ['coffin', 456, 13, 1], ['coffin', 282, 13], ['skull', 236, 20], ['femur', 250, 27], ['ribs', 606, 14], ['skull', 592, 24, 1], ['femur2', 628, 22], ['coffin', 660, 16, 1], ['femur', 300, 30], ['skull', 1764, 30], ['femur2', 1780, 34], ['ribs', 1904, 26], ['femur', 1690, 40]]) buried(tiles, k, x, tcache[x] + d, !!f);
  // old footings under the chapel walls
  for (const [fx, fw] of [[1702, 84], [1800, 80], [1892, 72]]) coursed(tiles, fx, ty + 5, fw, 16, S, { bh: 8, bw: 16, base: 2, seed: fx, gy: ty + 5, mask: (x, y) => inEarth(x, y) && y - ty - 5 < 16 - BITE[mod(x >> 3, BITE.length)] });
  coursed(tiles, 62 * TILE, 0, 25 * TILE, H, S, { bh: 8, bw: 18, base: 3, seed: 2, gy: 0, arris: 1, mask: (x, y) => sp(x, y) && mat(x) === 'bridge', shade: (x, y) => (y > deck + 24 ? -1 : 0) + (y > deck + 56 ? -1 : 0) });
  dressed(tiles, 126 * TILE, 0, W, H, S, { base: 3, seed: 4, gy: ty, mask: (x, y) => sp(x, y) && mat(x) === 'ashlar', shade: (x, y) => (y < 80 ? -1 : 0) + (y > ty + 36 ? -1 : 0) + (y > ty + 72 ? -1 : 0) });
  coursed(tiles, SX0, 0, 3 * TILE, H, S, { bh: 8, bw: 16, base: 2, seed: 6, gy: 0, mask: sp, shade: (x, y) => (y > 260 ? -1 : 0) });
  steps(tiles, SX0, SYF, SN, S, { base: 4, string: false });
  for (const [k, x, y] of [['crack', 1010, 250], ['moss', 1376, 262], ['chipBL', 2100, ty + 30], ['crack', 2330, ty + 26], ['patch', 2460, ty + 40], ['moss2', 2030, ty + 22], ['bell', 2600, ty + 24]]) heroStone(tiles, k, x, y, S, x < 2000 ? { bh: 8, bw: 18, gy: 0, base: 3 } : { bh: 16, bw: 32, regular: true, gy: ty, base: 3 });
  // drawbridge: planks seen end-on (end grain, gaps, nail heads) on a bearer with iron straps
  const GRAIN = ['abbbbbbbbba', 'bbcccccccbb', 'bccbbbbbccb', 'bcbbcccbbcb', 'bcbccbccbcb', 'acbcbbbcbca'], GRAIN2 = ['abbbbbbbbba', 'bbbccccccbb', 'bbccbbbbbcc', 'bccbbccccbc', 'bcbbccbbcbc', 'acbbcbbbcba'], Wd = E.wood;
  for (let x = mx0; x < mx1; x++) { const pl = (x - mx0) % 12, n = Math.floor((x - mx0) / 12), g = n % 3 === 1 ? GRAIN2 : GRAIN;
    for (let j = 0; j < 13; j++) { const y = ty + j; let c;
      if (j === 0) c = pl === 11 ? Wd[1] : Wd[n % 4 === 2 ? 4 : 5];
      else if (j < 7) c = pl === 11 ? Wd[0] : idx(Wd, { a: 3, b: 4, c: 2 }[g[j - 1][pl]] - (n % 4 === 2 ? 1 : 0));
      else if (j === 7) c = Wd[0];
      else c = idx(Wd, j === 8 ? 4 : j === 12 ? 1 : (j === 10 && mod(x, 29) < 19) ? 2 : 3);
      tiles.px(x, y, c); }
    if (pl === 5) { tiles.px(x, ty, I[5]); tiles.px(x - 1, ty, I[3]); }
    if ((x - mx0) % 64 < 4) for (let j = 7; j < 13; j++) tiles.px(x, ty + j, I[(x - mx0) % 64 === 0 ? 2 : j === 7 ? 5 : (j === 10 && (x - mx0) % 64 === 2) ? 5 : 3]); }
  // walking surfaces
  for (let x = 0; x < W; x++) { const y = tcache[x], m = mat(x); if (y >= H) continue;
    if (m === 'bridge') { for (let j = 0; j < 4; j++) tiles.px(x, y + j, idx(S, j === 0 ? 6 : j === 1 ? 5 : j === 3 ? 2 : x % 22 === 21 ? 3 : 4)); }
    else if (m === 'ashlar') { for (let j = 0; j < 5; j++) tiles.px(x, y + j, idx(S, j === 0 ? 7 : j === 1 ? 5 : j === 4 ? 2 : x % 32 === 31 ? 3 : 4)); }
    else if (m === 'earth') {
      if (worn(x)) { let a = WORN.find(([p, q]) => x >= p && x < q)[0], k = 0; while (a + COB[k % COB.length] <= x) { a += COB[k % COB.length]; k++; } const cw = COB[k % COB.length], l = x - a, t = 4 + (k % 3 === 1 ? 1 : 0) - (k % 5 === 3 ? 1 : 0);
        for (let j = 0; j < 5; j++) tiles.px(x, y + j, idx(S, l === cw - 1 ? t - 1 - (j > 2 ? 1 : 0) : j === 0 ? t + 1 : j === 4 ? t - 2 : j === 3 ? t - 1 : t)); tiles.px(x, y + 5, E.earth[2]); }
      else { const drip = DRIPG[mod(x >> 1, DRIPG.length)]; for (let j = 0; j < drip; j++) tiles.px(x, y + j, idx(E.grass, j === 0 ? (mod(x, 9) === 4 ? 5 : 4) : j === 1 ? 3 : j < drip - 1 ? 2 : 1)); } } }
  // exposed sides of solid ground take a lit or shaded edge
  for (let y = 0; y < H; y++) for (let x = 1; x < W - 1; x++) { if (!tiles.a(x, y) || !sp(x, y)) continue; const m = mat(x); if (m === 'wood' || m === 'steps') continue; if (!sp(x + 1, y) && room.at((x + 1) >> 4, y >> 4) === T.AIR) tiles.px(x, y, m === 'earth' ? E.earth[4] : S[5]); else if (!sp(x - 1, y) && room.at((x - 1) >> 4, y >> 4) === T.AIR) tiles.px(x, y, m === 'earth' ? E.earth[0] : S[1]); }
  // underside of the bridge deck and of the gate passage
  for (let x = bx0; x < bx1; x++) { const y = deck + 15; if (sp(x, y) && !sp(x, y + 1)) { tiles.px(x, y, S[0]); tiles.px(x, y - 1, S[1]); } }
  for (let x = thr; x < W; x++) { tiles.px(x, PT - 1, S[0]); tiles.px(x, PT - 2, S[2]); tiles.px(x, PT - 3, x % 8 < 4 ? S[4] : S[2]); if (x > thr + 20 && x < W - 60 && (x - thr) % 48 < 7) for (let j = 1; j <= 4; j++) tiles.px(x, PT - j, (x - thr) % 48 === 6 ? S[4] : S[0]); }   // murder holes in the vault
  // the face of the gate: quoins up the corner, a corbelled gallery overhanging the bridge, the head of the gateway
  for (let y = 0; y < LT; y++) { const j = Math.floor(y / 12), ly = y - j * 12, qw = j % 2 ? 11 : 18; for (let i = 0; i < qw; i++) tiles.px(fx + i, y, idx(S, i === 0 ? 6 : ly === 11 || i === qw - 1 ? 3 : ly === 0 ? 6 : j % 2 ? 4 : 5)); }
  for (let j = 0; j < 18; j++) { const out = j < 8 ? 10 : 10 - Math.ceil((j - 7) * 0.9); for (let i = 1; i <= out; i++) tiles.px(fx - i, 22 + j, idx(S, j === 0 ? 7 : j === 7 ? 2 : j < 8 ? (i === out ? 6 : 4) : ((j - 8) % 4 === 3 || i === out ? 2 : 4))); }
  for (let y = 0; y < 22; y++) for (let i = 1; i <= 10; i++) tiles.px(fx - i, y, idx(S, i === 10 ? 6 : y % 12 === 11 ? 3 : 4));
  // THE PORTCULLIS, raised: an iron grate drawn up into its slot through the head of the gateway, its shod points hanging
  // out of the stone over the road. He walks under them; they are solid to jump into.
  { const x0 = fx + 12, top = 58, bot = LT + 12, BX = [0, 7, 14, 21], RY = [top + 6, top + 16, top + 26, LT + 6];
    for (let y = LT; y < LT + 16; y++) for (let x = fx + 16; x < fx + 32; x++) tiles.px(x, y, 0);                                   // nothing of the wall hangs below the head here
    for (let y = top - 3; y < LT; y++) for (let x = x0 - 2; x < x0 + 26; x++) tiles.px(x, y, y < top - 1 ? S[1] : x === x0 - 2 ? S[6] : x === x0 + 25 ? S[2] : S[0]);   // the slot, cut up through the gatehouse
    for (const yy of RY) for (let x = x0; x < x0 + 24; x++) { const d = yy < LT ? 2 : 1; tiles.px(x, yy, I[5 - d]); tiles.px(x, yy + 1, I[3 - d]); tiles.px(x, yy + 2, I[0]); }
    for (const b of BX) { const x = x0 + b; for (let y = top; y < bot; y++) { const d = y < LT ? 2 : 1; tiles.px(x, y, I[5 - d]); tiles.px(x + 1, y, I[3 - d]); tiles.px(x + 2, y, I[0]); }
      for (const yy of RY) tiles.px(x + 1, yy + 1, I[yy < LT ? 4 : 6] || I[5]);                                                       // a rivet where the bars cross
      ['abc', 'abc', 'ab.', 'ab.', '.b.', '.a.'].forEach((row, j) => { for (let i = 0; i < 3; i++) if (row[i] !== '.') tiles.px(x + i, bot + j, I[{ a: 5, b: 3, c: 0 }[row[i]]]); }); }   // the points
    for (const cx of [x0 + 3, x0 + 19]) for (let y = 44; y < top; y++) { tiles.px(cx, y, I[y % 4 < 2 ? 4 : 2]); tiles.px(cx + 1, y, I[y % 4 < 2 ? 2 : 1]); }   // the chains that draw it up
    for (let j = 0; j < 11; j++) for (let i = 0; i < 11 - j; i++) tiles.px(thr - 1 - i, LT + j, idx(S, j === 0 ? 2 : i === 10 - j ? 1 : 3));   // the far haunch of the gate arch
  }
  // the drawbridge chains run up to the windlass slots over the gateway
  chain(tiles, 131 * TILE, ty - 2, fx + 6, 60, [I[0], I[0], I[1], I[2], I[3], I[4]], 9);
  chain(tiles, 131 * TILE + 6, ty - 1, fx + 12, 50, I, 9);
  for (const [cx, cy] of [[fx + 4, 56], [fx + 10, 46]]) for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) tiles.px(cx + i, cy + j, j === 6 ? S[6] : S[0]);
  for (let x = fx; x < W; x++) for (let j = 0; j < 4; j++) tiles.px(x, 40 + j, idx(S, j === 0 ? 6 : j === 3 ? 1 : 4));                 // a string course across the face of the gatehouse

  // ============ front layer: tufts in front of the boots, the near jamb of the gate
  { const GAP = [9, 14, 6, 21, 11, 17, 8, 26, 13, 7, 19]; let i = 0; for (let x = 4; x < W - 8; x += GAP[i++ % GAP.length]) { if (mat(x) !== 'earth' || tcache[x] >= H || worn(x) || worn(x + 8) || Math.abs(tcache[x + 8] - tcache[x]) > 2) continue; tuft(front, x, tcache[x], i * 3 + (i >> 2)); } }
  // the near jamb of the gateway and the haunch of its arch: he passes BEHIND this, under the grate, into the castle
  for (let y = LT; y < ty; y++) for (let i = 0; i < 12; i++) front.px(fx + i, y, idx(S, i === 0 ? 7 : i === 11 ? 2 : (y - LT) % 12 === 11 ? 3 : i < 3 ? 6 : 5));
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12 - j; i++) front.px(fx + 12 + i, LT + j, idx(S, j === 0 ? 3 : i === 11 - j ? 2 : 4));
  for (let i = -1; i < 13; i++) { front.px(fx + i, ty - 1, S[3]); front.px(fx + i, ty - 2, S[6]); front.px(fx + i, ty - 3, S[7]); }
  dressed(front, W - 6, PT, 6, ty - PT, E.hall, { bh: 12, bw: 20, base: 5, seed: 2, gy: 0 }); for (let y = PT; y < ty; y++) front.px(W - 6, y, E.hall[7]);   // the door's near jamb: he passes behind it into the hall

  // ============ light, baked: each flame lifts what stands round it up its own ramp in hard bands
  const LENS = [18, 18, 16, 14, 10, 6];
  // Pools are clean stepped discs. On the drum the pool is measured on the unrolled wall: squeezed toward the edges
  // and bowed with the courses, so it lies on the curve instead of on the picture.
  const form = (x, y) => { if (x < tX || x >= tX + tW || y >= ty - 14) return null; const u = clamp((x + 0.5 - tX - tW / 2) / (tW / 2), -1, 1); return [tX + tW / 2 + Math.asin(u) * (tW / 2), y + 0.5 - drumSag(u, y, ty)]; };
  // pools centred on the flame (column e.x, row e.y - 33); a candle's own pool is a patch the game shows while it burns
  const pool = (L, e) => { L.disc(e.x + 0.5, e.y - 32.5, [[11, 2], [26, 1]], 1, form, true); L.region(e.x - 20, e.y, e.x + 20, e.y + 5, (x, y) => (Math.abs(x - e.x) < LENS[y - e.y] ? 1 : 0)); };
  const candles = room.ents.filter((e) => e.type === 'candle');
  for (const e of room.ents) if (e.type === 'brazier') pool(lm, e);
  lm.region(fx + 3, LT + 8, thr - 4, ty - 1, () => -1);                                             // the throat under the grate is in shadow
  lm.region(W - 110, ty, W - 1, ty + 4, (x, y) => (x > W - 56 + (y - ty) * 8 ? 2 : x > W - 110 + (y - ty) * 10 ? 1 : 0));   // light from the hall falls down the passage
  const sh = shifter([S, E.earth, E.grass, E.wood, I, E.bark, E.leaf, E.carpet, E.gold]);
  const warm = { from: S, to: E.hall }; // stone inside a candle's pool takes the hall's candle-warmed ramp, step for step
  const pools = candlePools({ back, tiles }, lm, candles, pool, sh, warm);
  return { back, tiles, front, pools };
}
