// The Sexton of the Vesper Road (art: tools/art/bosses/road.mjs, atlas boss_road). The road's gravedigger, dead and still
// digging. He waits under a fresh mound in the graveyard below the mausoleum, his spade stood in the earth beside it, and
// comes up out of it when Straker walks onto his ground. The first boss fight, for a new hero with a shortsword: every
// blow is slow, and it is shown well before it lands. The road's own dead lie still under his ground until he calls them.
//   chop    the spade heaved up and back over his head and held there, then driven down blade-first ahead of him. It
//           sticks in the road and he has to tug it free: step in under it or back off, then hit him while he tugs (there is
//           no harm in touching him while he does)
//   sweep   he goes down on his haunches with the spade drawn back low behind him, then scythes it flat along the
//           ground: jump it (or be down in a grave: it passes over a man who crouches there)
//   dig     blade into the road at his feet, boot on its tread, a load of grave heaved at Straker: clods that come down
//           where he stands and either side of him (move, or strike them out of the air). What he lifts out leaves an
//           OPEN GRAVE in the road before him: a real hole, four tiles long and two deep, that anyone can fall into.
//           He keeps two open; the older caves in when he digs a third
//   hop     he will not walk into a grave: he gathers himself and hops it, and comes down heavily
//   THE GRAVE IS HIS, TOO. If his chop comes down over an open grave the blade finds no earth, and he goes in after it:
//           on his knees in the pit, hauling at the lip, helpless for a long while, until it caves in under him and he
//           stands up out of the loose earth. So: stand in a grave (or just beyond one), let him heave the spade up at
//           you, and be out of it before it falls
// At half his life he throws his head back and howls, stands the spade in the ground and rings the grave-bell from his
// belt; the candle on his hat burns grave-teal from then on. The graveyard wakes to it: the road's dead claw up out of
// the earth near Straker, one at a time. He is quicker after it, warier of his own graves (he will more often sweep
// or hop than chop across one), and he has a new way in:
//   dive    down into his ground; a hump of earth runs under Straker and stops; the ground shudders; he bursts up out of
//           it spade first. Keep moving when the hump stops. A blow that meets the running hump beats him up out of the
//           earth: buried to the chest and choking, open for as long as it takes him to claw free
// A blow that lands while he stands (once between his own blows), tugs at the stuck spade or is down in the earth rocks
// him: a frame of its own, and a beat lost.
// Dying: he drives the spade into the road and slides down it to his knees, takes off his hat and hangs it on the grip,
// bows his bare head, and the earth takes him. The spade and the hat stand over him a moment. Every grave caves in.
const T = 16, LO = 15 * T, HI = 43 * T;                 // his ground on the road, in px (the graveyard, all of it earth)
const AIR = 0, SOLID = 1, PW = 4, PD = 2;               // tile kinds (src/rooms.js T); a grave is PW tiles long, PD deep
const REACH = 128;                                      // how far ahead of his feet the chop's blade comes down
const EARTH = ['#2a1a14', '#45271a', '#653c22', '#8a5a30'];
const GUARD = { grave: 1, rise: 1, roar: 1, under: 1, tremble: 1, chokeUp: 1 };
const FAST = { walk: 1, chopUp: 1, chopDown: 1, chopBack: 1, sweepUp: 1, sweep: 1, flingDig: 1, fling: 1, sink: 1, erupt: 1, hopCrouch: 1, hopLand: 1, climbOut: 1, digOut: 1 };
const DOWN = { pitCrash: 1, inGrave: 1, graveHurt: 1, chokeUp: 1, choke: 1, chokeHurt: 1 };   // on his knees in the earth: no harm in touching him
const CHOKE = { chokeUp: 1, choke: 1, chokeHurt: 1 };
const FLINCH = { idle: 'hurt', walk: 'hurt', chopStuck: 'stuckHurt', inGrave: 'graveHurt', choke: 'chokeHurt' };

