import {fallenHand} from './foes/procession_sets.js';
// The hero: movement in the old castle manner (held jumps, a backdash hop, attacks that plant the feet on the ground and
// ride the jump in the air), the simulated scarf, dithered afterimages, and the RPG sheet.
// Art contract (assets/art.json, hero atlas): anims[name] = { frames, dur, loop, sc (scarf knot), sh (how far his body has gone forward, at the height of his shoulder),
// hd (striking-hand pixel), wa / wm / wl (weapon angle index for short, medium and long blades, -1 = hidden behind a smear; the heavy swings also carry
// wh, the angles a great axe or great hammer is held at so its head clears the floor, and wb = { frame: 1 } marks the frames it is behind his back), ey (eye pixel for the blink, or null) } and
// tsets[set] = { trails[anim][frame], hit[anim][frame] = [x, y, w, h] from the feet } (the smears shared by every weapon swung
// alike, src/arms.js tsetOf); the weapons themselves are in the arms packs (frames w_<id>_<angle>, see packOf below).
// His hands are empty until he strikes: the weapon is drawn only for the length of an attack.
// Movement anims beside the ones he always had: slide (the low kick), dive (the plunge), grapple (hanging from the briar
// by one hand: hd is that hand) and the open hand of a spell in every state he can cast from (cast, castCrouch, castAir,
// castRun: the run cycle frame for frame, with the casting arms).
import { ART, draw, animAt, animLen, canvasOf, screen, need, atlasMeta, askPic } from './assets.js';
import { EL_TOUCH } from './arms.js';
import { lands, landing } from './landing.js';
import { SCARF, TAIL_A, TAIL_B, SWING, kick, chain, airOf, turnTails, settleScarf, scarfLookOf, drawTail, shedScarf } from './scarf.js';
import { dress } from './coat.js';
import { shownId, coatShown, bootsShown, wearFx, drawAura, trailOf, quiet } from './coatfx.js';
import { ITEM } from './gear.js';
import { G, WEAPONS, HARD, xpFor, raise, wound, lesson, clamp, rnd, irnd, overlap, storeSave } from './state.js';
import { held, pressed, touchActive, touchUI, label } from './input.js';
import { floorAt, floorHit, flightFoot, wallAt, solid, tile, treadDy, ride } from './world.js';
import { daisLift, drawLit } from './wayring.js';
import { oathAt } from './shrines.js';
import { T, TILE, deckHead, flightAt } from './rooms.js';
import { roomLv } from './castle.js';
import { spawnFx, number, blood, scatter } from './fx.js';
import { sfx } from './audio.js';
import { inBell, spray, breathe } from './tide.js';
import { stat, gift, defence, loose, cast, boomOut, flaskOut, thorns, packOf, inHand, wornIn, teach } from './magic.js';
import { plungeLand, crackUnder, heelHit } from './enemies.js';
import { breakThrough } from './minework.js';
import { wardBroke } from './familiars.js';
import { deckAt, landOn, onSpikes, heelBell, heelFlier } from './gins.js';   // what he rides
import { heelTurn } from './turnwork.js';
import { heelFair, drawMask } from './fairwork.js';   // the strongman's pad
import { CANCEL, TYPE_CANCEL, armAtk, strPart } from './heft.js';
import { wantsTech, loosenTech, swingFx, blowLanded, drawGlow, drawSmear, thirstOf, edgeOf, colossalThud } from './techs.js';

const RUN0 = 2,   // a whole number of pixels a tick: the world scrolls evenly instead of in a 2-2-2-1 judder
   JUMP0 = 5.5, GRAV = 0.215, FALL_MAX = 6.4, HW = 6, HT = 54, HT_CROUCH = 34, HT_SLIDE = 22;
const BUF = 6;                                                               // ticks an early press of strike, dodge or cast is remembered (jump keeps its own seven)
const TUMBLE = 15, DASH_TAIL = 12, DASH_CD = 18;                                          // from this tick of a backdash he may crouch, jump or strike out of its skid; ticks before the next one
// The well-timed step (the owner's list, 24 December 2026: a reward for the dodge, no parry). A blow that falls within BRINK ticks of his starting back, on him
// or on the place he has just left, is slipped whole: nothing of it touches him, the foes go at half their pace for SLOW ticks, a little of his mana comes back,
// and his next blow within SURE ticks goes in as a critical one. Before Shade Step only this much of the dodge is safe; with it the rest is too, and still pays nothing.
const BRINK = 12, SLOW = 36, SURE = 110, SLIP = [['#f0d87a', '#6a3a20', 0, 0], ['#f0d87a', '#6a3a20', 8, 0], ['#b8782c', '#3a1c1c', 12, 8]];
const TURN = 5, SKID = 5;                                                    // the pivot at a run and the brake: short, and never a step backwards
const LAUNCH = 0.22;                                                         // a blow worth this much of his whole life (or a heavy one) throws him; less only staggers him
const LEAD = { idleTurn: 1, runStart: 1, turn: 1, landRun: 1 };            // run lead-ins that play out before the cycle starts
// (the scarf's two tails, how they hang and what a worn scarf looks like on them: src/scarf.js)

let RUN = RUN0, JUMP = JUMP0;
export function makePlayer(x, y) {
  const p = { x, y, vx: 0, vy: 0, face: 1, onGround: true, runT: 0, kickT: 0, flingT: 0, gr: null, state: 'idle', anim: 'idle', at: 0, inv: 0, atk: null, attackClock: null, dashT: 0, dashCd: 0, coyote: 0, jumpBuf: 0, airJumps: 0, dropT: 0, safe: [x, y], dead: 0, trail: [], scarf: [], scarf2: [], flash: 0, turnT: 0, landT: 0, landKind: 'land', skidT: 0, hurtT: 0, pivot: false, blink: irnd(90, 240), atkBuf: 0, atkSlot: 'weapon', dashBuf: 0, spellBuf: 0, swingT: 0, leapT: 0, peekT: 0, over: null, castAt: 0 };
  for (let i = 0; i < TAIL_A.length; i++) p.scarf.push({ x: x - 7, y: y - 48 + i * 2.8, px: x - 7, py: y - 48 + i * 2.8 });
  for (let i = 0; i < TAIL_B.length; i++) p.scarf2.push({ x: x - 8, y: y - 46 + i * 2.8, px: x - 8, py: y - 46 + i * 2.8 });
  p.fresh = true;                                                            // the tails are hung and relaxed on the first update (see settleScarf)
  p.flight = null; p.cameDown = null;                                        // the ledge or landing flight he stands on; the switchback flight he has just come down
  return p;
}
// his hurt box; in a lunge (a thrust or a heavy blow that carries the shoulders out past the feet) it goes forward with
// the body, so what is drawn is what can be struck
// The head of a stair flush in the floor he stands on (src/rooms.js deckHead), under him or within two tiles of him: where
// it is, and the way down it. DOWN takes him to it and down it (below); a small mark in the floor shows it (drawStairMark).
export function stairHead(p) {
  if (!p.onGround || p.ride) return null; const r = G.room, tx = Math.floor(p.x / TILE), ty = Math.floor((p.y + 1) / TILE);
  for (const k of [0, -1, 1, -2, 2]) { const t = r.at(tx + k, ty); if ((t === T.UP || t === T.DOWN) && deckHead(r, tx + k, ty)) return { x: (tx + k) * TILE + 8, y: ty * TILE, d: t === T.UP ? -1 : 1 }; }
  return null;
}
// The foot of a stair a way runs on under, within two tiles: { x, y, d } the middle of its first step and the way up it. He
// walks on past it; with UP held he walks to it and up it (no jump onto its steps is asked of him)
export function stairFoot(p) {
  if (!p.onGround || p.ride || p.flight) return null; const r = G.room, tx = Math.floor(p.x / TILE), ty = Math.floor((p.y + 1) / TILE) - 1;
  for (const k of [0, -1, 1, -2, 2]) { const t = r.at(tx + k, ty), d = t === T.UP ? 1 : -1; if ((t === T.UP || t === T.DOWN) && r.at(tx + k - d, ty + 1) !== t && flightAt(r, tx + k, ty) === 'ledge' && k * d >= 0) return { x: (tx + k) * TILE + 8, y: ty * TILE, d }; }
  return null;
}
export function drawStairMark(ctx, cx, cy) {
  const p = G.player; if (!p || p.dead || G.cut || p.atk) return; const h = stairHead(p), f = h ? null : stairFoot(p); if (!h && !f) return;
  const q = h || f, x = Math.round(q.x - cx), bob = G.tick % 50 < 25 ? 0 : 1, y = Math.round(q.y - cy) + (h ? 4 + bob : -6 - bob);   // DOWN at a stair's head, UP at its foot
  for (const [c, o] of [['#1a1020', 1], ['#e8b84a', 0]]) { ctx.fillStyle = c; for (let i = 0; i < 4; i++) { const j = h ? i : 3 - i; ctx.fillRect(x - 4 + i, y + j + o, 2, 2); ctx.fillRect(x + 3 - i, y + j + o, 2, 2); } }
}
export const hbox = (p) => {
  const h = p.state === 'slide' ? HT_SLIDE : p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? HT_CROUCH : HT;
  let dx = 0; const an = p.atk && ART.atlases.hero && ART.atlases.hero.anims[linked(p) ? p.atk.link : p.atk.name];
  if (an && an.sh) { const [i] = animAt(an, p.atk.t), lean = an.sh[i] ? an.sh[i][0] + 5 : 0; dx = clamp(lean - 7, 0, 20) * p.face; }   // (eased in from a shoulder 2 px out, so a turned shoulder never hops the box)
  return [p.x - HW + dx, p.y - h, HW * 2, h];
};
let struckN = 0;
// is he in the first of a backdash (and not only out of reach because he has just been struck)?
const brink = (p) => p.state === 'dash' && p.dashT <= BRINK && !p.dead && (p.inv <= 2 || p.slipT > 0);
// a blow has fallen on [x, y, w, h]: did it fall where he stood a moment ago? (asked by the foes' own blows and missiles; true, and it is paid for)
export function slipped(b) { const p = G.player; if (!brink(p) || !p.stood || !overlap(b, p.stood)) return false; slip(p); return true; }
function slip(p) {
  p.inv = Math.max(p.inv, 18); if (p.slipT) return;   // (one step pays once, however many blows fall in it)
  const s = G.save, v = Math.min(Math.max(3, Math.round(s.mpMax * 0.12)), s.mpMax - s.mp); p.slipT = 1; p.slipAt = G.tick; p.sure = G.tick + SURE; G.slowT = SLOW; G.freeze = Math.max(G.freeze, 4); G.shake = Math.max(G.shake, 2);
  if (v > 0) { s.mp += v; number(p.x, p.y - 74, '+' + v, '#74a8e8'); } number(p.stood[0] + HW, p.y - 60, 'DODGED', '#ffd84a', true); sfx('slip'); ghost(p, SLIP); s.slips = (s.slips || 0) + 1;
  teach('slip', 'JUST IN TIME. MANA COMES BACK TO YOU, AND YOUR NEXT BLOW CUTS DEEP.');
}
// the blow after it: critical, once, on everything it goes through
export function sureBlow(a) { const p = G.player; if (!a.id || a.quiet || a.echo) return false; if (a.sureAt !== undefined && G.tick - a.sureAt < 8) return true; if (!(p.sure > G.tick)) return false; p.sure = 0; a.sureAt = G.tick; return true; }
// one blow of the weapon in his hand: its attack as its kind hits, its edge, and his strength weighed by the swing (src/heft.js)
export const atkPower = () => { const id = inHand(); return armAtk(id) + edgeOf(id) + strPart(id, stat('str'), gift('atk')); };
const setAnim = (p, name) => { if (p.anim !== name) { p.anim = name; p.at = 0; } };
// the animation as drawn: the casting pose is laid over whatever his legs are doing (p.over), everything else is p.anim
// p.pose: a frame held from outside, while he works one of the city's machines (enemies.js updateMech)
// Contextual poses are visual only. Actions, machines, casts and hits can interrupt them.
// His six flourishes are drawn on a sheet of their own (hero_moves, lazy: tools/art/hero.mjs MOVES); their anims name it
// (`pack`). One plays only once that sheet is in (asking starts the load); until then the stock pose plays.
const MOVES = 'hero_moves', moveIn = (name) => { const an = ART.atlases.hero.anims[name]; return !!an && (!an.pack || need(an.pack)); };
const sheetOf = (name) => (ART.atlases.hero.frames[name] ? 'hero' : MOVES);
function accent(p) {
  const r = flourish(p); return r && moveIn(r[0]) ? r : null;
}
function flourish(p) {
  if (p.dead || p.atk || p.pose || p.over || p.state === 'hurt' || p.state === 'flinch') return null;
  if (p.state === 'idle' && p.anim === 'idle' && p.performance?.[0] === 'murderStep' && p.performance[1] === 20) return ['murderStep', 21];
  if (p.state === 'dash' && G.save.abil.shade) return ['murderStep', Math.max(0, p.dashT - 1)];
  if (p.flightMove && !p.onGround && (p.anim === 'jump' || p.anim === 'apex' || p.anim === 'fall')) {
    const age = G.tick - p.flightStart;
    if (age >= 0 && age < animLen(ART.atlases.hero.anims[p.flightMove])) return [p.flightMove, age];
  }
  if (!p.onGround) return null;
  if (G.rite && G.rite.kind === 'save' && G.rite.set) return ['vesperOath', oathAt(G.rite.t)];
  if (p.anim !== 'idle' || G.rite) return null;
  const reply = G.tick - p.bellAt;
  if (reply >= 0 && reply < 24) return ['bellguard', reply];
  if (G.cine) return null;                 // he does not toss his sword about while someone is speaking to him
  const beat = p.at % 720 - 420;
  if (beat >= 0 && beat < 120 && ['sword', 'rapier', 'sabre', 'katana'].includes(WEAPONS[G.save.equip]?.type)) return ['silverToss', beat];
  return null;
}
// put back at the lip of a pit he staggers a moment and cannot steer: a jump asked for in it waits till he can, or it would go straight up and drop him in again
const footing = (p) => p.state === 'flinch' && G.tick - (p.setAt ?? -99) < 20;
const performing = (p) => p.performance && !p.atk && !p.over && !p.pose && !p.dead && p.state !== 'hurt' && p.state !== 'flinch';
const linked = (p) => p.atk && p.atk.link && animAt(ART.atlases.hero.anims[p.atk.name], p.atk.t)[0] === 0;   // on the first key of a chained blow
export const shownName = (p) => (p.pose ? p.pose.anim : performing(p) ? p.performance[0] : p.over || (linked(p) ? p.atk.link : p.anim));
export const shownT = (p) => (p.pose ? p.pose.t : performing(p) ? p.performance[1] : p.atk ? p.atk.t : p.over && p.over !== 'castRun' ? p.castAt : p.at);

