# Solves the cameras and the walls together. A listing's floor plan can be a foot out here and there, so walls may slide a little, staying straight and square, until every photo fits.
import sys,json,cv2,time,copy,os
from geo import *
from scipy.optimize import least_squares
from scipy.sparse import lil_matrix
from scipy.spatial import cKDTree
key,mf=sys.argv[1:3];src=sys.argv[3];PH=f'@REPO@/photos/@SITE@/{key}/';MM=json.load(open(mf));J0=json.load(open(src));T0=time.time();W=1200;NC=7;SIG=np.array([1.5,1.5,.4,2.,.12,.12,.05]);K=[c['p'] for c in J0['cams']];C0={c['p']:c for c in J0['cams']};FL=float(np.median([c['l'] for c in J0['cams']]))
SGS=np.array([np.r_[1.5,1.5,.4,np.clip(np.array(c['sure'][:3])*1.5,.12,.8),float(np.clip(c['sure'][3]*150,.15,1.2))] if 'sure' in c else SIG for c in J0['cams']])
HAND=json.load(open(f'hand-{key}.json')) if os.path.exists(f'hand-{key}.json') else {}
MARK=json.load(open(f'mark-{key}.json')) if os.path.exists(f'mark-{key}.json') else []
def cam(p,v,w=W):
    c=C0[p];k=w/c['w'];b=Cam(c['x']+v[0],c['y']+v[1],c['z']+v[2],math.radians(c['h']+v[3]),math.radians(c.get('t',0)+v[4]),FL,c['w'],c['ht'],c.get('cx',.5)+v[6]*.01,c['cy'],c['f']);r=math.radians(c.get('r2',0)+v[5]);b.R=np.array([[math.cos(r),math.sin(r),0],[-math.sin(r),math.cos(r),0],[0,0,1]])@b.R;return Cam.raw(b.E,b.R,b.fl*k,w,round(c['ht']*k),b.cx*k,b.cy*k,c['f'])
# corners of the walls, and which ones must move together
VX=[{} for _ in J0['floors']];VP=[];SEG=[]
def vid(f,x,y):
    k=(round(x,2),round(y,2))
    if k not in VX[f]: VX[f][k]=len(VP);VP.append((x,y,f))
    return VX[f][k]
for f,fl in enumerate(J0['floors']): SEG.append([(vid(f,w[0],w[1]),vid(f,w[2],w[3])) for w in fl['f']])
VP=np.array(VP);nv=len(VP);tie=[]
for f in range(len(SEG)):
    S=[(a,b) for a,b in SEG[f] if a!=b];mid=np.array([(VP[a,:2]+VP[b,:2])/2 for a,b in S]);d=np.array([VP[b,:2]-VP[a,:2] for a,b in S]);L=np.linalg.norm(d,axis=1);n=np.stack([d[:,1],-d[:,0]],1)/np.maximum(L,1e-6)[:,None]
    for i,(a,b) in enumerate(S): tie.append((a,b,n[i],.015));tie.append((a,b,d[i]/max(L[i],1e-6),.10+.06*L[i]))
    # the two faces of one wall
    for i in range(len(S)):
        j=np.where((L>.6)&(L[i]>.6)&((n@n[i])<-.98)&(np.abs((mid-mid[i])@n[i])<.75)&(np.abs((mid-mid[i])@(d[i]/max(L[i],1e-6)))<(L+L[i])/2))[0]
        for q in j:
            if q>i: tie.append((S[i][0],S[q][0],n[i],.05))
