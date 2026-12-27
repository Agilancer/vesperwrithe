// The Dirge Organ, remade (painted by tools/art/foes/redo/portent7/dirgeorgan.mjs): the chapel organ of the Throne Spire, that got up when there was nobody left to pump it. As it did, it takes a whole hand of keys up over its head and brings it down flat. New:
//   recital  it plays itself: three notes, each told by the pipe that lights and the way it bends to it. The short pipes speak high (duck), the long one low, along the floor (leap). Then there is no wind left in it
//   guard    shut up, doors and all, like the furniture it is: one light blow gets a chord out of it
import { hand, play, set, along } from './_hands.js';
const K = 'dirgeorgan', TREBLE = set(K, 'treble', 4), BASS = set(K, 'bass', 4), TUNES = [['treble', 'bass', 'treble'], ['bass', 'treble', 'bass'], ['treble', 'treble', 'bass'], ['bass', 'bass', 'treble']];
const next = (e, F) => { if (F.done(e)) { const n = e.tune[e.nn++]; if (n) play(e, F, n); else { F.releaseToken(e); play(e, F, 'spent'); } } };
export default hand(K, { peck: 82, gap: 52, lag: [18, 32], move: 'recital', kind: 'ranged', from: 62, to: 210, lap: [420, 620], road: 100, tired: 88, leash: 220 }, {
  ring: 'choir', lands: 'slam', wide: 24,
  recital(e, F) { if (F.frame(e) < 1) { F.face(e); e.tune = TUNES[F.irnd(0, 3)]; e.nn = 0; } next(e, F); },
  treble(e, F) { if (F.frame(e) < 1) F.face(e); next(e, F); }, bass(e, F) { if (F.frame(e) < 1) F.face(e); next(e, F); },
  ev(e, F, v, x) { const low = v === 'bass'; F.shoot(e, { x: x + e.face * 14, y: e.y - (low ? 9 : 47), vx: e.face * 2.9, r: low ? 9 : 8, frames: low ? BASS : TREBLE, dur: 5, life: 80, flip: low && e.face < 0, ghost: low, pierce: true, own: 1, think: low ? along : undefined }); },
}, { turns: { far: ['rush'], near: ['held', 'twice'] } });
