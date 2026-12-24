// The Bone-witch: the hook-nosed hedge-witch of the old atlas, grey hair under a circlet with two slim blue horns, a dead
// giant's ribs over her shoulders for a mantle, a charcoal gown that trails behind her, a pouch of knuckle bones at her belt
// and one great thigh bone in her fist (painted by tools/art/foes/redo/magi/bonewitch.mjs and _bonewitch.mjs). When he is
// close she heaves the bone up behind her head and brings it over onto him; from a way off she mutters a green light into the
// bone's end and throws a slow skull out of it that follows him (his blade breaks it). She adds:
//   jaw   every other curse: a fistful of knuckle bones out of the pouch, held up and rattled, and cast on the floor under
//         him: they lie a moment, knit into a jaw, gape, and snap. Step off them, or be in the air when they shut
//   cage  as he strikes at her the giant's ribs go up out of the floor round her: they turn three blows, a rib struck out by
//         each (or stand three seconds, and shake before they go), then lie loose where they stood. She cannot move in them;
//         she cannot raise another cage for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const HAIR = ['#2e2838', '#5a5262', '#8e8692', '#bdb6b4', '#e2dccc'], CORD = ['#2e2838', '#2e2838', '#5a5262', '#5a5262', '#8e8692'], BONE = ['#2e2838', '#8e8692', '#bdb6b4', '#e2dccc', '#fcf8ea'];
const BONEBITS = ['#8e8692', '#bdb6b4', '#e2dccc', '#fcf8ea'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_bonewitch_s_${s}_${i}`), SKULL = names('skull', 2), JAW = names('jaw', 4), CAGE = names('cage', 5), BEHIND = names('cageb', 4);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [16, -40]; return [e.x + e.face * q[0], e.y + q[1]]; };
// the bones on the floor: they lie (0), knit (1), gape (2) and snap (3)
function jawRun(s, F) { const p = F.p; if (s.t === 44) { F.sfx('clank'); if (!p.dead && Math.abs(p.x - s.x) < 15 && p.y > s.y - 14 && p.y < s.y + 6) F.hurt(s.dmg, s.x); F.debris(s.x, s.y - 4, 5, BONEBITS); } }
const drawJaw = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, JAW[s.t < 16 ? 0 : s.t < 28 ? 1 : s.t < 44 ? 2 : 3], sx, sy, false, null);
export default {
  kind: 'bonewitch',
  stats: { fluid: 'blood', bits: ['#2e2630', '#5a4e56', '#bdb6b4', '#e2dccc'] },
  cloth: [
    // two loose locks off the nape of her grey hair; two knuckle bones strung from the front of her belt
    { at: 'tailF', w: [2, 2, 1], seg: 2, ramp: HAIR.map((c, i) => HAIR[Math.max(0, i - 1)]), layer: 'back', g: 0.28, drag: 0.86, behind: -2, hold: 12 },
    { at: 'tailN', w: [2, 2, 2, 1], seg: 2, ramp: HAIR, layer: 'front', g: 0.3, drag: 0.86, behind: -2, hold: 12 },
    { at: 'boneA', w: [1, 1, 1], seg: 2, ramp: CORD, bob: { r: 1, ramp: BONE }, layer: 'front', g: 0.3, drag: 0.9, hold: 12 },
    { at: 'boneB', w: [1, 1, 1, 1, 1], seg: 2, ramp: CORD, bob: { r: 1, ramp: BONE }, layer: 'front', g: 0.3, drag: 0.9, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = F.irnd(20, 60); e.turn = 0; e.pz = 0; e.kb = 0; e.cage = 0; e.cageCd = 40; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i; e.harmless = s === 'cage';   // (the ribs coming up turn a blow; they do not wound)
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.cageCd > 0) e.cageCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (e.cage > 0 && --e.cageT <= 0) { e.cage = 0; e.cageCd = 300; F.debris(e.x, e.y - 20, 8, BONEBITS); F.sfx('clank'); }
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.cage && !e.cageCd && p.atk && adx < 78 && Math.abs(dy) < 50) { F.releaseToken(e); F.face(e); go(e, F, 'cage'); e.cage = 3; e.cageT = 180; e.cageCd = 300; F.sfx('clank'); return; }   // his blade is coming: the cage
      if (adx < 36 && dy > -34 && dy < 24) { F.face(e); if (s !== 'idle') go(e, F, 'idle'); if (e.cd <= 0 && F.engage(e, 'attack')) { go(e, F, 'attack'); e.cd = F.irnd(50, 80); } return; }
      if (e.cage > 0) { F.face(e); if (s !== 'idle') go(e, F, 'idle'); }
      else if (adx > 180) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.5)) rest(e, F); return; }
      else if (adx < 50 && e.cd2 > 16) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.5)) rest(e, F); return; }
      else { if (s !== 'idle') go(e, F, 'idle'); F.face(e); }
      if (e.cd2 > 0 || dy < -100 || dy > 60) return;
      const jaw = (e.turn & 1) === 1 && Math.abs(dy) < 30;
      if (jaw ? F.claimToken(e, 1, 150, 'ranged') : F.claimToken(e, 1, 150, 'ranged')) { go(e, F, jaw ? 'jaw' : 'curse'); e.turn++; e.cd2 = F.irnd(130, 180); } else e.cd2 = F.irnd(12, 24);
    } else if (s === 'attack') {
      if (key && i === 2) F.telegraph(e, 'glint', 21, { hold: false, tip: [-29, -67, 0, 0], socket: true });   // on the knob of the lifted bone
      if (key && i === 4) { F.sfx('swing'); F.step(e, e.face * 5); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F);
    } else if (s === 'curse') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 16, { hold: false, tip: [25, -45, 0, 0], socket: true });   // on the bone's end, under the light
      if (key && i === 6) { const [x, y] = muzzle(e, F, 6), a = Math.atan2(p.y - 30 - y, p.x - x); F.shoot(e, { x, y, vx: Math.cos(a) * 1.7, vy: Math.sin(a) * 1.7, r: 6, home: 0.06, parry: true, life: 260, frames: SKULL, dur: 5, dmg: Math.round(F.st(e).atk * 1.1), think(h) { h.flip = h.vx < 0; }, onEnd(h) { F.debris(h.x, h.y, 5, BONEBITS); } }); F.sfx('groan'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'jaw') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'heavy', 18, { hold: false, tip: [25, -47, 0, 0], socket: true });   // on the bones in her claw
      if (key && i === 6) { const f = F.floorAt(p.x, p.y - 30, p.y + 80); if (f !== null) { F.shoot(e, { x: p.x, y: f, r: -999, ghost: true, life: 56, dmg: Math.round(F.st(e).atk * 1.2), draw: drawJaw, think: jawRun }); F.rune(p.x, f, 44, { w: 16 }); } F.sfx('knock'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'cage') {
      if (key && i === 2) F.spawnFx('dust', e.x, e.y);
      if (F.done(e)) rest(e, F);
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.cage > 0 && !(a && (a.quiet || a.pierce))) { F.sfx('clang'); F.debris(e.x + Math.sign(F.p.x - e.x || 1) * 12, e.y - 24, 4, BONEBITS); if (--e.cage <= 0) { e.cageT = 0; e.cageCd = 300; F.debris(e.x, e.y - 20, 8, BONEBITS); } return false; }   // turned on the ribs
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.12 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.8; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.cage = 0; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  // the cage: coming up (0), whole (1), a rib gone for each blow turned (2, 3); it shakes before it goes, and lies loose a
  // moment where it stood (4). Two of the ribs stand behind her (BEHIND), two before her, ending under her chin. Pictures only: what it turns is e.cage's business
  draw(ctx, e, sx, sy, F) {
    const up = e.cage > 0 && !e.dying; if (up) { e.stood = e.t; e.stoodX = e.x; e.stoodY = e.y; }
    const gone = up || e.stood === undefined ? 99 : e.t - e.stood; if (gone < 44 && !(gone > 32 && (e.t & 2))) F.drawFrame(ctx, e, CAGE[4], sx + Math.round(e.stoodX - e.x), sy + Math.round(e.stoodY - e.y), false, null);
    const c = e.cageT > 176 ? 0 : e.cage > 2 ? 1 : e.cage > 1 ? 2 : 3, cx = sx + (e.cageT < 24 ? ((e.t >> 1) & 1) * 2 - 1 : 0); if (up) F.drawFrame(ctx, e, BEHIND[c], cx, sy, false, null);
    F.drawAnim(ctx, e, sx, sy);
    if (up) F.drawFrame(ctx, e, CAGE[c], cx, sy, false, null);
  },
};
