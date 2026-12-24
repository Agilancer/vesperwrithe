// The Gaoler, boss of the Oubliette. The keeper of the pit, a hunched giant in a leather hood with a furnace for a
// belly and an iron lantern on a chain for a flail. Art: tools/art/bosses/oubliette.mjs. The oubliette is black but
// for the pool of sight round Straker, so everything the Gaoler does carries its own light (e.glows and the shots'
// s.glow, read by main.js): the lantern, his eyes, the grate in his gut, the marks where the cages will fall, the
// candles in the cages, the burning oil.
//   the Flail      he whirls the lantern over his head (the light goes round the room: that is the warning), then
//                  brings it down on the flags before him. Keep out of its reach, or get in behind him.
//   the Hook       he draws a meat hook back behind him and throws it at chest height; duck it or jump it. If it
//                  bites, it drags Straker to him for a flail.
//   the Cages      he reaches up into the dark and yanks the chains; marks glow on the flags and gibbet cages come
//                  down on them. They stay where they fall a while, their candles lighting the floor.
// At half his life he smashes the lantern on the flags: the oil burns where it splashed (light, and fire to keep out
// of), his gut grate glows white, he is quicker, the flail is the bare hook on its chain, and he learns the Furnace:
// he throws the grate open and belches fire low along the flags (jump it, or be above it on a shelf).
//   the Grab       two blows running in his face while he is shut and he lifts his free hand high (a crimson tell), then
//                  snatches at the flags before him and dashes what he catches on them. Back off, or get behind him.
// THE SNAG (his own undoing): a fallen cage stands where it fell a while. A Hook thrown past one (stand behind it) catches
// in its bars; he hauls, the cage holds, and the chain wrenches him off his feet onto his face before it: every blow
// bites in full while he is down and works the hook loose (about two seconds, then the house's window).
import { lean, own, blow } from './openings.js';
const TT = 16, ZB = { x: 0, y: 0, face: 1 };
const zap = (F, x, y, w, h, dmg, fromX) => { ZB.x = fromX; return F.strike(ZB, [x - fromX, y, w, h], dmg); };
const dirIndex = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * n) % n) + n) % n;
const groundAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, false);
const LAN = Array.from({ length: 8 }, (_, k) => [`lan${k}_0`, `lan${k}_1`]), LINK = ['link0', 'link1', 'link2', 'link3'], HOOK = Array.from({ length: 16 }, (_, i) => 'hook' + i);
const OIL = ['oil0', 'oil1', 'oil2', 'oil3'], CAGE = ['cage0', 'cage1'], CAGED = ['cageDown0', 'cageDown1'], CL = 46, CLW = 62, CLS = 104;   // the chain: hanging, whirled, at full stretch

// the pit: stone shelves up both walls and over the middle, higher ones where the vault allows
export function layout(W, F0) {
  const a = Math.round(W * 0.12), b = Math.round(W * 0.26), o = { shelf: [[a, b, F0 - 5], [W - 1 - b, W - 1 - a, F0 - 5], [(W >> 1) - 4, (W >> 1) + 3, F0 - 9]] };
  if (F0 - 13 >= 6) o.shelf.push([b - 3, b + 2, F0 - 13], [W - 3 - b, W + 2 - b, F0 - 13]);
  if (F0 - 17 >= 6) o.shelf.push([(W >> 1) - 3, (W >> 1) + 2, F0 - 17]);
  return o;
}

