// Shared game state and tuning. One object, imported everywhere.
export const VH = 270;                 // logical screen height in pixels; width follows the window's aspect
export const G = {
  vw: 480, vh: VH, ww: 640, wh: 360, wide: false, boss: null, tick: 0,   // vw x vh: the HUD's screen; ww x wh: the world's (main.js)
  freeze: 0, slowT: 0, shake: 0, cam: { x: 0, y: 0 },
  room: null, roomId: '', ents: [], enemies: [], drops: [], parts: [], gibs: [], decals: [], wallDecals: [], nums: [], fx: [],
  shots: [], mfx: [], buffs: {}, fam: null, castCd: 0,
  player: null, save: null, paused: false, menu: null, banner: null, get: null, gets: [], msg: null, time: 0,
};
export const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const irnd = (a, b) => Math.floor(rnd(a, b + 1));
export const pickOf = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
// HOW LONG WORDS STAY, for somebody who reads slowly (the owner's: his daughter reads them): about fourteen letters a second at most, first letter to last look. Any button still hurries a line.
// TALK: how fast a line is written out, against the pace of whoever says it. dwell: ticks a line of n letters stays once it is all there; asked: what its script asks (a beat, for the joke:
// kept as it is for a word or two, but never too short to read a long one). linger: ticks for a slip that is there all at once (the town's, a lord's in a fight).
export const TALK = 0.85;
export const dwell = (n, asked) => Math.round(asked === undefined ? Math.max(75, n * 2.2) : Math.max(asked, (n - 12) * 2));
export const linger = (n, least = 200) => Math.round(Math.max(least, 90 + n * 4));
export const overlap = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];

