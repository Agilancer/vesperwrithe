// Effects: animated one-shots, blood (droplets, arterial jets, pools, wall splats, drips), severed pieces that
// tumble and come to rest, the weapon-keyed kill, damage numbers, light pools.
import { ART, draw, need, animAt, animLen } from './assets.js';
import { G, ZOMBIES, rnd, irnd, pickOf, clamp } from './state.js';
import { halo } from './woodair.js';
import { floorAt, solid, tile } from './world.js';
import { T } from './rooms.js';
import { text } from './font.js';
import { sfx } from './audio.js';

import { fluids } from './blood.js';
const colored = fluid => fluid && fluid !== 'blood';
export const spawnFx = (name, x, y, o = {}) => G.fx.push({ name, x, y, fluid: o.fluid, t: 0, flip: !!o.flip, vx: o.vx || 0, vy: o.vy || 0, front: o.front !== false });
// A number over a blow. Numbers thrown up at one place within a third of a second stand in a column (each nine pixels over
// the last, never on top of it), and the coloured ticks of an affliction or an echo run up one total instead of a pile.
export function number(x, y, n, color = '#ffffff', big = false) {
  const num = typeof n === 'number' || /^\d+$/.test(String(n));
  // Keep enemy damage at the contact point. Other words and personal
  // gains belong to the upper HUD, out of the action and clear of his face.
  const hud = !num || (color === '#ff5a5a' && Math.abs(x - G.player?.x) < 16);
  let top = y, hit = false;
  for (const q of G.nums) { if (q.hud !== hud || q.t >= 20 || Math.abs(q.x0 - x) > 18 || Math.abs(q.y0 - y) > 44) continue;
    if (num && q.num && !big && !q.big && q.color === color && color !== '#ffffff' && color !== '#ffd84a') { q.n = String(+q.n + +n); q.t = Math.min(q.t, 5); return; }
    hit = true; top = Math.min(top, q.y - (q.big ? 14 : 9)); }
  G.nums.push({ hud, x: hit ? x : x + rnd(-4, 4), x0: x, y0: y, y: hit ? top : y, n: String(n), num, color, big, t: 0 });
}

// ---- blood on the floor. Pools are flat and they grow: blood landing on a pool feeds it up through six sizes
// instead of stacking another sprite, and no stretch of floor takes more than a few, so the stone still shows.
const isFloor = (x, y) => { const t = tile(x, y + 1); return (t === T.SOLID || t === T.PLAT) && tile(x, y - 1) !== T.SOLID && Math.abs((floorAt(x, y - 3, y + 3) ?? 1e9) - y) < 0.5; };
function fitPool(d) {
  const P = ART.atlases.props.pools, w = P[d.n].w; let l = d.cx - (w >> 1), r = l + w - 1;
  const l0 = l, r0 = r; while (l < d.cx && !isFloor(l, d.y)) l++; while (r > d.cx && !isFloor(r, d.y)) r--;
  d.l = l; d.r = r; d.sl = l - l0; d.sr = r0 - r;
  // where a pool reaches an open edge it runs over and hangs there
  for (const [cutBy, ex] of [[d.sl, l - 1], [d.sr, r + 1]]) if (cutBy > 0 && !solid(ex, d.y + 2) && !solid(ex, d.y - 2) && !G.decals.some((o) => o.drip && o.fluid === d.fluid && o.y === d.y + 1 && Math.abs(o.x - ex) < 4)) G.decals.push({ drip: true, fluid: d.fluid, k: 'drip_' + irnd(0, ART.atlases.props.drips - 1), x: ex + (ex < d.cx ? 1 : -1), y: d.y + 1, flip: ex > d.cx, t: 0 });
}
function limitDecals() {
  if (G.decals.length > 110) G.decals.splice(0, G.decals.length - 110);
}
export function stain(x, y, feed = 1, fluid = 'blood') {
  x = Math.round(x); y = Math.round(y); if (!isFloor(x, y)) return;
  const P = ART.atlases.props.pools; let near = 0;
  for (const d of G.decals) { if (d.drip || d.y !== y) continue;
    if (d.fluid === fluid && x >= d.l - 3 && x <= d.r + 3) { d.q += feed; if (d.q >= 3 + d.n * 2 && d.n < P.length - 1) { d.q = 0; d.n++; d.cx = Math.round((d.cx * 2 + x) / 3); fitPool(d); limitDecals(); } return; }
    if (Math.abs(d.cx - x) < 64) near++; }
  if (near >= 2 && feed < 2) return; if (near >= 3) return;
  const d = { cx: x, y, fluid, n: feed > 2 ? 2 : feed > 1 ? 1 : 0, q: 0 }; fitPool(d); G.decals.push(d);
  limitDecals();
}
// wall splats only where there is a wall behind: indoors, or on the gatehouse at the end of the road
export function wallStain(x, y, dir = 1, fluid = 'blood') {
  if (G.room.theme === 'road' && x < 2304) return; if (solid(x, y)) return;
  if (G.room.panes && G.room.panes.some((p) => x > p[0] - 12 && x < p[2] + 12 && y > p[1] - 12 && y < p[3] + 12)) return;   // (glass: it runs off)
  x = Math.round(x); y = Math.round(y); if (G.wallDecals.some((d) => d.fluid === fluid && Math.abs(d.x - x) < 20 && Math.abs(d.y - y) < 16)) return;
  G.wallDecals.push({ fluid, k: 'wallsplat_' + irnd(0, ART.atlases.props.wallsplats - 1), x, y, flip: dir < 0 }); if (G.wallDecals.length > 40) G.wallDecals.shift();
}

