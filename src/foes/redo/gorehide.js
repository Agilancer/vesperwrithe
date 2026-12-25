// The Gorehide, remade (painted by tools/art/foes/redo/lycans/gorehide.mjs). The big red werewolf in the harness, one of the three Vargan
// calls out of the dark. What he always did he does still: his first word to you is the frenzy (a hand across, a hand up from the floor,
// then both of them down: heavy), and after it he snaps, cuts, claws up at a man who goes over him, springs, and runs you down on all
// fours; at half his life he roars and is quicker for it. And two things of his own, both of them the harness's:
//   haul   he sets his shoulder as he was made to before a load, and goes, flat out, straight on. He cannot turn and will not stop at you:
//          jump him, or step back from it. If there is a wall behind you it stops him for you, and he sits down and sees stars
//   goad   arms down, chest out: go on, hit me. He does not start back from a light blade, and the second one he gets he pays for with the
//          frenzy. Leave him be and it passes. A heavy blow, fire, silver, or one from behind, takes the breath out of him
import { go, since, pose, rest, level, near, fresh, blow, through, hears, boxes, planted, drawTurning, footsies, toward, falling, offPerch } from './_lycans.js';

const tok = (e, F) => F.claimToken(e, 1, 140);
const halt = (e, F) => { go(e, F, 'halt', 'skid'); e.at = 6; };
const busy = (e, F) => { e.cd = Math.max(e.cd, F.irnd(14, 26)); if (e.anim === 'run') return halt(e, F); footsies(e, F, 58, 108, 0.8) || pose(e, F, 'idle'); };
const flying = (e) => { e.at = (e.vy < -1.4 ? 0 : e.vy < 0.9 ? 1 : e.vy < 3 ? 2 : 3) * 6; };
const cool = (e, n) => Math.round(e.rage ? n * 0.6 : n);
const done = (e, F, cd) => { rest(e, F, cd); F.releaseToken(e); };   // his turn is over: another may have it
const pierces = (e, a, F) => through(e, a, F) || (a && a.el === 'holy');
const goading = (e) => e.state === 'goad';
const heavy = (e, F, n, tip) => F.telegraph(e, 'heavy', n, { hold: false, tip, socket: true });
function frenzy(e, F) { F.face(e); go(e, F, 'frenzy'); e.frenT = F.G.tick + F.irnd(210, 320); heavy(e, F, 22, [-56, -104, 10, 10]); F.sfx('groan'); }
function haul(e, F) { F.face(e); go(e, F, 'set'); e.haulT = F.G.tick + F.irnd(260, 400); heavy(e, F, 26, [30, -50, 10, 10]); F.sfx('rattle'); }
function goad(e, F) { F.face(e); go(e, F, 'goad', 'goadin'); F.sfx('rattle'); e.goadT = F.irnd(56, 80); e.guardCd = e.goadT + F.irnd(200, 300); e.stung = 0; }
function roar(e, F) { F.face(e); go(e, F, 'howl'); }

