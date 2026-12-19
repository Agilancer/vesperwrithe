// The Capstan Bull, boss of the Barbican in the City State of Phobos (src/phobos.js) and the first lord on the road:
// the hell-ox the gate-wardens broke to the drawbridge capstan, black, branded, an iron mask riveted over its face,
// the yoke still bolted on its neck and the capstan's chains dragging from it. Art: tools/art/bosses/barbican.mjs
// (the mask is its own layer, mask_<anim>; what burns once it is off is fury_<anim>). The arena is the winch-house:
// oak beams on iron brackets along the walls, low ones (four rows up) to step up from and galleries above them
// (eight rows up). He passes under a gallery; his hump is higher than a low beam.
//
// He never hurts by standing there (his bulk only shoulders a man out of it): every hurt is a move with a tell.
//   the Charge  (he is in front, some way off, on the floor or a low beam) three rakes of the forefoot and a snort,
//               then the length of the house with his head down. Get up on a gallery, or stand on a low beam and
//               jump as he goes under. If he misses he meets the wall, crumples and stands dazed: the long opening.
//               If he catches his man he only skids to a stop.
//   the Toss    (close in front, floor or low beam) the head goes right down between his knees, then the horns come
//               up through everything in front of him, higher than a low beam. Hop back out of it.
//   the Rear    (middling, or under a gallery his man stands on) he stands up on his hocks and holds there, then comes
//               down: the forefeet crush, a shock runs both ways along the flags (jump it). Up there, his forefeet
//               strike the gallery.
//   the Kick    (close behind him) he looks back, gathers, and both hind hooves go out behind. Hop back; the ribs
//               are the safe place. After it he must
//   Turn        he does not snap round: the forehand comes up and he swings on his hocks, his flank open all the way.
// Blows on the mask and horns ring and count a third; the flank, hump and quarters take them whole.
// At half his life he beats the mask off on the flags: the face is raw, the eyes and the brands burn, and blows on the
// head count whole. Then also:
//   the Lash    he hauls the long chain round behind him and throws it out along the floor in front (head low in the
//               tell: jump it) or at the height of a man's chest (head high: duck it).
//   the Fire    he draws breath with his head back, then pours a low gout along the flags; two patches go on burning.
//   Stones      every crash and stomp opens cracks in the vault: a crack, a trickle of dust and a mark on the floor,
//               then the stone. One that lands on HIM stuns him and costs him blood.
//   he charges twice running (three times under a quarter of his life, and a wall struck bucks a man off the gallery
//   beside it), turning at the wall, and only then stands dazed.
import { zap, frameStart, stepBits, drawBits, burst, shock, stepShock, makeChain, stepChain, nodeSpeed } from './_phobos.js';

const TT = 16, STONE = ['#24223f', '#353558', '#4c4f76', '#6a7095'], FIRE = ['#ffc23c', '#f47a18', '#fff3a8', '#c83a0c'], DUST = ['#4c4f76', '#6a7095', '#8f98b5'], IRONC = ['#5d6c88', '#93a3b8', '#c3d1e4'];
const BEAMS = [[9, 13, 4], [17, 20, 4], [30, 33, 4], [38, 41, 4], [46, 49, 4], [59, 62, 4], [66, 70, 4], [8, 21, 8], [29, 50, 8], [58, 71, 8]];   // x0, x1 (tiles from the arena's 80), rows up
const LO = 128, HI = 80 * TT - 128, CEIL = 34;
// frame names of the links, so drawing a chain makes no strings: LN[kind][face][angle]
const LN = {}; for (const k of ['lk', 'ls']) { LN[k] = [[], []]; for (let f = 0; f < 2; f++) for (let a = 0; a < 16; a++) LN[k][f].push(`${k}${f}_${a}`); }
const PUFF = { puff: ['puff0', 'puff1', 'puff2', 'puff3'], steam: ['steam0', 'steam1', 'steam2', 'steam3'], snort: ['snort0', 'snort1', 'snort2', 'snort2'] };
const NM = (p, n) => Array.from({ length: n }, (_, i) => p + i), DUSTF = NM('dust', 4), GOUT = NM('gout', 4), BURN = NM('burn', 4), CRACK = NM('crack', 4), STONEF = NM('stone', 3), MASKF = NM('maskfly', 8);
const AX = [0, 0];
// an anchor of the frame he is in, into AX (world px)
function at(e, F, key) { const an = F.an(e), a = an && an[key] && an[key][F.frame(e)]; if (!a) { AX[0] = e.x; AX[1] = e.y - 60; return AX; } AX[0] = e.x + e.face * a[0]; AX[1] = e.y + a[1]; return AX; }

