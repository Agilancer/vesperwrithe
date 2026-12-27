# The workshop: how the last hundred and sixty enemies were looked at and tested

Small scripts, written for speed and not for beauty. They expect to live in `shots/` of your checkout (Git ignores that folder), the original game to stand beside it as `../foes-base` (revision `e9c2786`), and ports 8475 and 8476 to be free.

```bash
cp docs/enemy_handoff/scripts/workshop/* shots/
git worktree add ../foes-base e9c2786        # once: the original game, read only
```

Everything runs from the root of the checkout. What needs the game running is started through `serve_for.sh`, which serves both games while one command runs and stops them after: never two at once.

## While painting
| What | Command |
|---|---|
| A kind's keys straight from its painter, **no bake**, a part on each core | `bash shots/look_split.sh shots/a.png 3 <folder>/<kind> idle,walk death` (the folder under `tools/art/foes/redo/`) |
| Six hex values of a master ramp | `node shots/hx.mjs PHOBOS.bone ENV.gold` |
| Replace exact text in a painter; it says so when the text is not there exactly once | `from sub import sub; sub(path, [(old, new), ...])` (`sub.py`) |
| Try poses before keying them: one a line in, a picture out, the painter put back | `python3 shots/zz.py <folder> <kind> shots/a.png 3 < poses.txt` |
| Put a new kind in `src/foes/redo/index.js` (its controller must exist) | `python3 shots/register.py <kind> ...` |
| Bake several at once (it knows that a `procession_NN` is baked by a script of its own) | `bash shots/bake_many.sh <kind> ...` |

## After the bake
| What | Command |
|---|---|
| Every key with its boxes: green he can be struck, red he strikes, gold his feet | `python3 shots/boxes.py shots/a.png 2 900 <kind>:clip,clip <kind>` (`BARE=1` for none) |
| Straker, the original and the new one side by side over a mid and a dark room | `python3 shots/room.py shots/a.png 2 900 <kind> ...` |
| **An enemy measured against the owner's directive**: palette, outline, lone pixels, warnings told from standing, blow boxes against what is drawn | `python3 shots/audit.py <kind> ...` (a finding is a thing to look at, not always a fault) |
| The original's clips | `python3 shots/orig_page.py ../foes-base shots/a.png 2 900 <kind> ...` |
| A few keys of several kinds, drawn over a floor line, **no bake**, in seconds | `python3 shots/keys.py shots/a.png 4 <folder> <kind>:<clip>.<key>,... <kind>:...` (it uses `gate.mjs`) |
| A face close to (Straker himself stands in the picture `room.py` makes) | `python3 shots/faces.py shots/a.png 6 14 <kind>:idle:0,1:<x>:<y>` (keys 0 and 1; x, y: the middle of the face from the gold origin, y negative for up) |
| What it shoots | `python3 shots/shotpic.py shots/a.png 4 <kind> ...` |
| The before-and-after picture for the owner | `python3 shots/ba.py shots/ba.json shots/a.png 2` (copy `ba_example.json`; the "old" half wants the ORIGINAL's clip names) |

## In the game (each inside `bash shots/serve_for.sh ...`, two at a time)
| What | Command |
|---|---|
| One move on film | `node shots/film.mjs out.png <kind> <px away> <px up> <cells> <ticks a cell> barbican_1 state,state/clip force` (`hit`: he keeps striking; `fhit`: both; `kill`: its death; `safe`: its new move, and he cannot be struck) |
| What it does with its time against a man who stands still (does its new move ever come?) | `node shots/trace.mjs <kind> <px away> <ticks>` |
| It wakes by itself, in a room where it stands | `node shots/film_home.mjs out.png <kind> <room> -130` |
| **Is there a way out of every move, and does the guard hold what it says** | `bash shots/ways.sh <name> "a b"` with `shots/cases_<name>_a.mjs` ... (copy `cases_example_a.mjs`) |
| Its death at both sizes, with the console watched | `bash shots/deaths_both.sh '{"<kind>":"<room>"}' '{"<kind>":"<room>"}' <name>` (it stands to his right; if it only idles there is a wall there: `SIDE=-1` before it) |

## The gates
`bash shots/gate_dry.sh` runs the checks that need no game (about a minute and a half, four at a time) and names those that fail. `bash shots/serve_for.sh bash shots/gate_game.sh kind,kind` runs every room, the memory walk and the ways about.
`bash shots/merge_main.sh <my kinds>` brings main in: it joins `assets/art.json` by its script and bakes my kinds again. If it says STILL OPEN: `git checkout --theirs <those files>`, run `register.py` for my kinds, add, commit; then `node tools/bake_hunt.mjs` and the census.

## The critics
`round_example.sh` makes the sheets they look at, `films_example.sh` the films, `cutclean.py` cuts tall sheets into parts they can read. `critics_example_round_1.md` and `_round_2.md` are the pages they were given. Start each critic once and send it the later rounds; it remembers the enemy.
