// The later scenarios (src/scenario.js runs them, src/scenbook.js says where they stand). Each is a small game with a rule
// of its own, and each asks for his feet as much as for his sword. A kind here carries its own words (title, text, won) and
// start, tick, marks and draw as the ten in scenario.js do, and may have after(S) (ticked while the red fades), and clean(S)
// (always called when the room lets go of it). Where a thing stands is read off the floor he is on as it springs (ahead,
// spread), so a room's grid may change under it; only the lights and the wheel are set by hand (d.lights, d.wheel).
//   duel        one of them (d.kinds) fights him alone: four touches and he bows and goes; laid low he kneels, and may be
//               spared (UP: a better thing) or finished (the purse)
//   procession  four men carry a bier to the far door: bring them down before it is through, or the last of them turns on him
//   keystone    a thing at the end of the room holds the roof up: take it, and get back to the way he came in by before it is all down
//   souls       five lights hang about the room: gather them and bring them to the lamp; a blow shakes the last one loose
//   tide        the water rises up the tower: climb to the wheel (d.wheel) and turn it off
//   lost        a lost soul goes where he has gone, step for step: see it to the far door; they put out its three lights
//   shadow      his own shadow does what he did a second and a half ago, and hurts: break the three glasses it lives in
//   wager       a dead gambler hides a purse under one of three chests: follow it, then take the stake or play on
//   thief       a small quick thing has the prize and will not fight: cut it off, five blows to shake it loose
//   dance       they move only when he moves, and the tune runs out
//   breath      one of the stone figures is not stone: it comes on when his back is turned. Three to find, three wrong guesses
//   volley      two archers and a man between them: leap the low bolt, duck the high, and be struck fewer than four times
import { G, irnd, rnd, overlap } from './state.js';
import { TILE, T } from './rooms.js';
import { roomLv } from './castle.js';
import { floorAt, solid, onScreen } from './world.js';
import { clearFoe, smite } from './enemies.js';
import { spawnFx, debris, motes } from './fx.js';
import { sfx } from './audio.js';
import { attackCue } from './gameSounds.js';
import { hbox, attackBox, hurtPlayer, shownName, shownT } from './player.js';
import { pressed, rawHeld } from './input.js';
import { ART, animAt, draw, need, twoTone } from './assets.js';
import { kitPic, kitMeta } from './areakit.js';
import { ground, packOf, bring, call, clear, coming, runOf, lead, pose, gone, pick, trickle, pour, valve, struck, foeMark, foeMarks, finish, lose, root, still, px, piece, ringOf, wbar, RED, GOLD } from './scenario.js';

const INK = '#140d1f', COLD = ['#234474', '#3d6cc0', '#74a8e8', '#c2e2ff', '#ffffff'], STONE = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'], VIOLET = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'];
const secs = (n) => Math.max(0, Math.ceil(n / 60)), sure = (o, d) => { if (o.ref) kitPic(o.ref, G.room.theme); return Object.assign(o, d); };
// the longer way along the floor he stands on as it springs: { r: [x0, x1, y], dir, end: the far end }
function ahead(S) { const p = G.player, r = runOf(p.x, p.y) || [p.x - 40, p.x + 40, p.y], dir = r[1] - p.x >= p.x - r[0] ? 1 : -1; return { r, dir, end: dir > 0 ? r[1] : r[0] }; }
const footing = (x, y) => { for (const f of [ground(x, y - 40, y + 40), floorAt(x, y - 40, y + 260), floorAt(x, y - 260, y)]) if (f !== null && f > 48 && !solid(x, f - 20)) return f; return y; };
// n places along the room at about his height (failing that, at any), gap apart at the least, none within near of him nor hard by a door
function spread(S, n, edge = 60, gap = 34, near = 156) {
  const p = G.player, z = S.def.zone, a = Math.max(edge, z ? z[0] * TILE + 40 : 0), b = Math.min(G.rw - edge, z ? (z[2] + 1) * TILE - 40 : G.rw), y0 = ahead(S).r[2]; let best = [];
  for (const [u, v] of [[66, 50], [170, 170], [460, 460]]) {
    const L = [], top = Math.max(24, y0 - u, z ? z[1] * TILE : 0), foot = Math.min(G.rh - 8, y0 + v, z ? (z[3] + 1) * TILE : G.rh);
    for (let x = a; x <= b; x += 8) for (let y = floorAt(x, top, foot); y !== null; y = floorAt(x, y + 60, foot)) { if ((Math.abs(x - p.x) < near && Math.abs(y - p.y) < 110) || y < 64 || y < top || ramp(x, y) || solid(x, y - 20) || solid(x, y - 44) || G.room.doors.some((q) => Math.abs(q.x + q.w / 2 - x) < 70 && Math.abs(q.y + q.h - y) < 60)) continue; L.push({ x, y }); if (y + 60 >= foot) break; }
    const out = [], ok = (q) => q && !out.some((o) => Math.abs(o.x - q.x) < gap && Math.abs(o.y - q.y) < 60); for (let i = 0; i < n && L.length; i++) { const k = Math.min(L.length - 1, Math.floor(((i + 0.5) / n) * L.length)); let q = null; for (let e = 0; e < L.length && !q; e++) q = ok(L[k + e]) ? L[k + e] : ok(L[k - e]) ? L[k - e] : null; if (q) out.push(q); }
    if (out.length > best.length) best = out; if (best.length >= n) break;
  }
  return best;
}
// the nearest place to want along a run with its floor level for half to either side of it (or the best there is)
const ASKS = /^(chart|plaque|warp|sign|save|npc|folk|chest|bar)$/;   // what else answers to UP: a game that asks for it is laid clear of them
function level(r, want, half) {
  let best = null; for (let d = 0; d < r[1] - r[0]; d += 16) for (const x of d ? [want - d, want + d] : [want]) { if (x - half < r[0] || x + half > r[1] || G.ents.some((e) => ASKS.test(e.type) && Math.abs(e.x - x) < 100)) continue; const y = footing(x, r[2]); let w = 0; while (w < half && Math.abs(footing(x - w - 16, y) - y) < 3 && Math.abs(footing(x + w + 16, y) - y) < 3) w += 16; if (w >= half) return { x, y }; if (!best || w > best.w) best = { x, y, w }; }
  return best || { x: Math.max(r[0], Math.min(r[1], want)), y: r[2] };
}
// one that goes as it came, with no blood shed over it
function leave(e) { if (!e || gone(e)) return; e.dead = true; spawnFx('dust', e.x - 6, e.y); spawnFx('dust', e.x + 6, e.y); motes(e.x, e.y - 26, 12, STONE.slice(1)); }
// where one who comes to meet him may stand: about far off along his floor, on the longer side if it is clear there
function facing(S, far) { const { r, dir } = ahead(S), p = G.player; for (const d of [far, far * 0.8, far * 0.62]) for (const s of [dir, -dir]) { const x = p.x + s * d; if (x > r[0] + 24 && x < r[1] - 24 && d > 160 && clear(S, x, footing(x, r[2]))) return [x, footing(x, r[2]), s]; } 
  const q = spread(S, 9, 60, 40).filter((o) => clear(S, o.x, o.y)).sort((a, b) => Math.abs(Math.abs(a.x - p.x) - far) - Math.abs(Math.abs(b.x - p.x) - far))[0]; return q ? [q.x, q.y, Math.sign(q.x - p.x) || 1] : [p.x + dir * far, r[2], dir];   // (he is on a stair, or has the door at his back: anywhere about the room, then)
}
// where they may come out, at these distances from x: on whatever floor is there
const beside = (x, y, dxs) => dxs.map((dx) => x + dx).filter((q) => q > 40 && q < G.rw - 40).map((q) => [q, footing(q, y)]);
const ramp = (x, y) => { const a = Math.floor(x / TILE), b = Math.floor(y / TILE), r = G.room; for (const t of [r.at(a, b), r.at(a, b - 1)]) if (t === T.UP || t === T.DOWN) return true; return false; };   // the steps of a flight: nothing is stood on them
const ceil = (x, y) => { let q = y - 40; for (let n = 0; n < 36 && !solid(x, q); n++) q -= 8; return Math.max(8, q); };
// what the castle does to him in one of these never ends his journey: it takes a share of his life, and leaves him the last of it
function bruise(share, x) { const s = G.save; if (s.hp > s.hpMax * share + 1) hurtPlayer(0, x, { share }); else { const p = G.player; if (p.inv > 0) return; p.inv = 60; p.hurtT = 14; p.flash = 6; sfx('hurt'); } }
// one frame of an atlas as a flat shape with a lit edge, by way of one small canvas kept for it
let scratch = null;
function shape(ctx, sheet, name, x, y, flip, body, rim) {
  const a = ART.atlases[sheet], f = a && a.frames[name]; if (!f || !a.img || x < -90 || x > G.ww + 90) return; if (!scratch) { scratch = document.createElement('canvas'); scratch.width = 224; scratch.height = 176; }
  const c = scratch.getContext('2d'), w = Math.min(224, f.w), h = Math.min(176, f.h);
  for (const [col, ox] of [[rim, flip ? 1 : -1], [body, 0]]) { c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, 224, 176); c.save(); if (flip) { c.translate(w, 0); c.scale(-1, 1); } c.drawImage(a.img, f.x, f.y, w, h, 0, 0, w, h); c.restore(); c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, 224, 176);
    ctx.drawImage(scratch, 0, 0, w, h, Math.round(x) - (flip ? f.w - f.ox : f.ox) + ox, Math.round(y) - f.oy, w, h); }
}
// a small cold light: a lozenge with a bright heart in a ring that breathes, and a tail of flame over it
function wisp(ctx, x, y, t, dim = false) {
  x = Math.round(x); y = Math.round(y + (still() ? 0 : Math.sin(t * 0.08) * 2)); if (x < -16 || x > G.ww + 16) return; const c = dim ? COLD.slice(0, 4) : COLD.slice(1), k = still() ? 0 : (t >> 4) & 1;
  if (!dim) for (const [a, b, w, h] of [[-7 - k, -2, 1, 4], [7 + k, -2, 1, 4], [-2, -8 - k, 4, 1], [-2, 7 + k, 4, 1]]) px(ctx, x + a, y + b, w, h, COLD[1]);
  px(ctx, x - 4, y - 2, 9, 4, c[0]); px(ctx, x - 2, y - 4, 5, 8, c[0]); px(ctx, x - 3, y - 3, 7, 6, c[0]); px(ctx, x - 2, y - 2, 5, 4, c[1]); px(ctx, x - 1, y - 7 + k, 2, 4, c[1]); px(ctx, x - 1, y - 2, 3, 3, c[2]); px(ctx, x, y - 1, 1, 1, c[3]);
}
const beam = (ctx, x, y, h = 48) => { for (let j = 0; j < h; j += 2) if ((j + (still() ? 0 : G.tick >> 2)) % 6 < 4) px(ctx, x - 1, y - j - 2, j < 20 ? 3 : 2, 2, j < h / 2 ? GOLD[4] : GOLD[3]); };
const mark = (x, y, top, o = {}) => ({ x, y, top, k: 'do', main: true, ...o });
// the door farthest from where he came in, and the place on the floor before it
function farDoor(S) {
  const far = (d) => Math.abs(d.x + d.w / 2 - S.x0) + Math.abs(d.y + d.h - S.y0) * 0.6, d = G.room.doors.slice().sort((a, b) => far(b) - far(a))[0]; if (!d) return null;
  const west = d.x + d.w / 2 < G.rw / 2, x = west ? d.x + d.w + 26 : d.x - 26; return { k: 'goal', x, y: footing(x, d.y + d.h), w: 44, door: d };
}

