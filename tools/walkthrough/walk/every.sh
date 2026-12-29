# every.sh key stops : from the list of furniture to everything the browser needs. shapes.sh first, when the furniture or the walls changed
cd @WORK@ && . @VENV@/bin/activate && k=$1 && SECONDS=0
node legs.mjs $k.site.json $2 legs-$k.json >/dev/null; (python choose.py $k > choose.log 2>&1; echo "helpers ${SECONDS}s") & (python atlas.py $k 2>/dev/null | cut -c1-40; echo "color ${SECONDS}s") & wait; python pack.py $k 2>/dev/null | grep -o "packed.*"; echo "all ${SECONDS}s"
