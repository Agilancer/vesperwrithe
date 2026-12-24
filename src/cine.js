// A SCENE: two people having it out while the world waits. The runner behind the talks in the throne room (src/throne.js), the
// castle's gate (src/keepgate.js) and the dawn over Bellmourn (src/dawn.js); the first of them all, on the bank at Phobos, has its
// own (src/gatescene.js), and what is said here looks and sounds the same: film bars, a slip by whoever speaks, a voice each.
//
//   film(steps, { cast, camera, tick, world, top, hud, over, end, skip })     G.cine is the film while it plays (src/main.js runs it)
//
// STEPS, played in order:  ['wait', n, still]  ['do', fn(C)]  ['till', fn(C, t) → done, most]  ['walk', x]  ['mark']
//   ['say', who, text, { loud: 0 spoken, 1 raised, 2 screamed; small: under his breath; cut: the next speaker is on top of it;
//     hold: ticks it stays up when it has all been said (left out: as long as it takes to read, `dwell` in src/state.js; a long line is never given less than it needs); on(C): as it starts; off(C): as it ends }]
// A step that is false or null is passed over, so a line can depend on something. A step may also be a function that gives a step.
// CAST: { V: { name, voice, col, rule, dim, at(C) → [x, y] over his head in the room, side: 'up' | 'down' | 'left' | 'right',
// lean: how much of the slip lies to the west of him, jaw(k), shout(loud), head(C) → [x, y, w, h]: where his face is, which nobody else's
// slip is laid over } }. G.close: seen from near by, though a lord is awake.
// Any button hurries a line. MENU (or a finger on the word) skips to the next ['mark'], or to the end: every ['do'] between is still
// done, so the world is left as the scene would have left it. o.quick: a button ends a silence as well (not one marked still). o.long: a film of many chapters: a button ends a silence as well (not one marked still), and
// MENU (or the word) held skips the whole of it, and the word is only there at first and after a press. C.noSkip: the word is put away for a while (the dark is to be dark).
import { G, clamp, TALK, dwell } from './state.js';
import { force, settle, rawHeld, taps, pressing, label, touchActive } from './input.js';
import { duck, speak, sfx, mum } from './audio.js';
import { read, readW, text, textW, wrap, sentence } from './font.js';
import { veil } from './assets.js';

const INK = '#04030c', BAR = 16;
export const STRAKER = { name: 'STRAKER', voice: 'S', col: '#ecebd2', rule: '#8a4fd0', dim: '#c995ff', at: () => [G.player.x, G.player.y - 62], head: () => [G.player.x - 11, G.player.y - 60, 22, 24] };
export const VELSCOUR = { name: 'LORD VELSCOUR', col: '#ee7a55', hot: '#ffb38f', rule: '#a81d2b', rule2: '#ee7a55', dim: '#d2433a', small: '#d9755f' };

let OUT = 0;   // the bars, going: they draw off as play takes over, and the view comes up with them (it may have stood on the lower one)
export function filmOut() { if (OUT <= 0) return; OUT = Math.max(0, OUT - 0.06); G.cam.y = Math.min(G.cam.y, Math.max(0, G.rh - G.wh) + Math.floor(OUT * BAR) / G.view.k); }
export function drawOut(ctx) { const b = Math.ceil(OUT * BAR); if (b > 0) { ctx.fillStyle = INK; ctx.fillRect(0, 0, G.vw, b); ctx.fillRect(0, G.vh - b, G.vw, b); } }
export function film(steps, o = {}) {
  G.close = !!o.close;
  const p = G.player; if (p) { p.atk = null; p.vx = 0; }
  G.cine = { film: true, steps, o, cast: { S: STRAKER, ...(o.cast || {}) }, i: 0, t: 0, T: 0, bars: OUT, say: null, held: {}, dark: 0, last: null };
  for (const a of ['jump', 'attack', 'attack2', 'dash', 'menu']) G.cine.held[a] = true;   // what is still held from the fight is not an answer
  OUT = 0; G.msg = null; G.banner = null; G.prompt = null; duck(o.duck ?? 0.3, 1.2); return G.cine;
}
const step = (C) => { let s = C.steps[C.i]; if (typeof s === 'function') s = C.steps[C.i] = s(C); return s; };
const next = (C) => { C.i++; C.t = 0; };
const fresh = (C, a) => { const h = rawHeld(a), was = C.held[a]; C.held[a] = h; return h && !was; };
const stop = (C) => { if (G.cine === C) { G.cine = null; OUT = C.bars; } G.close = false; force(null); settle(); duck(1, 1.5); if (C.o.end) C.o.end(C); };
const hush = (C) => { const S = C.say; if (S) { const w = C.cast[S.who]; if (w && w.jaw) w.jaw(0); if (S.o.off) S.o.off(C); } C.say = null; };

