// Vesperwrithe: boot, the title hand-off, the fixed 60 Hz loop and the frame.
import { loadArt, ART, draw } from './assets.js';
import { G, VH, newSave, loadSave, storeSave, wipeSave, clamp } from './state.js';
import { poll, pressed, held, initTouch, lastDevice } from './input.js';
import { ROOMS, TILE } from './rooms.js';
import { enterRoom, camera, drawSky, drawLayer } from './world.js';
import { makePlayer, updatePlayer, drawPlayer, hbox } from './player.js';
import { spawnRoom, updateEnemies, drawProps, drawEnemies, drawDrops, liveLights } from './enemies.js';
import { updateFx, drawFx, drawDecals, drawGibs, drawLights } from './fx.js';
import { drawHud, drawMenu, updateMenu, openMenu, markSeen } from './ui.js';
import { text } from './font.js';
import { unlock, sfx, music } from './audio.js';

const cv = document.getElementById('view'), ctx = cv.getContext('2d', { alpha: false });
const Q = new URLSearchParams(location.search);

// whole-pixel scaling: the canvas is the logical screen, CSS blows it up by an integer number of device pixels
function resize() {
  const dpr = window.devicePixelRatio || 1, dw = Math.round(innerWidth * dpr), dh = Math.round(innerHeight * dpr);
  let sc = Math.max(1, Math.round(dh / VH)); while (sc > 1 && dw / sc < 384) sc--; while (dw / sc > 512) sc++;
  G.vh = Math.min(VH + 34, Math.ceil(dh / sc)); G.vw = Math.min(512, Math.ceil(dw / sc)); if (G.vw & 1) G.vw++;
  cv.width = G.vw; cv.height = G.vh; cv.style.width = (G.vw * sc) / dpr + 'px'; cv.style.height = (G.vh * sc) / dpr + 'px';
  ctx.imageSmoothingEnabled = false;
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));

function goRoom(id, x, y, face) {
  enterRoom(id); const p = G.player;
  if (x === undefined) [x, y] = G.room.start;
  if (!p) G.player = makePlayer(x, y); else { Object.assign(p, makePlayer(x, y), { face: face ?? p.face }); }
  G.save.room = id; spawnRoom(); camera(true); markSeen();
  G.banner = { text: G.room.name, t: 0 }; music(G.room.music); G.fade = 1; storeSave();
}
function checkDoors() {
  const p = G.player, b = hbox(p);
  for (const d of G.room.doors) if (b[0] < d.x + d.w && b[0] + b[2] > d.x && b[1] < d.y + d.h && b[1] + b[3] > d.y) { sfx('door'); goRoom(d.to, d.tx, d.ty, d.tx < 200 ? 1 : -1); return; }
}

function update() {
  poll(); G.tick++;
  if (G.fade > 0) G.fade = Math.max(0, G.fade - 0.06);
  if (G.menu) { updateMenu(); return; }
  if (pressed.menu && !G.player.dead) { openMenu(); return; }
  G.save.time++;
  if (G.freeze > 0) { G.freeze--; updateFx(); return; }
  updatePlayer(); updateEnemies(); updateFx(); checkDoors(); camera(); if (G.tick % 20 === 0) markSeen();
  if (G.shake > 0) G.shake *= 0.86; if (G.shake < 0.4) G.shake = 0;
  const p = G.player;
  if (p.dead > 150 && (pressed.jump || pressed.attack || p.dead > 420)) { const s = G.save; s.hp = s.hpMax; s.mp = s.mpMax; s.gold = Math.floor(s.gold * 0.8); G.player = null; goRoom(s.room); }
}

