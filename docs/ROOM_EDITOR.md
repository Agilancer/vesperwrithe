# The room editor

Move, add and remove what stands in a room: the pieces of any area's art library, the foes' places, and the things
(chests, candles, signs, shrines, vessels, sentries). The castle's plan, the doors and every room's collision grid stay
as the code builds them. The editor never changes them.

## Running it

    python tools/serve.py 8410
    open http://localhost:8410/tools/roomedit/index.html            (or …/index.html#room=cloister_3)

The room is drawn by the game's own painter (`src/world.js` `composeRoom`, `src/areakit.js`), sky and parallax
included, so what you see is what the game shows.

- **Pieces** tab: any area's library (pick the area at the top; the room's own is marked). Click a piece, then click
  in the room. A piece from another area is stored as `area:group/key` and loads from that area's folder.
  Pieces go only in the *designed* rooms (the ones laid out with `kit(r)`). In a room grown from the plan, foes and
  things can be edited, but library pieces are not drawn there yet.
- **Foes** tab: every kind in the game (untick "only this area's" or search). A foe placed here is a fixed place
  (`r.spawns`, see `makeSlots` in `src/enemies.js`), held still off screen like every other.
- **Things** tab: chests (`item`: `gold`, `arms` or a weapon id), candles, braziers, signs (their text in capitals),
  life and mana vessels, save shrines, warp stones, sentry foes.
- **Room** tab: the parallax layers behind the room and the bands on its back wall (pick one, change it in the
  inspector), and every piece, foe and thing by name (click one to go to it).

Click to select, Shift+click or drag a box to select several, drag to move (snap: 1 px, half a tile or a tile; hold Alt
to move freely). `Del` deletes, `Ctrl+D` duplicates, `F` flips, `[` `]` send a piece back or bring it forward (back
wall, mid, front of him), arrows nudge, right-drag or Space+drag pans, the wheel scrolls (Ctrl+wheel zooms). The
inspector edits any field of what is selected; `+ field` adds one (`name=value`, JSON or plain text).

**Play here** opens the game in a trial journey (slot 3, never one of the three on the title) in this room, at the
middle of the view, with your unsaved changes (`?edits`).

Work is kept in the browser as you go. **Save .json** downloads every edited room as one file.

## Putting it into the game

    node tools/room_import.mjs room-edits.json [--dry]

This checks every piece (it must be in its area's library), foe (a kind the game knows) and thing, then writes each
room into `src/roomedits.js`. That file is laid over the room once its own code has built it
(`CastleRoom.build` → `applyEdits`). A room in the file replaces its entry there; an entry `{}` (a room taken back
with **Reset room**) removes it. Then run the usual checks (`node tools/check_castle.mjs`,
`node tools/overview.mjs <room> <out.png>`, a shot) and commit `src/roomedits.js`.

An edit holds whole lists (all the props of a room, all its foes…). If a room's code later changes those lists, the
edit still wins. The editor and the game say so (the `base` fingerprint no longer matches), so open the room and
check it.

Chests are known to the save by room and item (`room:item`). Two chests of the same item in one room open together, so
give a second chest another item. The importer warns about it.

The project's rules still hold for what you place: nothing at head height, the art bible's layers and darkening
(`dim`), the dead only out of earth, a door in every doorway.
