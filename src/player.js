import {fallenHand} from './foes/procession_sets.js';
// The hero: movement in the old castle manner (held jumps, a backdash hop, attacks that plant the feet on the ground and
// ride the jump in the air), the simulated scarf, dithered afterimages, and the RPG sheet.
// Art contract (assets/art.json, hero atlas): anims[name] = { frames, dur, loop, sc (scarf knot), sh (near shoulder),
// hd (striking-hand pixel), wa / wm / wl (weapon angle index for short, medium and long blades, -1 = hidden behind a smear; the heavy swings also carry
// wh, the angles a great axe or great hammer is held at so its head clears the floor), ey (eye pixel for the blink, or null) } and
// tsets[set] = { trails[anim][frame], hit[anim][frame] = [x, y, w, h] from the feet } (the smears shared by every weapon swung
// alike, src/arms.js tsetOf); the weapons themselves are in the arms packs (frames w_<id>_<angle>, see packOf below).
// His hands are empty until he strikes: the weapon is drawn only for the length of an attack.
// Movement anims beside the ones he always had: slide (the low kick), dive (the plunge), grapple (hanging from the briar
// by one hand: hd is that hand) and the open hand of a spell in every state he can cast from (cast, castCrouch, castAir,
// castRun: the run cycle frame for frame, with the casting arms).
import { ART, draw, animAt, animLen, canvasOf, screen, need, atlasMeta } from './assets.js';
import { EL_TOUCH } from './arms.js';
import { DYES } from './kit.js';
import { dress } from './coat.js';
import { shownId, coatShown, bootsShown, wearFx, drawAura, trailOf } from './coatfx.js';
import { ITEM } from './gear.js';
import { G, WEAPONS, HARD, xpFor, raise, clamp, rnd, irnd, storeSave } from './state.js';
import { held, pressed, touchActive, touchUI } from './input.js';
import { floorAt, floorHit, flightFoot, wallAt, solid, tile, treadDy, ride } from './world.js';
import { daisLift } from './shrines.js';
import { T, TILE } from './rooms.js';
import { roomLv } from './castle.js';
import { spawnFx, number, blood, scatter } from './fx.js';
import { sfx } from './audio.js';
import { stat, gift, defence, loose, cast, boomOut, flaskOut, thorns, packOf, inHand, wornIn } from './magic.js';
import { plungeLand } from './enemies.js';
import { wardBroke } from './familiars.js';
import { CANCEL, TYPE_CANCEL, armAtk, strPart } from './heft.js';
import { wantsTech, loosenTech, swingFx, blowLanded, drawGlow, drawSmear, thirstOf, edgeOf, colossalThud } from './techs.js';

const RUN0 = 2,   // a whole number of pixels a tick: the world scrolls evenly instead of in a 2-2-2-1 judder
   JUMP0 = 5.5, GRAV = 0.215, FALL_MAX = 6.4, HW = 6, HT = 54, HT_CROUCH = 34, HT_SLIDE = 22;
const INK = '#140d1f', SCARF = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'];
const BUF = 6;                                                               // ticks an early press of strike, dodge or cast is remembered (jump keeps its own seven)
const DASH_TAIL = 12, DASH_CD = 18;                                          // from this tick of a backdash he may crouch, jump or strike out of its skid; ticks before the next one
const TURN = 5, SKID = 5;                                                    // the pivot at a run and the brake: short, and never a step backwards
const LAUNCH = 0.22;                                                         // a blow worth this much of his whole life (or a heavy one) throws him; less only staggers him
const LEAD = { idleTurn: 1, runStart: 1, turn: 1, landRun: 1 };            // run lead-ins that play out before the cycle starts
// scarf: two tails from the knot, wide at the neck, tapering to a forked tip
const TAIL_A = [5, 5, 5, 5, 5, 5, 4, 4, 4, 3, 3, 3, 3, 3], TAIL_B = [4, 4, 4, 4, 4, 4, 3, 3, 3, 3], SEG = 3;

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
export const hbox = (p) => {
  const h = p.state === 'slide' ? HT_SLIDE : p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? HT_CROUCH : HT;
  let dx = 0; const an = p.atk && ART.atlases.hero && ART.atlases.hero.anims[p.atk.name];
  if (an && an.sh) { const [i] = animAt(an, p.atk.t), lean = an.sh[i] ? an.sh[i][0] + 5 : 0; dx = clamp(lean - 7, 0, 20) * p.face; }   // (eased in from a shoulder 2 px out, so a turned shoulder never hops the box)
  return [p.x - HW + dx, p.y - h, HW * 2, h];
};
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
  if (G.rite && G.rite.kind === 'save' && G.rite.set) return ['vesperOath', Math.max(0, G.rite.t - 1)];
  if (p.anim !== 'idle' || G.rite) return null;
  const reply = G.tick - p.bellAt;
  if (reply >= 0 && reply < 24) return ['bellguard', reply];
  if (G.cine) return null;                 // he does not toss his sword about while someone is speaking to him
  const beat = p.at % 720 - 420;
  if (beat >= 0 && beat < 120 && ['sword', 'rapier', 'sabre', 'katana'].includes(WEAPONS[G.save.equip]?.type)) return ['silverToss', beat];
  return null;
}
const performing = (p) => p.performance && !p.atk && !p.over && !p.pose && !p.dead && p.state !== 'hurt' && p.state !== 'flinch';
const shownName = (p) => (p.pose ? p.pose.anim : performing(p) ? p.performance[0] : p.over || p.anim);
const shownT = (p) => (p.pose ? p.pose.t : performing(p) ? p.performance[1] : p.atk ? p.atk.t : p.over && p.over !== 'castRun' ? p.castAt : p.at);
// push the scarf tails: an impulse that grows towards the tips
const kick = (p, vx, vy) => { for (const tail of [p.scarf, p.scarf2]) for (let i = 1; i < tail.length; i++) { const k = i / tail.length; tail[i].px -= vx * k; tail[i].py -= vy * k; } };
// he has turned round: the tails are not put behind him, they are thrown there. For a few ticks they may cross his
// shoulders (chain() lets them through while swingT runs), and an impulse that grows towards the tips whips them over.
const SWING = 18;
const turnScarf = (p, lift = -0.3) => { p.swingT = SWING; kick(p, -p.face * 3.8, lift); };