export const GAMES = {
  duel: {
    title: 'THE CHALLENGE', text: 'ONE ANSWERS FOR THEM ALL. LAY HIM LOW BEFORE HE HAS TOUCHED YOU FOUR TIMES.', won: 'THE CHALLENGE IS ANSWERED',
    start(S) { S.touch = 0; S.step = 0; },
    tick(S, d, lv) {
      const p = G.player, m = S.mark, most = d.touches || 4;
      if (!m) {
        if (!S.tells.length && S.t > 30) { const [x, y] = facing(S, 260); call(S, { kind: pick(d.kinds), x, y, elite: true, life: d.life || 7, opt: { noCall: true } }, Math.max(0, Math.round(lv * 0.65) - 2), 80, (e) => { e.marked = true; S.mark = e; e.stun = 40; attackCue('tell'); }); }
        G.note = { text: 'SOMEONE COMES' }; return;
      }
      if (gone(m)) return finish(S, false, S.kneel ? { text: 'IT IS FINISHED' } : {});
      if (S.hitNow && !S.kneel && ++S.touch >= most) { leave(m); return lose(S, d.lost || 'HE BOWS, AND GOES', 'HE WILL STAND HERE AGAIN.'); }
      if (S.hitNow && !S.kneel) { m.cd = Math.max(m.cd || 0, 80); S.stand = 46; } if (S.stand > 0 && !S.kneel) { S.stand--; if (!m.mv && !m.tg) { lead(m, S.stand > 20 && Math.abs(p.x - m.x) < 120 ? -1.3 * (Math.sign(p.x - m.x) || 1) : 0, { drop: false }); m.face = Math.sign(p.x - m.x) || 1; } }   // he is a man of honour: a touch, and he gives ground and lets him find his feet
      if (S.kneel) {   // laid low: he goes down on his knee, and it is for him to say
        S.kneel++; lead(m, 0, { pose: 'hurt' }); m.at = Math.min(m.at, 5); const by = Math.abs(p.x - m.x) < 46 && Math.abs(p.y - m.y) < 20; G.note = { text: 'SPARE HIM, OR FINISH IT' };
        if (by) G.prompt = { x: m.x, y: m.y - 34, text: '↑ SPARE HIM' };
        if ((by && pressed.up && p.onGround && !p.atk) || S.kneel > 720) { leave(m); S.purse = 0; sfx('relic'); motes(m.x, m.y - 30, 12, ['#f7d868', '#fff6c4', '#c2e2ff']); return finish(S, false, { up: 1, text: 'HE IS SPARED' }); }
        return;
      }
      const k = m.hp / m.hpMax, step = k < 0.34 ? 2 : k < 0.67 ? 1 : 0;
      if (step > S.step) { S.step = step; m.stun = Math.max(m.stun || 0, 26); attackCue('tell'); spawnFx('spark', m.x, m.y - 40); G.banner = { text: step > 1 ? 'IN EARNEST NOW' : 'HE HAS YOUR MEASURE', t: 0 }; }
      if (S.step && m.cd > 0 && G.tick % (4 - S.step) === 0) m.cd--;   // each third of his life he gives less time between his blows
      if (k <= 0.16) { S.kneel = 1; S.purse = 8; m.mv = null; m.tg = null; sfx('groan'); G.shake = Math.max(G.shake, 3); return; }
      valve(S); G.note = { text: d.note || 'LAY HIM LOW', bar: [m.hp, m.hpMax], barK: 'kill', tally: 'TOUCHED ' + S.touch + ' OF ' + most };
    },
    marks: (S) => (S.mark && !gone(S.mark) ? [foeMark(S.mark, { main: true })] : []),
  },

  procession: {
    title: 'THE LAST PROCESSION', text: 'THEY ARE CARRYING ONE OF THEIR OWN OUT, AND HE IS NOT QUITE DEAD. DO NOT LET THE BIER THROUGH THE FAR DOOR.', won: 'THE BIER IS DOWN',
    start(S, d, lv) {
      const { r, dir, end } = ahead(S), p = G.player, to = end - dir * 44, x = p.x + dir * Math.min(340, Math.max(210, Math.abs(to - p.x) * 0.4));
      S.bier = sure({ ref: d.bier || 'chapel:scenery/hand_bier', x, y: footing(x, r[2]), to, from: x, dir, men: [], halt: 60 }); S.pace = Math.max(0.3, Math.min(0.62, Math.abs(to - x) / 2100));
      for (const dx of [-46, -18, 18, 46]) { const e = bring(S, { kind: pick(d.bearers), x: x + dx, y: r[2], life: d.life || 3, opt: { noSpoils: true } }, lv); if (e) { e.slotX = dx; e.bearer = true; S.bier.men.push(e); } } S.next = 200;
    },
    tick(S, d, lv) {
      const b = S.bier, men = b.men.filter((e) => !gone(e)), way = Math.abs(b.x - b.from) / Math.max(1, Math.abs(b.to - b.from));
      if (!S.turned && men.length === 1) {   // the last of them cannot carry it alone: he sets it down and turns round
        const m = men[0]; S.turned = m; m.bearer = false; m.marked = true; m.stun = 40; m.state = 'idle'; m.hpMax = Math.round(m.hpMax * 2.2); m.hp = m.hpMax; b.down = true; sfx('slam'); G.shake = Math.max(G.shake, 5); spawnFx('dust', b.x - 20, b.y); spawnFx('dust', b.x + 20, b.y); G.banner = { text: 'THE BIER IS DOWN', sub: 'THE LAST OF THEM TURNS ROUND.', t: 0 };
      }
      if (!men.length) return finish(S);
      if (S.turned) { valve(S); G.note = { text: 'PUT DOWN THE LAST BEARER', bar: [S.turned.hp, S.turned.hpMax], barK: 'kill' }; return; }
      if (men.some((e) => e.flash > 4)) b.halt = 26; if (b.halt > 0) b.halt--;   // a blow on any of them makes them all stop
      const v = b.halt > 0 ? 0 : (S.pace * [0, 0, 0.6, 0.8, 1][men.length]) * b.dir; b.x += v; b.y = footing(b.x, b.y);
      for (const e of men) { lead(e, 0, { pose: v ? 'walk' : 'idle' }); e.x = b.x + e.slotX; e.y = footing(e.x, b.y); e.face = b.dir; }
      if (Math.abs(b.x - b.to) < 4) { men.forEach(leave); return lose(S, d.lost || 'THEY ARE THROUGH THE DOOR', 'THEY WILL CARRY HIM OUT AGAIN.'); }
      const pts = beside(b.x, b.y, [-330, -270, 270, 330]);
      trickle(S, d, lv, pts, { every: way > 0.55 ? 90 : 130, max: men.length + (way > 0.55 ? 3 : 2), budget: 10 });
      G.note = { text: d.note || 'STOP THE BIER', kill: men.length, bar: [Math.max(0, 1 - way), 1] };
    },
    marks: (S) => (S.turned ? (gone(S.turned) ? [] : [foeMark(S.turned, { main: true })]) : S.bier.men.filter((e) => !gone(e)).map((e) => foeMark(e))).concat(foeMarks(S, true, 'minor').filter((q) => !S.bier.men.some((e) => !gone(e) && e.x === q.x))),
    draw(S, ctx, cx, cy) { const b = S.bier; piece(ctx, b.ref, { x: b.x, y: b.y - (b.down || b.halt > 0 || still() ? 0 : (G.tick >> 3) & 1) }, cx, cy); if (!b.down) { const x = Math.round(b.to - cx), y = Math.round(footing(b.to, b.y) - cy); for (let j = 0; j < 40; j += 4) px(ctx, x, y - j - 3, 2, 2, RED[(j + (still() ? 0 : G.tick >> 2)) % 3 ? 1 : 2]); } },
  },

  keystone: {
    title: 'THE KEYSTONE', text: 'IT IS ALL THAT HOLDS THE ROOF UP. TAKE IT, AND RUN BACK THE WAY YOU CAME.', won: 'OUT FROM UNDER',
    start(S, d) {
      const { r, dir, end } = ahead(S), x = end - dir * 74; S.dir = dir; S.prize = sure({ ref: d.ref || 'aqueduct:scenery/bell_keystone', x, y: footing(x, r[2]) }); S.rocks = [];
      const hx = Math.max(r[0] + 26, Math.min(r[1] - 26, S.x0)), door = G.room.doors.slice().sort((a, b) => Math.abs(a.x - S.x0) + Math.abs(a.y + a.h - S.y0) - Math.abs(b.x - S.x0) - Math.abs(b.y + b.h - S.y0))[0];
      S.goal = { k: 'goal', x: hx, y: footing(hx, r[2]), w: 52, door: door && Math.abs(door.x + door.w / 2 - hx) < 120 ? door : null, gone: true };
    },
    tick(S, d, lv) {
      const p = G.player, q = S.prize, k = S.dir, fall = (x, n) => { if (S.rocks.length < 34 && x > 20 && x < G.rw - 20) { const y1 = footing(x, q.y), y = ceil(x, y1); S.rocks.push({ x, y, y1, vy: 0, t: 0, n, s: irnd(0, 2) }); } };
      if (!S.took) {
        if (S.t % 90 === 0) { const x = p.x + rnd(-160, 160); spawnFx('dust', x, ceil(x, p.y) + 8); }   // it is only just holding
        G.note = { text: d.note || 'TAKE THE KEYSTONE' };
        if (Math.abs(p.x - q.x) < 16 && Math.abs(p.y - q.y) < 30) { S.took = S.t; S.front = q.x + k * 96; S.goal.gone = false; (G.sobj || (G.sobj = [])).push(S.goal); sfx('relic'); sfx('slam'); G.shake = Math.max(G.shake, 9); G.banner = { text: 'RUN', t: 0 }; for (let i = 0; i < 8; i++) spawnFx('spark', q.x + irnd(-12, 12), q.y - irnd(8, 40)); }
        return;
      }
      const t = S.t - S.took; if (t > 24) S.front -= k * (1.4 + Math.min(0.42, t / 1500));
      if (t % 4 === 0) fall(S.front - k * rnd(-6, 34), 4); if (t % 20 === 0) { sfx('thud'); G.shake = Math.max(G.shake, 2.5); }
      if (t > 40 && t % Math.max(24, 44 - (t >> 5)) === 0) fall(p.x - k * rnd(80, 210), 48);   // and here and there ahead of him: the dust comes down first
      for (const o of S.rocks) {
        if (++o.t < o.n) { if (o.t % 7 === 1) spawnFx('dust', o.x + irnd(-3, 3), o.y + 6 + o.t); continue; }
        o.vy = Math.min(6.4, o.vy + 0.32); o.y += o.vy; const bx = [o.x - 8, o.y - 12, 16, 14];
        if (!o.hit && overlap(hbox(p), bx)) { o.hit = true; bruise(0.07, o.x); }
        for (const e of S.foes) if (!gone(e) && Math.abs(e.x - o.x) < 14 && e.y - 46 < o.y && e.y > o.y - 12 && !(o.hits && o.hits.has(e))) { (o.hits = o.hits || new Set()).add(e); smite(e, Math.ceil(e.hpMax * 0.6), o.x, o.y); }
        if (o.y >= o.y1) { o.dead = true; debris(o.x, o.y1 - 4, 5, STONE.slice(1)); if (onScreen(o.x, o.y1, 20)) { spawnFx('dust', o.x, o.y1); if (o.n > 20) sfx('thud'); } }
      }
      S.rocks = S.rocks.filter((o) => !o.dead);
      if (d.pool && t > 120) trickle(S, d, lv, beside(p.x, p.y, [-k * 260, -k * 320]), { every: 170, max: 2, budget: 4 });
      if ((S.front - p.x) * k < -14) { G.shake = 9; bruise(0.12, p.x + k); return lose(S, d.lost || 'IT IS LOST UNDER THE FALL', 'SOMEONE WILL PROP IT UP AGAIN.'); }
      if (Math.abs(p.x - S.goal.x) < 28 && Math.abs(p.y - S.goal.y) < 40) return finish(S);
      G.note = { text: 'BACK THE WAY YOU CAME', bar: [Math.max(0, Math.min(240, (S.front - p.x) * k)), 240] };
    },
    marks: (S) => (S.took ? [mark(S.goal.x, S.goal.y - 30, S.goal.y - 66), ...foeMarks(S, true, 'minor')] : [mark(S.prize.x, S.prize.y - 20, S.prize.y - 52)]),
    draw(S, ctx, cx, cy) {
      const q = S.prize; if (!S.took) { draw(ctx, 'props', 'plinth', q.x - cx, q.y - cy); if (!piece(ctx, q.ref, { x: q.x, y: q.y - 15 }, cx, cy)) wisp(ctx, q.x - cx, q.y - 24 - cy, G.tick); if (G.tick % 40 === 0) spawnFx('spark', q.x + irnd(-8, 8), q.y - 20 - irnd(0, 12)); return; }
      const ROCK = [[16, 12], [12, 10], [20, 13]]; for (const o of S.rocks) { const [w, h] = ROCK[o.s], x = Math.round(o.x - cx - w / 2), y = Math.round(o.y - cy - h); if (x < -24 || x > G.ww + 4) continue;
        if (o.t < o.n) { if (o.n > 20) for (const s of [-1, 1]) px(ctx, o.x - cx + s * (12 - Math.round((6 * o.t) / o.n)) - 2, o.y1 - cy - 2, 5, 2, RED[2]); continue; }   // where it will land
        px(ctx, x + 2, y, w - 4, h, STONE[0]); px(ctx, x, y + 2, w, h - 4, STONE[0]); px(ctx, x + 2, y + 1, w - 4, h - 2, STONE[2]); px(ctx, x + 1, y + 3, w - 2, h - 6, STONE[2]); px(ctx, x + 3, y + 1, w - 8, 2, STONE[4]); px(ctx, x + 2, y + 3, 3, h - 8, STONE[3]); px(ctx, x + w - 6, y + h - 4, 4, 2, STONE[1]); px(ctx, x + (w >> 1), y + 5, 1, h - 8, STONE[1]); }
      const f = Math.round(S.front - cx); for (let i = 0; i < 9; i++) { const x = f + S.dir * (i * 16 + 4), y = still() ? 60 + i * 20 : (G.tick * 3 + i * 61) % (G.wh + 40); px(ctx, x, y - 40, 2, 9, STONE[2]); px(ctx, x + 6, y - 90, 1, 6, STONE[3]); }   // the dust of it coming on
    },
  },

  souls: {
    title: 'THE FIVE LIGHTS', text: 'THE LAMP HAS LOST ITS LIGHTS. BRING THEM HOME BEFORE THE BELL. A BLOW WILL SHAKE ONE LOOSE.', won: 'THE LAMP IS LIT',
    start(S, d) {
      const p = G.player, r = runOf(p.x, p.y) || [p.x, p.x, p.y], x = Math.max(r[0] + 40, Math.min(r[1] - 40, p.x)); S.lamp = sure({ ref: d.lamp || 'stacks:scenery/floor_lantern', x, y: footing(x, r[2]) });
      S.L = (d.lights || []).map(([a, b], i) => { const y = (floorAt(a, b - 60, b + 60) ?? b) - 44; return { x: a, y, hx: a, hy: y, st: 0, t: i * 23 }; }); if (!S.L.length) S.L = spread(S, 5, 60, 120).map((q, i) => ({ x: q.x, y: q.y - (i & 1 ? 76 : 44), hx: q.x, hy: q.y - (i & 1 ? 76 : 44), st: 0, t: i * 23 }));
      S.next = 120; S.home = 0;
    },
    tick(S, d, lv) {
      const p = G.player, has = S.L.filter((q) => q.st === 1), time = d.time || 3300, left = time - S.t;
      if (S.hitNow && has.length) { const q = has[has.length - 1]; q.st = 3; sfx('orbIn'); spawnFx('spark', q.x, q.y); }
      let i = 0; for (const q of S.L) {
        q.t++; if (q.st === 0 && Math.abs(q.x - p.x) < 18 && Math.abs(q.y - (p.y - 30)) < 36 && !p.dead && !(p.hurtT > 0)) { q.st = 1; sfx('orbTake'); motes(q.x, q.y, 5, COLD.slice(2)); }
        if (q.st === 1) { i++; const tx = p.x - p.face * (12 + i * 9), ty = p.y - 34 - (i & 1) * 9; q.x += (tx - q.x) * 0.16; q.y += (ty - q.y) * 0.16; }
        if (q.st === 3) { const dx = q.hx - q.x, dy = q.hy - q.y, l = Math.hypot(dx, dy); if (l < 4) { q.st = 0; q.x = q.hx; q.y = q.hy; } else { q.x += (dx / l) * 3; q.y += (dy / l) * 3; } }
      }
      const L = S.lamp; if (has.length && Math.abs(p.x - L.x) < 26 && Math.abs(p.y - L.y) < 44) { for (const q of has) q.st = 2; S.home += has.length; S.lit = 40; sfx('orbChime'); motes(L.x, L.y - 28, 6 + has.length * 3, COLD.slice(2)); }
      if (S.lit > 0) S.lit--; if (S.home >= S.L.length) return finish(S);
      if (left <= 0) return lose(S, d.lost || 'THE LIGHTS HAVE GONE OUT', 'THEY WILL BE HANGING THERE AGAIN.');
      const pts = d.points || beside(p.x, p.y, [-300, -240, 240, 300]); trickle(S, d, lv, pts, { every: Math.round((d.every || 150) * (1 - 0.13 * has.length)), max: (d.max || 3) + (S.home > 2 ? 1 : 0), budget: 16 });   // the more he carries, the more of them it draws
      if (left <= 600 && left % 60 === 0) sfx('tick');
      G.note = { text: has.length ? 'BRING THEM TO THE LAMP' : d.note || 'GATHER THE LIGHTS', tally: S.home + ' OF ' + S.L.length + ' HOME', timer: secs(left) };
    },
    marks: (S) => { const has = S.L.some((q) => q.st === 1), L = S.lamp; return [...S.L.filter((q) => q.st === 0).map((q) => mark(q.x, q.y, q.y - 12, { main: false })), ...(has ? [mark(L.x, L.y - 20, L.y - 48)] : []), ...foeMarks(S, true, 'minor')]; },
    draw(S, ctx, cx, cy) { const L = S.lamp; piece(ctx, L.ref, L, cx, cy); for (let i = 0; i < S.L.length; i++) { const a = i * 1.26 + (still() ? 0 : G.tick * 0.03); if (i < S.home) wisp(ctx, L.x - cx + Math.cos(a) * 13, L.y - 34 - cy + Math.sin(a) * 5, G.tick + i * 20, true); } if (S.lit > 0) ringOf(ctx, L.x - cx, L.y - 30 - cy, 10 + (40 - S.lit), COLD[1], COLD[3], 16); for (const q of S.L) if (q.st !== 2) wisp(ctx, q.x - cx, q.y - cy, q.t); },
  },

  tide: {
    title: 'THE WATER RISES', text: 'THE SLUICES ARE OPEN AND THE DOORS ARE SHUT. CLIMB TO THE WHEEL AND TURN IT.', won: 'THE WATER IS FALLING',
    start(S, d) {
      const r = G.room, p = G.player, [wx, wy] = d.wheel; S.wheel = { x: wx, y: footing(wx, wy), turn: 0 }; let base = 0; for (let x = 32; x < G.rw - 32; x += 16) for (let y = G.rh - 40; y > G.rh - 200; y -= 16) if (!solid(x, y)) { base = Math.max(base, y); break; }
      S.y0 = S.y = floorAt(p.x, base - 60, G.rh) ?? G.rh - 32; S.rate = (S.y0 - S.wheel.y + 24) / (d.time || 1800); S.air = 150;
      let x0 = 0, x1 = r.w - 1; const ty = Math.floor(S.y0 / TILE) - 2; while (x0 < r.w && solid(x0 * TILE + 8, ty * TILE)) x0++; while (x1 > 0 && solid(x1 * TILE + 8, ty * TILE)) x1--;
      S.water = { kind: 'water', wade: true, scen: true, x0, x1, y0: S.y / TILE, y1: Math.ceil(S.y0 / TILE) - 1 }; (r.liquids || (r.liquids = [])).push(S.water); S.next = 160; sfx('drain');
    },
    tick(S, d, lv) {
      const p = G.player, w = S.wheel; if (S.t > 140) S.y -= S.rate * (S.y > p.y + 260 ? 1.7 : 1); S.y = Math.max(w.y - 20, S.y); S.water.y0 = Math.round(S.y) / TILE; if (S.t % 150 === 0) sfx('drain');   // far below him it comes on faster
      const under = p.y - S.y > 46; S.air = under ? S.air - 1 : Math.min(150, S.air + 4); if (under && S.t % 12 === 0) spawnFx('spark', p.x + irnd(-4, 4), p.y - 48);
      if (S.air <= 0) return lose(S, d.lost || 'THE WATER HAS THE ROOM', 'IT DRAINS AWAY, AND YOU WITH IT.');
      const by = p.onGround && !p.atk && Math.abs(p.x - w.x) < 24 && Math.abs(p.y - w.y) < 14, hold = by && rawHeld('up') && !S.hitNow; root(hold);
      if (hold) { p.vx = 0; w.turn++; if (w.turn % 12 === 1) sfx('wheel'); if (w.turn >= 80) return finish(S); } else { w.turn = Math.max(0, w.turn - 0.5); if (by) G.prompt = { x: w.x, y: w.y - 30, text: 'HOLD ↑ TO TURN THE WHEEL' }; }
      trickle(S, d, lv, (d.points || []).filter(([, y]) => y < S.y - 30 && y < p.y + 60), { every: d.every || 170, max: d.max || 2, budget: 8 });
      G.note = under ? { text: 'UP, OUT OF THE WATER', bar: [S.air, 150], barK: 'kill' } : { text: d.note || 'CLIMB TO THE WHEEL', bar: [Math.max(0, Math.min(400, S.y - p.y + 46)), 400] };
    },
    after(S) { if (!S.water) return; S.y += 5; S.water.y0 = Math.round(S.y) / TILE; if (S.y >= S.y0) this.clean(S); },
    clean(S) { const L = G.scenRoom && G.scenRoom.liquids; if (L && S.water) { const i = L.indexOf(S.water); if (i >= 0) L.splice(i, 1); } S.water = null; },
    marks: (S) => [mark(S.wheel.x, S.wheel.y - 30, S.wheel.y - 62), ...foeMarks(S, true, 'minor')],
    draw(S, ctx, cx, cy) {   // the wheel on its post, seen flat on: eight spokes that come round by turns
      const w = S.wheel, x = Math.round(w.x - cx), y = Math.round(w.y - 36 - cy), a0 = w.turn * 0.12; if (x < -30 || x > G.ww + 30) return; px(ctx, x - 3, y, 7, 36, STONE[0]); px(ctx, x - 2, y, 5, 36, STONE[2]); px(ctx, x - 2, y, 1, 36, STONE[3]); px(ctx, x - 7, y + 32, 15, 4, STONE[1]); px(ctx, x - 7, y + 32, 15, 1, STONE[3]);
      for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; px(ctx, x + Math.cos(a) * 13 - 1, y + Math.sin(a) * 13 - 1, 3, 3, INK); } for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; px(ctx, x + Math.cos(a) * 13, y + Math.sin(a) * 13, 2, 2, Math.sin(a) + Math.cos(a) < -0.4 ? '#cf6a3a' : '#8e3e26'); }
      for (let k = 0; k < 6; k++) { const a = a0 + (k / 6) * Math.PI * 2; for (let q = 3; q < 17; q += 2) px(ctx, x + Math.cos(a) * q, y + Math.sin(a) * q, 2, 2, q > 13 ? GOLD[3] : '#5c2220'); } px(ctx, x - 2, y - 2, 5, 5, GOLD[2]); px(ctx, x - 1, y - 1, 2, 2, GOLD[4]); if (w.turn > 0) wbar(ctx, x - 10, y - 26, 20, w.turn, 80, GOLD); beam(ctx, x + 22, y + 36, 30);
    },
  },

  lost: {
    title: 'THE LOST ONE', text: 'IT GOES WHERE YOU GO, STEP FOR STEP. SEE IT TO THE FAR DOOR BEFORE THEY PUT OUT ITS THREE LIGHTS.', won: 'IT HAS FOUND THE DOOR',
    start(S, d) {
      const p = G.player, { r, dir } = ahead(S), x = p.x + dir * Math.min(150, Math.abs((dir > 0 ? r[1] : r[0]) - p.x) * 0.4); need('folk_wander'); S.soul = { x, y: footing(x, r[2]), lights: 3, face: -dir, safe: 0, with: false, go: false }; S.path = []; S.far = farDoor(S) || { x: dir > 0 ? r[1] - 40 : r[0] + 40, y: r[2], w: 44, door: null };
      S.goal = { ...S.far, k: 'goal', hit: () => {} }; (G.sobj || (G.sobj = [])).push(S.goal); S.prey = { x, y: S.soul.y, w: 18, dead: false, hit: () => dim(S) }; S.next = 90;
    },
    tick(S, d, lv) {
      const p = G.player, s = S.soul, k = S.path; if (s.safe > 0) s.safe--;
      if (!s.with) { if (Math.abs(p.x - s.x) < 34 && Math.abs(p.y - s.y) < 40) { s.with = true; sfx('orbChime'); motes(s.x, s.y - 30, 8, COLD.slice(2)); } G.note = { text: 'GO TO IT' }; return; }
      const e = k[k.length - 1] || [s.x, s.y]; if (Math.hypot(p.x - e[0], p.y - e[1]) > 2.4 && k.length < 900) { const n = Math.max(1, Math.round(Math.hypot(p.x - e[0], p.y - e[1]) / 2)); for (let i = 1; i <= Math.min(n, 60); i++) k.push([e[0] + ((p.x - e[0]) * i) / n, e[1] + ((p.y - e[1]) * i) / n]); }
      s.go = false; if (k.length > (Math.abs(p.x - S.goal.x) < 60 ? 2 : 15) && (S.t & 3)) { const q = k.shift(); if (Math.abs(q[0] - s.x) > 0.4) s.face = Math.sign(q[0] - s.x); s.x = q[0]; s.y = q[1]; s.go = true; }   // his own steps, a little slower than he took them
      S.prey.x = s.x; S.prey.y = s.y; for (const f of S.foes) if (f.goal === S.prey && f.calm > G.tick + 60) f.calm = G.tick + 60;   // struck, they come back to it soon
      S.lit = (S.lit || 0) + 1; const left = (d.time || 4200) - S.lit; if (left <= 0) s.lights = 0; if (left <= 600 && left % 60 === 0) sfx('tick');   // they burn down by themselves, too
      if (s.lights <= 0) { spawnFx('burst_big', s.x, s.y - 28); return lose(S, d.lost || 'ITS LIGHTS ARE OUT', 'IT WILL BE WAITING WHERE YOU FOUND IT.'); }
      if (Math.abs(s.x - S.goal.x) < 34 && Math.abs(s.y - S.goal.y) < 50) { motes(s.x, s.y - 30, 16, COLD.slice(2)); return finish(S); }
      const way = Math.abs(s.x - S.goal.x), pts = beside(s.x, s.y, [-320, -270, -190, 190, 270, 320]).filter(([x]) => Math.abs(x - S.goal.x) > 120); valve(S);
      trickle(S, d, lv, pts, { every: way < 500 ? 100 : 140, max: way < 500 ? 4 : 3, budget: 14, opt: { goal: S.prey } });
      G.note = { text: d.note || 'SEE IT TO THE FAR DOOR', tally: s.lights + (s.lights === 1 ? ' LIGHT LEFT' : ' LIGHTS LEFT'), ...(left < 1200 ? { timer: secs(left) } : {}) };
    },
    end(S) { if (S.prey) S.prey.dead = true; for (const e of S.foes) e.goal = null; },
    marks: (S) => [mark(S.soul.x, S.soul.y - 30, S.soul.y - 74, { main: !S.soul.with, on: S.soul.with }), ...(S.soul.with ? [mark(S.goal.x, S.goal.y - 30, S.goal.y - 66)] : []), ...foeMarks(S, true)],
    draw(S, ctx, cx, cy) {
      const s = S.soul, A = ART.atlases.folk_wander, W = A && A.who && A.who[S.def.who || 'lark'], x = s.x - cx, y = s.y - cy - (still() ? 3 : 3 + Math.round(Math.sin(G.tick * 0.05) * 2));
      if (W) { twoTone('folk_wander', 'lostsoul', '#a6cdf4', '#3d6cc0', 84); const an = W[s.go ? 'walk' : 'idle'] || W.idle, i = animAt({ ...an, loop: true }, G.tick)[0]; if (!(s.safe > 30 && (G.tick >> 2) & 1)) draw(ctx, 'folk_wander', an.frames[i], x, y, s.face < 0, 'lostsoul'); } else wisp(ctx, x, y - 26, G.tick);
      for (let i = 0; i < 3; i++) { const a = i * 2.09 + (still() ? 0 : G.tick * 0.035); if (i < s.lights) wisp(ctx, x + Math.cos(a) * 17, y - 30 + Math.sin(a) * 8, G.tick + i * 30); }
    },
  },

  shadow: {
    title: 'YOUR OWN SHADOW', text: 'IT GOES WHERE YOU WENT AND DOES WHAT YOU DID. KEEP OUT OF ITS WAY, AND BREAK THE GLASSES IT LIVES IN.', won: 'THE GLASSES ARE BLIND',
    start(S, d) { S.log = []; S.lag = 92; S.touch = 0; S.G = spread(S, d.glasses || 3, 60, 150, 90).map((q) => sure({ ref: d.ref || 'mirrors:large/lg_cheval_glass', x: q.x, y: q.y, hp: S.def.hp || 4 })); for (const g of S.G) kitPic('mirrors:scenery/sf_glass_frame', G.room.theme); S.n = S.G.length; },
    tick(S, d) {
      const p = G.player, A = ART.atlases.hero.anims[shownName(p)]; if (A) { const n = A.frames[animAt(A, shownT(p))[0]]; S.log.push({ n, s: ART.atlases.hero.frames[n] ? 'hero' : 'hero_moves', x: p.x, y: p.y, f: p.face < 0, a: attackBox(p) }); }
      while (S.log.length > S.lag) S.log.shift(); const s = S.dark = S.log.length >= S.lag ? S.log[0] : null;
      if (s && !(p.inv > 0) && (overlap(hbox(p), [s.x - 5, s.y - 44, 10, 42]) || (s.a && overlap(hbox(p), s.a)))) { S.touch++; bruise(0.08, s.x); sfx('cast'); motes(p.x, p.y - 28, 10, VIOLET.slice(2)); S.log = []; S.dark = null; if (S.touch >= 5) return lose(S, d.lost || 'YOUR SHADOW HAS YOU', 'IT GOES BACK INTO THE GLASS, AND WAITS.'); }   // it starts again from where he is thrown
      for (const g of S.G) if (g.hp > 0) { if (g.hurt > 0) g.hurt--; const h = struck(g); if (h) { g.hp -= h; g.hurt = 10; sfx('candle'); const m = kitMeta(g.ref, G.room.theme), t = g.y - (m ? m.h * 0.6 : 40); debris(g.x, t, 5, ['#c2e2ff', '#93a3b8', '#74a8e8']);
        if (g.hp <= 0) { sfx('orbBurst'); G.shake = Math.max(G.shake, 5); debris(g.x, t, 18, ['#c2e2ff', '#ffffff', '#93a3b8', '#74a8e8']); spawnFx('burst_big', g.x, t); S.lag -= 11; if (S.G.some((q) => q.hp > 0)) G.banner = { text: 'IT COMES ON CLOSER', t: 0 }; } } }
      const left = S.G.filter((g) => g.hp > 0).length; if (!left) { if (s) { motes(s.x, s.y - 26, 20, VIOLET); spawnFx('burst_big', s.x, s.y - 26); } return finish(S); }
      G.note = { text: d.note || 'BREAK THE GLASSES', do: left, tally: 'CAUGHT ' + S.touch + ' OF 5' };
    },
    marks: (S) => S.G.filter((g) => g.hp > 0).map((g) => { const m = kitMeta(g.ref, G.room.theme), h = m ? m.h : 60; return mark(g.x, g.y - h / 2, g.y - h - 3, { main: false }); }),
    draw(S, ctx, cx, cy) {
      for (const g of S.G) piece(ctx, g.hp > 0 ? g.ref : 'mirrors:scenery/sf_glass_frame', g, cx, cy, g.hurt > 0 ? (g.hurt & 2 ? 1 : -1) : 0);
      const s = S.dark; if (!s) { const k = S.log[0]; if (k && S.log.length > S.lag - 34 && !still()) ringOf(ctx, k.x - cx, k.y - 26 - cy, (S.lag - S.log.length) * 0.9 + 4, VIOLET[1], VIOLET[3], 14); return; }   // where it will stand up
      const o = S.log[9]; if (o && !still()) shape(ctx, o.s, o.n, o.x - cx, o.y - cy, o.f, VIOLET[0], VIOLET[0]); shape(ctx, s.s, s.n, s.x - cx, s.y - cy, s.f, '#0a0714', VIOLET[3]); px(ctx, s.x - cx + (s.f ? -5 : 3), s.y - 46 - cy, 2, 1, VIOLET[4]);
    },
  },

  wager: {
    title: 'THE DEAD MAN\'S WAGER', text: 'THE PURSE GOES UNDER ONE CHEST OF THE THREE. FOLLOW IT, AND THE STAKE IS YOURS TO TAKE OR TO PLAY AGAIN.', won: 'THE HOUSE PAYS',
    start(S, d, lv) { const { r, dir, end } = ahead(S), p = G.player, q = level(r, Math.round(p.x + dir * Math.max(200, Math.min(300, Math.abs(end - p.x) * 0.5))), 128); S.mid = q.x; S.y = q.y; S.at = [0, 1, 2]; S.round = 0; S.stake = 0; S.st = 'meet'; S.k = 0; call(S, { kind: d.dealer || 'jackofclubs', x: S.mid + dir * 112, y: S.y, opt: { noSpoils: true, harmless: true, untargetable: true } }, lv, 60, (e) => { S.man = e; }); },
    tick(S, d) {
      const p = G.player, spot = (i) => S.mid + (i - 1) * 54, to = (s) => { S.st = s; S.k = 0; }; S.k++; if (S.man && !gone(S.man)) { lead(S.man, 0); S.man.face = Math.sign(p.x - S.man.x) || 1; S.man.untargetable = true; }
      const near = p.onGround && !p.atk && Math.abs(p.y - S.y) < 16, words = ['ONE PURSE', 'TWO PURSES', 'THE HOUSE\'S OWN'];
      if (S.ran > 4400 && S.st !== 'end') { if (S.stake) return this.pay(S); return lose(S, 'HE IS TIRED OF WAITING', 'HE WILL DEAL AGAIN.'); }
      if (S.st === 'meet') { G.note = { text: 'THE GAME IS LAID. COME TO THE CHESTS' }; if (near && Math.abs(p.x - S.mid) < 130 && S.k > 40) { S.win = irnd(0, 2); to('show'); sfx('coin'); } return; }
      if (S.st === 'show') { G.note = { text: 'MARK IT WELL', tally: 'ROUND ' + (S.round + 1) + ' OF 3' }; if (S.k > 84) { S.swaps = [5, 7, 9][S.round]; S.dur = [32, 23, 16][S.round]; S.sw = null; to('mix'); sfx('door'); } return; }
      if (S.st === 'mix') {
        G.note = { text: 'FOLLOW THE PURSE', tally: 'ROUND ' + (S.round + 1) + ' OF 3' };
        if (!S.sw) { if (!S.swaps) { to('pick'); return; } const a = irnd(0, 2), b = (a + irnd(1, 2)) % 3; S.sw = { a, b, t: 0 }; S.swaps--; sfx('step'); }
        else if (++S.sw.t >= S.dur) { const { a, b } = S.sw, q = S.at[a]; S.at[a] = S.at[b]; S.at[b] = q; S.sw = null; }   // at[i]: the place chest i stands in
        return;
      }
      if (S.st === 'pick') {
        G.note = { text: 'WHICH OF THE THREE', tally: 'ROUND ' + (S.round + 1) + ' OF 3' }; const i = near ? [0, 1, 2].find((q) => Math.abs(p.x - spot(S.at[q])) < 20) : undefined; if (i === undefined) return; G.prompt = { x: spot(S.at[i]), y: S.y - 30, text: '↑ THIS ONE' };
        if (pressed.up) { S.chose = i; to('open'); sfx('chest'); } return;
      }
      if (S.st === 'open') {
        const good = S.chose === S.win; G.note = { text: good ? 'IT IS THERE' : 'IT IS EMPTY' }; if (S.k === 16) { sfx(good ? 'coin' : 'deny'); if (good) for (let j = 0; j < 6; j++) spawnFx('spark', spot(S.at[S.chose]) + irnd(-10, 10), S.y - 16 - irnd(0, 14)); }
        if (S.k < 70) return; if (!good) return lose(S, d.lost || 'THE HOUSE WINS', 'HE WILL DEAL AGAIN WHEN YOU COME BACK.');
        S.stake = ++S.round; if (S.round >= 3) return this.pay(S); to('offer'); return;
      }
      if (S.st === 'offer') {
        G.note = { text: 'TAKE THE STAKE, OR PLAY AGAIN', tally: words[S.stake - 1] + ' ON THE TABLE' }; const m = S.man && !gone(S.man) ? S.man.x : S.mid + 112;
        if (near && Math.abs(p.x - m) < 30) { G.prompt = { x: m, y: S.y - 34, text: '↑ TAKE THE STAKE' }; if (pressed.up) return this.pay(S); } else if (near && Math.abs(p.x - S.mid) < 74) { G.prompt = { x: S.mid, y: S.y - 30, text: '↑ PLAY AGAIN' }; if (pressed.up) { S.win = irnd(0, 2); to('show'); sfx('coin'); } }
      }
    },
    end(S) { leave(S.man); },
    pay(S) { const k = S.stake; S.purse = [0, 5, 9, 16][k]; S.hits = Math.max(1, S.hits); return finish(S, false, k === 1 ? { poor: true, text: 'YOU TAKE THE STAKE' } : k === 2 ? { text: 'YOU TAKE THE STAKE' } : { up: 2 }); },   // (nothing here can touch him: no purse is doubled for that)
    marks: (S) => (S.st === 'meet' || S.st === 'pick' ? [mark(S.mid, S.y - 14, S.y - 44)] : S.st === 'offer' ? [mark(S.mid, S.y - 14, S.y - 44, { main: false }), ...(S.man && !gone(S.man) ? [{ ...foeMark(S.man), k: 'do' }] : [])] : []),
    draw(S, ctx, cx, cy) {
      const L = [0, 1, 2].map((i) => { let x = S.mid + (S.at[i] - 1) * 54, y = 0; const w = S.sw; if (w && (i === w.a || i === w.b)) { const o = i === w.a ? w.b : w.a, q = w.t / S.dur, e = q * q * (3 - 2 * q); x += (S.at[o] - S.at[i]) * 54 * e; y = Math.round(Math.sin(q * Math.PI) * (i === w.a ? 5 : -7)); } return { i, x, y }; }).sort((a, b) => a.y - b.y);
      px(ctx, S.mid - 86 - cx, S.y - 1 - cy, 172, 1, GOLD[1]);
      for (const c of L) { const open = (S.st === 'show' && c.i === S.win && S.k > 10 && S.k < 66) || (S.st === 'open' && (c.i === S.chose || (S.k > 34 && c.i === S.win))), f = !open ? 0 : S.st === 'show' ? Math.min(5, Math.min(S.k - 10, 66 - S.k) >> 2) : Math.min(5, S.k >> 2), x = c.x - cx, y = S.y + c.y - cy; draw(ctx, 'props', `chest_black_${f}`, x, y); if (open && c.i === S.win && f > 2) { px(ctx, x - 6, y - 16, 12, 3, GOLD[3]); px(ctx, x - 4, y - 18, 8, 2, GOLD[4]); px(ctx, x - 1, y - 19, 3, 1, GOLD[5]); } }
    },
  },

  thief: {
    title: 'STOP, THIEF', text: 'IT HAS THE PRIZE AND IT WILL NOT FIGHT. CUT IT OFF, AND SHAKE IT LOOSE BEFORE IT FINDS THE DOOR.', won: 'IT DROPS THE LOT',
    start(S) { S.left = 5; S.dir = 0; S.safe = 0; },
    tick(S, d, lv) {
      const p = G.player, m = S.mark, time = d.time || 2700;
      if (!m) { if (!S.tells.length && S.t > 24) { const [x, y, dir] = facing(S, 320); call(S, { kind: pick(d.kinds), x, y, opt: { noSpoils: true, untargetable: true, harmless: true } }, lv, 50, (e) => { S.mark = e; e.marked = true; S.dir = dir; S.t0 = S.t; }); } G.note = { text: 'WHO IS THERE' }; return; }
      if (gone(m)) return finish(S); const left = time - (S.t - S.t0), dx = p.x - m.x, ad = Math.abs(dx), level = Math.abs(p.y - m.y) < 60; m.untargetable = true; m.harmless = true; if (S.safe > 0) S.safe--;
      const box = { key: m, x: m.x, y: m.y, w: 24, h: 44 }, h = S.safe ? 0 : struck(box);
      if (h) {   // shaken: coin flies out of it, and it is off again faster than before
        S.left--; S.safe = 46; m.flash = 8; sfx('hit'); sfx('coin'); G.shake = Math.max(G.shake, 2); spawnFx('burst_big', m.x, m.y - 24); for (let i = 0; i < 3; i++) G.drops.push({ type: 'coin', x: m.x, y: m.y - 24, vx: rnd(-1.4, 1.4), vy: -rnd(2, 3.4), t: 0, rest: false, v: irnd(2, 5) + roomLv(G.room) });
        if (S.left <= 0) { m.untargetable = false; clearFoe(m); return finish(S); } S.dir = Math.sign(m.x - p.x) || 1;
      }
      if (S.safe > 30) { lead(m, 0, { pose: 'hurt' }); }
      else {
        const v = [2.2, 2.12, 2.02, 1.92, 1.8][S.left - 1] || 1.8, facing = Math.sign(dx) === S.dir, run = ad < 240 || S.go > 0; if (ad < 240) S.go = 50; else if (S.go > 0) S.go--;
        const up = m.pv === undefined && level && ad < 58 && (facing || S.wall) ? 4.9 : 0; if (up && S.wall) { S.dir = Math.sign(dx) || -S.dir; S.wall = false; }   // cut off, or cornered: over his head
        if (S.wall && !up) { lead(m, 0); m.face = Math.sign(dx) || 1; if (ad > 420) S.wall = false; }
        else { const r = lead(m, run || up ? S.dir * (up ? 2.7 : v) : 0, { hop: up, gait: 'flee' }); if (!run) m.face = Math.sign(dx) || 1; if (r) { if (ad > 150 && facing === false) S.wall = true; else if (ad > 150) S.dir = -S.dir; else S.wall = true; } }
      }
      if (left <= 0) { leave(m); return lose(S, d.lost || 'GONE, AND THE PRIZE WITH IT', 'IT WILL BE BACK FOR MORE.'); } if (left <= 600 && left % 60 === 0) sfx('tick');
      G.note = { text: d.note || 'CUT IT OFF', bar: [S.left, 5], barK: 'kill', timer: secs(left) };
    },
    marks: (S) => (S.mark && !gone(S.mark) ? [foeMark(S.mark, { main: true })] : []),
    draw(S, ctx, cx, cy) { const m = S.mark; if (!m || gone(m)) return; const x = Math.round(m.x - m.face * 9 - cx), y = Math.round(m.y - 26 - cy); px(ctx, x - 5, y - 2, 11, 9, INK); px(ctx, x - 4, y - 1, 9, 7, '#6e4312'); px(ctx, x - 4, y - 1, 4, 3, '#a8721c'); px(ctx, x - 2, y - 4, 5, 3, INK); px(ctx, x - 1, y - 3, 3, 1, GOLD[4]); if (S.safe > 0 && (G.tick >> 2) & 1) ringOf(ctx, m.x - cx, m.y - 22 - cy, 22, GOLD[2], GOLD[4], 12); },   // the sack on its back
  },

  dance: {
    title: 'THE PAVANE', text: 'THEY MOVE ONLY WHEN YOU MOVE. CUT DOWN EVERY DANCER BEFORE THE TUNE RUNS OUT.', won: 'THE FLOOR IS CLEAR',
    start(S, d, lv) { S.part = 0; S.pour = spread(S, d.n || 4, 40).map((q, i) => ({ kind: d.pool[i % d.pool.length], life: 1.7, ...q })); S.over = 0; },
    tick(S, d, lv) {
      const p = G.player, time = d.time || 4200, left = time - S.t; pour(S, lv, null, 6); const n = coming(S) + S.pour.length;
      if (!n && S.t > 80) { if (++S.part > 2) return finish(S); S.pour = spread(S, (d.n || 4) + (S.part > 1 ? 1 : 0), 40).map((q, i) => ({ kind: d.pool[(i + 1) % d.pool.length], life: 1.7, ...q })); G.banner = { text: S.part > 1 ? 'THE LAST MEASURE' : 'THE SECOND MEASURE', sub: 'THEY ARE SLOWER TO STAND STILL.', t: 0 }; sfx('rise'); }
      const stir = Math.abs(p.vx) > 0.3 || !p.onGround || !!p.atk || p.hurtT > 0 || p.state === 'dash' || p.state === 'slide'; S.over = stir ? [5, 14, 24][S.part] : Math.max(0, S.over - 1); const go = S.over > 0;
      for (const e of S.foes) { if (gone(e)) continue; if (go) { e.hold = undefined; continue; } if (e.hold === undefined) e.hold = e.at; e.at = e.hold; e.stun = 2; }   // held as they stand, a hop or a blow half made
      for (const s of G.foeShots || []) if (!go) { s.x -= s.vx || 0; s.y -= s.vy || 0; s.t--; }
      S.go = go; if (go && ++S.beat % 26 === 0) sfx('orbChime'); S.beat = S.beat || 0; if (left <= 600 && left % 60 === 0) sfx('tick'); if (go) valve(S);
      if (left <= 0) return lose(S, d.lost || 'THE TUNE IS OVER', 'THEY WILL TAKE THE FLOOR AGAIN.');
      G.note = { text: go ? d.note || 'CUT DOWN THE DANCERS' : 'THEY WAIT FOR YOU', kill: n, timer: secs(left) };
    },
    marks: (S) => foeMarks(S, false),
    draw(S, ctx, cx, cy) { if (S.go) return; for (const e of S.foes) if (!gone(e)) for (const s of [-1, 1]) { px(ctx, e.x + s * 13 - 2 - cx, e.y - 2 - cy, 5, 1, COLD[2]); px(ctx, e.x + s * 15 - cx, e.y - 5 - cy, 1, 3, COLD[1]); } },   // a cold mark at the feet of each while they stand
  },

  breath: {
    title: 'THE ONE THAT BREATHES', text: 'ONE OF THESE IS NOT STONE, AND IT MOVES WHEN YOU LOOK AWAY. STRIKE ONLY THAT ONE.', won: 'THE REST ARE STONE',
    start(S, d) { need(packOf(d.kind)); S.F = spread(S, 6, 50, 74).map((q, i) => ({ ...q, x0: q.x, w: 20, h: 52, face: i & 1 ? 1 : -1, i })); S.found = 0; S.wrong = 0; this.wake(S); },
    wake(S) { const L = S.F.filter((f) => !f.dead && f !== S.live), p = G.player, far = L.filter((f) => Math.abs(f.x - p.x) > 150); S.live = pick(far.length ? far : L); S.rest = 90; S.puff = 60; },
    tick(S, d, lv) {
      const p = G.player, f = S.live, seen = f && Math.sign(f.x - p.x) === p.face && onScreen(f.x, f.y - 20, 0), time = d.time || 4200, left = time - S.t; if (S.rest > 0) S.rest--; S.puff++;
      if (f && !seen && !S.rest) {   // his back is turned: it comes on
        const dx = p.x - f.x, ad = Math.abs(dx), v = 0.62 + S.found * 0.22; f.face = Math.sign(dx) || 1; if (ad > 30) { const nx = f.x + f.face * v, y = floorAt(nx, f.y - 18, f.y + 18); if (y !== null && !solid(nx + f.face * 10, y - 30)) { f.x = nx; f.y = y; f.moved = true; if (S.t % 34 === 0) sfx('step'); } }
        else if (Math.abs(p.y - f.y) < 46 && !(p.inv > 0)) { bruise(0.1, f.x); sfx('slam'); S.rest = 140; spawnFx('dust', f.x, f.y); f.x = f.x0; f.y = footing(f.x, f.y); spawnFx('dust', f.x, f.y); }   // and back to its place, as if nothing had been
      }
      for (const o of S.F) {
        if (o.dead || !struck({ key: o, x: o.x, y: o.y, w: o.w, h: o.h })) continue; o.dead = true; debris(o.x, o.y - 26, 16, STONE.slice(1)); spawnFx('burst_big', o.x, o.y - 26); G.shake = Math.max(G.shake, 4);
        if (o === f) { S.found++; sfx('groan'); sfx('gore'); motes(o.x, o.y - 26, 12, ['#d2433a', '#a81d2b', '#ee7a55']); if (S.found >= 3) return finish(S); this.wake(S); G.banner = { text: S.found > 1 ? 'ONE MORE' : 'ANOTHER OF THEM', sub: 'IT IS QUICKER THAN THE LAST.', t: 0 }; }
        else { S.wrong++; sfx('slam'); if (S.wrong >= 3) return lose(S, d.lost || 'ONLY STONE', 'THE ONE THAT BREATHES IS BEHIND YOU. IT LETS YOU GO.'); for (const dx of [-300, 300]) call(S, { kind: pick(d.pool), x: p.x + dx, y: p.y, trickle: true, opt: { noSpoils: true } }, lv, 60); G.banner = { text: d.lost || 'ONLY STONE', sub: 'AND SOMETHING HEARD IT BREAK.', t: 0 }; }
      }
      if (left <= 0) return lose(S, 'IT HELD ITS BREATH TOO LONG FOR YOU', 'IT WILL STAND HERE AGAIN.'); if (left <= 600 && left % 60 === 0) sfx('tick');
      G.note = { text: d.note || 'FIND THE ONE THAT BREATHES', tally: S.found + ' OF 3 FOUND', timer: secs(left) };
    },
    marks: (S) => [...S.F.filter((f) => !f.dead).map((f) => mark(f.x, f.y - 26, f.y - 64, { main: false, on: true })), ...foeMarks(S, true, 'minor')],
    draw(S, ctx, cx, cy) {
      const k = S.def.kind, name = packOf(k), A = ART.atlases[name], an = A && A.kinds && A.kinds[k] && A.kinds[k].idle;
      if (an) twoTone(name, 'figstone', STONE[4], STONE[2], 74);
      for (const f of S.F) { if (f.dead) { const x = Math.round(f.x - cx), y = Math.round(f.y - cy); px(ctx, x - 9, y - 5, 18, 5, STONE[0]); px(ctx, x - 8, y - 4, 7, 4, STONE[2]); px(ctx, x + 1, y - 3, 7, 3, STONE[3]); px(ctx, x - 7, y - 4, 4, 1, STONE[4]); continue; }
        const x = f.x - cx, y = f.y - cy; if (x < -40 || x > G.ww + 40) continue; if (an) draw(ctx, name, an.frames[0], x, y, f.face < 0, 'figstone'); else px(ctx, x - 8, y - 50, 16, 50, STONE[2]);
        if (f === S.live && !S.rest) { const t = S.puff % (120 + S.found * 40); if (t < 36) for (let i = 0; i < 3; i++) if (t > i * 6) px(ctx, x + f.face * (9 + (t >> 2) + i * 3), y - 45 - (t >> 3) - i * 2, 3, 2, i ? STONE[3] : COLD[3]); } }   // the breath of it on the cold air
    },
  },

  volley: {
    title: 'THE BUTTS', text: 'TWO OF THEM WANT A TARGET, AND IT IS YOU. LEAP THE LOW BOLT, DUCK UNDER THE HIGH. FOUR IN THE MARK AND THEY HAVE WON.', won: 'THEY ARE OUT OF BOLTS',
    start(S, d, lv) {
      const p = G.player, { r } = ahead(S), half = Math.min(292, (r[1] - r[0]) / 2 - 16), q = level(r, p.x, half), c = q.x; S.y = q.y; S.A = []; S.B = []; S.Q = []; S.next = 110; S.struck = 0; S.good = 0; S.n = 0;
      S.lo = c - half; S.hi = c + half; [S.lo, S.hi].forEach((x, i) => call(S, { kind: d.archer, x, y: S.y, opt: { noSpoils: true, noCall: true } }, lv, 60, (e) => { e.side = i ? -1 : 1; e.warded = true; S.A.push(e); }));
    },
    tick(S, d) {
      const p = G.player, most = 4, time = d.time || 2400, A = S.A.filter((e) => !gone(e)); for (const e of A) { e.warded = true; const q = S.Q.find((o) => o.e === e); lead(e, 0, { pose: q ? 'attack' : 'idle' }); e.face = e.side; }
      if (S.t > 200 && !A.length) return finish(S); const on = p.x > S.lo && p.x < S.hi && (!p.onGround || Math.abs(p.y - S.y) < 40), k = S.good / time; if (on && A.length) S.good++;
      if (A.length && S.t > S.next && on && S.good < time - 60) {   // one, then the other; past half, both together, and always at one height
        const both = k > 0.5 && S.n % 3 === 2 && A.length > 1, high = S.n < 2 ? S.n === 1 : Math.random() < 0.5; for (const e of both ? A : [A[S.n % A.length]]) { S.Q.push({ e, high, t: 0 }); } S.n++; attackCue('tell'); S.next = S.t + Math.round(104 - 46 * k) + (both ? 24 : 0);
      }
      for (const q of S.Q) if (++q.t >= 42) { q.dead = true; if (!gone(q.e)) { S.B.push({ x: q.e.x + q.e.side * 16, y: S.y - (q.high ? 45 : 9), vx: q.e.side * (3.9 + k * 0.9), high: q.high }); sfx('shot'); } } S.Q = S.Q.filter((q) => !q.dead);
      for (const b of S.B) { b.x += b.vx; if (!(p.inv > 0) && overlap(hbox(p), [b.x - 7, b.y - 1, 14, 3])) { b.dead = true; S.struck++; bruise(0.05, b.x - b.vx * 4); spawnFx('spark', b.x, b.y); } if (b.x < S.lo - 8 || b.x > S.hi + 8 || solid(b.x, b.y)) { b.dead = true; spawnFx('spark', b.x, b.y); sfx('tick'); } } S.B = S.B.filter((b) => !b.dead);
      if (S.struck >= most) return lose(S, d.lost || 'FOUR IN THE MARK', 'THEY PULL THEIR BOLTS, AND WAIT FOR ANOTHER.'); if (S.good >= time && !S.B.length) return finish(S);
      G.note = { text: on ? d.note || 'LEAP THE LOW. DUCK THE HIGH' : 'STAND BETWEEN THEM', tally: 'STRUCK ' + S.struck + ' OF ' + most, timer: secs(time - S.good) };
    },
    end(S) { S.A.forEach(leave); },
    marks: () => [],
    draw(S, ctx, cx, cy) {
      for (const q of S.Q) { if (gone(q.e)) continue; const y = Math.round(S.y - (q.high ? 45 : 9) - cy), c = q.high ? GOLD : RED, far = q.t * 14; for (let i = 18; i < far && i < S.hi - S.lo; i += 9) px(ctx, q.e.x + q.e.side * i - cx, y, 5, 1, c[i % 27 ? 2 : 3]); px(ctx, q.e.x + q.e.side * 16 - 2 - cx, y - 2, 4, 5, c[3]); }   // the line it will fly: red along the floor, gold at his head
      for (const b of S.B) { const x = Math.round(b.x - cx), y = Math.round(b.y - cy), s = Math.sign(b.vx); px(ctx, x - 8, y - 1, 16, 3, INK); px(ctx, x - 7, y, 13, 1, '#a8721c'); px(ctx, x + s * 6 - 1, y - 1, 3, 3, '#c2cad8'); px(ctx, x - s * 7 - 1, y - 1, 3, 1, '#d2433a'); px(ctx, x - s * 7 - 1, y + 1, 3, 1, '#d2433a'); }
    },
  },
};
// one of them has laid a hand on the lost one: a light goes out, and for a moment nothing can touch it
function dim(S) { const s = S.soul; if (s.safe > 0 || s.lights <= 0) return; s.lights--; s.safe = 80; sfx('hiss'); G.shake = Math.max(G.shake, 3); motes(s.x, s.y - 30, 10, COLD.slice(0, 4)); spawnFx('burst_big', s.x, s.y - 30); }
