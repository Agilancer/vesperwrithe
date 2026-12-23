# The cutscenes: handoff

What the owner asked for (December 2026), what is done, how it is built and how to try it. **Keep this file up to date as
the work goes on**: a scene is added to its table here in the same commit that adds it to the game.

## The brief

1. **The prologue**, first and on its own: a new journey opens on black; the smaller, full-length projection of Velscour walks
   in from the left with "A long, long time ago", paces and gestures, and tells who Lord Straker is, where he is from and why he
   is in Bellmourn, while a second projector clicks on and shows it in moving pictures. He snaps his fingers, is gone, and is
   back at once as the giant head to finish. Then the game fades up on Lord Straker waking, and begins.
2. **Ten more scenes with Velscour and his projector** through the castle: after lords, on coming into new places, and where
   else they fit.
3. **At least twenty-five other scenes** through the castle: with the foes he fights and the people he meets (the librarian,
   wandering adventurers).
4. **A rival lord** who also means to kill Velscour and who everybody but himself can see will not reach the throne room: an
   arrogant rich man's son with the best of everything, bought by his father. Several meetings, and in the end his death. He
   speaks with the same kind of voice as the rest, pitched higher and more heroic.

The tone: *Army of Darkness*. Funny and quick, everybody in deadly earnest, and serious when it matters.

## Where it stands

| Part | State |
| --- | --- |
| 1. The prologue | **done**, and made again at the owner's word (23 December 2026): clearer picture, a silent snap, funnier lines, Lisandra and the little girl |
| 2. Velscour's projector in the castle (10) | to do |
| 3. The other scenes (25 or more) | to do |
| 4. The rival lord | to do |

## Rules the writing keeps

- Every line is our own; nothing is quoted from a film.
- Straker is deadpan and says little. Velscour is grand, and easily hurt. Gribb, who works the machine, is loyal and exact, and
  that is what is funny about him.
