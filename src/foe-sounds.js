import {hasEffect} from './sfx-bank.js';
import {sfx} from './audio.js';
import {G} from './state.js';

const states = new WeakMap();
function voice(e, part = e) {
  let v = states.get(part);
  if (!v) {
    const prefix = e.boss ? 'boss/' + e.area + '/' : 'foe/' + e.kind + '/';
    v = {prefix, beat:-100, strike:-100, frame:-1, at:-1};
    states.set(part,v);
  }
  return v;
}
export function actorCue(e, action, fallback, level = 1, part = e) {
  if (!e) return sfx(fallback);
  const pan = ((part.x ?? e.x) - (G.player?.x ?? e.x)) / (G.ww || 480);
  return sfx(voice(e,part).prefix + action, fallback, level * (e.boss ? 1 : .83), pan);
}

const subclips = {
  spire:['cut1','cut2'], ramparts:['dive','skim','lash','slam','screech'],
  conservatory:['lashHi','lashLo'], menagerie:['tailHi','tailLo'],
  barbican:['lashhi','lashlo'], observatory:['nova'],
  oubliette:['whirl','slam','throw','haul','yank'], chainmarket:['spin','hurl','haul']
};
function namedMove(e, part) {
  const v = voice(e,part);
  // Each twin and herald has its own animation clock. A missile keeps its
  // original identity even after the caster has moved to a different state.
  if (part.from) return v.launch;
  if (e.area === 'keep' && part === e && /^sen_(sweep|toll)$/.test(e.anim)) return 'move_' + e.anim.slice(4);
  const names = part !== e ? [part.anim,part.st] :
    e.boss ? [e.st,e.state,e.anim] : [e.anim,e.state];
  // A state can contain several different attacks. A named subclip wins
  // over its enclosing move only for these multipart animations.
  if (e.boss && !(e.area === 'ramparts' && e.st === 'rain') && subclips[e.area]?.includes(e.anim)) names.unshift(e.anim);
  for (const suffix of names) {
    if (typeof suffix !== 'string') continue;
    const a = 'move_' + suffix;
    if (hasEffect(v.prefix + a)) return a;
    const base = a.replace(/\d+$/, '');
    if (hasEffect(v.prefix + base)) return base;
  }
}
const cues = {swing:'attack', swingHeavy:'heavy', stab:'attack', shot:'projectile', cast:'cast', dash:'attack'};
export function attackCue(e, name = 'swing', technique, part = e) {
  const v = voice(e,part);
  const action = technique ? 'tech_' + technique : namedMove(e,part) || cues[name] || 'attack';
  // A frame event, the live box and a projectile can describe the same blow.
  if (v.beat === G.tick || (action === v.action && G.tick - v.beat < 3)) return;
  v.beat = G.tick;
  v.action = action;
  actorCue(e, action, name, 1, part);
}
export function strikeCue(e, part = e) {
  const v = voice(e,part);
  if (!e.tech && (G.tick - v.strike > 1 || v.clip !== part.anim)) attackCue(e, 'swing', null, part);
  v.strike = G.tick;
  v.clip = part.anim;
}
export function activeFrame(e, an, i) {
  if (an.hit == null && !an.active) return;
  const v = voice(e), hit = an.active || an.hit;
  const live = typeof hit === 'number' ? i === hit :
    Array.isArray(hit) && hit.length === 2 && typeof hit[0] === 'number' ?
      i >= hit[0] && i <= hit[1] : !!hit[i];
  if (live && (!v.live || v.an !== an || i < v.frame || e.at < v.at)) {
    attackCue(e);
  }
  v.live = live;
  v.an = an;
  v.at = e.at;
  v.frame = i;
}
export function foeAudio(e, helpers, part = e) {
  if (!e) return helpers;
  const v = voice(e,part);
  if (v.helpers) return v.helpers;
  const f = v.helpers = Object.create(helpers);
  // Bespoke boss scripts mark actions that have no matching animation
  // on the actor, such as a loose blade or a falling fist.
  f.cue = (move, level = 1) => {
    const action = 'move_' + move;
    if (v.action === action && G.tick - v.beat < 3) return;
    v.action = action;
    v.beat = G.tick;
    return actorCue(e,action,'swing',level,part);
  };
  f.forPart = child => foeAudio(e, helpers, child);
  f.strike = (who, box, dmg) => helpers.strike(who, box, dmg, who === e ? part : who);
  f.shoot = (who, options) => {
    const owner = who === e ? part : who;
    const shot = helpers.shoot(who, options, owner);
    if (shot) voice(who,shot).launch = namedMove(who,owner);
    return shot;
  };
  f.sfx = name => {
    // Death starts in kill(). Later scripted collapses and debris still
    // have their own contacts, often several seconds after that instant.
    if (e.dying) return name === 'die' ? undefined : sfx(name);
    if (e.hp <= 0 && /^(die|squelch|gore|groan|thud)$/.test(name)) return;
    const move = namedMove(e,part);
    const emit = (action,level) => actorCue(e,action,name,level,part);
    if (part.from && /^(thud|slam|squelch|hit|land)$/.test(name)) return emit('heavy', .65);
    if (cues[name]) return attackCue(e,name,null,part);
    if (e.boss && move && (
      (name === 'jump' && move === 'move_leap') ||
      (name === 'step' && /_(paw|hookHaul)$/.test(move)) ||
      (name === 'gore' && /_(tear|erupt)$/.test(move)) ||
      (name === 'hiss' && /_(burn|smother)$/.test(move)) ||
      (name === 'coin' && move === 'move_haloCatch') ||
      (name === 'door' && /_(toll|flood|yank)$/.test(move)) ||
      (name === 'groan' && /_(summon|rise|gaffYank|unmask|cages)$/.test(move))
    )) return attackCue(e,name,null,part);
    if (name === 'groan') {
      if (move && /roar|scream|howl|wail|shriek|rally|call|sing/.test(move)) return attackCue(e,name,null,part);
      return emit('cry');
    }
    if (name === 'rise') {
      if (e.area === 'ramparts' && e.anim === 'screech') return f.cue('screech');
      if (move && /howl|summon|rise|emerge|blast|erupt|call|digOut|screech|_cut$/.test(move)) return attackCue(e,name,null,part);
      return emit(move ? 'tell' : 'wake', .72);
    }
    if (/^(thud|slam|squelch|toll|land)$/.test(name) && move) {
      if (v.action === move && G.tick - v.beat < 16) {
        if (G.tick - v.beat > 2) emit('heavy',.6);
        return;
      }
      return attackCue(e,name,null,part);
    }
    if (name === 'die') return emit('death');
    if (name === 'glint' || name === 'tell') return emit('tell');
    return sfx(name);
  };
  return f;
}
const entryStates = {
  road:['choke'], hall:['hollow'], cloister:['vigil'], stacks:['hushGo','hush'],
  aqueduct:['draw'], mirrors:['emerge','dive'], chainmarket:['roar'],
  ramparts:['swoop','stamp'], oubliette:['flail'], barbican:['crash'],
  approach:['charge'], spire:['trans']
};
const entryClips = {lab:['canonDown'], oubliette:['haul'], chainmarket:['haul']};
export function bossBeat(e) {
  const v = voice(e);
  const phase = e.area === 'alpha' ? e.hp < e.hpMax * .5 : e.ph ?? e.phase ?? !!e.p2;
  if (v.phase === undefined) actorCue(e, 'wake', 'door');
  else if (v.phase !== phase) actorCue(e, 'phase', 'tell');
  v.phase = phase;
  // For poses that have no event in their script the transition itself
  // is the cue. Never retrigger a held pose, including during hit stop.
  const state = typeof e.st === 'string' ? e.st : e.state;
  if (state !== v.state && entryStates[e.area]?.includes(state)) {
    actorCue(e, 'move_' + state, 'rise', .76);
  }
  if (e.anim !== v.anim && entryClips[e.area]?.includes(e.anim)) {
    actorCue(e, 'move_' + e.anim, 'swing', .8);
  }
  v.state = state;
  v.anim = e.anim;
}
