// The Bone Host: skeletons. Pitchers lob bones, Knitbones fall to a heap and stand again, pikemen and duellists and
// pavise-bearers keep the halls, bowmen shoot, a cantor rings up grave-lights, a giant shakes the floor, curs run in
// packs, crawlers drag themselves out of the ossuary's earth, skull pillars spit fire and a wyrm of vertebrae swims
// the air. A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/bones.mjs -> foe_bones.
// Bone breaks under a mace and burns in holy light; a point slips between the ribs. Nothing here bleeds.
import { play, stride, backstep, blow, loosed, fr, lob, missile, near, ahead, pbox, keepAt, family, drawBlink, glow } from './_dead.js';
import { pace, hasAnim } from './_dead.js';

import { show, pays } from './_beats.js';

const BONE = ['#584456', '#8f7c7c', '#c5b59a', '#ebe1c2'], OLD = ['#47292b', '#764f36', '#a5804c', '#cfb376'], ASH = ['#30304a', '#585c7c', '#8e94ac', '#c8cedb'];
const DEAD = { bloodless: true, bits: BONE, weak: ['crush', 'holy'], resist: ['thrust', 'stab', 'dark'] };
const K = {
  bonelobber: { name: 'Ossuary Pitcher', areas: ['cloister', 'chapel', 'ossuary', 'keep'], hp: 16, atk: 7, def: 0, xp: 7, gold: [1, 4], w: 7, h: 44, spawn: 'edge', ...DEAD },
  knitbones: { name: 'Knitbones', areas: ['cloister', 'oubliette', 'spire', 'keep', 'ossuary'], hp: 17, atk: 8, def: 0, xp: 9, gold: [1, 5], w: 7, h: 46, spawn: 'edge', ...DEAD },
  bonespear: { name: 'Pike Ossuant', areas: ['cloister', 'armoury', 'keep', 'chapel'], hp: 22, atk: 10, def: 1, xp: 10, gold: [2, 6], w: 7, h: 50, spawn: 'edge', ...DEAD },
  bonearcher: { name: 'Bone Bowman', areas: ['cloister', 'chapel', 'armoury', 'keep', 'spire'], hp: 14, atk: 8, def: 0, xp: 9, gold: [2, 5], w: 7, h: 48, spawn: 'edge', ...DEAD },
  boneshield: { name: 'Pavise Bones', areas: ['armoury', 'keep', 'ossuary', 'mirrors'], hp: 26, atk: 9, def: 2, xp: 12, gold: [2, 7], w: 8, h: 48, spawn: 'edge', ...DEAD },
  bonegiant: { name: 'Barrow Giant', areas: ['ossuary', 'keep', 'spire'], hp: 70, atk: 16, def: 2, xp: 34, gold: [8, 20], w: 14, h: 84, spawn: 'edge', rare: true, armour: true, touch: 0.5, ...DEAD, bits: OLD },
  bonecrawler: { name: 'Barrow Crawler', areas: ['ossuary'], hp: 10, atk: 7, def: 0, xp: 6, gold: [0, 3], w: 10, h: 16, spawn: 'earth', ...DEAD, bits: OLD },
  bonecantor: { name: 'Bone Cantor', areas: ['chapel', 'spire', 'ossuary', 'stacks'], hp: 20, atk: 8, def: 0, xp: 14, gold: [3, 9], w: 7, h: 56, spawn: 'edge', ...DEAD, bits: ASH, weak: ['crush', 'holy'], resist: ['thrust', 'stab', 'dark', 'ice'] },
  bonesabre: { name: 'Duellist Bones', areas: ['mirrors', 'keep', 'armoury', 'stacks'], hp: 24, atk: 10, def: 1, xp: 14, gold: [4, 10], w: 7, h: 50, spawn: 'edge', ...DEAD },
  bonehound: { name: 'Ribcage Cur', areas: ['cloister', 'ossuary', 'oubliette'], hp: 12, atk: 8, def: 0, xp: 7, gold: [0, 3], w: 12, h: 26, spawn: 'edge', ...DEAD },
  bonepillar: { name: 'Skull Pillar', areas: ['ossuary', 'oubliette', 'spire', 'chapel', 'keep'], hp: 30, atk: 9, def: 1, xp: 15, gold: [3, 8], w: 9, h: 58, spawn: 'place', armour: true, touch: 0.4, ...DEAD, bits: ASH, weak: ['crush', 'holy'], resist: ['thrust', 'stab', 'dark', 'fire'] },
  boneserpent: { turns: false, name: 'Vertebral Wyrm', areas: ['ossuary', 'spire', 'chapel', 'oubliette'], hp: 24, atk: 9, def: 1, xp: 16, gold: [3, 8], w: 9, h: 16, spawn: 'air', fly: true, ...DEAD, bits: OLD },
};

// ---------------------------------------------------------------- the kinds' minds
const AI = {};

