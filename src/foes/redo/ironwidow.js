// The Iron Widow (the Gaol), remade from scratch: painted by tools/art/foes/redo/gaol/ironwidow.mjs. She keeps what
// she was: an iron maiden that hops after him, the case booming down at each landing; close, she throws her door wide
// on the spikes (held) and lunges to shut him in. She adds:
//   volley  every third turn, from a few paces off: the door wide, the light in her risen to white (held), and three
//           spikes are shot out of the hollow at three heights. His blade knocks them down; the door stands open after
//   shut    her defence is the casket itself: shut, every blow from the front rings off it (sparks, and she only
//           rocks). She can be hurt while her door stands open (the clamp's hold, the volley) and always from behind
// Every key keeps the casket the same size; the dust and the shake of her landings are the game's own.
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { begin, playing, open as spent, pays, flight, landed } from '../_beats.js';
const IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const LINK = ['#232a40', '#3a4560', '#5d6c88', '#93a3b8', '#93a3b8'];   // chain: small bright links, not a cord
const SPARKS = ['#5d6c88', '#93a3b8', '#ffc23c', '#fff3a8'];
const SPIKE = ['rd_ironwidow_s_spike_0', 'rd_ironwidow_s_spike_1'];
const FREE = { idle: 1 };
// after either she stands agape: the door wide on its hinge, and it is a while before she has it shut (every blow goes in deep)
const AGAPE = [['spent', 'volley', 46, { f: 7, sfx: 'creak' }]];
// from a few paces off she rocks on her foot, and the whole casket goes up and comes down on the mark; the fall springs her door
const boom = (e, F) => { F.sfx('slam'); F.rune(e.x, e.y, 10, { w: 46 }); };
const PRESS = [['rock', 'ring', 34, { tell: 'heavy', face: 1 }], flight('press', 'hop', 3.6, { rise: 2, fall: 3, max: 2, hit: [-12, -30, 24, 32], in: (e, F) => { const f = F.floorAt(F.p.x, F.p.y - 20, F.p.y + 40); F.rune(F.p.x, f ?? e.y, 30, { w: 26 }); } }), landed('spent', 'volley', 54, { f: 7, shake: 5, snd: 'slam', in: boom })];
const gape = (e, F) => { rest(e, F); if (begin(e, F, AGAPE)) return; };
function go(e, F, state) { e.state = state; F.anim(e, state, state !== 'idle'); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const open = (e, F) => { const i = F.frame(e); return e.state === 'hurt' || (e.state === 'clamp' && i >= 1 && i <= 5) || (e.state === 'volley' && i >= 1 && i <= 9); };
export default {
  kind: 'ironwidow',
  cloth: [
    // a broken chain off the lug on her lower strap, its weight clear of the case; another down her side plate
    { at: 'chA', w: [2, 1, 3, 1], seg: 2, ramp: LINK, alt: LINK, bob: { r: 2, ramp: IRON }, layer: 'back', g: 0.6, drag: 0.8, windK: 0.4, behind: -9, hold: 12 },
    { at: 'chB', w: [2, 1, 3, 1, 3], seg: 2, ramp: LINK, alt: LINK, bob: { r: 1, ramp: LINK }, layer: 'front', g: 0.6, drag: 0.8, windK: 0.4, behind: -4, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.turn = 0; e.hopT = 0; e.rung = 0; e.fi = -1; },
  think(e, F) {
    if (playing(e, F)) { e.harmless = true; return; } if (e.state === 'idle' && e.anim !== 'idle') { F.anim(e, 'idle'); e.fi = -1; }
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i; e.harmless = s !== 'hop';   // iron: only her fall and her door hurt
    if (e.cd > 0) e.cd--; if (e.hopT > 0) e.hopT--;
    if (s === 'idle') {
      if (p.dead || !F.aware(e)) return;
      F.face(e); const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = Math.abs(dy) < 40;
      if (e.cd <= 0 && level && e.ground !== false) {
        if (e.turn % 3 === 1 && adx < 130 && F.seen(e) && begin(e, F, PRESS)) { e.turn++; e.cd = F.irnd(40, 70); e.offs = 0; return; }
        if (e.turn % 3 === 2 && adx < 54 && (e.offs = (e.offs || 0) + 1) < 5 && !F.wallAt(e.x - e.face * 30, e.y, 8, 40)) { go(e, F, 'hop'); e.leapt = 0; e.landed = 0; e.hopT = 4; e.off = 1; return; }   // two hops off from him: that is the spikes
        if (adx < 36 && F.engage(e, 'clamp')) { go(e, F, 'clamp'); e.leapt = 0; e.cd = F.irnd(60, 100) + 40; e.turn++; F.sfx('creak'); return; }
        if (e.turn % 3 === 2 && adx > 50 && adx < 170 && F.claimToken(e, 1, 150, 'ranged')) { go(e, F, 'volley'); e.cd = F.irnd(70, 110) + 50; e.turn++; F.sfx('creak'); return; }
      }
      if (adx > 24 && e.ground !== false && !e.hopT) { go(e, F, 'hop'); e.leapt = 0; e.landed = 0; e.hopT = 20; }
    } else if (s === 'hop') {
      if (i >= 1 && !e.leapt) { e.leapt = 1; F.jump(e, 2.6, e.face * (e.off ? -1.5 : 1.4)); if (!e.off && Math.abs(F.dx(e)) < 90) { const x = e.x + e.face * 30; F.rune(x, F.floorAt(x, e.y - 20, e.y + 30) ?? e.y, 22, { w: 20 }); } e.off = 0; }   // near him, each hop shows where the iron comes down
      if (e.leapt && e.ground && i >= 2 && !e.landed) { e.landed = 1; let t = 0; for (let k = 0; k < 4; k++) t += an.dur[k]; e.at = Math.max(e.at, t); F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x - 9, e.y); F.spawnFx('dust', e.x + 9, e.y); }
      if (!e.landed && i >= 4) { let t = 0; for (let k = 0; k < 3; k++) t += an.dur[k]; e.at = t; }   // (still in the air: the landing waits for the floor)
      if (F.done(e)) { if (e.turn % 3 === 2) e.cd = Math.min(e.cd, 10); rest(e, F, Math.max(e.cd, 8)); }
    } else if (s === 'clamp') {
      if (key && i === 2) F.telegraph(e, 'heavy', 18, { hold: false });
      if (i >= 4 && !e.leapt) { e.leapt = 1; F.jump(e, 2.2, e.face * 1.6); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && i === 6) { F.sfx('slam'); F.shake(3); F.spawnFx('dust', e.x - 10, e.y); F.spawnFx('dust', e.x + 12, e.y); }
      if (F.done(e)) { if (e.hd) rest(e, F); else gape(e, F); }   // she has shut it on nothing
    } else if (s === 'volley') {
      if (key && i === 3) F.telegraph(e, 'glint', 18, { hold: false });
      if (key && i === 5) { for (const [h, v] of [[-14, 4.2], [-26, 3.6], [-38, 4.8]]) F.shoot(e, { x: e.x + e.face * 14, y: e.y + h, vx: e.face * v, vy: 0, r: 4, parry: true, frames: SPIKE, dur: 4, life: 90, flip: e.face < 0, onEnd(q) { F.debris(q.x, q.y, 3, SPARKS); } }); F.sfx('shot'); }
      if (i >= 8) gape(e, F);
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 12));   // rung, or struck
  },
  hit(e, dmg, a, F) {
    const p = F.p, behind = (p.x - e.x) * e.face < 0;
    pays(e, F, dmg, a, 0.8); if (spent(e)) return true;
    if (!behind && !open(e, F) && a && a.cls !== 'heavy' && !a.quiet && ++e.rung >= 3 && (e.state === 'idle' || e.state === 'ring') && e.hp - dmg > 0) { e.rung = 0; F.sfx('clang'); F.shake(2); gape(e, F); return true; }   // three on the same lock and it gives
    if (!behind && !open(e, F) && !(a && (a.quiet || a.pierce))) {   // shut: it rings off her
      F.sfx('clang'); F.debris(e.x + e.face * 12, e.y - 28, 5, SPARKS); if (e.state === 'idle' && a && a.cls !== 'heavy') go(e, F, 'ring'); if (a && a.cls === 'heavy' && (e.state === 'idle' || e.state === 'ring')) gape(e, F); return false;
    }
    if (e.hp - dmg <= 0) return true;
    if (e.state === 'idle' || e.state === 'ring') go(e, F, 'hurt');
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.frame(e) === 5 && !e.fell) { e.fell = true; F.shake(5); F.sfx('slam'); for (const d of [2, 26, 52]) F.spawnFx('dust', e.x + e.face * d, e.y); F.debris(e.x + e.face * 44, e.y - 4, 5, SPARKS); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
