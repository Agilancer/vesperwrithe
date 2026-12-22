# The painter's handbook (repainting a foe on the redo stage)

Everything a painter needs to know about the kit, in one place: read this INSTEAD of the kit's sources. Open a source
file only for a detail this page does not settle. The worked example is `p01.mjs` + `src/foes/procession_arts/p01.js`
(the Coffin Stag); copy its shape.

## Space and angles
- The foe faces RIGHT (+x). Soles on y = 0; y is NEGATIVE upward. World points are `[x, y]`.
- Rig angles (degrees): 0 = down, 90 = forward, 180 = up. `dir(deg)` -> unit vector; `angOf(a, b)` -> angle a to b;
  `add(p, v, k)`, `sub`, `mix(a, b, t)`, `at(p, dx, dy)`.
- `ikp(root, target, l1, l2, bend)` -> `{ mid, end }`: two-bone IK. bend +1: elbows back / down; -1: knees forward.
- Canvas 320 x 224, origin (140, 208): keep every key inside x -138..178, y -206..0. Nothing below y = 0.
- Light: one key light from the upper LEFT-FRONT. Outline ink `#140d1f` (the stage adds the outer outline and a moon rim).

## The stage (`_stage.mjs`)
```js
import { stage, joint, sculpt, trim, rivets, engrave, crack, drape, chain, blade, guard, grip, pommel, haft, smear, arc,
  lathe, mirrorT, angOf, ikp, add, sub, dir, at, mix, dim, lift, key, grid, Img, R, INK, ON, PAL, hash } from './_stage.mjs';
const st = stage(k, f);                       // per key
st.P(q)                                       // world -> frame pixels (forge calls take FRAME pixels)
st.part((L) => { ... }, { sep: RAMP[0] })     // a part on its own layer over the rest, with a separation line on the shadow side
st.under((L) => { ... })                      // a part laid BEHIND what is drawn
st.limb(L, a, b, w0, w1, RAMP, { belly, at, bevel, base, contrast })   // tapered muscled segment, world points; -> { J, n, mask }
st.form(L, [worldPts], RAMP, { bevel, base, contrast, dome, spec, fn })  // a closed sculpted form
st.stamp(L, gridImg, [pivotX, pivotY], worldPoint, flip)                 // a hand-pixelled grid set down at a point
st.hit(a, b, r)                               // the blow lies along a..b, r px about it (kept on live keys); also sets the muzzle
st.aim(q)                                     // the muzzle / glint point alone
return st.done({ body: [x, y, w, h], anch: { name: [x, y] }, fl: [[x, y]], keep: (c) => isGlow(c), crumbleK });
```
`dim(RAMP, n)` a ramp n steps into shadow (far limbs: use 2); `lift` the other way; `key([[t, v], ...], t)` a keyed track.

## The forge (frame pixels)
- `joint(originPx, angle, snap = 3)` -> J: a rigid part's own frame. `J.at(s, t)` (s along, t across), `J.pts([[s, t], ...])`,
  `J.st(x, y)` back, `J.sub(s, t, da)` a child frame. Draw rigid parts (skull, weapon, plate) in a joint so they do not swim.
- `sculpt(L, polygonPx | mask | fn(mask), RAMP, { bevel 3, base .5, contrast .5, dome, spec, core, fn })` -> mask. The edge
  toward the light is a lit bevel, the far edge a shadow bevel. bevel 2 a plate, 4-6 a limb, 8-14 a great mass.
- On a mask: `trim(L, mask, RAMP, { w, inset })` (gilt edging), `rivets(L, pts, RAMP, mask)`, `engrave(L, pts, RAMP, mask)`,
  `crack(L, p, angle, n, RAMP, mask, { glow })`, `inlay(L, mask, (tmp) => ...)`.
- `lathe([[s, halfWidth], ...])` a profile -> polygon; `mirrorT(pts)`.
- `drape(L, topPts, hemPts, RAMP, { folds, depth, rag, lining, trim, trimW, phase })`: painted cloth in S folds.
- `chain(L, a, b, RAMP, { sag })`. Weapons in a joint: `blade(L, J, s0, s1, w, RAMP, { fuller })`, `guard`, `grip`, `pommel`,
  `haft(L, J, s0, s1, w, RAMP, { bands })`.
- `smear(L, arc(centre, radius, a0, a1, 12), width, [4 tones], { side, hard: true })`: the hard-edged crescent, on the one or two keys a
  weapon moves too fast to draw. Draw it WHERE THE SLICES ARE.
- `grid(text, palette)` -> Img from rows of characters ('.' empty): hand-pixel heads, hands, skulls, masks, feet (two or
  three tilts each). `Img`: `px, rect, line, poly, ellipse, blit, get, a`.
- Colours: ONLY `PAL.*` ramps (dark -> light arrays): `PAL.FOES_BEASTS`, `FOES_DEAD`, `FOES_ELEMENTS`, `FOES_GARRISON`, `ENV`,
  `HERO`, `ARMS`, `BOSSES_1..4`, `ZOMBIE`, `PHOBOS*`. List a group: `node -e "import('./tools/art/palette.mjs').then(P=>console.log(Object.keys(P.ENV)))"`.

