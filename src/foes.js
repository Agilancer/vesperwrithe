import { attackCue, familySound, attackSound, hurtSound, deathSound } from './gameSounds.js';
import {respond,defend,drawResponse,reactionPose} from './bosses/responses.js';
import {traceStrike,drawTraces,drawWake,sampleWake} from './attack-art.js';
// Every foe that is not one of the risen dead, and every boss: families of kinds in src/foes/<family>.js (atlas
// foe_<family>, painted by tools/art/foes/<family>.mjs) and one boss per area in src/bosses/<area>.js (atlas
// boss_<area>, painted by tools/art/bosses/<area>.mjs). This core spawns them, scales them with depth, takes their
// hits, deals their blows, flies their missiles and draws them. A family module adds only how its kinds behave.
//
// FAMILY MODULE (src/foes/<family>.js):
//   export default {
//     id: 'bones', name: 'The Bone Host',            // its atlas is 'foe_' + id unless `atlas` is given
//     kinds: { bonesoldier: { name, areas: ['cloister', ...], hp, atk, def, xp, gold: [lo, hi], w, h, spawn, ... } },
//     init(e, F)                  once, when it appears (states, timers)
//     think(e, F)                 every tick it is alive, awake and not reeling from a blow
//     draw(ctx, e, sx, sy, F)     optional: the default draws e.anim of its kind (F.drawAnim)
//     die(e, F)                   optional: return true to stay and play out a death (set e.anim) until F.gone(e)
//   }
// A kind: unique id across every family. Stats are for depth 0 (the cloister; a Gravewalker there is hp 14, atk 7,
// xp 6); the core multiplies hp by (1 + 0.55 lv), atk by (1 + 0.24 lv), xp by (1 + 0.7 lv), gold by (1 + 0.4 lv),
// lv being the depth of the room it appears in (0 cloister .. 17 the spire; road and hall are 0).
//   w, h      half width and height of its body box, feet (or the bottom of a flier) at e.y
//   fly       true: no gravity (it moves itself);  ghost: true: walls do not stop it
//   spawn     'edge' walks in from beyond the screen along the floor | 'air' flies in from beyond the screen |
//             'wave' crosses the screen at his height in a wave (and keeps coming) | 'ceiling' hangs from the vault
//             above him until it drops | 'earth' claws up out of the ground (only where the ground is earth) |
//             'place' set in the room by the castle builder, never by a spawn zone
//   weak / resist   blow classes ('slash','crush','heavy','thrust','stab','whip','throw','shoot') and spell elements
//             ('fire','ice','storm','holy','dark','blood','wind','earth'): 1.5x / 0.5x.  immune: the same, 0x
//   armour    true: not knocked back by blows (it still flashes);  touch: contact damage as a fraction of atk (0.6)
//   rare      0..1 how seldom a zone picks it (default 0)
//   flame     it is alight: { at: [[dx, dy, spread?], ...], rate, embers, size, cap, anchor, smoulder } (src/flames.js)
// THE CHOREOGRAPHY LAYER (also on F, for every family, and used by the risen dead in src/enemies.js):
//   claimToken(e, cost, ttl, kind) / releaseToken(e)   at most two melee and two ranged attackers at once (three in an
//             ambush); engage(e, anim) is the gate a drill's play() asks before it starts a blow
//   separate(e, min) / nudge(e, dx)   soft spacing on one floor (done for every ground foe each tick); flankSide(e)
//   navStep(e, dx, o)   a step that hops a low ledge (<= 34 px), jumps a short gap, or drops to him when he is below
//   weave(e, lo, hi)    footsies while it waits on its cooldown: creep, shield-march, backstep hop (by style(e))
//   hopBack(e) / vault(e, tx) / lunge(e, sp, n, o) / disengage(e)   manoeuvres (e.mv): the core flies them, the family's
//             think waits until it lands
//   telegraph(e, 'glint' | 'heavy' | 'rune', ticks, o)   tells: a held windup with a glint at the weapon, a crimson-gold
//             flash with a dust ring and a low note, a ground rune (rune(x, y, ticks, o) on its own). Every blow whose
//             animation marks its live frames gets the held windup by itself (heavy ones the crimson tell)
//   leadAim(x, y, speed, lead, up)   a missile's velocity that leads his run;  afterimage(e, tint) / trail(e, ticks, tint)
//   act(e, as, o)       a blow of a clip it has, flown by the core another way: a rush in, a leap down on him, a second beat
//             held back, a low one to be jumped, a charge that ends dazed at a wall (o below, at act). Its boxes are the clip's own
//   feint(e, then) / guardUp(e, n, then) / leapOver(e, then) / swoop(e, o) / comeback(e, o) / mortar(e, o) / pincer(e)   ready-made
//             turns of a line or two: a false start and a hop away; a guard that answers the blow it turns; over his head and struck
//             from behind; a dive that sticks in the floor; a thrown thing that comes back; a fall on the place he will be; a partner sent round
//   pressed(e)   he is upon it and it has not struck yet: a kind asks it before a howl, a feint or a long crouch
//   by itself, for every kind (FAIR, below): no blow lands sooner than 18 ticks after it left its liberty; nothing that reels,
//             lands, turns or falls hurts to touch; its rests vary by a third and are cut short when he turns his back or drinks;
//             idle near him it paces (pace: closer, away, a step in and out); a man who runs at one that has not struck yet meets its
//             first blow, begun in time and not broken by light blows (heavy ones, and what it is weak to, still break it);
//             a kind with one blow gets a rush and a second beat of it, a flier a dive; any kind may name its own set in one line
//             of its stats: turns: { far: ['charge', 'leap'], near: ['feint', 'twice', 'low'], air: ['swoop'] } (TURN has them all)
//   hit streaks: three quick unblocked blows and a light foe hops clear, an armoured one sweeps round in hyper-armour
//     (only with a sweeping clip of its own: one without shrugs them off and brings its own next blow early)
// Art meta: ART.atlases[atlas].kinds[kind][anim] = { frames: [...], dur: n | [...], loop } (as the risen dead's).
import { drawnBy } from './davy.js';
import { masked } from './fairwork.js';
import { G, storeSave, WEAPONS, HARD, depthOf, toughness, rnd, irnd, clamp, overlap, pickOf } from './state.js';
import { ART, draw, animAt, animLen, twoTone, need, strideOf } from './assets.js';
import { stepTolls, drawTolls, tollOut } from './toll.js';   // what a bell sends out
import { reeling, shakeBlow, shakeSlip, staggerTick, reelBite, drawStagger } from './stagger.js';   // what does not flinch, broken
import { afflictTick, afflictMult, armourGone, struck, heldTint, HELD_TONES } from './afflict.js';
import { TILE, T as TT, deckHead } from './rooms.js';
import { floorAt, wallAt, solid, treadDy, sleeping } from './world.js';
import { hbox, attackBox, atkPower, hurtPlayer, slipped, sureBlow, gainXp, figureOf, drawShade } from './player.js';
import { spawnFx, number, impact, debris, blood, scatter, dismember, prepareDeath } from './fx.js';
import { fluidOf } from './blood.js';
import { alternate } from './bosses/selection.js';
import { sfx } from './audio.js';
import { stat, gift, loot, onKill, teach } from './magic.js';
import { label } from './input.js';
import { film, STRAKER } from './cine.js';
import { balloon } from './folk.js';
import { FAMILIES, KINDS } from './foes/index.js';
import { BOSSES } from './bosses/index.js';
import { slabCatch } from './spellfx.js';
import { burnFoe, burstFoe, stepFlames, drawFlames } from './flames.js';
import { wearCloth, drawCloth } from './foecloth.js';
import { codexKill, bossSays, bossFalls } from './lore.js';
import { veilTick, unveil, unseen } from './veil.js';   // who is in the glass before he is in the room

export { KINDS, BOSSES };
export const famOf = (e) => (e.boss ? BOSSES[e.area] : FAMILIES[e.fam]);
export const atlasOf = (fam) => fam.atlas || (fam.boss ? 'boss_' + fam.area : 'foe_' + fam.id);
const kindOf = (e) => (e.boss ? BOSSES[e.area] : KINDS[e.kind]);
// a kind's numbers at a depth
const scaled = new Map();
export function fst(e) {
  const k = (e.boss ? '!' + e.area : e.kind) + ':' + (e.lv || 0) + (G.night ? G.night.key : ''); let st = scaled.get(k); if (st) return st; const b = kindOf(e), lv = e.lv || 0, hb = e.boss ? 0.6 : 0.5;
  st = { ...b, hp: e.boss ? Math.round(b.hp * (1 + hb * lv)) : (b.named ? Math.round(b.hp * (1 + hb * lv)) : toughness(b.hp * (1 + hb * lv), lv)), atk: Math.round(b.atk * (1 + 0.24 * lv) * (e.boss ? 1 : HARD.atk) * depthOf(lv)), xp: Math.round((b.xp || 5) * (1 + 0.7 * lv) * (e.boss ? 1 : HARD.xp)), gold: (b.gold || [0, 3]).map((g) => Math.round(g * (1 + 0.4 * lv))), w: b.w || 8, h: b.h || 40 };
  if (G.night) { st.hp = Math.round(st.hp * G.night.life(lv)); if (!e.boss) st.xp = G.night.xp(b.xp || 5, lv); }   // (a second night: src/night.js)
  scaled.set(k, st); return st;
}
// where it can be struck (blade, spell, familiar, art): e.box, or the box of its stats. Where it hurts to touch is the same,
// unless its kind keeps another (e.tbox: a head that leans far out is there to be struck, not to be walked into)
export const statBox = (e) => { const st = fst(e); return [e.x - st.w, e.y - st.h, st.w * 2, st.h]; };
export const box = (e) => e.box || statBox(e);

