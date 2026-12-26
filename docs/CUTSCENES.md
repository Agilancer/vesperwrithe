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

5. (The owner's second order, the same month.) **At least ten more with Velscour, or his projection, and Gribb; fifteen more with other
   people and lords**; an exchange with **the big red knight before Phobos** (Caldris); all of it in the same style. And **every one of the
   castle's people looked at again** (not Velscour): Corin Lark to look like a bard, with a far better lute; Harke's axe the right way round.

The tone: *Army of Darkness*. Funny and quick, everybody in deadly earnest, and serious when it matters.

## Where it stands

| Part | State |
| --- | --- |
| 1. The prologue | **done**, and made again at the owner's word (23 December 2026): clearer picture, a silent snap, funnier lines, Lisandra and the little girl |
| 2. Velscour's projector in the castle (10) | **done**: sixteen of his own, and he speaks in two of the rival's |
| 3. The other scenes (25 or more) | **done**: twelve with people, fourteen with foes |
| 4. The rival lord | **done**: Lord Peregrine Ormolu, eight scenes, from the cloister to the sledge that takes him home |

| 5. Eleven more with Velscour and Gribb | **done**: `v_chess`, `v_vases`, `v_sleep`, `v_goose` in the castle; `v_crowd`, `v_wanted`, `v_cold`, `v_boots`, `v_duke`, `v_grave`, `v_titles` in Phobos |
| 6. Sixteen more with others | **done**: eight lords who talk before they fight (`l_*`, Caldris first), four of the dead with something to say (`f_word`, `f_toll`, `f_play`, `f_post`), four with the wanderers (`w_verse`, `w_hunters`, `w_supper`, `r_robbed`) |
| 7. The people looked at again | **done**: all ten repainted (dress, tools, hands), Corin Lark made again as a bard with a lute that is a lute; every face built again on Straker's own skull; the critics' notes put right |

That is eighty scenes, one or more in every area of the castle and in nine of the city's, the last three of them in the Inverted Keep after the ending. The table is under "The castle's scenes" below.

## Rules the writing keeps

- Every line is our own; nothing is quoted from a film.
- **People talk like people** (the owner's: it must sound "like it was written by a human"). Straker, Gribb, the wanderers, the
  townsfolk and the ordinary dead say *don't*, *I'm*, *it's*. The full words (*I do not drip! I loom!*) are for whoever stands on his
  dignity: Velscour and Ormolu when they shout, Pomfret, the footman, the dolls, the clockwork sentry, the Provost, Homunculus,
  Lily Belle, Zafir and Malakor. No "I thought **that** it was", no "is let" for "is allowed to".
- No mottoes ("A blade is a promise you keep with your arm"). If nobody would say it across a stall, it becomes something that
  happened to them, or a joke. A reply answers what was said. Read a scene aloud before it goes in.
- **Everything stays up long enough for a slow reader** (the owner's: his daughter reads them). How long is worked out in one place,
  `TALK`, `dwell` and `linger` in `src/state.js`, about fourteen letters a second from the first letter to the last look; any button
  still hurries a line. Leave `hold` out unless the joke wants a beat of its own: it is kept for a word or two, and a long line is
  given what it needs whatever `hold` says. A line that is `cut` off is written slower instead, since it goes as it ends.
- Straker is deadpan and says little. Velscour is grand, and easily hurt. Gribb, who works the machine, is loyal and exact, and
  that is what is funny about him.
- **Lisandra, the little girl and the nine nights** (`src/lore.js`) are why he put out the sun and raised the dead. The grief is never
  the joke. What may be funny is Gribb, who treads on it by accident ("Isn't that why she left you, my Lord?", the owner's), and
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
| `nine` | The slide that is not in the set: the healer's sickroom, the little girl, Lisandra, nine candles, the dawn she missed by a minute. He puts it out; the dead go by the window. Gribb: "Isn't that why she left you, my Lord?" |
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
  (`tools/art/nine_nights.mjs`: painted three times, by candle light, at sunrise and after; its eight browns graded by step, `grade`). The little girl's face is on Straker's own skull (`KIDHEAD`), the one thing in it in colour, painted nine times (`NIGHTS`, the frames `kid_0` to `kid_8`): rosy and smiling before the first candle, and a night worse with each one lit (`NIGHT` ticks apart in `src/prologue.js`), to grey with her eyes shut by the eighth. See them side by side with `node tools/art/nine_nights.mjs <out.png>` (`<out>_nights.png`). What moves on
  a slide (him, the dead, the fire) is brought down to the same tones as it is drawn.
- `velscour_man` gained the clips `tell, aside, laugh, sigh, snap` (`tools/art/velscour_man.mjs`).
- The great head is painted in `tools/art/packs/gatescene.mjs`, in a few big planes (`LIT`, `DIM`): no patch of shade lies on it by
  itself. The moat and the castle gate show the same head.
- Bake with `node tools/bake_packs.mjs prologue`, `... velscour_man` and `... gatescene`. The canvases it uses are let go when it ends.

Try it: `?play=new&prologue`, or from a chapter: `?play=new&prologue=head`.

## The castle's scenes (`src/castlescenes.js`, `src/scenes/`)

Seventy-seven short talks (twenty-five seconds to a minute and a half) where he walks, in the rooms as they are: he comes up to somebody, the bars
close, they talk, and the game goes on from where he stands. Each is played once a journey (`save.loreSeen['sc_<id>']`) and never holds up
a fight: it waits until nothing awake is near him, he is on his feet, no lord is alive in the room and, if there is a font there and he
is badly hurt, until he has prayed. A room's own foes near the stage stand off until it has been played and come back by the usual rule, so
nothing is thinned out. **Once Lord Velscour has fallen no new scene is played** (a journey walked on in after the ending): he is dead, and half
of them are about killing him. MENU passes over a scene, and leaves everyone where it would have left him (`settle`); the button that did it is
not a press in the game (`settle` in `src/input.js`). If a scene cuts off the area's name, the name is shown again when it is over.

Scripts: `velscour.js` (his sendings), `rival.js` (Ormolu), `folk.js` (the wanderers and the household), `foes.js` (those who ought to be
killing him), `city.js` (Phobos, from the Barbican to the castle road), `lords.js` (the lords, before they fight), `cast.js` (names, voices, colours, atlases), `index.js` (all of them, in one list).

### Lord Velscour and Gribb

He is grand, easily hurt, and very quiet whenever it comes near Lisandra or the dead. Two lenses: the right one throws the great head, the
wrong one the whole small man. **Nobody says outright that he is small before the throne room: it is always "the lens"** (the places that
come nearest: `w_scale`, `f_sentry`, `f_caller`, `w_box`). Over his scenes he goes from welcoming an intruder to asking the only man who
answers him back to say yes (`v_offer`), and then to being caught practising (`v_practice`).

| Scene | Where | What it is |
| --- | --- | --- |
| `v_hall` | the Grand Entrance | "Who dusts it?" The maids' hearts are in the pantry, labelled; a cobweb with a chair in it |
| `v_bill` | cloister, behind the Marble Warden | The bill, which gets longer as it is read. He keeps his money in the candles |
| `v_larder` | the first cellar of the Undercroft | He is not frightened of Agnes, who is behind him |
| `v_chapel` | the first nave of the Royal Chapel | He is the voice of Heaven. Gribb does the thunder, on the good tray |
| `v_library` | the first aisle of the Stacks | The archivist has taken away his card |
| `v_two` | the first bench of the Laboratory | The lens has cracked and there are two of him. It goes well for nearly a minute |
| `v_bath` | aqueduct, behind the Leviathan | He is in the bath. The Leviathan was sitting on the plug |
| `v_bones` | ossuary, behind the Bone Colossus | The four thousand and twelve he lost in the fever year. Gribb wrote down the names |
| `v_roses` | conservatory, behind Mother Nettle | He asks after Lisandra's roses |
| `v_melt` | the way into the Foundry | It is too warm for the slide |
| `v_late` | clockwork, under the great dial | Whenever it strikes he goes back to the beginning. Straker finds out about the goose |
| `v_stars` | the leads of the Observatory | The slide has frozen, with his foot up. Where the light for all of this comes from |
| `v_storm` | the first of the Ramparts | He cannot make himself heard, and says what he likes; then the wind drops |
| `v_cap` | the first gallery of the Oubliette | The cap is on the lens |
| `v_offer` | keep, behind the Three Heralds | He offers Straker his family back. He does not shout |
| `v_practice` | the first font of the Throne Spire | He is practising the throne room, with Gribb as Straker |
| `v_chess` | the Stacks, among the portraits | One game, and the winner has the world. Nobody dies in it, so it does not end; then a king will not get up |
| `v_vases` | mirrors | "Strike me down!" He does, twice, and there were vases behind him. The third is a swan, and she made it |
| `v_sleep` | observatory | He was practising his stare and it got the better of him. Why Gribb stays. "Lisandra. The window is open." |
| `v_goose` | the deepest cell of the Oubliette | It was dug for one prisoner. It wants bread |

**In the city** he is only ever the great head (`lens: 'head'`): Straker does not see the small man before the castle gate.

| Scene | Where | What it is |
| --- | --- | --- |
| `v_crowd` | the Chain Market | He asks his people whether they love him. They have the one noise |
| `v_wanted` | the Barracks | The poster. "Hands are very hard." He drew all four thousand himself |
| `v_cold` | the Wharf | He abolished death. Dobody bedtioded colds |
| `v_boots` | the first street of Dukes' Redoubt | Forty feet of him in bronze, and the Duke has had it melted down for spoons. The boots are left |
| `v_duke` | behind the Duke | There is a dukedom going, and it comes with the mice |
| `v_grave` | the first of the Bone Yards | HERE LIES LORD BAKER. The mason has not cut "at rest" since he died |
| `v_titles` | the castle road | All his titles, before Straker may come nearer. One is crossed out |

### The rival: Lord Peregrine Ormolu, and Pomfret, his man

The Duke's son. White plate, gilt, a green cloak, a great deal of hair, and Noonday, a sword with an emerald the size of an egg that has
never hit anything. Eleven masters of the sword let him win. He is loud, generous and quite wrong, and Straker, Velscour and Pomfret all
know how it will end; Pomfret has packed for it. His voice is the hero's own kind, pitched up and rising at the end (`ormolu` in `VOX`).

| Scene | Where | What it is |
| --- | --- | --- |
| `r_met` | cloister, under the abbots, where both ways in from the Grand Entrance come together | He is warming up. "I beat every one of them." "They let me win." |
| `r_abbess` | chapel, behind the Hollow Abbess | He has slain her: he came in at the end. He offers Straker a gold piece and the bag |
| `r_elbow` | the ante-room of the Armoury | A practice suit is beating him three to nothing. "Keep your elbow in." The first thing he is ever told that is true |
| `r_list` | the first room of the Gallery of Mirrors | He meets Velscour, who has never heard of him, and slays a looking-glass. The two of them agree that somebody should say something |
| `r_ahead` | ramparts, behind the Wyvern | Why every room was empty: his father's people went ahead and cleared them, and they are lying here. The letter |
| `r_letter` | the first room of the Keep | By himself, writing to his mother. "Does it stop? Being frightened?" |
| `r_death` | the great stair of the Keep | One great knight, one straight thrust, with his elbow in. Velscour would keep him; he is asked, and says no |
| `r_home` | the foot of the Throne Spire | Pomfret takes him home. The IOU for one elbow, and the draughts |
| `r_robbed` | armoury | Bettany is in Pomfret's bag. He has known since the chapel, and would like her to take the heaviest |

Each needs only `r_met` before it and stops once he is dead, so a player who goes about the castle in another order loses scenes and never
hears one that makes no sense. What runs through it and must be kept straight: "they let me win"; "did you see?", "I saw"; the elbow; "very
good, my Lord", which is all anybody has ever told him; the Duke (if Straker has killed the lord of Dukes' Redoubt it is said, `sc_duke`);
the letter Pomfret cannot find the moment for; nobody went ahead of him, at the end.

### The people he meets

| Scene | Where | Who, and what it is |
| --- | --- | --- |
| `w_song`, `w_true` | cloister; spire | **Corin Lark**, who makes ballads and wants a rhyme for Straker. Later he has something to sing, and leaves the lies in |
| `w_candles`, `w_box` | undercroft; keep | **Bettany Locke**, burglar. She has planned this house for four years and will steal the one thing he cannot do without. She does |
| `w_word` | the Reading Room | **Master Pell** (the librarian) and **Pip**: a book sixty years late, and what "dawn" is |
| `w_scale` | laboratory | **Ansgar Pike**, who draws the charts, and why the castle is two miles high. He gives him one |
| `w_odo`, `w_stair` | conservatory; spire | **Sir Odo the Imminent**, who has been just about to go in for thirty-one years. He goes in |
| `w_lost` | menagerie | **Nell and Harke**, monster hunters. It is their anniversary |
| `w_horn` | ramparts | **Pip** and the horn that goes pfff |
| `w_keys` | oubliette | **Jory Tallis**: ninety-four keys, and the ninety-fifth lock |
| `w_sing` | aqueduct | **Ondine**, who does not sing |
| `w_verse` | ossuary | **Corin**, who has been playing since supper, because they stand still while he plays |
| `w_hunters` | menagerie, behind the Chimera | **Nell and Harke** find it dead already (it lies there: the boss's own painter, `SLAIN` in `packs/castlefolk.mjs`). Straker says that it was somebody with an axe |
| `w_supper` | the Keep, by the fire in the lord's own solar | **Tallis, Pip and Ondine** at table, and a fourth bowl. It heals him (`give`) |

Most of them are still there afterwards and have a word for him as he goes by (`stay`), until something in the tale moves them on (`until`).

### The foes who talk first

| Scene | Where | What it is |
| --- | --- | --- |
| `f_queue` | undercroft | A queue of the dead, for supper. He would like to get past |
| `f_choir` | chapel | They are short of a bass: a man in a scarf killed him |
| `f_scribe` | stacks | It is all being written down, unkindly |
| `f_mama` | laboratory | It has only just been made. "What do you eat?" "Mama." |
| `f_bits` | ossuary | He was three brothers and cannot stay up. They are not let lie down |
| `f_suit` | armoury | Osric, on inspection since midnight. It is still midnight |
| `f_bowl` | menagerie | The bowl says BISCUIT |
| `f_tea` | mirrors | Two dolls give him tea. There were three cups |
| `f_break` | foundry | They are on their break. He leans on the whistle |
| `f_sentry` | clockwork | A sentry that needs winding, with a list. "Height, please." |
| `f_sum` | observatory | The rime scholar, whose sum is perfect, waiting for the sun |
| `f_form` | oubliette | The turnkey's form |
| `f_caller` | keep | He is announced, through a speaking-tube. His lordship is out |
| `f_last` | spire | The last two. "Could you hit him? Not hard. For the look of it." |

| `f_word` | the Barbican | The sentry has forgotten the password. It was a fruit |
| `f_toll` | the Chain Market | One copper. Nobody has ever had one |
| `f_play` | the Rookeries | They are putting on "The Fall of Lord Straker", and he is too short for it |
| `f_post` | conservatory | The post: a letter a month from Gribb, all of them written in advance |

### The lords, before they fight

A lord may be spoken to on his own ground before he wakes. Each is said once; after it, or if he has died and come back, it is only the fight.

| Scene | Where | Who, and what it is |
| --- | --- | --- |
| `l_caldris` | the Gate of Phobos | **Caldris, the Red Vow**, the big red knight. He swore that a drawbridge would never fall, and he has been kneeling since |
| `l_warden` | the Grand Entrance | **The Gatewarden**: nobody comes through his gate. It is behind Straker. It was opened for him, for the draught |
| `l_hermit` | the Wharf | **The Slough Hermit**: nobody is in |
| `l_provost` | the Tanners | **The Lantern Provost**: a curfew until dawn, in a city that has none |
| `l_duke` | Dukes' Redoubt | **Duke Ormolu**, Peregrine's father, who paid not to be dead |
| `l_twins` | the Armoury | **The Twin Castellans**, who are not speaking. He stands between them |
| `l_glass` | the Mirrors | **The Reflection**: it is a bun |
| `l_heralds` | the Keep | **The Three Heralds** announce him, very nearly. If he has seen Ormolu fall, there is a name for the one they keep for funerals |

The Capstan Bull is not among them and says nothing.

They are the game's own foes and its own art. `K.loose` lets them go when the talk is over (they get the room's usual moment of grace first);
those marked `safe: 1` never fight; any other who only talked will if he strikes it.

### Building one

The head of `src/castlescenes.js` lists all that a scene may have (`at`, `near`, `man`, `mid`, `who`, `lamp`, `lens`, `after`, `when`, `flat`,
`dim`, `duck`, `stay`, `until`, `last`, `give`) and all that may stand on its stage. `dx` is measured from the middle of the stage toward the far side; if he comes from the
east the whole stage is turned about, so try both. `kit` in the same file is what a script is written with (`K.S`, `K.V`, `K.H`, `K.g`, `K.by(who)`,
`K.walk`, `K.act`, `K.man`, `K.head`, `K.out`, and so on), and says at each what it does. Things made for one joke and open to any: `K.down` / `K.up`
(Straker flat on his back), `K.seat` (Velscour's chair sent with him), `K.cap` (the cap on the lens), `K.ice` (he is held at one picture), `K.melt`,
`K.gust` (wind, and rain through a broken wall), `K.cap(2)` (the lens has been taken away), `K.sink` (a picture let down by so many px: his bath),
`K.topple` (the candle at Straker's elbow goes over, a real one), a `glass` prop (whoever stands before it is seen in it). A prop may be laid `front`
of everybody, go `with` somebody (Osric's visor), or be `fix`ed to the room whichever way he came (the hat behind the bars).

**A lord on the stage**: `{ lord: 1, tall, wide, dx, as, name }` in `who` (and `part`, `pre` for one of two or three: the Twins, the Heralds). The scene
must be `flat`. He is held asleep (`e.held`) until it is over, his arena's bars with him; then there is a breath (`breath`, 40 ticks; the Twins' is longer, for
Straker is between them) and he wakes as he always did, but for the line he would have said (`lordTick`, `lordRest`, `unhold`). Strike him, or go past him, and it
is a fight at once. `tall` is where his slip hangs; one whose head is near the top of the view has `side` (his slip hangs beside his mouth) and `top` (how much of him is to
be seen), and the view stands as high as it may with the floor still in it, and never moves for whoever is speaking (`lifted`). Clips that only make sense in the fight (an entrance, a visor shutting) do not run while he talks. `tools/lord_atlas.mjs` tells the checker his clips.

**New on the stage since**: a prop may be several pictures (`pics`, `per`; `step: 1` only while it walks; `turns: 1` turns with it: the goose); `K.pics(k, list, per)`
changes them; `K.strike()` has Straker really swing his own sword; `K.rest(k, clip)` leaves somebody at a clip (Corin at his lute); `glow: 1` for a dark room, where
the machine and he light a pool round themselves; `K.fore()` and `K.sit()` (Straker goes round behind whatever is laid `front`, and
sits down at it: he is drawn before it, `drawCastleFront`); `K.spray()` (the head sneezes: red light, in drops);
`K.shiver(k, n)` (a lord shakes where he stands); `K.view(dx)` turns the view to something that is spoken of (the drawbridge) and back; `lean` on a scene is Straker's own slip's,
and `high` lifts the great head's slips by so many px, off the thing he is speaking of. The things made for these scenes (the poster and its bare board, the titles, the boots, the stone and its
grave, the wig, the chess table, the vases, the swan, the goose, the supper, the sack, the toll booth, and what is handed over: a coin, a button, a crust, a candlestick) are painted by `tools/art/scene_props.mjs` into `sceneprops`.

**What is spoken of must be seen**, and be clear of the slip that speaks of it: `lean` on a line (0 to 1) says how much of its slip hangs on Straker's
side of the speaker. Nobody stands in anybody, alive or dead; a machine stands clear of the room's candelabra; and look from the west and from the east.

- **The art**: the castle's people are `tools/art/castle_people.mjs` on the hero's skeleton, their faces `tools/art/folk/heads_castle.mjs`; packs
  `folk_rival`, `folk_wander`, `folk_house` and `sceneprops`, all by `node tools/bake_packs.mjs castlefolk`. Look first, with no bake:
  `node tools/art/packs/castlefolk.mjs <out.png>` or `node tools/art/castle_people.mjs <out.png> [who ...] [clip=all]`.
- **Their faces are built on Straker's skull** (the owner's order, 23 December 2026: "make sure their faces are built like Straker's face"). Ten columns by eleven
  rows, column for column his: the ear at 8-9, a solid brow over the eye (12-14, row 4), the eye under it (white, then the dark, then a lit px), the nose a px
  proud at 15 on row 6, the mouth at 12-13 on row 8 with skin in front of it, a jaw with a corner to it, a neck as thick as his. What makes each one somebody is
  what is ON the skull (hat, hood, hair, beard, spectacles) and the jaw's length, never the features' places; a boy has the same eye and a row less of jaw.
  An entry may have `down` (a nod drawn by hand, where a hat or a whisker tears), `fold` (the row at which the crown parts from the face in a nod), `jaw` (only what
  is in front of this column drops when the mouth is wide), `plumb` (a beard hangs straight) and `faces` (a look laid over the level face: a smile with teeth in it,
  Ormolu's `sad`, `fond`, `laugh`). Put any new head beside his before it is baked.
- **When the rooms change under them**: a scene stands on a tile of a room, so a room laid out afresh, or given a scenario, can put it out. `check_scenes` and
  `check_scen` say so; move the scene, not the room (`node tools/scene_spots.mjs [area]` lists the free floors), and look at it from both sides. The room's machines
  (`src/gins.js`) stand still in a film, and what comes and goes (a jet, stakes in the floor) is put away until it is over; set nobody over a floor's stakes all the same.
- **Try one**: `?play=new&scene=<id>` (`&from=-1`: he comes from the east; `&seen=r_death,...`: as if he had been through those already) sets him down before it. With `scene=` only that one is played; a plain
  `?play=new` has none, so that shots and bots are not stopped.
- **See one whole**: `node tools/film_sheets.mjs <out.png> "scene=<id>"`.
- **Check them all**: `node tools/check_scenes.mjs` (0 faults): the room and floor are there, everybody stands on it and clear of doors, every clip,
  foe, prop, voice and colour exists, every line is short enough and keeps the rules. `LIST=1` prints the table.

### In the water

The Inverted Keep's three (`src/scenes/water.js`; `late: 1`: only once the journey has been to its end; `cold: 1`: a reflection and not a sending, so he is blue and no machine throws him) are Velscour's
reflection, who is everything the lord was not: civil, honest, and quite easy about being small. `w_host` (`inverted_1`) makes Straker welcome and owns who is in the throne room; `w_line` (`inverted_f`) listens at the door
while somebody practises what he will say, and lets fall how he fights; `w_chair` (`inverted_g`) is told that the chair is free. The talk with the other Straker, before the fight and after it, is in `src/foes/redo/other.js`
(`FIRST`, `LAST`), for he is a foe and carries his own. When `w_chair` has been played there is a plant on the throne.

### What the critics left

Two rounds, script, staging and play (`docs/CRITICS.md`). Everything they called a fault is put right. What is left is for whoever writes more:

- **Used enough**: "how long / how many", and then a dry number; "you are the meal"; Velscour cut off in the middle of a threat. No more of them.
- Pleasant, and no more than that, if one is ever to be written again: `w_keys`, `v_melt`, `f_form`, `f_bowl`.
- Of the last twenty-seven the script critic put `f_toll`, `v_cold` and `r_robbed` lowest ("none is bad") and `v_titles`, `v_sleep`, `l_glass`, `f_word` and
  `w_hunters` highest. An artist whose public is waiting for Straker to die is used up (`w_song`, `f_play`, `w_verse`); so is a stone, a pie or a baker.
- Corin's strumming hand hides a px of his strings on two frames of `play`; Pomfret has one light px at his cuff in `bow`. Nobody will see either.
- The whole set runs a little over an hour if no button is pressed. The Spire opens with about four minutes of talk in five rooms (`r_home`, `v_practice`,
  `w_true`, `w_stair`, `f_last`): put nothing more in it. No two scenes should stand in rooms next to each other with nothing to fight between them.

## Looking at a film

`node tools/film_sheets.mjs <out.png> "<query>" [w] [h] [cols]` plays one from end to end and lays out a picture for every line and
every long silence; it prints each line with its tick, how long it ran, how the world was left, and any error. `SKIP=1` presses
MENU all through. For a phone: `DPR=3 node tools/film_sheets.mjs out.png "prologue&touch=1" 844 390`.
