# The workbench: how the lords were looked at, baked and measured

These are the small tools the lords of 22 to 25 December were made with. They are not part of the game and nothing calls them. Git ignores `shots/`, so copy them there and work on the copies:

```bash
mkdir -p shots && cp -r docs/boss_handoff/workbench/. shots/
export NODE_PATH="$(npm root -g)" PORT=8470
python3 tools/serve.py 8470 &        # everything that films or plays needs the game served on this port
```

Run every one of them from the root of the checkout. They use `python3` with Pillow, and the Playwright that is installed globally.

## For any lord
| Tool | What it does |
|---|---|
| `bakelord.mjs <id> 0`, `bakelord.mjs <id> 1 <filter>` | bakes his first atlas, or those of his other packs whose name contains the filter, into `assets/`. One bake at a time, and no filming while one runs |
| `bake3.sh` | all three of the Wyvern's, one after another (change the id and the filters) |
| `lordmoves.mjs <id> <out dir> "<moves>" [0]` | puts the lord into each move listed in `lords/<id>.mjs` and lays the real game's pictures out in a strip. Blow boxes red, fire that burns orange, his body green, Straker blue; a last `0` draws none. `INV=1` keeps Straker from being hurt |
| `mv.sh`, `mv0.sh <id> <out dir> <port> "<moves>" "<moves>" ...` | the same, each list in a browser of its own (four at most), with and without boxes |
| `lordmoves_old.mjs` | the same for the lord as he was: serve a checkout of the old commit on another port, and give it `lords/<id>_old.mjs` |
| `ramset.sh <id> <out dir> "<port>:<bot>:<seed> ..."` | bot fights through `tools/lord_bots.mjs`, four at once. `ram` cannot die and never dodges: he should lose his life more than one and a half times over in 40 to 110 seconds. The others are `masher hopper parkL parkR idle reader` |
| `fight3.mjs <id> <w> <h> <touch> <out>` | plays a whole fight by script to his death and says which states he went through, and any console error |
| `airkill.mjs <id>` | kills him on the ground and again in the air, and waits for the end of him |
| `killin.mjs <id> "<move>:<state> ..."` | puts him into a move by `e.force` and kills him in the state named (`strafe:pour stoop:dive`). "never" with a list after it means the blow was turned: a lord whose guard is shut keeps his last point of life, which is a rule and not a fault |
| `after.mjs <id> <room>` | comes back into the room after he is dead |
| `leave.mjs <id> <room> [x]` | beats him, walks out by each door with real keys and comes back in (`x`: where Straker must stand for a lord of the Procession to wake). A wall that wants a relic stops him: that is the room, not a fault |
| `entrance.mjs` | the first view of him as Straker walks in |
| `checks_quick.sh`, `checks_long.sh <id>` | the project's checks, four at a time; every room, the memory walk and three whole fights |
| `checks_more.sh` | the checks the first list leaves out |
| `sky1.mjs <name>` | bakes one strip of a sky (`SKIES` in `tools/art/phobos/skyline.mjs`) and its line in `assets/art.json` |
| `merge_main.sh` | merges `origin/main` with `assets/art.json` taken entry by entry and `assets/whole.json` room by room. Commit your own work first, and commit again after |

## The Wyvern's own (copy the folder for the next lord, and change the names inside)
| Tool | What it does |
|---|---|
| `ramparts/four.sh <scale> <crop x,y,w,h> "<sheet> clip:i,j ..." ...` | paints chosen pictures with no bake and lays them beside Straker: `shots/ramparts/c4.png`. The quickest way to judge a pose |
| `ramparts/fits.mjs <sheet>` | how full a sheet will be before it is baked |
| `ramparts/kitlook.mjs <names>` | the loose pieces: fire, dust, stone |
| `ramparts/cells.py` | chosen cells of a film, cropped and enlarged |
| `ramparts/sheets.py`, `ramparts/phone.mjs` | the critics' sheets, and what a phone shows |
| `ramparts/ba.py` | the before-and-after picture for the owner |
| `ramparts/trace.mjs` | what hit Straker, when and from where, tick by tick |

`briefs/` holds the words the two critics were given in the first round and in the last. `lords/oubliette.mjs` is the Gaoler's move list and `oubliette/` his tools: `look.mjs` (any pose as a still, no bake), `sheets.py` and `phone.mjs` (the critics' sheets, a phone's view, a desk's), `killstate.mjs` (kills him so many ticks into a state), `before.py` and `ba.py` (the owner's pictures). The `_old` ones film the lord as he was, on a checkout from before he was made again.

`lords/procession_18.mjs` is the Cathedral Hound's move list (with `biteduck`, `tolljump` and `stickduck`: Straker, unprotected, getting out of three blows by himself, which the critics always ask to see) and `hound/` his tools: `many.py <out> <zoom> <columns> "@clip:i" "@2clip:i" ...` (any poses side by side with no bake, `@2` from his second sheet; it runs `one.mjs`, four at once: the quickest way to judge a pose), `sheets.py <films> <boxes> [group ...]`, `view.mjs` (the room as a player sees it), `phone.mjs` (six moments on a phone), `kill.mjs <id> "<move>:<state> ..."` (`killin.mjs` for a lord of the Procession, who stands in an ordinary room and keeps his state in `e.state`), and in `briefs/` the words the critics were given in all three rounds.

`lords/procession_19.mjs` is The Last Procession's move list and `cortege/` his tools: `look.mjs <out> <zoom> <columns> clip[:frames] ...` (poses with no bake), `kitlook.mjs <out> <regex> <zoom> <columns>` (the loose pieces, no bake), `cat.py <out> <columns> name:a-b[/step],...` (run in a film's folder: chosen frames on one sheet at the size a critic can read, 400 x 225 a cell), `line2.py <out prefix>` (old, new and Straker on one ground line at 1x and 4x, from the baked atlases), `zoom.sh`, `kill.mjs <id> "<move>:<state>:<half> ..."` (kills him in each state of each half), and in `briefs/` the critics' words. `lordviews.mjs <area> <dir> "<moves>" 0` keeps whole screens as a player has them (`VW= VH= TOUCH=1 DSF=3 KEEP="swing:10 smite:9"`).

