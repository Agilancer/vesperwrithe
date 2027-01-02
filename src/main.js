import { updateSoundscape } from './gameSounds.js';
import { gloom } from './gloom.js';
import {alternate} from './bosses/selection.js';
import { animateRoom, animateSurfaces } from './atmosphere.js';
import { WAVE, flagWork } from './flags.js';
// Vesperwrithe: boot, the title hand-off, the fixed 60 Hz loop and the frame.
import { loadArt, ART, draw, veil } from './assets.js';
import { armScenario, dropScenario, updateScenario, drawScenario } from './scenario.js';
import { prologue } from './prologue.js';
import { jolt } from './settings.js';
import { G, VH, WEAPONS, newSave, loadSave, tornSave, storeSave, wipeSave, useSlot, saveRules, saveSpot, deathSave, clamp } from './state.js';
import { poll, pressed, held, initTouch, layoutTouch, lastDevice, clearInput, force, touchUI, book } from './input.js';
import { ROOMS, TILE, T, flightAt } from './rooms.js';
import { CW, CH, ABILITIES, testArena } from './castle.js';
import { LODGE_CLOCK } from './town.js';   // Bellmourn, where the journey starts
import { drawTownFront, drawTownTalk } from './folk.js';
import { openChart, updateChart, drawChart } from './waychart.js';
import { heartfontSpot, tickRite, startWarp, arriveWarp, idleWay, drawShrineFront } from './shrines.js';
import { drawHearths, drawPendulum } from './hearths.js';
import { drawDrift } from './drift.js';
import { drawWoodAir, drawWoodNear, dropGlows } from './woodair.js';
import { drawTownFar, drawTownAir } from './townair.js';
import { drawWorks } from './clockair.js';
import { drawFoundry } from './foundryair.js';
import { drawGlass } from './glassair.js';
import { drawBeasts } from './beastair.js';
import { drawFlora } from './leafair.js';
import { drawArms } from './armsair.js';
import { drawCitySky, drawCityFar, drawCityAir } from './cityair.js';
import { enterRoom, prefetchRoom, camera, drawSky, drawLayer, floorAt, flightFoot, drawFore, decoReady, repaintAll } from './world.js';
import './phobos.js';   // the City State of Phobos: its districts join the map west of the road
import { makePlayer, updatePlayer, drawPlayer, drawStairMark, hbox, attackBox } from './player.js';
import { drawFoesBack, drawFoesFront, drawLikeness, likenessOf } from './foes.js';
import { updateHunt } from './hunt.js';
import { beginTrial, tickTrial, drawTrial, drawTrialHud, trialsOf } from './trials.js';
import { updateFeats, drawFeats } from './feats.js';
import { nextNight, nightfall, updateNight, drawNight } from './night.js';
import { drawBreath } from './tide.js';
import { stepLamp, lampR, hooded } from './davy.js';
import { drawDavy, drawCrosses } from './minework.js';
import { stepGins, updateGins, drawGins, drawGinsFront } from './gins.js';   // the lifts, swings, presses and spikes of a room
import { restoreFloors, spawnRoom, updateEnemies, drawProps, drawEnemies, drawDrops, liveLights, drawLiquids, drawLiquidsBack, drawPools, tintedZombies } from './enemies.js';
import { loadDoors, spawnDoors, arrive, updateDoors, drawDoors } from './doors.js';
import { text } from './font.js';
import { AREA } from './castle.js';
import './woods.js';   // the Gallowswood, a land of its own east of Bellmourn
import { updateFx, drawFx, drawDecals, drawGibs, drawLights } from './fx.js';
import { lordHasBar, drawLordBar } from './stagger.js';
import { watchBarred } from './barred.js';
import { drawHud, tickHud, drawDeath, drawTouch, updateTouchEdit, drawMenu, updateMenu, openMenu, quaff, markSeen, openShop, updateShop, drawShop, updateGot, drawGot } from './ui.js';
import { unlock, wake, sfx, music, roomTrack, bossTrack, musicDone, musicPrefetch, musicPreload, musicRelease, musicLeft, scenSongNext, dealScenSong } from './audio.js';
import { makeTitle } from './title.js';
import { applySecret } from './secrets.js';
import { ALL_IDS } from './gear.js';
import { updateMagic, drawMagic, resetMagic, grant, equip } from './magic.js';
import { drawFamFloor, drawFamBehind } from './familiars.js';
import { drawSpellsUnder, drawSpellsTop } from './spellfx.js';
import { makePostFx } from './postfx.js';
import { updateOrb, drawOrb, drawOrbUnder, spawnOrb } from './soulorb.js';
import { after, watchEnding, beginEnding, updateEnding, drawEnding } from './ending.js';
import { filmTick, filmCamera, drawFilm, filmOut, drawOut } from './cine.js';   // a scene: who says what, and the camera on it
import { throneWatch } from './throne.js';   // Velscour: the talk on his throne, between his bodies, and when time stops
import { gateEnter, gateWatch, gateTick, gateCamera, drawGateBridge, drawGateSending, drawGateScene } from './gatescene.js';   // the Gate of Phobos: its drawbridge, and the scene on the bank
import { castlePlay, castleEnter, castleWatch, drawCastle, drawCastleFront, drawCastleTalk } from './castlescenes.js';   // whom he meets in the castle, and what is said (src/scenes/)
import { stonesEnter, stonesTick, drawStones, drawStonesFront } from './gatestones.js';   // the eleven stones over the Castle Gate of Phobos, its bolt and its grid
import { keepEnter, keepWatch, drawKeepGate, drawKeepFront } from './keepgate.js';   // the castle's own gate: its portcullis, and the scene before it
import { boxStart, report } from './blackbox.js';   // where the browser fell over, for a console that cannot say

