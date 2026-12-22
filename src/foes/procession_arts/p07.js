// The Undertow Maiden (Black Procession 7): her moves at run time. The roster gives her the seizing reach (grasp),
// the leap out of her own water (breach) and the great lash of her hair (tress). She adds:
//   undertow  she throws up her arms and wails, and the water of the room runs in to her: while it runs he is drawn
//             toward her along the floor (not in the air: a jump breaks it), and hands of hair come up out of the
//             water about her feet for whoever was brought there. A rune marks the ring; streaks show the pull
//   bubble    she blows the water in her cupped hands into a drowning bubble that drifts after him; near him it
//             swells and bursts into thrown drops; his blade pops it; caught in it he is held a moment
//   sink      her ward: as he swings at her from close she goes down into her puddle (nothing of her to hit: only
//             the rings and a slick of hair), and comes up on his other side. She cannot do it again for a while
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const HAIR = ['#0e0f2a', '#181739', '#232249', '#484d74', '#677597'], VEIL = ['#222c56', '#3a5482', '#628aaa', '#9fc4d0', '#e0f4ee'];
const WAT = ['#0c2246', '#1a4474', '#3474a4', '#72b0d2', '#c4ecee'];
const BUB = ['bub0', 'bub1', 'bub2', 'bub3'], SWELL = ['swell0', 'swell1'], DROP = ['drop0', 'drop1', 'drop2'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const worn = (e) => !(e.action === 'sink' && e.sunk === 1);
export default {
  n: 7,
  drill: ['undertow', 'bubble'],
  ranged: ['undertow', 'bubble'],
  range: { undertow: 150, bubble: 215 },
  stats: { bits: ['#1a4474', '#3474a4', '#c0c1d3', '#d9a633'] },
  cloth: [
    // her hair: heavy wet strands from the crown and the nape down her back, a lock over her shoulder
    { at: 'hairA', w: [4, 4, 4, 4, 3, 3, 3, 3, 3, 2, 2, 2, 1, 1], seg: 3, ramp: HAIR, layer: 'back', g: 0.3, drag: 0.86, behind: -3, hold: 40 },
    { at: 'hairB', w: [4, 4, 4, 3, 3, 3, 3, 2, 2, 2, 1, 1], seg: 3, ramp: HAIR, layer: 'back', g: 0.32, drag: 0.86, behind: -1, hold: 40 },
    { at: 'hairC', w: [2, 3, 3, 3, 2, 2, 2, 1, 1], seg: 3, ramp: HAIR, layer: 'front', g: 0.3, drag: 0.86, behind: 5, hold: 40 },
    // the veil's tatters, from the comb
    { at: 'veilA', w: [5, 6, 6, 5, 5, 4, 4, 3, 3], seg: 3, ramp: VEIL, fringe: 4, layer: 'back', g: 0.2, drag: 0.88, behind: -5, hold: 30, when: worn },
    { at: 'veilB', w: [3, 3, 3, 3, 2, 2], seg: 3, ramp: VEIL, fork: true, layer: 'back', g: 0.18, drag: 0.88, behind: -7, hold: 30, when: worn },
  ],
  init(e) { e.sinkCd = 50; e.sunk = 0; },
  // what suits the ground between them: the bubble from afar, the undertow to bring him in, hair and hands up close
  pick(e, F, k, aim, adx) {
    const far = aim === 'undertow' || aim === 'bubble';
    if (adx > 150) return 'bubble';
    if (adx > 84) return e.lastFar === 'bubble' ? 'undertow' : far ? aim : e.turn & 1 ? 'undertow' : 'tress';
    return far ? ['grasp', 'tress', 'breach'][e.turn % 3] : aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'undertow') { e.lastFar = aim; return true; }
    if (aim !== 'bubble') return false;
    e.lastFar = aim;
    const [ax, ay] = F.leadAim(x, y, 1.25, 0.2, 20), dmg = Math.max(1, Math.ceil(F.st(e).atk * 0.8));
    X.shoot(e, F, x, y, ax, ay, { frames: BUB, dur: 6, r: 7, life: 240, home: 0.04, parry: true, dmg,
      think(s) {
        const p = F.p; s.y += Math.sin(s.t * 0.11) * 0.3; s.flip = s.vx < 0;
        if (s.t % 16 === 0) F.debris(s.x, s.y + 7, 1, [WAT[2], WAT[3]]);
        // near him it swells, and bursts
        if (!s.fuse && !p.dead && Math.abs(p.x - s.x) < 30 && Math.abs(p.y - 30 - s.y) < 40) { s.fuse = s.t + 20; s.frames = SWELL; s.dur = 3; s.r = 9; s.vx *= 0.4; s.vy *= 0.4; s.home = 0; F.sfx('tell'); }
        if (s.fuse && s.t >= s.fuse) { s.burst = 1; s.dead = true; }
      },
      onEnd(s) {
        const p = F.p; F.debris(s.x, s.y, 9, [WAT[1], WAT[2], WAT[3], WAT[4]]); F.sfx('hiss');
        if (s.burst) { for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.5; X.shoot(e, F, s.x, s.y, Math.cos(a) * 2.3, Math.sin(a) * 2.3 - 0.4, { frames: DROP, dur: 3, r: 3, life: 20, g: 0.05, dmg: Math.max(1, Math.ceil(dmg * 0.6)) }); } return; }
        // it closed on him: he is held in it a moment
        if (!p.dead && !e.dead && !e.dying && Math.abs(p.x - s.x) < 16 && Math.abs(p.y - 30 - s.y) < 34) e.pinned = Math.max(e.pinned || 0, 16);
      } });
    F.sfx('cast'); return true;
  },
  hit(e) { if (e.action === 'sink') { const fr = e.sinkFr || 0; if (fr >= 2 && fr <= 5) return false; } },
  tick(e, F, k, X) {
    // the spent hair comes down on the floor a key after the last of the blow, and is felt and heard as it lands
    if (e.action !== 'tress' || F.frame(e) < 9) e.fell = 0; else if (!e.fell) { e.fell = 1; F.shake(4); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 78, e.y - 1); }
    const p = F.p;
    if (e.sinkCd > 0) e.sinkCd--;
    if (e.action === 'sink') {
      const fr = (e.sinkFr = F.frame(e)); e.rose = 1;
      if (fr >= 2 && fr <= 5) e.untargetable = true;
      if (fr >= 4 && !e.sunk) {
        // under: she goes through the water to his other side (or as near it as there is floor)
        e.sunk = 1; const side = Math.sign(p.x - e.x) || e.face, x0 = e.x;
        for (const d of [46, 34, 62, -46]) { const tx = p.x + side * d; if (X.canMove(e, F, tx - e.x)) { e.x = tx; break; } }
        for (let i = 1; i < 4; i++) F.debris(x0 + ((e.x - x0) * i) / 4, e.y - 2, 2, [WAT[2], WAT[3]]);
        F.face(e);
      }
      if (fr >= 5 && e.sunk === 1) { e.sunk = 2; F.sfx('rise'); F.debris(e.x, e.y - 4, 8, [WAT[1], WAT[2], WAT[3], WAT[4]]); }
      return false;
    }
    if (e.rose && free(e)) { e.rose = 0; e.cd = Math.min(e.cd, 9); }
    e.sunk = 0; e.sinkFr = 0;
    if (e.action === 'undertow') {
      const fr = F.frame(e);
      if (fr >= 1 && !e.utS) { e.utS = 1; F.sfx('groan'); F.rune(e.x, e.y, 40, { w: 76 }); }
      if (fr >= 2 && fr <= 8 && !p.dead && p.onGround && Math.abs(p.y - e.y) < 40) { const d = e.x - p.x, ad = Math.abs(d); if (ad < 176 && ad > 12) p.vx += Math.sign(d) * 0.4; }
      if (fr === 6 && e.utS === 1) { e.utS = 2; F.sfx('rise'); F.shake(2); }
    } else e.utS = 0;
    // he swings at her from close: she goes under
    if (free(e) && !e.sinkCd && p.atk && !p.dead && Math.abs(p.x - e.x) < 78 && Math.abs(p.y - e.y) < 44) {
      e.sinkCd = 260; e.evade = Math.max(e.evade || 0, 110); X.act(e, F, 'sink'); F.sfx('hiss'); F.debris(e.x, e.y - 4, 6, [WAT[2], WAT[3], WAT[4]]); return true;
    }
    return false;
  },
  landed(e, F) { if (e.action === 'undertow') { e.pinned = 14; F.sfx('creak'); } else if (e.action === 'breach') F.shake(3); },
  // the undertow: the water of the floor running in to her, in long dashes
  under(ctx, e, x, y, F) {
    if (e.action !== 'undertow' || e.dying) return; const fr = F.frame(e); if (fr < 2 || fr > 8) return;
    const X0 = Math.round(x), Y0 = Math.round(y);
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) {
      const d = 176 - ((e.t * 3 + i * 23) % 150), l = 4 + (i % 3) * 3;
      const x0 = s > 0 ? X0 + d : X0 - d - l, yy = Y0 - 1 - (i % 2);
      ctx.fillStyle = i % 3 ? WAT[3] : WAT[2]; ctx.fillRect(x0, yy, l, 1);
      ctx.fillStyle = WAT[4]; ctx.fillRect(s > 0 ? x0 : x0 + l - 2, yy, 2, 1);   // (its bright head is the end nearer her)
    }
  },
  die(e, F) { e.untargetable = false; e.sunk = 0; F.sfx('hiss'); F.debris(e.x, e.y - 20, 8, [WAT[1], WAT[2], WAT[3], WAT[4]]); },
};
