// The Pilloried Wretch (the Gaol), remade from scratch: painted by tools/art/foes/redo/gaol/pillory.mjs. He keeps what
// he was: he stumbles about bent double under the board; level with him and some way off, he puts his head down, paws
// the floor (held), and runs at him, and does not stop until he is past or meets a wall; then he reels. He adds:
//   flail  when he is close or behind him: he stamps a foot out and heaves upright, the board cocked back over his
//          shoulder (held); it comes down before him, and as he straightens its other end goes round behind. Stand off
//          the length of the board until it has gone round; then his knees go and he hangs from it
//   board  his defence is the oak: blows from the front crack off it (and he does not flinch). Strike him from
//          behind, or while he reels after a charge or a swing
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const RAG = ['#402531', '#644040', '#8b644d', '#b38f5f', '#d8b77d'], LINK = ['#232a40', '#3a4560', '#5d6c88', '#93a3b8', '#93a3b8'], HAIR = ['#22121f', '#22121f', '#402531', '#644040', '#8b644d'];
const CHIPS = ['#45271a', '#653c22', '#8a5a30', '#b3824a'];
const RAM = [4, -40, 18, 36];
const FREE = { idle: 1, walk: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
export default {
  kind: 'pillory',
  cloth: [
    // the broken chain off the board's foot, his matted hair, the rag's tail
    { at: 'chain', w: [2, 1, 3, 1, 3, 1, 2], seg: 2, ramp: LINK, layer: 'front', g: 0.5, drag: 0.84, windK: 0.4, hold: 12 },
    { at: 'hair', w: [4, 4, 3, 3, 2], seg: 2, ramp: HAIR, fringe: 2, layer: 'front', g: 0.26, drag: 0.86, hold: 12 },
    { at: 'rag', w: [4, 4, 3, 3], seg: 3, ramp: RAG, fringe: 2, layer: 'back', g: 0.3, drag: 0.86, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 40; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--;
    const ad = Math.abs(F.dx(e));
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const level = Math.abs(F.dy(e)) < 20;
      if (e.cd2 <= 0 && ad < 40 && level && F.engage(e, 'swing')) { F.face(e); go(e, F, 'flail'); e.cd2 = F.irnd(120, 170); return; }
      F.face(e);
      if (e.cd <= 0 && ad > 60 && ad < 220 && level && F.seen(e) && F.claimToken(e, 1, 200, 'melee')) { go(e, F, 'wind'); e.struck = false; F.sfx('groan'); F.telegraph(e, 'heavy', 20, { hold: false }); return; }
      if (ad > 24) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.5)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'wind') { if (F.done(e)) { go(e, F, 'charge'); e.run = 0; F.sfx('swingHeavy'); } }
    else if (s === 'charge') {
      e.run++; const ok = F.walk(e, 2.8, false); if (!e.struck && F.strike(e, RAM)) e.struck = true; if (e.run % 8 === 0) F.spawnFx('dust', e.x - e.face * 8, e.y);
      if (!ok || e.run > 120 || (e.struck && e.run > 20) || (Math.sign(F.dx(e)) !== e.face && ad > 40)) { go(e, F, 'stagger'); if (!ok) { F.shake(3); F.sfx('thud'); F.debris(e.x + e.face * 14, e.y - 24, 4, CHIPS); } }
    } else if (s === 'stagger') { if (F.done(e)) rest(e, F, F.irnd(50, 90)); }
    else if (s === 'flail') {
      if (key && i === 2) F.telegraph(e, 'heavy', 16, { hold: false });
      if (key && (i === 4 || i === 6)) { e.hd = false; F.sfx('swingHeavy'); }
      if (an.hit && an.hit[i] && !e.hd) { if (F.strike(e, an.hit[i])) e.hd = true; }
      if (F.done(e)) { go(e, F, 'stagger'); }
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p, front = (p.x - e.x) * e.face > 0, open = e.state === 'stagger' || e.state === 'hurt';
    if (front && !open && !(a && (a.quiet || a.pierce))) { F.sfx('knock'); F.debris(e.x + e.face * 14, e.y - 26, 4, CHIPS); return false; }   // cracked off the oak
    if (e.hp - dmg <= 0) return true;
    if (FREE[e.state] || open) { F.releaseToken(e); go(e, F, 'hurt'); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.frame(e) === 5 && !e.fell) { e.fell = true; F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
