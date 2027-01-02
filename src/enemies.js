import { familySound, attackSound, hurtSound, deathSound, updateCreatureSounds } from './gameSounds.js';
import {drawTraces,traceStrike} from './attack-art.js';
// The dead and the things in the rooms: zombies that claw up through the floor, candles, chests, braziers, seals, drops.
import { ART, askPic, draw, animAt, animLen, twoTone, canvasOf, veil, need } from './assets.js';
import { afflict, afflictHooks, afflictTick, afflictMult, struck, heldTint, HELD_TONES } from './afflict.js';
import { TILE, T } from './rooms.js';
import { AREA, roomLv, rng, hashStr, CW } from './castle.js';
import { G, ZOMBIES, WEAPONS, HARD, rnd, irnd, pickOf, overlap, clamp, storeSave, DRAUGHT, RELICS, VESSEL, depthOf } from './state.js';
import { spawnOrb, restoreOrb, resetOrb, orbHolds } from './soulorb.js';
import { kitPic } from './areakit.js';
import { floorAt, wallAt, solid, tile, eraseTiles, themeMeta, onScreen, sleeping } from './world.js';
import { hbox, attackBox, atkPower, hurtPlayer, slipped, sureBlow, gainXp } from './player.js';
import { bellFaces } from './tide.js';
import { deepBack, deepFace } from './deepwater.js';
import { meltBack, meltFace } from './foundryair.js';
import { spawnFx, number, blood, gore, debris, stain, impact, spurt, prepareDeath } from './fx.js';
import { held, pressed, force, label } from './input.js';
import { MECH } from './relics.js';
import { openGot } from './ui.js';
import { sfx } from './audio.js';
import { gift, stat, grant, teach, found, draughtFound, loot, onKill, reserve, iconOf, owns, pickTiered, tierAt } from './magic.js';
import { ALL_IDS, ITEM } from './gear.js';
import { standIn, chartWorth } from './charts.js';
import { clearFlames } from './flames.js';
import { technique, spawnFoe, makeFoe, placeFoe, spawnBoss, updateFoes, drawFoes, drawFoeShots, hitFoe, box as fbox, KINDS, BOSSES, dropWith, F, drawGhosts, famOf } from './foes.js';
import { updateFolk, drawFolk, townTick, updatePell } from './folk.js';
import { updateShrine, drawShrine } from './shrines.js';
import { plaquesIn, codexAdd } from './lore.js';
import { makeGins } from './gins.js';
import { chestLook, chestFrame, besideCandle } from './chests.js';

// ---- the dead of each area: the same bodies in the area's own colours (master ramps from the bake), and harder the
// deeper into the castle they stand. Recoloured once per area, the last few kept.
const TINT = { cloister: ['stone', 'hall'], undercroft: ['earth', 'wood'], chapel: ['hall', 'carpet'], stacks: ['bark', 'wood'], lab: ['verdigris', 'bronze'], aqueduct: ['glass', 'mist'], ossuary: ['bone', 'earth'], armoury: ['iron', 'carpet'], conservatory: ['grass', 'leaf'], menagerie: ['earth', 'bark'], mirrors: ['pool', 'carpetPool'], foundry: ['carpet', 'iron'], clock: ['bronze', 'iron'], observatory: ['glass', 'cloud'], ramparts: ['stone', 'sky'], oubliette: ['deep', 'deep'], keep: ['hall', 'carpet'], spire: ['sky', 'glassR'], boss: ['gold', 'carpet'] };
const tintsKept = [];
export function tintedZombies(key) {
  const id = 'zombie@' + key; if (ART.atlases[id]) return id; const P = ART.palette, base = ART.atlases.zombie; if (!P || !TINT[key]) return 'zombie';
  const hex = (h) => parseInt(h.slice(1, 7), 16), ramp = (n) => P.ENV[n] || P.ZOMBIE[n], map = new Map();
  const add = (src, dst) => { const a = P.ZOMBIE[src], b = ramp(dst); if (a && b) a.forEach((h, i) => map.set(hex(h), hex(b[Math.round((i * (b.length - 1)) / Math.max(1, a.length - 1))]))); };
  for (const k of ['flesh', 'fleshB', 'fleshC']) add(k, TINT[key][0]); for (const k of ['rag', 'shroud', 'gambeson', 'tabard', 'ragB', 'hose']) add(k, TINT[key][1]);
  const c = canvasOf(base.img.width, base.img.height), x = c.getContext('2d'); x.drawImage(base.img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), q = d.data;
  for (let i = 0; i < q.length; i += 4) { if (!q[i + 3]) continue; const v = map.get((q[i] << 16) | (q[i + 1] << 8) | q[i + 2]); if (v !== undefined) { q[i] = v >> 16; q[i + 1] = (v >> 8) & 255; q[i + 2] = v & 255; } }
  x.putImageData(d, 0, 0); ART.atlases[id] = { ...base, img: c, flip: null, tints: {}, fc: {} };   // (its frames are mirrored and flashed one by one, as they are drawn)
  for (const old of tintsKept.splice(0)) if (old !== id) { if (old === G.zatlas || old === 'zombie@boss') tintsKept.push(old); else delete ART.atlases[old]; }   // this area's and the last one's (4 MB each)
  tintsKept.push(id);
  return id;
}
const scaled = new Map();
// a kind's numbers at a depth: lv 0 is the cloister, 17 the throne spire
export function zst(z) {
  const k = z.kind + (z.boss ? '!' : '') + ':' + (z.lv || 0) + (G.night ? G.night.key : ''); let st = scaled.get(k); if (st) return st; const b = ZOMBIES[z.kind], lv = z.lv || 0;
  st = { ...b, hp: Math.round(b.hp * (1 + 0.5 * lv)), atk: Math.round(b.atk * (1 + 0.24 * lv) * HARD.atk * depthOf(lv)), xp: Math.round(b.xp * (1 + 0.7 * lv) * HARD.xp), gold: [Math.round(b.gold[0] * (1 + 0.4 * lv)), Math.round(b.gold[1] * (1 + 0.4 * lv))] };
  if (z.boss) Object.assign(st, { hp: Math.round(150 * (1 + 0.6 * lv)), atk: Math.round(14 * (1 + 0.22 * lv)), xp: Math.round(160 * (1 + 0.8 * lv)), gold: [40 + lv * 20, 90 + lv * 40], speed: b.speed * 1.5, reach: b.reach + 6 });
  if (G.night) { st.hp = Math.round(st.hp * G.night.life(lv)); st.xp = G.night.xp(b.xp * (z.boss ? 6 : 1), lv); }
  scaled.set(k, st); return st;
}
// the locked things: shut means its cells are solid
export const setBar = (o, open) => { const r = G.room; for (let y = o.y0; y <= o.y1; y++) for (let x = o.x0; x <= o.x1; x++) r.set(x, y, open ? T.AIR : T.SOLID); o.open = open; };
const flag = (f) => (typeof f === 'function' ? f(G.save) : !!(G.save.abil[f]));   // a gate may ask more than one relic (the Castle Gate of Phobos: how many lords are dead)

