// The boss of the Frozen Observatory: The Starless Seer. Art: tools/art/bosses/observatory.mjs with _seer.mjs, _seer_cloth.mjs, _seer_clips.mjs and
// _seer_kit.mjs; atlases boss_observatory, _red (from half his life) and _loose (what leaves him).
// A boss module: see the contract at the top of src/bosses/index.js.
//
// The astronomer who looked for the dark between the stars until it looked back, and it is sitting on his shoulders now: a black ball with a ring of light
// about it, that his collar opens for like a flower. He took the stars down out of the sky one at a time, and has them sewn in the lining of his cloak. A
// tall man in a court coat who walks on the air as others do on a stair, a star under each foot, up to whatever level Straker stands on; his great glass is
// his cane, his rapier and his gun. He stands under the empty slit of his dome with the glass at his eye when Straker comes in, and shuts it when he sees him.
// Each blow has a figure of its own and one clear way out of it:
//   high     the glass shut and drawn back to his hip, he leans off it: then three brass draws go out one after another at the height of a man's chest. Duck
//   low      the glass run out behind him along the ground, a star on the end of it: round it comes at the shins. Jump it, or be beyond it
//   twirl    drawn shut in his cloak till there is only a white pillar with an eclipse on it; and round he goes, and out flies the cloak, on both sides of
//            him. Crouch under the hem, or be beyond it. From half his life he comes at Straker turning
//   cast     a handful of stars out of the lining, up on to the air about Straker; he draws the lines between them with a finger, star by star, and
//            shuts his hand, and they burn. Three constellations: the Crown (it zigzags: the floor glows under each low star; stand under a high one), the
//            Yoke (a level bar at a man's chest: crouch) and the Plough (along the ground: jump). From half his life one is hardly out before he draws another
//   sight    the glass at his eye, a dotted line out of the end of it that follows Straker and then goes whole and still; and down that line comes the light of
//            whatever he was looking at. Leave the line when it is still. From half his life, twice
//   moons    he opens the cloak like a door and moons come out of it and go round him; then one by one he hangs them on the air before him (a
//            white ring closes on the one that is to go), takes the glass back over his head, and sends it on the first tick of the stroke
//   eclipse  (from half his life) he takes his own head off and hangs it on the air. It drinks: the light of the room, and Straker with it; it grows; he
//            throws his arms wide and it bursts in two rings of shards. Get away from it: the rings open up with distance
//   guard    Celestial veil, the house's (src/bosses/responses.js): he stands shut in his cloak till its answer has flown
// THE ASTROLABE (his own from of old): a moon on its round about him, cut by Straker's blade from outside the ring (the moon between him and the Seer, he
// more than 64 px out, his feet on the floor), is knocked back into the Seer and breaks on him: the other moons go out, the black slides half off what it
// hides, and he comes down off the air on one knee, open (75 ticks, then the house's window). In the eclipse three moons hold the black star on its round; one
// knocked into it breaks the eclipse the same way. A man in under him, or hopping at him, cannot do it.
// Open (src/bosses/openings.js) he shows it on his shoulders: the black slips, and there is light behind it.
// At half his life he holds on to the thing with both hands and cannot hold it; the light goes red, the stars run out of the cloak, and the night in it
// climbs. When he falls the last of them leave him: they go up past Straker to where they came from, into the black disc he had scraped of them and the slit
// in his dome (`remains`: they are there from then on); what stood on his shoulders goes out, and falls, and rolls: a ball of black glass.
// He does not hurt by touch.
import { lean, struck } from './openings.js';
import { frameStart } from './_phobos.js';

const MAN = 'boss_observatory', RED = 'boss_observatory_red', LOOSE = 'boss_observatory_loose';
const HIGH = [24, -58, 136, 18], LOW = [[-30, -28, 118, 28], [8, -28, 150, 28]], TWIRL = [[-74, -96, 116, 54], [-76, -96, 152, 54]];   // the thrust, the sweep, the hem of the cloak, from his feet (the first ticks of them, and the rest: no farther than they are drawn)
const SHARE = { high: 1, low: 1, twirl: 1, line: 1, beam: 1, moon: 0.9, shard: 0.8, bit: 0.6 };   // of his attack
const STUN = 75, NEAR = 104, AIM0 = -25, STEP = 10, AIMS = 10, TRACK = [50, 38], LOCK = 16, FIRE = 24, SPIN = 160, EVERY = 36, SEND = 23;
// a constellation: its stars from the left, how far from the middle of it and how high, and which of them the floor glows under
const FIGURES = {
  crown: { stars: [[-132, 12], [-66, 98], [0, 12], [66, 98], [132, 12]], low: [0, 2, 4] },
  yoke: { stars: [[-138, 50], [-84, 45], [-20, 51], [48, 45], [104, 51], [142, 46]], low: [] },
  plough: { stars: [[-142, 14], [-90, 9], [-34, 16], [22, 9], [78, 15], [140, 10]], low: [] },
};
const PALE = ['#28468c', '#6e94e0', '#c0d8fa', '#ffffff'], HOT = ['#8c1424', '#e23a1c', '#ffb43c', '#fff3a8'], ICE = ['#cceeee', '#8cc4d2', '#5296b4', '#2e6c94'], NIGHT = ['#1c1c46', '#3e3c5a', '#a4aac2', '#f8fbff'];
const { abs, max, min, round, sign, PI, atan2, cos, sin, hypot, floor, ceil } = Math;
const at = (F, e, k) => { const an = F.an(e), i = an && an.key ? an.key[k] : undefined; return i === undefined ? 1e9 : frameStart(F, e, i); };   // when a picture of the clip comes up, by the name its painter gave it
const is = (F, e, k) => e.at === max(1, at(F, e, k));   // (the clock has already struck one when a move is first asked)
const pt = (e, F, k) => { const an = F.an(e), q = an && an[k] && an[k][F.frame(e)]; return q || null; };
const world = (e, F, k, or = [0, -90]) => { const q = pt(e, F, k) || or; return [e.x + e.face * q[0], e.y + q[1]]; };
const dmg = (e, F, k) => round(F.st(e).atk * SHARE[k]);
const zap = (F, x, y, w, h, d, fromX) => F.strike({ x: fromX, y: 0, face: 1 }, [x - fromX, y, w, h], d);   // a hurt box anywhere in the world
const inView = (e, F, m) => e.x > F.G.cam.x + m && e.x < F.G.cam.x + F.G.ww - m;
const MOVES = /^(high|low|twirl|cast|sight|moons|eclipse)$/;

