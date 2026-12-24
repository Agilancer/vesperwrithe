// The Cutpurse, remade (painted by tools/art/foes/redo/thieves/snatcher.mjs). In fast, a hand at your purse, and off with it:
// cut him down and it comes back.
//   flee    your purse held out before him, and a coin off it now and then for you to follow
//   attack  "look over there": the far hand points, the near one is drawn back; then it is in your purse. Step back out of it, or jump
// and two things of his own:
//   hurl    his arm wound up high behind his head with grit running out of the fist, held: a handful of the road in your eyes. It
//           stings and you check your step, no more. It goes by over a man on one knee, and it does not carry far
//   tumble  swung at, he may go over on his hands, under the blade and up behind you. A blow struck crouching, or a heavy one, finds him
import { thief, play, rest, close, level, swungAt, clear, pace, sgn, set } from './_thieves.js';
const go = (e, F) => { e.face = -sgn(F.dx(e)); e.bump = 0; e.spill = 14; play(e, F, 'flee'); };
const off = (e, F) => { if (!e.hopped) { e.hopped = 1; if (F.disengage(e, false)) { e.mv.after = () => go(e, F); return; } } go(e, F); };   // he has it: one hop clear of you, round on his heel, and gone
const SWAG = set('snatcher', 'purse', 1), COIN = set('snatcher', 'coin', 3);
const GRIT = set('snatcher', 'grit', 4);
export default thief('snatcher', {
  poise: 0, init(e) { e.gcd = 0; },
  free(e, F) {
    const adx = Math.abs(F.dx(e));
    if (e.loot) { off(e, F); return; }
    if (swungAt(e, F, e.rolled ? 0.5 : 1, 62)) { const s = sgn(F.dx(e)), by = adx + 34; e.face = clear(e, F, s * by) ? s : -s; if (e.face === s || clear(e, F, -s * 50)) { play(e, F, 'tumble'); e.rolled = 1; e.by = e.face === s ? F.clamp(by / 49, 0.9, 2) : 1.1; e.gcd = F.irnd(170, 260); F.sfx('dash'); return; } F.face(e); }
    if (e.ncd <= 0 && e.cd <= 0 && adx > 38 && adx < 74 && level(e, F, 20, 16) && F.p.onGround) { F.face(e); if (play(e, F, 'hurl')) { e.ncd = F.irnd(240, 380); e.cd = F.irnd(20, 40); return; } }
    if (close(e, F, 18)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 30) && adx < 34 && play(e, F, 'attack')) e.cd = F.irnd(40, 70);
  },
  caught(e, F) {
    if (e.anim !== 'attack') return; const s = F.G.save, k = Math.min(s.gold, F.irnd(6, 14) * (1 + (e.lv || 0))); if (!k) return;
    e.hopped = 0; s.gold -= k; e.loot = (e.loot || 0) + k; F.number(F.p.x, F.p.y - 70, '-' + k, '#ffd84a'); F.sfx('coin');
  },
  attack(e, F) { if (e.loot && F.frame(e) >= 5) { off(e, F); return; } if (F.done(e)) { if (e.loot) off(e, F); else rest(e, F); } },
  tumble(e, F) { if (F.done(e)) { e.by = 0; F.face(e); rest(e, F, Math.min(e.cd, 10)); } },
  low: (e, F) => e.state === 'tumble' && F.frame(e) <= 4,
  // a coin gets away from him every so often: a thing to see and to follow, and no gold of yours (all he took comes back with him)
  each(e, F) {
    const C = e.coins || (e.coins = []); if (e.state === 'flee' && e.loot && --e.spill <= 0) { e.spill = F.irnd(16, 20); const x = e.x + e.face * 25, y = e.y - 24; C.push({ x, y, vx: e.face * 0.5, vy: -0.6, t: 0, f: F.floorAt(x, y, y + 160) }); }
    for (const c of C) { c.t++; if (c.on) continue; c.vy += 0.22; c.x += c.vx; c.y += c.vy; if (c.f !== null && c.y >= c.f) { c.y = c.f; if (c.vy > 1.4 && !c.b) { c.b = 1; c.vy *= -0.4; } else { c.on = 1; c.t = 0; } } } if (C.length && C[0].t > 60) C.shift();
  },
  draw(ctx, e, sx, sy, F) {
    for (const c of e.coins || []) F.drawFrame(ctx, e, COIN[c.on ? 2 : (c.t >> 1) & 1], sx + Math.round(c.x - e.x), sy + Math.round(c.y - e.y), false, null);
    if (!e.loot || e.dying) return; const an = F.an(e), h = an && an.hand && an.hand[F.frame(e)]; if (h && !(e.anim === 'attack' && F.frame(e) < 3)) F.drawFrame(ctx, e, SWAG[0], sx + e.face * (h[0] + 3), sy + h[1] + 3, e.face < 0);
  },
  flee(e, F) { if (pace(e, F)) { e.face = -e.face; e.bump = 0; } },   // he runs till he is off and away, gold and all
  die(e, F) { if (e.loot) { F.G.save.gold += e.loot; F.number(e.x, e.y - 60, '+' + e.loot, '#ffd84a'); F.sfx('coin'); e.loot = 0; } },
  ev(e, F, n, x, y) {
    if (n === 'grit') { F.shoot(e, { x, y, vx: e.face * 3.6, vy: 0.1, g: 0.012, r: 5, dmg: Math.max(1, Math.round(F.st(e).atk * 0.5)), life: 15, draw: (ctx, s, sx, sy, K) => K.drawFrame(ctx, s, GRIT[Math.min(3, s.t >> 2)], sx, sy, s.vx < 0, null) }); F.sfx('swing'); return true; }
    if (n === 'spill') { F.sfx('coin'); return true; }
    return n === 'swish';
  },
});
