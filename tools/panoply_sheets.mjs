// Look at a knight of tools/art/foes/panoply straight from its painter, before any bake.
//   node tools/panoply_sheets.mjs line <out.png> <kind[:clip:frame]> ...     beside Straker on one floor
//   node tools/panoply_sheets.mjs clips <out.png> <kind> [clip[:i,i,...]] ...  a row a clip (all of them if none is named)
// S=4 how many times over, BOX=1 the blows' boxes, H=<px> the height kept above the floor.
import fs from 'node:fs';
import { Img, C } from './art/px.mjs';
import { readPng } from './art/arealib/png.mjs';
import { kinds } from './art/foes/panoply/index.mjs';
const [mode, out, ...args] = process.argv.slice(2), S = +(process.env.S || (mode === 'line' ? 4 : 2)), BG = C('#2a2540'), FLOOR = C('#4a4565'), RED = C('#ff3b3b');
const A0 = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases, hs = readPng('assets/' + A0.hero.src), hf = A0.hero.frames.idle_0, hero = hs.crop(hf.x, hf.y, hf.w, hf.h);
const made = {}, get = (id) => { if (!kinds[id]) throw new Error('no knight called ' + id + ': ' + Object.keys(kinds).join(' ')); if (!made[id]) { const kd = typeof kinds[id] === 'function' ? kinds[id]() : kinds[id]; made[id] = { kd, A: kd.anims() }; } return made[id]; };
const cell = (id, cl, i) => { const { kd, A } = get(id), q = A[cl].frames[i], F = kd.draw(q.p, q.o || {}), b = F.img.bounds() || { x: F.ox, y: F.oy, w: 1, h: 1 }; let L = F.ox - b.x, R = b.x + b.w - F.ox, U = F.oy - b.y; if (process.env.BOX && Array.isArray(q.hit)) { R = Math.max(R, q.hit[0] + q.hit[2]); U = Math.max(U, -q.hit[1]); } return { F, q, L, R, U }; };
let rows;
if (mode === 'line') rows = [args.map((a) => { const [id, cl = 'idle', i = 0] = a.split(':'); return cell(id, cl, +i); })];
else { const [id, ...cls] = args, { A } = get(id); rows = (cls.length ? cls : Object.keys(A).filter((n) => A[n].frames)).map((c) => { const [n, ix] = c.split(':'); return (ix ? ix.split(',').map(Number) : A[n].frames.map((_, i) => i)).map((i) => cell(id, n, i)); }); }
const G = 6, W = Math.max(...rows.map((r) => r.reduce((s, c) => s + c.L + c.R + G, 48))), Hs = rows.map((r) => Math.max(70, ...r.map((c) => c.U)) + 12), sh = new Img(W, Hs.reduce((a, b) => a + b, 0)); sh.rect(0, 0, sh.w, sh.h, BG); let y = 0;
rows.forEach((r, j) => { y += Hs[j]; const fy = y - 6; sh.rect(0, fy, W, 1, FLOOR); sh.blit(hero, 22 - hf.ox, fy - hf.oy); let x = 48; for (const c of r) { const X = x + c.L; sh.blit(c.F.img, X - c.F.ox, fy - c.F.oy); if (process.env.BOX && Array.isArray(c.q.hit)) { const [bx, by, bw, bh] = c.q.hit; sh.rect(X + bx, fy + by, bw, 1, RED); sh.rect(X + bx, fy + by + bh - 1, bw, 1, RED); sh.rect(X + bx, fy + by, 1, bh, RED); sh.rect(X + bx + bw - 1, fy + by, 1, bh, RED); } x += c.L + c.R + G; } });
sh.save(out, S); console.log(out, sh.w * S, sh.h * S);
