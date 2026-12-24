# What the papers say: platformer and metroidvania design research

Written 23 December 2026. Research only; nothing in the repository was changed.

## 0. Read this first: what was and was not read

**The brief asked for 25 to 40 papers really read. That was not met.** This session's network policy
("Default", limited, no extra hosts) refused all four paper hosts I tried: arXiv (shell and WebFetch), jesperjuul.net,
julian.togelius.com and Hunicke's Northwestern page (shell). Its settings list no other paper host as allowed, and the
instructions here are not to probe, so AAAI, PMC, eScholarship, DiGRA and the rest were **not tried**. Only papers whose own lab or author keeps them in a public GitHub repository could be opened: **7**. For
the rest I ran about 78 web searches (over the ~60 budget). The search tool returns a machine-written digest of
abstracts and fragments, so for those a summariser stands between me and the paper.

| Mark | Meaning | How far to trust it |
|---|---|---|
| **FULL** | I read the whole text | Quote it |
| **PART** | I read the named parts of the text | Quote those parts |
| **EXCERPT** | Search digest of the abstract or fragments only; paper not opened | Direction of the finding is good; check before quoting a number |
| **SECOND-HAND** | Another paper's account of it | Hint |
| **TITLE** | Existence confirmed, no usable finding seen | Do not cite for a claim |
| **RECALLED** | From my training, not checked this session | Verify first |

Totals over the 66 entries: 6 FULL (2 of them already used by the project), 1 PART, 56 EXCERPT (a few hold two papers), 1 SECOND-HAND
(35), 1 TITLE (27), and 1 not re-read (21).
Everything under "for us" and all of section 2 is **our proposal**, not a literature result, unless a paper is named.

**To finish the job:** allow these hosts in the environment's network settings (the owner's decision) and re-run:
`arxiv.org`, `ojs.aaai.org`, `cdn.aaai.org`, `pmc.ncbi.nlm.nih.gov`, `www.frontiersin.org`, `journals.plos.org`,
`escholarship.org`, `dl.digra.org`, `core.ac.uk`, `eprints.whiterose.ac.uk`, `antoniosliapis.com`, `www.pcgworkshop.com`,
`webdocs.cs.ualberta.ca`, `jesperjuul.net`, `cs.wellesley.edu`, `dspace.wlu.edu`, `constellation.uqac.ca`,
`diglib.eg.org`, `cora.ucc.ie`, `www.um.edu.mt`, `gfx.cs.princeton.edu`.
Most worth opening first: Lescieux 2022, Mourato & Santos 2010 and thesis 2015, Hoek & Zagal 2025, Bao et al. 2026,
Stalnaker 2020, Summerville et al. 2017, Hullett 2012, Cuerdo 2022, Johanson et al. 2023, Lopes et al. 2015/2016.

---

## 1. The papers

### 1a. Opened and read

