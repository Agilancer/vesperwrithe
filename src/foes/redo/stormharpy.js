// The Storm Harpy, remade (painted by tools/art/foes/redo/sky/stormharpy.mjs). As she did, she hangs off out of reach, her wings go up behind her,
// and three feathers go out of them like knives, down three lines he has been shown. New:
//   shriek  she lies back on the air with both feet thrown out before her, and screams; then down she comes and along the floor with her claws
//           open, past him and up again. Jump her, or strike her as she comes: she is as low as she will ever be
//   guard   both wings folded across her: one light blow is lost in the feathers
import { own, play, rest, begin, set, slow, hover } from './_own.js';
const QUILL = set('stormharpy', 'quill', 16), dir16 = (vx, vy) => ((Math.round((Math.atan2(vy, vx) / Math.PI) * 8) % 16) + 16) % 16;
export default own('stormharpy', {
  poise: 0.18, ring: 'swing', fell: 'squeal', lands: 'thud', wide: 16, guard: { odds: 0.34, r: 64, cd: [200, 300] },
  each(e) { e.harmless = e.state === 'skim' || e.state === 'pull' || e.state === 'shriek'; },
  // the three lines her feathers will take are drawn while her wings go up: one through him, one to each side. He steps between two
  ev(e, F, v, x, y) {
    if (v !== 'throw') return;
    for (let i = -1; i <= 1; i++) { const tx = (e.tx ?? F.p.x) + i * 46, a = Math.atan2((e.ty ?? F.p.y) - 6 - y, tx - x), vx = Math.cos(a) * 4, vy = Math.sin(a) * 4; F.shoot(e, { x, y, vx, vy, r: 3, life: 130, parry: true, stick: 26, token: true, frames: [QUILL[dir16(vx, vy)]], dur: 9, dmg: Math.ceil(F.st(e).atk * 0.8) }); }
  },
  attack(e, F) {
    slow(e, F, 0.8);
    if (!e.told) { e.told = true; e.tx = F.p.x; e.ty = F.floorAt(e.tx, F.p.y - 4, F.p.y + 140) ?? F.p.y; const x = e.x + e.face * 12, y = e.y - 26; for (let i = -1; i <= 1; i++) F.rune(x, y, 28, { to: [e.tx + i * 46, e.ty - 2] }); }
    if (F.done(e)) rest(e, F, F.irnd(70, 110));
  },
  // she draws off to her distance while she screams, and comes down to the height of his breast
  shriek(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 104, p.y - 34, 0.08, 1.5); F.face(e); if (F.done(e)) { F.face(e); e.x0 = p.x; e.y0 = F.floorAt(p.x, p.y - 4, p.y + 140) ?? p.y; e.vy = 0; play(e, F, 'skim'); F.sfx('dash'); } },
  skim(e, F) {
    const x0 = e.x; e.vx = e.face * Math.min(3.8, 1.4 + e.tm * 0.2); e.vy = F.clamp((e.y0 - 1 - e.y) * 0.16, -2.4, 3); F.move(e); if (F.G.tick % 6 === 0 && Math.abs(e.y0 - e.y) < 6) F.spawnFx('dust', e.x - e.face * 6, e.y0);
    if ((e.x - e.x0) * e.face > 64 || e.tm > 90 || (e.tm > 6 && Math.abs(e.x - x0) < 0.4)) play(e, F, 'pull');
  },
  pull(e, F) { F.fly(e, e.x + e.face * 10, e.y0 - 56, 0.09, 1.9); if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  // the first thing she does to a man who comes on is the scream and the claws
  init(e) { e.ncd = 40; },
  free(e, F) {
    const d = Math.abs(F.dx(e)); hover(e, F, 100, 56, 0.05, 1.3); if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d < 150 && F.p.onGround && begin(e, F, 'shriek', 'melee', 230, F.irnd(240, 380))) return;
    if (d < 170) { e.told = false; begin(e, F, 'attack', 'ranged'); }
  },
}, { turns: false });
