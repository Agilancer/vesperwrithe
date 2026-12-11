// The Vesper Road, painted: forest track, graveyard, the broken bridge, the chapel terrace, drawbridge and gate.
import { Img, C, clamp, lerp, hash, vnoise, fbm, bayer, rng } from './px.mjs';
import { ENV as E, INK } from './palette.mjs';
import { blocks, ashlar, column, inArch, earth, grassTop, cobbles, stairTile, deadTree, fir } from './env.mjs';
import { T, TILE } from '../../src/rooms.js';

const idx = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
const S = E.stone;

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
  const I = E.iron;
  for (let x = x0; x < x1; x++) { img.px(x, yb - h + 7, I[3]); img.px(x, yb - h + 8, I[1]); img.px(x, yb - 6, I[3]); img.px(x, yb - 5, I[1]); }
  for (let x = x0; x < x1; x += 6) { const lean = Math.round(Math.sin(x * 0.05) * 1.2), tall = (x - x0) % 48 === 0; for (let j = 0; j < h + (tall ? 5 : 0); j++) { const yy = yb - j; img.px(x + (j > h * 0.5 ? lean : 0), yy, I[2]); if (tall) img.px(x + 1, yy, I[4]); } const ty = yb - h - (tall ? 5 : 0), tx = x + lean; img.px(tx, ty, I[4]); img.px(tx, ty - 1, I[4]); img.px(tx, ty - 2, I[5]); img.px(tx - 1, ty, I[2]); img.px(tx + 1, ty, I[3]); if (tall) { img.px(tx + 1, ty - 1, I[4]); img.px(tx - 1, ty + 1, I[1]); img.px(tx + 2, ty + 1, I[3]); } }
}
function sarcophagus(img, x, yb) { // 32 wide, lid top = yb - 32
  blocks(img, x + 2, yb - 26, 28, 26, S, { bh: 9, bw: 14, base: 3, seed: x });
  for (let j = 0; j < 6; j++) for (let i = -j * 0 ; i < 32; i++) img.px(x + i, yb - 32 + j, idx(S, j === 0 ? 6 : j === 1 ? 5 : j === 5 ? 2 : 4 + (i > 26 ? 1 : i < 3 ? -1 : 0)));
  for (let i = 8; i < 24; i++) img.px(x + i, yb - 14, S[1]); for (let j = 0; j < 9; j++) img.px(x + 16, yb - 19 + j, S[1]); // cross cut in the side
  for (let i = 0; i < 32; i++) { img.px(x + i, yb - 2, S[2]); img.px(x + i, yb - 1, S[1]); }
}
function mausoleum(img, x, yb) { // 112 wide; roof slab top = yb - 64
  const w = 112, top = yb - 64;
  blocks(img, x + 8, top + 8, w - 16, 56, S, { bh: 8, bw: 18, base: 3, seed: 5, shade: (xx, yy) => (yy < top + 16 ? -1 : 0) });
  // doorway
  for (let y = yb - 40; y < yb; y++) for (let xx = x + 44; xx < x + 68; xx++) if (inArch(xx, y, x + 56, yb, 24, 40)) img.px(xx, y, idx(S, yb - y > 30 ? 0 : (xx + y) % 7 === 0 ? 1 : 0));
  for (let y = yb - 44; y < yb; y++) for (let xx = x + 40; xx < x + 72; xx++) if (inArch(xx, y, x + 56, yb, 32, 44) && !inArch(xx, y, x + 56, yb, 24, 40)) img.px(xx, y, idx(S, 5 - ((xx + y) % 6 === 0 ? 3 : 0) + (xx > x + 60 ? 1 : 0)));
  const I = E.iron; for (let xx = x + 46; xx < x + 67; xx += 4) for (let y = yb - 34; y < yb; y++) if (inArch(xx, y, x + 56, yb, 24, 40)) { img.px(xx, y, I[2]); } for (let xx = x + 45; xx < x + 68; xx++) if (inArch(xx, yb - 18, x + 56, yb, 24, 40)) img.px(xx, yb - 18, I[3]);
  column(img, x + 22, top + 8, yb, 10, S, { base: 4, drum: 60 }); column(img, x + 90, top + 8, yb, 10, S, { base: 4, drum: 60 });
  // cornice and roof slab (this is the ledge you stand on)
  for (let j = 0; j < 8; j++) for (let i = -2; i < w + 2; i++) img.px(x + i, top + j, idx(S, j === 0 ? 7 : j === 1 ? 6 : j === 2 ? 5 : j === 7 ? 1 : j === 6 ? 2 : 4 - (i % 6 === 0 && j > 3 ? 2 : 0)));
}
function bush(img, x, yb, w, seed) { const r = rng(seed), R = E.leaf; for (let i = 0; i < w / 3; i++) { const cx = x + r() * w, cy = yb - 2 - r() * 7, rr = 4 + r() * 5; img.ellipse(cx, cy, rr, rr * 0.8, (px, py, u, v) => idx(R, v < -0.5 && u > -0.2 ? 3 : v < 0 ? 2 : 1)); } }
function ruinWall(img, x, yTop, yb, w, seed, win) {
  blocks(img, x, yTop, w, yb - yTop, S, { bh: 8, bw: 18, base: 3, seed, gy: 0, rough: 0.9, mask: (xx, yy) => { const edge = Math.min(xx - x, x + w - 1 - xx); const bite = vnoise(yy * 0.12, 0, seed) * 9 + (hash(Math.floor(yy / 8), seed) > 0.5 ? 3 : 0); if (edge < bite - 3) return false; if (yy - yTop < vnoise(xx * 0.15, 3, seed) * 7 - 2) return false; if (win && inArch(xx, yy, win[0], win[1], win[2], win[3])) return false; return true; }, shade: (xx, yy) => (yy > yb - 30 ? -1 : 0) });
  if (win) { for (let yy = win[1] - win[3] - 5; yy < win[1]; yy++) for (let xx = win[0] - win[2] / 2 - 4; xx < win[0] + win[2] / 2 + 4; xx++) if (img.a(xx | 0, yy) && inArch(xx, yy, win[0], win[1] + 1, win[2] + 6, win[3] + 5)) img.px(xx, yy, idx(S, 5 + (xx > win[0] ? 1 : 0) - ((Math.floor(xx) + yy) % 7 === 0 ? 3 : 0))); // surround
    for (let yy = win[1] - win[3] + 10; yy < win[1]; yy++) { img.px(win[0], yy, S[5]); img.px(win[0] - 1, yy, S[3]); } } // what is left of the mullion
  // ivy
  for (let i = 0; i < w; i += 5) if (hash(i, seed + 4) > 0.5) { let px = x + i, py = yb; const hh = 10 + hash(i, seed) * (yb - yTop) * 0.6; for (let j = 0; j < hh; j++) { py--; px += Math.round((hash(i, j, seed) - 0.5) * 1.6); if (!img.a(px, py)) continue; img.px(px, py, idx(E.grass, 2 + (j % 3 === 0 ? 1 : 0))); if (j % 4 === 0) img.px(px + 1, py, idx(E.grass, 4)); } }
}
function ledge(img, x0, x1, y, R = S, base = 4) { // stone ledge 6 px thick with corbels
  for (let x = x0; x < x1; x++) for (let j = 0; j < 6; j++) img.px(x, y + j, idx(R, j === 0 ? base + 3 : j === 1 ? base + 1 : j === 5 ? base - 3 : base - (j === 4 ? 1 : 0) - ((x - x0) % 16 === 15 ? 2 : 0)));
  for (const cx of [x0 + 3, x1 - 8]) for (let j = 0; j < 7; j++) for (let i = 0; i < 5 - (j >> 1); i++) img.px(cx + i + (cx === x0 + 3 ? 0 : (j >> 1)), y + 6 + j, idx(R, base - 1 - (j > 4 ? 1 : 0) + (i === 0 ? 1 : 0)));
}

