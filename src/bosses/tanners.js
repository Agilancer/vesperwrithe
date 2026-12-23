// The Lantern Provost, boss of the Tanners' Steps in the City State of Phobos (src/phobos.js): the officer of the Lantern Watch who keeps
// the hill lit and quiet, a head taller than any door on it, in a hat that is taller still. Art: tools/art/bosses/tanners.mjs (each picture
// is cut up, `more` names its other pieces; an atlas for each half of the fight, and one for what is loose in it). The yard he keeps is
// painted whole (tools/art/phobos/provostyard.mjs).
//
// THE LANTERN is what this fight is about. It is a dark lantern: it has a slide that shuts. His men in the loft over the yard run a vat along
// a rail, and they cannot see a thing up there but where the light is. So:
//   the Beam    he takes it off its hook and holds it out. The light goes over the stones after a man, slower than he runs, and the vat goes
//               along over the light. When they have had a good look they tip it, wherever the light is then. Be out of it. Or have it
//               lie at his own feet: then it is the Provost who gets the lime, and he can see nothing for a good while.
//   the Shutter (his guard) pressed, his hand goes to the slide (the tell: a heavy blow then makes him drop it). Then the yard is dark, and
//               nothing touches him in it: there are his eyes, going past, and the dust at his feet. When it opens he is on the other side
//               of a man with the bill already up. Watch the eyes.
//   the Chop    the bill up over his head (the tell, and a mark on the stones), and down. It sticks between the setts, and he has to work it out.
//   the Reap    drawn back low behind him, the hook trailing on the stones (the tell), then all the way round at the shins: jump it.
//   the Drag    the bill run out level over a man's head, let down behind him, and hauled home along the stones: it comes from behind. Jump it,
//               or be in close.
//   the Hook    for a man who has got up on a landing: out over the boards, and down, and him with it.
// At half his life the Quiet Watch run the vat over him, and it is woad this time. The hat goes. The lantern goes. He looks at his hand.
//   (blue)      the Chop throws woad along the stones both ways, the Reap comes with a stride, and there is
//   the Rush    the bill levelled at the shins, three stamps of a boot (the tell, and his road marked out), and he runs. Jump the spike, or be up
//               on a landing. One time in three he pulls up short and reaps. At the wall it goes in to the socket.
//   the Rattle  he whirls the watchman's rattle, and they run the vat right along the yard, letting it go in gushes. Each has its mark:
//               stand between them.
//   the Wring   (his guard) he winds himself up in the wet coat (the tell: a heavy blow then undoes him) and lets go: it flies out all round
//               him at a man's chest. Be outside it, or get down under it. Then he is giddy.
// He is not cut down before the woad has been over him. At his end he puts his hand up to his hat, and it is not there; he salutes without it.
import { lean, own } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst } from './_phobos.js';
import { screen } from '../assets.js';

const TT = 16, WIDE = 80, MAN = 'boss_tanners', BLUE = 'boss_tanners_blue', LOOSE = 'boss_tanners_loose';
const LIMEC = ['#e2dccc', '#bdb6b4', '#fcf8ea'], WOADC = ['#2c4cb6', '#4e78d8', '#94b8f2'], STONE = ['#4c4048', '#6a5a58', '#2c2430'], SPARK = ['#ffc23c', '#f47a18', '#fff3a8'], NIGHT = '#07060f';
// (the clips count from named pictures: `key` in the atlas, set in tools/art/bosses/_provost_clips.mjs)
const at = (F, e, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 1e9 : frameStart(F, e, k); };
const is = (F, e, name) => e.at === Math.max(1, at(F, e, name));   // (the clock has already struck one when a move is first asked)
const STEP = 10, RUNS = 21, HALF = 46, RALLY = 0.4, BEAM = 90, LIP = [-20, 50];   // how far he goes with each picture of his walk, and of his run; half the width of the light; what of his life is left him till the woad; where the vat's rail is (px down the room, floor at 368), and its lip under that when it is tipped
const LEDGES = [[208, 336, 64], [64, 192, 128], [944, 1072, 64], [1088, 1216, 128]];   // the landings, and how high

