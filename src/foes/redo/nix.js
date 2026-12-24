// The River Nix, remade (painted by tools/art/foes/redo/merfolk/nix.mjs). What it did it does still: up out of the deep run to the waist, a
// gob of the river in an arc at where you stand, the next one flat and quick, and under again before you can cross to it. New:
//   lantern   it holds up its lamp, the lamp swells, and two lights come off it and drift after you, slowly: strike them out of the air, or
//             outwalk them
//   duck      it hears your blade and is under before it lands, and leaves the lamp of it out. A blow at a man's height goes over the
//             lamp. A low one, a heel or a heavy one puts it out, and up it comes with a hand to its eyes, and stands there: that is
//             your chance. Leave the lamp alone and it comes up beside you, spitting
import { go, since, rest, near, fresh, drawTurning } from './_lycans.js';
import { breaks } from './_insects.js';
import { harks, splash, hide, shift, surface, stalk, settle, unseen } from './_river.js';

const RANGE = 176, GLOB = [0, 1, 2].map((i) => `rd_nix_s_glob_${i}`), WISP = [0, 1, 2, 3].map((i) => `rd_nix_s_wisp_${i}`);
const at = (e, F, i) => { const p = (F.an(e).pt || {})[i] || [20, -40]; return [e.x + e.face * p[0], e.y + p[1]]; };
const lob = (dx, dy, vx, g) => { const t = Math.max(8, Math.abs(dx / vx)); return Math.max(-4.6, Math.min(2, dy / t - (g * t) / 2)); };
const sink = (e, F) => { go(e, F, 'sink'); splash(e, F); };
function spit(e, F) {
  const [x, y] = at(e, F, 3), vx = e.face * (e.shots % 2 ? 3.7 : 2.4); F.shoot(e, { x, y, vx, vy: lob(F.p.x - x, F.p.y - 20 - y, vx, 0.12), g: 0.12, r: 4, parry: true, flip: e.face < 0, frames: GLOB, dur: 4, life: 150, onEnd: (q) => F.sfx('squelch') }); F.sfx('shot');
}
// after him, never fast, and never round behind him twice
function drift(q, F) { const p = F.p, a = q.turn ?? (q.turn = 0); if (q.t < 14) { q.vx *= 0.96; return; } if (q.t > 110) { q.vy -= 0.01; return; } const dx = p.x - q.x, dy = p.y - q.low - q.y, d = Math.hypot(dx, dy) || 1; q.vx += (dx / d) * 0.032; q.vy += (dy / d) * 0.036; const v = Math.hypot(q.vx, q.vy), m = 1.25; if (v > m) { q.vx *= m / v; q.vy *= m / v; } }
function lights(e, F) {
  const [x, y] = at(e, F, 4); for (const [vx, vy, low] of [[1.5, -0.9, 40], [1.9, 0.5, 18]]) { const q = F.shoot(e, { x, y, vx: e.face * vx, vy, g: 0, r: 5, parry: true, ghost: true, frames: WISP, dur: 6, life: 200, dmg: Math.ceil(F.st(e).atk * 0.8), think: (s) => drift(s, F) }); if (q) q.low = low; }
  F.sfx('cast');
}
const DO = {
  under(e, F) {
    if (e.cd > 0) return; if (Math.abs(F.dx(e)) < 58 && shift(e, F)) { e.cd = 8; return; }   // he stands over it: it goes along under the water and comes up beside him
    if (surface(e, F, RANGE)) { e.hang = true; go(e, F, 'rise'); splash(e, F); } else if (Math.abs(F.dx(e)) > 130 && Math.abs(F.dx(e)) < 330) stalk(e, F, 120);
  },
  rise(e, F) { if (F.done(e)) { rest(e, F, e.quick ? 0 : F.pressed(e) ? 4 : 10); e.shots = 0; e.many = e.quick ? 1 : F.irnd(2, 3); e.quick = 0; } },
  sink(e, F) { e.harmless = true; if (F.done(e)) { hide(e, F, F.irnd(20, 40)); shift(e, F); } },
  attack(e, F) { const i = F.frame(e), n = fresh(e, F); if (i < 2) F.face(e); if (n === 3 && F.seen(e) && !F.p.dead) spit(e, F); if (F.done(e)) { F.releaseToken(e); e.shots++; rest(e, F, e.shots < e.many ? F.irnd(8, 16) : 14); } },
  lantern(e, F) { const i = F.frame(e), n = fresh(e, F); if (i < 3) F.face(e); if (n === 1) F.sfx('cast'); if (n === 4 && F.seen(e) && !F.p.dead) lights(e, F); if (F.done(e)) { F.releaseToken(e); e.shots += 2; rest(e, F, 22); } },
  duck(e, F) {
    if (F.hasToken(e) || e.tg) { F.releaseToken(e); e.tg = null; }   // whatever she had begun is off: a blow begun is held against light ones, and the lamp must not be
    e.harmless = true; if (e.anim === 'duckin') { if (F.done(e)) F.anim(e, 'duck', true); return; }
    if (since(e) < e.lieT || (since(e) < 120 && F.p.atk && near(e, F, 64, 60))) return;   // it waits for the end of your swing
    splash(e, F); hide(e, F, 6); shift(e, F, 104); e.quick = 1;
  },
  daze(e, F) { if (since(e) > 74) sink(e, F); },
  hurt(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 10)); },
};
function hunt(e, F) {
  const far = Math.abs(F.dx(e)) > RANGE; F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle', true);
  if (harks(e, F, 66, F.pressed(e) ? 0.2 : 0.4)) { go(e, F, 'duck', 'duckin'); splash(e, F); e.lieT = F.irnd(44, 62); e.guardCd = e.lieT + F.irnd(200, 300); return; }
  if (e.cd > 0) return; if ((e.shots >= e.many && Math.abs(F.dx(e)) > 90) || far || F.p.dead) return sink(e, F);   // (she does not go under for being out of breath with him at arm's length: he has earned that)
  if (!F.claimToken(e, 1, 110, 'ranged')) { e.cd = 14; return; }
  if (e.shots + 2 <= 3 && !(e.lampT > F.G.tick) && Math.abs(F.dx(e)) > 56) { e.lampT = F.G.tick + F.irnd(260, 400); e.many = Math.min(3, e.shots + 3); go(e, F, 'lantern'); F.telegraph(e, 'glint', 24, { hold: false, tip: [14, -66, 10, 10], socket: true }); return; }
  go(e, F, 'attack'); F.telegraph(e, 'glint', 18, { hold: false, tip: [8, -46, 10, 10], socket: true });
}
function brain(e, F) {
  if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; e.y = e.sy; e.vx = e.vy = 0; const s = e.state; if (s !== 'under') e.harmless = false;
  if (DO[s]) DO[s](e, F); else hunt(e, F); if (e.state === 'idle' && /^(attack|lantern|hurt)$/.test(s)) e.guardCd = Math.max(e.guardCd || 0, 24);
}
export default {
  kind: 'nix', stats: { stride: 0, w: 9, h: 46 },
  init(e, F) { settle(e, F); e.shots = 0; },
  think(e, F) { if (F.an(e)) { if (e.fc !== undefined && e.fc !== e.face && e.anim === 'idle' && !(e.tn > F.G.tick - 20)) e.tn = F.G.tick; e.fc = e.face; brain(e, F); } },
  hit(e, dmg, a, F) {
    if (e.state === 'under') return false; if (a && a.quiet) return;
    if (e.state === 'duck' && a) {
      if (a.stance !== 'crouch' && !a.heel && a.kind !== 'heel' && !breaks(a) && a.cls !== 'heavy') { if (e.whiff !== a) { e.whiff = a; F.sfx('squelch'); } return false; }   // over the lamp and into the water
      if (e.hp - dmg <= 0) return; F.sfx('squeal'); splash(e, F); go(e, F, 'daze'); e.guardCd = 160; return true;
    }
    if (e.hp - dmg <= 0) return; const hard = a && (breaks(a) || a.cls === 'heavy' || a.el === 'storm');
    if (/^(daze|sink)$/.test(e.state)) return; if (/^(attack|lantern)$/.test(e.state) && !hard && F.frame(e) >= 2) return;
    if (!hard && e.flT > F.G.tick) return; e.flT = F.G.tick + 40; e.tg = null; F.releaseToken(e); go(e, F, 'hurt');
  },
  die(e, F) { e.y = e.sy; e.ground = true; splash(e, F); go(e, F, 'death'); e.harmless = true; F.sfx('squeal'); return true; },
  dieThink(e, F) { e.y = e.sy; if (fresh(e, F) === 3) splash(e, F); if (F.done(e)) F.gone(e); },
  draw: unseen(drawTurning('nix')),
};
