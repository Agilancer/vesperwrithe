// Keyboard, gamepad and touch, folded into one set of actions.
export const ACTIONS = ['left', 'right', 'up', 'down', 'jump', 'attack', 'attack2', 'dash', 'menu', 'spell', 'potion'];
const KEYS = { KeyQ: 'potion', KeyR: 'potion', KeyH: 'potion', KeyI: 'spell', KeyV: 'spell', KeyF: 'spell',  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'jump', KeyK: 'jump', KeyZ: 'jump', KeyJ: 'attack', KeyX: 'attack', KeyU: 'attack2', ShiftLeft: 'dash', ShiftRight: 'dash', KeyL: 'dash', KeyC: 'dash', Enter: 'menu', Tab: 'menu', Escape: 'menu', KeyE: 'up' };
const src = { key: {}, pad: {}, touch: {} };
export const held = {}, pressed = {}; let prev = {};
export let lastDevice = 'key';

addEventListener('keydown', (e) => { const a = KEYS[e.code]; if (a) { src.key[a] = true; lastDevice = 'key'; document.body.classList.remove('pad'); e.preventDefault(); } });
addEventListener('keyup', (e) => { const a = KEYS[e.code]; if (a) { src.key[a] = false; e.preventDefault(); } });
export const clearInput = () => { src.key = {}; src.touch = {}; touchUI.stick.on = false; touchUI.stick.nx = touchUI.stick.ny = 0; };
addEventListener('blur', () => clearInput());

// ---- gamepads: Xbox, PlayStation, Switch Pro, 8BitDo (Micro included, in its Switch or D-input Bluetooth mode) and
// MFi pads, on desktop and phone browsers alike. Standard layout: face 0-3 (0 bottom, 1 right, 2 left, 3 top). Left and top strike with weapons 1 and 2,
// bumpers 4/5, triggers 6/7, Select 8, Start 9, d-pad 12-15, left stick on axes 0/1. The left bumper (L1 / LB / L)
// drinks a draught, the right bumper or trigger casts, the left trigger dodges with the right face button. Pads that do not report the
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
    const ps = { left: d.left || st.left, right: d.right || st.right, up: d.up || st.up, down: d.down || st.down, jump: btn(0), attack: btn(2), attack2: btn(3), spell: btn(5) || btn(7), potion: btn(4), dash: btn(1) || btn(6), menu: btn(9) || btn(8) };
    for (const a of ACTIONS) if (ps[a]) { s[a] = true; any = true; padFamily = k.family; }
  }
  known.forEach((v, i) => { if (!seen.has(i)) known.delete(i); });
  src.pad = s;
  if (any && lastDevice !== 'pad') { lastDevice = 'pad'; document.body.classList.add('pad'); }
}
// while the game walks him itself (through a door), the player's hands are off: force({ right: true }), then force(null)
let forced = null; export const force = (f) => { forced = f; };
export const rawHeld = (a) => !!(src.key[a] || src.pad[a] || src.touch[a]);   // what his own hands hold, under any forcing (src/scenario.js roots him at a brazier)
export function poll() {
  pollPad(); taps.length = 0; if (tapQ.length) { taps.push(...tapQ); tapQ = []; }
  for (const a of ACTIONS) { const h = forced ? !!forced[a] : !!(src.key[a] || src.pad[a] || src.touch[a]); pressed[a] = h && !prev[a]; held[a] = h; }
  prev = { ...held };
}
// button names for prompts on whatever is in the player's hands (8BitDo pads carry Nintendo's lettering)
const PAD_NAMES = { ps: { jump: 'CROSS', attack: 'SQUARE', attack2: 'TRIANGLE', dash: 'CIRCLE', up: 'UP', menu: 'OPTIONS', spell: 'R1', potion: 'L1' }, switch: { jump: 'B', attack: 'Y', attack2: 'X', dash: 'A', up: 'UP', menu: '+', spell: 'R', potion: 'L' }, '8bitdo': { jump: 'B', attack: 'Y', attack2: 'X', dash: 'A', up: 'UP', menu: 'START', spell: 'R', potion: 'L' } };
export const label = (a) => (lastDevice === 'pad' ? (PAD_NAMES[padFamily] || { jump: 'A', attack: 'X', attack2: 'Y', dash: 'B', up: 'UP', menu: 'START', spell: 'RB', potion: 'LB' })[a] : lastDevice === 'touch' ? { jump: 'JUMP', attack: 'STRIKE', attack2: 'ALT', dash: 'DODGE', up: 'UP', menu: 'MENU', spell: 'CAST', potion: 'FLASK' }[a] : { jump: 'SPACE', attack: 'J', attack2: 'U', dash: 'SHIFT', up: 'UP', menu: 'ENTER', spell: 'I', potion: 'Q' }[a]);

