// Vesperwrithe: boot, the title hand-off, the fixed 60 Hz loop and the frame.
import { loadArt, ART, draw, veil } from './assets.js';
import { G, VH, newSave, loadSave, storeSave, wipeSave, saveRules, clamp } from './state.js';
import { poll, pressed, held, initTouch, layoutTouch, lastDevice, clearInput } from './input.js';
import { ROOMS, TILE, T } from './rooms.js';
import { enterRoom, camera, drawSky, drawLayer } from './world.js';
import { makePlayer, updatePlayer, drawPlayer, hbox } from './player.js';
import { spawnRoom, updateEnemies, drawProps, drawEnemies, drawDrops, liveLights } from './enemies.js';
import { updateFx, drawFx, drawDecals, drawGibs, drawLights } from './fx.js';
import { drawHud, tickHud, drawDeath, drawTouch, drawMenu, updateMenu, openMenu, markSeen } from './ui.js';
import { unlock, sfx, music } from './audio.js';

const cv = document.getElementById('view'), ctx = cv.getContext('2d', { alpha: false });
const Q = new URLSearchParams(location.search);
// what a save may point at: a room that exists and, if it names a spot, solid floor under it
saveRules((id, x, y) => { const r = ROOMS[id]; if (!r) return false; if (x === undefined) return true; return Number.isFinite(x) && Number.isFinite(y) && x > 8 && x < r.w * TILE - 8 && r.at(Math.floor(x / TILE), Math.floor((y + 2) / TILE)) === T.SOLID && r.at(Math.floor(x / TILE), Math.floor((y - 8) / TILE)) === T.AIR; });

// Whole-pixel scaling. The canvas is the logical screen; CSS blows it up by a whole number of DEVICE pixels (so it
// stays sharp at any devicePixelRatio, fractional ones included) and letterboxes whatever is left over.
// 1920x1080 -> 480x270 x4. A phone held sideways (844x390 at DPR 3) -> 506x234 x5. An ultrawide monitor keeps x4 and
// gets pillars; a phone zooms in instead, because big pixels beat black bars on a small screen.
const safeEl = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'safe' }));
function resize() {
  const dpr = window.devicePixelRatio || 1, dw = Math.round(innerWidth * dpr), dh = Math.round(innerHeight * dpr);
  let sc = Math.max(1, Math.round(dh / VH)); while (sc > 1 && dw / sc < 384) sc--;
  if (innerHeight < 520) while (dw / sc > 512 && dw / (sc + 1) >= 376) sc++;
  G.vw = Math.min(512, Math.floor(dw / sc)) & ~1; G.vh = Math.min(VH + 34, Math.floor(dh / sc));
  const left = Math.floor((dw - G.vw * sc) / 2), top = Math.floor((dh - G.vh * sc) / 2), css = sc / dpr;
  cv.width = G.vw; cv.height = G.vh; cv.style.width = G.vw * css + 'px'; cv.style.height = G.vh * css + 'px'; cv.style.left = left / dpr + 'px'; cv.style.top = top / dpr + 'px';
  ctx.imageSmoothingEnabled = false;
  // notch and home-bar insets, in logical pixels measured from the canvas edges
  const st = getComputedStyle(safeEl), inset = (v, bar) => Math.max(0, Math.ceil(((parseFloat(v) || 0) - bar / dpr) / css));
  G.safe = { l: inset(st.paddingLeft, left), r: inset(st.paddingRight, dw - left - G.vw * sc), t: inset(st.paddingTop, top), b: inset(st.paddingBottom, dh - top - G.vh * sc) };
  G.view = { vw: G.vw, vh: G.vh, sc, dpr, css, left: left / dpr, top: top / dpr, safe: G.safe };
  layoutTouch(G.view);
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
  tickHud(); // banners, messages and the bars' lag run on game ticks, not on however often the screen is drawn
  if (pressed.menu && !G.player.dead) { openMenu(); return; }
  G.save.time++;
  if (G.freeze > 0) { G.freeze--; updateFx(); return; }
  updatePlayer(); updateEnemies(); updateFx(); checkDoors(); camera(); if (G.tick % 20 === 0) markSeen();
  if (G.tick % 300 === 0 && G.player.onGround && !G.player.dead) storeSave();   // the autosave: every five seconds on his feet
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
  drawLayer(ctx, 'tiles', cx, cy);
  drawLights(ctx, lights, cx, cy);   // light pools lie on the wall and the floor: behind every prop, drop, enemy and the hero
  drawProps(ctx, cx, cy);
  drawFx(ctx, cx, cy, false);
  drawDecals(ctx, G.decals, cx, cy);
  drawGibs(ctx, cx, cy);
  drawDrops(ctx, cx, cy);
  drawEnemies(ctx, cx, cy);
  drawPlayer(ctx, cx, cy);
  drawFx(ctx, cx, cy, true);
  drawLayer(ctx, 'front', cx, cy);
  if (G.menu) drawMenu(ctx); else { drawDeath(ctx); drawHud(ctx); drawTouch(ctx); }
  if (G.fade > 0) veil(ctx, 0, 0, G.vw, G.vh, '#04030c', Math.ceil(G.fade * 4) * 4); // room changes close and open as a dither screen, never a blend
}

