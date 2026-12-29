// The Larder Butcher (art: tools/art/bosses/undercroft.mjs with _butcher.mjs, _butcher_clips.mjs and _butcher_kit.mjs;
// atlases boss_undercroft, _two once he has both cleavers, _loose for the rail and all that leaves his hands). The
// castle's cook and butcher, twice Straker's height in a striped shirt, a leather apron and a tall cap, a cleaver in one
// fist and a meat hook on a chain in the other. He stands in the middle of the larder honing the cleaver on a steel and
// takes no notice of anybody until Straker comes close, hurts him, or has kept him waiting.
//   meat     he is a mass: a man on his feet cannot walk through him (he is put back out to the side he came from); only
//            a slide goes between his boots. He does not hurt by touch: what stands before him is chopped (the fist and
//            the forearm come down with the blade, so there is no standing in under it), what crowds him is barged
//   the hide cold meat a hand thick: a blade laid on him while he stands his ground only opens the hide (a third of the
//            blow, a grey number, a dull thud, no blood and no flash). He bleeds in full when he is spent: the cleaver
//            stuck, hauling the hook or straining on the gaff, winded after a barge, after a cask or a throw
//   THE RAIL His hams, flitches and strings of sausages hang in the fight: six of them on chains from trucks that run on
//            an iron track, just above his head (he is drawn before them, and the view is asked to take the rail in). A blade that meets one
//            cuts it down (jump for it), and a ham that comes down on the Butcher's head drives him to one knee, the
//            toque over his eyes, for a long moment: it takes a sixteenth of his life, and while he is on his knee EVERY
//            BLOW BITES DOUBLE. The rail is the way to kill him. A crimson rim runs round him for the last 24 ticks on
//            his knee, and he heaves up through whoever still stands against him (a blow, and it knocks him back). What
//            is cut down is gone until the rail is wound down again (when he goes berserk, and eight seconds after the
//            last ham has fallen)
//   chop     he sinks, heaves the cleaver up and back over his head and holds it there (the tell: for as long as he
//            likes); a crimson rim runs round him an eighth of a second before it falls. THE FIRST ONE OF THE FIGHT nicks
//            the hook of a ham on its way over (`nick`), and the ham swings and creaks on its chain from then on: so he is
//            shown that the rail is loose. The next blow to meet it, Straker's or his, has it straight down. It comes down through the
//            planks in front of him and bites deep: he has to work it free. Punish him then. He turns with Straker
//            while he heaves it up, not once it is held
//   rake     he whirls the hook round over his head on its chain (the tell), throws it out OVER Straker to bite the
//            planks behind him, takes up the slack, and hauls it back along the floor: jump it as it comes. He stands
//            open while he hauls
//   gaff     the hook swung round underarm at his side while he looks up (the tell), thrown up into the ham that hangs
//            nearest Straker; the chain stands taut while he takes the strain, then he tears the ham down off the rail
//            at where Straker stands (its shadow shows where). Three answers: step off the shadow; stand in under him so
//            that the nearest ham is the one over his own head, and he pulls it down on himself; or ROB HIM: cut the
//            hooked ham away while the chain is taut and he pitches onto his knee with the slack (double, as under a ham)
//   cask     he stoops for a cask, heaves it up over his head (the tell) and bowls it along the floor: jump it. If
//            Straker is up on a gallery he lobs it at him instead: be somewhere else when it comes down
//   lunch    (whole only) hurt, with Straker well off and a ham over his own head, he reaches it down and eats it, and
//            every mouthful gives him some of his life back. A blow while he has his mouth full and he CHOKES on it:
//            bent double, open to everything, till he has coughed it up. Leave him to it and he throws the bone away
//   barge    three blows laid on him out of turn (not while he is spent or down), or a man who crowds him: he sinks
//            into a crouch and stays down, a crimson rim on him and dust at his boots (the tell: a third of a second),
//            then drives two strides through whoever stands there, from the knee up. Slide between his boots, or be
//            gone. He stands winded after it, his back turned
//   guard    the house's Cleaver block (src/bosses/responses.js): he draws the cleaver across his steel before his chest
//            and stands behind the two until its special (Meat hook, Cleaver toss) has flown AND come down: he starts
//            nothing of his own while a token, a thrown thing or a ham of his is still in the air. It comes no sooner
//            than six seconds after the last, and never on the heels of the stuck cleaver. Berserk he crosses the two
// At half his life he roars, hurls the hook away, draws the second cleaver from the strap on his back and strikes the
// two together, and the rail is wound down fresh. The hook's moves are gone and he comes on: from mid floor he walks up to Straker, as often as not, before
// he strikes.
//   jointing the near cleaver down, a stride and the far one down, a stride and both together: three chops that walk
//            fifty pixels up the larder, each raised before it falls. The last turns on Straker if he has got behind
//            (the blades hang up there while his weight comes round). He can be LED: if a ham hangs a stride ahead of
//            him when he heaves the cleavers up, and Straker stands under it or a little beyond it, and the three chops
//            walk him under it without once finding Straker (and without his turning), both blades go up through its
//            chain and it fells him. The third chop is the heavy one (it throws). Both blades stick at the end, and
//            longer than the one
//   charge   the barge, run the length of the larder: he crouches (the same tell) and comes on at a run until he is past
//            Straker or out of floor. Slide between his boots or take a gallery; he skids to a stand, winded, his back
//            turned
//   haul     he takes the rail by its ring and hauls the whole row at Straker: the trucks run, the chains pay out, and the
//            meat goes across the larder at chest height and back again. Duck under it, or strike one as it comes: it
//            flies back the way the blow sent it and brains him
//   cleaver  the spare sent spinning high across the larder to come down where Straker will be (its shadow shows
//            where); it sticks in the floor, and he draws another. He steps out from under the rail before he throws
// Dying: the cleavers drop, he sits down where he stood, the rail runs in over him, and he looks up. The first ham knocks
// his cap off, up onto the hook it fell from (he is bald); the rest comes down on him; the bare hooks run off along the rail
// for more, his cap riding with them, come back hung, and let go again. His cap is the last thing to arrive. The heap stays.
// The arena: the larder (src/areas/undercroft.js lays its two galleries; the rail is this module's own).
const T = 16;
const MEAT = ['#4e1e2e', '#7c3a40', '#a8605a', '#cc8c7a'], WOOD = ['#2b1814', '#45271a', '#653c22', '#8a5a30'], IRON = ['#232a40', '#5d6c88', '#93a3b8'], SMOKED = ['#5a2c18', '#8a4a22', '#b86c2c', '#c05a5a', '#efe8d6'];
const LEFT = { hone: 1, wake: 1, berserk: 1 }, DOWN = { brained: 1, dazed: 1, getUp: 1 }, DAZED = { brained: 1, dazed: 1 };
const FAST = { chopBack: 1, throwUp: 1, throw: 1 };
const TWO = { idle: 1, walk: 1, turn: 1, chopUp: 1, chopHold: 1, chopStuck: 1, chopBack: 1, flurry: 1, bargeUp: 1, barge: 1, winded: 1, throwUp: 1, throw: 1, haulUp: 1, haul: 1, haulBack: 1, guard: 1, guardBreak: 1, brained: 1, dazed: 1, getUp: 1 };
const MAN = 'boss_undercroft', PAIR = 'boss_undercroft_two', LOOSE = 'boss_undercroft_loose';   // which atlas a motion of his is in
// a blow laid on him in one of these (or while he stands winded after a barge) is earned: it does not bring the barge on
const OPEN = { chopStuck: 1, chopBack: 1, hookWait: 1, hookHaul: 1, hookBack: 1, gaffWait: 1, gaffYank: 1, gaffHold: 1, lunchUp: 1, lunch: 1, choke: 1, haul: 1, haulBack: 1, guardBreak: 1, ...DOWN };
const spent = (e) => !!OPEN[e.state] || e.t < (e.winded || 0) || (e.state === 'throw' && (e.fr ?? 0) >= 1) || (e.state === 'caskBowl' && (e.fr ?? 0) >= 2);
const STEPS = [[6, 11], [13, 18], [20, 25], [28, 33], [36, 41]];
const ZIG = [[6, 11], [15, 21], [7, 12], [17, 23], [9, 14]];   // the east racks, wall-out-wall-out-wall
const HAMS = 6, GAP = 88, HANG = 148, TRACK = 250, CAPHOOK = -140;              // the rail: how many, how far apart, how high the middle of a ham hangs, how high the track is they run on
const FOOT = 106;   // how high the foot of a ham is that a blade must reach: off one leap a thrust gets to 114, a knife to 118, a sword to 149
const HAUL = { out: 264, v: 2.3, dip: 90, from: 40, back: 3.4, gal: [22, 58], cd: 640 };   // the row hauled at Straker: how far, how fast, how far down it hangs then (its middle at 58 px: a man who ducks is under it), how far before him it comes down, and between which tiles (the galleries' ends)
const LUNCH = { far: 165, below: 0.9, bite: 0.022, cd: 960 };   // his dinner: how far off Straker is, how hurt he is himself, what a mouthful gives him, how long till the next
const HIGH = [50, -156, 74, 44], LOW = [58, -104, 62, 104];   // a cleaver coming over (where the blade of it is), and the cut down into the planks
// his numbers (ticks, whole and berserk; and shares of his attack)
const HOLD = { chop: [[14, 30], [12, 20]], cue: [8, 6], hook: 32, gaff: 28, taut: 22, barge: [20, 16], turn: 24 };
const LIE = { stuck: [40, 50], dazed: [90, 70], robbed: 70, winded: [30, 26] };
const DMG = { chop: 0.95, joint: 1.0, last: 1.3, barge: 0.95, heave: 0.95, hook: 0.9, ham: 0.9, row: 0.65, cask: 0.9, lob: 0.8, toss: 1.0 };
const BRAIN = 0.06, DOUBLE = 2, HIDE = 1 / 3, PRESSED = 3, REHANG = 480, RUN = 2.6, SHEAR = 20, AIR = 90, GUARDED = 360, BAIT = [28, 68, -16, 40];
// what of his is still on its way to Straker: a token of the house's volley, a thing thrown or falling, a cask not yet past him
const aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.rail && !s.dead && !s.stuck && (s.token || (s.r > 0 && (s.g || !s.vx || (F.p.x - s.x) * s.vx > 0))));

