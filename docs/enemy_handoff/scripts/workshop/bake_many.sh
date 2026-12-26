#!/bin/bash
# bash shots/bake_many.sh kind ... : bakes each, four at a time, and says which failed
cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; mkdir -p shots/measure/bake
printf '%s\n' "$@" | xargs -P 4 -I{} sh -c 'case {} in procession_*) C="tools/art/foes/redo/procession/_bake.mjs {}";; *) C="tools/bake_packs.mjs foe_rd_{}";; esac; timeout 600 node $C > shots/measure/bake/{}.txt 2>&1 || echo "FAILED {}"'
echo done $#
