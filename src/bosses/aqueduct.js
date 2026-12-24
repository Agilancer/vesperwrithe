// The boss of the Drowned Aqueduct: THE SLUICE LEVIATHAN (art: tools/art/bosses/aqueduct.mjs with _leviathan.mjs, the beast piece by piece, and
// _leviathan_kit.mjs, its water; atlases boss_aqueduct, its head and fins, and boss_aqueduct_body, its rings, its crest and what is loose).
// A boss module: see the contract at the top of src/bosses/index.js.
//
// The channel runs the length of the hall between two high quays; a line of stone piers crosses it, a jump apart. The Leviathan lives in the water
// under them: a horned head with an iron sluice gate for a lower jaw, twenty-two plated rings, a crest of sails, two great fins and a fluke. With
// Tidebreath he can go down into its water, but there it hunts him; the piers and the quays are his ground.
// Its own: BEACH IT. It breaches out of a boil a few strides off, over him in an arc, and back in on his far side. Once the head is under its boil a
// ring of foam as wide as the head lies where it will come down: the boil mirrored over where he stands, so it slides twice as far as he steps (and it
// always shows first on water: had he moved onto a stand that beaches it, the boil goes elsewhere). Steer the ring onto stone (on stone it is a hard
// white ring with spray) and it comes down on the stone, not in its water: beached, it lies gasping across the pier and every blow bites half as deep
// again, until its fluke comes up out of the water over that stone, hangs, and slaps it (off the stone, or jump), and it slides back in. A man up on a
// quay is past the end of the mirror: its ring lies in the water at the quay's foot.
//   THE HIDE      in its water or the air its plates turn a blade: a third, a grey figure, no flash. It is struck in full only with its jaw shut fast on
//                 stone, by the belly in its noose, and beached or lulled; there its belly takes every weapon's kind in a narrow spread (a thrust still
//                 bites half again, but a crushing blow is not turned: a hammer is no slower to beach it out than a blade)
//   THE BREACH    the water boils where its snout will break it, and the ring follows him; it bursts out (its head strikes all along the arc, which is raised until it clears a man
//                 standing anywhere under it: a jump into it is struck, and so is a man in the ring or on the boil; no boil is chosen whose arc cannot
//                 clear him), and goes back in at the ring, the whole of it after the head along the same arc
//   SPIT & BITE   the head rises out of the water off his pier, folds its neck back on itself with its chin up, and the sluice jaw drops open; gouts of water come in a measured beat a blade can keep,
//                 lobbed at where he stands (a blade knocks one down); once they are down it draws back, eyeing his spot, and snaps at it: if the jaw
//                 shuts on stone it sticks fast for a moment, the head low beside the pier; on water it only snaps and goes under
//   THE NOOSE     (new) the pier he stands on is ruled in white, with spray at either end. It comes up out of the water on one side of the pier, over
//                 his head and down the other side, ring after ring, and hangs there in a hoop; then it draws itself up, and closes on the stone. Off that pier before
//                 it does (the way is clear under the hoop: its flanks hurt nobody). Its pale belly is over him all that while and is struck in full,
//                 and so is what lies on the stone after
//   THE HARKING   (new: a guard) it is blind, and hunts by ear. It rises by his pier with its jaw shut, its eye shut and its ears spread, and listens:
//                 ripples go out from it. A blow is turned, and heard; so is a step, a leap, a swing: a warm ripple goes out from his feet, and with
//                 enough of them it has him, and bites there. If he stands quite still it loses him, lays its head down on the stone and drowses: every
//                 blow bites half as deep again. A heavy blow while it listens deafens it: it reels
//   TAIL SLAP     the fluke comes up out of the water over him like the flat of a hand, is laid back, and comes down; it lies where it fell a moment. On stone its blow runs a stride either
//                 way along it. It reaches over a quay to the door steps and the doorway floor, and a man up there, past where any ring can lie, gets
//                 the tail in place of a breach or a noose
//   THE SNAP      a man who stays in its water (a second and a half on his own feet: never one still reeling from a blow that threw him in) near its
//                 head: it turns on him, the jaw opening and bubbling, then lunges. While he is in its water it starts nothing else.
//   THE GATE      the house's guard (the Iron jaw, src/bosses/responses.js): it comes up with the gate shut and held before it. A light blow on it rings
//                 and is answered; a heavy one, or one from behind, breaks it and it reels
// It does not hurt by touch. It starts nothing new while anything of its own is still on its way.
// At half its life it rises and roars, the sluices at the ends burst and the water comes up to the tops of the piers: the piers are awash and no longer
// beach it, only the quays at the channel's ends do (steer it there from the piers beside them). It moves faster, breaches twice running (the second boil
// where the first went in, unless that is too near him, and only if he is still up and dry), and learns
//   THE JET       it lays its chin down on a pier some way off with the gate hanging open over the edge, and fills; a jet sweeps along the stone from beyond him toward it, a
//                 little above the stone (jump it as it passes)
// It dies rearing up out of the water: the gate tears off its hinges and falls, its head comes down across the nearest pier with all its weight, starts up
// off it once and lies, and then what hangs off it drags it back in, the fluke last.
//
// HOW IT IS HUNG TOGETHER: the head (hx, hy, hd) is moved by its states; the rings (e.ch) are weights on a chain behind it (chain()): they keep their own
// speed, are heavy in the air and slow in the water, are never nearer or farther than their gap and never bent past what plates can bend; and a state may
// lay down a line for them to lie along (guide()), which they are drawn to, never set on: so every pose arrives, overshoots and settles from the head back.
import { WEAPONS } from '../arms.js';
import { ART } from '../assets.js';
import { layerBit } from '../layerbit.js';
const TILE = 16, HEAD = 'boss_aqueduct', BODY = 'boss_aqueduct_body', { abs, sign, min, max, round, floor, hypot, sin, cos, sqrt, atan2, PI } = Math;
// the rings as they are painted (tools/art/bosses/_leviathan.mjs): how thick, how far apart, which picture
const NS = 22, RAD = Array.from({ length: NS }, (_, i) => { const t = i / (NS - 1); return 26.5 * (t < 0.24 ? 0.94 + t * 0.4 : 1.036 * (1 - ((t - 0.24) / 0.76) ** 1.45 * 0.74)); }), GAP = RAD.map((r) => 9 + r * 0.32);
const SHAPES = [0, 2, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21], SHAPE = RAD.map((_, i) => { let b = 0; SHAPES.forEach((q, k) => { if (abs(q - i) < abs(SHAPES[b] - i) && q !== 2) b = k; }); return i === 2 ? 1 : b; });
const SAIL = RAD.map((_, i) => (i < 4 ? i : i < 9 ? i | 1 : i & 1 && i < 20 ? i : -1)), FIN = 5, HARP = { 7: 0, 11: 1 };
const DIST = RAD.map(() => 0); for (let i = 1; i < NS; i++) DIST[i] = DIST[i - 1] + GAP[i - 1]; const LONG = DIST[NS - 1] + 8;
const NECK = 46, GRAV = 0.16, SHELL = 104;   // SHELL: how high the hoop of its noose stands over the stone
const WATER = ['#1a4474', '#3474a4', '#72b0d2', '#c4ecee'], STONE = ['#353558', '#4c4f76', '#6a7095'], SCALE = ['#1d434a', '#2c6260', '#86bca0'], IRON = ['#3a4560', '#5d6c88', '#93a3b8'];
const idx = (dx, dy, n) => ((round((atan2(dx, dy) * n) / (PI * 2)) % n) + n) % n;
const T2 = (e, n) => round(n * (e.p2 ? 0.75 : 1));
// a blow against any box in the world. Its blows have pictures of their own: none of the house's marks over them
const hitBox = (F, e, b, dmg) => { const l = e.liveCycle; e.liveCycle = true; const h = F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); e.liveCycle = l; return h; };
const HIDE = 1 / 3, OPEN = { stuck: 1, crush: 1, reel: 1, beached: 1.5, beachSlap: 1.5, lull: 1.5 };   // what a blow bites on the hide, and where it bites in full and more
const KEEPS = /^(breach|bite|stuck|beached|beachSlap|noose|crush|lull)$/;   // states that set the head themselves

