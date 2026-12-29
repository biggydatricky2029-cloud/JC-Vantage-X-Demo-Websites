# dirs.py cams.json lines.txt : which way a level edge in a photo really runs (0 up the plan, 90 right), from one photo alone
import sys,json,math,numpy as np
from aim import R3
C={c['p']:c for c in json.load(open(sys.argv[1]))['cams']}
for l in open(sys.argv[2]):
    t=l.split()
    if len(t)<4: continue
    c=C[t[0]];S=1600;h=S*c['ht']/c['w'];R=R3(*map(math.radians,(c['h'],c['t'],c['r2'])));r=[np.array([(u-c['cx']*S)/(c['l']*S),(v-c['cy']*h)/(c['l']*S),1.])@R for u,v in (map(float,q.split(',')) for q in t[2:4])];n=np.cross(*r);n/=np.linalg.norm(n);d=np.cross(n,[0,0,1.]);d/=np.linalg.norm(d);a=math.degrees(math.atan2(d[0],-d[1]))%180;L=math.hypot(*(np.array(list(map(float,t[3].split(','))))-list(map(float,t[2].split(',')))));print(t[0],t[1],'runs',round(a,1),'±',round(math.degrees(1.2/L)/max(abs(n[2]),.05)*1.,1))
