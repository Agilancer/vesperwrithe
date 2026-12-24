// The Thurifer (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/thurifer.mjs. He keeps what he
// was: the censer-bearer who walks up to him and swings the thurible at him, and the smoke it leaves hangs and chokes.
// He adds:
//   circle  every third blow: the thurible is hoisted straight up on its chains in both hands (held), then whirled
//           round over his head, front and back, leaving a ring of choking smoke. Stand off a few paces until it is
//           spent; he staggers dizzy at the end of it
//   cense   as he is struck at, he censes himself: a veil of incense closes over him and blows lose their way in it
//           (his outline faint inside). It thins by itself in two seconds; a heavy blow scatters it; he cannot strike
//           from inside it
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const BLOOD = ['#2a0613', '#2a0613', '#4d0a1c', '#7a1124', '#a81d2b'], GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'];
const SMOKEBITS = ['#2e3a4b', '#415357', '#656d5d', '#898f71'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_thurifer_s_${s}_${i}`), SMOKE = names('smoke', 4), VEIL = names('veil', 3);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
function smokeRun(s, F) { s.vy = -0.15; if (s.t % 30 === 15 && !F.p.dead && Math.abs(F.p.x - s.x) < 18 && Math.abs(F.p.y - 30 - s.y) < 24) F.hurt(s.dmg, s.x); }
function leave(e, F, i) { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [24, -30]; F.shoot(e, { x: e.x + e.face * q[0], y: e.y + q[1], r: -999, ghost: true, frames: SMOKE, dur: 18, draw: drawHold, life: 72, dmg: Math.max(1, Math.round(F.st(e).atk * 0.4)), think: smokeRun }); }
export default {
  kind: 'thurifer',
  stats: { bits: ['#7a1124', '#d9a633', '#23264f', '#898f71'] },
  cloth: [
    { at: 'tailF', w: [5, 5, 4, 4, 3], seg: 3, ramp: BLOOD.map((c, i) => BLOOD[Math.max(0, i - 1)]), layer: 'back', g: 0.26, drag: 0.87, behind: -3, hold: 14 },
    { at: 'tailN', w: [6, 6, 5, 5, 4, 4], seg: 3, ramp: BLOOD, alt: GOLD, hem: 2, layer: 'back', g: 0.28, drag: 0.87, behind: -5, hold: 14 },
    { at: 'maniple', w: [3, 3, 3, 3, 3], seg: 3, ramp: GOLD, alt: BLOOD, bands: 4, fringe: 2, layer: 'back', g: 0.26, drag: 0.88, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(20, 50); e.turn = 0; e.pz = 0; e.kb = 0; e.veil = 0; e.veilCd = 40; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.veilCd > 0) e.veilCd--; if (e.veil > 0) e.veil--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = dy > -40 && dy < 24;
      if (!e.veil && !e.veilCd && p.atk && adx < 82 && level) { F.releaseToken(e); F.face(e); go(e, F, 'cense'); e.veilCd = 360; return; }   // his blade is coming: the veil
      if (e.veil > 0) { F.face(e); if (adx < 60) { if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.5)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle'); return; }   // inside it he only gives ground
      if (adx > 40) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.5)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || !level) return;
      const move = e.turn % 3 === 2 ? 'circle' : 'swing';
      if (F.engage(e, move)) { go(e, F, move); if (move === 'circle') e.state = 'whirl'; e.turn++; e.cd = F.irnd(60, 90); }
    } else if (s === 'swing' || s === 'whirl') {
      if (i < 3) F.face(e);
      if (key && i === 3) F.telegraph(e, s === 'whirl' ? 'heavy' : 'glint', s === 'whirl' ? 20 : 10, { hold: false });
      if (key && an.hit && an.hit[i]) { e.hd = false; F.sfx(s === 'whirl' ? 'swingHeavy' : 'swing'); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && an.ev && an.ev[i] === 'smoke') leave(e, F, i);
      if (F.done(e)) rest(e, F);
    } else if (s === 'cense') {
      if (key && i === 3) { e.veil = 120; F.sfx('hiss'); }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.veil > 0 && !(a && a.quiet)) {
      if (a && a.cls === 'heavy') { e.veil = 0; F.debris(e.x, e.y - 30, 8, SMOKEBITS); }   // a heavy blow scatters the smoke, and lands
      else { F.debris(e.x + Math.sign(F.p.x - e.x || 1) * 8, e.y - 30, 3, SMOKEBITS); return false; }   // lost in the incense
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt', dizzy = e.state === 'whirl' && F.frame(e) >= 10;
    if (dizzy || (a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.veil = 0; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) {
    const v = e.veil > 0 && !e.dying;
    F.drawAnim(ctx, e, sx, sy);   // (he stays readable inside the veil: the ribbons stand about him, not over him)
    if (v) F.drawFrame(ctx, e, VEIL[e.veil < 20 ? 2 : (e.t >> 3) % 2], sx, sy, ((e.t >> 4) & 1) === 1, null);
  },
};
