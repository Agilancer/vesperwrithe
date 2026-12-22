// The Vampire Bat, remade: painted by tools/art/foes/redo/bats/vampbat.mjs. It fights as it did (its numbers, its flight
// and its beats are src/foes/bats.js's own): it darts about him in sharp zigzags, on its own side, high and low by turns;
// it shuts itself in its wings for twenty-nine ticks (as the old one did, its coil held by the core), throws them open and lunges to drink, and what it drinks it keeps. New:
//   roost   set in a room under something that will hold it, it hangs there asleep until he comes near or strikes it
//   spit    seldom, and only while it is carrying a bellyful: it hauls itself up and back with its mouth alight for
//           twenty-six ticks and lobs what it carries at the spot he stands on. Walk on, or strike the clot out of the
//           air. It hangs there empty and slow for as long again, and has none to spit until it has drunk
//   guard   seldom, at the sound of his swing: it shuts its wings and light blows are turned. It cannot fly shut: it
//           sinks, and comes open dazed. Wait for that, or break it with a heavy blow
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
const aim = (F, x, y, v, up = 30) => { const p = F.p, dx = p.x - x, dy = p.y - up - y, d = Math.hypot(dx, dy) || 1; return [(dx / d) * v, (dy / d) * v]; };
// the wing's shared beat (src/foes/bats.js): the swoopers of one room take turns
const BEAT = 34, wing = (F) => { const G = F.G; if (!G.wing || G.wing.room !== G.room) G.wing = { room: G.room, t: -999, n: 0 }; return G.wing; };
const slotOf = (e, F) => { if (e.wslot === undefined) e.wslot = wing(F).n++ % 4; return e.wslot; };
const FR = (n, k) => Array.from({ length: k }, (_, i) => 'rd_vampbat_s_' + n + '_' + i), GOB = FR('gob', 4), SPLAT = FR('splat', 4);
const wings = (e) => (e.full ? 'fly' : 'flyE');
// where it hangs asleep: [x, the underside it holds], or null under open air (then it flies, as it always did). A bough painted
// into a tree is not in the room's grid, so the one over its place in the woods is named here; it must still stand under it.
const BOUGH = { woods_0: [1000, 168] };
export function roostOver(e, F, up = 130) {
  const r = F.G.room, b = BOUGH[r.id]; if (b && Math.abs(e.x - b[0]) < 24 && Math.abs(e.y - 26 - b[1]) < 40) return b;
  const at = (x, y) => r.at(Math.floor(x / 16), Math.floor(y / 16));
  for (let y = e.y - 26; y > e.y - 26 - up && y > 16; y--) { const t = at(e.x, y); if (!t) continue; return (t === 1 || t === 2) && at(e.x - 7, y) === t && at(e.x + 7, y) === t ? [e.x, t === 2 ? y - 2 : y] : null; }   // rock, or a ledge (its painted board ends 3 px short of its tile); never the slope of a stair
  return null;
}

// where a blade finds it and where it touches him are two boxes: the head is well forward of the belly, and what is painted
// there must count, but its touch stays the old one's. The core tries his blade before a foe has thought and its touch
// after, so the box is the wide one (e.hurt: from, to, by the way it faces) until think has run, and the old one from then on.
export function twoBoxes(e, w, h) {
  const b = [0, 0, 0, h]; Object.defineProperty(e, 'box', { configurable: true, enumerable: true, set() {}, get() { const [x0, x1] = e.thought === e.t || !e.hurt ? [-w, w] : e.hurt; b[0] = e.x + (e.face < 0 ? -x1 : x0); b[1] = e.y - h; b[2] = x1 - x0; return b; } });
}
// shut, it comes down, but never into the floor
function sink(e, F) { const f = F.floorAt(e.x, e.y - 4, e.y + 14); if (f !== null && e.y + e.vy > f - 8) e.vy = Math.min(e.vy, 0); F.move(e); }

