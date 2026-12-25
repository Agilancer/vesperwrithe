// The trials (the owner's list, 24 December 2026): two ways to play a castle he has already walked, taken from a journey's own page on the title.
//   THE LORDS   every lord he has felled, the city's or the castle's or all of them, one after another in the order of the road, on one life and with what he carries. Each has grown as he has (`match`): the first is no easier than the last.
//               A breath between them: a third of his life and half his mana. The clock runs only while a lord stands.
//   A RACE      one place, from the door he first came in by to its lord's (src/races.js, made by tools/bake_races.mjs), with everyone in it who lives there. The clock starts when he moves. His own best
//               run is there to beat: a man in gold light, who goes where he went. A gold arrow stands at the next door of the shortest way.
// Neither touches the journey: he plays a copy of it (G.practice), nothing found or lost in it is kept. What is kept is the times, a book of them for each journey (localStorage, BOOK): { rush: { city, castle, all: { n, t } }, race: { place: { t, at, g } } }.
import { G, clamp } from './state.js';
import { ROOMS, TILE } from './rooms.js';
import { AREA, roomLv } from './castle.js';
import { BOSSES } from './bosses/index.js';
import { RACES } from './races.js';
import { figureOf, drawShade, dropShades } from './player.js';
import { fst } from './foes.js';
import { lifeFor, biteFor, heNow } from './match.js';
import { pressed, held, taps, clearInput, touchUI, touchActive } from './input.js';
import { sfx } from './audio.js';
import { text, textW, title } from './font.js';
import { R, INK, GOLD, RED, MOON, PALE, DIM, FAINT, PURPLE, panel, grid, GP } from './ui.js';
import { placeName } from './hunt.js';

const STEP = 4, LONG = 60 * 60 * 8;   // the ghost: where he was every four ticks; none is kept of a run over eight minutes
const BOOK = (slot) => 'vesperwrithe.2d.trials' + (slot || 0);
export const readBook = (slot) => { try { const b = JSON.parse(localStorage.getItem(BOOK(slot))); if (b && typeof b === 'object') return { rush: b.rush && typeof b.rush === 'object' ? b.rush : {}, race: b.race && typeof b.race === 'object' ? b.race : {} }; } catch (e) { /* none yet */ } return { rush: {}, race: {} }; };
const writeBook = (slot, b) => { try { localStorage.setItem(BOOK(slot), JSON.stringify(b)); return true; } catch (e) { for (const k of Object.keys(b.race)) delete b.race[k].g; try { localStorage.setItem(BOOK(slot), JSON.stringify(b)); } catch (e2) { /* full, or private */ } return false; } };
export const wipeBook = (slot) => { try { localStorage.removeItem(BOOK(slot)); } catch (e) { /* */ } };
export const clockOf = (t) => { const s = Math.max(0, t) / 60, m = Math.floor(s / 60); return m + ':' + (s - m * 60).toFixed(1).padStart(4, '0'); };

