// Everything he owns that is not a blade in his hand: what his gear gives him, the spell he has ready, the familiar
// at his shoulder, things that fly (boomerangs, pistol balls, bolts), and the loot the dead let fall.
import { G, WEAPONS, DRAUGHT, rnd, irnd, clamp, overlap, pickOf, storeSave } from './state.js';
import { SPELLS, FAMILIARS, SLOTS, ITEM, ALL_IDS, ownList, kindOf } from './gear.js';
import { SETS } from './kit.js';
import { ART, draw, animAt, need, atlasMeta, lazyNames } from './assets.js';
import { floorAt, wallAt, solid } from './world.js';
import { spawnFx, number } from './fx.js';
import { sfx, playerSfx } from './audio.js';
import { label } from './input.js';
import { smite, foes, foeBox } from './enemies.js';
import { castSpell, updateSpells, drawSpells, resetSpells, wardStruck } from './spellfx.js';
import { updateAfflict, drawAfflict, resetAfflict, hazard, burst } from './afflict.js';
import { updateTechs, drawTechs, resetTechs, drawGlow, thirstOf, edgeOf, killed, echoOf } from './techs.js';
import { AFFLICT } from './arms.js';
import { armAtk, strPart } from './heft.js';
import { updateFam, drawFam, behind, resetFam, famStruck } from './familiars.js';

