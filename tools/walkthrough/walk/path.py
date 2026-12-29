# Ways to walk from one photo's spot to the next: through the doors, round the furniture
import math, heapq, numpy as np
from geo import *
CELL=.25
class Ground:
    def __init__(s,H,f,body=.8):
        s.H=H;s.f=f;G=H.H;R=[r for r in G['floor'] if r[0]==f and (len(r)<8 or r[7]!=2)];X=[v for r in R for v in(r[1],r[3])];Y=[v for r in R for v in(r[2],r[4])];s.o=(min(X)-1,min(Y)-1);s.w=int((max(X)-s.o[0]+1)/CELL)+1;s.h=int((max(Y)-s.o[1]+1)/CELL)+1
        gx,gy=np.meshgrid(s.o[0]+np.arange(s.w)*CELL,s.o[1]+np.arange(s.h)*CELL);ok=np.zeros((s.h,s.w),bool)
        for r in R: ok|=(gx>=r[1]-.1)&(gx<=r[3]+.1)&(gy>=r[2]-.1)&(gy<=r[4]+.1)
        D=np.full((s.h,s.w),9.);segs=[w[:4] for w in G['floors'][f]['f'] if w[4]<4 and w[5]>.8]+[g[:4] for g in G['floors'][f]['g'] if g[4]<4]
        for b in G.get('box',[]):
            if b['f']==f and b.get('z',0)<4 and b['h']>1:
                a=math.radians(b.get('a',0));c,n=math.cos(a),math.sin(a);q=[(b['x']+u*b['w']/2*c-v*b['d']/2*n,b['y']+u*b['w']/2*n+v*b['d']/2*c) for u,v in((-1,-1),(1,-1),(1,1),(-1,1))];segs+=[(*q[i],*q[(i+1)%4]) for i in range(4)];u=(gx-b['x'])*c+(gy-b['y'])*n;v=-(gx-b['x'])*n+(gy-b['y'])*c;ok&=~((abs(u)<b['w']/2)&(abs(v)<b['d']/2))
        for x1,y1,x2,y2 in segs:
            ex,ey=x2-x1,y2-y1;t=np.clip(((gx-x1)*ex+(gy-y1)*ey)/(ex*ex+ey*ey+1e-9),0,1);D=np.minimum(D,np.hypot(gx-x1-ex*t,gy-y1-ey*t))
        s.D=D;s.ok=ok;s.free=ok&(D>body-.05);s.segs=np.array(segs)
    def cell(s,p,near=12):
        i,j=int(round((p[0]-s.o[0])/CELL)),int(round((p[1]-s.o[1])/CELL))
        for r in range(near):
            best=None
            for b in range(-r,r+1):
                for a in range(-r,r+1):
                    if max(abs(a),abs(b))!=r: continue
                    if 0<=i+a<s.w and 0<=j+b<s.h and s.free[j+b,i+a] and (best is None or a*a+b*b<best[0]): best=(a*a+b*b,i+a,j+b)
            if best: return best[1:]
    def route(s,p,q):
        a,b=s.cell(p),s.cell(q)
        if not a or not b: return None
        cost=1+2.2*np.clip((1.9-s.D)/1.9,0,1)**2;G=np.full((s.h,s.w),1e9);G[a[1],a[0]]=0;P={};Q=[(0,a)]
        while Q:
            d,c=heapq.heappop(Q)
            if c==b: break
            if d>G[c[1],c[0]]+1e-6+math.hypot(c[0]-b[0],c[1]-b[1]): continue
            for u in(-1,0,1):
                for v in(-1,0,1):
                    if not(u or v): continue
                    x,y=c[0]+u,c[1]+v
                    if not(0<=x<s.w and 0<=y<s.h) or not s.free[y,x] or u and v and not(s.free[c[1],x] and s.free[y,c[0]]): continue
                    g=G[c[1],c[0]]+math.hypot(u,v)*(cost[y,x]+cost[c[1],c[0]])/2
                    if g<G[y,x]-1e-6: G[y,x]=g;P[(x,y)]=c;heapq.heappush(Q,(g+math.hypot(x-b[0],y-b[1]),(x,y)))
        if b not in P and a!=b: return None
        L=[b]
        while L[-1]!=a: L.append(P[L[-1]])
        L=[(s.o[0]+x*CELL,s.o[1]+y*CELL) for x,y in L[::-1]];L=[tuple(p[:2])]+L[1:-1]+[tuple(q[:2])];return np.array(L)
def smooth(L,n=400,k=60):
    # the same way, without corners
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(L,axis=0).T))];t=np.linspace(0,d[-1],n);X=np.stack([np.interp(t,d,L[:,i]) for i in(0,1)],1);step=d[-1]/(n-1);r=max(1,int(1.1/max(step,1e-6)))
    for _ in range(3):
        c=np.vstack([np.repeat(X[:1],r,0),X,np.repeat(X[-1:],r,0)]);S=np.cumsum(np.vstack([np.zeros((1,2)),c]),0);Y=(S[2*r+1:]-S[:-2*r-1])/(2*r+1)
        w=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/r)[:,None];X=X*(1-w)+Y*w
    return X
