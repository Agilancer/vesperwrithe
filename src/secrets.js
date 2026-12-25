// Secrets: names that, typed for a new journey on the title screen, start it otherwise. Each one is a function of the
// fresh save that changes it and may say where he is to arrive ({ room }: a room with a warp stone, reached through it).
//
//   666  The Throne Road: he wakes on the warp stone nearest Velscour's throne room, as though he had fought his way
//        there. Every warp stone is his and the whole map walked; every relic, key, lever and vessel taken (the city's
//        lords' keys and the Keep's throne door among them, and the Castle Gate stands open); the rare piece each lord
//        would have let fall; good arms and harness of the depth he stands at, every spell and familiar of it; and about
//        the level the souls and the dead on the way would have made him. But no lord has fallen: every one of them is
//        alive and waiting, Velscour too.
import { CHART_IDS } from './charts.js';
import { WEAPONS, raise, roadLevel, VESSEL, xpFor } from './state.js';
import { ROOMS } from './rooms.js';
import { AREA, ABILITIES, roomLv } from './castle.js';
import { BOSSES } from './bosses/index.js';
import { SPELLS, FAMILIARS, ALL_IDS, ITEM, kindOf } from './gear.js';
import { xpForLevel } from './famkin.js';
import { grant, equip, tierOf, tierAt, pickTiered } from './magic.js';
import { levelsFor } from './soulorb.js';

const THRONE = 'spire';   // the area of Velscour's throne room

// every room he could have stood in, built (a castle room is laid out the first time it is asked for)
const allRooms = () => Object.values(ROOMS).map((r) => { r.at(0, 0); return r; });
// the warp stone fewest rooms from the throne room
function nearestStone(rooms) {
  const boss = rooms.find((r) => r.area === THRONE && r.kind === 'boss'); if (!boss) return null;
  const dist = { [boss.id]: 0 }, q = [boss.id];
  while (q.length) {
    const id = q.shift(), r = ROOMS[id];
    if (r.ents && r.ents.some((e) => e.type === 'warp')) return id;
    for (const l of r.links || []) if (ROOMS[l.to] && !(l.to in dist)) { dist[l.to] = dist[id] + 1; q.push(l.to); }
  }
  return null;
}
// the place a room belongs to, for the book's "found in"
const placeOf = (r) => (r.area && AREA[r.area] && AREA[r.area].name) || r.name || '';
// how good a piece is, for choosing what he wears: its depth, then what it gives
const worth = (id) => { const it = ITEM(id); let n = 0; for (const [k, v] of Object.entries(it)) if (typeof v === 'number' && k !== 'tier') n += k === 'speed' || k === 'jump' ? v * 10 : v; return tierOf(id) * 1000 + n; };
const best = (ids) => ids.slice().sort((a, b) => worth(b) - worth(a));