// n: what the kill is worth; lv: the level of what fell (what it has left to teach him: src/state.js lesson); a lord's soul has none
export function gainXp(n, lv) {
  const s = G.save; s.xp += lv === undefined ? n : Math.max(1, Math.round(n * (G.night ? 1 : lesson(s.lvl, lv))));
  while (s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); raise(s); G.banner = { text: 'LEVEL UP', sub: 'LEVEL ' + s.lvl, t: 0, gold: true }; sfx('level'); storeSave(); const p = G.player; for (let i = 0; i < 10; i++) spawnFx('spark', p.x + rnd(-16, 16), p.y - rnd(8, 60)); }
}
// o.share: what the castle itself does to him (a fall, a spike, a press, lava): that much of his whole life, whatever he wears;
// o.heavy: a blow that throws him whatever it costs; o.plant: he keeps his feet whatever it costs (set back on the ledge after a fall)
export function hurtPlayer(dmg, fromX, o = {}) {
  const p = G.player, s = G.save; if (!o.share && !o.touch && brink(p)) { slip(p); return; } if (p.inv > 0 || p.dead) return;
  // a familiar's ward turns one ordinary blow whole and breaks in a ring of light (a lord's blow goes through it)
  { const w = G.buffs.ward; if (w && w.turn && !o.boss) { G.buffs.ward = null; p.inv = 36; p.flash = 6; wardBroke(p.x, p.y - 30); sfx('clang'); number(p.x, p.y - 62, 'WARDED', '#f0d87a', true); G.shake = Math.max(G.shake, 3); return; } }
  const d = o.share ? Math.max(1, Math.round(s.hpMax * o.share)) : Math.min(Math.max(1, wound(dmg, defence(), G.trialBite || (G.night ? G.night.bite(dmg) : 1)) + irnd(-1, 1)), o.boss ? 1e9 : Math.ceil(s.hpMax * HARD.cap)), away = Math.sign(p.x - fromX || -p.face); s.hp = Math.max(0, s.hp - d); G.hurtT = G.tick;
  number(p.x, p.y - 58, d, '#ff5a5a'); blood(p.x, p.y - 34, 10, away); sfx('hurt'); G.shake = Math.max(G.shake, 5); G.freeze = Math.max(G.freeze, 3);
  // a colossal sword on the floor, before its blow: he is the anvil. The hurt goes in, the swing goes on (a lord's blow and a heavy throw still break it)
  if (s.hp > 0 && p.atk && p.onGround && !p.atk.swung && !o.heavy && !o.boss && !o.plant && WEAPONS[p.atk.id] && WEAPONS[p.atk.id].type === 'colossal') { p.flash = 6; p.inv = 40; thorns(fromX); spawnFx('spark', p.x, p.y - 34); return; }
  p.atk = null; p.flash = 6; p.turnT = 0; p.skidT = 0; p.landT = 0; p.atkBuf = p.dashBuf = p.spellBuf = 0; p.over = null; thorns(fromX);
  if (s.hp > 0 && o.plant) { p.state = 'flinch'; setAnim(p, 'flinch'); p.at = 0; p.vx = p.vy = 0; p.onGround = true; p.inv = 90; p.hurtT = 14; p.setAt = G.tick; p.jumpBuf = 0; kick(p, -away, -1); }   // put back on his feet: a stagger and a long moment no one can touch him
  else if (s.hp > 0 && p.onGround && !o.heavy && d < s.hpMax * LAUNCH) { p.state = 'flinch'; setAnim(p, 'flinch'); p.at = 0; p.vx = away * 1.5 * (1 - gift('firm') / 100); p.inv = 55; p.hurtT = 11; kick(p, -away * 1.5, -1); } // a light hit: he gives ground but keeps his feet
  else { p.state = 'hurt'; setAnim(p, 'hurt'); p.at = 0; p.vx = away * 2.3; p.vy = -3.1; p.onGround = false; p.inv = 80; p.hurtT = 26; kick(p, -away * 2, -2); }
  if (s.hp > 0 && !o.share && !o.touch && !s.slips && ++struckN === 2 && !G.msg && !G.scen) teach('dodge', label('dash') + ': STEP BACK JUST AS A BLOW FALLS, AND IT MISSES YOU.');   // told once, when it would have helped him
  if (s.hp <= 0) { scatter(hbox(p),away); p.dead = 1; s.deaths = (s.deaths || 0) + 1; p.state = 'dead'; p.inv = 9999; setAnim(p, 'deathAir'); sfx('die'); }
}

// Set back on the last sound footing: it costs him, he staggers there on his feet, and nothing can touch him for a moment
export function setBack(share) {
  const p = G.player; p.x = p.safe[0]; p.y = p.safe[1]; p.vx = p.vy = 0; p.onGround = true; p.inv = 0; p.atk = null; p.gr = null; p.gin = null; p.flight = null; p.ride = null; p.state = 'idle'; G.fade = 1;
  hurtPlayer(0, p.x + p.face, { plant: true, share });
}

