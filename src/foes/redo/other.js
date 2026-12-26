// The Other Straker (a new kind; the hero's own frames in other cloth: tools/art/foes/redo/other/other.mjs). He beat the lord of the castle too, and sat down on the
// chair for a minute. He has the throne room of the Inverted Keep (inverted_e), alone, and nothing in it but the chair. He has every move Straker has, and his sword
// (Thousandfold Vesper) was made in a mirror: WHATEVER HE DOES IS DONE AGAIN A MOMENT AFTER, where he did it, by nobody. That is the fight, and it is the prize (ph_twin).
//   the point    at the breast: get down, and stay down for the second      the low point   at the shins: jump, and jump again
//   the cut      over the top and down: be out of its way                   the slide       along the floor: over it, twice
//   the heel     up, a mark on the floor, and down on it: step off it. He is on one knee after, and it is still coming down again behind him
//   over him     jump about above his head and he cuts upward; swing at him while he stands ready and he is not there
// Under half his life he goes and sits down, and lets the glass see to it: one of them, then two. When they are broken he comes off the chair, and lies there a while.
// After that what comes again comes from the OTHER side of you, and at the last from both. Beaten, he has a word to say, and so has Straker.
import { twoTone, draw } from '../../assets.js';
import { linger } from '../../state.js';
const SEAT = 46, LAG = 46, ICE = ['#c2e2ff', '#74a8e8', '#3d6cc0', '#ffffff'], ACTS = /^(cut|stab|low|rise|slide|leap|heel)$/, { abs, sign, max, min, round, sin, PI } = Math;
const play = (e, F, anim, state = anim) => { e.state = state; e.st0 = e.t; e.seenF = -1; e.hd = false; F.anim(e, anim, true); }, since = (e) => e.t - (e.st0 || 0), hold = (e, F, a) => { if (e.anim !== a) F.anim(e, a, true); };
const fresh = (e, F) => { const i = F.frame(e); if (i === e.seenF) return -1; e.seenF = i; return i; };
const say = (e, text) => { e.say = { text, t: 0, life: linger(text.length) }; };
const mem = (F) => (F.G.save.loreSeen = F.G.save.loreSeen || {}), glassy = (F, x, y, n = 14) => { for (let k = 0; k < 3; k++) F.debris(x, y - 10 - k * 18, n / 3, ICE); F.sfx('candle'); };
const inRoom = (F, x) => max(26, min(F.G.rw - 26, x));
// ---- what he did, done again: a log of him while he acts, played back LAG ticks after. `from`: 0 where he did it, 1 the other side of the man it is meant for
const live = (e, F) => { const an = F.an(e), h = an && an.hit && an.hit[F.frame(e)]; return e.hot || h || null; };
function again(e, F, lag, from) {
  const log = e.log, boss = e; F.shoot(e, { x: e.x, y: e.y, r: -1, dmg: 0, wide: true, ghost: true, own: true, life: 600, think(s) {
    const q = log[s.t - lag]; if (boss.dying || boss.dead || boss.state === 'chair') { s.dead = true; return; } if (!q) { s.q = null; if (s.t > lag && log.shut) s.dead = true; return; }
    if (s.t === lag) { s.m = from ? F.p.x * 2 : null; if (from && (abs(s.m - q.x - inRoom(F, s.m - q.x)) > 2)) s.m = null; F.sfx('ting'); if (!boss.shade) F.teach('other', 'WHATEVER HE DOES IS DONE AGAIN, A MOMENT AFTER, WHERE HE DID IT.'); }
    s.q = q; s.x = s.m === null ? q.x : inRoom(F, s.m - q.x); s.y = q.y; s.f = s.m === null ? q.f : -q.f; const h = q.h; if (q.s) F.sfx(q.s); if (q.k) F.telegraph({ ...boss, x: s.x, y: s.y, face: s.f }, 'glint', 2);
    if (h && !s.hd && !F.p.dead && F.overlap(F.hbox(), [s.f > 0 ? s.x + h[0] : s.x - h[0] - h[2], s.y + h[1], h[2], h[3]])) { s.hd = true; F.hurt(round(F.st(boss).atk * 0.7), s.x); }
  }, draw(ctx, s, x, y) { if (s.q) glass(ctx, e, s.q.n, x, y, s.f < 0); } });
}
const glass = (ctx, e, n, x, y, flip) => { twoTone(e.atlas, 'glassy', '#c2e2ff', '#3d6cc0', 96); draw(ctx, e.atlas, n, x, y, flip, 'glassy'); };
function begin(e, F, a) {
  play(e, F, a === 'leap' ? 'jump' : a, a); F.face(e); e.hot = null; const hurtShare = e.hp / e.hpMax; e.log = []; e.acts = (e.acts || 0) + 1;
  if (e.shade) return; const late = e.sat && hurtShare < 0.24 && e.acts - (e.sat0 || 0) > 2; if (!e.sat) again(e, F, LAG, 0); else if (late) { again(e, F, LAG, 0); again(e, F, LAG + 26, 1); } else again(e, F, LAG, e.acts - e.sat0 < 3 || e.acts % 3 ? 1 : 0);
}
const note = (e, F) => { if (!e.log || e.log.shut) return; const an = F.an(e); e.log.push({ x: e.x, y: e.y, f: e.face, n: an.frames[F.frame(e)], h: live(e, F), s: e.noise }); e.noise = null; };
const free = (e, F, cd) => { if (e.log) e.log.shut = true; F.releaseToken(e); e.tg = null; e.hot = null; e.hang = false; e.cd = cd; play(e, F, 'idle'); };
const sound = (e, F, n) => { F.sfx(n); e.noise = n; }, TIP = { cut: [-26, -88], stab: [46, -42], low: [30, -20], rise: [-26, -88], slide: [8, -14] };
const blow = (e, F) => { const h = live(e, F); if (h && !e.hd && F.strike(e, h)) e.hd = true; };
// ---- the talk, and the word after
const WHO = { name: 'THE OTHER STRAKER', voice: 'S', pace: 0.5, col: '#e2ecf6', rule: '#a81d2b', dim: '#8cc4d2', small: '#8cc4d2' };
function talk(e, F, steps, tall, end) {
  const p = F.p, G = F.G, at = () => [e.x, e.y - tall]; p.vx = 0; e.say = null; G.foeShots = [];
  F.film(steps, { quick: true, solid: true, duck: 0.3, tick: () => { e.at++; if (e.sinking) e.sinking++; }, end, cast: { S: F.STRAKER, O: { ...WHO, at, head: () => [e.x - 12, e.y - tall + 2, 24, 24] } }, camera: (C) => { const band = G.wh - (C.bars * 32) / G.view.k; return [(e.x + p.x) / 2, e.fl + 46 - max(0, band - 200) * 0.1, 0.05]; } });
}
const O = (t, anim, o = {}) => (e, F) => ['say', 'O', t, { ...o, on: () => { if (anim) F.anim(e, anim, true); }, off: () => { if (anim === 'sit_talk') F.anim(e, 'sit', true); } }], S = (t, o) => () => ['say', 'S', t, o], W = (n) => () => ['wait', n];
const FIRST = [W(30), O('DON\'T GET UP. I DIDN\'T.', 'sit_talk'), S('…THAT\'S MY COAT.'), O('MINE\'S BEEN WASHED.', 'sit_talk'), W(24), S('WHO ARE YOU?'), O('YOU. SOME TIME AFTER. I BEAT HIM, THE SAME AS YOU DID. AND I WAS TIRED, AND THERE WAS A CHAIR.', 'sit_talk'), S('YOU SAT DOWN.'), O('FOR A MINUTE.', 'sit', { small: true }), W(70),
  S('HOW LONG AGO?'), W(50), O('…WHAT YEAR HAVE YOU GOT?', 'sit', { small: true }), W(60), S('GET OUT OF THE CHAIR.'), O('YOU\'VE COME ALL THIS WAY UPSIDE DOWN. YOUR FEET MUST BE KILLING YOU. THERE\'S ROOM. SIT. JUST FOR A MINUTE.', 'sit_talk'), W(60), S('NO.'), W(30), O('NO. WE NEVER DID LIKE BEING TOLD.', 'sit_talk'), W(16)];
