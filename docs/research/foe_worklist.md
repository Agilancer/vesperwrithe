# The foe worklist

What each of the 439 kinds still needs after the core was changed, worst first, in five bundles of about equal work. Made from `docs/research/foe_duels.md`
(`node tools/foe_duel.mjs`: its header explains the flags). The core as it was, measured with the tool as it is now: 132 of 439 clean (DULL 148, TOOTHLESS 178, UNFAIR 135, SPONGE 46, STATUE 15). After it, no kind touched yet: 282 clean (DULL 61, TOOTHLESS 48, UNFAIR 62, SPONGE 33, STATUE 14). The fall in SPONGE is mostly not the core's: it is the cap on an ordinary foe's life (`toughness` in `src/state.js`) that came in the same day.

A kind is done when its row is free of flags, or its line here says why the flag is right (an honest breather, a thing that is rooted by its nature). A clean kind is only touched if its idea is quick.

## What the core does by itself now (`src/foes.js`: FAIR and TURN)

- No blow lands sooner than 18 ticks after its owner left its liberty (`LIBERTY`); clips without marked frames are learnt the first time. Give a clip marks or a `F.telegraph` all the same: 22 to 28 light, 36 to 48 heavy.
- Nothing that reels, lands, turns, falls or lies hurts to touch, nor for 12 ticks after.
- A man running at one that has not struck yet meets its first blow, begun in time (`F.dx` gives where he will be 16 ticks on, while it is at liberty). Struck before it has acted it gets clear once and answers; light blows do not break that first answer, heavy ones and its weak element do. Kinds he fells in two blows are let off.
- Its rests vary by a third, and run out twice as fast when he shows his back or drinks. Idle on its feet near him it paces: closer, away, a step in and out.
- A drill that asks `F.engage` never begins the same blow a third time running if it has another.
- A kind with one blow gets a rush and a held-back second beat of it; a flier with one gets a dive that sticks in the floor.

## One line each (its clips stay as they are; the boxes are the clip's own)

- In a kind's stats: `turns: { far: ['rush', 'charge', 'leap'], near: ['twice', 'held', 'low', 'feint', 'behind', 'guard'], air: ['swoop'] }` and the core plays them between its own blows. `turns: false`: none.
- `F.act(e, 'name', { anim, wind, tell, dash, leap, twice, low, charge, wall, stick, dmg, cd, after, each })`: any clip that has a blow, flown another way. `charge` runs on to a wall and is dazed there (`wall` ticks); `low` must be jumped; `twice` is the pause before the second beat; `stick` the ticks it stays bent (his opening).
- `F.feint(e, then)`, `F.guardUp(e, ticks, then)`, `F.leapOver(e, then)`, `F.swoop(e, o)`, `F.pincer(e)`.
- `F.comeback(e, shot)`: thrown out and home again. `F.mortar(e, shot)`: lobbed on to where he will be, marked on the floor. `F.rune(x, y, ticks)`: any other mark.
- `F.pressed(e)`: he is upon it and it has not struck: ask it before a howl, a feint, a call or a long crouch, and give the plainest blow instead.

## Working on a bundle

- Measure: `node tools/foe_duel.mjs family:<file> --long` or `<kind,...> --dry --long`; `--trace masher|idler|reader 300` tells one duel line by line. A run replaces only its own rows. Then `node tools/check_foe_nav.mjs <kinds>` (no worse than before) and `node tools/check_comments.mjs`.
- The core belongs to bundle A: if a fix is wanted there, say so rather than edit it. Art and clips are not changed; life and damage only where one kind is out of line; attack tokens stay.
- TOOTHLESS "falls before it acts": look for a prelude (howl, call, crouch, drift) before the first blow. UNFAIR "no answer": nothing the reader tries holds half the time: a longer windup, a mark on the floor, or a gap. DULL "idle": a rest that is only a rest: walk, bait, or shorten it.

## Bundle A: The first areas (the combat lead has this one)

125 kinds, 30 flagged (DULL 9, TOOTHLESS 6, UNFAIR 15, SPONGE 5, STATUE 8). Files: `soldiery` (13), `cutpurses` (9), `rogues` (4), `magi` (9), `citydead` (8), `lords` (7), `lycans` (3), `ghouls` (3), `merfolk` (3), `wisps` (3), `razorbacks` (5), `moonfang` (7), `carapace` (1), `portents` (40), `wake` (10)

