// The Bell-ringer (a new kind; painted by tools/art/foes/redo/bellringer/bellringer.mjs). A stout old man, stone deaf, with the peal of a
// shut tower on his back. He hurts nobody and never will. But every ring of his is a red one (src/toll.js), and whoever hears it comes at
// you a quarter faster, and rung twice a third: so it is him you go for, over the heads of the rest.
//   toll    both hands to the head of the ropes and held there (his glint, over the beam), then his whole weight on them. Struck
//           before the ropes come down, he drops them and there is no ring
//   run     you are near: he bundles the ropes to his chest and goes, along the floor and down off a ledge; far enough off he stops and rings
//   cower   nowhere left to go: down behind his hands. Leave him and he slips by you
//   falls   the rack comes down over him, and the great bell strikes once, gold: his own friends stand stock still
import { fresh, boxes } from './_lycans.js';

const EAR = 250, LAST = 200, NEAR = 92, SAFE = 176, DOOR = 80, BITS = ['#653c22', '#a8721c', '#f7d868', '#d9a633'], TIP = [16, -72];
const play = (e, F, anim, state = anim) => { e.state = state; e.st0 = e.t; e.seenF = -1; F.anim(e, anim, true); };
const since = (e) => e.t - (e.st0 || 0), sgn = (v) => Math.sign(v) || 1;
// who there is to hear him: up, awake, his own, and in earshot
const ears = (e, F) => F.G.enemies.some((q) => q !== e && q.kind !== 'bellringer' && !q.boss && !q.dead && !q.dying && !q.asleep && !q.untargetable && Math.hypot(q.x - e.x, q.y - e.y) < EAR);
const level = (e, F) => Math.abs(F.dy(e)) < 62;
const rest = (e, F, cd) => { play(e, F, 'idle'); e.vx = 0; if (cd !== undefined) e.cd = cd; };
function bolt(e, F, dir, n) { e.dir = dir; e.runT = n; e.stuck = 0; e.face = dir; play(e, F, 'run'); }
// is there anywhere to go that way: 40 px of it (and never into a doorway)
const way = (e, F, dir) => { for (const k of [16, 40]) { const x = e.x + dir * k; if (x < DOOR || x > F.G.rw - DOOR || F.solid(x, e.y - 24)) return false; } return true; };
function ring(e, F) { e.did = true; F.toll(e, e.x - e.face * 4, e.y - 58, 'rouse', EAR); F.shake(1); }

export default {
  kind: 'bellringer', name: 'Bell-ringer',
  fresh: { name: 'Bell-ringer', family: 'soldiery', areas: ['foundry', 'clock'], hp: 14, atk: 0, def: 0, xp: 18, gold: [6, 18], w: 9, h: 48, spawn: 'place', touch: 0, reel: 0, bleeds: false, gentle: true, turns: false },
  stats: { bits: BITS },
  init(e, F) { boxes(e, F); e.harmless = true; e.cd = F.irnd(26, 50); e.rung = 0; play(e, F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, s = e.state, dx = F.dx(e), d = Math.abs(dx), done = F.done(e); e.harmless = true; if (e.cd > 0) e.cd--;
    if (s === 'toll') {
      const i = fresh(e, F); if (i === 0) F.sfx('creak'); if (i === 1) F.telegraph(e, 'glint', 24, { hold: false, tip: TIP }); if (i === 2) ring(e, F); if (i === 4) F.sfx('clank');
      if (done) { e.rung++; rest(e, F, F.irnd(190, 250)); } return;
    }
    if (s === 'hurt') { if (Math.abs(e.kb) > 0.2) { F.step(e, e.kb); e.kb *= 0.82; } if (done) { if (level(e, F) && d < SAFE) flee(e, F); else rest(e, F, Math.max(e.cd, 30)); } return; }
    if (s === 'turn') { if (done) { e.face = -e.face; rest(e, F); } return; }
    if (s === 'run') {
      if (e.t % 9 === 0) F.sfx('clank'); if (e.t % 12 === 0 && e.ground) F.spawnFx('dust', e.x - e.dir * 8, e.y);
      const r = F.navStep(e, e.dir * 1.5, { mayDrop: true, drop: false }); if (e.mv) return; e.stuck = r || e.x < DOOR || e.x > F.G.rw - DOOR ? e.stuck + 1 : 0;
      if (e.stuck > 5) { if (d < NEAR + 20 && level(e, F)) cower(e, F); else { F.face(e); rest(e, F, Math.min(e.cd, 20)); } return; }
      if (--e.runT <= 0 || (since(e) > 24 && (d > SAFE || !level(e, F)))) { F.face(e); rest(e, F, Math.min(e.cd, 24)); } return;
    }
    if (s === 'cower') { if (--e.cowT > 0) return; if (d > NEAR || !level(e, F) || p.dead) { rest(e, F, 20); return; } bolt(e, F, way(e, F, -sgn(dx)) ? -sgn(dx) : sgn(dx), 90); e.slip = 1; return; }
    // at rest: he looks at you, and either goes or rings
    if (p.dead || !F.seen(e, 30) || !F.aware(e)) { if (e.anim !== 'idle') rest(e, F); return; }
    if (level(e, F) && d < NEAR) { flee(e, F); return; }
    if (dx * e.face < -10) { play(e, F, 'turn'); return; }
    if (e.cd <= 0) { if (ears(e, F)) play(e, F, 'toll'); else e.cd = 30; }
  },
  hit(e, dmg, a, F) {
    if (!a || a.quiet || e.hp - dmg <= 0) return true; F.sfx('clank'); const early = e.state === 'toll' && F.frame(e) < 2;
    if (e.state === 'cower' || (e.state === 'toll' && !early)) return true; e.tg = null; e.kb = (Math.sign(e.x - F.p.x) || -e.face) * (a.cls === 'heavy' ? 3 : 1.8); if (early) e.cd = F.irnd(80, 120); play(e, F, 'hurt'); return true;
  },
  die(e, F) { F.anim(e, 'death', true); e.state = 'death'; e.vx = 0; e.seenF = -1; e.harmless = true; return true; },
  dieThink(e, F) { const i = fresh(e, F); if (i === 1) F.sfx('clank'); if (i === 3) { F.sfx('thud'); F.shake(3); F.toll(e, e.x + e.face * 14, e.y - 30, 'stun', LAST); F.debris(e.x + e.face * 16, e.y - 16, 6, BITS); } if (F.done(e)) F.gone(e); },
};
// off away from you; with a wall at his back he gets down behind his hands
function flee(e, F) { const dir = -sgn(F.dx(e)); if (way(e, F, dir)) return bolt(e, F, dir, F.irnd(70, 110)); cower(e, F); }
function cower(e, F) { F.face(e); e.vx = 0; e.cowT = F.irnd(56, 84); play(e, F, 'cower'); }