// ---- what a journey has earned
const arenaOf = (id) => { const b = BOSSES[id]; return b.field ? ROOMS[b.field.room] : AREA[id] && (AREA[id].rooms.find((r) => r.kind === 'boss') || null); };
const lordLv = (id) => { const r = arenaOf(id); return r ? roomLv(r) || 0 : 0; };
export const LORDS = Object.keys(BOSSES).filter((id) => !/^procession/.test(id) && (AREA[id] || ['road', 'hall', 'caldris', 'alpha'].includes(id)));
export const lordsOf = (sv) => LORDS.filter((id) => sv.bosses && sv.bosses[id] && arenaOf(id)).sort((a, b) => (a === 'spire') - (b === 'spire') || lordLv(a) - lordLv(b));
const RUSHES = { city: ["The City's Lords", (id) => id === 'caldris' || (AREA[id] && AREA[id].land && id !== 'alpha')], castle: ["The Castle's Lords", (id) => id !== 'caldris' && !(AREA[id] && AREA[id].land)], all: ['All the Lords', () => true] };
export const rushOf = (sv, k) => lordsOf(sv).filter((id) => RUSHES[k][1](id));
export const markOf = (a) => Math.round(RACES[a].secs * 1.5) * 60;   // what a race is to be run in before he has a time of his own to beat: half as long again as the road takes a man who never stops
const been = (sv, r) => { for (let i = 0; i < r.mapW; i++) for (let j = 0; j < r.mapH; j++) if (sv.seen && sv.seen[r.mapX + i + ',' + (r.mapY + j)]) return true; return false; };
export const racesOf = (sv) => Object.keys(RACES).filter((a) => { const v = RACES[a].via, to = ROOMS[v[v.length - 1]]; return AREA[a] && AREA[a].rooms.some((r) => r.kind === 'boss') ? sv.bosses && sv.bosses[a] : to && been(sv, to); });
// the lines of the title's page: [id, name, what is said of it, his best]
export function trialsOf(sv, slot) {
  const b = readBook(slot), out = [], n = {}; for (const k of Object.keys(RUSHES)) { const L = rushOf(sv, k), q = b.rush[k]; n[k] = L.length; if (L.length < 2 || (k === 'all' && (L.length === n.city || L.length === n.castle))) continue; out.push(['rush:' + k, RUSHES[k][0], L.length + ' OF THEM', q ? (q.n >= L.length ? clockOf(q.t) : q.n + ' FELLED') : '-']); }
  for (const a of racesOf(sv)) out.push(['race:' + a, placeName(a), RACES[a].via.length + ' ROOMS', b.race[a] ? clockOf(b.race[a].t) : '-', b.race[a] ? b.race[a].t <= markOf(a) : 0]); return out;
}

// ---- one trial, from its first moment
let go = null;   // src/main.js goRoom
export function beginTrial(id, sv, slot, goRoom) {
  go = goRoom; G.night = null; G.practice = true; G.noFilm = true; const [kind, area] = id.split(':'), base = JSON.parse(JSON.stringify(sv)); base.ebb = 1; G.trial = { id, kind, area, slot, base, book: readBook(slot) }; again();
}
function again() { dropShades();
  const Q = G.trial, s = (G.save = JSON.parse(JSON.stringify(Q.base))); clearInput(); G.player = null; G.scen = null; G.msg = null; G.gets = []; G.get = null; G.menu = null; s.hp = s.hpMax; s.mp = s.mpMax; s.vials = Math.min(s.vials || 0, 5); s.loreSeen = s.loreSeen || {};
  Object.assign(Q, { t: 0, on: false, board: null, sel: 0, hot: [], over: 0, best: false });
  if (Q.kind === 'rush') { Q.L = Q.L || rushOf(Q.base, Q.area); s.gate = s.gate || 1; s.keep = s.keep || 1; Q.i = 0; Q.splits = []; for (const a of Q.L) delete s.bosses[a]; meet(); }
  else { const C = RACES[Q.area]; Q.via = C.via; Q.k = 0; Q.at = {}; Q.rec = []; Q.names = []; Q.rooms = []; const old = Q.book.race[Q.area]; Q.old = old || null; Q.g = old && old.g ? unpack(old.g) : null; go(C.via[0], (C.x + 0.5 + (C.x < 6 || C.x > ROOMS[C.via[0]].w - 7 ? 4 * C.face : 0)) * TILE, C.y * TILE, C.face); }
}
// the next lord: his ground, and how much he has grown
function meet() {
  const Q = G.trial, id = Q.L[Q.i], b = BOSSES[id], r = arenaOf(id); r.at(0, 0); Q.won = 0; Q.met = null; G.save.taught = { ...(G.save.taught || {}) }; match(id, lordLv(id));
  if (b.field && id !== 'alpha') go(r.id, (b.field.x0 + 1) * TILE, b.field.y * TILE, 1); else go(r.id);
}
// how far he is past the man who came to this lord by the road (src/match.js): the lord's life and blows are multiplied by it, so the blows it takes to fell him, and to be felled, are what they were
function match(id, lv) { const he = heNow(), a = fst({ boss: true, area: id, lv }).atk || 20; G.trial.life = lifeFor(he, lv); G.trialBite = biteFor(he, lv, a); }

