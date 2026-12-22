// What the werewolves and the Bracken Ram of the Gallowswood share (lycan.js, lycanwhelp.js, brackenram.js).
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
//
// A clip (tools/art/foes/redo/lycans/<kind>.mjs) carries what the drawing knows: `body` (what a blade finds, frame by
// frame), `hit` (the blow's box on the frames it is live) and `speed` (the ground its walk covers in a tick).
import { breaks } from './_insects.js';
export const go = (e, F, state, anim = state) => { e.state = state; e.st0 = e.t; e.hd = false; e.seenF = -1; F.anim(e, anim, true); };
export const since = (e) => e.t - (e.st0 || 0);
export const pose = (e, F, name, state = name) => { if (e.anim !== name) { F.anim(e, name, true); e.seenF = -1; } if (e.state !== state) { e.state = state; e.st0 = e.t; } };
export const rest = (e, F, cd) => { go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; };
export const level = (e, F, d = 30) => Math.abs(F.dy(e)) < d;
export const near = (e, F, dx, dy) => Math.abs(F.dx(e)) < dx && Math.abs(F.dy(e)) < dy;
// the frame it has just come to, or -1: what happens on a frame happens once
export const fresh = (e, F) => { const i = F.frame(e); if (i === e.seenF) return -1; e.seenF = i; return i; };
// the blow of the clip that is playing, on its live frames; it lands once
export function blow(e, F, dmg) { const an = F.an(e), b = an && an.hit && an.hit[F.frame(e)]; if (!b || e.hd || !F.strike(e, b, dmg)) return false; return (e.hd = true); }
export const behind = (e, F) => Math.sign(F.p.x - e.x) !== e.face;
// what goes through a guard: a heavy or a crushing blow, one that goes through armour, fire, and anything from behind
export const through = (e, a, F) => breaks(a) || (a && a.el === 'fire') || behind(e, F);
// it hears him swing, once for each swing
export function hears(e, F, dist, chance) { const a = F.p.atk; if (!a || a === e.heard) return false; e.heard = a; return !(e.guardCd > 0) && Math.abs(F.dx(e)) < dist && level(e, F, 30) && F.rnd(0, 1) < chance; }

// Where a blade finds it is what is painted, frame by frame; where its body touches him is never more than the old one's
export function boxes(e, F) {
  const st = F.st(e), hurt = [0, 0, 0, 0], tch = [0, 0, 0, 0], body = () => { const an = F.an(e), b = an && an.body && an.body[F.frame(e)]; return b || null; };
  Object.defineProperty(e, 'box', { configurable: true, enumerable: true, set() {}, get() { const b = body(); if (!b) { hurt[0] = e.x - st.w; hurt[1] = e.y - st.h; hurt[2] = st.w * 2; hurt[3] = st.h; return hurt; } hurt[0] = e.x + (e.face > 0 ? b[0] : -b[0] - b[2]); hurt[1] = e.y + b[1]; hurt[2] = b[2]; hurt[3] = b[3]; return hurt; } });
  Object.defineProperty(e, 'tbox', { configurable: true, enumerable: true, set() {}, get() { const b = body(), h = Math.min(st.h, b ? -b[1] : st.h); tch[0] = e.x - st.w; tch[1] = e.y - h; tch[2] = st.w * 2; tch[3] = h; return tch; } });
  e.liveCycle = true;   // no painted cuts laid over its blows: the smear is the claw's own
}

// Its feet keep their place on the floor: a walk is played by the ground gone over, back as well as forward
const WALKS = /^(move|run)$/;
const lenOf = (an) => (typeof an.dur === 'number' ? an.dur * an.frames.length : an.dur.reduce((a, b) => a + b, 0));
export function planted(e, F, brain) {
  const a0 = e.anim, t0 = e.at; brain(e, F);
  if (e.px !== undefined && !e.mv && e.anim === a0 && e.at === t0 && WALKS.test(a0)) { const an = F.an(e), d = e.x - e.px; if (an && an.speed && Math.abs(d) < 20) { const L = lenOf(an); e.at = (((t0 - 1 + (d * e.face) / an.speed) % L) + L) % L; } }
  e.px = e.x;
  if (e.fc !== undefined && e.fc !== e.face && /^(idle|move|run)$/.test(e.anim) && !(e.tn > F.G.tick - 20)) e.tn = F.G.tick; e.fc = e.face;
}
// as it turns about it is seen from the front a moment
export function drawTurning(kind) { const T = [0, 1].map((i) => `rd_${kind}_turn_${i}`); return (ctx, e, sx, sy, F) => { const k = F.G.tick - (e.tn ?? -99); if (k >= 0 && k < 8 && !e.mv && !e.dying && /^(idle|move|run)$/.test(e.anim)) F.drawFrame(ctx, e, T[k >> 2], sx, sy); else F.drawAnim(ctx, e, sx, sy); }; }

// waiting its turn: up to the edge of his reach and back out of it, never stood still in it
export function footsies(e, F, lo, hi, sp = 0.7) {
  const dx = F.dx(e), adx = Math.abs(dx), s = Math.sign(dx) || e.face; if (adx > hi + 24) { e.fsT = 0; return false; }
  F.face(e);
  if (e.fsT > 0) { e.fsT--; const m = e.fsD && !(e.fsD > 0 && adx <= lo) && F.nudge(e, s * e.fsD * sp); e.fsH = m ? 0 : (e.fsH || 0) + 1; if (m) stride(e, F, 'move'); else if (e.anim !== 'move' || e.fsH > 14) pose(e, F, 'idle'); return true; }   // a short halt is a halt in mid stride
  if (adx < lo && !(e.hopT > F.G.tick) && F.hopBack(e)) { e.hopT = F.G.tick + F.irnd(30, 60); return true; }
  if (adx > hi) return false;
  if (e.fsD) { e.fsD = 0; e.fsT = F.irnd(4, 14); return true; }
  const fwd = adx > lo + 6 && F.rnd(0, 1) < 0.75; e.fsD = fwd ? 1 : -1; e.fsT = fwd ? F.irnd(10, 22) : F.irnd(8, 14); return true;
}
// into its walk from the stand, on the stride that stands nearest to it
export function stride(e, F, clip) { const was = e.anim; pose(e, F, clip); if (was === 'idle' && clip === 'move') e.at = F.st(e).stride || 0; }
// a step at him at speed sp in the clip that goes with it; it stands when it is near enough, or cannot go on
export function toward(e, F, sp, stop, clip = 'move') { F.face(e); if (Math.abs(F.dx(e)) > stop && F.walk(e, sp)) { stride(e, F, clip); return true; } if (!e.mv) pose(e, F, 'idle'); return false; }

// dead: it drops to the floor as it plays out its fall, and lies there
export function falling(e, F) {
  const st = F.st(e);
  if (!e.ground) { e.vy = Math.min(5, (e.vy || 0) + 0.22); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null && e.vy >= 0) { e.y = f; e.vy = 0; e.ground = true; } else { e.y += e.vy; if (e.vx && !F.wallAt(e.x + e.vx, e.y, st.w, Math.min(30, st.h))) e.x += e.vx; e.vx *= 0.95; } }
  if (e.y > F.G.rh + 60 || F.done(e)) F.gone(e);
}
// struck on its bough it does not go on waiting there
export const offPerch = (e) => { if (e.perch) { e.perch = null; e.noNav = false; } };
// a beast of the wood that hears a howl: the wolves and the hounds, the lycans, whichever family they now stand in
const KIN = /^(lycans|beasts)$/;
export const kin = (o, F) => KIN.test(o.fam) || KIN.test(F.st(o).was || '');
