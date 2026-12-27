# bash shots/portents.sh : tools/check_portents.mjs, its eight families apart, four at once -> shots/work/chk/PORT
D=shots/work/chk; python3 - <<'P'
P
rm -f $D/PORT; seq 0 7 | xargs -P 4 -I{} sh -c 't=$(date +%s); timeout 900 node shots/portents_part.mjs {} > '$D'/portents_{}.log 2>&1; echo "family {} exit $? $(( $(date +%s) - t )) s: $(tr -d "\n" < '$D'/portents_{}.log | tail -c 200)" >> '$D'/PORT'; echo done >> $D/PORT