// Two canvases, one over the other: the world below, and over it the HUD, the book, the touch controls and the title.
const wv = document.getElementById('world'), wctx = wv.getContext('2d', { alpha: false });
const cv = document.getElementById('view'), ctx = cv.getContext('2d');
for (const c of [wv, cv]) c.addEventListener('contextrestored', () => { c.getContext('2d').imageSmoothingEnabled = false; if (c === wv && G.room) { repaintAll(); dropGlows(); if (G.zatlas && G.zatlas !== 'zombie') G.zatlas = tintedZombies(G.room.area); } });   // (src/world.js; docs/MEMORY.md)
const post = makePostFx(wv);   // an optional screen filter over the world (src/postfx.js)
const Q = new URLSearchParams(location.search);
// what a save may point at: a room that exists and, if it names a spot, solid floor under it
saveRules((id, x, y) => { if (!Object.hasOwn(ROOMS, id)) return false; const r = ROOMS[id]; if (x === undefined) return true; return Number.isFinite(x) && Number.isFinite(y) && x > 8 && x < r.w * TILE - 8 && r.at(Math.floor(x / TILE), Math.floor((y + 2) / TILE)) === T.SOLID && r.at(Math.floor(x / TILE), Math.floor((y - 8) / TILE)) === T.AIR; }, heartfontSpot);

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
// the rest is night (the HUD sits over the bands). A room much lower than the view (the road is
// 304 px) takes the world one scale finer instead, if that is still wider than the HUD: a 1440x800 laptop at DPR 2
// sees the road at 576x304 x5, not 720x304 x4 between bands of night a quarter of the screen deep.
// G.ww x G.wh is the world's logical screen; v.ws its scale, v.k the world-to-HUD ratio, v.wx v.wy its corner in HUD pixels.
function fitOf(room) {   // how a room is seen: the world's scale, and how much of it the view takes in
  const v = G.view, low = (s) => room && v.RH / s > room.h * TILE * 1.1; let s = v.sw; if (low(s) && s + 1 < v.sc) s++;
  return [s, Math.min(Math.floor(v.RW / s) & ~1, room ? room.w * TILE : Infinity), Math.min(Math.floor(v.RH / s), room ? room.h * TILE : Infinity)];
}
const sameView = (t) => { if (!G.view || !G.room) return false; const a = fitOf(G.room), b = fitOf(t); return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; };
function fitWorld() {
  const v = G.view; if (!v) return;
  const [s, w, h] = fitOf(G.room);
  const ox = Math.floor((v.RW - w * s) / 2), oy = Math.floor((v.RH - h * s) / 2);
  G.ww = w; G.wh = h; v.ws = s; v.k = s / v.sc; v.wx = ox / v.sc; v.wy = oy / v.sc;
  if (wv.width !== w || wv.height !== h) { wv.width = w; wv.height = h; }
  wctx.imageSmoothingEnabled = false;
  wv.style.width = w * s / v.dpr + 'px'; wv.style.height = h * s / v.dpr + 'px'; wv.style.left = (v.dl + ox) / v.dpr + 'px'; wv.style.top = (v.dt + oy) / v.dpr + 'px';
  post.fit(s);
}
// The wide view: a room marked `wide`, or a boss awake and fighting (G.boss is set as soon as a boss stands in the
// room, asleep or not, for its life bar). The screen closes, the world steps out (or back in), and it opens again.
const over = (b) => b.dead || b.state === 'death' || b.state === 'remains';   // ('remains': beaten, and what is left of him stays)
const fighting = () => { const b = G.boss; return !!(b && !b.asleep && !over(b)); };
// (G.close: a scene that is two men talking is seen from where they stand, src/cine.js.)
// A fight won (G.won: bossDown in src/enemies.js), the view stays wide till he leaves the room, where the door's own closing
// covers the step in: closing it on the spot would black the screen out in the middle of the lord's death.
const wantWide = () => !G.close && !!(G.room && (G.room.wide || fighting() || (G.wide && G.won)));
function zoomCheck() {
  if (wantWide() === !!G.wide) return;
  G.fade = Math.min(1, G.fade + 0.3);
  if (G.fade >= 1) { G.wide = wantWide(); resize(); camera(true); }
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));

