// The boss of armoury: The Twin Castellans.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/armoury.mjs -> atlas boss_armoury.
//
// Two knights, the castle's last wardens, hollow now and full of ash; one life between them. They hold the armoury's long
// floor; galleries step up both walls out of the reach of a spear, but not of a greatsword. Each is drawn from its own
// baked animations; the pair shares one entity, and he strikes whichever stands nearer him.
// THEY TAKE HIM BETWEEN THEM: the one farther from him walks round past him to his other side (they pass each other and
// him; neither hurts by touch), so one presses him from each side, and one blade at a time is his to read.
//   THE ELDER (oxblood, a greatsword in both hands)
//     CLEAVE   he raises the blade high over his helm and holds it there; then it comes down before him to the floor
//              (out of the reach before him: back away, or in under him)
//     REAP     he draws the blade back low behind him, facing him; then cuts along the floor from behind his own heels to
//              well before him at the height of a man's knees (jump it). A man standing in him is met by it at once.
//     HARROW   he stands the greatsword on its point over his head and drives it to the cross in the flags; what the armoury
//              has under its floor comes up in a line from it, blade after blade, each place glowing before it opens (jump
//              each as it comes, or stand between two of them)
//   THE YOUNGER (night blue, a tower shield and a spear)
//     He takes a blow on his shield while he faces it and stands at rest or coils (a clang, no harm, no flash).
//     LUNGE    he crouches behind the shield and draws the spear back, its point glinting; then he drives in low through
//              where he stands, the point at his knees (jump it: the Younger runs on under him)
//     BASH     a man standing in him: a short crouch, then the shield driven into him (step out of him)
//     VAULT    he goes down on his haunches behind the shield, leaps, and comes down behind his spear on the place marked at
//              Straker's feet as he left the floor (walk out of it); the spear is fast in the flags a while: that is an opening
//     A man up on a gallery: the Younger walks within 300 of him, heaves a javelin off the rack and lobs it high, to come
//     down on him from above, then a second while he stays up there (step off the ledge).
// THE CROSSING (their own). One life, two blades. A blade of one that meets the other, when Straker stood between them as
// it began and it has not met him, lands on their one life: a brother's blade bites a share of it, and the one struck
// goes down on one knee, the ash running out of the wound, where his own swung blade, his familiar's blow and his spell
// bite in full (a burn only chips, a sixth; a thrown or shot weapon takes plate's third). Before he rises the embers
// rekindle in his visor, his plate grinds and dust lifts off his knee. Standing plate takes a third of a blow (a grey
// figure, a clank, no flash).
// The crossing that leaves their life at its last ember brings both down, and only his own swung blade takes that last
// point (a familiar, a burn, a spell or a thrown thing leaves them at it). The ways to it:
//   THE PINCER (both at once): the Elder draws back to reap and the Younger couches; embers run along the floor from
//     the feet of each to where he stands, and meet at his feet half a second before the blades do. Jump: the greatsword
//     and the spear pass under him into each other, and both go down.
//   the lunge jumped: the Younger runs on under him and his spear goes into his brother.
//   the harrow jumped: the blades run on along the floor and come up under the Younger.
//   the vault led: be at the Elder's side as the Younger leaves the floor, and walk away: he comes down on his brother.
// At half their life the play changes: the Younger tears the javelin racks
// down and stands off; he throws every other turn, spears only a man who comes close and otherwise leaves the turn to his
// brother; the pincer comes a third as often, and the brother not on his knee fights on over the one who is. They learn
//   JAVELINS  the Younger heaves a javelin back over his shoulder and throws it in an arc where he stands (two, one at a
//             time, never from close). The Elder waits on the throw where he stands: be at his side as it is thrown and
//             step away late, and it comes down in the Elder.
//   THE WHEEL the Elder turns his back on him, the blade levelled behind him at a man's head, a growl and the dust
//             turning at his feet; then he spins across the floor, the blade at head height (stoop under it, or be above
//             it). One that runs on into the Younger cuts him down.
// Nothing new starts while a javelin or a token of the house's volley is in the air, or while the house's guard (Locked
// shields) is up; the guard starts only while both stand at rest, not soon after one of them has knelt, and not soon
// after a blade is spent (an opening is his to its end). The rest quicken by a quarter at half; the cleave's raise does not.
// They die together, kneeling, the embers in their visors going out, and the ash runs out of the plate and they go down on
// their faces.
// Their numbers at the armoury (depth 13: hp 4752, atk 58) on the hero of that depth (151 life, 30 armour, a sword of 46
// that plate resists): cleave 19, reap 18, lunge 16, bash 12, wheel 16, javelin 14, harrow 14, vault 17, a token of the answer 16; no five of
// them end him (the pincer met is two of them). His sword: 11 on standing plate, 33 on a brother on his knee; a crossing
// 143 a brother, who kneels near two seconds (a little less at half).
import { WEAPONS } from '../arms.js';
const TILE = 16;
const DUST = ['#48404a', '#6e6668', '#9a9290'], EMBER = ['#a85a14', '#e8a028', '#ffe070'], GLINT = '#f2f8ff', CRIMSON = '#cc3c3c';
const JAV = Array.from({ length: 16 }, (_, i) => ['jav_' + i]);
const idx = (dx, dy, n) => ((Math.round((Math.atan2(dx, dy) * n) / (Math.PI * 2)) % n) + n) % n;
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.75 : 1));
const BLOCKS = { idle: 1, walk: 1, couch: 1, heave: 1, coil: 1 };
// their blows, as shares of their attack
const DMG = { cleave: 0.84, reap: 0.82, lunge: 0.8, bash: 0.72, wheel: 0.8, jav: 0.76, harrow: 0.76, vault: 0.82 };
const WEAK = ['crush', 'heavy'], RESIST = ['slash', 'shoot'];
const PLATE = 1 / 3;          // what of a blow standing plate takes
const CROSS = 0.03;           // a brother's blade: this share of their one life, each brother struck
const KNEEL = [112, 96];     // how long the one struck kneels (whole, at half)
const PIN = [62, 54], MEET = 30;   // the pincer's tell (whole, at half); the embers meet at his feet MEET ticks before the blades
const PINCD = [450, 480];     // ticks after a pincer before another
const AFTER = 90;             // the house's guard waits this long after a brother rises
const SPENT = 45;             // and this long after a blade is spent
const ATTACKS = { raise: 1, cleave: 1, back: 1, reap: 1, whirl: 1, couch: 1, lunge: 1, heave: 1, hurl: 1, plant: 1, coil: 1, vault: 1, land: 1 };
const HARROW = { at: 34, first: 64, step: 42, every: 6, mark: 18, up: 9, stand: 11, down: 8, n: 9 };   // the drive; the first blade from him, the stride between, ticks between; each: its mark, its cut, how long it stands
const VAULT = { T: 34, g: 0.58, reach: 60 };   // ticks in the air, and how far before him the spear comes down
const X0 = 5 * TILE;
const bro = (e, k) => (e.k[0] === k ? e.k[1] : e.k[0]);
const over = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
const own = (a) => !a.soft && !a.quiet && !a.fam && !a.echo && !a.projectile && a.cls !== 'throw' && a.cls !== 'shoot';   // his own swung blade
const RISE = 24;              // the last ticks of a kneel: the embers rekindle in his visor and he gathers his feet
const flying = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.stuck);   // a javelin or a token on its way

