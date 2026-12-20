# The room editor

**Online:** https://agilancer.github.io/vesperwrithe/edit/ (published with the game on every push to `main`).
**Locally:** `python tools/serve.py 8410`, then http://localhost:8410/edit/ (add `#room=cloister_3` to open a room,
`?mode=coll` or `?mode=bg` to open it in another way of working).

Any room of the game, drawn by the game's own painter (`src/world.js` `composeRoom`, `src/areakit.js`), sky and
parallax included, so what you see is what the game shows. It is worked on in three ways, on the keys **1**, **2** and
**3** (or the buttons at the top left):

1. **Things in it**: everything that stands in the room, whether you put it there or the room was built or grown with
   it, can be picked, moved, flipped, layered, copied and deleted, and new ones set down.
2. **Collision**: the room's grid (air, masonry, ledges, stairs), painted cell by cell, in boxes, or by flood.
3. **Background**: the back wall (the tileset's, none, or a library's surfaces region by region), the bands of
   architecture on it, the layers behind the room, its air (fog or the night sky), the landmark plate, a designed
   room's skin (masonry, floors, soffits, ledges), its earth and its moon.

The castle's plan (which rooms, where, and the doorways between them) stays as the code builds it. No key of the editor
is `/` or `'` (browsers keep them for quick find).

Every room is offered: the castle's and the city's, designed (`kit(r)`) or grown from the plan, the Gallowswood, and the
rooms painted whole (the road, the hall, the library, Bellmourn, the city's gate). A room painted whole keeps its baked
picture: its foes, things and collision can be edited, not its scenery or background.

## 1 · Things in it

The tabs on the left set new things down (click one, then click in the room; hold Shift to set several, `Esc` stops):

- **Pieces**: any area's library (pick the area at the top; the room's own comes first), or "every area (search)" to
  search them all. A piece from another area is stored as `area:group/key` and loads from that area's folder. Pieces go
  in every room but those painted whole. An area with no library of its own yet (the clock tower, the observatory, the
  ramparts, the spire) borrows from the others.
- **Scenery**: what the room's own art offers: the area's props (`deco_<area>`: sconces, banners, crates…), the
  tileset's furnishings and its column (a grown room), the set pieces of the atlases the room uses, the Gallowswood's
  ground dressing, and a scaffold pole (a designed room). A column or a pole stands from the floor under the pointer
  to the vault over it.
- **Foes**: every kind in the game (untick "only this area's" or search). A foe placed here is a fixed place
  (`r.spawns`, see `makeSlots` in `src/enemies.js`), held still off screen like every other.
- **Things**: chests (`item`: `gold`, `arms` or a weapon id), candles, braziers, signs (their text in capitals),
  life and mana vessels, save shrines, warp stones, sentry foes.
- **Room**: every piece, set piece, furnishing, prop, foe, zone and thing of the room by name (click one to go to it).

What the room already holds is selected the same way as what you set down:

- **Set pieces and furnishings** (`r.feats`). A grown room paints a furnishing only where it stands clear of the
  masonry and off the landmark plate's murals; one that is not painted is greyed in the Room list and cannot be
  clicked in the room (pick it from the list to move it somewhere it shows). A designed room paints only the set pieces
  of an atlas of their own.
- **The area's props** (`r.deco`). In a grown room the seed stands them, the same every visit. The first change to one
  (a move, a flip, a delete, a new one) makes all of them the room's own list, as they stood; the rest stay where they
  were.
- **The foes the seed stands along the room's zones** (`r.zones`, drawn as dashed red lines; the garrison's and the
  difficulty's included). They are drawn in a paler label. The first change to one makes every foe of the zones a fixed
  place of the room's own (`r.spawns`) and empties the zones, so what you see is exactly what will stand there; the
  **Make them fixed places** button does it at once. A zone itself can be picked in the Room list and edited in the
  inspector (`kinds`, `max`, `every`, `from`).
