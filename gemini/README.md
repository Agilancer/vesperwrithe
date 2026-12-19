# Gemini preview: Bellmourn and the Gallowswood overhaul

A preview of the Bellmourn and Gallowswood overhaul, played at **https://agilancer.github.io/vesperwrithe/gemini/**,
beside the game. The game at the root is untouched.

- `index.html` and `src/` are a full copy of the game's code with the overhaul in it. The save keys are its own
  (`vesperwrithe.gemini.v1*` in `src/state.js`), so a journey here never touches a journey in the game.
- `assets/` holds only the art the overhaul changed or added: `assets/bellmourn/`, `assets/woods/`,
  `assets/bellmourn_set/` and the new `assets/bellmourn/hangers/`. At publish time, `.github/workflows/pages.yml` copies
  the game's `assets/` into `_site/gemini/` and lays these over it.
- `tools/` and `docs/` hold the painters, bakers, checks and catalogues the overhaul changed or added, at their game paths.

**To fold it into the game:**
1. Copy `gemini/src`, `gemini/assets`, `gemini/tools` and `gemini/docs` over the root.
2. Put the save keys in `src/state.js` back to `vesperwrithe.2d.v1*`.
3. Run `node tools/bake.mjs` and the checks below.
4. Delete `gemini/` and its step in the workflow.

Run the checks from a root that has had the overhaul folded in; they import the root's `src/`:

```
node tools/check_woods.mjs     # the Gallowswood is whole: crossable with nothing, every secret behind its relic
node tools/check_castle.mjs    # 433 rooms checked, 0 with a way he cannot reach
node tools/check_phobos.mjs    # 192 rooms of the city checked, 0 with a way he cannot reach
node tools/check_town_palette.mjs
```

## What changed

**Map (phase 1)**
- The whole road runs on map row 1, from Bellmourn's gate through `woods_0`…`woods_end` to `phobos_gate` (-36,1).
- Loops:
  - **Bellmourn**: the rooftop run over the market, the forge yard and the stable roof to the gatehouse parapet, with an
    arms chest on the parapet and a door out onto the Long Road's wall walk.
  - **Undercroft** (`bellmourn_cellar`, under the cathedral): reached by the Grave Dive crack in the porch flags.
    - A founders' gallery holds a mana vessel.
    - A ladder climbs the coal shaft to the coalman's bell. Ringing it opens the coal hatch into the smithy.
  - **Canopy** (`woods_canopy`): from the lookout east over the shrine, dropping onto `woods_8`'s high boughs.
  - **Sluice** (`woods_sluice`): a culvert from Rootfall Hollow's floor (`woods_4`) up the hoist shaft into the mill
    (`woods_5`). Its bolt is drawn from the mill side only.
- **Heartfont at the shrine** (`woods_7`): striking the shrine's bell (`src/bells.js`, a new strikable entity) starts
  THE FOUR WATCHES. Two waves of the hill's dead come; clearing them gives the Iron Band and coin.
- `woods_rest` and the warp room are now one 2x1 sanctuary: the Heartfont in the dell, the Wayring on the knoll.

**Art (phase 2)**
- Painter fixes in `tools/art/bellmourn/*` and `tools/art/woods/*`, re-baked: silhouettes, pantiles, dormers, the
  mill wall, boulder faces, stair rims, the cold wisp, the mill race.
- Hung ledges draw their own chain, rod or rope.
- New Bellmourn set pieces (`tools/art/bellmourn_set.mjs`): forge shed, bell frame, great bell, floor crack, coal hatch,
  coal ladder and bell, west doors.
- Bellmourn's exterior rooms are on the area kit with a three-layer sky. The lodge is kept as painted, and the smithy's
  coordinates stay in step with `src/folk.js`.

**Rooms (phase 3)**
- Every woods room was rebuilt by hand to its purpose, with authored foe placements, none within 150 px of a door.
- THE LAST TOLL ambush holds the toll bar in `woods_end`.
- Burnt bridges give way under him in `woods_9` (`r.bridge` now takes several).

**UX (phase 4)**
- The title journey's name is typed and committed with Enter.
- ENTER CLOSE in the pause book is clickable, and the arrow keys turn its pages.
- The woods play their own music.
- Designed town and woods rooms show their save, warp and shop pins on the map.

## Review

The two critics in `docs/CRITICS.md` reviewed the work in two rounds.
- **Round 1**: both said REVISE, and every must-fix was applied.
- **Round 2**: both said REVISE with short lists. Their must-fixes were applied after that round and not reviewed
  again. The composition critic said these would not need a third full round:
  - the sluice's open band;
  - the foe mix in `woods_5` and `woods_9`;
  - the owl's hollow;
  - stepping-stone crowns;
  - the market notice clear of the traders' words;
  - the lantern on the pine.

## Not done, or done differently (deferred)

- **Woods rendering.** The woods keep their own renderer and place library pieces in it, where the brief asked for a full
  area-kit migration. Bellmourn's exteriors are on the kit.
- **Room shapes.**
  - `woods_canopy` is a 3x1 room with drops into `woods_7` and `woods_8`, not a 2x1 with an east door.
  - `woods_sluice` is 3x1.
- **Items.** The existing Moonring (cathedral bell) and Iron Band (Four Watches) are used, not new named items.
- **`woods_8`** still echoes `woods_4`'s shape (terraces down, a floor, terraces up). One side should become a sheer drop
  or barrow wall.
- **`woods_0`** has two boughs over one another east of the road (85–89, rows 18 and 14; 100–112, rows 14 and 10). No
  critic flagged them; they should be spread like `woods_1`'s.
- **Baked art, not repainted here:**
  - the weeping birches' foliage reads as single-pixel strokes (`woods_4`, `woods_8`);
  - head-height hung racks in `woods_3` and `woods_6`;
  - black pole bases in `woods_2` and `woods_3`;
  - moon layering in `woods_1`, `woods_5` and `woods_8`;
  - two-frame foam (the libraries are single-frame);
  - `gatehouse_east` (already 212 px).
- **Phone.** Coming through a door puts him at x 9 px, under the thumb-stick. That is engine-wide (`src/main.js`). Traders'
  own speech slips can still rise into the HUD when several stand close (`src/folk.js`).
- **Smaller dressing.**
  - The sluice's hoist landings are evenly spaced.
  - A dark shaft over the undercroft vault goes nowhere.
  - The cathedral tower's upper left is a plain wall.
  - The fire past the cart on `woods_end`'s crest has no visible source.
  - The `bellmourn_gate` dead pines end in flat snapped tops.
- **`overview.mjs`** does not draw the woods' rivers. Look at water in play (`tools/shot.mjs`).
