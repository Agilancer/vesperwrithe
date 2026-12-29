> **Changed since (23 December 2026):** the `miniboss` track (Steel Behind the Altar) is out of the game. Scenarios play ten songs of
> their own, dealt at random with none repeated till all have been heard: `SCEN_SONGS` and `dealScenSong` in `src/audio.js`.
> Every mention of `miniboss` below is history.
>
> **Changed since (29 December 2026):** which lord fights to which of the four boss songs is `BOSS_SETS` in `src/audio.js` (it was the default song in fifteen places).

# Claude Code Instructions — Importing the Vesperwrithe Soundtrack

This package adds the complete 45-track original soundtrack — a dedicated 1-to-1 theme for all 33 playable areas plus all 12 system, boss, and ending cues — (including dedicated themes for Bellmourn, The Gallowswood, The Vesper Road, Phobos Lower & Upper Quarters, Castle Velscour wings, save room, shop, mini-boss/elite encounters, 5 boss themes including a dedicated Final Boss climax, game over, victory fanfare, and ending credits) to **Vesperwrithe** (`Agilancer/vesperwrithe`) while preserving the project's core constraints from `CLAUDE.md`:
- Plain browser JavaScript (ES modules, no build step, no external dependencies).
- Full **iPhone Safari** compatibility (strictest audio unlock and volume rules) and Bluetooth controller support.
- Zero console errors under `node tools/shot.mjs`.

---

## 1. Files Included in This Zip (45 Tracks — Complete 1-to-1 OST)

