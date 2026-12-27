// Staggering what does not flinch (the owner's list, 24 December 2026). A foe in armour, or a lord, stands what a lighter one would reel from. What he does right
// adds up instead, on a small gold bar anyone can see: over a foe's head, and under a lord's life at the head of the screen.
//   what fills it   his own blows, by the share of its life they take (a heavy one, a mace or a hammer counts for more; what is thrown or cast for less);
//                   a blow turned on its guard, a little; and a blow slipped at the last moment (src/player.js), a great deal
//   what empties it two seconds and a half left alone, and it runs out
//   full            it staggers: it stops whatever it was at and stands reeling (TIME ticks), nothing of it hurts, its armour counts for nothing
//   again           each time the bar is longer (GROW)
// A foe that has not struck yet is not broken by light blows alone: the bar waits till it has had its say, or he has slipped its blow or struck it heavily.
// A lord is never cut off in a blow: his bar waits, full and flashing, for the moment he is back at rest (REST), so his fight keeps its beat. Then he stands open to
// everything for LORD.time ticks, or till that has cost him LORD.cap of his life; LORD.most times a fight. Lords whose own mechanic already breaks them (OWN) have no bar.
// Everything it keeps on a foe is in one field, e.shk = { v how full, t when last added to, n how often broken, T ticks of reeling left, was a lord's pose before it }.
import { G, clamp } from './state.js';
import { sfx } from './audio.js';
import { spawnFx, number } from './fx.js';
import { teach } from './magic.js';

const FOE = { of: 0.7, time: 66, slip: 0.34, turned: 0.07, wait: 150, drain: 0.008, bite: 1.15 }, GROW = 1.5;
const LORD = { of: 0.3, time: 72, slip: 0.15, wait: 420, drain: 0.0012, most: 2, cap: 0.08 };
const REST = /(^|_)(idle\d?|walk\d?|march2?|hover|drift|glide|stand|idleBare|walkBare)$/, POSE = ['stagger', 'reel', 'daze', 'dazed', 'flinch', 'hurt'];
const OWN = { alpha: 1, hall: 1, clock: 1, armoury: 1, keep: 1, aqueduct: 1, ossuary: 1, mirrors: 1, spire: 1, barbican: 1, undercroft: 1, cloister: 1, lab: 1, chapel: 1, conservatory: 1, menagerie: 1, foundry: 1, procession_18: 1, procession_19: 1, procession_20: 1, procession_37: 1, procession_38: 1, procession_39: 1, procession_40: 1 };
const HEAVY = { crush: 1.35 };

const fits = (e, st) => (e.boss ? !OWN[e.area] : !!st.armour && !st.named && !st.rooted && e.fam) && !e.untargetable;
const of = (e) => e.shk || (e.shk = { v: 0, t: -999, n: 0, T: 0, was: null });
export const reeling = (e) => !!(e.shk && e.shk.T > 0);
export function shake(e, st, n, hard) {   // n: how much of the bar; hard: a heavy blow, or one slipped
  if (!fits(e, st) || e.dead || e.dying || e.asleep || reeling(e) || (e.boss && e.shk && e.shk.n >= LORD.most)) return;
  const s = of(e); if (s.v >= 1) return; s.v = Math.min(1, s.v + n / GROW ** s.n); s.t = G.tick; if (hard) s.hard = true; if (s.v >= 1) sfx('glint');
  if (s.v > 0.3 && !G.msg && !G.scen) teach('stagger', e.boss ? 'THE GOLD BAR UNDER A LORD\'S LIFE IS HIS FOOTING. FILL IT AND HE STAGGERS.' : 'THE GOLD BAR IS ITS FOOTING. KEEP STRIKING, AND WHEN IT IS FULL IT STAGGERS.');
}
// one of his blows has landed (dmg off its life; `full` false: a lord took it on his hide), or was turned (dmg 0)
export function shakeBlow(e, st, a, dmg, kind, full = true) {
  if (a.quiet || a.echo || a.soft || a.combo) return; const L = e.boss ? LORD : FOE;
  if (dmg <= 0) { if (L.turned) shake(e, st, a.cls === 'heavy' ? L.turned * 2.5 : L.turned, a.cls === 'heavy'); return; }
  if (!full) return;
  shake(e, st, ((dmg / Math.max(1, e.hpMax)) / L.of) * (a.cls === 'heavy' ? 1.3 : HEAVY[kind] || 1) * (a.projectile || a.thrown || !a.id ? 0.6 : 1), a.cls === 'heavy');
}
// a blow of its own that he slipped at the last moment
export const shakeSlip = (e, st) => shake(e, st, e.boss ? LORD.slip : FOE.slip, true);
// every tick, before it thinks: true while it reels (nothing else of it runs)
export function staggerTick(e, st, F, H) {   // H: { has(e, clip), box(e), blocked(e, st), fam(e), head(e) }, the core's own
  const s = e.shk; if (!s) return false; const L = e.boss ? LORD : FOE;
  if (s.T > 0) {
    if (--s.T <= 0) { rise(e, s, F, H); return false; }
    const an = F.an(e); if (an && e.at > F.len(e, e.anim) * 0.6 && s.T > 14) e.at--;   // held at the far end of it, till it gets its feet back
    if (e.boss && e.openT > 0) e.openT--;   // (an opening he was in goes by meanwhile: it is not kept for him)
    if (!e.boss) { e.x += H.blocked(e, st) ? 0 : e.vx; e.vx *= 0.84; }
    if (s.T % 22 === 0) spawnFx('dust', e.x, e.y, { front: false });
    return true;
  }
  if (s.v >= 1) { if (e.boss ? REST.test(e.anim || '') && !e.tg && !(e.stun > 0) : (e.did || s.hard) && (e.ground || st.fly || e.hang) && !(e.mv && (e.mv.air || e.mv.k === 'vault' || e.mv.k === 'drop'))) { fall(e, s, st, F, H); return true; } }
  else if (s.v > 0 && G.tick - s.t > L.wait) s.v = Math.max(0, s.v - L.drain);
  return false;
}
function fall(e, s, st, F, H) {
  s.v = 0; s.hard = false; s.n++; s.T = e.boss ? LORD.time : FOE.time; F.releaseToken(e); e.tg = null; e.reel = 0; const pre = e.boss && /^([a-z]+_)/.exec(e.anim || '')?.[1] || '';
  const pose = POSE.map((q) => pre + q).find((q) => H.has(e, q)) || POSE.find((q) => H.has(e, q));
  s.took = 0; if (e.boss) s.was = { anim: e.anim, at: e.at, fi: e.fi };
  else { if (e.mv && e.mv.boxed) e.box = null; e.mv = null; e.tech = null; e.hyper = 0; e.wu = 0; e.state = 'hurt'; e.vx = (Math.sign(e.x - G.player.x) || -e.face) * 2.2; if (!st.fly) e.vy = 0; }
  if (!e.boss && H.fam(e).staggered) H.fam(e).staggered(e, F, true); else if (pose) F.anim(e, pose, true);
  const b = H.box(e); if (e.boss) e.flash = 6; number(e.x, Math.max(e.y - H.head(e) - 22, G.cam.y + (e.boss ? 104 + (G.safe ? G.safe.t : 0) : 34)), 'STAGGERED', '#ffd84a', true); spawnFx('burst_big', e.x, b[1] + b[3] * 0.4, { flip: e.face > 0, fluid: 'silver' }); spawnFx('dust', e.x - 8, e.y, { front: false }); spawnFx('dust', e.x + 8, e.y, { front: false });
  sfx('stagger'); G.freeze = Math.max(G.freeze, 6); G.shake = Math.max(G.shake, e.boss ? 7 : 4);
}
function rise(e, s, F, H) {
  if (e.boss) { const w = s.was; s.was = null; if (w) { F.anim(e, w.anim, true); e.at = w.at; e.fi = w.fi; } return; }   // he goes on from where he stood
  const fam = H.fam(e); if (fam.staggered) { fam.staggered(e, F, false); return; }   // a family with a clock of its own takes the pose, and gets up out of it, by itself
  e.state = 'idle'; F.anim(e, 'idle', true); e.fi = -1; e.tm = 0; e.vx = 0; e.hd = e.hitOnce = false; e.cd = Math.max(e.cd || 0, 40); e.wait = 0; F.face(e);
}
// what a blow does to one who reels: a foe's armour is nothing; a lord takes it whole, whatever his own rule says
export function reelBite(e, raw) {
  if (!e.boss) return Math.round(raw * FOE.bite); const s = e.shk; s.took += raw; if (s.took > e.hpMax * LORD.cap) s.T = Math.min(s.T, 8); return raw;
}

