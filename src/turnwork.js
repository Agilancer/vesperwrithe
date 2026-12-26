// What the Inverted Keep is worked with (kinds of src/gins.js; their figures are src/turnlaw.js):
//   glass    { x, y, run }           an hourglass on its stand. Struck, kicked or shot at, it turns over, and whatever is loose in the room falls the way he does. run: the ticks its sand takes, and
//                                    then everything goes back up, and he with it if he is on it; without, it stays as it is till it is struck again
//   loose    { x, y, look, w, y2 }   the castle's furniture, chained to the floor so as not to go through the ceiling: its top is at row y while it floats, and it stands on the floor under it when the
//                                    glass is over. It comes down hard on whoever is there, him too; it trembles first
//   stander  { x, y, len, w, arc }   a lamp that stands on its chain (its foot at row y): it leans the way he stands on it, farther the longer he does, and carries him over. When the glass is over it lies on the floor
// Pictures: the lazy pack `turnwork` (tools/art/packs/turnwork.mjs).
import { G, overlap } from './state.js';
import { TILE } from './rooms.js';
import { ART, draw, need } from './assets.js';
import { sfx } from './audio.js';
import { teach } from './magic.js';
import { hurtPlayer, hbox } from './player.js';
import { foes, smite, foeBox } from './enemies.js';
import { onScreen } from './world.js';
import { spawnFx, debris } from './fx.js';
import { TELL, LIE, fall, lean, headOf } from './turnlaw.js';
const { abs, min, max, round, floor } = Math;
export const TURN = { glass: 1, loose: 1, stander: 1 };
const S = { over: 0, t: 0, run: 0, by: null };
export const turnedOver = () => S.over;
export function clearTurn() { S.over = 0; S.t = 9999; S.run = 0; S.by = null; }
const near = (g) => { const d = g.decks[0]; return d && onScreen((d.x0 + d.x1) / 2, d.y, 80); };

export function stepTurn(g, ridden, p) {
  if (g.k === 'glass') { if (S.by === g) { S.t++; if (S.run) { const left = S.run - S.t; if (left <= 150 && left > 0 && left % 30 === 0) sfx('clank'); if (left <= 0) turnOver(g, 0); } } return; }
  if (g.over !== S.over) { if (!g.go) { g.go = 1; if (near(g)) sfx('chainrun'); } else if (++g.go > TELL + (S.over ? floor(abs(g.x * TILE - (S.at || 0)) / 40) : 0)) { g.over = S.over; g.go = 0; g.v = 0; } } else g.go = 0;
  const loose = g.k === 'loose', key = loose ? 'u' : 'L', to = loose ? (g.over ? g.y2 : g.y) * TILE : g.over ? LIE : g.len * TILE, was = g.v;
  if (fall(g, key, to)) { const d = g.decks[0]; if (near(g)) { sfx(g.over ? 'thud' : 'clank'); if (g.over) { G.shake = max(G.shake, loose ? 4 : 2); const y = g.over ? (loose ? g.fl : g.y) * TILE : d.y; for (let i = 0; i < 3; i++) spawnFx('dust', d.x0 + ((d.x1 - d.x0) * (i + 0.5)) / 3, y, { front: true }); } } if (!g.over) g.dv = -min(2, abs(was) * 0.5); }
  if (!loose) lean(g, ridden ? max(-1, min(1, (p.x - headOf(g)[0]) / (g.w * 5))) : 0);
}
function turnOver(g, over) { S.over = over; S.t = 0; S.by = over ? g : null; S.run = over ? g.run || 0 : 0; S.at = g.x * TILE; g.flip = G.tick; G.shake = max(G.shake, 3); sfx('grind'); sfx('toll'); }
const body = (g) => [g.x * TILE - 6, g.y * TILE - 46, 28, 44];
function strike(g) { if (g.flip !== undefined && G.tick - g.flip < 40) return; G.freeze = max(G.freeze || 0, 3); spawnFx('spark', g.x * TILE + 8, g.y * TILE - 26); turnOver(g, S.over ? 0 : 1); }
export function workTurn(g, p, hb, ab, live) {
  if (g.k === 'glass') {
    const b = body(g); if (ab && g.blade !== p.atk && overlap(ab, b)) { g.blade = p.atk; strike(g); } if (!ab) g.blade = null;
    for (const s of G.shots || []) if (!s.dead && !s.foe && s.turned !== g && overlap([s.x - 5, s.y - 5, 10, 10], b)) { s.turned = g; strike(g); }
    if (g.t % 20 === 0 && !S.over && abs(p.x - g.x * TILE) < 90 && abs(p.y - g.y * TILE) < 60 && !G.msg && !G.scen) teach('glass', 'THIS CASTLE FALLS UP. STRIKE THE GLASS, AND WHAT IS LOOSE FALLS THE WAY YOU DO, UNTIL THE SAND HAS RUN.'); return;
  }
  if (g.v * (g.k === 'loose' ? 1 : -1) < 1.6 || !g.over) return; const d = g.decks[0], h = g.k === 'loose' ? g.h * TILE : 26, b = [d.x0 + 3, d.y, d.x1 - d.x0 - 6, h + 4], x = (d.x0 + d.x1) / 2;   // what is coming down
  if (live && !(p.gin && p.gin.g === g) && p.y > d.y + 14 && overlap(hb, b)) hurtPlayer(0, x, { share: 0.1, heavy: true });
  for (const e of foes()) { if (e.boss || e.ginT > G.tick || !overlap(b, foeBox(e))) continue; e.ginT = G.tick + 50; e.awake = true; smite(e, max(1, round((e.hpMax || e.hp) * (g.k === 'loose' ? 0.55 : 0.3))), x, e.y - 20, { kind: 'gin', cls: 'heavy', heavy: true, soft: true }); }
}
// his boot on the glass (src/player.js, the Heel)
export function heelTurn(p) { for (const g of G.gins || []) if (g.k === 'glass' && overlap([p.x + (p.face > 0 ? -6 : -20), p.y - 16, 26, 20], body(g))) { strike(g); return true; } return false; }