// the area's name goes up as he comes into it, not at every door inside it
// In a room where a lord waits (an arena, or the road's and the hall's open ground) its theme is fetched and the victory
// cue is fetched and decoded, so the cue can cut in the instant the lord falls.
function arriveArea() {
  const r = G.room, a = r.area || r.id; if (a !== G.areaShown) { G.areaShown = a; G.banner = { text: r.name, t: 0 }; }
  if (r.kind === 'boss' || (G.boss && !G.boss.dead)) { musicPrefetch(bossTrack(r, G.boss?.area)); musicPreload('victory'); }
}
// What plays, chosen every tick: the death cue while he lies dead, a boss's theme while one is awake, the victory cue the
// moment one falls (the fight's music is cut, not faded), one of the scenarios' ten songs while a scenario holds the doors, the shop's
// at a counter, and otherwise the area's. A change of area fades the old track out and brings the new one up; the
// victory cue hands back to the area's theme by a crossfade begun under its last chord (src/audio.js).
const XF_AT = 1.6, XF = 3.6;   // the crossfade starts this many seconds before the cue ends, and takes this long
let wasFighting = false, victory = 0, pick = null, scenSong = null, scenAsked = null;   // (scenSong: the one dealt to the scenario now running)
function score() {
  if (!G.lock) scenSong = null;
  const r = G.room, p = G.player; if (!r) return;
  if (G.scen && G.scen.phase === 'wait' && scenAsked !== G.scen) { scenAsked = G.scen; musicPrefetch(scenSongNext()); }   // one is about to spring: its song is fetched
  const f = fighting(); if (wasFighting && !f && G.boss && (G.boss.dead || G.boss.state === 'death')) victory = G.tick || 1; wasFighting = f;
  if (f || (p && p.dead)) victory = 0;
  else if (victory) { const left = musicLeft('victory'); if ((left !== null && left < XF_AT) || musicDone() || G.tick - victory > 60 * 22) { victory = 0; musicRelease('victory'); } }   // (22 s: it never came)
  const next = G.ending && G.ending.st !== 'close' ? 'credits' : p && p.dead ? 'gameover' : f ? bossTrack(r, G.boss?.area) : victory ? 'victory' : G.lock ? (scenSong ||= dealScenSong()) : G.shop ? 'shop' : roomTrack(r);
  music(next, pick === 'victory' && next !== 'gameover' ? { xfade: XF } : undefined); pick = next;
}
function goRoom(id, x, y, face) {
  if (G.slide) endSlide(); enterRoom(id); const p = G.player;
  if (x === undefined) [x, y] = G.room.start;
  if (!p) { G.player = makePlayer(x, y); if (face) G.player.face = face; } else { Object.assign(p, makePlayer(x, y), { face: face ?? p.face }); }
  if (!G.room.passing) G.save.room = id;   // (a place a scene goes through is not where the journey stands: src/dawn.js)
  G.boss = null; G.won = false; if (!!G.wide !== wantWide()) { G.wide = wantWide(); resize(); } else fitWorld();
  spawnRoom(); spawnDoors(); gateEnter(); keepEnter(); stonesEnter(); castleEnter(); resetMagic(); camera(true); markSeen(); armScenario(); after();
  arriveArea(); G.fade = 1; storeSave();
}
// Tear down the failed attempt before rebuilding the world from the saved sheet.
// goRoom handles the usual room resets, but buffs and notices normally travel through doors.
function riseAgain() {
  dropScenario(); force(null); clearInput();
  Object.assign(G, { player: null, rite: null, sip: null, buffs: {}, slowT: 0, freeze: 0, shake: 0,
    banner: null, msg: null, prompt: null, get: null, gets: [], got: null, ink: null, wantShop: null, wantWarp: null });
  if (G.practice) { G.save.hp = G.save.hpMax; G.save.mp = G.save.mpMax; }
  else {
    G.save = deathSave();
    restoreFloors(G.save.broken);
    nightfall();
  }
  goRoom(G.save.room, ...saveSpot(G.save));
}
// Up through a hatch or down through a trap: no cut, no fade. He keeps his speed and his stride, and the view climbs or
// sinks with him from the one room into the other (slide, below), so the way reads as one stair. Where a flight runs
// right through (src/stairs.js throughHatches) he goes over as the middle of him passes the floor between them, still
// walking; in the air, or by a trap with no stair, as his feet do.
const MID_UP = 26, MID_DOWN = 32;
function crossHatch() {
  const p = G.player, r = G.room; if (!r.gen || p.dead || G.cut) return;
  const near = p.y < 200 || p.y > G.rh - 60, cell = Math.floor(p.x / (CW * TILE)), at = (dir) => near && r.links.find((k) => k.dir === dir && k.i === cell);
  let dir = null, l = null;
  if (p.y < MID_UP) { l = at('N'); if (l && (p.onGround ? l.thru : p.vy < 0 && p.y < 0)) dir = 'N'; }
  else if (p.y > G.rh) { l = at('S'); if (l && p.y > G.rh + (l.thru ? MID_DOWN : 0)) dir = 'S'; }
  else if ((G.tick & 15) === 0 && near) { l = at(p.y < 200 ? 'N' : 'S'); if (l && Math.abs(p.x - (l.i * CW + l.hx + 3) * TILE) < 190) prefetchRoom(l.to); }   // what the next room is painted from is asked for as he comes to the stair
  if (!dir) return;
  const t = ROOMS[l.to], ox = (r.mapX - t.mapX) * CW * TILE, oy = (r.mapY - t.mapY) * CH * TILE, keep = { x: p.x + ox, y: p.y + oy, vx: p.vx, vy: p.vy }, walked = p.onGround, rode = p.ride, down = p.well && p.well === p.ride;
  G.cam.y = dir === 'N' ? 0 : Math.max(0, G.rh - G.wh); const cam = passInto(t, keep.x, keep.y, ox, oy, SLIDE); p.vx = keep.vx; p.vy = keep.vy;
  if (walked && rode) { const tx = Math.floor(p.x / TILE), ty = Math.floor((p.y - 0.01) / TILE); for (const yy of [ty, ty + 1, ty - 1]) { const q = t.at(tx, yy); if (q !== T.UP && q !== T.DOWN) continue; p.ride = flightFoot(tx, yy, q); const k = flightAt(t, tx, yy); if (k === 'ledge' || k === 'landing') p.flight = { tx, ty: yy, t: q, k }; break; } if (down) p.well = p.ride; }   // still on the stair he was on
  const th = (t.links.find((k) => k.to === r.id && k.dir === (dir === 'N' ? 'S' : 'N') && k.i === Math.floor(p.x / (CW * TILE))) || {}).thru, f = dir === 'S' ? floorAt(p.x, Math.max(0, p.y), G.rh) : null;
  p.safe = dir === 'N' && th ? [(th.c + 4 * th.d) * TILE + 8, (t.h - 2) * TILE] : [p.x, f ?? p.y];
  G.cam.x = Math.max(0, Math.min(cam.x, G.rw - G.ww)); G.cam.y = Math.max(0, Math.min(cam.y, G.rh - G.wh));
  markSeen(); arriveArea();
}
// He goes over into room t, to (x, y) in it, on his own two feet: the man is the same man (his scarf, his echoes, his
// stride), only counted from the new room's corner (ox, oy: the old room's, seen from there). The old room's picture is
// kept first, for the view to go by. Hands back where the view stood, in the new room's numbers.
const carry = (p, dx, dy) => { for (const a of [p.scarf, p.scarf2]) for (const n of a) { n.x += dx; n.px += dx; n.y += dy; n.py += dy; } for (const t of p.trail) { t.x += dx; t.y += dy; } };
function passInto(t, x, y, ox, oy, n) {
  const p = G.player, W0 = G.ww, H0 = G.wh, pic = snapWorld(), cam = { x: Math.round(G.cam.x) + ox, y: Math.round(G.cam.y) + oy };
  enterRoom(t.id); carry(p, x - p.x, y - p.y); p.x = x; p.y = y; p.flight = p.cameDown = p.ride = p.well = p.gr = null;
  G.save.room = t.id; G.boss = null; G.won = false; if (!!G.wide !== wantWide()) { G.wide = wantWide(); resize(); } else fitWorld();
  spawnRoom(); spawnDoors(); gateEnter(); keepEnter(); stonesEnter(); castleEnter(); resetMagic(); armScenario(); after();
  if (pic && G.ww === W0 && G.wh === H0) G.slide = { t: 0, n, x: cam.x, y: cam.y }; else { if (pic) was.width = was.height = 0; G.fade = 0.7; }
  G.swapped = true; return cam;
}
// The view going from one room into the next: over it, under it (crossHatch) or beside it (walkThrough). The old room is
// kept as one picture (he, and what goes about with him, left out of it), the new one is drawn live, and the two pass
// through the view as one place while he walks on. The two canvases it takes are let go as soon as it is done.
const SLIDE = 26, SLIDE_DOOR = 32; let was = null, now = null;
function snapWorld() {
  if (G.slide) endSlide(); const sh = G.shake; try { G.hideHim = true; G.shake = 0; render(true); G.hideHim = false; G.shake = sh; was = was || document.createElement('canvas'); was.width = wv.width; was.height = wv.height; const g = was.getContext('2d', { alpha: false }); if (!g) return false; g.drawImage(wv, 0, 0); return true; } catch (e) { G.hideHim = false; G.shake = sh; return false; }
}
function endSlide() { G.slide = null; for (const c of [was, now]) if (c) c.width = c.height = 0; }
function drawSlide(w, cx, cy) {
  const S = G.slide, u = Math.min(1, S.t / S.n), e = u * u * (3 - 2 * u), vx = Math.round(S.x + (cx - S.x) * e), vy = Math.round(S.y + (cy - S.y) * e);
  now = now || document.createElement('canvas'); if (now.width !== wv.width || now.height !== wv.height) { now.width = wv.width; now.height = wv.height; }
  const g = now.getContext('2d', { alpha: false }); if (!g || !was || !was.width) { endSlide(); return; } g.drawImage(wv, 0, 0);
  w.fillStyle = '#04030c'; w.fillRect(0, 0, G.ww, G.wh); w.drawImage(was, S.x - vx, S.y - vy);
  drawFamFloor(w, vx, vy); drawFamBehind(w, vx, vy); drawPlayer(w, vx, vy); drawMagic(w, vx, vy);   // (what of him is still in the old room: in the new one's picture he stands in his own place, behind what hangs before him)
  w.drawImage(now, cx - vx, cy - vy);
}
// Doors are walked through, not touched: the game takes his feet, he walks on into the doorway, and the view goes through
// the wall beside him into the next room (slide, above), where he comes out of the matching door still walking. Only
// where the two rooms are not seen at one size (a narrow room on a wide phone, a lord's arena seen wide) does the screen
// close and open again instead.
const WALK_OUT = 20, WALK_ON = 5, WALK_IN = 24;
function checkDoors() {
  const p = G.player, b = hbox(p); if (p.dead || G.cut) return;
  for (const d of G.room.doors) if (b[0] < d.x + d.w && b[0] + b[2] > d.x && b[1] < d.y + d.h && b[1] + b[3] > d.y) {
    if (G.lock) { const s = d.x + d.w / 2 > G.rw / 2 ? 1 : -1; p.x = s > 0 ? d.x - 7 : d.x + d.w + 7; p.vx = 0; return; }   // a scenario holds every way shut (src/scenario.js)
    if (!ROOMS[d.to]) { const s = d.x + d.w / 2 > G.rw / 2 ? 1 : -1; p.x = s > 0 ? d.x - 7 : d.x + d.w + 7; p.vx = 0; G.msg = { text: 'THE WAY ON IS NOT OPEN YET.', t: 0 }; return; }   // a way into a land not yet built
    const dir = d.x + d.w / 2 > G.rw / 2 ? 1 : -1; G.cut = { out: true, t: 0, dir, d, slide: (dir > 0) === (d.tx < ROOMS[d.to].w * TILE / 2) && sameView(ROOMS[d.to]) }; p.atk = null; if (p.state === 'dash' || p.state === 'crouch') p.state = 'idle'; if (p.face !== dir) p.face = dir;
    force({ [dir > 0 ? 'right' : 'left']: true }); if (!G.leaves || !G.leaves.some((l) => l.d === d)) sfx('door'); return; }   // a door with a leaf has already creaked open
}
function walkThrough() {
  const c = G.cut, p = G.player; c.t++;
  if (c.out && c.slide) {   // the view goes with him
    if (c.t < WALK_ON) return; const d = c.d, t = ROOMS[d.to], into = c.dir, ox = into > 0 ? -G.rw : t.w * TILE, x0 = p.x + ox, x = into > 0 ? 9 : t.w * TILE - 9;
    passInto(t, x, d.ty, ox, d.ty - (d.y + d.h), SLIDE_DOOR); if (G.slide) G.slide.off = Math.round(x0 - x);   // (the thickness of a wall he is still to cross: he is drawn that far back, and makes it up as he walks)
    p.vy = 0; p.onGround = true; p.anim = p.state = 'run'; p.face = into; p.safe = [x, d.ty]; camera(true); markSeen(); arriveArea();
    G.cut = { out: false, t: 0, dir: into }; arrive(p.x, p.y); force({ [into > 0 ? 'right' : 'left']: true }); return; }
  if (c.out) { G.fade = Math.min(1, c.t / (WALK_OUT - 4)); if (c.t < WALK_OUT) return;
    const d = c.d, into = d.tx < ROOMS[d.to].w * TILE / 2 ? 1 : -1; goRoom(d.to, into > 0 ? 9 : ROOMS[d.to].w * TILE - 9, d.ty, into);
    G.player.anim = 'run'; G.player.state = 'run'; G.cut = { out: false, t: 0, dir: into }; arrive(G.player.x, G.player.y); force({ [into > 0 ? 'right' : 'left']: true }); return; }
  if (c.t >= WALK_IN) { G.cut = null; force(null); p.safe = [p.x, p.y]; storeSave(); }
}
function lateArt() { const fl = decoReady(); if (fl) for (const l of fl) G.lights.push({ ...l, flame: true, cy: l.y + 4 }); }   // the area's props came in after the room was painted
function update() {
  book.on = !!(G.menu || G.shop); poll();
  // Read at leisure, even between two patrols. Freeze the simulation clock
  // too, so an enemy wind-up cannot expire behind the page.
  if (G.msg?.board) {
    if (pressed.up) { G.msg = null; sfx('tick'); return; }
    if (!held.left && !held.right && !held.down && !pressed.menu && !pressed.jump &&
        !pressed.dash && !pressed.attack && !pressed.attack2 && !pressed.spell && !pressed.potion) {
      G.msg.t = Math.min(40, G.msg.t + 1);
      return;
    }
    G.msg = null;
  }
  G.tick++; score(); updateSoundscape();
  if (G.fade > 0 && !(G.cut && G.cut.out)) G.fade = Math.max(0, G.fade - 0.06);
  if (G.ending) { updateEnding(); return; }   // the end of the journey (src/ending.js): the world waits under it
  if (G.wantHome) {   // the ending's "Home to Bellmourn": he wakes by the font in the market's Pilgrims' Court at dawn, and the town has things to say (src/lore.js)
    G.wantHome = false; const r = ROOMS.bellmourn_market, f = r && r.ents.find((e) => e.type === 'save');
    if (f) { goRoom('bellmourn_market', f.x - 56, f.y, 1); G.msg = { text: 'DAWN OVER BELLMOURN. AT MIDNIGHT THE BELL KEPT ITS PEACE, AND NOW THE EAST IS GREY.', t: 0, life: 320 }; }
    return;
  }
  if (touchUI.edit) { updateTouchEdit(); return; }   // the touch controls being moved (the book's Controls page): the world waits
  if (G.menu) { updateMenu(); return; }
  if (G.warpSel) { updateWarp(); if (G.warpSel) idleWay(walkUnderMap); return; }   // the world waits, but the platform goes on glowing about him
  if (G.shop) { updateShop(); return; }
  if (G.got) { updateGot(); return; }   // the notice of a relic found, or of a machine worked: the world waits while he reads it
  if (G.cine) {   // a scene (src/cine.js; the first of them, at the Gate of Phobos, src/gatescene.js): it walks him, and the world waits on it
    if (G.cine.film) { filmTick(); if (G.goto) { const C = G.cine, g = G.goto; G.goto = null; goRoom(g.id, g.x, g.y, g.face); G.cine = C; if (g.then) g.then(); } } else gateTick();
    { const fl = decoReady(); if (fl) for (const l of fl) G.lights.push({ ...l, flame: true, cy: l.y + 4 }); }   // (a scene may go through rooms whose pictures are still coming)
    updatePlayer(); updateDoors(); updateFx(); if (G.cine) { if (G.cine.film) { zoomCheck(); filmCamera(); } else gateCamera(); } if (G.shake > 0) G.shake *= 0.86; if (G.shake < 0.4) G.shake = 0; return;
  }
  if (tickTrial()) { lateArt(); return; }   // a trial's clock, and its board while it is up (src/trials.js)
  tickHud(); // banners, messages and the bars' lag run on game ticks, not on however often the screen is drawn
  if (G.cut) { if (G.slide && ++G.slide.t > G.slide.n) endSlide(); walkThrough(); updatePlayer(); updateDoors(); updateFx(); camera(G.cut && !G.cut.out && G.cut.t < 2); return; }   // nothing can touch him in a doorway
  if (pressed.menu && !G.player.dead && !G.rite) { openMenu(); return; }
  if (pressed.potion && !G.player.dead && !G.rite) quaff();   // a draught is drunk on his feet, in the thick of it: never from the book
  G.save.time++;
  if (G.freeze > 0) { G.freeze--; updateFx(); return; }
  lateArt();
  { const rr = tickRite(); if (rr && rr.go) { warpTo(rr.go); return; } }   // the rites of the font and the ring
  stepLamp(); stepGins(); updatePlayer();   // (what he stands on moves first, and takes him with it)
  if(G.boss?.bounds&&fighting()){
    const [left,right]=G.boss.bounds,p=G.player;
    const x=clamp(p.x,left+8,right-8);
    if(x!==p.x){p.x=x;p.vx=0}
  }
  gateWatch(); keepWatch(); stonesTick(); castleWatch(); throneWatch(); if (G.slide && ++G.slide.t > G.slide.n) endSlide(); crossHatch(); updateDoors(); updateEnemies(); updateNight(); updateGins(attackBox(G.player)); updateOrb(); updateScenario(); updateMagic(); updateFx(); checkDoors(); zoomCheck(); camera(); filmOut(); if (G.tick % 20 === 0) markSeen(); watchBarred(); updateHunt(); updateFeats();
  if (G.shake > 0) G.shake *= 0.86; if (G.shake < 0.4) G.shake = 0;
  // A pickup, trader or Wayring on the lethal tick must not trap the death screen.
  if (G.player.dead && !G.trial) {
    G.got = G.wantShop = G.wantWarp = null;
    if (G.player.dead > 150 && (pressed.jump || pressed.attack || G.player.dead > 420)) riseAgain();
    return;
  }
  watchEnding();
  if (G.wantShop) { openShop(G.wantShop); G.wantShop = null; return; }
  if (G.wantWarp) { if (!G.trial) openChart(G.wantWarp); G.wantWarp = null; return; }
  if (G.tick % 300 === 0 && G.player.onGround && !G.player.dead) storeSave();   // the autosave: every five seconds on his feet
}

