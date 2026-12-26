// The Anvilhead, remade (painted by tools/art/foes/redo/constructs/anvilhead.mjs). As it did: down on its hams, and over in one great leap onto the place he
// stood, both sledges into the flags, where they stay a while; and every other time it gets its horn down and runs at him, and is giddy after. New:
//   raise    one sledge goes up over its own head and reddens; and it strikes itself, and the sparks go out over the floor before it. Step in under them, or stand off
//   guard    the anvil's face turned to him: one light blow rings on it
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const SLUG = set('anvilhead', 'slug', 16), IRON = ['#1c1726', '#2c2438', '#443850', '#7e8ca8'], idx = (vx, vy) => ((Math.round(Math.atan2(vy, vx) / (Math.PI / 8)) % 16) + 16) % 16;
const level = (e, F, up, down) => { const d = F.dy(e); return d > -up && d < down; };
const fly = (s, F) => { s.frames = [SLUG[idx(s.vx, s.vy)]]; if (s.t % 5 === 0) F.spawnFx('spark', s.x, s.y); };
const giddy = (e, F) => { F.releaseToken(e); play(e, F, 'dazed'); };
export default own('anvilhead', {
  ring: 'anvil', fell: 'clang', lands: 'slam', wide: 18, poise: 0.35, guard: { odds: 0.28, r: 74, cd: [260, 380] }, steady: () => true,
  each(e) { e.liveCycle = true; e.harmless = /^(spent|stuck|dazed|raise|peen|butt|leap|smash)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'sparks') { F.shake(4); const f = e.face, dmg = Math.ceil(F.st(e).atk * 0.7); for (const [vx, vy] of [[1.1, -2.4], [1.7, -1.7], [2.4, -1.9], [3, -1.1]]) F.shoot(e, { x, y, vx: vx * f, vy, g: 0.15, r: 4, dmg, token: true, life: 120, frames: [SLUG[idx(vx * f, vy)]], dur: 99, think: fly, onEnd: (s, G) => G.spawnFx('spark', s.x, s.y) }); }
    else if (v === 'crumble' || v === 'crash') { F.debris(x, y, 9, IRON); if (v === 'crash') F.shake(5); }
  },
  crouch(e, F) { if (F.done(e)) { F.face(e); play(e, F, 'leap'); F.jump(e, 6, F.clamp(F.dx(e) / 48, -3, 3)); e.y1 = F.floorAt(F.p.x, F.p.y - 20, F.p.y + 60) ?? e.y; F.rune(F.p.x, e.y1, 46, { w: 34 }); } },
  leap(e, F) { if (e.y < e.y1 - 8) e.dropT = F.G.tick + 2; if (e.ground && e.tm > 4) { play(e, F, 'smash'); F.shake(6); F.spawnFx('dust', e.x + 16, e.y); F.spawnFx('dust', e.x - 16, e.y, { flip: true }); F.debris(e.x + e.face * 34, e.y - 2, 6, IRON); } else if (e.tm > 200) rest(e, F, 40); },
  smash(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'stuck'); } },
  stuck(e, F) { if (e.tm > 48) rest(e, F, F.irnd(30, 50)); },
  lower(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { play(e, F, 'butt'); e.x0 = F.p.x; F.sfx('dash'); F.trail(e, 40); } },
  butt(e, F) { if (e.tm % 8 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y); if (!F.walk(e, 3.1, true)) { F.shake(5); F.debris(e.x + e.face * 22, e.y - 28, 8, IRON); F.sfx('clang'); giddy(e, F); } else if (e.tm > 60 || (e.x - e.x0) * e.face > 44) giddy(e, F); },
  dazed(e, F) { if (e.tm > 60) rest(e, F, F.irnd(20, 40)); },
  raise(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'peen'); },
  peen(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 46) rest(e, F, F.irnd(40, 60)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d > 34 && d < 130 && level(e, F, 30, 24) && F.seen(e)) { if (begin(e, F, 'raise', 'melee', 190, F.irnd(420, 640))) return; }
      else if (d > 60 && d < 170 && level(e, F, 24, 24) && F.seen(e) && (e.n = (e.n || 0) + 1) % 2 === 0) { if (begin(e, F, 'lower', 'melee', 200)) return; }
      else if (d > 30 && d < 180 && level(e, F, 80, 40) && begin(e, F, 'crouch', 'melee', 190)) return;
    }
    if (d > 60 && F.walk(e, 0.32)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { turns: false });
