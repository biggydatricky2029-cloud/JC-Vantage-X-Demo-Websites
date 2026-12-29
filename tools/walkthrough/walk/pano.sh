# pano.sh key stops… : each stop all the way round, eight looks, big enough to judge. Two stops to a sheet: pn-key-N.jpg
cd @WORK@ && export NODE_PATH=$(npm root -g) COLS=4; k=$1; shift
one(){ for s in "$@"; do timeout 50 node cap.js $k $s 1 pn$s.jpg 720 500 "0,45,90,135,180,-135,-90,-45" 2>&1 | grep -i "err\|warn"; done; }
S=("$@"); n=${#S[@]}; A=(); B=(); C=(); for i in $(seq 0 $((n-1))); do case $((i%3)) in 0) A+=(${S[$i]});; 1) B+=(${S[$i]});; 2) C+=(${S[$i]});; esac; done; one "${A[@]}" & one "${B[@]}" & one "${C[@]}" & wait
python3 - $k "$@" <<'P'
import sys
from PIL import Image,ImageDraw,ImageFont
k,*S=sys.argv[1:]
for i in range(0,len(S),2):
    F=[Image.open(f'pn{s}.jpg') for s in S[i:i+2]];O=Image.new('RGB',(1920,sum(f.height for f in F)));y=0
    for s,f in zip(S[i:i+2],F): O.paste(f,(0,y));ImageDraw.Draw(O).text((8,y+4),s,fill=(230,0,0),font=ImageFont.load_default(28));y+=f.height
    O.save(f'pn-{k}-{i//2+1}.jpg',quality=84)
print('sheets',-(-len(S)//2))
P
