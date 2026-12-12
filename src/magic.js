// Everything he owns that is not a blade in his hand: what his gear gives him, the spell he has ready, the familiar
// at his shoulder, things that fly (boomerangs, pistol balls, bolts), and the loot the dead let fall.
import { G, WEAPONS, rnd, irnd, clamp, overlap, pickOf, storeSave } from './state.js';
import { SPELLS, FAMILIARS, SLOTS, ITEM, ALL_IDS, ownList, kindOf } from './gear.js';
import { ART, draw, animAt } from './assets.js';
import { floorAt, wallAt, solid } from './world.js';
import { spawnFx, number } from './fx.js';
import { sfx } from './audio.js';
import { smite, foes, foeBox } from './enemies.js';

// ---- what he is wearing adds up
const WORN = ['armour', 'cloak', 'boots', 'ring1', 'ring2', 'fam'];
export const gift = (k) => { const s = G.save; let n = 0; if (!s || !s.eq) return 0; for (const slot of WORN) { const it = ITEM(s.eq[slot]); if (it && typeof it[k] === 'number') n += it[k]; } return n; };
export const stat = (k) => (G.save[k] || 0) + gift(k);
export const defence = () => Math.floor(stat('con') / 3) + gift('def') + (G.buffs.ward ? G.buffs.ward.pow : 0);
export const spellPower = (sp) => sp.pow + Math.floor(stat('int') * 0.8);
export const iconOf = (id) => (FAMILIARS[id] ? ['fam', 'icon_' + id] : ART.atlases.props.frames['icon_' + id] ? ['props', 'icon_' + id] : ['gear', 'icon_' + id]);
export const owns = (id) => G.save[ownList(id)].includes(id);
const SUB = { weapon: 'A WEAPON', armour: 'ARMOUR', cloak: 'A CLOAK', boots: 'BOOTS', ring: 'A RING', spell: 'A SPELL', fam: 'A FAMILIAR' };
// take something into his keeping; an empty place on him is filled at once
export function grant(id, quiet = false) {
  const s = G.save, k = kindOf(id); if (!k || owns(id)) return false;
  s[ownList(id)].push(id);
  if (k === 'weapon') { if (WEAPONS[id].atk > WEAPONS[s.equip].atk && WEAPONS[id].cls === WEAPONS[s.equip].cls) s.equip = id; }
  else if (k === 'ring') { if (!s.eq.ring1) s.eq.ring1 = id; else if (!s.eq.ring2) s.eq.ring2 = id; }
  else if (!s.eq[k]) { s.eq[k] = id; if (k === 'fam') G.fam = null; }
  if (!quiet) { sfx('get'); G.banner = { text: ITEM(id).name, sub: SUB[k], t: 0, gold: k === 'spell' || k === 'fam' }; storeSave(); }
  return true;
}
// put something on (or, with null, take it off); a ring cannot sit on both hands
export function equip(slot, id) {
  const s = G.save;
  if (slot === 'weapon') { if (id) s.equip = id; return; }
  if (id && (slot === 'ring1' || slot === 'ring2')) { const other = slot === 'ring1' ? 'ring2' : 'ring1'; if (s.eq[other] === id) s.eq[other] = s.eq[slot]; }
  s.eq[slot] = id || null; if (slot === 'fam') G.fam = null;
}
export const wornIn = (slot) => (slot === 'weapon' ? G.save.equip : G.save.eq[slot]);
// what the dead carry: now and then, something he does not have yet
export function loot(z) {
  const s = G.save, chance = 0.14 + stat('lck') * 0.004; if (Math.random() > chance) return null;
  const pool = ALL_IDS.filter((id) => !owns(id) && !G.drops.some((d) => d.item === id) && !CHESTED.has(id)); return pool.length ? pickOf(pool) : null;
}
const CHESTED = new Set();
export const reserve = (id) => CHESTED.add(id);            // things that wait in chests are never dropped