export default lean({
  area: 'tanners', id: 'tanners', name: 'The Lantern Provost', remains: true, outdoor: true,
  hp: 530, atk: 10, def: 1, xp: 430, gold: [60, 110], w: 30, h: 210, armour: true, touch: 0,
  weak: ['fire'], resist: ['blood'], immune: [],

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    A.plat(13, 20, F0 - 4); A.plat(4, 11, F0 - 8); A.plat(W - 21, W - 14, F0 - 4); A.plat(W - 12, W - 5, F0 - 8);
    for (const x of [24, W - 25]) A.ent('candle', x, F0);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 40; e.face = -1; e.last = ''; e.n = 0; e.press = 0; e.guardCd = 160; e.jar = 0; e.dark = 0; e.stuckT = 0;
    e.liveCycle = true;                    // (his blows and his guard are his own: the house's layer of them keeps out of it)
    e.o = ((G.rw / TT - WIDE) >> 1) * TT; e.bits = []; e.fx = []; e.sheets = []; e.runs = []; e.puds = []; e.light = null; e.hatAt = e.lampAt = e.billAt = null; e.marks = [];
    e.vat = { x: e.o + 200, v: 0, k: 'lime', tip: 0, d: 1, t: 0, sway: 0 }; F.need(LOOSE);
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.atlas = BLUE; F.need(BLUE); e.st = 'remains'; e.harmless = true; e.ph = 2; F.anim(e, 'death'); e.at = 9999; e.vat.k = 'woad'; e.hatAt = { x: e.x - e.face * 96, lie: true }; e.lampAt = { x: e.x + e.face * 210, lie: true }; e.billAt = { x: e.x - e.face * 70, i: 5, f: e.face > 0 }; }
    else { F.anim(e, 'intro'); e.at = 0; }
    setBox(e, F);
  },

  hit(e, dmg, a, F) {
    if (/^(intro|wait|doused)$/.test(e.st)) return false;
    if (e.dark > 4 && e.st === 'shut') { if (!a.quiet) F.sfx('swing'); return false; }   // (he is not where he was)
    if (own(a) && a.cls === 'heavy' && ((e.st === 'shut' && e.dark <= 4) || (e.st === 'wring' && e.at < at(F, e, 's0')))) { e.broken = true; F.sfx('clank'); F.shake(4); return false; }
    if (own(a)) e.press += e.openT > 0 ? 0.6 : 1;   // he is being pressed: he will not stand it long
    if (e.ph === 1) { const fl = Math.ceil(e.hpMax * RALLY); if (e.hp - dmg < fl) e.hp = fl + dmg; }
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim = s) => { e.st = s; e.tm = 0; e.hitOnce = false; e.warn = 0; e.zone = null; e.broken = false; F.anim(e, anim, true); };
    e.viewTop = F.G.cam.y; tickWorld(e, F); if (e.guardCd > 0) e.guardCd--; if (e.jar > 0) e.jar--; if (e.press > 0 && F.G.tick % 110 === 0) e.press = Math.max(0, e.press - 1); if (e.stuckT > 0) e.stuckT--;
    if (e.st !== 'shut' && e.dark > 0) e.dark = Math.max(0, e.dark - 2);
    if (!P2 && e.hp < e.hpMax * 0.8) F.need(BLUE);
    if (e.stuckT > 0 || /^(limed|reel)$/.test(e.st)) { e.hugTell = 0; e.hugT = Math.min(e.hugT || 0, 90); }   // (a man may stand against him while he cannot help it)
    const dx = p.x - e.x, ad = Math.abs(dx), up = p.onGround && p.y < e.fl - 40, atk = F.st(e).atk, away = dx * e.face < -14;
    switch (e.st) {
      case 'wait': go('intro'); e.harmless = true; break;
      case 'intro':
        if (is(F, e, 'reach')) F.sfx('creak'); if (is(F, e, 'light')) { F.sfx('clank'); F.sfx('orbRise'); } if (is(F, e, 'stamp')) { F.sfx('slam'); F.shake(5); const b = anchor(e, F, 'butt'); burst(e.bits, b[0], e.fl - 3, 9, SPARK, { sx: 5, sy: 4 }); puff(e, 'dust', b[0], e.fl); }
        if (F.done(e)) { e.harmless = false; go('idle'); e.cd = 14; } break;
      case 'idle': case 'walk': {
        if (!P2 && e.hp < e.hpMax * 0.5 && F.need(BLUE)) { e.light = null; e.vat.k = 'woad'; e.atlas = BLUE; e.vat.down = e.vat.fell = false; e.vat.over = null; go('doused'); e.harmless = true; e.openT = 0; break; }
        if (guard(e, F, ad)) { F.face(e); go(P2 ? 'wring' : 'shut'); e.press = 0; F.sfx('creak'); break; }
        if (e.st === 'walk' && --e.cd > 0) { walk(e, F, P2, go, away, ad); break; }
        if (away) { go('turn'); break; } if (--e.cd > 0) { F.anim(e, 'idle'); break; }
        e.n++; const r = Math.random(); let k;
        if (!P2 && e.n % 3 === 0) k = 'beam'; else if (P2 && e.n % 4 === 0) k = 'rattle';
        else if (up) k = ad < 270 && ad > 60 ? 'hook' : ad <= 60 ? 'reap' : 'walk';
        else if (P2) k = ad > 230 ? (r < 0.75 ? 'rush' : 'walk') : ad < 96 ? (r < 0.62 ? 'reap' : 'rush') : r < 0.46 ? 'chop' : r < 0.86 ? 'reap' : 'rush';
        else k = ad > 250 ? 'walk' : ad < 96 ? (r < 0.72 ? 'reap' : 'drag') : r < 0.42 ? 'chop' : r < 0.72 ? 'reap' : 'drag';
        if (k === e.last && Math.random() < 0.75) k = { chop: 'reap', reap: ad > 110 ? (P2 ? 'chop' : 'drag') : P2 ? 'rush' : 'drag', drag: ad > 96 ? 'chop' : 'reap', rush: ad < 220 ? 'chop' : 'walk', walk: 'walk', hook: 'hook', beam: 'reap', rattle: 'reap' }[k];
        if (k === 'walk') { go('walk'); e.cd = 60; e.gait = 0; break; }
        e.last = k; if (k === 'rush') { go('rush', 'couch'); } else go(k); F.sfx(k === 'rattle' ? 'clank' : 'creak'); break;
      }
      case 'turn': if (is(F, e, 'half')) { e.face = -e.face; F.sfx('step'); } if (F.done(e)) { const c = e.cd; go('idle'); e.cd = Math.min(c, 3); } break;
      case 'chop': chop(e, F, go, P2, atk); break;
      case 'reap': reap(e, F, go, P2, atk); break;
      case 'drag': drag(e, F, go, atk); break;
      case 'hook': hook(e, F, go, P2, atk); break;
      case 'beam': beam(e, F, go); break;
      case 'limed':
        if (e.at === 1) { F.sfx('squeal'); } if (is(F, e, 'cough')) F.sfx('groan'); if (is(F, e, 'shake') || is(F, e, 'shake2')) { const c = anchor(e, F, 'crown'); burst(e.bits, c[0], c[1] + 12, 9, LIMEC, { sx: 9, sy: 4 }); F.sfx('step'); }
        if (tm % 9 === 0) { const c = anchor(e, F, 'chest'); e.fx.push({ n: 'steam', x: c[0] + F.rnd(-26, 26), y: c[1] + 30, per: 6, t: 0, last: 5, life: 36 }); }
        if (F.done(e)) { go('idle'); e.cd = 16; } break;
      case 'shut': shut(e, F, tm, go); break;
      case 'reel': if (is(F, e, 'totter')) F.sfx('groan'); if (F.done(e)) { go('idle'); e.cd = 12; } break;
      case 'rush': rush(e, F, tm, go, atk); break;
      case 'rattle': rattle(e, F, tm, go); break;
      case 'wring': wring(e, F, tm, go, atk); break;
      case 'doused': doused(e, F, go); break;
    }
    e.y = e.fl; e.x = F.clamp(e.x, e.o + 60, e.o + WIDE * TT - 60);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = F.G.tick, fl = e.fl, i = F.frame(e), an = F.an(e), f = e.face < 0, jx = sx + (e.jar > 0 ? ((e.jar >> 1) & 1 ? 1 : -1) : 0), top = fl - 368;
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, Math.round(x - cx), Math.round(y - cy), flip, null); e.atlas = a; };
    // up on the gallery: the man, behind its rails, and the vat before them
    { const v = e.vat, mx = v.x - v.d * 34, my = top + 152; ctx.save(); ctx.beginPath(); for (const [a, b] of [[96, 126], [131, 138], [142, 152]]) for (let q = Math.floor((mx - e.o - 45) / 30) - 1; q < (mx - e.o + 45) / 30; q++) { const x0 = e.o + 45 + q * 30 + 2; ctx.rect(Math.round(x0 - cx), Math.round(top + a - cy), 26, b - a); } ctx.clip(); kit('man' + (v.wave ? 4 : v.tip > 1 ? 5 : Math.abs(v.v) > 0.3 ? (Math.floor(v.x / 9) & 3) : 0), mx, my, v.d < 0); ctx.restore();
      kit(v.k + 'vat' + (v.tip > 1 ? Math.min(5, v.tip) : v.sway > 0 ? ((v.sway >> 2) & 1 ? 1 : 0) : Math.abs(v.v) > 0.6 && (Math.floor(v.x / 14) & 1) ? 1 : 0), v.x, top + BEAM - 2); }
    for (const q of e.puds) kit(q.k + 'pud' + (q.t < 120 ? 0 : q.t < 200 ? 1 : 2), q.x, q.y);
    if (e.hatAt) kit(e.hatAt.lie ? 'hatlie' : 'hat' + ((e.hatAt.t >> 2) % 6), e.hatAt.x, e.hatAt.lie ? fl : e.hatAt.y); if (e.lampAt) kit(e.lampAt.lie ? 'lamplie' : 'lamp' + ((e.lampAt.t >> 2) & 3), e.lampAt.x, e.lampAt.lie ? fl : e.lampAt.y);
    if (e.billAt) kit('bill' + e.billAt.i, e.billAt.x, fl, e.billAt.f);
    if (e.light) shine(ctx, e, F, cx, cy, tk); else if (e.ph === 1 && an && an.lamp && e.st !== 'remains' && !(e.dark > 0) && !(e.anim === 'intro' && e.at < at(F, e, 'light'))) { const l = anchor(e, F, 'lamp'); glow(ctx, l[0] - cx, l[1] - cy, 46 + ((tk >> 4) & 1) * 2); }
    // where it will come down
    if (e.st === 'chop' && e.warn) mark(ctx, e.spotX - cx, fl - cy, 92, e.warn > 12, tk);
    if (e.st === 'rush' && e.warn && e.road) { const [a, b] = e.road; mark(ctx, (a + b) / 2 - cx, fl - cy, Math.abs(b - a), e.warn > 26, tk); }
    if (/^(reap|drag|hook)$/.test(e.st) && e.zone) for (const z of e.zone) mark(ctx, z.x - cx, z.y - cy, z.w, z.hot, tk);
    for (const m of e.marks) mark(ctx, m.x - cx, m.y - cy, 54, m.t < 18, tk);
    // him
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, jx, sy, f);
    for (const q of e.runs) kit(q.k + 'run' + ((q.t >> 2) & 3), q.x, q.y, q.d < 0);
    for (const s of e.sheets) { if (s.over && s.hit) s.y = anchor(e, F, 'crown')[1] + 12; const y0 = top + BEAM + LIP[1] + (s.end ? drop(s.end) : 0), y1 = Math.min(s.y, top + BEAM + LIP[1] + drop(s.t)); if (y1 > y0) { ctx.save(); strands(ctx, Math.round(s.x - cx), Math.round(y0 - cy), Math.round(y1 - cy), s.end > 0 || Math.abs(s.x - e.vat.x - LIP[0]) > 9, y1 < s.y, s.x); ctx.clip(); kit(s.k + 'sheet' + ((tk >> 1) & 3), s.x, top + BEAM + LIP[1]); ctx.restore(); } if (!s.end && Math.abs(s.x - e.vat.x - LIP[0]) <= 9) kit(s.k + 'lip' + ((tk >> 2) & 1), s.x, top + BEAM + LIP[1]); }
    for (const s of e.fx) kit(s.n + Math.min(s.last, s.t / s.per | 0), s.x, s.y, s.flip);
    drawBits(ctx, e.bits, e, sx, sy);
    // the slide is shut: the yard goes, and he goes with it. There are his eyes
    if (e.dark > 0) { ctx.fillStyle = screen(NIGHT, Math.min(14, e.dark)); ctx.fillRect(-8, -8, 1400, 900);   // (on a low screen they are brought down to where they can be seen)
      if (an && e.st !== 'dying') { const a = anchor(e, F, 'eye'), x = Math.round(a[0] - cx), y = Math.round(Math.max(a[1], (e.viewTop || 0) + 62) - cy), b = tk % 70 < 4 ? 1 : 3; for (const [d, w] of [[-7, 4], [3, 5]]) { ctx.fillStyle = '#c83a0c'; ctx.fillRect(x + (e.face > 0 ? d : -d - w) - 1, y - 1, w + 2, b + 2); ctx.fillStyle = b > 1 ? '#ffc23c' : '#f47a18'; ctx.fillRect(x + (e.face > 0 ? d : -d - w), y, w, b); } if (e.dark > 5) for (const n of ['footN', 'footF']) { const q = anchor(e, F, n), X = Math.round(q[0] - cx), Y = Math.round(q[1] - cy) - 5; ctx.fillStyle = '#d8963a'; ctx.fillRect(X, Y, 3, 2); }   // (and the buckles on his boots: a low screen has those)
      for (const s of e.fx) if (s.n === 'dust') kit('dust' + Math.min(s.last, s.t / s.per | 0), s.x, s.y); } }
  },

  die(e, F) {
    e.tg = null; e.cue = null; e.warn = 0; e.zone = null; e.stuckT = 0; e.tm = 0; e.harmless = true; e.y = e.fl; e.light = null; e.dark = 0; e.marks = []; e.vat.run = null; e.vat.tip = 0; F.need(BLUE);
    if (e.ph === 1) { e.ph = 2; e.vat.k = 'woad'; e.hatAt = { x: e.x - e.face * 96, lie: true }; e.lampAt = { x: e.x + e.face * 210, lie: true }; }
    e.st = 'dying'; e.atlas = BLUE; F.anim(e, 'death', true); F.shake(9); F.sfx('groan'); e.billAt = { x: e.x - e.face * 44, i: 0, t: 0, f: e.face > 0 }; return true;
  },
  // the bill goes one way; his knees go; he feels for his hat, and salutes without it; and over he goes. The man on the gallery puts a hand up too
  dieThink(e, F) {
    e.tm++; tickWorld(e, F); setBox(e, F); const v = e.vat;
    if (e.billAt && e.billAt.i < 5) { const b = e.billAt; b.t++; b.i = b.t < 16 ? 0 : b.t < 24 ? 1 : b.t < 30 ? 2 : b.t < 35 ? 3 : b.t < 38 ? 4 : 5; if (b.i === 5) { F.sfx('clang'); F.shake(4); burst(e.bits, b.x - e.face * 180, e.fl - 5, 8, SPARK, { sx: 5, sy: 4 }); puff(e, 'dust', b.x - e.face * 150, e.fl); } }
    if (is(F, e, 'knees')) { F.sfx('thud'); F.shake(4); puff(e, 'dust', e.x - e.face * 10, e.fl); } if (is(F, e, 'feel')) F.sfx('creak'); if (is(F, e, 'salute')) F.sfx('toll');
    if (e.at >= at(F, e, 'salute') + 14 && e.at < at(F, e, 'fall') + 60) v.wave = true; if (is(F, e, 'fall')) { F.sfx('slam'); F.shake(7); puff(e, 'dust', e.x + e.face * 60, e.fl); puff(e, 'dust', e.x - e.face * 50, e.fl); burst(e.bits, e.x + e.face * 40, e.fl - 6, 16, WOADC, { sx: 7, sy: 4 }); }
    if (F.done(e)) { e.at = 9999; if (e.tm > 260) { v.wave = false; e.st = 'remains'; e.remains = true; } }
  },
}, { hide: 0.06, open: 50, hug: 0.1, hugN: 150, glint: (e) => (e.headAt ? [e.headAt[0], Math.max(e.headAt[1], (e.viewTop || 0) + 26)] : null),   // (on a low screen his head is over the top of it: it hangs where it can be seen)
  reel: (e) => (e.st === 'limed' && e.tm > 6 && e.tm < 96) || (e.st === 'reel' && e.tm < 40) || e.stuckT > 0, bite: (e) => (e.st === 'limed' ? 1.1 : 0.95),
  atk: (e) => /^(chop|reap|drag|hook|beam|shut|rush|rattle|wring|doused)$/.test(e.st) && !(e.stuckT > 0) });