export default lean({
  area: 'oubliette', id: 'oubliette', name: 'The Gaoler',
  hp: 420, atk: 9, def: 3, xp: 440, gold: [300, 480], w: 30, h: 128, armour: true, touch: 0,
  weak: ['holy', 'stab'], resist: ['fire'], immune: [],

  arena(r, A) {
    const F0 = A.floor, W = A.W, L = layout(W, F0);
    for (const [a, b, y] of L.shelf) A.plat(a, b, y);
    A.feat('feat0', Math.round(W * 0.18), F0 - 5); A.feat('feat0', W - 1 - Math.round(W * 0.18), F0 - 5);
    A.feat('feat3', 8, F0); A.feat('feat1', W - 9, F0); A.feat('feat2', W >> 1, F0); A.feat('feat4', (W >> 1) - 9, F0); A.feat('feat5', (W >> 1) + 10, F0);
    A.feat('hang1', Math.round(W * 0.34), 2); A.feat('hang1', W - 1 - Math.round(W * 0.34), 2); A.feat('hang0', (W >> 1) - 1, 2);
  },

  init(e, F) {
    e.fl = e.y; e.ph = 1; e.st = 'wait'; e.tm = 0; e.face = -1; e.last = ''; e.n = 0;
    e.lan = { x: e.x, y: e.y - 40, on: true }; e.sw = 0; e.cages = []; e.marks = []; e.oil = []; e.fx = [];
    e.gl = Array.from({ length: 14 }, () => [0, 0, 0]); e.glows = e.gl; e.light = 1;
    F.anim(e, 'idle');
  },

  hit(e, dmg, a, F) {
    if (e.st === 'smash' && e.tm < 40) return false;
    // blows in his face while he is shut: two running (none more than a second and a half apart) and he grabs
    if (own(a) && !(e.openT > 0) && e.st !== 'grab' && e.st !== 'snag' && Math.sign(F.p.x - e.x) === e.face) { const t = F.G.tick; e.faceN = t - (e.faceT || -999) < 90 ? (e.faceN || 0) + 1 : 1; e.faceT = t; if (e.faceN >= 2) { e.faceN = 0; e.wantGrab = true; } }
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, sp = P2 ? 1.3 : 1, go = (s) => { e.st = s; e.tm = 0; };
    tickWorld(e, F);
    const d = Math.abs(F.dx(e));
    if (e.wantGrab) { e.wantGrab = false; if (e.st !== 'smash' && e.st !== 'snag' && e.st !== 'grab' && !(e.ph === 1 && e.hp < e.hpMax * 0.5)) { if (e.hk) { e.hk.dead = true; e.hk = null; } e.pull = 0; e.lan.held = false; go('grab'); } }
    switch (e.st) {
      case 'wait': go('stalk'); F.sfx('groan'); e.dur = 22; break;
      case 'stalk': {   // he lumbers at Straker; at the right distance he picks a blow
        F.face(e);
        if (d > 120 && !F.wallAt(e.x + e.face * 34, e.y, 30, 60)) { F.anim(e, 'walk'); e.x += e.face * 0.75 * sp; } else F.anim(e, 'idle');
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('smash'); break; }
        if (tm > (e.dur || 50) / sp) {
          const near = d < 190, opts = near ? (P2 ? ['flail', 'vent', 'cages'] : ['flail', 'flail', 'cages']) : d < 380 ? ['hook', 'hook', 'cages'] : ['cages'];
          let k = opts[Math.floor(Math.random() * opts.length)]; if (k === e.last && k === 'cages') k = near ? 'flail' : 'hook';
          if (d > 380 && e.last === 'cages') { e.tm = 0; e.dur = 30; break; }
          e.last = k; go(k);
        }
        break;
      }
      case 'flail': flail(e, F, tm, go, sp, e.quick); if (e.st !== 'flail') e.quick = false; break;
      case 'hook': hook(e, F, tm, go, sp); break;
      case 'cages': cages(e, F, tm, go, sp); break;
      case 'vent': vent(e, F, tm, go, sp); break;
      case 'smash': smash(e, F, tm, go); break;
      case 'grab': grab(e, F, tm, go); break;
      case 'snag': snag(e, F, tm, go); break;
    }
    swingLantern(e, F);
    e.box = [e.x - 30 + e.face * 6, e.y - (e.anim === 'slam' || e.anim === 'smash' ? 110 : 128), 60, e.anim === 'slam' || e.anim === 'smash' ? 110 : 128];
    lights(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, t = F.G.tick || e.t;
    for (const m of e.marks) F.drawFrame(ctx, e, 'mark' + ((m.t >> 3) & 1), m.x - cx, m.y - cy, false, null);
    for (const o of e.oil) F.drawFrame(ctx, e, OIL[((t >> 2) + o.ph) & 3], o.x - cx, o.y - cy, (o.ph & 1) === 1, null);
    for (const c of e.cages) { if (c.t < 0) drawChain(ctx, e, F, c.x, c.y0, c.x, c.y - 52, cx, cy); F.drawFrame(ctx, e, (c.down ? CAGED : CAGE)[(t >> 3) & 1], c.x - cx, c.y - cy, false, null); }
    F.drawAnim(ctx, e, sx, sy);
    // the chain from his fist to whatever is on the end of it
    const h = hand(e, F), L = e.lan;
    if (e.snag) { const f = handF(e, F); drawChain(ctx, e, F, f[0], f[1], e.snag.x, e.snag.y, cx, cy); F.drawFrame(ctx, e, HOOK[dirIndex(e.snag.x - f[0], e.snag.y - f[1], 16)], e.snag.x - cx, e.snag.y - cy, false, null); }
    if (e.lanShards) F.drawFrame(ctx, e, 'shards' + (e.lanShards > 20 ? 0 : 1), e.lanShards.x - cx, e.lanShards.y - cy, false, null);
    if (L.show) { drawChain(ctx, e, F, h[0], h[1], L.x, L.y, cx, cy);
      if (L.hook) F.drawFrame(ctx, e, HOOK[dirIndex(L.x - h[0], L.y - h[1], 16)], L.x - cx, L.y - cy, false, null);
      else F.drawFrame(ctx, e, L.on ? LAN[dirIndex(L.x - h[0], L.y - h[1], 8)][(t >> 3) & 1] : 'lanOut', L.x - cx, L.y - cy, false, null); }
    for (const f of e.fx) { ctx.fillStyle = f.t & 4 ? '#ffc23c' : '#f47a18'; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }
  },

  die(e, F) {
    killShots(e, F); e.marks.length = 0; e.st = 'dying'; e.tm = 0; e.harmless = true; F.anim(e, 'die', true); F.shake(10); F.sfx('groan');
    if (e.lan.show && !e.lan.hook) { e.lan.drop = true; e.lan.vy = -2; e.lan.vx = e.face * 1.5; }
    return true;
  },
  // to his knees, face down on the flags, the furnace in him going out; then ash and a ring of keys
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F);
    const L = e.lan; if (L.drop) { L.vy += 0.3; L.x += L.vx; L.y += L.vy; const g = groundAt(F, L.x, L.y - 10); if (g !== null && L.y >= g - 8) { L.y = g - 8; L.drop = false; L.on = false; F.sfx('candle'); spark(e, L.x, L.y, 0, -1.5, 20); } }
    if (tm === 26) { F.shake(8); F.sfx('thud'); }
    if (tm === 46) { F.shake(14); F.freeze(5); F.sfx('thud'); F.debris(e.x + e.face * 30, e.y - 6, 12, ['#120a0e', '#4e2a2a', '#3a4560', '#f47a18']); }
    if (tm > 46 && tm < 140 && tm % 4 === 0) { const b = belly(e, F); spark(e, b[0] + F.rnd(-10, 10), b[1], F.rnd(-1, 1), -F.rnd(0.6, 2), 30); }
    e.light = Math.max(0, 1 - Math.max(0, tm - 90) / 80);
    if (tm === 120) { F.anim(e, 'ash', true); F.sfx('squelch'); }
    lights(e, F);
    if (tm > 175) { e.glows = null; F.gone(e); }
  },
}, { atk: (e) => e.st === 'flail' || e.st === 'hook' || e.st === 'cages' || e.st === 'vent' || e.st === 'smash' || e.st === 'grab', reel: (e) => e.st === 'snag' && e.tm > SNAG_PULL, hug: 0.12, hugN: 110, dmg: 0.13 });