// keeps a throw's length off, pacing; pulls a bone from its sack and lobs it end over end where he stands. Every other
// throw is a pair (a glint as it cocks its arm): one high and slow at him, one low and quick a beat after, where he is
// running to. Rushed, it hops back and pitches two flat as it lands; cornered, it pitches them where it stands
AI.bonelobber = (e, F) => {
  const ad = Math.abs(F.dx(e));
  if (e.state === 'throw') {
    if (e.pair && !e.quick && fr(e, F) === 3 && !e.tgd) { e.tgd = 1; F.telegraph(e, 'glint', 14, { tip: [0, -58, 6, 6] }); }
    const q = loosed(e, F); if (q) { pitch(e, F, q, e.quick ? 'flat' : 'high'); if (e.pair) e.q2 = 8; }
    if (e.q2 > 0 && --e.q2 === 0) pitch(e, F, mouth(e, F), e.quick ? 'lead' : 'low');
    if (F.done(e) && !(e.q2 > 0)) { e.state = 'idle'; e.cd = e.pair ? F.irnd(90, 140) : F.irnd(60, 110); e.pair = e.quick = false; F.releaseToken(e); } return;
  }
  F.face(e); e.cd--; e.hbCd = (e.hbCd || 0) - 1;
  if (ad < 52 && Math.abs(F.dy(e)) < 40 && e.hbCd <= 0 && rushed(e, F, 'throw', 11)) return;
  if (e.cd <= 0 && ad < 230 && F.seen(e, 8)) {
    if (F.claimToken(e, 1, 140, 'ranged')) { e.alt = e.alt ? 0 : 1; volley(e, F, 'throw', 0, !!e.alt && ad > 70, false); return; }
    e.cd = F.irnd(14, 26);   // the volleys are full: it paces and waits its turn
  }
  if (pace(e, F, 80, 150) === 'pinned' && ad < 80) e.cd = Math.min(e.cd, 20);
};
// one bone: high (a long slow arc to where he stands), low (a short quick one to where he is running), flat (a quick
// low pitch), lead (the same, ahead of his run)
function pitch(e, F, q, how) {
  const p = F.p, ad = Math.abs(p.x - q[0]), g = 0.17, pair = e.pair;
  const t = how === 'high' ? F.clamp(ad * 0.32 + 30, 34, 64) + (pair ? 8 : 0) : how === 'low' ? F.clamp(ad * 0.2 + 20, 22, 44) : F.clamp(ad * 0.16 + 16, 18, 34);
  const tx = how === 'high' ? p.x + F.rnd(-10, 10) : how === 'flat' ? p.x : p.x + F.clamp((p.vx || 0) * t * 0.5, -60, 60);
  const [vx, vy] = lob(q[0], q[1], tx, p.y - (how === 'high' ? 24 : 16), t, g);
  missile(e, F, 'bone', { x: q[0], y: q[1], vx: F.clamp(vx, -3.6, 3.6), vy, g, r: 4, parry: true, life: 220, dmg: Math.ceil(F.st(e).atk * (pair ? 0.75 : 1)) }); F.sfx('swing');
}
// where its missile leaves the hand (the animation's mouth)
const mouth = (e, F) => { const a = F.an(e), o = (a && a.at) || [8, -40]; return [e.x + e.face * o[0], e.y + o[1]]; };
// begin a throw or a shot (skip: ticks of the windup cut short for a quick one); pair: a second follows it
function volley(e, F, anim, skip, pair, quick) { e.state = anim; play(e, F, anim, true); e.at = skip; e.pair = pair; e.quick = quick; e.q2 = 0; e.tgd = 0; }
// rushed: a hop back from him and a quick pair loosed as it lands; with no room behind, the pair from where it stands
// after the whole windup
function rushed(e, F, anim, skip) {
  if (!F.claimToken(e, 1, 120, 'ranged')) return false; e.hbCd = F.irnd(150, 220);
  if (F.hopBack(e, 1.1)) { e.mv.after = (q) => volley(q, F, anim, skip, true, true); return true; }
  volley(e, F, anim, 0, true, true); return true;
}

// shambles in and rakes with both hands. Felled, it drops to a heap that twitches and, unless the heap is struck,
// knits itself back together and stands
AI.knitbones = {
  think(e, F) {
    if (e.state === 'collapse') { if (F.done(e)) { e.state = 'heap'; play(e, F, 'heap'); e.cd = F.irnd(150, 200); } heapBox(e); return; }
    if (e.state === 'heap') { heapBox(e); if (--e.cd <= 0) { e.state = 'knit'; play(e, F, 'knit'); F.sfx('rise'); } return; }
    if (e.state === 'knit') { heapBox(e); if (fr(e, F) >= 5) { e.box = null; e.harmless = false; } if (F.done(e)) { e.state = 'idle'; e.hp = Math.max(e.hp, Math.ceil(e.hpMax * 0.6)); e.cd = 30; } return; }
    if (e.state === 'claw') { blow(e, F); if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(40, 80); } return; }
    F.face(e); e.cd--;
    if (e.cd <= 0 && near(e, F, 36, 40)) { e.state = 'claw'; play(e, F, 'claw'); F.sfx('groan'); return; }
    play(e, F, 'walk'); if (Math.abs(F.dx(e)) > 20 && !stride(e, F)) play(e, F, 'idle');
  },
  hit(e, dmg, a, F) {
    if (e.state === 'collapse' || e.state === 'heap' || (e.state === 'knit' && fr(e, F) < 5)) { e.hp = Math.min(e.hp, dmg); return; }   // the heap struck: it flies apart
    if (e.hp - dmg <= 0) { e.hp = dmg + 1; e.state = 'collapse'; play(e, F, 'collapse'); e.harmless = true; heapBox(e); F.sfx('thud'); F.debris(e.x, e.y - 20, 4, BONE); return; }
  },
  noReel: (e) => e.state !== 'idle' && e.state !== 'claw',
  die(e, F) { e.box = null; play(e, F, 'death', true); F.sfx('thud'); F.debris(e.x, e.y - 8, 8, BONE); return true; },
};
const heapBox = (e) => { const b = e.hb || (e.hb = [0, 0, 0, 0]); b[0] = e.x - 13; b[1] = e.y - 16; b[2] = 26; b[3] = 16; e.box = b; };

