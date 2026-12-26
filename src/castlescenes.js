// THE CASTLE'S SCENES: whom Lord Straker meets between the Grand Entrance and the Throne Spire, and what is said. The scripts are in src/scenes/
// (velscour.js: his sendings; rival.js: Lord Ormolu's tale; folk.js: the wanderers and the household; foes.js: those who ought to be killing him; cast.js: who
// they are and how they sound). This file stands their people in the room, starts the film when he comes to them, and clears up after. The film is src/cine.js.
//
// A SCENE: { id, room, at: [tile x, floor row] the middle of its stage, script(K) → steps, and any of
//   when(save, seen)  may it be played yet            after: '<area>'   that area's lord has fallen
//   near: 120         how close he comes (px)         man: -56          the dx he walks to            mid: 20   the dx the view stands on
//   who: { KEY: what stands there }                   lamp: [dx, look]  Gribb's machine stands there, dark (look: 1 it throws on past the stage, -1 back)
//   late: 1           only once the journey has been to its end (the Inverted Keep's: src/scenes/water.js)   cold: 1   the man is no sending but a reflection: blue, and no machine throws him
//   flat: 1 or -1     it always faces east, or west   give(save, { found, grant })   what he comes away with   dim: 0.5   how far the room goes down behind a sending (1)
//   stay: { KEY: 'WHAT IS SAID' or null }   who is still there when it is over, and whenever he comes back, until until(seen); a word from them as he goes by }
// WHO: { f: 'ormolu' } one of the castle's folk | { foe: 'squire' } one of the game's foes, no danger until it is let loose | { prop: 'crate' } a picture of
//   `sceneprops` | { ent: 'npc' } somebody the room has already | { lord: 1 } the lord whose ground it is, before he wakes: he stays asleep (e.held) till they have done, and wakes
//   as he always does when it is over (part: i  one of several bodies; tall: his mouth over the floor; act him with K.act and the clips of his own atlas) | { pics: ['a', 'b'], per: 8 } a picture that moves; with at: dx, face: -1 toward him (the rule) or 1 away, clip, hide: 1 not there yet, up: px off the
//   floor, front: 1 a picture laid over those who stand there (with: 'A' it goes where A goes), fix: 1 at is east of the middle whichever way he came, lit: 1 a lantern, that the dark draws back from, turns: 1 a picture that faces the way it goes (pics with step: 1 move only while it is going), flip: 1 a picture that turns about with the stage (-1: painted the other way round), name, voice, as: the entry of cast.js that speaks for it, dead: 1 lying as its death left it, safe: 1 it can never be made to fight.
// dx is measured from the middle of the stage toward the FAR side: he stands at -56, they at 0 and beyond. If he comes from the east all of it is turned about.
// K, given to script(): `kit` below. A scene is played once a journey (save.loreSeen['sc_<id>']). The room's own foes near the stage stand off until it has been
// played, and are back half a minute after. Only in a journey begun or taken up at the title, or by ?play=new&scene=<id> (&from=-1: from the east), which sets him
// down before it. node tools/check_scenes.mjs holds every one of them to its room; docs/CUTSCENES.md says who is who.
import { G, storeSave, linger } from './state.js';
import { TILE, ROOMS } from './rooms.js';
import { ART, need, draw, veil, atlasMeta } from './assets.js';
import { balloon } from './folk.js';
import { sfx, voice } from './audio.js';
import { film, STRAKER } from './cine.js';
import { force } from './input.js';
import { spawnAt, drawEnemies, zAnim, breakCandle } from './enemies.js';
import { alternate } from './bosses/selection.js';
import { roomLv } from './castle.js';
import { found, grant } from './magic.js';
import * as L from './sending.js';
import { CAST, FOLK, foeVoice } from './scenes/cast.js';
import { SCENES } from './scenes/index.js';

let ON = false, TRY = null, A = null;   // A: the scene of this room: waiting, being played, or done
const seen = (id) => !!(G.save && G.save.loreSeen && G.save.loreSeen['sc_' + id]);
const FAR = 350;   // the room's own foes this near the stage stand off until it is done

// a journey starts (src/main.js start): are there scenes in it, and is one of them to be tried on its own? Hands back where to set him down for that
export function castlePlay(on, id, from = 1) {
  ON = !!on || !!id; TRY = id ? SCENES.find((s) => s.id === id) || null : null; if (!TRY) { if (id) console.warn('no scene is called ' + id); return null; }
  const r = ROOMS[TRY.room]; if (r.gen) r.at(0, 0); const x = TRY.at[0] * TILE + 8, D = r.doors || []; if (TRY.after) (G.save.bosses = G.save.bosses || {})[TRY.after] = 1; if (D.length === 1 && !(r.links || []).some((l) => l.dir === 'N' || l.dir === 'S')) from = D[0].x < x ? 1 : -1; else if (TRY.flat) from = TRY.flat;   // (a room with one way in: from there)
  return { room: TRY.room, x: Math.max(40, Math.min(r.w * TILE - 40, x - from * ((TRY.near || 120) + 24))), y: TRY.at[1] * TILE, face: from };
}
// (once Lord Velscour has fallen nothing that was not said is said: a sending of a dead man, and a rival with nobody to kill)
// (a cracked floor that he has already gone through is no stage any more: nobody is stood over the hole)
const whole = (s) => { const c = G.room.crack; return !c || !(G.save.broken || {})[G.room.id] || Math.abs(c.y0 - s.at[1]) > 1 || c.x1 < s.at[0] - 9 || c.x0 > s.at[0] + 9; };
const due = (s) => s.room === G.room.id && whole(s) && (TRY ? TRY === s : (s.late ? !!(G.save.cleared || G.save.crown) : !(G.save.bosses || {}).spire && !G.save.cleared) && !seen(s.id) && (!s.after || !!(G.save.bosses || {})[s.after]) && (!s.when || s.when(G.save, seen))) && (!lordly(s) || !!(G.boss && G.boss.asleep && !G.boss.dead && !alternate));
const lordly = (s) => Object.values(s.who || {}).some((o) => o.lord);

