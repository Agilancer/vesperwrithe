// Rooms: collision queries, the camera, and the layered draw (sky and parallax, back wall, tiles, front).
import { ROOMS, TILE, T } from './rooms.js';
import './castle.js';
import { ART, draw } from './assets.js';
import { G, clamp } from './state.js';

export const tile = (px, py) => G.room.at(Math.floor(px / TILE), Math.floor(py / TILE));
export const solid = (px, py) => tile(px, py) === T.SOLID;
// the walking surface under x, searching from y0 down to y1. Platforms count only when asked for.
export function floorAt(x, y0, y1, plats = true) {
  const tx = Math.floor(x / TILE), lx = x - tx * TILE;
  for (let ty = Math.floor(y0 / TILE); ty <= Math.floor(y1 / TILE); ty++) {
    const t = G.room.at(tx, ty); let s = null;
    if (t === T.SOLID) s = ty * TILE; else if (t === T.UP) s = ty * TILE + TILE - lx; else if (t === T.DOWN) s = ty * TILE + lx; else if (t === T.PLAT && plats) s = ty * TILE;
    if (s !== null && s >= y0 - 0.01 && s <= y1 + 0.01) return s;
    if (s !== null && t !== T.PLAT && s < y0 && ty * TILE + TILE > y0) return s; // already inside a block: its top
  }
  return null;
}
// is a body (feet at x,y; half-width hw; height h) pressed into a wall? the lowest `step` px are left out so ramps work
export function wallAt(x, y, hw, h, step = 14) {
  for (let yy = y - h + 1; yy <= y - step; yy += 8) if (solid(x - hw, yy) || solid(x + hw, yy)) return true;
  return solid(x - hw, y - step) || solid(x + hw, y - step);
}

export function enterRoom(id) { G.roomId = id; G.room = ROOMS[id]; if (G.room.gen) G.room.at(0, 0); G.rw = G.room.w * TILE; G.rh = G.room.h * TILE; G.art = G.room.gen ? composeRoom(G.room) : ART.rooms[id]; }

