# Solves where every photo was taken, all at once: spots seen in two photos have to meet, and the walls, floors and ceilings have to sit on their real edges
import sys,json,cv2,time
from geo import *
from scipy.optimize import least_squares
from scipy.sparse import lil_matrix
key=sys.argv[1];H=House(key);PH=f'@REPO@/photos/@SITE@/{key}/';MM=json.load(open(sys.argv[2]));J=H.H;ROOMS=J['rooms'];T0=time.time()
LV=json.loads(sys.argv[3]) if len(sys.argv)>3 else {}
W=1200;K=list(H.cams);NC=8;SIG=np.array([.9,.9,.35,1.5,.12,.12,.2,.12]) # across, down, up, turn, tilt, roll, zoom %, horizon %
for p,z in LV.items(): H.cams[p]['z']=z
FL=float(np.median([H.cams[p]['l'] for p in K]))
for p in K: H.cams[p]['l']=FL
def cam(p,v,w=W):
    c=H.cams[p];k=w/c['w'];h=math.radians(c['h']+v[3]);t=math.radians(v[4]);r=math.radians(v[5]);b=Cam(c['x']+v[0],c['y']+v[1],c['z']+v[2],h,t,c['l']*(1+v[6]/100),c['w'],c['ht'],.5,c['cy']+v[7]/100,c['f']);cr,sr=math.cos(r),math.sin(r);b.R=np.array([[cr,sr,0],[-sr,cr,0],[0,0,1]])@b.R;return Cam.raw(b.E,b.R,b.fl*k,w,round(c['ht']*k),b.cx*k,b.cy*k,c['f'])
def room(x,y,f):
    b=None;a=1e9
    for k,r in ROOMS.items():
        s=(r[4]-r[2])*(r[5]-r[3])
        if r[1]==f and r[2]-.4<=x<=r[4]+.4 and r[3]-.4<=y<=r[5]+.4 and s<a: a=s;b=k
    return b
