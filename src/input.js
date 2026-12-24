// Keyboard, gamepad and touch, folded into one set of actions.
export const ACTIONS = ['left', 'right', 'up', 'down', 'jump', 'attack', 'attack2', 'dash', 'menu', 'spell', 'potion', 'pageL', 'pageR'];
const KEYS = { KeyQ: 'potion', KeyR: 'potion', KeyH: 'potion', KeyI: 'spell', KeyV: 'spell', KeyF: 'spell',  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'jump', KeyK: 'jump', KeyZ: 'jump', KeyJ: 'attack', KeyX: 'attack', KeyU: 'attack2', ShiftLeft: 'dash', ShiftRight: 'dash', KeyL: 'dash', KeyC: 'dash', Enter: 'menu', Tab: 'menu', Escape: 'menu', KeyE: 'up' };
// while the book or a trader's desk is open two keys turn its pages: Q and E (which drink, and look up, only out of it)
const BOOK = { KeyQ: 'pageL', KeyE: 'pageR', PageUp: 'pageL', PageDown: 'pageR' }; export const book = { on: false };
const src = { key: {}, pad: {}, touch: {} };
export const held = {}, pressed = {}; let prev = {};
export let lastDevice = 'key';

addEventListener('keydown', (e) => { const a = (book.on && BOOK[e.code]) || KEYS[e.code]; if (a) { src.key[a] = true; lastDevice = 'key'; document.body.classList.remove('pad'); e.preventDefault(); } });
addEventListener('keyup', (e) => { const a = KEYS[e.code], b = BOOK[e.code]; if (b) src.key[b] = false; if (a) src.key[a] = false; if (a || (b && book.on)) e.preventDefault(); });
export const clearInput = () => { src.key = {}; src.touch = {}; fingers.clear(); steer(); };
addEventListener('blur', () => clearInput());