function render() {
  const sx = G.shake ? Math.round((Math.random() - 0.5) * G.shake) : 0, sy = G.shake ? Math.round((Math.random() - 0.5) * G.shake) : 0;
  const cx = Math.round(G.cam.x) + sx, cy = Math.round(G.cam.y) + sy, lights = liveLights();
  drawSky(ctx, cx, cy);
  drawLayer(ctx, 'back', cx, cy);
  drawDecals(ctx, G.wallDecals, cx, cy);
  drawProps(ctx, cx, cy);
  drawFx(ctx, cx, cy, false);
  drawLayer(ctx, 'tiles', cx, cy);
  drawDecals(ctx, G.decals, cx, cy);
  drawGibs(ctx, cx, cy);
  drawDrops(ctx, cx, cy);
  drawEnemies(ctx, cx, cy);
  drawPlayer(ctx, cx, cy);
  drawFx(ctx, cx, cy, true);
  drawLayer(ctx, 'front', cx, cy);
  drawLights(ctx, lights, cx, cy);
  drawHud(ctx);
  const p = G.player;
  if (p.dead > 60) { ctx.fillStyle = `rgba(20,2,8,${clamp((p.dead - 60) / 80, 0, 0.72)})`; ctx.fillRect(0, 0, G.vw, G.vh); if (p.dead > 110) { text(ctx, 'THE CASTLE KEEPS YOU', G.vw / 2, G.vh / 2 - 16, '#d42a2a', { align: 0.5, scale: 2 }); if (p.dead > 150 && (G.tick >> 4) & 1) text(ctx, 'PRESS JUMP TO RISE AGAIN', G.vw / 2, G.vh / 2 + 12, '#f1f8f6', { align: 0.5 }); } }
  if (G.menu) drawMenu(ctx);
  if (G.fade > 0) { ctx.fillStyle = `rgba(0,0,0,${G.fade})`; ctx.fillRect(0, 0, G.vw, G.vh); }
}

let last = 0, acc = 0, running = false;
function loop(now) {
  if (!running) return; requestAnimationFrame(loop);
  acc += Math.min(100, now - last); last = now; let n = 0;
  while (acc >= 1000 / 60 && n++ < 5) { update(); acc -= 1000 / 60; }
  if (n >= 5) acc = 0; render();
}
function start(fresh) {
  if (fresh) wipeSave(); G.save = (!fresh && loadSave()) || newSave(); G.player = null;
  unlock(); resize(); goRoom(Q.get('room') || G.save.room);
  if (Q.get('x')) { G.player.x = +Q.get('x') * TILE; G.player.y = (+Q.get('y') || 0) * TILE; camera(true); }
  if (Q.get('weapon')) { G.save.weapons = ['shortsword', 'dagger', 'mace', 'rapier', 'saber', 'claymore']; G.save.equip = Q.get('weapon'); }
  document.body.classList.add('playing'); const t = document.getElementById('title'); if (Q.has('play')) t.classList.add('hidden'); else { t.classList.add('leaving'); setTimeout(() => t.classList.add('hidden'), 900); }
  running = true; last = performance.now(); requestAnimationFrame(loop);
}

async function boot() {
  const msg = document.getElementById('loadMsg'), startBtn = document.getElementById('startBtn'), newBtn = document.getElementById('newBtn');
  resize(); initTouch();
  try { await loadArt((k) => { msg.textContent = 'Summoning the castle… ' + Math.round(k * 100) + '%'; }); } catch (e) { msg.textContent = 'The castle would not come: ' + e.message; throw e; }
  msg.textContent = ''; const has = !!loadSave();
  startBtn.textContent = has ? 'Return to the Castle' : 'Enter the Castle'; startBtn.classList.remove('hidden'); if (has) newBtn.classList.remove('hidden');
  startBtn.onclick = () => start(false); newBtn.onclick = () => start(true);
  // a controller or the keyboard can start the game too
  const wait = () => { if (running) return; poll(); if (pressed.jump || pressed.attack || pressed.menu) return start(false); requestAnimationFrame(wait); }; requestAnimationFrame(wait);
  if (Q.has('play')) start(Q.get('play') === 'new');
  window.__game = { G, ART, step: (n = 1) => { for (let i = 0; i < n; i++) update(); render(); }, stop: () => { running = false; } };
}
boot();
