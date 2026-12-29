// The two rites of the road.
//   The Heartfont (ent 'save'): a heart of blood-glass that beats over a font, in a guard that opens to him (src/heartfont.js draws
//   it and its blood). To rest, his blood goes out of him into the heart, it burns, and comes back to him whole: life and mana
//   restored, the journey written.
//   The Wayring (ent 'warp'): a platform he stands ON, and nothing behind it (src/wayring.js draws it and its storm). It wakes
//   under him and glows while he looks over the map for where to go (src/waychart.js); when he has chosen, the light swirls
//   up round him till he blinks out, and on the far platform it all runs backwards and leaves him standing.
// In the castle the font stands in a room of its own (kind 'save') in a chapel; Bellmourn's stands beside its Wayring in the Pilgrims' Court, the woods' two at the
// broken bridge (woods_5) and in the dell before the way-stones (woods_rest).
// src/enemies.js calls updateShrine / drawShrine for each; src/main.js ticks the rite and draws its front.
import { ROOMS, TILE, T } from './rooms.js';
import { G, storeSave, saveAtHeartfont, rnd, irnd, DRAUGHT } from './state.js';
import { stepWay, stormTo, flicker, still, drawWay, drawWayFront } from './wayring.js';
import { FONT, stepFont, drawFont, drawGift, giveTo, holdBreath, burn, giveBack } from './heartfont.js';
import { pressed, force, rawHeld, ACTIONS } from './input.js';
import { found } from './magic.js';
import { sfx } from './audio.js';
// the font's blood-glass is the same blood-magic Velscour hoards: it holds his place by drawing on it, and the debt is the world's
export const HEARTFONT_PACT = 'THE BLOOD-GLASS REMEMBERS YOU. DIE, AND YOU WAKE AT YOUR LAST HEARTFONT. ALL SINCE THEN IS LOST.';

const BLOOD = ['#5e0818', '#981020', '#d42a2a', '#ff7a6a', '#ffe3c6'], ICE = ['#1c4874', '#2e6c94', '#5296b4', '#8cc4d2', '#cceeee'];
let motes = [], room = null;
const fresh = () => { if (room !== G.roomId) { room = G.roomId; motes = []; } };

