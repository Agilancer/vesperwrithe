S=shots/work; mkdir -p $S; : > $S/bk.txt
for a in "0" "1 air" "1 loose"; do node shots/bakelord.mjs ramparts $a 2>&1 | grep -v "^ *at " | cut -c1-300 >> $S/bk.txt; done; echo done >> $S/bk.txt
