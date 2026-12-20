// The Plague Rook, boss of the Rookeries in the City State of Phobos (src/phobos.js): the plague-doctor who walked
// the tenement roofs on stilts when the sickness came, and stayed up there with the rooks after the last house was
// shut. Art: tools/art/bosses/rookeries.mjs (his coat is its own layer, coat_<anim>). The arena is the roofs: slate
// ridges at two heights to run along, the city's roofs and chimneys far behind.
//   the Sweep   he draws the crook back behind him, hook low (the tell), then sweeps it along the slates in front of
//               him: jump it.
//   the Flock   he throws his coat open, arms wide (the tell), and the rooks come out of it; each one wheels up, then
//               dives straight at where he stands. A blow cuts a rook down.
//   the Stride  he sinks on his stilts (the tell) and leaps; his shadow on the slates shows where the points come
//               down (where he stood when it jumped).
// At half his life he tears the coat off and throws it down: under it is a gaunt grey thing with feathers growing
// out of it. The rooks no longer go back: they wheel over the roofs and dive at him on their own, the Flock is
// bigger, and when the points come down the slates crack out both ways (jump it).
import { lean } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst, shock, stepShock } from './_phobos.js';

const TT = 16, SLATE = ['#24223f', '#353558', '#4c4f76'], FEATH = ['#17112a', '#2a1f48', '#463a76'];
const LEDGES = [[6, 11, 4], [14, 18, 4], [20, 28, 8], [33, 37, 4], [42, 46, 4], [51, 59, 8], [61, 65, 4], [68, 73, 4]];

