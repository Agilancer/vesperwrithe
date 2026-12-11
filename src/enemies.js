// The dead and the things in the rooms: zombies that claw up through the floor, candles, chests, braziers, seals, drops.
import { ART, draw, animAt, animLen } from './assets.js';
import { G, ZOMBIES, WEAPONS, rnd, irnd, pickOf, overlap, clamp, storeSave } from './state.js';
import { floorAt, wallAt, solid } from './world.js';
import { hbox, attackBox, atkPower, hurtPlayer, gainXp } from './player.js';
import { spawnFx, number, blood, gore, debris, stain } from './fx.js';
import { held, pressed } from './input.js';
import { sfx } from './audio.js';

// ---- room furniture
export function spawnRoom() {
  G.ents = []; G.enemies = []; G.drops = []; G.gibs = []; G.parts = []; G.fx = []; G.decals = []; G.wallDecals = []; G.nums = [];
  G.lights = (G.art.lights || []).map((l) => ({ ...l, flame: true, a: 0.45 }));
  for (const e of G.room.ents) {
    const o = { ...e, t: irnd(0, 60) };
    if (e.type === 'chest') { o.id = G.roomId + ':' + e.item; o.open = G.save.opened.includes(o.id); }
    if (e.type === 'candle') G.lights.push({ x: e.x, y: e.y - 34, ent: o });
    if (e.type === 'brazier') G.lights.push({ x: e.x, y: e.y - 36, big: true });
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
      if (pressed.up) { e.open = true; G.save.opened.push(e.id); sfx('chest'); spawnFx('spark', e.x, e.y - 14); drop('weapon', e.x, e.y - 16, { item: e.item, vx: 0, vy: -3.4 }); }
    }
    if (e.type === 'seal' && Math.abs(p.x - e.x) < 26 && Math.abs(p.y - e.y) < 30) { if (p.x > e.x - 16) { p.x = e.x - 16; p.vx = 0; } if (!G.msg || G.msg.text !== e.text) { G.msg = { text: e.text, t: 0 }; sfx('deny'); } else G.msg.t = Math.min(G.msg.t, 40); }
  }
  for (const d of G.drops) {
    d.t++;
    if (!d.rest) { d.vy += 0.2; d.x += d.vx; d.y += d.vy; const f = d.vy > 0 ? floorAt(d.x, d.y - 6, d.y + 3) : null; if (f !== null) { d.y = f; if (d.vy > 1.6) { d.vy *= -0.4; d.vx *= 0.5; } else { d.rest = true; d.vx = d.vy = 0; } } if (solid(d.x + Math.sign(d.vx) * 4, d.y - 4)) d.vx *= -0.5; }
    if (d.t > 14 && overlap(pb, [d.x - 7, d.y - 14, 14, 14])) {
      d.dead = true; const s = G.save;
      if (d.type === 'coin') { s.gold += d.v; sfx('coin'); number(d.x, d.y - 12, '+' + d.v, '#f7d564'); }
      else if (d.type === 'vial') { s.vials++; sfx('vial'); number(d.x, d.y - 12, 'BLOOD VIAL', '#ff7a6a'); }
      else if (d.type === 'weapon') { if (!s.weapons.includes(d.item)) s.weapons.push(d.item); if (WEAPONS[d.item].atk > WEAPONS[s.equip].atk) s.equip = d.item; sfx('get'); G.banner = { text: WEAPONS[d.item].name, sub: 'ATTACK ' + WEAPONS[d.item].atk, t: 0, icon: 'icon_' + d.item }; storeSave(); }
    }
    if (d.type !== 'weapon' && d.t > 600) d.dead = true;
  }
  G.drops = G.drops.filter((d) => !d.dead);
}

