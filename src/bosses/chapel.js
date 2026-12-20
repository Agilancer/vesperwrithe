// The Hollow Abbess (art: tools/art/bosses/chapel.mjs, atlas boss_chapel). The last abbess of the castle's chapel: a
// black habit with no one in it, two and a half times his height, floating a hand's breadth off the nave floor; a
// porcelain mask with its eyes shut in a white wimple, porcelain hands afloat in the mouths of empty sleeves, a gilt
// crozier with a spiked foot. She floats at prayer until the portcullis falls, then keeps with Straker about the nave.
// THE HABIT IS EMPTY, and what is solid in it is all there is of her. A blade that only parts the cloth while she
// floats free bites a third (a grey number, a soft step, no flash); one on the mask (later the bell) bites half as deep
// again as a full blow; and once she is brought down (alight, or folded over the spoiled bell) the cloth bites in full.
// She does not hurt by touch, and a man on his feet who walks into her is put back out to the side he came from (only a
// slide goes under her hem; when she rises he walks under her). What keeps in her skirts she most often rises off and
// comes down on. One thing to read at a time: she folds her hands at prayer behind the house's guard (the Folded veil,
// pose pray: a blow from the air is turned) until its special has flown, and starts nothing new while a flame, a mote,
// a shard or a token of hers is still on its way to him (for a second and a half at most).
//   sweep    she comes close, heaves the crozier up over her shoulder in both hands and holds it as long as she likes
//            (16 to 34 ticks, hollow 16 to 28; the house's crimson rim runs round her for the last 15 or 16), then
//            brings it over and down so that the crook skims the floor before her: jump it (and cut at the mask as
//            she bows into it). Its own sign, at his feet: from the moment she heaves it up the spike grinds on the
//            stone, and dust and bright chips of it run along the floor before her, over the strip the crook will skim
//   wring    the crozier drawn back level across her and held (as long, with the same rim): then the empty habit winds
//            round on itself and the crook goes flat round the whole of her at a standing man's chest, before her and
//            then behind: crouch or slide under it (a jump is caught). Its own sign, at his chest: from the moment she
//            draws it back the wool creaks as it twists, and a draught runs round her at that height, before and behind
//   fan      a votive flame kindles in her raised palm (the tell), and she flings a fan of flames at him: stand in a
//            gap between them, get above or below the fan, or cut one out of it (below). Five flames, hollow seven and
//            faster. Only from as near as a phone shows her (inside 180; from further off she comes to him), never in
//            his face (inside 70), never while her hem still smokes
//   plunge   she rises into the vault over him with the crozier turned spike-down, hangs there (her shadow on the
//            floor, as wide as what comes down, is the tell), and drops: the spike and the whole empty weight of her.
//            Be out from under her. The spike stands in the stone and she has to wrench it out: the mask hangs low
//            then, a jump's height up: cut at it
// KINDLING (her own, the spine of the fight): a votive flame that meets his blade in flight (once it is ten ticks out of
// her palm) is not put out. It leaps onto the steel and rides it, burning in front of him (at the blade's tip in a
// swing, at his hand between) for five and a half seconds, guttering in the last; and the next blow he lands on her
// with it sets the empty wool alight: she burns, sinks to the floor and thrashes, beating at the hem with her sleeves,
// wide open (every blow bites in full, the fire takes its own share) until she has wrung the fire out. Then the
// scorched hem smokes for five seconds: it will not catch, and she kindles no fan. So her fan is the best opening in
// the fight for a man who will stand off for it, cut a flame out of it and carry it to her. Only her own flame kindles
// her: fire of his own (a blade of fire, the ember, a burning affliction) does not catch the wool, but a blade of fire
// holds a caught flame half as long again.
// At half her life the mask cracks under her hand and falls, and in the wimple there is only a violet dark with a
// bronze bell hanging in it. She is quicker, her fan is wider, and she has a new call:
//   toll     she bows until the bell swings clear of the hood, and hangs so (about fifty ticks: the tell); then she throws
//            herself open and it rings twice: the lancets shed some of their glass (each shard shows its shadow first),
//            and two rings of violet motes, each mote trailing its own streak, swell slowly out from her. Each ring has a
//            gap, always in the same place: the first opens round him where he stands (stand still), the second sends a
//            mote in low at him and opens just over it (jump a little before it reaches him). Both aim where he stood
//            as the bell rang.
//            THE BELL RUNG OUT OF TURN (her own): strike the bell while she is bowed (it hangs at his head, a stride
//            before her) and the note is spoiled: no ring goes out, and she folds over the hood and hangs there,
//            helpless, the bell low, for a long moment. Bronze does not burn: her flame on his blade dies on the bell
//            (one blow, one reward: the bell, or the wool)
// Dying: the bell's cord parts and it falls out of the hood and rolls away; the dark goes out, and with nothing left
// to hold it up the habit pours down empty on the floor, the crozier across it. (Hollow, the last thread of the wool
// parts to any blow: a cloth blow may end her.)
// The arena: the apse of the chapel, a long open floor under the glass, one tribune gallery on its brackets at each
// end (src/areas/chapel.js clears the rest of what arena() lays).
const T = 16, PORC = ['#6e6274', '#a89ea8', '#d8cfd0', '#fbf4ea'], HOLLOW = ['#4a1a5e', '#7a3088', '#b25ab4'], GLASS = ['#24408c', '#3d6cc0', '#9c1830', '#c08a1c', '#c2e2ff'], BRONZE = ['#6b4421', '#b58d3e', '#dcbf6c'],
  WOOL = ['#1a182c', '#28263e', '#3a3854', '#52506c'], FIRE = ['#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'];
