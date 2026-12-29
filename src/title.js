// The title screen, drawn on the game's own canvas in the game's own pixels: the name (the owner's logo: gold
// blackletter under a cracked bell in black ironwork), and behind it the night the game is about (src/titlescene.js): the
// bell hangs in the sun Lord Velscour put out, and he stands behind the letters, two embers of eyes just under them. It waits
// for any button; then the bell swings and tolls, the name breaks away from round it, his eyes come open, he is looked at for
// a breath, and a smaller name gathers with the journeys under it: a menu that answers the keyboard, a controller or a
// finger. When a journey is chosen the edge of the dead sun catches, gold runs round the ring and falls on Lord Straker, and
// the page goes out on that. Its pictures are its own (assets/title/, painted by tools/art/title.mjs) and are loaded here,
// ahead of everything else, so the name is up while the castle is still being fetched. Nothing is blended.
import { nightName } from './night.js';
import { veil, screen, canvasOf, askPic } from './assets.js';
import { G, wipeSave } from './state.js';
import { text, textW, title, titleW, hasGlyph } from './font.js';
import { pressed, taps, lastDevice, label, touchActive } from './input.js';
import { ROOMS } from './rooms.js';
import { sfx } from './audio.js';
import { card, needViews } from './ringviews.js';
import { makeGlower } from './glower.js';
import { drawSettingsPage, setSettings } from './ui.js';
import { loadScene, dropScene, drawScene, drawNear, drawBead, EYES_Y } from './titlescene.js';

const INK = '#140d1f', NIGHT = '#04030c', MOON = '#fffbe6', PALE = '#c9d0e4', DIM = '#8f98b5', RED = '#d2433a', PURPLE = '#9a57d8';
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
const DOT = hasGlyph('·') ? ' · ' : '  -  ';
const clock = (t) => { const m = Math.floor(t / 3600); return m >= 60 ? Math.floor(m / 60) + 'H ' + String(m % 60).padStart(2, '0') + 'M' : m + 'M'; };

// The pictures: drawn once each has come (the first frames may be bare night). The fogs and the glow are not the title's any
// more: they are the night the ending is read in (src/ending.js), and are only asked for once the game is up (`endNight`).
export const PIC = {};
const ask = (names) => { for (const n of names) askPic('assets/title/' + n + '.png', (im) => { PIC[n] = im; }, () => {}); };
export const endNight = () => { if (!PIC.glow) ask(['glow', 'fog_far', 'fog_mid', 'fog_near']); };
ask(['logo', 'logo_lit', 'logo_bell', 'logo_s', 'logo_s_lit', 'glint0', 'glint1', 'glint2']); loadScene();
// where the gold catches the light (fractions of the logo's box): the bell's shoulder, letter heads, the middle stone
const GLINTS = [[0.497, 0.2], [0.075, 0.42], [0.335, 0.5], [0.655, 0.47], [0.93, 0.36], [0.5, 0.905], [0.2, 0.62], [0.8, 0.6]];
const DIAMOND = ['..5..', '.545.', '54p45', '.424.', '..2..'], DP = { 5: GOLD[5], 4: GOLD[4], 2: GOLD[2], p: PURPLE };
// the mark of a journey brought to its end (src/ending.js): a small gold crown after its name
const CROWN = ['5...5...5', '4..454..4', '44.444.44', '444444444', '3p33p33p3', '222222222'], CP = { 5: GOLD[5], 4: GOLD[4], 3: GOLD[3], 2: GOLD[2], p: PURPLE };
const crown = (ctx, x, y) => { for (const [ox, oy, ink] of [[1, 1, true], [0, 0, false]]) CROWN.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (CP[r[i]]) { ctx.fillStyle = ink ? INK : CP[r[i]]; ctx.fillRect(x + i + ox, y + j + oy, 1, 1); } }); };
const gem = (ctx, x, y) => DIAMOND.forEach((r, j) => { for (let i = 0; i < 5; i++) if (DP[r[i]]) { ctx.fillStyle = DP[r[i]]; ctx.fillRect(x + i, y + j, 1, 1); } });

// Three journeys, each in its own slot. An empty slot asks for a name: typed on a keyboard, or picked letter by letter
// from a grid with a controller or a finger. A kept slot can be taken up again, or erased (it asks once).
// The turn from the name to the journeys, in ticks: the bell swings and the name breaks (to SNAP), his eyes come open and the page
// settles on him, he is looked at, and in the last HALF of it the smaller name and the journeys come (any button hurries it).
// And the going in: the sun's edge catches, gold runs round the ring, and for the last OUT of it the page goes dark
const NAMEMAX = 10, TURN = 99, SNAP = 24, HALF = 18, GO = 64, OUT = 18;
const PLATE = '#3a2c55', FILL = ['#110e20', '#1f1a3a'];
const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
// a picture with only `level` of every 16 of its pixels left (an ordered screen, never a blend): how the name comes and goes when the system asks for less motion
let scratch = null;
function dissolved(im, level) { if (level >= 16) return im; scratch = scratch || canvasOf(1, 1); if (scratch.width !== im.width || scratch.height !== im.height) { scratch.width = im.width; scratch.height = im.height; }
  const x = scratch.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, im.width, im.height); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'destination-out'; x.fillStyle = screen('#000', 16 - level); x.fillRect(0, 0, im.width, im.height); return scratch; }
