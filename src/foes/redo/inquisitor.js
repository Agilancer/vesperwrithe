// The Inquisitor, remade (painted by tools/art/foes/redo/gaol/inquisitor.mjs). He keeps his distance (50 to 80 px), the
// censer swinging:
//   swing         the spiked ball drawn back low behind him and held; then over in a great arc and down, and its
//                 choking smoke left to drift on from where it fell. Step back out of the arc, and out of the smoke
// and two things of his own:
//   castSentence  he opens the ledger and reads (its words alight, held), lifts the fork and strikes it on the floor:
//                 a line of burning script runs along the floor from him. Jump it
//   record        his ward. A blow at him from the front finds the ledger put up before it and is written down (it is
//                 turned). But the writing takes him: for a while afterwards he is slow, on his feet and to act
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_inquisitor_s_' + n + '_' + i);
const SMOKE = N('smoke', 3), SCRIPT = N('script', 3);
const BLK = ['#0e1029', '#0e1029', '#181a3a', '#23264f', '#333967'], WHT = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'], IRON = ['#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88'], BOOK = ['#100f2a', '#1c1635', '#381d3b', '#4d2f48', '#c6a483'];
const SPARK = ['#c83a0c', '#f47a18', '#ffc23c'];
const FREE = { idle: 1, walk: 1, back: 1 }, SPEED = 0.5, LO = 50, HI = 80;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const hasBook = (e) => e.state !== 'castSentence' && e.state !== 'record';

function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x + e.face * 30, y = q ? e.y + q[1] : e.y - 10;
  if (e.state === 'swing') {
    if (i === 2) F.telegraph(e, 'glint', 18, { hold: false }); else if (i === 5) F.sfx('swingHeavy');
    else if (i === 7) { F.shoot(e, { x, y: y - 8, vx: e.face * 0.35, vy: -0.05, r: 9, life: 110, dmg: Math.ceil(F.st(e).atk * 0.6), pierce: true, frames: SMOKE, dur: 7, flip: e.face < 0 }); F.sfx('cast'); F.shake(2); }
  } else if (e.state === 'castSentence') {
    if (i === 2) { F.telegraph(e, 'heavy', 24, { hold: false }); const f = F.floorAt(e.x, e.y - 8, e.y + 8) ?? e.y; F.rune(e.x + e.face * 90, f, 30, { w: 80 }); F.sfx('tell'); }
    else if (i === 7) { const f = F.floorAt(e.x, e.y - 8, e.y + 8) ?? e.y; F.shoot(e, { x: e.x + e.face * 22, y: f - 5, vx: e.face * 2.8, vy: 0, r: 6, life: 90, dmg: dmgOf(e, F, 1.2), pierce: true, frames: SCRIPT, dur: 4, glow: 16, flip: e.face < 0, onEnd: (s) => F.debris(s.x, s.y, 4, SPARK) }); F.sfx('cast'); F.shake(2); }
  } else if (e.state === 'record') { if (i === 1) F.sfx('deny'); }
}

function free(e, F) {
  const p = F.p, slow = e.slow > 0;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const adx = Math.abs(F.dx(e)), ady = Math.abs(F.dy(e)); F.face(e);
  if (e.cd <= 0) {
    if (!e.scd && adx > 70 && adx < 220 && ady < 16 && F.seen(e, 4)) { if (play(e, F, 'castSentence')) { e.cd = F.irnd(90, 140); e.scd = 320; return; } }
    else if (adx < 90 && ady < 50) { if (play(e, F, 'swing')) { e.cd = F.irnd(90, 140); return; } }
  }
  const want = adx > HI ? 1 : adx < LO ? -1 : 0;
  if (!want) { if (e.state !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; } return; }
  if (e.state === 'idle') F.anim(e, 'walk'); e.state = want > 0 ? 'walk' : 'back';
  if (F.step(e, e.face * want * SPEED * (slow ? 0.4 : 1)) !== 0) { F.anim(e, 'idle'); e.state = 'idle'; }
}

export default {
  kind: 'inquisitor',
  stats: { fluid: 'blood' },
  cloth: [
    // the scapular's two ends down his back, the hood's cords, the ledger of confessions on its chain
    { at: 'scapF', w: [4, 4, 4, 4, 3, 3], seg: 4, ramp: WHT, layer: 'back', g: 0.28, drag: 0.87, behind: -3, hold: 12 },
    { at: 'scapN', w: [5, 5, 5, 5, 4, 4, 3], seg: 4, ramp: WHT, layer: 'back', g: 0.3, drag: 0.87, behind: -4, hold: 12 },
    { at: 'cord', w: [1, 1, 1, 1, 1], seg: 2, ramp: WHT, bob: { r: 1, ramp: WHT }, layer: 'back', g: 0.24, drag: 0.9, behind: -2, hold: 12 },
    { at: 'ledger', w: [1, 1, 1, 1], seg: 2, ramp: IRON, bob: { r: 4, ramp: BOOK }, layer: 'front', g: 0.34, drag: 0.9, hold: 12, when: hasBook },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(40, 80); e.kb = 0; e.pz = 0; e.rcd = 0; e.scd = 100; e.slow = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.slow > 0) { e.slow--; if (e.cd > 0 && (e.slow & 1)) e.cd++; }   // slow to act, too
    if (e.cd > 0) e.cd--; if (e.rcd > 0) e.rcd--; if (e.scd > 0) e.scd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    const h = an.hit && an.hit[i]; if (h && !e.hd && F.strike(e, h, dmgOf(e, F))) e.hd = true;
    if (F.done(e)) { if (s === 'record') { e.slow = 170; e.cd = Math.max(e.cd, 50); } rest(e, F, s === 'hurt' ? Math.max(e.cd, 12) : undefined); }
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'record') return F.frame(e) > 4;
    if (!e.rcd && FREE[e.state] && (p.x - e.x) * e.face > 0 && !(a && a.quiet) && !e.mv) {
      e.rcd = 340; F.releaseToken(e); e.tg = null; F.anim(e, 'record', true); e.state = 'record'; e.fi = -1; F.debris(e.x + e.face * 16, e.y - 46, 4, WHT.slice(2));
      return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 12);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3) F.sfx('thud'); else if (i === 5) { F.sfx('thud'); F.sfx('chainrun'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