// ---- gamepads: Xbox, PlayStation, Switch Pro, 8BitDo (Micro included, in its Switch or D-input Bluetooth mode) and
// MFi pads, on desktop and phone browsers alike. Standard layout: face 0-3 (0 bottom, 1 right, 2 left, 3 top). Left and top strike with weapons 1 and 2,
// bumpers 4/5, triggers 6/7, Select 8, Start 9, d-pad 12-15, left stick on axes 0/1. The left bumper (L1 / LB / L)
// drinks a draught, the right bumper or trigger casts, the left trigger dodges with the right face button; in the book the two bumpers turn its pages. Pads that do not report the
// standard mapping get a best guess: a d-pad on a hat-switch axis, or on two axes that rest at zero.
const known = new Map();
const family = (id) => { const s = (id || '').toLowerCase(); return /dualsense|dualshock|playstation|sony|054c/.test(s) ? 'ps' : /pro controller|joy-con|nintendo|057e/.test(s) ? 'switch' : /xbox|xinput|microsoft|045e/.test(s) ? 'xbox' : /8bitdo|2dc8/.test(s) ? '8bitdo' : 'generic'; };
export let padFamily = 'generic';
function stickDirs(ax, ay, prev) { // radial dead zone with hysteresis; down needs a near-vertical push so running never crouches
  const out = { left: false, right: false, up: false, down: false }; if (Math.hypot(ax, ay) < 0.24) return out;
  const AX = Math.abs(ax), AY = Math.abs(ay), hd = ax < 0 ? 'left' : 'right';
  if (AX > (prev[hd] ? 0.3 : 0.45) && AX > AY * 0.47) out[hd] = true;
  if (ay < 0 && AY > (prev.up ? 0.35 : 0.5) && AY > AX * 0.75) out.up = true;
  if (ay > 0 && AY > (prev.down ? 0.4 : 0.55) && AY > AX * 1.2) out.down = true;
  return out;
}
function hatDirs(v) { // 8-way hat on one axis: -1 = up, clockwise in steps of 2/7; idles outside [-1, 1]
  const out = { left: false, right: false, up: false, down: false }; if (v === undefined || v < -1.05 || v > 1.05) return out;
  const i = Math.round((v + 1) * 3.5) % 8; out.up = i === 7 || i <= 1; out.right = i >= 1 && i <= 3; out.down = i >= 3 && i <= 5; out.left = i >= 5; return out;
}
const padDebug = /paddebug/.test(location.search) ? Object.assign(document.createElement('div'), { style: 'position:fixed;left:0;top:0;right:0;z-index:99;background:#000c;color:#7f7;font:12px monospace;padding:4px;pointer-events:none;white-space:pre-wrap' }) : null;
if (padDebug) addEventListener('DOMContentLoaded', () => document.body.appendChild(padDebug));
addEventListener('gamepadconnected', () => {}); // some browsers only expose pads once a listener exists
function pollPad() {
  let list = []; try { list = navigator.getGamepads ? Array.from(navigator.getGamepads()) : []; } catch (e) { /* blocked */ }
  const s = {}, seen = new Set(); let any = false;
  for (const p of list) {
    if (!p || p.connected === false) continue; seen.add(p.index);
    if (!known.has(p.index) || known.get(p.index).id !== p.id) known.set(p.index, { id: p.id, family: family(p.id), rest: Array.from(p.axes), hat: -1, stick: {} });
    const k = known.get(p.index), btn = (i) => { const b = p.buttons[i]; return !!b && (b.pressed || b.value > 0.5); }, d = {};
    const st = stickDirs(p.axes[0] || 0, p.axes[1] || 0, k.stick); k.stick = st;
    if (k.hat < 0) for (let i = 2; i < p.axes.length; i++) if (p.axes[i] > 1.05 && p.axes[i] < 4) { k.hat = i; break; }
    if (k.hat >= 0) Object.assign(d, hatDirs(p.axes[k.hat]));
    if (p.mapping === 'standard' || k.hat < 0) { d.up ||= btn(12); d.down ||= btn(13); d.left ||= btn(14); d.right ||= btn(15); }
    if (p.axes.length >= 8 && Math.abs(k.rest[6] || 0) < 0.1 && Math.abs(k.rest[7] || 0) < 0.1) { d.left ||= p.axes[6] < -0.5; d.right ||= p.axes[6] > 0.5; d.up ||= p.axes[7] < -0.5; d.down ||= p.axes[7] > 0.5; }
    if (padDebug) padDebug.textContent = `${p.id} | map:'${p.mapping}' | btn:[${p.buttons.map((b, i) => (b.pressed || b.value > 0.5 ? i : -1)).filter((i) => i >= 0)}] | axes:[${Array.from(p.axes).map((a) => a.toFixed(2))}] | hat:${k.hat}`;
    const ps = { left: d.left || st.left, right: d.right || st.right, up: d.up || st.up, down: d.down || st.down, jump: btn(0), attack: btn(2), attack2: btn(3), spell: btn(5) || btn(7), potion: btn(4), pageL: btn(4), pageR: btn(5), dash: btn(1) || btn(6), menu: btn(9) || btn(8) };
    for (const a of ACTIONS) if (ps[a]) { s[a] = true; any = true; padFamily = k.family; }
  }
  known.forEach((v, i) => { if (!seen.has(i)) known.delete(i); });
  src.pad = s;
  if (any && lastDevice !== 'pad') { lastDevice = 'pad'; document.body.classList.add('pad'); }
}
// while the game walks him itself (through a door), the player's hands are off: force({ right: true }), then force(null)
let forced = null; export const force = (f) => { forced = f; };
export const rawHeld = (a) => !!(src.key[a] || src.pad[a] || src.touch[a]);   // what his own hands hold, under any forcing (src/scenario.js roots him at a brazier)
export const settle = () => { for (const a of ACTIONS) if (rawHeld(a)) prev[a] = true; };   // a film is over: what is still held down answered it (or skipped it), and is not a press in the game
export function poll() {
  pollPad(); taps.length = 0; if (tapQ.length) { taps.push(...tapQ); tapQ = []; }
  for (const a of ACTIONS) { const h = forced ? !!forced[a] : !!(src.key[a] || src.pad[a] || src.touch[a]); pressed[a] = h && !prev[a]; held[a] = h; }
  prev = { ...held };
}
// button names for prompts on whatever is in the player's hands (8BitDo pads carry Nintendo's lettering)
const PAD_NAMES = { ps: { jump: 'CROSS', attack: 'SQUARE', attack2: 'TRIANGLE', dash: 'CIRCLE', up: 'UP', menu: 'OPTIONS', spell: 'R1', potion: 'L1', pageL: 'L1', pageR: 'R1' }, switch: { jump: 'B', attack: 'Y', attack2: 'X', dash: 'A', up: 'UP', menu: '+', spell: 'R', potion: 'L', pageL: 'L', pageR: 'R' }, '8bitdo': { jump: 'B', attack: 'Y', attack2: 'X', dash: 'A', up: 'UP', menu: 'START', spell: 'R', potion: 'L', pageL: 'L', pageR: 'R' } };
export const label = (a) => (lastDevice === 'pad' ? (PAD_NAMES[padFamily] || { jump: 'A', attack: 'X', attack2: 'Y', dash: 'B', up: 'UP', menu: 'START', spell: 'RB', potion: 'LB', pageL: 'LB', pageR: 'RB' })[a] : lastDevice === 'touch' ? TOUCH_NAMES[a] : { jump: 'SPACE', attack: 'J', attack2: 'U', dash: 'SHIFT', up: 'UP', menu: 'ENTER', spell: 'I', potion: 'Q', pageL: 'Q', pageR: 'E' }[a]);


