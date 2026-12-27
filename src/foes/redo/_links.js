// The coupled gaolers, Long Link and Short Link (two new kinds; painted by tools/art/foes/redo/links/_links.mjs). They let a man slip in the night, and
// were made fast to one another in the morning till he is found. They have one mind between them (the pair, P), and the chain is their weapon:
//   cross   one digs in his heels and holds his end at a throat's height, or down at the shins; the other runs by you with his. High: get down under it.
//           Low: over it. Each is shown before he runs. The runner himself does no harm
//   skip    you are between them: they turn the chain like a skipping rope, a slow round first and then quicker. Jump it as it comes under; or go and hit one
//   cuff    the shackled wrist, backhand, for whoever stands on their toes
//   crash   what undoes them: the Heel brought down on the chain while it is taut, or a post, a block, a corner that it catches on as they run. They go
//           head first into each other, and sit there. A heavy blow stops a runner; any blow stops the rope
//   alone   one of them down, the other has a yard and a half of chain with an empty cuff at the end of it, and swings that
// Met without the other (a scenario may call up one), each fights so from the start.
import { fresh, boxes } from './_lycans.js';
const MAX = 150, HI = 40, LO = 9, WHIP = 64, { abs, min, max, sin, cos, PI, hypot, round, sign } = Math;
const play = (e, F, anim, state = anim) => { e.state = state; e.st0 = e.t; e.seenF = -1; F.anim(e, anim, true); }, hold = (e, F, anim) => { if (e.anim !== anim) F.anim(e, anim, true); };
const up = (e) => e && !e.dead && !e.dying && e.state !== 'death', level = (a, y, d = 24) => abs(a.y - y) < d;
const hand = (e, F) => { const an = F.an(e), q = an && an.hand && an.hand[F.frame(e)]; return q ? [e.x + q[0] * e.face, e.y + q[1]] : [e.x + e.face * 14, e.y - 28]; };
const look = (e, x) => { if (abs(x - e.x) > 3) e.face = sign(x - e.x); };
// ---- the pair
function pairUp(e, F) {
  const q = F.G.enemies.find((z) => z !== e && z.links && z.kind !== e.kind && up(z) && !z.pr && abs(z.x - e.x) < 460); if (!q) return;
  const P = { men: [e, q], st: 'stalk', t: 0, cd: 40, low: true, tick: -1, ph: 0 }; e.pr = q.pr = P;
}
const mate = (e) => e.pr && e.pr.men[e.pr.men[0] === e ? 1 : 0];
const busy = (e) => e.state === 'hurt' || e.state === 'cuff' || e.state === 'land' || !!e.mv;
function to(P, st) { P.st = st; P.t = 0; P.hd = false; }
function crash(P, F, x, how) {   // the chain caught: both of them after their own wrists, to where it caught
  to(P, 'crash'); P.x = x; for (const e of P.men) { e.tg = null; look(e, x); play(e, F, 'yank'); e.ground = true; F.releaseToken(e); } F.sfx('clang'); F.sfx('chainrun'); F.shake(3); F.freeze(4); if (how) F.debris(x, P.men[0].y - 18, 5, BITS);
}
const BITS = ['#5d6c88', '#93a3b8', '#dfe8ff'];
// is there something the chain would catch on between the two of them, at the height they hold it?
function snag(P, F, x0, x1, y) { const s = sign(x1 - x0) || 1; for (let x = x0 + s * 20; (x1 - x) * s > 26; x += s * 8) if (F.solid(x, y)) return x; return null; }
function mind(P, F) {
  const p = F.p, [a, b] = P.men, G = F.G; if (P.tick === G.tick) return; P.tick = G.tick; P.t++; if (P.cd > 0) P.cd--;
  const L = a.x < b.x ? a : b, R = L === a ? b : a, d = R.x - L.x, on = level(a, b.y) && level(a, p.y, 40), mid = p.x > L.x + 22 && p.x < R.x - 22, awake = !p.dead && (F.aware(a) || F.aware(b));
  P.near = abs(a.x - p.x) < abs(b.x - p.x) ? a : b; P.far = P.near === a ? b : a; P.on = on; P.mid = mid; P.awake = awake;
  if (P.st === 'stalk') {
    if (P.round > 0) { if (!P.gone) { P.gone = P.near; P.way = sign(P.far.x - p.x) || 1; } if (--P.round <= 0 || (P.gone.x - p.x) * P.way > 44) { P.round = 0; P.cd = min(P.cd, 12); } return; } P.gone = null;   // the rope is done with: one of them goes round you, and they are side by side again
    if (!awake || !on || P.cd > 0 || busy(a) || busy(b) || !a.ground || !b.ground) return;
    if (mid) { if (d > 84 && d < MAX && P.t > 16 && F.claimToken(L, 1, 420, 'melee')) { to(P, 'skip'); P.ph = -PI * 0.5; P.turns = 0; P.want = F.irnd(3, 4); for (const e of P.men) { look(e, p.x); e.did = F.G.tick; play(e, F, 'skip'); } F.teach('links_skip', 'BETWEEN THE TWO OF THEM, JUMP THE CHAIN AS IT COMES UNDER YOU. OR HIT ONE: THE ROPE STOPS.'); F.sfx('chainrun'); } return; }
    const n = abs(P.near.x - p.x), f = abs(P.far.x - p.x); if (n < 34 || n > 112 || f > 190 || f - n > 96) return; if (!F.claimToken(P.near, 1, 170, 'melee')) { P.cd = 14; return; }
    to(P, 'tell'); P.low = P.n === undefined ? true : F.rnd(0, 1) < 0.5 ? !P.low : P.low; P.n = (P.n || 0) + 1; P.dir = sign(p.x - P.near.x) || 1; P.anc = P.near; P.run = P.far; for (const e of P.men) { look(e, p.x); play(e, F, P.low ? 'tello' : 'tellhi'); }
    F.sfx('clank'); F.teach('links_cross', 'WHERE THEY HOLD THE CHAIN IS WHERE IT WILL COME. LOW: JUMP IT. HIGH: GET DOWN. OR BRING THE HEEL DOWN ON IT.'); return;
  }
  if (P.st === 'tell') { if (busy(a) || busy(b)) return stop(P, F, 46); if (P.t > 33) { to(P, 'cross'); a.did = b.did = F.G.tick; P.y = P.anc.y - (P.low ? LO : HI); P.stop = 0; play(P.anc, F, P.low ? 'bracelo' : 'bracehi'); P.run.face = P.dir; play(P.run, F, P.low ? 'runlo' : 'runhi'); F.sfx('chainrun'); } return; }
  if (P.st === 'cross') {
    const A = P.anc, r = P.run, gone = (r.x - A.x) * P.dir; if (busy(r) || busy(A)) return stop(P, F, 60); if (r.t % 8 === 0) F.sfx('step');
    if (gone > 30) { const s = snag(P, F, A.x, r.x, P.y); if (s !== null) return crash(P, F, s, 1);
      const tail = P.stop ? P.t - P.stop : 0, L = chain(P, F), i = L.findIndex(([x], j) => j && (x - p.x) * (L[j - 1][0] - p.x) <= 0), y = i > 0 ? (L[i][1] + L[i - 1][1]) / 2 : null;   // the blow is the chain as it is drawn
      if (!P.hd && tail < 4 && !p.dead && y !== null && abs(p.x - r.x) > 14 && abs(p.x - A.x) > 12) { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 32 : p.state === 'slide' ? 20 : 54; if (p.y > y && p.y - h < y) { P.hd = true; F.hurt(F.st(A).atk, r.x - P.dir * 30); F.sfx('clang'); } } }
    if (!P.stop && (gone >= MAX - 4 || P.t > 92 || P.wall)) { P.stop = P.t; P.wall = 0; r.vx = 0; if (gone < 24 || gone >= MAX - 4) F.sfx('clank'); hold(r, F, P.low ? 'bracelo' : 'bracehi'); r.face = -P.dir; }
    if (P.stop && P.t - P.stop > 12) stop(P, F, P.mid ? 10 : F.irnd(50, 80)); return;
  }
  if (P.st === 'skip') {
    if (busy(a) || busy(b) || !level(a, b.y)) return stop(P, F, 70); if (!mid || abs(a.y - p.y) > 100 || p.dead) return stop(P, F, 36);
    const per = [96, 66, 60, 56, 54][min(4, P.turns)], was = P.ph; P.ph += (PI * 2) / per; for (const e of P.men) { e.at = (((P.ph / (PI * 2)) % 1 + 1) % 1) * 48; look(e, p.x); }
    const u = (p.x - L.x) / d, w = P.ph % (PI * 2), foot = min(w, PI * 2 - w);
    if (P.turns > 0 || P.ph > PI) { if (foot < 0.24 && !P.hd && u > 0.14 && u < 0.86 && p.y > a.y - 8 && p.y < a.y + 12) { P.hd = true; F.hurt(F.st(a).atk, p.x + (F.rnd(0, 1) < 0.5 ? 4 : -4)); F.sfx('clang'); } }
    if (was < PI * 2 * (P.turns + 1) && P.ph >= PI * 2 * (P.turns + 1)) { P.turns++; F.sfx('clank'); if (F.floorAt(p.x, a.y - 4, a.y + 12) !== null) F.spawnFx('dust', (L.x + R.x) / 2, a.y); if (P.hd) { stop(P, F, 70); P.round = 170; return; } }
    if (P.turns > P.want) { stop(P, F, 100); P.puff = 70; P.round = 170; } return;
  }
  if (P.st === 'crash') {
    const near = abs(a.x - b.x) < 30 || P.t > 34, there = P.men.every((e) => abs(e.x - P.x) < 17 || e.bump); if (!P.met && (near || there)) { P.met = 1; P.t = 0; F.sfx('thud'); F.shake(4); F.freeze(5); F.number(P.x, a.y - 58, 'CLONK', '#f7d868', true); F.spawnFx('burst', P.x, a.y - 30, { front: true });
      for (const e of P.men) { e.bump = 0; e.vx = 0; play(e, F, 'dazed'); } P.t = 0; }
    if (P.met && P.t > 128) { P.met = 0; for (const e of P.men) play(e, F, 'land', 'land'); stop(P, F, 40, true); } return;
  }
}
function stop(P, F, cd, keep) { for (const e of P.men) { F.releaseToken(e); if (!keep && !busy(e) && up(e)) play(e, F, 'idle'); } to(P, 'stalk'); P.cd = cd; }
// ---- one of them walks to where the pair wants him: the near one a chain's reach off, the far one behind him; or, with you between them, each to his end of the rope
const tread = (e, F, dx, o) => { let r = F.navStep(e, dx, o); if (r && !e.mv) { e.straight = false; r = F.navStep(e, dx, o); } return r; };   // (a kerb in the way: over it)
function walk(e, F, P) {
  const p = F.p, m = mate(e), side = sign(e.x - p.x) || 1; let x = e.x;
  if (!P.awake) { if (abs(e.x - m.x) > 70) x = m.x + sign(e.x - m.x) * 44; } else if (P.puff > 0) { if (e === P.men[0]) P.puff--; } else if (P.round > 0) { if (P.gone) x = e === P.gone ? p.x + P.way * 60 : max(80, abs(e.x - p.x)) * P.way + p.x; } else if (P.mid) x = p.x + side * 62; else if (e === P.near) x = p.x + side * 78; else x = P.near.x + (sign(P.near.x - p.x) || side) * 40;
  if (abs(e.x - m.x) > MAX - 6 && sign(x - e.x) === sign(e.x - m.x)) x = e.x;   // no farther than the chain
  const go = x - e.x; if (abs(go) < 7) { hold(e, F, 'idle'); if (P.awake) look(e, P.mid ? p.x : e === P.near || abs(e.x - p.x) < 200 ? p.x : m.x); return; }
  const s = sign(go), v = F.st(e).speed * (P.mid || abs(go) > 60 ? 1.35 : 1); if (P.awake && s !== (sign(p.x - e.x) || s)) { e.face = -s; hold(e, F, 'walk'); if (e.at > 0 && F.G.tick & 1) e.at = max(0, e.at - 0.5); } else { e.face = s; hold(e, F, 'walk'); }
  tread(e, F, s * v, { mayDrop: P.awake && p.y > e.y + 24, drop: P.awake && p.y > e.y + 24 });
}
// ---- the chain, link by link: a face link, an edge link, by turns; upright where it hangs steep
const INK = '#140d1f', K = ['#38425f', '#56668a', '#8094b2', '#b6c8dc', '#eaf4fc'];
export function links(ctx, P0, hot) {   // P0: its line, any number of points
  let acc = 0, i = 0; const put = []; for (let j = 1; j < P0.length; j++) { const [x0, y0] = P0[j - 1], [x1, y1] = P0[j], n = hypot(x1 - x0, y1 - y0) || 1e-6; for (; acc <= n; acc += 3.5) { const t = acc / n; put.push([round(x0 + (x1 - x0) * t), round(y0 + (y1 - y0) * t), abs(y1 - y0) > abs(x1 - x0) * 1.2, i++ & 1]); } acc -= n; }
  ctx.fillStyle = INK; for (const [x, y, v, e] of put) if (e) ctx.fillRect(x - (v ? 1 : 2), y - (v ? 2 : 1), v ? 3 : 5, v ? 5 : 3); else ctx.fillRect(x - (v ? 2 : 3), y - (v ? 3 : 2), v ? 5 : 6, v ? 6 : 5);
  for (const [x, y, v, e] of put) if (e) { ctx.fillStyle = K[hot ? 3 : 2]; ctx.fillRect(x - (v ? 0 : 1), y - (v ? 1 : 0), v ? 1 : 3, v ? 3 : 1); } else { ctx.fillStyle = K[hot ? 4 : 3]; ctx.fillRect(x - (v ? 1 : 2), y - (v ? 2 : 1), v ? 3 : 4, 1); ctx.fillStyle = K[hot ? 2 : 1]; if (v) { ctx.fillRect(x - 1, y + 1, 3, 1); ctx.fillStyle = K[hot ? 3 : 2]; ctx.fillRect(x - 1, y - 1, 1, 2); ctx.fillRect(x + 1, y - 1, 1, 2); } else { ctx.fillRect(x - 2, y + 1, 4, 1); ctx.fillStyle = K[hot ? 3 : 2]; ctx.fillRect(x - 2, y, 1, 1); ctx.fillRect(x + 1, y, 1, 1); } }
}
const cuffAt = (ctx, x, y) => { x = round(x); y = round(y); ctx.fillStyle = INK; ctx.fillRect(x - 4, y - 4, 8, 8); ctx.fillStyle = K[2]; ctx.fillRect(x - 3, y - 3, 6, 6); ctx.fillStyle = K[4]; ctx.fillRect(x - 2, y - 3, 4, 1); ctx.fillStyle = K[0]; ctx.fillRect(x - 3, y + 2, 6, 1); ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, 3, 3); };
// where it lies: hanging in a bow, along the floor where there is more of it than that; turned over their heads; or straight
function chain(P, F) {
  const [a, b] = P.men, A = hand(a, F), B = hand(b, F), n = 22, out = [], d = hypot(B[0] - A[0], B[1] - A[1]), fl = max(a.y, b.y) - 2; let sag;
  if (P.st === 'skip') { const c = cos(P.ph), lift = P.turns ? 1 : min(1, (P.ph + PI * 0.5) / (PI * 1.5)); for (let i = 0; i <= n; i++) { const u = i / n, y = A[1] + (B[1] - A[1]) * u, w = c > 0 ? min(1, sin(PI * u) * 1.35) : Math.pow(sin(PI * u), 0.7), r = c > 0 ? fl - y : 46; out.push([A[0] + (B[0] - A[0]) * u, min(fl, y + c * r * w * lift)]); } return out; }
  const tight = P.st === 'cross' && abs(P.run.x - P.anc.x) > 24 && !(P.stop && P.t - P.stop > 8) ? 0.05 : P.st === 'tell' ? 0.05 : 1; sag = Math.sqrt(max(0, (MAX * MAX - d * d) * 0.24)) * tight;
  for (let i = 0; i <= n; i++) { const u = i / n; out.push([A[0] + (B[0] - A[0]) * u, min(fl, A[1] + (B[1] - A[1]) * u + sag * 4 * u * (1 - u))]); } return out;
}
// the loose end of one who is alone: its angle at his hand now, and the older the farther out
const DEG = PI / 180;
function sweepAt(e, F) { const an = F.an(e), i = F.frame(e); if (!an || !an.sw) return null; let t = e.at; for (let j = 0; j < i; j++) t -= an.dur[j]; const u = min(1, max(0, t / an.dur[i])), from = i ? an.sw[i - 1] : -80, k = i === 1 ? min(1, u * 2.4) : i === 2 || i === 3 ? u * (2 - u) : u; return from + (an.sw[i] - from) * k; }
function whip(e, F) {
  const [hx, hy] = hand(e, F), an = sweepAt(e, F), out = [[hx, hy]], fl = e.y - 2, n = 9; let x = hx, y = hy; e.wh = e.wh || [];
  for (let i = 1; i <= n; i++) { let A = an === null ? -86 - (e.vxs || 0) * 9 : e.wh[min(e.wh.length - 1, floor(i * 0.7))] ?? an; if (an === null && y >= fl - 1) { x -= e.face * (WHIP / n); out.push([x, fl]); continue; } x += cos(A * DEG) * e.face * (WHIP / n); y = min(fl, y - sin(A * DEG) * (WHIP / n)); out.push([x, y]); }
  return out;
}
const floor = Math.floor;