// called as any room is entered (src/main.js goRoom, passInto), when its foes have been set down
export function castleEnter() {
  A = null; if (!ON || !G.save || !G.room || !G.player || G.room.passing) return; const list = SCENES.filter(due); if (list.length) { setUp(list); return; }
  const S = SCENES.find((s) => s.room === G.room.id && s.stay && seen(s.id) && !(s.until && s.until(seen))); if (S) { A = stage(S); A.state = 'done'; remain(); wants(); }   // (nothing new: but somebody may still be there)
}
const stage = (S) => { const p = G.player, x = S.at[0] * TILE + 8; return { S, x, y: S.at[1] * TILE, d: S.flat || (p.x <= x ? 1 : -1), m: new Map(), off: [], state: 'wait', Q: Object.assign(L.sending(), { clear: true }), lamp: null, dim: 0, T: 0, mid: S.mid ?? 20 }; };
function remain() { const W = A.S.who || {}, last = A.S.last || {}; A.d = A.S.flat || 1; for (const [k, say] of Object.entries(A.S.stay)) { const o = { ...W[k], ...last[k], hide: 0 }; stand(k, o); A.m.get(k).word = say; } }
function setUp(list) {   // the nearest of them to him is made ready (the foot of the Throne Spire has two)
  const p = G.player, off = (s) => Math.abs(s.at[0] * TILE + 8 - p.x) + Math.abs(s.at[1] * TILE - p.y), S = list.sort((a, b) => off(a) - off(b))[0]; if (!S) return;
  A = stage(S); const { x, y } = A;
  const by = (e) => Math.abs(e.x - x) < FAR && e.y - y > -230 && e.y - y < 100; A.off = (G.slots || []).filter(by); G.slots = (G.slots || []).filter((s) => !by(s)); const own = new Set(A.off.map((q) => q.e)); A.lone = G.enemies.filter((e) => !e.boss && by(e) && !own.has(e) && !e.dead && !e.dying); G.enemies = G.enemies.filter((e) => e.boss || !by(e));   // (lone: set down by the room itself, with no slot to come back to)
 
  if (lordly(S)) G.boss.held = true; set(); wants();
}
// a lord who was to have been spoken with is let wake: it is over, or he has gone past him, or gone for him
const unhold = () => { if (A && A.held !== false && G.boss && G.boss.held) { G.boss.held = false; A.held = false; } };
function set() { A.m.clear(); for (const [k, o] of Object.entries(A.S.who || {})) stand(k, o); if (A.S.lamp) A.lamp = lampAt(...A.S.lamp); if (A.S.glow) glows(); }
// a dark room (glow: 1): the machine's own light, and his, hold it off while he is thrown
function glows() { const own = A; for (const at of [(M) => [M.x + M.look * 20, own.y - 44], () => (own.Q.man ? [own.Q.man.x, own.y - 34] : null)]) G.lights.push({ get x() { const q = at(own.lamp); return q ? q[0] : -999; }, get y() { return own.y - 34; }, get cy() { return own.y - 34; }, big: 1, a: 0.01, ent: { get broken() { return A !== own || !own.lamp || !own.lamp.lit || !at(own.lamp); } } }); }
const flipOf = (a) => (a.o.turns ? a.face < 0 : (a.o.flip || 0) * A.d < 0);   // (turns: a picture that faces the way it goes, painted going east)
const lampAt = (dx, look = -1) => ({ x: A.x + A.d * dx, look: A.d * look, lit: 0, next: 0, jolt: 0 });
function stand(k, o) {
  const a = { k, o, x: A.x + (o.fix ? 1 : A.d) * (o.at || 0), y: A.y - (o.up || 0), face: A.d * (o.face || -1), clip: o.clip || 'idle', then: o.clip || 'idle', t: (k.charCodeAt(0) * 37) % 90, on: !o.hide, to: null, prop: o.prop || null };
  if (o.lord) { a.lord = G.boss; const b = bodyOf(a); if (b) { a.x = b.x; a.y = b.y; } }
  if (o.pics) { a.pics = o.pics; a.per = o.per || 8; a.prop = o.pics[0]; }
  if (o.ent) a.ent = G.ents.find((e) => e.type === o.ent) || null; if (a.ent) { a.x = a.ent.x; a.y = a.ent.y; a.ent.met = true; }   // (he says nothing of his own till this has been played)
  if (o.foe) { const n = G.enemies.length; a.e = spawnAt(o.foe, a.x, a.y, roomLv(G.room)); G.enemies.length = n; }   // (made as any foe is, and taken out of the fight)
  if (o.lit) { const own = A; G.lights.push({ x: a.x, y: a.y - 12, cy: a.y - 12, big: 1, a: 0.45, ent: { get broken() { return A !== own || own.m.get(k) !== a; } } }); }
  if (o.dead) { a.still = true; a.t = 9999; a.lie = true; }
  A.m.set(k, a);
}
// the lord's own body, or one of his bodies (the Castellans are two, the Heralds three), whose clip and clock are its own
const bodyOf = (a) => { const e = a.lord; return !e ? null : a.o.part === undefined ? e : (e.k || e.hz || [])[a.o.part] || null; };
const lordClip = (a, c) => { const e = a.lord, K = (ART.atlases[e.atlas] || {}).kinds, k = K && (K[e.kind] || K[e.area]); return (k && k[(a.o.pre || '') + c]) || null; };
function lordAct(a, clip) { const b = bodyOf(a), c = b && lordClip(a, clip); if (!c) return; if (!a.was) a.was = { anim: b.anim, at: b.at }; b.anim = b.anim && b !== a.lord && a.lord.k ? clip : (a.o.pre || '') + clip; b.at = 0; a.acting = c; }
function lordTick(a) { const b = bodyOf(a), e = a.lord; if (!b) return; if (a.shiver > 0) b.x = --a.shiver ? a.sx + (a.shiver & 2 ? 2 : -2) : a.sx; if (e.t0 !== A.T) e.t0 = A.T, e.t++; const own = lordClip({ ...a, o: {} }, b.anim) || lordClip(a, b.anim); if (a.acting || (own && own.loop)) b.at++; if (a.acting && b.at >= lenOf(a.acting) && a.stay !== 1) lordRest(a); }
function lordRest(a) { const b = bodyOf(a); if (b && a.shiver > 0) { a.shiver = 0; b.x = a.sx; } if (b && a.was) { b.anim = a.was.anim; b.at = a.was.at; } a.was = a.acting = null; a.stay = 0; }
function wants() {   // every picture it will want, asked for as he comes in: true when they are all here
  const list = new Set(); for (const a of A.m.values()) { if (a.o.f) list.add(FOLK[a.o.f]); if (a.prop) list.add('sceneprops'); if (a.e && a.e.fam) list.add(a.e.atlas); if (a.lord) list.add(a.lord.atlas); }
  if (A.S.lamp || A.S.lens) for (const n of ['velscour_man', 'sceneprops', ...(A.S.lens === 'man' ? [] : ['gatescene'])]) list.add(n); return [...list].map((n) => need(n)).every(Boolean);
}

