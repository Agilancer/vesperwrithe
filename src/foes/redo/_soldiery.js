// What Velscour's blood-red line shares (redspear.js, redsword.js, redshield.js, redhalberd.js, redbow.js, wallarcher.js,
// sergeant.js, watchman.js) and the five in harness (ironsword.js, ironhalberd.js, boneguard.js, risewarden.js, sluiceguard.js; painted by
// tools/art/foes/redo/soldiery/): the drill of the old family (src/foes/soldiery.js): each man works through his own list of
// blows, never the same twice running, answers a leap with the rising cut and a retreat with the thrust, and shoves whoever
// is too near for his weapon. To that each has one blow more, now and then, and a guard of his own, held on its own clock.
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
//
// A man is a table, B = {
//   poise            the share of his life that staggers him
//   cd: [a, b]       the rest after a blow
//   forms: [...]     his blows in their order (none: he has `attack`, and his own); own: the one that is new, ownCd: how long before he has it again
//   near             what he does at arm's length when the last was a shove: a blow, or a list he goes round; apart: how many of those
//                    between two shoves (1)
//   guard: [a, b]    how long his guard lasts, gcd: how long before the next; raise(e, F, adx) -> true when he takes it up;
//                    turned(e, F) a blow turned by it; hold(e, F) while it is up; lower(e, F) -> true when he goes on from it
//   free(e, F, B)    his own way of deciding in place of the drill (the two with bows); each(e, F) every tick, dying too;
//                    init(e, F);  placed: he never leaves his spot, whatever hits him
//   frail: { clip: key }  as far as this key of it any blow that lands breaks it off
//   first(e, F, adx) -> true when something of his own comes before the drill; want(e, F, adx, r) how near he comes
//   slide: { clip: [px, decay, from key, no nearer than] }  what he drives on by while a blow is live;  dmg: { clip: share }
//   <state>(e, F)    a state of his own;  ev(e, F, name, x, y) -> true when it is dealt with }
import { FREE, play, rest, close, reach, level, inFront, dust, sgn, dmgOf, set, drawAngled } from './_rogues.js';
export { set, drawAngled, FREE, play, rest, close, reach, level, inFront, dust, sgn, dmgOf };
// one clip run on into another, the token kept
export function force(e, F, anim, state = anim) { F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; e.sp = 0; }
// what goes through a guard or a shield, from in front
export const through = (a) => a.cls === 'heavy' || a.kind === 'crush' || !!a.el;
// one floor, whole and with nothing standing on it, for n px before him: for what goes along it
export function whole(e, F, n) { for (let d = 8; d <= n; d += 8) { const x = e.x + e.face * d, f = F.floorAt(x, e.y - 6, e.y + 6); if (f === null || Math.abs(f - e.y) > 2 || F.solid(x, e.y - 6)) return false; } return true; }
export const guarding = (e) => e.state === 'guard' && e.anim !== 'guardout';
// swung at from close in front: he makes up his mind once a swing
export function swungAt(e, F, odds, r = 82) { const a = F.p.atk; if (!a || a === e.sawA || !e.ground || Math.abs(F.dx(e)) > r || !level(e, F, 44, 44)) return false; e.sawA = a; return Math.random() < odds; }

const AIR = { attack: 'swing', check: 'swing', impale: 'stab', hopthrust: 'stab', butt: 'swing' };
// the clip from the key it was on to the one it is on: its steps, its tell, its events, the swish; then the blow itself
function run(e, F, B) {
  const an = F.an(e); if (!an) return; const i = F.frame(e), n = an.frames.length;
  if (i !== e.fi) {
    let j = e.fi;
    for (let k = 0; k < n && j !== i; k++) {
      if (j >= 0 && an.adv && an.adv[j] && F.step(e, e.face * an.adv[j])) e.bump = 1;
      if (++j >= n) { if (!an.loop) break; j = 0; }
      const t = an.tell && an.tell[j]; if (t) F.telegraph(e, t[1], t[2] + (e.xh || 0), { hold: false, tip: t[0], socket: true });
      const v = an.ev && an.ev[j], p = an.pt && an.pt[j]; if (v) said(e, F, B, v, p ? e.x + e.face * p[0] : e.x + e.face * 20, p ? e.y + p[1] : e.y);
      if (an.hit && an.hit[j] && !(j > 0 && an.hit[j - 1]) && F.seen(e, 40)) F.sfx(B.heavy ? 'swingHeavy' : AIR[e.anim] || 'swing');
    }
    e.fi = i;
  }
  const h = an.hit && an.hit[i]; if (!h) return;
  const s = B.slide && (B.slide[e.state] || B.slide[e.anim]); if (s && !(s[2] > i)) { if (!e.sp) { e.sp = s[0]; F.trail(e, 10); if (s[0] > 3.2) F.sfx('dash'); } if (F.dx(e) * e.face > (s[3] || 0) || F.dx(e) * e.face < 0) F.step(e, e.face * e.sp); e.sp *= s[1]; }
  if (!e.hd && F.strike(e, h, dmgOf(e, F, (B.dmg && B.dmg[e.anim]) || 1))) { e.hd = true; if (B.caught) B.caught(e, F); }
}
function said(e, F, B, v, x, y) {
  if (B.ev && B.ev(e, F, v, x, y)) return; if (!F.seen(e, 20)) return;
  if (v === 'shake') { F.shake(3); dust(F, x, y); } else if (v === 'land') { dust(F, x, y); F.sfx('thud'); } else if (v === 'set') { dust(F, x, y); F.sfx('step'); }
  else if (v === 'heap') { dust(F, x, y); F.sfx('thud'); } else if (v === 'sit' || v === 'knee') { dust(F, x, y); F.sfx('clank'); }
}