// ---- room furniture
export function spawnRoom() {
  clearFlames();
  G.ents = []; G.enemies = []; G.drops = []; G.gibs = []; G.parts = []; G.fx = []; G.decals = []; G.wallDecals = []; G.nums = []; G.jets = [];
  resetOrb(); if (mechHeld) { mechHeld = false; force(null); if (G.player) G.player.pose = null; }   // a machine he was working when the room changed
  // every glow is centred on its flame: cy is the row of the middle of the flame's hot core (a chandelier's flame is
  // drawn 8 px under its light's y, a standing candle's 29 px over its foot; both sprites are 9 px tall)
  G.lights = (G.art.lights || []).map((l) => ({ ...l, flame: true, cy: l.y + 4 }));
  const pools = G.art.pools || [];
  G.foeShots = []; G.tolls = []; G.save.bosses = G.save.bosses || {};
  for (const e of G.room.ents) {
    if (e.type === 'foe') { placeFoe(e, e.lv ?? roomLv(G.room)); continue; }   // a set piece may stand above the room's level (src/woods.js)   // set in the room: sentries, things that wait
    const o = { ...e, t: irnd(0, 60) };
    if (e.type === 'relic') o.taken = !!G.save.abil[e.abil];
    if (e.type === 'relic' && MECH[e.abil]) { const done = !!G.save.abil[e.abil]; Object.assign(o, { type: 'mech', done, f: done ? MECH[e.abil].frames - 1 : 0, flip: !!(G.save.mflip && G.save.mflip[e.abil]), work: null }); }   // the winch and the sluice wheel are built where they stand
    if (e.type === 'seal' && e.needs && G.save.abil[e.needs]) continue;   // a way a relic has opened
    if (e.type === 'chest') { o.id = G.roomId + ':' + e.item; o.open = G.save.opened.includes(o.id); o.look = chestLook(e, G.roomId, tierAt(roomLv(G.room)) / 17); o.x = besideCandle(e, G.room.ents, (x) => [-12, 0, 12].every((d) => tile(x + d, e.y + 4) !== T.AIR && !solid(x + d, e.y - 6))); reserve(e.item); }
    if (e.type === 'candle') { G.lights.push({ x: e.x, cy: e.y - (e.fy ?? 29) - 4, ent: o }); o.pool = pools.find((p) => p.at[0] === e.x && p.at[1] === e.y) || e.pool || null; }   // (fy: a wick's height, where a room's own iron carries the candle, and e.pool its light: src/areas/barbican.js)   // its light on the wall goes out with it
    if (e.type === 'brazier') G.lights.push({ x: e.x, cy: e.y - 36, big: true, ent: o });   // (a cold one throws none: a scenario's to kindle)
    if (o.lesson && !lectern && !readingArt) {
      readingArt = true;
      askPic('assets/lectern.png', img => { lectern = img; }, () => { readingArt = false; });
    }
    G.ents.push(o);
  }
  // the stones of the tale (src/lore.js PLAQUES): a low stone to stop at and read, set down where its room has floor for it
  for (const q of plaquesIn(G.roomId)) G.ents.push({ type: 'plaque', id: q.id, text: q.text, x: q.x * TILE + 8, y: q.y * TILE, t: irnd(0, 60) });
  { const c = standIn(G.roomId); if (c) G.ents.push({ type: 'chart', id: c.id, x: c.at[1] * TILE + 8, y: c.at[2] * TILE, t: irnd(0, 60), taken: G.save.opened.includes('stand:' + c.id) }); }   // the surveyor's stand (src/charts.js)
  for (const z of G.room.zones) { z.timer = 40; z.alive = 0; }
  makeGins(); makeSlots();
  const r = G.room; G.zatlas = r.gen ? tintedZombies(r.area) : 'zombie'; G.boss = null; G.bossZone = null;
  // the road's and the hall's bosses wait out in the open (src/bosses/road.js, hall.js: field)
  for (const B of Object.values(BOSSES)) if (B.field && B.field.room === G.roomId && B.think && !G.save.bosses[B.area]) { const b = spawnBoss(B.area, B.field.x * TILE, B.field.y * TILE, roomLv(G.room)); if (b) G.boss = b; }
  for (const B of Object.values(BOSSES)) if (B.field && B.field.room === G.roomId && G.save.bosses[B.area]) { restoreOrb(B.area, B.field.x * TILE, B.field.y * TILE); if (B.remains) spawnBoss(B.area, B.field.x * TILE, B.field.y * TILE, roomLv(G.room)); }   // a soul he left on the open ground, and what is left of him
  if (!r.gen) return;
  G.save.broken = G.save.broken || {}; G.save.warps = G.save.warps || {};
  for (const b of r.bars) { const o = { type: 'bar', ...b, x: ((b.x0 + b.x1 + 1) * TILE) / 2, y: (b.y1 + 1) * TILE, t: 0 }; setBar(o, b.kind === 'portc' || b.kind === 'spirit' ? b.kind === 'portc' : flag(b.needs)); G.ents.push(o); }
  for (const g of r.rings) G.ents.push({ type: 'ring', x: g.x, y: g.y, t: 0 });
  if (r.bridge) { G.ents.push({ type: 'bridge', ...r.bridge, t: 0, on: 0, down: 0 }); for (let x = r.bridge.x0; x < r.bridge.x1; x += TILE) r.set(x / TILE, r.bridge.y / TILE, T.SOLID); }
  if (r.crack && G.save.broken[r.id]) { const c = r.crack; for (let y = c.y0; y <= c.y1; y++) for (let x = c.x0; x <= c.x1; x++) r.set(x, y, T.AIR); bareStair(r); }
  for (const e of G.ents) {
    if (e.type === 'vessel') e.taken = G.save.opened.includes(e.id);
    if (e.type === 'boss' && G.save.bosses[r.area]) restoreOrb(r.area, e.x, e.y);   // a lord's soul he has not yet taken (src/soulorb.js)
    if (e.type === 'boss' && G.save.bosses[r.area] && BOSSES[r.area] && BOSSES[r.area].remains) { spawnBoss(r.area, e.x, e.y, roomLv(r)); continue; }   // a beaten boss that leaves something behind (its body, its arena's fittings): asleep for good, never G.boss
    if (e.type === 'boss' && !G.save.bosses[r.area]) {
      const mb = spawnBoss(r.area, e.x, e.y, roomLv(r)); if (mb) { G.boss = mb; continue; }   // its own boss, once it is built
      const z = { kind: 'guard', boss: true, name: e.name, lv: roomLv(r), atlas: tintedZombies('boss'), x: e.x + 90, y: e.y, vx: 0, face: -1, state: 'idle', at: 0, flash: 0, cd: 60, block: 0, asleep: true };
      z.hp = z.hpMax = zst(z).hp; z.zone = { x0: 40, x1: G.rw - 40, y: e.y, alive: 1, max: 0 }; G.enemies.push(z); G.boss = z;
      G.bossZone = { x0: 48, x1: G.rw - 48, y: e.y, max: 2, every: 420, kinds: ['walker', 'mourner'], from: 'edge', lv: z.lv, alive: 0, timer: 300, off: true };
    }
  }
}
function updateBar(e, p) {
  const k = e.kind, x0 = e.x0 * TILE, x1 = (e.x1 + 1) * TILE, y0 = e.y0 * TILE, y1 = (e.y1 + 1) * TILE; e.t++;
  if (k === 'spirit') { const through = flag('shade') && p.state === 'dash'; if (through !== e.open) { const inside = p.x + 6 > x0 && p.x - 6 < x1 && p.y > y0; if (through || !inside) setBar(e, through); else p.x += p.x < (x0 + x1) / 2 ? -1 : 1; } }
  if (k === 'portc') {
    const B = G.boss, fight = B && !B.dead && B.state !== 'death' && B.state !== 'remains', inside = p.x > 3 * TILE && p.x < G.rw - 3 * TILE;
    if (fight && inside && e.open && !B.held) { setBar(e, false); if (B.asleep) { B.asleep = false; G.banner = { text: B.name.toUpperCase(), t: 0 }; sfx('door'); G.shake = 4; if (G.bossZone) G.bossZone.off = false; } }
    if (!fight && !e.open && !orbHolds()) setBar(e, true);   // the lord's soul keeps it down till he takes it
    if (!fight && !e.open && Math.abs(p.x - e.x) < 40 && Math.abs(p.y - e.y) < 60 && G.orb && G.orb.st === 'hover') { const B = AREA[G.room.area], t = 'THE PORTCULLIS HOLDS. TAKE UP THE SOUL OF ' + ((B && B.boss) || 'THE FALLEN').toUpperCase() + '.'; if (!G.msg || G.msg.text !== t) G.msg = { text: t, t: 0 }; else G.msg.t = Math.min(G.msg.t, 40); }
    return;
  }
  if (!e.open && !e.hold && e.needs && flag(e.needs)) setBar(e, true);   // opened by what he has just found (hold: it will be, but there is something to see first: src/gatestones.js)
  if (e.open || e.hold || !e.text) return;
  const text = typeof e.text === 'function' ? e.text(G.save) : e.text;
  if (p.x + 20 > x0 && p.x - 20 < x1 && p.y > y0 - 10 && p.y < y1 + 40) { if (!G.msg || G.msg.text !== text) { G.msg = { text, t: 0 }; sfx('lockDenied'); } else G.msg.t = Math.min(G.msg.t, 40); }
}
// The rotten bridge holds for a while once he is on it, then all of it goes. A long way down, then it is back as it was.
function updateBridge(e, p) {
  const on = p.x > e.x0 && p.x < e.x1 && p.y <= e.y + 2;
  if (e.down) { if (++e.down > 260 && !(p.x > e.x0 - 8 && p.x < e.x1 + 8)) { e.down = 0; e.on = 0; for (let x = e.x0; x < e.x1; x += TILE) G.room.set(x / TILE, e.y / TILE, T.SOLID); } return; }
  if (on || e.on) e.on++;
  if (e.on > 200) { e.down = 1; for (let x = e.x0; x < e.x1; x += TILE) { G.room.set(x / TILE, e.y / TILE, T.AIR); if ((x / TILE) % 3 === 0) debris(x + 8, e.y + 4, 3, ['#45271a', '#653c22', '#8a5a30']); } sfx('thud'); G.shake = 5; }
  else if (e.on && e.on % 40 === 0) sfx('step');
  if (!on && e.on && (p.x < e.x0 - 20 || p.x > e.x1 + 20) && p.onGround) e.on = 0;
}
// under some of them the head of an old stair was paved over (c.stair: [column, row, 'DOWN' | 'UP'] each): it is walked again
function bareStair(r) { for (const [x, y, k] of r.crack.stair || []) r.set(x, y, T[k]); if (r.crack.stair) r.fl = null; }
// a plunge lands: a cracked floor under him gives way for good
export function plungeLand(p) {
  G.shake = Math.max(G.shake, 6); spawnFx('dust', p.x, p.y, { front: false }); sfx('thud');
  for (const z of foes()) if (Math.abs(z.x - p.x) < 40 && Math.abs(z.y - p.y) < 20) smite(z, Math.round(atkPower() * 1.5), p.x, p.y, { heavy: true });
  return crackUnder(p);
}
// Rooms live across deaths. Remember the actual tiles (including ledges and stair heads)
// so a floor broken after the last rest is solid again before the room is painted.
const brokenTiles = new Map();
export function restoreFloors(broken) {
  for (const [room, tiles] of brokenTiles) {
    if (!broken?.[room.id]) for (const [x, y, tile] of tiles) room.set(x, y, tile);
  }
  brokenTiles.clear();
}
// a cracked floor under his boots goes: to the Grave Dive, and to the Heel in the Breaker Irons
export function crackUnder(p) {
  const r = G.room, c = r.crack; if (!c || G.save.broken[r.id]) return false;
  if (p.x < c.x0 * TILE - 4 || p.x > (c.x1 + 1) * TILE + 4 || Math.abs(p.y - c.y0 * TILE) > 6) return false;
  const tiles = []; brokenTiles.set(r, tiles);
  for (let y = c.y0; y <= c.y1; y++) for (let x = c.x0; x <= c.x1; x++) tiles.push([x, y, r.at(x, y)]);
  G.save.broken[r.id] = 1; for (let y = c.y0; y <= c.y1; y++) for (let x = c.x0; x <= c.x1; x++) { r.set(x, y, T.AIR); debris(x * TILE + 8, y * TILE + 6, 4, ['#353558', '#4c4f76', '#6a7095']); }
  bareStair(r); eraseTiles(c.x0, c.y0, c.x1, c.y1); storeSave(); sfx('gore'); p.x = Math.max(c.x0 * TILE + 9, Math.min((c.x1 + 1) * TILE - 9, p.x)); return true;
}
// The heel (src/player.js): what his boot strikes, and whether it gave him something to spring off. Half a blow of his arm; a foe he has just come off is struck
// again only after a third of a second, and each spring off the same one without touching the ground strikes it more lightly, so nobody is trodden to death.
export function heelHit(p) {
  const x0 = p.x + (p.face > 0 ? -6 : -20), x1 = x0 + 26, y0 = p.y - 20, y1 = p.y + 5; let hit = null;
  for (const z of foes()) {
    if (z.dead || z.dying || z.untargetable || z.asleep || z.state === 'death' || (z.heelT || 0) > G.tick) continue;
    const b = z.fam ? fbox(z) : [z.x - (z.hw || 8), z.y - (z.h || 40), (z.hw || 8) * 2, z.h || 40]; if (x1 < b[0] || x0 > b[0] + b[2] || y1 < b[1] || y0 > b[1] + b[3]) continue;
    if (!hit || Math.abs(z.x - p.x) < Math.abs(hit.x - p.x)) hit = z;
  }
  // a thing stretched between two of them (src/foes/redo/_links.js): it goes down under his heel, and throws him all the same
  for (const z of foes()) { const fam = z.fam && !z.dead && !z.dying && famOf(z); if (fam && fam.heelBox && fam.heelBox(z, F, x0, x1, y0, y1)) { fam.heeled(z, F); spawnFx('spark', p.x + p.face * 8, p.y); sfx('clang'); return true; } }
  if (!hit) return false;
  if (p.heelOn !== hit || p.heelAir !== p.airT0) { p.heelOn = hit; p.heelN = 0; p.heelAir = p.airT0; } const n = p.heelN++;
  hit.heelT = G.tick + 20; if (!hit.boss) hit.touchT = Math.max(hit.touchT || 0, G.tick + 24); spawnFx('dust', p.x + p.face * 10, p.y, { front: true }); sfx('thud');
  G.byHeel = true; try { smite(hit, Math.max(1, Math.round(atkPower() * 0.5 / (1 + n * 0.5))), p.x, p.y - 8, { cls: 'crush', light: true }); } finally { G.byHeel = false; } return true;
}
const drop = (type, x, y, o = {}) => G.drops.push({ type, x, y, vx: rnd(-1.2, 1.2), vy: rnd(-3.6, -2), t: 0, rest: false, ...o });
dropWith(drop, smite);

