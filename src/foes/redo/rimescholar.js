// The Rime Scholar, remade (painted by tools/art/foes/redo/casters/rimescholar.mjs). He keeps a long way off and his
// two old lessons, taken in turn:
//   cast     the staff couched like a spear and drawn back, a sightline drawn to him, held; one lance thrown where he
//            is going (step off the line, or put it out with a blade)
//   volley   the staff upright over his head, three shards drawn out of the air before him, held; then three lances
//            in a fan, one after another (between them, or under them)
// and two things of his own:
//   castIce  he crouches and sets the shard to the floor like a pen, rime creeping from it (held, a rune along the
//            ground); then black ice runs out along the floor: its crest bites as it passes (jump it) and the sheet it
//            leaves carries whoever stands on it along the way he was going, a good while
//   freeze   his ward. Crowded or swung at, he hugs the staff and the ice closes over him: blows only chip it (two
//            chips crack it through), and cracked through, or left alone long enough, it bursts outward in shards
//            after a white flash (stand off). Then he is bent and shivering, open, and has no more of it for a while
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { begin, playing, open as spent, pays } from '../_beats.js';
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_rimescholar_s_' + n + '_' + i);
const LANCE = N('lance', 16), CREST = N('crest', 3), SHEET = N('sheet', 2), BIT = N('bit', 4);
const GOWN = ['#1c2964', '#2c468d', '#476db1', '#73a1cc', '#b3dbe6'], SNOW = ['#405495', '#6781bc', '#99b5d9', '#cbe4ec', '#efffff'], WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'];
const CHIP = ['#2e6c94', '#8cc4d2', '#cceeee', '#f4ffff'];
const DONE = [['spent', 'idle', 52]];   // three spells said: it must get its breath, and that is the time to be at it
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 60, FAR = 220, TAU = Math.PI * 2;
const sgn = (v) => (v < 0 ? -1 : 1);
const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / TAU) * n) % n) + n) % n;
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
// something to do n ticks on: an unseen timer among his shots, void if he falls or is struck out of the spell
function later(e, F, n, fn) { const st = e.state; F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, draw: () => {}, life: n + 2, think: (s) => { if (s.t === n) { s.dead = true; if (!e.dead && !e.dying && e.state === st) fn(); } } }); }

