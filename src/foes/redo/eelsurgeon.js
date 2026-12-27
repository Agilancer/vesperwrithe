// The Eel Surgeon, remade (painted by tools/art/foes/redo/portent6/eelsurgeon.mjs). As he did, he walks up, takes the knife back over his shoulder, and brings it down. New:
//   wring   he takes the knife in his teeth and wrings his apron out on the floor, and it runs a long way; and he lifts the knife, and what he is made of goes up it; and he puts it in the wet. Be in the air when he does,
//           or off the wet, or behind him. He is standing in it himself
//   guard   the flat of the knife before his face: one light blow rings on it
import { wader, rest, play } from './_waders.js';
import { strike } from './_stalks.js';
// a whole level floor as far as the wet runs, and no wall in it
const wet = (e, F) => { for (const k of [26, 52, 78, 100]) { const x = e.x + Math.sign(F.dx(e) || 1) * k, f = F.floorAt(x, e.y - 8, e.y + 8); if (f === null || Math.abs(f - e.y) > 2 || F.solid(x, e.y - 12)) return false; } return true; };
const base = wader('eelsurgeon', { peck: 64, gap: 40, lag: [42, 69], move: 'wring', from: 24, to: 98, lap: [360, 540] }, {
  wide: 16, fell: 'groan', ring: 'clang', lands: 'thud',
  each(e, F) { e.liveCycle = true; e.harmless = /^(spent|wring|live)$/.test(e.state); if (e.ncd <= 0 && (e.t & 7) === 0 && (e.state === 'idle' || e.state === 'walk') && !wet(e, F)) e.ncd = 24; },
  wring(e, F) { if (e.tm < 16) F.face(e); if (F.done(e)) strike(e, F, 'live'); },
  live(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 78) rest(e, F, F.irnd(16, 34)); },
});
export default base;
