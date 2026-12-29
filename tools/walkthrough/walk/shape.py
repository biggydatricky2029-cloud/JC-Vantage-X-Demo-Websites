# From outlines and measurements to solid shapes: every outlined pixel gets its distance from the simple blocks I measured, then becomes a light mesh
import gzip,json,cv2,numpy as np
from scipy.spatial import Delaunay
from shapely import contains_xy
from shapely.geometry import Polygon
from geo import *
def blocks(L):
    # [x, y, w, d, z, h, angle] -> 6 faces each
    Q=[];N=[]
    for x,y,w,d,z,h,a in L:
        a=math.radians(a);c,s=math.cos(a),math.sin(a);q=[(x+u*w/2*c-v*d/2*s,y+u*w/2*s+v*d/2*c) for u,v in((-1,-1),(1,-1),(1,1),(-1,1))]
        for i in range(4): p,r=q[i],q[(i+1)%4];Q.append([[*p,z],[*r,z],[*r,z+h],[*p,z+h]])
        Q.append([[*p,z+h] for p in q]);Q.append([[*p,z] for p in q[::-1]])
    Q=np.array(Q,float);n=np.cross(Q[:,1]-Q[:,0],Q[:,3]-Q[:,0]);return Q,n/np.linalg.norm(n,axis=1)[:,None]
def sil(c,L,w=256):
    # what those blocks look like from here
    k=c.size(w);m=np.zeros((k.ht,k.w),np.uint8)
    for b in L:
        Q,_=blocks([b]);P=np.vstack([Q[4],Q[5]]);d=(P-k.E)@k.R.T
        if (d[:,2]<.15).all(): continue
        d[:,2]=np.maximum(d[:,2],.15);p=np.stack([k.cx+k.fl*d[:,0]/d[:,2],k.cy+k.fl*d[:,1]/d[:,2]],1);cv2.fillConvexPoly(m,(cv2.convexHull(np.clip(p,-4000,4000).astype(np.float32))[:,0]*16).round().astype(np.int32),1,shift=4)
    return m>0
