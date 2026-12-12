// The dead and the things in the rooms: zombies that claw up through the floor, candles, chests, braziers, seals, drops.
import { ART, draw, animAt, animLen, twoTone } from './assets.js';
import { G, ZOMBIES, WEAPONS, rnd, irnd, pickOf, overlap, clamp, storeSave, DRAUGHT, RELICS } from './state.js';
import { floorAt, wallAt, solid } from './world.js';
import { hbox, attackBox, atkPower, hurtPlayer, gainXp } from './player.js';
import { spawnFx, number, blood, gore, debris, stain, impact, spurt } from './fx.js';
import { held, pressed } from './input.js';
import { sfx } from './audio.js';
import { gift, stat, grant, loot, onKill, reserve, iconOf } from './magic.js';

// ---- room furniture
export function spawnRoom() {
  G.ents = []; G.enemies = []; G.drops = []; G.gibs = []; G.parts = []; G.fx = []; G.decals = []; G.wallDecals = []; G.nums = []; G.jets = [];
  // every glow is centred on its flame: cy is the row of the middle of the flame's hot core (a chandelier's flame is
  // drawn 8 px under its light's y, a standing candle's 29 px over its foot; both sprites are 9 px tall)
  G.lights = (G.art.lights || []).map((l) => ({ ...l, flame: true, cy: l.y + 4 }));
  const pools = G.art.pools || [];
  for (const e of G.room.ents) {
    const o = { ...e, t: irnd(0, 60) };
    if (e.type === 'relic') o.taken = !!G.save.abil[e.abil];
    if (e.type === 'seal' && e.needs && G.save.abil[e.needs]) continue;   // a way a relic has opened
    if (e.type === 'chest') { o.id = G.roomId + ':' + e.item; o.open = G.save.opened.includes(o.id); reserve(e.item); }
    if (e.type === 'candle') { G.lights.push({ x: e.x, cy: e.y - 33, ent: o }); o.pool = pools.find((p) => p.at[0] === e.x && p.at[1] === e.y) || null; }   // its light on the wall goes out with it
    if (e.type === 'brazier') G.lights.push({ x: e.x, cy: e.y - 36, big: true });
    G.ents.push(o);
  }
  for (const z of G.room.zones) { z.timer = 40; z.alive = 0; }
}
const drop = (type, x, y, o = {}) => G.drops.push({ type, x, y, vx: rnd(-1.2, 1.2), vy: rnd(-3.6, -2), t: 0, rest: false, ...o });

