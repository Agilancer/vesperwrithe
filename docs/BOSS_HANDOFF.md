# Vesperwrithe: hand-off for redoing the bosses

First written 22 December 2026. **Brought up to date 27 December 2026**, so that a new session, on any account, can go on from here.
You have none of our conversation, so everything you need is here, in `docs/boss_handoff/` beside this file, or elsewhere in the repository.

**The job.** Redo the game's bosses ("lords") one at a time: new art, new animation, a better fight, and whatever his room then needs. Each finished boss is
its own pull request.

## 0. Where it stands

| | |
|---|---|
| Main lords redone | **24 of 24**, the Gaoler last (#802, 26 December) |
| Lesser lords of the Black Procession | **7 of 7**: the Cathedral Hound (#804), The Last Procession (#806), both 26 December, Throne Without a King (#809), The Siege Bride (#811), The Bell Diver (#815), The Unburied Giant (#817) and Maestro Malrec (#819), all five 27 December, each with his room |
| **Next** | **Nobody: every lord who is not a knight has been redone.** What is left is the small list each still owes (section 2) and a try on a real phone, an Xbox and a pad, with the sound on. Do not start any of them again without the owner's word |
| Half finished | Nothing. No branch, no loose files: all of it is on `main` |
| Go or wait | **Wait.** The owner's go (26 December, "Repaint their rooms to fit the theme of the boss/fight.") was for the seven, and they are done |

**First steps**
1. Read this file to the end.
2. Read `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`. It is the owner's own brief, sent again on 25 December with "Be sure to follow the directive so the art is perfect!" Follow it to the letter.
3. Look at both pictures in `docs/boss_handoff/pictures/`, then open the game on two or three finished lords (`?practice=oubliette`, `?practice=observatory`, `?practice=ramparts`). That is the bar now.
4. Set up (section 4), and lay out the workbench: `mkdir -p shots && cp -r docs/boss_handoff/workbench/. shots/`. Its own `README.md` says what each tool does.
5. Prove the set-up before you paint anything: the five-minute test at the end of section 4.
6. Read `CLAUDE.md`, `docs/BOSS_OVERHAUL.md`, and the painter and module of the Wyvern (section 5a): he is the newest and the clearest example.

---

## 1. The game and the owner

Vesperwrithe is a 2D pixel-art action RPG in plain browser JavaScript, with no build step. It must keep running on phones, with Bluetooth
controllers, and in the Edge app on an Xbox, where memory is short. The hero is Straker. All art is painted by Node scripts ("painters") under
`tools/art/` and baked into `assets/`. Nobody edits a picture by hand.

- Repository: https://github.com/Agilancer/vesperwrithe (public), main branch `main`
- The last three days' work was done in a cloud session on the branch `claude/tender-noether-1eencs`, with no computer of the owner's attached. Everything below runs there too.
- On the owner's computer: `F:\!   VESPERWRITHE\VesperWrithe Claude Files Redo` (three spaces after the `!`: always quote the path)

### What the owner has said, in their own words
These outrank everything else, this file included. Newest first.

| Date | Words | What it means for you |
|---|---|---|
| 26 Dec | "Repaint their rooms to fit the theme of the boss/fight." | The answer about the seven lesser lords, and the go for them. Each one's ordinary room is painted again to tell whose it is. |
| 25 Dec | "Finish this boss, push PR and merge, then pause. Be sure to update all handoffs." | Said during the Wyvern. The next lord waits for the owner's go. |
| 25 Dec | "Continue. Be sure to follow the directive so the art is perfect!" | With the whole directive pasted again (reference 1). |
| 23 Dec | "Do all of this, push PR and merge, then continue on with the other bosses." | Said of Velscour. Each lord is merged as soon as his checks pass, without asking again. |
| 22 Dec | "All the knights in the game have recently been redone in opus 5.6. Do not remake them." "Including knight bosses." | The same rule again. |
| 22 Dec | "You shouldn't touch ANY of the knights. They are already done." | No knight, lord or not, is yours. If a lord turns out to be a knight, leave him and say so. |
| 22 Dec | "They don't have to be exact replicas bro, just kinda similar vibe." | The same character at a glance; the details are yours. |
| 21 Dec | "OH THE BULL LOOK SIIIIIIIICK" | The Bull's new look is locked. It is also your bar. |
| 21 Dec | "I LIKED THE WAY THE OLD POACHER DUDES LOOKED. NOT EVERYTHING HAS TO BE GRUESOME." | No added gore, wounds or horror ideas the original did not have. |
| 21 Dec | "Remake all these. Make them more like the originals, but significantly updated with the 5.6 style and using the directive." | Said of four robbers, but it is the taste to work to. |
| 21 Dec | "Be sure to re-do all the art in the room with the bosses as well. Like all the texture assets and placement and what not, and add anything that might be needed asset wise." | Every boss is two jobs: the lord and his room. |
| 21 Dec | "Go through all of the old enemies now too. And re-do all the bosses with Opus 5.6 as well. Tone back on the number of agents." | Use Opus 5.6 and few helpers. |
| 21 Dec | "Don't forget to follow the DIrective to a T AND CRITIQUE AND ITERATE!!!" | The two critics are not optional. |
| earlier | "Be sure to show me before and after before you merge, but don't pause, keep going." | Send the picture, then carry on without waiting. |

The owner's first request also asked for unique attack and defence patterns, and for cloth that moves with physics.

---

## 2. Which bosses

### Already done: do not touch
- **The Capstan Bull** (`barbican`), with his room: [PR #629](https://github.com/Agilancer/vesperwrithe/pull/629).
- **The seven lords who are knights**: `cloister`, `hall`, `armoury`, `clock`, `keep`, `barracks`, `approach`. They belong to another session, which rebuilt them in
  [PR #628](https://github.com/Agilancer/vesperwrithe/pull/628). Leave alone their painters, modules and rooms, `tools/art/bosses/_knight.mjs`, `tools/art/bosses/_panoply.mjs` and `tools/art/foes/panoply/`.

- **Two more knights, by the owner's word above:** Caldris, the Red Vow (`caldris`, room `phobos_gate`) and Sir Odran, the Divided (`procession_17`, room `approach_4`). Their art is never touched. (Their fights were made harder on 29 December 2026, by the owner's word: `odran()` in `src/foes/procession.js`, `caldris` in `src/foes/vigil.js`; not a pixel of either moved.) The session that wrote this starts no boss at all.

### Redone with Opus 5.6, 22 to 26 December: do not begin these again
Files for each: painter `tools/art/bosses/<id>.mjs` with its `_<name>*.mjs` parts, fight `src/bosses/<id>.js`, atlases `boss_<id>` and any further ones named in his module's first lines.
His whole story (what was kept, what is new, what is gone, his numbers) is his line in the roster of `docs/BOSS_OVERHAUL.md`. The last column is work done after the critics' last round, **which no critic has seen**.

| id | Lord | Room | Pull request | Mended after the critics' last look |
|---|---|---|---|---|
| `chainmarket` | The Chain Duke | `chainmarket_e` | [#665](https://github.com/Agilancer/vesperwrithe/pull/665) | - |
| `cinder` | The Burnt Chandler | `cinder_h` | [#683](https://github.com/Agilancer/vesperwrithe/pull/683) | - |
| `rookeries` | The Plague Rook | `rookeries_9` | [#687](https://github.com/Agilancer/vesperwrithe/pull/687) | - |
| `boneyards` | The Row Warden | `boneyards_f` | [#694](https://github.com/Agilancer/vesperwrithe/pull/694) | - |
| `wharf` | The Slough Hermit | `wharf_d` | [#699](https://github.com/Agilancer/vesperwrithe/pull/699) | - |
| `tanners` | The Lantern Provost | `tanners_d` | [#703](https://github.com/Agilancer/vesperwrithe/pull/703) | - |
| `magesrise` | The Wardwright | `magesrise_e` | [#707](https://github.com/Agilancer/vesperwrithe/pull/707) | - |
| `dukesrow` | Duke Ormolu | `dukesrow_h` | [#711](https://github.com/Agilancer/vesperwrithe/pull/711) | - |
| `road` | The Sexton of the Vesper Road | `road` | [#714](https://github.com/Agilancer/vesperwrithe/pull/714) | - |
| `undercroft` | The Larder Butcher | `undercroft_13` | [#717](https://github.com/Agilancer/vesperwrithe/pull/717) | - |
| `chapel` | The Hollow Abbess | `chapel_1p` | [#721](https://github.com/Agilancer/vesperwrithe/pull/721) | touch-ups to her hands and hem; the critics never saw her in the choir as #720 painted it |
| `stacks` | The Last Archivist | `stacks_28` | [#737](https://github.com/Agilancer/vesperwrithe/pull/737) | how the Ledger swings round him as he turns |
| `lab` | The Homunculus Choir | `lab_2u` | [#747](https://github.com/Agilancer/vesperwrithe/pull/747) | four small touches |
| `aqueduct` | The Sluice Leviathan | `aqueduct_3f` | [#754](https://github.com/Agilancer/vesperwrithe/pull/754) | how it lies beached and leaves the stone |
| `ossuary` | The Bone Colossus | `ossuary_3y` | [#757](https://github.com/Agilancer/vesperwrithe/pull/757) | the slam's elbow; the ribs falling |
| `conservatory` | Mother Nettle | `conservatory_51` | [#761](https://github.com/Agilancer/vesperwrithe/pull/761) | three small touches |
| `alpha` | Vargan the Crownless | `menagerie_5k` | [#767](https://github.com/Agilancer/vesperwrithe/pull/767) | jaw as he lands, mantle over the drawn arm, the crown as it bounces |
| `menagerie` | The Chimera | `menagerie_5m` | [#772](https://github.com/Agilancer/vesperwrithe/pull/772) | the mane in one frame of the gallop |
| `mirrors` | The Reflection | `mirrors_66` | [#775](https://github.com/Agilancer/vesperwrithe/pull/775) | scarf at rest, his run, the talk before the fight |
| `foundry` | The Forge Tyrant | `foundry_6o` | [#782](https://github.com/Agilancer/vesperwrithe/pull/782) | five points of finish, one hit box, how he gets up |
| `observatory` | The Starless Seer | `observatory_7t` | [#787](https://github.com/Agilancer/vesperwrithe/pull/787) | shoulder mark, patch under the collar, the bell under his chin |
| `ramparts` | The Rampart Wyvern | `ramparts_8h` | [#791](https://github.com/Agilancer/vesperwrithe/pull/791) | the strafe (fire lit only where the jet lands, teeth shut over a man), the haunch in the air, the chin strike, the long horn, the wingtips |
| `oubliette` | The Gaoler | `oubliette_91` | [#802](https://github.com/Agilancer/vesperwrithe/pull/802) | the near arm as he winds up the hook, his open mouth, both hands on the cage he lifts off his head, a second heave at the snag, a breath more rest after three of his moves |
| `spire` | Velscour, the Dark Lord | `spire_a3` | [#679](https://github.com/Agilancer/vesperwrithe/pull/679) | - |

### The seven lesser lords of the Black Procession: all done
They stand in ordinary rooms, were painted together in `tools/art/foes/procession/lords.mjs`, and have all been redone. Each has his room's floor to himself (`BOSSES[id].field`; `node tools/check_muster.mjs` and `check_procession` hold it).

| id | Lord | Room |
|---|---|---|
| `procession_18` | Cathedral Hound: **done** (#804) | `chapel_15`, repainted |
| `procession_19` | The Last Procession: **done** (#806) | `ossuary_3v`, repainted |
| `procession_20` | Throne Without a King: **done** (#809) | `spire_9n`, repainted |
| `procession_37` | The Siege Bride: **done** (#811) | `ramparts_7v`, repainted |
| `procession_38` | The Bell Diver: **done** (#815) | `aqueduct_2w`, repainted |
| `procession_39` | The Unburied Giant: **done** (#817) | `approach_6`, its right part repainted |
| `procession_40` | Maestro Malrec: **done** (#819) | `mirrors_5o`, repainted as a theatre |

The owner said that their rooms were to be repainted too, to fit the lord and his fight, and they are.
**The Hound is the worked example of a lesser lord**: `src/bosses/hound.js`, `tools/art/bosses/_hound.mjs`, `_hound_clips.mjs`, `_hound_kit.mjs`, `procession_18.mjs`, `tools/art/packs/procession_18.mjs`; his room is `chapel_15` in `tools/art/castle/chapel.mjs`, its new furniture `tools/art/castle/houndwork.mjs`.
Mended after the critics' last look at the Hound (three rounds; both said he beats the old one): the steeple carried so that it sticks in a wall again, a forepaw up while he holds it high, the shake's box behind him, his shut eye and his lips curled up, a sadder eye, the light's shafts kept behind him.
**The Last Procession is the worked example of a lord who is several figures at once**: `src/bosses/procession.js` puts six men, a bier and what lies on it together a tick at a time (`e.co`), so each keeps his own step and any one can be cut out from under it; `tools/art/bosses/_cortege.mjs` (the men, the bier), `_king.mjs` (the king), `_cortege_clips.mjs`, `_cortege_kit.mjs`, `procession_19.mjs`; his room is `ossuary_3v` in `tools/art/castle/ossuary.mjs`, its new furniture `cortegework.mjs`. His tools are in the workbench (`cortege/`, `lords/procession_19.mjs`).
Mended after the critics' last look at him (three rounds; both said he and his room beat the old ones; the fight's critic approved, the art's asked for the first of these and would then approve): the cape laid down on his back while he sleeps, the sceptre swung down through level at his death, the crown held at his breast with his face clear of it, the candles that went out staying out till the bier is taken up again.
**Throne Without a King is the worked example of a lord who gets hold of Straker, and of one in whose lap somebody sits**: `src/bosses/throne.js` (`seat`, `unseat`, `holdAt`: Straker is moved to an anchor of the lord's own pose and shown in a still of his own, `p.pose = { anim, t }`; `front()` draws the lord's near arm and rail over him from a clip that holds only those parts, `seizeN`); `tools/art/bosses/_throne.mjs` (the chair, its hands, its crowns), `_sitter.mjs` (the king in it), `_throne_clips.mjs`, `_throne_kit.mjs`, `procession_20.mjs`; the room is `spire_9n` in `tools/art/castle/spire.mjs`, its new furniture `thronework.mjs`. The tools are in the workbench (`throne/`, `lords/procession_20.mjs`).
Learnt on the Throne: a tell needs `socket: true` in `F.telegraph` or its star is pulled in from the weapon's point to the body; a sweep's streak is laid on the blade's own point (the last word of a `smear`) and left out where the blade is seen along its length; a lord whose room has open doors must stop his own blows from knocking Straker out through one (`loose` in `throne.js`; `tools/lord_bots.mjs` now says `left`, not `won`, when that happens); a lord with `gentle: true` sheds nothing, and `check_carnage` holds him to it.
Mended after the critics' last look at the Throne (three rounds; both said it and its room beat the old ones, and both approved): the ring on the sword's point, softer dust where it lands.
How one of them is moved over: his module in `src/bosses/` keeps his id as its `area` and has the same `field` as his line in the cast; `remade` in `src/bosses/index.js` puts it in the place of the old principal; his atlases are `boss_procession_<n>` (listed in `REMADE` in `tools/bake_packs.mjs`); he has a line in `OWN` in `src/stagger.js`.
His old sheet (`assets/packs/foe_procession_<n>.png`) stays where it is: nothing in the game loads it any more, but `check_procession` still reads it. His words are in `src/lore.js` and his line in the cast stays, for other files read his place from it: if his `field` puts him anywhere else (half a tile counts), change `x` in that line to match. `node tools/check_procession.mjs` holds the two together; the Bride's and the Diver's did not agree when they were merged, and were put right with the Giant.
The nearest example for a big man on two legs is the Gaoler: `tools/art/bosses/_gaoler.mjs`, `_gaoler_clips.mjs`, `_gaoler_kit.mjs`, `oubliette.mjs`, and `src/bosses/oubliette.js`; his tools and move list are in the workbench (`oubliette/`, `lords/oubliette.mjs`).
**The Siege Bride is the worked example of a lord with a long cloth and a hollow gown, and of one who is another shape after half her life**: `tools/art/bosses/_bride.mjs` (the gown is a bell of three storeys she can sink into, `drop`; from half her life its bare hoops, with her legs inside them), `_bride_clips.mjs` (`hang`: the veil is a chain of fifteen links worked out tick by tick, pushed out by her back and the gown, and `lay` for a clip in which it is let down and not dropped), `_bride_kit.mjs`, `procession_37.mjs`; the fight `src/bosses/bride.js`; the room `ramparts_7v` in `tools/art/castle/ramparts.mjs`, its new furniture `bridework.mjs`. `bride/ways.mjs` in the workbench forces every move on a man who gives each its right answer (he must never be touched) and on one who stands still (he must be): copy its `ANS` for the next lord.
Learnt on the Bride: a lord whose body stays (`remains`) went on being counted as fighting, so that an empty life bar, the wide view and the lord's music came back when Straker walked up to the body; it was so for the Hound, The Last Procession and the Throne too, and is mended in the game itself (`over` in `src/main.js`; `src/world.js`, `src/enemies.js`, `src/ui.js`). A warning on the floor is kept in hand (`e.mark = F.rune(...)`) and put out when the blow lands. Sheer cloth over a face is told by folds that run unbroken from crown to hem across it, and by the face under it a step darker: light strands beside a mouth are a beard.
Mended after the critics' last look at her (three rounds; both said that she and her hall beat the old ones; the fight's critic approved, the art's asked for the first two of these and would then approve): the veil over her face, the bouquet's stems in a tight bundle, her weeping into the bouquet, the wish that has some life in it, the warnings that go out with the burst, the light on its smoke.
**The Bell Diver is the worked example of a lord with somebody else inside him, and of arms with no bones**: `tools/art/bosses/_diver.mjs` (`tentacle`-like arms laid from a root to a point with a way out, a way in and a curl: `ORDER` and `A0` in `_diver_clips.mjs`; the suit whole, worn by the beast, or lying in a heap, `slump`; the bell as hat, as weapon and as house), `_diver_clips.mjs`, `_diver_kit.mjs`, `procession_38.mjs`; the fight `src/bosses/diver.js`; the room `aqueduct_2w` in `tools/art/castle/aqueduct.mjs`, its new furniture `divework.mjs`. His tools are in the workbench (`diver/`, `lords/procession_38.mjs`): `sheets.sh` cuts every sheet the critics ask for out of the films.
Learnt on the Diver: what is hollow has to be told by a dark mouth with a lit rim, or it is an egg; an empty sleeve that slopes off a heap is a snout, and a heap with a snout is a dog: lay it flat and fold it. A face on a beast with no bones is two eyes a long way apart and folds that run round them, one side in shadow. A thing seen through a window is one shape and one bar, nothing more. Boxes follow the baked sockets (the head, the chest, the crown), and in a spin the point opposite the head as well. When a trap is sprung on a man who is standing in the middle of it, count the ticks he needs to walk out (2 px a tick): the three bells wanted 50 and had 34. A push that comes of the lord's guard (a blade bouncing off him) must hold to the walls like any other blow: it put a man in the doorway out of the room.
Mended after the critics' last look at him (three rounds; both said that he and his landing beat the old ones; the fight's critic approved, the art's asked for the first two of these and would then approve): the empty sleeve laid flat across the heap, the arm that fetches his bell drawn as one of his own arms, his hat inside his box as it goes back on, the anchor's smear that breaks up as the blow ends, a cleaner edge where the near arm crosses the sleeve.
**The Unburied Giant is the worked example of a lord who is a pair of hands, and then a face as big as the wall**: `tools/art/bosses/_giant.mjs` (one hand on real bones, four fingers of three joints and a thumb of two, set down by where a fingertip is to be, `{ to: [ahead, up, side], b }`, or bent joint by joint, `[a, b, c, spread]`; his arm is a picture of its own, laid UNDER the hand: `under: 'arm'` in `figurePack`, which any lord may use), `_giant_face.mjs` (the head painted once, his looks as poses of it, `FACES`; `EYES` alone laid over a calm face so that he can look about; one eye behind a hole, `PEEPS`; `glass` and `over` paint him as in a mirror and turn the picture round, so that he is lit from the left as the room is), `_giant_clips.mjs`, `_giant_kit.mjs` (the wall in pieces: the room is painted with the wall up, down and lying there, and what one has that another has not is the picture), `procession_39.mjs`; the fight `src/bosses/giant.js`: `e.hs` are his hands when there are two, and `back(ctx, e, sx, sy, F)` is the hook that draws what stands behind everybody (`drawFoesBack` in `src/foes.js`); `e.deck = { left, right, height }` is a floor that Straker can stand on, and goes up with him on it. The room `approach_6` is `wardedGate` in `tools/art/phobos/approach.mjs`, its new furniture `giantwork.mjs`, whose shapes (`gone`, `under`, `hole`, `inner`) cut his pictures as well. His tools are in the workbench (`giant/`, `lords/procession_39.mjs`).
Learnt on the Giant: a hand cut off at the cuff is a severed hand, however good it is: give it a forearm, a sleeve and an elbow, and let the end go out in the colour of what is behind it. A palm turned up is a dish seen from the side, or nobody would think of standing on it. A face lit from the wrong side is a sticker on the room. What stands in front of a face must be a step or two lighter than the face. A brow is tufts, and bare skin after them. A thing that is to fall has to give first: three pulls, each farther than the last, and it springs back. `F.telegraph(..., { ring: false })` when the move lays a mark of its own, or there are two. `zaps: 1` in a move list draws the boxes that are not `F.strike`'s; two deaths in one film kill a dead man.
Mended after the critics' last look at him (three rounds; both said that he and his room beat the old ones): the wall comes down in whole bricks and wedges, cut along its own joints (`JT` in `_giant_kit.mjs` reads them off the wall), each piece with a lit top and the thickness of the wall under it; the crown on his finger is a plain band, its points worn off; in death his fingers lie each a little more curled than the last, and his arm goes back up to his shoulder; the fist's box ends five ticks after it lands; the sneeze's box is as big as the sneeze; a fist that paper has beaten stays under the palm. The critics have not seen these again.
**Maestro Malrec is the worked example of a lord who is a puppet first, and then the man who worked it**: `tools/art/bosses/_puppet.mjs` (the king, deal, on ball joints, `mk` the places his strings are tied to; `behindCloth` lays the same body under a curtain: its relief pushes the pleats out, its crown makes points in them, and the pleats to either side go round him), `_malrec.mjs` (the Maestro himself, long and thin, a white face that is a mask), `_malrec_clips.mjs`, `_malrec_kit.mjs` (the curtain in three widths of pleat, the swan and the near half of it, `swanF`, which goes over whoever stands in it), `procession_40.mjs`; the fight `src/bosses/malrec.js`: `e.hd` are the hands with the cross, `strings()` ties them to him by `TIES` (one that is about to pull goes bright), and from half his life `e.yo` is the king's head on its string. The room `mirrors_5o` is `tools/art/castle/theatre.mjs`. His tools are in the workbench (`malrec/`, `lords/procession_40.mjs`).
Learnt on Malrec: a round thing drawn on a stage (a head on a string going round a man) is told to be going ROUND him by being drawn behind him for half of its way, and by a path as flat as a plate; seen edge-on it must also be at one height, so that it can be ducked. A thing painted at the back in the lord's own gold eats his gold: two steps down, plum in its shade, one glint. A body behind cloth is a nose, two shoulders, a knee and a pair of shoes under the hem; everything else is noise. What is cut out of board needs its thickness on one side and its stand behind, or it is only a bad picture. The mark for a landing is laid when the thing that throws him starts to brake, not when he is in the air. `K.glow(inside, box, fn, z)` in a painted room paints literal colours, where the mason's own light would brown them.
Mended after the critics' last look at him (three rounds; both said that he and his room beat the old ones, and both approved): the smear of the cut through the curtain, flat along its box; the bowled head, which rolls on the boards and no longer under them; the sun's smile clear of the sea, and its points joined to it; the edge of him behind the cloth. Still owed: on a phone the life bar covers his arm and the head when he is up in the moon (the mark on the boards and the sound are what tell).

Where the old ones still lie: size and place in `src/foes/procession_cast.js` (one line each, and still read), the old fights in `src/foes/procession.js` and `procession_arts.js`, the old paint in `tools/art/foes/procession/lords.mjs`. Nothing uses the old plates of Malrec's theatre (`src/foes/procession_sets.js`) any more; they were left where they are. Sir Odran (`procession_17`), who is painted beside them, is a knight: not yours.

**Beware of the word DONE.** In the roster of `docs/BOSS_OVERHAUL.md`, "DONE. (made again, December 2026 ...)" means the Opus 5.6 work. "DONE. (mechanic pass)" means only the pass before it: that is only the knights now, who are not yours.

---

## 3. What to read, and what wins when two rules disagree

1. The owner's own words (section 1), and whatever they tell you from now on
2. `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`
3. This file
4. `CLAUDE.md` in the repository (the house rules, long and binding)
5. `docs/BOSS_OVERHAUL.md` (the loop, the kit, the fight, and what each lord's own mechanic is)
6. For the room: `docs/ENVIRONMENT_ART_DIRECTIVE.md`, `docs/ART_BIBLE.md`, `docs/LEVEL_DESIGN.md`, `docs/HERALDRY.md`, `docs/MEMORY.md`

Three places where these disagree, already settled:
- **Light.** The directive says upper left. The engine's light (`LIGHT` in `tools/art/rig.mjs`) comes from the upper FRONT, the side the figure faces. Follow the engine.
- **Straker's size.** `docs/BOSS_OVERHAUL.md` gives the old Straker, 64 px. He was remade and stands 67 px. Use `docs/boss_handoff/reference/2_STRAKER_MEASURED.md`.
- **"Preserve existing gameplay."** The owner has asked for new attacks and defences, so adding moves is right. The old moves stay about as dangerous as they were.

Also in `docs/boss_handoff/reference/`: the lessons from 118 enemies (3), the critics' brief (4), and the Bull's two critiques and room plan as examples (5, 6, 7). Those were written for another workspace, so paths and
scripts in them that begin with `shots/` are not in the repository. On the owner's computer they can be read, never changed, under `F:\!   VESPERWRITHE\VesperWrithe Claude Files Redo\.claude\worktrees\foes-overhaul\shots\`.

---

## 4. Setting up

**In a cloud session** the checkout is yours alone, so no worktree is needed.
- **The branch** is the one your own session's instructions name (`claude/...`), not one you read in this file or in an old pull request. Use it for every lord, one after another: after a squash merge run `git fetch origin main && git checkout -B <your branch> origin/main`, and push the next one with
  `git push -u --force-with-lease=<your branch>:<its old head> origin <your branch>`.
- **GitHub**: the account must be connected to GitHub and able to WRITE to `Agilancer/vesperwrithe`. If a push is refused, say so to the owner at once, before a day's work is on a machine that will be thrown away. Only the REST half of `gh` works there (`gh api ...`); `gh pr` does not.
- **The machine is thrown away when it has been idle.** Commit and push at every stage worth keeping (the figure, the clips, the fight), not only at the end. A pull request comes only when he is finished.
- **What it needs**: Node 22, Python 3 with Pillow and numpy (`pip install pillow numpy` if they are missing), Playwright with Chromium (already there; never run `playwright install`), 6 GB of free disk. `git fetch --unshallow origin` if the clone is shallow. The game is served on the machine itself, so no other host is needed.
- **A command in the foreground is cut off after two minutes.** The tools here are written to finish inside that; run anything longer in the background and split it over the cores (four at most).
- Pull requests, commits and briefs to other agents are public. End them as your own session's instructions say, not with lines copied from an old one.

**The five-minute test** (any computer):
```bash
mkdir -p shots && cp -r docs/boss_handoff/workbench/. shots/
export NODE_PATH="$(npm root -g)" PORT=8470
(python3 tools/serve.py 8470 >/dev/null 2>&1 &); sleep 1
bash shots/mv.sh ramparts shots/try 8470 "idle,strike"                      # films two moves with their boxes: must print "no console errors"
bash shots/ramset.sh ramparts shots/try/bots "8470:ram:1 8470:masher:1"     # two fights: ram wins in about a minute, the masher dies
node shots/lordmoves_old.mjs oubliette_old shots/oubliette/old0 "flail" 0   # the old Gaoler: only on a checkout from before #802
```
Open the pictures and look. If all three work, everything else here will.

**On the owner's computer, never work in the main folder.** Several Claude sessions share it. Make a worktree of your own (Git Bash):

```bash
cd "/f/!   VESPERWRITHE/VesperWrithe Claude Files Redo"
git fetch origin main
git worktree add ".claude/worktrees/bosses" -b boss-oubliette origin/main
cd "/f/!   VESPERWRITHE/VesperWrithe Claude Files Redo/.claude/worktrees/bosses"
export NODE_PATH="$(npm root -g)" PORT=8470     # where Playwright is
python tools/serve.py 8470     # leave it running in the background
```

- For each later boss, make a new branch `boss-<id>` from a fresh `origin/main` in the same worktree, and push it at once so the other sessions can see he is taken. Never name a branch `<area>-remake`: that is how the room-art sessions claim an area.
- Ports 8431, 8447 and 8448 are in use by the enemy session, and several others between 8410 and 8497 by other sessions. Before you trust a port, check that it serves YOUR files.
- `cd` with the full quoted path in every command. The working folder tends to jump.
- On another computer: a full `git clone` (not a shallow one), Node, Python 3, the GitHub CLI signed in, and Playwright with Chromium. `NODE_PATH` must point at the folder Playwright is in.
- Put your own pictures and notes in `shots/` inside your worktree. Git ignores that folder.

---

## 5. How to do one boss

**Before you start.** Run `git log origin/main -- src/bosses/<id>.js tools/art/bosses/<id>.mjs src/areas/<id>.js`. If someone has changed them since this was written, read what they did first.

1. **Know the original.** Read his painter and module whole, his line in the roster, his words in `src/lore.js` and his page in `src/bosses/responses.js`. Film him as he is now:
   `node tools/boss_sheets.mjs shots/<id>_old <id>`.
2. **Write down the plan, briefly.** His silhouette, the parts of each large area, his materials, two or three bright accents, one new attack, one new guard, and the room's idea in two sentences.
3. **One still, then stop and look.** Paint only his resting pose and his main attack's held wind-up. Lay out Straker, the old lord and the new one on one ground line at 1x and 4x. It must plainly beat the old one at 1x. If not, paint it again.
   Do the same for the room: the view he has as he walks in, old beside new. Send both to the owner and go on unless they object.
4. **Animate.** Every clip through the whole body: wind-up held, strike, impact, follow-through, recovery. Chains, cloth, hair and straps lag and settle.
5. **The fight.** Keep his own mechanic. Add at least one new attack and one new guard that come out of who he is. See section 6.
6. **The room.** See section 7.
7. **Bake, film, look, fix.** Judge pictures, never code.
8. **The two critics**, each a separate fresh agent who sees rendered pictures and never edits: one for pixel art and anatomy, one for animation and combat. They judge the lord and the room together. Merge both lists into one, fix, and send back only what changed. Up to three
   rounds, until both approve. `docs/boss_handoff/reference/4_THE_TWO_CRITICS.md` is the brief we used; adapt its paths.
9. **Checks** (section 9), **before and after to the owner**, **pull request**, **merge** (section 10).

### 5a. How the new lords are built (since the Row Warden)
- **The solids engine.** `tools/art/bosses/_solid.mjs` (cones and ellipsoids melted together on a depth buffer, lit by the one light, every pixel one ramp colour) and `_figure.mjs` (paints a list of poses on all four cores, packs them, writes the anchors).
  Cloth and skins are sheets of threads worked out tick by tick (`sheet` in `_seer_cloth.mjs`, `_wyvern_rag.mjs`).
- **Four files a lord**: `_<name>.mjs` the figure (bones solved from a pose, then its solids and hides), `_<name>_clips.mjs` the keys, `_<name>_kit.mjs` what leaves him (fire, dust, smoke, broken stone), `<id>.mjs` the bake. The Wyvern's four are the ones to read.
- **A clip** is a list of `[pose, ticks, pictures on the way, ease, key name]`. The fight reads pictures by those key names (`at(F, e, 'hit')`), never by number, so frames can be added without breaking it.
- **Two or three atlases.** One is at most 2048 x 2048 and his body fills one or two. The rest are lazy packs (`tools/art/packs/<id>.mjs`, listed in `tools/bake_packs.mjs`) that the module asks for with `F.need`. `put()` in the module picks the atlas by the clip's name.
- **`e.kind`, `e.outline` and the crimson rim belong to the game**: it calls a lord's `draw` four more times for the rim, so draw only his body then.
- **A lord whose `e.y` goes past the foot of the room is killed by the game.** The Wyvern goes behind the wall by `e.sink`.
- **A lord who stays where he fell** has `remains: true` and must not call `F.gone(e)`.
- **Up high is an answer to some blows.** The shared recipe calls a bolt down on a man who stands high for four seconds; set `e.perchT = 0` while high ground is the way out.
- **Hold the picture to the box.** Film with the boxes drawn (`shots/mv.sh`) and look: the head, not only the trunk, belongs in the green box when it hangs low, and a floor burns only once the fire has reached it.

### What the critics fail most often
Check these yourself first. Every one has been sent back more than once.
- A thing held in the jaws in line with the muzzle reads as a beak, and one standing up from it as a horn. Lay it across: its butt end on the near side of the mouth, the muzzle and the black nose drawn over it.
- A blow that is meant to be ducked, with its box lower than 38 px off the floor (a crouching man is 34).
- Something that burns, falls or comes up where there was no mark for it, because the mark was only drawn at the start of the move.
- A pose changed late in the work that quietly shortens his reach: film again whatever depends on it (the steeple stopped sticking in the wall).
- A blow's box reaches past the drawn weapon, or lasts after the blow is spent.
- Two wind-ups with the same silhouette. Hold each as a black shape beside the others.
- Only the legs move in the walk, or a planted foot slides.
- The last frame of a death is a different body from the one that fell.
- Smears drawn as fat wedges or a second blade. Keep them thin, hard-edged, tapering, and lying on the weapon's real path.
- Rigid things (iron, skulls, wood) change size between frames.
- One "sticker" head used in every pose. Draw at least three.
- Big areas of one flat tone. A 200 px figure needs more parts, not bigger pixels.
- Fists, arms or a weapon crossing the face.
- One picture sliding for a third of a second. A skid, a hang or a skim needs its own short loop.
- Fire, dust or a mark that is there before what made it, or a mouth gaping with nothing coming out of it.
- A part cut flat where a wall or the floor should hide it; a wing or a claw passing below the floor's edge.
- A haunch or shoulder outlined as a ball. Run the muscle into the next form (the thigh into the root of the tail) and the ink goes with it.
- Seen from in front: arms like even pipes, a horn with no dark side.
- Fire in an open mouth drawn as a ball: it reads as a red nose. Draw a dark mouth, lit from low down in the throat.
- Tally marks struck through read as a cross, or worse. Lay the cuts side by side, with a clear pixel between them.
- A muscle set in a frame that is not square: when the joint folds sharply it stands up as a spike. Square the frame to the bone first.

---

## 6. The fight

- **About as hard as now.** Keep his life, damage, reach and speed unless you tell the owner. Measure old and new with `lord_bots.mjs`.
- **Every blow has a clear way out**: duck, slide, jump, step away or strike something. The picture must show which. Straker's body is 54 px high standing, 34 crouched and 22 sliding, and a jump lifts his feet about 70.
- **If the art grows, the boxes must not.** On the enemies, 41 of 129 old blows lost a dodge this way and had to be repaired.
- **Wind-ups are never shorter than they were.** The engine holds a marked blow 10 ticks (20 for a heavy one), so time it in play, not from the frame table.
- **A guard ends by its own clock**, whatever hits it. Heavy blows break it.
- Straker now hits from further off (his sword's blow reaches 70 px), so a guard that watches for his blow must work from there.
- Many lords share a recipe in `src/bosses/openings.js`: they are hurt in full only in a window after their own attack, shown by an open gold ring over them (`openMark`). Keep it. The four-pointed glint is for a blow about to come, and for nothing else.
- A lord has `touch: 0` unless his design needs contact.
- `docs/BOSS_OVERHAUL.md` lists patterns that are worn out across the roster (ripples along the floor, things falling from the vault, front guards, volleys). Do not add another of those.
- If you add, drop or reorder frames, fix every frame number his module reads.

---

## 7. The room

**All eighteen arenas that were still laid from the old pieces were painted whole on 23 December (#720)**, the Gaoler's among them, each round its OLD lord. Keep that room and change only what the new lord needs (section 6 of `docs/CASTLE_ART_HANDOFF.md`
says what must stay dark, thin and clear of the ledges). What follows is for a room that has to be made from nothing, such as the lesser lords' if the owner says yes.

Redo all of it: wall, floor and its edge, ceiling, pillars, door surrounds, ledges and what holds them up, the centrepiece, the light, the props. Then add whatever is missing.
- **Tell whose room it is.** The Bull's is the winch-house, with the capstan he was chained to. `docs/boss_handoff/reference/7_example_bull_room_plan.md` shows how it was planned.
- **The fight comes first.** Walls stay quieter than the lord and Straker. Nothing looks like a ledge, a hazard or a foe unless it is one, and nothing stands in front of a wind-up.
- **The floor, ledges, rings and doors the fight uses stay where they are.** Some lords lay their own ground when they wake: read the module.
- Frame it for the first view as he walks in, and check a phone's narrower view.
- Nothing hangs from nothing, no wind indoors, and no candle light baked into the wall.
- Velscour's V belongs in the city and the castle, painted from `tools/art/heraldry.mjs`, never in Bellmourn or the Gallowswood. Nothing of Tessariel's belongs on his ground.
- `src/roomedits.js` holds edits the owner made by hand. Never edit it, and never paint over their placement.

**How the Bull's was built, as a pattern to copy.** `tools/art/barbican/arena.mjs` and its `_arena_*.mjs` parts paint the pieces, and `winchHouse()` in `src/areas/barbican.js` lays them. The city's other districts were repainted on 22 December with their boss rooms left as they were for this work: in
`src/areas/chainmarket.js` look for `dukesHall` (done since: it is painted whole, `tools/art/phobos/dukeshall.mjs`), in `cinder.js` for `chandlersHall`, in `dukesrow.js` for `dukesGarden`.

---

## 8. Commands

Run from your checkout, with `NODE_PATH` and `PORT` set and your server running. Replace `<id>`.

**From the workbench** (copied into `shots/`, which git ignores; its `README.md` has the whole list):

| What | Command |
|---|---|
| Look at poses with no bake (seconds) | `bash shots/ramparts/four.sh 3 -170,-230,340,260 "0 rake:6,7" "1 hover:4"` (copy the folder for a new lord and change the names in it) |
| Bake one of his sheets | `node shots/bakelord.mjs <id> 0` (his first), `node shots/bakelord.mjs <id> 1 <part of a pack's name>` (the others) |
| Film chosen moves, plain or with every box drawn | `bash shots/mv0.sh <id> shots/<id>/new0 8470 "idle,strike" "rake"` / `bash shots/mv.sh ...` (up to four browsers at once; what a move is lies in `shots/lords/<id>.mjs`) |
| Seven bot fights in half a minute each | `bash shots/ramset.sh <id> shots/<id>/bots "8470:ram:1 8470:ram:2 8470:masher:1 8470:parkL:1"` |
| Whole fights by script, three screens, with every room and the memory walk | `bash shots/checks_long.sh <id>` |
| The quick checks, four at a time | `bash shots/checks_quick.sh` |
| Merge main when `art.json` clashes | commit first, then `bash shots/merge_main.sh`, then commit |

**The project's own:**


| What | Command |
|---|---|
| Bake the lord (about a minute) | `node tools/bake_packs.mjs boss_<id>` |
| Bake only his room's own pieces | `node docs/boss_handoff/scripts/bake_arena.mjs <id>` |
| Film the fight and make the review sheets, new beside old | `node tools/boss_sheets.mjs shots/<id> <id> origin/main` |
| Balance: win rate, time, his biggest hit | `node tools/lord_bots.mjs <id>` |
| Do his feet slide | `node tools/foot_slip.mjs lords <id>` |
| Does he die cleanly | `node tools/roster.mjs shots/roster none <id>` |
| A still in the real fight (he must be walked toward the lord; try `down:right` if he starts at the left) | `node tools/shot.mjs "practice=<id>" shots/a "wait:30 down:left wait:100 up:left wait:40 shot"` |
| The same at phone size | `node tools/shot.mjs "practice=<id>&touch=1" shots/b "wait:30 down:left wait:100 up:left wait:40 shot" 844 390` |
| The whole room as one picture | `node tools/overview.mjs <room id> shots/room.png` |
| His death, tick by tick (no black flash) | make the folder `shots/r2`, then `node docs/boss_handoff/scripts/_lorddeath.mjs <id>` |

- **The film (`boss_sheets.mjs`) stops short on lords who are shut most of the time.** The workbench's `mv.sh` puts a lord into the move you name, so use that. Tried on 22 December with the Chain Duke, the Burnt Chandler and the Plague Rook, `boss_sheets.mjs` ended with "NOT DEAD" and never showed their second half. The Larder Butcher filmed to his death. Part of the cause is that its scripted
  cuts land while the lord is shut (`src/bosses/openings.js`); setting `e.openT = 60` just before the tool's two `FO.hitFoe` calls gets the Chain Duke as far as his change of phase, but not to his death. I did not find the rest. `_lorddeath.mjs` does bring the Chain Duke
  down, so start from how it plays. `roster.mjs` also reports `killed false` for him today, for the same kind of reason.
- `foot_slip.mjs` printed nothing for the Chain Duke and the Burnt Chandler. No line means nothing was measured, not that the feet are good. Judge the walk from the film.
- Practice mode refuses only the Bull. To see him: `?play=new&room=barbican_c`, then walk left.
- `tools/shot.mjs` must print `no console errors`.

### Traps
- **`node tools/art/arealib/bake.mjs <area>` empties `assets/<area>` first** and does not know about arena pieces, so it deletes them. It would wipe out the Bull's room. Use `docs/boss_handoff/scripts/bake_arena.mjs` for arena pieces. If you must run the other one, look at `git status` afterwards.
- Never run the whole `tools/bake.mjs` for one boss.
- `assets/art.json` is a single long line, so git cannot merge it. Get the three versions with `git show :1:assets/art.json`, `:2:` and `:3:` into files, then run
  `python docs/boss_handoff/scripts/_merge_art.py base.json yours.json main.json assets/art.json`. Where both changed one entry it takes main's and says so: bake your lord again afterwards.
- Do not edit shared kits: `_forge.mjs`, `_phobos.mjs`, `_relics.mjs`. Other lords are baked from them. Put what you need in your own painter.
- Rooms that are painted whole (`tools/art/rooms.mjs` lists them) must be baked again with `node tools/bake_rooms.mjs <room id>` if their layout changes.
- One picture may be at most 2048 px on a side.

---

## 9. Checks before every merge

`bash shots/checks_quick.sh` runs these four at a time (two minutes). All of them passed on 25 December.

`check_castle` `check_phobos` `check_doors` `check_flags` `check_scen` `bake_stairs` `check_materials` `check_vigil` `check_kit` `test_lore` `test_original_lords` `test_attack_art` `test_encounter_art` `test_encounter_pixels` `test_encounter_rigs` `check_enemy_techniques` `check_comments`
`check_town_palette` `check_town_lines` `check_ringviews` `check_panoply`
(each is `node tools/<name>.mjs`; `bake_stairs` without `--write` only reports)

And, new since this was first written: `check_faces` (put him in one of its three lists), `check_scenes` and `check_muster`, and the four that guard the books made from the game: `node tools/bake_hunt.mjs --check` (ordinary foes, no lords), `node tools/check_feats.mjs`,
 `node tools/bake_races.mjs --check`, `node tools/bake_night.mjs --check`.

Then the slow ones, in the background: `node tools/check_rooms.mjs all` (every room clean) and `node tools/mem_walk.mjs all 2` (memory must level off). `bash shots/checks_long.sh <id>` runs both, and a whole fight on three screens, in four minutes.

`node shots/airkill.mjs <id>` kills him on the ground and in the air, `node shots/killin.mjs <id> "<move>:<state> ..."` in the states you name, and `node shots/after.mjs <id> <room id>` comes back to the room afterwards: his body must be where it should, the doors open, and he must not come again. `node shots/leave.mjs <id> <room id>` walks out by each door with real keys and comes back in.

Then play it: a whole fight to his death, both phases, leaving by both doors, at 960 x 540 and at 844 x 390 with `touch=1`, with no console errors.

**Nothing is let off any more:** `check_portents`, `check_carnage`, `check_wake`, `check_glutton` and `test_weapon_slots` were mended on 26 December, and `check_hung` reports 0. One that fails is your doing. `check_foe_nav` is a survey, not a gate: on 26 December 56 of 349 kinds stopped on some course (lords, rooted ones and lurkers among them). Give it its kinds in four lists run side by side: all at once takes minutes and prints nothing till the end.

---

## 10. Pull request and merge

1. Send the owner a before-and-after of the lord and of the room, at exact pixels. Do not wait for an answer unless they object.
2. One pull request per boss. Say in plain words what changed in the lord, the fight and the room, what was checked, and **what was not tested** (a real phone, a controller, the Xbox, sound by ear).
3. Fetch main again just before merging. If it moved, merge it in, bake again and rerun the checks it touches.
4. Merge with `gh pr merge <number> --squash`, or in a cloud session, where only the REST half of `gh` works, `gh api -X PUT repos/Agilancer/vesperwrithe/pulls/<number>/merge -f merge_method=squash`. Do not turn on auto-merge.
5. In the same pull request: his line in the roster of `docs/BOSS_OVERHAUL.md`, the tables in sections 0 and 2 of this file, and the lords' paragraph at the head of `docs/HANDOFF.md`.

Get the owner's go-ahead for pushing and merging in your own conversation. The opening message in section 13 gives it.

---

## 11. Rules that must not be broken

- **Never use a paid generator** (Tripo, Meshy, Blender's `generate_3d`, or any other) without the owner's yes to that exact call. Give the tool, its main options and the estimated credits first. All the art so far is painted by our own scripts.
- Never put the owner's name, email or other private details into anything sent outside.
- Never delete or overwrite files you did not make. Never use a bare `git stash`: all the worktrees share one stash.
- Stop only programs you started.
- Colours come only from the master ramps in `tools/art/palette.mjs`. No rotated or scaled bitmaps, no soft edges, no single-pixel noise.
- Do not thin out the ordinary foes or their numbers. Those are the owner's.
- The dead claw up only out of earth.
- Keep every lord's name, story and spoken words. The Bull never speaks.

## 12. Working with the owner, the other sessions and the allowance

- The owner likes short, plain messages, pictures more than words, and steady progress without questions. Ask only when a choice is truly theirs.
- Say plainly what is not finished or not tested. If a new version does not beat the old one, keep the old one and say so.
- **Other sessions, as of 25 December:**
  - the enemy session: ordinary enemies, still at work (`docs/ENEMY_HANDOFF.md`);
  - the knight session: all the knights and the seven knight lords, finished;
  - the room-art sessions: the areas and all the arenas are painted (`docs/CASTLE_ART_HANDOFF.md`). A remote branch `<area>-remake` that is not yet merged means that area is being painted right now;
  - a session adding places (the Hanging Gardens, the Drowned Quarter, the Whispering Mines). None of their rooms holds a lord.
- Main moves several times a day. Merge it just before you open the pull request and again just before you merge.
- **Keep it lean.** One boss at a time. At most two painters at once (one for the lord, one for his room), then the two critics. Give each a short brief that names the files, so it need not search. Have them crop pictures before looking, and never read a file twice.
- **What one lord costs, roughly:** three to six hours by the clock from one merge to the next, three rounds of the two critics (six short agents), and about 1,000 to 1,500 painted pictures in two or three atlases.

### Known, and left alone
- **On a phone the life bar covers the head of a tall lord** when he stands up straight (the Chimera, the Reflection's Long Man, the Forge Tyrant, the Seer, the Wyvern in the air). The bar and the camera are shared by every lord, so nobody has changed them. Moving the bar for tall lords is a good
  small job, if the owner wants it.
- **Some blows still take more than 15 % of his life** (the Abbess, the Archivist, the Choir, the Leviathan, the Colossus, the Forge Tyrant): old strengths, left as they were.
- **Vargan and some of the Seer's fights are easier for the plain masher** than the target of one and a half lives.
- The first bolt that answers a man who stands still does almost nothing against high armour (`blow` in `src/bosses/openings.js` learns the armour from it). Shared code, not changed.
- **Never tested by anybody:** a real phone, an Xbox, a controller, sound by ear.

---

## 13. The prompt for the next session

The whole prompt, ready to paste into a new session on any account, is [`docs/boss_handoff/PROMPT.md`](boss_handoff/PROMPT.md).

**That long one was written for the Gaoler, who is done.** For the lesser lords its rules, set-up and way of working still hold; put the lord's name in the Gaoler's place. The short one:

> In the Vesperwrithe repository (https://github.com/Agilancer/vesperwrithe, branch `main`), read `docs/BOSS_HANDOFF.md` to the end and do exactly as it says. This message is the go for the lesser lords of the Black Procession who are left, one at a time, a pull request each. Repaint their rooms to fit the lord and his fight. Follow my directive to a T, critique and iterate. Show me before
> and after pictures, and don't pause for an answer. You may push, open a pull request and merge once the checks pass. Never use a paid generator without asking me first.

### What the owner has answered (27 December 2026)
1. Stevie the Stronger has brown, curly hair and hazel/green eyes; Lily Belle the Veiled has straight brown hair and bright icy blue eyes. Both are painted so (`tools/art/folk/heads.mjs`).
2. The credits end on a dedication to the two of them and a picture of them with Straker (`CARDS` in `src/ending.js`, `tools/art/family.mjs`). Nothing is waiting for an answer now.
