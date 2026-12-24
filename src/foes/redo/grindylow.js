// The Grindylow, remade (painted by tools/art/foes/redo/merfolk/grindylow.mjs). What it did it does still: its eyes come up out of the
// black water and look at you (that is the tell), it leaps out on to the bank at the place you stood on, claws and bites there, and
// springs back in before long. New:
//   slide    its tail goes up, and then it is down on its belly and coming along the ground at you, faster than you run: jump it
//   bristle  it hears your blade and puts its face to the ground and its spines up: they turn a light blow, and at the second it slides
//            out from under them at you. A low blow goes in under the spines, a heavy one through them; from behind there are none
import { go, since, pose, rest, level, near, fresh, blow, through, hears, planted, drawTurning, footsies, toward, falling } from './_lycans.js';
import { breaks } from './_insects.js';
import { wetAt, splash, hide, surface, stalk, settle, unseen } from './_river.js';

const tok = (e, F) => F.claimToken(e, 1, 120);
const claw = (e, F) => { F.face(e); go(e, F, 'attack'); F.telegraph(e, 'glint', 16, { hold: false, tip: [-6, -58, 10, 10], socket: true }); };
const drop = (e, F, quick) => { F.face(e); go(e, F, 'slide', 'slidein'); e.slT = F.G.tick + F.irnd(130, 210); if (quick) e.at = 9; F.telegraph(e, 'heavy', 14, { hold: false, tip: [-16, -46, 10, 10], socket: true }); F.sfx('hiss'); };
const busy = (e, F) => { e.cd = Math.max(e.cd, F.irnd(10, 20)); footsies(e, F, 52, 92, 0.9) || pose(e, F, 'idle'); };
const home = (e, F) => { e.face = Math.sign(e.pool - e.x) || e.face; if (e.ground) { F.releaseToken(e); F.jump(e, 4.6, F.clamp((e.pool - e.x) / 39, -3.2, 3.2)); go(e, F, 'home', 'air'); F.sfx('jump'); } };
const DO = {
  under(e, F) { if (surface(e, F, 148)) { go(e, F, 'lurk', 'lurkin'); e.aim = F.p.x; splash(e, F); } else if (e.cd <= 20 && Math.abs(F.dx(e)) > 104 && Math.abs(F.dx(e)) < 300) stalk(e, F); },
  lurk(e, F) {
    if (e.anim === 'lurkin' && F.done(e)) F.anim(e, 'lurk', true); if (since(e) === 28) F.telegraph(e, 'glint', 16, { hold: false, tip: [2, -10, 10, 10], socket: true });
    if (since(e) >= 45) { e.harmless = e.hang = false; splash(e, F); F.jump(e, 5.2, e.face * F.clamp(Math.abs(e.aim - e.x) / 35, 1, 3.1)); go(e, F, 'air'); F.sfx('jump'); }
  },
  air(e, F) { if (e.vy > 0) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); F.sfx('land'); F.spawnFx('dust', e.x, e.y); e.onLand = e.t; } },
  home(e, F) { e.harmless = true; if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); F.sfx('land'); e.onLand = e.t; } },
  land(e, F) { if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(12, 22)); } },
  attack(e, F) { const i = F.frame(e); if (i < 2) F.face(e); blow(e, F); if (fresh(e, F) === 3) { F.sfx('swing'); F.nudge(e, e.face * 6); } if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(32, 46)); } },
  slide(e, F) {
    if (e.anim === 'slidein') { if (F.frame(e) < 2) F.face(e); if (fresh(e, F) === 3) F.sfx('swing'); if (F.done(e)) { F.anim(e, 'slide', true); e.slV = 4; F.spawnFx('dust', e.x - e.face * 12, e.y); } return; }
    if (e.anim === 'slide') { blow(e, F); e.slV *= 0.968; const x = e.x; if (F.nudge(e, e.face * e.slV) && since(e) % 6 === 0) F.spawnFx('dust', e.x - e.face * 18, e.y); if (e.slV < 1.5 || Math.abs(e.x - x) < 0.4) { F.anim(e, 'slideout', true); e.harmless = true; } return; }
    if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(34, 50)); }
  },
  bristle(e, F) { e.harmless = true; if (e.anim !== 'bristle' && F.done(e)) F.anim(e, 'bristle', true); if (since(e) > e.lieT && e.anim === 'bristle') { if (near(e, F, 110, 30) && tok(e, F)) drop(e, F, true); else rest(e, F, 8); } },
  hurt(e, F) { if (F.done(e) || since(e) > 24) rest(e, F, Math.min(e.cd, 6)); },
};
function hunt(e, F) {
  const dx = Math.abs(F.dx(e)), g = e.ground, now = F.pressed(e); if (g && !e.onLand) e.onLand = e.t;
  // ashore a while, then it springs back for the water
  if (g && ((e.onLand && e.t - e.onLand > 230) || Math.abs(e.x - e.pool) > 190 || dx > 190 || F.p.dead)) return home(e, F);
  if (g && hears(e, F, 64, now ? 0.2 : 0.4)) { F.face(e); go(e, F, 'bristle', 'bristlein'); e.lieT = F.irnd(34, 50); e.guardCd = e.lieT + F.irnd(150, 220); e.clacks = 0; F.sfx('hiss'); return; }
  if (e.cd <= 0 && g && near(e, F, 52, 28)) return tok(e, F) ? claw(e, F) : busy(e, F);
  if (e.cd <= 0 && g && dx >= 52 && dx < 134 && level(e, F, 12) && !(e.slT > F.G.tick)) return tok(e, F) ? drop(e, F) : busy(e, F);
  if (e.cd > 0 && g && dx < 104 && level(e, F, 34) && footsies(e, F, 50, 90, 0.9)) return;
  toward(e, F, 0.9, 42);
}
function brain(e, F) {
  if (e.cd > 0 && e.state !== 'under') e.cd--; else if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--;
  const s = e.state; if (s !== 'under' && s !== 'lurk') { e.harmless = false; if (e.vy >= 0 && wetAt(F, e.x, e.y - 2)) { splash(e, F); return hide(e, F, F.irnd(90, 130)); } }
  if (DO[s]) DO[s](e, F); else hunt(e, F); if (e.state === 'idle' && /^(attack|slide|land|hurt)$/.test(s)) e.guardCd = Math.max(e.guardCd || 0, 34);
}
export default {
  kind: 'grindylow', stats: { stride: 0, speed: 0.9, w: 11, h: 32 },
  init(e, F) { if (settle(e, F)) e.hang = true; },
  think(e, F) { if (F.an(e)) planted(e, F, brain); },
  hit(e, dmg, a, F) {
    if (e.state === 'under') return false; if (e.hp - dmg <= 0 || (a && a.quiet)) return;
    if (e.state === 'lurk') { splash(e, F); hide(e, F, F.irnd(70, 110)); return true; }   // struck at the eyes, it goes under
    if (e.state === 'bristle' && a) { const low = a.stance === 'crouch'; if (!through(e, a, F) && !low) { F.sfx('knock'); F.anim(e, 'bristlehit', true); if (++e.clacks >= 2 && tok(e, F)) drop(e, F, true); return false; } e.guardCd = 220; }
    if (!e.ground) return; const hard = a && (breaks(a) || a.cls === 'heavy' || a.el === 'fire' || a.el === 'holy');
    if (/^(attack|slide)$/.test(e.state) && !hard && (e.state === 'slide' || F.frame(e) >= 1)) return;
    if (!hard && e.flT > F.G.tick) return; e.flT = F.G.tick + 40; e.tg = null; F.releaseToken(e); go(e, F, 'hurt');
  },
  die(e, F) { const wet = e.hang; if (wet) { e.y = e.sy; e.ground = true; splash(e, F); } go(e, F, 'death', wet ? 'drown' : 'death'); e.vx = 0; e.harmless = true; return true; },
  dieThink(e, F) { const i = fresh(e, F); if (e.anim === 'death' && (i === 3 || i === 5)) F.sfx('squelch'); if (e.anim === 'drown') { if (F.done(e)) F.gone(e); return; } falling(e, F); },
  draw: unseen(drawTurning('grindylow')),
};