// ---- zombies
function spawnZombie(zone) {
  const p = G.player, side = Math.random() < 0.62 ? p.face : -p.face;
  for (let tries = 0; tries < 6; tries++) {
    const x = clamp(p.x + side * rnd(46, 150) * (tries > 2 ? -1 : 1), zone.x0 + 12, zone.x1 - 12), y = floorAt(x, zone.y - 20, zone.y + 20, false);
    if (y === null || Math.abs(x - p.x) < 40 || x < G.cam.x - 20 || x > G.cam.x + G.vw + 20) continue;
    if (G.enemies.some((e) => Math.abs(e.x - x) < 22)) continue;
    const kind = pickOf(zone.kinds), st = ZOMBIES[kind];
    G.enemies.push({ kind, zone, x, y, vx: 0, face: x < p.x ? 1 : -1, hp: st.hp, state: 'rise', at: 0, flash: 0, cd: irnd(20, 60), stagger: 0 });
    spawnFx('mound', x, y + 1, { front: true }); sfx('rise'); return true;
  }
  return false;
}
function hitZombie(z, a, p) {
  const crit = Math.random() * 100 < G.save.lck * 1.5, dmg = Math.max(1, Math.round((atkPower() + irnd(0, 2)) * (crit ? 2 : 1))), dir = Math.sign(z.x - p.x) || p.face, hy = clamp(p.y - 30, z.y - 58, z.y - 10);
  z.hp -= dmg; z.flash = 5; a.hits.add(z);
  number(z.x, z.y - 62, dmg, crit ? '#ffd84a' : '#ffffff', crit); spawnFx('spark', z.x - dir * 4, hy); spawnFx('burst', z.x, hy, { flip: dir < 0 });
  blood(z.x, hy, a.cls === 'heavy' ? 22 : 12, dir, a.cls === 'heavy' ? 1.4 : 1); if (Math.random() < 0.5) stain(z.x + dir * rnd(4, 18), z.y);
  G.freeze = Math.max(G.freeze, a.cls === 'heavy' ? 6 : 3); G.shake = Math.max(G.shake, a.cls === 'heavy' ? 5 : 2);
  if (z.hp <= 0) { z.dead = true; z.zone.alive--; G.save.kills++; gore(z, a.cls, dir); gainXp(ZOMBIES[z.kind].xp); const g = ZOMBIES[z.kind].gold; if (Math.random() < 0.7) for (let i = 0; i < irnd(1, 3); i++) drop('coin', z.x, z.y - 24, { v: irnd(g[0], g[1]) }); if (Math.random() < 0.06) drop('vial', z.x, z.y - 24); }
  else { sfx(a.cls === 'heavy' ? 'squelch' : 'hit'); if (z.state !== 'rise') { z.state = 'hurt'; z.at = 0; } z.vx = dir * (a.cls === 'heavy' ? 2.6 : 1.4); }
}
function updateZombies() {
  const p = G.player, K = ART.atlases.zombie.kinds, ab = attackBox(p), pb = hbox(p);
  for (const zone of G.room.zones) {
    const inside = p.x > zone.x0 - 30 && p.x < zone.x1 + 30 && Math.abs(p.y - zone.y) < 70;
    if (inside && zone.alive < zone.max && --zone.timer <= 0) { if (spawnZombie(zone)) { zone.alive++; zone.timer = zone.every * rnd(0.6, 1.2); } else zone.timer = 30; }
  }
  for (const z of G.enemies) {
    const st = ZOMBIES[z.kind], A = K[z.kind]; z.at++; if (z.flash > 0) z.flash--;
    const box = [z.x - 7, z.y - 54, 14, 54];
    if (ab && !p.atk.hits.has(z) && !(z.state === 'rise' && z.at < 24) && overlap(ab, box)) { hitZombie(z, p.atk, p); if (z.dead) continue; }
    if (z.state === 'rise') { if (z.at >= animLen(A.rise)) { z.state = 'walk'; z.at = 0; } }
    else if (z.state === 'hurt') { z.x += z.vx; z.vx *= 0.82; if (wallAt(z.x, z.y, 6, 40)) z.x -= z.vx; if (z.at >= 14) { z.state = 'walk'; z.at = 0; } }
    else if (z.state === 'attack') { const [i] = animAt(A.attack, z.at); if (i === 1 || i === 2) { const nx = z.x + z.face * 1.5; if (!wallAt(nx, z.y, 6, 40) && floorAt(nx + z.face * 6, z.y - 8, z.y + 8) !== null) z.x = nx; } if (z.at >= animLen(A.attack)) { z.state = 'walk'; z.at = 0; z.cd = irnd(50, 110); } }
    else {
      const dx = p.x - z.x; if (Math.abs(dx) > 10) z.face = Math.sign(dx);
      const nx = z.x + z.face * st.speed, ahead = floorAt(nx + z.face * 8, z.y - 10, z.y + 12, false);
      if (!wallAt(nx, z.y, 6, 40) && ahead !== null && nx > z.zone.x0 - 40 && nx < z.zone.x1 + 40) { z.x = nx; const f = floorAt(z.x, z.y - 10, z.y + 12, false); if (f !== null) z.y = f; }
      if (z.cd > 0) z.cd--; if (Math.abs(dx) < 44 && Math.abs(p.y - z.y) < 30 && z.cd <= 0) { z.state = 'attack'; z.at = 0; sfx('groan'); }
      if (z.at % 240 === 120 && Math.random() < 0.5) sfx('groan');
      if (Math.abs(dx) > 420) { z.dead = true; z.zone.alive--; }
    }
    if (z.state !== 'rise' && overlap(pb, [z.x - 6 + (z.state === 'attack' ? z.face * 8 : 0), z.y - 50, 12 + (z.state === 'attack' ? 8 : 0), 50])) hurtPlayer(st.atk, z.x);
  }
  G.enemies = G.enemies.filter((z) => !z.dead);
}
export function updateEnemies() { updateProps(); updateZombies(); }

