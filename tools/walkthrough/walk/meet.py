# meet.py key out.json [photos] : after first.py (angles.json: each photo's angle and lens from its own straight lines) and colmap.py (sfm-key/d.db: spots each pair shares).
# With the angles known, a false match gives itself away: it can't lie on any line of sight the pair could share. Then places, angles, lenses and spots are settled together.
import sys,json,math,os,time,cv2,pycolmap,numpy as np
from scipy.optimize import least_squares,lsq_linear
from scipy.optimize._numdiff import approx_derivative,group_columns
from scipy.sparse import csc_matrix,lil_matrix,diags
from scipy.sparse.linalg import splu
from square import segs
from aim import full,R3
key,out=sys.argv[1:3];t0=time.time();A=json.load(open(os.environ.get('ANG','angles.json')));K=sys.argv[3].split(',') if len(sys.argv)>3 else sorted(A);W=1600;D='@REPO@/photos/@SITE@/'+key+'/';HT={};FREE=float(os.environ.get('LENS',.03));A={p:A[p] for p in K};TOL=float(os.environ.get('TOL',.45))
with pycolmap.Database.open(f'sfm-{key}/d.db') as d:
    N={i.image_id:i.name[:-4] for i in d.read_all_images()};KP={N[i]:np.array(d.read_keypoints(i))[:,:2] for i in N};ids,tv=d.read_two_view_geometries();MT={}
    for k,v in zip(ids,tv):
        a,b=k if isinstance(k,(tuple,list)) else pycolmap.pair_id_to_image_pair(k);a,b=N[a],N[b];m=np.array(v.inlier_matches)
        if len(m)>10 and a in A and b in A:
            if a>b: a,b,m=b,a,m[:,::-1]
            MT[a,b]=m
if os.path.exists(f'wide-{key}.json'): # and what wide.py found between photos from far-apart corners
    for q,M in json.load(open(f'wide-{key}.json')).items():
        a,b=q.split('-')
        if a not in A or b not in A: continue
        M=np.array([m for m in M if m[4]>=float(os.environ.get('SURE',.35))]);
        if len(M)<15: continue
        if a>b: a,b,M=b,a,M[:,[2,3,0,1,4]]
        na,nb=len(KP[a]),len(KP[b]);KP[a]=np.vstack([KP[a],M[:,:2]]);KP[b]=np.vstack([KP[b],M[:,2:4]]);MT[a+'~',b]=np.c_[na+np.arange(len(M)),nb+np.arange(len(M))]
IM={p:cv2.imread(D+p+'.webp') for p in K};HT={p:IM[p].shape[0] for p in K}
def Rm(q): return R3(*map(math.radians,(q['h'],q['t'],q['r2'])))
def ray(p,x): q=A[p];d=np.c_[(x[:,0]-q['cx']*W)/(q['l']*W),(x[:,1]-q['cy']*HT[p])/(q['l']*W),np.ones(len(x))]@Rm(q);return d/np.linalg.norm(d,axis=1,keepdims=True)
def dirn(a,b,m):
    x,y=KP[a][m[:,0]],KP[b][m[:,1]];u,v=ray(a,x),ray(b,y);n=np.cross(u,v);L=np.linalg.norm(n,axis=1);g=L>.05
    if g.sum()<12: return None
    x,y,u,v,n=x[g],y[g],u[g],v[g],n[g];r=np.random.default_rng(5);best=(0,None)
    def err(t): c=np.cross(t,u);return np.degrees(np.arcsin(np.clip(np.abs((v*c).sum(1))/np.maximum(np.linalg.norm(c,axis=1),1e-6),0,1)))
    for _ in range(900):
        i,j=r.choice(len(n),2,replace=False);t=np.cross(n[i],n[j]);s=np.linalg.norm(t)
        if s<1e-4: continue
        t/=s
        if abs(t[2])>.35: continue # a tripod stays about as high
        c=(err(t)<TOL).sum()
        if c>best[0]: best=(c,t)
    if best[1] is None: return None
    t=best[1]
    for _ in range(5): k=err(t)<TOL;_,_,V=np.linalg.svd(n[k]/np.maximum(np.linalg.norm(np.cross(t,u[k]),axis=1),.05)[:,None]);t=V[2]
    # which way round: both must see the spot in front
    k=err(t)<TOL;c=(u*v).sum(1);dd=1-c*c;q=((u@t)-c*(v@t))/dd;s=(c*(u@t)-(v@t))/dd;f=np.sign(np.sum(np.sign(q[k])+np.sign(s[k]))) or 1;t=t*f;q*=f;s*=f;k&=(q>0)&(s>0);return t,x[k],y[k],q[k],s[k],len(m)
P={}
for (a,b),m in MT.items():
    a=a.strip('~');r=dirn(a,b,m)
    if r and len(r[1])>=16 and len(r[1])>float(os.environ.get('PART',.4))*len(m) and ((a,b) not in P or len(r[1])>len(P[a,b][1])): P[a,b]=r
