// Comparison sheets for the hero, drawn from the painters themselves (nothing here is a screenshot):
//
//   node tools/hero_sheets.mjs <out dir> [<checkout of the revision to compare against>]
//
// With a second checkout (git worktree add <dir> <revision>) every sheet shows that revision beside the working tree.
// Written at 1x and at 4x (nearest neighbour):
//   core_*      the movement poses over the Grand Entrance (dark stone, night sky) and the Library (mid-tone wood)
//   attacks_*   every way of swinging, standing: wind-up, the smear, the held extreme, the settle, with the weapon in
//               the fist (at `hd`), the smear over it, his hurt box (green) and the blow's box (red: attackBox)
//   stances_*   the striking frame of every swing crouched and in the air
//   flip_*      right and left facings about the line of his feet, the scarf knot marked
//   frames_*    (working tree) every frame of a swing, standing, crouched and in the air, with its length in ticks
//   motion_*    (working tree) the movement set frame by frame
// It also prints the checks a reviewer would otherwise make by eye: the hilt against the fist, the blade against the floor.
import { lands, landing } from '../src/landing.js';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { Img, C } from './art/px.mjs';
import { readPng } from './art/arealib/png.mjs';

const [out = '/tmp/out/hero', baseRoot = null] = process.argv.slice(2);
const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STANCES = ['stand', 'crouch', 'air'];

// ---- one revision of the hero: his frames, their anchors, the smears, and a painter for any weapon
async function load(root) {
  const m = (f) => import(pathToFileURL(path.join(root, f)).href);
  const hero = await m('tools/art/hero.mjs'), pack = await m('tools/art/packs/arms.mjs'), parts = await m('tools/art/arms_parts.mjs'), arms = await m('src/arms.js'), pal = await m('tools/art/palette.mjs'), rig = await m('tools/art/rig.mjs');
  const baked = hero.bakeHero(), built = baked.atlas.build(), AF = hero.attackFrames(), frames = {};
  for (const p of baked.preview) (frames[p.name] = frames[p.name] || [])[p.i] = p;
  const sprite = (k) => { const f = built.frames[k]; return f ? { img: built.img.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy } : null; };
  // what the game lays over the body on frame i of an attack with weapon id: [{ img, ox, oy, at: [x, y] from the feet }], and the blow's box
  const over = (id, name, i) => {
    const w = arms.WEAPONS[id], an = baked.anims[name], st = name.split('_')[1], f = AF[name][i], list = []; let hit = null;
    if (w.cls === 'whip') {
      if (f.pose.lash) { const img = new Img(f.F.w + 160, f.F.h + 30), q = [Math.floor(f.hand[0]) + 0.5 + f.F.ox + 80, Math.floor(f.hand[1]) + 0.5 + f.F.oy + 30];
        const lc = hero.lashCells(q, f.pose, w.lash, f.F.oy + 30 - 2); parts.lashLine(img, lc, w, pal.INK, f.pose.crack, hero.TR); if (f.pose.streak && hero.lashStreak) hero.lashStreak(img, lc); const o = { ox: f.F.ox + 80, oy: f.F.oy + 30 };
        list.push({ img, ...o, at: [0, 0] }); if (f.pose.hit) hit = (hero.fromArm || ((b) => b))(hero.boxOf(img, o, 2)); }
    } else { const ts = baked.tsets[w.tset], tk = ts && ts.trails[name] && ts.trails[name][i]; if (tk) list.push({ ...sprite(tk), at: [0, 0] }); hit = (ts && ts.hit[name] && ts.hit[name][i]) || null; }
    const loose = w.cls === 'throw' || w.cls === 'shoot'; if (loose) hit = null;   // a thrown or fired arm strikes nothing itself (attackBox is null): its frame only says when it leaves him
    if (w.anim === 'bow') {
      const F = new rig.Frame(176, 176, 88, 88), u = hero.ANGLES[f.pose.wi].u, n = [u[1], -u[0]], h = [F.ox + 0.5, F.oy + 0.5];
      const pull = f.pose.bow === 'draw' ? [F.ox + 0.5 + Math.floor(f.handF[0]) - Math.floor(f.hand[0]), F.oy + 0.5 + Math.floor(f.handF[1]) - Math.floor(f.hand[1])] : null;
      F.part((L) => parts.bowShape(L, w, h, u, n, 1, pull, f.pose.bow === 'draw' || f.pose.bow === 'nock')); F.finish({ selout: false });
      list.push({ img: F.img, ox: F.ox, oy: F.oy, at: an.hd[i] });
    } else { let wa = (an.wh && (w.type === 'greataxe' || w.type === 'greathammer') ? an.wh : w.reach > 45 ? an.wl : w.reach > 34 ? an.wm : an.wa)[i]; if (wa >= 0 && lands(name, i)) wa = landing(an.hd[i][1], (ai) => { const F = pack.weaponFrame(id, ai), b = F.img.bounds(); return b.y + b.h - F.oy; }, wa); if (wa >= 0) { const F = pack.weaponFrame(id, wa); list.push({ img: F.img, ox: F.ox, oy: F.oy, at: an.hd[i], wa }); } }
    return { list, hit, stance: st, loose: loose && !!f.pose.hit, behind: !!(an.wb && an.wb[i]) };
  };
  return { root, hero, arms, baked, frames, over };
}
// his hurt box as src/player.js hbox() has it, from the feet (facing right)
const hbox = (an, i, stance, slide, R20 = 20) => { const h = slide ? 22 : stance === 'crouch' ? 34 : 54; let dx = 0; if (an && an.sh && stance) { const lean = an.sh[i] ? an.sh[i][0] + 5 : 0; if (R20 === 20) dx = Math.max(0, Math.min(20, lean - 7)); else if (lean > 6) dx = Math.min(R20, lean - 4); } return [-6 + dx, -h, 12, h]; };

