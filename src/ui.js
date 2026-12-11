// HUD, banners, the pause book (status, arms, the castle map), all drawn on the pixel canvas with the game's own type.
import { ART, draw } from './assets.js';
import { G, WEAPONS, xpFor, storeSave, clamp } from './state.js';
import { text, textW } from './font.js';
import { held, pressed, label } from './input.js';
import { atkPower } from './player.js';
import { ROOMS, TILE } from './rooms.js';
import { sfx } from './audio.js';

const INK = '#140d1f', PANEL = '#0e0a18', GOLD = ['#5a3510', '#9a6417', '#d69d2e', '#f7d564'], MOON = '#f1f8f6', DIM = '#8f98b5';
function frameBox(ctx, x, y, w, h, fill = PANEL) {
  ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, w + 2, h + 2); ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = GOLD[1]; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + h - 1, w, 1); ctx.fillRect(x, y, 1, h); ctx.fillRect(x + w - 1, y, 1, h);
  ctx.fillStyle = GOLD[3]; for (const [cx, cy] of [[x, y], [x + w - 2, y], [x, y + h - 2], [x + w - 2, y + h - 2]]) ctx.fillRect(cx, cy, 2, 2);
  ctx.fillStyle = GOLD[0]; ctx.fillRect(x + 2, y + h - 2, w - 4, 1);
}
function bar(ctx, x, y, w, v, max, tones, lag) {
  ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, w + 2, 7); ctx.fillStyle = '#241a30'; ctx.fillRect(x, y, w, 5);
  const fw = Math.round((w * clamp(v, 0, max)) / max), lw = Math.round((w * clamp(lag ?? v, 0, max)) / max);
  if (lw > fw) { ctx.fillStyle = '#f4f0ff'; ctx.fillRect(x + fw, y, lw - fw, 5); }
  ctx.fillStyle = tones[1]; ctx.fillRect(x, y, fw, 5); ctx.fillStyle = tones[2]; ctx.fillRect(x, y, fw, 2); ctx.fillStyle = tones[3]; ctx.fillRect(x, y + 1, fw, 1); ctx.fillStyle = tones[0]; ctx.fillRect(x, y + 4, fw, 1);
  ctx.fillStyle = GOLD[2]; ctx.fillRect(x - 2, y - 1, 1, 7); ctx.fillRect(x + w + 1, y - 1, 1, 7);
}
let hpLag = 0;
export function drawHud(ctx) {
  const s = G.save; hpLag = hpLag < s.hp ? s.hp : Math.max(s.hp, hpLag - 0.35);
  const x = 8, y = 8;
  // level medallion
  ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, 24, 24); ctx.fillStyle = '#2a1147'; ctx.fillRect(x, y, 22, 22); ctx.fillStyle = '#4a1d7a'; ctx.fillRect(x + 1, y + 1, 20, 9);
  ctx.fillStyle = GOLD[2]; ctx.fillRect(x, y, 22, 1); ctx.fillRect(x, y + 21, 22, 1); ctx.fillRect(x, y, 1, 22); ctx.fillRect(x + 21, y, 1, 22); ctx.fillStyle = GOLD[3]; ctx.fillRect(x, y, 2, 2); ctx.fillRect(x + 20, y, 2, 2); ctx.fillRect(x, y + 20, 2, 2); ctx.fillRect(x + 20, y + 20, 2, 2);
  text(ctx, 'LV', x + 11, y + 3, '#c995ff', { align: 0.5 }); text(ctx, s.lvl, x + 11, y + 12, MOON, { align: 0.5 });
  bar(ctx, x + 30, y + 2, 92, s.hp, s.hpMax, ['#5e0818', '#981020', '#d42a2a', '#ff7a6a'], hpLag); text(ctx, s.hp, x + 126, y + 1, s.hp < s.hpMax * 0.3 && (G.tick >> 3) & 1 ? '#ff7a6a' : MOON);
  bar(ctx, x + 30, y + 11, 62, s.mp, s.mpMax, ['#16215a', '#24408c', '#3d6cc0', '#74a8e8']); 
  ctx.fillStyle = INK; ctx.fillRect(x + 29, y + 19, 64, 3); ctx.fillStyle = GOLD[2]; ctx.fillRect(x + 30, y + 20, Math.round((62 * s.xp) / xpFor(s.lvl)), 1);
  // weapon in hand, coin
  ctx.fillStyle = INK; ctx.fillRect(x - 1, y + 25, 24, 24); ctx.fillStyle = PANEL; ctx.fillRect(x, y + 26, 22, 22); ctx.fillStyle = GOLD[1]; ctx.fillRect(x, y + 26, 22, 1); ctx.fillRect(x, y + 47, 22, 1); ctx.fillRect(x, y + 26, 1, 22); ctx.fillRect(x + 21, y + 26, 1, 22);
  const ic = ART.atlases.props.frames['icon_' + s.equip]; ctx.drawImage(ART.atlases.props.img, ic.x, ic.y, ic.w, ic.h, x + 11 - Math.min(20, ic.w) / 2 | 0, y + 37 - Math.min(20, ic.h) / 2 | 0, Math.min(20, ic.w), Math.min(20, ic.h));
  draw(ctx, 'props', 'coin_0', x + 33, y + 35); text(ctx, s.gold, x + 39, y + 27, '#f7d564');
  draw(ctx, 'props', 'vial', x + 70, y + 35); text(ctx, s.vials, x + 76, y + 27, '#ff9a8a');
  // minimap of the room in the corner
  miniMap(ctx, G.vw - 8, 8);
  if (G.prompt) { const w = textW(G.prompt.text) + 8, px = Math.round(G.prompt.x - G.cam.x - w / 2), py = Math.round(G.prompt.y - G.cam.y - 6 + Math.sin(G.tick * 0.12) * 2); frameBox(ctx, px, py, w, 13); text(ctx, G.prompt.text, px + 4, py + 3, GOLD[3]); }
  if (G.banner) { const b = G.banner, k = b.t < 14 ? b.t / 14 : b.t > 130 ? Math.max(0, 1 - (b.t - 130) / 20) : 1, w = Math.max(textW(b.text) * 2, textW(b.sub || '')) + 36, bx = Math.round(G.vw / 2 - w / 2), by = 52; ctx.globalAlpha = k; frameBox(ctx, bx, by, w, b.sub ? 38 : 26);  text(ctx, b.text, G.vw / 2, by + 6, b.gold ? GOLD[3] : MOON, { align: 0.5, scale: 2 }); if (b.sub) text(ctx, b.sub, G.vw / 2, by + 26, DIM, { align: 0.5 }); ctx.globalAlpha = 1; if (++b.t > 150) G.banner = null; }
  if (G.msg) { const m = G.msg, w = textW(m.text) + 16, bx = Math.round(G.vw / 2 - w / 2), by = G.vh - 40; frameBox(ctx, bx, by, w, 17); text(ctx, m.text, G.vw / 2, by + 5, MOON, { align: 0.5 }); if (++m.t > 150) G.msg = null; }
}