// ---- blood in the air: teardrops that point along their own flight. s = length in px (3..5)
const drop = (x, y, vx, vy, s = 3, fluid = 'blood') => { G.parts.push({ x, y, vx, vy, s, fluid, life: irnd(50, 110), blood: true }); if (G.parts.length > 520) G.parts.splice(0, G.parts.length - 520); };
export function blood(x, y, n, dir = 0, force = 1, fluid = 'blood') {
  n = Math.max(2, Math.round(n * 0.55));
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + rnd(-1.2, 1.2) + dir * 0.75, s = rnd(1, 3.4) * force; drop(x + rnd(-2, 2), y + rnd(-3, 3), Math.cos(a) * s + dir * rnd(0.2, 1.4) * force, Math.sin(a) * s, pickOf([3, 3, 4, 4, 5]), fluid); }
}
// an arterial jet: a pulsing stream of heavy drops along one line, so it reads as a long streak hanging in the air
export function jet(x, y, ax, ay, pow = 3, life = 16, o = {}) {
  const jets = G.jets ||= [];
  jets.push({ x, y, ax, ay, pow, life, t: 0, ...o });
  if (jets.length > 48) jets.shift();
}
// 2 px motes that drift up and thin out (a draught going down)
export const motes = (x, y, n, colors) => { for (let i = 0; i < n; i++) G.parts.push({ x: x + rnd(-9, 9), y: y - rnd(0, 34), vx: rnd(-0.12, 0.12), vy: rnd(-0.55, -0.2), c: pickOf(colors), s: 2, life: irnd(22, 40), rise: true }); };
export const debris = (x, y, n, colors) => { for (let i = 0; i < n; i++) G.parts.push({ x, y, vx: rnd(-1.8, 1.8), vy: rnd(-3, -0.5), c: pickOf(colors), s: Math.random() < 0.4 ? 2 : 1, life: irnd(24, 50) }); };
// the impact: a white cut across the body along the blade's path and a short red burst off the far side
export function impact(x, y, cls, dir, big = false, fluid = 'blood') {
  spawnFx(cls === 'heavy' ? 'hit_heavy' : cls === 'thrust' ? 'hit_thrust' : cls === 'stab' ? 'hit_stab' : 'hit_slash', x, y, { flip: dir < 0 });
  spawnFx(big ? 'burst_big' : 'burst', x + dir * 3, y, { flip: dir < 0, fluid });
}

// ---- severed pieces
export function gib(kind, part, x, y, vx, vy) {
  const GB = ART.atlases.zombie.kinds[kind].gibs, def = typeof part === 'object' ? part : GB[part]; if (!def) return;
  toss(def, x, y, vx, vy, {big: !GB.chunks.includes(def)});
}
function toss(def, x, y, vx, vy, opts) {
  addGib({def, x, y, vx, vy, a:irnd(0,7), spin:Math.sign(vx)*rnd(.14,.3), t:0, rest:0, bounces:0, flip:Math.random()<.5, ...opts});
}
function addGib(g) {
  G.gibs.push(g);
  if (G.gibs.length > 70) { const i = G.gibs.findIndex((g) => g.rest); G.gibs.splice(i < 0 ? 0 : i, 1); }
}

// The common kill burst is independent of each family's own death clock.
// Use the struck box, including a boss's moving weak point or a low crawler.
export function scatter([left,top,w,h], dir, fluid = 'blood', boss = false) {
  const x = left+w/2, y = top+h*.48, power = boss ? 1.65 : h < 27 ? .8 : 1.12;
  const pieces = ART.atlases.carnage.chunks[fluid];
  const count = boss ? 14 : h < 27 ? 4 : 7;
  for (let i=0; i<count; i++) {
    const sign = i%3 ? dir : -dir;
    toss(pieces[i%4], x+rnd(-w,w)*.24, y+rnd(-h,h)*.19, sign*rnd(.45,3.3)*power, -rnd(1.5,4.3)*power,
      { atlas:'carnage', fluid, big:i === 3 });
  }
  blood(x,y,boss ? 58 : 29,dir,power,fluid);
  blood(x,y,12,-dir,power*.85,fluid);
  jet(x,y,dir*.75,-.7,4.3*power,17,{fluid});
  jet(x,y,-dir*.26,-.96,3.8*power,22,{fluid});
  if (boss) jet(x,y,-dir*.9,-.45,5,26,{fluid});
  wallStain(x+dir*rnd(8,22),y-7,dir,fluid);
  wallStain(x-dir*rnd(10,29),y+5,-dir,fluid);
  stain(x,top+h,4,fluid);
  spawnFx('burst_big',x,y,{flip:dir<0,fluid});
  sfx('gore');
}

