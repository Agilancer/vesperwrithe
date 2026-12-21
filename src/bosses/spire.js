// The boss of the Throne Spire: Velscour, the Dark Lord. The last fight. Art: tools/art/bosses/spire.mjs -> atlas
// boss_spire (the Lord) and boss_spire_unbound (the giant, and the Lord's end; tools/art/packs/spire.mjs).
// He waits on his throne on the dais, the sword planted between his feet. When the gates fall his eyes kindle, he
// stands, draws the point out of the stone and comes down to the edge of it.
//
// HIS OWN: THE BLACK GLASS STANDS. What he makes of black glass stays in the hall, and it is turned on him. A lance of
// it that misses stands in the floor as a spike; a fist of the giant tears a crown of it up out of the flags. The
// hero cannot break it (a blow rings it, and it stands the longer); Velscour's own blows do, and pay for it:
//   the Lord     his thrust LODGES in it; a pillar of his fire that blows it apart at his own feet staggers him
//   the giant    a fist that falls beside it is PINNED among the shards; a raking hand that meets it is SPLIT and lies
//                stunned; his gaze is THROWN BACK by it into his own eyes
// Lodged, staggered, pinned, split or blinded, every blow on him counts double.
//
// THE LORD (to 73% of his life). ONE RULE FOR THE CLOAK: hanging, it turns the blade (a seventh lands: a grey number,
// no flash); shut round him (the column: the first fifth of a second of every Rift, and the guard of the house
// layer) nothing lands from the front, and a blow from behind breaks the column and he Rifts. He is open only when he
// is spent after a blow of his own, caught in his glass, or staggered.
// A blow of his that lands buys the hero a breath: his next rest is 40 ticks the longer (in every phase).
//   the Rift     the cloak shuts and twists away; he steps out BEHIND the hero and level with him (on his own fire
//                where there is no floor), the blade drawn back level at the hero's chest (held, a glint at its point),
//                and lunges the length of it and two men more: under it (a crouch, a slide) or over it. Spent, he
//                hangs on the lunge. With half his share gone, if the hero is behind him then, he drops the point, turns
//                on it and reaps back along the floor (jump). A thrust that meets standing glass lodges.
//   the Glass    he sets the sword behind his heel, his hand goes up and lances of black glass gather over it; he
//                flings them one by one at where the hero stands as each leaves his hand (so the hero chooses where
//                they fall). One that misses stands (a dozen seconds, four at most).
//   the Pillars  the sword over his crown, point down, the seams lighting at his own feet (held); driven into the
//                flags: seams under the hero and either side, and pillars of fire go up out of them; then a second
//                ring that brackets where the hero stands (he must not run from it), and from then, both
//                hands on the planted sword, he is open. A seam under glass lights the glass and the reach of its
//                burst; the pillar blows it apart, and within three strides of him that staggers him and ends the
//                working (the stagger is counted from when his pillars are out).
//   the Cut      close by: a crimson tell, seams in the flags before him, the sword up and back behind his head (held), a cleave down through the
//                floor ahead (and through any glass); he turns to wherever the hero has got to and brings it back up.
// WITH A LITTLE OVER A QUARTER OF HIS LIFE GONE he reels, the cloak takes him to the foot of his throne, and there, on a knee behind the
// planted sword, the heart-stone splits his cuirass and the black glass climbs him to the crown. The throne bursts;
// two hands come up out of the fire and take hold of the dais, and the Unbound hauls himself up, shoulders first, and
// roars. (A hero who has seen the hall burn and comes again is shown it in half the time.)
// THE UNBOUND (to 27%), a giant of black glass. A blow on the head, whole, does a quarter (grey, no flash).
//   the Fist     a hand goes up over the hero (low enough to be seen on a phone), clenches (seams under it), draws
//                back and falls. It lies a moment (strike it), and tears a crown of glass up as it lifts. A fist that
//                falls within two paces of a crown is pinned.
//   the Sweep    a hand comes down inside the view, drums its claws, and rakes the floor to the foot of the dais (jump
//                it; it does not climb the steps). A crown in its way splits it.
//   the Gaze     his eyes kindle, a steady line sights from them to seams that light inside the view; the gaze walks
//                the hall on the highest thing under it, white where it strikes, the flags scorched black behind it.
//                It stops at standing glass (stand behind it), which throws it back: BLINDED, his head falls on the
//                dais and his hands drop.
// A LITTLE OVER A QUARTER LEFT: he roars, the glass of him splits, fire takes both ends of the hall. Everything is
// quicker, a crown burns out in six seconds, the gaze walks there and back, and
//   the Clap     both hands come down either side of the hero, drum, and come together where he stands (over one of
//                them, or up); they lie where they meet (strike them). A crown in a hand's way splits that hand and
//                spoils the clap. With every clap the fire at the ends of the hall comes a stride nearer.
// THE END. The giant breaks in view: the jaw drops, the trunk slumps, the head splits and its halves fall, the
// shoulders part, the breast opens, and the Lord falls out of it onto the dais, his sword beside him. He drags
// himself up on it to a knee: one life left in him and one thrust, with nothing behind it. Any blow ends it. He lifts
// the sword in both hands, drives it into the dais between his knees, folds his hands on the pommel and bows his
// head on them, as he sat on his throne, and goes to ash round it from the crown down. The sword stands; its fire
// goes out; when the soul is taken up and its card is gone, a line is hung over the hilt.
const TT = 16, A1 = 'boss_spire', A2 = 'boss_spire_unbound', ZB = { x: 0, y: 0, face: 1 };
const zap = (F, x, y, w, h, dmg, fromX) => { ZB.x = fromX; return F.strike(ZB, [x - fromX, y, w, h], dmg); };
const groundAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, false);
const surfAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, true);
const dirIndex = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * n) % n) + n) % n;
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
// what a blow of his is worth, as a share of his attack (117 at his depth; the hero's harness takes 33 off each)
const DMG = { thrust: 0.62, reap: 0.54, cut1: 0.76, cut2: 0.6, pillar: 0.55, lance: 0.5, burst: 0.45, fist: 0.9, sweep: 0.66, gaze: 0.6, clap: 0.95, edge: 0.48, last: 0.45 };
// HE MEASURES HIMSELF AGAINST WHOEVER STANDS BEFORE HIM, through his own depth and nothing else. The practice hall
// sets a hero LEAD levels over a lord's room (src/practice.js); a hero who comes to him higher than that raises his
// level with him, so the core's own curve moves his life, his blows and the house volley together. It stops at the
// level the whole road makes a hero (ROAD: the journey `666` arrives with, src/secrets.js), so one built past that
// gains by it. What he leaves behind (the soul, the gold) stays his room's.
const LEAD = 4, ROAD = 89, BREATH = 40;   // BREATH: ticks a blow of his that lands adds to his next rest (a king who has drawn blood lowers his point: room to rise, and to drink)
const blow = (e, F, k) => Math.round(F.st(e).atk * DMG[k]);
const P2AT = 0.73, P3AT = 0.27, QUICK = 0.865, CLOAK = 0.15, GLANCE = 0.25;   // the Lord's share of the bar is its first 27%; he quickens with half of that gone
// the giant's measures (px): the waist above the dais top, the head above the waist, where the hands hang, how far he
// sinks when he is blinded and how far his head hangs then; the arm's two bones
const WAIST = 60, HEADY = 126, HOME = 150, SINK = 108, HANG = 44, ARM1 = 104, ARM2 = 96;
const WR = { open0: 87, open1: 87, clench: 79, fist: 67, squash: 57, flat: 46, limp: 34 }, WX = { flat: 36, limp: 36 };   // (a lying hand's wrist is behind it, toward the arm)   // each hand's wrist above its lowest point (tools/art/bosses/_spire_unbound.mjs)
const NAMES = ['Velscour, the Dark Lord', 'Velscour Unbound'];
const VIO = ['#2a0a3a', '#5a1470', '#8a2aa6', '#b85ad0', '#e09af0', '#fff0ff'], GLASS = ['#06040a', '#1c1228', '#3c2a50', '#7a5e8a', '#b85ad0'];
let SEEN = false;   // a hero has brought this fight to the burning hall before (this sitting): the unbinding is shown shorter
// a sparse dither over the world (drawn in the browser only): the hall dimming while he unbinds, and the two or three ticks of a flash
const PATS = {};
function screen(ctx, col, level) {
  const k = col + level; if (PATS[k]) return PATS[k]; const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  x.fillStyle = col; for (let i = 0; i < 16; i++) if (B[i] < level) x.fillRect(i & 3, i >> 2, 1, 1); return (PATS[k] = ctx.createPattern(c, 'repeat'));
}
export function layout(W, F0) { const m = W >> 1; return { m, dais: [m - 6, m + 5], edge: [4, Math.round(W * 0.15)] }; }

