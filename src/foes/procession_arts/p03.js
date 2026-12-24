// The Hanging Legionnaire (Black Procession 3): what he does at run time beside the roster's `pendulum` and `saber`.
// Painted by tools/art/foes/procession/redo/p03.mjs. Form 1 hangs in his harness from the vault and cannot leave his rope:
// he picks his blow by where Straker stands (the chop under him, the stab and the long pendulum pass farther out, the
// gyre that cuts both sides, the thrown noose that hauls a man in from across the room). The first blow that hurts
// him parts the rope: he drops, lands and fights on foot (form 2), where his guard is the parry: a blow from the front
// on a man standing ready is turned on the blade, and the riposte comes straight back. The gyre goes round over a standing
// man's head: it is for one who jumps at him. And one who stays under him, where no blow reaches, hears the rope creak: he
// cuts himself down on to him. Pure module: imports nothing.
const INK = '#140d1f';
const ROPE = ['#1e140e', '#3a2818', '#5c4426', '#806238', '#a8884e'];

const free = (e) => e.action === 'idle' || e.action === 'march';
// how high the vault is over him: the rope is made fast there
function vault(e, F) {
  if (e.rtop != null) return e.rtop;
  const x = e.home ?? e.x; let y = e.y - 104; const lim = e.y - 430;
  while (y > lim && !F.solid(x, y)) y -= 8;
  return (e.rtop = y);
}
// hemp in hard pixels from (x0, y0) down to (x1, y1), screen px: three strands and the twist's dark tick, set by the
// height above his feet (fy) so it carries on from the rope painted in the sprite. tw: the twist run round (the gyre)
function rope(ctx, x0, y0, x1, y1, fy, face, tw, lim) {
  const a = Math.max(-4, Math.round(y0)), b = Math.min(lim + 4, Math.round(y1)); if (b <= a) return;
  const xs = (y) => Math.round(x0 + ((x1 - x0) * (y - y0)) / (y1 - y0 || 1));
  let run = a, rx = xs(a);
  const flush = (to) => { const n = to - run; if (n <= 0) return; ctx.fillStyle = INK; ctx.fillRect(rx - 2, run, 5, n);
    ctx.fillStyle = ROPE[2]; ctx.fillRect(rx - face, run, 1, n); ctx.fillStyle = ROPE[3]; ctx.fillRect(rx, run, 1, n); ctx.fillStyle = ROPE[4]; ctx.fillRect(rx + face, run, 1, n); };
  for (let y = a + 1; y <= b; y++) { const x = y < b ? xs(y) : NaN; if (x !== rx) { flush(y); run = y; rx = x; } }
  ctx.fillStyle = ROPE[1];
  for (let y = a; y < b; y++) { const i = (((fy - y + tw) % 4) + 4) % 4; if (i < 3) ctx.fillRect(xs(y) + (i - 1) * face, y, 1, 1); }
}
// a thin line of cord between two points (the thrown noose's line, taut or sagging)
function line(ctx, x0, y0, x1, y1, sag) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / 2));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag);
    ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, 4, 3); }
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag);
    ctx.fillStyle = i % 3 ? ROPE[3] : ROPE[1]; ctx.fillRect(x, y, 2, 1); }
}
// he lets himself down on him: the same fall as when the rope is cut, but meant
function down(e, F, X) { X.change(e, F, true); e.cutT = e.t; e.cutF = -e.face; e.thud = 0; e.turn = 1; e.stagger = e.t + 60; e.parryCd = 90; e.falls = 1; e.below = 0; X.act(e, F, 'drop2'); F.sfx('creak'); return true; }
const point = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name]; return l ? l[Math.min(F.frame(e), l.length - 1)] : null; };

