# How high the camera really stood, and how high each ceiling really is: slide the floor line and the ceiling line until they sit on the real edges
import sys,cv2
from geo import *
key=sys.argv[1];H=House(key);P=f'@REPO@/photos/@SITE@/{key}/';J=H.H;R=J['rooms'];res={};ceil={}
def room(x,y,f):
    b=None;a=1e9
    for k,r in R.items():
        if r[1]==f and r[2]-.4<=x<=r[4]+.4 and r[3]-.4<=y<=r[5]+.4 and (r[4]-r[2])*(r[5]-r[3])<a: a=(r[4]-r[2])*(r[5]-r[3]);b=k
    return b
for p in H.cams:
    c=H.cam(p).size(1200);g=cv2.cvtColor(cv2.resize(cv2.imread(P+p+'.webp'),(c.w,c.ht),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),1.1);Z,I=see(H,c);hh=J['floors'][c.f]['h'];F=[];C=[]
    for i in np.where((H.F==c.f)&(H.K==WALL))[0]:
        a,b=H.Q[i,0],H.Q[i,1];L=np.linalg.norm(b-a)
        if H.N[i]@(c.E-a)<=0 or L<.8: continue
        t=(np.arange(int(L/.2))+.5)*.2/L;q=a+(b-a)*t[:,None];n=H.N[i]
        for z0,O,zt in((0,F,.35),(H.Q[i,3,2],C,H.Q[i,3,2]-.5)):
            if z0==0 and a[2]>.05 or z0 and abs(z0-hh)>.02: continue
            w=q.copy();w[:,2]=zt;s=c.px(w);d=s[:,2];ok=(d>1)&(s[:,0]>6)&(s[:,0]<c.w-6)&(s[:,1]>2)&(s[:,1]<c.ht-2);xi=np.where(ok,s[:,0],0).astype(int);yi=np.where(ok,s[:,1],0).astype(int);ok&=np.abs(Z[yi,xi]-d)<.05*d+.15
            for k in np.where(ok)[0]: O.append((s[k,0],d[k],room(q[k,0]+n[0]*.8,q[k,1]+n[1]*.8,c.f)))
    def score(S,zs,down):
        # how strong the edge is when the line sits this far below (or above) the camera
        o=[]
        for z in zs:
            u=np.array([s[0] for s in S]);v=c.cy+(1 if down else -1)*c.fl*z/np.array([s[1] for s in S]);ok=(v>6)&(v<c.ht-6)
            if ok.sum()<8: o.append(-9);continue
            x=u[ok].astype(int);r=[cv2.remap(g,u[ok].astype(np.float32).reshape(-1,1),(v[ok]+e).astype(np.float32).reshape(-1,1),1)[:,0] for e in(-3.5,3.5)];d=(r[0]-r[1]) if down else np.abs(r[0]-r[1]);o.append(np.clip(d,-5,60 if down else 25).mean()*min(1,ok.mean()*1.3))
        return np.array(o)
    zs=np.arange(3.4,5.7,.02);o=''
    if len(F)>12: s=score(F,zs,True);k=int(s.argmax());z=zs[k];res[p]=(z,s[k],len(F));o+=f'camera {c.E[2]:.2f} -> {z:.2f} (strength {s[k]:.0f}, {len(F)} points)'
    else: z=c.E[2];o+=f'camera {z:.2f} kept ({len(F)} points)'
    for r in sorted({s[2] for s in C if s[2]}):
        S=[s for s in C if s[2]==r]
        if len(S)<14: continue
        hs=np.arange(3.,8.5,.02);s=score(S,hs,False);k=int(s.argmax());ceil.setdefault(r,[]).append((p,round(z+hs[k],2),round(float(s[k]),1),len(S)));o+=f' | {r} ceiling {hh-c.E[2]+z:.2f} -> {z+hs[k]:.2f} ({s[k]:.0f}, {len(S)})'
    print(p,H.cams[p]['r'],o)
print({k:v for k,v in ceil.items()})