- **Lisandra, the little girl and the nine nights** (`src/lore.js`) are why he put out the sun and raised the dead. The grief is never
  the joke. What may be funny is Gribb, who treads on it by accident ("Is that not why she left you, my Lord?", the owner's), and
  Velscour, who will not hear it. When he comes near it he goes quiet, and so does the scene.
- **He is easy to make out** (the owner's: a sending that tears and flickers all the time cannot be read). A film's sending is
  steady and whole; it breaks up only when something happens to it. The one over the moat and at the castle gate stay as they were.
- **The snap is for effect** (the owner's): he never says that he is about to be bigger, and he does not come back shouting.
- **V and T**: nothing of Tessariel's is said or shown on Velscour's ground, nor by him. `node tools/test_lore.mjs`.
- The Capstan Bull says nothing.
- Any button hurries a line; MENU skips a film to its next `['mark']`, and every `['do']` on the way still runs, so nothing a
  scene gives or changes can be lost by skipping it.

## How a scene is built

`src/cine.js` runs a film: a list of steps (`say`, `wait`, `do`, `till`, `mark`), a cast (who speaks, from where on the
screen, in what colour and voice), a camera and what is drawn. Its header lists them all. The voices are `VOX` in `src/audio.js`.

`src/sending.js` is Velscour's projector, for any scene that wants it:

- `sending()` makes the state `Q` a scene keeps; `sendTick(Q)` runs it.
- **The head** (his giant face, `gatescene` pack): `drawHead(w, Q, x, y, flip)`, its mouth at `mouthOf`, its moods in `Q.mood`
  (`calm`, `hard`, `rage`, `shut`), `ring(Q, loud)` for a shout, `headCast(...)` for the cast.
- **The man** (his whole figure, `velscour_man` pack): `man(clip)`, `as(m, clip)` to change what he is doing, `goTo(m, x, clip)`
  to walk him somewhere and have him do it there, `manTick`, `drawMan`, `manRay` for the beam, `manCast(...)`. His clips:
  `idle, walk, talk, tell, aside, proud, grand, laugh, sigh, huff, stamp, snap` and the throne room's.
- `sending({...})` with `Q.clear = true` is the clean picture: the head is drawn whole with only the lens's faint line on it (`lined` in
  `src/gatescene.js`), and `Q.lum` (0 to 1) brings it up out of the dark, his eye first (`Q.eye`). The man is always clean; `m.shake`
  (0 to 1) is a knock on the machine.
- `crackle`, `wake`, `wakeBig`, `die`, `fingers`: the sounds of the machine and of his fingers.
- `RED` and `GRIBB` are the two of them for a cast.

Both packs are lazy. A scene asks for its pictures with `need(pack)` and waits for them in its first step.

## The prologue (`src/prologue.js`)

Plays when a new journey is begun from the title (not for a secret name, not for `?play=new` alone). A little under five minutes
at reading pace. Any button hurries a line or ends a silence (not those marked still: the sickroom, the graves, the snap); MENU goes
on a chapter, and MENU **held** (on a phone, a finger held on the word SKIP) leaves the whole of it (`long: true` in `src/cine.js`).

| Chapter (mark) | What is shown |
| --- | --- |
| (start) | Black. He walks in. "A long, long time ago…" "Two hundred years, my Lord." |
| `tale` | The second lantern: his own portrait, put in the right way up and so upside down; and the box. A morning, and the hand that put it out. |
| `nine` | The slide that is not in the set: the healer's sickroom, the little girl, Lisandra, nine candles, the dawn she missed by a minute. He puts it out; the dead go by the window. Gribb: "Is that not why she left you, my Lord?" |
| `home` | The house by the lake. Four thousand books, and one word in them nobody could explain. |
| `dead` | The dead only want to go home. His family knock. He puts them back himself, and it takes him all night. |
| `books` | He looks up whose fault it was: page 904, under Dawn, loss of. They have engraved the box. |
| `road` | Forty leagues of the restless dead, reading. |
| `town` | Bellmourn; a bed, in his boots; "wake me at dawn". |
| `head` | "…and try to put me out…" The snap, and every light there is goes out: half a second of dark, an eye, his face. "…Like a candle." Quietly from here on. The woods, Phobos, the castle, the morning again: "So did she." |
| `boot` | A small laugh wakes the picture, which has heard every word and can see the box. A boot for the lantern, and one for him. |
| `wake` | The Tolling Bell. Straker wakes, two boots come down, and the game begins. |

What runs through it (each comes back changed, so none of them is told again elsewhere in it): the box; "like a candle" (his boast, his
threat, his end); "long, long".

- Pictures: the pack `prologue` (`tools/art/packs/prologue.mjs`): the slides (`tools/art/lantern.mjs`, 288 x 160, painted as lantern
  glass: eight browns, with only his scarf, fire and blood in colour, by `src/tint.js`), Straker at home on his own bones
  (`tools/art/straker_home.mjs`: reading, digging, asleep, in and out of the lodge's bed), the lantern and its hand, and the sickroom
  (`tools/art/nine_nights.mjs`: painted three times, by candle light, at sunrise and after; its eight browns graded by step, `grade`). What moves on
  a slide (him, the dead, the fire) is brought down to the same tones as it is drawn.
- `velscour_man` gained the clips `tell, aside, laugh, sigh, snap` (`tools/art/velscour_man.mjs`).
- The great head is painted in `tools/art/packs/gatescene.mjs`, in a few big planes (`LIT`, `DIM`): no patch of shade lies on it by
  itself. The moat and the castle gate show the same head.
- Bake with `node tools/bake_packs.mjs prologue`, `... velscour_man` and `... gatescene`. The canvases it uses are let go when it ends.

Try it: `?play=new&prologue`, or from a chapter: `?play=new&prologue=head`.

## Looking at a film

`node tools/film_sheets.mjs <out.png> "<query>" [w] [h] [cols]` plays one from end to end and lays out a picture for every line and
every long silence; it prints each line with its tick, how long it ran, how the world was left, and any error. `SKIP=1` presses
MENU all through. For a phone: `DPR=3 node tools/film_sheets.mjs out.png "prologue&touch=1" 844 390`.