print(nv,'corners',len(tie),'ties')
def bent(D):
    # the whole house with its corners moved
    J=copy.deepcopy(J0);T=[cKDTree(VP[VP[:,2]==f][:,:2]) for f in range(len(J['floors']))];ID=[np.where(VP[:,2]==f)[0] for f in range(len(J['floors']))]
    def mv(f,x,y):
        k=(round(x,2),round(y,2))
        if k in VX[f]: q=D[VX[f][k]]
        else: d,i=T[f].query((x,y),k=min(6,len(ID[f])));w=1/(d**2+.02)**2;q=(D[ID[f][i]]*w[:,None]).sum(0)/w.sum()
        return round(float(x+q[0]),3),round(float(y+q[1]),3)
    for f,fl in enumerate(J['floors']):
        for w in fl['f']: w[0],w[1]=mv(f,w[0],w[1]);w[2],w[3]=mv(f,w[2],w[3])
        for g in fl['g']+fl.get('b',[]): g[0],g[1]=mv(f,g[0],g[1]);g[2],g[3]=mv(f,g[2],g[3])
        fl['c']=[v for i in range(0,len(fl['c']),2) for v in mv(f,fl['c'][i],fl['c'][i+1])]
    for r in J['floor']: r[1],r[2]=mv(r[0],r[1],r[2]);r[3],r[4]=mv(r[0],r[3],r[4])
    for b in J.get('box',[]):
        if b.get('y',0)<-1: continue
        a=mv(b['f'],b['x']-b['w']/2,b['y']-b['d']/2);c=mv(b['f'],b['x']+b['w']/2,b['y']+b['d']/2)
        if c[0]-a[0]>.05 and c[1]-a[1]>.05: b['x']=round((a[0]+c[0])/2,3);b['y']=round((a[1]+c[1])/2,3);b['w']=round(c[0]-a[0],3);b['d']=round(c[1]-a[1],3)
    for d in J.get('doors',[]): d['a']=list(mv(d['f'],*d['a']));d['b']=list(mv(d['f'],*d['b']))
    for r in J['rooms'].values(): r[2],r[3]=mv(r[1],r[2],r[3]);r[4],r[5]=mv(r[1],r[4],r[5])
    return J
