// The Wayrings' map: what opens over him when he asks a Wayring to carry him (src/shrines.js; opened and ticked by
// src/main.js as G.warpSel). It is the game's own map (src/ui.js drawMap) hung in the upper part of the screen, so he and the
// light going round him on the platform are seen under it all the while he chooses.
//   The map glides from ring to ring: LEFT and RIGHT go to the next one west and east, UP and DOWN to the nearest above and
//   below. A line of light runs from where he stands to the ring he would go to, that ring's part of the land is lit, its
//   name stands below, and beside the map hangs a picture of the room itself (assets/ringviews.png, baked from the game's own
//   screen by tools/bake_ringviews.mjs), for whoever knows a place by its look.
//   Rings a chart shows that he has not stood on yet are hollow. JUMP or STRIKE goes; DASH or MENU stays.
import { G, clamp } from './state.js';
import { ROOMS, TILE } from './rooms.js';
import { AREA } from './castle.js';
import { needViews, card, VIEW_W, VIEW_H } from './ringviews.js';
import { text, textW, title, titleW, titled } from './font.js';
import { pressed, held, label, lastDevice, taps } from './input.js';
import { R, grid, plate, cached, action, wipeDraw, drawMap, marker, landOf, GP, GOLD, DEEP, INK, NIGHT, MOON, DIM, FAINT, CW, CH, MINI } from './ui.js';
import { charted, areaOf } from './charts.js';
import { sfx } from './audio.js';

const ICE = ['#122a52', '#1c4874', '#2e6c94', '#5296b4', '#8cc4d2', '#cceeee'], RING = ['#24103f', '#6a30a6', '#b06ef0', '#e0c0ff'];
const SKY = { ...MINI, hot: '#1c4874', hlit: '#2e6c94', hwall: '#cceeee', hgwall: GOLD[4] };
const NOSAFE = { l: 0, r: 0, t: 0, b: 0 };