- **clotrose** (conservatory, 32, `src/foes/portents.js`) DULL STATUE: one attack; idle 86%; it never moves. → rooted by its nature: a second beat held back, and a root that comes up under him on a rune.
- **pailworm** (undercroft, 33, `src/foes/portents.js`) DULL STATUE: one attack; idle 84%; it never moves. → rooted: rises again on the other side of its well after a miss; twice.
- **tripepipe** (tanners, 34, `src/foes/portents.js`) DULL STATUE: one attack; idle 80%; it never moves. → rooted: twice, and a held one.
- **kingbolete** (conservatory, 35, `src/foes/portents.js`) DULL STATUE: one attack; idle 78%; it never moves. → rooted: held, then spores to walk out of.
- **adderquill** (stacks, 38, `src/foes/portents.js`) DULL STATUE: idle 81%; it never moves. → rooted: feint of the head, then the true one.
- **nix** (woods, 42, `src/foes/merfolk.js`) DULL STATUE: idle 69%; it never moves. → in the river it does not walk: two gobs on two arcs, then under and up in another place.
- **weirwarden** (woods, 42, `src/foes/merfolk.js`) DULL STATUE: idle 69%; it never moves. → three spears, the last marked and high; up in another place each time.
- **wallarcher** (barbican, 59, `src/foes/redo/wallarcher.js`) DULL STATUE: idle 46%; it never moves. → on his wall by design: a drill of straight, high, straight with a pause he can move in; steps along the wall.
- **jawjack** (undercroft, 64, `src/foes/wake.js`) DULL: idle 73%. → leaps in (far: leap), snaps twice.
- **kilnbadger** (cinder, 68, `src/foes/redo/kilnbadger.js`) TOOTHLESS UNFAIR: falls before it acts 100%; rise after 0. → no brace or dig before its first bite; tool false flag on the rise.
- **blackknight** (dukesrow, 75, `src/foes/lords.js`) UNFAIR SPONGE: charge after 1; 14 blows. → charge ends at a wall in a daze.
- **knightcaptain** (barracks, 75, `src/foes/lords.js`) UNFAIR SPONGE: charge after 1; 12 blows. → the charge shown first; phrase of three, then a rest.
- **lycan** (woods, 76, `src/foes/redo/lycan.js`) TOOTHLESS UNFAIR: falls before it acts 75%; air after 17. → the claw at once when he is pressed; feints after.
- **snatcher** (barbican, 78, `src/foes/redo/snatcher.js`) TOOTHLESS: 5% of his life a minute. → steals and does not wound, by design: grit in his eyes more often, a knife when cornered.
- **burnt** (cinder, 80, `src/foes/redo/burnt.js`) TOOTHLESS: falls before it acts 63%. → no huddle before the first blow.
- **wardweaver** (magesrise, 80, `src/foes/redo/wardweaver.js`) TOOTHLESS: falls before it acts 75%. → her lattice first when he is upon her.
- **moonhowler** (woods, 81, `src/foes/lycans.js`) UNFAIR SPONGE: howl after 17; 9 blows. → howl held 20.
- **lich** (boneyards, 83, `src/foes/lords.js`) SPONGE: 9 blows. → long but a lord of the crypt: check.
- **bonewitch** (boneyards, 85, `src/foes/redo/bonewitch.js`) UNFAIR: cage after 8. → the cage marked 24 ticks.
- **redshield** (barracks, 88, `src/foes/redo/redshield.js`) TOOTHLESS: falls before it acts 63%. → the shove at once when pressed.
- **lankghast** (woods, 90, `src/foes/ghouls.js`) UNFAIR: no answer to air (29%). → the bound marked where it will land.
- **ossuarch** (chapel, 90, `src/foes/razorbacks.js`) UNFAIR: rise after 0. → false flag of the tool.
- **rimehowl** (stacks, 90, `src/foes/moonfang.js`) UNFAIR: no answer to ~volley (36%). → the volley with a gap.
- **skullknight** (boneyards, 93, `src/foes/lords.js`) SPONGE: 9 blows. → nine blows, half of them turned: check.
- **chainback** (chainmarket, 96, `src/foes/redo/chainback.js`) UNFAIR: rise after 0. → false flag of the tool.
- **ironmaw** (lab, 96, `src/foes/razorbacks.js`) UNFAIR: rise after 0. → false flag of the tool.
- **redspear** (barbican, 96, `src/foes/redo/redspear.js`) UNFAIR: guard after 0. → contact in the guard: none.
- **rootgnawer** (woods, 96, `src/foes/ghouls.js`) UNFAIR: burst after 10. → the mound stops 20 ticks before it bursts.
- **slagmane** (cinder, 96, `src/foes/redo/slagmane.js`) UNFAIR: rise after 0. → false flag of the tool.
- **sluiceguard** (wharf, 96, `src/foes/soldiery.js`) UNFAIR: no answer to +sweep (44%). → the sweep slower.

Clean: ashback, ashlycan, ashrisen, blindaugur, blinker, bloodacolyte, boneguard, bravo, briarhart, brineclaw, bruiser, chainchampion, chainman, charnelape, charnelknight, choirdodo, dirgeorgan, dockhook, drowned, duellistduke, duskrend, eelsurgeon, emberadept, emberkite, fleamheron, footpad, gallowibis, gallowshade, garrotter, gibbetmoon, glacierabbot, glasslung, gorehide, gravehound, greyfang, grindylow, gutspool, hanged, hedgeknife, hivesexton, inkray, ironhalberd, ironsting, ironsword, jackofclubs, kelpieflame, keystrider, knifeman, lycanwhelp, mireghoul, mirelynx, molarfly, mothnun, mourninglace, mousquet, necromancer, nightmane, oastfather, pallchoir, pallsteed, pearlwidow, pinpriest, pitchlobber, plaguedead, poacher, rackwalker, redbow, redhalberd, rednotary, redsword, rimeback, rimemagus, risen, risewarden, roofrunner, rosaryfinch, saltbison, sawhelix, scaldpot, sergeant, shiverbun, squidcrown, stagreeve, standardbearer, stormmagus, tithepurse, tollhusk, velvetfan, watchman, waxvicar, waylayer, wickeft, willowisp, woodwraith, yokewife.

## Bundle B: Knights, the Procession, the Vigil, and the sky

96 kinds, 28 flagged (DULL 3, TOOTHLESS 8, UNFAIR 18, SPONGE 6, STATUE 0). Files: `knights` (25), `procession` (33), `vigil` (24), `sky` (12), `hellbrood` (2)