export function paintRoad(room) {
  const W = room.w * TILE, H = room.h * TILE, back = new Img(W, H), tiles = new Img(W, H), front = new Img(W, H);
  const sp = (x, y) => solidPx(room, x, y), top = (x) => topAt(room, x), tcache = new Int16Array(W).map((_, x) => top(x));
  const mat = (x) => (x >= 62 * TILE && x < 87 * TILE ? 'bridge' : x >= 130 * TILE && x < 142 * TILE ? 'wood' : x >= 126 * TILE ? 'ashlar' : x >= 100 * TILE && x < 103 * TILE ? 'steps' : 'earth');

  // ============ back layer
  // forest: trunks and bare crowns behind the track
  const trees = [[40, 5, 70, 9], [150, 2, 96, 12], [236, 7, 60, 8], [300, 3, 84, 10], [352, 9, 52, 7], [628, 4, 78, 10], [700, 6, 58, 8], [792, 8, 90, 11], [890, 2, 66, 8], [960, 5, 50, 7], [1420, 3, 72, 9], [1500, 6, 96, 11], [1590, 8, 60, 8], [2030, 4, 64, 8]];
  for (const [x, s, h, w] of trees) deadTree(back, x, tcache[x] + 4, { seed: s * 31 + x, h, w, depth: 5, lean: (hash(x, 3) - 0.5) * 0.24 });
  for (let x = 0; x < 62 * TILE; x += 38) if (hash(x, 8) > 0.35) bush(back, x + hash(x, 2) * 20, tcache[Math.min(W - 1, x + 10)] + 2, 26 + hash(x, 5) * 18, x + 3);
  for (let x = 88 * TILE; x < 100 * TILE; x += 44) bush(back, x, tcache[x + 10] + 2, 30, x + 3);
  // graveyard
  fence(back, 13 * TILE, 43 * TILE, 256);
  const stones = [[224, 0], [250, 1], [280, 3], [304, 0], [372, 2], [528, 1], [588, 0], [612, 3], [636, 1], [664, 0], [196, 3]];
  stones.forEach(([x, k], i) => gravestone(back, x, 257, k, i * 13 + 5));
  mausoleum(back, 25 * TILE - 8, 256);
  sarcophagus(back, 21 * TILE, 256); sarcophagus(back, 34 * TILE, 256);
  // signpost at the start
  for (let j = 0; j < 30; j++) { back.px(40, 256 - j, E.wood[2]); back.px(41, 256 - j, E.wood[4]); back.px(42, 256 - j, E.wood[1]); }
  for (let j = 0; j < 11; j++) for (let i = 0; i < 44 + (j > 2 && j < 8 ? 4 - Math.abs(j - 5) : 0); i++) back.px(22 + i, 222 + j, idx(E.wood, j === 0 ? 5 : j === 10 ? 1 : 3 + (hash(i >> 2, j, 2) > 0.7 ? 1 : 0) - (i % 15 === 14 ? 2 : 0)));
  // bridgehead pillars
  for (const px of [58 * TILE, 88 * TILE + 8]) { blocks(back, px, 224 - 52, 14, 52, S, { bh: 8, bw: 14, base: 4, seed: px }); for (let j = 0; j < 4; j++) for (let i = -2 - (j < 2 ? 1 : 0); i < 16 + (j < 2 ? 1 : 0); i++) back.px(px + i, 224 - 56 + j, idx(S, j === 0 ? 7 : 5 - j + 1)); for (let j = 0; j < 7; j++) for (let i = -j; i <= j; i++) back.px(px + 7 + i, 224 - 63 + j, idx(S, i > 0 ? 5 : 3)); }
  // bridge: parapet behind the deck, arches and piers below, the ravine walls
  const bx0 = 62 * TILE, bx1 = 87 * TILE, deck = 224;
  for (let x = bx0; x < bx1; x++) { if (x >= 72 * TILE - 6 && x < 75 * TILE + 5) continue; const brk = Math.min(Math.abs(x - (72 * TILE - 6)), Math.abs(x - (75 * TILE + 5))); const ph = 14 - (brk < 10 ? Math.round((10 - brk) * (0.6 + hash(x, 4))) : 0); for (let j = 0; j < ph; j++) back.px(x, deck - 1 - j, idx(S, j === ph - 1 ? 5 : j === ph - 2 ? 4 : (x % 20 < 2 ? 1 : 3 - (j < 2 ? 1 : 0) + (hash(x >> 3, j >> 2, 7) > 0.8 ? 1 : 0)))); if (x % 40 === 10 && brk > 12) for (let j = 0; j < 6; j++) for (let i = -2; i <= 2; i++) back.px(x + i, deck - 15 - j, idx(S, 4 + (i > 0 ? 1 : -1) + (j === 5 ? 2 : 0))); }
  for (const [ax0, ax1] of [[64 * TILE, 72 * TILE - 8], [75 * TILE + 8, 85 * TILE]]) { const cx = (ax0 + ax1) / 2, w = ax1 - ax0; blocks(back, ax0 - 4, deck + 16, w + 8, 70, S, { bh: 8, bw: 16, base: 2, seed: ax0, gy: 0, mask: (x, y) => { const dx = (x - cx) / (w / 2), yy = deck + 16 + 52 - Math.sqrt(Math.max(0, 1 - dx * dx)) * 46; return y < yy; }, shade: (x, y) => (y > deck + 40 ? -1 : 0) }); }
  // ravine: rock walls falling away under the bridgeheads, mist pooling at the bottom
  for (let x = 60 * TILE; x < 89 * TILE; x++) for (let y = deck + 16; y < H; y++) { if (back.a(x, y)) continue; const dl = x - 64 * TILE, dr = 85 * TILE - x, wall = Math.min(dl, dr) - (y - deck) * 0.22 + vnoise(x * 0.08, y * 0.1, 3) * 16; if (wall < 0) back.px(x, y, idx(S, 2 + (vnoise(x * 0.2, y * 0.07, 9) > 0.62 ? 1 : 0) - (vnoise(x * 0.12, y * 0.2, 5) > 0.6 ? 1 : 0) - (y > H - 30 ? 1 : 0))); }
  // chapel ruin on the terrace: three standing fragments, ledges where the floors were
  const ty = 176;
  ruinWall(back, 106 * TILE + 4, 54, ty, 88, 21, [108 * TILE + 46, ty - 30, 30, 64]);
  ruinWall(back, 112 * TILE + 6, 20, ty, 84, 33, [114 * TILE + 40, ty - 34, 34, 86]);
  ruinWall(back, 118 * TILE + 2, 70, ty, 76, 45, [119 * TILE + 40, ty - 26, 26, 50]);
  ledge(back, 108 * TILE - 2, 111 * TILE + 2, 8 * TILE); ledge(back, 113 * TILE - 2, 117 * TILE + 2, 6 * TILE); ledge(back, 119 * TILE - 2, 122 * TILE + 2, 8 * TILE);
  for (const [x, k, s] of [[1670, 1, 3], [1990, 0, 8], [1716, 3, 5]]) gravestone(back, x, ty + 1, k, s);
  // moat under the drawbridge
  for (let x = 130 * TILE; x < 142 * TILE; x++) for (let y = ty + 16; y < H; y++) { const d = y - (ty + 70); back.px(x, y, d < 0 ? 0 : idx(E.water, 1 + ((x + Math.round(Math.sin(y * 0.9) * 3)) % 23 < 7 - d * 0.2 ? 1 : 0) + (d < 2 ? 1 : 0))); }
  blocks(back, 130 * TILE, ty + 16, 12 * TILE, 54, S, { bh: 8, bw: 18, base: 1, seed: 14, gy: 0, mask: (x, y) => !back.a(x, y) });
  // gatehouse: curtain wall, drum tower, the great arch
  const gx = 142 * TILE, acx = 155 * TILE, aw = 124, ah = 148, towerX = gx + 8, towerW = 72;
  ashlar(back, gx, 0, W - gx, ty, S, { base: 3, seed: 9, gy: 0, shade: (x, y) => (y < 30 ? -1 : 0) + (y > ty - 18 ? -1 : 0) + (x < gx + 3 ? 2 : 0), mask: (x, y) => !inArch(x, y, acx, ty, aw, ah) });
  blocks(back, towerX, 0, towerW, ty, S, { bh: 8, bw: 16, base: 4, seed: 12, gy: 0, shade: (x, y) => { const u = (x - towerX + 0.5) / towerW; return (u < 0.08 ? -3 : u < 0.2 ? -2 : u < 0.36 ? -1 : u < 0.66 ? 0 : u < 0.88 ? 1 : -1) + (y < 30 ? -1 : 0); } });
  for (const yy of [44, 104]) for (let j = 0; j < 5; j++) for (let i = -2; i < towerW + 2; i++) { const u = (i + 0.5) / towerW; back.px(towerX + i, yy + j, idx(S, (j === 0 ? 5 : j === 4 ? 1 : 4 - (j >> 1)) + (u < 0.2 ? -2 : u > 0.6 && u < 0.9 ? 1 : 0))); }
  for (const yy of [64, 126]) for (let j = 0; j < 14; j++) for (let i = 0; i < 3; i++) back.px(towerX + 46 + i, yy + j, idx(S, i === 2 || j === 0 ? 1 : 0)); // arrow loops
  // arch: stepped orders of voussoirs, the dark of the passage, portcullis teeth
  for (let y = 0; y < ty; y++) for (let x = acx - aw / 2 - 16; x < acx + aw / 2 + 16; x++) {
    if (inArch(x, y, acx, ty, aw, ah)) { const dep = clamp((ty - y) / ah), n = (x - acx) / (aw / 2); back.px(x, y, idx(S, dep > 0.7 || Math.abs(n) > 0.86 ? 0 : (bayer(x, y) < 0.3 - Math.abs(n) * 0.3 ? 1 : 0))); continue; }
    const o1 = inArch(x, y, acx, ty, aw + 12, ah + 8), o2 = inArch(x, y, acx, ty, aw + 26, ah + 17);
    if (o1) { const a = Math.atan2(ty - ah * 0.45 - y, x - acx); back.px(x, y, idx(S, 6 - (Math.floor((a + 4) * 7) % 2 ? 0 : 1) - (Math.abs(((a + 4) * 7) % 1 - 0.5) > 0.44 ? 3 : 0) + (x > acx ? 0 : -1))); }
    else if (o2) { const a = Math.atan2(ty - ah * 0.45 - y, x - acx); back.px(x, y, idx(S, 4 - (Math.abs(((a + 4) * 5) % 1 - 0.5) > 0.45 ? 2 : 0) + (x > acx ? 1 : -1))); }
  }
  const I = E.iron;
  for (let x = acx - aw / 2 + 5; x < acx + aw / 2 - 4; x += 9) for (let y = ty - ah; y < ty - ah + 62; y++) if (inArch(x, y, acx, ty, aw, ah)) { back.px(x, y, I[3]); back.px(x + 1, y, I[1]); if (y > ty - ah + 56) { back.px(x - 1, y - 2, I[2]); back.px(x + 2, y - 2, I[2]); } }
  for (const yy of [ty - ah + 30, ty - ah + 48]) for (let x = acx - aw / 2; x < acx + aw / 2; x++) if (inArch(x, yy, acx, ty, aw, ah)) { back.px(x, yy, I[4]); back.px(x, yy + 1, I[1]); }
  // banners either side of the arch
  for (const bxx of [acx - aw / 2 - 34, acx + aw / 2 + 20]) for (let j = 0; j < 58; j++) { const ww = 14, sway = Math.round(Math.sin(j * 0.16) * 1.2); for (let i = 0; i < ww; i++) { if (j > 50 && Math.abs(i - ww / 2 + 0.5) < (j - 50) * 0.9) continue; back.px(bxx + i + sway, 30 + j, idx(E.carpet, 2 + (i > 9 ? 1 : i < 3 ? -1 : 0) + (Math.sin(j * 0.5 + i * 0.4) > 0.5 ? 1 : 0) - (i === 0 || i === ww - 1 ? 1 : 0))); } if (j === 20 || j === 24) for (let i = 4; i < 10; i++) back.px(bxx + i + sway, 30 + j, E.gold[3]); if (j > 20 && j < 24) { back.px(bxx + 4 + sway, 30 + j, E.gold[3]); back.px(bxx + 9 + sway, 30 + j, E.gold[2]); } for (let i = -2; i < ww + 2; i++) if (j < 2) back.px(bxx + i, 28 + j, I[4 - j * 2]); }
  // far chain of the drawbridge
  const chain = (img, x0, y0, x1, y1, R) => { const n = Math.hypot(x1 - x0, y1 - y0) | 0; for (let i = 0; i < n; i++) { const t = i / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * 9; img.px(x, y, R[i % 4 < 2 ? 4 : 2]); if (i % 4 === 0) img.px(x, y + 1, R[1]); } };
  chain(back, 131 * TILE, ty - 2, gx + 10, 58, I);

  // ============ tiles
  earth(tiles, 0, 0, W, H, { mask: (x, y) => sp(x, y) && mat(x) === 'earth', topAt: (x) => tcache[x] });
  blocks(tiles, 62 * TILE, 0, 25 * TILE, H, S, { bh: 8, bw: 18, base: 3, seed: 2, gy: 0, mask: (x, y) => sp(x, y) && mat(x) === 'bridge', shade: (x, y) => (y > deck + 20 ? -1 : 0) });
  ashlar(tiles, 126 * TILE, 0, W, H, S, { base: 2, seed: 4, gy: 0, mask: (x, y) => sp(x, y) && mat(x) === 'ashlar' && y >= ty, shade: (x, y) => (y > ty + 40 ? -1 : 0) });
  for (let tx = 100; tx < 103; tx++) { for (let tyy = 0; tyy < room.h; tyy++) { const t = room.at(tx, tyy); if (t === T.UP) stairTile(tiles, tx * TILE, tyy * TILE, 1, S, 4); else if (t === T.SOLID) blocks(tiles, tx * TILE, tyy * TILE, TILE, TILE, S, { bh: 8, bw: 16, base: 2, seed: 6, gy: 0 }); } }
  for (let tx = 44; tx < 46; tx++) for (let tyy = 0; tyy < room.h; tyy++) if (room.at(tx, tyy) === T.UP) { /* earth slope: already filled by mask */ }
  // drawbridge deck: planks end-on, iron straps
  for (let x = 130 * TILE; x < 142 * TILE; x++) for (let j = 0; j < 16; j++) { const y = ty + j, pl = (x - 130 * TILE) % 12; tiles.px(x, y, j < 7 ? idx(E.wood, j === 0 ? 5 : j === 6 ? 1 : pl === 11 ? 1 : 3 + (hash((x / 12) | 0, 3) > 0.5 ? 1 : 0) - (j > 3 ? 1 : 0)) : j < 11 ? idx(E.wood, (x % 48 < 6 ? 3 : 2) - (j === 10 ? 1 : 0)) : 0); if ((x - 130 * TILE) % 64 < 3 && j < 11) tiles.px(x, y, E.iron[j === 0 ? 5 : 3]); }
  // walking surfaces
  for (let x = 0; x < W; x++) { const y = tcache[x], m = mat(x); if (y >= H) continue;
    if (m === 'bridge') { for (let j = 0; j < 4; j++) tiles.px(x, y + j, idx(S, j === 0 ? 6 : j === 1 ? 5 : j === 3 ? 1 : 4 - (x % 14 === 13 ? 2 : 0))); }
    else if (m === 'ashlar') { for (let j = 0; j < 5; j++) tiles.px(x, y + j, idx(S, j === 0 ? 7 : j === 1 ? 5 : j === 4 ? 1 : 4 - (x % 24 === 23 ? 3 : 0))); } }
  // earth: grass with a worn track of cobbles through it
  let runStart = -1; for (let x = 0; x <= W; x++) { const on = x < W && mat(x) === 'earth' && tcache[x] < H; if (on && runStart < 0) runStart = x; if (!on && runStart >= 0) { grassTop(tiles, runStart, x, 0, { seed: 5 }); runStart = -1; } }
  // (grassTop draws along a flat y; redo per column so it follows the slope)
  for (let x = 0; x < W; x++) if (mat(x) === 'earth' && tcache[x] < H) { for (let j = -6; j < 6; j++) if (tiles.a(x, j)) tiles.px(x, j, 0); }
  for (let x = 0; x < W; x++) { if (mat(x) !== 'earth' || tcache[x] >= H) continue; const y = tcache[x], worn = vnoise(x * 0.02, 1, 4) > 0.55; const one = new Img(1, 14); grassTop(one, 0, 1, 7, { seed: 5 + x * 0 }); 
    const n = vnoise(x * 0.3, 0, 5), drip = 2 + Math.floor(n * 3) + (hash(x, 5) > 0.8 ? 2 : 0);
    if (worn) { const cw = 7, k = Math.floor(x / cw), l = x % cw, t = 3 + Math.floor(hash(k, 31) * 3); for (let j = 0; j < 5; j++) tiles.px(x, y + j, idx(S, l === cw - 1 || j === 4 ? t - 2 : j === 0 ? t + 1 : t - (j > 2 ? 1 : 0))); if (hash(x, 6) > 0.86) tiles.px(x, y - 1, E.grass[4]); }
    else { for (let j = 0; j < drip; j++) tiles.px(x, y + j, idx(E.grass, j === 0 ? 4 : j === 1 ? 3 : j < drip - 1 ? 2 : 1)); } }
  // exposed sides of solid ground take a lit or shaded edge
  for (let y = 0; y < H; y++) for (let x = 1; x < W - 1; x++) { if (!tiles.a(x, y)) continue; const m = mat(x); if (m === 'wood') continue; if (!sp(x + 1, y) && sp(x, y) && room.at((x + 1) >> 4, y >> 4) === T.AIR) tiles.px(x, y, m === 'earth' ? E.earth[4] : S[4]); else if (!sp(x - 1, y) && sp(x, y) && room.at((x - 1) >> 4, y >> 4) === T.AIR) tiles.px(x, y, m === 'earth' ? E.earth[0] : S[1]); }
  // underside of the bridge deck
  for (let x = bx0; x < bx1; x++) { const y = deck + 15; if (sp(x, y) && !sp(x, y + 1)) { tiles.px(x, y, S[0]); tiles.px(x, y - 1, S[1]); } }

  // ============ front layer: grass in front of the boots, the near jamb of the gate, the near chain
  for (let x = 0; x < W; x++) { if (mat(x) !== 'earth' || tcache[x] >= H) continue; const y = tcache[x], worn = vnoise(x * 0.02, 1, 4) > 0.55; if (worn) continue; if (hash(x, 12) > 0.5) { const hgt = 1 + Math.floor(hash(x, 13) * 4) + (vnoise(x * 0.06, 2, 6) > 0.62 ? 3 : 0); for (let j = 1; j <= hgt; j++) front.px(x + (j > 3 && hash(x, 14) > 0.5 ? 1 : 0), y - j + 1, idx(E.grass, j === hgt ? 5 : j > hgt - 2 ? 4 : 3)); } }
  const jx = 160 * TILE - 10;
  ashlar(front, jx, 0, W - jx, ty, S, { base: 3, seed: 9, gy: 0, shade: (x, y) => (x < jx + 3 ? 2 : x < jx + 10 ? 1 : 0) + (y < 30 ? -1 : 0) });
  for (let y = 0; y < ty; y++) { front.px(jx, y, S[6]); }
  chain(front, 131 * TILE + 6, ty - 1, gx + 30, 50, I);
  return { back, tiles, front };
}