export default {
  area: 'barbican', id: 'barbican', name: 'The Capstan Bull', remains: true, tall: 150, bare: true,
  hp: 280, atk: 9, def: 0, xp: 240, gold: [80, 150], w: 60, h: 88, armour: true, touch: 0,
  weak: ['ice'], resist: ['fire'], immune: [],

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of BEAMS) A.plat(o + x0, o + x1, F0 - up);
    A.ent('candle', 5, F0); A.ent('candle', A.W - 6, F0);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.run = 0; e.wf = 0;
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.shocks = []; e.bits = []; e.stones = []; e.puffs = []; e.burns = []; e.maskObj = null; e.buck = 0; e.buckX = 0; e.gout = 0;
    e.ch = [mk('yokeF', 'lk', 8, 8, e), mk('yoke', 'lk', 19, 9, e), mk('collar', 'ls', 6, 6, e), mk('ring', 'ls', 4, 6, e), mk('shk', 'ls', 3, 6, e)]; e.pin = null; e.settle = 0;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.dead2 = true; e.maskObj = { x: e.x + 130, y: e.fl, lie: true, t: 0 }; }
    else F.anim(e, 'idle');
    setBox(e);
  },

  // blows on the iron ring and count a third while the mask is on; nothing counts while he tears it off
  hit(e, dmg, a, F) {
    if (e.st === 'break' || e.st === 'intro' || e.st === 'wait') return false;
    const b = F.atkBox(); if (e.ph !== 1 || !b || a.el) return;
    const f = e.face, x0 = f > 0 ? e.x - 70 : e.x - 44, x1 = x0 + 114;   // rump to shoulder: the hide
    if (b[0] < x1 && b[0] + b[2] > x0) return;
    const d = Math.max(1, Math.round(dmg / 3)); e.hp = Math.max(1, e.hp - d); at(e, F, 'head');
    F.number(e.x, e.fl - 104, d, '#8f98b5'); F.sfx('clank'); burst(e.bits, AX[0], AX[1], 6, IRONC, { sx: 4, sy: 3, life: 12 });
    return false;
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, atk = F.st(e).atk, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F); e.camX = e.st === 'paw' || e.st === 'intro' || (e.st === 'charge' && tm < 40) ? e.x : null;
    const dx = p.x - e.x, ad = Math.abs(dx), front = dx * e.face > 0, py = e.fl - p.y, low = e.hp < e.hpMax * 0.25, f = e.face;
    switch (e.st) {
      case 'wait': go('intro', 'paw'); e.harmless = true; F.face(e); break;
      case 'intro':   // he scrapes the flags once and bellows
        if (e.at === frameStart(F, e, 2)) { F.sfx('step'); hoofDust(e, F); }
        if (F.done(e) && e.anim === 'paw') { F.anim(e, 'break', true); e.at = frameStart(F, e, 6); F.sfx('groan'); F.shake(6); puff(e, F, 'steam'); }
        if (e.anim === 'break' && F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 24; }
        break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp <= e.hpMax * 0.5) { go('break', 'break'); e.harmless = true; F.sfx('groan'); F.shake(6); break; }
        if (e.st === 'walk') walk(e, F, P2); else { F.anim(e, 'idle'); if (e.at === frameStart(F, e, 3)) puff(e, F, P2 ? 'snort' : 'steam'); }
        if (--e.cd > 0) break;
        decide(e, F, go, dx, ad, front, py, P2, low);
        break;
      }
      case 'back': {   // he backs off the wall, head low, watching
        F.anim(e, 'walk'); e.at -= 2; if (e.at < 0) e.at += 56;
        const fr = F.frame(e); if (fr !== e.wf) { e.wf = fr; e.x -= f * 5; if (fr === 1 || fr === 5) F.sfx('step'); }
        if (tm > 120 || ad >= 196 || !front) { go('idle', 'idle'); e.cd = 6; }
        break;
      }
      case 'paw':   // the tell: three rakes and a snort
        if (P2 && !e.run && tm % 2 === 0 && e.at < frameStart(F, e, 5)) e.at++;   // quicker once the mask is off, but never when he has just turned at the wall
        if (e.at === frameStart(F, e, 2) || e.at === frameStart(F, e, 4)) { F.sfx('step'); F.shake(2); hoofDust(e, F); }
        if (e.at === frameStart(F, e, 5)) { F.sfx('dash'); puff(e, F, P2 ? 'snort' : 'steam'); }
        if (F.done(e)) { go('charge', 'charge'); e.struck = 0; F.sfx('groan'); }
        break;
      case 'charge': {
        const sp = P2 ? 6.6 : 5.5;
        e.x += f * Math.min(sp, 1.5 + tm * 0.45);
        if (e.at % 12 === 0) { F.sfx('thud'); F.shake(2); hoofDust(e, F, true); burst(e.bits, e.x - f * 40, e.fl - 2, 2, FIRE, { sx: 3, sy: 2, life: 10 }); }
        if (!e.struck && tm > 5 && zap(F, f > 0 ? e.x - 50 : e.x - 92, e.fl - 84, 142, 84, Math.round(atk * 1.3), e.x - f * 40)) e.struck = tm;
        if (e.struck && tm - e.struck > 16 && e.x > e.o + LO + 60 && e.x < e.o + HI - 60) { go('skid', 'skid'); e.run = 0; F.sfx('dash'); break; }   // he has his man: he pulls up
        if (e.x <= e.o + LO || e.x >= e.o + HI) {   // the wall
          e.x = F.clamp(e.x, e.o + LO, e.o + HI); F.shake(P2 ? 14 : 11); F.freeze(4); F.sfx('slam'); F.sfx('clank');
          burst(e.bits, e.x + f * 100, e.fl - 44, 18, STONE, { sx: 5, sy: 4 }); burst(e.bits, e.x + f * 96, e.fl - 50, 8, FIRE, { sx: 5, sy: 4, life: 12 });
          for (const c of e.ch) for (const q of c.c.n) q.px -= f * 5;   // the chains whip on past him
          if (P2) { dropStones(e, F, low ? 3 : 2); if (low) { e.buck = 34; e.buckX = f; F.sfx('creak'); } }
          e.run++; e.seen = false; go('crash', 'crash'); e.cd = P2 ? (e.run >= (low ? 3 : 2) ? 100 : 0) : 118;
        }
        break;
      }
      case 'skid': e.x += f * Math.max(0, 3 - tm * 0.2); if (tm < 14 && tm % 3 === 0) burst(e.bits, e.x + f * 40, e.fl - 2, 2, FIRE, { sx: 3, sy: 2, life: 10 }); if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 16 : 30; } break;
      case 'crash':
        if (e.at === frameStart(F, e, 1)) e.x -= f * 6;
        if (F.done(e)) { if (e.cd > 0) { go('daze', 'daze'); F.sfx('groan'); } else { go('turn', 'turn'); e.next = 'paw'; } }
        break;
      case 'daze':   // he stands dazed until his man is on him, then a breath longer (never past five seconds)
        if (!e.seen) { e.cd = 90; if (ad < 120 || tm > 210) e.seen = true; }
        if (tm % 22 === 0) puff(e, F, 'steam'); if (--e.cd <= 0) { e.run = 0; go('idle', 'idle'); e.cd = 16; } break;
      case 'toss': {
        const t0 = frameStart(F, e, 3);
        if (e.at === frameStart(F, e, 1)) puff(e, F, P2 ? 'snort' : 'steam');
        if (e.at === t0) { F.sfx('swingHeavy'); F.shake(3); }
        if (e.at >= t0 && e.at < t0 + 9 && !e.hitOnce && zap(F, f > 0 ? e.x + 36 : e.x - 88, e.fl - 138, 52, 138, Math.round(atk * 1.2), e.x)) e.hitOnce = true;
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 14 : 26; }
        break;
      }
      case 'rear': {
        const t0 = frameStart(F, e, 6);
        if (e.at === frameStart(F, e, 2)) F.sfx('groan');
        // up on his hocks the forefeet strike at what is above him (a gallery)
        if (e.at >= frameStart(F, e, 4) && e.at < frameStart(F, e, 6) && !e.hitOnce && zap(F, f > 0 ? e.x - 6 : e.x - 74, e.fl - 190, 80, 76, Math.round(atk * 1.1), e.x)) e.hitOnce = true;
        if (e.at === t0) {
          F.shake(P2 ? 13 : 10); F.freeze(3); F.sfx('slam'); const x = e.x + f * 46;
          shock(e.shocks, x, e.fl, P2 ? 4 : 3.4, 80, 14); burst(e.bits, x, e.fl - 2, 16, STONE, { sx: 5, sy: 3 }); burst(e.bits, x, e.fl - 2, 6, FIRE, { sx: 5, sy: 3, life: 10 });
          if (P2) dropStones(e, F, 2);
        }
        if (e.at >= t0 && e.at < t0 + 6 && !e.hitOnce && zap(F, f > 0 ? e.x + 14 : e.x - 86, e.fl - 56, 72, 56, Math.round(atk * 1.3), e.x)) e.hitOnce = true;
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 16 : 28; }
        break;
      }
      case 'kick': {
        const t0 = frameStart(F, e, 3);
        if (e.at === t0) { F.sfx('swingHeavy'); F.shake(3); }
        if (e.at >= t0 && e.at < t0 + 9 && !e.hitOnce && zap(F, f > 0 ? e.x - 120 : e.x + 78, e.fl - 84, 42, 84, Math.round(atk * 1.1), e.x)) e.hitOnce = true;
        if (e.at === frameStart(F, e, 6)) { F.sfx('thud'); hoofDust(e, F, true); }
        if (F.done(e)) { if ((p.x - e.x) * f < 0) { go('turn', 'turn'); e.next = ''; } else { go('idle', 'idle'); e.cd = 12; } }
        break;
      }
      case 'turn':   // up, round on the hocks, down
        if (P2 && tm % 3 === 0) e.at++;
        if (!e.turned && e.at >= frameStart(F, e, 3)) { e.turned = true; e.x = F.clamp(e.x - f * 96, e.o + LO, e.o + HI); e.face = -f; F.sfx('step'); }
        if (F.done(e)) { e.turned = false; F.sfx('thud'); F.shake(3); hoofDust(e, F); if (e.next === 'paw') { go('paw', 'paw'); F.sfx('groan'); } else { go('idle', 'idle'); e.cd = 8; } e.next = ''; }
        break;
      case 'lash': {
        const t0 = frameStart(F, e, 3), c = e.ch[1].c, hy = e.hiLash ? 52 : 7;
        if (tm === 1) F.cue('lash', .54);
        if (e.at < t0) { const k = Math.min(1, e.at / 20); e.pin = e.pin || [0, 0]; e.pin[0] = e.x - f * (e.hiLash ? 10 + 30 * k : 40 + 40 * k); e.pin[1] = e.fl - (e.hiLash ? 60 + 70 * k : hy); if (tm % 3 === 0) burst(e.bits, e.x + f * (70 + ((tm * 37) % 120)), e.fl - hy, 1, FIRE, { sx: 1, sy: e.hiLash ? 0.6 : 1.6, g: e.hiLash ? 0 : 0.2, life: 9 }); }
        else if (e.at < t0 + 15) {
          const k = Math.min(1, (e.at - t0) / 9), s = k * k * (3 - 2 * k); e.pin[0] = e.x + f * (-80 + 268 * s); e.pin[1] = e.fl - hy;
          if (e.at === t0) { F.sfx('swingHeavy'); F.sfx('clank'); }
          if (k > (e.hiLash ? 0.8 : 0.25) && !e.hitOnce) for (let i = 8; i < c.n.length; i++) { const q = c.n[i]; if ((q.x - e.x) * f > 60 && q.y > e.fl - 62 && zap(F, q.x - 5, (e.hiLash ? Math.min(q.y, e.fl - 47) : q.y) - 5, 10, 10, Math.round(atk * 0.9), e.x)) { e.hitOnce = true; break; } }
          if (!e.hiLash && tm % 2 === 0) burst(e.bits, e.pin[0], e.fl - 2, 1, FIRE, { sx: 4, sy: 3, life: 10 });
        } else e.pin = null;
        if (F.done(e)) { e.pin = null; go('idle', 'idle'); e.cd = 40; }
        break;
      }
      case 'fire': {
        const t0 = frameStart(F, e, 2);
        if (tm === 1) F.sfx('hiss');
        if (e.at < t0 && tm % 5 === 0) { at(e, F, 'snout'); burst(e.bits, AX[0] + f * 16, AX[1] - 6, 1, FIRE, { sx: 0.5, sy: 0, g: 0, life: 8 }); }
        if (e.at === t0) { F.sfx('cast'); F.sfx('shot'); e.gout = 1; }
        if (e.gout && tm < 78 && e.at >= frameStart(F, e, 4) - 1) e.at = frameStart(F, e, 3);   // he holds it
        if (e.gout) { e.gout++; const len = Math.min(110, e.gout * 10); at(e, F, 'mouth');
          zap(F, f > 0 ? AX[0] : AX[0] - len, e.fl - 30, len, 30, Math.round(atk * 0.8), e.x);
          if (e.gout === 10) e.burns.push({ x: AX[0] + f * 50, t: 0 }); if (e.gout === 20) e.burns.push({ x: AX[0] + f * 104, t: 0 });
          if (tm >= 78) e.gout = 0; }
        if (F.done(e)) { e.gout = 0; go('idle', 'idle'); e.cd = 36; }
        break;
      }
      case 'break':   // the mask comes off
        if (e.at === frameStart(F, e, 1) || e.at === frameStart(F, e, 3)) { F.shake(8); F.sfx('clang'); at(e, F, 'head'); burst(e.bits, AX[0], e.fl - 4, 10, IRONC, { sx: 5, sy: 4, life: 14 }); burst(e.bits, AX[0], e.fl - 4, 6, FIRE, { sx: 5, sy: 4, life: 12 }); }
        if (e.at === frameStart(F, e, 5)) { at(e, F, 'head'); e.maskObj = { x: AX[0], y: AX[1], vx: f * 2.2, vy: -6.4, t: 0 }; F.cue('break'); F.shake(10); F.freeze(6); burst(e.bits, AX[0], AX[1], 14, IRONC, { sx: 5, sy: 5 }); e.ph = 2; }
        if (e.at === frameStart(F, e, 6)) { F.sfx('groan'); F.sfx('rise'); F.shake(12); dropStones(e, F, 3); }
        if (e.at > frameStart(F, e, 6) && e.at < frameStart(F, e, 8)) { if (tm % 5 === 0) puff(e, F, 'snort'); if (ad < 150 && py < 60 && !F.wallAt(p.x + Math.sign(dx) * 3, p.y, 6, 40)) p.x += Math.sign(dx) * 2.4; }   // the bellow drives a man back
        if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 20; }
        break;
    }
    e.x = F.clamp(e.x, e.o + LO, e.o + HI);
    // his bulk shoulders a man out of it (never while he lies stunned, never a man above his back)
    if (e.st !== 'daze' && e.st !== 'crash' && e.st !== 'charge' && py < 60 && !p.dead) { const c = e.x - e.face * 10, d = p.x - c; if (Math.abs(d) < 56) { const s = d >= 0 ? 1 : -1; if (!F.wallAt(p.x + s * 3, p.y, 6, 40)) p.x += s * Math.min(3, 57 - Math.abs(d)); } }
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, jig = e.buck > 0 ? ((G.tick >> 1) & 1 ? 2 : -1) : 0;
    // the capstan and its hawser, the beams along the walls on their brackets
    for (const [x0, x1, up] of BEAMS) { const bk = jig && up === 8 && (e.buckX > 0 ? x0 > 50 : x1 < 30) ? jig : 0; for (let x = x0; x <= x1; x += 4) F.drawFrame(ctx, e, 'beam', e.o + Math.min(x, x1 - 3) * TT - cx, e.fl - up * TT - cy + bk, false, null); }
    for (const s of e.stones) if (s.t < 0) F.drawFrame(ctx, e, CRACK[Math.min(3, (s.t + 64) >> 4)], s.x - cx, CEIL - cy, false, null);
    if (e.maskObj) { const o = e.maskObj; F.drawFrame(ctx, e, o.lie ? 'masklie' : MASKF[(o.t >> 2) & 7], o.x - cx, o.y - cy, o.vx < 0, null); }
    if (!e.hung) { for (let k = 0; k < 120; k++) chains(e, F); e.hung = 1; }   // the chains have hung since before he came: settled on the flags before the first frame, never through them
    if (!e.settle && (e.st === 'remains')) { for (let k = 0; k < 90; k++) chains(e, F); e.settle = 1; }
    chain(ctx, F, e, e.ch[0], cx, cy);
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1) F.drawAnim(ctx, e, sx, sy, 'mask_' + e.anim);
    else if (!e.dead2 && !(e.st === 'dying' && e.tm > 150 && (e.tm > 190 || (G.tick >> 2) & 1))) F.drawAnim(ctx, e, sx, sy, 'fury_' + e.anim, null);
    for (let i = 1; i < e.ch.length; i++) chain(ctx, F, e, e.ch[i], cx, cy, i === 1 && e.st === 'lash' && e.at < 60 && (G.tick & 4) ? 'hit2' : null);   // the chain he means to throw glows
    for (const b of e.burns) F.drawFrame(ctx, e, BURN[((G.tick >> 2) + (b.x | 0)) & 3], b.x - cx, e.fl - cy - (b.t > 86 && (G.tick & 2) ? 400 : 0), false, null);
    if (e.st === 'fire' && !e.gout && e.at < 46) { at(e, F, 'mouth'); const f = e.face, n = 1 + (e.at >> 4); F.drawFrame(ctx, e, PUFF.snort[(G.tick >> 2) % 3], AX[0] - f * 4 - cx, AX[1] - 2 - cy, f < 0, null); for (let i = 0; i < n; i++) if ((G.tick >> 1) & 1 || i < n - 1) F.drawFrame(ctx, e, 'fglow', AX[0] + f * (22 + i * 34) - cx, e.fl - cy, f < 0, null); }
    if (e.gout) { at(e, F, 'mouth'); const len = Math.min(110, e.gout * 10), f = e.face; for (let d = 0; d < len; d += 34) F.drawFrame(ctx, e, GOUT[((G.tick >> 1) + (d >> 3)) & 3], AX[0] + f * (d + (f < 0 ? 0 : 0)) - cx, e.fl - cy, f < 0, null); }
    for (const s of e.stones) if (s.t >= 0) F.drawFrame(ctx, e, STONEF[s.k], s.x - cx, s.y - cy, false, null);
    for (const q of e.puffs) F.drawFrame(ctx, e, PUFF[q.kind][Math.min(3, q.t >> 2)], q.x - cx, q.y - cy, q.flip, null);
    for (const s of e.shocks) F.drawFrame(ctx, e, DUSTF[(s.t >> 2) & 3], s.x - cx, s.y - cy, s.d < 0, null);
    drawBits(ctx, e.bits, e, sx, sy);
    // under a stone to come: a mark on the flags, and dust trickling from the crack
    for (const s of e.stones) if (s.t < 0) { if ((G.tick >> 2) & 1 || s.t > -24) F.drawFrame(ctx, e, 'mark', s.x - cx, e.fl - cy, false, null); ctx.fillStyle = DUST[(G.tick >> 1) % 3]; const n = 2 + ((s.t + 64) >> 4); for (let i = 0; i < n; i++) { const yy = CEIL + 8 + ((G.tick * 5 + i * 53) % (e.fl - CEIL - 12)); ctx.fillRect(Math.round(s.x + ((i * 7) % 9) - 4 - cx), Math.round(yy - cy), 2, 2 + (i & 1)); } }
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.shocks.length = 0; e.stones.length = 0; e.burns.length = 0; e.gout = 0; e.pin = null; e.buck = 0;
    if (e.ph === 1) { e.ph = 2; at(e, F, 'head'); e.maskObj = { x: AX[0], y: AX[1], vx: e.face * 2, vy: -5, t: 0 }; F.sfx('clang'); }
    F.anim(e, 'death', true); F.shake(12); F.freeze(8); F.sfx('groan');
    return true;
  },
  // he reels; the knees go; he ploughs on along the flags on his chest; the quarters stand a moment and fall over; the
  // head comes up for one more breath, and goes down
  dieThink(e, F) {
    const tm = ++e.tm, f = e.face; tickWorld(e, F); setBox(e);
    if (tm === 30) { F.shake(9); F.sfx('slam'); hoofDust(e, F); burst(e.bits, e.x + f * 40, e.fl - 2, 12, STONE, { sx: 4, sy: 2 }); }
    if (tm > 30 && tm < 62) { e.x = F.clamp(e.x + f * (62 - tm) * 0.05, e.o + LO, e.o + HI); if (tm % 4 === 0) { burst(e.bits, e.x + f * 60, e.fl - 2, 2, FIRE, { sx: 3, sy: 2, life: 10 }); e.puffs.push({ x: e.x + f * 50, y: e.fl, t: 0, flip: f > 0, kind: 'puff' }); } }
    if (tm === 68) { F.shake(11); F.sfx('slam'); F.sfx('clank'); burst(e.bits, e.x - f * 50, e.fl - 2, 14, STONE, { sx: 5, sy: 3 }); e.puffs.push({ x: e.x - f * 70, y: e.fl, t: 0, flip: f > 0, kind: 'puff' }); }
    if (tm === 96) { F.sfx('groan'); puff(e, F, 'snort'); } if (tm === 112) puff(e, F, 'steam');
    if (tm === 142) { F.shake(5); F.sfx('thud'); F.sfx('clank'); }
    if (tm === 176) puff(e, F, 'steam');
    if (tm === 200) e.dead2 = true;
    if (tm === 240) { e.st = 'remains'; e.remains = true; }
  },
};