// ---- things in flight
// shot: { x, y, vx, vy, t, life, dmg, hits, art: [atlas, base, n, dur] , ... }
const shoot = (o) => { const sh = { t: 0, life: 80, hits: new Set(), r: 5, ...o }; G.shots.push(sh); return sh; };
const fxArt = (shape, el) => { const m = ART.atlases.gear.fx[shape]; return ['gear', `fx_${shape}_${el}_`, m.n, m.dur]; };
const puff = (shape, el, x, y, o = {}) => G.mfx.push({ art: fxArt(shape, el), x, y, t: 0, flip: !!o.flip, follow: !!o.follow, loop: o.loop || 0, hit: o.hit || null });
const hurtFoe = (z, sh, fromX) => smite(z, sh.dmg, fromX, sh.y, { hits: sh.hits, cls: sh.cls || 'stab', slow: sh.slow, push: sh.push, stun: sh.stun, heavy: sh.heavy, onKill: sh.leech ? () => heal(sh.leech) : null });
function heal(n) { const s = G.save; if (n <= 0 || s.hp >= s.hpMax || G.player.dead) return; const v = Math.min(n, s.hpMax - s.hp); s.hp += v; number(G.player.x, G.player.y - 60, '+' + v, '#7fe08a'); }

// the weapon classes that do not strike with the hand: called by the player on the frame the thing leaves it
export function loose(p, a) {
  const w = WEAPONS[a.id], dmg = w.atk + Math.floor(stat('str') * (a.cls === 'shoot' ? 0.2 : 0.5)), y = p.y - (a.stance === 'crouch' ? 26 : 40);
  if (a.cls === 'throw') { shoot({ kind: 'boom', id: a.id, x: p.x + p.face * 14, y, vx: p.face * 4.6, vy: 0, face: p.face, dmg, life: 150, out: 34, cls: 'slash', art: ['gear', `boom_${a.id}_`, 4, 3], spin: true }); sfx('swing'); }
  else { shoot({ kind: 'ball', x: p.x + p.face * 22, y: y - 1, vx: p.face * 9, vy: 0, face: p.face, dmg, life: 50, cls: 'stab', art: ['gear', 'bullet_', 1, 9], once: true }); G.mfx.push({ art: ['gear', 'muzzle_', 2, 3], x: p.x + p.face * 22, y: y - 1, t: 0, flip: p.face < 0 }); sfx('shot'); G.shake = Math.max(G.shake, 2); p.vx = -p.face * 0.8; }
}
export const boomOut = () => G.shots.some((s) => s.kind === 'boom');

