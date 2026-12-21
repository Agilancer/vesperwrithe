// The two rites of the road (art: tools/art/shrines.mjs, in the `gates` atlas).
//   The Heartfont (ent 'save'): a shard of blood-glass afloat over a stone font. To rest, his blood goes out of him
//   into the shard, it flares, and comes back to him whole: life and mana restored, the journey written.
//   The Wayring (ent 'warp'): a rune-cut dais he stands ON. The runes wake, cold light climbs round him, he is gone,
//   and he is set down on the ring he chose.
// In the castle both stand in rooms of their own (kind 'save' / 'warp') with an apse or a hung halo behind them;
// Bellmourn has its own: the font before a carved stele, the dais between two way-stones.
// src/enemies.js calls updateShrine / drawShrine for each; src/main.js ticks the rite and draws its front.
import { G, storeSave, rnd, irnd } from './state.js';
import { ART, draw } from './assets.js';
import { pressed, force } from './input.js';
import { sfx } from './audio.js';
// the font's blood-glass is the same blood-magic Velscour hoards: it holds his place by drawing on it, and the debt is the world's
export const HEARTFONT_PACT = 'THE HEARTFONT IS BLOOD-GLASS, AND IT DRINKS THE SAME STOLEN MAGIC HE HOARDS. IT KEEPS YOUR PLACE. THE WORLD KEEPS THE DEBT.';
import { roomLv, CASTLE_LV } from './castle.js';

const BLOOD = ['#5e0818', '#981020', '#d42a2a', '#ff7a6a', '#ffe6c8'], ICE = ['#1c4874', '#2e6c94', '#5296b4', '#8cc4d2', '#cceeee'];
const town = () => !!(G.room && G.room.town), castle = () => !!(G.room && !G.room.town && roomLv(G.room) >= CASTLE_LV);   // only the castle's own rooms get the apse and the halo
const has = (n) => ART.atlases.gates && ART.atlases.gates.frames[n];
export const heartY = () => (town() ? -60 : -52);     // the shard's middle, from the floor
const DAIS = 7, DAIS_HALF = 30;                        // the dais's tread: how high, how far either way
let motes = [], room = null, flare = 0;
const fresh = () => { if (room !== G.roomId) { room = G.roomId; motes = []; flare = 0; } };

// he stands on the dais: his feet are drawn on its tread, with a step's rise at either end
export function daisLift(x, y) {
  for (const e of G.ents) if (e.type === 'warp' && Math.abs(y - e.y) < 6) { const d = Math.abs(x - e.x); if (d < DAIS_HALF + 4) return Math.round(DAIS * Math.min(1, (DAIS_HALF + 4 - d) / 5)); }
  return 0;
}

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
  motes = motes.filter((m) => m.t < m.life); if (flare > 0) flare--;
}
function drawMotes(ctx, cx, cy, front) {
  for (const m of motes) { if (!!m.front !== front) continue; const u = m.t / m.life, R = m.R, c = R[Math.min(R.length - 1, Math.floor((m.k === 'to' ? 0.35 + u * 0.65 : 1 - u) * R.length))];
    const x = Math.round(m.x - cx), y = Math.round(m.y - cy); ctx.fillStyle = c;
    if (m.k === 'to') { ctx.fillRect(x, y, 2, 2); ctx.fillStyle = R[1]; ctx.fillRect(Math.round(m.px - cx), Math.round(m.py - cy), 2, 2); }   // a drop and the thread it draws behind it
    else ctx.fillRect(x, y, 1, m.k === 'up' && u < 0.5 ? 2 : 1); }
}
// a hard dithered disc of light, cached (the way a flame's light is drawn: src/fx.js)
const discs = new Map();
function glow(ctx, x, y, R, c0, c1) {
  const key = R + c0 + c1 + ((x + y) & 1); let c = discs.get(key);
  if (!c) { const S = R * 2 + 1; c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), par = (x + y) & 1; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const d = Math.hypot(i - R, j - R) / R; if (d > 1 || ((i + j + par) & 1)) continue; g.fillStyle = d < 0.5 ? c0 : c1; g.fillRect(i, j, 1, 1); } discs.set(key, c); }
  ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(c, Math.round(x) - R, Math.round(y) - R); ctx.globalCompositeOperation = 'source-over';
}

