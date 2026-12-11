// The Grand Entrance, painted: a two-storey gothic hall. A near arcade opens onto a deeper, colder nave
// (its own parallax layer); candle-warm stone in front, moon-blue stone and glass behind.
import { Img, C, clamp, lerp, hash, vnoise, bayer, rng } from './px.mjs';
import { ENV as E } from './palette.mjs';
import { blocks, ashlar, column, inArch, stairTile } from './env.mjs';
import { solidPx } from './road.mjs';
import { T, TILE } from '../../src/rooms.js';

const idx = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
const Hh = E.hall, D = E.deep, I = E.iron, G = E.gold;

// stained glass lancet: leaded diamonds, a coloured border, a rose in the head
export function lancet(img, cx, yb, w, h, o = {}) {
  const R = o.frame || Hh, fb = o.fbase ?? 5, k = 1.05;
  for (let y = yb - h - 6; y <= yb + 3; y++) for (let x = cx - w / 2 - 6; x <= cx + w / 2 + 6; x++) {
    const inner = inArch(x, y, cx, yb, w, h, k), frame = inArch(x, y, cx, yb + 3, w + 10, h + 8, k);
    if (inner) {
      const u = (x - cx) / (w / 2), v = (yb - y) / h, edge = !inArch(x - 3, y, cx, yb, w, h, k) || !inArch(x + 3, y, cx, yb, w, h, k) || !inArch(x, y - 3, cx, yb, w, h, k) || yb - y < 3;
      const lead = ((x + y) % 8 === 0) || ((x - y + 400) % 8 === 0), mull = Math.abs(x - cx) < 1 && v < 0.62, bar = (yb - y) % 26 === 0;
      const rose = Math.hypot(x - cx, y - (yb - h * 0.7)), inRose = rose < w * 0.24;
      let c;
      if (mull || bar) c = I[1];
      else if (edge) c = idx(o.border || E.glassR, 2 + (v > 0.5 ? 1 : 0) + (lead ? -2 : 0));
      else if (inRose) c = rose < 3 ? E.glassG[4] : idx(Math.floor((Math.atan2(y - (yb - h * 0.7), x - cx) + Math.PI) / (Math.PI / 4)) % 2 ? E.glassG : E.glassR, 3 - (rose > w * 0.24 - 2 ? 2 : 0));
      else if (lead) c = E.glass[0];
      else { const cell = hash(Math.floor((x + y) / 8), Math.floor((x - y + 400) / 8), o.seed || 1); c = idx(cell > 0.86 ? E.glassR : cell > 0.74 ? E.glassG : E.glass, 1 + v * 3.2 + (cell * 7 % 1 > 0.5 ? 1 : 0) - Math.abs(u) * 0.8 + (o.lift || 0)); }
      img.px(x, y, c);
    } else if (frame) { const out = !inArch(x, y, cx, yb + 3, w + 6, h + 5, k); img.px(x, y, idx(R, fb + (out ? -1 : 1) + (x > cx ? 0 : -1) - (((x * 3 + y * 5) % 11) === 0 ? 2 : 0))); }
  }
}

// the deep nave seen through the arcade (tiles horizontally)
export function hallFar(w = 384, h = 480) {
  const img = new Img(w, h);
  blocks(img, 0, 0, w, h, D, { bh: 12, bw: 26, base: 2, seed: 31, rough: 0.3, shade: (x, y) => (y < 90 ? -1 : 0) + (y > 400 ? -1 : 0) });
  for (const cx of [96, 288]) { lancet(img, cx, 372, 54, 250, { frame: D, fbase: 4, seed: cx, lift: 0.4 }); for (let j = 0; j < 4; j++) for (let i = -38; i < 38; i++) img.px(cx + i, 376 + j, idx(D, j === 0 ? 5 : 3 - j + 1)); }
  for (const cx of [0, 192]) { column(img, cx, 60, 420, 16, D, { base: 3, drum: 52 }); column(img, cx + w, 60, 420, 16, D, { base: 3, drum: 52 }); // ribs springing from each shaft
    for (const s of [-1, 1]) for (let t = 0; t < 96; t++) { const a = (t / 96) * Math.PI / 2, x = cx + s * (96 - Math.cos(a) * 96), y = 60 - Math.sin(a) * 52; for (const dx of [0, w]) { img.px(x + dx, y, D[4]); img.px(x + dx, y + 1, D[3]); img.px(x + dx, y + 2, D[1]); } } }
  for (let x = 0; x < w; x++) for (let j = 0; j < 60; j++) { const y = 420 + j; img.px(x, y, idx(D, j === 0 ? 4 : j < 3 ? 3 : 1 - (j > 30 ? 1 : 0) + ((x + j * 3) % 48 < 24 && j < 12 ? 1 : 0))); }
  return img;
}