// ---------------------------------------------------------------- motes
// a mote flies a curve from a to b (kind 'to'), or drifts (kind 'up' / 'out'); colours step along a ramp with its age
function to(ax, ay, bx, by, R, life, o = {}) { const mx = (ax + bx) / 2 + rnd(-14, 14), my = Math.min(ay, by) - rnd(10, 34); motes.push({ k: 'to', ax, ay, bx, by, mx, my, R, t: 0, life, x: ax, y: ay, front: true, ...o }); }
function up(x, y, R, o = {}) { motes.push({ k: 'up', x, y, vx: rnd(-0.12, 0.12), vy: rnd(-0.95, -0.4), ph: rnd(6.28), R, t: 0, life: irnd(40, 90), ...o }); }
function out(x, y, R, sp, o = {}) { const a = rnd(6.28); motes.push({ k: 'out', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.3, R, t: 0, life: irnd(18, 34), front: true, ...o }); }
function stepMotes() {
  for (const m of motes) { m.t++;
    if (m.k === 'to') { const u = m.t / m.life, v = 1 - u; m.px = m.x; m.py = m.y; m.x = v * v * m.ax + 2 * v * u * m.mx + u * u * m.bx; m.y = v * v * m.ay + 2 * v * u * m.my + u * u * m.by; if (m.t >= m.life && m.hit) m.hit(m); }
    else if (m.k === 'up') { m.x += m.vx + Math.sin(m.t * 0.12 + m.ph) * 0.25; m.y += m.vy; }
    else { m.x += m.vx; m.y += m.vy; m.vx *= 0.94; m.vy = m.vy * 0.94 + 0.03; } }
  motes = motes.filter((m) => m.t < m.life);
}
function drawMotes(ctx, cx, cy, front) {
  for (const m of motes) { if (!!m.front !== front) continue; const u = m.t / m.life, R = m.R, c = R[Math.min(R.length - 1, Math.floor((m.k === 'to' ? 0.35 + u * 0.65 : 1 - u) * R.length))];
    const x = Math.round(m.x - cx), y = Math.round(m.y - cy); ctx.fillStyle = c;
    if (m.k === 'to') { ctx.fillRect(x, y, 2, 2); ctx.fillStyle = R[1]; ctx.fillRect(Math.round(m.px - cx), Math.round(m.py - cy), 2, 2); }   // a drop and the thread it draws behind it
    else if (m.k === 'up') { ctx.fillRect(x, y, 1, u < 0.6 ? 4 : 3); if (u < 0.35 && m.ph > 3) ctx.fillRect(x - 1, y + 1, 3, 1); }   // (a splinter of light, or a small cross)
    else ctx.fillRect(x, y, 2, 2); }
}
// ---------------------------------------------------------------- each frame, for each shrine in the room
export function updateShrine(e, p) {
  fresh(); e.t = (e.t || 0) + 1;
  if (e.type === 'warp') {
    const busy = G.rite && G.rite.e === e, on = stepWay(e, p, busy);
    if (e.t % (on ? 5 : 26) === 0) up(e.x + rnd(-44, 44), e.y - 20 - (e.up || 0), ICE, { front: Math.random() < 0.5 });
    if (e.first) { found({ way: G.room.name }); if (!still()) G.shake = Math.max(G.shake || 0, 3); for (let i = 0; i < 34; i++) out(e.x + rnd(-40, 40), e.y - 26, ICE, rnd(0.8, 3), { life: irnd(20, 44) }); storeSave(); }   // it wakes for good
    if (!on) e.quiet = 0; else if (e.quiet > 0) e.quiet--;   // (he has only now been set down on it: it does not ask him at once)
    if (on && !G.rite && !p.atk && !e.quiet) { G.prompt = { x: e.x, y: e.y - 116, foot: e.y, text: 'TRAVEL' }; if (pressed.up) G.wantWarp = e.id || G.roomId; }
    return;
  }
  stepFont(e, p, !!(G.rite && G.rite.e === e));
  // the first rest of a journey: what the font is, a slip hung over it when the notice has gone (src/lore.js)
  if (e.tell && !G.rite && !G.banner && !G.msg && Math.abs(p.x - e.x) < 200) { e.tell = false; (G.save.loreSeen = G.save.loreSeen || {}).heartfont_0 = 1; G.msg = { text: HEARTFONT_PACT, t: 0, x: e.x, y: e.y - 144, floor: e.y, life: 330 }; storeSave(); }
  if (!p.dead && !G.rite && Math.abs(p.x - e.x) < 62 && Math.abs(p.y - e.y) < 8 && p.onGround && !p.atk) {
    if (G.banner?.floor === undefined && G.msg?.floor === undefined) G.prompt = { x: e.x, y: e.y - 132, foot: e.y, text: G.practice ? '↑ REST' : '↑ REST AND SAVE' };
    if (pressed.up) G.rite = { kind: 'save', e, t: 0, hp: G.save.hp };
  }
}
export function drawShrine(ctx, e, cx, cy) {
  if (e.type === 'warp') drawWay(ctx, e, cx, cy); else drawFont(ctx, e, cx, cy);
  drawMotes(ctx, cx, cy, false);
}

