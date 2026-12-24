// The river folk of the Gallowswood: they keep under the black water of the fords and the deep runs and come up
// when he crosses. The Nix rises to the chest and spits; the Weir Warden stands up out of the deep and throws its
// leister; the Grindylow shows its eyes (the tell), leaps out in an arc on to the bank, fights there, and leaps back.
// Set in a room by the builder (spawn 'place', anywhere over a river): each finds the water it was set in.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/merfolk.mjs -> atlas foe_merfolk.
import { family, go, since, once, blow, from, missile, lob, show, toward, near } from './_elements.js';

const HIDE = [-9999, -9999, 0, 0], T = 16;
const wetAt = (F, x, y) => { for (const l of F.G.room.liquids || []) if (l.kind === 'water' && !l.wade && x >= l.x0 * T && x < (l.x1 + 1) * T && y > l.y0 * T && y <= (l.y1 + 1) * T) return l; return null; };
// the water it lives in: the deep run it was set over (or the nearest one); none, and it is not there at all
function home(e, F) {
  let best = null, bd = 1e9; for (const l of F.G.room.liquids || []) { if (l.kind !== 'water' || l.wade) continue; const d = e.x < l.x0 * T ? l.x0 * T - e.x : e.x > (l.x1 + 1) * T ? e.x - (l.x1 + 1) * T : 0; if (d < bd) { bd = d; best = l; } }
  if (!best || bd > 64) { F.gone(e); return false; }
  e.pool = F.clamp(e.x, best.x0*T+8, (best.x1+1)*T-8);
  e.sy = best.y0*T; e.anchored = true; e.bank=[Math.max(best.x0*T+10,e.pool-112),Math.min((best.x1+1)*T-10,e.pool+112)]; return true;
}
// it never comes up twice in the same place: some other part of its own reach of the river, 70 to 150 px from him, on either side
function shift(e, F) {
  const [a,b]=e.bank, was=e.pool; for (let i=0;i<8;i++) { const x=F.rnd(a,b), d=Math.abs(x-F.p.x); if (Math.abs(x-was)<34 || d<62 || d>158) continue; e.pool=x; e.x=x; return true; }
  return false;
}
function hide(e, F) {
  e.x=e.pool; e.y=e.sy; e.vx=e.vy=0; e.onLand=0;
  e.box=HIDE; e.harmless=e.untargetable=e.hang=true;
  F.releaseToken(e); go(e,F,'under');
}
function splash(e, F, x = e.x) { show(e, F, 'splash', x, e.sy); F.sfx('step'); }
// Surface in the authored gaps. Never ambush the same landing from both sides.
function surface(e,F,range) {
  if (e.cd>0 || F.p.dead || Math.abs(F.dx(e))>range || !F.seen(e,-16)) return false;
  if (F.G.enemies.some(q=>q!==e && q.fam===e.fam && !q.dead && !q.dying &&
      q.state!=='under' && Math.abs(q.x-e.x)<256 && F.seen(q))) return false;
  e.untargetable=false; e.box=null;
  F.face(e); return true;
}

// ---- the ones that stay in the river: up, a shot or two, and down again
function riverThink(e, F, shoot, o) {
  e.y = e.sy; e.vx = e.vy = 0;
  if (e.state === 'under') { if (e.cd<=0 && Math.abs(F.dx(e))<58 && shift(e,F)) { e.cd=8; return; }   // he stands over it: it goes along under the water and comes up beside him
    if (surface(e,F,o.range)) { go(e, F, 'rise'); splash(e, F); } return; }
  if (e.state === 'rise') { if (F.done(e)) { go(e, F, 'idle'); e.cd = F.pressed(e) ? 2 : o.aim; e.shots = 0; e.many = F.irnd(...o.many); } return; }
  if (e.state === 'sink') { if (F.done(e)) { hide(e, F); shift(e, F); e.cd = F.irnd(o.cd0, o.cd1); } return; }
  if (e.state === 'attack') { if (once(e, F) >= 0 && F.seen(e) && !F.p.dead) shoot(e, F); if (F.done(e)) { go(e, F, 'idle'); e.shots++; e.cd = e.shots < e.many ? F.irnd(10, 24) : 40; } return; }
  F.face(e);
  if (e.hp < (e.dived ?? e.hpMax) - e.hpMax*0.3) { e.dived=e.hp; go(e, F, 'sink'); splash(e, F); return; }   // struck, it does not wait for the next
  if (e.cd <= 0) { if (e.shots >= e.many || Math.abs(F.dx(e))>o.range || F.p.dead) { go(e, F, 'sink'); splash(e, F); return; } go(e, F, 'attack'); }
}
const river = (o) => ({
  areas: ['woods'], spawn: 'place', fly: true, touch: 0, weak: ['storm', 'slash'], resist: ['fire', 'ice'], first: 'under', ...o,
  init(e, F) { if (home(e, F)) { hide(e, F); e.cd = F.irnd(20, 60); e.shots = 0; } },
  die(e, F) { e.ground = true; splash(e, F); return 'death'; },
});