export default lean({
  area: 'rookeries', id: 'rookeries', name: 'The Plague Rook', remains: true,
  hp: 600, atk: 7, def: 0, xp: 280, gold: [90, 170], w: 30, h: 260, touch: 0, fly: true,
  weak: ['fire'], resist: [], immune: [],

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of LEDGES) A.plat(o + x0, o + x1, F0 - up);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.n = 0;
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.rooks = []; e.bits = []; e.shocks = []; e.dusts = []; e.coatAt = null; e.leap = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.coatAt = e.x + 90; }
    else F.anim(e, 'idle');
    setBox(e);
  },

  hit(e, dmg, a, F) { if (e.st === 'tear' || e.st === 'intro') return false; },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F);
    const dx = p.x - e.x, ad = Math.abs(dx), up = p.y < e.fl - 40;
    switch (e.st) {
      case 'wait': go('intro', 'flock'); e.harmless = true; F.sfx('groan'); break;
      case 'intro': if (e.at === frameStart(F, e, 2)) { F.shake(3); for (let i = 0; i < 6; i++) e.rooks.push(rook(e, F, i, true)); } if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 30; } break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('tear', 'tear'); e.harmless = true; F.sfx('groan'); break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { F.anim(e, 'idle'); if (tm % 30 === 0) F.face(e); } break; }
        F.face(e); e.n++;
        let k;
        if (up) k = Math.random() < 0.55 ? 'flock' : 'stride';
        else if (ad < 250) k = Math.random() < 0.7 ? 'sweep' : 'stride';
        else k = Math.random() < 0.4 ? 'walk' : Math.random() < 0.5 ? 'flock' : 'stride';
        if (k === e.last && Math.random() < 0.6) k = k === 'sweep' ? 'flock' : 'sweep';
        if (k === 'flock' && e.rooks.length > 4) k = 'stride';
        e.last = k;
        if (k === 'walk') { go('walk', 'walk'); e.cd = 40 + F.irnd(0, 30); }
        else if (k === 'sweep') { go('sweep', 'sweep'); e.hitOnce = false; F.sfx('creak'); }
        else if (k === 'flock') { go('flock', 'flock'); F.sfx('groan'); }
        else { go('stride', 'leap'); e.hitOnce = false; e.leap = { tx: F.clamp(p.x, e.o + 90, e.o + 80 * TT - 90) }; F.sfx('creak'); }
        break;
      }
      case 'sweep': {
        const t0 = frameStart(F, e, 4);
        if (e.at === t0) { F.sfx('swingHeavy'); burst(e.bits, e.x + e.face * 150, e.fl - 2, 8, SLATE, { sx: 4, sy: 2 }); }
        if (e.at >= t0 - 2 && e.at < t0 + 6 && !e.hitOnce && zap(F, e.x + (e.face > 0 ? 20 : -250), e.fl - 34, 230, 34, Math.round(F.st(e).atk * 1.1), e.x)) e.hitOnce = true;
        if (F.done(e)) { if (P2 && !e.twice) { e.twice = true; go('sweep', 'sweep'); e.hitOnce = false; e.at = frameStart(F, e, 2); } else { e.twice = false; go('idle', 'idle'); e.cd = P2 ? 24 : 40; } }
        break;
      }
      case 'flock': {
        const t0 = frameStart(F, e, 2), n = P2 ? 6 : 4;
        if (e.at >= t0 && e.at < t0 + n * 6 && (e.at - t0) % 6 === 0) { e.rooks.push(rook(e, F, (e.at - t0) / 6, false)); F.sfx('jump'); }
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 30 : 50; }
        break;
      }
      case 'stride': {
        const L = e.leap, ts = frameStart(F, e, 2);
        if (e.anim === 'leap' && e.at === ts) { L.x0 = e.x; L.t = 0; L.T = P2 ? 40 : 48; F.sfx('jump'); burst(e.bits, e.x, e.fl - 2, 8, SLATE, { sx: 4, sy: 2 }); e.face = Math.sign(L.tx - e.x) || e.face; }
        if (e.anim === 'leap' && e.at >= ts) {
          L.t++; const k = Math.min(1, L.t / L.T); e.x = L.x0 + (L.tx - L.x0) * k; e.y = e.fl - Math.sin(k * Math.PI) * 70;
          if (e.at >= frameStart(F, e, 3) + 7) e.at = frameStart(F, e, 3);   // hold the last frame in the air
          if (k >= 1) { e.y = e.fl; F.anim(e, 'land', true); F.shake(P2 ? 10 : 7); F.sfx('slam'); e.dusts.push({ x: e.x, t: 0 });
            if (P2) shock(e.shocks, e.x, e.fl, 3.8, 70, 16); }
        }
        if (e.anim === 'land') {
          if (e.at < 8 && !e.hitOnce && zap(F, e.x - 44, e.fl - 70, 88, 70, Math.round(F.st(e).atk * 1.2), e.x)) e.hitOnce = true;
          if (F.done(e)) { e.leap = null; go('idle', 'idle'); e.cd = P2 ? 20 : 36; }
        }
        break;
      }
      case 'tear':
        if (e.at === frameStart(F, e, 3)) { e.ph = 2; F.shake(8); F.sfx('gore'); e.coatAt = e.x - e.face * 70; burst(e.bits, e.x, e.y - 160, 20, FEATH, { sx: 5, sy: 3 }); for (let i = 0; i < 4; i++) e.rooks.push(rook(e, F, i, true)); }
        if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 16; }
        break;
    }
    if (e.st !== 'stride') e.y = e.fl;
    e.x = F.clamp(e.x, e.o + 70, e.o + 80 * TT - 70);
    // in his rage the rooks come at him by themselves
    if (P2 && e.st !== 'dying' && tm % 80 === 0 && e.rooks.length < 6) e.rooks.push(rook(e, F, 0, false, true));
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, o = e.o, fl = e.fl;
    // the city's roofs far behind, then the slate ridges (the ledges)
    for (let x = -40; x < 80 * TT + 200; x += 200) F.drawFrame(ctx, e, 'skyline', o + x - cx - Math.round((cx - o) * 0.0), fl - 8 - cy, ((x / 200) & 1) === 1, null);
    for (const [x0, x1, up] of LEDGES) for (let x = x0; x <= x1; x += 4) F.drawFrame(ctx, e, 'ridge', o + Math.min(x, x1 - 3) * TT - cx, fl - up * TT - cy, false, null);
    if (e.coatAt !== null) F.drawFrame(ctx, e, 'coatlie', e.coatAt - cx, fl - cy, e.face < 0, null);
    // his shadow where the points come down
    if (e.leap && e.st === 'stride') { ctx.fillStyle = 'rgba(10,6,20,0.45)'; const w = 70; ctx.fillRect(Math.round(e.leap.tx - w / 2 - cx), Math.round(fl - 3 - cy), w, 3); if ((G.tick >> 2) & 1) { ctx.fillStyle = '#d42a2a'; for (let i = -24; i <= 24; i += 6) ctx.fillRect(Math.round(e.leap.tx + i - cx), Math.round(fl - 2 - cy), 2, 2); } }
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1 || (e.st === 'tear' && e.at < frameStart(F, e, 3))) F.drawAnim(ctx, e, sx, sy, 'coat_' + e.anim);
    for (const r of e.rooks) F.drawFrame(ctx, e, 'rook' + ((r.t >> 2) & 3), r.x - cx, r.y - cy, r.vx < 0, null);
    for (const d of e.dusts) F.drawFrame(ctx, e, 'dust' + Math.min(3, d.t >> 3), d.x - cx, fl - cy, false, null);
    for (const s of e.shocks) F.drawFrame(ctx, e, 'dust' + ((s.t >> 2) % 4), s.x - cx, s.y - cy, s.d < 0, null);
    // Drag a pair of broken silver edges across the active ground cut.
    if(e.st==='sweep'){
      const a=e.at-frameStart(F,e,4);
      if(a>=-2&&a<6){
        for(let j=0;j<230;j++){
          const u=j/230, h=6+19*(2*u-1)**2;
          const x=Math.round(sx+e.face*(20+j)),y=Math.round(sy+e.fl-e.y-h);
          ctx.fillStyle=(j-22*a+460)%112<20?'#f4fbff':'#8093ae';
          if((j+a+16)%17<14)ctx.fillRect(x,y,1,1);
          if((j+12-a)%29<7)ctx.fillRect(x,y-3-((j%13)>>2),1,1)
        }
      }
    }
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.y = e.fl; e.leap = null; e.shocks.length = 0;
    for (const r of e.rooks) burst(e.bits, r.x, r.y, 4, FEATH); e.rooks.length = 0;
    F.anim(e, 'death', true); F.shake(10); F.sfx('groan');
    return true;
  },
  // the stilts give and he goes over like a felled tree; the rooks leave him
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e);
    if (tm === 20) { F.sfx('creak'); for (let i = 0; i < 8; i++) e.rooks.push({ x: e.x + F.rnd(-30, 30), y: e.y - F.rnd(100, 200), vx: F.rnd(-3, 3), vy: -F.rnd(1, 3), t: 0, st: 'flee' }); }
    if (tm === 50) { F.shake(14); F.sfx('slam'); F.sfx('thud'); burst(e.bits, e.x - e.face * 120, e.fl - 3, 20, SLATE, { sx: 6, sy: 3 }); }
    if (tm === 200) { e.st = 'remains'; e.remains = true; }
  },
}, { hide: 0.06, hug: 0.1, hugN: 150, atk: (e) => !/^(wait|intro|idle|walk|break|tear|melt|stride|doused|rstop|rset|dying|remains|roar)$/.test(e.st || 'idle') });

