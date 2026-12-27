// Father Oast, remade (painted by tools/art/foes/redo/portent7/oastfather.mjs): the foundry's oldest furnace, in the shape of a friar. As he did, he draws
// one fist back past his ear, and it comes out low and straight, like a drawer shutting. New:
//   salvo   head down and fists on the floor, and his three chimneys are three mortars: one coal where you stand, one behind you, one before. Each place
//           is marked before it comes down, high and steep, and there is room between two of them to stand, or at his own feet. Then his fires are out
//   guard   he shuts his dampers and puts his fists up before his face, and there is nothing of him to hit but stove; and then he has to let it off
import { hand, set } from './_hands.js';
const COAL = set('oastfather', 'coal', 4), BLAZE = set('oastfather', 'blaze', 5), OFF = [0, 66, -66], T = 76;
const once = (s, F, w, h) => { if (!s.wide && Math.abs(F.p.x - s.x) < w + 6 && F.p.y > s.y - h && F.p.y - 54 < s.y + h) s.wide = true; };
// where it comes down it burns for a moment
function down(s, F) { const y = F.floorAt(s.x, s.y - 14, s.y + 20); if (y === null) return; F.shoot(s.from, { x: s.x, y: y - 1, vx: 0, vy: 0, r: 12, frames: BLAZE, dur: 4, life: 19, ghost: true, pierce: true, parry: false, dmg: s.dmg, think: (q) => { once(q, F, 12, 12); if (q.t > 12) q.r = -99; } }); F.shake(2); F.sfx('slam'); F.spawnFx('dust', s.x - 9, y); F.spawnFx('dust', s.x + 9, y); }
export default hand('oastfather', { peck: 66, gap: 46, pace: 0.75, lag: [66, 84], move: 'salvo', kind: 'ranged', from: 78, to: 210, lap: [380, 560], tired: 86 }, {
  ring: 'clang', wide: 30, guard: { odds: 0.3, r: 84, cd: [240, 340] },
  ev(e, F, v, x, y) {
    if (v !== 'coal') return; const p = F.p, f = e.face, i = e.shots = ((e.shots || 0) % 3) + 1; if (i === 1) e.mark = p.x + F.clamp((p.vx || 0) * 14, -26, 26);
    const at = (e.mark - e.x) * f; let to = e.x + (at + OFF[i - 1] < 62 ? Math.max(62, at) + (i === 3 ? 132 : OFF[i - 1]) : at + OFF[i - 1]) * f; if (F.floorAt(to, e.y - 24, e.y + 40) === null) to = p.x;
    F.mortar(e, { x, y, off: to - p.x, lead: 0, time: T, g: 0.17, w: 28, r: 8, frames: COAL, dur: 5, parry: false, ghost: true, pierce: true, own: 1, life: T, onEnd: down, think: (s) => once(s, F, 8, 8) }); F.shake(2);
  },
}, { turns: { far: ['charge'], near: ['twice', 'held'] } });