// The name in pieces: splinters of it, no two of a shape, that fly out from the bell and fall (and, for the smaller name, come in
// again). Broken once for each picture, dull and lit alike, onto a sheet of its own, while the page still waits for a button
// (`crack`, in setReady: it takes a few hundredths of a second); let go of with the scene
let pieces = new Map(), parts = null;
const rnd = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
function crack(im, lit) { let P = pieces.get(im); if (P) return P; const w = im.width, h = im.height, CW = 13, CH = 11, read = (q) => { const c = canvasOf(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(q, 0, 0); return new Uint32Array(x.getImageData(0, 0, w, h).data.buffer); }, A = read(im), B = read(lit), M = new Map();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * w + x; if (!A[o] && !B[o]) continue; const ci = Math.floor(x / CW), cj = Math.floor(y / CH); let best = 1e9, id = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const i = ci + a, j = cj + b, d = Math.abs(x - (i + 0.1 + 0.8 * rnd(i, j)) * CW) * 0.9 + Math.abs(y - (j + 0.1 + 0.8 * rnd(j, i + 5)) * CH) * (0.8 + 0.6 * rnd(i, j + 2)); if (d < best) { best = d; id = (j + 1) * 256 + i + 1; } } let s = M.get(id); if (!s) M.set(id, s = { x0: x, x1: x, y0: y, y1: y, px: [] }); s.px.push(o); s.x0 = Math.min(s.x0, x); s.x1 = Math.max(s.x1, x); s.y1 = y; }
  const W = 512; let X = 0, Y = 0, R = 0; const L = []; for (const [id, s] of M) { const bw = s.x1 - s.x0 + 1, bh = s.y1 - s.y0 + 1; if (X + bw > W) { X = 0; Y += R; R = 0; } const dx = (s.x0 + s.x1 - w) / 2, dy = (s.y0 + s.y1) / 2 - h * 0.27, l = Math.hypot(dx, dy) || 1; L.push([X, Y, bw, bh, s.x0, s.y0, dx / l, dy / l, l, rnd(id, 1), rnd(id, 2), s.px]); X += bw; R = Math.max(R, bh); }
  const H = Y + R || 1, make = (D) => { const c = canvasOf(W, H), x = c.getContext('2d'), I = x.createImageData(W, H), Q = new Uint32Array(I.data.buffer); for (const q of L) for (const o of q[11]) Q[(q[1] + Math.floor(o / w) - q[5]) * W + q[0] + (o % w) - q[4]] = D[o]; x.putImageData(I, 0, 0); return c; };
  P = { a: make(A), b: make(B), L }; for (const q of L) q.length = 11; pieces.set(im, P); return P; }
