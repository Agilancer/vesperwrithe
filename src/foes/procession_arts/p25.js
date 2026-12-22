// The Red Seamstress (Black Procession 25, the Chain Market): what she does with the roster's needle, stitch and mend,
// and the two things that are her own. A pure module: nothing is imported; every hook is handed F and X.
//   needle   (the roster's) coiled low with the needle drawn back past the hoop: the thrust, and a pin off its point
//   stitch   (the roster's) drawn up tall, the thread hauled taut, the halo's needles standing out: the cut comes down
//            and the ground he stood on is sewn (a rune first: step off it, or be in the air)
//   mend     (the roster's) bent double over her own torn side: whoever is hurt nearest her is sewn up, or she is.
//            She cannot see him while she sews
//   reel     her attack: the long needle in a sling of thread, held at the shoulder like an arrow, then let go a little
//            downward. Jump it, or strike it out of the air and she reels; if it misses, it stands in the floor and her
//            hands are empty until it is home. Through him, the clip `haul` follows: he is held in his flinch and brought
//            in hand over hand to 58 px, and there it lets him go and she has the needle to get back (his dash, if he
//            throws it, tears him loose sooner)
//   ward     her defence: struck at, she hauls the hoop round before her, and the face in it takes the blow and winces.
//            It turns what comes from the front, and puts him back to arm's length as it comes round; the third blow
//            breaks it. Go over her, or wait: it is slow going back
// The face in the hoop: its one finished eye finds him before she turns to him (the clip `turn`: the hoop goes round
// edge-on, and she is about on the second key). A mending sews the other half of it
// farther on; every hurt undoes a little (only to look at: nothing in the fight reads it).
const THREAD = ['#480a1c', '#981020', '#d42a2a', '#d42a2a', '#ff7a6a'], SASH = ['#480a1c', '#76122a', '#a41f30', '#cc3c3c', '#ec7058'], WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'];
const INK = '#140d1f', RED = '#d42a2a', DRK = '#981020', ROSE = '#ff7a6a', PALE = '#fffbe8';
const toKey = (e, F, j) => { const d = F.an(e).dur; e.at = 0; for (let i = 0; i < j; i++) e.at += d[i]; };
const HOME = 58, ARM = 62;   // how near she hauls him; how far off the hoop holds him
const free = (e) => e.action === 'idle' || e.action === 'march';
const PIN = { flat: ['shot0', 'shot1', 'shot2'], down: ['pind0', 'pind1', 'pind2'], up: ['pinu0', 'pinu1', 'pinu2'] };

// ---------------------------------------------------------------- the face, laid over the hoop as the game goes on
// the white of the finished eye, row by row [y, from, to], and the iris in it [y, from, to, colour] (px of the painted face)
const WHITE = [[6, 11, 18], [7, 10, 20], [8, 10, 19], [9, 12, 17]], IRIS = [[6, 13, 16, RED], [7, 12, 17, RED], [8, 12, 17, RED], [9, 13, 16, RED], [7, 14, 15, INK], [8, 14, 15, INK], [7, 16, 16, PALE]];
// what the needle has still to do, and does: the brow, the lid, the second eye, the other half of the mouth
const WORK = [
  [[2, 1, 2, DRK], [1, 2, 6, RED], [2, 7, 7, DRK]],
  [[4, 2, 6, INK], [5, 1, 1, INK], [5, 7, 7, INK], [6, 0, 0, INK], [6, 8, 8, INK], [7, 1, 1, INK], [7, 7, 7, INK], [8, 2, 6, INK]],
  [[5, 2, 6, DRK], [6, 1, 7, PALE], [7, 2, 6, PALE], [6, 3, 5, RED], [7, 3, 5, RED], [6, 4, 4, INK]],
  [[19, 4, 8, DRK], [20, 2, 8, RED], [21, 1, 7, INK], [22, 2, 7, RED], [22, 4, 5, ROSE], [23, 4, 8, DRK]],
];
// one run of the face's pixels on the screen: the hoop's middle, its tilt (leaned by whole rows and columns, as the
// painter does it), which way she faces, and whether the hoop is turned about
function stitchOn(ctx, e, X, Y, tilt, flip, y, a, b, colour) {
  const kk = Math.tan((tilt * Math.PI) / 180), ly = y - 15, sh = Math.round(ly * kk); ctx.fillStyle = colour;
  for (let x = a; x <= b; x++) { let lx = x - 11 + sh; const v = ly - Math.round(lx * kk); if (flip) lx = -lx; ctx.fillRect(X + (e.face > 0 ? lx : -lx - 1), Y + v, 1, 1); }
}
// a thread on the screen, a -> b, hanging `sag` px
function thread(ctx, a, b, sag) {
  const n = Math.max(2, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]) + sag * 2)));
  for (let i = 0; i <= n; i++) { const t = i / n; ctx.fillStyle = (i >> 2) % 4 === 3 ? DRK : RED; ctx.fillRect(Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * sag), 1, 1); }
}
const LEN = [56, 14];   // from the long needle's point back to its eye