// holds its distance at a pike's length: a quick poke, then a held breath and the long lunge; drives the point up at a
// jumper; too close, it skips back out of the pike's way
AI.bonespear = (e, F) => {
  const ad = Math.abs(F.dx(e)), dy = F.dy(e), i = fr(e, F);
  if (e.state === 'thrust' || e.state === 'thrustUp' || e.state === 'lunge') {
    blow(e, F); if (i === 3 && e.fi !== 3) { e.fi = 3; F.sfx('stab'); }
    if (e.state === 'lunge') {   // its own tell on the windup (it stands in for the automatic one), a slide on the live frames
      if (i === 2 && !e.sp) { e.sp = -1; F.telegraph(e, 'glint', F.irnd(14, 24), { tip: [12, -32, 52, 12] }); e.tgA = e.anim; e.tgAt = e.at; e.tgDone = true; }
      if (i >= 3 && i <= 5) { if (e.sp <= 0) { e.sp = 3.2; F.trail(e, 12); F.sfx('dash'); } F.walk(e, e.sp); e.sp *= 0.88; }
    }
    if (e.state === 'thrust' && i >= 5 && e.poke) { e.poke = false; F.face(e); if (ad < 100 && Math.abs(dy) < 30) { e.state = 'lunge'; play(e, F, hasAnim(e, F, 'lunge') ? 'lunge' : 'thrust', true); e.sp = 0; return; } }
    if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(40, 80); F.releaseToken(e); } return;
  }
  F.face(e); e.cd--;
  if (!F.p.onGround && ad < 56 && dy < -24 && dy > -110 && e.t >= (e.aaT || 0) && F.claimToken(e)) { e.aaT = e.t + 80; e.state = 'thrustUp'; play(e, F, 'thrustUp'); return; }
  if (ad < 24 && e.t >= (e.brT || 0)) { e.brT = e.t + 70; if (F.hopBack(e, 0.85)) { e.mv.after = (q) => { q.cd = Math.min(q.cd, 4); }; return; } }
  if (e.cd <= 0 && ad < 46 && dy < -36 && dy > -110 && F.claimToken(e)) { e.state = 'thrustUp'; play(e, F, 'thrustUp'); return; }
  if (e.cd <= 0 && ad > 24 && ad < 76 && Math.abs(dy) < 30) { if (F.claimToken(e)) { e.state = 'thrust'; play(e, F, 'thrust'); e.at = 9; e.poke = true; } else e.cd = F.irnd(14, 26); return; }
  if (!keepAt(e, F, 40, 62) && e.cd > 0) F.weave(e, 38, 66);   // at its pike's length: footsies until the next thrust
};

