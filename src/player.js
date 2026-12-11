// The hero: movement in the Symphony manner (instant turn, held jumps, a backdash, attacks that plant the feet on
// the ground and ride the jump in the air), the simulated scarf, afterimages, and the RPG sheet.
import { ART, draw, animAt, animLen } from './assets.js';
import { G, WEAPONS, xpFor, clamp, rnd, irnd, storeSave } from './state.js';
import { held, pressed } from './input.js';
import { floorAt, wallAt, solid, tile } from './world.js';
import { T, TILE } from './rooms.js';
import { spawnFx, number, blood } from './fx.js';
import { sfx } from './audio.js';

const RUN = 1.85, JUMP = 5.5, GRAV = 0.215, FALL_MAX = 6.4, HW = 6, HT = 54, HT_CROUCH = 34;
const SCARF = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'];

export function makePlayer(x, y) {
  const p = { x, y, vx: 0, vy: 0, face: 1, onGround: true, state: 'idle', anim: 'idle', at: 0, inv: 0, atk: null, dashT: 0, dashCd: 0, coyote: 0, jumpBuf: 0, dropT: 0, safe: [x, y], dead: 0, trail: [], scarf: [], scarf2: [], flash: 0 };
  for (let i = 0; i < 9; i++) p.scarf.push({ x: x - i * 3, y: y - 50, px: x - i * 3, py: y - 50 });
  for (let i = 0; i < 6; i++) p.scarf2.push({ x: x - i * 3, y: y - 50, px: x - i * 3, py: y - 50 });
  return p;
}
export const hbox = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? HT_CROUCH : HT; return [p.x - HW, p.y - h, HW * 2, h]; };
export const atkPower = () => { const s = G.save; return WEAPONS[s.equip].atk + Math.floor(s.str * 0.6); };
const setAnim = (p, name) => { if (p.anim !== name) { p.anim = name; p.at = 0; } };

export function gainXp(n) {
  const s = G.save; s.xp += n;
  while (s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); s.lvl++; s.hpMax += 7; s.mpMax += 2; s.str += 1; if (s.lvl % 2 === 0) s.con += 1; if (s.lvl % 3 === 0) s.lck += 1; s.hp = s.hpMax; s.mp = s.mpMax; G.banner = { text: 'LEVEL UP', sub: 'LEVEL ' + s.lvl, t: 0, gold: true }; sfx('level'); const p = G.player; for (let i = 0; i < 10; i++) spawnFx('spark', p.x + rnd(-16, 16), p.y - rnd(8, 60)); }
}
export function hurtPlayer(dmg, fromX) {
  const p = G.player, s = G.save; if (p.inv > 0 || p.dead) return;
  const d = Math.max(1, dmg - Math.floor(s.con / 3) + irnd(-1, 1)); s.hp = Math.max(0, s.hp - d);
  number(p.x, p.y - 58, d, '#ff5a5a'); blood(p.x, p.y - 34, 10, Math.sign(p.x - fromX)); sfx('hurt'); G.shake = Math.max(G.shake, 5); G.freeze = Math.max(G.freeze, 3);
  p.atk = null; p.state = 'hurt'; setAnim(p, 'hurt'); p.vx = Math.sign(p.x - fromX || -p.face) * 2.3; p.vy = -3.1; p.onGround = false; p.inv = 80; p.flash = 6; p.hurtT = 26;
  if (s.hp <= 0) { p.dead = 1; p.state = 'dead'; p.inv = 9999; sfx('die'); }
}

