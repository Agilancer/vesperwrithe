#!/bin/bash
# section 8, the part with no game served: the 17 tool checks, the knights' rig. bash shots/gate_dry.sh
cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; export PORT=8475; D=shots/measure/s8; mkdir -p $D; rm -f $D/_codes
printf '%s\n' check_panoply check_woods check_sallowrun check_castle check_phobos check_scen bake_stairs check_doors check_kit test_lore check_materials check_vigil check_enemy_techniques test_attack_art test_encounter_art test_encounter_pixels test_encounter_rigs check_comments check_feats | xargs -P 4 -I{} sh -c 'timeout 170 node tools/{}.mjs > '$D'/{}.txt 2>&1; echo "$? {}" >> '$D'/_codes'
timeout 100 node tools/bake_hunt.mjs --check > $D/bake_hunt.txt 2>&1; echo "$? bake_hunt" >> $D/_codes
timeout 100 node tools/bake_night.mjs --check > $D/bake_night.txt 2>&1; echo "$? bake_night" >> $D/_codes
node tools/check_faces.mjs > $D/check_faces.txt 2>&1; echo "$? check_faces" >> $D/_codes
echo "$(wc -l < $D/_codes) checks, failing: $(grep -v '^0 ' $D/_codes | tr '\n' ' ')($(grep -c '^0 ' $D/_codes) passed)"; tail -n 1 $D/check_panoply.txt