const mk = (key, lk, n, seg, e) => ({ key, lk, c: makeChain(n, seg, e.x, e.y - 60), o: { floor: e.y - 2, x0: 0, x1: 0, g: 0.34, damp: 0.975, iters: 6, tail: null } });
// what to do next: by where his man stands (in front or behind, floor, low beam or gallery), how far, and what came last
function decide(e, F, go, dx, ad, front, py, P2, low) {
  const up = py > 100, r = Math.random(), set = (k) => { e.last = k; e.hitOnce = false; };
  if (!front) {   // behind him
    if (ad < 118 && py < 90 && e.last !== 'kick' && r < 0.75) { set('kick'); go('kick', 'kick'); return; }
    set('turn'); go('turn', 'turn'); e.next = ''; e.turned = false; return;
  }
  // his man is penned between him and the wall: he gives ground first, so there is always room to hop back
  { const wall = e.face > 0 ? e.o + 80 * TT - 24 - F.p.x : F.p.x - e.o - 24; if (wall < 120 && ad < 150 && !up && e.last !== 'back') { e.last = 'back'; go('back', 'walk'); return; } }
  if (up) { if (ad < 84) { set('rear'); go('rear', 'rear'); } else { go('walk', 'walk'); e.cd = 30; } return; }
  let k;
  if (ad < 126) k = e.last === 'toss' ? (r < 0.6 ? 'rear' : P2 ? 'lash' : 'toss') : r < 0.7 ? 'toss' : 'rear';
  // (a man who keeps his distance in phase one gets the charge after a rear or a walk)
  else if (ad < 215) { k = P2 ? (r < 0.4 ? 'lash' : r < 0.7 ? 'fire' : r < 0.85 ? 'rear' : 'charge') : r < 0.5 ? 'rear' : r < 0.8 ? 'charge' : 'walk'; if (!P2 && (e.last === 'rear' || e.last === 'walk')) k = 'charge'; if (k === e.last && k !== 'charge') k = P2 ? (k === 'lash' ? 'fire' : 'lash') : 'walk'; }
  else k = ad > 280 ? 'walk' : e.last === 'walk' || r < (P2 ? 0.85 : 0.7) ? 'charge' : 'walk';   // he never paws out of sight: he walks into view first
  if ((e.last === 'lash' || e.last === 'fire') && ad >= 126) k = ad <= 280 && r < 0.6 ? 'charge' : 'walk';   // after the chain or the fire he closes: no standing off
  if (k === 'fire' && py > 40) k = 'lash';
  if (P2 && e.last === 'walk' && ad >= 126 && ad <= 280 && k !== 'lash' && k !== 'fire') k = 'charge';
  if ((k === 'fire' || k === 'lash' || k === 'charge') && (e.face > 0 ? e.o + 80 * TT - 24 - F.p.x : F.p.x - e.o - 24) < 130) k = 'rear';   // never at a man with the wall at his back
  if (k === 'walk') { set('walk'); go('walk', 'walk'); e.cd = 40 + F.irnd(0, 30); return; }
  set(k);
  if (k === 'charge') { e.run = 0; go('paw', 'paw'); F.sfx('groan'); }
  else if (k === 'lash') { e.hiLash = py > 40 ? true : Math.random() < 0.5; go('lash', e.hiLash ? 'lashhi' : 'lashlo'); }
  else go(k, k);
}
function setBox(e) {
  const f = e.face;
  if (e.st === 'dying' && e.tm > 60 || e.st === 'remains') { e.box = [f > 0 ? e.x - 70 : e.x - 96, e.fl - 46, 166, 46]; return; }
  const h = e.anim === 'rear' && e.at > 14 && e.at < 46 ? 150 : 90;
  e.box = [f > 0 ? e.x - 68 : e.x - 96, e.fl - h, 164, h];
}
function walk(e, F, P2) {
  F.anim(e, 'walk'); if (P2 && e.tm % 3 === 0) e.at++;
  const fr = F.frame(e); if (fr !== e.wf) { e.wf = fr; e.x += e.face * 5; if (fr === 1 || fr === 5) { F.sfx('step'); if (fr === 1) F.shake(1); } }
  const p = F.p, d = (p.x - e.x) * e.face; if (d < 0 || d < (e.fl - p.y > 100 ? 70 : 118)) e.cd = Math.min(e.cd, 2);
}
function puff(e, F, kind) { at(e, F, 'snout'); e.puffs.push({ x: AX[0], y: AX[1], t: 0, flip: e.face < 0, kind }); if (kind === 'snort') burst(e.bits, AX[0], AX[1], 3, FIRE, { sx: 2, sy: 1.5, g: -0.02, life: 14 }); }
function hoofDust(e, F, hind) { at(e, F, hind ? 'hoofB' : 'hoofF'); e.puffs.push({ x: AX[0] - e.face * 4, y: e.fl, t: 0, flip: e.face > 0, kind: 'puff' }); }
// stones from the vault: each shows a crack, a trickle of dust and a mark on the floor under it, then falls
function dropStones(e, F, n) {
  const p = F.p; if (e.stones.length > 5) return;
  for (let i = 0; i < n; i++) { const x = F.clamp(i === 0 ? p.x : p.x + (i & 1 ? 1 : -1) * F.rnd(70, 170), e.o + 60, e.o + 80 * TT - 60); e.stones.push({ x, y: CEIL + 10, vy: 0, t: -64 - i * 16, k: i % 3, done: false }); }
}
function chains(e, F) {
  const lie = e.st === 'remains' || e.st === 'dying';
  for (let i = 0; i < e.ch.length; i++) { const c = e.ch[i], o = c.o; at(e, F, c.key); o.floor = e.fl - 2; o.x0 = e.o + 20; o.x1 = e.o + 80 * TT - 20; o.tail = i === 1 ? e.pin : null; stepChain(c.c, AX[0], AX[1], o); }
  return lie;
}
function chain(ctx, F, e, c, cx, cy, tint = null) {
  const N = c.c.n, L = LN[c.lk]; let k = 0;
  for (let i = 0; i + 1 < N.length; i++) {
    const a = N[i], b = N[i + 1], dx = b.x - a.x, dy = b.y - a.y; let ang = Math.atan2(dy, dx) * 57.29578; ang = ((ang % 180) + 180) % 180; const ai = Math.round(ang / 11.25) & 15;
    F.drawFrame(ctx, e, L[k & 1][ai], a.x + dx * 0.25 - cx, a.y + dy * 0.25 - cy, false, tint); k++; F.drawFrame(ctx, e, L[k & 1][ai], a.x + dx * 0.75 - cx, a.y + dy * 0.75 - cy, false, tint); k++;
  }
}
function tickWorld(e, F) {
  const p = F.p, atk = F.st(e).atk, dmg = Math.round(atk * 0.6), dying = e.st === 'dying';
  stepShock(e.shocks, F, dmg, e.x, e.o + 24, e.o + 80 * TT - 24);
  stepBits(e.bits, e.fl - 1); chains(e, F);
  // the long chain strikes sparks where it drags
  { const N = e.ch[1].c.n, q = N[N.length - 1 - ((e.tm >> 1) % 5)]; if (q.y >= e.fl - 3 && nodeSpeed(q) > 1.6 && e.tm % 3 === 0) burst(e.bits, q.x, e.fl - 2, 1, FIRE, { sx: 2, sy: 2, life: 8 }); }
  for (let i = e.puffs.length - 1; i >= 0; i--) { const q = e.puffs[i]; q.t++; if (q.kind !== 'puff') { q.x += (q.flip ? -1 : 1) * 0.5; q.y -= 0.25; } if (q.t >= 16) e.puffs.splice(i, 1); }
  for (let i = e.burns.length - 1; i >= 0; i--) { const b = e.burns[i]; b.t++; if (b.t > 8 && !dying) zap(F, b.x - 13, e.fl - 18, 26, 18, Math.round(atk * 0.5), b.x); if (b.t % 9 === 0) burst(e.bits, b.x + ((b.t * 7) % 17) - 8, e.fl - 14, 1, FIRE, { sx: 0.6, sy: 1.5, g: -0.03, life: 12 }); if (b.t > 110) e.burns.splice(i, 1); }
  if (e.buck > 0 && --e.buck === 0) {   // the gallery by the struck wall throws him off
    const gx = e.buckX > 0 ? p.x > e.o + 58 * TT - 8 : p.x < e.o + 22 * TT + 8;
    if (gx && e.fl - p.y > 100 && p.onGround) { p.dropT = 16; p.y += 2; p.onGround = false; p.vy = 1; F.sfx('creak'); }
    burst(e.bits, e.o + (e.buckX > 0 ? 64 : 15) * TT, e.fl - 124, 10, DUST, { sx: 6, sy: 1 });
  }
  for (let i = e.stones.length - 1; i >= 0; i--) {
    const s = e.stones[i]; s.t++; if (s.t < 0) { if (s.t === -62) F.sfx('creak'); continue; }
    if (s.t === 0) F.sfx('knock');
    s.vy = Math.min(8, s.vy + 0.42); s.y += s.vy;
    if (!dying) zap(F, s.x - 12, s.y - 11, 24, 24, Math.round(atk * 0.9), s.x);
    if (!dying && !s.done && s.y >= e.fl - 92 && Math.abs(s.x - (e.x + e.face * 6)) < 62 && e.st !== 'break' && e.st !== 'rear') {   // on his own back
      s.done = true; const d = Math.max(1, Math.round(e.hpMax * 0.05)); e.hp = Math.max(1, e.hp - d); e.flash = 6; F.number(e.x, e.fl - 104, d, '#ffb35a'); F.sfx('slam'); F.shake(8); F.freeze(4);
      burst(e.bits, s.x, s.y, 14, STONE, { sx: 5, sy: 4 });
      if (e.st !== 'charge' && e.st !== 'turn') { e.cd = Math.max(e.st === 'daze' ? e.cd : 0, 70); e.seen = true; e.pin = null; e.gout = 0; e.turned = false; e.st = 'daze'; e.tm = 0; F.anim(e, 'daze', true); e.run = 0; }
    }
    if (!s.done && s.y >= e.fl - 12) { s.done = true; F.sfx('thud'); F.shake(3); burst(e.bits, s.x, e.fl - 4, 10, STONE, { sx: 4, sy: 3 }); }
    if (s.done) e.stones.splice(i, 1);
  }
  const mo = e.maskObj; if (mo && !mo.lie) { mo.t++; mo.vy += 0.3; mo.x += mo.vx; mo.y += mo.vy; if (mo.y >= e.fl - 4) { if (mo.vy > 3) { mo.y = e.fl - 5; mo.vy *= -0.4; mo.vx *= 0.6; F.sfx('clank'); burst(e.bits, mo.x, e.fl - 3, 5, FIRE, { sx: 3, sy: 2, life: 10 }); } else { mo.y = e.fl; mo.lie = true; F.sfx('clank'); } } }
}