// ---- the ghost: each stop of it seven bytes (x, y, the room, the clip, its frame and which way he looks), its rooms and clips named once
const B64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 4096) s += String.fromCharCode(...u.subarray(i, i + 4096)); return btoa(s); };
function pack(Q) { const n = Q.rec.length, u = new Uint8Array(n * 7), v = new DataView(u.buffer); Q.rec.forEach(([x, y, c, f, r], i) => { v.setInt16(i * 7, x); v.setInt16(i * 7 + 2, y); u[i * 7 + 4] = c; u[i * 7 + 5] = f; u[i * 7 + 6] = r; }); return { names: Q.names, rooms: Q.rooms, d: B64(u) }; }
function unpack(g) { try { const s = atob(g.d), u = Uint8Array.from(s, (c) => c.charCodeAt(0)), v = new DataView(u.buffer), L = []; for (let i = 0; i + 7 <= u.length; i += 7) L.push([v.getInt16(i), v.getInt16(i + 2), u[i + 4], u[i + 5], u[i + 6]]); return { names: g.names, rooms: g.rooms, L }; } catch (e) { return null; } }
const idx = (L, q) => { let i = L.indexOf(q); if (i < 0) { i = L.length; L.push(q); } return i; };

// ---- every tick of play. true: the board is up, and the world waits
export function tickTrial() {
  const Q = G.trial; if (!Q) return false; if (Q.board) { tickBoard(); return true; } const p = G.player; if (!p) return false;
  if (p.dead) { if (p.dead > 104) board(Q.kind === 'rush' ? 'fell' : 'lost'); return false; }
  if (pressed.menu && !G.menu && !G.cut) { board('rest'); return true; }
  Q.wait = false; if (Q.kind === 'rush') tickRush(Q, p); else tickRace(Q, p); return !!Q.board || Q.wait;
}
function tickRush(Q, p) {
  const id = Q.L[Q.i], s = G.save;
  if (Q.won) { if (G.tick - Q.won > 170) { Q.i++; if (Q.i >= Q.L.length) { finish(Q); return; } s.hp = Math.min(s.hpMax, s.hp + Math.ceil(s.hpMax / 3)); s.mp = Math.min(s.mpMax, s.mp + Math.ceil(s.mpMax / 2)); meet(); } return; }
  const b = G.boss; if (b && !b.dead && b !== Q.met && b.hpMax) { Q.met = b; b.hp = Math.round(b.hp * Q.life); b.hpMax = Math.round(b.hpMax * Q.life); }   // (a lord of several bodies is met again in each)
  if (b && !b.asleep) Q.on = true; if (Q.on) Q.t++; if (s.bosses[id]) { Q.won = G.tick; Q.on = false; Q.splits.push([id, Q.t]); }
}
function tickRace(Q, p) {
  if (!Q.on) {   // till his hands are on anything the world waits, and the clock with it
    if (G.cut || !p.onGround) return; if (['left', 'right', 'up', 'down', 'jump', 'attack', 'attack2', 'spell', 'dash'].some((k) => held[k])) { Q.on = true; if (G.msg && G.msg.clock) G.msg = null; }
    else { if (G.msg && G.msg.clock) G.msg.t = Math.min(G.msg.t + 1, 20); else G.msg = { text: 'THE CLOCK STARTS WHEN YOU DO.', t: 0, x: p.x, y: p.y, clock: true }; Q.wait = true; return; }
  }
  const id = G.roomId; if (Q.at[id] === undefined) { Q.at[id] = Q.t; Q.gap = Q.old && Q.old.at && Q.old.at[id] !== undefined && Q.t ? [Q.t - Q.old.at[id], G.tick] : null; }
  { const k = Q.via.indexOf(id); if (k > Q.k) Q.k = k; }
  if (Q.t % STEP === 0 && Q.rec && Q.t < LONG) { const [n, i] = figureOf(p); Q.rec.push([Math.round(p.x), Math.round(p.y), idx(Q.names, n), (i & 127) | (p.face < 0 ? 128 : 0), idx(Q.rooms, id)]); } if (Q.t >= LONG) Q.rec = null; Q.t++;
  if (id === Q.via[Q.via.length - 1] && !G.cut) finish(Q);
}
function finish(Q) {
  const b = readBook(Q.slot); Q.on = false;
  if (Q.kind === 'rush') { const was = b.rush[Q.area]; Q.best = !was || Q.i > was.n || (Q.i === was.n && Q.t < was.t); if (Q.best) b.rush[Q.area] = { n: Q.i, t: Q.t }; Q.was = was; }
  else { const was = b.race[Q.area]; Q.best = !was || Q.t < was.t; Q.was = was; if (Q.best) b.race[Q.area] = { t: Q.t, at: Q.at, ...(Q.rec ? { g: pack(Q) } : {}) }; }
  if (Q.best) writeBook(Q.slot, b); Q.book = b; sfx('toll'); board('done');
}

