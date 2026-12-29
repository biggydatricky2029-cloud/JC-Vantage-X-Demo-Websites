# The house as flat pieces, and a fast painter that says what every pixel of a photo is looking at.
import json, math, numpy as np
from numba import njit
HOMES='@REPO@/custom/@SITE@/homes/'
WALL,FLOOR,CEIL,EDGE,GLASS,STEP,DOOR,BOX,OUT=range(9)
def corners(W,reach=.45):
    # two walls that meet at a corner are drawn right up to each other
    P=np.array([[*w[:2],*w[2:4]] for w in W],float).reshape(-1,2,2);z=np.array([w[4:6] for w in W],float);D=P[:,1]-P[:,0];D/=np.maximum(np.hypot(*D.T),1e-9)[:,None];O=P.copy()
    for i in range(len(W)):
        for e in (0,1):
            d=np.hypot(P[:,:,0]-P[i,e,0],P[:,:,1]-P[i,e,1]);sn=D[i,0]*D[:,1]-D[i,1]*D[:,0];ok=(np.abs(sn)>.3)&(np.minimum(z[:,1],z[i,1])-np.maximum(z[:,0],z[i,0])>.4);ok[i]=False;d=np.where(ok[:,None],d,9.)
            j,g=np.unravel_index(np.argmin(d),d.shape)
            if d[j,g]<.004 or d[j,g]>reach: continue
            v=P[j,g]-P[i,e];t=(v[0]*D[j,1]-v[1]*D[j,0])/sn[j];X=P[i,e]+D[i]*t
            if abs(t)<reach and np.hypot(*(X-P[j,g]))<reach: O[i,e]=X
    return [[*O[i,0],*O[i,1],*w[4:]] for i,w in enumerate(W)]
