# The light and color of every surface, at four dots a foot: averaged from the photos that saw it, and carried on smoothly where none did
import sys,cv2,time
from shade import *
from scipy.spatial import cKDTree
R=4
def charts(H,skip=(OUT,)):
    L=np.linalg.norm(H.Q[:,1]-H.Q[:,0],axis=1);M=np.linalg.norm(H.Q[:,3]-H.Q[:,0],axis=1);w=np.maximum(2,np.ceil(L*R)).astype(int);h=np.maximum(2,np.ceil(M*R)).astype(int);on=~np.isin(H.K,skip);o=np.argsort(-h*on);W=1024;x=y=r=0;A=np.zeros((len(L),4),int)
    for i in o:
        if not on[i]: continue
        if x+w[i]+2>W: x=0;y+=r;r=0
        A[i]=(x+1,y+1,w[i],h[i]);x+=w[i]+2;r=max(r,h[i]+2)
    return A,(W,y+r),on
UPF=[0,0]
def gather(S,A,on,mask=None,sub=4):
    # what each photo says about each dot
    H=S.H;pts=[];own=[]
    for i in np.where(on)[0]:
        x,y,w,h=A[i];u=(np.arange(w*sub)+.5)/(w*sub);v=(np.arange(h*sub)+.5)/(h*sub);U,V=np.meshgrid(u,v);p=H.Q[i,0]+U[...,None]*(H.Q[i,1]-H.Q[i,0])+V[...,None]*(H.Q[i,3]-H.Q[i,0]);pts.append(p.reshape(-1,3));own.append(np.stack([(x+(U*w).astype(int)).ravel(),(y+(V*h).astype(int)).ravel(),np.full(U.size,i)],1))
    P=np.vstack(pts);O=np.vstack(own);out={}
    for p in H.cams:
        T,c=S.pic(p);D=S.D[p];f=H.cams[p]['f'];m=np.where(H.F[O[:,2]]==f)[0];q=c.px(P[m]);z=q[:,2];ok=(z>.3)&(q[:,0]>8)&(q[:,1]>8)&(q[:,0]<c.w-8)&(q[:,1]<c.ht-8);m,q,z=m[ok],q[ok],z[ok];xi,yi=q[:,0].astype(int),q[:,1].astype(int);v=P[m]-c.E;l=np.linalg.norm(v,axis=1);sd=(H.N[O[m,2]]*v).sum(1)/l;cs=np.abs(sd);wl=H.K[O[m,2]]==WALL;ok=((sd<0)|np.isin(H.K[O[m,2]],(GLASS,DOOR)))&(np.abs(z-D[yi,xi])<.02*z+.1)&(cs>.08)&(~wl|((723*cs/l>11)&(P[m,2]-UPF[f]>.5)))
        if mask is not None: ok&=~mask(p)[yi,xi]
        m,xi,yi,l,cs=m[ok],xi[ok],yi[ok],l[ok],cs[ok];out[p]=(m,T[yi,xi],np.minimum(1,cs*3)/(1+(l/12)**2));np.maximum.at(S.dens,O[m,1]*S.wide+O[m,0],723*cs/l)
    return P,O,out
