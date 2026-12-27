// The Rime Prior, remade (painted by tools/art/foes/redo/vigil/frostprior.mjs): a tall hood of ice, and a staff with three long icicles for a head. On his post
// as he always was (./_watch.js).
//   vault   down on his heels, and over, and the points of it down on you. gouge: from low before him, up under your chin. verdict: from behind him,
//           low, and up
//   shy     back over his heels, out of the way of you
// and two things of his own:
//   hail    he swings it hard enough that they come off: the middle one at your breast (get down), and then the other two along the flags, one after
//           the other (get up). And then there is nothing on his staff, and he kneels and waits for them to grow
//   guard   he knocks on the flags with it, and there is a hedge of ice between you. It turns a sword; it does not stand up to a hammer
import { watch, play, whole, set, dmgOf } from './_watch.js'; import { drawAngled, nose } from './_soldiery.js';
const SHARD = set('frostprior', 'shard', 16), V = 4.4;
const loose = (e, F, x, y, v) => { x = nose(e, F, x, y); F.shoot(e, { x, y, vx: e.face * v, vy: 0, g: 0, r: 4, set: SHARD, draw: drawAngled, parry: true, life: 120, dmg: dmgOf(e, F, 0.85) }); };
export default watch('frostprior', { drill: { vault: 100, gouge: 86, verdict: 84 }, near: 66, far: 76 }, {
  poise: 0.24,
  start(e, F, d) { if (d < 76 || d > 230) return false; F.face(e); if (!whole(e, F, Math.min(d, 200)) || !play(e, F, 'hail')) return false; e.ncd = F.irnd(360, 540); return true; },
  hail(e, F) { const i = F.frame(e); if (i < 3 || (i > 4 && i < 7)) F.face(e); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  ev(e, F, v, x, y) {
    if (v === 'high') { loose(e, F, x, y, V); F.sfx('swingHeavy'); F.sfx('shot'); return true; } if (v === 'low') { loose(e, F, x, y + 1, V); F.sfx('swingHeavy'); F.sfx('shot'); return true; }
    if (v === 'grow') { if (F.seen(e, 20)) F.sfx('ok'); return true; } if (v === 'crack') { if (F.seen(e, 20)) { F.sfx('knock'); F.spawnFx('spark', x, y); } return true; } return false;
  },
}, { turns: { far: ['rush'], near: ['low'] } });