// ---- what he is wearing adds up: the harness, the familiar, what the weapon in his hand carries besides its edge, and
// the bonus of any set he wears two or four pieces of. Summed once when what he wears changes, not every time it is asked.
const WORN = ['helm', 'armour', 'scarf', 'boots', 'ring1', 'ring2', 'amulet', 'fam'], FROM_HAND = ['lck', 'str', 'def', 'gold', 'xp', 'crit', 'leech'];
const wornNow = new Array(WORN.length + 2).fill(undefined); let sums = {};
// Only the weapon being used grants bonuses. Between attacks the first weapon is in hand.
export const inHand = () => G.player?.atk?.id ?? G.save.equip;
function total(eq, hand) {
  const sums = {}, add = (o, keys) => { for (const k of keys || Object.keys(o)) if (typeof o[k] === 'number' && k !== 'tier') sums[k] = (sums[k] || 0) + o[k]; }, sets = {};
  for (const slot of WORN) { const it = ITEM(eq[slot]); if (!it) continue; add(it); if (it.set) sets[it.set] = (sets[it.set] || 0) + 1; }
  const w = WEAPONS[hand]; if (w) add(w, FROM_HAND);
  for (const [id, n] of Object.entries(sets)) { if (n >= 2) add(SETS[id].two); if (n >= 4) add(SETS[id].four); }
  return sums;
}
// what would change in all his gifts, a set's own counted, with this in that place instead of what is there: { def: 2, lck: -1 }
export function change(slot, id) {
  const e = G.save.eq, eq = { ...e, [slot]: id }, o = slot === 'ring1' ? 'ring2' : slot === 'ring2' ? 'ring1' : null; if (o && id && e[o] === id) eq[o] = e[slot];
  const h = inHand(), a = total(e, h), b = total(eq, h), d = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const v = Math.round(((b[k] || 0) - (a[k] || 0)) * 100) / 100; if (v) d[k] = v; }
  return d;
}
export const gift = (k) => {
  const s = G.save; if (!s || !s.eq) return 0; const hand = inHand(); let ch = wornNow[WORN.length] !== s || wornNow[WORN.length + 1] !== hand;
  for (let i = 0; i < WORN.length && !ch; i++) if (wornNow[i] !== s.eq[WORN[i]]) ch = true;
  if (ch) { for (let i = 0; i < WORN.length; i++) wornNow[i] = s.eq[WORN[i]]; wornNow[WORN.length] = s; wornNow[WORN.length + 1] = hand; sums = total(s.eq, hand); }
  return sums[k] || 0;
};
export const setCount = (id) => { const s = G.save; let n = 0; for (const slot of WORN) { const it = ITEM(s.eq[slot]); if (it && it.set === id) n++; } return n; };
export const stat = (k) => (G.save[k] || 0) + gift(k);
export const defence = () => Math.floor(stat('con') / 3) + gift('def') + (G.buffs.ward ? G.buffs.ward.pow : 0);
export const spellPower = (sp) => Math.round(sp.pow * (1 + 0.017 * ((G.save.lvl || 1) - 1))) + Math.floor(stat('int') * 0.8);   // a spell grows with him: a little for every level past the first (ninety-five of them make it two and a half times what it was)
// icons: the arms and the harness have their own (lazy) icon atlases; the rest are in the old ones
export const iconOf = (id) => (kindOf(id) === 'chart' ? (need('charts'), ['charts', 'icon']) : SPELLS[id] ? ['spellbook', 'icon_' + id] : WEAPONS[id] ? (need('arms_icons'), ['arms_icons', 'i_' + id]) : ITEM(id) && (ITEM(id).slot || ITEM(id).look) ? (need('kit_icons'), ['kit_icons', 'k_' + id]) : FAMILIARS[id] ? (FAMILIARS[id].kind === 'blade' ? (need('famarms'), ['famarms', 'icon_' + id]) : ['fam', 'icon_' + id]) : ART.atlases.props.frames['icon_' + id] ? ['props', 'icon_' + id] : ['gear', 'icon_' + id]);
export const owns = (id) => G.save[ownList(id)].includes(id);
// Something found drops from the top edge on a slim tab (src/ui.js) in the order it was found: { item: id } or
// { vial: true }. A second draught while the first tab still hangs only moves its tally on.
export function found(b) {
  const q = G.gets || (G.gets = []), cur = G.get;
  if (b.vial && cur && cur.vial && !q.length) { G.get = { vial: true, t: Math.min(cur.t, 8) }; return; }
  if (b.vial && q.length && q[q.length - 1].vial) return;
  if (b.item) iconOf(b.item);   // its icon's atlas is sent for now, so the tab has it when it comes down
  q.push({ ...b, t: 0 });
}
// a draught found: onto his belt, or, with the belt full, sold on the spot
export function draughtFound(x, y) { const s = G.save; if (s.vials < DRAUGHT.most) { s.vials++; sfx('vial'); found({ vial: true }); return; } const v = 15 + 3 * (s.deep || 0); s.gold += v; sfx('coin'); number(x, y - 12, '+' + v + ' GOLD', '#f7d868'); }
// take something into his keeping. It goes on only if its place on him is empty (a second ring on the free hand); the
// weapon in his hand is never swapped, and a familiar is never called up by picking it up: everything else goes in the pack.
// a thing told once a journey in the upper HUD, the first time he has the use of a button
const taught = (k) => !!(G.save.taught || {})[k];
// The opening lessons live on readable boards. Keep later contextual hints.
const onBoards = new Set(['strike', 'slip', 'dodge', 'spell', 'hand', 'clean', 'corner']);
export function teach(k, words) {
  if (taught(k) || G.msg?.board) return;
  if (onBoards.has(k) && ['bellmourn', 'woods'].includes(G.room?.area)) return;
  G.save.taught = { ...(G.save.taught || {}), [k]: 1 }; if (G.player) G.msg = { text: words, t: 0, x: G.player.x, y: G.player.y, life: 300 }; }