- **hellcoil** (chapel, 30, `src/foes/hellbrood.js`) DULL TOOTHLESS SPONGE: one attack; falls before it acts 100%; 10 blows. → one attack: coils (guard) then strikes at length (held); its middle is soft.
- **dustdevil** (ramparts, 53, `src/foes/sky.js`) DULL UNFAIR: one attack; attack after 4. → one attack, windup 5: a contact thing; let it pick a line and hold it 40 ticks, then change.
- **procession_03** (barbican, 65, `src/foes/procession.js`) DULL: idle 56%. → pendulum swings to a clock he can count; the riposte only when he swings first.
- **falcon** (observatory, 68, `src/foes/sky.js`) TOOTHLESS UNFAIR: falls before it acts 63%; stoop after 15. → stoop needs 24 ticks of a circle first; pull lifts it up, stuck if it missed.
- **starwarden** (observatory, 69, `src/foes/vigil.js`) UNFAIR: orbit after 0; no answer to ~eclipse (0%). → the orbit is a wall of stars with one gap; eclipse needs a mark and 40 ticks.
- **skylancer** (ramparts, 73, `src/foes/sky.js`) TOOTHLESS SPONGE: 0% of his life a minute; 9 blows. → 0%: charge from the air along a sightline, stuck in the far wall.
- **greatknight** (armoury, 75, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) UNFAIR SPONGE: no answer to crescent (33%); 15 blows. → one slow round of cleave, quake, rise with a clear rest after it; cut the string at three.
- **hammerknight** (armoury, 75, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) UNFAIR SPONGE: +ram after 3; 13 blows. → the pound sends one shock each way (jump); ram ends at a wall in a daze.
- **procession_02** (woods, 77, `src/foes/procession.js`) UNFAIR: bound after 0; no answer to ~pelt (0%). → the pelt needs an answer: throw it lower and slower, marked on the floor (F.mortar).
- **cloudjelly** (clock, 80, `src/foes/sky.js`) TOOTHLESS: falls before it acts 75%. → 0%: sinks over him and stings downward, then rises pale (opening).
- **kiterider** (ramparts, 80, `src/foes/redo/kiterider.js`) TOOTHLESS: falls before it acts 63%. → drops a line of fire while passing, then a stoop.
- **procession_34** (conservatory, 80, `src/foes/procession.js`) TOOTHLESS: falls before it acts 100%. → the gaze only when he faces it; the tail for a man behind.
- **stormharpy** (ramparts, 82, `src/foes/redo/stormharpy.js`) UNFAIR: no answer to ~attack (0%). → skim along the floor (jump) and climb; two together from both sides.
- **brackenram** (woods, 83, `src/foes/redo/brackenram.js`) TOOTHLESS: falls before it acts 100%. → the butt as a charge ending at a wall; toss only close.
- **pestwarden** (barracks, 83, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) SPONGE: 9 blows. → the sickle hooks low, the harvest comes high: never the same order twice; a cloud where it kneels after the harvest, its opening.
- **bellwarden** (clock, 87, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) SPONGE: 12 blows. → toll on a beat of its own (three slow, one quick); each toll shakes the floor once.
- **procession_06** (chainmarket, 88, `src/foes/procession.js`) UNFAIR: no answer to filch (33%). → filch from behind (behind), then runs; alms as bait.
- **procession_15** (clock, 88, `src/foes/procession.js`) TOOTHLESS: falls before it acts 100%. → the hour hand slow, the minute hand quick: two sweeps he can count; rewind takes it back to where it stood.
- **procession_32** (stacks, 88, `src/foes/procession.js`) UNFAIR: no answer to ~sigil (0%). → clap closes from both sides: jump at the clap; sigils in a line.
- **procession_25** (chainmarket, 89, `src/foes/procession.js`) UNFAIR: ~reel after 0. → needle, thread, pull: the pull drags him one step unless he jumps.
- **executioner** (armoury, 90, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) UNFAIR: no answer to +split (40%). → the chop held to the last moment (held) and buried in the floor 45 ticks: the opening.
- **lancer** (keep, 90, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) UNFAIR: run after 0. → rides past (charge), turns at the wall in a daze, comes again; a pin only at a stand.
- **shieldknight** (armoury, 90, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) UNFAIR: no answer to bashBreak (19%). → the shield is the lock, a bash the key: guardUp then bashBreak; its back is open during the rise.
- **stormherald** (observatory, 90, `src/foes/sky.js`) UNFAIR: no answer to ~attack (0%). → the bolt needs a mark 30 ticks ahead; three, walking toward him.
- **vesperguard** (barracks, 90, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) UNFAIR: no answer to charge (40%). → charge ends at a wall in a daze (F.act charge); shield guard that answers with the bash; the charge shown by two stamps, so it can be jumped.
- **vowblade** (barracks, 90, `src/foes/knights.js (or sworn / regents ...: grep the kind)`) UNFAIR: no answer to ~throw (13%). → the thrown sword comes back to the hand (F.comeback): it fights with the poke while it is away.
- **procession_28** (aqueduct, 94, `src/foes/procession.js`) UNFAIR: no answer to ~spring (0%). → the latch only after two whips; the spring lands with a rune.
- **procession_04** (rookeries, 96, `src/foes/procession.js`) UNFAIR: no answer to spout (33%). → the plummet marked under his feet; the spout sweeps slowly from one side.

Clean; only if quick:

- greatbow (dukesrow, 90): walks between shots, a kick up close, a high volley on the place he will be (F.mortar).
- organmite (armoury, 93): pipes in a scale, low to high; pound when he comes under it.
- barrowknight (boneyards, 94): digs a clod up at him (lob) from far, then the hook; bends over the spade 30 ticks after dig.
- windwraith (observatory, 94): gust pushes, then the shot: use the gust.
- procession_30 (foundry, 95): slag pools need a gap; the smash cools them.
- frostprior (ramparts, 98): gouge raises ice that stands a while and can be broken on it.
- ivoryhart (cloister, 98): verdict from above marked by a rune; impale is a charge.
- javelineer (armoury, 98): walks off, throws three on three heights, then must run and pull them out of the floor.
- procession_08 (chapel, 98): hymn in three notes at three heights, always the same order.
- procession_13 (lab, 98): the lance shot marked by a sightline (F.rune to) for 24 ticks.
- procession_26 (wharf, 98): the splinters fall in a row toward him: walk under the first.
- procession_29 (cloister, 98): the proboscis stabs where he stood a beat ago; dust hides the fold.
- pyrebrand (cinder, 98): the brand dragged along the floor first (low), then the cleave; sparks left burning where the cleave lands.
- tidehook (wharf, 98): hook pulls him in to the reap: jump the hook.
- veilrazor (mirrors, 98): vanishes at the vault, comes back where its rune is.
- procession_steed (cloister, 99): charge ends at a wall in a daze; rears before the second.
- ashmantle (foundry, 100): crush leaves embers that burn out before the next.
- axeknight (armoury, 100): high and low axes in a rhythm of three; the third comes back.
- bannerknight (armoury, 100): plants the banner: foes near it rally, he guards it; the jab only near the banner.
- belfryowl (clock, 100): 0%: silent swoop from behind marked only by its shadow; the hoot before the shot.
- bonevise (ossuary, 100): the trap laid on the floor and left there: two places he must not step.
- candlemass (chapel, 100): toll puts out its own candles one at a time: at none, it rests.
- carrioncrow (clock, 100): no attack seen: comes for a man below half life; otherwise circles and caws the others on.
- censerknight (rookeries, 100): the censer swung wide leaves smoke he must step out of; behind: over his head after two lashes.
- cestusknight (chainmarket, 100): jab-jab-pause-pound: the pound held back a beat (held); a clinch step-in when he crouches.
- chimesplitter (clock, 100): rake on the beat, reap off it.
- clamprelic (aqueduct, 100): shut it cannot be hurt, open it bites: strike in the 30 ticks after the scissors.
- crookjaw (menagerie, 100): pounce over him, gnash behind.
- crossbowman (armoury, 100): kneels (low bolt, jump it) or stands (high bolt, crouch); a bayonet rush while it reloads.
- flailknight (armoury, 100): the whirl walks forward and ends dizzy; the lash reaches over a crouch.
- gallwing (chapel, 100): one attack: shoots while climbing, then falls tired.
- gibbetkey (oubliette, 100): the hook swings out and back: two dodges.
- gildedasp (dukesrow, 100): feint of the cross, then the riposte from the other side.
- gravewheel (boneyards, 100): rolls on to the wall and falls over: its opening.
- halberdier (armoury, 100): long thrust from far, pin close, a sweep against a jump: his own reach is the puzzle.
- hollowchamp (keep, 100): empty armour that fences: guard, lunge, leap over; stays bent after the leap.
- ironabbot (keep, 100): verdict held as long as he stands still.
- ironrook (spire, 100): dives and sticks (swoop), the fan while it climbs.
- knellwarden (barracks, 100): chop, then the knell as a shock he must jump; the sweep only against a man behind it.
- lanternwyrm (stacks, 100): the flare sweeps the floor behind a clear sightline.
- oxbell (barracks, 100): toll (jump), rake (step back), crush (get in close): one answer each.
- procession_01 (woods, 100): the hearse roll is charged and ends at the wall; the wake left behind it burns out one after another.
- procession_05 (chainmarket, 100): the lots come up in an order he can read; the hammer after "sold".
- procession_07 (aqueduct, 100): the undertow draws him in before the breach: run against it.
- procession_09 (ossuary, 100): the dice show which tool comes next: one face, one blow.
- procession_10 (stacks, 100): burrow and come up under a rune; pages thrown only from the far end.
- procession_11 (stacks, 100): the flourish and the blot need an answer: windup to 24, the blot marked.
- procession_12 (foundry, 100): inhale draws him in, then the furnace: run or strike the mouth.
- procession_14 (conservatory, 100): briars come up one after another toward him; the shear cuts his way out for him.
- procession_16 (keep, 100): no attack seen: find why (its stage never begins on a plain floor?) and give it a first blow from idle.
- procession_21 (woods, 100): the bolt loosed only from its perch; drop marked by a rune.
- procession_22 (woods, 100): nails in a fan with a gap at the crouch; the drive after the third nail.
- procession_23 (barracks, 100): the cannon's shot rolls (jump it); the recoil throws it back into its opening.
- procession_24 (oubliette, 100): the snare marked; vermin run the floor in one line (jump).
- procession_27 (oubliette, 100): shackle, then butt: the shackle can be cut.
- procession_31 (lab, 100): the spray swept low to high; the haul pulls, a blow on the arm frees him.
- procession_33 (mirrors, 100): the reflection needs an answer: it copies his LAST swing after 20 ticks.
- procession_35 (clock, 100): juggles three things and throws them in the order juggled.
- procession_36 (observatory, 100): the lunar falls on marked places, one always free.
- raven (clock, 100): steals the line of his jump: dives where he will land.
- rimeglaive (wharf, 100): vault over him and the reap from behind; the vault marked by a rune on the place it lands.
- roselance (conservatory, 100): bloom shuts his way back, lance down the open one.
- sablepike (barbican, 100): impale from far, hook if he crouches, vault if he stands still.
- squire (road, 100): a boy's rush and stumble: rush with a long stick, then he backs off frightened until a partner is near (F.pincer).
- stormspirit (observatory, 100): one attack: moves only when he moves; shoots when he stands.
- thornreeve (woods, 100): drag then reap as one phrase with a held beat between.
- twinregent (stacks, 100): the two heads take turns: thrust high, flurry low; one answer for each head, shown by which one glows.
- vesperwing (rookeries, 100): cross, vault, riposte: make the riposte wait for his swing (guardUp).