// ---- arms (src/arms.js). Each weapon's pictures are in the lazy pack of its kind (tools/art/packs/arms.mjs): loaded
// when it is in his hand, and a swing whose pack is not in yet is still a swing (the frame is simply not drawn). The
// smears and hit boxes are shared by every weapon swung the same way and as far (hero atlas `tsets`); whips carry their own.
function hitOf(a, i) {
  const w = WEAPONS[a.id]; if (w.cls === 'whip') { const m = atlasMeta(packOf(a.id)), h = m && m.hit && m.hit[a.id]; return (h && h[a.name] && h[a.name][i]) || null; }
  const t = ART.atlases.hero.tsets[w.tset]; return (t && t.hit[a.name] && t.hit[a.name][i]) || null;
}
// what a blow does besides its damage: the weapon's special, and the touch of its element (called by the foes' hit code)
function weaponHit(e, dmg, crit) {
  const p = G.player, a = p.atk, w = a && WEAPONS[a.id]; if (!w) return;
  const t = w.el ? EL_TOUCH[w.el] : null, drain = (w.drain || 0) + ((t && t.drain) || 0), slow = Math.max(w.slow || 0, (t && t.slow) || 0), stun = (w.stun || 0) + ((t && t.stun) || 0), knock = Math.max(w.knock || 0, (t && t.knock) || 0), s = G.save;
  if (drain && s.hp < s.hpMax) { const v = Math.min(drain, s.hpMax - s.hp); s.hp += v; number(p.x, p.y - 60, '+' + v, '#7fe08a'); }
  if (w.mana) s.mp = Math.min(s.mpMax, s.mp + w.mana);
  if (slow) e.slow = Math.max(e.slow || 0, slow);
  if (!e.boss && stun && Math.random() * 100 < stun) e.stun = Math.max(e.stun || 0, 40);
  if (!e.boss && knock) e.vx = Math.sign(e.x - p.x || p.face) * knock;
  blowLanded(e, dmg, w, p);   // its affliction, its echoes, and what a kill feeds (src/techs.js)
}
// the tick from which a blow may give way to the next one
const endOf = (a) => TYPE_CANCEL[WEAPONS[a.id].type] || CANCEL[a.name.split('_')[0]] || CANCEL[a.cls];
function startAttack(p, id, on = false) {   // on: struck straight on from the last blow of it
  // A dodge or landing can end the pose early. The other weapon still has to wait.
  if (p.attackClock && p.attackClock.id !== id) return;
  p.atkBuf = 0;
  if (!id || (WEAPONS[id].cls === 'throw' && boomOut(id)) || (WEAPONS[id].type === 'flask' && flaskOut(id))) return;   // (one flask of a kind in the air at a time)
  const w = WEAPONS[id], stance = !p.onGround ? 'air' : held.down ? 'crouch' : 'stand', was = p.atk && p.atk.stance;
  need(packOf(id));
  p.atk = { id, cls: w.cls, kind: w.kind, stance, name: `${w.anim}_${stance}`, t: 0, sp: (w.speed || 1) * (1 + gift('quick') / 100), hits: new Set(), swung: false, el: w.el, pierce: w.pierce, onHit: weaponHit, thump: w.anim === 'crush', tech: wantsTech(p, p.atkUp, id) };   // UP + STRIKE: its art (src/techs.js)
  if (on && stance === 'stand' && was === stance && ART.atlases.hero.anims[w.anim + '_link']) p.atk.link = w.anim + '_link';   // his first key is then one that starts from where the last blow left him
  p.attackClock = p.atk;
  p.state = 'attack'; setAnim(p, p.atk.name); p.at = 0; p.turnT = 0; p.skidT = 0;
  if (p.onGround) { p.vx = 0; p.runT = 0; }
}
// world-space box of the blade on this tick, or null
export function attackBox(p) {
  const a = p.atk; if (!a || a.cls === 'throw' || a.cls === 'shoot') return null; const H = ART.atlases.hero, [i] = animAt(H.anims[a.name], a.t), h = hitOf(a, i); if (!h) return null;
  return p.face > 0 ? [p.x + h[0], p.y + h[1], h[2], h[3]] : [p.x - h[0] - h[2], p.y + h[1], h[2], h[3]];
}