export function grant(id, quiet = false) {
  const s = G.save, k = kindOf(id); if (!k || owns(id)) return false;
  s[ownList(id)].push(id);
  if (k === 'chart') G.ink = { area: ITEM(id).area };   // its rooms ink themselves onto the corner map (src/ui.js)
  if (k === 'ring') { if (!s.eq.ring1) s.eq.ring1 = id; else if (!s.eq.ring2) s.eq.ring2 = id; }
  else if (k !== 'weapon' && k !== 'fam' && k in s.eq && !s.eq[k]) s.eq[k] = id;
  else if (k === 'weapon' && !quiet && !s.equip2 && !taught('hand')) { s.equip2 = id; teach('hand', label('attack2') + ': ' + (WEAPONS[id].cls === 'throw' ? 'THROW IT' : WEAPONS[id].cls === 'shoot' ? 'SHOOT IT' : 'STRIKE WITH IT') + ' FROM YOUR OTHER HAND.'); }   // the first he ever finds goes straight into the empty hand
  if (k === 'spell' && s.eq.spell === id && !quiet) teach('spell', label('spell') + ': CAST IT. YOUR MANA COMES BACK BY ITSELF.');
  if (!quiet) { sfx('get'); found({ item: id }); storeSave(); }
  return true;
}
// put something on (or, with null, take it off); a ring cannot sit on both hands
export function equip(slot, id) {
  const s = G.save;
  if (slot === 'weapon' || slot === 'weapon2') {
    const second = slot === 'weapon2';
    if (!id) { if (second) s.equip2 = null; return; }
    if (!s.weapons.includes(id) || !Object.hasOwn(WEAPONS, id)) return;
    // Swap occupied slots, but never move the only equipped weapon out of the first one.
    if (id === (second ? s.equip : s.equip2)) {
      if (!s.equip2) return;
      [s.equip, s.equip2] = [s.equip2, s.equip];
    } else if (second) s.equip2 = id;
    else s.equip = id;
    need(packOf(id));
    return;
  }
  if (id && (slot === 'ring1' || slot === 'ring2')) { const other = slot === 'ring1' ? 'ring2' : 'ring1'; if (s.eq[other] === id) s.eq[other] = s.eq[slot]; }
  s.eq[slot] = id || null; if (slot === 'fam') G.fam = null;
}
export const wornIn = (slot) => (slot === 'weapon' ? G.save.equip : slot === 'weapon2' ? G.save.equip2 : G.save.eq[slot]);
// what the dead carry: now and then, something he does not have yet, of about the depth they were met at. A boss lets a
// relic fall (the rare pieces nothing else drops).
const ORDER = new Map(); for (const T of [SPELLS, FAMILIARS]) Object.keys(T).forEach((id, i, a) => ORDER.set(id, Math.floor((i * 18) / a.length)));   // spells and familiars come deeper as their list goes on
export const tierOf = (id) => { const it = ITEM(id); return !it ? 99 : it.tier ?? ORDER.get(id) ?? 0; };
export function pickTiered(lo, hi, o = {}) {
  const ok = (id) => !owns(id) && !G.drops.some((d) => d.item === id) && !CHESTED.has(id) && !ITEM(id).oath && (o.rare ? ITEM(id).rare : !ITEM(id).rare) && (!o.only || o.only(id));   // (a sworn blade is given by its familiar, never found)
  for (let w = 0; w < 18; w += 2) { const pool = ALL_IDS.filter((id) => { const t = tierOf(id); return t >= lo - w && t <= hi + w && ok(id); }); if (pool.length) return pickOf(pool); }
  return null;
}
// The journey's foe levels (the woods 0-1, Phobos 1-5, the road and the hall 5, the castle 6 at the cloister to 23 at
// the spire: src/castle.js) on the arms' depth tiers 0-17. The earliest tiers turn up in the woods and in Phobos; the
// castle starts in the middle tiers and its spire holds the last.
export const tierAt = (lv) => G.night ? G.night.tier(lv) : (lv <= 5 ? Math.round(Math.max(0, lv) * 1.2) : Math.min(17, Math.round(8 + ((lv - 6) * 9) / 17)));
export function loot(z) {
  const t = tierAt(z.lv ?? 0);
  if (z.boss) return pickTiered(t, t + 3, { rare: true });
  const chance = 0.14 + stat('lck') * 0.004; if (Math.random() > chance) return null;
  return pickTiered(t - 2, t + 1);
}
const CHESTED = new Set();
export const reserve = (id) => CHESTED.add(id);            // things that wait in chests are never dropped

