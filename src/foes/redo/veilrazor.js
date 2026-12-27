// The Veil Razor, remade (painted by tools/art/foes/redo/vigil/veilrazor.mjs): two crescent blades and a moon for a face, on her post as she always
// was (./_watch.js).
//   cross   shut on you like scissors, from above and below; held; and open again. vault: down on her heels, and over, folded small, and one
//           of them down on you. riposte: from behind her, level at your belt. shy: back over her heels, out of the way of you
// and two things of her own:
//   wane    she puts her two crescents together, and it is the full moon: held up over her head, and bowled along the floor. It goes by you, and
//           it comes back. Jump it, and jump it again; or go in to her, for she has nothing in her hands until it is home, and pays for it
//   guard   the two of them set point to point and hilt to hilt before her face: an eye of steel, and a light blow is caught in it
import { watch, play, rest, set, whole, dmgOf } from './_watch.js';
const MOON = set('veilrazor', 'moon', 12), FELL = set('veilrazor', 'fell', 3), HIGH = 16, R = 10, OUT = 4.1;
const draw = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.lies ? FELL[s.lies < 5 ? 0 : s.lies < 10 ? 1 : 2] : MOON[((Math.round(s.roll / (Math.PI / 12)) % 12) + 12) % 12], sx, sy, false, null);
// how far the floor runs before her, whole
const run = (e, F, n) => { let d = 40; while (d < n && whole(e, F, d + 12)) d += 12; return d; };
function roll(s, F) {
  const e = s.from, p = F.p; if (s.lies) { s.lies++; return; }
  if (!s.wide && Math.abs(p.x - s.x) < R + 6 && p.y > s.y - R && p.y - 54 < s.y + R) s.wide = true;   // (once as it goes, and once as it comes)
  if (!e || e.dead || e.dying) { s.vx *= 0.9; s.roll += s.vx / 15; if (Math.abs(s.vx) < 0.4) { s.vx = 0; s.lies = 1; s.r = -99; s.life = s.t + 90; F.sfx('clank'); F.spawnFx('dust', s.x, s.y + HIGH); } return; }
  const gone = (s.x - s.x0) * s.dir;
  if (!s.back) { if (gone > s.road - 34) s.vx = Math.max(0.5, Math.abs(s.vx) * 0.9) * s.dir; if (gone >= s.road || Math.abs(s.vx) <= 0.5) { s.back = 1; s.vx = 0; } }
  else if (++s.back > 14) { s.wide = s.back === 15 ? false : s.wide; s.vx = -s.dir * Math.min(OUT, Math.abs(s.vx) + 0.3); if ((s.x - e.x) * s.dir < 30) { s.dead = true; s.home = 0; } }
  else if (s.back === 6) { F.sfx('swing'); F.spawnFx('dust', s.x, s.y + HIGH); }
  s.roll += (s.vx || (s.back ? -s.dir * 2 : 0)) / 15; if ((s.t % 9) === 4 && Math.abs(s.vx) > 2) F.spawnFx('dust', s.x - Math.sign(s.vx) * 12, s.y + HIGH);
}
const M = watch('veilrazor', { drill: { vault: 98, riposte: 78, cross: 74 }, near: 62 }, {
  poise: 0.26, init(e) { e.moon = null; },
  start(e, F, d) { if (d < 84 || d > 180) return false; F.face(e); e.road = run(e, F, Math.min(236, d + 84)); if (e.road < d + 30 || !play(e, F, 'wane')) return false; e.ncd = F.irnd(360, 540); return true; },
  wane(e, F) { if (F.frame(e) < 4) F.face(e); if (F.done(e)) { F.releaseToken(e); if (!e.moon || !play(e, F, 'void', 'spent')) rest(e, F); } },
  // nothing in her hands: she looks after it, and waits
  spent(e, F) { const s = e.moon; if (s && !s.dead && s.t < 500) return; if (s) s.dead = true; e.moon = null; if (!play(e, F, 'wax')) rest(e, F); },
  ev(e, F, v, x, y) {
    if (v === 'moon') { const f = e.face; e.moon = F.shoot(e, { x, y: e.y - HIGH, vx: f * OUT, vy: 0, r: R, ghost: true, pierce: true, parry: false, life: 620, dir: f, x0: x, road: Math.max(30, e.road - (x - e.x) * f - 16), roll: 0, draw, think: roll, dmg: dmgOf(e, F) }); F.sfx('swingHeavy'); F.spawnFx('dust', x, e.y); return true; }
    if (v === 'whole' || v === 'part') { if (F.seen(e, 20)) F.sfx('clank'); return true; } if (v === 'home') { F.sfx('knock'); F.spawnFx('dust', x, e.y); return true; } return false;
  },
});
// with the moon away from her she is drawn with empty hands
const NIL = { idle: 'void', walk: 'void', hurt: 'voidhurt', death: 'voiddeath' };
const bare = (e, F) => { if (!e.moon || !NIL[e.anim]) return; const t = e.at, i = e.fi; F.anim(e, NIL[e.anim], true); e.at = t; e.fi = i; };
export default { ...M, think(e, F) { M.think(e, F); bare(e, F); }, hit(e, dmg, a, F) { const r = M.hit(e, dmg, a, F); bare(e, F); return r; }, die(e, F) { const r = M.die(e, F); bare(e, F); return r; } };