// ---------------------------------------------------------------- the helpers a family works with
export const F = {
  lordFalls: (e) => bossFalls(e),   // a lord's last words (src/lore.js BOSS_LINES: fall), said from his module's die
  toll: (e, x, y, kind, R) => tollOut(x, y, kind, R, e),   // a bell's ring, red or gold (src/toll.js)
  teach, label,   // told once a journey, with the button's own name (src/magic.js, src/input.js)
  film: (...a) => film(...a), get STRAKER() { return STRAKER; }, balloon: (...a) => balloon(...a),   // a foe with something to say: a scene (src/cine.js), or a word over his head (src/folk.js)
  // what he is doing, for a foe that copies him or sets a thing in his way: how he stands (the clip, its frame) and a man drawn so; his body, his blow and what it is worth.
  // lands(id, box): a blow of his on a thing a foe has stood in the room, once a swing (a heavy one counts two) and once a shot. smite: a blow of his strength on a foe, his or not, struck by something else (src/enemies.js)
  figure: () => figureOf(G.player), shade: (...a) => drawShade(...a), hbox: () => hbox(G.player), smite: (...a) => smiteFn(...a), power: () => atkPower(), boxOf: (e) => box(e),
  lands(id, b) { const p = G.player, a = attackBox(p); if (a && p.atk && !p.atk.hits.has(id) && overlap(a, b)) { p.atk.hits.add(id); return p.atk.cls === 'heavy' ? 2 : 1; }
    for (const s of G.shots || []) { if (s.dead || !s.hits || s.hits.has(id)) continue; const r = s.r || 5, l = s.long || 0; if (overlap([s.x - r - l, s.y - r, r * 2 + l * 2, r * 2], b)) { s.hits.add(id); if (s.once) s.dead = true; return 1; } } return 0; },
  G, storeSave, TILE, rnd, irnd, clamp, pickOf, overlap, floorAt, wallAt, solid, sfx: name => familySound(activeFoe, name), spawnFx, debris, blood, number,
  fluid: e => fluidOf(e,alternate),
  scatter: (e,b = box(e)) => scatter(b, Math.sign(e.x-G.player.x) || 1, fluidOf(e,alternate)),
  get p() { return aim(); },   // (whom it is after: him, or, in the dark of the mines, a light on the wall: src/davy.js)
  atkBox: () => attackBox(G.player),   // core: where his blade is this tick ([x, y, w, h] or null), for things a boss sets in its arena that he can break
  st: (e) => fst(e),
  dx: (e) => aim(e).x - e.x - (activeFoe === e ? leadOf(e) : 0), dy: (e) => aim(e).y - e.y,
  dist: (e) => Math.hypot(aim(e).x - e.x, aim(e).y - e.y),
  face: (e) => { const d = aim(e).x - e.x; if (Math.abs(d) > 2) e.face = Math.sign(d); },
  // does it know he is there: near and roughly level, or on his screen; forgotten when he is far gone. Every family's
  // wake test is this one, so a foe called up by a scenario (e.scen) is awake from its first tick and stays so while he lives
  aware(e) {
    if (G.player.dead) return (e.aw = false);
    if (e.scen) return (e.aw = true); if (G.room.drawn && !e.boss) return (e.aw = drawnBy(e)); if (G.room.ball && !e.boss && masked()) { e.softT = Math.max(e.softT || 0, G.tick + 5); return (e.aw = false); }
    const d = F.dist(e); if (e.aw) { if (d > 460) e.aw = false; return e.aw; }
    if ((d < 240 && Math.abs(F.dy(e)) < 110) || F.seen(e, -24)) e.aw = true; return e.aw;
  },
  seen: (e, m = 0) => e.x > G.cam.x - m && e.x < G.cam.x + G.ww + m && e.y > G.cam.y - m && e.y - (e.fam ? fst(e).h : 40) < G.cam.y + G.wh + m,
  // animation: set (restarts only when it changes), the frame index, finished?
  anim: (e, name, restart = false) => { if (e.anim !== name || restart) { e.anim = name; e.at = 0; } },
  an: (e) => { const A = ART.atlases[e.atlas]; return A && A.kinds && A.kinds[e.kind] && A.kinds[e.kind][e.anim]; },
  displayFrame(e) {
    const clips=ART.atlases[e.atlas]?.kinds?.[e.kind];
    const pose=clips&&e.counterArt&&reactionPose(e,e.anim,clips,F,activeFoe===e?1:0);
    if(!pose)return;
    const track=clips[pose.name];
    return {track,i:animAt(track,pose.tick)[0],tick:pose.tick}
  },
  frame: (e) => { const an = F.an(e); return an ? animAt(an, (e.byWay && walkT(e, an, e.anim)) ?? e.at)[0] : 0; },
  done: (e) => { const an = F.an(e); return !an || e.at >= animLen(an); },
  len: (e, name) => { const A = ART.atlases[e.atlas], an = A && A.kinds && A.kinds[e.kind] && A.kinds[e.kind][name]; return an ? animLen(an) : 30; },
  // ground: walk a step if the way is clear (no wall, and ground ahead unless it may drop); true if it moved
  walk(e, sp, mayDrop = false) { if (e.sworn === 'q') { sp *= 1.25; const an = F.an(e); if (an && an.loop && !(G.tick & 3)) e.at++; } const k = F.step(e, e.face * sp, mayDrop); return k === 0; },
  // one step along the ground by dx: 0 it moved, 1 a wall (or the room's end), 2 the ground ends. Footing for every
  // family: a kerb or a step of one tile is walked up, a bank of two rows is walked down, and a wide body is tested at
  // its middle, so nothing hangs on a root, a tread or the lip of a slope. Only a wall over 20 px or a real drop stops it.
  // A foe walking at him that meets a ledge it can climb, a gap it can clear or the drop down to him takes it (navStep)
  step(e, dx, mayDrop = false) { const b = passBody(e, dx); if (b !== null) return b; const r = stepRaw(e, dx, mayDrop); return r && pursuing(e, dx) && nav(e, dx, r) === 0 ? 0 : r; },
  // a jump: up, and along by its own vx while airborne (fall() moves it)
  jump: (e, vy, vx = 0) => { e.leapA = e.anim; e.leapAt = e.at; e.vy = -vy; e.vx = vx; e.ground = false; },
  // the air: steer toward (tx, ty) at accel a, speed capped at m (ghosts pass walls; others slide along them)
  fly(e, tx, ty, a = 0.08, m = 1.6) {
    const d = Math.hypot(tx - e.x, ty - e.y) || 1; e.vx = clamp(e.vx + ((tx - e.x) / d) * a, -m, m); e.vy = clamp(e.vy + ((ty - e.y) / d) * a, -m, m); F.move(e);
  },
  move(e) { const st = fst(e); if (st.ghost) { e.x += e.vx; e.y += e.vy; return; }
    if (!solid(e.x + e.vx + Math.sign(e.vx) * st.w, e.y - st.h / 2)) e.x += e.vx; else e.vx = -e.vx * 0.3;
    if (!solid(e.x, e.y + e.vy - (e.vy < 0 ? st.h : 0))) e.y += e.vy; else e.vy = -e.vy * 0.3; },
  // a blow: box [forward, up, w, h] from its feet, facing its way; hurts him if it touches. Returns true on a hit.
  strike(e, b, dmg) { if (early(e)) return false; attackSound(e); e.did = G.tick; if (!e.mv) e.ownT = G.tick; const x = e.face > 0 ? e.x + b[0] : e.x - b[0] - b[2]; traceStrike(activeFoe || e,x,e.y+b[1],b[2],b[3]); if (!G.player.dead && overlap(hbox(G.player), [x, e.y + b[1], b[2], b[3]])) { hurtPlayer(dmg ?? fst(e).atk, e.x, { boss: e.boss }); slipFrom(e); return !(G.tick - G.player.slipAt < 24); } if (slipped([x, e.y + b[1], b[2], b[3]])) slipFrom(e); return false; },
  hurt: (dmg, fromX) => { if (!activeFoe || !early(activeFoe)) { hurtPlayer(dmg, fromX); slipFrom(activeFoe); } },   // (from a kind's own think it is a blow like any other, and no sooner)
  // a missile. o: x, y, vx, vy, g (gravity), life, dmg, r (radius), atlas + frames (names) + dur, flip, ghost (passes
  // walls), bounce (on floors, times), stick (stays where it lands, ticks), parry (his weapon knocks it out of the air),
  // spin (frames advance with time), home (turn rate toward him), think(s, F) per tick, onEnd(s, F) when it ends
  shoot(e, o) { if (o.dmg !== 0 && !(o.r < 0)) { attackSound(e); e.did = e.shotT = e.ownT = G.tick; } traceStrike(e,o.x,o.y,0,0,true); const s = { t: 0, life: 180, dmg: fst(e).atk, r: 5, g: 0, vx: 0, vy: 0, atlas: e.atlas, dur: 4, from: e, ...o }; (G.foeShots || (G.foeShots = [])).push(s); return s; },
  // another foe of any family (a boss calling its adds): returns it
  spawn(kind, x, y, o = {}) { if (!KINDS[kind]) return null; if (activeFoe) traceStrike(activeFoe,x,y,0,0,true); const e = makeFoe(kind, x, y, o.lv ?? 0, o.zone || null, o); e.born = G.tick; if (landing) landing.add(e); return e; },   // (landing: what a blow brings out is not struck by the same blow; born: nor anything on the tick it comes out)
  gone: (e) => { e.dead = true; },
  need: (n) => need(n),   // an atlas a lord will want in a moment (his next body): asked for ahead
  shake: (n) => { G.shake = Math.max(G.shake, n); },
  freeze: (n) => { G.freeze = Math.max(G.freeze, n); },
  light: (x, y, o = {}) => G.lights.push({ x, y, cy: y, ...o }),
  // ------------------------------------------------------------ the choreography layer (see the top of this file)
  agile: (e) => { const st = e.fam ? fst(e) : {}; return st.agile ?? (!st.armour && !st.fly && AGILE[e.fam] === 1); },
  style(e) { const st = e.fam ? fst(e) : {}; if (st.style) return st.style; if (st.armour || (st.h || 40) >= 60 || HEAVYF[e.kind]) return 'heavy'; if (RANGEDK[e.kind] || isRangedKind(e)) return 'ranged'; return F.agile(e) ? 'agile' : 'line'; },
  isAttack: (e, anim) => { const an = animOf(e, anim); return !!(an && firstHit(an)) || ATK_RE.test(anim) || RANGED_RE.test(anim); },
  claimToken(e, cost = 1, ttl = 120, kind = 'melee') {
    if (e.boss) return true; const m = TOK[kind] || TOK.melee; prune(m); const v = m.get(e); if (v) { v.until = G.tick + ttl; return true; }
    let used = 0; for (const w of m.values()) used += w.cost; if (used + cost > tokCap()) return false;
    m.set(e, { cost, until: G.tick + ttl }); return true;
  },
  releaseToken: (e) => { TOK.melee.delete(e); TOK.ranged.delete(e); },
  hasToken: (e) => TOK.melee.has(e) || TOK.ranged.has(e),
  // a drill asks before it plays an animation: a blow begun from a free state needs a token; refused, it goes on a short
  // cooldown and works its footsies instead
  engage(e, anim) {
    if (e.boss || !anim) return true;
    if (!F.isAttack(e, anim)) { if (anim === 'idle' || anim === 'walk') F.releaseToken(e); return true; }
    if (!FREE_ST.test(e.state || 'idle')) return true;   // a follow-up within a string of blows keeps the token it has
    const an = animOf(e, anim), ranged = !(an && firstHit(an)) && RANGED_RE.test(anim);
    if (e.sameA === anim && e.sameN >= 2 && blows(e).all > 1 && e.ground !== false) { e.sameN = 1; if (F.style(e) !== 'heavy' && F.hopBack(e)) { e.mv.after = (q) => { q.cd = Math.min(q.cd || 0, 6); }; return false; } }   // twice running is enough: it changes its ground, and so its blow
    if (!ranged && an && firstHit(an) && e.ground !== false && !fst(e).fly && Math.abs(F.dy(e)) > 40) { e.cd = Math.max(e.cd || 0, 10); return false; }   // he is on another floor: no swing at the air, it finds the way to him
    if (F.claimToken(e, 1, 150, ranged ? 'ranged' : 'melee')) { e.sameN = e.sameA === anim ? (e.sameN || 0) + 1 : 1; e.sameA = anim; return true; }
    e.cd = Math.max(e.cd || 0, irnd(14, 26)); return false;
  },
  // a sideways shove that keeps to the floor (any body with x, y: the risen dead too)
  nudge(e, dx) {
    if (!dx) return false; const hw = e.fam ? Math.min(fst(e).w, 8) : Math.min(e.hw || 8, 8), nx = e.x + dx, s = Math.sign(dx);
    if (nx < hw + 4 || nx > G.rw - hw - 4 || wallAt(nx, e.y, hw, 30, 20) || floorAt(nx + s * hw, e.y - 20, e.y + 30) === null) return false;
    e.x = nx; const f = floorAt(e.x, e.y - 20, e.y + 12); if (f !== null) e.y = f; return true;
  },
  // soft spacing: same-floor foes within `min` px ease apart (the one behind gives ground); the shove is returned
  separate(e, min = 22) {
    if (noPush(e)) return 0; let push = 0;
    for (const o of G.enemies) {
      if (o === e || o.dead || o.dying || o.asleep || o.boss || o.straight || (o.fam && (o.ground === false || fst(o).fly))) continue;
      const ady = Math.abs(o.y - e.y); if (ady > 20) continue; const d = e.x - o.x, ad = Math.abs(d), mn = Math.max(min, halfW(e) + halfW(o) + 6); if (ad >= mn) continue;
      const s = d ? Math.sign(d) : (e.sid ?? (e.sid = Math.random() < 0.5 ? -1 : 1)); push += (s * (mn - ad)) / mn;
    }
    if (!push) return 0; const k = e.fam && fst(e).armour ? 1.6 : 2.2, v = clamp(push * k, -2.6, 2.6); return F.nudge(e, v) ? v : 0;
  },
  // another body just ahead of it on its floor, between it and him: it waits its turn rather than walk into a back
  queued(e, gap = 26) {
    const s = Math.sign(G.player.x - e.x) || e.face;
    for (const o of G.enemies) { if (o === e || o.dead || o.dying || o.asleep || o.boss || (o.fam && (o.ground === false || fst(o).fly))) continue; const d = (o.x - e.x) * s; if (d > 0 && d < gap && Math.abs(o.y - e.y) < 20) return true; }
    return false;
  },
  // which side of him it should fight from: its own, unless a pack-mate already holds that side and the far one is empty
  flankSide(e) {
    const p = G.player, mine = Math.sign(e.x - p.x) || 1; let same = 0, other = 0;
    for (const o of G.enemies) { if (o === e || o.dead || o.dying || o.asleep || o.boss || Math.abs(o.y - p.y) > 40 || Math.abs(o.x - p.x) > 170) continue; if (Math.sign(o.x - p.x) === mine) same++; else other++; }
    return same >= 1 && other === 0 ? -mine : mine;
  },
  // a step that finds a way: a low ledge is hopped, a short gap jumped, and off an edge it drops when he is below.
  // Returns as F.step (0 it moved, or a manoeuvre began; 1 a wall; 2 the ground ends)
  navStep(e, dx, o = {}) { const b = passBody(e, dx); if (b !== null) return b; const r = stepRaw(e, dx, o.mayDrop); return r === 0 || o.hop === false ? r : nav(e, dx, r, o); },
  // footsies while it waits to strike again: between lo and hi px off it creeps, shield-marches or backsteps by its style.
  // True while it is doing something (the caller leaves it be)
  weave(e, lo = 30, hi = 70) {
    if (e.mv || !e.ground || e.boss || noPush(e) || (e.fam && fst(e).fly)) return false;
    const dx = F.dx(e), adx = Math.abs(dx), s = Math.sign(dx) || e.face, sty = F.style(e);
    if (Math.abs(F.dy(e)) > 60 || adx > hi + 60 || (sty === 'ranged' && !(e.wvT > 0))) return false;   // a shooter keeps its own band (and its own escape)
    if (e.wvT > 0) {
      e.wvT--; F.face(e); e.wvAt = G.tick;
      if (e.wvD < 0 && animOf(e, 'back')) { if (e.anim !== 'back') setAnim(e, 'back'); e.wvB = true; }   // giving ground has a clip of its own, if it was painted
      if (e.wvD && (e.wvD < 0 || adx > lo)) { const rm = e.fam && rootMoves(e, 'walk'); if (!rm || e.wvD < 0) F.nudge(e, s * e.wvD * e.wvS); }
      if (e.wvT <= 0 || (e.wvD > 0 && adx <= lo)) { e.wvT = 0; setAnim(e, 'idle'); }
      return true;
    }
    if (e.wvCd > 0) { e.wvCd--; return false; }
    if (adx < lo) {
      if (sty !== 'heavy' && F.hopBack(e)) { e.wvCd = irnd(30, 60); return true; }
      if (sty === 'heavy') { e.wvCd = irnd(10, 20); return false; }   // the armoured stand their ground
    }
    if (adx > hi || sty === 'ranged') return false;
    const fwd = adx > lo + 6 && Math.random() < (sty === 'ranged' ? 0.3 : 0.75);
    e.wvD = fwd ? 1 : -1; e.wvS = sty === 'heavy' ? 0.35 : sty === 'agile' ? 0.7 : 0.5; e.wvT = e.wvD < 0 ? irnd(8, 14) : irnd(10, 22); e.wvCd = irnd(4, 14);
    if (e.wvD > 0) setAnim(e, 'walk'); else if (e.wvD < 0 && animOf(e, 'crouch')) setAnim(e, 'crouch');
    return true;
  },
  // a hop back from him (still facing him); false when there is no room behind
  hopBack(e, power = 1) {
    if (e.mv || !e.ground || (e.fam && fst(e).fly)) return false; const s = -(Math.sign(F.dx(e)) || e.face), hw = e.fam ? Math.min(fst(e).w, 8) : 8;
    if (floorAt(e.x + s * 40, e.y - 24, e.y + 24) === null || wallAt(e.x + s * 24, e.y, hw, 30, 6) || e.x + s * 40 < 16 || e.x + s * 40 > G.rw - 16) return false;
    F.face(e); if (!hop(e, s, 2.7 * power, s * 2.3 * power, 'back')) return false; F.trail(e, 14); if (F.seen(e, 20)) spawnFx('dust', e.x, e.y); return true;
  },
  // over his head to land at tx (a flank): crouch, leap, afterimages
  vault(e, tx) {
    if (e.mv || !e.ground || e.boss) return false; const st = fst(e), T = 36, vx = (tx - e.x) / T;
    if (Math.abs(vx) > 4.6 || solid(e.x, e.y - st.h - 26) || solid((e.x + tx) / 2, e.y - st.h - 40)) return false;
    const f = floorAt(tx, e.y - 40, e.y + 40); if (f === null || wallAt(tx, f, Math.min(st.w, 8), 30, 4)) return false;
    if (!hop(e, Math.sign(vx), 4.5, vx, 'vault', 6)) return false; F.trail(e, 40); return true;
  },
  // a burst along the floor (o: dmg, box [fwd, up, w, h] that hurts once, dec, tint); it stops at a wall or an edge
  lunge(e, sp = 3.2, n = 16, o = {}) { if (e.mv || e.boss) return false; e.mv = { ...mv(e, 'lunge'), sp, n, ...o }; F.trail(e, n, o.tint); return true; },
  // too close for a caster: a hop back if there is room, else (cornered) a ward bursts off him after a fair tell
  disengage(e, ward = false) {
    if (e.mv || !e.ground || (e.fam && fst(e).fly)) return false; if (F.hopBack(e, 1.15)) { e.mv.after = (q) => { q.cd = Math.min(q.cd || 0, 6); }; return true; }
    if (!ward) return false; e.mv = mv(e, 'ward'); F.telegraph(e, 'heavy', 26, { hold: false }); return true;
  },
  // a blow of one of its own clips, flown by the core. as: its name (e.mv.act). o: anim (its clip; its own blow if none), wind (ticks
  // to the first live frame, 24; a heavy 34), tell, dash (px a tick through the blow, falling off), leap (up speed: it comes down on
  // where he is), twice (ticks held before a second beat, turned to him), low (its box is cut to the knee: jump it), stick (ticks it
  // stays bent over after), wall (ticks dazed if it runs into one), charge (ticks it runs before the blow at o.dash), dmg, cd, after(e), each(e, i)
  act(e, as, o = {}) {
    if (e.mv || e.boss || (!e.ground && !fst(e).fly) || G.player.dead) return false; const anim = o.anim || blows(e).own, an = anim && animOf(e, anim); if (!an) return false;
    const live = liveOf(an); if (!live) return false; if (!F.claimToken(e, 1, 200)) { e.cd = Math.max(e.cd || 0, irnd(10, 20)); return false; }
    const heavy = o.tell ? o.tell === 'heavy' : fst(e).armour || F.style(e) === 'heavy', pre = startOf(an, live[0]), wind = Math.max(18, o.wind ?? (heavy ? 34 : 24));
    F.face(e); e.mv = { ...mv(e, 'act'), act: as, o, anim: keyOf(e, anim), live, pre, end: startOf(an, live[1] + 1), len: animLen(an), wind, heavy, ph: 0, beats: o.twice ? 2 : 1, sp: o.dash || 0 };
    e.anim = e.mv.anim; e.at = 0; e.fi = -1; e.sameN = e.sameA === as ? (e.sameN || 0) + 1 : 1; e.sameA = as; return true;
  },
  // he is upon it and it has not struck yet: no time for a howl, a feint or a long crouch; its plainest blow, now
  pressed: (e) => !e.did && !e.boss && !G.player.dead && Math.abs(G.player.x - e.x) < 130 && (!!e.roused || (G.player.vx || 0) * Math.sign(e.x - G.player.x) > 0.8 || !!G.player.atk),
  // a false start: the windup shown, broken off, and a hop back; then what it meant all along (then(e))
  feint(e, then) {
    const anim = blows(e).own, an = anim && animOf(e, anim), live = an && liveOf(an); if (!live || e.mv || !e.ground) return false;
    F.face(e); e.mv = { ...mv(e, 'show'), act: 'feint', anim: keyOf(e, anim), n: irnd(12, 18), top: Math.max(0, startOf(an, live[0]) - 1), then: (q) => { const go = (r) => { r.cd = 0; if (then) then(r); }; if (F.hopBack(q, 0.9)) q.mv.after = go; else go(q); } }; e.anim = e.mv.anim; e.at = 0; e.fi = -1; return true;
  },
  // its guard up for n ticks: a light blow from in front is turned, and answered at once by then(e). A heavy one breaks it
  guardUp(e, n, then, anim) {
    const a = anim || pickAnim(e, ['guard', 'block', 'brace', 'ward', 'idle']); if (e.mv || !a || (!e.ground && !fst(e).fly)) return false;
    F.face(e); e.mv = { ...mv(e, 'guard'), act: 'guard', n, then }; setAnim(e, a); return true;
  },
  leapOver(e, then) { const s = Math.sign(F.dx(e)) || e.face; if (!F.vault(e, G.player.x + s * irnd(34, 48))) return false; e.mv.after = (q) => { q.cd = 0; if (then) then(q); }; return true; },
  // a flier's dive: it hangs, marked, over the place he will be, comes down on it and sticks there (o.stick ticks, his to punish), then climbs
  swoop(e, o = {}) {
    if (e.mv || e.boss || !F.claimToken(e, 1, 200)) return false; const st = fst(e), p = G.player;
    e.mv = { ...mv(e, 'swoop'), act: o.as || 'swoop', o, y0: e.y, ph: 0, wind: Math.max(20, o.wind ?? 26), sp: o.sp ?? 4.6 }; const a = pickAnim(e, o.anim ? [o.anim] : ['dive', 'stoop', 'swoop', 'attack']); if (a) { e.anim = keyOf(e, a); e.at = 0; e.fi = -1; }
    e.mv.tx = clamp(p.x + clamp((p.vx || 0) * 14, -30, 30), st.w + 4, G.rw - st.w - 4); const f = floorAt(e.mv.tx, p.y - 30, p.y + 60); e.mv.ty = f ?? p.y; F.rune(e.mv.tx, e.mv.ty, e.mv.wind + 8, { w: st.w * 2 + 8 }); F.telegraph(e, 'glint', e.mv.wind, { hold: false }); return true;
  },
  // a thrown thing that comes back to the hand: out as far as o.range, and home again, faster (two dodges, not one)
  comeback(e, o) { const x0 = o.x, th = o.think, R = o.range ?? 150; return F.shoot(e, { life: 260, ghost: true, parry: true, ...o, think(s, FF) {
    if (th) th(s, FF); if (!s.back) { if (Math.abs(s.x - x0) > R || s.t > 90) { s.vx *= 0.8; s.vy *= 0.8; if (Math.abs(s.vx) < 0.4) s.back = 1; } return; }
    if (e.dead || e.dying) { s.g = 0.2; s.ghost = false; return; } const dx = e.x - s.x, dy = e.y - fst(e).h * 0.6 - s.y, d = Math.hypot(dx, dy) || 1, v = Math.min(o.home ?? 4, 0.8 + (s.bt = (s.bt || 0) + 1) * 0.14); s.vx = (dx / d) * v; s.vy = (dy / d) * v; if (d < 12) { s.dead = true; if (o.caught) o.caught(e); } } }); },
  // lobbed high on to the place he will be when it lands: marked on the floor all the while it falls
  mortar(e, o) { const p = G.player, T = o.time ?? 54, tx = clamp(p.x + clamp((p.vx || 0) * T * (o.lead ?? 0.6), -90, 90) + (o.off || 0), 12, G.rw - 12), f = floorAt(tx, p.y - 40, p.y + 80) ?? p.y, g = o.g ?? 0.16; F.rune(tx, f, T, { w: o.w || 26 }); return F.shoot(e, { life: T + 40, parry: true, ...o, g, vx: (tx - o.x) / T, vy: (f - 4 - o.y) / T - 0.5 * g * T }); },
  // he is between two of them: the other one is sent round behind him, or told to strike just after this one
  pincer(e) {
    const p = G.player, s = Math.sign(e.x - p.x) || 1; let b = null; for (const o of G.enemies) if (o !== e && o.fam && !o.dead && !o.dying && !o.boss && !o.mv && o.ground && Math.abs(o.y - e.y) < 30 && Math.abs(o.x - p.x) < 190 && FREE_ST.test(o.state || '')) { b = o; break; }
    if (!b || (b.pinT || 0) > G.tick) return null; b.pinT = e.pinT = G.tick + 300; if (Math.sign(b.x - p.x) === s && F.vault(b, p.x - s * irnd(38, 54))) return b; b.cd = Math.min(b.cd || 0, 18); return b;
  },
  // tells. glint: the windup held, a star at the weapon; heavy: a crimson-gold flash, a dust ring, a low note; rune:
  // marks on the floor at (o.x, o.y) before something comes out of it (o.to: a sightline to there instead)
  telegraph(e, kind = 'glint', ticks = 6, o = {}) {
    if (kind === 'rune') return F.rune(o.x ?? G.player.x, o.y ?? G.player.y, ticks, o);
    const tip = o.tip && o.tip.length === 2 ? [o.tip[0], o.tip[1], 0, 0] : o.tip || null;   // a tip may be a point: without a width and a height the star was never drawn
    e.tg = { k: kind, t: 0, n: ticks, hold: o.hold ?? true, tip, socket: o.socket, ring: o.ring };
    e.tgA = e.anim; e.tgAt = e.at; e.tgDone = true;   // a hand-made tell stands in for the automatic one on this play
    if (F.seen(e, 40)) attackCue(kind === 'heavy' ? 'tell' : 'glint'); return e.tg;
  },
  rune(x, y, ticks = 24, o = {}) { const r = { x, y, t: 0, n: ticks, w: o.w || 16, to: o.to || null }; (G.runes || (G.runes = [])).push(r); return r; },
  // a missile's velocity from (x, y) at speed sp toward his chest (`up` above his feet), leading his run by `lead` (0..1)
  leadAim(x, y, sp, lead = 0.5, up = 30) {
    const p = G.player, d0 = Math.hypot(p.x - x, p.y - up - y), t = d0 / Math.max(0.5, sp);
    const tx = clamp(p.x + (p.vx || 0) * t * lead, p.x - 120, p.x + 120), ty = p.y - up + (p.onGround ? 0 : clamp((p.vy || 0) * t * lead * 0.4, -40, 40));
    const d = Math.hypot(tx - x, ty - y) || 1; return [((tx - x) / d) * sp, ((ty - y) / d) * sp];
  },
  afterimage(e, tint = 'ghost', life = 12) {
    const fr = frameOf(e); if (!fr) return; const L = G.ghosts || (G.ghosts = []);
    if (e.gx !== undefined && Math.hypot(e.x - e.gx, e.y - e.gy) < 8) return;   // spaced: one ghost each 8 px of way
    let n = 0; for (let i = L.length - 1; i >= 0; i--) if (L[i].e === e && ++n >= 2) { L.splice(i, 1); break; }   // two at most behind a body
    e.gx = e.x; e.gy = e.y; L.push({ e, atlas: fr[0], frame: fr[1], x: e.x, y: e.y, flip: e.face < 0, tint, t: 0, life: Math.min(life, 10) }); if (L.length > 32) L.shift();
  },
  trail: (e, ticks = 12, tint = 'ghost') => { e.trail = Math.max(e.trail || 0, ticks); e.trailTint = tint; },
  drawAnim(ctx, e, sx, sy, name = e.anim, tint) { const A = ART.atlases[e.atlas], an = A && A.kinds && A.kinds[e.kind] && A.kinds[e.kind][name]; if (!an) return; const pose = e.counterArt && reactionPose(e,name,A.kinds[e.kind],F);
    const track = pose ? A.kinds[e.kind][pose.name] : an;
    const [i] = animAt(track, pose ? pose.tick : walkT(e, track, name) ?? e.at);
    draw(ctx, e.atlas, track.frames[i], sx, sy, e.face < 0, tint === undefined ? flashOf(e) : tint); },
  drawFrame: (ctx, e, name, sx, sy, flip = e.face < 0, tint) => draw(ctx, e.atlas, name, sx, sy, flip, tint === undefined ? flashOf(e) : tint),
};
function flashOf(e) {
  if(e.outline)return e.outline;
  const held=heldTint(e); if(held&&!(e.flash>3))return held;
  if(e.turnT>0&&!e.boss&&!(e.flash>0))return 'turned';
  if(e.boss&&!e.liveCycle&&e.area!=='barbican')return e.flash===6?'hit1':null;
  return e.flash>3?'hit1':e.flash&&!e.softHit?'hit2':null;   // (a soft hit, a tick or an echo is two ticks of white and no more: a flurry never keeps it a paper cut-out)
}
// the heavy tell's pulse: on for its first 7 ticks, then for 3 of every 6 while it lasts
export const tellOn = (e) => !!(e.tg && e.tg.k === 'heavy' && (e.tg.t < 7 || e.tg.t % 6 < 3));