// ---------------------------------------------------------------- pieces
const anchor = (e, F, k, d) => { const an = F.an(e), i = F.frame(e), h = an && an[k] ? an[k][i] : d; return [e.x + e.face * h[0], e.y + h[1]]; };
const hand = (e, F) => anchor(e, F, 'hand', [40, -40]);
const handF = (e, F) => anchor(e, F, 'handF', [10, -40]);
const belly = (e, F) => anchor(e, F, 'belly', [30, -60]);
function spark(e, x, y, vx, vy, life) { e.fx.push({ x, y, vx, vy, t: 0, life }); }
function killShots(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; }
function drawChain(ctx, e, F, x0, y0, x1, y1, cx, cy) {
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), n = Math.max(1, Math.round(l / 5)), k = ((Math.round((Math.atan2(dy, dx) * 4) / Math.PI) % 4) + 4) % 4;
  for (let i = 1; i < n; i++) F.drawFrame(ctx, e, LINK[(k + (i & 1) * 2) & 3], x0 + (dx * i) / n - cx, y0 + (dy * i) / n - cy, false, null);
}
// the lantern (or the hook, once the lantern is gone) on its chain: hanging and swinging from his fist unless an
// attack is moving it
function swingLantern(e, F) {
  const L = e.lan; if (L.held) return; const h = hand(e, F);
  L.show = !e.smashed || e.ph === 2; L.hook = e.ph === 2;
  e.sw += 0.06; const a = Math.sin(e.sw) * 0.28 - e.face * (e.anim === 'walk' ? 0.25 : 0.1), cl = L.hook ? CL + 10 : CL;
  L.x = h[0] + Math.sin(a) * cl; L.y = Math.min(h[1] + Math.cos(a) * cl, e.y - 12);
}
// the pools of light he carries: (re)written in place every tick
function lights(e, F) {
  const G = e.gl, k = e.light ?? 1, fl = ((F.G.tick || e.t) >> 2) & 1; let n = 0;
  const put = (x, y, r) => { if (n < G.length && r > 0) { G[n][0] = x; G[n][1] = y; G[n][2] = r; n++; } };
  if (e.lan.show && e.lan.on && !e.lan.hook) put(e.lan.x, e.lan.y, (84 + fl * 4) * k);
  else if (e.lan.drop || (!e.lan.on && e.st === 'dying')) put(e.lan.x, e.lan.y, 30 * k);
  const ey = anchor(e, F, 'eyes', [36, -110]), b = belly(e, F); put(ey[0], ey[1], 22 * k); put(b[0], b[1], (e.ph === 2 ? 66 : 34) * k + (e.st === 'vent' ? 30 : 0));
  for (const m of e.marks) put(m.x, m.y - 4, 26);
  for (const c of e.cages) put(c.x + 9, c.y - 14, c.down ? 44 * Math.min(1, (c.life - c.t) / 40) : 34);
  for (const o of e.oil) put(o.x, o.y - 8, 40 * Math.min(1, (o.life - o.t) / 60));
  for (let i = n; i < G.length; i++) G[i][2] = 0;
}
function tickWorld(e, F) {
  const st = F.st(e);
  for (const m of e.marks) m.t++; e.marks = e.marks.filter((m) => m.t < m.life);
  for (const c of e.cages) { c.t++; if (c.t < 0) continue;
    if (!c.down) { c.vy += 0.34; c.y += c.vy; const g = groundAt(F, c.x, c.y - 12); if (g !== null && c.y >= g) { c.y = g; c.down = true; c.t = 0; F.shake(6); F.sfx('thud'); F.sfx('door'); zap(F, c.x - 18, c.y - 50, 36, 50, st.atk, c.x); for (let i = 0; i < 6; i++) spark(e, c.x + F.rnd(-16, 16), c.y - 2, F.rnd(-1.4, 1.4), -F.rnd(0.5, 2), 18); }
      else zap(F, c.x - 16, c.y - 48, 32, 48, st.atk, c.x); } }
  e.cages = e.cages.filter((c) => !c.down || c.t < c.life);
  for (const o of e.oil) { o.t++; if (o.t % 2 === 0) zap(F, o.x - 16, o.y - 14, 32, 14, Math.ceil(st.atk * 0.5), o.x); }
  e.oil = e.oil.filter((o) => o.t < o.life);
  for (const f of e.fx) { f.t++; f.x += f.vx; f.y += f.vy; f.vy += 0.06; } e.fx = e.fx.filter((f) => f.t < f.life);
  if (e.lanShards) { e.lanShards.t = (e.lanShards.t || 0) + 1; if (e.lanShards.t > 400) e.lanShards = null; }
  // the hook's catch: dragged along the flags to him
  if (e.pull > 0) { const p = F.p; e.pull--; const s = Math.sign(e.x - p.x); if (Math.abs(e.x - p.x) > 70 && !F.wallAt(p.x + s * 3, p.y, 6, 40)) p.x += s * 3.2; }
}

