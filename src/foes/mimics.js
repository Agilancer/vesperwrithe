// The Furniture: the castle's things, come alive. A chest that is a mouth, books that flock, a high-backed chair that
// bucks, an armoire that flings its hangers, a portrait that spits from the wall, a candelabrum that flings its flames,
// a longcase clock whose pendulum is a blade, a cheval glass that bursts into shards, a rug that rears, a weapon rack
// that hurls its spears, an eagle lectern that preaches pages, and a chandelier that drops and scuttles. A family
// module (contract: top of src/foes.js); art: tools/art/foes/mimics.mjs -> foe_mimics.
import { play, stride, blow, loosed, fr, lob, missile, puffAt, near, keepAt, family, glow, drawBlink } from './_dead.js';

const WOOD = ['#2a1810', '#4a2c18', '#6e4426', '#9a6436'], EBON = ['#160c17', '#271725', '#3c2734', '#583c46'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88'], GLASS = ['#1c2a48', '#2e4a74', '#6a9cc4', '#cce8f4'];
const K = {
  chestmimic: { name: 'Chest Mimic', areas: ['stacks', 'mirrors', 'keep', 'armoury', 'oubliette', 'ossuary'], hp: 30, atk: 12, def: 2, xp: 22, gold: [12, 30], w: 11, h: 18, spawn: 'place', bits: WOOD, weak: ['fire', 'crush'], resist: ['thrust', 'stab'] },
  folio: { name: 'Flying Folio', areas: ['stacks', 'chapel', 'observatory', 'mirrors', 'cloister'], hp: 6, atk: 6, def: 0, xp: 4, gold: [0, 2], w: 7, h: 18, fly: true, spawn: 'air', bloodless: true, bits: ['#151d47', '#23336b', '#c2a878', '#eadaac'], weak: ['fire', 'slash'] },
  chair: { name: 'Haunted Chair', areas: ['stacks', 'mirrors', 'keep', 'chapel'], hp: 22, atk: 10, def: 1, xp: 12, gold: [1, 6], w: 9, h: 44, spawn: 'edge', bloodless: true, bits: EBON, weak: ['fire', 'crush'] },
  armoire: { name: 'Armoire', areas: ['mirrors', 'keep', 'stacks'], hp: 44, atk: 12, def: 3, xp: 24, gold: [6, 18], w: 13, h: 60, spawn: 'edge', armour: true, rare: 0.4, bloodless: true, bits: EBON, weak: ['fire', 'crush'], resist: ['thrust', 'stab'] },
  portrait: { name: 'Portrait of a Lord', areas: ['mirrors', 'keep', 'stacks', 'chapel', 'spire'], hp: 18, atk: 9, def: 0, xp: 12, gold: [4, 12], w: 13, h: 42, spawn: 'place', fly: true, armour: true, bloodless: true, touch: 0, bits: ['#6e4312', '#a8721c', '#38151f', '#d9a633'], weak: ['fire', 'slash'] },
  candelabrum: { name: 'Walking Candelabrum', areas: ['chapel', 'stacks', 'keep', 'cloister', 'ossuary'], hp: 24, atk: 10, def: 1, xp: 14, gold: [2, 8], w: 8, h: 58, spawn: 'edge', bloodless: true, bits: IRON, weak: ['ice', 'crush'], resist: ['fire'] },
  caseclock: { name: 'Longcase Clock', areas: ['clock', 'keep', 'mirrors', 'stacks'], hp: 40, atk: 14, def: 2, xp: 22, gold: [4, 14], w: 9, h: 68, spawn: 'edge', bloodless: true, bits: WOOD, weak: ['crush', 'storm'], resist: ['slash', 'thrust'] },
  mirror: { name: 'Cheval Glass', areas: ['mirrors', 'keep', 'spire'], hp: 24, atk: 10, def: 1, xp: 15, gold: [3, 10], w: 11, h: 54, spawn: 'edge', bloodless: true, bits: GLASS, weak: ['crush'], resist: ['holy', 'dark', 'fire', 'ice'] },
  rug: { name: 'Creeping Rug', areas: ['keep', 'stacks', 'mirrors', 'oubliette'], hp: 16, atk: 9, def: 0, xp: 10, gold: [1, 5], w: 16, h: 10, spawn: 'edge', bloodless: true, bits: ['#5a1632', '#88263a', '#a8721c', '#d9a633'], weak: ['fire', 'slash'], resist: ['crush'] },
  weaponrack: { name: 'Weapon Rack', areas: ['armoury', 'keep', 'oubliette'], hp: 30, atk: 11, def: 2, xp: 16, gold: [3, 10], w: 13, h: 52, spawn: 'edge', bloodless: true, bits: WOOD, weak: ['fire', 'crush'], resist: ['thrust', 'stab'] },
  lectern: { name: 'Eagle Lectern', areas: ['chapel', 'stacks', 'cloister', 'spire'], hp: 26, atk: 10, def: 1, xp: 15, gold: [3, 10], w: 9, h: 54, spawn: 'edge', bloodless: true, bits: ['#2b1919', '#6b4421', '#b58d3e', '#dcbf6c'], weak: ['storm', 'crush'], resist: ['slash'] },
  chandelier: { name: 'Chandelier', areas: ['keep', 'mirrors', 'chapel', 'stacks', 'ossuary'], hp: 22, atk: 11, def: 1, xp: 14, gold: [2, 8], w: 14, h: 26, spawn: 'ceiling', fly: true, bloodless: true, bits: IRON, weak: ['crush', 'ice'], resist: ['fire'] },
};

const AI = {};
const done = (e, F, lo = 40, hi = 80) => { if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(lo, hi); play(e, F, 'idle'); return true; } return false; };
const aimAt = (F, x, y, sp, up = 30) => { const a = Math.atan2(F.p.y - up - y, F.p.x - x); return [Math.cos(a) * sp, Math.sin(a) * sp]; };
// a ground walker comes on to within r and then does its turn
const comeOn = (e, F, r) => { F.face(e); play(e, F, 'walk'); if (!stride(e, F)) play(e, F, 'idle'); return near(e, F, r, 30); };

