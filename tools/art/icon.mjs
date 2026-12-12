// The game's icon: Straker in profile against the full moon, facing Castle Velscour's spires. One light, the moon:
// it rims his face and the front of his scarf; the back of his head and the castle stand dark against it.
// Painted once at 32 x 32 and written only at whole-number multiples (never resampled):
//   icon-32 (browser tab), icon-180 (iPhone home screen: the middle 30 x 30 at x6), icon-192 (x6), icon-512 (x16).
// Preview: node tools/art/icon.mjs [outDir]
import { Img } from './px.mjs';
import { INK, HERO as P, ENV as E } from './palette.mjs';

const N = 32, S = E.sky, M = E.moon;

// Straker's bust, 20 x 29 from (0, 3): a small bun at the back of the crown, the buzzed undercut on the side of his head, his
// face to the moon on the right, the scarf wound at the throat with its tail blown back, the coat's shoulders
const BUST = [
  '....................',
  '....................',
  '..ooo...............',
  '.oBBbokKooooooo.....',
  '.obhoKKkhBBBbbboo...',
  '..ooKKkhhbbbbbbBBo..',
  '...oKkkhhhhhbbbbBBo.',
  '...ozkkkhhhhhhbbbBo.',
  '..ozuukkkhhhhhhbdSo.',
  '..ozuuuuukkhhhdsSSo.',
  '..ozuuuuuddsssskkSSo',
  '..ozuuuuudDdsssedSo.',
  '..ozuuuuudDdsssssSSo',
  '..ozuuuuuDddssssssSo',
  '..ozzuuuuDddsssssSo.',
  '...ozzuuDdttsssttSo.',
  '....ozuTTttttttttSo.',
  '.....ooTTtttttttSo..',
  '......oTTTtttttoo...',
  '..ooooDDDdddDoooo...',
  '.oQqqqppqqqqppppPo..',
  'oQQgQqqqQqqqqqppPPo.',
  'QgQQgQQQgQQqqqqqpPo.',
  'ggoVvvvvvvcccwWcCo..',
  'goVvvvvvvvcccwWccCo.',
  'oVVvvvvvvvvcccwWccCo',
  'VVvvvvvvvvcccccwccCo',
  'VVvvvvvvvvcccccwccCo',
  'VVvvvvvvvvcccccwccCo',
];
const HR = P.hair, BZ = P.buzz, SK = P.skin, SC = P.scarf, CO = P.coat;
const BP = { o: INK, B: HR[4], b: HR[3], h: HR[2], k: HR[1], K: HR[0], u: BZ[1], U: BZ[2], z: BZ[0], S: SK[4], s: SK[3], d: SK[2], D: SK[1], r: SK[2],
  e: INK, t: P.stubble[1], T: P.stubble[0], P: SC[4], p: SC[3], q: SC[2], Q: SC[1], g: SC[0], C: CO[3], c: CO[2], v: CO[1], V: CO[0], w: P.shirt[2], W: P.shirt[3] };

export function paintIcon() {
  const img = new Img(N, N);
  // the night: flat bands, darkest overhead
  for (let y = 0; y < N; y++) img.hline(0, N - 1, y, S[y < 7 ? 1 : y < 14 ? 2 : y < 20 ? 3 : y < 25 ? 4 : 5]);
  // the full moon behind his face: a pale disc, a darker band round its lower-right limb, two seas
  const mx = 22, my = 12, mr = 10.2;
  img.ellipse(mx, my, mr, mr, (x, y, u, v) => (u * 0.55 + v * 0.83 > 0.8 ? M[1] : u * 0.55 + v * 0.83 > 0.55 ? M[2] : M[3]));
  for (const [x, y, w, h] of [[25, 6, 3, 2], [26, 8, 2, 1], [28, 11, 2, 2]]) img.rect(x, y, w, h, M[2]);
  // Castle Velscour, small on its rise at the foot of the moon: the keep's spire and the east tower cut into the disc
  const K = S[0];
  img.poly([[19, 32], [21, 27], [26, 25.5], [32, 25], [32, 32]], E.stone[1]);
  img.rect(21, 21, 11, 5, K); for (let x = 21; x < 32; x += 2) img.rect(x, 20, 1, 1, K);   // the curtain wall and merlons
  img.rect(25, 16, 3, 9, K); img.poly([[24.5, 16], [26.5, 10], [28.5, 16]], K);            // the keep and its spire
  img.rect(29, 18, 3, 7, K); img.poly([[28.5, 18], [30.5, 14], [32.5, 18]], K);            // the east tower
  for (const [x, y] of [[26, 18], [30, 21]]) img.rect(x, y, 1, 2, E.flame[3]);           // two lit windows
  // Straker over all of it
  BUST.forEach((row, j) => { if (row.length !== 20) throw new Error('icon bust row ' + j + ' is ' + row.length + ' wide'); for (let i = 0; i < 20; i++) { const c = BP[row[i]]; if (c) img.px(i, 3 + j, c); } });
  return img;
}

export function bakeIcon(dir) {
  const img = paintIcon();
  img.save(`${dir}/icon-32.png`);
  img.crop(1, 1, 30, 30).save(`${dir}/icon-180.png`, 6);
  img.save(`${dir}/icon-192.png`, 6);
  img.save(`${dir}/icon-512.png`, 16);
  return ['icon-32.png', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
}

if (process.argv[1] && process.argv[1].endsWith('icon.mjs')) {
  const out = (process.argv[2] || '/tmp/claude-0/s/590596291414/scratchpad').replace(/\/$/, '');
  const img = paintIcon(); img.save(`${out}/icon_x12.png`, 12);
  const row = new Img(32 * 3 + 16 + 8, 40).clear(S[0]); row.blit(img, 4, 4); row.blit(img.crop(0, 0, 32, 32), 40, 4);
  row.save(`${out}/icon_small.png`, 2);
  console.log('icon preview ->', out);
}