// keeps well off, pacing; draws to the cheek and holds, then looses flat when he is level, high over obstacles when
// not. Every other draw (when he is level and far) is a pair: one high over, one low and flat at his knees a beat after.
// Rushed, it hops back and looses two flat as it lands (the second ahead of his run); cornered, from where it stands
AI.bonearcher = (e, F) => {
  const ad = Math.abs(F.dx(e)), dy = F.dy(e);
  if (e.state === 'shoot' || e.state === 'lob') {
    const q = loosed(e, F); if (q) { loose(e, F, q, e.quick ? 'aim' : e.pair ? 'high' : e.state === 'shoot' ? 'flat' : 'arc'); if (e.pair) e.q2 = e.quick ? 6 : 8; }
    if (e.q2 > 0 && --e.q2 === 0) loose(e, F, mouth(e, F), e.quick ? 'lead' : 'skim');
    if (F.done(e) && !(e.q2 > 0)) { e.state = 'idle'; e.cd = e.pair ? F.irnd(80, 130) : F.irnd(60, 110); e.pair = e.quick = false; F.releaseToken(e); } return;
  }
  F.face(e); e.cd--; e.hbCd = (e.hbCd || 0) - 1;
  if (ad < 60 && Math.abs(dy) < 40 && e.hbCd <= 0 && rushed(e, F, 'shoot', 10)) return;
  if (e.cd <= 0 && ad < 260 && F.seen(e, 4)) {
    if (F.claimToken(e, 1, 140, 'ranged')) { const level = Math.abs(dy) < 24 && ad > 60; e.alt = e.alt ? 0 : 1; const pair = level && !!e.alt && ad > 90; volley(e, F, level && !pair ? 'shoot' : 'lob', 0, pair, false); return; }
    e.cd = F.irnd(14, 26);
  }
  if (pace(e, F, 110, 190) === 'pinned' && ad < 110) e.cd = Math.min(e.cd, 20);
};
// one arrow: flat (level at his chest), arc (lobbed over what is between), high (the pair's lob, a little long), skim
// (flat at his knees), aim (straight at his chest), lead (ahead of his run)
function loose(e, F, q, how) {
  const p = F.p, ad = Math.abs(p.x - q[0]); let vx, vy, g = 0;
  if (how === 'flat') { vx = e.face * 4.2; vy = F.clamp((p.y - 30 - q[1]) / Math.max(20, ad / 4.2), -0.8, 0.8); }
  else if (how === 'skim') { vx = e.face * 4; vy = F.clamp((p.y - 10 - q[1]) / Math.max(20, ad / 4), -0.6, 0.9); }
  else if (how === 'aim' || how === 'lead') [vx, vy] = F.leadAim(q[0], q[1], 4, how === 'lead' ? 0.6 : 0, 30);
  else { g = 0.12; const t = F.clamp(ad / 2.6, 30, 70) + (how === 'high' ? 6 : 0); [vx, vy] = lob(q[0], q[1], p.x, p.y - 26, t, g); vx = F.clamp(vx, -3.6, 3.6); }
  missile(e, F, 'arrow', { x: q[0], y: q[1], vx, vy, g, r: 3, parry: true, stick: 50, life: 240, dmg: Math.ceil(F.st(e).atk * (e.pair ? 0.75 : 1)) }); F.sfx('shot');
}

// marches in behind its pavise; blows from the front ring off unless they are heavy, crushing or charged with power;
// shoves when he is close and chops over the rim. Two blows rung off it and it answers: a guard-break shove after a
// long crimson tell, the chop after it, and then it is slow to come round to a man behind it
AI.boneshield = {
  think(e, F) {
    const ad = Math.abs(F.dx(e));
    if (e.state === 'bash' || e.state === 'chop' || e.state === 'gbreak') {
      blow(e, F); const i = fr(e, F);
      if ((e.state === 'gbreak' && i >= 2 && i <= 3) || (e.ctr && i >= 3 && i <= 4)) { if (!e.sp) e.sp = 3; F.walk(e, e.sp); e.sp *= 0.85; }   // the counter put in with its weight
      if (e.state === 'gbreak' && i === 1 && !e.dl) { e.dl = 1; F.telegraph(e, 'heavy', 28, { tip: [6, -46, 24, 46] }); e.tgA = e.anim; e.tgAt = e.at; e.tgDone = true; }
      if (F.done(e)) {
        if (e.state === 'gbreak') { e.state = 'chop'; e.ctr = true; e.sp = 0; play(e, F, 'chop', true); return; }
        if (e.ctr) { e.ctr = false; e.state = 'recover'; play(e, F, 'idle'); e.rt = 0; e.behind = 0; return; }
        e.state = 'idle'; e.cd = F.irnd(40, 70); F.releaseToken(e);
      }
      return;
    }
    if (e.state === 'recover') {   // open, and turning to a man behind it only slowly
      if (Math.sign(F.dx(e)) !== e.face) { if (++e.behind >= 26) { e.face = -e.face; e.behind = 0; } } else e.behind = 0;
      if (++e.rt > 36) { e.state = 'idle'; e.cd = Math.max(e.cd, 20); F.releaseToken(e); } return;
    }
    if (e.state === 'block') { if (F.done(e)) { e.state = 'idle'; if (!(e.counter && near(e, F, 48, 40) && guardBreak(e, F))) e.cd = Math.min(e.cd, 12); } return; }
    F.face(e); e.cd--;
    if (e.counter && e.cd <= 0 && near(e, F, 48, 40) && guardBreak(e, F)) return;
    if (e.cd <= 0 && near(e, F, 30, 40)) { if (F.claimToken(e)) { e.state = 'bash'; play(e, F, 'bash'); } else e.cd = F.irnd(14, 26); return; }
    if (e.cd <= 0 && near(e, F, 46, 50)) { if (F.claimToken(e)) { e.state = 'chop'; play(e, F, 'chop'); } else e.cd = F.irnd(14, 26); return; }
    if (e.cd > 24 && ad < 34) { e.state = keepAt(e, F, 46, 400) ? 'walk' : 'idle'; return; }   // between blows it gives ground behind the pavise, then marches in again
    e.state = 'idle';   // the march: shield up all the way in (a kerb too tall for its feet is hopped)
    if (ad > 26) { play(e, F, 'walk'); e.state = 'walk'; if (!stride(e, F) && F.navStep(e, e.face * 2) !== 0) { play(e, F, 'idle'); e.state = 'idle'; } } else play(e, F, 'idle');
  },
  hit(e, dmg, a, F) {
    const front = Math.sign(F.p.x - e.x) === e.face, guarded = e.state === 'idle' || e.state === 'walk' || e.state === 'block' || (e.state === 'chop' && fr(e, F) > 4);
    const breaks = a.cls === 'heavy' || a.kind === 'crush' || a.id === 'mace' || a.el;   // a great blade, a mace, or power
    if (front && !breaks && e.state === 'gbreak' && fr(e, F) < 2) { F.sfx('thud'); return false; }   // the pavise is up in the counter's tell too
    if (front && guarded && !breaks) { play(e, F, 'block', true); e.state = 'block'; F.sfx('thud'); e.blocks = (e.blocks || 0) + 1; if (e.blocks >= 2) { e.blocks = 0; e.counter = true; e.cd = 0; } return false; }
  },
};
function guardBreak(e, F) { if (!F.claimToken(e)) return false; F.face(e); e.counter = false; e.state = 'gbreak'; play(e, F, hasAnim(e, F, 'gbreak') ? 'gbreak' : 'bash', true); e.dl = 0; e.sp = 0; e.cd = F.irnd(70, 100); return true; }

