# The room editor

**Online:** https://agilancer.github.io/vesperwrithe/edit/ (published with the game on every push to `main`).
**Locally:** `python tools/serve.py 8410`, then http://localhost:8410/edit/ (add `#room=cloister_3` to open a room).

Move, add and remove what stands in a room: the pieces of any area's art library, the foes' places, and the things
(chests, candles, signs, shrines, vessels, sentries), and set the layers behind the room. The castle's plan, the doors
and every room's collision grid stay as the code builds them. The editor never changes them.

## Using it

The room is drawn by the game's own painter (`src/world.js` `composeRoom`, `src/areakit.js`), sky and parallax
included, so what you see is what the game shows.

- **Pieces** tab: any area's library (pick the area at the top; the room's own is marked), or "every area (search)"
  to search them all at once. Click a piece, then click in the room. A piece from another area is stored as `area:group/key` and loads from that area's folder.
  Pieces go in every room: the *designed* ones (laid out with `kit(r)`) and the ones grown from the plan, where they are
  painted over the area's own furnishings (`composeRoom` in `src/world.js`). An area with no library of its own yet
  (the clock tower, the observatory, the ramparts, the spire) borrows from the others.
- **Foes** tab: every kind in the game (untick "only this area's" or search). A foe placed here is a fixed place
  (`r.spawns`, see `makeSlots` in `src/enemies.js`), held still off screen like every other.
- **Things** tab: chests (`item`: `gold`, `arms` or a weapon id), candles, braziers, signs (their text in capitals),
  life and mana vessels, save shrines, warp stones, sentry foes.
- **Room** tab: the parallax layers behind the room and the bands on its back wall, and every piece, foe and thing by
  name (click one to go to it). Pick a layer and drag anywhere to raise, lower or slide it (its `y` foot and `dx`).
  Pick a band and drag inside it to move it by whole tiles, drag its ends to stretch it, or Alt+drag to slide its
  picture along (`dx`). Other fields go in the inspector.
- **Warnings** (right): what breaks the project's rules, checked as you work: a foe or thing standing on nothing or
  inside the masonry, in a doorway, a piece meant for the floor floating, a hanging piece at his head height (less than
  58 px over floor he walks), a front piece over a doorway, a second chest of the same item, and a room whose code
  changed since its saved edit. Click one to go to it. Fliers, things that hang, and kinds their family sets in place
  are not held to the floor. Whether the dead rise out of *earth* is not checked: look.

Click to select, Shift+click or drag a box to select several, drag to move (snap: 1 px, half a tile or a tile; hold Alt
to move freely). `Del` deletes, `Ctrl+D` duplicates, `Ctrl+C` / `Ctrl+V` copy and paste (at the pointer, into any room or another
tab; a piece keeps its own area's library), `F` flips, `[` `]` send a piece back or bring it forward (back
wall, mid, front of him), arrows nudge, right-drag or Space+drag pans, the wheel scrolls (Ctrl+wheel zooms). The
inspector edits any field of what is selected; `+ field` adds one (`name=value`, JSON or plain text).

**▶ Play here** opens the game in this room, at the middle of the view, with your unsaved changes (`?edits`). It plays in
a trial journey (slot 3, never one of the three on the title), so it never touches a real save.

Work is kept in this browser as you go (localStorage), room by room; rooms you have changed carry a • in the room list.
**Forget** drops it.

## Putting changes into the game

Either way, the result is one file, `src/roomedits.js`, laid over each room once its own code has built it.

**Publish… (online, any GitHub account that may write to the repository).** Paste a GitHub token, then Publish. The
editor checks every edited room, writes them into `src/roomedits.js` on a new branch `roomedit/<login>-<time>`, and
opens a pull request. Tick **merge it at once** to merge it straight away; the game online then updates itself a minute
or two later. The token needs to be fine-grained (github.com → Settings → Developer settings → Personal access tokens →
Fine-grained), for `Agilancer/vesperwrithe`, with **Contents: Read and write** and **Pull requests: Read and write**.
Each person uses their own token. It stays in their browser only if they tick "remember".

**Save .json + import (locally).**

    node tools/room_import.mjs room-edits.json [--dry]

This runs the same checks and writes `src/roomedits.js`. Then run the usual checks (`node tools/check_castle.mjs`,
`node tools/overview.mjs <room> <out.png>`, a shot) and commit it.

Both ways, a room in the save replaces its whole entry, and a room taken back with **Reset room** (saved as `{}`)
removes it. Edits to other rooms already in the file are kept, so several people can publish one after another.

## What to watch

- An edit holds whole lists: all of a room's pieces, all its foes, and so on. If a room's code later changes those
  lists, the edit still wins. The editor and the game's console both say so: the `base` fingerprint no longer
  matches. Open the room and check it.
- Chests are known to the save by room and item (`room:item`). Two chests of the same item in one room open together,
  so give a second chest another item. The checks warn about it.
- A vessel is known to the save by its `id`. The editor gives each one it places its own (`room`, then `room:v2`…)
  and warns if two share one.