// ---------------------------------------------------------------- what is seen
// where it will come down: a dark-edged bar on the stones as wide as the blow; hot: it is coming
function mark(ctx, x, y, w, hot, tk) {
  x = Math.round(x); y = Math.round(y); w = Math.round(w); const h = w >> 1, on = hot && (tk >> 2) & 1; ctx.fillStyle = '#1a0810'; ctx.fillRect(x - h - 1, y - 4, w + 2, 5);
  ctx.fillStyle = on ? '#ff7a6a' : hot ? '#d42a2a' : '#a81c2a'; ctx.fillRect(x - h, y - 3, w, 3);
  for (let i = -h; i <= h - 3; i += 9) { ctx.fillStyle = '#1a0810'; ctx.fillRect(x + i - 1, y - (hot ? 10 : 7), 5, hot ? 7 : 4); ctx.fillStyle = on ? '#ffd84a' : hot ? '#ff7a6a' : '#d42a2a'; ctx.fillRect(x + i, y - (hot ? 9 : 6), 3, hot ? 6 : 3); }
}
// the lantern's own light on the air round it
function glow(ctx, x, y, r) { x = Math.round(x); y = Math.round(y); for (const [q, c, l] of [[r, '#f47a18', 1], [r * 0.62, '#ffc23c', 2]]) { ctx.fillStyle = screen(c, l); for (let b = -q; b < q; b += 4) { const w = Math.round(Math.sqrt(Math.max(0, q * q - (b + 2) * (b + 2)))); if (w > 1) ctx.fillRect(x - w, Math.round(y + b), w * 2, 4); } } }
// the beam, and where it falls. As his men make up their minds two bright edges come in from the ends of it; when they meet, they tip
function shine(ctx, e, F, cx, cy, tk) {
  const L = e.light, l = anchor(e, F, 'lamp'), x0 = l[0] - cx, y0 = l[1] - cy, x1 = L.x - cx, y1 = L.y - cy, n = Math.max(1, Math.round((y1 - y0) / 3)), k = L.pour ? 1 : Math.min(1, Math.max(L.hot / 40, L.t / 170)), W = HALF;
  glow(ctx, x0, y0, 40); for (const [s, c, v] of [[1, '#ffc23c', 2], [0.62, '#fff3a8', 2 + (L.pour ? 2 : 0)]]) { ctx.fillStyle = screen(c, v); for (let i = 1; i < n; i++) { const u = i / n, w = (5 + (W - 5) * u) * s, X = x0 + (x1 - x0) * u; ctx.fillRect(Math.round(X - w), Math.round(y0 + i * 3), Math.round(w * 2), 3); } }
  const X = Math.round(x1), Y = Math.round(y1); for (const [w, d, c, v] of [[W, 9, '#f47a18', 4], [W, 4, '#ffc23c', 7], [W - 8, 3, '#fff3a8', 9]]) { ctx.fillStyle = screen(c, v); ctx.fillRect(X - w, Y, w * 2, d); } ctx.fillStyle = L.pour && (tk >> 2) & 1 ? '#ffffff' : '#ffc23c'; ctx.fillRect(X - W, Y - 1, W * 2, 2);
  const q = Math.round((W - 4) * (1 - k)); ctx.fillStyle = k > 0.7 ? '#ff7a6a' : '#fff3a8'; for (const s of [-1, 1]) { const a = X + s * (q + 3); ctx.fillRect(a - 2, Y - 8, 4, 9); ctx.fillRect(s < 0 ? a - 2 : a - 4, Y - 8, 6, 2); }
}
// it does not begin or leave off square: five ropes of it, each with its own end, thinner as it goes
function strands(ctx, x, y0, y1, tail, head, sd) {
  ctx.beginPath(); for (let i = 0, a = -24; i < 6; i++) { const w = 7 + ((i * 5 + sd) % 3), u = tail ? (i * 37 + sd * 3) % 13 : 0, d = head ? (i * 29 + sd * 7) % 15 : 0, t = y0 + u, b = y1 - d, n = Math.min(4, (b - t) >> 2); if (b - t > 6) { const c = tail ? n : 0, g = head ? n : 0; ctx.rect(x + a, t + c * 2, w, b - t - c * 2 - g * 2); if (c) { ctx.rect(x + a + 1, t + c, w - 2, c); ctx.rect(x + a + 3, t, w - 5, c); } if (g) { ctx.rect(x + a + 1, b - g * 2, w - 3, g); ctx.rect(x + a + 2, b - g, w - 5, g); } } a += w; }
}
const drop = (t) => 3 * t + 0.5 * t * t, puff = (e, n, x, y, per = 4) => e.fx.push({ n, x, y, per, t: 0, flip: false, life: per * 4, last: 3 });
// the box he is struck in: his whole height while he stands
function setBox(e, F) {
  if (e.st === 'remains' || e.st === 'dying') { e.box = [e.x - 60, e.fl - 40, 120, 40]; return; } if (!F.an(e)) { e.box = [e.x - 32, e.y - 210, 64, 210]; return; }
  const c = anchor(e, F, 'crown'), h = anchor(e, F, 'hip'), b = anchor(e, F, 'chest'), y = Math.min(c[1], e.fl - 120) - 2, X = [anchor(e, F, 'footN')[0], anchor(e, F, 'footF')[0], b[0] - 24, b[0] + 24, h[0] - 24, h[0] + 24, c[0]], x0 = Math.max(e.x - 74, Math.min(...X) - 2), x1 = Math.min(e.x + 74, Math.max(...X) + 2); e.headAt = [c[0], y - 12]; e.box = [x0, y, x1 - x0, e.fl - y];
}
// where a named point of him is in a named picture of what he is doing (to mark a place before the blade is at it)
const will = (e, F, name, key) => { const an = F.an(e), k = an.key[key], q = an[name] && an[name][k]; return q ? e.x + e.face * q[0] : e.x + e.face * 200; };
// all the way the hook comes home
const lane = (e, a, b, hot) => { const x0 = a - e.face * 34, x1 = b + e.face * 30; return [{ x: (x0 + x1) / 2, y: e.fl, w: Math.abs(x1 - x0), hot }]; };
// the boards that lie between a and b before him
const boards = (e, a, b, hot) => LEDGES.map(([p, q, u]) => { const x0 = Math.max(e.o + p, Math.min(e.x + e.face * a, e.x + e.face * b)), x1 = Math.min(e.o + q, Math.max(e.x + e.face * a, e.x + e.face * b)); return x1 - x0 > 20 ? { x: (x0 + x1) / 2, y: e.fl - u, w: x1 - x0 - 4, hot } : null; }).filter(Boolean);
const groundAt = (e, x) => { let h = 0; for (const [a, b, u] of LEDGES) if (x - e.o > a - 6 && x - e.o < b + 6) h = Math.max(h, u); return e.fl - h; };