export function gainXp(n) {
  const s = G.save; s.xp += n;
  while (s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); raise(s); G.banner = { text: 'LEVEL UP', sub: 'LEVEL ' + s.lvl, t: 0, gold: true }; sfx('level'); storeSave(); const p = G.player; for (let i = 0; i < 10; i++) spawnFx('spark', p.x + rnd(-16, 16), p.y - rnd(8, 60)); }
}
// o.heavy: a blow that throws him whatever it costs; o.plant: he keeps his feet whatever it costs (set back on the ledge after a fall)
export function hurtPlayer(dmg, fromX, o = {}) {
  const p = G.player, s = G.save; if (p.inv > 0 || p.dead) return;
  // a familiar's ward turns one ordinary blow whole and breaks in a ring of light (a lord's blow goes through it)
  { const w = G.buffs.ward; if (w && w.turn && !o.boss) { G.buffs.ward = null; p.inv = 36; p.flash = 6; wardBroke(p.x, p.y - 30); sfx('clang'); number(p.x, p.y - 62, 'WARDED', '#f0d87a', true); G.shake = Math.max(G.shake, 3); return; } }
  const d = Math.min(Math.max(1, dmg - defence() + irnd(-1, 1)), o.boss ? 1e9 : Math.ceil(s.hpMax * HARD.cap)), away = Math.sign(p.x - fromX || -p.face); s.hp = Math.max(0, s.hp - d);
  number(p.x, p.y - 58, d, '#ff5a5a'); blood(p.x, p.y - 34, 10, away); sfx('hurt'); G.shake = Math.max(G.shake, 5); G.freeze = Math.max(G.freeze, 3);
  // a colossal sword on the floor, before its blow: he is the anvil. The hurt goes in, the swing goes on (a lord's blow and a heavy throw still break it)
  if (s.hp > 0 && p.atk && p.onGround && !p.atk.swung && !o.heavy && !o.boss && !o.plant && WEAPONS[p.atk.id] && WEAPONS[p.atk.id].type === 'colossal') { p.flash = 6; p.inv = 40; thorns(fromX); spawnFx('spark', p.x, p.y - 34); return; }
  p.atk = null; p.flash = 6; p.turnT = 0; p.skidT = 0; p.landT = 0; p.atkBuf = p.dashBuf = p.spellBuf = 0; p.over = null; thorns(fromX);
  if (s.hp > 0 && o.plant) { p.state = 'flinch'; setAnim(p, 'flinch'); p.at = 0; p.vx = p.vy = 0; p.onGround = true; p.inv = 90; p.hurtT = 14; kick(p, -away, -1); }   // put back on his feet: a stagger and a long moment no one can touch him
  else if (s.hp > 0 && p.onGround && !o.heavy && d < s.hpMax * LAUNCH) { p.state = 'flinch'; setAnim(p, 'flinch'); p.at = 0; p.vx = away * 1.5 * (1 - gift('firm') / 100); p.inv = 55; p.hurtT = 11; kick(p, -away * 1.5, -1); } // a light hit: he gives ground but keeps his feet
  else { p.state = 'hurt'; setAnim(p, 'hurt'); p.at = 0; p.vx = away * 2.3; p.vy = -3.1; p.onGround = false; p.inv = 80; p.hurtT = 26; kick(p, -away * 2, -2); }
  if (s.hp <= 0) { scatter(hbox(p),away); p.dead = 1; s.deaths = (s.deaths || 0) + 1; p.state = 'dead'; p.inv = 9999; setAnim(p, 'deathAir'); sfx('die'); }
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
function startAttack(p, id) {
  // A dodge or landing can end the pose early. The other weapon still has to wait.
  if (p.attackClock && p.attackClock.id !== id) return;
  p.atkBuf = 0;
  if (!id || (WEAPONS[id].cls === 'throw' && boomOut(id)) || (WEAPONS[id].type === 'flask' && flaskOut(id))) return;   // (one flask of a kind in the air at a time)
  const w = WEAPONS[id], stance = !p.onGround ? 'air' : held.down ? 'crouch' : 'stand';
  need(packOf(id));
  p.atk = { id, cls: w.cls, stance, name: `${w.anim}_${stance}`, t: 0, sp: (w.speed || 1) * (1 + gift('quick') / 100), hits: new Set(), swung: false, el: w.el, pierce: w.pierce, onHit: weaponHit, tech: wantsTech(p, p.atkUp, id) };   // UP + STRIKE: its art (src/techs.js)
  p.attackClock = p.atk;
  p.state = 'attack'; setAnim(p, p.atk.name); p.at = 0; p.turnT = 0; p.skidT = 0;
  if (p.onGround) { p.vx = 0; p.runT = 0; }
}
// world-space box of the blade on this tick, or null
export function attackBox(p) {
  const a = p.atk; if (!a || a.cls === 'throw' || a.cls === 'shoot') return null; const H = ART.atlases.hero, [i] = animAt(H.anims[a.name], a.t), h = hitOf(a, i); if (!h) return null;
  return p.face > 0 ? [p.x + h[0], p.y + h[1], h[2], h[3]] : [p.x - h[0] - h[2], p.y + h[1], h[2], h[3]];
}

// one scarf tail: verlet nodes on a fixed-length chain, blown by the wind, kept behind the line of the spine and below the bun
// (no node outruns 4 px a tick: it is cloth, not a lash)
function chain(nodes, p, ax, ay, sx, wind, t, phase) {
  const n = nodes.length, sw = p.swingT > 0 ? 40 * (p.swingT / SWING) : 0, dmp = p.swingT > 0 ? 0.8 : 0.88; nodes[0].x = ax; nodes[0].y = ay;   // (thrown over on a turn it is heavier in the air, so it lands and stays)
  for (let i = 1; i < n; i++) { const q = nodes[i], k = i / n; let vx = (q.x - q.px) * dmp, vy = (q.y - q.py) * dmp; const sp = Math.hypot(vx, vy); if (sp > 4) { vx *= 4 / sp; vy *= 4 / sp; } q.px = q.x; q.py = q.y; q.x += vx + wind[0] * (0.06 + 0.03 * k) + Math.sin(t * 0.07 - i * 0.55 + phase) * 0.045 * (0.4 + k); q.y += vy + 0.17 + wind[1] * 0.08 + Math.cos(t * 0.07 - i * 0.55 + phase) * 0.03 * (0.4 + k); }
  for (let it = 0; it < 4; it++) for (let i = 1; i < n; i++) {
    const a = nodes[i - 1], b = nodes[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, f = (d - SEG) / d; b.x -= dx * f; b.y -= dy * f;
    const lx = (b.x - p.x) * p.face, lim = sx - Math.min(i, 3) * 0.7 + sw; if (lx > lim) b.x = p.x + lim * p.face;   // never across the face or chest (but over the shoulder as he turns)
    if (b.y < ay - 1 && (b.x - p.x) * p.face > sx - 11) b.y = ay - 1;                                                // never up over the bun
    if (p.swingT > 0 && b.y < ay - 5) b.y = ay - 5;                                                                  // and as it goes over on a turn, never higher than his ear: it crosses his shoulders, it does not stand up
    const fl = p.onGround ? p.y - 1 : p.y + 14; if (b.y > fl) b.y = fl;
  }
}

// hang both tails from the knot behind him and let them come to rest, so a room never opens on a tangle
function settleScarf(p, ax, ay, sx) {
  for (const [tail, o] of [[p.scarf, 0], [p.scarf2, 1]]) tail.forEach((n, i) => { n.x = n.px = ax - p.face * (o + i * 1.2); n.y = n.py = ay + o * 2 + i * 2.7; });
  for (let k = 0; k < 70; k++) { chain(p.scarf, p, ax, ay, sx, [-p.face * 0.9, 0], k, 0); chain(p.scarf2, p, ax - p.face, ay + 2, sx - 1, [-p.face * 0.9, 0], k, 2.1); }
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
  const wet = liquidAt(p.x, p.y - 4);
  // deep water takes him only once he is in it over the waist (28 px under its surface): brushing its edge, or the first steps down a shelving bed, do not
  if (wet && !p.dead && !(wet.kind === 'water' ? s.abil.tide || wet.wade || p.y - wet.y0 * TILE < 28 : s.abil.ward)) {   // a ford's shallows (wade) are walked through
    if (wet.kind === 'lava') hurtPlayer(20, p.x + p.face); else if (!G.msg || G.msg.t > 60) G.msg = { text: 'THE WATER IS TOO DEEP AND TOO COLD.', t: 0 };
    p.x = p.safe[0]; p.y = p.safe[1]; p.vx = p.vy = 0; p.onGround = true; p.state = 'idle'; G.fade = 1;
    G.cam.x = clamp(p.x - G.ww / 2, 0, Math.max(0, G.rw - G.ww)); G.cam.y = clamp(p.y - G.wh * 0.66, 0, Math.max(0, G.rh - G.wh)); return;   // the view goes back with him
  }
  // a ford's shallows barely slow him; deep water he cannot breathe slows him hard from the knee down and says so, before it takes him at the waist
  const deepening = wet && wet.kind === 'water' && !wet.wade && !s.abil.tide && p.y - wet.y0 * TILE > 10;
  if (deepening && (!G.msg || G.msg.t > 90)) G.msg = { text: 'THE BED SHELVES AWAY. THE WATER IS TOO DEEP TO WADE.', t: 0 };
  if (wet) RUN *= deepening ? 0.45 : wet.kind === 'water' ? (wet.wade ? 0.88 : 0.7) : 0.75;
  let mv = (held.right ? 1 : 0) - (held.left ? 1 : 0);
  // One animation clock for both weapons. It advances only on player updates, even after a cancel.
  if (p.attackClock) {
    const a = p.attackClock;
    a.t += a.sp;
    if (a.t >= animLen(A[a.name])) p.attackClock = null;
  }
  if (pressed.jump) p.jumpBuf = 7; else if (p.jumpBuf > 0) p.jumpBuf--;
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
      if (g) { p.gr = g; p.grT = 0; p.grAt = [p.x, p.y, 0]; p.state = 'grapple'; if (g.x !== p.x && Math.sign(g.x - p.x) !== p.face) { p.face = Math.sign(g.x - p.x); turnScarf(p); } setAnim(p, 'grapple'); p.at = 0; sfx('swing'); } }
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
      if (!a.swung && hb) { a.swung = true; a.hitI = i; sfx(a.cls === 'heavy' ? 'swingHeavy' : a.cls === 'slash' ? 'swing' : 'stab'); kick(p, -p.face * (a.cls === 'heavy' ? 2.4 : 1.4), a.cls === 'heavy' || a.cls === 'slash' ? -2 : -0.6); if (a.tech) loosenTech(p, a, atkPower()); }
      if (a.cls !== 'throw' && a.cls !== 'shoot' && hitOf(a, i)) swingFx(p, a, attackBox(p));   // motes of its affliction off the blade while it cuts
      // a great weapon comes down on the stone on the frame after its smear: the dust, the thud and a small shake are there, at its point
      if (a.cls === 'heavy' && a.stance !== 'air' && a.swung && !a.thud && i > a.hitI) { a.thud = true; const w = WEAPONS[a.id]; for (const k of [0.55, 0.95]) spawnFx('dust', p.x + p.face * (10 + w.reach * k), p.y, { front: false }); sfx('land'); G.shake = Math.max(G.shake, 3);
        if (w.type === 'colossal') colossalThud(p, w, atkPower()); }   // a colossal sword breaks the floor where it falls: a shock runs on along the stone
      if (a.stance !== 'air') { p.vx *= 0.8; mv = 0; }
      if (!p.attackClock || (a.stance === 'air' && p.onGround)) {
        if (a.parried && a.stance === 'stand' && p.onGround) p.bellAt = G.tick;
        p.atk = null; p.state = p.onGround ? (held.down ? 'crouch' : 'idle') : 'fall';
      } else if (p.atkBuf > 0 && weapon === a.id && a.t >= (TYPE_CANCEL[WEAPONS[a.id].type] || CANCEL[a.name.split('_')[0]] || CANCEL[a.cls])) startAttack(p, weapon);
    }
    if (p.atkBuf > 0 && !p.atk && p.state !== 'dive' && p.state !== 'grapple' && (p.state !== 'dash' || p.dashT >= DASH_TAIL) && (p.state !== 'slide' || !lowCeiling(p))) startAttack(p, weapon);   // (out of a slide too, where he has room to stand)
    if (p.spellBuf > 0 && !p.atk && p.state !== 'dash' && p.state !== 'slide' && cast(p)) { p.spellBuf = 0; p.castAt = 0; }
    if (p.castT > 0) { p.castT--; p.castAt++; }
    // ---- the dodge (a backdash): a long hop back. Airborne for the first fourteen ticks, then the heel catches and he skids to a stop (about 55 px in all).
    // He may dodge out of a blow struck on the ground once it has been delivered (its hit frames have begun), never out of its wind-up.
    if (p.dashBuf > 0 && p.onGround && (!p.atk || (p.atk.swung && p.atk.stance !== 'air')) && p.dashCd <= 0 && p.state !== 'dash' && p.state !== 'slide' && !(held.down && s.abil.slide)) { p.dashBuf = 0; p.atk = null; p.state = 'dash'; p.dashT = 0; p.vx = -p.face * 6.2; p.dashCd = DASH_CD; p.turnT = 0; p.skidT = 0; setAnim(p, 'dash'); p.at = 0; sfx('dash'); spawnFx('dust', p.x + p.face * 6, p.y, { front: false }); kick(p, p.face * 2.5, -1); }
    if (p.state === 'dash' && s.abil.shade) { p.inv = Math.max(p.inv, 2); p.shadeUntil = G.tick + 1; }   // Shade Step: through the dead and the spirit gates
    if (p.state === 'dash') { p.dashT++; p.vx *= p.dashT > 14 ? 0.66 : 0.93; mv = 0; if (p.dashT === 14) { spawnFx('dust', p.x - p.face * 9, p.y, { front: false }); sfx('step'); } if (p.dashT >= 22 || !p.onGround) p.state = 'idle'; else if (p.dashT >= DASH_TAIL && held.down && !p.atk) { p.state = 'crouch'; p.vx = 0; } }   // down in the skid: straight into the crouch
    // ---- running, the skid, crouching, turning
    const steer = !(p.kickT > 0 || p.flingT > 0 || p.state === 'slide' || p.state === 'dive' || p.state === 'grapple');
    if (!p.atk && p.state !== 'dash' && steer) {
      if (p.onGround && mv === p.face && Math.abs(p.vx) > 1) p.runT = (p.runT || 0) + 1; else if (p.onGround || mv !== p.face) p.runT = 0;
      if (p.onGround && held.down) { p.state = 'crouch'; p.vx = 0; p.skidT = 0; p.turnT = 0; if (mv && mv !== p.face) { p.face = mv; turnScarf(p, 0); } }
      else {
        const running = p.onGround && (p.anim === 'run' || p.anim === 'landRun'); if (!p.onGround) p.turnT = 0;
        if (mv && mv !== p.face) { p.face = mv; turnScarf(p); if (running) { p.turnT = TURN; spawnFx('dust', p.x - mv * 8, p.y, { front: false }); } else if (p.onGround) p.pivot = true; }
        // a pivot at a run plants the boot for two ticks (never a step back the old way), is at half pace for three and away; from a stand he is at pace at once
        if (mv) { p.skidT = 0; p.vx = !p.onGround ? mv * RUN : p.turnT > 3 ? 0 : p.turnT > 0 ? mv * RUN * 0.5 : p.anim === 'idleTurn' ? mv * RUN * 0.75 : mv * RUN; }
        else if (p.onGround) { if (running && Math.abs(p.vx) > RUN * 0.9 && p.skidT <= 0) { p.skidT = SKID; spawnFx('dust', p.x + p.face * 10, p.y, { front: false }); } if (p.skidT > 0) { p.skidT--; p.vx *= 0.6; } else p.vx = 0; }
        else airDrag(p);                                                     // let go in the air and the jump carries on a little
        if (p.onGround) p.state = mv ? 'run' : 'idle';
      }
    } else if (p.atk && p.atk.stance === 'air') { if (mv) p.vx = mv * RUN; else airDrag(p); }
    else if (p.flingT > 0 && mv && mv !== Math.sign(p.vx)) p.flingT = 0;     // steer out of a fling
    // ---- jumping (a little grace after leaving a ledge, a little memory of an early press)
    if (p.onGround) { p.coyote = 6; p.airJumps = 0; } else if (p.coyote > 0) p.coyote--;
    if (p.jumpBuf > 0 && p.coyote > 0 && (p.state !== 'dash' || p.dashT >= DASH_TAIL) && (p.state !== 'slide' || !lowCeiling(p)) && !(p.atk && p.atk.stance !== 'air')) {   // (out of a slide too, where he has room to stand)
      if (held.down && (backAt(p) !== null || tile(p.x, p.y + 1) === T.PLAT || (p.flight && p.flight.k === 'ledge') || p.onDeck)) { if (p.onDeck) p.deckDrop = p.deckKey; p.dropT = 12; p.y += 2; p.onGround = false; p.coyote = 0; if (p.state === 'dash') p.state = 'fall'; }   // down and jump is always the drop through a ledge (and off stone, a plain jump from the crouch)
      else { if (p.state === 'slide') p.vx = p.face * Math.min(Math.abs(p.vx), RUN);   // out of a slide at no more than his run: no gap is cleared that a run could not clear
        const leap = held.up && !held.down && p.leapT > 0 && s.abil.leap && p.state !== 'slide'; p.leapT = 0; p.vy = -JUMP * (leap ? 2 : 1); p.leapUp = leap; if (leap) { p.flightMove = 'gallowsHeel'; p.flightStart = G.tick; spawnFx('plumes', p.x, p.y, { front: false }); G.shake = Math.max(G.shake, 2); } p.onGround = false; p.coyote = 0; sfx('jump'); p.state = 'jump'; p.skidT = 0; p.turnT = 0; setAnim(p, 'jump'); p.at = 0; kick(p, 0, 1.6); }
      p.jumpBuf = 0;
    }
    // swimming: with the Tidebreath every press of jump is a stroke up
    if (wet && wet.kind === 'water' && p.jumpBuf > 0 && !p.onGround) { p.jumpBuf = 0; p.vy = -3.2; sfx('step'); }
    // the Wall Kick: pressed to a wall in the air, jump pushes off it (or just off it: the wall is remembered for six ticks after he leaves it)
    if (s.abil.kick && !p.onGround) { const w = wallAt(p.x + 3, p.y, HW, HT) ? 1 : wallAt(p.x - 3, p.y, HW, HT) ? -1 : 0; if (w) { p.wallDir = w; p.wallT = 7; } else if (p.wallT > 0) p.wallT--; } else p.wallT = 0;
    if (p.jumpBuf > 0 && !p.onGround && p.coyote <= 0 && s.abil.kick && p.dropT <= 0 && p.state !== 'grapple' && p.state !== 'dive') {
      const wd = p.wallT > 0 ? p.wallDir : 0;
      if (wd) { p.wallT = 0; p.leapUp = false; p.flightMove = null; p.jumpBuf = 0; p.vy = -JUMP; p.vx = -wd * 3.2; p.kickT = 9; if (p.face === wd) { p.face = -wd; turnScarf(p); } sfx('jump'); spawnFx('dust', p.x + wd * 6, p.y - 24, { front: false }); kick(p, 0, 1.6); if (!p.atk) { p.state = 'jump'; setAnim(p, 'jump'); p.at = 0; } }
    }
    // the Bat Wing: once the Raven Step is spent, every jump is a wingbeat, and a held jump glides
    if (p.jumpBuf > 0 && !p.onGround && p.coyote <= 0 && s.abil.wing && (p.airJumps >= 1 || !s.abil.raven) && p.dropT <= 0 && p.state !== 'grapple' && p.state !== 'dive') {
      p.jumpBuf = 0; p.vy = -3.6; p.flightMove = null; p.leapUp = false; p.airJumps++; p.flap = true; sfx('dash'); spawnFx('plumes', p.x, p.y - 30, { front: false }); if (!p.atk) { p.state = 'jump'; setAnim(p, 'jump'); p.at = 0; }
    }
    if (s.abil.wing && held.jump && !p.onGround && p.vy > 1.1 && p.state !== 'dive') p.vy = 1.1;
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
  if (p.state === 'dive') p.vy = 7.5;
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
      const climb = on.k === 'landing' && Math.sign(p.vx) === d && all >= p.y - Math.abs(p.vx) - 2;   // walking into its foot
      if (!climb && flat !== null) { f = flat; onIt = false; } else if (!climb && all < p.y - 1.5) f = null;   // on past its foot, under it; or off an edge
    }
    if (f === null) f = backAt(p);
    const was = p.flight; p.flight = f !== null && onIt ? on : null;
    if (p.flight) p.cameDown = null;
    else if (was && was.k === 'landing' && f !== null && G.room.at(was.tx - (was.t === T.UP ? 1 : -1), was.ty + 1) !== was.t) { p.cameDown = flightFoot(was.tx, was.ty, was.t); p.footX = was.tx * TILE + 8; p.footD = was.t === T.UP ? 1 : -1; }   // off its foot
    if (p.cameDown && (p.x - p.footX) * p.footD > TILE) p.cameDown = null;   // he has walked in under it
    if (f === null) { p.onGround = false; p.vy = 0; p.flight = null; p.cameDown = null; } else p.y = f;
    const under = f === null ? null : f === all ? on : { ...floorHit };   // what he stands on now: a step of a flight is his ride (its deck head stays a step to him)
    p.ride = under && (under.t === T.UP || under.t === T.DOWN) && under.k !== 'deck' ? flightFoot(under.tx, under.ty, under.t) : null; p.onDeck = !!(under && under.k === 'deck'); p.deckKey = p.onDeck ? flightFoot(under.tx, under.ty, under.t) : null; p.deckDrop = null;
    ride(null);
  } else {
    p.flight = null; p.cameDown = null; p.ride = null; p.onDeck = false;   // off his feet: whatever flight he was on, he is on it again only by landing on it
    ride(p.deckDrop || null);   // (down and jump off a deck head: he comes down onto that flight's own steps)
    const ny = p.y + p.vy;
    if (p.vy >= 0) {
      const tileY = floorAt(p.x, p.y - 1, ny + 0.5, p.dropT <= 0, false, null, true);
      const back = backAt(p, ny + 0.5);
      const f = back !== null && (tileY === null || back < tileY) ? back : tileY;
      if (f !== null) {
        p.y = f; const hard = p.vy > 3.2; if (f === tileY && (floorHit.k === 'ledge' || floorHit.k === 'landing')) p.flight = { ...floorHit };   // landed on a flight: on it
        if (f === tileY && (floorHit.t === T.UP || floorHit.t === T.DOWN) && floorHit.k !== 'deck') p.ride = flightFoot(floorHit.tx, floorHit.ty, floorHit.t);   // (and riding it: its deck head is a step to him)
        if (hard) { sfx('land'); spawnFx('dust', p.x, p.y, { front: false }); } else sfx('step');
        if (!p.dead && p.state !== 'hurt') { p.landKind = hard ? 'land' : 'landSoft'; p.landT = hard ? 12 : 6; }
        kick(p, 0, hard ? 2.6 : 1.2); p.vy = 0; p.onGround = true; if (p.state === 'jump' || p.state === 'fall' || p.state === 'grapple') p.state = 'idle';
        if (p.state === 'dive') { p.state = 'idle'; if (plungeLand(p)) { p.onGround = false; p.y += 2; } }
      } else p.y = ny;
    } else {
      // a head that only clips the corner of a lip (one side) is slid past it, up to 5 px, and keeps rising
      const L = solid(p.x - HW + 1, ny - h), R = solid(p.x + HW - 1, ny - h);
      if (L !== R) for (let k = 1, d = L ? 1 : -1; k <= 5; k++) { const x = p.x + d * k; if (!solid(x - HW + 1, ny - h) && !solid(x + HW - 1, ny - h) && !wallAt(x, p.y, HW, h)) { p.x = x; break; } }
      if (solid(p.x - HW + 1, ny - h) || solid(p.x + HW - 1, ny - h)) p.vy = 0; else p.y = ny;
    }
    ride(null);
    if (!p.onGround && !p.atk && p.state !== 'hurt' && !p.dead && p.state !== 'dive' && p.state !== 'grapple' && p.state !== 'slide') p.state = p.vy < 0 ? 'jump' : 'fall';
  }
  if (p.onGround && tile(p.x, p.y + 2) === T.SOLID && !p.dead && !(G.room.bm && G.room.bm[Math.floor((p.y + 2) / TILE) * G.room.w + Math.floor(p.x / TILE)] === 3) && !liquidAt(p.x, p.y - 4)) p.safe = [p.x, p.y];
  if (p.y > G.rh + 60) { // into the ravine
    // set back on the last sound footing: it costs him, he staggers there on his feet, and nothing can touch him for a moment
    p.x = p.safe[0]; p.y = p.safe[1]; p.vx = p.vy = 0; p.onGround = true; p.inv = 0; p.atk = null; p.gr = null; p.state = 'idle'; G.fade = 1;
    hurtPlayer(12, p.x + p.face, { plant: true });
  }

  // ---- pick the animation
  if (p.landT > 0) p.landT--;
  const done = (n) => p.anim === n && p.at >= animLen(A[n]);
  if (p.dead) setAnim(p, p.onGround || p.anim === 'deathLand' ? 'deathLand' : 'deathAir');
  else if (p.state === 'hurt') setAnim(p, 'hurt');
  else if (p.state === 'flinch') setAnim(p, 'flinch');
  else if (p.state === 'slide') setAnim(p, 'slide');
  else if (p.state === 'dive') setAnim(p, 'dive');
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
  if (G.tick > 120) need(MOVES);   // fetched a couple of seconds into play (not on the way in), and kept fresh: he is always on screen
  p.performance = accent(p);
  p.peekT = p.onGround && held.down && p.state === 'crouch' && !p.atk && !p.dead ? p.peekT + 1 : 0;   // long enough on one knee and the view looks down (world.js camera)
  if (--p.blink < -4) p.blink = irnd(150, 320);

  // ---- afterimages and scarf
  const fast = !p.dead && (p.state === 'dash' || p.state === 'dive' || p.state === 'grapple' || p.runT > 50 && s.abil.wolf || (!p.onGround && p.vy > 3.4) || (p.atk && p.atk.stance === 'air') || (G.buffs && G.buffs.haste && G.buffs.haste.id && p.onGround && Math.abs(p.vx) > 1));   // core: a wind spell (Tailwind) leaves his afterimages as he runs
  // a living coat (src/coat.js) leaves its own in place of the blue: in its colours and drawn in lines, whenever he runs or is in the air, three at most and well apart
  const reel = p.state === 'hurt' || p.state === 'flinch', TR = reel ? null : trailOf(), go = fast || (TR && !p.dead && (Math.abs(p.vx) > 1.1 || !p.onGround)), gap = TR ? (p.onGround ? 30 : 22) : GAP, most = TR ? 3 : GHOSTS, fade = TR ? [8, 14] : FADE;
  const lastG = p.trail[p.trail.length - 1]; if (go && shownName(p) !== 'murderStep' && (!lastG || Math.abs(lastG.x - p.x) + Math.abs(lastG.y - p.y) * 0.45 >= gap)) { ghost(p, TR || GHOST); if (p.trail.length > most) pool.push(p.trail.shift().c); }   // one for every stretch he has actually covered, never more than four (six)
  for (const t of p.trail) { t.t++; if (t.t === fade[0]) tone(t.c, 1, t.pal); }
  while (p.trail.length && p.trail[0].t >= fade[1]) pool.push(p.trail.shift().c);
  wearFx(p);
  // the knot is painted on the back of his neck; when he turns it does not jump the 14 px to the other side, it is carried round behind his neck in six ticks
  const an = A[shownName(p)], [fi] = animAt(an, shownT(p)), sc = an.sc[fi], kt = sc[0] * p.face; p.kx = p.kx === undefined || Math.abs(kt - p.kx) <= 3 ? kt : p.kx + clamp(kt - p.kx, -2.5, 2.5);
  if (p.state === 'dash') p.swingT = SWING;   // going back, the tails are left in front of him: they may cross his shoulders for as long as he does, and are let fall behind again after
  const ax = p.x + p.kx, ay = p.y + sc[1];
  const gust = 0.9 + 0.5 * Math.sin(G.tick * 0.013) + 0.3 * Math.sin(G.tick * 0.031 + 1), wind = [-p.face * gust - p.vx * 1.3, -p.vy * 0.5];
  if (p.fresh || Math.abs(p.scarf[1].x - ax) + Math.abs(p.scarf[1].y - ay) > 24) { p.kx = kt; settleScarf(p, p.x + kt, ay, sc[0]); p.fresh = false; }   // a new room, or he was put somewhere else
  chain(p.scarf, p, ax, ay, sc[0], wind, G.tick, 0); chain(p.scarf2, p, ax - p.face, ay + 2, sc[0] - 1, wind, G.tick, 2.1);
}