// ---------------------------------------------------------------- the rites
// tickRite runs once a tick while G.rite is set and returns { go: roomId } on the tick the Wayring carries him off.
const STAND_OFF = 54, GIVE = 50, BURN = 58, BACK = 66, WHOLE = 116, SAVE_LEN = 136;   // (the font's clock: he gives, it holds a beat, it burns, it gives back, he is whole)
// Use the same clear side for the kneeling pose and the return. Some fonts back onto a stair.
function fontSide(room, e, x) {
  const side = x > e.x ? 1 : -1;
  const clear = (d) => {
    const y = Math.floor(e.y / TILE), at = e.x + d * STAND_OFF;
    for (const dx of [-6, 6]) {
      const col = Math.floor((at + dx) / TILE);
      if (room.at(col, y) !== T.SOLID) return false;
      for (let i = 1; i <= 4; i++) if (room.at(col, y - i) !== T.AIR) return false;
    }
    return true;
  };
  return clear(side) ? side : clear(-side) ? -side : 0;
}
export function heartfontSpot(id, x) {
  if (!Object.hasOwn(ROOMS, id)) return null;
  const room = ROOMS[id]; room.at(0, 0);   // build a lazy room before looking for the heart
  const e = room.ents.find((q) => q.type === 'save');
  return e ? [e.x + fontSide(room, e, x) * STAND_OFF, e.y] : null;
}
// the Wayring's clock, in ticks: the storm builds for GATHER, shuts, and the line of light it leaves takes LINE to go up. Arriving is the same, backwards
const GATHER = 74, LINE = 15, stormAt = (t) => 0.2 + 0.8 * Math.min(1, t / GATHER) ** 1.25;
// how far into his oath (the clip `vesperOath`) he is at each tick of the rite: he goes down on his knee as he gives, is held there while the
// heart drinks and burns, and only then does the rose window open behind him, as the blood comes home (it starts at the clip's 36th tick)
export const oathAt = (t) => Math.max(0, Math.round(t <= 20 ? t - 1 : t <= BACK ? 19 + (t - 20) * 16 / (BACK - 20) : 35 + (t - BACK) * 96 / (SAVE_LEN - BACK)));
export function startWarp(e, toRoom) { G.rite = { kind: 'warp', e, t: 0, to: toRoom }; sfx('wayOut'); }
export function arriveWarp(e) { G.rite = { kind: 'arrive', e, t: 0 }; if (G.player) G.player.gone = true; fresh(); }
const burst = (e, p, n) => { for (let i = 0; i < n; i++) out(p.x + rnd(-5, 5), e.y - 30 - rnd(4, 64), ICE, rnd(1, 4.2), { life: irnd(14, 30) }); };
// while he looks over the map the world waits, but he steps to the middle of the platform and its light goes on about him.
// (`walk` is the player's own tick, given the hold `h` of a button and nothing else: the buttons themselves are the map's)
export function idleWay(walk) {
  const p = G.player, e = G.ents.find((q) => q.type === 'warp' && Math.abs(q.x - p.x) < 60 && Math.abs(q.y - p.y) < 8); if (!e) return;
  const dx = e.x - p.x; walk(Math.abs(dx) > 2 ? (dx > 0 ? 'right' : 'left') : null); updateShrine(e, p); G.prompt = null; G.wantWarp = null; stepMotes(); }