function updateProps() {
  const p = G.player, ab = attackBox(p), pb = hbox(p); G.prompt = null;
  for (const e of G.ents) {
    e.t++;
    if (e.type === 'candle' && !e.broken && ab && overlap(ab, [e.x - 6, e.y - 32, 12, 32])) {
      e.broken = true; sfx('candle'); spawnFx('spark', e.x, e.y - 22); debris(e.x, e.y - 20, 9, ['#5d6c88', '#232a40', '#f2e6c8', '#ffc23c']);
      const r = Math.random(); if (r < 0.14) drop('vial', e.x, e.y - 20); else { const n = r < 0.5 ? 1 : r < 0.85 ? 2 : 4; for (let i = 0; i < n; i++) drop('coin', e.x, e.y - 20, { v: irnd(1, 5) }); }
    }
    if (e.type === 'chest' && !e.open && Math.abs(p.x - e.x) < 18 && Math.abs(p.y - e.y) < 8 && p.onGround) {
      G.prompt = { x: e.x, y: e.y - 30, text: 'UP' };
      if (pressed.up) { e.open = true; G.save.opened.push(e.id); storeSave(); sfx('chest'); spawnFx('spark', e.x, e.y - 14); drop('weapon', e.x, e.y - 16, { item: e.item, vx: 0, vy: -3.4 }); }
    }
    if (e.type === 'relic' && !e.taken) {
      if (e.t % 34 === 0) spawnFx('spark', e.x + irnd(-7, 7), e.y - 22 - irnd(0, 16));
      if (overlap(pb, [e.x - 8, e.y - 40, 16, 40])) { e.taken = true; G.save.abil[e.abil] = true; const r = RELICS[e.abil]; G.banner = { text: r.name.toUpperCase(), sub: r.text, t: 0, gold: true }; sfx('level'); G.freeze = Math.max(G.freeze, 10); for (let i = 0; i < 8; i++) spawnFx('spark', e.x + rnd(-14, 14), e.y - rnd(12, 48)); spawnFx('plumes', e.x, e.y - 34); storeSave(); }
    }
    if (e.type === 'npc' && Math.abs(p.x - e.x) < 30 && Math.abs(p.y - e.y) < 8 && p.onGround && !p.dead && !p.atk) {   // the librarian: walk up to his desk and press up
      G.prompt = { x: e.x, y: e.y - 30, text: 'TRADE' }; if (pressed.up) G.wantShop = e.who;
    }
    if (e.type === 'sign' && Math.abs(p.x - e.x) < 20 && Math.abs(p.y - e.y) < 8 && p.onGround) { if (!G.msg || G.msg.text !== e.text) G.msg = { text: e.text, t: 0 }; else G.msg.t = Math.min(G.msg.t, 40); }
    if (e.type === 'seal' && Math.abs(p.x - e.x) < 26 && p.y > e.y - 96 && p.y < e.y + 30) { if (p.x > e.x - 16) { p.x = e.x - 16; p.vx = 0; } if (!G.msg || G.msg.text !== e.text) { G.msg = { text: e.text, t: 0 }; sfx('deny'); } else G.msg.t = Math.min(G.msg.t, 40); }
  }
  for (const d of G.drops) {
    d.t++;
    if (!d.rest) { d.vy += 0.2; d.x += d.vx; d.y += d.vy; const f = d.vy > 0 ? floorAt(d.x, d.y - 6, d.y + 3) : null; if (f !== null) { d.y = f; if (d.vy > 1.6) { d.vy *= -0.4; d.vx *= 0.5; } else { d.rest = true; d.vx = d.vy = 0; } } if (solid(d.x + Math.sign(d.vx) * 4, d.y - 4)) d.vx *= -0.5; }
    if (d.t > 14 && overlap(pb, [d.x - 7, d.y - 14, 14, 14])) {
      d.dead = true; const s = G.save;
      if (d.type === 'coin') { s.gold += d.v; sfx('coin'); number(d.x, d.y - 12, '+' + d.v, '#f7d564'); }
      else if (d.type === 'vial') { s.vials++; sfx('vial'); number(d.x, d.y - 12, DRAUGHT.name, '#ff7a6a'); }
      else if (d.type === 'weapon') grant(d.item);                                  // any thing that can be owned: a weapon, a ring, a spell, a familiar
    }
    if (d.type !== 'weapon' && d.t > 600) d.dead = true;
  }
  G.drops = G.drops.filter((d) => !d.dead);
}

