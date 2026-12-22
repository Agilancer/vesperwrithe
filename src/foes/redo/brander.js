// The Brander, remade (painted by tools/art/foes/redo/gaol/brander.mjs). He comes on with the hot iron and:
//   jab        up close: the iron drawn back to his hip, held; driven out with his weight behind it. Step back
//   fling      from further off: the iron raked back through the brazier and lifted loaded with coals, held; whipped
//              forward, and three coals fall in a spread about the hero and bounce once. Stand between them
// and two things of his own:
//   castBrand  the iron lifted in both fists, head down, held; pressed to the floor. The bell appears burning under
//              the hero's feet (a rune), spreads, and fire stands up out of it. Get off the bell
//   whirl      his ward. Swung at or crowded, he swings the brazier round himself on its chain: for a moment blows
//              are turned and whoever is inside the ring of coals is scorched. Then it hangs dead from his fist and he
//              heaves for breath: open, and no whirl again for a while. Step out, step back in
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_brander_s_' + n + '_' + i);
const EMBER = N('ember', 4), MARK = N('mark', 3), PYRE = N('pyre', 4);
const HIDE = ['#391a2e', '#532a34', '#713f39', '#915e3e', '#af8251'], RAG = ['#3a2232', '#593a41', '#7b5b4d', '#9e815c', '#c3a674'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const SPARK = ['#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'];
const FREE = { idle: 1, walk: 1, back: 1 }, SPEED = 0.55;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const near = (e, F, r, up) => Math.abs(F.dx(e)) < r && Math.abs(F.dy(e)) < up;
function glow(e, F, x, y) { let l = e.glow; if (!l) { l = e.glow = { x, y, a: 0.45, big: false, ent: { get broken() { return e.dead || e.dying; } } }; (F.G.lights || (F.G.lights = [])).push(l); } l.x = x; l.y = y; }
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.set[Math.min(s.set.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);

// ---- his fire
function coals(e, F, x, y) {
  const p = F.p, g = 0.16;
  for (let i = 0; i < 3; i++) { const T = 36 + i * 8, tx = p.x + (i - 1) * 18, ty = p.y - 4; F.shoot(e, { x, y, vx: F.clamp((tx - x) / T, -3, 3), vy: (ty - y - 0.5 * g * T * T) / T, g, r: 3, life: 120, dmg: Math.ceil(F.st(e).atk * 0.7), bounce: 1, frames: EMBER, dur: 3, glow: 10, onEnd: (s) => F.debris(s.x, s.y, 3, SPARK) }); }
  F.sfx('swing'); F.sfx('hiss');
}
function pyreRun(s, F) { const p = F.p; if (!s.hd && s.t > 3 && s.t < 18 && !p.dead && Math.abs(p.x - s.x) < 18 && p.y > s.y - 34 && p.y < s.y + 6) { F.hurt(s.dmg, s.x); s.hd = true; } }
function markRun(s, F) { if (s.t !== 30) return; s.dead = true; F.shoot(s.from, { x: s.x, y: s.y, r: -999, ghost: true, frames: PYRE, dur: 4, life: 26, dmg: s.dmg, glow: 26, think: pyreRun }); F.sfx('cast'); F.shake(2); F.debris(s.x, s.y - 8, 6, SPARK); }
function brand(e, F) {
  const p = F.p, tx = p.x, fy = F.floorAt(tx, p.y - 8, p.y + 120) ?? p.y;
  F.rune(tx, fy, 30, { w: 22 }); F.shoot(e, { x: tx, y: fy, r: -999, ghost: true, set: MARK, dur: 10, draw: drawHold, life: 34, dmg: dmgOf(e, F, 1.25), glow: 14, think: markRun });
  F.sfx('hiss'); F.shake(2);
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30, p = F.p;
  if (e.state === 'jab') { if (i === 2) F.telegraph(e, 'glint', 14, { hold: false }); else if (i === 5) F.sfx('stab'); }
  else if (e.state === 'fling') { if (i === 2) F.telegraph(e, 'glint', 14, { hold: false }); else if (i === 5) coals(e, F, x, y); }
  else if (e.state === 'castBrand') { if (i === 3) F.telegraph(e, 'heavy', 18, { hold: false }); else if (i === 6) brand(e, F); }
  else if (e.state === 'whirl') {
    if (i === 2) { F.sfx('chainrun'); F.sfx('swingHeavy'); }
    if (i >= 2 && i <= 5 && !e.whd && !p.dead && Math.abs(p.x - e.x) < 36 && Math.abs(p.y - e.y) < 44) { F.hurt(dmgOf(e, F, 0.7), e.x); e.whd = true; }
    if (i === 6) F.sfx('clank');
  }
}

function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx); F.face(e);
  if (!e.wcd && ((p.atk && adx < 82) || adx < 22) && Math.abs(F.dy(e)) < 44 && play(e, F, 'whirl')) { e.wcd = 320; e.whd = false; F.telegraph(e, 'heavy', 7, { hold: false }); return; }
  if (e.cd <= 0) {
    if (near(e, F, 42, 40)) { if (play(e, F, 'jab')) { e.cd = F.irnd(40, 80); return; } }
    else if (!e.bcd && adx > 50 && adx < 180 && Math.abs(F.dy(e)) < 60) { if (play(e, F, 'castBrand')) { e.cd = F.irnd(70, 110); e.bcd = 300; return; } }
    else if (adx > 70 && adx < 170 && F.seen(e, 4)) { if (play(e, F, 'fling')) { e.cd = F.irnd(70, 120); return; } }
  }
  const want = adx > 110 ? 1 : adx < 30 ? -1 : 0;
  if (!want) { if (e.state !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; } return; }
  if (e.state === 'idle') F.anim(e, 'walk'); e.state = want > 0 ? 'walk' : 'back';
  if (F.step(e, e.face * want * SPEED) !== 0) { F.anim(e, 'idle'); e.state = 'idle'; }
}