const nm = (e, a) => (e.p2 && TWO[a] ? a + '2' : a);
const ptOf = (e, F, name) => { const an = F.an(e); return (an && an[name] && an[name][F.frame(e)]) || null; };
const pt = (e, F, name) => { const q = ptOf(e, F, name); return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const K = (e, F, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 99 : k; };   // a picture of the clip that plays, by the name its painter gave it
const until = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += Array.isArray(an.dur) ? an.dur[k] : an.dur; return t; };
const show = (e, F, clip) => { e.atlas = /2$|^berserk$|^death$/.test(clip) ? PAIR : MAN; F.anim(e, clip, true); };
function go(e, F, state, cd, clip = state) { e.state = state; show(e, F, nm(e, clip)); e.k = 0; e.fired = 0; e.lf = -1; e.fr = 0; if (cd !== undefined) e.cd = cd; }
const dust = (F, x, y, n, c = WOOD) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, c); };
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
// what is not the man (the rail, what he throws, what he drops): never flashed with him
const still = (ctx, e, F, name, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, name, x, y, flip, null); e.atlas = a; };
// a dithered shadow on the floor, half-width hw
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(x + i, y + j, 1, 1); }   // on the floor's lit top, where it shows
// a chain of links along a line on the screen: a flat link, a link on edge, in turn
function chain(ctx, x0, y0, x1, y1) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / 5));
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
    if (i & 1) { ctx.fillStyle = IRON[1]; ctx.fillRect(x - 1, y - 2, 2, 4); ctx.fillStyle = IRON[2]; ctx.fillRect(x - 1, y - 2, 1, 1); }
    else { ctx.fillStyle = IRON[0]; ctx.fillRect(x - 2, y - 1, 4, 3); ctx.fillStyle = IRON[2]; ctx.fillRect(x - 1, y - 1, 2, 1); }
  }
}
const hookFrame = (dx, dy) => 'hook_' + ((Math.round(Math.atan2(dy, dx) / (Math.PI / 8)) + 16) % 16);
const uni = (a, b) => { if (!a) return b; if (!b) return a; const x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]); return [x, y, Math.max(a[0] + a[2], b[0] + b[2]) - x, Math.max(a[1] + a[3], b[1] + b[3]) - y]; };
// a blow given as a box in the world
const strikeBox = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
// the cut down into the planks (LOW, before him) and what comes down with it: the fist and the forearm, from before his
// hip out to the hand that holds the blade (`hand` or `hand2`), so that a man who stands in under the chop is under it
function chopBox(e, F, hands) {
  let b = LOW.slice(); const hp = pt(e, F, 'hip');
  for (const n of hands) { const h = pt(e, F, n); if (!h || !hp) continue; const x0 = (hp[0] - e.x) * e.face + 20, x1 = (h[0] - e.x) * e.face; if (x1 > x0) b = uni(b, [x0, h[1] - e.y - 10, x1 - x0, e.y - h[1] + 10]); }
  return b;
}

