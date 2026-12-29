// The Wayrings' map: what opens over him when he asks a Wayring to carry him (src/shrines.js; opened and ticked by
// src/main.js as G.warpSel). It is the game's own map (src/ui.js drawMap) hung in the upper part of the screen, so he and the
// light going round him on the platform are seen under it all the while he chooses.
//   The map glides from ring to ring: LEFT and RIGHT go to the next one that way (the nearest, by the look of the map: a ring
//   he has looked at already gives way to one he has not, so either button alone comes to them all in time), UP and DOWN to the
//   nearest above and below, and the button opposite the last goes back. A line of light runs from where he stands to the
//   ring he would go to, that ring's part of the land is lit, its name stands below, and beside the map hangs a picture of the room itself (assets/ringviews.png, baked from the game's own
//   screen by tools/bake_ringviews.mjs), for whoever knows a place by its look.
//   When where he stands is off the window, YOU is pinned where the line leaves it, and a small picture of the whole land shows both.
//   Rings a chart shows that he has not stood on yet are hollow: asleep. JUMP or STRIKE goes; DASH or MENU stays.
import { G, clamp } from './state.js';
import { ROOMS, TILE } from './rooms.js';
import { AREA } from './castle.js';
import { canvasOf, swept } from './assets.js';
import { needViews, card, VIEW_W, VIEW_H } from './ringviews.js';
import { text, textW, title, titleW, titled } from './font.js';
import { pressed, held, label, lastDevice, taps } from './input.js';
import { R, grid, plate, cached, action, wipeDraw, drawMap, marker, landOf, GP, GOLD, DEEP, INK, NIGHT, MOON, DIM, FAINT, CW, CH, MINI } from './ui.js';
import { charted, areaOf, ringIn } from './charts.js';
import { sfx } from './audio.js';

const ICE = ['#122a52', '#1c4874', '#2e6c94', '#5296b4', '#8cc4d2', '#cceeee'], RING = ['#24103f', '#6a30a6', '#b06ef0', '#e0c0ff'];
const SKY = { ...MINI, hot: '#1c4874', hlit: '#2e6c94', hwall: '#cceeee', hgwall: GOLD[4] };
const NOSAFE = { l: 0, r: 0, t: 0, b: 0 };

// ---------------------------------------------------------------- the rings, and where each is on the map (in cells)
let all = null;
const rings = () => all || (all = Object.values(ROOMS).filter(ringIn).map((r) => {
  if (r.kind !== 'warp' && r.gen) r.at(0, 0);   // (a hall with a ring in it: laid out now, to know where)
  const e = r.kind === 'warp' ? null : r.ents.find((q) => q.type === 'warp'), fx = e ? e.x / (r.w * TILE) : 0.5, fy = e ? clamp((e.y - 8) / (r.h * TILE), 0, 1) : 0.5;
  return { id: r.id, r, area: areaOf(r), x: r.mapX + (e ? Math.floor(fx * r.mapW) + 0.5 : r.mapW / 2), y: r.mapY + (e ? Math.floor(fy * r.mapH) + 0.5 : r.mapH / 2) }; }));
const placeName = (q) => (AREA[q.r.area] ? AREA[q.r.area].name : q.r.name);
// which of a place's rings this is: 'WEST RING', 'UPPER RING' and so on, or nothing where there is but one
function whichOf(q) {
  const l = rings().filter((o) => o.area === q.area); if (l.length < 2) return ''; const w = Math.max(...l.map((o) => o.x)) - Math.min(...l.map((o) => o.x)), h = Math.max(...l.map((o) => o.y)) - Math.min(...l.map((o) => o.y)), flat = w >= h, s = [...l].sort((a, b) => (flat ? a.x - b.x : a.y - b.y)), i = s.indexOf(q);
  return (i === 0 ? (flat ? 'WEST' : 'UPPER') : i === s.length - 1 ? (flat ? 'EAST' : 'LOWER') : 'MIDDLE') + ' RING'; }

// ---------------------------------------------------------------- opening, choosing
let shut = null;                                         // the map as it closes: { m, t0 }
export function openChart(from) {
  const known = G.save.warps || {}, list = rings().filter((q) => known[q.id]).sort((a, b) => a.x - b.x || a.y - b.y), i = Math.max(0, list.findIndex((q) => q.id === from)), at = list[i];
  needViews(); shut = null; taps.length = 0; world = null;
  G.warpSel = { ids: list.map((q) => q.id), list, i, from, t: 0, hot: [], cx: at ? at.x : 0, cy: at ? at.y : 0, seen: 0, was: null, rep: 0, looked: { [i]: 1 }, back: [] }; G.prompt = null; sfx('mapUnfurl'); }