// ---- spells
export function cast(p) {
  const s = G.save, id = s.eq.spell, sp = SPELLS[id]; if (!sp || G.castCd > 0 || p.dead) return false;
  if (s.mp < sp.mp) { sfx('deny'); G.castCd = 12; return false; }
  s.mp -= sp.mp; G.castCd = sp.kind === 'bolt' ? 18 : 30; p.castT = 16; sfx(sp.kind === 'mend' || sp.kind === 'ward' || sp.kind === 'haste' ? 'vial' : 'cast');
  const f = p.face, dmg = spellPower(sp), hy = p.y - (p.state === 'crouch' ? 24 : 38), base = { dmg, el: sp.el, slow: sp.slow, push: sp.push, leech: sp.leech, face: f }, floor = floorAt(p.x, p.y - 8, p.y + 200, true) ?? p.y;
  if (sp.kind === 'bolt') shoot({ ...base, x: p.x + f * 16, y: hy, vx: f * (sp.heavy ? 3.4 : 4.6), vy: sp.heavy ? -1.6 : 0, grav: sp.heavy ? 0.09 : 0, heavy: sp.heavy, once: true, art: fxArt('bolt', sp.el), life: 90 });
  else if (sp.kind === 'orb') shoot({ ...base, x: p.x + f * 14, y: hy - 6, vx: f * 1.8, vy: -0.4, seek: 0.09, sp: 1.9, once: true, art: fxArt('orb', sp.el), life: 240, r: 6 });
  else if (sp.kind === 'lance') shoot({ ...base, x: p.x + f * 20, y: hy, vx: f * 7.5, vy: 0, art: fxArt('lance', sp.el), life: 44, r: 4, long: 14, chain: id === 'bellchain' });
  else if (sp.kind === 'wave') shoot({ ...base, x: p.x + f * 16, y: floor, vx: f * 3.2, vy: 0, ground: true, art: fxArt('wave', sp.el), life: 64, r: 9, tall: 18 });
  else if (sp.kind === 'rain') for (let i = 0; i < 8; i++) shoot({ ...base, x: p.x + f * (26 + i * 14 + rnd(-5, 5)), y: G.cam.y - 10 - i * 26 - rnd(0, 20), vx: f * 0.5, vy: 4.4, once: true, fall: true, art: fxArt('drop', sp.el), life: 160, r: 4 });
  else if (sp.kind === 'pillar') { const z = nearest(p.x + f * 40, p.y, 170, f), x = z ? z.x : p.x + f * 64, fy = floorAt(x, p.y - 40, p.y + 60, true) ?? p.y; puff('pillar', sp.el, x, fy, { hit: { ...base, at: 1, box: [-11, -60, 22, 60], hits: new Set(), heavy: true } }); }
  else if (sp.kind === 'nova') puff('nova', sp.el, p.x, p.y - 30, { follow: true, hit: { ...base, at: 1, box: [-44, -44, 88, 88], hits: new Set(), push: sp.push || (id === 'thunderring' ? 5 : 2) } });
  else if (sp.kind === 'mend') { heal(dmg); puff('aura', sp.el, p.x, p.y, { follow: true }); }
  else if (sp.kind === 'ward') { G.buffs.ward = { t: sp.time, pow: sp.pow, thorns: sp.thorns || 0, el: sp.el }; puff('aura', sp.el, p.x, p.y, { follow: true }); }
  else if (sp.kind === 'haste') { G.buffs.haste = { t: sp.time, pow: sp.pow, el: sp.el }; puff('aura', sp.el, p.x, p.y, { follow: true }); }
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
    else if (sh.kind !== 'boom' && solid(sh.x, sh.y)) { sh.dead = true; if (sh.el) puff('burst', sh.el, sh.x - sh.vx, sh.y); else spawnFx('spark', sh.x - sh.vx, sh.y); continue; }
    const box = sh.ground ? [sh.x - sh.r, sh.y - sh.tall, sh.r * 2, sh.tall] : [sh.x - sh.r - (sh.long || 0), sh.y - sh.r, sh.r * 2 + (sh.long || 0) * 2, sh.r * 2];
    for (const z of foes()) { if (sh.hits.has(z) || !overlap(box, foeBox(z))) continue;
      if (hurtFoe(z, sh, sh.x - sh.vx * 4)) { if (sh.el) puff('burst', sh.el, z.x, sh.ground ? z.y - 14 : sh.y); if (sh.chain) { const n = foes().find((o) => o !== z && !sh.hits.has(o) && Math.abs(o.x - z.x) < 90); if (n) { sh.x = z.x; sh.vx = Math.sign(n.x - z.x) * 7.5; sh.life += 10; } } if (sh.once) { sh.dead = true; break; } } }
    if (sh.t > sh.life || sh.x < G.cam.x - 80 || sh.x > G.cam.x + G.ww + 80) sh.dead = true;
  }
  G.shots = G.shots.filter((s) => !s.dead);
  for (const f of G.mfx) { f.t++; if (f.follow) { f.x = p.x; f.y = f.art[1].includes('nova') ? p.y - 30 : p.y; }
    if (f.hit && animAt({ frames: { length: f.art[2] }, dur: f.art[3] }, f.t)[0] >= f.hit.at) { const h = f.hit, box = [f.x + h.box[0], f.y + h.box[1], h.box[2], h.box[3]]; for (const z of foes()) if (!h.hits.has(z) && overlap(box, foeBox(z))) hurtFoe(z, { ...h, y: z.y - 30 }, f.follow ? p.x : f.x - h.face * 6); }
    if (f.t >= f.art[2] * f.art[3]) f.dead = true; }
  G.mfx = G.mfx.filter((f) => !f.dead);
}

