// Gameplay timing lives here, separate from Web Audio and the combat simulation.
import { G } from './state.js';
import { alternate } from './bosses/selection.js';
import { sfx, warmSounds, roomSound, stopSound } from './audio.js';
import { creatures, bosses, vespers, areas, spells, techniques, statuses, familiars } from './sfxData.js';

export const profile = e => (e.boss && ((alternate && vespers[e.area]) || bosses[e.area])) || creatures[e.kind];
const scripted = e => !(alternate && vespers[e.area]) && e.boss && ['alpha','barbican','spire'].includes(e.area);
const states = new WeakMap();
function state(e) {
  if (!states.has(e)) states.set(e, { x:e.x, y:e.y, distance:0, step:-100, attack:-100, detail:0 });
  return states.get(e);
}
const nearby = (e,m) => e.x >= G.cam.x-m && e.x <= G.cam.x+G.ww+m &&
  e.y >= G.cam.y-m && e.y <= G.cam.y+G.wh+m+(e.tall || 70);
const clamp = x => Math.max(-1,Math.min(1,x));
function soundAt(e, key, vol, rank, gap, extra) {
  if (!key || (!e.boss && !nearby(e,48))) return;
  const dx = clamp((e.x-(G.player?.x ?? G.cam.x+G.ww/2))/(G.ww*.7));
  const rate = profile(e)?.[7] || 1;
  sfx(key,{raw:true, vol:vol*(1-(e.boss ? .15 : .52)*Math.abs(dx)), rate, rank, gap, pan:dx*.48, ...extra});
}

let currentRoom, currentArea, currentSpell;
export function updateSoundscape() {
  const area = G.ending ? null : (G.room?.area || G.room?.id);
  if (currentRoom !== G.room || area !== currentArea) {
    currentRoom = G.room; currentArea = area;
    roomSound(areas[area] || null);
    if (area) {
      warmSounds([ground(), 'landHard','folioOpen','folioClose','bookPage','lockDenied','equip','chestOpen','draught']);
      const ability = {raven:'ravenStep',wing:'wingRush',slide:'slide',kick:'wallKick',grapple:'briarGrapple',dive:'graveDive',leap:'spireLeap'};
      warmSounds(Object.keys(ability).filter(id => G.save?.abil?.[id]).map(id => ability[id]));
      if (G.boss) prime(G.boss);
      if (G.room.ents?.some(e => e.type === 'warp')) warmSounds(['wayStone','wayAwaken','wayCharge','wayDepart','wayReturn','mapUnfurl']);
      if (G.room.ents?.some(e => e.type === 'save')) warmSounds(['farPulse','valve','valveNear','fontOpen','fontClose','draw','brand']);
    }
    currentSpell = null;
  }
  const id = G.save?.eq?.spell;
  if (id && id !== currentSpell) { currentSpell = id; warmSounds(spells[id] || []); }
}
function ground(wet) {
  const area = (G.room?.area || G.room?.id);
  if (wet?.kind === 'water') return 'wet';
  if (area === 'woods' || area === 'gardens' || area === 'conservatory') return 'leaf';
  if (['road','mines','boneyards','menagerie'].includes(area)) return 'earth';
  if (['wharf','tanners','rookeries','carnival'].includes(area)) return 'board';
  if (['hall','lab','mirrors','chapel','spire'].includes(area)) return 'tile';
  return 'stone';
}
export function footstep(wet, hard = false) {
  const material = ground(wet);
  const key = !hard || material === 'wet' ? material : ['leaf','earth'].includes(material) ? 'landSoft' : 'landHard';
  sfx(key,{vol:hard ? .55 : .25, group:'boots', gap:.085, rank:hard ? 3 : 1});
}