const pick = (m, i) => { if (i === m.i || i < 0 || i >= m.list.length) { sfx('deny'); m.nudge = m.t; return false; } m.was = m.list[m.i].id; m.i = i; m.looked[i] = (m.looked[i] || 0) + 1; m.seen = 0; m.asleep = null; sfx('tick'); return true; };
// the next ring that way. Across: how far, and twice how far off the level; one he has looked at counts as further. With nothing
// that way it comes round from the other side. Up and down: the nearest, and there it stops
const AGAIN = 20, OPP = { left: 'right', right: 'left', up: 'down', down: 'up' };
function go(m, dir) {
  const me = m.list[m.i], last = m.back[m.back.length - 1]; if (last && OPP[last[1]] === dir) { m.back.pop(); m.looked[m.i] = Math.max(0, (m.looked[m.i] || 1) - 1); if (pick(m, last[0])) m.looked[last[0]]--; return; }   // (as though it had not been pressed: the same button again goes where it went before)
  const wide = dir === 'left' || dir === 'right', d = dir === 'right' || dir === 'down' ? 1 : -1; let best = -1, bq = 1e9;
  m.list.forEach((q, i) => { const dx = (q.x - me.x) * d, dy = (q.y - me.y) * d, k = wide ? (dx < 0.6 ? 1e9 : dx + Math.abs(dy) * 1.5 + (m.looked[i] || 0) * AGAIN) : dy < 0.6 ? 1e9 : dy + Math.abs(dx) * 1.6; if (k < bq) { bq = k; best = i; } });
  if (best < 0 && wide) m.list.forEach((q, i) => { const k = q.x * d + Math.abs(q.y - me.y) * 0.3 + (m.looked[i] || 0) * AGAIN; if (i !== m.i && k < bq) { bq = k; best = i; } });
  const from = m.i; if (pick(m, best)) { m.back.push([from, dir]); if (m.back.length > 60) m.back.shift(); } }
function close() { shut = { m: G.warpSel, t0: G.tick }; G.warpSel = null; }
// a tick of it; returns the room he has chosen to go to, once
export function updateChart() {
  const m = G.warpSel; m.t++; m.seen++; const q = m.list[m.i]; if (!q) { close(); return null; }
  { const [x, y] = view(m, q); m.cx += (x - m.cx) * 0.16; m.cy += (y - m.cy) * 0.16; }
  // the view sinks him toward the foot of the screen, as far as the room allows, to leave the map its room
  { const p = G.player, want = clamp(p.y - G.wh + 30, 0, Math.max(0, G.rh - G.wh)); if (want < G.cam.y) G.cam.y += (want - G.cam.y) * 0.1; }
  if (m.t < 8) return null;                              // (the press that opened it is no choice)
  // a finger: a button, or else the ring nearest to it
  let act = null; for (const t of taps) { const over = m.hot.filter((h) => t.x >= h.x && t.x < h.x + h.w && t.y >= h.y && t.y < h.y + h.h), b = over.find((h) => !h.pin); act = b || over.sort((a, c) => Math.hypot(a.x + a.w / 2 - t.x, a.y + a.h / 2 - t.y) - Math.hypot(c.x + c.w / 2 - t.x, c.y + c.h / 2 - t.y))[0] || act; }
  if (pressed.dash || pressed.menu || (act && act.close)) { sfx('tick'); close(); return null; }
  let dir = null; for (const k of ['left', 'right', 'up', 'down']) if (pressed[k]) dir = k; const on = ['left', 'right', 'up', 'down'].find((k) => held[k]); m.rep = on && on === m.on ? m.rep + 1 : 0; m.on = on; if (!dir && on && m.rep > 20 && m.rep % 9 === 0) dir = on; if (act && act.turn) dir = act.turn;
  const yes = pressed.jump || pressed.attack || (act && (act.go || act.ring === m.i));
  if (dir) go(m, dir); else if (act && act.asleep) { m.asleep = act.asleep; m.nudge = m.t; sfx('deny'); } else if (act && act.ring !== undefined && act.ring !== m.i) { if (pick(m, act.ring)) m.back.length = 0; }
  else if (yes) { if (q.id === m.from) { sfx('deny'); m.nudge = m.t; return null; } close(); return q.id; }
  return null; }