// ---- touch: a D-pad that stays where it is put (left), small round keys (A1 A2 J D S, the flask with the draughts
// left, and M under the minimap), all of it see-through.
// The controls are pixel art drawn on the game canvas (ui.js, drawTouch). The DOM holds one clear layer over the screen
// that follows every finger: one that lands on the pad steers until it lifts (it may wander off the pad), one that lands
// on a key holds it and may slide onto a neighbouring key (never onto the flask or M: those want a touch of their own).
// Where each control stands, how see-through they are and how big are the player's to set (the book's Controls page
// and the editor it opens, ui.js), kept on this device (`vesperwrithe.touch`), not in a journey's save.
// `touchUI` is the one description both sides read, in logical pixels.
export const TOUCH_NAMES = { jump: 'J', attack: 'A1', attack2: 'A2', dash: 'D', up: 'UP', menu: 'M', spell: 'S', potion: 'FLASK' };
export const TOUCH_KEYS = ['attack', 'attack2', 'jump', 'dash', 'spell', 'potion', 'menu'];
export const TOUCH_DEF = { alpha: 0.5, size: 1 }, TOUCH_ALPHA = [0.1, 1], TOUCH_SIZE = [0.7, 1.6];
export const isTouch = () => /[?&]touch=1/.test(location.search) || (!/[?&]touch=0/.test(location.search) && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window));
const NODIR = () => ({ left: false, right: false, up: false, down: false });
export const touchUI = {
  on: false, live: false,                          // live: the controls were drawn on the last frame, so a finger presses them
  alpha: TOUCH_DEF.alpha, size: TOUCH_DEF.size, pos: {},   // the player's: how see-through, how big, and where (fractions of the safe screen)
  dpad: { cx: 0, cy: 0, r: 30, x: 0, y: 0, w: 61, h: 61, arm: 11, on: false, dirs: NODIR(), vert: false },
  btn: {},                                         // per key: centre cx cy, radius r, and its box x y w h
  edit: null,                                      // the layout editor while it is open (ui.js)
  down: (a) => !!src.touch[a],
};
const forceTouch = /[?&]touch=1/.test(location.search);
export const touchActive = () => touchUI.on && (forceTouch || lastDevice === 'touch');
// taps and clicks that landed on the game canvas since the last tick, in logical pixels (the pause book reads them)
export const taps = []; let tapQ = [];
const downs = new Map(); export const pressing = () => [...downs.values()];   // where a finger (or the mouse) is down on the glass now
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => downs.delete(e.pointerId));
let view = { vw: 480, vh: 270, css: 2, left: 0, top: 0, safe: { l: 0, r: 0, t: 0, b: 0 } };
addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch' && lastDevice !== 'touch') { lastDevice = 'touch'; document.body.classList.remove('pad'); }
  const at = { x: (e.clientX - view.left) / view.css, y: (e.clientY - view.top) / view.css }; if (downs.size > 9) downs.clear(); downs.set(e.pointerId, at); tapQ.push(at); if (tapQ.length > 8) tapQ.shift();
});