export default lean({
  area: 'observatory', id: 'observatory', name: 'The Starless Seer', atlas: MAN, remains: true, tall: 168,
  hp: 260, atk: 7, def: 2, xp: 380, gold: [260, 420], w: 15, h: 110, fly: true, armour: true, touch: 0,
  weak: ['holy', 'fire'], resist: ['ice'], immune: [], bloodless: true,

  // A round dome room two screens each way: a dais under the great telescope in the middle, and a lattice of ice
  // ledges up the whole height of the dome, zigzagging from wall to middle and back, so he can be reached wherever he
  // hangs; globes and charts along the floor, rime hanging in the vault. Everything is placed relative to the room.
  arena(r, A) {
    const F0 = A.floor, W = A.W, m = W >> 1, col = (f) => Math.round(W * f), T = A.T;
    A.solid(m - 5, F0 - 2, m + 4, F0 - 1); A.set(m - 7, F0 - 1, T.UP); A.set(m - 6, F0 - 2, T.UP); A.solid(m - 6, F0 - 1, m - 6, F0 - 1); A.set(m + 5, F0 - 2, T.DOWN); A.set(m + 6, F0 - 1, T.DOWN); A.solid(m + 5, F0 - 1, m + 5, F0 - 1);
    const ledge = (f, up) => { if (F0 - up >= 6) { const c = col(f); A.plat(c - 3, c + 2, F0 - up); } };
    for (const [fs, up] of [[[0.12, 0.88], 5], [[0.25, 0.75], 9], [[0.38, 0.62], 13], [[0.5], 17], [[0.38, 0.62], 21], [[0.25, 0.75], 25], [[0.12, 0.88], 29], [[0.25, 0.75], 33], [[0.38, 0.62], 37], [[0.5], 41]]) for (const f of fs) ledge(f, up);
    A.feat('feat0', m, F0 - 2); A.feat('feat1', col(0.2), F0); A.feat('feat4', col(0.8), F0); A.feat('feat2', col(0.31), F0); A.feat('feat3', col(0.69), F0);
    A.feat('feat5', col(0.06) + 2, F0 - 12); A.feat('feat5', W - 3 - col(0.06), F0 - 12); if (F0 - 30 >= 12) { A.feat('feat5', col(0.06) + 2, F0 - 34); A.feat('feat5', W - 3 - col(0.06), F0 - 34); }
    A.feat('hang1', col(0.3), 2); A.feat('hang1', col(0.7), 2); A.feat('hang0', m, 2); A.feat('hang0', col(0.15), 2); A.feat('hang0', col(0.85), 2);
    A.ent('candle', 6, F0); A.ent('candle', W - 7, F0);
  },

  init(e, F) {
    const G = F.G; e.home = e.x; e.fl = e.y; e.gy = e.y; e.ph = 1; e.st = 'asleep'; e.tm = 0; e.face = -1; e.last = []; e.n = 0; e.cd = 20; e.vx = e.vy = 0; e.atlas = MAN; e.wk = 0; e.dim = 0;
    e.fx = []; e.treads = []; e.moons = []; e.figs = []; e.aim = e.beam = e.vd = e.ring = e.ball = e.tube = null; e.up = 0; e.cue = e.cueSafe = null; F.anim(e, 'asleep'); F.need(LOOSE);
    // beaten: he lies where he stood, what he had for a head by him, and the stars are back where they belong
    if (G.save && G.save.bosses && G.save.bosses[e.area]) { e.remains = e.harmless = e.noBar = true; e.ph = 2; e.atlas = RED; F.need(RED); e.st = 'remains'; F.anim(e, 'death'); e.at = 99999; e.box = [e.x, -999, 1, 1]; e.up = 9999; e.x -= e.face * 24; e.ball = { x: e.x + e.face * 122, y: e.fl, r: 40, lie: 1 }; e.tube = { x: e.x - e.face * 100, y: e.fl, lie: 1 }; }
  },

  hit(e, dmg, a, F) { if (e.remains || /^(asleep|intro|roar|snap)$/.test(e.st)) return false; void F; },

  think(e, F) {
    if (e.remains) { e.at = 99999; e.box = [e.x, -999, 1, 1]; e.up++; return; }
    if (!F.an(e)) return;
    const p = F.p, P2 = e.ph === 2, tm = ++e.tm; if (p.onGround) e.gy = p.y; e.camX = e.x; setBox(e, F); tick(e, F); mark(e, F);
    if (e.ph === 1 && e.hp < e.hpMax * 0.85) F.need(RED);
    if (!/^(walk|recover|guard)$/.test(e.st) && !e.counterArt) e.replyAt = max(e.replyAt || 0, e.t + 1);   // the house's guard starts in none of his moves
    if (e.ph === 1 && e.hp < e.hpMax * 0.5 && /^(walk|recover)$/.test(e.st) && F.need(RED)) { quit(e, F); e.ph = 2; e.harmless = true; go(e, F, 'roar'); F.sfx('groan'); F.shake(5); return; }
    switch (e.st) {
      case 'asleep': e.harmless = true; if (inView(e, F, 60) && abs(p.x - e.x) < 420 || tm > 240) go(e, F, 'intro'); break;
      case 'intro':
        if (is(F, e, 'look')) F.sfx('glint'); if (is(F, e, 'snap')) F.sfx('ting'); if (is(F, e, 'shut')) { F.sfx('clank'); F.shake(3); }
        if (F.done(e)) { e.harmless = false; rest(e, F, 14); } break;
      case 'walk': walk(e, F, P2); break;
      case 'turn': level(e, F, 0.6); if (is(F, e, 'half')) e.face = -e.face; if (F.done(e)) { e.st = 'walk'; e.tm = 0; F.anim(e, 'idle', true); } break;
      case 'high': {
        const a = at(F, e, 'out'), b = at(F, e, 'end'); if (e.at < a - 6) level(e, F, 0.7); if (e.at === a) { F.sfx('swingHeavy'); F.sfx('clang'); e.hitOnce = false; } if (is(F, e, 'full')) { F.sfx('ting'); F.shake(3); }
        if (e.at >= a && e.at < a + 5) slide(e, F, e.face * 2);
        if (!e.hitOnce && e.at >= a && e.at < b && F.strike(e, [HIGH[0], HIGH[1], e.at < a + 2 ? 70 : e.at < a + 4 ? 108 : HIGH[2], HIGH[3]], dmg(e, F, 'high'))) e.hitOnce = true;
        if (F.done(e)) rest(e, F, P2 ? 5 : 9); break;
      }
      case 'low': {
        if (is(F, e, 'round')) { F.sfx('swingHeavy'); e.hitOnce = false; } const a = at(F, e, 'fore'), b = at(F, e, 'end'); if (e.at < a - 8) level(e, F, 0.7);
        if (!e.hitOnce && e.at >= a && e.at < b && F.strike(e, LOW[e.at < a + 3 ? 0 : 1], dmg(e, F, 'low'))) e.hitOnce = true;
        if (F.done(e)) rest(e, F, P2 ? 5 : 9); break;
      }
      case 'twirl': {
        const a = at(F, e, 'open'), w = at(F, e, 'wide'), b = at(F, e, 'end'); if (e.at < a - 6) level(e, F, 0.7); if (e.at === a) { F.sfx('swing'); F.sfx('dash'); e.hitOnce = false; } if (e.at === w) F.sfx('swingHeavy');
        if (P2 && e.at >= a && e.at < b) slide(e, F, sign(p.x - e.x) * min(2.2, abs(p.x - e.x) * 0.1));
        if (!e.hitOnce && e.at >= w && e.at < b && F.strike(e, TWIRL[e.at < at(F, e, 'full') ? 0 : 1], dmg(e, F, 'twirl'))) e.hitOnce = true;
        if (F.done(e)) rest(e, F, P2 ? 5 : 9); break;
      }
      case 'cast': cast(e, F, P2); break;
      case 'sight': sight(e, F, P2); break;
      case 'moons': moons(e, F, P2); break;
      case 'eclipse': eclipse(e, F); break;
      // the black star is struck: home it goes to his shoulders, broken, and down he goes with it
      case 'snap': { const [hx, hy] = world(e, F, 'neck'), v = e.vd; if (v) { v.x += (hx - v.x) * 0.34; v.y += (hy - 14 - v.y) * 0.34; } if (tm > 8) { e.vd = null; go(e, F, 'fall'); } break; }
      // a moon of his own struck back into him: he comes down off the air to whatever is under him, open; then he gathers himself
      case 'fall': {
        const k = at(F, e, 'knee'), g = under(e, F); if (is(F, e, 'hit')) { F.shake(7); F.sfx('door'); F.sfx('gasp'); }
        if (e.y < g) { e.vy = min(6, e.vy + 0.34); e.y = min(g, e.y + e.vy); if (e.at >= k - 1) e.at = k - 2; } if (e.at === k) { F.shake(6); F.sfx('thud'); F.spawnFx('dust', e.x, e.y - 2); }
        if (F.done(e)) { go(e, F, 'open'); e.hold = max(20, STUN - (tm - 1)); } break;
      }
      case 'open': if (tm % 11 === 0) spark(e, ...world(e, F, 'head'), F.rnd(-0.8, 0.8), -F.rnd(0.4, 1.2), 26); if (tm > e.hold) { go(e, F, 'rise'); F.sfx('creak'); } break;
      case 'rise': level(e, F, 0.8); if (F.done(e)) rest(e, F, 8); break;
      case 'guard': { const q = e.counterArt; level(e, F, 0.5); if (q && q.cancelled) { go(e, F, 'fall'); F.sfx('groan'); break; } if (q && q.age < q.lead && e.at >= 28) e.at -= 14; if (F.done(e)) rest(e, F, 8); break; }
      case 'roar': {
        const b = at(F, e, 'burst'); if (is(F, e, 'grip')) F.sfx('gasp'); if (is(F, e, 'swell')) F.sfx('rise'); if (e.at < b && e.at % 4 === 0) { const [x, y] = world(e, F, 'head'), a = F.rnd(0, PI * 2); spark(e, x + cos(a) * 70, y + sin(a) * 50, -cos(a) * 3, -sin(a) * 2.2, 22); }
        if (e.at === b) { F.shake(12); F.sfx('door'); F.sfx('shot'); F.freeze(6); const [x, y] = world(e, F, 'chest'); for (let i = 0; i < 26; i++) { const a = i / 26 * PI * 2 + F.rnd(-0.1, 0.1), v = F.rnd(1.6, 4.4); spark(e, x + cos(a) * 14, y + 20 + sin(a) * 30, cos(a) * v, sin(a) * v - 0.6, F.irnd(34, 70), 1 + (i % 3), 0); } }
        if (F.done(e)) { e.harmless = false; e.n = 1; rest(e, F, 14); } break;
      }
      case 'recover': level(e, F, 1.2); if (--e.hold <= 0) { e.st = 'walk'; e.tm = 0; e.tx = null; e.cd = P2 ? F.irnd(2, 7) : F.irnd(6, 16); } break;
    }
    e.dim += ((e.st === 'eclipse' && e.vd ? 4 : 0) - e.dim) * 0.09;
  },

  draw(ctx, e, sx, sy, F) {
    const G = F.G, cx = e.x - sx, cy = e.y - sy, i = F.frame(e), an = F.an(e), f = e.face < 0, P2 = e.ph === 2;   // the camera
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; };
    if (e.outline) { if (an && an.frames[i]) F.drawFrame(ctx, e, an.frames[i], sx, sy, f); return; }   // (the crimson rim of a warning is laid by drawing him four times over: him, and nothing that hangs about him)
    if (e.dim > 0.5) { ctx.fillStyle = '#04030c'; ctx.globalAlpha = round(e.dim) * 0.13; ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); ctx.globalAlpha = 1; }   // (it drinks the light, a step at a time)
    if (e.up) heaven(e, kit, cx, cy, G);
    for (const q of e.treads) kit((q.red ? 'rtread_' : 'tread_') + min(2, floor(q.t / 7)), q.x, q.y, q.f);
    if (e.tube) kit(e.tube.lie ? 'tube_lie' : 'tube_' + ((e.tube.t >> 2) & 3), e.tube.x, e.tube.y, f);
    if (e.aim) sightLine(ctx, e, cx, cy, G);
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy, f);
    const h = pt(e, F, 'head'); if (e.openT > 0 && h && !/^(fall|open|rise|guard|eclipse|snap)$/.test(e.st) && !e.dying) kit((P2 ? 'rslip_' : 'slip_') + ((e.t >> 3) & 1), e.x + e.face * h[0], e.y + h[1], f);
    for (const g of e.figs) figure(ctx, e, g, cx, cy, kit);   // (before him: no star of it is ever hidden behind his cloak)
    if (e.beam) beam(ctx, e, cx, cy, G, kit);
    if (e.vd) { const v = e.vd; kit(v.bad ? 'void_x' : `void_${v.k}${floor(e.t / 5) % 3}`, v.x, v.y, false); }
    if (e.ring) for (const m of e.ring) { kit('blood_' + LIT[((e.t >> 4) + m.i * 2) % LIT.length], m.x, m.y); }
    if (e.ball) { const b = e.ball; kit('ball_' + (((round(b.r / 9) % 6) + 6) % 6), b.x, b.y - 11); }
    for (const q of e.fx) kit((q.red ? 'ember_' : 'star_') + min(q.k, max(0, floor((q.life - q.t) / 5))), q.x, q.y);
  },

  die(e, F) {
    quit(e, F); e.st = 'dying'; e.tm = 0; e.harmless = true; e.camX = null; e.ph = 2; e.atlas = RED; F.need(RED); F.anim(e, 'death', true); e.dim = 0; e.vy = 0; e.vx = 0; e.up = 0;
    F.shake(10); F.sfx('groan'); const [x, y] = world(e, F, 'handF'); e.tube = { x, y: y - 10, vx: -e.face * 1.9, vy: -3.2, t: 0 }; e.bed = bed(e, F);
    return true;
  },
  dieThink(e, F) {
    if (!F.an(e)) { e.at = 0; return; }   // (his last sheet is on its way)
    const tm = ++e.tm, k = at(F, e, 'knee'); tick(e, F); setBox(e, F); if (e.up) e.up++;
    // down off the air for good, to where there is room for him to lie
    const d = e.bed.x - e.x; if (e.at < at(F, e, 'stars')) e.x += F.clamp(d, -2.6, 2.6);
    if (e.y < e.bed.y || abs(d) > 1) { if (e.y < e.bed.y) { e.vy = min(6, e.vy + 0.3); e.y = min(e.bed.y, e.y + e.vy); } if (e.at >= k - 1) e.at = k - 2; }
    if (e.at === k) { F.shake(10); F.sfx('thud'); F.spawnFx('dust', e.x - 20, e.y - 2); F.spawnFx('dust', e.x + 24, e.y - 2); }
    // the stars leave him
    const s = at(F, e, 'stars'); if (e.at === s) { F.sfx('rise'); e.up = 1; }
    if (e.at >= s && e.at < at(F, e, 'out') && e.at % 3 === 0) { const [x, y] = world(e, F, 'chest'); spark(e, x - e.face * F.rnd(0, 46), y + F.rnd(-6, 40), F.rnd(-0.5, 0.5), -F.rnd(1.6, 3.4), F.irnd(60, 110), F.irnd(1, 3), 0); }
    if (is(F, e, 'out')) { F.sfx('gasp'); F.sfx('candle'); const [x, y] = world(e, F, 'head'); for (let i = 0; i < 9; i++) spark(e, x + cos(i * 0.7) * 12, y + sin(i * 0.7) * 12, cos(i * 0.7) * 1.4, sin(i * 0.7) * 1.4, 18, 1); }
    if (is(F, e, 'drop')) { const [x, y] = world(e, F, 'head'); e.ball = { x, y: y + 11, vx: e.face * 1.5, vy: -0.4, r: 0 }; F.sfx('creak'); }
    if (is(F, e, 'down')) F.sfx('groan'); if (is(F, e, 'thud')) { F.shake(12); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 40, e.y - 2); F.spawnFx('dust', e.x - e.face * 30, e.y - 2); } if (is(F, e, 'rest')) F.sfx('toll');
    if (F.done(e)) { e.at = 99999; if (tm > 330) { e.box = [e.x, -999, 1, 1]; e.st = 'remains'; e.remains = e.noBar = e.harmless = true; } }   // (never gone: he lies there from now on, and his stars are home)
  },
}, { atk: (e) => MOVES.test(e.st), reel: (e) => /^(fall|open|snap)$/.test(e.st), hug: 0.1, hugN: 200, dmg: 0.13, floor: (e) => e.fl,
  glint: (e) => [e.x + (e.hd ? e.hd[0] * e.face : 0), e.y + (e.hd ? e.hd[1] : -150) - 26] });