**1. Khajah, Roads, Lindsey, Liu, Mozer. "Designing Engaging Games Using Bayesian Optimization."** BayesOpt workshop 2015
version; the later version is CHI 2016 (doi 10.1145/2858036.2858253). https://bayesopt.github.io/papers/2015/khajah.pdf . **FULL** (workshop version).
- Flappy Bird; 958 people on random designs, then 201 on chosen ones. Three dials: pipe spacing, gap height (both visible), and a hidden steer toward the gap.
- With no hidden help, the two visible dials had "little or no impact on engagement". The best design was predicted at 30 s of unpaid play, which the authors put at +50% time on task.
- Maximum help, which players could see, was poor. The authors think players credit success to their own skill.
- *For us:* help him where he cannot see it (coyote time, jump buffer, ledge forgiveness, a foe's first blow slightly late, off-screen foes held). Never a visible easy mode in the room.

**2. De Roover. "Adaptive Checkpoints for Flow State Optimization in Video Games."** MSc thesis, Breda Univ. of Applied Sciences, June 2026.
https://zedero-git.github.io/ZDR-Portfolio/ . **PART** (abstract, flow and checkpoint review, game, system design, results, most of discussion and conclusion).
- VVVVVV, 64 one-screen rooms, n = 61. Fixed checkpoints: mean **139.6 deaths in 1,067 s**, 42 checkpoints activated, enjoyment **6.07/7**, frustration 4.00/7, 97% finished. That is about one death every 7.6 s in a much-enjoyed game.
- Fewer checkpoints (37 activated): 187 deaths, 1,395 s, enjoyment 6.16 (no difference). Overall frustration difference not significant (p = .066).
- Among people who play games but not platformers, frustration rose from 3.79 to 5.83 (p = .002, d = -1.39). Subgroups are tiny (4 to 14), so exploratory.
- Players' complaints: no checkpoint straight after a hard part, and "having to redo an easy section just to get to the actually challenging room".
- *For us:* deaths do not spoil fun, the walk back does. Put the safe footing immediately before the hard thing and another immediately after it.

**3. Huber, Auer, Boehlke, Edlinger, Ninaus. Poster on checkpoints and failure** (German), Univ. of Graz, April 2026. https://stefaneha.github.io/files/2026-04-10_OEGP.pdf . **FULL** (one-page poster). Preprint: "Graceful Failure", OSF vx6pr (EXCERPT).
- Own 2D platformer with and without checkpoints, n = 172, 20 minutes. With checkpoints: more levels (d = 0.59), more coins (d = 0.47), **more failures** (d = 0.50), smaller rise in frustration (d = 0.49), higher felt competence (d = 0.44), but also more pressure (d = 0.47).
- Effect on frustration ran through less frustration of the need for competence.
- Conflict: the preprint's digest says the checkpoint group was "less committed to optional rewards", while the poster says it collected more coins. Both may be true (more levels, smaller share), but check.
- *For us:* close safe points make people explore and risk more. Put optional jumps and side treasure just after a font or wayring.

**4. Smith, Cha, Whitehead. "A Framework for Analysis of 2D Platformer Levels."** Sandbox 2008. https://expressiveintelligence.github.io/papers/smith-sandbox-08.pdf . **FULL** (re-read).
- Level = cells joined by portals; a cell = rhythm groups; a rhythm group ends where the player may rest. Rest matters most in hard levels, because long action without pause makes errors (citing Nicollet 2004).
- A short arrhythmic group may be hard to master; a very long rhythmic one is hard by concentration.
- A guaranteed small reward beside a risky large one pays the player who fails.
- *For us:* mark every room as groups and rests. No group without a named rest tile.

**5. Smith, Treanor, Whitehead, Mateas. "Rhythm-Based Level Generation for 2D Platformers."** FDG 2009. https://expressiveintelligence.github.io/papers/smith-fdg-09.pdf . **FULL** (re-read for numbers).
- Rhythm groups are **5, 10, 15 or 20 s** long; three densities; beats regular, swung or random. Every group is joined to the next by a rest platform; a group may be repeated before the rest for more challenge.
- 14 kinds of jump geometry and 5 of movement came from two verbs. A chi-square test keeps the mix of kinds near what the designer asked for.
- Random platforms along a line were "playable" but "not much fun".
- *For us:* at 2 px a tick (120 px/s) a group is 600 to 2,400 px, or 0.9 to 3.75 screens. Reuse the chi-square idea to check a room's mix of challenge kinds.

**6. Hullett. "The Science of Level Design."** FDG 2010 doctoral consortium. https://expressiveintelligence.github.io/papers/khullett-fdg-doccon-camera-ready.pdf . **FULL** (3 pages; a proposal, no results).
- Ten FPS patterns in four families: positional advantage, large-scale combat, alternate gameplay, alternate routes.
- An enemy sniper over the way raises tension and slows the pace. The same perch given to the player slows the pace and **lowers** tension, unless he must defend its access.
- Entering an arena from a perch should slow it, compared with entering on its floor. This is a hypothesis in the paper.
- *For us:* the same bowman's ledge is a threat or a gift by who holds it. Alternate them, and let him take the perch.

**7. Fasola. "Nintendo's approach to level design in modern 2D games."** Student paper, Lindenwood Univ., 2021. https://frankief.github.io/assets/designs/NintendoLD.pdf . **FULL** (weak source: two levels described, no data).
- Four steps (introduce, develop, twist, conclude): first meeting on flat ground with no pit; then the same with a fall; then a new use; last, a hard optional version for a collectible with an easy way past it.
- Donkey Kong runs the four steps on **two mechanics combined**; Mario on one.
- *For us:* one idea a room, four beats, the last beat optional. Two ideas only when each has had its own room.

### 1b. Difficulty: jumps, motor skill, failure rate

**8. Mourato, Santos. "Measuring Difficulty in Platform Videogames."** Interacção 2010, doi 10.2312/pt.20101177. **EXCERPT.** Difficulty of a level built mostly from the player's chance of losing at each obstacle; uses an error-margin idea (named in Mourato's 2015 thesis, core.ac.uk/download/157634030.pdf). Formula not seen.
- *For us:* price each jump as a probability, then multiply along the way (section 2A).

**9. Isaksen, Nealen. "Comparing Player Skill, Game Variants, and Learning Rates Using Survival Analysis."** AIIDE. https://ojs.aaai.org/index.php/AIIDE/article/view/12846 . **EXCERPT.** Hazard functions and simulation, plus over 175 million plays of a Flappy Bird variant. Balancing one game for a wide range of skill is hard for measurable reasons, and learning changes the curve.
- *For us:* log where he dies per second of exposure (a hazard), not deaths per room. A spike of hazard in one spot is a design fault or a boss.