// ---- the familiar
function summon() { const p = G.player, id = G.save.eq.fam, F = FAMILIARS[id]; if (!F) { G.fam = null; return; } G.fam = { id, x: p.x - p.face * 16, y: F.kind === 'ground' ? p.y : p.y - 52, vx: 0, vy: 0, face: p.face, t: 0, cd: 60, state: 'follow', target: null }; puffSpark(G.fam.x, G.fam.y - (F.kind === 'ground' ? 8 : 0)); }
const puffSpark = (x, y) => { for (let i = 0; i < 4; i++) spawnFx('spark', x + rnd(-6, 6), y + rnd(-6, 6)); };
function updateFam() {
  const p = G.player, s = G.save; if (!s.eq.fam) { G.fam = null; return; } if (!G.fam || G.fam.id !== s.eq.fam) summon();
  const m = G.fam, F = FAMILIARS[m.id]; m.t++; if (m.cd > 0) m.cd--; if (p.dead) return;
  const hit = (z) => smite(z, F.pow + Math.floor(stat('int') * 0.3), m.x, m.y + (F.kind === 'ground' ? -10 : 20), { soft: true, slow: F.slow, cls: m.id === 'sword' || m.id === 'scythe' ? 'slash' : 'stab' });
  if (F.kind === 'ground') {
    const tx = p.x - p.face * 20, z = nearest(m.x, m.y, 90), goal = z && Math.abs(z.y - p.y) < 40 ? z.x - Math.sign(z.x - m.x) * 12 : tx, dx = goal - m.x;
    if (Math.abs(p.x - m.x) > 190 || Math.abs(p.y - m.y) > 110) { m.x = tx; m.y = p.y; puffSpark(m.x, m.y - 8); }
    m.vx = Math.abs(dx) > 3 ? clamp(dx * 0.2, -2.5, 2.5) : 0; if (Math.abs(m.vx) > 0.2) m.face = Math.sign(m.vx); m.moving = Math.abs(m.vx) > 0.3;
    if (!wallAt(m.x + m.vx, m.y, 4, 10)) m.x += m.vx;
    const f = floorAt(m.x, m.y - 14, m.y + 8, true); if (f !== null) { m.y = f; m.vy = 0; } else { m.vy = Math.min(6, m.vy + 0.3); m.y += m.vy; if (m.y > G.rh + 40) { m.x = tx; m.y = p.y; } }
    if (z && m.cd <= 0 && Math.abs(z.x - m.x) < 20 && Math.abs(z.y - m.y) < 30) { m.face = Math.sign(z.x - m.x) || m.face; if (hit(z)) m.cd = F.cd; }
    return;
  }
  // fliers and floaters keep station over his shoulder, bobbing
  const hx = p.x - p.face * 22, hy = p.y - 70 + Math.sin(m.t * 0.07) * 3;
  if (m.state === 'dive') {
    const z = m.target; if (!z || z.dead || z.state === 'death' || m.t - m.t0 > 70) { m.state = 'follow'; }
    else { const dx = z.x - m.x, dy = z.y - 30 - m.y, d = Math.hypot(dx, dy) || 1; m.x += (dx / d) * 4.2; m.y += (dy / d) * 4.2; m.face = Math.sign(dx) || m.face; if (d < 10) { hit(z); m.state = 'follow'; m.cd = F.cd; } }
  } else {
    const dx = hx - m.x, dy = hy - m.y; m.x += clamp(dx * 0.12, -4.5, 4.5); m.y += clamp(dy * 0.12, -4.5, 4.5); if (Math.abs(dx) > 220) { m.x = hx; m.y = hy; } if (Math.abs(dx) > 6) m.face = Math.sign(dx); else m.face = p.face;
    if (m.cd <= 0) {
      if (F.kind === 'strike') { const z = nearest(m.x, m.y + 30, 120); if (z) { m.state = 'dive'; m.target = z; m.t0 = m.t; } }
      else if (F.kind === 'shoot') { const z = nearest(m.x, m.y + 30, 170); if (z) { const dx2 = z.x - m.x, dy2 = z.y - 30 - m.y, d = Math.hypot(dx2, dy2) || 1; m.face = Math.sign(dx2) || m.face; shoot({ x: m.x + m.face * 6, y: m.y, vx: (dx2 / d) * 3.6, vy: (dy2 / d) * 3.6, dmg: F.pow + Math.floor(stat('int') * 0.3), el: F.el, once: true, art: fxArt('orb', F.el), life: 90, r: 4, soft: true }); m.cd = F.cd; sfx('tick'); } }
      else if (F.mend) { if (s.hp < s.hpMax) { heal(F.mend); puffSpark(p.x, p.y - 40); } m.cd = F.cd; }
      else if (F.stun) { const near = foes().filter((z) => Math.hypot(z.x - p.x, z.y - p.y) < 130); if (near.length) { for (const z of near) z.stun = F.stun; sfx('level'); puff('nova', 'holy', m.x, m.y); m.cd = F.cd; } else m.cd = 30; }
    }
  }
}

