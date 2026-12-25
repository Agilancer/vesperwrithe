// The boss of mirrors: The Reflection. Art: tools/art/bosses/mirrors.mjs -> atlases boss_mirrors, boss_mirrors_long.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// Lord Straker as a glass has him, stepped out of it: his size, his coat, his bun, cracked through; and a scarf that hangs upward. For half his life he is a
// mirror first: between his own attacks he stands where the reflection would stand across the middle of the gallery, running when Straker runs, jumping when he
// jumps, ducking when he ducks and stepping back when he dodges; and a man on his feet cannot walk through him (he meets him at the glass), only leap over.
//   THE ANSWER (his own). He is glass: a blow bites a tenth (a grey number, a chip of silver, no flash). But a blow of his own blade that meets the glass is
//              given back: a glint runs up the glass sabre (the beat), and 20 ticks later he cuts with the same swing (standing, low, or in the air) at the place
//              where Straker stood. If that cut meets no one because he stepped or dashed out of it (more than 16 px), he is caught in his own cut: he reels,
//              the cracks open, and for 72 ticks a blade bites in full. A man who only stood out of reach, was in the air, or had been struck away is no catch.
//              Only a swung blade is given back: a spell, a shot, a thrown weapon or a familiar's blow never is, and while he is caught those bite half.
//   Lunge      down on the back leg with the blade drawn level, 20 ticks, then in along the floor behind the point, and a thrust at the end of it. Jump it as he comes.
//   The glass  he walks into the nearest standing mirror and is seen walking off inside it; then he is seen walking into the one nearest Straker (36 ticks, lit),
//              and bursts out of it low along the floor. Be away from the lit glass, or jump him.
//   Plunge     in under him, up over his head with the point straight down (20 ticks), down at him, and a cut round the landing (12).
//   Late glass he lays his palm to the air, and the glass gives back a man LATE: Straker's own outline, silver, comes after him along the very way he went a
//              second and a half ago, for five seconds. It hurts him once and breaks on him. Do not stand still, and do not go back the way you came (over it is well).
//   Shards     (for a man up on a ledge) splinters gather in an arch over the place he stands, 36 ticks, then fly in at it one by one. Walk out from under it.
// At half life he goes backwards into the great broken glass in the middle of the gallery, his arms wide; every standing mirror cracks; and what comes up in it is
// what a bent glass makes of a man. From there on he is THE LONG MAN, twice Straker's height, and nothing in his reach is safe but his own feet:
//   THE ANSWER is a chop, from straight over his head, at the place where Straker stood (22 ticks; and he throws it unasked, with ten more). It is long: a man
//              cannot back out of it, only go IN under him (or through, behind him). If it meets no one the point is in the boards, and he hauls at it bent
//              double, open, for 58 ticks. (To a man already at his feet he gives the low cut instead.)
//   Level cuts high (he folds at the waist and winds the blade level behind his back: crouch) or low (down on his heels, the blade flat to the floor behind him:
//              jump), 28 ticks each, and either goes right round the front of him.
//   The reach  he puts his arm into the nearest glass to the elbow, and it comes out of the glass nearest Straker: a hand laid to the inside of it shows where,
//              fingers up at a man's chest (crouch) or let down along the floor (jump), 36 ticks. Cut the arm while it is out and he is held fast by it, open.
//   Long step  one knee up to his chest (30 ticks), and a foot comes down 104 px ahead, on the mark. Then he is on the other side.
//   The thrust for a man on a high ledge: he folds up under him, 26 ticks, and stands up all at once behind the point. Step along.
//   and in his last quarter the late glass again, with all the rest going on.
// He does not hurt by touch. He starts nothing while the house's guard (Silver backing: his blade upright, his pose `guard`) is up; it rises only while he stands off
// a sword's length and nothing of his is in the air, and waits two seconds after he has been open. His weakness (slash, holy) counts a quarter more (both three
// tenths), his resistance (dark) a fifth less, but not while he is open.
// Dying, the long glass comes off him a pane at a time, and there is a man of Straker's size under it, on one knee. He gets up. He takes hold of his scarf, and it
// falls the right way. He holds up his palm; he smiles; and all the glass in the gallery goes with him.
const ONE = 'boss_mirrors', TWO = 'boss_mirrors_long';
const TELL = { lunge: 20, shards: 36, glass: 36, plunge: 20, cut: 12, own: 10, reach: 36 };
const LAG = 20, CAUGHT = 72, STUCK = 58, HELD = 74, BEHIND = 90, LATE = 300;   // the beat; how long he stands caught, stuck, held; how late the late glass is, and how long it walks
const GLASS = 1 / 10, OPEN = 1, SOFT = 1 / 2;   // what a blow bites on the glass; Straker's own blade on him open; anything else on him open
const WEAK = ['holy', 'slash'], RESIST = ['dark'];
const DMG = { copy: 0.58, cut: 0.62, lunge: 0.62, burst: 0.62, shard: 0.5, dive: 0.66, land: 0.58, late: 0.5, chop: 0.65, high: 0.62, low: 0.62, arm: 0.62, step: 0.6, up: 0.62 };   // of his attack
const SILVER = ['#46628a', '#7896b4', '#b4d0e0', '#e6f4f4'], SP = 2.2, SILL = 16, GAP = 0.45;   // the great glass's sill; and how far down a blow may take the first of him
// what his cuts strike, picture by picture of the swing: [ahead, down, w, h] (the painting covers every one of them)
const CUTS = { slash_stand: { 2: [2, -87, 61, 79], 3: [14, -28, 59, 23], 4: [14, -25, 59, 23], 5: [14, -27, 58, 23] }, slash_crouch: { 2: [2, -75, 58, 72], 3: [14, -23, 50, 18], 4: [14, -22, 50, 18], 5: [14, -23, 50, 18] }, slash_air: { 2: [2, -91, 56, 78], 3: [14, -35, 45, 28], 4: [14, -34, 40, 34], 5: [14, -34, 44, 28] }, stab: { 2: [6, -32, 74, 16], 3: [10, -32, 70, 16] } };
const FAR = 104, ARM = [24, 76, 118], UNDER = 56;   // how far his long step takes him; the arm out of the glass, picture by picture; and how near his feet is under his blow

