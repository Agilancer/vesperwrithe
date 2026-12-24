// Knitbones, remade (painted by tools/art/foes/redo/bones/knitbones.mjs). It shambles in with its hands before it.
//   claw     both hands up over its head, held; down with all of them. Step back out of it
// Felled, it does not die: it drops to a heap of its own bones, harmless, that twitches, and unless the heap is struck it knits
// itself up again with better than half its life. Any blow on the heap, or on the bones before they are up, ends it.
// And two things of its own:
//   spring   from a few paces off it goes down on all fours like a cat at a hole, held; then along the floor at your shins, and
//            lies there on its face. Jump it, and it is yours
//   guard    swung at, it may cross its forearms before its skull: a light blow rattles them; a second goes home
import { bones, force, play, rest, close, level, clear, warded } from './_bones.js';
const BONE = ['#584456', '#8f7c7c', '#c5b59a', '#ebe1c2'], LIES = { collapse: 1, heap: 1, knit: 1 };
const asunder = (e, F) => e.state === 'collapse' || e.state === 'heap' || (e.state === 'knit' && F.frame(e) < 5);
const base = bones('knitbones', {
  free(e, F) {
    if (warded(e, F, 0.3, 62)) return; const ad = Math.abs(F.dx(e));
    if (e.cd <= 0 && e.ncd <= 0 && ad > 42 && ad < 112 && level(e, F, 24, 24) && F.p.onGround && clear(e, F, F.dx(e))) { F.face(e); if (play(e, F, 'spring')) { e.ncd = F.irnd(260, 400); return; } }
    if (e.cd <= 0 && ad < 36 && level(e, F, 40, 40)) { F.face(e); if (play(e, F, 'claw')) { F.sfx('groan'); return; } }
    if (!close(e, F, e.cd > 14 ? 56 : 25)) F.face(e);   // between blows it gives ground, and comes on again for the next
  },
  claw(e, F) { if (F.done(e)) rest(e, F, F.irnd(48, 90)); },
  spring(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  collapse(e, F) { if (F.done(e)) { force(e, F, 'heap'); e.lie = F.irnd(70, 90); } else if (e.at < 16) F.step(e, e.roll * 3.4); },   // his blow sends the heap clattering away along the stones: go after it, for it does not lie long
  heap(e, F) { if (--e.lie <= 0) { force(e, F, 'knit'); F.sfx('rise'); } },
  knit(e, F) { if (F.done(e)) { e.hp = Math.max(e.hp, Math.ceil(e.hpMax * 0.6)); e.pz = 0; e.ncd = 0; rest(e, F, 8); } },   // and it comes up out of it already crouched
  ev(e, F, v) { if (v === 'rattle') { if (F.seen(e, 20)) F.sfx('knock'); return true; } if (v === 'slide') { if (F.seen(e, 20)) F.sfx('step'); return true; } if (v === 'thud' && F.seen(e, 20)) { F.sfx('thud'); return true; } return false; },
});
export default { ...base,
  init(e, F) { base.init(e, F); e.ncd = 0; e.cd = F.irnd(4, 20); },   // it is down on all fours for him the moment he is near enough
  think(e, F) { base.think(e, F); if (asunder(e, F)) e.harmless = true; },
  noReel: (e) => !!LIES[e.state],
  hit(e, dmg, a, F) {
    if (asunder(e, F)) { e.hp = Math.min(e.hp, dmg); return true; }   // the heap struck: it flies apart
    if (e.hp - dmg <= 0) { e.hp = dmg + 1; F.releaseToken(e); e.tg = null; e.mv = null; e.hs = 0;   // (nor does the core's hop out of a string of blows carry it off its own fall)
      force(e, F, 'collapse'); e.kb = 0; e.roll = e.x < F.p.x ? -1 : 1; e.harmless = true; F.sfx('thud'); F.debris(e.x, e.y - 20, 4, BONE); return true; }
    return base.hit(e, dmg, a, F);
  },
  die(e, F) { base.die(e, F); F.sfx('thud'); F.debris(e.x, e.y - 8, 8, BONE); return true; },
};