// a chest, still, until he comes close (or strikes it): then it wakes, and hops after him, and bites
AI.chestmimic = {
  init(e, F) { e.state = 'sleep'; e.harmless = true; play(e, F, 'sleep'); },
  hit(e) { if (e.state === 'sleep') { e.state = 'wake'; e.woke = true; } },
  noReel: (e) => e.state === 'sleep' || e.state === 'wake',
  think(e, F) {
    if (e.state === 'sleep') { if (near(e, F, 46, 30) || e.woke) { e.state = 'wake'; } else return; }
    if (e.state === 'wake') { if (e.anim !== 'wake') { play(e, F, 'wake'); F.sfx('door'); F.face(e); } if (F.done(e)) { e.harmless = false; e.state = 'idle'; e.cd = 10; play(e, F, 'idle'); } return; }
    if (e.state === 'bite') { stride(e, F); blow(e, F); if (fr(e, F) === 3 && !e.clap) { e.clap = 1; F.sfx('thud'); } return void done(e, F, 30, 60); }
    e.cd--; e.clap = 0;
    if (comeOn(e, F, 44) && e.cd <= 0) { e.state = 'bite'; play(e, F, 'bite'); F.sfx('groan'); }
    else if (e.anim === 'walk' && fr(e, F) === 1 && e.hopAt !== e.at >> 4) { e.hopAt = e.at >> 4; F.sfx('step'); }
  },
};

