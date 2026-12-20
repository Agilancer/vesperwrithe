// The boss of aqueduct: The Sluice Leviathan.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/aqueduct.mjs -> atlas boss_aqueduct.
//
// The channel runs the length of the hall between two high quays; a line of stone piers crosses it, a jump apart. The
// Leviathan lives in the water under them: an iron-jawed head and a chain of body discs behind it, set along the chain
// each tick and drawn from their pieces. With Tidebreath he can go down into its water, but there it hunts him; the piers
// and the quays are his ground.
// Its own: BEACH IT. It breaches out of a boil a few strides off, over him in an arc, and back in on his far side. Once
// the head is under its boil a ring of foam as wide as the head lies where it will come down: the boil mirrored over where
// he stands, so it slides twice as far as he steps (and it always shows first on water: had he moved onto a stand that
// beaches it, the boil goes elsewhere). Steer the ring onto stone (on stone it is a hard white ring with spray) and it
// comes down on the stone, not in its water: beached, it lies gasping across the pier and every blow bites half as deep
// again, until its tail fan comes up out of the water over that stone, hangs, and slaps it (off the stone, or jump), and
// it slides back in. A man up on a quay is past the end of the mirror: its ring lies in the water at the quay's foot.
//   THE HIDE      in its water or the air its scutes turn a blade: a third, a grey figure, no flash. It is struck in full
//                 only with its jaw shut fast on stone, and beached; there its belly takes every weapon's kind in a
//                 narrow spread (a thrust still bites half again, but a crushing blow is not turned: a hammer is no
//                 slower to beach it out than a blade)
//   THE BREACH    the water boils and the ring follows him; it bursts out (its head strikes all along the arc, which is
//                 raised until it clears a man standing anywhere under it: a jump into it is struck, and so is a man
//                 in the ring or on the boil; no boil is chosen whose arc cannot clear him), and goes back in at the ring
//   SPIT & BITE   the head rises out of the water off his pier and the sluice jaw drops open; gouts of water come in a
//                 measured beat a blade can keep, lobbed at where he stands (a blade knocks one down); once they are down
//                 it draws back, eyeing his spot, and snaps at it: if the jaw shuts on stone it sticks fast for a moment,
//                 the head low beside the pier; on water it only snaps and goes under
//   TAIL SLAP     the tail fan comes up out of the water over him and hangs there streaming; then it comes down, and on
//                 stone its blow runs a stride either way along it. It reaches over a quay to the door steps and the
//                 doorway floor, and a man up there, past where any ring can lie, gets the tail in place of a breach
//   THE SNAP      a man who stays in its water (a second and a half on his own feet: never one still reeling from a blow
//                 that threw him in) near its head: it turns on him, the jaw opening and bubbling, then lunges. While he
//                 is in its water it starts nothing else.
// It does not hurt by touch. It starts nothing new while anything of its own is still on its way, or while the house's
// guard (the Iron jaw) is up: that starts only while it cruises with time to spare and he is out of its water.
// At half its life the sluices at the ends burst and the water rises to the tops of the piers: the piers are awash and no
// longer beach it, only the quays at the channel's ends do (steer it there from the piers beside them). It moves faster,
// breaches twice running (the second boil where the first went in, unless that is too near him, and only if he is still up
// and dry), and learns
//   THE JET       the head rises far off and lies low in the water, the jaw wide and foaming; a jet sweeps along the
//                 stone from beyond him toward it, a little above the stone (jump it as it passes)
// It dies rearing up out of the water: the jaw tears off its hinges and falls, and the rest goes down slowly.
import { WEAPONS } from '../arms.js';
const TILE = 16;
const SEGR = [26, 24, 22, 20, 17, 14, 11, 8], NH = 9, NS = 14;                    // the radii painted; discs on the chain
const name = (s, n) => Array.from({ length: n }, (_, i) => s + i);
const KOF = Array.from({ length: NS }, (_, i) => Math.floor((i * SEGR.length) / NS)), RAD = KOF.map((k) => SEGR[k]);
const HEAD = name('head_', NH), JAW = name('jaw_', NH), BARE = name('bare_', NH), TAIL = name('tail_', NH), SEG = SEGR.map((_, k) => name(`seg${k}_`, NH)), BOLT = name('bolt_', 16).map((n) => [n]), GATE = name('gate_', 4);
const NECK = 50, GAP = RAD.map((r, i) => (i ? (RAD[i - 1] + r) * 0.5 : 0)), TGAP = 12, GRAV = 0.16;
const WATER = ['#234474', '#3d6cc0', '#74a8e8', '#c2e2ff'], STONE = ['#353558', '#4c4f76', '#6a7095'];
const idx = (dx, dy, n) => ((Math.round((Math.atan2(dx, dy) * n) / (Math.PI * 2)) % n) + n) % n;
// a heading as one of the nine pictures (0 down ... 8 up) and whether it is mirrored
const pic = (dx, dy) => { const a = (Math.atan2(dx, dy) * 180) / Math.PI; return a >= 0 ? [Math.min(8, Math.round(a / 22.5)), false] : [Math.min(8, Math.round(-a / 22.5)), true]; };
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.75 : 1));
const hitBox = (F, e, b, dmg) => F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const gout = (s) => { s.frames = BOLT[idx(s.vx, s.vy, 16)]; };
const HIDE = 1 / 3, OPEN = { stuck: 1, beached: 1.5, beachSlap: 1.5 };   // what a blow bites on the hide, and where it bites in full and more
const SCALE = ['#1d3a3c', '#2f6266', '#5b9a94'];
// a man down in its water, in the channel