def depth(c,mask,L,back=None,smooth=1.2):
    # how far away each outlined pixel is. c and mask share one size
    Q,N=blocks(L);Z,I=paint(Q,N,np.zeros(len(Q),bool),c.E,c.R,c.fl,c.w,c.ht,c.cx,c.cy);hit=I>=0;ok=hit&mask
    if ok.sum()<20:
        m=np.mean([b[:2] for b in L],0);d=((np.r_[m,L[0][4]+L[0][5]/2]-c.E)@c.R.T)[2];return np.full(mask.shape,max(.4,d),np.float32)
    # pixels just outside the blocks take the distance of the nearest one inside
    inv=(~hit).astype(np.uint8);_,lab=cv2.distanceTransformWithLabels(inv,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.where(hit);t=np.zeros(lab.max()+1,np.float32);t[lab[ys,xs]]=Z[ys,xs];D=t[lab].astype(np.float32)
    if smooth: D=1/cv2.GaussianBlur(1/D,(0,0),smooth*c.w/400)
    if back is not None: D=np.where(back<D-1.,D,np.minimum(D,back*.985)).astype(np.float32)
    return D
def mesh(c,m,D,gap=13,eps=.55,least=60):
    # soft outline m (above 0 is inside) and distances D, both at c's size -> points in feet and triangles
    V=[];T=[];n=0;b=(m>0).astype(np.uint8);cn,hr=cv2.findContours(cv2.resize(b,None,fx=2,fy=2,interpolation=cv2.INTER_LINEAR) if False else b,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    if hr is None: return np.zeros((0,3)),np.zeros((0,3),int)
    def fine(q):
        # nudge each outline point to where the soft outline really crosses, then drop the ones that add nothing
        q=q[:,0].astype(np.float32);x=q[:,0].astype(int);y=q[:,1].astype(int);gx=cv2.Sobel(m,cv2.CV_32F,1,0)[y,x]/8;gy=cv2.Sobel(m,cv2.CV_32F,0,1)[y,x]/8;g=np.hypot(gx,gy)+1e-6;v=np.clip(m[y,x]/g,-1.5,1.5);p=np.stack([q[:,0]+.5-gx/g*v,q[:,1]+.5-gy/g*v],1);k=np.ones(5)/5;r=len(p)
        if r>12: e=np.vstack([p[-2:],p,p[:2]]);p=np.stack([np.convolve(e[:,j],k,'valid') for j in(0,1)],1)
        a=cv2.approxPolyDP(p.reshape(-1,1,2).astype(np.float32),eps,True)[:,0];return a
    for i,q in enumerate(cn):
        if hr[0][i][3]>=0 or cv2.contourArea(q)<least: continue
        R=[fine(q)];j=hr[0][i][2]
        while j>=0:
            if cv2.contourArea(cn[j])>=least*.4: R.append(fine(cn[j]))
            j=hr[0][j][0]
        R=[r for r in R if len(r)>=3]
        if not R: continue
        # tidy the outline first: no crossings, no doubled points
        g=Polygon(R[0],[r for r in R[1:]]).buffer(0)
        for pg in (g.geoms if hasattr(g,'geoms') else [g]):
            pg=pg.simplify(.35)
            if pg.is_empty or pg.geom_type!='Polygon' or pg.area<least*.6 or not pg.is_valid: continue
            rings=[]
            for r in (pg.exterior,*pg.interiors):
                q=np.array(r.coords)[:-1];k=np.hypot(*(q-np.roll(q,1,0)).T)>.12;q=q[k]
                if len(q)>=3: rings.append(q)
            if not rings: continue
            # points along the outline, close enough together that the triangles follow it, and a few inside
            D9=[]
            for r in rings:
                for a in range(len(r)):
                    p,q=r[a],r[(a+1)%len(r)];c_=max(1,int(np.ceil(np.hypot(*(q-p))/(gap*.7))));D9.append(p+(q-p)*(np.arange(c_)/c_)[:,None])
            P=np.vstack(D9);x0,y0=P.min(0);x1,y1=P.max(0);gx,gy=np.meshgrid(np.arange(x0+gap/2,x1,gap),np.arange(y0+gap/2,y1,gap));gx[1::2]+=gap/2;I=np.stack([gx.ravel(),gy.ravel()],1)
            if len(I): d=cv2.distanceTransform(cv2.copyMakeBorder(b,1,1,1,1,cv2.BORDER_CONSTANT),cv2.DIST_L2,3)[1:-1,1:-1];xi=np.clip(I[:,0].astype(int),0,m.shape[1]-1);yi=np.clip(I[:,1].astype(int),0,m.shape[0]-1);I=I[d[yi,xi]>gap*.5]
            A=np.vstack([P,I]) if len(I) else P
            if len(A)<3: continue
            try: f=Delaunay(A).simplices
            except Exception: continue
            c_=A[f].mean(1);f=f[contains_xy(pg.buffer(.25),c_[:,0],c_[:,1])];e=A[f];ar=np.abs((e[:,1,0]-e[:,0,0])*(e[:,2,1]-e[:,0,1])-(e[:,1,1]-e[:,0,1])*(e[:,2,0]-e[:,0,0]))/2;f=f[ar>.05]
            if not len(f): continue
            V.append(A);T.append(f+n);n+=len(A)
    if not V: return np.zeros((0,3)),np.zeros((0,3),int)
    V=np.vstack(V);T=np.vstack(T);z=cv2.remap(D,(V[:,0]-.5).astype(np.float32).reshape(-1,1),(V[:,1]-.5).astype(np.float32).reshape(-1,1),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[:,0];d=np.stack([(V[:,0]-c.cx)/c.fl,(V[:,1]-c.cy)/c.fl,np.ones(len(V))],1)*z[:,None];return c.E+d@c.R,T
def save(f,V,T,up=0):
    V=np.asarray(V,float).copy()
    if len(V)==0: open(f,'wb').write(gzip.compress(np.array([0,0],np.uint32).tobytes()));return 0
    V[:,2]+=up;q=np.round(V*64).astype(np.int64);u,inv=np.unique(q,axis=0,return_inverse=True);inv=inv.ravel();T=inv[T];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]
    # order points as they're used, so the numbers stay small and pack well
    o=np.full(len(u),-1);k=0;L=[]
    for i in T.ravel():
        if o[i]<0: o[i]=k;k+=1;L.append(i)
    T=o[T];u=u[L];d=np.diff(np.vstack([np.zeros((1,3),int),u]),axis=0);assert np.abs(d).max()<32767;b=np.array([len(u),len(T)],np.uint32).tobytes()+d.astype(np.int16).tobytes();b+=b'\0'*(-len(b)%4);b+=np.diff(np.r_[0,T.ravel()]).astype(np.int32).tobytes();z=gzip.compress(b,9);open(f,'wb').write(z);return len(z)

def parts(c,mask,L,back=None):
    # splits an outline into the blocks it shows: [(where, how far)…], so a seat, a back and an arm each stay flat and nothing stretches between them
    Q,N=blocks(L);two=np.zeros(len(Q),bool);Z,I=paint(Q,N,two,c.E,c.R,c.fl,c.w,c.ht,c.cx,c.cy);lab=np.where(I>=0,I//6,-1);hit=(lab>=0)
    if (hit&mask).sum()<20: return [(mask,depth(c,mask,L,back))]
    _,ix=cv2.distanceTransformWithLabels((~hit).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.where(hit);t=np.full(ix.max()+1,-1);t[ix[ys,xs]]=lab[ys,xs];lab=t[ix];lab=np.where(mask,lab,-1)
    # slivers join whatever is around them
    for _ in range(2):
        for k in np.unique(lab[lab>=0]):
            n,cc,st,_c=cv2.connectedComponentsWithStats((lab==k).astype(np.uint8),connectivity=4)
            for j in range(1,n):
                if st[j,4]<150:
                    r=cc==j;d=cv2.dilate(r.astype(np.uint8),np.ones((5,5)))>0;q=lab[d&~r&(lab>=0)]
                    if len(q): lab[r]=np.bincount(q).argmax()
    out=[]
    for k in np.unique(lab[lab>=0]):
        m=lab==k;q=slice(k*6,k*6+6);z,i=paint(Q[q],N[q],two[q],c.E,c.R,c.fl,c.w,c.ht,c.cx,c.cy);h=i>=0
        if (h&m).sum()<12: out.append((m,depth(c,m,[L[k]],back)));continue
        _,ix=cv2.distanceTransformWithLabels((~h).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.where(h);t=np.zeros(ix.max()+1,np.float32);t[ix[ys,xs]]=z[ys,xs];D=t[ix].astype(np.float32);D=1/cv2.GaussianBlur(1/D,(0,0),1.6*c.w/1024)
        out.append((m,np.where(back<D-1.,D,np.minimum(D,back*.985)).astype(np.float32) if back is not None else D))
    return out
