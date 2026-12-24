// The Lich Priest (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/lichpriest.mjs. He keeps
// what he was: the strongest of the Coven, who steps out of the air when he is crowded and back into it somewhere
// else, and lets two soul-wisps go that follow him (his blade puts one out). He summons souls, never the dead. He adds:
//   chain   his fist goes back to his hip and soul-links coil on it (held), then a chain lashes out low along the
//           floor: it bites a little, and hauls him the length of it into the priest's reach. Jump it, or stand
//           out of its reach (about ten paces)
//   ward    a reliquary is called to hang before him: while it burns every blow is turned on it. Two blows break
//           it (and stagger him); left alone it gutters after four seconds. He cannot call another for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], CRIMSON = ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a'], LINEN = ['#2d1730', '#5b3850', '#926d6b', '#c6a483', '#eed8aa'];
const SOULBITS = ['#12485a', '#228480', '#56c8ac', '#b6f8e0'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_lichpriest_s_${s}_${i}`), WISP = names('wisp', 3), LINK = 'rd_lichpriest_s_link_0', CHEAD = 'rd_lichpriest_s_chead_0', RELIQ = names('reliq', 2);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [22, -40]; return [e.x + e.face * q[0], e.y + q[1]]; };
// the chain: its head runs out along the floor; caught, he is hauled back along it to the priest
function chainRun(s, F) {
  const p = F.p, e = s.from;
  if (!e || e.dead || e.dying || e.state !== 'chain') { s.dead = true; return; }
  if (!s.caught) {
    if (Math.abs(s.x - s.x0) > 168 || F.wallAt(s.x + s.vx, s.y + 20, 3, 10)) { s.back = true; }
    if (s.back) { s.vx = -s.dir * 7; if ((s.x - s.x0) * s.dir < 8) s.dead = true; return; }
    if (!p.dead && Math.abs(p.x - s.x) < 9 && s.y > p.y - 52 && s.y < p.y + 2) { F.hurt(s.dmg, s.x - s.dir * 20); s.caught = 1; s.vx = 0; s.haul = 0; F.sfx('chainrun'); }
    return;
  }
  s.vx = 0; s.haul++; const gap = (p.x - e.x) * s.dir;
  if (p.dead || s.haul > 34 || gap < 38) { s.dead = true; return; }
  if (s.haul > 6) { const nx = p.x - s.dir * 2.8; if (!F.wallAt(nx, p.y, 6, 40) && F.floorAt(nx, p.y - 12, p.y + 12) !== null) p.x = nx; }
  s.x = p.x; s.y = p.y - 26;
}
function drawChain(ctx, s, sx, sy, F) {
  const n = Math.floor(Math.abs(s.x - s.x0) / 6);
  for (let i = 1; i < n; i++) F.drawFrame(ctx, s, LINK, sx - s.dir * i * 6, sy + ((i + (s.t >> 2)) & 1), false, null);
  F.drawFrame(ctx, s, CHEAD, sx, sy, s.dir < 0, null);
}
import { winded } from '../_beats.js';
export default winded({
  kind: 'lichpriest',
  stats: { fluid: 'soul', bits: ['#7a1124', '#d9a633', '#cab19f', '#56c8ac'] },
  cloth: [
    // the cope's two tails, the stole's ends, the mitre's lappets
    { at: 'copeF', w: [6, 6, 5, 5, 4, 3], seg: 3, ramp: CRIMSON.map((c, i) => CRIMSON[Math.max(0, i - 1)]), layer: 'back', g: 0.26, drag: 0.87, behind: -6, hold: 14, when: (e) => !e.hidden },
    { at: 'copeN', w: [7, 7, 6, 6, 5, 5, 4], seg: 3, ramp: CRIMSON, alt: GOLD, hem: 2, layer: 'back', g: 0.28, drag: 0.87, behind: -8, hold: 14, when: (e) => !e.hidden },
    { at: 'stoleF', w: [2, 2, 2, 2, 2, 2], seg: 3, ramp: GOLD.map((c, i) => GOLD[Math.max(0, i - 1)]), layer: 'back', g: 0.26, drag: 0.88, hold: 14, when: (e) => !e.hidden },
    { at: 'stoleN', w: [3, 3, 3, 3, 3, 3, 3], seg: 3, ramp: GOLD, fringe: 2, layer: 'front', g: 0.28, drag: 0.88, hold: 14, when: (e) => !e.hidden },
    { at: 'lapF', w: [2, 2, 2, 2], seg: 3, ramp: LINEN.map((c, i) => LINEN[Math.max(0, i - 1)]), layer: 'back', g: 0.2, drag: 0.9, hold: 14, when: (e) => !e.hidden },
    { at: 'lapN', w: [2, 2, 2, 2, 2], seg: 3, ramp: LINEN, alt: GOLD, hem: 1, layer: 'back', g: 0.2, drag: 0.9, hold: 14, when: (e) => !e.hidden },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = Math.round(F.irnd(24, 96) * 1.1); e.cd2 = 0; e.turn = 0; e.pz = 0; e.kb = 0; e.phyl = 0; e.phylCd = 90; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, G = F.G, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.phylCd > 0) e.phylCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (e.phyl > 0 && --e.phylT <= 0) { e.phyl = 0; e.phylCd = 300; F.sfx('hiss'); F.debris(e.x + e.face * 15, e.y - 44, 4, SOULBITS); }   // the reliquary gutters
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.phyl && !e.phylCd && adx < 120 && Math.abs(dy) < 60) { F.releaseToken(e); F.face(e); go(e, F, 'ward'); return; }   // he is coming: the ward
      if (adx < 60 && e.cd2 <= 0 && !e.phyl) { F.releaseToken(e); go(e, F, 'vanish'); e.untargetable = true; e.harmless = true; e.cd2 = 240; F.sfx('cast'); return; }   // crowded: out of the air
      if (adx > 200) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.5)) rest(e, F); return; }
      if (adx < 50 && e.cd > 16 && !e.phyl) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.5)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || Math.abs(dy) > 120) return;
      if (G.tick - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(8, 16); return; }
      const chain = (e.turn & 1) === 1 && Math.abs(dy) < 30 && adx > 56 && adx < 176;
      if (chain ? F.claimToken(e, 1, 170, 'ranged') : F.engage(e, 'cast')) { go(e, F, chain ? 'chain' : 'cast'); e.turn++; G.covenAt = G.tick; G.covenBy = e; e.cd = Math.round(F.irnd(90, 130) * 1.1); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 16, { hold: false });
      if (key && i === 6) { const [x, y] = muzzle(e, F, 6); for (const d of [-1, 1]) F.shoot(e, { x, y: y - 6 * d, vx: e.face * 1.2, vy: d * 1.4, r: 4, home: 0.06, frames: WISP, dur: 4, life: 220, parry: true, think(h) { h.flip = h.vx < 0; }, onEnd(h) { F.debris(h.x, h.y, 4, SOULBITS); } }); F.sfx('groan'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'chain') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'heavy', 18, { hold: false });
      if (key && i === 6) { const [x, y] = muzzle(e, F, 6); F.shoot(e, { x, y: e.y - 26, x0: x, dir: e.face, vx: e.face * 6, r: -999, ghost: true, life: 120, dmg: Math.max(1, Math.ceil(F.st(e).atk * 0.5)), draw: drawChain, think: chainRun }); F.sfx('chainrun'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'ward') {
      if (key && i === 3) { e.phyl = 2; e.phylT = 250; F.sfx('toll'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'vanish') {
      e.hidden = i >= 3;
      if (F.done(e)) { for (const d of [140, -140, 100, -100]) { const x = p.x + d, f = F.floorAt(x, p.y - 40, p.y + 40); if (f !== null && x > 20 && x < G.rw - 20 && !F.wallAt(x, f, 8, 40)) { e.x = x; e.y = f; break; } } F.face(e); go(e, F, 'appear'); F.sfx('rise'); }
    } else if (s === 'appear') {
      e.hidden = i < 3; if (i >= 4) { e.untargetable = false; e.harmless = false; }
      if (F.done(e)) { e.hidden = false; e.untargetable = false; e.harmless = false; rest(e, F, Math.max(e.cd, 24)); }
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.state === 'vanish' || e.state === 'appear') return false;
    if (e.phyl > 0 && !(a && (a.quiet || a.pierce))) {   // turned on the reliquary; the second blow breaks it
      const x = e.x + e.face * 15, y = e.y - 44; F.sfx('clang'); F.debris(x, y, 5, SOULBITS);
      if (--e.phyl <= 0) { e.phylCd = 420; F.shake(3); F.debris(x, y, 8, ['#6e4312', '#d9a633', '#f7d868', '#b6f8e0']); F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 2; e.cd = Math.max(e.cd, 40); }
      return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.3 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.phyl = 0; e.hidden = false; e.untargetable = false; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) {
    F.drawAnim(ctx, e, sx, sy);
    if (e.phyl > 0 && !e.dying) F.drawFrame(ctx, e, RELIQ[e.phyl > 1 ? (e.t >> 3) & 1 : (e.t >> 1) & 1], sx + e.face * 15, sy - 44 + Math.round(Math.sin(e.t * 0.1) * 3), false, null);
  },
}, { chain: 1 });