function chandelier(img, x0, x1, y, topY) {
  const cx = (x0 + x1) / 2, w = x1 - x0;
  for (const sx of [x0 + 6, x1 - 7, cx]) for (let yy = topY; yy < y; yy++) { const t = (yy - topY) / (y - topY), x = lerp(cx + (sx - cx) * 0.12, sx, t); img.px(x, yy, yy % 4 < 2 ? I[4] : I[2]); if (yy % 4 === 0) img.px(x + 1, yy, I[1]); }
  // iron ring: the top is the ledge
  for (let x = x0; x < x1; x++) for (let j = 0; j < 7; j++) { const u = (x - x0) / w; img.px(x, y + j, j === 0 ? idx(G, 4) : j === 1 ? idx(G, 3 - (x % 6 === 0 ? 2 : 0)) : j < 5 ? idx(I, 3 + (u > 0.6 ? 1 : 0) - (j === 4 ? 1 : 0) - ((x - x0) % 12 === 0 ? 2 : 0)) : j === 5 ? I[1] : (x % 4 < 2 ? I[2] : 0)); }
  for (let x = x0 + 4; x < x1 - 2; x += 10) { for (let j = 0; j < 6; j++) { img.px(x, y - 1 - j, C('#e8dcc0')); img.px(x + 1, y - 1 - j, C('#b8a888')); } img.px(x - 1, y - 1, G[3]); img.px(x + 2, y - 1, G[2]); }
  // pendant
  for (let j = 0; j < 8; j++) for (let i = -(4 - (j >> 1)); i <= 4 - (j >> 1); i++) img.px(cx + i, y + 7 + j, idx(G, 3 - (j >> 2) + (i > 0 ? 1 : -1)));
  return Array.from({ length: Math.ceil((w - 6) / 10) }, (_, k) => [x0 + 4 + k * 10 + 1, y - 8]);
}
function banner(img, x, y, h, R = E.carpet) { for (let j = 0; j < h; j++) { const ww = 18; for (let i = 0; i < ww; i++) { if (j > h - 9 && Math.abs(i - ww / 2 + 0.5) < (j - (h - 9)) * 1.05) continue; img.px(x + i, y + j, idx(R, 2 + (i > 12 ? 1 : i < 3 ? -1 : 0) + (Math.sin(j * 0.3 + i * 0.5) > 0.6 ? 1 : 0) - (i === 0 || i === ww - 1 ? 1 : 0))); if (i === 2 || i === ww - 3) img.px(x + i, y + j, idx(G, 2 + (j % 3 === 0 ? 1 : 0))); } } for (let i = -2; i < 20; i++) { img.px(x + i, y - 2, G[4]); img.px(x + i, y - 1, G[2]); }
  // a bell device, for the house of the castle
  const cx = x + 9, cy = y + 26; for (let j = 0; j < 9; j++) for (let i = -(2 + (j >> 1)); i <= 2 + (j >> 1); i++) img.px(cx + i, cy + j, idx(G, 3 + (i > 0 ? 1 : -1))); img.px(cx, cy + 10, G[4]); img.px(cx, cy - 1, G[4]); }

