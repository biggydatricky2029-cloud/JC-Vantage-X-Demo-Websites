# Fits simple blocks to the exact outline of a piece of furniture, in every photo that shows it
import sys,time,json,cv2,numpy as np
from out import *
from shape import *
from scipy.optimize import minimize
P='@REPO@/photos/@SITE@/'
THIN=[0]
def fitted(H,key,name,make,x0,step,views,ign=None,w=200,say=True):
    # views: {photo: outline prompt}; make(x) -> blocks
    S={}
    for p,kw in views.items():
        m,s=out(key,p,**kw);m=(m>0).astype(np.uint8);c=H.cam(p).size(w);S[p]=(c,cv2.resize(m,(c.w,c.ht),interpolation=cv2.INTER_AREA)>0,m)
        if ign and p in ign:
            z=np.zeros(m.shape,bool)
            for q in ign[p]: z|=q
            S[p]=(*S[p],cv2.resize(z.astype(np.uint8),(c.w,c.ht),interpolation=cv2.INTER_NEAREST)>0)
    def miss(x,each=False):
        r=[]
        for p,v in S.items():
            c,m=v[0],v[1];s=sil(c,make(x),w)
            if len(v)>3: s=s&~v[3];m=m&~v[3]
            u=(s|m).sum();r.append(1-(s&m).sum()/max(1,u))
        thin=sum(max(0,.35-min(b[2],b[3]))+max(0,.15-b[5]) for b in make(x)) if not each else 0
        return r if each else float(np.mean(r))+.5*max(0,thin-THIN[0])+.002*float(np.sum(((np.array(x)-x0)/np.array(step)/4)**2))
    x0=np.array(x0,float);step=np.array(step,float);b=x0;THIN[0]=sum(max(0,.35-min(q[2],q[3]))+max(0,.15-q[5]) for q in make(x0));sx=np.vstack([x0]+[x0+np.eye(len(x0))[i]*step[i] for i in range(len(x0))]);t=time.time()
    for _ in range(2): r=minimize(miss,b,method='Nelder-Mead',options={'initial_simplex':sx,'maxfev':90*len(x0),'xatol':.01,'fatol':1e-4});b=r.x;sx=np.vstack([b]+[b-np.eye(len(b))[i]*step[i]*.5 for i in range(len(b))])
    if say: print(name,np.round(b,2),'overlap',{p:round(1-v,3) for p,v in zip(S,miss(b,True))},'was',{p:round(1-v,3) for p,v in zip(S,miss(x0,True))},f'{time.time()-t:.1f}s',flush=True)
    return b,make(b),{p:v[2]>0 for p,v in S.items()}
def show(H,key,p,items,w=1100):
    a=cv2.imread(f'{P}{key}/{p}.webp');c=H.cam(p).size(w);a=cv2.resize(a,(c.w,c.ht),interpolation=cv2.INTER_AREA);C=[(60,60,255),(60,220,60),(255,140,0),(0,220,255),(255,0,255),(255,255,0),(0,140,255),(160,80,255)]
    for i,(n,B,m) in enumerate(items):
        if m is not None: z=cv2.resize(m.astype(np.uint8),(c.w,c.ht),interpolation=cv2.INTER_NEAREST)>0;a[z]=(a[z]*.65+np.array(C[i%8])*.35).astype(np.uint8)
        for b in B:
            Q,N=blocks([b])
            for q in range(6):
                if N[q]@(c.E-Q[q,0])<=0: continue
                e=(Q[q]-c.E)@c.R.T
                if (e[:,2]<.15).any(): continue
                r=np.stack([c.cx+c.fl*e[:,0]/e[:,2],c.cy+c.fl*e[:,1]/e[:,2]],1);cv2.polylines(a,[np.clip(r,-5000,5000).round().astype(np.int32)],True,C[i%8],1,cv2.LINE_AA)
    cv2.putText(a,p,(8,26),0,.9,(255,0,255),2);return a