let last = 0, acc = 0, running = false, started = false;
// Leaving the page (another tab, the home screen, a call, the lock button): write the save at once, let go of every
// held input and open the book, so nothing is lost and he is not standing among the dead when the player comes back.
function away() { if (!started || !G.save) return; clearInput(); if (!G.menu && G.player && !G.player.dead && running) openMenu(); storeSave(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) away(); else { last = performance.now(); acc = 0; } });
addEventListener('pagehide', away);
// on a phone nothing but the game should answer a finger: no page scroll or pull-to-refresh, no pinch, no long-press menu
document.addEventListener('touchmove', (e) => { if (document.body.classList.contains('playing')) e.preventDefault(); }, { passive: false });
for (const ev of ['gesturestart', 'gesturechange', 'contextmenu']) document.addEventListener(ev, (e) => { if (document.body.classList.contains('playing')) e.preventDefault(); });
function loop(now) {
  if (!running) return; requestAnimationFrame(loop);
  acc += Math.min(100, now - last); last = now; let n = 0;
  while (acc >= 1000 / 60 && n++ < 5) { update(); acc -= 1000 / 60; }
  if (n >= 5) acc = 0; render();
}
function start(fresh) {
  if (fresh) wipeSave(); G.save = (!fresh && loadSave()) || newSave(); G.player = null;
  unlock(); resize(); if (Q.get('room') && ROOMS[Q.get('room')]) goRoom(Q.get('room')); else goRoom(G.save.room, G.save.px, G.save.py);   // a journey resumes where he last stood
  if (Q.get('x')) { G.player.x = +Q.get('x') * TILE; G.player.y = (+Q.get('y') || 0) * TILE; camera(true); }
  if (Q.get('weapon')) { G.save.weapons = ['shortsword', 'dagger', 'mace', 'rapier', 'saber', 'claymore']; G.save.equip = Q.get('weapon'); }
  document.body.classList.add('playing'); const t = document.getElementById('title'); if (Q.has('play')) t.classList.add('hidden'); else { t.classList.add('leaving'); setTimeout(() => t.classList.add('hidden'), 900); }
  running = true; started = true; last = performance.now(); requestAnimationFrame(loop);
}

async function boot() {
  const msg = document.getElementById('loadMsg'), startBtn = document.getElementById('startBtn'), newBtn = document.getElementById('newBtn');
  resize(); initTouch();
  try { await loadArt((k) => { msg.textContent = 'Summoning the castle… ' + Math.round(k * 100) + '%'; }); } catch (e) { msg.textContent = 'The castle would not come: ' + e.message; throw e; }
  const sv = loadSave(), has = !!sv, clock = (t) => { const m = Math.floor(t / 3600); return (m >= 60 ? Math.floor(m / 60) + 'h ' : '') + String(m % 60).padStart(m >= 60 ? 2 : 1, '0') + 'm'; };
  msg.textContent = has ? `Saved journey · Level ${sv.lvl} · ${ROOMS[sv.room].name} · ${clock(sv.time)}` : '';
  startBtn.textContent = has ? 'Return to the Castle' : 'Enter the Castle'; startBtn.classList.remove('hidden'); if (has) newBtn.classList.remove('hidden');
  startBtn.onclick = () => start(false);
  // a new journey erases the saved one, so it asks once before it does
  let sure = !has; newBtn.onclick = () => { if (sure) return start(true); sure = true; newBtn.textContent = 'Erase the saved journey?'; newBtn.classList.add('warn'); msg.textContent = 'This cannot be undone.'; };
  // a controller or the keyboard can start the game too
  const wait = () => { if (started) return; poll(); if (pressed.jump || pressed.attack || pressed.menu) return start(false); requestAnimationFrame(wait); }; requestAnimationFrame(wait);
  if (Q.has('play')) start(Q.get('play') === 'new');
  window.__game = { G, ART, step: (n = 1) => { for (let i = 0; i < n; i++) update(); render(); }, stop: () => { running = false; } };
}
boot();