export default {
  area: 'aqueduct', id: 'aqueduct', name: 'The Sluice Leviathan',
  hp: 460, atk: 12, def: 2, xp: 460, gold: [80, 150], w: 40, h: 60, weak: ['thrust', 'stab'], resist: ['crush'], fly: true, ghost: true, armour: true, touch: 0,

  // A raised quay at each end (a step up from the doorway, then the quay), the channel between them, and stone piers
  // across it a jump apart; two high ledges over the channel, a Raven Step up from the piers, out of reach of the bite.
  arena(r, A) {
    const W = A.W, F0 = A.floor, c0 = 15, c1 = W - 16;
    A.solid(5, F0 - 4, 8, F0 - 1); A.solid(9, F0 - 8, c0 - 1, F0 - 1); A.solid(W - 9, F0 - 4, W - 6, F0 - 1); A.solid(c1 + 1, F0 - 8, W - 10, F0 - 1);
    const C = c1 - c0 + 1, n = Math.max(1, Math.floor((C - 5) / 8)), gap = (C - 3 * n) / (n + 1);
    for (let i = 0; i < n; i++) { const x = c0 + Math.round(gap * (i + 1) + 3 * i); A.solid(x, F0 - 7, x + 2, F0 - 1); }
    A.liquid('water', c0, F0 - 6, c1, F0 - 1);
    for (const f of [1 / 3, 2 / 3]) { const x = c0 + Math.round(C * f) - 3; A.plat(x, x + 6, F0 - 13); }
    A.feat('feat0', 11, F0 - 8); A.feat('feat3', W - 12, F0 - 8); A.feat('feat5', 7, F0 - 4); A.feat('feat4', W - 8, F0 - 4);
  },

  init(e, F) {
    const G = F.G, r = G.room;
    e.floor = G.rh - 2 * TILE; e.pt = (r.h - 9) * TILE;                // the channel's bed; the tops of the piers
    e.lq = r.liquids.find((l) => l.kind === 'water') || { x0: 15, x1: r.w - 16, y0: r.h - 8, y1: r.h - 3 };
    e.lq.y0 = e.y00 = r.h - 8; e.ws = e.lq.y0 * TILE;                         // the surface (it rises in the second phase: put it back)
    e.cx0 = e.lq.x0 * TILE + 8; e.cx1 = (e.lq.x1 + 1) * TILE - 8;
    e.piers = []; for (let x = e.lq.x0; x <= e.lq.x1; x++) if (r.at(x, r.h - 9) === 1) { const p = e.piers[e.piers.length - 1]; if (p && p.x1 === x - 1) p.x1 = x; else e.piers.push({ x0: x, x1: x }); }
    e.hx = e.x; e.hy = e.ws + 56; e.vx = -1; e.vy = 0; e.face = -1; e.hd = [-1, 0];
    e.ch = []; let px = e.hx + NECK, py = e.hy; for (let i = 0; i <= NS; i++) { px += i < NS ? GAP[i] : TGAP; e.ch.push({ x: px, y: py }); }
    e.state = 'cruise'; e.cd = 80; e.pick = 0; e.fx = []; e.jaw = 0; e.box = [0, 0, 0, 0]; e.tail = null; e.ring = null; e.snapCd = 0; place(e);
  },

  think(e, F) {
    const p = F.p, ws = e.ws, under = ws + 56, atk = F.st(e).atk;
    unwedge(F);
    if (e.snapCd > 0) e.snapCd--; e.wetT = wet(e, p) && p.state !== 'hurt' ? (e.wetT || 0) + (!p.onGround && (F.wallAt(p.x + 3, p.y, 6, 40) || F.wallAt(p.x - 3, p.y, 6, 40)) ? 0 : 1) : 0;   // how long he has stayed in its water, on his own feet (not while he works his way up the stone)
    if (!e.p2 && e.hp < e.hpMax / 2 && e.state === 'cruise') { e.p2 = true; e.state = 'flood'; e.at = 0; F.sfx('door'); F.shake(10); }
    let look = null, bite = 0;   // where the head looks, when it is not simply going where it swims; what its jaw's box strikes for
    switch (e.state) {
      case 'cruise': {   // under the surface, keeping off him
        const side = e.hx < p.x ? -1 : 1, tx = F.clamp(p.x + side * 160, e.cx0 + 40, e.cx1 - 40);
        swim(e, tx, under + Math.sin(e.t * 0.05) * 10, e.p2 ? 2.8 : 2.2, 0.12); e.jaw = 0;
        if (e.wetT >= 90 && e.snapCd <= 0 && Math.abs(p.x - e.hx) < 200 && !mine(e, F)) { e.state = 'snapTell'; e.at = 0; break; }   // a man in its water: it turns on him
        if (e.counterArt || mine(e, F) || wet(e, p)) { e.cd = Math.max(e.cd, 2); break; }   // one thing at a time; and a man in its water has only the snap to fear
        if (--e.cd <= 0) {
          const cyc = e.p2 ? ['breach', 'spit', 'jet', 'breach', 'slap', 'spit', 'breach', 'jet', 'slap'] : ['breach', 'spit', 'slap', 'breach', 'spit', 'breach', 'slap'];
          let k = cyc[e.pick++ % cyc.length]; if (k === 'breach' && (p.x < e.cx0 - 104 || p.x > e.cx1 + 104)) k = 'slap'; e.at = 0; e.state = k + 'Tell'; e.twice = e.p2 && k === 'breach';
          if (k === 'breach') aimBreach(e, F); else if (k === 'spit' || k === 'jet') { aimRise(e, F, k === 'jet' ? 200 : 150); if (k === 'jet') e.ry = ws - 30; } else { e.sx = F.clamp(p.x, e.cx0 - 200, e.cx1 + 200); e.sy = Math.min(p.y - 110, ws - 80); }
        }
        break; }
      // ---- the snap: a man in its water near its head
      case 'snapTell': { look = p; e.jaw = e.at > 6 ? 1 : 0; const s = Math.sign(p.x - e.hx || 1);
        swim(e, p.x - s * 70, F.clamp(p.y - 30, ws + 16, e.floor - 24), 3.2, 0.2);
        if (e.at % 3 === 0) e.fx.push({ k: 'bub', x: mouth(e, 0) + F.rnd(-5, 5), y: mouth(e, 1) + F.rnd(-4, 4), t: 0 }); if (e.at === 2) F.sfx('groan');
        if (!wet(e, p) && e.at < 12) { e.snapCd = 60; rest(e, F, 20); break; }   // he was out again before it turned
        if (e.at >= T2(e, 26)) { e.state = 'snap'; e.at = 0; e.bx = p.x - s * 34; e.by = F.clamp(p.y - 30, ws + 10, e.floor - 24); F.sfx('swingHeavy'); }
        break; }
      case 'snap': swim(e, e.bx, e.by, 9, 1); look = { x: e.bx + (e.bx - e.hx), y: e.by + (e.by - e.hy) }; e.jaw = e.at < 6 ? 1 : 0; bite = 1;
        if (e.at >= 10) { e.snapCd = 130; F.debris(mouth(e, 0), mouth(e, 1), 3, WATER); rest(e, F, 30); } break;
      // ---- the breach: the water boils over the head, and a ring lies where it will come down; then it comes up in an arc over him
      case 'breachTell': swim(e, e.bx0, under, 6, 0.3); if (e.at % 2 === 0) e.fx.push({ k: 'bub', x: e.hx + F.rnd(-22, 22), y: ws + F.rnd(2, 30), t: 0 });
        if (e.at === 1) F.sfx('squelch'); if (e.at % 10 === 0) F.debris(e.hx + F.rnd(-16, 16), ws - 2, 2, WATER);
        if (e.ringT === undefined && (Math.abs(e.hx - e.bx0) < 24 || e.at > 40)) {   // the ring shows once the head is under its boil, and always first on water:
          const r0 = ringAt(e, F, e.bx0); if ((e.ringTry || 0) >= 2 || [-14, 0, 14].every((m) => beachAt(e, F, r0.x + m) === null)) e.ringT = e.at;
          else { e.ringTry = (e.ringTry || 0) + 1; aimBreach(e, F); e.at = Math.min(e.at, 16); } }   // he has moved since: a new boil
        if (e.ringT !== undefined) e.ring = ringAt(e, F, e.bx0);
        if (e.ring && e.at - e.ringT >= T2(e, 32) && e.at >= T2(e, 42)) { e.ringT = undefined; e.ringTry = 0;
          e.state = 'breach'; e.at = 0; e.ax0 = e.hx; e.ay0 = e.hy; e.ax1 = e.ring.x; e.beach = e.ring.top !== null; e.ay1 = e.beach ? e.ring.top - 22 : under;
          e.lift = arcLift(e.ax0, e.ay0, e.ax1, e.ay1, p.x, footY(e, F))[0];   // the arc well over a man standing anywhere along it but in the ring
          F.sfx('jump'); splash(e, F, e.hx);
        }
        break;
      case 'breach': {
        const T = T2(e, 60), t = Math.min(1, e.at / T), x = e.ax0 + (e.ax1 - e.ax0) * t, y = e.ay0 + (e.ay1 - e.ay0) * t - Math.sin(t * Math.PI) * e.lift;
        e.vx = x - e.hx; e.vy = y - e.hy; e.hx = x; e.hy = y; e.jaw = t > 0.3 && t < 0.62 ? 1 : 0;
        if (t > 0.04) hitBox(F, e, [e.hx - 30, e.hy - 26, 60, 52], atk);
        if (e.at === Math.round(T * 0.82) && !e.beach) splash(e, F, e.ax1);
        if (t >= 1) {
          if (e.beach) { e.state = 'beached'; e.at = 0; e.btop = e.ring.top; e.bdir = Math.sign(e.ax1 - e.ax0) || e.face; e.ring = null; F.shake(10); F.sfx('thud'); F.sfx('squelch'); F.freeze(4); F.debris(e.hx, e.btop - 2, 8, STONE); F.debris(e.hx, e.btop - 4, 8, WATER); }
          else { e.ring = null; if (e.twice && (wet(e, p) || p.state === 'hurt')) e.twice = false;   // the second comes only at a man still up and dry: never under one it knocked in
            if (e.twice) { e.twice = false; e.at = 0; e.state = 'breachTell'; e.bx0 = F.clamp(e.hx, e.cx0 + 10, e.cx1 - 10); e.ringT = undefined;
              if (Math.abs(e.bx0 - p.x) < 72 || !arcLift(e.bx0, under, ringAt(e, F, e.bx0).x, under, p.x, footY(e, F))[1]) aimBreach(e, F); } else rest(e, F, 60); }   // (where it went in too near him for an arc over him: a fresh boil)
        }
        break; }
      // ---- beached: it lies across the stone, gasping; then the tail comes up over it and slaps it, and it slides back in
      case 'beached': { const B = 190, TT = 56; e.harmless = true; e.vx = e.vy = 0;
        e.hx = e.ax1 + (e.at % 16 < 2 ? e.bdir : 0); e.hy = e.ay1; look = { x: e.hx + e.bdir * 40, y: e.hy + 8 };
        e.jaw = e.at < B - TT && (e.at >> 4) & 1 ? 1 : 0; if (e.at % 16 === 0) F.debris(e.hx + F.rnd(-24, 24), e.btop - 4, 1, WATER);
        if (e.at === B - TT) { const end = e.ch[NS]; e.tail = [end.x, end.y]; e.sx = e.hx; e.sy = e.btop - 104; F.sfx('groan'); }
        if (e.tail) { const k = 0.14 + (e.at - (B - TT)) * 0.006; e.tail[0] += (e.sx - e.tail[0]) * k; e.tail[1] += (e.sy - e.tail[1]) * k; if (e.at % 3 === 0) F.debris(e.tail[0] + F.rnd(-12, 12), e.tail[1] + 14, 1, WATER); }
        if (e.at >= B) { e.state = 'beachSlap'; e.at = 0; e.tvy = 2; }
        break; }
      case 'beachSlap': e.harmless = true; e.hx = e.ax1; e.hy = e.ay1; e.vx = e.vy = 0; look = { x: e.hx + e.bdir * 40, y: e.hy + 8 }; e.tvy = Math.min(13, e.tvy + 1.6); e.tail[1] += e.tvy;
        hitBox(F, e, [e.tail[0] - 28, e.tail[1] - 20, 56, 32], Math.round(atk * 1.05));
        if (e.tail[1] >= e.btop - 6) { F.shake(9); F.sfx('thud'); hitBox(F, e, [e.tail[0] - 44, e.btop - 12, 88, 12], Math.round(atk * 0.8)); F.debris(e.tail[0], e.btop - 2, 6, WATER); F.debris(e.tail[0], e.btop - 2, 4, STONE); e.tail = null; e.state = 'slide'; e.at = 0; }
        break;
      case 'slide': e.harmless = false; swim(e, e.ax1 - e.bdir * 40, under, 3, 0.3); if (e.at === 4) splash(e, F, e.hx); if (e.at >= 18) rest(e, F, 50); break;
      // ---- spit, then the bite
      case 'spitTell': if (!rise(e, F)) e.at = Math.min(e.at, 8); look = p; e.jaw = e.at > 12 ? 1 : 0; if (e.jaw && e.at % 4 === 0) F.debris(mouth(e, 0), mouth(e, 1), 1, WATER); if (e.at === 14) F.sfx('groan');
        if (e.at >= T2(e, 36)) { e.state = 'spit'; e.at = 0; } break;
      case 'spit': {
        rise(e, F); look = p; e.jaw = 1; const beat = 24, shots = e.p2 ? 4 : 3;   // a beat a blade can keep: one gout to a swing
        if (e.at % beat === 1 && e.at < beat * shots) { const mx = mouth(e, 0), my = mouth(e, 1), tx = p.x + (p.vx || 0) * 6, ty = p.y - 20, T = F.clamp(Math.hypot(tx - mx, ty - my) / 3, 32, 44);   // a high lob: it shows where it will come down
          F.shoot(e, { x: mx, y: my, vx: (tx - mx) / T, vy: (ty - my) / T - 0.5 * GRAV * T, g: GRAV, r: 6, dmg: Math.round(atk * 0.8), life: 200, frames: BOLT[0], dur: 99, parry: true, think: gout, onEnd: (s, F2) => F2.debris(s.x, s.y, 3, WATER) }); F.sfx('shot'); }
        if (e.at >= beat * shots + 8) { e.state = 'draw'; e.at = 0; e.jaw = 0; } break; }
      case 'draw': look = p; swim(e, e.hx - e.hd[0] * 24, e.hy - 10, 1.6, 0.3); if (e.at === 4) F.sfx('groan');
        if (mine(e, F)) e.at = Math.min(e.at, 1);   // the gouts down first; then it draws back, eyeing the spot where he stands
        if (e.at === 2 && wet(e, p)) { rest(e, F, 30); break; }   // he is down in its water: that is the snap's
        if (e.at === 2) { e.bx = p.x; e.by = Math.min(p.onGround ? p.y : F.floorAt(p.x, p.y, p.y + 120) ?? p.y, ws + 12); e.bs = Math.sign(p.x - e.hx) || 1; }
        if (e.at > 2) look = { x: e.bx + e.bs * 20, y: e.by - 6 };
        if (e.at >= 26) { e.state = 'bite'; e.at = 0; e.bh = [e.hx, e.hy]; F.sfx('swingHeavy'); } break;
      case 'bite': { const k = 1 - (1 - Math.min(1, e.at / 10)) ** 2, x = e.bh[0] + (e.bx - e.bs * 56 - e.bh[0]) * k, y = e.bh[1] + (e.by - 32 - e.bh[1]) * k;   // the jaw lunges to shut on that spot
        e.vx = x - e.hx; e.vy = y - e.hy; e.hx = x; e.hy = y; look = { x: e.bx + e.bs * 20, y: e.by - 6 }; e.jaw = e.at < 7 ? 1 : 0;
        if (e.at >= 4) hitBox(F, e, [mouth(e, 0) - 16, mouth(e, 1) - 46, 32, 46], Math.round(atk * 1.05));   // the jaw's own reach, riding it in; it ends on the spot
        if (e.at >= 10) { const g = F.floorAt(e.bx, e.by - 10, e.by + 6, false);
          if (g !== null) { e.state = 'stuck'; e.at = 0; e.harmless = true; F.shake(6); F.sfx('thud'); F.debris(e.bx, g - 2, 6, STONE); }   // the iron jaw shut on stone: fast
          else { F.debris(e.bx, e.by - 8, 4, WATER); F.sfx('squelch'); rest(e, F, 24); } }   // on water it only snaps
        break; }
      case 'stuck': e.vx = e.vy = 0; e.jaw = 0; if (e.at % 12 === 0) { e.hx += F.rnd(-1.5, 1.5); F.debris(mouth(e, 0), mouth(e, 1), 1, STONE); } if (e.at >= T2(e, 64)) rest(e, F, 50); break;
      // ---- the tail slap: the fan up over him, then down
      case 'slapTell': case 'slap': {
        swim(e, F.clamp(e.sx - Math.sign(e.sx - e.hx || 1) * 150, e.cx0, e.cx1), ws + 74, 3, 0.15);
        if (e.state === 'slapTell') { const end = e.ch[NS]; if (!e.tail) e.tail = [end.x, end.y]; const k = 0.12 + e.at * 0.004; e.tail[0] += (e.sx - e.tail[0]) * k; e.tail[1] += (e.sy - e.tail[1]) * k;
          if (e.at % 3 === 0) F.debris(e.tail[0] + F.rnd(-12, 12), e.tail[1] + 14, 1, WATER); if (e.at === 20) F.sfx('groan');
          if (e.at >= T2(e, 46)) { e.state = 'slap'; e.at = 0; e.tvy = 2; } }
        else { e.tvy = Math.min(13, e.tvy + 1.6); e.tail[1] += e.tvy; hitBox(F, e, [e.tail[0] - 28, e.tail[1] - 20, 56, 32], Math.round(atk * 1.05));
          const g = F.floorAt(e.tail[0], e.tail[1] - 14, e.tail[1] + 2);
          if (g !== null || (e.tail[1] > ws + 4 && e.tail[0] > e.cx0 - 8 && e.tail[0] < e.cx1 + 8) || e.tail[1] > e.floor) { F.shake(9); F.sfx('thud'); if (e.tail[0] > e.cx0 - 8 && e.tail[0] < e.cx1 + 8) splash(e, F, e.tail[0]); if (g !== null) { hitBox(F, e, [e.tail[0] - 44, g - 12, 88, 12], Math.round(atk * 0.8)); F.debris(e.tail[0], g - 2, 6, WATER); } e.tail = null; rest(e, F, 50); } }
        break; }
      // ---- phase two: the sluices burst at the ends and the water comes up; the jet
      case 'flood': swim(e, (e.cx0 + e.cx1) / 2, under + 20, 2, 0.1); if (e.at % 4 === 0) { for (const x of [e.cx0 - 2, e.cx1 + 2]) F.debris(x + F.rnd(-6, 6), ws - F.rnd(20, 90), 2, WATER); }
        if (e.at % 20 === 0) F.shake(4); if (e.at === 20) F.sfx('door');
        if (e.at > 20 && e.at <= 80) { e.lq.y0 = e.y00 - (e.at - 20) / 60; e.ws = e.lq.y0 * TILE; if (e.at % 6 === 0) e.fx.push({ k: 'bub', x: F.rnd(e.cx0, e.cx1), y: e.ws + F.rnd(2, 20), t: 0 }); }
        if (e.at >= 100) rest(e, F, 30); break;
      case 'jetTell': if (!rise(e, F)) e.at = Math.min(e.at, 8); look = p; e.jaw = 1; if (e.at % 2 === 0) F.debris(mouth(e, 0), mouth(e, 1), 1, WATER); if (e.at === 2) F.sfx('groan');
        if (e.at >= T2(e, 42)) { e.state = 'jet'; e.at = 0; const s = Math.sign(p.x - e.hx || 1); e.jx0 = p.x + s * 110; F.sfx('cast'); } break;
      case 'jet': {
        rise(e, F); e.jaw = 1; const T = 60, t = e.at / T, ax = e.jx0 + (e.hx + Math.sign(p.x - e.hx || 1) * 50 - e.jx0) * t, ay = e.pt - 12; look = { x: ax, y: ay };
        if (e.at % 3 === 0) { const mx = mouth(e, 0), my = mouth(e, 1), d = Math.hypot(ax - mx, ay - my) || 1, sp = 5.5;   // a stream he sees coming along the stone
          F.shoot(e, { x: mx, y: my, vx: ((ax - mx) / d) * sp, vy: ((ay - my) / d) * sp, r: 6, dmg: Math.round(atk * 0.8), life: Math.ceil(d / sp) + 1, frames: BOLT[idx(ax - mx, ay - my, 16)], dur: 99, jet: true, onEnd: (s, F2) => { if (s.t >= s.life) F2.debris(s.x, s.y, 2, WATER); } }); }
        if (e.at % 9 === 0) F.sfx('shot'); if (e.at >= T) rest(e, F, 60); break; }
    }
    if (!/^(breach|bite|stuck|beached|beachSlap)$/.test(e.state)) { e.hx = F.clamp(e.hx + e.vx, e.cx0 - 40, e.cx1 + 40); e.hy = F.clamp(e.hy + e.vy, 4 * TILE, e.floor - 24); }
    turn(e, look);
    if (bite) hitBox(F, e, [e.hx + e.hd[0] * 41 - 40, e.hy + e.hd[1] * 41 - 23, 80, 56], Math.round(atk * bite));
    follow(e, 0.2);
    effects(e);
    place(e);
  },

  // the hide turns a blade (a third, a grey figure, no flash) but where its jaw is shut fast on stone or it lies beached
  incoming(e, raw, a) { const k = OPEN[e.state]; e.grey = !k;
    let m = 1; if (k && a) { const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; for (const t of [a.cls, kind, a.el]) if (t) m *= this.weak.includes(t) ? 1.5 : this.resist.includes(t) ? 0.5 : 1; }
    return Math.max(1, Math.round(raw * (k ? k * Math.max(m, 1) / m : HIDE))); },   // (open, what it resists is not turned: raw holds m, so this undoes only its halving)
  hit(e, dmg, a, F) {
    const low = e.p2 ? 0 : Math.round(e.hpMax / 2) - 1; if (e.hp - dmg < low) e.hp = low + dmg;   // the flood comes before it can be ended
    if (!e.grey || e.hp - dmg <= 0) { e.grey = false; return true; }   // (a turned blow that is enough to end it ends it)
    e.grey = false; e.flash = 0; e.hp = Math.max(1, e.hp - dmg);
    if (!a.quiet) { F.number(e.hx, e.box[1] - 8, dmg, '#8f98b5'); F.sfx('step'); F.debris(e.hx, e.hy, 2, SCALE); }
    return false;
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G;
    if (e.state === 'flood' && e.at > 10) for (const x of [e.cx0 + 2, e.cx1 - 2]) { const top = e.pt - 14 - cy, h = e.ws - e.pt + 18;   // the sluices burst: water pours out from under the quays' lips
      for (let k = 0; k < 4; k++) { ctx.fillStyle = WATER[(k + (e.t >> 2)) & 3]; ctx.fillRect(Math.round(x - cx) - 6 + k * 3, Math.round(top), 3, Math.round(h)); } ctx.fillStyle = WATER[3]; for (let k = 0; k < 6; k++) ctx.fillRect(Math.round(x - cx) - 6 + ((k * 5 + e.t) % 12), Math.round(top + ((k * 23 + e.t * 3) % h)), 2, 4); }
    for (const f of e.fx) { ctx.fillStyle = f.t & 4 ? WATER[3] : WATER[2]; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }   // bubbles
    // the tail, the body discs from the tail up, the head over them
    const C = e.ch, tp = C[NS], [ti, tf] = pic(C[NS - 1].x - tp.x, C[NS - 1].y - tp.y);
    F.drawFrame(ctx, e, TAIL[ti], tp.x - cx, tp.y - cy, tf);
    for (let i = NS - 1; i >= 0; i--) { const a = C[i], b = i ? C[i - 1] : { x: e.hx, y: e.hy }, [k, fl] = pic(b.x - a.x, b.y - a.y); F.drawFrame(ctx, e, SEG[KOF[i]][k], a.x - cx, a.y - cy, fl); }
    const [hk, hf] = pic(e.hd[0], e.hd[1]);
    F.drawFrame(ctx, e, (e.torn ? BARE : e.jaw ? JAW : HEAD)[hk], e.hx - cx, e.hy - cy, hf);
    if (e.gate) F.drawFrame(ctx, e, GATE[(e.gate.t >> 3) & 3], e.gate.x - cx, e.gate.y - cy, false);
    // the piers stand in front of what is under the water: their painted stone laid back over it, from the surface down
    const art = G.art && G.art.img && G.art.img.tiles;
    if (art) for (const pr of e.piers) { const x0 = pr.x0 * TILE, w = (pr.x1 - pr.x0 + 1) * TILE, y0 = e.ws + 2, h = e.floor - y0;
      for (let i = Math.floor(x0 / 1024); i <= Math.floor((x0 + w - 1) / 1024) && i < art.length; i++) { const a = Math.max(x0, i * 1024), b = Math.min(x0 + w, (i + 1) * 1024); ctx.drawImage(art[i], a - i * 1024, y0, b - a, h, Math.round(a - cx), Math.round(y0 - cy), b - a, h); } }
    if (e.ring) ring(ctx, e, cx, cy);
  },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.jaw = 1; e.tail = null; e.ring = null; e.harmless = true; e.fx.length = 0; F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(12); F.sfx('die');
    return true;
  },
  dieThink(e, F) {
    unwedge(F);   // (its last blow may still be carrying him)
    e.dt++; const ws = e.ws;
    if (e.dt < 50) { swim(e, e.hx, ws - 110, 3, 0.2); e.hx += e.vx; e.hy += e.vy; turn(e, { x: e.hx + e.face * 30, y: e.hy - 60 }); if (e.dt % 5 === 0) F.debris(e.hx, e.hy + 20, 3, WATER); }
    if (e.dt === 50) { e.torn = true; e.gate = { x: mouth(e, 0), y: mouth(e, 1) + 10, vx: e.face * 1.4, vy: -2.5, t: 0 }; F.sfx('door'); F.shake(10); F.spawnFx('burst_big', e.hx, e.hy); }
    if (e.dt === 60) e.vy = 0; if (e.dt > 60) { e.vx = 0; e.vy = Math.min(1.4, e.vy + 0.04); e.hy += e.vy; turn(e, { x: e.hx + e.face * 40, y: e.hy + 40 }); if (e.dt % 7 === 0) { const c = e.ch[((e.dt / 7) | 0) % NS]; F.spawnFx('burst', c.x, c.y); e.fx.push({ k: 'bub', x: e.hx + F.rnd(-30, 30), y: ws + 4, t: 0 }); } }
    if (e.gate) { const g = e.gate; g.t++; g.vy += 0.25; g.x += g.vx; g.y += g.vy; if (g.y > ws && !g.in) { g.in = true; splash(e, F, g.x); g.vy *= 0.3; g.vx *= 0.3; } if (g.y > e.floor + 40) e.gate = null; }
    if (e.dt === 90 || e.dt === 120) { splash(e, F, e.hx); F.shake(6); }
    follow(e, 0.1); effects(e); place(e);
    if (e.dt > 170) F.gone(e);
  },
};