export default {
  area: 'mirrors', id: 'mirrors', name: 'The Reflection', pages: [TWO],
  hp: 175, atk: 15, def: 2, xp: 500, gold: [90, 150], w: 7, h: 54, touch: 0,
  weak: WEAK, resist: RESIST,

  // ---- the gallery: ledges in mirrored pairs up both sides, one over the middle where the room is tall enough
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    L(Math.round(W * 0.2), 5, F0 - 4);
    L(Math.round(W * 0.32), 5, F0 - 8);
    if (F0 - 12 - 5 >= 1) A.plat(Math.round(W / 2) - 4, Math.round(W / 2) + 3, F0 - 12);
    if (F0 - 16 - 5 >= 1) L(Math.round(W * 0.32), 5, F0 - 16);   // the top pair, a jump up from the middle ledge
  },

  init(e, F) {
    const rw = F.G.rw; e.floor = e.y; e.face = -1; e.phase = 1; e.state = 'echo'; e.cd = 150; e.last = []; e.atlas = ONE; F.need(TWO); e.lf = -1; e.byWay = true;
    e.mirrors = [0.17, 0.348, 0.652, 0.83].map((f) => ({ x: Math.round(rw * f), y: e.y, state: 0, lit: 0 })); e.paneX = Math.round(rw / 2);
    e.way = []; e.late = null; e.rips = []; e.arm = null; e.inn = null; e.ring = []; e.bits = []; e.cp = null; e.caughtN = 0; e.pside = 0; e.rc = { x: e.x, y: e.y - 30 };
    e.box = [e.x - 7, e.y - 54, 14, 54]; hang(e, F, true);
  },

  // the glass bites a tenth; open, Straker's own blade bites in full (anything else half). His weapon counts in a narrow spread
  incoming(e, raw, a) {
    if (!raw) return 0;
    let m = 1;   // (no weapon kind is in his tables: the blow's class and element are all the core weighed)
    for (const t of [a.cls, a.el]) if (t) m *= WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1;
    const want = m >= 2 ? 1.3 : m > 1 ? 1.25 : m < 1 ? (open(e) ? 1 : 0.8) : 1;   // the narrow spread (the core gave it m); open, he resists nothing
    let d = Math.max(1, Math.round(raw * (want / m) * (open(e) ? (own(a) ? OPEN : SOFT) : GLASS)));
    if (e.leaving) d = 1; else if (e.phase === 1) { const left = Math.ceil(e.hp - e.hpMax * GAP); if (left > 0 && d > left) d = left; else if (left <= 0 && e.hp > e.hpMax * 0.2) d = 1; }   // (the first of him cannot be broken past the change)
    return d;
  },
  hit(e, dmg, a, F) {
    if (open(e)) { if (e.state === 'reach' && own(a) && e.arm && e.onArm) heldFast(e, F); return true; }   // he bleeds silver, with the flash
    if (own(a)) beat(e, F, a);   // a blade on the glass: it will be given back
    if (e.hp <= dmg) return true;
    e.flash = 0; e.hp -= dmg;    // the glass: a grey number where the blade met it, a chip of silver, no flash
    if (!a.quiet) { const b = e.box, hx = F.clamp(F.p.x + F.p.face * 20, b[0] + 2, b[0] + b[2] - 2), hy = F.clamp(F.p.y - 36, b[1] + 6, b[1] + b[3] - 4); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, SILVER); }
    return false;
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, G = F.G, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr;
    remember(e, F); late(e, F); setBox(e, F); hang(e, F); if (!P2) glassEdge(e, F); unwedge(F);
    for (const m of e.mirrors) if (m.lit > 0) m.lit--; for (const q of e.rips) q.t++; if (e.rips.length) e.rips = e.rips.filter((q) => q.t < 24);
    if (e.cp) watch(e, F);
    if (e.cd > 0 && /^(echo|slash|caught|stalk|stuck|held|pull)$/.test(e.state)) e.cd--;
    // half life: he has had enough of being one man
    if (!P2 && !e.leaving && e.hp <= e.hpMax / 2 && !e.hidden && e.ground && (e.state === 'echo' || e.state === 'recover') && !e.cp) { e.leaving = true; e.late = null; e.ring.length = 0; e.counterArt = null; for (const s of G.foeShots || []) if (s.from === e) s.dead = true; go(e, F, 'leave', 'run'); e.hold = 300; e.camX = e.paneX; F.sfx('groan'); return; }
    switch (e.state) {
      // ---- the mirror: where his reflection would stand; while he gives a blow back, where he can reach the place Straker stood
      case 'echo': {
        const sp = e.cp ? 3 : SP; let tx = F.clamp(G.rw - p.x, 60, G.rw - 60);
        if (e.cp) { const s = Math.sign(e.cp.x - e.x) || e.face; tx = Math.abs(e.cp.x - e.x) > 48 ? e.cp.x - s * 44 : e.x; }
        const d = tx - e.x; if (warding(e) && e.ground && !e.cp) { e.dashT = 0; e.jq = 0; e.pg = p.onGround; F.face(e); F.anim(e, 'idle'); break; }   // (the blade stood up before him: he stands for it)
        if (p.state === 'dash' && e.ground && !e.dashT && !e.cp) { e.dashT = 14; e.rv = dx > 0 ? -5 : 5; F.anim(e, 'dash', true); }
        if (e.dashT > 0) { e.dashT--; slide(e, F, e.rv, 40); e.rv *= 0.9; }
        else if (e.ground) {
          if (Math.abs(d) > (e.cp ? 2 : 6)) { e.face = Math.sign(d); const x0 = e.x; F.walk(e, Math.min(Math.abs(d), sp)); running(e, F, x0); }
          else { F.face(e); if (e.cp) { F.anim(e, e.cp.st === 'crouch' ? 'slash_crouch' : 'slash_stand'); e.at = 0; } else F.anim(e, p.state === 'crouch' ? 'crouch' : 'idle'); }   // (the blade goes up for the blow he will give back, and stays up)
          if (e.cp) e.face = Math.sign(e.cp.x - e.x) || e.face;
        } else { e.vx = F.clamp(d * 0.08, -sp, sp); F.anim(e, e.vy < -1 ? 'jump' : e.vy < 1.5 ? 'apex' : 'fall'); }
        if (e.pg && !p.onGround && p.vy < -2 && e.ground) e.jq = 5; e.pg = p.onGround;   // Straker jumps: he jumps
        if (e.jq > 0 && --e.jq === 0 && e.ground) { F.jump(e, 5.8, 0); F.sfx('jump'); }
        // the blow given back: the same swing, a beat late
        if (e.cp && ++e.cp.t >= LAG) { e.face = Math.sign(e.cp.x - e.x) || e.face; slash(e, F, 0, !e.ground ? 'air' : e.cp.st === 'crouch' ? 'crouch' : 'stand'); break; }
        if (e.cd <= 0 && e.ground && !e.dashT && !e.cp && !busy(e, F)) pick(e, F, ad);
        break;
      }
      case 'slash': {
        const an = e.anim, i = fr, h0 = CUTS[an] && CUTS[an][i], h = h0 && e.cutK === 'land' && !e.cp ? [0, h0[1], h0[0] + h0[2], h0[3]] : h0;   // (the cut round his landing reaches from his own feet)
        if (h && !e.hitOnce && F.strike(e, h, blow(e, F, e.cp ? 'copy' : e.cutK))) { e.hitOnce = true; if (e.cp) e.cp.touched = true; }
        if (h && e.cp && !p.onGround) e.cp.air = true;   // (a man in the air has not stepped out of it)
        if (i === 2 && !e.swished) { e.swished = true; F.sfx('swing'); }
        if (F.done(e) || (an === 'slash_air' && e.ground && e.at > 4)) { if (e.cp) settle(e, F); else back(e, F, e.after || 0); }
        break;
      }
      // ---- caught in the glass: his cut met no one; he reels, open
      case 'caught': if (e.at < 10) slide(e, F, e.face * 2.4, 30); if (F.done(e)) { e.at = until(F.an(e), K(e, F, 'loop')); e.lf = -1; }   // (the cut carries him on a step into the place where Straker stood; then he hangs there)
        if (--e.hold <= 0) { e.replyAt = Math.max(e.replyAt || 0, e.t + 120); back(e, F, 0); if (e.cd <= 0 && !busy(e, F)) pick(e, F, ad); } break;
      // ---- the lunge
      case 'lungeWind': F.face(e); if (--e.hold <= 0) { go(e, F, 'lunge', 'lunge'); e.rv = e.face * 6.2; e.lt = 0; e.hitOnce = false; F.sfx('dash'); } break;
      case 'lunge': {
        e.lt++; const ok = slide(e, F, e.rv, 30); e.rv *= 0.95; if (e.lt % 3 === 0) F.spawnFx('dust', e.x - e.face * 6, e.y, { front: false });
        const ahead = (p.x - e.x) * e.face, close = ahead > 0 && ahead < 30 && p.onGround && Math.abs(p.y - e.y) < 20;
        if (e.lt >= 16 || close || !ok) { e.rv = 0; thrust(e, F, 24, 'lunge'); }
        break;
      }
      // ---- the shards: an arch of them gathering over the man on the ledge, then loosed at him one at a time
      case 'shards': {
        e.hold--; for (const s of e.ring) s.r = Math.max(28, s.r - 1.1);
        if (e.hold <= 0 && --e.loose <= 0 && e.ring.length) {
          e.loose = 10; const s = e.ring.shift(), sx = e.rc.x + Math.cos(s.a) * s.r, sy = e.rc.y + Math.sin(s.a) * s.r, v = 3.6;
          F.shoot(e, { atlas: ONE, x: sx, y: sy, vx: -Math.cos(s.a) * v, vy: -Math.sin(s.a) * v, r: 4, dmg: blow(e, F, 'shard'), parry: true, ghost: true, life: Math.ceil(s.r / v) + 2, draw: drawShard, onEnd: (q, F2) => F2.spawnFx('spark', q.x, q.y) });
          F.sfx('shot');
        }
        if (F.done(e)) { e.at = until(F.an(e), K(e, F, 'hold')); e.lf = -1; } if (e.hold <= 0 && !e.ring.length) back(e, F, 20);
        break;
      }
      // ---- the palm: the glass gives a man back late
      case 'palm': if (at('hold')) { e.late = { t: 0 }; F.sfx('cast'); const q = e.way[0]; if (q) F.spawnFx('spark', q.x, q.y - 34); } if (F.done(e)) P2 ? stalk(e, F) : back(e, F, 10); break;
      // ---- the glass: he walks into a mirror and off inside it
      case 'toGlass': {
        const m = e.inside, d = m.x - e.x; e.face = Math.sign(d) || e.face;
        if (Math.abs(d) > 3) { const x0 = e.x, moved = F.walk(e, Math.min(Math.abs(d), SP * 1.4)); if (!moved) e.x += Math.sign(d) * Math.min(Math.abs(d), SP); running(e, F, x0); }
        else { vanish(e, true); F.sfx('cast'); ring(e, m, m.y - 44); const s = Math.sign(p.x - m.x) || 1; e.inn = [{ m, x: 0, v: s * 2.4, clip: 'in_run', t: 0 }]; e.state = 'inside'; e.hold = 26; }
        break;
      }
      case 'inside': if (--e.hold <= 0) {
        const m = [...e.mirrors].sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0], s = Math.sign(p.x - m.x) || 1;   // the mirror nearest Straker lights, and he is seen walking into it
        e.out = m; m.lit = TELL.glass; e.inn = [{ m, x: -s * 40, v: s * 2.5, to: 0, clip: 'in_run', then: 'in_ready', t: 0 }]; F.sfx('rise'); e.state = 'emerge'; e.hold = m.lit;
      } break;
      case 'emerge': if (--e.hold <= 0) {
        const m = e.out; vanish(e, false); e.x = m.x; e.y = m.y; e.face = Math.sign(p.x - m.x) || 1; e.inn = null;
        go(e, F, 'burst', 'lunge'); e.rv = e.face * 6.4; e.lt = 0; e.hitOnce = false; F.sfx('dash'); F.shake(4); ring(e, m, m.y - 40); F.debris(m.x, m.y - 44, 6, SILVER); hang(e, F, true);
      } break;
      case 'burst': {
        e.lt++; const nx = e.x + e.rv; if (nx > 20 && nx < G.rw - 20) e.x = nx;
        if (!e.hitOnce && F.strike(e, [-12, -44, 24, 44], blow(e, F, 'burst'))) e.hitOnce = true;
        if (e.lt % 3 === 0) F.spawnFx('dust', e.x - e.face * 6, e.y, { front: false });
        const ahead = (p.x - e.x) * e.face;
        if (e.lt >= 34 || nx <= 20 || nx >= G.rw - 20 || (ahead > 0 && ahead < 30 && p.onGround)) { e.rv = 0; const hit = e.hitOnce; thrust(e, F, 24, 'cut'); e.hitOnce = hit; }
        break;
      }
      // ---- the plunge: in under him, up, over him with the point down, down at him, and a cut round the landing
      case 'approach': { const d = p.x - e.x; e.face = Math.sign(d) || e.face; if (Math.abs(d) > 40 && --e.hold > 0 && e.ground) { const x0 = e.x; F.walk(e, Math.min(Math.abs(d), 4)); running(e, F, x0); } else if (e.ground) leap(e, F); break; }
      case 'rise': F.anim(e, e.vy < -1 ? 'jump' : 'apex'); if (e.vy >= -0.5) { F.face(e); go(e, F, 'hover', 'hang'); e.hang = true; e.vy = 0; e.vx = 0; e.hold = TELL.plunge + 6; F.sfx('swingHeavy'); F.telegraph(e, 'glint', e.hold, { hold: false, socket: true, tip: tipAt(10, -14) }); e.mark = F.rune(e.x, under(e, F), e.hold + 16, { w: 34 }); } break;
      case 'hover': { e.x += F.clamp(p.x - e.x, -0.6, 0.6); if (e.mark) { e.mark.x = e.x; e.mark.y = under(e, F); } if (F.done(e)) e.at = until(F.an(e), K(e, F, 'hold')); if (--e.hold <= 0) { go(e, F, 'dive', 'dive'); e.hang = false; e.vy = 9; e.hitOnce = false; } break; }
      case 'dive': {   // at him, not at his ledge: he steers for him and drops through any floor above his feet
        e.vx = F.clamp((p.x - e.x) * 0.2, -3, 3); if (e.mark) { e.mark.x = e.x; e.mark.y = under(e, F); if (e.ground) { e.mark.t = e.mark.n; e.mark = null; } } if (e.y < p.y - 6) e.dropT = G.tick + 2;
        if (!e.hitOnce && F.strike(e, [-9, -54, 18, 76], blow(e, F, 'dive'))) e.hitOnce = true;
        if (e.ground) { e.vx = 0; e.dropT = 0; go(e, F, 'landCut', 'slash_crouch'); e.hold = TELL.cut; F.shake(8); F.sfx('thud'); F.face(e); F.telegraph(e, 'glint', TELL.cut, { hold: false, socket: true, tip: tipAt(-23, -64) }); F.debris(e.x, e.y - 4, 6, SILVER); }
        break;
      }
      case 'landCut': if (--e.hold > 0) { e.at = 0; F.face(e); } else slash(e, F, 26, 'crouch', 'land'); break;
      case 'recover': F.face(e); F.anim(e, 'idle'); if (--e.hold <= 0) back(e, F, 0); break;

      // ---- half life: to the great glass, up on its sill, and backwards into it with his arms wide
      case 'leave': { const d = e.paneX - e.x; if (Math.abs(d) > 4 && --e.hold > 0) { e.face = Math.sign(d); const x0 = e.x; if (!F.walk(e, Math.min(Math.abs(d), 4.2))) e.x += Math.sign(d) * 3; running(e, F, x0); } else { e.x = e.paneX; F.face(e); go(e, F, 'gape', 'gape'); e.hang = true; e.vy = 0; e.lt = 0; F.sfx('jump'); } break; }
      case 'gape': e.lt++; e.y = e.floor - (e.lt < 12 ? SILL * (e.lt / 12) + 16 * Math.sin((e.lt / 12) * Math.PI) : SILL); if (e.lt === 12) F.sfx('step');
        if (e.lt >= 34) { vanish(e, true); e.state = 'sunk'; e.lt = 0; e.sink = { t: 0 }; ring(e, null, e.y - 40); ring(e, null, e.y - 52, 6); F.sfx('cast'); F.shake(5); } break;
      case 'sunk': { e.lt++; e.sink.t++; const j = (e.lt - 22) / 11; if (j >= 0 && j < 4 && j === (j | 0)) { const m = e.mirrors[j]; m.state = 2; F.sfx('hit'); F.shake(4); F.debris(m.x, m.y - 60, 8, SILVER); }
        const sees = e.paneX > G.cam.x + 50 && e.paneX < G.cam.x + G.ww - 50; e.atlas = TWO; e.anim = 'rise'; if (e.lt > 74 && F.an(e) && (sees || e.lt > 420)) { e.sink = null; e.phase = 2; F.face(e); go(e, F, 'looming', 'rise'); F.sfx('rise'); } else if (e.lt <= 74 || !F.an(e)) { e.atlas = ONE; e.anim = 'gape'; } else { e.atlas = ONE; e.anim = 'gape'; } break; }
      case 'looming': if (at('up')) F.sfx('groan'); if (F.done(e)) { vanish(e, false); go(e, F, 'out', 'out'); hang(e, F, true); F.shake(4); F.debris(e.paneX + e.face * 20, e.floor - 60, 12, SILVER); F.sfx('hit'); } break;
      case 'out': if (at('land')) { e.y = e.floor; e.hang = false; F.shake(7); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 40, e.floor); } if (F.done(e)) { e.y = e.floor; e.hang = false; e.x += e.face * 44; e.leaving = false; e.camX = null; e.tall = 150; e.cd = 40; e.replyAt = Math.max(e.replyAt || 0, e.t + 160); stalk(e, F); } break;

      // ---- the Long Man: he comes on at a tall man's pace until Straker is well inside his reach, and then he stops, for he need not come nearer
      case 'stalk': {
        if (e.counterArt) { F.anim(e, 'idle'); break; }
        if (dx * e.face < 0 && ad > 16) { go(e, F, 'turn', 'turn'); break; }
        const up = p.onGround ? e.floor - p.y : 0;
        if (e.cd <= 0 && !busy(e, F)) { pickLong(e, F, ad, up); break; }
        if (ad > (up > 100 ? 14 : 96)) { F.walk(e, 1.75); F.anim(e, 'walk'); } else F.anim(e, 'idle');
        break;
      }
      case 'turn': if (F.done(e)) { e.face = -e.face; stalk(e, F); hang(e, F); } break;
      case 'under': { const d = p.x - e.face * 16 - e.x; if (Math.abs(d) < 5 || --e.hold <= 0 || !p.onGround || e.floor - p.y < 100) { if (Math.abs(d) < 34 && p.onGround && e.floor - p.y >= 100) { go(e, F, 'upWind', 'upWind'); e.hitOnce = false; F.rune(e.x + e.face * 16, p.y, 26, { w: 14 }); F.sfx('swingHeavy'); } else { e.cd = 20; stalk(e, F); } } else { if (d * e.face < 0 && Math.abs(d) > 40) { go(e, F, 'turn', 'turn'); break; } const s = Math.sign(d), f = e.face; e.face = s; F.walk(e, Math.min(Math.abs(d), 1.75)); e.face = f; F.anim(e, 'walk'); } break; }
      case 'chopWind': if (F.done(e)) { if (e.hold > 0) { e.hold--; e.at--; e.lf = fr; break; } go(e, F, 'chop', 'chop'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'chop':
        if (fr <= K(e, F, 'land') && !e.hitOnce && F.strike(e, fr < K(e, F, 'land') ? [96, -118, 54, 36] : [60, -64, 104, 64], blow(e, F, 'chop'))) { e.hitOnce = true; if (e.cp) e.cp.touched = true; }
        if (at('land')) { F.shake(8); F.sfx('thud'); F.debris(e.x + e.face * 148, e.floor - 4, 6, ['#2a1c28', '#4a3038', '#6a4a48']); }
        if (F.done(e)) { const c = e.cp, hit = e.hitOnce || (c && c.hurt); e.cp = null; if (hit) { go(e, F, 'pull', 'pull'); } else { go(e, F, 'stuck', 'stuck'); e.hold = STUCK; e.caughtN++; e.flash = 0; } }
        break;
      case 'stuck': if (e.hold % 19 === 0) { F.sfx('tick'); F.debris(e.x + e.face * 144, e.floor - 3, 1, SILVER); } if (--e.hold <= 0) { e.replyAt = Math.max(e.replyAt || 0, e.t + 120); go(e, F, 'pull', 'pull'); F.debris(e.x + e.face * 144, e.floor - 4, 4, ['#2a1c28', '#4a3038', '#6a4a48']); F.sfx('swing'); } break;
      case 'pull': if (F.done(e)) stalk(e, F); break;
      case 'highWind': case 'lowWind': if (F.done(e)) { const hi = e.state === 'highWind'; go(e, F, hi ? 'high' : 'low', hi ? 'high' : 'low'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'high': case 'low': { const hi = e.state === 'high'; if (fr < K(e, F, 'end') && !e.hitOnce && F.strike(e, hi ? [-70, -66, 230, 28] : [-70, -20, 228, 20], blow(e, F, e.state))) e.hitOnce = true; if (F.done(e)) { e.cp = null; stalk(e, F); } break; }
      case 'stepWind': if (F.done(e)) { go(e, F, 'step', 'step'); e.hitOnce = false; F.sfx('swing'); } break;
      case 'step': if (at('land')) { F.shake(9); F.sfx('thud'); e.lt = 0; for (const s of [-1, 1]) F.spawnFx('dust', e.x + e.face * (FAR + s * 12), e.floor); }
        if (fr === K(e, F, 'land') && e.lt++ < 4 && !e.hitOnce && F.strike(e, [FAR - 14, -22, 36, 22], blow(e, F, 'step'))) e.hitOnce = true;
        if (F.done(e)) { e.x += e.face * FAR; stalk(e, F); } break;
      case 'upWind': if (F.done(e)) { go(e, F, 'up', 'up'); e.hitOnce = false; e.lt = 0; F.sfx('swingHeavy'); } break;
      case 'up': if (fr < K(e, F, 'end') && e.lt++ < 6 && !e.hitOnce && F.strike(e, [7, -288, 19, 150], blow(e, F, 'up'))) e.hitOnce = true; if (F.done(e)) stalk(e, F); break;

      // ---- the reach: his arm into the nearest glass, and out of the one by Straker
      case 'toReach': { const m = e.inside, tx = m.x - e.side * 50, d = tx - e.x; if (Math.abs(d) > 3 && --e.hold > 0) { const s = Math.sign(d); if (e.face !== s && Math.abs(d) > 24) { e.nextA = 'toReach'; go(e, F, 'turnTo', 'turn'); break; } const f = e.face; e.face = s; F.walk(e, Math.min(Math.abs(d), 2)); e.face = f; F.anim(e, 'walk'); }
        else if (e.hold <= 0 && Math.abs(d) > 12) { e.cd = 20; stalk(e, F); } else if (e.face !== e.side) { e.nextA = 'toReach'; go(e, F, 'turnTo', 'turn'); } else { go(e, F, 'reachIn', 'reachIn'); } break; }
      case 'turnTo': if (F.done(e)) { e.face = -e.face; hang(e, F); e.state = e.nextA; F.anim(e, 'walk', true); } break;
      case 'reachIn': if (at('in')) { ring(e, e.inside, e.floor - 70); F.sfx('cast'); }
        if (F.done(e)) { const m = target(e, F, e.inside); if (!m) { go(e, F, 'reachOut', 'reachOut'); break; } m.lit = TELL.reach + 46; e.arm = { m, t: 0, lo: F.irnd(0, 1), d: Math.sign(p.x - m.x) || 1, k: -1 }; e.hitOnce = false; go(e, F, 'reach', 'reachHold'); F.sfx('rise'); } break;
      case 'reach': {
        const A = e.arm, t = ++A.t - TELL.reach; if (e.t % 16 === 0) ring(e, e.inside, e.floor - 70);
        if (t < 0) { if (t === -12) F.sfx('glint'); if (Math.abs(p.x - A.m.x) > 6 && t < -14) A.d = Math.sign(p.x - A.m.x); break; }
        if (t === 0) { ring(e, A.m, e.floor - (A.lo ? 27 : 50)); F.sfx('dash'); F.shake(3); F.debris(A.m.x, e.floor - (A.lo ? 27 : 50), 5, SILVER); }
        A.k = t < 3 ? 0 : t < 6 ? 1 : t < 17 ? 2 : t < 36 ? 3 : t < 40 ? 1 : 0;
        if (t < 15 && !e.hitOnce) { const w = ARM[A.k], x = A.d > 0 ? A.m.x - 4 : A.m.x - w, b = [e.face > 0 ? x - e.x : e.x - x - w - 4, A.lo ? -20 : -62, w + 4, A.lo ? 20 : 24]; if (F.strike(e, b, blow(e, F, 'arm'))) e.hitOnce = true; }
        if (t >= 43) { e.arm = null; go(e, F, 'reachOut', 'reachOut'); }
        break;
      }
      case 'reachOut': if (F.done(e)) stalk(e, F); break;
      case 'held': if (F.done(e)) { e.at = until(F.an(e), K(e, F, 'loop')); e.lf = -1; } if (e.arm && e.hold === 6) e.arm.k = 1; if (--e.hold <= 0) { e.arm = null; e.replyAt = Math.max(e.replyAt || 0, e.t + 120); go(e, F, 'reachOut', 'reachOut'); } break;
    }
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, M = meta(F); if (!M) return;
    if (e.asleep && e.hung !== F.G.tick) hang(e, F);   // (while they talk he does nothing yet, but his scarf hangs up from the first)
    const from = (atlas, fn) => { const a = e.atlas; e.atlas = atlas; fn(); e.atlas = a; }, one = (n, x, y, flip = false) => from(ONE, () => F.drawFrame(ctx, e, n, Math.round(x), Math.round(y), flip, null));
    const clip = (an, i, x, y, flip, tint = null) => { for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, Math.round(x), Math.round(y), flip, tint); };
    const kin = (n) => { let r; from(ONE, () => { const a = e.anim; e.anim = n; r = F.an(e); e.anim = a; }); return r; };
    const inside = (x, y, w, h, fn) => { ctx.save(); ctx.beginPath(); ctx.rect(Math.round(x), Math.round(y), w, h); ctx.clip(); fn(); ctx.restore(); };
    // the standing mirrors, and what is in them
    for (const m of e.mirrors) {
      const lit = m.lit > 0 && (m.lit > 6 || (m.lit & 2)), x = m.x - cx, y = m.y - cy, g = M.glass; one('mirror_' + (m.state === 4 ? 4 : m.state + (lit ? 1 : 0)), x, y);
      const q = (e.inn || []).find((r) => r.m === m); if (q) inside(x + g.x, y + g.y, g.w, g.h, () => { const an = kin(q.clip); if (an) from(ONE, () => clip(an, frameAt(an, q.t), x + q.x, y + g.y + g.h, q.v < 0)); });
      if (e.arm && e.arm.m === m && e.arm.t <= TELL.reach) { const A = e.arm, u = Math.min(1, A.t / 9), j = A.t > TELL.reach - 14 ? ((A.t >> 1) & 1) : 0; inside(x + g.x, y + g.y, g.w, g.h, () => one(A.lo ? 'palmLo' : 'palmHi', x + j, y - (A.lo ? 32 : 46) + Math.round((1 - u) * (A.lo ? -40 : 60)), A.d < 0)); }
      if (m.state === 4) one('strewn_' + (m.x & 1), x, y);
    }
    for (const q of e.rips) if (q.t >= 0) { const g = M.glass, m = q.m, X = (m ? m.x : e.paneX) - cx, n = 'ripple_' + Math.min(5, q.t >> 2); if (m) { if (m.state !== 4) inside(X + g.x, m.y - cy + g.y, g.w, g.h, () => one(n, X, q.y - cy)); } else one(n, X, q.y - cy); }   // where a glass has been gone through: on the glass, and behind whoever has come out of it
    // the great glass: he falls away into it; and what comes up
    if (e.sink && e.sink.t < 60) inside(e.paneX - 130 - cx, e.floor - SILL - 250 - cy, 260, 250, () => { const an = kin('in_gape'), q = e.sink.t; if (an) from(ONE, () => clip(an, frameAt(an, q), e.paneX - cx, e.floor - SILL - cy + (q * q) / 26, e.face < 0)); });
    // the late glass: his own outline, on his own way
    if (e.late) { const q = lateAt(e), an = q && kin('late_' + q.n); if (an && (e.late.t > 24 || (e.late.t & 2)) && !(e.late.t > LATE - 24 && (e.late.t & 2))) from(ONE, () => clip(an, frameAt(an, q.k), q.x - cx, q.y - cy, q.f < 0)); }
    if (e.state === 'looming') inside(e.paneX - 130 - cx, e.floor - SILL - 250 - cy, 260, 250, () => { const an = F.an(e); if (an) { drawTails(ctx, e, cx, cy, M, 1); clip(an, F.frame(e), sx, sy, e.face < 0); } });
    else if (!e.hidden) { const an = pose(e, F); drawTails(ctx, e, cx, cy, M, 0); if (an) clip(an[0], an[1], sx, sy, e.face < 0, undefined); if (!e.right) drawTails(ctx, e, cx, cy, M, 0, true); }   // (what of it has fallen lies over his back, in sight)
    // the arm out of the glass, and the rings where glass is gone through
    if (e.arm && e.arm.k >= 0) { const A = e.arm; one((A.lo ? 'armLo_' : 'armHi_') + A.k, A.m.x - cx, A.m.y - cy, A.d < 0); }
    for (const s of e.ring) one('shard_' + ((((Math.round((s.a + Math.PI / 2) / (Math.PI / 8)) % 16) + 16) % 16)), e.rc.x + Math.cos(s.a) * s.r - cx, e.rc.y + Math.sin(s.a) * s.r - cy);
    for (const b of e.bits) one((b.s ? 'slab_' + (b.s - 1) + '_' : 'shard_') + (((Math.floor(b.k) % 16) + 16) % 16), b.x - cx, b.y - cy);
  },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.bt = 0; vanish(e, false); e.hang = false; e.ring.length = 0; e.cp = null; e.arm = null; e.late = null; e.inn = null; e.sink = null; e.leaving = false; e.counterArt = null; e.vx = 0; e.lf = -1; F.shake(8); F.sfx('groan');
    if (e.anim === 'step') { e.x += e.face * (HIP[F.frame(e)] + 6); }   // (struck down in the middle of his long step: he is where his hips are)
    e.atlas = e.phase === 2 ? TWO : ONE; F.anim(e, e.phase === 2 ? 'death' : 'end', true);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  // his end: the panes of the long man come away from the top; the man under them gets up, puts his scarf to rights, holds up his palm, smiles; and he, and all the glass there is, goes
  dieThink(e, F) {
    e.dt++; unwedge(F); for (const m of e.mirrors) if (m.lit > 0) m.lit--; for (const q of e.rips) q.t++; e.rips = e.rips.filter((q) => q.t < 24);
    if (e.y < e.floor) { e.vy = Math.min(8, Math.max(0, e.vy || 0) + 0.35); e.y = Math.min(e.floor, e.y + e.vy); e.at = Math.min(e.at, 2); if (e.y >= e.floor) { e.y = e.floor; e.vy = 0; e.ground = true; F.sfx('thud'); F.shake(5); } }   // (killed in the air he comes down by himself: the house lets a dying lord hang)
    for (const b of e.bits) { b.vy += 0.2; b.x += b.vx; b.y += b.vy; if (b.y > e.floor - 4) { b.y = e.floor - 4; b.vx *= 0.6; b.vy *= -0.28; } else b.k += b.w; } e.bits = e.bits.filter((b) => ++b.t < 70 || (b.t < 90 && b.t & 2));
    const an = F.an(e); if (!an) return; hang(e, F);
    if (!e.gone_) {
      const fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr;
      if (e.anim === 'death') {
        if (at('knee')) { F.sfx('thud'); F.shake(7); F.spawnFx('dust', e.x, e.floor); }
        if (first && fr >= K(e, F, 'shed')) { const n = fr - K(e, F, 'shed'), y = [-88, -80, -66, -50, -34, -16][n] ?? -20; F.sfx('hit'); F.shake(4); F.debris(e.x, e.floor + y, 6, SILVER); for (let i = 0; i < 4; i++) e.bits.push({ s: HIS[(n * 4 + i) % HIS.length], x: e.x + F.rnd(-22, 34) * e.face, y: e.floor + y + F.rnd(-8, 8), vx: F.rnd(-1.3, 1.3), vy: F.rnd(-2, -0.4), k: F.irnd(0, 15), w: F.rnd(-0.4, 0.4), t: 0 }); }
        if (F.done(e)) { e.atlas = ONE; e.x += e.face * 8; e.phase = 1; F.anim(e, 'end', true); e.lf = -1; const old = e.tails.map((T) => T.map((q) => [q.x - T[0].x, q.y - T[0].y])); hang(e, F, true); e.tails.forEach((T, j) => T.forEach((q, n) => { const o = old[j] && old[j][Math.min(n, old[j].length - 1)]; if (o && n) { q.x = q.px = T[0].x + o[0] * 0.63; q.y = q.py = T[0].y + o[1] * 0.63; } })); }
        return;
      }
      if (at('up')) F.sfx('step'); if (at('scarf')) F.sfx('tick'); if (at('fallen')) { e.right = true; F.sfx('tick'); } if (at('palm')) { F.sfx('glint'); F.spawnFx('spark', e.x + e.face * 24, e.y - 42); }
      if (F.done(e)) { e.gone_ = true; e.bt = 0; vanish(e, true); F.shake(12); F.sfx('die'); F.spawnFx('burst_big', e.x, e.y - 28); for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; e.bits.push({ s: i % 3 === 0 ? HIS[(i + 5) % HIS.length] : 0, x: e.x + F.rnd(-6, 6), y: e.y - F.rnd(6, 58), vx: Math.cos(a) * F.rnd(1.2, 4), vy: Math.sin(a) * F.rnd(1, 3.4) - 1.6, k: F.irnd(0, 15), w: F.rnd(-0.6, 0.6), t: 0 }); } }
      return;
    }
    e.bt++; if (e.bt >= 14 && e.bt < 62 && (e.bt - 14) % 12 === 0) { const m = e.mirrors[(e.bt - 14) / 12]; if (m && m.state !== 4) { m.state = 4; F.sfx('hit'); F.shake(4); F.debris(m.x, m.y - 50, 14, SILVER); for (let i = 0; i < 6; i++) e.bits.push({ s: 1 + ((i * 3 + (m.x & 1)) % 5), x: m.x + F.rnd(-14, 14), y: m.y - F.rnd(20, 96), vx: F.rnd(-1.6, 1.6), vy: F.rnd(-1.6, 0), k: F.irnd(0, 15), w: F.rnd(-0.4, 0.4), t: 0 }); } }
    if (e.bt > 120) F.gone(e);
  },
};

