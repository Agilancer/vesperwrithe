// Keyboard, gamepad and touch, folded into one set of actions.
export const ACTIONS = ['left', 'right', 'up', 'down', 'jump', 'attack', 'dash', 'menu'];
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'jump', KeyK: 'jump', KeyZ: 'jump', KeyJ: 'attack', KeyX: 'attack', ShiftLeft: 'dash', ShiftRight: 'dash', KeyL: 'dash', KeyC: 'dash', Enter: 'menu', KeyI: 'menu', Tab: 'menu', Escape: 'menu', KeyE: 'up' };
const src = { key: {}, pad: {}, touch: {} };
export const held = {}, pressed = {}; let prev = {};
export let lastDevice = 'key';

addEventListener('keydown', (e) => { const a = KEYS[e.code]; if (a) { src.key[a] = true; lastDevice = 'key'; e.preventDefault(); } });
addEventListener('keyup', (e) => { const a = KEYS[e.code]; if (a) { src.key[a] = false; e.preventDefault(); } });
addEventListener('blur', () => { src.key = {}; src.touch = {}; });

// ---- gamepads: Xbox, PlayStation, Switch Pro, 8BitDo (Micro included, in its Switch or D-input Bluetooth mode) and
// MFi pads, on desktop and phone browsers alike. Standard layout: face 0-3 (0 bottom, 1 right, 2 left, 3 top),
// bumpers 4/5, triggers 6/7, Select 8, Start 9, d-pad 12-15, left stick on axes 0/1. Pads that do not report the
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
    const ps = { left: d.left || st.left, right: d.right || st.right, up: d.up || st.up || btn(3), down: d.down || st.down, jump: btn(0), attack: btn(2), dash: btn(1) || btn(4) || btn(5) || btn(6) || btn(7), menu: btn(9) || btn(8) };
    for (const a of ACTIONS) if (ps[a]) { s[a] = true; any = true; padFamily = k.family; }
  }
  known.forEach((v, i) => { if (!seen.has(i)) known.delete(i); });
  src.pad = s;
  if (any && lastDevice !== 'pad') { lastDevice = 'pad'; document.body.classList.add('pad'); }
}
export function poll() {
  pollPad();
  for (const a of ACTIONS) { const h = !!(src.key[a] || src.pad[a] || src.touch[a]); pressed[a] = h && !prev[a]; held[a] = h; }
  prev = { ...held };
}
// button names for prompts on whatever is in the player's hands
export const label = (a) => (lastDevice === 'pad' ? ({ ps: { jump: 'CROSS', attack: 'SQUARE', dash: 'CIRCLE', up: 'UP', menu: 'OPTIONS' }, switch: { jump: 'B', attack: 'Y', dash: 'A', up: 'UP', menu: '+' } }[padFamily] || { jump: 'A', attack: 'X', dash: 'B', up: 'UP', menu: 'START' })[a] : lastDevice === 'touch' ? { jump: 'JUMP', attack: 'STRIKE', dash: 'DASH', up: 'UP', menu: 'MENU' }[a] : { jump: 'SPACE', attack: 'J', dash: 'SHIFT', up: 'UP', menu: 'ENTER' }[a]);

// ---- touch: a stick on the left, three buttons and a menu key on the right
export const isTouch = () => /[?&]touch=1/.test(location.search) || (!/[?&]touch=0/.test(location.search) && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window));
export function initTouch() {
  if (!isTouch()) return; document.body.classList.add('touch');
  const el = document.createElement('div'); el.id = 'touch';
  el.innerHTML = '<div class="tzone"><div class="tpad"><i></i></div></div><div class="tact"><button class="tbtn t-jump" data-a="jump">Jump</button><button class="tbtn t-attack" data-a="attack">Strike</button><button class="tbtn t-dash" data-a="dash">Dash</button><button class="tbtn t-menu" data-a="menu">Menu</button></div><div id="rotate"><div>&#8635;</div>Turn your phone sideways</div>';
  document.body.appendChild(el);
  const zone = el.querySelector('.tzone'), pad = el.querySelector('.tpad'), nub = pad.querySelector('i'); let id = null, cx = 0, cy = 0;
  const set = (dx, dy) => { const d = Math.hypot(dx, dy), r = 46, k = d > r ? r / d : 1; nub.style.transform = `translate(${dx * k}px,${dy * k}px)`; src.touch.left = dx < -14; src.touch.right = dx > 14; src.touch.up = dy < -26; src.touch.down = dy > 22; };
  zone.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; id = t.identifier; cx = t.clientX; cy = t.clientY; pad.style.left = cx + 'px'; pad.style.top = cy + 'px'; pad.classList.add('on'); set(0, 0); lastDevice = 'touch'; document.body.classList.remove('pad'); e.preventDefault(); }, { passive: false });
  zone.addEventListener('touchmove', (e) => { for (const t of e.changedTouches) if (t.identifier === id) set(t.clientX - cx, t.clientY - cy); e.preventDefault(); }, { passive: false });
  const end = (e) => { for (const t of e.changedTouches) if (t.identifier === id) { id = null; set(0, 0); pad.classList.remove('on'); } };
  zone.addEventListener('touchend', end); zone.addEventListener('touchcancel', end);
  for (const b of el.querySelectorAll('.tbtn')) { const a = b.dataset.a, on = (e) => { src.touch[a] = true; b.classList.add('on'); lastDevice = 'touch'; e.preventDefault(); }, off = (e) => { src.touch[a] = false; b.classList.remove('on'); e.preventDefault(); }; b.addEventListener('touchstart', on, { passive: false }); b.addEventListener('touchend', off, { passive: false }); b.addEventListener('touchcancel', off, { passive: false }); }
}
