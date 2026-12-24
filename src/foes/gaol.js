// The Gaol: the castle's prisoners and their keepers. Convicts swinging the ball they are chained to, a headsman and
// his axe, a brander with a hot iron, turnkeys with lantern and catchpole, an iron maiden that hops after you, a
// wretch still locked in his pillory, a hangman's noose, a flagellant's cat, a manacled brute, an inquisitor's censer,
// starvelings gone to all fours, and the crossbowmen of the walls. A family module (contract: top of src/foes.js);
// art: tools/art/foes/gaol.mjs -> foe_gaol. They are flesh: they bleed, and nothing in particular saves them.
import { play, stride, blow, loosed, fr, lob, missile, near, ahead, keepAt, family, glow, puffAt } from './_dead.js';

const RAG = ['#31241b', '#513d2b', '#755d3e', '#a5785c'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88'];
const K = {
  convict: { name: 'Chained Convict', areas: ['oubliette', 'undercroft', 'keep'], hp: 18, atk: 9, def: 0, xp: 9, gold: [1, 5], w: 7, h: 50, spawn: 'edge', bits: RAG },
  headsman: { name: 'Headsman', areas: ['oubliette', 'undercroft', 'spire'], hp: 42, atk: 16, def: 1, xp: 22, gold: [6, 16], w: 9, h: 64, spawn: 'edge', reel: 6, bits: RAG },
  brander: { name: 'Brander', areas: ['oubliette', 'undercroft'], hp: 20, atk: 9, def: 1, xp: 11, gold: [2, 7], w: 8, h: 50, spawn: 'edge', resist: ['fire'], bits: RAG },
  turnkey: { name: 'Turnkey', areas: ['oubliette', 'undercroft', 'keep', 'armoury'], hp: 22, atk: 9, def: 1, xp: 11, gold: [3, 9], w: 7, h: 54, spawn: 'edge', bits: RAG },
  ironwidow: { name: 'Iron Widow', areas: ['oubliette', 'undercroft', 'mirrors', 'keep'], hp: 30, atk: 14, def: 3, xp: 18, gold: [4, 12], w: 9, h: 52, spawn: 'edge', bloodless: true, bits: IRON, weak: ['crush', 'storm'], resist: ['slash', 'thrust', 'stab', 'whip'], armour: true },
  pillory: { name: 'Pilloried Wretch', areas: ['undercroft', 'oubliette', 'cloister'], hp: 18, atk: 10, def: 1, xp: 10, gold: [1, 5], w: 9, h: 42, spawn: 'edge', bits: RAG },
  hangman: { name: 'Hangman', areas: ['oubliette', 'keep', 'spire', 'cloister'], hp: 18, atk: 8, def: 0, xp: 11, gold: [2, 8], w: 7, h: 58, spawn: 'edge', bits: RAG },
  flagellant: { name: 'Flagellant', areas: ['chapel', 'oubliette', 'cloister'], hp: 20, atk: 9, def: 0, xp: 10, gold: [1, 6], w: 7, h: 52, spawn: 'edge', resist: ['holy'], bits: ['#554037', '#8c7454', '#c2a878', '#eadaac'] },
  brute: { name: 'Manacled Brute', areas: ['oubliette', 'keep', 'undercroft'], hp: 48, atk: 15, def: 1, xp: 24, gold: [4, 12], w: 11, h: 70, spawn: 'edge', reel: 5, touch: 0.3, bits: RAG },
  inquisitor: { name: 'Inquisitor', areas: ['chapel', 'spire', 'oubliette'], hp: 22, atk: 9, def: 0, xp: 13, gold: [5, 12], w: 7, h: 62, spawn: 'edge', resist: ['holy'], weak: ['dark'], bits: ['#09050f', '#271725', '#3c2734', '#a8721c'] },
  starveling: { name: 'Starveling', areas: ['oubliette', 'undercroft'], hp: 10, atk: 7, def: 0, xp: 6, gold: [0, 2], w: 10, h: 24, spawn: 'edge', bits: RAG },
  boltwarden: { name: 'Bolt Warden', areas: ['keep', 'armoury', 'undercroft', 'oubliette'], hp: 18, atk: 10, def: 1, xp: 11, gold: [3, 9], w: 7, h: 54, spawn: 'edge', bits: RAG },
};

const AI = {};
const done = (e, F, lo = 40, hi = 80) => { if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(lo, hi); return true; } return false; };
// a stroke that lands on the floor: shake and dust on the animation's slam frame
function slam(e, F, x, n = 5) { const a = F.an(e), i = fr(e, F); if (a && a.slam === i && e.sl !== i) { e.sl = i; F.shake(n); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * x, e.y - 2); } if (a && a.slam !== i) e.sl = -1; }