export default {
  n: 3,
  drill: ['noose', 'gyre', 'riposte'],
  ranged: ['noose'],
  range: { noose: 236, gyre: 62 },
  stats: { weak: ['fire', 'crush'], bits: ['#1e4944', '#3c8d8a', '#a41f30', '#dcbf6c'] },
  // (his cape, his crest and his belt are painted with him, key by key: tools/art/foes/procession/redo/p03.mjs)
  cloth: [
    { at: 'cord', w: [3, 3, 3, 3, 3, 2], seg: 3, ramp: ROPE, alt: ROPE.map((_, i) => ROPE[Math.max(0, i - 2)]), bands: 2, fringe: 2, g: 0.2 },
  ],

  init(e) { e.spin = 0; e.dragT = 0; e.parryCd = 0; e.nooseCd = 20; e.rip = 0; e.below = 0; },

  // the move he makes now. Hanging, he cannot close: the blow is chosen by the range. On foot he works a round.
  pick(e, F, k, aim, adx) {
    const t = e.turn | 0;
    if (!e.changed) {
      if (adx < 62 && F.p.y < e.y - 14) return 'gyre';
      if (adx > 104) return adx > 124 && !(e.nooseCd > 0) ? 'noose' : 'riposte';
      if (adx < 66) return t % 3 === 2 && adx > 47 ? 'riposte' : 'saber';
      return adx > 88 || t % 2 === 0 ? 'pendulum' : 'riposte';
    }
    if (e.rip) return 'riposte';
    if (adx > 150 && !(e.nooseCd > 0)) return 'noose';
    return ['saber', 'pendulum', 'gyre', 'saber', 'riposte'][t % 5];
  },

  // the noose: an open loop on a line. It can be cut out of the air; if it takes him, he is hauled in.
  cast(e, F, k, key, aim, x, y, X) {
    if (aim !== 'noose') return false;
    e.nooseCd = e.changed ? 250 : 130;
    const [vx, vy] = F.leadAim(x, y, 4.4, 0.3, 34);
    X.shoot(e, F, x, y, vx, vy - 0.5, { frames: ['noose0', 'noose1', 'noose2', 'noose3'], dur: 3, r: 7, g: 0.035, life: 64, parry: true, hx: x, hy: y,
      think(s) { s.hp0 = F.G.save.hp; const h = point(e, F, 'hand'); if (h && !e.dying) { s.hx = e.x + e.face * h[0]; s.hy = e.y + h[1]; } },
      onEnd(s) { if (F.G.save.hp < s.hp0 && !F.p.dead && !e.dying) { e.dragT = 34; e.pinned = 16; e.cd = Math.min(e.cd, 8); F.sfx('creak'); F.shake(2); } },
      draw(ctx, s, sx, sy) { line(ctx, sx + (s.hx - s.x), sy + (s.hy - s.y), sx - Math.sign(s.vx) * 8, sy, 5); F.drawFrame(ctx, e, s.frames[Math.floor(s.t / s.dur) % s.frames.length], sx, sy, s.vx < 0, null); } });
    F.sfx('shot');
    return true;
  },

  hit(e, dmg, a, F, X) {
    if (!e.changed) {
      if (!(dmg > 0)) return;
      if (dmg >= e.hp) { e.hung = true; return; }           // he dies on his rope
      X.change(e, F, true); e.cutT = e.t; e.cutF = -e.face; e.thud = 0; e.turn = 1; e.stagger = e.t + 60; e.parryCd = 90;
      X.act(e, F, 'drop2'); F.sfx('creak');
      return;
    }
    const front = (F.p.x - e.x) * e.face > 0, soft = a && (a.quiet || a.echo || a.soft), hard = a && (a.pierce || a.cls === 'crush' || a.cls === 'heavy');
    if (dmg > 0 && !soft && !hard && front && free(e) && !(e.parryCd > 0) && dmg < e.hp) {
      e.parryCd = 170; e.rip = 1; e.stagger = e.t + 40;
      X.act(e, F, 'parry2'); F.sfx('clang'); F.shake(2);
      return false;
    }
  },

  tick(e, F, k, X) {
    const p = F.p;
    if (e.parryCd > 0) e.parryCd--;
    if (e.nooseCd > 0) e.nooseCd--;
    if (e.dragT > 0) {   // the line hauls him in, a step a tick, unless he dashes out of the loop or comes up against a wall
      e.dragT--; const d = Math.sign(e.x - p.x), nx = p.x + d * 2;
      if (p.dead || p.state === 'dash' || Math.abs(e.x - p.x) < 36 || F.wallAt(nx, p.y, 7, 40)) e.dragT = 0; else p.x = nx;
    }
    // a man who stays under him: the rope creaks, a mark on the floor, and down he comes
    if (!e.changed && free(e) && !p.dead && Math.abs(p.x - e.x) < 40 && Math.abs(p.y - e.y) < 40) {
      if (++e.below === 34) { e.state = 'creak'; F.sfx('creak'); F.rune(e.x, e.y, 34, { w: 54 }); F.telegraph(e, 'heavy', 34, { hold: false }); }
      if (e.below > 34) { e.cd = Math.max(e.cd, 2); if (e.below >= 68) return down(e, F, X); }
    } else if (e.below > 34 && !e.changed) { if (++e.below >= 68) return down(e, F, X); e.cd = Math.max(e.cd, 2); } else e.below = 0;
    if (e.anim === 'drop2' && !e.thud && F.frame(e) >= 3) { e.thud = 1; if (e.falls) { e.falls = 0; F.strike(e, [-27, -56, 54, 56]); e.cd = 44; } F.shake(3); F.sfx('thud'); F.spawnFx('dust', e.x, e.y - 1); }
    if (e.rip) { if (e.action === 'riposte') e.rip = 0; else if (free(e)) { e.cd = 0; if (++e.rip > 90) e.rip = 0; } }
    if (!e.changed && e.action === 'gyre') { const j = F.frame(e); e.spin += j < 5 ? 0.34 : j < 9 ? -1.6 : -0.4; }
  },

  landed(e, F) {
    const p = F.p;
    if (e.action === 'gyre') { p.vx = Math.sign(p.x - e.x || e.face) * 4.2; }
    else if (e.action === 'pendulum' && !e.changed) { p.vx = e.face * 3.4; p.vy = -2.6; p.onGround = false; }
  },

  die(e) { if (e.hung) e.changed = false; },

  // the rope: from the vault down to the sprite's own length of it while he hangs; after the cut, what is left of
  // it swings from the vault and comes to rest
  under(ctx, e, x, y, F) {
    const fy = Math.round(y), top = y + (vault(e, F) - e.y), px = Math.round(x + ((e.home ?? e.x) - e.x)), lim = F.G.wh || 360;
    const a = !e.changed && !e.cutT ? point(e, F, 'rope') : null;
    if (a) { rope(ctx, px, top, Math.round(x) + e.face * a[0], fy + a[1], fy, e.face, Math.round(e.spin || 0), lim); return; }
    if (!e.cutT) e.cutT = e.t;
    const t = e.t - e.cutT, sw = Math.sin(t * 0.085) * 26 * Math.exp(-t / 150) * (e.cutF || 1), len = Math.max(40, fy - 118 - top), ex = px + Math.round(sw), ey = top + len - Math.abs(sw) * 0.15;
    rope(ctx, px, top, ex, ey, fy, 1, 0, lim);
    ctx.fillStyle = INK; ctx.fillRect(ex - 2, Math.round(ey), 5, 4); ctx.fillStyle = ROPE[3]; ctx.fillRect(ex - 1, Math.round(ey), 1, 3); ctx.fillRect(ex + 1, Math.round(ey), 1, 2); ctx.fillStyle = ROPE[4]; ctx.fillRect(ex, Math.round(ey), 1, 2);
  },
  // the line of a noose that has taken him: taut from the fist to his chest while it hauls
  over(ctx, e, x, y, F) {
    if (!(e.dragT > 0)) return; const p = F.p, h = point(e, F, 'hand') || [e.changed ? 14 : 12, e.changed ? -50 : -70];
    line(ctx, x + e.face * h[0], y + h[1], x + (p.x - e.x), y + (p.y - e.y) - 36, 1);
  },
};
