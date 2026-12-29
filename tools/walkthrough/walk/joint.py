# joint.py old.json start.json keys.json out.json photos : cameras AND plan together. Every wall and cabinet line keeps its place in each photo (from old.json, which fits photo by photo),
# exact shared spots meet, straight lines run along the house, floors are at 0 and the tripod stood at one height (TALL). Prints where each x, y and z of the plan moves to
import sys,os,cv2,json,math,numpy as np
from scipy.optimize import least_squares
from scipy.sparse import lil_matrix
from geo import *
from aim import segs,full,R3
a,b,kf,out,P=sys.argv[1:6];P=P.split(',');key=a.split('.')[0];H=House(key,path=a);JO=json.load(open(a));JN=json.load(open(b));O={c['p']:c for c in JO['cams']};C0={c['p']:c for c in JN['cams']};W=1200;NP=9;ZOOM=set(os.environ.get('ZOOM','').split(','));D='@REPO@/photos/@SITE@/'+key+'/'
TALL=[float(v) for v in os.environ.get('TALL','4.22,.03').split(',')];EDGE=float(os.environ.get('EDGE_PX',4));FREE=set(os.environ.get('FREE','').split(','))
def cam(c,v=np.zeros(NP),dl=0.):
    w,ht=W,round(W*c['ht']/c['w']);return Cam.raw(np.array([c['x']+v[0],c['y']+v[1],c['z']+v[2]]),R3(math.radians(c['h']+v[3]),math.radians(c.get('t',0)+v[4]),math.radians(c.get('r2',0)+v[5])),c['l']*math.exp(dl+v[8])*max(w,ht),w,ht,(c.get('cx',.5)+v[6]/100)*w,(c['cy']+v[7]/100)*ht,c['f'])
rob=lambda r,f=1.5:np.sign(r)*f*np.sqrt(2*(np.sqrt(1+(r/f)**2)-1))
LN={}
for p in P:
    im=cv2.imread(D+p+'.webp');S,ln=segs(im);k=W/im.shape[1];S=np.array(S,float)*k;c=cam(C0[p]);n=full(S,c.w,c.ht,c.fl,c.cx/c.w,c.cy/c.ht)@c.R;e=np.degrees(np.arcsin(np.clip(np.abs(n),0,1)));q=e.argmin(1);s=np.sort(e,1);ok=(s[:,0]<1.1)&(s[:,1]>4);i=np.where(ok)[0];g=np.array([max(ln[i][q[i]==j].sum(),.4) for j in range(3)]);bal=np.sqrt(np.median(g)/g)[q[i]].clip(.4,2.);LN[p]=(S[i],q[i],np.sqrt(np.minimum(ln[i],.25)/.05)*bal/.25/max(1,math.sqrt(len(i)/60)))
ob=[]
for p in P:
    o=cam(O[p]);Z,I=see(H,o)
    for i in np.unique(I[I>=0]):
        q=H.Q[i]
        if int((I==i).sum())<700: continue
        for s,t in ((0,3),(1,2),(0,1),(3,2)):
            for k in np.linspace(.04,.96,7):
                X=q[s]*(1-k)+q[t]*k;u=o.px(X[None])[0]
                if u[2]>.4 and 2<u[0]<o.w-2 and 2<u[1]<o.ht-2 and abs(Z[int(u[1]),int(u[0])]-u[2])<.05*u[2]+.2: ob.append((p,q[s],q[t],k,u[0],u[1]))
K=[sorted({round(float(e[d]),2) for o in ob for e in (o[1],o[2])}) for d in range(3)];of=[0,len(K[0]),len(K[0])+len(K[1])];ix=[{v:of[d]+i for i,v in enumerate(K[d])} for d in range(3)];nv=of[2]+len(K[2])
S_=np.array([[ix[d][round(float(o[1][d]),2)] for d in range(3)] for o in ob]);T_=np.array([[ix[d][round(float(o[2][d]),2)] for d in range(3)] for o in ob]);kk=np.array([o[3] for o in ob])[:,None];U=np.array([[o[4],o[5]] for o in ob]);G={p:np.array([i for i,o in enumerate(ob) if o[0]==p]) for p in P};E_=np.array([o[2]-o[1] for o in ob])
N=[];LEAST=int(os.environ.get('LEAST',24))
for q,M in json.load(open(kf)).items():
    x,y=q.split('-')
    if x not in P or y not in P or len(M)<LEAST: continue
    M=np.array([list(m[:4])+[m[5] if len(m)>5 else -99] for m in M],float);r=np.random.default_rng(1);M=M[r.permutation(len(M))[:260]];ka,kb=W/O[x]['w'],W/O[y]['w'];N+=[(x,y,m[0]*ka,m[1]*ka,m[2]*kb,m[3]*kb,m[4]) for m in M]