const GUARD = { pray: 1, wake: 1, crack: 1 };
const FAST = { drift: 1, sweepUp: 1, sweep: 1, wringUp: 1, wring: 1, fanUp: 1, fan: 1, land: 1, pull: 1, tollUp: 1, toll: 1 };
const OPEN = { burn: 1, smother: 1, reel: 1 };   // brought down (alight, or folded over the spoiled bell): helpless, and the cloth bites in full
const AFLOAT = { rise: 1, hang: 1, plunge: 1 };   // up in the vault, and coming down: he walks under her
const HOVER = 14;    // how high her hem floats over what is under her
const LIT = [330, 495];   // how long a caught flame rides his blade (plain steel; a blade of fire)
// her numbers (ticks, whole and hollow; and shares of her attack)
const HOLD = { sweep: [[16, 34], [16, 28]], wring: [[16, 34], [16, 28]], cue: [16, 15], hang: [28, 18], stuck: [34, 22], burn: [84, 64], reel: [60, 54], toll: 38 };
const REST = { sweep: [16, 10], wring: [18, 12], fan: [20, 14], pull: [14, 8], toll: 16, reel: 12, smother: 10 };   // her breath between moves, whole and hollow
const DMG = { sweep: 1.0, wring: 0.95, plunge: 1.0, flame: 0.8, mote: 0.85, shard: 0.85 };
const CLOTH = 1 / 3, SOLID = 1.5, ASH = 300, AIR = 90, AFTER = 60, IN = 40, CATCH = 10, CLOSE = 70, FAR = 180, RING = 1.2;
let FX = null;   // the helpers, kept for incoming() (the core hands it none)
// what of hers is still on its way to Straker: a token of the house's volley, a flame or a mote not yet past him, a shard
// not yet down
const aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && (s.token || (s.shard && s.y < s.fy - 8) || ((s.flame || s.mote) && (F.p.x - s.x) * s.vx > 0 && Math.abs(F.p.x - s.x) < 320)));
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd, clip = state) { e.state = state; F.anim(e, clip, true); e.k = 0; e.fired = 0; e.lf = -1; e.harmless = !!OPEN[state]; if (cd !== undefined) e.cd = cd; }
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
// the floor or ledge under x, from y down
const ground = (F, x, y) => { const f = F.floorAt(x, y, F.G.rh); return f === null ? F.G.rh - 2 * T : f; };
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (j === 1 || ((i + j) & 1) === 0) ctx.fillRect(x + i, y + j, 1, 1); }   // on the floor's lit top, where it shows
const headBox = (h) => [h[0] - 17, h[1] - 19, 34, 38];