const aerial = new Set(['wingRush','flaps','flutter','wingCloth','skitter','swarm','swim','spirit','wispTrail','cold']);
function prime(e) {
  const p = profile(e);
  if (!p) return;
  warmSounds([p[8],p[1],p[2],p[3],p[4],p[0],p[6],p[5]], true);
  if (e.kind === 'rootmaw') warmSounds(['pincers','branch']);
  if (scripted(e)) warmSounds({
    alpha:['bloodMoon','packAnswer','yip','crownRoll','varganFall','links'],
    barbican:['leverPull','bullWake','bullCharge','stampede','chainBreak'],
    spire:['lord','beastForm','mountForm','fourForm','entirely','blackGlass','emberRush','gluttonIn']
  }[e.area]);
}
function move(e, p, s) {
  if (G.tick-s.step < 10) return;
  s.step = G.tick; s.distance = 0;
  soundAt(e,p[0],e.boss ? .39 : .21,1,.126);
}
export function updateCreatureSounds() {
  for (const e of G.enemies) {
    if (e.dead || e.dying || e.hp <= 0 || !nearby(e,200)) continue;
    const p = profile(e);
    if (!p) continue;
    const s = state(e);
    if (!s.warm) { prime(e); s.warm = true; }
    if (e.asleep || e.held === true || e.hide || e.state === 'dormant' || e.state === 'corpse' || !nearby(e,8)) continue;
    if (!s.entered) {
      s.entered = true; s.detail = G.tick+200; s.x = e.x; s.y = e.y;
      if (e.boss && p[8]) soundAt(e,p[8],.69,4,2);
      else if (e.kind !== 'wolf' && e.kind !== 'rootmaw' && e.state !== 'rise')
        soundAt(e,p[1],.38,2,1.6,{group:'arrival'});
    }
    // Ignore teleports and falling. Flyers and crawlers can travel vertically.
    const flies = aerial.has(p[0]);
    const distance = Math.abs(e.x-s.x) + (flies ? Math.abs(e.y-s.y)*.4 : 0);
    s.x = e.x; s.y = e.y;
    if ((flies || e.ground !== false) && distance < 15 && !e.reel && !e.hide && e.state !== 'hurt' && !scripted(e) && e.kind !== 'rootmaw') {
      s.distance += distance;
      if (s.distance >= (e.boss ? 38 : 24)) move(e,p,s);
    }
    if (G.tick >= s.detail && e.kind !== 'rootmaw' && e.kind !== 'sumpglutton' && !scripted(e) && !e.mv && !e.reel && !G.cine && e.state !== 'attack') {
      const key = e.kind === 'wolf' || s.signature || !p[6] ? p[5] : p[6];
      s.signature = true; s.detail = G.tick+375+Math.abs(Math.floor(e.x)%170);
      soundAt(e,key,.22,1,2.8,{group:'detail'});
    }
  }
}
export function attackSound(e) {
  const p = profile(e);
  if (!p || !nearby(e,40) || e.kind === 'rootmaw' || scripted(e)) return;
  if (e.kind === 'sumpglutton' && e.state === 'flop') return;
  const s = state(e), gap = G.tick-s.attack;
  s.attack = G.tick;
  if (gap < 14) return; // consecutive active frames and multi-shot volleys
  soundAt(e,e.kind === 'sumpglutton' && e.state !== 'spit' ? 'sumpWeight' : p[2],e.boss ? .56 : .42,3,.22);
}
export function hurtSound(e, heavy, hard) {
  const p = profile(e);
  sfx(hard ? 'hardHit' : heavy ? 'squelch' : 'hit');
  if (p) soundAt(e,p[3],.39,2,.25);
}
export function deathSound(e) {
  const p = profile(e);
  if (p && !(scripted(e) && e.area === 'alpha') && e.kind !== 'rootmaw')
    soundAt(e,p[4],e.boss ? .76 : .62,3,.17);
}
export function familySound(e, name) {
  const p = e && profile(e);
  if (!p) return sfx(name);
  if (!e.boss && !nearby(e,48)) return;
  if (e.boss && e.area === 'alpha' && name === 'yip') stopSound('bloodMoon');
  if (e.kind === 'sumpglutton') {
    if (name === 'slam') return soundAt(e,'sumpWeight',.68,3,.48);
    if (e.state === 'spit' && name === 'squelch') return;
    if (e.anim === 'walk' && name === 'thud') return move(e,p,state(e));
  }
  if (name === 'step') return move(e,p,state(e));
  if (name === 'groan') {
    if (e.hp <= 0) return;
    const key = scripted(e) ? {alpha:'wolfGrowl',barbican:'snort',spire:'wyrm'}[e.area] : p[1];
    return soundAt(e,key,.45,2,.78);
  }
  if (name === 'rattle') return soundAt(e,p[5],.32,1,.28);
  if (name === 'squelch' && e.hp <= 0 && !e.boss) return;
  if (name === 'swing' || name === 'swingHeavy' || name === 'stab')
    return sfx(name,{vol:.35,rank:2,group:'foeAir',gap:.12});
  sfx(name);
}

export function spellSound(c, phase) {
  const pair = spells[c.id];
  if (!pair) return;
  if (phase === 'gather') {
    warmSounds(pair);
    return sfx('castRune',{vol:.25,gap:.15});
  }
  if (phase === 'bell') return sfx('ping',{vol:.29,gap:.16});
  if (phase === 'cast') return sfx(pair[0],{vol:.61,rank:4,gap:.12});
  sfx(pair[1],{vol:phase === 'boom' ? .66 : .43,rank:3,gap:.32});
}
export const techniqueSound = id => sfx(techniques[id],{raw:true,vol:.47,rank:3,gap:.22});
export const statusSound = id => sfx(statuses[id],{raw:true,vol:.31,rank:2,gap:.35});
export const familiarSound = id => sfx(familiars[id],{raw:true,vol:.25,rank:1,gap:.42});