// ---------------------------------------------------------------- helpers
const LIT = [0, 1, 2, 1, 0, 7, 6, 7];   // a moon's quarters as it goes round (never quite dark: it is to be seen coming)
function go(e, F, st, clip = st) { e.st = st; e.tm = 0; e.vx = 0; if (st === 'fall') e.vy = 0; e.atlas = e.ph === 2 ? RED : MAN; F.anim(e, clip, true); e.hitOnce = false; }
function rest(e, F, n) { go(e, F, 'recover', 'idle'); e.hold = n; }
// whatever of his is about to happen does not
function quit(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; for (const r of F.G.runes || []) if (r.lord === e) r.t = r.n; e.figs = []; e.moons = []; e.aim = e.beam = e.vd = e.ring = e.cue = e.cueSafe = null; }
const rune = (e, F, x, y, n, w) => { const r = F.rune(x, y, n, { w }); r.lord = e; return r; };
// the star of a warning rides on what it warns of: k, an anchor of his (or a point), told n ticks before
const tipOf = (q, r = 9) => [q[0] - r, q[1] - r, r * 2, r * 2];
function star(e, F, kind, n, k) { const q = typeof k === 'string' ? pt(e, F, k) : k; e.tgK = typeof k === 'string' ? k : null; return F.telegraph(e, kind, n, { hold: false, socket: true, tip: tipOf(q || [0, -100]) }); }
function mark(e, F) { if (e.tg && e.tgK) { const q = pt(e, F, e.tgK); if (q) e.tg.tip = tipOf(q); } }
function spark(e, x, y, vx, vy, life, k = 1, red = e.ph === 2 ? 1 : 0) { if (e.fx.length < 90) e.fx.push({ x, y, vx, vy, t: 0, life, k, red }); }
function setBox(e, F) { const h = pt(e, F, 'head'), q = pt(e, F, 'hip'); if (!h || !q) { e.box = [e.x - 15, e.y - 112, 30, 104]; return; } e.hd = h; const cx = e.x + e.face * F.clamp((h[0] + q[0]) / 2, -18, 22), top = F.clamp(-h[1] + 6, 70, 116); e.box = [cx - 16, e.y - top, 32, top - 8]; }
const slide = (e, F, v) => { e.x = F.clamp(e.x + v, 46, F.G.rw - 46); };
// what is under him: a floor, or a ledge
const under = (e, F) => F.floorAt(e.x, e.y - 6, F.G.rh, true) ?? e.fl;
// the level he walks at: Straker's, but never sunk in the stone
function level(e, F, v) { const g = F.floorAt(e.x, e.gy - 40, F.G.rh, false) ?? e.gy, ty = F.clamp(min(e.gy, g), 150, F.G.rh - 20), d = ty - e.y; e.vy += (F.clamp(d * 0.09, -v, v) - e.vy) * 0.25; if (abs(d) < 1) { e.y = ty; e.vy = 0; } else e.y += e.vy; return abs(d); }
// flat floor as long as he is, for him to lie on
function bed(e, F) {
  const flat = (x) => { const g = F.floorAt(x, e.y - 6, F.G.rh, false); if (g === null) return null; for (const o of [-64, -32, 40, 80, 118]) if (F.floorAt(x + o * e.face, e.y - 6, F.G.rh, false) !== g || x + o * e.face < 24 || x + o * e.face > F.G.rw - 24) return null; return g; };
  for (let d = 0; d < 420; d += 8) for (const s of [1, -1]) { const x = e.x + s * d, g = flat(x); if (g !== null) return { x, y: g }; } return { x: e.x, y: under(e, F) };
}
// what is loose in the room, one tick of it
function tick(e, F) {
  for (const q of e.fx) { q.t++; q.x += q.vx; q.y += q.vy; } e.fx = e.fx.filter((q) => q.t < q.life); for (const q of e.treads) q.t++; e.treads = e.treads.filter((q) => q.t < 21); for (const g of e.figs) g.t++; e.figs = e.figs.filter((g) => !g.off || g.t - g.off < 18);
  const drop = (q, h, b) => { const g = F.floorAt(q.x, q.y - 12, F.G.rh, false) ?? e.fl; q.vy += 0.3; q.x += q.vx; q.y += q.vy; if (F.solid(q.x + sign(q.vx) * 12, q.y - 14)) q.vx *= -0.5; if (q.y >= g && q.vy > 0) { q.y = g; if (q.vy > 1.6 && (q.n = (q.n || 0) + 1) <= b) { q.vy *= -0.42; q.vx *= 0.8; F.sfx(h); F.shake(2); return false; } q.vy = 0; return true; } return false; };
  const b = e.ball; if (b && !b.lie) { b.r += b.vx * 1.1; if (drop(b, 'ting', 3)) { b.vx *= 0.965; if (abs(b.vx) < 0.08) b.lie = 1; } }
  const u = e.tube; if (u && !u.lie) { u.t++; if (drop(u, 'clang', 1)) { u.lie = 1; F.sfx('clank'); F.spawnFx('dust', u.x, u.y - 2); } }
}
// a step on the air: the star it left there goes out behind it
function trod(e, F) { const i = F.frame(e); if (i === e.lastF) return; e.lastF = i; const k = i === 4 ? 'footN' : i === 0 ? 'footF' : null; if (!k) return; const [x, y] = world(e, F, k); e.treads.push({ x, y: y + 1, t: 0, red: e.ph === 2, f: e.face < 0 }); if (e.y < e.fl - 6 || i === 0) F.sfx('step'); }