// ---- what is seen of it
const INK = '#140d1f', BAR = ['#6a3a20', '#b8782c', '#f0d87a', '#fffbe6'];
const px = (c, x, y, w, h, k) => { c.fillStyle = k; c.fillRect(Math.round(x), Math.round(y), w, h); };
const shown = (s) => s && (s.T > 0 || s.v > 0.03);
function bar(c, x, y, w, h, s, full) {
  px(c, x - 1, y - 1, w + 2, h + 2, INK); const on = s.T > 0 || s.v >= 1, k = s.T > 0 ? s.T / full : s.v, n = clamp(Math.round(w * k), s.v > 0 || s.T > 0 ? 1 : 0, w), hot = on ? (G.tick >> 2) & 1 : G.tick - s.t < 5;
  px(c, x, y, n, h, hot ? BAR[3] : BAR[2]); if (h > 1 && !hot) px(c, x, y + h - 1, n, 1, BAR[1]); if (n < w) px(c, x + n, y, w - n, h, '#241a2a');
}
export function drawStagger(ctx, cx, cy, headOf) {   // headOf(e): how far over his feet the top of him is
  for (const e of G.enemies) {
    const s = e.shk; if (e.dead || e.dying || !shown(s)) continue; const x = Math.round(e.x - cx), y = Math.max(Math.round(e.y - headOf(e) - cy), e.boss ? 92 + (G.safe ? G.safe.t : 0) : 12);   // (never up under his own life, or a lord's)
    if (!e.boss) bar(ctx, x - 12, y - 6, 24, 3, s, FOE.time);
    if (s.T > 0) for (let i = 0; i < 3; i++) {   // three stars going round over his head, the ones behind it dim
      const a = G.tick * 0.12 + (i * Math.PI * 2) / 3, r = e.boss ? 18 : 11, sx = x + Math.round(Math.cos(a) * r), sy = y - (e.boss ? 6 : 13) + Math.round(Math.sin(a) * r * 0.28), back = Math.sin(a) < 0;
      px(ctx, sx - 1, sy, 3, 1, back ? BAR[1] : BAR[2]); px(ctx, sx, sy - 1, 1, 3, back ? BAR[1] : BAR[2]); if (!back) px(ctx, sx, sy, 1, 1, BAR[3]);
    }
  }
}
export const lordHasBar = (e) => !OWN[e.area] && !(e.shk && e.shk.n >= LORD.most && !e.shk.T);
export const drawLordBar = (ctx, e, x, y, w) => { if (lordHasBar(e)) bar(ctx, x, y, w, 2, e.shk || { v: 0, T: 0, t: -999 }, LORD.time); };
