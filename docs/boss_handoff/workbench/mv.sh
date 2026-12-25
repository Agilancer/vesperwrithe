# shots/mv.sh <area> <dir> <port> "<moves>" ... : each quoted list in its own browser, at once
A=$1; D=$2; P=$3; shift 3; mkdir -p $D; i=0; for m in "$@"; do i=$((i+1)); PORT=$P timeout 110 node shots/lordmoves.mjs $A $D "$m" > $D/_log$i 2>&1 & done; wait; cat $D/_log* | sort -u