// ---- the armoury: the road's thirteen and 800 more, made in src/arms.js (saves hold the old ids, which stay)
import { WEAPONS } from './arms.js';
import { emptyCodex, fixCodex } from './lore.js';   // the book's Codex: what he has read, slain and been given of the tale
export { WEAPONS };
// the healing flask of this castle (the save field is still `vials`)
// (it gives back a share of his whole life, so one is worth the same at the gate and at the throne; never less than 30)
export const DRAUGHT = { name: 'Vesper Draught', most: 6, rest: 2, of: (s) => Math.max(30, Math.round(s.hpMax * 0.35)) };   // most: how many he can carry; rest: how many a Heartfont sees that he does not go on without
// How hard the castle is (the owner's, 19 December 2026: more foes, and they hit harder; made again on the 23rd: see
// docs/GAMEPLAY_BIBLE.md, "The numbers"). Ordinary foes only: a lord's numbers are his module's own. atk: what every
// foe's blow is multiplied by; cap: the most one blow may take of his whole life; xp: what a kill is worth; zones: how
// many more stand in a grown room's zone (the woods, where he sets out, less); crowd: with this many awake about him a
// third may strike at once. `node tools/balance.mjs` walks the whole journey and prints what a blow takes, place by place.
export const HARD = { atk: 1.2, cap: 0.3, xp: 0.8, zones: 1.6, woods: 1.25, crowd: 5 };
// His life grows with his level AND with the vessels he finds, so by the city's end he has about twice what the depth alone
// would give him. What strikes him keeps up (foes and lords alike): `depthOf(lv)`, 1 at the woods, nearly 2 from the Approach on.
export const depthOf = (lv) => 1 + 0.19 * clamp(lv || 0, 0, 5);
// What a blow of `atk` takes through `def`: armour turns a share of it, more the lighter the blow, and never all of it. (It
// was taken off the blow whole, so from the city on nothing in the castle could hurt him.)
export const wound = (atk, def, k = 1) => Math.max(1, Math.round((k * atk * atk) / (atk + 3 * Math.max(0, def))));   // (k: how much harder it strikes, in the Trials and on a second night: src/match.js)
// The level the road makes him by the time he stands among foes of level lv (tools/balance.mjs, every foe once and every
// lord's soul). Experience leans on it (src/player.js gainXp): behind it he learns faster, ahead of it slower, so neither a
// short way through nor an hour's grinding leaves the castle too hard or too soft.
const ROAD = [2, 7, 12, 19, 27, 34, 39];
export const roadLevel = (lv) => (lv <= 6 ? ROAD[Math.max(0, Math.floor(lv))] : Math.round(39 + (lv - 6) * 3.3));
export const lesson = (lvl, lv) => clamp(1 + (roadLevel(lv) + 1 - lvl) * 0.09, 0.1, 1.9);
// What one plain sword blow of his does by the time he stands among foes of level lv (tools/balance.mjs), and what is left of a foe's life past six
// of them: the toughest took sixteen or eighteen blows, which is waiting, not fighting. A lord's life is his module's own (LORD, below).
const BLOW = [10, 12, 14, 20, 25, 28, 33, 35, 36, 39, 40, 41, 42, 44, 45, 50, 50, 52, 52, 57, 57, 62, 62, 64];
export const toughness = (hp, lv) => { const b = BLOW[clamp(Math.round(lv || 0), 0, BLOW.length - 1)], n = hp / b; return Math.round(n > 6 ? (6 + (n - 6) * 0.4) * b : hp); };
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
export const newSave = () => ({ sheet: 2, lvl: 1, xp: 0, hp: 60, hpMax: 60, mp: 20, mpMax: 20, str: 8, con: 6, lck: 4, gold: 150, vials: 1, int: 6, weapons: ['shortsword'], equip: 'shortsword', equip2: null, items: ['roadcloak', 'wornboots'], spells: [], fams: [], charts: [], eq: { helm: null, armour: null, scarf: 'roadcloak', boots: 'wornboots', ring1: null, ring2: null, amulet: null, spell: null, fam: null }, outfit: { scarf: null, armour: null, boots: null, fx: null }, purple: false, shelf: [], room: 'bellmourn_lodge', opened: [], barred: {}, seen: {}, kills: 0, time: 0, abil: {}, thirst: {}, famXp: {}, warps: { bellmourn_market: 1 }, name: 'STRAKER', codex: emptyCodex(), crown: false, loreSeen: {} });   // the town's way ring is awake from the first morning, whether or not he stops by it
export const xpFor = (lvl) => Math.floor(28 * Math.pow(lvl, 1.6));
// one level more: what it adds to the sheet, and he is whole again. (Levels come often, two or three a place, so each is a
// small step: ninety-five of them carry him from the woods to the throne. What he wears and finds is the other half.)
export const VESSEL = { life: 5, mana: 5 };
const grown = (l, k) => (k === 'life' ? Math.floor((l - 1) * 2.5) : k === 'mana' ? l - 1 : k === 'str' ? Math.floor(l / 3) : k === 'con' ? Math.floor(l / 4) : Math.floor(l / 5));
export function raise(s) { const a = s.lvl++, up = (k) => grown(s.lvl, k) - grown(a, k); s.hpMax += up('life'); s.mpMax += up('mana'); s.str += up('str'); s.con += up('con'); s.lck += up('lck'); s.hp = s.hpMax; s.mp = s.mpMax; }
// A journey begun when a level gave three times as much (before the 23rd of December, 2026) is counted again: the same level,
// the same vessels, every gift kept, at what a level gives now. Once (`sheet`).
function recount(s) {
  const l = s.lvl, vl = Math.max(0, Math.round((s.hpMax - 60 - 7 * (l - 1)) / 10)), vm = Math.max(0, Math.round((s.mpMax - 20 - 2 * (l - 1)) / 5)), full = s.hp / Math.max(1, s.hpMax);
  s.str = Math.max(8, s.str - (l - 1) + grown(l, 'str')); s.con = Math.max(6, s.con - Math.floor(l / 2) + grown(l, 'con')); s.lck = Math.max(4, s.lck - Math.floor(l / 3) + grown(l, 'lck'));
  s.hpMax = 60 + grown(l, 'life') + vl * VESSEL.life; s.mpMax = 20 + grown(l, 'mana') + vm * VESSEL.mana; s.hp = Math.max(1, Math.round(s.hpMax * Math.min(1, full))); s.sheet = 2;
}
// ---- the saves. Three journeys, each its own slot in localStorage (the first keeps the key of the old single save),
// the one being played written on its own: at every door, pickup, level and relic, when the book is
// closed, every few seconds on safe footing, and when the page is hidden or closed (phones kill tabs without warning).
// The live sheet resumes where he left off. Its checkpoint is a separate copy from the last Heartfont.
// One storage write commits both, so a slot can never pick up another journey's checkpoint.
const KEYS = ['vesperwrithe.2d.v1', 'vesperwrithe.2d.v1.slot2', 'vesperwrithe.2d.v1.slot3', 'vesperwrithe.2d.v1.trial'];   // the fourth is never listed on the title: the room editor's Play (slot=3) tries rooms in it
let slot = 0;
export const useSlot = (i) => { slot = clamp(i | 0, 0, KEYS.length - 1); };
let gearOk = () => true;                                    // gear.js supplies "is this a thing that goes in that list or slot"
export const gearRules = (fn) => { gearOk = fn; };
// rooms a saved journey may still stand in that have since become part of another
const MOVED = { barbican_6: 'barbican_5', barbican_7: 'barbican_5', barbican_8: 'barbican_5', barbican_j: 'barbican_e', chainmarket_7: 'chainmarket_9', chainmarket_8: 'chainmarket_9', chainmarket_b: 'chainmarket_d', chainmarket_c: 'chainmarket_d',
  cinder_8: 'cinder_7', cinder_9: 'cinder_7', cinder_a: 'cinder_2', cinder_b: 'cinder_f', cinder_d: 'cinder_f', cinder_e: 'cinder_f', cinder_g: 'cinder_5' };
