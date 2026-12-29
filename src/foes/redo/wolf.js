// The Grey Wolf (the Pack), remade: painted by tools/art/foes/redo/wolves/wolf.mjs on the werewolves' engine. It keeps what it was: a wolf
// never comes alone; the first to see him howls and the pack fans out round him, each to its own ring on its own side.
// Its turns: one goes in to bite and springs back off him; or, two together, one feints at his face while the other
// sprints past him (over him, close to) and bites him in the back. It adds:
//   hem  one goes down flat with its haunches in the air, wriggles, and darts low at the hem of his coat. If it has it, it digs in
//        its feet and hauls him back in three heaves, 24 px at the most, toward itself and the mates behind it. A jump in the tell clears it;
//        a blow at the wolf, a jump, a dash or two steps away from it frees him. While it has him none of the pack goes in, and it
//        lets go if another foe is about to strike him, at a wall, and at any edge
//   shy  a light blow at the face of a wolf on its ring finds air: it springs back a length, lands low with its hackles up, and glares a
//        held beat. Not again for five seconds, never with a wall or an edge behind it, and never while it is going in: strike it on its
//        rush, in its bite, from behind, or a second time. A heavy or a crushing blow, one that pierces, and fire always land
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js); src/coat.js only says what colours his coat is.
import { boxes, falling, through } from './_lycans.js';
import { coatLookOf, rampOf } from '../../coat.js';
const WALK = 0.8, RUN = 8 / 3, HEM = { from: 54, tugs: 3, px: 2, arm: 43, slack: 14, rest: 260 };
const sgn = Math.sign, go = (e, F, s, anim) => { e.state = s; e.tm = 0; e.fi = -1; e.hd = e.caught = false; e.fk = undefined; if (anim) F.anim(e, anim, true); };
const clip = (e, F, name) => { if (e.anim !== name) { F.anim(e, name, true); e.fi = -1; } };
const level = (e, F, d = 40) => Math.abs(F.p.y - e.y) < d;
const ring = (e, F, anim = 'walk') => { F.releaseToken(e); e.harmless = false; go(e, F, 'circle', anim); };
// a stride at him; a step in his way is jumped
function stride(e, F, v, hop = 3.6) {
  if (F.walk(e, v)) return true;
  if (!e.ground) return false;
  const st = F.st(e), nx = e.x + e.face * (v + st.w + 1);
  if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 36)) { F.jump(e, hop, e.face * Math.max(1.2, v)); return true; }
  return false;
}
// floor under it and no wall, d px along
const room = (e, F, d) => !F.wallAt(e.x + d, e.y, 8, 20) && F.floorAt(e.x + d, e.y - 12, e.y + 12) !== null && e.x + d > 20 && e.x + d < F.G.rw - 20;
// wolves, hounds and werewolves hunt together, whichever family they now stand in
const pack = (o, F) => o.kind === 'wolf' || o.kind === 'hound' || o.fam === 'lycans' || F.st(o).was === 'lycans';
const up = (o) => !o.dead && !o.dying;
function rankOf(e, F, p, side = sgn(e.x - p.x) || 1) {
  const d0 = Math.abs(e.x - p.x); let n = 0, same = 1, other = 0;
  for (const o of F.G.enemies) {
    if (o === e || !up(o) || !o.fam || !pack(o, F) || Math.abs(o.y - p.y) > 60 || Math.abs(o.x - p.x) > 260) continue;
    const d = Math.abs(o.x - p.x); if ((sgn(o.x - p.x) || 1) !== side) { other++; continue; } same++; if (d < d0 || (d === d0 && o.t > e.t)) n++;
  }
  return { n, same, other };
}
// where a flanker comes down on his `side`: 40 to 72 px off him, not on top of another body
function landX(e, F, p, side) {
  for (const d of [48, 56, 40, 64, 72]) { const x = F.clamp(p.x + side * d, 24, F.G.rw - 24); if (!F.G.enemies.some((o) => o !== e && up(o) && Math.abs(o.x - x) < 22 && Math.abs(o.y - p.y) < 40)) return x; }
  return F.clamp(p.x + side * 52, 24, F.G.rw - 24);
}
const crowded = (e, F) => F.G.enemies.some((o) => o !== e && up(o) && o.ground !== false && Math.abs(o.y - e.y) < 20 && Math.abs(o.x - e.x) < 20 && Math.abs(o.x - F.p.x) <= Math.abs(e.x - F.p.x) + 4);
const leadOf = (P) => { for (const w of P.m) if (up(w)) return w; return null; };
const HOLDS = /^(stalk|hem|haul|slip)$/, GOING = /^(rush|flank|bite)$/;
// may this one try for his hem: none of the pack is going in, and no fewer of it stand on this one's side than on the other (it hauls him toward them)
const mayHem = (w, P, F, p) => { if (P.hemT > F.G.tick || !p.onGround || !level(w, F, 8)) return false; let n = 1; for (const o of P.m) if (o !== w && up(o)) { if (/^(rush|flank|feint|bite)$/.test(o.state)) return false; if (Math.abs(o.x - p.x) < 260) n += (o.x - p.x) * (w.x - p.x) > 0 ? 1 : -1; } return n >= 0; };
// whose turn it is: two circling and a token free, a feint from the side he faces and a flanker from the other; else one goes in alone
function turn(P, F, p) {
  P.t = F.irnd(50, 100); if (P.m.some((w) => up(w) && HOLDS.test(w.state))) { P.t = 30; return; }
  if (P.m.some((w) => up(w) && GOING.test(w.state))) { P.t = 16; return; }   // one is on its way in: never two bites on each other's heels
  const free = P.m.filter((w) => up(w) && w.state === 'circle' && !w.mv); if (!free.length) return;
  const score = (w) => Math.abs(w.x - p.x) - (sgn(w.x - p.x) === p.face ? 400 : 0), front = free.slice().sort((a, b) => score(a) - score(b))[0];   // the feint comes at his face if it can
  const cnt = (sd) => F.G.enemies.filter((o) => up(o) && !o.boss && Math.abs(o.y - p.y) < 60 && Math.abs(o.x - p.x) < 180 && (sgn(o.x - p.x) || 1) === sd).length;
  const inner = free.filter((w) => !free.some((o) => o !== w && sgn(o.x - p.x) === sgn(w.x - p.x) && Math.abs(o.x - p.x) < Math.abs(w.x - p.x)));
  const puller = inner.find((w) => mayHem(w, P, F, p)); if (puller && F.rnd(0, 1) < 0.34 && F.claimToken(puller, 1, 240)) { P.hemT = F.G.tick + HEM.rest; P.t += 60; go(puller, F, 'stalk', 'run'); return; }
  const fs = -sgn(front.x - p.x) || -p.face, bside = cnt(fs) <= cnt(-fs) ? fs : -fs;
  const fl = free.find((w) => w !== front && (sgn(w.x - p.x) || 1) === -bside) || free.find((w) => w !== front);
  const bx = landX(fl || front, F, p, bside), clear = bx > 24 && bx < F.G.rw - 24 && F.floorAt(bx, p.y - 30, p.y + 30) !== null;   // room at his back to land in
  if (fl && clear && F.claimToken(fl, 1, 260)) { go(front, F, 'feint', 'run'); go(fl, F, 'flank', 'run'); fl.bside = bside; P.t += 40; return; }
  const pick = inner[F.irnd(0, inner.length - 1)] || free[0]; if (F.claimToken(pick, 1, 180)) go(pick, F, 'rush', 'run'); else P.t = F.irnd(16, 30);
}
// is somebody else about to strike him, or some other foe's turn: then it does not hold him there
const menaced = (e, F) => F.G.enemies.some((o) => o !== e && up(o) && !(e.pack && e.pack.m.includes(o)) && Math.abs(o.x - F.p.x) < 130 && Math.abs(o.y - F.p.y) < 60 && (o.tg || F.hasToken(o)));
// he is seen to be jerked off his balance, and two ticks to find it again; what he does stays his own
const jolt = (p, at) => { if (!p.atk && !p.dead && /^(idle|run|crouch)$/.test(p.state)) { p.anim = 'flinch'; p.at = at; } };
function slip(e, F) { if (e.pack) e.pack.t = Math.max(e.pack.t, 45); go(e, F, 'slip', 'slip'); }