**10. Isaksen, Gopstein, Togelius, Nealen. "Exploring Game Space of Minimal Action Games via Parameter Tuning and Survival Analysis."** IEEE Trans. Games 10(2), 2018. **EXCERPT.** Small parameter changes, simulated with a model of human motor error, predict difficulty curves.
- *For us:* a bot with timing noise is a legitimate difficulty meter.

**11. Isaksen, Wallace, Finkelstein, Nealen. "Simulating Strategy and Dexterity for Puzzle Games."** CIG 2017, doi 10.1109/CIG.2017.8080427. **EXCERPT.** Difficulty splits into strategy and dexterity, measured with agents that make human-like errors; time pressure causes both kinds of error.
- *For us:* score a room on two axes, hands and head. Do not raise both at once on the main way.

**12. Lescieux. "Motor-difficulty evaluation framework of 2D platformer games' levels."** MSc, UQAC 2022. https://constellation.uqac.ca/9274/ . **EXCERPT**, no results seen. A mathematical model of motor difficulty meant to replace targeted difficulty tests.
- *For us:* closest existing work to our jump model; open it first.

**13. Aponte, Levieux, Natkin. "Measuring the level of difficulty in single player video games."** Entertainment Computing 2(4), 2011. **EXCERPT**, definition not seen.

**14. Constant, Levieux, Buendia, Natkin. "From Objective to Subjective Difficulty Evaluation in Video Games."** INTERACT 2017. https://dl.ifip.org/IFIP-LNCS/hal-01678476v1 . **EXCERPT.** Players bet on their own chance; three games (motor, sensory, logical). They **underestimate high difficulty**; gender, self-efficacy, risk aversion and gaming habit did not explain it.
- *For us:* a room must *look* as hard as it is. Show the pit, the spikes and the foe on the landing before the first jump.

**15. Jennings-Teats, Smith, Wardrip-Fruin. "Polymorph."** AIIDE / PCG workshop 2010. **EXCERPT.** Difficulty learned from players rating short platform segments; levels then built chunk by chunk.
- *For us:* rate screens, not rooms.

**16. Wilson, Shenhav, Straccia, Cohen. "The Eighty Five Percent Rule for optimal learning."** Nature Communications 10:4646, 2019. PMC6831579. **EXCERPT.** Best training error about **15.87%** for gradient-descent learners on binary tasks with Gaussian noise. The author warns the exact figure matters less than there being a sweet spot.
- *For us:* a teaching beat should succeed about 85% of the time. An orientation, not a law: it is not about games.

**17. Strojny, Strojny, Rębilas. "Player involvement as a result of difficulty."** PLOS ONE 18(3) e0282966, 2023. **EXCERPT.** Icy Tower, n = 42, four rising difficulties. Involvement **rises with difficulty while success looks possible, then falls sharply** when it is impossible.
- *For us:* hard is fine; hopeless is not. Every hard passage shows its solution, and a gated one shows its gate.

**18. Allart, Levieux, Pierfitte, Guilloux, Natkin. "Difficulty influence on motivation over time in video games using survival analysis."** FDG 2017, doi 10.1145/3102071.3102085. **EXCERPT.** Rayman Legends and The Division. Early hours differ: in Rayman failure is blamed on the player's skill, in The Division the avatar can be strengthened quickly.
- *For us:* we have both. Early failures should be curable by gear or level, so keep a smith, chest or draught within reach of the first hard wall.

**19. Lomas et al. "Is Difficulty Overrated?"** CHI 2017, doi 10.1145/3025453.3025638. **EXCERPT.** Over 20,000 learners in a maths game: harder was less motivating in almost all cases. Moderate novelty was best. Suspense from close games helped (n = 6,511).
- *For us:* spend effort on novelty and close calls before raising numbers. An educational game, so weaker for our audience.

**20. Fong, Zaleski, Leach. Challenge-skill balance and flow, a meta-analysis.** J. Positive Psychology 2015. **EXCERPT.** 28 studies; moderate link to flow, smaller to intrinsic motivation; leisure or work changes it.
- *For us:* balance matters but does not make the fun alone.

**21. Furia & Mocci 2025, Aramini et al. 2018** already used by the project; not re-read (on arXiv, which is refused). Aramini's digest: success probability of single jumps, validated with people.

### 1c. Failure, death, checkpoints, souls-likes

**22. Juul. "In Search of Lost Time: On Game Goals and Failure Costs."** FDG 2010, pp. 86-91. https://jesperjuul.net/text/losttime/ . **EXCERPT.** Cost of failure = time lost + a psychological part (how failure is announced, how repetitive the replay is). A game can have many failures and still feel cheap to fail.
- *For us:* tune seconds lost, not deaths. Section 2A uses this.