## Bundle C: Beasts, wings, green things, drakes

66 kinds, 33 flagged (DULL 17, TOOTHLESS 12, UNFAIR 10, SPONGE 4, STATUE 3). Files: `bats` (12), `beasts` (12), `insects` (14), `plants` (12), `silk` (2), `glutton` (1), `drakes` (13)

- **flytrap** (conservatory, 11, `src/foes/plants.js`) DULL TOOTHLESS: no attack seen; idle 100%; 0% of his life a minute; falls before it acts 100%. → 0%, no attack seen: open jaws tick on a beat he can count; shut on his step; slack after.
- **snapper** (conservatory, 35, `src/foes/plants.js`) DULL UNFAIR: one attack; idle 85%; attack after 13. → 0%, windup 12: feint of the snap, then the true one.
- **grotesque** (cloister, 39, `src/foes/bats.js`) DULL STATUE: idle 61%; it never moves. → spits on a beat, sweeps only a man underneath; let it climb along its ledge.
- **mastiff** (undercroft, 39, `src/foes/beasts.js`) DULL TOOTHLESS: one attack; 0% of his life a minute; falls before it acts 75%. → one attack: the chain is the fight. Lunge to its end and jerked back (opening), the chain swept low (jump), and once in a fight the ring gives.
- **ratking** (undercroft, 39, `src/foes/beasts.js`) DULL TOOTHLESS: one attack; 4% of his life a minute. → one attack: throws a rat out of itself; rolls at him; loses a rat with every blow.
- **vaultweaver** (undercroft, 39, `src/foes/silk.js`) DULL TOOTHLESS: one attack; 0% of his life a minute. → one attack, 0%: from the vault lets down three threads; one is the one she comes down.
- **mandrake** (woods, 44, `src/foes/redo/mandrake.js`) DULL STATUE: no attack seen; it never moves. → no attack seen: pulled out by his step it screams (a ring to jump), then runs.
- **pitcher** (conservatory, 44, `src/foes/plants.js`) DULL: one attack; idle 77%. → one attack: three drops, one far, one near, one between; drinks (opening).
- **sporepod** (woods, 47, `src/foes/redo/sporepod.js`) TOOTHLESS STATUE: 0% of his life a minute; it never moves. → 0%, never moves: honest hazard; let the cough go off in two puffs, the second farther.
- **spider** (undercroft, 48, `src/foes/redo/spider.js`) DULL TOOTHLESS: idle 44%; 0% of his life a minute. → drops only over him: let it lower itself beside him and spit a thread that slows, then bite.
- **monitor** (conservatory, 51, `src/foes/drakes.js`) DULL TOOTHLESS: one attack; falls before it acts 100%. → one attack: tail behind, jaws in front: comes round to show the one it means.
- **thornvine** (cloister, 52, `src/foes/plants.js`) DULL: idle 83%. → 0%, windup 12: show it by drawing in 24 ticks, whip long, then lie slack 30.
- **cinderdrake** (foundry, 56, `src/foes/drakes.js`) DULL SPONGE: one attack; 99 blows. → one attack, long to kill: charge to the wall, breath swept as it turns.
- **seedspitter** (conservatory, 56, `src/foes/plants.js`) DULL: idle 72%. → one attack: burst of three, then a wait; the third seed sprouts a thorn.
- **gargoyle** (cloister, 58, `src/foes/bats.js`) TOOTHLESS UNFAIR: falls before it acts 100%; +ram after 7; +hook after 6; +fang after 6; leap after 12. → stone until he passes, then a dive from behind with a rune; turns to stone again where it lands (opening).
- **locust** (conservatory, 60, `src/foes/insects.js`) TOOTHLESS UNFAIR: 7% of his life a minute; no answer to cross (45%). → 0%: hops over him and kicks back (behind); three together in turn.
- **quillhog** (menagerie, 65, `src/foes/beasts.js`) DULL: one attack. → one attack: quills up and rolls (charge) at him; the fan only when he stays far; strike it in the belly after.
- **roller** (conservatory, 65, `src/foes/insects.js`) DULL: one attack. → one attack: bounces off the walls twice; upside down after the second.
- **bombardier** (conservatory, 71, `src/foes/insects.js`) DULL: one attack. → one attack: turns about to spray, so it shows where; runs forward after it.
- **creeper** (cloister, 71, `src/foes/redo/creeper.js`) TOOTHLESS: 0% of his life a minute. → 0%: reach along the ceiling and drop a loop in front of him; the sweep along the floor.
- **twinhound** (ossuary, 71, `src/foes/beasts.js`) DULL: one attack. → one head bites high, the other low: two beats, two answers (twice).
- **tick** (menagerie, 74, `src/foes/redo/tick.js`) TOOTHLESS: 6% of his life a minute. → no attack seen: it drops on him and holds; shaken off by turning twice.
- **embertortoise** (foundry, 79, `src/foes/drakes.js`) SPONGE: 10 blows. → shut in its shell most of the fight: heat shows through before it opens; head out 60 ticks.
- **lanternbat** (foundry, 80, `src/foes/bats.js`) TOOTHLESS: falls before it acts 100%. → the lantern dropped burns where it falls; without it, it flees and comes back with another.
- **treant** (woods, 82, `src/foes/plants.js`) UNFAIR: no answer to attack (42%). → roots come up under his feet (rune), sweep near, bends to pick up a stone, its opening.
- **wyvernling** (ramparts, 82, `src/foes/drakes.js`) UNFAIR: dive after 1. → dive after 1: windup 26, stuck; two passes, then the shot.
- **bear** (menagerie, 85, `src/foes/beasts.js`) SPONGE: 9 blows. → rears (held), falls forward (jump back), then one swipe behind.
- **stag** (conservatory, 85, `src/foes/insects.js`) SPONGE: 13 blows. → lifts him on a toss if he stands, charge if he runs; horns stuck in a wall.
- **bramble** (woods, 86, `src/foes/redo/bramble.js`) UNFAIR: roll after 12. → roll needs a windup: shivers 20 ticks first; thorns left where it turned.
- **cockatrice** (menagerie, 88, `src/foes/drakes.js`) UNFAIR: air after 9. → air after 9, attack after 14: crow first 20 ticks; pecks twice.
- **thornling** (undercroft, 92, `src/foes/redo/thornling.js`) UNFAIR: leap after 16. → leap needs 18 ticks of windup; two leaps, short then long.
- **moth** (woods, 96, `src/foes/redo/moth.js`) UNFAIR: ~puff after 0. → the puff needs a windup: wings shut 20 ticks, then dust; circles the nearest light.
- **rat** (undercroft, 96, `src/foes/redo/rat.js`) UNFAIR: attack after 13. → three come in turn, never at once; the third leaps.

