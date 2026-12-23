// The Duellist Bones, remade (painted by tools/art/foes/redo/bones/bonesabre.mjs). As he did, he keeps his measure, lunges from outside it, cuts
// down and up again from inside it, and skips back. New:
//   fleche   he brings his heels together and salutes; the point comes level, and he runs it through whatever stands breast high before him. Duck
//            under it, or walk off; he is a long way past, and out of breath
//   guard    his cape thrown out over his arm: one light blow is lost in the cloth, and often as not he lunges out from behind it
import { own, play, rest, begin } from './_own.js';
export default own('bonesabre', {
  poise: 0.16, ring: 'swing', fell: 'knock', lands: 'clank', wide: 18, guard: { odds: 0.36, r: 60, cd: [150, 240] },
  each(e, F) {
    if (e.state === 'jolt' && F.done(e) && F.rnd() < 0.5) begin(e, F, 'lunge');
    const i = F.frame(e); e.harmless = e.state === 'fleche' && i > 4 && i < 12; if (e.state === 'fleche' && i > 5 && i < 11 && F.G.tick % 5 === 0) F.spawnFx('dust', e.x - e.face * 8, e.y);
  },
  slash(e, F) { if (e.fi === 4) e.hd = false; if (F.done(e)) { rest(e, F, F.irnd(70, 110)); if (F.rnd() < 0.5) this.skip(e, F); } },
  lunge(e, F) { if (F.done(e)) { rest(e, F, F.irnd(60, 100)); if (F.rnd() < 0.6) this.skip(e, F); } },
  fleche(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  skip(e, F) { F.jump(e, 2.6, -e.face * 1.8); play(e, F, 'hop'); },
  hop(e, F) { if ((e.ground && e.tm > 4) || e.tm > 60) { e.vx = 0; rest(e, F); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 50 && d < 108 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'fleche', 'melee', 190, F.irnd(460, 700))) return;
    if (e.cd <= 0 && dy < 34 && d < 40 && begin(e, F, 'slash')) return;
    if (e.cd <= 0 && dy < 30 && d >= 40 && d < 72 && begin(e, F, 'lunge')) return;
    const v = d > 56 ? 0.8 : d < 34 ? -0.6 : 0; if (v && F.walk(e, v)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