// where the map's middle goes: on the ring he looks at, or between it and where he stands when both can be seen at once
function view(m, q) { const a = m.list.find((o) => o.id === m.from), w = (m.mw || 220) / CW - 6, h = (m.mh || 90) / CH - 4; return a && Math.abs(a.x - q.x) < w && Math.abs(a.y - q.y) < h ? [(a.x + q.x) / 2, (a.y + q.y) / 2] : [q.x, q.y]; }

// ---------------------------------------------------------------- the drawing
const PAD = 5;
// how much of the screen it may have: down to a little over his head. Where that is little (a phone on its side) the foot has the
// name alone, and the rest is written in the corners of the map
function layout() { const s = G.safe || NOSAFE, p = G.player, k = G.vh / G.wh, W = Math.min(G.vw - 10 - s.l - s.r, 436) & ~1, y = 3 + s.t, head = Math.round((p.y - G.cam.y - 100) * k), most = VIEW_H + 35 + PAD + 9, H = clamp(head - y, 90, most), low = H < 120, FOOT = low ? 25 : 35; return { W, H, low, FOOT, x: s.l + ((G.vw - s.l - s.r - W) >> 1), y }; }
const frameArt = (w, h) => cached('wayframe' + w + 'x' + h, w, h, (c) => { plate(c, 0, 0, w, h, NIGHT); for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) grid(c, fx ? w - 7 : 0, fy ? h - 7 : 0, ['.ooooo.', 'o44443o', 'o45432o', 'o4432oo', 'o432ooo', 'o32oo..', '.oooo..'], GP, !!fx, !!fy); });
const panelArt = (W, H, mw, FOOT) => cached('waychart' + W + 'x' + H + 'x' + mw, W, H, (c) => { plate(c, 0, 0, W, H, DEEP[0]); R(c, INK, PAD, PAD, mw, H - FOOT - PAD); R(c, GOLD[1], PAD, H - FOOT + 1, W - PAD * 2, 1); for (const x of [PAD, W - PAD - 5]) grid(c, x, H - FOOT - 1, ['..4..', '.4p4.', '4pPp4', '.2p2.', '..2..'], GP); });
export function drawChart(ctx) {
  let m = G.warpSel, k; if (m) k = Math.min(1, m.t / 9); else { if (!shut) return; k = 1 - (G.tick - shut.t0) / 8; if (k <= 0) { shut = null; return; } m = shut.m; }
  const q = m.list[m.i]; if (!q) return; const { W, H, x, y, low, FOOT } = layout(), e = k * k * (3 - 2 * k), touch = lastDevice === 'touch', live = m === G.warpSel && k >= 1, pw = VIEW_W, ph = Math.min(VIEW_H, H - FOOT - PAD - 9), fw = pw + 8, mw = W - PAD * 2 - fw - 4, mh = H - FOOT - PAD, X = x + PAD, Y = y + PAD; m.hot = []; m.mw = mw; m.mh = mh;
  ctx.save(); ctx.beginPath(); const hh = Math.max(1, Math.round(H * e)); ctx.rect(x, y + ((H - hh) >> 1), W, hh); ctx.clip();
  ctx.drawImage(panelArt(W, H, mw, FOOT), x, y);
  // ---- the map
  ctx.save(); ctx.beginPath(); ctx.rect(X + 1, Y + 1, mw - 2, mh - 2); ctx.clip();
  const ox = Math.round(X + mw / 2 - m.cx * CW), oy = Math.round(Y + mh / 2 - m.cy * CH), vx = Math.ceil(mw / CW / 2) + 1, vy = Math.ceil(mh / CH / 2) + 1, mx = Math.round(m.cx), my = Math.round(m.cy);
  for (let gx = ox - Math.floor((ox - X) / CW) * CW; gx < X + mw; gx += CW) for (let gy = oy - Math.floor((oy - Y) / CH) * CH; gy < Y + mh; gy += CH) R(ctx, DEEP[2], gx, gy);
  drawMap(ctx, ox, oy, 1, SKY, [mx - vx, my - vy, mx + vx, my + vy], q.area, q.id);
  const px = (o) => [Math.round(ox + o.x * CW), Math.round(oy + o.y * CH)], seenAt = (a, b, d = 0) => a >= X + d && a <= X + mw - d && b >= Y + d && b <= Y + mh - d, here = m.list.find((o) => o.id === m.from), [sx, sy] = px(q), near = (a, b) => (a !== sx || b !== sy) && Math.abs(a - sx) + Math.abs(b - sy) < 13; let sleepers = false;
  for (const o of rings()) if (!(G.save.warps || {})[o.id] && (charted(o.r) || (G.save.seen || {})[Math.floor(o.x) + ',' + Math.floor(o.y)])) { const [a, b] = px(o); if (!seenAt(a, b, -4)) continue; sleepers = true; grid(ctx, a - (near(a, b) ? 2 : 3), b - (near(a, b) ? 2 : 3), near(a, b) ? ['.odo.', 'od.do', 'd.o.d', 'od.do', '.odo.'] : ['...o...', '..odo..', '.od.do.', 'od...do', '.od.do.', '..odo..', '...o...'], { o: INK, d: GOLD[3] }); if (live) m.hot.push({ x: a - 9, y: b - 9, w: 18, h: 18, asleep: o.id, pin: true }); }
  let exit = null; if (here && here !== q) exit = route(ctx, ...px(here), sx, sy, m.seen, [X + 9, Y + (low ? 21 : 9), X + mw - 10, Y + mh - (low ? 21 : 10)]);
  m.list.forEach((o, i) => { const [a, b] = px(o); if (!seenAt(a, b, -6)) return; if (o !== q) node(ctx, a, b, false, 0, near(a, b)); if (live) m.hot.push({ x: a - 9, y: b - 9, w: 18, h: 18, ring: i, pin: true }); });
  node(ctx, sx, sy, true, m.seen);
  if (here && here !== q) { const [a, b] = px(here), at = exit || [a, b]; if (exit) { const far = [here.x - q.x, (here.y - q.y) * 0.75], you = 'YOU ' + (Math.abs(far[0]) >= Math.abs(far[1]) ? (far[0] > 0 ? '→' : '←') : far[1] > 0 ? '↓' : '↑'), w = textW(you), out = at[0] >= sx ? at[0] + 9 : at[0] - w - 9, fits = out > X + 3 && out + w < X + mw - 3, tx = fits ? out : clamp(at[0] - (w >> 1), X + 4, X + mw - w - 4), ty = fits ? at[1] - 3 : at[1] + (at[1] > sy ? 8 : -15); note(ctx, you, tx, clamp(ty, Y + 4, Y + mh - 11), MOON); worldInset(ctx, here, q, X, Y, mw, mh, at, low); } marker(ctx, at[0], at[1], true); }
  ctx.restore();
  // ---- the picture of the room, in its frame
  const fx = x + W - PAD - fw, fy = Y, cur = card(q.id), old = m.was ? card(m.was) : null; ctx.drawImage(frameArt(fw, ph + 8), fx, fy);
  ctx.save(); ctx.beginPath(); ctx.rect(fx + 4, fy + 4, pw, ph); ctx.clip(); const py = fy + 4 - (VIEW_H - ph), wk = m.seen / 9;
  if (old && wk < 1) ctx.drawImage(old, fx + 4, py); if (cur) { if (wk < 1) wipeDraw(ctx, cur, fx + 4, py, wk); else ctx.drawImage(cur, fx + 4, py); }
  if (cur && wk < 1) { const w2 = Math.round((pw / 2) * wk); for (const s of [-1, 1]) R(ctx, ICE[4], fx + 4 + pw / 2 + s * w2, fy + 4, 1, ph); }
  ctx.restore(); if (live) m.hot.push({ x: fx, y: fy, w: fw, h: ph + 8, go: true, pin: true });
  // ---- the foot: where it is, and what to press
  const by = y + H - FOOT + 4, cxm = X + (mw >> 1), name = titled(placeName(q)), nw = titleW(name), nudge = (m.t >> 4) & 1, room = mw - 34, land = landOf(q.r).toUpperCase(), only = m.list.length < 2;
  if (nw <= room) title(ctx, name, cxm, by, GOLD[4], { align: 0.5 }); else text(ctx, name.toUpperCase(), cxm, by + 4, GOLD[4], { align: 0.5 });
  if (!only) for (const s of [-1, 1]) { const ax = (s < 0 ? X + 3 : X + mw - 9) + s * nudge; grid(ctx, ax, by + 1, ['....o.', '...o4o', '..o44o', '.o453o', 'o4553o', '.o432o', '..o32o', '...o2o', '....o.'], GP, s > 0); if (live) m.hot.push({ x: s < 0 ? X - 6 : X + mw - 26, y: by - 5, w: 32, h: FOOT, turn: s < 0 ? 'left' : 'right' }); }
  // which of the place's rings it is comes first and bright, and the land after it
  const hush = m.nudge && m.t - m.nudge < 14, self = q.id === m.from, which = whichOf(q), words = m.asleep ? [['ASLEEP. STAND ON IT TO WAKE IT', GOLD[3]]] : only ? [['NO OTHER WAYRING IS AWAKE YET', hush ? MOON : ICE[4]]] : [...(which ? [[which, ICE[5]]] : []), ...(self ? [['YOU ARE HERE', hush ? MOON : ICE[4]]] : land === placeName(q).toUpperCase() ? [] : [[land, DIM]])];
  { let tx = low ? X + 4 : 0; const ty = low ? Y + 4 : by + 18, gap = 8, all = words.reduce((n, w, i) => n + textW(w[0]) + (i ? gap : 0), 0), list = all > mw - 8 ? words.slice(0, 1) : words, len = list.reduce((n, w, i) => n + textW(w[0]) + (i ? gap : 0), 0); if (!low) tx = cxm - (len >> 1); for (const [w, c] of list) { if (low) note(ctx, w, tx, ty, c); else text(ctx, w, tx, ty, c); tx += textW(w) + gap; } }
  legend(ctx, X + 5, Y + mh - 11, sleepers);
  if (touch) { const bh = low ? 18 : 22; action(ctx, m, 'STAY', fx, by - 1, { close: true }, live, 58, bh, true); action(ctx, m, 'TRAVEL', fx + fw - 100, by - 1, { go: true }, live && !self, 100, bh); }
  else { text(ctx, label('jump') + ': TRAVEL', fx + fw - 3, by + 4, self ? FAINT : GOLD[4], { align: 1 }); text(ctx, label('dash') + ': STAY', fx + 3, by + 4, DIM); if (!low && !only) text(ctx, '← → ↑ ↓ NEXT RING', fx + 3, by + 18, FAINT); }
  // the line of light it opens along
  if (k < 1) { const a = y + ((H - hh) >> 1); R(ctx, ICE[5], x, a, W, 1); R(ctx, ICE[5], x, a + hh - 1, W, 1); }
  ctx.restore(); }
