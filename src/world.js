// Rooms: collision queries, the camera, and the layered draw (sky and parallax, back wall, tiles, front).
import { ROOMS, TILE, T } from './rooms.js';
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

export function enterRoom(id) { G.roomId = id; G.room = ROOMS[id]; G.rw = G.room.w * TILE; G.rh = G.room.h * TILE; G.art = ART.rooms[id]; }
export function camera(snap = false) {
  const p = G.player, tx = clamp(p.x + p.face * 26 - G.vw / 2, 0, Math.max(0, G.rw - G.vw)), ty = clamp(p.y - G.vh * 0.66, 0, Math.max(0, G.rh - G.vh));
  if (snap) { G.cam.x = tx; G.cam.y = ty; } else { G.cam.x += (tx - G.cam.x) * 0.12; if (Math.abs(tx - G.cam.x) < 0.5) G.cam.x = tx; G.cam.y += (ty - G.cam.y) * (p.onGround ? 0.1 : 0.16); }
}

const tileX = (ctx, s, x, y) => { const w = s.w; let sx = ((Math.round(x) % w) + w) % w - w; for (; sx < G.vw; sx += w) ctx.drawImage(s.img, sx, Math.round(y)); };
export function drawSky(ctx, cx, cy) {
  const S = ART.sky, th = G.room.theme, t = G.tick;
  if (th === 'road') {
    const lift = (G.rh - G.vh - cy); // how far above the bottom of the room the camera sits
    ctx.drawImage(S.night.img, 0, 0); if (G.vw > 512) ctx.drawImage(S.night.img, 512, 0);
    // the far layer keeps clear of the moon (streaks above it, a shelf below); the near bank sits behind the castle
    tileX(ctx, S.clouds2, -cx * 0.03 - t * 0.02, 4 + lift * 0.03);
    tileX(ctx, S.clouds, -cx * 0.05 - t * 0.045, 118 + lift * 0.05);
    // The castle rides with the mountains and is anchored to the moon (x 401 in the sky image), not to the screen: its
    // towers stay WEST of the moon from the first step of the road to the gate, so the rim painted on their east
    // edges always faces the light.
    tileX(ctx, S.mountains, -cx * 0.05, G.vh - 150 + lift * 0.08);
    // Seen from the road the castle is far off; by the bridge he is under its walls, so the far view of it sinks away behind the firs.
    const sink = clamp((cx - 1500) / 520, 0, 1) * 170; if (sink < 170) ctx.drawImage(S.castle.img, Math.round(200 - cx * 0.05), Math.round(G.vh - 262 + lift * 0.1 + sink));
    tileX(ctx, S.firs_far, -cx * 0.2, G.vh - 132 + lift * 0.2);
    tileX(ctx, S.firs_near, -cx * 0.42, G.vh - 118 + lift * 0.42);
  } else {
    const n = S.nave; tileX(ctx, n, -cx * 0.6, -cy * 0.8 - 14);
  }
}
export function drawLayer(ctx, k, cx, cy) {
  const im = G.art.img[k]; for (let i = 0; i < G.art.layers[k].length; i++) { if (!im[i]) continue; const x = i * 1024 - cx; if (x > G.vw || x + im[i].width < 0) continue; ctx.drawImage(im[i], Math.round(x), Math.round(-cy)); }
}