**23. Johanson, Piller, Gutwin, Mandryk. "If at First You Don't Succeed."** CHI PLAY 2023, doi 10.1145/3611033. **EXCERPT** (details SECOND-HAND via no. 2: 150 players, custom platformer). Checkpoints and breaks both help progress, together most; neither harmed skill in a transfer task.
- *For us:* generous safe points do not make worse players.

**24. Cuerdo, Mahajan, Melcer. "Die-r Consequences."** CoG 2021, doi 10.1109/CoG52621.2021.9618894; and Cuerdo's 2022 UCSC thesis "Fail and Retry" (escholarship.org/uc/item/58z477g6). **EXCERPT.** n = 72; only the respawn point differed, and experience differed. More deaths went with more immersion. The taxonomy comes from 62 platformers.
- *For us:* the respawn rule is a design lever of the same rank as foe placement.

**25. Petralito, Brühlmann, Iten, Mekler, Opwis. "A Good Reason to Die."** CHI 2017, doi 10.1145/3025453.3026047. **EXCERPT.** 95 Dark Souls III players just after release. Positive challenge experiences were enabled by negative events, including death.
- *For us:* leave some deaths in. Make each one teach something.

**26. Frommel, Klarkowski, Mandryk. "The Struggle is Spiel."** FDG 2021, doi 10.1145/3472538.3472565. **EXCERPT.** n = 182. *Temporary* failure is part of the joy of success; *perpetual* failure is not.
- *For us:* a third death at one spot should already be giving something (shortcut, learned tell, coin kept).

