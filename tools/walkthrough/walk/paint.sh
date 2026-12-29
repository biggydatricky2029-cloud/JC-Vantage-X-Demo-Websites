# paint.sh key : only the colors again
cd @WORK@ && . @VENV@/bin/activate && python atlas.py $1 2>&1 | grep -v WARN | cut -c1-40; python pack.py $1 2>/dev/null | grep -o "packed.*"
