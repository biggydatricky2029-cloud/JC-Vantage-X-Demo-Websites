# fans.py key : the height of each fan's blades, and its middle, from how two photos of it agree
import sys,json,cv2,numpy as np
from fit import *
from kinds import *
from out import out
key=sys.argv[1];H=House(key);G={};exec(open(f'spec-{key}.py').read(),{**globals()},G)
for nm,f,fn,x0,st,v in G['T']:
    if 'fan' not in nm: continue
    M={p:(out(key,p,**{a:b for a,b in k.items() if a!='look'})[0]>0,None) for p,k in v.items()};P=list(M);C={p:H.cam(p).size(1024) for p in P}
    def plane(p,z):
        # where each outlined dot lands on a level sheet at height z
        m=M[p][0];ys,xs=np.where(m);s=np.random.default_rng(0).permutation(len(xs))[:6000];c=C[p];d=np.stack([(xs[s]+.5-c.cx)/c.fl,(ys[s]+.5-c.cy)/c.fl,np.ones(len(s))],1)@c.R;t=(z-c.E[2])/d[:,2];k=(t>0)&(t<40);return (c.E+d[k]*t[k,None])[:,:2]
    if len(P)>1:
        best=(-1,)
        for z in np.arange(6.6,8.9,.05):
            sc=[]
            for a in P:
                X=plane(a,z)
                for b in P:
                    if a==b: continue
                    c=C[b];q=c.px(np.c_[X,np.full(len(X),z)]);i=(q[:,2]>.2)&(q[:,0]>0)&(q[:,1]>0)&(q[:,0]<c.w-1)&(q[:,1]<c.ht-1)
                    if i.sum()>200: sc.append(M[b][0][q[i,1].astype(int),q[i,0].astype(int)].mean())
            if sc and np.mean(sc)>best[0]: best=(float(np.mean(sc)),float(z))
        z=best[1]
    else: z=x0[2];best=('one photo',z)
    X=np.vstack([plane(p,z) for p in P]) if len(P)>1 else plane(P[0],z);mid=(np.percentile(X,2,0)+np.percentile(X,98,0))/2;print(nm,'blades at',round(z,2),'agree',best[0] if isinstance(best[0],str) else round(best[0],2),'middle',mid.round(2),'spread',(np.percentile(X,98,0)-np.percentile(X,2,0)).round(1),'was',x0)
