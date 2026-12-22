// The Broom Witch (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/witch.mjs. She keeps what
// she was: an airborne hag who holds off to one side over his head and throws a hex that follows him (his blade puts
// it out). She adds:
//   dive    every other turn, from over him: the stick rears nose-high, the twigs flare and she cackles (held), then
//           she comes down through where he stands and rakes along the floor until she is past him. Jump it or walk
//           under the start of it; she pulls up low and slow on the far side, and cannot vanish then: strike her there
//   vanish  struck, she goes into a burst of crows and comes back out of them on his other side (feathers fall where
//           she will be). She is still hurt by the blow, cannot do it again for five seconds, and is slow to cast after
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const MOSS = ['#11182a', '#1f303f', '#3d4841', '#576f49', '#829857'], WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'];
const HEX = [0, 1, 2, 3].map((i) => 'rd_witch_s_hex_' + i), HEXBITS = ['#164a1a', '#2a7026', '#52a43a', '#94d65a'], FEATHERS = ['#161837', '#2d355f', '#5e748e'];
const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
function go(e, F, state) { e.state = state; F.anim(e, state, true); e.fi = -1; e.hd = false; }
function hover(e, F, cd) { F.releaseToken(e); e.state = 'hover'; e.fi = -1; if (cd !== undefined) e.cd = cd; }
// where she comes back: over his far shoulder, in open air
function perch(e, F) {
  const p = F.p, s = e.x < p.x ? 1 : -1;
  for (const d of [110, 80, -110, -80]) { const x = p.x + s * d, y = p.y - 62; if (x > 24 && x < F.G.rw - 24 && !F.solid(x, y) && !F.solid(x, y - 38) && !F.solid(x - 12, y - 18) && !F.solid(x + 12, y - 18)) return [x, y]; }
  return [e.x, e.y];
}
export default {
  kind: 'witch',
  stats: { bits: ['#2d2253', '#576f49', '#a8841e', '#cfa283'] },
  cloth: [
    // the travelling cloak's two tails off her back, the ribbon of her hat
    { at: 'cloakF', w: [6, 6, 5, 5, 4, 3], seg: 3, ramp: MOSS, layer: 'back', g: 0.16, drag: 0.88, behind: -2, hold: 40, when: (e) => !e.hidden },
    { at: 'cloakN', w: [7, 7, 6, 6, 5, 5, 4, 3], seg: 3, ramp: MOSS, layer: 'front', g: 0.18, drag: 0.88, behind: -4, hold: 40, when: (e) => !e.hidden },
    { at: 'ribbon', w: [2, 2, 2, 2, 2, 2, 3], seg: 3, ramp: WINE, fork: true, layer: 'front', g: 0.08, drag: 0.9, hold: 40, when: (e) => !e.hidden },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.22, embers: 0.08, cap: 10 },
  init(e, F) { F.anim(e, 'idle'); e.state = 'hover'; e.cd = F.irnd(24, 96); e.turn = 0; e.pz = 0; e.blinkCd = 0; e.diveCd = 120; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.cd > 0) e.cd--; if (e.blinkCd > 0) e.blinkCd--; if (e.diveCd > 0) e.diveCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (s === 'hover') {
      if (!F.aware(e)) { F.anim(e, 'idle'); e.vx *= 0.95; e.vy *= 0.95; F.move(e); return; }
      const side = e.x < p.x ? -1 : 1, adx = Math.abs(F.dx(e)), dy = F.dy(e);
      F.fly(e, p.x + side * 90, p.y - 62 + Math.sin(e.t * 0.04) * 12, 0.08, 1.7); F.face(e);
      const sp = Math.hypot(e.vx, e.vy); if (sp > 0.9) F.anim(e, 'fly'); else if (sp < 0.5 || (e.anim !== 'fly' && e.anim !== 'idle')) F.anim(e, 'idle');
      if (p.dead || e.cd > 0 || adx > 200) return;
      if ((e.turn & 1) && !e.diveCd && adx > 50 && adx < 170 && dy > 30 && dy < 110) { if (F.engage(e, 'dive')) { go(e, F, 'dive'); e.turn++; } }
      else if (F.engage(e, 'cast')) { go(e, F, 'cast'); e.turn++; }
    } else if (s === 'cast') {
      e.vx *= 0.92; e.vy *= 0.92; F.move(e); if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 16, { hold: false });
      if (key && i === 6) {
        const q = (an.pt && an.pt[6]) || [14, -30], x = e.x + e.face * q[0], y = e.y + q[1], [vx, vy] = F.leadAim(x, y, 2.2, 0.2, 30);
        F.shoot(e, { x, y, vx, vy, r: 4, home: 0.05, parry: true, frames: HEX, dur: 3, life: 160, think(h) { h.flip = h.vx < 0; }, onEnd(h) { F.debris(h.x, h.y, 4, HEXBITS); } }); F.sfx('cast');
      }
      if (F.done(e)) hover(e, F, F.irnd(80, 120));
    } else if (s === 'dive') {
      if (i < 5) {   // she rears: the tell
        F.face(e); e.vx *= 0.9; e.vy = e.vy * 0.9 - 0.05; F.move(e);
        if (key && i === 3) { F.telegraph(e, 'heavy', 20, { hold: false }); F.sfx('groan'); }
      } else if (i === 5) {   // over the top: the line is set here, and she keeps it
        if (key) { const tx = p.x, ty = p.y - 14, d = Math.hypot(tx - e.x, ty - e.y) || 1; e.dvx = ((tx - e.x) / d) * 5; e.dvy = Math.max(0.8, ((ty - e.y) / d) * 5); e.face = e.dvx < 0 ? -1 : 1; e.dvT = 0; e.dx0 = tx; F.sfx('swingHeavy'); }
        e.vx = e.dvx * 0.4; e.vy = e.dvy * 0.4; F.move(e);
      } else if (i <= 8) {
        const low = F.floorAt(e.x, e.y - 4, e.y + 8) !== null || e.y >= p.y - 2, x0 = e.x;   // a hand over the floor she levels off and rakes along it
        e.vx = e.dvx; e.vy = low ? 0 : e.dvy; F.move(e); F.afterimage(e, 'ghost', 10); e.dvT++;
        if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
        const through = (e.x - e.dx0) * e.face > 44 || Math.abs(e.x - x0) < 1 || e.dvT > 46;
        if (through) { e.at = startOf(an, 9); e.fi = 9; F.sfx('grind'); } else if (e.at >= startOf(an, 9) - 1) e.at = startOf(an, 7) - 1;   // the pass is held until she is through him
      } else {   // she pulls up, low and slow: the opening
        e.vx *= 0.9; e.vy = i < 11 ? Math.max(e.vy - 0.1, -0.9) : e.vy * 0.85; F.move(e);
        if (F.done(e)) { e.diveCd = 260; hover(e, F, F.irnd(60, 90)); }
      }
    } else if (s === 'vanish') {
      e.vx *= 0.8; e.vy *= 0.8; e.hidden = i >= 2;
      if (F.done(e)) { e.x = e.to[0]; e.y = e.to[1]; e.vx = e.vy = 0; F.face(e); go(e, F, 'appear'); F.sfx('rise'); }
    } else if (s === 'appear') {
      e.hidden = i < 4; if (i >= 4) { e.untargetable = false; e.harmless = false; }
      if (F.done(e)) { e.hidden = false; e.untargetable = false; e.harmless = false; hover(e, F, Math.max(e.cd, 40)); }
    } else {   // struck
      e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (F.done(e)) hover(e, F, Math.max(e.cd, 14));
    }
  },
  hit(e, dmg, a, F) {
    if (e.state === 'vanish' || e.state === 'appear') return false;
    if (e.hp - dmg <= 0) return true;
    const spent = e.state === 'dive' && F.frame(e) >= 9, busy = e.state === 'cast' || (e.state === 'dive' && !spent);
    if (!e.blinkCd && !spent && !(a && a.quiet)) {   // into crows, and out of them behind him
      F.releaseToken(e); e.tg = null; e.blinkCd = 300; e.to = perch(e, F); go(e, F, 'vanish'); e.untargetable = true; e.harmless = true;
      F.sfx('hiss'); F.debris(e.x, e.y - 30, 6, FEATHERS); F.debris(e.to[0], e.to[1] - 30, 5, FEATHERS); return true;
    }
    e.pz += dmg;
    if (spent || (a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.vx = Math.sign(e.x - F.p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.hidden = false; e.untargetable = false; F.anim(e, 'death', true); e.vx = Math.sign(e.x - F.p.x || 1) * 1.2; e.vy = -1.6; e.landed = false; return true; },
  // she comes off the stick and falls to the floor under her, however far that is, and is a heap there
  dieThink(e, F) {
    const an = F.an(e); if (!an) { F.gone(e); return; }
    if (e.landed) { if (F.done(e)) F.gone(e); return; }
    e.vy = Math.min(5, e.vy + 0.22); e.vx *= 0.97; if (!F.solid(e.x + e.vx, e.y - 20)) e.x += e.vx;
    const f = e.vy >= 0 ? F.floorAt(e.x, e.y - 2, e.y + e.vy + 1) : null;
    if (f !== null) { e.y = f; e.landed = true; e.at = startOf(an, 5); F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x, f); return; }
    e.y += e.vy; if (e.at >= startOf(an, 5) - 1) e.at = startOf(an, 3); if (e.y > F.G.rh + 80) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