function body(e, F) {
  const h = pt(e, F, 'head'), w = pt(e, F, 'waist');
  if (!h || !w) { e.box = [e.x - 18, e.y - 150, 36, 150]; return; }
  // the trunk under the hood; bowed over, the box reaches out to the hood with her
  const top = Math.min(h[1] - 21, w[1] - 24), x0 = Math.min(h[0], w[0]), x1 = Math.max(h[0], w[0]), pad = Math.max(8, 18 - (x1 - x0) / 2);
  e.box = [x0 - pad, top, x1 - x0 + pad * 2, Math.max(24, e.y - top)];
}
// the habit hangs a hand's breadth off the stone, a curtain of wool: a man on his feet who walks into it is put back out
// to the side he came from (only a slide goes under her hem, and when she rises he walks under her)
function shove(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.dying || GUARD[e.state] || AFLOAT[e.state]) { e.pside = 0; return; }
  const hw = 6, x0 = b[0] - hw, x1 = b[0] + b[2] + hw, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y;
  if (!inX || !inY || p.state === 'slide') { if (!inX || p.state === 'slide') e.pside = Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; return; }
  let s = e.pside || Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; const need = s > 0 ? x1 - p.x : p.x - x0, v = Math.min(need, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(s * v)) { s = -s; e.pside = s; move(s * Math.min(4, s > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}
// glide toward (tx, ty), at most m a tick, kept inside the nave
function glide(e, F, tx, ty, m) {
  const [lo, hi] = bounds(F), dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
  if (d > 0.5) { const k = Math.min(1, m / d); e.x = F.clamp(e.x + dx * k, lo, hi); e.y = F.clamp(e.y + dy * k, 2 * T + 170, F.G.rh - 2 * T - 2); }
  return d;
}
// where she wants to float: beside him, at his height
function hoverAt(e, F, dist) { const p = F.p, side = Math.sign(e.x - p.x) || 1; return [p.x + side * dist, ground(F, p.x, p.y - 8) - HOVER]; }
// ease her hem to h over the floor under her (the blows that are measured from the floor need her there)
function settle(e, F, h = HOVER, m = 1.5) { const gy = ground(F, e.x, e.y - 6); e.y += F.clamp(gy - h - e.y, -m, m); return gy; }

// the fan of votive flames from her raised palm, aimed at him. A flame that meets his blade leaps onto it
function fan(e, F) {
  const p = F.p, h = pt(e, F, 'hand2') || [e.x + e.face * 50, e.y - 100], a0 = Math.atan2(p.y - 30 - h[1], p.x - h[0]);
  const n = e.p2 ? 7 : 5, step = e.p2 ? 0.2 : 0.24, sp = e.p2 ? 3.1 : 2.6;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i - (n - 1) / 2) * step, k = ((Math.round((a * 180) / Math.PI / 22.5) % 16) + 16) % 16;
    F.shoot(e, { x: h[0], y: h[1] - 8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 5, life: 220, flame: 1, dmg: Math.round(F.st(e).atk * DMG.flame), glow: 14,
      think: (s) => { const ab = F.atkBox(); if (ab && s.t > CATCH && F.overlap(ab, [s.x - 8, s.y - 8, 16, 16])) { s.dead = true; e.lit = LIT[F.p.atk && F.p.atk.el === 'fire' ? 1 : 0]; e.litAt = [s.x, s.y]; F.sfx('candle'); F.sfx('glint'); F.debris(s.x, s.y, 4, FIRE); F.freeze(3); } },
      draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'flame_' + k, sx, sy, false, null) });
  }
}
// a ring of motes swelling out from the bell: 24 of them, a step apart round from aim, but for those skip() leaves out
// (its gap)
function ring(e, F, aim, skip, which) {
  const h = pt(e, F, 'head') || [e.x, e.y - 130], n = 24;
  for (let j = -12; j < 12; j++) {
    if (skip(j)) continue;
    const a = aim + (j / n) * Math.PI * 2;
    F.shoot(e, { x: h[0] + Math.cos(a) * 10, y: h[1] + Math.sin(a) * 10, vx: Math.cos(a) * RING, vy: Math.sin(a) * RING, r: 4, life: 280, ghost: true, mote: which, dmg: Math.round(F.st(e).atk * DMG.mote),
      // the mote whole, and its streak behind it (the small mote twice, back along its way): a ring reads on a phone
      draw: (ctx, s, sx, sy) => { for (let j = 2; j > 0; j--) F.drawFrame(ctx, e, 'mote_1', Math.round(sx - s.vx * 5 * j), Math.round(sy - s.vy * 5 * j), false, null); F.drawFrame(ctx, e, 'mote_0', sx, sy, false, null); } });
  }
}
// a shard of the lancets' glass over x: its shadow on the floor first, then it falls and breaks
function shard(e, F, x) {
  const top = Math.max(2 * T + 10, F.G.cam.y - 10), fy = ground(F, x, top + 20), i = F.irnd(0, 3);
  F.shoot(e, { x, y: top, vx: 0, vy: 0, g: 0, r: 7, life: 400, ghost: true, tell: 42, shard: 1, fy, dmg: Math.round(F.st(e).atk * DMG.shard),
    think: (s) => { if (s.tell > 0) { s.tell--; s.vy = 0; s.y = top; if (!s.tell) { s.g = 0.3; F.sfx('candle'); } } else if (s.y >= fy - 6) s.dead = true; },
    onEnd: (s) => { F.debris(s.x, fy - 3, 6, GLASS); F.sfx('hit'); },
    draw: (ctx, s, sx, sy) => { const k = s.tell > 0 ? (42 - s.tell) / 42 : 1; shadow(ctx, sx, sy + (fy - s.y), Math.round(4 + k * 7)); if (s.tell <= 0) F.drawFrame(ctx, e, 'glass_' + ((i + Math.floor(s.t / 4)) % 4), sx, sy, false, null); } });
}
// the sweep's own sign, at his feet: dust runs along the floor before her, out over the strip the crook will skim
// (with a few bright chips of the stone kicked up out of it, the game's own shaped motes, so it reads on grey flags)
const CHIP = [[0, 0, 2], [0, 1, 2]];
function dust(e, F, k) {
  if (k % 3 !== 1) return;
  const i = ((k / 3) | 0) % 6, x = e.x + e.face * (40 + i * 22), P = F.G.parts;
  F.spawnFx('dust', x, e.fy, { flip: e.face < 0 }); F.spawnFx('dust', x + e.face * 9, e.fy, { flip: e.face > 0 });
  if (P && P.length < 470) for (let j = 0; j < 3; j++) P.push({ x: x + e.face * (j * 5 - 2), y: e.fy - 2, vx: e.face * (j - 1 + (i & 1) * 0.4) * 0.7, vy: -1.6 - ((i + j) % 3) * 0.4, g: 0.2, s: 2, life: 16, soft: true, c: j === 1 ? BRONZE[2] : PORC[3 - (j >> 1)], sh: CHIP });
}
// the wring's own sign, at his chest: a draught that runs round her at the height the crook will go, before and behind
// (six streaks of it on a flat ring, each a long line over a short one; the far side drawn before her, dim, and the near
// side after her, pale)
function draught(ctx, e, sx, sy, near) {
  if (e.state !== 'wringUp' && e.state !== 'wringHold') return;
  const k = e.k + (e.state === 'wringHold' ? e.k0 || 0 : 0), y = sy + (e.fy - e.y) - 51, R = Math.min(100, 40 + k * 3);
  for (let i = 0; i < 6; i++) {
    const a = k * 0.15 + (i * Math.PI) / 3, sn = Math.sin(a); if ((sn > 0) !== near) continue;
    const x = Math.round(sx + Math.cos(a) * R) - 6, yy = Math.round(y + sn * 5);
    ctx.fillStyle = near ? PORC[2] : PORC[0]; ctx.fillRect(x - 2, yy, 16, 2); ctx.fillStyle = near ? PORC[1] : WOOL[3]; ctx.fillRect(x + 3, yy + 4, 10, 1);
  }
}
// her flame where he carries it: at the tip of the blade in a swing, at his leading hand between; drawn in front of him
// (the game's own shaped motes, a tick at a time), so he always sees what he holds
const TIP = [[[-1, 0, 3]], [[-1, -6, 3], [-2, -5, 4], [-2, -4, 5], [-2, -3, 5], [-2, -2, 5], [-1, -1, 3]], [[-1, -4, 2], [-1, -3, 3], [-1, -2, 2]], [[0, -3, 1]]];
function carried(e, F) {
  const p = F.p, ab = F.atkBox(), x = ab ? (p.face > 0 ? ab[0] + ab[2] - 5 : ab[0] + 5) : p.x + p.face * 13, y = ab ? ab[1] + ab[3] * 0.45 : p.y - 28, P = F.G.parts;
  if (!P || P.length > 470 || (e.lit <= 60 && !((e.lit >> 2) & 1))) return;   // it gutters as it runs out
  const top = (e.k >> 2) & 1 ? [-1, -7, 2] : [0, -7, 2];
  TIP.forEach((sh, i) => P.push({ x: Math.round(x), y: Math.round(y) + 3, vx: 0, vy: 0, g: 0, s: 2, life: 2, c: FIRE[i], sh: i === 1 ? [top, ...sh] : sh }));
}
// the wool catches: she burns, and can do nothing but beat at it
function ignite(e, F) {
  e.lit = 0; e.fire = 1; e.near = 0; e.hang = false; e.burns = (e.burns || 0) + 1; go(e, F, 'burn'); F.sfx('hiss'); F.sfx('groan'); F.shake(5); F.freeze(5);
  F.debris(e.x, e.y - 10, 10, FIRE); F.spawnFx('burst', e.x, e.y - 20);
}

