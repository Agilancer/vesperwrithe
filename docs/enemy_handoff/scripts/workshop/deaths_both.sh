A=$1; B=$2; T=$3
(ROOMS="$A" node shots/playdeath.mjs 960 540 0 shots/deaths/$T & ROOMS="$B" node shots/playdeath.mjs 960 540 0 shots/deaths/$T & ROOMS="$A" node shots/playdeath.mjs 844 390 1 shots/deaths/${T}_t & ROOMS="$B" node shots/playdeath.mjs 844 390 1 shots/deaths/${T}_t & wait)