export default {
  area: 'aqueduct', id: 'aqueduct', name: 'The Sluice Leviathan',
  hp: 460, atk: 12, def: 2, xp: 460, gold: [80, 150], w: 40, h: 60, weak: ['thrust', 'stab'], resist: ['crush'], fly: true, ghost: true, armour: true, touch: 0, pages: ['boss_aqueduct_body'],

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
    const G = F.G, r = G.room; F.need(BODY); e.atlas = HEAD;
    e.missile = (c, s, sx, sy) => put(c, e, F, BODY, `gout${(s.t >> 2) & 1}_${idx(s.vx, s.vy, 16)}`, sx, sy, false, null);
    e.floor = G.rh - 2 * TILE; e.pt = (r.h - 9) * TILE;                // the channel's bed; the tops of the piers
    e.lq = r.liquids.find((l) => l.kind === 'water') || { x0: 15, x1: r.w - 16, y0: r.h - 8, y1: r.h - 3 };
    e.lq.y0 = e.y00 = r.h - 8; e.ws = e.lq.y0 * TILE;                         // the surface (it rises in the second phase: put it back)
    e.cx0 = e.lq.x0 * TILE + 8; e.cx1 = (e.lq.x1 + 1) * TILE - 8;
    e.piers = []; for (let x = e.lq.x0; x <= e.lq.x1; x++) if (r.at(x, r.h - 9) === 1) { const p = e.piers[e.piers.length - 1]; if (p && p.x1 === x - 1) p.x1 = x; else e.piers.push({ x0: x, x1: x }); }
    e.hx = F.clamp(e.x, e.cx0 + 40, e.cx1 - 40); e.hy = e.ws + 56; e.vx = -1; e.vy = 0; e.face = -1; e.hd = [-1, 0];
    e.ch = []; for (let i = 0; i < NS; i++) { const x = e.hx + NECK + DIST[i], y = e.hy; e.ch.push({ x, y, px: x, py: y, s: -1, k: 8 }); }
    e.tr = []; for (let d = LONG + 40; d >= 0; d -= 4) e.tr.push([e.hx + NECK + d, e.hy]);   // the way the back of its skull has come, oldest first
    e.links = [6, 5].map((n) => Array.from({ length: n }, (_, i) => ({ x: e.hx, y: e.hy + i * 10, px: e.hx, py: e.hy + i * 10 })));
    e.state = 'rouse'; e.cd = 80; e.pick = 0; e.loopD = 1; e.fx = []; e.jaw = 0; e.jw = 0; e.up = 0; e.ups = new Array(48).fill(0); e.fan = 0; e.fins = 1; e.look = 'shut0'; e.box = [0, 0, 0, 0]; e.tail = null; e.ring = null; e.snapCd = 0; e.loop = 0; e.loopX = e.hx; e.nx = null; place(e);
  },

  think(e, F) {
    const p = F.p, ws = e.ws, under = ws + 56, atk = F.st(e).atk;
    unwedge(F); e.fast = 0; e.mood = '';
    if (e.snapCd > 0) e.snapCd--; e.wetT = wet(e, p) && p.state !== 'hurt' ? (e.wetT || 0) + (!p.onGround && (F.wallAt(p.x + 3, p.y, 6, 40) || F.wallAt(p.x - 3, p.y, 6, 40)) ? 0 : 1) : 0;   // how long he has stayed in its water, on his own feet (not while he works his way up the stone)
    if (!e.p2 && e.hp < e.hpMax / 2 && (e.state === 'cruise' || e.state === 'gate')) { e.p2 = true; e.state = 'flood'; e.at = 0; aimRise(e, F, 170); e.ry = ws - 104; F.sfx('door'); F.shake(10); }
    let look = null, bite = 0, jaw = 0, up = 0.6, fan = 0, fins = -1;   // where the head looks, when it is not simply going where it swims; what its jaw's box strikes for; how wide the gate, how high the crest, how wide the fluke; its fins (-1: it swims with them)
    switch (e.state) {
      // ---- how it shows itself: a wake across the channel to him, up it comes with the water pouring off it, and it roars at him; then it is gone under
      case 'rouse': { e.harmless = true; if (!e.rt) { e.rt = 1; const s = F.clamp(p.x, e.cx0, e.cx1) < (e.cx0 + e.cx1) / 2 ? 1 : -1; e.rx = F.clamp(p.x + s * 176, e.cx0 + 60, e.cx1 - 60); e.ry = ws - 116; e.rd = -s; relay(e, e.rx + s * 230, ws + 60, -s); }
        const upd = rise(e, F) && e.hy < ws - 82; if (!upd && e.hy > ws && e.at % 2 === 0) bub(e, e.hx + F.rnd(-24, 24), ws + F.rnd(2, 20)); if (e.hy < ws + 14 && !e.rs) { e.rs = 1; splash(e, F, e.hx, 1); F.shake(5); }
        look = { x: e.hx + e.rd * 60, y: e.hy + (e.rt > 12 && e.rt < 70 ? -20 : 8) }; if (upd || e.rt > 1) { e.rt++; up = 2; fins = 2; jaw = e.rt > 14 && e.rt < 72 ? 3 : 0; if (e.rt === 16) { F.sfx('roar'); F.shake(9); } if (e.rt > 88) { e.harmless = false; e.sl = undefined; rest(e, F, 0); } } break; }
      case 'cruise': {   // round and round under the surface, back and forth beneath him
        const w = 150, mid = F.clamp(p.x, e.cx0 + w + 30, e.cx1 - w - 30); e.loopX += F.clamp((mid - e.loopX) * 0.012, -1.1, 1.1); e.loop += (e.p2 ? 0.0165 : 0.0128) * (e.loopD || 1) * (e.ahead > 0 ? 1.7 : 1); if (e.ahead > 0) { e.ahead--; look = { x: e.hx + e.sld * 60, y: e.hy + 6 }; }   // (off the stone it swims straight on till all of it is in after it)
       
        const a = e.loop, tx = e.loopX + cos(a) * w * 1.16, ty = (ws + 30 + e.floor - 30) / 2 + sin(a) * ((e.floor - ws) / 2 - 30);
        if (e.hy < ws + 8) swim(e, e.hx + e.face * 46, ws + 60, e.p2 ? 5 : 4.4, 0.13); else swim(e, F.clamp(tx, e.cx0 + 24, e.cx1 - 24), ty, e.p2 ? 3.4 : 2.7, 0.14); up = 0.3;
        if (e.wetT >= 90 && e.snapCd <= 0 && abs(p.x - e.hx) < 200 && !mine(e, F)) { e.state = 'snapTell'; e.at = 0; break; }   // a man in its water: it turns on him
        if (e.counterArt && !e.counterArt.cancelled) { e.state = 'gate'; e.at = 0; aimRise(e, F, 112); e.ry = min(p.y - 44, ws - 40); break; }
        if (e.counterArt || mine(e, F) || wet(e, p)) { e.cd = max(e.cd, 2); break; }   // one thing at a time; and a man in its water has only the snap to fear
        if (--e.cd <= 0) {
          const cyc = e.p2 ? ['breach', 'jet', 'noose', 'spit', 'breach', 'slap', 'hark', 'breach', 'jet', 'noose', 'slap', 'spit'] : ['breach', 'spit', 'noose', 'slap', 'breach', 'hark', 'spit', 'noose', 'breach', 'slap'];
          let k = cyc[e.pick++ % cyc.length]; const pr = k === 'noose' && pierAt(e, F); if (k === 'noose' && !pr) k = 'breach'; if (k === 'breach' && (p.x < e.cx0 - 104 || p.x > e.cx1 + 104)) k = 'slap'; if (k === 'hark' && (p.x < e.cx0 - 40 || p.x > e.cx1 + 40)) k = 'spit';
          e.at = 0; e.state = k + 'Tell'; e.twice = e.p2 && k === 'breach';
          if (k === 'breach') aimBreach(e, F); else if (k === 'spit' || k === 'jet') { aimRise(e, F, k === 'jet' ? 172 : 134); if (k === 'jet') { let b = null; for (const q of e.piers) { const m = ((q.x0 + q.x1 + 1) / 2) * TILE, s = sign(p.x - m) || 1, x = m - s * 38, w = abs(x - e.rx); if (abs(m - p.x) > 104 && x > e.cx0 + 20 && x < e.cx1 - 20 && (!b || w < b[0])) b = [w, x]; } if (b) e.rx = b[1]; e.ry = e.pt - 25; } } else if (k === 'hark') { aimRise(e, F, 106); e.ry = min(p.y - 34, ws - 36); e.noise = 0; }
          else if (k === 'noose') { const m = ((pr.x0 + pr.x1 + 1) / 2) * TILE; e.nx = { x: m, s: e.hx < m ? -1 : 1, hw: ((pr.x1 - pr.x0 + 1) * TILE) / 2, run: 0, sq: 0, ready: 0 }; if (abs(m - e.nx.s * -150 - F.clamp(m - e.nx.s * -150, e.cx0, e.cx1)) > 60) e.nx.s *= -1; }
          else { e.sx = F.clamp(p.x, e.cx0 - 200, e.cx1 + 200); e.sy = min(p.y - 110, ws - 80); }
        }
        break; }
      // ---- the house's guard: up it comes with the gate shut and held before it
      case 'gate': { const q = e.counterArt; if (!q || (q.age >= q.lead && !q.fired && !q.shots.length && !q.cancelled)) { if (q) { e.counterArt = null; e.replyAt = e.t + (e.p2 ? 260 : 340); } rest(e, F, 0); e.cd = min(e.cd, 14); break; }   // (nobody rang on it: under it goes)
        rise(e, F); if (q.blocked === undefined || !q.blocked) { if (q.shots.length) { q.held = q.shots; q.shots = []; } } else if (q.held) { q.lead = max(q.lead, q.age + 38); q.shots = q.held; q.held = null; e.jerk = 6; F.sfx('clang'); F.shake(3); }
        if (q.shots.length && !q.fired && q.age < q.lead - 14) q.shots.forEach((s, i) => { const d = sign(p.x - e.hx) || 1, mx = mouth(e, 0), my = mouth(e, 1), X = p.x - mx, Y = p.y - 28 - my; s.x = mx; s.y = my; if (q.second) { s.vx = (X + (i ? d * 56 : 0)) / 53; s.vy = (Y + 14) / 53 - 27 * GRAV; } else { const a = atan2(Y, X) - (i ? 0.24 * d : 0); s.vx = cos(a) * 3.8; s.vy = sin(a) * 3.8; } });   // it answers nothing but a blow that has rung on it
        look = { x: p.x, y: e.hy + 44 }; up = 2; fins = 1; if (q.shots.length) { look = p; if (q.age > q.lead - 14) jaw = 3; else e.mood = 'bite'; } else e.mood = 'bite';
        if (q.cancelled) { e.state = 'reel'; e.at = 0; F.shake(5); F.sfx('groan'); } break; }
      case 'reel': e.harmless = true; swim(e, e.rx - sign(p.x - e.hx || 1) * 14, min(e.ry + 14, ws - 34), 1.6, 0.12); look = { x: p.x, y: e.hy + 60 }; e.mood = e.at < 8 ? 'hurt' : 'daze'; up = 0; fins = e.at < 14 ? 2 : 1; if (e.at >= 78) rest(e, F, 40); break;
      // ---- the snap: a man in its water near its head
      case 'snapTell': { look = p; jaw = e.at > 6 ? 3 : 1; up = 2; const s = sign(p.x - e.hx || 1);
        swim(e, p.x - s * 70, F.clamp(p.y - 30, ws + 16, e.floor - 24), 3.2, 0.2);
        if (e.at % 3 === 0) bub(e, mouth(e, 0) + F.rnd(-5, 5), mouth(e, 1) + F.rnd(-4, 4)); if (e.at === 2) F.sfx('groan');
        if (!wet(e, p) && e.at < 12) { e.snapCd = 60; rest(e, F, 20); break; }   // he was out again before it turned
        if (e.at >= T2(e, 26)) { e.state = 'snap'; e.at = 0; e.bx = p.x - s * 34; e.by = F.clamp(p.y - 30, ws + 10, e.floor - 24); F.sfx('swingHeavy'); }
        break; }
      case 'snap': swim(e, e.bx, e.by, 9, 1); look = { x: e.bx + (e.bx - e.hx), y: e.by + (e.by - e.hy) }; jaw = e.at < 6 ? 3 : 0; if (e.at >= 6) e.mood = 'bite'; bite = 1;
        if (e.at >= 10) { e.snapCd = 130; F.debris(mouth(e, 0), mouth(e, 1), 3, WATER); rest(e, F, 30); } break;
      // ---- the breach: the water boils over the head, and a ring lies where it will come down; then it comes up in an arc over him
      case 'breachTell': swim(e, e.bx0, under + 8, 6, 0.3); { const o = exitAt(e, F, e.bx0); e.bxs = e.boil ? e.bxs + (o - e.bxs) * 0.25 : o; } if (e.at % 2 === 0) bub(e, e.bxs + F.rnd(-22, 22), ws + F.rnd(2, 30)); up = 0;
        if (abs(e.hx - e.bx0) < 26) { look = { x: e.hx + e.face * 20, y: e.hy - 60, any: 1 }; e.boil = (e.boil || 0) + 1; }
        if (e.at === 1) F.sfx('squelch');
        if (e.ringT === undefined && (abs(e.hx - e.bx0) < 24 || e.at > 40)) {   // the ring shows once the head is under its boil, and always first on water:
          const r0 = ringAt(e, F, e.bx0); if ((e.ringTry || 0) >= 2 || [-14, 0, 14].every((m) => beachAt(e, F, r0.x + m) === null)) e.ringT = e.at;
          else { e.ringTry = (e.ringTry || 0) + 1; aimBreach(e, F); e.at = min(e.at, 16); e.boil = 0; } }   // he has moved since: a new boil
        if (e.ringT !== undefined) { e.ring = ringAt(e, F, e.bx0); e.face = sign(e.ring.x - e.hx) || e.face; }
        if (e.ring && e.at - e.ringT >= T2(e, 32) && e.at >= T2(e, 42)) { e.ringT = undefined; e.ringTry = 0; e.boil = 0;
          e.state = 'breach'; e.at = 0; e.ax0 = e.hx; e.ay0 = e.hy; e.ax1 = e.ring.x; e.beach = e.ring.top !== null; e.ay1 = e.beach ? e.ring.top - 30 : under;
          e.lift = arcLift(e.ax0, e.ay0, e.ax1, e.ay1, p.x, footY(e, F))[0];   // the arc well over a man standing anywhere along it but in the ring
          F.sfx('jump'); e.outd = 0;
        }
        break;
      case 'breach': {
        const T = T2(e, 60), t = min(1, e.at / T), x = e.ax0 + (e.ax1 - e.ax0) * t, y = e.ay0 + (e.ay1 - e.ay0) * t - sin(t * PI) * e.lift;
        e.vx = x - e.hx; e.vy = y - e.hy; e.hx = x; e.hy = y; jaw = t > 0.24 && t < 0.62 ? 3 : t > 0.1 && t < 0.7 ? 1 : 0; e.rail = 0.9; up = t < 0.75 ? 2 : 0.6; fins = t < 0.22 ? 3 : t < 0.7 ? 2 : 1;
        if (!e.outd && e.hy + e.hd[1] * 60 < ws) { e.outd = 1; splash(e, F, e.hx + e.hd[0] * 60, 1); } if (t > 0.04) hitBox(F, e, [e.hx - 30, e.hy - 26, 60, 52], atk);
        if (e.at === round(T * 0.82) && !e.beach) splash(e, F, e.ax1, 1);
        if (t >= 1) {
          if (e.beach) { e.state = 'beached'; e.at = 0; e.btop = e.ring.top; e.bdir = sign(e.ax1 - e.ax0) || e.face; e.ring = null; F.shake(10); F.sfx('thud'); F.sfx('squelch'); F.freeze(4); F.debris(e.hx, e.btop - 2, 8, STONE); e.fx.push({ k: 'spat', x: e.hx, y: e.btop, t: 0 }); }
          else { e.ring = null; if (e.twice && (wet(e, p) || p.state === 'hurt')) e.twice = false;   // the second comes only at a man still up and dry: never under one it knocked in
            if (e.twice) { e.twice = false; e.at = 0; e.state = 'breachTell'; e.bx0 = F.clamp(e.hx, e.cx0 + 10, e.cx1 - 10); e.ringT = undefined;
              if (abs(e.bx0 - p.x) < 72 || !arcLift(e.bx0, under, ringAt(e, F, e.bx0).x, under, p.x, footY(e, F))[1]) aimBreach(e, F); } else { rest(e, F, 46); e.astern = 70; } }   // (where it went in too near him for an arc over him: a fresh boil)
        }
        break; }
      // ---- beached: it lies across the stone, gasping; then the tail comes up over it and slaps it, and it slides back in
      case 'beached': { const B = 190, TT = 56; e.harmless = true; e.vx = e.vy = 0; e.mood = e.at < 6 ? 'hurt' : 'daze'; up = 0; fins = (e.at >> 4) & 1 ? 1 : 3;
        e.hx = e.ax1 + (e.at % 16 < 2 ? e.bdir : 0); e.hy = e.ay1; look = { x: e.hx + e.bdir * 40, y: e.hy + 9 + 9 * sin(e.at * 0.075) };
        if (e.at % 16 === 0) F.debris(e.hx + F.rnd(-24, 24), e.btop - 4, 1, WATER);
        if (e.at === B - TT) { const c = e.ch[NS - 1]; e.tail = [c.x, c.y]; e.want = 0; e.tq = -e.bdir; e.fd = null; e.sx = e.hx; e.sy = e.btop - 82; e.stop = e.btop; splash(e, F, c.x, 0); } if (e.at === B - 11) F.sfx('groan');
        if (e.tail) { hoist(e, 0.14 + (e.at - (B - TT)) * 0.006, e.at >= B - 11); fan = 2; if (e.at % 4 === 0) drip(e, e.tail[0] + F.rnd(-22, 22), e.tail[1] + 20); }
        if (e.at >= B) { e.state = 'beachSlap'; e.at = 0; e.tvy = 2; e.ty0 = e.tail[1]; }
        break; }
      case 'beachSlap': e.harmless = true; e.hx = e.ax1; e.hy = e.ay1; e.vx = e.vy = 0; look = { x: e.hx + e.bdir * 40, y: e.hy + 8 }; e.mood = 'daze'; fan = 2; fins = 1; up = 1; { const end = e.hy - 20, c = fall(e, end); hitBox(F, e, [c[0] - 28, c[1] - 20, 56, 32], round(atk * 1.05));   // (across its own skull; and the whole stone jumps)
        if (e.tail[1] >= end) { F.shake(9); F.sfx('thud'); hitBox(F, e, [e.sx - 44, e.btop - 12, 88, 12], round(atk * 0.8)); e.fx.push({ k: 'spat', x: e.sx - 30, y: e.btop, t: 0 }, { k: 'spat', x: e.sx + 30, y: e.btop, t: 0 }); F.debris(e.sx, e.btop - 2, 4, STONE); e.state = 'slide'; e.at = 0; } }
        break;
      case 'slide': e.harmless = false; if (e.tail) { recoil(e, e.at, 5); e.mood = 'hurt'; e.vx = e.vy = 0; fan = 2; if (!e.tail) e.at = 0; break; } if (e.at <= 1) { e.sld = e.sl === undefined ? e.bdir || e.face : e.face; e.dq = 0; e.ay1 = e.hy; }
        { const q = -e.sld, X = e.sl ?? beachEdge({ ...e, hx: e.ax1 }, q) + q * 38, d = (X - e.hx) * q; look = { x: e.hx + e.sld * lerp(26, 70, max(0, min(1, d / 50))), y: e.hy - lerp(74, 10, max(0, min(1, d / 50))), any: 1 }; e.mood = 'daze';   // dragged back over the stone by the weight behind it, chin up as its neck goes over the edge, and down in the open water beside it, the snout last
          if (!e.dq) { e.vx += q * 0.34; e.vx = F.clamp(e.vx, -4.6, 4.6); e.vy = 0; e.hy = min(e.hy, e.ay1); if (e.at % 5 === 2) { F.debris(e.hx + e.sld * 40, e.ay1 + 20, 2, STONE); F.sfx('hit'); } if (d < 10 || e.at > 46) { e.dq = e.at; splash(e, F, X, 0); } }
          else { if (e.hy > ws - 4) look = { x: e.hx + e.sld * 60, y: e.hy - 6 }; e.vx *= 0.7; e.vy = min(5.4, e.vy + 0.34); if (e.at - e.dq === 14) splash(e, F, e.hx, 0); if (e.hy > ws + 34) { e.face = e.sld; e.sl = undefined; rest(e, F, 24); e.ahead = 54; } } } break;
      // ---- spit, then the bite
      case 'spitTell': { const n = T2(e, 36) - e.at; if (!rise(e, F) || (e.hy > e.ry0 + 22 && e.at < 9)) e.at = min(e.at, 8); e.ry = e.ry0 - (n > 8 ? min(20, e.at * 1.6) : 6); look = n > 8 ? { x: e.hx + (p.x - e.hx || 1), y: e.hy - 120 } : p; jaw = n < 7 ? 3 : e.at > 12 ? 1 : 0; up = e.at > 12 ? 2 : 1; fins = 1; if (e.at === 14) F.sfx('groan');   // the neck folds back on itself and the chin goes up, brimming
        if (e.at >= T2(e, 36)) { e.state = 'spit'; e.at = 0; } break; }
      case 'spit': {
        rise(e, F); look = p; up = 2; fins = 1; const beat = 24, shots = e.p2 ? 4 : 3, b = e.at % beat; jaw = e.at < beat * shots && (b < 7 || b > 15) ? 3 : 2; if (b < 5 && e.at < beat * shots) e.hx -= e.face * (5 - b) * 0.7;   // a beat a blade can keep: one gout to a swing (and it kicks back from each)
        if (b === 1 && e.at < beat * shots) { const mx = mouth(e, 0), my = mouth(e, 1), tx = p.x + (p.vx || 0) * 6, ty = p.y - 20, T = p.y > e.pt + 40 && !inCh(e, p.x) ? 70 : F.clamp(hypot(tx - mx, ty - my) / 3, 32, 44);   // (over the quay's shoulder at a man down by the doors) a high lob: it shows where it will come down
          F.shoot(e, { x: mx, y: my, vx: (tx - mx) / T, vy: (ty - my) / T - 0.5 * GRAV * T, g: GRAV, r: 6, dmg: round(atk * 0.8), life: 200, parry: true, own: true, draw: e.missile, onEnd: (s) => { if (s.y > e.pt - 16) wetMark(e, s.x); else e.fx.push({ k: 'spat', x: s.x, y: s.y + 6, t: 0 }); } }); F.sfx('shot'); }
        if (e.at >= beat * shots + 8) { e.state = 'draw'; e.at = 0; } break; }
      case 'draw': look = p; swim(e, e.hx - e.hd[0] * 24, e.hy - 10, 1.6, 0.3); if (e.at === 4) F.sfx('groan'); up = 2; jaw = e.at > 14 ? 3 : 1; fins = 1;
        if (mine(e, F)) e.at = min(e.at, 1);   // the gouts down first; then it draws back, eyeing the spot where he stands
        if (e.at === 2 && wet(e, p)) { rest(e, F, 30); break; }   // he is down in its water: that is the snap's
        if (e.at === 2) { e.bx = p.x; e.by = min(p.onGround ? p.y : F.floorAt(p.x, p.y, p.y + 120) ?? p.y, ws + 12); e.bs = sign(p.x - e.hx) || 1; }
        if (e.at > 2) look = { x: e.bx + e.bs * 20, y: e.by - 6 };
        if (e.at >= 26) { e.state = 'bite'; e.at = 0; e.bh = [e.hx, e.hy]; F.sfx('swingHeavy'); } break;
      case 'bite': { const k = 1 - (1 - min(1, e.at / 10)) ** 2, x = e.bh[0] + (e.bx - e.bs * 56 - e.bh[0]) * k, y = e.bh[1] + (e.by - 32 - e.bh[1]) * k;   // the jaw lunges to shut on that spot
        e.vx = x - e.hx; e.vy = y - e.hy; e.hx = x; e.hy = y; look = { x: e.bx + e.bs * 20, y: e.by - 6 }; jaw = e.at < 7 ? 3 : 0; if (e.at >= 7) e.mood = 'bite'; up = 0.4; e.fast = 1;
        if (e.at >= 4) hitBox(F, e, [mouth(e, 0) - 16, mouth(e, 1) - 46, 32, 46], round(atk * 1.05));   // the jaw's own reach, riding it in; it ends on the spot
        if (e.at >= 10) { const g = F.floorAt(e.bx, e.by - 10, e.by + 6, false);
          if (g !== null) { e.state = 'stuck'; e.at = 0; e.harmless = true; F.shake(6); F.sfx('thud'); F.debris(e.bx, g - 2, 6, STONE); }   // the iron jaw shut on stone: fast
          else { F.debris(e.bx, e.by - 8, 4, WATER); F.sfx('squelch'); rest(e, F, 24); } }   // on water it only snaps
        break; }
      case 'stuck': e.vx = e.vy = 0; e.mood = e.at % 24 < 12 ? 'bite' : 'hurt'; up = 1; fins = (e.at >> 3) & 1 ? 1 : 3; look = { x: e.bx + e.bs * 20, y: e.by - 6 + 14 * sin(e.at * 0.5) }; if (e.at % 12 === 0) { e.jerk = 4; F.debris(mouth(e, 0), mouth(e, 1), 1, STONE); } if (e.at >= T2(e, 64)) rest(e, F, 50); break;
      // ---- the noose: up one side of his pier, over it, down the other; then it closes on the stone
      case 'nooseTell': { const N = e.nx, st = hoop(e, 0); swim(e, st[0], st[1], 6, 0.3); up = 0; if (e.at % 3 === 0) bub(e, N.x + N.s * 66 + F.rnd(-14, 14), ws + F.rnd(2, 20)); if (e.at === 1) F.sfx('squelch');
        N.ready = max(N.ready, 1); if (abs(e.hx - st[0]) < 14 || e.at > 60) { if (e.at >= T2(e, 26)) { e.state = 'noose'; e.at = 0; N.off = [e.hx - st[0], e.hy - st[1]]; F.sfx('jump'); } } break; }
      case 'noose': { const N = e.nx, V = e.p2 ? 10 : 8.2, HANG = T2(e, 42); if (e.at === 6) splash(e, F, N.x + N.s * 66, 0); up = 2; fins = 1;
        if (!N.done) { N.run += V; const L = N.len = N.len || hoopTop(e) + NECK + LONG * 0.47, q = hoop(e, N.run), z = hoop(e, N.run + 6), f = max(0, 1 - e.at / 14); e.vx = q[0] - e.hx; e.vy = q[1] - e.hy; e.hx = q[0] + N.off[0] * f; e.hy = q[1] + N.off[1] * f; look = { x: e.hx + (z[0] - q[0]) * 20, y: e.hy + (z[1] - q[1]) * 20, any: 1 };
          jaw = N.run > 120 && N.run < 330 ? 2 : 0; if (N.run > L - 200 && !N.in) { N.in = 1; splash(e, F, N.x - N.s * 66, 0); } if (N.run >= L) { N.done = e.at; F.sfx('groan'); } }
        else { const w = e.at - N.done; e.vx = e.vy = 0; if (w >= HANG) { N.sq = min(1, N.sq + (0.06 + max(0, N.sq) * 0.36)); const y = e.pt - lerp(SHELL, 24, N.sq); if (N.sq > 0.3) hitBox(F, e, [N.x - 28, y - 6, 56, 32], round(atk * 1.05)); if (N.sq >= 1) { e.state = 'crush'; e.at = 0; F.shake(10); F.sfx('thud'); F.freeze(3); F.debris(N.x, e.pt - 2, 8, STONE); e.fx.push({ k: 'spat', x: N.x - 26, y: e.pt, t: 0 }, { k: 'spat', x: N.x + 26, y: e.pt, t: 0 }); } }
          else { const d = HANG - w; N.sq = d > 14 ? 0.035 * (1 - cos(w * 0.3)) * min(1, w / 10) : lerp(N.sq, -0.21, 0.2); if (d === 14) F.sfx('groan'); }   // (it breathes; then draws itself up, and comes down)
          const q = hoop(e, N.len - shut(e)); e.hx = q[0]; e.hy = q[1]; }
        break; }
      case 'crush': e.harmless = true; e.vx = e.vy = 0; up = 1; if (e.at >= T2(e, 58)) { e.nx = null; e.astern = 60; rest(e, F, 28); } break;
      // ---- the harking
      case 'harkTell': if (!rise(e, F)) e.at = min(e.at, 6); look = { x: p.x, y: e.hy + 14 }; up = 0; fins = 1; if (e.at > 6) e.mood = 'hark'; if (e.at === 8) F.sfx('tick'); if (e.at >= 26) { e.state = 'hark'; e.at = 0; e.noise = 0; } break;
      case 'hark': { rise(e, F); look = { x: p.x, y: e.hy + 14 + 8 * sin(e.at * 0.06) }; e.mood = 'hark'; up = 0; fins = 1; const loud = abs(p.vx || 0) > 0.6 || !p.onGround || /^(attack|dash|slide|heel|dive|jump|grapple)$/.test(p.state || '');
        if (e.at % 26 === 2) e.fx.push({ k: 'ripple', x: e.hx + e.face * 30, y: ws + 1, t: 0 });
        if (loud && e.at > 14) { e.noise++; if (e.noise % 8 === 1) { e.fx.push({ k: 'heard', x: p.x, y: footY(e, F), t: 0 }); F.sfx('tick'); } }
        if (e.noise > T2(e, 20)) { e.state = 'draw'; e.at = 2; e.bx = p.x; e.by = min(p.onGround ? p.y : F.floorAt(p.x, p.y, p.y + 120) ?? p.y, ws + 12); e.bs = sign(p.x - e.hx) || 1; if (wet(e, p)) rest(e, F, 30); else F.sfx('groan'); break; }
        if (e.at >= T2(e, 96)) { e.state = 'lull'; e.at = 0; const s = sign(p.x - e.hx) || 1, pr = pierAt(e, F); e.layX = pr ? (s > 0 ? pr.x0 * TILE : (pr.x1 + 1) * TILE) - s * 60 : e.hx; e.layY = (pr ? e.pt : ws) - 26; e.bh = [e.hx, e.hy]; F.sfx('squelch'); }
        break; }
      case 'lull': { e.harmless = true; const k = min(1, e.at / 26), q = k * k * (3 - 2 * k), x = e.bh[0] + (e.layX - e.bh[0]) * q, y = e.bh[1] + (e.layY - e.bh[1]) * q; e.vx = x - e.hx; e.vy = y - e.hy; e.hx = x; e.hy = y; look = { x: e.hx + (sign(e.layX - e.bh[0]) || e.face) * 0 + e.face * 40, y: e.hy + 4 }; e.mood = 'doze'; up = 0; fins = 0; if (e.at >= 104) { e.sl = e.hx - e.face * 40; e.state = 'slide'; e.at = 0; F.sfx('groan'); } break; }
      // ---- the tail slap: the fan up over him, then down
      case 'slapTell': case 'slap': {
        const sd = sign(e.sx - e.hx || 1); swim(e, F.clamp(e.sx - sd * 238, e.cx0, e.cx1), ws + 70, 6.4, 0.2); fan = 2; up = 1; const TT = T2(e, 46);
        if (e.state === 'slapTell') { const c = e.ch[NS - 1]; if (!e.tail) { e.tail = [c.x, c.y]; e.want = 0; e.stop = inCh(e, e.sx) && !pierOf(e, e.sx) ? ws : F.floorAt(e.sx, e.pt - 40, e.floor + 40) ?? ws; e.tq = -sd;   // (down by the doors, behind a quay, too)
          e.fd = null; } const k = (0.12 + e.at * 0.004) * (e.at < 30 ? max(0.25, min(1, 1.5 - (e.want || 0) / 40)) : 1), y0 = e.tail[1]; hoist(e, k, e.at >= TT - 11); if (y0 > ws && e.tail[1] <= ws) splash(e, F, e.tail[0], 0);
          if (e.at % 3 === 0) drip(e, e.tail[0] + F.rnd(-26, 26), e.tail[1] + 24); if (e.at === TT - 11) F.sfx('groan');
          if (e.at >= TT) { e.state = 'slap'; e.at = 0; e.tvy = 2; e.ty0 = e.tail[1]; } }
        else { const g = e.stop !== ws ? e.stop : null, end = (g ?? ws + 6) - 10, c = fall(e, end); hitBox(F, e, [c[0] - 28, c[1] - 20, 56, 32], round(atk * 1.05));
          if (e.tail[1] >= end) { F.shake(9); F.sfx('thud'); if (g === null) splash(e, F, e.sx, 1); else { hitBox(F, e, [e.sx - 44, g - 12, 88, 12], round(atk * 0.8)); F.debris(e.sx, g - 2, 4, STONE); e.fx.push({ k: 'spat', x: e.sx - 24, y: g, t: 0 }, { k: 'spat', x: e.sx + 24, y: g, t: 0 }); } e.state = 'slapOut'; e.at = 0; } }
        break; }
      case 'slapOut': swim(e, e.hx + e.hd[0] * 40, ws + 60, 3, 0.1); fan = e.at < 16 ? 2 : 1; recoil(e, e.at, 10); if (e.at >= 24) rest(e, F, 26); break;   // (it lies flat where it fell, starts back, and goes)
      // ---- phase two: it rises and roars, the sluices burst at the ends and the water comes up; the jet
      case 'flood': e.harmless = e.at < 90; if (e.at < 88) rise(e, F); look = { x: e.hx + (sign(p.x - e.hx) || 1) * 60, y: e.hy - (e.at < 66 ? 22 : 0) }; up = 2; fins = 2; jaw = e.at > 14 && e.at < 74 ? 3 : 0; if (e.at % 4 === 0) { for (const x of [e.cx0 - 2, e.cx1 + 2]) F.debris(x + F.rnd(-6, 6), ws - F.rnd(20, 90), 2, WATER); }
        if (e.at % 20 === 0) F.shake(4); if (e.at === 16) F.sfx('roar'); if (e.at === 20) F.sfx('door');
        if (e.at > 20 && e.at <= 80) { e.lq.y0 = e.y00 - (e.at - 20) / 60; e.ws = e.lq.y0 * TILE; if (e.at % 6 === 0) bub(e, F.rnd(e.cx0, e.cx1), e.ws + F.rnd(2, 20)); }
        if (e.at >= 100) rest(e, F, 30); break;
      case 'jetTell': { const n = T2(e, 42) - e.at; if (!rise(e, F) || (e.hy > e.pt - 16 && e.at < 9)) e.at = min(e.at, 8); look = n > 12 ? { x: e.hx + (sign(p.x - e.hx) || 1) * 60, y: e.hy + 12 } : p; jaw = e.at > 5 ? 3 : 1; up = n > 12 ? 0 : 2; fins = n > 12 ? 3 : 1;   // it lays its chin down on the stone, the gate hanging open over the edge, and fills
        if (e.at === 9) { F.sfx('thud'); F.shake(4); F.debris(e.hx + e.face * 38, e.pt - 2, 4, STONE); } if (n === 12) F.sfx('groan'); if (e.at > 9 && e.at % 3 === 0) drip(e, mouth(e, 0) + F.rnd(-46, 2) * e.face, e.pt + F.rnd(4, 26));
        if (n <= 0) { e.state = 'jet'; e.at = 0; const s = sign(p.x - e.hx || 1); e.jx0 = p.x + s * 110; F.sfx('cast'); } break; }
      case 'jet': {
        rise(e, F); jaw = 3; up = 2; fins = 1; e.jerk = 1; const T = 60, t = e.at / T, ax = e.jx0 + (e.hx + sign(p.x - e.hx || 1) * 50 - e.jx0) * t, ay = e.pt - 12; look = { x: ax, y: ay };
        if (e.at % 3 === 0) { const mx = mouth(e, 0), my = mouth(e, 1), d = hypot(ax - mx, ay - my) || 1, sp = 5.5;   // a stream he sees coming along the stone
          F.shoot(e, { x: mx, y: my, vx: ((ax - mx) / d) * sp, vy: ((ay - my) / d) * sp, r: 6, dmg: round(atk * 0.8), life: Math.ceil(d / sp) + 1, jet: true, own: true, k3: e.at % 12 === 0, draw: (c, s, sx, sy) => put(c, e, F, BODY, `jet${(s.t >> 1) & 1}_${idx(s.vx, s.vy, 16)}`, sx, sy, false, null), onEnd: (s) => { if (s.t >= s.life && s.k3 && e.fx.length < 60) wetMark(e, s.x); } }); }
        if (e.at % 9 === 0) F.sfx('shot'); if (e.at >= T) rest(e, F, 60); break; }
    }
    if (!KEEPS.test(e.state)) { e.hx = F.clamp(e.hx + e.vx, e.cx0 - 40, e.cx1 + 40); e.hy = F.clamp(e.hy + e.vy, 4 * TILE, e.floor - 24); }
    turn(e, look);
    if (bite) hitBox(F, e, [e.hx + e.hd[0] * 41 - 40, e.hy + e.hd[1] * 41 - 23, 80, 56], round(atk * bite));
    pose(e, jaw, up, fan, fins);
    chain(e, F); effects(e, F); place(e);
  },

  // the hide turns a blade (a third, a grey figure, no flash) but where its jaw is shut fast on stone, where its belly is over him, or it lies beached
  incoming(e, raw, a) { const k = bared(e); e.grey = !k;
    let m = 1; if (k && a) { const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; for (const t of [a.cls, kind, a.el]) if (t) m *= this.weak.includes(t) ? 1.5 : this.resist.includes(t) ? 0.5 : 1; }
    return max(1, round(raw * (k ? k * max(m, 1) / m : HIDE))); },   // (open, what it resists is not turned: raw holds m, so this undoes only its halving)
  hit(e, dmg, a, F) {
    const low = e.p2 ? 0 : round(e.hpMax / 2) - 1; if (e.hp - dmg < low) e.hp = low + dmg;   // the flood comes before it can be ended
    if (e.state === 'hark' || e.state === 'harkTell') { if (a.cls === 'heavy') { e.state = 'reel'; e.at = 0; F.shake(5); F.sfx('groan'); } else e.noise = (e.noise || 0) + 8; }   // (a heavy blow deafens it; any other it hears)
    if (!e.grey || e.hp - dmg <= 0) { e.grey = false; if (e.state === 'lull' && e.at < 90) e.jerk = 3; return true; }   // (a turned blow that is enough to end it ends it)
    e.grey = false; e.flash = 0; e.hp = max(1, e.hp - dmg);
    if (!a.quiet) { F.number(e.hx, e.box[1] - 8, dmg, '#8f98b5'); F.sfx('step'); F.debris(F.clamp(F.p.x, e.box[0], e.box[0] + e.box[2]), e.box[1] + e.box[3] / 2, 2, e.state === 'gate' ? IRON : SCALE); }
    return false;
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, B = (n, x, y, f) => put(ctx, e, F, BODY, n, x - cx, y - cy, f), H = (n, x, y, f) => put(ctx, e, F, HEAD, n, x - cx, y - cy, f), W = (n, x, y) => put(ctx, e, F, BODY, n, x - cx, y - cy, false, null);   // (W: water and marks, which never flash)
    if (e.state === 'flood' && e.at > 10) for (const x of [e.cx0 + 2, e.cx1 - 2]) { const top = e.pt - 14 - cy, h = e.ws - e.pt + 18;   // the sluices burst: water pours out from under the quays' lips
      for (let k = 0; k < 4; k++) { ctx.fillStyle = WATER[(k + (e.t >> 2)) & 3]; ctx.fillRect(round(x - cx) - 6 + k * 3, round(top), 3, round(h)); } ctx.fillStyle = WATER[3]; for (let k = 0; k < 6; k++) ctx.fillRect(round(x - cx) - 6 + ((k * 5 + e.t) % 12), round(top + ((k * 23 + e.t * 3) % h)), 2, 4); }
    for (const f of e.fx) if (f.k === 'bub') { ctx.fillStyle = f.t & 4 ? WATER[3] : WATER[2]; ctx.fillRect(round(f.x - cx), round(f.y - cy), f.s, f.s); }   // bubbles
    // the far fin, the fluke, then the rings from the tail up, each with its sail behind it, and the head over them
    const C = e.ch, fin = C[FIN], fk = F.clamp(fin.k, 0, 16); H(`pec1_${e.beat}_${fk}`, fin.x, fin.y, fin.f);
    const tailEnd = () => { const a = C[NS - 1], b = C[NS - 3], dx = e.fd ? -e.fd[0] : b.x - a.x, dy = e.fd ? -e.fd[1] : b.y - a.y, l = hypot(dx, dy) || 1, q = heading(dx, dy); B(`fluke_${e.fd && e.ck > 0.55 ? 3 : round(e.fan)}_${q[0]}`, a.x - (dx / l) * 8, a.y - (dy / l) * 8, q[1]); };
    const lies = /^(bite|stuck|beached|beachSlap|lull)$/.test(e.state) || (/^(rouse|gate|reel|spitTell|spit|draw|harkTell|hark|jetTell|jet|flood)$/.test(e.state) && e.hy < e.ws + 6) || (e.state === 'slide' && (!!e.tail || !e.dq)) || (e.state === 'death' && e.dp < 2), over = e.tail && ((/^(beached|beachSlap|slide)$/.test(e.state) && e.tail[1] < e.pt) || (/^slap(Out)?$/.test(e.state) && e.ck > 0.5));   // (the fan comes down on top of whatever it strikes)
    // the piers stand in front of it, cap and all: their painted stone laid back over whatever of it goes behind them (a head reared over the stone, or laid on it, is in front, gate and all)
    const stone = () => { for (const pr of e.piers) layerBit(ctx, G.art, 'tiles', pr.x0 * TILE - 8, e.pt - 2, (pr.x1 - pr.x0 + 1) * TILE + 16, e.floor - e.pt + 2, cx, cy); for (const f of e.fx) if (f.k === 'spat') W('spat_' + min(3, f.t >> 2), f.x, f.y); };
    if (!over) tailEnd();
    for (let i = NS - 1; i >= 0; i--) { const c = C[i];
      if (SAIL[i] >= 0 && c.r < 2) { const u = F.clamp(round(e.ups[min(47, i * 2)]), 0, 2); B(c.r ? `sail${SAIL[i]}_t_${c.k + 4}` : `sail${SAIL[i]}_${u}_${c.k}`, c.x, c.y, c.f); }
      B(`ring${SHAPE[i]}_${c.r}_${c.r === 1 ? c.k + 4 : c.k}`, c.x, c.y, c.f);
      if (HARP[i] !== undefined && !c.r) B(`harp${HARP[i]}_${c.k}`, c.x, c.y, c.f);
      if (i === FIN && !c.r) H(`pec0_${e.beat}_${fk}`, c.x, c.y, c.f); if (i === 2) links(ctx, e, F, 1, cx, cy); }
    const spray = () => { if (e.boil && !e.dying) W('boil_' + min(5, e.boil < 14 ? e.boil >> 2 : 2 + ((e.t >> 2) & 3)), e.bxs, e.ws + 2); for (const f of e.fx) if (f.k === 'crown') W('crown_' + min(7, f.t >> 2), f.x, e.ws + 3); else if (f.k === 'plop') W('plop_' + min(6, f.t / 3.4 | 0), f.x, e.ws + 3); };
    if (e.gate) B('leaf_' + (e.gate.a & 15), e.gate.x, e.gate.y, e.gate.f); if (lies) { spray(); stone(); } const A = headArt(e); if (A) { H(A.K.frames[A.i], e.hx, e.hy, A.f); for (const m of A.K.more[A.i]) H(m, e.hx, e.hy, A.f); } if (!e.torn) links(ctx, e, F, 0, cx, cy); if (!lies) { spray(); stone(); } if (over) tailEnd();
    // where it goes through the face of the water
    for (let i = 0, n = 0; i < NS - 1 && n < 4; i++) { const a = C[i], b = C[i + 1]; if ((a.y < e.ws) === (b.y < e.ws) || !inCh(e, a.x)) continue; const t = (e.ws - a.y) / (b.y - a.y || 1); n++; let x = a.x + (b.x - a.x) * t; const w = i < 9 ? 0 : i < 14 ? 1 : i < 18 ? 2 : 3, pr = pierOf(e, x, 6); if (pr) { const x0 = pr.x0 * TILE - 9, x1 = (pr.x1 + 1) * TILE + 9; if (min(x - x0, x1 - x) > RAD[i]) continue; x = x - x0 < x1 - x ? x0 : x1; } W(`lap${pr ? 3 : w}_${(e.t >> 2) & 3}`, x, e.ws + 1); }   // (behind a pier, it breaks along the stone's edge)
    if (e.wetN > 0 && e.hy < e.ws - 8) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 4000, round(e.ws - cy)); ctx.clip(); W('sheet_' + ((e.t >> 1) & 3), e.hx + e.hd[0] * 20, e.hy + 22); ctx.restore(); }
    for (const f of e.fx) { if (f.k === 'drip') { ctx.fillStyle = WATER[3]; ctx.fillRect(round(f.x - cx), round(f.y - cy), 1, 3); ctx.fillStyle = WATER[2]; ctx.fillRect(round(f.x - cx), round(f.y - cy) + 3, 1, 2); } else if (f.k === 'ripple' || f.k === 'heard') W(f.k + '_' + min(5, f.t / 5 | 0), f.x, f.y); }
    if (e.ring) W((e.ring.top !== null ? 'ring_' : 'foam_') + ((e.t >> 2) & 3), e.ring.x, e.ring.top ?? e.ws);
    if (e.tail && e.stop !== undefined && /^(slap(Tell)?|beached|beachSlap)$/.test(e.state)) W((e.stop !== e.ws ? 'ring_' : 'foam_') + ((e.t >> 2) & 3), e.sx, e.stop + (/^beach/.test(e.state) ? 4 : 0));   // (where the tail will fall: on a phone it is raised out of sight)
    if (e.nx && (e.nx.sq || 0) < 0.2 && e.state !== 'crush') W('noose_' + ((e.t >> 2) & 3), e.nx.x, e.pt);
  },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.tail = null; e.ring = null; e.nx = null; e.boil = 0; e.harmless = true; e.astern = 0; e.fx.length = 0; F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(12); F.sfx('die');
    e.dface = sign(F.p.x - e.hx) || e.face; e.sl = undefined; e.fd = null; if (e.hy > e.ws - 20) splash(e, F, e.hx, 1);
    { let b = null; for (const q of e.piers) for (const s of [1, -1]) { const m = ((q.x0 + q.x1 + 1) / 2) * TILE, x = m - s * 46, w = abs(x - e.hx) + (s === e.dface ? 0 : 34); if (x > e.cx0 + 30 && x < e.cx1 - 30 && (!b || w < b[0])) b = [w, x, s]; } if (b) { e.dx = b[1]; e.dface = b[2]; } else e.dx = e.hx; } e.dp = 0; return true;   // (it will come down across the nearest stone)
  },
  dieThink(e, F) {
    unwedge(F);   // (its last blow may still be carrying him)
    e.dt++; const ws = e.ws, d = e.dt; let up = 2, fins = 2, fan = 1; e.mood = '';
    if (d < 58) { swim(e, e.dx, ws - 100, 3.6, 0.16); e.hx += e.vx; e.hy += e.vy; turn(e, { x: e.hx + e.dface * 30, y: e.hy - (d < 50 ? 26 : 4) }); }
    if (d === 50) { e.torn = true; e.gate = { x: e.hx + e.hd[0] * 16, y: e.hy + 22, vx: e.face * 1.7, vy: -0.8, t: 0, a: 0, f: e.face < 0 }; F.sfx('door'); F.sfx('clang'); F.shake(10); F.spawnFx('burst_big', e.hx + e.face * 20, e.hy + 16); F.debris(e.hx + e.face * 10, e.hy + 14, 8, IRON); }
    // its neck gives: the head comes down across the stone with all its weight, starts up off it once, lies, and then what hangs off it drags it back in
    if (d >= 58) { up = d < 74 ? 1 : 0; fins = d < 70 ? 2 : 0; const lie = e.pt - 24;
      if (e.dp === 0) { e.vx += (e.dx - e.hx) * 0.02 - e.vx * 0.2; e.vy = min(9, max(-1, e.vy) + 0.34); e.hx += e.vx; e.hy += e.vy; turn(e, { x: e.hx + e.dface * 40, y: e.hy + min(30, (d - 58) * 2) }); if (e.hy >= lie) { e.hy = lie; e.dp = 1; e.dq = d; e.vy = -1.9; e.vx = 0; F.shake(13); F.freeze(4); F.sfx('thud'); F.sfx('squelch'); const x = e.hx + e.dface * 46; F.debris(x, e.pt - 2, 9, STONE); e.fx.push({ k: 'spat', x: x - 18, y: e.pt, t: 0 }, { k: 'spat', x: x + 18, y: e.pt, t: 0 }); splash(e, F, e.hx - e.dface * 30, 1); } }
      else if (e.dp === 1) { const n = d - e.dq; e.vy += 0.3; e.hy = min(lie, e.hy + e.vy); if (e.hy >= lie && e.vy > 1) { if (n < 16) { F.shake(4); F.sfx('step'); } e.vy = 0; } e.jerk = n === 30 ? 3 : e.jerk; turn(e, { x: e.hx + e.dface * 40, y: e.hy + 5 + (n > 34 ? -12 : 0) }); if (n > 40) { e.dp = 2; e.dq = d; e.vx = 0; e.vy = 0; F.sfx('groan'); } }
      else { const n = d - e.dq; e.vx = max(-3.4, e.vx - 0.09); if (n > 16) { e.vy = min(2.6, e.vy + 0.13); if (n % 7 === 0) bub(e, e.hx + F.rnd(-26, 26), ws + 4); } e.hx = F.clamp(e.hx + e.vx * e.dface * (n < 34 ? 1 : 0.4), e.cx0 + 20, e.cx1 - 20); const was = e.hy; e.hy = min(e.floor - 20, e.hy + e.vy); if (was <= ws - 6 && e.hy > ws - 6) splash(e, F, e.hx, 1); turn(e, { x: e.hx + e.dface * 40, y: e.hy - min(26, n) }); } }
    if (e.gate) { const g = e.gate; g.t++; if (!g.lie) { g.vy += g.in ? 0.05 : 0.25; if (g.in) g.vy = min(1.5, g.vy); g.x += g.vx; g.y += g.vy; if (g.t % (g.in ? 7 : 3) === 0) g.a++; if (g.y > ws && !g.in) { g.in = true; splash(e, F, g.x, 1); g.vy = 1; g.vx *= 0.3; } if (g.y > e.floor - 14) { g.y = e.floor - 14; g.lie = 1; g.a = 0; F.sfx('thud'); } } }
    // the fluke goes under last
    const dn = e.dp === 2 ? d - e.dq : -1; if (dn === 6) e.tail = [e.ch[NS - 1].x, e.ch[NS - 1].y]; if (e.tail) { fan = dn < 58 ? 1 : 0; const tx = e.dx - e.dface * 150, ty = dn < 54 ? ws - 58 : ws + 74; e.tq = e.dface; e.tail[0] += (tx - e.tail[0]) * 0.08; e.tail[1] += F.clamp((ty - e.tail[1]) * 0.09, -5, 2.6); aimFan(e, dn < 54 ? [-e.dface * 0.3, -1] : [-e.dface * 0.8, -0.6], 0.08); if (dn === 70) splash(e, F, e.tail[0], 0); }
    pose(e, d > 8 && d < 58 ? 3 : 0, up, fan, fins); chain(e, F); effects(e, F); place(e);
    if (dn > 104 || d > 340) F.gone(e);
  },
};