const LAST = [W(40), O('…THAT\'S THE FIRST TIME I\'VE BEEN ON MY FEET IN YEARS.', null, { small: true }), S('HOW WAS IT?'), W(30), O('MY KNEES ARE TERRIBLE.', null, { small: true }), W(70), O('I ONLY SAT DOWN FOR A MINUTE.', null, { small: true }), S('I KNOW.'), W(40), O('DON\'T.', null, { small: true }), S('I WON\'T.'), W(50), O('THEN TAKE HIM WITH YOU. THE ONE WHO COMES AFTER. HE WAS ALWAYS THE BETTER MAN OF THE TWO OF US.', null, { small: true }), W(50)];
// ---- up into the chair, and off it
function arc(e, F, tx, ty, T, H, to) { play(e, F, 'jump', 'arc'); e.hang = true; e.ground = false; e.untargetable = true; e.lp = { x: e.x, y: e.y, tx, ty, T, H, to, t: 0 }; if (abs(tx - e.x) > 4) e.face = sign(tx - e.x); F.sfx('jump'); }
function fly(e) { const L = e.lp, u = min(1, ++L.t / L.T); e.x = L.x + (L.tx - L.x) * u; e.y = L.y + (L.ty - L.y) * u - sin(PI * u) * L.H; return u >= 1; }
function shades(e, F, n) { const p = F.p; e.kids = []; for (let i = 0; i < n; i++) { const s = i ? -1 : 1, x = inRoom(F, p.x + s * (sign(e.x - p.x) || 1) * 130), z = F.spawn('other', x, e.fl, { shade: 1, noSpoils: true, lv: e.lv, scen: e.scen, wait: i }); if (!z) continue; z.hp = z.hpMax = max(1, round(e.hpMax * 0.06)); z.cd = 34 + i * 40; z.face = sign(p.x - x) || 1; e.kids.push(z); glassy(F, x, e.fl); } F.sfx('orbChime'); }
// what he leaves where he stood: his reflection, till it is taken
function leave(e, F) { const G = F.G; if (!G.save.abil.ph_twin && !G.practice && !G.ents.some((q) => q.abil === 'ph_twin')) G.ents.push({ type: 'relic', x: e.over ? e.hx - 104 : max(60, min(G.rw - 60, abs(e.x - e.hx) < 76 ? e.hx + (sign(e.x - e.hx) || 1) * 84 : e.x)), y: e.fl, abil: 'ph_twin', id: 'inverted_e', t: 0 }); }
function lines(e) { if (e.say && ++e.say.t > e.say.life) e.say = null; }
export default {
  kind: 'other', name: 'The Other Straker',
  fresh: { name: 'The Other Straker', family: 'gaol', areas: ['inverted'], named: true, hp: 430, atk: 15, def: 3, xp: 420, gold: [180, 260], w: 7, h: 54, spawn: 'place', touch: 0, turns: false, agile: false, reel: 0, speed: 2.1, gentle: true },
  stats: { bits: ICE },
  init(e, F) {
    e.harmless = e.straight = e.anchored = e.noNav = true; e.esc = 1e9; e.fl = e.y; e.cd = 40; e.dodge = 0; if (e.shade) { play(e, F, 'idle'); return; }
    e.seat = F.G.roomId === 'inverted_e' ? SEAT : 0; e.hx = e.seat ? 640 : e.x; e.x = e.hx; e.y = e.fl - e.seat; e.hang = true; e.untargetable = true; e.face = 1; e.over = !!mem(F).iv_other; play(e, F, 'sit', 'sit');
  },
  think(e, F) {
    if (e.over) { leave(e, F); if (e.seat && mem(F).sc_w_chair) F.G.ents.push({ type: 'pic', atlas: 'turnwork', f: 'plant', x: e.hx, y: e.fl - e.seat, t: 0 }); F.gone(e); return; }   // (his reflection has put a plant on it: src/scenes/water.js)
    if (!F.an(e)) return; const p = F.p, G = F.G, dx = p.x - e.x, d = abs(dx), s = e.state, st = F.st(e); lines(e); if (e.cd > 0) e.cd--; if (e.dodge > 0) e.dodge--;
    if (s === 'sit') { hold(e, F, 'sit'); if (d < 40 && !p.dead) e.face = sign(dx) || e.face; else if (!p.dead) F.face(e); if (p.dead || !p.onGround || p.state === 'hurt' || G.cine || G.fade > 0.1 || d > 170) return;
      if (mem(F).iv_met) { say(e, 'I KEPT IT WARM.'); play(e, F, 'sit', 'rising'); return; }
      const X = e.hx - (sign(dx) || 1) * -104; talk(e, F, [() => ['walk', X], () => ['do', () => { p.face = sign(e.x - p.x); }], ...FIRST].map((q) => (C) => q(e, F, C)), 58, () => { mem(F).iv_met = 1; F.storeSave(); p.safe = [p.x, p.y]; play(e, F, 'sit', 'rising'); }); return; }
    if (s === 'rising') { if (since(e) > 24) { arc(e, F, inRoom(F, e.hx + (sign(dx) || 1) * (d > 90 ? 34 : -70)), e.fl, 30, 26, 'land'); G.banner = { text: 'THE OTHER STRAKER', t: 0 }; } return; }
    if (s === 'arc') { if (fly(e)) { const to = e.lp.to; if (to === 'chair') { e.x = e.hx; e.y = e.fl - e.seat; F.face(e); e.wave = 0; e.kids = []; play(e, F, 'sit_talk', 'chair'); say(e, 'YOU SEE TO IT. I\'M SITTING.'); e.tm = 0; } else { e.hang = false; e.ground = true; e.untargetable = false; e.y = e.fl; F.sfx('land'); F.spawnFx('dust', e.x, e.y); play(e, F, 'land'); } } return; }
    if (s === 'land') { if (F.done(e)) free(e, F, 22); return; }
    if (s === 'chair') { e.tm++; F.face(e); if (e.tm > 70 && e.anim !== 'sit') F.anim(e, 'sit', true); if (p.dead) return; e.kids = e.kids.filter((z) => !z.dead && !z.dying && G.enemies.includes(z)); if (e.kids.length) { e.gap = 40; return; } if (e.gap-- > 0) return; if (e.tm < 60) return;
      if (e.wave < 2) { e.wave++; if (e.wave === 2) { say(e, 'BOTH OF YOU, THEN.'); F.anim(e, 'sit_talk', true); e.tm = 0; } shades(e, F, e.wave); e.gap = 40; return; }
      say(e, '…MY CHAIR.'); play(e, F, 'fly', 'thrown'); e.lp = { x: e.x, y: e.y, tx: inRoom(F, e.x + (sign(dx) || 1) * 58), ty: e.fl, T: 34, H: 22, t: 0 }; e.face = -(sign(dx) || 1); F.shake(6); F.sfx('orbBurst'); glassy(F, e.x, e.y, 18); return; }
    if (s === 'thrown') { if (fly(e)) { e.y = e.fl; e.hang = false; e.ground = true; e.untargetable = false; e.box = [e.x - 26, e.y - 26, 52, 26]; F.shake(5); F.sfx('thud'); F.spawnFx('dust', e.x, e.y); play(e, F, 'down'); } return; }
    if (s === 'down') { if (since(e) > 126) { e.box = null; play(e, F, 'up'); } return; }
    if (s === 'up') { if (F.done(e)) free(e, F, 10); return; }
    if (s === 'hurt') { if (F.done(e)) free(e, F, min(e.cd, 8)); return; }
    // half his life gone: he has had enough of standing
    if (!e.shade && !e.sat && e.hp < e.hpMax * 0.5 && !ACTS.test(s) && !p.dead) { e.sat = true; e.sat0 = e.acts; if (e.log) e.log.shut = true; G.foeShots = (G.foeShots || []).filter((q) => q.from !== e); arc(e, F, e.hx, e.fl - e.seat, 44, 60, 'chair'); return; }
    if (s === 'back') { const k = since(e); F.step(e, -e.face * max(0, 5.2 - k * 0.24)); if (k % 4 === 0) F.afterimage(e, 'ghost', 9); if (k > 12) e.untargetable = false; if (k > 21) { e.untargetable = false; free(e, F, 5); e.after = 1; } return; }
    if (s === 'cut' || s === 'stab' || s === 'low' || s === 'rise') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 24, { hold: false, tip: TIP[s] }); if (i === (s === 'stab' ? 1 : 2)) sound(e, F, 'swing'); if (s === 'stab' && i === 1) e.dash = 4.4; if (e.dash > 0.3) { F.step(e, e.face * e.dash); e.dash *= 0.7; }
      if (s === 'rise' && F.frame(e) >= 1) { const u = min(1, (e.up = (e.up || 0) + 1) / 34); e.hang = true; e.y = e.fl - sin(PI * u) * 30; if (u >= 1) { e.y = e.fl; e.hang = false; } } blow(e, F); note(e, F); if (F.done(e)) { e.y = e.fl; e.up = 0; free(e, F, e.shade ? F.irnd(40, 70) : LAG + F.irnd(2, 16)); } return; }
    if (s === 'slide') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 20, { hold: false, tip: TIP.slide }); if (i === 1) sound(e, F, 'swing'); if (F.frame(e) >= 1) { e.box = [e.x - 16, e.y - 26, 34, 26]; e.hot = [-6, -22, 34, 20]; e.run = (e.run || 0) + 1; const v = 5.4 - max(0, e.run - 24) * 0.3; if (F.step(e, e.face * max(0.4, v)) || e.run > 38) { e.run = 0; e.box = null; e.hot = null; note(e, F); e.log.shut = true; play(e, F, 'up', 'kneel'); return; } if (e.run % 5 === 0) F.spawnFx('dust', e.x, e.y); } blow(e, F); note(e, F); return; }
    if (s === 'kneel') { if (F.done(e)) free(e, F, e.shade ? F.irnd(40, 70) : LAG - 6); return; }
    // up, and down again on the mark: where he was, and a little of where he was going
    if (s === 'leap') { const i = F.frame(e); if (i < 1) { F.face(e); if (since(e) === 1) F.telegraph(e, 'glint', 14, { hold: false, tip: [0, -60] }); note(e, F); return; } if (!e.lp || e.lp.a !== 'leap') { const tx = inRoom(F, p.x - sign(dx) * 44), q = F.clamp(p.x + (p.vx || 0) * 12, e.x - 280, e.x + 280); e.tx = inRoom(F, q); e.lp = { a: 'leap', x: e.x, y: e.y, tx: abs(tx - e.x) > 240 ? e.x + sign(tx - e.x) * 240 : tx, ty: e.fl - 118, t: 0, T: 26 }; e.hang = true; sound(e, F, 'jump'); F.rune(e.tx, e.fl, 46, { w: 40 }); }
      const L = e.lp, u = min(1, ++L.t / L.T), k = 1 - (1 - u) * (1 - u); e.x = L.x + (L.tx - L.x) * u; e.y = L.y + (L.ty - L.y) * k; note(e, F); if (L.t >= L.T + 8) { e.face = sign(e.tx - e.x) || e.face; e.lp = null; const D = Math.hypot(e.tx - e.x, e.fl - e.y); e.dv = [((e.tx - e.x) / D) * 7.4, ((e.fl - e.y) / D) * 7.4]; play(e, F, 'heel'); sound(e, F, 'swing'); } return; }
    if (s === 'heel') { e.x += e.dv[0]; e.y += e.dv[1]; e.hot = [-6, -22, 26, 24]; if (since(e) % 3 === 0) F.afterimage(e, 'ghost', 8); blow(e, F); if (e.y >= e.fl) { e.y = e.fl; e.hot = null; note(e, F); e.log.shut = true; e.hang = false; e.ground = true; F.shake(3); sound(e, F, 'land'); F.spawnFx('dust', e.x, e.y); play(e, F, 'duck', 'spent'); return; } note(e, F); return; }
    if (s === 'spent') { if (since(e) > (e.shade ? 34 : 62)) play(e, F, 'up'); return; }
    // ---- on his feet
    if (p.dead) { hold(e, F, 'idle'); return; } if (abs(e.y - e.fl) > 1) e.y = e.fl; const lvl = p.y > e.fl - 26, over = !p.onGround && p.y < e.fl - 34 && d < 58;
    if (p.atk && d < 78 && dx * p.face < 0 && !e.shade && e.dodge <= 0 && !p.atk.dodged) { p.atk.dodged = true; e.dodge = e.sat ? 120 : 170; F.face(e); play(e, F, 'back'); e.untargetable = true; F.sfx('dash'); return; }
    const mate = e.shade && G.enemies.some((z) => z !== e && z.shade && !z.dead && ACTS.test(z.state));
    if (e.cd <= 0 && !mate) {
      if (over && e.ground) { begin(e, F, 'rise'); e.fl = round(e.y); return; }
      if (lvl) { const near = e.last === 'stab' ? ['low', 'cut', 'low'] : e.last === 'low' ? ['stab', 'cut'] : ['stab', 'low'], far = e.last === 'slide' ? ['leap'] : e.last === 'leap' ? ['slide', 'stab'] : ['slide', 'leap'], L = d < 72 ? near : far, a = e.after ? (d < 150 ? 'stab' : 'slide') : L[F.irnd(0, L.length - 1)];
        if (d < 72 || (d > 96 && d < 260) || e.after || (e.pace || 0) > 60) { e.after = 0; e.pace = 0; e.last = a; begin(e, F, a); return; } } }
    // he keeps his distance as a glass does: come on and he gives, draw off and he comes
    e.pace = e.cd <= 0 ? (e.pace || 0) + 1 : 0; const want = e.cd > 0 ? 88 : 64, off = d - want; F.face(e); if (abs(off) < 9 || (off < 0 && e.cd <= 0)) { hold(e, F, 'idle'); return; } if (off > 0) { hold(e, F, 'walk'); F.step(e, e.face * st.speed * (e.cd > 0 ? 0.6 : 1)); } else { hold(e, F, 'stop'); F.step(e, -e.face * 1.1); }
  },
  hit(e, dmg, a, F) {
    if (/^(sit|rising|arc|chair|thrown)$/.test(e.state)) return false; if (e.hp - dmg <= 0 || !a || a.quiet) return true; if (e.state === 'idle' && !(e.hurtAt > e.t)) { e.hurtAt = e.t + 70; const cd = e.cd; play(e, F, 'hurt'); e.cd = max(cd, 12); } return true;
  },
  die(e, F) {
    if (e.log) e.log.shut = true; e.tg = null; e.box = null; e.hang = false; e.untargetable = true; F.releaseToken(e);
    if (e.shade) { F.sfx('orbBurst'); glassy(F, e.x, e.y, 21); F.shake(3); e.dead = true; return true; }
    for (const z of F.G.enemies) if (z.shade) z.dead = true; e.say = null; e.y = e.fl; play(e, F, 'duck', 'death'); F.sfx('thud'); return true;
  },
  dieThink(e, F) {
    const p = F.p, G = F.G; lines(e); if (e.sinking) { if (++e.sinking % 4 === 0) F.debris(e.x + F.irnd(-9, 9), e.y - F.irnd(4, 56), 3, ICE); if (e.sinking > 70) { glassy(F, e.x, e.y, 24); F.sfx('orbChime'); const m = mem(F); if (!m.iv_other) { m.iv_other = 1; F.storeSave(); } leave(e, F); F.gone(e); } return; }
    if (p.dead || !p.onGround || p.atk || p.state === 'hurt' || G.cine || since(e) < 40) return; const s = sign(p.x - e.x) || 1; e.face = s;
    talk(e, F, [() => ['walk', inRoom(F, e.x + s * 52)], () => ['do', () => { p.face = -s; }], ...LAST].map((q) => (C) => q(e, F, C)), 46, () => { e.sinking = 1; p.safe = [p.x, p.y]; });
  },
  draw(ctx, e, x, y, F) {
    if (e.over || !F.an(e)) return; if (e.sinking && (e.sinking > 56 || (e.sinking > 20 && (e.sinking >> 2) & 1))) { if (e.sinking <= 66) glass(ctx, e, F.an(e).frames[F.frame(e)], x, y, e.face < 0); return; }
    if (e.shade && !(e.flash > 0) && !e.outline) glass(ctx, e, F.an(e).frames[F.frame(e)], x, y, e.face < 0); else F.drawAnim(ctx, e, x, y); if (e.say && !e.outline) F.balloon(ctx, { say: e.say, x, y: y + (e.y < e.fl - 20 ? 22 : 6) }, 0, 0);
  },
};
