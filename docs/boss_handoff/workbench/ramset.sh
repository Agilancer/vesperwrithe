# shots/ramset.sh <area> <dir> "<port:bot:seed> ..." : one fight a process, all at once (four at most)
export NODE_PATH="$(npm root -g)"; mkdir -p $2; rm -f $2/*.txt
for q in $3; do IFS=: read P b n <<< "$q"; WEAPON=sword44 SEED0=$n PORT=$P LOG=1 timeout 115 node tools/lord_bots.mjs $1 $b $((n+1)) ${SEC:-110} > $2/${P}_${b}_$n.txt 2>&1 & done; wait; for f in $2/*.txt; do tail -n 1 $f; grep -o "dmg {.*" $f | cut -c1-260; done