// ---- things in flight
// shot: { x, y, vx, vy, t, life, dmg, hits, art: [atlas, base, n, dur] , ... }
export const shoot = (o) => { const sh = { t: 0, life: 80, hits: new Set(), r: 5, ...o }; G.shots.push(sh); return sh; };
export const fxArt = (shape, el) => { const m = ART.atlases.gear.fx[shape]; return ['gear', `fx_${shape}_${el}_`, m.n, m.dur]; };
const puff = (shape, el, x, y, o = {}) => G.mfx.push({ art: fxArt(shape, el), x, y, t: 0, flip: !!o.flip, follow: !!o.follow, loop: o.loop || 0, hit: o.hit || null });
const hurtFoe = (z, sh, fromX) => { const hp0 = z.hp, hit = smite(z, sh.dmg, fromX, sh.y, { kind: sh.kind, el: sh.el, aff: sh.aff, hand: !!sh.w, fam: !!sh.fam, hits: sh.hits, cls: sh.cls || 'stab', slow: sh.slow, push: sh.push, stun: sh.stun, heavy: sh.heavy, onKill: (e) => { if (sh.leech) heal(sh.leech); if (sh.w) killed(e, sh.w, G.player); if (sh.fam) famStruck(sh.fam, 3); } }); if (hit && sh.fam) famStruck(sh.fam, 1); if (hit && sh.w && z.hp < hp0) echoOf(z, sh.w, hp0 - z.hp); return hit; };   // (his weapon thrown or shot echoes as it does in his hand)
export function heal(n) { const s = G.save; if (n <= 0 || s.hp >= s.hpMax || G.player.dead) return; const v = Math.min(n, s.hpMax - s.hp); s.hp += v; number(G.player.x, G.player.y - 60, '+' + v, '#7fe08a'); }