// the whole land in small, a px to every two cells: where he has been, him, and where he would go. In whichever corner the line does not cross
let world = null; swept(() => { world = null; });
function worldArt() { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const cells = Object.keys(G.save.seen || {}).map((k) => k.split(',').map(Number)); for (const q of G.warpSel ? G.warpSel.list : []) cells.push([Math.floor(q.x), Math.floor(q.y), 1]);
  for (const [a, b] of cells) { x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); } const w = ((x1 - x0) >> 1) + 1, h = ((y1 - y0) >> 1) + 1, c = canvasOf(w + 6, h + 6), g = c.getContext('2d'); R(g, GOLD[1], 0, 0, w + 6, h + 6); R(g, INK, 1, 1, w + 4, h + 4); for (const [a, b, ring] of cells) if (!ring) R(g, SKY.lit, 3 + ((a - x0) >> 1), 3 + ((b - y0) >> 1)); return { c, x0, y0 }; }
function worldInset(ctx, here, q, X, Y, mw, mh, line, low) {
  if (!world) world = worldArt(); const { c, x0, y0 } = world, w = c.width, h = c.height; if (w > mw * 0.45 || h > mh * 0.45) return;
  const L = X + 3, T = Y + 3, B = Y + mh - h - 3, E = X + mw - w - 3, [x, y] = (low ? [[E, B], [E, T + 11]] : [[L, T], [E, T], [E, B]]).find(([a, b]) => line[0] + 8 < a || line[0] - 34 > a + w || line[1] + 8 < b || line[1] - 8 > b + h) || [L, T];
  const at = (o) => [x + 3 + ((o.x - x0) >> 1), y + 3 + ((o.y - y0) >> 1)], [a, b] = at(here), [d, f] = at(q); ctx.drawImage(c, x, y); R(ctx, ICE[5], d - 1, f - 1, 3, 3); R(ctx, (G.tick >> 3) & 1 ? MOON : '#d42a2a', a - 1, b - 1, 3, 3); }
