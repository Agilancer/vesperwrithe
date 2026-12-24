// The ghouls of the Gallowswood: grave-eaters. They only ever come up out of the earth, hands first (spawn 'earth');
// they crawl at him and spring, rake with both claws, and the Root-Gnawer goes back down into the ground and comes up
// under his feet. A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/ghouls.mjs.
import { family, go, since, once, blow, speedOf, toward, near } from './_elements.js';

const level = (e, F, d = 30) => Math.abs(F.dy(e)) < d;
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) { go(e, F, rest); e.cd = cd; } };
const HIDE = [-9999, -9999, 0, 0];
// coming up out of the ground: nothing to strike and nothing that strikes until it is out to the waist
function rising(e, F) {
  if (e.state !== 'rise') return false;
  if (F.frame(e) >= 3) { e.box = null; e.harmless = false; }
  if (F.done(e)) { e.box = null; e.harmless = false; go(e, F, 'idle'); e.cd = 30; } return true;
}
function rake(e, F) { if (e.state !== 'attack') return false; blow(e, F); if (once(e, F) === 0) F.sfx('swing'); done(e, F, 45); return true; }
// where the leap comes down is marked while it is up: the claws are out on the way down, not on the way up. Run in under it, or be off the place
const marked = (e, F) => { const T = Math.max(20, Math.round(-2 * e.vy / 0.25)), tx = e.x + e.vx * T, f = F.floorAt(tx, e.y - 60, e.y + 90); if (f !== null) F.rune(tx, f, T, { w: 30 }); };
function spring(e, F, vy, vmax) {
  if (e.state === 'crouch') { if (F.done(e)) { F.face(e); F.jump(e, vy, e.face * Math.min(vmax, Math.max(0.8, (Math.abs(F.dx(e)) - 8) / (vy * 8)))); go(e, F, 'air'); F.sfx('jump'); marked(e, F); } return true; }
  if (e.state === 'air') { if (e.vy > 1) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); F.sfx('land'); } return true; }
  if (e.state === 'land') { done(e, F, 40); return true; }
  return false;
}
function crawl(e, F, stop) { if (toward(e, F, undefined, stop)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); }
const up = (e, F) => { if (e.spawned === 'earth' || e.placed) { go(e, F, 'rise'); e.box = HIDE; e.harmless = true; F.sfx('rise'); } };

const fam = family('ghouls', 'The Grave-Eaters', {
  mireghoul: {
    name: 'Mire Ghoul', areas: ['woods'], hp: 24, atk: 9, def: 0, xp: 11, gold: [1, 5], w: 10, h: 36, spawn: 'earth', touch: 0.4, weak: ['holy', 'fire'], resist: ['dark', 'blood'], reel: 6,
    init: up,
    think(e, F) {
      if (rising(e, F) || rake(e, F) || spring(e, F, 3.8, 2.8)) return;
      const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && near(e, F, 34, 30)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && e.ground && dx > 50 && dx < 110 && level(e, F, 40)) { F.face(e); return go(e, F, 'crouch'); }
      crawl(e, F, 22);
    },
  },
  lankghast: {
    name: 'Lank Ghast', areas: ['woods'], hp: 36, atk: 12, def: 0, xp: 18, gold: [2, 7], w: 10, h: 54, spawn: 'earth', touch: 0.4, weak: ['holy', 'fire'], resist: ['dark', 'blood'], rare: 0.35, reel: 4,
    // it does not walk: it bounds, high and far, at where he is standing, and rakes where it lands
    init: up,
    think(e, F) {
      if (rising(e, F) || rake(e, F)) return;
      if (e.state === 'land' && F.done(e) && near(e, F, 50, 30)) { F.face(e); return go(e, F, 'attack'); }
      if (spring(e, F, 5.4, 4)) return;
      if (e.cd <= 0 && near(e, F, 44, 30)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && e.ground && F.seen(e, -10)) { F.face(e); e.cd = 20; return go(e, F, 'crouch'); }
      F.face(e); if (e.state !== 'idle') go(e, F, 'idle');
    },
  },
  rootgnawer: {
    name: 'Root-Gnawer', areas: ['woods'], hp: 28, atk: 10, def: 1, xp: 14, gold: [1, 6], w: 11, h: 36, spawn: 'earth', touch: 0.4, weak: ['fire', 'slash'], resist: ['earth', 'dark'], reel: 6,
    init: up,
    // it goes down into the ground (a mound running under the turf toward him) and comes up beneath him, jaws first
    think(e, F) {
      if (rising(e, F) || rake(e, F)) return;
      if (e.state === 'sink') { if (F.frame(e) >= 2) { e.box = HIDE; e.harmless = true; } if (F.done(e)) { go(e, F, 'under'); e.tx = F.p.x; } return; }
      if (e.state === 'under') {
        if (since(e) % 6 === 0) F.spawnFx('dust', e.x, e.y);
        const d = F.p.x - e.x; if (since(e) < 90 && Math.abs(d) > 4) { e.face = Math.sign(d); F.walk(e, 1.8); }
        if (since(e) > 30 && (Math.abs(d) < 6 || since(e) > 90)) { go(e, F, 'burst'); e.box = null; e.harmless = false; F.spawnFx('mound', e.x, e.y + 1, { front: true }); F.sfx('rise'); F.shake(2); }
        return;
      }
      if (e.state === 'burst') { blow(e, F); done(e, F, 80); return; }
      const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && near(e, F, 32, 26)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && dx > 70 && dx < 200 && level(e, F, 30) && e.ground) { e.cd = 60; return go(e, F, 'sink'); }
      crawl(e, F, 22);
    },
  },
});
// underground it is not drawn at all (the mound it pushes up is)
fam.draw = (ctx, e, sx, sy, F) => { if (e.state === 'under') return; F.drawAnim(ctx, e, sx, sy); };
export default fam;
