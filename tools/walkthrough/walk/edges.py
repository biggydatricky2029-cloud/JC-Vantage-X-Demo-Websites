# edges.py key cams.json photo : every upright edge of walls, windows, doors and boxes a photo can see, with its place in the photo (percent) and in the house (feet)
import sys,numpy as np
from geo import *
key,src,p=sys.argv[1:4];H=House(key,path=src);c=H.cam(p).size(1000);Z,I=see(H,c);seen=set();o=[]
NM={WALL:'wall',GLASS:'window',DOOR:'door',BOX:'box',EDGE:'edge'}
for i in np.unique(I[I>=0]):
    if H.K[i] not in NM or abs(H.N[i][2])>.3: continue
    if (I==i).sum()<250: continue
    for a,b in ((0,3),(1,2)):
        P,Q=H.Q[i,a],H.Q[i,b];
        if np.linalg.norm(P[:2]-Q[:2])>.05: continue
        q=c.px(np.stack([P,Q]))
        if q[0,2]<.4 or not -40<q[0,0]<1040: continue
        k=(round(float(q[0,0])),H.K[i],round(P[0],1),round(P[1],1))
        if k in seen: continue
        seen.add(k);o.append((q[0,0]/10,NM[H.K[i]],H.M[i].get('i'),P,Q,q[:,1]/c.ht*100))
for u,n,i,P,Q,v in sorted(o,key=lambda t:t[0]): print(f'{u:5.1f}%  {n} {i}  x {P[0]:.2f} y {P[1]:.2f}  z {P[2]:.2f} at {v[0]:.0f}%  z {Q[2]:.2f} at {v[1]:.0f}%')