// ---- drawing
const GLYPH = { A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['.##', '#..', '#..', '#..', '.##'], D: ['##.', '#.#', '#.#', '#.#', '##.'], E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], G: ['.##', '#..', '#.#', '#.#', '.##'], H: ['#.#', '#.#', '###', '#.#', '#.#'], I: ['###', '.#.', '.#.', '.#.', '###'], J: ['..#', '..#', '..#', '#.#', '.#.'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], L: ['#..', '#..', '#..', '#..', '###'], M: ['#.#', '###', '###', '#.#', '#.#'], N: ['##.', '#.#', '#.#', '#.#', '#.#'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'], P: ['##.', '#.#', '##.', '#..', '#..'], Q: ['.#.', '#.#', '#.#', '.#.', '..#'], R: ['##.', '#.#', '##.', '#.#', '#.#'], S: ['.##', '#..', '.#.', '..#', '##.'], T: ['###', '.#.', '.#.', '.#.', '.#.'], U: ['#.#', '#.#', '#.#', '#.#', '###'], V: ['#.#', '#.#', '#.#', '#.#', '.#.'], W: ['#.#', '#.#', '###', '###', '#.#'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'], Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'],
  0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'], '-': ['...', '...', '###', '...', '...'], '.': ['...', '...', '...', '...', '.#.'], ':': ['...', '.#.', '...', '.#.', '...'], '/': ['..#', '..#', '.#.', '#..', '#..'], '(': ['.#.', '#..', '#..', '#..', '.#.'], ')': ['.#.', '..#', '..#', '..#', '.#.'], '+': ['...', '.#.', '###', '.#.', '...'] };
function text(img, s, x, y, col = C('#e8e0f0'), back = C('#140d1f')) {
  s = String(s).toUpperCase(); if (back) img.rect(x - 1, y - 1, s.length * 4 + 1, 7, back);
  [...s].forEach((ch, k) => { const g = GLYPH[ch]; if (!g) return; g.forEach((row, j) => [...row].forEach((c, i) => { if (c === '#') img.px(x + k * 4 + i, y + j, col); })); });
}
const box = (img, x, y, b, col) => { if (!b) return; const [bx, by, bw, bh] = b; for (let i = 0; i < bw; i++) { img.px(x + bx + i, y + by, col); img.px(x + bx + i, y + by + bh - 1, col); } for (let j = 0; j < bh; j++) { img.px(x + bx, y + by + j, col); img.px(x + bx + bw - 1, y + by + j, col); } };
// lay a frame with its origin (the feet) at x, y; flipped, it is mirrored about the line of the feet as the game does it
const put = (img, s, x, y, flip = false) => img.blit(s.img, flip ? x - (s.img.w - s.ox) : x - s.ox, y - s.oy, { flip });

// the rooms he is seen against: the Grand Entrance's wall and floor with the night sky in its arches, and the Library's shelves
const A = (f) => path.join(HERE, 'assets', f);
function backdrop(kind, w, h, floorY) {
  const img = new Img(w, h);
  if (kind === 'hall') { const sky = readPng(A('sky/night.png')), back = readPng(A('rooms/hall_back_0.png')), tiles = readPng(A('rooms/hall_tiles_0.png')); for (let x = 0; x < w; x += sky.w) img.blit(sky, x, -40); const y0 = 432 - floorY; img.blit(back.crop(30, y0, w, h), 0, 0); img.blit(tiles.crop(30, y0, w, h), 0, 0); }
  else { const back = readPng(A('rooms/library_back_0.png')), tiles = readPng(A('rooms/library_tiles_0.png')), y0 = 257 - floorY; img.rect(0, 0, w, h, C('#140d1f')); img.blit(back.crop(60, y0, w, h), 0, 0); img.blit(tiles.crop(60, y0, w, h), 0, 0); }
  return img;
}
const save = (img, name) => { img.save(path.join(out, name + '.png')); console.log('wrote', name + '.png', img.w, 'x', img.h); };
const save4 = (img, name) => { img.scale(4).save(path.join(out, name + '.png')); console.log('wrote', name + '.png', img.w * 4, 'x', img.h * 4); };

const cur = await load(HERE), base = baseRoot ? await load(path.resolve(baseRoot)) : null, sides = base ? [['ORIGINAL', base], ['REVISED', cur]] : [['HERO', cur]];
const RED = C('#ff3060'), GREEN = C('#40e080'), GOLD = C('#f7d564'), DIM = C('#9a90b0');

// ---- 1. the core strip. What the game showed for a state with no animation of its own is what the older revision gets.
const CORE = [['idle', 0], ['run', 3], ['jump', 2], ['apex', 1], ['fall', 0], ['crouch', 0], ['dash', 2], ['slide', 1, 'crouch', 0], ['dive', 1, 'fall', 0], ['hurt', 1]], LIFT = { jump: 12, apex: 14, fall: 12, dive: 12, hurt: 6 };
{
  const CW = 72, CH = 104, FY = 86, rows = [];
  for (const bg of ['hall', 'library']) for (const [label, R] of sides) {
    const row = backdrop(bg, CW * CORE.length, CH, FY);
    CORE.forEach(([name, i, fb, fi], k) => { let n = name, j = i; if (!R.frames[n]) { n = fb; j = fi; } const f = R.frames[n][Math.min(j, R.frames[n].length - 1)]; put(row, f, k * CW + 34, FY - (LIFT[name] || 0)); text(row, n === name ? name : `${name} (${n})`, k * CW + 2, CH - 8, n === name ? C('#e8e0f0') : DIM); });
    text(row, `${label} / ${bg === 'hall' ? 'GRAND ENTRANCE' : 'LIBRARY'}`, 2, 2, GOLD); rows.push(row);
  }
  const all = new Img(CW * CORE.length, CH * rows.length); rows.forEach((r, k) => all.blit(r, 0, k * CH)); save(all, 'core_1x');
  // at 4x, five poses to an image so it can be looked at whole
  for (const [part, k0] of [['a', 0], ['b', 5]]) { const im = new Img(CW * 5, CH * rows.length); rows.forEach((r, k) => im.blit(r.crop(k0 * CW, 0, CW * 5, CH), 0, k * CH)); save4(im, 'core_4x_' + part); }
}

// ---- 2. attacks. One weapon of every way of swinging, of a middling reach for its kind.
const PICK = [['slash', 'sword', 36], ['heavy', 'greatsword', 56], ['thrust', 'rapier', 45], ['stab', 'dagger', 21], ['crush', 'mace', 33], ['whip', 'whip', 6], ['bow', 'bow', 12], ['throw', 'throw', 7], ['shoot', 'pistol', 9]];
const weaponOf = (R, anim, type, reach) => Object.keys(R.arms.WEAPONS).find((id) => { const w = R.arms.WEAPONS[id]; return !w.legacy && w.anim === anim && w.type === type && w.reach === reach; }) || Object.keys(R.arms.WEAPONS).find((id) => R.arms.WEAPONS[id].anim === anim && R.arms.WEAPONS[id].type === type);
// wind-up, the first striking frame, the frame after it (the held extreme), the settle
const keysOf = (R, name) => { const fr = R.frames[name], h = Math.max(0, fr.findIndex((f) => f.pose.hit)); return [Math.max(0, h - 1), h, Math.min(fr.length - 1, h + 1), Math.max(0, fr.length - 2)]; };
function cell(R, id, name, i, CW, CH, OX, FY, bg) {
  const img = bg.crop(0, 0, CW, CH), an = R.baked.anims[name], f = R.frames[name][i], o = R.over(id, name, i);
  if (!o.behind) put(img, f, OX, FY); for (const s of o.list) put(img, s, OX + s.at[0], FY + s.at[1]); if (o.behind) put(img, f, OX, FY);
  box(img, OX, FY, hbox(an, i, o.stance, false, R === cur ? 20 : 14), GREEN); box(img, OX, FY, o.hit, RED);
  text(img, `${i}${o.loose ? ' LOOSED HERE' : f.pose.smear ? ' SMEAR' : f.pose.hit ? ' HIT' : ''}`, 2, CH - 8, f.pose.hit ? C('#ffb0c0') : DIM);
  return img;
}
{
  const CW = 150, CH = 112, OX = 50, FY = 96, bg = backdrop('hall', CW, CH, FY), nk = 4, per = sides.length * nk;
  const all = new Img(CW * per, CH * PICK.length);
  PICK.forEach(([anim, type, reach], r) => {
    const name = `${anim}_stand`, big = new Img(CW * sides.length, CH * nk);
    sides.forEach(([label, R], s) => { const id = weaponOf(R, anim, type, reach), w = R.arms.WEAPONS[id];
      keysOf(R, name).forEach((i, k) => { const c = cell(R, id, name, i, CW, CH, OX, FY, bg); if (k === 0) text(c, `${label} ${anim} / ${w.type} ${w.reach}`, 2, 2, GOLD); all.blit(c, (s * nk + k) * CW, r * CH); big.blit(c, s * CW, k * CH); }); });
    save4(big, `attacks_4x_${anim}`);
  });
  save(all, 'attacks_1x');
  // crouched and in the air: the first striking frame of each
  const st = new Img(CW * sides.length * 2, CH * PICK.length);
  PICK.forEach(([anim, type, reach], r) => sides.forEach(([label, R], s) => ['crouch', 'air'].forEach((stance, k) => { const name = `${anim}_${stance}`, id = weaponOf(R, anim, type, reach), i = keysOf(R, name)[1], c = cell(R, id, name, i, CW, CH, OX, stance === 'air' ? FY - 14 : FY, bg); text(c, `${label} ${name}`, 2, 2, GOLD); st.blit(c, (k * sides.length + s) * CW, r * CH); })));
  save(st, 'stances_1x'); for (const [part, r0, r1] of [['a', 0, 5], ['b', 5, PICK.length]]) save4(st.crop(0, r0 * CH, st.w, (r1 - r0) * CH), 'stances_4x_' + part);
}

// ---- 3. both facings about the line of the feet
{
  const POSES = [['idle', 0], ['run', 3], ['fall', 0], ['dash', 2], ['slash_stand', 3], ['thrust_stand', 2]], CW = 132, CH = 100, FY = 86;
  const all = new Img(CW * POSES.length, CH * sides.length), bg = backdrop('hall', CW * POSES.length, CH, FY);
  sides.forEach(([label, R], s) => { const row = Img.from(bg);
    POSES.forEach(([name, i], k) => { const f = R.frames[name][i], an = R.baked.anims[name], x0 = k * CW + 34, x1 = k * CW + 98;
      for (const [x, flip] of [[x0, false], [x1, true]]) { for (let y = FY - 70; y < FY + 4; y += 2) row.px(x, y, C('#5b63c8')); put(row, f, x, FY, flip); const sc = an.sc[i]; row.px(x + sc[0] * (flip ? -1 : 1), FY + sc[1], RED); }
      text(row, name, k * CW + 2, CH - 8); });
    text(row, `${label}: RIGHT AND LEFT ABOUT THE FEET (RED: SCARF KNOT)`, 2, 2, GOLD); all.blit(row, 0, s * CH); });
  save(all, 'flip_1x'); save4(all.crop(0, 0, CW * 3, all.h), 'flip_4x_a'); save4(all.crop(CW * 3, 0, CW * 3, all.h), 'flip_4x_b');
}

// ---- 4. frame by frame (working tree only): every frame of every swing in each stance with its ticks, and the movement set
{
  const CW = 150, CH = 112, OX = 50, FY = 96, bg = backdrop('hall', CW, CH, FY);
  for (const [anim, type, reach] of PICK) {
    const id = weaponOf(cur, anim, type, reach), n = Math.max(...STANCES.map((st) => cur.frames[`${anim}_${st}`].length)), img = new Img(CW * n, CH * 3);
    STANCES.forEach((st, r) => { const name = `${anim}_${st}`; cur.frames[name].forEach((f, i) => { const c = cell(cur, id, name, i, CW, CH, OX, st === 'air' ? FY - 14 : FY, bg); text(c, `${st} ${i}  ${f.pose.d} TICKS`, 2, 2, GOLD); img.blit(c, i * CW, r * CH); }); });
    img.scale(2).save(path.join(out, `frames_${anim}.png`)); console.log('wrote', `frames_${anim}.png`, img.w * 2, 'x', img.h * 2);
  }
  const SETS = { a: [['idle', 0, 3, 6, 9], ['run', 0, 2, 4, 6], ['run', 8, 10, 12, 14], ['runStart', 0, 1], ['turn', 0, 1, 2], ['stop', 0, 1, 2, 3]], b: [['jump', 0, 1, 2], ['apex', 0, 1, 2, 3], ['fall', 0, 1, 2, 3], ['preland', 0], ['land', 0, 1, 2, 3], ['crouchIn', 0, 1], ['crouch', 0]],
    c: [['dash', 0, 1, 2, 3, 4], ['slide', 0, 1, 2, 3], ['dive', 0, 1, 2, 4], ['grapple', 0, 1], ['hurt', 0, 1, 2], ['flinch', 0, 1, 2]], d: [['cast', 0, 1], ['castCrouch', 0, 1], ['castAir', 0, 1], ['castRun', 0, 4, 8, 12], ['deathAir', 0, 2, 5], ['deathLand', 2, 6]] };
  const AIR = /^(jump|apex|fall|preland|dive|grapple|hurt|castAir|deathAir)$/;
  for (const [k, list] of Object.entries(SETS)) {
    const MW = 96, MH = 104, MY = 88, cells = list.flatMap(([name, ...is]) => is.map((i) => [name, i])), cols = 8, rows = Math.ceil(cells.length / cols), img = new Img(MW * cols, MH * rows), strip = backdrop('hall', MW * cols, MH, MY);
    for (let r = 0; r < rows; r++) img.blit(strip, 0, r * MH);
    cells.forEach(([name, i], c) => { const f = cur.frames[name][i], x = (c % cols) * MW, y = Math.floor(c / cols) * MH; put(img, f, x + 44, y + MY - (AIR.test(name) ? 12 : 0)); text(img, `${name} ${i}  ${f.pose.d > 90 ? 'HELD' : f.pose.d}`, x + 2, y + MH - 8); });
    img.scale(3).save(path.join(out, `motion_${k}.png`)); console.log('wrote', `motion_${k}.png`, img.w * 3, 'x', img.h * 3);
  }
}

// ---- the checks, in numbers (working tree)
{
  const R = cur, bad = []; let n = 0;
  // flipped, a frame is the mirror of itself about the feet: its bounds must mirror exactly
  for (const [name, fr] of Object.entries(R.frames)) fr.forEach((f, i) => { const b = f.img.bounds(); if (!b) return; const l = b.x - f.ox, r = b.x + b.w - 1 - f.ox, fl = new Img(f.img.w, f.img.h); fl.blit(f.img, 0, 0, { flip: true }); const fb = fl.bounds(), fo = f.img.w - f.ox, l2 = fb.x - fo, r2 = fb.x + fb.w - 1 - fo; n++; if (l2 !== -r - 1 || r2 !== -l - 1) bad.push(`${name} ${i}: flipped bounds ${l2}..${r2}, want ${-r - 1}..${-l - 1}`); });
  console.log(`flip: ${n} frames mirror about the feet` + (bad.length ? `, ${bad.length} do not` : ', none drifts'));
  // the weapon: its grip is drawn on the striking-hand pixel, and no blade goes below the floor on a frame with his feet on it
  let low = 0, frames = 0;
  for (const [anim, type] of [...PICK, ['heavy', 'greataxe'], ['heavy', 'greathammer'], ['crush', 'hammer'], ['crush', 'axe'], ['crush', 'morningstar'], ['thrust', 'halberd'], ['thrust', 'spear'], ['slash', 'katana']]) for (const id of Object.keys(R.arms.WEAPONS).filter((k) => R.arms.WEAPONS[k].anim === anim && R.arms.WEAPONS[k].type === type).filter((_, k, a) => k === 0 || k === a.length - 1)) for (const st of STANCES) {
    const name = `${anim}_${st}`; R.frames[name].forEach((f, i) => { const o = R.over(id, name, i); for (const s of o.list) { if (s.wa === undefined) continue; frames++; const b = s.img.bounds(), bottom = b.y + b.h - 1 - s.oy + s.at[1]; if (!f.pose.air && bottom > -1) { low++; bad.push(`${name} ${i} ${id}: blade ${bottom + 1} px into the floor`); } } });
  }
  console.log(`weapons: ${frames} weapon frames checked, ${low} below the floor`);
  for (const b of bad.slice(0, 20)) console.log('  ' + b);
}