// ---------------------------------------------------------------- each frame, for each shrine in the room
export function updateShrine(e, p) {
  fresh(); e.t = (e.t || 0) + 1;
  if (e.type === 'warp') {
    const busy = G.rite && G.rite.e === e, on = Math.abs(p.x - e.x) < DAIS_HALF && Math.abs(p.y - e.y) < 8 && p.onGround;
    e.lit = busy ? 3 : on ? 2 : (e.t >> 4) % 4 < 2 ? 1 : 0;
    if (e.t % (busy ? 1 : on ? 4 : 9) === 0) up(e.x + rnd(-24, 24), e.y - DAIS - 1, ICE, busy ? { vy: rnd(-2.6, -1.2), life: irnd(30, 60), front: Math.random() < 0.6 } : { front: Math.random() < 0.4 });
    if (on && !G.rite && !p.atk) { G.prompt = { x: e.x, y: e.y - 84, text: 'WARP' }; if (pressed.up) G.wantWarp = e.id || G.roomId; }
    return;
  }
  // the font: a drop falls from the shard's point into the bowl now and then; three motes ride round it
  const hy = e.y + heartY();
  if (e.t % 46 === 0) motes.push({ k: 'out', x: e.x + 0.5, y: hy + 13, vx: 0, vy: 0.5, R: BLOOD, t: 0, life: 16 });
  if (e.t % 46 === 16) for (let i = 0; i < 3; i++) out(e.x + rnd(-2, 2), hy + 20, BLOOD, 0.5, { life: 10, front: false });
  if (!G.rite && Math.abs(p.x - e.x) < 30 && Math.abs(p.y - e.y) < 8 && p.onGround && !p.atk) { G.prompt = { x: e.x, y: e.y + heartY() - 28, text: 'REST' }; if (pressed.up) G.rite = { kind: 'save', e, t: 0 }; }
}
export function drawShrine(ctx, e, cx, cy) {
  const x = e.x - cx, y = e.y - cy;
  if (e.type === 'warp') {
    if (!has('warp_0')) { ctx.fillStyle = '#4c4f76'; ctx.fillRect(x - 30, y - 7, 60, 7); return; }
    if (castle() && G.room.kind === 'warp') { const top = y - 196; ctx.fillStyle = '#232a40'; for (const dx of [-44, -16, 16, 44]) for (let yy = top - 160; yy < top; yy += 2) ctx.fillRect(x + dx, yy, 1, 1); draw(ctx, 'gates', 'warp_room', e.x - cx, top); glow(ctx, x, top + 84, 26, '#122a52', '#0a1430'); }
    draw(ctx, 'gates', (town() ? 'warp_town_' : 'warp_') + (e.lit || 0), e.x - cx, y);
    if (e.lit > 1) glow(ctx, x, y - 20, 13, '#1c4874', '#0a1430');
  } else {
    if (!has('save')) { ctx.fillStyle = '#7a6c84'; ctx.fillRect(x - 14, y - 34, 28, 34); return; }
    if (castle() && G.room.kind === 'save') draw(ctx, 'gates', 'save_room', e.x - cx, y);
    draw(ctx, 'gates', town() ? 'save_town' : 'save', e.x - cx, y);
    const t = e.t || 0, bob = Math.round(Math.sin(t * 0.045) * 2), hy = y + heartY() + bob, f = flare > 0 ? 3 : (t >> 3) % 6;
    if (flare > 36) { ctx.fillStyle = '#ffe6c8'; ctx.fillRect(Math.round(x) - 9, Math.round(hy) - 1, 19, 3); ctx.fillRect(Math.round(x) - 1, Math.round(hy) - 15, 3, 31); }   // the flare's one hard frame: a cross of light
    glow(ctx, x, hy, flare > 0 ? 24 : 13 + (f === 3 ? 2 : 0), '#5e0818', '#2a0410');
    for (let i = 0; i < 3; i++) { const a = t * 0.05 + i * 2.09; if (Math.sin(a) < 0) { ctx.fillStyle = BLOOD[1]; ctx.fillRect(Math.round(x + Math.cos(a) * 10), Math.round(hy + 3 + Math.sin(a) * 3), 1, 1); } }
    draw(ctx, 'gates', 'heart_' + f, e.x - cx, hy);
    for (let i = 0; i < 3; i++) { const a = t * 0.05 + i * 2.09; if (Math.sin(a) >= 0) { ctx.fillStyle = BLOOD[3]; ctx.fillRect(Math.round(x + Math.cos(a) * 10), Math.round(hy + 3 + Math.sin(a) * 3), 1, 1); } }
  }
  drawMotes(ctx, cx, cy, false);
}