A=np.array([x[2:4] for x in N]);B=np.array([x[4:6] for x in N]);ia={p:np.array([i for i,x in enumerate(N) if x[0]==p],int) for p in P};ib={p:np.array([i for i,x in enumerate(N) if x[1]==p],int) for p in P}
FL=[i for i,x in enumerate(N) if x[6]>-90];SEE={p:see(H,cam(O[p]))[1] for p in P}
for i,x in enumerate(N):
    if i in FL: continue
    k=[]
    for p,u,v in ((x[0],x[2],x[3]),(x[1],x[4],x[5])):
        I=SEE[p];y0,x0=int(np.clip(v,3,I.shape[0]-4)),int(np.clip(u,3,I.shape[1]-4));q=I[y0-3:y0+4:3,x0-3:x0+4:3].ravel();k.append((q>=0).all() and all(H.K[j]==FLOOR for j in q))
    if all(k): FL.append(i)
FZ=np.array([N[i][6] if N[i][6]>-90 else 0. for i in FL])
nc=NP*len(P);ip={p:i*NP for i,p in enumerate(P)};n0=nc+1;nX=n0+nv;n=nX+3*len(N)
def tri(CC):
    o=np.zeros((len(N),3))
    for i,(a_,b_,*_) in enumerate(N):
        ca,cb=CC[a_],CC[b_];da=np.array([(A[i,0]-ca.cx)/ca.fl,(A[i,1]-ca.cy)/ca.fl,1.])@ca.R;db=np.array([(B[i,0]-cb.cx)/cb.fl,(B[i,1]-cb.cy)/cb.fl,1.])@cb.R;da/=np.linalg.norm(da);db/=np.linalg.norm(db);w=cb.E-ca.E;c=da@db;d=max(1-c*c,1e-6);s=np.clip(((da@w)-c*(db@w))/d,.5,45);t=np.clip((c*(da@w)-(db@w))/d,.5,45);o[i]=(ca.E+da*s+cb.E+db*t)/2
    return o
z0=np.array(K[2]);zs=np.where(z0<.2,.004,float(os.environ.get('ZS',.04)));g0=float(os.environ.get('GROW',1.06));ax=np.r_[np.array(K[0])*g0+float(os.environ.get('DX',.9)),np.array(K[1])*g0+.4,z0]
SG=np.array([4.,4.,1.,3.,.6,.4,1.5,1.,.0015])
SGp={p:SG*np.array([1]*6+[1. if abs(C0[p].get('cx',.5)-.5)>.006 or p in FREE else .1,1,200. if p in ZOOM else 1.]) for p in P}
def edges(x,CC):
    q=x[n0:nX];X=q[S_]*(1-kk)+q[T_]*kk;r=np.zeros(len(ob))
    for p,g in G.items():
        c=CC[p];s=c.px(X[g]);s2=c.px((X+E_*.02)[g]);t=s2[:,:2]-s[:,:2];t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9;e=np.clip(s[:,:2]-U[g],-300,300);r[g]=e[:,0]*t[:,1]-e[:,1]*t[:,0]
    return r
def res(x):
    dl=x[nc];CC={p:cam(C0[p],x[ip[p]:ip[p]+NP],dl) for p in P};X=x[nX:].reshape(-1,3);r=[rob(edges(x,CC)/EDGE)*EW]
    for p in P:
        c=CC[p];S,q,w=LN[p];nn=full(S,c.w,c.ht,c.fl,c.cx/c.w,c.cy/c.ht)@c.R;r.append(rob(np.degrees(np.arcsin(np.clip(nn[np.arange(len(q)),q],-1,1)))*w));v=x[ip[p]:ip[p]+NP];r.append(v/SGp[p]);r.append([(c.E[2]-TALL[0])/TALL[1]])
    ea=np.zeros((len(N),4))
    for p in P:
        if len(ia[p]): ea[ia[p],:2]=CC[p].px(X[ia[p]])[:,:2]-A[ia[p]]
        if len(ib[p]): ea[ib[p],2:]=CC[p].px(X[ib[p]])[:,:2]-B[ib[p]]
    r.append(rob(np.clip(ea,-200,200).ravel()));r.append(rob((X[FL,2]-FZ)*40));r.append([dl/.01]);r.append((x[n0:n0+of[2]]-ax[:of[2]])/6.);r.append((x[n0+of[2]:nX]-z0)/zs);return np.concatenate(r)