print('pairs kept',len(P),'of',len(MT),{'-'.join(k):f'{len(v[1])}/{v[5]}' for k,v in P.items()},round(time.time()-t0),'s')
ix={p:i for i,p in enumerate(K)};n=len(K);E=np.zeros((n,3));Q=list(P)
for w in range(12):
    M=np.zeros((3*len(Q)+3+n,3*n+len(Q)));y=np.zeros(len(M))
    for j,(a,b) in enumerate(Q):
        t=P[a,b][0];wt=math.sqrt(min(len(P[a,b][1]),150)/60)
        if w: e=E[ix[b]]-E[ix[a]];e=np.linalg.norm(e-S[j]*t);wt*=1/math.sqrt(max(e,.03))
        for d in range(3): M[3*j+d,3*ix[b]+d]=wt;M[3*j+d,3*ix[a]+d]=-wt;M[3*j+d,3*n+j]=-t[d]*wt
    for d in range(3): M[3*len(Q)+d,d:3*n:3]=1
    for i in range(n): M[3*len(Q)+3+i,3*i+2]=2
    lo=np.r_[np.full(3*n,-np.inf),np.ones(len(Q))];z=lsq_linear(M,y,(lo,np.inf)).x;E=z[:3*n].reshape(n,3);S=z[3*n:]
e=[(round(float(np.degrees(np.arccos(np.clip((E[ix[b]]-E[ix[a]])@P[a,b][0]/np.linalg.norm(E[ix[b]]-E[ix[a]]),-1,1)))),1),a+'-'+b) for a,b in Q];print('off direction, degrees',sorted(e)[::-1][:14])
bad={s for d,s in e if d>14}
X=[];ob=[]
for (a,b),(t,x,y,q,s,_) in P.items():
    if a+'-'+b in bad: continue
    u,v=ray(a,x),ray(b,y);w=E[ix[b]]-E[ix[a]];c=(u*v).sum(1);d=np.maximum(1-c*c,1e-5);q=((u@w)-c*(v@w))/d;r=(c*(u@w)-(v@w))/d;k=(q>.2)&(r>.2)&(q<60)&(r<60);k&=np.linalg.norm(E[ix[a]]+u*q[:,None]-E[ix[b]]-v*r[:,None],axis=1)<.06*(q+r)
    r_=np.random.default_rng(1);j=np.where(k)[0];j=j[r_.permutation(len(j))[:130]];Y=(E[ix[a]]+u*q[:,None]+E[ix[b]]+v*r[:,None])/2
    for m in j: ob.append((ix[a],*x[m],ix[b],*y[m]));X.append(Y[m])
X=np.array(X);ob=np.array(ob);sc=1/max(np.median(E[:,2])-np.percentile(X[:,2],2),1e-3);X*=sc;E*=sc;print(len(X),'spots')
Lz={}
for p in K:
    S_,ln=segs(IM[p]);S_=np.array(S_,float);q=A[p];nn=full(S_,W,HT[p],q['l']*W,q['cx'],q['cy'])@Rm(q);e_=np.degrees(np.arcsin(np.clip(np.abs(nn),0,1)));k=e_.argmin(1);s_=np.sort(e_,1);ok=(s_[:,0]<1.2)&(s_[:,1]>4);i=np.where(ok)[0];g=np.array([max(ln[i][k[i]==j].sum(),.4) for j in range(3)]);Lz[p]=(S_[i],k[i],np.sqrt(np.minimum(ln[i],.25)/.05)*np.sqrt(np.median(g)/g)[k[i]].clip(.4,2.)/.25/max(1,math.sqrt(len(i)/60)))
