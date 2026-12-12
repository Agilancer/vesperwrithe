// Vesperwrithe: boot, the title hand-off, the fixed 60 Hz loop and the frame.
import { loadArt, ART, draw, veil } from './assets.js';
import { G, VH, WEAPONS, newSave, loadSave, storeSave, wipeSave, saveRules, saveSpot, clamp } from './state.js';
import { poll, pressed, held, initTouch, layoutTouch, lastDevice, clearInput, force } from './input.js';
import { ROOMS, TILE, T } from './rooms.js';
import { enterRoom, camera, drawSky, drawLayer } from './world.js';
import { makePlayer, updatePlayer, drawPlayer, hbox } from './player.js';
import { spawnRoom, updateEnemies, drawProps, drawEnemies, drawDrops, liveLights, drawPools } from './enemies.js';
import { loadDoors, spawnDoors, arrive, updateDoors, drawDoors } from './doors.js';
import { updateFx, drawFx, drawDecals, drawGibs, drawLights } from './fx.js';
import { drawHud, tickHud, drawDeath, drawTouch, drawMenu, updateMenu, openMenu, markSeen, openShop, updateShop, drawShop } from './ui.js';
import { unlock, sfx, music } from './audio.js';
import { makeTitle } from './title.js';
import { ALL_IDS } from './gear.js';
import { updateMagic, drawMagic, resetMagic, grant, equip } from './magic.js';

// Two canvases, one over the other: the world below, and over it the HUD, the book, the touch controls and the title.
const wv = document.getElementById('world'), wctx = wv.getContext('2d', { alpha: false });
const cv = document.getElementById('view'), ctx = cv.getContext('2d');
const Q = new URLSearchParams(location.search);
// what a save may point at: a room that exists and, if it names a spot, solid floor under it
saveRules((id, x, y) => { const r = ROOMS[id]; if (!r) return false; if (x === undefined) return true; return Number.isFinite(x) && Number.isFinite(y) && x > 8 && x < r.w * TILE - 8 && r.at(Math.floor(x / TILE), Math.floor((y + 2) / TILE)) === T.SOLID && r.at(Math.floor(x / TILE), Math.floor((y - 8) / TILE)) === T.AIR; });