export default {
  kind: 'brander',
  stats: { fluid: 'blood' },
  cloth: [
    // the apron's strings behind, the rag at his neck, the tongs on their thong
    { at: 'strings', w: [2, 2, 2, 2, 2, 1], seg: 3, ramp: HIDE, fork: true, layer: 'back', g: 0.2, drag: 0.88, behind: -5, hold: 12 },
    { at: 'rag', w: [4, 4, 3, 3, 2], seg: 3, ramp: RAG, layer: 'back', g: 0.2, drag: 0.88, behind: -3, hold: 12 },
    { at: 'tongs', w: [1, 1, 1, 1, 1], seg: 2, ramp: HIDE, bob: { r: 2, ramp: IRON }, layer: 'front', g: 0.32, drag: 0.9, hold: 12 },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.55, embers: 0.06, cap: 12 },
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.kb = 0; e.pz = 0; e.wcd = 0; e.bcd = 100; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    glow(e, F, e.x + e.face * 30, e.y - 28);
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.wcd > 0) e.wcd--; if (e.bcd > 0) e.bcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    const h = an.hit && an.hit[i];
    if (s === 'jab' && h && !e.hd && F.strike(e, h, dmgOf(e, F))) e.hd = true;
    if (F.done(e)) rest(e, F, s === 'whirl' ? Math.max(e.cd, 24) : s === 'hurt' ? Math.max(e.cd, 12) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'whirl') { const i = F.frame(e); if (i >= 2 && i <= 5 && !(a && a.quiet)) { F.debris((p.x + e.x) / 2, e.y - 26, 5, SPARK); F.sfx('clank'); return false; } return true; }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.22 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 1.6; e.cd = Math.max(e.cd, 12);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3) { F.sfx('cast'); F.sfx('clank'); F.debris(e.x - e.face * 10, e.y - 8, 10, SPARK); } else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x - e.face * 8, e.y); } else if (i === 8) F.sfx('hiss'); }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
