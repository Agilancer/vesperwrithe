// The boss of the Conservatory: MOTHER NETTLE, the castle's old head gardener, who kept its flowers from wilting until she had grown into her own bed.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/conservatory.mjs -> boss_conservatory (herself) and
// boss_conservatory_arms (her arms, her shears, the vine and all that grows).
//
// She stands rooted in the middle of the glasshouse and never leaves it: a crinoline of briar canes with a great bud asleep in it, a corset of bark, a long
// ash-wood face under a ragged straw hat. One arm ends in the garden shears, the other holds three hundred px of vine in a coil.
//   THE VINE      she bowls the coil along the floor like a hoop and the vine is laid as it rolls: jump the coil. The vine then lies slack a while.
//   THE TREAD     come down on the slack vine out of a jump and it is pinned under his boots: she is dragged down over her bed, her skirts are drawn
//                 apart, and the bud in them stands bare, at the height of his blade. Three blows of his own, or his feet off the vine, and she tears it free.
//                 (Risen, she reaches over to cut her own vine by his feet: leap off it as the shears open over him.)
//   THE SNIP      she leans back, the shears level and wide, chattering; then they shut at the height of a standing man's head: crouch, or be further off
//   THE DIG       the shears overhead, points down; she drives them into her bed and levers, and roots break out of the floor in a line toward him: step off
//                 the ground that heaves
//   THE SOWING    her hand goes to her pouch and flings a cast of burrs, each on its mark; what lands sprouts a seedling in a straw hat that comes at him
//   THE RUNNER    she whistles, and a root comes when it is called: a hump that hunts him under the floor. Where it catches him it stops, swells and breaks
//                 out. Lead it home: if it breaks out by her skirts it is her own bed it tears up; they fly up over her and the bud stands bare
// At half its life her hat goes, and what was under it opens: a rose, blown, her face the heart of it. The brambles come in from the walls, she runs the
// vine and the snip together, and she learns
//   THE SCENT     she draws a great breath: petals stream to her and he is drawn after them, on to her thorns. Her rose is soft while she breathes in. Then
//                 the pollen takes her, and she sneezes: down on his heels he keeps his ground, standing he is blown back toward the brambles
// Bark: but for the bud a blow bites a tenth (a grey number, a chip, no flash). Hold her to that and she lasts; the fight is the vine and the root.
// Her guard (the house's: src/bosses/responses.js) is her skirts, drawn up over herself like a bud, the hat on top.
//
// HOW SHE IS HUNG TOGETHER: every part of her pose is a number on a spring (`aim` sets where it goes and how hard, `settle` moves it); her hat, her skirts, her hair and
// her leaves follow on springs of their own; an arm is two lengths of cane that never change (`arm`); the vine is a rope (`vine`). She does not flip: she turns
// (`tf`, 1 to -1), her head first, her arms crossing before her.
import { WEAPONS } from '../arms.js';
import { ART } from '../assets.js';
const BODY = 'boss_conservatory', ARMS = 'boss_conservatory_arms', { abs, sign, min, max, round, floor, hypot, sin, cos, sqrt, atan2, PI } = Math, TAU = PI * 2;
const WAIST = 86, UP = 42, FO = 40, SEG = 6, N = 51, COIL = 13;          // her waist over the floor; the bones of an arm; the vine's joints, how many, and its coil
const BARK = 1 / 10, OPEN = 1.75, SOFT = 0.35, TEARS = 3;                   // what a blow bites: on bark, on the bud, on the rose or on her bent back; blows of his own on the bud before she is free
const DMG = { vine: 0.78, snip: 0.8, root: 0.8, seed: 0.76, burst: 0.8, cut: 0.8, thorn: 0.5, sprout: 0.55 };   // her blows, as shares of her attack
const STRAIN = [150, 126], SLACK = [46, 38], OFF = 8, TREAD = [30, 300]; // ticks: held at most, the vine slack, his feet off it; where along the floor it can be trodden
const HEAVE = 40, SPILT = 130, BREATH = 104, RUN = [2.5, 3];             // the earth heaving before a root; how long her skirts are up; her breath; how fast the runner goes
const WEAK = ['fire', 'slash'], RESIST = ['earth', 'thrust'], BEDS = [[0.07, 0.35], [0.65, 0.93]];   // (the bramble beds, in shares of the room)
const CHIPS = ['#35212a', '#4a2f31', '#63433a', '#2c6a36'], LEAFY = ['#1a4a32', '#2c6a36', '#4e8c3c'], EARTH = ['#241720', '#35212a', '#4a2f31', '#63433a'], GOLD = '#ffd84a', PALE = '#fff7d6', RED = '#ff5a4a';
const REST = { lean: 0, nod: 4, look: 1, jaw: 0, nx: -45, ny: -54, na: 0, fx: 60, fy: -100, sa: 150, op: 9, sink: 0 };
const frameOf = (at, n) => { const A = ART.atlases[at]; return A && A.frames ? A.frames[n] : null; }, NONE = {}, ptsOf = (at, n) => { const A = ART.atlases[at]; return (A && A.pts && A.pts[n]) || NONE; };
const T2 = (e, n) => round(n * (e.p2 ? 0.86 : 1)), ease = (t) => t * t * (3 - 2 * t), clamp = (v, a, b) => max(a, min(b, v)), way = (dx, dy, n) => ((round((atan2(dx, dy) * n) / TAU) % n) + n) % n;
const own = (a) => !a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile && a.cls !== 'throw' && a.cls !== 'shoot';   // his own swung blade
const guarded = (e) => { const q = e.counterArt; return !!(q && !q.fired && !q.cancelled); }, aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.sprout && (s.token || !s.stuck));
const bared = (e) => e.state === 'strain' || e.state === 'spilt', soft = (e) => (e.state === 'breath' && e.at > 10) || e.state === 'dig';
const strike = (F, e, b, dmg) => { const l = e.liveCycle; e.liveCycle = true; const h = F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); e.liveCycle = l; return h; };   // a blow against any box in the world

