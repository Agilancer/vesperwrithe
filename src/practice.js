// Single encounters launched from the comparison viewer. Room generation,
// progression scaling, movement and combat all use the campaign code.
import {G, WEAPONS, newSave, raise, roadLevel, VESSEL} from './state.js';
import {ROOMS, TILE} from './rooms.js';
import {AREA, ABILITIES, roomLv} from './castle.js';
import {BOSSES} from './bosses/index.js';
import {ALL_ARMOUR, HELMS} from './gear.js';
import {tierAt, grant, equip} from './magic.js';

// how many Life Vessels stand on the road before foes of this level (tools/balance.mjs counts them)
export const vesselsBy = (lv) => Math.round(lv <= 5 ? 1 + 3.6 * lv : 19 + (lv - 5) * 2.1);

export function prepareFight(id, weapon, spell) {
  if (!Object.hasOwn(BOSSES,id) || id === 'barbican') return;
  const boss = BOSSES[id];
  const room = boss.field ? ROOMS[boss.field.room] : AREA[id]?.rooms.find(r => r.kind === 'boss');
  if (!room) return;
  room.at(0,0);
  const level = roomLv(room), tier = tierAt(level);
  G.practice = true;
  G.save = newSave();
  G.player = null;
  // what the road would have made him by here, and three in five of the vessels it passes (about two a place)
  while (G.save.lvl < roadLevel(level)) raise(G.save);
  { const met = Math.round(0.6 * vesselsBy(level)); G.save.hpMax += VESSEL.life * met; G.save.hp = G.save.hpMax; }
  for (const k of Object.keys(ABILITIES)) G.save.abil[k] = 1;
  const nearest = (all, valid) => Object.entries(all)
    .filter(([,item]) => item.tier != null && valid(item))
    .sort((a,b) => Math.abs(a[1].tier-tier)-Math.abs(b[1].tier-tier))[0][0];
  const kit = {
    armour: nearest(ALL_ARMOUR, item => !item.thorns),
    helm: nearest(HELMS, item => !item.thorns),
    weapon: Object.hasOwn(WEAPONS,weapon) ? weapon : nearest(WEAPONS, item => item.type === 'sword' && !(boss.immune || []).includes(item.el)),   // (never one it cannot be hurt with: the Colossus was met with a dark sword)
    spell: ['ember','stormcall','sanctus'].includes(spell) ? spell : 'ember'
  };
  for (const [slot,item] of Object.entries(kit)) { grant(item,true); equip(slot,item); }
  if (boss.field && id !== 'alpha') return [room.id,(boss.field.x0+1)*TILE,boss.field.y*TILE,1];
  return [room.id];
}