// ---- touch: a thumb stick on the left, JUMP / STRIKE / ALT / DODGE / CAST on the right with the draught's flask over
// them, and a MENU key under the minimap.
// The controls are pixel art drawn on the game canvas (ui.js, drawTouch). What lives in the DOM is only a set of
// invisible hit areas laid exactly over them. `touchUI` is the one description both sides read, in logical pixels.
export const isTouch = () => /[?&]touch=1/.test(location.search) || (!/[?&]touch=0/.test(location.search) && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window));
export const touchUI = { on: false, zone: { x: 0, y: 0, w: 0, h: 0 }, stick: { on: false, x: 0, y: 0, nx: 0, ny: 0, r: 26, restX: 40, restY: 150 }, btn: {}, down: (a) => !!src.touch[a] };
const forceTouch = /[?&]touch=1/.test(location.search);
export const touchActive = () => touchUI.on && (forceTouch || lastDevice === 'touch');
// taps and clicks that landed on the game canvas since the last tick, in logical pixels (the pause book reads them)
export const taps = []; let tapQ = [];
let view = { vw: 480, vh: 270, css: 2, left: 0, top: 0, safe: { l: 0, r: 0, t: 0, b: 0 } }, hits = null;
addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch' && lastDevice !== 'touch') { lastDevice = 'touch'; document.body.classList.remove('pad'); }
  tapQ.push({ x: (e.clientX - view.left) / view.css, y: (e.clientY - view.top) / view.css }); if (tapQ.length > 8) tapQ.shift();
});
// main.js calls this whenever the canvas is resized: v = { vw, vh, css (CSS px per logical px), left, top, safe }
export function layoutTouch(v) {
  view = v; const T = touchUI, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const u = cl(Math.round(58 / v.css), 26, 58), m = 5, R = v.vw - m - v.safe.r, B = v.vh - m - v.safe.b, jw = u + 6, sw = u + 12, dw = u + 6, dh = Math.round(u * 0.74);
  T.btn.jump = { x: R - jw, y: B - u, w: jw, h: u };
  T.btn.attack = { x: R - jw - 4 - sw, y: B - u - 3, w: sw, h: u };
  T.btn.attack2 = { x: T.btn.attack.x - 4 - u, y: T.btn.attack.y, w: u, h: u };
  T.btn.dash = { x: R - dw, y: B - u - 4 - dh, w: dw, h: dh };
  T.btn.spell = { x: R - jw - 4 - sw, y: B - u - 3 - 4 - dh, w: sw, h: dh };
  T.btn.potion = { x: R - jw - 4 - sw, y: B - u - 3 - 4 - dh - 7 - dh, w: sw, h: dh };   // the flask: over CAST with a wider gap, well away from a thumb that dodges in a panic
  T.btn.menu = { x: R - 35, y: v.safe.t + 28, w: 35, h: 15 };     // the minimap ends at y = 23; this sits clear below it
  T.stick.r = cl(Math.round(50 / v.css), 22, 50); T.stick.restX = m + v.safe.l + T.stick.r + 6; T.stick.restY = B - T.stick.r - 4;
  T.zone = { x: 0, y: 40 + v.safe.t, w: Math.floor(v.vw * 0.46), h: v.vh - 40 - v.safe.t };
  if (!hits) return;
  const put = (el, r) => { el.style.left = v.left + r.x * v.css + 'px'; el.style.top = v.top + r.y * v.css + 'px'; el.style.width = r.w * v.css + 'px'; el.style.height = r.h * v.css + 'px'; };
  put(hits.zone, T.zone); for (const a of Object.keys(T.btn)) put(hits[a], T.btn[a]);
}
export function initTouch() {
  if (!isTouch()) return; document.body.classList.add('touch'); touchUI.on = true; lastDevice = 'touch';
  const el = document.createElement('div'); el.id = 'touch';
  el.innerHTML = '<div class="hit tzone"></div><div class="hit tbtn" data-a="jump" aria-label="Jump"></div><div class="hit tbtn" data-a="attack" aria-label="Strike"></div><div class="hit tbtn" data-a="attack2" aria-label="Strike with second weapon"></div><div class="hit tbtn" data-a="dash" aria-label="Dodge"></div><div class="hit tbtn" data-a="spell" aria-label="Cast"></div><div class="hit tbtn" data-a="potion" aria-label="Drink a draught"></div><div class="hit tbtn" data-a="menu" aria-label="Menu"></div><div id="rotate"><div>&#8635;</div>Turn your phone sideways</div>';
  document.body.appendChild(el);
  const zone = el.querySelector('.tzone'), st = touchUI.stick; let id = null, cx = 0, cy = 0; hits = { zone };
  const touched = () => { lastDevice = 'touch'; document.body.classList.remove('pad'); };
  // the stick floats: it centres itself wherever the thumb lands. Thresholds are in CSS pixels, so the throw feels the same on every screen
  const set = (dx, dy) => { const d = Math.hypot(dx, dy), r = st.r * view.css, k = d > r ? r / d : 1; st.nx = (dx * k) / view.css; st.ny = (dy * k) / view.css; src.touch.left = dx < -14; src.touch.right = dx > 14; src.touch.up = dy < -26; st.vert = dy < -26 && Math.abs(dx) < -dy * 0.7; src.touch.down = dy > 22; };
  zone.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; id = t.identifier; cx = t.clientX; cy = t.clientY; st.on = true; st.x = (cx - view.left) / view.css; st.y = (cy - view.top) / view.css; set(0, 0); touched(); e.preventDefault(); }, { passive: false });
  zone.addEventListener('touchmove', (e) => { for (const t of e.changedTouches) if (t.identifier === id) set(t.clientX - cx, t.clientY - cy); e.preventDefault(); }, { passive: false });
  const end = (e) => { for (const t of e.changedTouches) if (t.identifier === id) { id = null; set(0, 0); st.on = false; } };
  zone.addEventListener('touchend', end); zone.addEventListener('touchcancel', end);
  for (const b of el.querySelectorAll('.tbtn')) { const a = b.dataset.a, on = (e) => { src.touch[a] = true; touched(); e.preventDefault(); }, off = (e) => { src.touch[a] = false; e.preventDefault(); }; hits[a] = b; b.addEventListener('touchstart', on, { passive: false }); b.addEventListener('touchend', off, { passive: false }); b.addEventListener('touchcancel', off, { passive: false }); }
  layoutTouch(view);
}