// his next blow: down his list, but up at a man in the air, a thrust at one out of reach, a shove at one too near
function duel(e, F, B, own) {
  if (!B.forms) { const m = own ? B.own : 'attack'; if (!play(e, F, m, (B.as && B.as[m]) || m)) return; if (own) e.ncd = F.irnd(...B.ownCd); e.cd = F.irnd(...B.cd); return; }
  const list = B.forms, turn = e.form || 0, adx = Math.abs(F.dx(e)); let move = list[turn % list.length];
  if (!F.p.onGround && F.dy(e) < -10) { move = 'rising'; own = false; } else if (adx > reach(e, F, move) + 2 && list.includes('impale')) move = 'impale';
  if (move === e.lastForm) move = list[(list.indexOf(move) + 1) % list.length];
  if (adx < 24 || (adx < 32 && e.lastBlow !== 'check')) { if (B.near && (e.nr || 0) > 0) move = [].concat(B.near)[(e.nf || 0) % [].concat(B.near).length]; else move = 'check'; } else if (own) move = B.own;
  if (!play(e, F, move, (B.as && B.as[move]) || move)) return;
  if (move === 'check') e.nr = B.apart || 1; else if (e.nr > 0) { e.nr--; if ([].concat(B.near || []).includes(move)) e.nf = (e.nf || 0) + 1; }
  e.lastBlow = move; if (move === B.own) e.ncd = F.irnd(...B.ownCd); else { e.form = turn + 1; e.lastForm = move; }
  e.cd = F.irnd(...B.cd); if (B.begun) B.begun(e, F);
}
// into his guard, for so long and no longer: a blow it turns jolts him and never winds the clock on
export function guard(e, F, B) { F.face(e); if (!play(e, F, 'guardin', 'guard')) return false; e.gu = e.t + F.irnd(...B.guard); e.gn = 0; e.gcd = F.irnd(...B.gcd); return true; }
function hold(e, F, B) {
  if (e.anim === 'guardout') { if (F.done(e)) rest(e, F, Math.min(e.cd, 24)); return; }
  if (e.t >= e.gu) { if (B.lower && B.lower(e, F)) return; force(e, F, 'guardout', 'guard'); return; }
  if (e.anim !== 'guard' && F.done(e)) force(e, F, 'guard'); if (B.hold) B.hold(e, F);
}
function free(e, F, B) {
  if (!F.aware(e)) { if (e.state !== 'idle') rest(e, F); return; }
  const adx = Math.abs(F.dx(e)); if (B.first && B.first(e, F, adx)) return;
  if (e.gcd <= 0 && level(e, F) && B.raise(e, F, adx) && guard(e, F, B)) return;
  const own = !!B.own && e.ncd <= 0 && F.p.onGround, r = reach(e, F, own ? B.own : 'attack'), w = B.want && B.want(e, F, adx, r);
  // he walks on from exactly where his blow no longer reaches (`close` sets off 10 px past what it is told): there is no spot
  // between the two where he would stand and look; and a man who stands higher or lower he comes right up to, stairs and all
  if (close(e, F, F.p.onGround && !level(e, F, 36) ? 20 : w || r - (own ? 10 : 6))) { if (w) e.want = 0; return; } F.face(e);
  if (e.cd <= 0 && level(e, F, 36) && adx <= r + (own ? 0 : 4)) duel(e, F, B, own);
}