Clean; only if quick:

- blowfly (ossuary, 92): buzzes round behind and settles; goes for a man who drinks.
- mole (conservatory, 92): comes up where its mound stopped, never moving mound; clods with a gap.
- ape (conservatory, 94): slam, then a thrown stone that rolls on; beats its chest 40 ticks when it has missed.
- harpy (woods, 94): plunge marked and stuck in the floor (swoop); feathers in a fan with a gap.
- thistle (conservatory, 94): seeds on three heights; closes up (guard) after.
- duskbat (undercroft, 96): swoop in an S, not a line; two together from two sides (pincer).
- sumpglutton (undercroft, 97): swallows what is thrown and spits it back; belly up after a swipe that missed.
- grub (undercroft, 98): roll (jump), then on its back 40 ticks.
- mantis (conservatory, 98): stands still arms up (held) until he moves, then strikes; spring only from far.
- basilisk (menagerie, 100): gaze up: look away; bite low.
- batswarm (woods, 100): splits in two when struck, the halves come from both sides.
- boar (menagerie, 100): charge to the wall: dazed 50 ticks; toss for one who stands too near.
- broodmother (woods, 100): drops young only while hung up; struck, she falls and lies 40 ticks.
- cat (conservatory, 100): leaps to the wall and off it at him; swipes only if he stands.
- centipede (conservatory, 100): one attack: runs over the ceiling and drops; then the bite; its last half still walks.
- chameleon (conservatory, 100): one attack: unseen until 24 ticks before; two places at once, one true.
- cherub (cloister, 100): the arrow high, then the swoop low; it laughs after a hit, its opening.
- crow (woods, 100): two passes: the first a feint above his head, the second at his chest.
- drakeshaman (foundry, 100): marks three places, the fourth is where he runs to.
- firenewt (foundry, 100): hops, breath behind it; tail off when struck, runs.
- flitter (cloister, 100): shriek stops his swing for a beat, never his feet.
- frillspitter (conservatory, 100): frill open (guard and warning), then spit and flare.
- hound (undercroft, 100): heel, then pounce over a crouch.
- lizardman (menagerie, 100): shield step, then the lift; hisses at a turned back.
- lizjavelin (menagerie, 100): javelin needs an answer: slower, higher arc; runs to fetch it.
- rootmaw (woods, 100): 0% of his life a minute: venom first, then the lunge from below with a rune.
- salamander (foundry, 100): leaves fire where it was: burst only over its own fire.
- scorpion (ossuary, 100): pinch holds the ground, the tail comes over the pinch: two heights, two beats.
- screecher (woods, 100): its screech wakes the others: strike it in the breath before.
- shroom (woods, 100): spores in a ring with a gap; hops off when struck.
- vampbat (woods, 100): drink holds on until he turns about; then it is slow and red.
- wasp (conservatory, 100): dart, hang, dart again at another height; stuck in the floor if it misses.
- wolf (woods, 100): one at his face, one round behind (it has it): add the bite at a turned back.

## Bundle D: The dead, the haunted, the household, slime

86 kinds, 34 flagged (DULL 16, TOOTHLESS 16, UNFAIR 10, SPONGE 5, STATUE 2). Files: `bones` (12), `gaol` (12), `heads` (12), `spectres` (12), `mimics` (12), `servants` (14), `slimes` (12)

