// The Kiln Badger, remade (painted by tools/art/foes/redo/smallbeasts/kilnbadger.mjs): a digger baked hard, the kiln still alight in it.
//   attack  the old bite: back on its haunches with its jaws as wide as they go, held; then all its weight behind the teeth. A step back, or a jump
// and two things of its own:
//   dig     from a few steps off it rears, and goes in through the floor after its own claws. A trail of cracks shows its way; where they stop the
//           floor splits, brighter and wider for half a second, and it comes up there. Under the floor it harms nobody and nothing finds it.
//           Walk off the light. It goes only through solid ground, level and whole: never out by a wall, a ledge or an edge
//   brace   beside you, between bites, it may turn its back: head tucked in, plates closed up, the vents blown out at you. A light blow on that,
//           or from over it, is turned, and once it is well set (the second blow, not the first) scorches you a little. Go round to its face, strike heavy, or let it blow itself out
import { folk, close, play, rest, force, reach, level, through, set, dmgOf, drawSet } from './_cinder.js';
const TRACE = set('kilnbadger', 'trace', 5), CLOD = ['#8c7c60', '#64524c', '#4c3c40'], EMBER = ['#ffd84a', '#f07818', '#a83010'];
const still = (s) => { s.vx = s.vy = s.g = 0; };
// one crack of its trail, hottest as it opens
const crack = (e, F) => F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, set: TRACE, once: true, dur: 5, draw: drawSet, think: still, life: 25, dmg: 0 });
// solid ground under this place, flat with where he is, and room over it for the whole of him
const ground = (e, F, x) => { if (x < 40 || x > F.G.rw - 40) return false; for (const d of [-30, -15, 0, 15, 30]) { const f = F.floorAt(x + d, e.y - 6, e.y + 6); if (f === null || Math.abs(f - e.y) > 1 || !F.solid(x + d, e.y + 6) || !F.solid(x + d, e.y + 14) || F.solid(x + d, e.y - 10) || F.solid(x + d, e.y - 34)) return false; } return true; };
// how far along from here toward dx that holds without a break
export const way = (e, F, dx) => { const s = Math.sign(dx) || 1; let n = 0; while (n < Math.abs(dx) && ground(e, F, e.x + s * (n + 8))) n += 8; return n; };
const base = folk('kilnbadger', {
  poise: 0.01,
  init(e) { e.dgT = e.trk = e.burnT = 0; e.pit = null; },
  soft: (e) => e.state !== 'idle' && e.state !== 'walk',
  ghost: (e, F) => e.state === 'under' || (e.state === 'rise' && F.frame(e) < 5),
  free(e, F) {
    const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack') - 4;
    if (e.gcd <= 0 && e.cd > 40 && e.did && adx < 66 && level(e, F, 30)) { F.face(e); if (play(e, F, 'brace')) { e.face = -e.face; e.gcd = F.irnd(320, 460); return; } }
    if (e.ncd <= 0 && e.cd <= 16 && !F.pressed(e) && adx > 50 && adx < 170 && level(e, F, 30, 12) && F.seen(e) && ground(e, F, e.x) && way(e, F, F.dx(e)) >= Math.min(40, adx - 8) && F.claimToken(e, 1, 190, 'melee')) { F.face(e); if (play(e, F, 'dig')) { e.pit = [e.x, e.y]; e.ncd = F.irnd(400, 560); e.cd = 210; return; } }
    if (e.cd <= 0 && F.pressed(e) && adx <= r + 26 && level(e, F, 24)) { F.face(e); if (play(e, F, 'attack')) { e.cd = 125; return; } }   // he runs at it: the jaws are open before he is there
    if (close(e, F, r - 4)) return; e.want = 0; F.face(e);
    if (e.cd <= 0 && adx <= r + 7 && level(e, F, 24) && F.seen(e) && play(e, F, 'attack')) e.cd = F.irnd(70, 110);
  },
  dig(e, F) { if (F.done(e)) { force(e, F, 'under'); e.dgT = 48; e.trk = 0; } },
  // under the floor: toward him, as far as the ground is whole, and no longer than it can hold its breath
  under(e, F) {
    if (!ground(e, F, e.x) && e.pit) { e.x = e.pit[0]; e.y = e.pit[1]; e.ground = true; }   // crowded off its place as it dug (on to a stair, to a brink): it is under the whole ground it began on
    const dx = F.dx(e), s = Math.sign(dx) || 1; let go = Math.abs(dx) > 3 && --e.dgT > 0 && !F.p.dead;
    if (go) { const x = e.x + s * 2.5; if (ground(e, F, x)) e.x = x; else go = false; }
    if (go && (e.trk += 2.5) >= 18) { e.trk -= 18; crack(e, F); if ((e.dgT >> 3) % 2) F.sfx('grind'); }
    if (!go) { F.face(e); force(e, F, 'rise'); e.by = 1; }   // the light stays where it opened: it makes no room for itself until it is out
  },
  rise(e, F) { if (F.frame(e) >= 5) e.by = 0; if (F.done(e)) rest(e, F, 40); },
  turn(e, a, F) {
    const i = F.frame(e); if (a.quiet || e.state !== 'brace' || i < 2 || i > 5 || through(a)) return false;
    const behind = F.dx(e) * e.face < 0, over = F.p.y < e.y - 26; if (!behind && !over) return false;
    if (i > 2 && Math.abs(F.dx(e)) < 72 && e.burnT <= F.G.tick) { e.burnT = F.G.tick + 24; F.hurt(dmgOf(e, F, 0.3), e.x); F.sfx('hiss'); F.debris(F.p.x, F.p.y - 26, 3, EMBER); }
    return true;
  },
  ev(e, F, n, x) {
    if (n === 'stamp') { F.spawnFx('dust', x, e.y); F.sfx('thud'); } else if (n === 'dirt') { F.debris(x, e.y - 3, 4, CLOD); F.sfx('grind'); } else if (n === 'split') F.sfx('knock'); else if (n === 'trail') crack(e, F);
    else if (n === 'burst') { F.debris(e.x, e.y - 6, 8, CLOD); F.debris(e.x, e.y - 6, 4, EMBER); F.spawnFx('dust', e.x - 18, e.y); F.spawnFx('dust', e.x + 18, e.y); F.shake(3); F.sfx('slam'); }
    else if (n === 'crash') { F.debris(e.x, e.y - 16, 7, CLOD); F.sfx('knock'); } else if (n === 'fell') { F.spawnFx('dust', e.x, e.y); F.sfx('slam'); F.sfx('hiss'); }
    return true;
  },
}, { agile: false });
// there is nothing of it to see while it is under: only what it does to the floor
export default { ...base, draw(ctx, e, sx, sy, F) { if (e.state !== 'under') base.draw(ctx, e, sx, sy, F); } };