// ---------------------------------------------------------------- the choreography layer's own workings
const AGILE = { rogues: 1, cutpurses: 1, lycans: 1, beasts: 1, ghouls: 1, heads: 1, gaol: 1, demons: 1, merfolk: 1, insects: 1 };
const HEAVYF = { greatknight: 1, executioner: 1, hammerknight: 1, bellwarden: 1, boneshield: 1, redshield: 1, shieldknight: 1, hollowplate: 1 };
const RANGEDK = {};
// ---- FAIR: what holds for every foe that is not a lord
const FLOOR = 18;   // ticks from the moment it leaves its liberty to the first live frame of its blow, at the least
const LIMP = /^(hurt|jolt|stagger|recoil|stun|daze|dizz|reel|flinch|death|die|land|pland|turn|recover|spent|tired|fallen|down$|stuck|rest)/;
const limp = (e) => e.reel > 0 || LIMP.test(e.state || '') || LIMP.test(e.anim || '');
const LIBERTY = /^(idle|walk|wait|hover|move|run|stalk|pace|perch|circle|flee|back|block|strain|sit|prowl|orbit|drift|chase|hunt|above|float|crawl|roam|patrol|follow|keep|home|ride|swim|glide)$/;
const liberty = (e) => !e.mv && LIBERTY.test(e.state || 'idle');
// A clip that does not mark its live frames: the tick its blow comes on is learnt the first time it is asked for, and from then on
// the pose before it is held (autoTell). A blow asked for too soon does not land; the pose is held till it may
// (one that strikes on its way through the air has its crouch held instead: SPRINGS, learnt the same way)
const LANDS = {}, SPRINGS = {};
// the rest it owes him: a blow over, it stands free a while (e.freeT, counted from the end of its last blow) before the core begins another for it: with that one's windup he has his 30 ticks and more
const OWED = 10, owes = (e) => !!e.did && (e.freeT ?? OWED) < OWED;
// which tell a blow gets: the crimson one for what is in armour, heavy by its make, or a heavy blow by its name
const tellOf = (e) => (fst(e).armour || F.style(e) === 'heavy' || HEAVYF[e.kind] || /cleave|chop|slam|smash|pound|lash|toll|bash|overhead|crush/.test(e.anim) ? 'heavy' : 'glint');
function early(e) {
  if (activeFoe !== e || e.boss || !e.fam || e.mv || !(e.wu > 0) || liberty(e)) return false; const an = F.an(e); if (!an) return false;
  if (e.ground === false && !fst(e).fly) { if (e.wu < FLOOR && e.leapA && e.leapAt >= 0) SPRINGS[e.kind + ':' + e.leapA] = { at: e.leapAt, n: FLOOR - e.wu }; return false; }
  const k = e.kind + ':' + e.anim; if (!firstHit(an) && LANDS[k] === undefined) LANDS[k] = e.at; if (e.wu >= FLOOR) return false;
  e.soonT = G.tick; if (!e.tg) F.telegraph(e, tellOf(e), FLOOR - e.wu, { hold: true }); else { e.tg.hold = true; e.tg.n = Math.max(e.tg.n, e.tg.t + FLOOR - e.wu); } return true;
}
// he runs at it: where he will be by the time its blow is out, so that it begins in time
function leadOf(e) {
  const p = G.player, dx = p.x - e.x, v = p.vx || 0; if (e.boss || !e.fam || p.dead || !v || Math.sign(v) === Math.sign(dx) || Math.abs(v) < 0.9 || !liberty(e)) return 0;
  return -Math.sign(v) * Math.max(0, Math.min(Math.abs(v) * 16, Math.abs(dx) - 26));
}
// what it can do, read off its clips once: own (the clip of its blow), melee, all (melee and thrown)
const REP = {};
function blows(e) {
  if (REP[e.kind]) return REP[e.kind]; const k = kindAnims(e); if (!k) return { own: null, melee: 0, all: 0 }; let own = null, melee = 0, all = 0;
  for (const n in k) { if (!k[n] || !k[n].frames) continue; if (liveOf(k[n]) && !/^(air|fall|hop|jump|roll|walk|run|move|idle)/.test(n)) { melee++; all++; if (!own || (ATK_RE.test(n) && !ATK_RE.test(own))) own = n; } else if (RANGED_RE.test(n) || firstHit(k[n])) all++; }
  const page = ART.atlases[e.atlas] && ART.atlases[e.atlas].orders, more = page && ART.atlases[page]; if (page && !more) return { own, melee, all }; const T = more && more.kinds && more.kinds[e.kind]; if (T) all += Object.keys(T).length;
  return (REP[e.kind] = { own, melee, all });
}
// the first and the last live frame of a clip's first run of them, or null; and its boxes on frame i
function liveOf(an) { const n = an.frames.length; let a = -1; for (let i = 0; i < n; i++) { const on = hitsAt(an, i).length > 0; if (on && a < 0) a = i; else if (!on && a >= 0) return a ? [a, i - 1] : null; } return a > 0 ? [a, n - 1] : null; }
function hitsAt(an, i) {
  if (an.strikes) { const S = an.strikes[i]; return !S ? [] : typeof S[0] === 'number' ? S[1] || [] : S; }   // (the wake's and the portents' bakes: a list of boxes a frame; the Procession's and the Vigil's: [which beat, the boxes])
  if (an.active) return an.box && i >= an.active[0] && i <= an.active[1] ? [an.box] : []; const h = an.hit; if (h === undefined || h === null) return [];
  if (typeof h === 'number') return i === h && an.box ? [an.box] : [];
  if (Array.isArray(h) && typeof h[0] === 'number') return an.box && (h.length === 2 ? i >= h[0] && i <= h[1] : h.includes(i)) ? [an.box] : [];
  const b = h[i]; return !b ? [] : Array.isArray(b) ? (Array.isArray(b[0]) ? b : [b]) : an.box ? [an.box] : [];
}
const DRILL = { knights: 1, ironguard: 1, sworn: 1, servants: 1, constructs: 1, casters: 1, rogues: 1, cutpurses: 1, magi: 1, citydead: 1, lords: 1, soldiery: 1 };
const ATK_RE = /^(attack|cut|cleave|chop|slash|stab|thrust|thrustUp|sweep|bash|lash|lunge|jab|poke|pound|toll|bite|claw|rake|smash|slam|swipe|strike|leap|pounce|swing|hack|gore|maul)/;
const RANGED_RE = /^(cast|throw|shoot|aim|lob|fire|volley|spit|hurl|loose|toss)/;
const FREE_ST = /^(idle|walk|wait|hover|move|run|stalk|pace|perch|circle|flee|back|block)$/;
const WALK_RE = /^(walk|run|move|chase|stalk|crawl|stride|go|pace)$/;
const NOPUSH_ST = /rise|grab|latch|hold|down|reform|hide|burrow|sleep|perch|hang|dormant|shut|under|buried|wake|death|away|strain|above/;
const NOPUSH_F = { plants: 1, mimics: 1, wisps: 1 };
const TOK = { melee: new Map(), ranged: new Map() };
// two may strike at once; three in an ambush, or when a crowd is awake about him (HARD.crowd within 300 px)
let crowdT = -1, crowdN = 0;
const crowd = () => { if (crowdT !== G.tick) { crowdT = G.tick; crowdN = 0; const p = G.player; if (p) for (const e of G.enemies) if (!e.dead && !e.dying && !e.asleep && !e.boss && e.state !== 'death' && Math.abs(e.x - p.x) < 300 && Math.abs(e.y - p.y) < 150) crowdN++; } return crowdN; };
const tokCap = () => 2 + (G.scen && G.scen.def && G.scen.def.type === 'ambush' && G.scen.phase !== 'done' ? 1 : crowd() >= HARD.crowd ? 1 : 0);
function prune(m) { for (const [e, v] of m) if (e.dead || e.dying || G.tick > v.until || !G.enemies.includes(e)) m.delete(e); }
const kindAnims = (e) => { if (!e.fam) { const z = ART.atlases.zombie; return z && z.kinds[e.kind]; } const A = ART.atlases[e.atlas]; return A && A.kinds && A.kinds[e.kind]; };
const ZSUB = { brace: 'attack', climb: 'attack', fall: 'hurt' };   // the dead's states that borrow a pose when their kind has none of its own
const keyOf = (e, name) => { const k = kindAnims(e); return k && !k[name] && e.sz != null && k[name + e.sz] ? name + e.sz : name; };   // the clip's own name (a slime's by its size)
const animOf = (e, name) => { const k = kindAnims(e); return k && (k[name] || (e.sz != null && k[name + e.sz]) || (!e.fam && k[ZSUB[name]])); };   // a slime's clips go by its size: jump0..2
const isRangedKind = (e) => { if (RANGEDK[e.kind] !== undefined) return RANGEDK[e.kind]; const k = kindAnims(e); if (!k) return false; let melee = 0, ranged = 0; for (const n in k) { if (k[n] && firstHit(k[n])) melee++; else if (RANGED_RE.test(n)) ranged++; } return (RANGEDK[e.kind] = ranged > 0 && melee === 0); };
const rootMoves = (e, name) => { const an = animOf(e, name); return !!(an && an.adv); };
// the first frame a blow is live on (by any of the bakes' ways of marking it) and its box: [i, box] or null
function firstHit(an) {
  const h = an.hit; if (an.active) return [an.active[0], an.box];
  if (h === undefined || h === null) return null;
  if (typeof h === 'number') return [h, an.box || null];
  if (Array.isArray(h) && typeof h[0] === 'number') return [h[0], an.box || null];   // [first, last], or a list of live frames
  for (const k of Object.keys(h)) if (h[k]) return [+k, Array.isArray(h[k]) ? h[k] : an.box || null];
  return null;
}
const halfW = (e) => (e.fam ? fst(e).w : e.hw || 8);   // half a body's width: wide plate stands wider apart
const noPush = (e) => e.boss || e.hang || e.straight || e.dying || NOPUSH_F[e.fam] || NOPUSH_ST.test(e.state || '') || (e.fam && fst(e).fly) || (e.fam && e.ground === false) || e.mv || e.placedStill;
function setAnim(e, name) { if (!animOf(e, name)) return; name = keyOf(e, name); if (e.anim === name) return; e.anim = name; e.at = 0; e.fi = -1; }
function frameOf(e) {
  const an = e.fam ? F.an(e) : animOf(e, e.state === 'death' ? e.anim : e.state); if (!an || !an.frames) return null;
  return [e.fam ? e.atlas : e.atlas || G.zatlas || 'zombie', an.frames[animAt(an, (e.fam && walkT(e, an, e.anim)) ?? e.at)[0]]];
}
// A lord's walk is shown by the way he goes, not by the clock: its cycle runs on as far as his body has gone over the
// floor, by the clip's own stride (strideOf in src/assets.js), so a planted foot keeps its place at any pace, and a lord
// who backs off walks backwards. Only what is drawn: his moves still count e.at. null: shown by the clock (every foe that
// is not a lord: measured with tools/foot_slip.mjs, their walks gained nothing by it; a lord's walk that carries its
// own way, adv, is planted already).
function walkT(e, an, name) {
  const own = !e.boss && e.byWay && an.loop && an.speed;   // a kind whose painter says how far a tick of its walk carries it (`speed`; e.byWay, src/foes/redo/_own.js): the same, and its run too
  if ((!e.boss && !own) || !WALK_RE.test(name || '') || (name === 'run' && !own) || fst(e).fly) return null;   // a run's feet leave the floor together: its stride is not read off its soles
  const L = animLen(an), S = own ? an.speed * L : strideOf(e.atlas, an); if (!S) return null;
  if (e.wkN !== name || e.wkT === undefined) { e.wkN = name; e.wkX = e.x; e.wkT = e.at % L; }
  const d = e.x - e.wkX; e.wkX = e.x; if (Math.abs(d) < 48) e.wkT = (((e.wkT + d * (e.face || 1) * L / S) % L) + L) % L;
  return Math.floor(e.wkT);
}
// the top of the frame a foe is drawn with this tick, world y (a crest or a plume included: frames are cut to what is
// painted), or null while its pictures are on their way
export function topOf(e) { const fr = frameOf(e), A = fr && ART.atlases[fr[0]], f = A && A.frames && A.frames[fr[1]]; return f ? e.y - (f.oy ?? f.h) : null; }
// the start time of frame i of an animation
function startOf(an, i) { if (typeof an.dur === 'number') return an.dur * i; let t = 0; for (let k = 0; k < i; k++) t += an.dur[k] || 0; return t; }
// one step along the ground by dx: 0 it moved, 1 a wall (or the room's end), 2 the ground ends (see F.step)
function stepRaw(e, dx, mayDrop = false) {
  if (!dx) return 0; const st = fst(e), nx = e.x + dx, s = Math.sign(dx), hw = Math.min(st.w, 8);
  if (nx < st.w + 2 || nx > G.rw - st.w - 2 || wallAt(nx, e.y, hw, Math.min(40, st.h), 20)) return 1;
  if (!mayDrop && e.ground && floorAt(nx + s * hw, e.y - 20, e.y + 36) === null) return 2;
  e.x = nx; if (e.ground) { const f = floorAt(e.x, e.y - 20, e.y + 12); if (f !== null) e.y = f; else e.ground = false; } return 0;
}
// a body of its own side just ahead on its floor while it runs at him: the nimble (or a runner at speed) go over it, a
// hop clean over its back; the rest are stopped by it (1, as by a wall) rather than walk through it. null: the way is clear
// (e.straight: a charge that must not turn into a hop: it runs on, to a wall or a drop)
function passBody(e, dx) {
  if (!dx || !e.ground || e.mv || e.boss || e.straight || !e.fam || NOPUSH_F[e.fam] || fst(e).fly || Math.abs(dx) < 0.3) return null; const s = Math.sign(dx);
  if (Math.sign(G.player.x - e.x) !== s) return null;
  for (const o of G.enemies) {
    if (o === e || o.dead || o.dying || o.asleep || o.boss || (o.fam && (o.ground === false || fst(o).fly || NOPUSH_F[o.fam])) || o.placedStill) continue;
    const d = (o.x - e.x) * s, gap = halfW(e) + halfW(o) + 2; if (d <= 0 || d > gap + Math.abs(dx) || Math.abs(o.y - e.y) > 20) continue;
    if ((o.x - G.player.x) * s > -6) continue;   // it stands at him or past him: nothing to pass
    const st = fst(e), land = o.x + s * (halfW(o) + halfW(e) + 6);
    if ((F.agile(e) || Math.abs(dx) > 1.6) && Math.abs(land - G.player.x) > 14 && (land - G.player.x) * s < 0 && !wallAt(land, e.y, Math.min(st.w, 8), Math.min(40, st.h), 20) && floorAt(land, e.y - 24, e.y + 24) !== null && (e.navT ?? 0) <= G.tick && hop(e, s, 3.4, (land - e.x) / 26, 'hop', 0)) { e.navT = G.tick + 24; return 0; }
    return 1;
  }
  return null;
}
// how high a body can climb in one hop: the nimble higher, plate lower (a kind may say: climb)
const climbOf = (e, st) => st.climb ?? (F.agile(e) ? 56 : F.style(e) === 'heavy' ? 36 : 46);   // (a one-way floor, jumped up through, is reached 14 px higher)
// walking at him (not away), near enough to be after him, a body that moves on its own feet
function pursuing(e, dx) {
  if (e.mv || !e.ground || e.boss || e.noNav || e.straight || NOPUSH_F[e.fam] || (e.navT ?? 0) > G.tick) return false; const st = fst(e); if (st.fly) return false;
  const pdx = G.player.x - e.x; return !G.player.dead && Math.sign(dx) === Math.sign(pdx) && Math.abs(pdx) < 320 && Math.abs(F.dy(e)) < 220;
}
// the way on from a failed step r (1 a wall, 2 an edge): a ledge climbed, a gap jumped, or the drop down to him
function nav(e, dx, r, o = {}) {
  const st = fst(e); if (e.mv || !e.ground || e.boss || st.fly) return r;
  const s = Math.sign(dx) || e.face, hw = Math.min(st.w, 8), dy = F.dy(e), up = o.up ?? climbOf(e, st);
  if (r === 1) { const h = ledgeUp(e, s, hw, st.h, up); if (h > 0 && h <= up && hop(e, s, Math.sqrt(0.5 * (h + 14)), s * 1.4, 'hop', 5)) { e.navT = G.tick + 20; return 0; } return r; }
  for (let d = 18; d <= 64; d += 8) {   // a gap: floor again a short jump on, at about his height or above the drop
    const x = e.x + s * (hw + d), f = floorAt(x, e.y - up, e.y + 24);
    if (f !== null && !(dy > 40 && f > e.y - 8 && Math.abs(F.dx(e)) < d) && !wallAt(x, f, hw, Math.min(40, st.h), 4)) {
      if (hop(e, s, Math.max(3.4, Math.sqrt(0.5 * Math.max(0, e.y - f + 14))), (s * (d + hw + 4)) / 30, 'hop', 4)) { e.navT = G.tick + 20; return 0; } return r;
    }
  }
  if (o.drop !== false && dy > 10 && floorAt(e.x + s * (hw + 10), e.y + 2, e.y + 240) !== null && !wallAt(e.x + s * (hw + 6), e.y, hw, 30, 2)) { dropOff(e, s, hw); return 0; }
  return r;
}
// off the edge toward him: a step out, and the fall (the jump's falling frame, the landing)
function dropOff(e, s, hw) { e.mv = { ...mv(e, 'drop'), vx: s * 1.1 }; e.x += s * (hw + 4); e.ground = false; e.vx = s * 1.1; e.vy = 0.5; e.navT = G.tick + 30; }
// A foe that stands while he is on another level finds the way to him: the edge to drop from, the ledge or the
// one-way floor to hop up onto (walked to first), or a one-way floor under it dropped through
function pathfind(e, st) {
  if (!e.ground || e.boss || e.noNav || NOPUSH_F[e.fam] || !FREE_ST.test(e.state || '') || (e.navT ?? 0) > G.tick) return;
  if (!animOf(e, 'walk') && !animOf(e, 'run') && !animOf(e, 'move')) return;   // a thing that does not walk (a turret, a pot)
  const p = G.player, dx = p.x - e.x, dy = p.y - e.y, adx = Math.abs(dx), s = Math.sign(dx) || e.face, hw = Math.min(st.w, 8), up = climbOf(e, st);
  if (p.dead || adx > 260 || Math.abs(dy) < 24 || Math.abs(dy) > 220 || (F.style(e) === 'ranged' && Math.abs(dy) < 90 && G.tick - (e.shotT ?? -1e9) < 200)) return;   // a bowman that has its shot from here stays
  e.navT = G.tick + 12;
  if (dy > 0 && plat(e.x, e.y) && adx < 90) { e.mv = mv(e, 'drop'); e.dropT = G.tick + 14; e.ground = false; e.vy = 0.5; e.navT = G.tick + 40; return; }   // down through the one-way floor
  for (let d = 6; d <= 200; d += 6) {
    const x = e.x + s * d; if (x < st.w + 4 || x > G.rw - st.w - 4 || wallAt(x, e.y, hw, Math.min(40, st.h), 20)) {
      if (dy < 0) { const bx = x - s * 2, h = ledgeUp({ x: bx, y: e.y }, s, hw, st.h, up); if (h > 0 && h <= up) return walkTo(e, bx, 'hop'); }   // where it will stand, the wall a step off
      return;
    }
    if (dy < 0) {   // a one-way floor overhead, reachable: hop up through it
      const f = floorAt(x, e.y - up - 14, e.y - 14); if (f !== null && plat(x, f) && !solid(x, f - st.h * 0.7)) return walkTo(e, x - s * 10, 'up', f);
    }
    if (floorAt(x + s * hw, e.y - 20, e.y + 36) === null) { if (dy > 0 && floorAt(x + s * (hw + 10), e.y + 2, e.y + 240) !== null) return walkTo(e, x - s * 2, 'drop'); return; }
    if (d > adx + 20) return;
  }
}
const plat = (x, y) => { const r = G.room; if (!r || !r.at) return false; const tx = Math.floor(x / TILE), ty = Math.floor((y + 1) / TILE), t = r.at(tx, ty); return t === TT.PLAT || deckHead(r, tx, ty); };   // a one-way floor, or a deck head (dropped through onto its flight)
function walkTo(e, tx, then, fy) { e.mv = { ...mv(e, 'path'), tx, then, fy }; }
// a ledge's height ahead (0: none, or too tall to be one)
function ledgeUp(e, s, hw, h, up = 48) {
  const x = e.x + s * (hw + 3); if (!solid(x, e.y - 3)) return 0;
  for (let k = 4; k <= up + 2; k += 2) if (!solid(x, e.y - k)) { if (solid(x, e.y - k - Math.min(36, h * 0.7)) || solid(e.x, e.y - h - 10)) return 0; return k; }
  return 0;
}
const mv = (e, k) => ({ k, t: 0, s0: FREE_ST.test(e.state || '') ? e.state : 'idle', a0: e.anim });
function hop(e, s, vy, vx, k, prep = 0) {
  const st = fst(e); if (solid(e.x, e.y - st.h - 8)) return false;
  e.mv = { ...mv(e, k), vy, vx, prep }; if (!prep) F.jump(e, vy, vx); e.face = k === 'back' ? -s : e.face; if (k === 'back') F.face(e);
  if (F.seen(e, 20) && k !== 'back') sfx('jump'); return true;
}
const AIR = ['air', 'hop', 'fall'];
// a manoeuvre the core flies while the family waits: hops, a vault, a drop, a lunge, a ward, a sweep
function manoeuvre(e, st) {
  const m = e.mv; m.t++;
  if (m.k === 'pace') return pacing(e, st, m);
  if (m.k === 'dart') { e.vx = m.vx *= 0.9; e.vy = m.vy *= 0.9; F.move(e); F.face(e); if (m.t >= m.n) endMove(e); return; }   // a flier shoots clear of his blade
  if (m.k === 'act') return acting(e, st, m);
  if (m.k === 'show') { if (e.at > m.top) e.at = m.top; F.face(e); if (m.t < m.n * 0.6) F.step(e, e.face * 0.9); if (m.t >= m.n) { const then = m.then; endMove(e); then(e); } return; }
  if (m.k === 'guard') { F.face(e); if (e.at >= animLen(animOf(e, e.anim) || { frames: [0], dur: 9 })) e.at--; if (m.turned || m.t >= m.n) { const then = m.turned && m.then; endMove(e); if (then) { e.cd = 0; then(e); } } return; }
  if (m.k === 'swoop') return swooping(e, st, m);
  if (m.k === 'lunge') {
    const r = F.step(e, e.face * m.sp, false); m.sp *= m.dec ?? 0.9;
    if (m.box && !m.hd && F.strike(e, m.box, m.dmg)) m.hd = true;
    if (r || m.t >= m.n) endMove(e); return;
  }
  if (m.k === 'ward' || m.k === 'sweep') {
    e.hyper = 2; const A = m.k === 'sweep' ? pickAnim(e, SWEEP) : null, at = m.k === 'sweep' ? 32 : 26;
    if (A && m.t === 1) { e.anim = A; e.fi = -1; const f = firstHit(animOf(e, A)); m.wind = startOf(animOf(e, A), Math.max(0, (f ? f[0] : 1) - 1)); }
    if (A && m.t < at) e.at = m.wind;
    if (m.t === at) {
      const w = st.w + 26, dmg = Math.ceil(st.atk * (m.k === 'sweep' ? 0.8 : 0.5));
      if (m.k === 'sweep') { const h = Math.min(st.h, 42); if (F.strike(e, [-w, -h, 2 * w, h], dmg)) m.hd = true; sfx('swingHeavy'); spawnFx('dust', e.x - 18, e.y); spawnFx('dust', e.x + 18, e.y); G.shake = Math.max(G.shake, 3); }
      else { const p = G.player; if (!p.dead && Math.abs(p.x - e.x) < 52 && Math.abs(p.y - e.y) < 50) hurtPlayer(dmg, e.x); spawnFx('burst_big', e.x, e.y - st.h / 2); sfx('cast'); G.shake = Math.max(G.shake, 2); }
    }
    if (m.t >= (m.k === 'sweep' ? 56 : 34)) { endMove(e); e.cd = Math.max(e.cd || 0, 24); }   // the recovery is his to punish
    return;
  }
  if (m.k === 'path') {   // walking to the place it climbs or drops from
    const d = m.tx - e.x, s = Math.sign(d); e.face = s || e.face; const wa = pickAnim(e, ['walk', 'run', 'move']); if (wa) setAnim(e, wa);
    const sp = Math.min(Math.abs(d), Math.max(0.6, (animOf(e, wa) || {}).speed || 0.9));
    if (Math.abs(d) < 1.5 || stepRaw(e, s * sp, true) || m.t > 400) {
      e.mv = null; const st2 = fst(e), hw = Math.min(st2.w, 8), face = Math.sign(G.player.x - e.x) || e.face;
      if (m.then === 'drop') { e.mv = null; e.state = m.s0; dropOff(e, face, hw); e.mv.s0 = m.s0; e.mv.a0 = m.a0; return; }
      if (m.then === 'up') { const h = e.y - m.fy; if (hop(e, face, Math.sqrt(0.5 * (h + 18)), face * 1.2, 'hop', 5)) { e.mv.s0 = m.s0; e.mv.a0 = m.a0; return; } }
      if (m.then === 'hop') { e.navT = 0; if (nav(e, face, 1) === 0 && e.mv) { e.mv.s0 = m.s0; e.mv.a0 = m.a0; return; } e.mv = null; }
      e.mv = m; endMove(e); e.navT = G.tick + 60;
    }
    return;
  }
  // in the air: a hop, a backstep, a vault, a drop. A kind with a jump (crouch, rising, falling) and a land plays them
  const J = animOf(e, 'jump'), L = animOf(e, 'land');
  if (m.prep > 0) { m.prep--; if (J) showFrame(e, 'jump', 0); else if (animOf(e, 'crouch')) setAnim(e, 'crouch'); else e.at--; if (!m.prep) F.jump(e, m.vy, m.vx); return; }
  if (m.landT > 0) { m.landT--; if (L) e.at++; else if (J) showFrame(e, 'jump', 0); if (!m.landT) endMove(e); return; }
  if (!e.ground) { e.vx = m.vx ?? e.vx; m.up = true; if (J && J.frames.length >= 3) showFrame(e, 'jump', e.vy < 0 ? 1 : 2); else { const a = pickAnim(e, AIR); if (a) setAnim(e, a); else e.at--; } return; }
  if ((e.ground && m.t > 3) || m.t > 120) {
    if (m.up && F.seen(e, 0)) spawnFx('dust', e.x, e.y);
    if (m.up && (L || J)) { m.landT = L ? animLen(L) : 5; if (L) { e.anim = keyOf(e, 'land'); e.at = 0; e.fi = -1; } return; }
    endMove(e);
  }
}
// pacing: between two blows, near him: it closes to its own reach, gives ground, or steps in and out to draw his swing.
// Its cooldowns run on, and the moment the first is over it stops and thinks again
const PACES = ['walk', 'move', 'run', 'crawl', 'stride', 'march', 'hop'];
const gaitOf = (e) => { const A = pickAnim(e, PACES), an = A && animOf(e, A); if (!an) return null; const adv = an.adv ? an.adv.reduce((a, b) => a + Math.abs(b || 0), 0) / Math.max(1, animLen(an)) : 0; return [A, clamp(an.speed || adv || (e.fam && fst(e).speed) || 0.9, 0.35, 1.6)]; };
function pacing(e, st, m) {
  for (const k of ['cd', 'cd2', 'cd3', 'gcd', 'ncd']) if (e[k] > 0) e[k]--;
  const p = G.player, adx = Math.abs(p.x - e.x), s = Math.sign(p.x - e.x) || e.face; F.face(e);
  let d = m.dir; if (m.bait && m.t > m.n * 0.55) d = -1;
  if ((d > 0 && adx < m.lo) || (d < 0 && adx > m.hi)) d = 0;
  if (d < 0 && animOf(e, 'back')) setAnim(e, 'back'); else if (d) setAnim(e, m.a);
  const r = d ? F.step(e, s * d * m.sp * (d < 0 ? 0.8 : m.fast)) : 0; if (e.mv !== m) return;   // (a hop over a kerb took it on)
  if (r || !d || m.t >= m.n || p.dead || !e.ground || (e.cd !== undefined && e.cd <= 0)) { const cd = e.cd; endMove(e); if (cd !== undefined) e.cd = cd; e.idleN = 0; }
}
// at liberty and standing: after a moment it does something about it
function restless(e, st) {
  if (e.anchored || e.placedStill || e.noNav || e.hang || e.harmless || e.untargetable || e.perch || e.goal || st.rooted || st.fly || NOPUSH_F[e.fam] || !e.ground || e.tg || e.wvT > 0) { e.idleN = 0; return; }
  if (!/^(idle|wait|stand|rest|ready)$/.test(e.state || 'idle') || Math.abs(e.x - (e.idleX ?? e.x)) > 0.2) { e.idleN = 0; e.idleX = e.x; return; } e.idleX = e.x;
  if (++e.idleN < (e.idleM || (e.idleM = irnd(9, 20)))) return;
  const p = G.player, dx = p.x - e.x, adx = Math.abs(dx); if (p.dead || adx > 230 || Math.abs(p.y - e.y) > 50 || (!(e.cd > 8) && e.idleN < 34) || !F.aware(e) || F.queued(e, 30)) return;
  const g = gaitOf(e); if (!g) return; e.idleM = irnd(9, 20); e.idleN = 0;
  const sty = F.style(e), far = sty === 'ranged', lo = far ? 90 : st.w + 26, hi = far ? 170 : 96, open = G.sip || (p.face === Math.sign(dx) && adx > 30);
  let dir = adx > hi ? 1 : adx < lo + 6 ? -1 : Math.random() < 0.55 ? 1 : -1; if (open || (far && adx > 125) || (!(e.cd > 8) && adx > lo + 6)) dir = 1;   // (rested, near, and still standing there: its feet have stopped a hand short of its reach, and it takes the step)
  if (dir < 0 && sty === 'heavy' && adx > 40) dir = 1;   // (a caster keeps its distance by its own drill: between spells it is the one to come nearer)
  const bait = !open && !far && dir > 0 && adx > lo + 14 && adx < hi + 10 && Math.random() < 0.45;
  if (dir < 0 && adx < lo && sty !== 'heavy' && !far && Math.random() < 0.4 && F.hopBack(e, 0.9)) return;
  e.mv = { ...mv(e, 'pace'), a: g[0], sp: g[1], fast: open ? 1.5 : 1, dir, bait, lo: bait ? lo - 4 : lo, hi, n: irnd(16, 34) };
}
// TURNS: other ways a kind strikes with the clips it has. One line in its stats, turns: { far: [...], near: [...], air: [...] },
// and the core plays them between its own blows: far when he is out of its reach, near when he is in it, air for a flier. A kind
// that has one blow only gets a set without asking (turns: false: none). None comes twice running if it has another
const TURN = {
  rush: (e, adx, reach) => adx < reach + 100 && F.act(e, 'rush', { dash: clamp((adx - reach + 18) / 13, 1.6, 5), stick: 10 }),
  charge: (e, adx) => adx < 230 && F.act(e, 'charge', { dash: 3.4, charge: 44, wind: 34, tell: 'heavy', stick: 16, wall: 54 }),   // straight on; a wall leaves it dazed
  leap: (e, adx) => adx < 170 && F.act(e, 'leap', { leap: 4.6, wind: 26, stick: 14 }),   // down on the place he is at: walk out from under it
  twice: (e) => F.act(e, 'twice', { twice: irnd(16, 26), dash: 1 }),   // the second beat held back
  held: (e) => F.act(e, 'held', { wind: irnd(42, 58), dash: 1.6, tell: 'heavy', dmg: 1.25 }),   // a long windup, let go when he has already jumped
  low: (e) => F.act(e, 'low', { low: 1, wind: 28, dash: 1.8 }),   // at the shins: jump it
  feint: (e) => F.feint(e, (q) => F.act(q, 'rush', { dash: 3.2, stick: 12 })),
  behind: (e) => F.leapOver(e, (q) => F.act(q, 'behind', { wind: 20 })),
  guard: (e) => F.guardUp(e, irnd(44, 70), (q) => F.act(q, 'riposte', { wind: 18, dash: 2.6 })),
  swoop: (e) => F.swoop(e, {}),
};
const EASY = { far: ['rush'], near: ['twice'], air: ['swoop'] };
function second(e, st) {
  if (st.turns === false || st.rooted && !st.turns || e.anchored && !st.turns || e.placedStill && !st.turns || e.hang || e.harmless || e.untargetable || e.perch || e.goal || e.tg || NOPUSH_F[e.fam] && !st.turns || (!e.ground && !st.fly) || !liberty(e) || G.player.dead || (e.secT || 0) > G.tick || owes(e) || !(e.cd <= 14)) return false;
  const R = blows(e), T = st.turns || (R.melee <= 1 && R.all <= 1 ? EASY : null); if (!T || !F.seen(e, 0) || !F.aware(e)) return false;
  const adx = Math.abs(F.dx(e)), dy = F.dy(e); let L = null, reach = 0;
  if (st.fly) { if (!T.air || adx > 150 || dy < 10 || dy > 190 || R.all && !(e.ownT > (e.airT || 0)) && G.tick - (e.airT || 0) < 420) return false; if (!e.did && R.all) return false; L = T.air; }   // (between two dives its own blow, however slow it is to come)
  else {
    const an = R.own && animOf(e, R.own), live = an && liveOf(an); if (!live || Math.abs(dy) > 26) return false;
    for (const b of hitsAt(an, live[0]).concat(hitsAt(an, live[1]))) reach = Math.max(reach, b[0] + b[2]);
    if (adx > reach + 18 && adx < reach + 170 && gaitOf(e)) L = T.far; else if (adx < reach && e.did) { if (Math.random() < 0.5) { e.secT = G.tick + 40; return false; } L = T.near; }
  }
  if (L && !e.did && (G.player.vx || 0) * Math.sign(e.x - G.player.x) > 0.8) L = L.filter((n) => n === 'rush' || n === 'charge' || n === 'swoop' || n === 'twice' || n === 'low');   // he is coming at it already: no leap over a man who will be under it, no feint
  if (!L || !L.length) return false; const pick = L.length > 1 ? L.filter((n) => n !== e.lastT) : L, n = pick[irnd(0, pick.length - 1)];
  if (!TURN[n] || !TURN[n](e, adx, reach)) { e.secT = G.tick + 20; return false; }
  e.lastT = n; e.airT = G.tick; e.secT = G.tick + irnd(110, 200); return true;
}
// a blow of a clip it has, flown: the windup drawn out to m.wind, the live frames with whatever carries it, the second beat, the end
function acting(e, st, m) {
  const o = m.o, an = animOf(e, m.anim); if (!an || e.anim !== m.anim) return endAct(e, m); const beat = (hd) => { m.hd = hd; };
  const fi = animAt(an, Math.min(e.at, m.len - 1))[0], bd = an.strikes && an.body && an.body[fi]; if (bd && bd.length === 2) { e.box = [e.x + e.face * bd[0] - st.w, e.y - bd[1], st.w * 2, bd[1]]; m.boxed = true; }
  if (o.each) o.each(e, fi);
  if (m.ph === 0) {   // the windup: its frames first, then its last one held
    if (e.at >= m.pre) e.at = m.pre - 1; const left = m.wind - m.t; if (left > m.wind * 0.35 && !o.leap) F.face(e);
    if (!m.told && (e.at >= m.pre - 1 || left <= 22)) { m.told = true; F.telegraph(e, m.heavy ? 'heavy' : 'glint', Math.max(6, left), { hold: false, tip: (hitsAt(an, m.live[0]) || [])[0] }); }
    if (left > 0) return;
    if (o.leap) { const T = Math.max(20, o.leap / 0.125), dx = G.player.x + clamp((G.player.vx || 0) * T * 0.35, -30, 30) - e.x; F.face(e); F.jump(e, o.leap, clamp(dx / T, -4.2, 4.2)); m.ph = 1; m.up = 0; sfx('jump'); F.trail(e, 24); return; }
    if (o.charge) { m.ph = 3; m.run = o.charge; F.trail(e, o.charge); sfx('dash'); return; }
    m.ph = 2; e.at = m.pre; beat(false); m.sp = o.dash || 0; if (m.sp > 2) F.trail(e, 12); sfx(m.heavy ? 'swingHeavy' : 'swing'); return;
  }
  if (m.ph === 1) {   // in the air: gathered as it goes up, the blow out as it comes down
    m.up++; if (e.vy < 0.4 && !e.ground) { e.at = m.pre - 1; return; }
    if (e.at < m.pre) { e.at = m.pre; sfx(m.heavy ? 'swingHeavy' : 'swing'); } if (e.at >= m.end - 1 && !e.ground) e.at = m.end - 1; hitting(e, an, m);
    if (e.ground && m.up > 6) { e.vx = 0; m.ph = 4; e.at = Math.max(e.at, m.end - 1); m.land = 3; if (F.seen(e, 0)) { spawnFx('dust', e.x - 8, e.y); spawnFx('dust', e.x + 8, e.y); sfx('land'); } if (m.heavy) G.shake = Math.max(G.shake, 3); } return;
  }
  if (m.ph === 3) {   // the charge: straight on, no turning; the blow is live all the way, a wall ends it badly for it
    e.at = m.pre + (m.t >> 1) % Math.max(1, m.end - m.pre); hitting(e, an, m); e.straight = true; const r = F.step(e, e.face * (o.dash || 3.4)); e.straight = false; if (m.t % 5 === 0) spawnFx('dust', e.x - e.face * 10, e.y);
    if (r) { m.ph = 5; m.daze = o.wall ?? 50; e.at = m.len - 1; G.shake = Math.max(G.shake, 4); sfx('thud'); spawnFx('dust', e.x + e.face * st.w, e.y); if (animOf(e, 'hurt')) { m.anim = e.anim = keyOf(e, 'hurt'); e.at = 0; } } else if (--m.run <= 0) { m.ph = 4; e.at = m.end; } return;
  }
  if (m.ph === 5) { if (e.at >= animLen(an) - 1) e.at = animLen(an) - 1; if (--m.daze <= 0) endAct(e, m); return; }
  if (m.ph === 2) {
    if (m.sp) { const adx = Math.abs(G.player.x - e.x), ahead = (G.player.x - e.x) * e.face > 0; if (!ahead || adx > st.w + 12) { if (F.step(e, e.face * m.sp)) m.sp = 0; } m.sp *= 0.93; }
    if (e.at < m.end) { hitting(e, an, m); return; } m.ph = 4;
  }
  if (m.land > 0) { m.land--; hitting(e, an, m); }
  if (m.beats > 1) {   // the second beat: it gathers again where it stands, turned to him, and holds it
    m.beats--; m.ph = 0; m.told = false; m.wind = m.t + Math.max(12, o.twice); m.hd = false; e.at = Math.max(0, m.pre - 6); return;
  }
  if (e.at >= m.len - 1) { e.at = m.len - 1; m.st = (m.st || 0) + 1; if (m.st > (o.stick || 0)) endAct(e, m); }
}
function hitting(e, an, m) {
  if (m.hd) return; const i = animAt(an, Math.min(e.at, m.len - 1))[0], dmg = Math.max(1, Math.round(fst(e).atk * (m.o.dmg ?? 1)));
  for (const b of hitsAt(an, i)) { const c = m.o.low ? [b[0], Math.max(b[1], -18), b[2], Math.min(18, b[3])] : b; if (F.strike(e, c, dmg)) { m.hd = true; break; } }
}
function endAct(e, m) { F.releaseToken(e); if (m.boxed) e.box = null; e.tg = null; const cd = m.o.cd ?? irnd(40, 66); endMove(e); e.cd = Math.max(e.cd || 0, cd); }
// a flier's dive (F.swoop)
function swooping(e, st, m) {
  const o = m.o, an = animOf(e, e.anim), live = an && liveOf(an); F.face(e);
  if (m.ph === 0) { const hy = Math.min(m.y0, m.ty - 90), dx = m.tx - e.x; e.x += clamp(dx * 0.12, -3.4, 3.4); e.y += clamp((hy - e.y) * 0.1, -2, 2); if (live && e.at >= startOf(an, live[0])) e.at = startOf(an, live[0]) - 1; if (m.t < m.wind) return; m.ph = 1; m.vx = clamp(dx / 24, -1.6, 1.6); m.vy = 1; sfx('dash'); F.trail(e, 20); return; }
  if (m.ph === 1) {
    m.vy = Math.min(m.sp, m.vy + 0.5); if (live) { const a = startOf(an, live[0]), z = startOf(an, live[1] + 1); if (e.at < a || e.at >= z) e.at = a; } e.x += m.vx;
    if (!m.hd && F.strike(e, o.box || [-st.w - 2, -st.h, st.w * 2 + 4, st.h + 2], Math.max(1, Math.round(st.atk * (o.dmg ?? 1))))) m.hd = true; const f = floorAt(e.x, e.y - 2, e.y + m.vy + 1);
    if (f !== null || m.t > m.wind + 90) { if (f !== null) { e.y = f; spawnFx('dust', e.x - 6, e.y); spawnFx('dust', e.x + 6, e.y); sfx('thud'); G.shake = Math.max(G.shake, 2); } m.ph = 2; m.n = m.t + (o.stick ?? 34); if (animOf(e, 'alight')) { m.sits = true; setAnim(e, 'alight'); } } else e.y += m.vy; return;   // (a kind with an `alight` clip plays its landing; any other holds the last key of its dive)
  }
  if (m.ph === 2) { if (an && !m.sits) e.at = animLen(an) - 1; if (m.t > m.n) { m.ph = 3; if (m.sits) setAnim(e, 'idle'); } return; }
  e.y -= 1.8; if (e.y <= m.y0 || m.t > m.n + 70 || solid(e.x, e.y - st.h - 2)) { F.releaseToken(e); const cd = o.cd ?? irnd(60, 100); endMove(e); e.cd = Math.max(e.cd || 0, cd); }
}
// hold one frame of an animation
function showFrame(e, name, i) { const an = animOf(e, name); if (!an) return; name = keyOf(e, name); if (e.anim !== name) { e.anim = name; e.fi = -1; } e.at = startOf(an, Math.min(i, an.frames.length - 1)); }
const SWEEP = ['sweep', 'cleave', 'attack', 'cut', 'bash', 'lash', 'chop', 'swing', 'slash', 'thrust', 'stab'];
const pickAnim = (e, list) => { for (const a of list) if (animOf(e, a)) return a; return null; };
function endMove(e) {
  const m = e.mv; e.mv = null; e.vx = 0; e.state = m.s0; e.anim = animOf(e, m.a0) ? m.a0 : 'idle'; e.at = 0; e.fi = -1; e.hd = false; e.bump = 0; e.wait = 0;
  if (m.k === 'vault' || m.k === 'drop') e.cd = Math.min(e.cd ?? 0, 10);
  F.face(e); if (m.after) m.after(e);
}
// three quick blows that it neither blocked nor shrugged: a light foe hops clear (or vaults him), an armoured one sweeps
function streak(e, a, dmg) {
  if (e.boss || dmg <= 0 || a.cls === 'heavy') return; const st = fst(e);
  e.hs = G.tick - (e.hsT ?? -999) < 45 ? (e.hs || 0) + 1 : 1; e.hsT = G.tick; if (e.hs < 3 || e.esc > G.tick || e.mv) return;
  e.hs = 0; e.esc = G.tick + 200;
  if (st.fly) { const s = Math.sign(e.x - G.player.x) || 1; e.vx = s * 3.2; e.vy = -2.4; e.reel = 0; F.trail(e, 14); return; }
  if (!e.ground) return;
  // (a kind with no such blow painted never strikes unseen: it shrugs the blows off and its own next move, with its own tell, comes early)
  if ((F.style(e) === 'heavy' || st.armour) && !pickAnim(e, SWEEP)) { e.reel = 0; e.hyper = Math.max(e.hyper || 0, 40); e.cd = Math.min(e.cd ?? 0, 10); return; }
  if (F.style(e) === 'heavy' || st.armour) { e.reel = 0; e.mv = mv(e, 'sweep'); F.telegraph(e, 'heavy', 32, { hold: false }); return; }
  e.reel = 0; if (!F.hopBack(e, 1.2)) { if (F.agile(e)) F.vault(e, G.player.x - Math.sign(e.x - G.player.x) * 40); }
  if (e.mv) { e.mv.after = (q) => { q.cd = Math.min(q.cd ?? 0, 8); }; spawnFx('dust', e.x, e.y); }
}
// the windup of every marked blow is held a moment, with its glint (heavy blows: the crimson tell)
function autoTell(e, st) {
  if (e.boss || e.mv) return; const an = F.an(e); if (!an) return;
  if (e.anim !== e.tgA || e.at < (e.tgAt ?? 0)) { e.tgA = e.anim; e.tgDone = false; } e.tgAt = e.at;
  const sp = SPRINGS[e.kind + ':' + e.anim]; if (sp && e.ground && e.wu > 0 && e.at === Math.max(1, sp.at - 1) && e.wu < sp.at - 1 + sp.n) { F.telegraph(e, tellOf(e), sp.at - 1 + sp.n - e.wu, { hold: true }); return; }
  const f = firstHit(an), a0 = f ? startOf(an, f[0]) : LANDS[e.kind + ':' + e.anim]; if (!(a0 > 0)) return;
  if (e.wu > 0 && e.wu < FLOOR && e.at === a0 - 1 && !e.reel && (e.ground !== false || st.fly)) { if (e.tg) { e.tg.n = Math.max(e.tg.n, e.tg.t + FLOOR - e.wu); e.tg.hold = true; } else F.telegraph(e, tellOf(e), FLOOR - e.wu, { tip: f && f[1] }); return; }   // never sooner than this, whatever its clip says
  if (e.tgDone || e.tg || !f || f[0] < 1) return;
  if (animAt(an, e.at)[0] !== f[0] - 1) return; e.tgDone = true;
  const k = tellOf(e); F.telegraph(e, k, k === 'heavy' ? 20 : 10, { tip: f[1] });
}
// fliers ease apart in the air (28 px), the higher one rising: so a moth never sits on a bat
function airSpace(e, st) {
  let px = 0, py = 0;
  for (const o of G.enemies) { if (o === e || o.dead || o.dying || !o.fam || !fst(o).fly || o.hang) continue; const dx = e.x - o.x, dy = e.y - o.y, d = Math.hypot(dx, dy); if (d >= 28) continue; const k = (28 - d) / 28; px += (dx ? Math.sign(dx) : e.sid || 1) * k; py += (dy ? Math.sign(dy) : -(e.sid || 1)) * k; }
  if (!px && !py) return; const nx = e.x + clamp(px, -1, 1), ny = e.y + clamp(py, -1, 1); if (st.ghost || !solid(nx, ny - st.h / 2)) { e.x = nx; e.y = ny; }
}
// his own space: no foe on his floor stands inside him (half its width and 8 px), but one in the middle of a blow
function standOff(e, st) {
  const p = G.player; if (p.dead || noPush(e) || e.ground === false || Math.abs(p.y - e.y) > 30) return;
  if (ATK_RE.test(e.state || '') || ATK_RE.test(e.anim || '') || e.tg) return;
  const dx = e.x - p.x, s = Math.sign(dx) || e.sid || 1, ad = Math.abs(dx), gap = halfW(e) + 8;
  if (ad < gap) F.nudge(e, s * Math.min(1.5, gap - ad));
}
// every tick, for every foe of a family: spacing, a stuck walker set free, the pack's flanker sent over
function choreo(e, st) {
  if (e.anchored) return;
  if (e.redT > G.tick && !(e.trail > 0) && G.tick % 4 === 0) F.afterimage(e, 'ghostR', 9);
  if (e.trail > 0) { e.trail--; if (e.trail % 2 === 0) F.afterimage(e, e.trailTint || 'ghost', 10); } else e.gx = undefined;
  if (e.hyper > 0) e.hyper--;
  if (st.fly && !e.boss && !e.hang) airSpace(e, st);
  if (e.mv || st.fly || e.boss) return;
  F.separate(e, 24); standOff(e, st);
  if (e.raiding) return;   // it is making for what he keeps, not for him: no path to him, no stuck turn toward him
  if ((G.tick + (e.sid === 1 ? 6 : 0)) % 12 === 0 && (Math.abs(e.x - (e.px0 ?? 1e9)) < 3 || (Math.abs(F.dy(e)) >= 40 && Math.abs(F.dx(e)) < 100))) pathfind(e, st);   // standing, or milling about under (or over) him
  if ((G.tick + (e.sid === 1 ? 6 : 0)) % 12 === 0) e.px0 = e.x;
  // stuck: walking 18 ticks for under a pixel of way
  const h = e.sh || (e.sh = []);
  if (!e.ground || e.tech || e.tg || !(WALK_RE.test(e.state || '') || liberty(e) && WALK_RE.test(e.anim || ''))) { h.length = 0; return; }   // (a windup that holds a walking pose is no walk)
  h.push(e.x); if (h.length < 19) return; h.shift(); if (Math.abs(h[17] - h[0]) >= 1) return; h.length = 0;
  if (F.navStep(e, e.face * 2) === 0 && e.mv) return;
  const s = Math.sign(F.dx(e)) || e.face; if (s !== e.face && !F.step(e, s * 2)) { e.face = s; return; }
  if ((DRILL[e.fam] || st.drill) && e.state === 'walk') { e.state = 'idle'; setAnim(e, 'idle'); e.wait = 12; }   // a drill decides again from idle
  else if (!F.hopBack(e)) e.face = -e.face;   // any other family keeps its own state: a hop back, or it turns about
}
function flank() {
  if (G.tick % 20) return; const p = G.player; if (p.dead) return;
  for (const side of [-1, 1]) {
    let mine = [], other = 0;
    for (const e of G.enemies) {
      if (e.dead || e.dying || e.asleep || e.boss || !e.fam || Math.abs(e.y - p.y) > 40 || Math.abs(e.x - p.x) > 170) continue;
      if (Math.sign(e.x - p.x) === side) { if (e.ground && !fst(e).fly) mine.push(e); } else other++;
    }
    if (mine.length < 2 || other) continue;
    mine.sort((a, b) => Math.abs(b.x - p.x) - Math.abs(a.x - p.x));
    for (const e of mine.slice(0, -1)) if (F.agile(e) && !e.mv && FREE_ST.test(e.state || '') && !(e.flankT > G.tick) && F.vault(e, p.x - side * irnd(34, 50))) { e.flankT = G.tick + 240; break; }
  }
}
// the layer's marks: afterimages behind the foes, tells in front
export function drawGhosts(ctx, cx, cy) {
  const L = G.ghosts; if (!L || !L.length) return;
  const p = G.player;
  for (const g of L) { if (g.t > g.life / 2 && (G.tick + g.t) & 1) continue; if (Math.abs(g.x - p.x) < 14 && Math.abs(g.y - p.y) < 40) continue; /* never over him */ if (!ART.atlases[g.atlas]) continue; tints(g.atlas); draw(ctx, g.atlas, g.frame, g.x - cx, g.y - cy, g.flip, g.tint); }
}
function tints(atlas) { twoTone(atlas, 'ghost', '#4c3a6a', '#2c2142', 60); twoTone(atlas, 'ghostR', '#5e0818', '#2a0410', 60); twoTone(atlas, 'ghostG', '#6e4312', '#3b2010', 60); twoTone(atlas, 'tell', '#ffd84a', '#ff7a6a', 60); twoTone(atlas, 'tellO', '#ff7a6a', '#ff7a6a', 60); }
const px = (ctx, x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
const DIAG = [[-2, -2], [2, -2], [-2, 2], [2, 2]];
function star(ctx, x, y, n, core = '#fff7d6', arm = '#ffd84a') { px(ctx, x - n, y, n * 2 + 1, 1, arm); px(ctx, x, y - n, 1, n * 2 + 1, arm); px(ctx, x, y, 1, 1, core); }
export function drawTells(ctx, cx, cy) {
  for (const e of G.enemies) {
    const tg = e.tg; if (!tg || e.dead || tg.ring === false) continue; const st = e.fam ? fst(e) : { w: e.hw || 8, h: e.h || 40 }, b = tg.tip;
    const socket = tg.socket && b;   // a tip baked on the posed weapon may be overhead or behind the body
    const reachX = b ? Math.min(b[0] + b[2] * 0.5, st.w + 14) : st.w + 6, tx = e.x + e.face * (socket ? b[0] + b[2] / 2 : Math.max(st.w - 2, reachX)) - cx;   // on the steel, at the hand's end of the blow
    const ty = (socket ? e.y + b[1] + b[3] / 2 : st.h < 34 ? e.y - st.h - 8 : clamp(b ? e.y + b[1] + b[3] / 2 : e.y - st.h * 0.6, e.y - st.h + 4, e.y - 10)) - cy;   // over a low body, where it is not lost on the floor
    const n = [2, 4, 4, 3, 2, 1][Math.min(5, Math.floor((tg.t / Math.max(1, tg.n)) * 6))];
    if (tg.k === 'glint') { star(ctx, tx, ty, n); if (n > 3) for (const [i, j] of DIAG) px(ctx, tx + i, ty + j, 1, 1, '#ffd84a'); }
    else {
      star(ctx, tx, ty, n + 2, '#fff7d6', (tg.t >> 2) & 1 ? '#ff7a6a' : '#ffd84a'); px(ctx, tx - 1, ty - 1, 3, 3, '#fff7d6');
      if (tg.t < 14) { const q = 20 - tg.t; for (const [i, j] of DIAG) for (let m = 0; m < 3; m++) px(ctx, tx + (i / 2) * (q - m), ty + (j / 2) * (q - m), 1, 1, m ? '#ffd84a' : '#fff7d6'); }   // four sparks drawn in to the steel
      const r = Math.min(st.w + 22, 8 + tg.t * 1.4), ry = Math.max(2, r * 0.22), gx = e.x - cx, gy = e.y - cy;
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; px(ctx, gx + Math.cos(a) * r - 1, gy + Math.sin(a) * ry - 1, 4, 1, i & 1 ? '#ff7a6a' : '#ffd84a'); }
    }
  }
  const R = G.runes; if (!R || !R.length) return;
  for (const r of R) {
    r.t++; const c = (r.t >> 2) & 1 ? '#ff7a6a' : '#ffd84a', x = r.x - cx, y = r.y - cy, k = Math.min(1, r.t / Math.max(1, r.n * 0.6));
    if (r.to) { const dx = r.to[0] - r.x, dy = r.to[1] - r.y, d = Math.hypot(dx, dy), m = Math.floor((d * k) / 6); for (let i = 1; i <= m; i++) px(ctx, x + (dx / d) * i * 6, y + (dy / d) * i * 6, 1, 1, c); continue; }
    const hw = Math.round(r.w / 2); px(ctx, x - hw, y - 1, r.w, 1, c);
    for (let i = -hw; i <= hw; i += 4) px(ctx, x + i, y - 2 - Math.round(3 * k * ((i / 4) & 1 ? 1 : 0.5)), 1, 1 + Math.round(2 * k), i % 8 ? '#ffd84a' : '#fff7d6');
  }
  G.runes = R.filter((r) => r.t < r.n);
}

