// node tools/art/lectern.mjs   Small four-frame strip for the opening.
import { Img } from './px.mjs';
import { ENV as E } from './palette.mjs';
const INK = '#140d1f';
// A gilt open book on a red enamel plate. The turned post and two feet sit
// on the walkable surface. The four keyed highlights turn a page at rest.
function lectern(frame) {
  const I = new Img(42, 51), G = E.gold, B = E.bronze, M = E.marble, R = E.carpet;
  const bar = (x, y, w, h, colors) => colors.forEach((c, j) => I.rect(x, y + j, w, h, c));
  const cut = (x, y, rows, colors) => rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (colors[ch]) I.px(x + i, y + j, colors[ch]);
  }));
  for (const side of [0, 1]) {
    const x = side ? 30 : 9;
    [INK, B[1], B[3], B[4], B[5], INK].forEach((c, i) => I.rect(x - 3 + i, 24, 1, 22, c));
    for (const y of [32, 41]) bar(x - 4, y, 8, 1, [B[6], B[3], B[1]]);
    bar(x - 6, 45, 13, 1, [INK, M[4], M[2], M[1], INK]);
  }
  for (let y = 5; y <= 32; y++) {
    const d = Math.max(0, 9 - y, y - 28);
    I.rect(1 + d, y, 40 - d * 2, 1, INK);
    if (y === 5 || y === 32) continue;
    I.rect(2 + d, y, 38 - d * 2, 1, y < 18 ? G[3] : B[4]);
    if (y > 6 && y < 31) I.rect(3 + d, y, 36 - d * 2, 1, B[1]);
    if (y > 7 && y < 30) I.rect(4 + d, y, 34 - d * 2, 1, R[y < 19 ? 2 : 1]);
  }
  const pal = { o: INK, e: B[3], g: G[3], h: G[5], p: M[7], s: M[5], b: M[3], d: R[4] };
  const page = ['..ooooooo...', '.ohhhhhhhhoo', '.ohpspppppsh', 'oohpbbbbppsh', 'oghpppppppsh',
    'oghpbbbbbpsh', 'oghpppppppsh', 'oghpbbbbppsh', 'oghpppppppsh', 'oghhhhhhhhsh',
    'ogeeeeeeeehh', 'ohhhhhhhhheg', '.ooooooooooo'];
  cut(9, 12, page, pal);
  cut(21, 12, page.map(r => [...r].reverse().join('')), pal);
  for (const x of [5, 34]) for (const y of [10, 25]) cut(x, y, ['.h.', 'hge', '.e.'], pal);
  cut(16, 0, ['....o.....','...oho....','..ohhgo...','.ohddgeo..','ogedhgeeo.',
    '.ogddgeo..','..oggeo...','...ogo....','....o.....'], pal);
  cut(18, 23, ['ohdo', 'ogdo', 'oddo', 'od.o', 'o...'], pal);
  if (frame) {
    const x = [0, 28, 24, 20][frame];
    I.rect(x, 12, 1, 11, M[7]); I.rect(x + 1, 13, 1, 9, G[5]);
    I.rect(19, 3, 3, 1, G[5]); I.rect(20, 2, 1, 3, M[7]);
  }
  const tall = new Img(42, 61);
  tall.blit(I.crop(0, 0, 42, 39), 0, 0);
  for (let i = 39; i < 49; i++) tall.blit(I.crop(0, 38, 42, 1), 0, i);
  tall.blit(I.crop(0, 39, 42, 12), 0, 49);
  return tall;
}


const strip = new Img(168, 61);
for (let i = 0; i < 4; i++) strip.blit(lectern(i), i * 42, 0);
strip.save('assets/lectern.png');
