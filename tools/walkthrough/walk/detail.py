# detail.py key : a close-up texture for each floor, lined up with the real tiles and planks, from the settings in conf-key.py
import sys,cv2,numpy as np
sys.argv=[sys.argv[0],sys.argv[1],'x'] if len(sys.argv)<3 else sys.argv
from above import top
from shade import conf
import above,os
if os.path.exists(f'{sys.argv[1]}.json'): above.H=above.House(sys.argv[1],path=f'{sys.argv[1]}.json')
F=128;key=sys.argv[1]
def even(m,s): m=m.astype(np.float32)+1;b=cv2.GaussianBlur(m,(0,0),s*F,borderType=cv2.BORDER_REFLECT);r=m/b;return r/r.mean((0,1))
def loop(r,o,ax):
    # fade one end into the other, so it repeats without a seam
    if o<5: return r
    r=np.moveaxis(r,ax,0);n=len(r)-o;w=np.linspace(0,1,o).reshape(-1,*[1]*(r.ndim-1));w=w*w*(3-2*w);a=r[:n].copy();k=np.sqrt(w**2+(1-w)**2)**.6;a[:o]=((r[:o]-1)*w+(r[n:n+o]-1)*(1-w))/k+1;return np.moveaxis(a,0,ax)
def cloud(h,w,sy,sx,seed):
    # soft noise that joins itself at every edge. sy, sx: how long its marks are, in pixels
    n=np.random.default_rng(seed).standard_normal((h,w));fy=np.fft.fftfreq(h)[:,None];fx=np.fft.fftfreq(w)[None];g=np.exp(-2*np.pi**2*((fy*sy)**2+(fx*sx)**2));r=np.fft.ifft2(np.fft.fft2(n)*g).real;return r/(r.std()+1e-9)