// ---------------------------------------------------------------- the Flail: the whirl over his head, the blow on the flags
function flail(e, F, tm, go, sp, quick) {
  const L = e.lan, st = F.st(e), whirl = Math.round((quick ? 16 : 44) / sp);
  if (tm === 1) { F.anim(e, 'whirl'); F.face(e); L.held = true; e.wa = -Math.PI / 2; F.sfx('swing'); }
  if (tm <= whirl) {   // round over his head (an ellipse seen from the side), quicker and quicker
    const h = hand(e, F); e.wa += 0.12 + (tm / whirl) * 0.14; L.x = h[0] + Math.cos(e.wa) * CLW; L.y = h[1] - 6 + Math.sin(e.wa) * 16;
    if (tm % 12 === 0) F.sfx('swing'); zap(F, L.x - 10, L.y - 10, 20, 20, st.atk, e.x);
    if (tm < whirl - 8) F.face(e);
    return;
  }
  const t = tm - whirl;
  if (t === 1) { F.anim(e, 'slam', true); F.sfx('swingHeavy'); }
  if (t <= 12) {   // the arc: from over his back, over his head, down on the flags before him
    const h = hand(e, F), a = -Math.PI * 0.95 + (t / 12) * Math.PI * 1.05, x = h[0] + Math.cos(a) * CLS * e.face, y = h[1] + Math.sin(a) * CLS, g = groundAt(F, x, h[1]);
    L.x = x; L.y = g !== null ? Math.min(y, g - 10) : y; zap(F, L.x - 14, L.y - 14, 28, 28, st.atk, e.x);
    if (t === 12) { const g2 = groundAt(F, L.x, L.y - 20) ?? e.fl; L.y = g2 - 10; F.shake(9); F.sfx('thud'); F.sfx('candle'); zap(F, L.x - 26, g2 - 34, 52, 34, st.atk, e.x);
      for (let i = 0; i < 10; i++) spark(e, L.x, g2 - 6, F.rnd(-2.6, 2.6), -F.rnd(1, 3.4), 24); }
    return;
  }
  if (t < 30) return;   // it lies on the flags a moment: his back is open
  if (t < 44) { F.anim(e, 'haul'); const h = hand(e, F); L.x += (h[0] - L.x) * 0.15; L.y += (h[1] + CL - L.y) * 0.15; return; }
  L.held = false; F.anim(e, 'idle'); go('stalk'); e.dur = 26;
}

