// The Capstan Bull, boss of the Barbican in the City State of Phobos (src/phobos.js) and the first lord on the road:
// the wild ox the gate-wardens broke to the drawbridge capstan, branded, a blind-plate riveted over its face, the stump
// of the capstan's own bar still chained across its neck and the ratchet wheel wedged on it. Made again, art and fight,
// on 21 December 2026 (the owner: "Redo the Bull"): tools/art/bosses/barbican_new.mjs (the plate is its own layer,
// mask_<anim>; what burns once it is off is fury_<anim>). The arena is the winch-house: oak beams on iron brackets
// along the walls, low ones (four rows up) to step up from and galleries above them (eight rows up). He passes under a
// gallery: nothing of him stands over 124 px while he stands or walks.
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
//   the Round   (in front, within the chain's reach) he takes the strain and winds himself up against it: three clicks, the
//               wheel a tooth on each, the bar jolted, dust at his hooves. Then the bar goes round and he with it, the long
//               chain level at a man's chest, before him and behind. Duck under it, or be up on a gallery. He ends facing
//               the other way with his flank open.
//   the Pawl    (in front, once in eight seconds at most) he sets his feet and drops the bar before him. Blows on it only
//               ring, and each takes the wheel a tooth round; the third lets it go, and he comes through behind it. The chain
//               under the bar is taut: strike it from below, crouched, or strike him behind the bar, and his knees go: open.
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
const LN = {}; for (const k of ['lk', 'ls', 'ld']) { LN[k] = [[], []]; for (let f = 0; f < 2; f++) for (let a = 0; a < 16; a++) LN[k][f].push(`${k}${f}_${a}`); }
const PUFF = { puff: ['puff0', 'puff1', 'puff2', 'puff3'], steam: ['steam0', 'steam1', 'steam2', 'steam3'], snort: ['snort0', 'snort1', 'snort2', 'snort2'] };
const NM = (p, n) => Array.from({ length: n }, (_, i) => p + i), DUSTF = NM('dust', 4), GOUT = NM('gout', 4), BURN = NM('burn', 4), EYEF = NM('eyefire', 3), WHEELR = NM('wheelrun', 5), CRACK = NM('crack', 4), STONEF = NM('stone', 3), MASKF = NM('maskfly', 8);
const RAGW = [9, 11, 12, 12, 11, 12, 11, 10, 9], RAG = ['#22040f', '#480a1c', '#76122a', '#a41f30', '#cc3c3c'], REACH = 156;   // REACH: how far out the chain's end goes round in the Round
const AX = [0, 0];
// an anchor of the frame he is in, into AX (world px)
function at(e, F, key) { const an = F.an(e), a = an && an[key] && an[key][F.frame(e)]; if (!a) { AX[0] = e.x; AX[1] = e.y - 60; return AX; } AX[0] = e.x + e.face * a[0]; AX[1] = e.y + a[1]; return AX; }