function setBox(e) {
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - (e.face > 0 ? 170 : -20), e.fl - 40, 150, 40]; return; }
  e.box = [e.x - 30, e.y - 262, 60, 262];
}
function walk(e, F, P2) {
  F.anim(e, 'walk'); if (e.at % 6 === 0) { F.face(e); e.x += e.face * (P2 ? 9 : 8); if (e.at % 24 === 0) F.sfx('knock'); }
  if (Math.abs(F.p.x - e.x) < 200) e.cd = Math.min(e.cd, 2);
}
// a rook: out of his coat, up and away to a place over the roofs, a moment there, then a straight dive at him
function rook(e, F, i, free, wild) {
  const c = anchor(e, F, 'chest'), side = i & 1 ? 1 : -1;
  if (wild) return { x: F.clamp(F.p.x + F.rnd(-300, 300), e.o + 30, e.o + 80 * TT - 30), y: 50, vx: 0, vy: 0, t: 0, st: 'wait', hold: 30, gx: 0, gy: 0 };
  const gx = F.clamp(e.x + side * (60 + i * 40), e.o + 30, e.o + 80 * TT - 30), gy = 70 + (i % 3) * 30;
  return { x: c[0], y: c[1], vx: 0, vy: 0, t: 0, st: free ? 'flee' : 'rise', gx, gy, hold: 16 + i * 6 };
}
function tickWorld(e, F) {
  const p = F.p, dmg = Math.round(F.st(e).atk * 0.7);
  for (const r of e.rooks) {
    r.t++;
    if (r.st === 'rise') { r.x += (r.gx - r.x) * 0.08; r.y += (r.gy - r.y) * 0.08; r.vx = r.gx - r.x || 0.1; if (Math.abs(r.gy - r.y) < 6) { r.st = 'wait'; } }
    else if (r.st === 'wait') { r.y += Math.sin(r.t * 0.3) * 0.6; r.vx = p.x - r.x; if (--r.hold <= 0) { const tx = p.x, ty = p.y - 30, d = Math.hypot(tx - r.x, ty - r.y) || 1; r.vx = (tx - r.x) / d * 4.6; r.vy = (ty - r.y) / d * 4.6; r.st = 'dive'; F.sfx('dash'); } }
    else if (r.st === 'dive') { r.x += r.vx; r.y += r.vy; if (!e.dying && zap(F, r.x - 9, r.y - 7, 18, 14, dmg, r.x - r.vx * 4)) r.done = true; if (r.y > e.fl - 6) { r.vy = -Math.abs(r.vy) * 0.8; r.st = 'flee'; } }
    else { r.x += r.vx; r.y += r.vy; r.vy -= 0.08; }
    // a blow cuts it down
    if (p.atk && r.st !== 'flee' && Math.abs(r.x - (p.x + p.face * 26)) < 30 && r.y > p.y - 70 && r.y < p.y + 4) { r.done = true; F.sfx('hit'); burst(e.bits, r.x, r.y, 6, FEATH); }
    if (r.t > 260 || r.y < -40 || r.x < e.o - 40 || r.x > e.o + 80 * TT + 40) r.done = true;
  }
  e.rooks = e.rooks.filter((r) => !r.done);
  for (const d of e.dusts) d.t++; e.dusts = e.dusts.filter((d) => d.t < 32);
  stepShock(e.shocks, F, Math.round(F.st(e).atk * 0.6), e.x, e.o + 24, e.o + 80 * TT - 24);
  stepBits(e.bits, e.fl - 1);
}
