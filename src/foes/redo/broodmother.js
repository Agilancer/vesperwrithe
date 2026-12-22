// The Brood Mother, remade: painted by tools/art/foes/redo/bats/broodmother.mjs. She fights as she did (her numbers, her
// box, her flight and her beats are src/foes/bats.js's own): she hangs high over him to one side, beating slowly; hauls
// her wings up and throws the air at him, or shakes two of her young loose; and at half her life three more. New:
//   drop    seldom, he being on the ground: she sets herself over him with her arms out level, every one of the four that
//           hang there looking down and four marks on the ground, for thirty-two ticks; then she sweeps across and they let
//           go one after another, a row of them fifty pixels apart, the second on the spot he stood on. Step between two marks, or
//           strike one out of the air. Then her arms are bare and she hangs there spent, low and harmless, until they
//           have flown back up to her
//   guard   seldom, at the sound of his swing: she folds herself in her wings and light blows are turned; then they fall
//           open and she hangs dazed. Wait for that, or break it with a heavy blow
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const go = (e, s, F, anim) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
const aim = (F, x, y, v, up = 30) => { const p = F.p, dx = p.x - x, dy = p.y - up - y, d = Math.hypot(dx, dy) || 1; return [(dx / d) * v, (dy / d) * v]; };
const dirIdx = (vx, vy) => ((Math.round(Math.atan2(vy, vx) / (Math.PI / 4)) % 8) + 8) % 8;
const FR = (n, k) => Array.from({ length: k }, (_, i) => 'rd_broodmother_s_' + n + '_' + i), KID = FR('kid', 4), FLIT = FR('flit', 4), GUST = Array.from({ length: 8 }, (_, i) => FR('gust' + i, 2));
const ARMS = [-47, -31, 31, 47], ROW = [-50, 0, 50, 100];   // where the four hang on her (x), and where they come down, from the spot he stood on, along her sweep
const rest = (e) => { e.cd = Math.max(20, e.cd - 1); };   // the time to her next blow runs on, and a breath of it is always left
// how high she hangs over him: lower where the view is a small phone's, and with less swing, or her face would be out of it
const high = (F, a, b) => ((F.G.wh || 360) < 200 ? b : a);
const footOf = (F) => { const p = F.p; return F.floorAt(p.x, p.y - 4, p.y + 200) ?? p.y; };
// one of them on the wing, going its own way: it only shows
const flit = (e, F, x, y, vx, vy, life, o = {}) => F.shoot(e, { x, y, vx, vy, frames: FLIT, dur: 3, life, r: -60, dmg: 0, ghost: true, ...o });
function pups(e, F, n) { for (let i = 0; i < n; i++) { const b = F.spawn('duskbat', e.x + (i ? 5 : -5), e.y - 14, { lv: e.lv, pup: true, mom: e }); if (b) { b.vy = 1.2; b.vx = (i ? 1 : -1) * 0.8; b.tm = -F.irnd(30, 60); } } F.sfx('squelch'); }
// let go: shut, over its mark while it is still high above him, and then straight down on it; over the ground it opens its wings and is off
function letGo(e, F, i) {
  const d = e.sweep, k = d > 0 ? i : 3 - i, x = e.x + ARMS[k], y = e.y - 26, tx = e.qx + d * ROW[i], f = F.floorAt(tx, e.qf - 24, e.qf + 60) ?? e.qf, g = 0.17;
  F.shoot(e, { x, y, vx: 0, vy: 0, g, r: 6, life: 120, parry: true, ghost: true, frames: KID, dur: 5, dmg: Math.ceil(F.st(e).atk * 0.7),
    think: (s) => { s.x += (tx - s.x) * 0.24; if (s.y >= f - 14) { s.low = true; s.dead = true; } }, onEnd: (s) => { flit(e, F, s.x, s.y, (k < 2 ? -1 : 1) * 1.3, -1.5, 46); if (s.low) F.spawnFx('dust', s.x, f); } });
  F.sfx('jump');
}
export default {
  kind: 'broodmother',
  init(e, F) { e.tm = 0; e.cd = F.irnd(40, 90); e.side = Math.random() < 0.5 ? -1 : 1; e.dropCd = F.irnd(200, 400); e.guardCd = F.irnd(80, 200); e.seen = null; go(e, 'hover', F, 'fly'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, s = e.state; e.tm++;
    if (!e.asked) { e.asked = true; const b = F.spawn('duskbat', e.x, e.y - 14, { lv: e.lv, pup: true }); if (b) b.dead = true; }   // (called up and gone at once: it only has the picture of her young fetched before she sheds any)
    if (e.dropCd > 0) e.dropCd--; if (e.guardCd > 0) e.guardCd--;
    if (e.anim === 'hurt' && !F.done(e)) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); return; }
    if (e.anim === 'hurt') { F.releaseToken(e); e.harmless = false; e.fired = false; go(e, 'hover', F, 'fly'); return; }
    switch (s) {
      case 'hover':
        if (e.t % 240 === 0) e.side = -e.side;
        { const ty = p.y - high(F, 96, 76) + Math.sin(e.t * 0.03) * high(F, 8, 4), up = (ty - e.y) * 0.012; F.fly(e, p.x + e.side * 70, ty, 0.05, 0.9); if (high(F, 0, 1)) e.vy = e.vy * 0.84 + Math.max(-0.1, Math.min(0.1, up)); } F.face(e); F.anim(e, 'fly');
        if (p.atk && p.atk !== e.seen) { e.seen = p.atk; if (e.guardCd <= 0 && F.dist(e) < 104 && F.rnd(0, 1) < 0.45) { e.guardCd = F.irnd(380, 520); go(e, 'guard', F, 'guard'); F.sfx('tick'); return; } }
        // the drop comes between two of her blows, never in place of one: the time to the next runs on under it
        if (e.dropCd <= 0 && e.cd > 90 && p.onGround && F.seen(e, -20)) { e.dropCd = F.irnd(620, 900); go(e, 'over', F, 'fly'); return; }
        if (--e.cd <= 0 && F.seen(e, -20)) {
          const n = F.G.enemies.filter((o) => o.mom === e && !o.dead).length; if (n < 3 && Math.random() < 0.45) go(e, 'shed', F, 'shed'); else go(e, 'buffet', F, 'attack');
        }
        return;
      case 'buffet': case 'shed': {
        const i = F.frame(e), g = F.an(e).go; e.vx *= 0.9; e.vy *= 0.9; F.move(e);
        if (e.tm === (s === 'buffet' ? 26 : 12)) F.telegraph(e, 'glint', 10, { hold: false, tip: [0, -30] });
        if (i >= g && !e.fired) {
          e.fired = true; if (s === 'shed') pups(e, F, 2);
          else { const [vx, vy] = aim(F, e.x, e.y - 18, 2.6, 26); F.shoot(e, { x: e.x, y: e.y - 18, vx, vy, frames: GUST[dirIdx(vx, vy)], dur: 6, r: 9, life: 150, dmg: F.st(e).atk }); F.shake(3); F.sfx('swingHeavy'); e.vx = -vx * 0.5; e.vy = high(F, -0.9, -0.3); }
        }
        if (F.done(e)) { e.fired = false; e.cd = F.irnd(120, 200); go(e, 'hover', F, 'fly'); }
        return;
      }
      case 'over': { rest(e);   // to one side of where he stands, so as to sweep across it
        const d = e.x < p.x ? 1 : -1, up = high(F, 104, 84); F.fly(e, p.x - d * 34, p.y - up, 0.1, 2); F.anim(e, 'fly');
        if (Math.abs(e.x - (p.x - d * 34)) < 12 && Math.abs(e.y - (p.y - up)) < 14) { e.sweep = e.face = d; e.qx = p.x; e.qf = footOf(F); e.gone = 0; go(e, 'drop', F, 'drop'); for (const r of ROW) { const x = e.qx + d * r; F.rune(x, F.floorAt(x, e.qf - 24, e.qf + 60) ?? e.qf, 56, { w: 11 }); } F.telegraph(e, 'glint', 24, { hold: false, tip: [0, -30] }); return; }
        if (e.tm > 110) go(e, 'hover', F, 'fly');
        return;
      }
      case 'drop': { rest(e);
        const t = e.tm - 32; if (t < 0) { e.vx *= 0.8; e.vy *= 0.8; F.move(e); return; }
        e.vx += (e.sweep * 2 - e.vx) * 0.2; e.vy = t > 20 ? Math.min(1.3, e.vy + 0.12) : e.vy * 0.8; F.move(e); while (e.gone < 4 && t >= e.gone * 6) letGo(e, F, e.gone++);
        if (F.done(e)) { e.harmless = true; go(e, 'spent', F, 'spent'); }
        return;
      }
      case 'spent': rest(e);   // low enough to be struck, till they are on their way back to her arms and she goes up to meet them
        F.fly(e, e.x + e.sweep * 4, footOf(F) - (e.tm < 50 ? 58 : high(F, 92, 76)), 0.06, 1.2); if (e.tm === 46) for (let i = 0; i < 4; i++) flit(e, F, e.x + (i < 2 ? -1 : 1) * F.irnd(86, 120), e.y - F.irnd(20, 70), 0, 0, 26, { think: (q) => { const l = Math.max(1, 26 - q.t); q.vx = (e.x + ARMS[i] - q.x) / l; q.vy = (e.y - 28 - q.y) / l; } });
        if (e.tm > 72) { e.harmless = false; go(e, 'hover', F, 'fly'); }
        return;
      case 'guard': rest(e); e.vx *= 0.88; e.vy = Math.min(0.9, (e.vy || 0) * 0.94 + 0.045); F.move(e); if (F.done(e)) { e.harmless = true; go(e, 'daze', F, 'daze'); } return;
      case 'daze': rest(e); e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (e.tm > 40) { e.harmless = false; go(e, 'hover', F, 'fly'); } return;
      default: go(e, 'hover', F, 'fly');
    }
  },
  hit(e, dmg, a, F) {
    if (e.state === 'guard' && a && !a.quiet && !a.pierce && a.cls !== 'heavy') return false;
    if (!e.shedHurt && e.hp - dmg < e.hpMax * 0.5 && e.hp - dmg > 0) { e.shedHurt = true; pups(e, F, 3); }
    if (e.state === 'spent') { e.vx = (Math.sign(e.x - F.p.x) || 1) * 0.8; return; }   // her arms are bare: she only swings there
    F.anim(e, 'hurt', true);
  },
  // she drops out of the air; those that hung on her are off before she is down
  die(e, F) { F.releaseToken(e); e.harmless = true; e.vy = Math.min(e.vy || 0, 0) - 0.8; ARMS.forEach((x, i) => flit(e, F, e.x + x, e.y - 26, (i < 2 ? -1 : 1) * F.rnd(0.9, 1.7), -F.rnd(0.8, 1.6), 60)); F.anim(e, 'fall', true); return true; },
  dieThink(e, F) {
    if (e.anim === 'fall') {
      e.vy = Math.min(5, e.vy + 0.22); if (!F.solid(e.x + (e.vx || 0) * 0.5, e.y - 8)) e.x += (e.vx || 0) * 0.5; e.vx = (e.vx || 0) * 0.96;
      const f = e.vy > 0 ? F.floorAt(e.x, e.y - 4, e.y + e.vy + 2) : null; if (f !== null) { e.y = f; F.anim(e, 'death', true); F.sfx('thud'); F.spawnFx('dust', e.x - 14, e.y); F.spawnFx('dust', e.x + 14, e.y); return; }
      e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return;
    }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
