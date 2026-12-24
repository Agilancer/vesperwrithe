// The Mire Ghoul, remade (painted by tools/art/foes/redo/ghouls/mireghoul.mjs). A bog that got up and walks. What it did it does still: it
// comes up out of the ground, waddles at you, rakes with both hands from over its head, and springs at a place that is marked. New:
//   heave   from a way off it digs both hands into the ground and throws what comes up: a clod as big as your head, high and slow, at where
//           you stand (the place is marked). Walk out from under it, or strike it out of the air
//   wallow  it hears your blade coming and lies down flat in its own mire, eyes and reeds: a standing swing goes over it. A low one does
//           not, nor a heel from above. It comes up out of it at you
import { ghoul, go, since, rest, level, near, fresh, hears, footsies, toward, tok, busy } from './_ghouls.js';

const lowOrHard = (a) => a.heel || a.kind === 'heel' || a.cls === 'heavy' || a.cls === 'crush' || a.el === 'fire' || a.quiet;
const CLOD = [0, 1, 2, 3].map((i) => `rd_mireghoul_s_clod_${i}`);
const rake = (e, F) => { F.face(e); go(e, F, 'attack'); F.telegraph(e, 'glint', 18, { hold: false, tip: [-6, -62, 10, 10], socket: true }); };
const spring = (e, F) => { F.face(e); go(e, F, 'crouch'); F.telegraph(e, 'glint', 16, { hold: false, tip: [14, -40, 10, 10], socket: true }); };
function heave(e, F) { F.face(e); go(e, F, 'heave'); e.heaveT = F.G.tick + F.irnd(170, 260); F.sfx('squelch'); }
function wallow(e, F) { go(e, F, 'wallow', 'wallowin'); e.lieT = F.irnd(54, 76); e.guardCd = e.lieT + F.irnd(170, 260); F.sfx('squelch'); F.releaseToken(e); }
function throwClod(e, F) {
  const an = F.an(e), [px, py] = (an.pt && an.pt[6]) || [30, -46];
  F.mortar(e, { x: e.x + e.face * px, y: e.y + py, time: 46, lead: 0.5, g: 0.17, r: 7, w: 28, frames: CLOD, dur: 5, dmg: Math.ceil(F.st(e).atk * 0.8), onEnd: (q) => { F.sfx('squelch'); F.spawnFx('dust', q.x, q.y + 6); } }); F.sfx('swing');
}
export default ghoul('mireghoul', {
  stats: { w: 11, h: 40, speed: 0.556 }, rake: { after: [40, 58], step: 5 }, leap: [3.8, 2.8], land: [36, 54], poise: 40,
  dies(e, F, i) { if (i === 2) F.sfx('groan'); if (i === 4) { F.sfx('squelch'); F.spawnFx('dust', e.x, e.y); } },
  DO: {
    heave(e, F) { const i = F.frame(e); if (i < 4) F.face(e); const n = fresh(e, F); if (n === 2) F.spawnFx('dust', e.x + e.face * 22, e.y); if (n === 4) F.telegraph(e, 'glint', 12, { hold: false, tip: [0, -76, 10, 10], socket: true }); if (n === 6) throwClod(e, F); if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(46, 66)); } },
    wallow(e, F) {
      e.harmless = true; if (e.anim === 'wallowin') { if (F.done(e)) F.anim(e, 'wallow', true); return; }
      if (since(e) < e.lieT || (since(e) < 130 && F.p.atk && near(e, F, 60, 30))) return;   // it waits for the end of your swing
      e.cd = 0; if (near(e, F, 120, 40) && tok(e, F)) spring(e, F); else go(e, F, 'land', 'pland');
    },
  },
  hit(e, dmg, a, F) {
    // flat in its mire: a standing blow goes over it into the mud; a low one, a heel, a heavy one or fire does not
    if (e.state === 'wallow' && a && a.stance !== 'crouch' && !lowOrHard(a)) { F.sfx('squelch'); F.spawnFx('dust', e.x + e.face * 14, e.y); return false; }
    if (e.state === 'wallow' && e.hp - dmg > 0) { F.spawnFx('dust', e.x, e.y); go(e, F, 'hurt'); e.cd = 40; return true; } },
  hunt(e, F) {
    const dx = Math.abs(F.dx(e)), g = e.ground, now = F.pressed(e);
    if (g && hears(e, F, 72, now ? 0.2 : 0.42)) return wallow(e, F);
    if (e.cd <= 0 && g && near(e, F, 54, 30)) return tok(e, F) ? rake(e, F) : busy(e, F, 56, 98, 0.5);
    if (e.cd <= 0 && g && dx >= 54 && dx < 116 && level(e, F, 40)) return tok(e, F) ? spring(e, F) : busy(e, F, 56, 98, 0.5);
    if (e.cd <= 0 && g && dx >= 92 && dx < 210 && level(e, F, 80) && F.seen(e) && !(e.heaveT > F.G.tick) && F.claimToken(e, 1, 110, 'ranged')) return heave(e, F);
    if (e.cd > 0 && g && dx < 100 && level(e, F, 40) && footsies(e, F, 54, 96, 0.5)) return;
    toward(e, F, 0.556, 46);
  },
});