// ---- drawn: the glass as it turns and as its sand runs; the furniture and the lamps, each on its chains (chain: src/gins.js)
const pic = (c, n, x, y, f) => { if (!ART.atlases.turnwork?.frames[n]) { need('turnwork'); return false; } draw(c, 'turnwork', n, round(x), round(y), !!f); return true; };
export function drawTurn(c, g, cx, cy, chain) {
  if (g.k === 'glass') { const x = g.x * TILE + 8 - cx, y = g.y * TILE - cy, k = g.flip === undefined ? 99 : G.tick - g.flip; if (k < 21) { pic(c, 'glass_t' + min(6, floor(k / 3)), x, y); return; } const mine = S.by === g, u = mine && S.run ? S.t / S.run : 1; pic(c, 'glass_' + min(5, floor(u * 6)), x, y); if (mine && u < 1 && g.t & 2) { c.fillStyle = '#dff1ff'; c.fillRect(x - 1, y - 27, 1, 8); } return; }
  const d = g.decks[0]; if (!d) return; const jig = g.go && g.go % 4 < 2 ? 1 : 0, x = round((d.x0 + d.x1) / 2) - cx + jig, y = round(d.y) - cy;
  if (g.k === 'loose') {
    const f = g.fl * TILE - cy, foot = y + g.h * TILE, half = g.w * 8 - 10, slack = f - foot; if (x < -g.w * 8 - 20 || x > G.ww + g.w * 8 + 20) return;
    for (const s of g.w > 3 ? [-1, 1] : [0]) { const X = round((g.x + g.w / 2) * TILE) + s * half - cx; pic(c, 'eye', X, f); if (slack > 6) chain(c, g, X, foot - 4, X, f - 5); else pic(c, 'coil', X + (s || 1) * 9, f); }
    pic(c, 'l_' + g.look, x, y); return;
  }
  const bx = g.x * TILE + 8 - cx, by = g.y * TILE - cy; if (min(x, bx) > G.ww + 60 || max(x, bx) < -60) return; pic(c, 'eye', bx, by); if (g.L > 40) chain(c, g, x, y + 22, bx, by - 5); else pic(c, 'coil', bx + 9, by); const n = floor((G.tick + g.i * 7) / 7) % 3; pic(c, (g.w > 4 ? 'lampw_' : 'lamp_') + n, x, y);
}