// the man on the needle: held in his flinch, on his feet, till she has him in (or he is fast against something, or he
// throws himself out of it); drawn a long step with each heave of her hands (keys 1, 2, 4, 5), hardly at all between
function haul(e, F, h) {
  const p = F.p, d = e.x - p.x, s = Math.sign(d) || 1, j = F.frame(e), torn = p.dashBuf > 0;
  h.fast = h.was != null && Math.abs(p.x - h.was) < 0.3 ? (h.fast || 0) + 1 : 0; h.was = p.x;
  if (e.action !== 'haul' || p.dead || torn || Math.abs(d) <= HOME || h.fast > 9 || --h.t <= 0) {
    e.hook = null; e.back = { x: p.x - s * 6, y: p.y - 30, d: -s, t: 4 };
    if (!p.dead && p.state === 'flinch') { p.vx = 0; if (torn) { p.state = 'idle'; p.hurtT = 0; } else p.hurtT = Math.min(p.hurtT, 9); }
    if (torn) { F.debris(p.x, p.y - 30, 6, ['#d42a2a', '#981020', '#d42a2a']); F.sfx('swing'); }
    if (e.action === 'haul') toKey(e, F, 6); return;
  }
  if (p.state !== 'flinch') { p.state = 'flinch'; p.anim = 'flinch'; p.at = 0; if (p.vy < 0) p.vy = 0; const f = F.floorAt(p.x, p.y - 4, p.y + 8); if (f != null) { p.y = f; p.vy = 0; p.onGround = true; } }
  p.hurtT = 4; p.vx = s * Math.min(j % 3 ? 6 : 1.2, Math.max(1, Math.abs(d) - HOME)); p.at = h.key !== j && j % 3 === 1 ? 0 : Math.min(p.at, 5);   // doubled over the needle all the way, jerked afresh by every heave
  if (j > 5) toKey(e, F, 0);
  if (h.key !== j) { h.key = j; if (j % 3 === 1) F.sfx('chainrun'); if (j % 3 && p.onGround) F.spawnFx('dust', p.x, p.y - 1); }
}
// the hoop as it comes round: gently back with him, to arm's length; never into a wall, nor off his footing
function hold(e, F) {
  const p = F.p, j = F.frame(e), dx = p.x - e.x, off = Math.abs(dx); if (j < 1 || j > 6 || p.dead || off >= ARM || Math.sign(dx) !== e.face || Math.abs(p.y - e.y) > 40) return;
  const nx = p.x + e.face * Math.min(3, ARM - off); if (F.wallAt(nx, p.y, 7, 40) || (p.onGround && F.floorAt(nx, p.y - 10, p.y + 10) == null)) return;
  p.x = nx;
}