export function tickRite() {
  fresh(); stepMotes();
  const r = G.rite; if (!r) return null; const p = G.player, e = r.e; if (!p || p.dead) { G.rite = null; force(null); return null; }
  r.t++; const t = r.t, chest = [p.x + p.face * 2, p.y - 38];
  if (r.kind === 'save') {
    const hx = e.x, hy = e.y - FONT.HEART;
    // The walk up to the heart is part of the rite. A hit before the burn cancels it.
    if (G.save.hp < r.hp) {
      if (t <= BURN) { G.rite = null; force(null); return null; }
      r.struck = true; if (t < WHOLE) r.t = WHOLE - 1;
    }
    r.hp = G.save.hp;
    // he stands a pace to one side of the font and faces it, so the blood crosses open air between them (its other side, if there is no floor on his)
    if (r.side === undefined) r.side = fontSide(G.room, e, p.x);
    const want = e.x + r.side * STAND_OFF, gap = want - p.x;
    if (!r.set) { if (Math.abs(gap) > 2 && t < 90) { force({ [gap > 0 ? 'right' : 'left']: true }); r.t = 0; r.walk = (r.walk || 0) + 1; if (r.walk < 90) return null; } r.set = true; r.t = 1; }
    force({}); p.face = -r.side; const u = r.t;
    if (u === 1) sfx('heartGive');
    if (u < GIVE) giveTo(e, u / GIVE); else if (u < BURN) holdBreath(e); else if (u > BACK && u <= WHOLE) giveBack(e, (u - BACK) / (WHOLE - BACK)); else if (u > WHOLE) e.give = 0;
    if (u === BURN) {
      const s = G.save;
      s.hp = r.hp = s.hpMax; s.mp = s.mpMax;
      r.filled = s.vials < DRAUGHT.rest; s.vials = Math.max(s.vials, DRAUGHT.rest);
      r.written = saveAtHeartfont(e);
      burn(e); sfx('heartBurn');
      if (!still()) {
        G.shake = Math.max(G.shake || 0, 3);
        for (let i = 0; i < 22; i++) out(hx + rnd(-8, 8), hy + rnd(-10, 10), BLOOD, rnd(1.2, 3.2), { life: irnd(16, 30) });
      }
    }
    if (!still() && u > BACK + 10 && u < WHOLE && u % 6 === 0) out(p.x + rnd(-6, 6), p.y - 40 + rnd(-12, 10), BLOOD, 0.7, { life: 12 });   // (it goes home in him)
    if (u === WHOLE) {
      const sub = r.filled ? 'LIFE AND MANA RESTORED. TWO DRAUGHTS TO CARRY.' : 'LIFE AND MANA RESTORED.';
      G.banner = r.written || G.practice
        ? { text: G.practice ? 'RESTED' : 'THE JOURNEY IS WRITTEN', sub, t: 0, floor: e.y }
        : { text: 'SAVED FOR THIS SESSION ONLY', sub: 'BROWSER STORAGE UNAVAILABLE.', t: 0 };
      sfx('get');
      if (!G.practice && !G.save.loreSeen?.heartfont_0) e.tell = true;
    }
    if (t >= SAVE_LEN || (r.struck && t >= WHOLE)) { G.rite = null; force(null); }
    return null;
  }
  if (r.kind === 'warp') {
    const any = ['jump', 'attack', 'dash'].some(rawHeld); if (!any) r.free = true; else if (r.free && t > 6) r.fast = true; if (r.fast && r.t < GATHER - 9) r.t = Math.min(GATHER - 9, r.t + 4);   // (whoever has seen it a hundred times hurries it with any button)
    const dx = e.x - p.x; force(Math.abs(dx) > 2 ? { [dx > 0 ? 'right' : 'left']: true } : {});     // he steps to the middle of it
    if (Math.abs(dx) > 2 && t > 6 && (r.wait = (r.wait || 0) + 1) < 40) r.t = 6;                      // (it waits for him, and not for ever)
    const c = stormAt(r.t), b = Math.max(0, Math.min(1, (r.t - GATHER) / LINE)); stormTo(e, r.t > GATHER ? 1 : c, b, 1); if (e.hot > 0) e.hot--;
    p.way = r.t < GATHER ? flicker(c, r.t) : null; if (r.t > 24 && r.t < GATHER && r.t % 3 === 0) up(e.x + rnd(-46, 46), e.y - 28, ICE, { vy: rnd(-3.6, -1.8), life: irnd(18, 34), front: Math.random() < 0.5 });
    if (r.t === GATHER) { sfx('wayGo'); p.gone = true; p.way = null; e.hot = 7; if (!still()) G.shake = Math.max(G.shake || 0, 4); burst(e, p, 40); }
    if (r.t >= GATHER + LINE + 6) { G.rite = null; return { go: r.to }; }
    return null;
  }
  // arriving: the same, run backwards. The line comes down, the storm opens and unwinds, and he is standing in it. A moment after the
  // flash he has the use of his legs if he wants them, and the storm goes on sinking without him (e.back, src/wayring.js)
  force({}); if (G.fade > 0.2) { r.t = 0; if (e.c !== undefined) e.up = 4; return null; }   // (not before the room is seen)
  if (!ACTIONS.some(rawHeld)) r.free = true;
  { const len = GATHER * 0.8, left = LINE + len - t, b = t <= LINE ? 1 - (t - 1) / LINE : 0;
    if (t === 1) sfx('wayIn'); if (e.hot > 0) e.hot--; stormTo(e, t <= LINE ? 1 : unwind(left), b, -1); p.way = t >= LINE ? flicker(e.c, left) : null;
    if (t === LINE) { p.gone = false; e.hot = 7; if (!still()) G.shake = Math.max(G.shake || 0, 4); burst(e, p, 40); }
    if (left <= 0 || (t > LINE + 6 && (['left', 'right'].some(rawHeld) || (r.free && ACTIONS.some(rawHeld))))) { p.way = null; e.back = Math.max(0, Math.round(left)); e.unwind = unwind; e.quiet = 50; e.on = true; G.rite = null; force(null); } }
  return null;
}
const unwind = (left) => stormAt(Math.max(0, left) / 0.8);
// in front of him: the motes, and the near side of the Wayring's storm
export function drawShrineFront(ctx, cx, cy) {
  for (const e of G.ents) if (e.type === 'warp') drawWayFront(ctx, e, cx, cy); else if (e.type === 'save') drawGift(ctx, e, cx, cy);
  if (room === G.roomId) drawMotes(ctx, cx, cy, true);
}