// One-way living platforms belong only to the player. Leave tile floorHit
// untouched for stairs, navigation, safe respawns and other creatures.
function backAt(p, bottom = p.y) {
  if (p.dropT > 0) return null;
  let y = fallenHand(G,p,bottom);
  for (const e of G.enemies) {
    if (!e.deck || e.dead || e.deck.right <= e.deck.left || p.x < e.x + e.deck.left || p.x > e.x + e.deck.right) continue;
    const top = e.y - e.deck.height;
    if (p.y <= top && top <= bottom && (y === null || top < y)) y = top;
  }
  return y;
}
export function updatePlayer() {
  const p = G.player, s = G.save, H = ART.atlases.hero, A = H.anims;
  // A captor must renew its front layer every tick. Losing it to a
  // room transition or stun can never leave a claw attached.
  p.clasp = null;
  p.at++; if (p.inv > 0) p.inv--; if (p.flash > 0) p.flash--; if (p.dashCd > 0) p.dashCd--; if (p.dropT > 0) p.dropT--; if (p.swingT > 0) p.swingT--;
  if (p.dead) { p.dead++; p.vx *= p.onGround ? 0.8 : 0.985; }
  const crouching = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch');
  if ((G.tick & 15) === 0) {
    need(packOf(s.equip)); if (s.equip2) need(packOf(s.equip2));
    const lv = roomLv(G.room); if (lv > (s.deep || 0)) s.deep = lv;   // the deepest he has been, for the librarian's stock
  }
  RUN = RUN0 + gift('speed') + (G.buffs.haste ? G.buffs.haste.pow : 0); JUMP = JUMP0 + gift('jump'); if (G.sip) RUN *= 0.6;   // boots, cloaks and a following wind
  if (s.abil.wolf) RUN *= 1 + clamp((p.runT - 30) / 20, 0, 1);              // Wolf's Stride: run on and the pace doubles
  if (p.kickT > 0) p.kickT--; if (p.flingT > 0) p.flingT--;
  // water and molten metal: what is under the surface at his feet
  const wet = liquidAt(p.x, p.y - 4), sea = !!wet && wet.look === 'sunk';   // (sea: the Drowned Quarter's, which he goes into and holds his breath: src/tide.js)
  // deep water takes him only once he is in it over the waist (28 px under its surface): brushing its edge, or the first steps down a shelving bed, do not
  if (wet && !sea && !p.dead && !(wet.kind === 'water' ? s.abil.tide || wet.wade || p.y - wet.y0 * TILE < 28 : s.abil.ward)) {   // a ford's shallows (wade) are walked through
    if (wet.kind === 'lava') hurtPlayer(0, p.x + p.face, { share: 0.15 }); else if (!G.msg || G.msg.t > 60) G.msg = { text: 'THE WATER IS TOO DEEP AND TOO COLD.', t: 0 };
    p.x = p.safe[0]; p.y = p.safe[1]; p.vx = p.vy = 0; p.onGround = true; p.state = 'idle'; G.fade = 1;
    G.cam.x = clamp(p.x - G.ww / 2, 0, Math.max(0, G.rw - G.ww)); G.cam.y = clamp(p.y - G.wh * 0.66, 0, Math.max(0, G.rh - G.wh)); return;   // the view goes back with him
  }
  // a ford's shallows barely slow him; deep water he cannot breathe slows him hard from the knee down and says so, before it takes him at the waist
  const deepening = wet && !sea && wet.kind === 'water' && !wet.wade && !s.abil.tide && p.y - wet.y0 * TILE > 10;
  if (deepening && (!G.msg || G.msg.t > 90)) G.msg = { text: 'THE BED SHELVES AWAY. THE WATER IS TOO DEEP TO WADE.', t: 0 };
  if (sea) { if (!s.abil.tide) JUMP *= 0.84; RUN *= p.y - wet.y0 * TILE > 30 ? 0.76 : 0.88; } else if (wet) RUN *= deepening ? 0.45 : wet.kind === 'water' ? (wet.wade ? 0.88 : 0.7) : 0.75;
  let mv = (held.right ? 1 : 0) - (held.left ? 1 : 0);
  // One animation clock for both weapons. It advances only on player updates, even after a cancel.
  if (p.attackClock) {
    const a = p.attackClock;
    a.t += a.sp;
    if (a.t >= animLen(A[a.name])) p.attackClock = null;
  }
  if (pressed.jump) p.jumpBuf = 7; else if (p.jumpBuf > 0 && !footing(p)) p.jumpBuf--;
  if (pressed.attack || (pressed.attack2 && s.equip2)) {
    p.atkBuf = BUF;
    p.atkSlot = pressed.attack ? 'weapon' : 'weapon2';
    { const c = p.attackClock; if (c && c.id !== wornIn(p.atkSlot)) p.atkBuf = Math.max(BUF, Math.ceil((animLen(A[c.name]) - c.t) / c.sp) + 2); }   // a press for the OTHER weapon is kept until this swing is over, and follows it at once
    p.atkUp = !!held.up && (!touchActive() || touchUI.dpad.vert);   // an art is asked for on the press (on the touch pad, straight up: not a diagonal), and kept with the buffered swing
  } else if (p.atkBuf > 0) p.atkBuf--;
  const weapon = p.atkBuf > 0 ? wornIn(p.atkSlot) : null;
  for (const [k, a] of [['dashBuf', 'dash'], ['spellBuf', 'spell']]) { if (pressed[a]) p[k] = BUF; else if (p[k] > 0) p[k]--; }   // an early press is kept a moment, so no cancel eats it
  // the Spire Leap is DOWN, then UP with the jump: crouching arms it, and it stays armed a third of a second after he lets go of down
  if (p.onGround && held.down) p.leapT = 20; else if (p.leapT > 0) p.leapT--;

  if (p.state === 'hurt') { if (--p.hurtT <= 0 && p.onGround) { p.state = 'idle'; p.vx = 0; p.landT = 8; p.landKind = 'hurtLand'; } }
  else if (p.state === 'flinch') { p.vx *= 0.82; if (--p.hurtT <= 0) { p.state = 'idle'; p.vx = 0; } }
  else if (!p.dead) {
    // ---- the slide (down and dodge) and the plunge (down and strike in the air)
    if (p.dashBuf > 0 && held.down && p.onGround && s.abil.slide && !p.atk && p.state !== 'slide' && (p.state !== 'dash' || p.dashT >= DASH_TAIL)) { p.dashBuf = 0; p.state = 'slide'; p.slideT = 0; p.vx = p.face * 5.4; setAnim(p, 'slide'); p.at = 0; kick(p, -p.face * 2, -0.6); sfx('dash'); spawnFx('dust', p.x - p.face * 6, p.y, { front: false }); }
    if (p.state === 'slide') { p.slideT++; mv = 0; const low = lowCeiling(p); p.vx = p.face * Math.max(low ? 2.6 : 0, Math.abs(p.vx) * 0.955); if (p.slideT % 7 === 0) spawnFx('dust', p.x - p.face * 8, p.y, { front: false }); if ((p.slideT > 24 && !low) || !p.onGround) { p.state = p.onGround ? 'crouch' : 'fall'; } }
    if (p.atkBuf > 0 && p.atkSlot === 'weapon' && held.down && !p.onGround && s.abil.dive && !p.atk && p.state !== 'dive' && p.state !== 'grapple') { p.atkBuf = 0; p.state = 'dive'; p.vx = 0; setAnim(p, 'dive'); p.at = 0; sfx('swingHeavy'); kick(p, 0, -2.4); }
    // ---- the briar grapple: up in the air under a ring hauls him to it and flings him on
    if (pressed.up && !p.onGround && s.abil.grapple && p.state !== 'grapple' && !p.atk) { let g = null; for (const e of G.ents) if (e.type === 'ring' && Math.abs(e.x - p.x) < 120 && e.y < p.y - 30 && e.y > p.y - 190 && (!g || Math.hypot(e.x - p.x, e.y - p.y) < Math.hypot(g.x - p.x, g.y - p.y))) g = e;   // the nearest ring in reach
      if (g) { p.gr = g; p.grT = 0; p.grAt = [p.x, p.y, 0]; p.state = 'grapple'; if (g.x !== p.x && Math.sign(g.x - p.x) !== p.face) { p.face = Math.sign(g.x - p.x); turnTails(p); } setAnim(p, 'grapple'); p.at = 0; sfx('swing'); } }
    if (p.gr && p.state !== 'grapple') p.gr = null;   // a hurt or a landing ended the haul: the vine is let go
    if (p.state === 'grapple') { const g = p.gr, tx = g.x, ty = g.y + 60, dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy); mv = 0;
      // he lets go with jump, after a second, or when stone holds him short of the ring (no move for 4 ticks): never hung there for good
      const at = p.grAt; at[2] = Math.abs(p.x - at[0]) + Math.abs(p.y - at[1]) < 0.5 ? at[2] + 1 : 0; at[0] = p.x; at[1] = p.y;
      if (d >= 8 && (++p.grT > 60 || at[2] >= 4 || pressed.jump)) { const hop = pressed.jump; p.gr = null; p.jumpBuf = 0; p.vx = 0; p.vy = hop ? -3.8 : Math.max(0, p.vy); p.state = hop ? 'jump' : 'fall'; if (hop) sfx('jump'); }
      else
      if (d < 8) { const dir = (held.right ? 1 : 0) - (held.left ? 1 : 0) || p.face; p.face = dir; p.vx = dir * 5; p.vy = -4.6; p.flingT = 28; p.gr = null; p.state = 'jump'; p.airJumps = 0; spawnFx('plumes', p.x, p.y - 20, { front: false }); sfx('jump'); }
      else { p.vx = (dx / d) * 6.5; p.vy = (dy / d) * 6.5; } }
    // ---- attacks
    if (p.atk) {
      const a = p.atk, [i] = animAt(A[a.name], a.t);
      const hb = !a.swung && hitOf(a, i);
      if (hb && (a.cls === 'throw' || a.cls === 'shoot')) { a.swung = true; loose(p, a); if (a.tech) loosenTech(p, a, atkPower()); }
      if (!a.swung && hb) { a.swung = true; a.hitI = i; sfx(a.cls === 'heavy' || a.thump ? 'swingHeavy' : a.cls === 'slash' ? 'swing' : 'stab'); kick(p, -p.face * (a.cls === 'heavy' ? 2.4 : 1.4), a.cls === 'heavy' || a.cls === 'slash' ? -2 : -0.6); if (a.tech) loosenTech(p, a, atkPower()); }
      if (a.cls !== 'throw' && a.cls !== 'shoot' && hitOf(a, i)) swingFx(p, a, attackBox(p));   // motes of its affliction off the blade while it cuts
      // a great weapon comes down on the stone on the frame after its smear: the dust, the thud and a small shake are there, at its point
      if ((a.cls === 'heavy' || a.thump) && a.stance !== 'air' && a.swung && !a.thud && i > a.hitI) { a.thud = true; const w = WEAPONS[a.id], h = hitOf(a, i), tip = h ? h[0] + h[2] - 5 : 10 + w.reach; for (const k of a.thump ? [0] : [22, 0]) spawnFx('dust', p.x + p.face * (tip - k), p.y, { front: false }); sfx('land'); G.shake = Math.max(G.shake, a.thump ? 2 : 3);
        if (w.type === 'colossal') colossalThud(p, w, atkPower()); }   // a colossal sword breaks the floor where it falls: a shock runs on along the stone
      if (a.stance !== 'air') { p.vx *= 0.8; mv = 0; }
      if (!p.attackClock || (a.stance === 'air' && p.onGround)) {
        if (a.parried && a.stance === 'stand' && p.onGround) p.bellAt = G.tick;
        p.atk = null; p.state = p.onGround ? (held.down ? 'crouch' : 'idle') : 'fall';
      } else if (p.atkBuf > 0 && weapon === a.id && a.t >= endOf(a)) startAttack(p, weapon, true);
    }
    if (p.atkBuf > 0 && !p.atk && p.state !== 'dive' && p.state !== 'heel' && p.state !== 'grapple' && (p.state !== 'dash' || p.dashT >= DASH_TAIL) && (p.state !== 'slide' || !lowCeiling(p))) startAttack(p, weapon);   // (out of a slide too, where he has room to stand)
    if (p.spellBuf > 0 && !p.atk && p.state !== 'dash' && p.state !== 'slide' && cast(p)) { p.spellBuf = 0; p.castAt = 0; }
    if (p.castT > 0) { p.castT--; p.castAt++; }
    // ---- the dodge (a backdash): a long hop back. Airborne for the first fourteen ticks, then the heel catches and he skids to a stop (about 55 px in all).
    // He may dodge out of a blow struck on the ground once it has been delivered (its hit frames have begun), never out of its wind-up.
    if (p.dashBuf > 0 && p.onGround && (!p.atk || (p.atk.swung && p.atk.stance !== 'air')) && p.dashCd <= 0 && p.state !== 'dash' && p.state !== 'slide' && !(held.down && s.abil.slide)) { p.dashBuf = 0; p.atk = null; p.stood = hbox(p); p.slipT = 0; p.state = 'dash'; p.dashT = 0; p.vx = -p.face * 6.2; p.dashCd = DASH_CD; p.turnT = 0; p.skidT = 0; setAnim(p, 'dash'); p.at = 0; sfx('dash'); spawnFx('dust', p.x + p.face * 6, p.y, { front: false }); kick(p, p.face * 2.5, -1); }
    // the Tumbler's Sash: the dodge in the air. Head over heels the way he holds (or back from what he faces), level, out of reach while he turns; once a leap, and again off whatever the Heel strikes
    if (p.dashBuf > 0 && !p.onGround && s.abil.ph_tumble && !p.tumbled && p.coyote <= 0 && !wet && !p.gr && !p.shot && !(p.atk && p.atk.stance !== 'air') && !['dive', 'heel', 'grapple', 'dash', 'slide'].includes(p.state)) {
      p.dashBuf = 0; p.tumbled = 1; p.atk = null; p.tumT = TUMBLE; p.tumD = held.right === held.left ? -p.face : held.right ? 1 : -1; p.inv = Math.max(p.inv, 11); p.kickT = 0; p.flingT = 0; p.leapUp = false; p.flap = false; p.state = 'jump'; p.flightMove = 'doubleJump'; p.flightStart = G.tick; setAnim(p, 'jump'); p.at = 0; sfx('dash'); spawnFx('dust', p.x - p.tumD * 6, p.y - 20, { front: false }); kick(p, -p.tumD * 2.4, -1);
    }
    if (p.state === 'dash' && s.abil.shade) { p.inv = Math.max(p.inv, 2); p.shadeUntil = G.tick + 1; }   // Shade Step: through the dead and the spirit gates
    if (p.state === 'dash') { p.dashT++; p.vx *= p.dashT > 14 ? 0.66 : 0.93; mv = 0; if (p.dashT === 14) { spawnFx('dust', p.x - p.face * 9, p.y, { front: false }); sfx('step'); } if (p.dashT >= 22 || !p.onGround) p.state = 'idle'; else if (p.dashT >= DASH_TAIL && held.down && !p.atk) { p.state = 'crouch'; p.vx = 0; } }   // down in the skid: straight into the crouch
    // ---- running, the skid, crouching, turning
    const steer = !(p.kickT > 0 || p.flingT > 0 || p.tumT > 0 || p.state === 'slide' || p.state === 'dive' || p.state === 'heel' || p.state === 'grapple');
    let foot = null; p.upT = held.up && !held.down && !p.atk ? (p.upT || 0) + 1 : 0; if (!p.upT) p.upD = 0;   // UP held at the foot of a stair he could walk under: he goes to it and up it
    if (!p.atk && p.state !== 'dash' && steer) {
      if (!mv && p.upT > 6 && p.onGround && (p.ride ? p.upD && p.upRide === p.ride : (foot = stairFoot(p)))) { if (foot) { p.upD = foot.d; p.upRide = null; } mv = p.upD; }
      if (p.onGround && mv === p.face && Math.abs(p.vx) > 1) p.runT = (p.runT || 0) + 1; else if (p.onGround || mv !== p.face) p.runT = 0;
      // DOWN by the head of a stair flush in the floor: he goes to it and down it, for as long as it is held
      let head = null;
      if (p.onGround && held.down && !p.atk && (p.onDeck || (p.well && p.well === p.ride) || (head = stairHead(p)))) {
        if (p.onDeck) { const d = p.deckT === T.UP ? -1 : 1, in0 = (p.x % TILE + TILE) % TILE; if ((d > 0 ? in0 : TILE - in0) > 8) head = { x: p.x - d };   // come to it over the grating, from its low side: on to its top step first
          else { p.well = p.ride = p.deckKey; p.wellD = d; p.onDeck = false; } }
        mv = head ? Math.sign(head.x - p.x) || 1 : p.wellD; if (p.face !== mv) { p.face = mv; turnTails(p, 0); } p.vx = mv * RUN * 0.8; p.skidT = p.turnT = 0; p.state = 'run';
      }
      else if (p.onGround && held.down) { p.state = 'crouch'; p.vx = 0; p.skidT = 0; p.turnT = 0; if (mv && mv !== p.face) { p.face = mv; turnTails(p, 0); } }
      else {
        const running = p.onGround && (p.anim === 'run' || p.anim === 'landRun'); if (!p.onGround) p.turnT = 0;
        if (mv && mv !== p.face) { p.face = mv; turnTails(p); if (running) { p.turnT = TURN; spawnFx('dust', p.x - mv * 8, p.y, { front: false }); } else if (p.onGround) p.pivot = true; }
        // a pivot at a run plants the boot for two ticks (never a step back the old way), is at half pace for three and away; from a stand he is at pace at once
        if (mv) { p.skidT = 0; p.vx = !p.onGround ? mv * RUN : p.turnT > 3 ? 0 : p.turnT > 0 ? mv * RUN * 0.5 : p.anim === 'idleTurn' ? mv * RUN * 0.75 : mv * RUN; }
        else if (p.onGround) { if (running && Math.abs(p.vx) > RUN * 0.9 && p.skidT <= 0) { p.skidT = SKID; spawnFx('dust', p.x + p.face * 10, p.y, { front: false }); } if (p.skidT > 0) { p.skidT--; p.vx *= 0.6; } else p.vx = 0; }
        else airDrag(p);                                                     // let go in the air and the jump carries on a little
        if (p.onGround) p.state = mv ? 'run' : 'idle';
      }
    } else if (p.atk && p.atk.stance === 'air') { if (mv) p.vx = mv * RUN; else airDrag(p); }
    else if (p.flingT > 0 && mv && mv !== Math.sign(p.vx)) p.flingT = 0;     // steer out of a fling
    // ---- jumping (a little grace after leaving a ledge, a little memory of an early press)
    if (p.onGround) { p.coyote = 6; p.airJumps = 0; p.tumbled = 0; p.tumT = 0; p.airT0 = G.tick; } else if (p.coyote > 0) p.coyote--;
    if (p.jumpBuf > 0 && p.coyote > 0 && !footing(p) && (p.state !== 'dash' || p.dashT >= DASH_TAIL) && (p.state !== 'slide' || !lowCeiling(p)) && !(p.atk && p.atk.stance !== 'air')) {   // (out of a slide too, where he has room to stand)
      if (held.down && (backAt(p) !== null || (p.gin && p.gin.g.k !== 'slab' && p.gin.g.k !== 'cart') || tile(p.x, p.y + 1) === T.PLAT || (p.flight && p.flight.k === 'ledge') || p.onDeck)) { if (p.onDeck) p.deckDrop = p.deckKey; p.dropT = 12; p.y += 2; p.onGround = false; p.coyote = 0; if (p.state === 'dash') p.state = 'fall'; }   // down and jump is always the drop through a ledge (and off stone, a plain jump from the crouch)
      else { if (p.state === 'slide') p.vx = p.face * Math.min(Math.abs(p.vx), RUN);   // out of a slide at no more than his run: no gap is cleared that a run could not clear
        const leap = held.up && !held.down && p.leapT > 0 && s.abil.leap && p.state !== 'slide' && !G.room.noWing; if (!leap && G.room.noWing && s.abil.leap && held.up && p.leapT > 0) teach('heavy', 'IT IS WATER, WHATEVER IT LOOKS LIKE. NEITHER THE WING NOR THE SPIRE LEAP WILL LIFT YOU IN IT.'); p.leapT = 0; p.vy = -JUMP * (leap ? 2 : 1); p.leapUp = leap; if (leap) { p.flightMove = 'gallowsHeel'; p.flightStart = G.tick; spawnFx('plumes', p.x, p.y, { front: false }); G.shake = Math.max(G.shake, 2); } p.onGround = false; p.coyote = 0; sfx('jump'); p.state = 'jump'; p.skidT = 0; p.turnT = 0; setAnim(p, 'jump'); p.at = 0; kick(p, 0, 1.6); }
      p.jumpBuf = 0;
    }
    // swimming: with the Tidebreath every press of jump is a stroke up
    if (wet && wet.kind === 'water' && (!sea || s.abil.tide) && p.jumpBuf > 0 && !p.onGround) { p.jumpBuf = 0; p.vy = -3.2; sfx('step'); }
    // the Heel: down and jump in the air, a kick down along his way, boot first. What it strikes he springs off (heel, below), and his second jump
    // comes back to him: across a pit on the heads of what flies over it, over a shield, off a lord's shoulder. It is his from the start.
    if (p.jumpBuf > 0 && held.down && !p.onGround && p.coyote <= 0 && p.dropT <= 0 && !p.atk && !wet && !p.gr && !['heel', 'dive', 'grapple', 'dash'].includes(p.state)) {
      p.jumpBuf = 0; p.state = 'heel'; p.heelT = 0; p.heelY = p.y; p.leapUp = p.flap = false; p.flightMove = null; if (held.right !== held.left) { const f = held.right ? 1 : -1; if (f !== p.face) { p.face = f; turnTails(p); } } setAnim(p, 'heel'); p.at = 0; sfx('dash');
    }
    // the Wall Kick: pressed to a wall in the air, jump pushes off it (or just off it: the wall is remembered for six ticks after he leaves it)
    if (s.abil.kick && !p.onGround) { const w = wallAt(p.x + 3, p.y, HW, HT) ? 1 : wallAt(p.x - 3, p.y, HW, HT) ? -1 : 0; if (w) { p.wallDir = w; p.wallT = 7; } else if (p.wallT > 0) p.wallT--; } else p.wallT = 0;
    if (p.jumpBuf > 0 && !p.onGround && p.coyote <= 0 && s.abil.kick && p.dropT <= 0 && p.state !== 'grapple' && p.state !== 'dive') {
      const wd = p.wallT > 0 ? p.wallDir : 0;
      if (wd) { p.wallT = 0; p.leapUp = false; p.flightMove = null; p.jumpBuf = 0; p.vy = -JUMP; p.vx = -wd * 3.2; p.kickT = 9; if (p.face === wd) { p.face = -wd; turnTails(p); } sfx('jump'); spawnFx('dust', p.x + wd * 6, p.y - 24, { front: false }); kick(p, 0, 1.6); if (!p.atk) { p.state = 'jump'; setAnim(p, 'jump'); p.at = 0; } }
    }
    // the Bat Wing: once the Raven Step is spent, every jump is a wingbeat, and a held jump glides
    if (p.jumpBuf > 0 && !p.onGround && p.coyote <= 0 && s.abil.wing && !G.room.noWing && (p.airJumps >= 1 || !s.abil.raven) && p.dropT <= 0 && p.state !== 'grapple' && p.state !== 'dive') {
      p.jumpBuf = 0; p.vy = -3.6; p.flightMove = null; p.leapUp = false; p.airJumps++; p.flap = true; sfx('dash'); spawnFx('plumes', p.x, p.y - 30, { front: false }); if (!p.atk) { p.state = 'jump'; setAnim(p, 'jump'); p.at = 0; }
    }
    if (s.abil.wing && !G.room.noWing && held.jump && !p.onGround && p.vy > 1.1 && p.state !== 'dive') p.vy = 1.1;
    // the Raven Step: one more jump off nothing, a little lower than the first, shedding feathers
    if (p.jumpBuf > 0 && !p.onGround && p.coyote <= 0 && s.abil.raven && p.airJumps < 1 && p.dropT <= 0 && p.state !== 'grapple' && p.state !== 'dive') {
      p.airJumps++; p.jumpBuf = 0; p.leapUp = false; p.vy = -JUMP * 0.92; p.flightMove = 'doubleJump'; p.flightStart = G.tick; sfx('jump'); spawnFx('plumes', p.x, p.y - 6, { front: false }); kick(p, 0, 2.2);
      if (!p.atk) { p.state = 'jump'; setAnim(p, 'jump'); p.at = 0; }
    }
    if (p.onGround) p.flap = false;
    if (p.onGround || p.vy >= 0) p.leapUp = false;
    if (!held.jump && p.vy < -1.6 && !p.onGround && !p.flap && !p.leapUp) p.vy = -1.6;   // a short press, a short jump (a wingbeat is a wingbeat, and the Spire Leap goes all the way up)
  }

  // ---- physics
  const h = p.state === 'slide' ? HT_SLIDE : crouching ? HT_CROUCH : HT;
  if (p.tumT > 0 && (p.onGround || p.gr || ['dive', 'heel', 'hurt', 'grapple'].includes(p.state))) p.tumT = 0;
  if (p.tumT > 0) { p.tumT--; p.vx = p.tumD * (p.tumT > 3 ? 5.6 : 4.2); p.vy = p.tumT > 2 ? -0.35 : 0; }
  else if (p.state === 'dive') p.vy = 7.5;
  else if (p.state === 'heel') { if (++p.heelT < 5) { p.vx = p.face * 0.6; p.vy = Math.min(0.4, p.vy * 0.5); } else { p.vx = p.face * 3.6; p.vy = 4.8; if (wet) p.state = 'fall'; } }
  else if (sea && !s.abil.tide && !p.onGround) p.vy = p.vy > 2.3 ? Math.max(2.3, p.vy * 0.8) : Math.min(2.3, p.vy + GRAV * 0.5);
  else if (wet && wet.kind === 'water' && !p.onGround) p.vy = Math.min(1.8, p.vy + GRAV * 0.35);
  else if (!p.onGround && p.state !== 'grapple') p.vy = Math.min(FALL_MAX, p.vy + GRAV);
  let nx = p.x + p.vx; nx = clamp(nx, HW + 1, G.rw - HW - 1);
  if (!wallAt(nx, p.y, HW, h)) p.x = nx; else p.vx = 0;
  if (p.onGround) {
    // Stairs (flightAt in src/rooms.js). A bridge he simply walks. A ledge (a way runs on under it) he walks on past and
    // under: he is on it only once he has landed on it from a jump or stepped off the landing at its head onto it. A
    // landing flight (a switchback's) he walks onto from its foot, unless it is the one he has just come down: until he
    // has walked in under that one it is not there underfoot, so he goes on to the next flight down.
    // (a deck head, src/rooms.js deckHead, is the deck he walks across, unless it is the flight he is on: p.ride)
    ride(p.ride); const pl = p.dropT <= 0, all = floorAt(p.x, p.y - (p.flight ? Math.abs(p.vx) + 3 : 14), p.y + 10, pl, false, p.cameDown), on = all === null ? null : { ...floorHit };   // on a flight, no higher than its slope takes him (never up onto another flight's foot over it)
    const d = on && on.t === T.UP ? 1 : -1; let f = all, onIt = on && (on.k === 'ledge' || on.k === 'landing');
    if (onIt && !p.flight) {
      const flat = floorAt(p.x, p.y - 14, p.y + 10, pl, true);
      const climb = (on.k === 'landing' || held.up) && Math.sign(p.vx) === d && all >= p.y - (on.k === 'ledge' ? 15 : Math.abs(p.vx) + 2);   // walking into its foot (a ledge's, which a way runs on under, with UP held)
      if (!climb && flat !== null) { f = flat; onIt = false; } else if (!climb && all < p.y - 1.5) f = null;   // on past its foot, under it; or off an edge
    }
    if (f === null) f = backAt(p);
    p.gin = deckAt(p); if (p.gin) { f = p.gin.y; onIt = false; }   // a gin's deck under him carries him, whatever floor it passes (src/gins.js)
    const was = p.flight; p.flight = f !== null && onIt ? on : null;
    if (p.flight) p.cameDown = null;
    else if (was && was.k === 'landing' && f !== null && G.room.at(was.tx - (was.t === T.UP ? 1 : -1), was.ty + 1) !== was.t) { p.cameDown = flightFoot(was.tx, was.ty, was.t); p.footX = was.tx * TILE + 8; p.footD = was.t === T.UP ? 1 : -1; }   // off its foot
    if (p.cameDown && (p.x - p.footX) * p.footD > TILE) p.cameDown = null;   // he has walked in under it
    if (f === null) { p.onGround = false; p.vy = 0; p.flight = null; p.cameDown = null; } else p.y = f;
    const under = f === null ? null : f === all ? on : { ...floorHit };   // what he stands on now: a step of a flight is his ride (its deck head stays a step to him)
    p.ride = under && (under.t === T.UP || under.t === T.DOWN) && under.k !== 'deck' ? flightFoot(under.tx, under.ty, under.t) : null; p.onDeck = !!(under && under.k === 'deck'); p.deckKey = p.onDeck ? flightFoot(under.tx, under.ty, under.t) : null; if (p.onDeck) p.deckT = under.t; p.deckDrop = null; if (p.upT > 6 && p.upD && p.ride && p.upRide === null) p.upRide = p.ride;
    ride(null);
  } else {
    p.flight = null; p.cameDown = null; p.ride = null; p.onDeck = false; p.gin = null;   // off his feet: whatever flight he was on, he is on it again only by landing on it
    ride(p.deckDrop || null);   // (down and jump off a deck head: he comes down onto that flight's own steps)
    const ny = p.y + p.vy;
    if (p.vy >= 0) {
      const tileY = floorAt(p.x, p.y - 1, ny + 0.5, p.dropT <= 0, false, null, true);
      const back = backAt(p, ny + 0.5);
      let f = back !== null && (tileY === null || back < tileY) ? back : tileY;
      const gin = deckAt(p, ny + 0.5); if (gin && (f === null || gin.y <= f)) { f = gin.y; p.gin = gin; }
      if (f !== null) {
        p.y = f; const hard = p.vy > 3.2; if (!p.gin && f === tileY && (floorHit.k === 'ledge' || floorHit.k === 'landing')) p.flight = { ...floorHit };   // landed on a flight: on it
        if (!p.gin && f === tileY && (floorHit.t === T.UP || floorHit.t === T.DOWN) && floorHit.k !== 'deck') p.ride = flightFoot(floorHit.tx, floorHit.ty, floorHit.t);   // (and riding it: its deck head is a step to him)
        if (hard) { sfx('land'); spawnFx('dust', p.x, p.y, { front: false }); } else sfx('step');
        if (!p.dead && p.state !== 'hurt') { p.landKind = hard ? 'land' : 'landSoft'; p.landT = hard ? 12 : 6; }
        kick(p, 0, hard ? 2.6 : 1.2); p.vy = 0; p.onGround = true; if (p.state === 'heel' && G.save.abil.ph_break && !p.gin && (breakThrough(p) || crackUnder(p))) { p.onGround = false; p.y += 2; p.vx = 0; }
        if (p.state === 'jump' || p.state === 'fall' || p.state === 'grapple' || p.state === 'heel') p.state = 'idle';
        if (p.state === 'dive') { p.state = 'idle'; if (plungeLand(p) || breakThrough(p)) { p.onGround = false; p.y += 2; } }
        if (p.gin) landOn(p.gin);   // it dips, or throws him up again
      } else p.y = ny;
    } else {
      // a head that only clips the corner of a lip (one side) is slid past it, up to 5 px, and keeps rising
      const L = solid(p.x - HW + 1, ny - h), R = solid(p.x + HW - 1, ny - h);
      if (L !== R) for (let k = 1, d = L ? 1 : -1; k <= 5; k++) { const x = p.x + d * k; if (!solid(x - HW + 1, ny - h) && !solid(x + HW - 1, ny - h) && !wallAt(x, p.y, HW, h)) { p.x = x; break; } }
      if (solid(p.x - HW + 1, ny - h) || solid(p.x + HW - 1, ny - h)) p.vy = 0; else p.y = ny;
    }
    ride(null);
    if (!p.onGround && !p.atk && p.state !== 'hurt' && !p.dead && p.state !== 'dive' && p.state !== 'heel' && p.state !== 'grapple' && p.state !== 'slide') p.state = p.vy < 0 ? 'jump' : 'fall';
  }
  // the heel has struck something: up off it, higher with jump held, as free in the air as from a fresh leap
  if (p.state === 'heel' && p.heelT > 4 && (heelHit(p) || heelBell(p) || heelFlier(p) || heelFair(p) || heelTurn(p) || skim(p))) {
    p.y -= 2; p.vy = -JUMP * (held.jump ? (s.abil.ph_spring ? 1.22 : 1) : 0.8); p.vx = p.face * RUN * 0.6; p.state = 'jump'; p.airJumps = 0; p.tumbled = 0; p.leapUp = true; p.springT = G.tick; p.flightMove = s.abil.raven ? 'doubleJump' : null; p.flightStart = G.tick; p.inv = Math.max(p.inv, 6); setAnim(p, 'jump'); p.at = 0; kick(p, 0, -1.4);
  }
  if (p.onGround && tile(p.x, p.y + 2) === T.SOLID && !p.dead && !(G.room.bm && G.room.bm[Math.floor((p.y + 2) / TILE) * G.room.w + Math.floor(p.x / TILE)] === 3) && (sea || !liquidAt(p.x, p.y - 4)) && !p.gin && !onSpikes(p.x, p.y)) p.safe = [p.x, p.y];
  if (p.y > G.rh + 60) { // into the ravine
    setBack(0.1);
  }

  // ---- pick the animation
  if (p.landT > 0) p.landT--;
  const done = (n) => p.anim === n && p.at >= animLen(A[n]);
  if (p.dead) setAnim(p, p.onGround || p.anim === 'deathLand' ? 'deathLand' : 'deathAir');
  else if (p.state === 'hurt') setAnim(p, 'hurt');
  else if (p.state === 'flinch') setAnim(p, 'flinch');
  else if (p.state === 'slide') setAnim(p, 'slide');
  else if (p.state === 'dive') setAnim(p, 'dive');
  else if (p.state === 'heel') setAnim(p, 'heel');
  else if (p.state === 'grapple') setAnim(p, 'grapple');
  else if (!p.atk && p.state !== 'dash') {
    if (!p.onGround) { const near = p.vy > 1.5 && floorAt(p.x, p.y, p.y + 12, p.dropT <= 0) !== null; setAnim(p, p.vy < -2.5 ? 'jump' : p.vy < 1.5 ? 'apex' : near ? 'preland' : 'fall'); }
    else if (p.state === 'crouch') { if (p.anim === 'crouchIn') { if (done('crouchIn')) setAnim(p, 'crouch'); } else if (p.anim !== 'crouch') setAnim(p, /_crouch$/.test(p.anim) || p.anim === 'slide' || p.anim === 'dash' ? 'crouch' : 'crouchIn'); }
    else if (p.state === 'run') {
      if (p.turnT > 0) { p.turnT--; setAnim(p, 'turn'); }
      else if (p.anim === 'run' || (LEAD[p.anim] && !done(p.anim))) { /* carry on */ }
      else if (p.anim === 'idleTurn') setAnim(p, 'runStart');
      else if (p.anim === 'runStart' || p.anim === 'turn') setAnim(p, 'run');
      else if (p.anim === 'landRun') { setAnim(p, 'run'); p.at = 4; }
      else if (p.landT > 0) { setAnim(p, 'landRun'); p.landT = 0; }
      else setAnim(p, p.pivot ? 'idleTurn' : 'runStart');
      p.pivot = false;
      if (p.anim === 'run' && p.at % 16 === 0) sfx('step');           // frames 0 and 8: a boot meets the ground
    } else {
      p.turnT = 0; p.pivot = false;
      if (p.landT > 0) setAnim(p, p.landKind);
      else if (p.skidT > 0 || (p.anim === 'stop' && !done('stop'))) setAnim(p, 'stop');
      else if (p.anim === 'crouch' || p.anim === 'crouchIn' || p.anim === 'slide' || /_crouch$/.test(p.anim)) setAnim(p, 'crouchOut');
      else if (p.anim === 'crouchOut' && !done('crouchOut')) { /* stand up */ }
      else setAnim(p, 'idle');
    }
  }
  // the open hand thrown out, wherever a spell can leave him: standing, crouched, at a run (his legs keep their stride) and in the air
  const casting = p.castT > 0 && !p.atk && !p.dead && (p.state === 'idle' || p.state === 'run' || p.state === 'crouch' || p.state === 'jump' || p.state === 'fall');
  p.over = !casting ? null : !p.onGround ? 'castAir' : p.state === 'crouch' ? 'castCrouch' : p.anim === 'run' ? 'castRun' : 'cast';
  if (p.onGround || p.atk || p.over || p.pose || !['jump', 'fall'].includes(p.state)) p.flightMove = null;
  if (p.atk || p.over || p.pose || p.anim !== 'idle') p.bellAt = undefined;
  breathe(p);   // in the Drowned Quarter (src/tide.js)
  if (G.tick > 120) need(MOVES);   // fetched a couple of seconds into play (not on the way in), and kept fresh: he is always on screen
  p.performance = accent(p);
  p.peekT = p.onGround && held.down && p.state === 'crouch' && !p.atk && !p.dead ? p.peekT + 1 : 0;   // long enough on one knee and the view looks down (world.js camera)
  if (--p.blink < -4) p.blink = irnd(150, 320);

  if (p.sure > G.tick && G.tick % 9 === 0) spawnFx('spark', p.x + p.face * irnd(8, 20), p.y - irnd(24, 46));   // the edge he has on them, till he spends it
  // ---- afterimages and scarf
  const fast = !p.dead && (p.state === 'dash' || p.state === 'dive' || p.state === 'heel' || p.state === 'grapple' || p.runT > 50 && s.abil.wolf || (!p.onGround && p.vy > 3.4) || (p.atk && p.atk.stance === 'air') || (G.buffs && G.buffs.haste && G.buffs.haste.id && p.onGround && Math.abs(p.vx) > 1));   // core: a wind spell (Tailwind) leaves his afterimages as he runs
  // a living coat (src/coat.js) leaves its own in place of the blue: in its colours and drawn in lines, whenever he runs or is in the air, three at most and well apart
  const reel = p.state === 'hurt' || p.state === 'flinch', TR = reel ? null : trailOf(), go = fast || (TR && !p.dead && (Math.abs(p.vx) > 1.1 || !p.onGround)), gap = TR ? (p.onGround ? 30 : 22) : GAP, most = TR ? 3 : GHOSTS, life = (t) => (t.pal.lines ? [8, 14] : FADE);
  const lastG = p.trail[p.trail.length - 1]; if (go && shownName(p) !== 'murderStep' && (!lastG || Math.abs(lastG.x - p.x) + Math.abs(lastG.y - p.y) * 0.45 >= gap)) { ghost(p, TR || GHOST); if (p.trail.length > most) pool.push(p.trail.shift().c); }   // one for every stretch he has actually covered, never more than four (six)
  for (const t of p.trail) { if (!t.pal.lines && !t.seen && !(t.seen = Math.abs(t.x - p.x) + Math.abs(t.y - p.y) >= CLEAR) && ++t.wait < 12) continue; t.t++; const k = life(t).indexOf(t.t); if (k >= 0 && k < t.pal.length - 1) tone(t.c, k + 1, t.pal); }
  while (p.trail.length && p.trail[0].t >= life(p.trail[0]).at(-1)) pool.push(p.trail.shift().c);
  wearFx(p);
  if (!p.fresh && !p.dead && !p.gone && !quiet() && !p.tell && p.state !== 'hurt' && p.state !== 'flinch') shedScarf(G.parts, scarfLook(), p.scarf, p.scarf2, p.face, G.tick, Math.abs(p.vx) > 0.8 || !p.onGround);
  // the knot is painted on the back of his neck; when he turns it does not jump the 14 px to the other side, it is carried round behind his neck in six ticks
  const an = A[shownName(p)], [fi] = animAt(an, shownT(p)), sc = an.sc[fi], kt = sc[0] * p.face;
  if (p.kface !== p.face) { p.kd = p.kx === undefined ? 0 : p.kx - kt; p.kface = p.face; } else p.kd -= clamp(p.kd, -2.5, 2.5);   // only the turn is carried: within a clip the knot goes where his neck goes, a lunge and all
  p.kx = kt + p.kd;
  if (p.state === 'dash') { p.swingT = SWING; p.slackT = 26; } else if (p.slackT > 0) p.slackT--;   // going back, the tails are left in front of him: they may cross his shoulders for as long as he does, and are let fall behind again after
  const ax = p.x + p.kx, ay = p.y + sc[1];
  const wind = airOf(p);   // his own going through the air, and no other: indoors nothing blows
  if (p.fresh || Math.abs(p.scarf[1].x - ax) + Math.abs(p.scarf[1].y - ay) > 24) { p.kx = kt; p.kd = 0; settleScarf(p, p.x + kt, ay, sc[0]); p.fresh = false; }   // a new room, or he was put somewhere else
  chain(p.scarf, p, ax, ay, sc[0], wind, G.tick, 0); chain(p.scarf2, p, ax - p.face, ay + 2, sc[0] - 1, wind, G.tick, 2.1);
}