// Whole-pixel scaling. Each canvas is a logical screen that CSS blows up by a whole number of DEVICE pixels (so it
// stays sharp at any devicePixelRatio, fractional ones included); whatever is left over is letterboxed.
// The HUD keeps the scale it was drawn for: 1920x1080 -> 480x270 x4; a phone held sideways (844x390 at DPR 3) ->
// 504x232 x5, because big pixels beat black bars on a small screen. The WORLD is drawn about a quarter coarser, so
// the camera takes in more around him: 1920x1080 -> 640x360 x3, the phone -> 630x290 x4. Both canvases cover the same
// rectangle exactly (its sides are whole multiples of both scales). An ultrawide monitor gets pillars past 720 px.
// The wide view (`G.wide`: boss arenas) steps the world out once more, where that step is not too coarse: 960x540 x2.
const VIEW = { w: 720, h: 400 }, WIDE = { w: 1024, h: 560 };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const safeEl = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'safe' }));
function resize() {
  const dpr = window.devicePixelRatio || 1, dw = Math.round(innerWidth * dpr), dh = Math.round(innerHeight * dpr);
  let sc = Math.max(1, Math.round(dh / VH)); while (sc > 1 && dw / sc < 384) sc--;
  if (innerHeight < 520) while (dw / sc > 512 && dw / (sc + 1) >= 376) sc++;
  let sw = Math.round(sc * 0.75 - 0.1); if (sw >= sc) sw = sc - 1; if (sw < 1 || sc / sw > 1.6) sw = sc;   // x2 -> x1 would halve him: a small window keeps its scale
  if (G.wide && sw > 2) sw--;
  const L = G.wide ? WIDE : VIEW, gy = (sc * sw) / gcd(sc, sw), gx = gy * 2;   // even widths, so the middle of the screen is a whole pixel
  const RW = Math.floor(Math.min(dw, L.w * sw) / gx) * gx, RH = Math.floor(Math.min(dh, L.h * sw) / gy) * gy;
  G.vw = RW / sc; G.vh = RH / sc;
  const left = Math.floor((dw - RW) / 2), top = Math.floor((dh - RH) / 2), css = sc / dpr;
  cv.width = G.vw; cv.height = G.vh; cv.style.width = RW / dpr + 'px'; cv.style.height = RH / dpr + 'px'; cv.style.left = left / dpr + 'px'; cv.style.top = top / dpr + 'px';
  ctx.imageSmoothingEnabled = false;
  // notch and home-bar insets, in logical pixels measured from the canvas edges
  const st = getComputedStyle(safeEl), inset = (v, bar) => Math.max(0, Math.ceil(((parseFloat(v) || 0) - bar / dpr) / css));
  G.safe = { l: inset(st.paddingLeft, left), r: inset(st.paddingRight, dw - left - RW), t: inset(st.paddingTop, top), b: inset(st.paddingBottom, dh - top - RH) };
  G.view = { vw: G.vw, vh: G.vh, sc, dpr, css, left: left / dpr, top: top / dpr, safe: G.safe, sw, RW, RH, dl: left, dt: top, ws: sw, k: sw / sc, wx: 0, wy: 0 };
  fitWorld(); layoutTouch(G.view);
}
// The world canvas fills that rectangle, unless the room is smaller than the view: then it is the room, centred, and
// the rest is night (the HUD sits over the bands). A room much lower than the view (the road and the library are
// 304 px) takes the world one scale finer instead, if that is still wider than the HUD: a 1440x800 laptop at DPR 2
// sees the road at 576x304 x5, not 720x304 x4 between bands of night a quarter of the screen deep.
// G.ww x G.wh is the world's logical screen; v.ws its scale, v.k the world-to-HUD ratio, v.wx v.wy its corner in HUD pixels.
function fitWorld() {
  const v = G.view; if (!v) return;
  const room = G.room, low = (s) => room && v.RH / s > room.h * TILE * 1.1;
  let s = v.sw; if (low(s) && s + 1 < v.sc) s++;
  const w = Math.min(Math.floor(v.RW / s) & ~1, room ? G.rw : Infinity), h = Math.min(Math.floor(v.RH / s), room ? G.rh : Infinity);
  const ox = Math.floor((v.RW - w * s) / 2), oy = Math.floor((v.RH - h * s) / 2);
  G.ww = w; G.wh = h; v.ws = s; v.k = s / v.sc; v.wx = ox / v.sc; v.wy = oy / v.sc;
  if (wv.width !== w || wv.height !== h) { wv.width = w; wv.height = h; }
  wctx.imageSmoothingEnabled = false;
  wv.style.width = w * s / v.dpr + 'px'; wv.style.height = h * s / v.dpr + 'px'; wv.style.left = (v.dl + ox) / v.dpr + 'px'; wv.style.top = (v.dt + oy) / v.dpr + 'px';
}
// The wide view: a room marked `wide` (a boss arena) or a fight that sets G.boss. The screen closes, the world steps
// out (or back in), and it opens again.
const wantWide = () => !!(G.room && (G.room.wide || G.boss));
function zoomCheck() {
  if (wantWide() === !!G.wide) return;
  G.fade = Math.min(1, G.fade + 0.3);
  if (G.fade >= 1) { G.wide = wantWide(); resize(); camera(true); }
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));