class House:
    def __init__(s,key,boxes=True,path=None):
        H=s.H=json.load(open(path or (key+'.json' if __import__('os').path.exists(key+'.json') else HOMES+key+'.json')));Q=[];K=[];N=[];F=[];M=[]
        def quad(p,k,f,m=None):
            p=np.array(p,float);n=np.cross(p[1]-p[0],p[3]-p[0]);L=np.linalg.norm(n)
            if L<1e-6: return
            Q.append(p);K.append(k);N.append(n/L);F.append(f);M.append(m or {})
        def wall(x1,y1,x2,y2,z0,z1,k,f,m=None):
            if math.hypot(x2-x1,y2-y1)>.01 and z1-z0>.01: quad([[x1,y1,z0],[x2,y2,z0],[x2,y2,z1],[x1,y1,z1]],k,f,m)
        def flat(x1,y1,x2,y2,z,up,k,f,m=None):
            p=[[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z]];quad(p if up>0 else p[::-1],k,f,m)
        for f,fl in enumerate(H['floors']):
            for i,w in enumerate(corners(fl['f'])): wall(*w[:6],WALL,f,{'i':i,'out':len(w)>7 and w[7]})
            for i,g in enumerate(fl['g']):
                L_=math.hypot(g[2]-g[0],g[3]-g[1]);e_=(.3 if L_>1.3 else .12)/max(L_,.01);dx,dy=(g[2]-g[0])*e_,(g[3]-g[1])*e_;wall(g[0]-dx,g[1]-dy,g[2]+dx,g[3]+dy,g[4]-.15,g[5]+.25,GLASS,f,{'i':i})
                if L_>1.3:
                    # painted backing in the middle of the wall, all round the frame, so a notch between two wall pieces never shows the sky
                    ux,uy=(g[2]-g[0])/L_,(g[3]-g[1])/L_;p=lambda s:(g[0]+ux*s,g[1]+uy*s)
                    for s0,s1,z0,z1 in ((-.7,L_+.7,g[5]+.2,fl['h']),(-.7,L_+.7,0,g[4]-.1),(-.7,-.25,0,fl['h']),(L_+.25,L_+.7,0,fl['h'])):
                        a,b=p(s0),p(s1);wall(*a,*b,z0,z1,WALL,f,{'i':-1});wall(*b,*a,z0,z1,WALL,f,{'i':-1})
            for a,b,c,d,z,up in fl.get('b',[]): flat(a,b,c,d,z,up,EDGE,f)
            for i,r in enumerate(H['floor']):
                if r[0]!=f: continue
                o=r[7] if len(r)>7 else 0;z=r[6] if len(r)>6 else 0
                # a little overlap, each a hair lower than the last, so no gaps show between them
                x1,x2=sorted((r[1],r[3]));y1,y2=sorted((r[2],r[4]));e=.16;hr=.0012*(i%40)
                if o!=2: flat(x1-e,y1-e,x2+e,y2+e,z-hr,1,FLOOR,f,{'i':i})
                if o!=1: flat(x1-e,y1-e,x2+e,y2+e,fl['h']+hr,-1,CEIL,f,{'i':i})
            # ceilings that slope, or sit lower than the walls
            for i,s_ in enumerate(H.get('slabs',[])):
                if s_['f']==f: quad(s_['p'],CEIL,f,{'i':0,'slab':i})
            for i,d in enumerate(H.get('doors',[])):
                if d['f']==f:
                    # an outside door fills its frame
                    ax,ay=d['a'];bx,by=d['b'];e=(.09 if d.get('c','#eeebe5')!='#eeebe5' else 0)/max(math.hypot(bx-ax,by-ay),.01);wall(ax-(bx-ax)*e,ay-(by-ay)*e,bx+(bx-ax)*e,by+(by-ay)*e,0,d['h']+(.05 if e else 0),DOOR,f,{'i':i})
            for st in H.get('steps',[]):
                if st['f']==f:
                    for x1,y1,x2,y2,z in st['s']:
                        q=[(x1,y1),(x2,y1),(x2,y2),(x1,y2)]
                        for i in range(4): wall(*q[i],*q[(i+1)%4],max(0,z-.72),z,STEP,f)
                        flat(x1,y1,x2,y2,z,1,STEP,f)
            if boxes:
                for i,b in enumerate(H.get('box',[])):
                    if b['f']!=f: continue
                    a=math.radians(b.get('a',0));c,n=math.cos(a),math.sin(a);z=b.get('z',0);q=[(b['x']+u*b['w']/2*c-v*b['d']/2*n,b['y']+u*b['w']/2*n+v*b['d']/2*c) for u,v in((-1,-1),(1,-1),(1,1),(-1,1))]
                    for j in range(4): wall(*q[j],*q[(j+1)%4],z,z+b['h'],BOX,f,{'i':i})
                    quad([[*p,z+b['h']] for p in q],BOX,f,{'i':i})
                    if z>.1: quad([[*p,z] for p in q[::-1]],BOX,f,{'i':i})
            if f==0:
                for w in H.get('far',[]): wall(*w,-3,60,OUT,f)
                if H.get('lawn'): flat(*H['lawn'],1,OUT,f)
                if H.get('shade'): flat(*H['shade'],-1,CEIL,f,{'shade':1})
        s.Q=np.array(Q);s.K=np.array(K);s.N=np.array(N);s.F=np.array(F);s.M=M;s.cams={c['p']:c for c in H['cams']}
    def cam(s,p):
        c=s.cams[p];b=Cam(c['x'],c['y'],c['z'],math.radians(c['h']),math.radians(c.get('t',0)),c['l'],c['w'],c['ht'],c.get('cx',.5),c['cy'],c['f']);r=math.radians(c.get('r2',0));b.R=np.array([[math.cos(r),math.sin(r),0],[-math.sin(r),math.cos(r),0],[0,0,1]])@b.R;return b
class Cam:
    # x across, y down the plan, z up. h: heading, 0 looks up the plan, 90 to its right. l: focal length over the longer side
    def __init__(s,x,y,z,h,pit,l,w,ht,cx=.5,cy=.5,f=0):
        s.E=np.array([x,y,z],float);s.f=f;s.w=w;s.ht=ht;s.fl=l*max(w,ht);s.cx=cx*w;s.cy=cy*ht;ch,sh,cp,sp=math.cos(h),math.sin(h),math.cos(pit),math.sin(pit)
        s.R=np.array([[ch,sh,0],[sh*sp,-ch*sp,-cp],[sh*cp,-ch*cp,sp]]) # right, down, forward
    def size(s,w): k=w/s.w;return Cam.raw(s.E,s.R,s.fl*k,w,round(s.ht*k),s.cx*k,s.cy*k,s.f)
    @staticmethod
    def raw(E,R,fl,w,ht,cx,cy,f=0): c=Cam.__new__(Cam);c.E=np.asarray(E,float);c.R=np.asarray(R,float);c.fl=fl;c.w=w;c.ht=ht;c.cx=cx;c.cy=cy;c.f=f;return c
    def px(s,P):
        d=(np.asarray(P,float)-s.E)@s.R.T;z=d[...,2];return np.stack([s.cx+s.fl*d[...,0]/z,s.cy+s.fl*d[...,1]/z,z],-1)
    def rays(s):
        u,v=np.meshgrid(np.arange(s.w)+.5,np.arange(s.ht)+.5);return np.stack([(u-s.cx)/s.fl,(v-s.cy)/s.fl,np.ones_like(u)],-1)@s.R