// ---- drawing
const shown = (p) => ART.atlases.hero.anims[shownName(p)];
const curIndex = (p) => animAt(shown(p), shownT(p))[0];
// the body, and while he strikes the smear and the weapon, with the feet at (x, y)
function paint(ctx, p, x, y, tint = null, bare = false) {
  const i = curIndex(p), an = shown(p), flip = p.face < 0, a = p.atk, L = scarfLook();
  if (a && an.wb && an.wb[i]) wield(ctx, p, x, y, tint, bare, i, an, flip);   // hauled round behind his back: it goes down before he does
  if (!tint && !bare) heroAs(ctx, an.frames[i], x, y, flip, L, coatShown(), bootsShown()); else draw(ctx, an.pack || 'hero', an.frames[i], x, y, flip, tint);
  if (!tint && !bare && an.ey[i] && p.blink < 0) draw(ctx, 'hero', 'blink', x + an.ey[i][0] * p.face, y + an.ey[i][1], flip);
  if (p.mask > 0 && !tint && !bare && an.ey[i]) drawMask(ctx, x + an.ey[i][0] * p.face, y + an.ey[i][1], flip);
  if (a && !(an.wb && an.wb[i])) wield(ctx, p, x, y, tint, bare, i, an, flip);
}
// the smear and the weapon in his fist on frame i of a blow
function wield(ctx, p, x, y, tint, bare, i, an, flip) {
  const H = ART.atlases.hero, a = p.atk, w = WEAPONS[a.id], pk = packOf(a.id); need(pk);
  const aff = !tint && !bare ? w.aff : null;   // an afflicted weapon glows in its affliction's ramp and its smear takes it on (src/techs.js)
  if (!bare) { if (w.cls === 'whip') { drawGlow(ctx, pk, `t_${a.id}_${a.stance}_${i}`, x, y, flip, aff); draw(ctx, pk, `t_${a.id}_${a.stance}_${i}`, x, y, flip); } else { const ts = H.tsets[w.tset], tk = ts && ts.trails[a.name] && ts.trails[a.name][i]; if (tk) drawSmear(ctx, tk, x, y, flip, aff); } }
  if (w.anim === 'bow') { drawGlow(ctx, pk, `b_${a.id}_${a.stance}_${i}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, aff); draw(ctx, pk, `b_${a.id}_${a.stance}_${i}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, tint); return; }
  let wa = (an.wh && (w.type === 'greataxe' || w.type === 'greathammer') ? an.wh : w.reach > 45 ? an.wl : w.reach > 34 ? an.wm : an.wa)[i];   // longer blades, and heads, are held at angles that keep them off the floor
  if (wa >= 0 && lands(a.name, i)) { const F = ART.atlases[pk]; if (F && F.frames) wa = landing(an.hd[i][1], (ai) => { const f = F.frames[`w_${a.id}_${ai}`]; return f && f.h - f.oy; }, wa); }   // and a smith's blow comes to rest on the stone
  if (wa >= 0) { drawGlow(ctx, pk, `w_${a.id}_${wa}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, aff); draw(ctx, pk, `w_${a.id}_${wa}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, tint); }
}
// ---- the scarf he wears (src/kit.js): its look is made by src/scarf.js (its cut, pattern, cloth and what its tier makes
// of them). The tails are drawn in it below; the wrap at his neck is painted in the hero sprite in the purple ramp, and
// recoloured here once per frame and scarf into a cached canvas (never per tick).
const LOOKS = new Map(), WRAP = new Map();
export function scarfLook(id = shownId('scarf')) {
  const it = id ? ITEM(id) : null; let L = LOOKS.get(it && it.look ? id : 'purple'); if (L) return L;
  L = scarfLookOf(id, it, ART.palette); if (ART.palette) LOOKS.set(L.own ? 'purple' : id, L); return L;
}
const hexRgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
// the cloth maps (assets/sprites/hero_cloth.png and hero_moves_cloth.png: where on his coat and boots each pixel of a
// frame lies), one beside each of his sheets, each fetched the first time a harness with a look is shown on that sheet
const cloths = {};
function clothReady(sheet) {
  const c = cloths[sheet] || (cloths[sheet] = { x: null, asked: false }); if (c.x) return true; const a = atlasMeta(sheet); if (c.asked || !a || !a.cloth) return false; c.asked = true;
  askPic('assets/' + a.cloth, (im) => { const k = canvasOf(im.width, im.height), x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); c.x = x; }, () => { c.asked = false; }); return false;
}
// One frame of him as he is dressed: scarf look L, coat look CL, boot look BL (either may be null: his own). A frame is
// repainted once for each phase of a living look and kept; the three latest outfits are kept (the book tries others on).
export function heroAs(ctx, name, x, y, flip, L, CL, BL, tick = G.tick) {
  const sheet = sheetOf(name), a = ART.atlases[sheet], f = a && a.frames[name]; if (!f || !a.img) return;
  if ((CL || BL) && !clothReady(sheet)) CL = BL = null;
  if (L.key === 'purple' && !CL && !BL) { draw(ctx, sheet, name, x, y, flip); return; }
  const lk = L.key + '|' + (CL ? CL.key : '') + '|' + (BL ? BL.key : ''); let W = WRAP.get(lk);
  if (!W) { if (WRAP.size >= 3) WRAP.delete(WRAP.keys().next().value); W = new Map(); WRAP.set(lk, W); }
  const cph = CL && CL.phase ? CL.phase(tick) : -1, bph = BL && BL.phase ? BL.phase(tick) : -1, key = name + (flip ? '|f' : '|') + cph + '|' + bph; let c = W.get(key);
  if (!c) {
    if (W.size > 700) W.clear();
    c = canvasOf(f.w, f.h); const g = c.getContext('2d'); if (flip) { g.translate(f.w, 0); g.scale(-1, 1); } g.drawImage(a.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
    const d = g.getImageData(0, 0, f.w, f.h), q = d.data;
    if (L.key !== 'purple') { const from = ((ART.palette && ART.palette.HERO && ART.palette.HERO.scarf) || SCARF).map(hexRgb), to = L.wrap.map(hexRgb);
      for (let k = 0; k < q.length; k += 4) { if (!q[k + 3]) continue; for (let m = 0; m < from.length; m++) if (q[k] === from[m][0] && q[k + 1] === from[m][1] && q[k + 2] === from[m][2]) { const t = to[Math.min(m, to.length - 1)]; q[k] = t[0]; q[k + 1] = t[1]; q[k + 2] = t[2]; break; } } }
    if (CL || BL) dress(q, cloths[sheet].x.getImageData(f.x, f.y, f.w, f.h).data, f.w, f.h, flip, CL, BL, cph, bph);
    g.putImageData(d, 0, 0); W.set(key, c);
  }
  ctx.drawImage(c, Math.round(x) - (flip ? f.w - f.ox : f.ox), Math.round(y) - f.oy);
}
const drawTails = (ctx, p, cx, cy) => { const L = scarfLook(), still = p.onGround && Math.abs(p.vx) < 0.5; drawTail(ctx, p.scarf2, cx, cy, p.face, L, 1, G.tick, false, still); drawTail(ctx, p.scarf, cx, cy, p.face, L, 0, G.tick, false, still); };

// afterimages: each is a snapshot of the figure and his weapon (not the scarf: its purple must stay his alone) flattened to
// a two-tone silhouette: an indigo body inside one hard cyan contour, whole for the first third of its life, so the shape
// of him reads on any wall; then the inside goes by dither, never by transparency, and the contour is left; then half of that, cold and dark.
// (Its life is counted from when he has left it behind and it is first seen.)
// There are never more than four, one is dropped for every GAP pixels he covers, and none is shown until he has begun to leave it.
const GW = 200, GH = 150, GOX = 100, GOY = 116, GAP = 22, GHOSTS = 4, FADE = [5, 10, 15], CLEAR = 12, pool = []; let mask = null;
// [contour, body, how many of sixteen of the body's pixels are cut away, and of the contour's]: the glass ramp's blues
const GHOST = [['#74a8e8', '#16215a', 0, 0], ['#74a8e8', '#24408c', 8, 0], ['#24408c', '#16215a', 12, 8]];
const ROWS = new Map();
const rowsOf = (col, n) => { const k = col + n; let p = ROWS.get(k); if (!p) { const c = canvasOf(1, n), x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 1, 1); p = x.createPattern(c, 'repeat'); ROWS.set(k, p); } return p; };
function tone(c, stage, pal = GHOST) {
  const x = c.getContext('2d'), m = mask.getContext('2d'), [rim, body, cut, cutR] = pal[stage];
  if (pal.lines) {   // a living coat's echo: his whole pose, flat, in the dark step, with the light step ruled across it (one row in `cut`)
    x.globalCompositeOperation = 'source-in'; x.fillStyle = body; x.fillRect(0, 0, GW, GH);
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = rowsOf(rim, cut); x.fillRect(0, 0, GW, GH); x.globalCompositeOperation = 'source-over'; return; }
  // the first time, the contour is found: whatever has open air on any of its four sides. (c.in keeps the inside for the later stages.)
  if (!stage) { const q = c.in || (c.in = canvasOf(GW, GH)), z = q.getContext('2d'); z.globalCompositeOperation = 'source-over'; z.clearRect(0, 0, GW, GH); z.drawImage(c, 0, 0); z.globalCompositeOperation = 'destination-in'; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) z.drawImage(c, i, j); }
  m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, GW, GH); m.drawImage(c.in, 0, 0); m.globalCompositeOperation = 'source-in'; m.fillStyle = body; m.fillRect(0, 0, GW, GH);
  if (cut) { m.globalCompositeOperation = 'destination-out'; m.fillStyle = screen('#000000', cut); m.fillRect(0, 0, GW, GH); }
  x.globalCompositeOperation = 'source-in'; x.fillStyle = rim; x.fillRect(0, 0, GW, GH);
  x.globalCompositeOperation = 'destination-out'; x.drawImage(c.in, 0, 0); if (cutR) { x.fillStyle = screen('#000000', cutR); x.fillRect(0, 0, GW, GH); }
  x.globalCompositeOperation = 'source-over'; x.drawImage(mask, 0, 0);
}
// a man of gold light where another run went (src/trials.js): figureOf says how he stands (the clip, its frame), drawShade draws him so. Twenty-four poses are kept
export const figureOf = (p) => [shownName(p), curIndex(p)];
const SHADE = [['#f7d868', '#d9a633', 0, 0], ['#f7d868', '#d9a633', 8, 0]], shades = new Map();
export function drawShade(ctx, x, y, face, name, i, pal = SHADE) {   // (pal: other colours, with an `id` of their own; one of a single row is a figure cut whole; `wet`: lights laid on it, [x, y, w, h, colour] from his feet)
  const an = ART.atlases.hero.anims[name]; if (!an || !an.frames || !an.frames[i]) return; const k = name + '|' + i + '|' + face + (pal.id || ''); let c = shades.get(k);
  if (!c) { const sh = sheetOf(an.frames[i]); if (!ART.atlases[sh] || !ART.atlases[sh].img) return; mask = mask || canvasOf(GW, GH); if (shades.size >= 24) { const q = shades.keys().next().value; c = shades.get(q); shades.delete(q); } else c = canvasOf(GW, GH); c.in = null; const z = c.getContext('2d'); z.globalCompositeOperation = 'source-over'; z.clearRect(0, 0, GW, GH); draw(z, sh, an.frames[i], GOX, GOY, face < 0); tone(c, 0, pal); if (pal[1]) tone(c, 1, pal); c.in = null; if (pal.wet) { z.globalCompositeOperation = 'source-atop'; for (const [a, b, w, h, q] of pal.wet) { z.fillStyle = q; z.fillRect(GOX + a, GOY + b, w, h); } z.globalCompositeOperation = 'source-over'; } shades.set(k, c); }
  ctx.drawImage(c, x - GOX, y - GOY);
}
export const dropShades = () => shades.clear();
function ghost(p, pal = GHOST) {
  mask = mask || canvasOf(GW, GH); const c = pool.pop() || canvasOf(GW, GH), x = c.getContext('2d');
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, GW, GH); paint(x, p, GOX, GOY, null, true);
  tone(c, 0, pal); p.trail.push({ c, pal, x: Math.round(p.x / 4) * 4, y: Math.round(p.y / 4) * 4, t: 0, wait: 0 });   // on a 4 px lattice, so two that overlap are dithered on the same pixels and never thicken into a veil
}