// ---------------------------------------------------------------- appearing
export function makeFoe(kind, x, y, lv, zone, o = {}) {
  const fam = FAMILIES[KINDS[kind].family], e = { fam: fam.id, kind, atlas: atlasOf(fam), lv, zone, x, y, vx: 0, vy: 0, face: x < G.player.x ? 1 : -1, state: 'idle', anim: 'idle', at: 0, flash: 0, cd: irnd(30, 70), ground: false, t: 0, ...o };
  e.hp = e.hpMax = fst(e).hp; need(e.atlas); prepareDeath(kind); if (fam.init) fam.init(e, F); G.enemies.push(e); return e;
}
// a zone asks for one of its kinds: true if one came
export function spawnFoe(zone, kind) {
  const K = KINDS[kind], fam = FAMILIES[K.family]; if (!need(atlasOf(fam))) return false;
  const p = G.player, side = Math.random() < 0.62 ? p.face : -p.face, sp = K.spawn || 'edge', L = G.cam.x - 24, R = G.cam.x + G.ww + 24;
  if (sp === 'place') return false;
  for (const sd of [side, -side]) {
    let x = sd > 0 ? R : L, y;
    if (sp === 'edge' || sp === 'earth') {
      if (sp === 'earth') { if (zone.from === 'edge') return false; x = clamp(p.x + sd * rnd(50, 150), zone.x0 + 12, zone.x1 - 12); if (Math.abs(x - p.x) < 40) continue; }
      else if (x <= zone.x0 + 8 || x >= zone.x1 - 8) { x = sd > 0 ? zone.x1 - 10 : zone.x0 + 10; if (Math.abs(x - p.x) < 170) continue; }
      y = floorAt(x, zone.y - 20, zone.y + 20, false); if (y === null) continue;
    } else if (sp === 'air' || sp === 'wave') {
      y = sp === 'wave' ? p.y - rnd(24, 56) : zone.y - rnd(50, 150); if (y < 24 || solid(x, y)) continue;
    } else if (sp === 'ceiling') {
      x = clamp(p.x + sd * rnd(60, 170), zone.x0 + 12, zone.x1 - 12); let c = null; for (let yy = zone.y - 40; yy > zone.y - 360 && yy > 0; yy -= 4) if (solid(x, yy)) { c = yy + 4; break; }
      if (c === null) continue; y = c + K.h;
    }
    if (G.enemies.some((o) => Math.abs(o.x - x) < 20 && Math.abs(o.y - y) < 30)) continue;
    const e = makeFoe(kind, x, y, zone.lv || 0, zone, { spawned: sp });
    if (sp === 'earth') { spawnFx('mound', x, y + 1, { front: true }); sfx('rise'); }
    return true;
  }
  return false;
}
// things the castle builder set in a room: { type: 'foe', kind, x, y }
export function placeFoe(o, lv) { if (!KINDS[o.kind]) return null; need(atlasOf(FAMILIES[KINDS[o.kind].family])); return makeFoe(o.kind, o.x, o.y, lv, null, { placed: true, ...(o.opt || {}) }); }   // opt: what its family reads (a lycan's perch)
// the boss of an area: asleep until the arena shuts (or he walks into its field, for the road and the hall)
export function spawnBoss(area, x, y, lv) {
  const B = BOSSES[area]; if (!B || !B.think) return null; need(atlasOf(B));
  const e = { boss: true, area, fam: 'boss', kind: B.id, name: B.name, atlas: atlasOf(B), lv, x, y, vx: 0, vy: 0, face: -1, state: 'idle', anim: 'idle', at: 0, flash: 0, cd: 60, ground: false, t: 0, asleep: true, zone: null };
  e.hp = e.hpMax = fst(e).hp; e.tall = B.tall || fst(e).h + 30; if (B.init) B.init(e, F); G.enemies.push(e); return e;
}