// the pack a weapon's pictures are in (tools/art/packs/arms.mjs): listed in the atlases' meta, loaded or not
let PACK = null;
export const packOf = (id) => { if (!PACK) { PACK = {}; for (const n of lazyNames()) { const m = atlasMeta(n); if (m && m.arms) for (const w of m.arms) PACK[w] = n; } } return PACK[id] || null; };
// the weapon classes that do not strike with the hand: called by the player on the frame the thing leaves it. Boomerangs,
// crossblades and discs fly out and come home; knives fly straight and stick; axes and stars arc over and fall; a pistol
// fires a ball, a crossbow a bolt, a bow an arrow. Each carries the weapon's special.
export function loose(p, a) {
  // it leaves at the height of the hand that looses it on this frame (the hero atlas' `hd`), so a ball is never seen to start below its barrel
  const H = ART.atlases.hero, an = H && H.anims[a.name], hd = an && an.hd[animAt(an, a.t)[0]];
  const w = WEAPONS[a.id], pk = packOf(a.id), dmg = armAtk(a.id) + edgeOf(a.id) + strPart(a.id, stat('str'), gift('atk')),   /* weighed by the throw's or the shot's length, as a swing is (src/heft.js) */ y = p.y + (hd ? hd[1] + 1 : -(a.stance === 'crouch' ? 26 : 40)), f = p.face;
  const sp = { el: w.el, aff: w.aff, w, slow: w.slow || (w.el === 'ice' && !w.aff ? 40 : 0), stun: Math.random() * 100 < (w.stun || 0) ? 40 : 0, push: w.knock || 0, leech: w.drain || 0, face: f, dmg,
    lead: hd && (a.cls === 'throw' || w.type === 'glaive' || w.type === 'javelin' || w.type === 'flask') ? f * Math.max(0, hd[0] - 14) : 0 };   // what is thrown is SEEN to leave his open hand (its box still starts at his breast): drawMagic eases this away as it flies
  playerSfx(w.type === 'pistol' ? 'shot' : 'swing');   // once per release, even for a fan
  const fan = a.tech === 'volley' ? [-0.24, -0.12, 0, 0.12, 0.24] : a.tech === 'split' ? [-0.2, 0, 0.2] : [0];   // an art: five loosed in a fan, or one thrown that splits in three
  if (fan.length > 1) { for (const an of fan) looseOne(p, a, w, pk, { ...sp, dmg: an ? Math.round(dmg * 0.75) : dmg }, y, f, an); return; }
  looseOne(p, a, w, pk, sp, y, f, 0);
}
function looseOne(p, a, w, pk, sp, y, f, an) {
  const fly = (n) => [pk, `fly_${a.id}_`, n, 3], fn = (atlasMeta(pk) && atlasMeta(pk).fly && atlasMeta(pk).fly[a.id]) || 4;
  if (w.type === 'glaive') { shoot({ ...sp, kind: 'boom', id: a.id, x: p.x + f * 14, y, vx: f * 5.2, vy: an * 5, life: 170, out: 40, cls: 'slash', art: fly(fn), spin: true, r: 9, pierce: true }); return; }   // a gyre blade wheels wide through them and home
  if (w.type === 'javelin') { shoot({ ...sp, kind: 'blade', x: p.x + f * 16, y: y - 4, vx: f * 8.4, vy: -0.9 + an * 6, grav: 0.06, life: 70, cls: 'thrust', art: fly(3), pick: (sh) => (sh.vy < -0.5 ? 0 : sh.vy > 0.5 ? 2 : 1), r: 6, long: 12 }); return; }   // a javelin goes through a file of them
  if (w.type === 'flask') { shoot({ ...sp, kind: 'flask', x: p.x + f * 14, y: y - 4, vx: f * 4, vy: -3.2 + an * 6, grav: 0.18, life: 120, cls: 'stab', art: fly(4), once: true, burstAt: true }); return; }   // a flask arcs and bursts where it lands
  if (a.cls === 'throw') {
    const kind = (w.parts && w.parts.kind) || 'boomerang', old = ART.atlases.gear && ART.atlases.gear.frames[`boom_${a.id}_0`], n = (atlasMeta(pk) && atlasMeta(pk).fly && atlasMeta(pk).fly[a.id]) || 4, art = old ? ['gear', `boom_${a.id}_`, 4, 3] : [pk, `fly_${a.id}_`, n, 3];
    if (kind === 'knife') shoot({ ...sp, kind: 'blade', x: p.x + f * 14, y, vx: f * 6.4, vy: an * 6, life: 60, once: true, cls: 'stab', art });
    else if (kind === 'axe' || kind === 'star') shoot({ ...sp, kind: 'blade', x: p.x + f * 14, y: y - 4, vx: f * 4.2, vy: -2.6 + an * 6, grav: 0.13, life: 90, cls: kind === 'axe' ? 'heavy' : 'slash', heavy: kind === 'axe', art });
    else shoot({ ...sp, kind: 'boom', id: a.id, x: p.x + f * 14, y, vx: f * 4.6, vy: an * 5, life: 150, out: 34, cls: 'slash', art, spin: true });
  } else if (w.type === 'bow' || w.type === 'crossbow') {
    shoot({ ...sp, kind: 'ball', x: p.x + f * 20, y: y - 1, vx: f * (w.type === 'bow' ? 8 : 9.5), vy: an * 8, life: 56, cls: 'stab', art: [pk, `shot_${a.id}_`, 1, 9], once: !w.pierce });
  } else { shoot({ ...sp, kind: 'ball', x: p.x + f * 22, y: y - 1, vx: f * 9, vy: an * 8, life: 50, cls: 'stab', art: ['gear', 'bullet_', 1, 9], once: true }); G.mfx.push({ art: ['gear', 'muzzle_', 3, 3], x: p.x + f * 22, y: y - 1, t: 0, flip: f < 0 }); G.shake = Math.max(G.shake, 2); p.vx = -f * 0.8; }
}
export const boomOut = (id) => G.shots.some((s) => s.kind === 'boom' && s.id === id);
export const flaskOut = (id) => G.shots.some((s) => s.burstAt && s.w === WEAPONS[id]);

// ---- spells: the casting itself (its wind-up, its effect, its blows) is spellfx.js
export function cast(p) {
  const s = G.save, id = s.eq.spell, sp = SPELLS[id]; if (!sp || G.castCd > 0 || p.dead) return false;
  if (s.mp < sp.mp) { sfx('deny'); G.castCd = 12; return false; }
  const w = castSpell(p, id, spellPower(sp)); if (w === false) return false;
  s.mp -= sp.mp; G.castCd = w + (sp.kind === 'bolt' ? 10 : 22); p.castT = w + 10;   // he holds the open hand through the wind-up
  return true;
}
function nearest(x, y, range, face = 0) { let best = null, bd = range; for (const z of foes()) { const d = Math.hypot(z.x - x, (z.y - 30) - (y - 30)); if (face && Math.sign(z.x - G.player.x) === -face && Math.abs(z.x - G.player.x) > 20) continue; if (d < bd) { bd = d; best = z; } } return best; }