// ---------------------------------------------------------------- what he does
// he goes on exactly as far as each picture of the walk puts the standing foot back, and as it does: it never slips
function walk(e, F, P2, go, away, ad) {
  const T = P2 ? 5 : 6; if (e.tm % T === 0) { e.gait = ((e.gait || 0) + 1) % 12; if (e.gait % 6 === 0) { F.sfx('step'); if (away) { go('turn'); e.cd = 3; return; } } e.x += e.face * STEP; if (!P2 && e.gait === 6) F.sfx('knock'); }
  e.at = (e.gait || 0) * T; if (ad < 170) e.cd = Math.min(e.cd, 2);
}
const guard = (e, F, ad) => !(e.guardCd > 0) && !(e.openT > 0 && e.cd > 1) && e.press >= 3 && ad < 190 && F.p.y > e.fl - 90;
const swept = (e, F, a, b, top, bot, dmg) => zap(F, e.x + (e.face > 0 ? a : -b), e.fl - top, b - a, top - bot, Math.round(dmg), e.x);
function chop(e, F, go, P2, atk) {
  const h = at(F, e, 'hit'); if (is(F, e, 'up')) { e.warn = 1; F.sfx('tell'); } if (e.warn) e.warn++; e.spotX = will(e, F, 'blade', 'hit'); if (e.at === h - 2) F.sfx('swingHeavy');
  if (e.at === h) { e.warn = 0; F.shake(P2 ? 9 : 7); F.sfx('slam'); F.sfx('clang'); burst(e.bits, e.spotX, e.fl - 4, 14, STONE, { sx: 6, sy: 6 }); burst(e.bits, e.spotX, e.fl - 6, 8, SPARK, { sx: 6, sy: 5 }); puff(e, 'dust', e.spotX, e.fl); if (P2) for (const d of [-1, 1]) e.runs.push({ x: e.spotX + d * 20, y: e.fl, d, k: 'woad', sp: 3.6, t: 0, life: 54 }); }
  const s = Math.abs(e.spotX - e.x); if (e.at >= h && e.at < h + 5 && !e.hitOnce && swept(e, F, s - 46, s + 46, 84, 0, atk * 1.35)) e.hitOnce = true;
  if (e.at > h + 6 && e.at < at(F, e, 'free')) e.stuckT = 2; if (is(F, e, 'pry')) { F.sfx('grind'); e.jar = 6; } if (is(F, e, 'free')) { F.sfx('clank'); burst(e.bits, e.spotX, e.fl - 4, 7, STONE, { sx: 4, sy: 5 }); }
  if (F.done(e)) { go('idle'); e.cd = P2 ? 13 : 24; }
}
function reap(e, F, go, P2, atk) {
  const h = at(F, e, 'hit'); if (is(F, e, 'back')) { F.sfx('tell'); F.sfx('grind'); } if (e.at > at(F, e, 'back') && e.at < h - 4 && e.at % 5 === 0) burst(e.bits, e.x - e.face * 150, e.fl - 3, 2, SPARK, { sx: 3, sy: 2 });
  e.zone = e.at >= at(F, e, 'back') && e.at < h ? [{ x: e.x + e.face * 53, y: e.fl, w: 346, hot: e.at > h - 12 }] : null;
  if (e.at === h - 2) { F.sfx('swingHeavy'); e.x0 = e.x; } if (e.at >= h && e.at < h + 5 && e.at % 1 === 0) burst(e.bits, e.x + e.face * (30 + (e.at - h) * 44), e.fl - 3, 3, SPARK, { sx: 4, sy: 3 });
  if (e.at >= h - 2 && e.at < h && !e.hitOnce && swept(e, F, -120, 60, 28, 0, atk * 1.05)) e.hitOnce = true; if (e.at >= h && e.at < h + 5 && !e.hitOnce && swept(e, F, -10, 226, 28, 0, atk * 1.05)) e.hitOnce = true;
  if (P2 && e.at === h) for (const d of [e.face]) e.runs.push({ x: e.x + d * 214, y: e.fl, d, k: 'woad', sp: 3.6, t: 0, life: 30 });
  if (F.done(e)) { go('idle'); e.cd = P2 ? 13 : 24; }
}
// out over his head, let down behind him, and home
function drag(e, F, go, atk) {
  if (is(F, e, 'level')) F.sfx('tell'); if (is(F, e, 'out')) F.sfx('swingHeavy'); const d = at(F, e, 'drop'), q = at(F, e, 'pull'), h = at(F, e, 'home'), t = anchor(e, F, 'blade', true), r = Math.abs(t[0] - e.x);
  e.zone = e.at >= at(F, e, 'level') && e.at < q ? lane(e, will(e, F, 'blade', 'home'), will(e, F, 'blade', 'pull'), e.at >= at(F, e, 'out')) : null;
  if (e.at >= at(F, e, 'out') && e.at < d && !e.hitOnce && swept(e, F, 60, r + 36, 104, 64, atk)) e.hitOnce = true;   // (over a man's head: only one who has jumped at it)
  if (e.at === d + 3) { F.sfx('clang'); e.hitOnce = false; burst(e.bits, t[0], e.fl - 4, 8, SPARK, { sx: 5, sy: 4 }); puff(e, 'dust', t[0], e.fl); } if (e.at >= q && e.at < h) { if (e.at === q) F.sfx('grind'); burst(e.bits, t[0], e.fl - 3, 2, SPARK, { sx: 4, sy: 3 }); }
  if (e.at >= q && e.at < h + 2 && !e.hitOnce && swept(e, F, r - 34, r + 30, 30, 0, atk * 1.1)) { e.hitOnce = true; F.p.vx = -e.face * 3.2; }
  if (F.done(e)) { go('idle'); e.cd = 28; }
}
function hook(e, F, go, P2, atk) {
  const p = F.p, h = at(F, e, 'rip'); if (is(F, e, 'poise')) F.sfx('tell'); if (e.at === h - 3) F.sfx('swingHeavy');
  e.zone = e.at >= at(F, e, 'poise') && e.at < h ? boards(e, 60, 262, e.at > h - 16) : null;
  if (e.at >= h && e.at < at(F, e, 'haul') && !e.hitOnce && p.y < e.fl - 60 && swept(e, F, 60, 262, 208, 64, atk * 1.1)) { e.hitOnce = true; e.has = true; }
  if (is(F, e, 'haul')) { F.sfx('slam'); F.shake(5); const b = anchor(e, F, 'blade'); burst(e.bits, b[0], e.fl - 4, 10, SPARK, { sx: 5, sy: 4 }); if (e.has) { p.vx = -e.face * 2.6; p.vy = 3; p.dropT = 16; p.y += 2; p.onGround = false; } e.has = false; }   // (off the boards, and down into the yard in front of him)
  if (e.at > at(F, e, 'haul') + 2 && e.at < at(F, e, 'haul') + 12) e.stuckT = 2; if (F.done(e)) { go('idle'); e.cd = P2 ? 16 : 26; }
}
// the light goes after a man; the vat goes after the light
function beam(e, F, go) {
  const p = F.p, v = e.vat, t0 = at(F, e, 'b0'); if (is(F, e, 'take')) { F.sfx('clank'); F.sfx('tell'); e.lit = false; } if (e.at === t0 && !e.light && !e.lit) { e.light = { x: F.clamp(e.x + e.face * 210, e.o + 70, e.o + WIDE * TT - 70), y: e.fl, hot: 0, t: 0 }; e.lit = true; e.arm = 0; e.armT = 0; F.sfx('orbRise'); }
  const L = e.light, put = (to, n) => { if (e.arm !== to && ++e.armT >= n) { e.armT = 0; e.arm += Math.sign(to - e.arm); } e.at = at(F, e, e.arm < 3 && e.arm === to && F.G.tick % 52 > 25 ? 'c' + e.arm : 'b' + e.arm) + 1; };   // (his arm goes by way of every picture between, and he breathes where it stops)
  if (!L) { if (e.lit) { e.stuckT = 2; if (e.arm < 6) put(6, 3); else if (e.arm === 6) { e.arm = 9; e.at = at(F, e, 'back'); } } if (F.done(e)) { e.lit = false; go('idle'); e.cd = 20; } return; }
  L.t++; const gx = (L.x - e.x) * e.face, U = [190, 96, -10], k = e.arm > 2 ? 2 : e.arm; let to = gx > U[0] ? 0 : gx > U[1] ? 1 : gx > U[2] ? 2 : 6; if (e.arm < 3 && to !== e.arm) { const edge = to > e.arm ? U[k] - 10 : U[k - 1] + 10; if (to > e.arm ? gx > edge : gx < edge) to = e.arm; } put(L.pour && Math.abs(gx) < 56 ? 6 : to, 4);
  if (!L.pour) {   // slower than he runs, and it does not turn on the spot
    const d = p.x - L.x; L.v = F.clamp((L.v || 0) + Math.sign(d) * 0.07, -1.75, 1.75); if (Math.abs(d) < 5) L.v *= 0.8; L.x = F.clamp(L.x + L.v, e.o + 60, e.o + WIDE * TT - 60); const gy = groundAt(e, L.x), py = p.onGround ? p.y : L.py || e.fl; L.py = py; L.y = py < gy + 4 ? gy : e.fl;
    if (Math.abs(d) < HALF - 4) L.hot++; else if (L.hot > 0 && L.t % 3 === 0) L.hot--;
    v.to = L.x - LIP[0]; if ((L.hot >= 40 || L.t >= 170) && Math.abs(v.x - v.to) < 14) { L.pour = 1; v.to = null; v.tip = 2; v.tt = 0; e.marks.push({ x: v.x + LIP[0], y: groundAt(e, v.x + LIP[0]), t: 43 }); L.x = v.x + LIP[0]; L.y = groundAt(e, L.x); F.sfx('creak'); }
    if (L.t % 40 === 20) { F.sfx('tick'); }
  } else if (++L.pour > 74) { e.light = null; F.sfx('clank'); }
  if (!L.pour && L.t > 250) e.light = null;
  // it is his own feet the light is on: he sees it too late
  if (L.landed && Math.abs(L.x - e.x) < 56) { e.light = null; e.lit = false; go('limed'); F.shake(8); F.freeze(4); F.sfx('slam'); burst(e.bits, e.x, e.fl - 190, 26, LIMEC, { sx: 9, sy: 5 }); e.press = 0; }
}
// the slide shut: dark. He goes past in it
function shut(e, F, tm, go) {
  const p = F.p; if (e.broken && e.dark <= 4) { go('reel'); e.guardCd = 420; F.freeze(4); return; } if (is(F, e, 'reach')) F.sfx('tell');
  if (e.anim === 'shut') { if (is(F, e, 'shut')) { F.sfx('clank'); } if (e.at >= at(F, e, 'shut')) e.dark = Math.min(14, e.dark + 2); if (F.done(e)) { const s = p.x < e.x ? -1 : 1; e.side = s; e.goX = null; e.gait = 0; e.dkT = 0; F.anim(e, 'walk', true); e.face = s; } return; }
  if (e.anim === 'walk') {   // he comes out where he was not, bill's length off
    e.dark = 14; const t = ++e.dkT, lo = e.o + 90, hi = e.o + WIDE * TT - 90, want = p.x + e.side * 150, tx = want > lo && want < hi ? want : p.x - e.side * 150, d = tx - e.x; if (Math.abs(d) > 8) e.face = Math.sign(d); if (t % 4 === 0) { const n = Math.min(Math.abs(d), 14); e.gait = (e.gait + 1) % 12; e.x += Math.sign(d) * n; if (e.gait % 6 === 0) { F.sfx('step'); puff(e, 'dust', e.x, e.fl); } } e.at = e.gait * 6;
    if (t > 90 || (t > 40 && Math.abs(d) < 20)) { e.guardCd = 480; e.face = p.x < e.x ? -1 : 1; const k = Math.random() < 0.55 && Math.abs(p.x - e.x) > 100 ? 'chop' : 'reap'; go(k); e.last = k; e.at = at(F, e, k === 'chop' ? 'up' : 'back') - 1; F.sfx('clank'); F.sfx('orbRise'); e.dark = 12; }
  }
}
// three stamps, and he comes
function rush(e, F, tm, go, atk) {
  const p = F.p, lo = e.o + 78, hi = e.o + WIDE * TT - 78;
  if (e.anim === 'couch') {
    if (tm === 1) { F.sfx('tell'); e.feint = Math.random() < 0.34 && Math.abs(p.x - e.x) > 240; e.warn = 1; const far = F.clamp(p.x + e.face * 150, lo, hi); e.endX = Math.abs(far - e.x) < 240 ? F.clamp(e.x + e.face * 300, lo, hi) : far; } e.warn++; e.road = [e.x + e.face * 60, F.clamp(e.endX + e.face * 176, e.o + 20, e.o + WIDE * TT - 20)];
    for (const s of ['stamp', 'stamp2', 'stamp3']) if (is(F, e, s)) { F.sfx('thud'); F.shake(3); puff(e, 'dust', e.x + e.face * 30, e.fl); burst(e.bits, e.x + e.face * 30, e.fl - 3, 6, WOADC, { sx: 5, sy: 4 }); } if (F.done(e)) { F.anim(e, 'rush', true); F.sfx('groan'); e.gait = 0; e.tm = 0; } return;
  }
  if (e.anim === 'rush') {
    if (e.tm % 3 === 0) { e.gait = (e.gait + 1) % 8; e.x += e.face * RUNS; if (e.gait % 4 === 1) { F.sfx('step'); puff(e, 'dust', e.x - e.face * 30, e.fl); burst(e.bits, e.x - e.face * 40, e.fl - 40, 3, WOADC, { sx: 3, sy: 3 }); } } e.at = (e.gait || 0) * 3; const t = Math.abs(anchor(e, F, 'tip')[0] - e.x);
    if (!e.hitOnce && swept(e, F, t - 46, t, 46, 4, atk * 1.4)) e.hitOnce = true; e.road[0] = e.x + e.face * 60;
    if (e.feint && Math.abs(p.x - e.x) < 200 && (p.x - e.x) * e.face > 0) { go('reap'); e.last = 'reap'; e.at = at(F, e, 'back') - 1; F.sfx('step'); puff(e, 'dust', e.x + e.face * 40, e.fl); return; }
    if ((e.endX - e.x) * e.face <= 0) { e.wall = e.x <= lo + 4 || e.x >= hi - 4; e.x = F.clamp(e.x, lo, hi); e.warn = 0; F.anim(e, 'drive', true); F.sfx('slam'); F.sfx('clang'); F.shake(8); } return;
  }
  if (is(F, e, 'deep')) { const b = anchor(e, F, 'blade'); burst(e.bits, b[0], e.fl - 5, 14, STONE, { sx: 6, sy: 6 }); burst(e.bits, b[0], e.fl - 5, 7, SPARK, { sx: 6, sy: 5 }); puff(e, 'dust', b[0], e.fl); }
  if (e.at < 4 && !e.hitOnce && swept(e, F, 90, 214, 54, 0, atk * 1.4)) e.hitOnce = true; if (e.at > 6 && e.at < at(F, e, 'free')) e.stuckT = 2; if (is(F, e, 'pull') && (e.jar = 6)) F.sfx('grind');
  if (!e.wall && e.at === at(F, e, 'pull') + 9) e.at = at(F, e, 'free') - 1;   // (out in the yard it is soon out; at the wall it is in to the socket)
  if (F.done(e)) { go('idle'); e.cd = 10; }
}
// the rattle, and they run the vat right along
function rattle(e, F, tm, go) {
  const v = e.vat, p = F.p; if (is(F, e, 'up')) { F.sfx('tell'); if (!v.run) { const d = v.x - e.o < WIDE * TT / 2 ? 1 : -1, xs = []; for (let i = -2; i <= 4; i++) { const x = p.x + i * d * 98; if (x > e.o + 60 && x < e.o + WIDE * TT - 60) xs.push(x); } xs.sort((a, b) => (a - b) * d); v.run = { d, xs, sp: 5.5, haul: true }; v.tip = 3; v.to = null; const s = xs[0] - d * 170 - LIP[0]; v.run.from = d > 0 ? Math.max(e.o + 60, Math.min(v.x, s)) : Math.min(e.o + WIDE * TT - 60, Math.max(v.x, s)); v.d = d; v.wait = Math.max(0, Math.round((170 - Math.abs(xs[0] - v.run.from - LIP[0])) / 5.5)); } }
  if (e.at >= at(F, e, 'up') && e.at < at(F, e, 'away') && e.at % 4 === 0) F.sfx('knock'); if (e.at >= at(F, e, 'away') - 1 && v.run && tm < 260 && (v.run.d > 0 ? v.x + LIP[0] < p.x + 70 : v.x + LIP[0] > p.x - 70)) e.at = at(F, e, 'up') + 1;   // (he keeps it going till they have been over a man)
  if (F.done(e)) { go('idle'); e.cd = 14; }
}
// the wet coat
function wring(e, F, tm, go, atk) {
  if (e.broken && e.at < at(F, e, 's0')) { go('reel'); e.guardCd = 380; F.freeze(4); return; } const s = at(F, e, 's0'), g = at(F, e, 'giddy'), l = at(F, e, 'fall'), w = e.at < s + 3 ? 60 : 84;
  if (is(F, e, 'wrap')) F.sfx('tell'); if (is(F, e, 'held')) F.sfx('creak'); if (e.at >= s && e.at < l) { if ((e.at - s) % 9 === 0) { F.sfx('swingHeavy'); e.hitOnce = false; } if (e.at % 2 === 0) burst(e.bits, e.x + F.rnd(-80, 80), e.fl - 76, 2, WOADC, { sx: 9, sy: 3 }); if (!e.hitOnce && !(e.wrung > 0) && swept(e, F, -w, w, 116, 38, atk * 1.1)) { e.hitOnce = true; e.wrung = 40; } }
  if (e.wrung > 0) e.wrung--; if (e.at > g + 2 && e.at < g + 44) e.stuckT = 2; if (is(F, e, 'giddy')) { F.sfx('groan'); e.guardCd = 420; } if (F.done(e)) { go('idle'); e.cd = 10; }
}
// half his life: they have had enough of him up there
function doused(e, F, go) {
  const v = e.vat, X = e.x + e.face * 6; if (e.at < at(F, e, 'look2')) { v.to = X - LIP[0]; v.fast = true; if (Math.abs(v.x - v.to) > 4 && e.at > 10) e.at = 10; if (is(F, e, 'look2')) F.sfx('creak'); }
  if (e.at === at(F, e, 'look2') - 1) { v.to = null; v.fast = false; v.tip = 2; v.tt = 0; v.over = e; F.sfx('creak'); }
  if (e.at === at(F, e, 'hit') - 1 && !v.fell) { if (!v.down) { e.at--; } else v.fell = true; }   // (it comes when it comes)
  if (is(F, e, 'hit')) { F.shake(10); F.freeze(5); F.sfx('slam'); F.sfx('squelch'); const c = anchor(e, F, 'crown'); burst(e.bits, c[0], c[1] + 10, 30, WOADC, { sx: 10, sy: 6 }); e.hatAt = { x: c[0] - e.face * 6, y: c[1] - 14, vx: -e.face * 2.4, vy: -5, t: 0 }; e.lampAt = { x: e.x - e.face * 80, y: e.fl - 190, vx: e.face * 3.1, vy: -2.4, t: 0 }; F.sfx('hiss'); }
  if (is(F, e, 'hand')) F.sfx('drain'); if (is(F, e, 'roar')) { F.sfx('groan'); F.shake(9); e.ph = 2; } if (e.at > at(F, e, 'roar') && e.at % 10 === 0) { F.shake(5); }
  if (e.at > at(F, e, 'run') && e.at < at(F, e, 'roar') && e.at % 4 === 0) { const c = anchor(e, F, 'chest'); burst(e.bits, c[0] + F.rnd(-26, 26), c[1] + F.rnd(-20, 40), 1, WOADC, { sx: 0.6, sy: 0.4 }); }
  if (F.done(e)) { e.ph = 2; v.fell = v.down = false; v.over = null; e.harmless = false; e.hp = Math.min(e.hp, Math.ceil(e.hpMax * 0.5)); go('idle'); e.cd = 14; e.n = 0; e.last = ''; e.press = 0; e.guardCd = 200; }
}

