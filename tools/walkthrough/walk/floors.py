# floors.py key [floor] : each floor's color as painted, and how much of it a photo saw
import sys,numpy as np
k=sys.argv[1];f=int(sys.argv[2]) if len(sys.argv)>2 else None;sys.argv=sys.argv[:2]
from shade import *
S=Show(k).fill();H=S.H;D=np.load(f'atlas-{k}.npz',allow_pickle=True);A=D['A'];img=D['img'];kn=D['kn']
print(len(A),len(H.K))
for i in range(len(H.K)):
    if H.K[i]==FLOOR and (f is None or H.F[i]==f):
        x,y,w,h=A[i]
        if w*h==0: continue
        c=img[y:y+h,x:x+w].reshape(-1,3);n=kn[y:y+h,x:x+w].reshape(-1);q=H.Q[i];R=H.H['floor'][H.M[i]['i']] if 'floor' in H.H else '';print(i,H.M[i]['i'],S.mat[i],'x',round(q[:,0].min(),1),round(q[:,0].max(),1),'y',round(q[:,1].min(),1),round(q[:,1].max(),1),'rgb',np.median(c,0)[::-1].round().astype(int).tolist(),'known',round(float(n.mean()),2),str(R)[-24:])
