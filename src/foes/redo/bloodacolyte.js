// The Blood Acolyte (the magi of Phobos), remade from scratch: painted by tools/art/foes/redo/magi/bloodacolyte.mjs.
// He keeps what he was: a street cultist who holds a middle distance, cuts himself and flings three drops of his blood
// in a fan. He adds:
//   leap  every third spell: the blade across his palm, a low crouch, and a red line runs from him along the street
//         (held): then he is thrown down it, knife first, as far as it goes. Step off the line's height (jump) or out
//         of its length; he lands in a skid with his back open
//   ward  as he is struck at he opens his own breast: a ring of his blood hangs about him and turns two blows, and it
//         bites whoever strikes it. It costs him blood to raise (he is weaker for it), and it falls in two seconds
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const ROBE = ['#290c29', '#290c29', '#4d1238', '#821d43', '#bd3243'], RED = ['#290c29', '#4d1238', '#821d43', '#bd3243', '#eb644c'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const BLOOD = ['#4d1238', '#821d43', '#bd3243', '#eb644c'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_bloodacolyte_s_${s}_${i}`), DROP = names('drop', 2), WARD = names('ward', 2);
const FREE = { idle: 1, walk: 1, back: 1 };
const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [22, -44]; return [e.x + e.face * q[0], e.y + q[1]]; };
export default {
  kind: 'bloodacolyte',
  stats: { fluid: 'blood', bits: ['#4d1238', '#821d43', '#bd3243', '#cfa283'] },
  cloth: [
    // the robe's two tails, the scourge's two barbed tails, the red sash
    { at: 'tailF', w: [5, 5, 4, 4, 3], seg: 3, ramp: ROBE.map((c, i) => ROBE[Math.max(0, i - 1)]), layer: 'back', g: 0.3, drag: 0.85, behind: -3, hold: 14 },
    { at: 'tailN', w: [6, 6, 5, 5, 4], seg: 3, ramp: ROBE, layer: 'back', g: 0.32, drag: 0.85, behind: -4, hold: 14 },
    { at: 'scA', w: [1, 1, 1, 1, 1, 1], seg: 2, ramp: IRON, bob: { r: 2, ramp: IRON }, layer: 'back', g: 0.3, drag: 0.9, hold: 14 },
    { at: 'scB', w: [1, 1, 1, 1, 1, 1, 1, 1], seg: 2, ramp: IRON, bob: { r: 2, ramp: IRON }, layer: 'back', g: 0.3, drag: 0.9, hold: 14 },
    { at: 'sash', w: [3, 3, 3, 3, 3, 3], seg: 3, ramp: RED, fringe: 2, layer: 'back', g: 0.24, drag: 0.88, behind: -3, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.turn = 0; e.pz = 0; e.kb = 0; e.ward = 0; e.wardCd = 40; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.wardCd > 0) e.wardCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (e.ward > 0 && --e.wardT <= 0) { e.ward = 0; F.debris(e.x, e.y - 28, 6, BLOOD); }
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.ward && !e.wardCd && p.atk && adx < 66 && Math.abs(dy) < 50 && e.hp > 3) { F.releaseToken(e); F.face(e); go(e, F, 'ward'); e.wardCd = 320; return; }   // his blade is coming: the ward
      if (adx > 180) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.7)) rest(e, F); return; }
      if (adx < 70 && e.cd > 16 && !e.ward) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.7)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || dy < -90 || dy > 60) return;
      const leap = e.turn % 3 === 2 && Math.abs(dy) < 20 && adx > 60;
      if (leap ? F.claimToken(e, 1, 150, 'melee') : F.engage(e, 'cast')) { go(e, F, leap ? 'leap' : 'cast'); e.turn++; e.cd = F.irnd(90, 130); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 12, { hold: false });
      if (key && i === 4) F.sfx('squelch');
      if (key && i === 6) { const [x, y] = muzzle(e, F, 6), a0 = Math.atan2(p.y - 30 - y, p.x - x), dmg = Math.max(1, Math.round(F.st(e).atk * 0.6)); for (const a of [-0.22, 0, 0.22]) F.shoot(e, { x, y, vx: Math.cos(a0 + a) * 3, vy: Math.sin(a0 + a) * 3, r: 4, frames: DROP, dur: 4, life: 120, dmg, flip: Math.cos(a0) < 0, onEnd(h) { F.debris(h.x, h.y, 3, BLOOD); } }); F.sfx('squelch'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'leap') {
      if (i < 3) F.face(e);
      if (key && i === 3) { e.x0 = e.x; F.rune(e.x + e.face * 12, e.y - 30, 24, { to: [e.x + e.face * 170, e.y - 30] }); F.telegraph(e, 'heavy', 20, { hold: false }); F.sfx('squelch'); }
      if (key && i === 6) { F.sfx('swingHeavy'); e.lpT = 0; }
      if (i >= 6 && i <= 8) {   // thrown along the line: until its end, a wall, an edge
        const r = F.step(e, e.face * 6); e.lpT++; F.afterimage(e, 'ghost', 8);
        if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
        if (r || Math.abs(e.x - e.x0) > 156 || e.lpT > 30) { e.at = startOf(an, 9); e.fi = 9; F.spawnFx('dust', e.x, e.y); F.sfx('grind'); } else if (e.at >= startOf(an, 9) - 1) e.at = startOf(an, 7) - 1;
      }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 40));
    } else if (s === 'ward') {
      if (key && i === 1) F.sfx('squelch');
      if (key && i === 3) { e.ward = 2; e.wardT = 130; e.hp = Math.max(1, e.hp - 2); F.debris(e.x, e.y - 30, 6, BLOOD); F.sfx('tell'); }
      if (F.done(e)) rest(e, F);
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.ward > 0 && !(a && (a.quiet || a.pierce))) {   // turned on his blood, and it bites
      F.sfx('deny'); F.debris(e.x + Math.sign(p.x - e.x || 1) * 12, e.y - 28, 5, BLOOD); if (!p.dead && Math.abs(p.x - e.x) < 90) F.hurt(Math.max(1, Math.round(F.st(e).atk * 0.4)), e.x);
      if (--e.ward <= 0) e.wardT = 0; return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt', skid = e.state === 'leap' && F.frame(e) >= 9;
    if (skid || (a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.1 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 1.8; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.ward = 0; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); if (e.ward > 0 && !e.dying && !(e.wardT < 20 && (e.t & 1))) F.drawFrame(ctx, e, WARD[(e.t >> 3) & 1], sx, sy, false, null); },
};