// ---------------------------------------------------------------- what is loose: the vat, what comes out of it, what has fallen
function tickWorld(e, F) {
  const v = e.vat, dead = e.st === 'dying' || e.st === 'remains', atk = dead ? 0 : F.st(e).atk, lo = e.o + 60, hi = e.o + WIDE * TT - 60, wasV = v.v;
  // the vat goes along: after the light, or right along when the rattle has gone, or to the end of its rail to be filled
  if (v.run) {
    const r = v.run; if (r.haul) { const q = r.from - v.x; v.v = Math.sign(q) * Math.min(12, Math.abs(q)); v.x += v.v; v.tip = 0; if (Math.abs(q) <= 12) { r.haul = false; v.x = r.from; } }   // (they haul it back to where it is to begin)
    else if (v.wait > 0) v.wait--; else { v.x += r.d * r.sp; v.v = r.d * r.sp; } if (!r.haul) v.tip = 4; const x = v.x + LIP[0];
    for (const q of r.xs) { const away = (q - x) * r.d; if (!r.haul && away <= r.sp * 26 + (v.wait || 0) * r.sp && !(r.done || (r.done = new Set())).has(q)) { r.done.add(q); e.marks.push({ x: q, y: groundAt(e, q), t: 43 }); } }
    for (const q of r.xs) if (!r.haul && Math.abs(x - q) < r.sp / 2 + 0.01 && !(r.gone || (r.gone = new Set())).has(q)) { r.gone.add(q); gush(e, F, q, 6); } if (F.G.tick % 14 === 0) F.sfx('creak'); if ((r.gone && r.gone.size >= r.xs.length && !(v.wait > 0)) || v.x < lo - 30 || v.x > hi + 30) { v.run = null; v.tip = 3; v.tt = 40; v.v = 0; }
  } else if (v.tip > 1) {   // tipping: an eighth of a second to a picture; let go; and back
    v.v = 0; const t = v.tt = (v.tt || 0) + 1; if (t < 40) { v.tip = t < 9 ? 2 : t < 17 ? 3 : t < 25 ? 4 : 5; if (t % 5 === 0 && t < 26) burst(e.bits, v.x + LIP[0], e.fl - 368 + BEAM + LIP[1], 1, v.k === 'lime' ? LIMEC : WOADC, { sx: 0.6, sy: 0.4, life: 60 }); if (t === 25) gush(e, F, v.x + LIP[0], 26); } else { v.tip = t < 54 ? 5 : t < 60 ? 4 : t < 66 ? 3 : 0; if (t >= 66) { v.sway = 24; v.tt = 0; } }
  } else {
    const to = v.to ?? null; if (to !== null && !dead) { const d = to - v.x, m = v.fast ? 7 : 3.2; v.v = F.clamp(d * 0.12, -m, m); if (Math.abs(d) > 3 && Math.abs(v.v) > 0.4) v.d = Math.sign(d); v.x += v.v; if (Math.abs(v.v) > 1 && F.G.tick % 18 === 0) F.sfx('creak'); } else v.v *= 0.8;
    if (!e.light && e.st !== 'doused') v.to = null; if (Math.abs(wasV) > 1 && Math.abs(v.v) < 1) v.sway = 16;
  }
  if (v.sway > 0) v.sway--; v.x = F.clamp(v.x, lo - 20, hi + 20);
  for (const m of e.marks) m.t--; e.marks = e.marks.filter((m) => m.t > 0);
  for (const s of e.sheets) {
    s.t++; const H = s.y - (e.fl - 368 + BEAM + LIP[1]); if (!s.hit && drop(s.t) >= H) {
      s.hit = s.t; F.sfx('squelch'); F.sfx('slam'); F.shake(5); if (e.light && e.light.pour) e.light.landed = true; e.fx.push({ n: s.k + 'spl', x: s.x, y: s.y, per: 5, t: 0, last: 4, life: 25 }); burst(e.bits, s.x, s.y - 5, 12, s.k === 'lime' ? LIMEC : WOADC, { sx: 8, sy: 6 }); e.puds.push({ x: s.x, y: s.over ? e.fl : s.y, k: s.k, t: 0 }); if (e.puds.length > 7) e.puds.shift();
      if (s.over) v.down = true; else if (s.y > e.fl - 4 && s.L > 20) for (const d of [-1, 1]) e.runs.push({ x: s.x + d * 22, y: s.y, d, k: s.k, sp: 3.2, t: 0, life: 30, of: s });
    }
    if (s.t >= s.L) s.end = (s.end || 0) + 1; if (s.hit && !s.over && !dead && !e.harmless && !(s.end && drop(s.end) > H - 60) && !s.hd && zap(F, s.x - 22, s.y - 200, 44, 200, Math.round(atk * 1.3), s.x)) s.hd = true;
    if (s.hit && s.k === 'lime' && s.t % 8 === 0) e.fx.push({ n: 'steam', x: s.x + F.rnd(-30, 30), y: s.over ? e.fl : s.y, per: 7, t: 0, last: 5, life: 42 });
    if (s.end && drop(s.end) >= H) s.dead = true;
  } e.sheets = e.sheets.filter((s) => !s.dead);
  for (const q of e.runs) { q.t++; q.x += q.d * q.sp; if (q.x < e.o + 20 || q.x > e.o + WIDE * TT - 20) q.t = q.life; if (q.t % 5 === 0) burst(e.bits, q.x, q.y - 14, 1, q.k === 'lime' ? LIMEC : WOADC, { sx: 2, sy: 2 }); if (!dead && !q.hd && !(q.of && q.of.hd) && zap(F, q.x - 12, q.y - 17, 24, 17, Math.round(atk * 0.9), q.x - q.d * 20)) q.hd = true; }
  for (const q of e.runs) if (q.t >= q.life) e.fx.push({ n: q.k + 'spl', x: q.x, y: q.y, per: 4, t: 8, last: 4, life: 20 }); e.runs = e.runs.filter((q) => q.t < q.life);
  for (const q of e.puds) q.t++; e.puds = e.puds.filter((q) => q.t < 280 || dead); for (const s of e.fx) s.t++; e.fx = e.fx.filter((s) => s.t < s.life);
  for (const [k, r] of [['hatAt', 6], ['lampAt', 20]]) { const h = e[k]; if (h && !h.lie) { h.t++; h.vy += 0.26; h.x = F.clamp(h.x + h.vx, e.o + 40, e.o + WIDE * TT - 40); h.y += h.vy; if (h.y > e.fl - r) { h.y = e.fl - r; if (h.vy > 3) { h.vy *= -0.34; h.vx *= 0.6; F.sfx(k === 'lampAt' ? 'clang' : 'step'); } else { h.lie = true; if (k === 'lampAt') { F.sfx('hiss'); e.fx.push({ n: 'steam', x: h.x, y: e.fl - 10, per: 7, t: 0, last: 5, life: 42 }); } } } } }
  stepBits(e.bits, e.fl - 1); if (e.bits.length > 150) e.bits.splice(0, e.bits.length - 150);
}
function gush(e, F, x, L) { const on = !!e.vat.over || (e.ph === 1 && Math.abs(x - e.x) < 56); e.sheets.push({ x: Math.round(x), y: on ? e.fl - 196 : groundAt(e, x), k: e.vat.k, t: 0, L, over: on }); F.sfx('drain'); }   // (over: it is on his own hat, and goes no further)