function chestDrop(e) {
  const lv = roomLv(G.room);
  let item = e.item;
  if (item === 'arms' || (item !== 'gold' && owns(item))) { const t = tierAt(lv); item = pickTiered(t - 1, t + 2) || 'gold'; }   // arms and harness of about this depth (src/magic.js tierAt)
  if (item === 'gold') { for (let i = 0; i < 6 + Math.min(14, lv); i++) drop('coin', e.x, e.y - 16, { v: irnd(3, 8) + lv * 2 }); return; }
  drop('weapon', e.x, e.y - 16, { item, vx: 0, vy: -3.4 });
}
// ---- the machines of the City State of Phobos (src/relics.js MECH): the Barbican's winch and the Drowned Wharf's sluice
// headstock. He walks up and presses up; he steps to its side and takes it in both hands at the gather of his heavy swing
// (heavy_stand frame 2: hands 14 px ahead of him and 48 up, on the lever's grip or the wheel's rim) and hauls it down to
// the lunge (frame 3: 25 ahead, 28 up). The winch takes three pumps of its lever, the last trips its catch and the chain
// runs; the wheel takes three pulls of a sixth of a turn, the stem climbing out of the gearbox. Then the game says what it
// did, and its flag is set as the relic's was.
let mechHeld = false;
const placeName = () => { const r = G.room; return (r.area && AREA[r.area] && AREA[r.area].name) || r.name || ''; };
const poseT = (anim, k) => { const d = ART.atlases.hero.anims[anim].dur; let t = 0; for (let i = 0; i < k; i++) t += Array.isArray(d) ? d[i] : d; return t; };
export const hold = (p, k) => { p.pose = { anim: 'heavy_stand', t: poseT('heavy_stand', k) }; };
export const MECH_TOP = { winch: 76, sluice: 83 };   // how high the winch's pawl post and the sluice's gearbox stand
function mechDone(e, p) {
  e.work = null; e.done = true; mechHeld = false; force(null); p.pose = null;
  G.save.abil[e.abil] = true; codexAdd('letters', e.abil); (G.save.mflip = G.save.mflip || {})[e.abil] = e.flip; (G.save.where = G.save.where || {})[e.abil] = placeName(); storeSave();
  sfx('relic'); openGot(e.abil, 'deed');
}
const dust = (x, y, n) => { for (let i = 0; i < n; i++) spawnFx('spark', x + rnd(-14, 14), y - rnd(0, 4)); debris(x, y - 2, n, ['#6b5a48', '#3d3226', '#8a7a66']); };
function updateMech(e, p) {
  const M = MECH[e.abil], near = Math.abs(p.y - e.y) < 10 && p.onGround && !p.dead, by = Math.abs(p.x - e.x) < M.off + 22;
  if (e.done) {   // what it did is said once he asks (up), not on every pass
    if (near && by && !p.atk && !G.rite) { G.prompt = { x: e.x, y: e.y - MECH_TOP[M.look] - 6, text: '↑ LOOK' }; if (pressed.up) G.msg = { text: M.still, t: 0 }; }
    return;
  }
  const w = e.work;
  if (!w) {
    if (near && by && !p.atk && !G.rite) {
      G.prompt = { x: e.x, y: e.y - MECH_TOP[M.look] - 6, text: '↑ ' + M.verb };
      if (pressed.up) { e.work = { t: 0, side: p.x < e.x ? -1 : 1, set: false, walk: 0 }; e.flip = e.work.side > 0; mechHeld = true; }
    }
    return;
  }
  if (p.dead || p.state === 'hurt') { e.work = null; mechHeld = false; force(null); p.pose = null; e.f = M.look === 'winch' ? 0 : e.f - (e.f % 4); e.pawl = 0; e.trip = false; return; }   // knocked off it: he can try again
  // first he steps to its side and faces it
  if (!w.set) { const gap = e.x + w.side * M.off - p.x; if (Math.abs(gap) > 3 && w.walk++ < 120) { force({ [gap > 0 ? 'right' : 'left']: true }); return; } w.set = true; p.x = e.x + w.side * M.off; }
  force({}); p.vx = 0; p.face = -w.side; const t = ++w.t;
  if (M.look === 'winch') {
    // three pumps: his hands close on the grip, he hauls it down and the ratchet wheel turns with it (rot, degrees), the
    // pawl rides up a tooth and drops behind it, and the lever rises again while the pawl holds the wheel; the third trips
    // the catch: a slam, dust, the pawl is thrown off, and the wheel spins back as the chain runs out
    const P = 26, n = Math.floor(t / P), c = t % P;
    if (n < 3) {
      const last = n === 2;
      if (c < 10) { hold(p, 2); e.f = 0; }
      else if (c < 18 || last) { hold(p, 3); e.f = c === 10 ? 2 : 3; }
      else if (c < 22) { hold(p, 5); e.f = 2; }
      else { hold(p, 2); e.f = c < 24 ? 1 : 0; }
      e.rot = n * 28 + (c < 10 ? 0 : c === 10 ? 18 : 28); e.pawl = c === 10 || e.trip ? 1 : 0;
      if (c === 4) sfx('clank');
      if (c === 10) { sfx('lever'); G.shake = Math.max(G.shake, 1.5); }
      if (last && c === 12) { e.trip = true; sfx('leverHome'); G.shake = Math.max(G.shake, 5); dust(e.x, e.y, 8); for (let i = 0; i < 6; i++) spawnFx('spark', e.x + rnd(-8, 8), e.y - rnd(54, 66)); }
      return;
    }
    const u = t - 3 * P; e.f = 3; e.pawl = 1;
    if (u > 6) p.pose = null;
    if (u === 0) sfx('chainrun');
    if (u < 60) { e.rot -= u < 14 ? 4 + u * 2.1 : Math.max(2, 33 - (u - 14) * 0.7); G.shake = Math.max(G.shake, 1.2); }
    if (u >= 56) mechDone(e, p);
    return;
  }
  // the wheel: three pulls of a sixth of a turn; between them his hands slide back up the rim
  const C = 30, n = Math.floor(t / C), c = t % C;
  if (n < 3) {
    if (c < 8) hold(p, 2);
    else if (c < 16) { hold(p, 3); e.f = n * 4 + Math.min(4, c - 7); }
    else if (c < 22) hold(p, 5);
    else hold(p, 2);
    if (c === 8) { sfx('wheel'); G.shake = Math.max(G.shake, 1); }
    return;
  }
  const u = t - 3 * C; e.f = 12; if (u > 4) p.pose = null;
  if (u === 2) { sfx('drain'); G.shake = Math.max(G.shake, 3); }
  if (u < 70) G.shake = Math.max(G.shake, 1);
  if (u >= 60) mechDone(e, p);
}
// the chain from the winch's drum, and the sluice's threaded stem, run up into the ceiling
function mechCeil(e, top) { if (e.ceil == null) { let y = e.y - top; while (y > 0 && !solid(e.x, y - 1)) y -= 4; e.ceil = Math.max(0, y); } return e.ceil; }
// the winch in layers (tools/art/packs/relics.mjs): its chain comes off the drum behind the wheel, on the side the lever is,
// and moves with the wheel (the drum is 7.5 px round); then the trestle, the wheel turned to the nearest of its steps, the
// lever, the pawl. The sluice's stem climbs out of its gearbox as the wheel turns, its red collar with it.
const W_STEP = 9, W_N = 10, DRUM = 7.5, AXLE = 60;
function drawMech(ctx, e, x, y, cy) {
  const M = MECH[e.abil], top = M.look === 'winch' ? AXLE : MECH_TOP.sluice, yc = mechCeil(e, top) - cy, yb = y - top, rot = e.rot || 0;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 14, yc, 28, yb - yc); ctx.clip();
  if (M.look === 'winch') { if (ART.atlases.gates) { const cx = x - DRUM * (e.flip ? -1 : 1), o = ((Math.floor((rot * Math.PI * DRUM) / 180) % 16) + 16) % 16; for (let yy = yb - 16 + o; yy > yc - 16; yy -= 16) draw(ctx, 'gates', 'chain', Math.round(cx) - 2, yy); } }
  else { const rise = (e.f || 0) * 2; for (let yy = yb + 8 - (rise % 8); yy > yc; yy -= 8) draw(ctx, 'relics', 'mech_stem', x, yy); }
  ctx.restore();
  if (M.look === 'winch') {
    const k = ((Math.round(rot / W_STEP) % W_N) + W_N) % W_N;
    for (const f of ['frame', 'wheel_' + k, String(e.f), 'pawl_' + (e.done ? 1 : e.pawl || 0)]) draw(ctx, 'relics', 'mech_winch_' + f, x, y, e.flip);
    return;
  }
  draw(ctx, 'relics', 'mech_sluice_' + e.f, x, y, e.flip);
  draw(ctx, 'relics', 'mech_collar', x, yb - 2 - (e.f || 0) * 2);   // its stop collar climbs with the stem
}
export function breakCandle(e) { e.broken = true; sfx('candle'); spawnFx('spark', e.x, e.y - 22); debris(e.x, e.y - 20, 9, ['#5d6c88', '#232a40', '#f2e6c8', '#ffc23c']); }
function updateProps() {
  const p = G.player, ab = attackBox(p), pb = hbox(p); G.prompt = null;
  for (const e of G.ents) {
    e.t++;
    if (e.type === 'candle' && !e.broken && ab && overlap(ab, [e.x - 6, e.y - (e.fy ?? 29) - 3, 12, (e.fy ?? 29) + 3])) {
      breakCandle(e);
      const r = Math.random(); if (r < 0.14) drop('vial', e.x, e.y - 20); else { const n = r < 0.5 ? 1 : r < 0.85 ? 2 : 4; for (let i = 0; i < n; i++) drop('coin', e.x, e.y - 20, { v: irnd(1, 5) }); }
    }
    if (e.type === 'chest' && !e.open && Math.abs(p.x - e.x) < 18 && Math.abs(p.y - e.y) < 8 && p.onGround) {
      G.prompt = { x: e.x, y: e.y - 30, text: 'UP' };
      if (pressed.up) { e.open = true; e.openT = e.t; G.save.opened.push(e.id); storeSave(); sfx('chest'); spawnFx('spark', e.x, e.y - 14); chestDrop(e); }
    }
    if (e.type === 'chest' && e.glint && !e.open && e.t % 40 === 0) spawnFx('spark', e.x + irnd(-8, 8), e.y - 8 - irnd(0, 12));   // a chest the room means him to see from afar (glint) catches the light
    if (e.type === 'relic' && !e.taken) {
      if (e.t % 34 === 0) spawnFx('spark', e.x + irnd(-7, 7), e.y - 22 - irnd(0, 16));
      if (overlap(pb, [e.x - 8, e.y - 40, 16, 40])) { e.taken = true; G.save.abil[e.abil] = true; codexAdd('letters', e.abil); (G.save.where = G.save.where || {})[e.abil] = placeName(); sfx('relic'); for (let i = 0; i < 8; i++) spawnFx('spark', e.x + rnd(-14, 14), e.y - rnd(12, 48)); spawnFx('plumes', e.x, e.y - 34); storeSave(); openGot(e.abil); }   // the notice says what it is and where the book keeps it (ui.js)
    }
    if (e.type === 'mech') { updateMech(e, p); continue; }
    if (e.type === 'folk') { updateFolk(e); continue; }   // the folk of Bellmourn (src/folk.js)
    if (e.type === 'npc') updatePell(e);   // Master Aldric Pell talks while he stands by (src/folk.js)
    if (e.type === 'npc' && Math.abs(p.x - e.x) < 30 && Math.abs(p.y - e.y) < 8 && p.onGround && !p.dead && !p.atk) {   // the librarian: walk up to his desk and press up
      G.prompt = { x: e.x, y: e.y - 30, text: 'TRADE' }; if (pressed.up) G.wantShop = e.who;
    }
    if (e.type === 'chart') {   // the surveyor's stand: UP takes the sheet (or, where he has bought it already, what a second one is worth) and shows what is written on it; UP again reads it once more
      need('charts'); const c = ITEM(e.id), by = Math.abs(p.x - e.x) < 24 && Math.abs(p.y - e.y) < 8 && p.onGround && !p.dead, open = G.msg && G.msg.plaque === e.id;
      if (by && !p.atk) { if (!open) G.prompt = { x: e.x, y: e.y - 64, text: e.taken ? 'READ' : 'TAKE THE CHART' };
        if (pressed.up) { if (open) { G.msg = null; sfx('tick'); } else { G.msg = { text: c.note, t: 0, x: e.x, y: e.y - 26, sign: true, near: G.tick, plaque: e.id }; sfx('tick');
          if (!e.taken) { e.taken = true; G.save.opened.push('stand:' + e.id); for (let i = 0; i < 9; i++) spawnFx('spark', e.x + irnd(-14, 14), e.y - 24 - irnd(0, 24)); if (!grant(e.id)) { const v = Math.round(chartWorth(e.id) * 0.5); G.save.gold += v; number(e.x, e.y - 60, '+' + v + ' GOLD', '#f7d868'); sfx('coin'); } storeSave(); } } } }
      if (by && G.msg && G.msg.plaque === e.id) G.msg.near = G.tick;
      if (!e.taken && e.t % 40 === 0) spawnFx('spark', e.x + irnd(-12, 12), e.y - 24 - irnd(0, 20));
    }
    if (e.type === 'plaque') {   // a stone of the tale: UP by it reads it (a slip hung over it, as a sign's), UP again puts it away; once read it is in the book
      const by = Math.abs(p.x - e.x) < 20 && Math.abs(p.y - e.y) < 8 && p.onGround && !p.dead, open = G.msg && G.msg.plaque === e.id;
      if (by && !p.atk) { if (!open) G.prompt = { x: e.x, y: e.y - 30, text: 'READ' }; if (pressed.up) { if (open) { G.msg = null; sfx('tick'); } else { G.msg = { text: e.text, t: 0, x: e.x, y: e.y, sign: true, near: G.tick, plaque: e.id }; sfx('tick'); if (codexAdd('plaques', e.id)) storeSave(); } } }
      if (by && G.msg && G.msg.plaque === e.id) G.msg.near = G.tick;
      if (e.t % 52 === 0 && !(G.save.codex && G.save.codex.plaques.includes(e.id))) spawnFx('spark', e.x + irnd(-6, 6), e.y - 10 - irnd(0, 4));   // unread, it catches the light
    }
    if (e.type === 'sign' && e.lesson) {
      if (p.onGround && !p.atk && Math.abs(p.x - e.x) < 30 && Math.abs(p.y - e.y) < 12 && !G.msg?.lord) {
        const open = G.msg?.board === e;
        if (open) { G.msg.near = G.tick; G.msg.t = Math.min(40, G.msg.t); }
        else G.prompt = { x: e.x, y: e.y, text: '↑ READ   ' + e.lesson.toUpperCase() };
        if (pressed.up) {
          G.prompt = null;
          G.msg = open ? null : { board: e, sign: true, t: 0, near: G.tick,
            text: e.text.replace(/\{(\w+)\}/g, (_, action) => label(action)) };
          sfx('tick');
        }
      }
      continue;
    }
    if (e.type === 'sign' && Math.abs(p.x - e.x) < 20 && Math.abs(p.y - e.y) < 8 && p.onGround && !(G.msg && G.msg.lord)) { if (!G.msg || G.msg.text !== e.text) G.msg = { text: e.text, t: 0, x: e.x, y: e.y, sign: true }; else G.msg.t = Math.min(G.msg.t, 40); G.msg.near = G.tick; }
    if (e.type === 'seal' && e.needs && flag(e.needs)) continue;
    if (e.type === 'bar') { updateBar(e, p); continue; }
    if (e.type === 'vessel' && !e.taken) { if (e.t % 30 === 0) spawnFx('spark', e.x + irnd(-6, 6), e.y - 10 - irnd(0, 10)); if (overlap(pb, [e.x - 8, e.y - 20, 16, 20])) { e.taken = true; G.save.opened.push(e.id); const s = G.save, life = e.what === 'life'; if (life) { s.hpMax += VESSEL.life; s.hp = s.hpMax; } else { s.mpMax += VESSEL.mana; s.mp = s.mpMax; } const r = RELICS[e.what]; G.banner = { text: r.name.toUpperCase(), sub: r.text, t: 0, gold: true }; sfx('level'); storeSave(); } continue; }
    if (e.type === 'save' || e.type === 'warp') { updateShrine(e, p); continue; }   // the Heartfont and the Wayring (src/shrines.js)
    if (e.type === 'bridge') { updateBridge(e, p); continue; }
    if (e.type === 'seal' && Math.abs(p.x - e.x) < 26 && p.y > e.y - 96 && p.y < e.y + 30) { const side = p.x < e.x ? -1 : 1; if (Math.abs(p.x - e.x) < 16) { p.x = e.x + side * 16; p.vx = 0; } if (!G.msg || G.msg.text !== e.text) { G.msg = { text: e.text, t: 0, x: e.x, y: p.y }; sfx('deny'); } else G.msg.t = Math.min(G.msg.t, 40); }
  }
  for (const d of G.drops) {
    d.t++;
    if (!d.rest) { d.vy += 0.2; d.x += d.vx; d.y += d.vy; const f = d.vy > 0 ? floorAt(d.x, d.y - 6, d.y + 3) : null; if (f !== null) { d.y = f; if (d.vy > 1.6) { d.vy *= -0.4; d.vx *= 0.5; } else { d.rest = true; d.vx = d.vy = 0; } } if (solid(d.x + Math.sign(d.vx) * 4, d.y - 4)) d.vx *= -0.5; }
    if (d.t > 14 && overlap(pb, [d.x - 7, d.y - 14, 14, 14])) {
      d.dead = true; const s = G.save;
      if (d.type === 'coin') { s.gold += d.v; sfx('coin'); number(d.x, d.y - 12, '+' + d.v, '#f7d564'); }
      else if (d.type === 'vial') draughtFound(d.x, d.y);
      else if (d.type === 'weapon') grant(d.item);                                  // any thing that can be owned: a weapon, a ring, a spell, a familiar
    }
    if (d.type !== 'weapon' && d.t > 600) d.dead = true;
  }
  G.drops = G.drops.filter((d) => !d.dead);
}

