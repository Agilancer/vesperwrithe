// The Pall Choir, remade (painted by tools/art/foes/redo/wake2/pallchoir.mjs): a pallbearer with the coffin on his back, open, and the choir in it. As he did, he stoops, and the one inside puts two long arms out over his shoulders and stabs down. New:
//   clap    he takes the whole of it off his back, up over his head, and claps it down over the man, mouth under. Step back out of the length of it. Then it is stuck, and they all want out
//   guard   the coffin stood up between them, its back to the blow: one light one knocks on the wood
import { hand } from './_hands.js';
export default hand('pallchoir', { peck: 104, gap: 62, lag: [40, 66], move: 'clap', from: 54, to: 120, lap: [380, 560], tired: 85 }, {
  ring: 'thud', lands: 'slam', wide: 24,
  clap(e, F) { const i = F.frame(e); if (i < 2) F.face(e); if (i === 4 && !e.clp) { e.clp = 1; F.shake(6); for (const x of [34, 66, 100, 124]) F.spawnFx('dust', e.x + e.face * x, e.y); } else if (i < 4) e.clp = 0; if (F.done(e)) { F.releaseToken(e); e.anim = ''; F.anim(e, 'spent', true); e.state = 'spent'; e.fi = -1; e.tm = 0; } },
});
