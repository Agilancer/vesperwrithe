# shots/diver/dmgs.sh <dir ...> : what each bot was struck by, state by state
for f in $(ls ${@/%//*.txt}); do echo "$(basename $f) $(grep -o "[0-9.]*s -[0-9]* [a-z0-9A-Z]*/[a-zA-Z0-9]*" $f | awk '{split($3,a,"/"); c[a[2]]+=-$2} END{for(k in c) printf "%s:%d ",k,c[k]}')"; done
