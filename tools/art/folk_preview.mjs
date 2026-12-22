// Preview of the folk of Bellmourn beside the hero, to check that they are men of the same make.
//   node tools/art/folk_preview.mjs <out.png> [who ...] [clip=idle|gesture|talk|walk|all] [scale=6]
// With no clip: the first idle frame of everyone, Lord Straker first, feet on one line.
import { Img, C } from './px.mjs';
import { drawHero, buildAnims, A } from './hero.mjs';
import { frameOf } from './folk/body.mjs';
import { PEOPLE } from './folk_people.mjs';
import { SMITH } from './folk_smith.mjs';
import { CLIPS } from './folk_smith_clips.mjs';

const args = process.argv.slice(2), out = args[0] || 'folk.png', opt = Object.fromEntries(args.slice(1).filter((a) => a.includes('=')).map((a) => a.split('=')));
const who = args.slice(1).filter((a) => !a.includes('=')), sc = +(opt.scale || 6), clipN = opt.clip;
buildAnims();
const hero = () => { const F = drawHero(A.idle.frames[0]); return { img: F.img, ox: F.ox, oy: F.oy }; };
const of = (id, pose) => { const spec = id === 'homunculus' ? SMITH : PEOPLE[id]; const { F } = frameOf(spec, pose, [144, 128, 64, 108]); return { img: F.img, ox: F.ox, oy: F.oy }; };
const clipsOf = (id) => (id === 'homunculus' ? CLIPS : PEOPLE[id].clips);
const ids = who.length ? who : [...Object.keys(PEOPLE), 'homunculus'];
let cells = [];
if (!clipN) cells = [hero(), ...ids.map((id) => of(id, clipsOf(id)[id === 'homunculus' ? 'wait' : 'idle'].frames[0].pose))];
else for (const id of ids) { const cl = clipsOf(id); for (const cn of clipN === 'all' ? Object.keys(cl) : clipN.split(',')) { cells.push(hero()); for (const fr of cl[cn].frames) cells.push(of(id, fr.pose)); } }
const CW = +(opt.cw || 58), CH = +(opt.ch || 84), cols = +(opt.cols || Math.min(cells.length, 14)), rows = Math.ceil(cells.length / cols), S = new Img(cols * CW, rows * CH);
S.rect(0, 0, S.w, S.h, C('#3a384e'));
cells.forEach((c, i) => { const x = (i % cols) * CW + (CW >> 1), y = ((i / cols) | 0) * CH + CH - 6; S.rect((i % cols) * CW, y, CW, 1, C('#565470')); S.rect((i % cols) * CW, y - 65, CW, 1, C('#444260')); S.blit(c.img, x - c.ox, y - c.oy); });
S.save(out, sc); console.log(out, S.w * sc, S.h * sc);
