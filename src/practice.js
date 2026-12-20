// Single encounters launched from the comparison viewer. Room generation,
// progression scaling, movement and combat all use the campaign code.
import {G, WEAPONS, newSave, raise} from './state.js';
import {ROOMS, TILE} from './rooms.js';
import {AREA, ABILITIES, roomLv} from './castle.js';
import {BOSSES} from './bosses/index.js';
import {ALL_ARMOUR, HELMS} from './gear.js';
import {tierAt, grant, equip} from './magic.js';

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
  while (G.save.lvl < level + (id === 'spire' ? 4 : 1)) raise(G.save);
  for (const k of Object.keys(ABILITIES)) G.save.abil[k] = 1;
  const nearest = (all, valid) => Object.entries(all)
    .filter(([,item]) => item.tier != null && valid(item))
    .sort((a,b) => Math.abs(a[1].tier-tier)-Math.abs(b[1].tier-tier))[0][0];
  const kit = {
    armour: nearest(ALL_ARMOUR, item => !item.thorns),
    helm: nearest(HELMS, item => !item.thorns),
    weapon: Object.hasOwn(WEAPONS,weapon) ? weapon : nearest(WEAPONS, item => item.type === 'sword'),
    spell: ['ember','stormcall','sanctus'].includes(spell) ? spell : 'ember'
  };
  for (const [slot,item] of Object.entries(kit)) { grant(item,true); equip(slot,item); }
  if (boss.field && id !== 'alpha') return [room.id,(boss.field.x0+1)*TILE,boss.field.y*TILE,1];
  return [room.id];
}