export default {
  area: 'spire', id: 'spire', name: NAMES[0],
  hp: 650, atk: 18, def: 4, xp: 1200, gold: [700, 1000], w: 28, h: 120, fly: true, armour: true, touch: 0,
  weak: ['holy'], resist: ['dark'], immune: [], bloodless: true,

  // the throne room: a two-step dais in the middle for the throne (and the fire he rises from), a lattice of ledges up
  // both storeys that keeps clear of the middle, where the giant stands; statues of him either side of the dais,
  // obelisks, candelabra, urns and orbs along the floor, lancet windows high in the walls, chandeliers and banners
  arena(r, A) {
    const F0 = A.floor, W = A.W, m = W >> 1, col = (f) => Math.round(W * f), T = A.T;
    A.solid(m - 6, F0 - 2, m + 5, F0 - 1); A.set(m - 8, F0 - 1, T.UP); A.set(m - 7, F0 - 2, T.UP); A.solid(m - 7, F0 - 1, m - 7, F0 - 1); A.set(m + 6, F0 - 2, T.DOWN); A.set(m + 7, F0 - 1, T.DOWN); A.solid(m + 6, F0 - 1, m + 6, F0 - 1);
    const ledge = (f, up) => { if (F0 - up >= 6) { const c = col(f); A.plat(c - 3, c + 2, F0 - up); } };
    for (const [fs, up] of [[[0.12, 0.88], 5], [[0.25, 0.75], 9], [[0.38, 0.62], 13], [[0.25, 0.75], 17], [[0.38, 0.62], 21], [[0.5], 25], [[0.38, 0.62], 29], [[0.25, 0.75], 33], [[0.12, 0.88], 37], [[0.25, 0.75], 41]]) for (const f of fs) ledge(f, up);
    A.feat('feat2', col(0.31), F0); A.feat('feat2', col(0.69), F0); A.feat('feat3', m - 5, F0 - 2); A.feat('feat3', m + 4, F0 - 2);
    A.feat('feat1', col(0.21), F0); A.feat('feat1', col(0.79), F0); A.feat('feat4', col(0.4), F0); A.feat('feat4', col(0.6), F0); A.feat('feat5', col(0.07) + 2, F0); A.feat('feat5', W - 3 - col(0.07), F0);
    if (F0 - 24 >= 12) { A.feat('feat0', col(0.19), F0 - 22); A.feat('feat0', col(0.81), F0 - 22); A.feat('feat0', m, F0 - 30); }
    A.feat('hang0', col(0.3), 2); A.feat('hang0', col(0.7), 2); A.feat('hang1', col(0.16), 2); A.feat('hang1', col(0.84), 2); A.feat('hang1', col(0.44), 2); A.feat('hang1', col(0.56), 2);
    A.ent('candle', 6, F0); A.ent('candle', W - 7, F0);
  },

  init(e, F) {
    e.base = e.y; e.cx = e.x; e.top = groundAt(F, e.x, e.y - 80) ?? e.y; e.y = e.top;
    e.ph = 0; e.st = 'throne'; e.tm = 0; e.face = -1; e.fx = []; e.marks = []; e.glass = []; e.burns = []; e.sh = []; e.last = ''; e.log = {};
    e.throne = 1; e.sink = 300; e.sinkT = 0; e.hdx = 0; e.hdy = 0; e.hdyT = 0; e.fireY = 118; e.dim = 0; e.blaze = 0; e.beam = null; e.edgeK = 0; e.edgeW = 0; e.tk = 'idle0'; e.turn = 'c'; e.retry = SEEN;
    e.hands = [-1, 1].map((s) => ({ s, x: e.x + s * 60, y: e.top + 90, k: 'open0', st: 'home', vy: 0, t: 0 }));
    e.atlas = A2;   // asleep, the core loads whichever atlas he names: the second one first (the first is asked for when he is made)
    e.anim = 'seat'; e.lord = true;
  },

  // what a blow is worth on him: the hanging cloak turns it unless he is open; caught in his own glass it counts double
  incoming(e, raw) {
    if (e.ph === 0) { if (e.st === 'lodged' || e.st === 'hurt') return raw * 2; if (!e.open1) { e.glance = true; return Math.max(1, Math.round(raw * CLOAK)); } return raw; }
    if ((e.ph === 2 || e.ph === 3) && e.dbl) return raw * 2;
    return raw;
  },
  hit(e, dmg, a, F) {
    if (e.st === 'kill') return;
    const grey = (d) => { const b = e.box; e.flash = 0; F.number(b[0] + b[2] / 2, b[1] - 6, d, '#8f98b5'); chips(e, F, b[0] + b[2] / 2 + F.rnd(-8, 8), b[1] + b[3] * 0.4, 1, 2); };
    if (e.ph === 0) {
      const g = e.glance; e.glance = false;
      if (e.st === 'throne' || e.st === 'wake' || e.hide || (e.st === 'rift' && e.tm < 13)) { e.flash = 0; return false; }      // gone, or the cloak shut: nothing lands
      const q = e.counterArt; if (q && !q.cancelled && q.age < q.lead) {   // the column of the guard: nothing lands from the front; from behind it breaks
        if (Math.sign(F.dx(e)) !== q.sign) { q.cancelled = q.age; e.replyAt = e.t + 165; F.sfx('hit'); chips(e, F, e.x, e.y - 70, 5, 4); } e.flash = 0; return false; }
      const floor = Math.round(e.hpMax * P2AT), turn = () => { e.st = 'trans'; e.tm = 0; e.ph = 1; };
      if (g) { count(e, 'cloaked'); grey(dmg); if (e.hp - dmg <= floor) { e.hp = floor; turn(); } else e.hp -= dmg; return false; }
      count(e, e.st === 'lodged' ? 'lodgedBlows' : e.st === 'hurt' ? 'staggerBlows' : 'openBlows');
      if (e.hp - dmg <= floor) { e.hp = floor + dmg; turn(); }
      return;
    }
    if (e.ph === 1 || e.st === 'crack' || e.st === 'shatter' || e.st === 'fallen' || e.pend) { e.flash = 0; return false; }
    if (e.ph === 4) return;   // on his knee: any blow ends it
    const hand = lying(e), open = e.st === 'blind' && e.open, glance = !hand && !open, d = glance ? Math.max(1, Math.round(dmg * GLANCE)) : dmg;
    if (glance) { count(e, 'glanced'); grey(d); } else count(e, open ? 'blindBlows' : hand.st === 'pin' ? 'pinBlows' : hand.st === 'split' ? 'splitBlows' : 'fistBlows');
    const floor = e.ph === 2 ? Math.round(e.hpMax * P3AT) : 1;
    if (e.hp - d <= floor) { if (e.ph === 2) e.pend = true; else e.endP = true; if (glance) { e.hp = floor; return false; } e.hp = floor + dmg; return; }
    if (glance) { e.hp -= d; return false; }
  },

  think(e, F) {
    if (e.swap) { const a = e.anim; e.anim = 'fallen'; const ok = !!F.an(e); e.anim = a; if (!ok) return; e.swap = false; e.atlas = A1; }   // the second atlas is in
    if (e.ph === 0 && e.atlas !== A1) e.atlas = A1;
    if (!F.an(e)) return;
    const tm = ++e.tm; tickFx(e, F);
    if (e.blaze > 0) e.blaze--;
    { const hp = F.G.save.hp; if (hp < e.php && !F.p.dead) e.breath = BREATH; e.php = hp; }   // he has drawn blood: his next rest is the longer for it
    if (e.ph === 0) lord(e, F, tm);
    else if (e.ph === 1) transform(e, F, tm);
    else if (e.ph === 4) lastStand(e, F, tm);
    else colossus(e, F, tm);
    e.dim += ((e.ph === 1 && e.dimOn ? 3 : 0) - e.dim) * 0.06;
    e.state = e.st;   // (the review tools read the move from it)
    // the view: held between the hero and him (the core's camX) except while a hand drums at the view's edge, and
    // lifted for a raised sword and for the giant's crown
    const lifted = e.ph === 0 && (e.st === 'pillars' || e.st === 'cut');
    e.camX = e.ph === 0 ? (e.hide || e.st === 'throne' ? null : e.cx0 ?? e.x) : e.ph === 4 ? e.cx : e.st === 'sweep' || e.st === 'clap' ? null : e.cx; e.tall = e.giant ? 300 : lifted ? 230 : 150;
  },

  draw(ctx, e, sx, sy, F) {
    const G = F.G, cx = e.x - sx, cy = e.y - sy, t = G.tick || e.t;
    const D = (atlas, name, x, y, flip = false, tint = null) => { const a = e.atlas; e.atlas = atlas; F.drawFrame(ctx, e, name, x - cx, y - cy, flip, tint); e.atlas = a; };
    const lordNow = () => { const a0 = e.atlas; if (e.ph === 0 || (e.ph === 1 && !e.giant)) e.atlas = A1; F.drawAnim(ctx, e, sx, sy); e.atlas = a0; };
    if (e.outline) { if (e.lord && !e.hide) lordNow(); return; }   // the crimson rim of a heavy tell: the Lord alone, nothing else twice
    const two = e.atlas === A2, SH = two ? A2 : A1;   // the atlas the shared frames (seams, chips, the sword) come from now
    if (e.dim > 0.6) { ctx.fillStyle = screen(ctx, '#04030c', Math.round(e.dim)); ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); }
    if (e.edgeK > 0) drawEdges(e, F, D, t);
    if (e.throne === 2) D(SH, 'throneB', e.cx, e.top);   // burst: he rises through what is left of it
    if (e.giant) drawGiant(ctx, e, cx, cy, F, D, t);
    if (e.throne === 1) D(A1, 'throne', e.cx, e.top);
    for (const b of e.burns) D(A2, 'scorch' + (b.t > 30 ? 1 : 0), b.x, b.y);
    for (const m of e.marks) drawMark(e, m, D, SH, t);
    for (const g of e.glass) drawGlass(e, g, D, t);
    if (e.sword) D(SH, e.sword, e.sx, e.sy ?? e.top);
    if (e.lord && !e.hide) { if (e.air) D(SH, 'stump' + ((t >> 2) % 3), e.x, e.y + 4); lordNow(); const an = e.anim;
      if (an === 'thrustHold' || an === 'lastHold' || an === 'reapHold') { const q = anchor(e, F, 'tip'); D(SH, 'glint' + ((t >> 2) & 1), q[0], q[1]); } }
    for (const s of e.sh) D(A1, s.t < 6 && (s.t & 2) ? 'glint1' : 'gs' + s.k, s.x, s.y);
    if (e.sight && e.st === 'beam' && e.giant) { const q = e.sight, o = eyes(e); for (const s of [-1, 1]) seg(ctx, o[0] + s * 14 - cx, o[1] - cy, q.x - cx, q.y - 6 - cy, 2, VIO[q.t > 24 || (q.t & 4) ? 3 : 2]); }
    if (e.beam) drawBeam(ctx, e, cx, cy, F, D, t);
    for (const f of e.fx) D(f.k === 'frag' ? A2 : SH, f.k === 'chip' ? 'chip' + f.c : f.k === 'frag' ? f.n : 'mote' + f.c, f.x, f.y, f.k !== 'frag' && (f.c & 1) === 1);
    if (e.blaze > 0) { ctx.fillStyle = screen(ctx, '#e09af0', 4); ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); }
  },

  die(e, F) {   // only ever on his knee (every other end is held back in hit)
    if (e.lv0 !== undefined) e.lv = e.lv0;   // what he leaves is his room's
    killShots(e, F); e.marks.length = 0; e.beam = null; e.st = 'dying'; e.tm = 0; e.harmless = true; e.atlas = A2; e.lord = true; e.hide = false; e.giant = false;
    F.anim(e, 'death', true); F.shake(8); F.freeze(8); F.sfx('groan');
    if (F.lordFalls) F.lordFalls(e);   // his last words as he goes down on his own blade (src/lore.js BOSS_LINES.spire.fall); the line over the sword waits for them to go
    return true;
  },
  // struck, he arches; lifts the sword and drives it into the dais, folds his hands on it and bows; goes to ash round
  // it; the sword stands (a thing of the hall's from here), its fire goes out, and a line is hung over it
  dieThink(e, F) {
    const tm = ++e.tm; tickFx(e, F); if (e.blaze > 0) e.blaze--; e.dim += (0 - e.dim) * 0.05; if (tm > 1) e.flash = 0;   // the killing blow's white is one tick: the arch, the lift and the planting are seen in his steel and violet
    for (const g of e.glass) if (g.st !== 'break') breakGlass(e, F, g, false);
    const sx = e.x + e.face * 28;
    if (tm === 32) { F.sfx('thud'); F.shake(5); chips(e, F, sx, e.y - 4, 4, 3); }
    if (tm === 74) F.sfx('groan');
    if (tm === 82) { e.sword = 'sword1'; e.sx = sx; e.sy = e.y; }   // he is ash from here: the sword is the hall's
    if (tm > 82 && tm < 126 && tm % 4 === 0) motes(e, F, e.x + F.rnd(-20, 24), e.y - F.rnd(10, 80), 1, -0.6);
    if (tm === 114) F.sfx('candle');
    if (tm === 132) {
      const an = F.an(e), heap = an.frames[an.frames.length - 1], q = F.shoot(e, { x: sx, y: e.y + 60, vx: 0, vy: 0, r: 0, dmg: 0, life: 1e7, ghost: true }), top = e.top, cx0 = e.cx, G = F.G;
      q.draw = (ctx, b, x, y, F2) => { const a = e.atlas; e.atlas = A2; F2.drawFrame(ctx, e, 'throneB', x - sx + cx0, y - 60, false, null); F2.drawFrame(ctx, e, heap, x - e.face * 28, y - 60, e.face < 0, null); F2.drawFrame(ctx, e, b.t < 100 ? 'sword1' : 'sword2', x, y - 60, false, null); e.atlas = a; };
      // the line waits for the soul to be taken up and its card to go, then hangs just over the hilt (a slip is hung 64 px
      // over the y it is given); where a small view has no room there it goes to the head of the screen, so there it is
      // said in two short slips to one side of the sword, which stays in the clear
      q.think = (b) => { if (b.t === 100) F.sfx('tick'); if (b.said || b.t < 110) return; const busy = G.banner || G.note || G.msg || (G.orb && G.orb.st !== 'done' && b.t < 1500); b.calm = busy ? 0 : (b.calm || 0) + 1;
        if (b.calm > 24) { const small = (G.wh || 270) < 230;   // (a phone: two short slips, one after the other, on the side of the sword the view has room for)
          if (!small) { b.said = true; G.msg = { text: 'THE FIRE IS OUT. THE SWORD STANDS WHERE HE SET IT.', t: 0, x: sx, y: top - 42 }; }
          else { const side = sx - G.cam.x > (G.ww || 422) / 2 ? -1 : 1; G.msg = { text: b.half ? 'THE SWORD STANDS.' : 'THE FIRE IS OUT.', t: 0, x: sx + side * 92, y: top - 42 }; if (b.half) b.said = true; b.half = true; b.calm = 0; } } };
      e.sword = null; F.gone(e);
    }
  },
};