- **Ground dressing** (the woods' tufts and roots, `r.over`) and **scaffold poles** (`r.poles`).

"Click takes" filters what a click in the room picks up: pieces, scenery, foes, things. A click lands on a picture where
it is drawn, not on its clear pixels, so a small thing before a large one is easy to take; failing that, the smallest
box of a piece, foe, thing or small prop under the pointer.

Click to select, Shift+click or drag a box to select several, `Ctrl+A` all, drag to move (snap: 1 px, half a tile or a
tile; hold Alt to move freely). `Del` deletes, `Ctrl+D` duplicates, `Ctrl+C` / `Ctrl+V` copy and paste (at the pointer,
into any room or another tab; a piece keeps its own area's library, an area's own props and furnishings stay in rooms of
that area), `F` flips, **`[` and `]`** (or **PageDown** and **PageUp**) send a piece, prop or set piece back or bring it
forward (back wall, mid, front of him; works with AltGr keyboards too), arrows nudge (Shift: a tile). The inspector
edits any field of what is selected; `+ field` adds one (`name=value`, JSON or plain text).

## 2 · Collision

Choose a kind (`A` air, `S` masonry, `L` ledge, `U` stair rising to the right, `D` stair falling to the right) and a tool
(`B` brush, `R` box, `G` fill, `I` pick), then paint: left button the kind, right button air. Shift+drag draws a box
with the brush, Alt+click takes the kind under the pointer, `+` / `−` size the brush. Cells that differ from the code are
outlined; a violet dot marks a barrier, a false wall or a bridge, an amber one a crack (paint over it and it is a plain
cell). **Collision as its code built it** takes the room's grid back.

The painter follows the grid: masonry is drawn where you paint it, ledges get their planks, stairs their treads, and
the seed's props stand again around the new shape. A flight's landings and flights follow the cells that are left. A
room painted whole keeps its picture: collision you paint there is not drawn (the editor says so). The doorways are
not walled off by the editor, but painting masonry into one is warned about. Run `node tools/check_castle.mjs` (and
`check_phobos.mjs`, `check_woods.mjs`) after a change of collision: every way must still be walked. A way up is a stair,
never a ladder of ledges (CLAUDE.md).

## 3 · Background

- **Regions of the back wall** (`r.walls`): pick a wall picture in "Pictures" (any library's `surfaces`), then drag out
  its region in the room. Click a region to select it, drag it to move it, drag its edges or corners to stretch it.
  With a region selected, a picture replaces its picture. `z` paints it over the bands; `dim` darkens it.
- **Bands** (`r.bands`): pick a picture in "bands and layers behind" (`parallax`), then click where the band's foot
  stands (drag along it to size it). Drag a band to move it by whole tiles, drag its ends to stretch it, Alt+drag to
  slide its picture along (`dx`).
- **Layers behind the room** (`r.par`, far to near): `+ layer behind` adds the chosen picture; pick a layer in the list,
  then drag anywhere: up and down sets its foot (`y`), across its offset (`dx`). `p` is how fast it moves with the
  camera. A grown room shows its layers once its back wall is set to none.
- **Look**: a grown room's back wall (the tileset's patterns, or none so the layers behind show) and earth; the
  landmark plate on or off; the air (a fog colour, or the night sky with its moon); how dark the wall's regions are;
  a designed room's skin (its masonry, floors, soffits and ledges, from any library), floor depth and fill darkness.
  **Look as its code made it** takes it back.

## Playing, saving

**▶ Play here** opens the game in this room, at the middle of the view, with your unsaved changes (`?edits`). It plays in
a trial journey (slot 3, never one of the three on the title), so it never touches a real save.

Work is kept in this browser as you go (localStorage), room by room; rooms you have changed carry a • in the room list.
`Ctrl+Z` / `Ctrl+Shift+Z` (or `Ctrl+Y`) undo and redo every change, of any of the three ways. **Reset room** puts the
room back as its code builds it. **Forget** drops all the work in this browser.

## Putting changes into the game

Either way, the result is one file, `src/roomedits.js`, laid over each room once its own code has built it.

**Publish… (online, any GitHub account that may write to the repository).** Paste a GitHub token, then Publish. The
editor checks every edited room, writes them into `src/roomedits.js` on a new branch `roomedit/<login>-<time>`, and
opens a pull request. Tick **merge it at once** to merge it straight away; the game online then updates itself a minute
or two later. The token needs to be fine-grained (github.com → Settings → Developer settings → Personal access tokens →
Fine-grained), for `Agilancer/vesperwrithe`, with **Contents: Read and write** and **Pull requests: Read and write**.
Each person uses their own token. It stays in their browser only if they tick "remember".

**Save .json + import (locally).** `Ctrl+S` or **Save .json**, then

    node tools/room_import.mjs room-edits.json [--dry]

This runs the same checks and writes `src/roomedits.js`. Then run the usual checks (`node tools/check_castle.mjs`,
`node tools/check_rooms.mjs`, `node tools/overview.mjs <room> <out.png>`, a shot) and commit it.

Both ways, a room in the save replaces its whole entry, and a room taken back with **Reset room** (saved as `{}`)
removes it. Edits to other rooms already in the file are kept, so several people can publish one after another.

## What to watch

- An edit holds whole lists: all of a room's pieces, all its foes, all its props, and so on. If a room's code later
  changes a list the edit names, the edit still wins. The editor and the game's console both say so: the `base`
  fingerprint no longer matches. Open the room and check it.
- Foes made fixed places keep the level and the zone they stood in (`lv`, `x0`, `x1`), so they fight as before. The
  garrison and `HARD` no longer add to or take from an edited foe list.
- Chests are known to the save by room and item (`room:item`). Two chests of the same item in one room open together,
  so give a second chest another item. The checks warn about it.
- A vessel is known to the save by its `id`. The editor gives each one it places its own (`room`, then `room:v2`…)
  and warns if two share one.
- The project's rules still hold for what you place: nothing at head height, the art bible's layers and darkening
  (`dim`), the dead only out of earth, a door in every doorway, a stair for every way up.
- The road and the hall: their lords call on the foes of their zone. Emptying the zone leaves the lord to fight alone
  (warned).

## How it works (handoff)

| File | What it is |
|---|---|
| `edit/index.html`, `edit/roomedit.css`, `edit/roomedit.js` | The page. `<base href="../">` makes the game's modules and `assets/` resolve from the site's root, so the same files work locally and on GitHub Pages. It imports the game's modules directly (no copy, no build). `enemies.js` must load before `foes.js`, in the game's own order, or a circular import breaks. |
| `edit/io.js` | Shared by the page and the importer, with no DOM and no fs: `checkRooms` (validation of every key), `readEdits` / `mergeEdits` / `writeEdits` (the EDITS block of `src/roomedits.js`, kept as plain JSON between `export const EDITS = ` and `;   // end of EDITS`). `BAKED_KEYS`: what a room painted whole may have edited. |
| `src/roomedits.js` | The committed edits, plus `applyEdits(r)`. `CastleRoom.build` (`src/castle.js`) calls it once the room's builder has run (a room painted whole, `enterRoom` in `src/world.js`, the first time it is entered): `keepCode` records what the code built (`codeBase`, `codeLook`, `codeGrid`, `codeBm`, the stairs' landings and flights), then the edit's keys replace the room's. `setTiles` lays collision runs over the code's grid, `setLook` the look over the code's. With `?edits` in the URL, the editor's unsaved work (localStorage `vesperwrithe-roomedit-live`) is used instead. |
| `src/world.js` | `decoList(r)`: the area's props as a grown room shows them (the seed's, or the room's own list once edited). `composeRoom` paints a grown room's wall regions, bands and pieces (`backdrop`, `handDressed` in `src/areakit.js`), flips furnishings and props, and leaves the back wall off for `backF: 'none'`; `out.shown` tells the editor which furnishings it painted. |
| `src/enemies.js` | `zoneSlots(r)`: where the seed stands the foes of a room's zones (what `makeSlots` and the editor both use). |
| `assets/libraries.json` | The areas that have a library (`assets/<area>/manifest.json`), written by `tools/art/arealib/bake.mjs`, so the editor never asks for one that is not there. |
| `tools/room_import.mjs` | The command-line import (Node). |
| `tools/check_rooms.mjs` | Opens every room in the game and in the editor and reports any error or missing file (`node tools/check_rooms.mjs [game\|editor\|all]`). |
| `src/state.js` | Save slot 3 (`vesperwrithe.2d.v1.trial`) exists for Play here; the title lists only 0–2. |
| `.github/workflows/pages.yml` | Copies `edit/` into the published site along with `index.html`, `src`, `assets`. |