**27. Foch, Kirman. "Slow down and look."** FDG 2021. **TITLE** for findings (asks what players see as failure's benefits).

**28. Fan. "Why Do We Suffer for Fun? Ordeal Pleasure in Souls-like Games."** DiGRA 2026, arXiv 2603.26677. **EXCERPT.** Theory from Dark Souls, Elden Ring, Hollow Knight, Lords of the Fallen, The Surge: "fair, learnable adversity" plus frustration that points at future mastery, amplified by shared stories.
- *For us:* show him early the thing he will one day beat.

**29. Sun et al. "Struggle as Flow."** arXiv 2604.15318, 2026. **EXCERPT.** Argues that hard, clear and fair play makes its own kind of flow; knowledge over statistics.

**30. Larche, Musielak, Dixon. "The Candy Crush Sweet Tooth."** J. Gambling Studies 33(2). PMC5445157. **EXCERPT.** n = 60. Near-misses were the **most frustrating** outcome *and* gave the strongest urge to go on. The authors link this to playing longer than intended.
- *For us:* visible closeness (a boss's last sliver, the ledge just missed) is powerful. Let it arise from honest play; never fake it.

### 1d. Uncertainty, curiosity, flow, frameworks

**31. Abuhamdeh, Csikszentmihalyi, Jalal. "Enjoying the possibility of defeat."** Motivation and Emotion 39(1), 2015. **EXCERPT.** Close games were enjoyed more than easy wins, through suspense, though wide wins felt more competent. Given the choice, people took the more suspenseful games.
- *For us:* aim for fights won at 20 to 50% life, not at 95% (the range is ours).

**32. Deterding, Andersen, Kiverstein, Miller. "Mastering uncertainty."** Frontiers in Psychology 13:924953, 2022. **EXCERPT.** Enjoyment tracks doing *better than expected*; games please by regular speed-ups in reducing uncertainty.
- *For us:* after every new kind, a moment where he plainly has it mastered.

**33. Gómez-Maureira, Kniestedt, van Duijn, Rieffe, Plaat. "Level Design Patterns That Invoke Curiosity-Driven Exploration."** CHI PLAY 2021. **EXCERPT.** 3D game, n = 254: the patterns raised exploration; an explicit goal weakens it.
- *For us:* do not mark the goal in rooms meant for wandering. Pattern names were not confirmed.

**34. Sweetser, Wyeth. "GameFlow."** Computers in Entertainment 2005, doi 10.1145/1077246.1077253. **EXCERPT.** 38 criteria in eight elements: concentration, challenge, skills, control, clear goals, feedback, immersion, social interaction.
- *For us:* usable as a critic's checklist once the 38 are in hand.

**35. Chen, "Flow in Games" (2006 thesis).** **SECOND-HAND** (no. 2). Challenge should come in waves, and players should steer their own difficulty by choices built into play.
- *For us:* a hard high road and an easy low road in the same room does more than a menu setting.

**36. Hunicke, LeBlanc, Zubek. "MDA."** 2004. **EXCERPT.** Mechanics make dynamics make aesthetics; eight aesthetics.
- *For us:* name the feeling first. Ours are challenge, discovery, sensation, fantasy.

**37. Hunicke, Chapman 2004 and Hunicke 2005 (Hamlet).** **EXCERPT / SECOND-HAND.** Watches the odds of death and adjusts supply "just enough". Per no. 2: help must be unnoticed, and rules must stay consistent.
- *For us:* a candle's drop may lean to life when he is low. Foes' numbers may not change.

**38. Linehan, Bellord, Kirman, Morford, Roche. "Learning curves."** CHI PLAY 2014. https://cora.ucc.ie/handle/10468/3461 . **EXCERPT.** Portal, Portal 2 co-op, Braid, Lemmings: each skill comes alone, in a simple case, is then mixed with old skills, and complexity rises until the next skill.
- *For us:* the order for foes, hazards and relics (metric C9).

**39. Butler, Andersen, Smith, Gulwani, Popović. "Automatic Game Progression Design through Analysis of Solution Features."** CHI 2015, doi 10.1145/2702123.2702330. **EXCERPT.** 2,377 players: a progression computed from which concepts, *and which combinations*, each level needs was comparable to an expert's.
- *For us:* keep a table of foe pairs met so far; a new pair is as new as a new foe.

**40. Cook's skill atoms and skill chains.** **EXCERPT**, through a paper by Horn, Cooper, Deterding and Cook's slides. Skills form a graph; a skill burns out when using it costs too much or pays too little.
- *For us:* a relic needs a use every few rooms or it burns out.

**41. Pichlmair, Johansen. "Designing Game Feel: A Survey."** arXiv 2011.09201. **EXCERPT.** Over 200 sources; three domains (physicality, amplification, support) with tuning, juicing and streamlining. No frame counts seen.

**42. Fasterholdt, Pichlmair, Holmgård. "You Say Jump, I Say How High?"** DiGRA/FDG 2016. https://dl.digra.org/index.php/dl/article/view/771 . **EXCERPT.** The feel of a jump in 21 measurable features (input, ground, jump, air control, release, details). Values not seen.

**43. Kao. "The effects of juiciness in an action RPG."** Entertainment Computing 2020, doi 10.1016/j.entcom.2020.100359. **EXCERPT.** n = 3,018, four levels of juice. A later paper reports that **none and extreme both hurt**.
- *For us:* full effects for a kill, a heavy blow and a clean dodge; plain hits stay modest.

**44. Hicks, Gerling, Dickinson, Vanden Abeele. "Juicy Game Design."** CHI PLAY 2019. **EXCERPT.** Embellishment always looked better, but changed felt competence only in some conditions.
- *For us:* effects will not rescue a dull room.

### 1e. Levels, encounters, tension

**45. Summerville, Mariño, Snodgrass, Ontañón, Lelis. "Understanding Mario."** FDG 2017, doi 10.1145/3102071.3102080. **EXCERPT.** Some computed metrics correlated with human ratings close to the limit set by people's agreement with each other. Leniency = sum of a weight per object minus the mean gap width.

**46. Mariño, Reis, Lelis. "An Empirical Evaluation of Evaluation Metrics of Procedurally Generated Mario Levels."** AIIDE 2015. **EXCERPT.** People clearly preferred one generator and the metrics missed it. "Should not be used in lieu of user studies."
- *For us (45 and 46):* metrics find faults, they do not certify fun. Keep the critics and real play.

**47. Dahlskog, Togelius: Mario patterns (2012, 2014).** **EXCERPT.** Themes such as enemies, gaps, stairs; micro (slice), meso and macro (sequence) patterns. The full list was not found.
- *For us:* count patterns at three sizes: tile group, screen, room chain.

**48. Hullett, Whitehead. "Design Patterns in FPS Levels."** FDG 2010; Hullett's thesis 2012 (escholarship.org/uc/item/1m25b5j5). **EXCERPT**; see no. 6.

**49. Rivera, Hullett, Whitehead. "Enemy NPC Design Patterns in Shooter Games."** 2012. **EXCERPT.** Foes grouped by how they move (flanking, passive, slow push, rush, cautious); pacing = how much a foe makes the *player* move.
- *For us:* tag every kind with the movement it demands (stand, back off, close in, jump, duck, turn). Mix demands, not sprites.

**50. Booth. "The AI Systems of Left 4 Dead"** (2009 slides, Valve). **EXCERPT.** Peaks and valleys on purpose. Valve's wiki shows mobs spawning only in BUILD_UP, and one script block with sustain-peak 5 to 10, relax interval 1 to 5, relax flow travel 50 (I could not tell whether these are defaults).
- **RECALLED, unverified:** the slides give about 3-5 s of sustained peak, then a relax of about 30-45 s or until the players have moved far enough. Check the PDF.

**51. Lopes, Liapis, Yannakakis. "Targeting Horror via Level and Soundscape Generation"** (AIIDE 2015) and **"Framing Tension for Game Generation"** (ICCC 2016). **EXCERPT.** The designer draws a tension curve over rooms; rooms, monsters and sound are searched to fit; sound follows the tension *actually* reached.
- *For us:* draw each area's curve first, compute the real one, look at the gap. Music and air follow the real one.

**52. Liapis, Yannakakis, Togelius. "Towards a Generic Method of Evaluating Game Levels."** AIIDE 2013. **EXCERPT.** Six formulas for area control, exploration, balance; tried on strategy maps and roguelike dungeons.

**53. Liapis. "Multi-segment Evolution of Dungeon Game Levels."** GECCO 2017, doi 10.1145/3071178.3071179. **EXCERPT.** Sketch the whole map first; the sketch sets each segment's aims.
- *For us:* give every room its job from the area plan before drawing it.

**54. Siu, Butler, Zook. "A Programming Model for Boss Encounters in 2D Action Games."** AIIDE workshop. **EXCERPT.** Bosses as composed parts with their own behaviours. No tuning numbers.

**55. Viana, Pereira, Toledo. "Illuminating the Space of Dungeon Maps, Locked-door Missions and Enemy Placement Through MAP-Elites."** arXiv 2202.09301. **EXCERPT.** Dungeons as trees of rooms with locks and foes; players enjoyed them.

**56. Van der Linden, Lopes, Bidarra. "Procedural Generation of Dungeons."** IEEE TCIAIG 6(1), 2014. **EXCERPT.** What is missing is control through gameplay criteria, not speed.

### 1f. Metroidvania: maps, gates, getting lost

**57. Bao, Weng, Ding, Du, Zang, Wang, Yan. "Functional node layout in Metroidvania game worlds."** PLOS ONE 21(7), 2026, doi 10.1371/journal.pone.0354705. **EXCERPT.** Blasphemous 2 as a graph. Save points cover their surroundings within a few steps, overlap, and sit near the centre, like strongholds. Teleports and bosses follow other rules. Tools: nearest-neighbour index on path length, k-hop reach, closeness and betweenness.
- *For us:* put fonts on high-closeness rooms, and measure k-hop cover (metrics C16, C17).

**58. Hoek, Zagal. "Analyzing the Challenge of Navigation through the Metroid Series."** DiGRA 2025. https://dl.digra.org/index.php/dl/article/view/2448 . **EXCERPT.** Finding your way = **destination** (where), **routing** (how), **execution** (doing it), each with its own difficulty.
- *For us:* on any stretch only one of the three should be hard.

**59. Stalnaker. "Procedural Generation of Metroidvania Style Levels."** Washington and Lee, 2020. https://dspace.wlu.edu/bitstream/handle/11021/34738/WLURG38_Stalnaker_CSCI_2020.pdf . **EXCERPT.** Map as a directed graph; a gating taxonomy; "gate ordering" is the order in which gate items are collected.
- *For us:* keep the gate order as data and prove it reachable.

**60. Tang, Shi. "Designing Multi-Mode Player Abilities to Enhance Backtracking in Metroidvania Levels."** Chalmers MSc 2026. **EXCERPT.** Going back is felt as *re-reading* a place, not walking it again, when each form is clear, cues are consistent and the main way stays plain.
- *For us:* a return trip must meet something new: route, foe or view.

**61. Mawhorter, Ruslanova, Mawhorter. "Representing Exploration in Metroidvania Games"** (2022) and **Boakye et al., "Decision Mapping: Hollow Knight and Yoku's Island Express"** (undated draft). https://cs.wellesley.edu/~pmwh/mvmap/ . **EXCERPT.** Room graphs work, but one map plus a trail loses what the player *knew*; record the graph at each step. Death rules reshape the play cycle.
- *For us:* test an area by its *known* exits over time: how many open leads he holds at each room.

**62. "Utilization of Visual Cues to Improve Navigation in Metroidvania-style Level Design."** core.ac.uk/works/156889970, author not seen. **EXCERPT.** Four prototypes; combined cues guided best.

**63. Xu, Morris. "Procedural Generation in 2D Metroidvania Game with Answer Set Programming and Perlin Noise."** IJAIA 14(3), 2023. **EXCERPT.** Chief danger: a key behind its own gate.
- *For us:* a soft-lock check over every relic order.

**64. Ashmore, Nitsche. "The Quest in a Generated World."** DiGRA 2007. **EXCERPT.** Key-and-lock puzzles as progress through space.

**65. Dormans' cyclic generation.** **EXCERPT**, from articles about it. Build loops, not branches: two ways between start and goal (one hidden, one dangerous, one locked), then nest loops inside loops.
- *For us:* every area is one big loop with small ones inside it.

**66. Andriano, Caracciolo. "Metroidvania Ecologies."** Eludamos 16(2), 2025. **EXCERPT.** Linked maps make the place feel alive and not his. Mood, not metrics.

### 1g. Looked for and not found, or not looked for
- **Not found:** Wehbe et al. 2017 on incremental difficulty in platformers; Dawe on managing NPC attacks; any experiment giving milliseconds for enemy telegraphs; any paper on exact enemy spacing in 2D action games. **The literature I could reach gives no number for telegraph length or foe density.**
- **Not searched (budget):** Canossa, Lankoski, Machado, Swink's book, Juul's *Art of Failure*.

---

## 2. Synthesis (our proposals, built on the above)

### A. A difficulty model we can compute

#### A1. One jump
From this game's constants (`src/player.js`: run 2 px/tick, jump 5.5, gravity 0.215, coyote 6 ticks, tile 16) I simulated a
full-speed, full-press jump and counted the ticks in which a press still lands him. The result is linear:

    W(g, h) = C(h) - 8 g        ticks of press window; g = gap in tiles, h = rise in tiles

| rise h | +4 | +3 | +2 | +1 | 0 | -2 | -4 |
|---|---|---|---|---|---|---|---|
| C, single jump | 37 | 46 | 51 | 54 | 58 | 63 | 68 |
| C, with the Raven Step at the apex | 80 | 83 | 86 | 88 | 91 | 96 | 101 |

Checked against the simulation within 2 ticks everywhere tried. Apex is 4.4 tiles. **Every tile of gap costs 8 ticks (133 ms).**
Limits: measured outside the game; no boots, no head-room check, no slopes. Air control is assumed to cure overshoot.

Widest gap by grade:

| Grade | W | h=+4 | +3 | +2 | +1 | 0 | -2 | -4 |
|---|---|---|---|---|---|---|---|---|
| Free | 20+ | 2 | 3 | 3 | 4 | 4 | 5 | 6 |
| Fair (main way) | 12-19 | 3 | 4 | 4 | 5 | 5 | 6 | 7 |
| Firm (main way, late) | 8-11 | 3 | 4 | 5 | 5 | 6 | 6 | 7 |
| Hard (side way) | 5-7 | 4 | 5 | 5 | 6 | 6 | 7 | 7 |

So the house rule "3 to 4 up, 6 across at most" holds only on the flat or going down. **6 across and 3 up cannot be made** without the Raven Step.

Chance of one try, with timing error sigma in ticks:

    P = 2 Phi(W_eff / (2 sigma)) - 1        sigma: new player 5, ordinary 3, skilled 1.7   (guesses; fit from play logs)

| W | 4 | 6 | 8 | 10 | 12 | 16 | 20 |
|---|---|---|---|---|---|---|---|
| new | .31 | .45 | .58 | .68 | .77 | .89 | .95 |
| ordinary | .50 | .68 | .82 | .90 | .95 | .99 | 1.0 |
| skilled | .76 | .92 | .98 | 1.0 | 1.0 | 1.0 | 1.0 |

`W_eff` = W cut by what overlaps the jump: a moving threat leaves only the ticks its lane is clear; a foe on the landing
takes (its body + reach) / 2 ticks off the near side; low head room shortens the arc, so re-simulate. This matches the house rule that the overlap is the difficulty.

**A passage.** `D = sum of -ln(P_i)`, `P_passage = exp(-D)`. **Cost of failure** (after Juul 2010):

    lost = (1/P_passage - 1) * t_back        expected seconds repeated; t_back = seconds from respawn or fall to the try

Suggested caps for an ordinary player: main way `lost` <= 10 s; side treasure <= 30 s; an optional trial <= 90 s with t_back <= 5 s.
A fall on the main way should land him in a lower route, not kill him.

#### A2. One encounter
For foe i: life hp, blow a (x HARD.atk 1.3, capped at 0.30 of his life), blows a second f, tell in ticks w.

    TTK_i   = hp_i / dps_hero + approach_i
    dodge_i = Phi((w_i - 15) / 5)                     15 ticks (250 ms) to react, spread 5: RECALLED rule of thumb, tune it
    p_i     = f_i * a_i * (1 - dodge_i) / HP          share of life lost a second while it is attacking
    P(t)    = top 2 melee p + top 2 ranged p of those alive        (the attack tokens in F; a third where HARD.crowd lets one in)
    Loss    = G * sum over the kill order of TTK_k * P(t_k),  and hits <= 1 per 80 ticks where he is thrown

Kill order: greatest p/TTK first for a skilled player, nearest first for an ordinary one. Because tokens cap the pressure, **more
foes make a fight longer, not sharper**; sharper comes from mixing a melee token with a ranged one.

`G`, the ground (multiply; all guesses): threats from both sides 1.25; ranged foe above 1.2; foe on or beside a landing 1.3; pit behind him 1.2; low vault 1.1; good perch for him 0.8; choke in his favour 0.8.

| Encounter | Loss, ordinary player |
|---|---|
| filler | 3-8% |
| standard | 10-18% |
| test at the end of a stretch | 25-35% |
| ambush or vigil | 35-50% |
| between two fonts, in all | 80-110% before draughts |

`tools/combat_telemetry.mjs` and `lord_bots.mjs` can replace most of these guesses with measurements.

### B. A pacing model

**Three nested waves.** Bold = from a paper; the rest is ours.

| Scale | Length | Shape |
|---|---|---|
| Rhythm group | **5 to 20 s** (Smith 2009) = 0.9 to 3.75 screens at a run | 2 to 5 demands, then a rest tile |
| Room or fight | 30 to 90 s | quiet read, first threat, overlap, peak, air |
| Area | 20 to 40 min | four or five rising peaks, each valley above the last, a deep calm before the lord |

**Tension per screen**, 0 to 1:

    T_n = 0.6 * T_(n-1) + 0.4 * (Loss_n / 0.35) + 0.15 * new_n + 0.1 * dark_or_sealed_n - 0.5 * rest_n

`new` = first meeting with a foe, pair or hazard; `rest` = font, wayring, view, no foe. Clamp to 0..1.

Target over a 12-room area: `.2 .35 .5 | .2 | .45 .65 | .3 | .55 .75 | .35 | .1 | 1.0`. As a rule of thumb no more than 3 rooms in a row above .6 or below .25, and never two peaks of the same kind together.

**Why:** rest before and after hard parts (2, 4, 7); peaks and valleys planned (50, 51); waves (35); moderate novelty (19); a kind met alone, then mixed (7, 38, 39). The Left 4 Dead times are RECALLED and for a different genre: do not copy.

### C. Quality checks we can measure

**Room**
1. Every jump on the main way has W >= 8 (>= 12 in the first third of the game).
2. `lost` within the caps of A1. No main-way fall costs more than 10 s to undo.
3. A rest of at least 1.5 s of clear floor (12 tiles) after every rhythm group, and none longer than 20 s without one.
4. Rest *directly before* the hardest thing and *directly after* it (2).
5. First threat can be seen at least 1.5 s before it can hurt.
6. At least 3 different movement demands in a combat room (49); no single demand over 50%.
7. Share of the room's area that is used by some route or foe >= 70%. Vertical use: at least 2 heights with a reason to stand on each.
8. At least one real choice: two routes differing in risk *and* pay. The easy one is always open (7, 35).
9. **Order of teaching:** each kind, hazard and *pair* appears alone and safely, then with a cost, then twisted, then tested (38, 39). Report first meetings that break it.
10. Hands and head not both raised on the main way (11).
11. One idea a room, or two that have each had their own (7).

**Neighbouring rooms**
12. Pattern distance: no screen pattern (ground shape + foe mix + demand) repeats within 6 rooms unless twisted; chi-square of the room's challenge mix against the area's plan (5).
13. Foe mix: overlap between neighbouring rooms (Jaccard) <= 0.6.

**Area graph**
14. Loops: E - V + 1 >= 3 for an area of 12 to 16 rooms, one of them spanning at least half the area (65).
15. Dead ends <= 20% of rooms; every one pays (relic, chest, view, tale). No dead end deeper than 2 rooms without a way out.
16. Fonts: every room within 3 hops of one; the lord's door within 1; fonts and wayrings among the top third by closeness (57).
17. Betweenness: the 2 or 3 rooms crossed most must be the best to cross (short, many-levelled, changing). They will be seen most often.
18. Open leads held at any time: 2 to 4. Below 2 it is a corridor, above 5 he is lost (61; the numbers are ours).
19. Destination, routing, execution: at most one hard on any stretch (58).
20. Each relic: a use in the room where it is found, 3 more within 8 rooms, and 2 or more old gates seen *before* it (40, 60).
21. A return trip over 3 rooms has a shortcut, or something changed (60).
22. No key behind its own gate in any reachable order (63).

**From play**
23. Deaths per second of exposure, per screen; any screen over 3 times the area's median is looked at (9).
24. Life left at the end of a fight: median 40 to 70%, one fight in five under 25% (31).
25. Third death at the same place: rare on the main way (26).

A room that passes all of these may still be dull (46). These find faults; play and critics find fun.

### D. What the literature says makes it FUN
1. Doing **better than you expected**, again and again (32).
2. Winning something you **could have lost** (31).
3. Hard, while it still **looks possible**; hopeless kills it (17).
4. Failing is part of it, if it is **temporary** and yours to fix (25, 26).
5. Failure must be **cheap in time**: 140 deaths in 18 minutes still scored 6.07 of 7 (2, 22).
6. Safe points make people **braver**, not worse (3, 23).
7. A new thing **alone first**, then mixed, then turned over (7, 38, 39).
8. **Some** novelty all the time beats a lot at once (19).
9. **Rhythm**: seconds of doing, then a breath (4, 5).
10. **Help nobody notices** beats help you can see (1).
11. Places that raise a **question**, and coming back that changes the answer (33, 60).
12. Effects in **middling** amount; metrics find faults, only people find fun (43, 46).