// ---- zombies
// Each kind plays its own baked animations. Walk cycles carry their own root motion (`adv`, px per frame), applied
// as each pose gives way to the next, so a planted foot stays exactly where it was put and nobody skates.
const zbox = (z, st) => [z.x - st.hw, z.y - st.h, st.hw * 2, st.h];
const setState = (z, s) => { z.state = s; z.at = 0; };
function canStep(z, st, dx) {
  const nx = z.x + z.face * dx; if (wallAt(nx, z.y, st.hw, Math.min(40, st.h))) return false;
  if (floorAt(nx + z.face * 8, z.y - 10, z.y + 12, false) === null) return false;
  return nx > z.zone.x0 - 40 && nx < z.zone.x1 + 40;
}
const moveZ = (z, dx) => { z.x += z.face * dx; const f = floorAt(z.x, z.y - 10, z.y + 12, false); if (f !== null) z.y = f; };
function spawnZombie(zone) {
  const p = G.player, side = Math.random() < 0.62 ? p.face : -p.face;
  // The dead only claw up out of EARTH. On flagstones, bridge decks and carpet they come shambling in from beyond the
  // edge of the light instead: from whichever end of their ground is off the screen.
  if (zone.from === 'edge') {
    for (const sd of [side, -side]) { let x = sd > 0 ? G.cam.x + G.ww + 22 : G.cam.x - 22; if (x <= zone.x0 + 8 || x >= zone.x1 - 8) { x = sd > 0 ? zone.x1 - 10 : zone.x0 + 10; if (Math.abs(x - p.x) < 170) continue; }   // short ground: from its far end
      const y = floorAt(x, zone.y - 20, zone.y + 20, false);
      if (y === null || G.enemies.some((e) => Math.abs(e.x - x) < 30)) continue;
      
      const kind = pickOf(zone.kinds), st = ZOMBIES[kind];
      G.enemies.push({ kind, zone, x, y, vx: 0, face: x < p.x ? 1 : -1, hp: st.hp, state: 'walk', at: 0, flash: 0, cd: irnd(20, 60), block: 0 }); if (Math.random() < 0.6) sfx('groan'); return true; }
    return false;
  }
  for (let tries = 0; tries < 6; tries++) {
    const x = clamp(p.x + side * rnd(46, 150) * (tries > 2 ? -1 : 1), zone.x0 + 12, zone.x1 - 12), y = floorAt(x, zone.y - 20, zone.y + 20, false);
    if (y === null || Math.abs(x - p.x) < 40 || x < G.cam.x - 20 || x > G.cam.x + G.ww + 20) continue;
    if (G.enemies.some((e) => Math.abs(e.x - x) < 22)) continue;
    const kind = pickOf(zone.kinds), st = ZOMBIES[kind];
    G.enemies.push({ kind, zone, x, y, vx: 0, face: x < p.x ? 1 : -1, hp: st.hp, state: 'rise', at: 0, flash: 0, cd: irnd(20, 60), block: 0 });
    spawnFx('mound', x, y + 1, { front: true }); sfx('rise'); return true;
  }
  return false;
}
// alive, risen dead and their boxes, for whatever else can hurt them (spells, familiars, things thrown)
export const foes = () => G.enemies.filter((z) => !z.dead && z.state !== 'death' && !(z.state === 'rise' && z.at < 24));
export const foeBox = (z) => zbox(z, ZOMBIES[z.kind]);
// a blow that is not the weapon in his hand. o: cls, hits, slow / stun (ticks), push, soft (no hit-stop), heavy, onKill
export function smite(z, dmg, fromX, y, o = {}) {
  if (z.dead || z.state === 'death') return false;
  hitZombie(z, { cls: o.heavy ? 'heavy' : o.cls || 'stab', id: null, hits: o.hits || new Set(), dmg, soft: o.soft }, { x: fromX, y: y + 30, face: Math.sign(z.x - fromX) || 1 });
  if (z.dead || z.state === 'death') { if (o.onKill) o.onKill(); return true; }
  if (o.slow) z.slow = Math.max(z.slow || 0, o.slow); if (o.stun) z.stun = Math.max(z.stun || 0, o.stun); if (o.push) z.vx = Math.sign(z.x - fromX || 1) * o.push;
  return true;
}
function hitZombie(z, a, p) {
  const st = ZOMBIES[z.kind], heavy = a.cls === 'heavy', crit = Math.random() * 100 < stat('lck') * 1.5, dmg = Math.max(1, Math.round(((a.dmg ?? atkPower()) + irnd(0, 2)) * (crit ? 2 : 1)));
  const dir = Math.sign(z.x - p.x) || p.face, hy = clamp(p.y - 30, z.y - st.h + 6, z.y - 10);
  z.hp -= dmg; z.flash = 6; a.hits.add(z);
  number(z.x, z.y - st.h - 8, dmg, crit ? '#ffd84a' : '#ffffff', crit); impact(z.x - dir * 2, hy, a.cls, dir, heavy || crit);
  blood(z.x, hy, heavy ? 16 : 9, dir, heavy ? 1.4 : 1); if (Math.random() < 0.5) stain(z.x + dir * rnd(6, 20), z.y);
  if (!a.soft) { G.freeze = Math.max(G.freeze, heavy ? 6 : 3); G.shake = Math.max(G.shake, heavy ? 5 : 2); }
  if (z.hp <= 0) {
    z.zone.alive--; G.save.kills++; gainXp(Math.round(st.xp * (1 + gift('xp') / 100))); onKill(); const g = st.gold, gm = 1 + gift('gold') / 100; if (Math.random() < 0.7) for (let i = 0; i < irnd(1, 3); i++) drop('coin', z.x, z.y - 24, { v: Math.round(irnd(g[0], g[1]) * gm) }); if (Math.random() < 0.06) drop('vial', z.x, z.y - 24);
    { const it = loot(z); if (it) drop('weapon', z.x, z.y - 24, { item: it, vx: 0, vy: -3.2 }); }
    // the weapon decides what is left: cleaved apart, or a body (less its head or an arm, or whole) that goes down
    const fall = gore(z, a.id && WEAPONS[a.id].kind === 'crush' ? 'heavy' : a.cls === 'whip' || a.cls === 'throw' ? 'slash' : a.cls === 'shoot' ? 'stab' : a.cls, dir, { crit, hy });   // a mace does not take heads off cleanly: it breaks the whole thing
    if (fall) { z.state = 'death'; z.anim = fall; z.at = 0; z.vx = dir * (a.cls === 'thrust' ? 1.9 : 1.3); } else z.dead = true;
  } else { sfx(heavy ? 'squelch' : 'hit'); if (z.state !== 'rise') setState(z, 'hurt'); z.vx = dir * (heavy ? 2.6 : 1.4); }
}
function updateZombies() {
  const p = G.player, K = ART.atlases.zombie.kinds, ab = attackBox(p), pb = hbox(p);
  for (const zone of G.room.zones) {
    const inside = p.x > zone.x0 - 30 && p.x < zone.x1 + 30 && Math.abs(p.y - zone.y) < 70;
    if (inside && zone.alive < zone.max && --zone.timer <= 0) { if (spawnZombie(zone)) { zone.alive++; zone.timer = zone.every * rnd(0.6, 1.2); } else zone.timer = 30; }
  }
  for (const z of G.enemies) {
    const st = ZOMBIES[z.kind], A = K[z.kind]; if (z.flash > 0) z.flash--;
    if (z.state === 'death') { // the body going down: knocked back, then it lies and bleeds and is gone
      const an = A[z.anim], [i] = animAt(an, ++z.at);
      if (i < 3 && Math.abs(z.vx) > 0.1) { if (!wallAt(z.x + z.vx, z.y, st.hw, 30) && floorAt(z.x + z.vx * 4, z.y - 8, z.y + 8) !== null) z.x += z.vx; z.vx *= 0.84; }
      spurt(z, an.spurt[i]);
      if (i === 5 && !z.down) { z.down = true; sfx('thud'); G.shake = Math.max(G.shake, 2); spawnFx('dust', z.x + z.face * 10, z.y, { front: false }); stain(z.x + z.face * 8, z.y, 3); stain(z.x + z.face * 20, z.y, 1); }
      if (z.at >= animLen(an)) z.dead = true; continue;
    }
    if (z.stun > 0) z.stun--; if (z.slow > 0) z.slow--;
    if (ab && p.atk && !p.atk.hits.has(z) && !(z.state === 'rise' && z.at < 24) && overlap(ab, zbox(z, st))) { hitZombie(z, p.atk, p); if (z.dead || z.state === 'death') continue; }
    const dx = p.x - z.x, away = Math.sign(dx) !== z.face && Math.abs(dx) > 12, inReach = Math.abs(dx) < st.reach && Math.abs(p.y - z.y) < 34 && !p.dead;
    if (z.stun > 0 || (z.slow > 0 && (G.tick & 1))) continue;                       // held by a bell, or wading through frost
    if (z.cd > 0) z.cd--;
    if (z.state === 'rise') { if (++z.at >= animLen(A.rise)) setState(z, 'walk'); }
    else if (z.state === 'hurt') { z.at++; z.x += z.vx; z.vx *= 0.82; if (wallAt(z.x, z.y, st.hw, 30)) z.x -= z.vx; if (z.at >= animLen(A.hurt)) setState(z, 'walk'); }
    else if (z.state === 'turn') { const half = animLen(A.turn) / 2; if (z.at < half && z.at + 1 >= half) z.face = -z.face; if (++z.at >= animLen(A.turn)) setState(z, 'walk'); }
    else if (z.state === 'attack') {
      // telegraph, then the lunge: the damage box is live on the lunge and the hold only
      const an = A.attack, [i] = animAt(an, z.at), step = (an.adv ? an.adv[i] : 0) / an.dur[i];
      if (step && Math.abs(dx) > st.hw + 10 && canStep(z, st, step)) moveZ(z, step);
      if (i >= an.active[0] && i <= an.active[1]) { const b = an.box; if (overlap(pb, [z.face > 0 ? z.x + b[0] : z.x - b[0] - b[2], z.y + b[1], b[2], b[3]])) hurtPlayer(st.atk, z.x); }
      if (an.slam !== undefined && i === an.slam && animAt(an, z.at - 1)[0] !== i) { G.shake = Math.max(G.shake, 5); sfx('thud'); spawnFx('dust', z.x + z.face * 44, z.y, { front: false }); }
      if (++z.at >= animLen(an)) { setState(z, 'idle'); z.cd = irnd(50, 110); }
    }
    else if (away) setState(z, 'turn');
    else if (inReach && z.cd <= 0) { setState(z, 'attack'); sfx('groan'); }
    else if (z.state === 'idle') { // swaying on the spot: blocked by a wall, a ledge or the edge of its ground, or waiting to strike again
      z.at++; if (z.block > 0) z.block--;
      const close = Math.abs(p.y - z.y) < 34 && Math.abs(dx) < (z.cd > 0 ? st.reach * 0.6 : st.hw + 12);
      if (!close && z.block <= 0) { if (canStep(z, st, 3)) setState(z, 'walk'); else z.block = 24; }
    } else { // walking: the cycle plays at the kind's own pace and each new pose brings its step with it
      const an = A.walk, rate = st.speed / an.speed, [i0] = animAt(an, z.at); z.at += rate; const [i1] = animAt(an, z.at);
      if (i1 !== i0) { if (canStep(z, st, an.adv[i0])) moveZ(z, an.adv[i0]); else { setState(z, 'idle'); z.block = 30; } }
      if (Math.abs(p.y - z.y) < 34 && Math.abs(dx) < (z.cd > 0 ? st.reach * 0.6 : st.hw + 12)) setState(z, 'idle'); // never walks through its prey
      if (Math.random() < 0.002) sfx('groan');
      if (Math.abs(dx) > 420) { z.dead = true; z.zone.alive--; }
    }
    // touching the dead hurts, but less than being struck
    if (z.state !== 'rise' && z.state !== 'hurt' && overlap(pb, [z.x - st.hw + 2, z.y - st.h + 4, st.hw * 2 - 4, st.h - 4])) hurtPlayer(Math.ceil(st.atk * 0.6), z.x);
  }
  G.enemies = G.enemies.filter((z) => !z.dead);
}
export function updateEnemies() { updateProps(); updateZombies(); }

