// Openings: the lean fight pass shared by the city lords. A lord wrapped by `lean(boss, o)` is only hurt in full by a blow of
// Straker's own (`his`: swung, thrown, shot or cast) while he is OPEN: for 60 ticks (48 after half life) after one of his attack moves ends, and
// while he reels. A glint over his head shows the window (and `e.openT` > 0 is the same cue for a bot). Any other blow
// (a familiar's, a burn, an echo, a gin's, or any at all while he is shut) is the HIDE: six parts in a hundred, a grey figure, no flash, no
// interruption, and never his last point of life: a pet cannot win the fight for him. A man who has stood out of his reach (a ledge, a wall foot) for about
// four seconds is answered: a rune on his boards, and half a second after it a bolt that comes down there for a tenth of
// his life, every three to four seconds. Nothing reaches a man in the open that way.
//   o: { atk(e): his attack moves are running; reel(e)?: he reels; bite(e)?: what an open blow is multiplied by (1);
//        floor(e)?: the floor's y; hide?: .06; open?: 60;
//        glint?(e): where the glint hangs, a world point (over the top of his box);
//        perch?: 240 ticks; dmg?: .12 of the hero's life }

// `own`: a blow of the blade in his hand (or thrown from it): what a guard, a curtain or a bell asks for. `his`: that, or a shot or a spell of his:
// what an opening asks for, and what may end a lord
export const his = (a) => own(a) || (!!a && !a.quiet && !a.echo && !a.fam && !!(a.projectile || a.spell));
export const own = (a) => !!a && !a.quiet && !a.soft && !a.fam && !a.projectile && !a.echo && a.cls !== 'throw' && a.cls !== 'shoot';
const GLINT = ['#fff3a8', '#ffc23c', '#f47a18'];

// his own blade (`F.atkBox()`, a melee swing, never a throw) meets a box this tick: true once a swing, so a thing in the
// arena he can strike (a weight, a moon, a ladle, a throat) answers one blow and not every tick the blade is in it
export function struck(e, F, box, key = 'k') {
  const ab = F.atkBox(), a = F.p.atk; if (!ab || !a || !own(a) || !F.overlap(ab, box)) return false;
  const m = e.struckBy || (e.struckBy = {}); if (m[key] === a) return false; m[key] = a; return true;
}

// a blow of a set share of his life: the lord's armour is learnt from the first one, so the figure lands as asked
export function blow(e, F, share, fromX) {
  const G = F.G, want = Math.ceil(G.save.hpMax * share), h0 = G.save.hp;
  F.hurt(want + (e.bAdd || 0), fromX); if (G.save.hp < h0) e.bAdd = Math.max(0, (e.bAdd || 0) + want - (h0 - G.save.hp));
}