// ---------------------------------------------------------------- shared
const count = (e, k) => { e.log[k] = (e.log[k] || 0) + 1; };
function killShots(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; }
function chips(e, F, x, y, n, v = 4) { for (let i = 0; i < n; i++) { const a = F.rnd(-Math.PI, 0), q = F.rnd(1, v); e.fx.push({ k: 'chip', c: (e.fx.length + i) & 3, x: x + F.rnd(-6, 6), y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - 1, g: 0.22, t: 0, life: 60 + (i % 30), land: true }); } }
function motes(e, F, x, y, n, vy = -0.8) { for (let i = 0; i < n; i++) e.fx.push({ k: 'mote', c: (e.fx.length + i) % 3, x: x + F.rnd(-3, 3), y, vx: F.rnd(-0.4, 0.4), vy: vy + F.rnd(-0.3, 0.3), g: 0, t: 0, life: 26 + (i % 12) }); }
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e), h = an && an.pt && an.pt[k] ? an.pt[k][i] : [0, -100]; return [e.x + e.face * h[0], e.y + h[1]]; }
function tickFx(e, F) {
  const st = F.st(e), p = F.p;
  for (const f of e.fx) { f.t++; f.vy += f.g; f.x += f.vx; f.y += f.vy; if (f.land && f.vy > 0 && F.solid(f.x, f.y + 2)) { if (f.k === 'frag' && !f.hit) { f.hit = 1; F.shake(6); F.sfx('thud'); chips(e, F, f.x, f.y - 6, 5, 4); F.debris(f.x, f.y - 4, 5, GLASS); } f.vy *= -0.3; f.vx *= 0.5; f.y -= 2; if (Math.abs(f.vy) < 0.6) { f.vy = f.g = 0; f.vx = 0; } } }
  e.fx = e.fx.filter((f) => f.t < f.life); if (e.fx.length > 160) e.fx.splice(0, e.fx.length - 160);
  for (const b of e.burns) b.t++; e.burns = e.burns.filter((b) => b.t < 54);
  // the seams and the pillars out of them; a pillar under standing glass blows it apart (and staggers him if he stands by it)
  for (const m of e.marks) { m.t++;
    if (m.k === 'pillar') { if (m.t === m.warn) { F.sfx('cast'); F.shake(2); for (const g of e.glass) if (g.st !== 'break' && Math.abs(g.x - m.x) < 28 && Math.abs(g.y - m.y) < 20) { breakGlass(e, F, g, true); if (e.ph === 0 && !e.hide && Math.abs(g.x - e.x) < 104 && Math.abs(g.y - e.y) < 24) e.stag = true; } }
      if (m.t > m.warn + 3 && m.t < m.warn + 32) zap(F, m.x - 11, m.y - 130, 22, 130, blow(e, F, 'pillar'), m.x); } }
  e.marks = e.marks.filter((m) => m.t < m.warn + (m.k === 'pillar' ? 40 : 4));
  // the standing glass: it burns out in its time; the hero's blade rings it (once a swing), and it stands the longer
  const ab = F.atkBox();
  for (const g of e.glass) { g.t++; if (g.lit > 0) g.lit--; if (g.fuse > 0) g.fuse--; if (g.st === 'break') { g.bt++; continue; } if (g.t > g.life) { breakGlass(e, F, g, false); continue; }
    if (ab && p.atk && g.rung !== p.atk && g.t > 12 && F.overlap(ab, [g.x - (g.big ? 26 : 9), g.y - (g.big ? 60 : 48), g.big ? 52 : 18, g.big ? 60 : 48])) { g.rung = p.atk; g.lit = 8; F.sfx('tick'); if (!g.kept) { g.kept = true; g.life += 240; count(e, 'rung'); } } }
  e.glass = e.glass.filter((g) => !(g.st === 'break' && g.bt > 12));
}
// glass breaks (burst: it flies apart and cuts whoever stands by it)
function breakGlass(e, F, g, burst) {
  if (g.st === 'break') return; g.st = 'break'; g.bt = 0; F.sfx('candle'); chips(e, F, g.x, g.y - (g.big ? 30 : 22), g.big ? 12 : 7, burst ? 6 : 3); F.debris(g.x, g.y - 12, burst ? 8 : 4, GLASS);
  if (burst) { F.shake(5); count(e, 'glassBurst'); zap(F, g.x - 34, g.y - 60, 68, 60, blow(e, F, 'burst'), g.x); }
}
function addGlass(e, F, x, y, big) {
  const lim = big ? 3 : 4, same = e.glass.filter((g) => g.st !== 'break' && !!g.big === !!big); if (same.length >= lim) breakGlass(e, F, same[0], false);
  for (const g of e.glass) if (g.st !== 'break' && Math.abs(g.x - x) < (big ? 50 : 22) && Math.abs(g.y - y) < 20) breakGlass(e, F, g, false);
  e.glass.push({ x, y, t: 0, big, v: e.glass.length & 1, life: big ? (e.ph === 3 ? 360 : 600) : 720, st: 'stand', bt: 0, lit: 0 }); count(e, big ? 'crowns' : 'spikes');
}
const standing = (e) => e.glass.filter((g) => g.st !== 'break' && g.t > 10);
function drawGlass(e, g, D, t) {
  if (g.fuse > 0 && g.st !== 'break') for (const s of [-1, 1]) for (const d of [16, 32]) D(A1, 'rune' + (g.fuse < 14 ? (t >> 1) & 1 : (t >> 3) & 1), g.x + s * d, g.y);   // how far its burst will reach
  if (g.big) { const n = g.st === 'break' ? 'crownb' + Math.min(2, g.bt >> 2) : g.t < 5 ? 'crownr0' : g.t < 10 ? 'crownr1' : g.lit > 0 || (g.life - g.t < 70 && (t & 4)) ? 'crownl' : 'crown'; D(A2, n, g.x, g.y); }
  else { const n = 'spike' + g.v + (g.st === 'break' ? 'b' + Math.min(2, g.bt >> 2) : g.lit > 0 || (g.life - g.t < 70 && (t & 4)) ? 'l' : ''); D(A1, n, g.x, g.y); }
}
function drawMark(e, m, D, SH, t) {
  if (m.t < m.warn) { D(SH, 'rune' + (m.t > m.warn - 14 ? (m.t >> 1) & 1 : (m.t >> 3) & 1), m.x, m.y); return; }
  if (m.k !== 'pillar') return; const k = m.t - m.warn; D(A1, 'pillar' + (k < 5 ? 0 : k > 32 ? 3 : 1 + ((k >> 2) & 1)), m.x, m.y, ((k >> 3) & 1) === 1);
}
// his body: the trunk wherever the pose has carried it (the hips and the head are marked on every frame)
function bodyBox(e, F) { const hp = anchor(e, F, 'hip'), hd = anchor(e, F, 'head'), x = (hp[0] + hd[0]) / 2, top = Math.min(hd[1] - 20, e.y - 40); return [Math.round(x) - 14, Math.round(top), 28, Math.round(e.y - top)]; }
// where his blade is on this frame, from its marked guard and point (feet-relative, facing-relative), and the blow
// it deals: the box of this tick joined to the last tick's, so a swing strikes what it swept and nothing ahead of it
function bladeBox(e, F, pad = 8) { const an = F.an(e), i = F.frame(e), t = an.pt.tip[i], g = an.pt.guard[i], x0 = Math.min(t[0], g[0]) - pad, x1 = Math.max(t[0], g[0]) + pad, y0 = Math.min(t[1], g[1]) - pad, y1 = Math.min(0, Math.max(t[1], g[1]) + pad); return [x0, y0, x1 - x0, Math.max(6, y1 - y0)]; }
function swing(e, F, dmg, first, pad) { const b = bladeBox(e, F, pad), q = e.pb && !first ? [Math.min(b[0], e.pb[0]), Math.min(b[1], e.pb[1]), 0, 0] : b; if (q !== b) { q[2] = Math.max(b[0] + b[2], e.pb[0] + e.pb[2]) - q[0]; q[3] = Math.max(b[1] + b[3], e.pb[1] + e.pb[3]) - q[1]; } e.pb = b; return F.strike(e, q, dmg); }
// he is a man in plate: a hero on his feet does not walk through him (a dash or a slide passes)
function shove(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.hide || e.harmless) { e.pside = 0; return; }
  const hw = 6, x0 = b[0] - hw, x1 = b[0] + b[2] + hw, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y, pass = p.state === 'slide' || p.state === 'dash';
  if (!inX || !inY || pass) { if (!inX || pass) e.pside = Math.sign(p.x - e.x) || -e.face; return; }
  let s = e.pside || Math.sign(p.x - e.x) || -e.face; const need = s > 0 ? x1 - p.x : p.x - x0, v = Math.min(need, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(s * v)) { s = -s; e.pside = s; move(s * Math.min(4, s > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}

// ---------------------------------------------------------------- the Lord
const go = (e, s) => { e.st = s; e.tm = 0; };
const stepTo = (e, F, dx) => { const nx = e.x + dx, g = groundAt(F, nx, e.y - 40); if (g !== null && Math.abs(g - e.y) < 34 && nx > 70 && nx < F.G.rw - 70 && !F.wallAt(nx, g, 12, 60)) { e.x = nx; e.y = g; return true; } return false; };
function lord(e, F, tm) {
  const p = F.p, st = F.st(e), d = Math.abs(F.dx(e)), quick = e.hp < e.hpMax * QUICK;
  const settle = (dur) => { F.anim(e, 'idle'); go(e, 'walk'); e.dur = dur; e.harmless = false; e.open1 = false; e.pb = null; };
  e.lord = true; e.cx0 = null;
  if (e.stag && e.st !== 'hurt' && !e.hide && e.st !== 'lodged') { e.stag = false; e.air = false; count(e, 'staggered'); go(e, 'hurt'); tm = e.tm = 1; }
  e.stag = false;
  switch (e.st) {
    case 'throne': { const lv = Math.min(F.G.save.lvl, ROAD) - LEAD; if (lv > (e.lv || 0)) { e.lv0 = e.lv || 0; e.lv = lv; e.hp = e.hpMax = F.st(e).hp; } } go(e, 'wake'); e.harmless = true; e.face = p.x < e.x ? -1 : 1; F.anim(e, 'seat', true); break;
    case 'wake':   // his eyes kindle, he stands, draws the point out of the dais, comes down to its edge
      if (tm === 30) { F.anim(e, 'rise', true); F.sfx('rise'); F.shake(2); }
      if (tm === 80) { F.sfx('swing'); chips(e, F, e.x + e.face * 34, e.y - 2, 4, 3); F.shake(3); }
      if (tm === 103) { e.x += e.face * 14; F.anim(e, 'walk', true); }
      if (tm > 103 && tm < 163) stepTo(e, F, e.face);
      if (tm === 163) { F.anim(e, 'idle', true); F.sfx('door'); F.shake(6); F.G.banner = { text: NAMES[0].toUpperCase(), t: 0 }; }
      if (tm > 186) settle(24);
      break;
    case 'walk': {
      F.face(e); const want = 96;
      if (e.counterArt && e.counterArt.cancelled && e.brokeT !== e.counterArt) { e.brokeT = e.counterArt; count(e, 'guardBroken'); e.last = 'rift'; go(e, 'rift'); break; }   // the column broken from behind: he is gone
      if (d > want + 14 && Math.abs(F.dy(e)) < 120 && !e.counterArt) { if (stepTo(e, F, e.face)) F.anim(e, 'walk'); else F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (tm > (e.dur || 30) * (quick ? 0.75 : 1) + (e.breath || 0) && (!e.counterArt || e.counterArt.age > e.counterArt.lead + 20)) { e.breath = 0;
        const spikes = standing(e).length, r = Math.random(), close = d < 84 && Math.abs(F.dy(e)) < 40; let k;
        if (e.last === 'glass') k = r < 0.8 ? 'rift' : 'pillars';   // what he has planted he means to use: the thrust, or the fire under it
        else if (close && e.last !== 'cut' && e.last2 !== 'cut' && (e.moves || 0) >= 2 && r < 0.6) k = 'cut';   // (never among his first two: a learner is shown the Rift and the Glass first)
        else if (!spikes && e.last2 !== 'glass' && r < 0.7) k = 'glass';
        else { const o = ['rift', 'pillars', 'glass', 'rift'].filter((q) => q !== e.last); k = o[Math.floor(Math.random() * o.length)]; }
        e.last2 = e.last; e.last = k; e.moves = (e.moves || 0) + 1; go(e, k); count(e, k);
      }
      break;
    }
    case 'hurt':   // his own fire has blown his own glass apart beside him
      if (tm === 1) { F.anim(e, 'hurt', true); F.sfx('groan'); F.shake(6); e.harmless = false; e.open1 = true; e.marks = e.marks.filter((m) => m.t >= m.warn); e.ht = 0; }
      if (!e.marks.some((m) => m.k === 'pillar')) e.ht++;   // counted from when his pillars are out: the hero is not asked to stand in them
      if (e.ht > 64 || tm > 130) settle(18);
      break;
    case 'rift': rift(e, F, tm, st, quick, settle); break;
    case 'lodged': lodged(e, F, tm, quick, settle); break;
    case 'pillars': pillars(e, F, tm, quick, settle); break;
    case 'glass': glass(e, F, tm, st, quick, settle); break;
    case 'cut': cut(e, F, tm, st, settle); break;
  }
  e.box = e.hide ? [e.x - 1, e.y - 2, 2, 2] : bodyBox(e, F);
  if (e.st !== 'throne' && e.st !== 'wake') shove(e, F);
}
// where he steps out: behind the hero and on the hero's own level; on floor if there is floor there, else on his own
// fire; never inside stone
function stepOut(e, F) {
  const p = F.p, G = F.G, lvl = p.onGround ? p.y : surfAt(F, p.x, p.y - 4) ?? e.base, s0 = -(p.face || 1), free = (x) => x > 80 && x < G.rw - 80 && !F.solid(x, lvl - 12) && !F.solid(x, lvl - 90) && !F.solid(x - 12, lvl - 50) && !F.solid(x + 12, lvl - 50);
  const floor = (x) => { const y = surfAt(F, x, lvl - 10); return y !== null && Math.abs(y - lvl) < 5; };
  let best = null; for (const need of [true, false]) { for (const [s, dd] of [[s0, 132], [s0, 116], [s0, 150], [-s0, 132], [-s0, 116], [-s0, 150], [s0, 100], [-s0, 100]]) { const x = p.x + s * dd; if (free(x) && (!need || floor(x))) { best = x; e.air = !need; break; } } if (best !== null) break; }
  e.x = best ?? F.clamp(p.x + s0 * 132, 80, G.rw - 80); e.y = lvl; if (best === null) e.air = !floor(e.x);
  e.face = p.x < e.x ? -1 : 1; e.lvl = lvl;
}
function rift(e, F, tm, st, quick, settle) {
  const p = F.p, T0 = 30, T1 = T0 + 22 + (quick ? 16 : 22);
  if (tm === 1) { F.anim(e, 'wrap', true); F.face(e); F.sfx('cast'); e.reaping = 0; e.sh.length = 0; e.open1 = false; e.air = false; }
  if (tm === 13) { F.anim(e, 'vanish', true); e.harmless = true; motes(e, F, e.x, e.y - 70, 5); }
  if (tm === 25) e.hide = true;
  if (tm === T0) { stepOut(e, F); F.anim(e, 'appear', true); e.hide = false; F.sfx('cast'); motes(e, F, e.x, e.y - 60, 6); }
  if (tm === T0 + 12) { F.anim(e, 'thrustUp', true); e.face = p.x < e.x ? -1 : 1; }
  if (tm === T0 + 22) { F.anim(e, 'thrustHold', true); F.sfx('rise'); }
  if (tm === T1) { F.anim(e, 'thrust', true); F.sfx('dash'); F.sfx('swingHeavy'); e.tipX = anchor(e, F, 'tip')[0]; e.pb = null; }
  if (tm >= T1 + 2 && tm < T1 + 10) {   // the lunge: level at a standing man's chest; it stops in standing glass
    const tip0 = e.tipX, nx = e.x + e.face * 14; if (nx > 70 && nx < F.G.rw - 70 && !F.solid(nx + e.face * 14, e.y - 40)) e.x = nx; const tip1 = anchor(e, F, 'tip')[0]; e.tipX = tip1;
    const g = e.glass.find((q) => q.st !== 'break' && q.t > 10 && Math.abs(q.y - e.y) < 24 && (q.x - tip0) * e.face > -8 && (tip1 - q.x) * e.face > -10 && (q.x - e.x) * e.face > 60);
    if (g) { e.lodge = g; e.lx = g.x - e.face * (Math.abs(tip1 - e.x) - 6); g.lit = 30; g.life = Math.max(g.life, g.t + 200); F.freeze(5); F.shake(8); F.sfx('deny'); F.sfx('thud'); chips(e, F, g.x, g.y - 46, 6, 4); count(e, 'lodged'); F.anim(e, 'lodged', true); go(e, 'lodged'); e.harmless = false; return; }
    if (swing(e, F, blow(e, F, 'thrust'), tm === T1 + 2, 8)) count(e, 'thrustHit');
    if (tm % 3 === 0) motes(e, F, e.x - e.face * 24, e.y - 46, 1, -0.2);
  }
  if (tm === T1 + 10) { e.harmless = false; e.open1 = true; e.pb = null; if (!e.air) F.debris(e.x + e.face * 52, e.y - 2, 4, ['#3c2a50', '#7a5e8a']); }   // spent: strike him
  if (tm > T1 + 10 && e.air) { const g = groundAt(F, e.x, e.y - 10); if (g !== null && g > e.y + 4) e.y += 4; else { if (g !== null) e.y = g; e.air = false; } }
  if (quick && tm === T1 + 18 && !e.air && Math.sign(p.x - e.x) === -e.face && Math.abs(p.x - e.x) < 220) { e.reaping = 1; e.open1 = false; F.anim(e, 'reapTurn', true); }   // the hero is behind him: the return along the floor
  if (e.reaping) {
    if (tm === T1 + 26) { e.face = -e.face; F.anim(e, 'reapHold', true); F.sfx('rise'); }
    if (tm === T1 + 42) { F.anim(e, 'reap', true); F.sfx('swingHeavy'); count(e, 'reap'); e.pb = null; }
    if (tm >= T1 + 42 && tm < T1 + 47) { if (F.strike(e, [-66, -22, 200, 22], blow(e, F, 'reap'))) count(e, 'reapHit'); }
    if (tm === T1 + 47) e.open1 = true;
    if (tm >= T1 + 88) settle(18);
    return;
  }
  if (tm === T1 + 30) F.anim(e, 'thrustBack', true);
  if (tm >= T1 + 58 && !e.air) settle(18);
}
// caught in his own glass: he hauls at it (every blow counts double), then tears it free and it bursts
function lodged(e, F, tm, quick, settle) {
  const g = e.lodge, hold = quick ? 76 : 88; e.air = false;
  if (tm <= 4) e.x += (e.lx - e.x) * 0.5;
  if (tm === 5) { const f = groundAt(F, e.x, e.y - 10); if (f !== null && Math.abs(f - e.y) < 34) e.y = f; }
  if (g && g.st !== 'break' && tm < hold) { if (tm % 14 === 0) { g.lit = 6; chips(e, F, g.x, g.y - 46, 1, 2); F.sfx('tick'); } }
  if (tm === hold - 16 && g && g.st !== 'break') { g.fuse = 22; g.lit = 22; F.sfx('tick'); }   // the glass he is about to tear out of lights, and the reach of its burst
  if (tm === hold) { F.anim(e, 'wrench', true); F.sfx('swingHeavy'); }
  if (tm === hold + 6 && g) breakGlass(e, F, g, true);
  if (tm >= hold + 24) { e.lodge = null; settle(18); }
}
function pillars(e, F, tm, quick, settle) {
  const p = F.p, G = F.G, st = F.st(e);
  if (tm === 1) { F.anim(e, 'raise', true); F.face(e); F.sfx('rise'); e.marks.push({ k: 'rune', x: e.x + e.face * 22, y: e.y, t: 0, warn: 28 }); }   // (the seams at his own feet: the tell a phone can see)
  if (tm === 19) F.anim(e, 'raiseHold', true);
  const ring = (offs) => { for (const dx of offs) { const x = F.clamp(p.x + dx, 50, G.rw - 50), y = surfAt(F, x, p.y - 50) ?? groundAt(F, x, 40); if (y !== null && !e.marks.some((m) => m.k === 'pillar' && Math.abs(m.x - x) < 20 && m.t < 20)) { e.marks.push({ k: 'pillar', x, y, t: 0, warn: 40 });
      for (const g of e.glass) if (g.st !== 'break' && Math.abs(g.x - x) < 28 && Math.abs(g.y - y) < 20) { g.lit = 40; g.fuse = 40; } } } F.sfx('tick'); };
  if (tm === 28) { F.anim(e, 'plant', true); F.shake(6); F.sfx('thud'); chips(e, F, e.x + e.face * 22, e.y - 2, 5, 3); F.strike(e, [8, -44, 30, 44], blow(e, F, 'pillar')); ring(quick ? [0, -104, 104, -208, 208] : [0, -110, 110]); }
  if (tm === 40) F.anim(e, 'channel', true);
  if (tm === 70) { ring(quick ? [-52, 52, -156, 156] : [-55, 55]); e.open1 = true; }   // both hands on the planted sword, his fire called twice: he cannot turn a blow
  if (tm === 118) F.anim(e, 'unplant', true);
  if (tm >= 140) settle(20);
}
function glass(e, F, tm, st, quick, settle) {
  const p = F.p, n = quick ? 4 : 3, gap = 6;
  if (tm === 1) { F.anim(e, 'castUp', true); F.face(e); F.sfx('cast'); e.sh.length = 0; }
  if (tm === 14) F.anim(e, 'castHold', true);
  const hand = anchor(e, F, 'hand');
  if (tm >= 14 && tm < 14 + n * gap && (tm - 14) % gap === 0) { const i = (tm - 14) / gap; e.sh.push({ i, ox: (i - (n - 1) / 2) * 22, oy: -26 - (i % 2) * 12, x: 0, y: 0, t: 0, k: 4 }); F.sfx('tick'); }
  for (const s of e.sh) { s.t++; const tx = hand[0] + s.ox * e.face, ty = hand[1] + s.oy; s.x = s.t < 2 ? tx : s.x + (tx - s.x) * 0.3; s.y = s.t < 2 ? ty : s.y + (ty - s.y) * 0.3; s.k = dirIndex(p.x - s.x, p.y - 26 - s.y, 16); }
  const T0 = 14 + n * gap + 6, each = 13;
  for (let i = 0; i < n; i++) {
    if (tm === T0 + i * each) F.anim(e, 'castThrow', true);
    if (tm === T0 + i * each + 9 && i < n - 1) F.anim(e, 'castRearm', true);
    if (tm === T0 + i * each + 4 && e.sh.length) { const s = e.sh.shift(), dx = p.x - s.x, dy = p.y - 6 - s.y, l = Math.hypot(dx, dy) || 1, sp = 5.6, k = dirIndex(dx, dy, 16);
      const q = F.shoot(e, { x: s.x, y: s.y, vx: (dx / l) * sp, vy: (dy / l) * sp, r: 5, dmg: blow(e, F, 'lance'), life: 120, ghost: true, atlas: A1, frames: ['gs' + k], dur: 99 }); F.sfx('shot');
      q.think = (q) => { if (q.t < 4) return; const fy = F.floorAt(q.x, q.y - 10, q.y + 8, true); if (fy !== null && q.y >= fy - 6) { q.dead = true; addGlass(e, F, q.x, fy, false); chips(e, F, q.x, fy - 4, 3, 3); F.sfx('thud'); } }; }
  }
  const T2 = T0 + (n - 1) * each + 9;
  if (tm === T2) e.open1 = true;   // the last of it thrown: his arm hangs out before him
  if (tm === T2 + 10) F.anim(e, 'castBack', true);
  if (tm >= T2 + 28) settle(18);
}
function cut(e, F, tm, st, settle) {
  const p = F.p, smash = (x0, x1) => { for (const g of e.glass) if (g.st !== 'break' && Math.abs(g.y - e.y) < 24 && (g.x - e.x) * e.face > x0 && (g.x - e.x) * e.face < x1) breakGlass(e, F, g, false); };
  if (tm === 1) { F.anim(e, 'cutUp', true); F.face(e); F.sfx('rise'); F.telegraph(e, 'heavy', 26, { hold: false }); e.t2 = 44;
    for (const dx of [52, 104]) { const x = e.x + e.face * dx, y = surfAt(F, x, e.y - 40); if (y !== null && Math.abs(y - e.y) < 40) e.marks.push({ k: 'rune', x, y, t: 0, warn: 30 }); } }   // the flags light where it will fall (the sword itself is over a phone's view)
  if (tm === 18) F.anim(e, 'cutHold', true);
  if (tm === 30) { F.anim(e, 'cut1', true); F.sfx('swingHeavy'); e.pb = null; }
  if (tm >= 30 && tm < 36) { if (swing(e, F, blow(e, F, 'cut1'), tm === 30, 10)) count(e, 'cutHit'); if (tm === 33) { F.shake(7); chips(e, F, e.x + e.face * 112, e.y - 2, 5, 3); smash(10, 130); } }
  if (tm === 44 && Math.sign(p.x - e.x) === -e.face) { F.anim(e, 'turn', true); e.t2 = 53; count(e, 'turned'); }   // the hero has got behind him: the blade dragged through his feet as he turns
  if (e.t2 === 53 && tm === 50) e.face = -e.face;
  const t2 = e.t2;
  if (tm === t2) { F.anim(e, 'cut2Up', true); }
  if (tm === t2 + 13) { F.anim(e, 'cut2', true); F.sfx('swingHeavy'); e.pb = null; }
  if (tm >= t2 + 13 && tm < t2 + 20) { if (swing(e, F, blow(e, F, 'cut2'), tm === t2 + 13, 10)) count(e, 'cutHit'); if (tm === t2 + 14) smash(10, 124); }
  if (tm === t2 + 20) e.open1 = true;   // spent: the blade hangs over him
  if (tm === t2 + 34) F.anim(e, 'cutBack', true);
  if (tm >= t2 + 62) settle(18);
}

// ---------------------------------------------------------------- two thirds of his life: the Unbound
function transform(e, F, tm) {
  const p = F.p, G = F.G, k = e.retry ? 1.9 : 1, at = (n) => tm === Math.max(1, Math.round(n / k)), past = (n) => tm > Math.round(n / k);
  e.harmless = true; e.lord = !e.giant; e.open1 = false; e.box = e.hide || e.giant ? [e.x - 13, e.y - 126, 26, 126] : bodyBox(e, F);
  if (tm === 1) { killShots(e, F); e.marks.length = 0; e.sh.length = 0; e.hide = false; e.lodge = null; e.counterArt = null; e.air = false; for (const g of e.glass) breakGlass(e, F, g, false); F.anim(e, 'reel', true); F.shake(8); F.freeze(6); F.sfx('groan'); }
  if (at(30)) { F.anim(e, 'wrap', true); F.sfx('cast'); }
  if (at(42)) { F.anim(e, 'vanish', true); motes(e, F, e.x, e.y - 70, 6); }
  if (at(54)) { e.hide = true; e.swap = true; e.atlas = A2; }   // (the second atlas is asked for now, if it is not in yet: think waits for it)
  if (at(60)) {   // at the foot of his throne, on a knee behind the sword
    e.x = e.cx + 34 * (p.x < e.cx ? -1 : 1); e.y = e.top; e.face = p.x < e.x ? -1 : 1; e.hide = false; F.anim(e, 'appear', true); F.sfx('cast'); motes(e, F, e.x, e.y - 60, 6);
  }
  if (at(72)) { F.anim(e, 'kneel', true); F.sfx('thud'); F.shake(4); }
  if (at(82)) { F.anim(e, 'unbind', true); e.dimOn = true; F.sfx('rise'); }   // the stone splits the cuirass, the glass climbs him
  if (past(82) && !e.giant && tm % 3 === 0) { const a = Math.random() * Math.PI * 2, r = 150; e.fx.push({ k: 'mote', c: tm % 3, x: e.x + Math.cos(a) * r, y: e.y - 60 + Math.sin(a) * r, vx: -Math.cos(a) * 4, vy: -Math.sin(a) * 4, g: 0, t: 0, life: 34 }); }
  if (past(82) && !e.giant) F.shake(Math.min(4, Math.floor((tm - 82 / k) / (20 / k))));
  if (at(110)) F.sfx('rise');
  if (tm === Math.round(82 / k) + (e.retry ? 30 : 56)) F.anim(e, 'statue', true);
  if (at(152)) {   // the statue he has become bursts, and the throne with it: two ticks of light, and the fire is up
    e.blaze = 1; e.throne = 2; e.atlas = A2; e.anim = 'unbind'; e.at = 0; e.giant = true; e.lord = false; e.dimOn = false; F.freeze(6); F.shake(16); F.sfx('thud'); F.sfx('candle');
    F.debris(e.cx, e.top - 80, 30, ['#06040a', '#1c1228', '#3c2a50', '#6a2a74', '#d9a633']); chips(e, F, e.x, e.top - 60, 22, 7); chips(e, F, e.cx, e.top - 90, 14, 7);
    e.x = e.cx; e.y = e.top; e.fireY = 118; e.sink = 300; e.hk = 'hr0'; e.tk = 'haul0'; e.t0 = tm;
    for (const h of e.hands) { h.k = 'open0'; h.x = e.cx + h.s * 70; h.y = e.top + 100; h.st = 'rise'; }
  }
  if (e.giant) {
    const u = (tm - e.t0) * k;   // the giant's own clock
    e.fireY = Math.max(0, 118 - u * 3);
    for (const h of e.hands) {   // the hands first: up out of the fire, down on the floor either side of the dais
      const gx = e.cx + h.s * 118, gy = groundAt(F, gx, e.top - 40) ?? e.base;
      if (u < 26) { h.x += (e.cx + h.s * 96 - h.x) * 0.12; h.y += (e.top - 96 - h.y) * 0.14; h.k = u > 18 ? 'clench' : 'open0'; }
      else if (u < 36) { h.x += (gx - h.x) * 0.4; h.y += (gy - h.y) * 0.4; h.k = 'open1'; }
      else if (!h.down) { h.down = true; h.x = gx; h.y = gy; h.k = 'flat'; if (h.s > 0) { F.shake(12); F.freeze(3); F.sfx('thud'); } F.debris(gx, gy - 4, 8, GLASS); chips(e, F, gx, gy - 6, 6, 4); }
    }
    // and he hauls himself up after them: shoulders first, hunched; the back straightens; the head comes up last
    if (u >= 40) { const q = ease((u - 40) / 70); e.sink = 300 * (1 - q) ** 1.6; e.tk = q < 0.4 ? 'haul0' : q < 0.62 ? 'haul1' : q < 0.84 ? 'haul2' : 'haul3'; e.headBack = u < 112; e.hdy = 78 * (1 - ease((u - 84) / 28)); }   // his head hangs behind his breast till the back is straight
    if (u >= 112 && !e.roared) { e.roared = true; F.sfx('groan'); F.shake(14); e.tk = 'roar0'; e.name = NAMES[1]; G.banner = { text: NAMES[1].toUpperCase(), t: 0 }; F.sfx('door'); for (const h of e.hands) { h.k = 'open1'; h.st = 'home'; } }
    if (u >= 112) { e.hk = u < 116 ? 'hr0' : u < 120 ? 'hr1' : u < 146 ? 'hr2' : 'hr1'; if (tm % 8 === 0 && u < 146) F.shake(6); homing(e, e.top - WAIST + e.sink); }
    if (u >= 152) { e.hk = null; e.headBack = false; e.hdy = 0; e.ph = 2; go(e, 'wait'); e.dur = 30; e.sink = 0; e.roared = false; for (const h of e.hands) { h.st = 'home'; h.down = false; } }
  }
}
// the hands at rest: hung either side of him, flexing now and then
function homing(e, waist) { const bob = Math.sin(e.t * 0.04) * 3; for (const h of e.hands) { h.t++; if (h.st === 'home') { h.k = (e.t + (h.s > 0 ? 40 : 0)) % 120 < 16 ? 'open1' : 'open0'; h.x += (e.cx + h.s * HOME - h.x) * 0.08; h.y += (waist + 30 + bob * h.s - h.y) * 0.08; } } }
const lying = (e) => e.hands.find((h) => h.st === 'pin' || h.st === 'split') || e.hands.find((h) => h.st === 'rest');
const eyes = (e) => { const tr = TR(e), waist = e.top - WAIST + e.sink; return [e.cx + tr.l + e.hdx * 0.5 + (e.gx || 0), waist - HEADY + tr.h + e.hdy - 12]; };
const TR = (e) => (e.trunk && e.trunk[e.tk]) || { l: 0, h: 0, s: [[-108, -92], [108, -92]] };

function colossus(e, F, tm) {
  const p = F.p, st = F.st(e), P3 = e.ph === 3, sp = P3 ? 1.3 : 1;
  e.harmless = true; e.lord = false; e.giant = true; e.x = e.cx; e.y = e.top;
  { const an = F.an(e); if (an && an.tr) e.trunk = an.tr; }
  if (P3) SEEN = true;
  if (e.pend && e.st !== 'crack') { killShots(e, F); e.beam = null; e.sight = null; e.marks.length = 0; for (const h of e.hands) h.st = 'home'; e.sinkT = 0; e.hdyT = 0; e.open = false; e.pend = false; e.slamH = null; go(e, 'crack'); tm = e.tm = 1; }
  if (e.endP && e.st !== 'shatter') { killShots(e, F); e.beam = null; e.sight = null; e.marks.length = 0; e.endP = false; e.slamH = null; go(e, 'shatter'); tm = e.tm = 1; }
  e.sink += (e.sinkT - e.sink) * 0.07; e.hdy += (e.hdyT - e.hdy) * 0.1; e.hdx += ((e.st === 'blind' ? 0 : F.clamp((p.x - e.cx) * 0.04, -12, 12)) - e.hdx) * 0.1;
  const waist = e.top - WAIST + e.sink;
  homing(e, waist);
  if (e.edgeK > 0) { if (e.edgeK < 1) e.edgeK += 0.04; edges(e, F, st); }
  e.turn = e.st === 'blind' || e.st === 'crack' || e.st === 'shatter' ? 'c' : p.x < e.cx - 70 ? 'l' : p.x > e.cx + 70 ? 'r' : 'c';
  switch (e.st) {
    case 'wait':
      e.hk = null; e.tk = 'idle' + (Math.floor(e.t / 16) % 4);
      if (tm > (e.dur || 26) / sp + (e.breath || 0)) { e.breath = 0;
        const stand = standing(e).filter((g) => g.big).length, r = Math.random(); let k;
        if (!stand) k = e.last !== 'slam' ? (r < 0.64 ? 'slam' : r < 0.82 ? 'sweep' : 'beam') : (r < 0.5 ? 'sweep' : 'beam');
        else { const o = ['beam', 'sweep', 'slam'].filter((q) => q !== e.last); k = o[Math.floor(r * o.length)]; }
        if (P3 && e.last !== 'clap' && Math.random() < 0.3) k = 'clap';
        e.last = k; count(e, k); go(e, k);
      }
      break;
    case 'slam': { const h = e.slamH || (e.slamH = e.hands[p.x < e.cx ? 0 : 1]); if (slam(e, F, h, tm, Math.round(44 / sp), st, sp)) { e.slamH = null; go(e, 'wait'); e.dur = 24; } break; }
    case 'sweep': sweep(e, F, tm, st, sp); break;
    case 'clap': clap(e, F, tm, st, sp); break;
    case 'beam': gaze(e, F, tm, st, sp, P3, waist); break;
    case 'blind': blind(e, F, tm, sp, waist); break;
    case 'crack':   // a little over a quarter left: he roars, the glass splits, fire takes the ends of the hall
      e.tk = 'roar0';
      if (tm === 1) { e.hk = 'hr0'; F.shake(10); F.sfx('door'); F.sfx('groan'); for (const g of e.glass) breakGlass(e, F, g, false); }
      if (tm === 5) e.hk = 'hr1'; if (tm === 9) e.hk = 'hr2';
      if (tm === 26) { e.cracked = true; F.freeze(6); F.shake(14); F.sfx('candle'); chips(e, F, e.cx, waist - 100, 24, 6); }
      if (tm === 34) { e.edgeK = 0.02; e.edgeW = 128; }
      if (tm === 60) e.hk = 'hr0';
      if (tm > 70) { e.hk = null; e.ph = 3; go(e, 'wait'); e.dur = 24; }
      break;
    case 'shatter': shatter(e, F, tm, waist); break;
  }
  if (e.ph < 4 && e.anim !== e.st) F.anim(e, e.st, true);   // (the stand-in clip of the move, for the review tools)
  // what his blade finds: a hand lying on the floor, else the head. The numbers rise where the blow lands
  const hand = lying(e), o = eyes(e);
  e.dbl = hand ? hand.st !== 'rest' : e.st === 'blind' && e.open;
  e.box = hand ? [hand.x - 36, hand.y - 62, 72, 62] : [o[0] - 28, o[1] - 22, 56, 64];
  if (e.ph < 4) e.x = e.box[0] + e.box[2] / 2;
}
// a fist: up over the hero (no higher than the view shows), clenched, drawn back, down. A plain fist lies a moment and
// tears a crown of glass up as it lifts; one that falls within two paces of a crown is pinned among its shards
function slam(e, F, h, t, T, st, sp) {
  const p = F.p, G = F.G, side = h.s < 0 ? 'L' : 'R', HV = F.clamp(Math.round((G.wh || 270) * 0.36), 64, 110);
  if (t === 1) { h.st = 'aim'; h.k = 'open0'; F.sfx('rise'); h.tx = p.x; }
  if (h.st === 'aim') {
    if (t < T - 16) h.tx = F.clamp(p.x, 60, G.rw - 60);
    const g = surfAt(F, h.tx, Math.min(p.y, e.top) - 60) ?? e.base; h.gy = g;
    const lift = t > T - 12 ? HV + (t - (T - 12)) * 3 : HV; h.x += (h.tx - h.x) * 0.2; h.y += (g - lift - h.y) * 0.22;
    e.tk = t > T - 14 ? 'slam' + side + '0' : 'idle' + (Math.floor(e.t / 16) % 4);
    if (t === T - 22) h.k = 'open1';
    if (t === T - 18) { h.k = 'clench'; F.sfx('tick'); e.marks.push({ k: 'rune', x: h.tx, y: g, t: 0, warn: 18 }); }
    if (t === T - 10) h.k = 'fist';
    if (t >= T) { h.st = 'drop'; h.vy = 5; h.x = h.tx; }
    return false;
  }
  if (h.st === 'drop') {
    h.vy += 1.5; h.y += h.vy; e.tk = 'slam' + side + '1';
    if (h.y >= h.gy) { h.y = h.gy; h.rt = 0; h.k = 'squash'; F.shake(sp > 1 ? 12 : 10); F.freeze(3); F.sfx('thud'); if (zap(F, h.x - 42, h.gy - 64, 84, 64, blow(e, F, 'fist'), h.x)) count(e, 'fistHit');
      F.debris(h.x, h.gy - 4, 10, GLASS); chips(e, F, h.x, h.gy - 8, 8, 5);
      const g = standing(e).find((q) => q.big && Math.abs(q.x - h.x) < 90 && Math.abs(q.y - h.gy) < 20);
      if (g) { h.st = 'pin'; h.pg = g; g.lit = 40; g.life = Math.max(g.life, g.t + 200); count(e, 'pinned'); F.sfx('deny'); F.freeze(6); chips(e, F, g.x, g.y - 40, 8, 5); } else h.st = 'rest'; }
    return false;
  }
  h.rt++; if (h.rt === 6) h.k = 'fist'; if (h.rt > 14) e.tk = 'idle' + (Math.floor(e.t / 16) % 4);
  if (h.st === 'pin') { const lie = Math.round(130 / sp), g = h.pg; if (g && g.st !== 'break' && h.rt % 16 === 0) { g.lit = 6; chips(e, F, g.x, g.y - 40, 1, 2); }
    if (h.rt > 8 && h.rt < lie - 10) strain(e, F, h, h.rt - 8, false);
    if (h.rt === lie - 10) { h.k = 'clench'; e.tk = 'slam' + side + '0'; }
    if (h.rt >= lie) { if (g) breakGlass(e, F, g, false); h.pg = null; h.st = 'home'; h.k = 'open0'; h.jy = 0; e.hk = null; F.shake(5); return true; } return false; }
  const lie = Math.round(40 / sp);
  if (h.rt === lie - 8) h.k = 'clench';
  if (h.rt >= lie) { h.st = 'home'; h.k = 'open0'; if (!standing(e).some((q) => q.big && Math.abs(q.x - h.x) < 60)) addGlass(e, F, h.x, h.gy, true); F.sfx('candle'); F.shake(4); return true; }
  return false;
}
// caught by his own glass he does not stand calm: on a slow beat he hauls at the hand (the trunk thrown back from that
// side, then dragged down to it again), his head snaps round to it with the eyes ablaze, the jaw works, and the hand
// strains: clenched and lifted a hand's breadth against the shards, then down
function strain(e, F, h, rt, limp) {
  const side = h.s < 0 ? 'L' : 'R', b = rt % 30, haul = b < 12;
  e.tk = haul ? 'slam' + side + '0' : b < 20 ? 'slam' + side + '1' : 'idle' + (Math.floor(b / 3) % 4);
  e.turn = h.s < 0 ? 'l' : 'r'; e.hk = b < 4 ? 'hr1' : haul ? 'g' : b < 16 ? 'hr0' : null;
  h.k = limp ? (haul ? 'open1' : b < 20 ? 'flat' : 'limp') : haul ? 'clench' : 'fist';
  h.jy = haul ? -Math.round((b < 6 ? b : 12 - b) * (limp ? 1.6 : 0.8)) : 0;
  if (b === 0) { F.sfx('step'); F.shake(3); } if (b === 11) { F.shake(5); F.sfx('thud'); chips(e, F, h.x + F.rnd(-20, 20), h.y - 8, 3, 3); }
}
// a place for a hand to come down, or a gaze to begin, that the view shows (the tell), never nearer the hero than a fair start
// (and clear of a phone's thumbs: the stick on the left, the buttons on the right)
const inView = (F, x, min = 150) => { const G = F.G, p = F.p, w = G.ww || 480, c = G.cam ? G.cam.x : F.clamp(p.x - w / 2, 0, Math.max(0, G.rw - w)), s = Math.sign(x - p.x) || 1; let q = F.clamp(x, c + 76, c + w - 128); if ((q - p.x) * s < min) q = p.x + s * min; return F.clamp(q, 60, G.rw - 60); };
// a hand raking along the level it stands on: 0 it goes on, 1 it can go no further (a step, a wall, the dais foot), 2 a crown has split it
function rake(e, F, h, dir, v, st) {
  const nx = h.x + dir * v, g = groundAt(F, nx + dir * 30, h.y - 8); if (g === null || Math.abs(g - h.y) > 4 || nx < 50 || nx > F.G.rw - 50) return 1;
  h.x = nx; h.k = (h.t >> 2) & 1 ? 'open0' : 'open1';
  const q = standing(e).find((c) => c.big && Math.abs(c.x - h.x) < 38 && Math.abs(c.y - h.y) < 20);
  if (q) { breakGlass(e, F, q, false); h.st = 'split'; h.k = 'limp'; h.rt = 0; count(e, 'split'); F.freeze(6); F.shake(10); F.sfx('deny'); F.sfx('thud'); chips(e, F, h.x, h.y - 30, 12, 6); return 2; }
  if (zap(F, h.x - 38, h.y - 44, 76, 44, blow(e, F, 'sweep'), h.x)) count(e, 'sweepHit');
  if (h.t % 8 === 0) { F.sfx('step'); F.debris(h.x - dir * 30, h.y - 2, 3, GLASS); }
  for (const c of e.glass) if (!c.big && c.st !== 'break' && Math.abs(c.x - h.x) < 40 && Math.abs(c.y - h.y) < 20) breakGlass(e, F, c, false);
  return 0;
}
function sweep(e, F, tm, st, sp) {
  const p = F.p;
  if (tm === 1) {   // on the floor: from the edge of the view in to the foot of the dais; on the dais: from one end of it to the other
    const lvl = p.onGround ? p.y : surfAt(F, p.x, p.y - 4) ?? e.base, dais = Math.abs(lvl - e.top) < 5 && Math.abs(p.x - e.cx) < 100, dir = p.x < e.cx ? -1 : 1;
    e.sw = dais ? { dir, x0: e.cx - dir * 80, y: e.top } : { dir: -dir, x0: inView(F, p.x + dir * 300), y: e.base };
    e.sw.h = e.hands[e.sw.x0 < e.cx ? 0 : 1]; e.sw.h.st = 'sweep'; F.sfx('dash');
  }
  const S = e.sw, h = S.h, side = h.s < 0 ? 'L' : 'R', tell = 20 + Math.round(34 / sp);
  if (h.st === 'split') { strain(e, F, h, ++h.rt, true); if (h.rt > Math.round(110 / sp)) { h.st = 'home'; h.k = 'open0'; h.jy = 0; e.hk = null; go(e, 'wait'); e.dur = 24; } return; }
  if (tm <= 20) { const k = tm / 20; h.k = 'open0'; h.x += (S.x0 - h.x) * k * 0.5; h.y += (S.y - h.y) * k * 0.5; e.tk = 'slam' + side + '0'; if (tm === 20) { h.x = S.x0; h.y = S.y; F.sfx('thud'); F.shake(4); } return; }
  if (tm < tell) { h.k = (tm >> 2) % 3 === 0 ? 'clench' : (tm >> 2) % 3 === 1 ? 'open1' : 'open0'; if (tm % 6 === 0) { F.sfx('step'); chips(e, F, h.x + F.rnd(-30, 30), h.y - 2, 1, 2); } return; }
  e.tk = 'slam' + side + '1';
  if (rake(e, F, h, S.dir, sp > 1 ? 7.2 : 6.5, st) === 1) { h.st = 'home'; go(e, 'wait'); e.dur = 24; }
}
// both hands down either side of the hero, together where he stands; they lie where they meet. A crown in a hand's way
// splits that hand and spoils the clap. With every clap the fire at the ends of the hall comes a stride nearer
function clap(e, F, tm, st, sp) {
  const p = F.p, G = F.G, H = e.hands;
  if (tm === 1) { const lvl = Math.abs((p.onGround ? p.y : e.base) - e.top) < 5 && Math.abs(p.x - e.cx) < 100 ? e.top : e.base; e.cl = { x: p.x, y: lvl }; for (const h of H) { h.st = 'sweep'; h.cx0 = lvl === e.top ? e.cx + h.s * 84 : inView(F, p.x + h.s * 300, 170); } F.sfx('dash'); e.edgeW = Math.min(300, e.edgeW + 44); }
  const C = e.cl, tell = 20 + Math.round(42 / sp), sp1 = H.find((h) => h.st === 'split');
  if (sp1) { strain(e, F, sp1, ++sp1.rt, true); if (sp1.rt > Math.round(110 / sp)) { sp1.st = 'home'; sp1.k = 'open0'; sp1.jy = 0; e.hk = null; go(e, 'wait'); e.dur = 24; } return; }
  if (C.met) { e.tk = 'clap1'; if (tm > C.met + Math.round(64 / sp)) { for (const h of H) { h.st = 'home'; h.k = 'open0'; } go(e, 'wait'); e.dur = 24; } return; }
  if (tm <= 20) { e.tk = 'clap0'; for (const h of H) { const k = tm / 20; h.k = 'open0'; h.x += (h.cx0 - h.x) * k * 0.5; h.y += (C.y - h.y) * k * 0.5; if (tm === 20) { h.x = h.cx0; h.y = C.y; } } if (tm === 20) { F.sfx('thud'); F.shake(5); } return; }
  if (tm < tell) { for (const h of H) h.k = ((tm >> 2) + (h.s > 0 ? 1 : 0)) % 3 === 0 ? 'clench' : 'open1'; if (tm % 6 === 0) F.sfx('step'); return; }
  e.tk = 'clap1';
  for (const h of H) { const r = rake(e, F, h, -h.s, 6.6, st); if (r === 2) { const o = H[h === H[0] ? 1 : 0]; o.st = 'home'; return; } if (r === 1) h.stop = true; }
  if (Math.abs(H[0].x - H[1].x) < 84 || (H[0].stop && H[1].stop)) { C.met = tm; const mx = (H[0].x + H[1].x) / 2, y = C.y; F.shake(14); F.freeze(4); F.sfx('thud'); F.sfx('door'); chips(e, F, mx, y - 40, 16, 6); F.debris(mx, y - 30, 12, GLASS);
    if (Math.abs(H[0].x - H[1].x) < 100 && zap(F, mx - 52, y - 96, 104, 96, blow(e, F, 'clap'), mx)) count(e, 'clapHit'); for (const h of H) { h.st = 'rest'; h.k = 'limp'; h.stop = false; } }
}
// the gaze: it walks the hall, on whatever lies highest under it; standing glass stops it and throws it back
function gaze(e, F, tm, st, sp, P3, waist) {
  const p = F.p, G = F.G, tell = Math.round(46 / sp), top = waist - HEADY + 40;
  e.tk = 'gaze0';
  if (tm === 1) { e.hk = 'g'; F.sfx('rise'); const w = G.ww || 480, c = G.cam ? G.cam.x : p.x - w / 2, roomL = p.x - c - 76, roomR = c + w - 128 - p.x; let dir = p.x < e.cx ? 1 : -1;
    if ((dir > 0 ? roomL : roomR) < 150 && (dir > 0 ? roomR : roomL) >= 150) dir = -dir;   // it begins on whichever side of the hero the view has room to show it
    const x0 = inView(F, p.x - dir * 230, 150); e.gz = { dir, x0, x1: F.clamp(p.x + dir * 270, 50, G.rw - 50), back: false };
    const y = surfAt(F, x0, top) ?? e.base, fy = groundAt(F, x0, Math.min(p.y, e.top) - 40) ?? e.base; e.marks.push({ k: 'rune', x: x0, y, t: 0, warn: tell }); if (fy > y + 20) e.marks.push({ k: 'rune', x: x0, y: fy, t: 0, warn: tell }); }   // (and on the floor under a ledge it starts on: where the hero is looking)
  const Z = e.gz;
  if (tm < tell) { e.sight = { x: Z.x0, y: surfAt(F, Z.x0, top) ?? e.base, t: tm }; e.turn = Z.x0 < e.cx - 60 ? 'l' : Z.x0 > e.cx + 60 ? 'r' : 'c'; return; }
  e.sight = null;
  if (tm === tell) { e.beam = { x: Z.x0, y: 0, t: 0 }; F.sfx('shot'); F.shake(3); }
  const b = e.beam; if (!b) return; b.t++;
  b.x += Z.dir * 4 * sp; b.y = surfAt(F, b.x, top) ?? e.base; e.turn = b.x < e.cx - 60 ? 'l' : b.x > e.cx + 60 ? 'r' : 'c';
  const g = standing(e).find((q) => Math.abs(q.x - b.x) < (q.big ? 24 : 9) && Math.abs(q.y - b.y) < 14);
  if (g) {   // thrown back into his own eyes
    g.lit = 40; g.life = Math.max(g.life, g.t + 60); e.beam = { x: g.x, y: g.y - 30, t: 0, back: 18 }; e.blindG = g; F.freeze(7); F.shake(12); F.sfx('deny'); F.sfx('candle'); count(e, 'reflected'); go(e, 'blind'); return;
  }
  if (zap(F, b.x - 9, b.y - 34, 18, 34, blow(e, F, 'gaze'), b.x)) count(e, 'gazeHit');
  if (b.t % 4 === 0) e.burns.push({ x: b.x, y: b.y, t: 0 }); if (b.t % 6 === 0) motes(e, F, b.x, b.y - 6, 1, -1.4);
  if (Z.dir > 0 ? b.x >= Z.x1 : b.x <= Z.x1) {
    if (P3 && !Z.back) { Z.back = true; Z.dir = -Z.dir; const x1 = Z.x0; Z.x0 = Z.x1; Z.x1 = x1; F.sfx('shot'); }
    else { e.beam = null; e.hk = null; go(e, 'wait'); e.dur = 24; }
  }
}
// blinded: the head thrown back, the hands to the eyes; then it falls on the dais and the hands drop (every blow counts double)
function blind(e, F, tm, sp, waist) {
  const hold = Math.round(140 / sp), H = e.hands, o = eyes(e);
  e.tk = tm < 34 ? 'blind0' : 'blind1';
  if (tm === 1) { e.hk = 'hb0'; e.hdyT = -16; e.open = false; F.sfx('groan'); for (const h of H) h.st = 'blind'; }
  if (tm < 34) { for (const h of H) { h.k = tm < 12 ? 'open1' : 'clench'; h.x += (o[0] + h.s * 40 - h.x) * 0.2; h.y += (o[1] + 82 - h.y) * 0.2; } if (e.beam && e.beam.back) { e.beam.back--; if (!e.beam.back) e.beam = null; } if (tm % 6 === 0) chips(e, F, o[0] + F.rnd(-20, 20), o[1], 1, 3); }
  if (tm === 16 && e.blindG) { breakGlass(e, F, e.blindG, false); e.blindG = null; }
  if (tm === 34) { e.hk = 'hb1'; e.sinkT = SINK; e.hdyT = HANG; e.beam = null; }
  if (tm >= 34 && tm < 34 + hold) { for (const h of H) { const tx = e.cx + h.s * 124, g = groundAt(F, tx, e.top - 40) ?? e.base; h.k = tm < 46 ? 'open1' : 'limp'; h.x += (tx - h.x) * 0.14; h.y += (g - h.y) * 0.2; } }
  if (tm === 56) { e.open = true; F.shake(12); F.freeze(3); F.sfx('thud'); F.debris(e.cx, e.top - 6, 12, GLASS); chips(e, F, e.cx, e.top - 20, 10, 5); }
  if (tm > 56 && tm < 34 + hold && tm % 9 === 0) motes(e, F, o[0] + F.rnd(-18, 18), o[1] - 10, 1, -1);
  if (tm > 60 && tm < 34 + hold) { const b = (tm - 60) % 36; e.hk = b < 8 ? 'hb2' : b < 18 ? 'hb1' : b < 26 ? 'hb3' : 'hb1'; e.gx = b < 8 ? -4 : b < 18 ? -1 : b < 26 ? 4 : 1; e.sinkT = SINK - (b < 8 || (b >= 18 && b < 26) ? 5 : 0);
    for (const h of H) h.k = (b + (h.s > 0 ? 18 : 0)) % 36 < 9 ? 'clench' : 'limp'; if (b === 0 || b === 18) { F.sfx('step'); chips(e, F, o[0] + (b ? 20 : -20), e.top - 4, 2, 3); } } else e.gx = 0;
  if (tm === 34 + hold) { e.open = false; e.hk = 'hr1'; e.sinkT = 0; e.hdyT = 0; F.sfx('groan'); F.shake(6); for (const h of H) { h.st = 'home'; h.k = 'open0'; } }
  if (tm > 34 + hold + 34) { e.hk = null; go(e, 'wait'); e.dur = 24; }
}
// the giant's end, in view: the jaw drops and the trunk slumps; the head splits and its halves fall; the shoulders
// part, the breast opens, and the Lord falls out of it onto the dais
function shatter(e, F, tm, waist) {
  const piece = (n, x, y, vx, vy) => e.fx.push({ k: 'frag', n, x, y, vx, vy, g: 0.34, t: 0, life: 110, land: true }), tr = TR(e), o = eyes(e);
  e.hk = 'hd'; e.dying2 = true; if (tm < 60) F.shake(2);
  for (const h of e.hands) { const g = groundAt(F, h.x, e.top - 40) ?? e.base; h.st = 'fall'; h.k = 'limp'; h.vy = (h.vy || 0) + 0.5; h.y = Math.min(g, h.y + h.vy); if (h.y >= g && !h.broke && tm > 30) { h.broke = true; F.shake(5); chips(e, F, h.x, g - 14, 8, 5); } }
  if (tm === 1) { F.sfx('door'); F.sfx('groan'); F.shake(12); for (const g of e.glass) breakGlass(e, F, g, false); e.sinkT = 0; e.hdyT = 14; e.tk = 'die0'; for (const h of e.hands) h.vy = 0; }
  if (tm % 4 === 0 && tm < 60) motes(e, F, e.cx + F.rnd(-80, 80), waist - F.rnd(0, 180), 1, -2);
  if (tm === 22) { e.tk = 'die1'; F.sfx('groan'); F.shake(8); e.hdyT = 30; }
  if (tm === 38) { e.noHead = true; e.blaze = 1; F.freeze(5); F.shake(12); F.sfx('candle'); piece('hL', o[0] - 4, o[1] + 12, -2.6, -3.4); piece('hR', o[0] + 4, o[1] + 12, 2.2, -4); chips(e, F, o[0], o[1], 12, 6); }
  if (tm === 46) { e.noArms = true; F.shake(8); F.sfx('thud'); piece('frag2', e.cx + tr.l + 100, waist - 110, 3.4, -2.4); piece('frag3', e.cx + tr.l - 96, waist - 100, -3.2, -1.6); }
  if (tm === 54) {   // the breast opens: he is in it
    e.giant = false; F.freeze(4); F.shake(14); F.sfx('thud'); F.sfx('candle'); piece('frag0', e.cx + 50, waist - 80, 2.6, -3); piece('frag1', e.cx - 50, waist - 80, -2.8, -2.6); piece('frag4', e.cx, waist - 96, 0.4, -5); piece('frag5', e.cx, waist - 30, -0.6, -1);
    chips(e, F, e.cx, waist - 70, 30, 8); F.debris(e.cx, waist - 60, 18, GLASS);
    e.ph = 4; go(e, 'falling'); e.lord = true; e.x = e.cx; e.y = waist - 40; e.vy = -1.5; e.face = F.p.x < e.x ? -1 : 1; F.anim(e, 'fall', true); e.name = NAMES[0]; e.dying2 = false; e.noHead = e.noArms = false;
  }
}
// on the dais with one life in him: he drags himself up on the sword; left alone, one thrust with nothing behind it
function lastStand(e, F, tm) {
  const st = F.st(e); e.giant = false; e.lord = true; e.hide = false;
  if (e.fireY < 124) e.fireY += 1.6;
  switch (e.st) {
    case 'falling': e.harmless = true; e.box = [e.x - 14, e.y - 60, 28, 60];
      e.vy += 0.4; e.y += e.vy;
      if (e.y >= e.top) { e.y = e.top; F.anim(e, 'fallen', true); F.sfx('thud'); F.shake(10); F.freeze(3); motes(e, F, e.x, e.y - 30, 6); F.debris(e.x, e.y - 4, 8, GLASS); go(e, 'fallen'); e.sword = 'sword1'; e.sx = e.x + e.face * 28; e.sy = e.top - 150; }
      return;
    case 'fallen': e.harmless = true;
      if (tm < 12) e.sy = e.top - 150 + ease(tm / 11) * 150; if (tm === 12) { e.sy = e.top; F.shake(6); F.sfx('thud'); chips(e, F, e.sx, e.top - 4, 5, 3); }
      if (tm === 36) F.anim(e, 'lastRise', true);
      if (tm === 46) e.sword = null;   // it is in his hand again
      if (tm >= 66) { e.harmless = false; F.anim(e, 'lastKneel', true); go(e, 'kneel'); }
      break;
    case 'kneel': F.face(e); if (tm > 150 && Math.abs(F.dx(e)) < 200) { F.anim(e, 'lastUp', true); go(e, 'lastT'); } break;
    case 'lastT':
      if (tm === 18) { F.anim(e, 'lastHold', true); F.sfx('rise'); }
      if (tm === 58) { F.anim(e, 'lastThrust', true); F.sfx('swing'); count(e, 'lastThrust'); e.pb = null; }
      if (tm >= 58 && tm < 63) swing(e, F, blow(e, F, 'last'), tm === 58, 6);
      if (tm >= 58 + 45) { F.anim(e, 'lastKneel', true); go(e, 'kneel'); }
      break;
  }
  e.box = bodyBox(e, F);
}
// fire along both ends of the hall's floor, from the crack to the end; it comes inward with every clap
function edges(e, F, st) {
  if (e.edgeK < 0.5) return; const x0 = 64, w = e.edgeW, d = blow(e, F, 'edge');
  if (zap(F, x0, e.base - 22, w, 22, d, x0) || zap(F, F.G.rw - x0 - w, e.base - 22, w, 22, d, F.G.rw - x0)) count(e, 'edgeHit');
}
function drawEdges(e, F, D, t) {
  const x0 = 64, n = Math.ceil(e.edgeW / 32), k = e.edgeK < 0.5 ? 0 : 1;
  for (let i = 0; i < n; i++) for (const side of [0, 1]) { const x = side ? F.G.rw - x0 - 16 - i * 32 : x0 + 16 + i * 32; if (!k && (i + (t >> 3)) & 1) continue; D(A2, 'edge' + ((t >> 2) + i + side) % 3, x, e.base, (i & 1) === 1); }
}

// ---------------------------------------------------------------- drawing the giant
function clipTo(ctx, y, F) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, F.G.ww || F.G.vw, Math.max(0, y)); ctx.clip(); }
function drawGiant(ctx, e, cx, cy, F, D, t) {
  const waist = e.top - WAIST + e.sink, tr = TR(e), o = eyes(e), dying = !!e.dying2, k = e.cracked && !dying, tx = e.cx, hand = lying(e), fl = e.flash === 6 ? undefined : null;
  const head = () => { const hn = dying ? 'hd' : e.hk && e.hk.length > 1 ? e.hk : 'h' + e.turn + (e.hk === 'g' ? 'g' : (t >> 4) & 1 ? 'b' : 'a'), hl = Math.floor((e.t - 7) / 16) % 4;
    clipTo(ctx, (e.st === 'blind' || e.ph === 1 ? e.top : F.G.rh) - cy, F);
    D(A2, hn, o[0], o[1] + 12 + (dying || e.st !== 'wait' ? 0 : [0, -1, -2, -1][hl]), false, hand ? null : fl); if (k && hn !== 'hd') D(A2, hn + 'k', o[0], o[1] + 12);
    ctx.restore(); };
  if (!e.noHead && e.headBack) head();
  clipTo(ctx, e.top - cy, F);
  const tn = 't_' + e.tk; D(A2, tn, tx, waist); if (k) D(A2, tn + 'k', tx, waist);
  D(A2, 'fire' + ((t >> 2) & 3), e.cx, e.top + e.fireY + 24);
  ctx.restore();
  // the arms: shards of the glass from the stump of each shoulder to the cuff, two bones bent at an elbow
  if (!e.noArms) e.hands.forEach((h, i) => { const S = [tx + tr.s[i][0], Math.min(waist + tr.s[i][1], e.top - 6)], W = [h.x - h.s * (WX[h.k] || 0), h.y + (h.jy || 0) - WR[h.k] - 4]; if (S[1] > e.top - 10 && e.ph === 1) return;
    const dx = W[0] - S[0], dy = W[1] - S[1], d = Math.hypot(dx, dy) || 1; let E;
    if (d >= ARM1 + ARM2 - 2) E = [S[0] + (dx * ARM1) / (ARM1 + ARM2), S[1] + (dy * ARM1) / (ARM1 + ARM2)];
    else { const a = (ARM1 * ARM1 - ARM2 * ARM2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, ARM1 * ARM1 - a * a)), ux = dx / d, uy = dy / d, c1 = [S[0] + ux * a - uy * hh, S[1] + uy * a + ux * hh], c2 = [S[0] + ux * a + uy * hh, S[1] + uy * a - ux * hh]; E = (c1[0] - e.cx) * h.s > (c2[0] - e.cx) * h.s ? c1 : c2; }
    // no two pieces alike: a great flake and a lesser lapping it, a splinter standing off; the forearm narrowing to the cuff;
    // at the elbow the broken ends at odds with one another
    const piece = (A, B, size, q, off, dh) => { const bx = B[0] - A[0], by = B[1] - A[1], bl = Math.hypot(bx, by) || 1, hd = (((Math.round((Math.atan2(bx, by) * 180) / Math.PI / 15) + dh) % 24) + 24) % 24;
      D(A2, `sh${size}_${hd}`, A[0] + bx * q - (by / bl) * off, A[1] + by * q + (bx / bl) * off + Math.round(Math.sin(e.t * 0.05 + q * 5 + i + size) * 1.5)); };
    piece(S, E, 2, 0.5, -9, -2); piece(S, E, 0, 0.3, 0, 0); piece(S, E, 1, 0.76, 3, 1);
    piece(E, W, 2, 0.9, -2, -1); piece(E, W, 2, 0.64, 2, 1); piece(E, W, 1, 0.3, -1, 0);
    piece(S, E, 2, 1.0, 5, 5); piece(E, W, 2, 0.02, -5, -7); piece(S, E, 2, 0.95, -6, 11); });
  if (!e.noHead && !e.headBack) head();
  // (a lying hand's fire burns behind its wrist, toward the arm: it is a hand on the flags, not a brazier)
  for (const h of e.hands) { const n = 'hand_' + h.k; const lie = h.k === 'flat' || h.k === 'limp'; D(A2, 'stump' + (((t >> 2) + (h.s > 0 ? 1 : 0)) % 3), h.x - h.s * (lie ? 44 : 0), h.y + (h.jy || 0) - WR[h.k] + (lie ? 8 : 3), h.s < 0); D(A2, n, h.x, h.y + (h.jy || 0), h.s < 0, h === hand ? fl : null); if (k) D(A2, n + 'k', h.x, h.y + (h.jy || 0), h.s < 0); if (h.st === 'pin' && h.pg) drawGlass(e, h.pg, D, t); }
}
// a hard-edged line in whole pixels
function seg(ctx, x0, y0, x1, y1, w, col) { ctx.fillStyle = col; const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / 2)); for (let i = 0; i <= n; i++) ctx.fillRect(Math.round(x0 + ((x1 - x0) * i) / n - w / 2), Math.round(y0 + ((y1 - y0) * i) / n - w / 2), w, w); }
function drawBeam(ctx, e, cx, cy, F, D, t) {
  const b = e.beam, o = eyes(e);
  for (const s of [-1, 1]) { const x0 = o[0] + s * 14 - cx, y0 = o[1] - cy, x1 = b.x - cx, y1 = b.y - 6 - cy; seg(ctx, x0, y0, x1, y1, b.back ? 6 : 4, VIO[3]); seg(ctx, x0, y0, x1, y1, 2, b.back || (t & 2) ? VIO[5] : VIO[4]); }
  if (!b.back) D(A2, 'burn' + ((t >> 2) % 3), b.x, b.y); else D(A2, 'glint' + ((t >> 1) & 1), b.x, b.y);
}