// ---- the Wayrings: every one he has stood by is a way back to it. He chooses on the map (src/waychart.js), standing in the
// platform's light the while; then the ring he stands on carries him (src/shrines.js)
function updateWarp() {
  const id = updateChart(); if (!id) return;
  const p = G.player, here = G.ents.find((e) => e.type === 'warp' && Math.abs(e.x - p.x) < 80); if (here) { prefetchRoom(id); startWarp(here, id); } else warpTo(id);
}
// his own tick with nothing pressed but `dir`, while the buttons are the map's
function walkUnderMap(dir) { const h = { ...held }, q = { ...pressed }; for (const a in held) held[a] = a === dir; for (const a in pressed) pressed[a] = false; updatePlayer(); updateFx(); Object.assign(held, h); Object.assign(pressed, q); }
// he is set down on the far ring
function warpTo(id) { const t = ROOMS[id]; t.at(0, 0); const st = t.ents.find((e) => e.type === 'warp'); if (st) goRoom(id, st.x, st.y); else goRoom(id); const e = G.ents.find((q) => q.type === 'warp'); if (e) arriveWarp(e); }
// a boss's life, under the head of the screen (at the foot it lay over the floor he fights on in the wide view)
function drawBossBar(ctx) {
  const b = G.boss; if (!b || b.asleep || b.noBar || over(b) || G.banner) return;   // the banner (his name as he wakes) has the head of the screen first
  const w = Math.min(220, G.vw - 80), x = (G.vw - w) >> 1, y = 50 + (G.safe ? G.safe.t : 0), f = Math.max(0, b.hp / b.hpMax);
  veil(ctx, x - 2, y - 11, w + 4, 18, '#04030c', 12); ctx.fillStyle = '#2a0410'; ctx.fillRect(x, y, w, 4); ctx.fillStyle = '#d42a2a'; ctx.fillRect(x, y, Math.round(w * f), 4); ctx.fillStyle = '#ff7a6a'; ctx.fillRect(x, y, Math.round(w * f), 1);
  if (lordHasBar(b)) { veil(ctx, x - 2, y + 7, w + 4, 4, '#04030c', 12); drawLordBar(ctx, b, x, y + 6, w); }   // how near he is to staggering
  text(ctx, b.name.toUpperCase(), G.vw >> 1, y - 9, '#f2e6c8', { align: 0.5 });
}
// a dark room: black but for a pool of sight round him (wider with the Soul Lantern), its edge dithered
function drawDark(ctx, px, py, R) {
  for (let y = 0; y < G.wh; y += 2) {
    const dy = y - py, w0 = R * R - dy * dy, w1 = (R + 18) * (R + 18) - dy * dy;
    if (w1 <= 0) { ctx.fillStyle = '#04030c'; ctx.fillRect(0, y, G.ww, 2); continue; }
    const a = Math.sqrt(w1), b = w0 > 0 ? Math.sqrt(w0) : 0;
    ctx.fillStyle = '#04030c'; ctx.fillRect(0, y, Math.max(0, px - a), 2); ctx.fillRect(px + a, y, G.ww, 2);
    veil(ctx, px - a, y, a - b, 2, '#04030c', 10); veil(ctx, px + b, y, a - b, 2, '#04030c', 10);
  }
}
// core: lights carried into a dark room. A foe may carry pools of sight (e.glows = [[x, y, r], ...], world px) and a foe's
// missile one (s.glow = r): the dark is cleared in each as round him, their edges dithered the same way. Spans are
// merged row by row in reused buffers (no allocation in the frame); with no pools the plain drawDark above is used.
const POOL = new Float32Array(144), SPO = new Float32Array(96), SPI = new Float32Array(96), PMAX = 141;
const FLAME = 40, FLAME_BIG = 56;   // px: the pool a candle's or a torch's flame opens in the dark; a brazier's
function darkPools(cx, cy) {
  let n = 0;
  for (const e of G.enemies) if (e.glows && !e.dead && !e.asleep) for (const g of e.glows) if (n < PMAX && g[2] > 0) { POOL[n++] = g[0] - cx; POOL[n++] = g[1] - cy; POOL[n++] = g[2]; }
  for (const s of G.foeShots || []) if (s.glow && !s.dead && n < PMAX) { POOL[n++] = s.x - cx; POOL[n++] = s.y - cy; POOL[n++] = s.glow; }
  for (const g of G.gins || []) if (g.k === 'dbell' && g.bx && n < PMAX) { POOL[n++] = g.bx + 6 - cx; POOL[n++] = g.y * 16 - 36 - cy; POOL[n++] = 66; }   // (the salvors' bell carries its lantern with it)
  for (const g of G.gins || []) if (n < PMAX - 1) { if (g.k === 'wick' && g.lit > 0) { POOL[n++] = g.x * 16 + 8 - cx; POOL[n++] = g.y * 16 + 6 - cy; POOL[n++] = g.lit < 40 ? 40 + g.lit : 88; } else if (g.k === 'cart') { POOL[n++] = g.at.x + g.at.way * 22 - cx; POOL[n++] = g.at.y - 22 - cy; POOL[n++] = 58; } }   // (a lamp struck alight, and the one on the nose of a tub)
  for (const h of G.room.hoods || []) if (n < PMAX) { POOL[n++] = h[0] * 16 + 40 - cx; POOL[n++] = h[1] * 16 - 84 - cy; POOL[n++] = 78; }   // (and those that hang still are lit from rim to rim)
  // the room's own flames: each lit candle, torch, lamp and brazier opens a little pool round its flame, so the way (its
  // doors, the feet of its stairs, the ends of its walks) reads before he carries a light. A broken, cold or snuffed one
  // opens none; only those on the screen or about it are counted.
  const VW = G.ww || G.vw, VH = G.wh || G.vh;
  if (G.lights) for (const l of G.lights) { if (n >= PMAX) break;
    const o = l.ent; if (o ? o.broken || o.cold || o.out : !l.flame) continue;
    const r = l.big ? FLAME_BIG : FLAME, x = l.x - cx, y = (l.cy ?? l.y) - cy;
    if (x < -r - 18 || x > VW + r + 18 || y < -r - 18 || y > VH + r + 18) continue;
    POOL[n++] = x; POOL[n++] = y; POOL[n++] = r; }
  // a room painted whole says itself where its lamps are seen to reach (its painter's `air.glow`)
  const A = G.art?.air?.glow; if (A) for (const [gx, gy, r] of A) { if (n >= PMAX) break; const x = gx - cx, y = gy - cy; if (x > -r - 18 && x < VW + r + 18 && y > -r - 18 && y < VH + r + 18) { POOL[n++] = x; POOL[n++] = y; POOL[n++] = r; } }
  return n;
}
// sorted, merged spans [x0, x1, x0, x1, ...] in place; returns how many numbers are left
function mergeSpans(S, n) {
  for (let i = 2; i < n; i += 2) { const a = S[i], b = S[i + 1]; let j = i - 2; while (j >= 0 && S[j] > a) { S[j + 2] = S[j]; S[j + 3] = S[j + 1]; j -= 2; } S[j + 2] = a; S[j + 3] = b; }
  let m = 0; for (let i = 0; i < n; i += 2) { if (m && S[i] <= S[m - 1]) S[m - 1] = Math.max(S[m - 1], S[i + 1]); else { S[m++] = S[i]; S[m++] = S[i + 1]; } }
  return m;
}
function drawDarkPools(ctx, px, py, R, n) {
  const VW = G.ww || G.vw, VH = G.wh || G.vh; POOL[n] = px; POOL[n + 1] = py; POOL[n + 2] = R; n += 3;
  for (let y = 0; y < VH; y += 2) {
    let no = 0, ni = 0;
    for (let k = 0; k < n; k += 3) { const r = POOL[k + 2], dy = y - POOL[k + 1], w1 = (r + 18) * (r + 18) - dy * dy; if (w1 <= 0 || no > 94) continue;
      const a = Math.sqrt(w1), w0 = r * r - dy * dy; SPO[no++] = POOL[k] - a; SPO[no++] = POOL[k] + a; if (w0 > 0) { const b = Math.sqrt(w0); SPI[ni++] = POOL[k] - b; SPI[ni++] = POOL[k] + b; } }
    ctx.fillStyle = '#04030c';
    if (!no) { ctx.fillRect(0, y, VW, 2); continue; }
    no = mergeSpans(SPO, no); ni = mergeSpans(SPI, ni);
    let x = 0; for (let i = 0; i < no; i += 2) { if (SPO[i] > x) ctx.fillRect(x, y, SPO[i] - x, 2); x = Math.max(x, SPO[i + 1]); } if (x < VW) ctx.fillRect(x, y, VW - x, 2);
    // the dithered rims: what the outer spans hold that no inner span clears
    let j = 0; for (let i = 0; i < no; i += 2) { let a = SPO[i]; const b = SPO[i + 1];
      while (a < b) { while (j < ni && SPI[j + 1] <= a) j += 2; if (j >= ni || SPI[j] >= b) { veil(ctx, a, y, b - a, 2, '#04030c', 10); break; } if (SPI[j] > a) veil(ctx, a, y, SPI[j] - a, 2, '#04030c', 10); a = SPI[j + 1]; } }
  }
}
function render(bare = false) {
  const S = G.slide, off = !bare && S && S.off && S.t < 16 ? Math.round(S.off * (1 - S.t / 16)) : 0, p = G.player; if (!off) { paint(bare); return; }
  p.x += off; carry(p, off, 0); paint(bare); carry(p, -off, 0); p.x -= off;
}
function paint(bare) {
  const sk = G.shake ? G.shake * jolt() : 0, sx = sk ? Math.round((Math.random() - 0.5) * sk) : 0, sy = sk ? Math.round((Math.random() - 0.5) * sk) : 0;   // (as much of it as he will have: src/settings.js)
  const cx = Math.round(G.cam.x) + sx, cy = Math.round(G.cam.y) + sy, lights = liveLights();
  const w = wctx;   // the world, on the lower canvas
  const film = G.cine && G.cine.film && !bare ? G.cine : null;
  if (film && film.stage) { film.stage(w, cx, cy, film); post.draw(cx, cy); ctx.clearRect(0, 0, G.vw, G.vh); touchUI.live = false; drawFilm(ctx); if (G.fade > 0) veil(ctx, 0, 0, G.vw, G.vh, '#04030c', Math.ceil(G.fade * 4) * 4); return; }   // a scene that is its own picture (the dawn, from the wall)
  drawSky(w, cx, cy);
  drawCitySky(w, cx, cy);          // rain seen through a roofed room's arches
  drawLayer(w, 'back', cx, cy);
  drawTownFar(w, cx, cy);          // Bellmourn's: the smoke of its chimneys, the bats, the inn's horse (src/townair.js)
  drawCityFar(w, cx, cy);          // the city's painted rooms: the smoke of their fires (src/cityair.js)
  drawHearths(w, cx, cy);
  drawPools(w, 'back', cx, cy);    // each standing candle's light on the masonry (gone when the candle is broken)
  drawWorks(w, cx, cy);            // the Clockwork Tower's wheels, weights and pendulums, on its back walls (src/clockair.js)
  drawFoundry(w, cx, cy);          // the Foundry's wheel, bellows, hammers, mill and crane (src/foundryair.js)
  drawGlass(w, cx, cy, drawPlayer, drawLikeness, likenessOf);   // the Gallery of Mirrors' glasses, and who is in them (src/glassair.js)
  drawBeasts(w, cx, cy);           // the Menagerie's beasts, behind their bars (src/beastair.js)
  drawFlora(w, cx, cy);            // the Conservatory's flowers, its engine, and what flies about in it (src/leafair.js)
  drawArms(w, cx, cy);             // the light on the Armoury's blades as he goes by them (src/armsair.js)
  drawPendulum(w, cx, cy, LODGE_CLOCK);       // the clock where he wakes: over the pool, so candlelight never hides it
  drawDecals(w, G.wallDecals, cx, cy);
  animateRoom(w,cx,cy);
  drawLayer(w, 'tiles', cx, cy);
  drawGateBridge(w, cx, cy);       // the Gate of Phobos: the leaf of its drawbridge and the chains it hangs on (src/gatescene.js)
  drawPools(w, 'tiles', cx, cy);
  drawLiquidsBack(w, cx, cy);      // the body of a river in the wood, behind everyone in it (src/enemies.js)
  animateSurfaces(w,cx,cy,lights);
  drawDrift(w, cx, cy);            // what hangs in the area's air: embers, dust, rime, spores (src/drift.js)
  drawWoodAir(w, cx, cy);          // the Gallowswood's: leaves, fireflies, corpse-lights, ash and sparks (src/woodair.js)
  drawTownAir(w, cx, cy);          // Bellmourn's: moths, leaves, mist, what comes off the stalls (src/townair.js)
  drawCityAir(w, cx, cy);          // theirs too: sparks, ash, crows, what glints on the water (src/cityair.js)
  drawLights(w, lights, cx, cy);   // light pools lie on the wall and the floor: behind every prop, drop, enemy and the hero
  drawOrbUnder(w, cx, cy);         // a fallen lord's soul lights the wall behind it (src/soulorb.js)
  drawFoesBack(w, cx, cy);
  drawDoors(w, cx, cy); drawScenario(w, cx, cy);            // the doors, turned in 3D on their hinges: behind everyone who walks through them
  drawFeats(w, cx, cy);            // the winged posts of a room that can be crossed off its floor (src/feats.js)
  drawGins(w, cx, cy);             // what moves in the room by itself, and carries him (src/gins.js)
  drawProps(w, cx, cy);
  drawStones(w, cx, cy);           // the Castle Gate of the city: its lit stones, its bolt, its grid (src/gatestones.js)
  drawKeepGate(w, cx, cy);         // the castle's gate: its grate, and the ear it listens with (src/keepgate.js)
  drawCastle(w, cx, cy);           // whoever stands in this room to be met, and what the projector shows (src/castlescenes.js)
  drawGateSending(w, cx, cy);      // Lord Velscour's sending over the moat, while the scene plays
  if (film && film.o.world) film.o.world(w, cx, cy, film);   // what a scene adds, behind him
  drawFx(w, cx, cy, false);
  drawDecals(w, G.decals, cx, cy);
  drawSpellsUnder(w, cx, cy);   // spells: floor glyphs, scorch and frost, things that stand behind the dead
  drawGibs(w, cx, cy);
  drawDrops(w, cx, cy);
  const him = !G.hideHim;   // (left out of the picture the old room is kept as while the view goes to the next: snapWorld)
  if (him) drawFamFloor(w, cx, cy); drawEnemies(w, cx, cy); if (him) drawFamBehind(w, cx, cy);   // a familiar's web under the dead; one that flies, behind him
  if (him) { drawTrial(w, cx, cy); drawStairMark(w, cx, cy); drawPlayer(w, cx, cy + ((film && G.player && G.player.pose && G.player.pose.up) || 0)); drawCastleFront(w, cx, cy); drawFoesFront(w, cx, cy); drawKeepFront(w, cx, cy); drawMagic(w, cx, cy); drawStonesFront(w, cx, cy); }
  drawNight(w, cx, cy);            // a second night's sworn foes, and where a red one is about to burst (src/night.js)
  drawGinsFront(w, cx, cy);        // and what of it can hurt him, never hidden behind him
  drawOrb(w, cx, cy);              // the soul, its sparks, and the motes that pour into him
  drawLiquids(w, cx, cy);
  if (film && film.o.top) film.o.top(w, cx, cy, film);       // and before him
  drawFx(w, cx, cy, true);
  drawDavy(w, cx, cy);          // the miner's lamp at his belt (src/davy.js)
  drawBreath(w, cx, cy);        // his breath, in the Drowned Quarter (src/tide.js)
  drawShrineFront(w, cx, cy);   // the rites' motes and light, in front of him
  drawTownFront(w, cx, cy);     // Bellmourn: the smithy's steam
  drawWoodNear(w, cx, cy);         // a leaf or two close to the eye
  drawLayer(w, 'front', cx, cy);
  drawFore(w, cx, cy);          // the woods' trunks and leaves nearest the eye (src/world.js)
  drawTownTalk(w, cx, cy); drawCastleTalk(w, cx, cy);      // what the folk of Bellmourn say; and those who stayed where he met them in the castle
  drawSpellsTop(w, cx, cy);     // spells: what comes out of the sky in front of everything, and the flash
  if (G.room.dark && !(G.boss?.area === 'oubliette' && alternate && fighting())) { let n = darkPools(cx, cy); const light = G.save.abil.lantern && !hooded(), R = lampR();
    if (G.art?.air?.glow) { POOL[n++] = G.player.x - cx; POOL[n++] = G.player.y - 30 - cy; POOL[n++] = R; gloom(w, G.ww, G.wh, POOL, n, light ? 0.5 : R > 60 ? 0.62 : 0.8); }   // (a room painted whole: src/gloom.js)
    else if (n) drawDarkPools(w, G.player.x - cx, G.player.y - 30 - cy, R, n); else drawDark(w, G.player.x - cx, G.player.y - 30 - cy, R); }   // core: pools foes carry
  drawCrosses(w, cx, cy);   // (the mine's bad roofs: src/minework.js)
  if (bare) return;
  if (G.slide) drawSlide(w, cx, cy);
  post.draw(cx, cy);
  ctx.clearRect(0, 0, G.vw, G.vh);   // the upper canvas is see-through wherever nothing is drawn on it
  touchUI.live = false;              // a finger presses the touch controls only while they are drawn (drawTouch)
  if (G.ending) drawEnding(ctx); else if (G.cine) (G.cine.film ? drawFilm : drawGateScene)(ctx); else if (G.menu) drawMenu(ctx); else if (G.shop) drawShop(ctx); else if (G.warpSel) drawChart(ctx); else { drawOut(ctx); drawDeath(ctx); drawHud(ctx); drawBossBar(ctx); drawChart(ctx); if (G.got) drawGot(ctx); else if (!(G.trial && G.trial.board)) drawTouch(ctx); drawTrialHud(ctx); }
  if (G.fade > 0) veil(ctx, 0, 0, G.vw, G.vh, '#04030c', Math.ceil(G.fade * 4) * 4); // room changes close and open as a dither screen, never a blend
}