G={}
for p in K: c=cam(p,np.zeros(NC));g=cv2.cvtColor(cv2.resize(cv2.imread(PH+p+'.webp'),(c.w,c.ht),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32);G[p]=cv2.GaussianBlur(g,(0,0),1.)
at=lambda g,u,v:cv2.remap(g,np.asarray(u,np.float32).reshape(-1,1),np.asarray(v,np.float32).reshape(-1,1),1)[:,0]
def room(J,x,y,f):
    b=None;a=1e9
    for k,r in J['rooms'].items():
        s=(r[4]-r[2])*(r[5]-r[3])
        if r[1]==f and r[2]-.4<=x<=r[4]+.4 and r[3]-.4<=y<=r[5]+.4 and s<a: a=s;b=k
    return b
def plan(H,J,p,c,win,ch):
    g=G[p];Z,I=see(H,c);O=[];f=c.f;top=J['floors'][f]['h'];seen=set();GL=J['floors'][f]['g']
    for i in np.where((H.F==f)&(H.K==WALL))[0]:
        a,b=H.Q[i,0],H.Q[i,1];n=H.N[i];L=np.linalg.norm(b-a)
        if n@(c.E-a)<=0: continue
        si=H.M[i]['i'];va,vb=SEG[f][si]
        for e,o,ve in((a,b,va),(b,a,vb)):
            if L<.25 or any(min(math.hypot(e[0]-g_[0],e[1]-g_[1]),math.hypot(e[0]-g_[2],e[1]-g_[3]))<.45 for g_ in GL): continue
            z=np.arange(max(a[2],.5)+.1,min(H.Q[i,3,2],top)-.5,.3)
            if len(z)<5: continue
            q=np.stack([np.full(len(z),e[0]),np.full(len(z),e[1]),z],1);s=c.px(q);inn=c.px(q+(o-e)/L*min(.12,L/3)*np.array([1,1,0]));ok=(s[:,2]>.6)&(s[:,0]>win+4)&(s[:,0]<c.w-win-4)&(s[:,1]>3)&(s[:,1]<c.ht-3)&(inn[:,0]>1)&(inn[:,0]<c.w-2);xi=np.where(ok,inn[:,0],0).astype(int);yi=np.clip(np.where(ok,inn[:,1],0),0,c.ht-1).astype(int);ok&=np.abs(Z[yi,xi]-inn[:,2])<.03*inn[:,2]+.08
            if ok.sum()<5: continue
            s=s[ok];q=q[ok];kk=(ve,round(s[0,1]/80))
            if kk in seen: continue
            seen.add(kk);d=np.arange(-win,win+.1,.5);r=np.array([np.abs(np.clip(at(g,s[:,0]+t+1.5,s[:,1])-at(g,s[:,0]+t-1.5,s[:,1]),-40,40)).mean() for t in d]);r=r*(1-.45*(d/win)**2);k=int(r.argmax())
            if r[k]<5 or k in(0,len(d)-1): continue
            O.append(('u',(ve,ve,0.),q.mean(0)[2],s[:,0].mean()+d[k],min(1,r[k]/14)*min(1,len(s)/14),None))
        if L<.8: continue
        t=(np.arange(int(L/.5))+.5)*.5/L
        for kind in 'fc':
            if kind=='f' and a[2]>.05 or kind=='c' and abs(H.Q[i,3,2]-top)>.02: continue
            q=a+(b-a)*t[:,None];rm=room(J,*(q.mean(0)[:2]+n[:2]*.8),f)
            if kind=='c' and rm not in ch: continue
            zz=0. if kind=='f' else ch[rm];q[:,2]=zz;w=q.copy();w[:,2]=zz+(.35 if kind=='f' else -.4);s=c.px(q);v=c.px(w);ok=(s[:,2]>.8)&(s[:,0]>3)&(s[:,0]<c.w-3)&(s[:,1]>win+4)&(s[:,1]<c.ht-win-4)&(v[:,1]>1)&(v[:,1]<c.ht-2);xi=np.where(ok,v[:,0],0).astype(int);yi=np.where(ok,v[:,1],0).astype(int);ok&=np.abs(Z[yi,xi]-v[:,2])<.04*v[:,2]+.12
            if ok.sum()<2: continue
            s=s[ok];tt=t[ok];d=np.arange(-win,win+.1,.5)
            for j in range(0,len(s),6):
                S=s[j:j+6]
                if len(S)<2: continue
                r=np.array([np.clip(at(g,S[:,0],S[:,1]+e-2)-at(g,S[:,0],S[:,1]+e+2),-5 if kind=='f' else -30,60 if kind=='f' else 30) for e in d]);r=r.mean(1) if kind=='f' else np.abs(r.mean(1));r=r*(1-.45*(d/win)**2);k=int(r.argmax())
                if r[k]<(10 if kind=='f' else 5) or k in(0,len(d)-1): continue
                O.append((kind,(va,vb,float(tt[j:j+6].mean())),zz,S[:,1].mean()+d[k],min(1,r[k]/(25 if kind=='f' else 12))*min(1,len(S)/5),rm))
    return O
def meet(V,gate,top):
    out=[]
    for q,M in MM.items():
        a,b=q.split('-')
        if not M: continue
        M=np.array(M);ca,cb=cam(a,V[a]),cam(b,V[b]);A=M[:,:2]*W/C0[a]['w'];B=M[:,2:4]*W/C0[b]['w'];da=np.stack([(A[:,0]-ca.cx)/ca.fl,(A[:,1]-ca.cy)/ca.fl,np.ones(len(A))],1)@ca.R;db=np.stack([(B[:,0]-cb.cx)/cb.fl,(B[:,1]-cb.cy)/cb.fl,np.ones(len(B))],1)@cb.R;da/=np.linalg.norm(da,axis=1)[:,None];db/=np.linalg.norm(db,axis=1)[:,None];w=cb.E-ca.E;c=(da*db).sum(1);D=np.maximum(1-c*c,1e-6);s=((da@w)-c*(db@w))/D;t=(c*(da@w)-(db@w))/D;X=(ca.E+da*s[:,None]+cb.E+db*t[:,None])/2;pa,pb=ca.px(X),cb.px(X);e=np.maximum(np.hypot(*(pa[:,:2]-A).T),np.hypot(*(pb[:,:2]-B).T));ang=np.degrees(np.arccos(np.clip(c,-1,1)));f=C0[a]['f'];ok=(e<gate)&(ang>2.5)&(ang<178)&(s>.7)&(t>.7)&(s<45)&(t<45)&(X[:,2]>-.7)&(X[:,2]<top[f]+1.2)
        for i in np.where(ok)[0]: out.append((a,b,A[i],B[i],X[i],M[i,4]))
    return out
def onwall(H,X,f,tol=.6):
    m=np.where((H.F==f)&(H.K==WALL))[0];d=np.abs(((X-H.Q[m,0])*H.N[m]).sum(1));U=H.Q[m,1]-H.Q[m,0];Y=H.Q[m,3]-H.Q[m,0];r=X-H.Q[m,0];u=(r*U).sum(1)/(U*U).sum(1);v=(r*Y).sum(1)/(Y*Y).sum(1);ok=(d<tol)&(u>-.02)&(u<1.02)&(v>-.02)&(v<1.05)
    if not ok.any(): return None
    j=np.where(ok)[0][d[ok].argmin()];i=m[j];return (*SEG[f][H.M[i]['i']],float(np.clip(u[j],0,1)),H.N[i])
V={p:np.zeros(NC) for p in K};D=np.zeros((nv,2));CE=[r for r in J0['rooms']];ch={r:(J0.get('ceil') or {}).get(r,9.4 if J0['rooms'][r][1]==0 else 8.2) for r in CE};ch0=dict(ch);HK=list(HAND.items());ix={p:i for i,p in enumerate(K)};rx={r:len(K)*NC+i for i,r in enumerate(CE)};b1=len(K)*NC+len(CE);b2=b1+2*nv
def ray(p,u,v): c=cam(p,V[p]);d=np.array([(u/100*c.w-c.cx)/c.fl,(v/100*c.ht-c.cy)/c.fl,1.])@c.R;return c.E,d/np.linalg.norm(d)
def start(h):
    if h[0] is not None: return np.mean([(lambda E,d:E+d*(h[0]-E[2])/d[2])(*ray(*q)) for q in h[1:]],0)
    A=np.zeros((3,3));b=np.zeros(3)
    for q in h[1:]: E,d=ray(*q);M=np.eye(3)-np.outer(d,d);A+=M;b+=M@E
    return np.linalg.solve(A+1e-6*np.eye(3),b)
for p in {m[3] for m in MARK}:
    M=[m for m in MARK if m[3]==p]
    if len(M)<3: continue
    def g(v): c=cam(p,np.r_[v,0,0,0]);return np.concatenate([[(lambda q:(q[0]-m[4]/100*c.w)/3 if m[4] is not None else 0.)(c.px(np.array(m[:3]))),(lambda q:(q[1]-m[5]/100*c.ht)/3 if m[5] is not None else 0.)(c.px(np.array(m[:3])))] for m in M]+[v/np.array([3,3,.4,4])])
    R_=least_squares(g,np.zeros(4));V[p][:4]=R_.x;print('marks move',p,np.round(R_.x,2),'left over',np.round(R_.fun[:-4]*3,1))
tie_a=np.array([t[0] for t in tie]);tie_b=np.array([t[1] for t in tie]);tie_n=np.array([t[2] for t in tie]);tie_s=np.array([t[3] for t in tie])
for it,(win,gate) in enumerate(eval(os.environ.get('WIN','((16,40),(12,20),(8,10),(6,7),(5,6))'))):
    J=bent(D);json.dump(J,open(f'@WORK@/_b.json','w'));H=House(key,path='@WORK@/_b.json');P={p:plan(H,J,p,cam(p,V[p]),win,ch) for p in K};N=meet(V,gate,[f['h'] for f in J['floors']]);cap={};keep=[];rng=np.random.default_rng(it);sc=[x[5]*(.6+.4*rng.random()) for x in N]
    for x in [N[i] for i in np.argsort(sc)[::-1]]:
        q=x[0]+x[1];cap[q]=cap.get(q,0)+1
        if cap[q]<=70: keep.append(x)
    N=keep;NW=np.array([1. if x[5]>=1.5 else 3. for x in N]);b3=b2+3*len(N);n=b3+3*len(HK);WL=[onwall(H,x[4],C0[x[0]]['f']) for x in N];x0=np.concatenate([np.concatenate([V[p] for p in K]),[ch[r] for r in CE],D.ravel(),np.array([x[4] for x in N]).ravel(),np.array([start(h) for _,h in HK]).ravel()])
    pr={p:dict(k=np.array([o[0] for o in P[p]]),a=np.array([o[1][0] for o in P[p]],int),b=np.array([o[1][1] for o in P[p]],int),t=np.array([o[1][2] for o in P[p]]),z=np.array([o[2] for o in P[p]]),y=np.array([o[3] for o in P[p]]),w=np.array([o[4] for o in P[p]]),c=np.array([rx[o[5]] if o[0]=='c' else -1 for o in P[p]],int)) for p in K};ia={p:([i for i,x in enumerate(N) if x[0]==p],[i for i,x in enumerate(N) if x[1]==p]) for p in K};An=np.array([x[2] for x in N]);Bn=np.array([x[3] for x in N]);wi=[i for i,w in enumerate(WL) if w is not None];wa=np.array([WL[i][0] for i in wi],int);wb=np.array([WL[i][1] for i in wi],int);wt=np.array([WL[i][2] for i in wi]);wn=np.array([WL[i][3][:2] for i in wi]);wn3=np.array([WL[i][3] for i in wi])
    def res(x):
        r=[];C={p:cam(p,x[ix[p]*NC:ix[p]*NC+NC]) for p in K};d=x[b1:b2].reshape(-1,2);Q=VP[:,:2]+d
        for p in K:
            o=pr[p]
            if not len(o['k']): continue
            X=np.zeros((len(o['k']),3));X[:,:2]=Q[o['a']]*(1-o['t'])[:,None]+Q[o['b']]*o['t'][:,None];X[:,2]=np.where(o['k']=='c',x[np.maximum(o['c'],0)],o['z']);q=C[p].px(X);e=np.where(o['k']=='u',q[:,0],q[:,1])-o['y'];r.append(e*o['w']/np.where(o['k']=='c',2.6,np.where(o['k']=='f',.7,1.4)))
        X=x[b2:b3].reshape(-1,3);ea=np.zeros((len(N),4))
        for p in K:
            a,b=ia[p]
            if a: q=C[p].px(X[a]);ea[a,:2]=q[:,:2]-An[a]
            if b: q=C[p].px(X[b]);ea[b,2:]=q[:,:2]-Bn[b]
        r.append((ea/NW[:,None]).ravel());q=Q[wa]*(1-wt)[:,None]+Q[wb]*wt[:,None];r.append(((X[wi][:,:2]-q)*wn).sum(1)/.15*.6)
        for i,(nm,h) in enumerate(HK):
            Y=x[b3+3*i:b3+3*i+3];r.append(np.array([(Y[2]-h[0])/.02 if h[0] is not None else 0.]))
            for p,u,v in h[1:]: c=C[p];q=c.px(Y);r.append(np.array([(q[0]-u/100*c.w)/.8,(q[1]-v/100*c.ht)/.8]))
        for X_,Y_,Z_,p,u,v in MARK: c=C[p];q=c.px(np.array([X_,Y_,Z_]));r.append(np.array([(q[0]-u/100*c.w)/1.5 if u is not None else 0.,(q[1]-v/100*c.ht)/1.5 if v is not None else 0.]))
        r.append((x[:len(K)*NC].reshape(-1,NC)/(SGS*np.where((np.arange(NC)>2)&(SGS[:,3:4]<1),.08 if it<4 else .3,1.))).ravel());r.append((x[len(K)*NC:b1]-np.array([ch0[q] for q in CE]))/.35);r.append((d/.7).ravel());r.append(((d[tie_a]-d[tie_b])*tie_n).sum(1)/tie_s);return np.concatenate(r)
    S=lil_matrix((len(res(x0)),n),dtype=np.int8);r=0
    for p in K:
        for o in P[p]:
            S[r,ix[p]*NC:ix[p]*NC+NC]=1;S[r,b1+2*o[1][0]:b1+2*o[1][0]+2]=1;S[r,b1+2*o[1][1]:b1+2*o[1][1]+2]=1
            if o[0]=='c': S[r,rx[o[5]]]=1
            r+=1
    for i,(a,b,*_) in enumerate(N): S[r+i*4:r+i*4+2,ix[a]*NC:ix[a]*NC+NC]=1;S[r+i*4+2:r+i*4+4,ix[b]*NC:ix[b]*NC+NC]=1;S[r+i*4:r+i*4+4,b2+i*3:b2+i*3+3]=1
    r+=4*len(N)
    for k,i in enumerate(wi): S[r,b2+3*i:b2+3*i+3]=1;S[r,b1+2*wa[k]:b1+2*wa[k]+2]=1;S[r,b1+2*wb[k]:b1+2*wb[k]+2]=1;r+=1
    for i,(nm,h) in enumerate(HK):
        S[r,b3+3*i+2]=1;r+=1
        for p,u,v in h[1:]: S[r:r+2,ix[p]*NC:ix[p]*NC+NC]=1;S[r:r+2,b3+3*i:b3+3*i+3]=1;r+=2
    for X_,Y_,Z_,p,u,v in MARK: S[r:r+2,ix[p]*NC:ix[p]*NC+NC]=1;r+=2
    for i in range(b2): S[r+i,i]=1
    r+=b2
    for k in range(len(tie)): S[r,b1+2*tie_a[k]:b1+2*tie_a[k]+2]=1;S[r,b1+2*tie_b[k]:b1+2*tie_b[k]+2]=1;r+=1
    R=least_squares(res,x0,jac_sparsity=S,loss='soft_l1',max_nfev=16,x_scale='jac');x=R.x;V={p:x[ix[p]*NC:ix[p]*NC+NC].copy() for p in K};ch={q:float(x[rx[q]]) for q in CE};D=np.clip(x[b1:b2].reshape(-1,2).copy(),-1.2,1.2);e=res(x);k=sum(len(P[p]) for p in K);print(f'round {it+1}: {k} edges, median miss {np.median(np.abs(e[:k]))*1.2:.1f} px; {len(N)} shared spots, {int((NW<2).sum())} of them exact, median miss {np.median(np.abs(e[k:k+4*len(N)]).reshape(-1,4)*NW[:,None]):.1f} px; walls moved up to {np.abs(D).max():.2f} ft; {time.time()-T0:.0f}s',flush=True)
for p in K: print(p,'moved',np.round(V[p],2),'edges',len(P[p]),'spots',sum(1 for y in N if p in y[:2]))
for i,(nm,h) in enumerate(HK): Y=x[b3+3*i:b3+3*i+3];print('  ',nm,np.round(Y,2),[(p,*(round(float(a),1) for a in cam(p,V[p]).px(Y)[:2]-np.array([u/100*W,v/100*cam(p,V[p]).ht]))) for p,u,v in h[1:]])
J=bent(D)
for c in J['cams']: v=V[c['p']];c.update(x=round(c['x']+float(v[0]),3),y=round(c['y']+float(v[1]),3),z=round(c['z']+float(v[2]),3),h=round((c['h']+float(v[3]))%360,3),t=round(c.get('t',0)+float(v[4]),3),r2=round(c.get('r2',0)+float(v[5]),3),l=round(FL,5));c['cx']=round(c.get('cx',.5)+float(v[6])*.01,5)
J['ceil']={k:round(v,2) for k,v in ch.items()};json.dump(J,open(sys.argv[4],'w'),separators=(',',':'));print('ceilings',J['ceil'])
big=np.argsort(-np.abs(D).max(1))[:14];print('biggest wall moves',[(round(VP[i,0],1),round(VP[i,1],1),int(VP[i,2]),*np.round(D[i],2)) for i in big])