function body(e, F) {
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 25, e.y - 130, 50, 130]; return; }
  const top = Math.min(e.y - 20, h[1] - 16), cx = (h[0] + hp[0]) / 2;
  e.box = [cx - 25, top, 50, e.y - top];
}
// he is a mass of meat: a man on his feet is put back out of it each tick (to the side he came from); only a slide goes
// between his boots
function shove(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.dying || e.beaten || e.state === 'hone' || e.state === 'wake') { e.pside = 0; return; }
  const hw = 6, x0 = b[0] - hw, x1 = b[0] + b[2] + hw, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y;
  if (!inX || !inY || p.state === 'slide') { if (!inX || p.state === 'slide') e.pside = Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; return; }
  let s = e.pside || Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; const need = s > 0 ? x1 - p.x : p.x - x0, v = Math.min(need, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(s * v)) { s = -s; e.pside = s; move(s * Math.min(4, s > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}

// ---------------------------------------------------------------- the rail
// the hams, hung where the floor is open. Each is its own thing in the room (a missile that never flies), so they
// hang there before he wakes and after he is dead, and a blade that meets one cuts it down whenever it does. While he
// is in the room he draws them himself, BEHIND him (draw, below); once he is gone they draw themselves
function rail(e, F) {
  const fy = F.floorAt(e.x, e.y - 40, e.y + 80) ?? e.y, mid = F.G.rw / 2; e.fy = fy; e.hams = []; e.run = null;
  for (let i = 0; i < HAMS; i++) {
    const x = Math.round(mid + (i - (HAMS - 1) / 2) * GAP), h = { x0: x, x, y: fy - HANG, top: fy - TRACK, kind: i % 3, st: 'hang', jerk: 0, lt: 0, low: 0, nick: 0, off: 0, lean: 0, mid: 0 }; e.hams.push(h);
    F.shoot(e, { x, y: h.y, r: -999, life: 1e9, ghost: true, rail: true, pierce: true, dmg: Math.round(F.st(e).atk * DMG.ham),
      think: (s) => {
        if (i === 0) runRow(e, F);
        if (h.nick) swing(h, e, F); s.x = h.x + h.mid; s.y = h.y = fy - HANG + h.low; s.vx = s.vy = 0; if (h.jerk > 0) h.jerk--;
        s.dmg = Math.round(F.st(e).atk * DMG.row); s.r = e.run && e.run.ph === 'out' && h.st === 'hang' && !e.dying && !e.dead && (h.low > 60 || Math.abs(F.p.y - (fy - 96)) < 20) && (h.x - e.x) * e.run.d > 20 ? 11 : -999;   // (up at the galleries the row goes by at a man's head)
        if (h.st === 'lower') { if (++h.lt >= 50) { h.st = 'hang'; h.jerk = 14; F.sfx('clank'); } return; }
        const ab = F.atkBox(); if (!ab || (h.st !== 'hang' && h.st !== 'hooked') || !F.overlap(ab, h.low > 0 ? [h.x - 14, h.y - 24, 28, 48] : [h.x + h.mid - (h.nick ? 20 : 14), h.y - (h.nick ? 40 : 24), h.nick ? 40 : 28, HANG - (h.nick ? 90 : FOOT) + (h.nick ? 40 : 24)])) return;   // (its foot is in reach of a fist, a knife or a thrust off one leap; a nicked one lets go at a touch, off a short leap: a thumb that leaves JUMP to strike)
        if (h.low > 30) knock(e, F, h); else dropHam(e, F, h, false); F.sfx('hit'); F.debris(h.x, h.y - 24, 3, IRON); F.shake(2);
      },
      draw: (ctx, s, sx, sy) => { if (e.dead) drawHam(ctx, e, F, h, sx, sy); } });
  }
}
// the hook the first chop of the fight has caught on its way over: its ham goes to and fro on the chain, less and less, and never quite hangs still again. k: how far one has come from its rest
const SWING = { far: [30, 130], out: 9, still: 4, turn: 0.075, die: 0.9965 };
const ahead = (e, face = e.face) => { const a = (h) => (h.x - e.x) * face; return e.hams.filter((h) => h.st === 'hang' && a(h) > SWING.far[0] && a(h) < SWING.far[1]).sort((g, h) => Math.abs(a(g) - 80) - Math.abs(a(h) - 80)); };   // the hams a chop goes past, the best placed first
function nick(e, F) {
  const near = ahead(e), loose = near.find((h) => h.nick);
  if (loose) { dropHam(e, F, loose, true, 10); F.sfx('hit'); F.debris(loose.x, loose.y - 24, 3, IRON); return; }
  const h = near[0]; if (e.nicked || !h) return; e.nicked = true; h.nick = 1; h.arc = SWING.out; h.way = e.face; F.sfx('clang'); F.sfx('creak'); F.spawnFx('spark', h.x - e.face * 4, h.y - 34); F.debris(h.x, h.y - 30, 6, IRON);
}
function swing(h, e, F) {
  if (h.st !== 'hang' || h.low > 0 || e.run || e.dying || e.dead) { if (h.st === 'gone' || h.st === 'lower') h.nick = 0; h.off = h.lean = h.mid = 0; return; }
  const was = Math.cos((h.nick - 1) * SWING.turn), now = Math.cos(h.nick * SWING.turn); h.arc = Math.max(SWING.still, h.arc * SWING.die); h.off = Math.round(h.arc * h.way * Math.sin(h.nick * SWING.turn)); h.lean = Math.abs(h.off) < 3 ? 0 : (Math.abs(h.off) < 6 ? 1 : 2) * Math.sign(h.off); h.mid = h.off + h.lean * 5; if (was > 0 !== now > 0 && h.arc > 7) F.sfx('creak'); h.nick++;
}
// the row on the move: out over his head and down at Straker while he hauls; up out of the way and home again when he lets go
function runRow(e, F) {
  const u = e.run; if (!u) return;
  if (u.ph === 'in') { let far = 0; e.hams.forEach((h, i) => { const to = e.x + (i - (HAMS - 1) / 2) * 15, d = to - h.x; h.x += Math.sign(d) * Math.min(Math.abs(d), 9); far = Math.max(far, Math.abs(d)); }); if (far > 2 && F.G.tick % 7 === 0) F.sfx('clank'); return; }   // (his end: they gather over him)
  if (u.ph === 'out') { u.v = Math.min(HAUL.v, u.v + 0.12); u.s = Math.min(HAUL.out, u.s + u.v); if (F.G.tick % 12 === 0) F.sfx('chainrun'); if (u.s >= HAUL.out) u.ph = 'back'; }
  else { u.s = Math.max(0, u.s - HAUL.back); }
  let up = 0;
  for (const h of e.hams) {
    if (u.home) { const d = h.x0 - h.x; h.x += Math.sign(d) * Math.min(Math.abs(d), 4); up = Math.max(up, Math.abs(d)); } else h.x = h.x0 + u.d * u.s;
    const a = (h.x - e.x) * u.d, low = u.ph === 'out' && h.st === 'hang' && a > HAUL.from && h.x > HAUL.gal[0] * T && h.x < HAUL.gal[1] * T ? HAUL.dip : 0;
    h.low += Math.max(-5, Math.min(4, low - h.low)); up = Math.max(up, h.low);
  }
  if (u.ph === 'back' && u.s <= 0 && up <= 0) e.run = null;
}
// a ham that comes at Straker on the running rail, and meets his blade: off its hook and back the way he faces. If it finds the Butcher, it fells him
function knock(e, F, h) {
  const d = F.p.face || 1, fy = e.fy; h.st = 'gone'; F.sfx('swingHeavy'); F.freeze(3); F.debris(h.x, h.y, 5, SMOKED);
  F.shoot(e, { x: h.x, y: h.y, vx: d * 5.4, vy: -2.3, g: 0.16, r: -999, life: 200, ghost: true, kind: h.kind,
    think: (s) => {
      const b = e.box; if (b && !e.dying && !e.dead && !e.beaten && !LEFT[e.state] && !DOWN[e.state] && s.x > b[0] - 10 && s.x < b[0] + b[2] + 10 && s.y > b[1] - 6 && s.y < b[1] + b[3]) { s.dead = s.spent = true; e.sent = (e.sent || 0) + 1; brain(e, F, s); return; }
      if (s.y >= fy - 12 || F.solid(s.x, s.y)) s.dead = true;
    },
    onEnd: (s) => { if (s.spent) return; F.debris(s.x, s.y, 7, SMOKED); F.spawnFx('dust', s.x, fy, { front: true }); F.sfx('squelch'); },
    draw: (ctx, s, sx, sy) => still(ctx, e, F, fallFrame(s, 3), sx, sy) });
}
// one hook of the rail at (hx, hy) on the screen: its truck on the track, the chain, and what is still on it (or the bare hook)
function drawHam(ctx, e, F, h, hx, hy) {
  const k = h.st === 'lower' ? 1 - (1 - Math.max(0, h.lt) / 50) ** 2 : 1, dy = Math.round((h.top + 76 - h.y) * (1 - k)), y1 = hy + dy - 58, y0 = hy + (h.top - h.y) + 20, jx = h.jerk > 0 && h.st !== 'gone' ? ((h.jerk >> 1) & 1 ? 1 : -1) : 0; hx = Math.round(hx);
  if (h.off && h.st === 'hang') {   // swinging: a short length of chain at a time, each a little farther over than the one it hangs from
    const Y = hy - 58, at = (y) => Math.round((h.off * Math.max(0, y - y0)) / (Y - y0)); for (let y = Y - 12; y > y0 - 12; y -= 12) still(ctx, e, F, 'rail12', hx + at(y + 9), y);
    still(ctx, e, F, 'truck' + (((h.x % 24) + 24) % 24 / 6 | 0), hx, y0 - 20); still(ctx, e, F, h.lean ? `lean_${h.kind}${h.lean < 0 ? h.lean + 2 : h.lean + 1}` : 'hang_' + h.kind, hx + h.off, hy); return;
  }
  let yy = y1; while (yy - 48 >= y0 - 4) { yy -= 48; still(ctx, e, F, 'rail', hx, yy); } while (yy > y0) { yy -= 12; still(ctx, e, F, 'rail12', hx, yy); }
  still(ctx, e, F, 'truck' + (((h.x % 24) + 24) % 24 / 6 | 0), hx, y0 - 20);
  if (h.st === 'gone') { still(ctx, e, F, 'railhook', hx, y1 + 58); return; }
  still(ctx, e, F, (h.jerk > 0 || h.low > 8 || h.st === 'hooked' || h === e.aim ? 'hang_' : 'rest_') + h.kind, hx + jx, hy + dy); if (h.st === 'hooked') still(ctx, e, F, 'hook_12', hx + jx - 4, hy + 10);
}
// the rail wound down again: every bare hook is hung
function rehang(e, F) { let n = 0; for (const h of e.hams) if (h.st === 'gone') { h.st = 'lower'; h.lt = -n * 5; n++; } if (n) { F.sfx('chainrun'); F.sfx('door'); F.shake(2); } e.bare = 0; }
const fallFrame = (s, n = 5) => `fall_${s.kind}_` + (Math.floor(s.t / n) % 8);
// a ham comes off its chain and falls where it hung. hurt: it can strike Straker (one he cut himself cannot); tell:
// it jerks on the chain that long first. One that meets the Butcher's head on the way fells him
function dropHam(e, F, h, hurt, tell = 0) {
  if (h.st === 'gone' || h.st === 'lower') return; h.st = 'gone';
  const fy = e.fy;
  const x0 = h.x + h.mid; h.nick = h.off = h.lean = h.mid = 0;
  F.shoot(e, { x: x0, y: h.y, vx: 0, vy: 0, g: 0, r: hurt ? 10 : -999, life: 400, ghost: true, tell, kind: h.kind, dmg: Math.round(F.st(e).atk * 0.8),
    think: (s) => {
      if (s.tell > 0) { s.tell--; s.x = x0; s.y = h.y; s.vy = 0; if (s.tell) return; F.sfx('swing'); }
      s.g = 0.34;
      const hd = pt(e, F, 'head');
      if (hd && !e.dying && !e.dead && !e.beaten && !LEFT[e.state] && !DOWN[e.state] && s.x > Math.min(hd[0], e.x) - 26 && s.x < Math.max(hd[0], e.x) + 22 && s.y > hd[1] - 18 && s.y < hd[1] + 34) { s.dead = s.spent = true; brain(e, F, s); return; }
      if (s.y >= fy - 12) s.dead = true;
    },
    onEnd: (s) => { if (s.spent || s.y < fy - 40) return; F.debris(s.x, fy - 6, 7, SMOKED); F.spawnFx('dust', s.x, fy, { front: true }); F.sfx('squelch'); F.shake(2); },
    draw: (ctx, s, sx, sy) => {
      if (hurt) shadow(ctx, sx, sy + (fy - s.y), Math.round(7 + Math.min(1, s.t / 30) * 7));
      if (s.tell > 0) still(ctx, e, F, 'hang_' + s.kind, sx + ((s.tell >> 1) & 1 ? 1 : -1), sy); else still(ctx, e, F, fallFrame(s), sx, sy);
    } });
}
// the ham on his head
function brain(e, F, s) {
  const dmg = Math.max(1, Math.round(e.hpMax * BRAIN));
  e.hp = Math.max(1, e.hp - dmg); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true;
  e.owed = dmg; F.sfx('squelch'); F.sfx('thud'); F.sfx('groan'); F.shake(7); F.freeze(5); F.debris(s.x, s.y, 10, SMOKED); e.flash = 6;
  unhook(e); letGo(e); e.struck = 0; e.brains = (e.brains || 0) + 1; e.rob = false;
  e.harmless = true; go(e, F, 'brained');
}
// the ham that hangs nearest Straker, within the hook's reach
function nearestHam(e, F) {
  let best = null, bd = 1e9;
  const first = e.nicked ? [] : ahead(e).slice(0, 2);   // (nor either of those his first chop is meant for; nor ever the one it has caught)
  for (const h of e.hams) { if (h.st !== 'hang' || h.nick || first.includes(h)) continue; const d = Math.abs(h.x - F.p.x), r = Math.abs(h.x - e.x); if (r > 300 || d > 200) continue; if (d < bd) { bd = d; best = h; } }
  return best;
}

// ---------------------------------------------------------------- what he throws
// the hook raked: out over Straker's head to bite the planks beyond him, then hauled back to the fist along the floor
function rake(e, F) {
  const p = F.p, d = e.face, [lo, hi] = bounds(F), fy = e.fy, h0 = pt(e, F, 'handF') || [e.x + d * 46, e.y - 110], n = 38, g = 0.38;   // lofted: it clears a standing man's head by half his height
  let tx = p.x + d * 60; if ((tx - e.x) * d < 130) tx = e.x + d * 130; if ((tx - e.x) * d > 340) tx = e.x + d * 340; tx = F.clamp(tx, lo - 16, hi + 16);
  return F.shoot(e, { x: h0[0], y: h0[1], vx: (tx - h0[0]) / n, vy: (fy - 8 - h0[1] - (g * n * n) / 2) / n, g, r: 8, life: 700, ghost: true, pierce: true, ph: 0, k: 0, dmg: Math.round(F.st(e).atk * DMG.hook),
    think: (s) => {
      if (s.ph === 0) { if (s.vy > 0 && s.y >= fy - 8) { s.ph = 1; s.k = 0; s.y = fy - 8; s.vx = s.vy = s.g = 0; F.sfx('thud'); F.sfx('door'); F.shake(3); dust(F, s.x, fy, 5); } else if (s.t % 8 === 0) F.sfx('swing'); return; }
      s.k++; s.vy = 0;
      if (s.ph === 1) { if (s.k > 16) { s.ph = 2; s.k = 0; F.sfx('door'); } return; }
      s.vx = -d * Math.min(6.2, 2.2 + s.k * 0.4); if (s.k % 4 === 0) F.debris(s.x, fy - 3, 1, WOOD); if (s.k % 9 === 0) F.sfx('step');
      if ((s.x - (e.x + d * 40)) * d <= 0) s.dead = true;
    },
    draw: (ctx, s, sx, sy) => {
      const g2 = pt(e, F, 'handF') || [e.x + d * 46, e.y - 80], hx = sx + (g2[0] - s.x), hy = sy + (g2[1] - s.y);
      if (s.ph === 0) { chain(ctx, hx, hy, sx - d * 3, sy); still(ctx, e, F, hookFrame(s.vx, s.vy), sx, sy); return; }
      const fx = hx + d * 30, fl = sy + 5; chain(ctx, hx, hy, fx, fl); if ((sx - fx) * d > 6) chain(ctx, fx + d * 5, fl, sx - d * 2, fl);
      still(ctx, e, F, s.ph === 1 ? 'hook_1' : 'hook_0', sx, sy + (s.ph === 1 ? 2 : -2), d < 0);
    } });
}
// the gaff: the hook up into a ham on the rail (0), the chain taut (1), the ham torn down at Straker (2), the hook reeled home (3)
function gaff(e, F, h) {
  const d = e.face, fy = e.fy, [lo, hi] = bounds(F), h0 = pt(e, F, 'handF') || [e.x + d * 16, e.y - 146], n0 = 11, hand = () => pt(e, F, 'handF') || [e.x + d * 16, e.y - 130];
  return F.shoot(e, { x: h0[0], y: h0[1], vx: (h.x - h0[0]) / n0, vy: (h.y + 4 - h0[1]) / n0, g: 0, r: -999, life: 700, ghost: true, ph: 0, k: 0, kind: h.kind, dmg: Math.round(F.st(e).atk * DMG.ham),
    think: (s) => {
      s.k++;
      if (s.ph === 0) { if (s.k >= n0) { if (h.st !== 'hang') { s.ph = 3; return; } s.ph = 1; s.k = 0; s.x = h.x; s.y = h.y + 4; s.vx = s.vy = 0; h.st = 'hooked'; h.jerk = 99; F.sfx('door'); F.sfx('squelch'); F.shake(2); } return; }
      if (s.ph === 1) {   // taut: he may yet be robbed of it
        if (h.st !== 'hooked') { s.ph = 3; s.robbed = true; return; }
        if (s.pull && Math.abs(h.x - (e.x + d * 10)) < 34) { h.st = 'hang'; dropHam(e, F, h, true); s.ph = 3; F.sfx('swingHeavy'); F.debris(s.x, s.y - 20, 3, IRON); return; }   // it hung over his own head: he has pulled it down on himself
        if (s.pull) { const p = F.p, n = 30, g = 0.3; s.ph = 2; s.k = 0; h.st = 'gone'; s.tx = F.clamp(p.x + (p.vx || 0) * 8, lo, hi); s.ty = Math.min(fy, p.y) - 10; s.vx = (s.tx - s.x) / n; s.vy = (s.ty - s.y - (g * n * n) / 2) / n; s.g = g; s.r = 11; s.ham = true; F.sfx('swingHeavy'); F.debris(s.x, s.y - 20, 3, IRON); }
        return;
      }
      if (s.ph === 2) { if (s.vy > 0 && s.y >= s.ty) { s.ph = 3; s.ham = false; s.r = -999; s.g = 0; F.debris(s.x, s.y, 9, SMOKED); F.spawnFx('dust', s.x, s.y + 10, { front: true }); F.sfx('squelch'); F.sfx('thud'); F.shake(4); } return; }
      const q = hand(), dx = q[0] - s.x, dy = q[1] - s.y, l = Math.hypot(dx, dy) || 1, sp = Math.min(l, 9); s.g = 0; s.vx = (dx / l) * sp; s.vy = (dy / l) * sp; if (l < 12) s.dead = true;
    },
    draw: (ctx, s, sx, sy) => {
      const q = hand(), hx = sx + (q[0] - s.x), hy = sy + (q[1] - s.y);
      if (s.ph === 2) shadow(ctx, sx + (s.tx - s.x), sy + (s.ty + 10 - s.y), Math.round(6 + Math.min(1, s.k / 30) * 8));
      chain(ctx, hx, hy, sx, sy - (s.ph === 1 || s.ham ? 4 : 0));
      if (s.ph === 1) return;   // the hook is in the ham (the rail draws it)
      if (s.ham) still(ctx, e, F, fallFrame(s), sx, sy);
      still(ctx, e, F, hookFrame(s.ph === 3 ? -s.vx : s.vx, s.ph === 3 ? -s.vy : s.vy), sx, sy - (s.ham ? 6 : 0));
    } });
}
// a cask bowled along the floor (rolling) or lobbed up at a gallery; it bursts into staves where it ends
function cask(e, F, lob) {
  const p = F.p, d = e.face, x = e.x + d * 60, fy = e.fy;
  const burst = (s) => { F.debris(s.x, s.y, 10, WOOD); F.debris(s.x, s.y, 3, IRON); F.spawnFx('dust', s.x, s.y + 12, { front: true }); F.sfx('thud'); F.shake(3); };
  if (!lob) return F.shoot(e, { x, y: fy - 17, vx: d * 3.3, vy: 0, r: 14, life: 400, dmg: Math.round(F.st(e).atk * DMG.cask), onEnd: burst,
    think: (s) => { if (s.t % 10 === 0) F.sfx('step'); if (s.t % 7 === 0) F.debris(s.x - d * 10, fy - 2, 1, ['#3a2a30']); },
    draw: (ctx, s, sx, sy) => { const i = Math.floor(Math.abs(s.x - x) / 13.4) % 8; still(ctx, e, F, 'cask_' + (d > 0 ? (8 - i) % 8 : i), sx, sy); } });
  const n = 52, g = 0.24, y0 = e.y - 138, tx = F.clamp(p.x, ...bounds(F)), ty = p.y - 16;
  return F.shoot(e, { x: e.x + d * 10, y: y0, vx: (tx - e.x - d * 10) / n, vy: (ty - y0 - (g * n * n) / 2) / n, g, r: 12, life: 300, dmg: Math.round(F.st(e).atk * DMG.lob), onEnd: burst,
    draw: (ctx, s, sx, sy) => still(ctx, e, F, 'cask_' + (Math.floor(s.t / 4) % 8), sx, sy) });
}
// the spare cleaver, spinning high over the larder to come down where Straker will be; it sticks in the floor
function cleaver(e, F) {
  const p = F.p, [lo, hi] = bounds(F), h0 = pt(e, F, 'handF') || [e.x + e.face * 40, e.y - 130], x0 = h0[0], y0 = Math.min(h0[1], e.y - 126), tx = F.clamp(p.x + (p.vx || 0) * 20, lo, hi), n = 54, g = 0.22, fy = e.fy;
  const vx = (tx - x0) / n, d = vx >= 0 ? 1 : -1;
  F.shoot(e, { x: x0, y: y0, vx, vy: (fy - 12 - y0 - (g * n * n) / 2) / n, g, r: 10, life: 260, stick: 70, dmg: Math.round(F.st(e).atk * DMG.toss),
    think: (s) => {
      if (s.stuck) { if (!s.landed) { s.landed = 1; F.sfx('thud'); F.shake(3); dust(F, s.x, fy, 3, IRON); } return; }
      if (s.t % 9 === 0) F.sfx('swing');
    },
    draw: (ctx, s, sx, sy) => {
      if (!s.stuck) { shadow(ctx, sx + (tx - s.x), sy + (fy - s.y), Math.round(5 + Math.min(1, s.t / n) * 8)); const i = Math.floor(s.t / 2) % 16; still(ctx, e, F, 'cleaver_' + (d > 0 ? i : (16 - i) % 16), sx, sy, false); }
      else still(ctx, e, F, 'cleaver_in', sx, sy + (fy - s.y) + 1, d < 0);
    } });
}

export default {
  area: 'undercroft', id: 'undercroft', atlas: MAN, name: 'The Larder Butcher',
  remains: true,   // the rail hangs in the larder after him, and what it let fall on him lies there with his cap on it (init: beaten)
  // tall 196: the view is asked to take in the rail over him, not only his crown (a short phone view rises to it when
  // Straker leaves the floor: src/world.js keeps his feet in it).
  // atk 14 (was 10): the hero he meets wears 18 points of armour, taken off every blow flat, so at 10 only the chop
  // was felt. hp 800 (was 220): at 220 a man who only stood and swung had him down in eleven seconds; a man who has
  // learned him lays about half his blows on the knee, double. His blows (DMG, shares of his attack) are set so that a
  // man who misreads one tell in three is in real danger and one who reads them is hit a few times: 18 the chop, the
  // barge and the heave, 20 / 20 / 31 the jointing, 16 the hook, the ham and the cask, of the 109 a hero has here
  hp: 880, atk: 14, def: 1, xp: 170, gold: [10, 18], w: 20, h: 130, tall: 196, armour: true, touch: 0, weak: ['fire', 'thrust'], resist: ['crush', 'ice'],
  bits: MEAT,

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // the shelves: ledges climbing from both ends four rows a step, as many as the height gives room for, the middle of
    // the floor left open. The west racks climb as a stair; the east racks zig-zag, out over the floor and back to the
    // wall and out again, so the two walls climb differently (and unlike any other arena's ledges)
    STEPS.forEach(([a, b], i) => { const y = F0 - 4 * (i + 1); if (y - 4 < 2) return;
      if (b < W / 2 - 5) { A.plat(a, b, y); A.feat('feat2', Math.round((a + b) / 2), y); }
      const [c, d] = ZIG[i]; if (d < W / 2 - 5) { A.plat(W - 1 - d, W - 1 - c, y); A.feat('feat2', W - 1 - Math.round((c + d) / 2), y); } });
    // the stores along the back wall: the great tun by each end, the bottle racks, casks, barrels, sacks and crates
    A.feat('feat5', 8, F0); A.feat('feat5', W - 9, F0);
    A.feat('feat3', 14, F0); A.feat('feat3', W - 15, F0);
    A.feat('feat0', 20, F0); A.feat('feat1', W - 21, F0);
    if (W > 50) { A.feat('feat1', 26, F0); A.feat('feat0', W - 27, F0); }
    A.feat('feat4', Math.round(W / 2) - 7, F0); A.feat('feat2', Math.round(W / 2) + 7, F0);
    // (the hams over the open middle are the fight's own now: this module hangs them, and they can be cut down)
    for (const x of [5, 11, W - 12, W - 6]) A.ent('candle', x, F0);
  },

  init(e, F) {
    e.state = 'hone'; e.anim = 'hone'; e.face = F.p && F.p.x < e.x ? -1 : 1; e.k = 0; e.p2 = false; e.last = []; e.struck = 0; e.age = 0; e.bare = 0; e.lunchCd = 300; e.haulCd = 0; e.atlas = MAN; F.need(LOOSE); F.need(PAIR); rail(e, F);
    // beaten: the larder is as he left it, the rail hung again, and he is not there
    if (F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]) { e.beaten = true; e.harmless = true; e.box = [e.x, -999, 1, 1]; for (const h of e.hams) h.st = 'gone'; heap(e, F, e.x, e.face, true); }
  },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk, [LO, HI] = bounds(F), hams = e.hams, P2 = e.p2 ? 1 : 0;
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--; if (e.lunchCd > 0) e.lunchCd--; if (e.haulCd > 0) e.haulCd--; if (++e.age % 90 === 0 && e.struck > 0) e.struck--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.fr = fr;
    if (hams.some((h) => h.st !== 'gone')) e.bare = 0; else if (++e.bare > REHANG && !DOWN[e.state] && !e.run) rehang(e, F);
    shove(e, F);
    switch (e.state) {
      case 'hone': if (first && fr === K(e, F, 'ring')) spark(e, F); F.face(e); if (Math.abs(F.dx(e)) < 260 || e.k > 170 || e.hp < e.hpMax) go(e, F, 'wake'); break;   // at his work till there is somebody near enough to look up at
      case 'wake':
        if (first && fr === K(e, F, 'roar')) { F.sfx('groan'); F.shake(5); for (const h of hams) h.jerk = 30; }
        if (fin) go(e, F, 'idle', 16);
        break;
      case 'idle': {
        if (e.keep && e.cd > 0) break;   // winded after a barge: he has not turned yet
        if (e.keep) { e.keep = false; show(e, F, nm(e, 'idle')); }
        // the house's guard has begun (responses.js): the steel (or the other cleaver) up behind the flat of the blade
        if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6) { F.face(e); go(e, F, 'guard'); e.guarded = true; break; }
        if (F.dx(e) * e.face < -10) { go(e, F, 'turn', Math.max(e.cd, 2)); break; }
        // one thing to read at a time: he stands behind his guard until the house's special has flown, and starts nothing
        // of his own while a token, a thrown thing or a ham of his is still in the air (AIR ticks at most)
        if (e.counterArt) { e.guarded = true; break; }
        if (e.guarded) { e.guarded = false; e.replyAt = Math.max(e.replyAt || 0, e.t + GUARDED); }
        if (e.cd <= 0 && aloft(e, F) && (e.air = (e.air || 0) + 1) < AIR) break;
        if (e.cd <= 0) { e.air = 0; choose(e, F); }
        break;
      }
      case 'turn': if ((fr >= K(e, F, 'half') || fin) && !e.fired) { e.fired = 1; e.face = -e.face; F.sfx('step'); } if (fin) go(e, F, e.onWalk ? 'walk' : 'idle'); break;
      case 'guard': {
        const q = e.counterArt, an = F.an(e), k = K(e, F, 'ring'), t = until(an, k);
        if (q && q.cancelled) { go(e, F, 'guardBreak'); F.sfx('deny'); F.shake(4); break; }
        if (!e.fired) { if (q && q.age < q.lead) e.at = Math.min(e.at, t - 1); else { e.fired = 1; e.at = t; spark(e, F); F.sfx('swingHeavy'); } }   // the two rung together, and away it goes
        if (fin) go(e, F, 'idle', e.p2 ? 8 : 14);
        break;
      }
      case 'guardBreak': if (fin) go(e, F, 'idle', e.p2 ? 10 : 18); break;
      case 'walk': {
        e.onWalk = false; if (F.dx(e) * e.face < -10) { go(e, F, 'turn'); e.onWalk = true; break; } const d = Math.abs(F.dx(e)), sp = e.p2 ? 0.945 : 7 / 12, nx = e.x + e.face * sp, q = e.counterArt;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) { F.sfx('step'); F.shake(1); }
        if (d < 90 || (e.wt = (e.k > 1 ? e.wt : e.wt && e.wt < 900 ? e.wt : 0) + 1) > (e.p2 ? 80 : 110) || nx <= LO || nx >= HI || q || e.struck >= PRESSED) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the chop; berserk, the jointing
      case 'chopUp':
        if (fr < 2) F.face(e);
        // berserk: the ham he can be led under is the one a stride ahead of him as the cleavers start up, that Straker stands under or just beyond
        if (first && fr === 0) { e.found = false; e.bait = e.p2 ? hams.find((h) => { const a = (h.x - e.x) * e.face, b = (p.x - h.x) * e.face; return h.st === 'hang' && a >= BAIT[0] && a <= BAIT[1] && b >= BAIT[2] && b <= BAIT[3]; }) || null : null; if (e.bait) e.bait.jerk = 20; }
        if (fin) { go(e, F, 'chopHold'); const h = HOLD.chop[P2]; e.holdN = h[0] + Math.floor(Math.random() * (h[1] - h[0] + 1)); } break;
      case 'chopHold':   // held as long as he likes; the crimson rim is the cue
        if (e.k === e.holdN) { F.telegraph(e, 'heavy', HOLD.cue[P2], { hold: false }); F.sfx('groan'); }
        if (e.k >= e.holdN + HOLD.cue[P2]) { go(e, F, e.p2 ? 'flurry' : 'chop'); F.sfx('swingHeavy'); }
        break;
      case 'chop': {
        if (fr === 0) F.strike(e, HIGH, Math.round(atk * DMG.chop)); else if (fr === 1) F.strike(e, chopBox(e, F, ['hand']), Math.round(atk * DMG.chop));
        if (fr === 0 && first) nick(e, F); if (fr === 1 && first) bite(e, F, 'tip', 7);
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'flurry': {
        const an = F.an(e), adv = an && an.adv && an.adv[fr], last = fr >= 8, dmg = Math.round(atk * (last ? DMG.last : DMG.joint));
        if (first && fr === 0) e.turn = 0;
        if (first && fr === 6 && Math.sign(F.dx(e)) === -e.face && Math.abs(F.dx(e)) > 24) { e.face = -e.face; e.turn = HOLD.turn; e.found = true; dust(F, e.x, e.y, 3); F.sfx('step'); F.sfx('groan'); }   // the last of the three turns on him if he has got behind
        if (fr === 7 && e.turn > 0) { e.turn--; e.at--; }   // and it costs him: the blades hang up there while his weight comes round
        if (first && adv) { const nx = F.clamp(e.x + e.face * adv, LO, HI); e.x = nx; if (fr === 2 || fr === 6) { F.sfx('step'); dust(F, e.x, e.y, 0); } }
        if ((fr === 0 || fr === 4 || fr === 8) ? F.strike(e, HIGH, dmg) : (fr === 1 || fr === 5 || fr === 9) && F.strike(e, chopBox(e, F, fr === 1 ? ['hand'] : fr === 5 ? ['handF'] : ['hand', 'handF']), dmg)) e.found = true;
        if (first && fr === 1) bite(e, F, 'tip', 5); if (first && fr === 5) bite(e, F, 'tipF', 5); if (first && fr === 9) { bite(e, F, 'tip', 8); bite(e, F, 'tipF', 0); }
        if (first && (fr === 3 || fr === 7)) F.sfx('swingHeavy');
        if (first && fr === 7 && !e.turn && !e.found) {   // both blades up to the rail. If his strides have walked him under the ham Straker led him to, never once finding him, they shear it off its chain
          const h = e.bait; if (h && h.st === 'hang' && Math.abs(h.x - (e.x - e.face * 8)) < SHEAR) { dropHam(e, F, h, true, 8); F.sfx('hit'); F.debris(h.x, h.y - 24, 3, IRON); e.selfCut = (e.selfCut || 0) + 1; e.lastSelf = h; }
        }
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'chopStuck': if (e.k > LIE.stuck[P2]) { go(e, F, 'chopBack'); F.sfx('step'); dust(F, e.x + e.face * 96, e.y, 3); } break;
      case 'chopBack': if (fin) { e.replyAt = Math.max(e.replyAt || 0, e.t + 60); go(e, F, 'idle', e.p2 ? 8 : 16); } break;
      // ---- the hook raked
      case 'hookSwing':
        if (e.k % 16 === 1) F.sfx('swing');
        if (e.k > HOLD.hook) go(e, F, 'hookThrow');
        break;
      case 'hookThrow': if (fr >= 1 && !e.fired) { e.fired = 1; e.hook = rake(e, F); F.sfx('swingHeavy'); } if (fin) go(e, F, 'hookWait'); break;
      case 'hookWait': if (!e.hook || e.hook.dead || e.k > 200) endHook(e, F); else if (e.hook.ph === 2) go(e, F, 'hookHaul'); break;
      case 'hookHaul': if (first && fr === 1) F.sfx('step'); if (!e.hook || e.hook.dead || e.k > 200) endHook(e, F); break;
      case 'hookBack': if (fin) go(e, F, 'idle', 14); break;
      // ---- the gaff
      case 'gaffSwing':
        if (e.k % 16 === 1) F.sfx('swing'); if (e.aim && e.aim.st === 'hang') e.aim.jerk = Math.max(e.aim.jerk, 6);   // the one he has picked out shakes all the while
        if (e.k > HOLD.gaff) { if (e.aim && e.aim.st === 'hang') go(e, F, 'gaffThrow'); else go(e, F, 'hookBack'); }
        break;
      case 'gaffThrow': if (!e.fired) { e.fired = 1; e.hook = gaff(e, F, e.aim); F.sfx('swingHeavy'); } if (fin) go(e, F, 'gaffWait'); break;
      case 'gaffWait':
        if (e.hook && e.hook.robbed) { rob(e, F); break; }   // the ham cut away while he took the strain
        if (!e.hook || e.hook.dead || e.hook.ph === 3 || e.k > 120) { go(e, F, 'gaffHold'); break; }   // it was gone before the hook got there: he has hooked nothing
        if (e.hook.ph === 1 && e.hook.k > HOLD.taut) { e.hook.pull = true; go(e, F, 'gaffYank'); F.sfx('groan'); }
        break;
      case 'gaffYank': if (fin) go(e, F, 'gaffHold'); break;
      case 'gaffHold': if (!e.hook || e.hook.dead || e.k > 200) endHook(e, F); break;
      // ---- the cask
      case 'caskLift': if (first && fr === K(e, F, 'heave')) { F.sfx('groan'); dust(F, e.x + e.face * 74, e.y, 3); } if (fin) go(e, F, 'caskBowl', undefined, e.lob ? 'caskLob' : 'caskBowl'); break;
      case 'caskBowl': if (fr >= (e.lob ? 0 : 1) && !e.fired) { e.fired = 1; cask(e, F, e.lob); F.sfx('swingHeavy'); if (!e.lob) F.shake(3); } if (fin) go(e, F, 'idle', 18); break;
      // ---- the barge (berserk and at range: the charge). He crouches and stays down, then comes on through whoever
      // stands there; only a slide goes under it. bargeUp holds the chop's first frame; barge runs his walk
      case 'bargeUp':
        if (first && fr === K(e, F, 'paw')) { dust(F, e.x - e.face * 24, e.y, 2); F.sfx('step'); }
        if (e.k >= HOLD.barge[P2]) { go(e, F, 'barge'); e.bx0 = e.x; F.sfx('swingHeavy'); }
        break;
      case 'barge': {
        const sp = RUN, nx = e.x + e.face * sp, far = e.long ? 230 : 64, gone = Math.abs(e.x - e.bx0), past = (p.x - e.x) * e.face < -46;
        const b = e.box, f0 = e.face > 0 ? b[0] + b[2] - e.x - 12 : e.x - b[0] - 12;
        F.strike(e, [f0, -118, 30, 88], Math.round(atk * DMG.barge));   // from his knee up: a slide goes under it
        if (first && (fr === 0 || fr === 4)) { F.sfx('step'); F.shake(2); dust(F, e.x - e.face * 10, e.y, 0); }
        if (nx <= LO || nx >= HI || gone >= far || (e.long && past && gone > 60) || !F.walk(e, sp)) { e.winded = e.t + LIE.winded[P2]; e.replyAt = Math.max(e.replyAt || 0, e.t + LIE.winded[P2] + 30); F.sfx('step'); dust(F, e.x + e.face * 16, e.y, 3); go(e, F, 'idle', LIE.winded[P2], 'winded'); e.keep = true; }
        break;
      }
      // ---- the ham on his head
      case 'brained': if (e.owed && (fr >= 1 || fin)) { F.number(e.x, e.y - 112, e.owed, '#ffb35a', true); e.owed = 0; } if (first && fr === 1) {   // (his knee goes first, and then it is told what it cost him)
        F.sfx('thud'); F.shake(5); dust(F, e.x + e.face * 20, e.y, 4); } if (fin) go(e, F, 'dazed'); break;
      case 'dazed': { const n = e.rob ? LIE.robbed : LIE.dazed[P2]; if (e.k === n - 24) { F.telegraph(e, 'heavy', 34, { hold: false }); F.sfx('groan'); } if (e.k > n) go(e, F, 'getUp'); break; }
      case 'getUp':   // he heaves up under the crimson rim: whoever still stands against him is thrown
        if (fr === 1 && e.k < 12) { const b = e.box; strikeBox(e, F, [b[0] - 14, b[1], b[2] + 28, b[3]], Math.round(atk * DMG.heave)); if (first) { F.shake(3); dust(F, e.x, e.y, 3); } }
        if (fin) { e.harmless = false; e.replyAt = Math.max(e.replyAt || 0, e.t + 120); go(e, F, 'idle', 8); } break;
      // ---- half his life: berserk
      case 'berserk':
        if (first && fr === K(e, F, 'roar')) { F.sfx('groan'); F.shake(8); F.freeze(5); for (const h of hams) h.jerk = 40; rehang(e, F); }
        if (first && fr === K(e, F, 'hurl')) { e.dropped = [e.x - e.face * 56, e.y]; F.sfx('door'); F.sfx('thud'); dust(F, e.dropped[0], e.y, 4, IRON); }
        if (first && (fr === K(e, F, 'clash') || fr === K(e, F, 'clash2'))) { spark(e, F); F.shake(3); }
        if (fin) { e.wantP2 = false; go(e, F, 'idle', 8); }
        break;
      // ---- berserk: the spare cleaver thrown
      case 'clear': {   // a ham hangs over him: he steps out from under the rail before he throws
        const sp = 0.945, nx = e.x + e.face * sp;
        if (first && (fr === 0 || fr === 4)) F.sfx('step');
        if (e.k > 44 || nx <= LO || nx >= HI || !hams.some((h) => h.st !== 'gone' && Math.abs(h.x - e.x) < 26) || !F.walk(e, sp)) go(e, F, 'throwUp');
        break;
      }
      case 'throwUp': if (fin) go(e, F, 'throw'); break;
      case 'throw':
        if (!e.fired) { e.fired = 1; cleaver(e, F); F.sfx('swingHeavy'); }
        if (first && fr === K(e, F, 'draw')) F.sfx('swing'); if (fin) go(e, F, 'idle', 12); break;
      // ---- his dinner: nobody troubles him, so he has a ham down off the rail and eats it, and it does him good. A blow while his mouth is full
      // sends it down the wrong way
      case 'lunchUp':
        if (first && fr === K(e, F, 'take')) { const h = e.aim; if (!h || h.st !== 'hang') { e.lunchCd = 240; go(e, F, 'idle', 10); break; } h.st = 'gone'; h.jerk = 0; F.sfx('clank'); }
        if (fin) go(e, F, 'lunch'); break;
      case 'lunch':
        if (e.gulp) { e.gulp = false; go(e, F, 'choke'); F.sfx('groan'); F.shake(3); const m = pt(e, F, 'mouth'); if (m) F.debris(m[0] + e.face * 14, m[1], 8, SMOKED); break; }
        for (let i = 0; i < 4; i++) { if (first && fr === K(e, F, 'bite' + i)) F.sfx('squelch'); if (first && fr === K(e, F, 'tear' + i)) { const n = Math.min(e.hpMax - e.hp, Math.max(1, Math.round(e.hpMax * LUNCH.bite))); if (n > 0) { e.hp += n; F.number(e.x, e.box[1] - 8, n, '#8fd07a'); } const m = pt(e, F, 'mouth'); if (m) F.debris(m[0] + e.face * 10, m[1], 3, SMOKED); } }
        if (first && fr === K(e, F, 'gone')) { bone(e, F); F.sfx('swing'); }
        if (fin) go(e, F, 'idle', 12); break;
      case 'choke': if (first && (fr === K(e, F, 'thump') || fr === K(e, F, 'thump2'))) { F.sfx('thud'); F.shake(2); } if (first && fr === K(e, F, 'cough')) { const m = pt(e, F, 'mouth'); F.sfx('groan'); if (m) { F.debris(m[0], m[1], 9, SMOKED); } } if (fin) go(e, F, 'idle', 14); break;
      // ---- berserk: the whole rail hauled at Straker, hand under hand: the row comes out over his head and down at a man's chest. Duck it, or send one back
      case 'haulUp': if (first && fr === K(e, F, 'take')) { F.sfx('clank'); for (const h of hams) h.jerk = 26; } if (first && fr === K(e, F, 'pull')) { F.sfx('groan'); F.shake(3); } if (fin) { go(e, F, 'haul'); e.run = { d: e.face, s: 0, v: 0, ph: 'out' }; } break;
      case 'haul': if (first && fr === K(e, F, 'pull')) { F.sfx('step'); F.shake(1); } if (!e.run || e.run.ph !== 'out') go(e, F, 'haulBack'); break;
      case 'haulBack': if (first && fr === K(e, F, 'draw')) F.sfx('swing'); if (fin) go(e, F, 'idle', 10); break;
    }
    body(e, F);
  },

  // cold meat a hand thick: a blade laid on him while he stands his ground only opens the hide (HIDE of it); he bleeds
  // in full when he does not (spent: stuck, hauling, winded...), and double while he is on his knee
  incoming(e, raw) { if (DAZED[e.state]) return raw * DOUBLE; e.hide = !LEFT[e.state] && !spent(e); return e.hide ? Math.max(1, Math.round(raw * HIDE)) : raw; },

  hit(e, dmg, a, F) {
    if (LEFT[e.state] || e.beaten) return false;
    if (e.hide) {   // out of turn: the hide takes it (a grey number, a dull thud, no blood), and three of them bring the barge
      e.hide = false; e.flash = 0; e.hp = Math.max(1, e.hp - dmg); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true;
      if (!a.quiet) { e.struck = (e.struck || 0) + 1; const b = e.box; F.number(e.x, b[1] - 8, dmg, '#8f98b5'); F.sfx('thud'); }
      return false;
    }
    if (e.state === 'lunch' && !a.quiet) e.gulp = true;        // down the wrong way
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;              // he always goes berserk before he falls
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    const fl = e.fy ?? e.y; e.p2 = true;
    show(e, F, 'death'); e.state = 'death'; e.harmless = true; e.lf = -1; e.k = 0; F.sfx('groan'); F.shake(6);
    for (const s of F.G.foeShots || []) if (s.from === e && !s.rail) s.dead = true;
    unhook(e); e.run = null; e.fl = fl; e.knife = []; e.falls = []; e.pile = -1; e.pt = 0; rehang(e, F); for (const h of e.hams) if (h.st === 'lower') h.lt = 0;
    return true;
  },
  // he lets the cleavers go, sits down where he is, and looks up: every hook on the rail has come to see. Then they let go
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1]; e.k++;
    if (first && fr === K(e, F, 'drop')) { e.knife = [[e.x + e.face * 66, e.face > 0], [e.x - e.face * 58, e.face < 0]]; F.sfx('door'); F.sfx('thud'); for (const k of e.knife) dust(F, k[0], e.fl, 2, IRON); }
    if (first && fr === K(e, F, 'sat')) { F.sfx('thud'); F.sfx('gore'); F.shake(9); dust(F, e.x - e.face * 24, e.y, 6); dust(F, e.x + e.face * 30, e.y, 4); for (const h of e.hams) h.jerk = 20; e.run = { ph: 'in' }; }
    if (first && fr === K(e, F, 'look')) F.sfx('groan');
    const bow = K(e, F, 'bow'), meatFall = (h, y1) => { h.st = 'gone'; e.falls.push({ x: h.x, y: h.y, v: 1, kind: h.kind, t: h.kind * 5, y1 }); };
    if (fr === K(e, F, 'one') - 1) { e.lk = first ? 0 : e.lk + 1; if (e.lk === 12) meatFall(e.hams[2], 96); }   // (it takes as long to fall as he has left to look)
    if (first && fr === K(e, F, 'one')) { F.sfx('thud'); F.sfx('squelch'); F.shake(5); const c = pt(e, F, 'crown') || [e.x, e.y - 100], y = c[1] - e.fl - 4; e.lid = { x: c[0] - e.x, y, x0: c[0] - e.x, y0: y, v: -Math.sqrt(0.44 * Math.max(8, y - CAPHOOK + 16)), t: 0, up: 1 }; }   // and up goes his cap, onto the hook the ham came off
    if (fr >= bow) { const t = e.pt++, H = e.hams;
      if (t < 14 && t % 3 === 0) meatFall(H[[0, 5, 1, 4, 3][t / 3]], 14 + t * 3);
      // the bare hooks run off along the rail for more, out of sight, and come back hung (all but the one that has his cap)
      if (t === 16) { const x0 = F.G.cam.x - 50, x1 = F.G.cam.x + F.G.ww + 50, a = e.x - x0, b = x1 - e.x, L = x0 > 20 || a < e.x - 60, R = x1 < F.G.rw - 20; e.off = L && (!R || a <= b) ? -Math.min(a, e.x - 40) : Math.min(b, F.G.rw - 40 - e.x); F.sfx('chainrun'); }
      if (t >= 16 && t < 84) { let on = 0; H.forEach((h, i) => { const o = (e.off < 0 ? i : 5 - i) * 2, b = 50 + 10 - o, u = Math.max(0, Math.min(1, (t - 16 - o) / 24)), v = Math.max(0, Math.min(1, (t - b) / 24)), w = t < b ? u * u : (1 - v) * (1 - v); h.x = e.x + (i - (HAMS - 1) / 2) * 15 + e.off * w; if (t === b && i !== 2) h.st = 'hang'; if (t === b + 24) h.jerk = 10; on += w > 0 && w < 1; }); if (on && t % 8 === 0) F.sfx('clank'); if (t === 50) F.sfx('chainrun'); }
      if (t >= 90 && t < 105 && t % 3 === 0) meatFall(H[[5, 0, 3, 1, 4][(t - 90) / 3]], 50 + (t - 90) * 2);
      if (t === 122 && e.lid) { const q = e.lid; q.up = 0; q.v = 0; q.t = 0; H[2].jerk = 8; F.sfx('clank'); }   // and last of all, his cap slips off its hook
      for (const [i, at] of [[0, 20], [1, 104], [2, 120]]) if (t === at) { e.pile = i; F.sfx('thud'); F.sfx('squelch'); F.shake(6); for (let k = -2; k <= 2; k++) dust(F, e.x + k * 26, e.fl, 3, SMOKED); } }
    if (e.lid && !e.lid.on) { const q = e.lid, h = e.hams[2], end = -98; q.t++;
      if (q.up === 2) { q.x = h.x - e.x + (h.jerk > 0 ? ((h.jerk >> 1) & 1 ? 1 : -1) : 0); q.y = CAPHOOK; }
      else if (q.up) { q.v += 0.22; q.y += q.v; const n = Math.min(1, q.t / 22); q.x = q.x0 + (h.x - e.x - q.x0) * n; if (q.v > 0 && q.y >= CAPHOOK) { q.up = 2; h.jerk = 10; F.sfx('clank'); } }
      else { q.v = Math.min(1.7, q.v + 0.08); q.y += q.v; if (q.y >= end) { q.y = end; q.on = 1; F.sfx('step'); } } }
    for (const f of e.falls) { f.t++; f.v += 0.4; f.y += f.v; if (f.y > e.fy - f.y1 && !f.end) { f.end = 1; F.debris(f.x, f.y, 3, SMOKED); if (f.t % 2) F.sfx('squelch'); } } e.falls = e.falls.filter((f) => !f.end);
    if (e.lid && e.lid.on && ++e.lid.on > 46) { F.spawnFx('burst_big', e.x, e.y - 40); F.sfx('gore'); F.shake(5); heap(e, F, e.x, e.face); e.run = { ph: 'back', s: 0, home: 1, d: 1 }; F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    // the rail, behind him; the hook he hurled down, and the cleavers he dropped dying (only into the world: a still of
    // the man alone, as the review sheets take, has none of them)
    if (ctx.canvas && ctx.canvas.id === 'world') {
      for (const [i, h] of (e.hams || []).entries()) { if (i === 2 && e.lid && e.lid.up === 2) continue; drawHam(ctx, e, F, h, sx + (h.x - e.x), sy + (h.y - e.y)); }
      if (e.beaten) return;
      if (e.dropped) { const x = sx + (e.dropped[0] - e.x), y = sy; chain(ctx, x + 12, y - 3, x + 50, y - 3); still(ctx, e, F, 'hook_0', x, y - 5, true); }
      if (e.knife) for (const k of e.knife) still(ctx, e, F, 'cleaver_down', sx + (k[0] - e.x), sy + 1, !k[1]);
      // the chain he hauls the rail by: down from the track, through his fist, and the ring on the end of it
      if (/^haul/.test(e.state) && e.fr >= (e.state === 'haulBack' ? 99 : 0)) { const q = ptOf(e, F, 'handF'), x = sx + e.face * 24, y0 = sy + (e.fy - TRACK - e.y) + 6, on = e.state === 'haul' || (e.state === 'haulUp' && e.fr >= K(e, F, 'take')), y1 = on && q ? sy + q[1] : sy - 176; chain(ctx, x, y0, on && q ? sx + e.face * q[0] : x, y1); chain(ctx, x, y1 + 4, x, y1 + 26); still(ctx, e, F, 'pullring', x, y1 + 34); }
      whirl(ctx, e, F, sx, sy, false);
    }
    if (e.beaten) return;
    const an = F.an(e), i = F.frame(e); if (an && !(e.pile >= 2)) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy);
    if (ctx.canvas && ctx.canvas.id === 'world') {
      whirl(ctx, e, F, sx, sy, true);
      for (const f of e.falls || []) still(ctx, e, F, fallFrame(f, 4), Math.round(sx + f.x - e.x), Math.round(sy + f.y - e.y));
      if (e.pile >= 0) still(ctx, e, F, 'heap' + e.pile, sx, sy + 1, e.face < 0); if (e.lid) still(ctx, e, F, e.lid.on ? 'capdown' : 'capfall', Math.round(sx + (e.lid.on ? 0 : lidX(e.lid))), Math.round(sy + e.lid.y), e.face < 0); if (e.lid && e.lid.up === 2) { const h = e.hams[2]; drawHam(ctx, e, F, h, sx + (h.x - e.x), sy + (h.y - e.y)); }   // (its hook drawn over it: it is caught on the point)
     
    }
  },
};