def step(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def boards(w,n=10,long=8.,at=0.,along='y',seam=.5,var=.07,grain=.05,hue=.012,seed=3,cut=(2.4,4.4)):
    # a board floor drawn from its real board width: every board its own shade and grain, ends staggered. at: where one seam really is
    F2=F;W=round(n*w*F2);L=round(long*F2);r=np.ones((L,W,3),np.float32);R=np.random.default_rng(seed);G=cloud(L,W,60,1.1,seed)*.6+cloud(L,W,190,3.2,seed+1)*.55+cloud(L,W,9,.8,seed+2)*.3;B=cloud(L,W,70,14,seed+4);yy=(np.arange(L)+.5)/F2;xx=(np.arange(W)+.5)/F2
    for i in range(n):
        x=(xx>=i*w)&(xx<(i+1)*w);d=np.minimum(xx[x]-i*w,(i+1)*w-xx[x]);y=R.uniform(0,long);E=[y];
        while E[-1]+cut[0]<y+long-cut[0]: E.append(min(E[-1]+R.uniform(*cut),y+long-cut[0]*.9))
        for j,e in enumerate(E):
            z=E[j+1] if j+1<len(E) else y+long;m=((yy-e)%long)<(z-e);s=1+var*np.clip(R.standard_normal(),-1.8,1.8);h=1+hue*R.standard_normal(3);q=((yy[m]-e)%long);en=np.minimum(q,(z-e)-q);ro=int(R.integers(L));g=np.roll(G[:,x],ro,0)[m];b=np.roll(B[:,x],ro//2,0)[m];v=s*(1+grain*g+grain*.6*b);k=np.minimum(d[None],en[:,None]);v=v*(1-(1-seam)*(1-step(.004,.017,k)))*(1+.05*(1-step(.012,.04,np.abs(k-.03))));r[np.ix_(m,x)]=v[...,None]*h
    b=(at,0,n*w,long)
    if along=='x': r=np.transpose(r,(1,0,2)).copy();b=(0,at,long,n*w)
    return r/r.mean((0,1)),b
def tiles(gx,gy,x=0.,y=0.,nx=3,ny=3,grout=.68,wide=.026,var=.025,marks=.03,shift=0.,seed=5,hue=.006,down=False):
    # down: the offset runs down the columns instead of along the rows
    if down: q,(x_,y_,w_,h_)=tiles(gy,gx,y,x,ny,nx,grout,wide,var,marks,shift,seed,hue);return np.transpose(q,(1,0,2)).copy(),(y_,x_,h_,w_)
    # square or oblong tile with straight grout, lined up with the real one. shift: how far every other row is moved, as a part of a tile
    W=round(nx*gx*F);L=round(ny*gy*F);xx,yy=np.meshgrid((np.arange(W)+.5)/F,(np.arange(L)+.5)/F);ro=np.floor(yy/gy).astype(int);u=xx/gx+shift*(ro%2);co=np.floor(u).astype(int)%nx;R=np.random.default_rng(seed);S=1+var*np.clip(R.standard_normal((ny,nx)),-1.6,1.6);Hu=1+hue*R.standard_normal((ny,nx,3));dx=(np.abs(u-np.floor(u)-.5));dx=(.5-dx)*gx;dy=(.5-np.abs(yy/gy-np.floor(yy/gy)-.5))*gy;d=np.minimum(dx,dy);v=S[ro%ny,co]*(1+marks*cloud(L,W,34,46,seed)*.7+marks*.5*cloud(L,W,9,12,seed+1)+marks*.25*cloud(L,W,1.2,1.2,seed+2));l=1-step(wide*.5-.005,wide*.5+.009,d);r=(v*(1-l)*(1-.05*(1-step(wide*.5,wide*.5+.06,d)))+grout*l)[...,None]*Hu[ro%ny,co];return (r/r.mean((0,1))).astype(np.float32),(x,y,nx*gx,ny*gy)
def hexes(s,x=0.,y=0.,flat='x',nx=2,ny=2,grout=1.18,wide=.03,var=.03,marks=.05,seed=5,hue=.006):
    # six-sided tile. s: from one flat side to the opposite one. flat: the way those two sides face
    a=s;b=s*3**.5;W=round(nx*a*F);L=round(ny*b*F);X,Y=np.meshgrid((np.arange(W)+.5)/F,(np.arange(L)+.5)/F);best=np.full((L,W),9.);d=np.full((L,W),9.);d2=np.full((L,W),9.);ID=np.zeros((L,W),int);R=np.random.default_rng(seed);k=0;C=[]
    for j in range(-1,2*ny+2):
        for i in range(-1,nx+2): C.append(((i+(j%2)*.5)*a,j*b/2,((i%nx)*7+(j%(2*ny))*31)))
    f=lambda dx,dy:np.maximum(np.abs(dx),np.abs(dx)*.5+np.abs(dy)*(3**.5/2))
    for cx,cy,q in C: v=f(X-cx,Y-cy);n=v<d;d2=np.where(n,d,np.minimum(d2,v));ID=np.where(n,q,ID);d=np.minimum(d,v)
    e=(d2-d)/1.;u,ix=np.unique(ID,return_inverse=True);ix=ix.reshape(ID.shape);S=(1+var*np.clip(R.standard_normal(len(u)),-1.6,1.6))[ix];Hu=(1+hue*R.standard_normal((len(u),3)))[ix];v=S*(1+marks*cloud(L,W,30,40,seed)*.8+marks*.6*cloud(L,W,8,22,seed+1)+marks*.25*cloud(L,W,1.2,1.2,seed+2));l=1-step(wide*.5-.004,wide*.5+.01,e*.5);r=(v*(1-l)+grout*l)[...,None]*Hu;b_=(x,y,nx*a,ny*b)
    if flat=='y': r=np.transpose(r,(1,0,2)).copy();b_=(x,y,ny*b,nx*a)
    return (r/r.mean((0,1))).astype(np.float32),b_
DRAW={'boards':boards,'tiles':tiles,'hexes':hexes}
o=[]
for k,d in conf(key)['DETAIL'].items():
    if d.get('keep'): continue
    if d.get('draw'): q=dict(d);r,b=DRAW[q.pop('draw')](**q)
    elif 'grid' in d: gx,gy=d['grid'];n=d.get('n',2);x,y=d['x'],d['y'];b=(x,y,n*gx,n*gy);r=even(top(d['p'],x,y,x+n*gx,y+n*gy,F),d.get('even',.5))
    else: x0,y0,x1,y1=d['box'];lx,ly=d.get('loop',(.4,.4));r=loop(loop(even(top(d['p'],x0,y0,x1,y1,F),d.get('even',.3)),int(ly*F),0),int(lx*F),1);b=(x0,y0,r.shape[1]/F,r.shape[0]/F)
    np.save(f'd-{key}-{k}.npy',r.astype(np.float32));np.save(f'd-{key}-{k}-b.npy',np.array(b));v=np.clip(np.tile(r,(2,2,1))*140,0,255).astype(np.uint8);o.append(cv2.resize(v,(round(v.shape[1]*420/v.shape[0]),420),interpolation=3));print(k,r.shape,[round(float(q),2) for q in b],float(r.min().round(2)),float(r.max().round(2)))
cv2.imwrite('detail.jpg',np.hstack(o))
