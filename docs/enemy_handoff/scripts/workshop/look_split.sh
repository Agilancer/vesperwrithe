# bash shots/look_split.sh <out.png> <scale> family/kind clips clips ...   one kind's sheet drawn on several cores, a part to each, put under one another
cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; O=$1; S=$2; K=$3; shift 3; rm -f $O shots/tmp/p_*; i=0; for c in "$@"; do i=$((i+1)); (node shots/clay_sheet.mjs $K shots/tmp/p_$i.png $S $c > shots/tmp/p_$i.txt 2>&1) & done; wait; grep -h -m2 Error shots/tmp/p_*.txt
python3 - $O $i <<'P'
import sys; from PIL import Image
I=[Image.open(f'shots/tmp/p_{k}.png').convert('RGB') for k in range(1,int(sys.argv[2])+1)]; o=Image.new('RGB',(max(i.width for i in I),sum(i.height for i in I)),(60,52,82)); y=0
for i in I: o.paste(i,(0,y)); y+=i.height
o.save(sys.argv[1]); print(o.size)
P