// ---- the board: what came of it, and what now
// a run of lords that ended before the last of them (he fell, or went back to the title): how many, and when the last one went down. True if it is his best
function keep(Q) {
  const n = Q.splits.length, t = n ? Q.splits[n - 1][1] : 0, b = readBook(Q.slot), was = b.rush[Q.area]; if (!n || (was && (n < was.n || (n === was.n && t >= was.t)))) return false;
  b.rush[Q.area] = { n, t }; writeBook(Q.slot, b); Q.book = b; return true;
}
function board(k) {
  const Q = G.trial; if (k === 'fell') Q.best = keep(Q);
  Q.board = k; Q.sel = 0; Q.at0 = G.tick; taps.length = 0; sfx(k === 'rest' ? 'tick' : 'ok');
}
const CHOICES = { rest: [['Go on', 'on'], ['Begin again', 'again'], ['Back to the title', 'leave']], done: [['Once more', 'again'], ['Back to the title', 'leave']], fell: [['Try again', 'again'], ['Back to the title', 'leave']], lost: [['Try again', 'again'], ['Back to the title', 'leave']] };
function tickBoard() {
  const Q = G.trial, L = CHOICES[Q.board]; let act = null; if (G.tick - Q.at0 < 12) return;
  for (const t of taps) for (const h of Q.hot || []) if (t.x >= h.x && t.x < h.x + h.w && t.y >= h.y && t.y < h.y + h.h) act = L[h.i][1];
  if (pressed.down) { Q.sel = (Q.sel + 1) % L.length; sfx('tick'); } if (pressed.up) { Q.sel = (Q.sel + L.length - 1) % L.length; sfx('tick'); }
  if (pressed.jump || pressed.attack) act = L[Q.sel][1]; else if (Q.board === 'rest' && (pressed.menu || pressed.dash)) act = 'on'; if (!act) return; sfx('ok');
  if (act === 'on') { Q.board = null; clearInput(); } else if (act === 'again') again(); else { if (Q.kind === 'rush' && Q.board === 'rest') keep(Q); Q.board = 'leaving'; location.href = location.pathname; }
}