// ---------------------------------------------------------------- being struck
// the first blow it begins is seen through: until it has struck once (or shot), a light blow on it in its windup hurts it and
// does not break it. A heavy blow, or the fire, frost or light it is weak to, still does. (roused: struck before it had done
// anything, it is set the same way until it has)
// (what a blow has made of its body is never put back either: a slime halved is two slimes)
const KEEPS = {}; for (const k of 'hp flash softHit turnT pz hs hsT esc calm ember sz suf bead n kids'.split(' ')) KEEPS[k] = 1;
const steady = (e, a, m) => !!e.fam && a.cls !== 'heavy' && e.sworn === 'i' && !G.byHeel && !(G.tick - a.sureAt < 8) || !!e.fam && !e.did && a.cls !== 'heavy' && !(m > 1 && a.el) && (e.mv ? e.mv.k === 'act' : e.roused || e.wu > 0 && !limp(e) && !e.untargetable && (F.isAttack(e, e.anim || '') || !!e.tg || F.hasToken(e)));
const MULT = (K, tags) => { let m = 1; for (const t of tags) { if (!t) continue; if (K.immune && K.immune.includes(t)) return 0; if (K.weak && K.weak.includes(t)) m *= 1.5; if (K.resist && K.resist.includes(t)) m *= 0.5; } return m; };
// a: { cls, el, dmg, hits, soft, id, kind } ; p: where the blow came from ({ x, y, face })
// While it lands, whatever it knocks or bursts out of the foe (a rat king's rats) is born already in its hits: the same blow,
// still going through G.enemies, would otherwise kill it on the tick it came out
let landing = null;
export function hitFoe(e, a, p, onDown) {
  const was = landing; landing = a.hits || null;
  try { land(e, a, p, onDown); } finally { landing = was; }
}
const BURNS = [['burn', 'fire'], ['frozen', 'ice'], ['chill', 'ice'], ['zap', 'storm'], ['flares', 'holy']];   // what an affliction that ticks on it counts as
function land(e, a, p, onDown) {
  if (e.dead || e.dying || e.untargetable) return;
  const fluid = F.fluid(e);
  const st = fst(e), fam = famOf(e), read = unveil(e), down = reeling(e), crit = read || sureBlow(a) || (!a.echo && Math.random() * 100 < stat('lck') * 1.5 + gift('crit')), m =   // core: + gift('crit') (arms and harness)
    MULT(st, [a.cls, a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind, a.el]);
  const raw0 = m === 0 ? 0 : Math.max(1, Math.round((((a.dmg ?? atkPower()) + (a.quiet ? 0 : irnd(0, 2))) * (crit && !a.quiet ? 2 : 1) - (a.pierce || armourGone(e) || down ? 0 : st.def || 0)) * m * afflictMult(e)));   // core: a.pierce (arms that go through armour); a curse or acid on it (src/afflict.js)
  const raw = a.echo ? Math.max(1, a.dmg) : raw0 && !a.quiet ? raw0 + struck(e, raw0, a) : raw0;   // an echo is a set number (its blow's crit, weakness, curse and armour are in it already) and never shatters   // a blow on a foe frozen solid shatters it
  const all = down && !a.quiet ? reelBite(e, raw) : e.boss && fam?.incoming ? fam.incoming(e, raw, a) : raw, pet = e.boss && a.fam, dmg = pet && all > e.hp - 2 ? Math.max(1, Math.floor(e.hp - 2)) : all;   // (a familiar never takes the last of a lord: that is Straker's own to do)
  const dir = Math.sign(e.x - p.x) || p.face, b = box(e), hy = clamp(p.y - 30, b[1] + 6, b[1] + b[3] - 6);
  // A blow that is TURNED (a guard, a shell, a parry, a ward) must never read as one that landed: the foe is not flashed red
  // and does not bleed; steel rings off it, pale, for three ticks. (A lord's guards are his own module's.)
  const f0 = e.flash, s0 = e.softHit, turned = () => { if (a.quiet) return; if (!e.boss) { e.flash = f0; e.softHit = s0; e.turnT = 3; if (e.goal) e.calm = G.tick + 200; } impact(e.x - dir * (e.rings || 2), hy, 'stab', dir, false, e.boss && !e.rings ? fluid : 'silver'); sfx('shield'); };   // (e.rings: how far before him a lord's guard of steel stands)
  if (a.hits) a.hits.add(e); if (a.soft || a.echo || a.quiet) { if (!(e.flash > 0 && !e.softHit)) { e.flash = 5; e.softHit = true; } } else { e.flash = 6; e.softHit = false; }
  if (pet && e.hp <= 2) { turned(); return; }
  if (e.warded) { if (!a.quiet) { turned(); number(e.x, b[1] - 8, 'NO', '#8f98b5'); } return; }   // a scenario's warded one: nothing touches him while his stones stand (src/scenario.js)
  const m0 = e.boss || a.quiet ? null : e.mv, set = !e.boss && !down && steady(e, a, m);   // set: in the windup of its first blow, and a light one does not break it
  if (m0) {
    if (m0.k === 'guard' && a.cls !== 'heavy' && !a.soft && (p.x - e.x) * e.face > 0) { m0.turned = true; turned(); shakeBlow(e, st, a, 0); return; }
    if (m0.k === 'pace' || m0.k === 'show' || m0.k === 'guard' || (m0.k === 'act' && !set && (m0.ph === 0 || m0.ph >= 4) && !st.armour && !(e.hyper > 0))) { F.releaseToken(e); e.tg = null; const c = e.cd; if (m0.boxed) e.box = null; endMove(e); e.cd = m0.k === 'act' ? Math.max(c || 0, 20) : c; }
  }
  const start = !e.boss && !a.quiet && !a.soft && !a.echo && !set && !e.did && !e.roused && !e.mv && a.cls !== 'heavy' && e.fam && (e.ground || st.fly) && !e.hang && !st.rooted && !e.anchored && !e.placedStill && !e.untargetable && !e.asleep && !limp(e) && dmg < e.hp && e.hpMax > dmg * 2;
  const was = (set || start) && { ...e };
  if (!(down && dmg < e.hp && !a.quiet) && ((!a.quiet && e.counterArt && defend(e,a,F)) || fam && fam.hit && fam.hit(e, dmg, a, F) === false)) { turned(); if (!e.boss) shakeBlow(e, st, a, 0); return; }   // a guard, a shell, a parry
  if (was && set && (!e.mv || e.mv === m0) && dmg < e.hp && limp(e) && !LIMP.test(was.state || '')) { for (const k in was) if (!KEEPS[k]) e[k] = was[k]; F.claimToken(e, 1, 120); }
  if (e.numb > 24 && !a.quiet) e.numb = e.stun = Math.max(24, e.numb - 20);   // (a blow brings a man who stands stunned by a bell nearer to himself)
  e.sore = !!st.weak && (a.quiet ? BURNS.some(([k, t]) => e.af && e.af[k] && st.weak.includes(t)) : [a.cls, a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind, a.el].some((t) => t && st.weak.includes(t))); e.whole = !a.quiet && dmg >= e.hpMax * 0.7;   // (for the Hunter's Book)
  e.hp -= dmg; if (a.onHit && dmg > 0) a.onHit(e, dmg, crit);   // core: the weapon's special (src/player.js)
  if (a.quiet) { number(e.x + rnd(-6, 6), b[1] - 4, dmg, a.col || '#ffffff', a.big); if (e.hp <= 0) kill(e, dir, onDown, b, fluid); return; }   // a burn, a venom, an arc: a number in its colour, nothing else
  number(e.x, b[1] - 8, dmg || 'NO', crit ? '#ffd84a' : a.col || (m > 1 ? '#ffb35a' : m < 1 ? '#8f98b5' : '#ffffff'), crit);
  const hx = b[0]+b[2]/2;
  impact(hx - dir * 2, hy, a.cls, dir, a.cls === 'heavy' || crit, fluid);
  if (st.bleeds !== false && !st.bloodless) blood(hx, hy, a.cls === 'heavy' ? 10 : 5, dir, 1, fluid);
  if (!a.soft) { G.freeze = Math.max(G.freeze, a.cls === 'heavy' ? 6 : a.thump ? 5 : 3); G.shake = Math.max(G.shake, a.cls === 'heavy' ? 5 : a.thump ? 3 : 2); }
  if (e.hp <= 0) { kill(e, dir, onDown, b, fluid); return; }
  hurtSound(e, a.cls === 'heavy', st.armour || fluid === 'silver' || fluid === 'oath');
  if (start && !e.mv && !e.dying) {   // struck before it has done anything: it is not beaten where it stands. It gets clear of the next one and answers, or (the heavy) stands it and answers
    for (const k in was) if (!KEEPS[k]) e[k] = was[k]; e.roused = true; e.reel = 0;
    if (st.fly) { e.mv = { ...mv(e, 'dart'), vx: dir * 5, vy: -2.4, n: 16, after: (q) => { q.cd = 0; } }; F.trail(e, 14); }
    else if (F.style(e) !== 'heavy' && F.hopBack(e, 1.15)) e.mv.after = (q) => { q.cd = 0; if (q.wait > 0) q.wait = 0; }; else { e.hyper = Math.max(e.hyper || 0, 34); e.cd = 0; if (e.wait > 0) e.wait = 0; }
    return;
  }
  if (!st.armour && !e.boss && !(e.hyper > 0) && !e.mv && !set) { e.reel = st.reel ?? 10; e.vx = dir * (a.cls === 'heavy' ? 2.6 : 1.4); }
  if (down) return;
  shakeBlow(e, st, a, dmg, a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind, !e.boss || dmg >= raw * 0.6);
  if (!a.soft && !a.echo && !a.combo && !set) streak(e, a, dmg);   // (echoes, a familiar's stabs and an art's cuts never count toward the hit-streak escape: the last of them must not whiff)
}
// Some deaths trigger more blood on later animation frames. Bind the colour
// to their helpers, never to the room (several deaths can overlap).
const deathKits = new Map();
function deathKit(fluid, e) {
  if (e?.kind === 'sumpglutton') {
    // The grounded death clip drops on its baked slam key. Preserve the airborne landing too.
    const kit = Object.create(deathKit(fluid));
    kit.sfx = name => familySound(e,name);
    return kit;
  }
  if (deathKits.has(fluid)) return deathKits.get(fluid);
  const kit = Object.create(F);
  kit.sfx = name => { if (name !== 'groan' && name !== 'squelch') sfx(name); };
  kit.blood = (x,y,n,dir,force) => blood(x,y,n,dir,force,fluid);
  kit.spawnFx = (name,x,y,opts) => spawnFx(name,x,y,
    name === 'burst' || name === 'burst_big' ? {...opts,fluid} : opts);
  deathKits.set(fluid,kit);
  return kit;
}
function kill(e, dir, onDown, struck, fluid) {
  const st = fst(e), fam = famOf(e); e.hp = 0; deathSound(e);
  if (e.zone) e.zone.alive--; G.save.kills++; if (!e.noSpoils) gainXp(Math.round(st.xp * (1 + gift('xp') / 100)), e.boss ? undefined : e.lv || 0); onKill();
  if (G.deeds) G.deeds(e, (e.sore ? 1 : 0) | (reeling(e) || e.whole ? 2 : 0) | (G.byHeel ? 4 : 0));   // the Hunter's Book and the gold corners (src/hunt.js)
  codexKill(e.kind);   // one of the Unquiet Wake or the Forty Portents goes into the book (src/lore.js)
  const g = st.gold, gm = 1 + gift('gold') / 100, y = e.y - Math.min(30, st.h / 2);
  if (!e.noSpoils) {   // what a scenario keeps sending (src/scenario.js) leaves nothing: no farm
    if (Math.random() < (e.boss ? 1 : 0.7)) for (let i = 0; i < (e.boss ? 8 : irnd(1, 3)); i++) drop('coin', e.x + rnd(-8, 8), y, { v: Math.round(irnd(g[0], g[1]) * gm) });
    if (Math.random() < 0.06) drop('vial', e.x, y);
    { const it = loot(e); if (it) drop('weapon', e.x, y, { item: it, vx: 0, vy: -3.2 }); }
  }
  if (e.boss && onDown) onDown(e);
  if (!st.gentle) scatter(struck,dir,fluid,e.boss);   // (nothing comes off the bell-ringer: he only sits down)
  // The detached body is a visual replacement. Still run family death hooks
  // (stolen coins, summons, lingering hazards and the boss's own timeline).
  e.severed = dismember(e,dir,fluid);
  e.tg = null;   // (a tell he never got to: the dying are not wound on, and it would hang there lit to the end)
  if (fam && fam.die && fam.die(e, deathKit(fluid,e))) { e.dying = true; e.state = 'death'; return; }
  if (st.flame) burstFoe(e, st, F);
  e.dead = true; const b = box(e); debris(e.x, b[1] + b[3] / 2, 10, st.bits || ['#2a2036', '#4c3e58', '#7a6c84', '#a89cac']);
}
// (hoisted, both: src/enemies.js hands its drop over as it loads, which may be before this module has run)
var dropFn, smiteFn;
export function dropWith(fn, hurt) { dropFn = fn; smiteFn = hurt; }
function drop(...a) { if (dropFn) dropFn(...a); }

