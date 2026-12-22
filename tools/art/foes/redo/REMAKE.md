# Remaking a kind of an old family from scratch

For a kind that lives in one of the old shared families (casters, magi, beasts, insects, slimes ...). The kit is the
Procession's (read `tools/art/foes/procession/redo/HANDBOOK.md` for space, angles, the stage, the forge, cloth, flames
and the F helpers: everything there about painting applies). What differs is below: you own the kind's WHOLE clip
list and its WHOLE controller.

## Your two files per kind (family FF, kind KK)

### `tools/art/foes/redo/FF/KK.mjs`: the painter
```js
import { clip, stage, joint, sculpt, drape, smear, arc, lathe, angOf, ikp, add, dir, at, mix, dim, key, grid, R, INK, PAL } from '../_kit.mjs';
const K = { w: 8, h: 52 };                     // the kind's half-width and height (its numbers in src/foes/FF.js)
function paint(st, f, pose) { ...; return st.done({ body: [x, y, w, h], anch: { cape: [x, y] }, fl: [[x, y]] }); }
export function bakeKind() {
  return { clips: {
      idle: clip(K, 'idle', 8, 7, (st, f) => paint(st, f, ...), { loop: true }),
      walk: clip(K, 'walk', 8, 5, ..., { loop: true }),
      cast: clip(K, 'cast', 12, [3,3,4,8,8,3,3,3,3,4,4,4], ..., { live: [6, 7], ev: { 6: 'bolt' } }),
      hurt: clip(K, 'hurt', 4, 4, ...), death: clip(K, 'death', 10, [4,4,4,4,5,5,5,6,7,17], ...), ...
    }, shots: { bolt: [frame, frame, frame] } };   // a missile frame: { img, ox, oy } (origin at its middle)
}
```
- `clip(K, name, n, dur, paintKey, { loop, live: [keys], ev: { key: 'name' } })` (see `_kit.mjs`): `f` is
  `{ name, j, n, t, a, live }`. It returns frames, `dur`, `body` (a box per key), `hit` (the bounds of your `st.hit()`
  slices on live keys), `pt` (the muzzle on live and event keys), `ev`, `cl` (cloth hoists), `fl` (wicks).
- Frames are baked as `rd_KK_<clip>_<i>`, missiles as `rd_KK_s_<name>_<i>`: your controller names them so.
- YOU choose the clips and their timing. Many more keys than the old art had (it had 4 to 6 a clip): 8 for idle and
  walk, 12 to 14 for a spell with a held wind-up of at least 18 ticks before it lets go, 10 for the death.
- A walker's planted foot goes back as many px a key as its controller moves it a key (no skating).

### `src/foes/redo/KK.js`: the controller (a pure module: imports nothing; replace the stub)
```js
export default {
  kind: 'KK',
  stats: { },                                   // only what you must change (leave hp, atk, def, xp alone)
  cloth: [ ... ], flame: { wicks: 'fl', ... },
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = 40; },
  think(e, F) { /* every tick it is awake: choose, move, cast; see the old family's module for how this kind fought */ },
  hit(e, dmg, a, F) { /* return false: the blow is turned */ },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); return true; },
  dieThink(e, F) { if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
```
- The kind keeps its old numbers and rooms; it becomes a family of its own on a pack of its own, `foe_rd_KK` (`e.atlas`): the old family's missile frames are NOT in it, so paint your own `shots`.
- Driving clips: `F.anim(e, name, restart)`, `F.frame(e)`, `F.done(e)`, `F.an(e)` (the clip: `hit`, `pt`, `ev`, `body`).
  Before a blow or a spell: `if (!F.engage(e, 'cast')) return;` (the attack token: at most two melee and two ranged
  foes strike at once), and `F.releaseToken(e)` when it ends. `F.telegraph(e, 'glint' | 'heavy', ticks, { tip })` on
  the held wind-up. A blow: `F.strike(e, an.hit[i])` once per swing. A missile: `F.shoot(e, { x, y, vx, vy, g, r,
  life, parry, home, bounce, stick, frames: ['rd_KK_s_bolt_0', ...], dur, think(s), onEnd(s) })`; `F.leadAim(x, y,
  speed, lead, up)`. Ground marks `F.rune(x, y, ticks, { w })`. Moving: `F.face(e)`, `F.walk(e, px)` (true if it moved),
  `F.step(e, dx)`, `F.dx(e)`, `F.dy(e)`, `F.aware(e)` (does it know he is there), `F.seen(e)`. A flier (`fly: true` in
  its stats): `F.fly(e, tx, ty, accel, max)`. Set `e.box = [x, y, w, h]` (room px) from the clip's `body` if the pose
  moves the trunk.
- What it sheds when it is cut and killed is its old family's fluid; `stats: { fluid: 'void' }` names another (`blood`,
  `oath`, `soul`, `sap`, `bile`, `ichor`, `molten`, `frost`, `silver`, `void` ...: `fluids` in `src/blood.js`): an empty cloak
  should not burst in red.
- The Ward-weaver's ward on a foe (`e.ward`, `e.wardN`) is run down and applied for every remade kind by
  `src/foes/index.js`: do NOT handle `ward` / `wardN` in your own `think` or `hit`.
- Keep what made the kind itself in the old module (its spells, its ranges, its cadence); repaint its missiles; add
  ONE new signature attack and ONE defensive pattern (a ward, a blink, a counter-spell) with a clear tell.

## Look, bake, check, fight
```sh
node tools/art/foes/redo/_look.mjs FF KK shots/look/KK_a.png idle,walk 4        # OLD=1: the art as it is now, to beat
REDO=KK node tools/bake_packs.mjs foe_FF                                        # bakes the family with your kind in it (REDO=KK: fail loudly if yours breaks)
node tools/foe_sheets.mjs shots/sheets/KK e9c2786 KK                            # before/after sheets
export NODE_PATH="C:/Users/agila/AppData/Roaming/npm/node_modules" PORT=8431
node tools/shot.mjs "room=library&x=20&y=20" shots/look/KK_game "wait:20 spawn:KK@110 wait:60 shot wait:80 shot wait:80 shot"   # must print: no console errors
```
Another painter shares the family's pack: if the bake warns that a kind other than yours "did not bake", ignore it.