function updateShots() {
  const p = G.player;
  for (const sh of G.shots) {
    sh.t++; if (sh.grav) sh.vy += sh.grav;
    if (sh.kind === 'boom') { if (sh.t === sh.out) sh.hits.clear(); if (sh.t >= sh.out) { const dx = p.x - sh.x, dy = p.y - 36 - sh.y, d = Math.hypot(dx, dy) || 1; sh.vx += (dx / d) * 0.5; sh.vy += (dy / d) * 0.5; const v = Math.hypot(sh.vx, sh.vy); if (v > 5) { sh.vx *= 5 / v; sh.vy *= 5 / v; } if (d < 12) { sh.dead = true; sfx('tick'); continue; } } else sh.vx *= 0.975; }
    if (sh.seek) { const z = nearest(sh.x, sh.y + 30, 160); if (z) { const dx = z.x - sh.x, dy = z.y - 30 - sh.y, d = Math.hypot(dx, dy) || 1; sh.vx += (dx / d) * sh.seek; sh.vy += (dy / d) * sh.seek; const v = Math.hypot(sh.vx, sh.vy); if (v > sh.sp) { sh.vx *= sh.sp / v; sh.vy *= sh.sp / v; } } }
    sh.x += sh.vx; sh.y += sh.vy;
    if (sh.ground) { const f = floorAt(sh.x, sh.y - 12, sh.y + 12, true); if (f === null || wallAt(sh.x, sh.y, 4, 12)) { sh.dead = true; continue; } sh.y = f; }
    else if (sh.fall) { const f = floorAt(sh.x, sh.y - 6, sh.y + 4, true); if (f !== null && sh.y > G.cam.y + 20) { sh.dead = true; if (sh.el) puff('burst', sh.el, sh.x, f - 4); continue; } }
    else if (sh.kind !== 'boom' && solid(sh.x, sh.y)) { sh.dead = true; if (sh.burstAt) { flaskBurst(sh); continue; } if (sh.aff) burst(sh.aff, sh.x - sh.vx, sh.y, 6, 4); else if (sh.el) puff('burst', sh.el, sh.x - sh.vx, sh.y); else spawnFx('spark', sh.x - sh.vx, sh.y); continue; }
    if (sh.burstAt && floorAt(sh.x, sh.y - 4, sh.y + 2, true) !== null && sh.vy > 0) { sh.dead = true; flaskBurst(sh); continue; }
    if (sh.aff && G.tick % 3 === 0) burst(sh.aff, sh.x - sh.vx, sh.y, 1, 2);   // an afflicted arm in flight trails motes of it
    const box = sh.ground ? [sh.x - sh.r, sh.y - sh.tall, sh.r * 2, sh.tall] : [sh.x - sh.r - (sh.long || 0), sh.y - sh.r, sh.r * 2 + (sh.long || 0) * 2, sh.r * 2];
    for (const z of foes()) { if (sh.hits.has(z) || !overlap(box, foeBox(z))) continue;
      if (sh.burstAt) { sh.dead = true; flaskBurst(sh); break; }
      if (hurtFoe(z, sh, sh.x - sh.vx * 4)) { if (sh.el && !sh.aff) puff('burst', sh.el, z.x, sh.ground ? z.y - 14 : sh.y); if (sh.chain) { const n = foes().find((o) => o !== z && !sh.hits.has(o) && Math.abs(o.x - z.x) < 90); if (n) { sh.x = z.x; sh.vx = Math.sign(n.x - z.x) * 7.5; sh.life += 10; } } if (sh.once) { sh.dead = true; break; } } }
    if (sh.t > sh.life || sh.x < G.cam.x - 80 || sh.x > G.cam.x + G.ww + 80) sh.dead = true;
  }
  G.shots = G.shots.filter((s) => !s.dead);
  for (const f of G.mfx) { f.t++; if (f.follow) { f.x = p.x; f.y = f.art[1].includes('nova') ? p.y - 30 : p.y; }
    if (f.hit && animAt({ frames: { length: f.art[2] }, dur: f.art[3] }, f.t)[0] >= f.hit.at) { const h = f.hit, box = [f.x + h.box[0], f.y + h.box[1], h.box[2], h.box[3]]; for (const z of foes()) if (!h.hits.has(z) && overlap(box, foeBox(z))) hurtFoe(z, { ...h, y: z.y - 30 }, f.follow ? p.x : f.x - h.face * 6); }
    if (f.t >= f.art[2] * f.art[3]) f.dead = true; }
  G.mfx = G.mfx.filter((f) => !f.dead);
}