// the whole of it laid out straight behind its head, under the water: before he has seen it
function relay(e, x, y, d) { e.hx = x; e.hy = y; e.vx = d * 2; e.vy = 0; e.hd = [d, 0]; e.face = d; const nx = x - d * NECK; e.ch.forEach((c, i) => { c.x = c.px = nx - d * DIST[i]; c.y = c.py = y; c.s = d; }); e.tr = []; for (let q = LONG + 40; q >= 0; q -= 4) e.tr.push([nx - d * q, y]); for (const K of e.links) for (const c of K) { c.x = c.px = x; c.y = c.py = y; } }
const lerp = (a, b, t) => a + (b - a) * t;
// where a blow bites: its open states; and the belly, while the hoop hangs over him
const bared = (e) => OPEN[e.state] || (e.state === 'noose' && e.nx && e.nx.run > 300 ? 1 : 0);
const put = (ctx, e, F, atlas, name, x, y, flip = false, tint) => { const a = e.atlas; e.atlas = atlas; F.drawFrame(ctx, e, name, round(x), round(y), !!flip, tint); e.atlas = a; };
function rest(e, F, n) { e.state = 'cruise'; e.at = 0; e.harmless = false; e.cd = T2(e, n + F.irnd(0, 40)); 
  // it swims on the way it is facing: the round is taken up where it is, one way about or the other, and is moved to where it is, to drift back under him
  const low = e.hy > (e.ws + e.floor) / 2 ? 1 : -1, d = e.face; e.loopD = low * d > 0 ? -1 : 1; e.loopX = F.clamp(e.hx + d * 40, e.cx0 + 180, e.cx1 - 180); e.loop = atan2(low * 0.7, F.clamp((e.hx - e.loopX) / 174, -0.8, 0.8)); }