EW=.35 # edges are many and rough; exact spots are few and sharp
CC={p:cam(C0[p]) for p in P};x=np.r_[np.zeros(nc+1),ax,tri(CC).ravel()]
# which residual depends on what
rows=[];R_=0
for i,o in enumerate(ob): rows.append((R_,R_+1,[*range(ip[o[0]],ip[o[0]]+NP),nc,*(n0+S_[i]),*(n0+T_[i])]));R_+=1
for p in P: m=len(LN[p][1]);rows.append((R_,R_+m,[*range(ip[p],ip[p]+NP),nc]));R_+=m;rows+=[(R_+i,R_+i+1,[ip[p]+i]) for i in range(NP)];R_+=NP;rows.append((R_,R_+1,[ip[p]+2]));R_+=1
for i,(a_,b_,*_) in enumerate(N): t=[nX+3*i,nX+3*i+1,nX+3*i+2];rows.append((R_,R_+2,[*range(ip[a_],ip[a_]+NP),nc,*t]));rows.append((R_+2,R_+4,[*range(ip[b_],ip[b_]+NP),nc,*t]));R_+=4
for i in FL: rows.append((R_,R_+1,[nX+3*i+2]));R_+=1
rows.append((R_,R_+1,[nc]));R_+=1;rows+=[(R_+i,R_+i+1,[n0+i]) for i in range(nv)];R_+=nv
M=lil_matrix((R_,n),dtype=np.int8)
for i,j,c in rows: M[i:j,c]=1
def tell(x,s):
    dl=x[nc];CC={p:cam(C0[p],x[ip[p]:ip[p]+NP],dl) for p in P};X=x[nX:].reshape(-1,3);e=np.zeros(len(N))
    for p in P:
        for g,Y in ((ia[p],A),(ib[p],B)):
            if len(g): e[g]=np.hypot(e[g],np.hypot(*(CC[p].px(X[g])[:,:2]-Y[g]).T))
    q=np.abs(edges(x,CC));print(s,'spots',np.percentile(e,[50,75,90]).round(1),{k:round(float(np.median([e[i] for i,y in enumerate(N) if y[0]+'-'+y[1]==k])),1) for k in sorted({y[0]+'-'+y[1] for y in N})},'edges',np.percentile(q,[50,75,90]).round(1),{p:round(float(np.median(q[G[p]])),1) for p in P},'floor',np.percentile(np.abs(X[FL,2]-FZ),[50,90]).round(3))
import time;t0=time.time();lim=float(os.environ.get('SECS',46));tell(x,'start')
# Newton steps on everything at once, with the photos' and the plan's numbers solved exactly (sparse), which settles in a dozen steps
from scipy.optimize._numdiff import approx_derivative,group_columns
from scipy.sparse import csc_matrix,diags
from scipy.sparse.linalg import splu
Mc=csc_matrix(M);GR=group_columns(Mc)
def solve(x,free,k,lam=1e-3,tol=1e-3):
    j=np.where(free)[0];f0=res(x);c0=f0@f0
    for it in range(k):
        J=csc_matrix(approx_derivative(res,x,method='2-point',f0=f0,sparsity=(Mc,GR)))[:,j];A_=(J.T@J).tocsc();g=J.T@f0;d=A_.diagonal()+1e-9
        for _ in range(8):
            s=splu(A_+diags(lam*d,format='csc')).solve(-g);y=x.copy();y[j]+=s;f=res(y);c=f@f
            if c<c0: break
            lam*=6
        else: return x
        dn=(c0-c)/c0;x,f0,c0,lam=y,f,c,max(lam/5,1e-7)
        if dn<tol: break
        if time.time()-t0>lim: print('time',it);break
    return x
fr=np.zeros(n,bool);fr[n0:nX]=True;x=solve(x,fr,12);tell(x,'plan ')
for ew in (.35,.35):
    x=solve(x,np.ones(n,bool),25);CC={p:cam(C0[p],x[ip[p]:ip[p]+NP],x[nc]) for p in P};x[nX:]=tri(CC).ravel()
x=solve(x,np.ones(n,bool),12)
tell(x,'all  ');print(round(time.time()-t0),'s, lens',round(float(np.median([C0[p]['l'] for p in P]))*math.exp(x[nc]),4))
for p in P:
    v=x[ip[p]:ip[p]+NP];c=C0[p];print(p,'moved',v[:3].round(2),'turned',v[3:6].round(2),'center',v[6:].round(2),end=' | ');c.update(x=round(c['x']+float(v[0]),3),y=round(c['y']+float(v[1]),3),z=round(c['z']+float(v[2]),3),h=round((c['h']+float(v[3]))%360,3),t=round(c.get('t',0)+float(v[4]),3),r2=round(c.get('r2',0)+float(v[5]),3),cx=round(c.get('cx',.5)+float(v[6])/100,5),cy=round(c['cy']+float(v[7])/100,5),l=round(c['l']*math.exp(float(x[nc]+v[8])),5))
print();json.dump(JN,open(out,'w'),separators=(',',':'));q=x[n0:nX];json.dump({'xyz'[d]:[[v,round(float(q[ix[d][v]]),3)] for v in K[d]] for d in range(3)},open(out.replace('.json','.map.json'),'w'))
for d,nm in enumerate('xyz'): print(nm,' '.join(f"{v}->{q[ix[d][v]]:.2f}" for v in K[d]))