export const link = (kind, name, extra) => ({
  kind, name,
  fresh: { name, family: 'gaol', areas: ['oubliette'], hp: 26, atk: 11, def: 2, xp: 24, gold: [8, 20], w: 8, h: 60, spawn: 'place', touch: 0, turns: false, agile: false, reel: 0, ...extra },
  stats: { bits: BITS },
  init(e, F) { boxes(e, F); e.links = true; e.harmless = true; e.cd = F.irnd(30, 60); play(e, F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, s = e.state; e.harmless = true; e.straight = true; e.vxs = (e.vxs || 0) * 0.8 + (e.x - (e.px0 ?? e.x)) * e.face * 0.2; e.px0 = e.x; if (e.cd > 0) e.cd--; if (e.cuffCd > 0) e.cuffCd--;
    if (!e.pr) pairUp(e, F); const P = e.pr, m = mate(e); if (P && !up(m)) { e.pr = null; e.lone = 1; e.cd = 60; e.tg = null; F.releaseToken(e); play(e, F, 'turn', 'grief'); look(e, m ? m.x : p.x); return; }
    if (s === 'hurt') { if (abs(e.kb || 0) > 0.2) { F.step(e, e.kb); e.kb *= 0.82; } if (F.done(e)) play(e, F, 'idle'); if (P) mind(P, F); return; }
    if (s === 'cuff') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 16, { hold: false, tip: [-8, -46] }); if (i === 2) F.sfx('swing'); const h = F.an(e).hit && F.an(e).hit[F.frame(e)]; if (h && !e.hd && F.strike(e, h)) e.hd = true; if (F.done(e)) { e.cuffCd = 90; F.releaseToken(e); play(e, F, 'idle'); } if (P) mind(P, F); return; }
    if (s === 'land') { if (F.done(e)) play(e, F, 'idle'); if (P) mind(P, F); return; }
    if (s === 'grief') { if (F.done(e)) F.anim(e, 'idle'); if (since(e) > 44) { e.state = 'idle'; F.sfx('chainrun'); } return; }
    if (!P) return alone(e, F);
    mind(P, F); if (e.pr !== P || e.state === 'hurt') return;
    if (P.st === 'cross' && e === P.run && !P.stop) { let r = F.navStep(e, P.dir * 3, { mayDrop: false, hop: false }); if (r) { e.straight = false; r = F.navStep(e, P.dir * 3, { mayDrop: false }); } if (r && !e.mv) P.wall = 1; return; }
    if (P.st === 'crash') { if (!P.met) { const v = P.x - e.x; if (abs(v) < 14 || F.step(e, sign(v) * 5, true)) e.bump = 1; } return; }
    if (P.st !== 'stalk') return;
    if (P.awake && !(P.round > 0) && !(e.cuffCd > 0) && abs(p.x - e.x) < 34 && level(e, p.y) && F.claimToken(e, 1, 60, 'melee')) { F.face(e); e.hd = false; play(e, F, 'cuff'); return; }
    walk(e, F, P);
  },
  hit(e, dmg, a, F) {
    if (!a || a.quiet || e.hp - dmg <= 0) return true; const P = e.pr; F.sfx('clank'); if (e.state === 'dazed') return true;
    if (P && P.st === 'cross' && a.cls !== 'heavy') return true; if (e.state === 'lash' && F.frame(e) > 1 && a.cls !== 'heavy') return true;
    if (P && P.st === 'crash') return true; e.tg = null; F.releaseToken(e); e.kb = (sign(e.x - F.p.x) || -e.face) * (a.cls === 'heavy' ? 3 : 1.6); play(e, F, 'hurt'); return true;
  },
  // the Heel on the chain while it is stretched (src/enemies.js heelHit): only one of them answers for it
  heelBox(e, F, x0, x1, y0, y1) { const P = e.pr; if (!P || P.men[0] !== e || (P.st !== 'cross' && P.st !== 'skip')) return false; for (const [x, y] of chain(P, F)) if (x > x0 - 4 && x < x1 + 4 && y > y0 && y < y1 + 8 && abs(x - e.x) > 16 && abs(x - P.men[1].x) > 16) { P.hx = x; return true; } return false; },
  heeled(e, F) { crash(e.pr, F, e.pr.hx, 1); },
  die(e, F) { F.anim(e, 'death', true); e.state = 'death'; e.vx = 0; e.seenF = -1; e.harmless = true; return true; },
  dieThink(e, F) { if (fresh(e, F) === 3) { F.sfx('thud'); F.sfx('clank'); F.spawnFx('dust', e.x, e.y); } if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) {
    const P = e.pr, ox = sx - e.x, oy = sy - e.y, line = (L, hot) => links(ctx, L.map(([x, y]) => [x + ox, y + oy]), hot);
    if (P && P.men[0] === e && up(P.men[1]) && !(P.st === 'skip' && sin(P.ph) < 0)) line(chain(P, F), P.st === 'cross' || (P.st === 'tell' && (P.t >> 2) % 3 > 0));
    F.drawAnim(ctx, e, sx, sy); if (e.lone && !e.dying) { const L = whip(e, F), q = L[L.length - 1]; line(L, e.state === 'lash' && F.frame(e) >= 2); cuffAt(ctx, q[0] + ox, q[1] + oy - 2); }
  },
  // the rope on its way down before you, and under
  front(ctx, e, sx, sy, F) { const P = e.pr; if (P && P.men[0] === e && up(P.men[1]) && P.st === 'skip' && sin(P.ph) < 0) links(ctx, chain(P, F).map(([x, y]) => [x + sx - e.x, y + sy - e.y]), true); },
});
const since = (e) => e.t - (e.st0 || 0);
// the one that is left
function alone(e, F) {
  const p = F.p, d = abs(F.dx(e)); e.lone = 1;
  if (e.state === 'lash') { const an = sweepAt(e, F); e.wh = [an, ...(e.wh || [])].slice(0, 8); const i = fresh(e, F); if (i === 0) { e.wh = []; F.telegraph(e, 'glint', 24, { hold: false, tip: [-10, -62] }); } if (i === 2) F.sfx('swingHeavy'); if (i === 4) { F.sfx('clank'); F.shake(2); }
    if (!e.hd && (F.frame(e) === 2 || F.frame(e) === 3) && !p.dead) for (const [x, y] of whip(e, F).slice(3)) { const h = p.state === 'crouch' ? 34 : 54; if (abs(x - p.x) < 11 && y > p.y - h - 4 && y < p.y + 3) { e.hd = true; F.hurt(F.st(e).atk, e.x); break; } }
    if (F.done(e)) { e.cd = F.irnd(44, 80); F.releaseToken(e); play(e, F, 'idle'); } return; }
  if (p.dead || !F.aware(e)) { hold(e, F, 'idle'); return; }
  if (e.cd <= 0 && d < 96 && d > 24 && level(e, p.y, 40) && F.claimToken(e, 1, 90, 'melee')) { F.face(e); e.hd = false; play(e, F, 'lash'); return; }
  if (!(e.cuffCd > 0) && d < 32 && level(e, p.y) && F.claimToken(e, 1, 60, 'melee')) { F.face(e); e.hd = false; play(e, F, 'cuff'); return; }
  const x = p.x + (sign(e.x - p.x) || 1) * (e.cd > 20 ? 104 : 74), go = x - e.x; F.face(e); if (abs(go) < 6) { hold(e, F, 'idle'); return; } hold(e, F, 'walk'); tread(e, F, sign(go) * F.st(e).speed * 1.3, { mayDrop: p.y > e.y + 24, drop: p.y > e.y + 24 });
}