def build(S,mask=None,verbose=True):
    from shade import conf
    CH=conf(sys.argv[1]).get('TINT',.03)
    H=S.H;t=time.time();A,(W,Ht),on=charts(H);S.wide=W;S.dens=np.zeros(W*Ht);P,O,G=gather(S,A,on,mask);n=W*Ht;ps=list(G);I=O[:,1]*W+O[:,0];C=np.zeros((len(ps),n,3),np.float32);B=np.zeros((len(ps),n),np.float32)
    for k,p in enumerate(ps):
        m,c,w=G[p];ix=I[m];s=np.bincount(ix,w,n)
        for j in range(3): C[k,:,j]=np.bincount(ix,w*c[:,j],n)/np.maximum(s,1e-9)
        B[k]=s*(np.bincount(ix,minlength=n)>=4)
    # one brightness and tint per photo, so that where two photos show the same wall they agree
    X=np.zeros((len(ps),3));lg=np.log(np.maximum(C,4))
    for j in range(3):
        M=np.eye(len(ps))*250.;r=np.zeros(len(ps))
        for a in range(len(ps)):
            for b in range(a):
                q=(B[a]>0)&(B[b]>0)
                if q.sum()<25: continue
                d=lg[a,q,j]-lg[b,q,j];d=d[np.abs(d)<.5];w=min(400,len(d));
                if not w: continue
                u=np.median(d);M[a,a]+=w;M[b,b]+=w;M[a,b]-=w;M[b,a]-=w;r[a]-=w*u;r[b]+=w*u
        X[:,j]=np.linalg.solve(M,r)
    Y=X.mean(1,keepdims=True);X=np.clip(Y,-.12,.13)+np.clip(X-Y,-CH*.5,CH*.5)
    gain={p:np.exp(X[k]) for k,p in enumerate(ps)};C*=np.exp(X)[:,None,:]
    s=B.sum(0);col=(C*B[...,None]).sum(0)/np.maximum(s,1e-9)[:,None];known=s>0;use=np.zeros(n,bool);use[I]=True
    GM={};GW,GH=48,32;import os;TF=f'tones-{sys.argv[1]}.npz';TO=np.load(TF) if os.path.exists(TF) else None
    for k,p in enumerate(ps):
        m,c,w=G[p];T,cm=S.pic(p);ix=I[m];q=cm.px(P[m]);cx=np.clip((q[:,0]/cm.w*GW).astype(int),0,GW-1);cy=np.clip((q[:,1]/cm.ht*GH).astype(int),0,GH-1);r=np.log(np.maximum(col[ix],6))-np.log(np.maximum(c,6));ok=(np.abs(r).max(1)<.55)&(c.max(1)>40);cell=(cy*GW+cx)[ok];cn=np.bincount(cell,minlength=GW*GH);g=np.stack([np.bincount(cell,r[ok,j],GW*GH) for j in range(3)],1);L0=np.log(gain[p]);Ag=(g/np.maximum(cn,1)[:,None]).reshape(GH,GW,3).astype(np.float32);cn=cn.reshape(GH,GW).astype(np.float32);cn=np.minimum(cn,60);num=cv2.GaussianBlur(Ag*cn[...,None],(0,0),3.2);den=cv2.GaussianBlur(cn,(0,0),3.2)[...,None];Lg=(num+L0*1.5)/(den+1.5);Ym=Lg.mean(-1,keepdims=True);GM[p]=np.exp(np.clip(Ym,-.2,.18)+np.clip(Lg-Ym,-CH,CH))
        if TO is not None:
            for q_,d_,g_ in zip(TO['p'],TO['d'],TO['g']):
                if q_==p: cv_=cv2.GaussianBlur(g_,(0,0),.6)[...,None];GM[p]=np.exp(np.log(GM[p])*(1-cv_)+(d_+L0.mean())*cv_).astype(np.float32)
    S.gm=GM
    pos=np.zeros((n,3));cnt=np.bincount(I,minlength=n)
    for j in range(3): pos[:,j]=np.bincount(I,P[:,j],n)/np.maximum(cnt,1)
    nor=np.zeros((n,3));kin=np.full(n,-1);q=np.full(n,-1);q[I]=O[:,2];ok=q>=0;nor[ok]=H.N[q[ok]];kin[ok]=H.K[q[ok]];fl=np.zeros(n,int);fl[ok]=H.F[q[ok]]
    mat=np.zeros(n,int);mm={}
    for i in np.unique(q[ok]):
        if H.K[i]==FLOOR: mat[q==i]=mm.setdefault(H.H['floor'][H.M[i]['i']][5],len(mm)+1)
    # rough rooms, like an unfinished garage, keep their colors to themselves
    # and rooms painted differently don't borrow from each other either
    ZN=conf(sys.argv[1]).get('ZONES') or [conf(sys.argv[1]).get('ROUGH',())];rough=np.zeros(n,int)
    if any(ZN):
        for i in np.unique(q[ok]):
            c_=H.Q[i].mean(0)+H.N[i]*.6;R_=[r for r in H.H['floor'] if r[0]==H.F[i] and r[1]-.1<=c_[0]<=r[3]+.1 and r[2]-.1<=c_[1]<=r[4]+.1]
            for z_,RC in enumerate(ZN):
                if R_ and all(r[5] in RC for r in R_): rough[q==i]=z_+1
    # stair treads in their own wood where no photo saw them
    tread={}
    for i in np.unique(q[ok]):
        if H.K[i]==STEP and H.N[i][2]>.5: st=next((s_ for s_ in H.H.get('steps',[]) if s_['f']==H.F[i]),{});c_=st.get('c','#b5a894');tread[int(i)]=np.array([int(c_[j:j+2],16) for j in(5,3,1)],float)
    kin=np.where(np.isin(kin,(EDGE,STEP)),WALL,kin)
    for i,c_ in tread.items(): kin[q==i]=21
    # small things on a wall that were only seen from far off, or on a narrow end of one, aren't worth keeping: plain paint looks better up close
    for f in np.unique(fl):
        a=np.where(known&(kin==WALL)&(fl==f))[0]
        if len(a)<50: continue
        m_=np.median(col[a],0)
        for i in np.where(on&(H.K==WALL)&(H.F==f))[0]:
            x,y,w,h=A[i];tq=(np.arange(y,y+h)[:,None]*W+np.arange(x,x+w)).ravel();tq=tq[known[tq]]
            if not len(tq): continue
            dv=np.abs(col[tq]-np.median(col[tq],0)).max(1);odd=dv>30;far=(S.dens[tq]<24)|(np.hypot(*(H.Q[i,1]-H.Q[i,0])[:2])<1.)
            if odd.mean()<.35: known[tq[(odd|(dv>15)&(S.dens[tq]<24))&far]]=False
    bx=np.full(n,-1)
    for i in np.unique(q[ok]):
        if H.M[i].get('shade'): kin[q==i]=20
        if H.K[i]==BOX: bx[q==i]=H.M[i]['i']
    # carry on where no photo looked: nearest dots of the same kind, facing the same way if possible
    un=np.where(use&~known)[0]
    # only plain paint and bare floor are carried on: not pictures, screens, curtains or whatever stood in the way
    def common(i,tol):
        if len(i)<30: return i
        c=col[i];m=np.median(c,0)
        for _ in range(6): d=np.abs(c-m).max(1);g=d<max(tol,np.percentile(d,25));m=np.median(c[g],0)
        return i[np.abs(c-m).max(1)<tol]
    # a window carries on what the photos saw of it. One nobody saw shows the trees instead
    S.glass=set();S.plain=set();S.own=set()
    for i in np.where(on&(H.K==GLASS))[0]:
        tq=np.where(use&(q==i))[0];a=tq[known[tq]];b=tq[~known[tq]]
        if len(a)<.12*len(tq) or len(a)<8 or conf(sys.argv[1]).get('SEE'): continue # SEE: show the view outside instead
        S.glass.add(int(i))
        if len(b): d,ix=cKDTree(pos[a]).query(pos[b],k=min(16,len(a)));w=1/(d**2+.03)**1.6;w=w.reshape(len(b),-1);ix=np.asarray(ix).reshape(len(b),-1);col[b]=(col[a[ix]]*w[...,None]).sum(1)/w.sum(1)[:,None]
    # the underside of a shelf or a counter is only ever glimpsed at a slant, so it borrows from its front
    low_=use&(bx>=0)&(nor[:,2]<-.5);known[low_]=False;un=np.where(use&~known)[0]
    # built-ins carry on in their own color
    for b_ in np.unique(bx[bx>=0]):
        a=np.where(known&(bx==b_))[0];b=un[bx[un]==b_]
        if not len(b) and not H.H['box'][b_].get('own'): continue
        c_=H.H['box'][b_].get('c','#d9d4cc');own=np.array([int(c_[i:i+2],16) for i in(5,3,1)],float)
        q_=H.H['box'][b_]
        if q_.get('own'): col[np.where(bx==b_)[0]]=own;S.own.add(int(b_));continue # keeps its own color whatever stood on it in the photos
        if len(a)<6 or (min(q_['w'],q_['d'],q_['h'])<.6 and not q_.get('leaf') and not q_.get('s') and not q_.get('pic')): col[b if len(a)>=6 and min(q_['w'],q_['d'],q_['h'])>=.6 else np.where(bx==b_)[0]]=own;S.own.add(int(b_));continue
        # a counter's stone stays on top and the cabinet's wood stays on its sides
        for up_ in (True,False):
            bb=b[(nor[b][:,2]>.5)==up_];aa=a[(nor[a][:,2]>.5)==up_]
            if not len(bb): continue
            if len(aa)<6: col[bb]=own if not up_ or q_['h']+q_.get('z',0)>4.5 else np.median(col[a],0);continue
            aa=common(aa,46);X5=lambda i:np.hstack([pos[i],nor[i]*3.]);d,ix=cKDTree(X5(aa)).query(X5(bb),k=min(24,len(aa)));w=1/(d**2+.05)**1.4;w=w.reshape(len(bb),-1);ix=np.asarray(ix).reshape(len(bb),-1);g=(col[aa[ix]]*w[...,None]).sum(1)/w.sum(1)[:,None];m_=np.median(col[aa],0);far=np.clip(np.asarray(d).reshape(len(bb),-1)[:,0]/2,.25,.9)[:,None];col[bb]=g*(1-far)+m_*far
    # cabinets of one kind share one wood, and counters one stone, so nothing changes color halfway along
    WOOD={'lower','upper','island','panel','vanity','flat','flatup','plank','pine'};G_={}
    for b_,q_ in enumerate(H.H['box']):
        if q_.get('s') in WOOD: G_.setdefault(('w',q_['c']),[]).append((b_,0))
        # a bathroom's counter can be another stone than the kitchen's
        st_=('s',q_.get('t') or ('stone' if q_.get('s')!='vanity' else f"vanity{q_.get('f',0)}-{round(q_['x']/9)}-{round(q_['y']/9)}"))
        if q_.get('s') in WOOD|{'slab','stone'}: G_.setdefault(st_,[]).append((b_,1))
        if q_.get('s')=='slab': G_[st_].append((b_,0))
    for (k_,c_),L_ in G_.items():
        m_=np.zeros(n,bool)
        for b_,up_ in L_: m_|=(bx==b_)&((nor[:,2]>.5)==bool(up_))
        a=np.where(m_&known&(S.dens>16))[0];a=a if len(a)>40 else np.where(m_&known)[0]
        if len(a)<20: continue
        md=np.median(col[common(a,40)],0);col[m_]=md
    for b_,q_ in enumerate(H.H['box']):
        if q_.get('s') in ('fridge','fridge2','range','micro','dish','steel','guard','mirror','tile','stonetile','drape','sheer'):
            c_=q_.get('c','#8c8d8f');col[bx==b_]=np.array([int(c_[i:i+2],16) for i in(5,3,1)],float)
    # LIFT: a room only glimpsed from a brighter one comes out dark, so its paint is lightened
    for f_,x0_,x1_,y0_,y1_,z0_,z1_,g_ in conf(sys.argv[1]).get('LIFT',[]): col[known&(fl==f_)&(pos[:,0]>=x0_)&(pos[:,0]<=x1_)&(pos[:,1]>=y0_)&(pos[:,1]<=y1_)&(pos[:,2]>=z0_)&(pos[:,2]<=z1_)]*=g_
    for f_,x0_,x1_,y0_,y1_,z0_,z1_ in conf(sys.argv[1]).get('BLANK',[]):
        u_=np.array([v['z'] for v in H.H['floors']])[fl];m_=use&(fl==f_)&(kin==WALL)&(pos[:,0]>=x0_)&(pos[:,0]<=x1_)&(pos[:,1]>=y0_)&(pos[:,1]<=y1_)&(pos[:,2]>=z0_)&(pos[:,2]<=z1_);known[m_]=False
    # PAINT: what color a stretch of wall is where no photo looked, when its neighbors would lend it the wrong one
    for f_,x0_,x1_,y0_,y1_,z0_,z1_,c_ in conf(sys.argv[1]).get('PAINT',[]):
        m_=use&~known&(fl==f_)&(kin==WALL)&(pos[:,0]>=x0_)&(pos[:,0]<=x1_)&(pos[:,1]>=y0_)&(pos[:,1]<=y1_)&(pos[:,2]>=z0_)&(pos[:,2]<=z1_);col[m_]=np.array([int(c_[j:j+2],16) for j in(5,3,1)],float);known[m_]=True;S.set_=getattr(S,'set_',np.zeros(n,bool));S.set_[m_]=True
    un=np.where(use&~known)[0]
    # a mark on a wall that was only seen from far away would be a smudge up close, so the paint covers it
    for i in np.where(on&(H.K==WALL))[0]:
        tq=np.where(use&(q==i))[0];a=tq[known[tq]]
        if len(a)<30: continue
        g_=common(a,26);pt=np.median(col[g_],0)
        if len(g_)<.45*len(a): continue
        bad=a[(np.abs(col[a]-pt).max(1)>11)&(S.dens[a]<30)&~getattr(S,'set_',np.zeros(n,bool))[a]];known[bad]=False
    un=np.where(use&~known)[0]
    # a floor is never far from its own color: what looks otherwise is glare, or something else seen through a doorway
    for i in np.where(on&(H.K==FLOOR))[0]:
        c_=H.H['floor'][H.M[i]['i']][5];own=np.array([int(c_[j:j+2],16) for j in(5,3,1)],float);tq=np.where(use&(q==i))[0];a=tq[known[tq]]
        if len(a): df=col[a]-own;known[a[(np.abs(df).max(1)>88)|((np.ptp(own)>45)&(np.ptp(col[a],axis=1)<.25*np.ptp(own))&(np.abs(df).max(1)>48))]]=False
    un=np.where(use&~known)[0]
    # each door in its own paint
    for i in np.where(on&(H.K==DOOR))[0]:
        tq=np.where(use&(q==i))[0];a=tq[known[tq]];b=tq[~known[tq]]
        if not len(b): continue
        c_=H.H['doors'][H.M[i]['i']].get('c','#eeebe5');own=np.array([int(c_[j:j+2],16) for j in(5,3,1)],float)*.93
        if len(a)<.6*len(tq) or H.H['doors'][H.M[i]['i']].get('new'): col[tq]=own;S.plain.add(int(i));continue
        # a painted door gets its panels drawn sharp; one with glass in it keeps what the photos saw
        if own.sum()>500 and not H.H['doors'][H.M[i]['i']].get('glass'): col[tq]=np.median(col[a],0);S.plain.add(int(i));continue
        d,ix=cKDTree(pos[a]).query(pos[b],k=min(16,len(a)));w=1/(d**2+.05)**1.4;w=w.reshape(len(b),-1);ix=np.asarray(ix).reshape(len(b),-1);col[b]=(col[a[ix]]*w[...,None]).sum(1)/w.sum(1)[:,None]
    for i,c_ in tread.items():
        tq=np.where(use&(q==i))[0];a=tq[known[tq]];b=tq[~known[tq]];b0=np.median(col[a],0) if len(a)>=.3*len(tq) and len(a)>5 else c_
        if len(b): col[b]=b0
    for f in np.unique(fl):
        for k in np.unique(kin[ok]):
            if k in (BOX,GLASS,DOOR,21): continue
            for mt,rg in sorted({(int(a_),int(b_)) for a_,b_ in zip(mat[ok&(kin==k)],rough[ok&(kin==k)])}):
                a=np.where(known&(kin==k)&(fl==f)&(mat==mt)&(rough==rg))[0];b=un[(kin[un]==k)&(fl[un]==f)&(mat[un]==mt)&(rough[un]==rg)]
                if not len(b): continue
                if len(a)<20: a=np.where(known&(kin==k)&(mat==mt)&(rough==rg))[0]
                if len(a)<20 and k!=FLOOR: a=np.where(known&(kin==k)&(rough==rg))[0]
                tot_=int((ok&(kin==k)&(mat==mt)&(rough==rg)).sum())
                if (len(a)<20 or len(a)<.1*tot_) and k==FLOOR and mt: c_=next(c for c,v in mm.items() if v==mt);col[b]=np.array([int(c_[j:j+2],16) for j in(5,3,1)],float)*.95;continue # nobody photographed this floor, so it keeps its own color
                if len(a)<4: col[b]=(210,212,214);continue
                if k==20 or mt and next(c for c,v in mm.items() if v==mt)=='#77594a':
                    # the porch: its own boards and slats, not the wall beside them
                    m_=np.median(col[a],0);bad=a[np.abs(col[a]-m_).max(1)>(45 if k==20 else 75)];known[bad]=False;col[np.r_[b,bad]]=m_*(1. if k==20 else .92);continue
                if k in (WALL,CEIL): a=common(a,26)
                elif k==FLOOR:
                    # scraps of a floor glimpsed from far away, or under something dark, don't count
                    m_=np.median(col[a],0);bad=a[(np.abs(col[a]-m_).max(1)>55)&(S.dens[a]<22)]
                    if len(bad)<.4*len(a): known[bad]=False;b=np.r_[b,bad];a=a[known[a]]
                    a=common(a,40)
                X4=lambda i:np.hstack([pos[i],nor[i]*(5. if k==WALL else 0)]);tr=cKDTree(X4(a));d,ix=tr.query(X4(b),k=min(48,len(a)));w=1/(d**2+.08)**1.4;col[b]=(col[a[ix]]*w[...,None]).sum(1)/w.sum(1)[:,None]
                if k==FLOOR: col[b]=col[b]*.45+np.median(col[a],0)*.55
                if k in (WALL,CEIL): m_=np.median(col[a],0);L_=col[b].mean(1,keepdims=True);col[b]=col[b]*.35+L_*(m_/m_.mean())*.65
    for mt in mm.values():
        a=np.where(use&(kin==FLOOR)&(mat==mt))[0];g_=a[known[a]]
        if len(g_)>60: md_=np.median(col[common(g_,40)],0);col[a]=md_+(col[a]-md_)*np.where(col[a].mean(1)>md_.mean(),.3,.6)[:,None]
    img=np.zeros((n,3),np.float32);img[use]=col[use];img=img.reshape(Ht,W,3);kn=known.reshape(Ht,W)
    # smooth the carried-on parts within each surface, keeping what the photos said
    for i in np.where(on)[0]:
        x,y,w,h=A[i];s=img[y:y+h,x:x+w];k=kn[y:y+h,x:x+w]
        if k.all(): continue
        e=s.copy();dv=np.zeros(k.shape,bool)
        # a mirror's edge or a picture frame doesn't bleed into the paint beside it
        if H.K[i]==WALL and k.sum()>8:
            f_=s[~k];pt=np.median(f_ if len(f_)>8 else s[k],0);dv=k&(np.abs(s-pt).max(-1)>24);e[dv]=pt
        for _ in range(12): e=cv2.blur(e,(3,3),borderType=cv2.BORDER_REPLICATE);q_=k&~dv;e[q_]=s[q_];e[dv]=pt if dv.any() else 0
        e[k]=s[k]
        img[y:y+h,x:x+w]=e
    for i in np.where(on)[0]: x,y,w,h=A[i];img[y-1:y+h+1,x-1:x+w+1]=cv2.copyMakeBorder(img[y:y+h,x:x+w],1,1,1,1,cv2.BORDER_REPLICATE)
    if verbose: print('atlas',W,Ht,'known',round(known[use].mean()*100),'%',round(time.time()-t,1),'s; gains',{p:[round(float(v),2) for v in g] for p,g in gain.items()})
    return img,A,kn,gain