export function lean(B, o) {
  const HIDE = o.hide ?? 0.06, OPEN = o.open ?? 60, PERCH = o.perch ?? 240, DMG = o.dmg ?? 0.12, HUG = o.hug ?? 0.14, HUGN = o.hugN ?? 90;
  const think = B.think, hit = B.hit, draw = B.draw;
  B.touch = 0;
  B.think = function (e, F) {
    think.call(this, e, F);
    if (e.dying || e.dead || e.harmless) { e.openT = 0; e.bolt = null; return; }
    const G = F.G, p = F.p; if (!G.save || !p) return; const atk = !!o.atk(e), reel = !!(o.reel && o.reel(e));
    if (atk) e.openT = 0; else if (e.wasAtk || reel) e.openT = e.hp < e.hpMax / 2 ? Math.round(OPEN * 0.8) : OPEN; else if (e.openT > 0) e.openT--;
    e.wasAtk = atk;
    // the perch answer
    const fl = o.floor ? o.floor(e) : (e.fl ?? e.fy ?? e.floor ?? e.y), hp = G.save.hp;
    const away = p.onGround && !p.dead && (p.y < fl - 30 || ((p.x < 100 || p.x > G.rw - 100) && Math.abs(p.x - e.x) > 110));
    e.calmT = e.hp === e.pLife ? (e.calmT || 0) + 1 : 0; e.pLife = e.hp;   // (nobody has cut him for ten seconds: a man who only stands there is answered too)
    e.perchT = (away || e.calmT > 600) ? (e.perchT || 0) + 1 : 0;
    // the hug answer: a man who stands against him between his moves for 90 ticks (the count runs on mid-move, no tell then, and ends when he steps out) is thrown off
    const hug = (e.box ? e.box[2] / 2 : 30) + 40, near = Math.abs(p.x - e.x) < hug && p.y > e.y - (e.box ? e.box[3] : 100) - 40 && p.y < e.y + 20, shut = !atk && !reel;   // (not mid-move: his windows come close on one another, so they do not stop the count)
    if (!shut) { e.hugTell = 0; if (near) e.hugT = Math.min(120, (e.hugT || 0) + 1); else if (Math.abs(p.x - e.x) > hug + 20) e.hugT = 0; } else if (e.hugTell > 0) { if (--e.hugTell === 0) { e.hugT = 0; F.sfx('slam'); F.shake(4); F.spawnFx('dust', e.x, e.y); if (Math.abs(p.x - e.x) < hug + 16 && p.y > e.y - (e.box ? e.box[3] : 100) - 40 && p.y < e.y + 20) blow(e, F, HUG, e.x); } }
    else if (near) { if (++e.hugT >= HUGN) { e.hugTell = 24; F.telegraph(e, 'heavy', 24, { hold: false }); } } else if (Math.abs(p.x - e.x) > hug + 20) e.hugT = 0;
    if (e.bolt) {
      const b = e.bolt; b.t++;
      if (b.t === 30) { e.bolt = null; F.sfx('slam'); F.spawnFx('dust', b.x, b.y); if (Math.abs(p.x - b.x) < 26 && Math.abs(p.y - b.y) < 44) blow(e, F, DMG, b.x - 20 * (p.x < b.x ? 1 : -1)); }
    } else if (e.perchT >= PERCH) { e.bolt = { x: p.x, y: p.y, t: 0 }; F.rune(p.x, p.y, 30, { w: 28 }); e.perchT = PERCH - F.irnd(150, 190); }
  };
  B.incoming = function (e, raw, a) { return his(a) && e.openT > 0 ? Math.round(raw * (o.bite ? o.bite(e) : 1)) : Math.max(1, Math.round(raw * HIDE)); };
  B.hit = function (e, dmg, a, F) {
    const r = hit && hit.call(this, e, dmg, a, F); if (r === false) return false;
    if (his(a) && e.openT > 0) return true;
    e.flash = 0; e.hp = Math.max(1, e.hp - dmg);
    if (!a.quiet) { F.number(e.x, (e.box ? e.box[1] : e.y - 100) - 8, dmg, '#8f98b5'); F.sfx('step'); }   // (a lord whose art is still loading has no box yet)
    return false;
  };
  B.draw = function (ctx, e, sx, sy, F) {   // (sx, sy: where his feet stand on the screen)
    draw.call(this, ctx, e, sx, sy, F);
    if (e.hugTell > 0 && !e.dying) {   // the ring at the burst's radius, closing in over the tell
      const r = (e.box ? e.box[2] / 2 : 30) + 46, k = e.hugTell / 24, x = Math.round(sx), y = Math.round(sy - 4), q = Math.round(r * (1 + k * 0.4));
      ctx.fillStyle = (e.hugTell >> 2) & 1 ? '#d2433a' : '#a81d2b'; for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; ctx.fillRect(Math.round(x + Math.cos(t) * q) - 1, Math.round(y + Math.sin(t) * q * 0.35) - 1, 3, 3); }
    }
    if (e.openT > 0 && !e.dying) {   // the glint: a small cross of two-pixel blocks over his head, kindled and fading
      const at = o.glint && o.glint(e), x = Math.round(at ? at[0] - e.x + sx : sx), y = Math.round((at ? at[1] : (e.box ? e.box[1] : e.y - 100) - 10) - e.y + sy), k = e.openT > 36 ? 3 : e.openT > 12 ? 2 : 1, c = GLINT[(F.G.tick >> 3) % 3];
      ctx.fillStyle = c; ctx.fillRect(x - 1, y - 2 * k, 2, 4 * k); ctx.fillRect(x - 2 * k, y - 1, 4 * k, 2);
      ctx.fillStyle = GLINT[0]; ctx.fillRect(x - 1, y - 1, 2, 2);
    }
  };
  return B;
}
