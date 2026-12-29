# flat.py cams.json out.json folder photos "x=33.2 y0 y1 z0 z1" "y=1.7 x0 x1 z0 z1" "z=0 x0 x1 y0 y1" … : exact shared spots between photos taken far apart.
# Two photos of one wall from different sides look too different to match, so both are first turned to face the wall squarely (any plane within a foot or so will do); what matches there is carried back to the photos
import sys,json,math,cv2,numpy as np
from concurrent.futures import ThreadPoolExecutor
from geo import *
from aim import R3
src,out,D,P,*PL=sys.argv[1:];P=P.split(',');C0={c['p']:c for c in json.load(open(src))['cams']};BIG=int(__import__('os').environ.get('BIG',3000));KEEP=int(__import__('os').environ.get('KEEP',4))
def cam(p):
    c=C0[p];w=BIG;ht=round(w*c['ht']/c['w']);return Cam.raw(np.array([c['x'],c['y'],c['z']]),R3(math.radians(c['h']),math.radians(c.get('t',0)),math.radians(c.get('r2',0))),c['l']*max(w,ht),w,ht,c.get('cx',.5)*w,c['cy']*ht,c['f'])
CM={p:cam(p) for p in P};IM={}
for p in P: a=cv2.imread(f'{D}/{p}.jpg',0);IM[p]=cv2.resize(a,(CM[p].w,CM[p].ht),interpolation=cv2.INTER_AREA)
def grid(s,k):
    ax,*r=s.split();d='xyz'.index(ax[0]);v=float(ax[2:]);a0,a1,b0,b1=map(float,r);A,B=np.meshgrid(np.arange(a0,a1,1/k),np.arange(b0,b1,1/k));X=np.zeros(A.shape+(3,));o=[i for i in range(3) if i!=d];X[...,d]=v;X[...,o[0]]=A;X[...,o[1]]=B;return X[::-1] if d<2 else X
def flat(p,X):
    c=CM[p];q=c.px(X.reshape(-1,3)).reshape(X.shape[0],X.shape[1],3);ok=(q[...,2]>.6)&(q[...,0]>2)&(q[...,0]<c.w-3)&(q[...,1]>2)&(q[...,1]<c.ht-3);m=q[...,:2].astype(np.float32);im=cv2.remap(IM[p],m[...,0],m[...,1],cv2.INTER_LINEAR);im[~ok]=0
    # how finely the photo saw it there: skip what would only be a blur
    du=np.hypot(*(np.gradient(m[...,0],axis=1),np.gradient(m[...,1],axis=1)));dv=np.hypot(*(np.gradient(m[...,0],axis=0),np.gradient(m[...,1],axis=0)));ok&=(np.minimum(du,dv)>.22);return im,m,ok
sift=cv2.SIFT_create(6000,contrastThreshold=.012,edgeThreshold=16);cl=cv2.createCLAHE(3.,(8,8));K={}
def one(s):
    k=60. if max(abs(float(s.split()[2])-float(s.split()[1])),1)<14 else 48.;X=grid(s,k);F={}
    for p in P:
        im,m,ok=flat(p,X)
        if ok.mean()<.06: continue
        kp,de=sift.detectAndCompute(cl.apply(im),cv2.erode(ok.astype(np.uint8)*255,np.ones((21,21))))
        if de is not None and len(kp)>12: F[p]=(np.array([a.pt for a in kp]),np.sqrt(de/(de.sum(1,keepdims=True)+1e-6)),m,np.array([a.size for a in kp]))
    R=[]
    for i,a in enumerate(P):
        for b in P[i+1:]:
            if a not in F or b not in F: continue
            pa,da,ma,sa=F[a];pb,db,mb,sb=F[b];M=da@db.T;near=(np.abs(pa[:,None,0]-pb[None,:,0])<1.6*k)&(np.abs(pa[:,None,1]-pb[None,:,1])<1.1*k)&(np.abs(np.log(sa[:,None]/sb[None]))<.7);M=np.where(near,M,-1);j=M.argmax(1);top=M[np.arange(len(j)),j];M2=M.copy();
            far=np.hypot(pb[None,:,0]-pb[j][:,None,0],pb[None,:,1]-pb[j][:,None,1])>6;M2=np.where(far,M,-1);sec=M2.max(1);ang=lambda c:np.arccos(np.clip(c,-1,1));good=(top>.8)&(ang(top)<.84*ang(np.clip(sec,-1,1)))&(M.argmax(0)[j]==np.arange(len(j)))
            q=np.where(good)[0]
            if len(q)<2*KEEP: continue
            u=pa[q];v=pb[j[q]]
            # neighbours must have moved alike (what stands a little in front of the plane moves by its own amount, but smoothly)
            d=v-u;keep=np.zeros(len(q),bool)
            for n in range(len(q)):
                w=np.hypot(*(u-u[n]).T);r=(w<1.7*k);e=np.hypot(*(d[r]-d[n]).T);keep[n]=(e<.05*k+.03*w[r]).sum()>=KEEP
            if keep.sum()<2*KEEP: continue
            u,v=u[keep],v[keep];f=lambda m,x:np.stack([cv2.remap(m[...,t],x[:,0].astype(np.float32)[:,None],x[:,1].astype(np.float32)[:,None],cv2.INTER_LINEAR)[:,0] for t in (0,1)],1);R.append((a,b,f(ma,u),f(mb,v),s,np.median(d[keep],0)/k))
    return R
with ThreadPoolExecutor(4) as ex: RR=[r for L in ex.map(one,PL) for r in L]
OUT={}
for a,b,u,v,s,md in RR:
    q=f'{a}-{b}';ka,kb=C0[a]['w']/CM[a].w,C0[b]['w']/CM[b].w
    # one last sieve: a fundamental matrix from these alone
    OUT.setdefault(q,[]).extend([[round(float(z),2) for z in (*(x*ka),*(y*kb))]+[1.,0. if s.startswith('z=0') else -99] for x,y in zip(u,v)]);print(q,s,len(u),'moved',md.round(2),'ft')
for q,M in list(OUT.items()):
    M=np.array(M);F,m=cv2.findFundamentalMat(M[:,:2],M[:,2:4],cv2.USAC_MAGSAC,1.2,.999,8000);m=m.ravel()>0 if m is not None else np.zeros(len(M),bool);_,i=np.unique(M[m][:,:4].round(0),axis=0,return_index=True);OUT[q]=M[m][i].tolist();print(q,len(M),'->',len(i))
json.dump(OUT,open(out,'w'))
