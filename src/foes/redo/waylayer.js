// The Waylayer, remade (painted by tools/art/foes/redo/rogues/waylayer.mjs). He runs at you bent low with his hand out.
//   attack  a clip round the ear in passing, and the hand has your purse: he is off with it, grinning back at you over his
//           shoulder. Bring him down before he is off the screen and it spills where he falls. Crouch under the clip, or
//           step back out of it
// and two things of his own:
//   strike  the coin. His arm run out at your face with a silver piece on the thumb, held; it comes at your eyes, and he
//           comes in under it on his knees and cracks you across the shins. One jump clears them both
//   duck    swung at he may drop flat with a hand clapped to his hood: a blow struck standing goes over him. One struck
//           crouching, or a heavy one, does not
// His body does no harm while he strikes or runs on past: only the clip and the crack across the shins do. And he keeps his
// coin while a Hedge-Knife's pair is coming: the two together are the one thing here with no way out
import { rogue, play, rest, wary, level, set, sgn } from './_rogues.js';
const COIN = set('waylayer', 'coin', 4);
// a tenth of the purse, at least a little, at most a fair haul
const haul = (gold) => Math.min(gold, Math.max(8, Math.min(120, Math.round(gold * 0.1))));
const off = (e, F) => { F.releaseToken(e); e.face = -sgn(F.dx(e)); play(e, F, 'flee'); e.fleeT = 0; };
const past = (e, n, face) => { e.away = n; e.past = 0; e.face = face; };   // n ticks of running on, no harm in him
const pair = (F) => F.G.enemies.some((q) => q.kind === 'hedgeknife' && q.state === 'volley' && !q.dying && F.frame(q) <= 5) || (F.G.foeShots || []).some((s) => s.pair && !s.stuck);
const B = {
  soft: (e) => e.state === 'attack' || e.state === 'strike' || e.away > 0,
  poise: 0.15, tell: { attack: [1, 'glint', 12, [-20, -57, 1, 1]], strike: [2, 'glint', 18, [20, -52, 1, 1]] }, stop: { strike: 27 },
  free(e, F) {
    if (e.loot) { off(e, F); return; }
    const adx = Math.abs(F.dx(e));
    if (wary(e, F, 0.55, 76)) { F.face(e); if (play(e, F, 'duck')) { e.gcd = F.irnd(150, 220); return; } }
    if (e.away > 0) {   // a miss: he does not stop, he is past you or away, and round again; and he never pulls up on top of you
      if (e.away > 1 || adx > 36 || ++e.past > 40) e.away--; if (e.state !== 'walk') play(e, F, 'walk');
      if (F.step(e, e.face * 2.3)) { if (adx < 30 && e.past < 40) { e.face = -e.face; e.past += 10; } else { e.away = 0; F.face(e); rest(e, F); e.wait = 20; } } else if (!e.away) { F.face(e); rest(e, F); e.wait = F.irnd(10, 30); } return;
    }
    F.face(e); if (e.wait > 0) { e.wait--; return; }
    if (level(e, F, 30, 20)) {
      if (adx > 50 && adx < 74 && e.ncd <= 0 && e.cd <= 0 && !pair(F) && play(e, F, 'strike')) { e.ncd = F.irnd(200, 320); e.cd = F.irnd(40, 70); return; }
      if (adx < 34) { if (e.cd <= 0) { if (play(e, F, 'attack')) e.cd = F.irnd(40, 70); return; } past(e, F.irnd(20, 34), -sgn(F.dx(e))); return; }
    }
    if (e.state !== 'walk') play(e, F, 'walk');
    if (F.step(e, e.face * 2.3)) { if (F.navStep(e, e.face * 2.3) !== 0) { rest(e, F); e.wait = 30; } }
  },
  attack(e, F) {
    if (e.hd && !e.loot) { const s = F.G.save, n = haul(s.gold); if (n > 0) { s.gold -= n; e.loot = n; F.number(e.x, e.y - 50, '-' + n, '#f7d564'); F.sfx('coin'); } }
    if (F.done(e)) { if (e.loot) off(e, F); else { rest(e, F); past(e, F.irnd(16, 26), sgn(F.dx(e))); } }
  },
  strike(e, F) { if (F.done(e)) { rest(e, F); past(e, F.irnd(20, 30), -sgn(F.dx(e))); } },
  duck(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 6)); },
  hurt(e, F) { if (F.done(e)) { if (e.loot) off(e, F); else rest(e, F); } },
  // off with it: at a wall he turns and dodges past; once well off the screen he is gone, and so is it
  flee(e, F) {
    e.fleeT++; if (e.ground) { const r = F.step(e, e.face * 2.5); if (r === 2) F.jump(e, 4.2, e.face * 2.5); else if (r) e.face = -e.face; }
    if (e.fleeT > 60 && !F.seen(e, 80)) { e.loot = 0; F.gone(e); }
  },
  each(e, F, s) { if (s === 'duck' && F.frame(e) <= 2) { e.low = true; const a = F.p.atk; e.untargetable = !!a && a.stance !== 'crouch' && a.cls !== 'heavy'; } },
  spill(e, F) { if (!e.loot) return; let n = e.loot; e.loot = 0; const G = F.G; while (n > 0) { const v = Math.min(n, Math.max(5, Math.ceil(n / 4))); n -= v; G.drops.push({ type: 'coin', x: e.x + F.rnd(-6, 6), y: e.y - 30, vx: F.rnd(-1.6, 1.6), vy: F.rnd(-4, -2.4), t: 0, rest: false, v }); } F.sfx('coin'); },
  ev(e, F, n, x, y) {
    if (n === 'coin') { F.shoot(e, { x, y, vx: e.face * 5, vy: 0, g: 0.012, r: 3, dmg: Math.max(1, Math.round(F.st(e).atk * 0.5)), stick: 40, parry: true, life: 90, draw: (ctx, s, sx, sy, K) => K.drawFrame(ctx, s, COIN[s.stuck ? 1 : (s.t >> 1) & 3], sx, sy, false, null) }); F.sfx('coin'); }
    else if (n === 'dash') { F.spawnFx('dust', e.x - e.face * 10, e.y); F.sfx('step'); }
    else if (n === 'whoop') F.sfx('swing'); else if (n === 'thud') { F.spawnFx('dust', e.x - e.face * 24, e.y); F.sfx('thud'); } else if (n === 'heels') F.sfx('step');
  },
};
export default rogue('waylayer', {}, B);