// q ticks since the bell was struck: each piece goes lit as the stroke reaches it, then flies, chipped smaller as it goes
const fling = (ctx, im, lit, lx, ly, q, from) => { const P = crack(im, lit); for (const [sx, sy, w, h, x, y, ux, uy, l, a, b] of P.L) { const t = q - from - l / 24; if (t < 2) { ctx.drawImage(t < 0 ? P.a : P.b, sx, sy, w, h, lx + x, ly + y, w, h); continue; } const u = (t - 2) / (7 + 11 * a); if (u >= 1) continue; const g = t - 2, cx = Math.floor(w * u * 0.38), cy = Math.floor(h * u * 0.38), W = w - cx * 2, H = h - cy * 2; if (W < 1 || H < 1) continue; ctx.drawImage(u < 0.35 ? P.b : P.a, sx + cx, sy + cy, W, H, Math.round(lx + x + cx + ux * g * (1.4 + 3 * b)), Math.round(ly + y + cy + uy * g * (1.2 + 2.6 * b) + 0.14 * g * g), W, H); } };
const gather = (ctx, im, lit, lx, ly, q) => { const P = crack(im, lit); for (const [sx, sy, w, h, x, y, ux, uy, l, a, b] of P.L) { const t = 9 + 3 * a - (q - l / 34), g = Math.max(0, t); if (g > 8) continue; ctx.drawImage(t > -2 ? P.b : P.a, sx, sy, w, h, Math.round(lx + x + ux * g * (1 + 3 * b)), Math.round(ly + y + uy * g * (1 + 2 * b) - g * 0.6), w, h); } };
// the bell's one swing, a long slow one: over to the left, held there, back through and to rest. How far its lip is out, by the tick
const SWING = [0, -1, -2, -4, -5, -6, -7, -7, -7, -7, -6, -4, -2, 0, 2, 4, 5, 5, 5, 4, 2, 1, 0, 0], STRUCK = 7;
// the big name and its bell apart, so that the bell can swing in it: rows of it moved whole, never a turned picture
function apart() { if (parts || !PIC.logo_bell || !PIC.logo_lit) return parts; const { logo, logo_lit: lit, logo_bell: bell } = PIC, w = logo.width, h = logo.height, mk = (a, op) => { const c = canvasOf(w, h), x = c.getContext('2d'); x.drawImage(a, 0, 0); x.globalCompositeOperation = op; x.drawImage(bell, 0, 0); return c; }; parts = { rest: mk(logo, 'destination-out'), restLit: mk(lit, 'destination-out'), lit: mk(lit, 'destination-in') }; return parts; }
const ready = () => { if (still && still.matches) return; if (PIC.logo_s && PIC.logo_s_lit) crack(PIC.logo_s, PIC.logo_s_lit); if (apart()) { crack(parts.rest, parts.restLit); crack(PIC.logo_bell, parts.lit); } };
const letGo = () => { dropScene(); pieces = new Map(); parts = null; };
const KEYROWS = ['ABCDEFGHIJ', 'KLMNOPQRST', 'UVWXYZ0123', "456789 -'."].map((r) => [...r].filter((c) => c === ' ' || hasGlyph(c))).concat([['DEL', 'DONE']]);
const TYPED = new Set(KEYROWS.slice(0, -1).flat());
// a sight of the place a journey was left in, for its page: a strip 95 x 20 of the picture of its district's way ring
// (src/ringviews.js), cut where that room has most to tell it by. District: room, x, y of the strip in the picture
const SIGHT = { inverted: ['5', 60, 30], carnival: ['3', 40, 66], mines: ['5', 58, 31], sunken: ['f', 63, 8], approach: ['h', 63, 18], aqueduct: ['be', 45, 18], armoury: ['4b', 63, 24], barbican: ['g', 4, 26], barracks: ['i', 15, 18], bellmourn: ['market', 45, 48], boneyards: ['h', 63, 2], chainmarket: ['g', 18, 6], chapel: ['aw', 57, 42], cinder: ['j', 6, 58], clock: ['cn', 0, 20], cloister: ['ai', 39, 4], conservatory: ['bx', 0, 18], dukesrow: ['l', 60, 6], foundry: ['ci', 0, 16], gardens: ['c', 57, 20], keep: ['dh', 30, 42], lab: ['b8', 63, 58], magesrise: ['i', 63, 28], menagerie: ['c3', 0, 10], mirrors: ['cc', 3, 14], observatory: ['cu', 63, 38], ossuary: ['bm', 36, 4], oubliette: ['d9', 0, 40], ramparts: ['d2', 0, 58], rookeries: ['e', 57, 20], spire: ['do', 30, 42], stacks: ['b4', 63, 12], tanners: ['f', 63, 28], undercroft: ['ar', 0, 24], wharf: ['f', 63, 58], woods: ['warp', 27, 2] };
const sight = (room) => { const a = room === 'road' ? 'approach' : String(room).split('_')[0], q = SIGHT[a], im = q && card(a + '_' + q[0]); return im ? [im, q[1], q[2]] : null; };
const where = (sv) => (ROOMS[sv.room] ? ROOMS[sv.room].name : '').toUpperCase();
export function makeTitle(onStart, trialsOf = () => []) {   // trialsOf: what a journey may take from its page (src/trials.js)
  const tried = () => trialsOf(T.saves[T.slot], T.slot);
  const T = { t: 0, load: 0, ready: false, saves: [null, null, null], torn: [], mode: 'press', turn: 0, pan: 0, rise: 0, riseTo: 0, w: 0, snap: 0, gone0: 0, at: 0, any: false, padWas: true, sel: 0, slot: 0, leave: 0, go: null, hot: [], error: '', name: '', kx: 0, ky: 0, gone: false };
  const him = makeGlower();
  const SP = { home: 1, cf: 0, hot: [] };   // the Settings page, the book's own (src/ui.js), opened from the journeys
  const menu = () => (T.mode === 'slot' ? ['Return to the Castle', ...(T.saves[T.slot].cleared ? [nightName(T.saves[T.slot])] : []), ...(tried().length ? ['The Trials'] : []), 'Erase this Journey', 'Back'] : T.mode === 'trials' ? T.L : T.mode === 'erase' ? ['Erase it', 'Keep it'] : null);
  const leave = (fresh, trial = null) => { T.go = [T.slot, fresh, T.name.trim() || 'STRAKER', trial]; T.leave = 1; sfx('ok'); };
  const back = () => { if (T.mode === 'settings') { T.mode = 'slots'; T.sel = 3; } else if (T.mode === 'trials') { T.mode = 'slot'; T.sel = 1; } else if (T.mode === 'erase' && T.saves[T.slot]) { T.mode = 'slot'; T.sel = tried().length ? 2 : 1; } else { T.mode = 'slots'; T.sel = T.slot; } sfx('tick'); };
  const choose = (i) => {
    if (T.leave) return;
    if (T.mode === 'slots' && i === 3) { T.mode = 'settings'; SP.cf = 0; sfx('tick'); return; }
    if (T.mode === 'slots') { T.slot = i; if (T.saves[i]) { T.mode = 'slot'; T.sel = 0; } else if (T.torn[i]) { T.mode = 'erase'; T.sel = 1; } else { T.mode = 'name'; T.name = ''; T.kx = 0; T.ky = 0; } sfx('tick'); return; }
    if (T.mode === 'slot') { const m = menu()[i]; if (i === 0) leave(false); else if (T.saves[T.slot].cleared && m === nightName(T.saves[T.slot])) { const k = T.saves.findIndex((q, j) => !q && !T.torn[j]); if (k < 0) { T.full = T.t; sfx('deny'); } else leave(false, 'night:' + k); } else if (m === 'The Trials') { T.mode = 'trials'; T.sel = 0; T.top = 0; T.L = tried(); sfx('tick'); } else if (m !== 'Back') { T.mode = 'erase'; T.sel = 1; sfx('deny'); } else back(); return; }
    if (T.mode === 'trials') { leave(false, T.L[i][0]); return; }
    if (T.mode === 'erase') { if (i === 0) { wipeSave(T.slot); T.saves[T.slot] = null; T.torn[T.slot] = false; T.mode = 'slots'; T.sel = T.slot; sfx('door'); } else back(); }
  };
  // one key of the name: a letter, DEL (or back out when there is nothing to delete), DONE
  const key = (c) => {
    if (T.leave) return;
    if (c === 'DEL') { if (T.name) { T.name = T.name.slice(0, -1); sfx('tick'); } else back(); return; }
    if (c === 'DONE') { T.name = T.name.trim() || 'STRAKER'; leave(true); return; }
    if (T.name.length < NAMEMAX && !(c === ' ' && (!T.name || T.name.endsWith(' ')))) { T.name += c; sfx('tick'); } else sfx('deny');
  };
  // any key at all answers "press any button" (the game's own keys, a pad and a finger are read in update)
  addEventListener('keydown', (e) => { if (!T.gone && T.mode === 'press' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) T.any = true; });
  const padDown = () => { try { for (const p of navigator.getGamepads ? navigator.getGamepads() : []) if (p && p.buttons.some((b) => b.pressed || b.value > 0.5)) return true; } catch (e) { /* blocked */ } return false; };
  // a keyboard types the name straight in (and its letters then do not also jump or strike)
  addEventListener('keydown', (e) => {
    if (T.gone || T.mode !== 'name' || T.leave || !T.ready) return;
    const u = e.key.length === 1 ? e.key.toUpperCase() : '', c = e.key === 'Backspace' ? 'DEL' : e.key === 'Enter' ? 'DONE' : TYPED.has(u) ? u : null;
    if (c === null && e.key !== 'Escape') return;
    e.preventDefault(); e.stopImmediatePropagation(); if (c) key(c); else back();
  }, true);
  T.setLoad = (k) => { T.load = k; }; T.fail = (m) => { T.error = m; };
  T.setReady = (saves, torn = []) => { needViews(); ready(); T.ready = true; T.saves = saves; T.torn = torn; T.at = T.t; let best = -1; saves.forEach((sv, i) => { if (sv && (best < 0 || (sv.saved || 0) > (saves[best].saved || 0))) best = i; }); T.sel = T.slot = Math.max(0, best); };
  T.update = () => {
    T.t++; { const p = T.mode === 'press' ? 99 : TURN - T.turn; T.w += 1 + (T.leave ? 1 : p < 44 ? 2.4 * (1 - p / 44) : 0); if (T.snap) T.snap++; }
    him.update(T, !T.ready || T.turn > 0 || T.leave > 0 || (T.mode === 'name' && lastDevice === 'touch'), !!(still && still.matches));   // (under a finger the page that asks for a name has no room for a word of his)
    if (T.leave) { if (T.leave > 24 && T.leave < GO - OUT && (taps.length || pressed.jump || pressed.attack || pressed.menu)) T.leave = GO - OUT; if (++T.leave > GO) { T.gone = true; T.leave = 0; letGo(); onStart(...T.go); } return; }
    if (T.turn) { T.turn--; if (T.turn === TURN - STRUCK + 1) sfx('toll'); if (T.turn === TURN - SNAP) { sfx('tell'); T.snap = 1; } } if (T.gone0) T.gone0++;
    if (T.mode !== 'press' && T.turn < TURN - SNAP) T.pan += (1 - T.pan) * 0.12; if (T.mode !== 'press' && T.turn < HALF + 6) T.rise += (T.riseTo - T.rise) * 0.16;
    if (!T.ready) { T.any = false; return; }
    if (T.mode === 'press') {   // the name alone, until any button, key or finger
      const pad = padDown(), go = T.any || taps.length || Object.values(pressed).some(Boolean) || (pad && !T.padWas); T.any = false; T.padWas = pad;
      if (go && T.t - T.at > 12) { T.mode = 'slots'; T.turn = TURN; T.gone0 = 1; sfx('creak'); }
      return;
    }
    if (T.turn > HALF) { if (T.turn < TURN - SNAP - 3 && (taps.length || pressed.jump || pressed.attack || pressed.menu || pressed.dash)) T.turn = HALF; return; }   // the page is still turning
    for (const tp of taps) for (const h of T.hot) if (tp.x >= h.x && tp.x < h.x + h.w && tp.y >= h.y && tp.y < h.y + h.h) return h.fn();
    if (T.mode === 'name') {
      const R = KEYROWS, ny = R.length;
      const was = T.ky; if (pressed.up) { T.ky = (T.ky + ny - 1) % ny; sfx('tick'); } if (pressed.down) { T.ky = (T.ky + 1) % ny; sfx('tick'); }
      if (T.ky !== was) T.kx = T.ky === ny - 1 ? (T.kx < R[0].length / 2 ? 0 : 1) : Math.min(was === ny - 1 ? T.kx * 5 + 2 : T.kx, R[T.ky].length - 1);   // DEL sits under the left half, DONE under the right
      const nx = R[T.ky].length; if (pressed.left) { T.kx = (T.kx + nx - 1) % nx; sfx('tick'); } if (pressed.right) { T.kx = (T.kx + 1) % nx; sfx('tick'); }
      if (pressed.jump || pressed.attack) key(R[T.ky][T.kx]); else if (pressed.dash) key('DEL'); else if (pressed.menu) key('DONE');
      return;
    }
    if (T.mode === 'settings') { if (pressed.dash || pressed.menu || (SP.cf === 4 && (pressed.jump || pressed.attack))) back(); else setSettings(SP); return; }
    const n = T.mode === 'slots' ? 4 : menu().length;
    if (pressed.down || pressed.right) { T.sel = (T.sel + 1) % n; sfx('tick'); } if (pressed.up || pressed.left) { T.sel = (T.sel + n - 1) % n; sfx('tick'); }
    if (pressed.dash && T.mode !== 'slots') back();
    else if (pressed.jump || pressed.attack || pressed.menu) choose(T.sel);
  };
  T.draw = (ctx) => {
    const vw = G.vw, vh = G.vh, safe = G.safe || { l: 0, r: 0, t: 0, b: 0 }, cx = vw >> 1, t = T.t, touchy = lastDevice === 'touch';
    // Two pages: the name alone, and the journeys under a smaller name (under a finger, the page that asks for a name
    // has no logo at all: the letters to tap need the room). Each says where its logo stands; what is behind the name
    // hangs from the bell, and rides from one page's place to the other's while the page turns.
    const room = vw - 12 - safe.l - safe.r;
    const page = (press) => { const bare = !press && ((T.mode === 'name' && touchy) || (T.mode === 'trials' && vh < 250) || (T.mode === 'settings' && vh < 276) || (T.mode === 'slot' && vh < 250 && menu().length > 4)), big = press && PIC.logo && PIC.logo.width <= room && PIC.logo.height + 46 <= vh - safe.t - safe.b, lg = bare ? null : big ? PIC.logo : PIC.logo_s;
      const lw = lg ? lg.width : 233, lh = bare ? 0 : lg ? lg.height : 96, ly = press ? Math.max(safe.t + 4, Math.round((vh - safe.b + safe.t) * 0.315) - (lh >> 1)) : safe.t + (vh >= 250 ? 8 : 3);
      return { bare, big, lg, lit: big ? PIC.logo_lit : PIC.logo_s_lit, lw, lh, lx: cx - (lw >> 1), ly, by: bare ? safe.t + 30 : ly + Math.round(lh * 0.268) }; };
    const press = T.mode === 'press' || T.turn > HALF, A = page(true), B = page(false), P = press ? A : B, { lg, lit, lw, lh, lx } = P, k = T.pan > 0.995 ? 1 : T.pan;
    const by = Math.round(A.by + (B.by - A.by) * k), ly = P.ly + (press ? by - A.by : by - B.by);
    const p = T.mode === 'press' ? -1 : TURN - T.turn, calm = still && still.matches, open = p < SNAP ? 0 : Math.min(16, (p - SNAP + 1) * 5);
    // the menu's one panel: how high it is on this page, where it stands, and how far he must draw himself up to look over it
    const pw = Math.min(330, vw - 30 - safe.l - safe.r), ry = B.bare ? safe.t + 4 : B.ly + B.lh, snug = T.mode === 'name' && !B.bare && vh < 250, ph = T.mode === 'name' ? (B.bare ? 158 : snug ? 108 : 118) : T.mode === 'trials' ? (B.bare ? 153 : 127) : T.mode === 'settings' ? (touchActive() ? 124 : 144) : T.mode === 'slot' && menu().length > 4 ? (vh >= 250 ? 120 : 105) : T.mode === 'slot' && tried().length && vh >= 250 ? 104 : 92, foot = vh - 20 - safe.b;
    const px0 = (vw - pw) >> 1, tight = !B.bare && foot - ph < ry + 1, py0 = B.bare ? Math.max(safe.t + 2, ((foot + safe.t - ph) >> 1)) : tight ? Math.max(ry + 1, Math.min(foot - ph + 15, vh - safe.b - ph - 2)) : foot - ph;
    T.riseTo = T.mode === 'press' ? 0 : Math.max(0, B.by + EYES_Y - (py0 - (snug ? 7 : 11)));   // (snug: a low screen's page for a name is drawn closer, so that his eyes clear the gold rule)
    const leave = T.leave, S = { t, w: T.w, vw, vh, safe, x: cx, y: by, foot: Math.min(vh - 24, A.by + 180), pan: k, rise: T.rise, room: (vw - pw >> 1) - Math.max(safe.l, safe.r), open, snap: T.snap, gone: T.gone0, dawn: Math.max(0, leave - 8) * 8, named: press ? p < SNAP - 6 : T.turn < HALF - 8, calm: !press && T.turn < HALF && leave < 12, roof: press && p < SNAP - 6 ? ly + lh - 2 : 0, pose: him.pose, jaw: him.jaw, talk: him.talk };
    drawScene(ctx, S); if (leave) drawBead(ctx, cx, by, leave / 22);
    if (lg) {
      const q = HALF - T.turn, whole = T.mode === 'press' || (!press && !T.turn);
      if (whole) ctx.drawImage(lg, lx, ly);
      else if (calm) { const lv = press ? Math.round((1 - p / SNAP) * 16) : Math.round((q / HALF) * 16); if (lv > 0) ctx.drawImage(dissolved(lg, lv), lx, ly); }
      else if (!press) gather(ctx, lg, lit || lg, lx, ly, q);
      else if (P.big && apart()) {   // the bell swings over and strikes, and the name breaks away from round it; it comes to rest, and then it goes too
        fling(ctx, parts.rest, parts.restLit, lx, ly, p, STRUCK); const bell = PIC.logo_bell, y0 = Math.round(lh * 0.11), y1 = Math.round(lh * 0.44), bx = Math.round(lw * 0.4), bw = Math.round(lw * 0.2);
        if (p < SNAP - 1) for (let y = y0; y < y1; y++) { const d = Math.round(SWING[Math.max(0, p)] * (y - y0) / (y1 - y0)); ctx.drawImage(p >= STRUCK && p < STRUCK + 6 ? parts.lit : bell, bx, y, bw, 1, lx + bx + d, ly + y, bw, 1); } else fling(ctx, bell, parts.lit, lx, ly, p, SNAP - 1);
      } else fling(ctx, lg, lit || lg, lx, ly, p, STRUCK);
      if (whole && lit && !calm) {
        // a sheen crosses the gold now and then: a slanted band cut from the lit logo, two rows at a time
        const st = t % 330 - 40, bx = Math.round(-30 + (st / 70) * (lw + 60));
        if (st >= 0 && st < 70) for (let y = 0; y < lh; y += 2) { const sx = bx - (y >> 1), w0 = Math.max(0, sx), w1 = Math.min(lw, sx + 16); if (w1 > w0) ctx.drawImage(lit, w0, y, w1 - w0, 2, lx + w0, ly + y, w1 - w0, 2); const e0 = Math.max(0, sx - 9), e1 = Math.min(lw, sx - 5); if (e1 > e0) ctx.drawImage(lit, e0, y, e1 - e0, 2, lx + e0, ly + y, e1 - e0, 2); }
        // and glints, one at a time, where it is brightest
        const gt = t % 64, gi = Math.floor(t / 64) % GLINTS.length, gs = gt < 4 ? 0 : gt < 8 ? 1 : gt < 14 ? 2 : gt < 18 ? 1 : gt < 22 ? 0 : -1, gp = gs >= 0 && PIC['glint' + gs];
        if (gp) ctx.drawImage(gp, lx + Math.round(GLINTS[gi][0] * lw) - (gp.width >> 1), ly + Math.round(GLINTS[gi][1] * lh) - (gp.height >> 1));
      }
    }
    drawNear(ctx, S);
    // what he mutters: off to the right of him, between his jaw and his banner, while the name hangs alone; beside his head,
    // between the smaller name and the panel, on the other pages
    const mutter = () => {
      if (press) him.draw(ctx, { mouth: by + EYES_Y + 20, l: cx + 38, r: Math.min(vw - safe.r - 35, cx + 192) - 34, t: ly + lh + 2, b: vh - safe.b - (vh >= 250 ? 33 : 28) });
      else if (!lg && T.mode === 'settings') him.draw(ctx, { far: true, l: Math.max(px0, safe.l + 6), r: vw - 10 - safe.r, t: py0 + ph + 3, b: Math.min(py0 + ph + 41, vh - safe.b - 1) });   // (no room over the panel there: under it, over the line of keys)
      else if (lg) { const t0 = ly + lh + 1, b = py0 - 5, low = b - t0 < 28; him.draw(ctx, { far: low, l: low ? lx + lw + 4 : cx + 54, r: vw - 10 - safe.r, t: low ? safe.t + 4 : t0, b }); }   // (low: no room for two lines there, so clear of the end of the name)
    };
    T.hot = [];
    if (press) {
      const py = vh - safe.b - (vh >= 250 ? 26 : 22);
      if (T.error) { text(ctx, 'THE CASTLE WOULD NOT COME', cx, py, RED, { align: 0.5 }); text(ctx, T.error.toUpperCase().slice(0, 60), cx, py + 11, DIM, { align: 0.5 }); }
      else if (!T.ready) { const bw = 120, f = Math.round(bw * T.load); text(ctx, 'SUMMONING THE CASTLE', cx, py - 2, MOON, { align: 0.5 }); ctx.fillStyle = INK; ctx.fillRect(cx - 61, py + 9, bw + 2, 5); ctx.fillStyle = GOLD[0]; ctx.fillRect(cx - 60, py + 10, bw, 3); ctx.fillStyle = GOLD[4]; ctx.fillRect(cx - 60, py + 10, f, 1); ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - 60, py + 11, f, 2); }
      else if (T.mode === 'press' && !T.leave) { const ph = t % 72, s = 'Press any button to start', w = titleW(s);   // it breathes: bright, dimmer, a beat away
        if (ph < 58) { title(ctx, s, cx, py, ph < 44 ? GOLD[5] : GOLD[3], { align: 0.5 }); gem(ctx, cx - (w >> 1) - 12, py + 4); gem(ctx, cx + (w >> 1) + 7, py + 4); } }
      mutter(); return;
    }
    const R = (c, x, y, w, h = 1) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }, box = (x, y, w, h, on) => { R(FILL[on ? 1 : 0], x, y, w, h); R(on ? GOLD[3] : PLATE, x, y, w); R(on ? GOLD[2] : PLATE, x, y + h - 1, w); R(on ? GOLD[3] : PLATE, x, y, 1, h); R(on ? GOLD[2] : PLATE, x + w - 1, y, 1, h); };
    // the panel, in the manner of the game's own name plates (src/ui.js bannerArt): cut corners, a gold rule over and under, a stone at each end of both.
    // It opens from its middle as the name gathers, and shuts to leave the morning the page
    const frame = (x, y, w, h) => { for (let j = 0; j < h; j++) { const e = Math.min(j, h - 1 - j), c = Math.max(0, 5 - e); R(INK, x + c, y + j, w - c * 2); if (e > 0) R(FILL[0], x + c + 1, y + j, w - c * 2 - 2); } R(GOLD[3], x + 9, y + 2, w - 18); R(GOLD[0], x + 9, y + 3, w - 18); R(GOLD[1], x + 9, y + h - 3, w - 18); for (const [a, b] of [[x + 4, y], [x + w - 9, y], [x + 4, y + h - 5], [x + w - 9, y + h - 5]]) { R(INK, a - 1, b + 1, 7, 3); R(INK, a + 1, b - 1, 3, 7); gem(ctx, a, b); } };
    const wide = P.bare ? 26 : 16, ask = 'JOURNEY ' + (T.slot + 1) + DOT + 'WHAT IS THIS JOURNEY CALLED?', fw = T.mode === 'name' ? Math.max(KEYROWS[0].length * wide + 24, textW(ask) + 28) : pw, px = cx - (fw >> 1), y0 = py0 + 6;
    const shown = leave ? 1 - Math.max(0, leave - 6) / 10 : calm ? 1 : Math.min(1, (HALF - T.turn - 5) / 9), tall = ph + 12, vis = Math.round(tall * Math.max(0, shown) / 2) * 2;
    if (vis > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(0, py0 - 6 + ((tall - vis) >> 1), vw, vis); ctx.clip(); frame(px, py0, fw, ph);
      const bob = (t >> 4) & 1;
      // one journey's page: its name, its level, where he stands and how long he has walked, and a sight of the place; or an empty page
      const slotRow = (i, y, on, hot) => {
        const sv = T.saves[i], x = px + 7, w = fw - 14; if (on) box(x, y, w, 26, true); else if (hot && i !== T.sel && i + 1 !== T.sel && i < 2) R('#1f1a3a', x + 4, y + 26, w - 8);
        title(ctx, String(i + 1), x + 7, y + 8, on ? GOLD[4] : DIM);
        if (sv) { const nm = sv.name || 'STRAKER', im = sight(sv.room); title(ctx, nm, x + 22, y + 2, on ? GOLD[4] : PALE); if (sv.cleared || sv.crown) crown(ctx, x + 22 + titleW(nm) + 6, y + 3); if (sv.night) text(ctx, 'NIGHT ' + (['', '', 'II', 'III', 'IV', 'V'][sv.night.n + 1] || 'V+'), x + 22 + titleW(nm) + (sv.cleared || sv.crown ? 24 : 8), y + 4, GOLD[3]); const line = (q, s) => ['LV ' + q.lvl, where(q), clock(q.time)].join(s), sep = T.saves.every((q) => !q || textW(line(q, DOT)) < w - 24 - (sight(q.room) ? 104 : 8)) ? DOT : '  '; text(ctx, line(sv, sep), x + 22, y + 16, on ? PALE : DIM);
          if (im) { R(on ? GOLD[2] : PLATE, x + w - 100, y + 2, 97, 22); ctx.drawImage(im[0], im[1], im[2], 95, 20, x + w - 99, y + 3, 95, 20); } }
        else if (T.torn[i]) { title(ctx, 'A Torn Page', x + 22, y + 2, on ? GOLD[4] : PALE); text(ctx, 'A JOURNEY IS HERE, AND CANNOT BE READ', x + 22, y + 16, on ? PALE : DIM); }   // (never offered as an empty one: he is asked before it is written over)
        else { title(ctx, 'New Journey', x + 22, y + 2, on ? GOLD[4] : PALE); text(ctx, 'AN EMPTY PAGE', x + 22, y + 16, on ? PALE : DIM); }
        if (hot) T.hot.push({ x: px, y, w: fw, h: 26, fn: () => { T.sel = i; choose(i); } });
      };
      if (T.mode === 'slots') for (let i = 0; i < 3; i++) slotRow(i, y0 + i * 27, i === T.sel, true);
      else if (T.mode === 'settings') { SP.hot = []; drawSettingsPage(ctx, SP, px, py0, fw, ph); for (const h of SP.hot) T.hot.push({ ...h, fn: () => (h.home ? back() : setSettings(SP, h)) }); }
      else if (T.mode === 'name') {
        const cw = wide, ch = P.bare ? 21 : snug ? 12 : 13, gw = KEYROWS[0].length * cw;   // under a finger every letter is a key a thumb can hit
        text(ctx, ask, cx, y0 + 1, PALE, { align: 0.5 });
        const nm = T.name + (T.name.length < NAMEMAX && (t >> 4) & 1 ? '_' : ''), lw2 = 120; title(ctx, nm || ' ', cx, y0 + (snug ? 11 : 13), GOLD[4], { align: 0.5 });
        R(GOLD[2], cx - (lw2 >> 1), y0 + (snug ? 24 : 27), lw2);
        const gx = cx - (gw >> 1), gy = y0 + (snug ? 28 : 33);
        KEYROWS.forEach((row, r) => row.forEach((c, i) => {
          const last = r === KEYROWS.length - 1, w = last ? gw / 2 - 4 : cw, x = last ? gx + i * (w + 8) : gx + i * cw, y = gy + r * ch + (last ? 3 : 0), on = r === T.ky && i === T.kx, ty = y + ((ch - 9) >> 1);
          if (last) box(x, y - 1, w, ch, on);   // DEL and DONE are keys with an edge
          else if (on) { R(GOLD[1], x, y - 1, w - 1, ch - 1); R(GOLD[4], x, y + ch - 3, w - 1); }
          text(ctx, c === ' ' ? 'SP' : c, x + (w >> 1), ty, on ? GOLD[5] : last ? MOON : PALE, { align: 0.5 });
          T.hot.push({ x, y: y - 1, w, h: ch, fn: () => { T.ky = r; T.kx = i; key(c); } });
        }));
      } else if (T.mode === 'trials') {   // what it may be tried at: the lords one after another, and a race through each place he has come to the end of
        const L = T.L, rows = Math.floor((ph - 22) / 13), W0 = fw - 28, x0 = px + 10; T.top = Math.max(0, Math.min(T.sel, Math.max(T.top || 0, T.sel - rows + 1), L.length - rows)); text(ctx, 'THE TRIALS' + DOT + 'NOTHING IN THEM TOUCHES THE JOURNEY', cx, y0, PALE, { align: 0.5 });
        for (let r = 0; r < rows && T.top + r < L.length; r++) { const i = T.top + r, [, nm, of, best, good] = L[i], y = y0 + 13 + r * 13, on = i === T.sel, race = L[i][0][1] === 'a'; if (on) box(x0, y - 2, W0, 13, true); text(ctx, race ? 'RACE' : 'FIGHT', x0 + 5, y, on ? GOLD[3] : DIM); text(ctx, nm.toUpperCase(), x0 + 38, y, on ? GOLD[4] : PALE); if (W0 > 270) text(ctx, of, x0 + W0 - 52, y, DIM, { align: 1 }); text(ctx, best, x0 + W0 - 6, y, best === '-' ? DIM : race && !good ? PALE : GOLD[4], { align: 1 }); T.hot.push({ x: px, y: y - 2, w: fw, h: 13, fn: () => { T.sel = i; choose(i); } }); }
        if (T.top > 0) { text(ctx, '↑', px + fw - 9, y0 + 13, GOLD[4], { align: 0.5 }); T.hot.push({ x: px + fw - 18, y: y0 - 6, w: 36, h: 20, fn: () => { T.sel = Math.max(0, T.top - 1); } }); } if (T.top + rows < L.length) { text(ctx, '↓', px + fw - 9, y0 + rows * 13, GOLD[4], { align: 0.5 }); T.hot.push({ x: px + fw - 18, y: y0 + rows * 13 - 6, w: 36, h: 24, fn: () => { T.sel = Math.min(L.length - 1, T.top + rows); } }); }
      } else {
        slotRow(T.slot, y0, false, false); R(GOLD[1], px + 16, y0 + 27, fw - 32); const warns = T.mode === 'erase', L = menu(), low = L.length > 3 && vh < 250, y1 = y0 + (warns ? 47 : low ? 30 : 31), dy = warns ? 17 : low ? 13 : 16;
        if (warns) text(ctx, 'WHAT IS ERASED CANNOT BE BROUGHT BACK', cx, y0 + 33, PALE, { align: 0.5 });
        L.forEach((s, i) => { const y = y1 + i * dy, w = titleW(s), on = i === T.sel, red = warns && i === 0;
          title(ctx, s, cx, y, on ? (red ? RED : GOLD[4]) : DIM, { align: 0.5 });
          if (on) { gem(ctx, cx - (w >> 1) - 13 - bob, y + 4); gem(ctx, cx + (w >> 1) + 8 + bob, y + 4); }
          T.hot.push({ x: cx - 110, y: y - 3, w: 220, h: dy, fn: () => { T.sel = i; choose(i); } }); });
      }
      ctx.restore();
      // the way to the Settings: under the panel at its right end, or in the corner over it where the panel stands on the foot of the screen
      if (T.mode === 'slots' && !leave && shown >= 1) { const s = 'SETTINGS', w = textW(s) + 12, x = tight ? safe.l + 6 : px + fw - w, y = tight ? safe.t + 6 : vh - 19 - safe.b, on = T.sel === 3; box(x, y, w, 15, on); text(ctx, s, x + 6, y + 4, on ? GOLD[4] : PALE); T.hot.push({ x: x - 8, y: y - 6, w: w + 16, h: 27, fn: () => { T.sel = 3; choose(3); } }); }
      const name = T.mode === 'name', sub = T.mode !== 'slots';
      const hint = T.mode === 'settings' && lastDevice !== 'touch' ? (lastDevice === 'pad' ? 'D-PAD SET' + DOT + label('dash') + ' BACK' : 'ARROWS SET' + DOT + 'SHIFT BACK') : T.mode === 'settings' ? 'KEPT ON THIS DEVICE' : T.full && T.t - T.full < 240 ? 'IT NEEDS AN EMPTY JOURNEY' + DOT + 'ERASE ONE FIRST' : T.mode === 'slot' && T.saves[T.slot] && T.saves[T.slot].cleared && menu()[T.sel] === nightName(T.saves[T.slot]) ? ((T.t >> 8) & 1 ? 'EVERY LORD HOLDS SOMETHING NEW' : 'HARDER, AND FROM THE START' + DOT + 'YOU KEEP YOUR ARMS, NOT THE RELICS') : lastDevice === 'touch' ? (name ? 'TAP THE LETTERS' + DOT + 'DONE WHEN IT IS RIGHT' : 'TAP TO CHOOSE' + DOT + (innerHeight > innerWidth ? 'PLAY SIDEWAYS' + DOT : '') + 'OR PRESS A BUTTON')
        : lastDevice === 'pad' ? (name ? label('jump') + ' WRITE' + DOT + label('dash') + ' DELETE' + DOT + label('menu') + ' DONE' : label('jump') + ' CHOOSE' + DOT + (sub ? label('dash') + ' BACK' : 'D-PAD MOVE'))
        : name ? 'TYPE A NAME' + DOT + 'ENTER DONE' + DOT + 'BACKSPACE DELETE' : 'ARROWS MOVE' + DOT + 'SPACE CHOOSE' + (sub ? DOT + 'SHIFT BACK' : '');
      if (!tight && !leave && shown >= 1 && !(T.mode === 'settings' && B.bare && him.say && him.say.n)) text(ctx, textW(hint) < vw - 12 ? hint : hint.split(DOT).slice(0, 2).join(DOT), cx, vh - 16 - safe.b, DIM, { align: 0.5 });
    }
    mutter();
    if (leave > GO - OUT) veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, leave - GO + OUT));
  };
  return T;
}