// ---- rooms of the castle, painted when he walks in from the area's baked tileset (tools/art/tiles.mjs): the back wall
// and its furnishings on one layer, the masonry he stands on with its lit edges on the next, in strips no wider than
// 1024 px, on canvases that are handed back and used again so a phone never piles them up.
const pool = [], used = [], pats = {};
const canvasFor = (w, h) => { const c = pool.pop() || document.createElement('canvas'); c.width = w; c.height = h; used.push(c); return c; };
function patternOf(atlas, name) {
  const key = atlas + ':' + name; if (pats[key]) return pats[key]; const a = ART.atlases[atlas], f = a && a.frames[name]; if (!f) return null;
  const c = document.createElement('canvas'); c.width = f.w; c.height = f.h; c.getContext('2d').drawImage(a.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
  return (pats[key] = c.getContext('2d').createPattern(c, 'repeat'));
}
export const themeMeta = (th) => { const a = ART.atlases['tiles_' + th]; return (a && a.meta) || a || {}; };
export function composeRoom(r) {
  while (used.length) pool.push(used.pop());
  const W = r.w, H = r.h, pw = W * TILE, ph = H * TILE, at = 'tiles_' + r.theme, A = ART.atlases[at], save = G.save;
  const has = (n) => A && A.frames[n];
  const gate = (b) => b && save && save.abil[b];
  const locked = new Set(); for (const b of r.bars || []) if (b.kind === 'fake' && !gate(b.needs)) for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) locked.add(y * W + x);
  const broken = r.crack && save && save.broken && save.broken[r.id];
  const S = (x, y) => { if (x < 0 || x >= W || y < 0 || y >= H) return true; const i = y * W + x, m = r.bm[i]; if (m === 2) return locked.has(i); if (m === 1 || m === 3) return false; if (m === 4 && broken) return false; return r.g[i] === T.SOLID; };
  const Sx = (x, y) => S(x, y) || (x >= 0 && x < W && y >= 0 && y < H && (r.g[y * W + x] === T.UP || r.g[y * W + x] === T.DOWN));
  const out = { w: pw, h: ph, layers: { back: [], tiles: [], front: [] }, img: { back: [], tiles: [], front: [] }, lights: [], gen: true };
  for (let sx = 0; sx < pw; sx += 1024) {
    const sw = Math.min(1024, pw - sx), bc = canvasFor(sw, ph), tc = canvasFor(sw, ph), b = bc.getContext('2d'), t = tc.getContext('2d');
    b.imageSmoothingEnabled = t.imageSmoothingEnabled = false;
    // the back wall
    const bp = patternOf(at, 'back'); b.fillStyle = bp || '#1a1730'; b.fillRect(0, 0, sw, ph);
    // columns and furnishings, only where they stand clear of the masonry
    const clear = (x0, y0, x1, y1) => { for (let y = Math.floor(y0 / TILE); y <= Math.floor((y1 - 1) / TILE); y++) for (let x = Math.floor(x0 / TILE); x <= Math.floor((x1 - 1) / TILE); x++) if (S(x, y)) return false; return true; };
    const taken = [];
    for (const f of r.feats || []) {
      if (f.k === 'col') { if (!has('col') || !clear(f.x - 16, f.y0, f.x + 16, f.y1)) continue; if (f.x + 16 < sx || f.x - 16 > sx + sw) continue;
        const x = f.x - 16 - sx; for (let y = f.y0 + 16; y < f.y1 - 16; y += 16) draw(b, at, 'col', x, y); draw(b, at, 'colTop', x, f.y0); draw(b, at, 'colBase', x, f.y1 - 16); taken.push([f.x - 18, f.x + 18, f.y1]); continue; }
      const fr = has(f.k); if (!fr) continue;
      const x0 = f.x - fr.ox, x1 = x0 + fr.w; if (!clear(x0, f.y - fr.oy, x1, f.y) || taken.some(([a, c, y]) => y === f.y && a < x1 && c > x0)) continue;
      taken.push([x0, x1, f.y]); if (x1 >= sx && x0 <= sx + sw) draw(b, at, f.k, f.x - sx, f.y);
    }
    // the masonry: the fill texture over every solid cell, then its exposed edges and corners
    const tp = patternOf(at, 'fill'); t.fillStyle = tp || '#45486e';
    const cx0 = Math.floor(sx / TILE), cx1 = Math.min(W - 1, Math.floor((sx + sw - 1) / TILE));
    for (let y = 0; y < H; y++) for (let x = cx0; x <= cx1; x++) {
      const g = r.g[y * W + x], X = x * TILE - sx, Y = y * TILE;
      if (r.bm[y * W + x] === 4 && !broken) { if (has('crack')) draw(t, at, 'crack', X, Y); else t.fillRect(X, Y, TILE, TILE); continue; }
      if (S(x, y)) {
        t.fillRect(X, Y, TILE, TILE);
        const n = !Sx(x, y - 1), s = !Sx(x, y + 1), w = !Sx(x - 1, y), e = !Sx(x + 1, y);
        if (n) draw(t, at, 'eN', X, Y); if (s) draw(t, at, 'eS', X, Y); if (w) draw(t, at, 'eW', X, Y); if (e) draw(t, at, 'eE', X, Y);
        if (n && w) draw(t, at, 'cNW', X, Y); if (n && e) draw(t, at, 'cNE', X, Y); if (s && w) draw(t, at, 'cSW', X, Y); if (s && e) draw(t, at, 'cSE', X, Y);
      } else if (g === T.PLAT && !r.bm[y * W + x]) {
        const l = r.at(x - 1, y) === T.PLAT, rr = r.at(x + 1, y) === T.PLAT;
        if (has('pm')) draw(t, at, l && rr ? 'pm' : l ? 'pr' : rr ? 'pl' : 'p1', X, Y); else { t.fillStyle = '#8f98b5'; t.fillRect(X, Y, TILE, 3); t.fillStyle = tp || '#45486e'; }
      } else if (g === T.UP || g === T.DOWN) {
        if (has('up')) draw(t, at, g === T.UP ? 'up' : 'dn', X, Y); else for (let i = 0; i < TILE; i++) { const h = g === T.UP ? i + 1 : TILE - i; t.fillRect(X + i, Y + TILE - h, 1, h); }
      }
    }
    // doorways: an arch over each, at the inner face of its wall
    for (const d of r.doors) { const west = d.x <= 0, fl = d.y + d.h, inner = r.inner;   // a shaft's walls stand in from the room's ends (src/castle.js)
      const x = west ? (inner ? inner[0] * TILE : TILE) - 16 : (inner ? inner[1] * TILE : (W - 1) * TILE) + 16; if (has(west ? 'doorW' : 'doorE')) draw(t, at, west ? 'doorW' : 'doorE', x - sx, fl); }
    out.layers.back.push('c'); out.layers.tiles.push('c'); out.img.back.push(bc); out.img.tiles.push(tc);
  }
  return out;
}
// clear part of a room's painted masonry (a cracked floor broken by a plunge)
export function eraseTiles(x0, y0, x1, y1) { const a = G.art; if (!a || !a.gen) return; for (let i = 0; i < a.img.tiles.length; i++) { const c = a.img.tiles[i].getContext('2d'); c.clearRect(x0 * TILE - i * 1024, y0 * TILE, (x1 - x0 + 1) * TILE, (y1 - y0 + 1) * TILE); } }
export function camera(snap = false) {
  const p = G.player, tx = clamp(p.x + p.face * 26 - G.ww / 2, 0, Math.max(0, G.rw - G.ww)), ty = clamp(p.y - G.wh * 0.66, 0, Math.max(0, G.rh - G.wh));
  if (snap) { G.cam.x = tx; G.cam.y = ty; } else { G.cam.x += (tx - G.cam.x) * 0.12; if (Math.abs(tx - G.cam.x) < 0.5) G.cam.x = tx; G.cam.y += (ty - G.cam.y) * (p.onGround ? 0.1 : 0.16); }
}