export default {
  area: 'barbican', id: 'barbican', name: 'The Capstan Bull', remains: true, tall: 150, bare: true,
  hp: 280, atk: 9, def: 0, xp: 240, gold: [80, 150], w: 60, h: 88, armour: true, touch: 0,
  weak: ['ice'], resist: ['fire'], immune: [],
  // a rag of the war banner, caught in the chain at his throat (src/foecloth.js)
  cloth: [{ at: 'rag', w: RAGW, seg: 3.6, ramp: RAG, layer: 'front', g: 0.27, drag: 0.86, fringe: 3, hold: 1e9 }],

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of BEAMS) A.plat(o + x0, o + x1, F0 - up);
    A.ent('candle', 5, F0); A.ent('candle', A.W - 6, F0);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.run = 0; e.wf = 0;
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.shocks = []; e.bits = []; e.stones = []; e.puffs = []; e.burns = []; e.maskObj = null; e.buck = 0; e.buckX = 0; e.gout = 0; e.hurtT = 0; e.nextHurt = 0; e.notch = 0; e.pawlT = -999; e.openT0 = -999; e.noKick = 0;
    e.ch = [mk('yokeF', 'lk', 8, 8, e), mk('yoke', 'lk', 19, 9, e), mk('collar', 'ls', 6, 6, e), mk('ring', 'ls', 4, 6, e), mk('shk', 'ls', 3, 6, e)]; letGo(e); e.settle = 0;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.tm = 999; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.dead2 = true; e.maskObj = { x: e.x + 130, y: e.fl, lie: true, t: 0 }; }
    else F.anim(e, 'idle');
    setBox(e);
  },

  // blows on the iron ring and count a third while the plate is on; nothing counts while he tears it off
  hit(e, dmg, a, F) {
    if (e.st === 'break' || e.st === 'intro' || e.st === 'wait') return false;
    if (e.st === 'daze') e.openT0 = e.t;
    const b = F.atkBox(), f = e.face, x0 = f > 0 ? e.x - 70 : e.x - 44, x1 = x0 + 114, hide = b && b[0] < x1 && b[0] + b[2] > x0;   // rump to shoulder: the hide
    if (e.st === 'pawl' && b && e.tm > 8 && !a.quiet) {
      if ((F.p.x - e.x) * f < 24 || F.p.atk && F.p.atk.stance === 'crouch') {   // he stands behind the bar, or strikes crouched, in under it: the taut chain
        letGo(e); e.st = 'kneel'; e.tm = 0; F.anim(e, 'kneel', true); at(e, F, 'shk'); F.sfx('clang'); F.sfx('chainBreak'); F.shake(8); F.freeze(5); burst(e.bits, AX[0], AX[1], 14, IRONC, { sx: 6, sy: 4, life: 16 }); jump(e, 4);
        return;
      }
      e.notch++; at(e, F, 'horn'); F.number(e.x, e.fl - 128, 'NO', '#8f98b5'); F.sfx('clank'); click(e, F, 3); burst(e.bits, AX[0], AX[1] + 10, 8, IRONC, { sx: 5, sy: 4, life: 12 });
      if (e.notch >= 3) { letGo(e); e.st = 'shove'; e.tm = 0; e.hitOnce = false; F.anim(e, 'shove', true); F.sfx('groan'); puff(e, F, e.ph === 2 ? 'snort' : 'steam'); } else F.anim(e, 'clang', true);
      return false;
    }
    if ((e.st === 'idle' || e.st === 'walk') && e.t >= e.nextHurt && !a.quiet) { e.hurtT = 18; e.nextHurt = e.t + 100; F.anim(e, 'hurt', true); }   // it goes through him, and costs him nothing but a step
    if (e.ph !== 1 || !b || a.el || hide || e.st === 'kneel') return;
    const d = Math.max(1, Math.round(dmg / 3)); e.hp = Math.max(1, e.hp - d); at(e, F, 'head');
    F.number(e.x, e.fl - 128, d, '#8f98b5'); F.sfx('clank'); burst(e.bits, AX[0], AX[1], 6, IRONC, { sx: 4, sy: 3, life: 12 });
    return false;
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, atk = F.st(e).atk, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F); e.camX = e.st === 'paw' || e.st === 'intro' || (e.st === 'charge' && tm < 40) ? e.x : null;
    const dx = p.x - e.x, ad = Math.abs(dx), front = dx * e.face > 0, py = e.fl - p.y, low = e.hp < e.hpMax * 0.25, f = e.face;
    switch (e.st) {
      case 'wait': go('intro', 'idle'); e.at = frameStart(F, e, 4); e.harmless = true; F.face(e); jump(e, 5); F.sfx('clank'); break;
      case 'intro':   // the head comes up at the man who has walked in; he winds himself up against his chain; and bellows
        if (e.anim === 'idle' && F.frame(e) < 4) { F.anim(e, 'round', true); click(e, F, 2); }
        if (e.anim === 'round') { if (e.at === frameStart(F, e, 2) || e.at === frameStart(F, e, 4)) click(e, F, 3); if (e.at >= frameStart(F, e, 6) - 1) { F.anim(e, 'break', true); e.at = frameStart(F, e, 6); F.sfx('bullWake'); F.shake(6); puff(e, F, 'steam'); jump(e, 4); } }
        if (e.anim === 'break' && F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 24; }
        break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp <= e.hpMax * 0.5) { go('break', 'break'); e.harmless = true; F.sfx('bullWake'); F.shake(6); break; }
        if (e.hurtT > 0) { e.hurtT--; F.anim(e, 'hurt'); }
        else if (e.st === 'walk') walk(e, F, P2);
        else { F.anim(e, 'idle'); const fr = F.frame(e); if (fr !== e.wf) { e.wf = fr; if (fr === 3) puff(e, F, P2 ? 'snort' : 'steam'); if (fr === 4) { jump(e, 4); F.sfx('clank'); } } }
        if (--e.cd > 0) break;
        decide(e, F, go, dx, ad, front, py, P2, low);
        break;
      }
      case 'back': {   // he backs off the wall, head low, watching
        F.anim(e, 'walk'); e.at -= 2; if (e.at < 0) e.at += 56;
        const fr = F.frame(e); if (fr !== e.wf) { e.wf = fr; e.x -= f * 5; if (!(fr & 1)) F.sfx('step'); }
        if (tm > 120 || ad >= 196 || !front) { go('idle', 'idle'); e.cd = 6; }
        break;
      }
      case 'paw':   // the tell: three rakes and a snort
        if (P2 && !e.run && tm % 2 === 0 && e.at < frameStart(F, e, 5)) e.at++;   // quicker once the mask is off, but never when he has just turned at the wall
        if (e.at === frameStart(F, e, 2) || e.at === frameStart(F, e, 4)) { F.sfx('step'); F.shake(2); hoofDust(e, F); }
        if (e.at === frameStart(F, e, 5)) { F.sfx('dash'); puff(e, F, P2 ? 'snort' : 'steam'); }
        if (F.done(e)) { go('charge', 'charge'); e.struck = 0; F.sfx('bullCharge'); F.sfx('stampede'); }
        break;
      case 'charge': {
        const sp = P2 ? 6.6 : 5.5;
        e.x += f * Math.min(sp, 1.5 + tm * 0.45);
        if (P2 && tm % 5 === 0) e.at++;   // 6.6 px a tick on a stride drawn for 5.5: the legs keep up, and a planted hoof holds
        { const fr = F.frame(e); if (fr !== e.wf) { e.wf = fr;   // near hind, far hind, far fore, near fore: a beat each, the first and the last the heavy ones
          if (fr === 0 || fr === 4) { F.sfx('thud'); F.shake(2); hoofDust(e, F, true); burst(e.bits, e.x - f * 40, e.fl - 2, 2, FIRE, { sx: 3, sy: 2, life: 10 }); } else if (fr === 1 || fr === 3) F.sfx('step'); } }
        if (!e.struck && tm > 5 && zap(F, f > 0 ? e.x - 50 : e.x - 92, e.fl - 84, 142, 84, Math.round(atk * 1.3), e.x - f * 40)) e.struck = tm;
        if (e.struck && tm - e.struck > 16 && e.x > e.o + LO + 60 && e.x < e.o + HI - 60) { go('skid', 'skid'); e.run = 0; F.sfx('dash'); break; }   // he has his man: he pulls up
        if (e.x <= e.o + LO || e.x >= e.o + HI) {   // the wall
          e.x = F.clamp(e.x, e.o + LO, e.o + HI); F.shake(P2 ? 14 : 11); F.freeze(4); F.sfx('slam'); F.sfx('clank');
          burst(e.bits, e.x + f * 100, e.fl - 44, 18, STONE, { sx: 5, sy: 4 }); burst(e.bits, e.x + f * 96, e.fl - 50, 8, FIRE, { sx: 5, sy: 4, life: 12 });
          for (const c of e.ch) for (const q of c.c.n) q.px -= f * 5;   // the chains whip on past him
          for (const [d, h] of [[100, 0], [92, 34], [104, 62]]) e.puffs.push({ x: e.x + f * d, y: e.fl - h, t: 0, flip: f > 0, kind: 'puff' });   // and the wall smokes where he met it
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
        if (e.at === frameStart(F, e, 2)) { F.sfx('groan'); puff(e, F, P2 ? 'snort' : 'steam'); }
        // up on his hocks the horns and the forefeet strike at what is above him (a gallery)
        if (e.at >= frameStart(F, e, 4) && e.at < frameStart(F, e, 5) && !e.hitOnce && zap(F, f > 0 ? e.x - 6 : e.x - 74, e.fl - 190, 80, 76, Math.round(atk * 1.1), e.x)) e.hitOnce = true;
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
        if (!e.turned && e.at >= frameStart(F, e, 3)) { e.turned = true; e.x = F.clamp(e.x - f * 96, e.o + LO, e.o + HI); e.face = -f; about(e, F); F.sfx('step'); }
        if (F.done(e)) { e.turned = false; F.sfx('thud'); F.shake(3); hoofDust(e, F); if (e.next === 'paw') { go('paw', 'paw'); F.sfx('groan'); } else { go('idle', 'idle'); e.cd = 8; } e.next = ''; }
        break;
      case 'lash': {
        const t0 = frameStart(F, e, 3), c = e.ch[1].c, hy = e.hiLash ? 52 : 7;
        if (tm === 1) F.sfx('grind');
        if (e.at < t0) { const k = Math.min(1, e.at / 20); drag(e, F, e.x - f * (e.hiLash ? 10 + 30 * k : 40 + 40 * k), e.fl - (e.hiLash ? 60 + 70 * k : hy)); if (tm % 3 === 0) burst(e.bits, e.x + f * (70 + ((tm * 37) % 120)), e.fl - hy, 1, FIRE, { sx: 1, sy: e.hiLash ? 0.6 : 1.6, g: e.hiLash ? 0 : 0.2, life: 9 }); }
        else if (e.at < t0 + 15) {
          const k = Math.min(1, (e.at - t0) / 9), s = k * k * (3 - 2 * k); e.pin[0] = e.x + f * (-80 + 268 * s); e.pin[1] = e.fl - hy;
          if (e.at === t0) { F.sfx('swingHeavy'); F.sfx('clank'); }
          if (k > (e.hiLash ? 0.8 : 0.25) && !e.hitOnce) for (let i = 8; i < c.n.length; i++) { const q = c.n[i]; if ((q.x - e.x) * f > 60 && q.y > e.fl - (e.hiLash ? 62 : 18) && zap(F, q.x - 5, (e.hiLash ? Math.min(q.y, e.fl - 47) : q.y) - 5, 10, 10, Math.round(atk * 0.9), e.x)) { e.hitOnce = true; break; } }
          if (!e.hiLash && tm % 2 === 0) burst(e.bits, e.pin[0], e.fl - 2, 1, FIRE, { sx: 4, sy: 3, life: 10 });
        } else letGo(e);
        if (F.done(e)) { letGo(e); go('idle', 'idle'); e.cd = 40; }
        break;
      }
      case 'round': {   // three clicks; then the bar goes round, and the chain with it, and he after it
        const t0 = frameStart(F, e, 6), rf = e.rf;
        if (tm === 1) { F.sfx('grind'); click(e, F, 2); }
        if (e.at === frameStart(F, e, 2) || e.at === frameStart(F, e, 4)) { click(e, F, e.at > 20 ? 4 : 3); puff(e, F, P2 ? 'snort' : 'steam'); }
        // the slack taken up, a tooth at a time; and with the third the chain comes up off the flags, level at a man's chest, where the blow will be
        if (e.at < t0) { const k = Math.min(1, e.at / 30), u = F.clamp((e.at - 27) / 5, 0, 1); drag(e, F, e.x + f * (24 + 126 * k), e.fl - 5 - 39 * u); e.hub = e.x + f * 6; e.taut = e.at > 27 ? 6 - 4 * u : 0; }
        else if (e.at < t0 + 16) {   // three ticks to gather; then round, before him, past the eye, behind
          const k = Math.max(0, (e.at - t0 - 3) / 12), c = Math.cos(Math.PI * k), out = Math.abs(c) * REACH, sd = (c > 0 ? 1 : -1) * rf, up = Math.min(1, (e.at - t0 + 1) / 3), end = () => { e.pin[0] = e.hub + sd * out * (0.92 + 0.08 * up); e.pin[1] = e.fl - 44 + Math.sin(Math.PI * k) * 14; }; end();
          e.taut = 2; if (e.at === t0) { F.sfx('swingHeavy'); F.sfx('chainrun'); F.shake(5); }
          if (e.face === rf && e.at >= frameStart(F, e, 8)) { e.x = F.clamp(e.x - rf * 96, e.o + LO, e.o + HI); e.face = -rf; e.hub = e.x - rf * 6; end(); about(e, F); }
          if (up >= 1 && out > 60 && !e.hitOnce && zap(F, sd > 0 ? e.hub + 36 : e.hub - out - 4, e.fl - 57, out - 32, 17, atk, e.hub)) e.hitOnce = true;
        } else { if (e.pin) { F.sfx('thud'); F.shake(3); hoofDust(e, F); } letGo(e); }
        if (F.done(e)) { letGo(e); go('idle', 'idle'); e.cd = P2 ? 30 : 40; e.noKick = e.t + 70; }
        break;
      }
      case 'pawl': {   // behind the bar, waiting to be struck: what a blow does to it is in hit()
        if (tm === 1) { F.sfx('lever'); puff(e, F, P2 ? 'snort' : 'steam'); }
        if (e.at === frameStart(F, e, 1) && tm < 14) { F.sfx('clank'); F.shake(3); hoofDust(e, F); }
        if (tm > 10) { e.pin = e.pin || [0, 0]; e.pin[0] = e.x + f * 70; e.pin[1] = e.fl - 4; e.taut = e.anim === 'clang' ? (tm & 2 ? 4 : -4) : 0.5; if (tm % 26 < 4) { const q = e.ch[1].c.n[tm % 26]; burst(e.bits, q.x, q.y, 1, IRONC, { sx: 0.6, sy: 0.4, g: 0, life: 5 }); } }   // the chain hauled tight from the end of the bar to the flags: a light runs down it
        if (e.anim === 'clang') { if (F.done(e)) F.anim(e, 'pawl', true); else break; }
        if (tm > 10) e.at = e.notch === 1 ? frameStart(F, e, 3) + (tm & 15) : frameStart(F, e, e.notch ? 4 : 1) + (tm & 31);
        if (tm >= 78) { letGo(e); if (front && ad < 130 && py < 60) { go('shove', 'shove'); e.hitOnce = false; F.sfx('groan'); } else { go('idle', 'idle'); e.cd = 10; } }   // nobody has touched it: he comes through all the same, if there is a man to come through
        break;
      }
      case 'shove': {
        const t0 = frameStart(F, e, 2);
        if (e.at === frameStart(F, e, 1)) { puff(e, F, P2 ? 'snort' : 'steam'); hoofDust(e, F, true); }
        if (e.at === t0) { F.sfx('swingHeavy'); F.sfx('chainrun'); F.shake(5); hoofDust(e, F, true); jump(e, 3); }
        if (e.at >= t0 && e.at < t0 + 9 && !e.hitOnce && zap(F, f > 0 ? e.x + 36 : e.x - 102, e.fl - 84, 66, 84, Math.round(atk * 1.2), e.x)) e.hitOnce = true;
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 18 : 30; }
        break;
      }
      case 'kneel':   // his knees have gone from under him
        if (e.at === frameStart(F, e, 1)) { F.sfx('thud'); F.shake(7); hoofDust(e, F); burst(e.bits, e.x + f * 30, e.fl - 2, 10, STONE, { sx: 4, sy: 2 }); }
        if (tm < 66 && e.at >= frameStart(F, e, 4)) e.at = frameStart(F, e, 2);
        if (tm % 24 === 0) puff(e, F, 'steam');
        if (F.done(e)) { go('idle', 'idle'); e.cd = 14; e.run = 0; }
        break;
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
        if (e.at === frameStart(F, e, 5)) { at(e, F, 'head'); e.maskObj = { x: AX[0], y: AX[1], vx: f * 2.2, vy: -6.4, t: 0 }; F.sfx('clang'); F.shake(10); F.freeze(6); burst(e.bits, AX[0], AX[1], 14, IRONC, { sx: 5, sy: 5 }); e.ph = 2; }
        if (e.at === frameStart(F, e, 6)) { F.sfx('groan'); F.sfx('rise'); F.shake(12); dropStones(e, F, 3); }
        if (e.at > frameStart(F, e, 6) && e.at < frameStart(F, e, 8)) { if (tm % 5 === 0) puff(e, F, 'snort'); if (ad < 150 && py < 60 && !F.wallAt(p.x + Math.sign(dx) * 3, p.y, 6, 40)) p.x += Math.sign(dx) * 2.4; }   // the bellow drives a man back
        if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 20; }
        break;
    }
    e.x = F.clamp(e.x, e.o + LO, e.o + HI);
    // his bulk shoulders a man out of it (never while he lies stunned, never a man above his back). Coming down out of a turn
    // he drives him along before his chest, whichever side of the middle he was caught on: no man rides a turn round at his flank
    if (e.st !== 'daze' && e.st !== 'crash' && e.st !== 'charge' && py < 60 && !p.dead) { const c = e.x - e.face * 10, d = p.x - c; if (Math.abs(d) < 56) { const s = e.st === 'turn' ? (e.turned || d * e.face > 12 ? e.face : -e.face) : d >= 0 ? 1 : -1; if (!F.wallAt(p.x + s * 3, p.y, 6, 40)) p.x += s * Math.min(3, 57 - d * s); } }
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    ragUp(e);
    const cx = e.x - sx, cy = e.y - sy, G = F.G, jig = e.buck > 0 ? ((G.tick >> 1) & 1 ? 2 : -1) : 0;
    // the capstan and its hawser, the beams along the walls on their brackets
    for (const [x0, x1, up] of BEAMS) { const bk = jig && up === 8 && (e.buckX > 0 ? x0 > 50 : x1 < 30) ? jig : 0; const X = e.o + x0 * TT - cx, Y = e.fl - up * TT - cy + bk, L = (x1 - x0 + 1) * TT, n = Math.max(1, Math.round((L - 40) / 44));
      for (let k = 0; k <= n; k++) F.drawFrame(ctx, e, 'bracket', X + 8 + Math.round((L - 31) * k / n), Y, false, null);   // evenly along it, whatever its length
      for (let x = x0; x <= x1; x += 4) F.drawFrame(ctx, e, 'beam', e.o + Math.min(x, x1 - 3) * TT - cx, Y, false, null); }
    for (const s of e.stones) if (s.t < 0) F.drawFrame(ctx, e, CRACK[Math.min(3, (s.t + 64) >> 4)], s.x - cx, CEIL - cy, false, null);
    if (e.maskObj) { const o = e.maskObj; F.drawFrame(ctx, e, o.lie ? 'masklie' : MASKF[(o.t >> 2) & 7], o.x - cx, o.y - cy, o.vx < 0, null); }
    if (!e.hung) { for (let k = 0; k < 120; k++) chains(e, F); e.hung = 1; }   // the chains have hung since before he came: settled on the flags before the first frame, never through them
    if (!e.settle && (e.st === 'remains')) { for (let k = 0; k < 90; k++) chains(e, F); e.settle = 1; }
    // the long chain hangs on his far side: he stands before it, whatever it does, but for the moment it goes past the eye (the
    // Round) and where it is hauled tight from the bar to the flags (the Pawl). The chain he means to throw glows
    const long = e.ch[1], glow = (e.st === 'lash' && e.at < 60 || e.st === 'round' && e.at > 26 && e.at < 41) && (G.tick & 4) ? 'hit2' : null, over = e.st === 'round' && e.at > 44 && e.at < 54, tight = e.st === 'pawl' && e.taut ? e.leg : 0;
    const aside = e.st === 'pawl' && e.tm > 10 ? 4 : 2;   // (behind the bar the short ones at his throat and nose hang on his far side, clear of the tight one)
    chain(ctx, F, e, e.ch[0], cx, cy); for (let i = 2; i < aside; i++) chain(ctx, F, e, e.ch[i], cx, cy); if (!over) chain(ctx, F, e, long, cx, cy, glow, tight);
    if (e.anim === 'walk') { e.wkN = 'walk'; e.wkX = e.x; e.wkT = e.at; }   // body, plate, brands and chains all by the one clock: he goes five px a key of it (walk)
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1) F.drawAnim(ctx, e, sx, sy, 'mask_' + e.anim);
    else if (!e.dead2 && !(e.st === 'dying' && e.tm > 130 && (e.tm > 176 || (G.tick >> 2) & 1))) F.drawAnim(ctx, e, sx, sy, 'fury_' + e.anim, null);
    if (e.ph === 2 && !e.dead2 && e.st !== 'dying') { at(e, F, 'eye'); F.drawFrame(ctx, e, EYEF[(G.tick >> 2) % 3], AX[0] - cx, AX[1] - cy, e.face < 0, null); }   // the coal, with nothing over it
    if (e.st === 'dying' && e.tm >= 140 && e.tm < 190) F.drawFrame(ctx, e, WHEELR[1 + (e.tm >= 150) + (e.tm >= 163) + (e.tm >= 179)], sx, sy, e.face < 0, null);   // the wheel, running back
    if (over) chain(ctx, F, e, long, cx, cy, glow); else if (tight) chain(ctx, F, e, long, cx, cy, glow, 0, tight);
    for (let i = aside; i < e.ch.length; i++) chain(ctx, F, e, e.ch[i], cx, cy);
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
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.shocks.length = 0; e.stones.length = 0; e.burns.length = 0; e.gout = 0; letGo(e); e.buck = 0; e.hurtT = 0;
    if (e.ph === 1) { e.ph = 2; at(e, F, 'head'); e.maskObj = { x: AX[0], y: AX[1], vx: e.face * 2, vy: -5, t: 0 }; F.sfx('clang'); }
    F.anim(e, 'death', true); F.shake(12); F.freeze(8); F.sfx('groan');
    return true;
  },
  // he reels; the knees go; he ploughs on along the flags on his chest; the quarters stand a moment and fall over; the head
  // comes up for one more breath, and goes down. Then the wheel runs back, click by click, slower and slower; and what
  // held him together breaks and rolls off him: he lies there whole
  dieThink(e, F) {
    const tm = ++e.tm, f = e.face; tickWorld(e, F); setBox(e);
    if (tm === 30) { F.shake(9); F.sfx('slam'); hoofDust(e, F); burst(e.bits, e.x + f * 40, e.fl - 2, 12, STONE, { sx: 4, sy: 2 }); }
    if (tm > 30 && tm < 62) { e.x = F.clamp(e.x + f * (62 - tm) * 0.05, e.o + LO, e.o + HI); if (tm % 4 === 0) { burst(e.bits, e.x + f * 60, e.fl - 2, 2, FIRE, { sx: 3, sy: 2, life: 10 }); e.puffs.push({ x: e.x + f * 50, y: e.fl, t: 0, flip: f > 0, kind: 'puff' }); } }
    if (tm === 68) { F.shake(11); F.sfx('slam'); F.sfx('clank'); burst(e.bits, e.x - f * 50, e.fl - 2, 14, STONE, { sx: 5, sy: 3 }); e.puffs.push({ x: e.x - f * 70, y: e.fl, t: 0, flip: f > 0, kind: 'puff' }); }
    if (tm === 86) { F.sfx('groan'); puff(e, F, 'snort'); } if (tm === 104) puff(e, F, 'steam');
    if (tm === 130) { F.shake(5); F.sfx('thud'); F.sfx('clank'); puff(e, F, 'steam'); }
    if (tm === 140 || tm === 150 || tm === 163 || tm === 179) { F.sfx('tick'); F.sfx('knock'); at(e, F, 'yoke'); burst(e.bits, AX[0], AX[1], 2, IRONC, { sx: 2, sy: 2, life: 8 }); }
    if (tm === 190) { e.dead2 = true; F.shake(7); F.sfx('slam'); burst(e.bits, e.x, e.fl - 30, 12, ['#4a2a14', '#6e4420', '#5d6c88'], { sx: 5, sy: 3 }); for (const d of [-96, -40, 10]) e.puffs.push({ x: e.x + f * d, y: e.fl, t: 0, flip: d * f < 0, kind: 'puff' }); }
    if (tm === 206) { F.sfx('thud'); F.shake(4); } if (tm === 214) { F.sfx('clang'); F.shake(3); burst(e.bits, e.x - f * 96, e.fl - 2, 6, IRONC, { sx: 3, sy: 2, life: 10 }); }
    if (tm === 240) { e.st = 'remains'; e.remains = true; }
  },
};

