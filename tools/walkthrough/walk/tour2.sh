cd @WORK@ && export NODE_PATH=$(npm root -g) COLS=$2; k=$1; n=$2; IFS=, read -ra S <<< "$(cat stops-$k.txt)"; m=${#S[@]}; i=0; P=(); while [ $i -lt $((m-1)) ]; do e=$((i+3)); [ $e -ge $m ] && e=$((m-1)); L=${S[$i]}; for j in $(seq $((i+1)) $e); do L="$L>${S[$j]}"; done; P+=("$L"); i=$e; done
r(){ timeout 58 node cap.js $k "$1" $n t2-$k-$2.jpg 560 315 2>&1 | grep -i "err\|warn\|fail"; }
q=0; for L in "${P[@]}"; do r "$L" $q & q=$((q+1)); [ $((q%3)) = 0 ] && wait; done; wait
. @VENV@/bin/activate; python - $k $q <<'P'
import sys,cv2,numpy as np
k,q=sys.argv[1],int(sys.argv[2]);A=[cv2.imread(f't2-{k}-{i}.jpg') for i in range(q)]
for s in range(0,q,3): o=[];[o.extend([a,np.full((5,a.shape[1],3),(60,60,220),np.uint8)]) for a in A[s:s+3]];cv2.imwrite(f'tour-{k}-{s//3+1}.jpg',np.vstack(o),[1,86])
print(q,'groups')
P