function rest(e, F, n) { e.state = 'cruise'; e.at = 0; e.harmless = false; e.cd = T2(e, n + F.irnd(0, 40)); e.jaw = 0; }
// steer the head toward (tx, ty): speed capped at m, turning at rate k
function swim(e, tx, ty, m, k) { const dx = tx - e.hx, dy = ty - e.hy, d = Math.hypot(dx, dy) || 1, v = Math.min(m, d * 0.1); e.vx += ((dx / d) * v - e.vx) * k; e.vy += ((dy / d) * v - e.vy) * k; }
// where the head points: where it is going, or at what it looks at (out of the water it holds its head level-ish)
function turn(e, look) {
  let dx, dy; if (look) { dx = look.x - e.hx; dy = look.y - e.hy; const m = Math.abs(dx) * 0.9; if (Math.abs(dy) > m) dy = Math.sign(dy) * m; if (!dx) dx = e.face; }
  else { dx = e.vx; dy = e.vy; if (Math.hypot(dx, dy) < 0.4) return; }
  const d = Math.hypot(dx, dy); e.hd[0] += (dx / d - e.hd[0]) * 0.22; e.hd[1] += (dy / d - e.hd[1]) * 0.22; const n = Math.hypot(e.hd[0], e.hd[1]) || 1; e.hd[0] /= n; e.hd[1] /= n;
  if (Math.abs(e.hd[0]) > 0.15) e.face = Math.sign(e.hd[0]);
}
const mouth = (e, k) => (k ? e.hy + e.hd[1] * 56 + 14 : e.hx + e.hd[0] * 56);
// the head out of the water off his pier, facing him
function rise(e) { if (Math.abs(e.hx - e.rx) > 40 && e.hy > e.ws - 10) { swim(e, e.rx, e.ws + 50, 4.5, 0.25); return false; } swim(e, e.rx, e.ry, 3.2, 0.2); return Math.abs(e.hx - e.rx) < 40; }
function aimRise(e, F, d) { const p = F.p, side = e.hx < p.x ? -1 : 1; let x = p.x + side * d; if (x < e.cx0 + 20 || x > e.cx1 - 20) x = p.x - side * d; e.rx = F.clamp(x, e.cx0 + 20, e.cx1 - 20); e.ry = Math.min(p.y - 60, e.ws - 44); }
// where it will come down: the boil mirrored over where he stands; on stone, the top of it (a pier awash in the flood is water)
function ringAt(e, F, bx) { const m = 2 * F.p.x - bx, x = m < e.cx0 - 88 || m > e.cx1 + 88 ? F.clamp(m, e.cx0 + 8, e.cx1 - 8) : m; return { x, top: beachAt(e, F, x) }; }   // past the quay's far end (he is up on it): in the water at its foot
function beachAt(e, F, x) { const a = F.floorAt(x - 4, e.pt - 30, e.pt + 6, false), b = F.floorAt(x + 4, e.pt - 30, e.pt + 6, false); return a !== null && a === b && a < e.ws - 4 ? a : null; }
const wet = (e, p) => p.x > e.cx0 - 8 && p.x < e.cx1 + 8 && p.y > e.ws + 2;   // in its water (bobbing at the surface too)
const mine = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.token);
// the ring: ripples on the water, a hard white ring with a dark lip on stone (it will beach), widening as the burst comes
function ring(ctx, e, cx, cy) {
  const r = e.ring, stone = r.top !== null, y = Math.round((stone ? r.top : e.ws) - cy), x = Math.round(r.x - cx), k = e.state === 'breach' ? 1 : Math.min(1, e.at / 30), R = 12 + 14 * k + ((e.t >> 3) & 1);   // as wide as the head that comes down in it
  for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, u = Math.round(x + Math.cos(a) * R), v = Math.round(y + Math.sin(a) * R * 0.25);
    if (stone) { ctx.fillStyle = '#140d1f'; ctx.fillRect(u, v + 1, 2, 1); ctx.fillStyle = Math.sin(a) < 0 ? WATER[3] : WATER[2]; ctx.fillRect(u, v - 1, 2, 2); }
    else if ((i + (e.t >> 2)) % 3) { ctx.fillStyle = WATER[(i >> 1) % 2 ? 2 : 1]; ctx.fillRect(u, v - 1, 2, 2); } }
  if (stone) for (let i = 0; i < 6; i++) { const ph = (e.t + i * 5) % 14; ctx.fillStyle = WATER[3]; ctx.fillRect(x - 20 + i * 8, y - 3 - ph, 2, 2); }
  if (stone) for (let i = 0; i < 8; i++) { const ph = (e.t * 2 + i * 7) % 48; ctx.fillStyle = WATER[i & 1 ? 2 : 3]; ctx.fillRect(x - 4 + ((i * 3 + (e.t >> 3)) % 7), y - 8 - ph, 2, 2); }   // and a plume of spray over it, seen past a thumb
}
// the boil a few strides off (as near as 72 px by the quays, so the ring stays a true mirror) on its own side of him, where the ring it sets out with lies on water: a man who stands still is never beached for him
function aimBreach(e, F) {
  const p = F.p, side = e.hx < p.x ? -1 : 1, d0 = F.rnd(120, 150); let best = null;
  for (const sd of [side, -side]) for (let k = 0; k < 22 && best === null; k++) { const d = d0 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 6, x = p.x + sd * d;
    if (d < 72 || x < e.cx0 + 10 || x > e.cx1 - 10) continue; const r = ringAt(e, F, x).x;
    if ([-14, 0, 14].every((m) => beachAt(e, F, r + m) === null) && arcLift(x, e.ws + 56, r, e.ws + 56, p.x, footY(e, F))[1]) { best = x; break; } }   // (a ring stopped short at a quay's foot, near him and far from the boil, is too steep a fall to clear him)
  e.bx0 = F.clamp(best ?? p.x + side * d0, e.cx0 + 10, e.cx1 - 10);
}
// how high the arc from (x0, y0) to (x1, y1) rises to pass over a man standing at px on gy, and whether it can
function arcLift(x0, y0, x1, y1, px, gy) {
  const over = (L) => { for (let i = 0; i <= 40; i++) { const t = i / 40, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * L;
    if (Math.abs(x - px) <= 36 && Math.abs(x - x1) > 40 && Math.abs(x - x0) > 40 && y + 26 > gy - 62) return false; } return true; };
  let L = Math.max(60, (y0 + y1) / 2 - (gy - 140)); while (L < 240 && !over(L)) L += 8; return [L, over(L)];
}
// where he stands (in the air: the stone under him; in the water: its surface)
const footY = (e, F) => { const p = F.p; return Math.min(p.onGround ? p.y : F.floorAt(p.x, p.y, p.y + 160) ?? p.y, Math.max(p.y, e.ws)); };
// a blow's knock-back can carry him past a pier's or a quay's corner and down into its side (the engine's: src/player.js
// lets the lowest 14 px of him through a wall, for ramps), where on the bed he could neither walk, swim nor jump: while
// it lives, a man sunk into the stone is put back beside it, in the nearest open water (only the band just over his feet
// is felt, so nothing a crouch or a slide stands under moves him)
function unwedge(F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }
function splash(e, F, x) { F.debris(x, e.ws - 2, 10, WATER); F.sfx('squelch'); for (let i = 0; i < 6; i++) e.fx.push({ k: 'bub', x: x + F.rnd(-20, 20), y: e.ws + F.rnd(0, 10), t: 0 }); }
// the chain: the first disc sits at the back of the skull; each after it keeps its distance from the one before, and
// sinks a little; a tail held up (the slap) pulls the chain back toward it from the tail end, the head end fixed again after
function follow(e, sink) {
  const C = e.ch; C[0].x = e.hx - e.hd[0] * NECK; C[0].y = e.hy - e.hd[1] * NECK;
  for (let i = 1; i <= NS; i++) { const c = C[i], q = C[i - 1], g = i < NS ? GAP[i] : TGAP, dx = c.x - q.x, dy = c.y - q.y + sink, d = Math.hypot(dx, dy) || 1; c.x = q.x + (dx / d) * g; c.y = q.y + (dy / d) * g; }
  if (e.tail) { C[NS].x = e.tail[0]; C[NS].y = e.tail[1]; for (let i = NS - 1; i >= 1; i--) { const c = C[i], q = C[i + 1], g = i + 1 < NS ? GAP[i + 1] : TGAP, dx = c.x - q.x, dy = c.y - q.y, d = Math.hypot(dx, dy) || 1; c.x = q.x + (dx / d) * g; c.y = q.y + (dy / d) * g; }
    for (let i = 1; i < NS; i++) { const c = C[i], q = C[i - 1], g = GAP[i], dx = c.x - q.x, dy = c.y - q.y, d = Math.hypot(dx, dy) || 1; if (d > g) { c.x = q.x + (dx / d) * g; c.y = q.y + (dy / d) * g; } } }
}
function place(e) { e.x = e.hx; e.y = e.hy + 30; const b = e.box; b[0] = e.hx + e.hd[0] * 10 - 36; b[1] = e.hy - 30; b[2] = 72; b[3] = 60; }
function effects(e) { let dead = false; for (const f of e.fx) { f.t++; f.y -= 0.8; if (f.y < e.ws - 2 || f.t > 60) f.dead = dead = true; } if (dead) e.fx = e.fx.filter((f) => !f.dead); }
