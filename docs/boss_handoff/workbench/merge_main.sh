# merge origin/main into the branch, art.json entry by entry, whole.json line by line  (run from the root of the checkout; commit your own work first)
S=shots/work; mkdir -p $S; git fetch -q origin main; B=$(git merge-base HEAD origin/main)
for f in art whole; do git show $B:assets/$f.json > $S/m_b_$f.json; git show HEAD:assets/$f.json > $S/m_o_$f.json; git show origin/main:assets/$f.json > $S/m_m_$f.json; done
git merge --no-commit --no-ff origin/main 2>&1 | grep -i conflict
python3 docs/boss_handoff/scripts/_merge_art.py $S/m_b_art.json $S/m_o_art.json $S/m_m_art.json $S/m_art.json && cp $S/m_art.json assets/art.json
python3 - <<'PY'
import json
S='shots/work/'
b,o,m=[json.load(open(S+f'm_{k}_whole.json')) for k in 'bom']; r=dict(m)
for k in o:
    if o[k]!=b.get(k): r[k]=o[k]; print('ours',k,'BOTH' if m.get(k)!=b.get(k) else '')
open('assets/whole.json','w').write('{\n'+',\n'.join(json.dumps(k)+':'+json.dumps(r[k],separators=(',',':'),ensure_ascii=False) for k in sorted(r))+'\n}\n')
PY
git add assets/art.json assets/whole.json; git status --short | grep "^UU\|^AA\|^DU\|^UD"; echo merged-clean-if-nothing-above
