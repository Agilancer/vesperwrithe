// The Pack: larder rats and the rat king, gaunt hounds, grey wolves that hunt in packs, tusk boars, the cave bear, the
// menagerie leopard, the twin-headed dog, the cage ape, the barrow mole, the chained mastiff and the quill hog.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/beasts.mjs -> atlas foe_beasts.
const names = (b, n) => Array.from({ length: n }, (_, i) => b + '_' + i);
const QUILL = names('quill', 16).map((q) => [q]), ROCK = names('rock', 4), CLOD = names('clod', 3);
const CHAIN = ['#141828', '#5d6c88', '#93a3b8'];
// the index of the frame drawn at a heading (frame i of n faces 360 / n * i degrees clockwise from x+, y down)
const dirIdx = (vx, vy, n) => ((Math.round(Math.atan2(vy, vx) / ((Math.PI * 2) / n)) % n) + n) % n;
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
const hitAt = (e, F, key = 'hit') => { const an = F.an(e); return an && an[key] !== undefined ? an[key] : 2; };
const on = (e, F, key) => F.frame(e) === hitAt(e, F, key);            // the frame its blow lands on
const past = (e, F) => F.frame(e) >= hitAt(e, F);
// the pace its legs were drawn for (the walk cycle's own `speed`), so the paws stay planted
const spd = (e, F, d = 1) => { const an = F.an(e); return (an && an.speed) || d; };
// a step forward; a low ledge in the way is hopped, anything taller turns it round. True if it went on.
function stride(e, F, v, hop = 3.6) {
  if (F.walk(e, v)) return true;
  if (!e.ground) return false;
  const st = F.st(e), nx = e.x + e.face * (v + st.w + 1);
  if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 36)) { F.jump(e, hop, e.face * Math.max(1.2, v)); return true; }
  return false;
}
// the mole under the earth meets a step in the floor: it goes on under it and comes out on the level beyond
function burrow(e, F) {
  const st = F.st(e);
  for (const d of [st.w + 6, st.w + 14, st.w + 22]) {
    const nx = e.x + e.face * d; if (nx < st.w + 2 || nx > F.G.rw - st.w - 2) return false;
    for (const y of [e.y - 8, e.y - 24, e.y - 40, e.y + 4, e.y + 20, e.y + 36]) { const f = F.floorAt(nx, y, y + 16); if (f !== null && !F.solid(nx, f - 4) && !F.solid(nx, f - 18)) { e.x = nx; e.y = f; e.ground = true; return true; } }
  }
  return false;
}
// how many of a brood are still about
const alive = (list) => { let n = 0; for (const r of list) if (!r.dead && !r.dying) n++; return n; };
// where each kind takes up again after a flinch (its own code sets the animation every tick)
const AFTER = { rat: 'run', ratking: 'walk', hound: 'run', wolf: 'circle', boar: 'walk', bear: 'walk', cat: 'stalk', twinhound: 'run', ape: 'walk', mole: 'above', mastiff: 'strain', quillhog: 'walk' };

// where it stands among the beasts on its side of him (wolves and hounds, on his floor): n nearer him than it, the
// nearest of those (ahead), and how many stand on its side and on the other
function rankOf(e, F, p, side = Math.sign(e.x - p.x) || 1) {
  const d0 = Math.abs(e.x - p.x); let n = 0, ahead = null, ad = 1e9, same = 1, other = 0;
  for (const o of F.G.enemies) {
    if (o === e || o.dead || o.dying || !((o.fam === 'beasts' && (o.kind === 'wolf' || o.kind === 'hound')) || o.fam === 'lycans' || (o.fam && F.st(o).was === 'lycans')) || Math.abs(o.y - p.y) > 60 || Math.abs(o.x - p.x) > 260) continue;   // a lycan at his side counts: a wolf takes the ring outside it
    const s = Math.sign(o.x - p.x) || 1, d = Math.abs(o.x - p.x); if (s !== side) { other++; continue; } same++;
    if (d < d0 || (d === d0 && o.t > e.t)) { n++; if (d0 - d < ad) { ad = d0 - d; ahead = o; } }
  }
  return { n, ahead: ad < 60 ? ahead : null, same, other };
}
// where a flanker comes down on his `side`: 44 to 64 px off him on clear floor, not on top of another body
function landX(e, F, p, side) {
  for (const d of [48, 56, 40, 64, 72]) { const x = F.clamp(p.x + side * d, 24, F.G.rw - 24);
    if (!F.G.enemies.some((o) => o !== e && !o.dead && !o.dying && Math.abs(o.x - x) < 22 && Math.abs(o.y - p.y) < 40)) return x; }
  return F.clamp(p.x + side * 52, 24, F.G.rw - 24);
}
// another body on its floor within a stride of it, on the side away from him or level with it
const crowded = (e, F) => F.G.enemies.some((o) => o !== e && !o.dead && !o.dying && o.ground !== false && Math.abs(o.y - e.y) < 20 && Math.abs(o.x - e.x) < 20 && Math.abs(o.x - F.p.x) <= Math.abs(e.x - F.p.x) + 4);
// a hound held back waits on its length: a slow to-and-fro, facing him
function prowl(e, F, p, hold) {
  const sway = Math.sin((e.t + (e.ph ?? (e.ph = F.irnd(0, 99)))) * 0.05) * 10, tx = p.x + (Math.sign(e.x - p.x) || 1) * (hold + sway), d = tx - e.x;
  let m = false; if (Math.abs(d) > 3) { e.face = Math.sign(d); m = F.walk(e, spd(e, F, 1) * 0.6); }
  F.face(e); F.anim(e, m ? 'walk' : 'idle'); return m;
}