// is there masonry over him where a standing man's head and shoulders would be? (a slide cannot end under it)
function lowCeiling(p) { for (let y = p.y - HT + 1; y < p.y - HT_SLIDE; y += 8) if (solid(p.x - HW + 1, y) || solid(p.x + HW - 1, y)) return true; return solid(p.x - HW + 1, p.y - HT_SLIDE - 1) || solid(p.x + HW - 1, p.y - HT_SLIDE - 1); }
const airDrag = (p) => { p.vx *= 0.88; if (Math.abs(p.vx) < 0.15) p.vx = 0; };
export function liquidAt(x, y) { const r = G.room; if (!r.liquids) return null; for (const l of r.liquids) if (x >= l.x0 * TILE && x < (l.x1 + 1) * TILE && y > l.y0 * TILE && y < (l.y1 + 1) * TILE && !(l.bells && l.bells.length && inBell(l, x, y))) return l; return null; }
// the Skimming Irons: the Heel comes down on the face of a water and is thrown off it, as a flat stone is
function skim(p) { if (!G.save.abil.ph_skim) return false; const l = liquidAt(p.x + p.face * 4, p.y + 5); if (!l || l.kind !== 'water' || p.y > l.y0 * TILE + 8) return false; spray(p.x + p.face * 4, l.y0 * TILE); sfx('plunge'); return true; }
export function drawPlayer(ctx, cx, cy) {
  const p = G.player;
  if (p.gr) { const ga = ART.atlases.hero.anims.grapple, gh = p.anim === 'grapple' && ga && ga.hf ? ga.hf[curIndex(p)] : [8, -40], hx = p.x + p.face * gh[0] - cx, hy = p.y + gh[1] - cy, gx = p.gr.x - cx, gy = p.gr.y + 10 - cy, n = Math.max(1, Math.round(Math.hypot(gx - hx, gy - hy) / 3)); for (let i = 0; i <= n; i++) { ctx.fillStyle = i % 3 ? '#1f523a' : '#62984a'; ctx.fillRect(Math.round(hx + ((gx - hx) * i) / n), Math.round(hy + ((gy - hy) * i) / n), 2, 2); } }
  // as mist through a grate: a drift of cloud where he is
  const b = hbox(p); if (G.ents.some((e) => e.type === 'bar' && e.kind === 'grate' && e.open && b[0] < (e.x1 + 1) * TILE + 4 && b[0] + b[2] > e.x0 * TILE - 4)) { for (let i = 0; i < 7; i++) { const a = G.tick * 0.2 + i; ctx.fillStyle = i & 1 ? '#c2e2ff' : '#74a8e8'; ctx.fillRect(Math.round(p.x - cx + Math.sin(a) * 6 - 4), Math.round(p.y - cy - 8 - i * 6), 8, 4); } return; }
  for (const t of p.trail) if (Math.abs(t.x - p.x) + Math.abs(t.y - p.y) >= CLEAR) ctx.drawImage(t.c, t.x - cx - GOX, t.y - cy - GOY);   // only once he has begun to leave it behind (it is drawn under him)
  if (p.inv > 0 && p.inv < 9000 && !p.flash && (G.tick >> 1) & 1 && p.state !== 'hurt' && p.state !== 'flinch' && p.state !== 'dash' && !(G.tick - p.springT < 8) && !(p.shadeUntil >= G.tick && p.inv <= 2)) return;   // (a Shade Step is told by its afterimages: he is not blinked out from in front of them)
  if (p.gone || p.way === 'off') return;   // carried off by a Wayring, or flickering out in its storm (src/shrines.js)
  // on a stair he glides along the ramp while he moves and settles onto the painted tread when he stops (no bobbing from tread to tread)
  p.td = (p.td || 0) + ((p.onGround && Math.abs(p.vx) < 0.2 ? treadDy(p.x, p.y) : 0) - (p.td || 0)) * 0.25;
  const dais = daisLift(p); cy += dais - (p.onGround ? Math.round(p.td) : 0);   // on a stair, his feet on the painted tread rather than the ramp under it; on a Wayring, on its table
  drawAura(ctx, p, cx, cy + (p.onGround ? Math.round(p.td) - dais : 0));
  if (p.way) { drawLit(ctx, p.x - cx, p.y - cy, p.way, (c, x, y) => { drawTails(c, p, Math.round(p.x) - x, Math.round(p.y) - y); paint(c, p, x, y); }); return; }   // taken by a Wayring: a man made of light
  if ((shownName(p) !== 'murderStep' || shownT(p) < 3 || shownT(p) > 13)) drawTails(ctx, p, cx, cy);
  paint(ctx, p, p.x - cx, p.y - cy, p.flash ? '#ffffff' : null);
  const c = p.clasp;
  if (c) draw(ctx, c.atlas, c.frame, c.x - cx, c.y - cy, c.flip);
}