if __name__=='__main__':
    S=Show(sys.argv[1]);C=np.load(f'cover-{sys.argv[1]}.npz') if __import__('os').path.exists(f'cover-{sys.argv[1]}.npz') else None
    big={}
    def mask(p):
        if p not in big: c=S.pic(p)[1];big[p]=cv2.dilate(cv2.resize(C[p].astype(np.uint8),(c.w,c.ht),interpolation=cv2.INTER_NEAREST),np.ones((13,13),np.uint8))>0
        return big[p]
    img,A,kn,g=build(S,mask if C is not None else None);cv2.imwrite('atlas.png',np.clip(img,0,255).astype(np.uint8));np.savez(f'atlas-{sys.argv[1]}.npz',glass=np.array(sorted(S.glass),int),plain=np.array(sorted(S.plain),int),own=np.array(sorted(S.own),int),gm=np.array([S.gm[p] for p in S.H.cams]),img=img,A=A,kn=kn,gain=np.array([g[p] for p in S.H.cams]),ps=list(S.H.cams))
    v=np.clip(img,0,255).astype(np.uint8);v2=v.copy();v2[~kn]=(v2[~kn]*.6+np.array([80,0,80])).clip(0,255);cv2.imwrite('atlas.jpg',np.hstack([v,v2]))
