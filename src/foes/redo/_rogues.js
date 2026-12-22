// What the four robbers of the Gallowswood road share (footpad.js, poacher.js, waylayer.js, hedgeknife.js): the drill of
// the old family (src/foes/rogues.js) with a guard to each man and no two of them ever in step.
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const TAU = Math.PI * 2;
export const FREE = { idle: 1, walk: 1, back: 1 };
export const sgn = (v) => (v < 0 ? -1 : 1);
export const set = (kind, s, n) => Array.from({ length: n }, (_, i) => `rd_${kind}_s_${s}_${i}`);
export const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / TAU) * n) % n) + n) % n;
export const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k * (e.rally > 0 ? 1.25 : 1)));
export const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += Array.isArray(an.dur) ? an.dur[k] : an.dur; return t; };

export function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
// back to standing: each man takes his own moment of the idle up, so two of a kind never breathe together
export const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle', true); const an = F.an(e); if (an) e.at = Math.floor(e.own * startOf(an, 3)); e.state = 'idle'; e.fi = -1; e.hd = false; if (cd !== undefined) e.cd = cd; };
export function seek(e, F, i) { const an = F.an(e); if (an) { e.at = startOf(an, i); e.fi = i - 1; } }
// the clip from the key it was on to the one it is on: the steps its keys take, their events, the tell, the blow
export function run(e, F, B) {
  const an = F.an(e); if (!an) return; const i = F.frame(e), n = an.frames.length;
  if (i !== e.fi) {
    let j = e.fi;
    for (let k = 0; k < n && j !== i; k++) {
      if (j >= 0 && an.adv && an.adv[j]) { let d = an.adv[j]; if (B.stop && B.stop[e.anim]) d = Math.max(0, Math.min(d, F.dx(e) * e.face - B.stop[e.anim])); if (d && F.step(e, e.face * d)) e.bump = 1; }   // (stop: he pulls up this far short of him)
      if (++j >= n) { if (!an.loop) break; j = 0; }
      const t = B.tell && B.tell[e.anim]; if (t && t[0] === j) F.telegraph(e, t[1] || 'glint', t[2] || 14, { hold: false, tip: t[3], socket: true });
      if (an.ev && an.ev[j] && B.ev) { const p = an.pt && an.pt[j]; B.ev(e, F, an.ev[j], p ? e.x + e.face * p[0] : e.x, p ? e.y + p[1] : e.y - 30); }
      if (an.hit && an.hit[j] && !(j > 0 && an.hit[j - 1]) && F.seen(e, 40)) F.sfx((B.air && B.air[e.anim]) || 'swing');
    }
    e.fi = i;
  }
  if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], dmgOf(e, F, (B.dmg && B.dmg[e.anim]) || 1))) e.hd = true;
}
// how far forward a blow goes from his feet: its boxes and the ground it covers
const RCH = {};
export function reach(e, F, anim) {
  const key = e.kind + ':' + anim; if (RCH[key]) return RCH[key]; const a0 = e.anim; e.anim = anim; const an = F.an(e); e.anim = a0; if (!an) return 40;
  let r = 0, go = 0; for (let i = 0; i < an.frames.length; i++) { if (an.hit && an.hit[i]) r = Math.max(r, go + an.hit[i][0] + an.hit[i][2]); if (an.adv) go += an.adv[i]; }
  return (RCH[key] = r || 40);
}
export const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// walk to `want` px of him, a little slack so he does not dither; true while walking. Stopped, he works his feet
export function close(e, F, want) {
  const adx = Math.abs(F.dx(e)); e.want = want;
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } rest(e, F); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') { play(e, F, 'walk'); seek(e, F, e.own < 0.5 ? 0 : 4); } return true; }
  if (e.state === 'walk') rest(e, F); return false;
}
// a man with something to throw or shoot keeps his distance: too near, `away`; too far, on; between shots a few steps
export function band(e, F, near, far, away, shoot, o = {}) {
  const adx = Math.abs(F.dx(e));
  if (adx < near && e.cd2 <= 0) { e.drT = 0; away(e, F); e.cd2 = o.awayCd ?? 120; return; }
  if (e.drT > 0) { if (--e.drT <= 0 || e.bump) { e.drT = 0; e.bump = 0; F.face(e); rest(e, F); e.drCd = F.irnd(24, 48); } return; }
  if (adx > far) { close(e, F, far - 30); return; } e.want = 0; if (e.state === 'walk') rest(e, F); F.face(e);
  if (e.cd <= 0 && level(e, F, o.up ?? 80, o.down ?? 50)) shoot(e, F, adx);
  else if (e.cd > 30 && !(e.drCd-- > 0)) { const s = sgn(F.dx(e)), mid = (near + far) / 2; e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; play(e, F, 'walk'); e.drT = F.irnd(24, 40); }
}
// swung at from close in front: once a swing he makes up his mind, and not every time
export function wary(e, F, odds, r = 82) {
  const a = F.p.atk; if (!a || a === e.sawA || e.gcd > 0 || !e.ground || Math.abs(F.dx(e)) > r || Math.abs(F.dy(e)) > 44) return false;
  e.sawA = a; return Math.random() < odds;
}
export const inFront = (e, F) => (F.p.x - e.x) * e.face > 0;
export const dust = (F, x, y) => { const f = F.floorAt(x, y - 20, y + 30); if (f !== null) F.spawnFx('dust', x, f); };
export function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }

// Where he can be struck and where he hurts to touch are two boxes. Struck: the one his painter laid about him in this
// key (an.body), out to the front of his face when he leans. Touched: the narrow one he always had (his stats: null here).
// The core reads e.box for both, the blade's before he thinks and the touch's just after, so think marks the tick
// (e.brush) and the next reading in it is the touch's. e.low: down flat under a blow (the Waylayer), for both
function bodied(e, F) {
  Object.defineProperty(e, 'box', { configurable: true, set() {}, get() {
    if (e.low) return [e.x - 9, e.y - 30, 18, 30]; if (e.brush === F.G.tick) { e.brush = 0; return null; }
    if (e.dying || e.state === 'death' || e.reel > 0 || e.raiding) return null; const an = F.an(e), b = an && an.body && an.body[F.frame(e)]; if (!b) return null;
    return [e.face > 0 ? e.x + b[0] : e.x - b[0] - b[2], e.y + b[1], b[2], b[3]];
  } });
}
function mind(e, F, B) {
  if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
  for (const k of ['cd', 'cd2', 'gcd', 'ncd']) if (e[k] > 0) e[k]--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
  run(e, F, B); e.low = e.untargetable = false; const s = e.state; if (B.each) B.each(e, F, s);
  if (FREE[s]) {
    if (s === 'walk' && e.anim !== 'walk') e.state = 'idle';   // the core's footwork stood him still: he decides again
    if (F.p.dead && !e.loot) { if (s !== 'idle') rest(e, F); return; }
    if (!e.loot && !F.aware(e)) { if (s !== 'idle') rest(e, F); return; }
    B.free(e, F); if (e.state === 'idle' && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8);
  } else if (B[s]) B[s](e, F);
  else if (F.done(e)) rest(e, F);
}
// a robber: B = { free, <state>(e, F), ev, turn(e, a, F) -> true when his guard turns the blow, soft(e) -> true while his body does no harm, poise, tell, ... }
export const rogue = (kind, stats, B, more = {}) => ({
  kind, stats: { agile: true, style: 'agile', ...stats },
  init(e, F) { bodied(e, F); e.own = Math.random(); rest(e, F); e.cd = F.irnd(30, 70); e.cd2 = 0; e.gcd = F.irnd(20, 90); e.ncd = F.irnd(60, 160); e.kb = 0; e.pz = 0; e.wait = 0; e.drT = 0; e.drCd = 0; e.loot = 0; e.fleeT = 0; e.away = 0; },
  think(e, F) {
    if (!F.an(e)) return; mind(e, F, B); e.harmless = !!(B.soft && B.soft(e)); e.brush = e.harmless || e.mv || F.p.dead || e.touchT > F.G.tick ? 0 : F.G.tick;
  },
  hit(e, dmg, a, F) {
    if (B.turn && B.turn(e, a || {}, F)) return false; if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt' && e.state !== 'flee';
    if (((a && a.cls === 'heavy') || e.pz >= e.hpMax * B.poise * (busy ? 2 : 1)) && e.ground) { e.pz = 0; e.tg = null; F.releaseToken(e); F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - F.p.x) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { if (B.spill) B.spill(e, F); F.releaseToken(e); e.tg = null; e.low = e.untargetable = false; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    run(e, F, B);
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); }, ...more,
});