## A key `f` and the clips
`f`: `name, j, a (loop phase), bob, walk, stride, adv, load (0..1, peaks key 4), fire (peaks key 7), live (keys 6-8),
tip (keys 3-4), hurt, dodge, death (0..1), second (the second form), atk`, plus what your own clips set.
- `idle` 8 keys loop; `march` 8 loop (the root goes on `stride` px a key: a planted foot goes BACK `stride` px a key:
  `x = base + stride * [2,1,0,-1,-2,-1.4,.1,1.5][phase]`, lift `[0,0,0,0,0,4,6,3]`); `hurt` 5; `death` 10 (last key held 17
  ticks); `dodge` 8; one 14-key clip per drill move: 0-2 anticipation, 3-4 the HELD tell, 5 release, 6-8 LIVE, 9-13 recovery.
- `export const plan = { classes: { move: 'heavy'|'snap'|'sweep'|'chant' }, distances: { move: px }, stride, clips(make) {
  make('guard', 9, [3,3,4,6,6,6,4,3,3], (j) => ({ guard: [...][j] })); } }`.
- `export function props(atlas, k)`: missiles: `atlas.add('name0', img, { ox, oy })`. Re-add `shot0`, `shot1`, `shot2` to
  replace the old generic missile of the roster's own ranged moves.
- Kinds with a second form (2, 3, 8, 16, 21, 27, 28, 30, 35): every clip also exists with `f.second` (suffix `2`).
- The checker: all pixels opaque palette colours; idle soles within 3 px of the floor (not 3, 4, 8, 29, 31, 32); blow
  slices must overlap the drawn frame; sheet at most 2048 px a side.

## The moves module (`src/foes/procession_arts/pNN.js`): pure, imports nothing
```js
export default { n, drill: ['newmove'], ranged: ['newmove'], range: { newmove: 180 }, impacts: { move: key },
  cloth: [{ at: 'cape', w: [6,6,5,5,4,3], seg: 3, ramp: ['#..' x5 dark->light], alt, bands, fork, fringe, hem, layer: 'back'|'front',
            g: 0.17, drag: 0.88, behind: px, bob: { r, ramp }, when: (e) => bool }],
  flame: { wicks: 'fl', size: 1, rate: 0.5, embers: 0.03, cap: 10 },
  init(e,F,k,X){}, tick(e,F,k,X){ /* return true to skip the controller */ }, pick(e,F,k,aim,adx,dy,X){ return aim },
  cast(e,F,k,key,aim,x,y,X){ return true }, hit(e,dmg,a,F,X){ return false /* the blow is turned */ },
  landed(e,F,k,X){}, under(ctx,e,x,y,F){}, over(ctx,e,x,y,F){}, die(e,F,k,X){} };
```
- `X.shoot(e,F,x,y,vx,vy,{ frames, r, g, life, parry, home, bounce, stick, dur, pierce, think(s), onEnd(s) })`,
  `X.act(e,F,'clip')` (start a clip of your own), `X.add(e,F,kind,x)`, `X.change(e,F,bool)`, `X.canMove(e,F,dx)`.
- `F`: `p` (the hero: x, y, vx, vy, face, atk, onGround, dead), `dx(e)`, `dy(e)`, `frame(e)`, `done(e)`, `st(e)`, `strike(e, box)`,
  `hurt(dmg, fromX)`, `telegraph(e, 'glint'|'heavy', ticks, o)`, `rune(x, y, ticks, { w })`, `leadAim(x, y, speed, lead, up)`,
  `afterimage(e)`, `spawnFx('dust', x, y)`, `debris(x, y, n, bits)`, `shake(n)`, `sfx(name)`, `floorAt(x, y0, y1)`, `wallAt`,
  `solid(x, y)`, `number(x, y, text, colour)`, `G.tick`. `F.trail` does nothing for these foes: use `afterimage` from `tick`.
- Start things from `tick` only while `e.action === 'idle' || e.action === 'march'`. A guard: a clip of your own, a
  cooldown, `hit` returning false on its held keys for blows from the front, then a punish window.
- Sounds: swing, swingHeavy, thud, slam, clang, clank, grind, knock, creak, hiss, squeal, toll, glint, tell, cast, shot,
  coin, groan, rise, chainrun, deny.

## Look, bake, check, fight (NN = your number)
```sh
node tools/art/foes/procession/_look.mjs NN shots/look/pNN_a.png idle,march 4     # BOXES=1 for boxes; OLD=1 for the old art
node tools/bake_packs.mjs foe_procession_NN && node tools/check_procession.mjs NN
node tools/foe_sheets.mjs shots/sheets/pNN e9c2786 procession_NN                  # before/after sheets
export NODE_PATH="C:/Users/agila/AppData/Roaming/npm/node_modules" PORT=8431
node tools/shot.mjs "room=<room>&x=<tile>&y=<tile>" shots/look/pNN_game "wait:30 shot wait:60 shot"   # must print: no console errors
```
Render two or three clips at a time and crop; a sheet wider than about 2400 px is shrunk when viewed.