// they come in a flock, wheeling round him each on its own beat; one at a time darts in and snaps shut
AI.folio = {
  init(e, F) { e.ph = F.rnd(0, 6.28); e.rad = F.rnd(50, 80); if (!e.kin) for (let i = 0; i < 2; i++) F.spawn('folio', e.x + (i ? 14 : -14), e.y + (i ? -10 : 8), { kin: 1, lv: e.lv }); },
  think(e, F) {
    if (e.state === 'dart') {
      e.run++; F.fly(e, F.p.x, F.p.y - 30, 0.25, 3); F.face(e);
      if (e.anim !== 'snap' && (F.dist(e) < 34 || e.run > 50)) play(e, F, 'snap');
      if (e.anim === 'snap') { blow(e, F); if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(120, 220); e.vx = -e.vx; play(e, F, 'walk'); } } return;
    }
    e.cd--; const a = e.t * 0.035 + e.ph, p = F.p; F.fly(e, p.x + Math.cos(a) * e.rad, p.y - 46 + Math.sin(a * 1.7) * 22, 0.08, 1.6); play(e, F, 'walk'); F.face(e);
    if (e.cd <= 0 && F.seen(e)) { e.state = 'dart'; e.run = 0; play(e, F, 'walk'); F.sfx('swing'); }
  },
};

// walks up on its legs; rears on its back legs, front legs pawing, and stamps down
AI.chair = (e, F) => {
  if (e.state === 'buck') { stride(e, F); blow(e, F); if (fr(e, F) === 3 && !e.clap) { e.clap = 1; F.sfx('thud'); F.shake(2); } return void done(e, F, 40, 80); }
  e.cd--; e.clap = 0;
  if (comeOn(e, F, 40) && e.cd <= 0) { e.state = 'buck'; play(e, F, 'buck'); F.sfx('door'); }
};

// lumbers to a distance; its doors fly open on the dark and three coat-hangers come out spinning at him
AI.armoire = (e, F) => {
  if (e.state === 'hurl') {
    const q = loosed(e, F);
    if (q) { for (let i = 0; i < 3; i++) { const [vx, vy] = lob(q[0], q[1], F.p.x + (i - 1) * 24, F.p.y - 20, 34 + i * 6, 0.08); missile(e, F, 'hanger', { x: q[0], y: q[1] - i * 6, vx: F.clamp(vx, -3.6, 3.6), vy, g: 0.08, r: 5, life: 140, parry: true, dmg: Math.ceil(F.st(e).atk * 0.7) }); } F.sfx('door'); }
    return void done(e, F, 110, 160);
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 190 && F.seen(e)) { e.state = 'hurl'; play(e, F, 'hurl'); return; }
  if (keepAt(e, F, 80, 140) && (e.t & 15) === 0) { F.sfx('thud'); F.shake(1); }
};

// hung high on the wall, far above a man's head; its painted eyes follow him and the mouth spits paint
AI.portrait = {
  init(e, F) { e.y -= 66; e.hx = e.x; e.hy = e.y; },
  think(e, F) {
    e.x = e.hx; e.y = e.hy; e.vx = e.vy = 0; F.face(e);   // it hangs face out of the wall; the lord in it turns his eyes on him
    if (e.state === 'spit') { const q = loosed(e, F); if (q) { const [vx, vy] = aimAt(F, q[0], q[1], 2.6, 26); missile(e, F, 'paint', { x: q[0], y: q[1], vx, vy, g: 0.02, r: 3, life: 160, parry: true }); F.sfx('squelch'); } return void done(e, F, 90, 150); }
    e.cd--; if (e.cd <= 0 && F.dist(e) < 230 && F.seen(e)) { e.state = 'spit'; play(e, F, 'spit'); }
  },
};

