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

## What went wrong (24 December 2026)

It crashed again, every twenty minutes or so of play, though what the game held was level. What `mem_walk` counts was never the trouble:

* **Chromium's own copies of the pictures.** The first time an `<img>` is drawn, Chromium unpacks it into a store of its own (`cc/image_memory`
  in its account of itself), and that copy outlives the `<img>`. The store gives nothing back before it holds **512 MB**, a desktop's
  measure. Every room walked through left its layers and its foes' sheets there: 54 MB in the first room, 503 MB after 180 rooms, on top of all
  that the game holds. The page cannot empty it, so a picture is now taken as an `ImageBitmap` (`askPic`), which never goes into it: 4 MB.
* **Music unpacked whole.** Each change of track unpacked 45 MB (and as much again while it was done) beside the one still fading.

## What went wrong next (24 December 2026, the same evening)

It ran out again, just past the drawbridge into Phobos. The pictures' leak was closed, but two things came due at that very step:

* **The music was still unpacked whole.** Streaming was switched on by the browser calling itself an Xbox. That was a guess, and the likeliest reading of
  the crash is that it was wrong: on this road the Barbican's own song, a few seconds in from the gate, is the one big thing left that is asked for at once, and only where the
  measures for a console are off. They now hold in **every Chromium**, whatever it calls itself. Never hang a measure of memory on a name.
* **The risen dead's sheet.** Each area's dead are the one sheet in that area's colours, and it was held whole six times over: the sheet, its mirrored copy and four
  flashes, 27 MB, for this area, the last one and a lord's room. Their frames are now cut one by one as they are drawn, like any other foe's (`fc` in `src/assets.js`).

Measured on the road he takes (Bellmourn, the Gallowswood, the Barbican; `TICKS=240 node tools/mem_soak.mjs walk:bellmourn,woods,barbican 50`, nothing else on the address):

| | before | after |
|---|---|---|
| the page at its most | 1039 MB | 573 MB |
| everything, the browser and all | 1256 MB | 915 MB |
| canvases alive | 83 MB | 36 to 46 MB |
| every area, some 450 rooms (`TICKS=60 ... walk 110`): the page at its most | 1517 MB | 625 MB |
| the same: everything | 1762 MB | 882 MB |

**When it falls over again**, `src/blackbox.js` has kept where: open the game with `?report` at the end of its address. It lists the last six pages that ended without being
closed (how long each had been open, the last eight rooms, the music) and what the browser calls itself. A page the console put away by itself is listed too. It is all kept in that browser, and nothing is sent.

## The rules (do not take these out)

1. **What a room is painted from is let go behind him.** `enterRoom` (`src/world.js`) calls `sweepKit()` (`src/areakit.js`:
   a library picture not asked for in three visits, a dimmed copy in two) and `trimArt()` (`src/assets.js`: the frames cut
   from lazy sheets, and lazy sheets past `ROOM` bytes or `MAXLAZY` of them). `paintRoom` gives back spare strips.
   A new cache of pictures or canvases needs a bound and a place in that sweep. Never keep one for the session.
2. **Every picture is asked for through `askPic`, every json through `askJson`** (`src/assets.js`): three more tries over
   four seconds. Never a bare `new Image()` whose `onerror` settles for a blank. In Chromium what `askPic` hands over is an `ImageBitmap`: it has
   `width` and `height`, and no `naturalWidth`, `complete` or `src`. **An `<img>` that comes and goes must never be drawn**: that is the
   leak above. (The hand-made rooms and the skies held from the start stay `<img>`s, `loadKept`: they are never let go, and are unpacked only when seen.)
   A room's layers, a lazy sheet and a sky are closed the moment they are let go (`free`), so ask their owner for them afresh each frame.
3. **A room is painted through `paintRoom`,** never `composeRoom` straight from the game: it catches a refused canvas, lets go
   of what it can, tries again, and leaves the room marked `failed` so `decoReady` tries every second and a half. A room
   still waiting for a picture is painted with what has come (`LATE`).
4. **A browser may drop its canvases** and hand them back blank (`contextrestored`): `repaintAll()` paints them again. A large
   canvas painted once and kept (128 px a side or more) belongs in it.
5. **Music is the heaviest thing there is** (30 to 70 MB a track decoded): one loose track and three files as fetched (`src/audio.js`; Safari and Firefox: two and six). In
   Chromium a track that loops is never decoded whole: it plays from an `<audio>` (`stream`, its decks), and only the cues that do not loop
   (the victory, the death) are decoded. An `<audio>`'s loop has a short gap at its join, so **a track that loops must end in silence**, as all do now.
6. **`LEAN`** (`src/assets.js`) is the short measures: smaller stores, tracks streamed, and cues decoded at 32 kHz. Every Chromium has them, a console's
   and a computer's alike. `?lean=1` tries them in any other browser, `?lean=0` goes without, to compare. The rest of the rules hold everywhere.
7. **A sheet is never copied whole** to mirror or tint it if it is large: give its atlas an `fc` and `draw` cuts the one frame. A canvas thrown away by the hundred
   (frames cut, a night lifted for the moon) is given back by setting its width to 0, not left for the browser to find.

## Measuring

`node tools/mem_walk.mjs [<area>,...|all] [<rooms an area>] [<checkout>]` walks him through the areas and prints what is
held in each room; it needs no server. The figures are pixels and samples, not the browser's own use, so compare them with
each other. `QUERY=lean=0` walks without the short measures, `WHAT=1` lists the heaviest holders, `FAIL=6` refuses every sixth picture
once, `JSON=1` gives each room a `paint` sum to set two runs side by side.

| `all 2` | before | after | after, as a console |
|---|---|---|---|
| the most held | 601 MB | 439 MB | 376 MB |
| the last room of the walk | 556 MB | 374 MB | 325 MB |
| the Throne Spire's arena | 485 MB | 372 MB | 292 MB |

(As a console since 24 December, with its music streamed: 294 MB at most.)

The paint sums of all 66 rooms are the same before and after, and with `FAIL=6` as without (before, 11 rooms of 13 were left
with pieces missing). Still held from the start, if more is ever needed: the baked rooms' layers (61 MB) and the
other lands' skies (15 MB; the Gallowswood's are fetched by the room, `needSky` and `keepSkies` in `src/assets.js`: 30 MB less
everywhere else).

**What it holds is not what the browser holds.** `node tools/mem_soak.mjs <what> [<seconds>] [<checkout>]` plays (`walk`, `stay:<room>`,
`doors:<room>,...`, `book:<room>`) and prints both, with what is made and thrown away a minute and the most the browser's processes had at once;
`DUMP=1` ends with Chromium's own account of the page (look at `cc/image_memory`), `WHO=1` with who made the canvases still alive. Run it after any
change to how pictures or sound are fetched, kept or drawn: **the page's column must level off**. It drives the browser by hand, because
Playwright's network inspector keeps a copy of all that is fetched and looks like a leak. On `QUERY=lean=1 TICKS=60 ... walk 150`, 570 rooms:

| the page's own process | before | after |
|---|---|---|
| after 75 rooms | 1102 MB | 557 MB |
| after 376 rooms | 1121 MB | 519 MB |
| the most at once | 1645 MB | 739 MB |
| of it, Chromium's copies of pictures | 509 MB | 27 MB |

(Measured on a computer: a console's figures will differ, its browser being built and its pictures held a little otherwise.)