export default {
  area: 'armoury', id: 'armoury', name: 'The Twin Castellans',
  hp: 460, atk: 14, def: 3, xp: 640, gold: [100, 190], w: 22, h: 150, weak: WEAK, resist: RESIST, fly: true, armour: true, touch: 0, bloodless: true,

  // The long floor between the javelin racks, galleries stepping up both walls (a jump each), out of reach of a spear.
  arena(r, A) {
    const W = A.W, F0 = A.floor, M = (x0, x1, y) => { A.plat(x0, x1, y); A.plat(W - 1 - x1, W - 1 - x0, y); };
    M(6, 13, F0 - 4); M(12, 19, F0 - 8); M(18, 24, F0 - 12);
    A.feat('feat1', 9, F0 - 4); A.feat('feat3', W - 10, F0 - 4); A.feat('feat0', 21, F0 - 12); A.feat('feat2', W - 22, F0 - 12);
  },

  init(e, F) {
    const G = F.G;
    e.floor = G.rh - 2 * TILE; e.cx = G.rw / 2;
    e.k = [knight('e', e.cx - 110, e.floor, 1), knight('y', e.cx + 110, e.floor, -1)];
    e.racks = [Math.round(G.rw * 0.3), Math.round(G.rw * 0.7)]; e.torn = false; e.fx = []; e.box = [0, 0, 0, 0]; e.turn = 0; e.near = e.k[0]; e.cd = 60;
    e.pin = null; e.pinCd = 120; e.crosses = 0; e.cross = null;
    place(e, F);
  },

  // his weapon's kind counts in a narrow spread (a hammer is not 4.5 times a sword on plate); standing plate takes a third
  incoming(e, raw, a) {
    if (!raw) return 0;
    const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; let m = 1;
    for (const t of [a.cls, kind, a.el]) if (t) m *= WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1;
    const n = Math.min(1.1, Math.max(0.75, m)) / m, k = e.near;
    // the window: on a brother's knee his blade, his familiar's blow and his spell bite whole (a familiar's comes in soft,
    // src/enemies.js smite); on standing plate those chip a sixth, a burn chips a sixth always, and a thrown or shot weapon
    // is plate's even on his knee
    const kn = k && k.st === 'kneel';
    return Math.max(1, Math.round(raw * n * (a.fam || a.soft ? (kn && !a.quiet ? 1 : PLATE / 2) : kn && own(a) ? 1 : PLATE)));
  },
  // the Younger takes a blow on his shield while he faces it and is not committed; standing plate only dents
  hit(e, dmg, a, F) {
    const k = e.near; e.struck = k;
    if (dmg <= 0) { e.flash = 0; return false; }
    if (k.who === 'y' && !e.p2Shake && BLOCKS[k.st] && Math.sign(F.p.x - k.x) === k.face) { e.flash = 0; k.clang = 10; F.spawnFx('spark', k.x + k.face * 30, k.y - 80); return false; }
    if (e.hp <= dmg && !own(a)) { e.flash = 0; e.hp = Math.min(e.hp, Math.max(1, e.hp - dmg)); return false; }   // the last of them is his own blade's to take
    if (k.st === 'kneel' || e.hp <= dmg) return true;   // a brother on his knee: the blow bites (and his own blow on plate may take the last of them)
    e.flash = 0; e.hp -= dmg; e.dents = (e.dents || 0) + 1;
    if (!a.quiet) { const hx = F.clamp(F.p.x + F.p.face * 20, k.x - 22, k.x + 22), hy = F.clamp(F.p.y - 40, k.y - 140, k.y - 10); F.number(hx, hy - 8, dmg, '#8f98b5'); F.debris(hx, hy, 2, DUST); }
    return false;
  },

  think(e, F) {
    const p = F.p, [E, Y] = e.k;
    if (!e.p2 && e.hp < e.hpMax / 2) { e.p2 = true; e.p2Shake = 60; e.pin = null; e.harrow = null; F.shake(10); F.sfx('groan'); for (const k of e.k) set(k, 'hurt', { hold: 60 }); }
    if (e.p2Shake > 0 && --e.p2Shake === 0) tearRacks(e, F);
    if (e.pinCd > 0) e.pinCd--;
    // the pincer's meeting place follows him until the embers meet at his feet
    if (e.pin) { const q = e.pin; q.t++; if (q.t <= q.T - MEET) q.M = F.clamp(p.x, X0, F.G.rw - X0); if (q.t > q.T + 30 || !(E.pin || Y.pin)) e.pin = null; }
    // they take him between them: the one farther from him walks round to his other side
    const sE = Math.sign(E.x - p.x), sY = Math.sign(Y.x - p.x);
    if (sE === sY && !E.flank && !Y.flank) { const far = Math.abs(E.x - p.x) > Math.abs(Y.x - p.x) ? E : Y; if (/^(idle|walk|kneel|hurt)$/.test(bro(e, far).st)) far.flank = -sE; }   // (never across his brother's stroke)
    for (const k of e.k) if (k.flank && (Math.sign(k.x - p.x) === k.flank || Math.sign(bro(e, k).x - p.x) === k.flank)) k.flank = 0;
    for (const k of e.k) { const was = k.st; step(e, k, F); if (was !== k.st && (k.st === 'idle' || k.st === 'walk') && (ATTACKS[was] || was === 'hurt')) e.replyAt = Math.max(e.replyAt || 0, e.t + SPENT); }   // (an opening is his to the end)
    // one presses him while the other waits its turn; the pincer is both at once. At half their life the brother not on
    // his knee fights on over the one who is.
    const kneel = e.k.some((k) => k.st === 'kneel'), busy = e.k.some((k) => ATTACKS[k.st]) || (kneel && !e.p2) || e.p2Shake > 0 || !!e.harrow;
    if (!busy && !guarded(e) && !flying(e, F) && --e.cd <= 0) pick(e, F);
    harrow(e, F);
    effects(e, F);
    place(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;
    for (const x of e.racks) F.drawFrame(ctx, e, e.torn ? 'rack_1' : 'rack_0', x - cx, e.floor - cy, false, null);
    // the pincer: embers run along the floor from the feet of each to where he stands, and meet there
    if (e.pin && !e.dying) {
      const q = e.pin, u = Math.min(1, q.t / (q.T - MEET)), y = Math.round(e.floor - 2 - cy);
      for (const k of e.k) { if (!k.pin) continue; const s = Math.sign(q.M - k.x) || 1, x0 = k.x + s * 20, x1 = k.x + (q.M - k.x) * u, n = Math.max(0, Math.floor((x1 - x0) * s / 6));
        for (let i = 0; i <= n; i++) { const x = Math.round(x0 + s * i * 6 - cx), c = EMBER[(i + (q.t >> 2)) % 3]; ctx.fillStyle = c; ctx.fillRect(x - 2, y - 1, 4, 2); }
        if (u < 1) { const hx = Math.round(x1 - cx); ctx.fillStyle = EMBER[2]; ctx.fillRect(hx - 2, y - 3, 5, 4); ctx.fillStyle = GLINT; ctx.fillRect(hx - 1, y - 2, 3, 2); } }   // (the head of each run, white-hot)
      // met at his feet: a flame either side of him, flickering crimson and gold, until the blades come
      if (u >= 1 && q.t <= q.T + 4) { const gx = Math.round(q.M - cx), on = (q.t >> 2) % 2;
        for (const d of [-1, 1]) { const fx = gx + d * 15, h = 12 + ((q.t + (d > 0 ? 2 : 0)) >> 1) % 4; ctx.fillStyle = on ? CRIMSON : EMBER[1]; ctx.fillRect(fx - 2, y - h + 2, 5, h); ctx.fillStyle = on ? EMBER[2] : CRIMSON; ctx.fillRect(fx - 1, y - h, 3, h - 3); ctx.fillStyle = EMBER[2]; ctx.fillRect(fx - 4, y - 1, 9, 2); } }
    }
    // the harrow: each place glows and cracks before its blade is through
    if (e.harrow && !e.dying) for (const b of e.harrow.b) { const t = e.harrow.t - b.at, H = HARROW, u = t - H.mark, x = Math.round(b.x - cx), y = Math.round(e.floor - cy); if (t < 0 || u >= H.stand + H.down) continue;
      if (u < 0) { const w = 3 + Math.round(t * 0.5); ctx.fillStyle = CRIMSON; ctx.fillRect(x - w, y - 2, w * 2, 2); ctx.fillStyle = EMBER[(t >> 1) % 2 + 1]; ctx.fillRect(x - (w >> 1), y - 2, w, 2); if (t > 8) ctx.fillRect(x - 1 + ((t >> 1) % 2) * 2, y - 5 - (t >> 2), 2, 3); }
      else F.drawFrame(ctx, e, `harrow_${b.v}_${u < 2 ? 0 : u < H.stand ? 1 : u < H.stand + 4 ? 2 : 0}`, b.x - cx, e.floor - cy, b.flip, null); }
    // the vault: the place he comes down on, closing as he comes
    const Y = e.k[1]; if (Y.st === 'vault' && !e.dying) { const u = Math.min(1, Y.t / VAULT.T), x = Math.round(Y.mx - cx), y = Math.round(e.floor - 2 - cy), w = Math.round(26 - 16 * u); for (const d of [-1, 1]) { ctx.fillStyle = CRIMSON; ctx.fillRect(x + d * w - (d > 0 ? 8 : 0), y, 8, 2); ctx.fillStyle = EMBER[(Y.t >> 2) % 2 + 1]; ctx.fillRect(x + d * w - (d > 0 ? 2 : 0), y - 5, 2, 7); } }
    // the one farther from him behind the one nearer
    const [a, b] = e.k[0] === e.near ? [e.k[1], e.k[0]] : [e.k[0], e.k[1]];
    for (const k of [a, b]) {
      const an = F.an({ atlas: e.atlas, kind: e.kind, anim: k.who + '_' + k.anim }); if (!an) continue;
      const fi = frameAt(an, k.at), tint = k.clang > 0 ? null : e.struck === k ? undefined : null;
      F.drawFrame(ctx, e, an.frames[fi], k.x - cx, k.y - cy, k.face < 0, tint);
      if (k.st === 'kneel' && k.t > k.hold - RISE && !e.dying) {   // about to rise: the embers rekindle in his visor
        const V = an.pt?.eye?.[fi] || [20, -100], vx = Math.round(k.x + k.face * V[0] - cx), vy = Math.round(k.y + V[1] - cy), on = (k.t >> 2) % 2;
        ctx.fillStyle = on ? EMBER[2] : EMBER[1]; ctx.fillRect(vx - 4, vy, 9, 2); ctx.fillStyle = GLINT; ctx.fillRect(vx - 1 + (on ? -2 : 2), vy, 2, 2);
        ctx.fillStyle = EMBER[1]; ctx.fillRect(vx - 1, vy - 4 - ((k.t >> 1) % 4), 2, 2); }
      if (k.glint > 0) { const t = tip(k, an, fi); ctx.fillStyle = GLINT; const gx = Math.round(t[0] - cx), gy = Math.round(t[1] - cy), r = (k.glint >> 1) % 3 + 2; ctx.fillRect(gx - r, gy, 2 * r + 1, 1); ctx.fillRect(gx, gy - r, 1, 2 * r + 1); }
      if (k.clang > 0) { ctx.fillStyle = GLINT; const gx = Math.round(k.x + k.face * 30 - cx), gy = Math.round(k.y - 86 - cy); ctx.fillRect(gx - 1, gy - 6, 2, 12); ctx.fillRect(gx - 6, gy - 1, 12, 2); }
    }
    for (const f of e.fx) { ctx.fillStyle = f.c; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }
  },

  die(e, F) { e.state = 'death'; e.dt = 0; e.pin = null; e.harrow = null; const bn = F.G.banner; if (bn && bn.text.endsWith(' FALLS')) bn.text = bn.text.slice(0, -1);   // two of them: they fall
    for (const k of e.k) if (k !== e.near) F.scatter(e, k.box);
    F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); for (const k of e.k) { set(k, 'death'); k.vx = 0; } F.shake(10); F.sfx('die'); return true; },
  dieThink(e, F) {
    e.dt++;
    for (const k of e.k) { k.at++; if (k.y < e.floor) k.y = Math.min(e.floor, k.y + 8); if (k.clang > 0) k.clang--;
      if (e.dt > 30 && e.dt < 130 && e.dt % 3 === 0) e.fx.push({ x: k.x + k.face * F.rnd(-14, 20), y: k.y - F.rnd(40, 110), vx: F.rnd(-0.4, 0.4), vy: F.rnd(0.2, 1), c: DUST[F.irnd(0, 2)], t: 0 });   // the ash running out of the joints
      if (e.dt === 146) { F.debris(k.x + k.face * 40, k.y - 10, 10, DUST); F.shake(7); F.sfx('thud'); } }
    effects(e, F);
    if (e.dt > 230) F.gone(e);
  },
};