export default {
  n: 25,
  drill: ['reel'],
  ranged: ['reel'],
  range: { reel: 176 },
  stats: { bits: ['#a41f30', '#7a234d', '#d42a2a', '#c6a483', '#fffbe8'] },
  cloth: [
    // the hoop's two unsewn laces, the sash that ties the dead man's arms, and the thread's end at the needle's eye
    { at: 'thA', w: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], seg: 3, ramp: THREAD, g: 0.15 },
    { at: 'thB', w: [1, 1, 1, 1, 1, 1], seg: 3, ramp: THREAD, g: 0.15 },
    { at: 'sash', w: [4, 4, 4, 4, 3, 3, 3, 2], seg: 4, ramp: SASH, g: 0.2, behind: -9, fork: true },
    { at: 'sash', w: [3, 3, 3, 3, 2, 2], seg: 4, ramp: WINE, g: 0.17, behind: -12 },
    { at: 'eye', w: [1, 1, 1, 1, 1, 1, 1], seg: 3, ramp: THREAD, layer: 'front', g: 0.16, when: (e) => !e.harp && !e.back && !e.hook && !e.dying },
  ],
  init(e) { e.sewn = 0; e.wardAt = e.t + 60; e.reelAt = e.t + 90; },
  die(e) { e.sew = e.hook = e.back = e.tie = null; if (e.harp) { e.harp.dead = true; e.harp = null; } },
  pick(e, F, k, aim, adx) {
    if (aim === 'reel' && (adx < 62 || e.harp || e.t < (e.reelAt || 0))) return 'needle';
    if (aim === 'stitch' && e.sew) return 'needle';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    const p = F.p;
    if (aim === 'needle') {
      const [vx, vy] = F.leadAim(x, y, 4.2, 0.2, 28), sl = vy / (Math.abs(vx) || 1); F.sfx('shot'); F.shake(2);
      X.shoot(e, F, x, y, vx, vy, { frames: sl > 0.26 ? PIN.down : sl < -0.26 ? PIN.up : PIN.flat }); return true;
    }
    if (aim === 'stitch') { e.sew = { x: (e.marks || [p.x])[0], y: e.y, age: 0, spent: false }; F.sfx('chainrun'); F.shake(3); F.spawnFx('dust', e.sew.x, e.y - 1); return true; }
    if (aim === 'mend') {
      const friend = F.G.enemies.find((o) => o !== e && !o.boss && o.hp < o.hpMax && o.hp > 0 && Math.abs(o.x - e.x) < 180), who = friend || e, n = Math.min(who.hpMax - who.hp, Math.ceil(who.hpMax * 0.13));
      if (n > 0) { who.hp += n; F.number(who.x, who.y - 49, '+' + n, '#90d4be'); F.sfx('glint'); e.sewn = Math.min(4, (e.sewn || 0) + 1); if (friend) e.tie = { o: friend, t: 24 }; return true; }
      const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28), sl = vy / (Math.abs(vx) || 1); X.shoot(e, F, x, y, vx, vy, { frames: sl > 0.26 ? PIN.down : sl < -0.26 ? PIN.up : PIN.flat }); return true;   // nobody to sew: the pin instead
    }
    if (aim === 'reel') {
      const d = e.face; let hp = F.G.save.hp; e.reelAt = e.t + 330; F.sfx('swingHeavy'); F.shake(3);
      e.harp = X.shoot(e, F, x, y, d * 5, 1.25, { r: 6, frames: ['harp0'], life: 90, stick: 24, flip: d < 0,
        think(s) { if (e.dead || e.dying) { s.dead = s.lost = true; return; } hp = F.G.save.hp; if (s.t > 37) s.dead = true; if (s.stuck === 24) { F.sfx('knock'); F.spawnFx('dust', s.x, s.y); } },
        onEnd(s) {
          e.harp = null; if (s.lost || e.dead || e.dying) return;
          if (F.G.save.hp < hp) { e.hook = { t: 90 }; X.act(e, F, 'haul'); F.sfx('chainrun'); return; }                                      // through him
          if (!s.stuck && s.t <= 37 && p.atk && p.atk.parried) { F.debris(s.x, s.y, 7, ['#d42a2a', '#981020', '#b2cadf']); X.act(e, F, 'hurt'); e.wardAt = e.t + 150; return; }   // struck aside: it drags her off her feet
          e.back = { x: s.x, y: s.y, d, t: 0 };
        } });
      return true;
    }
    return false;
  },
  hit(e, dmg, a, F, X) {
    const p = F.p;
    if (e.action === 'ward' && !(a && a.pierce) && Math.sign(p.x - e.x) === e.face) {
      const j = F.frame(e);
      if (j >= 1 && j <= 6) {   // on the skins
        e.wince = 22; e.sewn = Math.max(0, (e.sewn || 0) - 1); e.turns = (e.turns || 0) + 1; F.debris(e.x + e.face * 30, e.y - 44, 4, ['#d42a2a', '#c6a483', '#981020']); F.sfx('knock');
        if (e.turns >= 3) { e.turns = 0; e.wardAt = e.t + 420; X.act(e, F, 'hurt'); F.shake(3); }
        return false;
      }
    }
    if (dmg > 0 && e.action === 'turn') e.action = 'idle';   // caught half about: she reels as ever
    if (dmg > 0 && e.t > (e.undoAt || 0)) { e.undoAt = e.t + 50; e.sewn = Math.max(0, (e.sewn || 0) - 1); }
  },
  tick(e, F, k, X) {
    const p = F.p, dx = p.x - e.x, adx = Math.abs(dx), z = e.sew, h = e.hook;
    if (e.wince > 0) e.wince--;
    if (e.tie && (--e.tie.t <= 0 || e.tie.o.dead)) e.tie = null;
    // the sewn ground: it holds and bites whoever is on it, once
    if (z) {
      if (++z.age > 96) e.sew = null;
      else if (!z.spent && !p.dead && !(p.inv > 0) && Math.abs(z.x - p.x) <= 24 && Math.abs(p.y - z.y) <= 79 && p.y >= z.y - 18) { z.spent = true; e.pinned = 20; F.hurt(k.atk, e.x); }
    }
    // the needle through him: hand over hand, in he comes
    if (h) haul(e, F, h);
    if (e.back && ++e.back.t > 13) e.back = null;
    if (e.action === 'ward') hold(e, F);
    if (e.action === 'turn') {   // (her own clock goes on: a turn costs her nothing of the wait before her next move)
      if (e.cd > 0) e.cd--; if (!e.about && F.frame(e) >= 1) { e.about = true; e.face = -e.face; F.sfx('creak'); }
      if (!F.done(e)) return true; e.action = 'idle'; X.play(e, F, 'idle');
    }
    if (!free(e)) { e.lookT = 0; return; }
    if (p.dead) return;
    // the eye finds him first; then she goes about
    if (adx > 6 && Math.sign(dx) !== e.face) {
      if (e.action === 'march') { e.action = 'idle'; X.play(e, F, 'idle'); } if (e.cd > 0) e.cd--;
      if ((e.lookT = (e.lookT || 0) + 1) > 8) { e.lookT = 0; e.action = 'turn'; e.about = false; X.play(e, F, 'turn'); }
      return true;
    }
    e.lookT = 0;
    if (p.atk && adx < 86 && Math.abs(F.dy(e)) < 48 && Math.sign(dx) === e.face && e.t >= (e.wardAt || 0) && F.seen(e)) {
      e.wardAt = e.t + 290; e.turns = 0; e.evade = Math.max(e.evade || 0, 80); X.act(e, F, 'ward'); F.sfx('creak'); return true;
    }
  },
  under(ctx, e, x, y, F) {
    const z = e.sew; if (!z || e.outline) return;
    const an = F.an(e), j = F.frame(e), u = Math.round(x + z.x - e.x), v = Math.round(y + z.y - e.y);
    F.drawFrame(ctx, e, 'seam' + (z.spent || z.age > 88 ? 3 : z.age < 4 ? 0 : z.age < 8 ? 1 : 2), u, v, e.face < 0, null);
    const q = e.action === 'stitch' && j < 12 && an && an.cl && an.cl.near && an.cl.near[j];   // the thread, from the last stitch to her hand
    if (q) thread(ctx, [u - e.face * 20, v - 3], [Math.round(x + e.face * q[0]), Math.round(y + q[1])], z.age < 10 ? 0 : 8);
  },
  over(ctx, e, x, y, F) {
    if (e.outline || e.flash) return;
    const an = F.an(e), j = F.frame(e), cl = an && an.cl; if (!cl) return;
    const H = cl.hoop && cl.hoop[j], T = cl.turn && cl.turn[j], p = F.p;
    if (H && T && !e.dying) {
      const X = Math.round(x) + e.face * H[0], Y = Math.round(y) + H[1], put = (q, gx = 0, gy = 0) => stitchOn(ctx, e, X, Y, T[0], T[1], q[0] + gy, q[1] + gx, q[2] + gx, q[3]);
      for (let i = 0; i < (e.sewn || 0); i++) if (!(i === 3 && (e.action === 'reel' || e.action === 'needle') && j > 1 && j < 9)) for (const q of WORK[i]) put(q);
      if (e.wince > 0 && e.action === 'ward') F.drawFrame(ctx, e, 'lid', X, Y, e.face > 0, null);
      else if (cl.look && cl.look[j]) {   // the open eye follows him
        const lx = (p.x - e.x) * e.face - H[0], ly = p.y - 34 - (e.y + H[1]), gx = lx < -4 ? -2 : lx < 34 ? 0 : lx < 90 ? 1 : 2, gy = ly > 34 ? 1 : ly < -30 ? -1 : 0;
        if (gx || gy) { for (const [r, a, b] of WHITE) put([r, a, b, PALE]); for (const [r, a, b, c] of IRIS) { const row = WHITE.find((w) => w[0] === r + gy); if (!row) continue; const A = Math.max(row[1], a + gx), B = Math.min(row[2], b + gx); if (A <= B) stitchOn(ctx, e, X, Y, T[0], T[1], r + gy, A, B, c); } }
      }
    }
    const hand = cl.far && cl.far[j] ? [Math.round(x + e.face * cl.far[j][0]), Math.round(y + cl.far[j][1])] : null;
    if (e.tie && hand) thread(ctx, hand, [Math.round(x + e.tie.o.x - e.x), Math.round(y + e.tie.o.y - e.y - 26)], 5);
    // the long needle out of her hands: flying, standing in the floor, through him, or coming home; and its thread
    const s = e.harp, h = e.hook, b = e.back; if (!hand || !(s || h || b) || (e.action === 'reel' && j > 12) || (e.action === 'haul' && j > 6)) return;
    let d = e.face, px, py, sag = 0;
    if (s) { d = s.vx < 0 ? -1 : 1; px = s.x; py = s.y; sag = s.stuck ? Math.max(0, s.stuck - 6) * 0.7 : 0; }
    else if (h) { d = Math.sign(p.x - e.x) || d; px = p.x + d * 12; py = p.y - 27; }
    else { d = b.d; const t = b.t / 13; px = b.x + (e.x + d * 58 - b.x) * t; py = b.y + (e.y - 44 - b.y) * t - Math.sin(t * Math.PI) * 9; }
    const nx = Math.round(x + px - e.x), ny = Math.round(y + py - e.y);
    if (!s) F.drawFrame(ctx, e, 'harp0', nx, ny, d < 0, null);
    thread(ctx, hand, [nx - d * LEN[0], ny - LEN[1]], sag);
  },
};