// Load with the living actor. If a sheet is still in flight or has been
// evicted, the regular family animation and the full burst remain available.
export function prepareDeath(kind) {
  const page = ART.atlases.carnage?.pages[kind];
  if (page) need(page);
}
export function dismember(e, dir, fluid) {
  const atlas = ART.atlases.carnage.pages[e.kind];
  if (!atlas || e.boss || e.finish || e.hang || e.state === 'down' || (e.fam && e.fam.startsWith('redo_')) || !need(atlas)) return false;   // (a kind remade from scratch has no cut-in-two drawings of its own yet: the old ones are of its old look)
  const knight = e.fam === 'knights' || e.fam === 'ironguard' || e.fam === 'sworn' || e.kind.includes('knight');
  if (Math.random() >= (knight ? .38 : .18)) return false;
  const y = floorAt(e.x,e.y-3,e.y+3);
  if (y === null || Math.abs(y-e.y)>3) return false;
  const variant = pickOf(['waist','waist','clutch','sweep','pat']);
  const poses = ART.atlases[atlas].kinds[e.kind], an = poses[variant], waist = variant === 'waist';
  const [dx,dy] = an.wounds[0], x = e.x+e.face*dx, cut = y+dy;
  const [vx,vy] = {waist:[1.55,-2.8],clutch:[1.9,-4.8],sweep:[3.1,-2.4],pat:[.85,-5.5]}[variant];
  toss(waist ? poses.torso : poses.head,x,cut-(waist ? 15 : 8),dir*vx,vy,
    {atlas,fluid,big:true,flip:dir<0,tilt:true,radius:waist ? 11 : 6});
  G.fx.push({an,atlas,fluid,x:e.x,y,face:e.face,t:0,front:false,waist});
  blood(x,cut,18,dir,1.2,fluid);
  return true;
}

function fallingBody(f) {
  const i = animAt(f.an,f.t)[0], [dx,dy,ux,uy] = f.an.wounds[i];
  const x = f.x+dx*f.face, y = f.y+dy;
  if (i < f.an.frames.length-3) {
    const pressure = 1 - .48*f.t/animLen(f.an);
    const beat = .75+.25*Math.cos(f.t*.43);
    const speed = (f.waist ? 6.5 : 5.7)*pressure*beat;
    const vx = ux*f.face*speed+Math.sin(f.t*.23)*.43, vy = uy*speed;
    f.stream = {x,y,vx,vy};
    drop(x,y,vx+rnd(-.2,.2),vy,5,f.fluid);
    drop(x+rnd(-2,2),y,vx+rnd(-.75,.75),vy*rnd(.7,1.1),4,f.fluid);
    if (f.waist || f.t%3 === 0) drop(x,y,vx+rnd(-1.5,1.5),vy*.78,4,f.fluid);
  } else f.stream = null;
  if (f.t === animLen(f.an)-9) {
    sfx('thud'); stain(x,f.y,5,f.fluid);
    blood(x,f.y-4,16,f.face,.75,f.fluid);
  }
  if (f.t >= animLen(f.an)) {
    f.dead = true;
    addGib({atlas:f.atlas,fluid:f.fluid,def:{rest:f.an.frames.at(-1)},x:f.x,fy:f.y,rest:1,t:0,flip:f.face<0});
  }
}

// Paint the still-connected part of the jet behind the hands. The free
// drops above it continue along the same arc under gravity.
function drawStream(ctx,f,cx,cy) {
  const {x,y,vx,vy} = f.stream, ramp = fluids[f.fluid];
  const w = f.waist ? 5 : 3;
  for (let i=0;i<26;i++) {
    const t=i/6, width=w-Math.floor(i*w/29);
    const px=Math.round(x-cx+vx*t+.6*Math.sin(.5*f.t-t)), py=Math.round(y-cy+vy*t+.085*t*t);
    const left=px-(width>>1);
    ctx.fillStyle=ramp[2]; ctx.fillRect(left,py,width,2);
    ctx.fillStyle=ramp[(i+f.t*2)%13<3 ? 4 : 3]; ctx.fillRect(px,py,1,2);
  }
}

