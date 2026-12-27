// King Bolete, remade (painted by tools/art/foes/redo/portent2/kingbolete.mjs). As he did, he bites at a man in reach of him, and shakes a ball of spores over at one who is not, that lies where it fell a while: keep off it. New:
//   slam     he goes up to his whole height, crown and all, and brings his cap down flat, like a lid on a pot; and the spores run out from under it along the floor, both ways. Step back out from under, and jump them. The cap
//            has stuck to the floor then, and he pulls
//   guard    the cap pulled down over his face: one light blow is wasted on a toadstool
import { stalk, strike, play, rest, begin, set, turning, DMG } from './_stalks.js';
const SPORE = set('kingbolete', 'spore', 18), CLOUD = set('kingbolete', 'cloud', 3), ROLL = set('kingbolete', 'roll', 3), LIES = 76;
export default stalk('kingbolete', { toss(e, F, x, y) {
  turning(F.mortar(e, { x, y, r: 4, dur: 4, parry: true, dmg: DMG(e, F), frames: SPORE, time: 58, life: 200, w: 34, ghost: true, think(s, FF) {
    if (s.lies) { s.frames = [CLOUD[s.lies > 48 ? 0 : s.lies > 20 ? 1 : 2]]; if (--s.lies <= 0) s.dead = true; return; }
    if (s.vy > 0) { const f = FF.floorAt(s.x, s.y - 6, s.y + s.vy + 6); if (f !== null) { s.y = f - 8; s.vx = s.vy = s.g = 0; s.lies = LIES; s.r = 9; s.parry = false; FF.sfx('hiss'); } }
  } }), SPORE, 2);
} }, {
  ring: 'knock', wide: 22, steady: (e) => e.state === 'slam',
  start: (e, F, d) => d < 108 && begin(e, F, 'rear', 'melee', 190, F.irnd(380, 560)),
  ev(e, F, v, x) {
    if (v !== 'rolls') return; F.shake(3); for (const s of [-1, 1]) { F.spawnFx('dust', x + s * 26, e.y); F.shoot(e, { x: x + s * 24, y: e.y - 8, vx: s * 2.5, vy: 0, r: 5, life: 34, dmg: DMG(e, F), frames: ROLL, dur: 4, flip: s < 0, own: true }); }
  },
  rear(e, F) { if (e.tm < 30) F.face(e); if (F.done(e)) strike(e, F, 'slam'); },
  slam(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'tug', 'stuck'); } },
  stuck(e, F) { if (e.tm > 104) play(e, F, 'loose'); },
  loose(e, F) { if (F.done(e)) rest(e, F, F.irnd(16, 34)); },
});