// ---------------------------------------------------------------- he walks, and picks what he will do
// where in his stride his feet are as they are when he stands: he starts from there, and brings them back there (the short way) before he stops. [tick, how long, the whole stride]
const STAND = { walk: [18, 6, 48], back: [20, 5, 40] };
function walk(e, F, P2) {
  const p = F.p, dx = p.x - e.x, ad = abs(dx), sp = P2 ? 2.1 : 1.6;
  if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6) { go(e, F, 'guard'); return; }
  const off = level(e, F, sp);
  if (sign(dx) !== e.face && ad > 14) { go(e, F, 'turn'); return; }
  // he likes a glass's length between them: comes on till he has it, and steps back when he has not
  if (e.tx == null) e.tx = F.irnd(NEAR - 14, NEAR + 34); const s = sign(dx) || e.face, room = s > 0 ? e.x - 50 : F.G.rw - 50 - e.x, want = ad > e.tx + 8 ? 1 : ad < e.tx - 30 && room > 30 ? -1 : 0;
  e.vx += (want * s * (want < 0 ? sp * 0.8 : sp) - e.vx) * 0.16; if (abs(e.vx) < 0.12) e.vx = 0; slide(e, F, e.vx);
  const v = max(abs(e.vx), abs(e.vy) * 0.8); if (v > 0.3) { const n = e.vx * e.face < -0.2 ? 'back' : 'walk'; if (e.anim !== n) { F.anim(e, n, true); e.wk = STAND[n][0]; } e.wk += v / 1.75; e.at = floor(e.wk); trod(e, F); }   // (his legs go as he goes)
  else if (STAND[e.anim]) { const [r, w, l] = STAND[e.anim], d = (((r + w / 2 - (e.wk % l)) % l) + l * 1.5) % l - l / 2; if (abs(d) <= w / 2) F.anim(e, 'idle'); else { e.wk = (e.wk + l + sign(d) * 1.4) % l; e.at = floor(e.wk); trod(e, F); } } else F.anim(e, 'idle');
  if (--e.cd > 0 || e.counterArt || p.dead) return; if (!inView(e, F, 30)) { e.cd = 4; return; }   // (out of sight on a small screen he only comes on)
  const flat = off < 10 && abs(p.y - e.y) < 60; let opts;
  if (!flat) opts = off > 60 ? [] : ['sight', 'cast']; else if (ad < 62) opts = ['twirl', 'twirl', 'low', P2 ? 'cast' : 'twirl']; else if (ad < 152) opts = ['high', 'low', 'cast', 'moons', 'sight', 'high', 'low']; else opts = ad < 260 ? ['sight', 'cast', 'moons'] : ['sight'];
  if (e.tm > 200 && !opts.length) opts = ['cast', 'sight']; if (!opts.length) return;
  if (P2 && e.n >= 3 && flat && ad < 260) opts = ['eclipse']; const pool = opts.filter((k) => k !== e.last[0] && !(k === e.last[1] && opts.length > 3)); let c = (pool.length ? pool : opts)[F.irnd(0, (pool.length ? pool : opts).length - 1)];
  if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
  e.last.unshift(c); e.last.length = 2; e.n = c === 'eclipse' ? 0 : e.n + 1; e.tx = null; begin(e, F, c, P2);
}
// the first tick of a move: what is told, and for how long
function begin(e, F, c, P2) {
  const f = sign(F.p.x - e.x) || e.face; e.face = f;
  if (c === 'high') { go(e, F, c); F.sfx('creak'); star(e, F, 'glint', at(F, e, 'out'), 'lens'); }
  else if (c === 'low') { go(e, F, c); F.sfx('creak'); star(e, F, 'heavy', at(F, e, 'round'), 'nose'); }
  else if (c === 'twirl') { go(e, F, c); F.sfx('swing'); star(e, F, 'glint', at(F, e, 'open'), 'head'); }
  else if (c === 'cast') { go(e, F, c); F.sfx('cast'); e.round = 0; e.sign = null; }
  else if (c === 'sight') { go(e, F, c, 'lift'); F.sfx('creak'); e.shots = 0; e.stage = 'lift'; }
  else if (c === 'moons') { go(e, F, c, 'call'); F.sfx('cast'); e.moons = []; e.stage = 'call'; }
  else { go(e, F, 'eclipse', 'take'); F.sfx('gasp'); e.stage = 'take'; }
  void P2;
}
// ---------------------------------------------------------------- the stars he hangs on the air
const groundAt = (F, x, y) => F.floorAt(x, y - 60, F.G.rh, false) ?? y;
function hang(e, F, kind) {
  const p = F.p, q = FIGURES[kind], x0 = F.clamp(p.x + (kind === 'crown' ? 0 : F.irnd(-16, 16)), 160, F.G.rw - 160), f = e.face; let S = q.stars.map(([x, h], i) => { const X = x0 + x, y = min(e.gy, groundAt(F, X, e.gy)); return { x: X, y: y - h, g: y, low: q.low.includes(i) }; }); if (f < 0) S = S.reverse();   // (he draws it from his own side)
  return { S, t: 0, drawn: 0, off: 0, hot: 0, red: e.ph === 2, kind };
}
function cast(e, F, P2) {
  const n = e.at, a = at(F, e, 'fling'), d = at(F, e, 'draw'), c = at(F, e, 'clench'); let g = e.figs[e.figs.length - 1];
  if ((n === a && !e.round) || (e.round && e.fresh)) {   // out they go
    e.fresh = false; const K = Object.keys(FIGURES).filter((k) => k !== e.sign && k !== (e.round ? null : e.kind0)); e.sign = e.want || K[F.irnd(0, K.length - 1)]; e.want = null; if (!e.round) e.kind0 = e.sign; g = hang(e, F, e.sign); const [x, y] = world(e, F, 'handN'); g.x = x; g.y = y; e.figs.push(g); F.sfx('shot'); F.sfx('glint');
    const T = c - n; for (const s of g.S) if (s.low) rune(e, F, s.x, s.g, T + 4, 56);
  }
  if (!g || g.off) { if (F.done(e)) rest(e, F, P2 ? 5 : 9); return; }
  const L = g.S.length - 1; if (n >= d && n < c && !g.hot) { const k = min(L, ((n - d) / (c - d - 10)) * L); if (floor(k) > floor(g.drawn)) F.sfx('tick'); g.drawn = max(g.drawn, k); }
  if (n === c - 12) star(e, F, 'heavy', 12, 'handN');
  if (n === c) { g.hot = 1; g.drawn = L; e.hitOnce = false; F.sfx('door'); F.sfx('hiss'); F.shake(5); }
  if (g.hot) { g.hot++; if (g.hot < 11 && !e.hitOnce) burn(e, F, g); if (g.hot === 13) { g.off = g.t; for (const s of g.S) spark(e, s.x, s.y, F.rnd(-0.5, 0.5), 0.6, 26, 2); if (P2 && !e.round) { e.round = 1; e.fresh = true; e.at = d - 1; } } }
}
// the lines, while they burn
function burn(e, F, g) { for (let i = 0; i < g.S.length - 1; i++) { const a = g.S[i], b = g.S[i + 1], n = ceil(hypot(b.x - a.x, b.y - a.y) / 6); for (let k = 0; k <= n; k++) if (zap(F, a.x + (b.x - a.x) * k / n - 3, a.y + (b.y - a.y) * k / n - 3, 6, 6, dmg(e, F, 'line'), e.x)) { e.hitOnce = true; return; } } }
// a line of whole pixels from a to b as runs, w thick
function line(ctx, x0, y0, x1, y1, w, c, dash = 0, ph = 0) {
  x0 = round(x0); y0 = round(y0); x1 = round(x1); y1 = round(y1); const dx = x1 - x0, dy = y1 - y0, n = max(abs(dx), abs(dy)) || 1, flat = abs(dx) >= abs(dy), h = w >> 1; ctx.fillStyle = c; let s = null, r = 0; const put = (v, u, l) => (flat ? ctx.fillRect(dx < 0 ? v - l + 1 : v, u - h, l, w) : ctx.fillRect(u - h, dy < 0 ? v - l + 1 : v, w, l));
  for (let i = 0; i <= n; i++) { const X = round(x0 + dx * i / n), Y = round(y0 + dy * i / n), v = flat ? X : Y, u = flat ? Y : X, on = !dash || (((i - ph) % (dash * 2)) + dash * 2) % (dash * 2) < dash; if (s && on && s[1] === u) r++; else { if (s) put(s[0], s[1], r); s = on ? [v, u] : null; r = 1; } } if (s) put(s[0], s[1], r);
}
function figure(ctx, e, g, cx, cy, kit) {
  const C = g.red ? HOT : PALE, k = min(1, g.t / 9), q = 1 - (1 - k) * (1 - k), P = g.S.map((s) => ({ x: g.x + (s.x - g.x) * q, y: g.y + (s.y - g.y) * q })), T = g.off ? g.t - g.off : 0, hot = g.hot && !g.off;
  if (k >= 1) for (let i = 0; i < P.length - 1; i++) { const u = min(1, g.drawn - i); if (u <= 0) break; const a = P[i], b = P[i + 1], x0 = a.x - cx, y0 = a.y - cy, x1 = a.x + (b.x - a.x) * u - cx, y1 = a.y + (b.y - a.y) * u - cy;
    if (hot) { line(ctx, x0, y0, x1, y1, g.hot < 8 ? 7 : 5, C[1]); line(ctx, x0, y0, x1, y1, g.hot < 8 ? 5 : 3, C[2]); line(ctx, x0, y0, x1, y1, g.hot < 8 ? 3 : 1, C[3]); } else if (T) { if (T < 12) line(ctx, x0, y0, x1, y1, 1, C[T < 6 ? 1 : 0], T < 4 ? 0 : 3, i * 2); } else { line(ctx, x0, y0, x1, y1, 1, C[2]); } }
  const n = hot ? 4 : T ? max(0, 2 - floor(T / 6)) : 3; if (T < 16) P.forEach((s, i) => kit((g.red ? 'ember_' : 'star_') + (hot ? 4 : !T && i <= g.drawn && k >= 1 ? n : max(0, n - 1)), s.x, s.y));
}
// ---------------------------------------------------------------- down the glass
function sight(e, F, P2) {
  const p = F.p;
  if (e.stage === 'lift') { slide(e, F, abs(p.x - e.x) < 90 ? -e.face * 1.2 : 0); if (!F.done(e)) return; e.stage = 'aim'; e.tm = 1; F.anim(e, 'aim', true); e.sa = 20; F.sfx('tick'); }
  if (e.stage === 'stow') { e.aim = e.beam = null; if (F.done(e)) rest(e, F, P2 ? 5 : 9); return; }
  const track = TRACK[P2 ? 1 : 0], t = e.tm - 1, n = (a) => F.clamp(round((a - AIM0) / STEP), 0, AIMS - 1);
  if (t <= track) { const o = world(e, F, 'lens', [80, -120]), want = F.clamp(atan2(p.y - (p.state === 'crouch' ? 18 : 28) - o[1], max(6, (p.x - o[0]) * e.face)) * 180 / PI, AIM0, 66); e.sa += F.clamp(want - e.sa, -2.2, 2.2); if (t === track) { F.sfx('glint'); star(e, F, 'heavy', LOCK, 'lens'); } }
  const k = n(e.sa), hot = t >= track + LOCK; const nm = hot ? 'fire' : 'aim'; if (e.anim !== nm) F.anim(e, nm, true); e.at = k * 20 + 5;
  // the line from the glass along the sight to the first wall
  const [x0, y0] = world(e, F, 'lens', [80, -120]), a = e.sa * PI / 180, ux = cos(a) * e.face, uy = sin(a); let L = 0; while (L < 900) { const x = x0 + ux * L, y = y0 + uy * L; if (F.solid(x, y) || x < 0 || x > F.G.rw || y < 0 || y > F.G.rh) break; L += 4; }
  const S = { x0, y0, ux, uy, L, lock: t >= track };
  if (!hot) { e.aim = S; e.beam = null; return; }
  const b = t - track - LOCK; if (b === 0) { F.sfx('shot'); F.shake(5); e.hitOnce = false; e.x -= e.face * 3; } e.aim = null; e.beam = { ...S, t: b };
  if (b < FIRE - 4 && !e.hitOnce) for (let d = 10; d < L; d += 8) if (zap(F, x0 + ux * d - 5, y0 + uy * d - 5, 10, 10, dmg(e, F, 'beam'), x0)) { e.hitOnce = true; break; }
  if (b % 3 === 0) { spark(e, x0 + ux * (L - 4), y0 + uy * (L - 4), F.rnd(-1.6, 1.6), -F.rnd(0.4, 2.2), 18, 2); if (b % 6 === 0) F.debris(x0 + ux * L, y0 + uy * L - 3, 2, P2 ? HOT : ICE); }
  if (b >= FIRE) { e.beam = null; if (P2 && !e.shots++) { e.tm = 14; e.face = sign(p.x - e.x) || e.face; F.anim(e, 'aim', true); F.sfx('tick'); } else { e.stage = 'stow'; F.anim(e, 'stow', true); } }
}
function sightLine(ctx, e, cx, cy) { const a = e.aim, C = e.ph === 2 ? HOT : PALE, x0 = a.x0 - cx, y0 = a.y0 - cy, x1 = a.x0 + a.ux * a.L - cx, y1 = a.y0 + a.uy * a.L - cy; if (a.lock) { line(ctx, x0, y0, x1, y1, 3, C[0]); line(ctx, x0, y0, x1, y1, 1, C[3]); } else line(ctx, x0, y0, x1, y1, 1, C[(e.t >> 3) & 1 ? 2 : 1], 4, (e.t >> 1) % 8); }
function beam(ctx, e, cx, cy, G, kit) {
  const b = e.beam, C = e.ph === 2 ? HOT : PALE, t = b.t, w = t < 7 ? 13 : t < 14 ? 11 : t < 18 ? 7 : t < 21 ? 3 : 1, x0 = b.x0 + b.ux * 4 - cx, y0 = b.y0 + b.uy * 4 - cy, x1 = b.x0 + b.ux * b.L - cx, y1 = b.y0 + b.uy * b.L - cy;
  if (w > 9) line(ctx, x0, y0, x1, y1, w, C[0]); if (w > 5) line(ctx, x0, y0, x1, y1, w - 4, C[1]); if (w > 2) line(ctx, x0, y0, x1, y1, max(1, w - 6), C[2]); line(ctx, x0, y0, x1, y1, max(1, w - 10), C[3]);
  if (t < 18) { kit((e.ph === 2 ? 'ember_' : 'star_') + (t & 2 ? 4 : 3), b.x0 + b.ux * 6, b.y0 + b.uy * 6); kit((e.ph === 2 ? 'ember_' : 'star_') + (t & 2 ? 3 : 4), b.x0 + b.ux * (b.L - 3), b.y0 + b.uy * (b.L - 3)); }
}
// ---------------------------------------------------------------- the moons
const loose = (ctx, e, F, n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, round(x), round(y), flip, null); e.atlas = a; };
const moonPic = (P2, s) => (P2 ? 'blood_' : 'moon_') + LIT[((s.t >> 4) + s.i * 3) % LIT.length];
// he is outside the ring, striking the moon inward: the moon stands between him and the middle of its round, and he stands more than 64 px out from it, his feet on the floor
const outside = (e, F, m, c) => { const p = F.p, cx = c ? c.x : e.x; return p.onGround && sign(m.x - cx) === sign(p.x - cx) && abs(p.x - cx) > max(abs(m.x - cx) + 8, 64); };
function moons(e, F, P2) {
  const p = F.p, n = P2 ? 5 : 3, every = P2 ? EVERY - 7 : EVERY, away = P2 ? SEND - 5 : SEND, tm = e.tm; level(e, F, 0.5);
  if (e.stage === 'call') { if (is(F, e, 'open')) { F.sfx('shot'); F.shake(3);
    for (let i = 0; i < n; i++) { const m = F.shoot(e, { x: e.x, y: e.y - 74, r: -999, dmg: dmg(e, F, 'moon'), life: 2000, ghost: true, pierce: true, i, own: true, draw: (ctx, s, sx, sy) => { if (s.flash) loose(ctx, e, F, (P2 ? 'rhalo_' : 'halo_') + min(2, floor((s.t - s.flash) / 7)), sx, sy); loose(ctx, e, F, moonPic(P2, s), sx, sy); } });
      m.think = (s) => { if (s.free) return; if (s.up) { s.up++; const q = min(1, s.up / 7), X = e.x + e.face * 62, Y = e.y - 98; s.x += (X - s.x) * 0.3 * q; s.y += (Y - s.y) * 0.3 * q; return; } const k = min(1, s.t / 40), R = (P2 ? 70 + sin(s.t * 0.025) * 52 : 58) * k, a = s.t * (P2 ? 0.03 : 0.035) + (s.i / n) * PI * 2; s.x = e.x + cos(a) * R; s.y = e.y - 70 + sin(a) * R * 0.8; s.r = s.t > 30 ? (P2 ? 9 : 7) : -999; }; e.moons.push(m); } }
  if (F.done(e)) { e.stage = 'spin'; F.anim(e, 'moons'); } }
  // THE ASTROLABE: a moon on its round, cut by his blade from outside the ring, goes back into the Seer and breaks on him
  e.cue = null; for (const m of e.moons) { if (m.free || m.dead || m.back || m.t < 30) continue; e.cue = e.cue || [m.x, m.y, sign(m.x - e.x) || 1];
    if (outside(e, F, m) && struck(e, F, [m.x - 11, m.y - 11, 22, 22], 'moon' + m.i)) { m.back = m.free = true; m.flash = 0; m.dmg = 0; m.r = -999; F.sfx('glint'); F.sfx('ting'); F.freeze(3); spark(e, m.x, m.y, 0, 0, 14, 3);
      m.think = (s, F2) => { const dx = e.x - s.x, dy = e.y - 74 - s.y, d = hypot(dx, dy) || 1; s.vx = (dx / d) * 6.5; s.vy = (dy / d) * 6.5; if (s.t % 2 === 0) spark(e, s.x, s.y, 0, 0, 12, 1); if (d < 12) { s.dead = true; shatter(e, F2, s.x, s.y); } }; } }
  if (e.st !== 'moons') return; if (e.stage === 'spin') slide(e, F, F.clamp((e.home - e.x) * 0.004, -0.4, 0.4));
  const k = floor((tm - SPIN) / every), t = (tm - SPIN) % every;
  if (tm >= SPIN && k < e.moons.length) { const m = e.moons[k]; e.stage = 'send';
    if (t === 0) { e.face = sign(p.x - e.x) || e.face; if (k) F.anim(e, 'flick', true); if (!m.dead && !m.back) { m.flash = m.t; m.up = 1; F.sfx('tick'); } } if (!k && t === 4) { F.anim(e, 'flick', true); e.at = at(F, e, 'up'); }
    if (t === away && !m.dead && !m.back) { const dx = p.x - m.x, dy = p.y - 28 - m.y, d = hypot(dx, dy) || 1, sp = P2 ? 3.8 : 3.2; m.free = true; m.flash = 0; m.vx = (dx / d) * sp; m.vy = (dy / d) * sp; m.home = 0.025; m.life = m.t + 220; m.ghost = false; m.pierce = false; m.onEnd = (s, F2) => { if (s.t < s.life) chips(e, F2, s.x, s.y); }; F.sfx('dash'); } }
  if (tm === SPIN + n * every + 6) { e.stage = 'shut'; F.anim(e, 'close', true); }
  e.cueSafe = !!e.cue;   // (for the bots: a moon to strike)
  if (tm > SPIN + n * every + 36) { e.moons = []; e.cue = e.cueSafe = null; rest(e, F, P2 ? 5 : 9); }
}
const shard = (red) => (ctx, s, sx, sy, F) => { const k = ((round(atan2(s.vy, s.vx) / (PI * 2) * 16) % 16) + 16) % 16; loose(ctx, s.from || s.lord, F, (red ? 'rshard_' : 'shard_') + k, sx, sy); };
// a moon breaks on something: three low splinters of it skip out
function chips(e, F, x, y) {
  F.shake(3); F.sfx('candle'); F.sfx('thud'); F.debris(x, y - 2, 6, e.ph === 2 ? HOT : NIGHT);
  for (const [vx, vy] of [[-2.2, -2.6], [2.2, -2.6], [0.4, -3.6]]) F.shoot(e, { x, y: y - 4, vx, vy, g: 0.2, r: 3, dmg: dmg(e, F, 'bit'), life: 60, parry: true, lord: e, draw: shard(e.ph === 2) });
}
// a moon home in him: the others go out, the eclipse (if he was at it) dies, and down he comes
function shatter(e, F, x, y) {
  F.shake(6); F.sfx('door'); F.sfx('candle'); F.freeze(5); F.debris(x, y, 14, e.ph === 2 ? HOT : NIGHT); for (let i = 0; i < 12; i++) spark(e, x, y, cos(i * 0.524) * 2.4, sin(i * 0.524) * 2.4, 22, 2);
  for (const m of e.moons) if (!m.dead && !m.back) { m.dead = true; spark(e, m.x, m.y, 0, -0.6, 20, 3); }
  e.moons = []; e.ring = null; e.cue = e.cueSafe = null; e.aim = e.beam = null; if (e.vd) { e.vd.bad = 1; e.st = 'snap'; e.tm = 0; } else go(e, F, 'fall');
}
// ---------------------------------------------------------------- the eclipse: his own head, hung on the air
function eclipse(e, F) {
  const p = F.p, tm = e.tm, off = level(e, F, 1.4); void off;
  if (e.stage === 'take') { if (is(F, e, 'grip')) F.sfx('creak'); if (is(F, e, 'gone')) { F.sfx('rise'); const [x, y] = world(e, F, 'handN', [40, -160]); e.vd = { x: x + e.face * 8, y: y - 10, k: 0, t: 0 }; e.ring = [0, 1, 2].map((i) => ({ i, x: e.vd.x, y: e.vd.y })); e.tm = 1; e.stage = 'hang'; } return; }
  const v = e.vd; if (!v) { if (e.stage !== 'burst' || F.done(e)) rest(e, F, 12); return; } v.t++;
  if (e.stage === 'hang') { if (F.done(e) && e.anim === 'take') F.anim(e, 'hang');
    const X = e.x + e.face * 78, Y = e.y - 104; v.x += (X - v.x) * 0.1; v.y += (Y - v.y) * 0.1; v.k = min(3, floor(v.t / 24)); if (v.t % 24 === 0 && v.t < 80) F.sfx('groan');
    // three moons hold it on its round; one cut out of it is knocked into it, and the eclipse breaks on him
    e.cue = null; for (const m of e.ring) { if (m.back) continue; const a = v.t * 0.04 + (m.i / 3) * PI * 2, R = 40 + min(1, v.t / 30) * 18; m.x = v.x + cos(a) * R; m.y = v.y + sin(a) * R * 0.86; if (v.t < 18) continue; e.cue = e.cue || [m.x, m.y, sign(m.x - v.x) || 1]; if (outside(e, F, m, v) && struck(e, F, [m.x - 11, m.y - 11, 22, 22], 'emoon' + m.i)) { m.back = true; F.sfx('glint'); F.sfx('ting'); F.freeze(3); } }
    for (const m of e.ring) if (m.back) { const dx = v.x - m.x, dy = v.y - m.y, d = hypot(dx, dy) || 1; m.x += (dx / d) * 6.5; m.y += (dy / d) * 6.5; if (d < 10) { shatter(e, F, m.x, m.y); return; } } e.cueSafe = !!e.cue;
    if (v.t > 22 && v.t < 94 && !p.dead && p.state !== 'dash') { const dx = v.x - p.x, s = sign(dx); if (abs(dx) > 30 && !F.wallAt(p.x + s * 0.7, p.y, 6, 40)) p.x += s * 0.7; }   // it draws him
    if (v.t % 2 === 0) { const a = F.rnd(0, PI * 2), r = 130; spark(e, v.x + cos(a) * r, v.y + sin(a) * r * 0.8, -cos(a) * 3.6, -sin(a) * 2.9, 30, v.t % 4 ? 0 : 1); }
    if (v.t >= 96) { e.stage = 'burst'; e.tm = 1; F.anim(e, 'burst', true); e.ring = null; e.cue = e.cueSafe = null; const [hx, hy] = [v.x - e.x, v.y - e.y]; star(e, F, 'heavy', at(F, e, 'wide'), [hx * e.face, hy]); } return; }
  const w = at(F, e, 'wide'), second = w + 24, on = at(F, e, 'on');
  if (e.at === w || e.at === second) { F.shake(8); F.sfx('door'); F.sfx('shot'); if (e.at === w) F.freeze(4);
    for (let i = 0; i < 16; i++) { const a = ((i + (e.at === w ? 0 : 0.5) + [0, 0.14, -0.1, 0.06, -0.15][i % 5]) / 16) * PI * 2, ux = cos(a), uy = sin(a), r = 25 + [0, 9, 4, 12, 2][(i * 3) % 5]; F.shoot(e, { x: v.x + ux * r, y: v.y + uy * r, vx: ux * 2.9, vy: uy * 2.9, r: 4, dmg: dmg(e, F, 'shard'), life: 230, parry: true, lord: e, draw: shard(true) }); } }
  // and what is left of it goes home to his shoulders
  const home = second + 12; if (e.at > home && e.at < on) { v.k = max(0, 3 - floor((e.at - home) / 3)); const [hx, hy] = world(e, F, 'neck'), q = min(1, (e.at - home) / max(1, on - home)); v.x += (hx - v.x) * q * 0.4; v.y += (hy - 16 - v.y) * q * 0.4; }
  if (e.at === on) { e.vd = null; F.sfx('clank'); } if (F.done(e)) rest(e, F, 12); void tm;
}
// ---------------------------------------------------------------- the stars go home: into the disc he had scraped of them behind his dais, and the slit in his dome; and there they are from then on
const HOME = [[-34, 30, 2], [-14, 14, 1], [6, 26, 3], [28, 10, 1], [40, -12, 2], [18, -30, 1], [-8, -40, 2], [-32, -26, 1], [-46, 0, 1], [-2, -6, 1]], LINES = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]];
const SLIT = [[-20, 90, 2], [24, 96, 1], [-44, 160, 1], [-8, 176, 3], [34, 158, 2], [62, 214, 1], [-62, 232, 2], [-24, 250, 1], [16, 238, 1], [52, 286, 3], [-78, 304, 1], [-40, 318, 2], [2, 300, 2], [84, 322, 1], [26, 330, 1]];
function heaven(e, kit, cx, cy, G) {
  const u = e.up, X = 640, Y = 592, S = G.save && G.rw !== 1280 ? null : [...HOME.map(([x, y, k], i) => [X + x, Y - y, k, 60 + i * 9]), ...SLIT.map(([x, y, k], i) => [X + x, y, k, 80 + i * 7])]; if (!S) return;
  void LINES; for (let i = 0; i < S.length; i++) { const [x, y, k, t] = S[i]; if (u < t) continue; const n = u - t < 6 ? 3 : u - t < 14 ? max(2, k) : ((u + i * 37) >> 4) % 11 === 0 ? min(3, k + 1) : k; kit('star_' + n, x, y); } void cx; void cy;
}
