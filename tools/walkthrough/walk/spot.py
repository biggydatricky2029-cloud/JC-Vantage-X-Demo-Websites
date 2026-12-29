# spot.py key cams.json photo z u,v u,v … : where points of a photo are, at height z (0 = floor)
import sys,json,math,numpy as np
from aim import R3
key,src,p,z,*U=sys.argv[1:];c=next(c for c in json.load(open(src))['cams'] if c['p']==p);R=R3(math.radians(c['h']),math.radians(c.get('t',0)),math.radians(c.get('r2',0)));E=np.array([c['x'],c['y'],c['z']]);w,h=c['w'],c['ht'];f=c['l']*max(w,h);print(p,'at',E,'heading',c['h'],'lens',c['l'])
for q in U:
    u,v=map(float,q.split(','));d=np.array([(u/100-c.get('cx',.5))*w/f,(v/100-c['cy'])*h/f,1.])@R;t=(float(z)-E[2])/d[2];print('  ',q,'->',(E+d*t).round(2)[:2].tolist() if t>0 else 'never',end='')
print()