let last = 0, acc = 0, running = false, started = false;
// Leaving the page (another tab, the home screen, a call, the lock button): write the save at once, let go of every
// held input and open the book, so nothing is lost and he is not standing among the dead when the player comes back.
function away() { if (!started || !G.save) return; clearInput(); if (!G.ending && !G.cine && !G.menu && !G.shop && !G.got && !G.cut && !touchUI.edit && G.player && !G.player.dead && running) openMenu(); storeSave(); }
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
  while (acc >= STEP - 0.001 && n++ < 5) { update(); acc -= STEP; if (G.swapped) { G.swapped = false; acc = 0; last = performance.now(); break; } }   // (a room is built on the tick he comes into it: that time is not owed, or the view would leap through the wall instead of going)
  if (n >= 5 || acc < 0) acc = 0; if (n) { render(); flagWork(); }   // (flags' frames built after a frame where the browser has no idle time to give)
}
function start(slot = 0, fresh = false, name = '', told = false, trial = null) {   // a journey: the slot it is kept in, new or taken up again, and its name
  const night = trial && /^night:/.test(trial) && loadSave(slot); if (night) { slot = +trial.slice(6); trial = null; } useSlot(slot); if (fresh) wipeSave(slot); G.save = (!fresh && loadSave(slot)) || newSave(); if (fresh && name) G.save.name = name; G.player = null; if (night) G.save = nextNight(night); if (Q.has('night') && fresh && !night) G.save = nextNight(G.save); if (!trial) nightfall();   // the bell strikes midnight again (src/night.js)
  if (trial) { unlock(); resize(); beginTrial(trial, G.save, slot, goRoom); beginPlay(); return; }   // (src/trials.js)
  const secret = fresh ? applySecret(G.save, name) : null;   // a name that starts the journey otherwise (src/secrets.js)
  if (Q.get('scene') && Q.get('seen')) for (const k of Q.get('seen').split(',')) (G.save.loreSeen = G.save.loreSeen || {})['sc_' + k] = 1;   // (seen=r_death,...: as if he had been through those already)
  const tried = castlePlay(told, Q.get('scene'), Q.get('from') === '-1' ? -1 : 1);   // the castle's scenes are in a journey begun or taken up at the title; or one of them on its own
  unlock(); resize(); if (tried) goRoom(tried.room, tried.x, tried.y, tried.face); else if (Q.get('room') && ROOMS[Q.get('room')]) goRoom(Q.get('room')); else if (secret && secret.room) warpTo(secret.room); else goRoom(G.save.room, G.save.px, G.save.py);   // a journey resumes where he last stood
  if (Q.get('arena')) { const r = testArena(Q.get('arena')); if (r) goRoom(r.id); }   // a boss's arena on its own, for trying it
  if (Q.get('x')) { G.player.x = +Q.get('x') * TILE; G.player.y = (+Q.get('y') || 0) * TILE; camera(true); }
  if (Q.has('all')) for (const id of [...Object.keys(WEAPONS), ...ALL_IDS]) grant(id, true);   // every thing in the game, for trying them out
  for (const [k, v] of [['spell', Q.get('spell')], ['fam', Q.get('fam')]]) if (v && ALL_IDS.includes(v)) { grant(v, true); equip(k, v); }
  if (Q.get('abil')) for (const k of Q.get('abil') === 'all' ? Object.keys(ABILITIES) : Q.get('abil').split(',')) if (ABILITIES[k]) G.save.abil[k] = 1;   // relics, for trying the gates
  for (const slot of ['weapon', 'weapon2']) {
    const id = Q.get(slot);
    if (id && Object.hasOwn(WEAPONS, id)) { grant(id, true); equip(slot, id); }
  }
  if (night) { storeSave(); prologue('again'); }
  if (Q.has('prologue') || (told && fresh && !secret)) prologue(Q.get('prologue') || '');   // how he came to be here, as Lord Velscour tells it (src/prologue.js)
  if (Q.has('ending')) beginEnding(Q.get('ending'));   // the end on its own, for trying it
  beginPlay();
}
function beginPlay() {
  document.body.classList.remove('title'); document.body.classList.add('playing');
  running = true; started = true; acc = 0; last = performance.now(); requestAnimationFrame(loop);
}