// ---------------------------------------------------------------- helpers
// his run is Straker's, whose boots go two px back under him a tick: it goes by the way he makes, and no boot slides
function running(e, F, x0) { const on = e.anim === 'run'; F.anim(e, 'run'); if (!on) e.runs = 0; e.runs += Math.abs(e.x - x0) / 2; e.at = Math.floor(e.runs) - 1; }   // (the core adds a tick of its own)
// what of the long man a blade can meet: from the back of his hips to his face, and as high as his head is [from, wide, high]
const BODY = { idle: [-20, 62, 152], turn: [-16, 40, 152], chopWind: [-34, 52, 162], chop: [-30, 106, 106], stuck: [-30, 106, 106], pull: [-24, 74, 118], highWind: [-26, 74, 138], high: [-14, 76, 136], lowWind: [-28, 76, 102], low: [-14, 78, 104], stepWind: [-24, 46, 160], upWind: [-22, 68, 112], up: [-16, 40, 160], reachIn: [-18, 62, 152], reach: [-18, 64, 152], reachHold: [-18, 64, 152], held: [-24, 72, 128], out: [0, 56, 136], palm: [-18, 60, 148], guard: [-24, 60, 140] };
const HIP = [22, 46, 58, 70, 92, 98];   // where his hips are, picture by picture of the long step
const own = (a) => !a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile && a.cls !== 'throw' && a.cls !== 'shoot';   // Straker's own swung blade
const open = (e) => e.state === 'caught' || e.state === 'stuck' || e.state === 'held' || (e.state === 'reach' && !!e.onArm);
const K = (e, F, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 99 : k; };   // a picture of the clip that plays, by the name its painter gave it
const until = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); e.lf = -1; }
function back(e, F, n) { if (n > 0) { e.state = 'recover'; e.hold = n; return; } e.state = 'echo'; }
function stalk(e, F) { e.state = 'stalk'; e.lf = -1; F.anim(e, 'idle'); }
// the picture he is shown in: the house's guard lays its own pose over him while he stands
const HIS = [1, 3, 2, 7, 5, 2, 4, 1, 8, 3, 5, 2, 6, 4, 1, 3, 2, 8, 5, 1, 4, 7, 2, 3];   // which pieces he comes down in (the sixth has his eye in it, the seventh a cuff, the eighth his scarf)
const frameAt = (an, t) => { const L = an.dur.reduce((a, b) => a + b, 0); let u = an.loop ? t % L : Math.min(t, L - 1), i = 0; while (i < an.dur.length - 1 && u >= an.dur[i]) u -= an.dur[i++]; return i; };
const warding = (e) => { const q = e.counterArt; return !!q && !q.cancelled && q.age < q.lead + 6; };
const pose = (e, F) => { const an = F.an(e); if (!an) return null; if (e.anim === 'idle' && warding(e)) { e.anim = 'guard'; const g = F.an(e); e.anim = 'idle'; if (g) return [g, frameAt(g, Math.min(e.counterArt.age, 400))]; } return [an, F.frame(e)]; };
const blow = (e, F, k) => Math.round(F.st(e).atk * (DMG[k] || DMG.cut));
let meta_ = null; const meta = (F) => meta_ || (meta_ = F.an({ atlas: ONE, kind: 'mirrors', anim: '_meta' }) || null);   // the glasses' insides, his scarf's colours
const ring = (e, m, y, wait = 0) => { e.rips.push({ m, y, t: -wait }); };   // (m: the glass it is on; null: the great one)
function vanish(e, on) { e.hidden = on; e.harmless = on; }
function slide(e, F, v, m) { const nx = e.x + v; if (nx > m && nx < F.G.rw - m && !F.wallAt(nx, e.y, 7, 40)) { e.x = nx; return true; } return false; }
const thrust = (e, F, after, k) => { slash(e, F, after, 'stand', k); F.anim(e, 'stab', true); };
function slash(e, F, after = 0, st = 'stand', k = 'cut') { go(e, F, 'slash', 'slash_' + st); e.hitOnce = false; e.swished = false; e.after = after; e.cutK = k; }
// what a blade may strike of him, this tick
function setBox(e, F) {
  const b = e.box, set = (x0, w, h, lift = 0) => { b[0] = e.face > 0 ? e.x + x0 : e.x - x0 - w; b[1] = e.y - h; b[2] = w; b[3] = h - lift; }; e.onArm = false;
  if (e.hidden) { b[0] = b[1] = -9999; b[2] = b[3] = 1; return; }
  if (e.phase === 1) { if (/^(lunge|stab)$/.test(e.anim)) set(-8, 26, 42); else set(-7, 14, /crouch|lungeWind/.test(e.anim) ? 34 : 54); return; }
  const A = e.arm, p = F.p; if (A && A.k > 0 && (e.state === 'reach' || e.state === 'held') && Math.abs(p.x - A.m.x - A.d * 50) < Math.abs(p.x - e.x)) { const w = ARM[Math.min(2, A.k)]; b[0] = A.d > 0 ? A.m.x : A.m.x - w; b[1] = e.floor - (A.lo ? 24 : 64); b[2] = w; b[3] = A.lo ? 24 : 34; e.onArm = true; return; }
  if (e.anim === 'step') { set(HIP[F.frame(e)] - 16, 62, 144); return; } const q = BODY[e.anim] || BODY.idle; set(q[0], q[1], q[2]);
}
const tipAt = (x, y) => [x - 4, y - 4, 8, 8];   // where on his steel (or his boot) the light catches while he winds up
// a blade has met the glass: the beat. He will give the blow back (a glint runs up his sabre)
function beat(e, F, a) {
  const P2 = e.phase === 2, p = F.p; if (e.cp || e.leaving || e.state !== (P2 ? 'stalk' : 'echo') || e.hidden || e.cd <= 0 || busy(e, F)) return;   // (about to start a move of his own, the house's guard or volley up, or a shard in the air: he gives nothing back)
  const cp = { atk: a, x: p.x, y: p.y, st: a.stance || 'stand', t: 0, hp: F.G.save.hp, touched: false, hurt: false };
  if (!P2) { e.cp = cp; e.jq = 0; F.telegraph(e, 'glint', LAG, { hold: false, socket: true, tip: a.stance === 'crouch' ? tipAt(-23, -64) : tipAt(-27, -77) }); return; }
  const d = (p.x - e.x) * e.face; if (d < -16) return; if (d < UNDER) { level(e, F, false); return; }   // (a man at his feet, or in the act of going behind him)
  e.cp = cp; chop(e, F, 0);
}
function chop(e, F, more) { go(e, F, 'chopWind', 'chopWind'); e.hold = more; F.rune(e.x + e.face * 111, e.floor, 25 + more, { w: 96 }); F.telegraph(e, 'glint', 22 + more, { hold: false, socket: true, tip: tipAt(-98, -156) }); }
function level(e, F, hi) { go(e, F, hi ? 'highWind' : 'lowWind', hi ? 'highWind' : 'lowWind'); F.telegraph(e, 'heavy', 28, { hold: false, socket: true, tip: hi ? tipAt(-112, -80) : tipAt(-112, -16) }); }
// while he gives a blow back: was Straker struck away by anything in the meantime (then a miss is no catch)? And did he step out of it?
function watch(e, F) {
  const p = F.p, c = e.cp; if (p.state === 'hurt' || p.state === 'flinch' || F.G.save.hp < c.hp) c.hurt = true;
  if (p.state === 'dash') c.dashed = true; c.far = Math.max(c.far || 0, Math.abs(p.x - c.x));
}
// the blow given back is over: if it met no one, he is caught
function settle(e, F) {
  const c = e.cp; e.cp = null;
  if (c.touched || c.hurt || c.air || F.p.dead || !(c.dashed || c.far > 16)) { back(e, F, 8); return; }
  go(e, F, 'caught', 'caught'); e.hold = CAUGHT; e.caughtN++; e.flash = 0;
  F.sfx('hit'); F.shake(3); F.debris(e.x - e.face * 4, e.y - 40, 8, SILVER);
}
function heldFast(e, F) { e.arm.k = 4; go(e, F, 'held', 'held'); e.hold = HELD; e.caughtN++; F.sfx('groan'); F.shake(6); F.debris(e.arm.m.x + e.arm.d * 60, e.floor - (e.arm.lo ? 12 : 50), 10, SILVER); }
// one thing at a time: no shard of his in the air, no guard of the house's up
const busy = (e, F) => !!e.counterArt || e.ring.length > 0 || (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.token);
function choose(e, F, opts) { let c = opts[F.irnd(0, opts.length - 1)]; if (e.last[0] === c && opts.length > 1) c = opts.find((o) => o !== c) || c; if (e.force) { c = e.force; e.force = null; } e.last.unshift(c); e.last.length = 2; return c; }   // (e.force: a test can ask for one)
function pick(e, F, ad) {
  const p = F.p, up = p.onGround ? e.floor - p.y : 0;   // how far up a ledge he stands (a man in the air is read from the floor)
  const opts = up > 30 ? ['shards', 'plunge'] : ad < 220 ? ['lunge', 'glass', 'plunge'] : ['glass', 'lunge', 'glass']; if (!e.late && up <= 30 && e.t > (e.lateAt || 0)) opts.push('late', 'late');
  const c = choose(e, F, opts); F.face(e); e.cd = F.irnd(90, 140);   // (the gap after it: counted while he mirrors, gives a blow back or stands caught)
  if (c === 'lunge') { go(e, F, 'lungeWind', 'lungeWind'); e.hold = TELL.lunge; F.telegraph(e, 'glint', e.hold, { hold: false, socket: true, tip: tipAt(15, -26) }); }
  else if (c === 'late') { go(e, F, 'palm', 'palm'); e.lateAt = e.t + 760; }
  else if (c === 'shards') { go(e, F, 'shards', 'palm'); e.hold = TELL.shards; e.loose = 0; e.rc = { x: F.clamp(p.x, 70, F.G.rw - 70), y: p.y - 30 }; e.ring = Array.from({ length: 6 }, (_, i) => ({ a: Math.PI * (1.08 + (0.84 * i) / 5), r: 68 })); F.sfx('cast'); }
  else if (c === 'glass') { e.inside = near(e, e.x); go(e, F, 'toGlass'); }
  else if (Math.abs(p.x - e.x) > 90) { go(e, F, 'approach', 'run'); e.hold = 200; } else leap(e, F);   // the plunge: from under him
}
const near = (e, x, not) => [...e.mirrors].filter((m) => m !== not && m.state !== 4).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
// the glass his arm can come out of at Straker: near enough, on the floor's level, on the screen, and not the one it goes in at
const target = (e, F, not) => { const p = F.p, m = near(e, p.x, not), c = F.G.cam; return m && Math.abs(m.x - p.x) < 112 && e.floor - p.y < 30 && m.x > c.x + 14 && m.x < c.x + F.G.ww - 14 ? m : null; };
function pickLong(e, F, ad, up) {
  const p = F.p, last = e.hp < e.hpMax * 0.25, a = near(e, e.x), can = target(e, F, a) && Math.abs(a.x - e.x) < 170; let opts;
  if (up > 100) opts = ['under']; else if (up > 30) opts = ad > 62 && ad < 152 ? ['chop'] : [ad < 44 ? 'step' : null];
  else if (ad < 44) opts = ['low', 'high', 'step']; else if (ad < 150) opts = ['high', 'low', ...(ad > 62 ? ['chop'] : []), ...(ad > 74 ? ['step'] : []), ...(can ? ['reach'] : [])]; else opts = can ? ['reach', 'reach', 'step'] : ad < 230 ? ['step', null] : [null];
  if (last && !e.late && up <= 30 && e.t > (e.lateAt || 0)) opts = ['late'];
  if (e.force) opts = [e.force]; opts = opts.filter(Boolean); if (!opts.length) { F.walk(e, 1.9); F.anim(e, 'walk'); return; }   // (too far off for anything he has: he comes on)
  const c = choose(e, F, opts), room = e.face > 0 ? F.G.rw - e.x : e.x; e.cd = last ? F.irnd(34, 60) : F.irnd(46, 80);
  if (c === 'under') { e.state = 'under'; e.hold = 170; }
  else if (c === 'late') { go(e, F, 'palm', 'palm'); e.lateAt = e.t + 700; }
  else if (c === 'high' || c === 'low') level(e, F, c === 'high');
  else if (c === 'step' && room > FAR + 60) { go(e, F, 'stepWind', 'stepWind'); F.rune(e.x + e.face * (FAR + 4), e.floor, 36, { w: 24 }); F.telegraph(e, 'heavy', 30, { hold: false, socket: true, tip: tipAt(40, -64) }); }
  else if (c === 'reach' && a) { e.inside = a; e.side = a.x < 90 ? -1 : a.x > F.G.rw - 90 ? 1 : Math.sign(a.x - e.x) || 1; e.state = 'toReach'; e.hold = 170; }
  else chop(e, F, TELL.own);
}
// the plunge's leap: it tops out over him (over the ledge he stands on, if he stands on one)
// where he would come down: the floor under Straker's own feet, or the great floor if he is in the air (a phone's view is too low to show him up there: the mark is what is read)
const under = (e, F) => (F.p.onGround ? F.p.y : e.floor);
function leap(e, F) {
  const p = F.p, v = F.clamp(Math.sqrt(0.5 * Math.max(0, e.y - p.y + 64)), 6.6, 12.6);   // (to 64 px over his feet, from where he stands)
  F.jump(e, v, F.clamp((p.x - e.x) / (v / 0.25), -4, 4)); go(e, F, 'rise', 'jump'); F.sfx('jump');
}
function drawShard(ctx, s, sx, sy, F) { const a = Math.round(Math.atan2(s.vy, s.vx) / (Math.PI / 8)); F.drawFrame(ctx, s, 'shard_' + (((a % 16) + 16) % 16), sx, sy, false, null); }

