# Draws the house from anywhere, taking every pixel from the photos that saw that very spot
import sys,cv2,json
from path import *
@njit(cache=True,fastmath=True)
def bil(T,x,y,o):
    h,w=T.shape[0],T.shape[1];x=min(max(x-.5,0.),w-1.001);y=min(max(y-.5,0.),h-1.001);i=int(x);j=int(y);u=x-i;v=y-j
    for k in range(3): o[k]=(T[j,i,k]*(1-u)+T[j,i+1,k]*u)*(1-v)+(T[j+1,i,k]*(1-u)+T[j+1,i+1,k]*u)*v
@njit(cache=True,fastmath=True)
def mixup(P,N,E,fl,Ts,Ds,Es,Rs,fs,cx,cy,gain,role,base,sharp=3.):
    h,w=P.shape[0],P.shape[1];n=len(role);out=np.zeros((h,w,3),np.float32);cov=np.zeros((h,w),np.float32);o=np.zeros(3)
    for j in range(h):
        for i in range(w):
            p=P[j,i];ws=0.;c0=c1=c2=0.;a0=p[0]-E[0];a1=p[1]-E[1];a2=p[2]-E[2];al=math.sqrt(a0*a0+a1*a1+a2*a2)
            for k in range(n):
                if role[k]<=0: continue
                b0=p[0]-Es[k,0];b1=p[1]-Es[k,1];b2=p[2]-Es[k,2];R=Rs[k];z=R[2,0]*b0+R[2,1]*b1+R[2,2]*b2
                if z<.12: continue
                T=Ts[k];D=Ds[k];tw=T.shape[1];th=T.shape[0];x=cx[k]+fs[k]*(R[0,0]*b0+R[0,1]*b1)/z;y=cy[k]+fs[k]*(R[1,0]*b0+R[1,1]*b1+R[1,2]*b2)/z;e=min(min(x,tw-x),min(y,th-y))/tw
                if e<=0.002: continue
                dx=int(x*D.shape[1]/tw);dy=int(y*D.shape[0]/th);zd=D[min(dy,D.shape[0]-1),min(dx,D.shape[1]-1)]
                if z>zd*1.02+.12: continue
                bl=math.sqrt(b0*b0+b1*b1+b2*b2);cs=abs(N[j,i,0]*b0+N[j,i,1]*b1+N[j,i,2]*b2)/bl
                if cs<.05: continue
                an=(a0*b0+a1*b1+a2*b2)/(al*bl);an=max(0.,(an+.35)/1.35);res=min(1.,(fs[k]/bl)/(fl/al));f=min(1.,e/.05);q=(f*f*(3-2*f))*min(1.,(cs-.05)/.12)*(.02+an**6)*(.1+.9*res)*role[k];q=q**sharp;bil(T,x,y,o);c0+=q*o[0]*gain[k,0];c1+=q*o[1]*gain[k,1];c2+=q*o[2]*gain[k,2];ws+=q
            t=min(1.,ws/1e-9) if ws>1e-12 else 0.
            if ws>1e-12: out[j,i,0]=c0/ws*t+base[j,i,0]*(1-t);out[j,i,1]=c1/ws*t+base[j,i,1]*(1-t);out[j,i,2]=c2/ws*t+base[j,i,2]*(1-t);cov[j,i]=t
            else: out[j,i]=base[j,i]
    return out,cov
def cutdown(H,drop):
    # the house without its loose furniture
    k=[i for i in range(len(H.K)) if not(H.K[i]==BOX and H.M[i].get('i') in drop)];H.Q=H.Q[k];H.K=H.K[k];H.N=H.N[k];H.F=H.F[k];H.M=[H.M[i] for i in k];return H