// ---- in the room: the ghost, and the arrow at the next door
// the room his road goes on into from this one: the next of the race's own, or, off the road, the first step of the shortest way back onto it
function onward(Q) {
  const n = Q.via.indexOf(G.roomId); if (n >= 0) return Q.via[n + 1]; Q.back = Q.back || {}; if (Q.back[G.roomId] !== undefined) return Q.back[G.roomId];
  const out = (id) => { const r = ROOMS[id]; if (!r) return []; r.at(0, 0); return [...(r.doors || []), ...(r.links || [])].map((q) => q.to).filter((k) => ROOMS[k]); }, first = new Map([[G.roomId, null]]), q = [G.roomId];
  for (let i = 0; i < q.length && i < 400; i++) for (const k of out(q[i])) { if (first.has(k)) continue; first.set(k, first.get(q[i]) || k); if (Q.via.includes(k)) return (Q.back[G.roomId] = first.get(k)); q.push(k); }
  return (Q.back[G.roomId] = null);
}
export function drawTrial(w, cx, cy) {
  const Q = G.trial; if (!Q || Q.kind !== 'race' || Q.board === 'leaving') return;
  if (Q.g && Q.on) { const i = Math.floor(Q.t / STEP), a = Q.g.L[i], b = Q.g.L[i + 1]; if (a && Q.g.rooms[a[4]] === G.roomId) { const f = (Q.t % STEP) / STEP, k = b && b[4] === a[4] && Math.abs(b[0] - a[0]) < 60 ? f : 0, x = a[0] + (k ? (b[0] - a[0]) * k : 0), y = a[1] + (k ? (b[1] - a[1]) * k : 0); drawShade(w, Math.round(x) - cx, Math.round(y) - cy, a[3] & 128 ? -1 : 1, Q.g.names[a[2]], a[3] & 127); } }
  const to = onward(Q); if (!to || G.cut) return; const bob = (G.tick >> 3) & 3, up = bob === 3 ? 1 : bob, r = G.room, d = r.doors.find((q) => q.to === to), l = !d && (r.links || []).find((q) => q.to === to && (q.dir === 'N' || q.dir === 'S')); if (!d && !l) return;
  let x, y, s = 1; if (d) { s = d.x + d.w / 2 > G.rw / 2 ? 1 : -1; x = Math.round(s > 0 ? Math.min(d.x, G.rw) - 26 + up : Math.max(d.x + d.w, 0) + 18 - up) - cx; y = Math.round(d.y + d.h) - 88 - cy; } else { x = (l.i * 40 + l.hx + 3) * TILE - 5 - cx; y = (l.dir === 'N' ? 26 - up : G.rh - 70 + up) - cy; }
  // out of his sight it waits at the edge of the view, on the line from him to that door
  const L = 14, R1 = G.ww - 24, T1 = 46, B1 = G.wh - 40; if (x >= L && x <= R1 && y >= 8 && y <= B1) { if (d) grid(w, x, y, ARROW, GP, s < 0); else grid(w, x, y, l.dir === 'N' ? DOWN.slice().reverse() : DOWN, GP); return; }
  const px = G.player.x - cx, py = G.player.y - 34 - cy, dx = x - px, dy = y - py, k = Math.min(dx > 0 ? (R1 - px) / dx : dx < 0 ? (L - px) / dx : 9, dy > 0 ? (B1 - py) / dy : dy < 0 ? (T1 - py) / dy : 9), ex = Math.round(clamp(px + dx * k, L, R1)), ey = Math.round(clamp(py + dy * k, T1, B1));
  if (ex <= L || ex >= R1) grid(w, ex + (ex <= L ? up : -up), ey, ARROW, GP, ex <= L); else grid(w, ex, ey + (ey <= T1 ? up : -up), ey <= T1 ? DOWN.slice().reverse() : DOWN, GP);
}
const ARROW = ['oo......', 'o4oo....', 'o444oo..', 'o55444o.', 'o333333o', 'o33333o.', 'o222oo..', 'o1oo....', 'oo......'], DOWN = ['.ooooooooo.', 'o444444443o', '.o5444433o.', '..o54433o..', '...o543o...', '....o3o....', '.....o.....'];

