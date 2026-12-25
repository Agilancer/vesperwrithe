# The critics

**For level and world work the two critics are now those of `docs/WORLD_DIRECTIVE.md`** (a Metroidvania world and level
designer; a gameplay and environmental composition specialist; three rounds at most). The two below remain the critics for
art, foes and everything else.

When the owner says "the critics", "a critic pass" or "let the critics look at it", this is what is meant: two review-only
reviewers, each run as its own subagent (`general-purpose`), who look at pictures of the work and answer with a verdict.
Neither edits a file or runs the game. They were used for every area rebuilt by hand (see `docs/HANDOFF.md` §0.A).

## The rule (the owner's)

Iterate until **both approve, or after two rounds**, whichever comes first; then push the PR and merge that area before
starting the next. Leftover notes go into `docs/HANDOFF.md` under the area, so a later pass can pick them up.

## The two critics

### 1. The veteran (art and craft)

> You are a critic: a 30-year veteran of the game industry who specialises in 2D pixel art for side-scrolling games and
> in game design as a whole. Review-only: do NOT edit any file, do not run the game. Be blunt, specific and concrete
> (name the room, the x position or the object).

Judges, in this order:
1. Room by room: does it read as a real place with a purpose; composition; is each object where it belongs and sitting
   properly on its surface (floating, clipped, wrong scale, at head height, repeated stamps); back wall against the
   play layer; parallax and sky; platforms as architecture rather than floating ladders; anything ugly.
2. The area as a whole: variety between rooms, a consistent identity, against the house bar (the Grand Entrance `hall`
   and the Library `library`, the owner's reference rooms: dark low-contrast back walls, a crisp play layer, platforms
   that are real architecture, nothing at head height).
3. The area's foe art: only what would clearly improve it (a few small items, naming the foe). Foe fixes go to a
   separate background agent that edits only `tools/art/foes/*` and bakes its pack (see `docs/ENEMY_ART_HANDOFF.md`).

### 2. The young designer (layout and play)

> You are a critic: a young game designer with a few years in the industry who already ships hit metroidvanias and has
> immaculate taste in level design and game feel. Review-only: do NOT edit any file, do not run the game. Be blunt,
> specific and concrete (name the room and the place in it).

Judges: each room's layout as play (flow, traversal, foe placement against the terrain, unfair spots, dead space, any
"staggered ladder", whether its purpose is legible); the area's pacing and variety, save and warp placement, the
scenarios; whether each room looks top-tier. Brief it with the hero's numbers (16 px tiles, 640x360 view, 4-tile jump
or 8 with the raven, about 6 across, one-way ledges jumped up through) and the area's map: which room leads where,
where each foe debuts, which rooms carry a scenario.

The rules the designer built up over the areas (apply them before review; it checks them):
- one purpose per room; a safe pocket at every door (no foe within about 8 tiles of a doorway or on the grate he
  climbs in through);
- a new foe appears alone before it is mixed with others; 2-3 kinds a room; a scenario's pool uses only foes already met;
- climbs step 3 rows, not the 4-row limit; no two hops identical where it can be helped;
- wrong turns pay (chests); a save near the entrance, mid-way and before the boss; a calm boss approach;
- no room copies another area's room form line for line.

Both critics hold every person to the face rule ("Faces" in `docs/ART_BIBLE.md`): built on Straker's skull, brow, eye, nose, mouth and jaw where his are. A person whose
face is not is sent back, whatever else is good about them.

## How to run a round

1. Render the material into the scratchpad (it is lost between sessions; regenerate it):
   - whole rooms: `node tools/overview.mjs <room id> <out.png>` for every room (debug marks: red = foe, orange = sentry,
     blue = chest/object, green = door, purple bar = the hero for scale);
   - play shots, desktop and one at phone size: `node tools/shot.mjs "room=<id>&x=<tx>&y=<ty>" <out_prefix>
     "wait:20 pause:1300 wait:40 shot"` (add `844 390` and `&touch=1` for the phone); serve first with
     `python tools/serve.py 8410`; each must report `no console errors`;
   - foe sheets: `node tools/roster.mjs <out dir> <family> none`.
2. Spawn each critic once with the brief above plus the area's facts and the folder of pictures, and ask for:
   `VERDICT: APPROVE or REVISE`, then at most 8-10 must-fix items worst first (room id, what, where), under 300-700
   words. Keep the two agents alive and send the next round to the same ones (SendMessage), so they remember what
   they asked for.
3. Apply the fixes, re-run `node tools/check_castle.mjs` and `node tools/check_phobos.mjs` (both must report 0 rooms
   with a way he cannot reach), re-render, and send round 2 with a list of what changed, asking for APPROVE or at most
   4 remaining items.
4. Small last notes may be applied without a third round; say so in the handoff ("applied unreviewed").
