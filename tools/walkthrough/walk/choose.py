# choose.py key : for every step of the tour, the way of walking that keeps real photos in view, and which photos to keep at hand
import sys,json,time
from geo import *
from numba import prange
key=sys.argv[1];H=House(key,path=f'{key}.site.json');UP=np.array([f['z'] for f in H.H['floors']]);Q=H.Q.copy();Q[...,2]+=UP[H.F][:,None];two=(H.K==GLASS)|(H.K==DOOR);L=json.load(open(f'legs-{key}.json'));K=list(H.cams);W,Ht=160,90;t0=time.time()
thin=np.array([H.K[i]==BOX and bool(H.H['box'][H.M[i]['i']].get('thin')) for i in range(len(H.K))]);solid=~thin
C=[]
for p in K:
    c=H.cam(p).size(700);c.E=c.E+np.array([0,0,UP[c.f]]);Z,_=paint(Q[solid],H.N[solid],two[solid],c.E,c.R,c.fl,c.w,c.ht,c.cx,c.cy);C.append((c,Z))
mh=max(c.ht for c,_ in C);DM=np.full((len(K),mh,700),1e9,np.float32)
for i,(c,Z) in enumerate(C): DM[i,:c.ht]=Z
E=np.array([c.E for c,_ in C]);R=np.array([c.R for c,_ in C]);fl=np.array([c.fl for c,_ in C]);cx=np.array([c.cx for c,_ in C]);cy=np.array([c.cy for c,_ in C]);sz=np.array([(c.w,c.ht) for c,_ in C]);
@njit(parallel=True,fastmath=True,cache=True)
def score(P,N,e,f1,E,R,fl,cx,cy,sz,DM):
    n=len(P);m=len(E);S=np.zeros((m,n),np.float32)
    for k in prange(m):
        for i in range(n):
            if P[i,0]>1e8: continue
            b0=P[i,0]-E[k,0];b1=P[i,1]-E[k,1];b2=P[i,2]-E[k,2];z=R[k,2,0]*b0+R[k,2,1]*b1+R[k,2,2]*b2
            if z<.2: continue
            x=cx[k]+fl[k]*(R[k,0,0]*b0+R[k,0,1]*b1+R[k,0,2]*b2)/z;y=cy[k]+fl[k]*(R[k,1,0]*b0+R[k,1,1]*b1+R[k,1,2]*b2)/z
            if x<3 or y<3 or x>=sz[k,0]-3 or y>=sz[k,1]-3 or z>DM[k,int(y),int(x)]*1.02+.15: continue
            bl=math.sqrt(b0*b0+b1*b1+b2*b2);cs=-(N[i,0]*b0+N[i,1]*b1+N[i,2]*b2)/bl
            if cs<.06: continue
            a0=P[i,0]-e[0];a1=P[i,1]-e[1];a2=P[i,2]-e[2];al=math.sqrt(a0*a0+a1*a1+a2*a2);an=math.acos(min(1.,max(-1.,(a0*b0+a1*b1+a2*b2)/(al*bl))))*57.3;res=min(1.,(fl[k]*1600/700/bl)/(f1/al));S[k,i]=(.3+.7*res)*math.exp(-(an/70)**2)*min(1.,cs*4)
    return S
def views(P):
    o=[]
    for x,y,z,yaw in P:
        c=Cam(x,y,z,math.radians(yaw),0,.46,W,Ht);c.fl=.46*W;Z,I=paint(Q[solid],H.N[solid],two[solid],c.E,c.R,c.fl,W,Ht,c.cx,c.cy);ix=np.where(solid)[0];J=np.where(I>=0,ix[np.maximum(I,0)],0);X=c.E+c.rays()*Z[...,None];NN=H.N[J]*np.where(((X-c.E)*H.N[J]).sum(-1,keepdims=True)>0,-1,1);X[I<0]=1e9;o.append(score(X.reshape(-1,3),NN.reshape(-1,3),c.E,.46*1440,E,R,fl,cx,cy,sz,DM))
    return np.stack(o,1)
tn=lambda a,b:(b-a+540)%360-180
# BAN: a photo that shows something another way (a door open that is shut here) isn't kept at hand there
from shade import conf
BAN=conf(key).get('BAN',{});no=lambda *P:{q for p in P for q in BAN.get(p,[])}
best={};tot=[]
for g in L:
    a,b=g['leg'].split('>');ia,ib=K.index(a),K.index(b);r=[]
    for t in g['T']:
        P=np.array(t['P']);S=views(P);m=S.max(0);cov=float((m*(m>.03)).mean());tight=float(np.mean([(m[k]>.05).mean() for k in range(len(P))]));ya=np.r_[H.cams[a]['h'],P[:,3],P[-1,3]+tn(P[-1,3],H.cams[b]['h'])];spin=np.abs(np.diff(ya)).sum();d=np.diff(P[:,:2],axis=0);go=np.degrees(np.arctan2(d[:,0],-d[:,1]));side=np.abs([(tn(go[i],P[i,3])) for i in range(len(d))]);ln=np.hypot(*d.T);cost=np.interp(side,[60,100,140,180],[0,.3,.85,1.]);bad=float((cost*ln).sum()/10);r.append((cov*.6+tight*.4-spin*.0005-min(bad,1.6)*.26,cov,tight,spin,bad,t,S))
    r.sort(key=lambda x:-x[0]);s,cov,tight,spin,bad,t,S=r[0];cur=np.maximum(S[ia],S[ib])*1.0;use=[]
    for _ in range(3):
        gain=[(np.maximum(cur,S[k]).mean()-cur.mean() if k not in(ia,ib) and K[k] not in use and K[k] not in no(a,b) else -1) for k in range(len(K))];k=int(np.argmax(gain))
        if gain[k]<.004: break
        use.append(K[k]);cur=np.maximum(cur,S[k])
    mm=S.max(0);best[g['leg']]={**t['hint'],'use':use,'see':[int(round(9*float((mm[k]>.05).mean()))) for k in range(len(mm))]};tot.append(tight);old=next(x for x in r if x[5]['hint']=={'settle':6.5});print(g['leg'],t['hint'],f"{t['len']:.0f} ft {t['T']}s covered {tight*100:.0f}% (was {old[2]*100:.0f}%) turn {spin:.0f} with",use,flush=True)
# standing still and looking around: which photos show the rest of the room
for p in K:
    c=H.cams[p];Y=[(c['x'],c['y'],c['z']+UP[c['f']],c['h']+a) for a in range(0,360,45)];S=views(np.array(Y));i=K.index(p);cur=S[i].copy();use=[]
    for _ in range(4):
        gain=[(np.maximum(cur,S[k]).mean()-cur.mean() if k!=i and K[k] not in use and K[k] not in no(p) else -1) for k in range(len(K))];k=int(np.argmax(gain))
        if gain[k]<.004: break
        use.append(K[k]);cur=np.maximum(cur,S[k])
    best[p]={'use':use,'all':round(float((S.max(0)>.05).mean()),2)}
json.dump(best,open(f'use-{key}.json','w'));print('average covered',round(np.mean(tot)*100),'%; looking right around:',{p:best[p]['all'] for p in K},round(time.time()-t0),'s')
