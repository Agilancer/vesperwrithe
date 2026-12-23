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
| 1. The prologue | **done** |
| 2. Velscour's projector in the castle (10) | to do |
| 3. The other scenes (25 or more) | to do |
| 4. The rival lord | to do |

## Rules the writing keeps

- Every line is our own; nothing is quoted from a film.
- Straker is deadpan and says little. Velscour is grand, and easily hurt. Gribb, who works the machine, is loyal and exact, and
  that is what is funny about him.
- Nobody jokes about Lisandra, the nine nights or the dawn she died at. When Velscour comes near it he goes quiet, and so does
  the scene (the sun in the prologue: "I remember the last one").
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
- `crackle`, `wake`, `wakeBig`, `die`, `fingers`: the sounds of the machine and of his fingers.
- `RED` and `GRIBB` are the two of them for a cast.

Both packs are lazy. A scene asks for its pictures with `need(pack)` and waits for them in its first step.

## The prologue (`src/prologue.js`)

Plays when a new journey is begun from the title (not for a secret name, not for `?play=new` alone). About four minutes at
reading pace; every part can be hurried, and MENU goes on a chapter at a time.

| Chapter (mark) | What is shown |
| --- | --- |
| (start) | Black. He walks in. "A long, long time ago…" |
| `tale` | The second lantern: his own portrait (and the box). A morning, and the hand that put it out. |
| `home` | The house by the lake. Four thousand books, and one word in them nobody could explain. |
| `dead` | The dead get up and go home; Straker's knock. He puts them back himself, and it takes him all night. |
| `books` | He looks up whose fault it was: page 904, with an illustration. |
| `road` | Forty leagues of the hungry dead, reading. |
| `town` | Bellmourn; one night, paid in advance; "wake me at dawn". |
| `head` | The snap; the head; the woods, Phobos burning, the castle; the morning again. |
| `boot` | He shouts so loud that the picture wakes up. The picture throws a boot. |
| `wake` | The Tolling Bell. Straker wakes, the boot comes down, and the game begins. |

- Pictures: the pack `prologue` (`tools/art/packs/prologue.mjs`): the slides (`tools/art/lantern.mjs`, 288 x 160, painted as lantern
  glass: eight browns, with only his scarf, fire and blood in colour, by `src/tint.js`), Straker at home on his own bones
  (`tools/art/straker_home.mjs`: reading, digging, asleep, in and out of the lodge's bed), the lantern and its hand. What moves on
  a slide (him, the dead, the fire) is brought down to the same tones as it is drawn.
- `velscour_man` gained the clips `tell, aside, laugh, sigh, snap` (`tools/art/velscour_man.mjs`).
- Bake with `node tools/bake_packs.mjs prologue` and `... velscour_man`. The canvases it uses are let go when it ends.

Try it: `?play=new&prologue`, or from a chapter: `?play=new&prologue=head`.

## Looking at a film

`node tools/film_sheets.mjs <out.png> "<query>" [w] [h] [cols]` plays one from end to end and lays out a picture for every line and
every long silence; it prints each line with its tick, how long it ran, how the world was left, and any error. `SKIP=1` presses
MENU all through. For a phone: `DPR=3 node tools/film_sheets.mjs out.png "prologue&touch=1" 844 390`.