export default {
  id: 'beasts', name: 'The Pack',
  kinds: {
    rat: { name: 'Larder Rat', areas: ['undercroft', 'aqueduct', 'oubliette', 'menagerie', 'stacks'], hp: 4, atk: 4, xp: 2, gold: [0, 1], w: 7, h: 20, spawn: 'edge', weak: ['fire'], touch: 0.5, reel: 8 },
    ratking: { name: 'Rat King', areas: ['undercroft', 'oubliette', 'aqueduct'], hp: 44, atk: 8, xp: 24, gold: [3, 8], w: 18, h: 28, spawn: 'edge', rare: 0.4, weak: ['fire'], touch: 0.6, reel: 4 },
    hound: { name: 'Gaunt Hound', areas: ['undercroft', 'menagerie', 'ossuary', 'ramparts'], hp: 16, atk: 9, xp: 9, gold: [1, 3], w: 14, h: 28, spawn: 'edge', weak: ['fire', 'holy'], touch: 0.5 },
    wolf: { name: 'Grey Wolf', areas: ['woods', 'menagerie', 'ramparts', 'cloister'], hp: 20, atk: 9, xp: 10, gold: [1, 3], w: 14, h: 32, spawn: 'edge', weak: ['fire'], resist: ['ice'], touch: 0.5 },
    boar: { name: 'Tusk Boar', areas: ['woods', 'menagerie', 'cloister', 'ramparts'], hp: 30, atk: 12, def: 1, xp: 15, gold: [1, 5], w: 16, h: 28, spawn: 'edge', weak: ['thrust'], resist: ['crush'], touch: 0.6, reel: 5 },
    bear: { name: 'Cave Bear', areas: ['menagerie', 'undercroft'], hp: 80, atk: 16, def: 2, xp: 42, gold: [3, 10], w: 28, h: 54, spawn: 'edge', armour: true, rare: 0.45, weak: ['fire'], resist: ['ice', 'crush'], touch: 0.5 },
    cat: { name: 'Menagerie Leopard', areas: ['menagerie', 'conservatory'], hp: 22, atk: 11, xp: 13, gold: [1, 4], w: 16, h: 28, spawn: 'edge', weak: ['storm'], touch: 0.5 },
    twinhound: { name: 'Twin-Headed Dog', areas: ['menagerie', 'ossuary', 'oubliette'], hp: 40, atk: 12, xp: 22, gold: [2, 6], w: 16, h: 38, spawn: 'edge', rare: 0.6, weak: ['holy'], resist: ['fire'], touch: 0.5, reel: 6 },
    ape: { name: 'Cage Ape', areas: ['menagerie', 'conservatory'], hp: 36, atk: 12, xp: 20, gold: [2, 6], w: 14, h: 46, spawn: 'edge', weak: ['fire'], touch: 0.5, reel: 6 },
    mole: { name: 'Barrow Mole', areas: ['conservatory', 'menagerie', 'ossuary'], hp: 24, atk: 11, xp: 14, gold: [1, 5], w: 13, h: 22, spawn: 'earth', weak: ['wind', 'storm'], resist: ['earth'], touch: 0.5 },
    mastiff: { name: 'Chained Mastiff', areas: ['menagerie', 'keep', 'undercroft', 'ramparts'], hp: 32, atk: 12, xp: 16, gold: [2, 6], w: 15, h: 32, spawn: 'place', touch: 0.5, reel: 4 },
    quillhog: { name: 'Quill Hog', areas: ['conservatory', 'menagerie', 'undercroft'], hp: 18, atk: 8, xp: 10, gold: [1, 3], w: 12, h: 20, spawn: 'edge', weak: ['crush', 'fire'], resist: ['thrust', 'stab'], touch: 0.8 },
  },

  init(e, F) {
    e.tm = 0; e.cd = F.irnd(30, 80); e.side = e.side || Math.sign(e.x - F.p.x) || 1;
    switch (e.kind) {
      case 'rat':   // rats come in a run of three or four
        go(e, 'run', F, 'walk'); e.bite = F.irnd(0, 30); e.flee = 0; e.pause = 0;
        if (!e.pup && e.zone) for (let i = 0, n = F.irnd(2, 3); i < n; i++) { const r = F.spawn('rat', e.x - e.face * (12 + i * 14), e.y, { lv: e.lv, pup: true }); if (r) { r.face = e.face; r.cd = F.irnd(10, 60); } }
        break;
      case 'ratking': e.kids = []; go(e, 'walk', F, 'walk'); break;
      case 'wolf':  // a wolf never comes alone: the first brings one or two more, and they share whose turn it is to go in
        if (!e.pack) { e.pack = { m: [e], t: 80, howled: false }; e.lead = true; for (let i = 0, n = F.irnd(1, 2); i < n; i++) F.spawn('wolf', e.x - e.face * (24 + i * 26), e.y, { lv: e.lv, pack: e.pack, side: i ? e.side : -e.side }); }
        else e.pack.m.push(e);
        e.ring = 56 + (e.pack.m.length - 1) * 34 + F.irnd(0, 12); go(e, 'idle', F, 'idle'); break;
      case 'mole': e.hide = [0, 0, 1, 1]; e.harmless = true; e.box = e.hide; go(e, 'under', F, 'tunnel'); e.cd = F.irnd(20, 50); break;
      case 'mastiff': e.x0 = e.x; e.chain = 92; go(e, 'sit', F, 'idle'); break;
      case 'cat': go(e, 'stalk', F, 'walk'); break;
      case 'hound': case 'twinhound': go(e, 'run', F, 'run'); break;
      default: go(e, 'walk', F, 'walk');
    }
  },

  think(e, F) {
    if (!F.an(e)) return;                         // the art is still on its way
    const p = F.p, st = F.st(e); e.tm++;
    if (e.anim === 'hurt') { if (!F.done(e)) return; e.anim = ''; go(e, AFTER[e.kind], F, null); }
    this[e.kind](e, F, p, st, p.x - e.x);
  },

  // ---- the larder rat: scurries at him in fits and starts, rears up and darts in teeth first, then skitters off
  rat(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'run') {
      if (e.pause > 0) { e.pause--; F.anim(e, 'idle'); return; }
      if (--e.cd <= 0) { e.cd = F.irnd(30, 90); e.pause = F.irnd(6, 22); }
      if (e.flee > 0) e.flee--; else if (ad > 6) e.face = Math.sign(dx);
      F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 1.4), 2.8)) e.face = -e.face;
      if (e.bite > 0) e.bite--;
      else if (e.ground && e.flee <= 0 && ad < 34 && ad > 6 && Math.abs(p.y - e.y) < 24) { e.face = Math.sign(dx) || e.face; go(e, 'bite', F, 'attack'); }
      return;
    }
    if (e.state === 'bite') {
      if (F.frame(e) >= 2 && !e.lunged && e.ground) { e.lunged = true; F.jump(e, 1.6, e.face * 2.6); F.sfx('step'); }
      if (e.lunged && F.frame(e) <= 3) F.strike(e, [0, -10, 14, 10], st.atk);
      if (F.done(e)) { e.lunged = false; e.flee = F.irnd(24, 50); e.bite = F.irnd(40, 80); e.face = -e.face; go(e, 'run', F, 'walk'); }
    }
  },

  // ---- the rat king: a heaving knot of rats that rolls after him and spits out one of its own at a time
  ratking(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 40) { F.anim(e, 'walk'); stride(e, F, spd(e, F, 0.45), 2.4); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 260) { if (alive(e.kids) < 4) { go(e, 'spit', F, 'attack'); F.sfx('groan'); } else e.cd = 60; }
      return;
    }
    if (e.state === 'spit') {
      if (on(e, F) && !e.fired) {
        e.fired = true; for (let i = e.kids.length - 1; i >= 0; i--) if (e.kids[i].dead) e.kids.splice(i, 1);
        const r = F.spawn('rat', e.x + e.face * 8, e.y - 16, { lv: e.lv, pup: true }); if (r) { r.face = e.face; F.jump(r, 3.2, e.face * 2.4); r.bite = 20; e.kids.push(r); }
        F.sfx('squelch');
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(80, 130); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the gaunt hound: runs him down, flattens itself, and springs at his throat; then wheels off and comes again.
  // Two or more hunt together: the one nearest him feints from the front (a flattening and no spring) while the one
  // behind it goes over his head and springs at his back; the rest hold off a length apiece instead of crowding in
  hound(e, F, p, st, dx) {
    const ad = Math.abs(dx), sp = e.rally > F.G.tick ? 1.15 : 1;
    switch (e.state) {
      case 'run': case 'hold': {
        F.face(e); const k = rankOf(e, F, p), mate = k.ahead; e.state = 'run';
        if (mate && ad < 150 && Math.abs(p.y - e.y) < 50 && e.ground && !(e.flankT > F.G.tick) && (mate.state === 'run' || mate.state === 'crouch')) {   // a mate in front of it: over him, to his back
          if (F.vault(e, landX(e, F, p, -Math.sign(dx) || -e.face))) { e.flankT = F.G.tick + 200; e.mv.after = (q) => { q.cd = Math.min(q.cd, 12); F.face(q); }; if (mate.state === 'run' && mate.cd > 0) go(mate, 'feint', F, 'attack'); return; }
        }
        const hold = k.n ? 70 + 34 * k.n : 0;   // the hounds behind keep a length apiece back
        if (ad > hold + 8 || ad > 150) { F.anim(e, ad > 150 ? 'run' : 'walk'); if (!stride(e, F, spd(e, F, 1) * sp)) F.anim(e, 'idle'); }
        else if (!prowl(e, F, p, hold)) e.state = 'hold';   // stood on its length (not a run that is stuck)
        if (e.cd <= 0 && e.ground && ad < 130 && ad > 44 && Math.abs(p.y - e.y) < 60) { if (F.claimToken(e, 1, 120)) go(e, 'crouch', F, 'attack'); else e.cd = F.irnd(14, 26); }
        else if (ad < 26 && e.ground) { e.face = -Math.sign(dx) || -e.face; go(e, 'back', F, 'run'); }
        return;
      }
      case 'feint':   // the flattening, a snarl, and no spring: it gives ground instead
        F.face(e); if (F.frame(e) >= 2) { e.cd = Math.max(e.cd, F.irnd(30, 50)); e.face = -Math.sign(dx) || -e.face; go(e, 'back', F, 'run'); F.sfx('groan'); }
        return;
      case 'crouch':
        if (F.frame(e) >= 3 && e.ground) { F.face(e); F.jump(e, 4.4, F.clamp(dx / 34, -4, 4)); go(e, 'pounce', F, 'pounce'); F.sfx('jump'); }
        return;
      case 'pounce':
        F.strike(e, [0, -28, 28, 24], st.atk);
        if (e.ground && e.tm > 2) { go(e, 'land', F, 'land'); F.spawnFx('dust', e.x, e.y); }
        return;
      case 'land':
        if (F.done(e)) { e.cd = F.irnd(50, 100); e.face = -Math.sign(dx) || -e.face; go(e, 'back', F, 'run'); }
        return;
      case 'back':
        F.anim(e, 'run'); if (!stride(e, F, spd(e, F, 2.6)) || e.tm > 34) go(e, 'run', F, 'walk');
    }
  },

  // ---- the grey wolf: the first to see him howls and the pack fans out round him, each to its own ring on its own side.
  // Its turns: one goes in to bite and runs on through to the far side; or, two together, one feints at his face while
  // the other sprints past him (over him, close to) and bites him in the back
  wolf(e, F, p, st, dx) {
    const P = e.pack, ad = Math.abs(dx);
    if (P && this.leadOf(P) === e && --P.t <= 0) this.turn(P, F, p);
    switch (e.state) {
      case 'idle':
        F.anim(e, 'idle'); F.face(e);
        if (P.howled || (ad < 280 && F.seen(e, 0))) { if (!P.howled) { P.howled = true; go(e, 'howl', F, 'howl'); F.sfx('groan'); } else go(e, 'circle', F, 'walk'); }
        return;
      case 'howl': if (F.done(e)) go(e, 'circle', F, 'walk'); return;
      case 'circle': {
        // its ring: the nearer it stands among the pack on its side, the tighter; it prowls to and fro across it
        if (crowded(e, F)) e.wide = F.G.tick + 40;   // a body at its shoulder: it takes the ring a stride wider a while
        // its orbit: the first two on a side at 60 and 100 px off him, any more a stride further out each, so the pack rings him instead of piling on
        const k = rankOf(e, F, p, e.side), ring = 62 + 36 * Math.min(k.n, 1) + 32 * Math.max(0, k.n - 1) + (e.jit ?? (e.jit = F.irnd(0, 8))) + (e.wide > F.G.tick ? 18 : 0), sway = Math.sin((e.t + (e.ph ?? (e.ph = F.irnd(0, 99)))) * 0.05) * 8;
        if (k.same - k.other >= 2 && k.n === 0 && ad < 120 && F.vault(e, p.x - e.side * ring)) { e.side = -e.side; return; }   // the side is crowded: over him to the other
        const at = Math.sign(e.x - p.x) || e.side;   // its ring is on his far side: over him to it, close to (never through him); or it keeps this side
        if (at !== e.side && ad < 110) { if (!(e.ground && ad > 30 && F.vault(e, F.clamp(p.x + e.side * ring, 24, F.G.rw - 24)))) e.side = at; return; }
        const tx = F.clamp(p.x + e.side * (ring + sway), 24, F.G.rw - 24), d = tx - e.x;
        if (Math.abs(tx - p.x) < ring - 24) { e.side = -e.side; return; }   // no room on this side (the room's end): the other
        if (Math.abs(d) > 2) { e.face = Math.sign(d); F.anim(e, Math.abs(d) > 70 ? 'run' : 'walk'); if (F.navStep(e, e.face * spd(e, F, 1) * (Math.abs(d) > 70 ? 1.6 : 1)) && !e.mv) e.side = -e.side; }
        else { F.face(e); F.anim(e, 'idle'); }
        return;
      }
      case 'rush': {
        e.face = Math.sign(dx) || e.face; F.anim(e, 'run'); stride(e, F, spd(e, F, 2.6) * (e.rally > F.G.tick ? 1.2 : 1));
        if (ad < 44 && Math.abs(p.y - e.y) < 40) go(e, 'bite', F, 'attack'); else if (e.tm > 150) { F.releaseToken(e); go(e, 'circle', F, 'walk'); }
        return;
      }
      case 'feint':   // in at his face, a snap at the air short of him, and a hop back out
        if (e.fk === undefined) { e.face = Math.sign(dx) || e.face; F.anim(e, 'run'); stride(e, F, spd(e, F, 2.4)); if ((ad < 62 && Math.abs(p.y - e.y) < 40) || e.tm > 110) { e.fk = 0; F.anim(e, 'feint', true); F.sfx('groan'); } return; }
        F.face(e); if (F.frame(e) >= 2 && ++e.fk >= 8) { e.fk = undefined; e.side = Math.sign(e.x - p.x) || e.side; go(e, 'circle', F, 'walk'); if (!F.hopBack(e, 1.1)) F.anim(e, 'walk'); }
        return;
      case 'flank':   // the sprint past him: along the floor, over him when it is close, then round on his back
        if (Math.sign(e.x - p.x) !== e.bside || Math.abs(e.x - p.x) < 24) {
          e.face = Math.sign(dx) || e.face; F.anim(e, 'run');
          if (F.navStep(e, e.face * spd(e, F, 2.6) * 1.15)) { if (!e.mv) { F.releaseToken(e); go(e, 'circle', F, 'walk'); } return; }   // the way is shut: back to its ring
          if (e.mv) { e.mv.after = (q) => { q.state = 'flank'; }; return; }   // a ledge or a gap hopped on the way
          if (ad < 64 && e.ground && F.vault(e, landX(e, F, p, e.bside))) { e.mv.after = (q) => { q.state = 'flank'; F.face(q); q.tm = 200; }; return; }
          if (ad < 36 && Math.abs(p.y - e.y) < 40) { go(e, 'bite', F, 'attack'); return; }   // no way over him: it bites where it is
          if (e.tm > 160) { F.releaseToken(e); go(e, 'circle', F, 'walk'); }
          return;
        }
        if (e.tm < 200) e.tm = 200; F.face(e);   // round on him: the bite (its windup holds a glint)
        if (ad < 48 && Math.abs(p.y - e.y) < 40) go(e, 'bite', F, 'attack'); else { F.anim(e, 'run'); stride(e, F, spd(e, F, 2.4)); if (e.tm > 290) { F.releaseToken(e); go(e, 'circle', F, 'walk'); } }
        return;
      case 'bite':
        if (on(e, F)) F.walk(e, 5);                                    // the lunge is the one stretched frame; the held bite stands where it landed
        if (F.frame(e) >= hitAt(e, F) && F.frame(e) <= hitAt(e, F) + 1) F.strike(e, [4, -28, 34, 20], st.atk);
        if (F.done(e)) { e.side = Math.sign(e.x - p.x) || e.side; F.releaseToken(e); go(e, 'circle', F, 'run'); }
    }
  },
  leadOf(P) { for (const w of P.m) if (!w.dead && !w.dying) return w; return null; },
  // whose turn it is: two circling and a token free, a feint from the side he faces and a flanker from the other;
  // else one goes in alone
  turn(P, F, p) {
    P.t = F.irnd(50, 100); const free = P.m.filter((w) => !w.dead && !w.dying && w.state === 'circle' && !w.mv);
    if (!free.length) return;
    const score = (w) => Math.abs(w.x - p.x) - (Math.sign(w.x - p.x) === p.face ? 400 : 0), front = free.slice().sort((a, b) => score(a) - score(b))[0];   // the feint comes at his face if it can
    // the flanker lands on his far side: the side with fewer bodies on it (away from the feint), and one from the pack's
    // side goes, so it crosses over him and comes down clear of its mates, never in among them
    const cnt = (sd) => F.G.enemies.filter((o) => !o.dead && !o.dying && !o.boss && Math.abs(o.y - p.y) < 60 && Math.abs(o.x - p.x) < 180 && (Math.sign(o.x - p.x) || 1) === sd).length;
    const fs = -Math.sign(front.x - p.x) || -p.face, bside = cnt(fs) <= cnt(-fs) ? fs : -fs;
    const fl = front && (free.find((w) => w !== front && (Math.sign(w.x - p.x) || 1) === -bside) || free.find((w) => w !== front));
    const bx = landX(fl || front, F, p, bside), room = bx > 24 && bx < F.G.rw - 24 && F.floorAt(bx, p.y - 30, p.y + 30) !== null;   // room at his back to land in
    if (fl && room && F.claimToken(fl, 1, 260)) { go(front, 'feint', F, 'run'); front.fk = undefined; go(fl, 'flank', F, 'run'); fl.bside = bside; P.t += 40; return; }
    // one goes in alone: the innermost on a side, so it never runs in through a mate's ring (the outer ones close up after)
    const inner = free.filter((w) => !free.some((o) => o !== w && Math.sign(o.x - p.x) === Math.sign(w.x - p.x) && Math.abs(o.x - p.x) < Math.abs(w.x - p.x)));
    const pick = inner[F.irnd(0, inner.length - 1)] || free[0]; if (F.claimToken(pick, 1, 180)) go(pick, 'rush', F, 'run'); else P.t = F.irnd(16, 30);
  },
  // ---- the tusk boar: rakes the floor with a forefoot twice, then charges in a straight line until something
  // stops it; a wall stuns it, open floor only skids it round
  boar(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'walk':
        if (ad > 44) { F.face(e); F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.8))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
        if (--e.cd <= 0 && e.ground && ad < 300 && ad > 56 && Math.abs(p.y - e.y) < 40) { F.face(e); go(e, 'paw', F, 'attack'); F.sfx('step'); }
        return;
      case 'paw':
        if (e.at % 10 === 5) F.spawnFx('dust', e.x + e.face * 18, e.y);
        if (F.done(e)) { go(e, 'charge', F, 'charge'); F.sfx('dash'); }
        return;
      case 'charge': {
        const v = spd(e, F, 3); F.strike(e, [6, -26, 20, 24], st.atk);
        if (e.tm % 8 === 0) F.spawnFx('dust', e.x - e.face * 14, e.y);
        if (!F.walk(e, v)) {
          if (F.wallAt(e.x + e.face * (v + st.w + 1), e.y, 1, 26)) { go(e, 'stun', F, 'stun'); F.shake(4); F.sfx('thud'); F.debris(e.x + e.face * st.w, e.y - 18, 6, ['#2a2030', '#4a4450', '#857d84']); }
          else go(e, 'skid', F, 'idle');
          return;
        }
        if ((p.x - e.x) * e.face < -80 || e.tm > 160) go(e, 'skid', F, 'idle');
        return;
      }
      case 'skid':
        F.walk(e, Math.max(0, 2.6 - e.tm * 0.16)); if (e.tm % 4 === 0 && e.tm < 14) F.spawnFx('dust', e.x + e.face * 12, e.y);
        if (e.tm > 24) { e.cd = F.irnd(50, 100); go(e, 'walk', F, 'walk'); }
        return;
      case 'stun': F.anim(e, 'stun'); if (e.tm > 84) { e.cd = F.irnd(30, 70); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the cave bear: lumbers after him and, close in, rears up to its full height and brings both paws down
  bear(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 60) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.8))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 84 && Math.abs(p.y - e.y) < 70) { go(e, 'maul', F, 'attack'); F.sfx('groan'); }
      return;
    }
    if (e.state === 'maul') {
      if (on(e, F)) { F.strike(e, [0, -64, 60, 64], Math.round(st.atk * 1.25)); if (!e.struck) { e.struck = true; F.shake(5); F.sfx('swingHeavy'); F.spawnFx('dust', e.x + e.face * 30, e.y); F.spawnFx('dust', e.x + e.face * 44, e.y); } }
      if (F.done(e)) { e.struck = false; e.cd = F.irnd(60, 110); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the menagerie leopard: creeps in low, wiggles its haunches and leaps the whole gap to land on him;
  // a raking swipe if he is close, then it lopes off to come round again
  cat(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'stalk':
        F.face(e); if (ad > 120) { F.anim(e, 'walk'); stride(e, F, spd(e, F, 0.9)); } else F.anim(e, 'idle');
        if (--e.cd <= 0 && e.ground && ad < 180 && ad > 50) go(e, 'gather', F, 'attack');
        else if (e.cd < 30 && e.ground && ad < 36) go(e, 'swipe', F, 'swipe');
        return;
      case 'gather':
        if (F.frame(e) >= 4 && e.ground) { F.face(e); F.jump(e, 5, F.clamp(dx / 40, -4.4, 4.4)); go(e, 'leap', F, 'leap'); F.sfx('jump'); }
        return;
      case 'leap':
        F.strike(e, [0, -28, 30, 24], st.atk);
        if (e.ground && e.tm > 2) { go(e, 'land', F, 'land'); F.spawnFx('dust', e.x, e.y); }
        return;
      case 'land':
        if (F.done(e)) { if (ad < 40) { F.face(e); go(e, 'swipe', F, 'swipe'); } else this.lope(e, F, dx); }
        return;
      case 'swipe':
        if (on(e, F)) F.strike(e, [4, -30, 28, 26], st.atk);
        if (F.done(e)) this.lope(e, F, dx);
        return;
      case 'away': F.anim(e, 'run'); if (!stride(e, F, spd(e, F, 2.6)) || e.tm > 44) go(e, 'stalk', F, 'walk');
    }
  },
  lope(e, F, dx) { e.cd = F.irnd(50, 100); e.face = -Math.sign(dx) || -e.face; go(e, 'away', F, 'run'); },

  // ---- the twin-headed dog: both heads snarl; the low one snaps at his legs and the high one at his throat
  twinhound(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'run':
        F.face(e); F.anim(e, ad > 140 ? 'run' : 'walk'); if (ad > 34 && !stride(e, F, spd(e, F, 1))) F.anim(e, 'idle'); if (ad <= 34) F.anim(e, 'idle');
        if (--e.cd <= 0 && ad < 54 && Math.abs(p.y - e.y) < 50) go(e, 'bite', F, 'attack');
        return;
      case 'bite':
        if (on(e, F, 'hit') || on(e, F, 'hit2')) F.walk(e, 2);         // each snap carries it a step; between them its feet are planted
        if (on(e, F, 'hit')) F.strike(e, [8, -20, 34, 20], st.atk);
        if (on(e, F, 'hit2')) F.strike(e, [8, -48, 34, 26], st.atk);
        if (F.done(e)) { e.cd = F.irnd(40, 80); e.face = -Math.sign(dx) || -e.face; go(e, 'back', F, 'run'); }
        return;
      case 'back': F.anim(e, 'run'); if (!stride(e, F, spd(e, F, 2.4)) || e.tm > 26) go(e, 'run', F, 'walk');
    }
  },

  // ---- the cage ape: keeps its distance and hurls stones in a high arc; if he comes close it leaps and hammers
  // the floor in front of it with both fists
  ape(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'walk':
        F.face(e); if (ad > 170) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.6))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
        if (--e.cd <= 0 && e.ground) { if (ad < 80 && Math.abs(p.y - e.y) < 50) go(e, 'slam', F, 'slam'); else if (ad < 320) go(e, 'throw', F, 'attack'); else e.cd = 30; }
        return;
      case 'throw':
        if (F.frame(e) < 2) F.face(e);
        if (on(e, F) && !e.fired) {
          e.fired = true; const x = e.x + e.face * 30, y = e.y - 52, g = 0.2, T = F.clamp(Math.abs(p.x - x) / 3, 24, 60), vx = (p.x - x) / T, vy = (p.y - 12 - y - 0.5 * g * T * T) / T;
          F.shoot(e, { x, y, vx, vy, g, frames: ROCK, dur: 4, r: 6, life: 150, parry: true, onEnd: (s) => F.spawnFx('dust', s.x, s.y) }); F.sfx('swingHeavy');
        }
        if (F.done(e)) { e.fired = false; e.cd = F.irnd(50, 100); go(e, 'walk', F, 'walk'); }
        return;
      case 'slam':
        if (F.frame(e) >= 1 && F.frame(e) <= 2) F.walk(e, 1.4);
        if (on(e, F)) { F.strike(e, [-6, -30, 52, 30], Math.round(st.atk * 1.2)); if (!e.struck) { e.struck = true; F.shake(4); F.sfx('thud'); } }
        if (F.done(e)) { e.struck = false; e.cd = F.irnd(50, 90); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the barrow mole: swims under the earth toward him as a moving heap of soil; when it is under his feet the
  // ground shivers and heaves, and it bursts up claws first. It ambles about a while, then digs back down.
  mole(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.harmless) { e.hide[0] = e.x; e.hide[1] = e.y + 800; }   // nothing of it is above the ground to strike
    switch (e.state) {
      case 'under':
        F.anim(e, 'tunnel');
        if (ad > 4) { e.face = Math.sign(dx); if (!F.walk(e, 1.2) && !burrow(e, F)) e.face = -e.face; }
        if (e.tm % 12 === 0) F.spawnFx('dust', e.x, e.y);
        if (--e.cd <= 0 && ad < 10 && Math.abs(p.y - e.y) < 6) go(e, 'erupt', F, 'attack');
        else if (e.tm > 420) go(e, 'erupt', F, 'attack');
        return;
      case 'erupt':
        if (F.frame(e) >= 3 && e.harmless) {
          e.harmless = false; e.box = null; F.shake(3); F.sfx('thud');
          for (let i = 0; i < 4; i++) F.shoot(e, { x: e.x + F.rnd(-6, 6), y: e.y - 8, vx: F.rnd(-1.8, 1.8), vy: F.rnd(-4.6, -3), g: 0.22, frames: [CLOD[i % 3]], dur: 99, r: 4, dmg: Math.ceil(st.atk * 0.5), life: 90 });
        }
        if (F.frame(e) >= 4 && F.frame(e) <= 5) F.strike(e, [-14, -42, 28, 42], st.atk);
        if (F.done(e)) go(e, 'above', F, 'idle');
        return;
      case 'above':
        if (ad > 30) { F.face(e); F.anim(e, 'walk'); stride(e, F, spd(e, F, 0.5), 2.6); } else F.anim(e, 'idle');
        if (e.tm > 140) go(e, 'dig', F, 'dig');
        return;
      case 'dig':
        if (F.frame(e) >= 2 && !e.harmless) { e.harmless = true; e.box = e.hide; e.hide[0] = e.x; e.hide[1] = e.y + 800; F.spawnFx('dust', e.x, e.y); }
        if (F.done(e)) { e.cd = F.irnd(40, 90); go(e, 'under', F, 'tunnel'); }
    }
  },

  // ---- the chained mastiff: sits by its ring in the floor until he comes near, then hauls at the end of its chain
  // barking, and lunges as far as the chain lets it
  mastiff(e, F, p, st) {
    const fx = p.x - e.x0, near = Math.abs(fx) < e.chain + 100 && Math.abs(p.y - e.y) < 90;
    switch (e.state) {
      case 'sit': F.anim(e, 'idle'); if (near) { go(e, 'strain', F, 'strain'); F.sfx('groan'); } return;
      case 'strain': {
        const tx = F.clamp(p.x - Math.sign(p.x - e.x || 1) * 24, e.x0 - e.chain, e.x0 + e.chain);
        if (Math.abs(tx - e.x) > 4) { e.face = Math.sign(tx - e.x); F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 1))) F.anim(e, 'strain'); }
        else { F.face(e); F.anim(e, 'strain'); }
        if (--e.cd <= 0 && Math.abs(p.x - e.x) < 64 && Math.abs(p.y - e.y) < 50) { F.face(e); go(e, 'lunge', F, 'attack'); }
        else if (!near && e.tm > 60) { e.face = Math.sign(e.x0 - e.x) || e.face; go(e, 'home', F, 'walk'); }
        return;
      }
      case 'lunge':
        if (on(e, F)) { if (Math.abs(e.x + e.face * 6 - e.x0) <= e.chain + 4) F.walk(e, 6); else if (!e.jerk) { e.jerk = true; F.shake(2); F.sfx('tick'); } }   // the lunge is the one stretched frame
        if (F.frame(e) >= hitAt(e, F) && F.frame(e) <= hitAt(e, F) + 1) F.strike(e, [6, -30, 34, 24], st.atk);
        if (F.done(e)) { e.jerk = false; e.cd = F.irnd(40, 80); go(e, 'strain', F, 'strain'); }
        return;
      case 'home':
        F.anim(e, 'walk'); if (Math.abs(e.x - e.x0) > 6) { e.face = Math.sign(e.x0 - e.x); stride(e, F, spd(e, F, 1)); } else go(e, 'sit', F, 'idle');
        if (near) go(e, 'strain', F, 'strain');
    }
  },

  // ---- the quill hog: waddles after him, then turns its back, rattles its quills up and looses a fan of them;
  // anything that strikes the raised quills is pricked for it
  quillhog(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      if (ad > 40) { F.face(e); F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.5), 2.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 200 && ad > 20 && Math.abs(p.y - e.y) < 80) { e.face = -Math.sign(dx) || e.face; go(e, 'bristle', F, 'attack'); F.sfx('tick'); }
      return;
    }
    if (e.state === 'bristle') {
      if (on(e, F) && !e.fired) {
        e.fired = true; const x = e.x - e.face * 10, y = e.y - 16, a0 = Math.atan2(p.y - 30 - y, p.x - x);
        for (let i = -2; i <= 2; i++) { const a = a0 + i * 0.28, vx = Math.cos(a) * 3.4, vy = Math.sin(a) * 3.4 - 0.6; F.shoot(e, { x, y, vx, vy, g: 0.05, frames: QUILL[dirIdx(vx, vy, 16)], dur: 99, r: 4, life: 110, parry: true, think: steerQ }); }
        F.sfx('shot');
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(80, 140); go(e, 'walk', F, 'walk'); }
    }
  },

  // a blow lands: the kind's own flinch, unless it is set on what it is doing
  hit(e, dmg, a, F) {
    const k = e.kind, s = e.state;
    if (k === 'mole' && e.harmless) return false;
    if (k === 'quillhog' && s === 'bristle') { F.hurt(Math.ceil(F.st(e).atk * 0.5), e.x); return false; }   // the quills are up
    if ((k === 'boar' && (s === 'charge' || s === 'stun')) || (k === 'bear' && s === 'maul') || s === 'pounce' || s === 'leap' || s === 'erupt') return;
    if (k === 'mastiff' && s === 'sit') go(e, 'strain', F, null);
    F.anim(e, 'hurt', true);
  },
  // the dying lie where they fall (and a rat king bursts into the rats it was made of)
  die(e, F) {
    e.harmless = true; e.box = null; F.anim(e, 'death', true);
    if (e.kind === 'ratking') { F.blood(e.x, e.y - 12, 10, 0, 1); for (let i = 0; i < 3; i++) { const r = F.spawn('rat', e.x + F.rnd(-8, 8), e.y - 10, { lv: e.lv, pup: true }); if (r) { r.face = i & 1 ? 1 : -1; F.jump(r, F.rnd(2.4, 3.6), r.face * F.rnd(1, 2.4)); r.flee = 40; } } }
    if (e.kind === 'bear') { F.shake(4); F.sfx('thud'); }
    return true;
  },
  dieThink(e, F) {
    if (!e.ground) { e.vy = Math.min(6, (e.vy || 0) + 0.25); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; e.ground = true; } else e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); }
    if (F.done(e)) F.gone(e);
  },
  // the mastiff's chain runs from its ring in the floor to its collar, sagging when there is slack
  draw(ctx, e, sx, sy, F) {
    if (e.kind === 'mastiff') {
      const rx = Math.round(sx + e.x0 - e.x), ry = Math.round(sy), sit = e.anim === 'idle', cx = Math.round(sx + e.face * (sit ? 7 : 14)), cy = Math.round(sy - 34);
      // links three pixels long, lit on top and inked underneath so they read on dark stone; slack it hangs in a curve and lies along the floor, hauled on it is a bar
      const d = Math.hypot(cx - rx, cy - ry), slack = Math.max(0, e.chain - d), taut = e.anim === 'strain' || e.anim === 'attack', sag = taut ? Math.min(2, slack * 0.05) : slack * 0.5 + 4, n = Math.max(5, Math.round((d + sag) / 4));
      for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(rx + (cx - rx) * t), y = Math.min(Math.round(sy) - 2, Math.round(ry - 2 + (cy - ry + 2) * t + Math.sin(t * Math.PI) * sag));
        ctx.fillStyle = CHAIN[0]; ctx.fillRect(x - 2, y - 2, 4, 4); ctx.fillStyle = CHAIN[i & 1 ? 1 : 2]; ctx.fillRect(x - 1, y - 1, i & 1 ? 2 : 3, 2); if (!(i & 1)) { ctx.fillStyle = CHAIN[1]; ctx.fillRect(x - 1, y, 3, 1); } }
      ctx.fillStyle = CHAIN[0]; ctx.fillRect(rx - 5, ry - 5, 10, 5); ctx.fillStyle = CHAIN[1]; ctx.fillRect(rx - 4, ry - 4, 8, 3); ctx.fillStyle = CHAIN[2]; ctx.fillRect(rx - 3, ry - 5, 6, 1); ctx.fillStyle = CHAIN[0]; ctx.fillRect(rx - 2, ry - 3, 4, 2);
    }
    F.drawAnim(ctx, e, sx, sy);
  },
};
// a quill turns its picture to face where it flies
function steerQ(s) { s.frames = QUILL[dirIdx(s.vx, s.vy, 16)]; }
