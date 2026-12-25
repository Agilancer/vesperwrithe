// The Ferryman (a new kind; painted by tools/art/foes/redo/ferryman/ferryman.mjs). He stands on his own barge (a `lift` of the room's gins with `raft` and `ferry: 1`),
// and while he stands on her she goes where he sends her: `helm`, 0 to 1 along her way (src/gindefs.js). Come aboard and he takes you over, and tries to put you off on the way.
//   the bank    he holds her a jump off, prods at a man on the brink with the end of the pole, and to one farther back throws the river (slap)
//   the poke    chest high, the length of the deck: get down. The sweep: along the boards: jump it. The shove, chest to chest: not to be stood in front of
//   the drive   up with the pole and down with it to the bottom, and she jumps under you: be off the boards when it lands, or slide for the rail. Then he has to get it out of
//               the mud. Strike him while he leans on it, and she goes on without him: there he hangs, on his own pole, over the water, till she comes back
// Beaten, he goes over the side, and she runs to and fro by herself. On dry ground he is an old man with a very long stick.
import { fresh, boxes } from './_lycans.js';
const FOAM = ['#c2e2ff', '#74a8e8', '#3d6cc0', '#ffffff'], HANG = 170, LEAN = 62, { abs, sign, max, min, round } = Math;
const play = (e, F, anim, state = anim) => { e.state = state; e.st0 = e.t; e.seenF = -1; e.hd = false; F.anim(e, anim, true); }, since = (e) => e.t - (e.st0 || 0), hold = (e, F, a) => { if (e.anim !== a) F.anim(e, a, true); };
const free = (e, F, cd) => { F.releaseToken(e); e.tg = null; e.cd = cd; play(e, F, 'idle'); };
const deck = (g) => g.decks && g.decks[0], run = (g) => g.dx * 16, clamp = (v, a, b) => max(a, min(b, v));
// the river under him: its face, if there is any
const river = (F, x, y) => { for (const l of F.G.room.liquids || []) if (l.kind === 'water' && x >= l.x0 * 16 && x < (l.x1 + 1) * 16 && l.y0 * 16 > y - 40 && l.y0 * 16 < y + 120) return l.y0 * 16; return null; };
function jet(e, F, x, y) { (e.jets = e.jets || []).push({ x, y, t: 0 }); F.sfx('drain'); F.sfx('squelch'); F.debris(x, y - 6, 6, FOAM); }
function board(e, F) {   // which barge is his: the one he is stood on when he first looks
  let b = null; for (const g of F.G.gins || []) if (g.ferry && (!g.man || !F.G.enemies.includes(g.man))) { const x0 = g.x * 16, d = max(x0 - e.x, e.x - x0 - run(g) - g.w * 16, 0); if (d < 60 && abs(g.y * 16 - e.y) < 100) b = g; }
  if (!b) return; e.g = b; b.man = e; b.helm = b.helm ?? clamp((e.x - b.x * 16 - b.w * 8) / run(b), 0, 1); e.off = b.w * 16 - 26; e.goal = b.helm;
}
// let go of: her own clock takes her from where she lies (src/gindefs.js along: out, a rest, home, a rest)
function cast(e) { const g = e.g; if (!g) return; e.g = null; g.man = null; if (g.helm === undefined) return; const u = g.helm; let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2, v = m * m * (3 - 2 * m); if (v < u) lo = m; else hi = m; } g.t = round(g.hold + lo * g.trav); g.helm = undefined; }
const aboard = (e, p) => { const D = e.g && deck(e.g); return D && !p.dead && p.x > D.x0 - 6 && p.x < D.x1 + 6 && p.y > D.y - 110 && p.y < D.y + 12; };
function steer(e, F) {
  const g = e.g, p = F.p, D = deck(g), L = run(g), on = aboard(e, p); let v = 0.55;
  if (on && !e.on) { e.goal = p.x < D.x0 + (D.x1 - D.x0) / 2 ? 1 : 0; if (abs(g.helm - e.goal) < 0.12) e.goal = 1 - e.goal; e.rest = 0; e.n = 2; e.cd = 0; F.teach('ferryman', 'BE OFF THE BOARDS WHEN HIS POLE GOES DOWN. THEN STRIKE HIM, WHILE IT IS FAST IN THE MUD.'); } e.on = on;
  let want = g.helm;
  if (e.state === 'stuck') { want = e.away; v = 1.9; if (since(e) > HANG - 26) want = e.back; }
  else if (/^(drive|lean)$/.test(e.state)) want = g.helm;
  else if (on) { want = e.goal; if (abs(g.helm - want) < 0.004) { if (++e.rest > 150) { e.goal = 1 - e.goal; e.rest = 0; } } }
  else { const west = p.x < D.x0, gap = min(0.42, 46 / L); want = p.dead || abs(p.x - e.x) > 420 ? g.helm : west ? gap : 1 - gap; }
  const s = clamp((want - g.helm) * L, -v, v); g.helm = clamp(g.helm + s / L, 0, 1); e.under = abs(s) > 0.2;
  for (const q of F.G.gins) if (q.sling) { q.go = q.trav; q.idle = 0; }   // the ship's hoist hangs over the basin: it stays up under her rail while he lives, and comes down for you after
  if (e.state !== 'stuck' && e.state !== 'over') { e.x = D.x0 + e.off; e.y = D.y; }
  if (e.lurch > 0) { e.lurch--; if (p.gin && p.gin.g === g && p.onGround && !p.dead) { const x = p.x + e.lway * (0.6 + e.lurch * 0.13); if (!F.solid(x, p.y - 8) && !F.solid(x, p.y - 40)) p.x = x; if (e.lurch % 6 === 0) F.spawnFx('dust', p.x, D.y); } }
}
function lob(e, F, x, y) {   // the river, thrown: three lumps, the middle one at him
  const p = F.p; for (const [i, k] of [0.72, 1, 1.3].entries()) { const T = 46 + i * 5, tx = x + (p.x - x) * k, g = 0.17; F.shoot(e, { x, y: y - 10, vx: (tx - x) / T, vy: (p.y - 24 - y + 10) / T - (g * T) / 2, g, r: 5, life: 120, dmg: round(F.st(e).atk * 0.7), own: true, parry: true, i, onEnd: (s) => F.debris(s.x, s.y, 5, FOAM), draw: (ctx, s, X, Y) => F.drawFrame(ctx, e, `rd_ferryman_s_blob_${(s.i === 1 ? 6 : 0) + (s.vy < -1.1 ? 0 : s.vy > 1.1 ? 4 : 2) + (((s.t >> 2) + s.i) & 1)}`, X, Y, s.vx < 0, null) }); }
}
const blow = (e, F, cd, sound) => { const i = fresh(e, F), h = F.an(e).hit && F.an(e).hit[F.frame(e)]; if (i === 2 && sound) F.sfx(sound); if (h && !e.hd && F.strike(e, h)) { e.hd = true; if (e.state === 'shove' || e.state === 'poke') { const p = F.p; if (e.state === 'poke' || p.dead) { p.vx = e.face * 3.4; p.vy = min(p.vy, -2.2); } else { p.onGround = false; p.gin = null; p.state = 'hurt'; p.hurtT = 26; p.vx = e.face * 1.9; p.vy = -2.6; } } } if (F.done(e)) { free(e, F, cd); } return i; };
export default {
  kind: 'ferryman', name: 'Ferryman',
  fresh: { name: 'Ferryman', family: 'gaol', areas: ['wharf', 'aqueduct'], hp: 78, atk: 12, def: 2, xp: 40, gold: [16, 34], w: 8, h: 62, spawn: 'place', touch: 0, turns: false, agile: false, reel: 0, speed: 0.8 },
  stats: { bits: FOAM },
  init(e, F) { boxes(e, F); e.harmless = true; e.straight = true; e.cd = 40; e.n = 0; e.rest = 0; play(e, F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, s = e.state, st = F.st(e); e.harmless = true; e.straight = true; if (e.cd > 0) e.cd--; if (e.shCd > 0) e.shCd--;
    if (!e.looked) { e.looked = 1; board(e, F); } const g = e.g; e.noNav = !!g; e.hang = !!g; if (g) { e.ground = false; steer(e, F); }
    for (const j of e.jets || []) j.t++; if (e.jets) e.jets = e.jets.filter((j) => j.t < 24);
    if (e.dying || e.dead) return; const dx = p.x - e.x, d = abs(dx), on = g && e.on, lvl = abs(p.y - e.y) < 70;
    if (abs(e.kb || 0) > 0.2) { if (g) e.off = clamp(e.off + e.kb, 12, g.w * 16 - 12); else if (e.ground) F.step(e, e.kb); e.kb *= 0.84; }
    if (s === 'hurt') { if (F.done(e)) { free(e, F, 10); if (on && e.n % 4 === 2 && F.claimToken(e, 1, 100, 'melee')) { e.n++; play(e, F, 'drive'); } } return; }   // a blow does not put him off it
    if (s === 'land' || s === 'turn') { if (F.done(e)) play(e, F, 'idle'); return; }
    if (s === 'stuck') { if ((e.t & 31) === 0) F.sfx('creak'); const D = deck(g); if (since(e) > HANG && e.x > D.x0 + 8 && e.x < D.x1 - 8) { e.off = e.x - D.x0; F.sfx('step'); e.y = D.y; F.releaseToken(e); e.cd = 26; play(e, F, 'land'); } return; }
    if (s === 'poke') { if (blow(e, F, F.irnd(26, 46), 'swing') === 0) F.telegraph(e, 'glint', 26, { hold: false, tip: [38, -39] }); return; }
    if (s === 'sweep') { if (blow(e, F, F.irnd(30, 52), 'swingHeavy') === 0) F.telegraph(e, 'glint', 28, { hold: false, tip: [-60, -26] }); return; }
    if (s === 'shove') { if (blow(e, F, 34, 'swing') === 0) F.telegraph(e, 'glint', 20, { hold: false, tip: [8, -80] }); if (e.state !== 'shove') e.shCd = 80; return; }
    if (s === 'slap') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 28, { hold: false, tip: [-40, -118] }); if (i === 2) { const x = e.x + e.face * 78, w = river(F, x, e.y) ?? e.y; jet(e, F, x, w); lob(e, F, x, w); F.sfx('swingHeavy'); } if (F.done(e)) free(e, F, F.irnd(46, 74)); return; }
    if (s === 'drive') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'heavy', 32, { hold: false, tip: [10, -112] }); if (i === 2) { e.did = F.G.tick; F.sfx('slam'); F.shake(5); if (g) { g.dv = 3.4; e.lurch = 22; e.lway = sign(dx) || e.face; const w = river(F, e.x + e.face * 16, e.y); if (w !== null) jet(e, F, e.x + e.face * 16, w); } else F.spawnFx('dust', e.x + e.face * 16, e.y); } if (F.done(e)) play(e, F, 'lean'); return; }
    if (s === 'lean') { if (since(e) > LEAN) { F.sfx('squelch'); free(e, F, 24); } return; }
    // ---- at liberty
    if (p.dead || !F.aware(e)) { hold(e, F, g && e.under ? 'punt' : 'idle'); return; }
    if (d > 6 && sign(dx) !== e.face) { if (++e.bk > 9) { e.bk = 0; F.face(e); play(e, F, 'turn'); } return; } e.bk = 0;
    if (lvl && d < 32 && !(e.shCd > 0) && F.claimToken(e, 1, 60, 'melee')) { play(e, F, 'shove'); return; }
    if (e.cd <= 0) {
      if ((on || !g) && lvl && d < 86 && d > 20) { if (F.claimToken(e, 1, 100, 'melee')) { const k = e.n++ % 4; play(e, F, k === 2 && g ? 'drive' : k === 0 ? 'poke' : k === 1 ? 'sweep' : F.rnd(0, 1) < 0.5 ? 'poke' : 'sweep'); } else e.cd = 10; return; }
      if (g && !on && lvl && d < 84) { if (F.claimToken(e, 1, 100, 'melee')) play(e, F, 'poke'); else e.cd = 10; return; }
      if (g && !on && abs(p.y - e.y) < 110 && d < 300) { if (F.claimToken(e, 1, 100, 'ranged')) play(e, F, 'slap'); else e.cd = 10; return; }
    }
    // where he likes to be: a pole's length from you, and never backed off his own boards
    if (g) { const W = g.w * 16, D = deck(g), want = on ? clamp(p.x - D.x0 + (sign(-dx) || 1) * 66, 14, W - 14) : p.x < D.x0 ? 84 : W - 84, go = want - e.off; if (abs(go) > 5) { e.off += sign(go) * st.speed; hold(e, F, sign(go) === e.face ? 'walk' : 'back'); } else hold(e, F, e.under ? 'punt' : 'idle'); return; }
    const x = p.x - (sign(dx) || 1) * 66, go = x - e.x; if (abs(go) < 8) { hold(e, F, 'idle'); return; } const f = sign(go) === e.face, o = { mayDrop: p.y > e.y + 24, drop: p.y > e.y + 24 }, v = sign(go) * st.speed * (f ? 1.2 : 0.9); hold(e, F, f ? 'walk' : 'back'); if (F.navStep(e, v, o) && !e.mv) { e.straight = false; F.navStep(e, v, o); }
  },
  hit(e, dmg, a, F) {
    if (!a || a.quiet || e.hp - dmg <= 0) return true; const g = e.g, D = g && deck(g), s = e.state;
    if (s === 'lean' && D) {   // she goes on without him: toward whichever end leaves him over the water
      const L = run(g), W = g.w * 16, x0 = g.x * 16, l = (e.x - 13 - W - x0) / L, r = (e.x + 13 - x0) / L, okL = l >= 0, okR = r <= 1, near = e.off > W / 2; const to = okL && (near || !okR) ? l : okR ? r : null;
      if (to !== null) { e.away = to; e.back = g.helm; F.releaseToken(e); e.tg = null; e.lurch = 0; F.sfx('creak'); F.sfx('choir'); F.freeze(5); play(e, F, 'stuck'); return true; }
    }
    if (s === 'stuck' || s === 'hurt') return true; if (/^(poke|sweep|slap|drive|shove)$/.test(s) && a.cls !== 'heavy') return true;
    F.releaseToken(e); e.tg = null; e.kb = (sign(e.x - F.p.x) || -e.face) * (a.cls === 'heavy' ? 3 : 1.6); play(e, F, 'hurt'); return true;
  },
  die(e, F) {
    F.anim(e, 'death', true); e.vx = 0; e.seenF = -1; e.harmless = true; e.state = 'death'; const w = river(F, e.x, e.y);
    if (e.g && w !== null) { const D = deck(e.g), way = sign(e.x - F.p.x) || -e.face, far = way > 0 ? D.x1 - e.x : e.x - D.x0; e.state = 'over'; e.ov = { vx: way * max(1.4, (far + 18) / 34), vy: -4.2, w, t: 0 }; e.face = -way; e.hang = true; F.sfx('jump'); } cast(e); return true;
  },
  dieThink(e, F) {
    for (const j of e.jets || []) j.t++; const o = e.ov;
    if (!o) { if (fresh(e, F) === 3) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } if (F.done(e)) F.gone(e); return; }
    o.t++; if (!o.wet) { e.x += o.vx; if (F.solid(e.x + sign(o.vx) * 10, e.y - 20)) { e.x -= o.vx; o.vx = 0; } o.vy += 0.24; e.y += o.vy; e.at = min(e.at, 13); if (e.y > o.w + 34) { o.wet = 1; o.hat = [e.x, 0]; jet(e, F, e.x, o.w); } }
    else { o.hat[1]++; e.at = 13; if (o.hat[1] > 150) F.gone(e); }
  },
  draw(ctx, e, sx, sy, F) {
    const ox = sx - e.x, oy = sy - e.y, o = e.ov;
    if (!o) { const w = e.g ? river(F, e.x, e.y) : null, foot = w === null ? sy : w + oy; ctx.save(); ctx.beginPath(); ctx.rect(sx - 130, sy - 200, 260, foot - sy + 201); ctx.clip(); F.drawAnim(ctx, e, sx, sy); ctx.restore(); }   // his pole goes to the river's face, and no farther that anyone can see
    else if (!o.wet) { ctx.save(); ctx.beginPath(); ctx.rect(sx - 90, sy - 200, 180, o.w + oy - sy + 200); ctx.clip(); F.drawAnim(ctx, e, sx, sy); ctx.restore(); }
    else if (o.hat[1] < 130 || (o.hat[1] >> 2) & 1) F.drawFrame(ctx, e, 'rd_ferryman_s_hat_0', round(o.hat[0] + ox + o.hat[1] * 0.12), round(o.w + oy + Math.sin(o.hat[1] * 0.11) * 1.6), false, null);
    for (const j of e.jets || []) if (j.t < 24) F.drawFrame(ctx, e, `rd_ferryman_s_jet_${min(3, j.t < 4 ? 0 : j.t < 11 ? 1 : j.t < 18 ? 2 : 3)}`, round(j.x + ox), round(j.y + oy), false, null);
  },
};