function knight(who, x, y, face) { return { who, x, y, face, st: 'idle', anim: 'idle', at: 0, t: 0, vx: 0, clang: 0, glint: 0, want: false, flank: 0, box: [0, 0, 0, 0] }; }
// is he between them and before this one, as its blade begins
const aimed = (e, k, F) => between(e, F) && Math.sign(F.p.x - k.x) === k.face;
function set(k, st, o = {}) { k.st = st; k.t = 0; k.at = 0; k.anim = st === 'lunge' && o.bash ? 'bash' : st; k.wheel = !!o.wheel; k.pin = !!o.pin; k.bash = !!o.bash; k.hold = o.hold || 0; k.quick = !!o.quick; k.want = false; k.met = false; k.btw = !!o.btw; }
function frameAt(an, t) { if (an.loop) { const L = an.dur.reduce((a, b) => a + b, 0); t = ((t % L) + L) % L; } for (let i = 0; i < an.frames.length; i++) { if (t < an.dur[i]) return i; t -= an.dur[i]; } return an.frames.length - 1; }
function tip(k, an = k.an, i = k.fi || 0) { const A = an?.pt?.tip?.[i]; return A ? [k.x + A[0] * k.face, k.y + A[1]] : [k.x, k.y - 100]; }
const guarded = (e) => { const q = e.counterArt; return !!(q && !q.cancelled && q.age < q.lead + 20); };
// is he between them, on their floor
const between = (e, F) => { const p = F.p, [E, Y] = e.k; return Math.sign(E.x - p.x) * Math.sign(Y.x - p.x) < 0 && (p.y > e.floor - 40 || (!p.onGround && p.y > e.floor - 110)); };   // on the floor, or in a jump off it (not up on a gallery)
// a box given relative to the knight, facing right, in the world
const rel = (k, x0, y0, w, h) => [k.face > 0 ? k.x + x0 : k.x - x0 - w, k.y + y0, w, h];
function absStrike(F, e, b, dmg) { return F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); }
// a blade of one of them: on Straker, and (if he stood between them as it began and it has not met him) on his brother
function blow(F, e, k, b, share, kind, cb = b) {
  const p = F.p, reel = p.state === 'hurt' || p.state === 'flinch' || p.hurtT > 0;   // (a man thrown out of its way by a blow has not slipped it)
  if (absStrike(F, e, b, Math.round(F.st(e).atk * share)) || reel) { k.met = true; if (k.pin && e.pin) e.pin.met = true; return; }
  const o = bro(e, k);
  if (k.btw && !k.met && !(k.pin && (!e.pin || e.pin.met)) && o.st !== 'kneel' && cb && over(cb, o.box)) cross(e, k, o, F, kind, cb);
}
// one life, two blades: the brother struck goes down on one knee (in the pincer both do: each blade is in the other)
function cross(e, k, o, F, kind, b) {
  // the crossing that leaves their one life at its last ember brings both down: the last blow is his
  const last = e.hp - 1 <= Math.round(e.hpMax * CROSS) * (k.pin && o.pin ? 2 : 1), both = (k.pin && o.pin) || last, hit = both ? [o, k] : [o], hold = KNEEL[e.p2 && !last ? 1 : 0];
  for (const v of hit) {
    const x = F.clamp((b[0] + b[2] / 2 + v.x) / 2, v.x - 20, v.x + 20), y = v.y - 70, d = Math.min(e.hp - 1, Math.round(e.hpMax * CROSS));
    e.hp -= d; if (d > 0) F.number(x, v.y - 120, d, EMBER[1], true); F.debris(x, y, 10, EMBER); F.spawnFx('spark', x, y);
    set(v, 'kneel', { hold }); v.vx = 0; v.ash = 40;
  }
  if (!both) set(k, 'hurt', { hold: 50 });   // aghast, his blade in his brother
  e.crosses++; e.cross = { t: e.t, kind, n: hit.length, p2: !!e.p2 }; e.pin = null; e.cd = 30;
  F.shake(9); F.sfx('clang'); F.sfx('groan');
}