// ---------------------------------------------------------------- a tick of whoever stands there
const folkClip = (a) => { const M = atlasMeta(FOLK[a.o.f]), w = M && M.who && M.who[a.o.f]; return w ? w[a.clip] || w.idle : null; };
const foeClip = (e, clip) => { if (e.fam) { const T = ART.atlases[e.atlas]; return T && T.kinds && T.kinds[e.kind] ? T.kinds[e.kind][clip] : null; } const K = ART.atlases.zombie.kinds[e.kind]; return K ? zAnim(K, { ...e, state: clip }) : null; };
const lenOf = (c) => (Array.isArray(c.dur) ? c.dur.reduce((s, d) => s + d, 0) : c.dur * c.frames.length);
const heldAt = (c) => { if (!Array.isArray(c.dur)) return lenOf(c) - 1; const i = c.dur.lastIndexOf(Math.max(...c.dur)); return c.dur.slice(0, i + 1).reduce((s, d) => s + d, 0) - 1; };   // (where a clip is held: the end of its longest picture; what comes after that in a death is the body going)
const setClip = (a, c) => { if (a.clip !== c) { a.clip = c; a.t = 0; } };
function tickOne(a) {
  if (a.lord) { if (A.state === 'play') lordTick(a); return; } if (a.pics && !a.set) a.prop = a.pics[a.o.step && a.to === null ? 0 : Math.floor(A.T / a.per) % a.pics.length];
  if (a.ent) { if (A.state !== 'done') a.ent.met = true; return; } if (!a.still) a.t += a.clip === 'walk' ? a.pace || 1 : 1; if (a.nod > 0) a.nod--;
  if (a.sink) { a.y += a.sink.v; if (a.y >= a.sink.y) { a.y = a.sink.y; a.sink = null; } }
  if (a.fall) { a.fall.v += 0.3; a.y += a.fall.v; if (a.y >= a.fall.y) { a.y = a.fall.y; if (a.fall.sound) sfx(a.fall.sound); a.fall = null; } }
  const c = a.e ? foeClip(a.e, a.clip) : a.o.f ? folkClip(a) : null; if (a.lie && c) { a.t = heldAt(c); a.lie = false; }
  if (a.to !== null) { const v = a.v || ((c && !a.e && c.move) || 0.8) * (a.pace || 1), d = a.to - a.x; if (Math.abs(d) <= v) { a.x = a.to; a.to = null; if (a.end) a.face = a.end; if (a.gone) a.on = false; setClip(a, a.then); } else { a.face = Math.sign(d) * (a.back ? -1 : 1); setClip(a, a.gait || 'walk'); a.x += Math.sign(d) * v; } }
  else if (c && a.once === 'hold' && a.t >= heldAt(c)) { a.still = true; a.t = heldAt(c); a.once = null; }
  else if (c && a.once && a.t >= lenOf(c)) { if (a.said) a.t = 0; else { a.once = null; setClip(a, a.then); } }
  if (a.e) { const e = a.e; e.x = a.x; e.y = a.y; e.face = a.face; e.state = e.fam ? 'idle' : a.clip; e.anim = a.clip; e.at = a.t; e.lx = a.x; }
}
function tick() {
  const Q = A.Q, M = A.lamp; A.T++; if (A.blow > 0) { A.blow--; A.blew = (A.blew || 0) + 1; } else A.blew = 0; if (A.state === 'play' && G.player.pose) G.player.pose.t++; for (const a of A.m.values()) if (a.on || a.to !== null) tickOne(a); L.sendTick(Q);
  if (Q.man) { const m = Q.man; if (m.ice) m.t = m.ice; if (m.dead) { m.out = Math.min(1, m.out + 0.07); if (m.out >= 1) Q.man = null; } else if (m.in < 1) { m.in = Math.min(1, m.in + 0.03); if (A.T % 7 === 0) L.crackle(); } }
  if (Q.two) { const m = Q.two; L.manTick(m); if (m.dead) { m.out = Math.min(1, m.out + 0.07); if (m.out >= 1) Q.two = null; } else m.in = Math.min(1, m.in + 0.03); }
  if (Q.big) { Q.melt = (Q.melt || 0) + ((Q.meltT || 0) - (Q.melt || 0)) * 0.012; Q.head = 1; Q.lum = Math.min(1, (Q.lum || 0) + 0.03); } else if (Q.head > 0) { Q.shut = Math.min(1, Q.shut + 0.07); if (Q.shut >= 1) { Q.head = 0; Q.lum = 0; } }
  if (A.drops) A.drops = A.drops.filter((q) => { if (!q.down) { q.x += q.vx; q.vx *= 0.985; q.y = Math.min(A.y - 1, q.y + (q.vy += 0.13)); q.down = q.y >= A.y - 1; return true; } return ++q.t < (q.lies ? 100 : 5) || (q.lies && A.low > 0); });
  const lit = (Q.man && !Q.man.dead) || Q.big || (A.burn && !A.cap); Q.rays += ((lit ? 1 : 0) - Q.rays) * 0.16; if (Q.rays < 0.03) Q.rays = 0; A.dim += ((lit ? 1 : 0) - A.dim) * 0.08;
  if (M) { M.lit = lit; if (M.next > 0) M.next--; if (M.jolt > 0) M.jolt--; }
}
// called every tick of ordinary play (src/main.js)
export function castleWatch() {
  if (!A) return; tick(); const p = G.player, S = A.S; if (!p || p.dead) return;
  if (A.state === 'done' && A.T % 30 === 0 && Math.abs(p.x - A.x) > 420) { const more = SCENES.filter((s) => due(s) && Math.abs(s.at[0] * TILE + 8 - p.x) > FAR); if (more.length) { setUp(more); return; } }
  if (A.state === 'done' && S.stay && p.onGround) for (const [k, say] of Object.entries(S.stay)) { const a = A.m.get(k); if (!a || !a.on || a.to !== null) continue; const n = Math.abs(p.x - a.x); if (!say || A.T < 240 && !a.word) continue; if (n > 200) a.greeted = false; else if (n < 62 && !a.greeted && Math.abs(p.y - a.y) < 30) { a.greeted = true; const text = typeof say === 'function' ? say(G.save, seen) : say; a.say = { text, t: 0, life: linger((text || '').length), x: a.x, y: a.y + 18 }; } }
  if (A.wake && G.boss && G.boss.held && (A.T > A.wake || p.atk)) unhold();   // (a breath to draw his sword in and stand where he likes, and then the lord wakes: `breath`)
  if (A.state === 'done' && A.lone && A.lone.length && A.T > A.back) { const far = (e) => Math.abs(e.x - p.x) > G.ww / 2 + 40; G.enemies.push(...A.lone.filter(far)); A.lone = A.lone.filter((e) => !far(e)); }
  for (const a of A.m.values()) if (a.say && ++a.say.t > a.say.life) a.say = null;
  if (A.state === 'done') { if (p.atk) for (const a of A.m.values()) if (a.e && a.on && a.to === null && !a.o.safe && (a.x - p.x) * p.face > -10 && Math.abs(a.x - p.x) < 54 && Math.abs(a.y - p.y) < 50) loose(a); return; }   // (strike one that only talked, and he is a foe like any other)
  if (A.state !== 'wait') return;
  if (G.boss && G.boss.held) { const b = G.boss, near = Math.abs(p.x - b.x); if (!b.asleep || (p.x - b.x) * A.d > 10 || (p.atk && near < 90)) { unhold(); A.state = 'done'; A.back = A.T + 1800; (G.gins || []).forEach((g, i) => { g.t = A.gins[i] ?? g.t; }); return; } }   // (he has walked past him, or gone for him with nothing said: then it is a fight)
  if (!S.flat && (p.x - A.x) * A.d > 420) { A.d = -A.d; set(); }   // (he has come round to it from the other side)
  if (!p.onGround || Math.abs(p.x - A.x) > (S.near || 120) || Math.abs(p.y - A.y) > 26 || p.state === 'hurt' || p.state === 'flinch' || G.rite || G.cut || G.slide || G.lock || G.fade > 0.1 || (G.boss && !G.boss.dead && !G.boss.asleep)) return;
  if (G.enemies.some((e) => !e.dead && !e.dying && !e.asleep && e.awake !== false && Math.abs(e.x - p.x) < 220 && Math.abs(e.y - p.y) < 90)) return;   // what is after him comes first
  if (G.save.hp < G.save.hpMax * 0.4 && G.ents.some((e) => e.type === 'save')) return;   // (he is limping to the font: that first)
  if (wants()) play();
}
function loose(a) { if (!a.e || a.freed) return; a.on = false; a.freed = true; const e = a.e; e.x = a.x; e.y = a.y; e.state = e.anim = 'idle'; e.at = 0; e.awake = true; G.enemies.push(e); }