The edit of a room is `{ base, props, feats, deco, over, poles, spawns, zones, ents, walls, bands, par, tiles, look }`,
each optional (see the head of `src/roomedits.js`). `tiles` is runs `[x, y, n, t]` over the code's grid; `look` is
`{ fog, wallDim, skin, backF, fillF, moon, plate }`, where `null` takes a thing away and a skin's fields are laid over the
code's one by one.

Inside the page: `WORK[roomId]` holds the keys that differ from the code (plus `base`); `stateOf(r)` works them out and
`applyState(r, w)` lays them over the code's. `S.room` is the live `ROOMS` object, edited in place. Every change goes
through `changed()`, which repaints (`recompose()` → `composeRoom`), saves (`persist()`) and refreshes the panels. Undo
keeps `stateOf` snapshots. While something is dragged it is left out of the painted layers and drawn on its own, so
dragging doesn't repaint the room every frame (a stroke of collision repaints at most every 160 ms, a wall or band every
60 ms). Foes are drawn from the first frame of their `idle` clip (the risen dead from the `zombie` atlas). Things are
drawn with the game's prop and gate frames. The warnings are `checkRoom()` (run on every change). Copy and paste goes
through localStorage `vesperwrithe-roomedit-clip`. `window.__roomedit` exposes the state and the helpers for tests and
the console.

