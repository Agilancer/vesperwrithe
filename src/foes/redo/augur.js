// The Crow Augur (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/augur.mjs. He keeps what he
// was: a bird-diviner who holds his distance, casts his knucklebones and sends three crows up and out, which then
// hunt him (his blade knocks one down). He adds:
//   murder   every third spell: the staff levelled at him like a lance, the mantle thrown wide (held), and a flock
//            goes in a line at breast height, wheels at the end of its run and comes back higher, over a standing
//            man's head. Jump the first pass and keep your feet on the floor for the second
//   scatter  struck, he bursts into crows (the skull mask hangs a moment where his face was) and re-forms across the
//            room. The blow still lands; he cannot do it again for five seconds, and is slow to cast after it
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { begin, playing, open as spent, pays } from '../_beats.js';
const RAVEN = ['#0e0f2a', '#181739', '#232249', '#32335b', '#484d74'], BONE = ['#211c40', '#603d68', '#97758c', '#cab19f', '#f0dfbc'], CORD = ['#290c29', '#4d1238', '#821d43', '#bd3243', '#eb644c'], BRASS = ['#44212c', '#6d3b37', '#995f3f', '#c18b4a', '#e4bb68'];
const FEATHERS = ['#181739', '#32335b', '#677597'];
const CROW = ['rd_augur_s_crow_0', 'rd_augur_s_crow_1', 'rd_augur_s_crow_2', 'rd_augur_s_crow_1'];
const DONE = [['spent', 'idle', 58]];   // three spells said: it must get its breath, and that is the time to be at it
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [22, -60]; return [e.x + e.face * q[0], e.y + q[1]]; };
const drawCrow = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, CROW[(s.t >> 2) & 3], sx, sy, s.vx < 0, null);
// the flock: out along a line at breast height, a wheel up and about, and back higher
function flockRun(s, F) {
  const p = F.p;
  if (s.ph === 0) { if (Math.abs(s.x - s.x0) > 210 || F.wallAt(s.x + s.vx * 3, s.y + 20, 3, 8)) { s.ph = 1; s.w = 0; } }
  else if (s.ph === 1) { s.w++; s.vx = s.dir * 3.6 * Math.cos((s.w / 22) * Math.PI); s.vy = -2.2 * Math.sin((s.w / 22) * Math.PI); if (s.w >= 22) { s.ph = 2; s.vx = -s.dir * 3.6; s.vy = 0; s.hd = false; } }
  else if ((s.x - s.x0) * s.dir < -50 || s.t > 260) { s.dead = true; return; }
  if (!s.hd && !p.dead) for (let k = 0; k < 5; k++) { const x = s.x - Math.sign(s.vx || s.dir) * k * 13; if (Math.abs(p.x - x) < 9 && s.y > p.y - 56 && s.y < p.y - 2) { F.hurt(s.dmg, x); s.hd = true; break; } }
}
function drawFlock(ctx, s, sx, sy, F) { const d = Math.sign(s.vx || s.dir); for (let k = 0; k < 5; k++) F.drawFrame(ctx, s, CROW[((s.t >> 2) + k * 3) & 3], sx - d * k * 13, sy + [0, -6, 4, -8, 5][k] + Math.round(Math.sin((s.t + k * 9) * 0.2) * 2), d < 0, null); }   // three wing poses, flaps offset, heights staggered
function perch(e, F) { const p = F.p, G = F.G, sd = e.x < p.x ? 1 : -1; for (const d of [140, 100, -140, -100]) { const x = p.x + sd * d, f = F.floorAt(x, p.y - 40, p.y + 40); if (f !== null && x > 20 && x < G.rw - 20 && !F.wallAt(x, f, 8, 40)) return [x, f]; } return [e.x, e.y]; }
export default {
  kind: 'augur',
  stats: { bits: ['#232249', '#484d74', '#6a4c38', '#f0dfbc'] },
  cloth: [
    // the mantle's two tails; the bones and the bell hung on the staff
    { at: 'mantleF', w: [5, 5, 4, 4, 3], seg: 3, ramp: RAVEN.map((c, i) => RAVEN[Math.max(0, i - 1)]), layer: 'back', g: 0.24, drag: 0.87, behind: -3, hold: 14, when: (e) => !e.hidden },
    { at: 'mantleN', w: [6, 6, 5, 5, 4, 3], seg: 3, ramp: RAVEN, fringe: 3, layer: 'back', g: 0.26, drag: 0.87, behind: -5, hold: 14, when: (e) => !e.hidden },
    { at: 'charmA', w: [1, 1, 1, 1], seg: 2, ramp: CORD, bob: { r: 2, ramp: BONE }, layer: 'back', g: 0.3, drag: 0.9, hold: 14, when: (e) => !e.hidden },
    { at: 'charmB', w: [1, 1, 1, 1, 1], seg: 2, ramp: CORD, bob: { r: 2, ramp: BRASS }, layer: 'front', g: 0.3, drag: 0.9, hold: 14, when: (e) => !e.hidden },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = Math.round(F.irnd(24, 96) * 0.9); e.turn = 0; e.pz = 0; e.kb = 0; e.blinkCd = 0; e.fi = -1; },
  think(e, F) {
    if (playing(e, F)) { if (e.cd > 0) e.cd--; return; } if (e.state === 'idle' && e.anim !== 'idle') { F.anim(e, 'idle'); e.fi = -1; }
    const an = F.an(e); if (!an) return; const p = F.p, G = F.G, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.blinkCd > 0) e.blinkCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (adx > 200) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.7)) rest(e, F); return; }
      if (adx < 60 && e.cd > 16) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.7)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || dy < -140 || dy > 60) return;
      if (G.tick - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(8, 16); return; }
      const flock = e.turn % 3 === 2 && Math.abs(dy) < 30 && adx > 60;
      if (flock ? F.claimToken(e, 1, 200, 'ranged') : F.engage(e, 'cast')) { go(e, F, flock ? 'murder' : 'cast'); e.turn++; G.covenAt = G.tick; G.covenBy = e; e.cd = Math.round(F.irnd(80, 120) * 0.9); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 16, { hold: false });
      if (key && i === 6) { const [x, y] = muzzle(e, F, 6); for (const d of [-1.2, 0, 1.2]) F.shoot(e, { x, y, vx: e.face * 1.6 + d, vy: -2.4, r: 4, think(h) { if (h.t === 20) h.home = 0.09; }, draw: drawCrow, life: 200, parry: true, onEnd(h) { F.debris(h.x, h.y, 4, FEATHERS); } }); F.sfx('jump'); F.debris(x, y, 5, FEATHERS); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'murder') {
      if (i < 5) F.face(e);
      if (key && i === 3) { F.telegraph(e, 'heavy', 20, { hold: false }); F.sfx('groan'); }
      if (key && i === 6) { const x = e.x + e.face * 30; F.shoot(e, { x, y: e.y - 28, x0: x, dir: e.face, ph: 0, vx: e.face * 3.6, r: -999, ghost: true, life: 280, dmg: F.st(e).atk, draw: drawFlock, think: flockRun }); F.sfx('jump'); F.debris(x, e.y - 30, 6, FEATHERS); }
      if (F.done(e)) { rest(e, F); begin(e, F, DONE); }   // he waits for his birds to come home
    } else if (s === 'vanish') {
      e.hidden = i >= 1;
      if (F.done(e)) { e.x = e.to[0]; e.y = e.to[1]; F.face(e); go(e, F, 'appear'); F.sfx('rise'); }
    } else if (s === 'appear') {
      e.hidden = i < 5; if (i >= 5) { e.untargetable = false; e.harmless = false; }
      if (F.done(e)) { e.hidden = false; e.untargetable = false; e.harmless = false; rest(e, F, Math.max(e.cd, 44)); }
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.state === 'vanish' || e.state === 'appear') return false;
    pays(e, F, dmg, a); if (e.hp - dmg <= 0 || spent(e)) return true;
    if (!e.blinkCd && !(a && a.quiet)) {   // into crows, and together again across the room
      F.releaseToken(e); e.tg = null; e.blinkCd = 300; e.to = perch(e, F); go(e, F, 'vanish'); e.untargetable = true; e.harmless = true;
      F.sfx('squeal'); F.debris(e.x, e.y - 30, 8, FEATHERS); F.debris(e.to[0], e.to[1] - 30, 5, FEATHERS); return true;
    }
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.hidden = false; e.untargetable = false; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