// ---------------------------------------------------------------- raiders
// A scenario's raider (src/scenario.js 'ward'): e.goal = { x, y, w, hit(e), dead }. It makes for the thing he keeps and
// hacks at it, blow after blow, paying him no mind unless he stands in its way (close, and between it and the thing) or
// strikes it: then it turns and fights him as its family does, a while after each blow, and goes back to the thing once
// he is out of its way. So standing by the thing is not enough: he has to meet them, and turn them. Only a walker raids;
// a thing that flies, or has no blow of its own, fights him as it always does.
const RAID_HASTE = 1.6, RAID_BLOWS = ['attack', 'chop', 'slash', 'cut', 'cleave', 'hack', 'stab', 'thrust', 'jab', 'poke', 'swing', 'bash', 'lash', 'claw', 'bite', 'swipe', 'maul', 'rake'];
function unraid(e) { e.raiding = false; e.state = 'idle'; if (animOf(e, 'idle')) { e.anim = keyOf(e, 'idle'); e.at = 0; e.fi = -1; } e.cd = Math.max(e.cd || 0, 12); }
function raid(e, st) {
  const g = e.goal, p = G.player;
  if (!g || g.dead || st.fly || e.boss || !pickAnim(e, RAID_BLOWS) || (!e.raiding && (!e.ground || !FREE_ST.test(e.state || 'idle')))) { if (e.raiding) unraid(e); return false; }
  if (e.flash > 4) e.calm = G.tick + 200;   // struck: it answers him first
  const dx = g.x - e.x, at = (g.w || 24) / 2 + Math.min(st.w, 10) + 2, pdx = p.x - e.x;
  const inWay = !p.dead && Math.abs(p.y - e.y) < 60 && Math.abs(pdx) < (e.raiding ? 40 : 64) && Math.sign(pdx) === Math.sign(dx) && Math.abs(pdx) < Math.abs(dx);   // at the thing already, only a blow turns it
  if (inWay || (e.calm || 0) > G.tick) { if (e.raiding) unraid(e); return false; }
  if (!e.raiding) { e.raiding = true; e.rStuck = 0; e.rHit = true; }
  if (Math.abs(dx) > at) {   // on its way: its walk, at the clip's own pace, hopping what a walker hops
    e.face = Math.sign(dx) || e.face; e.state = 'walk'; const wa = pickAnim(e, ['walk', 'run', 'move']); if (wa) setAnim(e, wa);
    e.at += RAID_HASTE - 1;   // it hurries: its walk played faster, so the feet keep their footing at the faster pace
    const an = animOf(e, wa), r = F.navStep(e, e.face * clamp(((an && an.speed) || 0.9) * RAID_HASTE, 0.6, 2), { mayDrop: true, drop: false, up: Math.max(climbOf(e, st), 52) });
    if (r && !e.mv) { if (++e.rStuck > 90) { e.calm = G.tick + 300; unraid(e); } } else e.rStuck = 0;
    return true;
  }
  // at it: a blow, a breath, the next; each one that lands is the thing's (its hit says what it costs)
  e.face = Math.sign(dx) || e.face; e.state = 'walk';
  const A = keyOf(e, pickAnim(e, RAID_BLOWS)), an = animOf(e, A), f = an && firstHit(an);
  if (e.anim !== A) { e.anim = A; e.at = 0; e.fi = -1; e.rHit = false; e.rWait = 0; }
  else if (e.at >= animLen(an)) { e.at = animLen(an) - 1; if (++e.rWait > 26) { e.at = 0; e.fi = -1; e.rHit = false; e.rWait = 0; } }
  const i = animAt(an, Math.min(e.at, animLen(an) - 1))[0];
  if (!e.rHit && (f ? i >= f[0] : e.at >= animLen(an) - 2)) { e.rHit = true; g.hit(e); }
  return true;
}