export function filmTick() {
  const C = G.cine, p = G.player; C.T++; C.bars = Math.min(1, C.bars + 0.05); force({});
  let any = false; for (const a of ['jump', 'attack', 'attack2', 'dash']) any = fresh(C, a) || any; const b = C.skipAt, on = taps.some((q) => b && q.x > b[0] && q.y > b[1]); any = any || (taps.length > 0 && !on && C.T > 20);
  if ((fresh(C, 'menu') || on) && C.bars >= 1 && C.i < C.steps.length) skip(C);
  if (C.o.long) C.hint = any || on || taps.length || rawHeld('menu') ? 200 : Math.max(0, (C.hint ?? 260) - 1);
  if (C.o.long && !C.noSkip) { C.press = rawHeld('menu') || (b && pressing().some((q) => q.x > b[0] && q.y > b[1])) ? (C.press || 0) + 1 : 0; if (C.press === 40) while (G.cine === C && C.i < C.steps.length) skip(C); }   // held: all of it
  if (G.cine !== C) return; if (C.o.tick) C.o.tick(C); if (G.cine !== C) return;
  C.t++; const s = step(C); if (C.i >= C.steps.length) { stop(C); return; }
  if (!s || s[0] === 'mark') { next(C); return; }
  if (s[0] === 'wait') { if (C.t >= s[1] || (any && (C.o.long || C.o.quick) && !s[2] && C.t > 6)) next(C); }
  else if (s[0] === 'do') { s[1](C); if (G.cine === C) next(C); }
  else if (s[0] === 'till') { if (s[1](C, C.t) || C.t >= (s[2] || 900)) next(C); }
  else if (s[0] === 'walk') { const x = typeof s[1] === 'function' ? s[1](C) : s[1], d = x - p.x; if (Math.abs(d) < 4 || C.t > (s[2] || 420)) { p.vx = 0; next(C); } else { C.hop = Math.max(0, (C.hop || 0) - 1); if (p.onGround && C.t > 8 && !C.hop && Math.abs(p.x - (C.px ?? 1e9)) < 0.2) C.hop = 22; C.px = p.x; force({ [d > 0 ? 'right' : 'left']: true, jump: C.hop > 6 }); } }   // (something stands in his way: he goes over it)
  else if (s[0] === 'say') tickSay(C, s, any);
}
function skip(C) {
  hush(C); C.skipping = true; sfx('tick'); mum(true);
  while (C.i < C.steps.length) { const s = step(C); if (s && s[0] === 'mark') { next(C); break; } if (s && (s[0] === 'do' || (s[0] === 'say' && s[3]))) { if (s[0] === 'do') { if (C.t === 0 || true) s[1](C); } else { if (s[3].on && !(C.t > 0)) s[3].on(C); if (s[3].off) s[3].off(C); } if (G.cine !== C) { mum(false); return; } } if (s && s[0] === 'walk' && G.player) { G.player.vx = 0; if (s[3]) G.player.x = typeof s[1] === 'function' ? s[1](C) : s[1]; } next(C); }
  mum(false); C.skipping = false; C.t = 0; if (C.o.passed) C.o.passed(C);   // (passed: everything was passed over; set right whoever was on his way somewhere)
}
const VOWEL = /[AEIOUY]/;
function tickSay(C, st, any) {
  const who = st[1], o = st[3] || {}, w = C.cast[who] || {}, full = st[2];
  if (C.t === 1) { C.say = { who, full: sentence(full), n: 0, f: 0, o, done: 0, lines: null, k: 0 }; C.last = who; if (o.on) o.on(C); if (o.loud) G.shake = Math.max(G.shake, w.quake ? 2 + o.loud * 2 : o.loud - 0.5); }
  const S = C.say; if (!S) return; const pace = (w.pace || 0.56) * (o.loud === 2 ? 1.4 : o.loud ? 1.2 : o.small ? 0.66 : 1) * (o.pace || 1) * (o.cut && S.full.length > 24 ? 0.65 : TALK);   // (one that is cut off is gone as it ends: it is read while it is said)
  if (S.n < S.full.length) {
    if (any) S.f = S.n = S.full.length;
    else { S.f += pace; while (S.n < Math.min(S.full.length, Math.floor(S.f))) { const ch = S.full[S.n++].toUpperCase();
      if (/[A-Z]/.test(ch)) { S.k++; const v = VOWEL.test(ch); if (w.jaw) w.jaw((v ? 7 : 3.5) + (o.loud || 0) * 1.5 - (o.small ? 2 : 0)); if (S.k % 2 === 1) speak(o.voice || w.voice || 'S', ch, o.loud || 0, !!o.small); }
      else if (/[.!?,:;]/.test(ch)) { S.f -= ch === ',' ? 5 : S.full[S.n] === undefined ? 0 : 10; if (w.jaw) w.jaw(0); if (ch === '!' && w.shout) w.shout(o.loud || 0); if (ch === '!' && w.quake) G.shake = Math.max(G.shake, 2 + (o.loud || 0) * 2); }
      else if (ch === '…') { S.f -= 14; if (w.jaw) w.jaw(0); } } }
    if (S.n >= S.full.length) { if (w.jaw) w.jaw(0); if (o.cut && S.full.length <= 24) { hush(C); next(C); } }
    return;
  }
  S.done++; const hold = o.cut ? 18 : dwell(S.full.length, o.hold);
  if ((any && S.done > 6) || S.done > hold) { hush(C); next(C); }
}
// ---------------------------------------------------------------- the camera: o.camera(C) gives where the middle of the view should stand, and the row its foot should show
export function filmCamera() {
  const C = G.cine, bw = (C.bars * BAR) / G.view.k, [mx, foot, k = 0.055, up = 0] = C.o.camera ? C.o.camera(C) : [G.player.x, G.player.y + 30];
  const tx = clamp(mx - G.ww / 2, 0, Math.max(0, G.rw - G.ww)), ty = clamp(foot + bw - G.wh - up, 0, Math.max(0, G.rh - G.wh) + bw);   // (the foot of the room may stand on the bar: soles are not cut by it)
  G.cam.x += (tx - G.cam.x) * k; G.cam.y += (ty - G.cam.y) * k; if (Math.abs(tx - G.cam.x) < 0.5) G.cam.x = tx; if (Math.abs(ty - G.cam.y) < 0.5) G.cam.y = ty;
}
// ---------------------------------------------------------------- over the world: the bars, the dark, and what is said
export function drawFilm(ctx) {
  const C = G.cine, v = G.view, safe = G.safe || { l: 0, r: 0, t: 0, b: 0 }, bar = Math.round(C.bars * BAR);
  if (C.o.hud) C.o.hud(ctx, C); if (C.dark > 0) veil(ctx, 0, 0, G.vw, G.vh, INK, Math.round(clamp(C.dark, 0, 1) * 16));
  ctx.fillStyle = INK; ctx.fillRect(0, 0, G.vw, bar); ctx.fillRect(0, G.vh - bar, G.vw, bar);
  if (C.o.over) C.o.over(ctx, C);   // what is written on the dark itself
  if (C.bars >= 1 && !C.noSkip) { const t = (touchActive() ? '' : (label('menu') || 'MENU') + ': ') + (C.o.long ? 'SKIP, HOLD: SKIP ALL' : 'SKIP'), w = textW(t); C.skipAt = [G.vw - w - 26 - safe.r, G.vh - bar - 12]; if (!C.o.long || C.hint > 0) text(ctx, t, G.vw - 6 - safe.r, G.vh - bar + ((bar - 7) >> 1), C.o.long && C.hint < 16 ? '#24263c' : '#4c4f76', { align: 1 }); } else C.skipAt = null;
  const S = C.say; if (!S || !S.n) return; const w = C.cast[S.who] || STRAKER, at = w.at ? w.at(C) : null; if (!at) return;
  const wx = (x) => v.wx + (x - Math.round(G.cam.x)) * v.k, wy = (y) => v.wy + (y - Math.round(G.cam.y)) * v.k;
  slip(ctx, S, w, wx(at[0]), wy(at[1]), { l: 6 + safe.l, r: G.vw - 6 - safe.r, t: bar + 3, b: G.vh - bar - 3 },
    Object.entries(C.cast).filter(([, q]) => q.head).map(([k, q]) => [q.head(C), k === S.who]).filter(([h]) => h).map(([[x, y, a, b], own]) => [wx(x), wy(y), a * v.k, b * v.k, own]));
}
function slip(ctx, S, w, tx, ty, A, faces = []) {
  const o = S.o, loud = o.loud || 0, small = !!o.small, col = small ? w.small || '#a9a08c' : loud && w.hot ? w.hot : w.col || '#ecebd2', rule = loud === 2 && w.rule2 ? w.rule2 : w.rule || '#8a4fd0', name = o.name || w.name;
  const side = w.side || 'up', most = side === 'up' ? 212 : side === 'down' ? w.max || 212 : side === 'left' ? tx - 12 - A.l : A.r - tx - 12, maxW = Math.max(96, Math.min(w.max || 200, A.r - A.l - 20, most));
  if (!S.lines || S.mw !== maxW) { S.mw = maxW; S.lines = wrap(S.full, maxW, readW); }
  const L = S.lines, W = Math.max(textW(name) + 4, ...L.map((l) => readW(l))) + 14, H = L.length * 11 + 19;
  let x = side === 'left' ? tx - W - 10 : side === 'right' ? tx + 10 : tx - W * (S.o.lean ?? w.lean ?? 0.46), y = side === 'up' ? ty - H - 5 : side === 'down' ? ty + 5 : ty - H * 0.5; x = Math.round(clamp(x, A.l, Math.max(A.l, A.r - W))); y = Math.round(clamp(y, A.t, Math.max(A.t, A.b - H)));
  // clear of everybody else's face: to one side of it while the slip still hangs over whoever speaks, or else over the top of it
  const on = ([fx, fy, fw, fh]) => !(x >= fx + fw + 2 || x + W <= fx - 2 || y >= fy + fh + 1 || y + H <= fy - 2);
  for (const f of faces) { const [fx, fy, fw, , own] = f; if (!on(f)) continue;
    const L2 = Math.round(fx - W - 3), R2 = Math.round(fx + fw + 3), ok = (q) => side === 'up' && q >= A.l && q + W <= A.r && (own || (tx > q + 6 && tx < q + W - 6));   // (his own: there was no room over his head)
    if (ok(L2)) x = L2; else if (ok(R2)) x = R2; else y = Math.max(A.t, Math.round(fy - H - 5)); }
  if (faces.some(on)) y = Math.max(A.t, Math.round(Math.min(...faces.filter(on).map((f) => f[1])) - H - 5));   // (out of one's way and into another's: over them all)
  if (loud) { y += Math.round((Math.random() - 0.5) * (loud + 1)); if (loud === 2) x += Math.round((Math.random() - 0.5) * 3); }
  veil(ctx, x, y, W, H, INK, G.cine && (G.cine.o.day || G.cine.o.solid) ? 16 : 14);   // (by daylight the slip lets nothing through)
  ctx.fillStyle = rule; ctx.fillRect(x, y, W, 1); ctx.fillRect(x, y + H - 1, W, 1); ctx.fillRect(x, y + 10, textW(name) + 10, 1);
  if (side === 'up') { const ax = clamp(Math.round(tx), x + 8, x + W - 9); if (y + H < ty + 4) { ctx.fillRect(ax - 2, y + H, 5, 1); ctx.fillRect(ax - 1, y + H + 1, 3, 1); ctx.fillRect(ax, y + H + 2, 1, 2); } }
  else if (side === 'down') { const ax = clamp(Math.round(tx), x + 8, x + W - 9); ctx.fillRect(ax - 2, y - 1, 5, 1); ctx.fillRect(ax - 1, y - 2, 3, 1); ctx.fillRect(ax, y - 4, 1, 2); }
  else { const m = clamp(Math.round(ty), y + 4, y + H - 5), d = side === 'left' ? 1 : -1, e = side === 'left' ? x + W : x - 1; for (const [r, n] of [[-1, 5], [0, 8], [1, 5]]) ctx.fillRect(d > 0 ? e : e - n + 1, m + r, n, 1); }
  text(ctx, name, x + 5, y + 2, w.dim || rule);
  let left = S.n; L.forEach((l, i) => { if (left <= 0) return; const part = l.slice(0, left); left -= l.length + 1; read(ctx, part, x + 7 + (loud === 2 ? Math.round((Math.random() - 0.5) * 2) : 0), y + 14 + i * 11, col); });
  if (S.n >= S.full.length && !o.cut && (S.done >> 4) & 1) { ctx.fillStyle = rule; ctx.fillRect(x + W - 9, y + H - 6, 5, 1); ctx.fillRect(x + W - 8, y + H - 5, 3, 1); ctx.fillRect(x + W - 7, y + H - 4, 1, 1); }
}