// lumbers in shaking the floor; smashes its thighbone down on him close, stamps a shock along the floor from further
AI.bonegiant = (e, F) => {
  const ad = Math.abs(F.dx(e)), i = fr(e, F);
  if (e.state === 'smash' || e.state === 'stamp') {
    blow(e, F); const a = F.an(e);
    if (a && a.slam === i && e.fi !== i) { e.fi = i; F.shake(6); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * (e.state === 'smash' ? 56 : 26), e.y - 2); F.spawnFx('dust', e.x + e.face * (e.state === 'smash' ? 40 : 14), e.y - 2); }
    const q = loosed(e, F); if (q) quake(e, F, q[0], e.y);
    if (F.done(e)) { if (e.state === 'smash') { e.state = 'stuck'; e.lie = 44; play(e, F, 'smash'); show(e, F, 7); } else { e.state = 'idle'; e.cd = F.irnd(50, 90); } } return;
  }
  if (e.state === 'stuck') { show(e, F, 7); if (--e.lie <= 0) { e.state = 'idle'; e.cd = F.irnd(40, 70); } return; }   // the club is in the floor, and he bent over it: up and at him
  F.face(e); e.cd--;
  if (e.cd <= 0 && near(e, F, 80, 70)) { e.state = 'smash'; play(e, F, 'smash'); F.sfx('groan'); return; }
  if (e.cd <= 0 && ad < 220 && Math.abs(F.dy(e)) < 40) { e.state = 'stamp'; play(e, F, 'stamp'); return; }
  play(e, F, 'walk'); if (ad > 44) { if (!stride(e, F)) play(e, F, 'idle'); }
  else play(e, F, 'idle');
  if (e.anim === 'walk' && (i === 0 || i === 4) && e.fs !== i && F.seen(e)) { F.shake(2); F.sfx('step'); } e.fs = i;
};
// the floor-shock: a ridge of earth running along the floor at him; it stops at a drop or a wall
function quake(e, F, x, y) {
  const s = missile(e, F, 'quake', { x, y: y - 8, vx: e.face * 2.6, r: 7, life: 90, dmg: Math.ceil(F.st(e).atk * 0.7) });
  s.think = (s, F) => { const f = F.floorAt(s.x, s.y, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 4, s.y)) { s.dead = true; return; } s.y = f - 8; if ((s.t & 7) === 0) F.debris(s.x, f - 2, 1, OLD); };
}

// out of the earth (it is only ever made to rise where the floor is earth); drags itself at him and lunges with both claws
AI.bonecrawler = {
  init(e, F) { if (e.spawned === 'earth') { e.state = 'rise'; play(e, F, 'rise'); e.harmless = true; } },
  think(e, F) {
    if (e.state === 'rise') { if (F.done(e)) { e.state = 'idle'; e.harmless = false; } return; }
    if (e.state === 'lunge') { blow(e, F); stride(e, F); if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(50, 90); } return; }
    F.face(e); e.cd--;
    if (e.cd <= 0 && near(e, F, 38, 30)) { e.state = 'lunge'; play(e, F, 'lunge'); F.sfx('groan'); return; }
    play(e, F, 'walk'); if (Math.abs(F.dx(e)) > 16 && !stride(e, F)) play(e, F, 'idle');
  },
};

// processes slowly, keeping its distance; rings its bell and three grave-lights rise off it and hunt him
AI.bonecantor = (e, F) => {
  const ad = Math.abs(F.dx(e));
  if (e.state === 'cast') {
    if (fr(e, F) >= 2 && fr(e, F) < 6 && (e.at & 7) === 0) F.sfx('candle');
    const q = loosed(e, F); if (q) { for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + (k - 1) * 0.9; missile(e, F, 'soul', { x: q[0], y: q[1], vx: Math.cos(a) * 1.6 + e.face * 0.4, vy: Math.sin(a) * 1.6, r: 4, ghost: true, home: 0.045 + k * 0.01, life: 200 + k * 30, parry: true, dmg: Math.ceil(F.st(e).atk * 0.8) }); } F.sfx('cast'); }
    if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(140, 200); } return;
  }
  F.face(e); e.cd--;
  if (e.cd <= 0 && ad < 240 && F.seen(e, 4)) { e.state = 'cast'; play(e, F, 'cast'); return; }
  keepAt(e, F, 90, 170);
};

