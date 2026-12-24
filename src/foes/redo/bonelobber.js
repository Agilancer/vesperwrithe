// The Ossuary Pitcher, remade (painted by tools/art/foes/redo/bones/bonelobber.mjs). As he did, he keeps a throw's length off, pacing, and lobs
// bones out of his bag end over end; every other time a pair, one high and slow, one low and quick a beat after it. Rushed, he hops back
// and pitches two flat as he lands. New:
//   pitch   the bag comes round, up goes a knee, and a dead man's skull is held under his chin; and then it is on him, flat and fast, at
//           the height of his head. Duck under it
//   guard   the bag of bones up before his face: one light blow rattles on it
import { own, play, rest, begin, set } from './_own.js';
const BONE = set('bonelobber', 'bone', 8), SKULL = set('bonelobber', 'skull', 4), G = 0.17;
// high: a long slow arc to where he stands; low: a short quick one to where he is running; flat: a quick low one; lead: the same, ahead of his run
function lob(e, F, x, y, how) {
  const p = F.p, d = Math.abs(p.x - x), t = how === 'high' ? F.clamp(d * 0.32 + 30, 34, 64) + (e.pair ? 8 : 0) : how === 'low' ? F.clamp(d * 0.2 + 20, 22, 44) : F.clamp(d * 0.16 + 16, 18, 34);
  const tx = how === 'high' ? p.x + F.rnd(-10, 10) : how === 'flat' ? p.x : p.x + F.clamp((p.vx || 0) * t * 0.5, -60, 60), ty = p.y - (how === 'high' ? 24 : 16);
  F.shoot(e, { x, y, vx: F.clamp((tx - x) / t, -3.6, 3.6), vy: (ty - y - 0.5 * G * t * t) / t, g: G, r: 4, parry: true, life: 220, frames: BONE, dur: 3, flip: e.face < 0, dmg: Math.ceil(F.st(e).atk * (e.pair ? 0.75 : 1)) }); F.sfx('swing');
}
const volley = (e, F, skip, pair, quick) => { F.face(e); play(e, F, 'throw'); e.pair = pair; e.quick = quick; e.q2 = 0; if (skip) { e.at = skip; e.fi = F.frame(e) - 1; } };
function rushed(e, F) {
  if (!F.claimToken(e, 1, 120, 'ranged')) return false; e.hbCd = F.irnd(150, 220);
  if (F.hopBack(e, 1.1)) { e.mv.after = (q) => volley(q, F, 11, true, true); return true; } volley(e, F, 0, true, true); return true;
}
export default own('bonelobber', {
  poise: 0.12, ring: 'knock', fell: 'knock', lands: 'knock', wide: 18, guard: { odds: 0.3, r: 58 },
  init(e) { e.drT = e.drCd = e.q2 = 0; e.hbCd = 0; },
  each(e, F) { if (e.hbCd > 0) e.hbCd--; if (e.q2 > 0 && --e.q2 === 0 && e.state === 'throw') lob(e, F, e.x + e.face * 14, e.y - 36, e.quick ? 'lead' : 'low'); },
  shaken(e) { e.q2 = 0; },
  ev(e, F, v, x, y) {
    if (v === 'bone') { lob(e, F, x, y, e.quick ? 'flat' : 'high'); if (e.pair) e.q2 = 8; return; }
    F.sfx('shot'); F.shoot(e, { x, y, vx: e.face * 3.6, vy: 0, r: 4, parry: true, token: true, life: 110, frames: SKULL, dur: 3, dmg: F.st(e).atk });
  },
  throw(e, F) { if (e.pair && !e.quick && F.frame(e) === 3 && e.tm === 18) F.telegraph(e, 'glint', 14, { hold: false, tip: [-12, -56, 6, 6] }); if (F.done(e) && !(e.q2 > 0)) { const two = e.pair; e.pair = e.quick = false; rest(e, F, two ? F.irnd(90, 140) : F.irnd(60, 110)); } },
  pitch(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (d < 52 && dy < 40 && e.hbCd <= 0 && rushed(e, F)) return;
    if (e.cd <= 0 && d < 230 && F.seen(e, 8)) {
      if (e.ncd <= 0 && d > 70 && dy < 14 && F.p.onGround && begin(e, F, 'pitch', 'ranged', 180, F.irnd(440, 640))) return;
      if (F.claimToken(e, 1, 140, 'ranged')) { e.alt = !e.alt; volley(e, F, 0, e.alt && d > 70, false); return; } e.cd = F.irnd(14, 26);
    }
    // eighty to a hundred and fifty off, and never long in one spot
    if (d > 150) { if (F.walk(e, 0.55)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle'); return; }
    if (e.drT > 0) { e.drT--; if (F.step(e, e.drD * e.face * 0.5)) { e.drT = 0; if (d < 80) e.cd = Math.min(e.cd, 20); } if (!e.drT) { F.anim(e, 'idle'); e.drCd = F.irnd(14, 40); } return; }
    if (e.drCd > 0) { e.drCd--; return; } e.drD = d < 80 || (d < 130 && Math.random() < 0.6) ? -1 : 1; e.drT = F.irnd(24, 44); F.anim(e, e.drD < 0 ? 'back' : 'walk');
  },
});