- `assets/audio/music/vesper_for_a_fallen_king.mp3` & `.ogg` — **Vesper for a Fallen King** (`title` — Title screen gothic orchestral theme, 80 BPM).
- `assets/audio/music/midnight_at_the_stone_hearth.mp3` & `.ogg` — **Midnight at the Stone Hearth** (`town` — Bellmourn nocturnal town theme, 80 BPM).
- `assets/audio/music/candlelight_curiosities.mp3` & `.ogg` — **Candlelight Curiosities** (`shop` — Merchant & apothecary shop dark-baroque theme, 120 BPM).
- `assets/audio/music/haven_of_the_hallowed.mp3` & `.ogg` — **Haven of the Hallowed** (`save` — Save Room / Sanctuary Shrine serene ambient theme, 80 BPM).
- `assets/audio/music/beneath_the_bramble.mp3` & `.ogg` — **Beneath the Bramble** (`woods` — The Gallowswood haunted forest exploration theme, 120 BPM).
- `assets/audio/music/before_the_final_bell_tolls.mp3` & `.ogg` — **Before the Final Bell Tolls** (`road` — The Vesper Road moonlit road exploration theme, 100 BPM).
- `assets/audio/music/midnight_at_phobos_gate.mp3` & `.ogg` — **Midnight at Phobos Gate** (`phobos` — City State of Phobos gate & The Barbican gothic baroque rock theme, 112 BPM).
- `assets/audio/music/toll_of_the_chainmarket.mp3` & `.ogg` — **Toll of the Chainmarket** (`chainmarket` — The Chainmarket sinister gothic baroque rock theme, 120 BPM).
- `assets/audio/music/stained_glass_vigil.mp3` & `.ogg` — **Stained Glass Vigil** (`cinder` — The Cinder Quarter smoldering gothic rock & weeping cello theme, 92 BPM).
- `assets/audio/music/midnight_spires.mp3` & `.ogg` — **Midnight Spires** (`rookeries` — The Rookeries agile rooftop gothic baroque rock theme, 120 BPM).
- `assets/audio/music/vigil_by_the_iron_gate.mp3` & `.ogg` — **Vigil by the Iron Gate** (`barracks` — Barracks Ward martial gothic orchestral rock theme, 120 BPM).
- `assets/audio/music/waltz_of_the_pale_hallows.mp3` & `.ogg` — **Waltz of the Pale Hallows** (`boneyards` — The Bone Yards macabre Danse Macabre gothic rock theme, 120 BPM).
- `assets/audio/music/midnight_at_the_bastion.mp3` & `.ogg` — **Midnight at the Bastion** (`tanners` — Tanners' Steps moody noir gothic baroque & accordion theme, 80 BPM).
- `assets/audio/music/the_obsidian_spire.mp3` & `.ogg` — **The Obsidian Spire** (`magesrise` — Mages' Rise mystical arcane gothic progressive rock theme, 145 BPM).
- `assets/audio/music/midnight_in_the_gilded_hall.mp3` & `.ogg` — **Midnight In The Gilded Hall** (`phobos_upper` — Phobos Dukes' Row decadent gothic baroque rock theme, 80 BPM).
- `assets/audio/music/stones_of_the_cursed_gate.mp3` & `.ogg` — **Stones of the Cursed Gate** (`approach` — The Castle Approach heroic symphonic gothic metal theme, 150 BPM).
- `assets/audio/music/vesperwrithe_throne.mp3` & `.ogg` — **Vesperwrithe Throne** (`hall` — Grand Entrance & Castle Velscour default exploration theme, 120 BPM).
- `assets/audio/music/the_librarians_lament.mp3` & `.ogg` — **The Librarian's Lament** (`library` — The Library & Long Library Stacks baroque chamber theme, 115 BPM).
- `assets/audio/music/beneath_the_weeping_statues.mp3` & `.ogg` — **Beneath the Weeping Statues** (`cloister` — Marble Cloister graceful baroque gothic rock theme, 120 BPM).
- `assets/audio/music/beneath_the_stained_glass.mp3` & `.ogg` — **Beneath the Stained Glass** (`chapel` — Royal Chapel solemn cathedral orchestral theme, 96 BPM).
- `assets/audio/music/beneath_the_stone_vaults.mp3` & `.ogg` — **Beneath the Stone Vaults** (`crypt` — The Undercroft claustrophobic subterranean theme, 80 BPM).
- `assets/audio/music/beneath_the_bone_arches.mp3` & `.ogg` — **Beneath the Bone Arches** (`ossuary` — Ossuary Catacombs driving subterranean neoclassical gothic metal theme, 120 BPM).
- `assets/audio/music/beneath_the_cathedral_floor.mp3` & `.ogg` — **Beneath the Cathedral Floor** (`oubliette` — The Oubliette oppressive pitch-black dark gothic ambient theme, 60 BPM).
- `assets/audio/music/the_alchemists_glass_study.mp3` & `.ogg` — **The Alchemist's Glass Study** (`lab` — Alchemist's Laboratory crystalline arcane gothic theme, 120 BPM).
- `assets/audio/music/reflections_in_cursed_silver.mp3` & `.ogg` — **Reflections in Cursed Silver** (`mirrors` — Gallery of Mirrors hypnotic 3/4 ghostly baroque waltz theme, 120 BPM).
- `assets/audio/music/beneath_the_sunken_wharf.mp3` & `.ogg` — **Beneath the Sunken Wharf** (`wharf` — The Drowned Wharf melancholic subterranean water-cavern theme, 80 BPM).
- `assets/audio/music/liturgy_of_the_flood.mp3` & `.ogg` — **Liturgy of the Flood** (`aqueduct` — Drowned Aqueduct fluid subterranean gothic baroque fusion theme, 120 BPM).
- `assets/audio/music/lament_of_the_conservatory.mp3` & `.ogg` — **Lament of the Conservatory** (`conservatory` — Thorn Conservatory dark-baroque waltz-rock theme, 120 BPM).
- `assets/audio/music/gilded_claws.mp3` & `.ogg` — **Gilded Claws** (`menagerie` — The Menagerie feral exotic gothic rock & solo violin theme, 120 BPM).
- `assets/audio/music/beneath_the_iron_arch.mp3` & `.ogg` — **Beneath the Iron Arch** (`foundry` — The Foundry heavy industrial gothic metal theme, 120 BPM).
- `assets/audio/music/vigil_of_the_gilded_steel.mp3` & `.ogg` — **Vigil of the Gilded Steel** (`armoury` — The Armoury chivalric gothic power metal theme, 150 BPM).
- `assets/audio/music/the_iron_pendulum.mp3` & `.ogg` — **The Iron Pendulum** (`clockwork` — Clockwork Tower fast neoclassical gothic rock theme, 120 BPM).
- `assets/audio/music/above_the_storm_lashed_stone.mp3` & `.ogg` — **Above the Storm-Lashed Stone** (`ramparts` — Outer Ramparts windswept symphonic gothic rock theme, 120 BPM).
- `assets/audio/music/crown_of_perpetual_winter.mp3` & `.ogg` — **Crown of Perpetual Winter** (`observatory` — Frozen Observatory climactic symphonic gothic metal theme, 150 BPM).
- `assets/audio/music/throne_room_threshold.mp3` & `.ogg` — **Throne Room Threshold** (`keep` — The Castle Keep noble heroic symphonic gothic rock theme, 120 BPM).
- `assets/audio/music/the_crimson_spire.mp3` & `.ogg` — **The Crimson Spire** (`spire` — The Throne Spire final-pinnacle gothic symphonic metal theme, 120 BPM).
- `assets/audio/music/steel_behind_the_altar.mp3` & `.ogg` — **Steel Behind the Altar** (`miniboss` — Urgent gothic rock mini-boss, ambush & elite guardian encounter theme, 120 BPM).
- `assets/audio/music/cathedral_of_steel.mp3` & `.ogg` — **Cathedral of Steel** (`boss` — Heavy symphonic gothic boss theme, 150 BPM).
- `assets/audio/music/crowned_in_iron.mp3` & `.ogg` — **Crowned in Iron** (`boss_mid` — Balanced driving guitar & harpsichord gothic boss theme, 165 BPM).
- `assets/audio/music/requiem_for_the_stone_king.mp3` & `.ogg` — **Requiem for the Stone King** (`boss_fast` — Blistering up-tempo guitar & harpsichord speed-metal boss theme, 180 BPM).
- `assets/audio/music/throne_of_the_cursed_spire.mp3` & `.ogg` — **Throne of the Cursed Spire** (`boss_deathcore` — Brutal symphonic deathcore boss theme with immediate discordant opening breakdown and chugs, 150 BPM).
- `assets/audio/music/crown_of_fallen_kings.mp3` & `.ogg` — **Crown of Fallen Kings** (`boss_final` — Apocalyptic Throne Spire final boss / Phase 2 symphonic gothic metal climax, 120 BPM).
- `assets/audio/music/silence_in_the_nave.mp3` & `.ogg` — **Silence in the Nave** (`gameover` — Non-looping Game Over / Fallen Hero death cue, 60 BPM).
- `assets/audio/music/crown_of_iron_and_bone.mp3` & `.ogg` — **Crown of Iron and Bone** (`victory` — Non-looping Boss Defeated / Victory fanfare, 120 BPM).
- `assets/audio/music/the_weight_of_gold_and_bone.mp3` & `.ogg` — **The Weight of Gold and Bone** (`credits` — Bittersweet sweeping gothic orchestral ending credits theme, 80 BPM).
- `music_manifest.json` — Complete track metadata, gain/fade targets, loop flags, and area mappings.
- `CLAUDE_IMPORT_INSTRUCTIONS.md` — This guide.

*(Both 160 kbps MP3 for universal/iPhone Safari support and Ogg Vorbis for smaller, gapless looping on Chromium/Firefox are included.)*

---

## 2. Copy Audio Assets Into the Repo

Copy the `assets/audio/music/` directory into the repository root so all `.mp3` and `.ogg` files live under `assets/audio/music/`.
*(No changes to `tools/bake.mjs` or `assets/art.json` are needed; audio files are fetched lazily at runtime.)*

---

## 3. Update `src/audio.js` to Support Audio Tracks + Synth Fallback

Currently `src/audio.js` runs a Web Audio API step sequencer (`SONGS = { town, road, hall }`) routed into `musicGain -> master -> DynamicsCompressor -> ac.destination`.

Upgrade `src/audio.js` with a **file-backed Web Audio track player** that:
1. **Uses `fetch()` + `ac.decodeAudioData()` -> `AudioBufferSourceNode` (`loop = track.loop !== false`) routed into `musicGain`**, NOT `<audio>` (`HTMLAudioElement`).
   - **Why (iPhone Safari critical):** On iOS Safari, `HTMLAudioElement.volume` is read-only and ignores JS volume sliders/fades, and `createMediaElementSource` has suspension bugs. Decoding into an `AudioBufferSourceNode` routed through the existing `musicGain` node guarantees full `opts.music` volume control, smooth crossfades, gapless looping, and automatic pause/resume via the existing `visibilitychange` handler.
2. **Picks `.ogg` when supported, otherwise `.mp3`:**
   ```js
   const CAN_OGG = (() => {
     try {
       const a = document.createElement('audio');
       return !!a.canPlayType && a.canPlayType('audio/ogg; codecs="vorbis"') !== '';
     } catch { return false; }
   })();
   ```
3. **Maps track IDs to file stems:**
   ```js
   const TRACK_FILES = {
     title:          { stem: 'assets/audio/music/vesper_for_a_fallen_king',     gain: 0.65, fade: 1.00 },
     town:           { stem: 'assets/audio/music/midnight_at_the_stone_hearth', gain: 0.60, fade: 1.00 },
     shop:           { stem: 'assets/audio/music/candlelight_curiosities',      gain: 0.62, fade: 0.70 },
     save:           { stem: 'assets/audio/music/haven_of_the_hallowed',        gain: 0.60, fade: 1.00 },
     woods:          { stem: 'assets/audio/music/beneath_the_bramble',          gain: 0.65, fade: 0.90 },
     road:           { stem: 'assets/audio/music/before_the_final_bell_tolls',  gain: 0.65, fade: 0.90 },
     phobos:         { stem: 'assets/audio/music/midnight_at_phobos_gate',      gain: 0.65, fade: 0.80 },
     chainmarket:    { stem: 'assets/audio/music/toll_of_the_chainmarket',      gain: 0.65, fade: 0.80 },
     cinder:         { stem: 'assets/audio/music/stained_glass_vigil',          gain: 0.65, fade: 0.85 },
     rookeries:      { stem: 'assets/audio/music/midnight_spires',              gain: 0.65, fade: 0.80 },
     barracks:       { stem: 'assets/audio/music/vigil_by_the_iron_gate',       gain: 0.65, fade: 0.80 },
     boneyards:      { stem: 'assets/audio/music/waltz_of_the_pale_hallows',    gain: 0.65, fade: 0.80 },
     tanners:        { stem: 'assets/audio/music/midnight_at_the_bastion',      gain: 0.65, fade: 0.85 },
     magesrise:      { stem: 'assets/audio/music/the_obsidian_spire',           gain: 0.65, fade: 0.80 },
     phobos_upper:   { stem: 'assets/audio/music/midnight_in_the_gilded_hall',  gain: 0.65, fade: 0.80 },
     approach:       { stem: 'assets/audio/music/stones_of_the_cursed_gate',    gain: 0.66, fade: 0.75 },
     hall:           { stem: 'assets/audio/music/vesperwrithe_throne',          gain: 0.65, fade: 0.80 },
     library:        { stem: 'assets/audio/music/the_librarians_lament',        gain: 0.65, fade: 0.80 },
     cloister:       { stem: 'assets/audio/music/beneath_the_weeping_statues',  gain: 0.65, fade: 0.85 },
     chapel:         { stem: 'assets/audio/music/beneath_the_stained_glass',    gain: 0.65, fade: 0.90 },
     crypt:          { stem: 'assets/audio/music/beneath_the_stone_vaults',     gain: 0.65, fade: 0.90 },
     ossuary:        { stem: 'assets/audio/music/beneath_the_bone_arches',      gain: 0.65, fade: 0.80 },
     oubliette:      { stem: 'assets/audio/music/beneath_the_cathedral_floor',  gain: 0.65, fade: 1.00 },
     lab:            { stem: 'assets/audio/music/the_alchemists_glass_study',   gain: 0.65, fade: 0.80 },
     mirrors:        { stem: 'assets/audio/music/reflections_in_cursed_silver', gain: 0.65, fade: 0.85 },
     wharf:          { stem: 'assets/audio/music/beneath_the_sunken_wharf',     gain: 0.65, fade: 0.90 },
     aqueduct:       { stem: 'assets/audio/music/liturgy_of_the_flood',         gain: 0.65, fade: 0.85 },
     conservatory:   { stem: 'assets/audio/music/lament_of_the_conservatory',   gain: 0.65, fade: 0.80 },
     menagerie:      { stem: 'assets/audio/music/gilded_claws',                 gain: 0.65, fade: 0.80 },
     foundry:        { stem: 'assets/audio/music/beneath_the_iron_arch',        gain: 0.65, fade: 0.70 },
     armoury:        { stem: 'assets/audio/music/vigil_of_the_gilded_steel',    gain: 0.66, fade: 0.75 },
     clockwork:      { stem: 'assets/audio/music/the_iron_pendulum',            gain: 0.65, fade: 0.70 },
     ramparts:       { stem: 'assets/audio/music/above_the_storm_lashed_stone', gain: 0.66, fade: 0.80 },
     observatory:    { stem: 'assets/audio/music/crown_of_perpetual_winter',    gain: 0.68, fade: 0.80 },
     keep:           { stem: 'assets/audio/music/throne_room_threshold',        gain: 0.68, fade: 0.80 },
     spire:          { stem: 'assets/audio/music/the_crimson_spire',            gain: 0.68, fade: 0.80 },
     miniboss:       { stem: 'assets/audio/music/steel_behind_the_altar',       gain: 0.68, fade: 0.35 },
     boss:           { stem: 'assets/audio/music/cathedral_of_steel',           gain: 0.70, fade: 0.40 },
     boss_mid:       { stem: 'assets/audio/music/crowned_in_iron',              gain: 0.70, fade: 0.40 },
     boss_fast:      { stem: 'assets/audio/music/requiem_for_the_stone_king',   gain: 0.70, fade: 0.35 },
     boss_deathcore: { stem: 'assets/audio/music/throne_of_the_cursed_spire',   gain: 0.70, fade: 0.25 },
     boss_final:     { stem: 'assets/audio/music/crown_of_fallen_kings',        gain: 0.72, fade: 0.35 },
     gameover:       { stem: 'assets/audio/music/silence_in_the_nave',          gain: 0.65, fade: 0.30, loop: false },
     victory:        { stem: 'assets/audio/music/crown_of_iron_and_bone',       gain: 0.70, fade: 0.25, loop: false },
     credits:        { stem: 'assets/audio/music/the_weight_of_gold_and_bone',  gain: 0.65, fade: 1.20 },
   };
   ```
4. **Lazy-loads and caches `AudioBuffer`s** (`const trackCache = new Map();`) with an in-flight request token (`let trackReqId = 0;`) so:
   - Initial page load on mobile is never blocked.
   - If the player changes rooms before a track finishes downloading/decoding, the stale load is ignored.
   - If a track ID is not in `TRACK_FILES`, or if `fetch`/`decodeAudioData` fails (e.g., offline or headless test), it falls back cleanly to `SONGS[name] || SONGS.road` with zero console errors.
5. **Crossfades cleanly on track change** (using `track.fade`; keep `boss_deathcore` and `victory` at `0.25s`, `gameover` at `0.30s`, `miniboss` and `boss_final` at `0.35s`, and `credits` at `1.20s`):
   - Fade out any active `AudioBufferSourceNode` via its per-track `GainNode` and call `.stop(ac.currentTime + fade + 0.05)`.
   - Stop the synth sequencer (`clearInterval(timer); timer = null;`) whenever a file-backed track starts playing.
   - Fade in the new `AudioBufferSourceNode` from `0.0001` to `track.gain` over `fade` seconds.
6. **Handles `unlock()` and `musicResume()` cleanly:**
   - Keep `unlock()` triggered on `pointerdown`, `keydown`, `touchend` (already wired in `src/main.js` line 303).
   - If `music(name)` was called before `unlock()` (`ac === null`), store `song = name` and start playback immediately as soon as `unlock()` creates/resumes `ac` — this makes the title screen theme start seamlessly on the very first tap/key/button press on iPhone Safari.
   - When `musicResume()` is called, resume the active file track if `ac` is running and no source is playing (skipping auto-restart for finished one-shot `loop: false` cues), or resume the synth timer for synth-only tracks.

---

## 4. Wire the Tracks in the Game

### A. Title Screen (`title`), Game Over (`gameover`), & Ending Credits (`credits`)
- In `src/title.js`, import `music` alongside `sfx` from `./audio.js` (`import { sfx, music } from './audio.js';`) and call `music('title')` when entering/returning to the title screen.
- When the player dies and the Game Over screen triggers (in `src/main.js` / `src/ui.js`), call `music('gameover')` (`loop: false`), then restore room music on respawn/continue.
- When the ending / epilogue / credits sequence begins after completing the Throne Spire, call `music('credits')`.

### B. Bellmourn (`town`), Shops (`shop`), Save Rooms (`save`), The Gallowswood (`woods`), and Vesper Road (`road`)
- `town` and `road` are already assigned in `src/town.js` and `src/rooms.js`. Adding them to `TRACK_FILES` activates them automatically.
- In `src/woods.js` (line 33), change `music: 'road'` to `music: 'woods'` so **The Gallowswood** plays **Beneath the Bramble**.
- For `shop` (**Candlelight Curiosities**), call `music('shop')` when opening a merchant/apothecary shop menu (or entering an indoor shop room) and restore `music(G.room.music)` when closing the shop.
- For `save` (**Haven of the Hallowed**), assign `music: 'save'` to Save Rooms / Sanctuary Shrines (e.g., `r.kind === 'save'` or `r.kind === 'shrine'`) so entering a rest room crossfades gently into peaceful sanctuary ambiance.

### C. City State of Phobos (`phobos`, `phobos_upper`, & `aqueduct`)
- In `src/phobos.js`:
  - Update `phobos_gate` (line 211) from `music: 'road'` to `music: 'phobos'`.
  - `barbican` (*The Barbican*) -> `music: 'phobos'`.
  - `chainmarket` (*The Chainmarket*) -> `music: 'chainmarket'`.
  - `cinder` (*The Cinder Quarter*) -> `music: 'cinder'`.
  - `rookeries` (*The Rookeries*) -> `music: 'rookeries'`.
  - `barracks` (*Barracks Ward*) -> `music: 'barracks'`.
  - `boneyards` (*The Bone Yards*) -> `music: 'boneyards'`.
  - `tanners` (*Tanners' Steps*) -> `music: 'tanners'`.
  - `magesrise` (*Mages' Rise*) -> `music: 'magesrise'`.
  - `dukesrow` (*Dukes' Row*) -> `music: 'phobos_upper'`.
  - `approach` (*The Castle Approach*) -> `music: 'approach'`.
  - `wharf` (*The Drowned Wharf*) -> `music: 'wharf'`.

### D. Castle Velscour — Per-Area Music Mapping (`src/castle.js` & `src/rooms.js`)
- In `src/castle.js` (line 119), change `music: 'hall'` to `music: r.kind === 'save' ? 'save' : (area.music || 'hall')` (matching whatever room kind identifies save/shrine rooms).
- In `src/rooms.js` (line 98), change The Library's `music: 'hall'` to `music: 'library'`.
- In `src/castle.js`, assign dedicated area themes across all 18 Castle Velscour areas:
  - `stacks` (*The Long Library*) -> `music: 'library'`
  - `cloister` (*Marble Cloister*) -> `music: 'cloister'`
  - `chapel` (*Royal Chapel*) -> `music: 'chapel'`
  - `undercroft` (*The Undercroft*) -> `music: 'crypt'`
  - `ossuary` (*Ossuary Catacombs*) -> `music: 'ossuary'`
  - `oubliette` (*The Oubliette*) -> `music: 'oubliette'`
  - `lab` (*Alchemist's Laboratory*) -> `music: 'lab'`
  - `mirrors` (*Gallery of Mirrors*) -> `music: 'mirrors'`
  - `aqueduct` (*Drowned Aqueduct*) -> `music: 'aqueduct'`
  - `conservatory` (*Thorn Conservatory*) -> `music: 'conservatory'`
  - `menagerie` (*The Menagerie*) -> `music: 'menagerie'`
  - `foundry` (*The Foundry*) -> `music: 'foundry'`
  - `armoury` (*The Armoury*) -> `music: 'armoury'`
  - `clock` (*Clockwork Tower*) -> `music: 'clockwork'`
  - `ramparts` (*Outer Ramparts*) -> `music: 'ramparts'`
  - `observatory` (*Frozen Observatory*) -> `music: 'observatory'`
  - `keep` (*The Castle Keep*) -> `music: 'keep'`
  - `spire` (*The Throne Spire*) -> `music: 'spire'`
- `hall` (*The Grand Entrance*) and any unmapped room default to `hall` (**Vesperwrithe Throne**).

### E. Mini-Bosses (`miniboss`), Boss Battles (5-Theme Routing + Final Boss Climax) & Boss Victory Fanfare (`victory`) in `src/main.js`
- In `src/main.js`, `fighting()` (line 83) returns `true` whenever a boss is awake and alive.
- Route `miniboss` (**Steel Behind the Altar**) for mini-bosses, elite guardians, or locked-room ambush waves (e.g., `G.boss?.mini` or `G.room?.kind === 'ambush'`), and route the five main boss themes by area/boss vibe (with `boss_final` dedicated to the Throne Spire finale or Phase 2 transition):
  ```js
  const BOSS_DEATHCORE_AREAS = new Set([
    'undercroft', 'aqueduct', 'ossuary', 'foundry', 'oubliette'
  ]);
  const BOSS_FAST_AREAS = new Set([
    'clock', 'observatory', 'ramparts', 'keep'
  ]);
  const BOSS_MID_AREAS = new Set([
    'armoury', 'conservatory', 'menagerie', 'mirrors',
    'barbican', 'chainmarket', 'cinder', 'rookeries', 'barracks',
    'boneyards', 'wharf', 'tanners', 'magesrise', 'dukesrow', 'approach'
  ]);
  const bossTrack = () => {
    if (G.boss && G.boss.mini) return 'miniboss';
    const a = G.room && G.room.area;
    if (a === 'spire') return 'boss_final';
    if (BOSS_DEATHCORE_AREAS.has(a)) return 'boss_deathcore';
    if (BOSS_FAST_AREAS.has(a)) return 'boss_fast';
    if (BOSS_MID_AREAS.has(a)) return 'boss_mid';
    return 'boss';
  };
  ```
- Track the previous boss-fight state (`let wasFighting = false;`) in the main update loop:
  ```js
  const isFighting = fighting();
  if (isFighting && !wasFighting) {
    music(bossTrack());
  } else if (!isFighting && wasFighting && G.room) {
    const bossDefeated = G.boss && (G.boss.dead || G.boss.state === 'death');
    if (bossDefeated) {
      music('victory');
    } else {
      music(G.room.music);
    }
  }
  wasFighting = isFighting;
  ```
- Reset `wasFighting = false` inside `goRoom()` / room transitions, and optionally pre-warm the boss track buffer on entering a `r.kind === 'boss'` room.

---

## 5. Verification Checklist

1. Start the local server:
   ```bash
   python tools/serve.py 8410
   ```
2. Run the automated screenshot/console check (desktop & phone):
   ```bash
   node tools/shot.mjs "" /tmp/test_title.png ""
   node tools/shot.mjs "room=road" /tmp/test_road.png ""
   node tools/shot.mjs "room=phobos_gate" /tmp/test_phobos.png ""
   node tools/shot.mjs "room=hall" /tmp/test_hall.png ""
   node tools/shot.mjs "room=library" /tmp/test_library.png ""
   node tools/shot.mjs "room=hall&touch=1" /tmp/test_hall_phone.png "" 844 390
   node tools/shot.mjs "arena=cloister" /tmp/test_boss.png ""
   node tools/shot.mjs "arena=armoury" /tmp/test_boss_mid.png ""
   node tools/shot.mjs "arena=keep" /tmp/test_boss_fast.png ""
   node tools/shot.mjs "arena=undercroft" /tmp/test_boss_deathcore.png ""
   node tools/shot.mjs "arena=spire" /tmp/test_boss_final.png ""
   ```
   Confirm all report **`no console errors`**.
3. Manual audio check: verify title, Bellmourn, The Gallowswood, Shop, Save Room, Game Over, Boss Victory fanfare, Ending Credits, Vesper Road, Phobos Lower & Upper Quarters, Castle Velscour, all castle wing themes, Mini-Boss, all five main boss tiers, crossfades between areas, and iPhone Safari (`python tools/serve.py 8410 --lan`) unlock/volume/visibility suspend.
