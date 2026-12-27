// What the two apes share (chainback.js, slagmane.js; painted by tools/art/foes/redo/razorbacks/). The fight is their old family's
// (src/foes/razorbacks.js), blow for blow: they hang from the underside of a floor or a vault wherever there is one 144 to 176 px over
// their place, rake and throw from there, twice at most, and drop; on the ground four blows in turn (slash, rise, slam, stab), the
// upward rake instead of any when he stands under them; half dead, a roar, and from then on they are quicker and no light blow shakes them.
// To that each has one more blow and a guard. B = {
//   first        which of the four it begins with
//   own          { name, near, far, rest: [lo, hi] } its own blow: from so far off, and so long before the next
//   guard        { name, rest: [lo, hi] } it may put it up when he swings at it from in front; it lasts as long as its clip, whatever lands on it
//                after: the clip it plays once its own blow is spent (`spent`: it is open then, and pays double); through: its `go` is not stopped by him
//   ev(e, F, name, x, y)  what a key of its own lets go }
// A clip may carry shut: [first, last] the keys of a guard that turn a blow, and go: { key: px a tick } the ground it takes,
// left out once he is within 38 px of it (the core keeps the two of them 37 apart).
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { pays } from '../_beats.js';
const ORDER = ['slash', 'rise', 'slam', 'stab'];
export const through = (a) => a.cls === 'heavy' || !!a.el;
function play(e, F, name) { if (!F.engage(e, name)) return false; F.anim(e, name, true); e.state = name; e.connected = false; e.eventFrame = -1; return true; }
function release(e, F) { e.hang = false; e.ground = false; e.vy = 1; e.tg = null; F.releaseToken(e); play(e, F, 'fall'); }
export function impact(e, F, x, y, n = 5) { F.shake(4); F.sfx('thud'); F.spawnFx('dust', x, y); F.debris(x, y - 2, n, F.st(e).bits); }
// where it can be struck is where its body is in this key; where it would hurt to touch is what it always was (it does not)
function bodied(e, F) {
  Object.defineProperty(e, 'box', { configurable: true, set() {}, get() { if (e.dying) return null; const an = F.an(e), b = an && an.body && an.body[F.frame(e)]; return b ? [e.face > 0 ? e.x + b[0] : e.x - b[0] - b[2], e.y + b[1], b[2], b[3]] : null; } });
  Object.defineProperty(e, 'tbox', { configurable: true, set() {}, get() { const s = F.st(e); return e.hang ? [e.x - 26, e.y - 81, 52, 76] : [e.x - s.w, e.y - s.h, s.w * 2, s.h]; } });
}
export const razorback = (kind, B, stats = {}) => {
  const STONES = Array.from({ length: 6 }, (_, i) => `rd_${kind}_s_stone_${i}`);
  function attack(e, F, an) {
    const i = F.frame(e), hit = an.hit && an.hit[i], go = an.go && an.go[i];
    if (hit && !e.connected && F.strike(e, hit)) e.connected = true;
    e.straight = false;
    if (go && B.own.through && e.state === B.own.name) { e.straight = true; if (F.step(e, e.face * go)) { let k = i; while (an.go[k + 1]) k++; if (k > i) e.at = an.dur.slice(0, k).reduce((a, b) => a + b, 0); } }   // clean over the floor and past him; a wall brings it to its last turn
    else if (go) { if (Math.abs(F.dx(e)) > 38) F.step(e, e.face * go); else { let k = i; while (an.go[k]) k++; e.at = an.dur.slice(0, k).reduce((a, b) => a + b, 0); return; } }   // close enough: it does not tread on the spot, the steps are left out
    if (e.eventFrame === i) return; e.eventFrame = i; const ev = an.ev && an.ev[i]; if (!ev) return;
    const [px, py] = an.pt[i], x = e.x + e.face * px, y = e.y + py;
    if (ev === 'windup') { if (e.state === B.own.name) F.telegraph(e, 'heavy', B.own.tell, { hold: false }); else F.telegraph(e, 'heavy', (e.frenzy ? 12 : 20) + (e.state === 'slam' ? 8 : 0)); }
    else if (ev === 'slam') impact(e, F, x, y);
    else if (ev === 'pound') { F.shake(3); F.sfx('thud'); F.spawnFx('dust', x, y); }
    else if (ev === 'roar') { F.shake(3); if (F.seen(e, 20)) F.sfx('growl'); }
    else if (ev === 'tear') { F.debris(x, y, 4, ['#6e6a72', '#4a4650', '#8c8890']); F.sfx('grind'); }
    else if (ev === 'throw') {   // aimed once, as it leaves the hand: time to step aside, or to strike it out of the air
      const dx = F.p.x - x, t = Math.max(18, Math.ceil(Math.abs(dx) / 4.3)), g = 0.13;
      F.shoot(e, { x, y, g, vx: dx / t, vy: (F.p.y - 31 - y) / t - g * (t + 1) / 2, r: 8, parry: true, frames: STONES, dur: 3, onEnd: (s) => F.spawnFx('dust', s.x, s.y) }); F.sfx('swingHeavy');
    } else if (B.ev) B.ev(e, F, ev, x, y);
  }
  return {
    kind, stats, cloth: undefined, flame: undefined,
    init(e, F) {
      bodied(e, F); e.turn = B.first; e.cd = 24; e.ncd = F.irnd(...B.own.rest) >> 1; e.gcd = 30; e.sawA = null;
      // The hands take hold 116 px above its feet: only a solid underside with two sound holds, and room below it for the body and the landing
      for (let h = 144; h <= 176; h += 16) { const roof = e.y - h; if (![-17, 17].every((dx) => F.solid(e.x + dx, roof - 1) && !F.solid(e.x + dx, roof)) || F.wallAt(e.x, e.y, 29, h)) continue; e.hang = true; e.y = roof + 116; e.throws = 0; play(e, F, 'perch'); break; }
    },
    think(e, F) {
      const an = F.an(e); if (!an) return; const dx = Math.abs(F.dx(e)), dy = F.dy(e); if (e.cd > 0) e.cd--; if (e.ncd > 0) e.ncd--; if (e.gcd > 0) e.gcd--;
      if (e.hang) {
        if (e.state === 'perch') { if (F.p.dead || dy < -24 || dy > 112 || dx > 252) return; F.face(e); if (e.cd > 0) return; if (dx < 14 || (dy > 53 && dx < 80)) { release(e, F); return; } if (dx <= 65) play(e, F, 'hangslash'); else if (e.throws < 2) play(e, F, 'hurl'); else release(e, F); }
        else { attack(e, F, an); if (!F.done(e)) return; if (e.state === 'hangslash' || ++e.throws >= 2) release(e, F); else { F.releaseToken(e); play(e, F, 'perch'); e.cd = 24; } }
        return;
      }
      if (e.state === 'fall') { if (e.ground) { play(e, F, 'land'); impact(e, F, e.x, e.y); } return; }
      if (e.state !== 'idle' && e.state !== 'walk') { attack(e, F, an); if (!F.done(e)) return; if (e.state === B.own.name && B.own.after) { e.straight = false; F.releaseToken(e); play(e, F, B.own.after); return; } e.cd = e.state === 'land' || e.state === 'roar' || e.state === B.guard.name ? 6 : e.state === B.own.name ? 30 : e.frenzy ? 18 : 32; play(e, F, 'idle'); return; }
      if (F.p.dead || dx > 360 || Math.abs(dy) > 96) { if (e.state === 'walk') play(e, F, 'idle'); return; }
      F.face(e); if (!e.ground) return;
      if (!e.frenzy && e.hp <= e.hpMax * 0.5) { e.frenzy = true; play(e, F, 'roar'); F.sfx('thud'); return; }
      // he has begun a swing at it from close in front: it makes up its mind once a swing, and not every time
      const a = F.p.atk; if (a && a !== e.sawA && e.gcd <= 0 && dx < 84 && Math.abs(dy) < 40) { e.sawA = a; if (Math.random() < 0.6 && play(e, F, B.guard.name)) { e.gcd = F.irnd(...B.guard.rest); return; } }
      if (e.ncd <= 0 && e.cd <= 8 && dx >= B.own.near && dx <= B.own.far && Math.abs(dy) < 30 && F.seen(e, -10) && play(e, F, B.own.name)) { e.ncd = F.irnd(...B.own.rest); return; }
      const move = ORDER[e.turn % 4], reach = move === 'stab' ? 87 : move === 'rise' ? 57 : 71;
      if (dx > reach || Math.abs(dy) > 38) { if (e.state !== 'walk') play(e, F, 'walk'); else if (e.at % 5 === 0) F.walk(e, 5); return; }
      if (e.state === 'walk') play(e, F, 'idle'); if (e.cd === 0 && play(e, F, dx < 27 ? 'rise' : move)) e.turn++;
    },
    hit(e, dmg, a, F) {
      a = a || {}; const an = F.an(e), i = F.frame(e);
      if (e.state === B.guard.name && an && an.shut && i >= an.shut[0] && i <= an.shut[1] && !a.quiet && !through(a) && F.dx(e) * e.face > 0) { if (B.rang) B.rang(e, F); return false; }
      if (e.state === B.own.after && !e.hang) { pays(e, F, dmg, a); return; }
      if (e.hang) release(e, F);
      else if (e.ground && !e.mv && (!e.frenzy || a.cls === 'heavy') && e.state !== 'hurt') { e.tg = null; F.releaseToken(e); play(e, F, 'hurt'); }
    },
    die(e, F) { F.releaseToken(e); e.tg = null; e.mv = null; e.hang = false; e.vy = 0; e.eventFrame = -1; e.state = 'death'; F.anim(e, e.ground ? 'death' : 'fall', true); return true; },
    // the core stops gravity at its death: one that loses its hold must still fall
    dieThink(e, F) {
      if (e.anim === 'fall') { e.vy = Math.min(7, e.vy + 0.35); const y = F.floorAt(e.x, e.y - 1, e.y + e.vy + 1); if (y === null) { e.y += e.vy; if (e.y > F.G.rh) F.gone(e); return; } e.y = y; F.anim(e, 'death', true); e.eventFrame = -1; }
      const an = F.an(e); if (an) attack(e, F, an); if (F.done(e)) F.gone(e);
    },
    draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
  };
};
