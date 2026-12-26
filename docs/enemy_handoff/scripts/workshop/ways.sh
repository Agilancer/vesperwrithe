# bash shots/ways.sh <name> "a b": runs shots/cases_<name>_a.mjs and shots/cases_<name>_b.mjs at the same time (three at most), and prints what each found
cd "$(git rev-parse --show-toplevel)"; N=$1; for x in ${2:-a}; do node shots/ways.mjs shots/cases_${N}_$x.mjs > shots/tmp/ways_${N}_$x.txt 2>&1 & done; wait; for x in ${2:-a}; do cat shots/tmp/ways_${N}_$x.txt; done
