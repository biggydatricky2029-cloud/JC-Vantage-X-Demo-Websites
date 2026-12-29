# tie.py key marks.txt start.json out.json [spots.npz …] : the final word on cameras before flat.py. Corners read by eye, straight lines, and exact spots photos share, all at once.
import sys,json,math,os,time,cv2,numpy as np
from scipy.optimize._numdiff import approx_derivative,group_columns
from scipy.sparse import csc_matrix,lil_matrix,diags
from scipy.sparse.linalg import splu
from square import segs
from aim import full,R3
key,mf,st,out,*NZ=sys.argv[1:];t0=time.time();J=json.load(open(st));C0={c['p']:c for c in J['cams']};K=sorted(C0);kx={p:i for i,p in enumerate(K)};W=1600;D='@REPO@/photos/@SITE@/'+key+'/';IM={p:cv2.imread(D+p+'.webp') for p in K};HT={p:IM[p].shape[0] for p in K};L=[];MP=float(os.environ.get('MARK',2.5))
for l in open(mf):
    if l[0]=='#' or not l.strip(): continue
    n_,x,y,z,*o=l.split();o=[(q.split(':')[0],*map(float,q.split(':')[1].split(','))) for q in o];L.append((n_,x,y,z,[q for q in o if q[0] in kx]))
V=[]
for _,x,y,z,_ in L:
    for d,v in (('x',x),('y',y),('z',z)):
        if v!='0' and d+v not in V: V.append(d+v)
PV={v:0. for v in V};PV.update(J['plan']);PV.update({a.split('=')[0]:float(a.split('=')[1]) for a in os.environ.get('SET','').split(',') if a});iv={v:i for i,v in enumerate(V)};n=len(V);nk=len(K);NP=10
LN={}
for p in K:
    c=C0[p];S,ln=segs(IM[p]);S=np.array(S,float);R=R3(*np.radians([c['h'],c['t'],c['r2']]));N=full(S,W,HT[p],c['l']*W,c['cx'],c['cy'])@R;e=np.degrees(np.arcsin(np.clip(np.abs(N),0,1)));k=e.argmin(1);s=np.sort(e,1);ok=(s[:,0]<float(os.environ.get('LTOL',1.6)))&(s[:,1]>4);i=np.where(ok)[0];g=np.array([max(ln[i][k[i]==j].sum(),.4) for j in range(3)]);LN[p]=(S[i],k[i],np.sqrt(np.minimum(ln[i],.25)/.05)*np.sqrt(np.median(g)/g)[k[i]].clip(.4,2.)/.3/max(1,math.sqrt(len(i)/60)))
HD={}
if os.path.exists(os.environ.get('HAND','hand.txt')):
    for l in open(os.environ.get('HAND','hand.txt')):
        q=l.split()
        if len(q)==4 and q[0] in kx: HD.setdefault(q[0],[]).append(('xyz'.index(q[1]),*map(float,(q[2]+','+q[3]).split(','))))
for p,h in HD.items(): # edges picked by eye replace the automatic level ones; the uprights stay
    S,k,w=LN[p];i=k==2;LN[p]=(np.vstack([S[i],[g[1:] for g in h]]),np.r_[k[i],[g[0] for g in h]],np.r_[w[i],np.full(len(h),float(os.environ.get('HW',5)))])
SP=[]
CAP=int(os.environ.get('CAP',70));rg=np.random.default_rng(5);PR={}
for f in [f for f in NZ if f.endswith('.json')]:
    for q,M in json.load(open(f)).items():
        a,b=q.split('-');M=[m[:4] for m in M]
        if a>b: a,b,M=b,a,[[m[2],m[3],m[0],m[1]] for m in M]
        if a in kx and b in kx: PR.setdefault((a,b),[]).extend(M)
