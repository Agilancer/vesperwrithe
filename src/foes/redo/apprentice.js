// The Apprentice (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/apprentice.mjs. He keeps
// what he was: small, the weakest of the Coven and skittish: he holds well off, throws a spark, and runs when he is
// crowded. His spells go a little wrong: a mote that wobbles its way over, a fizzle, then one that flies true. He adds:
//   backfire  every third spell: the wand sputters, he holds it off at arm's length and leans away (held), and it goes
//             off: it sits him down, and a wild bolt goes ricocheting about the room. Watch its bounces or cut it down;
//             he is on his seat a second after
//   hide      as he is struck at he goes down in a ball under his own hat with a wobbling ward over him: it turns one
//             blow and pops, and tumbles him. Left alone it lasts under a second. He cannot do it again for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const ROBE = ['#151435', '#292455', '#453a74', '#675790', '#8b83ac'], LINEN = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'], STAR = ['#4e360c', '#7c5a14', '#a8841e', '#d4b23a', '#f4dc70'];
const BITS = ['#a8841e', '#f4dc70', '#ffc23c', '#fff3a8'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_apprentice_s_${s}_${i}`), MOTE = names('mote', 2), SPARK = names('spark', 2), WILD = names('wild', 3);
const FREE = { idle: 1, walk: 1, back: 1, flee: 1 };
function go(e, F, state, clip = state) { e.state = state; F.anim(e, clip, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [22, -36]; return [e.x + e.face * q[0], e.y + q[1]]; };
function wildRun(s, F) {
  if (F.solid(s.x + s.vx * 2, s.y)) { s.vx = -s.vx; s.n++; } if (F.solid(s.x, s.y + s.vy * 2)) { s.vy = -s.vy; s.n++; }
  if (s.n > 6) s.dead = true; else if (s.t % 5 === 0) F.debris(s.x, s.y, 1, BITS);
}
export default {
  kind: 'apprentice',
  stats: { bits: ['#292455', '#675790', '#d4b23a', '#ceddeb'] },
  cloth: [
    // the hat's tip with its bobble, the hem he keeps treading on, a scroll come unrolled
    { at: 'hat', w: [3, 3, 2, 2, 2], seg: 3, ramp: ROBE, bob: { r: 2, ramp: STAR }, layer: 'front', g: 0.22, drag: 0.88, hold: 20 },
    { at: 'hem', w: [5, 5, 4, 4, 3], seg: 3, ramp: ROBE, alt: STAR, hem: 1, layer: 'back', g: 0.34, drag: 0.84, behind: -6, hold: 14 },
    { at: 'sleeve', w: [4, 4, 3, 3], seg: 3, ramp: ROBE.map((c, i) => ROBE[Math.max(0, i - 1)]), layer: 'back', g: 0.3, drag: 0.86, hold: 14 },
    { at: 'scroll', w: [3, 3, 3, 3, 3, 3], seg: 3, ramp: LINEN, alt: ROBE, bands: 3, layer: 'back', g: 0.2, drag: 0.88, behind: -3, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = Math.round(F.irnd(24, 96) * 0.8); e.turn = 0; e.pat = 0; e.pz = 0; e.kb = 0; e.hideCd = 30; e.dg = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, G = F.G, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.hideCd > 0) e.hideCd--; if (e.dg > 0) e.dg--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (s === 'flee') { if (--e.fleeT <= 0 || F.step(e, e.face * 0.9)) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } return; }
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.hideCd && p.atk && adx < 78 && Math.abs(dy) < 50) { F.releaseToken(e); F.face(e); go(e, F, 'hide'); e.hideCd = 300; e.popped = false; F.sfx('squeal'); return; }   // his blade is coming: under the hat
      if (adx < 50 && !e.dg) { e.dg = 80; e.face = p.x < e.x ? 1 : -1; e.fleeT = 40; go(e, F, 'flee', 'walk'); return; }   // crowded: he runs
      if (adx > 180) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.9)) rest(e, F); return; }
      if (adx < 90 && e.cd > 16) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.9)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || dy < -90 || dy > 60) return;
      if (G.tick - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(8, 16); return; }
      const bang = e.turn % 3 === 2;
      if (bang ? F.claimToken(e, 1, 150, 'ranged') : F.engage(e, 'cast')) { go(e, F, bang ? 'backfire' : 'cast'); e.turn++; G.covenAt = G.tick; G.covenBy = e; e.cd = Math.round(F.irnd(70, 110) * 0.8); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 14, { hold: false });
      if (key && i === 6) {
        const [x, y] = muzzle(e, F, 6), a = Math.atan2(p.y - 30 - y, p.x - x), k = e.pat; e.pat = (e.pat + 1) % 3;
        if (k === 1) { F.debris(x, y, 5, BITS); F.sfx('hiss'); }   // a fizzle
        else if (k === 0) { F.shoot(e, { x, y, vx: Math.cos(a) * 1.8, vy: Math.sin(a) * 1.8, bx: Math.cos(a) * 1.8, by: Math.sin(a) * 1.8, r: 3, parry: true, frames: MOTE, dur: 4, life: 170, think(h) { h.vx = h.bx - Math.sin(a) * Math.sin(h.t * 0.2) * 1.5; h.vy = h.by + Math.cos(a) * Math.sin(h.t * 0.2) * 1.5; } }); F.sfx('tick'); }   // a mote that wobbles
        else { F.shoot(e, { x, y, vx: Math.cos(a) * 3, vy: Math.sin(a) * 3, r: 3, parry: true, frames: SPARK, dur: 3, life: 100, flip: Math.cos(a) < 0 }); F.sfx('cast'); }   // one that works
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'backfire') {
      if (i < 3) F.face(e);
      if (key && i === 3) F.telegraph(e, 'heavy', 20, { hold: false });
      if (key && i === 5) { const [x, y] = muzzle(e, F, 5); F.shoot(e, { x, y, vx: e.face * 2.7, vy: -2.5, n: 0, r: 4, ghost: true, parry: true, frames: WILD, dur: 3, life: 220, think: wildRun, onEnd(h) { F.debris(h.x, h.y, 5, BITS); } }); e.kb = -e.face * 3.4; F.sfx('shot'); F.shake(2); F.debris(x, y, 6, BITS); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'hide') {
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const tumble = () => { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 2.4; e.cd = Math.max(e.cd, 14); };
    if (e.state === 'hide' && !e.popped && !(a && (a.quiet || a.pierce))) { const fr = F.frame(e); if (fr >= 1 && fr <= 6) { e.popped = true; F.sfx('clang'); F.debris(e.x, e.y - 24, 8, BITS); tumble(); return false; } }   // the ward turns it, and pops
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt', seated = e.state === 'backfire' && F.frame(e) >= 6;
    if (seated || (a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.1 * (busy ? 2 : 1)) tumble();
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