// ---- once a tick, and once a room
export function resetMagic() { G.shots = []; G.mfx = []; G.fam = null; G.castCd = 0; G.buffs = G.buffs || {}; }
let mpAcc = 0, hpAcc = 0;
export function updateMagic() {
  const s = G.save; if (G.castCd > 0) G.castCd--;
  for (const k of Object.keys(G.buffs)) if (--G.buffs[k].t <= 0) delete G.buffs[k];
  mpAcc += (3 + gift('regen')) / 600; if (mpAcc >= 1) { mpAcc -= 1; if (s.mp < s.mpMax && !G.player.dead) s.mp++; }
  hpAcc += gift('mend') / 600; if (hpAcc >= 1) { hpAcc -= 1; heal(1); }
  updateShots(); updateFam();
}
// whoever struck him pays for it, if he is wearing thorns
export function thorns(fromX) { const n = gift('thorns') + (G.buffs.ward ? G.buffs.ward.thorns : 0); if (!n) return; const z = foes().filter((o) => Math.abs(o.x - fromX) < 30)[0]; if (z) smite(z, n, G.player.x, z.y - 30, { soft: true }); }
export const onKill = () => { const l = gift('leech'); if (l) heal(l); };

export function drawMagic(ctx, cx, cy) {
  const p = G.player, m = G.fam;
  if (m && ART.atlases.fam) { const meta = ART.atlases.fam.fams[m.id], F = FAMILIARS[m.id], still = F.kind === 'ground' && !m.moving, i = still ? 0 : Math.floor(m.t / meta.dur) % meta.n; draw(ctx, 'fam', `${m.id}_${i}`, m.x - cx, m.y - cy, m.face < 0); }
  for (const sh of G.shots) { const [at, base, n, dur] = sh.art, i = Math.floor(sh.t / dur) % n; draw(ctx, at, base + i, sh.x - cx, sh.y - cy, (sh.face || Math.sign(sh.vx)) < 0); }
  for (const f of G.mfx) { const [at, base, n, dur] = f.art, i = Math.min(n - 1, Math.floor(f.t / dur)); draw(ctx, at, base + i, f.x - cx, f.y - cy, f.flip); }
  // a ward or a following wind shows as a turn of the aura every so often
  for (const k of ['ward', 'haste']) { const b = G.buffs[k]; if (b && b.t % 90 < 18 && !p.dead) draw(ctx, 'gear', `fx_aura_${b.el}_${Math.min(2, Math.floor((b.t % 90) / 6))}`, p.x - cx, p.y - cy); }
}
export { SLOTS };
