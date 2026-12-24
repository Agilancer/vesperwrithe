// The Wall Archer, remade (painted by tools/art/foes/redo/soldiery/wallarcher.mjs). He stands on the wall-walk where the builder
// set him, and there he stays: no blow moves him a pixel, and he neither leaps nor gives way.
//   attack, attackdown  nocked, half drawn, full drawn and held with a light on the arrow's head, loosed: level, or down at you
// and two things of his own:
//   attackhigh  he leans back and looses up over everything; where you stood then is marked on the floor, and the arrow comes
//               down there a second later. Step off the mark
//   guard       swung or shot at, he may go down behind the line of the parapet, no taller than his knee, and up again
// He looses only when the way is clear, and never from off the screen.
import { soldier, play, rest, level, swungAt, guard, dmgOf, set, drawAngled, clear, nose } from './_soldiery.js';
const ARROW = set('wallarcher', 'arrow', 16), V = 4.6, GR = 0.04, HG = 0.16;
// an arrow's way at your breast from (x, y): the old family's own rule, its rise by how far off you are
const flat = (e, F, x, y) => { const p = F.p, dx = p.x - x, dy = p.y - 30 - y, d = Math.hypot(dx, dy) || 1; return [(dx / d) * V, (dy / d) * V - (Math.abs(F.dx(e)) * GR * 0.5) / V, GR]; };
// up and over, down on (tx, ty): T ticks of it
const over = (x, y, tx, ty, T) => [(tx - x) / T, (ty - y - 0.5 * HG * T * (T + 1)) / T, HG];
const floorOf = (F) => F.floorAt(F.p.x, F.p.y - 6, F.p.y + 70);
const lob = (F, x, y) => { const tx = F.p.x, ty = floorOf(F); if (ty === null) return null; for (const T of [68, 60, 52]) { const v = over(x, y, tx, ty, T); if (clear(F, x, y, ...v, [tx, ty])) return [v, tx, ty, T]; } return null; };
const shotAt = (e, F) => (F.G.shots || []).some((s) => { const vx = s.vx || 0, dx = e.x - s.x; return vx * dx > 0 && Math.abs(dx) < Math.abs(vx) * 16 && Math.abs(s.y - (e.y - 34)) < 26; });
export default soldier('wallarcher', {
  poise: 0.1, cd: [100, 140], guard: [40, 58], gcd: [220, 340], placed: true, dmg: {},
  init(e) { e.placedStill = e.noNav = true; e.esc = 1e12; },   // (esc: the core's leap clear of three quick blows is not for him)
  each(e) { if (e.dying) return; if (e.ground && e.post === undefined) e.post = e.x; if (e.post !== undefined) { e.x = e.post; e.vx = 0; } },
  free(e, F, B) {
    if (!F.aware(e)) { if (e.state !== 'idle') rest(e, F); return; } F.face(e); e.want = 0;
    if (e.gcd <= 0 && ((swungAt(e, F, 0.55, 70)) || (F.seen(e, 0) && shotAt(e, F) && Math.random() < 0.5)) && guard(e, F, B)) return;
    const adx = Math.abs(F.dx(e)); if (e.cd > 0 || adx <= 40 || !F.seen(e, -10)) return;
    const x = e.x + e.face * 34, y = e.y - 46, ok = clear(F, x, y, ...flat(e, F, x, y)), high = (e.ncd <= 0 || !ok) && F.p.onGround && adx > 64 && adx < 300 && lob(F, e.x + e.face * 22, e.y - 70);
    if (!ok && !high) { e.cd = 12; return; }
    const down = (F.p.y - 30 - y) / Math.max(1, adx - 34) > 0.26, c = high ? 'attackhigh' : down ? 'attackdown' : 'attack'; if (!play(e, F, c)) return; e.pair = high || e.pair ? 0 : Math.random() < 0.35 ? 1 : 0; e.cd = e.pair ? 44 : F.irnd(94, 136);   // now and then the second arrow is on the string before the first has landed
    if (high) e.ncd = F.irnd(280, 440);
  },
  ev(e, F, v, x, y) {
    if (v === 'arrow' || v === 'high') { if (!F.seen(e, 0)) return true; x = nose(e, F, x, y); const base = { x, y, r: 3, set: ARROW, draw: drawAngled, stick: 90, parry: true, life: 200, dmg: dmgOf(e, F, 0.9) }, L = v === 'high' && lob(F, x, y);
      if (L) { const [[vx, vy, g], tx, ty, T] = L; F.rune(tx, ty, T, { w: 36 }); F.shoot(e, { ...base, vx, vy, g, r: 4, think(s) { if (!s.stuck && s.vy > 0 && s.y >= ty - 3) { s.stuck = 50; s.y = ty - 3; F.spawnFx('dust', s.x, ty); F.sfx('thud'); } } }); }
      else if ((F.p.x - x) * e.face > 0) { const [vx, vy, g] = flat(e, F, x, y); F.shoot(e, { ...base, vx, vy, g }); } else F.shoot(e, { ...base, vx: e.face * V, vy: 0, g: GR }); F.sfx('shot'); return true; }
    if (v === 'draw') { if (F.seen(e, 20)) F.sfx('step'); return true; } return v === 'arrowout';
  },
});