// ---- his ice
const drawAngled = (ctx, s, sx, sy, F) => { if (!s.stuck) s.ai = angIx(s.vx, s.vy, 16); F.drawFrame(ctx, s, LANCE[s.ai], sx, sy, false, null); };
const lance = (e, F, x, y, vx, vy) => { F.shoot(e, { x, y, vx, vy, r: 4, stick: 30, parry: true, draw: drawAngled, life: 120, onEnd: (s) => F.debris(s.x, s.y, 3, CHIP) }); F.sfx('stab'); };
// the sheet: it carries him who stands on it the way he was going (once a tick, however many pieces he stands on)
const drawSheet = (ctx, s, sx, sy, F) => { if (s.life - s.t < 24 && (s.t >> 1) & 1) return; F.drawFrame(ctx, s, s.one, sx, sy, false, null); };
function sheetRun(s, F) {
  const p = F.p, G = F.G; if (p.dead || !p.onGround || Math.abs(p.x - s.x) > 17 || Math.abs(p.y - s.y) > 6 || G.rimeSlip === G.tick) return;
  G.rimeSlip = G.tick; const d = sgn(p.vx || p.face || 1);
  if (!F.wallAt(p.x + d * 8, p.y, 6, 40) && F.floorAt(p.x + d * 1.3, p.y - 4, p.y + 4) !== null) p.x += d * 1.3;
}
function crestRun(s, F) {
  const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; return; } s.y = f;
  if (Math.abs(s.x - s.laid) >= 28) { s.laid = s.x; F.shoot(s.from, { x: s.x - s.vx * 4, y: f, r: -999, ghost: true, one: SHEET[(s.n = (s.n || 0) + 1) & 1], draw: drawSheet, life: 210, dmg: 0, think: sheetRun }); }
}
function blackIce(e, F, x) {
  const f = F.floorAt(x, e.y - 20, e.y + 20) ?? e.y;
  F.shoot(e, { x, y: f, vx: e.face * 2.6, r: 6, ghost: true, frames: CREST, dur: 3, life: 64, laid: x - e.face * 30, flip: e.face < 0, dmg: dmgOf(e, F, 0.8), think: crestRun });
  F.sfx('grind'); F.debris(x, f - 3, 5, CHIP);
}
function burst(e, F) {
  const p = F.p; F.sfx('clang'); F.sfx('stab'); F.shake(3); F.debris(e.x, e.y - 30, 12, CHIP);
  if (!p.dead && Math.abs(p.x - e.x) < 40 && Math.abs(p.y - e.y) < 52) F.hurt(dmgOf(e, F, 0.9), e.x);
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (i / 6); F.shoot(e, { x: e.x + Math.cos(a) * 14, y: e.y - 30 + Math.sin(a) * 20, vx: Math.cos(a) * 2.8, vy: Math.sin(a) * 2.4 - 0.6, g: 0.12, r: 3, frames: BIT, dur: 3, life: 34, dmg: dmgOf(e, F, 0.5) }); }
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30, p = F.p;
  if (e.state === 'cast') {
    if (i === 3) { F.telegraph(e, 'glint', 16, { hold: false }); F.rune(x, y, 20, { to: [p.x, p.y - 30] }); }
    else if (i === 6) { const [vx, vy] = F.leadAim(x, y, 4.4, 0.3); lance(e, F, x, y, vx, vy); }
  } else if (e.state === 'volley') {
    if (i === 3) F.telegraph(e, 'glint', 20, { hold: false });
    else if (i === 6) { const a0 = Math.atan2(p.y - 30 - y, p.x - x); [-0.3, 0, 0.3].forEach((d, k) => later(e, F, 1 + k * 13, () => lance(e, F, x, y, Math.cos(a0 + d) * 3.9, Math.sin(a0 + d) * 3.9))); }
  } else if (e.state === 'castIce') {
    if (i === 3) { F.telegraph(e, 'heavy', 18, { hold: false }); F.rune(e.x + e.face * 90, e.y, 24, { w: 60 }); }
    else if (i === 6) blackIce(e, F, x);
  } else if (e.state === 'freeze') { if (i === 2) { e.frozen = true; F.sfx('grind'); F.debris(e.x, e.y - 20, 6, CHIP); } else if (i === 5) F.sfx('tell'); else if (i === 6) { e.frozen = false; burst(e, F); } }
}
function freeze(e, F) {
  if (!play(e, F, 'freeze')) return false;
  e.fcd = 380; e.fzT = 96; e.chip = 0; e.fz = 'hold'; e.dg = 150; F.face(e); return true;
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  const swung = p.atk && adx < 84 && Math.abs(F.dy(e)) < 44;
  if (!e.fcd && (swung || adx < NEAR - 16) && Math.abs(F.dy(e)) < 44) { F.face(e); if (freeze(e, F)) return; }
  if (e.state === 'flee' || e.state === 'drift') {
    if (--e.drT <= 0 || !F.walk(e, SPEED)) { F.face(e); rest(e, F); e.drCd = F.irnd(16, 36); }
    return;
  }
  if (adx < NEAR && !(e.dg > 0)) {
    e.dg = 150;
    if (F.disengage(e, true)) { if (e.mv && e.mv.k !== 'ward') e.mv.after = (q) => { F.face(q); q.cd = Math.min(q.cd, 8); }; return; }
    e.face = -sgn(dx); F.anim(e, 'walk'); e.state = 'flee'; e.drT = 36; return;
  }
  if (adx > FAR) { F.face(e); if (e.state !== 'walk') { F.anim(e, 'walk'); e.state = 'walk'; } if (!F.walk(e, SPEED)) rest(e, F); return; }
  if (e.state === 'walk') rest(e, F);
  F.face(e);
  if (e.cd <= 0) {
    const G = F.G, now = G.tick || 0;
    if (now - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(10, 24); return; }   // another of the coven has just cast: wait a breath
    if (!level(e, F, 120, 60)) { e.cd = 20; return; }
    const mv = !e.icd && adx < 150 && level(e, F, 24, 24) ? 'castIce' : (e.pat ^= 1) ? 'cast' : 'volley';
    if (play(e, F, mv)) { G.covenAt = now; G.covenBy = e; e.cd = Math.round(F.irnd(80, 120) * 0.95); if (mv === 'castIce') e.icd = 320; }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 24) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(24, 40);
}