// ---- the player's settings, kept on this device
const TKEY = 'vesperwrithe.touch', cl = (x, a, b) => Math.max(a, Math.min(b, x)), r2 = (x) => Math.round(x * 100) / 100;
export const touchCfg = () => ({ alpha: touchUI.alpha, size: touchUI.size, pos: JSON.parse(JSON.stringify(touchUI.pos)) });
export function setTouchCfg(c) {
  const T = touchUI; c = c || {};
  T.alpha = r2(cl(Number.isFinite(+c.alpha) ? +c.alpha : TOUCH_DEF.alpha, ...TOUCH_ALPHA)); T.size = r2(cl(Number.isFinite(+c.size) ? +c.size : TOUCH_DEF.size, ...TOUCH_SIZE));
  T.pos = {}; for (const k of ['dpad', ...TOUCH_KEYS]) { const p = c.pos && c.pos[k]; if (Array.isArray(p) && p.length === 2 && p.every(Number.isFinite)) T.pos[k] = [cl(p[0], 0, 1), cl(p[1], 0, 1)]; }
  layoutTouch(view);
}
export const saveTouch = () => { try { localStorage.setItem(TKEY, JSON.stringify(touchCfg())); return true; } catch (e) { return false; /* private mode, or storage is full */ } };
try { setTouchCfg(JSON.parse(localStorage.getItem(TKEY) || 'null')); } catch (e) { /* none kept, or unreadable: the defaults */ }
export const isDefaultTouch = () => touchUI.alpha === TOUCH_DEF.alpha && touchUI.size === TOUCH_DEF.size && !Object.keys(touchUI.pos).length;
// a control's centre to (x, y) in logical pixels; layoutTouch keeps it on the screen
export function moveTouch(k, x, y) {
  const sf = view.safe, W = Math.max(1, view.vw - sf.l - sf.r), H = Math.max(1, view.vh - sf.t - sf.b);
  touchUI.pos[k] = [Math.round(cl((x - sf.l) / W, 0, 1) * 1e4) / 1e4, Math.round(cl((y - sf.t) / H, 0, 1) * 1e4) / 1e4]; layoutTouch(view);
}

// main.js calls this whenever the canvas is resized: v = { vw, vh, css (CSS px per logical px), left, top, safe }.
// Sizes are set in CSS pixels, so a key is the same width under the thumb on every screen: at 100% a key is 38 across,
// the pad 104. Where the player has not put a control it stands in its own place: the pad low on the left; the keys in a
// diamond low on the right as on a controller (J at the foot, A1 left, A2 at the head, D right), S beside it, the flask
// over it, M under the minimap.
export function layoutTouch(v) {
  view = v; const T = touchUI, s = T.size, sf = v.safe;
  const r = cl(Math.round((19 * s) / v.css), 8, 34), R = cl(Math.round((52 * s) / v.css), 20, 90), rm = Math.max(7, Math.round(r * 0.8)), rf = Math.max(8, Math.round(r * 0.9));
  const m = 7, L = sf.l, Rt = v.vw - sf.r, Tp = sf.t, B = v.vh - sf.b, W = Rt - L, H = B - Tp, o = Math.round(r * 2 * 0.98), cx = Rt - m - r - o, cy = B - m - r - o;
  const def = {
    dpad: [L + m + 4 + R, B - m - 2 - R],
    jump: [cx, cy + o], attack: [cx - o, cy], attack2: [cx, cy - o], dash: [cx + o, cy],
    spell: [cx - 2 * o, cy - o], potion: [cx + o, cy - 2 * o - 4],
    menu: [Rt - 4 - rm, Tp + 36 + rm],               // the minimap's foot is 31 px down; this hangs clear below it, flush with its right side
  };
  const rad = { dpad: R, menu: rm, potion: rf };
  const place = (k) => {
    const rr = rad[k] || r, p = T.pos[k], [x, y] = p ? [L + p[0] * W, Tp + p[1] * H] : def[k];
    const c = { cx: Math.round(cl(x, L + rr + 1, Rt - rr - 1)), cy: Math.round(cl(y, Tp + rr + 1, B - rr - 1)), r: rr }; c.x = c.cx - rr; c.y = c.cy - rr; c.w = c.h = rr * 2 + 1; return c;
  };
  Object.assign(T.dpad, place('dpad'), { arm: Math.round(R * 0.36) });
  for (const k of TOUCH_KEYS) T.btn[k] = place(k);
}

