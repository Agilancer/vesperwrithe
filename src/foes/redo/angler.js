// The Lure Angler, remade (painted by tools/art/foes/redo/deep/angler.mjs). As it did, it stands swinging its light, comes nearer, and throws itself at him jaw first. The first blow it takes from before
// strikes its light out: it threshes, and runs blind at where he was with its mouth open, and then does not know where it is. New:
//   whirl    while it has its light: it winds it back on the stalk, further and further, and lets it go round level at the height of his head. Duck, or be out of its reach. It hangs its head after
//   guard    its jaws shut like a gate and its nose down: one light blow rings on the teeth (and does not put the light out)
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
const clip = (e, F, name) => { if (e.dark) name += '2'; if (e.anim !== name) F.anim(e, name); };
export default own('angler', {
  ring: 'knock', fell: 'squelch', lands: 'squelch', wide: 14, guard: { odds: 0.26, r: 54 }, steady: (e) => e.state === 'blind',
  init(e, F) { e.ncd = F.irnd(60, 200); },
  each(e, F) { e.liveCycle = true; e.harmless = /^(attack|whirl|thresh|blind|dazed|spent)$/.test(e.state); if (e.dark && (e.anim === 'idle' || e.anim === 'walk')) F.anim(e, e.anim + '2'); },
  hit(e, dmg, a, F) { if (!e.dark && !a.quiet && F.dx(e) * e.face > 0 && e.hp > dmg) { e.dark = 1; e.lit9 = 40; F.spawnFx('spark', e.x + e.face * 16, e.y - 40); F.sfx('glint'); } pays(e, F, dmg, a); if (open(e)) return true; },
  attack(e, F) { if (F.done(e)) rest(e, F, 60); },
  whirl(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  thresh(e, F) { if (e.tm < 22) F.face(e); if (F.done(e)) { play(e, F, 'blind'); F.sfx('dash'); } },
  blind(e, F) { e.kb = 0; if (!F.walk(e, 3)) { F.shake(3); F.sfx('thud'); e.tm = 99; } if (e.tm > 52 || (e.x - F.p.x) * e.face > 60) { F.releaseToken(e); play(e, F, 'dazed'); } },
  dazed(e, F) { if (e.tm > 56) rest(e, F, 40); },
  spent(e, F) { if (e.tm > 46) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.lit9 > 0) { e.lit9--; if (begin(e, F, 'thresh', 'melee', 200)) { F.telegraph(e, 'heavy', 28, { hold: false }); e.lit9 = 0; return; } }
    if (e.cd <= 0 && F.seen(e) && dy < 28) {
      if (!e.dark && e.ncd <= 0 && d < 40 && begin(e, F, 'whirl', 'melee', 180, F.irnd(340, 520))) return;
      if (d < 42 && begin(e, F, e.dark ? 'attack2' : 'attack')) { e.state = 'attack'; return; }
    }
    if (d > 110 && e.tm % 240 < 60) return clip(e, F, 'idle');
    clip(e, F, d > 30 && F.walk(e, F.st(e).speed || 0.5) ? 'walk' : 'idle');
  },
});