// keeps to the end of his chain; swings the ball round over his head and flings it out along the floor
AI.convict = (e, F) => {
  if (e.state === 'swing') { blow(e, F); slam(e, F, 58, 4); if ((fr(e, F) & 3) === 1 && fr(e, F) < 12 && e.sw !== fr(e, F)) { e.sw = fr(e, F); F.sfx('swing'); } return void done(e, F, 50, 90); }
  F.face(e); e.cd--;
  if (e.cd <= 0 && near(e, F, 76, 40)) { e.state = 'swing'; play(e, F, 'swing'); return; }
  keepAt(e, F, 46, 66);
};

// walks in slowly with the axe on his shoulder; raises it, holds it, and brings it down to the floor
AI.headsman = (e, F) => {
  if (e.state === 'chop') { blow(e, F); slam(e, F, 40, 7); if (fr(e, F) === 4 && e.sw !== 4) { e.sw = 4; F.sfx('swingHeavy'); } return void done(e, F, 60, 100); }
  F.face(e); e.cd--; e.sw = -1;
  if (e.cd <= 0 && near(e, F, 54, 50)) { e.state = 'chop'; play(e, F, 'chop'); F.sfx('groan'); return; }
  play(e, F, 'walk'); if (Math.abs(F.dx(e)) > 34 && !stride(e, F)) play(e, F, 'idle');
};

// jabs with the iron up close; from further off he flicks the coals off it in a spray
AI.brander = (e, F) => {
  const ad = Math.abs(F.dx(e));
  glow(e, F, e.x + e.face * (e.state === 'jab' ? 26 : 18), e.y - 40, true);
  if (e.state === 'jab') { blow(e, F); return void done(e, F); }
  if (e.state === 'fling') {
    const q = loosed(e, F); if (q) { const p = F.p; for (let i = 0; i < 3; i++) { const t = 36 + i * 8, [vx, vy] = lob(q[0], q[1], p.x + (i - 1) * 18, p.y - 4, t, 0.16); missile(e, F, 'ember', { x: q[0], y: q[1], vx: F.clamp(vx, -3, 3), vy, g: 0.16, r: 3, life: 120, dmg: Math.ceil(F.st(e).atk * 0.7), bounce: 1 }); } F.sfx('candle'); }
    return void done(e, F, 70, 120);
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && near(e, F, 40, 40)) { e.state = 'jab'; play(e, F, 'jab'); return; }
  if (e.cd <= 0 && ad > 70 && ad < 170 && F.seen(e, 4)) { e.state = 'fling'; play(e, F, 'fling'); return; }
  keepAt(e, F, 30, 110);
};

// lights his way with a lantern; keeps you at the end of his catchpole and jabs the fork out at your neck
AI.turnkey = (e, F) => {
  glow(e, F, e.x - e.face * 3, e.y - 30, true);
  if (e.state === 'poke') { blow(e, F); if (fr(e, F) === 3 && e.sw !== 3) { e.sw = 3; F.sfx('stab'); } return void done(e, F, 40, 70); }
  F.face(e); e.cd--; e.sw = -1;
  if (e.cd <= 0 && Math.abs(F.dx(e)) > 18 && near(e, F, 58, 40)) { e.state = 'poke'; play(e, F, 'poke'); return; }
  keepAt(e, F, 36, 54);
};

// hops after you, the case booming down at each landing; swings its door wide on the spikes and lunges to shut you in
AI.ironwidow = (e, F) => {
  if (e.state === 'clamp') {
    blow(e, F); const i = fr(e, F);
    if (i === 3 && !e.leapt) { e.leapt = 1; F.jump(e, 2.2, e.face * 1.6); }
    if (i === 5 && e.sw !== 5) { e.sw = 5; F.sfx('door'); F.shake(3); }
    return void done(e, F, 60, 100);
  }
  if (e.state === 'hop') {
    const i = fr(e, F);
    if (i === 1 && !e.leapt) { e.leapt = 1; F.jump(e, 2.6, e.face * 1.4); }
    if (e.leapt && e.ground && i >= 2 && !e.landedHop) { e.landedHop = 1; e.at = Math.max(e.at, 22); F.sfx('thud'); F.shake(2); }
    if (F.done(e)) { e.state = 'idle'; e.cd = Math.max(e.cd, 8); } return;
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && near(e, F, 34, 40)) { e.state = 'clamp'; e.leapt = 0; e.sw = -1; play(e, F, 'clamp'); F.sfx('door'); return; }
  if (Math.abs(F.dx(e)) > 24 && e.ground && e.cd % 20 === 0) { e.state = 'hop'; e.leapt = 0; e.landedHop = 0; play(e, F, 'walk', true); return; }
  play(e, F, 'idle');
};