@njit(cache=True,fastmath=True)
def paint(Q,N,two,E,R,fl,w,h,cx,cy,near=.06):
    Z=np.full((h,w),1e9,np.float32);I=np.full((h,w),-1,np.int32);P=np.empty((10,3));C=np.empty((10,3))
    for q in range(len(Q)):
        dx=E[0]-Q[q,0,0];dy=E[1]-Q[q,0,1];dz=E[2]-Q[q,0,2]
        if not two[q] and N[q,0]*dx+N[q,1]*dy+N[q,2]*dz<=0: continue
        for i in range(4):
            a=Q[q,i,0]-E[0];b=Q[q,i,1]-E[1];c=Q[q,i,2]-E[2]
            for k in range(3): P[i,k]=R[k,0]*a+R[k,1]*b+R[k,2]*c
        n=0
        for i in range(4):
            j=(i+1)%4;zi=P[i,2];zj=P[j,2]
            if zi>=near: C[n,0]=P[i,0];C[n,1]=P[i,1];C[n,2]=zi;n+=1
            if (zi>=near)!=(zj>=near):
                t=(near-zi)/(zj-zi)
                for k in range(3): C[n,k]=P[i,k]+(P[j,k]-P[i,k])*t
                n+=1
        if n<3: continue
        # plane in camera space: n.p = d, so depth = d / (n . ray)
        nx=(P[1,1]-P[0,1])*(P[3,2]-P[0,2])-(P[1,2]-P[0,2])*(P[3,1]-P[0,1]);ny=(P[1,2]-P[0,2])*(P[3,0]-P[0,0])-(P[1,0]-P[0,0])*(P[3,2]-P[0,2]);nz=(P[1,0]-P[0,0])*(P[3,1]-P[0,1])-(P[1,1]-P[0,1])*(P[3,0]-P[0,0]);d=nx*P[0,0]+ny*P[0,1]+nz*P[0,2]
        ymin=1e9;ymax=-1e9
        for i in range(n):
            C[i,0]=cx+fl*C[i,0]/C[i,2];C[i,1]=cy+fl*C[i,1]/C[i,2]
            if C[i,1]<ymin: ymin=C[i,1]
            if C[i,1]>ymax: ymax=C[i,1]
        for y in range(max(0,int(np.ceil(ymin-.5))),min(h-1,int(np.floor(ymax-.5)))+1):
            yy=y+.5;lo=1e9;hi=-1e9
            for i in range(n):
                j=(i+1)%n;y0=C[i,1];y1=C[j,1]
                if (y0<=yy)!=(y1<=yy):
                    x=C[i,0]+(yy-y0)*(C[j,0]-C[i,0])/(y1-y0)
                    if x<lo: lo=x
                    if x>hi: hi=x
            for x in range(max(0,int(np.ceil(lo-.5))),min(w-1,int(np.floor(hi-.5)))+1):
                den=nx*(x+.5-cx)/fl+ny*(yy-cy)/fl+nz
                if abs(den)<1e-12: continue
                z=d/den
                if z>0 and z<Z[y,x]: Z[y,x]=z;I[y,x]=q
    return Z,I
def see(H,c,only=None):
    m=(H.F==c.f) if only is None else (H.F==c.f)&only;ix=np.where(m)[0];Z,I=paint(H.Q[ix],H.N[ix],(H.K[ix]==GLASS)|(H.K[ix]==DOOR),c.E,c.R,c.fl,c.w,c.ht,c.cx,c.cy);return Z,np.where(I>=0,ix[np.maximum(I,0)],-1)