for (a,b),M in PR.items():
    M=np.unique(np.round(np.array(M),0),axis=0) if False else np.array(M);M=M[rg.permutation(len(M))]
    # spread over the photo: at most two spots to a 50-pixel square
    seen={};k=[]
    for i,m in enumerate(M):
        s=(int(m[0]//50),int(m[1]//50));seen[s]=seen.get(s,0)+1
        if seen[s]<=2: k.append(i)
    for m in M[k][:CAP]: SP.append((kx[a],*m[:2],kx[b],*m[2:4]))
for f in [f for f in NZ if f.endswith('.npz')]:
    q=np.load(f);ks=str(q['k']).split(',') if 'k' in q else sorted(json.load(open('angles.json')))
    for r in q['ob']: SP.append((kx[ks[int(r[0])]],r[1],r[2],kx[ks[int(r[3])]],r[4],r[5])) if ks[int(r[0])] in kx and ks[int(r[3])] in kx else None
SP=np.array(SP) if SP else np.zeros((0,6));rng=np.random.default_rng(2)
if len(SP)>1600: SP=SP[rng.permutation(len(SP))[:1600]]
def cams(v): return v[:,:3],np.stack([R3(*np.radians(v[i,3:6])) for i in range(nk)]),v[:,8]*W,v[:,6]*W,v[:,7]*np.array([HT[p] for p in K]),np.exp(v[:,9]) # the last one: how much taller the photo was stretched
c0=np.array([[C0[p].get(k,0.) for k in('x','y','z','h','t','r2','cx','cy','l','a')] for p in K]);SC=np.array([1,1,1,1,1,1,.01,.01,.01,.01]);SG=np.array([99,99,.5,99,1.5,1.,.004,.02,99,float(os.environ.get('ASP',.04))])
ia,ib=SP[:,0].astype(int),SP[:,3].astype(int);WIDE=float(os.environ.get('WIDE',.42));SGp=[SG*np.array([1,1,1,1,1,1,15. if C0[p]['l']>WIDE else 1,3. if C0[p]['l']>WIDE else 1,1,1]) for p in K] # a photo that was zoomed in afterwards may have been cropped off-center
def tri(v):
    E,R,f,cx,cy,as_=cams(v);u=np.einsum('nj,nji->ni',np.c_[(SP[:,1]-cx[ia])/f[ia],(SP[:,2]-cy[ia])/f[ia]/as_[ia],np.ones(len(SP))],R[ia]);w=np.einsum('nj,nji->ni',np.c_[(SP[:,4]-cx[ib])/f[ib],(SP[:,5]-cy[ib])/f[ib]/as_[ib],np.ones(len(SP))],R[ib]);u/=np.linalg.norm(u,axis=1,keepdims=True);w/=np.linalg.norm(w,axis=1,keepdims=True);b=E[ib]-E[ia];c=(u*w).sum(1);d=np.maximum(1-c*c,1e-5);s=np.clip(((u*b).sum(1)-c*(w*b).sum(1))/d,.5,45);t=np.clip((c*(u*b).sum(1)-(w*b).sum(1))/d,.5,45);return (E[ia]+u*s[:,None]+E[ib]+w*t[:,None])/2
OB=[(li,kx[p],u,v) for li,l in enumerate(L) for p,u,v in l[4]];OL=np.array([o[0] for o in OB]);OC=np.array([o[1] for o in OB]);OU=np.array([[o[2],o[3]] for o in OB],float);IX=np.array([[iv.get(d+v,-1) for d,v in zip('xyz',l[1:4])] for l in L]);rob=lambda r,f=1.5:np.sign(r)*f*np.sqrt(2*(np.sqrt(1+(r/f)**2)-1))
def proj(E,R,f,cx,cy,as_,I,X): d=np.einsum('nij,nj->ni',R[I],X-E[I]);w=np.maximum(d[:,2],.05);return np.stack([cx[I]+f[I]*d[:,0]/w,cy[I]+f[I]*as_[I]*d[:,1]/w],1)
def flatten(S,cy,a): S=S.copy();S[:,1]=cy+(S[:,1]-cy)/a;S[:,3]=cy+(S[:,3]-cy)/a;return S
def ties(z):
    g=lambda v:z[iv[v]];r=[]
    if 'zH8' in iv: r.append((g('zH8')-8)/.02)
    if 'xd1' in iv: k=[g('xxs')-g('yyS'),g('xd1')-g('ye1'),g('xd2')-g('ye2'),g('xxe')-g('yyA')];m=sum(k)/4;r+=[(q-m)/.15 for q in k]
    if 'yl2' in iv: r+=[(g('yl2')+g('yl3')-g('yl1')-g('yl4'))/.1,(g('zzh')-g('zz9'))/.4]
    if 'xxN' in iv: r+=[g('xxN'),g('yyN')]
    if 'yrd' in iv and 'ybS' in iv: r.append((g('yrd')-g('ybS')+.25)/.05) # a curtain rod hangs three inches off its wall
    for q in os.environ.get('FIXED','').split(','):
        if q: n_,v_=q.split('=');v_,s_=v_.split(':');r.append((g(n_)-float(v_))/float(s_))
    return r
def res(x):
    z=x[:n];v=c0+x[n:n+nk*NP].reshape(nk,NP)*SC;C=cams(v);r=[rob(np.clip((proj(*C,OC,np.r_[z,0.][IX][OL])-OU)/MP,-120,120).ravel())]
    for i,p in enumerate(K): S,k,w=LN[p];N=full(flatten(S,C[4][i],C[5][i]),W,HT[p],C[2][i],v[i,6],v[i,7])@C[1][i];r.append(rob(np.degrees(np.arcsin(np.clip(N[np.arange(len(k)),k],-1,1)))*w));q=(v[i]-[0,0,4.4,0,0,0,.5,.488,0,0])/SGp[i];r.append(q)
    if len(SP): X=x[n+nk*NP:].reshape(-1,3);r+=[rob(np.clip(proj(*C,ia,X)-SP[:,1:3],-150,150).ravel()/1.2),rob(np.clip(proj(*C,ib,X)-SP[:,4:6],-150,150).ravel()/1.2)]
    for q in os.environ.get('INSIDE','').split(','): # a camera stood inside the room: 16:y<ybS-0.3
        if q: p_,e_=q.split(':');ax_='xy'.index(e_[0]);m_=e_[2:].split('-');lim=z[iv[m_[0]]]-float(m_[1]);d_=v[kx[p_],ax_]-lim;r.append([max(0.,d_ if e_[1]=='<' else -d_)/.02])
    r.append(ties(z));return np.concatenate(r)
x=np.r_[[PV[v] for v in V],np.zeros(nk*NP)];x=np.r_[x,tri(c0).ravel()] if len(SP) else x
rows=[];R_=0
for li,ci,_,_ in OB: rows.append((R_,R_+2,[*[q for q in IX[li] if q>=0],*range(n+ci*NP,n+ci*NP+NP)]));R_+=2
for i,p in enumerate(K): m=len(LN[p][1]);rows.append((R_,R_+m,range(n+i*NP,n+i*NP+NP)));R_+=m;rows+=[(R_+j,R_+j+1,[n+i*NP+j]) for j in range(NP)];R_+=NP
for I in (ia,ib):
    for j in range(len(SP)): b=n+nk*NP+3*j;rows.append((R_,R_+2,[*range(n+I[j]*NP,n+I[j]*NP+NP),b,b+1,b+2]));R_+=2
for q in os.environ.get('INSIDE','').split(','):
    if q: p_,e_=q.split(':');rows.append((R_,R_+1,[n+kx[p_]*NP+'xy'.index(e_[0]),iv[e_[2:].split('-')[0]]]));R_+=1
m=len(ties(x[:n]));rows.append((R_,R_+m,range(n)));R_+=m;M=lil_matrix((R_,len(x)),dtype=np.int8)
for a,b,c in rows: M[a:b,list(c)]=1
Mc=csc_matrix(M);GR=group_columns(Mc);lam=1e-2;f0=res(x);cc=f0@f0
for it in range(80):
    Jc=csc_matrix(approx_derivative(res,x,method='2-point',f0=f0,sparsity=(Mc,GR)));H=(Jc.T@Jc).tocsc();g=Jc.T@f0;d=H.diagonal()+1e-8;ok=False
    for _ in range(9):
        y=x+splu(H+diags(lam*d,format='csc')).solve(-g);f=res(y);c=f@f
        if c<cc: ok=True;break
        lam*=5
    if not ok: break
    dn=(cc-c)/cc;x,f0,cc,lam=y,f,c,max(lam/5,1e-7)
    if dn<2e-4 or time.time()-t0>float(os.environ.get('SECS',44)): break
v=c0+x[n:n+nk*NP].reshape(nk,NP)*SC;z=x[:n];C=cams(v)
np.savez(out.replace('.json','.npz'),X=x[n+nk*NP:].reshape(-1,3),SP=SP);e=np.hypot(*(proj(*C,OC,np.r_[z,0.][IX][OL])-OU).T);print(it+1,'rounds',round(time.time()-t0),'s; corners miss',np.percentile(e,[50,75,90]).round(1),end='')
if len(SP): X=x[n+nk*NP:].reshape(-1,3);er=np.maximum(np.hypot(*(proj(*C,ia,X)-SP[:,1:3]).T),np.hypot(*(proj(*C,ib,X)-SP[:,4:6]).T));print('; spots miss',np.percentile(er,[50,75,90]).round(2),{f'{K[a]}-{K[b]}':(int(((ia==a)&(ib==b)).sum()),round(float(np.median(er[(ia==a)&(ib==b)])),1)) for a in range(nk) for b in range(nk) if ((ia==a)&(ib==b)).any()})
print({q:round(float(z[iv[q]]),2) for q in V})
for i,p in enumerate(K): S,k,w=LN[p];N=full(flatten(S,C[4][i],C[5][i]),W,HT[p],C[2][i],v[i,6],v[i,7])@C[1][i];a=np.degrees(np.arcsin(np.clip(np.abs(N[np.arange(len(k)),k]),0,1)));w_=sorted(((round(float(e[j]),1),L[OL[j]][0],np.round(proj(*C,OC[j:j+1],np.r_[z,0.][IX][OL[j:j+1]])[0]-OU[j]).astype(int).tolist()) for j in np.where(OC==i)[0]),reverse=True)[:4];print(p,'at',v[i,:3].round(2),'turn',v[i,3:6].round(2),'mid',v[i,6:8].round(4),'lens',round(v[i,8],4),'stretched',f'{math.exp(v[i,9])*100-100:+.1f}%','lines',round(float(np.median(a)),2),[int((k==j).sum()) for j in range(3)],'worst',w_)
json.dump({'cams':[dict(p=p,f=0,w=W,ht=HT[p],**{k:round(float(v[i,j]),5) for j,k in enumerate(('x','y','z','h','t','r2','cx','cy','l','a'))}) for i,p in enumerate(K)],'floors':[{'z':0}],'plan':{q:round(float(z[iv[q]]),3) for q in V}},open(out,'w'))