// ---------------------------------------------------------------- the Hook: drawn back, thrown at his chest, reeled in (dragging him if it bit)
function hook(e, F, tm, go, sp) {
  const p = F.p, st = F.st(e), wind = Math.round(34 / sp);
  if (tm === 1) { F.anim(e, 'wind'); F.face(e); F.sfx('swing'); e.caught = false; e.hkBit = false; }
  if (tm < wind) { F.face(e); if (tm % 8 === 0) { const h = handF(e, F); spark(e, h[0], h[1] - 6, 0, -0.4, 10); } return; }
  if (tm === wind) {
    F.anim(e, 'throw', true); F.sfx('swingHeavy'); const h = handF(e, F), ty = p.y - 40, tx = p.x, d = Math.hypot(tx - h[0], ty - h[1]) || 1, v = 7.5;
    e.hk = F.shoot(e, { x: h[0], y: h[1], vx: ((tx - h[0]) / d) * v, vy: ((ty - h[1]) / d) * v, r: 6, dmg: st.atk, life: 60, ghost: false, frames: [HOOK[0]], dur: 99, glow: 16,
      think: (s) => { s.frames[0] = HOOK[dirIndex(s.vx, s.vy, 16)];
        for (const c of e.cages) if (c.down && c.t < c.life - 40 && s.x > c.x - 20 && s.x < c.x + 20 && s.y > c.y - 68 && s.y < c.y) { s.dead = true; s.life = 0; e.snag = { x: Math.round(s.x), y: Math.round(s.y), c }; c.life = Math.max(c.life, c.t + 260); break; } }, draw: (ctx, s, sx, sy, F) => { const h = handF(e, F), cx = s.x - sx, cy = s.y - sy; drawChain(ctx, e, F, h[0], h[1], s.x, s.y, cx, cy); F.drawFrame(ctx, e, s.frames[0], sx, sy, false, null); },
      onEnd: (s, F) => { e.hkBit = s.t < s.life && F.p.inv >= 54; } });
    return;
  }
  if (e.hk && e.hk.dead && e.snag) { e.hk = null; go('snag'); F.sfx('door'); F.shake(3); for (let i = 0; i < 6; i++) spark(e, e.snag.x, e.snag.y, F.rnd(-1.6, 1.6), -F.rnd(0.4, 2), 16); return; }
  // did it bite? (it ended on him, and he has only just been hurt)
  if (e.hk && e.hk.dead) { e.hk = null; if (e.hkBit && Math.abs(F.dx(e)) < 420) { e.pull = 30; F.sfx('squelch'); e.caught = true; } }
  if (tm < wind + 70 && !e.hk) { F.anim(e, 'haul'); if (e.caught && e.pull <= 0) { e.caught = false; go('flail'); e.tm = 0; e.quick = true; return; } }
  if (tm >= wind + 70 || (!e.hk && !e.caught && tm > wind + 40)) { F.anim(e, 'idle'); go('stalk'); e.dur = 22; }
}