// ---- on the screen: the clock under the corner map, and the board
export function drawTrialHud(ctx) {
  const Q = G.trial; if (!Q) return; const sf = G.safe || { l: 0, r: 0, t: 0, b: 0 }, gap = Q.gap && G.tick - Q.gap[1] < 180 ? Q.gap[0] : null;
  const two = Q.kind === 'rush' ? ['LORD ' + Math.min(Q.i + 1, Q.L.length) + ' OF ' + Q.L.length, GOLD[4]] : gap !== null ? [(gap > 0 ? '+' : '-') + (Math.abs(gap) / 60).toFixed(1), gap > 0 ? RED[5] : GOLD[4]] : Q.old ? ['BEST ' + clockOf(Q.old.t), PALE] : ['TO BEAT ' + clockOf(markOf(Q.area)), PALE];
  // on a plate of its own under the corner map, clear of a phone's menu key
  const c = clockOf(Q.t), w = Math.max(textW(c), two ? textW(two[0]) : 0) + 8, h = two ? 22 : 12, Y0 = 32 + sf.t, m = touchActive() && touchUI.btn.menu; let X1 = G.vw - 4 - sf.r; if (m && m.x < X1 && m.x + m.w > X1 - w && m.y < Y0 + h && m.y + m.h > Y0) X1 = Math.floor(m.x) - 3;
  R(ctx, INK, X1 - w, Y0, w, h); R(ctx, GOLD[1], X1 - w, Y0 + h - 1, w, 1); text(ctx, c, X1 - 4, Y0 + 2, Q.on ? MOON : PALE, { align: 1 }); if (two) text(ctx, two[0], X1 - 4, Y0 + 12, two[1], { align: 1 });
  if (!Q.board || Q.board === 'leaving') return;
  const L = CHOICES[Q.board], W = Math.min(250, G.vw - 20), H = (Q.kind === 'rush' && Q.board !== 'rest' ? 82 : 74) + L.length * 15, X = (G.vw - W) >> 1, Y = Math.max(8, (G.vh - H) >> 1), nm = Q.kind === 'rush' ? RUSHES[Q.area][0] : placeName(Q.area).toLowerCase().replace(/(^|[ '-])([a-z])/g, (m, a, b) => (a === "'" ? m : a + b.toUpperCase())).replace(/'S\b/g, "'s"), line = (s, y, col) => text(ctx, s, X + (W >> 1), y, col, { align: 0.5 });
  R(ctx, INK, X - 2, Y - 2, W + 4, H + 4); R(ctx, GOLD[2], X - 1, Y - 1, W + 2, H + 2); panel(ctx, X, Y, W, H); title(ctx, nm, X + (W >> 1), Y + 9, GOLD[4], { align: 0.5 }); R(ctx, GOLD[1], X + 20, Y + 25, W - 40, 1);
  let y = Y + 32; const over = Q.board !== 'rest';
  if (Q.kind === 'rush') { line(Q.board === 'done' ? 'ALL ' + Q.L.length + ' FELLED' : Q.board === 'fell' ? 'FELLED ' + Q.i + ' OF ' + Q.L.length : 'LORD ' + (Q.i + 1) + ' OF ' + Q.L.length, y, PALE); y += 11; if (Q.board === 'fell') { line(BOSSES[Q.L[Q.i]].name.toUpperCase() + ' STANDS', y, RED[5]); y += 11; } else { line(clockOf(Q.t), y, MOON); y += 11; } }
  else { line(over && Q.board === 'done' ? clockOf(Q.t) : Q.board === 'lost' ? 'FELLED ON THE WAY' : clockOf(Q.t), y, MOON); y += 11; }
  const b = Q.kind === 'rush' ? Q.book.rush[Q.area] : Q.book.race[Q.area]; if (Q.best) line('YOUR BEST YET', y, GOLD[4]); else if (b) line(Q.kind === 'rush' ? 'BEST: ' + b.n + ' IN ' + clockOf(b.t) : 'BEST ' + clockOf(b.t), y, DIM); else line(Q.kind === 'race' ? 'TO BEAT ' + clockOf(markOf(Q.area)) : 'NONE FELLED YET', y, DIM);
  Q.hot = []; const y1 = Y + H - 6 - L.length * 15; L.forEach(([s], i) => { const on = i === Q.sel, yy = y1 + i * 15; if (on) { R(ctx, PURPLE[1], X + 24, yy - 2, W - 48, 14); R(ctx, GOLD[3], X + 24, yy - 2, 1, 14); R(ctx, GOLD[3], X + W - 25, yy - 2, 1, 14); } title(ctx, s, X + (W >> 1), yy, on ? GOLD[4] : DIM, { align: 0.5 }); Q.hot.push({ x: X + 10, y: yy - 3, w: W - 20, h: 15, i }); });
}
