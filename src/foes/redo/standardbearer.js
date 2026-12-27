// The Iron Ward's Standard-bearer, remade (painted by tools/art/foes/redo/lords/standardbearer.mjs). While the colours stand, so do they.
//   attack  couched, and driven home with both hands. reap: from behind him, level. impale: from over his head, down. rising: off the
//           flags. check: the pole of it, off his chest
//   rally   as he always did: the standard planted, his fist up over it; whoever is his and near fights harder, and one more comes
//           (a hunt, src/scenario.js, sets noRally once his colours waver, and noCall throughout)
// and two things of his own:
//   hurl    the standard itself, thrown high, and down on the place that is marked. Step off it. Then it stands there, and he has to go
//           and get it, with nothing in his hands: he is yours until he has it
//   guard   the lance held level before him, and all the gatehouse hangs down between you: a light blow is lost in the cloth
import { soldier, play, rest, set, whole, swungAt, dmgOf } from './_soldiery.js';
const LANCE = set('standardbearer', 'lance', 16), STOOD = set('standardbearer', 'stood', 4), NEAR = 35, TAU = Math.PI * 2;
// (it leaves his hand at the angle he held it at, and turns up along its way in the first ten ticks)
const turn = (s) => { const v = Math.atan2(s.vy, Math.abs(s.vx)), k = Math.min(1, (s.n || 0) / 10), a = -0.4 + (v + 0.4) * k; return Math.round(((s.vx < 0 ? Math.PI - a : a) / TAU) * 16); };
const draw = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.lies ? STOOD[s.lies < 5 ? 0 : s.lies < 10 ? 1 : s.lies < 16 ? 2 : 3] : LANCE[((turn(s) % 16) + 16) % 16], sx, sy, s.lies ? s.dir < 0 : false, null);
function fall(s, F) {
  s.n = (s.n || 0) + 1;
  if (s.hitT) s.r = -99; else if (s.r > 0 && Math.abs(F.p.x - s.x) < 13 && F.p.y > s.y - 7 && F.p.y - 54 < s.y + 7) s.hitT = 1;   // (once, though it goes on through him)
  if (s.lies) { s.lies++; if (!s.from || s.from.dead) s.dead = true; return; }
  if (s.vy > 0 && s.y >= s.to - 4) { s.y = s.to; s.vx = s.vy = s.g = 0; s.lies = 1; s.r = -99; F.shake(3); F.sfx('slam'); F.spawnFx('dust', s.x - 6, s.to); F.spawnFx('dust', s.x + 6, s.to); }
}
// how far the floor runs before him, whole
const run = (e, F, n) => { let d = 40; while (d < n && whole(e, F, d + 12)) d += 12; return d; };
const call = (e, F) => {
  if (e.noRally) return; const G = F.G; for (const o of G.enemies) if (!o.dead && !o.dying && Math.abs(o.x - e.x) < 220 && Math.abs(o.y - e.y) < 90) o.rally = 420; F.sfx('ok'); if (e.noCall) return;
  const x = e.face > 0 ? G.cam.x - 20 : G.cam.x + G.ww + 20, f = F.floorAt(x, e.y - 30, e.y + 90); if (f !== null && x > 20 && x < G.rw - 20) { const m = F.spawn(Math.random() < 0.5 ? 'ironhalberd' : 'ironsword', x, f, { lv: e.lv }); if (m) m.aw = true; }
};
const M = soldier('standardbearer', {
  poise: 0.3, cd: [60, 90], forms: ['attack', 'reap', 'impale'], guard: [46, 62], gcd: [230, 350], dmg: { check: 0.8 },
  init(e) { e.lost = null; e.fetchT = 0; },
  raise: (e, F) => swungAt(e, F, 0.42, 92),
  turned(e) { if (e.gn >= 2) e.gu = Math.min(e.gu, e.t + 9); },
  first(e, F, adx) {
    if (e.lost) { if (e.lost.dead) e.lost = null; else { F.face(e); play(e, F, 'barewalk', 'fetch'); return true; } }
    if (!e.noRally && e.cd2 <= 0 && F.seen(e, -20)) { F.face(e); if (!play(e, F, 'rally')) return false; e.cd2 = F.irnd(600, 800); return true; }
    if (e.ncd > 0 || e.cd > 0 || adx < 66 || adx > 176 || !F.p.onGround || Math.abs(F.dy(e)) > 6 || !F.seen(e, -10)) return false;
    F.face(e); e.road = run(e, F, 196); if (e.road < adx + 6 || !play(e, F, 'hurl')) return false; e.ncd = F.irnd(360, 540); e.cd = F.irnd(50, 80); return true;
  },
  hurl(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { e.fetchT = 0; if (e.lost && !play(e, F, 'barewalk', 'fetch')) rest(e, F); else if (!e.lost) rest(e, F); } },
  // to where it stands; at arm's length of it he gets hold, and has it out
  fetch(e, F) {
    const s = e.lost; if (!s || s.dead || ++e.fetchT > 420) { if (s) s.dead = true; e.lost = null; rest(e, F); return; } if (!s.lies) { if (e.anim !== 'bareidle') F.anim(e, 'bareidle', true); return; } if (e.anim !== 'barewalk') { F.anim(e, 'barewalk', true); e.fi = -1; }
    const d = s.x - e.x, a = Math.abs(d); e.face = Math.sign(d) || e.face; if (a > NEAR + 3) return; if (a < NEAR - 5 && e.fetchT < 300 && F.step(e, -e.face * 6.8 / 5) === 0) { e.at--; return; }
    if (play(e, F, 'pluck')) { s.x = e.x + e.face * NEAR; s.dir = e.face; }
  },
  ev(e, F, v, x, y) {
    if (v === 'plant') { F.sfx('thud'); F.shake(2); F.spawnFx('dust', x, e.y); return true; } if (v === 'call') { call(e, F); return true; } if (v === 'grip') return true;
    if (v === 'pull') { if (e.lost) { e.lost.dead = true; e.lost = null; } if (F.seen(e, 20)) { F.sfx('clank'); F.spawnFx('dust', x, e.y); } return true; }
    if (v !== 'hurl') return false; const f = e.face, to = e.x + f * F.clamp((F.p.x + F.clamp((F.p.vx || 0) * 16, -34, 34) - e.x) * f, 52, e.road || 120);
    e.lost = F.mortar(e, { x, y, off: to - F.p.x, lead: 0, time: 48, g: 0.17, w: 26, r: 7, parry: false, ghost: true, pierce: true, life: 900, dir: f, to: F.floorAt(to, e.y - 12, e.y + 8) ?? e.y, draw, think: fall, dmg: dmgOf(e, F) }); F.sfx('swingHeavy'); return true;
  },
});
// without the standard he is drawn without it
const BARE = { idle: 'bareidle', walk: 'barewalk', hurt: 'barehurt', death: 'baredeath' };
const bare = (e, F) => { if (!e.lost || !BARE[e.anim]) return; const t = e.at, i = e.fi; F.anim(e, BARE[e.anim], true); e.at = t; e.fi = i; };
export default { ...M, think(e, F) { M.think(e, F); e.harmless = !!e.lost; bare(e, F); }, hit(e, dmg, a, F) { const r = M.hit(e, dmg, a, F); bare(e, F); return r; }, die(e, F) { const r = M.die(e, F); bare(e, F); if (e.lost) e.lost.life = Math.min(e.lost.life ?? 200, 160); return r; } };