// A zombie is killed. how = the weapon class that did it; returns the death animation the body should play,
// or null when nothing is left standing to play one.
//   heavy, or any critical hit: cleaved apart along the swing line, everything flies
//   slash: takes the head or an arm; the body falls
//   thrust, stab: run through; the body stays whole, a spurt leaves by the far side, and it falls
export function gore(z, how, dir, o = {}) {
  const k = z.kind, st = ZOMBIES[k], GB = ART.atlases.zombie.kinds[k].gibs, cx = z.x, h = st.h, top = z.y - h, mid = z.y - h * 0.55, hy = o.hy ?? mid;
  const cleave = how === 'heavy' || o.crit, toss = (part, px, py, vx, vy) => gib(k, part, px, py, vx + rnd(-0.5, 0.5), vy + rnd(-0.6, 0.3));
  if (dismember(z,dir,'blood')) {
    scatter([cx-8,top,16,h],dir);
    return null;
  }
  sfx('gore');
  if (cleave) {
    G.shake = Math.max(G.shake, 9); G.freeze = Math.max(G.freeze, 8);
    spawnFx('hit_heavy', cx, mid, { flip: dir < 0 }); spawnFx('burst_big', cx + dir * 4, mid, { flip: dir < 0 }); spawnFx('burst', cx - dir * 2, mid - 6, { flip: dir > 0 });
    // the blade came down and through: the sprays follow it, forward and up off the top half, down off the cut
    jet(cx, mid, dir * 0.75, -0.66, 4.6, 20); jet(cx, mid - 4, dir * 0.96, -0.28, 5.2, 16); jet(cx, mid + 2, dir * 0.4, -0.92, 4.2, 22); jet(cx, mid, -dir * 0.5, -0.86, 3.2, 14);
    blood(cx, mid, 34, dir, 1.5);
    for (let i = 0; i < 4; i++) wallStain(cx + dir * rnd(4, 44), z.y - rnd(12, h + 16), dir);
    stain(cx, z.y, 3); stain(cx + dir * rnd(14, 26), z.y, 2);
    toss('torso', cx, mid - 4, dir * 2.1, -4.1); toss('head', cx + z.face * 3, top + 5, dir * 1.3, -5.4);
    toss('arm', cx + z.face * 5, mid - 6, dir * 3.2, -3.2); toss('arm', cx - z.face * 2, mid - 4, -dir * 1.5, -3.8);
    if (GB.haft) toss('haft', cx + z.face * 6, mid, dir * 1.2, -4.6);
    for (const c of GB.chunks) toss(c, cx + rnd(-5, 5), mid + rnd(-10, 6), dir * rnd(0.4, 3.4) + rnd(-1.2, 1.2), rnd(-5, -1.8));
    for (let i = 0; i < 3; i++) toss(pickOf(GB.chunks), cx + rnd(-5, 5), mid + rnd(-8, 8), rnd(-2.4, 2.4), rnd(-4.4, -1.5));
    if (Math.random() < 0.6) G.fx.push({ stump: true, kind: k, x: cx, y: z.y, face: z.face, t: 0, front: false });
    else { toss('leg', cx - 3, z.y - h * 0.3, -dir * 0.6 - 0.8, -2.8); toss('leg', cx + 3, z.y - h * 0.3, dir * 1.8, -3.4); }
    return null;
  }
  G.shake = Math.max(G.shake, 5); G.freeze = Math.max(G.freeze, 5);
  if (how === 'slash') {
    if (Math.random() < 0.62) { // the head comes off and the neck fountains as the body goes down
      toss('head', cx + z.face * 4, top + 6, dir * rnd(1.4, 2.6), -rnd(4, 5)); jet(cx + z.face * 4, top + 8, dir * 0.5, -0.87, 4.4, 14); jet(cx + z.face * 4, top + 8, dir * 0.9, -0.44, 3.6, 10);
      blood(cx + z.face * 4, top + 8, 16, dir, 1.2); toss(GB.chunks[3], cx, top + 10, dir * 1.6, -3); wallStain(cx + dir * rnd(8, 30), top + rnd(-6, 12), dir);
      z.spurt = { t: 64, pow: 3.6 }; return 'death_nohead';
    }
    toss('arm', cx + z.face * 5, mid - 6, dir * rnd(1.8, 3), -rnd(3.2, 4.4)); if (GB.haft) toss('haft', cx + z.face * 7, mid, dir * 1.4, -3.6);
    jet(cx + z.face * 2, mid - 8, dir * 0.86, -0.5, 4, 14); blood(cx, mid - 6, 14, dir, 1.2); toss(GB.chunks[1], cx, mid - 4, dir * 2.2, -2.6); wallStain(cx + dir * rnd(8, 30), mid - rnd(0, 16), dir);
    z.spurt = { t: 54, pow: 3 }; return 'death_noarm';
  }
  // run through: one long spurt out of the far side, level with the wound
  for (let i=0;i<4;i++) toss(GB.chunks[i],cx,hy,dir*rnd(.6,2.9),-rnd(1,4));
  jet(cx + dir * 3, hy, dir * 0.97, -0.24, how === 'thrust' ? 5 : 3.8, how === 'thrust' ? 16 : 11); jet(cx + dir * 3, hy, dir * 0.9, -0.44, 3.2, 9);
  blood(cx + dir * 3, hy, 9, dir, 1.2); wallStain(cx + dir * rnd(12, 34), hy + rnd(-6, 6), dir);
  z.spurt = { t: 34, pow: 2.2 }; return 'death';
}
// blood from a falling body: called each tick with the wound's place on the current death frame
export function spurt(z, s) {
  const w = z.spurt; if (!w || w.t-- <= 0 || !s) return; const beat = (w.t % 14) < 6 ? 1 : 0.35, x = z.x + s[0] * z.face, y = z.y + s[1];
  if (w.t % 2 === 0) drop(x, y, s[2] * z.face * w.pow * beat + rnd(-0.3, 0.3), s[3] * w.pow * beat + rnd(-0.3, 0.2) - 0.4, beat > 0.5 ? 5 : 3);
  if (w.t % 16 === 0 && floorAt(x, z.y - 4, z.y + 4) !== null) stain(x + rnd(-4, 4), z.y);
}