// ---------------------------------------------------------------- the Grab (his answer to a man hacking at his face):
// he lifts his free hand high (a crimson tell), then snatches down at the flags before him and dashes what he catches on
// them. Step back out of his reach, or get round behind him
function grab(e, F, tm, go) {
  const p = F.p, tell = e.ph === 2 ? 22 : 28;
  if (tm === 1) { F.anim(e, 'reach'); F.face(e); F.telegraph(e, 'heavy', tell, { hold: false }); F.sfx('groan'); }
  if (tm < tell) return;
  if (tm === tell) { F.anim(e, 'yank', true); F.sfx('swingHeavy');
    const x0 = e.face > 0 ? e.x + 4 : e.x - 96;
    if (!p.dead && p.x > x0 && p.x < x0 + 92 && p.y > e.y - 120 && p.y < e.y + 10) { blow(e, F, 0.17, e.x); F.shake(10); F.freeze(5); F.sfx('thud'); F.sfx('gore'); for (let i = 0; i < 8; i++) spark(e, p.x, p.y - 4, F.rnd(-2, 2), -F.rnd(0.5, 2.5), 20); }
    else { F.shake(4); F.sfx('thud'); } }
  if (tm > tell + 34) { F.anim(e, 'idle'); go('stalk'); e.dur = 20; }
}

// ---------------------------------------------------------------- the Snag (his own undoing): a hook thrown past one of his
// fallen cages catches in its bars. He hauls on the chain, the cage holds, and the chain wrenches him off his feet onto
// his face before it: every blow bites in full while he is down and drags himself up, and he must work the hook loose
const SNAG_PULL = 26;
function snag(e, F, tm, go) {
  const S = e.snag, s = Math.sign(S.x - e.x) || e.face;
  if (tm === 1) { F.anim(e, 'haul'); e.face = s; }
  if (tm < SNAG_PULL) { if (tm % 6 === 0) { F.sfx('door'); e.x += (tm & 4 ? 1 : -1); } return; }
  if (tm === SNAG_PULL) { F.anim(e, 'slam', true); F.sfx('groan'); F.shake(5); }
  if (tm < SNAG_PULL + 10) { const nx = e.x + s * 3; if (Math.abs(S.x - nx) > 40 && !F.wallAt(nx + s * 34, e.y, 30, 60)) e.x = nx; return; }
  if (tm === SNAG_PULL + 10) { F.shake(11); F.freeze(4); F.sfx('thud'); F.debris(e.x + s * 30, e.y - 6, 10, ['#120a0e', '#4e2a2a', '#3a4560', '#f47a18']); }
  if (tm < SNAG_PULL + 130) { F.anim(e, 'slam'); e.at = Math.max(e.at, 999); return; }
  if (tm === SNAG_PULL + 130) { F.anim(e, 'haul'); F.sfx('door'); for (let i = 0; i < 6; i++) spark(e, S.x, S.y, F.rnd(-1.6, 1.6), -F.rnd(0.4, 2), 16); }
  if (tm > SNAG_PULL + 150) { e.snag = null; F.anim(e, 'idle'); go('stalk'); e.dur = 24; }
}

