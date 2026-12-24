// The Weir Warden, remade (painted by tools/art/foes/redo/merfolk/weirwarden.mjs). What he did he does still: stands up out of the deep, throws
// his eel-spear at you, feels about under him for another, and the last of them goes up over the trees and comes down on a marked place. New:
//   wave     both hands, over his head and flat down on the river: the water goes along the river at you as a comber, over the stones and up the
//            bank. Jump it
//   thrust   stand on the edge of the water beside him and it is the points of it, straight out
//   bar      he hears your blade and holds the shaft across him: a light blow rings off it, and at the second he has had enough and thrusts.
//            A heavy one goes through, and so does fire, and anything from behind him
import { go, since, rest, near, fresh, blow, through, drawTurning } from './_lycans.js';
import { breaks } from './_insects.js';
import { harks, splash, hide, shift, surface, stalk, settle, unseen } from './_river.js';

const RANGE = 210, at = (e, F, i) => { const p = (F.an(e).pt || {})[i] || [30, -50]; return [e.x + e.face * p[0], e.y + p[1]]; };
const lob = (dx, dy, vx, g) => { const t = Math.max(8, Math.abs(dx / vx)); return Math.max(-4.6, Math.min(2, dy / t - (g * t) / 2)); };
const drawSpear = (ctx, q, sx, sy, F) => { const a = q.stuck ? q.ang : (q.ang = Math.atan2(q.vy, q.vx)), n = ((Math.round((a / Math.PI) * 16) % 32) + 32) % 32; F.drawFrame(ctx, { atlas: q.atlas, face: 1, x: 0, y: 0 }, `rd_weirwarden_s_spear_${n}`, sx, sy); };
const sink = (e, F) => { go(e, F, 'sink'); splash(e, F); };
function hurl(e, F) {
  const [x, y] = at(e, F, 3), p = F.p, o = { x, y, r: 5, stick: 40, parry: true, life: 220, draw: drawSpear }; F.sfx('swingHeavy');
  if (e.many > 1 && e.shots === e.many - 1) {   // the last goes up over the trees
    const T = 58, tx = F.clamp(p.x + (p.vx || 0) * 30, p.x - 70, p.x + 70), f = F.floorAt(tx, p.y - 40, p.y + 60) ?? p.y; F.rune(tx, f, T, { w: 26 }); F.shoot(e, { ...o, g: 0.17, vx: (tx - x) / T, vy: (f - 4 - y) / T - 0.085 * T }); return;
  }
  const vx = e.face * 3.6; F.shoot(e, { ...o, vx, vy: lob(p.x - x, p.y - 26 - y, vx, 0.09), g: 0.09 });
}
// the comber: it runs along the top of the river at the height of a man's knees on the stones, and falls down when it has gone its way
function comber(e, F) {
  const y = e.sy, x = e.x + e.face * 66, dir = e.face, N = 96; F.sfx('slam'); splash(e, F, x);
  F.shoot(e, { x, y: y - 30, vx: 0, vy: 0, g: 0, r: 12, ghost: true, pierce: true, life: N, parry: false, think(q) { q.vx = dir * Math.min(2.7, 1.2 + q.t * 0.12); q.vy = 0; q.y = y - 30; if (q.t > N - 16) q.dmg = 0; },
    draw: (ctx, q, sx, sy, F2) => F2.drawFrame(ctx, { atlas: q.atlas, face: dir, x: 0, y: 0 }, `rd_weirwarden_s_comber_${q.t > N - 8 ? 4 : q.t > N - 16 || q.t < 5 ? 3 : Math.floor(q.t / 5) % 3}`, sx, y - (q.y - sy)) });
}
const jab = (e, F, quick) => { F.face(e); go(e, F, 'thrust'); if (quick) e.at = 7; F.telegraph(e, 'glint', quick ? 12 : 18, { hold: false, tip: [36, -36, 10, 10], socket: true }); };
const DO = {
  under(e, F) {
    if (e.cd > 0) return; if (Math.abs(F.dx(e)) < 58 && shift(e, F)) { e.cd = 8; return; }
    if (surface(e, F, RANGE)) { e.hang = true; go(e, F, 'rise'); splash(e, F); } else if (Math.abs(F.dx(e)) > 160 && Math.abs(F.dx(e)) < 360) stalk(e, F, 140);
  },
  rise(e, F) { if (F.done(e)) { rest(e, F, F.pressed(e) ? 4 : 12); e.shots = 0; e.many = F.irnd(2, 3); } },
  sink(e, F) { e.harmless = true; if (F.done(e)) { hide(e, F, F.irnd(26, 48)); shift(e, F); } },
  attack(e, F) { const i = F.frame(e), n = fresh(e, F); if (i < 2) F.face(e); if (n === 3 && F.seen(e) && !F.p.dead) hurl(e, F); if (n === 5) F.sfx('squelch'); if (F.done(e)) { F.releaseToken(e); e.shots++; rest(e, F, e.shots < e.many ? F.irnd(6, 14) : 12); } },
  wave(e, F) { const i = F.frame(e), n = fresh(e, F); if (i < 2) F.face(e); if (n === 3) { comber(e, F); F.shake && F.shake(2); } if (F.done(e)) { F.releaseToken(e); e.shots++; rest(e, F, 26); } },
  thrust(e, F) { const i = F.frame(e), n = fresh(e, F); if (i < 2) F.face(e); blow(e, F); if (n === 3) F.sfx('stab'); if (F.done(e)) { F.releaseToken(e); e.shots++; rest(e, F, F.irnd(26, 38)); } },
  bar(e, F) { e.harmless = true; if (e.anim !== 'bar' && F.done(e)) F.anim(e, 'bar', true); if (since(e) > e.lieT && e.anim === 'bar') { if (near(e, F, 98, 70) && F.claimToken(e, 1, 100)) jab(e, F, true); else rest(e, F, 6); } },
  hurt(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 8)); },
};
function hunt(e, F) {
  const dx = Math.abs(F.dx(e)); F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle', true);
  if (harks(e, F, 92, F.pressed(e) ? 0.24 : 0.46)) { go(e, F, 'bar', 'barin'); e.lieT = F.irnd(34, 52); e.guardCd = e.lieT + F.irnd(150, 230); e.clacks = 0; return; }
  if (e.cd > 0) return; if (e.shots >= e.many || dx > RANGE || F.p.dead) return sink(e, F);
  if (dx < 92 && F.p.y > e.sy - 44) { if (F.claimToken(e, 1, 100)) return jab(e, F); e.cd = 10; return; }
  if (!F.claimToken(e, 1, 120, 'ranged')) { e.cd = 12; return; }
  if (!(e.wavT > F.G.tick) && F.p.y > e.sy - 44 && dx > 70 && dx < 200) { e.wavT = F.G.tick + F.irnd(230, 340); go(e, F, 'wave'); F.telegraph(e, 'heavy', 24, { hold: false, tip: [-34, -86, 10, 10], socket: true }); F.sfx('groan'); return; }
  go(e, F, 'attack'); F.telegraph(e, 'glint', 20, { hold: false, tip: [36, -66, 10, 10], socket: true });
}
function brain(e, F) {
  if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; e.y = e.sy; e.vx = e.vy = 0; const s = e.state; if (s !== 'under') e.harmless = false;
  if (DO[s]) DO[s](e, F); else hunt(e, F); if (e.state === 'idle' && /^(attack|wave|thrust)$/.test(s)) e.guardCd = Math.max(e.guardCd || 0, 30);
}
export default {
  kind: 'weirwarden', stats: { stride: 0, w: 13, h: 56 },
  init(e, F) { settle(e, F); e.shots = 0; },
  think(e, F) { if (F.an(e)) { if (e.fc !== undefined && e.fc !== e.face && e.anim === 'idle' && !(e.tn > F.G.tick - 20)) e.tn = F.G.tick; e.fc = e.face; brain(e, F); } },
  hit(e, dmg, a, F) {
    if (e.state === 'under') return false; if (a && a.quiet) return;
    if (e.state === 'bar' && a && !through(e, a, F) && !a.heel) { F.sfx('clank'); F.anim(e, 'barhit', true); if (++e.clacks >= 2 && F.claimToken(e, 1, 100)) jab(e, F, true); return false; }
    if (e.hp - dmg <= 0) return; const hard = a && (breaks(a) || a.cls === 'heavy' || a.el === 'storm');
    if (e.state === 'sink') return; if (/^(attack|wave|thrust)$/.test(e.state) && !hard && F.frame(e) >= 1) return;
    if (!hard && e.flT > F.G.tick) return; e.flT = F.G.tick + 44; e.tg = null; F.releaseToken(e); go(e, F, 'hurt');
  },
  die(e, F) { e.y = e.sy; e.ground = true; splash(e, F); go(e, F, 'death'); e.harmless = true; F.sfx('groan'); return true; },
  dieThink(e, F) { e.y = e.sy; if (fresh(e, F) === 2) splash(e, F, e.x - e.face * 18); if (F.done(e)) F.gone(e); },
  draw: unseen(drawTurning('weirwarden')),
};