// ---- the fold of his coat between the hem and its teeth: in the tones of the coat that shows on him, its gold edge below. It hangs slack
// while the wolf digs in and is drawn taut on the heave. Drawn with the wolf, so he stands before the end that comes from behind his skirt
const GRIP = [[25, -8], [24, -12], [24, -7]], CLOTH = new Map(), css = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
function cloth(F) {
  const G = F.G, v = G.save, o = v && v.outfit && v.outfit.armour, id = (G.wear && G.wear.armour) || (!v || o === 'own' ? null : o && v.items.includes(o) ? o : v.eq.armour) || 'own';
  if (!CLOTH.has(id)) { const L = id === 'own' ? null : coatLookOf(id), c = L ? L.keyed || rampOf(L.base) : rampOf('HERO.coat'), g = rampOf(L ? L.trim : 'HERO.gold', 5); CLOTH.set(id, [c[4], c[3], c[2], c[1], g[2], g[3]].map(css)); }
  return CLOTH.get(id);
}
function fold(ctx, e, sx, sy, F) {
  const p = F.p, i = Math.min(F.frame(e), 2), f = e.face, taut = i === 1, x0 = Math.round(sx) + f * GRIP[i][0], y0 = Math.round(sy) + GRIP[i][1], n = (Math.round(sx + p.x - e.x) - x0) * f - 1, y1 = Math.round(sy + p.y - e.y) - 12;
  if (n < 3 || n > 34 || (p.inv > 0 && p.inv < 9000 && !p.flash && (F.G.tick >> 1) & 1 && !/^(hurt|flinch|dash)$/.test(p.state))) return;   // (it blinks with him while nothing can touch him)
  const [hi, lit, mid, low, gold, glint] = cloth(F), dot = (x, y, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, 1, h); };
  for (let k = 0; k <= n; k++) {
    const t = k / n, d = 2 + Math.round(t * 1.6), x = f > 0 ? x0 + k : x0 - k - 1, y = Math.round(y0 - 1 + (y1 - y0) * t + (taut ? 0 : Math.sin(t * Math.PI) * 3));
    dot(x, y - 1, d + 4, '#140d1f'); dot(x, y, 1, taut ? hi : lit); dot(x, y + 1, d - 1, (k + (taut ? 0 : 2)) % 5 < 2 ? low : mid); dot(x, y + d, 1, low); dot(x, y + d + 1, 1, k % 4 ? gold : glint);
  }
}