// ---- drawing
const shown = (p) => ART.atlases.hero.anims[shownName(p)];
const curIndex = (p) => animAt(shown(p), shownT(p))[0];
// the body, and while he strikes the smear and the weapon, with the feet at (x, y)
function paint(ctx, p, x, y, tint = null, bare = false) {
  const H = ART.atlases.hero, i = curIndex(p), an = shown(p), flip = p.face < 0, a = p.atk, L = scarfLook();
  if (!tint && !bare) heroAs(ctx, an.frames[i], x, y, flip, L, coatShown(), bootsShown()); else draw(ctx, an.pack || 'hero', an.frames[i], x, y, flip, tint);
  if (!tint && !bare && an.ey[i] && p.blink < 0) draw(ctx, 'hero', 'blink', x + an.ey[i][0] * p.face, y + an.ey[i][1], flip);
  if (!a) return;
  const w = WEAPONS[a.id], pk = packOf(a.id); need(pk);
  const aff = !tint && !bare ? w.aff : null;   // an afflicted weapon glows in its affliction's ramp and its smear takes it on (src/techs.js)
  if (!bare) { if (w.cls === 'whip') { drawGlow(ctx, pk, `t_${a.id}_${a.stance}_${i}`, x, y, flip, aff); draw(ctx, pk, `t_${a.id}_${a.stance}_${i}`, x, y, flip); } else { const ts = H.tsets[w.tset], tk = ts && ts.trails[a.name] && ts.trails[a.name][i]; if (tk) drawSmear(ctx, tk, x, y, flip, aff); } }
  if (w.anim === 'bow') { drawGlow(ctx, pk, `b_${a.id}_${a.stance}_${i}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, aff); draw(ctx, pk, `b_${a.id}_${a.stance}_${i}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, tint); return; }
  const wa = (an.wh && (w.type === 'greataxe' || w.type === 'greathammer') ? an.wh : w.reach > 45 ? an.wl : w.reach > 34 ? an.wm : an.wa)[i];   // longer blades, and heads, are held at angles that keep them off the floor
  if (wa >= 0) { drawGlow(ctx, pk, `w_${a.id}_${wa}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, aff); draw(ctx, pk, `w_${a.id}_${wa}`, x + an.hd[i][0] * p.face, y + an.hd[i][1], flip, tint); }
}
// ---- the scarf he wears (src/kit.js): its dye, the colour its pattern is worked in, and how the cloth reads. The tails
// are drawn in it below; the wrap at his neck is painted in the hero sprite in the purple ramp, and recoloured here once
// per frame and scarf into a cached canvas (never per tick).
const LOOKS = new Map(), WRAP = new Map();
const ownPurple = (q) => q.dye === 'purple' && q.pattern === 'plain' && q.texture === 'wool';   // his own scarf needs nothing done
const rampOf = (key) => { const [g, k] = DYES[key] || DYES.purple, R = (ART.palette && ART.palette[g] && ART.palette[g][k]) || SCARF; return R.length === 5 ? R : [0, 1, 2, 3, 4].map((n) => R[Math.round((n * (R.length - 1)) / 4)]); };
export function scarfLook(id = shownId('scarf')) {
  const it = id ? ITEM(id) : null, look = it && it.look && !ownPurple(it.look) ? it.look : null, key = look ? id : 'purple';
  let L = LOOKS.get(key); if (L) return L;
  const S = look ? rampOf(look.dye) : SCARF, A = look ? rampOf(look.alt) : SCARF;
  L = { key, S, A, S2: [S[0], S[0], S[1], S[2], S[3]], A2: [A[0], A[0], A[1], A[2], A[3]], pattern: look ? look.pattern : 'plain', texture: look ? look.texture : 'wool' };
  LOOKS.set(key, L); return L;
}
const hexRgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
// the cloth maps (assets/sprites/hero_cloth.png and hero_moves_cloth.png: where on his coat and boots each pixel of a
// frame lies), one beside each of his sheets, each fetched the first time a harness with a look is shown on that sheet
const cloths = {};
function clothReady(sheet) {
  const c = cloths[sheet] || (cloths[sheet] = { x: null, asked: false }); if (c.x) return true; const a = atlasMeta(sheet); if (c.asked || !a || !a.cloth) return false; c.asked = true;
  const im = new Image(); im.onload = () => { const k = canvasOf(im.width, im.height), x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); c.x = x; }; im.src = 'assets/' + a.cloth; return false;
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
    if (L.key !== 'purple') { const from = ((ART.palette && ART.palette.HERO && ART.palette.HERO.scarf) || SCARF).map(hexRgb), to = L.S.map(hexRgb);
      for (let k = 0; k < q.length; k += 4) { if (!q[k + 3]) continue; for (let m = 0; m < from.length; m++) if (q[k] === from[m][0] && q[k + 1] === from[m][1] && q[k + 2] === from[m][2]) { const t = to[Math.min(m, to.length - 1)]; q[k] = t[0]; q[k + 1] = t[1]; q[k + 2] = t[2]; break; } } }
    if (CL || BL) dress(q, cloths[sheet].x.getImageData(f.x, f.y, f.w, f.h).data, f.w, f.h, flip, CL, BL, cph, bph);
    g.putImageData(d, 0, 0); W.set(key, c);
  }
  ctx.drawImage(c, Math.round(x) - (flip ? f.w - f.ox : f.ox), Math.round(y) - f.oy);
}
// a scarf tail as hard pixels: an ink edge, the mid purple cloth, the light only along the crest of the lit face and
// the dark beneath; where the curve turns over, the other (shaded) face shows. The tip is forked.
// A worn scarf's pattern and cloth are worked in as hard bands along the tail (d = pixels from the knot, j = across it):
// stripes, chevrons, checks, an ombre dithered from one dye into the other, embroidered bands, dotted or knotted edges, a
// fringe at the tip; silk carries a sheen that slides down it, frayed wool loses threads at the tip, beads sit along the
// edges and rune-stitched silk has marks that glow in turn. Nothing is random: the same tail draws the same every tick.
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function scarfPx(L, S, A, d, D, j, w, lit, front, back) {
  let R = S;
  switch (L.pattern) {
    case 'stripes': if (((d >> 1) & 3) === 0) R = A; break;
    case 'chevrons': if ((((d + Math.abs(2 * j - (w - 1))) >> 1) & 3) === 0) R = A; break;
    case 'checks': if (((d >> 1) + (j >> 1)) & 1) R = A; break;
    case 'ombre': if (BAY[(j & 3) | ((d & 3) << 2)] < (d / D) * 22 - 3) R = A; break;
    case 'embroidery': if ((d >= 8 && d < 11) || (D - d >= 6 && D - d < 9)) return (d + j) & 1 ? A[4] : A[2]; break;
    case 'dotted': if ((j === 0 || j === w - 1) && d % 3 === 0) return A[3]; break;
    case 'knotted': if ((j === 0 || j === w - 1) && d % 5 === 0) return A[1]; break;
    case 'fringe': if (D - d < 4) { if (j & 1) return null; R = A; } break;
  }
  switch (L.texture) {
    case 'silk': if (lit && !back && (d + (G.tick >> 2)) % 18 < 2) return S[4]; break;
    case 'frayed': if (D - d < 6 && (j + d) % 3 === 0) return null; break;
    case 'beaded': if ((front || back) && d % 4 === 2) return A[4]; break;
    case 'runes': if (!front && !back && d % 9 === 4 && ((G.tick >> 4) + ((d / 9) | 0)) % 3) return A[4]; break;
  }
  return front ? R[lit ? 3 : 1] : back ? R[lit ? 1 : 0] : R[lit ? 2 : 1];
}
function drawScarf(ctx, nodes, widths, cx, cy, face, S, A, L) {
  const n = nodes.length, plain = L.pattern === 'plain' && L.texture === 'wool'; let D = 0, d = 0;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i + 1 < n; i++) {
    const a = nodes[i], b = nodes[i + 1], dx = b.x - a.x, dy = b.y - a.y, len = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))), steep = Math.abs(dy) > Math.abs(dx);
    const c = i > 0 ? (a.x - nodes[i - 1].x) * dy - (a.y - nodes[i - 1].y) * dx : 0, lit = c * face <= 0.6, last = i === n - 2;
    for (let k = 0; k < len; k++) {
      const t = k / len, x = Math.round(a.x + dx * t - cx), y = Math.round(a.y + dy * t - cy), w = Math.round(widths[i] + (widths[i + 1] - widths[i]) * t), h = w >> 1, fork = last && k >= len - 2 && w >= 3;
      if (pass === 0) { D++; ctx.fillStyle = INK; if (steep) ctx.fillRect(x - h - 1, y - 1, w + 2, 3); else ctx.fillRect(x - 1, y - h - 1, 3, w + 2); continue; }
      d++;
      if (!plain) {
        for (let jj = 0; jj < w; jj++) {
          const front = steep ? (face > 0 ? jj === w - 1 : jj === 0) : jj === 0, back = steep ? (face > 0 ? jj === 0 : jj === w - 1) : jj === w - 1;
          const col = fork && jj === w >> 1 ? INK : scarfPx(L, S, A, d, D, steep ? (face > 0 ? w - 1 - jj : jj) : jj, w, lit, front, back); if (!col) continue;
          ctx.fillStyle = col; if (steep) ctx.fillRect(x - h + jj, y, 1, 1); else ctx.fillRect(x, y - h + jj, 1, 1);
        }
        continue;
      }
      const body = S[lit ? 2 : 1], crest = S[lit ? 3 : 1], under = S[lit ? 1 : 0];
      if (steep) { const front = face > 0 ? x - h + w - 1 : x - h, back = face > 0 ? x - h : x - h + w - 1; ctx.fillStyle = body; ctx.fillRect(x - h, y, w, 1); ctx.fillStyle = crest; ctx.fillRect(front, y, 1, 1); ctx.fillStyle = under; ctx.fillRect(back, y, 1, 1); if (fork) { ctx.fillStyle = INK; ctx.fillRect(x - h + (w >> 1), y, 1, 1); } }
      else { ctx.fillStyle = body; ctx.fillRect(x, y - h, 1, w); ctx.fillStyle = crest; ctx.fillRect(x, y - h, 1, 1); ctx.fillStyle = under; ctx.fillRect(x, y - h + w - 1, 1, 1); if (fork) { ctx.fillStyle = INK; ctx.fillRect(x, y - h + (w >> 1), 1, 1); } }
    }
  }
}
const drawTails = (ctx, p, cx, cy) => { const L = scarfLook(); drawScarf(ctx, p.scarf2, TAIL_B, cx, cy, p.face, L.S2, L.A2, L); drawScarf(ctx, p.scarf, TAIL_A, cx, cy, p.face, L.S, L.A, L); };

// afterimages: each is a snapshot of the figure and his weapon (not the scarf: its purple must stay his alone) flattened to
// a two-tone silhouette that reads against dark stone: a moonlit rim along its upper-left edge over an indigo body. It
// is never whole (a solid one is a blue twin standing on him): half its pixels from the first, by dither and never by
// transparency, then the same half gone cold and dark, then nothing.
// There are never more than four, one is dropped for every GAP pixels he covers, and none is shown until he has begun to leave it.
const GW = 200, GH = 150, GOX = 100, GOY = 116, GAP = 22, GHOSTS = 4, FADE = [9, 14], CLEAR = 12, pool = []; let mask = null;
// [rim, body, how many of sixteen pixels are cut away]: the glass ramp's blues. The body is an indigo darker than he is (a
// shadow of him, not a second hero), the rim two steps up it so the shape is read on dark stone; then half of it, then gone.
const GHOST = [['#74a8e8', '#24408c', 8], ['#24408c', '#16215a', 8]];
const ROWS = new Map();
const rowsOf = (col, n) => { const k = col + n; let p = ROWS.get(k); if (!p) { const c = canvasOf(1, n), x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 1, 1); p = x.createPattern(c, 'repeat'); ROWS.set(k, p); } return p; };
function tone(c, stage, pal = GHOST) {
  const x = c.getContext('2d'), m = mask.getContext('2d'), [rim, body, cut] = pal[stage];
  if (pal.lines) {   // a living coat's echo: his whole pose, flat, in the dark step, with the light step ruled across it (one row in `cut`)
    x.globalCompositeOperation = 'source-in'; x.fillStyle = body; x.fillRect(0, 0, GW, GH);
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = rowsOf(rim, cut); x.fillRect(0, 0, GW, GH); x.globalCompositeOperation = 'source-over'; return; }
  m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, GW, GH); m.drawImage(c, 0, 0); m.globalCompositeOperation = 'source-in'; m.fillStyle = body; m.fillRect(0, 0, GW, GH);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = rim; x.fillRect(0, 0, GW, GH);                             // the rim tone everywhere,
  x.globalCompositeOperation = 'source-atop'; x.drawImage(mask, 1, 1);                                                // the body tone over all but the upper-left edge
  if (cut) { x.globalCompositeOperation = 'destination-out'; x.fillStyle = screen('#000000', cut); x.fillRect(0, 0, GW, GH); }
  x.globalCompositeOperation = 'source-over';
}
function ghost(p, pal = GHOST) {
  mask = mask || canvasOf(GW, GH); const c = pool.pop() || canvasOf(GW, GH), x = c.getContext('2d');
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, GW, GH); paint(x, p, GOX, GOY, null, true);
  tone(c, 0, pal); p.trail.push({ c, pal, x: Math.round(p.x / 4) * 4, y: Math.round(p.y / 4) * 4, t: 0 });   // on a 4 px lattice, so two that overlap are dithered on the same pixels and never thicken into a veil
}

// is there masonry over him where a standing man's head and shoulders would be? (a slide cannot end under it)
function lowCeiling(p) { for (let y = p.y - HT + 1; y < p.y - HT_SLIDE; y += 8) if (solid(p.x - HW + 1, y) || solid(p.x + HW - 1, y)) return true; return solid(p.x - HW + 1, p.y - HT_SLIDE - 1) || solid(p.x + HW - 1, p.y - HT_SLIDE - 1); }
const airDrag = (p) => { p.vx *= 0.88; if (Math.abs(p.vx) < 0.15) p.vx = 0; };
export function liquidAt(x, y) { const r = G.room; if (!r.liquids) return null; for (const l of r.liquids) if (x >= l.x0 * TILE && x < (l.x1 + 1) * TILE && y > l.y0 * TILE && y < (l.y1 + 1) * TILE) return l; return null; }
export function drawPlayer(ctx, cx, cy) {
  const p = G.player;
  if (p.gr) { const ga = ART.atlases.hero.anims.grapple, gh = p.anim === 'grapple' && ga && ga.hf ? ga.hf[curIndex(p)] : [8, -40], hx = p.x + p.face * gh[0] - cx, hy = p.y + gh[1] - cy, gx = p.gr.x - cx, gy = p.gr.y + 10 - cy, n = Math.max(1, Math.round(Math.hypot(gx - hx, gy - hy) / 3)); for (let i = 0; i <= n; i++) { ctx.fillStyle = i % 3 ? '#1f523a' : '#62984a'; ctx.fillRect(Math.round(hx + ((gx - hx) * i) / n), Math.round(hy + ((gy - hy) * i) / n), 2, 2); } }
  // as mist through a grate: a drift of cloud where he is
  const b = hbox(p); if (G.ents.some((e) => e.type === 'bar' && e.kind === 'grate' && e.open && b[0] < (e.x1 + 1) * TILE + 4 && b[0] + b[2] > e.x0 * TILE - 4)) { for (let i = 0; i < 7; i++) { const a = G.tick * 0.2 + i; ctx.fillStyle = i & 1 ? '#c2e2ff' : '#74a8e8'; ctx.fillRect(Math.round(p.x - cx + Math.sin(a) * 6 - 4), Math.round(p.y - cy - 8 - i * 6), 8, 4); } return; }
  for (const t of p.trail) if (Math.abs(t.x - p.x) + Math.abs(t.y - p.y) >= CLEAR) ctx.drawImage(t.c, t.x - cx - GOX, t.y - cy - GOY);   // only once he has begun to leave it behind (it is drawn under him)
  if (p.inv > 0 && p.inv < 9000 && !p.flash && (G.tick >> 1) & 1 && p.state !== 'hurt' && p.state !== 'flinch' && p.state !== 'dash' && !(p.shadeUntil >= G.tick && p.inv <= 2)) return;   // (a Shade Step is told by its afterimages: he is not blinked out from in front of them)
  if (p.gone) return;   // carried off by a Wayring (src/shrines.js)
  // on a stair he glides along the ramp while he moves and settles onto the painted tread when he stops (no bobbing from tread to tread)
  p.td = (p.td || 0) + ((p.onGround && Math.abs(p.vx) < 0.2 ? treadDy(p.x, p.y) : 0) - (p.td || 0)) * 0.25;
  cy -= p.onGround ? Math.round(p.td) - daisLift(p.x, p.y) : 0;   // on a stair, his feet on the painted tread rather than the ramp under it; on a Wayring, on its dais
  drawAura(ctx, p, cx, cy + (p.onGround ? Math.round(p.td) - daisLift(p.x, p.y) : 0));
  if (shownName(p) !== 'murderStep' || shownT(p) < 3 || shownT(p) > 13) drawTails(ctx, p, cx, cy);
  paint(ctx, p, p.x - cx, p.y - cy, p.flash ? '#ffffff' : null);
  const c = p.clasp;
  if (c) draw(ctx, c.atlas, c.frame, c.x - cx, c.y - cy, c.flip);
}
