// Openings: the lean fight pass shared by the city lords. A lord wrapped by `lean(boss, o)` is only hurt in full by a blow of
// Straker's own (`his`: swung, thrown, shot or cast) while he is OPEN: for 60 ticks (48 after half life) after one of his attack moves ends, and
// while he reels. A gold ring come apart (`openMark`) over his head shows the window (and `e.openT` > 0 is the same cue for a bot). Any other blow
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

// THE OPEN RING: "strike now", and nothing else in the game is that shape (the owner's, 29 December 2026: it had been the same four-pointed star that says a blow is coming).
// A gold ring come apart in two halves, with a light between them. The halves stand wide while there is time, draw in as it goes, and are shut on nothing when it is gone.
//   k: how much of the time is left, 1 to 0; none (a thing to be struck, with no clock of its own): it breathes. x, y: its middle, on the screen
const HALF = ['....oooo', '..ooabbo', '.oaabbbo', '.oabbooo', 'oabbo...', 'oabbo...', 'oabo....', 'obbo....', 'obbo....', 'obcco...', 'obcco...', '.obccooo', '.occcbco', '..ooccco', '....oooo'], HALF_S = ['..ooo', '.oabo', 'oabo.', 'oboo.', 'obo..', 'oboo.', 'obco.', '.occo', '..ooo'];
const RING = { o: '#140d1f', a: '#fff3a8', b: '#ffc23c', c: '#d08a28' }, runsOf = (G) => { const L = []; for (const [j, row] of G.entries()) for (let i = 0; i < row.length;) { let n = 1; while (row[i + n] === row[i]) n++; if (row[i] !== '.') L.push([row[i], i, j - (G.length >> 1), n]); i += n; } return { L, w: G[0].length }; }, BIG = runsOf(HALF), SMALL = runsOf(HALF_S);
export function openMark(ctx, x, y, tick, k, small = false) {   // small: over a foe of his own size
  x = Math.round(x); y = Math.round(y); const beat = (tick >> 3) & 3, d = k === undefined ? [2, 3, 4, 3][beat] : k > 0.6 ? 4 : k > 0.35 ? 3 : k > 0.15 ? 1 : 0, { L, w } = small ? SMALL : BIG; let was = '';
  for (const [c, i, j, n] of L) { if (c !== was) ctx.fillStyle = RING[was = c]; ctx.fillRect(x - d - w + i, y + j, n, 1); ctx.fillRect(x + d + w - i - n, y + j, n, 1); }
  if (d > 0) { const r = !small && beat & 1 ? 2 : 1; ctx.fillStyle = RING.o; ctx.fillRect(x - r - 1, y - r, 2 * r + 2, 2 * r); ctx.fillRect(x - r, y - r - 1, 2 * r, 2 * r + 2); ctx.fillStyle = beat & 1 ? RING.a : '#ffffff'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
}
// over his head, but never where it cannot be seen: a lord taller than the view, or with his head behind the name and the life at the top of the screen, wears it as high on him as shows
const seen = (G, x, y, mx = x) => { const v = G.view; if (!v || !G.ww) return [x, y]; const top = Math.ceil((60 + v.safe.t - v.wy) / v.k) + 11; return [Math.max(20, Math.min(G.ww - 20, y < top - 14 ? mx : x)), Math.max(top, y)]; };   // (one whose head is out of sight over the top wears it on his breast: mx)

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
    if (his(a) && (e.turnedN = (e.turnedN || 0) + 1) > 2 && F.teach && !F.G.msg && !F.G.scen) F.teach('open', 'THE HIDE TURNS IT. WHEN A GOLD RING STANDS OPEN OVER HIM, STRIKE.');   // (told once a journey, to one who is beating on a shut door)
    if (!a.quiet) { F.number(e.x, (e.box ? e.box[1] : e.y - 100) - 8, dmg, '#8f98b5'); F.sfx('step'); }   // (a lord whose art is still loading has no box yet)
    return false;
  };
  B.draw = function (ctx, e, sx, sy, F) {   // (sx, sy: where his feet stand on the screen)
    draw.call(this, ctx, e, sx, sy, F);
    if (e.hugTell > 0 && !e.dying) {   // the ring at the burst's radius, closing in over the tell
      const r = (e.box ? e.box[2] / 2 : 30) + 46, k = e.hugTell / 24, x = Math.round(sx), y = Math.round(sy - 4), q = Math.round(r * (1 + k * 0.4));
      ctx.fillStyle = (e.hugTell >> 2) & 1 ? '#d2433a' : '#a81d2b'; for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; ctx.fillRect(Math.round(x + Math.cos(t) * q) - 1, Math.round(y + Math.sin(t) * q * 0.35) - 1, 3, 3); }
    }
    if (e.openT > 0 && !e.dying) {   // the open ring over his head
      const at = o.glint && o.glint(e, F); openMark(ctx, ...seen(F.G, at ? at[0] - e.x + sx : sx, (at ? at[1] : (e.box ? e.box[1] : e.y - 100) - 10) - e.y + sy, sx), F.G.tick, e.openT / OPEN);
    }
  };
  return B;
}
