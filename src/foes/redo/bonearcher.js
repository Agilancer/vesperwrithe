// The Bone Bowman, remade (painted by tools/art/foes/redo/bones/bonearcher.mjs). He keeps well off, an arrow always on the string.
//   shoot   to the cheek, held; loosed flat when you stand level with him
//   lob     leaning right back, held; over whatever is between. Every other time a second goes flat at your knees a beat after it
//   rushed, he hops back and looses two flat as he lands, the second ahead of your run
// and two things of his own:
//   rain    down on one knee, the bow laid over and three shafts on the one string, held; where they will come down is marked on the
//           floor before you, on you and behind you. Stand between the marks
//   guard   swung at close to, he may hold the stave up before him in both hands: it turns a light blow, not two
import { bones, force, rest, close, play, set, drawAngled, dmgOf, warded } from './_bones.js';
import { nose } from './_soldiery.js';
const ARROW = set('bonearcher', 'arrow', 16), HG = 0.14, SPREAD = 46;
const lob = (x, y, tx, ty, t, g) => [(tx - x) / t, (ty - y - 0.5 * g * t * t) / t];
// one arrow: flat (level at his chest), arc (over what is between), high (the pair's lob, a little long), skim (flat at his knees),
// aim (straight at his chest), lead (ahead of his run)
function loose(e, F, x, y, how) {
  const p = F.p, ad = Math.abs(p.x - x); let vx, vy, g = 0; x = nose(e, F, x, y);
  if (how === 'flat') { vx = e.face * 4.2; vy = F.clamp((p.y - 30 - y) / Math.max(20, ad / 4.2), -0.8, 0.8); }
  else if (how === 'skim') { vx = e.face * 4; vy = F.clamp((p.y - 10 - y) / Math.max(20, ad / 4), -0.6, 0.9); }
  else if (how === 'aim' || how === 'lead') [vx, vy] = F.leadAim(x, y, 4, how === 'lead' ? 0.6 : 0, 30);
  else { g = 0.12; const t = F.clamp(ad / 2.6, 52, 70) + (how === 'high' ? 6 : 0); [vx, vy] = lob(x, y, p.x, p.y - 26, t, g); vx = F.clamp(vx, -3.6, 3.6); }
  F.shoot(e, { x, y, vx, vy, g, r: 3, set: ARROW, draw: drawAngled, parry: true, stick: 50, life: 240, dmg: Math.ceil(F.st(e).atk * (e.pair ? 0.75 : 1)) }); F.sfx('shot');
}
// three at once, a mark on the floor for each: none where there is no floor for it to come down on
const spots = (F) => { const p = F.p, l = []; for (const d of [-SPREAD, 0, SPREAD]) { const y = F.floorAt(p.x + d, p.y - 20, p.y + 40); if (y !== null) l.push([p.x + d, y]); } return l; };
// (the air takes the way off a shaft as it climbs, so that it comes down all but plumb: one that slanted in would strike a man
// who stood fairly between two marks)
const FALL = 66, AIR = 0.955, DRIFT = (AIR * (1 - AIR ** FALL)) / (1 - AIR);
const over = (x, y, tx, ty) => [(tx - x) / DRIFT, (ty - y - 0.5 * HG * FALL * (FALL + 1)) / FALL];
function open(F, x, y, tx, ty) { let [vx, vy] = over(x, y, tx, ty); for (let t = 0; t < FALL; t++) { vx *= AIR; vy += HG; x += vx; y += vy; if (y >= ty - 6) return true; if (F.solid(x, y) || y < -180) return false; } return true; }
function rain(e, F, x, y) {
  x = nose(e, F, x, y); spots(F).forEach(([tx, ty]) => { const [vx, vy] = over(x, y, tx, ty); F.rune(tx, ty, FALL, { w: 18 });
    F.shoot(e, { x, y, vx, vy, g: HG, r: 3, set: ARROW, draw: drawAngled, parry: true, stick: 50, life: 200, dmg: dmgOf(e, F, 0.9), think(s) { if (s.stuck) return; s.vx *= AIR; if (s.vy > 0 && s.y >= ty - 3) { s.stuck = 50; s.y = ty - 3; F.spawnFx('dust', s.x, ty); F.sfx('thud'); } } }); }); F.sfx('shot');
}
function draw(e, F, anim, o = {}) { if (!F.claimToken(e, 1, 140, 'ranged')) { e.cd = F.irnd(14, 26); return false; } F.face(e); force(e, F, anim); e.pair = !!o.pair; e.quick = !!o.quick; e.q2 = 0; if (o.skip) { e.at = o.skip; e.fi = F.frame(e) - 1; } return true; }
const quick = (e, F, skip) => draw(e, F, 'shoot', { pair: true, quick: true, skip });
const mouth = (e) => (e.state === 'lob' ? [e.x + e.face * 24, e.y - 36] : [e.x + e.face * 30, e.y - 43]);   // (the pair's second: the bow is down again by then)
const done = (e, F) => { if (F.done(e) && !(e.q2 > 0)) { const pair = e.pair; e.pair = e.quick = false; rest(e, F, pair ? F.irnd(80, 130) : F.irnd(60, 110)); } };
export default bones('bonearcher', {
  init(e) { e.drT = e.drCd = 0; },
  free(e, F) {
    const ad = Math.abs(F.dx(e)), dy = F.dy(e); e.want = 0;
    if (warded(e, F, 0.35, 60)) return;
    if (ad < 60 && Math.abs(dy) < 40 && e.cd2 <= 0) { e.cd2 = F.irnd(150, 220); e.drT = 0; if (F.hopBack(e, 1.1)) { e.mv.after = (q) => quick(q, F, 10); return; } if (quick(e, F, 0)) return; }
    if (e.cd <= 0 && ad < 260 && F.seen(e, 4)) {
      const x = e.x + e.face * 18, y = e.y - 56, lvl = Math.abs(dy) < 24 && ad > 60;
      if (e.ncd <= 0 && F.p.onGround && ad > 84 && ad < 240 && open(F, x, y, F.p.x, F.p.y)) { if (draw(e, F, 'rain')) { e.ncd = F.irnd(320, 480); e.drT = 0; } return; }
      e.alt = e.alt ? 0 : 1; const pair = lvl && !!e.alt && ad > 90; if (draw(e, F, lvl && !pair ? 'shoot' : 'lob', { pair })) e.drT = 0; return;
    }
    // a hundred to two hundred paces off, and never long in one spot
    if (e.drT > 0) { const r = F.step(e, e.drD * e.face * (e.drD < 0 ? 0.75 : 0.5)); if (r) { e.drT = 0; if (e.drD < 0 && ad < 110) e.cd = Math.min(e.cd, 20); } else e.drT--; if (!(e.drT > 0)) { rest(e, F); e.drCd = F.irnd(10, 34); } return; }
    if (ad > 190) { close(e, F, 172); return; } if (e.state === 'walk') rest(e, F); F.face(e);
    if (e.drCd > 0) { e.drCd--; return; }
    e.drD = ad < 110 || (ad < 165 && Math.random() < 0.6) ? -1 : 1; play(e, F, e.drD < 0 ? 'back' : 'walk'); e.drT = F.irnd(24, 44);
  },
  each(e, F) { if (e.q2 > 0 && --e.q2 === 0 && !e.dying && (e.state === 'shoot' || e.state === 'lob')) loose(e, F, ...mouth(e), e.quick ? 'lead' : 'skim'); },
  shoot: done, lob: done,
  rain(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 120)); },
  ev(e, F, v, x, y) {
    if (v === 'arrow') { loose(e, F, x, y, e.quick ? 'aim' : 'flat'); if (e.pair) e.q2 = 6; return true; }
    if (v === 'high') { loose(e, F, x, y, e.pair ? 'high' : 'arc'); if (e.pair) e.q2 = 12; return true; }
    if (v === 'rain') { rain(e, F, x, y); return true; }
    if (v === 'rattle') { if (F.seen(e, 20)) F.sfx('knock'); return true; } return false;
  },
});