G={}
for p in K: c=cam(p,np.zeros(8));g=cv2.cvtColor(cv2.resize(cv2.imread(PH+p+'.webp'),(c.w,c.ht),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32);G[p]=cv2.GaussianBlur(g,(0,0),1.)
at=lambda g,u,v:cv2.remap(g,np.asarray(u,np.float32).reshape(-1,1),np.asarray(v,np.float32).reshape(-1,1),1)[:,0]
CEILS=sorted(ROOMS);ch={r:9.4 if ROOMS[r][1]==0 else 8.2 for r in CEILS}
def plan(p,c,win,ch):
    # edges of the plan, and where they really are in this photo
    g=G[p];Q=H.Q.copy();Z,I=see(H,c);O=[];f=c.f;top=J['floors'][f]['h'];seen=set()
    for i in np.where((H.F==f)&(H.K==WALL))[0]:
        a,b=H.Q[i,0],H.Q[i,1];n=H.N[i];L=np.linalg.norm(b-a)
        if n@(c.E-a)<=0: continue
        for e,o in((a,b),(b,a)):
            if L<.25 or any(min(math.hypot(e[0]-g[0],e[1]-g[1]),math.hypot(e[0]-g[2],e[1]-g[3]))<.45 for g in J['floors'][f]['g']): continue
            z=np.arange(max(a[2],.5)+.1,min(H.Q[i,3,2],top)-.5,.3)
            if len(z)<5: continue
            q=np.stack([np.full(len(z),e[0]),np.full(len(z),e[1]),z],1);s=c.px(q);inn=c.px(q+(o-e)/L*min(.12,L/3)*np.array([1,1,0]));ok=(s[:,2]>.6)&(s[:,0]>win+4)&(s[:,0]<c.w-win-4)&(s[:,1]>3)&(s[:,1]<c.ht-3)&(inn[:,0]>1)&(inn[:,0]<c.w-2)
            xi=np.where(ok,inn[:,0],0).astype(int);yi=np.clip(np.where(ok,inn[:,1],0),0,c.ht-1).astype(int);ok&=np.abs(Z[yi,xi]-inn[:,2])<.03*inn[:,2]+.08
            if ok.sum()<5: continue
            s=s[ok];q=q[ok];kk=(round(e[0],1),round(e[1],1),round(s[0,1]/80))
            if kk in seen: continue
            seen.add(kk);d=np.arange(-win,win+.1,.5);r=np.array([np.abs(np.clip(at(g,s[:,0]+t+1.5,s[:,1])-at(g,s[:,0]+t-1.5,s[:,1]),-40,40)).mean() for t in d]);r=r*(1-.45*(d/win)**2);k=int(r.argmax())
            if r[k]<5 or k in(0,len(d)-1): continue
            m=q.mean(0);O.append(('u',m,s[:,0].mean()+d[k],min(1,r[k]/14)*min(1,len(s)/14)))
        if L<.8: continue
        t=(np.arange(int(L/.5))+.5)*.5/L
        for kind,z0,zt in(('f',0,.35),('c',None,-.4)):
            if kind=='f' and a[2]>.05 or kind=='c' and abs(H.Q[i,3,2]-top)>.02: continue
            q=a+(b-a)*t[:,None];rm=room(*(q.mean(0)[:2]+n[:2]*.8),f)
            if kind=='c' and rm not in ch: continue
            zz=0. if kind=='f' else ch[rm];q[:,2]=zz;w=q.copy();w[:,2]=zz+zt;s=c.px(q);v=c.px(w);ok=(s[:,2]>.8)&(s[:,0]>3)&(s[:,0]<c.w-3)&(s[:,1]>win+4)&(s[:,1]<c.ht-win-4)&(v[:,1]>1)&(v[:,1]<c.ht-2);xi=np.where(ok,v[:,0],0).astype(int);yi=np.where(ok,v[:,1],0).astype(int);ok&=np.abs(Z[yi,xi]-v[:,2])<.04*v[:,2]+.12
            if ok.sum()<2: continue
            s=s[ok];q=q[ok];d=np.arange(-win,win+.1,.5)
            for j in range(0,len(s),6):
                S=s[j:j+6]
                if len(S)<2: continue
                r=np.array([np.clip(at(g,S[:,0],S[:,1]+e-2)-at(g,S[:,0],S[:,1]+e+2),-5 if kind=='f' else -30,60 if kind=='f' else 30) for e in d]);r=r.mean(1) if kind=='f' else np.abs(r.mean(1));r=r*(1-.45*(d/win)**2);k=int(r.argmax())
                if r[k]<(10 if kind=='f' else 5) or k in(0,len(d)-1): continue
                O.append((kind,q[j:j+6].mean(0),S[:,1].mean()+d[k],min(1,r[k]/(25 if kind=='f' else 12))*min(1,len(S)/5),rm))
    return O
def meet(V,gate):
    # spots two photos agree on, given where the cameras are now
    out=[]
    for q,M in MM.items():
        a,b=q.split('-')
        if a not in K or b not in K or not M: continue
        M=np.array(M);ca,cb=cam(a,V[a]),cam(b,V[b]);ka,kb=W/H.cams[a]['w'],W/H.cams[b]['w'];A=M[:,:2]*ka;B=M[:,2:4]*kb;da=np.stack([(A[:,0]-ca.cx)/ca.fl,(A[:,1]-ca.cy)/ca.fl,np.ones(len(A))],1)@ca.R;db=np.stack([(B[:,0]-cb.cx)/cb.fl,(B[:,1]-cb.cy)/cb.fl,np.ones(len(B))],1)@cb.R;da/=np.linalg.norm(da,axis=1)[:,None];db/=np.linalg.norm(db,axis=1)[:,None];w=cb.E-ca.E;c=(da*db).sum(1);D=1-c*c;s=((da@w)-c*(db@w))/np.maximum(D,1e-6);t=(c*(da@w)-(db@w))/np.maximum(D,1e-6);X=(ca.E+da*s[:,None]+cb.E+db*t[:,None])/2;pa,pb=ca.px(X),cb.px(X);e=np.maximum(np.hypot(pa[:,0]-A[:,0],pa[:,1]-A[:,1]),np.hypot(pb[:,0]-B[:,0],pb[:,1]-B[:,1]));ang=np.degrees(np.arccos(np.clip(c,-1,1)));f=H.cams[a]['f'];top=J['floors'][f]['h'];ok=(e<gate)&(ang>2.5)&(ang<178)&(s>.7)&(t>.7)&(s<45)&(t<45)&(X[:,2]>-.7)&(X[:,2]<top+1.2)&(X[:,0]>-1.5)&(X[:,1]>(-22 if f==0 and (a in('04','32')) else -1.5))
        for i in np.where(ok)[0]: out.append((a,b,A[i],B[i],X[i],M[i,4]))
    return out
def onwall(X,f):
    # the flat surface this spot seems to lie on, if any
    m=np.where((H.F==f)&np.isin(H.K,(WALL,FLOOR)))[0];d=np.abs(((X-H.Q[m,0])*H.N[m]).sum(1));U=H.Q[m,1]-H.Q[m,0];V=H.Q[m,3]-H.Q[m,0];r=X-H.Q[m,0];u=(r*U).sum(1)/(U*U).sum(1);v=(r*V).sum(1)/(V*V).sum(1);ok=(d<.5)&(u>-.02)&(u<1.02)&(v>-.02)&(v<1.05)
    if not ok.any(): return None
    j=np.where(ok)[0][d[ok].argmin()];return H.N[m[j]],float(H.N[m[j]]@H.Q[m[j],0])
V={p:np.zeros(NC) for p in K}
# spots on the floor (or at a known height) read by eye in two or more photos: name: [height, [photo, across %, down %]…]
import os
HAND=json.load(open(f'hand-{key}.json')) if os.path.exists(f'hand-{key}.json') else {};HN=[(n,h[0],h[1:]) for n,h in HAND.items() if h[0] is not None];HF=[(n,h[1:]) for n,h in HAND.items() if h[0] is None]
def free(L):
    # a spot at an unknown height: where the lines of sight come closest
    A=np.zeros((3,3));b=np.zeros(3)
    for p_,u,v in L: c=cam(p_,V[p_]);d=np.array([(u/100*c.w-c.cx)/c.fl,(v/100*c.ht-c.cy)/c.fl,1.])@c.R;d/=np.linalg.norm(d);M=np.eye(3)-np.outer(d,d);A+=M;b+=M@c.E
    return np.linalg.solve(A,b)
def first(n,z,L):
    o=[]
    for p_,u,v in L: c=cam(p_,V[p_]);d=np.array([(u/100*c.w-c.cx)/c.fl,(v/100*c.ht-c.cy)/c.fl,1.])@c.R;o.append((c.E+d*(z-c.E[2])/d[2])[:2])
    return np.mean(o,0)
for it,(win,gate) in enumerate(((16,40),(10,18),(7,9),(6,6))):
    obs=[];P={p:plan(p,cam(p,V[p]),win,ch) for p in K};N=meet(V,gate);cap={};keep=[]
    rng=np.random.default_rng(it);sc=[x[5]*(.6+.4*rng.random()) for x in N]
    for x in [N[i] for i in np.argsort(sc)[::-1]]:
        q=x[0]+x[1];cap[q]=cap.get(q,0)+1
        if cap[q]<=70: keep.append(x)
    N=keep;nc=len(K);nr=len(CEILS);base=nc*NC+nr;hb=base+3*len(N);hf=hb+2*len(HN);n=hf+3*len(HF);ix={p:i for i,p in enumerate(K)};rx={r:nc*NC+i for i,r in enumerate(CEILS)};walls=[onwall(x[4],H.cams[x[0]]['f']) for x in N]
    x0=np.concatenate([np.concatenate([V[p] for p in K]),[ch[r] for r in CEILS],np.array([x[4] for x in N]).ravel(),np.array([first(*h) for h in HN]).ravel(),np.array([free(h[1]) for h in HF]).ravel()])
    rows=[]
    def res(x):
        r=[];C={p:cam(p,x[ix[p]*NC:ix[p]*NC+NC]) for p in K}
        for p in K:
            c=C[p]
            if not P[p]: continue
            X=np.array([o[1] for o in P[p]]);kd=np.array([o[0] for o in P[p]]);X=X.copy();cm=kd=='c'
            if cm.any(): X[cm,2]=[x[rx[o[4]]] for o in P[p] if o[0]=='c']
            q=c.px(X);t=np.array([o[2] for o in P[p]]);w=np.array([o[3] for o in P[p]]);e=np.where(kd=='u',q[:,0],q[:,1])-t;r.append(e*w/np.where(kd=='c',2.6,np.where(kd=='f',.7,1.4)))
        if N:
            X=x[base:hb].reshape(-1,3);ea=np.zeros((len(N),4))
            for i,(a,b,A,B,_,s) in enumerate(N): pass
            for p in K:
                m=[i for i,n_ in enumerate(N) if n_[0]==p]
                if m: q=C[p].px(X[m]);A=np.array([N[i][2] for i in m]);ea[m,0]=q[:,0]-A[:,0];ea[m,1]=q[:,1]-A[:,1]
                m=[i for i,n_ in enumerate(N) if n_[1]==p]
                if m: q=C[p].px(X[m]);A=np.array([N[i][3] for i in m]);ea[m,2]=q[:,0]-A[:,0];ea[m,3]=q[:,1]-A[:,1]
            r.append((ea/3.5).ravel());r.append(np.array([0. if w is None else (w[0]@X[i]-w[1])/.12 for i,w in enumerate(walls)])*.5)
        for i,(nm,z,L) in enumerate(HN):
            for p_,u,v in L: c=C[p_];q=c.px(np.array([x[hb+2*i],x[hb+2*i+1],z]));r.append(np.array([(q[0]-u/100*c.w)/.6,(q[1]-v/100*c.ht)/.6]))
        for i,(nm,L) in enumerate(HF):
            for p_,u,v in L: c=C[p_];q=c.px(x[hf+3*i:hf+3*i+3]);r.append(np.array([(q[0]-u/100*c.w)/.6,(q[1]-v/100*c.ht)/.6]))
        r.append((x[:nc*NC].reshape(-1,NC)/SIG).ravel());r.append((x[nc*NC:base]-np.array([9.4 if ROOMS[q][1]==0 else 8.2 for q in CEILS]))/.6);return np.concatenate(r)
    m=len(res(x0));S=lil_matrix((m,n),dtype=np.int8);r=0
    for p in K:
        for o in P[p]:
            S[r,ix[p]*NC:ix[p]*NC+NC]=1
            if o[0]=='c': S[r,rx[o[4]]]=1
            r+=1
    for i,(a,b,*_) in enumerate(N): S[r+i*4:r+i*4+2,ix[a]*NC:ix[a]*NC+NC]=1;S[r+i*4+2:r+i*4+4,ix[b]*NC:ix[b]*NC+NC]=1;S[r+i*4:r+i*4+4,base+i*3:base+i*3+3]=1
    r+=4*len(N)
    if N:
        for i in range(len(N)): S[r+i,base+i*3:base+i*3+3]=1
        r+=len(N)
    for i,(nm,z,L) in enumerate(HN):
        for p_,u,v in L: S[r:r+2,ix[p_]*NC:ix[p_]*NC+NC]=1;S[r:r+2,hb+2*i:hb+2*i+2]=1;r+=2
    for i,(nm,L) in enumerate(HF):
        for p_,u,v in L: S[r:r+2,ix[p_]*NC:ix[p_]*NC+NC]=1;S[r:r+2,hf+3*i:hf+3*i+3]=1;r+=2
    for i in range(base): S[r+i,i]=1
    R=least_squares(res,x0,jac_sparsity=S,loss='soft_l1',f_scale=1.,max_nfev=22,x_scale='jac');x=R.x;V={p:x[ix[p]*NC:ix[p]*NC+NC].copy() for p in K};ch={q:float(x[rx[q]]) for q in CEILS}
    e=res(x);k=sum(len(P[p]) for p in K);print(f'round {it+1}: {k} edges, median miss {np.median(np.abs(e[:k]))*1.2:.1f} px; {len(N)} shared spots, median miss {np.median(np.abs(e[k:k+4*len(N)]))*3.5 if N else 0:.1f} px of {W}; {time.time()-T0:.0f}s',flush=True)
for p in K: print(p,'moved',np.round(V[p],2),'edges',len(P[p]),'spots',sum(1 for x in N if p in(x[0],x[1])))
for i,(nm,z,L) in enumerate(HN): print('  ',nm,'at',np.round(x[hb+2*i:hb+2*i+2],2),'misses',[(p_,*(round(float(a),1) for a in (cam(p_,V[p_]).px(np.array([x[hb+2*i],x[hb+2*i+1],z]))[:2]-np.array([u/100*W,v/100*cam(p_,V[p_]).ht])))) for p_,u,v in L])
for i,(nm,L) in enumerate(HF): X_=x[hf+3*i:hf+3*i+3];print('  ',nm,'at',np.round(X_,2),'misses',[(p_,*(round(float(a),1) for a in (cam(p_,V[p_]).px(X_)[:2]-np.array([u/100*W,v/100*cam(p_,V[p_]).ht])))) for p_,u,v in L])
print('ceilings',{q:round(v,2) for q,v in ch.items()})
out={p:{'x':H.cams[p]['x']+V[p][0],'y':H.cams[p]['y']+V[p][1],'z':H.cams[p]['z']+V[p][2],'h':(H.cams[p]['h']+V[p][3])%360,'t':V[p][4],'r':V[p][5],'l':H.cams[p]['l']*(1+V[p][6]/100),'cy':H.cams[p]['cy']+V[p][7]/100} for p in K};json.dump({'cams':{p:{k:round(float(v),4) for k,v in c.items()} for p,c in out.items()},'ceil':ch,'pts':[[*map(lambda v:round(float(v),3),x[base+i*3:base+i*3+3]),N[i][0],N[i][1]] for i in range(len(N))]},open(f'ba-{key}.json','w'))