function play() {
  A.sign = G.banner && G.banner.text === G.room.name ? G.banner : null; A.state = 'play'; A.gins = (G.gins || []).map((g) => g.t); for (const g of G.gins || []) if (g.off && g.T) g.t = 0; A.rest = G.enemies; A.freed = []; G.enemies = []; G.foeShots = []; const Q = A.Q, cast = {}, east = A.d > 0; for (const a of A.m.values()) if (!a.prop) cast[a.k] = castOf(a);
  const up = A.S.cold ? 80 : 72, man = (q) => [() => (q() ? [q().x, A.y - up] : [A.x + A.d * 60, A.y - 60]), () => (q() ? [q().x - 13, A.y - 67, 26, 28] : null)];
  Object.assign(cast, { S: { ...STRAKER, lean: east ? A.S.lean ?? 0.62 : 1 - (A.S.lean ?? 0.62), at: () => [G.player.x, G.player.y - 62 + (A.low || 0)], head: () => (A.low ? null : STRAKER.head()) }, V: L.manCast(...man(() => Q.man), { lean: 0.5, ...(A.S.cold ? L.COLD : {}) }), V2: L.manCast(...man(() => Q.two), { lean: 0.5 }),
    H: { ...L.headCast(Q, () => { const [x, y] = headAt(), [mx, my] = L.mouthOf(x, y, !east); return [mx - A.d * 4, my - 26 - (A.S.high || 0)]; }), side: east ? 'left' : 'right' }, G: { ...L.GRIBB, at: () => (A.lamp ? [A.lamp.x, A.y - 84] : [A.x + A.d * 150, A.y - 60]) } });
  film(flat(A.S.script(kit())), { duck: A.S.duck ?? 0.34, quick: true, solid: true, tick, cast, end: done, passed: settle, camera: (C) => { const bw = (C.bars * 16) / G.view.k, band = G.wh - 2 * bw, big = Q.head > 0.4 && C.last === 'H' && band < 280; return [A.x + A.d * A.mid, big ? headAt()[1] + 76 + band : A.y + 46 - lifted(band), 0.05]; } });
}
// a lord taller than the view: it stands as high as it may with the floor still in it, and there it stays, whoever is speaking
const lifted = (band) => { let up = 0; for (const a of A.m.values()) if (a.lord) up = Math.max(up, Math.min(topOf(a) + 46 - band, topOf(a) > 310 ? 42 : 37)); return up; };
const flat = (l) => l.flatMap((q) => (!q ? [] : Array.isArray(q) && (Array.isArray(q[0]) || !q.length) ? flat(q) : [q]));   // (a step of the kit's may be two or three)
const tallOf = (a) => a.o.tall || (a.lord && a.lord.tall) || 64, topOf = (a) => (a.o.side ? a.o.top || 0 : tallOf(a) + 34);   // (side: his slip hangs beside his mouth, for one whose head is near the top of the view; top: how much of him is to be seen)
function castOf(a) { const o = a.o; if (a.lord) { const C = CAST[o.as || a.lord.area] || {}, T = tallOf(a), w = o.wide || 34, at = () => { const b = bodyOf(a) || a.lord; return [b.x + (o.dx || 0) * (b.face || 1), b.y - T]; }; return { ...C, ...(o.name ? { name: o.name } : {}), ...(o.lean === undefined ? {} : { lean: o.lean }), at, ...(o.side ? { side: o.side } : { head: () => { const [x, y] = at(); return [x - w / 2, y + 2, w, w]; } }) }; } const C = CAST[o.as || o.f] || (o.foe ? foeVoice(o.foe) : {}), tall = o.tall || C.tall || (a.e && a.e.fam ? 58 : 64); return { ...C, ...(o.name ? { name: o.name } : {}), ...(o.voice ? { voice: o.voice } : {}), at: () => [a.x, a.y - tall], head: () => (a.on || a.ent ? [a.x - 11, a.y - tall + 3, 22, 24] : null), jaw: (k) => { if (a.e && k > 5) a.nod = 3; } }; }
// passed over with MENU: everyone is where the scene would have left him, and as it would have left him; those who were going are let go
function settle() { for (const a of A.m.values()) { if (a.fall) { a.y = a.fall.y; a.fall = null; } if (a.to !== null && !a.gone) { a.x = a.to; a.to = null; if (a.end) a.face = a.end; if (a.clip === 'walk' || a.clip === a.gait) setClip(a, a.then); } if (a.once === 'hold') { a.once = null; a.still = a.lie = true; } } }
// (the room's machines stand still in a film: what comes and goes, a jet or a floor's stakes, is put away for it and given its turn back after)
function done() {
  if (!A || A.state !== 'play') return; A.state = 'done'; A.back = A.T + 1800; if (A.sign && !G.banner) { G.banner = A.sign; G.banner.t = 0; } G.player.pose = null; A.burn = 0; const Q = A.Q, s = G.save, p = G.player; for (const m of [Q.man, Q.two]) if (m) m.dead = true; Q.big = 0; Q.tear = 0; for (const a of A.m.values()) { a.said = false; a.greeted = true; if (a.ent) a.ent.met = true; if (a.lord) lordRest(a); }
  G.enemies = [...A.rest, ...G.enemies]; A.rest = []; for (const k of A.freed) loose(A.m.get(k)); if (A.freed.length) G.graceT = Math.max(G.graceT || 0, G.tick + 60); for (const q of A.off) { q.e = null; q.armed = false; q.wait = 0; } G.slots.push(...A.off); A.off = [];
  (s.loreSeen = s.loreSeen || {})['sc_' + A.S.id] = 1; if (lordly(A.S) && G.boss) { G.boss.loreWake = true; s.loreSeen['boss_' + G.boss.area] = 1; }   // (he has said more than enough: not his line on waking as well)
  if (A.S.give) A.S.give(s, { found, grant }); if (TRY === A.S) TRY = null; A.wake = A.T + (A.S.breath || 40); if (!lordly(A.S)) unhold(); p.safe = [p.x, p.y]; storeSave();
}
const headAt = () => { const x = A.x + A.d * (A.Q.at ?? 26); return [A.d > 0 ? x : x - L.HEADW, A.y - 262]; };