// a fencer: advances in measure, lunges from out of reach, cuts twice up close, skips back, and parries a blow from
// the front when it is on guard (then answers with a lunge)
AI.bonesabre = {
  think(e, F) {
    const ad = Math.abs(F.dx(e));
    if (e.state === 'lunge') { blow(e, F); stride(e, F); if (fr(e, F) === 1 && e.sw !== 1) { e.sw = 1; F.sfx('stab'); } if (F.done(e)) { e.state = 'idle'; e.sw = -1; e.cd = F.irnd(30, 60); if (Math.random() < 0.5) hop(e, F); } return; }
    if (e.state === 'slash') { blow(e, F); const i = fr(e, F); if ((i === 1 || i === 5) && e.sw !== i) { e.sw = i; F.sfx('swing'); } if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(30, 60); e.sw = -1; if (Math.random() < 0.6) hop(e, F); } return; }
    if (e.state === 'hop') { if (e.ground && F.done(e)) { e.state = 'idle'; } return; }
    if (e.state === 'parry') { if (F.done(e)) { e.state = 'lunge'; play(e, F, 'lunge'); } return; }
    F.face(e); e.cd--;
    if (e.cd <= 0 && near(e, F, 38, 40)) { e.state = 'slash'; play(e, F, 'slash'); return; }
    if (e.cd <= 0 && ad > 40 && ad < 74 && Math.abs(F.dy(e)) < 30) { e.state = 'lunge'; play(e, F, 'lunge'); return; }
    keepAt(e, F, 34, 56);
  },
  hit(e, dmg, a, F) {
    if ((e.state === 'idle' || e.state === 'walk') && ahead(e, F) && a.cls !== 'heavy' && !a.el && e.hp - dmg > 0 && Math.random() < 0.4) { e.state = 'parry'; play(e, F, 'parry', true); F.sfx('hit'); return false; }
  },
};
function hop(e, F) { e.state = 'hop'; play(e, F, 'hop', true); F.jump(e, 2.6, -e.face * 1.8); }

// runs at him low and fast; gathers, then leaps jaws first. It means to miss: it goes clean past, slides, comes round and
// is up again at once, shorter and lower; only after that one does it stand and pant (the opening). Two of them never gather together
AI.bonehound = (e, F) => {
  const ad = Math.abs(F.dx(e)), i = fr(e, F);
  if (e.state === 'leap') {
    if (i < 2) { e.coil = (e.coil || 0) + 1; if (i === 1 && e.coil < (e.again ? 20 : 24)) { e.at = Math.min(e.at, 14); return; } }   // it hangs on its haunches: the tell
    if (i === 2 && !e.leapt) { e.leapt = 1; e.coil = 0; const T = e.again ? 20 : 27; F.jump(e, e.again ? 2.5 : 3.4, e.face * F.clamp((ad + 26) / T, 2, 3.4)); F.sfx('jump'); }
    if (e.leapt && !e.ground && !e.struck && F.strike(e, BITE)) e.struck = true;
    if (e.leapt && e.ground && i < 4) { e.at = Math.max(e.at, 32); }   // landed: on to the landing frame
    if (e.leapt && e.ground && e.at < 40 && F.step(e, e.face * 1.6) === 0 && (e.at & 3) === 0) F.spawnFx('dust', e.x - e.face * 8, e.y);
    if (F.done(e)) {
      e.leapt = 0; F.face(e);
      if (!e.again && ad < 120 && Math.abs(F.dy(e)) < 40) { e.again = 1; play(e, F, 'leap', true); return; }
      e.again = 0; e.state = 'pant'; e.rest = 34; play(e, F, 'idle');
    } return;
  }
  if (e.state === 'pant') { if (--e.rest <= 0) { e.state = 'idle'; e.cd = F.irnd(24, 50); } return; }
  F.face(e); e.cd--; e.again = 0; e.coil = 0;
  if (e.cd <= 0 && ad > 30 && ad < 110 && Math.abs(F.dy(e)) < 40 && e.ground && F.engage(e, 'leap')) { e.state = 'leap'; e.leapt = 0; play(e, F, 'leap', true); F.sfx('groan'); return; }
  play(e, F, 'walk'); if (ad > (e.cd > 10 ? 60 : 18)) { if (!stride(e, F)) play(e, F, 'idle'); } else if (ad < 44 && e.cd > 10) { if (!backstep(e, F)) play(e, F, 'idle'); } else play(e, F, 'idle');
};
const BITE = [2, -26, 24, 22];