// ---- zombies
// Each kind plays its own baked animations. Walk cycles carry their own root motion (`adv`, px per frame), applied
// as each pose gives way to the next, so a planted foot stays exactly where it was put and nobody skates.
const zbox = (z, st) => [z.x - st.hw, z.y - st.h, st.hw * 2, st.h];
const setState = (z, s) => { z.state = s; z.at = z.kind === 'guard' ? 0 : s === 'idle' ? own(z).clk : s === 'walk' ? keyAt(ART.atlases.zombie.kinds[z.kind].walk, FEET[z.kind][own(z).own]) : 0; };
// no two of a flock alike: the idle is five stances long, each Gravewalker and Mourner begins it in one of its own, and its
// clock (`clk`) goes on from stop to stop; a walk begins only on a key with the feet together
let flock = 0;
const FEET = { walker: [0, 12, 13, 14, 0], mourner: [10, 3, 9, 10, 3] }, keyAt = (an, n) => { let t = 0; for (let i = 0; i < n; i++) t += an.dur[i]; return t; };
const own = (z) => { if (z.own === undefined) { const an = ART.atlases.zombie.kinds[z.kind].idle; z.own = flock = (flock + 1) % 5; z.techIndex ??= z.own; z.clk = keyAt(an, Math.floor((z.own * an.dur.length) / 5)); } return z; };
// near enough to him to stop; and, on its way again, whether there is any way to go: a body that would stop on its next tick does not start
const tooClose = (z, st, dx) => Math.abs(G.player.y - z.y) < 34 && Math.abs(dx) < (z.cd > 0 ? st.reach * 0.6 : st.hw + 12);
const goOn = (z, st) => { if (z.kind !== 'guard') { if (tooClose(z, st, G.player.x - z.x)) return setState(z, 'idle'); if (F.queued(z)) { setState(z, 'idle'); z.block = irnd(14, 30) + 1; return; } } setState(z, 'walk'); };
// the Mourner drawing her veil gives ground: how much of n px there is behind her
const behind = (z, st, n) => { let k = 0; while (k < n) { const x = z.x - z.face * (k + 4); if (wallAt(x, z.y, Math.min(8, st.hw), Math.min(40, st.h), 20) || floorAt(x - z.face * 8, z.y - 20, z.y + 20, false) === null || x < z.zone.x0 - 40 || x > z.zone.x1 + 40) break; k += 4; } return Math.min(k, n); };
// the Mourner's veil is shut (the baked keys say when) and he is in front of her
const shrouded = (z, dir) => { if (z.state !== 'shroud' || dir !== -z.face) return false; const an = ART.atlases.zombie.kinds[z.kind].shroud, [i] = animAt(an, z.at); return i >= an.shut[0] && i <= an.shut[1]; };
function canStep(z, st, dx) {
  const nx = z.x + z.face * dx; if (wallAt(nx, z.y, Math.min(8, st.hw), Math.min(40, st.h), 20)) return false;   // a kerb or one step is walked up
  if (floorAt(nx + z.face * 8, z.y - 20, z.y + 36, false) === null) return false;
  return nx > z.zone.x0 - 40 && nx < z.zone.x1 + 40;
}
const moveZ = (z, dx) => { z.x += z.face * dx; const f = floorAt(z.x, z.y - 20, z.y + 40, false); if (f !== null) z.y = f; };
// The dead clamber up what a man would step or scramble up (up to two and a half tiles: hands on the lip, a knee over,
// up) and let themselves fall from an edge when he is below. They do not leap: a gap or a high ledge stops them.
const ZCLIMB = 40;
function ledgeZ(z, st) {   // the height of a ledge just ahead (0: none, or too tall, or no room above it)
  const hw = Math.min(8, st.hw), x = z.x + z.face * (hw + 3); if (!solid(x, z.y - 3)) return 0;
  for (let k = 4; k <= ZCLIMB + 2; k += 2) if (!solid(x, z.y - k)) return solid(x, z.y - k - Math.min(36, st.h * 0.7)) || solid(z.x, z.y - st.h - 10) ? 0 : k;
  return 0;
}
function zNav(z, st) {   // blocked while walking at him: a clamber, a fall, or nothing (0)
  const p = G.player, dy = p.y - z.y, hw = Math.min(8, st.hw); if (p.dead || Math.sign(p.x - z.x) !== z.face || Math.abs(p.x - z.x) > 300) return 0;
  if (dy < -6) { const h = ledgeZ(z, st); if (h > 0) { setState(z, 'climb'); z.cl = { t: 0, h, n: 22 + h, x0: z.x, y0: z.y, tx: z.x + z.face * (hw + 8) }; return 1; } }
  if (dy > 10 && !wallAt(z.x + z.face * (hw + 6), z.y, hw, 30, 2) && floorAt(z.x + z.face * (hw + 10), z.y + 2, z.y + 200, true) !== null) { setState(z, 'fall'); z.x += z.face * (hw + 4); z.vy = 0.4; z.vx = z.face * 0.8; return 1; }
  return 0;
}
const ZANIM = { brace: ['brace', 'attack'], climb: ['climb', 'attack'], fall: ['fall', 'hurt'] };
export const zAnim = (A, z) => { const c = ZANIM[z.state]; if (!c) return A[z.state === 'death' ? z.anim : z.state]; return A[c[0]] || A[c[1]]; };
// ---- who lives in a room. Every foe has its own place (a slot): it stands there when he comes in, held still until it is
// on screen. Killed, it comes back only when the room is entered again, or once its place has been out of the view for
// SPAWN_WAIT ticks on end (thirty seconds), and then it waits there, held, until he comes back to it. The dead that claw
// up out of earth lie under their place until he walks near. A room's zones (src/rooms.js, src/castle.js) say what lives
// where; a designed room names each foe's place itself (r.spawns: { kind, x, y, opt }).
export const SPAWN_WAIT = 1800;
function makeSlots() {
  const r = G.room, S = (G.slots = zoneSlots(r));
  for (const [i, s0] of (r.spawns || []).entries()) { const s = G.night ? G.night.at(r, i, s0) : s0; if (s.after && !G.save.bosses[s.after]) continue; if (s.again && !(G.save.been || {})[r.id]) continue; const K = KINDS[s.kind]; S.push({ kind: s.kind, x: s.x, y: s.y + (K && K.spawn === 'ceiling' ? K.h : 0),   // a thing that hangs is placed by the soffit it hangs from
 sp: s.sp || (K ? (K.spawn === 'place' ? 'edge' : K.spawn || 'edge') : 'edge'), zone: { x0: s.x0 ?? 16, x1: s.x1 ?? G.rw - 16, y: s.y, alive: 0, max: 0 }, lv: s.lv ?? roomLv(r), opt: s.face ? { ...s.opt, face: s.face } : s.opt, near: s.near, e: null, wait: 0, armed: true }); }
  if ((r.spawns || []).some((s) => s.again)) (G.save.been = G.save.been || {})[r.id] = 1;   // what was not there last time (again: 1) is there the next
  for (const s of S) if (s.sp !== 'earth') fillSlot(s);
}
// The places the seed stands foes along a room's zones, the same every visit: G.room must be r (its floors are read).
// The room editor shows them, and turns them into fixed places (r.spawns) when one is moved.
export function zoneSlots(r) {
  const R = rng(hashStr(r.id + ':slots')), S = [], RW = r.w * TILE, RH = r.h * TILE;
  const doors = r.doors.map((d) => [d.x + d.w / 2, d.y + d.h]), hatches = (r.links || []).filter((l) => l.dir === 'N' || l.dir === 'S').map((l) => [(l.i * CW + l.hx + 3) * TILE, l.dir]);
  // the safe pocket of every way in: 190 px along the floor from a doorway, and the ground under a vault hatch or about a floor trap
  const reach = RW > 800 ? 190 : 124, nearDoor = (x, y) => doors.some(([dx, dy]) => Math.abs(dx - x) < reach && Math.abs(dy - y) < 90) || hatches.some(([hx, dir]) => Math.abs(hx - x) < (RW > 800 ? 120 : 72) && (dir === 'N' ? y < 26 * TILE : y > RH - 9 * TILE));
  // A zone's foes stand in knots of two or three with open floor between the knots, never evenly down the room; and there
  // are more of them than the zone's own count (HARD.zones: the owner's, 19 December 2026).
  const more = /^woods_/.test(r.id) || r.theme === 'road' ? HARD.woods : HARD.zones;
  for (const z of r.zones) {
    const w = z.x1 - z.x0, n = Math.max(1, Math.round(Math.min(Math.max(z.max, Math.round(w / 280)), z.max * 3) * more));
    // the knots fall unevenly: each anywhere along the zone that is not on top of another, so one stretch of every floor is quiet
    const knots = Math.max(1, Math.round(n / 2.4)), at = []; for (let g = 0; g < knots; g++) { let v = R(); for (let t = 0; t < 12 && at.some((q) => Math.abs(q - v) < 0.55 / knots); t++) v = R(); at.push(0.04 + v * 0.92); }
    const tally = {}, most = Math.max(2, Math.ceil(n * 0.45)), byStair = (x, y) => { const tx = Math.floor(x / TILE), ty = Math.floor((y - 1) / TILE); for (let d = -2; d <= 2; d++) { const t = r.at(tx + d, ty); if (t === T.UP || t === T.DOWN) return true; } return false; };
    for (let i = 0; i < n; i++) {
      const can = (k) => !KINDS[k] || (KINDS[k].spawn !== 'place' && !(KINDS[k].spawn === 'earth' && z.from === 'edge'));   // a kind that can be stood in this zone at all
      let kind = z.kinds[Math.floor(R() * z.kinds.length)]; if (!can(kind) || (tally[kind] || 0) >= most) { const ok = z.kinds.filter(can), other = ok.filter((k) => (tally[k] || 0) < most); if (other.length) kind = other[Math.floor(R() * other.length)]; else if (ok.length && !can(kind)) kind = ok[Math.floor(R() * ok.length)]; }   // no kind is most of a zone, and a place is not lost to a kind that cannot stand there
      const K = KINDS[kind], sp = K ? K.spawn || 'edge' : z.from === 'edge' ? 'edge' : 'earth';
      if (sp === 'place' || (K && sp === 'earth' && z.from === 'edge')) continue;
      tally[kind] = (tally[kind] || 0) + 1;
      for (let t = 0; t < 8; t++) {
        const x = Math.round(clamp(z.x0 + 20 + (w - 40) * at[i % knots] + (Math.floor(i / knots) ? (R() < 0.5 ? -1 : 1) * (34 + R() * 44 + t * 12) : (R() - 0.5) * 20), z.x0 + 12, z.x1 - 12)); let y = floorAt(x, z.y - 20, z.y + 20, !!z.deck);   // a stair tower's decks are one-way floors
        if (y === null || nearDoor(x, y) || (sp !== 'air' && sp !== 'wave' && sp !== 'ceiling' && byStair(x, y))) continue;
        if (sp === 'air' || sp === 'wave') { y = Math.round(z.y - 56 - R() * 70); if (y < 40 || solid(x, y) || solid(x, y - 24)) continue; }
        else if (sp === 'ceiling') { let c = null; for (let yy = z.y - 40; yy > z.y - 360 && yy > 0; yy -= 4) if (solid(x, yy)) { c = yy + 4; break; } if (c === null) continue; y = c + K.h; }
        if (S.some((s) => Math.abs(s.x - x) < 40 && Math.abs(s.y - y) < 34) || ((sp === 'air' || sp === 'wave') && S.some((s) => (s.sp === 'air' || s.sp === 'wave') && Math.abs(s.x - x) < 56 && Math.abs(s.y - y) < 60))) continue;
        S.push({ kind, x, y, sp, zone: z, lv: z.lv || 0, e: null, wait: 0, armed: true }); break;
      }
    }
  }
  const landing = r.spawns?.find(o=>o.kind.startsWith('procession_'));
  if(landing)return S.filter(s=>Math.abs(s.x-landing.x)>128||Math.abs(s.y-landing.y)>96);
  return S;
}
// one foe, of the risen dead or of any family, standing at a point. o: what its family reads, and scen (a fight's own)
export function spawnAt(kind, x, y, lv, o = {}, zone = null, rise = false) {
  if (KINDS[kind]) return makeFoe(kind, x, y, lv, zone, o);
  if (!ZOMBIES[kind]) return null;
  prepareDeath(kind);
  const st = zst({ kind, lv }), z = { kind, zone: zone || { x0: 16, x1: G.rw - 16, y, alive: 0, max: 0 }, lv, x, y, vx: 0, face: x < G.player.x ? 1 : -1, hp: st.hp, state: rise ? 'rise' : 'idle', at: 0, flash: 0, cd: irnd(20, 60), block: 0, ...o };
  if (!rise && kind !== 'guard') setState(z, z.state);
  G.enemies.push(z); return z;
}
// one that is here only while the tide is in, or only while it is out (opt.tide, 'hi' or 'lo'): it waits for its water, and src/tide.js takes it off with it
export const atTide = (o) => { if (!o || !o.tide) return true; const u = G.tide ? G.tide.u : G.save.ebb ? 1 : 0; return o.tide === 'hi' ? u < 0.35 : u > 0.65; };
function fillSlot(s) {
  if (!atTide(s.opt)) return;
  const earth = s.sp === 'earth', e = spawnAt(s.kind, s.x, s.y, s.lv, { spawned: s.sp, ...(s.opt || {}) }, s.zone, earth); if (!e) { s.armed = false; s.wait = -1e9; return; }
  e.slot = s; e.awake = earth; s.e = e; if (earth) { spawnFx('mound', s.x, s.y + 1, { front: true }); sfx('rise'); if (!G.save.kills && !G.msg) teach('strike', label('attack') + ': STRIKE.   ' + label('dash') + ': STEP BACK.'); }
}
function updateSlots() {
  const p = G.player;
  for (const s of G.slots || []) {
    if (s.e) { if (s.e.dead) { s.e = null; s.wait = 0; s.armed = false; } continue; }
    if (!s.armed) { if (onScreen(s.x, s.y - 20, 48)) s.wait = 0; else if (++s.wait >= SPAWN_WAIT) s.armed = true; continue; }
    if (G.scen && G.scen.phase !== 'done') continue;
    if (s.sp !== 'earth') fillSlot(s);
    else if (onScreen(s.x, s.y - 20, -24) && Math.abs(p.x - s.x) < (s.near || 170) && Math.abs(p.x - s.x) > 40 && Math.abs(p.y - s.y) < 70 && !p.dead) fillSlot(s);
  }
}
function spawnZombie(zone) {
  const k0 = pickOf(zone.kinds); if (KINDS[k0]) return spawnFoe(zone, k0);   // one of the castle's other foes (src/foes.js)
  prepareDeath(k0);
  const p = G.player, side = Math.random() < 0.62 ? p.face : -p.face;
  // The dead only claw up out of EARTH. On flagstones, bridge decks and carpet they come shambling in from beyond the
  // edge of the light instead: from whichever end of their ground is off the screen.
  if (zone.from === 'edge') {
    for (const sd of [side, -side]) { let x = sd > 0 ? G.cam.x + G.ww + 22 : G.cam.x - 22; if (x <= zone.x0 + 8 || x >= zone.x1 - 8) { x = sd > 0 ? zone.x1 - 10 : zone.x0 + 10; if (Math.abs(x - p.x) < 170) continue; }   // short ground: from its far end
      const y = floorAt(x, zone.y - 20, zone.y + 20, false);
      if (y === null || G.enemies.some((e) => Math.abs(e.x - x) < 30)) continue;
      
      const kind = k0, st = zst({ kind, lv: zone.lv });
      G.enemies.push({ kind, zone, lv: zone.lv || 0, x, y, vx: 0, face: x < p.x ? 1 : -1, hp: st.hp, state: 'walk', at: 0, flash: 0, cd: irnd(20, 60), block: 0 }); if (Math.random() < 0.6) sfx('groan'); return true; }
    return false;
  }
  for (let tries = 0; tries < 6; tries++) {
    const x = clamp(p.x + side * rnd(46, 150) * (tries > 2 ? -1 : 1), zone.x0 + 12, zone.x1 - 12), y = floorAt(x, zone.y - 20, zone.y + 20, false);
    if (y === null || Math.abs(x - p.x) < 40 || x < G.cam.x - 20 || x > G.cam.x + G.ww + 20) continue;
    if (G.enemies.some((e) => Math.abs(e.x - x) < 22)) continue;
    const kind = k0, st = zst({ kind, lv: zone.lv });
    G.enemies.push({ kind, zone, lv: zone.lv || 0, x, y, vx: 0, face: x < p.x ? 1 : -1, hp: st.hp, state: 'rise', at: 0, flash: 0, cd: irnd(20, 60), block: 0 });
    spawnFx('mound', x, y + 1, { front: true }); sfx('rise'); return true;
  }
  return false;
}
// alive, risen dead and their boxes, for whatever else can hurt them (spells, familiars, things thrown)
export const foes = () => G.enemies.filter((z) => !z.dead && !z.dying && !z.asleep && !z.untargetable && z.state !== 'death' && !(z.state === 'rise' && z.at < 24));
export const foeBox = (z) => (z.fam ? fbox(z) : zbox(z, zst(z)));
afflictHooks(foeBox, (z, d, x, y, o) => smite(z, d, x, y, o));   // src/afflict.js reaches the foes through these
// a blow that is not the weapon in his hand. o: cls, hits, slow / stun (ticks), push, soft (no hit-stop), heavy, onKill
// o.aff: the affliction it leaves (src/afflict.js); o.quiet: a tick of an affliction (a number in o.col, no impact)
export function smite(z, dmg, fromX, y, o = {}) {
  if (z.dead || z.dying || z.untargetable || z.state === 'death') return false;
  const el = o.el, A = { el, hits: o.hits || new Set(), dmg, soft: o.soft, quiet: o.quiet, col: o.col, big: o.big, onHit: o.onHit, echo: o.echo, aff: o.aff, combo: o.combo, fam: o.fam, spell: o.spell };
  // a familiar's blow fills a gauge by its own weight (three fifths, a heavy move whole), never by his attack of the moment; it only LAYS an affliction
  const AO = { chained: o.chained, from: fromX, heavy: o.heavy, light: o.quiet || o.echo || o.lightAff, hand: o.hand, fam: o.fam, lay: o.fam || o.lay, share: o.fam ? (o.heavy ? 1 : 0.6) : dmg / Math.max(1, atkPower()) };
  if (z.fam) {
    hitFoe(z, { cls: o.heavy ? 'heavy' : o.cls || 'stab', ...A, projectile: o.kind === 'ball', thrown: !!o.hand }, { x: fromX, y: y + 30, face: Math.sign(z.x - fromX) || 1 }, bossDown);
    if (z.dead || z.dying) { if (o.onKill) o.onKill(z); return true; }
    if (o.slow) z.slow = Math.max(z.slow || 0, z.boss ? Math.min(24, o.slow) : o.slow); if (o.stun && !z.boss) z.stun = Math.max(z.stun || 0, o.stun); if (o.push && !z.boss) z.vx = Math.sign(z.x - fromX || 1) * o.push;
    if (o.aff) afflict(z, o.aff, dmg, AO);
    return true;
  }
  hitZombie(z, { cls: o.heavy ? 'heavy' : o.cls || 'stab', id: null, ...A }, { x: fromX, y: y + 30, face: Math.sign(z.x - fromX) || 1 });
  if (z.dead || z.state === 'death') { if (o.onKill) o.onKill(z); return true; }
  if (o.slow) z.slow = Math.max(z.slow || 0, o.slow); if (o.stun) z.stun = Math.max(z.stun || 0, o.stun); if (o.push) z.vx = Math.sign(z.x - fromX || 1) * o.push;
  if (o.aff) afflict(z, o.aff, dmg, AO);
  return true;
}
function hitZombie(z, a, p) {
  let dmg; const st = zst(z), heavy = a.cls === 'heavy', crit = sureBlow(a) || (!a.quiet && !a.echo && Math.random() * 100 < stat('lck') * 1.5 + gift('crit')); dmg =   // core: + gift('crit')
    a.echo ? Math.max(1, a.dmg) : Math.max(1, Math.round(((a.dmg ?? atkPower()) + (a.quiet ? 0 : irnd(0, 2))) * (crit ? 2 : 1) * afflictMult(z)));   // (an echo is a set number: its blow's crit, weakness and curse are in it already)
  if (!a.quiet) dmg += struck(z, dmg, a);   // a blow on one frozen solid shatters it
  const dir = Math.sign(z.x - p.x) || p.face, hy = clamp(p.y - 30, z.y - st.h + 6, z.y - 10), lost = !heavy && shrouded(z, dir);
  if (a.quiet) { z.hp -= dmg; a.hits.add(z); number(z.x + rnd(-6, 6), z.y - st.h - 4, dmg, a.col || '#ffffff', a.big); if (z.hp > 0) return; }
  else {
  if (z.state === 'brace' && dir === -z.face && !heavy) { dmg = Math.max(1, Math.round(dmg / 2)); sfx('shield'); spawnFx('spark', z.x + z.face * 10, hy); z.brace = 0; }   // the gate corpse's guard turns half a blow, and it answers
  if (lost) dmg = Math.max(1, Math.round(dmg / 2));   // half a blow is lost in the veil and she does not stir
  else if (heavy && shrouded(z, dir)) z.recover = 50;   // a heavy one tears it off her, and she has nothing to answer with
  z.hp -= dmg; a.hits.add(z); if (a.onHit) a.onHit(z, dmg, crit);   // core: the weapon's special (src/player.js)
  if (lost && z.hp > 0) {   // and it looks turned: the cloth goes in where it was struck and swings back; no flash, no blood, a dull thump
    z.driven = { clip: ART.atlases.zombie.kinds[z.kind].veiled, at: 0, high: hy < z.y - 40 ? 3 : 0 }; sfx('land'); number(z.x, z.y - st.h - 8, dmg, '#8f98b5'); if (!a.soft) G.freeze = Math.max(G.freeze, 2); return;
  }
  z.flash = 6;
  number(z.x, z.y - st.h - 8, dmg, crit ? '#ffd84a' : a.col || '#ffffff', crit); impact(z.x - dir * 2, hy, a.cls, dir, heavy || crit);
  blood(z.x, hy, heavy ? 16 : 9, dir, heavy ? 1.4 : 1); if (Math.random() < 0.5) stain(z.x + dir * rnd(6, 20), z.y);
  if (!a.soft) { G.freeze = Math.max(G.freeze, heavy ? 6 : a.thump ? 5 : 3); G.shake = Math.max(G.shake, heavy ? 5 : a.thump ? 3 : 2); }
  }
  if (z.hp <= 0) {
    deathSound(z);
    if (z.boss) bossDown(z); if (G.deeds) G.deeds(z, G.byHeel ? 4 : 0);
    z.zone.alive--; G.save.kills++; if (!z.noSpoils) gainXp(Math.round(st.xp * (1 + gift('xp') / 100)), z.lv || 0); onKill(); const g = st.gold, gm = 1 + gift('gold') / 100; if (!z.noSpoils && Math.random() < 0.7) for (let i = 0; i < irnd(1, 3); i++) drop('coin', z.x, z.y - 24, { v: Math.round(irnd(g[0], g[1]) * gm) }); if (!z.noSpoils && Math.random() < 0.06) drop('vial', z.x, z.y - 24);
    { const it = !z.noSpoils && loot(z); if (it) drop('weapon', z.x, z.y - 24, { item: it, vx: 0, vy: -3.2 }); }   // (a scenario's own leave nothing)
    // the weapon decides what is left: cleaved apart, or a body (less its head or an arm, or whole) that goes down
    const fall = gore(z, a.id && WEAPONS[a.id].kind === 'crush' ? 'heavy' : a.cls === 'whip' || a.cls === 'throw' ? 'slash' : a.cls === 'shoot' ? 'stab' : a.cls, dir, { crit, hy });   // a mace does not take heads off cleanly: it breaks the whole thing
    if (fall) { z.state = 'death'; z.anim = fall; z.at = 0; z.vx = dir * (a.cls === 'thrust' ? 1.9 : 1.3); } else z.dead = true;
  } else {
    hurtSound(z, heavy, z.kind === 'guard');
    if (!heavy && !a.soft && !a.echo && !a.combo) { z.hs = G.tick - (z.hsT ?? -999) < 45 ? (z.hs || 0) + 1 : 1; z.hsT = G.tick; }   // three quick blows and it will not be held under them
    const late = z.kind === 'guard' ? 0 : 5 * [...a.hits].filter((o) => o !== z && FEET[o.kind]).length;   // several of them under one swing come back five ticks apart
    if (z.hs >= 3 && !(z.esc > G.tick) && z.state !== 'rise') { z.hs = 0; z.esc = G.tick + 200; z.hyper = 50; F.releaseToken(z); strikeZ(z, z.kind === 'guard' ? 'slam' : 'lunge'); z.late = late; return; }
    if (z.state !== 'rise' && !(z.hyper > 0)) { setState(z, 'hurt'); z.vx = dir * (heavy ? 2.6 : 1.4); if (late) z.recover = Math.max(z.recover || 0, animLen(ART.atlases.zombie.kinds[z.kind].hurt) + late); }
  }
}
// ---- how the dead fight (the choreography layer of src/foes.js: tokens, tells, spacing, afterimages)
//   walker, mourner: a shamble that bursts into a telegraphed lunge-grab when he is 45-75 px off (each at its own moment);
//   mourner: between her blows she draws her veil over and stands behind it (`shroud`): go round her, tear it with a heavy
//   blow, or wait for it to slide off and strike her then;
//   guard: it braces on his approach (a blow from the front is half turned, and answered), then a cleave and an overhead
//   slam (the crimson tell), and a long recovery to punish. Under a string of blows any of them shrugs into hyper-armour.
const ZSPD = { walker: 1, mourner: 1.15, guard: 0.85 };
function strikeZ(z, kind) { setState(z, 'attack'); z.late = 0; z.lunge = kind === 'lunge'; z.combo = kind === 'combo' ? 2 : kind === 'slam' ? 1 : 0; z.told = false; z.rate = kind === 'combo' ? 1.25 : 1; z.lsp = 3.4 * (ZSPD[z.kind] || 1); sfx('groan'); }
// the zombie's own atlas meta for its attack: the frame before the blow is live, for the tell
const windOf = (an) => an.active[0] - 1;
export function clearFoe(e) {
  if (!e.dead && !e.dying && e.state !== 'death') F.scatter(e,foeBox(e));
  e.dead = true;
}
function bossDown(z) {
  const r = G.room, area = z.area || r.area, A = AREA[area]; G.save.bosses[area] = 1; codexAdd('bosses', area, true); if (A && A.gives === 'keepboss') G.save.abil.keepboss = true;
  G.banner = { text: z.name.toUpperCase() + ' FALLS', t: 0, gold: true }; G.shake = 10; G.freeze = 30; G.bossZone = null; G.won = true;   // the victory cue cuts in (src/main.js score)
  for (const e of G.enemies) if (e !== z && !e.dead) clearFoe(e);
  { const b = foeBox(z), side = G.player.x < z.x ? -1 : 1, clear = side < 0 ? b[0] - 34 : b[0] + b[2] + 34; spawnOrb(clamp(z.x, 40, G.rw - 40), b[1] + b[3] / 2, z.lv ?? roomLv(r), area, clamp(clear, 40, G.rw - 40)); }   // its soul leaves it and comes to rest in the open on his side (src/soulorb.js)
  storeSave();
}
function updateZombies() {
  const p = G.player, K = ART.atlases.zombie.kinds, ab = attackBox(p), pb = hbox(p);
  if (!G.boss?.reserve) updateSlots();
  for (const zone of G.bossZone && !G.bossZone.off ? [G.bossZone] : []) {   // only a boss calls the dead up without end
    const inside = p.x > zone.x0 - 30 && p.x < zone.x1 + 30 && Math.abs(p.y - zone.y) < 70;
    if (inside && zone.alive < zone.max && --zone.timer <= 0) { if (spawnZombie(zone)) { zone.alive++; zone.timer = zone.every * rnd(0.6, 1.2); } else zone.timer = 30; }
  }
  for (const z of G.enemies) {
    if (z.fam) continue;                                   // the other foes and the bosses: src/foes.js
    const st = zst(z), A = K[z.kind]; if (z.flash > 0) z.flash--;
    if (z.asleep) { z.at++; continue; }
    if (z.state !== 'death' && sleeping(z, 30)) continue;   // out of the view: held as it stands
    if (z.state === 'death') { // the body going down: knocked back, then it lies and bleeds and is gone
      const an = A[z.anim], [i] = animAt(an, ++z.at);
      if (i < 3 && Math.abs(z.vx) > 0.1) { if (!wallAt(z.x + z.vx, z.y, st.hw, 30) && floorAt(z.x + z.vx * 4, z.y - 8, z.y + 8) !== null) z.x += z.vx; z.vx *= 0.84; }
      spurt(z, an.spurt[i]);
      if (i === 5 && !z.down) { z.down = true; sfx('thud'); G.shake = Math.max(G.shake, 2); spawnFx('dust', z.x + z.face * 10, z.y, { front: false }); stain(z.x + z.face * 8, z.y, 3); stain(z.x + z.face * 20, z.y, 1); }
      if (z.at >= animLen(an)) z.dead = true; continue;
    }
    if (z.stun > 0) z.stun--; if (z.slow > 0) z.slow--;
    if (ab && p.atk && !p.atk.hits.has(z) && !(z.state === 'rise' && z.at < 24) && overlap(ab, zbox(z, st))) { hitZombie(z, p.atk, p); if (z.dead || z.state === 'death') continue; }
    if (afflictTick(z) || z.dead || z.state === 'death') continue;                 // burning, poisoned, frozen solid or stone (src/afflict.js)
    const dx = p.x - z.x, away = Math.sign(dx) !== z.face && Math.abs(dx) > 12, inReach = Math.abs(dx) < st.reach && Math.abs(p.y - z.y) < 34 && !p.dead;
    if (z.stun > 0 || (z.slow > 0 && (G.tick & 1))) continue;                       // held by a bell, or wading through frost
    if (z.cd > 0) z.cd--; if (z.hyper > 0) z.hyper--; if (z.recover > 0) z.recover--;
    if (z.trail > 0 && --z.trail % 3 === 0) F.afterimage(z, z.trailTint || 'ghost', 12);
    if (z.tg && ++z.tg.t >= z.tg.n) z.tg = null;
    if (z.tg && z.tg.hold) continue;                                                 // the windup held: its tell
    z.t = (z.t || 0) + 1;
    if ((z.tech || (!z.recover && !away && (z.state === 'idle' || z.state === 'walk'))) && technique(z, st, true)) { if (z.tech.name === 'quake' && z.tech.frame === 5 && !z.tech.down) { z.tech.down = true; sfx('thud'); G.shake = Math.max(G.shake, 3); for (const d of [35, 53]) spawnFx('dust', z.x + z.face * d, z.y, { front: d > 44 }); } continue; }   // the Gravewalker's flail comes down
    if (z.state === 'rise') { if (++z.at >= animLen(A.rise)) goOn(z, st); }
    else if (z.state === 'hurt') { z.at++; z.x += z.vx; z.vx *= 0.82; if (wallAt(z.x, z.y, st.hw, 30)) z.x -= z.vx; if (z.at >= animLen(A.hurt)) goOn(z, st); }
    else if (z.state === 'turn') { const half = animLen(A.turn) / 2; if (z.at < half && z.at + 1 >= half) z.face = -z.face; if (++z.at >= animLen(A.turn)) goOn(z, st); }
    else if (z.state === 'attack' && z.late > 0) z.late--;
    else if (z.state === 'attack') {
      // telegraph, then the lunge: the damage box is live on the lunge and the hold only
      const an = A.attack, [i] = animAt(an, z.at), step = (an.adv ? an.adv[i] : 0) / an.dur[i];
      if (i === windOf(an) && !z.told) {   // the tell: the windup held, a glint (the slam: the crimson tell, longer)
        z.told = true; const heavy = z.kind === 'guard' && z.combo === 1;
        F.telegraph(z, heavy ? 'heavy' : 'glint', heavy ? 20 : z.lunge ? 12 : 10, { tip: an.box });
      }
      if (step && Math.abs(dx) > st.hw + 10 && canStep(z, st, step)) moveZ(z, step);
      if (z.lunge && i >= an.active[0] && i <= an.active[1] && Math.abs(dx) > st.hw + 6) {   // the lunge: a burst along the floor, its afterimages behind it
        if (canStep(z, st, z.lsp)) moveZ(z, z.lsp); z.lsp *= 0.86; if (!z.trail) F.trail(z, 10);
      }
      if (i >= an.active[0] && i <= an.active[1] && !z.hd) { attackSound(z); const b = an.box; traceStrike(z,z.face > 0 ? z.x + b[0] : z.x - b[0] - b[2],z.y+b[1],b[2],b[3]); if (overlap(pb, [z.face > 0 ? z.x + b[0] : z.x - b[0] - b[2], z.y + b[1], b[2], b[3]])) { hurtPlayer(z.combo === 1 && z.kind === 'guard' ? Math.round(st.atk * 1.3) : st.atk, z.x); z.hd = true; } else if (slipped([z.face > 0 ? z.x + b[0] : z.x - b[0] - b[2], z.y + b[1], b[2], b[3]])) z.hd = true; }
      if (an.slam !== undefined && i === an.slam && animAt(an, z.at - 1)[0] !== i) { G.shake = Math.max(G.shake, 5); sfx('thud'); spawnFx('dust', z.x + z.face * 44, z.y, { front: false }); }
      z.at += z.rate || 1;
      if (z.combo === 2 && i > an.active[1]) { strikeZ(z, 'slam'); z.hd = false; continue; }   // the cleave turns straight into the overhead
      if (z.at >= animLen(an)) { setState(z, 'idle'); z.hd = false; F.releaseToken(z); z.cd = z.kind === 'guard' ? irnd(70, 100) : irnd(40, 90); z.recover = z.kind === 'guard' ? 40 : 18; z.lunge = false; z.combo = 0; z.lag = irnd(0, 26); }
    }
    else if (z.state === 'climb') {   // hands on the lip and up: up first, then over
      const c = z.cl, k = ++c.t / c.n, own = !!A.climb;
      if (own) z.at = k * animLen(A.climb) * 0.999; else z.at = 10;
      const up = Math.min(1, k / 0.7), over = Math.max(0, (k - 0.55) / 0.45); z.y = c.y0 - c.h * (1 - (1 - up) * (1 - up)); z.x = c.x0 + (c.tx - c.x0) * Math.min(1, over);
      if (k >= 1) { const f = floorAt(z.x, z.y - 6, z.y + 20, false); if (f !== null) z.y = f; z.block = 0; goOn(z, st); z.cl = null; }
    }
    else if (z.state === 'fall') {   // over the edge, down to him: it lands in a crouch and comes on
      z.vy = Math.min(7, z.vy + 0.35); if (!wallAt(z.x + z.vx, z.y, Math.min(8, st.hw), 30, 4)) z.x += z.vx; z.at += 1; if (!A.fall) z.at = 6;
      const f = floorAt(z.x, z.y - 2, z.y + z.vy + 1, true); if (f !== null && z.vy > 0) { z.y = f; setState(z, 'idle'); z.block = 12; z.recover = Math.max(z.recover || 0, 12); sfx('thud'); spawnFx('dust', z.x, z.y, { front: false }); }
      else z.y += z.vy;
      if (z.y > G.rh + 40) { z.dead = true; continue; }
    }
    else if (z.state === 'brace') {   // the guard's raised guard: held on the windup pose until he comes in or it tires of it
      if (A.brace) z.at++; else z.at = 12; if (--z.brace <= 0 || (inReach && z.cd <= 0)) { if (inReach && F.claimToken(z, 1, 160)) strikeZ(z, 'combo'); else { setState(z, 'idle'); z.cd = Math.max(z.cd, 20); } }
      if (away) { setState(z, 'turn'); z.brace = 0; }
    }
    else if (z.state === 'shroud') {   // drawn, shut, and slid off again: she neither turns nor strikes till it is over
      const an = A.shroud, gap = 44 - Math.abs(dx), v = z.driven; if (z.at < an.dur[0] + an.dur[1] && gap > 0 && Math.sign(dx) === z.face) { const n = behind(z, st, Math.min(3.4, 0.5 + gap * 0.22)); if (n) moveZ(z, -n); }   // she gives ground as she draws it, so that it is seen
      if (v) { v.frame = v.high + animAt(v.clip, v.at)[0] % 3; if (++v.at >= v.clip.dur[0] + v.clip.dur[1] + v.clip.dur[2]) z.driven = null; }
      if (++z.at >= animLen(an)) { setState(z, 'idle'); z.driven = null; z.cd = Math.max(z.cd, 24); }
    }
    else if (away) setState(z, 'turn');
    else if (z.kind === 'mourner' && z.cd > 12 && Math.abs(dx) < 64 && Math.abs(p.y - z.y) < 34 && !p.dead && !(z.veilT > G.tick) && Math.abs(dx) + behind(z, st, 30) >= 30) { setState(z, 'shroud'); z.driven = null; z.veilT = G.tick + irnd(300, 460); }   // between her blows, with him close
    else if (inReach && z.cd <= 0 && !(z.recover > 0)) { if (F.claimToken(z, 1, 160)) strikeZ(z, z.kind === 'guard' ? 'combo' : 'attack'); else z.cd = irnd(16, 30); }
    else if (z.kind !== 'guard' && z.cd <= 0 && !(z.recover > 0) && Math.abs(dx) > 45 && Math.abs(dx) < 75 && Math.abs(p.y - z.y) < 34 && !p.dead && (z.lag = (z.lag ?? irnd(0, 26)) - 1) < 0) {
      if (F.claimToken(z, 1, 160)) strikeZ(z, 'lunge'); else z.cd = irnd(16, 30);   // the shamble bursts into a lunge
    }
    else if (z.kind === 'guard' && z.cd <= 0 && !(z.recover > 0) && Math.abs(dx) > 50 && Math.abs(dx) < 110 && Math.abs(p.y - z.y) < 34 && !p.dead && !(z.braceT > G.tick)) { setState(z, 'brace'); z.at = A.brace ? 0 : 12; z.brace = irnd(24, 44); z.braceT = G.tick + 200; }
    else if (z.state === 'idle') { // swaying on the spot: blocked by a wall, a ledge or the edge of its ground, or waiting to strike again
      if (z.kind === 'guard') z.at++; else z.at = z.clk = (own(z).clk + 1) % animLen(A.idle); if (z.block > 0) z.block--;
      if (!tooClose(z, st, dx) && z.block <= 0) { if (canStep(z, st, 3)) goOn(z, st); else if (!zNav(z, st)) z.block = 24; }
    } else { // walking: the cycle plays at the kind's own pace and each new pose brings its step with it
      const an = A.walk, rate = st.speed / an.speed, [i0] = animAt(an, z.at); z.at += rate; const [i1] = animAt(an, z.at);
      if (i1 !== i0) { if (canStep(z, st, an.adv[i0])) moveZ(z, an.adv[i0]); else if (!zNav(z, st)) { setState(z, 'idle'); z.block = 30; } }
      if (tooClose(z, st, dx)) setState(z, 'idle'); // never walks through its prey
      else if (F.queued(z)) { setState(z, 'idle'); z.block = irnd(14, 30); }   // another of the dead is in front: it waits its turn, a pace back
      if (Math.random() < 0.002) familySound(z,'groan');
      if (Math.abs(dx) > 420 && !z.boss && !z.slot && !z.scen) { z.dead = true; z.zone.alive--; }
    }
    if (!/^(rise|attack|climb|fall)$/.test(z.state)) F.separate(z, 24);   if (!/^(rise|attack|climb|fall|brace)$/.test(z.state) && Math.abs(p.y - z.y) < 30 && Math.abs(z.x - p.x) < st.hw + 8) F.nudge(z, (Math.sign(z.x - p.x) || -z.face) * 1.2);   // never stands inside him   // a horde fans out rather than stacking on one pixel
    // touching the dead hurts, but less than being struck; not while one turns, reels or gets its arms back under it after a blow (his opening)
    if (!/^(rise|hurt|climb|fall|turn)$/.test(z.state) && !(z.recover > 0) && overlap(pb, [z.x - st.hw + 2, z.y - st.h + 4, st.hw * 2 - 4, st.h - 4])) hurtPlayer(Math.ceil(st.atk * 0.6), z.x, { touch: true });
  }
  G.enemies = G.enemies.filter((z) => !z.dead);
}
export function updateEnemies() {
  const b=G.boss;
  // Suspend incidental spawns during a field duel. Restore the same
  // entities without awarding kills or changing the room's spawn slots.
  if(b?.bounds){
    if(!b.asleep&&!b.dead&&!b.dying&&!b.reserve){
      b.reserve=G.enemies.filter(e=>e!==b);G.enemies=[b];G.foeShots=[];
    }else if(b.reserve&&b.dead){
      G.enemies.push(...b.reserve);b.reserve=null
    }
  }
  updateProps();townTick();if(G.slowT>0)G.slowT--;
  if(!(G.slowT&1)){updateZombies();updateFoes(bossDown);updateCreatureSounds()}   // half their pace, after a blow slipped at the last moment (src/player.js)
}