export function paintHall(room) {
  const W = room.w * TILE, H = room.h * TILE, back = new Img(W, H), tiles = new Img(W, H), front = new Img(W, H), lights = [];
  const sp = (x, y) => solidPx(room, x, y), FL = 27 * TILE, GAL = 18 * TILE, SX = 67 * TILE;
  // ============ back: the near wall
  blocks(back, 0, 0, W, H, Hh, { bh: 12, bw: 26, base: 2, seed: 3, rough: 0.35, shade: (x, y) => (y < 70 ? -1 : 0) + (y > FL - 40 && y < FL ? 0 : 0) + (x > SX && y > GAL ? -1 : 0) });
  // ground floor arcade, west of the stair: openings onto the deep nave, with a balustrade
  const bays = [64, 256, 448, 640, 832];
  for (const bx of bays) {
    const cx = bx + 96, aw = 132, ah = 236, yb = FL - 34;
    for (let y = yb - ah - 12; y < yb; y++) for (let x = cx - aw / 2 - 12; x < cx + aw / 2 + 12; x++) {
      if (inArch(x, y, cx, yb, aw, ah, 1.0)) back.px(x, y, 0);
      else if (inArch(x, y, cx, yb, aw + 10, ah + 7, 1.0)) { const a = Math.atan2(yb - ah * 0.5 - y, x - cx); back.px(x, y, idx(Hh, 6 - (Math.abs(((a + 4) * 9) % 1 - 0.5) > 0.42 ? 3 : 0) + (x > cx ? 0 : -1))); }
      else if (inArch(x, y, cx, yb, aw + 22, ah + 15, 1.0)) back.px(x, y, idx(Hh, 4 + (x > cx ? 0 : -1)));
    }
    // balustrade: rail, turned balusters
    for (let x = cx - aw / 2; x < cx + aw / 2; x++) { for (let j = 0; j < 4; j++) back.px(x, yb - 30 + j, idx(Hh, j === 0 ? 7 : j === 3 ? 3 : 5)); const l = (x - (cx - aw / 2)) % 10; if (l < 5) for (let j = 4; j < 30; j++) { const bulge = j > 10 && j < 22 ? 1 : 0; if (l === 0 && !bulge) continue; if (l === 4 && !bulge) continue; back.px(x, yb - 30 + j, idx(Hh, 4 + (l > 2 ? 1 : l < 1 ? -1 : 0) - (j % 9 === 0 ? 2 : 0))); } }
    for (let x = cx - aw / 2 - 6; x < cx + aw / 2 + 6; x++) for (let j = 0; j < 4; j++) back.px(x, yb + j, idx(Hh, j === 0 ? 6 : 4 - j + 1));
  }
  // wainscot and string courses
  for (let x = 0; x < SX; x++) { for (let j = 0; j < 30; j++) { const y = FL - 30 + j; if (!back.a(x, y)) continue; const p = x % 32; back.px(x, y, idx(Hh, j === 0 ? 6 : j === 1 ? 4 : j === 29 ? 1 : (p < 2 || p > 29 ? 1 : (j > 5 && j < 25 && p > 5 && p < 27 ? (j === 6 || p === 6 ? 1 : j === 24 || p === 26 ? 4 : 2) : 3)))); } }
  for (const yy of [150, 60]) for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { if (yy === 150 && x > SX) continue; back.px(x, yy + j, idx(Hh, j === 0 ? 6 : j === 1 ? 5 : j === 5 ? 1 : 3 + (j === 3 && x % 8 < 4 ? -1 : 0))); }
  // triforium: a blind arcade of small arches under the vault
  for (let x = 20; x < W - 20; x += 32) { if (x > SX - 20 && x < SX + 20) continue; const cy = 148, cx = x + 16; if (x > SX) continue; for (let y = 66; y < cy; y++) for (let xx = cx - 13; xx < cx + 13; xx++) { if (inArch(xx, y, cx, cy, 20, 70, 1.0)) back.px(xx, y, idx(Hh, 0 + (bayer(xx, y) < 0.25 && y > cy - 30 ? 1 : 0))); else if (inArch(xx, y, cx, cy, 26, 75, 1.0)) back.px(xx, y, idx(Hh, 5 + (xx > cx ? 0 : -1))); } }
  // piers between the bays, banners on alternate ones
  for (const cx of [32, 224, 416, 608, 800]) { column(back, cx + 32, 66, FL, 22, Hh, { base: 5, drum: 46 }); if (cx % 384 === 32) banner(back, cx + 23, 190, 96); }
  column(back, 16, 66, FL, 14, Hh, { base: 4, drum: 46 });
  // vault ribs sweeping down to the pier heads
  for (const cx of [64, 256, 448, 640, 832]) for (const s of [-1, 1]) for (let t = 0; t < 110; t++) { const a = (t / 110) * Math.PI / 2, x = cx + s * (96 - Math.cos(a) * 96), y = 62 - Math.sin(a) * 34; if (y < 32) continue; back.px(x, y, Hh[6]); back.px(x, y + 1, Hh[4]); back.px(x, y + 2, Hh[1]); }
  // the gallery level, east: great windows of the castle's house colours
  for (const cx of [1150, 1290, 1560, 1700]) lancet(back, cx, GAL - 26, 58, 206, { seed: cx, lift: 0.6 });
  for (const cx of [1220, 1630]) { column(back, cx, 66, GAL, 18, Hh, { base: 5, drum: 46 }); }
  for (const cx of [1080, 1430, 1770]) column(back, cx, 66, GAL, 18, Hh, { base: 5, drum: 46 });
  banner(back, 1421 - 30, 100, 110); banner(back, 1421 + 30, 100, 110);
  for (let x = SX; x < W; x++) for (let j = 0; j < 22; j++) { const y = GAL - 22 + j; const p = x % 32; back.px(x, y, idx(Hh, j === 0 ? 6 : j === 21 ? 1 : (p < 2 ? 1 : j > 3 && j < 18 && p > 5 && p < 27 ? 2 : 3))); }
  // under the gallery: the low undercroft, barred niches, hanging chains
  blocks(back, SX + 96, GAL + 16, W - SX - 96, FL - GAL - 16, Hh, { bh: 12, bw: 24, base: 1, seed: 8, rough: 0.3 });
  for (const cx of [1240, 1400, 1560, 1700]) { for (let y = GAL + 30; y < FL - 14; y++) for (let x = cx - 26; x < cx + 26; x++) { if (inArch(x, y, cx, FL - 14, 40, 84, 0.8)) back.px(x, y, (x - cx + 20) % 8 === 0 ? I[3] : (x - cx + 20) % 8 === 1 ? I[1] : (y - GAL) % 30 === 0 ? I[2] : idx(D, bayer(x, y) < 0.2 ? 1 : 0)); else if (inArch(x, y, cx, FL - 14, 48, 89, 0.8)) back.px(x, y, idx(Hh, 4 + (x > cx ? 0 : -1) - ((x + y) % 9 === 0 ? 2 : 0))); } }
  for (const cx of [1320, 1480, 1640]) for (let j = 0; j < 40 + (cx % 3) * 12; j++) { back.px(cx, GAL + 16 + j, j % 4 < 2 ? I[4] : I[2]); if (j % 4 === 0) back.px(cx + 1, GAL + 16 + j, I[1]); }
  // chandeliers (their rings are the ledges) and the stone ledges
  const plats = [];
  for (let ty = 0; ty < room.h; ty++) { let s = -1; for (let tx = 0; tx <= room.w; tx++) { const p = tx < room.w && room.at(tx, ty) === T.PLAT; if (p && s < 0) s = tx; if (!p && s >= 0) { plats.push([s, tx, ty]); s = -1; } } }
  for (const [x0, x1, ty] of plats) {
    const px0 = x0 * TILE, px1 = x1 * TILE, y = ty * TILE;
    if (ty === 18) { for (let x = px0; x < px1; x++) for (let j = 0; j < 6; j++) tiles.px(x, y + j, (x - px0) % 6 < 2 ? I[j === 0 ? 5 : 3] : j === 0 || j === 5 ? I[j === 0 ? 4 : 1] : 0); continue; } // iron grate over the drop
    if (px0 > SX || ty === 14) { for (let x = px0; x < px1; x++) for (let j = 0; j < 6; j++) tiles.px(x, y + j, idx(Hh, j === 0 ? 7 : j === 1 ? 6 : j === 5 ? 1 : 4 - ((x - px0) % 16 === 15 ? 2 : 0))); for (const cx of [px0 + 3, px1 - 9]) for (let j = 0; j < 8; j++) for (let i = 0; i < 6 - (j >> 1); i++) tiles.px(cx + i + (cx === px0 + 3 ? 0 : j >> 1), y + 6 + j, idx(Hh, 3 - (j > 5 ? 1 : 0) + (i === 0 ? 1 : 0))); continue; }
    for (const l of chandelier(back, px0, px1, y, 32)) lights.push({ x: l[0], y: l[1], k: 'candle' });
  }
  // ============ tiles
  blocks(tiles, 0, 0, W, H, Hh, { bh: 12, bw: 26, base: 3, seed: 5, gy: 0, rough: 0.3, mask: (x, y) => sp(x, y), shade: (x, y) => (y < 32 ? -2 : 0) + (y > FL + 10 ? -1 : 0) });
  for (let tx = 58; tx < 67; tx++) for (let ty = 0; ty < room.h; ty++) if (room.at(tx, ty) === T.UP) { stairTile(tiles, tx * TILE, ty * TILE, 1, Hh, 5); for (let s = 0; s < 4; s++) { const x = tx * TILE + s * 4, y = ty * TILE + 12 - s * 4; for (let i = 0; i < 4; i++) { tiles.px(x + i, y, E.carpet[4]); tiles.px(x + i, y + 1, E.carpet[2]); } tiles.px(x, y + 2, E.carpet[1]); tiles.px(x, y + 3, E.carpet[1]); } }
  // the stair's flank: a carved panel
  for (let y = 0; y < H; y++) for (let x = 58 * TILE; x < 73 * TILE; x++) { if (!sp(x, y) || y >= FL || y <= GAL) continue; const top = (() => { let yy = y; while (yy > 0 && sp(x, yy - 1)) yy--; return yy; })(); const d = y - top; if (d > 5) tiles.px(x, y, idx(Hh, d < 8 ? 5 : (x % 48 < 2 ? 1 : (d - 8) % 24 === 0 ? 1 : (d - 8) % 24 === 1 ? 4 : 2 + ((x % 48 > 6 && x % 48 < 42 && (d - 8) % 24 > 5 && (d - 8) % 24 < 20) ? -1 : 0)))); }
  // floors: polished flags edge-on, then the runner
  const floorTop = (x, y, R, carpet) => { for (let j = 0; j < 6; j++) tiles.px(x, y + j, idx(R, j === 0 ? 7 : j === 1 ? 5 + (Math.floor(x / 16) % 2) : j === 5 ? 1 : (x % 16 === 15 ? 1 : 3 + (Math.floor(x / 16) % 2)))); if (carpet) { tiles.px(x, y, E.carpet[x % 6 === 0 ? 5 : 4]); tiles.px(x, y + 1, E.carpet[3]); tiles.px(x, y + 2, x % 4 < 2 ? G[3] : E.carpet[1]); } };
  for (let x = 0; x < W; x++) { for (let y = 1; y < H; y++) if (sp(x, y) && !sp(x, y - 1) && room.at(x >> 4, (y - 1) >> 4) !== T.SOLID && room.at(x >> 4, y >> 4) === T.SOLID) floorTop(x, y, Hh, (y === FL && x > 20 && x < 58 * TILE) || (y === GAL && x > SX + 8 && x < W - 24 && !(x >= 92 * TILE && x < 96 * TILE))); }
  // gallery slab: cornice and dentils on its underside
  for (let x = SX; x < W - TILE; x++) { if (x >= 92 * TILE && x < 96 * TILE) continue; const y = GAL + 15; if (sp(x, y) && !sp(x, y + 1)) { tiles.px(x, y, Hh[0]); tiles.px(x, y - 1, Hh[2]); tiles.px(x, y - 2, x % 6 < 3 ? Hh[4] : Hh[1]); tiles.px(x, y - 3, x % 6 < 3 ? Hh[5] : Hh[1]); tiles.px(x, y - 4, Hh[5]); } }
  for (let x = 0; x < W; x++) { const y = 31; if (sp(x, y) && !sp(x, y + 1)) { tiles.px(x, y, Hh[0]); tiles.px(x, y - 1, Hh[3]); tiles.px(x, y - 2, x % 8 < 4 ? Hh[4] : Hh[2]); } }
  const y0 = 14 * TILE + 15; for (let x = TILE; x < 13 * TILE; x++) { tiles.px(x, y0, Hh[0]); tiles.px(x, y0 - 1, Hh[2]); tiles.px(x, y0 - 2, x % 6 < 3 ? Hh[4] : Hh[1]); }
  // balcony balustrade (behind the hero)
  for (let x = TILE + 2; x < 13 * TILE - 2; x++) { for (let j = 0; j < 3; j++) back.px(x, 14 * TILE - 22 + j, idx(Hh, j === 0 ? 7 : 5 - j)); const l = (x - TILE) % 8; if (l < 4) for (let j = 3; j < 22; j++) back.px(x, 14 * TILE - 22 + j, idx(Hh, 4 + (l > 1 ? 1 : -1) - (j % 8 === 0 ? 2 : 0))); }
  // ============ front: door jambs the hero passes behind
  for (const [x0, y0d, h] of [[0, 22 * TILE, 5 * TILE], [W - 10, 22 * TILE, 5 * TILE], [W - 10, 12 * TILE, 6 * TILE]]) { blocks(front, x0, y0d - 12, 10, h + 12, Hh, { bh: 12, bw: 12, base: 4, seed: 2 }); for (let y = y0d - 12; y < y0d + h; y++) front.px(x0 === 0 ? 9 : x0, y, Hh[6]); }
  return { back, tiles, front, lights };
}