// what the map's other marks are, once he has a chart and there are any
function legend(ctx, x, y, sleepers) { if (!(G.save.charts || []).length) return; const w = textW('UNEXPLORED') + 12, w2 = sleepers ? textW('ASLEEP') + 17 : 0; R(ctx, INK, x - 2, y - 2, w + w2 + 2, 11); R(ctx, GOLD[2], x, y, 7, 7); R(ctx, GOLD[0], x + 1, y + 1, 5, 5); text(ctx, 'UNEXPLORED', x + 10, y, FAINT); if (sleepers) { grid(ctx, x + w + 4, y, ['...d...', '..d.d..', '.d...d.', 'd.....d', '.d...d.', '..d.d..', '...d...'], { d: GOLD[3] }); text(ctx, 'ASLEEP', x + w + 14, y, FAINT); } }
const note = (ctx, s, x, y, col) => { R(ctx, INK, x - 2, y - 2, textW(s) + 4, 11); text(ctx, s, x, y, col); };   // words over the map, on a ground of their own
// a ring on the map: a violet lozenge, or the one he looks at, bright, with a pulse going out from it
function node(ctx, x, y, on, t = 0, small = false) {
  if (small) { grid(ctx, x - 2, y - 2, ['.ovo.', 'ovwvo', 'vwuwv', 'ovwvo', '.ovo.'], { o: INK, v: RING[1], w: RING[3], u: RING[2] }); return; }   // (hard by the one he looks at)
  if (!on) { grid(ctx, x - 3, y - 3, ['...o...', '..ovo..', '.ovwvo.', 'ovwwuvo', '.ovuvo.', '..ovo..', '...o...'], { o: INK, v: RING[1], w: RING[3], u: RING[2] }); return; }
  const r = 5 + ((t % 40) / 40) * 12, col = r < 9 ? ICE[4] : r < 13 ? ICE[2] : ICE[1]; for (let i = 0; i < 4; i++) { const n = Math.round(r); for (let j = 0; j <= n; j += r > 11 ? 2 : 1) { const [a, b] = [[j, n - j], [n - j, -j], [-j, j - n], [j - n, j]][i]; R(ctx, col, x + a, y + b); } }
  grid(ctx, x - 4, y - 4, ['....o....', '...oio...', '..oiwio..', '.oiwwwio.', 'oiwwwwwio', '.oiwwwio.', '..oiwio..', '...oio...', '....o....'], { o: INK, i: ICE[4], w: (G.tick >> 3) & 1 ? '#f2fbf8' : ICE[5] }); }
