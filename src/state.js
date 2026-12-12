// Shared game state and tuning. One object, imported everywhere.
export const VH = 270;                 // logical screen height in pixels; width follows the window's aspect
export const G = {
  vw: 480, vh: VH, ww: 640, wh: 360, wide: false, boss: null, tick: 0,   // vw x vh: the HUD's screen; ww x wh: the world's (main.js)
  freeze: 0, shake: 0, cam: { x: 0, y: 0 },
  room: null, roomId: '', ents: [], enemies: [], drops: [], parts: [], gibs: [], decals: [], wallDecals: [], nums: [], fx: [],
  shots: [], mfx: [], buffs: {}, fam: null, castCd: 0,
  player: null, save: null, paused: false, menu: null, banner: null, msg: null, time: 0,
};
export const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const irnd = (a, b) => Math.floor(rnd(a, b + 1));
export const pickOf = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const overlap = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];

// ---- the armoury of this first stretch of road
export const WEAPONS = {
  shortsword: { name: 'Road-worn Shortsword', cls: 'slash', atk: 6, text: 'Plain steel. It has seen you this far.' },
  dagger: { name: "Gravedigger's Bodkin", cls: 'stab', atk: 4, text: 'Quick as a blink. Strikes before they finish rising.' },
  mace: { name: "Mourner's Mace", cls: 'slash', kind: 'crush', atk: 9, text: 'Flanged iron. Breaks what is already dead.' },   // its own heavier swing (the art's `crush` animation); it breaks rather than cuts
  rapier: { name: 'Vesper Rapier', cls: 'thrust', atk: 8, text: 'A long, level thrust that keeps the dead at arm\'s length.' },
  saber: { name: 'Gallery Sabre', cls: 'slash', atk: 11, text: 'A curved blade from the castle wall. Still keen.' },
  claymore: { name: 'Undercroft Claymore', cls: 'heavy', atk: 17, text: 'Two hands, one great arc. Nothing stays whole.' },
  // whips reach far and crack; boomerangs fly out and come home; pistols are weak, slow to load, and reach across a room
  lash: { name: "Drover's Lash", cls: 'whip', atk: 5, text: 'Plaited leather. It reaches farther than any blade.' },
  thornchain: { name: 'Thorn Chain', cls: 'whip', atk: 9, text: 'Iron links with hooks let in.' },
  scourge: { name: "Bellringer's Scourge", cls: 'whip', atk: 13, text: 'A bell rope, weighted. It tolls on whatever it meets.' },
  crossblade: { name: 'Crossblade', cls: 'throw', atk: 6, text: 'Four edges on a hub. It comes back to the hand.' },
  ravenwing: { name: 'Raven Wing', cls: 'throw', atk: 10, text: 'A black bent blade that flies like its namesake.' },
  flintlock: { name: "Pilgrim's Flintlock", cls: 'shoot', atk: 3, text: 'One weak ball, a long way off.' },
  twinbore: { name: 'Twin-bore Pistol', cls: 'shoot', atk: 5, text: 'Two barrels. Still no match for steel up close.' },
};
// the healing flask of this castle (the save field is still `vials`)
export const DRAUGHT = { name: 'Vesper Draught', heal: 30 };
export const ZOMBIES = {
  // speed = mean ground speed (px per tick) of the kind's own baked walk cycle: change it and the cycle plays
  // faster or slower to match, feet still planted. hw, h = body box; reach = how close before it winds up to strike
  walker: { name: 'Gravewalker', hp: 14, atk: 7, xp: 6, speed: 0.414, gold: [1, 6], hw: 8, h: 40, reach: 50 },
  mourner: { name: 'Mourner', hp: 11, atk: 6, xp: 7, speed: 0.5625, gold: [1, 8], hw: 6, h: 58, reach: 42 },
  guard: { name: 'Gate Corpse', hp: 34, atk: 11, xp: 16, speed: 0.3226, gold: [6, 20], hw: 8, h: 66, reach: 50 },
};
// Relics: each one found sets a flag on the save (`abil`) that the hero's moves and the castle's gates test.
export const RELICS = {
  raven: { name: 'The Raven Step', text: 'JUMP AGAIN IN THE AIR.' },
};
export const newSave = () => ({ lvl: 1, xp: 0, hp: 60, hpMax: 60, mp: 20, mpMax: 20, str: 8, con: 6, lck: 4, gold: 0, vials: 1, int: 6, weapons: ['shortsword'], equip: 'shortsword', items: ['roadcloak', 'wornboots'], spells: [], fams: [], eq: { armour: null, cloak: 'roadcloak', boots: 'wornboots', ring1: null, ring2: null, spell: null, fam: null }, shelf: [], room: 'road', opened: [], seen: {}, kills: 0, time: 0, abil: {}, name: 'STRAKER' });
export const xpFor = (lvl) => Math.floor(28 * Math.pow(lvl, 1.6));
// ---- the saves. Three journeys, each its own slot in localStorage (the first keeps the key of the old single save),
// the one being played written on its own: at every door, pickup, level and relic, when the book is
// closed, every few seconds on safe footing, and when the page is hidden or closed (phones kill tabs without warning).
// It holds the whole sheet plus where he last stood (`px`, `py` in `room`), so a journey resumes where it was left.
const KEYS = ['vesperwrithe.2d.v1', 'vesperwrithe.2d.v1.slot2', 'vesperwrithe.2d.v1.slot3'];
let slot = 0;
export const useSlot = (i) => { slot = clamp(i | 0, 0, KEYS.length - 1); };
let gearOk = () => true;                                    // gear.js supplies "is this a thing that goes in that list or slot"
export const gearRules = (fn) => { gearOk = fn; };
let roomOk = () => true;                                    // main.js supplies the test for "is this a room, and is that floor"
export const saveRules = (fn) => { roomOk = fn; };
export const saveSpot = (s) => (roomOk(s.room, s.px, s.py) ? [s.px, s.py] : []);   // where he last stood, if that is still good ground
export function loadSave(i = slot) {
  try {
    const raw = JSON.parse(localStorage.getItem(KEYS[i])); if (!raw || !Array.isArray(raw.weapons)) return null;
    const d = newSave(), s = { ...d, ...raw };
    for (const k of ['lvl', 'xp', 'hp', 'hpMax', 'mp', 'mpMax', 'str', 'con', 'lck', 'int', 'gold', 'vials', 'kills', 'time']) if (!Number.isFinite(s[k]) || s[k] < 0) s[k] = d[k];
    s.weapons = s.weapons.filter((w) => WEAPONS[w]); if (!s.weapons.length) s.weapons = d.weapons; if (!s.weapons.includes(s.equip)) s.equip = s.weapons[0];
    for (const k of ['items', 'spells', 'fams']) s[k] = Array.isArray(s[k]) ? s[k].filter((id) => typeof id === 'string' && gearOk(id, k)) : d[k].slice();
    s.eq = { ...d.eq, ...(raw.eq && typeof raw.eq === 'object' ? raw.eq : {}) }; for (const k of Object.keys(s.eq)) { const own = k === 'spell' ? s.spells : k === 'fam' ? s.fams : s.items; if (!(k in d.eq) || (s.eq[k] && (!own.includes(s.eq[k]) || !gearOk(s.eq[k], k)))) { if (k in d.eq) s.eq[k] = null; else delete s.eq[k]; } }
    if (s.eq.ring1 && s.eq.ring1 === s.eq.ring2) s.eq.ring2 = null;
    s.shelf = Array.isArray(s.shelf) ? s.shelf.filter((id) => typeof id === 'string' && (WEAPONS[id] || gearOk(id, 'items') || gearOk(id, 'spells') || gearOk(id, 'fams'))) : [];   // what he has sold the librarian
    if (!Array.isArray(s.opened)) s.opened = []; for (const k of ['seen', 'abil']) if (!s[k] || typeof s[k] !== 'object') s[k] = {};
    s.name = (typeof raw.name === 'string' ? raw.name.toUpperCase().replace(/[^A-Z0-9 '.-]/g, '').trim().slice(0, 10) : '') || 'STRAKER';
    s.lvl = Math.max(1, s.lvl); s.hpMax = Math.max(1, s.hpMax); s.hp = Math.min(s.hp, s.hpMax); s.mp = Math.min(s.mp, s.mpMax);
    if (s.hp <= 0) { s.hp = s.hpMax; s.mp = s.mpMax; delete s.px; delete s.py; }   // the page was closed on the death screen: he wakes at the door
    if (!roomOk(s.room)) { s.room = d.room; delete s.px; delete s.py; } else if (!roomOk(s.room, s.px, s.py)) { delete s.px; delete s.py; }
    return s;
  } catch (e) { return null; }
}
export function storeSave() {
  const s = G.save, p = G.player; if (!s) return false;
  if (p && !p.dead && s.room === G.roomId) { s.px = Math.round(p.safe[0]); s.py = Math.round(p.safe[1]); }
  s.saved = Date.now();
  try { localStorage.setItem(KEYS[slot], JSON.stringify(s)); return true; } catch (e) { return false; /* private mode, or storage is full */ }
}
export const wipeSave = (i = slot) => { try { localStorage.removeItem(KEYS[i]); } catch (e) { /* */ } };