// ---- fingers
const fingers = new Map();   // pointerId -> { k: 'dpad' | an action | null, x, y, slide }
const SLIDE = new Set(['attack', 'attack2', 'jump', 'dash', 'spell']);
// what a finger at (x, y) is on: the nearest control it is over, with a few pixels' grace round each
function under(x, y, only = null, grace = 5) {
  const T = touchUI, P = T.dpad; let best = null, bs = Infinity;
  if (!only) { const sd = Math.max(Math.abs(x - P.cx), Math.abs(y - P.cy)) - P.r; if (sd <= grace + 3) { best = 'dpad'; bs = sd; } }
  for (const k of TOUCH_KEYS) { if (only && !only.has(k)) continue; const b = T.btn[k], sd = Math.hypot(x - b.cx, y - b.cy) - b.r; if (sd <= grace && sd < bs) { best = k; bs = sd; } }
  return best;
}
// the pad reads 8 ways from the angle of the thumb to its centre, with a small dead middle. The straight ways are
// wide and the diagonals narrow (20 degrees), so a thumb that runs does not crouch or reach up by drifting
function steer() {
  const t = {}, P = touchUI.dpad; P.on = false;
  for (const f of fingers.values()) {
    if (f.k === 'dpad') {
      P.on = true; const dx = f.x - P.cx, dy = f.y - P.cy; if (Math.hypot(dx, dy) < Math.max(3, P.r * 0.16)) continue;
      const a = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (Math.abs(a) < 60) t.right = true; if (Math.abs(a) > 120) t.left = true; if (a > 40 && a < 140) t.down = true; if (a < -40 && a > -140) t.up = true;
    } else if (f.k) t[f.k] = true;
  }
  P.dirs = { left: !!t.left, right: !!t.right, up: !!t.up, down: !!t.down }; P.vert = !!t.up && !t.left && !t.right;   // straight up: an art (src/player.js)
  src.touch = t;
}
export function initTouch() {
  if (!isTouch()) return; document.body.classList.add('touch'); touchUI.on = true; lastDevice = 'touch';
  const el = document.createElement('div'); el.id = 'touch';
  el.innerHTML = '<div class="layer" aria-label="Touch controls: a D-pad on the left, the keys on the right"></div><div id="rotate"><div>&#8635;</div>Turn your phone sideways</div>';
  document.body.appendChild(el);
  const layer = el.querySelector('.layer'), T = touchUI, lx = (e) => (e.clientX - view.left) / view.css, ly = (e) => (e.clientY - view.top) / view.css;
  const touched = () => { lastDevice = 'touch'; document.body.classList.remove('pad'); };
  const hold = (e) => { try { layer.setPointerCapture(e.pointerId); } catch (err) { /* already gone */ } };
  layer.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && !forceTouch && !T.edit) return;   // a mouse only works the controls when they are asked for (?touch=1), or to move them
    e.preventDefault(); const x = lx(e), y = ly(e);
    if (T.edit) {   // the editor: its own keys first (ui.js lays them out), then a control is picked up where it was touched
      const E = T.edit, h = E.hot.find((q) => x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h);
      if (h) { E.acts.push(h.act); return; }
      const k = under(x, y, null, 10); E.sel = k; if (!k) return; const c = k === 'dpad' ? T.dpad : T.btn[k];
      E.drag = { id: e.pointerId, k, ox: c.cx - x, oy: c.cy - y }; hold(e); return;
    }
    if (!T.live) return; const k = under(x, y); if (!k) return;
    hold(e); fingers.set(e.pointerId, { k, x, y, slide: SLIDE.has(k) }); touched(); steer();
  }, { passive: false });
  layer.addEventListener('pointermove', (e) => {
    if (T.edit) { const g = T.edit.drag; if (g && g.id === e.pointerId) { moveTouch(g.k, lx(e) + g.ox, ly(e) + g.oy); T.edit.moved = true; } return; }
    const f = fingers.get(e.pointerId); if (!f) return; f.x = lx(e); f.y = ly(e);
    if (f.slide) { const k = under(f.x, f.y, SLIDE); if (k) f.k = k; else if (f.k) { const b = T.btn[f.k]; if (Math.hypot(f.x - b.cx, f.y - b.cy) > b.r + 12) f.k = null; } }   // slid off every key: it lets go
    steer();
  });
  const lift = (e) => { if (T.edit && T.edit.drag && T.edit.drag.id === e.pointerId) T.edit.drag = null; if (fingers.delete(e.pointerId)) steer(); };
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) layer.addEventListener(ev, lift);
  layoutTouch(view);
}