- The project's rules still hold for what you place: nothing at head height, the art bible's layers and darkening
  (`dim`), the dead only out of earth, a door in every doorway.

## How it works (handoff)

| File | What it is |
|---|---|
| `edit/index.html`, `edit/roomedit.css`, `edit/roomedit.js` | The page. `<base href="../">` makes the game's modules and `assets/` resolve from the site's root, so the same files work locally and on GitHub Pages. It imports the game's modules directly (no copy, no build). `enemies.js` must load before `foes.js`, in the game's own order, or a circular import breaks. |
| `edit/io.js` | Shared by the page and the importer, with no DOM and no fs: `checkRooms` (validation), `readEdits` / `mergeEdits` / `writeEdits` (the EDITS block of `src/roomedits.js`, kept as plain JSON between `export const EDITS = ` and `;   // end of EDITS`). |
| `src/roomedits.js` | The committed edits, plus `applyEdits(r)`. `CastleRoom.build` (`src/castle.js`) calls it once the room's builder has run: it records `r.codeBase` / `r.codeFp` (what the code built, and its fingerprint), then replaces `props`, `par`, `bands`, `spawns`, `ents` with the edit's. With `?edits` in the URL, the editor's unsaved work (localStorage `vesperwrithe-roomedit-live`) is used instead. |
| `tools/room_import.mjs` | The command-line import (Node). |
| `src/state.js` | Save slot 3 (`vesperwrithe.2d.v1.trial`) exists for Play here; the title lists only 0–2. |
| `.github/workflows/pages.yml` | Copies `edit/` into the published site along with `index.html`, `src`, `assets`. |

The warnings are `checkRoom()` in `edit/roomedit.js` (run on every change); the rules are its few lines each. Copy and
paste goes through localStorage `vesperwrithe-roomedit-clip`. Dragging a layer is `S.ldrag` (the sky is drawn live, a
band repaints at most every 60 ms).

Inside the page: `WORK[roomId]` holds the lists that differ from the code (plus `base`). `S.room` is the live
`ROOMS` object, edited in place. Every change goes through `changed()`, which repaints (`recompose()` → `composeRoom`),
saves (`persist()`) and refreshes the panels. Undo keeps snapshots of the five lists. While a piece is dragged it is
left out of the painted layers and drawn on its own, so dragging doesn't repaint the room every frame. Foes are drawn
from the first frame of their `idle` clip (the risen dead from the `zombie` atlas). Things are drawn with the game's
prop and gate frames.

Pieces are painted by the same helpers in both kinds of room (`kitProps`, `propLights`, `propLayer`, `putProp` in
`src/areakit.js`): back pieces on the back wall, `mid` ones on the masonry, `front` ones in front of him. A grown room
with pieces waits for their libraries the way a designed room does (`kitWait`).

Things that bit once, so keep them in mind when changing the page:

- Any relative URL in the page resolves against `<base href="../">`, the game's root, not `edit/`. Updating the
  address bar with a bare `#room=…` sent a reload to the game. Use `location.pathname`.
- The keys are ignored while a field or list has the focus, so the page blurs lists after a change, buttons after a
  click, and everything when the room is clicked.
- The game keeps only a dozen lazy atlases (`MAXLAZY` in `src/assets.js`). The foe list draws each icon once and keeps
  it (`icons`), with one retry timer, instead of asking for every atlas for ever.
- A layer or band is never in a selection with things that move (a drag would write `x` / `y` into it).
- `persist(touch)`: only `changed()` marks a room as edited. Play, Save and Publish only keep up rooms already in
  `WORK`. On load, work the game already holds (`EDITS` equal to it) is dropped, so a published room loses its • once
  the site has redeployed.

Rooms the editor offers are every `ROOMS[id].gen` room (the castle's and the city's, the woods). The road, the hall and
Bellmourn are baked pictures and are not offered.

To add a new kind of thing to place: add it to `THINGS` in `edit/roomedit.js` (and its look to `THING_LOOK`), and its
type to `THINGS` in `edit/io.js`.

## Where it could go next

- **Folding edits back into the area files.** This was left out on purpose. The area files are chained calls
  (`K.prop(...).prop(...)`), written and reviewed by hand. Rewriting them by machine would be fragile, and the overlay
  already works for every room. If an area is rebuilt by hand later, read its entry in `src/roomedits.js` first, then
  either fold it in yourself and remove the entry (an `{}` import), or leave it.
- **Editing the floor plan.** Collision, doors and the plan are deliberately out of the editor's reach. Reachability is
  checked by `tools/check_castle.mjs` / `check_phobos.mjs`, and doors follow the rules in CLAUDE.md.
- **Scenarios** (`r.scen`: ambush points, the snuff ward's candles) and **zones** are not edited yet. They would be
  new lists in `EDIT_KEYS` (`src/roomedits.js`), checks in `edit/io.js`, and a tab in the page.
- **Phone editing.** The editor is meant for a desktop browser (mouse, keys). The game itself is what has to work on
  phones.
