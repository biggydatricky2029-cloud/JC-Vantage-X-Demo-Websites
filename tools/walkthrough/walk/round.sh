cd @WORK@ && export NODE_PATH=$(npm root -g) COLS=6; k=$1; shift
one(){ for s in "$@"; do timeout 40 node cap.js $k $s 1 rd$s.jpg 640 360 "0,60,120,180,-120,-60" 2>&1 | grep -i "err\|warn"; done; }
S=("$@"); n=${#S[@]}; A=(); B=(); C=(); for i in $(seq 0 $((n-1))); do case $((i%3)) in 0) A+=(${S[$i]});; 1) B+=(${S[$i]});; 2) C+=(${S[$i]});; esac; done; one "${A[@]}" & one "${B[@]}" & one "${C[@]}" & wait
