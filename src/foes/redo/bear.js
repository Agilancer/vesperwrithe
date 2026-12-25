// The Cave Bear, remade (painted by tools/art/foes/redo/beasts/bear.mjs). As it did: it lumbers after him, and close to goes up to its full height, is held there, and brings both paws down;
// whoever got round behind it meanwhile it rounds on; and one who stands off has the whole of it flung at him, and then it lies there. New:
//   wide     up on its hind legs with its arms out, two steps on to him like that, and they shut at the height of his breast. Duck, or be out of them; it stands and looks into its empty arms
//   guard    its hump to him and its head down behind its own foreleg: one light blow is lost in the fur
import { own, play, rest, begin, ahead } from './_own.js';
import { pays, open } from '../_beats.js';
export default own('bear', {
  ring: 'thud', knell: 'thud', fell: 'groan', lands: 'slam', wide: 26, poise: 0.3, guard: { odds: 0.24, r: 80, cd: [280, 400] }, steady: () => true,
  each(e) { e.liveCycle = true; e.harmless = /^(spent|spread|hug|fling|maul)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { if (v === 'crash') { F.shake(5); F.spawnFx('dust', x, e.y); F.spawnFx('dust', e.x - e.face * 22, e.y); } void y; },
  maul(e, F) {
    if (F.frame(e) < 3) F.face(e); if (F.frame(e) === 5 && !e.fell5) { e.fell5 = 1; F.shake(5); F.spawnFx('dust', e.x + e.face * 34, e.y); F.spawnFx('dust', e.x + e.face * 48, e.y); }
    if (!F.done(e)) return; e.fell5 = 0; F.releaseToken(e); const d = Math.abs(F.dx(e)); if (!ahead(e, F) && d < 66 && Math.abs(F.dy(e)) < 50) { F.face(e); if (begin(e, F, 'round', 'melee', 120)) return; } rest(e, F, F.irnd(40, 76));
  },
  round(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 76)); },
  gather(e, F) {
    if (F.frame(e) < 2) F.face(e); if (!e.marked) { e.marked = 1; e.y1 = F.floorAt(F.p.x, F.p.y - 30, F.p.y + 60) ?? F.p.y; F.rune(F.p.x, e.y1, 60, { w: 56 }); e.x1 = F.p.x; }
    if (F.done(e)) { e.marked = 0; F.jump(e, 3.8, F.clamp((e.x1 - e.x) / 30, -4.4, 4.4)); play(e, F, 'fling'); F.trail(e, 16); }
  },
  fling(e, F) { if (e.y < e.y1 - 8) e.dropT = F.G.tick + 2; if (e.ground && e.tm > 3) { F.shake(5); F.sfx('slam'); F.spawnFx('dust', e.x + 22, e.y); F.spawnFx('dust', e.x - 22, e.y); F.releaseToken(e); play(e, F, 'spent'); e.rt = 44; } else if (e.tm > 160) rest(e, F, 40); },
  spread(e, F) { const i = F.frame(e); if (i < 3) F.face(e); if ((i === 2 || i === 4) && Math.abs(F.dx(e)) > 26) F.step(e, e.face * 1.1); if (F.done(e)) play(e, F, 'hug'); },
  hug(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'empty', 'spent'); e.rt = 50; } },
  spent(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(40, 76)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e); e.fell5 = e.marked = 0;
    if (e.cd <= 0 && dy < 70) {
      if (d < 84 && e.ncd <= 0 && dy < 30) { if (begin(e, F, 'wide', 'melee', 210, F.irnd(420, 640), 'spread')) return; }
      else if (d < 74) { if (begin(e, F, 'maul', 'melee', 170)) return; }
      else if (d > 96 && d < 170 && F.seen(e) && begin(e, F, 'gather', 'melee', 190)) return;
    }
    if (d > 54 && F.walk(e, 0.8)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { turns: false });