// comes on stalking on its tripod, its candles burning; rears back and whips forward, and its flames fly and burn
// where they land
AI.candelabrum = (e, F) => {
  glow(e, F, e.x, e.y - 56, true);
  if (e.state === 'fling') {
    const q = loosed(e, F);
    if (q) { for (let i = 0; i < 3; i++) { const t = 30 + i * 8, [vx, vy] = lob(q[0], q[1], F.p.x + (i - 1) * 18, F.p.y, t, 0.12); const s = missile(e, F, 'flame', { x: q[0] + (i - 1) * 8, y: q[1], vx: F.clamp(vx, -3.4, 3.4), vy, g: 0.12, r: 4, life: 150 }); s.onEnd = burn; s.src = e; s.flipX = false; } F.sfx('candle'); }
    return void done(e, F, 100, 150);
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 180 && F.seen(e)) { e.state = 'fling'; play(e, F, 'fling'); return; }
  keepAt(e, F, 70, 120);
};
function burn(s, F) { const e = s.src; if (!e || s.t > s.life) return; const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null) return; puffAt(e, F, 'burn', s.x, f - 8, { r: 7, dmg: Math.ceil(s.dmg * 0.5), pierce: true }); }

// stumps up on its plinth, ticking; opens its door and draws the pendulum back, and sweeps it out like a scythe
AI.caseclock = (e, F) => {
  if (e.state === 'swing') { blow(e, F); if (fr(e, F) === 3 && !e.clap) { e.clap = 1; F.sfx('swingHeavy'); } return void done(e, F, 60, 100); }
  e.cd--; e.clap = 0; if ((e.t % 30) === 0 && F.seen(e)) F.sfx('tick');
  if (comeOn(e, F, 52) && e.cd <= 0) { e.state = 'swing'; play(e, F, 'swing'); F.sfx('door'); }
};

// glides at a distance; cracks run across its glass and light, and it bursts: the shards fly. The frame stands empty
// a while (it cannot hurt), then the glass mends
AI.mirror = (e, F) => {
  if (e.state === 'burst') {
    const q = loosed(e, F);
    if (q) { const a0 = Math.atan2(F.p.y - 30 - q[1], F.p.x - q[0]); for (let i = -2; i <= 2; i++) missile(e, F, 'glass', { x: q[0], y: q[1] + i * 4, vx: Math.cos(a0 + i * 0.16) * 3.6, vy: Math.sin(a0 + i * 0.16) * 3.6, r: 3, life: 100, dmg: Math.ceil(F.st(e).atk * 0.6) }); F.sfx('hit'); F.shake(2); e.harmless = true; }
    if (F.done(e)) { e.state = 'empty'; e.wait = 70; } return;
  }
  if (e.state === 'empty') { if (--e.wait <= 0) { e.state = 'mend'; play(e, F, 'mend'); } return; }
  if (e.state === 'mend') { if (F.done(e)) { e.harmless = false; e.state = 'idle'; e.cd = F.irnd(60, 100); play(e, F, 'idle'); } return; }
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 200 && Math.abs(F.dy(e)) < 60 && F.seen(e)) { e.state = 'burst'; play(e, F, 'burst'); return; }
  keepAt(e, F, 90, 140);
};

// lies flat; creeps along in folds; rears its end up like a hood and falls over him
AI.rug = (e, F) => {
  if (e.state === 'wrap') { stride(e, F); blow(e, F); return void done(e, F, 50, 90); }
  e.cd--;
  if (comeOn(e, F, 44) && e.cd <= 0) { e.state = 'wrap'; play(e, F, 'wrap'); F.sfx('groan'); }
};

// shuffles to a distance; a spear rises out of the rack and it hurls it at him
AI.weaponrack = (e, F) => {
  if (e.state === 'hurl') {
    const q = loosed(e, F);
    if (q) { const [vx, vy] = aimAt(F, q[0], q[1], 4.6, 30); missile(e, F, 'spear', { x: q[0], y: q[1], vx, vy, g: 0.03, r: 4, life: 140, stick: 40, parry: true }); F.sfx('swing'); }
    return void done(e, F, 80, 130);
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 210 && F.seen(e)) { e.state = 'hurl'; play(e, F, 'hurl'); return; }
  keepAt(e, F, 90, 150);
};

