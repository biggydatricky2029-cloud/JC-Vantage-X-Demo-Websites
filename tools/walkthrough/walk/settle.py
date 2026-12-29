# settle.py key in.json keys.json out.json [folder] : the last fine tuning of the cameras, all at once. Three things must hold together:
# straight lines run along the house (aim.py), exact shared spots meet in one place (keys.py), and walls, doors and windows stay where they are in each photo.
import sys,cv2,json,math,numpy as np
from scipy.optimize import least_squares
from scipy.sparse import lil_matrix
from geo import *
from aim import segs,full,R3
key,src,kf,out=sys.argv[1:5];D=sys.argv[5] if len(sys.argv)>5 else '@REPO@/photos/@SITE@/'+key+'/';J=json.load(open(src));H=House(key,path=src);C={c['p']:c for c in J['cams']};K=list(C);KM={q:v for q,v in json.load(open(kf)).items()};W=1200;NP=8;L0=float(np.median([c['l'] for c in J['cams']]))
def cam(p,v,dl=0.):
    c=C[p];w,ht=W,round(W*c['ht']/c['w']);return Cam.raw(np.array([c['x']+v[0],c['y']+v[1],c['z']+v[2]]),R3(math.radians(c['h']+v[3]),math.radians(c.get('t',0)+v[4]),math.radians(c.get('r2',0)+v[5])),c['l']*math.exp(dl)*max(w,ht),w,ht,(c.get('cx',.5)+v[6]/100)*w,(c['cy']+v[7]/100)*ht,c['f'])
# lines
LN={}
for p in K:
    im=cv2.imread(D+p+'.webp');S,ln=segs(im);k=W/im.shape[1];S=np.array(S,float)*k;c=cam(p,np.zeros(NP));n=full(S,c.w,c.ht,c.fl,c.cx/c.w,c.cy/c.ht)@c.R;e=np.degrees(np.arcsin(np.clip(np.abs(n),0,1)));a=e.argmin(1);s=np.sort(e,1);ok=(s[:,0]<1.1)&(s[:,1]>4);i=np.where(ok)[0];g=np.array([max(ln[i][a[i]==j].sum(),.4) for j in range(3)]);bal=np.sqrt(np.median(g)/g)[a[i]].clip(.4,2.);LN[p]=(S[i],a[i],np.sqrt(np.minimum(ln[i],.25)/.05)*bal/.25/max(1,math.sqrt(len(i)/60)))
# exact spots
N=[]
for q,M in KM.items():
    a,b=q.split('-')
    if a not in C or b not in C or len(M)<int(__import__('os').environ.get('LEAST',40)): continue
    M=np.array(M,float);r=np.random.default_rng(1);M=M[r.permutation(len(M))[:260]]
    ka,kb=W/C[a]['w'],W/C[b]['w'];N+=[(a,b,x[0]*ka,x[1]*ka,x[2]*kb,x[3]*kb,x[5] if len(x)>5 and x[5]>-90 else None) for x in M]
A=np.array([x[2:4] for x in N]);B=np.array([x[4:6] for x in N]);ia={p:[i for i,x in enumerate(N) if x[0]==p] for p in K};ib={p:[i for i,x in enumerate(N) if x[1]==p] for p in K}
def tri(V,dl):
    o=np.zeros((len(N),3))
    for i,(a,b,*_) in enumerate(N):
        ca,cb=CC[a],CC[b];da=np.array([(A[i,0]-ca.cx)/ca.fl,(A[i,1]-ca.cy)/ca.fl,1.])@ca.R;db=np.array([(B[i,0]-cb.cx)/cb.fl,(B[i,1]-cb.cy)/cb.fl,1.])@cb.R;da/=np.linalg.norm(da);db/=np.linalg.norm(db);w=cb.E-ca.E;c=da@db;d=max(1-c*c,1e-6);s=np.clip(((da@w)-c*(db@w))/d,.5,45);t=np.clip((c*(da@w)-(db@w))/d,.5,45);o[i]=(ca.E+da*s+cb.E+db*t)/2
    return o