export function updateFx() {
  const K = ART.atlases.zombie.kinds;
  for (const f of G.fx) {
    f.t++; f.x += f.vx || 0; f.y += f.vy || 0;
    if (f.an) { fallingBody(f); continue; }
    if (f.stump) { // the legs stand a moment, the cut fountaining, then fold and stay where they fall
      const an = K[f.kind].stump, [i] = animAt(an, f.t), up = i < 4;
      if (up && f.t % 2 === 0) { const beat = (f.t % 12) < 6 ? 1 : 0.4; drop(f.x + rnd(-2, 2), f.y - ZOMBIES[f.kind].h * 0.5, rnd(-0.7, 0.7), -rnd(2.6, 4.2) * beat, 4); }
      if (f.t >= animLen(an)) { f.dead = true; sfx('thud'); stain(f.x - f.face * 6, f.y, 3); addGib({ def: { rest: an.frames[an.frames.length - 1] }, x: f.x, y: f.y, fy: f.y, rest: 1, flip: f.face < 0, big: true, t: 0 }); }
      continue;
    }
    const an = ART.atlases.props.anims[f.name]; if (!an || f.t >= animLen(an)) f.dead = true;
  }
  G.fx = G.fx.filter((f) => !f.dead);
  if (G.jets) { for (const j of G.jets) { j.t++; const k = 1 - (j.t / j.life) * 0.55, beat = (j.t % 8) < 5 ? 1 : 0.6, sp = j.pow * k * beat; drop(j.x, j.y, j.ax * sp + rnd(-0.12, 0.12), j.ay * sp + rnd(-0.12, 0.12), j.t < j.life * 0.6 ? 5 : 4, j.fluid); } G.jets = G.jets.filter((j) => j.t < j.life); }
  for (const p of G.parts) {
    p.vy += p.g !== undefined ? p.g : p.rise ? -0.012 : p.blood ? 0.17 : 0.2; p.x += p.vx; p.y += p.vy; p.life--;   // g: a mote's own weight (src/coatfx.js)
    if (p.blood) { if (solid(p.x, p.y)) { if (p.vy > 0) { const f = floorAt(p.x, p.y - 10, p.y + 4, true); if (f !== null && Math.random() < (p.s > 4 ? 0.6 : p.s > 3 ? 0.3 : 0.12)) stain(p.x, f, p.s > 4 ? 1 : 0.5, p.fluid); } p.life = 0; }
      else if (p.vy > 1 && tile(p.x, p.y) === T.PLAT && (p.y % 16) < p.vy + 1) { stain(p.x, Math.floor(p.y / 16) * 16, 0.5, p.fluid); p.life = 0; } }
    else if (p.vy > 0 && solid(p.x, p.y)) { if (p.soft) p.life = 0; else { p.vy *= -0.4; p.vx *= 0.6; p.y -= 2; } }
  }
  G.parts = G.parts.filter((p) => p.life > 0);
  for (const d of G.decals) if (d.drip && ++d.t < 420 && d.t % 70 === 30) drop(d.x, d.y + 8, 0, 0.4, 3, d.fluid);
  for (const g of G.gibs) {
    g.t++;
    if (!g.rest) {
      g.vy += 0.22; g.x += g.vx; g.y += g.vy; g.a += g.spin;
      if (g.big && g.t % 3 === 0 && g.bounces < 2) drop(g.x, g.y, g.vx * 0.3 + rnd(-0.3, 0.3), g.vy * 0.3 - rnd(0, 0.6), 3, g.fluid);
      if (solid(g.x + Math.sign(g.vx) * 5, g.y - 6)) { g.vx *= -0.5; g.x += g.vx * 2; if (g.big) wallStain(g.x - Math.sign(g.vx) * 6, g.y - 8, -Math.sign(g.vx), g.fluid); }
      const foot = g.y + (g.radius || 3);
      const fl = g.vy > 0 ? floorAt(g.x, foot - g.vy - 1, foot + 1) : null;
      if (fl !== null) { g.y = fl - (g.radius || 3);
        if (g.vy > 2 && g.bounces < 3) { g.vy *= -0.36; g.vx *= 0.6; g.spin *= 0.6; g.bounces++; if (g.big) { stain(g.x, fl, 1, g.fluid); if (g.bounces === 1) { sfx('thud'); spawnFx('burst', g.x, fl - 2, { flip: g.vx < 0, fluid: g.fluid }); } } }
        else { g.rest = 1; g.fy = fl; g.vx = g.vy = 0; stain(g.x, fl, g.big ? 2 : 1, g.fluid); } } // comes to rest: lies flat over a small pool
      if (g.y > G.rh + 40) g.rest = 9000;
    } else g.rest++;
  }
  G.gibs = G.gibs.filter((g) => g.rest < 720);
  for (const n of G.nums) n.t++; G.nums = G.nums.filter((n) => n.t < 46);
}