def conf(key): G={};exec(open(f'conf-{key}.py').read(),G);return G
class Show:
    def __init__(s,key,tw=1600,dw=1600,photos='@REPO@/photos/@SITE@/'):
        s.key=key;s.H=House(key);s.drop=set(json.load(open(f'drop-{key}.json'))) if __import__('os').path.exists(f'drop-{key}.json') else set();s.H=cutdown(s.H,s.drop);s.T={};s.D={};s.tw=tw;s.dw=dw;s.dir=photos+key+'/'
    # What's there when no photo saw it: the house's own light and color, with its real floors, and trim along the walls
    def fill(s,f=None):
        s.conf=conf(s.key);f=f or f'atlas-{s.key}.npz';d=np.load(f);s.img=d['img'];s.A=d['A'];s.gain={p:g for p,g in zip(d['ps'],d['gain'])};s.det={k:(np.load(f'd-{s.key}-{k}.npy'),np.load(f'd-{s.key}-{k}-b.npy')) for k in s.conf['NAMES']};H=s.H;s.mat=np.array([s.conf['MAT'](H.H['floor'][H.M[i]['i']]) if H.K[i]==FLOOR else '' for i in range(len(H.K))]);return s
    def under(s,P,I,N):
        H=s.H;h,w=I.shape;b=np.zeros((h,w,3),np.float32);b[:]=(238,228,210);m=I>=0;i=I[m];p=P[m];U=H.Q[i,1]-H.Q[i,0];V=H.Q[i,3]-H.Q[i,0];d=p-H.Q[i,0];u=(d*U).sum(1)/(U*U).sum(1);v=(d*V).sum(1)/(V*V).sum(1);A=s.A[i];x=A[:,0]+np.clip(u,0,1)*A[:,2]-.5;y=A[:,1]+np.clip(v,0,1)*A[:,3]-.5
        c=cv2.remap(s.img,x.astype(np.float32).reshape(1,-1),y.astype(np.float32).reshape(1,-1),cv2.INTER_LINEAR)[0] if len(x)<32000 else np.vstack([cv2.remap(s.img,x[j:j+32000].astype(np.float32).reshape(1,-1),y[j:j+32000].astype(np.float32).reshape(1,-1),cv2.INTER_LINEAR)[0] for j in range(0,len(x),32000)])
        c=c.copy();K=H.K[i];z=p[:,2];hh=np.array([f['h'] for f in H.H['floors']])[H.F[i]];wl=K==WALL
        a=np.ones(len(i));a[wl]-=.10*np.exp(-z[wl]/.7)+.08*np.exp(-(hh[wl]-z[wl])/.9);L=np.linalg.norm(U,axis=1);e=np.minimum(u,1-u)*L;a[wl]-=.07*np.exp(-e[wl]/.8)*(L[wl]>1.5)
        t=wl&(z<.44)&(H.Q[i,0,2]<.05);c[t]=c[t]*.35+np.array([236,238,239])*.65*np.minimum(1,c[t].mean(1)/205)[:,None];a[t]=np.where(z[t]>.40,.80,np.where(z[t]<.03,.6,1))
        for k,(T,B) in s.det.items():
            q=s.mat[i]==k
            if q.any(): c[q]*=cv2.remap(T,(((p[q,0]-B[0])/B[2]%1)*T.shape[1]).astype(np.float32).reshape(-1,1),(((p[q,1]-B[1])/B[3]%1)*T.shape[0]).astype(np.float32).reshape(-1,1),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)[:,0] if q.sum()<32000 else np.vstack([cv2.remap(T,(((p[q,0][j:j+30000]-B[0])/B[2]%1)*T.shape[1]).astype(np.float32).reshape(-1,1),(((p[q,1][j:j+30000]-B[1])/B[3]%1)*T.shape[0]).astype(np.float32).reshape(-1,1),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)[:,0] for j in range(0,q.sum(),30000)])
        b[m]=c*a[:,None];return b
    def pic(s,p):
        if p not in s.T:
            c=s.H.cam(p).size(s.tw);s.T[p]=(cv2.resize(cv2.imread(s.dir+p+'.webp'),(c.w,c.ht),interpolation=cv2.INTER_AREA).astype(np.float32),c);s.D[p]=see(s.H,s.H.cam(p).size(s.dw))[0]
        return s.T[p]
    def frame(s,C,roles):
        Z,I=see(s.H,C);P=C.E+C.rays()*np.minimum(Z,400)[...,None];N=s.H.N[np.maximum(I,0)];base=s.under(P,I,N)
        L=[p for p in roles if roles[p]>0];Q=[s.pic(p) for p in L];from numba.typed import List
        return mixup(P,N,C.E,C.fl,List([q[0] for q in Q]),List([s.D[p] for p in L]),np.array([q[1].E for q in Q]),np.array([q[1].R for q in Q]),np.array([q[1].fl for q in Q]),np.array([q[1].cx for q in Q]),np.array([q[1].cy for q in Q]),np.array([s.gain[p] for p in L]),np.array([roles[p] for p in L],float),base)
tn=lambda p,q:(q-p+540)%360-180
sm=lambda x:(lambda t:t*t*(3-2*t))(min(1,max(0,x)))
def pose(H,A,B,X,t,w,h,glide):
    # where you are and which way you look, t of the way along
    k=sm(t);d=np.hypot(*np.diff(X,axis=0).T).sum();i=min(399,int(k*399));x,y=X[i]
    if glide: hd=A['h']+tn(A['h'],B['h'])*k
    else:
        ah=X[min(399,i+int(4.5/max(d,.1)*399))];go=math.degrees(math.atan2(ah[0]-x,-(ah[1]-y))) if math.hypot(ah[0]-x,ah[1]-y)>.4 else A['h']+tn(A['h'],B['h'])*k;hd=A['h']+tn(A['h'],go)*sm(k*d/4);hd=hd+tn(hd,B['h'])*sm(1-(1-k)*d/7)
    c=Cam(x,y,A['z']+(B['z']-A['z'])*k,math.radians(hd),0,.452,w,h,f=A['f']);f=min(w/1.0,h*16/9);c.fl=.47*w if w>h else .452*1.5*h;c.cy=h*(A['cy']+(B['cy']-A['cy'])*k);return c
if __name__=='__main__':
    S=Show(sys.argv[1]).fill();H=S.H;rows=[];n=int(sys.argv[4]) if len(sys.argv)>4 else 6
    for leg in sys.argv[2].split(','):
        a,b=leg.split('>');gl=b.endswith('~');b=b.rstrip('~');A,B=H.cams[a],H.cams[b];X=smooth(Ground(H,A['f']).route((A['x'],A['y']),(B['x'],B['y'])));ims=[]
        for i in range(n):
            t=i/(n-1);C=pose(H,A,B,X,t,480,270,gl);k=sm(t);R={p:.25 for p in H.cams if H.cams[p]['f']==A['f']};R[a]=.25+3*(1-k)**2;R[b]=.25+3*k**2;ims.append(S.frame(C,R)[0])
        rows.append(np.hstack(ims))
    cv2.imwrite(sys.argv[3],np.vstack(rows),[cv2.IMWRITE_JPEG_QUALITY,88])