// steer the head toward (tx, ty): speed capped at m, turning at rate k
function swim(e, tx, ty, m, k) { const dx = tx - e.hx, dy = ty - e.hy, d = hypot(dx, dy) || 1, v = min(m, d * 0.1); e.vx += ((dx / d) * v - e.vx) * k; e.vy += ((dy / d) * v - e.vy) * k; }
// where the head points: where it is going, or at what it looks at (out of the water it holds its head level-ish)
function turn(e, look) {
  let dx, dy; if (look) { dx = look.x - e.hx; dy = look.y - e.hy; if (!look.any) { const m = abs(dx) * 0.9; if (abs(dy) > m) dy = sign(dy) * m; } if (!dx) dx = e.face * 0.01; }
  else { dx = e.vx; dy = e.vy; if (hypot(dx, dy) < 0.4) return; }
  const d = hypot(dx, dy) || 1; dx /= d; dy /= d; const x = e.hd[0], y = e.hd[1], k = look && look.any ? 0.6 : 0.22;
  if (x * dx + y * dy < -0.5) { const s = x * dy - y * dx >= 0 ? 1 : -1, a = atan2(y, x) + s * 0.24; e.hd[0] = cos(a); e.hd[1] = sin(a); }   // (it comes round, never through itself)
  else { e.hd[0] += (dx - x) * k; e.hd[1] += (dy - y) * k; const n = hypot(e.hd[0], e.hd[1]) || 1; e.hd[0] /= n; e.hd[1] /= n; }
  if (abs(e.hd[0]) > 0.15) e.face = sign(e.hd[0]);
}
const mouth = (e, k) => (k ? e.hy + e.hd[1] * 56 + 14 : e.hx + e.hd[0] * 56);
// the head out of the water off his pier, facing him
function rise(e) { if (abs(e.hx - e.rx) > 40 && e.hy > e.ws - 10) { swim(e, e.rx, e.ws + 50, 4.5, 0.25); return false; } if (e.hy > e.ws && e.vy < -1 && !e.wetN) e.wetN = -1; swim(e, e.rx, e.ry, 4.4, 0.2); return abs(e.hx - e.rx) < 40; }
function aimRise(e, F, d) { const p = F.p, side = e.hx < p.x ? -1 : 1; let x = p.x + side * d; if (x < e.cx0 + 20 || x > e.cx1 - 20) x = p.x - side * d; e.rx = F.clamp(x, e.cx0 + 20, e.cx1 - 20); e.ry = e.ry0 = min(p.y - 60, e.ws - 44); }
// where it will come down: the boil mirrored over where he stands; on stone, the top of it (a pier awash in the flood is water)
function ringAt(e, F, bx) { const m = 2 * F.p.x - bx, x = m < e.cx0 - 88 || m > e.cx1 + 88 ? F.clamp(m, e.cx0 + 8, e.cx1 - 8) : m; return { x, top: beachAt(e, F, x) }; }   // past the quay's far end (he is up on it): in the water at its foot
function beachAt(e, F, x) { const a = F.floorAt(x - 4, e.pt - 30, e.pt + 6, false), b = F.floorAt(x + 4, e.pt - 30, e.pt + 6, false); return a !== null && a === b && a < e.ws - 4 ? a : null; }
const wet = (e, p) => p.x > e.cx0 - 8 && p.x < e.cx1 + 8 && p.y > e.ws + 2;   // in its water (bobbing at the surface too)
const inCh = (e, x) => x > e.cx0 - 8 && x < e.cx1 + 8;
const mine = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.token);
// the pier he stands on (or is over, in the air), or none
function pierAt(e, F) { const x = F.p.x; if (F.p.y > e.pt + 24 || F.p.y < e.pt - 90) return null; return e.piers.find((q) => x > q.x0 * TILE - 14 && x < (q.x1 + 1) * TILE + 14 && q.x0 * TILE - 60 > e.cx0 - 20 && (q.x1 + 1) * TILE + 60 < e.cx1 + 20) || null; }
// the boil a few strides off (as near as 72 px by the quays, so the ring stays a true mirror) on its own side of him, where the ring it sets out with lies on water: a man who stands still is never beached for him
function aimBreach(e, F) {
  const p = F.p, side = e.hx < p.x ? -1 : 1, d0 = F.rnd(120, 150); let best = null;
  for (const open of [1, 0]) for (const sd of [side, -side]) for (let k = 0; k < 34 && best === null; k++) { const d = d0 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 4, x = p.x + sd * d;
    if (d < 72 || (open && d > 190) || x < e.cx0 + 10 || x > e.cx1 - 10) continue; const r = ringAt(e, F, x).x;
    if ([-14, 0, 14].every((m) => beachAt(e, F, r + m) === null) && (!open || !pierOf(e, exitAt(e, F, x), 20)) && arcLift(x, e.ws + 56, r, e.ws + 56, p.x, footY(e, F))[1]) { best = x; break; } }   // (a ring stopped short at a quay's foot, near him and far from the boil, is too steep a fall to clear him)
  e.bx0 = F.clamp(best ?? p.x + side * d0, e.cx0 + 10, e.cx1 - 10);
}
// the pier x is over, with m px to spare either side
const pierOf = (e, x, m = 0) => e.piers.find((q) => x > q.x0 * TILE - m && x < (q.x1 + 1) * TILE + m);
// where its snout will break the water if it leaps from bx: there the boil lies, and there the splash stands
// (its way is run through once, head and all, as the breach will run it)
function exitAt(e, F, bx) { const r = ringAt(e, F, bx), y0 = e.ws + 64, y1 = r.top !== null ? r.top - 30 : e.ws + 56, L = arcLift(bx, y0, r.x, y1, F.p.x, footY(e, F))[0], T = T2(e, 60), d = sign(r.x - bx) || 1; let hx = 0.316 * d, hy = -0.949, x = bx, y = y0;
  for (let i = 1; i < T / 2; i++) { const t = i / T, X = bx + (r.x - bx) * t, Y = y0 + (y1 - y0) * t - sin(t * PI) * L, dx = X - x, dy = Y - y, l = hypot(dx, dy) || 1; x = X; y = Y; if (y + hy * 60 < e.ws) return x + hx * 60; hx += (dx / l - hx) * 0.22; hy += (dy / l - hy) * 0.22; const n = hypot(hx, hy) || 1; hx /= n; hy /= n; } return bx; }
