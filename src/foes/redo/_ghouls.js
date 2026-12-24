// What the three grave-eaters of the Gallowswood share, remade (mireghoul.js, lankghast.js, rootgnawer.js; painted on one skeleton,
// tools/art/foes/redo/ghouls/_ghoul.mjs). They only ever come up out of the earth, hands first; they crouch, and spring at a place that is
// marked while they are in the air; they rake. On the wolves' own plumbing (_lycans.js): a clip carries what a blade finds and when it is
// live. A pure module: nothing here imports the engine.
import { go, since, pose, rest, level, near, fresh, blow, through, hears, boxes, planted, drawTurning, footsies, toward, falling } from './_lycans.js';
import { breaks } from './_insects.js';
export { go, since, pose, rest, level, near, fresh, blow, through, hears, footsies, toward, breaks };
export const tok = (e, F) => F.claimToken(e, 1, 130);
// where the leap comes down is marked while it is up: the claws are out on the way down. Run in under it, or be off the place
export function mark(e, F, w = 30) { const T = Math.max(20, Math.round((-2 * e.vy) / 0.25)), tx = e.x + e.vx * T, f = F.floorAt(tx, e.y - 60, e.y + 90); if (f !== null) F.rune(tx, f, T, { w }); }
export function leap(e, F, vy, vmax, off = 8) { F.face(e); F.jump(e, vy, e.face * Math.min(vmax, Math.max(0.8, (Math.abs(F.dx(e)) - off) / (vy * 8)))); go(e, F, 'air'); F.sfx('jump'); mark(e, F); }
// waiting its turn, or for its breath
export const busy = (e, F, lo, hi, sp) => { e.cd = Math.max(e.cd, F.irnd(12, 24)); footsies(e, F, lo, hi, sp) || pose(e, F, 'idle'); };
/**
 * o: DO (states of its own), hunt(e, F) when it is free, tip (where its raised claw glints), rake { after, far }, land (the wait after a
 * leap), then(e, F) after it lands: true if it has gone into something; flinch(e, a, F): false = this blow does not put it off;
 * hit(e, dmg, a, F): false = the blow does nothing; dies(e, F, i): what it sounds like as it goes; draw
 */
const OWN = /^(attack|air|land|heave|reach|roots|burst|hurt)$/;
export function ghoul(kind, o) {
  const DO = {
    // coming up: nothing to strike and nothing that strikes till it is out to the waist
    rise(e, F) { e.harmless = F.frame(e) < 3; if (fresh(e, F) === 2) F.spawnFx('dust', e.x, e.y); if (F.done(e)) rest(e, F, 12); },
    attack(e, F) { const i = F.frame(e); if (i < 2) F.face(e); blow(e, F); if (fresh(e, F) === 3) { F.sfx('swing'); if (o.rake.step) F.nudge(e, e.face * o.rake.step); } if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(...o.rake.after)); } },
    crouch(e, F) { F.face(e); if (F.done(e)) leap(e, F, o.leap[0], o.leap[1]); },
    air(e, F) { e.harmless = e.vy <= 0; if (e.vy > 0.6) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); F.sfx('land'); F.spawnFx('dust', e.x, e.y); } },
    land(e, F) { if (F.done(e) && !(o.then && o.then(e, F))) { F.releaseToken(e); rest(e, F, F.irnd(...o.land)); } },
    hurt(e, F) { if (F.done(e) || since(e) > 26) rest(e, F, Math.min(e.cd, 6)); },
    ...o.DO,
  };
  function brain(e, F) { if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; e.harmless = false; const was = e.state; if (DO[was]) DO[was](e, F); else o.hunt(e, F); if (OWN.test(was) && e.state === 'idle') e.guardCd = Math.max(e.guardCd || 0, 34); }   // the opening after its own blow is his: it hears no blade in it
  return {
    kind, stats: { stride: 0, ...o.stats },
    init(e, F) {
      const at = F.st(e); boxes(e, F); e.cd = F.irnd(20, 50); const seen = Object.getOwnPropertyDescriptor(e, 'box').get;
      // under the ground there is nothing of it for a blade to find
      Object.defineProperty(e, 'box', { configurable: true, enumerable: true, set() {}, get() { if (e.state === 'under' || (e.state === 'rise' && e.anim === 'rise' && F.frame(e) < 3)) return [e.x, e.y + 9999, 0, 0]; return seen.call(e); } });
      if (e.spawned === 'earth' || e.placed) { go(e, F, 'rise'); F.face(e); e.harmless = true; F.sfx('rise'); } else go(e, F, 'idle'); if (o.init) o.init(e, F, at);
    },
    think(e, F) { if (F.an(e)) planted(e, F, brain); },
    hit(e, dmg, a, F) {
      if (o.hit && !(a && a.quiet)) { const r = o.hit(e, dmg, a, F); if (r === false) return false; if (r === true) return; }
      if (e.hp - dmg <= 0 || (a && a.quiet) || !e.ground || e.state === 'rise') return;
      const own = /^(attack|crouch|heave|reach|roots|burst)$/.test(e.state), hard = a && (breaks(a) || a.cls === 'heavy' || a.el === 'fire' || a.el === 'holy');
      if (own && !hard && (o.flinch ? !o.flinch(e, F) : F.frame(e) >= 1)) return;   // it has begun, and a light blade does not put it off
      if (!hard && e.flT > F.G.tick) return; e.flT = F.G.tick + (o.poise || 34); e.tg = null; F.releaseToken(e); go(e, F, 'hurt');
    },
    die(e, F) { go(e, F, 'death'); e.vx = 0; e.harmless = true; return true; },
    dieThink(e, F) { const i = fresh(e, F); if (i > 0 && o.dies) o.dies(e, F, i); falling(e, F); },
    draw: o.draw || drawTurning(kind),
  };
}
