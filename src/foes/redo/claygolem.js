// The Clay Golem, remade (painted by tools/art/foes/redo/constructs/claygolem.mjs). As it did: it comes on at its own pace, both fists go up over its
// head and come down; and every second time he stands off, it gathers itself on its hams and drops on the place it has marked. New:
//   grasp   down on one knee, one arm sunk in the floor to the elbow: a hand of clay comes up out of the flags where he was standing. Step off the
//           mark; and while its arm is in the floor it can do nothing else
//   guard   both forearms up before its face: one light blow sinks in and is lost there
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const HAND = set('claygolem', 'hand', 7), CLAY = ['#5e3428', '#844e36', '#a86c48', '#c88e62'];
const near = (e, F, up, down = 24) => { const d = F.dy(e); return d > -up && d < down; };
// the hand: up through the flags, shut on whoever is there, and down again
function reach(s, F) { const p = F.p, i = Math.floor(s.t / 4); if (i >= 2 && i < 5 && !s.done && !p.dead && Math.abs(p.x - s.x) < 18 && p.y - s.y < 6 && p.y - s.y > -32) { s.done = true; F.hurt(s.dmg, s.x); } if (s.t === 4) { F.sfx('grind'); F.shake(2); F.debris(s.x, s.y - 4, 5, CLAY); } }
export default own('claygolem', {
  ring: 'squelch', fell: 'groan', lands: 'slam', wide: 20, poise: 0.35, guard: { odds: 0.3, r: 70, cd: [260, 380] },
  steady: () => true,
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'spent'; },
  ev(e, F, v, x, y) {
    if (v === 'slam') { F.spawnFx('dust', x, e.y); F.shake(5); F.sfx('slam'); F.debris(x, e.y - 2, 6, CLAY); } else if (v === 'crumble') { F.shake(3); F.debris(x, y, 8, CLAY); F.spawnFx('dust', x, e.y); }
    else if (v === 'hand') e.mkh = F.shoot(e, { x: e.mkx, y: e.mky, r: -99, ghost: true, pierce: true, frames: HAND, dur: 4, life: 27, think: reach, flip: e.face < 0, dmg: Math.ceil(F.st(e).atk * 0.9) });
  },
  // gathered; then up, and down on the mark
  heave(e, F) { if (!F.done(e)) return; F.jump(e, 6.6, F.clamp((e.mkx - e.x) / 46, -2.4, 2.4)); play(e, F, 'stamp'); },
  stamp(e, F) {
    if (e.y < e.mky - 8) e.dropT = F.G.tick + 1;   // past any ledge over the mark: it comes down on the floor he stands on
    if (e.vy > 0 && !e.hd && F.strike(e, [-16, -40, 32, 40])) e.hd = true;
    if (e.ground && e.tm > 4) { F.releaseToken(e); if (!e.hd && F.strike(e, [-58, -14, 116, 14], Math.ceil(F.st(e).atk * 0.8))) e.hd = true; for (const d of [-52, -26, 26, 52]) F.spawnFx('dust', e.x + d, e.y); F.shake(6); F.sfx('slam'); play(e, F, 'spent'); }
  },
  spent(e, F) { if (e.tm > 54) rest(e, F, F.irnd(40, 64)); },
  slam(e, F) { if (F.done(e)) rest(e, F, F.irnd(64, 88)); },
  grasp(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)); F.face(e);
    if (e.cd <= 0 && e.ground) {
      if (e.ncd <= 0 && d > 50 && d < 180 && near(e, F, 60, 40) && p.onGround && F.seen(e)) { const f = F.floorAt(p.x, p.y - 12, p.y + 12); if (f !== null && begin(e, F, 'grasp', 'ranged', 150, F.irnd(420, 640))) { e.mkx = p.x; e.mky = f; F.rune(p.x, f, 44, { w: 30 }); return; } }
      if (d > 40 && d < 120 && near(e, F, 12, 12) && F.seen(e) && (e.n = (e.n || 0) + 1) % 2 && begin(e, F, 'heave', 'melee', 220)) { e.mkx = p.x; e.mky = e.y; F.rune(p.x, e.y, 62, { w: 40 }); return; }
      if (d < 46 && near(e, F, 60) && begin(e, F, 'slam', 'melee', 120)) return;
    }
    if (d > 34 && F.walk(e, 0.326 * 1.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { turns: false }, {
  // the hand comes up in front of him, not behind his legs
  front(ctx, e, sx, sy, F) { const s = e.mkh; if (s && !s.dead && s.t < s.life) F.drawFrame(ctx, e, HAND[Math.min(6, Math.floor(s.t / 4))], sx + s.x - e.x, sy + s.y - e.y, s.flip, null); },
});
