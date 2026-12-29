# many.py cams.json < "photo z name u v" lines : floor (or height z) points in house feet
import sys,json,math,numpy as np
from aim import R3
C={c['p']:c for c in json.load(open(sys.argv[1]))['cams']}
for l in sys.stdin:
    w=l.split()
    if len(w)<5: continue
    p,z,n,u,v=w[0],float(w[1]),w[2],float(w[3]),float(w[4]);c=C[p];R=R3(math.radians(c['h']),math.radians(c.get('t',0)),math.radians(c.get('r2',0)));E=np.array([c['x'],c['y'],c['z']]);W,h=c['w'],c['ht'];f=c['l']*max(W,h);d=np.array([(u/100-c.get('cx',.5))*W/f,(v/100-c['cy'])*h/f,1.])@R
    if len(w)>5: # on a known wall: x=… or y=…
        a,b=w[5].split('=');b=float(b);t=(b-E[0])/d[0] if a=='x' else (b-E[1])/d[1];P=E+d*t;print(p,n,(P.round(2)).tolist(),'height',round(float(P[2]),2));continue
    t=(z-E[2])/d[2];P=E+d*t;print(p,n,P.round(2)[:2].tolist() if t>0 else 'never')
