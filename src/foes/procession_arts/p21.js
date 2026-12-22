// The Carrion Falconer (Black Procession 21, on Gallows Hill): what the pair of them do beside the roster's bolt, release
// and knife. The bird does the thinking; he is what it does it with.
//   drop     the Long Drop. It takes him up by the yoke, carries him over the ground its eye is on (a ring of light about
//            your feet), and lets him go on the end of the rope. You see him hang there kicking first: step out of the ring.
//            Then he lies where he fell, and every blow bites half as deep again, until it has dragged him off by the neck.
//            It lets him fall on level ground only: never into a bank, never out over an edge
//   mantle   the guard. Struck from the front the wings clap to before him and nothing lands; then the nose of the
//            crossbow comes out between the quills, and looses. Jump the bolt or slide under it, or get behind him, or pierce
//            it: afterwards the wings hang open to the ground, the two of them spent, and every blow bites deeper.
// The bird comes home in the time it always did (24 ticks from the end of its flight), and lands on him while he goes about
// whatever he is doing: it costs him nothing. While it is away he has no guard and nobody to tell him what to do; if he
// dies then, it does not come home.
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const HEMP = ['#402531', '#644040', '#8b644d', '#b38f5f', '#d7b87d'], JESS = ['#3e1f32', '#3e1f32', '#60343c', '#895243', '#b37d4d'];
const DOWN = ['#4a3e4a', '#726458', '#9c8c74', '#c6b896'], SOOT = ['#1f1c36', '#3d2c3d', '#726458', '#9c8c74'];
const WING = ['bird0', 'bird1', 'bird2', 'bird3'], NOBODY = -200;             // (a radius that touches no one)
const HOME = 24, LAND = 12;                                                  // from the end of its flight till he has it on his back; the last of that, landing
const free = (e) => e.action === 'idle' || e.action === 'march';
const feathers = (e, F, x, y, n, C = DOWN) => F.debris(x, y, n, C);
// the end of the rope hangs loose while nobody holds it (from and to these ticks of a clip it is painted instead)
const loose = (e) => (e.anim === 'release' ? (e.at >= 11 && e.at < 29) || e.at >= 37 : e.changed && !(e.anim === 'death2' && e.at >= 12));
// level floor under all of him, from where his feet will lie to the nose of the bow, at every step of the way there: how far
// along d (at most `want`) he can be let fall. null: nowhere
const level = (e, F, k, x) => F.floorAt(x, e.y - 2, e.y + 3) === e.y && !F.wallAt(x, e.y, 5, 44);
function spot(e, F, k, d, want) {
  let far = 0; while (far <= want + 31 && level(e, F, k, e.x + d * far)) far += 4;
  let back = 0; while (back <= 44 && level(e, F, k, e.x - d * back)) back += 4;
  const u = Math.min(want, far - 35); return u < 0 || u < 44 - back ? null : u;
}