// the tail for a blow: brought up beside the place it means to strike, its fan laid back like the flat of a hand; at the last it draws it higher still
const FANR = 34, off = (e) => e.sx + e.tq * FANR, LEAN = 80;   // (LEAN: how far behind the back of its head its tail is raised, before it is brought down on it)
function hoist(e, k, cock) { const T = e.tail, lx = (cock ? e.tq * 10 : 0) + (e.state === 'beached' ? e.tq * LEAN : 0), ly = cock ? -22 : 0, q = cock ? 0.24 : k; T[0] += (off(e) + lx - T[0]) * q; T[1] += (e.sy + ly - T[1]) * q; const w = cock ? [e.tq * 0.62, -0.78] : [e.tq * -0.3, -0.95]; e.ck = 0; aimFan(e, w, T[1] < e.ws ? 0.16 : 0.05); }
function aimFan(e, w, k) { if (!e.fd) { const a = e.ch[NS - 1], b = e.ch[NS - 3], dx = a.x - b.x, dy = a.y - b.y, l = hypot(dx, dy) || 1; e.fd = [dx / l, dy / l]; } const f = e.fd; f[0] += (w[0] - f[0]) * k; f[1] += (w[1] - f[1]) * k; const l = hypot(f[0], f[1]) || 1; f[0] /= l; f[1] /= l; }
// ... and down: over it comes, and lands flat. Gives where the middle of the fan is
function fall(e, end) { const T = e.tail; e.tvy = min(13, e.tvy + 1.6); T[1] = min(end, T[1] + e.tvy); T[0] += (off(e) - T[0]) * 0.3; const k = max(0, min(1, (T[1] - e.ty0) / (end - e.ty0))), a = (-38 + 128 * k) * (PI / 180); e.ck = k; e.fd = [-e.tq * sin(a), -cos(a)]; return [T[0] + e.fd[0] * FANR, T[1] + e.fd[1] * FANR]; }
function recoil(e, at, hold) { const T = e.tail; if (!T) return; if (at < hold) { T[1] += at === 1 ? -3 : at === 3 ? 3 : 0; return; } T[0] += e.tq * 2.4; T[1] -= at < hold + 6 ? 3 : -1; e.ck = max(0, e.ck - 0.12); aimFan(e, [-e.tq * 0.2, -1], 0.14); if (at >= hold + 11) { e.tail = null; e.fd = null; } }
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