let lectern, readingArt = false;
export function drawProps(ctx, cx, cy) {
  const P = ART.atlases.props.anims;
  for (const e of G.ents) {
    const x = e.x - cx, y = e.y - cy; if (x < -40 || x > G.ww + 40) continue;
    if (e.lesson) {
      const glint = (G.tick + Math.round(e.x)) % 135;
      const frame = glint < 15 ? 1 + Math.floor(glint / 5) : 0;
      if (lectern) ctx.drawImage(lectern, frame * 42, 0, 42, 61, Math.round(x) - 21, Math.round(y) - 60, 42, 61);
    }
    else if (e.type === 'candle') { if (e.broken) continue; if (!e.fy) draw(ctx, 'props', 'candlestand', x, y); draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, e.t)[0]], x, y - (e.fy ?? 29)); }
    else if (e.type === 'brazier') { draw(ctx, 'props', 'brazier', x, y); if (!e.cold) draw(ctx, 'props', P.fire.frames[animAt({ ...P.fire, loop: true }, e.t)[0]], x, y - 27); }   // cold: a scenario's, to be kindled (src/scenario.js)
    else if (e.type === 'chest') draw(ctx, 'props', `chest_${e.look}_${chestFrame(e)}`, x, y);
    else if (e.type === 'folk') drawFolk(ctx, e, cx, cy);
    else if (e.type === 'npc') { const N = ART.atlases.npc, m = N && N.who && N.who[e.who]; if (m) draw(ctx, 'npc', `${e.who}_${Math.floor(e.t / m.dur) % m.n}`, x, y, G.player.x > e.x + 8); }   // he turns to whoever is at his desk
    else if (e.type === 'relic') { draw(ctx, 'props', 'plinth', x, y); if (!e.taken) { const rf = 'relic_' + e.abil, at = ['relics', 'props', 'phobos'].find((a) => ART.atlases[a] && ART.atlases[a].frames[rf]); if (at) draw(ctx, at, rf, x, y - 15 - [0, 1, 2, 2, 1, 0][(e.t >> 3) % 6]); } }   // the castle's relics: atlas relics; the city's keys: atlas phobos
    else if (e.type === 'chart') draw(ctx, 'charts', 'stand_' + (e.taken ? 1 : 0), x, y);   // the surveyor's stand (src/charts.js)
    else if (e.type === 'pic') { if (need(e.atlas)) draw(ctx, e.atlas, e.f, x, y); }   // a thing that is only looked at
    else if (e.type === 'plaque') draw(ctx, 'props', 'plinth', x, y);   // a stone of the tale, to be read (src/lore.js)
    else if (e.type === 'mech') drawMech(ctx, e, x, y, cy);
    else if (e.type === 'seal') { if (!(e.needs && flag(e.needs))) draw(ctx, 'props', 'seal', x, y); }
    else if (e.type === 'bar') drawBar(ctx, e, cx, cy);
    else if (e.type === 'ring') { const g = ART.atlases.gates; if (g) { for (let yy = 2 * TILE; yy < e.y; yy += 16) draw(ctx, 'gates', 'chain', x - 2, yy - cy); draw(ctx, 'gates', 'ring', x, y); } else { ctx.fillStyle = '#93a3b8'; ctx.fillRect(x - 6, y, 12, 2); ctx.fillRect(x - 6, y + 10, 12, 2); ctx.fillRect(x - 6, y, 2, 12); ctx.fillRect(x + 4, y, 2, 12); } }
    else if (e.type === 'bridge') { if (!e.down) { const sh = e.on > 150 ? (G.tick >> 1) & 1 : 0; for (let xx = e.x0; xx < e.x1; xx += TILE) { if (xx - cx < -16 || xx - cx > G.ww) continue; const n = (xx - e.x0) / TILE, dip = e.old ? [0, 1, 2, 3, 3, 2, 1, 0, 1, 1, 0][n % 11] : 0; if (e.old && n % 15 === 7) continue; if (ART.atlases['tiles_' + G.room.theme]) draw(ctx, 'tiles_' + G.room.theme, 'crumble', xx - cx, e.y - cy + sh + dip); else { ctx.fillStyle = '#653c22'; ctx.fillRect(xx - cx, e.y - cy + sh, 15, 5); } } } }
    else if (e.type === 'vessel') { if (!e.taken) { const b = [0, 1, 2, 2, 1, 0][(e.t >> 3) % 6]; if (ART.atlases.gates) draw(ctx, 'gates', e.what === 'life' ? 'vesselL' : 'vesselM', x, y - 4 - b); else { ctx.fillStyle = e.what === 'life' ? '#d42a2a' : '#3d6cc0'; ctx.fillRect(x - 5, y - 18 - b, 10, 12); } } }
    else if (e.type === 'save' || e.type === 'warp') drawShrine(ctx, e, cx, cy);
  }
  for (const l of G.lights) if (l.flame && !l.lamp) draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, G.tick + l.x)[0]], l.x - cx, l.y - cy + 8);
}
function drawBar(ctx, e, cx, cy) {
  const x0 = e.x0 * TILE - cx, y0 = e.y0 * TILE - cy, w = (e.x1 - e.x0 + 1) * TILE, h = (e.y1 - e.y0 + 1) * TILE, x = e.x - cx, y = e.y - cy, g = !!ART.atlases.gates, k = e.kind;
  if (e.own) return;   // (one that is drawn by its own module)
  if (e.look) { if (e.atlas === 'turnwork') need(e.atlas); if (!e.open) draw(ctx, e.atlas || 'phobos', e.look, x, y); return; }   // a land's own gates (src/phobos.js), drawn whole while shut
  if (k === 'grate') { if (g) { if (h > 64) { ctx.save(); ctx.beginPath(); ctx.rect(x0 - 8, y0, w + 16, h - 64); ctx.clip(); draw(ctx, 'gates', 'grate', x, y - h + 64); ctx.restore(); } draw(ctx, 'gates', 'grate', x, y); } else for (let i = 0; i < 4; i++) { ctx.fillStyle = '#232a40'; ctx.fillRect(x0 + 1 + i * 4, y0, 2, h); } }
  else if (k === 'portc') { if (!e.open) { if (g) draw(ctx, 'gates', 'portc', x, y); else { ctx.fillStyle = '#3a4560'; ctx.fillRect(x0, y0, w, h); } } }
  else if (k === 'seal') { if (!e.open) draw(ctx, 'props', 'seal', x, y); }
  else if (k === 'gaol' || k === 'keep') { if (!e.open) { if (g) draw(ctx, 'gates', k === 'gaol' ? 'sealGaol' : 'sealKeep', x, y); else { ctx.fillStyle = '#141828'; ctx.fillRect(x0 - 8, y0 - 16, w + 16, h + 16); } } }
  else if (k === 'dark') { if (!e.open) { const q = e.head ? 0 : 6; veil(ctx, x0, y0, w, h, '#04030c', 16); for (let i = 0; i < 6; i++) { const yy = y0 + ((e.t * 0.6 + i * 13) % h); veil(ctx, x0 - q, yy, w + q * 2, 6, '#04030c', 9); } } }
  else if (k === 'spirit') { const lv = e.open ? 3 : 8 + Math.round(Math.sin(e.t * 0.1) * 2); veil(ctx, x0 - 2, y0, w + 4, h, '#c995ff', lv); veil(ctx, x0 + w / 2 - 2, y0, 4, h, '#ffffff', e.open ? 3 : 10); }
  else if (k === 'fake' && e.open) { const m = themeMeta(G.room.theme); veil(ctx, x0, y0, w, h, m.lit || '#b9c4d6', 3); ctx.fillStyle = m.lit || '#b9c4d6'; for (let i = 0; i < w; i += 2) { ctx.fillRect(x0 + i, y0, 1, 1); ctx.fillRect(x0 + i, y0 + h - 1, 1, 1); } }
}
// The Gallowswood's rivers (src/woods.js: liquids with look 'woods') are drawn in two passes, both in hard bands of the
// water and moon ramps, never a dither: behind everyone the body of the river in three depth bands (each step wavering
// in clusters), with the moon's streak laid on it under the moon (the sky's moon stands at x 401 of every 512); over
// everyone only its lit surface edge and a few drifting ripple streaks, so what stands in it is seen in it.
const WOOD_W = ['#152850', '#0c1632', '#060a1c'], WOOD_S = ['#234474', '#3d6cc0', '#74a8e8'], WOOD_M = ['#c9cbc4', '#ecebd2'];
// (what the dyers of the Tanners' Steps have in their pits and channels, a liquid's `dye`: the same bands, in its own colour)
const DYES = { spring: [['#1c4874', '#122a52', '#0a1430'], ['#2e6c94', '#5296b4', '#8cc4d2']], madder: [['#8e3e26', '#5c2220', '#2e1018'], ['#8e3e26', '#c26a3a', '#eea468']], woad: [['#1e2e88', '#141a52', '#0c0a26'], ['#2c4cb6', '#4e78d8', '#94b8f2']], weld: [['#7e4414', '#52280c', '#2a1408'], ['#a8661e', '#cc8e34', '#ecbe62']], lime: [['#74625e', '#544248', '#382a34'], ['#988676', '#beae96', '#e2dccc']] }, inkOf = (l) => DYES[l.dye] || [WOOD_W, WOOD_S];
const woodsWater = (l, cx, cy) => ({ x0: l.x0 * TILE - cx, y0: l.y0 * TILE - cy, w: (l.x1 - l.x0 + 1) * TILE, h: (l.y1 - l.y0 + 1) * TILE });
// (a channel cut in a floor, one step down into it and one out: the water lies over the steps too, to its own level. [x from its side, breadth, depth] of what stands on each)
const STEPS = [[-14, 8, 4], [-6, 6, 12]], overSteps = (l, x0, w, f) => { if (l.steps) for (const [a, n, d] of STEPS) { f(x0 + a, n, d); f(x0 + w - a - n, n, d); } };
export function drawLiquidsBack(ctx, cx, cy) {
  const r = G.room; if (!r.gen || !r.liquids || !r.liquids.length) return;
  for (const l of r.liquids) { if (l.look === 'deep' || l.look === 'sunk') { deepBack(ctx, l, cx, cy); continue; } if (l.look === 'melt') { meltBack(ctx, l, cx, cy); continue; } if (l.look !== 'woods') { if (l.kind !== 'lava') { const x0 = l.x0 * TILE - cx, y0 = l.y0 * TILE - cy, w = (l.x1 - l.x0 + 1) * TILE, h = (l.y1 - l.y0 + 1) * TILE;   // the depth of it lies BEHIND everyone: a swimmer or a wader is never lost in his own room
      veil(ctx, x0, y0 + 2, w, h - 2, '#152850', 10); veil(ctx, x0, y0 + 6, w, h - 6, '#060a1c', 5); } continue; }
    const { x0, y0, w, h } = woodsWater(l, cx, cy), [WW, WS] = inkOf(l), wade = !!l.wade, b1 = wade ? 6 : Math.max(6, Math.round(h * 0.3)), b2 = wade ? 11 : Math.max(b1 + 4, Math.round(h * 0.64));
    ctx.fillStyle = WW[0]; ctx.fillRect(x0, y0 + 2, w, h - 2); overSteps(l, x0, w, (x, n, d) => { ctx.fillStyle = WW[0]; ctx.fillRect(x, y0 + 2, n, d - 2); if (d > b1) { ctx.fillStyle = WW[1]; ctx.fillRect(x, y0 + b1, n, d - b1); } });
    for (let x = 0; x < w; x += 8) { const k = (l.x0 * TILE + x) >> 3, d1 = (k * 7 + (G.tick >> 5)) % 3 - 1, d2 = (k * 5 + 1 + (G.tick >> 6)) % 3 - 1;
      ctx.fillStyle = WW[1]; ctx.fillRect(x0 + x, y0 + b1 + d1, Math.min(8, w - x), h - b1 - d1);
      if (!wade) { ctx.fillStyle = WW[2]; ctx.fillRect(x0 + x, y0 + b2 + d2, Math.min(8, w - x), h - b2 - d2); } }
    // the moon on the water: short bars under it, wide near the surface and narrowing down, trembling
    // the bed: the deepest water darkens again over it (a last hard band), and silt hangs in it, drifting
    if (!wade && h > 40) { const b3 = h - 7; for (let x = 0; x < w; x += 8) { const d3 = ((l.x0 * TILE + x) >> 3) % 2; ctx.fillStyle = '#04030c'; ctx.fillRect(x0 + x, y0 + b3 + d3, Math.min(8, w - x), h - b3 - d3); }
      ctx.fillStyle = WW[1]; for (let k = 0; k < w / 28; k++) { const sx = (k * 53 + Math.round(G.tick * 0.12) + (k % 3) * 17) % w, sy = b2 + 3 + ((k * 11 + (G.tick >> 4)) % Math.max(1, h - b2 - 12)); ctx.fillRect(x0 + sx, y0 + sy, Math.min(3, w - sx), 1); } }
    for (const mx of G.moonSX != null ? [G.moonSX] : []) { if (mx < x0 - 20 || mx > x0 + w + 20) continue;   // woods: under the moon, wherever this room has it (src/world.js drawSky)
      for (let j = 0, y = 4; y < Math.min(h - 3, wade ? 12 : 44); j++, y += 3) { const bw = Math.max(3, 14 - j * 1.4 + Math.sin(G.tick * 0.07 + j * 1.7) * 2), bx = Math.round(mx - bw / 2 + Math.sin(G.tick * 0.05 + j * 2.3) * 2);
        const a = Math.max(x0, bx), e = Math.min(x0 + w, Math.round(bx + bw)); if (e <= a) continue; ctx.fillStyle = j < 2 ? WOOD_M[1] : j < 5 ? WOOD_M[0] : j < 8 ? WS[2] : WS[1]; ctx.fillRect(a, y0 + y, e - a, 1); } }
  }
}
export function drawLiquids(ctx, cx, cy) {
  const r = G.room; if (!r.gen || !r.liquids.length) return;
  for (const l of r.liquids) {
    if (l.look === 'deep' || l.look === 'sunk') { deepFace(ctx, l, cx, cy); if (l.bells) bellFaces(ctx, l, cx, cy); continue; }   // painted at the bake: src/deepwater.js
    if (l.look === 'melt') { meltFace(ctx, l, cx, cy); continue; }   // the Foundry's bronze: src/foundryair.js
    if (l.look === 'woods') {   // over everyone: the lit surface, wavering in runs of six, and the ripples drifting with the stream
      const { x0, y0, w, h } = woodsWater(l, cx, cy), WS = inkOf(l)[1];
      ctx.fillStyle = WS[2]; ctx.fillRect(x0, y0, w, 1); ctx.fillStyle = WS[1]; ctx.fillRect(x0, y0 + 1, w, 1); if (l.steps) for (const x of [x0 - 14, x0 + w]) { ctx.fillStyle = WS[2]; ctx.fillRect(x, y0, 14, 1); ctx.fillStyle = WS[1]; ctx.fillRect(x, y0 + 1, 14, 1); }   // one level crest, the whole river long
      ctx.fillStyle = WS[1]; for (let x = 0; x < w; x += 22) { const gx = (l.x0 * TILE + x + Math.round(G.tick * 0.3)) % w; ctx.fillRect(x0 + gx, y0, Math.min(3, w - gx), 1); }   // small ripples breaking it, drifting
      ctx.fillStyle = WS[0];
      for (let y = 7, j = 0; y < h - 2; y += 6, j++) for (let k = 0; k < w / 40; k++) { const len = 6 + ((k * 13 + j * 7) % 10), x = ((k * 40 + j * 23 + Math.round(G.tick * (0.25 + (j % 3) * 0.1))) % w); ctx.fillRect(x0 + x, y0 + y, Math.min(len, w - x), 1); }
      continue;
    }
    const x0 = l.x0 * TILE - cx, y0 = l.y0 * TILE - cy, w = (l.x1 - l.x0 + 1) * TILE, h = (l.y1 - l.y0 + 1) * TILE, lava = l.kind === 'lava';
    if (lava) { veil(ctx, x0, y0 + 2, w, h - 2, '#c83a0c', 12); veil(ctx, x0, y0 + 6, w, h - 6, '#7a1608', 6); } else veil(ctx, x0, y0 + 2, w, h - 2, '#152850', 3);   // over them, water is only a thin blue
    ctx.fillStyle = lava ? '#ffc23c' : '#3d6cc0'; for (let x = 0; x < w; x += 8) { const yy = Math.round(Math.sin((x + G.tick * (lava ? 0.6 : 1.2)) * 0.09) * 1.2); ctx.fillRect(x0 + x, y0 + yy, 6, 1); }
    if (lava && G.tick % 6 === 0) spawnFx('spark', l.x0 * TILE + Math.random() * w, l.y0 * TILE + 2);
  }
}
export function drawEnemies(ctx, cx, cy) {
  const K = ART.atlases.zombie.kinds; drawGhosts(ctx, cx, cy);   // afterimages behind every body
  for (const z of G.enemies) { if (z.fam) continue; const at = z.atlas || G.zatlas || 'zombie'; if (!ART.atlases[at]) z.atlas = null; const atl = ART.atlases[at] ? at : 'zombie'; twoTone(atl, 'hit1', '#ffffff', '#ff7a6a', 50); twoTone(atl, 'hit2', '#ff7a6a', '#981020', 50);
    const turn = z.tech && z.state === z.tech.state ? z.tech : z.state === 'shroud' && z.driven && z.driven.frame !== undefined ? z.driven : null;
    const an = turn ? turn.clip : zAnim(K[z.kind], z), i = turn ? turn.frame : animAt(an, z.asleep ? 0 : z.at)[0];
    if (z.tg && z.tg.k === 'heavy' && z.tg.t % 6 < 3) { twoTone(atl, 'tellO', '#ff7a6a', '#ff7a6a', 60); for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) draw(ctx, atl, an.frames[i], z.x - cx + ox, z.y - cy + oy, z.face < 0, 'tellO'); }   // the heavy tell: a crimson rim
    const held = heldTint(z); if (held) twoTone(atl, held, ...HELD_TONES[held]);
    draw(ctx, atl, an.frames[i], z.x - cx, z.y - cy, z.face < 0, z.flash > 3 ? 'hit1' : held || (z.flash ? 'hit2' : null)); drawTraces(ctx,z,cx,cy); }
  drawFoes(ctx, cx, cy); drawFoeShots(ctx, cx, cy);
}
export function drawDrops(ctx, cx, cy) {
  const P = ART.atlases.props.anims;
  for (const d of G.drops) { const x = d.x - cx, y = d.y - cy; if (d.t > 480 && d.type !== 'weapon' && (d.t >> 2) & 1) continue;
    if (d.type === 'coin') draw(ctx, 'props', P.coin.frames[animAt({ ...P.coin, loop: true }, d.t)[0]], x, y);
    else if (d.type === 'vial') draw(ctx, 'props', 'vial', x, y);
    else if (d.type === 'weapon') { const bob = d.rest ? Math.round(Math.sin(d.t * 0.08) * 2) - 6 : 0; if (d.rest && (d.t >> 3) % 4 === 0) spawnFx('spark', d.x + rnd(-8, 8), d.y - 10 + rnd(-8, 4)); const [at, fr] = iconOf(d.item); if (at === 'props') draw(ctx, at, fr, x - 8, y + bob); else draw(ctx, at, fr, x - 8, y + bob - 17); } }
}
export const liveLights = () => G.lights.filter((l) => !(l.ent && (l.ent.broken || l.ent.cold || l.ent.out)));
// The light a candle throws on the masonry round it is baked as a patch of lit pixels per layer (tools/art/env.mjs
// candlePools); it is laid over the back and tiles layers only while that candle stands.
export function drawPools(ctx, layer, cx, cy) {
  const A = ART.atlases.pools, im = G.art.img?.pools;
  if (im) { for (const { pool: p, broken, cold, out } of G.ents) { if (!p || broken || cold || out || !p[layer]) continue; const [u, v, w, h, X, Y] = p[layer], x = Math.round(X - cx), y = Math.round(Y - cy); if (x < G.ww && x + w > 0 && y < G.wh && y + h > 0) ctx.drawImage(im, u, v, w, h, x, y, w, h); } return; }   // a room painted whole
  for (const e of G.ents) { const q = e.pool && e.pool.kit; if (!q || !q[layer] || e.broken) continue; const im = kitPic(q[layer][0], G.room.theme, 0); if (im) ctx.drawImage(im, q[layer][1] - cx, q[layer][2] - cy); }   // a hand-dressed room's own patch, from its area's library
  if (!A) return;
  for (const e of G.ents) { const p = e.pool; if (!p || e.broken || !p[layer]) continue; const f = A.frames[p[layer]], x = p.x - cx, y = p.y - cy; if (!f || x - f.ox > G.ww || y - f.oy > G.wh || x - f.ox + f.w < 0 || y - f.oy + f.h < 0) continue; draw(ctx, 'pools', p[layer], x, y); }
}
