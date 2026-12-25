// The Glazier (a new kind; painted by tools/art/foes/redo/glazier/glazier.mjs). He has the day's panes on his back, and stands them up on the air.
//   the pane    between you and him, as tall as you are. It turns every blow and every shot, and you cannot walk through it. Three blows break it, or one heavy one, and
//               it breaks AWAY from whoever struck it: strike it with him behind it, and he has the whole sheet in his face, and sits down to it (shiver)
//   the tap     if you leave it standing, he does it first. The half of it that lights is the half that flies: the head, get down; the shins, jump
//   the step    pressed, he lays one flat above his head and is up on it. It bears you as well as him. From up there he drops slivers on you. Break it
//               from under his feet (or go up and see him), and down he comes. When he has done with it, it is your step for a while
//   the hammer  at arm's length
import { fresh, boxes } from './_lycans.js';
const TALL = 53, SHY = 110, HIGH = 60, BITS = ['#c2e2ff', '#74a8e8', '#3d6cc0', '#ffffff'], { abs, sign, max, min, round } = Math;
const play = (e, F, anim, state = anim) => { e.state = state; e.st0 = e.t; e.seenF = -1; e.hd = false; F.anim(e, anim, true); }, since = (e) => e.t - (e.st0 || 0), hold = (e, F, a) => { if (e.anim !== a) F.anim(e, a, true); };
const free = (e, F, cd) => { F.releaseToken(e); e.tg = null; e.cd = cd; play(e, F, 'idle'); };
const crash = (F, x, y, h, n = 14) => { for (let k = 0; k < 3; k++) F.debris(x, y - (h * (k + 0.5)) / 3, n / 3, BITS); F.sfx('orbBurst'); F.sfx('candle'); };
// ---- the pane that stands
const upBox = (P) => [P.x - 6, P.y - TALL, 12, TALL], between = (e, P, x) => P && (P.x - e.x) * (x - e.x) > 0 && abs(x - e.x) > abs(P.x - e.x) - 6;
function dropPane(e, F) { if (e.pane) crash(F, e.pane.x, e.pane.y, TALL, 9); e.pane = null; }
function sliver(e, F, o) { F.shoot(e, { r: 4, life: 90, dmg: round(F.st(e).atk * (o.k || 1)), g: 0, own: true, parry: true, ...o, onEnd: (s) => { if (s.r > 0) F.debris(s.x, s.y, 3, BITS); }, draw: (ctx, s, x, y) => F.drawFrame(ctx, e, `rd_glazier_s_shard_${((s.t >> 2) + (s.i || 0)) % 3}`, x, y, s.vx < 0, null) }); }
function burst(e, F, dir) {   // his blow has gone through it: everything that was in it goes on the way the blow was going
  const P = e.pane, pw = F.power(); e.pane = null; crash(F, P.x, P.y, TALL); F.shake(4); F.freeze(4);
  for (let i = 0; i < 5; i++) sliver(e, F, { i, x: P.x + dir * 6, y: P.y - 8 - i * 9, vx: dir * (4.6 + (i % 3) * 0.5), vy: -0.3 + (i % 2) * 0.5, g: 0.03, r: -1, dmg: 0, wide: true, life: 26, k: 0 });
  for (const z of F.G.enemies) { if (z.dead || z.dying || !z.fam) continue; const d = (z.x - P.x) * dir; if (d < 0 || d > 120 || abs(z.y - P.y) > 40) continue; if (z === e) { e.own = 1; F.smite(e, round(pw * 2.4), P.x, P.y - 30, { cls: 'heavy', light: true }); e.own = 0; if (!e.dying && !e.dead) shiver(e, F, dir); } else F.smite(z, round(pw * 1.4), P.x, P.y - 30, { cls: 'heavy', light: true }); }
}
function aim(e, F) { const P = e.pane; e.taps = (e.taps || 0) + 1; P.low = e.lo = e.taps > 2 && F.rnd(0, 1) < 0.5 ? !!e.lo : !e.lo; P.lit = 1; }   // the first two the one and the other, and after that as he likes
function shiver(e, F, dir) { F.releaseToken(e); e.tg = null; e.hang = false; e.vx = 0; e.kb = dir * 2.6; play(e, F, 'shiver'); }
// ---- the pane that lies: a floor of glass like the castle's own (a `pane` of src/gins.js that is his), three tiles wide
function lay(e, F) { const g = { k: 'pane', x: (e.x - 24) / 16, y: (e.y - HIGH) / 16, w: 3, T: 1e7, on: 1, t: 0, dip: 0, dv: 0, decks: [], hid: 1 }; F.G.gins = F.G.gins || []; F.G.gins.push(g); e.step = { g, x: e.x, y: e.y - HIGH, hp: 2, t: 0, hurt: 0 }; F.sfx('orbChime'); }
function unlay(e, F, loud) { const q = e.step, G = F.G, p = F.p; if (!q) return; e.step = null; if (G.gins) { const i = G.gins.indexOf(q.g); if (i >= 0) G.gins.splice(i, 1); } if (p.gin && p.gin.g === q.g) { p.gin = null; p.onGround = false; } if (loud) { crash(F, q.x, q.y + 8, 10, 12); for (const x of [-16, 0, 16]) F.debris(q.x + x, q.y + 4, 3, BITS); } }
const headroom = (e, F) => { for (const dx of [-26, 0, 26]) for (let h = 20; h <= HIGH + 62; h += 10) if (F.solid(e.x + dx, e.y - h)) return false; return true; };
function panes(e, F) {
  const p = F.p, P = e.pane, q = e.step;
  if (P) { P.t++; if (P.hurt > 0) P.hurt--; const n = F.lands(P, upBox(P)); if (n) { P.hp -= n > 1 ? 9 : 1; P.hurt = 8; if (P.hp <= 0) return burst(e, F, sign(P.x - p.x) || p.face); F.sfx('candle'); F.sfx('clank'); F.debris(P.x, P.y - 30, 4, BITS); F.freeze(2); if (!/^(tap|shiver|fall|jump|lay|death)$/.test(e.state) && !e.on && between(e, P, p.x)) { F.releaseToken(e); e.tg = null; F.claimToken(e, 1, 60, 'ranged'); aim(e, F); play(e, F, 'tap'); } }   // knocked at, he is at it himself: whoever is first through it
    if (!p.dead && p.y > P.y - TALL + 4 && p.y < P.y + 20 && abs(p.x - P.x) < 11) { const s = sign(p.x - p.vx - P.x) || sign(p.x - P.x) || 1, x = P.x + s * 11; if (!F.solid(x, p.y - 8) && !F.solid(x, p.y - 40)) p.x = x; if (p.vx * s < 0) p.vx = 0; }   // it stands in his way
    if (P.t > 330) dropPane(e, F); }
  if (q) { q.t++; if (q.hurt > 0) q.hurt--; const n = F.lands(q, [q.x - 24, q.y - 2, 48, 12]); if (n) { q.hp -= n; q.hurt = 8; F.sfx('candle'); F.debris(p.x, q.y + 6, 4, BITS); if (q.hp <= 0) { const on = e.on; unlay(e, F, true); F.shake(3); if (on) { e.on = false; e.hang = false; e.ground = false; e.vy = 0; e.fell = 1; F.releaseToken(e); e.tg = null; play(e, F, 'jump', 'fall'); } } } else if (!e.on && e.state !== 'jump' && q.t > 330) unlay(e, F, true); }
}
// struck, or crowded: one hop clear of him, and there is a pane up before he has caught up
function back(e, F, s) { for (const w of [84, 60, 40]) { const x = e.x + s * w, f = F.floorAt(x, e.y - 18, e.y + 18); if (f === null || F.solid(x, f - 20) || F.solid(x, f - 52) || F.solid(x - s * 20, e.y - 50)) continue; leap(e, F, x, f, 24, 'down'); e.quick = 1; F.sfx('jump'); return true; } return false; }
function leap(e, F, tx, ty, T, to) { play(e, F, 'jump'); e.lp = { x: e.x, y: e.y, tx, ty, T, to }; e.hang = true; e.ground = false; }   // (off the ground as the core has it: nothing of its own takes hold of him up there)
export default {
  kind: 'glazier', name: 'Glazier',
  fresh: { name: 'Glazier', family: 'gaol', areas: ['mirrors', 'conservatory', 'chapel'], hp: 66, atk: 11, def: 2, xp: 32, gold: [12, 28], w: 8, h: 60, spawn: 'place', touch: 0, turns: false, agile: false, reel: 0, speed: 0.85 },
  stats: { bits: BITS },
  init(e, F) { boxes(e, F); e.harmless = true; e.straight = true; e.cd = 40; e.n = 0; play(e, F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, dx = p.x - e.x, d = abs(dx), s = e.state, st = F.st(e); e.harmless = true; e.straight = true; if (e.cd > 0) e.cd--; if (e.swCd > 0) e.swCd--;
    e.noNav = !!e.on || s === 'jump'; panes(e, F); if (e.state !== s && /^(shiver|fall)$/.test(e.state) || e.dying || e.dead) return;
    if (abs(e.kb || 0) > 0.2 && e.ground && !e.on) { F.step(e, e.kb); e.kb *= 0.86; }
    if (s === 'shiver') { if (since(e) > SHY) free(e, F, 40); return; }
    if (s === 'hurt') { if (F.done(e)) { free(e, F, 8); if (d < 84 && !p.dead) back(e, F, sign(-dx) || -e.face); } return; }
    if (s === 'land') { if (F.done(e)) free(e, F, min(e.cd, e.quick ? 2 : 24)); return; }
    if (s === 'fall') { if (e.ground) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); e.fell = 0; shiver(e, F, 0); } return; }
    if (s === 'jump') { const i = F.frame(e), L = e.lp; if (i < 1) { e.jt = 0; return; } if (e.at > 15 && ++e.jt < L.T) e.at = min(e.at, 24); else if (e.at <= 15) e.jt++; const u = min(1, e.jt / L.T); e.x = L.x + (L.tx - L.x) * u; e.y = L.y + (L.ty - L.y) * u - Math.sin(Math.PI * u) * 26 * (L.ty > L.y ? 0.6 : 1); if (u >= 1) { e.y = L.ty; if (L.to === 'up' && e.step) { e.on = true; e.ups = 0; } else { e.hang = false; e.on = false; e.ground = true; } play(e, F, 'land'); F.sfx('step'); e.cd = 20; } return; }
    if (s === 'set') { const i = fresh(e, F); if (i === 0) { F.telegraph(e, 'glint', 24, { hold: false, tip: [10, -84] }); F.sfx('ting'); } if (i === 2) { dropPane(e, F); const x = e.x + e.face * 22; e.pane = { x, y: F.floorAt(x, e.y - 8, e.y + 8) ?? e.y, hp: 3, t: 0, hurt: 0 }; F.sfx('clank'); F.sfx('ting'); F.teach('glazier', 'BREAK HIS PANE BEFORE HE DOES. IT FLIES THE WAY IT IS STRUCK. THE HALF THAT LIGHTS IS THE HALF THAT WILL COME AT YOU.'); } if (F.done(e)) free(e, F, F.irnd(18, 34)); return; }
    if (s === 'lay') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 24, { hold: false, tip: [4, -70] }); if (i === 2) { unlay(e, F); lay(e, F); } if (F.done(e)) { F.releaseToken(e); e.step ? leap(e, F, e.step.x, e.step.y, 30, 'up') : free(e, F, 20); } return; }
    if (s === 'tap') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 26, { hold: false, tip: e.on ? [16, -8] : [22, e.pane && e.pane.low ? -14 : -44] });
      if (i === 2) { if (e.on) { crash(F, e.x + e.face * 16, e.y + 6, 6, 6); for (const k of [0, 1, 2]) sliver(e, F, { i: k, k: 0.7, x: e.x + e.face * 16, y: e.y + 6, vx: (max(-150, min(150, p.x - e.x - e.face * 16)) / 44) * [0.55, 1, 1.4][k], vy: -1.4, g: 0.12 }); }
        else if (e.pane) { const P = e.pane, sd = sign(P.x - e.x) || e.face; e.pane = null; crash(F, P.x, P.y, TALL); F.shake(2); for (const k of [0, 1, 2]) sliver(e, F, { i: k, x: P.x + sd * 8, y: P.y - (P.low ? 5 + k * 7 : 40 + k * 7), vx: sd * (4.3 + (k === 1 ? 0.5 : 0)), vy: 0 }); } }
      if (F.done(e)) free(e, F, F.irnd(30, 54)); return; }
    if (s === 'swipe') { const i = fresh(e, F), h = F.an(e).hit && F.an(e).hit[F.frame(e)]; if (i === 0) F.telegraph(e, 'glint', 20, { hold: false, tip: [-10, -60] }); if (i === 2) F.sfx('swing'); if (h && !e.hd && F.strike(e, h)) e.hd = true; if (F.done(e)) { e.swCd = 70; free(e, F, 26); } return; }
    if (s === 'turn') { if (F.done(e)) play(e, F, 'idle'); return; }
    // ---- up on his own step
    if (e.on) { if (!e.step) { e.on = false; e.hang = false; return; } e.x = e.step.x; e.y = e.step.y; hold(e, F, 'idle'); F.face(e); if (e.cd > 0) return; const up = abs(p.y - e.y) < 20;
      if (up && d < 40) { if (F.claimToken(e, 1, 70, 'melee')) play(e, F, 'swipe'); return; } if (e.ups >= 3 || e.step.t > 420 || p.dead || d > 220) { const to = [sign(-dx) || 1, sign(dx) || -1].map((k) => e.x + k * 52).find((x) => { const f = F.floorAt(x, e.y + HIGH - 14, e.y + HIGH + 14); return f !== null && !F.solid(x, f - 20) && !F.solid(x, f - 50); }); const f = F.floorAt(to ?? e.x, e.y + 8, e.y + HIGH + 20) ?? e.y + HIGH; leap(e, F, to ?? e.x, f, 28, 'down'); e.step.t = 60; return; }
      if (F.claimToken(e, 1, 80, 'ranged')) { e.ups++; play(e, F, 'tap'); } else e.cd = 12; return; }
    if (p.dead || !F.aware(e)) { hold(e, F, 'idle'); return; }
    if (d > 6 && sign(dx) !== e.face) { if (++e.bk > 10) { e.bk = 0; F.face(e); play(e, F, 'turn'); } hold(e, F, 'idle'); return; } e.bk = 0;
    const lvl = abs(p.y - e.y) < 60, P = e.pane;
    if (P && (!between(e, P, p.x) || abs(P.x - e.x) > 40)) P.t = max(P.t, 270);
    if (lvl && d < 38 && !(e.swCd > 0) && !between(e, P, p.x) && F.claimToken(e, 1, 70, 'melee')) { play(e, F, 'swipe'); return; }
    if (e.cd <= 0 && lvl && d < 230) {
      if (P && between(e, P, p.x)) { if (d < 190 && F.claimToken(e, 1, 90, 'ranged')) { aim(e, F); play(e, F, 'tap'); } else e.cd = 10; return; }
      if (!P && d < 50 && !(e.n % 2) && e.ground && back(e, F, sign(-dx) || 1)) { e.n++; return; }
      if (!P && (d < 62 || e.n % 3 === 2) && !e.quick && !e.step && headroom(e, F)) { e.n++; play(e, F, 'lay'); return; }
      if (!P && d > 40 && d < 170 && e.ground && !F.solid(e.x + e.face * 22, e.y - 20) && F.floorAt(e.x + e.face * 22, e.y - 8, e.y + 8) !== null) { e.n++; e.quick = 0; play(e, F, 'set'); return; }
    }
    if (P && between(e, P, p.x)) { hold(e, F, 'idle'); return; }   // he keeps behind it
    const x = p.x - (sign(dx) || 1) * 104, go = x - e.x; if (abs(go) < 8) { hold(e, F, 'idle'); return; } const f = sign(go) === e.face; hold(e, F, f ? 'walk' : 'back'); const o = { mayDrop: p.y > e.y + 24, drop: p.y > e.y + 24 }, v = sign(go) * st.speed * (f ? 1.15 : 0.9); if (F.navStep(e, v, o) && !e.mv) { e.straight = false; F.navStep(e, v, o); }
  },
  hit(e, dmg, a, F) {
    if (!a || a.quiet || e.own || e.hp - dmg <= 0) return true; if (e.pane && !G_through(a) && between(e, e.pane, F.p.x) && F.p.y > e.pane.y - TALL) return false;   // the pane has it
    if (e.state === 'shiver' || e.state === 'fall' || e.state === 'jump' || e.on) return true; if (/^(tap|set|swipe)$/.test(e.state) && a.cls !== 'heavy') return true;
    F.releaseToken(e); e.tg = null; if (e.pane) e.pane.lit = 0; e.kb = (sign(e.x - F.p.x) || -e.face) * (a.cls === 'heavy' ? 2.6 : 1.5); play(e, F, 'hurt'); return true;
  },
  die(e, F) { dropPane(e, F); if (e.step) unlay(e, F, true); e.on = false; e.hang = false; F.anim(e, 'death', true); e.state = 'death'; e.vx = 0; e.seenF = -1; e.harmless = true; return true; },
  dieThink(e, F) { if (fresh(e, F) === 3) { crash(F, e.x - e.face * 14, e.y, 14, 16); F.sfx('thud'); F.shake(3); F.spawnFx('dust', e.x - e.face * 14, e.y); } if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) {
    const ox = sx - e.x, oy = sy - e.y, q = e.step, P = e.pane;
    if (q) F.drawFrame(ctx, e, `rd_glazier_s_flat_${q.hurt > 4 ? 2 : q.hp < 2 || (!e.on && q.t > 270 && (q.t >> 2) & 1) ? 1 : 0}`, q.x + ox, q.y + oy, false, null);
    F.drawAnim(ctx, e, sx, sy);
    if (P) { const X = round(P.x + ox), Y = round(P.y + oy), name = (i) => `rd_glazier_s_up_${i}`, flip = P.x < e.x; F.drawFrame(ctx, e, name(P.hurt > 4 ? 2 : P.hp < 3 ? 1 : 0), X, Y, flip, null);
      if (e.state === 'tap' && F.frame(e) < 2 && (e.t >> 2) % 3) { ctx.save(); ctx.beginPath(); ctx.rect(X - 10, P.low ? Y - 26 : Y - 62, 20, P.low ? 28 : 36); ctx.clip(); F.drawFrame(ctx, e, name(2), X, Y, flip, null); ctx.restore(); } }
  },
};
const G_through = (a) => a.pierce || a.echo;