- **drip** (undercroft, 7, `src/foes/slimes.js`) DULL TOOTHLESS UNFAIR: idle 100%; 0% of his life a minute; fall after 0. → a hazard: marks the place it will fall on; three drops then a dry spell.
- **chandelier** (chapel, 13, `src/foes/mimics.js`) DULL TOOTHLESS UNFAIR: idle 100%; 0% of his life a minute; drop after 0. → falls when he is under it (a creak 24 ticks), then lunges on its chain.
- **portrait** (chapel, 14, `src/foes/mimics.js`) DULL TOOTHLESS STATUE: idle 76%; 0% of his life a minute; it never moves. → 0%, one attack: the eyes follow him; a hand out of the frame when he stands before it.
- **mold** (undercroft, 26, `src/foes/slimes.js`) DULL TOOTHLESS: one attack; idle 74%; falls before it acts 100%. → one attack: crawls along the wall after him; spores where it was struck.
- **shroud** (chapel, 29, `src/foes/spectres.js`) DULL TOOTHLESS: idle 100%; 0% of his life a minute; falls before it acts 100%. → 0%: drops over him (rune), holds until he turns about; drifts slowly.
- **bonepillar** (chapel, 37, `src/foes/bones.js`) DULL STATUE: idle 67%; it never moves. → spits from three mouths in turn; the lowest never at a crouching man.
- **slime** (undercroft, 38, `src/foes/redo/slime.js`) DULL TOOTHLESS UNFAIR: idle 49%; falls before it acts 100%; crouch after 10. → idle half its time: hops toward him in twos, long then short; splits and the small ones come from both sides.
- **puddle** (undercroft, 39, `src/foes/slimes.js`) DULL TOOTHLESS: one attack; falls before it acts 100%. → one attack: lies flat (nothing to see but a gleam) and rises under him with a rune.
- **ironwidow** (oubliette, 55, `src/foes/redo/ironwidow.js`) UNFAIR SPONGE: ring after 15; 22 blows in a string; 99 blows. → opens before the clamp; shut nothing hurts her: 40 ticks open after a miss.
- **tar** (oubliette, 56, `src/foes/slimes.js`) DULL SPONGE: one attack; 10 blows. → one attack: drags at his feet when he stands in it; bubbles before the slap.
- **boneserpent** (ossuary, 65, `src/foes/bones.js`) DULL: one attack. → rush through one wall and out of the other at another height, a rattle first.
- **hangman** (oubliette, 65, `src/foes/redo/hangman.js`) DULL: one attack. → the noose lowered over him, marked; castTrip along the floor (jump).
- **slag** (undercroft, 65, `src/foes/slimes.js`) DULL: one attack. → one attack: leaves burning steps; cools to stone when struck by ice, then can be broken.
- **butler** (mirrors, 66, `src/foes/redo/butler.js`) DULL: idle 53%. → idle and hard to win: throws two plates, never three; the salver guard turned by a heavy.
- **chestmimic** (keep, 67, `src/foes/mimics.js`) DULL: one attack. → one attack, 0%: bites only a hand: leap, snap, snap; gold spat as bait.
- **chair** (mirrors, 68, `src/foes/redo/chair.js`) TOOTHLESS UNFAIR: falls before it acts 75%; gallop after 0. → bucks a man who jumps on it; gallop to a wall.
- **eyeooze** (lab, 71, `src/foes/slimes.js`) DULL: one attack. → one attack: the eye turns before the beam, slowly: get behind it.
- **weaponrack** (armoury, 71, `src/foes/redo/weaponrack.js`) DULL: one attack. → throws three arms, one at a time, in the order they hang; charges when bare.
- **knitbones** (cloister, 74, `src/foes/redo/knitbones.js`) TOOTHLESS: falls before it acts 100%. → knits itself up again once if left alone; claw then spring.
- **brute** (oubliette, 78, `src/foes/redo/brute.js`) UNFAIR: guard after 0; no answer to charge (0%). → the charge has no answer: windup 34, ends at a wall in a daze; guard turned by a heavy.
- **fettered** (oubliette, 79, `src/foes/redo/fettered.js`) TOOTHLESS: falls before it acts 63%. → lash to the end of its chain; haul pulls him unless he jumps.
- **headless** (stacks, 80, `src/foes/spectres.js`) TOOTHLESS: falls before it acts 75%. → bowls the head (jump it), fights blind until it has it: only strikes where he last was.
- **shade** (chapel, 80, `src/foes/redo/shade.js`) TOOTHLESS: falls before it acts 100%. → grasp out of the floor behind him, marked; hurl from far.
- **valet** (mirrors, 80, `src/foes/redo/valet.js`) TOOTHLESS: falls before it acts 100%. → bows (guard) then the fleche from the bow.
- **dressform** (stacks, 82, `src/foes/redo/dressform.js`) TOOTHLESS: 18% of his life a minute. → one attack: pins in a fan with a gap; spins when he is close (twice).
- **waltzer** (chapel, 82, `src/foes/spectres.js`) TOOTHLESS: falls before it acts 100%. → falls before it acts: wheels away at his first blow; waltz of three steps then the spin on the third.
- **puppethand** (mirrors, 84, `src/foes/redo/puppethand.js`) TOOTHLESS: falls before it acts 100%. → falls before it acts: up out of his blade at once; flick after 8 to 18; slam marked by its shadow.
- **caseclock** (mirrors, 85, `src/foes/redo/caseclock.js`) SPONGE: 10 blows. → tolls once before the topple; swing on every second tick.
- **gelcube** (lab, 85, `src/foes/slimes.js`) SPONGE: 13 blows. → takes his last blow's shape? No: slow wall that sweeps when he is stuck beside it; quivers before.
- **bonelobber** (cloister, 86, `src/foes/redo/bonelobber.js`) UNFAIR: no answer to ~pitch (0%). → throws its own arm: without it it runs at him until it has it back (comeback).
- **hollowplate** (armoury, 87, `src/foes/spectres.js`) SPONGE: 10 blows. → comes apart when struck: throws its own arm, then has to gather itself (opening).
- **bonehound** (ossuary, 88, `src/foes/bones.js`) UNFAIR: leap after 16. → one attack: leap, slide past, turn, leap again shorter.
- **headsman** (oubliette, 90, `src/foes/redo/headsman.js`) UNFAIR: guard after 0. → drags the axe: the longer the drag the bigger the chop (held).
- **chatterskull** (chapel, 92, `src/foes/redo/chatterskull.js`) UNFAIR: leap after 13. → leap windup 13 to 20; whirls when two or more are left.

Clean; only if quick:

- boltwarden (oubliette, 94): reload is the opening: three bolts, then 60 ticks of it.
- bonecantor (ossuary, 94): psalm wakes a fallen bone nearby: strike it while it sings.
- footman (mirrors, 94): winds down: slower with each blow until he winds himself (opening).
- inkblot (stacks, 94): hides in his shadow, comes out behind; spout up.
- turnkey (undercroft, 94): snatch takes his swing for a beat; keys thrown come back.
- ballerina (mirrors, 98): spin after 1: six steps on her points first, then the spin; bows after (opening).
- banshee (spire, 98): wail swells 40 ticks, a ring to jump; strike her in the swell to stop it.
- chorister (chapel, 98): sings with others: two together at two heights; clap for one who comes near.
- flagellant (chapel, 98): the more it is hurt the quicker it lashes; struck in the frenzy it falls.
- herald (stacks, 98): 7%, no answer to the blast: 34 ticks, aimed where he stands and held there.
- inquisitor (oubliette, 98): names its next blow by the hand it lifts; sentence falls on a mark.
- jester (mirrors, 98): cards at three heights, bauble near; a pratfall after a miss, true or false.
- lanternghost (stacks, 98): the light goes out before the shaft; swing round it.
- mirror (mirrors, 98): one attack: shows him, then bursts the way he did not go; one light blow lands on wood.
- rollingbust (cloister, 98): rolls to a wall, bounces, stands on its neck 40 ticks.
- spithead (undercroft, 98): one shot high, one low, on a beat; turns away after three.
- acidjelly (lab, 100): spits up (mortar) and lashes near; acid pools with a gap.
- armoire (stacks, 100): the doors open before what it throws; topple marked, then on its face 50 ticks.
- bellhead (chapel, 100): falls where its shadow is; the ring runs out along the floor (jump).
- bonearcher (road, 100): straight, high, rain: in that order when he stands, broken when he moves.
- bonecrawler (ossuary, 100): lies as litter until he is past, lunges at his heels.
- bonegiant (ossuary, 100): smash held, stuck in the floor 40 ticks: climb-high hits to the skull then.
- bonesabre (armoury, 100): salute, lunge, fleche: the fleche carries it past him (opening).
- boneshield (ossuary, 100): shield up while he is in front; gbreak after two turned blows; back open after the slam.
- bonespear (armoury, 100): thrust high, fell low, thrustUp for a jump: one answer each.
- brander (undercroft, 100): jab leaves a glowing mark on the floor; fling only from far.
- bubbler (lab, 100): a wave along the floor to jump, bubbles he can burst to hurt it.
- candelabrum (chapel, 100): puts its lights out one by one as shots: with none it runs at him.
- candlepage (stacks, 100): flick, flare, swing: gutters after three.
- convict (undercroft, 100): one attack: the ball swung round (step in), thrown and dragged back (comeback).
- corpsecandle (ossuary, 100): one attack: circles, dips, dives; put out by a blow it lights again elsewhere.
- crownhead (spire, 100): throws the crown (comeback): bare until it has it back.
- doll (mirrors, 100): flops as if broken, lunges when he turns his back.
- emberskull (ossuary, 100): dash windup 17 to 20; leaves a line of fire behind it that dies out from its start.
- folio (stacks, 100): one attack: snaps, flaps up, drops on him (swoop).
- gazehead (observatory, 100): the beam swept slowly up or down: over or under; shut it cannot be hurt.
- gorgon (chapel, 100): the gaze only while her eyes are lit: turn his back; the lash near.
- inkshade (stacks, 100): flat on the wall, strikes from there; a pool on the floor shows where.
- jackbox (mirrors, 100): 0%: the tune first, out on the last note; each time one note shorter.
- janus (mirrors, 100): fire from one face, ice from the other: which turns first shows it.
- lectern (chapel, 100): preaches slowly pages at three heights; slams shut on a man beside it.
- maid (keep, 100): curtsy is her guard, sweep low, toss high.
- marionette (stacks, 100): hoisted up out of reach, comes down kicking on a mark; cut the strings from above.
- pillory (cloister, 100): charges with the frame, stuck in the wall.
- plaguebeak (stacks, 100): dive, stuck by the beak 36 ticks (swoop).
- putto (cloister, 100): swoop, then hides behind the nearest thing; giggles where it is.
- quicksilver (lab, 100): idle half: rush, split, rush from the other side, join (opening at the join).
- rug (keep, 100): wrap windup 17 to 20: ripples toward him; rolled up it hops away (opening).
- seamstress (stacks, 100): bobbin rolls out and back on its thread (comeback); snip when it is taut.
- starveling (undercroft, 100): goes for a man who drinks; leap, then gnaws the floor if it missed.
- wailmask (chapel, 100): one attack: weeps a pool, wails across it.
- wraith (oubliette, 100): goes through the wall and out at his back with a rune.

## Bundle E: Constructs, casters, the elements and the deep

66 kinds, 32 flagged (DULL 16, TOOTHLESS 6, UNFAIR 9, SPONGE 13, STATUE 1). Files: `constructs` (14), `casters` (14), `demons` (12), `deep` (13), `frost` (13)

