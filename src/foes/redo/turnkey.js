// The Turnkey, remade (painted by tools/art/foes/redo/gaol/turnkey.mjs). He lights his way with the lantern, keeps the
// hero at the end of his catchpole (he backs off when crowded, comes on when left), and:
//   poke    the pole drawn back level along his ribs, held; thrust out its whole length at the throat. Step back out
//           of its reach, or inside it
// and two things of his own:
//   snatch  the pole lifted high over his shoulder, its jaws sprung wide, held longer; brought down and out. If the
//           collar shuts on the hero he is hauled in hand over hand and thrown down behind the turnkey. Get out from
//           under it as it comes down (back, or past him)
//   dazzle  his ward. Swung at from the front, he throws the lantern's shutter open in the hero's face: for a moment
//           every blow from the front goes wide. Then he is blinking too, the lantern lowered: open, and he cannot do
//           it again for a while. It does nothing for his back
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const HIDE = ['#391a2e', '#532a34', '#713f39', '#915e3e', '#af8251'], BRASS = ['#44212c', '#6d3b37', '#995f3f', '#c18b4a', '#e4bb68'], RAG = ['#3a2232', '#593a41', '#7b5b4d', '#9e815c', '#c3a674'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const SPARK = ['#ffc23c', '#fff3a8', '#ffffff'];
const FREE = { idle: 1, walk: 1, back: 1 }, SPEED = 0.6, LO = 36, HI = 54;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const near = (e, F, r, up) => Math.abs(F.dx(e)) < r && Math.abs(F.dy(e)) < up;
// the lantern's light on the room (the family's glow: a light that goes out with him)
function glow(e, F, x, y) { let l = e.glow; if (!l) { l = e.glow = { x, y, a: 0.45, big: false, ent: { get broken() { return e.dead || e.dying; } } }; (F.G.lights || (F.G.lights = [])).push(l); } l.x = x; l.y = y; }

function onKey(e, F, i) {
  if (e.state === 'poke') { if (i === 2) F.telegraph(e, 'glint', 14, { hold: false }); else if (i === 5) F.sfx('stab'); }
  else if (e.state === 'snatch') { if (i === 3) { F.telegraph(e, 'heavy', 18, { hold: false }); F.sfx('chainrun'); } else if (i === 6) F.sfx('swingHeavy'); }
  else if (e.state === 'dazzle') { if (i === 1) { F.sfx('clank'); F.debris(e.x + e.face * 22, e.y - 38, 6, SPARK); } else if (i === 6) F.sfx('creak'); }
}

function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx); F.face(e);
  if (!e.dcd && p.atk && adx < 70 && Math.abs(F.dy(e)) < 44 && play(e, F, 'dazzle')) { e.dcd = 300; return; }
  if (e.cd <= 0 && adx > 18 && near(e, F, 62, 40)) {
    const mv = !e.scd && adx > 30 ? 'snatch' : 'poke';
    if (play(e, F, mv)) { e.cd = F.irnd(40, 70); if (mv === 'snatch') e.scd = 260; return; }
  }
  // the end of the pole is where he wants him
  const want = adx > HI ? 1 : adx < LO ? -1 : 0;
  if (!want) { if (e.state !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; } return; }
  if (e.state === 'idle') F.anim(e, 'walk'); e.state = want > 0 ? 'walk' : 'back';
  if (F.step(e, e.face * want * SPEED) !== 0) { F.anim(e, 'idle'); e.state = 'idle'; }
  else if ((e.t & 63) === 0 && F.seen(e, 20)) F.sfx('chainrun');   // his keys
}

export default {
  kind: 'turnkey',
  stats: { fluid: 'blood' },
  cloth: [
    // the great ring of keys at his belt, a rag beside it, the cap's strap
    { at: 'keys', w: [1, 1, 1, 1, 1], seg: 2, ramp: IRON, bob: { r: 3, ramp: BRASS }, layer: 'front', g: 0.34, drag: 0.9, hold: 12 },
    { at: 'rag', w: [4, 4, 4, 3, 3, 2], seg: 3, ramp: RAG, layer: 'back', g: 0.2, drag: 0.88, behind: -4, hold: 12 },
    { at: 'strap', w: [2, 2, 2, 1], seg: 2, ramp: HIDE, layer: 'back', g: 0.2, drag: 0.88, behind: -2, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.kb = 0; e.pz = 0; e.dcd = 0; e.scd = 120; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p;
    glow(e, F, e.x + e.face * 16, e.y - 30);
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dcd > 0) e.dcd--; if (e.scd > 0) e.scd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    const h = an.hit && an.hit[i];
    if (s === 'poke') { if (h && !e.hd && F.strike(e, h, dmgOf(e, F))) e.hd = true; }
    else if (s === 'snatch') {
      if (h && !e.hd && F.strike(e, h, dmgOf(e, F, 0.6))) { e.hd = true; e.caught = 22; F.sfx('clang'); }
      if (e.caught > 0 && !p.dead) {
        // the collar has him: in along the pole, and at the end of it thrown down behind
        e.caught--; const to = e.x + e.face * 14, d = to - p.x;
        if (e.caught > 6) { if (Math.abs(d) > 2 && !F.wallAt(p.x + sgn(d) * 6, p.y, 6, 40)) p.x += sgn(d) * Math.min(3, Math.abs(d)); }
        else if (e.caught === 6) { F.hurt(dmgOf(e, F, 0.9), e.x + e.face * 30); p.vx = -e.face * 4.5; p.vy = -3.6; p.onGround = false; F.shake(3); F.sfx('thud'); }
      }
    } else e.caught = 0;
    if (F.done(e)) { e.caught = 0; rest(e, F, s === 'dazzle' ? Math.max(e.cd, 20) : s === 'hurt' ? Math.max(e.cd, 12) : undefined); }
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'dazzle') { const i = F.frame(e); if (i >= 1 && i <= 5 && (p.x - e.x) * e.face > 0 && !(a && a.quiet)) { F.debris((p.x + e.x) / 2, e.y - 36, 4, SPARK); return false; } return true; }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; e.caught = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 12);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.caught = 0; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('clank'); else if (i === 3) F.sfx('chainrun'); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