export function drawProps(ctx, cx, cy) {
  const P = ART.atlases.props.anims;
  for (const e of G.ents) {
    const x = e.x - cx, y = e.y - cy; if (x < -40 || x > G.vw + 40) continue;
    if (e.type === 'candle') { if (e.broken) continue; draw(ctx, 'props', 'candlestand', x, y); draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, e.t)[0]], x, y - 29); }
    else if (e.type === 'brazier') { draw(ctx, 'props', 'brazier', x, y); draw(ctx, 'props', P.fire.frames[animAt({ ...P.fire, loop: true }, e.t)[0]], x, y - 27); }
    else if (e.type === 'chest') draw(ctx, 'props', e.open ? 'chest_1' : 'chest_0', x, y);
    else if (e.type === 'seal') draw(ctx, 'props', 'seal', x, y);
  }
  for (const l of G.lights) if (l.flame) draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, G.tick + l.x)[0]], l.x - cx, l.y - cy + 8);
}
export function drawEnemies(ctx, cx, cy) {
  const K = ART.atlases.zombie.kinds;
  for (const z of G.enemies) { const an = K[z.kind][z.state === 'walk' ? 'walk' : z.state], [i] = animAt(an, z.at); draw(ctx, 'zombie', an.frames[i], z.x - cx, z.y - cy, z.face < 0, z.flash ? '#ffffff' : null); }
}
export function drawDrops(ctx, cx, cy) {
  const P = ART.atlases.props.anims;
  for (const d of G.drops) { const x = d.x - cx, y = d.y - cy; if (d.t > 480 && d.type !== 'weapon' && (d.t >> 2) & 1) continue;
    if (d.type === 'coin') draw(ctx, 'props', P.coin.frames[animAt({ ...P.coin, loop: true }, d.t)[0]], x, y);
    else if (d.type === 'vial') draw(ctx, 'props', 'vial', x, y);
    else if (d.type === 'weapon') { const bob = d.rest ? Math.round(Math.sin(d.t * 0.08) * 2) - 6 : 0; if (d.rest && (d.t >> 3) % 4 === 0) spawnFx('spark', d.x + rnd(-8, 8), d.y - 10 + rnd(-8, 4)); draw(ctx, 'props', 'icon_' + d.item, x - 8, y + bob); } }
}
export const liveLights = () => G.lights.filter((l) => !(l.ent && l.ent.broken));