const mk = (key, lk, n, seg, e) => ({ key, lk, c: makeChain(n, seg, e.x, e.y - 60), o: { floor: e.y - 2, x0: 0, x1: 0, g: 0.34, damp: 0.975, iters: 6, tail: null } });
// what to do next: by where his man stands (in front or behind, floor, low beam or gallery), how far, and what came last
function decide(e, F, go, dx, ad, front, py, P2, low) {
  const up = py > 100, r = Math.random(), set = (k) => { e.last = k; e.hitOnce = false; }, back = e.face > 0 ? e.x - e.o - LO : e.o + HI - e.x, ahead = e.face > 0 ? e.o + HI - e.x : e.x - e.o - LO;
  if (!front) {   // behind him
    // a man who will not leave his flank: after two answers running he goes up on his hocks and comes down (the shock runs both ways), or walks off
    if (ad < 118 && (e.flank = (e.flank || 0) + 1) > 2) { e.flank = 0; if (ahead < 90 || Math.random() < 0.6) { set('rear'); go('rear', 'rear'); } else { set('walk'); go('walk', 'walk'); e.cd = e.off = 56; } return; }
    if (ad < 118 && py < 90 && e.last !== 'kick' && !(e.noKick > e.t) && r < 0.75) { set('kick'); go('kick', 'kick'); return; }
    set('turn'); go('turn', 'turn'); e.next = ''; e.turned = false; return;
  }
  e.flank = 0;
  // his man is penned between him and the wall: he gives ground first, so there is always room to hop back
  { const wall = e.face > 0 ? e.o + 80 * TT - 24 - F.p.x : F.p.x - e.o - 24; if (wall < 120 && ad < 150 && !up && e.last !== 'back') { e.last = 'back'; go('back', 'walk'); return; } }
  if (up) { if (ad < 84) { set('rear'); go('rear', 'rear'); } else { go('walk', 'walk'); e.cd = 30; } return; }
  // the Pawl: once in eight seconds at most, never twice running, and never at a man who has just had his due out of a crash
  if (ad > 56 && ad < 165 && py < 60 && e.last !== 'pawl' && e.t - e.pawlT > 480 && e.t - e.openT0 > 240 && Math.random() < 0.34) { set('pawl'); e.pawlT = e.t; e.notch = 0; go('pawl', 'pawl'); return; }
  if (ad < 150 && py < 50 && back >= 96 && e.last !== 'round' && Math.random() < (P2 ? 0.24 : 0.18)) { set('round'); e.rf = e.face; go('round', 'round'); return; }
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
  const h = e.anim === 'rear' && e.at > 14 && e.at < 46 ? 150 : e.st === 'kneel' ? 84 : 90;
  e.box = [f > 0 ? e.x - 68 : e.x - 96, e.fl - h, 164, h];
}
function walk(e, F, P2) {
  F.anim(e, 'walk'); if (P2 && e.tm % 3 === 0) e.at++;
  const fr = F.frame(e); if (fr !== e.wf) { e.wf = fr; e.x += e.face * 5; if (!(fr & 1)) { F.sfx('step'); if (fr === 2) F.shake(1); } }   // (near hind, near fore, far hind, far fore: a beat each)
  if (e.off > 0 && --e.off > 0) return;   // (walking off from a man at his flank)
  const p = F.p, d = (p.x - e.x) * e.face; if (d < 0 || d < (e.fl - p.y > 100 ? 70 : 118)) e.cd = Math.min(e.cd, 2);
}
function puff(e, F, kind) { at(e, F, 'snout'); e.puffs.push({ x: AX[0], y: AX[1], t: 0, flip: e.face < 0, kind }); if (kind === 'snort') burst(e.bits, AX[0], AX[1], 3, FIRE, { sx: 2, sy: 1.5, g: -0.02, life: 14 }); }
// the wheel goes a tooth round: the bar jolts, the chains leap, dust at his feet
const letGo = (e) => { e.pin = null; e.taut = 0; };
// the end of the long chain hauled from where it lies to (x, y), 12 px a tick and no faster, there by the time it matters
function drag(e, F, x, y) { const N = e.ch[1].c.n, q = N[N.length - 1]; if (!e.pin) e.pin = [q.x, q.y]; if (e.at > 26) { e.pin[0] = x; e.pin[1] = y; return; } e.pin[0] += F.clamp(x - e.pin[0], -12, 12); e.pin[1] += F.clamp(y - e.pin[1], -12, 12); }
function click(e, F, n) { F.sfx('ratchet'); F.shake(n); hoofDust(e, F); hoofDust(e, F, true); at(e, F, 'yoke'); burst(e.bits, AX[0], AX[1] - 8, 5, FIRE, { sx: 3, sy: 3, life: 10 }); jump(e, n); }
function jump(e, v) { for (const c of e.ch) for (let i = 1; i < c.c.n.length; i++) c.c.n[i].py += v * (0.6 + 0.4 * ((i * 7) % 5) / 5); }
function hoofDust(e, F, hind) { at(e, F, hind ? 'hoofB' : 'hoofF'); e.puffs.push({ x: AX[0] - e.face * 4, y: e.fl, t: 0, flip: e.face > 0, kind: 'puff' }); }
// stones from the vault: each shows a crack, a trickle of dust and a mark on the floor under it, then falls
function dropStones(e, F, n) {
  const p = F.p; if (e.stones.length > 5) return;
  for (let i = 0; i < n; i++) { const x = F.clamp(i === 0 ? p.x : p.x + (i & 1 ? 1 : -1) * F.rnd(70, 170), e.o + 60, e.o + 80 * TT - 60); e.stones.push({ x, y: CEIL + 10, vy: 0, t: -64 - i * 16, k: i % 3, done: false }); }
}
function chains(e, F) {
  const lie = e.st === 'remains' || e.st === 'dying', gone = lie ? Math.max(0, e.tm - 190) : 0;
  for (let i = 0; i < e.ch.length; i++) { const c = e.ch[i], o = c.o, N = c.c.n, n = N.length; at(e, F, i === 1 && e.taut && e.st === 'round' ? 'collar' : c.key); if (gone) AX[1] = Math.min(e.fl - 4, AX[1] + gone * gone * 0.3); o.floor = e.fl - 2; o.x0 = e.o + 20; o.x1 = e.o + 80 * TT - 20; o.tail = i === 1 ? e.pin : null; o.iters = o.tail ? 30 : 6;
    if (i === 1 && e.pin && e.taut) { taut(c.c, AX[0], AX[1], e.pin[0], e.pin[1], e.taut); e.leg = 0; if (e.st === 'pawl') trail(e, c.c); continue; }
    // what he is hung from has leapt (he has changed face, or come up all at once): the links come with it, they are not flung or stretched
    { const dx = AX[0] - N[0].x, dy = AX[1] - N[0].y; if (Math.abs(dx) > 9 || Math.abs(dy) > 9) for (let k = 0; k < n; k++) { const a = k / n, mx = dx * (i === 1 ? 1 - 0.7 * a : 1), my = dy * (i === 1 ? 1 - a : 1); N[k].x += mx; N[k].px += mx - F.clamp(dx * 0.1, -3, 3); N[k].y += my; N[k].py += my; } }
    if (i > 1) { AX[1] = Math.min(AX[1], e.fl - 4); o.floor = e.fl - 4; if (AX[1] > e.fl - 4 - (n - 1) * c.c.seg) for (let k = 1; k < n; k++) if (N[k].y > e.fl - 8 && Math.abs(N[k].x - N[k - 1].x) < 2) N[k].x = N[k - 1].x - e.face * 3; }   // the short ones lie down on the flags when there is no room to hang
    stepChain(c.c, AX[0], AX[1], o); }
  return lie;
}
// he has changed face under all that hangs on him: it comes round with him on the same tick, the rag of the banner too
function about(e, F) {
  chains(e, F); const c = e.cloth && e.cloth[0], an = F.an(e), a = an && an.cl && an.cl.rag && an.cl.rag[F.frame(e)]; if (!c || !c.n || !a) return;
  const dx = e.x + e.face * a[0] - c.n[0].x, dy = e.y + a[1] - c.n[0].y; for (const q of c.n) { q.x += dx; q.px += dx; q.y += dy; q.py += dy; } c.last = a; e.clx = e.x; e.cly = e.y; ragUp(e);
}
// the rag lies ON the flags: where it is down it lies on its edge, and that edge (half its width) is what must stay over the floor
function ragUp(e) {
  const c = e.cloth && e.cloth[0], N = c && c.n; if (!N) return;
  for (let go = 0; go < 4; go++) for (let i = 0; i < N.length; i++) { let up = 1; for (const j of [i - 1, i]) { const a = N[j], b = N[j + 1]; if (!a || !b) continue; const w = Math.max(RAGW[j], RAGW[j + 1]), ax = Math.abs(b.x - a.x), ay = Math.abs(b.y - a.y), flat = ay <= ax ? 1 : Math.max(0, (ax / ay - 0.4) / 0.6); up = Math.max(up, 1 + flat * (w - (w >> 1) - 1)); }
    const y = e.fl - 1 - up; if (N[i].y > y) N[i].y = N[i].py = y; }
}
// hauled straight from (ax, ay) to (bx, by), with `sag` px of belly in it, each link at its own length: what is over is still in his hair
function taut(c, ax, ay, bx, by, sag) { const N = c.n, n = N.length - 1, m = Math.max(1, Math.min(n, Math.ceil(Math.hypot(bx - ax, by - ay) / c.seg))); for (let i = 0; i <= n; i++) { const q = N[i], t = Math.max(0, i - (n - m)) / m; q.px = q.x; q.py = q.y; q.x = ax + (bx - ax) * t; q.y = ay + (by - ay) * t + Math.sin(t * Math.PI) * sag; } }
// the Pawl: tight from the end of the bar down to the flags (e.leg links of it), and the rest lying back along them under him
function trail(e, c) { const N = c.n, n = N.length - 1, m = N.findIndex((q, i) => i && Math.abs(q.x - N[0].x) + Math.abs(q.y - N[0].y) > 1), leg = m < 0 ? 0 : n - m + 1, P = N.slice(n - leg).map((q) => [q.x, q.y]); e.leg = leg; for (let i = 0; i <= n; i++) { const q = N[i]; if (i <= leg) { q.x = P[i][0]; q.y = P[i][1]; } else { q.x = N[i - 1].x - e.face * c.seg; q.y = e.fl - 3 - (i % 5 === 2 ? 2 : 0); } } }
// links i0 to i1 of a chain; what of the long one hangs under him is in his own shade
function chain(ctx, F, e, c, cx, cy, tint = null, i0 = 0, i1 = 99) {
  const N = c.c.n, dim = c.key === 'yoke' && !tint && i1 === 99; let k = i0 * 2;
  for (let i = i0; i + 1 < N.length && i < i1; i++) {
    const a = N[i], b = N[i + 1], dx = b.x - a.x, dy = b.y - a.y; if (Math.abs(dx) + Math.abs(dy) < 0.8) continue; const L = LN[dim && Math.abs(a.x - e.x) < 62 && a.y < e.fl - 6 ? 'ld' : c.lk]; let ang = Math.atan2(dy, dx) * 57.29578; ang = ((ang % 180) + 180) % 180; const ai = Math.round(ang / 11.25) & 15;
    F.drawFrame(ctx, e, L[k & 1][ai], a.x + dx * 0.25 - cx, a.y + dy * 0.25 - cy, false, tint); k++; F.drawFrame(ctx, e, L[k & 1][ai], a.x + dx * 0.75 - cx, a.y + dy * 0.75 - cy, false, tint); k++;
  }
}
function tickWorld(e, F) {
  const p = F.p, atk = F.st(e).atk, dmg = Math.round(atk * 0.6), dying = e.st === 'dying';
  stepShock(e.shocks, F, dmg, e.x, e.o + 24, e.o + 80 * TT - 24);
  stepBits(e.bits, e.fl - 1); chains(e, F); ragUp(e);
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
      if (e.st !== 'charge' && e.st !== 'turn' && e.st !== 'round' && e.st !== 'kneel') { e.cd = Math.max(e.st === 'daze' ? e.cd : 0, 70); e.seen = true; letGo(e); e.gout = 0; e.turned = false; e.st = 'daze'; e.tm = 0; F.anim(e, 'daze', true); e.run = 0; }
    }
    if (!s.done && s.y >= e.fl - 12) { s.done = true; F.sfx('thud'); F.shake(3); burst(e.bits, s.x, e.fl - 4, 10, STONE, { sx: 4, sy: 3 }); }
    if (s.done) e.stones.splice(i, 1);
  }
  const mo = e.maskObj; if (mo && !mo.lie) { mo.t++; mo.vy += 0.3; mo.x += mo.vx; mo.y += mo.vy; if (mo.y >= e.fl - 4) { if (mo.vy > 3) { mo.y = e.fl - 5; mo.vy *= -0.4; mo.vx *= 0.6; F.sfx('clank'); burst(e.bits, mo.x, e.fl - 3, 5, FIRE, { sx: 3, sy: 2, life: 10 }); } else { mo.y = e.fl; mo.lie = true; F.sfx('clank'); } } }
}