# where the walls, doors and windows are now
PIN={}
for p in K:
    c=cam(p,np.zeros(NP));Z,I=see(H,c);P=[];
    for i in np.unique(I[I>=0]):
        if H.K[i] not in (WALL,GLASS,DOOR,EDGE,FLOOR): continue
        q=H.Q[i];n=int((I==i).sum())
        if n<1500: continue
        for a,b in ((0,3),(1,2),(0,1)):
            for t in np.linspace(.08,.92,5):
                X=q[a]*(1-t)+q[b]*t;s=c.px(X[None])[0]
                if s[2]>.5 and 3<s[0]<c.w-3 and 3<s[1]<c.ht-3 and abs(Z[int(s[1]),int(s[0])]-s[2])<.05*s[2]+.2: P.append((*X,s[0],s[1]))
    P=np.array(P);r=np.random.default_rng(2);PIN[p]=P[r.permutation(len(P))[:60]] if len(P) else np.zeros((0,5))
# shared spots lying on a floor, by both photos: they must also come out at the floor's height, which fixes how far apart the photos were taken
SEE={p:see(H,cam(p,np.zeros(NP)))[1] for p in K};FL=[];FZ=[];FW=float(__import__('os').environ.get('FLOORS',30))
for i,x in enumerate(N):
    if x[6] is not None: FL.append(i);FZ.append(x[6]);continue
    k=[]
    for p,u,v in ((x[0],x[2],x[3]),(x[1],x[4],x[5])):
        I=SEE[p];y0,x0=int(np.clip(v,3,I.shape[0]-4)),int(np.clip(u,3,I.shape[1]-4));q=I[y0-3:y0+4:3,x0-3:x0+4:3].ravel();k.append(H.Q[q[0]][0,2] if (q>=0).all() and all(H.K[j]==FLOOR for j in q) else None)
    if None not in k and k[0]==k[1]: FL.append(i);FZ.append(k[0])
FL=np.array(FL,int);FZ=np.array(FZ,float);print(len(N),'spots,',len(FL),'on floors',{q:sum(N[i][0]+'-'+N[i][1]==q for i in FL) for q in sorted({N[i][0]+'-'+N[i][1] for i in FL})})
TALL=[float(v) for v in __import__('os').environ.get('TALL','0,1').split(',')] # the tripod's height and how much it may vary, when one photographer took them all
nc=len(K)*NP;nl=nc+1;ix={p:i*NP for i,p in enumerate(K)};SG=np.array([1.5,1.5,.4,3.,.6,.4,1.5,1.])
SG0={p:SG*np.array([1,1,1,1,1,1,1. if abs(C[p].get('cx',.5)-.5)>.006 or p in FREE else .1,1]) for p in K} if (FREE:=set((__import__('os').environ.get('FREE') or '').split(','))) is not None else 0
def res(x):
    r=[];dl=x[nc];X=x[nl:].reshape(-1,3);ea=np.zeros((len(N),4))
    for p in K:
        v=x[ix[p]:ix[p]+NP];c=cam(p,v,dl);S,a,w=LN[p];n=full(S,c.w,c.ht,c.fl,c.cx/c.w,c.cy/c.ht)@c.R;r.append(np.degrees(np.arcsin(np.clip(n[np.arange(len(a)),a],-1,1)))*w)
        P=PIN[p]
        if len(P): q=c.px(P[:,:3]);q[:,2]=np.maximum(q[:,2],.1);r.append(((q[:,:2]-P[:,3:5])/PS).ravel())
        if ia[p]: ea[ia[p],:2]=c.px(X[ia[p]])[:,:2]-A[ia[p]]
        if ib[p]: ea[ib[p],2:]=c.px(X[ib[p]])[:,:2]-B[ib[p]]
        r.append(v/SG0[p]);r.append([(C[p]['z']+v[2]-TALL[0])/TALL[1] if TALL[0] else 0.])
    r.append((X[FL,2]-FZ)*FW);r.append(np.clip(ea,-200,200).ravel()/1.);r.append([dl/.01]);return np.concatenate(r)
