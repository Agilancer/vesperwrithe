// The Seamstress (the Household), remade from scratch: painted by tools/art/foes/redo/servants/seamstress.mjs. She
// keeps what she was: up close she opens the shears wide and shuts them on him; from across the room she flicks a fan
// of three pins (his blade knocks them down). She adds:
//   bobbin  she goes down on one knee, shows a spool of thread in her fingers (held), and bowls it along the floor:
//           low, and it does not stop. Jump it, or cut it as it comes
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const TAPE = ['#4e360c', '#7c5a14', '#a8841e', '#d4b23a', '#f4dc70'], INKS = ['#0e1029', '#181a3a', '#23264f', '#333967', '#4b5486'], CHAIN = ['#6d3b37', '#995f3f', '#c18b4a', '#e4bb68', '#ffe49a'], STEELS = ['#374278', '#5465a1', '#7e94c2', '#b2cadf', '#e1f9fb'];
const TAU = Math.PI * 2, PIN = Array.from({ length: 16 }, (_, i) => `rd_seamstress_s_pin_${i}`), SPOOL = [0, 1, 2, 3].map((i) => `rd_seamstress_s_spool_${i}`);
const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / TAU) * n) % n) + n) % n;
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }
const FREE = { idle: 1, walk: 1 }, SNIP = 36;
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
function close(e, F, want, sp) {
  const adx = Math.abs(F.dx(e)); e.want = want;
  if (e.wait > 0) { e.wait--; if (e.state === 'walk') go(e, F, 'idle'); F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') go(e, F, 'walk'); if (!F.walk(e, sp)) { go(e, F, 'idle'); e.wait = 12; } return true; }
  if (e.state === 'walk') go(e, F, 'idle'); return false;
}
export default {
  kind: 'seamstress',
  cloth: [
    // the measuring tape round her neck, the chatelaine at her waist
    { at: 'tape', w: [2, 2, 2, 2, 2, 2, 2, 2, 2], seg: 3, ramp: TAPE, alt: INKS, bands: 2, layer: 'front', g: 0.2, drag: 0.88, hold: 12, when: (e) => !e.dying },
    { at: 'chat', w: [1, 1, 1, 1], seg: 2, ramp: CHAIN, bob: { r: 1, ramp: STEELS }, layer: 'front', g: 0.3, drag: 0.9, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 50); e.bCd = 120; e.wait = 0; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.bCd > 0) e.bCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = dy > -40 && dy < 24;
      if (adx < SNIP + 4 && e.cd <= 0 && level) { F.face(e); if (F.engage(e, 'snip')) { go(e, F, 'snip'); e.cd = F.irnd(50, 70); } return; }
      if (adx > 70 && adx < 190 && e.cd <= 0 && !e.bCd && Math.abs(dy) < 12) { F.face(e); if (F.engage(e, 'bobbin')) { go(e, F, 'bobbin'); e.cd = F.irnd(80, 110); e.bCd = 280; } return; }
      if (adx > 90 && adx < 220 && e.cd <= 0) { F.face(e); if (F.engage(e, 'pins')) { go(e, F, 'pins'); e.cd = F.irnd(80, 110); } return; }
      close(e, F, SNIP - 6, 0.33);
    } else if (s === 'snip') {
      if (key && i === 2) F.telegraph(e, 'glint', 10, { hold: false });
      if (key && i === 4) F.step(e, e.face * 5);
      if (key && i === 5) F.sfx('stab');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F);
    } else if (s === 'pins') {
      if (key && i === 2) F.telegraph(e, 'glint', 10, { hold: false });
      if (key && i === 4) {
        const q = (an.pt && an.pt[4]) || [18, -45], x = e.x + e.face * q[0], y = e.y + q[1], a0 = Math.atan2(p.y - 30 - y, p.x - x);
        for (let k = 0; k < 3; k++) { const a = a0 + (k - 1) * 0.14; F.shoot(e, { x, y, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5, r: 4, parry: true, set: PIN, frames: PIN, draw: drawAngled, life: 120, stick: 40 }); }
        F.sfx('stab');
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'bobbin') {
      if (key && i === 2) F.telegraph(e, 'glint', 16, { hold: false });
      if (key && i === 4) { F.shoot(e, { x: e.x + e.face * 18, y: e.y - 5, vx: e.face * 2.8, vy: 0, r: 5, parry: true, frames: SPOOL, dur: 3, flip: e.face < 0, life: 110 }); F.sfx('knock'); }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.6; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.dying = true; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 2 && !e.rang) { e.rang = true; F.sfx('clank'); }
    if (i === 4 && !e.fell) { e.fell = true; F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