// ---------------------------------------------------------------- the body
// a smooth line through the points Q: [[x, y, how far along] ...]
function line(Q) { const S = [], cr = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3), n = Q.length - 1; let L = 0, lx, ly;
  for (let i = 0; i < n; i++) for (let j = i ? 1 : 0; j <= 7; j++) { const u = j / 7, a = Q[max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[min(n, i + 2)], x = cr(a[0], b[0], c[0], d[0], u), y = cr(a[1], b[1], c[1], d[1], u); if (S.length) L += hypot(x - lx, y - ly); S.push([x, y, L]); lx = x; ly = y; } return S; }
// the point d along such a line (past its end: straight on)
function along(S, d, o = [0, 0], from = 1) { let i = from; const n = S.length - 1; while (i < n && S[i][2] < d) i++; const a = S[i - 1], b = S[i], l = b[2] - a[2] || 1, u = max(0, d - a[2]) / l; o[0] = a[0] + (b[0] - a[0]) * u; o[1] = a[1] + (b[1] - a[1]) * u; o[2] = i; return o; }
// the hoop of its noose round the pier at N.x, as it lies from the side it comes up (N.s) to the other; N.sq: how far it has closed
function hoopLine(e) { const N = e.nx, s = N.s, t = N.sq || 0, top = e.pt - lerp(SHELL, 24, t), sh = e.pt - lerp(SHELL - 26, 11, t), sx = lerp(42, 37, t), w = e.ws, c = 66 - t * 6, k = N.sq + '|' + w; if (N.lk === k) return N.ln; N.lk = k;
  return (N.ln = line([[c + 110, w + 58], [c + 34, w + 58], [c + 6, w + 34], [c, lerp(w - 20, e.pt + 30, t)], [sx, sh], [0, top], [-sx, sh], [-c, lerp(w - 20, e.pt + 30, t)], [-c - 6, w + 34], [-c - 34, w + 58], [-c - 110, w + 60], [-c - 220, w + 56]].map(([x, y]) => [N.x + s * x, y]))); }