// ---------------------------------------------------------------- what a script is written with
function kit() {
  const d = A.d, Q = A.Q, at = (dx) => A.x + d * dx, who = (k) => A.m.get(k), run = (fn) => ['do', fn], toHim = d > 0;
  const act = (k, clip, o = {}) => { const q = who(k); if (!q) return; if (q.lord) { lordAct(q, clip); q.stay = o.hold || o.loop ? 1 : 0; return; } q.said = false; q.still = false; q.t = 0; q.clip = clip; if (o.then) q.then = o.then; q.once = o.loop ? null : o.hold ? 'hold' : 'back'; if (o.loop) q.then = clip; if (o.sound) sfx(o.sound); };
  const man = (key, clip, o) => { const m = Q[key]; if (m) L.as(m, clip, o.away ? !toHim : toHim); };
  const lines = (sayer, key) => (text, as = 'talk', o = {}) => ['say', sayer, text, { ...o, on: () => man(key, as, o), off: () => { if (o.then !== as) man(key, o.then || 'idle', o); } }];
  return {
    d, at, who, run, Q, save: G.save, seen, wait: (n, still) => ['wait', n, still],
    S: (text, o) => ['say', 'S', text, o], g: (text, o) => ['say', 'G', text, o],
    V: lines('V', 'man'), V2: lines('V2', 'two'),                                                                     // Velscour by the wrong lens (a clip of his), and by a cracked one
    H: (text, mood = 'calm', o = {}) => ['say', 'H', text, { ...o, on: () => { Q.mood = mood; if (o.loud) L.ring(Q, o.loud); } }],   // and by the right one
    // a line by one who stands there. as: the clip it is said in; o.then: what is gone back to; o.keep: a clip that is not to be said over and over
    by: (k) => (text, as, o = {}) => ['say', k, text, { ...o, ...(o.lean === undefined ? {} : { lean: toHim ? o.lean : 1 - o.lean }), on: () => { const q = who(k); if (!q || q.ent) return; if (q.lord) { if (as) act(k, as, o); return; } const c = as || (q.e ? null : 'talk'); if (o.then) q.then = o.then; if (c) { act(k, c, { then: q.then, sound: o.sound }); q.said = !o.keep && !q.e; } }, off: () => { const q = who(k); if (q) q.said = false; } }],
    // the machine, and what it throws
    lamp: (dx, look) => run(() => { A.lamp = lampAt(dx, look); }), slide: () => run(() => { L.chunk(); if (A.lamp) A.lamp.next = 14; }), jolt: (n = 16) => run(() => { if (A.lamp) A.lamp.jolt = n; sfx('clang'); }), burn: (on = 1) => run(() => { A.burn = on; }),
    man: (dx, clip = 'idle', o = {}) => [run(() => { if (A.S.cold) sfx('orbChime'); else { L.wake(); Q.flare = 1; } const m = (Q.man = L.man(clip, o.away ? !toHim : toHim)); m.cold = A.S.cold; m.x = at(dx); m.in = 0; }), ['till', () => !Q.man || Q.man.in >= 1, 60]],
    two: (dx, clip = 'idle') => run(() => { L.crackle(3); const m = (Q.two = L.man(clip, toHim)); m.x = at(dx); m.in = 0; }),
    go: (dx, clip = 'idle', o = {}) => [run(() => { if (Q.man) L.goTo(Q.man, at(dx), clip, o.away ? !toHim : toHim); }), ...(o.on ? [] : [['till', () => !Q.man || Q.man.to === null, 260]])],
    pose: (clip, o = {}) => run(() => man('man', clip, o)), pose2: (clip, o = {}) => run(() => man('two', clip, o)), knock: (n) => run(() => { if (Q.man) Q.man.shake = n; if (n) L.crackle(3); }),
    head: (dx = 26, mood = 'calm') => [run(() => { L.wakeBig(); Object.assign(Q, { at: dx, big: 1, shut: 0, tear: 0, melt: 0, meltT: 0, lum: 0, head: 1, mood, flare: 1, man: null }); }), ['till', () => Q.lum >= 1, 60]],
    mood: (m) => run(() => { Q.mood = m; }), melt: (n) => run(() => { Q.meltT = n; }), tear: (n) => run(() => { Q.tear = n; if (n) L.crackle(4); }),
    out: () => [run(() => { if (A.S.cold) sfx('orbChime'); else L.die(); for (const m of [Q.man, Q.two]) if (m) m.dead = true; Q.big = 0; }), ['till', () => !Q.man && Q.head <= 0, 40]],
    // those who stand there
    act: (k, clip, o) => run(() => act(k, clip, o)), rest: (k, clip) => run(() => { const q = who(k); if (q && q.lord) lordRest(q); else if (q) { q.once = null; q.still = false; q.then = clip; setClip(q, clip); } }),
    show: (k, o = {}) => run(() => { const q = who(k); if (!q) return; q.on = true; if (o.at !== undefined) q.x = at(o.at); if (o.face) q.face = d * o.face; if (o.clip) { q.then = o.clip; setClip(q, o.clip); } if (o.drop) { q.fall = { y: q.y, v: 0, sound: o.sound || 'thud' }; q.y -= o.drop; } }),
    ice: (clip, t) => run(() => { const m = Q.man; if (m) { m.c = m.then = clip; m.t = t; m.ice = t; } }), thaw: () => run(() => { if (Q.man) Q.man.ice = 0; }), seat: (on = 1) => run(() => { A.seat = on; }), cap: (on = 1) => run(() => { A.cap = on; }), gust: (v = 0.3) => run(() => { A.blow = v ? 300 : Math.min(A.blow || 0, 60); if (v) voice.noise(1.6, v, 500, 900, 1.2, 'bandpass'); }),   // (ice: he is held at one picture of a clip; seat: his chair is sent with him; cap: it is still on the lens; gust: the wind, and the rain it brings in; gust(0): it drops)
    // Straker knocked flat (n: how long he lies there), and up again
    down: (n = 60) => [run(() => { G.player.pose = { anim: 'hurt', t: 0 }; }), ['wait', 7, 1], run(() => { G.player.pose = { anim: 'deathLand', t: 0 }; sfx('thud'); G.shake = Math.max(G.shake, 4); A.low = 40; if (A.drops) for (const [dx, y] of [[-9, 11], [3, 9], [15, 7], [30, 1]]) A.drops.push({ x: G.player.x + d * dx, y: A.y - y, vx: -d, k: dx & 1, t: 0, lies: 1, down: 1 }); }), ['wait', n]], up: () => [run(() => { A.low = 0; G.player.pose = { anim: 'crouch', t: 0 }; }), ['wait', 12, 1], run(() => { G.player.pose = { anim: 'crouchOut', t: 0 }; }), ['wait', 4, 1], run(() => { G.player.pose = null; })],
    spray: (n = 15) => run(() => { const [x, y] = headAt(), [mx, my] = L.mouthOf(x, y, d < 0); A.drops = calm?.matches ? [] : Array.from({ length: n }, (_, i) => { const f = (k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }; return { x: mx - d * (4 + f(1) * 26), y: my - 12 + f(2) * 22, vx: -d * (2.2 + f(3) * 4.4), vy: -2 + f(4) * 2.6, k: i % 3, t: 0, lies: i % 3 === 1 }; }); }),   // (what he sneezes: red light, in drops; a few of them lie where they fell)
    shiver: (k, n = 12) => run(() => { const q = who(k), b = q && q.lord && bodyOf(q); if (b) { q.sx = q.sx ?? b.x; q.shiver = n; } }),   // (a lord, shaking where he stands)
    fore: (on = 1) => run(() => { A.fore = on; }), sit: (on = 1) => run(() => { A.low = on ? 8 : 0; G.player.pose = on ? { anim: 'crouch', t: 0, up: 9 } : null; }),   // (on a low stool, behind a table laid in front of him)
    sink: (k, n, v = 0.1) => run(() => { const q = who(k); if (q) q.sink = { y: q.y + n, v }; }), topple: () => run(() => { const p = G.player, e = G.ents.find((q) => q.type === 'candle' && !q.broken && Math.abs(q.x - p.x) < 40 && Math.abs(q.y - p.y) < 20); if (e) breakCandle(e); else sfx('candle'); }),   // (sink: let down by n px, v a tick; topple: the candle at his elbow goes over)
    hide: (...ks) => run(() => { for (const k of ks) { const q = who(k); if (q) q.on = false; } }), turn: (k, f = -1) => run(() => { const q = who(k); if (q) q.face = d * f; }), swap: (k, prop) => run(() => { const q = who(k); if (q) { q.prop = prop; q.set = true; } }), pics: (k, list, per = 8) => run(() => { const q = who(k); if (q) Object.assign(q, { pics: list, per, set: false, prop: list[0] }); }),
    // one goes to dx: pace (1: a stroll), face when there, then: what is done there; on: the talk goes on meanwhile; gone: out of it on arriving; back: goes backwards
    walk: (k, dx, o = {}) => [run(() => { const q = who(k); if (!q) return; q.on = true; q.once = null; q.still = q.said = false; Object.assign(q, { to: at(dx), pace: o.pace || 1, v: o.v, gait: o.gait, back: o.back, end: d * (o.face || -1), gone: o.gone, then: o.then || 'idle' }); }), ...(o.on ? [] : [['till', () => !who(k) || who(k).to === null, o.most || 420]])],   // (a thing may be walked too: it is drawn along)
    loose: (...ks) => run(() => { A.freed.push(...ks); }),
    // Straker, the view and the room
    face: (f = 1) => run(() => { G.player.face = d * f; }), step: (dx) => ['walk', at(dx)], strike: () => ['till', (C, t) => { if (t > 1 && t < 5) force({ attack: true }); return t > 8 && !G.player.atk; }, 50], view: (m) => run(() => { A.mid = m; }), shake: (n = 4) => run(() => { G.shake = Math.max(G.shake, n); }),
    sound: (n) => run(() => sfx(n)), tone: (...v) => run(() => voice.tone(...v)), noise: (...v) => run(() => voice.noise(...v)),
    start: (n = 14) => [['walk', at(A.S.man ?? -56)], run(() => { G.player.face = d; }), ['wait', n]],
  };
}