let roomOk = () => true;                                    // main.js supplies the test for "is this a room, and is that floor"
let findFont = () => null;
export const saveRules = (fn, font) => { roomOk = fn; if (font) findFont = font; };
export const saveSpot = (s) => (roomOk(s.room, s.px, s.py) ? [s.px, s.py] : []);   // where he last stood, if that is still good ground
function readSheet(raw) {
  try {
    if (!raw || !Array.isArray(raw.weapons)) return null;
    const d = newSave(), s = { ...d, ...raw }; delete s.checkpoint;
    s.warps = { ...(raw.warps && typeof raw.warps === 'object' ? raw.warps : {}), ...d.warps }; delete s.warps.bellmourn_inn;   // the town's ring: awake for every journey, and moved from the east gate to the market
    for (const k of ['lvl', 'xp', 'hp', 'hpMax', 'mp', 'mpMax', 'str', 'con', 'lck', 'int', 'gold', 'vials', 'kills', 'time']) if (!Number.isFinite(s[k]) || s[k] < 0) s[k] = d[k];
    s.weapons = s.weapons.filter((w) => typeof w === 'string' && Object.hasOwn(WEAPONS, w)); if (!s.weapons.length) s.weapons = d.weapons; if (!s.weapons.includes(s.equip)) s.equip = s.weapons[0];
    if (s.equip2 === s.equip || !s.weapons.includes(s.equip2)) s.equip2 = null;
    for (const k of ['items', 'spells', 'fams']) s[k] = Array.isArray(s[k]) ? s[k].filter((id) => typeof id === 'string' && gearOk(id, k)) : d[k].slice();
    if (raw.eq && typeof raw.eq === 'object' && raw.eq.cloak !== undefined && raw.eq.scarf === undefined) raw.eq.scarf = raw.eq.cloak;   // the cloak slot became the scarf
    s.eq = { ...d.eq, ...(raw.eq && typeof raw.eq === 'object' ? raw.eq : {}) }; for (const k of Object.keys(s.eq)) { const own = k === 'spell' ? s.spells : k === 'fam' ? s.fams : s.items; if (!(k in d.eq) || (s.eq[k] && (!own.includes(s.eq[k]) || !gearOk(s.eq[k], k)))) { if (k in d.eq) s.eq[k] = null; else delete s.eq[k]; } }
    if (s.eq.ring1 && s.eq.ring1 === s.eq.ring2) s.eq.ring2 = null;
    // the Outfit page: for his scarf, coat and boots, a piece he owns shown in place of the one he wears ('own': as he set out; null: what he wears)
    { const o = raw.outfit && typeof raw.outfit === 'object' ? raw.outfit : {}; s.outfit = {}; for (const k of ['scarf', 'armour', 'boots']) { const v = o[k]; s.outfit[k] = v === 'own' ? 'own' : typeof v === 'string' && s.items.includes(v) && gearOk(v, k) ? v : null; }
      s.outfit.fx = o.fx === 'quiet' ? 'quiet' : null; if (raw.purple === true && !raw.outfit) s.outfit.scarf = 'own'; delete s.purple; }   // "keep the purple scarf" was a box on the Equipment page once
    s.shelf = Array.isArray(s.shelf) ? s.shelf.filter((id) => typeof id === 'string' && (WEAPONS[id] || gearOk(id, 'items') || gearOk(id, 'spells') || gearOk(id, 'fams'))) : [];   // what he has sold the librarian
    s.charts = Array.isArray(raw.charts) ? [...new Set(raw.charts.filter((id) => typeof id === 'string' && /^chart_[a-z]+$/.test(id)))] : [];   // the surveyor's (src/charts.js)
    if (!Array.isArray(s.opened)) s.opened = []; for (const k of ['seen', 'abil', 'thirst', 'famXp']) if (!s[k] || typeof s[k] !== 'object') s[k] = {};
    if (typeof s.heart !== 'string' || !/^[a-z0-9_:]{1,40}$/.test(s.heart)) delete s.heart;   // the font that holds his place (src/heartfont.js)
    for (const [k, ok] of [['hunt', (v) => Array.isArray(v) && v[0] >= 0 && v[1] >= 0], ['corners', (v) => v > 0 && v < 4]]) s[k] = raw[k] && typeof raw[k] === 'object' && !Array.isArray(raw[k]) ? Object.fromEntries(Object.entries(raw[k]).filter((q) => ok(q[1]))) : {};   // the Hunter's Book (src/hunt.js) and the gold corners (src/feats.js)
    if (!raw.barred || typeof raw.barred !== 'object' || Array.isArray(raw.barred)) delete s.barred;   // (an older journey: src/barred.js marks what he has walked up to)
    // the tale (src/lore.js): the Codex's lists (an older journey's is made from the lords it has slain and the keys it
    // holds), the crown of a journey brought to its end, and the lines already said once
    s.loreSeen = raw.loreSeen && typeof raw.loreSeen === 'object' && !Array.isArray(raw.loreSeen) ? raw.loreSeen : {};
    s.crown = raw.crown === true || !!raw.cleared; fixCodex(s); if (!(s.velseen > 0 && s.velseen < 5)) delete s.velseen;
    s.name = (typeof raw.name === 'string' ? raw.name.toUpperCase().replace(/[^A-Z0-9 '.-]/g, '').trim().slice(0, 10) : '') || 'STRAKER';
    s.lvl = Math.max(1, s.lvl); s.hpMax = Math.max(1, s.hpMax); s.mpMax = Math.max(1, s.mpMax); if (raw.sheet !== 2 && !(s.hp <= 0)) recount(s); else if (raw.sheet !== 2) { s.hp = s.hpMax; recount(s); } s.hp = Math.min(s.hp, s.hpMax); s.mp = Math.min(s.mp, s.mpMax);
    if (s.hp <= 0) { s.hp = s.hpMax; s.mp = s.mpMax; delete s.px; delete s.py; }
    if (Object.hasOwn(MOVED, s.room)) { s.room = MOVED[s.room]; delete s.px; delete s.py; }
    if (!roomOk(s.room)) { s.room = d.room; delete s.px; delete s.py; } else if (!roomOk(s.room, s.px, s.py)) { delete s.px; delete s.py; }
    return s;
  } catch (e) { return null; }
}
// Never copy the previous checkpoint into the next one, or share mutable lists with live play.
const snapshot = (s) => JSON.parse(JSON.stringify({ ...s, checkpoint: undefined }));
function atFont(s) {
  const id = s.heart === 'bellmourn_inn' ? 'bellmourn_market' : Object.hasOwn(MOVED, s.heart) ? MOVED[s.heart] : s.heart;
  const spot = id && findFont(id, s.room === id ? s.px : undefined);
  if (spot) {
    s.heart = s.room = id; [s.px, s.py] = spot;
    s.vials = Math.max(DRAUGHT.rest, s.vials);
  } else {
    // An older journey without a font, or one whose font was removed.
    delete s.heart; delete s.px; delete s.py; s.room = newSave().room;
  }
  s.hp = s.hpMax; s.mp = s.mpMax;
  return s;
}
export function loadSave(i = slot) {
  let raw;
  try { raw = JSON.parse(localStorage.getItem(KEYS[i])); } catch (e) { return null; }
  const s = readSheet(raw) || (raw && readSheet(raw.checkpoint)); if (!s) return null;   // (where he stands cannot be read: his last rest, if that can)
  // Old saves only named the lit heart. Keep all progress as a one-time starting point.
  const c = raw.checkpoint?.room && readSheet(raw.checkpoint);
  if (!c || c.heart !== s.heart || c.name !== s.name) s.checkpoint = atFont(snapshot(s));
  else s.checkpoint = c.heart ? atFont(c) : c;
  if (s.checkpoint.heart) s.heart = s.checkpoint.heart; else delete s.heart;
  if (s.cleared && !s.checkpoint.cleared && raw.hp > 0) keepWhole(s);   // (a journey brought to its end before the ending was written like a rest, and not rested since)
  return raw.hp <= 0 ? deathSave(s) : s;
}
// Something is kept under a slot's name and none of it can be read: the title shows a torn page there, never an empty one.
export function tornSave(i) { try { const raw = localStorage.getItem(KEYS[i]); return !!raw && raw !== 'null' && !loadSave(i); } catch (e) { return false; } }
// Time played, the ending's death count and the bodies of Velscour's he has seen (src/bosses/spire.js) belong to the journey, even for attempts lost.
export function deathSave(s = G.save) {
  const checkpoint = s.checkpoint || atFont(snapshot(s));
  return { ...snapshot(checkpoint), checkpoint, deaths: s.deaths, time: s.time, saved: s.saved, ...(s.velseen ? { velseen: s.velseen } : {}) };
}
export function saveAtHeartfont(e) {
  if (G.practice || !G.player || G.player.dead) return false;
  const s = G.save;
  s.room = G.roomId; s.heart = e.id || G.roomId;
  s.checkpoint = atFont({ ...snapshot(s), px: G.player.x });
  return storeSave();
}
// The whole journey as it stands, written as a rest writes it, though he is at no font: he would come back at the last heart he
// rested at (or, if he never has, where the journey began) with all of this done. The ending is written so (src/ending.js).
function keepWhole(s) {
  const c = s.checkpoint, now = snapshot(s);
  s.checkpoint = s.heart || !c ? atFont(now) : Object.assign(now, { room: c.room, px: c.px, py: c.py, hp: now.hpMax, mp: now.mpMax });
}
export function writeJourney() { if (G.practice || !G.save) return false; keepWhole(G.save); return storeSave(); }
export function storeSave() {
  if (G.practice) return false;   // Individual fight previews never write to a journey.
  const s = G.save, p = G.player; if (!s) return false;
  if (p && !p.dead && s.room === G.roomId) { s.px = Math.round(p.safe[0]); s.py = Math.round(p.safe[1]); }
  s.saved = Date.now();
  // The first room of a new journey is its fallback, including secret starts and later nights.
  if (!s.checkpoint && !p?.dead) s.checkpoint = snapshot(s);
  // A lethal hit writes the rollback immediately. Page hide and any late autosaves must agree.
  try { localStorage.setItem(KEYS[slot], JSON.stringify(p?.dead ? deathSave(s) : s)); return true; } catch (e) { return false; }
}
export const wipeSave = (i = slot) => { try { localStorage.removeItem(KEYS[i]); localStorage.removeItem('vesperwrithe.2d.trials' + i); } catch (e) { /* */ } };