// The title is drawn on the same canvas by the same loop of fixed steps; the game takes over when a journey is chosen.
let titleScreen = null;
function titleLoop(now) {
  if (started) return; requestAnimationFrame(titleLoop);
  acc += Math.min(100, now - last); last = now; let n = 0; const STEP = 1000 / 60, whole = Math.round(acc / STEP); if (Math.abs(acc - whole * STEP) < STEP * 0.25) acc = whole * STEP;
  while (acc >= STEP - 0.001 && n++ < 5 && !started) { poll(); if (Object.values(pressed).some(Boolean)) unlock(); titleScreen.update(); acc -= STEP; }   // (a controller's button is no event: this is its chance to wake the sound)
  if (n >= 5 || acc < 0) acc = 0; if (n && !started) titleScreen.draw(ctx);
}
async function boot() {
  if (Q.has('report')) { report(); return; }   // what this browser calls itself, and where it last fell over (src/blackbox.js)
  boxStart(); resize(); initTouch(); document.body.classList.add('title'); loadDoors();
  WAVE.on = true;   // flags out of doors wave in the game (src/flags.js; a room painted only to be looked at keeps them baked)
  // sound may only begin inside a real key press or touch, so every one of them is a chance to wake it
  for (const ev of ['pointerdown', 'keydown', 'touchend']) addEventListener(ev, () => unlock(), { passive: true });
  music('title');   // waits for the first touch or key (unlock) and starts with it
  titleScreen = makeTitle((slot, fresh, name, trial) => start(slot, fresh, name, true, trial), trialsOf); last = performance.now(); requestAnimationFrame(titleLoop);
  window.__game = { G, ART, title: titleScreen, step: (n = 1) => { for (let i = 0; i < n; i++) update(); render(); }, stop: () => { running = false; }, go: (...a) => goRoom(...a), bare: () => render(true), carry: (id) => { const e = G.ents.find((q) => q.type === 'warp'); if (e) startWarp(e, id); } };
  try { await loadArt((k) => titleScreen.setLoad(k)); } catch (e) { titleScreen.fail(e.message); throw e; }
  // Vespers remains available from a direct ?lords=vespers link.
  if (alternate) {
    const switcher = document.createElement('a');
    const url = new URL(location.href);
    url.searchParams.delete('lords');
    switcher.href = url.href;
    switcher.id = 'roster';
    switcher.textContent = 'Vespers · Return to Original';
    document.body.append(switcher);
  }
  titleScreen.setReady([0, 1, 2].map((i) => loadSave(i)), [0, 1, 2].map(tornSave)); wake();   // (only now: the music is not unpacked while the pictures are)
  if (!alternate && Q.has('practice')) {
    const {prepareFight} = await import('./practice.js');
    const entry = prepareFight(Q.get('practice'),Q.get('weapon'),Q.get('spell'));
    if (entry) {
      unlock(); resize(); goRoom(...entry); beginPlay(); return;
    }
    return;
  }
  if (Q.has('play')) start(+Q.get('slot') || 0, Q.get('play') === 'new', (Q.get('name') || '').toUpperCase());   // ?play=new&name=666 tries a secret
}
boot();