`lords/procession_20.mjs` is Throne Without a King's move list and `throne/` its tools: `look.mjs <out> <zoom> <columns> clip[:frames] ...` (poses with no bake), `look2.mjs <out> <zoom> <columns> clip:frame:heroFrame:dx:dy ...` (the same with Straker in the seat, between the chair and its near side), `kit.mjs <prefix> <out> [zoom]` (loose pieces, no bake), `room.sh <out> <crops>` (bakes the room and shows it), `kill.mjs "<move>:<state>:<phase> ..."` (kills it in the middle of a thing: it must come to rest, and Straker must be let go of), `line.py` (old, new and Straker on one ground line). `lordviews.mjs` takes `KEEP="move:cell ..."` for whole screens of chosen frames.

`lords/procession_37.mjs` is The Siege Bride's move list and `bride/` her tools: `look.mjs`, `still.mjs`, `kit.mjs`, `room.sh` and `line.py` as for the Throne, and `ways.mjs [move,...]`: every move forced on a man who gives it its right answer, from near and far and on both sides (TOUCHED means that a blow has no fair way out, or that the answer in `ANS` is wrong), and on one who stands still (harmless means that it cannot reach). It takes half a minute. `CW=480 python3 cortege/cat.py` cuts sheets out of films whose cells are 480 wide. `kill.mjs "<force>:<state>:<ph> ..."` kills her in the midst of any move (she must come to rest with nothing of hers left loose), `over.mjs <area> ...` sees that a lord whose body stays is no longer counted as fighting (his bar, the wide view, his music), and `stairout.mjs` goes out of her hall by its stair with real keys.

`lords/procession_38.mjs` is The Bell Diver's move list and `diver/` his tools: `look.mjs`, `still.mjs`, `kit.mjs`, `room.sh`, `line.py` and `ways.mjs` as for the Bride, `sheets.sh <films> <out>` (every sheet the critics are given, cut from the films at one go), `views.mjs <out> <w> <h> <touch> <columns> "<force>:<ph>:<state>:<ticks>:<dx>" ...` (whole screens at a chosen moment, a desk's or a phone's), `kill.mjs "<force>:<state>:<ph> ..."`, `dead.mjs` (Straker dies in the lord's hands: is he let go?), `back.mjs` (out of the room and in again), `cross.mjs` (the lord's half-life change in the middle of each move), `dmgs.sh` (what hurt Straker, by move). `portents.sh` runs `check_portents` in its eight families, four at once.

`lords/procession_39.mjs` is The Unburied Giant's move list and `giant/` his tools: `look.mjs <out> <zoom> <columns> clip[:frames] ...` (his hands, no bake), `faces.mjs <out> <zoom> <columns> <FACES|EYES|PEEPS|HANG|BACK> [names]` (his looks, no bake), `scene.mjs <out> <0|1|2> <zoom> '{face}' x,flip,'{hand}' ...` (the hall with him in it, no bake), `line.py`, `ways.mjs`, `kill.mjs`, `dead.mjs`, `back.mjs`, `views.mjs`, `sheets.sh` as for the Diver, and `round.sh <films>`: every film, screen, line and sheet a critic is shown, at one go (six minutes). In a move list `zaps: 1` makes `lordmoves.mjs` draw every box that is tried on Straker, not the lord's `F.strike` alone.

`lords/procession_40.mjs` is Maestro Malrec's move list and `malrec/` his tools: `still.mjs <puppet|malrec> <out prefix> '<pose>' ...` and `sheet.mjs <king|man|doll> <out.png> <clip,...|all> [scale]` (either figure, no bake), `kit.mjs <out.png> [name]` and `one.mjs <out.png> <name> ...` (loose pieces, no bake), `cur.mjs <out.png>` (the curtain with him behind it, no bake), `line.mjs`, then `line.py <out dir>` (old, new and Straker on one ground line), `room.sh`, `sz.py`, `ways.mjs`, `kill.mjs`, `dead.mjs`, `back.mjs`, `views.mjs` as for the Diver, `sheets.sh <films> <out>`. `kill.mjs` asks for a move by the name that `e.force` knows (`duel wire drop sea guard`, then `head harp bow duet guard`) and then for a state of it.

The `dmg {...}` line that `ramset.sh` prints is what the bot did to the lord, by the lord's state. What hurt Straker is in the logs beside it: lines like `12.3s -75 yank/fight dx 40`.