const hoop = (e, d) => along(hoopLine(e), d), hoopTop = (e) => hoopLine(e)[35][2];   // (its top is its sixth point, and there are seven steps to a point)
const shut = (e) => { const S = hoopLine(e), T = S[S.length - 1][2], N = e.nx; N.all ??= T; return (N.all - T) / 2; };   // how far the body has run down either side as it closed
// the line its state lays down for the rings to lie along, from the back of the skull; and how strongly they are drawn to it
function guide(e, nx, ny) {
  const st = e.state === 'slide' && e.sl !== undefined && !e.dq ? 'lull' : e.state, b = -e.face, ws = e.ws, sway = sin(e.t * 0.045) * 5, room = (d) => (d > 0 ? e.cx1 - e.hx : e.hx - e.cx0), out = (d, n) => e.hx + d * min(n, max(40, room(d) + 10));
  if (/^(gate|reel|spitTell|spit|draw|bite|stuck|harkTell|hark|lull|jetTell|jet|flood)$/.test(st) || (st === 'death' && e.dt < 58)) { if (e.hy > ws + 6) return null;
    const hi = ws - ny, bk = 26 + min(30, hi * 0.3), d = room(b) > 200 ? b : -b, hx = nx + e.hd[0] * -16, hy = ny + e.hd[1] * -16, tuck = st === 'spitTell' ? min(1, max(0, e.at - 4) / 10) * 26 : 0;
    return [line([[nx, ny], [hx, hy], [nx + b * (bk + tuck * 0.5) + sway * 0.4, ny + hi * 0.26], [nx + b * (bk + 10 - tuck * 1.2) + sway, ny + hi * 0.62], [nx + b * (bk - 2 - tuck) + sway * 0.6, ws + 14], [nx + b * (bk - 8) + d * 24, ws + 50], [out(d, 140), ws + 64], [out(d, 260), ws + 54 + sway], [out(d, 420), ws + 60]]), st === 'bite' ? 0.5 : 0.2]; }
  if ((st === 'cruise' && e.ahead > 0) || (st === 'slide' && !e.tail && e.dq)) { const q = -(e.sld || e.face); return [line([[nx, ny], [nx + q * 56, lerp(ny, ws + 52, 0.7)], [out(q, 170), ws + 56], [out(q, 300), ws + 52 + sway], [out(q, 460), ws + 58]]), 0.13]; }   // (drawn straight, in after its head)
  if (st === 'death' && e.dp < 2) { const q = -e.dface, y = max(ny, e.pt - 22); return [line([[nx, ny], [nx + q * 24, lerp(ny, y, 0.6) + 2], [nx + q * 44, min(ws + 10, ny + 40)], [nx + q * 66, ws + 40], [nx + q * 120, ws + 64 + sway], [nx + q * 230, ws + 56], [nx + q * 380, ws + 60]]), 0.14]; }
  if (/^(beached|beachSlap|slide)$/.test(st) && e.btop !== undefined && e.sl === undefined && !(st === 'slide' && !e.tail && e.dq)) { const q = -e.bdir, ed = e.btop - 22, edge = q * max(q * beachEdge(e, q), q * nx + 22), T = e.tail;   // (its neck never doubles back over the stone)
    // (its tail comes up out of the water behind it, as far off as the length of it lets it, and arches over: never up behind its own neck)
    if (T) { const D = DIST[NS - 1], ck = e.ck || 0, way = (f) => line([[nx, ny], [nx + q * 24, ed - 4], [nx + q * 40, ws + 2], [lerp(nx + q * 40, f, 0.2), ws + 40], [lerp(nx + q * 40, f, 0.5), ws + 54], [lerp(nx + q * 40, f, 0.8), ws + 40], [f, ws + 2], [lerp(f, T[0], 0.3), lerp(ws, T[1], 0.55)], [T[0] + q * 21, T[1] + lerp(26, -10, ck)], [T[0], T[1]]]); let lo = 108, hi = 220, S = null;
      for (let n = 0; n < 7; n++) { const f = (lo + hi) / 2; S = way(nx + q * f); if (S[S.length - 1][2] > D) hi = f; else lo = f; } return [S, 0.6]; }
    return [line([[nx, ny], [nx + q * 26, ed - 6], [edge + q * 18, ed + 4], [edge + q * 42, ws + 22], [edge + q * 78, ws + 52], [edge + q * 170, ws + 60 + sway], [edge + q * 300, ws + 54]]), 0.2]; }
  // the tail raised over him: it stands up out of the water on the head's side of him and hooks over, its back arched just so high that the whole length of it is taken up (so as the fan comes down the arch stays)
  if (/^slap(Tell|Out)?$/.test(st) && e.tail) { const T = e.tail, q = e.tq, ck = e.ck || 0, D = DIST[NS - 1], way = (A) => line([[nx, ny], [nx - q * 30, ws + 62], [lerp(nx, T[0] + q * 100, 0.62), ws + 60], [T[0] + q * 104, ws + 12], [T[0] + q * 98, lerp(ws, A, 0.55)], [T[0] + q * 64, A], [T[0] + q * 25, lerp(T[1] + 15, min(T[1] - 6, (T[1] * 2 + A) / 3), ck)], [T[0], T[1]]]); let lo = T[1] - 120, hi = ws - 10, S = null;
    for (let n = 0; n < 7; n++) { const A = (lo + hi) / 2; S = way(A); if (S[S.length - 1][2] > D) lo = A; else hi = A; } return [S, 0.65]; }
  return null;
}
function beachEdge(e, q) { const x = e.hx, p = e.piers.find((k) => x > k.x0 * TILE - 30 && x < (k.x1 + 1) * TILE + 30); return p ? (q < 0 ? p.x0 * TILE : (p.x1 + 1) * TILE) : x < e.cx0 + 60 ? e.cx0 - 8 : x > e.cx1 - 60 ? e.cx1 + 8 : x + q * 30; }
// no two rings ever fold on each other: each may lie so far (radians) off the line of the one before it and no farther, the hoops of the neck least, the thin end most. Laid down from the head; if its
// tail is held up somewhere, from there back and from the head again, and what is still wanting is shared along its hind half. The channel is shallower than the beast can turn in, so where nothing holds
// it to the plane of the picture it turns in depth, away from the eye and back (z), and what is seen is its rings drawing close and showing their backs
const BEND = Array.from({ length: NS }, (_, i) => 0.36 + 0.13 * (i / NS)), D3 = { x: 0, y: 0, z: 0, on: false };
function stiff(C, i, j, g, m, bed, deep) { const a = C[i], c = C[j], P = D3; let x = c.x - a.x, y = c.y - a.y, z = c.z - a.z; { const l = hypot(x, y, z) || 1; x /= l; y /= l; z /= l; }
  if (P.on) { const t = x * P.x + y * P.y + z * P.z, cm = cos(m); if (t < cm) { let u = x - P.x * t, v = y - P.y * t, w = z - P.z * t; if (deep && t < 0.7) { v *= 0.4; w -= (0.7 - t) * 0.7; } const k = u * P.x + v * P.y + w * P.z; u -= k * P.x; v -= k * P.y; w -= k * P.z; const n = hypot(u, v, w); if (n < 1e-3) { u = 0; v = 0; w = -1; } else { u /= n; v /= n; w /= n; } const q = sin(m); x = P.x * cm + u * q; y = P.y * cm + v * q; z = P.z * cm + w * q; } }
  const lo = bed - RAD[j] * 0.8; if (a.y + y * g > lo) { const h = max(-1, min(1, (lo - a.y) / g)), k = sqrt(1 - h * h) / (hypot(x, z) || 1); x = hypot(x, z) ? x * k : k; z *= k; y = h; }   // (and it lies along the bed, never through it)
  c.x = a.x + x * g; c.y = a.y + y * g; c.z = a.z + z * g; P.x = x; P.y = y; P.z = z; P.on = true; }
function spine(e, C, nx, ny, bed, limp) { const n = NS - 1, T = e.tail, give = e.state === 'crush' ? 1.45 : /^beach/.test(e.state) ? 1.2 : 1, fore = () => { C[0].x = nx; C[0].y = ny; C[0].z = 0; D3.x = -e.hd[0]; D3.y = -e.hd[1]; D3.z = 0; D3.on = true; for (let i = 1; i <= n; i++) stiff(C, i - 1, i, GAP[i - 1], i === 1 ? 0.5 : BEND[i] * give, bed, limp); };
  if (T) for (let k = 0; k < 9; k++) { fore(); C[n].x = T[0]; C[n].y = T[1]; C[n].z = 0; D3.on = false; for (let i = n; i > 0; i--) stiff(C, i, i - 1, GAP[i - 1], BEND[i] * give, bed, false); }
  fore(); if (T) { const dx = T[0] - C[n].x, dy = T[1] - C[n].y; e.want = hypot(dx, dy); for (let i = 8; i <= n; i++) { const u = (i - 7) / (n - 7), q = u * u * (3 - 2 * u); C[i].x += dx * q; C[i].y += dy * q; } } }