const ptOf = (e, F, name, anim) => { const a0 = e.anim; if (anim) e.anim = anim; const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; e.anim = a0; return q || null; };
const pt = (e, F, name) => { const q = ptOf(e, F, name); return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const zoneOf = (F) => (F.G.room.zones || []).find((z) => z.x0 === 14 * T && z.y === 16 * T);
const slotsOf = (F) => { const z = zoneOf(F); return z ? (F.G.slots || []).filter((s) => s.zone === z) : []; };
function go(e, F, state, cd) { e.state = state; F.anim(e, state, true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
// a world box -> F.strike's [forward, up, w, h] from his feet
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
function earth(F, x, y, n, big) { F.spawnFx('dust', x, y, { front: true }); F.debris(x, y - 4, n, EARTH); if (big) F.spawnFx('dust', x + F.rnd(-14, 14), y, { front: false }); }

// ---------------------------------------------------------------- the graves
const pitAt = (e, x, pad = 0) => e.pits.find((q) => x > q.x0 - pad && x < q.x1 + pad) || null;
// the first grave in his way within `far` px of his feet, going the way he faces
const pitAhead = (e, far) => e.pits.find((q) => (e.face > 0 ? q.x0 - e.x : e.x - q.x1) > -4 && (e.face > 0 ? q.x0 - e.x : e.x - q.x1) < far) || null;
// he lifts a grave out of the road before him (the tiles are cut out of the room's floor; fillGrave puts them back)
function digGrave(e, F) {
  const r = F.G.room, f = e.face, gr = Math.round(e.gy / T), edge = e.x + f * 20, tx = f > 0 ? Math.ceil(edge / T) : Math.floor(edge / T) - PW;
  if (tx < 17 || tx + PW - 1 > 42) return null;
  for (let x = tx - 1; x <= tx + PW; x++) for (let y = gr; y <= gr + PD; y++) if (r.at(x, y) !== SOLID) return null;                                  // whole road under it and at both ends
  for (const q of e.pits) if (tx < q.tx + PW + 2 && q.tx < tx + PW + 2) return null;                                                                   // clear of his other graves
  const x0 = tx * T, x1 = (tx + PW) * T;
  if (x1 > e.gx - 24 && x0 < e.gx + 24) return null;                                                                                                   // not through his own mound
  for (const o of F.G.ents || []) if (o.x > x0 - 12 && o.x < x1 + 12 && Math.abs(o.y - e.gy) < 12) return null;                                        // nor under a candle
  while (e.pits.length >= 2) fillGrave(e, F, e.pits[0]);
  for (let x = tx; x < tx + PW; x++) for (let y = gr; y < gr + PD; y++) r.set(x, y, AIR);
  const q = { tx, x0, x1, cx: (x0 + x1) / 2, flip: f < 0 }; e.pits.push(q); r.sexGraves = e.pits;
  for (let i = 0; i < PW; i++) earth(F, x0 + 8 + i * 16, e.gy, 4, i === 1); F.shake(4); F.sfx('thud');
  return q;
}
// a grave caves in: the road is whole again, and whoever and whatever was down in it is lifted out
function fillGrave(e, F, q, quiet) {
  const r = F.G.room, gr = Math.round(e.gy / T), p = F.p, inside = (o) => o.x > q.x0 - 2 && o.x < q.x1 + 2 && o.y > e.gy;
  for (let x = q.tx; x < q.tx + PW; x++) for (let y = gr; y < gr + PD; y++) r.set(x, y, SOLID);
  if (inside(p)) { p.y = e.gy; p.vy = 0; }
  for (const o of F.G.enemies) if (o !== e && !o.dead && inside(o)) { o.y = e.gy; o.vy = 0; }
  for (const d of F.G.drops || []) if (inside(d)) { d.y = e.gy; d.vy = 0; }
  e.pits.splice(e.pits.indexOf(q), 1);
  if (!quiet) { for (let i = 0; i < PW; i++) earth(F, q.x0 + 8 + i * 16, e.gy, 5, i === 1); F.sfx('thud'); F.shake(3); }
}
// what lies in a grave is not left there: a coin that comes to rest on its floor hops back out
function tidy(e, F) { for (const d of F.G.drops || []) if (d.rest && d.y > e.gy + 4) { const q = pitAt(e, d.x, 2); if (q) { d.rest = false; d.y = e.gy + 6; d.vy = -3.4; d.vx = (d.x < q.cx ? -1 : 1) * 1.5; } } }

// his body for blows and for touch: from the crown of his hat to his feet, following the head as he leans
function body(e, F) {
  if (DOWN[e.state]) { const top = (CHOKE[e.state] ? e.y : e.y - 32) - 50; e.box = [e.x - 16 + e.face * 8, top, 40, e.y - top]; return; }
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 15, e.y - 120, 30, 120]; return; }
  const top = Math.min(e.y - 8, h[1] - 26), x0 = Math.min(h[0], hp[0]) - 8, x1 = Math.max(h[0], hp[0]) + 8;   // bent over the spade, his head is well out before his hips
  e.box = [x0, top, x1 - x0, e.y - top];
}

// a load of grave earth, thrown to come down at (tx, ty) after n ticks; it tumbles as it flies (8 angles, never rotated)
function clod(e, F, x, y, tx, ty, n, bone) {
  const g = 0.18, vx = (tx - x) / n, vy = (ty - y) / n - 0.5 * g * n, nm = bone ? 'bone_' : 'clod_';
  F.shoot(e, { x, y, vx, vy, g, r: 6, life: 200, dmg: Math.round(F.st(e).atk * 0.7), parry: true, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => nm + i), dur: 3,
    onEnd: (s) => { F.spawnFx('dust', s.x, s.y + 4, { front: true }); F.debris(s.x, s.y, 4, EARTH); } });
}