// stumbles about bent double under the board; when you are level with him and some way off he puts his head down and
// runs at you, and does not stop until he is past or meets a wall
AI.pillory = (e, F) => {
  const ad = Math.abs(F.dx(e));
  if (e.state === 'wind') { if (F.done(e)) { e.state = 'charge'; e.run = 0; play(e, F, 'charge'); F.sfx('dash'); } return; }
  if (e.state === 'charge') {
    e.run++; const ok = F.walk(e, 2.8, false); if (!e.struck && F.strike(e, RAM)) { e.struck = true; }
    if (!ok || e.run > 120 || (e.struck && e.run > 20) || (Math.sign(F.dx(e)) !== e.face && ad > 40)) { e.state = 'stagger'; play(e, F, 'stagger'); if (!ok) { F.shake(3); F.sfx('thud'); } }
    return;
  }
  if (e.state === 'stagger') return void done(e, F, 50, 90);
  F.face(e); e.cd--;
  if (e.cd <= 0 && ad > 60 && ad < 220 && Math.abs(F.dy(e)) < 20 && F.seen(e)) { e.state = 'wind'; e.struck = false; play(e, F, 'wind'); F.sfx('groan'); return; }
  play(e, F, 'walk'); if (ad > 24 && !stride(e, F)) play(e, F, 'idle');
};
const RAM = [4, -40, 18, 36];

// keeps off; twirls the noose over his head and casts it at your neck, the rope paying out behind it
AI.hangman = (e, F) => {
  if (e.state === 'cast') {
    const q = loosed(e, F);
    if (q) { const p = F.p, t = F.clamp(Math.abs(F.dx(e)) / 3, 20, 50), [vx, vy] = lob(q[0], q[1], p.x, p.y - 44, t, 0.1); const s = missile(e, F, 'noose', { x: q[0], y: q[1], vx: F.clamp(vx, -4, 4), vy, g: 0.1, r: 5, life: 80, parry: true }); s.from = e; s.draw = drawNoose; F.sfx('swing'); }
    return void done(e, F, 80, 130);
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 200 && F.seen(e, 4)) { e.state = 'cast'; play(e, F, 'cast'); return; }
  keepAt(e, F, 80, 150);
};
// the noose and the rope back to his hand: rope knots laid along the line between
function drawNoose(ctx, s, sx, sy, F) {
  const m = F.an({ atlas: s.atlas, kind: '_fx', anim: 'noose' }), r = F.an({ atlas: s.atlas, kind: '_fx', anim: 'rope' }); if (!m) return;
  const e = s.from; if (r && e && !e.dead && !e.dying) { const hx = e.x + e.face * 12, hy = e.y - 52, n = 12; for (let i = 1; i < n; i++) { const t = i / n; F.drawFrame(ctx, s, r.frames[0], sx + (hx - s.x) * (1 - t), sy + (hy - s.y) * (1 - t) + Math.sin(t * Math.PI) * 6, false, null); } }
  F.drawFrame(ctx, s, m.frames[Math.floor(s.t / m.dur) % m.frames.length], sx, sy, s.vx < 0, null);
}

// shuffles on scourging his own back; turns the cat on you when you come close
AI.flagellant = (e, F) => {
  if (e.state === 'lash') { blow(e, F); if (fr(e, F) === 3 && e.sw !== 3) { e.sw = 3; F.sfx('swing'); } return void done(e, F, 40, 80); }
  F.face(e); e.cd--; e.sw = -1;
  if (e.anim === 'idle' && fr(e, F) === 2 && e.lw !== e.at >> 4) { e.lw = e.at >> 4; if (F.seen(e)) F.sfx('tick'); }
  if (e.cd <= 0 && near(e, F, 50, 40)) { e.state = 'lash'; play(e, F, 'lash'); return; }
  play(e, F, 'walk'); if (Math.abs(F.dx(e)) > 30 && !stride(e, F)) play(e, F, 'idle');
};