// ---------------------------------------------------------------- every tick
// Additional close-range responses. The family owns its normal state machine.
// Only enter from locomotion and release the token on interruption or recovery.
// Some attacks pass a temporary collision box or spawn a minion. Keep
// cosmetic events attached to the actor whose turn produced them.
let activeFoe = null; const aim = (e = activeFoe) => (e && e.mark && G.room.drawn ? e.mark : G.player);
export function technique(e, st, zombie = false) {
  const pack = zombie ? 'zombie' : ART.atlases[e.atlas]?.orders;
  if (e.boss || (!pack && !e.tech)) return false;
  let turn = e.tech;
  const cancel = () => { e.tech = null; F.releaseToken(e); e.nextTech = e.t + 96; e.freeT = 0; };
  if (turn && (!pack || !need(pack) || e.state !== turn.state || e.anim !== turn.anim || e.mv || e.reel > 0)) {
    cancel(); return false;
  }
  if (!turn) {
    if (e.t < (e.nextTech ?? 20) || owes(e) || G.player.dead || e.tg || e.harmless || e.hang ||
        !/^(idle|walk|stalk|hover|pace|wait|move|run|circle|fly)$/.test(e.state) ||
        !F.seen(e, 0) || (!zombie && !st.fly && !e.ground) || Math.abs(F.dy(e)) > 28) return false;
    const d = Math.abs(F.dx(e));
    if (d > 84 || !need(pack)) return false;
    const choices = (zombie ? ART.atlases[pack].techniques : ART.atlases[pack].kinds)?.[e.kind];
    if (!choices) return false;
    const names = Object.keys(choices), seq = e.techIndex || 0;
    for (let j = 0; j < names.length; j++) {
      const index = (seq + j) % names.length, name = names[index], clip = choices[name];
      if (!Object.values(clip.hit).some(([x,y,w,h]) => d >= x - 4 && d <= x + w + 4 && y < F.dy(e) && y + h > F.dy(e) - 52)) continue;
      if (!F.claimToken(e, 1, 90, 'melee')) return false;
      F.face(e);
      e.techIndex = index + 1;
      turn = e.tech = { state:e.state, anim:e.anim, name, clip, tick:0, frame:0 };
      // the blow's gathering (its third drawing) is held a while longer, never twice the same, and longest where it sweeps wide and tall
      const wide = Object.values(clip.hit).some(([x,,w,h]) => x + w > 70 && h > 40); turn.stay = irnd(0, 8) + (wide ? 10 : 0);
      F.telegraph(e, clip.dur[2] >= 14 ? 'heavy' : 'glint', clip.dur.slice(0,4).reduce((a,b)=>a+b) + turn.stay, {hold:false, tip:clip.hit[4]});
      break;
    }
    if (!turn) return false;
  } else if (turn.frame === 2 && turn.stay > 0) turn.stay--; else turn.tick++;
  const [i, done] = animAt(turn.clip, turn.tick);
  if (done) { cancel(); e.cd = Math.max(12, e.cd || 0); return false; }
  if (!zombie) e.at--; // pause the underlying family pose, including its frame events
  if (i === 4 && turn.frame !== i) sfx(st.armour ? 'swingHeavy' : 'swing');
  turn.frame = i;
  const b = turn.clip.hit[i];
  if (b && !turn.landed) {
    const reach = Math.min(Math.abs(F.dx(e)), b[0]+b[2]);
    let clear = true;
    for (let x=4; x<reach; x+=4) if (solid(e.x+e.face*x, e.y+b[1]+b[3]/2)) { clear=false; break; }
    if (clear && F.strike(e,b,!zombie && kindOf(e).atk >= 14 ? Math.round(st.atk * 0.65) : st.atk)) turn.landed = true;
  }
  return true;
}

// one foe, one tick of it, while a scene plays and the rest of the world waits (src/cine.js): its own mind, and nothing that hurts
export function filmFoe(e) { const fam = famOf(e); e.t++; e.at++; if (e.flash > 0) e.flash--; activeFoe = e; try { fam.think(e, F); } finally { activeFoe = null; } return F; }