x=np.zeros(nl);PS=float(__import__('os').environ.get('PIN',9));CC={p:cam(p,np.zeros(NP)) for p in K};x=np.r_[x,tri(None,0).ravel()]
S=[]
row=0;rows=[]
for p in K:
    n=len(LN[p][1])+2*len(PIN[p]);rows.append((row,row+n,list(range(ix[p],ix[p]+NP))+[nc]));row+=n;rows+=[(row+i,row+i+1,[ix[p]+i]) for i in range(NP)];row+=NP;rows.append((row,row+1,[ix[p]+2]));row+=1
for i in FL: rows.append((row,row+1,[nl+3*i+2]));row+=1
for i,(a,b,*_) in enumerate(N): rows.append((row,row+2,list(range(ix[a],ix[a]+NP))+[nc,nl+3*i,nl+3*i+1,nl+3*i+2]));rows.append((row+2,row+4,list(range(ix[b],ix[b]+NP))+[nc,nl+3*i,nl+3*i+1,nl+3*i+2]));row+=4
rows.append((row,row+1,[nc]));row+=1;M=lil_matrix((row,len(x)),dtype=np.int8)
for a,b,c in rows: M[a:b,c]=1
def tell(x,s):
    e=res(x);k=e[-(1+4*len(N)):-1].reshape(-1,4);m=np.hypot(*np.stack([np.hypot(k[:,0],k[:,1]),np.hypot(k[:,2],k[:,3])]));print(s,'exact spots miss',np.percentile(m,[50,75,90]).round(1),'px;',{q:round(float(np.median(m[[i for i,y in enumerate(N) if y[0]+'-'+y[1]==q]])),1) for q in sorted({y[0]+'-'+y[1] for y in N})})
tell(x,'before')
for k in range(3): x=least_squares(res,x,jac_sparsity=M,loss='soft_l1',f_scale=1.5,max_nfev=25,x_scale='jac').x;CC={p:cam(p,x[ix[p]:ix[p]+NP],x[nc]) for p in K};x[nl:]=tri(None,x[nc]).ravel();x=least_squares(res,x,jac_sparsity=M,loss='soft_l1',f_scale=1.5,max_nfev=25,x_scale='jac').x
tell(x,'after ');print('lens',round(L0*math.exp(x[nc]),4))
for p in K:
    v=x[ix[p]:ix[p]+NP];c=C[p];k=cam(p,v,x[nc]);q=PIN[p];d=np.hypot(*(k.px(q[:,:3])[:,:2]-q[:,3:5]).T) if len(q) else np.zeros(1);S_,a,w=LN[p];n=full(S_,k.w,k.ht,k.fl,k.cx/k.w,k.cy/k.ht)@k.R;print(p,'moved',v[:3].round(2),'turned',v[3:6].round(2),'center',v[6:].round(2),'walls shift',np.percentile(d,[50,90]).round(1),'px; lines miss',round(float(np.median(np.abs(np.degrees(np.arcsin(np.clip(n[np.arange(len(a)),a],-1,1)))))),2))
    c.update(x=round(c['x']+float(v[0]),3),y=round(c['y']+float(v[1]),3),z=round(c['z']+float(v[2]),3),h=round((c['h']+float(v[3]))%360,3),t=round(c.get('t',0)+float(v[4]),3),r2=round(c.get('r2',0)+float(v[5]),3),cx=round(c.get('cx',.5)+float(v[6])/100,5),cy=round(c['cy']+float(v[7])/100,5),l=round(c['l']*math.exp(float(x[nc])),5))
json.dump(J,open(out,'w'),separators=(',',':'))