// off his back: out, round upon you once, and home (its way, its speed and its bite are the old bird's to the pixel)
function fly(e, F, x, y, X) {
  const d = Math.sign(F.p.x - e.x) || e.face;
  X.change(e, F, true); e.returnAt = e.t + 118;
  X.shoot(e, F, x, y, d * 3.2, -1.3, { r: 8, life: 112, ghost: true, frames: WING,
    think(s) {
      if (e.dead || e.dying) { away(s, F); return; }
      if (s.t === 21) { const [vx, vy] = F.leadAim(s.x, s.y, 3.7, 0.25, 24); s.vx = vx; s.vy = vy; F.sfx('squeal'); }
      if (s.t > 51) { const dx = e.x - s.x, dy = e.y - 60 - s.y, n = Math.hypot(dx, dy) || 1; s.vx = (dx * 4.4) / n; s.vy = (dy * 4.4) / n; if (n < 6) s.dead = true; }
      s.frames = s.t < 18 || s.t > 24 ? WING : [s.t < 21 ? 'bank0' : 'bank1']; s.flip = s.vx < 0;      // it comes round over one wing, and looks at you
    },
    onEnd(s) { if (e.dead || e.dying) return; e.returnAt = e.t + HOME; home(e, F, s.x, s.y, !!(F.p.atk && F.p.atk.parried), X); } });
}
// home to him, harmless now, by the tick he has always had it back; and over his head for as long as he is too busy to take it
function home(e, F, x, y, struck, X) {
  if (struck) { feathers(e, F, x, y, 8, SOOT); F.sfx('squeal'); }
  X.shoot(e, F, x, y, 0, 0, { r: NOBODY, dmg: 0, ghost: true, parry: false, pierce: true, life: 900, dur: 4, frames: struck ? ['fall0', 'fall1'] : WING, flip: e.x < x,
    think(s) {
      if (e.dead || e.dying) { away(s, F); return; }
      if (!e.changed) { s.dead = true; return; }
      const left = e.returnAt - e.t;
      if (struck && s.t < 9) { s.vx = Math.sign(s.x - F.p.x) * 1.4; s.vy = -1.6 + s.t * 0.36; return; }
      if (left > LAND) {                                                       // to the place over his shoulders where it will put its feet down
        const m = left - LAND, to = Math.sign(e.x - s.x) || 1; if (Math.abs(e.x - s.x) > 26) s.flip = to < 0; const w = s.flip ? -1 : 1;
        if (m <= 2 && s.flip !== e.face < 0) s.over ??= [s.x - w * 27, s.y + 6];   // it has its back to you: over on one wing for two ticks, not round in one
        if (s.over) { const b = s.over; b[0] += (e.x - e.face * 7 - b[0]) / m; b[1] += (e.y - 65 - b[1]) / m; s.frames = ['bank1']; s.flip = e.face < 0; s.x = b[0] + e.face * 6; s.y = b[1]; s.vx = s.vy = 0; return; }
        s.frames = WING; s.vx = (e.x - e.face * 7 + w * 26 - s.x) / m; s.vy = (e.y - 71 - s.y) / m; return;
      }
      s.vx = s.vy = 0;
      if (left <= 0 || !(free(e) || e.action === 'release')) { s.frames = WING; s.flip = e.face < 0; s.x = e.x + e.face * 20; s.y = e.y - 74 + Math.sin(s.t * 0.2) * 3; return; }   // he is in the middle of something: it waits
      const i = Math.min(3, Math.floor((LAND - left) / 3)); s.frames = ['land' + i]; s.flip = e.face < 0; s.x = e.x; s.y = e.y - 40;
      if (left === 6) { F.sfx('thud'); feathers(e, F, e.x, e.y - 50, 4); }
    } });
}
// he is dead: it has no more use for him
function away(s, F) {
  if (!s.gone) { s.gone = 1; s.r = NOBODY; s.parry = false; s.pierce = true; s.life = s.t + 400; s.frames = WING; s.dur = 4; s.to = Math.sign(s.x - F.p.x) || 1; F.sfx('squeal'); }
  s.vx += (s.to * 3 - s.vx) * 0.05; s.vy += (-2.2 - s.vy) * 0.05; s.flip = s.vx < 0;
}

// what is heard and felt on a key (once, as it comes)
function beat(e, F, j) {
  const a = e.action, dust = (dx) => F.spawnFx('dust', e.x + e.face * dx, e.y - 1);
  if (a === 'bolt') { if (j === 1) F.sfx('creak'); if (j === 6 && !e.changed) F.sfx('shot'); if (j === 9) dust(-14); }
  else if (a === 'release') { if (j === 3) F.sfx('hiss'); if (j === 6) { F.sfx('squeal'); F.shake(2); feathers(e, F, e.x, e.y - 52, 5); dust(-8); dust(12); } }
  else if (a === 'knife') { if (j === 1) F.sfx('creak'); if (j === 5 && !e.changed) F.sfx('squeal'); if (j === 7) { dust(16); F.shake(2); } }
  else if (a === 'mantle') { if (j === 1) F.sfx('swing'); if (j === 4) F.sfx('creak'); if (j === 6) { F.sfx('shot'); F.shake(2); feathers(e, F, e.x + e.face * 16, e.y - 46, 5); } if (j === 9) F.sfx('groan'); }
  else if (a === 'drop') {
    if (j === 1 || j === 3 || j === 7) F.sfx('swing'); if (j === 2) { F.sfx('creak'); dust(-10); dust(12); } if (j === 9) F.sfx('squeal');
    if (j === 12) { F.sfx('slam'); F.shake(5); dust(-16); dust(4); dust(22); F.debris(e.x + e.face * 6, e.y - 4, 8, DOWN); } if (j === 14) F.sfx('groan'); if (j === 15) { F.sfx('swing'); dust(20); } if (j === 16) { F.sfx('creak'); dust(8); } if (j === 17) dust(10); if (j === 19) { F.sfx('thud'); dust(0); }
  }
  else if (a === 'dodge') { if (j === 1) { F.sfx('swing'); if (!e.changed) feathers(e, F, e.x, e.y - 56, 2); } if (j === 5) dust(8); }
}
const spent = (e, j) => (e.action === 'drop' && j >= 13 && j <= 17) || (e.action === 'mantle' && j >= 9 && j <= 12);