// set in place: turns its faces to follow him and spits fire along the floor from one mouth or another: the high one passes
// over a crouch, the low one must be jumped. It keeps a count he can learn: high, low, and then both of them close together
// (over the low one, and down again under nothing: the high one is the first of the two). Behind it he has the time it takes to turn.
// He stands up against it: a short gout of fire, straight down its own foot; step back
const COUNT = ['spitTop', 'spitMid', 'spitTop', 'spitMid'], GOUT = 34;
AI.bonepillar = {
  init(e, F) { e.cd = F.irnd(40, 70); e.beat = 0; },
  think(e, F) {
    const want = Math.sign(F.dx(e)) || e.face, ad = Math.abs(F.dx(e));
    if (e.state === 'turn') { if (F.done(e)) { e.face = want; e.state = 'idle'; play(e, F, 'idle'); } return; }
    if (e.state === 'spit') {
      glow(e, F, e.x + e.face * 9, e.y + (e.anim === 'spitTop' ? -47 : -32), fr(e, F) >= 2 && fr(e, F) < 5);
      const q = loosed(e, F); if (q) { missile(e, F, 'spit', { x: q[0], y: q[1], vx: e.face * 2.6, r: 5, life: 180, parry: true }); F.sfx('cast'); }
      if (F.done(e)) { if (e.beat === 3) { e.beat = 0; play(e, F, 'spitMid', true); e.at = 6; return; } e.beat = (e.beat + 1) % 4; e.state = 'idle'; e.cd = e.beat ? F.irnd(24, 36) : F.irnd(84, 104); } return;
    }
    if (e.state === 'gout') {   // the lowest mouth, straight down before it
      if (e.at > 23 && e.gt < GOUT) e.at = 23; e.gt++; glow(e, F, e.x + e.face * 9, e.y - 32, true);
      if (e.gt === GOUT) { F.sfx('cast'); F.shake(2); for (let k = 0; k < 4; k++) missile(e, F, 'spit', { x: e.x + e.face * 10, y: e.y - 30 + k * 2, vx: e.face * (0.8 + k * 0.5), vy: 1.1 + k * 0.1, r: 5, life: 24, parry: false }); }
      if (e.gt > GOUT + 26) { e.state = 'idle'; e.cd = F.irnd(40, 60); play(e, F, 'idle'); } return;
    }
    if (e.glow) e.glowOn = false;
    if (want !== e.face && ad > 8) { e.state = 'turn'; play(e, F, 'turn'); return; }
    if (e.anim !== 'hurt' || F.done(e)) play(e, F, 'idle');
    if (--e.cd > 0 || ad > 260 || !F.seen(e, 4)) return;
    if (ad < 40 && Math.abs(F.dy(e)) < 40 && !(e.gouts > 1)) { e.gouts = (e.gouts || 0) + 1; e.state = 'gout'; e.gt = 0; play(e, F, 'spitMid', true); F.telegraph(e, 'heavy', GOUT, { hold: false, tip: [2, -36, 12, 12] }); return; }
    e.gouts = 0; e.state = 'spit'; play(e, F, COUNT[e.beat], true);
  },
  hit(e, dmg, a, F) { if (e.hp - dmg > 0 && e.state === 'idle') play(e, F, 'hurt', true); },
};

