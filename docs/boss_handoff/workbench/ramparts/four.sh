# bash shots/ramparts/four.sh <scale> <crop> "<0|1> clip:.. clip.." ... : up to three sheets at once, one under another, into c4.png
rm -f shots/ramparts/c[1-4].png; Z=$1; C=$2; shift 2; i=0; L=""; for a in "$@"; do i=$((i+1)); L="$L $i"; set -- $a; m=$1; shift; (WHOLE=1 TY=/tmp/tw$i node shots/ramparts/sheet.mjs $m shots/ramparts/c$i.png $Z $C "$@" 2>&1 | tail -1) & done; wait
python3 - $L <<'P'
import sys; from PIL import Image
d='shots/ramparts/'; I=[Image.open(d+f'c{i}.png') for i in sys.argv[1:]]; o=Image.new('RGB',(max(i.size[0] for i in I),sum(i.size[1] for i in I))); y=0
for i in I: o.paste(i,(0,y)); y+=i.size[1]
o.save(d+'c4.png'); print(o.size)
P