// a flask breaks: a splash of what it held (it strikes everything near), and a pool or a cloud of it left on the floor
function flaskBurst(sh) {
  const aff = sh.aff || 'burn', R = 34; burst(aff, sh.x, sh.y - 4, 18, 12); G.shake = Math.max(G.shake, 2); sfx('squelch');
  for (const z of foes()) { const b = foeBox(z); if (Math.abs(b[0] + b[2] / 2 - sh.x) < R + b[2] / 2 && Math.abs(b[1] + b[3] / 2 - sh.y) < R + b[3] / 2) hurtFoe(z, { ...sh, hits: new Set() }, sh.x); }
  hazard(sh.x, sh.y, aff, Math.max(1, Math.round(sh.dmg * 0.35)), { life: 160, w: 60 });
}

// ---- the familiar: src/familiars.js

// ---- once a tick, and once a room
export function resetMagic() { G.shots = []; G.mfx = []; resetFam(); G.castCd = 0; G.buffs = G.buffs || {}; resetSpells(); resetAfflict(); resetTechs(); }
let mpAcc = 0, hpAcc = 0;
export function updateMagic() {
  const s = G.save; if (G.castCd > 0) G.castCd--;
  for (const k of Object.keys(G.buffs)) if (--G.buffs[k].t <= 0) delete G.buffs[k];
  mpAcc += (3 + gift('regen')) / 600; if (mpAcc >= 1) { mpAcc -= 1; if (s.mp < s.mpMax && !G.player.dead) s.mp++; }
  hpAcc += gift('mend') / 600; if (hpAcc >= 1) { hpAcc -= 1; heal(1); }
  updateShots(); updateFam(); updateSpells(); updateTechs(); updateAfflict();
}
// whoever struck him pays for it, if he is wearing thorns
export function thorns(fromX) { wardStruck(fromX); const n = gift('thorns') + (G.buffs.ward ? G.buffs.ward.thorns : 0); if (!n) return; const z = foes().filter((o) => Math.abs(o.x - fromX) < 30)[0]; if (z) smite(z, n, G.player.x, z.y - 30, { soft: true }); }
export const onKill = () => { const l = gift('leech'); if (l) heal(l); };

// one thing in the air
export function drawShot(ctx, sh, cx, cy) { const [at, base, n, dur] = sh.art, i = sh.pick ? sh.pick(sh) : Math.floor(sh.t / dur) % n, fl = (sh.face || Math.sign(sh.vx)) < 0, x = sh.x - cx + (sh.lead && sh.t < 10 ? Math.round(sh.lead * (1 - sh.t / 10)) : 0); if (sh.aff) drawGlow(ctx, at, base + i, x, sh.y - cy, fl, sh.aff); draw(ctx, at, base + i, x, sh.y - cy, fl); }
export function drawMagic(ctx, cx, cy) {
  const p = G.player, m = G.fam;
  drawFam(ctx, cx, cy);
  drawAfflict(ctx, cx, cy);
  for (const sh of G.shots) if (!behind(sh)) drawShot(ctx, sh, cx, cy);
  drawTechs(ctx, cx, cy);
  for (const f of G.mfx) { const [at, base, n, dur] = f.art, i = Math.min(n - 1, Math.floor(f.t / dur)); draw(ctx, at, base + i, f.x - cx, f.y - cy, f.flip); }
  drawSpells(ctx, cx, cy);
  // a ward or a following wind not of a spell (those draw their own) shows as a turn of the aura every so often
  for (const k of ['ward', 'haste']) { const b = G.buffs[k]; if (b && !b.id && b.t % 90 < 18 && !p.dead) draw(ctx, 'gear', `fx_aura_${b.el}_${Math.min(2, Math.floor((b.t % 90) / 6))}`, p.x - cx, p.y - cy); }
}
export { SLOTS };
