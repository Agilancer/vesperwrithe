# like mv.sh, with no boxes drawn
A=$1; D=$2; P=$3; shift 3; mkdir -p $D; i=0; for m in "$@"; do i=$((i+1)); PORT=$P timeout 110 node shots/lordmoves.mjs $A $D "$m" 0 > $D/_log$i 2>&1 & done; wait; cat $D/_log* | sort -u