rob=lambda r,f=1.5:np.sign(r)*f*np.sqrt(2*(np.sqrt(1+(r/f)**2)-1));NP=9;SG=np.array([99,99,.12,1.5,.6,.5,.6,1.2,FREE])
def run(X,ob,E,secs):
    m=len(ob);ia,ib=ob[:,0].astype(int),ob[:,3].astype(int);size=np.linalg.norm(E-E.mean(0),axis=1).mean()
    def res(z):
        V=z[:n*NP].reshape(n,NP);Y=z[n*NP:].reshape(-1,3);r=[];C=[]
        for i,p in enumerate(K): q=A[p];C.append((E[i]+V[i,:3],R3(*np.radians([q['h']+V[i,3],q['t']+V[i,4],q['r2']+V[i,5]])),q['l']*W*math.exp(V[i,8]),(q['cx']+V[i,6]/100)*W,(q['cy']+V[i,7]/100)*HT[p]))
        zz=np.array([c[0][2] for c in C])
        for i,p in enumerate(K): S_,k,w=Lz[p];_,R,fl,cx,cy=C[i];N_=full(S_,W,HT[p],fl,cx/W,cy/HT[p])@R;r.append(rob(np.degrees(np.arcsin(np.clip(N_[np.arange(len(k)),k],-1,1)))*w));v=V[i]/SG;v[2]=(zz[i]-zz.mean())/.12;r.append(v)
        EE=np.array([c[0] for c in C]);RR=np.array([c[1] for c in C]);fl=np.array([c[2] for c in C]);cx=np.array([c[3] for c in C]);cy=np.array([c[4] for c in C])
        for I,c0 in ((ia,1),(ib,4)): d=np.einsum('nij,nj->ni',RR[I],Y-EE[I]);w=np.maximum(d[:,2],.05);r.append(rob(np.clip(np.stack([cx[I]+fl[I]*d[:,0]/w-ob[:,c0],cy[I]+fl[I]*d[:,1]/w-ob[:,c0+1]],1).ravel(),-200,200)/1.3))
        r.append(EE.mean(0)*30);r.append([(np.linalg.norm(EE-EE.mean(0),axis=1).mean()-size)*50]);return np.concatenate(r)
    z=np.r_[np.zeros(n*NP),X.ravel()];rows=[];R_=0;zc=[i*NP+2 for i in range(n)]
    for i,p in enumerate(K): c=len(Lz[p][1]);rows.append((R_,R_+c,range(i*NP,i*NP+NP)));R_+=c;rows+=[(R_+j,R_+j+1,[i*NP+j] if j!=2 else zc) for j in range(NP)];R_+=NP
    for I in (ia,ib):
        for j in range(m): rows.append((R_,R_+2,[*range(I[j]*NP,I[j]*NP+NP),n*NP+3*j,n*NP+3*j+1,n*NP+3*j+2]));R_+=2
    rows.append((R_,R_+4,[i*NP+j for i in range(n) for j in range(3)]));R_+=4;M=lil_matrix((R_,len(z)),dtype=np.int8)
    for a,b,c in rows: M[a:b,list(c)]=1
    Mc=csc_matrix(M);GR=group_columns(Mc);lam=1e-2;f0=res(z);c0=f0@f0;t1=time.time()
    for it in range(60):
        J=csc_matrix(approx_derivative(res,z,method='2-point',f0=f0,sparsity=(Mc,GR)));H=(J.T@J).tocsc();g=J.T@f0;d=H.diagonal()+1e-8;ok=False
        for _ in range(8):
            y=z+splu(H+diags(lam*d,format='csc')).solve(-g);f=res(y);c=f@f
            if c<c0: ok=True;break
            lam*=5
        if not ok: break
        dn=(c0-c)/c0;z,f0,c0,lam=y,f,c,max(lam/5,1e-7)
        if dn<3e-4 or time.time()-t1>secs: break
    V=z[:n*NP].reshape(n,NP);Y=z[n*NP:].reshape(-1,3)
    for i,p in enumerate(K): q=A[p];q.update(h=(q['h']+V[i,3])%360,t=q['t']+V[i,4],r2=q['r2']+V[i,5],cx=q['cx']+V[i,6]/100,cy=q['cy']+V[i,7]/100,l=q['l']*math.exp(V[i,8]))
    E=E+V[:,:3];er=np.zeros(m)
    for i in range(n):
        q=A[K[i]]
        for I,c in ((ia,1),(ib,4)):
            k=I==i;d=(Y[k]-E[i])@Rm(q).T;w=np.maximum(d[:,2],.05);er[k]=np.maximum(er[k],np.hypot(q['cx']*W+q['l']*W*d[:,0]/w-ob[k,c],q['cy']*HT[K[i]]+q['l']*W*d[:,1]/w-ob[k,c+1]))
    print(it+1,'steps',round(time.time()-t0),'s; miss',np.percentile(er,[50,75,90]).round(2),'px of 1600');return Y,E,er
Y,E,er=run(X,ob,E,14);k=er<max(6,np.median(er)*3);print('kept',k.sum(),'of',len(k));Y,E,er=run(Y[k],ob[k],E,14);ob=ob[k];k=er<4;Y,E,er=run(Y[k],ob[k],E,14);ob=ob[k]
fl=np.percentile(Y[:,2],1.5);s=1/(np.median(E[:,2])-fl);E=E*s;Y=Y*s;h0=np.median(E[:,2]);E[:,2]-=h0-1;Y[:,2]-=h0-1
for i,p in enumerate(K): q=A[p];k=(ob[:,0]==i)|(ob[:,3]==i);print(p,'at',*E[i].round(3),'turn',round(q['h'],2),'tilt',round(q['t'],2),round(q['r2'],2),'mid',round(q['cx'],4),round(q['cy'],4),'lens',round(q['l'],4),'spots',int(k.sum()),'miss',round(float(np.median(er[k])),2) if k.any() else '-')
json.dump({'cams':[dict(p=p,f=0,w=W,ht=HT[p],x=round(float(E[i,0]),5),y=round(float(E[i,1]),5),z=round(float(E[i,2]),5),**{k:round(float(A[p][k]),5) for k in('h','t','r2','cx','cy','l')}) for i,p in enumerate(K)],'floors':[{'z':0}]},open(out,'w'));np.savez(out.replace('.json','.npz'),X=Y,ob=ob,er=er);print(round(time.time()-t0),'s')