// ---------------------------------------------------------------- the Cages: chains yanked in the dark, marks on the flags, the cages come down
function cages(e, F, tm, go, sp) {
  const p = F.p, n = e.ph === 2 ? 4 : 3;
  if (tm === 1) { F.anim(e, 'reach'); F.sfx('groan'); }
  if (tm === 22) { F.anim(e, 'yank'); F.sfx('door'); F.shake(3);
    const xs = []; for (let i = 0; i < n; i++) xs.push(F.clamp(p.x + (i - (n - 1) / 2) * 78 + F.rnd(-12, 12), 80, F.G.rw - 80));
    for (const x of xs) { const g = groundAt(F, x, p.y - 80); if (g !== null) { e.marks.push({ x, y: g, t: 0, life: 60 }); e.cages.push({ x, y: 86, y0: 32, vy: 0, t: -56, life: 380 }); } } }
  if (tm === 40) F.sfx('door');
  if (tm > 100) { F.anim(e, 'idle'); go('stalk'); e.dur = 26; }
}

// ---------------------------------------------------------------- the Furnace (second phase): the grate thrown open, fire along the flags
function vent(e, F, tm, go, sp) {
  const st = F.st(e), stoke = Math.round(36 / sp);
  if (tm === 1) { F.anim(e, 'stoke'); F.face(e); F.sfx('cast'); }
  if (tm < stoke) { if (tm % 3 === 0) { const b = belly(e, F); spark(e, b[0] + F.rnd(-6, 6), b[1] + F.rnd(-8, 8), e.face * F.rnd(0, 1), -F.rnd(0.5, 1.6), 16); } return; }
  if (tm === stoke) { F.anim(e, 'vent'); F.sfx('shot'); F.shake(5); }
  const t = tm - stoke;
  if (t < 54) { if (t % 3 === 0) { const b = belly(e, F), g = groundAt(F, b[0], b[1]) ?? e.fl, v = 3.6 + Math.random() * 0.6, k = (t % 9) / 3;
      // poured from the grate onto the flags, it rolls on along them, low enough to jump
      F.shoot(e, { x: b[0] + e.face * 6, y: Math.min(b[1], g - 12), vx: e.face * v, vy: 0.4, g: 0.16, r: 7, dmg: Math.ceil(st.atk * 0.8), life: 56, ghost: true, glow: 26, frames: ['puff0_0', 'puff1_0', 'puff2_0', 'puff2_1', 'puff1_1'], dur: 10,
        think: (s, F) => { if (F.solid(s.x + s.vx, s.y - 10)) { s.dead = true; return; } const f = F.floorAt(s.x, s.y - 12, s.y + 12, false); if (f !== null && s.y >= f - 9) { s.y = f - 9; s.vy = 0; s.g = 0; } } }); if (k === 0) F.sfx('swing'); }
    return; }
  if (t > 80) { F.anim(e, 'idle'); go('stalk'); e.dur = 26; }
}

// ---------------------------------------------------------------- half his life: the lantern smashed on the flags, the oil alight
function smash(e, F, tm, go) {
  const L = e.lan;
  if (tm === 1) { killShots(e, F); e.marks.length = 0; F.anim(e, 'smash', true); F.face(e); F.sfx('groan'); L.held = true; }
  if (tm < 16) { const h = hand(e, F); L.x = h[0] - e.face * 30; L.y = h[1] - 40; return; }
  if (tm === 16) { const h = hand(e, F), g = groundAt(F, h[0] + e.face * 40, h[1] - 40) ?? e.fl; L.x = h[0] + e.face * 40; L.y = g - 10; F.shake(14); F.freeze(6); F.sfx('thud'); F.sfx('candle'); F.sfx('gore');
    e.lanShards = { x: L.x, y: g, t: 0 }; e.smashed = true; L.on = false;
    for (let i = -2; i <= 2; i++) { const x = L.x + i * 34, gg = groundAt(F, x, g - 30); if (gg !== null && Math.abs(gg - g) < 20) e.oil.push({ x, y: gg, t: -Math.abs(i) * 6, life: 720 + F.irnd(0, 200), ph: i & 3 }); }
    for (let i = 0; i < 16; i++) spark(e, L.x, g - 6, F.rnd(-3, 3), -F.rnd(1, 4), 30); }
  if (tm > 40 && tm < 70) { if (tm === 41) { F.anim(e, 'stoke'); F.sfx('cast'); } }
  if (tm >= 70) { e.ph = 2; L.held = false; F.anim(e, 'idle'); go('stalk'); e.dur = 30; }
}