export function drawProps(ctx, cx, cy) {
  const P = ART.atlases.props.anims;
  for (const e of G.ents) {
    const x = e.x - cx, y = e.y - cy; if (x < -40 || x > G.ww + 40) continue;
    if (e.type === 'candle') { if (e.broken) continue; draw(ctx, 'props', 'candlestand', x, y); draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, e.t)[0]], x, y - 29); }
    else if (e.type === 'brazier') { draw(ctx, 'props', 'brazier', x, y); draw(ctx, 'props', P.fire.frames[animAt({ ...P.fire, loop: true }, e.t)[0]], x, y - 27); }
    else if (e.type === 'chest') draw(ctx, 'props', e.open ? 'chest_1' : 'chest_0', x, y);
    else if (e.type === 'npc') { const N = ART.atlases.npc, m = N && N.who && N.who[e.who]; if (m) draw(ctx, 'npc', `${e.who}_${Math.floor(e.t / m.dur) % m.n}`, x, y, G.player.x > e.x + 8); }   // he turns to whoever is at his desk
    else if (e.type === 'relic') { draw(ctx, 'props', 'plinth', x, y); if (!e.taken) draw(ctx, 'props', 'relic_' + e.abil, x, y - 15 - [0, 1, 2, 2, 1, 0][(e.t >> 3) % 6]); }
    else if (e.type === 'seal') draw(ctx, 'props', 'seal', x, y);
  }
  for (const l of G.lights) if (l.flame) draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, G.tick + l.x)[0]], l.x - cx, l.y - cy + 8);
}
export function drawEnemies(ctx, cx, cy) {
  const K = ART.atlases.zombie.kinds; twoTone('zombie', 'hit1', '#ffffff', '#ff7a6a', 50); twoTone('zombie', 'hit2', '#ff7a6a', '#981020', 50);
  for (const z of G.enemies) { const an = K[z.kind][z.state === 'death' ? z.anim : z.state], [i] = animAt(an, z.at); draw(ctx, 'zombie', an.frames[i], z.x - cx, z.y - cy, z.face < 0, z.flash > 3 ? 'hit1' : z.flash ? 'hit2' : null); }
}
export function drawDrops(ctx, cx, cy) {
  const P = ART.atlases.props.anims;
  for (const d of G.drops) { const x = d.x - cx, y = d.y - cy; if (d.t > 480 && d.type !== 'weapon' && (d.t >> 2) & 1) continue;
    if (d.type === 'coin') draw(ctx, 'props', P.coin.frames[animAt({ ...P.coin, loop: true }, d.t)[0]], x, y);
    else if (d.type === 'vial') draw(ctx, 'props', 'vial', x, y);
    else if (d.type === 'weapon') { const bob = d.rest ? Math.round(Math.sin(d.t * 0.08) * 2) - 6 : 0; if (d.rest && (d.t >> 3) % 4 === 0) spawnFx('spark', d.x + rnd(-8, 8), d.y - 10 + rnd(-8, 4)); const [at, fr] = iconOf(d.item); if (at === 'props') draw(ctx, at, fr, x - 8, y + bob); else draw(ctx, at, fr, x - 8, y + bob - 17); } }
}
export const liveLights = () => G.lights.filter((l) => !(l.ent && l.ent.broken));
// The light a candle throws on the masonry round it is baked as a patch of lit pixels per layer (tools/art/env.mjs
// candlePools); it is laid over the back and tiles layers only while that candle stands.
export function drawPools(ctx, layer, cx, cy) {
  const A = ART.atlases.pools; if (!A) return;
  for (const e of G.ents) { const p = e.pool; if (!p || e.broken || !p[layer]) continue; const f = A.frames[p[layer]], x = p.x - cx, y = p.y - cy; if (!f || x - f.ox > G.ww || y - f.oy > G.wh || x - f.ox + f.w < 0 || y - f.oy + f.h < 0) continue; draw(ctx, 'pools', p[layer], x, y); }
}