function chain(e, F) {
  const C = e.ch, nx = e.hx - e.hd[0] * NECK, ny = e.hy - e.hd[1] * NECK, ws = e.ws, R = e.tr, o = [0, 0, 1];
  if (e.astern > 0) e.astern--; const N = e.nx, G = N && /^(noose|crush)$/.test(e.state) ? null : guide(e, nx, ny), hang = N && !G && (N.done || e.state === 'crush');
  if (G) e.laid = true; else if (e.laid) { e.laid = false; R.length = 0; for (let i = NS - 1; i > 0; i--) R.push([C[i].x, C[i].y]); R.push([nx, ny]); }   // (off its line: the way it follows from here is how it lies, never the way its head came before)
  { const l = R[R.length - 1]; if (hypot(nx - l[0], ny - l[1]) > 1.6) { R.push([nx, ny]); if (R.length > 520) R.splice(0, 120); } }
  // each keeps its own speed: heavy in the air, slowed and borne up in the water, and there it swims: a wave runs down it from the head
  const sp = min(1, hypot(e.vx, e.vy) / 2.4), wv = e.dying ? 0 : (0.16 + sp * 0.34) * (G ? 0.35 : 1), limp = !G && !hang && !/^(breach|noose)$/.test(e.state);   // (limp: nothing holds up what of it is out of the water, and it comes down like the weight it is)
  for (let i = 1; i < NS; i++) { const c = C[i], q = C[i - 1], w = c.y > ws + 4, dx = q.x - c.x, dy = q.y - c.y, l = hypot(dx, dy) || 1, dr = w ? 0.9 : limp ? 0.86 : 0.975, a = w ? sin(e.t * 0.13 - i * 0.62) * wv * min(1, i / 5) : 0, vx = (c.x - c.px) * dr, vy = (c.y - c.py) * dr;
    c.px = c.x; c.py = c.y; c.z = (c.z || 0) * (limp ? 0.98 : 0.82); c.x += vx - (dy / l) * a; c.y += vy + (dx / l) * a + (w ? (e.state === 'death' && e.dp > 1 ? 0.03 : (ws + 58 - c.y) * 0.0012) : 0.2); if (limp && c.y < ws + 14) c.y += min(7, (ws + 22 - c.y) * 0.16); }
  C[0].px = C[0].x; C[0].py = C[0].y; C[0].z = 0; C[0].x = nx; C[0].y = ny;
  // drawn to the line laid for them; in a breach, and as it swims, to the way the head has come
  if (G) { const [S, k] = G, L = S[S.length - 1][2], z = e.tail ? min(1.06, max(0.8, L / DIST[NS - 1])) : 1; for (let i = 1; i < NS; i++) { along(S, DIST[i] * z, o, o[2]); const c = C[i], kk = k * (1 - i * 0.012); if (!e.tail && o[1] > ws + 24) o[1] += 9 * sin(e.t * 0.1 - i * 0.6); c.x += (o[0] - c.x) * kk; c.y += (o[1] - c.y) * kk; } }
  else if (hang) { const S = hoopLine(e), L = N.len, cut = shut(e); for (let i = 1; i < NS; i++) { along(S, max(0, L - NECK - DIST[i] - cut), o); const c = C[i]; c.x += (o[0] - c.x) * 0.55; c.y += (o[1] - c.y) * 0.55; } }
  else { const k = e.state === 'death' ? 0 : e.state === 'breach' || e.state === 'noose' ? 0.8 : e.astern > 0 ? 0.6 : 0.1; let j = R.length - 1, d = 0, x = nx, y = ny; for (let i = 1; i < NS; i++) { while (j > 0) { const s = hypot(R[j][0] - x, R[j][1] - y); if (d + s >= DIST[i]) break; d += s; x = R[j][0]; y = R[j][1]; j--; } const s = hypot(R[j][0] - x, R[j][1] - y) || 1, u = min(1, (DIST[i] - d) / s), wq = k > 0.2 ? 0 : 21 * min(1, i / 6) * (0.45 + 0.55 * sp) * sin(e.t * 0.115 - i * 0.62), lx = (R[j][0] - x) / s, ly = (R[j][1] - y) / s, tx = x + (R[j][0] - x) * u - ly * wq, ty = y + (R[j][1] - y) * u + lx * wq, c = C[i], q = k > 0 && k < 0.2 ? (c.y < ws ? 0 : 0.3) : k; c.x += (tx - c.x) * q; c.y += (ty - c.y) * q; } }   // (swimming at its ease, what of it is out of the water falls back in)
  // never farther or nearer than their gap; never bent past what the plates can bend; and not through the bed or a quay
  const free = !(e.state === 'breach' || (e.state === 'noose' && !hang)); for (let n = 0; n < 7; n++) {
    if (e.tail) { const c = C[NS - 1]; c.x = e.tail[0]; c.y = e.tail[1]; }
    { const c = C[1]; c.x += (nx - e.hd[0] * GAP[0] - c.x) * 0.3; c.y += (ny - e.hd[1] * GAP[0] - c.y) * 0.3; }
    for (let i = 1; i < NS; i++) { const a = C[i - 1], b = C[i], dx = b.x - a.x, dy = b.y - a.y, l = hypot(dx, dy, b.z - a.z) || 1, k = (l - GAP[i - 1]) / l, wa = i === 1 ? 0 : 0.42, wb = i === NS - 1 && e.tail ? 0 : 1 - wa; a.x += dx * k * wa; a.y += dy * k * wa; b.x -= dx * k * wb; b.y -= dy * k * wb; } }
  spine(e, C, nx, ny, free ? e.floor : 1e9, limp);
  // which way each lies, and which side of it is to the eye: a ring that has to turn over comes round by its back
  for (let i = 0; i < NS; i++) { const c = C[i], a = i ? C[i - 1] : null, b = C[min(NS - 1, i + 1)], dx = (a ? a.x : e.hx) - b.x, dy = (a ? a.y : e.hy) - b.y, l = hypot(dx, dy) || 1, end = l < GAP[i] * 0.7 && limp, t = end ? sign(c.s) || 1 : abs(dx / l) > 0.24 ? sign(dx) : sign(c.s) || 1; c.s += F.clamp(t - c.s, -0.16, 0.16); let r = abs(c.s) > 0.62 ? 0 : abs(c.s) > 0.22 ? 1 : 2;
    const A = (atan2(dx, dy) * 180) / PI; let f = c.s < 0, m = f ? -A : A; if (m < -140) m += 360; let k = c.k; if (abs(m / 11.25 - k) > 0.68 || c.f !== f) k = round(m / 11.25);
    if (r === 2) { f = A < 0; k = round(abs(A) / 11.25); if (k > 5 && k < 11) r = 0; } if (r === 1 && ((k > 5 && k < 11) || k < -4 || k > 20)) r = 0; if (!r && (k < 0 || k > 16)) { if (k >= -4 && k <= 20) r = 1; else { f = A < 0; k = round(abs(A) / 11.25); c.s = f ? -1 : 1; } }
    c.k = k; c.f = f; c.r = r; }
  // its chains: one from the lip of the gate, one from the shackle on its neck
  const H = headArt(e), sgn = H && H.f ? -1 : 1, at = (key) => { const q = H && H.K[key] && H.K[key][H.i]; return q ? [e.hx + q[0] * sgn, e.hy + q[1]] : [e.hx, e.hy]; }, c2 = C[2], n2 = C[3], ux = c2.x - n2.x, uy = c2.y - n2.y, ul = hypot(ux, uy) || 1, sd = c2.f ? 1 : -1;
  [at('lugA'), [c2.x - (ux / ul) * 6 + (uy / ul) * sd * RAD[2], c2.y - (uy / ul) * 6 - (ux / ul) * sd * RAD[2]]].forEach((q, n) => { const K = e.links[n]; for (let i = 0; i < K.length; i++) { const c = K[i], w = c.y > ws ? 0.86 : 0.985, vx = (c.x - c.px) * w, vy = (c.y - c.py) * w; c.px = c.x; c.py = c.y; c.x += vx; c.y += vy + (c.y > ws ? 0.12 : 0.34); }
    if (hypot(K[0].x - q[0], K[0].y - q[1]) > 60) for (const c of K) { c.x = c.px = q[0]; c.y = c.py = q[1]; } for (let t = 0; t < 5; t++) { K[0].x = q[0]; K[0].y = q[1]; for (let i = 1; i < K.length; i++) { const a = K[i - 1], b = K[i], dx = b.x - a.x, dy = b.y - a.y, l = hypot(dx, dy) || 1, k = (l - 9) / l, wa = i === 1 ? 0 : 0.5; a.x += dx * k * wa; a.y += dy * k * wa; b.x -= dx * k * (1 - wa); b.y -= dy * k * (1 - wa); } } });
}
function links(ctx, e, F, n, cx, cy) { const K = e.links[n]; for (let i = K.length - 1; i > 0; i--) { const a = K[i - 1], b = K[i]; put(ctx, e, F, BODY, `link${i & 1}_${(round((atan2(b.x - a.x, b.y - a.y) / PI) * 16) + 32) & 15}`, (a.x + b.x) / 2 - cx, (a.y + b.y) / 2 - cy); } }
// a heading as one of the seventeen pictures (0 down ... 16 up) and whether it is mirrored
const heading = (dx, dy) => { const a = (atan2(dx, dy) * 180) / PI; return [min(16, round(abs(a) / 11.25)), a < 0]; };
// ---------------------------------------------------------------- the head's own play: the gate by degrees, the crest in a wave from the skull back, the fins
function pose(e, jaw, up, fan, fins) {
  if (jaw > e.jw) { if (e.t & 1 || e.jw < 1) e.jw++; } else if (jaw < e.jw) e.jw = jaw === 0 && e.jw > 1 ? 0 : e.jw - 1; e.jaw = jaw;
  e.up += (up - e.up) * 0.2; e.ups.unshift(e.up + (up > 1.5 ? sin(e.t * 0.5) * 0.3 : 0)); e.ups.length = 48; e.fan += (fan - e.fan) * 0.25;
  const w = e.t * 0.09, sc = e.ch[FIN].y > e.ws ? [1, 3, 1, 0][floor(w) & 3] : [1, 1, 3, 1][floor(w * 0.6) & 3], want = fins < 0 ? sc : fins; if (want !== e.beat && (e.beat === undefined || e.t - (e.beatT || 0) > 3)) { const o = e.beat ?? 1; e.beat = (o === 2 && want === 3) || (o === 3 && want === 2) || (o === 0 && want > 1) || (want === 0 && o > 1) ? 1 : want; e.beatT = e.t; }   // (never from up to down but through the middle)
  e.look = e.torn ? (e.dt < 74 ? 'torn0' : e.dt < 100 ? 'torn1' : 'torn2') : e.mood === 'bite' ? 'bite' : e.mood === 'hurt' ? 'hurt' : e.mood === 'daze' ? ((e.t >> 4) & 1 ? 'daze1' : 'daze0') : e.mood === 'hark' ? ((e.t >> 4) % 3 ? 'hark1' : 'hark0') : e.mood === 'doze' ? 'doze' : e.jw ? 'open' + e.jw : (e.t >> 5) & 1 ? 'shut1' : 'shut0';
  if (e.wetN === -1) e.wetN = 34; else if (e.wetN > 0) e.wetN--; if (e.jerk > 0) e.jerk--;
}
function headArt(e) { const A = ART.atlases[HEAD], Q = A && A.kinds && A.kinds.aqueduct; if (!Q) return null; const q = heading(e.hd[0], e.hd[1]); let k = q[0], f = q[1]; if (abs(e.hd[0]) < 0.16) f = e.face < 0;
  if (e.hk !== undefined && abs(k - e.hk) === 1 && abs((atan2(abs(e.hd[0]), e.hd[1]) * 180) / PI / 11.25 - e.hk) < 0.66) k = e.hk; e.hk = k;
  let K = Q[e.look] || Q.shut0, i = k - (K.from || 0); if (i < 0 || i >= K.frames.length) { if (/^(daze|doze|hark)/.test(e.look)) i = max(0, min(K.frames.length - 1, i)); else { K = Q[e.torn ? 'torn0' : e.look === 'hurt' ? 'open1' : 'shut0']; i = k; } } return { K, i, f }; }
function place(e) { e.x = e.hx; e.y = e.hy + 30; const b = e.box; if (e.nx && (e.state === 'crush' || (e.state === 'noose' && e.nx.run > 300))) { const y = e.pt - lerp(SHELL, 24, e.nx.sq); e.x = e.nx.x; b[0] = e.nx.x - 42; b[1] = y - 26; b[2] = 84; b[3] = 60; return; } b[0] = e.hx + e.hd[0] * 18 - 40; b[1] = e.hy + e.hd[1] * 10 - 30; b[2] = 80; b[3] = 60; }
const bub = (e, x, y) => { if (e.fx.length < 70) e.fx.push({ k: 'bub', x, y, t: 0, s: 2 + ((x * 7) & 1) }); }, drip = (e, x, y) => { if (e.fx.length < 70) e.fx.push({ k: 'drip', x, y, vy: 1, t: 0 }); };
function splash(e, F, x, big) { if (!inCh(e, x)) return; F.sfx('squelch'); e.fx.push({ k: big ? 'crown' : 'plop', x, t: 0 }); for (let i = 0; i < 6; i++) bub(e, x + F.rnd(-20, 20), e.ws + F.rnd(4, 14)); }
// where water of its throwing comes down: spray on the stone, a small crown on the water
const wetMark = (e, x) => e.fx.push(e.piers.some((q) => x > q.x0 * TILE - 4 && x < (q.x1 + 1) * TILE + 4) || !inCh(e, x) ? { k: 'spat', x, y: e.pt, t: 2 } : { k: 'plop', x, t: 3 });
const LIFE = { crown: 32, plop: 24, spat: 16, ripple: 30, heard: 30 };
function effects(e) { let dead = false; for (const f of e.fx) { f.t++; if (f.k === 'bub') { f.y -= 0.8; if (f.y < e.ws - 2 || f.t > 60) f.dead = dead = true; } else if (f.k === 'drip') { f.vy += 0.24; f.y += f.vy; if (f.y > (inCh(e, f.x) ? e.ws : e.pt) || f.t > 70) f.dead = dead = true; } else if (f.t >= LIFE[f.k]) f.dead = dead = true; } if (dead) e.fx = e.fx.filter((f) => !f.dead); }