// the hook going round on its chain: flat over his head for the rake (now before him, now behind), upright before his face for the gaff
function whirl(ctx, e, F, sx, sy, front) {
  const a = e.state === 'hookSwing' || (e.state === 'hookThrow' && !e.fired), b = e.state === 'gaffSwing' || (e.state === 'gaffThrow' && !e.fired); if (!a && !b) return; const q = ptOf(e, F, 'handF'); if (!q) return;
  const g = e.k * (a ? 0.4 : 0.36), c = Math.cos(g), s = Math.sin(g); if (b ? !front : front !== s > 0) return; const x = sx + e.face * q[0], y = sy + q[1] - 6, R = a ? 46 : 30, X = x + c * R * e.face, Y = y + s * (a ? 9 : R);
  chain(ctx, x, y, x + c * (R - 14) * e.face, y + s * (a ? 6 : R - 14)); still(ctx, e, F, hookFrame(c, s * (a ? 0.2 : 1)), Math.round(X), Math.round(Y), e.face < 0);
}
// how far aside his cap is: on its way to the hook and on it, where it is; off it, to over the middle of the heap, rocking, and still by the time it lands
const lidX = (q) => { if (q.up) return q.x; const n = Math.min(1, Math.max(0, (-98 - q.y) / 40)); return q.x * n + Math.sin(q.t * 0.12) * 9 * n; };
// what is left of him: the heap the rail let fall, and his cap on it (a thing of the room's, from then on)
function heap(e, F, x, face, old) { const y = e.fy; F.shoot(e, { x, y: y - 40, r: -999, life: 1e9, ghost: true, rail: true, think: (s) => { s.vx = s.vy = 0; }, draw: (ctx, s, sx, sy) => { still(ctx, e, F, 'heap2', sx, sy + 41, face < 0); still(ctx, e, F, 'capdown', sx, sy - 58, face < 0); } }); void old; }
// the bone, over his shoulder
function bone(e, F) { const q = pt(e, F, 'handF') || [e.x, e.y - 150]; F.shoot(e, { x: q[0], y: q[1], vx: -e.face * 1.6, vy: -3, g: 0.2, r: -999, life: 160, ghost: true, onEnd: (s) => { F.sfx('step'); F.debris(s.x, s.y, 3, ['#efe8d6', '#b0a68e']); }, think: (s) => { if (s.y > e.fy - 6) s.dead = true; }, draw: (ctx, s, sx, sy) => still(ctx, e, F, 'bone_' + (Math.floor(s.t / 4) % 8), sx, sy) }); }
// steel on steel
function spark(e, F) { const q = pt(e, F, 'mid') || pt(e, F, 'hand') || [e.x + e.face * 60, e.y - 100]; F.sfx('clank'); F.debris(q[0], q[1], 5, ['#fff7d6', '#ffd27a', '#f47a18']); }
// he has let go of the rail
function letGo(e) { if (e.run && e.run.ph === 'out') e.run.ph = 'back'; }