// lumbers in; close, he hammers down with both fists; further off he lowers his head and charges
AI.brute = (e, F) => {
  const ad = Math.abs(F.dx(e));
  if (e.state === 'hammer') { blow(e, F); slam(e, F, 32, 6); return void done(e, F, 50, 90); }
  if (e.state === 'wind') { if (F.done(e)) { e.state = 'charge'; e.run = 0; play(e, F, 'charge'); F.sfx('dash'); } return; }
  if (e.state === 'charge') { e.run++; const ok = F.walk(e, 3.2, false); if (!e.struck && F.strike(e, BARGE)) e.struck = true; if (!ok || e.run > 90 || e.struck || (Math.sign(F.dx(e)) !== e.face && ad > 30)) { e.state = 'idle'; e.cd = F.irnd(60, 100); play(e, F, 'idle'); if (!ok) { F.shake(5); F.sfx('thud'); } } return; }
  F.face(e); e.cd--;
  if (e.cd <= 0 && near(e, F, 46, 50)) { e.state = 'hammer'; play(e, F, 'hammer'); F.sfx('groan'); return; }
  if (e.cd <= 0 && ad > 90 && ad < 220 && Math.abs(F.dy(e)) < 24 && F.seen(e)) { e.state = 'wind'; e.struck = false; play(e, F, 'wind'); F.sfx('groan'); return; }
  play(e, F, 'walk'); if (ad > 36 && !stride(e, F)) play(e, F, 'idle');
};
const BARGE = [4, -64, 22, 60];

// keeps his distance with the censer swinging; swings it over in a great arc and leaves its choking smoke there
AI.inquisitor = (e, F) => {
  if (e.state === 'swing') {
    blow(e, F); const q = loosed(e, F);
    if (q) { puffAt(e, F, 'smoke', q[0], q[1], { vx: e.face * 0.35, vy: -0.05, r: 9, dmg: Math.ceil(F.st(e).atk * 0.6), pierce: true }); F.sfx('cast'); }
    return void done(e, F, 90, 140);
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 90 && Math.abs(F.dy(e)) < 50) { e.state = 'swing'; play(e, F, 'swing'); return; }
  keepAt(e, F, 50, 80);
};

// scuttles at you on all fours, gathers and springs
AI.starveling = (e, F) => {
  if (e.state === 'leap') {
    const i = fr(e, F);
    if (i === 2 && !e.leapt) { e.leapt = 1; F.jump(e, 3.4, e.face * 3); F.sfx('jump'); }
    if (e.leapt && !e.ground && !e.struck && F.strike(e, CLAW)) e.struck = true;
    if (e.leapt && e.ground && i < 4) e.at = Math.max(e.at, 30);
    return void done(e, F, 30, 60);
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && e.ground && Math.abs(F.dx(e)) > 36 && Math.abs(F.dx(e)) < 100 && Math.abs(F.dy(e)) < 40) { e.state = 'leap'; e.leapt = 0; e.struck = false; play(e, F, 'leap'); F.sfx('groan'); return; }
  play(e, F, 'walk'); if (Math.abs(F.dx(e)) > 14 && !stride(e, F)) play(e, F, 'idle');
};
const CLAW = [0, -30, 24, 28];

// keeps a bowshot off; kneels, aims and looses a bolt along the floor, then stands to wind the bow again
AI.boltwarden = (e, F) => {
  if (e.state === 'shoot') { const q = loosed(e, F); if (q) { missile(e, F, 'bolt', { x: q[0], y: q[1], vx: e.face * 5.2, vy: 0, r: 3, parry: true, stick: 60, life: 160 }); F.sfx('shot'); } if (F.done(e)) { e.state = 'reload'; play(e, F, 'reload'); } return; }
  if (e.state === 'reload') { if ((e.at & 7) === 0 && fr(e, F) < 9) F.sfx('tick'); return void done(e, F, 40, 80); }
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 280 && Math.abs(F.dy(e)) < 26 && F.seen(e, 4)) { e.state = 'shoot'; play(e, F, 'shoot'); return; }
  keepAt(e, F, 110, 200);
};

const fam = family('gaol', 'The Gaol', K, AI, { deathSfx: 'thud' });
// flesh falls with a cry; iron falls with a crash
const die0 = fam.die;
fam.die = (e, F) => { const r = die0(e, F); if (e.kind === 'ironwidow') { F.sfx('door'); F.shake(4); } else F.blood(e.x, e.y - 20, 8, -e.face, 1); return r; };
export default fam;