export default {
  area: 'road', id: 'road', name: 'The Sexton of the Vesper Road',
  hp: 120, atk: 9, def: 0, xp: 60, gold: [4, 8], w: 15, h: 120, armour: true, touch: 0.35, weak: ['holy'], bits: EARTH,
  field: { room: 'road', x0: 18, x1: 44, x: 31.5, y: 16 },

  init(e, F) {
    e.state = 'grave'; e.anim = 'rise'; e.gx = e.x; e.gy = e.y; e.face = -1; e.harmless = true; e.k = 0; e.p2 = false; e.diveCd = 0; e.addCd = 0; e.last = []; e.pits = []; e.fl = 0; e.back = null;
    // graves left open by a fight he did not finish are filled in; the road's dead lie still until the bell
    const r = F.G.room; if (r.sexGraves) { e.pits = r.sexGraves; while (e.pits.length) fillGrave(e, F, e.pits[0], true); } r.sexGraves = e.pits;
    for (const s of slotsOf(F)) if (!s.e) { s.armed = false; s.wait = -1e9; }
  },

  think(e, F) {
    const p = F.p, sp = e.p2 ? 1.3 : 1, atk = F.st(e).atk;
    // a blow that lands while he stands, tugs at the spade or is down in the earth rocks him: its own frame, a beat lost
    if (e.fl) { e.fl = 0; const to = FLINCH[e.state]; if (to) { e.back = [e.state, e.anim, e.at, e.k, to]; e.state = to; F.anim(e, to, true); } }
    if (e.back && e.state === e.back[4] && F.done(e)) { const b = e.back; e.back = null; e.state = b[0]; e.anim = b[1]; e.at = b[2]; e.k = b[3] + F.len(e, b[4]); e.lf = F.frame(e); }
    // after the bell the road's dead claw up near Straker, one at a time
    if (e.p2 && --e.addCd <= 0) { const S = slotsOf(F); if (!S.some((s) => s.e && !s.e.dead)) { const s = S.find((q) => !q.e); if (s) { let x = p.x + (Math.random() < 0.5 ? -1 : 1) * F.rnd(70, 130); if (x < LO || x > HI) x = F.clamp(2 * p.x - x, LO, HI); if (!pitAt(e, x, 14) && Math.abs(x - e.x) > 30) { s.x = Math.round(x); s.y = e.gy; s.armed = true; s.wait = 0; e.addCd = 300; } } } }
    if (e.p2 && FAST[e.state]) e.at += 0.3;
    e.k++; if (e.cd > 0) e.cd--; if (e.diveCd > 0) e.diveCd--;
    tidy(e, F); e.harmless = !!DOWN[e.state] || e.state === 'chopStuck' || e.state === 'stuckHurt' || e.state === 'pitfall' || e.state === 'climbOut' || e.state === 'digOut' || e.state === 'under' || e.state === 'tremble' || (e.state === 'sink' && F.frame(e) >= 2) || e.state === 'rise' || e.state === 'grave';
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // he has come to stand in a grave (a hop that fell short, the earth opening under him): he is down in it
    if ((e.state === 'idle' || e.state === 'walk' || e.state === 'hopLand') && e.ground && e.y > e.gy + 8) { const q = pitAt(e, e.x, 4); if (q) { e.pit = q; e.x = q.cx; go(e, F, 'pitCrash'); F.sfx('thud'); F.shake(5); earth(F, e.x, e.y, 8, true); body(e, F); return; } }
    if (e.ground && !e.hang && e.y < e.gy - 4) { e.dropT = F.G.tick + 30; e.ground = false; }   // never left standing on a tomb lid
    switch (e.state) {
      case 'grave': go(e, F, 'rise'); F.sfx('rise'); F.shake(3); earth(F, e.gx, e.y, 8, true); break;
      case 'rise':
        if (first && fr <= 6) { earth(F, e.x + e.face * F.rnd(-20, 20), e.y, 4); F.shake(2); if (fr === 3 || fr === 6) F.sfx('rise'); }
        if (first && fr === 8) { F.sfx('groan'); F.shake(5); earth(F, e.x + e.face * 34, e.y, 6); }
        if (fin) go(e, F, 'idle', 24);
        break;
      case 'idle': F.face(e); if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        F.face(e); const d = Math.abs(F.dx(e)), nx = e.x + e.face * 0.78 * sp, gap = pitAhead(e, 30);
        if (!gap && nx > LO && nx < HI) F.walk(e, 0.78 * sp);
        if ((fr === 0 || fr === 4) && first) F.sfx('step');
        if (d < REACH - 10 || e.k > 120 || gap || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 || gap ? 0 : 5);
        break;
      }
      // ---- the chop
      case 'chopUp': if (fin) { go(e, F, 'chopHold'); F.sfx('swingHeavy'); } break;
      case 'chopHold': if (e.k > (e.p2 ? 14 : 28)) go(e, F, 'chopDown'); break;
      case 'chopDown': {
        const h = pt(e, F, 'hand'), t = pt(e, F, 'tip');
        if (fr <= 1 && h && t) strikeW(e, F, segBox(h, t, 8), atk);
        if (fr === 1 && first) {
          const q = pitAt(e, e.x + e.face * REACH, -1);
          if (q) { e.pit = q; e.fx0 = e.x; go(e, F, 'pitfall'); F.sfx('swing'); F.sfx('groan'); break; }      // no earth under the blade: he goes in after it
          F.sfx('thud'); F.shake(5); earth(F, t ? t[0] : e.x, e.y, 7, true);
        }
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'chopStuck': if (e.k % 12 === 6) { const t = pt(e, F, 'tip'); if (t) F.debris(t[0], e.y - 2, 2, EARTH); } if (e.k > (e.p2 ? 26 : 46)) { go(e, F, 'chopBack'); F.sfx('step'); } break;
      case 'chopBack': if (first && fr === 0) earth(F, e.x + e.face * (REACH - 8), e.y, 5); if (fin) go(e, F, 'idle', e.p2 ? 18 : 28); break;
      // ---- into his own grave
      case 'pitfall': {
        const q = e.pit, tx = q.cx - e.face * REACH;                           // the frames are drawn with the grave's middle where the blade fell
        if (fr === 0) e.x += (tx - e.x) * 0.4; else e.x = tx;
        if (fin) { e.x = q.cx; e.y = e.gy + PD * T; e.vy = 0; go(e, F, 'pitCrash'); F.sfx('thud'); F.sfx('gore'); F.shake(8); F.freeze(4); earth(F, e.x, e.y, 10, true); earth(F, q.x0, e.gy, 4); earth(F, q.x1, e.gy, 4); F.strike(e, [-24, -44, 48, 44], atk); }
        break;
      }
      case 'pitCrash': if (fin) go(e, F, 'inGrave'); break;
      case 'inGrave':
        if (e.k % 14 === 7) F.debris(e.x + e.face * 22, e.gy - 2, 2, EARTH);
        if (e.k > (e.p2 ? 84 : 116)) { const q = pitAt(e, e.x, 4) || e.pit; if (q && e.pits.includes(q)) fillGrave(e, F, q); e.pit = null; e.y = e.gy; e.vy = 0; go(e, F, 'climbOut'); F.sfx('rise'); }
        break;
      case 'climbOut': case 'digOut':
        if (first && fr === 1) { earth(F, e.x - e.face * 14, e.y, 5); F.sfx('step'); }
        if (first && fr === 2) { earth(F, e.x + e.face * 14, e.y, 6, true); F.sfx('groan'); }
        if (fin) go(e, F, 'idle', e.p2 ? 10 : 18);
        break;
      // ---- the sweep
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > (e.p2 ? 14 : 26)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep':
        if (fr === 0) F.strike(e, [-104, -22, 236, 22], atk);
        if (fr === 1) F.strike(e, [36, -34, 108, 34], atk);
        if (fr === 0 && first) { F.debris(e.x + e.face * 40, e.y - 2, 4, EARTH); F.debris(e.x - e.face * 50, e.y - 2, 3, EARTH); }
        if (fin) go(e, F, 'idle', e.p2 ? 20 : 30);
        break;
      // ---- the dig and the fling
      case 'flingDig': if (first && fr >= 1) { const t = pt(e, F, 'tip'); earth(F, t ? t[0] : e.x, e.y, 3); F.sfx('step'); if (fr === 2) F.shake(2); } if (fin) go(e, F, 'fling'); break;
      case 'fling':
        if (fr === 0 && first) F.sfx('swingHeavy');
        if (fr >= 1 && !e.fired) {
          e.fired = 1; const b = pt(e, F, 'blade') || [e.x, e.y - 150], tx = F.clamp(p.x, e.x - 320, e.x + 320);
          const offs = e.p2 ? [-72, -36, 0, 36, 72] : [-40, 0, 44];
          offs.forEach((o, i) => clod(e, F, b[0] + F.rnd(-4, 4), b[1] + F.rnd(-4, 4), tx + o + F.rnd(-6, 6), p.y - 20, 50 + i * 6 + F.irnd(0, 6), e.p2 && i % 2 === 1));
          F.sfx('shot'); F.debris(b[0], b[1], 6, EARTH); digGrave(e, F);
        }
        if (fin) go(e, F, 'idle', e.p2 ? 22 : 32);
        break;
      // ---- over a grave
      case 'hopCrouch':
        if (fin) { const q = e.pit, land = q ? (e.face > 0 ? q.x1 + 22 : q.x0 - 22) : e.x + e.face * 80; e.pit = null; go(e, F, 'hopAir'); F.jump(e, 3.8, (land - e.x) / 30.4); e.dropT = F.G.tick + 60; F.sfx('jump'); earth(F, e.x, e.y, 4); }
        break;
      case 'hopAir': if (e.ground && e.k > 6) { go(e, F, 'hopLand'); F.sfx('thud'); F.shake(6); earth(F, e.x - 14, e.y, 5, true); earth(F, e.x + 14, e.y, 5); } break;
      case 'hopLand': if (fr === 0) F.strike(e, [-22, -34, 48, 34], Math.round(atk * 0.8)); if (fin) go(e, F, 'idle', e.p2 ? 8 : 16); break;
      // ---- half his life: the howl and the bell
      case 'roar': if (first && fr === 1) { F.sfx('groan'); F.sfx('rise'); F.shake(7); F.freeze(4); } if (fin) go(e, F, 'toll'); break;
      case 'toll': {
        const an = F.an(e);
        if (first && an && an.ring && an.ring.includes(fr)) { e.lit = true; F.cue('toll'); F.sfx('candle'); F.shake(3); for (let i = 0; i < 3; i++) earth(F, F.clamp(p.x + F.rnd(-160, 160), LO, HI), e.gy, 2); }
        if (fin) { e.p2 = true; e.wantP2 = false; e.addCd = 30; e.diveCd = 50; go(e, F, 'idle', 16); }
        break;
      }
      // ---- the dive
      case 'sink': if (first && fr === 2) { F.sfx('rise'); earth(F, e.x, e.y, 8, true); e.hang = true; } if (fin) { go(e, F, 'under'); e.box = [e.x, -999, 1, 1]; } break;
      case 'under': {
        e.box = [e.x, -999, 1, 1]; e.y = e.gy; const d = p.x - e.x, nx = F.clamp(e.x + Math.sign(d) * Math.min(Math.abs(d), 1.7), LO, HI);
        if (Math.abs(d) > 1) e.face = Math.sign(d); e.x = nx;
        if (e.k % 9 === 0) { F.spawnFx('dust', e.x - e.face * 12, e.y, { front: true }); F.sfx('step'); }
        // a blow that meets the hump as it runs beats him up out of the earth
        const ab = F.atkBox(), under = pitAt(e, e.x, 6);
        if (ab && !under && e.k > 8 && F.overlap(ab, [e.x - 24, e.gy - 30, 48, 34])) { e.hang = false; go(e, F, 'chokeUp'); F.sfx('deny'); F.sfx('gore'); F.shake(8); F.freeze(6); earth(F, e.x, e.y, 14, true); earth(F, e.x - 18, e.y, 5); earth(F, e.x + 18, e.y, 5); break; }
        if (Math.abs(d) < 3 || e.k > 130 || nx <= LO || nx >= HI) { if (under) e.x = e.x < under.cx ? under.x0 - 20 : under.x1 + 20; go(e, F, 'tremble'); e.anim = 'sink'; F.sfx('rise'); }
        break;
      }
      case 'tremble':
        e.box = [e.x, -999, 1, 1]; F.shake(1);
        if (e.k % 6 === 0) { F.spawnFx('dust', e.x + F.rnd(-16, 16), e.y, { front: true }); F.debris(e.x, e.y - 2, 2, EARTH); }
        if (e.k > 40) { e.hang = false; go(e, F, 'erupt'); F.sfx('gore'); F.shake(7); earth(F, e.x, e.y, 14, true); earth(F, e.x - 18, e.y, 4); earth(F, e.x + 18, e.y, 4); }
        break;
      case 'erupt': {
        const dmg = Math.round(atk * 1.2);
        if (fr <= 1) F.strike(e, [-22, -170, 44, 170], dmg);
        else if (fr === 2) { const h = pt(e, F, 'hand'), t = pt(e, F, 'tip'); if (h && t) strikeW(e, F, segBox(h, t, 6), dmg); }
        if (fin) go(e, F, 'idle', 26);
        break;
      }
      case 'chokeUp': if (fin) go(e, F, 'choke'); break;
      case 'choke':
        if (e.k % 10 === 5) F.debris(e.x + e.face * F.rnd(-10, 24), e.gy - 6, 2, EARTH);
        if (e.k > 96) { go(e, F, 'digOut'); F.sfx('rise'); }
        break;
    }
    if (e.state !== 'under' && e.state !== 'tremble' && e.state !== 'grave') body(e, F);
  },

  hit(e, dmg, a, F) {
    if (GUARD[e.state] || (e.state === 'sink' && F.frame(e) >= 2)) return false;
    if (FLINCH[e.state] && !((e.state === 'idle' || e.state === 'walk') && e.rocked)) { e.fl = 1; e.rocked = true; }   // standing, once between his own blows
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    while (e.pits.length) fillGrave(e, F, e.pits[0]);
    e.hang = false; e.y = e.gy; e.back = null; e.fl = 0; e.pit = null;
    F.anim(e, 'death', true); e.harmless = true; e.lf = -1; F.sfx('groan'); F.shake(8);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    for (const s of slotsOf(F)) if (!s.e) { s.armed = false; s.wait = 0; }
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 1) { F.sfx('thud'); F.shake(4); earth(F, e.x + e.face * 30, e.y, 6, true); }
    if (first && fr === 2) { F.sfx('thud'); F.shake(3); earth(F, e.x - e.face * 10, e.y, 4); }
    if (first && fr === 4) F.sfx('candle');
    if (fr >= 6 && fr <= 8 && first) { F.sfx('rise'); F.shake(4); earth(F, e.x + e.face * F.rnd(-16, 16), e.y, 8, true); }
    if (fr === 9 && e.at % 9 === 0) F.debris(e.x + e.face * F.rnd(-10, 14), e.y - 2, 2, EARTH);
    if (F.done(e)) { earth(F, e.x + e.face * 30, e.y, 10, true); earth(F, e.x, e.y, 8, true); F.sfx('thud'); F.shake(4); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    const gy = sy + ((e.gy ?? e.y) - e.y), gx = sx + (e.gx - e.x), still = (n, x, flip = false, y = gy) => F.drawFrame(ctx, e, n, x, y, flip, null);
    for (const q of e.pits || []) still('pit', sx + (q.cx - e.x), q.flip);
    if (e.asleep || e.state === 'grave') { still('grave', gx); still('spade', gx + e.face * 34, e.face < 0); return; }
    if (e.state === 'under' || e.state === 'tremble') {
      still('grave_open', gx);
      const tr = e.state === 'tremble'; if (!pitAt(e, e.x, 10)) still('furrow_' + (tr ? 2 : (e.t >> 3) & 1), sx + (tr ? ((e.t >> 1) & 1) * 2 - 1 : 0), e.face < 0); return;
    }
    if (e.state !== 'rise') still('grave_open', gx);
    F.drawAnim(ctx, e, sx, sy);
    const w = ptOf(e, F, 'wick'), q = ptOf(e, F, 'eye'), lit = e.p2 || e.lit;
    if (e.state === 'rise') still('grave_open', gx);
    // the candle on his hat; grave light once the bell has rung, and then the eye burns with it
    if (w && sy + w[1] < gy - 1) F.drawFrame(ctx, e, (lit ? 'soul_' : 'flame_') + ((e.t >> 2) % 3), sx + e.face * w[0], sy + w[1], e.face < 0);
    if (lit && !e.dying && q && sy + q[1] < gy - 1) {
      const x = Math.round(sx + e.face * q[0]) - 1, y = Math.round(sy + q[1]) - 1;
      ctx.fillStyle = '#4cb8b0'; ctx.fillRect(x - 1, y, 4, 2); ctx.fillStyle = (e.t >> 2) & 1 ? '#e8fff4' : '#9ae8d4'; ctx.fillRect(x, y, 2, 2);
    }
  },
};

