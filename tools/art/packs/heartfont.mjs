// The Weeping Sun's packs (painter: tools/art/heartfont.mjs; drawn by src/heartfont.js): `heartfont` the castle's with the chapel it
// stands in, `heartfont_city`, `heartfont_woods`, `heartfont_town`, and `bloodglass`, the sun and the signs they share. All
// lazy: a room with a font in it asks for its own land's. `whole` is the font as it stands asleep, all in one (the room editor's).
import { Atlas } from '../px.mjs';
import { eclipse, KEYS, SHRINE, restingSun } from '../weeping_sun.mjs';
import { Img, FONT, APSE, body, guard, sign, apse } from '../heartfont.mjs';
const CX = FONT.W / 2, cut = (atlas, name, I, ox, oy) => { const b = I.bounds(); if (b) atlas.add(name, I.crop(b.x, b.y, b.w, b.h), { ox: ox - b.x, oy: oy - b.y }); };
function land(name, l) { const atlas = new Atlas(1024), B = [0, 1, 2, 3].map((i) => body(l, i)), G = [-1, 1].map((s) => Array.from({ length: FONT.OPEN }, (_, k) => guard(l, k, s)));
  B.forEach((I, i) => cut(atlas, 'body_' + i, I, CX, FONT.H)); G.forEach((L, s) => L.forEach((I, k) => cut(atlas, (s ? 'front_' : 'back_') + k, I, CX, FONT.H)));
  const W = Img.from(B[1]); W.blit(G[0][0], 0, 0); W.blit(restingSun(FONT.LIP[l][0]), CX - SHRINE, FONT.H - FONT.SUN - SHRINE); W.blit(G[1][0], 0, 0); cut(atlas, 'whole', W, CX, FONT.H);
  if (l === 'castle') cut(atlas, 'apse', apse(), APSE.W / 2, APSE.H); return { name, atlas, meta: {} }; }
function glass() {
  const atlas = new Atlas(512);
  for (let k = 0; k < KEYS; k++) atlas.add('sun_' + k, eclipse(k), { ox: SHRINE, oy: SHRINE });
  for (let n = 0; n < 9; n++) for (let l = 0; l < 3; l++) atlas.add('sign_' + n + '_' + l, sign(n, l), { ox: 1, oy: 1 });
  return { name: 'bloodglass', atlas, meta: {} };
}
export function bakePack({ filter = '' } = {}) { const want = (n) => !filter || n.includes(filter) || 'heartfont.mjs'.includes(filter);
  return [['heartfont', () => land('heartfont', 'castle')], ...['city', 'woods', 'town'].map((l) => ['heartfont_' + l, () => land('heartfont_' + l, l)]), ['bloodglass', glass]].filter(([n]) => want(n)).map(([, f]) => f()); }