// where he can be struck is where his body is in this key (an.body); where he hurts to touch is what it always was
function bodied(e, F) {
  Object.defineProperty(e, 'box', { configurable: true, set() {}, get() { if (e.dying || e.state === 'death') return null; const an = F.an(e), b = an && an.body && an.body[F.frame(e)]; return b ? [e.face > 0 ? e.x + b[0] : e.x - b[0] - b[2], e.y + b[1], b[2], b[3]] : null; } });
  Object.defineProperty(e, 'tbox', { configurable: true, set() {}, get() { const s = F.st(e); return [e.x - s.w, e.y - s.h, s.w * 2, s.h]; } });
}
export const soldier = (kind, B, stats = {}) => ({
  kind, stats: { drill: 1, ...stats },   // (drill: walking and getting nowhere, he stops and decides again: the core's `choreo`)
  init(e, F) { bodied(e, F); e.own = Math.random(); e.cd2 = 0; if (B.init) B.init(e, F); rest(e, F); e.cd = F.irnd(30, 70); e.ncd = F.irnd(90, 260); e.gcd = F.irnd(40, 160); e.kb = e.pz = e.wait = e.sp = e.xh = 0; },
  think(e, F) {
    if (!F.an(e)) return;
    if (B.placed) e.kb = 0; if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd -= e.rally > 0 ? 2 : 1; if (e.rally > 0) e.rally--; if (e.ncd > 0) e.ncd--; if (e.cd2 > 0) e.cd2--; if (e.gcd > 0) e.gcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    run(e, F, B); if (B.each) B.each(e, F); const s = e.state, near = Math.abs(F.dx(e)), an = F.an(e);
    // as he draws back for a blow he makes himself room, and when the men behind push him in he gives way until he has it again
    // (`mk`: begun, he goes on to the end of it, not a pixel to and fro): he never stands in a man
    const live = an && an.hit && an.hit[F.frame(e)], w = F.st(e).w;
    if (near > w + 12 || live) e.mk = 0; else if (near < w + 8 || FREE[s] || F.frame(e) < 2) e.mk = 1;
    if (!B.placed && near < w + 13 && e.ground && level(e, F) && (FREE[s] || (an && an.hit && (F.frame(e) < 2 || (!live && e.mk))))) F.step(e, -sgn(F.dx(e)));
    if (FREE[s]) {
      if (s === 'walk' && e.anim !== 'walk') e.state = 'idle';   // the core's footwork stood him still: he decides again
      if (F.p.dead) { if (s !== 'idle') rest(e, F); return; }
      (B.free || free)(e, F, B); if (FREE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8);
    } else if (s === 'guard') hold(e, F, B); else if (B[s]) B[s](e, F); else if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a = {}, F) {
    const front = inFront(e, F);
    if (front && !through(a)) {
      if (guarding(e)) { e.gn++; force(e, F, 'guardhit', 'guard'); e.kb = -e.face * 1.2; F.sfx('clank'); if (B.turned) B.turned(e, F); return false; }
      if (B.shield && B.shield(e, F)) return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    const frail = B.frail && B.frail[e.anim] >= F.frame(e);
    if ((a.cls === 'heavy' || frail || (guarding(e) && front) || e.pz >= e.hpMax * B.poise * (busy ? 2 : 1)) && e.ground) { e.pz = 0; e.tg = null; F.releaseToken(e); force(e, F, 'hurt'); e.kb = sgn(e.x - F.p.x) * (a.cls === 'heavy' ? 3 : 1.8); e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.rally = 0; force(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) {
    run(e, F, B); if (B.each) B.each(e, F);
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
});

// ---- the two with bows. A shot is a sixteenth-turned picture of its own (rd_<kind>_s_<shot>_<i>); it sticks where it strikes
// the way it would go, step by step: true when nothing stands in it before it is past him (or is come to his feet: `to`)
export function clear(F, x, y, vx, vy, g, to = null) {
  const tx = to ? to[0] : F.p.x, d = Math.sign(tx - x) || 1; for (let t = 0; t < 220; t++) { vy += g; x += vx; y += vy; if (to ? vy > 0 && y >= to[1] - 6 : (tx - x) * d <= 8) return true; if (F.solid(x, y) || y < -180) return false; } return false;
}
// a shot leaves the bow's nose, unless a wall has come between it and him: then from this side of the wall
export function nose(e, F, x, y) { const s = Math.sign(x - e.x) || e.face; let q = e.x; while ((x - q) * s > 3 && !F.solid(q + s * 4, y)) q += s * 4; return (x - q) * s > 3 ? q - s * 2 : x; }
// more of them from beyond the edge of his sight (the sergeant's horn, the watchman's cry): at most two alive of those he called
export function callUp(e, F, kinds) {
  e.called = (e.called || []).filter((m) => !m.dead && !m.dying); if (e.called.length >= 2) return;
  const G = F.G, side = Math.random() < 0.5 ? -1 : 1;
  for (const sd of [side, -side]) { const x = sd > 0 ? G.cam.x + G.ww + 20 : G.cam.x - 20, f = F.floorAt(x, e.y - 60, e.y + 60); if (f === null || x < 20 || x > G.rw - 20 || F.wallAt(x, f, 8, 40)) continue;
    const m = F.spawn(kinds[F.irnd(0, kinds.length - 1)], x, f, { lv: e.lv }); if (m) { m.aw = true; e.called.push(m); } return; }
}