export default {
  area: 'chapel', id: 'chapel', name: 'The Hollow Abbess',
  // atk 14 (was 11): the hero she meets wears 18 points of armour, taken off every blow flat, so at 11 her fan, her rings
  // and her glass did 1 to 4. hp 480 (was 240): at 240 a man who only stood and swung had her down in twelve seconds; at
  // 480 a man who reads her and kindles her three times needs about a minute, and one who misreads a third of her tells
  // is most often worn down first. Her blows (DMG, shares of her attack) on the 116 a hero has here: sweep 23, plunge
  // 23, wring 21, a flame 15, a mote or a shard 17, a token 17: no five of them end him
  hp: 480, atk: 14, def: 1, xp: 220, gold: [12, 22], w: 18, h: 150, fly: true, armour: true, touch: 0, weak: ['holy', 'crush'], resist: ['dark', 'thrust', 'stab'], bloodless: true,
  bits: WOOL,

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // the galleries: a zigzag of ledges up both walls, four rows apart, the top one well under the vault
    for (let i = 1; F0 - 4 * i >= 7; i++) { const y = F0 - 4 * i, [a, b] = i % 2 ? [5, 11] : [11, 17]; A.plat(a, b, y); A.plat(W - 1 - b, W - 1 - a, y); if (i % 3 === 0) { A.ent('candle', i % 2 ? 7 : 14, y); A.ent('candle', W - 1 - (i % 2 ? 7 : 14), y); } }
    // the nave: the altar in the middle, pews either side, candelabra, saints in niches and lancets high on the wall
    const m = Math.round(W / 2);
    A.feat('feat3', m, F0);
    for (const d of [8, 14, 20]) if (m - d > 20) { A.feat('feat1', m - d, F0); A.feat('feat1', m + d, F0); }
    A.feat('feat2', m - 5, F0); A.feat('feat2', m + 5, F0);
    for (let y = F0 - 14; y > 14; y -= 16) for (const d of [-9, 0, 9]) A.feat(d ? 'feat4' : 'feat0', m + d, y);
    if (A.H > 40) A.feat('feat5', m, 14);
    // lamps and banners from the vault, only over the open middle where no ledge puts a head near them
    for (let x = 22; x <= W - 23; x += 6) A.feat(x % 12 < 6 ? 'hang0' : 'hang1', x, 2);
    for (const x of [m - 3, m + 3]) A.ent('candle', x, F0);
  },

  init(e, F) { e.state = 'pray'; e.anim = 'pray'; e.y -= HOVER; e.face = F.p && F.p.x < e.x ? -1 : 1; e.k = 0; e.p2 = false; e.hollow = false; e.last = []; e.lit = 0; e.fire = 0; e.tollCd = 0; e.flCd = 0; e.ash = 0; FX = F; },

  think(e, F) {
    FX = F;
    const p = F.p, atk = F.st(e).atk, P2 = e.p2 ? 1 : 0;
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--; if (e.lit > 0) e.lit--; if (e.tollCd > 0) e.tollCd--; if (e.flCd > 0) e.flCd--; if (e.ash > 0) e.ash--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    if (e.lit > 0) { carried(e, F); if (e.k % 6 === 0) F.debris(p.x + p.face * 13, p.y - 34, 1, FIRE); }   // the flame he carries, and its sparks
    if (e.ash > 0 && !OPEN[e.state] && e.k % 9 === 0) F.debris(e.x + F.rnd(-22, 22), e.y - F.rnd(0, 16), 1, WOOL);   // the scorched hem: it will not catch again yet
    // the fallen mask, dropping to the floor and breaking there
    const M = e.mask; if (M) { M.vy += 0.22; M.x += M.vx; M.y += M.vy; M.t++; if (M.y >= M.fy - 8) { F.debris(M.x, M.fy - 4, 10, PORC); F.sfx('hit'); F.sfx('candle'); e.mask = null; } }
    shove(e, F);
    // struck on the mask at rest: the hood snaps back (her timers run on)
    if (e.flinch) { e.flinch = false; if (e.state === 'hover' || e.state === 'drift') { e.back = e.state; go(e, F, 'flinch'); } }
    // the house's guard: she folds her hands at prayer behind its plates, and starts nothing of her own until its
    // special has flown
    if (e.counterArt && !e.counterArt.fired && !e.counterArt.cancelled && (e.state === 'hover' || e.state === 'drift')) { e.near = 0; go(e, F, 'veil', undefined, 'pray'); }
    switch (e.state) {
      case 'pray': F.face(e); go(e, F, 'wake'); F.sfx('candle'); break;
      case 'wake': if (first && fr === 1) { F.sfx('groan'); F.shake(3); } if (fin) go(e, F, 'hover', 30); break;
      case 'veil': {
        const [tx, ty] = hoverAt(e, F, 120); glide(e, F, tx, ty, 0.3);
        const q = e.counterArt; if (!q || q.fired || q.cancelled) go(e, F, 'hover', Math.max(e.cd, 10));
        break;
      }
      case 'flinch': if (fin) { const b = e.back || 'hover'; go(e, F, b === 'drift' && e.near ? 'drift' : 'hover'); } break;
      case 'hover': {
        F.face(e); const [tx, ty] = hoverAt(e, F, 120); glide(e, F, tx, ty, e.p2 ? 0.9 : 0.6);
        // one thing to read at a time: nothing new while a flame, a mote, a shard or a token of hers is on its way
        if (e.cd <= 0 && aloft(e, F) && (e.air = (e.air || 0) + 1) < AIR) break;
        if (e.cd <= 0) { e.air = 0; choose(e, F); }
        break;
      }
      case 'drift': {   // closing in for the sweep or the wring
        F.face(e); const [tx, ty] = hoverAt(e, F, e.near === 'wring' ? 78 : 92), d = glide(e, F, tx, ty, e.p2 ? 2.3 : 1.7);
        if (d < 6 || e.k > 50) {
          const mv = e.near || 'sweep', dx = Math.abs(F.dx(e)); e.near = 0; F.face(e);
          if (dx < IN) { go(e, F, 'rise'); break; }                       // he keeps in her skirts: she rises off him, and comes down on him
          if (dx > 200) { go(e, F, 'hover', 8); break; }            // he has backed off out of reach: she lets it go
          go(e, F, mv + 'Up'); e.hold = F.irnd(...HOLD[mv][P2]);
        }
        break;
      }
      // ---- the sweep along the floor: the hold is as long as she likes; the house's crimson rim runs round her before it falls
      case 'sweepUp': e.fy = settle(e, F, HOVER, 4); dust(e, F, e.k); if (e.k === 1) F.sfx('grind'); if (fin) { e.k0 = e.k; go(e, F, 'sweepHold'); } break;
      case 'sweepHold':
        e.fy = settle(e, F, HOVER, 3); dust(e, F, e.k + e.k0); if (e.k % 18 === 0) F.sfx('grind');
        if (e.k === Math.max(1, e.hold - HOLD.cue[P2])) F.telegraph(e, 'heavy', HOLD.cue[P2], { hold: false });
        if (e.k > e.hold) { go(e, F, 'sweep'); F.sfx('swingHeavy'); }
        break;
      case 'sweep':
        if (fr === 1) F.strike(e, [38, e.fy - 22 - e.y, 114, 24], Math.round(atk * DMG.sweep));
        if (first && fr === 1) { const c = pt(e, F, 'crook'); if (c) { F.spawnFx('dust', c[0], e.fy, { front: true }); F.debris(c[0], e.fy - 3, 4, ['#3a3650', '#5a5670']); } F.sfx('thud'); F.shake(4); }
        if (fin) go(e, F, 'hover', REST.sweep[P2]);
        break;
      // ---- the wring: flat round her at a standing man's chest, before her and then behind
      case 'wringUp': e.fy = settle(e, F, HOVER, 4); if (e.k === 1) F.sfx('creak'); if (fin) { e.k0 = e.k; go(e, F, 'wringHold'); } break;
      case 'wringHold':
        e.fy = settle(e, F, HOVER, 3); if (e.k % 16 === 0) F.sfx('creak');
        if (e.k === Math.max(1, e.hold - HOLD.cue[P2])) F.telegraph(e, 'heavy', HOLD.cue[P2], { hold: false });
        if (e.k > e.hold) { go(e, F, 'wring'); F.sfx('swingHeavy'); }
        break;
      case 'wring':
        if (fr === 0) F.strike(e, [22, e.fy - 64 - e.y, 128, 26], Math.round(atk * DMG.wring));
        if (fr === 1) F.strike(e, [-150, e.fy - 64 - e.y, 128, 26], Math.round(atk * DMG.wring));
        if (first && fr === 1) F.sfx('swing');
        if (fin) go(e, F, 'hover', REST.wring[P2]);
        break;
      // ---- the fan of flames
      case 'fanUp': if (first && fr === 1) F.sfx('candle'); if (fin) go(e, F, 'fan'); break;
      case 'fan': if (fr >= 1 && !e.fired) { e.fired = 1; fan(e, F); F.sfx('cast'); } if (fin) go(e, F, 'hover', REST.fan[P2]); break;
      // ---- the plunge
      case 'rise': {
        const gy = ground(F, p.x, p.y - 8), d = glide(e, F, p.x - e.face * 30, Math.max(2 * T + 170, gy - Math.min(130, F.G.wh * 0.4)), e.p2 ? 3.4 : 2.6);
        if (e.k % 14 === 1) F.sfx('swing');
        if (d < 4 || e.k > 70) { go(e, F, 'hang'); e.landY = ground(F, e.x, Math.max(e.y + 4, p.y - 40)); }   // his floor (she drops through any ledge over him)
        break;
      }
      case 'hang': if (e.k > HOLD.hang[P2]) { go(e, F, 'plunge'); F.sfx('swingHeavy'); e.vy = 3; F.trail(e, 30); } break;
      case 'plunge': {
        // the spike, and the whole empty weight of her coming down after it: whatever is under her is struck
        e.vy = Math.min(9, e.vy + 0.6); e.y += e.vy;
        F.strike(e, [-20, -64, 72, 84], Math.round(atk * DMG.plunge));
        if (e.y >= e.landY - 2) { e.y = e.landY - 2; go(e, F, 'land'); F.sfx('thud'); F.sfx('door'); F.shake(7); F.spawnFx('dust', e.x + e.face * 30, e.landY, { front: true }); F.debris(e.x + e.face * 30, e.landY - 2, 8, ['#3a3650', '#5a5670']); }
        break;
      }
      case 'land': if (fin) go(e, F, 'stuck'); break;
      case 'stuck': if (e.k > HOLD.stuck[P2]) { go(e, F, 'pull'); F.sfx('step'); } break;
      case 'pull': if (e.k < 10) e.y -= 1.2; if (fin) { e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); go(e, F, 'hover', REST.pull[P2]); } break;
      // ---- alight
      case 'burn': {
        const gy = ground(F, e.x, e.y - 6); e.y += F.clamp(gy - 3 - e.y, -1, 4);
        if (e.k % 10 === 0) { const d = Math.max(1, Math.round(e.hpMax * 0.006)); e.hp = Math.max(1, e.hp - d); e.burnt = (e.burnt || 0) + d; F.number(e.x + F.rnd(-10, 10), e.y - 120, d, '#ffb35a', false); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true; }
        if (e.k % 5 === 0) F.debris(e.x + F.rnd(-26, 26), e.y - F.rnd(0, 50), 1, FIRE);
        if (e.k % 16 === 2) F.sfx('hiss');
        if (e.k > HOLD.burn[P2]) { go(e, F, 'smother'); F.sfx('hiss'); }
        break;
      }
      case 'smother': if (e.k > 6) e.fire = 0; if (e.k > 8 && e.k < 20) e.y -= 0.9; if (fin) { e.ash = ASH; e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); go(e, F, 'hover', REST.smother); } break;
      // ---- half her life: the mask cracks and falls
      case 'crack':
        if (first && fr === 0) { F.sfx('hit'); F.shake(3); const h = pt(e, F, 'head'); if (h) F.debris(h[0] + e.face * 10, h[1], 3, PORC); }
        if (first && fr === 2) {
          const h = pt(e, F, 'head') || [e.x, e.y - 130], fy = ground(F, h[0], h[1]);
          F.sfx('gore'); F.sfx('door'); F.shake(6); F.freeze(6); F.debris(h[0] + e.face * 10, h[1] + 6, 6, PORC);
          e.hollow = true; e.mask = { x: h[0] + e.face * 12, y: h[1] + 4, vx: e.face * 0.9, vy: -1.8, fy, flip: e.face < 0, t: 0 };
        }
        if (first && fr === 3) F.sfx('toll');
        if (fin) { e.wantP2 = false; e.tolls = (e.tolls || 0) + 1; go(e, F, 'tollUp'); }
        break;
      // ---- the toll (hollow only)
      case 'tollUp': settle(e, F, 5, 1.2); if (first && fr === 1) F.sfx('creak'); if (fin) go(e, F, 'tollHold'); break;
      case 'tollHold': settle(e, F, 5, 1.2); if (e.k % 10 === 1) F.sfx('tick'); if (e.k > HOLD.toll) { go(e, F, 'toll'); F.sfx('swingHeavy'); } break;
      case 'toll':
        if (e.k < 9) e.y -= 1;
        if (first && (fr === 1 || fr === 3)) {
          const h = pt(e, F, 'head') || [e.x, e.y - 130], up = Math.sign(p.x - h[0]) || e.face, at = (dy) => Math.atan2(p.y - dy - h[1], p.x - h[0]), st = Math.PI / 12;
          if (fr === 1) ring(e, F, at(28) + st / 2, (j) => j >= -2 && j <= 1, 1);                    // the first ring opens round his chest, a step and a half each side
          else ring(e, F, at(12), (j) => (up > 0 ? j >= -4 && j <= -1 : j >= 1 && j <= 4), 2);   // the second sends a mote in at his knees, and opens just over it
          F.sfx('toll'); F.sfx('door'); F.shake(3);
          if (fr === 1) { const n = F.irnd(2, 3); for (let i = 0; i < n; i++) shard(e, F, F.clamp(p.x + (i - (n - 1) / 2) * 60 + F.rnd(-14, 14), ...bounds(F))); }
        }
        if (fin) { e.tollCd = 260; go(e, F, 'hover', REST.toll); }
        break;
      case 'reel': {   // the note spoiled: she hangs folded over the hood, the bell low, for a long moment
        const gy = ground(F, e.x, e.y - 6); e.y += F.clamp(gy - 4 - e.y, -1, 3);
        if (fr === 2 && e.k < HOLD.reel[P2]) e.at = Math.min(e.at, 40);
        if (first && fr === 1) { F.sfx('clang'); F.shake(3); }
        if (e.k % 9 === 4 && fr < 3) F.debris(e.x + e.face * 60, e.y - 70, 1, HOLLOW);
        if (fin) { e.tollCd = 320; e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); go(e, F, 'hover', REST.reel); }
        break;
      }
    }
    body(e, F);
  },

  // THE HABIT IS EMPTY: a blade that only parts the cloth while she floats free bites a third (a grey number, a soft
  // step, no flash); one on the mask (the bell) half as deep again; and brought down (alight, or folded
  // over the spoiled bell) the cloth bites in full. A blade that carries her flame bites in full and sets the wool
  // alight (not while the scorched hem is still smoking; and on the bell the flame dies: bronze does not burn)
  incoming(e, raw, a) {
    const F = FX; e.solid = e.cloth = e.kindle = false; if (!F || GUARD[e.state]) return raw;
    const ab = F.atkBox(), h = pt(e, F, 'head');
    e.solid = !!(ab && h && F.overlap(ab, headBox(h)));
    e.kindle = !OPEN[e.state] && !(e.ash > 0) && e.lit > 0 && !!ab;   // her own flame only (fire of his own does not catch the wool)
    if (e.solid) return Math.round(raw * SOLID);
    if (OPEN[e.state] || e.kindle) return raw;
    e.cloth = true; return Math.max(1, Math.round(raw * CLOTH));
  },

  hit(e, dmg, a, F) {
    if (GUARD[e.state]) return false;
    const h = pt(e, F, 'head'), solid = e.solid && h, cloth = e.cloth; let kindle = e.kindle; e.solid = e.cloth = e.kindle = false;
    if (solid) {   // on the mask, or on the bell
      e.solids = (e.solids || 0) + 1;
      if (e.hollow) { F.sfx('clang'); F.debris(h[0], h[1], 2, BRONZE); } else { F.sfx('coin'); F.debris(h[0] + e.face * 8, h[1], 2, PORC); }
      if (e.state === 'tollUp' || e.state === 'tollHold') { if (kindle) { kindle = false; e.lit = 0; F.sfx('hiss'); F.debris(h[0], h[1], 4, FIRE); } e.spoilt = (e.spoilt || 0) + 1; go(e, F, 'reel'); F.sfx('toll'); F.sfx('deny'); F.shake(6); F.freeze(6); F.debris(h[0], h[1], 8, HOLLOW); }
      else if (!e.flCd && (e.state === 'hover' || e.state === 'drift')) { e.flinch = true; e.flCd = 50; }
    }
    if (kindle) ignite(e, F);   // his blade carries her flame: the wool catches
    if (cloth && !(e.p2 && e.hp - dmg <= 0)) {   // through empty wool (hollow, the last thread of it parts: a cloth blow may end her)
      e.flash = 0; e.hp = Math.max(1, e.hp - dmg); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true;
      if (!a.quiet) { const b = e.box || [e.x, e.y - 150, 1, 1]; F.number(e.x, b[1] - 8, dmg, '#8f98b5'); F.sfx('step'); }
      return false;
    }
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;              // the mask always falls before she does
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    F.anim(e, 'death', true); e.state = 'death'; e.harmless = true; e.lf = -1; e.fire = 0; e.lit = 0; e.mask = null; e.hollow = true; F.sfx('toll'); F.sfx('groan'); F.shake(6);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    e.landY = ground(F, e.x, e.y - 4);
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (fr >= 1) e.y += F.clamp(e.landY - 1 - e.y, -2, 4);   // it comes down as it comes apart, and the heap lies on the floor
    if (first && fr === 1) {   // the cord parts: the bell falls out of the hood
      const h = pt(e, F, 'head') || [e.x, e.y - 130]; e.bell = { x: h[0] + e.face * 8, y: h[1] + 6, vx: e.face * 1.3, vy: -1.2, a: 0, t: 0 }; F.sfx('clank'); F.debris(h[0], h[1], 5, HOLLOW);
    }
    if (first && fr === 2) { F.sfx('hit'); for (const n of ['hand', 'hand2']) { const q = pt(e, F, n); if (q) F.debris(q[0], q[1], 5, PORC); } }   // the hands, with nothing to hold them, fall and break
    if (first && fr === 3) F.sfx('door');
    if (first && fr === 5) { F.sfx('thud'); F.shake(4); F.spawnFx('dust', e.x - 20, e.landY, { front: true }); F.spawnFx('dust', e.x + 24, e.landY, { front: true }); F.sfx('clank'); }
    const B = e.bell; if (B) { B.t++; if (!B.rest) { B.vy += 0.42; B.x += B.vx; B.y += B.vy; B.a += B.vx * 0.2; if (B.y >= e.landY - 7) { B.y = e.landY - 7; if (B.vy > 1.6) { B.vy *= -0.42; F.sfx('clang'); } else { B.vy = 0; B.vx *= 0.95; if (Math.abs(B.vx) < 0.12) B.rest = true; } } } }
    if (F.done(e)) { F.spawnFx('burst_big', e.x, e.y - 14); F.debris(e.x, e.y - 12, 12, HOLLOW); F.debris(e.x, e.y - 8, 8, WOOL); F.sfx('cast'); F.shake(6); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    // the shadow on the floor under her (the plunge's tell)
    if (e.state === 'hang' || e.state === 'plunge') shadow(ctx, sx + e.face * 16, sy + (e.landY - e.y), e.state === 'hang' ? 18 + Math.min(18, e.k) : 36);   // as wide as what comes down
    if (e.mask) F.drawFrame(ctx, e, 'mask_' + ((e.mask.t >> 3) & 3), sx + (e.mask.x - e.x), sy + (e.mask.y - e.y), e.mask.flip, null);
    draught(ctx, e, sx, sy, false);
    F.drawAnim(ctx, e, sx, sy);
    draught(ctx, e, sx, sy, true);
    // the mask gone: the dark in the wimple and the bell at its swing, laid over the same frame
    if (e.hollow) { const an = F.an(e); if (an && an.k) F.drawFrame(ctx, e, an.frames[F.frame(e)] + 'k', sx, sy); }
    if (e.bell) F.drawFrame(ctx, e, 'bell_' + (((Math.round(e.bell.a) % 8) + 8) % 8), sx + (e.bell.x - e.x), sy + (e.bell.y - e.y), false, null);
    // her flame, riding his blade: the votive along the steel in a swing (its tip is in front of him: carried())
    if (e.lit > 0 && !e.dying && (e.lit > 60 || (e.lit >> 2) & 1)) {
      const p = F.p, ab = F.atkBox(), k = (e.lit >> 2) % 3;
      if (ab) { const x = p.face > 0 ? ab[0] + ab[2] - 5 : ab[0] + 5, y = ab[1] + ab[3] * 0.45; F.drawFrame(ctx, e, 'votive_' + ((k + 1) % 3), sx + (x - p.face * 11 - e.x), sy + (y + 3 - e.y), false, null); }
    }
  },
};

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), r = Math.random();
  if (e.wantP2 && !e.p2) { e.p2 = true; go(e, F, 'crack'); return; }
  let pick;
  if (d < IN) pick = r < 0.6 ? 'rise' : r < 0.8 ? 'sweep' : 'wring';   // he stands in her skirts: most often she rises off him and comes down on him
  else if (d < 140) pick = r < 0.28 ? 'sweep' : r < 0.54 ? 'wring' : r < 0.72 ? 'rise' : 'fanUp';
  else if (d < FAR) pick = r < 0.5 ? 'fanUp' : r < 0.7 ? 'rise' : r < 0.85 ? 'sweep' : 'wring';
  else pick = r < 0.45 ? 'rise' : r < 0.72 ? 'sweep' : 'wring';   // further than a phone shows her whole: she comes to him
  if (p.y < e.y - 60 && pick !== 'fanUp') pick = 'rise';       // he is up on a gallery: she comes over him
  if (e.p2 && e.tollCd <= 0 && Math.random() < 0.6) pick = 'tollUp';
  const L = e.last; if (L[0] === pick && (L[1] === pick || pick === 'tollUp')) pick = pick === 'rise' ? 'fanUp' : 'rise';
  if (pick === 'fanUp' && (e.ash > 0 || d < CLOSE || d >= FAR)) pick = d < 140 || d >= FAR ? (r < 0.5 ? 'sweep' : 'wring') : 'rise';   // no fresh votive while the hem still smokes, nor in his face, nor from out of sight
  L.unshift(pick); L.length = Math.min(L.length, 2);
  if (pick === 'sweep' || pick === 'wring') { e.near = pick; go(e, F, 'drift'); return; }
  go(e, F, pick);
}