// hops to a distance; the eagle throws back its head and spreads its wings and the pages fly, turning after him;
// close by, it pecks
AI.lectern = (e, F) => {
  if (e.state === 'preach') {
    const q = loosed(e, F);
    if (q) { for (let i = 0; i < 3; i++) missile(e, F, 'page', { x: q[0], y: q[1], vx: e.face * (0.6 + i * 0.5), vy: -1.4 + i * 0.5, r: 4, life: 200, home: 0.05, parry: true, dmg: Math.ceil(F.st(e).atk * 0.7) }); F.sfx('cast'); }
    return void done(e, F, 100, 150);
  }
  if (e.state === 'peck') { blow(e, F); return void done(e, F, 40, 70); }
  F.face(e); e.cd--;
  if (e.cd <= 0 && near(e, F, 40, 30)) { e.state = 'peck'; play(e, F, 'peck'); return; }
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 200 && F.seen(e)) { e.state = 'preach'; play(e, F, 'preach'); return; }
  keepAt(e, F, 70, 130);
};

// hangs from the vault, high over his head, its candles lit; it drops when he passes beneath, lands on its arms and
// scuttles after him, and stabs down with its front legs
AI.chandelier = {
  init(e, F) {
    if (e.spawned === 'ceiling') e.y += 24;   // its chain goes up into the vault
    const f = F.floorAt(e.x, e.y, e.y + 400); if (e.spawned !== 'ceiling' || f === null || f - e.y < 60) { e.state = 'idle'; e.ground = f !== null; if (f !== null) e.y = f; play(e, F, 'idle'); return; }   // too low a vault: it is already down
    e.state = 'hang'; e.harmless = true; play(e, F, 'hang');
  },
  hit(e) { if (e.state === 'hang') e.state = 'drop'; },
  noReel: (e) => e.state === 'hang' || e.state === 'drop',
  think(e, F) {
    glow(e, F, e.x, e.y - 20, true);
    if (e.state === 'hang') { if (Math.abs(F.dx(e)) < 36 && F.dy(e) > 0 && F.dy(e) < 300) e.state = 'drop'; else return; }
    if (e.state === 'drop') {
      if (e.anim !== 'drop') { play(e, F, 'drop'); e.harmless = false; e.vy = 0; F.sfx('door'); }
      e.vy = Math.min(6, e.vy + 0.3); const f = F.floorAt(e.x, e.y, e.y + e.vy + 1);
      if (!e.struck && F.strike(e, FALL)) e.struck = true;
      if (f !== null) { e.y = f; e.vy = 0; e.ground = true; e.state = 'idle'; e.cd = 30; play(e, F, 'idle'); F.sfx('thud'); F.shake(4); return; }
      e.y += e.vy; return;
    }
    if (e.state === 'lunge') { stride(e, F); blow(e, F); return void done(e, F, 40, 80); }
    e.cd--; e.struck = false;
    if (comeOn(e, F, 46) && e.cd <= 0) { e.state = 'lunge'; play(e, F, 'lunge'); F.sfx('candle'); }
  },
  // killed hanging or dropping, it comes down with its legs drawn in (the death's second frame held while it falls)
  // and lands broken on the floor; killed on its feet, it falls where it stands
  dieThink(e, F) {
    if (!e.ground) {
      if (e.at < 4) return;
      e.vy = Math.min(6, Math.max(0, e.vy || 0) + 0.3); const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 2);
      if (f !== null) { e.y = f; e.vy = 0; e.ground = true; if (e.at < 9) e.at = 9; F.sfx('thud'); return; }
      e.y += e.vy; if (e.at > 8) e.at = 8; if (e.y > F.G.rh + 40) F.gone(e); return;
    }
    if (F.done(e)) F.gone(e);
  },
};
const FALL = [-14, -26, 28, 28];

const fam = family('mimics', 'The Furniture', K, AI, { deathSfx: 'door' });
const die0 = fam.die;
// what is made of wood goes to splinters, glass to a crash
fam.die = (e, F) => { const r = die0(e, F); if (e.kind === 'mirror') F.sfx('hit'); else puffAt(e, F, 'splinter', e.x, e.y - 16); F.shake(2); return r; };
export default fam;
