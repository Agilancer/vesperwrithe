// What the three insects of the Gallowswood share (moth.js, wasp.js, tick.js).
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
export const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
export const FR = (kind, name, n) => Array.from({ length: n }, (_, i) => `rd_${kind}_s_${name}_${i}`);
// Where a blade finds it and where it touches him are two boxes, [x0, y0, x1, y1] from its feet the way it faces: e.hurt is
// what is painted (the head and all), e.tch never more than the old one's. The core asks e.box for everything that strikes it
// (blade, spell, familiar, art) and e.tbox for its own touch on him; each answers from an array of its own.
export function twoBoxes(e, hurt, tch) {
  e.hurt = hurt; e.tch = tch;
  for (const [name, from] of [['box', 'hurt'], ['tbox', 'tch']]) { const b = [0, 0, 0, 0]; Object.defineProperty(e, name, { configurable: true, enumerable: true, set() {}, get() { const [x0, y0, x1, y1] = e[from]; b[0] = e.x + (e.face < 0 ? -x1 : x0); b[1] = e.y + y0; b[2] = x1 - x0; b[3] = y1 - y0; return b; } }); }
}
// it hears him swing, once for each swing: true when it is near, has not answered lately, and this time does
export function hears(e, F, near, chance) {
  const a = F.p.atk; if (!a || a === e.heard) return false; e.heard = a;
  return e.guardCd <= 0 && F.dist(e) < near && F.rnd(0, 1) < chance;
}
// a blow that breaks a guard: a heavy one, a crushing one, one that goes through armour
export const breaks = (a) => !!a && (a.pierce || a.cls === 'heavy' || a.cls === 'crush' || a.kind === 'mace');
// dead: out of the air (or tossed up off the floor) in its `fall` clip, down, and there the same body lies in its `death` clip
export function drop(e, F, fall, death, g, max) {
  if (e.anim === fall) {
    e.vy = Math.min(max, e.vy + g); if (e.vx && !F.solid(e.x + e.vx, e.y - 8)) e.x += e.vx; e.vx = (e.vx || 0) * 0.96;
    const f = e.vy > 0 ? F.floorAt(e.x, e.y - 4, e.y + e.vy + 2) : null; if (f !== null) { e.y = f; e.ground = true; F.anim(e, death, true); F.sfx('thud'); F.spawnFx('dust', e.x, e.y); return; }
    e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return;
  }
  if (F.done(e)) F.gone(e);
}