function throneRoad(s) {
  const rooms = allRooms(), stone = nearestStone(rooms); if (!stone) return null;
  const throne = AREA[THRONE], depth = throne.order, T = tierAt(throne.lv - 1);   // the depth of the last area before it

  // ---- the level: the dead of every place on the way, and the soul of every lord, in the order he meets them
  const stops = Object.values(AREA).filter((A) => A.order < depth).map((A) => ({ order: A.order, lv: A.lv, rooms: rooms.filter((r) => r.area === A.id && (!r.gen || r.kind === 'room')).length, boss: A.id }));
  for (const B of Object.values(BOSSES)) if (B.field && ROOMS[B.field.room]) { const r = ROOMS[B.field.room]; stops.push({ order: 21 + stops.length / 100, lv: roomLv(r), rooms: 1, boss: B.area }); }   // the road's and the hall's, between the city and the castle
  stops.sort((a, b) => a.order - b.order);
  for (const st of stops) {
    s.xp += Math.round(st.rooms * 3 * 9 * (1 + 0.7 * st.lv));   // about three of the dead to a room he fights through
    while (s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); raise(s); }
    if (BOSSES[st.boss] && st.boss !== THRONE) for (let i = levelsFor(st.lv); i > 0; i--) raise(s);   // a lord's soul: whole levels
    s.kills += st.rooms * 3 + (BOSSES[st.boss] ? 1 : 0);
  }

  // ---- every stone, every screen of the map, every relic and vessel (and the machines turned)
  s.warps = {}; s.where = {}; s.mflip = {}; s.charts = [...CHART_IDS];
  for (const r of rooms) {
    for (let j = 0; j < (r.mapH || 0); j++) for (let i = 0; i < (r.mapW || 0); i++) s.seen[r.mapX + i + ',' + (r.mapY + j)] = 1;
    for (const e of r.ents || []) {
      if (e.type === 'warp') s.warps[r.id] = 1;
      if (e.type === 'relic' && ABILITIES[e.abil] && !s.abil[e.abil]) { s.abil[e.abil] = true; s.where[e.abil] = placeOf(r); }
      if (e.type === 'vessel' && e.id && !s.opened.includes(e.id)) { s.opened.push(e.id); if (e.what === 'life') s.hpMax += VESSEL.life; else s.mpMax += VESSEL.mana; }
    }
    if (r.kind === 'warp') s.warps[r.id] = 1;
  }
  // what the lords' deaths themselves open: the Keep's throne door, the city's Castle Gate
  s.abil.keepboss = true; s.gateOpen = true;
  // the rare piece each lord would have let fall
  for (const B of Object.values(BOSSES)) {
    if (B.area === THRONE) continue;
    const lv = B.field && ROOMS[B.field.room] ? roomLv(ROOMS[B.field.room]) : AREA[B.area] ? AREA[B.area].lv : 0, t = tierAt(lv), id = pickTiered(t, t + 3, { rare: true });
    if (id) grant(id, true);
  }

  // ---- arms: the best of every kind of weapon at his depth, a sword in his hand
  const byType = {};
  for (const [id, w] of Object.entries(WEAPONS)) if (!w.rare && w.tier <= T && (!byType[w.type] || w.tier > byType[w.type][1].tier || (w.tier === byType[w.type][1].tier && w.atk > byType[w.type][1].atk))) byType[w.type] = [id, w];
  for (const [id] of Object.values(byType)) grant(id, true);
  const blade = s.weapons.filter((id) => WEAPONS[id].type === 'sword').sort((a, b) => WEAPONS[b].tier - WEAPONS[a].tier || WEAPONS[b].atk - WEAPONS[a].atk)[0];
  if (blade) equip('weapon', blade);
  // harness: the two best of each kind at his depth, the best of everything he holds worn
  for (const k of ['helm', 'armour', 'scarf', 'boots', 'ring', 'amulet']) {
    const pool = best(ALL_IDS.filter((id) => kindOf(id) === k && !ITEM(id).rare && tierOf(id) <= T));
    for (const id of pool.slice(0, k === 'ring' ? 3 : 2)) grant(id, true);
    const mine = best(s.items.filter((id) => kindOf(id) === k));
    if (k === 'ring') { equip('ring1', mine[0] || null); equip('ring2', mine[1] || null); } else equip(k, mine[0] || null);
  }
  s.outfit = { scarf: 'own', armour: null, boots: null };   // his own purple scarf, whatever scarf he wears
  // every spell and familiar of his depth; a striking spell ready and a fighting familiar at his shoulder
  for (const id of ALL_IDS) if ((SPELLS[id] || FAMILIARS[id]) && tierOf(id) <= T) grant(id, true);
  const spell = s.spells.filter((id) => ['bolt', 'orb', 'lance', 'wave', 'rain', 'pillar', 'nova'].includes(SPELLS[id].kind)).sort((a, b) => SPELLS[b].pow / SPELLS[b].mp - SPELLS[a].pow / SPELLS[a].mp)[0];
  if (spell) equip('spell', spell);
  const fam = s.fams.filter((id) => FAMILIARS[id].pow).sort((a, b) => FAMILIARS[b].pow / FAMILIARS[b].cd - FAMILIARS[a].pow / FAMILIARS[a].cd)[0];
  if (fam) equip('fam', fam);
  s.famXp = Object.fromEntries(s.fams.map((id) => [id, xpForLevel(Math.min(40, 12 + T * 2))]));   // they have fought beside him as long as he has walked

  s.gold += 6000; s.vials = 8; s.hp = s.hpMax; s.mp = s.mpMax;
  s.room = stone; delete s.px; delete s.py;
  return { room: stone };
}

const SECRETS = { 666: throneRoad };
// a fresh save and the name it was given: the secret's own start, if the name is one
export function applySecret(save, name) {
  const f = SECRETS[String(name || '').trim().toUpperCase()];
  return f ? f(save) : null;
}
