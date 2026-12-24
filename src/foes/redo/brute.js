// The Manacled Brute (the Gaol), remade from scratch: painted by tools/art/foes/redo/gaol/brute.mjs. He keeps what he
// was: the biggest of the gaol: he lumbers in; close, both fists go up (held) and come down on the floor together;
// further off he lowers his head, paws, and charges until he is past or meets a wall. He adds:
//   whip   every third blow, at middle distance: both arms thrown back with the snapped chains out behind him (held),
//          then swept across the floor before him, the length of both chains. Jump it, or be inside his arms
//   guard  as he is struck at from the front he crosses his manacled forearms: the blow rings off the iron, and he
//          lunges out of it with both fists. From behind he is open; he cannot do it again for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { begin, playing, open, pays } from '../_beats.js';
const IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'], SACK = ['#12172c', '#1e263c', '#2e3a4b', '#415357', '#656d5d'];
const SPARKS = ['#5d6c88', '#93a3b8', '#ffc23c', '#fff3a8'];
const BARGE = [2, -40, 24, 38];   // head down: over him is the way
const FREE = { idle: 1, walk: 1 };
const DAZE = [['dazed', 'hurt', 74, { f: 1 }]], BLOWN = [['spent', 'idle', 40]];   // into a wall: his own chains round his ears; past his man: a while to turn all that about
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const links = (extra) => ({ w: [2, 2, 2, 2, 2, 2, 2], seg: 2, ramp: IRON, alt: IRON.map((c, i) => IRON[Math.min(4, i + 1)]), bands: 2, bob: { r: 2, ramp: IRON }, g: 0.36, drag: 0.9, hold: 12, when: (e) => e.state !== 'whip' || e.at < 10, ...extra });
export default {
  kind: 'brute',
  cloth: [
    links({ at: 'chF', layer: 'back' }), links({ at: 'chN', layer: 'front' }),
    { at: 'sackF', w: [5, 5, 4, 3], seg: 3, ramp: SACK.map((c, i) => SACK[Math.max(0, i - 1)]), layer: 'back', g: 0.3, drag: 0.86, hold: 12 },
    { at: 'sackN', w: [5, 5, 4, 4, 3], seg: 3, ramp: SACK, fringe: 2, layer: 'front', g: 0.3, drag: 0.86, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.turn = 0; e.pz = 0; e.gCd = 40; e.fi = -1; },
  think(e, F) {
    if (playing(e, F)) { e.harmless = true; return; } if (e.state === 'idle' && e.anim !== 'idle') { F.anim(e, 'idle'); e.fi = -1; }
    e.harmless = e.state === 'charge'; const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.cd > 0) e.cd--; if (e.gCd > 0) e.gCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const ad = Math.abs(F.dx(e));
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      F.face(e); const dy = F.dy(e);
      if (!e.gCd && p.atk && ad < 82 && Math.abs(dy) < 50 && (p.x - e.x) * e.face > 0) { F.releaseToken(e); go(e, F, 'guard'); e.gCd = 260; return; }   // his blade is coming: iron on iron
      if (e.cd <= 0 && Math.abs(dy) < 50 && e.turn % 3 === 2 && ad > 40 && ad < 84 && F.engage(e, 'swing')) { go(e, F, 'whip'); e.turn++; e.cd = F.irnd(50, 90) + 50; F.sfx('chainrun'); return; }
      if (e.cd <= 0 && ad < 46 && Math.abs(dy) < 50 && F.engage(e, 'slam')) { go(e, F, 'hammer'); e.turn++; e.cd = F.irnd(50, 90) + 40; F.sfx('groan'); return; }
      if (e.cd <= 0 && ad > 90 && ad < 220 && Math.abs(dy) < 24 && F.seen(e) && F.claimToken(e, 1, 200, 'melee')) { go(e, F, 'wind'); e.struck = false; F.sfx('groan'); e.wt = 0; F.telegraph(e, 'heavy', 36, { hold: false }); return; }
      if (ad > 36) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.5)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'hammer') {
      if (key && i === 3) F.telegraph(e, 'heavy', 20, { hold: false });
      if (key && i === 6) F.sfx('swingHeavy');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && i === 7) { F.shake(6); F.sfx('slam'); F.spawnFx('dust', e.x + e.face * 34, e.y - 2); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'wind') { if (i === 3 && ++e.wt < 14) { e.at--; if (e.wt % 5 === 0) F.spawnFx('dust', e.x - e.face * 14, e.y); } if (F.done(e)) { go(e, F, 'charge'); e.run = 0; F.sfx('swingHeavy'); } }
    else if (s === 'charge') {
      e.run++; const ok = F.walk(e, 3.2, false); if (!e.struck && F.strike(e, BARGE)) e.struck = true; if (e.run % 7 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y);
      if (!ok || e.run > 90 || e.struck || (Math.sign(F.dx(e)) !== e.face && ad > 30)) { const hit = e.struck; rest(e, F, F.irnd(40, 70)); if (!ok) { F.shake(5); F.sfx('thud'); begin(e, F, DAZE); } else if (!hit) begin(e, F, BLOWN); }
    } else if (s === 'whip') {
      if (key && i === 3) F.telegraph(e, 'heavy', 20, { hold: false });
      if (key && i === 6) F.sfx('swingHeavy');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && i === 7) F.sfx('clank');
      if (F.done(e)) rest(e, F);
    } else if (s === 'guard' || s === 'answer') {
      if (key && i === 2) { e.state = 'answer'; F.telegraph(e, 'glint', 26, { hold: false }); }   // the chains taken up again to answer with
      if (key && i === 6) { F.sfx('swing'); F.step(e, e.face * 8); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], Math.max(1, Math.round(F.st(e).atk * 0.6)))) e.hd = true;
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    pays(e, F, dmg, a); if (open(e)) return true; const up = e.state === 'guard' || e.state === 'answer';
    if (up && a && a.cls === 'heavy' && F.frame(e) <= 5 && e.hp - dmg > 0) { F.sfx('clang'); F.shake(3); F.releaseToken(e); e.tg = null; begin(e, F, DAZE); return true; }   // a heavy one beats it down
    if (up && !(a && (a.quiet || a.pierce))) { const fr = F.frame(e); if (fr <= 5 && (p.x - e.x) * e.face > 0) { F.sfx('clang'); F.shake(2); F.debris(e.x + e.face * 16, e.y - 52, 5, SPARKS); return false; } }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.state !== 'charge' && ((a && a.cls === 'heavy' && e.pz >= e.hpMax * 0.2) || e.pz >= e.hpMax * 0.3 * (busy ? 2 : 1))) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.frame(e) === 4 && !e.fell) { e.fell = true; F.shake(6); F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