const ST = {
  hurt(e, F) { if (F.done(e)) ring(e, F); },
  // it has not seen him: it stands, and now and then puts its nose to the ground
  idle(e, F, p, ad) {
    const P = e.pack; F.face(e); if (e.anim !== 'scent') clip(e, F, 'idle');
    if (P.howled || (ad < 280 && F.seen(e, 0))) { if (!P.howled) { P.howled = true; go(e, F, 'howl', 'howl'); F.sfx('forestHowl'); } else ring(e, F); return; }
    if (e.anim === 'scent') { if (F.done(e)) { clip(e, F, 'idle'); e.tm = 0; } } else if (e.tm > (e.lull ??= F.irnd(150, 330))) { e.lull = undefined; clip(e, F, 'scent'); }
  },
  howl(e, F) { if (F.done(e)) ring(e, F); },
  // its ring: the nearer it stands among the pack on its side, the tighter (62 px, 98, then 32 more a rank); it prowls to and fro across it,
  // treading backward with its eyes on him when it only gives a little ground
  circle(e, F, p, ad) {
    if (crowded(e, F)) e.wide = F.G.tick + 40;
    const k = rankOf(e, F, p, e.side), r = 62 + 36 * Math.min(k.n, 1) + 32 * Math.max(0, k.n - 1) + (e.jit ??= F.irnd(0, 8)) + (e.wide > F.G.tick ? 18 : 0), sway = Math.sin((e.t + (e.ph ??= F.irnd(0, 99))) * 0.05) * 8;
    if (k.same - k.other >= 2 && k.n === 0 && ad < 120 && F.vault(e, p.x - e.side * r)) { e.side = -e.side; return; }   // the side is crowded: over him to the other
    const at = sgn(e.x - p.x) || e.side;
    if (at !== e.side && ad < 110) { if (!(e.ground && ad > 30 && F.vault(e, F.clamp(p.x + e.side * r, 24, F.G.rw - 24)))) e.side = at; return; }
    const tx = F.clamp(p.x + e.side * (r + sway), 24, F.G.rw - 24), d = tx - e.x, far = Math.abs(d);
    if (Math.abs(tx - p.x) < r - 24) { e.side = -e.side; return; }   // no room on this side: the other
    if (far > (e.pacing ? 2 : 7)) {
      e.pacing = true; const s = sgn(d), away = s !== sgn(p.x - e.x);
      if (away && far < 34 && ad < 150) { F.face(e); clip(e, F, 'walk'); if (!F.nudge(e, s * WALK)) { clip(e, F, 'idle'); if (ad < r - 30) e.side = -e.side; } return; }
      e.face = s; const run = far > (e.anim === 'run' ? 34 : 70); clip(e, F, run ? 'run' : 'walk'); if (F.navStep(e, s * (run ? RUN : WALK)) && !e.mv) { e.side = -e.side; clip(e, F, 'idle'); }
    } else { e.pacing = false; F.face(e); clip(e, F, 'idle'); }
  },
  rush(e, F, p, ad) {
    e.face = sgn(p.x - e.x) || e.face; clip(e, F, 'run'); e.stop = stride(e, F, RUN * (e.rally > F.G.tick ? 1.2 : 1)) ? 0 : (e.stop || 0) + 1;
    if (ad < 44 && level(e, F)) go(e, F, 'bite', 'attack'); else if (e.tm > 150 || e.stop > 8) { e.stop = 0; if (e.pack) e.pack.t = Math.min(e.pack.t, 20); ring(e, F); }   // (a mate in its way: another goes)
  },
  // in at his face, a snap at the air short of him, and a hop back out
  feint(e, F, p, ad) {
    if (e.fk === undefined) { e.face = sgn(p.x - e.x) || e.face; clip(e, F, 'run'); stride(e, F, RUN); if ((ad < 62 && level(e, F)) || e.tm > 110) { e.fk = 0; F.anim(e, 'feint', true); e.fi = -1; F.sfx('groan'); } return; }
    if (F.done(e) || (F.frame(e) >= 2 && ++e.fk >= 9)) { e.side = sgn(e.x - p.x) || e.side; F.face(e); ring(e, F); if (!F.hopBack(e, 1.1)) clip(e, F, 'walk'); }
  },
  // the sprint past him: along the floor, over him when it is close, then round on his back
  flank(e, F, p, ad) {
    if (sgn(e.x - p.x) !== e.bside || ad < 24) {
      e.face = sgn(p.x - e.x) || e.face; clip(e, F, 'run');
      if (F.navStep(e, e.face * RUN * 1.15)) { if (!e.mv) ring(e, F); return; }   // the way is shut: back to its ring
      if (e.mv) { e.mv.after = (q) => { q.state = 'flank'; }; return; }
      if (ad < 64 && e.ground && F.vault(e, landX(e, F, p, e.bside))) { e.mv.after = (q) => { q.state = 'flank'; F.face(q); q.tm = 200; }; return; }
      if (ad < 36 && level(e, F)) { go(e, F, 'bite', 'attack'); return; }
      if (e.tm > 160) ring(e, F); return;
    }
    if (e.tm < 200) e.tm = 200; F.face(e);
    if (ad < 48 && level(e, F)) go(e, F, 'bite', 'attack'); else { clip(e, F, 'run'); stride(e, F, RUN); if (e.tm > 290) ring(e, F); }
  },
  // the lunge is the one stretched key; the shut jaws stand where they landed; then it springs back off him
  bite(e, F, p, ad, i, key, an) {
    if (key && i === 1) F.telegraph(e, 'glint', 21, { hold: false, tip: [28, -18] });
    if (i === 3) F.walk(e, 5); else if (i === 5) F.nudge(e, -e.face * 4.4);
    if (an.hit[i] && !e.hd && F.strike(e, an.hit[i], F.st(e).atk)) e.hd = true;
    if (F.done(e)) { e.side = sgn(e.x - p.x) || e.side; F.face(e); ring(e, F); if (ad < 30) F.hopBack(e); }
  },
  // in at a run to a stride short of him, for the snatch
  stalk(e, F, p, ad) {
    e.face = sgn(p.x - e.x) || e.face; clip(e, F, 'run');
    if (ad < HEM.from && level(e, F, 14) && e.ground) { go(e, F, 'hem', 'hem'); F.sfx('groan'); return; }
    if (!stride(e, F, RUN) || e.tm > 130) ring(e, F);
  },
  hem(e, F, p, ad, i, key, an) {
    if (key && i === 1) F.telegraph(e, 'glint', 22, { hold: false, tip: [30, -13] });
    if (i === 4 && !(e.caught && ad <= HEM.arm)) F.walk(e, 5);
    if (an.hit[i] && !e.hd && F.strike(e, an.hit[i], Math.ceil(F.st(e).atk * 0.5))) { e.hd = true; e.caught = p.state === 'flinch' && p.onGround && !p.dead; }
    if (e.caught) { if (p.state === 'flinch') p.vx = 0; if (ad <= HEM.arm || i > 4) { e.caught = false; go(e, F, 'haul', 'haul'); e.tug = 0; e.grip = 11; return; } }
    if (F.done(e)) { e.side = sgn(e.x - p.x) || e.side; ring(e, F); if (ad < 30) F.hopBack(e); }
  },
  // the hem in its teeth: a held beat, then three heaves. Neither of them is ever moved into a wall or past an edge
  haul(e, F, p, ad, i) {
    const s = -e.face, free = () => p.dead || !p.onGround || p.state === 'dash' || (p.x - e.x) * e.face < 8 || ad > HEM.arm + HEM.slack || !level(e, F, 10) || menaced(e, F);
    if (free()) { slip(e, F); return; }
    if (e.grip > 0) { e.grip--; if (p.state === 'flinch') p.vx = 0; e.at = 0; e.fi = 0; if (ad < HEM.arm && !F.nudge(e, s * Math.min(1.6, HEM.arm - ad))) slip(e, F); return; }
    if (i === 1) { if (e.fk !== 1) { e.fk = 1; e.tug++; F.sfx('step'); }
      jolt(p, 4); e.jerk = 2;
      const nx = p.x + s * HEM.px, f = F.floorAt(nx + s * 8, p.y - 6, p.y + 6);
      if (f === null || F.wallAt(nx + s * 2, p.y, 6, 40) || F.floorAt(e.x + s * 10, e.y - 6, e.y + 6) === null || !room(e, F, s * 14) || !F.nudge(e, s * HEM.px)) { slip(e, F); return; } p.x = nx; }
    else { e.fk = 0; if (e.tug >= HEM.tugs) slip(e, F); }
  },
  slip(e, F, p, ad, i) { if (i === 0 && ad < 44) F.nudge(e, -e.face * 2.4); if (F.done(e)) { e.side = sgn(e.x - p.x) || e.side; ring(e, F); if (ad < 46) F.hopBack(e, 1.1); } },
  shy(e, F, p, ad, i, key) {
    if (i < 3 && room(e, F, -e.face * 13)) F.nudge(e, -e.face * (i ? 3.6 : 5));
    if (key && i === 3) { F.sfx('groan'); if (F.seen(e, 0)) F.spawnFx('dust', e.x, e.y); }
    if (F.done(e)) { e.side = sgn(e.x - p.x) || e.side; ring(e, F); }
  },
};
export default {
  kind: 'wolf',
  stats: { agile: true },
  init(e, F) {
    boxes(e, F); e.tm = 0; e.cd = F.irnd(30, 80); e.shyCd = 0; e.side = e.side || sgn(e.x - F.p.x) || 1;
    if (!e.pack) { e.pack = { m: [e], t: 80, howled: false }; e.lead = true; for (let i = 0, n = F.irnd(1, 2); i < n; i++) F.spawn('wolf', e.x - e.face * (24 + i * 26), e.y, { lv: e.lv, pack: e.pack, side: i ? e.side : -e.side }); }
    else e.pack.m.push(e);
    go(e, F, 'idle', 'idle');
  },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, P = e.pack, a0 = e.anim, t0 = e.at, i = F.frame(e), key = i !== e.fi; e.fi = i; e.tm++;
    if (e.shyCd > 0) e.shyCd--;
    if (e.state === 'shy') e.turnT = 0; if (e.hush) { const fx = F.G.fx; const j = fx.findIndex((f) => f.name === 'burst' && f.fluid === 'silver' && !e.hush.includes(f) && Math.abs(f.x - e.x) < 16); if (j >= 0) { const m = j > 0 && fx[j - 1].name === 'hit_stab' ? 1 : 0; fx.splice(j - m, 1 + m); } e.hush = null; }   // the blade found air: no flash, and none of the silver sparks of a turned blow (a mate's stay)
    if (P && leadOf(P) === e && --P.t <= 0) turn(P, F, p);
    if (e.anim === a0) (ST[e.state] || ring)(e, F, p, Math.abs(p.x - e.x), i, key, an);
    if (e.jerk > 0 && !(e.state === 'haul' && i === 1)) { if (/^(haul|slip)$/.test(e.state)) { e.jerk--; jolt(p, 8); } else e.jerk = 0; }
    // its feet keep their place: a walk or a run is played by the ground gone over, back as well as forward
    if (e.px !== undefined && !e.mv && e.anim === a0 && e.at === t0 && an.speed) { const d = e.x - e.px, L = an.dur.reduce((a, b) => a + b, 0); if (Math.abs(d) < 20) e.at = (((t0 - 1 + (d * e.face) / an.speed) % L) + L) % L; }
    e.px = e.x;
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;   // a burn does not stop it
    const p = F.p, back = e.face > 0 ? -1 : 1;
    if (e.shyCd <= 0 && !e.mv && e.ground !== false && !(e.reel > 0) && /^(circle|idle)$/.test(e.state) && !through(e, a, F) && !(a && a.echo) && room(e, F, back * 22) && room(e, F, back * 46)) {
      e.shyCd = 300; e.harmless = true; e.hush = F.G.fx.slice(); if (e.pack) e.pack.howled = true; go(e, F, 'shy', 'shy'); F.sfx('dash'); return false;
    }
    if (e.hp - dmg <= 0) return true;
    F.releaseToken(e); e.harmless = false; e.tg = null; if (e.pack) { e.pack.howled = true; if (HOLDS.test(e.state)) e.pack.t = Math.max(e.pack.t, 40); } go(e, F, 'hurt', 'hurt');
    return true;
  },
  die(e, F) { F.releaseToken(e); e.harmless = true; e.tg = null; e.mv = null; e.vx = 0; e.fi = -1; F.anim(e, 'death', true); return true; },
  dieThink(e, F) { const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3 && F.seen(e, 0)) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } } falling(e, F); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); if (e.state === 'haul') fold(ctx, e, sx, sy, F); },
};