function choose(e, F) {
  const p = F.p, dx = F.dx(e), d = Math.abs(dx), up = p.y < e.gy - 30, r = Math.random();
  e.rocked = false; if (e.wantP2 && !e.p2) { go(e, F, 'roar'); return; }
  // a grave of his own in the way: he hops it when Straker is beyond it (not when he is down in it), if there is road to land on
  const gap = pitAhead(e, 44), land = gap ? (e.face > 0 ? gap.x1 + 22 : gap.x0 - 22) : 0, beyond = gap && (e.face > 0 ? p.x > gap.x1 + 6 : p.x < gap.x0 - 6);
  const canHop = gap && beyond && land > LO && land < HI && !pitAt(e, land, 18);
  let pick;
  if (e.p2 && e.diveCd <= 0 && d > 60 && r < 0.5) pick = 'sink';
  else if (up) pick = d < REACH && r < 0.4 ? 'chopUp' : 'flingDig';
  else if (d < 76) pick = r < 0.6 ? 'sweepUp' : 'chopUp';
  else if (d < REACH + 26) pick = r < 0.64 ? 'chopUp' : 'sweepUp';
  else if (d < 260) pick = r < 0.45 ? 'flingDig' : 'walk';
  else pick = r < 0.3 ? 'flingDig' : 'walk';
  if (pick === 'walk' && gap) pick = canHop ? 'hopCrouch' : 'flingDig';
  if (e.p2 && pick === 'chopUp' && pitAt(e, e.x + e.face * REACH, -1) && r > 0.3) pick = canHop && r > 0.7 ? 'hopCrouch' : 'sweepUp';   // the bell has woken him: he is warier of his own graves
  if (pick === 'sweepUp' && canHop && d > 100 && r > 0.8) pick = 'hopCrouch';
  const L = e.last; if (pick !== 'walk' && pick !== 'hopCrouch' && L.length >= 2 && L[0] === pick && L[1] === pick) pick = pick === 'chopUp' ? 'sweepUp' : pick === 'flingDig' ? (canHop ? 'hopCrouch' : 'chopUp') : 'chopUp';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  if (pick === 'sink') e.diveCd = 380;
  if (pick === 'walk' && ((e.face < 0 && e.x <= LO + 2) || (e.face > 0 && e.x >= HI - 2))) pick = 'flingDig';
  if (pick === 'hopCrouch') e.pit = gap;
  go(e, F, pick);
}