// a spine swimming the air: it weaves toward him, its vertebrae following the head's path, bites in a darting rush;
// every bone of it is hard to the touch but only the skull can be hurt. Every other time it climbs instead, coils over his head
// (the place marked) and comes straight down; it lies along the floor a while after, its skull in reach
const N = 9, GAP = 6, TRAIL = 64, SKULL = [-9, -14, 18, 16];
AI.boneserpent = {
  init(e, F) {
    e.tr = new Float32Array(TRAIL * 2); e.ti = 0; for (let i = 0; i < TRAIL; i++) { e.tr[i * 2] = e.x - e.face * i; e.tr[i * 2 + 1] = e.y; }
    e.hd = e.face > 0 ? 0 : Math.PI; e.state = 'swim'; e.anchored = true; e.cd = F.irnd(50, 90); e.box = [0, 0, 0, 0];   // (anchored: the core never flings it about; its bones follow its own path)
  },
  think(e, F) {
    const p = F.p, tx = p.x, ty = p.y - 30;
    let want = Math.atan2(ty - e.y, tx - e.x), sp = 1.25, turn = 0.035;
    if (e.state === 'idle') e.state = 'swim';
    if (e.state === 'swim') {
      want += Math.sin(e.t * 0.06) * 0.9; if (--e.cd <= 0 && F.dist(e) < 150 && F.claimToken(e, 1, 200, 'melee')) { e.high = !e.high; if (e.high) { e.state = 'coil'; e.cd = 30; F.telegraph(e, 'glint', 28, { hold: false }); } else { e.state = 'climb'; e.cd = 70; } F.sfx('groan'); }
    } else if (e.state === 'coil') { sp = 0.35; turn = 0.09; if (--e.cd <= 0) { e.state = 'rush'; e.cd = 34; e.struck = false; F.sfx('swing'); } }
    else if (e.state === 'rush') { sp = 3.4; turn = 0.02; if (--e.cd <= 0) { e.state = 'swim'; e.cd = F.irnd(70, 120); F.releaseToken(e); } }
    else if (e.state === 'climb') { sp = 2.4; turn = 0.13; want = Math.atan2(p.y - 124 - e.y, tx - e.x); if (--e.cd <= 0 || (Math.abs(tx - e.x) < 14 && e.y < p.y - 100)) { e.state = 'coil2'; e.cd = 34; e.tox = p.x + F.clamp((p.vx || 0) * 12, -26, 26); const f = F.floorAt(e.tox, p.y - 30, p.y + 60); e.toy = f ?? p.y; F.rune(e.tox, e.toy, 40, { w: 26 }); F.telegraph(e, 'heavy', 32, { hold: false }); } }
    else if (e.state === 'coil2') { sp = 0.5; turn = 0.12; want = Math.atan2(e.toy - e.y, (e.tox - e.x) * 3); if (--e.cd <= 0) { e.state = 'plunge'; e.cd = 50; e.struck = false; e.hd = Math.atan2(e.toy - e.y, e.tox - e.x); F.sfx('swing'); } }
    else if (e.state === 'plunge') { sp = 4.4; turn = 0; if (--e.cd <= 0 || e.y >= e.toy - 6 || F.solid(e.x + Math.cos(e.hd) * 8, e.y + 6)) { e.state = 'stuck'; e.cd = 52; e.hd = e.hd > Math.PI / 2 || e.hd < -Math.PI / 2 ? Math.PI : 0; F.shake(3); F.sfx('thud'); F.spawnFx('dust', e.x - 8, e.toy); F.spawnFx('dust', e.x + 8, e.toy); } }
    else if (e.state === 'stuck') { sp = 0.12; turn = 0; if (--e.cd <= 0) { e.state = 'swim'; e.cd = F.irnd(70, 120); e.hd = -Math.PI / 2; F.releaseToken(e); } }
    let d = want - e.hd; d = Math.atan2(Math.sin(d), Math.cos(d)); e.hd += F.clamp(d, -turn, turn);
    e.vx = Math.cos(e.hd) * sp; e.vy = Math.sin(e.hd) * sp; F.move(e); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx);
    e.ti = (e.ti + 1) % TRAIL; e.tr[e.ti * 2] = e.x; e.tr[e.ti * 2 + 1] = e.y;
    const b = e.box; b[0] = e.x - 9; b[1] = e.y - 14; b[2] = 18; b[3] = 16;   // the skull: the only part a blow finds
    if ((e.state === 'rush' || e.state === 'plunge') && !e.struck && F.strike(e, SKULL)) e.struck = true;
    const pb = pbox(F); if (e.state !== 'stuck' && e.state !== 'coil2') for (let k = 1; k <= N; k++) { const j = ((e.ti - k * GAP) % TRAIL + TRAIL) % TRAIL, x = e.tr[j * 2], y = e.tr[j * 2 + 1]; if (pb[0] < x + 5 && pb[0] + pb[2] > x - 5 && pb[1] < y - 1 && pb[1] + pb[3] > y - 11) { F.hurt(Math.ceil(F.st(e).atk * 0.5), x); break; } }
  },
  noReel: () => true,
  die(e, F) { play(e, F, 'death', true); F.sfx('thud'); for (let k = 1; k <= N; k++) { const j = ((e.ti - k * GAP) % TRAIL + TRAIL) % TRAIL; F.debris(e.tr[j * 2], e.tr[j * 2 + 1], 2, OLD); } e.vy = 0; e.landed2 = false; e.box = null; return true; },
  // the skull drops to the floor and goes to pieces there
  dieThink(e, F) {
    if (!e.landed2) { e.vy = Math.min(6, e.vy + 0.25); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.landed2 = true; e.at = 4; F.sfx('thud'); } else { e.y += e.vy; e.at = 0; if (e.y > F.G.rh + 40) F.gone(e); } return; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) {
    if (e.dying) { drawBlink(ctx, e, sx, sy, F); return; }
    const A = (name) => F.an({ atlas: e.atlas, kind: 'boneserpent', anim: name }); const vert = A('vert'), tail = A('tail'), head = A(/^(rush|coil|coil2|plunge)$/.test(e.state) ? 'bite' : 'head'); if (!vert || !head) return;
    const ox = e.x - sx, oy = e.y - sy;
    for (let k = N; k >= 1; k--) {
      const j = ((e.ti - k * GAP) % TRAIL + TRAIL) % TRAIL, jn = ((j + 2) % TRAIL), x = e.tr[j * 2], y = e.tr[j * 2 + 1], a = Math.atan2(e.tr[jn * 2 + 1] - y, e.tr[jn * 2] - x);
      const m = k === N ? tail : vert, i = ((Math.round((a / (Math.PI * 2)) * 16) % 16) + 16) % 16; F.drawFrame(ctx, e, m.frames[i], x - ox, y - oy - 6, false);
    }
    const i = ((Math.round((e.hd / (Math.PI * 2)) * 16) % 16) + 16) % 16; F.drawFrame(ctx, e, head.frames[i], sx, sy - 6, false);
  },
};

AI.bonegiant = { think: AI.bonegiant, hit(e, dmg, a, F) { pays(e, F, dmg, a, 0.6); } };
export default family('bones', 'The Bone Host', K, AI);