// ---------------------------------------------------------------- drawn: behind him, before the room's props are done with (src/main.js)
export function drawCastle(w, cx, cy) {
  if (!A) return; const Q = A.Q, M = A.lamp, [hx, hy] = headAt(), lx = M ? M.x + M.look * 27 - cx : 0, ly = A.y - 44 - cy;
  if (A.dim > 0.06) { w.globalAlpha = Math.round(A.dim * 8) / 8 * 0.42 * (A.S.dim ?? 1); w.fillStyle = '#04030c'; w.fillRect(0, 0, G.ww, G.wh); w.globalAlpha = 1; }   // the room a shade down, so that he is seen
  if (M && Q.rays > 0.1) { if (Q.head > 0 && !Q.shut) headRay(w, hx - cx, hy - cy, lx, ly, Q.rays); else for (const m of [Q.man, Q.two]) if (m && !m.dead) L.manRay(w, m.x - cx, A.y - cy, lx, ly); }
  if (Q.head > 0) L.drawHead(w, Q, hx - cx, hy - cy, A.d < 0); const props = need('sceneprops');
  if (A.seat && Q.man && props) { const m = Q.man; w.globalAlpha = Math.round((m.dead ? 1 - m.out : m.in) * 8) / 8; draw(w, 'sceneprops', 'redchair', m.x - cx, A.y - cy, !!m.flip); w.globalAlpha = 1; }
  for (const m of [Q.two, Q.man]) if (m) L.drawMan(w, m, m.x - cx, A.y - cy); if (Q.man && Q.man.ice && Q.man.c === 'stamp' && props) draw(w, 'sceneprops', 'rime', Q.man.x - cx, A.y - cy, !!Q.man.flip); if (M && props) draw(w, 'sceneprops', M.next > 0 ? 'm_next' : A.cap ? (A.cap > 1 ? 'm_bare' : 'm_cap') : M.lit ? 'm_on' : 'm_off', M.x - cx + (M.jolt ? Math.round(Math.sin(M.jolt * 1.9) * 2) : 0), A.y - cy, M.look < 0);
  const foes = [], all = [...A.m.values()].filter((a) => a.on && !a.ent && !a.lord);
  if (props) for (const a of all) if (a.prop && !a.o.front) { if (a.o.glass) glass(w, a, cx, cy); else draw(w, 'sceneprops', a.prop, a.x - cx, a.y - cy, flipOf(a)); }
  for (const a of all) { if (a.e) { foes.push(a); continue; } if (!a.o.f || !need(FOLK[a.o.f])) continue; const c = folkClip(a); if (!c) continue; let t = c.loop && !a.once ? a.t % lenOf(c) : Math.min(a.t, lenOf(c) - 1), i = 0; while (i < c.dur.length - 1 && t >= c.dur[i]) t -= c.dur[i++]; draw(w, FOLK[a.o.f], c.frames[i], a.x - cx, a.y - cy, a.face < 0); }
  const rest = A.state === 'play' ? A.rest || [] : [];   // (the room's others, further off, hold still till it is over)
  if (foes.length || rest.length) { const q = G.enemies, s = G.foeShots; G.enemies = [...rest, ...foes.map((a) => { a.e.y = a.y - (a.nod > 0 ? 1 : 0); return a.e; })]; G.foeShots = []; drawEnemies(w, cx, cy); G.enemies = q; G.foeShots = s; for (const a of foes) a.e.y = a.y; }
  if (props) for (const a of all) if (a.prop && a.o.front) { const b = a.o.with && A.m.get(a.o.with); if (b) draw(w, 'sceneprops', a.prop, b.x - cx, b.y - (b.nod > 0 ? 1 : 0) - cy, b.face < 0); else draw(w, 'sceneprops', a.prop, a.x - cx, a.y - cy, flipOf(a)); }
  if (A.blow > 0 && !calm?.matches) rain(w, cy);
}
// before him (src/main.js, as soon as he is drawn): the table that he has gone round behind (K.fore), till he is out from behind it; and what has been sneezed, in the air and where it came down
export function drawCastleFront(w, cx, cy) {
  if (!A) return; if (A.fore) { const p = G.player; let by = false; if (need('sceneprops')) for (const a of A.m.values()) if (a.on && a.prop && a.o.front && !a.o.with) { draw(w, 'sceneprops', a.prop, a.x - cx, a.y - cy, flipOf(a)); if (Math.abs(p.x - a.x) < 72) by = true; } if (A.state === 'done' && !by) A.fore = 0; }
  if (A.drops) for (const q of A.drops) { const x = Math.round(q.x - cx), y = Math.round(q.y - cy), s = Math.sign(q.vx), [a, b, c] = SPIT; if (!q.down) { w.fillStyle = b; w.fillRect(x - 1, y - 1, 3, 2 + (q.k & 1)); w.fillStyle = a; w.fillRect(x, y - 1, 1 + (q.k > 1), 1); w.fillStyle = c; w.fillRect(x - s * 3, y - (q.vy > 0 ? 2 : 0), 2, 1); } else { w.fillStyle = b; w.fillRect(x - 2 - (q.k & 1), y, 5 + q.k, 1); w.fillStyle = a; w.fillRect(x - 1, y - 1, 2, 1); } }
}
// what a gust brings in through a broken wall: strokes of rain, nearly level, from the machine's side toward him
const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'), WET = ['#38467c', '#4f6094', '#94b8f2'], SPIT = ['#ff9a86', '#e0344c', '#7a1124'];
function rain(w, cy) {
  const n = Math.min(26, A.blow >> 1, 4 + A.blew), go = A.lamp ? Math.sign(A.lamp.look) : 1, foot = A.y - cy;
  for (let i = 0; i < n; i++) { const k = i % 3, v = 9 + k * 2, W = G.ww + 80, q = (i * 137 + A.T * v) % W, x = Math.round(go > 0 ? q - 40 : G.ww + 40 - q), y = Math.round(foot - 150 + ((i * 61) % 118) + q * 0.09); if (y > foot - 3) continue; w.fillStyle = WET[k]; w.fillRect(x, y, 4 + k, 1); w.fillRect(x + go * (4 + k), y + 1, 4 + k, 1); }
}
// a word from one who has stayed: over everything, where the folk's own words are drawn (src/main.js)
export function drawCastleTalk(w, cx, cy) { if (A && !G.cine) for (const a of A.m.values()) if (a.say) balloon(w, a, cx, cy); }
// a standing glass, and whoever is before it, in it
function glass(w, a, cx, cy) {
  const x = Math.round(a.x - cx), y = Math.round(a.y - cy); draw(w, 'sceneprops', a.prop, x, y, false); if (a.prop !== 'glass') return;
  w.save(); w.beginPath(); w.rect(x - 15, y - 84, 30, 74); w.clip(); w.globalAlpha = 0.5; const p = G.player;
  for (const b of A.m.values()) { if (!b.on || !b.o.f || Math.abs(b.x - a.x) > 150 || !need(FOLK[b.o.f])) continue; const c = folkClip(b); if (!c) continue; let t = c.loop && !b.once ? b.t % lenOf(c) : Math.min(b.t, lenOf(c) - 1), i = 0; while (i < c.dur.length - 1 && t >= c.dur[i]) t -= c.dur[i++]; draw(w, FOLK[b.o.f], c.frames[i], x + Math.round((b.x - a.x) * 0.3), y - 9, b.face > 0); }
  w.restore(); draw(w, 'sceneprops', 'glass_on', x, y, false);
}
// the right lens's light: from the machine's eye, opening on the whole of his face
function headRay(w, x, y, lx, ly, k) {
  const near = lx < x + L.HEADW / 2 ? x + 30 : x + L.HEADW - 30, a = Math.min(lx, near), b = Math.max(lx, near), lv = Math.round(k * 2.4); if (b - a < 6 || lv < 1) return;
  for (let q = Math.max(0, a); q < Math.min(G.ww, b); q += 2) { const t = Math.abs(q - lx) / (b - a), y0 = ly - 3 + (y + 27 - ly) * t, y1 = ly + 3 + (y + 243 - ly) * t; veil(w, Math.round(q), Math.round(y0), 2, Math.max(1, Math.round(y1 - y0)), '#7a1124', lv); }
}
export const castleState = () => A;   // (for the tools)