function startAttack(p) {
  const id = G.save.equip, w = ART.atlases.hero.weapons[id], stance = !p.onGround ? 'air' : held.down ? 'crouch' : 'stand';
  p.atk = { id, cls: w.cls, stance, name: `${w.cls}_${stance}`, t: 0, hits: new Set(), swung: false };
  p.state = 'attack'; setAnim(p, p.atk.name); if (p.onGround) p.vx = 0;
}
// world-space box of the blade on this tick, or null
export function attackBox(p) {
  const a = p.atk; if (!a) return null; const an = ART.atlases.hero.anims[a.name], [i] = animAt(an, a.t), w = ART.atlases.hero.weapons[a.id], h = w.hit[i]; if (!h) return null;
  const sh = an.sh[i], x0 = sh[0] + h[0], y0 = sh[1] + h[1];
  return p.face > 0 ? [p.x + x0, p.y + y0, h[2], h[3]] : [p.x - x0 - h[2], p.y + y0, h[2], h[3]];
}

function chain(nodes, ax, ay, seg, wind, t, phase) {
  nodes[0].x = ax; nodes[0].y = ay;
  for (let i = 1; i < nodes.length; i++) { const n = nodes[i], vx = (n.x - n.px) * 0.9, vy = (n.y - n.py) * 0.9; n.px = n.x; n.py = n.y; n.x += vx + wind[0] * 0.16 + Math.sin(t * 0.09 + i * 0.9 + phase) * 0.16; n.y += vy + 0.16 + wind[1] * 0.16 + Math.cos(t * 0.11 + i * 0.7 + phase) * 0.06; }
  for (let k = 0; k < 3; k++) for (let i = 1; i < nodes.length; i++) { const a = nodes[i - 1], b = nodes[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, f = (d - seg) / d; b.x -= dx * f; b.y -= dy * f; }
}

export function updatePlayer() {
  const p = G.player, s = G.save, A = ART.atlases.hero.anims;
  p.at++; if (p.inv > 0) p.inv--; if (p.flash > 0) p.flash--; if (p.dashCd > 0) p.dashCd--; if (p.dropT > 0) p.dropT--;
  if (p.dead) { p.dead++; setAnim(p, 'death'); p.vx *= 0.9; }
  const crouching = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch');
  let mv = (held.right ? 1 : 0) - (held.left ? 1 : 0);
  if (pressed.jump) p.jumpBuf = 7; else if (p.jumpBuf > 0) p.jumpBuf--;

  if (p.state === 'hurt') { if (--p.hurtT <= 0 && p.onGround) p.state = 'idle'; }
  else if (!p.dead) {
    // ---- attacks
    if (p.atk) {
      const a = p.atk, an = A[a.name]; a.t++;
      const [i] = animAt(an, a.t), w = ART.atlases.hero.weapons[a.id];
      if (!a.swung && w.hit[i]) { a.swung = true; sfx(a.cls === 'heavy' ? 'swingHeavy' : a.cls === 'slash' ? 'swing' : 'stab'); if (a.cls === 'thrust' && a.stance === 'stand') p.vx = p.face * 1.6; }
      if (a.stance !== 'air') { p.vx *= 0.8; mv = 0; }
      if (a.t >= animLen(an) || (a.stance === 'air' && p.onGround)) { p.atk = null; p.state = p.onGround ? (held.down ? 'crouch' : 'idle') : 'fall'; }
      else if (pressed.attack && a.t > animLen(an) * 0.62) startAttack(p); // the settle can be cut short
    } else if (pressed.attack && p.state !== 'dash') startAttack(p);
    // ---- backdash
    if (pressed.dash && p.onGround && !p.atk && p.dashCd <= 0 && p.state !== 'dash') { p.state = 'dash'; p.dashT = 0; p.vx = -p.face * 4.6; p.dashCd = 26; setAnim(p, 'dash'); sfx('dash'); spawnFx('dust', p.x, p.y, { front: false }); }
    if (p.state === 'dash') { p.dashT++; p.vx *= 0.9; mv = 0; if (p.dashT > 5 && p.dashT < 14 && p.dashT % 4 === 0) spawnFx('dust', p.x + p.face * 6, p.y, { front: false }); if (p.dashT >= 20 || !p.onGround) p.state = 'idle'; }
    // ---- walking, crouching, turning
    if (!p.atk && p.state !== 'dash') {
      if (p.onGround && held.down) { p.state = 'crouch'; p.vx = 0; if (mv) p.face = mv; }
      else { if (mv) p.face = mv; p.vx = mv * RUN; if (p.onGround) p.state = mv ? 'run' : 'idle'; }
    } else if (p.atk && p.atk.stance === 'air') { p.vx = mv * RUN; }
    // ---- jumping (a little grace after leaving a ledge, a little memory of an early press)
    if (p.onGround) p.coyote = 6; else if (p.coyote > 0) p.coyote--;
    if (p.jumpBuf > 0 && p.coyote > 0 && p.state !== 'dash' && !(p.atk && p.atk.stance !== 'air')) {
      if (held.down && tile(p.x, p.y + 1) === T.PLAT) { p.dropT = 12; p.y += 2; p.onGround = false; p.coyote = 0; }
      else { p.vy = -JUMP; p.onGround = false; p.coyote = 0; sfx('jump'); p.state = 'jump'; setAnim(p, 'jump'); }
      p.jumpBuf = 0;
    }
    if (!held.jump && p.vy < -1.6 && !p.onGround) p.vy = -1.6;
  }

  // ---- physics
  const h = crouching ? HT_CROUCH : HT;
  if (!p.onGround) p.vy = Math.min(FALL_MAX, p.vy + GRAV);
  let nx = p.x + p.vx; nx = clamp(nx, HW + 1, G.rw - HW - 1);
  if (!wallAt(nx, p.y, HW, h)) p.x = nx; else p.vx = 0;
  if (p.onGround) {
    const f = floorAt(p.x, p.y - 14, p.y + 10, p.dropT <= 0);
    if (f === null) { p.onGround = false; p.vy = 0; } else p.y = f;
  } else {
    const ny = p.y + p.vy;
    if (p.vy >= 0) { const f = floorAt(p.x, p.y - 1, ny + 0.5, p.dropT <= 0); if (f !== null) { p.y = f; if (p.vy > 3.2) { sfx('land'); spawnFx('dust', p.x, p.y, { front: false }); if (!p.atk && !p.dead && p.state !== 'hurt') { p.landT = 9; } } p.vy = 0; p.onGround = true; if (p.state === 'jump' || p.state === 'fall') p.state = 'idle'; } else p.y = ny; }
    else { if (solid(p.x - HW + 1, ny - h) || solid(p.x + HW - 1, ny - h)) p.vy = 0; else p.y = ny; }
    if (!p.onGround && !p.atk && p.state !== 'hurt' && !p.dead) p.state = p.vy < 0 ? 'jump' : 'fall';
  }
  if (p.onGround && tile(p.x, p.y + 2) === T.SOLID && !p.dead) p.safe = [p.x, p.y];
  if (p.y > G.rh + 60) { // into the ravine
    p.x = p.safe[0]; p.y = p.safe[1]; p.vx = p.vy = 0; p.onGround = true; p.inv = 0; G.fade = 1;
    hurtPlayer(12, p.x + p.face); p.vx = 0; p.vy = 0;
  }

  // ---- pick the animation
  if (p.landT > 0) p.landT--;
  if (!p.atk && !p.dead && p.state !== 'hurt' && p.state !== 'dash') {
    if (!p.onGround) setAnim(p, p.vy < -1.2 ? 'jump' : p.vy < 1.4 ? 'apex' : 'fall');
    else if (p.state === 'crouch') { if (p.anim !== 'crouch' && p.anim !== 'crouchIn') setAnim(p, 'crouchIn'); else if (p.anim === 'crouchIn' && p.at >= animLen(A.crouchIn)) setAnim(p, 'crouch'); }
    else if (p.state === 'run') { setAnim(p, 'run'); if (p.at % 16 === 5) sfx('thud0'); }
    else if (p.landT > 0) setAnim(p, 'land');
    else if (p.anim === 'run') setAnim(p, 'stop');
    else if (p.anim === 'stop' && p.at < animLen(A.stop)) { /* let the brake finish */ }
    else setAnim(p, 'idle');
  }
  // ---- afterimages and scarf
  const fast = p.state === 'dash' || (!p.onGround && Math.abs(p.vy) > 2.4) || (p.atk && p.atk.stance === 'air');
  if (G.tick % 3 === 0) { if (fast) p.trail.push({ x: p.x, y: p.y, face: p.face, key: curFrame(p), t: 0 }); }
  for (const t of p.trail) t.t++; p.trail = p.trail.filter((t) => t.t < 13);
  const an = A[p.anim], [fi] = animAt(an, p.atk ? p.atk.t : p.at), sc = an.sc[fi], ax = p.x + sc[0] * p.face, ay = p.y + sc[1];
  const wind = [-p.vx * 1.1 - p.face * 0.5, -p.vy * 0.6];
  chain(p.scarf, ax, ay, 3.2, wind, G.tick, 0); chain(p.scarf2, ax - p.face, ay + 1, 3, wind, G.tick, 2.1);
}
const curFrame = (p) => { const an = ART.atlases.hero.anims[p.anim], [i] = animAt(an, p.atk ? p.atk.t : p.at); return an.frames[i]; };

function drawScarf(ctx, nodes, cx, cy, tones) {
  // a dark edge first, then the cloth: lit on top of each fold, shaded beneath
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i + 1 < nodes.length; i++) {
    const a = nodes[i], b = nodes[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y))), w = i < nodes.length - 3 ? 3 : 2;
    for (let k = 0; k < n; k++) { const x = Math.round(a.x + ((b.x - a.x) * k) / n - cx), y = Math.round(a.y + ((b.y - a.y) * k) / n - cy);
      if (pass === 0) { ctx.fillStyle = '#140d1f'; ctx.fillRect(x - 1, y - 1, w + 1, w + 2); }
      else { ctx.fillStyle = tones[2 + ((i + (b.y < a.y ? 1 : 0)) % 2)]; ctx.fillRect(x, y, w - 1, w); ctx.fillStyle = tones[4 - (i % 3 === 0 ? 1 : 0)]; ctx.fillRect(x, y, w - 1, 1); ctx.fillStyle = tones[1]; ctx.fillRect(x, y + w - 1, w - 1, 1); } }
  }
}
export function drawPlayer(ctx, cx, cy) {
  const p = G.player, A = ART.atlases.hero, key = curFrame(p), flip = p.face < 0;
  for (const t of p.trail) { ctx.globalAlpha = 0.5 * (1 - t.t / 13); draw(ctx, 'hero', t.key, t.x - cx, t.y - cy, t.face < 0, t.t < 6 ? '#7a8cff' : '#5b3fb8'); } ctx.globalAlpha = 1;
  if (p.inv > 0 && p.inv < 9000 && !p.flash && (G.tick >> 1) & 1 && p.state !== 'hurt') return;
  drawScarf(ctx, p.scarf2, cx, cy, [SCARF[0], SCARF[0], SCARF[1], SCARF[2], SCARF[3]]);
  drawScarf(ctx, p.scarf, cx, cy, SCARF);
  draw(ctx, 'hero', key, p.x - cx, p.y - cy, flip, p.flash ? '#ffffff' : null);
  if (p.atk) { const an = A.anims[p.atk.name], [i] = animAt(an, p.atk.t), w = A.weapons[p.atk.id], sh = an.sh[i], sx = p.x + sh[0] * p.face - cx, sy = p.y + sh[1] - cy; if (w.trails[i]) draw(ctx, 'hero', w.trails[i], sx, sy, flip); draw(ctx, 'hero', w.frames[i], sx, sy, flip); }
}
