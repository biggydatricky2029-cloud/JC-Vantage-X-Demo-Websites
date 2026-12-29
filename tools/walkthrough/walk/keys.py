# keys.py key cams.json out.json [folder] : exact shared details between photos (corners, knobs, picture edges), found with the cameras' rough positions as a guide and kept only if they fit one rigid move
import sys,cv2,json,math,itertools,numpy as np,time
from concurrent.futures import ProcessPoolExecutor
from geo import *
key,src,out=sys.argv[1:4];D=sys.argv[4] if len(sys.argv)>4 else '@REPO@/photos/@SITE@/'+key+'/';W=1600
def feat(p):
    cv2.setNumThreads(1);H=House(key,path=src);c=H.cam(p).size(W);im=cv2.imread(D+p+'.webp');im=cv2.resize(im,(c.w,c.ht)) if im.shape[1]!=c.w else im;g=cv2.createCLAHE(2.,(8,8)).apply(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY));k,d=cv2.SIFT_create(9000,contrastThreshold=.012,edgeThreshold=14).detectAndCompute(g,None);d=np.sqrt(d/(d.sum(1,keepdims=True)+1e-6)).astype(np.float32);Z,_=see(H,H.cam(p).size(800));return p,np.array([q.pt for q in k],np.float32),np.array([(q.size,q.angle) for q in k],np.float32),d,Z.astype(np.float32),(c.E,c.R,c.fl,c.w,c.ht,c.cx,c.cy,c.f)
def pair(a):
    (pa,ka,sa,da,Za,ca),(pb,kb,sb,db,Zb,cb)=a;Ea,Ra,fa,wa,ha,xa,ya,_=ca;Eb,Rb,fb,wb,hb,xb,yb,_=cb
    # where each spot of A should be in B, and the line it must lie on
    z=Za[np.clip((ka[:,1]/2).astype(int),0,Za.shape[0]-1),np.clip((ka[:,0]/2).astype(int),0,Za.shape[1]-1)];r=np.stack([(ka[:,0]-xa)/fa,(ka[:,1]-ya)/fa,np.ones(len(ka))],1);X=Ea+(r*z[:,None])@Ra;d=(X-Eb)@Rb.T;ok=(z<60)&(d[:,2]>.5);u=xb+fb*d[:,0]/np.maximum(d[:,2],.1);v=yb+fb*d[:,1]/np.maximum(d[:,2],.1);ok&=(u>-150)&(u<wb+150)&(v>-150)&(v<hb+150);I=np.where(ok)[0]
    if len(I)<40: return pa,pb,[],0,None
    R=Rb@Ra.T;t=Rb@(Ea-Eb);T=np.array([[0,-t[2],t[1]],[t[2],0,-t[0]],[-t[1],t[0],0]]);F=np.linalg.inv(np.array([[fb,0,xb],[0,fb,yb],[0,0,1.]])).T@T@R@np.linalg.inv(np.array([[fa,0,xa],[0,fa,ya],[0,0,1.]]))
    hb1=np.c_[kb,np.ones(len(kb))];M=[]
    for i0 in range(0,len(I),600):
        i=I[i0:i0+600];l=np.c_[ka[i],np.ones(len(i))]@F.T;ep=np.abs(l@hb1.T)/np.maximum(np.hypot(l[:,0],l[:,1]),1e-9)[:,None];near=np.hypot(kb[None,:,0]-u[i][:,None],kb[None,:,1]-v[i][:,None]);S=da[i]@db.T;S=np.where((ep<28)&(near<260),S,-1.);j=S.argmax(1);s1=S[np.arange(len(i)),j];S2=S.copy();S2[np.hypot(kb[None,:,0]-kb[j][:,None,0],kb[None,:,1]-kb[j][:,None,1])<6]=-1;s2=S2.max(1);g=(s1>.80)&((1-s1)<.80*(1-np.maximum(s2,0)));M+=[(int(i[q]),int(j[q]),float(s1[q])) for q in np.where(g)[0]]
    if len(M)<8: return pa,pb,[],len(M),None
    best={}
    for i,j,s in M:
        if j not in best or best[j][1]<s: best[j]=(i,s)
    M=[(i,j,s) for j,(i,s) in best.items()];A=np.array([ka[i] for i,_,_ in M],float);B=np.array([kb[j] for _,j,_ in M],float);nA=np.c_[(A[:,0]-xa)/fa,(A[:,1]-ya)/fa];nB=np.c_[(B[:,0]-xb)/fb,(B[:,1]-yb)/fb]
    if len(M)<8: return pa,pb,[],len(M),None
    E,m=cv2.findEssentialMat(nA,nB,np.eye(3),method=cv2.USAC_MAGSAC,prob=.9999,threshold=2.2/fa)
    if E is None or E.shape!=(3,3): return pa,pb,[],len(M),None
    n,Rr,tt,m2=cv2.recoverPose(E,nA,nB,np.eye(3),mask=m.copy());m=(m.ravel()>0)&(m2.ravel()>0)
    q=Rr@R.T;ang=math.degrees(math.acos(np.clip((np.trace(q)-1)/2,-1,1)));w=[math.degrees(v) for v in (cv2.Rodrigues(Rr@Ra)[0].ravel()*0)]
    # what the turn between them says about B's heading, if A is right
    Rn=Rr@Ra;hd=math.degrees(math.atan2(Rn[2,0],-Rn[2,1]))%360;hb0=math.degrees(math.atan2(Rb[2,0],-Rb[2,1]))%360
    return pa,pb,[[round(float(v),2) for v in (*A[k],*B[k],M[k][2])] for k in np.where(m)[0]],len(M),(round(ang,2),round((hd-hb0+180)%360-180,2))
if __name__=='__main__':
    t=time.time();H=House(key,path=src)
    with ProcessPoolExecutor(4) as X:
        F={f[0]:f for f in X.map(feat,list(H.cams))};print('details',{p:len(f[1]) for p,f in F.items()},round(time.time()-t),'s',flush=True);L=[(F[a],F[b]) for a,b in itertools.combinations(H.cams,2) if H.cams[a]['f']==H.cams[b]['f'] and math.dist((H.cams[a]['x'],H.cams[a]['y']),(H.cams[b]['x'],H.cams[b]['y']))<34];O={}
        for pa,pb,M,n,g in X.map(pair,L,chunksize=2):
            if len(M)>=12 and len(M)>.25*n: O[f'{pa}-{pb}']=M;print(pa,pb,len(M),'of',n,'turn between them differs by',g)
    json.dump(O,open(out,'w'));print(len(O),'pairs',sum(map(len,O.values())),'spots',round(time.time()-t),'s')