// at liberty: it knows when to go. He runs at one that has not struck yet: it begins now, while he is still coming. His back is
// turned on it near by, or he drinks: its rest runs out twice as fast
function keen(e, st, p) {
  if (p.dead || e.harmless || e.untargetable || e.perch) return; const dx = p.x - e.x, adx = Math.abs(dx); if (Math.abs(p.y - e.y) > 50) return;
  if (!e.did && adx < 150 && e.cd > 0 && ((p.vx || 0) * -Math.sign(dx) > 0.8 || (p.atk && adx < 90))) { e.cd = 0; if (e.wait > 0) e.wait = 0; }
  else if (e.cd > 6 && adx < 170 && (G.sip || (p.face === Math.sign(dx) && adx > 24 && !p.atk))) e.cd--;
}
// how far over its feet a body stands, as it is painted at rest (a crest, a hood; a pole held up is let go by)
const headOf = (e) => { const st = fst(e), an = animOf(e, 'idle') || animOf(e, e.anim), f = an && ART.atlases[e.atlas].frames[an.frames[0]]; return clamp(f ? f.oy : st.h, st.h - 6, st.h + 24); };
const REELS = { fam: famOf, head: headOf, has: (e, n) => !!animOf(e, n), box: (e) => box(e), blocked: (e, st) => wallAt(e.x + e.vx, e.y, st.w, Math.min(30, st.h)) };
// a blow of its own that he has just slipped at the last moment (src/player.js): it goes on its bar, once a step
function slipFrom(e) { const p = G.player; if (!e || p.slipAt !== G.tick || p.slipPaid === G.tick) return; p.slipPaid = G.tick; if (!kindOf(e)) e = activeFoe; if (e) shakeSlip(e, fst(e)); }   // (a city lord strikes through a stand-in, src/bosses/_phobos.js zap: it is his)
export function updateFoes(onDown) {
  const p = G.player, ab = attackBox(p), pb = hbox(p); stepTolls();
  for (const e of hurried()) {
    if (!e.fam || e.dead) continue;
    const fam = famOf(e); if (!fam) { e.dead = true; continue; }
    const st = fst(e); e.t++; if (e.flash > 0) e.flash--; if (e.turnT > 0) e.turnT--; e.at++;
    if (!ART.atlases[e.atlas]) need(e.atlas);
    if (st.flame) burnFoe(e, st, F);   // a kind that is alight (src/flames.js): cosmetic, and only in the view
    if (st.cloth) wearCloth(e, st, F);   // a kind that wears cloth on a chain (src/foecloth.js): pennons, palls, tabards; cosmetic too
    if (e.asleep) {   // a boss in the open (road, hall) wakes when he walks into its ground (held: not till they have done talking, src/castlescenes.js); an arena's wakes when the portcullis falls
      const fb = e.boss && !e.held && fam.field; if (fb && p.x > fb.x0 * TILE && p.x < fb.x1 * TILE && !p.dead) { e.asleep = false; e.at = 0; G.banner = { text: e.name.toUpperCase(), t: 0 }; sfx('door'); G.shake = Math.max(G.shake, 4); }
      continue;
    }
    if (!e.dying && sleeping(e, st.h / 2)) { e.at--; e.t--; continue; }   // out of the view: held as it stands
    if (e.dying) {
      if (e.melt) { if (++e.melt > MELT) e.dead = true; continue; }   // lying dead, and going
      if (fam.think && fam.dieThink) fam.dieThink(e, deathKit(F.fluid(e),e)); else if (F.done(e)) e.dead = true;
      if (e.dead && !e.severed && WHOLE.test(e.atlas)) { e.dead = false; e.melt = 1; }
      continue;
    }
    if (e.veil && !(ab && p.atk && !p.atk.hits.has(e) && overlap(ab, box(e))) && veilTick(e, st, setAnim)) continue;
    if (!e.untargetable && ab && p.atk && e.born !== G.tick && !p.atk.hits.has(e) && overlap(ab, box(e))) { hitFoe(e, p.atk, p, onDown); if (e.dead || e.dying) continue; }
    if (!e.boss && !e.scen && G.tick < (G.graceT || 0)) { e.at--; e.t--; continue; }   // the first moment in a room (src/world.js enterRoom): none moves or touches him yet, though he may strike
    if (e.stay > 0) { e.stay--; e.vx = 0; continue; }   // told to stand where he is, and wait (src/gatestones.js: the guard while the stones are lit)
    if (afflictTick(e) || e.dead || e.dying) { if (e.boss && !e.dead && !e.dying) e.at--; continue; }   // burning, poisoned, frozen solid or stone (src/afflict.js)
    if (e.stun > 0) { e.stun--; if (e.boss || e.numb) e.at--; if (e.numb && --e.numb <= 0) { e.numb = 0; e.cd = Math.max(e.cd || 0, 24); if (e.wu > 0 && !st.harmless) F.telegraph(e, tellOf(e), FLOOR, { hold: true }); } if (e.numb && e.mv) { if (e.mv.boxed) e.box = null; e.mv = null; F.releaseToken(e); } if (e.numb && !st.fly && !e.hang) fall(e, st); continue; } if (e.slow > 0 && (e.slow--, e.boss ? G.tick % 5 === 0 : G.tick & 1)) { if (e.boss) e.at--; continue; }   // a lord wades a fifth slower, a foe half (a lord's picture waits with him: his moves count from it, and a tick skipped was a blow that never landed)
    if (staggerTick(e, st, F, REELS)) { if (!e.boss && !st.fly && !e.hang) fall(e, st); continue; }   // broken: it stands reeling (src/stagger.js)
    const tg = e.tg; if (tg && ++tg.t >= tg.n) e.tg = null;
    if (e.tech && (e.mv || e.reel > 0)) { e.tech = null; e.tg = null; F.releaseToken(e); e.nextTech = e.t + 96; }
    const hpBefore = G.save.hp;
    if (e.mv) { if (e.mv.act || e.mv.k === 'sweep' || e.mv.k === 'lunge') e.freeT = 0; manoeuvre(e, st); }
    else if (e.reel > 0) { e.reel--; if (!wallAt(e.x + e.vx, e.y, st.w, Math.min(30, st.h))) e.x += e.vx; e.vx *= 0.8; }
    else if (tg && tg.hold && e.tg) { e.at--; e.t--; if (e.wu > 0) e.wu++; }   // the windup held: its tell
    else if (e.goal && raid(e, st)) { /* a scenario's raider at what he keeps (raid, above) */ }
    else if (fam.think && !technique(e, st)) {
      const own = !e.boss, cd0 = e.cd, free = own && liberty(e); if (free) keen(e, st, p);
      if (free && second(e, st)) continue;
      activeFoe = e;
      try { fam.think(e, F); } finally { activeFoe = null; }
      if (own && !e.mv && !e.dying && !e.dead) {
        if (liberty(e)) { e.wu = 0; e.freeT = (e.freeT ?? OWED) + 1; if (e.cd > (cd0 || 0) + 12) e.cd = Math.round(e.cd * rnd(0.7, 1.3)); restless(e, st); } else { e.wu = (e.wu || 0) + 1; e.freeT = 0; }   // no two rests alike
      }
      if (e.wvB && e.wvAt !== G.tick) { e.wvB = false; if (e.anim === 'back' && (e.state || 'idle') === 'idle') setAnim(e, 'idle'); }   // its weaving broken off, it never treads backward on the spot
      if (e.boss && !e.liveCycle && e.area !== 'barbican') respond(e,F,box(e));
      if (e.endNow && !e.dying) { e.endNow = false; const b = box(e); kill(e, 1, onDown, b, F.fluid(e)); continue; }   // a lord whose end is his own scene's to give (Velscour)
      if (e.boss) bossSays(e);   // his line as he wakes, and as he first turns (src/lore.js BOSS_LINES)
      autoTell(e, st);
    }
    if (!e.dead && !e.dying && !e.tech) choreo(e, st);
    if (!st.fly && !e.hang) fall(e, st);
    if (!e.boss && (limp(e) || e.landed)) { e.landed = false; e.softT = G.tick + 12; }   // reeling, landing, turning, falling, and a moment after: nothing of it hurts to touch
    if ((st.touch ?? 0.6) > 0 && !e.harmless && !p.dead && !e.mv && !(e.touchT > G.tick) && !(e.softT > G.tick) && overlap(pb, e.tbox || box(e))) { hurtPlayer(Math.ceil(st.atk * (st.touch ?? 0.6)), e.x, { boss: e.boss, touch: true }); e.touchT = G.tick + 30; }   // a vault over him is a read, not a hit
    if (!e.boss && !e.placed && !e.slot && !e.scen && Math.abs(p.x - e.x) > 520) { e.dead = true; if (e.zone) e.zone.alive--; }
    // Contact bites and custom family collision paths can bypass F.strike.
    if (G.save.hp < hpBefore && e.inkHits?.at(-1)?.start !== e.t)
      traceStrike(e,p.x,p.y-27,0,0);
    if (e.slot && (e.x < -80 || e.x > G.rw + 80 || e.y < -240)) e.dead = true;   // flown out of the room
    if (e.y > G.rh + 80) { e.dead = true; if (e.zone) e.zone.alive--; }
  }
  flank(); updateShots(p, ab, pb);
  stepFlames();
  if (G.ghosts) G.ghosts = G.ghosts.filter((g) => ++g.t < g.life);   // afterimages age with the game, not the frame rate
}
// whoever a red bell has hurried (src/toll.js) takes one tick in four over again, one in three when it was rung twice: its walk, its blow and its rests, but never its tell
function hurried() { const L = G.enemies; if (!L.some((e) => e.redT > G.tick)) return L; const out = []; for (const e of L) { out.push(e); if (e.redT > G.tick && !e.boss && !(e.stun > 0) && !e.tg && !(e.wu > 0 && e.wu < FLOOR) && G.tick % (e.redN > 1 ? 3 : 4) === 0) out.push(e); } return out; }
// gravity and the floor, for everything that does not fly
// a hop that comes up a little short of a ledge: the lip within 12 px above its feet, room over it, it steps up onto it
function mantle(e, st, nx, s) {
  if (st.fly || !s || nx <= st.w + 2 || nx >= G.rw - st.w - 2) return false; const hw = Math.min(st.w, 8), x = nx + s * hw;
  for (let k = 1; k <= 12; k++) if (!solid(x, e.y - k)) { const y = e.y - k; if (wallAt(nx, y, st.w, Math.min(30, st.h), 4) || solid(nx, y - st.h + 2)) return false; const f = floorAt(nx, y - 2, y + 3); if (f === null) return false; e.x = nx; e.y = f; e.vy = 0; e.ground = true; e.mtl = 0; return true; }
  return false;
}
function fall(e, st) {
  e.vy = Math.min(6, e.vy + 0.25);
  if (e.vx && !e.ground) { const nx = e.x + e.vx; if (nx > st.w + 2 && nx < G.rw - st.w - 2 && !wallAt(nx, e.y, st.w, Math.min(30, st.h))) e.x = nx; else if (!mantle(e, st, nx, Math.sign(e.vx))) { e.mtl = Math.sign(e.vx); e.vx = 0; } }
  else if (e.mtl && !e.ground && e.vy > -1.5) mantle(e, st, e.x + e.mtl, e.mtl);   // still against the wall it met: up onto the lip as the hop tops out   // walls and the room's ends (a lip just under its feet is stepped up onto)
  if (e.vy >= 0) { const f = floorAt(e.x, e.y - 2, e.y + e.vy + 1, !(e.dropT > G.tick)); if (f !== null) { if (!e.ground && e.vy > 2) e.landed = true; e.y = f; e.vy = 0; e.ground = true; e.mtl = 0; if (!e.reel) e.vx = 0; return; } }
  else if (solid(e.x, e.y - st.h + e.vy)) e.vy = 0;
  e.y += e.vy; e.ground = false;
}
function updateShots(p, ab, pb) {
  const S = G.foeShots; if (!S || !S.length) return;
  for (const s of S) {
    sampleWake(s);
    s.t++; if (s.think) s.think(s, F);
    if (s.home) { const a = Math.atan2(p.y - 30 - s.y, p.x - s.x), v = Math.hypot(s.vx, s.vy); s.vx += Math.cos(a) * s.home; s.vy += Math.sin(a) * s.home; const n = Math.hypot(s.vx, s.vy) || 1; s.vx *= v / n; s.vy *= v / n; }
    if (s.stuck) { if (--s.stuck <= 0) s.dead = true; } else { s.vy += s.g; s.x += s.vx; s.y += s.vy; }
    if (!s.ghost && !s.stuck && solid(s.x, s.y)) {
      if (s.bounce && s.vy > 0 && !solid(s.x, s.y - s.vy - 1)) { s.y -= s.vy; s.vy *= -0.55; s.bounce--; }
      else if (s.stick) { s.stuck = s.stick; s.x -= s.vx; s.y -= s.vy; } else s.dead = true;
    }
    if (!s.dead && !s.stuck && !s.ghost && slabCatch(s.x, s.y, s.r)) { s.dead = true; impact(s.x, s.y, 'stab', -Math.sign(s.vx) || 1, false); }
    if (!s.dead && !s.stuck && slipped([s.x - s.r, s.y - s.r, s.r * 2, s.r * 2])) { s.wide = true; slipFrom(s.from); }   // it goes through the place he stood, and on
    if (!s.dead && !s.stuck && !s.wide && !p.dead && overlap(pb, [s.x - s.r, s.y - s.r, s.r * 2, s.r * 2])) { hurtPlayer(s.dmg, s.x - s.vx * 4, { boss: s.from && s.from.boss }); if (!s.pierce) s.dead = true; }
    if (!s.dead && s.parry && ab && p.atk && overlap(ab, [s.x - s.r, s.y - s.r, s.r * 2, s.r * 2])) { s.dead = true; p.atk.parried = true; impact(s.x, s.y, 'stab', p.face, false); sfx('shield'); }
    if (s.t > s.life || s.x < -60 || s.x > G.rw + 60 || s.y > G.rh + 60 || s.y < -200) s.dead = true;
    if (s.dead && s.onEnd) s.onEnd(s, F);
  }
  G.foeShots = S.filter((s) => !s.dead);
}

// ---------------------------------------------------------------- drawing
// A body whose picture of death ends with it lying there whole (the repainted kinds: WHOLE) goes the way the older kinds'
// painted deaths go, in three steps of five ticks, eaten away in 2 px flecks; otherwise it would vanish between one tick
// and the next. e.melt counts the ticks (its think has ended by then), and its cloth goes with it.
const WHOLE = /^(foe_(rd|procession)_|boss_aqueduct|boss_ossuary|boss_conservatory|boss_menagerie)/, MELT = 15, MW = 480, MH = 320, MX = 240, MY = 250;
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; let meltX = null; const eaten = [];
function eat(i) {
  if (eaten[i]) return eaten[i];
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), d = [0.3, 0.55, 0.8][i];
  for (let v = 0; v < 32; v++) for (let u = 0; u < 32; u++) { const h = Math.sin((u >> 1) * 12.99 + (v >> 1) * 78.23) * 43758.55; if (((B4[(v & 3) * 4 + (u & 3)] + 0.5) / 16) * 0.6 + (h - Math.floor(h)) * 0.4 < d) x.fillRect(u * 2, v * 2, 2, 2); }
  return (eaten[i] = meltX.createPattern(c, 'repeat'));
}
// paint(to, cx, cy) draws the body; here onto a sheet of its own, which is eaten and then laid in the room
function drawMelting(ctx, e, cx, cy, paint) {
  if (!meltX) { const c = document.createElement('canvas'); c.width = MW; c.height = MH; meltX = c.getContext('2d'); }
  const x0 = Math.round(e.x - cx) - MX, y0 = Math.round(e.y - cy) - MY;
  meltX.globalCompositeOperation = 'source-over'; meltX.clearRect(0, 0, MW, MH); paint(meltX, cx + x0, cy + y0);
  meltX.globalCompositeOperation = 'destination-out'; meltX.fillStyle = eat(Math.min(2, Math.floor((e.melt - 1) / 5))); meltX.fillRect(0, 0, MW, MH);
  ctx.drawImage(meltX.canvas, x0, y0);
}
export function drawFoes(ctx, cx, cy) {
  for (const e of G.enemies) {
    if (!e.fam || e.dead || e.severed || !ART.atlases[e.atlas] || unseen(e)) continue;
    const fam = famOf(e); twoTone(e.atlas, 'hit1', '#ffffff', '#ff7a6a', 50); twoTone(e.atlas, 'hit2', '#ff7a6a', '#981020', 50); if (e.turnT > 0) twoTone(e.atlas, 'turned', '#ffffff', '#7c8ca8', 50); if (e.tg) tints(e.atlas);
    const held = heldTint(e); if (fam.pages) for (const at of fam.pages) { twoTone(at, 'hit1', '#ffffff', '#ff7a6a', 50); twoTone(at, 'hit2', '#ff7a6a', '#981020', 50); twoTone(at, 'turned', '#ffffff', '#7c8ca8', 50); if (held) twoTone(at, held, ...HELD_TONES[held]); }   // a lord whose body is in more than one atlas
    if (held) { twoTone(e.atlas, held, ...HELD_TONES[held]); if (e.tech && ART.atlases[e.atlas].orders && ART.atlases[ART.atlases[e.atlas].orders]) twoTone(ART.atlases[e.atlas].orders, held, ...HELD_TONES[held]); }
    e.td = (e.td || 0) + ((e.ground && !e.boss && e.x === e.lx ? treadDy(e.x, e.y) : 0) - (e.td || 0)) * 0.25; e.lx = e.x; const ty = Math.round(e.td);   // as the hero: along the ramp while it moves, onto the tread when it stands   // on a stair, standing on the painted tread
    const page = !e.dying && e.tech && ART.atlases[e.atlas].orders;
    if (page && need(page)) {
      twoTone(page, 'hit1', '#ffffff', '#ff7a6a', 50); twoTone(page, 'hit2', '#ff7a6a', '#981020', 50); if (e.turnT > 0) twoTone(page, 'turned', '#ffffff', '#7c8ca8', 50);
      if (e.tg) tints(page);
    }
    const jar = e.numb > 0 && e.stun > 0 ? (e.numb >> 1) & 1 : 0;   // (humming)
    const one = (ox, oy) => { ox += jar; if (page && ART.atlases[page]) draw(ctx, page, e.tech.clip.frames[e.tech.frame], e.x-cx+ox, e.y+ty-cy+oy, e.face<0, flashOf(e));
      else if (fam.draw) fam.draw(ctx, e, e.x - cx + ox, e.y + ty - cy + oy, F); else F.drawAnim(ctx, e, e.x - cx + ox, e.y + ty - cy + oy); };
    if (e.melt) {
      const st = fst(e), sewn = e.cloth && st.cloth;
      drawMelting(ctx, e, cx, cy, (to, X, Y) => {
        if (sewn) drawCloth(to, e, st, X, Y - ty, 'back', null);
        if (fam.draw) fam.draw(to, e, e.x - X, e.y + ty - Y, F); else F.drawAnim(to, e, e.x - X, e.y + ty - Y);
        if (sewn) drawCloth(to, e, st, X, Y - ty, 'front', null);
      });
      continue;
    }
    if (tellOn(e)) { e.outline = 'tellO'; one(-1, 0); one(1, 0); one(0, -1); one(0, 1); e.outline = null; }   // the heavy tell: a crimson rim, the body itself untouched
    const worn = e.cloth && fst(e).cloth, fl = worn && flashOf(e);
    if (worn) drawCloth(ctx, e, fst(e), cx, cy - ty, 'back', fl);
    one(0, 0);
    if (worn) drawCloth(ctx, e, fst(e), cx, cy - ty, 'front', fl);
    drawTraces(ctx,e,cx,cy);
    if (e.counterArt) drawResponse(ctx,e,cx,cy);
  }
  drawFlames(ctx, cx, cy);   // the fire off the burning kinds, under every tell
  drawTells(ctx, cx, cy); drawStagger(ctx, cx, cy, headOf); drawTolls(ctx, cx, cy, headOf);
}
// what of a lord stands before the hero: a warning that would be lost behind his legs (a lord's module gives it as `front`)
export function drawFoesFront(ctx, cx, cy) { for (const e of G.enemies) { const fam = e.fam && !e.dead && !e.melt && ART.atlases[e.atlas] ? famOf(e) : null; if (fam && fam.front) fam.front(ctx, e, e.x - cx, e.y - cy, F); } }
// and what of one stands behind everything in the room, before anything that is in it is drawn (`back`: the wall he is behind)
export function drawFoesBack(ctx, cx, cy) { for (const e of G.enemies) { const fam = e.fam && !e.dead && !e.melt && ART.atlases[e.atlas] ? famOf(e) : null; if (fam && fam.back) fam.back(ctx, e, e.x - cx, e.y - cy, F); } }
// one of them as a glass has it (src/glassair.js), its origin at (x, y)
export function drawLikeness(ctx, e, x, y) { const fam = famOf(e); if (!ART.atlases[e.atlas] || e.melt || e.severed) return; if (fam.draw) fam.draw(ctx, e, x, y, F); else F.drawAnim(ctx, e, x, y); }
export function likenessOf(kind) { const fam = FAMILIES[KINDS[kind].family], atlas = atlasOf(fam); if (!need(atlas)) return null; const e = { fam: fam.id, kind, atlas, x: 0, y: 0, vx: 0, vy: 0, face: 1, state: 'idle', anim: 'walk', at: 0, t: 0, flash: 0, ground: true, figure: true }; if (!animOf(e, 'walk')) e.anim = 'idle'; return e; }
export function drawFoeShots(ctx, cx, cy) {
  for (const s of G.foeShots || []) {
    if (!s.token && !s.own) drawWake(ctx,s,cx,cy);   // (own: its picture has a trail of its own)
    if (s.draw) { s.draw(ctx, s, s.x - cx, s.y - cy, F); continue; }
    if (!s.frames || !ART.atlases[s.atlas]) { ctx.fillStyle = s.color || '#ff7a6a'; ctx.fillRect(Math.round(s.x - cx) - 2, Math.round(s.y - cy) - 2, 4, 4); continue; }
    const i = Math.floor(s.t / s.dur) % s.frames.length; draw(ctx, s.atlas, s.frames[i], s.x - cx, s.y - cy, !!s.flip);
  }
}
// the kinds that may walk an area's rooms (for the castle builder)
export const kindsFor = (area) => Object.keys(KINDS).filter((k) => (KINDS[k].areas || []).includes(area) && KINDS[k].spawn !== 'place');