function splash(ctx, key, fluid, x, y, flip) {
  if (colored(fluid)) draw(ctx,'carnage',fluid+'_'+key,x,y,flip);
  else draw(ctx,'props',key,x,y,flip);
}
export function drawDecals(ctx, list, cx, cy) {
  for (const d of list) {
    if (list !== G.decals || d.drip) { if (d.x - cx < -40 || d.x - cx > G.ww + 40) continue; splash(ctx,d.k,d.fluid,d.x-cx,d.y-cy,d.flip); continue; }
    if (d.r - cx < -4 || d.l - cx > G.ww + 4) continue;
    // a pool, cropped to the floor it lies on
    const A = colored(d.fluid) ? ART.atlases.carnage : ART.atlases.props;
    const P = ART.atlases.props.pools[d.n], f = A.frames[colored(d.fluid) ? d.fluid+'_'+P.k : P.k], w = d.r - d.l + 1; if (w < 2) continue;
    const sx = f.x + f.ox + d.sl, lead = d.sl ? 0 : f.ox, tail = d.sr ? 0 : f.w - f.ox - P.w;
    ctx.drawImage(A.img, sx - lead, f.y, w + lead + tail, f.h, d.l - cx - lead, d.y - cy - 1, w + lead + tail, f.h);
  }
}
export function drawGibs(ctx, cx, cy) {
  for (const g of G.gibs) {
    if (g.rest > 630 && (g.rest >> 2) & 1) continue;
    const atlas = g.atlas || G.zatlas || 'zombie';
    if (g.rest) draw(ctx, atlas, g.def.rest, g.x - cx, g.fy - cy, g.flip);
    else {
      const n = g.def.frames.length;
      const i = g.tilt ? Math.min(n-1,Math.floor(g.t/6)) : ((Math.floor(g.a)%n)+n)%n;
      draw(ctx,atlas,g.def.frames[i],g.x-cx,g.y-cy,g.tilt && g.flip);
    }
  }
}
// one airborne drop: bright head, darker tail trailing back along its path, the head two pixels wide
function drawDrop(ctx, p, cx, cy) {
  const BLOOD = fluids[p.fluid] || fluids.blood, sp = Math.hypot(p.vx, p.vy) || 1, ux = p.vx / sp, uy = p.vy / sp, n = sp < 0.7 ? 2 : p.s, x = p.x - cx, y = p.y - cy;
  for (let k = n - 1; k >= 0; k--) { ctx.fillStyle = BLOOD[k === 0 ? 3 : k < n - 1 ? 2 : 1]; ctx.fillRect(Math.round(x - ux * k), Math.round(y - uy * k), 1, 1); }
  if (n > 3) { ctx.fillStyle = BLOOD[2]; ctx.fillRect(Math.round(x - ux - uy), Math.round(y - uy + ux), 1, 1); ctx.fillStyle = BLOOD[3]; ctx.fillRect(Math.round(x - uy), Math.round(y + ux), 1, 1); }
  if (n > 4) { ctx.fillStyle = BLOOD[4]; ctx.fillRect(Math.round(x), Math.round(y), 1, 1); }
}
export function drawFx(ctx, cx, cy, front) {
  for (const f of G.fx) {
    if (f.front !== front) continue;
    if (f.stump || f.an) {
      const an = f.an || ART.atlases.zombie.kinds[f.kind].stump;
      if (f.stream) drawStream(ctx,f,cx,cy);
      draw(ctx, f.atlas || G.zatlas || 'zombie', an.frames[animAt(an, f.t)[0]], f.x - cx, f.y - cy, f.face < 0);
      continue;
    }
    const an = ART.atlases.props.anims[f.name];
    if (an) splash(ctx,an.frames[animAt(an,f.t)[0]],f.fluid,f.x-cx,f.y-cy,f.flip);
  }
  if (!front) return;
  for (const p of G.parts) { if (p.blood) drawDrop(ctx, p, cx, cy); else { ctx.fillStyle = p.c; const x = Math.round(p.x - cx), y = Math.round(p.y - cy); if (p.sh) { for (const q of p.sh) ctx.fillRect(x + q[0], y + q[1], q[2] || 1, 1); } else ctx.fillRect(x, y, p.s, p.s); } }   // sh: a mote with a shape (rows of [dx, dy, width]; src/coatfx.js)
  for (const n of G.nums) { if (n.hud) continue; const k = n.t / 46, y = n.y - cy - 18 * (1 - (1 - k) * (1 - k)) - (n.t < 5 ? (5 - n.t) : 0); if (n.t > 36 && n.t & 1) continue; text(ctx, n.n, n.x - cx, y, n.color, { align: 0.5, scale: n.big ? 2 : 1 }); }
}
// Warm halos, two flat discs per flame. main.js lays them on the wall and floor BEFORE any prop or actor is drawn, so a
// glow can never sit in front of a character: thin enough that the masonry shows through, flat (never a checker).
// Each flame gutters now and then between two sizes.
// a flame behind glass (a light with `lamp`: Bellmourn's street lamps): its small tongue in the pane, and round it two flat
// discs of its light, thin enough that the lantern is seen through them
function lantern(ctx, x, y, t) {
  if (x < -24 || y < -24 || x > G.ww + 24 || y > G.wh + 24) return; const f = (t >> 3) % 7, low = f === 3 ? 1 : 0, lean = f === 1 || f === 5 ? 1 : 0;
  halo(ctx, '#f47a18', x, y, 13 - low, 0.1); halo(ctx, '#ffc23c', x, y, 8 - low, 0.17);
  ctx.fillStyle = '#f47a18'; ctx.fillRect(x - 1, y - 2 + low, 3, 5 - low); ctx.fillStyle = '#ffc23c'; ctx.fillRect(x + lean, y - 4 + low, 1, 2); ctx.fillRect(x - 1, y - 1, 2, 3); ctx.fillStyle = '#fff3a8'; ctx.fillRect(x, y - 2 + low, 1, 4 - low);
}
// an open fire in a basket (lamp: 2): three tongues that take turns, and its light
function brazier(ctx, x, y, t) {
  if (x < -40 || y < -40 || x > G.ww + 40 || y > G.wh + 40) return; const f = t >> 2; halo(ctx, '#f47a18', x, y - 2, 13 + (f & 1), 0.16); halo(ctx, '#ffc23c', x, y, 8, 0.14);
  for (const [c, w, k] of [['#c83a0c', 3, 0], ['#f47a18', 2, 2], ['#ffc23c', 1, 4], ['#fff3a8', 0, 7]]) for (let i = -1; i < 2; i++) { const h = [7, 11, 8][i + 1] + [0, 2, 3, 1, -1, 1][(f + i * 2 + 6) % 6] - k, X = x + i * 4; ctx.fillStyle = c; for (let j = 0; j < h; j++) { const q = Math.round(w * Math.sqrt(1 - j / h)), s = j > 4 ? ((f + i) & 1 ? 1 : 0) : 0; ctx.fillRect(X - q + s, y + 4 - j, q * 2 + 1, 1); } }
}
// a candle's stub standing in the open (lamp: 3): one small tongue that leans about on its wick
function stub(ctx, x, y, t) {
  if (x < -16 || y < -16 || x > G.ww + 16 || y > G.wh + 16) return; const f = (t >> 3) % 9, low = f === 4 ? 1 : 0, lean = f === 2 || f === 6 ? 1 : f === 7 ? -1 : 0;
  halo(ctx, '#f47a18', x, y, 9 - low, 0.12); halo(ctx, '#ffc23c', x, y, 5, 0.16);
  ctx.fillStyle = '#f47a18'; ctx.fillRect(x - 1, y + low, 3, 3 - low); ctx.fillRect(x + lean, y - 2 + low, 1, 2); ctx.fillStyle = '#ffc23c'; ctx.fillRect(x, y - 1 + low, 1, 4 - low); ctx.fillStyle = '#fff3a8'; ctx.fillRect(x, y + 1, 1, 2);
}
// a grave light (lamp: 4): the flame in a green glass, slower than a lantern's and never quite out
function graveFlame(ctx, x, y, t) {
  if (x < -24 || y < -24 || x > G.ww + 24 || y > G.wh + 24) return; const f = (t >> 4) % 11, low = f === 5 || f === 8 ? 1 : 0, lean = f === 2 ? 1 : f === 7 ? -1 : 0;
  halo(ctx, '#1f8d78', x, y, 14 - low, 0.11); halo(ctx, '#6fd6a8', x, y, 8 - low, 0.15);
  ctx.fillStyle = '#6fd6a8'; ctx.fillRect(x - 1, y - 2 + low, 3, 5 - low); ctx.fillRect(x + lean, y - 4 + low, 1, 2); ctx.fillStyle = '#e8ffe0'; ctx.fillRect(x, y - 2 + low, 1, 4 - low);
}
// a ward-lamp (lamp: 5): no flame, a light: it swells and sinks, slowly, and never gutters (its globe is painted round the light's own y, 4 px over cy)
const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
function wardLight(ctx, x, y, t) {
  y -= 4; if (x < -28 || y < -28 || x > G.ww + 28 || y > G.wh + 28) return; if (calm && calm.matches) t = 0; const b = Math.round(Math.sin(t * 0.035) * 1.4);
  halo(ctx, '#2e6c94', x, y, 17 + b, 0.13); halo(ctx, '#5296b4', x, y, 10 + b, 0.16); if (b > 0) { ctx.fillStyle = '#e6f4f4'; ctx.fillRect(x - 1, y - 1, 2, 2); }
}
// a cold flame in a bowl (lamp: 6): a brazier's three tongues, taller and slower, with no smoke in them. Twelve pictures of it, drawn once on one small sheet
const WF = [30, 32, 12]; let wardSheet = null;
function wardFrames() {
  const [w, h, n] = WF, s = wardSheet = document.createElement('canvas'); s.width = w * n; s.height = h; const g = s.getContext('2d');
  for (let f = 0; f < n; f++) for (const [c, W, k] of [['#1e3c6a', 4, 0], ['#2e6c94', 3, 2], ['#5296b4', 2, 5], ['#cceeee', 0, 9]]) for (let i = -1; i < 2; i++) { const H = [9, 16, 11][i + 1] + [0, 2, 3, 1, -1, 1][(f + i * 2 + 6) % 6] - k, X = f * w + 15 + i * 5; g.fillStyle = c; for (let j = 0; j < H; j++) { const q = Math.round(W * Math.sqrt(1 - j / H)), z = j > 5 ? Math.round(Math.sin((f / n) * Math.PI * 4 + j * 0.5 + i) * 0.9) : 0; g.fillRect(X - q + z, 28 - j, q * 2 + 1, 1); } }
  return s;
}
function wardFlame(ctx, x, y, t) {
  if (x < -40 || y < -40 || x > G.ww + 40 || y > G.wh + 40) return; const f = calm && calm.matches ? 0 : (t >> 3) % WF[2]; halo(ctx, '#2e6c94', x, y - 4, 15 + (f & 1), 0.16); halo(ctx, '#5296b4', x, y - 2, 9, 0.16);
  ctx.drawImage(wardSheet || wardFrames(), f * WF[0], 0, WF[0], WF[1], x - 15, y - 24, WF[0], WF[1]);
}
// a taper (lamp: 7), the castle's own candles: a tall flame white at its heart, that leans and gutters, in a small ring of its
// light. Eight pictures of it, drawn once on one small sheet
const TF = [26, 26, 8]; let taperSheet = null;
function taperFrames() {
  const [w, h, n] = TF, s = taperSheet = document.createElement('canvas'); s.width = w * n; s.height = h; const g = s.getContext('2d');
  for (let f = 0; f < n; f++) { const X = f * w + 13, low = f === 5 ? 1 : 0; for (const [R, c, a] of [[8 - low, '#c83a0c', 0.15], [5, '#f47a18', 0.22]]) { g.globalAlpha = a; g.fillStyle = c; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y); if (d < R) g.fillRect(X + x, 15 + y, 1, 1); } } g.globalAlpha = 1;
    const lean = [0, 0, 1, 1, 0, 0, -1, 0][f]; for (const [c, W] of [['#f47a18', [1, 1, 2, 3, 4, 4, 4, 2]], ['#ffc23c', [0, 1, 1, 2, 2, 3, 2, 2]], ['#ffffff', [0, 0, 0, 0, 1, 2, 2, 0]]]) W.forEach((q, i) => { if (q && i >= low) { g.fillStyle = c; g.fillRect(X - (q >> 1) + (i < 3 ? lean : 0), 10 + i, q, 1); } }); }
  return s;
}
function taper(ctx, x, y, t) {
  if (x < -14 || y < -14 || x > G.ww + 14 || y > G.wh + 14) return; const f = calm && calm.matches ? 0 : (t >> 3) % TF[2];
  ctx.drawImage(taperSheet || taperFrames(), f * TF[0], 0, TF[0], TF[1], x - 13, y - 14, TF[0], TF[1]);
}
const FLAMES = [null, lantern, brazier, stub, graveFlame, wardLight, wardFlame, taper];
export function drawLights(ctx, lights, cx, cy) {
  for (const l of lights) {
    if (l.draw) { l.draw(ctx, l, cx, cy); continue; }   // core: a light that draws itself (a spell's coloured light)
    if (l.lamp) { (FLAMES[l.lamp] || lantern)(ctx, Math.round(l.x) - cx, Math.round(l.cy) - cy, G.tick + Math.round(l.x) * 13); continue; }
    const R = l.big ? 19 : 9, lx = Math.round(l.x), x = lx - cx, y = Math.round(l.cy) - cy; if (x - R > G.ww || y - R > G.wh || x + R < 0 || y + R < 0) continue;
    const low = ((G.tick + lx * 13) >> 4) % 7 === 0 ? 1 : 0;
    halo(ctx, '#c83a0c', x, y, R - low, 0.16); halo(ctx, '#f47a18', x, y, (l.big ? 12 : 5) - low, 0.2);
  }
}