Things that bit once, so keep them in mind when changing the page:

- Any relative URL in the page resolves against `<base href="../">`, the game's root, not `edit/`. Updating the
  address bar with a bare `#room=…` sent a reload to the game. Use `location.pathname`.
- The keys are ignored while a field or list has the focus, so the page blurs lists after a change, buttons after a
  click, and everything when the room is clicked. The layer keys are read before Ctrl is looked at: an AltGr keyboard
  types `[` and `]` as Ctrl+Alt.
- The game keeps only a dozen lazy atlases (`MAXLAZY` in `src/assets.js`). The foe list draws each icon once and keeps
  it (`icons`), with one retry timer; the scenery thumbnails are painted once their atlas is in.
- A designed room paints neither the area's props nor the tileset's furnishings: the editor offers neither there.
- `persist(touch)`: only `changed()` marks a room as edited. Play, Save and Publish only keep up rooms already in
  `WORK`. On load, work the game already holds (`EDITS` equal to it) is dropped, so a published room loses its • once
  the site has redeployed.

To add a new kind of thing to place: add it to `THINGS` in `edit/roomedit.js` (and its look to `THING_LOOK`), and its
type to `THINGS` in `edit/io.js`. To make another key of a room editable: add it to `EDIT_KEYS` (`src/roomedits.js`),
its check to `checkRooms` (`edit/io.js`), and its list to `items()` or `bgItems()` with a `boxOf` in the page.

## Where it could go next

- **Folding edits back into the area files.** This was left out on purpose. The area files are chained calls
  (`K.prop(...).prop(...)`), written and reviewed by hand. Rewriting them by machine would be fragile, and the overlay
  already works for every room. If an area is rebuilt by hand later, read its entry in `src/roomedits.js` first, then
  either fold it in yourself and remove the entry (an `{}` import), or leave it.
- **The plan and the doorways.** Which rooms there are and how they join stays in the code. Reachability is checked by
  `tools/check_castle.mjs` / `check_phobos.mjs`, and doors follow the rules in CLAUDE.md.
- **Scenarios** (`r.scen`: ambush points, the snuff ward's candles) are not edited yet. They would be a new key in
  `EDIT_KEYS`, a check in `edit/io.js`, and a list in the page.
- **Phone editing.** The editor is meant for a desktop browser (mouse, keys). The game itself is what has to work on
  phones.