const tileX = (ctx, s, x, y) => { const w = s.w; let sx = ((Math.round(x) % w) + w) % w - w; for (; sx < G.ww; sx += w) ctx.drawImage(s.img, sx, Math.round(y)); };
export function drawSky(ctx, cx, cy) {
  const S = ART.sky, th = G.room.theme, t = G.tick;
  if (th === 'road') {
    const lift = (G.rh - G.wh - cy); // how far above the bottom of the room the camera sits
    for (let x = 0; x < G.ww; x += S.night.w) ctx.drawImage(S.night.img, x, 0);
    // the far layer keeps clear of the moon (streaks above it, a shelf below); the near bank sits behind the castle
    tileX(ctx, S.clouds2, -cx * 0.03 - t * 0.02, 4 + lift * 0.03);
    tileX(ctx, S.clouds, -cx * 0.05 - t * 0.045, 118 + lift * 0.05);
    // The castle rides with the mountains and is anchored to the moon (x 401 in the sky image), not to the screen: its
    // towers stay WEST of the moon from the first step of the road to the gate, so the rim painted on their east
    // edges always faces the light.
    tileX(ctx, S.mountains, -cx * 0.05, G.wh - 150 + lift * 0.08);
    // Seen from the road the castle is far off; by the bridge he is under its walls, so the far view of it sinks away behind the firs.
    const sink = clamp((cx - 1500) / 520, 0, 1) * 170; if (sink < 170) ctx.drawImage(S.castle.img, Math.round(200 - cx * 0.05), Math.round(G.wh - 262 + lift * 0.1 + sink));
    tileX(ctx, S.firs_far, -cx * 0.2, G.wh - 132 + lift * 0.2);
    tileX(ctx, S.firs_near, -cx * 0.42, G.wh - 118 + lift * 0.42);
  } else if (G.room.gen) {
    const m = themeMeta(th);
    if (m.outdoor) { ctx.drawImage(S.night.img, 0, 0); for (let x = S.night.w; x < G.ww; x += S.night.w) ctx.drawImage(S.night.img, x, 0); tileX(ctx, S.clouds2, -cx * 0.03 - t * 0.02, 4); tileX(ctx, S.mountains, -cx * 0.05, G.wh - 120); }
    else { ctx.fillStyle = m.fog || '#04030c'; ctx.fillRect(0, 0, G.ww, G.wh); }
  } else {
    const n = S.nave; tileX(ctx, n, -cx * 0.6, -cy * 0.8 - 14);
  }
}
export function drawLayer(ctx, k, cx, cy) {
  const im = G.art.img[k]; for (let i = 0; i < G.art.layers[k].length; i++) { if (!im[i]) continue; const x = i * 1024 - cx; if (x > G.ww || x + im[i].width < 0) continue; ctx.drawImage(im[i], Math.round(x), Math.round(-cy)); }
}