const DO = {
  perch(e, F) {
    e.noNav = true; F.face(e); if (e.anim !== 'lurk') F.anim(e, 'lurk', true); const dx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (!F.p.dead && dy > 40 && dy < 300 && dx < (e.perch.range || 64)) { e.perch = null; e.noNav = false; e.y += 4; e.ground = false; e.vy = 0.5; e.vx = e.face * F.clamp(dx / 30, 0.4, 2); go(e, F, 'air'); F.sfx('jump'); }
  },
  // out of a run he sits back on his heels before he is anything else
  halt(e, F) { if (F.frame(e) < 2) F.walk(e, 1); if (F.done(e)) rest(e, F); },
  attack(e, F) { if (F.frame(e) < 2) F.face(e); blow(e, F); const n = fresh(e, F); if (n === 3) F.sfx('swing'); if (F.frame(e) === 3) F.walk(e, 1.6); if (F.done(e)) done(e, F, cool(e, 34)); },
  bite(e, F) { if (F.frame(e) < 1) F.face(e); blow(e, F, Math.ceil(F.st(e).atk * 0.9)); const n = fresh(e, F); if (n === 2) F.sfx('swing'); if (F.frame(e) === 2) F.walk(e, 2.4); if (F.done(e)) done(e, F, cool(e, 30)); },
  upclaw(e, F) { if (F.frame(e) < 1) F.face(e); blow(e, F); if (fresh(e, F) === 2) F.sfx('swing'); if (F.done(e)) done(e, F, cool(e, 34)); },
  // three cuts, each its own; he turns to you before the third (a man who has got past him is out of the second), and after the third he is on his hands for a long breath
  frenzy(e, F) {
    const i = F.frame(e), n = fresh(e, F); e.hyper = 3; if (i < 2) F.face(e);
    if (n === 8) F.face(e); if (n === 5) F.telegraph(e, 'glint', 12, { hold: false, tip: [-52, -66, 12, 12], socket: true }); if (n === 3 || n === 6 || n === 10) { e.hd = false; F.sfx(n === 10 ? 'swingHeavy' : 'swing'); }
    if (n === 9) { heavy(e, F, 12, [0, -140, 10, 10]); if (e.rage) F.trail(e, 10); } if (n === 11) { F.sfx('slam'); F.sfx('rattle'); F.shake(4); for (const x of [58, 78]) F.spawnFx('dust', e.x + e.face * x, e.y); }
    if (i === 3 || i === 5 || i === 6 || i === 10) F.walk(e, i === 5 ? 0.8 : i === 10 ? 1.5 : 2.2);
    blow(e, F, i >= 10 ? Math.ceil(F.st(e).atk * 1.35) : i === 6 ? Math.ceil(F.st(e).atk * 0.8) : undefined);
    if (F.done(e)) done(e, F, cool(e, 50));
  },
  set(e, F) {
    e.hyper = 3; if (F.frame(e) < 2) F.face(e); const n = fresh(e, F); if (n === 1 || n === 3) { F.sfx('land'); F.spawnFx('dust', e.x - e.face * 34, e.y); }
    if (F.done(e)) { go(e, F, 'charge'); e.ranFrom = e.x; e.noNav = true; F.sfx('dash'); F.trail(e, 12); }
  },
  charge(e, F) {
    e.hyper = 3; if (Math.abs(F.dx(e)) < 60) blow(e, F, Math.ceil(F.st(e).atk * 1.2)); const n = fresh(e, F); if (n === 0 || n === 4) F.spawnFx('dust', e.x - e.face * 20, e.y);
    const x = e.x, on = F.walk(e, 4.2), past = (e.x - F.p.x) * e.face;
    if (!on && Math.abs(e.x - x) < 0.5) {
      e.noNav = false;
      if (F.wallAt(e.x + e.face * 8, e.y, F.st(e).w, 60)) { go(e, F, 'daze'); e.dazeT = e.rage ? 64 : 84; F.sfx('slam'); F.sfx('thud'); F.shake(6); F.spawnFx('dust', e.x + e.face * 26, e.y); F.releaseToken(e); return; }
      return go(e, F, 'skid');
    }
    if (since(e) > 58 || past > 74) { e.noNav = false; go(e, F, 'skid'); F.sfx('land'); }
  },
  skid(e, F) { const i = F.frame(e); if (i < 2) F.walk(e, i ? 0.5 : 1.8); if (fresh(e, F) === 0) F.spawnFx('dust', e.x + e.face * 20, e.y); if (F.done(e)) done(e, F, cool(e, 40)); },
  daze(e, F) { e.harmless = true; if (since(e) >= e.dazeT) rest(e, F, 24); },
  crouch(e, F) { if (F.done(e)) { F.face(e); F.jump(e, 5, e.face * F.clamp((Math.abs(F.dx(e)) - 16) / 40, 0.9, 4)); go(e, F, 'air'); F.sfx('jump'); } },
  air(e, F) { flying(e); if (e.vy > 0) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); e.after = cool(e, 46); F.sfx('land'); F.sfx('rattle'); F.spawnFx('dust', e.x, e.y); } },
  land(e, F) { if (F.done(e)) done(e, F, Math.max(e.cd, e.after || 40)); },
  howl(e, F) { if (fresh(e, F) === 2) { F.sfx('groan'); F.shake(3); } if (F.done(e)) rest(e, F, e.rage ? 6 : 14); },
  goad(e, F) {
    e.hyper = 3; e.harmless = true; const a = e.anim;
    if (a === 'goadhit') { if (!F.done(e)) return; if (e.stung >= 2 && near(e, F, 120, 40)) { F.claimToken(e, 1, 140); return frenzy(e, F); } F.anim(e, 'goad', true); }
    else if (a === 'goadin') { if (F.done(e)) F.anim(e, 'goad', true); } else if (since(e) >= e.goadT) rest(e, F, 16);
  },
  hurt(e, F) { if (!F.done(e) && since(e) <= 30) return; rest(e, F); if (!(e.guardCd > 0) && near(e, F, 90, 30) && F.rnd() < 0.4) goad(e, F); },
};
// room enough between him and the man, and floor all the way, for the haul to be a haul
const clear = (e, F, d) => { for (let x = 20; x <= d; x += 16) if (F.wallAt(e.x + e.face * x, e.y, 6, 50) || F.floorAt(e.x + e.face * x, e.y - 6, e.y + 8) === null) return false; return true; };
function hunt(e, F) {
  const now = F.pressed(e), dx = Math.abs(F.dx(e)), g = e.ground, T = F.G.tick;
  if (g && !e.howled && F.seen(e, -20) && level(e, F, 60)) { e.howled = true; if (!now && dx > 110) return roar(e, F); }
  if (g && !e.rage && e.hp < e.hpMax * 0.5) { e.rage = true; e.frenT = 0; return roar(e, F); }
  if (g && e.cd <= 12 && F.dy(e) < -36 && dx < 60 && tok(e, F)) { F.face(e); F.telegraph(e, 'glint', 12, { hold: false, tip: [-52, -66, 12, 12], socket: true }); return go(e, F, 'upclaw'); }   // he jumps over its head
  if (g && !now && hears(e, F, 84, 0.4)) return goad(e, F);
  if (e.cd <= 0 && g && near(e, F, now ? 78 : 66, 34)) {
    if (!tok(e, F)) return busy(e, F); if (!(e.frenT > T)) return frenzy(e, F);
    F.face(e); const bite = dx < 52 && F.rnd() < 0.5; F.telegraph(e, 'glint', bite ? 14 : 20, { hold: false, tip: bite ? [34, -58, 12, 12] : [-56, -104, 12, 12], socket: true }); return go(e, F, bite ? 'bite' : 'attack');
  }
  if (e.cd <= 0 && g && dx >= 66 && dx < 200 && level(e, F, 40) && F.seen(e)) {
    const run = dx > 96 && level(e, F, 14) && !(e.haulT > T) && clear(e, F, dx); F.face(e);
    if (run || dx < 160) {
      if (!tok(e, F)) return busy(e, F); if (run) return haul(e, F);
      F.telegraph(e, 'glint', 16, { hold: false, tip: [24, -50, 12, 12] }); return go(e, F, 'crouch');
    }
  }
  if (e.anim === 'run' && g && !e.mv && dx < 100) return halt(e, F);
  if (e.cd > 0 && g && e.anim !== 'run' && dx < 130 && level(e, F, 50) && footsies(e, F, 58, 108, 0.8)) return;
  if (dx > (e.anim === 'run' ? 100 : 146)) toward(e, F, e.rage ? 3.2 : 2.8, 34, 'run'); else toward(e, F, 0.86, e.cd > 0 && level(e, F, 40) ? 76 : 40);
}
function brain(e, F) {
  if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; e.harmless = false; e.straight = e.state === 'charge'; if (e.state !== 'charge' && !e.perch) e.noNav = false;   // (the haul goes through his own pack, not over it)
  if (e.perch) DO.perch(e, F); else if (DO[e.state]) DO[e.state](e, F); else hunt(e, F);
}
const TURN = drawTurning('gorehide'), GOLD = ['#b8782c', '#f0d87a', '#fffbe6'];
// what he sees, sat there: three stars going round over his ears, the ones behind him dim
function stars(ctx, e, sx, sy, F) {
  const an = F.an(e), b = an && an.body && an.body[F.frame(e)]; if (!b) return; const x = Math.round(sx + e.face * (b[0] + b[2] - 8)), y = Math.round(sy + b[1] - 12);
  for (let i = 0; i < 3; i++) { const a = F.G.tick * 0.11 + (i * Math.PI * 2) / 3, X = x + Math.round(Math.cos(a) * 13), Y = y + Math.round(Math.sin(a) * 4), back = Math.sin(a) < 0; ctx.fillStyle = GOLD[back ? 0 : 1]; ctx.fillRect(X - 1, Y, 3, 1); ctx.fillRect(X, Y - 1, 1, 3); if (!back) { ctx.fillStyle = GOLD[2]; ctx.fillRect(X, Y, 1, 1); } }
}
export default {
  kind: 'gorehide', stats: { w: 15, h: 82, stride: 0 },
  init(e, F) { e.esc = Infinity; e.cd = Math.round(F.rnd(20, 50)); boxes(e, F); go(e, F, 'idle'); },
  think(e, F) { if (F.an(e)) planted(e, F, brain); },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0 || (a && a.quiet)) return;
    if (goading(e)) { if (!pierces(e, a, F)) { if (e.anim !== 'goadin' && !(a && (a.echo || a.soft))) e.stung++; F.sfx('groan'); if (e.anim !== 'goadhit') F.anim(e, 'goadhit', true); return; } e.guardCd = 300; e.tg = null; F.releaseToken(e); return go(e, F, 'hurt'); }
    if (e.state === 'daze' || !e.ground || /^(set|charge|frenzy)$/.test(e.state)) return;   // sat down he takes it as it comes; begun, he is not put off
    if (!(a && a.cls === 'heavy') && (e.flT || 0) > F.G.tick) return; e.flT = F.G.tick + 44;
    e.tg = null; offPerch(e); F.releaseToken(e); go(e, F, 'hurt');
  },
  staggered(e, F, on) { e.dazeT = 0; e.straight = e.noNav = false; if (on) { offPerch(e); F.anim(e, 'daze', true); } else rest(e, F, 40); },   // his guard broken, he sits down
  die(e, F) { F.releaseToken(e); go(e, F, 'death'); e.vx = 0; e.noNav = false; e.harmless = true; return true; },
  dieThink(e, F) { const i = fresh(e, F); if (i === 2) F.sfx('rattle'); if (i === 7) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } falling(e, F); },
  draw(ctx, e, sx, sy, F) { TURN(ctx, e, sx, sy, F); if (e.state === 'daze') stars(ctx, e, sx, sy, F); },
};