export default {
  area: 'conservatory', id: 'conservatory', name: 'Mother Nettle', remains: true,
  hp: 350, atk: 13, def: 2, xp: 420, gold: [70, 130], w: 26, h: 112, touch: 0, armour: true, weak: WEAK, resist: RESIST, pages: [ARMS],

  // ---- the glasshouse: potting galleries climbing both walls of the dome in a stagger, a jump apart; a gallery each side
  // reaching in towards her bed, with a grapple ring above its end to swing over her and over the thorns; the bed itself
  // in the middle
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    const a = Math.round(W * 0.06), b = Math.round(W * 0.18);
    for (let i = 1; i <= 8 && F0 - 4 * i >= 8; i++) L(i % 2 ? a : b, 6, F0 - 4 * i);   // the climb up the glass
    const c = Math.round(W * 0.31); L(c, 5, F0 - 10);                                  // the galleries reaching in
    const g = Math.round(W * 0.4), up = F0 - 17; A.ring(g, up); A.ring(W - 1 - g, up);   // the rings, over the bed's edge
  },

  init(e, F) {
    const G = F.G, r = G.room; F.need(ARMS); e.x = e.cx = round((r.w * F.TILE) / 2); e.floor = e.y; e.face = F.p.x < e.x ? -1 : 1; e.state = 'idle'; e.at = 0; e.cd = 70; e.bag = []; e.last = []; e.marks = []; e.spikes = []; e.fx = []; e.run = null; e.bramble = 0; e.combo = false;
    e.v = { ...REST }; e.g = { ...REST }; e.d = {}; for (const k in REST) e.d[k] = 0; e.k = 0.1;
    e.tu = e.hu = e.face; e.tf = e.hf = e.face; e.sw = e.swv = 0; e.hat = 0; e.hatv = 0; e.air = 0; e.airv = 0; e.fl = 0; e.part = 0; e.bloom = -1; e.shell = 0; e.rose = 0; e.pend = 0; e.pendv = 0; e.wait = 0; e.crook = 0;
    e.rope = Array.from({ length: N }, () => ({ x: e.cx, y: e.floor - 40, px: e.cx, py: e.floor - 40 })); e.wound = N; e.vine = null; e.box = [e.x - 26, e.y - 132, 52, 112]; e.pside = 0; e.pAir = false; e.tears = 0; e.pins = 0; e.blink = 0; e.hats = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.state = 'death'; e.dt = 999; e.noBar = e.harmless = true; e.p2 = e.bare = true; e.rose = -1; e.slump = 4; Object.assign(e.v, LAID); Object.assign(e.g, LAID); e.stuck = { x: e.cx + 86 * e.face, y: e.floor - 53 }; e.rope = null; e.anim = 'death'; return; }
    settle(e, F);
  },

  // BARK: a tenth of a blow, but for the bud when it is bare (and a third while her rose is soft or her back is bent over her digging)
  incoming(e, raw, a) {
    if (!raw || e.remains) return 0;
    const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; let m = 1;
    for (const t of [a.cls, kind, a.el]) if (t) m *= WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1;
    const want = m >= 2 ? 1.4 : m > 1 ? 1.25 : m < 1 ? 0.75 : 1;   // the narrow spread (the core gave it m)
    return max(1, round(raw * (want / m) * (bared(e) ? (own(a) ? OPEN : 0.5) : soft(e) ? SOFT : BARK)));
  },
  hit(e, dmg, a, F) {
    if (e.remains) return false; const d = F.p.face || 1;
    if (bared(e)) { if (own(a)) { e.tears++; e.d.lean += 5 * d * e.face; e.d.nod -= 5; e.hatv -= 2.4; petals(e, F, 2, 0); } return true; }   // the bud: it bites deep (incoming)
    if (e.hp <= dmg) return true;
    if (soft(e)) { e.d.lean += 2 * d * e.face; e.hatv -= 1.2; return true; }
    e.flash = 0; e.hp -= dmg; e.chips = (e.chips || 0) + 1; e.swv += 0.25 * d;   // bark: a grey number where the blade met her, a chip of it, no flash
    if (!a.quiet) { const b = e.box, hx = clamp(F.p.x + d * 20, b[0] + 6, b[0] + b[2] - 6), hy = clamp(F.p.y - 40, b[1] + 10, b[1] + b[3] - 4); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, CHIPS); }
    return false;
  },

  think(e, F) {
    const p = F.p, G = F.G, dx = p.x - e.cx, ad = abs(dx), atk = F.st(e).atk, ph = e.p2 ? 1 : 0; e.x = e.cx; e.y = e.floor; e.box[0] = e.x - 26; e.box[1] = e.y - 132; e.anim = e.state === 'idle' ? 'idle' : e.state;
    for (const m of e.marks) m.t++; e.marks = e.marks.filter((m) => m.t < m.n);
    tickSpikes(e, F, atk); tickBramble(e, F, atk); tickRun(e, F, atk); shove(e, F); unwedge(e, F);
    const landed = p.onGround && e.pAir; e.pAir = !p.onGround;
    // the slack vine, whatever else she is about: come down on it and it is pinned
    if (e.vine && e.vine.st === 'slack') { const v = e.vine; if (landed && onVine(e, p)) pin(e, F); else if (--v.n <= 0) { v.st = 'in'; if (e.state === 'slack') to(e, 'back'); } }
    if (e.p2 && e.state !== 'roar') e.bare = true;
    if (!e.p2 && e.hp <= e.hpMax / 2 && /^(idle|back)$/.test(e.state)) { e.p2 = true; e.phase = 2; e.vine && (e.vine.st = 'in'); e.run = null; e.bag = []; e.counterArt && (e.counterArt.cancelled = e.counterArt.age || 1); to(e, 'roar'); F.sfx('groan'); }
    const aimAt = (o, k) => { Object.assign(e.g, REST, e.p2 ? { nod: 8 } : null, o); e.k = k; };
    switch (e.state) {
      case 'idle': {
        const b = sin(e.t * 0.05), s = e.t % 210; aimAt({ lean: b * 2, ny: REST.ny + b * 1.6, fy: REST.fy - b * 2, nod: REST.nod + (e.p2 ? 4 : 0) + b * 1.5, op: s > 150 && s < 186 ? ((s >> 2) & 1 ? 2 : 22) : 9 }, 0.08); if (s > 150 && s < 186 && s % 8 === 4 && ad < 420) F.sfx('tick');   // (she tries the shears on the air)
        if (guarded(e)) { e.cd = max(e.cd, 24); aimAt({ sink: 30, lean: 0, nod: 26, nx: -18, ny: -40, fx: 26, fy: -50, sa: 176, op: 2 }, 0.14); break; }
        face(e, dx); if (abs(e.tu) < 1) break;
        if (e.run) { e.g.nod = 26; e.g.look = 1; if (!(e.p2 && ad < 170 && e.cd <= 0)) { if (--e.cd < -400) e.run = null; break; } }
        if (e.cd <= 1 && aloft(e, F) && ++e.wait < 300) { e.cd = 1; break; }
        if (--e.cd > 0) break; e.wait = 0; choose(e, F, dx, ad); break;
      }
      // ---- the vine: she winds back like a bowler, and bowls the coil along the floor
      case 'vineTell': { const T = T2(e, 40), q = min(1, e.at / (T - 12)); aimAt({ lean: -20 * ease(q), nod: -12, sink: 8 * q, nx: -40 - 40 * ease(q), ny: -58 - 34 * ease(q), fx: 72, fy: -88, sa: 112, op: 9 }, 0.16); if (e.at === 6) F.sfx('creak'); if (e.at === T - 14) { F.sfx('tell'); F.telegraph(e, 'glint', 14, { hold: false, tip: [-78, -74] }); }
        if (e.at >= T) { to(e, 'vine'); F.sfx('swingHeavy'); } break; }
      case 'vine': { const t = e.at; aimAt(t < 4 ? { lean: 24, nod: 4, sink: 10, nx: -20, ny: -38, fx: 60, fy: -96, sa: 140 } : { lean: 26, nod: 2, sink: 10, nx: 54, ny: -56, na: 80, fx: 62, fy: -112, sa: 158 }, t < 4 ? 0.4 : 0.34);
        if (t === 5) { e.vine = { st: 'out', dir: e.face, f: 0, n: 0, h: false }; e.wound = 0; F.shake(2); F.sfx('stab'); }
        const v = e.vine; if (v && v.st === 'out') { const f0 = v.f; v.f += 21; const R = rad(v.f), x0 = e.cx + v.dir * (v.f < 40 ? 22 : 40 + f0 - R), x1 = e.cx + v.dir * (40 + v.f + R); strike(F, e, [min(x0, x1), e.floor - 2 * R - 2, abs(x1 - x0), 2 * R + 2], round(atk * DMG.vine)); if (t % 3 === 0) F.debris(e.cx + v.dir * (40 + v.f), e.floor - 2, 1, EARTH);
          if (v.f >= (N - 1) * SEG - 40) { v.st = 'slack'; v.n = SLACK[ph]; F.sfx('step'); F.spawnFx('dust', x1, e.floor, { front: true }); to(e, 'slack'); } }
        break; }
      case 'slack': aimAt({ lean: 22, nod: 6, sink: 8, nx: 54, ny: -54, na: 60, fx: 64, fy: -108, sa: 156 }, 0.12); if (e.combo && e.at === 12) { e.combo = false; to(e, 'snipTell'); e.quick = true; } break;
      // ---- pinned: she is dragged down over her bed, her skirts drawn apart, the bud bare
      case 'strain': /* she hauls, and is hauled: a tug of war with his boots */ strain(e, F, atk, landed); break;
      case 'torn': aimAt({ lean: e.at < 14 ? -22 : 6 * sin(e.at * 0.4), nod: e.at < 14 ? -18 : 12, jaw: e.at < 24 ? 1 : 0.3, nx: -54, ny: -92, na: 150, fx: 76, fy: -118, sa: 138, op: 22 }, 0.2); if (e.at >= 44) to(e, 'back'); break;
      // ---- the snip
      case 'snipTell': { const T = e.quick ? 30 : T2(e, 42), c = e.at > 8 && e.at < T - 8; aimAt({ lean: -18, nod: 8, look: 1, nx: e.quick && e.vine ? 34 : -50, ny: -58, na: 20, fx: 36, fy: -60, sa: 91, op: c ? ((e.at >> 2) & 1 ? 32 : 18) : 34 }, 0.18); if (c && e.at % 8 === 0) F.sfx('tick');
        if (e.at === T - 14) { F.sfx('tell'); F.telegraph(e, 'glint', 14, { hold: false, tip: [96, -58] }); } if (e.at >= T) { to(e, 'snip'); F.sfx('swingHeavy'); } break; }
      case 'snip': { const t = e.at; aimAt({ lean: 36, nod: 10, jaw: 0.5, nx: -62, ny: -84, na: 220, fx: 88, fy: -50, sa: 90, op: t < 5 ? 15 : 1 }, t < 9 ? 0.46 : 0.2); if (t === 6) { F.sfx('clang'); F.shake(3); }
        if (t >= 4 && t <= 8) { const x1 = e.cx + e.face * (e.v.fx + 72), x0 = e.cx + e.face * 24; strike(F, e, [min(x0, x1), e.floor - 60, abs(x1 - x0), 20], round(atk * DMG.snip)); } if (t >= 26) to(e, 'back'); break; }
      // ---- the dig: the shears driven into her own bed
      case 'digTell': { const T = T2(e, 34); aimAt({ lean: -14, nod: -10, jaw: 0.4, nx: 26, ny: -150, na: 60, fx: 46, fy: -152, sa: e.at < 8 ? 100 : 4, op: 2 }, 0.17); if (e.at === 8) F.sfx('creak'); if (e.at >= T) { to(e, 'dig'); F.sfx('swingHeavy'); } break; }
      case 'dig': { const t = e.at, w = t > 8 ? sin((t - 8) * 0.24) : 0; aimAt({ lean: 34 + w * 5, nod: 26, sink: 10, nx: 42 + w * 3, ny: -80 + w * 3, na: 20, fx: 58 + w * 11, fy: -64, sa: 2, op: 2 }, t < 6 ? 0.42 : 0.2); if (t >= 6) { const x = clamp(e.v.fx - 60, -26, 26); e.v.fx = 60 + x; e.v.fy += (9 - sqrt(73 * 73 - x * x) - e.v.fy) * 0.12; e.g.fy = e.v.fy; e.g.sa = e.v.sa = (atan2(-x, 9 - e.v.fy) * 180) / PI; e.d.fy = e.d.sa = 0; }
        if (t === 6) { F.shake(7); F.sfx('slam'); F.debris(e.cx + e.face * 60, e.floor - 6, 8, EARTH); spikeLine(e, F); } if (t > 8 && t % 13 === 0) { F.sfx('grind'); F.debris(e.cx + e.face * 60, e.floor - 6, 3, EARTH); } if (t >= HEAVE + 46) to(e, 'back'); break; }
      // ---- the sowing
      case 'sowTell': { const T = T2(e, 32), c = e.at >= T - 16; aimAt(c ? { lean: -16, nod: 4, sink: 4, nx: -70, ny: -170, na: 200, fx: 62, fy: -56, sa: 74, op: 1 } : { lean: 14, nod: 26, nx: 36, ny: -64 + ((e.at >> 2) & 1) * 2, na: 10, fx: 64, fy: -58, sa: 74, op: 1 }, c ? 0.24 : 0.18); if (!c && e.at % 7 === 4) F.sfx('rattle'); if (e.at === T - 14) { F.sfx('tell'); F.telegraph(e, 'glint', 14, { hold: false, tip: [-70, -172] }); } if (e.at >= T) { to(e, 'sow'); F.sfx('swing'); } break; }
      case 'sow': aimAt({ lean: e.at < 5 ? 0 : 20, nod: 0, jaw: 0.4, nx: e.at < 5 ? 4 : 66, ny: e.at < 5 ? -206 : -118, na: e.at < 5 ? 170 : 100, fx: 62, fy: -56, sa: 74, op: 1 }, e.at < 5 ? 0.5 : 0.36); if (e.at === 8) { seeds(e, F, e.p2 ? 5 : 3, atk); F.sfx('cast'); } if (e.at >= 34) to(e, 'back'); break;
      // ---- the runner: two fingers in her mouth
      case 'runTell': aimAt({ lean: 6, nod: -4, look: 2, jaw: 0.4, nx: 18, ny: -134, na: 150, fx: 70, fy: -88, sa: 118 }, 0.17); if (e.at === 14 || e.at === 22) F.sfx('squeal'); if (e.at === 24) { e.run = { x: e.cx + sign(dx || 1) * 58, v: sign(dx || 1) * 0.6, t: 0, st: 'go', again: e.p2 ? 1 : 0 }; F.debris(e.run.x, e.floor - 3, 6, EARTH); F.sfx('rise'); F.shake(3); } if (e.at >= 40) { to(e, 'back'); e.after = e.p2 ? 50 : 0; } break;
      // her own bed torn up under her: her skirts fly up, and the bud stands bare
      case 'spilt': { const t = e.at; aimAt(t < 12 ? { lean: -20, nod: -18, jaw: 1, sink: -8, nx: -60, ny: -140, na: 170, fx: 56, fy: -142, sa: 175, op: 30 } : { lean: 26 + 5 * sin(t * 0.3), nod: 26, jaw: 0.5, sink: 8, nx: -58 + 6 * sin(t * 0.34), ny: -58, na: -30, fx: 84, fy: -84 + 6 * cos(t * 0.3), sa: 74, op: 26 }, t < 12 ? 0.34 : 0.12); if (t >= SPILT || (e.tears >= TEARS + 1)) { to(e, 'torn'); e.replyAt = e.t + 120; } break; }
      // ---- half its life: the hat goes
      case 'roar': roar(e, F); break;
      // ---- the scent
      case 'breathTell': aimAt({ lean: 6, nod: 26, nx: -20, ny: -90, na: 160, fx: 20, fy: -84, sa: 168, op: 2 }, 0.14); e.rose = 0.5; if (e.at >= 26) { to(e, 'breath'); F.sfx('gasp'); F.sfx('groan'); } break;
      case 'breath': { const t = e.at, s = sign(e.cx - p.x); aimAt({ lean: -18 - 4 * sin(t * 0.1), nod: -18, look: 2, jaw: 0.5, nx: -72, ny: -122 + 4 * sin(t * 0.16), na: 235, fx: 62, fy: -136, sa: 160, op: 24 }, 0.1); e.rose = 1;
        if (!p.dead && t > 12 && t < BREATH && ad > 34) { const f = 1.25 * min(1, (t - 12) / 20) * (p.state === 'crouch' ? 0.45 : 1); if (p.onGround) F.nudge(p, s * f); else if (!F.wallAt(p.x + s * f, p.y, 6, 40)) p.x += s * f; }
        if (t > 12 && ad < 50 && p.y > e.floor - 60) strike(F, e, [e.cx - 50, e.floor - 60, 100, 60], Math.ceil(atk * DMG.thorn)); if (t % 3 === 0 && t < BREATH - 6) { const a = F.rnd(0, TAU), r = F.rnd(150, 330); e.fx.push({ k: 'in', x: e.cx + cos(a) * r, y: e.floor - 60 - abs(sin(a)) * r * 0.5, t: 0, h: F.irnd(0, 7), b: F.irnd(0, 1) }); }
        if (t % 22 === 0) F.sfx('swing'); if (t >= BREATH) { to(e, 'sneeze'); F.sfx('gasp'); } break; }
      case 'sneeze': { const t = e.at; aimAt(t < 18 ? { lean: -24, nod: -18, jaw: t > 8 ? 0.8 : 0.2, look: 2, nx: -30, ny: -100, na: 170, fx: 50, fy: -80, sa: 14, op: 1 } : { lean: 40, nod: 26, jaw: 1, sink: 6, nx: -58, ny: -96, na: 230, fx: 54, fy: -76, sa: 8, op: 1 }, t < 18 ? 0.2 : 0.44); e.rose = t < 18 ? 0.5 : 1;
        if (t === 1) e.marks.push({ x: e.cx, y: e.floor, t: 0, n: 22, gust: true }); if (t === 20) { F.shake(8); F.sfx('raspberry'); F.sfx('shot'); petals(e, F, 18, 5); e.gust = 26; } if (e.gust > 0) { e.gust--; const low = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') || p.state === 'slide', s = sign(dx) || 1, f = 6.4 * (e.gust / 26); if (!p.dead && !low && ad < 330 && p.y > e.floor - 150) { if (p.onGround) F.nudge(p, s * f); else if (!F.wallAt(p.x + s * f, p.y, 6, 40)) p.x += s * f; } }
        if (t >= 52) { e.gust = 0; to(e, 'back'); } break; }
      case 'back': aimAt({}, 0.11); if (e.vine && e.vine.st === 'slack') e.vine.st = 'in'; if (e.at >= 26) { to(e, 'idle'); e.cd = (e.p2 ? F.irnd(20, 40) : F.irnd(38, 62)) + (e.after || 0); e.after = 0; } break;
    }
    settle(e, F); loose(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, X = round(e.cx - cx), fl = round(e.floor - cy); e.scy = fl; if (!frameOf(BODY, 'bed_0') || !frameOf(ARMS, 'knot_0')) return;
    if (!e.remains) brambles(ctx, e, F, cx, cy);
    figure(ctx, e, F, X, fl, cx, cy);
    for (const s of e.spikes) put(ctx, e, F, ARMS, `spike${s.v}_${s.t < HEAVE - 12 ? 0 : s.t < HEAVE ? 1 : s.t < HEAVE + 3 ? 2 : s.t < HEAVE + 6 ? 3 : s.t < HEAVE + 32 ? 4 : 5}`, s.x - cx, s.y - cy + 1, s.flip, null);
    if (e.run) runner(ctx, e, F, cx, cy); if (e.gust > 0) pollen(ctx, e, cx, cy);
    if (e.hats) put(ctx, e, F, BODY, e.hats.rest ? 'hatr' : 'hatf_' + (((round(e.hats.a) % 16) + 16) % 16), e.hats.x - cx, e.hats.y - cy, e.hats.f < 0, null);
    for (const f of e.fx) if (f.k === 'in' || f.k === 'fall') put(ctx, e, F, ARMS, f.leaf ? 'leaf_' + f.h : `petal${f.b}0_${f.h}`, f.x - cx, f.y - cy, false, null);
    if (!e.dying && !e.remains) for (const m of e.marks) mark(ctx, e, m, cx, cy);
  },

  die(e, F) { e.state = 'death'; e.dt = 0; e.vine = e.vine && { ...e.vine, st: 'limp' }; e.wound = 0; e.limp = true; e.spikes.length = 0; e.run = null; e.marks.length = 0; e.part = 0; e.gust = 0; if (e.counterArt) e.counterArt = null; for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; F.shake(10); F.sfx('groan'); return true; },
  // her death: she shudders, and the petals come off her one by one; the shears slip out of her and stand in the bed; the canes give, a hoop at a time, and let
  // her down; and out of the middle of them, when it is quiet, comes the rose she had the keeping of: a white one
  dieThink(e, F) {
    const d = ++e.dt; e.at = d; e.x = e.cx; e.y = e.floor; e.anim = 'death'; const q = clamp((d - 30) / 120, 0, 1);
    if (d < 30) { Object.assign(e.g, REST, { lean: 12 * sin(d * 0.7), nod: -18, jaw: 1, nx: -58, ny: -128, na: 170, fx: 58, fy: -132, sa: 170, op: 24 }); e.k = 0.2; } else { Object.assign(e.g, LAID, { lean: LAID.lean * ease(q), nod: 4 + 42 * ease(q), sink: LAID.sink * ease(q), jaw: d < 60 ? 0.5 : 0 }); e.k = 0.06; }
    if (d < 16 && d % 4 === 0) F.shake(6); if (e.bramble > 0) e.bramble = max(0, e.bramble - 0.012); if (!e.bare) { e.p2 = true; fling(e, F); }
    if (d > 10 && d < 130 && d % 4 === 0) { petals(e, F, 1, 0); if (d % 12 === 0) petals(e, F, 1, 0, true); } e.rose = d < 60 ? 1 : d < 96 ? 0.6 : d < 124 ? 0.2 : -1;
    if (d === 58) { const w = e.wr; e.stuck = { x: w[0], y: w[1], vy: -5.4, a: e.v.sa }; F.sfx('creak'); }
    const S = e.stuck; if (S && S.vy !== undefined && !S.in) { S.vy = min(9, S.vy + 0.36); S.a += (0 - S.a) * 0.12; S.x += (e.cx + 86 * e.face - S.x) * 0.14; S.y += S.vy; if (S.vy > 0 && S.y >= e.floor - 53) { S.y = e.floor - 53; S.in = true; S.a = 0; F.sfx('stab'); F.shake(4); F.debris(S.x, e.floor - 4, 7, EARTH); } }
    for (const [i, t] of [[1, 74], [2, 98], [3, 118], [4, 136]]) if (d === t) { e.slump = i; F.shake(4 + i); F.sfx(i === 4 ? 'slam' : 'creak'); F.sfx('crack'); F.debris(e.cx + F.rnd(-40, 40), e.floor - 60 + i * 8, 5, CHIPS); if (i === 4) for (const o of [-60, 0, 60]) F.spawnFx('dust', e.cx + o, e.floor, { front: true }); }
    settle(e, F); loose(e, F); if (d === 190) F.sfx('orbChime'); if (d > 250 && !e.fx.length && (!e.hats || e.hats.rest)) { e.remains = true; e.st = 'remains'; e.noBar = e.harmless = true; e.dt = 999; }
  },
};
const LAID = { lean: 58, nod: 46, look: 1, jaw: 0, nx: 22, ny: -14, na: 40, fx: 46, fy: -12, sa: 0, op: 2, sink: 62 };   // as she is left

// ------------------------------------------------------------------------------------------------ what she chooses
function to(e, s) { e.state = s; e.at = 0; if (s !== 'snipTell') e.quick = false; if (s !== 'breath' && s !== 'breathTell' && s !== 'sneeze') e.rose = e.p2 ? 1 : 0; }
function face(e, dx) { if (abs(dx) > 18 && abs(e.tu) >= 1) e.face = dx < 0 ? -1 : 1; }
function choose(e, F, dx, ad) {
  const p = F.p, high = p.onGround ? p.y < e.floor - 24 : p.y < e.floor - 96; let k;   // (on a ledge, a gallery, a ring)
  if (e.force) { k = e.force; e.force = null; }
  else if (e.run) k = 'snip';
  else if (high) k = 'sow';
  else { if (!e.bag.length) e.bag = (e.p2 ? ['combo', 'snip', 'run', 'vine', 'breath', 'dig', 'combo', 'sow', 'vine'] : ['vine', 'vine', 'snip', 'dig', 'vine', 'run', 'sow', 'snip']).sort(() => F.rnd() - 0.5); k = e.bag.shift(); if (k === e.last[0] && k !== 'vine' && e.bag.length) { e.bag.push(k); k = e.bag.shift(); } }
  if (k === 'snip' && ad > 175) k = 'vine'; if (/^(vine|combo|breath)$/.test(k) && ad >= 300) k = e.last[0] === 'run' ? 'dig' : 'run';   // past the reach of what she holds
  e.last.unshift(k); e.last.length = 2; e.combo = k === 'combo'; to(e, k === 'combo' ? 'vineTell' : k + 'Tell');
}
// ------------------------------------------------------------------------------------------------ the tread
const onVine = (e, p) => { const v = e.vine, d = (p.x - e.cx) * (v ? v.dir : 0); return !!v && p.onGround && !p.dead && abs(p.y - e.floor) < 4 && d >= TREAD[0] && d <= TREAD[1]; };
function pin(e, F) { const p = F.p; e.vine.st = 'pinned'; to(e, 'strain'); e.face = e.vine.dir; e.combo = false; e.tears = 0; e.off = 0; e.pins++; e.cutAt = e.p2 ? 78 : 0; e.cutX = 0; F.freeze(4); F.shake(5); F.sfx('thud'); F.sfx('groan'); F.spawnFx('dust', p.x, e.floor, { front: true }); F.debris(p.x, e.floor - 2, 5, LEAFY); }
function strain(e, F, atk) {
  const p = F.p, v = e.vine, t = e.at, tug = t > 14 && t % 30 < 14 ? 1 : 0, c = e.cutAt && t >= e.cutAt, ct = t - e.cutAt; if (onVine(e, p)) e.off = 0; else e.off++;
  Object.assign(e.g, REST, tug ? { lean: -20, nod: -18, jaw: 0.9, sink: 2, nx: 44, ny: -84, na: 74, fx: 40, fy: -132, sa: 176, op: 10 } : { lean: 34, nod: 26, jaw: 0.4, sink: 10, nx: 64, ny: -58, na: 66, fx: 82, fy: -112, sa: 140, op: 24 }); e.k = tug ? 0.17 : 0.15; if (t % 30 === 0 && t) { F.sfx('creak'); F.debris(e.cx + v.dir * 30, e.floor - 70, 2, LEAFY); }
  if (c) {   // she reaches over to cut herself loose, by his feet
    if (!ct) { e.cutX = clamp((p.x - e.cx) * v.dir, 58, 96); F.rune(e.cx + v.dir * e.cutX, e.floor - 1, 30, { w: 44 }); F.sfx('tell'); } const x = e.cutX;
    if (ct < 30) Object.assign(e.g, { lean: 30, fx: x + 8, fy: -132, sa: ct < 10 ? 60 : 4, op: ct < 14 ? 1 : 30 }), e.k = 0.2; else Object.assign(e.g, { lean: 42, fx: x, fy: -72, sa: 2, op: ct < 34 ? 20 : 1 }), e.k = 0.44;
    if (ct >= 32 && ct < 37) strike(F, e, [e.wr[0] - 17, e.floor - 46, 34, 46], round(atk * DMG.cut)); if (ct === 34) { F.sfx('clang'); F.shake(4); F.debris(e.cx + v.dir * e.cutX, e.floor - 3, 6, LEAFY); } if (ct >= 44) { free(e, F); return; }
  }
  if (e.tears >= TEARS || (e.off > OFF && !(c && ct < 44)) || t >= STRAIN[e.p2 ? 1 : 0]) free(e, F);
}
function free(e, F) { e.vine.st = 'in'; e.vine.fast = true; e.d.lean = -7; e.hatv -= 5; to(e, 'torn'); e.replyAt = e.t + 120; F.sfx('squelch'); F.sfx('swing'); F.shake(4); F.debris(e.cx + e.vine.dir * 60, e.floor - 6, 6, LEAFY); }
// ------------------------------------------------------------------------------------------------ the hat goes
function fling(e, F) { const h = headAt(e); e.bare = true; e.hats = { x: h[0], y: h[1] - 34, vx: -2.2 * e.face, vy: -6.2, a: 0, f: e.face, rest: false }; F.sfx('swing'); petals(e, F, 12, 3); }
function roar(e, F) {
  const t = e.at; Object.assign(e.g, REST, t < 34 ? { lean: 16, nod: 46, nx: -14, ny: -108, na: 160, fx: 26, fy: -96, sa: 165, op: 2 } : { lean: -20 + 3 * sin(t * 0.8), nod: -18, jaw: 1, look: 2, nx: -70, ny: -132, na: 215, fx: 66, fy: -134, sa: 158, op: 30 }); e.k = t < 34 ? 0.14 : 0.24;
  e.rose = t < 34 ? 0 : t < 46 ? 0.3 : t < 60 ? 0.6 : 1; if (t < 34 && t % 5 === 0) F.shake(2); if (t === 34) { fling(e, F); F.shake(9); F.sfx('roar'); e.bramble = 1 / 150; F.sfx('rise'); } if (t > 34 && t % 10 === 0) F.shake(5); if (t >= 100) to(e, 'back');
}
// ------------------------------------------------------------------------------------------------ what comes up through the floor
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
function spikeLine(e, F) { const p = F.p, G = F.G; for (const d of e.p2 ? [-1, 1] : [sign(p.x - e.cx) || e.face]) for (let k = 0; k < 9; k++) { const x = e.cx + d * (78 + k * 46); if (x < 40 || x > G.rw - 40) break; addSpike(e, F, x, k * 7); } addSpike(e, F, clamp(p.x, 40, G.rw - 40), 10); }
function addSpike(e, F, x, wait) { if (e.spikes.some((s) => abs(s.x - x) < 22)) return; const y = F.floorAt(x, e.floor - 8, e.floor + 8, false); if (y === null) return; e.spikes.push({ x, y, t: -wait, flip: Math.random() < 0.5, v: e.spikes.length & 1, hit: false }); }
function tickSpikes(e, F, atk) {
  const p = F.p; for (const s of e.spikes) { s.t++; if (s.t === HEAVE) { F.sfx('stab'); F.debris(s.x, s.y - 2, 5, EARTH); } if (s.t >= HEAVE + 2 && s.t < HEAVE + 32 && !s.hit && !p.dead && F.overlap(hb(p), [s.x - 8, s.y - 44, 16, 44])) { F.hurt(round(atk * DMG.root), s.x); s.hit = true; } }
  if (e.spikes.length) e.spikes = e.spikes.filter((s) => s.t < HEAVE + 40);
}
// the runner: it goes after him under the floor, heavy to turn; it stops where it catches him, swells, and breaks out. By her skirts it is her own bed it tears up
function tickRun(e, F, atk) {
  const r = e.run, p = F.p; if (!r) return; r.t++; const dx = p.x - r.x, W = F.G.rw;
  if (r.st === 'go') { const top = RUN[e.p2 ? 1 : 0]; r.v = clamp(r.v + sign(dx) * 0.13, -top, top); r.x = clamp(r.x + r.v, 34, W - 34); if (r.t % 9 === 0) F.debris(r.x, e.floor - 3, 1, EARTH); if (r.t % 16 === 0) F.sfx('step');
    if ((r.t > 34 && abs(dx) < 11 && p.y > e.floor - 90) || r.t > 330) { r.st = 'set'; r.t = 0; r.v = 0; F.rune(r.x, e.floor - 1, 26, { w: 40 }); F.sfx('tell'); } }
  else if (r.st === 'set') { if (r.t % 6 === 0) { F.debris(r.x + F.rnd(-12, 12), e.floor - 4, 1, EARTH); F.sfx('knock'); } if (r.t >= 26) { r.st = 'burst'; r.t = 0; F.sfx('smash'); F.shake(6); F.debris(r.x, e.floor - 8, 9, EARTH); if (abs(r.x - e.cx) < 74 && !/^(strain|spilt|roar)$/.test(e.state)) spill(e, F); } }
  else { if (r.t >= 2 && r.t < 24 && !r.hit && !p.dead && F.overlap(hb(p), [r.x - 18, e.floor - 62, 36, 62])) { F.hurt(round(atk * DMG.burst), r.x); r.hit = true; } if (r.t >= 34) { if (r.again-- > 0) { r.st = 'go'; r.t = 0; r.hit = false; r.v = 0; } else { e.run = null; if (e.state === 'idle') e.cd = max(e.cd, 1) && min(max(e.cd, 1), 30); } } }
}
function spill(e, F) { if (e.vine) e.vine.st = 'in'; if (e.counterArt) e.counterArt.cancelled = e.counterArt.age || 1; e.marks.length = 0; e.combo = false; e.tears = 0; to(e, 'spilt'); e.run && (e.run.again = 0); e.hatv -= 7; e.swv += 1.5; F.freeze(5); F.shake(9); F.sfx('groan'); petals(e, F, 6, 2, true); }
// ------------------------------------------------------------------------------------------------ the sowing
function seeds(e, F, n, atk) {
  const p = F.p, w = e.wn, x0 = w[0], y0 = w[1], g = 0.3, fl = p.onGround ? p.y : (F.floorAt(p.x, p.y - 8, e.floor + 4) ?? e.floor);
  for (let i = 0; i < n; i++) {
    let tx = clamp(p.x + (i - (n - 1) / 2) * 60 + F.rnd(-4, 4), 40, F.G.rw - 40), fy = F.floorAt(tx, fl - 8, fl + 8); while (fy === null && abs(tx - p.x) > 8) { tx += sign(p.x - tx) * 8; fy = F.floorAt(tx, fl - 8, fl + 8); }   // (on his own boards)
    const ty = (fy ?? fl) - 6, top = min(y0, ty) - 80 - ((i * 7) % 20), vy = -sqrt(2 * g * (y0 - top)), T = round(-vy / g + sqrt((2 * (ty - top)) / g)), vx = (tx - x0) / T, mid = i === (n - 1) / 2;   // lobbed high, so that each comes down almost straight onto its mark
    F.rune(tx, (fy ?? fl) - 1, T + 2, { w: mid ? 28 : 14 }); if (mid) e.marks.push({ x: round(tx), y: round((fy ?? fl) - 1), t: 0, n: T + 2 });
    F.shoot(e, { x: x0, y: y0, vx, vy, g, r: 4, dmg: round(atk * DMG.seed), stick: 34, life: 400, atlas: ARMS, frames: Array.from({ length: 8 }, (_, k) => 'seed_' + k), dur: 3, think: (s) => { if (s.stuck) s.landed = true; }, onEnd: (s, F2) => { if (s.landed) sprout(e, F2, s.x, s.y); } });
  }
}
function sprout(e, F, x, y) {
  if (e.dying || e.dead) return; const f = F.floorAt(x, y - 12, y + 16); if (f === null || (F.G.foeShots || []).filter((s) => s.sprout && !s.dead).length >= 3) return; F.debris(x, f - 4, 4, EARTH); F.sfx('rise');
  F.shoot(e, { x, y: f - 8, vx: 0, vy: 0, r: 7, dmg: round(F.st(e).atk * DMG.sprout), parry: true, ghost: true, sprout: true, life: 540, dir: sign(F.p.x - x) || 1, up: 0,
    think: (s, F2) => { const p = F2.p; if (s.up < 16) { s.up++; return; } if (s.t % 40 === 0) s.dir = sign(p.x - s.x) || s.dir; const nx = s.x + s.dir * 0.7, fl = F2.floorAt(nx, s.y - 4, s.y + 14); if (fl === null || F2.solid(nx + s.dir * 6, s.y - 4)) s.dir = -s.dir; else { s.x = nx; s.y = fl - 8; } },
    draw: (ctx, s, sx, sy, F2) => { const fr = frameOf(ARMS, 'sprout_0'); if (!fr) return; const h = 16 - s.up, cut = h > 0; if (cut) { ctx.save(); ctx.beginPath(); ctx.rect(round(sx) - 24, round(sy) - 40, 48, 49); ctx.clip(); } put(ctx, s, F2, ARMS, 'sprout_' + ((s.t >> 3) & 3), sx, sy + 8 + h * 1.5, s.dir < 0, null); if (cut) ctx.restore(); },
    onEnd: (s, F2) => { F2.spawnFx('burst', s.x, s.y); F2.debris(s.x, s.y, 5, ['#2c6a36', '#4e8c3c', '#caa05a']); } });
}
// ------------------------------------------------------------------------------------------------ the brambles, from half its life: in from both walls; standing in them hurts
function beds(e, W) { return BEDS.map(([a, b]) => { const x0 = a * W, x1 = b * W, r = (x1 - x0) * min(1, e.bramble), left = a < 0.5; return { x0, x1, r, left, lo: left ? x0 : x1 - r, hi: left ? x0 + r : x1 }; }); }
function tickBramble(e, F, atk) { if (!e.bramble) return; e.bramble = min(1.12, e.bramble + 1 / 150); const p = F.p; if (p.dead || !p.onGround || p.y < e.floor - 2) return; for (const b of beds(e, F.G.rw)) if (p.x > b.lo && p.x < b.hi) { F.hurt(Math.ceil(atk * DMG.thorn), b.left ? b.x0 : b.x1); return; } }
function brambles(ctx, e, F, cx, cy) { if (!e.bramble) return; const W = F.G.rw; for (const b of beds(e, W)) { const n = floor((b.x1 - b.x0) / 34); for (let i = 0; i < n; i++) { const g = e.bramble * n - i; if (g <= 0) break; const x = b.left ? b.x0 + 17 + i * 34 : b.x1 - 17 - i * 34; if (x - cx < -40 || x - cx > F.G.ww + 40) continue; put(ctx, e, F, ARMS, `bramble${(i * 2 + (b.left ? 0 : 1)) % 3}_${g < 0.6 ? 0 : g < 1.3 ? 1 : 2}`, x - cx, e.floor - cy + 1, !b.left, null); } } }
// she is a bed of roots and canes: he is put back out of it each tick, to the side he came from
function shove(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.dying) { e.pside = 0; return; } const hw = 6, x0 = b[0] - hw, x1 = b[0] + b[2] + hw, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y; if (!inX || !inY) { if (!inX) e.pside = sign(p.x - e.cx) || -e.face; return; }
  let s = e.pside || sign(p.x - e.cx) || e.face; const need = s > 0 ? x1 - p.x : p.x - x0, v = min(need, max(2.6, abs(p.vx || 0) + 1.4)), move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(s * v)) { s = -s; e.pside = s; move(s * min(4, s > 0 ? x1 - p.x : p.x - x0)); } if (sign(p.vx || 0) === -s) p.vx = 0;
}
// a blow's knock-back can push his feet into the glasshouse wall (a fault of the core's): while she lives he is put clear
function unwedge(e, F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }

// ------------------------------------------------------------------------------------------------ how she moves: her pose on its springs, and what follows it
function leanAt(l) { const L = (ART.atlases[BODY] && ART.atlases[BODY].leans) || [-24, -16, -8, 0, 8, 16, 24, 32, 42, 58]; let i = 0; while (i < L.length - 2 && L[i + 1] < l) i++; const f = clamp((l - L[i]) / (L[i + 1] - L[i]), 0, 1); return [i, f, f < 0.5 ? i : i + 1]; }
function joint(l, k) { const [i, f] = leanAt(l), a = (ptsOf(BODY, 'torso0_' + i)[k] || [[0, -31]])[0], b = (ptsOf(BODY, 'torso0_' + (i + 1))[k] || [[0, -31]])[0]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
const waist = (e) => -WAIST + e.v.sink;
const headAt = (e) => { const n = joint(e.v.lean, 'nk'); return [e.cx + n[0] * e.tf, e.floor + waist(e) + n[1]]; };
const elbow = (S, W, a, b) => { let dx = W[0] - S[0], dy = W[1] - S[1], d = hypot(dx, dy) || 1; const L = a + b - 1.5; if (d > L) { W[0] = S[0] + (dx / d) * L; W[1] = S[1] + (dy / d) * L; dx = W[0] - S[0]; dy = W[1] - S[1]; d = L; } const m = max(d, 14), q = (a * a - b * b + m * m) / (2 * m), h = sqrt(max(0, a * a - q * q)); return [S[0] + (dx / d) * q - (dy / d) * h, S[1] + (dy / d) * q + (dx / d) * h]; };
function settle(e, F) {
  const v = e.v, g = e.g, d = e.d, k = e.k, c = k > 0.25 ? 0.6 : 0.74, ol = v.lean, h0 = headAt(e); for (const n in v) { d[n] = (d[n] + (g[n] - v[n]) * k) * c; v[n] += d[n]; } v.op = max(1, v.op); v.lean = clamp(v.lean, -26, 58); if (!e.slump && !e.dying) v.sink = clamp(v.sink, -10, 44);
  // turning: her head first, then the rest of her; everything goes by the cosine of how far round she is
  const s = e.face; e.hu = clamp(e.hu + s * 0.17, -1, 1); if (e.hu * s > -0.4) e.tu = clamp(e.tu + s * 0.12, -1, 1); e.tf = sin((e.tu * PI) / 2) || 0.001; e.hf = sin((e.hu * PI) / 2) || 0.001;
  // her skirts swing, her hat lifts and claps down, her hair and her leaves stream
  const lv = v.lean - ol, h = headAt(e), hx = h[0] - h0[0], hy = h[1] - h0[1]; e.swv = (e.swv - e.sw * 0.05 + lv * 0.05 * s + d.sink * 0.02) * 0.9; e.sw += e.swv; e.airv = (e.airv - e.air * 0.09 - hx * 0.09) * 0.86; e.air += e.airv; e.hatv += 0.5; e.hat += e.hatv - hy; if (e.hat > 0) { e.hat = 0; e.hatv = min(0, -e.hatv * 0.3); if (e.hatv > -0.8) e.hatv = 0; } e.hat = max(-4, e.hat); e.fl = abs(lv) > 1.1 || abs(d.sink) > 1.4 ? 7 : max(0, e.fl - 1);
  if (e.p2 && !e.remains && !e.dying && abs(lv) > 2.4 && e.t % 4 === 0) petals(e, F, 1, 0);
  // her skirts: parted (0..2) while the bud is bare, drawn up (0..4) while she guards herself or they are blown up
  const b = bared(e); e.part = clamp(e.part + (b ? 0.25 : -0.12), 0, 2); e.bloom = b ? min(3, max(0, e.bloom) + 0.12) : e.bloom >= 0 ? (e.bloom - 0.12 < 0 ? -1 : e.bloom - 0.12) : -1; const up = e.state === 'spilt' && e.at < 20 ? 2 : guarded(e) && e.state === 'idle' ? 4 : 0; e.shell = up > e.shell ? min(up, e.shell + (e.state === 'spilt' ? 0.5 : 0.22)) : max(up, e.shell - 0.2);
  // her arms, in her own space (facing right), then in the world
  const w = waist(e), A = joint(v.lean, 'sn'), B = joint(v.lean, 'sf'), sn = [A[0], A[1] + w], sf = [B[0], B[1] + w], wn = [v.nx, v.ny], wf = [v.fx, v.fy + 44 * (1 - abs(e.tf))];   /* (the shears are let down as they go round before her) */ e.en = elbow(sn, wn, UP, FO); e.ef = elbow(sf, wf, UP, FO); e.sn = sn; e.sf = sf; e.hn = wn; e.hfr = wf; e.wn = [e.cx + wn[0] * e.tf, e.floor + wn[1]]; e.wr = [e.cx + wf[0] * e.tf, e.floor + wf[1]];
  vine(e, F);
}
// ------------------------------------------------------------------------------------------------ the vine: a rope of fifty joints, coiled in her hand, bowled out, lying, pinned, or drawn in
const rad = (f) => 6 + (COIL - 6) * (1 - f / (N * SEG));
function vine(e, F) {
  const R = e.rope; if (!R) return; const v = e.vine, an = (e.crook += ((e.state === 'runTell' ? 1 : 0) - e.crook) * 0.2), H = [e.wn[0] + 3 * e.tf + (e.cx + e.en[0] * e.tf - e.wn[0]) * an, e.wn[1] + 3 + (e.floor + e.en[1] - e.wn[1]) * an], fl = e.floor - 2, s = e.tf; let from = 0;
  if (!v || v.st === 'in') { if (e.wound < N) e.wound = min(N, e.wound + (v && v.fast ? 2.4 : 1.7)); else if (v) e.vine = null; }
  if (v && v.st === 'out') {   // laid along the floor as far as it has rolled; the rest of it is the hoop
    const D = v.dir, r = rad(v.f), tx = 40, d0 = hypot(H[0] - (e.cx + D * tx), H[1] - fl); for (let i = 0; i < N; i++) { const q = R[i], l = i * SEG; q.px = q.x; q.py = q.y; if (l <= d0) { const t = l / d0; q.x = H[0] + (e.cx + D * tx - H[0]) * t; q.y = H[1] + (fl - H[1]) * t + sin(t * PI) * 6; if (q.y > fl) q.y = fl; } else if (l - d0 <= v.f) { q.x = e.cx + D * (tx + l - d0); q.y = fl - max(0, 5 * sin((l - d0) * 0.06 - v.f * 0.1)) * (l - d0) / 300; } else { const a = (l - d0 - v.f) / r; q.x = e.cx + D * (tx + v.f + r * sin(a)); q.y = fl - r + r * cos(a); } }
    for (const q of R) { q.px = q.x; q.py = q.y; } return;
  }
  // in the coil: three hoops and a half hanging from her hand, swinging as her hand goes
  if (!e.limp) { const hv = H[0] - (e.hx0 ?? H[0]), hw = H[1] - (e.hy0 ?? H[1]); e.hx0 = H[0]; e.hy0 = H[1]; e.pendv = (e.pendv - e.pend * 0.07 - hv * 0.028) * 0.92; e.pend = clamp(e.pend + e.pendv, -1.3, 1.3); const n = floor(e.wound), c = [H[0] + sin(e.pend) * COIL, H[1] + cos(e.pend) * COIL]; for (let i = 0; i < n; i++) { const a = (i * SEG) / COIL, k = floor(a / TAU), q = R[i], ax = c[0] + s * (-sin(a - e.pend * s) * COIL + (k - 1.5) * 1.8), ay = c[1] - cos(a - e.pend * s) * COIL + k * 0.8, w = i < n - 6 || e.wound >= N ? 0.55 : 0.3; q.px = q.x; q.py = q.y; q.x += hv; q.y += hw; q.x += (ax - q.x) * w; q.y += (ay - q.y) * w; } from = n; }   // (it goes with her fist; what lags is its swing)
  if (from >= N) return;
  const lie = e.limp ? (x) => fl - max(0, 1 - ((x - e.cx) / 92) ** 2) * (3 + e.slump + 5 * sin((x - e.cx) * 0.083 + 0.6)) : () => fl;   // (dead, it sags over the heap she makes)
  const pinI = v && v.st === 'pinned' ? clamp(round(hypot(F.p.x - H[0], fl - H[1]) / SEG), 3, N - 2) : -1;
  for (let i = from; i < N; i++) { const q = R[i], vx = (q.x - q.px) * (q.y >= fl - 0.5 ? 0.6 : 0.97), vy = (q.y - q.py) * 0.97; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + 0.42; }
  if (pinI > 0) { const px = F.p.onGround ? F.p.x + v.dir * 2 : F.p.x, t0 = e.t; for (let i = 0; i <= pinI; i++) { const t = i / pinI, q = R[i]; q.x = H[0] + (px - H[0]) * t; q.y = H[1] + (fl - H[1]) * t + sin(t * PI) * sin(t0 * 1.9) * 1.6; q.px = q.x; q.py = q.y; } from = pinI + 1; }
  for (let n = 0; n < 7; n++) for (let i = max(from, 0); i < N; i++) { const q = R[i]; if (i === 0) { if (!e.limp || e.dying < 40) { q.x = H[0]; q.y = H[1]; } q.y = min(q.y, lie(q.x)); continue; } const p = R[i - 1], dx = q.x - p.x, dy = q.y - p.y, d = hypot(dx, dy) || 1, o = (d - SEG) / d, m = i === from ? 1 : 0.5; q.x -= dx * o * m; q.y -= dy * o * m; if (m < 1) { p.x += dx * o * 0.5; p.y += dy * o * 0.5; } q.y = min(q.y, lie(q.x)); }
  for (let i = 1; i < N; i++) { const p = R[i - 1], q = R[i], dx = q.x - p.x, dy = q.y - p.y, d = hypot(dx, dy); if (d > SEG * 1.2) { const k = (SEG * 1.2) / d; q.x = p.x + dx * k; q.y = p.y + dy * k; } }   // (however fast it is drawn, it never comes apart)
}
// ------------------------------------------------------------------------------------------------ what is loose: petals, leaves, the hat
function petals(e, F, n, v, leaf = false) { const h = headAt(e), y = e.p2 || leaf ? h[1] - 14 : e.floor - 44; if (!e.p2 && !leaf && v === 0) return; for (let i = 0; i < n && e.fx.length < 60; i++) { const a = v ? F.rnd(-0.9, 0.9) + (e.face > 0 ? 0 : PI) : 0, r = F.rnd(PI * 0.75, PI * 2.05), d = F.rnd(28, 38); /* (off the rim of the rose, never across her face) */ e.fx.push({ k: 'fall', x: leaf ? e.cx + F.rnd(-22, 22) : e.p2 ? h[0] + cos(r) * d * e.face : e.cx + F.rnd(-22, 22), y: leaf ? e.floor - F.rnd(70, 130) : e.p2 ? y + sin(r) * d : y + F.rnd(-22, 16), vx: v ? cos(a) * F.rnd(v * 0.5, v * 1.3) : F.rnd(-0.6, 0.6), vy: v ? sin(a) * v * 0.7 - 1 : F.rnd(-0.6, 0.2), t: F.irnd(0, 30), h: F.irnd(0, 7), b: F.irnd(0, 1), leaf }); } }
function loose(e, F) {
  const h = headAt(e); for (const f of e.fx) { f.t++; if (f.t % 6 === 0 && !f.lie) f.h = (f.h + 1) & 7; if (f.k === 'in') { const dx = h[0] - f.x, dy = h[1] - 14 - f.y, d = hypot(dx, dy), v = 2 + f.t * 0.16; if (d < 16 || e.state !== 'breath') { f.k = d < 16 ? 'gone' : 'fall'; f.vx = dx / d; f.vy = 0; } else { f.x += (dx / d) * v + sin(f.t * 0.2) * 1.2; f.y += (dy / d) * v; } continue; }
    if (f.lie) { if (++f.lie > 90) f.k = 'gone'; continue; } f.vx *= 0.97; f.vy = min(1.1, f.vy * 0.96 + 0.05); f.x += f.vx + sin(f.t * 0.09) * 0.6; f.y += f.vy; const lie = e.floor - 3 - (e.slump > 2 ? (f.b * 7 + f.h * 1.6) * max(0, 1 - abs(f.x - e.cx) / 78) : 0); if (f.y >= lie) { f.y = lie; f.lie = 1; }   /* (on what is left of her, if that is what they fall on) */ }
  if (e.fx.length) e.fx = e.fx.filter((f) => f.k !== 'gone');
  const q = e.hats; if (q && !q.rest) { q.vy = min(3.2, q.vy + 0.2); q.vx *= 0.985; q.x = clamp(q.x + q.vx, 70, F.G.rw - 70); q.y += q.vy; q.a += q.vx * -0.14 * q.f; if (q.vy > 0 && q.y >= e.floor - 13) { q.y = e.floor - 13; const r = ((round(q.a) % 16) + 16) % 16; if (r === 0 || q.land > 30) { q.rest = true; q.y = e.floor - 9; } else { q.land = (q.land || 0) + 1; q.vy = q.land < 3 ? -1.2 : 0; q.a += r > 8 ? 0.5 : -0.5; q.vx = 0; } } }
}

// ------------------------------------------------------------------------------------------------ how she is drawn
const put = (ctx, e, F, atlas, name, x, y, flip = false, tint = 1) => { const a = e.atlas; e.atlas = atlas; F.drawFrame(ctx, e, name, round(x), round(y), flip, tint === 1 ? undefined : tint); e.atlas = a; };
function bone(ctx, e, F, w, S, E, X, fl) { const t = e.tf, dx = (E[0] - S[0]) * t, dy = E[1] - S[1], L = hypot(dx, dy) / (w ? FO : UP); put(ctx, e, F, ARMS, `bone${w}${L > 0.9 ? 0 : L > 0.64 ? 1 : 2}_${way(dx, dy, 48)}`, X + ((S[0] + E[0]) / 2) * t, fl + (S[1] + E[1]) / 2); }
function rope(ctx, e, F, cx, cy) {   // all its outlines first, then the vine: its joints never show
  const R = e.rope; if (!R) return; for (const l of ['ink', 'vine']) for (let i = N - 1; i > 0; i--) { const a = R[i - 1], b = R[i], x = (a.x + b.x) / 2 - cx, y = (a.y + b.y) / 2 - cy; if (x < -20 || x > ctx.canvas.width + 20) continue; put(ctx, e, F, ARMS, `${l}${i < 18 ? 0 : i < 37 ? 1 : 2}${i % 5 === 1 ? 1 : i % 5 === 3 ? 2 : 0}_${way(b.x - a.x, b.y - a.y, 32)}`, x, y, false, l === 'ink' ? null : 1); }
}
function figure(ctx, e, F, X, fl, cx, cy) {
  const v = e.v, f = e.tf < 0, hf = e.hf < 0, at = abs(e.tf), sl = e.slump || 0, W = fl + waist(e), y = at > 0.86 ? 0 : at > 0.4 ? 1 : 2, sk = clamp(round(e.sw * (f ? -1 : 1)), -2, 2) + 2, sh = round(e.shell), side = f ? -1 : 1;
  const B = (n, x, yy, fp = f, t = 1) => put(ctx, e, F, BODY, n, x, yy, fp, t);
  B('bed_0', X, fl); const dn = e.state === 'spilt' && sh === 2 ? 4 : 0; if (sh) B('shell0_' + (sh - 1), X, fl + dn); else B(sl ? 'slump0_' + sl : 'skirt0_' + sk, X, fl);
  if (!sl && v.sink < 26) B('stem', X, fl);   // (what holds her up, seen when her skirts are not there to hide it)
  // what sleeps in her skirts
  if (!sl) { if (e.bloom >= 0) B('bloom_' + min(3, floor(e.bloom)), X, fl, false); else B('bud_' + [0, 1, 2, 1][(e.t >> 4) & 3], X, fl, false); }
  bone(ctx, e, F, 0, e.sf, e.ef, X, fl); put(ctx, e, F, ARMS, 'knot_0', X + e.ef[0] * e.tf, fl + e.ef[1], f);
  if (sl) { B('slump1_' + sl, X, fl); B('slumpa_' + sl, X, fl); } else if (!sh) { const p = round(e.part); B(p ? `part${p}_${clamp(sk - 2, 0, 2)}` : 'skirt1_' + sk, X, fl); if (y) B('apront_' + (2 - y), X, fl); else B('apron_' + sk, X, fl); }
  // her head: the rose behind it, then her body, her hair, her face, her hat
  const [, , li] = leanAt(v.lean), nk = headAt(e), hx = nk[0] - cx, hy = nk[1] - cy, hh = abs(e.hf), lk = hh < 0.3 ? 3 : hh < 0.75 ? 2 : clamp(round(v.look), 0, 2), nods = [-18, 4, 26, 46]; let ni = 0; for (let i = 1; i < 4; i++) if (abs(v.nod - nods[i]) < abs(v.nod - nods[ni])) ni = i; const fl2 = e.fl > 0 ? 1 : 0;
  const j = e.dying && e.dt > 90 || e.remains ? 3 : v.jaw > 0.7 ? 2 : v.jaw > 0.25 ? 1 : e.t % 190 < 6 ? 3 : 0, hn = `${e.bare ? 'head' : 'face'}_${lk}_${ni}_${j}`, air = clamp(round(e.air * (hf ? -1 : 1)), -2, 2) + 2;
  if (e.bare && e.rose >= 0) { const o = e.rose < 0.45 ? 0 : e.rose < 0.8 || (e.state === 'idle' && e.t % 90 > 58) ? 1 : 2; B(`rose_${lk}_${ni}_${ni > 2 ? 1 : o}`, hx, hy, hf); }
  B('tress0_' + air, hx, hy - 16, hf); B(y ? `turn${fl2}_${y}` : `torso${fl2}_${li}`, X, W); B('tress1_' + air, hx, hy - 16, hf); B(hn, hx, hy, hf);
  const brim = () => { if (e.bare) return; const P = (ptsOf(BODY, hn).ht || [[0, -30]])[0]; B(`hat_${lk}_${ni}_${e.hat < -1.5 ? 1 : 0}`, hx + P[0] * (hf ? -1 : 1), hy + P[1] + e.hat, hf); }; if (sh < 3) brim();
  // the arm that ends in the shears; the arm that holds the vine
  const S = e.stuck, w = e.hfr; bone(ctx, e, F, 1, e.ef, w, X, fl); if (!S) shears(ctx, e, F, X + w[0] * e.tf, fl + w[1], v.sa, v.op); if (S) { put(ctx, e, F, ARMS, `hand1_${way((w[0] - e.ef[0]) * e.tf, w[1] - e.ef[1], 24)}`, X + w[0] * e.tf, fl + w[1]); shears(ctx, e, F, S.x - cx, S.y - cy, S.a || 0, -1); if (S.in || e.remains) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, ctx.canvas.width, fl + 1); ctx.clip(); put(ctx, e, F, ARMS, 'spike0_1', S.x - cx - 4, fl + 3, f, null); put(ctx, e, F, ARMS, 'spike1_1', S.x - cx + 5, fl + 5, !f, null); ctx.restore(); } }   // (her hand, and what it has let go of)
  const n = e.hn; bone(ctx, e, F, 0, e.sn, e.en, X, fl); put(ctx, e, F, ARMS, 'knot_0', X + e.en[0] * e.tf, fl + e.en[1], f); bone(ctx, e, F, 1, e.en, n, X, fl); if (at > 0.4 && !sl) B('cap_' + (e.en[1] - e.sn[1] < -14 ? 2 : abs(e.en[0] - e.sn[0]) > 30 ? 1 : 0), X + e.sn[0] * e.tf, fl + e.sn[1], e.en[0] > e.sn[0] ? !f : f);
  const held = () => { if (!e.limp) rope(ctx, e, F, cx, cy); const a = v.na * PI / 180, k = way(sin(a) * e.tf, cos(a), 24); put(ctx, e, F, ARMS, `hand${/^sow$/.test(e.state) && e.at > 5 || e.limp || e.state === 'roar' && e.at > 34 ? 1 : 0}_${k}`, X + n[0] * e.tf, fl + n[1]); };
  if (sh > 1) held(); if (sh) B('shell1_' + (sh - 1), X, fl + dn); if (sh > 2) brim(); if (e.limp) rope(ctx, e, F, cx, cy); B('bed_1', X, fl); if (sh < 2) held();
  if (e.state === 'dig' && e.at > 4) put(ctx, e, F, ARMS, 'spike0_1', X + e.hfr[0] * e.tf + 2 * side, fl + 2, f, null);   // (the earth she has turned, over the shears' points)
  if (sl && e.dt > 176) { const g = min(1, (e.dt - 176) / 64), k = min(3, floor(g * 3.99)); ctx.save(); ctx.beginPath(); ctx.rect(X - 90, fl - 120, 180, 118); ctx.clip(); B('white_' + k, X - 26 * side, fl - 6 + 12 * (1 - ease(min(1, g * 1.4))), f, null); ctx.restore(); }   // (it comes up through what is left of her)
}
function shears(ctx, e, F, x, y, a, o) { const r = (a * PI) / 180, k = way(sin(r) * e.tf, cos(r), 48); const low = y > e.scy - 84; if (low) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, ctx.canvas.width, e.scy - 1); ctx.clip(); } put(ctx, e, F, ARMS, o < 0 ? 'let_' + k : `shears${o < 7 ? 0 : o < 17 ? 1 : o < 28 ? 2 : 3}_${k}`, x, y); if (low) ctx.restore(); if (e.state === 'snip' && e.at >= 4 && e.at < 9) smear(ctx, e, x, y); }
// the snip's smear: a hard sliver of light the length of the blades as they meet, and a spark at their points
function smear(ctx, e, x, y) { const t = e.at - 4, d = e.face, w0 = [0, 2, 4, 3, 1][t], X = round(x), Y = round(y); if (!w0) return; for (let i = 6; i < 76; i++) { const w = round(w0 * (1 - abs(i - 48) / 44)); if (w <= 0) continue; ctx.fillStyle = w > 2 ? PALE : '#a8c0dc'; ctx.fillRect(X + (d > 0 ? i : -i), Y - (w >> 1), 1, w); } if (t >= 2) { const q = X + d * 78, n = [0, 0, 8, 5, 3][t]; ctx.fillStyle = PALE; ctx.fillRect(q - n, Y, n * 2 + 1, 1); ctx.fillRect(q, Y - n, 1, n * 2 + 1); ctx.fillRect(q - 1, Y - 1, 3, 3); } }
// the pollen she sneezes: two fronts of it running out over a crouched man's head, and nothing under them
const DUST = ['#fff3c4', '#ffd45a', '#d89a34'], BLOT = [[0, 1, 5, 2], [1, 0, 3, 4]];
function pollen(ctx, e, cx, cy) { const t = 26 - e.gust, X = e.cx - cx, fl = round(e.floor - cy); for (const s of [-1, 1]) for (let i = 0; i < 26; i++) { const a = ((i * 37) % 26) / 26, b = ((i * 17) % 23) / 23, x = round(X + s * (34 + t * 12.5 * (1 - 0.3 * a) - a * 26)), y = round(fl - 42 - b * (26 + t * 0.5) - 6 * sin(i + t * 0.3)), k = t < 18 ? 1 : (26 - t) / 8; if (a > k + 0.2) continue; ctx.fillStyle = DUST[i % 3]; for (const [p, q, w, h] of BLOT) ctx.fillRect(x + p, y + q, w, h); if (i % 3 === 0) { const L = 10 + (i % 5) * 3; ctx.fillRect(s > 0 ? x - L - 2 : x + 7, y + 2, L, 1); } } }
function runner(ctx, e, F, cx, cy) { const r = e.run, x = r.x - cx, y = e.floor - cy + 1; if (r.st === 'burst') put(ctx, e, F, ARMS, 'burst_' + (r.t < 2 ? 0 : r.t < 4 ? 1 : r.t < 26 ? 2 : 3), x, y, false, null); else put(ctx, e, F, ARMS, 'hump_' + (r.st === 'set' ? (r.t >> 1) & 1 ? 2 : 1 : (r.t >> 2) & 3), x + (r.st === 'set' ? (r.t & 1) * 2 - 1 : 0), y - (r.st === 'set' ? min(5, r.t >> 2) : 0), r.v < 0, null); }
// the seed that is coming down on him: two posts either side of his boots, rising as it falls; the sneeze that is coming: chevrons running out along the floor
function mark(ctx, e, m, cx, cy) {
  if (m.gust) { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = round(m.x - cx + s * (66 + i * 54 + m.t * 1.4)), y = round(m.y - cy) - 6; ctx.fillStyle = (m.t >> 2) % 4 === i ? PALE : GOLD; for (let k = 0; k < 5; k++) { ctx.fillRect(x - s * k, y - k, 2, 1); ctx.fillRect(x - s * k, y + k, 2, 1); } } return; }
  const k = min(1, m.t / max(1, m.n * 0.6)), h = 4 + round(10 * k), c = (m.t >> 2) & 1 ? RED : GOLD; for (const d of [-16, 14]) { const x = round(m.x - cx + d), y = round(m.y - cy); ctx.fillStyle = c; ctx.fillRect(x, y - h, 2, h); ctx.fillStyle = PALE; ctx.fillRect(x, y - h - 1, 2, 1); }
}