// ---------------------------------------------------------------- the rings, and where each is on the map (in cells)
let all = null;
const rings = () => all || (all = Object.values(ROOMS).filter((r) => r.kind === 'warp' || (!r.gen && r.ents && r.ents.some((e) => e.type === 'warp'))).map((r) => {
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
  needViews(); shut = null; taps.length = 0;
  G.warpSel = { ids: list.map((q) => q.id), list, i, from, t: 0, hot: [], cx: at ? at.x : 0, cy: at ? at.y : 0, seen: 0, was: null, rep: 0 }; G.prompt = null; sfx('ok'); }
const pick = (m, i) => { if (i === m.i || i < 0 || i >= m.list.length) { if (m.list.length < 2) sfx('deny'); return; } m.was = m.list[m.i].id; m.i = i; m.seen = 0; sfx('tick'); };
// the nearest ring above (d = -1) or below him on the map: a long way across counts for more than a long way up
function climb(m, d) { const me = m.list[m.i]; let best = -1, bq = 1e9; m.list.forEach((q, i) => { const dy = (q.y - me.y) * d, dx = Math.abs(q.x - me.x); if (dy < 0.6) return; const k = dy + dx * 1.6; if (k < bq) { bq = k; best = i; } }); if (best >= 0) pick(m, best); else sfx('deny'); }
function close() { shut = { m: G.warpSel, t0: G.tick }; G.warpSel = null; }
// a tick of it; returns the room he has chosen to go to, once
export function updateChart() {
  const m = G.warpSel, n = m.list.length; m.t++; m.seen++; const q = m.list[m.i]; if (!q) { close(); return null; }
  m.cx += (q.x - m.cx) * 0.16; m.cy += (q.y - m.cy) * 0.16;
  // the view sinks him toward the foot of the screen, as far as the room allows, to leave the map its room
  { const p = G.player, want = clamp(p.y - G.wh + 30, 0, Math.max(0, G.rh - G.wh)); if (want < G.cam.y) G.cam.y += (want - G.cam.y) * 0.1; }
  if (m.t < 8) return null;                              // (the press that opened it is no choice)
  let act = null; for (const t of taps) for (const h of m.hot) if (t.x >= h.x && t.x < h.x + h.w && t.y >= h.y && t.y < h.y + h.h) { act = h; if (h.ring === undefined) break; }
  if (pressed.dash || pressed.menu || (act && act.close)) { sfx('tick'); close(); return null; }
  const side = (held.right ? 1 : 0) - (held.left ? 1 : 0); m.rep = side && side === m.side ? m.rep + 1 : 0; m.side = side;
  const turn = act && act.turn ? act.turn : pressed.left ? -1 : pressed.right ? 1 : m.rep > 20 && m.rep % 8 === 0 ? side : 0;
  if (turn) pick(m, (m.i + turn + n) % n); else if (act && act.ring !== undefined) pick(m, act.ring); else if (pressed.up) climb(m, -1); else if (pressed.down) climb(m, 1);
  else if (pressed.jump || pressed.attack || (act && act.go)) { if (q.id === m.from) { sfx('deny'); m.nudge = m.t; return null; } close(); return q.id; }
  return null; }

// ---------------------------------------------------------------- the drawing
const PAD = 5;
// how much of the screen it may have: down to a little over his head. Where that is little (a phone on its side) the foot has the
// name alone, and the rest is written in the corners of the map
function layout() { const s = G.safe || NOSAFE, p = G.player, k = G.vh / G.wh, W = Math.min(G.vw - 10 - s.l - s.r, 436) & ~1, y = 3 + s.t, head = Math.round((p.y - G.cam.y - 92) * k), most = VIEW_H + 31 + PAD * 2 + 5, H = clamp(head - y, 92, most), low = H < 116, FOOT = low ? 24 : 31; return { W, H, low, FOOT, x: s.l + ((G.vw - s.l - s.r - W) >> 1), y }; }
const frameArt = (w, h) => cached('wayframe' + w + 'x' + h, w, h, (c) => { plate(c, 0, 0, w, h, NIGHT); for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) grid(c, fx ? w - 7 : 0, fy ? h - 7 : 0, ['.ooooo.', 'o44443o', 'o45432o', 'o4432oo', 'o432ooo', 'o32oo..', '.oooo..'], GP, !!fx, !!fy); });
const panelArt = (W, H, mw, FOOT) => cached('waychart' + W + 'x' + H + 'x' + mw, W, H, (c) => { plate(c, 0, 0, W, H, DEEP[0]); R(c, INK, PAD, PAD, mw, H - FOOT - PAD); R(c, GOLD[1], PAD, H - FOOT + 1, W - PAD * 2, 1); for (const x of [PAD, W - PAD - 5]) grid(c, x, H - FOOT - 1, ['..4..', '.4p4.', '4pPp4', '.2p2.', '..2..'], GP); });
export function drawChart(ctx) {
  let m = G.warpSel, k; if (m) k = Math.min(1, m.t / 9); else { if (!shut) return; k = 1 - (G.tick - shut.t0) / 8; if (k <= 0) { shut = null; return; } m = shut.m; }
  const q = m.list[m.i]; if (!q) return; const { W, H, x, y, low, FOOT } = layout(), e = k * k * (3 - 2 * k), touch = lastDevice === 'touch', live = m === G.warpSel && k >= 1, pw = VIEW_W, ph = Math.min(VIEW_H, H - FOOT - PAD - 9), fw = pw + 8, mw = W - PAD * 2 - fw - 4, mh = H - FOOT - PAD, X = x + PAD, Y = y + PAD; m.hot = [];
  ctx.save(); ctx.beginPath(); const hh = Math.max(1, Math.round(H * e)); ctx.rect(x, y + ((H - hh) >> 1), W, hh); ctx.clip();
  ctx.drawImage(panelArt(W, H, mw, FOOT), x, y);
  // ---- the map, its middle on the ring he looks at
  ctx.save(); ctx.beginPath(); ctx.rect(X + 1, Y + 1, mw - 2, mh - 2); ctx.clip();
  const ox = Math.round(X + mw / 2 - m.cx * CW), oy = Math.round(Y + mh / 2 - m.cy * CH), vx = Math.ceil(mw / CW / 2) + 1, vy = Math.ceil(mh / CH / 2) + 1, mx = Math.round(m.cx), my = Math.round(m.cy);
  for (let gx = ox - Math.floor((ox - X) / CW) * CW; gx < X + mw; gx += CW) for (let gy = oy - Math.floor((oy - Y) / CH) * CH; gy < Y + mh; gy += CH) R(ctx, DEEP[2], gx, gy);
  drawMap(ctx, ox, oy, 1, SKY, [mx - vx, my - vy, mx + vx, my + vy], q.area);
  const px = (o) => [Math.round(ox + o.x * CW), Math.round(oy + o.y * CH)], here = m.list.find((o) => o.id === m.from), [sx, sy] = px(q);
  for (const o of rings()) if (!(G.save.warps || {})[o.id] && charted(o.r)) { const [a, b] = px(o); grid(ctx, a - 3, b - 3, ['...o...', '..odo..', '.od.do.', 'od...do', '.od.do.', '..odo..', '...o...'], { o: INK, d: GOLD[3] }); }
  if (here && here !== q) route(ctx, ...px(here), sx, sy, m.seen);
  m.list.forEach((o, i) => { const [a, b] = px(o); if (a < X - 6 || a > X + mw + 6 || b < Y - 6 || b > Y + mh + 6) return; if (o !== q) node(ctx, a, b, false); if (live) m.hot.push({ x: a - 9, y: b - 9, w: 18, h: 18, ring: i }); });
  node(ctx, sx, sy, true, m.seen);
  if (here) { const [a, b] = px(here), inside = a > X + 6 && a < X + mw - 6 && b > Y + 6 && b < Y + mh - 6; if (inside) { if (here !== q) marker(ctx, a, b, true); else you(ctx, a, b - 11); } else away(ctx, a, b, X + 1, Y + 1, mw - 2, mh - 2); }
  ctx.restore();
  // ---- the picture of the room, in its frame
  const fx = x + W - PAD - fw, fy = Y, cur = card(q.id), old = m.was ? card(m.was) : null; ctx.drawImage(frameArt(fw, ph + 8), fx, fy);
  ctx.save(); ctx.beginPath(); ctx.rect(fx + 4, fy + 4, pw, ph); ctx.clip(); const py = fy + 4 - (VIEW_H - ph), wk = m.seen / 9;
  if (old && wk < 1) ctx.drawImage(old, fx + 4, py); if (cur) { if (wk < 1) wipeDraw(ctx, cur, fx + 4, py, wk); else ctx.drawImage(cur, fx + 4, py); }
  if (cur && wk < 1) { const w2 = Math.round((pw / 2) * wk); for (const s of [-1, 1]) R(ctx, ICE[4], fx + 4 + pw / 2 + s * w2, fy + 4, 1, ph); }
  ctx.restore();
  // ---- the foot: where it is, and what to press
  const by = y + H - FOOT + 4, cxm = X + (mw >> 1), name = titled(placeName(q)), nw = titleW(name), nudge = (m.t >> 4) & 1, room = mw - 34, land = landOf(q.r).toUpperCase(), only = m.list.length < 2;
  if (nw <= room) title(ctx, name, cxm, by, GOLD[4], { align: 0.5 }); else text(ctx, name.toUpperCase(), cxm, by + 4, GOLD[4], { align: 0.5 });
  if (!only) for (const s of [-1, 1]) { const ax = (s < 0 ? X + 3 : X + mw - 9) + s * nudge; grid(ctx, ax, by + 1, ['....o.', '...o4o', '..o44o', '.o453o', 'o4553o', '.o432o', '..o32o', '...o2o', '....o.'], GP, s > 0); if (live) m.hot.push({ x: s < 0 ? X - 6 : X + mw - 26, y: by - 6, w: 32, h: FOOT + 4, turn: s }); }
  const sub = only ? 'STAND ON ANOTHER WAYRING TO WAKE IT' : q.id === m.from ? 'YOU ARE HERE' : [land === placeName(q).toUpperCase() ? '' : land, whichOf(q)].filter(Boolean).join(', '), tally = m.i + 1 + ' / ' + m.list.length;
  const hush = m.nudge && m.t - m.nudge < 14, col = q.id === m.from || only ? (hush ? MOON : ICE[4]) : DIM, words = fitTo(sub, mw - (only ? 8 : textW(tally) + 28));
  if (low) { if (words) note(ctx, words, X + 4, Y + 4, col); if (!only) note(ctx, tally, X + mw - 4 - textW(tally), Y + 4, FAINT); } else { text(ctx, words, only ? cxm : X + 4, by + 17, col, { align: only ? 0.5 : 0 }); if (!only) text(ctx, tally, X + mw - 4, by + 17, FAINT, { align: 1 }); }
  if (low || touch) legend(ctx, X + 5, Y + mh - 11, 0);
  const can = q.id !== m.from;
  if (touch) { action(ctx, m, 'STAY', fx, by - (low ? 2 : 0), { close: true }, live, 62, 22); action(ctx, m, 'TRAVEL', fx + fw - 94, by - (low ? 2 : 0), { go: true }, live && can, 94, 22); }
  else { text(ctx, label('jump') + ': TRAVEL', fx + fw - 3, by + 4, can ? GOLD[4] : FAINT, { align: 1 }); text(ctx, label('dash') + ': STAY', fx + 3, by + 4, DIM); if (!low) { text(ctx, '← → NEXT RING', fx + 3, by + 17, FAINT); legend(ctx, fx + fw - 3, by + 17, 1); } }
  // the line of light it opens along
  if (k < 1) { const a = y + ((H - hh) >> 1); R(ctx, ICE[5], x, a, W, 1); R(ctx, ICE[5], x, a + hh - 1, W, 1); }
  ctx.restore(); }
const fitTo = (s, w) => { if (textW(s) <= w) return s; const parts = s.split(', '); return textW(parts[parts.length - 1]) <= w ? parts[parts.length - 1] : ''; };
// (only once he has a chart is there a second colour on the map to be told about)
function legend(ctx, x, y, end) { if (!(G.save.charts || []).length) return; const s = 'UNEXPLORED', x0 = end ? x - textW(s) - 10 : x; if (!end) R(ctx, INK, x0 - 2, y - 2, textW(s) + 14, 11); R(ctx, GOLD[2], x0, y, 7, 7); R(ctx, GOLD[0], x0 + 1, y + 1, 5, 5); text(ctx, s, x0 + 10, y, FAINT); }
const note = (ctx, s, x, y, col) => { R(ctx, INK, x - 2, y - 2, textW(s) + 4, 11); text(ctx, s, x, y, col); };   // words over the map, on a ground of their own
// a ring on the map: a violet lozenge, or the one he looks at, bright, with a pulse going out from it
function node(ctx, x, y, on, t = 0) {
  if (!on) { grid(ctx, x - 3, y - 3, ['...o...', '..ovo..', '.ovwvo.', 'ovwwuvo', '.ovuvo.', '..ovo..', '...o...'], { o: INK, v: RING[1], w: RING[3], u: RING[2] }); return; }
  const r = 5 + ((t % 40) / 40) * 12, col = r < 9 ? ICE[4] : r < 13 ? ICE[2] : ICE[1]; for (let i = 0; i < 4; i++) { const n = Math.round(r); for (let j = 0; j <= n; j += r > 11 ? 2 : 1) { const [a, b] = [[j, n - j], [n - j, -j], [-j, j - n], [j - n, j]][i]; R(ctx, col, x + a, y + b); } }
  grid(ctx, x - 4, y - 4, ['....o....', '...oio...', '..oiwio..', '.oiwwwio.', 'oiwwwwwio', '.oiwwwio.', '..oiwio..', '...oio...', '....o....'], { o: INK, i: ICE[4], w: (G.tick >> 3) & 1 ? '#f2fbf8' : ICE[5] }); }
// a small gold pointer over the ring he stands on, when it is the one looked at
const you = (ctx, x, y) => grid(ctx, x - 3, y - 3 + ((G.tick >> 4) & 1), ['ooooooo', 'o44443o', '.o443o.', '..o3o..', '...o...'], GP);
// where he stands is off the edge of the window: a gold mark on the edge nearest to it
function away(ctx, a, b, x, y, w, h) { const X = clamp(a, x + 5, x + w - 6), Y = clamp(b, y + 5, y + h - 6), d = a < x ? 0 : a > x + w ? 1 : b < y ? 2 : 3, on = (G.tick >> 4) & 1; if (d < 2) grid(ctx, d ? X - 1 + on : X - 3 - on, Y - 4, ['oo...', 'o4o..', 'o44o.', 'o454o', 'o43o.', 'o3o..', 'oo...'], GP, !d); else grid(ctx, X - 3, d === 2 ? Y - 4 - on : Y + on, ['ooooooo', 'o44443o', '.o443o.', '..o3o..', '...o...'], GP, false, d === 2); }
// the way it would carry him: a low arc of light, drawn out from him to it, with sparks running along it
function route(ctx, x0, y0, x1, y1, t) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(6, Math.round(L / 3)), lift = Math.min(26, L * 0.2), upto = Math.min(1, t / 14), run = (G.tick * 0.9) / L; let lx = null, ly = null;
  for (let i = 0; i <= n * upto; i++) { const u = i / n, x = Math.round(x0 + (x1 - x0) * u), y = Math.round(y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * lift), f = (u - run) % (24 / L), g = ((f + 24 / L) % (24 / L)) * L; if (lx !== null && Math.abs(x - lx) + Math.abs(y - ly) < 2) continue; lx = x; ly = y; const hot = g > 18; R(ctx, INK, x - 1, y - 1, 4, 4); R(ctx, hot ? '#f2fbf8' : g > 12 ? ICE[4] : ICE[3], x, y, 2, 2); } }