const thawed = (e) => !e.frozen;

export default {
  kind: 'rimescholar',
  stats: { fluid: 'frost', bits: ['#2c468d', '#73a1cc', '#cceeee', '#7a234d'] },
  cloth: [
    // his beard, the long scarf down his back, the gown's two tippets
    { at: 'scarf', w: [3, 3, 3, 3, 3, 3, 3, 3, 3, 2], seg: 3, ramp: WINE, fringe: 2, layer: 'back', g: 0.14, drag: 0.9, behind: -4, hold: 12, when: thawed },
    { at: 'tipF', w: [4, 4, 4, 4, 3, 3], seg: 3, ramp: GOWN, alt: SNOW, hem: 2, layer: 'back', g: 0.26, drag: 0.87, behind: -5, hold: 12, when: thawed },
    { at: 'tipN', w: [4, 4, 4, 4, 4, 3, 3], seg: 3, ramp: GOWN, alt: SNOW, hem: 2, layer: 'front', g: 0.28, drag: 0.87, behind: -5, hold: 12, when: thawed },
    { at: 'beard', w: [5, 5, 4, 4, 3, 2], seg: 2, ramp: SNOW, layer: 'front', g: 0.24, drag: 0.86, hold: 12, when: thawed },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(24, 90); e.kb = 0; e.pz = 0; e.fcd = 0; e.icd = 70; e.dg = 0; e.drCd = 0; e.pat = 0; e.fi = -1; },
  think(e, F) {
    if (playing(e, F)) { if (e.cd > 0) e.cd--; return; } if (e.state === 'idle' && e.anim !== 'idle') { F.anim(e, 'idle'); e.fi = -1; }
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.fcd > 0) e.fcd--; if (e.icd > 0) e.icd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (s === 'freeze' && e.fz === 'hold' && i >= 2) {
      // the block stands (whole, or chipped) till it is cracked through or its time is out; then the flash and the burst
      const k = e.chip >= 1 ? 4 : 3;
      if (e.chip >= 2 || --e.fzT <= 0) { e.fz = 'go'; e.at = startOf(an, 5); } else if (i >= k) e.at = startOf(an, k) + 1; else if (e.chip >= 1) e.at = startOf(an, 4);
    }
    if (F.done(e) && s === 'castIce') { rest(e, F); begin(e, F, DONE); return; }
    if (F.done(e)) rest(e, F, s === 'freeze' ? Math.max(e.cd, 20) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'freeze') {
      const i = F.frame(e);
      if (i >= 2 && i <= 5) { if (!(a && a.quiet)) { if (e.fz === 'hold') e.chip++; F.sfx('clank'); F.debris((p.x + e.x) / 2, e.y - 30, 5, CHIP); } return false; }
      return true;
    }
    pays(e, F, dmg, a); if (e.hp - dmg <= 0 || spent(e)) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.frozen = false; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('grind'); else if (i === 5) { F.sfx('clang'); F.sfx('stab'); F.shake(2); F.debris(e.x + e.face * 8, e.y - 6, 10, CHIP); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