// ---- the late glass: the way Straker went, tick by tick, and a man of glass on it a second and a half behind
const KEPT = { idle: 1, run: 1, jump: 1, apex: 1, fall: 1, land: 1, crouch: 1, dash: 1 };
function remember(e, F) {
  const p = F.p, W = e.way, q0 = W[W.length - 1], st = p.atk ? 'slash_' + (p.atk.stance === 'crouch' ? 'crouch' : p.onGround ? 'stand' : 'air') : KEPT[p.anim] ? p.anim : p.state === 'slide' ? 'crouch' : !p.onGround ? (p.vy < -1 ? 'jump' : p.vy < 1.5 ? 'apex' : 'fall') : Math.abs(p.vx || 0) > 0.6 ? 'run' : 'idle';
  W.push({ x: p.x, y: p.y, f: p.face, n: st, k: q0 && q0.n === st ? q0.k + 1 : 0 }); if (W.length > BEHIND) W.shift();
  for (const q of e.inn || []) { q.t++; if (q.to === undefined || (q.to - q.x) * q.v > 0) q.x += q.v; else if (q.then) { q.clip = q.then; q.x = q.to; } }
}
const lateAt = (e) => e.way[0];
function late(e, F) {
  const L = e.late; if (!L) return; L.t++; const q = lateAt(e), p = F.p; if (!q || L.t > LATE || p.dead) { if (q) { F.debris(q.x, q.y - 30, 6, SILVER); F.sfx('tick'); } e.late = null; return; }
  if (L.t % 14 === 0) F.spawnFx('spark', q.x, q.y - 30); if (L.t < 24) return;
  const h = /crouch/.test(q.n) ? 32 : 50, low = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54;
  if (F.overlap([p.x - 5, p.y - low, 10, low], [q.x - 5, q.y - h, 10, h])) { const c = e.liveCycle; e.liveCycle = true; F.hurt(blow(e, F, 'late'), q.x - q.f * 4); e.liveCycle = c; F.debris(q.x, q.y - 30, 16, SILVER); F.sfx('hit'); e.late = null; }
}
// the glass between them, while he is only a mirror: a man on his feet is held at its edge, on his own side (a jump carries him over it)
function glassEdge(e, F) {
  const p = F.p, d = p.x - e.x; if (e.hidden || e.leaving || p.dead || /^(lunge|burst|dive|rise|hover|toGlass|inside|emerge)$/.test(e.state)) { e.pside = 0; return; }
  if (!p.onGround || Math.abs(p.y - e.y) > 20) { if (d) e.pside = Math.sign(d); return; }
  if (Math.abs(d) >= 16) { e.pside = Math.sign(d); return; }
  const s = e.pside || Math.sign(d) || -e.face, nx = e.x + s * 16; if (!F.wallAt(nx, p.y, 6, 22)) p.x = nx;
}
// knock-back can push the lowest pixels of him into stone: put him clear while he lives
function unwedge(F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }

// ---- his scarf. Straker's hangs down his back; in the glass it hangs up. One long end of it and one short from the knot at his nape, moved by nothing but himself; at the
// very end it is put to rights. It is a band of cloth: the same width all the way, turning over on itself, and cut square in two points at the end
const CUT = { 1: { n: 12, L: 2.7, w: 4 }, 2: { n: 14, L: 4.3, w: 7 } };
const nape = (e, an, i) => { const s = an.sc[i] || an.sc[0] || [0, -44], k = e.anim === 'death' && an.key ? Math.min(1, Math.max(0, i - an.key.shed) / 4) : 0; return k ? [s[0] + (10 - s[0]) * k, s[1] + (-35 - s[1]) * k * k] : s; };   // (when the glass comes down off him the scarf comes down with it, to the neck of the one underneath)
function hang(e, F, anew) {
  const an = F.an(e), C = CUT[e.phase === 2 ? 2 : 1]; if (!an || !an.sc) { if (!e.tails) e.tails = []; return; } const i = F.frame(e), sc = nape(e, an, i), ax = e.x + (sc[0] + 2) * e.face, ay = e.y + sc[1], up = e.right ? 1 : -1, b = -e.face, limp = e.anim === 'death' && an.key ? Math.max(0, Math.min(1, (e.at - 8) / 26)) : 0, lift = up * 0.24 * (1 - limp * 1.9), G = F.G, breath = G.tick * 0.067; e.hung = G.tick;
  if (anew || !e.tails.length || e.tails[0].length !== C.n) e.tails = [0, 1].map((j) => Array.from({ length: j ? Math.round(C.n * 0.6) : C.n }, (_, n) => { const x = ax + b * (j * 2 + n * C.L * 0.42), y = ay + up * n * C.L * 0.9; return { x, y, px: x, py: y }; }));
  const go = Math.min(5, Math.hypot(ax - (e.nx ?? ax), ay - (e.ny ?? ay))); e.nx = ax; e.ny = ay;   // (how fast his neck goes: his own going ripples it, there is no wind in here)
  e.tails.forEach((T, j) => { const L = C.L; T[0].x = ax + b * j * 2; T[0].y = ay + j;
    for (let n = 1; n < T.length; n++) { const q = T[n], t = n / (C.n - 1), vx = (q.x - q.px) * 0.9, vy = (q.y - q.py) * 0.9, lie = e.right ? 0 : (0.12 + 0.34 * Math.sin(t * 6.4 - breath + j * 1.6)) * (1 - limp * 0.5); q.px = q.x; q.py = q.y; q.x += vx + b * lie; q.y += vy + lift + Math.sin(n * 0.8 - G.tick * 0.42 + j * 1.3) * go * 0.3 * (0.3 + t); }   // (it leaves his neck backwards, and a slow bend goes up it with every breath he takes; when he comes to pieces it goes limp and falls)
    for (let it = 0; it < 4; it++) for (let n = 1; n < T.length; n++) { const a = T[n - 1], q = T[n], dx = q.x - a.x, dy = q.y - a.y, d = Math.hypot(dx, dy) || 1; if (d > L || d < L * 0.92) { const k = (d - L) / d; if (n > 1) { a.x += dx * k * 0.5; a.y += dy * k * 0.5; q.x -= dx * k * 0.5; q.y -= dy * k * 0.5; } else { q.x -= dx * k; q.y -= dy * k; } } }
    for (let n = 1; n < T.length; n++) { const q = T[n], f = (q.x - ax) * e.face, m = e.right ? 1 : -(q.y > ay + 2 ? Math.min(5, 1 + n * 0.8) : Math.min(e.phase === 2 ? 12 : 6, 1 + n)); if (f > m) { const x = ax + m * e.face; q.px += x - q.x; q.x = x; } if (q.y > e.floor - 1) q.y = e.floor - 1;
      const a = T[n - 1], dx = q.x - a.x, dy = q.y - a.y, d = Math.hypot(dx, dy) || 1; if (d > L * 1.06 || d < L * 0.9) { const w = d > L ? L * 1.06 : L * 0.9, x = a.x + (dx / d) * w, y = a.y + (dy / d) * w; q.px += (x - q.x) * 0.9; q.py += (y - q.y) * 0.9; q.x = x; q.y = y; } } });   // (drawn along after him it does not spring back past him)   // (never across his own face: it lies against the back of his head)
}
// the band, px by px: across it where it runs up, along it where it lies over; its light edge toward the light, and dark on its other face, where it has turned
function drawTails(ctx, e, cx, cy, M, dim, fallen = false) {
  const S = M.scarf, C = CUT[e.phase === 2 ? 2 : 1]; if (!e.tails || !e.tails.length) return;
  for (let j = 1; j >= 0; j--) { const T = e.tails[j], P = [], s = j || dim ? 1 : 0, N = T.length; let was = null, run = 0;
    for (let n = 0; n < N - 1; n++) { const a = T[n], c = T[n + 1], m = Math.max(1, Math.ceil(Math.max(Math.abs(c.x - a.x), Math.abs(c.y - a.y)))), steep = Math.abs(c.y - a.y) >= Math.abs(c.x - a.x) * 0.9; for (let k = 0; k < m; k++) { const t = k / m, x = Math.round(a.x + (c.x - a.x) * t - cx), y = Math.round(a.y + (c.y - a.y) * t - cy); if (was && was[0] === x && was[1] === y) continue; P.push((was = [x, y, steep, run++])); } }
    if (fallen) { const y0 = Math.round(T[0].y - cy) + 5, i = P.findIndex((q) => q[1] > y0); if (i < 0) continue; let k = i; while (k < P.length && P[k][1] > y0 - 2) k++; P.length = k; for (let n = 0; n < i; n++) P[n] = null; }
    const len = P.length, w0 = Math.max(2, C.w - j), turn = (i) => Math.sin((i / (C.w * 3.1)) + j * 2.1), wide = (i) => Math.max(2, Math.round(w0 * (0.58 + 0.42 * Math.abs(turn(i))) * Math.min(1, 0.6 + i / (C.w * 2)))), fork = (i) => C.w < 5 ? 0 : Math.max(0, i - (len - 1 - w0 * 0.6));   // (the two points of its end: the middle of it is cut out)
    ctx.fillStyle = M.ink; P.forEach((q, i) => { if (!q) return; const [x, y, steep] = q, w = wide(i), h = w >> 1; if (steep) ctx.fillRect(x - h - 1, y - 1, w + 2, 3); else ctx.fillRect(x - 1, y - h - 1, 3, w + 2); });
    P.forEach((q, i) => { if (!q) return; const [x, y, steep] = q, w = wide(i), h = w >> 1, back = turn(i) < 0 ? 1 : 0, g = Math.round(fork(i)), mid = S[Math.max(0, 3 - s - back)], hi = S[Math.max(0, 4 - s - back)], lo = S[Math.max(0, 2 - s - back)];
      for (let k = 0; k < w; k++) { const u = k - h, d = Math.abs(k - (w - 1) / 2); if (g && d < g * 0.5) { ctx.fillStyle = M.ink; } else ctx.fillStyle = k === w - 1 ? (steep ? hi : lo) : k === 0 && w > 2 ? (steep ? lo : hi) : mid; if (steep) ctx.fillRect(x + u, y, 1, 1); else ctx.fillRect(x, y + u, 1, 1); } });
  }
}