// ---- the castle map: one cell per screen, blue rooms with pale walls, as the genre has drawn it since 1997
const CW = 8, CH = 6;
export const cellOf = () => { const r = G.room, p = G.player; return [r.mapX + clamp(Math.floor(p.x / ((r.w * TILE) / r.mapW)), 0, r.mapW - 1), r.mapY + clamp(Math.floor((p.y - 20) / ((r.h * TILE) / r.mapH)), 0, r.mapH - 1)]; };
export const markSeen = () => { const [cx, cy] = cellOf(); G.save.seen[cx + ',' + cy] = 1; };
function drawMap(ctx, ox, oy, s = 1, onlyRoom = null) {
  const w = CW * s, h = CH * s, [pcx, pcy] = cellOf();
  for (const r of Object.values(ROOMS)) { if (onlyRoom && r !== onlyRoom) continue;
    for (let j = 0; j < r.mapH; j++) for (let i = 0; i < r.mapW; i++) { const cx = r.mapX + i, cy = r.mapY + j; if (!G.save.seen[cx + ',' + cy]) continue; const x = ox + cx * w, y = oy + cy * h;
      ctx.fillStyle = '#2438a8'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#3d5ad8'; ctx.fillRect(x + 1, y + 1, w - 1, 1);
      ctx.fillStyle = '#dfe8ff'; if (i === 0) ctx.fillRect(x, y, 1, h); if (i === r.mapW - 1) ctx.fillRect(x + w, y, 1, h + 1); if (j === 0) ctx.fillRect(x, y, w, 1); if (j === r.mapH - 1) ctx.fillRect(x, y + h, w + 1, 1);
    }
    // doorways cut the wall
    for (const d of r.doors) { const cx = r.mapX + (d.x <= 0 ? 0 : r.mapW), cy = r.mapY + clamp(Math.floor((d.y + d.h / 2) / ((r.h * TILE) / r.mapH)), 0, r.mapH - 1); if (!G.save.seen[(d.x <= 0 ? cx : cx - 1) + ',' + cy]) continue; ctx.fillStyle = '#2438a8'; ctx.fillRect(ox + cx * w, oy + cy * h + Math.floor(h / 2) - s, 1, 2 * s); }
  }
  if ((G.tick >> 3) & 1) { ctx.fillStyle = '#ffffff'; ctx.fillRect(ox + pcx * w + (w >> 1) - 1, oy + pcy * h + (h >> 1) - 1, 3, 3); }
}
function miniMap(ctx, right, top) {
  const r = G.room, w = r.mapW * CW + 5, h = r.mapH * CH + 5, x = right - w, y = top;
  ctx.globalAlpha = 0.82; ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, w + 2, h + 2); ctx.fillStyle = '#080614'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  drawMap(ctx, x + 2 - r.mapX * CW, y + 2 - r.mapY * CH, 1, r);
}

