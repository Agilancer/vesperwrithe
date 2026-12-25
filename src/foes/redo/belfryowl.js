// The Belfry Owl, remade (painted by tools/art/foes/redo/sky/belfryowl.mjs). As it did, it sleeps on its feet; when he comes near, or strikes it, its eyes open, its wings go up behind it, and it
// screams at him: a ring that comes on along the floor of the loft (over it). Then it hunts him on soft wings, always from behind his back; nothing is heard of it, and only the place where it will
// strike is dark on the floor (be off it). Twice; and it labours home, blown, and sleeps. New:
//   hang     before it goes home it comes round before him, to the height of his face, and hangs there with its wings thrown up, both feet open and its bell going; and comes straight in. Duck
//   guard    it turns its back, wings shut, and looks at him over it: one light blow is lost in the feathers
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const SCREAM = set('belfryowl', 'scream', 6), UP = 36;
const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.p.y, ceil = (F, y) => Math.max(y, F.G.cam.y + 40, 34);
const wake = (e, F) => { F.face(e); e.swoops = 0; play(e, F, 'attack'); };
const hover = (e, F, x, y, a, m) => F.fly(e, x, y + Math.sin(e.t * 0.05) * 3, a, m);
const blown = (e, F) => { F.releaseToken(e); e.swoops = 2; play(e, F, 'spent'); };
export default own('belfryowl', {
  ring: 'toll', fell: 'squeal', lands: 'thud', wide: 20, guard: { odds: 0.3, r: 62 },
  init(e, F) { e.hx = e.x; e.hy = e.y; e.swoops = 0; play(e, F, 'perch'); },
  each(e) { e.liveCycle = true; e.harmless = /^(perch|attack|hush|come|hang|snatch|spent|home)$/.test(e.state); },
  hit(e, dmg, a, F) { if (e.state === 'perch' && e.hp > dmg) { wake(e, F); return true; } pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { F.shoot(e, { x, y, vx: e.face * 1.7, vy: 0, ghost: true, pierce: true, token: true, r: 10, life: 40, frames: SCREAM, dur: 7, dmg: Math.ceil(F.st(e).atk * 0.6) }); },
  perch(e, F) { e.vx = e.vy = 0; e.x = e.hx; e.y = e.hy; if (e.tm > 40 && Math.abs(F.dx(e)) < 150 && Math.abs(F.dy(e)) < 100 && F.seen(e) && !F.p.dead) wake(e, F); },
  attack(e, F) { e.vx = e.vy = 0; if (F.done(e)) rest(e, F, 60); },
  hush(e, F) { F.face(e); hover(e, F, e.tx - e.face * 74, ceil(F, F.p.y - 74), 0.1, 1.8); if (e.tm >= 26) { e.ty = floorBy(F, e.tx) - 12; const dx = e.tx - e.x, dy = e.ty - e.y, d = Math.hypot(dx, dy) || 1; e.ux = (dx / d) * 3.2; e.uy = (dy / d) * 3.2; if (Math.abs(dx) > 4) e.face = Math.sign(dx); play(e, F, 'swoop'); } },
  swoop(e, F) { e.vx = e.ux; e.vy = e.uy; F.move(e); if (e.y >= e.ty - 4 || e.tm > 60 || F.solid(e.x, e.y + 4)) { e.swoops++; rest(e, F, 80); } },
  come(e, F) { const s = e.side; e.y0 = floorBy(F, F.p.x) - UP; F.face(e); F.fly(e, F.p.x + s * 84, e.y0, 0.1, 2.4); if ((Math.abs(e.y - e.y0) < 6 && Math.abs(Math.abs(F.dx(e)) - 84) < 26) || e.tm > 110) play(e, F, 'hang'); },
  hang(e, F) { F.face(e); const d = Math.abs(F.dx(e)); F.fly(e, e.x - e.face * (d < 74 ? 10 : 0), e.y0, 0.12, 1.4); if (F.done(e)) { play(e, F, 'snatch'); e.x0 = F.p.x; F.sfx('dash'); } },
  snatch(e, F) { const x = e.x; e.vx = e.face * Math.min(4.4, 1.6 + e.tm * 0.3); e.vy = F.clamp((e.y0 - e.y) * 0.1, -1, 1); F.move(e); if ((e.x - e.x0) * e.face > 66 || e.tm > 70 || (e.tm > 5 && Math.abs(e.x - x) < 0.5)) blown(e, F); },
  spent(e, F) { e.vx *= 0.93; e.vy = -0.1; F.move(e); if (e.tm > 44) play(e, F, 'walk', 'home'); },
  home(e, F) { e.face = Math.sign(e.hx - e.x) || e.face; F.fly(e, e.hx, e.hy, 0.1, 1.6); if (Math.abs(e.x - e.hx) < 4 && Math.abs(e.y - e.hy) < 4) { e.x = e.hx; e.y = e.hy; e.swoops = 0; e.vx = e.vy = 0; play(e, F, 'perch'); } },
  free(e, F) {
    const p = F.p; if (e.swoops >= 2) {
      if (e.ncd <= 0 && p.onGround && Math.abs(F.dx(e)) < 200 && F.seen(e) && e.cd <= 40 && begin(e, F, 'walk', 'melee', 320, F.irnd(420, 640))) { e.state = 'come'; e.side = F.solid(p.x + p.face * 96, p.y - 50) ? -p.face : p.face; return; }
      if (e.cd <= 0) blown(e, F); else { F.face(e); hover(e, F, p.x - p.face * 90, ceil(F, p.y - 84), 0.08, 1.8); if (e.anim !== 'walk') F.anim(e, 'walk'); } return; }
    F.face(e); hover(e, F, p.x - p.face * 76, ceil(F, p.y - 80), 0.08, 1.8); if (e.anim !== 'walk') F.anim(e, 'walk');
    if (e.cd <= 0 && F.seen(e) && begin(e, F, 'hush', 'melee', 200)) { e.tx = p.x; F.rune(e.tx, floorBy(F, e.tx), 34, { w: 26 }); }
  },
});
