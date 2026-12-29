# lens.py : how a camera was held, from the straight edges in one photo. Every long edge runs along the room (y), across it (x) or up (z)
# pose(photo, seeds) -> dict(l, h, t, r2) in this project's units, and which edges it used. seeds: {'x': [(u0,v0,u1,v1)…], 'y': […], 'z': […]} in percent, two or more in all
import sys,cv2,math,numpy as np
from scipy.optimize import least_squares
AX={'x':np.array([1.,0,0]),'y':np.array([0,1.,0]),'z':np.array([0,0,1.])}
def rot(h,t,r):
    ch,sh,cp,sp=math.cos(h),math.sin(h),math.cos(t),math.sin(t);R=np.array([[ch,sh,0],[sh*sp,-ch*sp,-cp],[sh*cp,-ch*cp,sp]]);return np.array([[math.cos(r),math.sin(r),0],[-math.sin(r),math.cos(r),0],[0,0,1]])@R
def rays(S,w,ht,fl,cy=.5):
    a=np.stack([(S[:,0]-w/2)/fl,(S[:,1]-ht*cy)/fl,np.ones(len(S))],1);b=np.stack([(S[:,2]-w/2)/fl,(S[:,3]-ht*cy)/fl,np.ones(len(S))],1);n=np.cross(a,b);return n/np.linalg.norm(n,axis=1)[:,None]
def pose(im,seeds,l=(.55,1.1),h0=0,t0=0,show=None,want=1.0,fix=None,flat=False):
    # flat: the photo was straightened afterwards, so uprights stay upright and the middle of the lens has moved up or down instead
    ht,w=im.shape[:2];M=max(w,ht);g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);L=cv2.createLineSegmentDetector(0).detect(g)[0].reshape(-1,4);ln=np.hypot(L[:,2]-L[:,0],L[:,3]-L[:,1]);L=L[ln>.022*M];ln=np.hypot(L[:,2]-L[:,0],L[:,3]-L[:,1])
    sd=[(np.array(s,float)*np.array([w,ht,w,ht])/100,k) for k,v in seeds.items() for s in v];SS=np.array([s for s,_ in sd]);SD=np.array([AX[k] for _,k in sd])
    def res(p,S,D,W):
        fl,h,t,r=(fix or p[0])*M,p[1],p[2],p[3];cy=.5
        if flat: cy=.5+t;t=0.
        n=rays(S,w,ht,fl,cy);d=(rot(h,t,r)@D.T).T;return np.degrees(np.arcsin(np.clip((n*d).sum(1),-1,1)))*W
    best=None
    for l0 in np.linspace(*l,5):
        for h1 in np.radians(np.array([0,20,-20,40,-40])+h0):
            f=least_squares(res,[l0,h1,0. if flat else math.radians(t0),0],args=(SS,SD,np.ones(len(SS))),bounds=([l[0],-7,-.9,-.35],[l[1],7,.9,.35]))
            if best is None or f.cost<best.cost: best=f
    p=best.x;A=np.array([AX[k] for k in 'xyz'])
    for it in range(7):
        n=rays(L,w,ht,(fix or p[0])*M,.5+p[2] if flat else .5);RT=rot(p[1],0. if flat else p[2],p[3]);E=np.stack([np.abs(np.degrees(np.arcsin(np.clip(n@(RT@a),-1,1)))) for a in A],1);k=E.argmin(1);s=np.sort(E,1);tol=max(want,3.-it*.5);ok=(s[:,0]<tol)&(s[:,1]>tol*2.5)
        S=np.vstack([L[ok],SS]);D=np.vstack([A[k[ok]],SD]);W=np.r_[np.sqrt(ln[ok]/(.05*M)),np.full(len(SS),.5)];f=least_squares(res,p,args=(S,D,W),loss='soft_l1',f_scale=.3,bounds=([l[0],-7,-.9,-.35],[l[1],7,.9,.35]));p=f.x
    if show is not None:
        v=im.copy()
        for q,kk,o in zip(L,k,ok): cv2.line(v,tuple(q[:2].astype(int)),tuple(q[2:].astype(int)),{0:(0,0,255),1:(0,200,0),2:(255,80,0)}[int(kk)] if o else (170,170,170),3 if o else 1)
        cv2.imwrite(show,v)
    e=np.abs(res(p,L[ok],A[k[ok]],np.ones(ok.sum())));return dict(l=float(fix or p[0]),h=math.degrees(p[1]),t=0. if flat else math.degrees(p[2]),r2=math.degrees(p[3]),cy=.5+p[2] if flat else .5),dict(edges=[int((ok&(k==i)).sum()) for i in range(3)],miss=round(float(np.median(e)),2))
if __name__=='__main__':
    P='@REPO@/photos/@SITE@/ba/'
    for p,sd,h0,t0 in (('04',{'y':[(0,12,44,30.3),(0,94,14.3,84.75),(2,77.2,16,71.25),(10,81.75,23.9,74.1)],'x':[(0,76.2,20.3,87.9),(3,66.3,31.3,76.5),(12.7,63.4,37.3,69.75)],'z':[(25,34,27.5,55.5),(33,38.5,33.6,55),(60,33,60.6,51.5)]},-20,-8),
                 ('01',{'y':[(10,82,31,64.5),(0,54.5,31,48),(20,9,36,18)],'x':[(51,23.6,71.5,24),(47,46.2,75,46.2)],'z':[(51,24,50.6,47),(36.5,23.5,36.2,47.5),(93,25,93.5,68)]},180,-5),
                 ('00',{'x':[(1,16.5,51,25.5),(2,48,51,45.8),(2,84,60,67.5)],'y':[(64,20,86.5,11)],'z':[(64,20,65,69.5),(86.5,11,83.5,80),(51.3,26,51.3,45.5)]},30,-5)):
        im=cv2.imread(P+p+'.webp')
        for flat in (False,True): c,i=pose(im,sd,h0=h0,t0=t0,l=(.33,1.5),show=f'lens-{p}-{int(flat)}.jpg',flat=flat);print(p,'straightened' if flat else 'as taken',{k:round(v,3) for k,v in c.items()},i)