function goRoom(id, x, y, face) {
  enterRoom(id); const p = G.player;
  if (x === undefined) [x, y] = G.room.start;
  if (!p) G.player = makePlayer(x, y); else { Object.assign(p, makePlayer(x, y), { face: face ?? p.face }); }
  G.save.room = id; G.boss = null; if (!!G.wide !== wantWide()) { G.wide = wantWide(); resize(); } else fitWorld();
  spawnRoom(); spawnDoors(); resetMagic(); camera(true); markSeen();
  G.banner = { text: G.room.name, t: 0 }; music(G.room.music); G.fade = 1; storeSave();
}
// Doors are walked through, not touched: the game takes his feet, he walks on into the doorway as the screen closes,
// and he comes out of the matching door on the other side still walking, as it opens again.
const WALK_OUT = 20, WALK_IN = 24;
function checkDoors() {
  const p = G.player, b = hbox(p); if (p.dead || G.cut) return;
  for (const d of G.room.doors) if (b[0] < d.x + d.w && b[0] + b[2] > d.x && b[1] < d.y + d.h && b[1] + b[3] > d.y) {
    const dir = d.x + d.w / 2 > G.rw / 2 ? 1 : -1; G.cut = { out: true, t: 0, dir, d }; p.atk = null; if (p.state === 'dash' || p.state === 'crouch') p.state = 'idle'; if (p.face !== dir) p.face = dir;
    force({ [dir > 0 ? 'right' : 'left']: true }); if (!d.leaf) sfx('door'); return; }   // a door with a leaf has already creaked open
}
function walkThrough() {
  const c = G.cut, p = G.player; c.t++;
  if (c.out) { G.fade = Math.min(1, c.t / (WALK_OUT - 4)); if (c.t < WALK_OUT) return;
    const d = c.d, into = d.tx < ROOMS[d.to].w * TILE / 2 ? 1 : -1; goRoom(d.to, into > 0 ? 9 : ROOMS[d.to].w * TILE - 9, d.ty, into);
    G.player.anim = 'run'; G.player.state = 'run'; G.cut = { out: false, t: 0, dir: into }; arrive(G.player.x, G.player.y); force({ [into > 0 ? 'right' : 'left']: true }); return; }
  if (c.t >= WALK_IN) { G.cut = null; force(null); p.safe = [p.x, p.y]; storeSave(); }
}
function update() {
  poll(); G.tick++;
  if (G.fade > 0 && !(G.cut && G.cut.out)) G.fade = Math.max(0, G.fade - 0.06);
  if (G.menu) { updateMenu(); return; }
  if (G.shop) { updateShop(); return; }
  tickHud(); // banners, messages and the bars' lag run on game ticks, not on however often the screen is drawn
  if (G.cut) { walkThrough(); updatePlayer(); updateDoors(); updateFx(); camera(G.cut && !G.cut.out && G.cut.t < 2); return; }   // nothing can touch him in a doorway
  if (pressed.menu && !G.player.dead) { openMenu(); return; }
  G.save.time++;
  if (G.freeze > 0) { G.freeze--; updateFx(); return; }
  updatePlayer(); updateDoors(); updateEnemies(); updateMagic(); updateFx(); checkDoors(); zoomCheck(); camera(); if (G.tick % 20 === 0) markSeen();
  if (G.wantShop) { openShop(G.wantShop); G.wantShop = null; return; }
  if (G.tick % 300 === 0 && G.player.onGround && !G.player.dead) storeSave();   // the autosave: every five seconds on his feet
  if (G.shake > 0) G.shake *= 0.86; if (G.shake < 0.4) G.shake = 0;
  const p = G.player;
  if (p.dead > 150 && (pressed.jump || pressed.attack || p.dead > 420)) { const s = G.save; s.hp = s.hpMax; s.mp = s.mpMax; G.player = null; goRoom(s.room, ...saveSpot(s)); }   // he wakes where he last stood on safe ground, the same place a reload would put him
}

function render() {
  const sx = G.shake ? Math.round((Math.random() - 0.5) * G.shake) : 0, sy = G.shake ? Math.round((Math.random() - 0.5) * G.shake) : 0;
  const cx = Math.round(G.cam.x) + sx, cy = Math.round(G.cam.y) + sy, lights = liveLights();
  const w = wctx;   // the world, on the lower canvas
  drawSky(w, cx, cy);
  drawLayer(w, 'back', cx, cy);
  drawPools(w, 'back', cx, cy);    // each standing candle's light on the masonry (gone when the candle is broken)
  drawDecals(w, G.wallDecals, cx, cy);
  drawLayer(w, 'tiles', cx, cy);
  drawPools(w, 'tiles', cx, cy);
  drawLights(w, lights, cx, cy);   // light pools lie on the wall and the floor: behind every prop, drop, enemy and the hero
  drawDoors(w, cx, cy);            // the doors, turned in 3D on their hinges: behind everyone who walks through them
  drawProps(w, cx, cy);
  drawFx(w, cx, cy, false);
  drawDecals(w, G.decals, cx, cy);
  drawGibs(w, cx, cy);
  drawDrops(w, cx, cy);
  drawEnemies(w, cx, cy);
  drawPlayer(w, cx, cy);
  drawMagic(w, cx, cy);
  drawFx(w, cx, cy, true);
  drawLayer(w, 'front', cx, cy);
  ctx.clearRect(0, 0, G.vw, G.vh);   // the upper canvas is see-through wherever nothing is drawn on it
  if (G.menu) drawMenu(ctx); else if (G.shop) drawShop(ctx); else { drawDeath(ctx); drawHud(ctx); drawTouch(ctx); }
  if (G.fade > 0) veil(ctx, 0, 0, G.vw, G.vh, '#04030c', Math.ceil(G.fade * 4) * 4); // room changes close and open as a dither screen, never a blend
}

