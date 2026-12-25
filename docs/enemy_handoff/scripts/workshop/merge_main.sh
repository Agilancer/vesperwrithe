#!/bin/bash
# bring main in: the atlas table by its script, then my packs baked again. bash shots/merge_main.sh <kind> ...
cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; S=shots/tmp; mkdir -p $S; git fetch -q origin main
[ ! -f .git/MERGE_HEAD ] && [ "$(git rev-list --count HEAD..origin/main)" = 0 ] && { echo "main has not moved"; exit 0; }
if ! git merge --no-edit origin/main > $S/merge.txt 2>&1; then
  U=$(git diff --name-only --diff-filter=U); echo "conflicts: $U"
  if echo "$U" | grep -q '^assets/art.json$'; then for n in 1 2 3; do git show :$n:assets/art.json > $S/a$n.json; done; python3 docs/boss_handoff/scripts/_merge_art.py $S/a1.json $S/a2.json $S/a3.json assets/art.json; git add assets/art.json; fi
  R=$(git diff --name-only --diff-filter=U); [ -n "$R" ] && { echo "STILL OPEN: $R"; exit 1; }
fi
[ $# -gt 0 ] && bash shots/bake_many.sh "$@"; for k in "$@"; do git add assets/packs/foe_rd_$k.png; done; git add assets/art.json
[ -f .git/MERGE_HEAD ] || git rev-parse -q --verify MERGE_HEAD >/dev/null && git commit -q --no-edit; git diff --cached --quiet || git commit -q -m "Bake again after the merge"; git log --oneline -1; git status --short | head