export default {
  kind: 'vampbat',
  init(e, F) {
    twoBoxes(e, 7, 22); e.hurt = [-6, 14]; e.tm = 0; e.cd = F.irnd(40, 90); e.full = true; e.guardCd = F.irnd(60, 160); e.spitCd = F.irnd(120, 260); e.seen = null;
    go(e, 'hover', F, 'fly');
  },
  think(e, F) {
    e.thought = e.t; if (!F.an(e)) return; const p = F.p, st = F.st(e); e.tm++;
    if (!e.looked) { e.looked = true; const r = (e.placed || e.slot) && !e.scen ? roostOver(e, F) : null; if (r) { e.x = r[0]; e.y = r[1] + 26; go(e, 'hang', F, 'hang'); e.at = F.irnd(0, 40); } }
    if (e.guardCd > 0) e.guardCd--; if (e.spitCd > 0) e.spitCd--;
    if (e.anim === 'hurt' && !F.done(e)) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); return; }
    if (e.anim === 'hurt') { F.releaseToken(e); e.harmless = false; go(e, 'hover', F, wings(e)); }
    switch (e.state) {
      case 'hang':
        F.anim(e, 'hang'); if (Math.abs(p.x - e.x) < 128 && Math.abs(p.y - e.y) < 170) { go(e, 'wake', F, 'wake'); F.sfx('hiss'); } return;
      case 'wake':
        if (F.frame(e) >= 2) { e.vy = Math.min(1.6, (e.vy || 0) + 0.2); F.move(e); } if (F.done(e)) { e.cd = F.irnd(20, 50); go(e, 'hover', F, 'fly'); } return;
      case 'hover': {
        if (e.tm % 26 === 1) { const sd = slotOf(e, F) & 1 ? -1 : 1, zig = (e.zig = -(e.zig || 1)); e.tx = p.x + sd * F.rnd(30, 84) * (zig > 0 ? 1 : 0.5); e.ty = p.y - (zig > 0 ? F.rnd(34, 56) : F.rnd(66, 92)); }   // its own side, high and low by turns
        F.fly(e, e.tx ?? p.x, e.ty ?? p.y - 60, 0.16, 2.1); if (Math.abs(e.vx) > 0.3) e.face = Math.sign(e.vx); F.anim(e, wings(e));
        if (p.atk && p.atk !== e.seen) {   // it hears him swing
          e.seen = p.atk; if (e.guardCd <= 0 && F.dist(e) < 84 && F.rnd(0, 1) < 0.5) { e.guardCd = F.irnd(320, 440); F.releaseToken(e); F.face(e); go(e, 'guard', F, 'guard'); F.sfx('tick'); return; }
        }
        if (--e.cd <= 0 && F.dist(e) < 120) {
          const turn = F.G.tick - wing(F).t >= BEAT, dx = Math.abs(p.x - e.x);
          if (turn && e.full && e.spitCd <= 0 && dx > 46 && F.rnd(0, 1) < 0.45 && F.claimToken(e, 1, 110, 'ranged')) { wing(F).t = F.G.tick; e.fired = false; go(e, 'spit', F, 'spit'); F.face(e); return; }
          if (turn && F.claimToken(e, 1, 120)) { wing(F).t = F.G.tick; go(e, 'cloak', F, 'attack'); F.face(e); } else e.cd = F.irnd(10, 20);
        }
        return;
      }
      case 'cloak': e.vx *= 0.85; e.vy *= 0.85; F.move(e); if (e.tm === 19) F.telegraph(e, 'glint', 10, { hold: false, tip: [8, -20] }); if (F.frame(e) >= F.an(e).go) { const [vx, vy] = aim(F, e.x, e.y - 11, 3.5, 30); e.vx = vx; e.vy = vy; e.face = Math.sign(vx) || e.face; go(e, 'lunge', F, null); F.sfx('dash'); } return;
      case 'lunge': {
        F.move(e); const hp0 = F.G.save.hp;
        if (F.strike(e, F.an(e).box, st.atk) && F.G.save.hp < hp0) { const d = hp0 - F.G.save.hp; e.hp = Math.min(e.hpMax, e.hp + d); F.number(e.x, e.y - 30, '+' + d, '#7ad46a'); e.full = true; go(e, 'drink', F, 'drink'); F.sfx('squelch'); return; }
        if (e.tm > 26 || F.done(e)) { F.releaseToken(e); e.cd = F.irnd(70, 130); go(e, 'hover', F, wings(e)); }
        return;
      }
      case 'drink': e.x += (p.x - e.face * 6 - e.x) * 0.3; e.y += (p.y - 26 - e.y) * 0.3; if (e.tm > 34) { F.releaseToken(e); e.vx = -e.face * 2; e.vy = -1.6; e.cd = F.irnd(90, 150); go(e, 'hover', F, 'fly'); } return;
      case 'spit': {
        const i = F.frame(e); e.vx *= 0.88; e.vy *= 0.88; F.move(e); if (i < 3) F.face(e);
        if (e.tm === 11) F.telegraph(e, 'glint', 15, { hold: false, tip: [12, -22] });
        if (i >= F.an(e).go && !e.fired) {
          e.fired = true; e.full = false; e.spitCd = F.irnd(300, 460); const x = e.x + e.face * 14, y = e.y - 14, t = F.clamp(Math.hypot(p.x - x, p.y - y) / 2.7, 24, 48), g = 0.16, foot = F.floorAt(p.x, p.y - 4, p.y + 200) ?? p.y;
          F.shoot(e, { x, y, vx: F.clamp((p.x - x) / t, -4, 4), vy: (foot - 14 - y) / t - (g * t) / 2, g, r: 6, life: 150, parry: true, frames: GOB, dur: 4,
            think: (s) => { if (s.vy > 0 && F.floorAt(s.x, s.y, s.y + s.vy + 5) !== null) { s.land = F.floorAt(s.x, s.y, s.y + s.vy + 5); s.dead = true; } },
            onEnd: (s) => { if (s.land !== undefined) { F.shoot(e, { x: s.x, y: s.land - 2, frames: SPLAT, dur: 5, life: 19, r: -60, dmg: 0, ghost: true }); F.sfx('squelch'); } } });
          e.vx = -e.face * 1.5; e.vy = -0.4; F.sfx('squelch');
        }
        if (e.fired) e.vy = Math.min(0.5, e.vy + 0.06);
        if (F.done(e)) { F.releaseToken(e); e.cd = F.irnd(90, 150); go(e, 'hover', F, 'flyE'); }
        return;
      }
      case 'guard': e.vx *= 0.86; e.vy = Math.min(1.1, (e.vy || 0) * 0.94 + 0.06); sink(e, F); if (F.done(e)) { e.harmless = true; go(e, 'daze', F, 'daze'); } return;
      case 'daze': e.vx *= 0.9; e.vy *= 0.88; sink(e, F); if (F.done(e)) { e.harmless = false; e.cd = F.irnd(50, 90); go(e, 'hover', F, wings(e)); } return;
      default: go(e, 'hover', F, wings(e));
    }
  },
  hit(e, dmg, a, F) {
    if (e.state === 'guard' && a && !a.quiet && !a.pierce && a.cls !== 'heavy') { e.vx = (Math.sign(e.x - F.p.x) || 1) * 1.6; return false; }
    if (e.state === 'hang' || e.state === 'wake' || e.state === 'guard' || e.state === 'daze') e.state = 'hover';
    F.anim(e, 'hurt', true); return true;
  },
  // it drops out of the air, lands on what it carried, and lies there
  die(e, F) { F.releaseToken(e); e.tg = null; e.harmless = true; e.vy = Math.min(e.vy || 0, 0) - 0.8; F.anim(e, 'fall', true); F.blood(e.x, e.y - 12, 8, 0, 1); return true; },
  dieThink(e, F) {
    if (e.anim === 'fall') {
      e.vy = Math.min(5, e.vy + 0.22); if (!F.solid(e.x + (e.vx || 0) * 0.5, e.y - 8)) e.x += (e.vx || 0) * 0.5; e.vx = (e.vx || 0) * 0.96;
      const f = e.vy > 0 ? F.floorAt(e.x, e.y - 4, e.y + e.vy + 2) : null; if (f !== null) { e.y = f; F.anim(e, 'death', true); F.sfx('thud'); F.spawnFx('dust', e.x, e.y); return; }
      e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return;
    }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