function pick(e, F) {
  const p = F.p, [E, Y] = e.k, high = p.y < e.floor - 40, dE = Math.abs(p.x - E.x), dY = Math.abs(p.x - Y.x), free = (k) => k.st === 'idle' || k.st === 'walk';
  // THE PINCER: both at once, from either side
  if (!high && between(e, F) && free(E) && free(Y) && e.pinCd <= 0 && dE >= 36 && dE < 190 && dY >= 36 && dY < 290 && Math.random() < (e.p2 ? 0.25 : 0.75)) {
    const T = PIN[e.p2 ? 1 : 0]; e.pin = { M: p.x, T, t: 0, met: false };
    set(E, 'back', { pin: true, btw: true }); set(Y, 'couch', { pin: true, btw: true }); E.glint = 0;
    e.pinCd = PINCD[e.p2 ? 1 : 0]; e.cd = 40; F.sfx('groan'); return;
  }
  let who = e.k[e.turn++ % 2]; if (!free(who)) who = bro(e, who); if (!free(who)) return;
  const d = Math.abs(p.x - who.x), btw = between(e, F), inside = d < 30 && !high;
  if (who.who === 'e') {
    const o = Y, wheelOk = btw || Math.sign(o.x - E.x) !== Math.sign(p.x - E.x) || Math.abs(o.x - E.x) > d + 150;   // the wheel is never sent through his brother but over Straker
    if (inside) set(E, 'back', { btw, quick: true });
    else if (e.p2 && (e.turn % 3 === 0 || high) && d < 320 && wheelOk) { set(E, 'back', { wheel: true, btw }); E.face = -Math.sign(p.x - E.x) || -E.face; }
    else if (!high && d >= 90 && d < 330 && Math.random() < (d < 170 ? 0.3 : 0.6)) set(E, 'plant', { btw });
    else if (d < 170 && !high) set(E, Math.random() < 0.5 ? 'raise' : 'back', { btw });
    else if (d < 170) set(E, 'raise', { btw });
    else who.want = true;
  } else {
    if (inside) set(Y, 'couch', { bash: true, btw });
    else if (!e.p2 && high && d >= 60 && d < 300) set(Y, 'heave', { btw });   // a man up on a gallery: a javelin off the rack (from where a phone shows him)
    else if (!e.p2 && high && d >= 300) who.want = true;   // (too far: he walks in first)
    else if (e.p2 && (high || d > 300 || e.turn % 4 === 0) && d >= 160 && d < 640) set(Y, 'heave', { btw });   // (never from close: a javelin wants its arc)
    else if (!high && d >= 100 && d < 290 && Math.random() < (e.p2 ? 0.22 : 0.35)) set(Y, 'coil', { btw });
    else if (e.p2 && d >= 160) { e.cd = 12; return; }   // at half he stands off and throws now and then (and spears only one come close)
    else if (d < 280 && !high) set(Y, 'couch', { btw });
    else who.want = true;
  }
  e.cd = T2(e, who.want ? 16 : 34 + F.irnd(0, 24));
}

