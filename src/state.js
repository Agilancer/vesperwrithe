// Shared game state and tuning. One object, imported everywhere.
export const VH = 270;                 // logical screen height in pixels; width follows the window's aspect
export const G = {
  vw: 480, vh: VH, tick: 0, freeze: 0, shake: 0, cam: { x: 0, y: 0 },
  room: null, roomId: '', ents: [], enemies: [], drops: [], parts: [], gibs: [], decals: [], wallDecals: [], nums: [], fx: [],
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
  mace: { name: "Mourner's Mace", cls: 'slash', atk: 9, text: 'Flanged iron. Breaks what is already dead.' },
  rapier: { name: 'Vesper Rapier', cls: 'thrust', atk: 8, text: 'A long, level thrust that keeps the dead at arm\'s length.' },
  saber: { name: 'Gallery Sabre', cls: 'slash', atk: 11, text: 'A curved blade from the castle wall. Still keen.' },
  claymore: { name: 'Undercroft Claymore', cls: 'heavy', atk: 17, text: 'Two hands, one great arc. Nothing stays whole.' },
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
export const newSave = () => ({ lvl: 1, xp: 0, hp: 60, hpMax: 60, mp: 20, mpMax: 20, str: 8, con: 6, lck: 4, gold: 0, vials: 1, weapons: ['shortsword'], equip: 'shortsword', room: 'road', opened: [], seen: {}, kills: 0, time: 0, abil: {} });
export const xpFor = (lvl) => Math.floor(28 * Math.pow(lvl, 1.6));
const KEY = 'vesperwrithe.2d.v1';
export const loadSave = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.weapons ? { ...newSave(), ...s } : null; } catch (e) { return null; } };
export const storeSave = () => { try { localStorage.setItem(KEY, JSON.stringify(G.save)); } catch (e) { /* private mode */ } };
export const wipeSave = () => { try { localStorage.removeItem(KEY); } catch (e) { /* */ } };