let last = 0, acc = 0, running = false, started = false;
// Leaving the page (another tab, the home screen, a call, the lock button): write the save at once, let go of every
// held input and open the book, so nothing is lost and he is not standing among the dead when the player comes back.
function away() { if (!started || !G.save) return; clearInput(); if (!G.menu && !G.shop && !G.cut && G.player && !G.player.dead && running) openMenu(); storeSave(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) away(); else { last = performance.now(); acc = 0; } });
addEventListener('pagehide', away);
// on a phone nothing but the game should answer a finger: no page scroll or pull-to-refresh, no pinch, no long-press menu
document.addEventListener('touchmove', (e) => { e.preventDefault(); }, { passive: false });
for (const ev of ['gesturestart', 'gesturechange', 'contextmenu']) document.addEventListener(ev, (e) => { e.preventDefault(); });
function loop(now) {
  if (!running) return; requestAnimationFrame(loop);
  // A screen's frames never arrive exactly 16.67 ms apart. Left alone, that drift makes the fixed-step loop run no step
  // on one frame and two on the next, which is felt as a stutter. So when the time owed is within a quarter step of a
  // whole number of steps, it IS that number: one step a frame at 60 Hz, one every other frame at 120 Hz.
  const STEP = 1000 / 60; acc += Math.min(100, now - last); last = now; let n = 0;
  const whole = Math.round(acc / STEP); if (Math.abs(acc - whole * STEP) < STEP * 0.25) acc = whole * STEP;
  while (acc >= STEP - 0.001 && n++ < 5) { update(); acc -= STEP; }
  if (n >= 5 || acc < 0) acc = 0; if (n) render();
}
function start(fresh) {
  if (fresh) wipeSave(); G.save = (!fresh && loadSave()) || newSave(); G.player = null;
  unlock(); resize(); if (Q.get('room') && ROOMS[Q.get('room')]) goRoom(Q.get('room')); else goRoom(G.save.room, G.save.px, G.save.py);   // a journey resumes where he last stood
  if (Q.get('x')) { G.player.x = +Q.get('x') * TILE; G.player.y = (+Q.get('y') || 0) * TILE; camera(true); }
  if (Q.has('all')) for (const id of [...Object.keys(WEAPONS), ...ALL_IDS]) grant(id, true);   // every thing in the game, for trying them out
  for (const [k, v] of [['spell', Q.get('spell')], ['fam', Q.get('fam')]]) if (v && ALL_IDS.includes(v)) { grant(v, true); equip(k, v); }
  if (WEAPONS[Q.get('weapon')]) { if (!G.save.weapons.includes(Q.get('weapon'))) G.save.weapons.push(Q.get('weapon')); G.save.equip = Q.get('weapon'); }
  document.body.classList.remove('title'); document.body.classList.add('playing');
  running = true; started = true; acc = 0; last = performance.now(); requestAnimationFrame(loop);
}

// The title is drawn on the same canvas by the same loop of fixed steps; the game takes over when a journey is chosen.
let titleScreen = null;
function titleLoop(now) {
  if (started) return; requestAnimationFrame(titleLoop);
  acc += Math.min(100, now - last); last = now; let n = 0; const STEP = 1000 / 60, whole = Math.round(acc / STEP); if (Math.abs(acc - whole * STEP) < STEP * 0.25) acc = whole * STEP;
  while (acc >= STEP - 0.001 && n++ < 5 && !started) { poll(); titleScreen.update(); acc -= STEP; }
  if (n >= 5 || acc < 0) acc = 0; if (n && !started) titleScreen.draw(ctx);
}
async function boot() {
  resize(); initTouch(); document.body.classList.add('title'); loadDoors();
  // sound may only begin inside a real key press or touch, so every one of them is a chance to wake it
  for (const ev of ['pointerdown', 'keydown', 'touchend']) addEventListener(ev, () => unlock(), { passive: true });
  titleScreen = makeTitle((fresh) => start(fresh)); last = performance.now(); requestAnimationFrame(titleLoop);
  window.__game = { G, ART, title: titleScreen, step: (n = 1) => { for (let i = 0; i < n; i++) update(); render(); }, stop: () => { running = false; } };
  try { await loadArt((k) => titleScreen.setLoad(k)); } catch (e) { titleScreen.fail(e.message); throw e; }
  titleScreen.setReady(loadSave());
  if (Q.has('play')) start(Q.get('play') === 'new');
}
boot();
