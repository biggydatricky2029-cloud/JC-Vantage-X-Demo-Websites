# start.sh WORK SITE [VENV] : copies these tools into a work folder, set up for one website, e.g.  bash tools/walkthrough/walk/start.sh ~/walk pine-and-paul
set -e; HERE=$(cd "$(dirname "$0")" && pwd); REPO=$(cd "$HERE/../../.." && pwd); mkdir -p "$1"; WORK=$(cd "$1" && pwd); SITE=$2; VENV=${3:-$WORK/venv}
cp "$HERE"/*.py "$HERE"/*.js "$HERE"/*.mjs "$HERE"/*.sh "$WORK"/; [ "$SITE" = pine-and-paul ] && cp "$HERE"/homes/* "$WORK"/; mkdir -p "$WORK"/bake "$WORK"/emb
sed -i "s#@WORK@#$WORK#g; s#@REPO@#$REPO#g; s#@VENV@#$VENV#g; s#@SITE@#$SITE#g" "$WORK"/*.py "$WORK"/*.js "$WORK"/*.mjs "$WORK"/*.sh
# each home as it was before its loose furniture was added
python3 - "$REPO/custom/$SITE/homes" "$WORK" <<'P'
import sys,json,glob,os
for f in glob.glob(sys.argv[1]+'/*.json'):
    J=json.load(open(f))
    if 'cams' not in J: continue
    k=os.path.basename(f)[:-5];J['box']=[b for b in J.get('box',[]) if not b.get('new')];json.dump(J,open(f'{sys.argv[2]}/{k}.json','w'),separators=(',',':'));open(f'{sys.argv[2]}/drop-{k}.json','w').write('[]');os.makedirs(f'{sys.argv[2]}/bake/{k}',exist_ok=True)
P
echo "ready in $WORK"
