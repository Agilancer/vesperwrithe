# What the game may hold, and what it does when it is refused

The owner plays on an Xbox Series X in the Edge app. Microsoft gives an app (not a game) on an Xbox **1 GB** in the
foreground, and says going past it "will cause memory allocation failures"
(https://learn.microsoft.com/en-us/windows/uwp/xbox-apps/system-resource-allocation; it does not name Edge, so that Edge is
held to it is an inference, and nothing here was measured on the console). The browser itself, the page and the graphics
copies of its pictures all come out of that. An iPhone's Safari is as strict.

## What went wrong (21 December 2026)

Two faults reported from the Xbox: a room that came up empty, and a crash at Velscour's door, each only sometimes.

* **Nothing was let go.** Every area library's pictures, their dimmed copies and every music file stayed for the session.
  Two rooms an area, walked end to end, went from 234 MB of pictures, canvases and sound to about 560 and never came back.
  A lord's door asks for the most at once (his sheet, his theme, the victory cue), so it is where the page ran out.
* **A refusal was for good.** A picture refused once was remembered as a blank for the session, and a canvas with no memory
  behind it threw out of the doorway on every tick, which left the screen dark.

## The rules (do not take these out)

1. **What a room is painted from is let go behind him.** `enterRoom` (`src/world.js`) calls `sweepKit()` (`src/areakit.js`:
   a library picture not asked for in three visits, a dimmed copy in two) and `trimArt()` (`src/assets.js`: the frames cut
   from lazy sheets, and lazy sheets past `ROOM` bytes or `MAXLAZY` of them). `paintRoom` gives back spare strips.
   A new cache of pictures or canvases needs a bound and a place in that sweep. Never keep one for the session.
2. **Every picture is asked for through `askPic`, every json through `askJson`** (`src/assets.js`): three more tries over
   four seconds. Never a bare `new Image()` whose `onerror` settles for a blank.
3. **A room is painted through `paintRoom`,** never `composeRoom` straight from the game: it catches a refused canvas, lets go
   of what it can, tries again, and leaves the room marked `failed` so `decoReady` tries every second and a half. A room
   still waiting for a picture is painted with what has come (`LATE`).
4. **A browser may drop its canvases** and hand them back blank (`contextrestored`): `repaintAll()` paints them again. A large
   canvas painted once and kept (128 px a side or more) belongs in it.
5. **Music is the heaviest thing there is** (30 to 70 MB a track decoded): two loose tracks, one on a console, and six files
   as fetched (`src/audio.js`).
6. **`LEAN`** (`src/assets.js`) is a console's browser, told by its name: smaller measures, and tracks decoded at 32 kHz. Try
   it anywhere with `?lean=1`. The rest of the rules hold everywhere, whatever the browser calls itself.

## Measuring

`node tools/mem_walk.mjs [<area>,...|all] [<rooms an area>] [<checkout>]` walks him through the areas and prints what is
held in each room; it needs no server. The figures are pixels and samples, not the browser's own use, so compare them with
each other. `QUERY=lean=1` walks as a console, `WHAT=1` lists the heaviest holders, `FAIL=6` refuses every sixth picture
once, `JSON=1` gives each room a `paint` sum to set two runs side by side.

| `all 2` | before | after | after, as a console |
|---|---|---|---|
| the most held | 601 MB | 439 MB | 376 MB |
| the last room of the walk | 556 MB | 374 MB | 325 MB |
| the Throne Spire's arena | 485 MB | 372 MB | 292 MB |

The paint sums of all 66 rooms are the same before and after, and with `FAIL=6` as without (before, 11 rooms of 13 were left
with pieces missing). Still held from the start, if more is ever needed: the baked rooms' layers (61 MB) and the
other lands' skies (15 MB; the Gallowswood's are fetched by the room, `needSky` and `keepSkies` in `src/assets.js`: 30 MB less
everywhere else).