// ---------------------------------------------------------------- the rites
// tickRite runs once a tick while G.rite is set and returns { go: roomId } on the tick the Wayring carries him off.
const STAND_OFF = 30, SAVE_LEN = 132, WARP_LEN = 66, ARRIVE_LEN = 40;
export function startWarp(e, toRoom) { G.rite = { kind: 'warp', e, t: 0, to: toRoom }; sfx('cast'); }
export function arriveWarp(e) { G.rite = { kind: 'arrive', e, t: 0 }; if (G.player) G.player.gone = true; fresh(); }
export function tickRite() {
  fresh(); stepMotes();
  const r = G.rite; if (!r) return null; const p = G.player, e = r.e; if (!p || p.dead) { G.rite = null; force(null); return null; }
  r.t++; const t = r.t, chest = [p.x + p.face * 2, p.y - 38];
  if (r.kind === 'save') {
    const hx = e.x, hy = e.y + heartY();
    // he stands a pace to one side of the font and faces it, so the blood crosses open air between them
    if (r.side === undefined) r.side = p.x <= e.x ? -1 : 1;
    const want = e.x + r.side * STAND_OFF, gap = want - p.x;
    if (!r.set) { if (Math.abs(gap) > 2 && t < 90) { force({ [gap > 0 ? 'right' : 'left']: true }); r.t = 0; r.walk = (r.walk || 0) + 1; if (r.walk < 90) return null; } r.set = true; r.t = 1; }
    force({}); p.face = -r.side;
    if (r.t === 1) sfx('cast');
    if (t < 48 && t % 2 === 0) to(chest[0] + rnd(-4, 4), chest[1] + rnd(-10, 12), hx + rnd(-2, 2), hy + rnd(-4, 4), BLOOD, irnd(22, 32));          // out of him, into the shard
    if (t === 56) { const s = G.save; s.hp = s.hpMax; s.mp = s.mpMax; s.room = G.roomId; s.px = e.x; s.py = e.y; storeSave(); flare = 40; G.shake = Math.max(G.shake || 0, 3); sfx('rise'); for (let i = 0; i < 26; i++) out(hx, hy, BLOOD, rnd(0.8, 2.6)); }
    if (t > 62 && t < 112 && t % 2 === 0) to(hx + rnd(-3, 3), hy + rnd(-5, 5), chest[0] + rnd(-3, 3), chest[1] + rnd(-8, 10), [...BLOOD].reverse(), irnd(20, 30), { hit: (m) => { for (let i = 0; i < 2; i++) out(m.bx, m.by, BLOOD, 0.6, { life: 10 }); } });   // and back to him, bright
    if (t === 112) { G.banner = { text: 'THE JOURNEY IS WRITTEN', sub: 'LIFE AND MANA RESTORED.', t: 0 }; sfx('get'); }
    // the first rest of a journey: what the font is, a slip hung over it under the notice (src/lore.js)
    if (t === 112 && G.save && !(G.save.loreSeen && G.save.loreSeen.heartfont_0)) { (G.save.loreSeen = G.save.loreSeen || {}).heartfont_0 = 1; G.msg = { text: HEARTFONT_PACT, t: 0, x: e.x, y: e.y, life: 330 }; storeSave(); }
    if (t >= SAVE_LEN) { G.rite = null; force(null); }
    return null;
  }
  if (r.kind === 'warp') {
    const dx = e.x - p.x; force(Math.abs(dx) > 2 ? { [dx > 0 ? 'right' : 'left']: true } : {});     // he steps to the middle of the ring
    if (t === 40) { p.gone = true; sfx('rise'); for (let i = 0; i < 46; i++) up(p.x + rnd(-7, 7), p.y - rnd(2, 60), ICE, { vy: rnd(-3.2, -1.4), life: irnd(16, 34), front: true }); }
    if (t >= WARP_LEN) { G.rite = null; return { go: r.to }; }
    return null;
  }
  // arriving: the light sets him down
  force({});
  if (t === 14) { p.gone = false; sfx('thud'); for (let i = 0; i < 30; i++) out(p.x + rnd(-6, 6), p.y - rnd(4, 56), ICE, rnd(0.4, 1.6)); }
  if (t >= ARRIVE_LEN) { G.rite = null; force(null); }
  return null;
}
// in front of him: the motes, and the Wayring's light climbing round him
export function drawShrineFront(ctx, cx, cy) {
  if (room !== G.roomId) return;
  const r = G.rite;
  if (r && (r.kind === 'warp' || r.kind === 'arrive')) {
    const e = r.e, k = r.kind === 'warp' ? Math.min(1, r.t / 40) : Math.max(0, 1 - r.t / ARRIVE_LEN), h = Math.round(k * 150), x0 = Math.round(e.x - cx), y0 = Math.round(e.y - cy) - DAIS, full = r.kind === 'warp' ? r.t > 34 : r.t < 14;
    for (let i = -4; i <= 4; i++) { const hh = Math.round(h * (1 - Math.abs(i) * 0.08) * (0.8 + 0.2 * Math.sin(r.t * 0.5 + i * 1.7))), x = x0 + i * 6;
      for (let y = 0; y < hh; y++) { if (Math.abs(i) > 1 && ((y + x + r.t) & 1)) continue; ctx.fillStyle = ICE[y < hh * 0.25 ? 4 : y < hh * 0.6 ? 3 : 2]; ctx.fillRect(x, y0 - y, full && Math.abs(i) < 3 ? 3 : 1, 1); } }
  }
  drawMotes(ctx, cx, cy, true);
}