- **cistocto** (aqueduct, 0, `src/foes/deep.js`) DULL TOOTHLESS SPONGE STATUE: one attack; idle 66%; 0% of his life a minute; 99 blows; it never moves. → 99 blows, 0%: never moves and never hurts: arms out of the water at marks, one after another; strike an arm to hurt it.
- **shardling** (observatory, 33, `src/foes/redo/shardling.js`) DULL TOOTHLESS: idle 90%; 16% of his life a minute. → 16%: rolls, sticks, shards out; the pieces come together again if left.
- **hellhound** (foundry, 37, `src/foes/demons.js`) DULL UNFAIR: one attack; idle 80%; air after 9. → one attack, no answer to the leap: windup 24, two leaps with a skid between.
- **stormcaller** (observatory, 39, `src/foes/redo/stormcaller.js`) DULL TOOTHLESS: one attack; falls before it acts 63%. → stake in the floor draws the bolt: knock it down.
- **stormeel** (aqueduct, 45, `src/foes/deep.js`) DULL TOOTHLESS: no attack seen; 4% of his life a minute. → no attack seen, 4%: charges the water: a hum 30 ticks, then out along a line.
- **gearspider** (foundry, 46, `src/foes/redo/gearspider.js`) DULL UNFAIR: idle 48%; leap after 16; rear after 15. → leap windup 16 to 20, over him to the other wall; stab under itself.
- **sawcart** (foundry, 49, `src/foes/constructs.js`) DULL UNFAIR: no attack seen; walk after 0. → one attack: contact on rails: runs to the end, sparks, comes back faster; stops dead when struck three times.
- **bombard** (armoury, 50, `src/foes/constructs.js`) DULL SPONGE: one attack; 10 blows. → one attack, never beaten: rolls after each shot, the shell bounces once (walk under), swabs out 60 ticks.
- **bellauto** (clock, 56, `src/foes/constructs.js`) DULL SPONGE: one attack; 9 blows. → one attack: rings a ring to jump; rings twice every third time (twice).
- **pitgargoyle** (keep, 56, `src/foes/demons.js`) DULL SPONGE: idle 54%; 9 blows. → 0%, swoop after 1: perched, a rune 28 ticks, stuck where it lands.
- **lashtoad** (conservatory, 60, `src/foes/redo/lashtoad.js`) DULL: idle 67%. → tongue pulls him in; croak before the leap.
- **astrologer** (observatory, 65, `src/foes/redo/astrologer.js`) DULL: one attack. → one attack, hard to win: stars fall in a constellation he can learn; rest 60.
- **turret** (armoury, 65, `src/foes/constructs.js`) DULL: one attack. → one attack: turns slowly, a sightline, three shots, cools 60.
- **augur** (observatory, 71, `src/foes/redo/augur.js`) DULL: one attack. → murder of crows from the side he looks at.
- **bellhermit** (aqueduct, 71, `src/foes/deep.js`) DULL: one attack. → 0%, one attack: goes into the bell (guard), comes out under him; ring to jump.
- **icewraith** (observatory, 71, `src/foes/redo/icewraith.js`) DULL: one attack. → icicle from above on a mark, attack at chest height: never together.
- **illusionist** (mirrors, 74, `src/foes/redo/illusionist.js`) TOOTHLESS: falls before it acts 63%. → three of him, one casts a shadow: hard to win: two only, and they never shoot together.
- **glacialknight** (observatory, 75, `src/foes/frost.js`) UNFAIR SPONGE: charge after 4; 14 blows. → charge after 1: a stamp 30 ticks first; ice wall behind him that a heavy breaks.
- **pendulum** (clock, 78, `src/foes/constructs.js`) UNFAIR: walk after 0; idle after 0; hurt after 0. → contact on a clock: honest; let it hurt only in its middle third.
- **thurifer** (keep, 82, `src/foes/redo/thurifer.js`) UNFAIR: circle after 0. → circle after 0: contact only on the censer, not on him; swing when he stands still.
- **irongolem** (armoury, 83, `src/foes/constructs.js`) SPONGE: 15 blows. → 0%, never beaten: launch marked, bolt high, quake to jump; winds down after the third.
- **crystalspider** (observatory, 84, `src/foes/frost.js`) TOOTHLESS: falls before it acts 100%. → no attack seen: shoots a thread that freezes a path, runs along it at him.
- **auroraserpent** (observatory, 85, `src/foes/frost.js`) SPONGE: 9 blows. → one attack: an S through the air he must read; body harmless, head live.
- **anvilhead** (armoury, 87, `src/foes/constructs.js`) SPONGE: 12 blows. → leap on a mark, stuck; ram to a wall.
- **barnacleknight** (aqueduct, 87, `src/foes/deep.js`) SPONGE: 11 blows. → hook then lift; guard shut like a shell, bash opens it.
- **brassgolem** (clock, 87, `src/foes/constructs.js`) SPONGE: 12 blows. → vents steam after three blows: the opening and the danger.
- **merrow** (aqueduct, 88, `src/foes/redo/merrow.js`) UNFAIR: drop after 1. → drop after 1: a splash above 24 ticks before.
- **gillwretch** (aqueduct, 90, `src/foes/redo/gillwretch.js`) UNFAIR: air after 15. → slides on its belly after the leap: stuck there.
- **chainfiend** (keep, 93, `src/foes/demons.js`) SPONGE: 14 blows. → hook pulls, wheel to jump, sweep: not more than two running.
- **hellknight** (spire, 93, `src/foes/demons.js`) SPONGE: 13 blows. → attack needs an answer: windup 34; three-blow phrase, then on one knee 45.
- **snowgolem** (observatory, 93, `src/foes/frost.js`) SPONGE: 13 blows. → loses an arm as it throws it; rolled snow grows as it comes.
- **rimescholar** (observatory, 96, `src/foes/redo/rimescholar.js`) UNFAIR: no answer to ~volley (36%). → never beaten: three spells in one order (fan, bolt, freeze), 50 ticks after freeze.

Clean; only if quick:

- furnace (armoury, 94): doors open: lob and roar, and only then can it be hurt well; shut between.
- haemomancer (chapel, 94): pays with his own life for the big one; transfuse can be cut.
- hexer (chapel, 94): the hex slows his swing until he strikes her.
- lichpriest (chapel, 94): chain from grave to grave: marks first.
- scribe (stacks, 94): one attack: writes the word, three letters at three heights; ink blot on the floor.
- alchemist (lab, 98): two flasks that meet: one alone does little.
- apprentice (chapel, 98): half his spells backfire: which one shows in the colour of the flame.
- gremlin (lab, 98): steals his swing's rhythm: hops back out of the first, bites after it.
- temptress (keep, 98): a kiss drawn slowly to him, turns if he turns; curse on a mark.
- angler (aqueduct, 100): one attack: the light first, the jaws behind it: strike the light and it comes blind.
- astronomer (observatory, 100): names a star: the flare falls where the last one fell plus one step.
- biledemon (lab, 100): spits, then breath from the ground up; bump for one beside it.
- bloat (aqueduct, 100): bursts where it dies: kick it at the others.
- bosun (aqueduct, 100): whistle calls the wave; javelin from far, two only.
- claygolem (lab, 100): mends itself with clay from the floor if left alone; slam, then a slow fist up.
- clockowl (clock, 100): dive, sweep, and a cuckoo's peep before each.
- clocksoldier (clock, 100): one attack: marches, halts, turns, aims, fires: a drill of 90 ticks he can learn; bayonet rush close.
- coil (lab, 100): one attack: charges up three ticks he can hear, arcs to the nearest metal; dead 40 ticks after.
- comet (observatory, 100): no attack seen: comes across the sky on a sightline 40 ticks, shatters; slow core left behind.
- cultist (chapel, 100): breath near, lob far; the mantle guards him while the next one speaks.
- firefiend (foundry, 100): burns brighter before the flare; walks through its own fire toward him.
- frostarcher (observatory, 100): arrow, ice where it lands, slides on it herself.
- frostmoth (observatory, 100): one attack: dust that slows, then a dive at the slowed.
- homunculus (lab, 100): windup 17 to 20; clings, thrown off by a hop.
- hornbrute (foundry, 100): rush windup 16 to 34, horns stuck in the wall.
- imp (lab, 100): shoots, blinks behind, breath; dizzy after two blinks.
- lamprey (aqueduct, 100): holds on until he turns twice.
- retortimp (lab, 100): one attack, idle most: throws, runs to refill, drinks its own once in a while (bigger).
- rimewolf (observatory, 100): breath low, leap over it.
- sleetsprite (observatory, 100): one attack: three in turn, the middle one held back.
- sluicecrab (aqueduct, 100): one attack: walks sideways, one claw guards, the other strikes; on its back after a heavy.
- starwisp (observatory, 100): dart in a star's five lines; the last is long.
- tidepriest (aqueduct, 100): nova to jump; spikes marked in a row.
- witch (observatory, 100): flies past dropping one flask, dives, tumbles off her broom if struck in the dive.
