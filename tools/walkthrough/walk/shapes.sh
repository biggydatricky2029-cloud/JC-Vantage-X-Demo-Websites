cd @WORK@ && . @VENV@/bin/activate && python all.py $1 > all.log 2>&1 || { tail -5 all.log; exit 1; }