const fam = family('merfolk', 'The River Folk', {
  nix: river({
    name: 'River Nix', hp: 18, atk: 8, def: 0, xp: 10, gold: [1, 5], w: 8, h: 26,
    shots: { glob: { n: 3, dur: 4 }, splash: { n: 5, dur: 4 } },
    // a gob of river in an arc, at where he stands; the next one flatter and quicker, so that one is stepped away from and the other jumped
    think: (e, F) => riverThink(e, F, (q, FF) => { const [x, y] = from(q, FF), vx = q.face * (q.shots % 2 ? 3.7 : 2.4); missile(q, FF, 'glob', { x, y, vx, vy: lob(FF.p.x - x, FF.p.y - 20 - y, vx, 0.12), g: 0.12, r: 4, parry: true }); FF.sfx('jump'); },
      { range: 176, aim: 20, cd0: 30, cd1: 60, many: [2, 3] }),
  }),
  weirwarden: river({
    name: 'Weir Warden', hp: 34, atk: 12, def: 1, xp: 18, gold: [3, 8], w: 10, h: 40, rare: 0.4,
    shots: { spear: { n: 1, angles: true }, splash: { n: 5, dur: 4 } },
    // the leister thrown high and hard: it sticks where it lands for a moment. The last of them goes up over the trees and comes
    // down on a marked place, the one he is running to
    think: (e, F) => riverThink(e, F, (q, FF) => { const [x, y] = from(q, FF), vx = q.face * 3.6; if (q.many > 1 && q.shots === q.many - 1) { const T = 58, tx = FF.clamp(FF.p.x + (FF.p.vx || 0) * 30, FF.p.x - 70, FF.p.x + 70), f = FF.floorAt(tx, FF.p.y - 40, FF.p.y + 60) ?? FF.p.y; FF.rune(tx, f, T, { w: 26 }); missile(q, FF, 'spear', { x, y, r: 5, stick: 40, parry: true, g: 0.17, vx: (tx - x) / T, vy: (f - 4 - y) / T - 0.085 * T }); FF.sfx('swingHeavy'); return; } missile(q, FF, 'spear', { x, y, vx, vy: lob(FF.p.x - x, FF.p.y - 26 - y, vx, 0.09), g: 0.09, r: 5, stick: 40, parry: true }); FF.sfx('swingHeavy'); },
      { range: 210, aim: 24, cd0: 40, cd1: 70, many: [2, 3] }),
  }),
  grindylow: {
    name: 'Grindylow', areas: ['woods'], spawn: 'place', hp: 18, atk: 8, def: 0, xp: 12, gold: [1, 5], w: 11, h: 32, touch: 0, weak: ['storm', 'slash'], resist: ['ice'], first: 'under', reel: 6,
    shots: { splash: { n: 5, dur: 4 } },
    init(e, F) { if (home(e, F)) { e.hang = true; hide(e, F); e.cd = F.irnd(20, 60); } },
    think(e, F) {
      const s = e.state;
      if (s === 'under') {
        if (surface(e,F,126)) {
          go(e,F,'lurk'); e.box=[e.x-8,e.sy-11,16,11]; e.aim=F.p.x;
          splash(e,F);
        }
        return;
      }
      // the eyes come up (the tell), then the leap at where he is
      if (s === 'lurk') {
        if (since(e) >= 45) {
          e.box=null; e.harmless=e.hang=false; splash(e,F);
          F.jump(e,5.2,e.face*F.clamp(Math.abs(e.aim-e.x)/35,1,2.7));
          go(e,F,'air'); F.sfx('jump');
        }
        return;
      }
      // A hit can interrupt either the warning or the jump.
      if (e.hang || (e.vy >= 0 && wetAt(F,e.x,e.y-2))) {
        splash(e,F); hide(e,F); e.cd=150; return;
      }
      if (s === 'air' || s === 'home') {
        if (s === 'air' && e.vy>0) blow(e,F);
        if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); F.sfx('land'); e.onLand = e.t; e.nextTech=e.t+70; } return;
      }
      if (s === 'land') { if (F.done(e)) { go(e, F, 'idle'); e.cd = 20; } return; }
      if (s === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('swing'); if (F.done(e)) { go(e, F, 'idle'); e.cd = 40; } return; }
      // ashore a while, then it springs back for the water
      if (e.ground && !e.onLand) e.onLand=e.t;
      if ((e.onLand && e.t - e.onLand > 140) || Math.abs(F.dx(e)) > 154 || F.p.dead) {
        e.face = Math.sign(e.pool-e.x) || e.face;
        if (e.ground) { F.jump(e,4.6,F.clamp((e.pool-e.x)/39,-3.2,3.2)); go(e,F,'home','air'); } return;
      }
      if (e.cd <= 0 && near(e, F, 32, 26)) { F.face(e); return go(e, F, 'attack'); }
      if (toward(e, F, 1.4, 22)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle');
    },
    die(e, F) { if (e.hang) { e.ground = true; splash(e, F); } return 'death'; },
  },
});
// under the water there is nothing to see
fam.draw = (ctx, e, sx, sy, F) => { if (e.state === 'under') return; F.drawAnim(ctx, e, sx, sy); };
export default fam;
