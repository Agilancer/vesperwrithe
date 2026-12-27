// The Duskrend, remade (painted by tools/art/foes/redo/lycans/duskrend.mjs): the masked wolf of the Rookeries, in his cape. He fights as he did
// (_moonpack.js), and his own word is still nightfall: gathered under the cape, then off the floor and through you, a hand across and both hands down.
// And two things of his own, both of them the cape's:
//   whirl   he draws the hem up over his nose like a villain in a play, nothing of him but the mask and two eyes; and then he comes at you spinning, the
//           cape stood out flat all round him at the height of your head. Duck it, or be out of its road. It goes round once more than he does, and
//           comes down over his own head: he cannot see, and feels about for you, and takes double till he has it off
//   ole     he holds it out to one side and shakes it: come, then. A light blade goes into the cloth, and he steps by you and is behind you.
//           A heavy blow, fire, silver, or one from behind finds him
import { wolf, glint, done, go, since, fresh, blow } from './_moonpack.js';

const spun = (e, F) => { go(e, F, 'tangle'); e.noNav = false; F.sfx('swing'); };
export default wolf('duskrend', {
  at: 104, daze: 'spent', firm: /^(nightfall|drac|whirl|tangle|unveil|dash|attack|bite|upclaw)$/,
  special(e, F) { glint(e, F, 24, [-46, -76]); go(e, F, 'nightfall'); },
  own: { near: 50, far: 170, rest: [420, 600], begin(e, F) { go(e, F, 'drac'); glint(e, F, 28, [22, -70]); F.sfx('growl'); } },
  guard: {
    odds: 0.4, begin(e, F) { F.face(e); go(e, F, 'ole', 'olein'); e.guarding = true; e.oleT = F.irnd(58, 84); e.guardCd = F.irnd(260, 380); F.sfx('swing'); },
    struck(e, F, a) { F.sfx('swing'); if (a && (a.echo || a.soft)) return; e.guarding = false; go(e, F, 'pass', 'olehit'); },
  },
  DO: {
    nightfall(e, F) {
      const i = F.frame(e), n = fresh(e, F); if (i < 2) F.face(e); if (n === 3 || n === 5) { e.hd = false; F.sfx('swing'); if (n === 3) F.trail(e, 14); } if (n === 6) { F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x + e.face * 38, e.y); }
      if (i >= 3 && i <= 5) F.walk(e, 4); blow(e, F); if (F.done(e)) done(e, F, 48);
    },
    drac(e, F) { if (F.frame(e) < 3) F.face(e); fresh(e, F); if (F.done(e)) { go(e, F, 'whirl'); e.noNav = true; F.sfx('swingHeavy'); } },
    whirl(e, F) {
      e.harmless = true; e.straight = true; e.noNav = true; const n = fresh(e, F); if (n === 0) F.sfx('swing'); if (n === 2) F.spawnFx('dust', e.x, e.y); blow(e, F);
      const x = e.x, on = F.walk(e, 3); if ((!on && Math.abs(e.x - x) < 0.5) || since(e) > 46 || (e.x - F.p.x) * e.face > 62) spun(e, F);
    },
    tangle(e, F) { e.harmless = true; if (F.done(e)) { F.releaseToken(e); go(e, F, 'spent'); e.spentT = e.rage ? 72 : 92; F.sfx('groan'); } },
    spent(e, F) { e.harmless = true; if (since(e) >= e.spentT) go(e, F, 'unveil'); },
    unveil(e, F) { if (fresh(e, F) === 1) F.sfx('swing'); if (F.done(e)) { F.face(e); done(e, F, 26); } },
    ole(e, F) { e.harmless = true; if (e.anim === 'olein') { if (F.done(e)) F.anim(e, 'ole', true); } else if (since(e) >= e.oleT) { e.guarding = false; done(e, F, 14); } },
    // the bull goes by. (Six steps, and only if there is somewhere to go)
    pass(e, F) { e.harmless = true; e.straight = true; if (since(e) < 11) F.walk(e, 6); if (F.done(e)) { F.face(e); done(e, F, 30); } },
  },
});