// the way it would carry him: a low arc of light, drawn out from him to it, with sparks running along it
// (hands back where it leaves the window `box`, if where he stands is outside it)
function route(ctx, x0, y0, x1, y1, t, box) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(6, Math.round(L / 3)), lift = Math.min(26, L * 0.2), upto = Math.min(1, t / 14), run = (G.tick * 0.9) / L; let lx = null, ly = null, exit = null; const at = (u) => [Math.round(x0 + (x1 - x0) * u), Math.round(y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * lift)], inside = ([a, b]) => a >= box[0] && a <= box[2] && b >= box[1] && b <= box[3];
  if (!inside([x0, y0])) { let p = [x1, y1]; for (let i = n; i >= 0; i--) { const c = at(i / n); if (!inside(c)) break; p = c; } exit = [clamp(p[0], box[0], box[2]), clamp(p[1], box[1], box[3])]; }
  for (let i = 0; i <= n * upto; i++) { const u = i / n, [x, y] = at(u); if (exit && !inside([x, y])) continue; const g = ((((u - run) % (24 / L)) + 24 / L) % (24 / L)) * L; if (lx !== null && Math.abs(x - lx) + Math.abs(y - ly) < 2) continue; lx = x; ly = y; const hot = g > 18; R(ctx, INK, x - 1, y - 1, 4, 4); R(ctx, hot ? '#f2fbf8' : g > 12 ? ICE[4] : ICE[3], x, y, 2, 2); }
  return exit; }
