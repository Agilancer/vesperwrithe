// The Ossuary Guard, remade (painted by tools/art/foes/redo/soldiery/boneguard.mjs). A man in other men's bones, with a backbone for a spear.
//   attack  couched at his side, held; and run out at your breast
// and two things of his own:
//   lash    the cord in it is let go and the spear comes down in a chain of knuckles; it is dragged back behind him, and laid out
//           level at the height of your breast, farther than the spear ever reached. Duck it, jump it, or be further off. Then it
//           lies there while he draws it in
//   guard   swung at, his breastplate springs open and shuts its ribs in front of him: two light blows, and it is open again
import { soldier, swungAt } from './_soldiery.js';
export default soldier('boneguard', {
  poise: 0.2, cd: [54, 86], own: 'lash', ownCd: [260, 420], guard: [44, 60], gcd: [200, 320],
  raise: (e, F) => swungAt(e, F, 0.45, 86),
  turned(e) { if (e.gn >= 2) e.gu = Math.min(e.gu, e.t + 8); },
  ev(e, F, v, x, y) { if (v !== 'slack' && v !== 'crack' && v !== 'link') return false; if (!F.seen(e, 20)) return true; if (v === 'slack') { F.sfx('rattle'); F.spawnFx('dust', x, y); } else if (v === 'crack') { F.sfx('clank'); F.spawnFx('spark', x, y); } else F.sfx('knock'); return true; },
});