// at rest: each keeps its distance on its own side of him (the one walking round passes him and his brother)
function position(e, k, F) {
  const p = F.p, o = bro(e, k), fast = e.p2 ? 1.25 : 1, X1 = F.G.rw - X0;
  if (Math.abs(p.x - k.x) > 8) k.face = Math.sign(p.x - k.x);
  const want = k.who === 'e' ? 96 : e.p2 ? 190 : 140, side = k.flank || Math.sign(k.x - p.x) || -k.face;
  let tx = F.clamp(p.x + side * want, X0, X1);
  if (k.want) tx = F.clamp(p.x + side * (k.who === 'e' ? 80 : 120), X0, X1);
  if (k.who === 'e' && (o.st === 'heave' || o.st === 'hurl')) tx = k.x;   // he waits on his brother's throw where he stands
  if (Math.sign(tx - p.x) !== side && !k.flank) tx = k.x;   // against a wall: it holds where it is
  // the two never stand in one place: the one not walking round keeps a stride off his brother
  if (!k.flank && Math.abs(o.x - tx) < 84 && Math.sign(o.x - p.x) === side) tx = o.x + Math.sign(tx - o.x || side) * 84;
  const gap = tx - k.x, v = Math.abs(gap) < 6 ? 0 : Math.sign(gap) * Math.min(Math.abs(gap), (k.flank ? 1.6 : Math.abs(gap) > 50 ? 1.2 : 0.8) * fast);
  k.x = F.clamp(k.x + v, X0, X1); const st = v ? 'walk' : 'idle'; if (k.anim !== st) { k.anim = st; k.at = 0; } else if (v) k.at += v * k.face * 0.83 - 1;   // (his feet go at the pace of the floor, and backward when he backs)
  k.st = st;
  if (k.want && Math.abs(p.x - k.x) < (k.who === 'e' ? 150 : 260)) k.want = false;
}