export default {
  n: 21,
  range: { drop: 150 },
  stats: { bits: SOOT },
  cloth: [
    { at: 'rope', when: loose, layer: 'front', w: [2, 2, 2, 2, 2, 2, 2, 2, 3], seg: 3, ramp: HEMP, g: 0.26, drag: 0.86 },
    { at: 'jA', layer: 'front', w: [2, 2, 2, 1], seg: 3, ramp: JESS, g: 0.24, drag: 0.84 },
    { at: 'jB', w: [2, 2, 2, 1], seg: 3, ramp: JESS, g: 0.24, drag: 0.84 },
  ],
  init(e) { e.wardAt = e.t + 60; e.dropAt = e.t + 150; e.beatAt = ''; e.dropX = null; e.markT = 0; e.hush = 0; },
  // it takes him up when you stand off where the drop will reach, and there is level floor to let him fall on there
  pick(e, F, k, aim, adx, dy) {
    if (e.changed || e.t < e.dropAt || adx < 50 || adx > 140 || dy > 18) return aim;
    const want = Math.min(adx, 104), u = spot(e, F, k, Math.sign(F.p.x - e.x) || e.face, want); return u == null || u < want - 14 ? aim : 'drop';
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'release') { fly(e, F, x, y, X); return true; }
    if (aim === 'mantle') { X.shoot(e, F, x, y, e.face * 4.2, 0); return true; }
    return aim === 'drop';
  },
  hit(e, dmg, a, F, X) {
    const j = F.frame(e), sharp = a && (a.pierce || a.quiet || a.echo), front = (F.p.x - e.x) * e.face >= -4;
    if (e.action === 'mantle' && j < 6 && front && !sharp) { ruffle(e, F); e.hush = 1; return false; }
    if (dmg > 0 && spent(e, j)) { e.hp -= Math.ceil(dmg * 0.5); return; }                      // down, and nobody has him up yet: it bites deeper
    if (dmg > 0 && dmg < e.hp && free(e) && !e.changed && front && !sharp && e.t >= e.wardAt) {
      e.wardAt = e.t + 420; F.face(e); X.act(e, F, 'mantle'); ruffle(e, F); e.hush = 1; return false;
    }
  },
  tick(e, F, k, X) {
    if (e.hush) { e.hush = 0; e.turnT = 0; }                       // a blow the wings have taken: no white flash, so they are seen going up
    const j = F.frame(e), key = e.anim + j;
    if (key !== e.beatAt) { e.beatAt = key; beat(e, F, j); }
    // with the guard to hand it does not haul him out of the way of the blow it means to take
    if (free(e) && !e.changed && F.p.atk && e.t >= e.wardAt && Math.abs(F.dx(e)) < 92 && (F.p.x - e.x) * e.face > -4) e.evade = Math.max(e.evade || 0, 20);
    if (e.action === 'drop') {
      const an = F.an(e), upTo = (n) => { let s = 0; for (let i = 0; i < n; i++) s += an.dur[i]; return s; }, dx = F.p.x - e.x;
      if (j < 5) { F.face(e); e.dropX = null; }
      else if (e.dropX == null) {
        const to = F.clamp(dx + F.clamp(F.p.vx * 8, -26, 26), -104, 104), d = Math.sign(to) || e.face;
        e.dropAt = e.t + 460; e.dropX = Math.round(e.x + d * (spot(e, F, k, d, Math.abs(to)) ?? 0)); e.markT = 0;
      } else if (j < 12) {
        e.markT++; if (j >= 6 && j <= 10) { const m = F.clamp((e.dropX - e.x) / Math.max(1, upTo(11) - e.at), -5.4, 5.4); if (Math.abs(m) > 0.2) X.advance(e, F, m); }
      } else if (j >= 15 && j <= 18 && Math.abs(dx) < 48) {        // it drags him off by the neck, to where it can fly him at you again
        const m = F.clamp((48 - Math.abs(dx)) / Math.max(1, upTo(19) - e.at), 0, 2.6); if (m > 0.2) X.advance(e, F, -m * (Math.abs(dx) < 3 ? e.face : Math.sign(dx)));
      }
    } else e.dropX = null;
  },
  // the light of its eye on the ground where he will come down, over your boots: it draws in, waits, and goes white
  over(ctx, e, x, y, F) {
    if (e.action !== 'drop' || e.dropX == null || e.dying) return; const j = F.frame(e); if (j < 5 || j > 11) return;
    const t = e.markT, n = t < 3 ? 0 : t < 6 ? 1 : t < 9 ? 2 : j >= 10 ? 5 : (t >> 2) % 2 ? 4 : 3;
    F.drawFrame(ctx, e, 'mark' + n, x + e.dropX - e.x, y + 1, false, null);
  },
};
function ruffle(e, F) { const x = e.x + e.face * 24, y = e.y - 44; F.sfx('knock'); F.sfx('swing'); F.shake(1); F.spawnFx('burst', x, y, { flip: e.face > 0 }); feathers(e, F, x, y, 7); }