// a cleaver into the planks at one of his points
function bite(e, F, name, shake) { const t = pt(e, F, name) || [e.x + e.face * 100, e.y]; F.sfx('thud'); if (shake) { F.sfx('gore'); F.shake(shake); } dust(F, t[0], e.y, 7); }
// the hook is his again (and a ham it was left in hangs as it did)
function unhook(e) { if (e.hook) e.hook.dead = true; e.hook = null; for (const h of e.hams || []) if (h.st === 'hooked') h.st = 'hang'; }
function endHook(e, F) { unhook(e); go(e, F, 'hookBack'); F.sfx('door'); }
// robbed of the ham he was hauling on: the chain comes down slack and he pitches onto his knee
function rob(e, F) { if (e.hook) e.hook.dead = true; e.hook = null; e.harmless = true; e.struck = 0; e.robs = (e.robs || 0) + 1; e.rob = true; go(e, F, 'brained'); F.sfx('door'); F.sfx('groan'); F.freeze(4); F.shake(5); F.debris(e.x + e.face * 20, e.y - 120, 5, IRON); }
function barge(e, F, long) { const L = e.last; e.struck = 0; e.long = long; F.face(e); L.unshift('bargeUp'); L.length = Math.min(L.length, 2); go(e, F, 'bargeUp'); F.telegraph(e, 'heavy', HOLD.barge[e.p2 ? 1 : 0], { hold: false }); F.sfx('groan'); }

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), up = p.y < e.y - 56, r = Math.random(), L = e.last;
  if (e.wantP2 && !e.p2) { e.p2 = true; e.struck = 0; go(e, F, 'berserk'); return; }
  // pressed: three blows out of turn and he barges (never twice running)
  if (e.struck >= PRESSED && !up && d < 110 && L[0] !== 'bargeUp') { barge(e, F, false); return; }
  // nobody troubles him: his dinner. Berserk: the whole rail
  const over = e.hams.filter((h) => h.st === 'hang').sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
  if (!e.p2 && !up && d > LUNCH.far && e.lunchCd <= 0 && e.hp < e.hpMax * LUNCH.below && over && Math.abs(over.x - e.x) < 46) { e.lunchCd = LUNCH.cd; e.aim = over; L.unshift('lunch'); L.length = Math.min(L.length, 2); go(e, F, 'lunchUp'); return; }
  if (e.p2 && d > 84 && d < 340 && e.haulCd <= 0 && !e.run && e.hams.filter((h) => h.st === 'hang' && (h.x - e.x) * e.face > -220).length >= 3) { e.haulCd = HAUL.cd; L.unshift('haul'); L.length = Math.min(L.length, 2); go(e, F, 'haulUp'); return; }
  let pick; e.lob = false;
  if (!e.p2) {
    const ham = nearestHam(e, F);
    if (up) pick = d < 80 && p.y > e.y - 110 ? 'chopUp' : r < 0.5 ? 'caskLift' : r < 0.85 ? 'gaffSwing' : 'walk';
    else if (d < 70) pick = r < 0.5 ? 'chopUp' : r < 0.68 ? 'bargeUp' : r < 0.86 ? 'gaffSwing' : 'hookSwing';
    else if (d < 130) pick = r < 0.4 ? 'chopUp' : r < 0.66 ? 'gaffSwing' : r < 0.84 ? 'hookSwing' : 'caskLift';
    else if (d < 260) pick = r < 0.32 ? 'hookSwing' : r < 0.6 ? 'caskLift' : r < 0.9 ? 'gaffSwing' : 'walk';
    else pick = r < 0.34 ? 'caskLift' : r < 0.6 ? 'hookSwing' : r < 0.8 ? 'gaffSwing' : 'walk';
    if (pick === 'gaffSwing' && !ham) pick = up || d >= 130 ? 'caskLift' : 'chopUp';
    if (pick === 'hookSwing' && up) pick = 'caskLift';
    e.aim = pick === 'gaffSwing' ? ham : null;
  } else {
    if (up) pick = d < 80 && p.y > e.y - 110 ? 'chopUp' : r < 0.65 ? 'throwUp' : 'walk';
    else if (d < 80) pick = r < 0.62 ? 'chopUp' : r < 0.84 ? 'bargeUp' : 'throwUp';
    else if (d < 100) pick = r < 0.56 ? 'chopUp' : r < 0.8 ? 'bargeUp' : 'throwUp';
    else if (d < 300) pick = L[0] !== 'walk' && r < 0.5 ? 'walk' : r < 0.72 ? 'throwUp' : r < 0.9 ? 'bargeUp' : 'chopUp';   // he comes on: half the time he walks up to Straker first (and can be led)
    else pick = r < 0.5 ? 'throwUp' : r < 0.8 ? 'bargeUp' : 'walk';
  }
  if (pick !== 'walk' && L[0] === pick && (L[1] === pick || pick === 'bargeUp')) pick = e.p2 ? (pick === 'chopUp' ? 'throwUp' : 'chopUp') : up ? 'walk' : pick === 'caskLift' ? 'hookSwing' : pick === 'chopUp' ? 'gaffSwing' : pick === 'bargeUp' ? 'chopUp' : 'caskLift';
  if (pick === 'gaffSwing' && !e.p2 && !nearestHam(e, F)) pick = 'chopUp';
  if (pick === 'chopUp' && !e.p2 && !e.nicked && !ahead(e, Math.sign(F.dx(e)) || e.face).length && (e.kept = (e.kept || 0) + 1) < 6) pick = L[0] === 'bargeUp' || d > 110 ? 'walk' : 'bargeUp';   // (his first chop is kept for where there is a ham in the way of it: but not for ever)
  if (pick === 'caskLift' && up) e.lob = true;
  if (pick === 'bargeUp') { barge(e, F, e.p2 && d >= 80); return; }
  L.unshift(pick); L.length = Math.min(L.length, 2);
  e.aim = pick === 'gaffSwing' ? nearestHam(e, F) : null;
  if (pick === 'throwUp' && e.hams.some((h) => h.st !== 'gone' && Math.abs(h.x - e.x) < 26)) { go(e, F, 'clear', undefined, 'walk'); return; }
  go(e, F, pick);
}