function step(e, k, F) {
  const p = F.p, an = F.an({ atlas: e.atlas, kind: e.kind, anim: k.who + '_' + k.anim }), q = e.pin;
  k.t++; k.at++; if (k.clang > 0) k.clang--; if (k.glint > 0) k.glint--; if (an) { k.an = an; k.fi = frameAt(an, k.at); }
  if (k.st !== 'vault' && k.y < e.floor) k.y = Math.min(e.floor, k.y + 9);
  const face = () => { if (Math.abs(p.x - k.x) > 8) k.face = Math.sign(p.x - k.x); };
  const toward = (x, lo, hi, v) => { const d = Math.abs(x - k.x); if (Math.abs(x - k.x) > 6) k.face = Math.sign(x - k.x); if (d > hi) k.x += k.face * v; else if (d < lo) k.x -= k.face * 0.8; k.x = F.clamp(k.x, X0, F.G.rw - X0); };
  const part = (v = 1.5) => { const o = bro(e, k), d = k.x - o.x; if (Math.abs(d) < 84) k.x = F.clamp(k.x + (Math.abs(d) < 4 ? -k.face : Math.sign(d)) * v, X0, F.G.rw - X0); };   // the stroke spent, he draws back off his brother: two men again, not one heap
  switch (k.st) {
    case 'idle': case 'walk': position(e, k, F); if (!k.flank) part(0.5); break;
    case 'hurt': if (k.t >= (k.hold || 40)) set(k, 'idle'); break;
    case 'kneel':   // on one knee, his weight on the blade or the shield he has planted, the ash running out
      if (k.ash > 0 && k.ash-- % 3 === 0) e.fx.push({ x: k.x + F.rnd(-10, 10), y: k.y - F.rnd(50, 90), vx: F.rnd(-0.3, 0.3), vy: F.rnd(0.3, 0.9), c: (k.ash & 1 ? EMBER : DUST)[F.irnd(0, 2)], t: 0 });
      if (k.t === k.hold - RISE) { F.sfx('grind'); F.debris(k.x - k.face * 10, k.y - 6, 6, DUST); }   // he gathers his feet: his plate grinds, dust off the knee
      if (k.t > k.hold - RISE && k.t % 6 === 0) e.fx.push({ x: k.x - k.face * F.rnd(4, 16), y: k.y - 4, vx: -k.face * F.rnd(0.3, 0.8), vy: -F.rnd(0.2, 0.6), c: DUST[F.irnd(1, 2)], t: 0 });
      if (k.t >= k.hold) { set(k, 'hurt', { hold: 16 }); e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); }
      break;
    // ---- the Elder
    case 'raise': part(0.6); if (k.t < 18) { face(); k.x += k.face * 0.3; } if (k.t === 4) F.sfx('groan'); if (k.t >= 42) { set(k, 'cleave', { btw: aimed(e, k, F) }); F.sfx('swingHeavy'); } break;
    case 'cleave': if (k.fi === 0) blow(F, e, k, rel(k, 10, -230, 120, 140), DMG.cleave, 'cleave', null);   // (aloft it is not yet in his brother)
       if (k.fi === 1) blow(F, e, k, rel(k, 16, -150, 116, 150), DMG.cleave, 'cleave');
      if (k.fi === 2 && k.t === 9) { F.shake(8); F.sfx('thud'); F.debris(k.x + k.face * 125, k.y - 4, 8, DUST); }
      if (k.t >= 40) set(k, 'idle'); break;
    case 'back': {
      const T = k.pin && q ? q.T : k.wheel ? T2(e, 44) : k.quick ? 26 : T2(e, 34);
      if (k.pin && q) toward(q.M, 70, 104, 1.6);
      else if (k.wheel) { if (k.t % 3 === 0) F.debris(k.x + F.rnd(-26, 26), k.y - 2, 1, DUST); }   // his back to him: the dust turning at his feet
      else if (k.t < 10) face();
      if (k.t === 6) F.sfx('groan');
      if (k.t >= T) {
        if (k.wheel) { k.face = Math.sign(p.x - k.x) || k.face; set(k, 'whirl', { wheel: true, btw: aimed(e, k, F) }); k.vx = k.face * 3.8; k.end = F.clamp(p.x + k.face * 100, X0, F.G.rw - X0); }
        else set(k, 'reap', { pin: k.pin, btw: k.pin || aimed(e, k, F) });
        F.sfx('swingHeavy');
      }
      break; }
    case 'reap': if (k.t > 12) part(); if (k.t <= 6 && !k.pin) k.x = F.clamp(k.x + k.face * 2, X0, F.G.rw - X0);   // the step into the cut
      if (k.fi <= 1) blow(F, e, k, rel(k, -30, -46, 180, 46), DMG.reap, k.pin ? 'pincer' : 'reap');
      if (k.t % 4 === 0 && k.fi <= 1) F.debris(k.x + k.face * 120, k.y - 2, 1, DUST);
      if (k.t >= 32) set(k, 'idle'); break;
    case 'whirl': k.x = F.clamp(k.x + k.vx, X0, F.G.rw - X0);
      blow(F, e, k, rel(k, -110, -100, 220, 64), DMG.wheel, 'wheel', rel(k, 0, -100, 110, 64)); if (k.t % 8 === 0) F.sfx('swing'); if (k.t % 5 === 0) F.debris(k.x, k.y - 2, 1, DUST);
      if (k.st === 'whirl' && ((k.vx > 0 ? k.x >= k.end : k.x <= k.end) || k.t > 120 || k.x <= X0 || k.x >= F.G.rw - X0)) set(k, 'hurt'); break;
    case 'plant': if (k.t < 16) face(); if (k.t === 6) F.sfx('groan'); if (k.t > 12 && k.t < HARROW.at && k.t % 6 === 0) F.debris(k.x + k.face * 48, e.floor - 2, 1, DUST);
      if (k.t === HARROW.at) { F.shake(9); F.sfx('slam'); F.debris(k.x + k.face * 48, e.floor - 4, 10, DUST); const H = HARROW, b = []; for (let i = 0; i < H.n; i++) { const x = k.x + k.face * (H.first + i * H.step); if (x < TILE * 2 || x > F.G.rw - TILE * 2) break; b.push({ x, at: i * H.every, v: i % 2, flip: (i * 7) % 3 === 0 }); } e.harrow = { t: 0, b, btw: aimed(e, k, F), met: false }; }
      if (k.t >= 78) set(k, 'idle'); break;
    // ---- the Younger
    case 'coil': { const T = T2(e, 34); if (k.t < T - 6) face(); if (k.t === 6) F.sfx('groan'); if (k.t === T - 14) { k.glint = 14; F.sfx('cast'); }
      if (k.t >= T) { set(k, 'vault', { btw: aimed(e, k, F) }); k.mx = F.clamp(p.x, X0 - 30, F.G.rw - X0 + 30); k.vx = (F.clamp(k.mx - k.face * VAULT.reach, X0, F.G.rw - X0) - k.x) / VAULT.T; k.vy = -VAULT.g * VAULT.T / 2; F.sfx('dash'); F.debris(k.x, e.floor - 2, 6, DUST); }
      break; }
    case 'vault': k.x += k.vx; k.vy += VAULT.g; k.y += k.vy;
      if (k.t > 19) { const t = tip(k); blow(F, e, k, [t[0] - 14, t[1] - 30, 28, 38], DMG.vault, 'vault'); }
      if (k.st === 'vault' && (k.y >= e.floor || k.t > 60)) { const btw = k.btw, met = k.met; k.y = e.floor; k.vx = k.vy = 0; set(k, 'land', { btw }); k.met = met; F.shake(9); F.sfx('slam'); F.debris(k.x + k.face * VAULT.reach, e.floor - 4, 10, DUST); }
      break;
    case 'land': if (k.t <= 3 && !k.met) blow(F, e, k, rel(k, 42, -56, 40, 56), DMG.vault, 'vault');   // his spear fast in the flags: an opening
      if (k.st === 'land' && k.t >= T2(e, 56)) set(k, 'idle'); break;
    case 'couch': {
      const T = k.pin && q ? q.T : k.bash ? 26 : T2(e, 34);
      if (!k.pin) part(0.8);
      if (k.pin && q) toward(q.M, 110, 150, 1.6); else if (k.t < 12) face();
      if (k.t === T - 14 && !k.bash) { k.glint = 14; F.sfx('cast'); }
      if (k.t >= T) { const pin = k.pin, bash = k.bash; set(k, 'lunge', { pin, bash, btw: pin || aimed(e, k, F) }); k.end = pin && q ? q.M - k.face * 14 : bash ? k.x + k.face * 16 : p.x + k.face * 30; F.sfx('swingHeavy'); }
      break; }
    case 'lunge': if (k.t < 20) k.x = F.clamp(k.x + F.clamp((k.end - k.x) * 0.24, -14, 14), X0, F.G.rw - X0); else part();
      if (k.bash) { if (k.t < 10) blow(F, e, k, rel(k, -26, -84, 72, 84), DMG.bash, 'bash'); }
      else if (k.t < (k.pin ? 14 : 18)) { const t = tip(k), x0 = k.x + k.face * 20, x1 = t[0] + k.face * 8; blow(F, e, k, [Math.min(x0, x1), t[1] - 12, Math.abs(x1 - x0), 22], DMG.lunge, k.pin ? 'pincer' : 'lunge', [t[0] - 17 - k.face * 9, t[1] - 12, 34, 24]); }   // (only its point goes into his brother)
      if (k.st === 'lunge' && k.t >= T2(e, k.bash ? 36 : 56)) set(k, 'idle'); break;
    case 'heave': if (k.t < 20) face(); if (k.t === 6) F.sfx('groan'); if (k.t >= T2(e, 34)) { set(k, 'hurl'); throwJav(e, k, F); k.n = (k.n || 0) + 1; } break;
    case 'hurl': if (k.t >= T2(e, 24) && !flying(e, F)) { if ((k.n || 0) < (e.p2 || (F.p.onGround && F.p.y < e.floor - 40) ? 2 : 1)) set(k, 'heave'); else { k.n = 0; set(k, 'idle'); } } break;
  }
  const b = k.box; if (k.st === 'kneel') { b[0] = k.x - 26; b[1] = k.y - 110; b[2] = 52; b[3] = 110; } else { b[0] = k.x - 24; b[1] = k.y - 150; b[2] = 48; b[3] = 150; }
}
// a javelin thrown in an arc to where he stands (it sticks where it lands). One that he was standing at the Elder's side
// for, and stepped away from, comes down in the Elder.
function throwJav(e, k, F) {
  const p = F.p, x = k.x + k.face * 30, y = k.y - 140, tx = p.x + (p.vx || 0) * 10, ty = p.y - 20, T = p.onGround && p.y < e.floor - 40 ? 50 : F.clamp(Math.abs(tx - x) / 6, 24, 50), g = 0.2, E = e.k[0];   // (up at a gallery: a high lob, down on him)
  const lure = Math.abs(p.x - E.x) < 40 && p.y > e.floor - 40 && E.st !== 'kneel';
  F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - y) / T - 0.5 * g * T, g, r: 6, dmg: Math.round(F.st(e).atk * DMG.jav), life: 220, frames: JAV[0], dur: 99, stick: true, parry: true,
    think: (s) => { if (s.stuck) return; s.frames = JAV[idx(s.vx, s.vy, 16)];
      const sb = [s.x - s.r, s.y - s.r, 2 * s.r, 2 * s.r], P = F.p;
      if (lure && s.vy > 0 && s.y > P.y - 70 && E.st !== 'kneel' && E.st !== 'death' && !e.dying && over(sb, E.box) && !over(sb, [P.x - 12, P.y - 64, 24, 64])) {   // (low in the Elder, clear of him: one that would meet him is his)
        s.dead = true; cross(e, k, E, F, 'javelin', sb); k.n = 0; if (k.st === 'hurt') k.hold = 30;
      } } });
  F.sfx('swing');
}
// the harrow: one blade after another up through the flags, along the floor from the greatsword's point
function harrow(e, F) {
  const h = e.harrow, H = HARROW, p = F.p, o = e.k[1]; if (!h) return; h.t++; let live = false;
  for (const b of h.b) { const u = h.t - b.at - H.mark; if (u >= H.stand + H.down) continue; live = true;
    if (u < 0) { if (u > -H.mark && u % 6 === 0) F.debris(b.x, e.floor - 2, 1, DUST); continue; }
    if (u === 0) { F.sfx(b.v ? 'clank' : 'clang'); F.debris(b.x, e.floor - 4, 3, DUST); }
    if (u < H.up) { const q = [b.x - 10, e.floor - 44, 20, 44], reel = p.state === 'hurt' || p.state === 'flinch' || p.hurtT > 0;
      if (!h.met && (absStrike(F, e, q, Math.round(F.st(e).atk * DMG.harrow)) || reel)) h.met = true;
      else if (h.btw && !h.met && o.st !== 'kneel' && o.y >= e.floor && over(q, o.box)) { h.btw = false; cross(e, e.k[0], o, F, 'harrow', q); } } }
  if (!live) e.harrow = null;
}
function tearRacks(e, F) { e.torn = true; F.shake(8); F.sfx('thud'); for (const x of e.racks) F.debris(x, e.floor - 60, 10, ['#3e1620', '#5c2226', '#844030']); }
function effects(e) { let dead = false; for (const f of e.fx) { f.t++; f.x += f.vx; f.y += f.vy; if (f.y > e.floor - 2) { f.y = e.floor - 2; f.vy = 0; f.vx = 0; } if (f.t > 90) f.dead = dead = true; } if (dead) e.fx = e.fx.filter((f) => !f.dead); }
// he strikes whichever is nearer him; that one is the boss's body for the blow and the numbers
function place(e, F) {
  const p = F.p, [A, B] = e.k, k = Math.abs(A.x - p.x) <= Math.abs(B.x - p.x) ? A : B; e.near = k;
  for (let i = 0; i < 4; i++) e.box[i] = k.box[i]; e.x = k.x; e.y = k.y; e.face = k.face;
  if (e.struck && e.flash <= 0) e.struck = null;
}
