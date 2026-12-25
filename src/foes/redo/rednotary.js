// The Red Notary, remade (painted by tools/art/foes/redo/wake4/rednotary.mjs): a court coat with no head in its ruff, and the head hanging before
// it from the whole of his own backbone. As he did, he lifts his far hand and throws his head at you the length of his spine, and hauls it in. New:
//   turn    if you slip in past it, the head may turn itself about out there and come home at your back. Duck: it comes back at the height it went
//   flail   he takes himself by the spine, whirls his head twice round over him (the marked half-moment is when it is drawn back), and brings it
//           down before him; it lies there a good while with its eyes shut
//   guard   the ledger held up before him: one light blow is entered in it. A heavy one goes through
import { own, rest, begin, play } from './_own.js';
const level = (e, F, h = 30) => Math.abs(F.dy(e)) < h;
export default own('rednotary', {
  poise: 0.3, ring: 'knock', fell: 'groan', lands: 'thud', wide: 20, guard: { odds: 0.3, r: 70, cd: [260, 380] },
  init(e, F) { e.cd = F.irnd(20, 50); e.ncd = F.irnd(60, 160); },
  ev(e, F, name, x) { if (name === 'slam') { F.shake(3); for (const d of [-8, 8]) F.spawnFx('dust', x + d, e.y); } },
  cast(e, F) {
    if (e.tm < 14) F.face(e); if (!F.done(e)) return; const d = F.dx(e) * e.face;
    play(e, F, d > 8 && d < 96 && level(e, F) && Math.random() < 0.6 ? 'turn' : 'home');
  },
  turn(e, F) {
    if (!e.hd) e.sent = 0; else if (!e.sent) { e.sent = 1; const p = F.p; if ((p.state === 'hurt' || p.state === 'flinch') && p.vx * e.face > 0) p.vx = -p.vx; }   // bitten from behind, he is thrown before the head, back toward its owner
    if (F.done(e)) rest(e, F, F.irnd(52, 78));
  },
  home(e, F) { if (F.done(e)) rest(e, F, F.irnd(46, 72)); },
  flail(e, F) { if (e.fi < 9) { F.face(e); const d = Math.abs(F.dx(e)); if (e.fi > 0 && d > 66) F.step(e, e.face * 0.7); } if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && level(e, F) && F.seen(e)) {
      if (e.ncd <= 0 && d > 24 && d < 96 && F.p.onGround && begin(e, F, 'flail', 'melee', 220, F.irnd(420, 620))) return;
      if (d > 34 && d < 112 && begin(e, F, 'cast', 'ranged', 200)) return;
      if (d <= 34 && F.hopBack(e)) { e.cd = 6; return; }   // too near to throw it: he gives himself room
    }
    if (d > 84 && d < 312 && !F.queued(e, 60) && F.walk(e, 0.8)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (d < 46 && !F.step(e, -e.face * 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { turns: false });   // his own blows and no others: the core knows no way to bring his picture home after one