// ---- pause book
const PAGES = ['STATUS', 'ARMS', 'MAP'];
export function openMenu() { G.menu = { page: 0, sel: Math.max(0, G.save.weapons.indexOf(G.save.equip)) }; sfx('ok'); }
export function updateMenu() {
  const m = G.menu, s = G.save;
  if (pressed.menu || pressed.dash) { G.menu = null; storeSave(); sfx('tick'); return; }
  if (pressed.right) { m.page = (m.page + 1) % PAGES.length; sfx('tick'); } if (pressed.left) { m.page = (m.page + PAGES.length - 1) % PAGES.length; sfx('tick'); }
  if (m.page === 1) { if (pressed.down) { m.sel = (m.sel + 1) % s.weapons.length; sfx('tick'); } if (pressed.up) { m.sel = (m.sel + s.weapons.length - 1) % s.weapons.length; sfx('tick'); } if (pressed.jump || pressed.attack) { s.equip = s.weapons[m.sel]; sfx('ok'); } }
  if (m.page === 0 && (pressed.jump || pressed.attack)) { if (s.vials > 0 && s.hp < s.hpMax) { s.vials--; s.hp = Math.min(s.hpMax, s.hp + 30); sfx('vial'); } else sfx('deny'); }
}
export function drawMenu(ctx) {
  const m = G.menu, s = G.save, W = Math.min(G.vw - 24, 420), H = G.vh - 28, x = Math.round((G.vw - W) / 2), y = 14;
  ctx.fillStyle = 'rgba(6,4,14,.78)'; ctx.fillRect(0, 0, G.vw, G.vh); frameBox(ctx, x, y, W, H);
  PAGES.forEach((p, i) => { const tx = x + 14 + i * 74; if (i === m.page) { ctx.fillStyle = '#2a1147'; ctx.fillRect(tx - 6, y + 5, 66, 15); ctx.fillStyle = GOLD[2]; ctx.fillRect(tx - 6, y + 19, 66, 1); } text(ctx, p, tx, y + 9, i === m.page ? GOLD[3] : DIM); });
  ctx.fillStyle = GOLD[1]; ctx.fillRect(x + 6, y + 24, W - 12, 1);
  text(ctx, 'LEFT / RIGHT: PAGE   ' + label('menu') + ': CLOSE', x + W - 8, y + 9, DIM, { align: 1 });
  const cy = y + 34;
  if (m.page === 0) {
    const rows = [['LEVEL', s.lvl], ['LIFE', s.hp + ' / ' + s.hpMax], ['MANA', s.mp + ' / ' + s.mpMax], ['', ''], ['STRENGTH', s.str], ['CONSTITUTION', s.con], ['LUCK', s.lck], ['', ''], ['ATTACK', atkPower()], ['DEFENCE', Math.floor(s.con / 3)], ['', ''], ['EXPERIENCE', s.xp], ['NEXT LEVEL', xpFor(s.lvl) - s.xp], ['GOLD', s.gold], ['SLAIN', s.kills]];
    rows.forEach(([k, v], i) => { if (!k) return; text(ctx, k, x + 18, cy + i * 12, DIM); text(ctx, v, x + 170, cy + i * 12, MOON, { align: 1 }); });
    const rx = x + 200; text(ctx, 'IN HAND', rx, cy, DIM); { const ic = ART.atlases.props.frames['icon_' + s.equip]; ctx.drawImage(ART.atlases.props.img, ic.x, ic.y, ic.w, ic.h, rx + 14 - (ic.w >> 1), cy + 24 - (ic.h >> 1), ic.w, ic.h); } text(ctx, WEAPONS[s.equip].name, rx + 34, cy + 16, GOLD[3]); text(ctx, 'ATTACK +' + WEAPONS[s.equip].atk, rx + 34, cy + 28, MOON);
    text(ctx, 'BLOOD VIALS', rx, cy + 66, DIM); draw(ctx, 'props', 'vial', rx + 4, cy + 90); text(ctx, 'X ' + s.vials, rx + 14, cy + 82, MOON); text(ctx, label('jump') + ': DRINK (+30 LIFE)', rx, cy + 98, s.vials ? GOLD[2] : DIM);
    const t = Math.floor(s.time / 60); text(ctx, 'TIME ' + String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'), rx, cy + 160, DIM);
  } else if (m.page === 1) {
    s.weapons.forEach((id, i) => { const ry = cy + i * 24, w = WEAPONS[id]; if (i === m.sel) { ctx.fillStyle = '#2a1147'; ctx.fillRect(x + 10, ry - 3, W - 20, 22); ctx.fillStyle = GOLD[2]; ctx.fillRect(x + 10, ry - 3, 2, 22); } { const ic = ART.atlases.props.frames['icon_' + id]; ctx.drawImage(ART.atlases.props.img, ic.x, ic.y, ic.w, ic.h, x + 32 - (ic.w >> 1), ry + 8 - (ic.h >> 1), ic.w, ic.h); } text(ctx, w.name, x + 54, ry + 1, i === m.sel ? GOLD[3] : MOON); text(ctx, w.cls.toUpperCase() + '   ATTACK +' + w.atk, x + 54, ry + 10, DIM); if (id === s.equip) text(ctx, 'IN HAND', x + W - 16, ry + 5, '#c995ff', { align: 1 }); });
    const w = WEAPONS[s.weapons[m.sel]]; ctx.fillStyle = GOLD[0]; ctx.fillRect(x + 6, y + H - 30, W - 12, 1); text(ctx, w.text, x + 14, y + H - 22, MOON); text(ctx, label('jump') + ': TAKE IN HAND', x + W - 12, y + H - 11, GOLD[2], { align: 1 });
  } else {
    text(ctx, 'CASTLE VELSCOUR', x + W / 2, cy, GOLD[3], { align: 0.5 }); text(ctx, G.room.name, x + W / 2, cy + 12, DIM, { align: 0.5 });
    const all = Object.values(ROOMS), mw = Math.max(...all.map((r) => r.mapX + r.mapW)), mh = Math.max(...all.map((r) => r.mapY + r.mapH)), sc = 3;
    ctx.fillStyle = '#080614'; ctx.fillRect(x + 12, cy + 28, W - 24, H - 74); drawMap(ctx, Math.round(x + W / 2 - (mw * CW * sc) / 2), Math.round(cy + 28 + (H - 74) / 2 - (mh * CH * sc) / 2), sc);
    const seen = Object.keys(s.seen).length, total = all.reduce((n, r) => n + r.mapW * r.mapH, 0); text(ctx, 'EXPLORED ' + Math.round((seen / total) * 100) + '%', x + W / 2, y + H - 16, MOON, { align: 0.5 });
  }
}
